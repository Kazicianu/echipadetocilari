#!/usr/bin/env node
// Records a portfolio clip (MP4 + first-frame WebP still) of a site served locally.
//
//   node scripts/portfolio/capture-clip.mjs --url=http://127.0.0.1:4205/ --out=legacy-mirror/wp-content/ect-pages/portofoliu/name-clip --vp=desktop
//   node scripts/portfolio/capture-clip.mjs --url=... --out=.../name-clip-mobil --vp=mobile
//
// Frames are captured one by one on a paused page clock (Playwright clock), so heavy sections never drop frames.
// Scrolling is driven by wheel events from the first frame, so smooth-scroll libraries (Lenis, Framer) animate as for a user.
// Desktop: 1440x900 viewport, top 1440x700 scaled to 1280x622. Mobile: 390x844 viewport, top 390x585 scaled to 540x810.
// Output: H.264 High, yuvj420p, 60 fps, 6 s; the encoder retries with a higher CRF until the file is under --max-bytes.
// Chrome runs with a host-resolver allowlist (127.0.0.1, localhost and the --url host), so nothing else can be reached.
//
// Options: --playwright=<dir with node_modules/playwright> (the repo has no Playwright dependency),
//          --ffmpeg=<dir with ffmpeg.exe> (or FFMPEG_DIR), --seconds=6, --fps=60, --settle=2500 (ms of page time before frame 0),
//          --scroll=<px per second of wheel input> (default desktop 520, mobile 420), --max-bytes=1000000,
//          --scroll-mode=wheel|smooth (default wheel; smooth drives window.scrollTo along a C2 ease-in/glide/ease-out curve
//                             so native-scroll pages with heavy WebGL never stutter from wall-clock compositor scroll physics),
//          --hold-start=<ms>  (smooth mode: calm intro before scrolling, default 550),
//          --hold-end=<ms>    (smooth mode: calm rest at the end, default 450),
//          --distance=<px>    (smooth mode: total scroll distance in CSS px; default scroll * moving seconds).
// Heavy WebGL pages (e.g. a Spline 3D model):
//          --chrome-args=a,b  extra Chrome flags (comma separated), added after the built-in ones. For WebGL in headless Chrome use
//                             --chrome-args=--use-angle=swiftshader-webgl,--enable-unsafe-swiftshader,--ignore-gpu-blocklist
//                             (plain --use-angle=swiftshader also draws the scene but sends the whole compositor through the software
//                             renderer, about 20x slower per frame),
//          --ready=<JS expression>  after --settle, the page clock advances in small steps until the expression is truthy AND the clipped
//                             area is not blank (luma standard deviation >= --ready-luma, default 8, on a 0-255 scale). The page clock is
//                             faked, so an asynchronous scene load only progresses while the clock is advanced,
//          --ready-timeout=<ms of real time, default 120000>  the run fails if the page is still not ready by then,
//          --ready-luma=<min luma standard deviation>.
//          Without these options the behaviour and the output are the same as before.
import { spawnSync } from 'node:child_process';
import { mkdirSync, mkdtempSync, rmSync, statSync } from 'node:fs';
import { createRequire } from 'node:module';
import os from 'node:os';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const args = Object.fromEntries(process.argv.slice(2).map(a => {
  const m = a.match(/^--([^=]+)(?:=(.*))?$/);
  if (!m) throw new Error(`Unknown argument: ${a}`);
  return [m[1], m[2] ?? 'true'];
}));

const VIEWPORTS = {
  desktop: { viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1, clip: { width: 1440, height: 700 }, out: [1280, 622], scroll: 520 },
  mobile: { viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true, clip: { width: 390, height: 585 }, out: [540, 810], scroll: 420 },
};

const url = args.url;
const out = args.out;
const vp = VIEWPORTS[args.vp ?? 'desktop'];
if (!url || !out || !vp) {
  console.error('Usage: capture-clip.mjs --url=<local url> --out=<path without extension> --vp=desktop|mobile');
  process.exit(2);
}
const host = new URL(url).hostname;
if (!['127.0.0.1', 'localhost', '[::1]'].includes(host)) throw new Error(`Refusing a non-local url: ${url}`);

const fps = Number(args.fps ?? 60);
const seconds = Number(args.seconds ?? 6);
const settle = Number(args.settle ?? 2500);
const scrollPerSecond = Number(args.scroll ?? vp.scroll);
const scrollMode = args['scroll-mode'] ?? 'wheel';
if (!['wheel', 'smooth'].includes(scrollMode)) throw new Error(`Unknown --scroll-mode: ${scrollMode}`);
const holdStartMs = Number(args['hold-start'] ?? (scrollMode === 'smooth' ? 550 : 0));
const holdEndMs = Number(args['hold-end'] ?? (scrollMode === 'smooth' ? 450 : 0));
const explicitDistance = args.distance !== undefined ? Number(args.distance) : null;
const maxBytes = Number(args['max-bytes'] ?? 1_000_000);
const extraChromeArgs = args['chrome-args'] ? args['chrome-args'].split(',').map(a => a.trim()).filter(Boolean) : [];
const readyExpression = args.ready;
const readyTimeout = Number(args['ready-timeout'] ?? 120_000);
const readyLuma = Number(args['ready-luma'] ?? 8);
const ffmpegDir = args.ffmpeg ?? process.env.FFMPEG_DIR ?? '';
const ffmpeg = ffmpegDir ? path.join(ffmpegDir, process.platform === 'win32' ? 'ffmpeg.exe' : 'ffmpeg') : 'ffmpeg';

async function loadPlaywright() {
  if (args.playwright) {
    const req = createRequire(pathToFileURL(path.join(path.resolve(args.playwright), 'package.json')));
    return import(pathToFileURL(req.resolve('playwright')).href);
  }
  return import('playwright');
}

function run(cmd, cmdArgs) {
  const r = spawnSync(cmd, cmdArgs, { stdio: ['ignore', 'ignore', 'pipe'], encoding: 'utf8' });
  if (r.status !== 0) throw new Error(`${path.basename(cmd)} failed: ${r.stderr?.slice(-800)}`);
}

// Standard deviation of the luma (0-255) of a PNG, computed in a separate clean context so the page under test is not touched.
async function lumaSpread(analysis, png) {
  return analysis.evaluate(async b64 => {
    const bitmap = await createImageBitmap(new Blob([Uint8Array.from(atob(b64), c => c.charCodeAt(0))], { type: 'image/png' }));
    const canvas = new OffscreenCanvas(bitmap.width, bitmap.height);
    const ctx = canvas.getContext('2d');
    ctx.drawImage(bitmap, 0, 0);
    const { data } = ctx.getImageData(0, 0, bitmap.width, bitmap.height);
    let sum = 0, sumSq = 0;
    const n = data.length / 4;
    for (let i = 0; i < data.length; i += 4) { const y = 0.2126 * data[i] + 0.7152 * data[i + 1] + 0.0722 * data[i + 2]; sum += y; sumSq += y * y; }
    const mean = sum / n;
    return Math.sqrt(Math.max(0, sumSq / n - mean * mean));
  }, png.toString('base64'));
}

async function waitUntilReady(page) {
  const analysisContext = await browser.newContext();
  const analysis = await analysisContext.newPage();
  const started = Date.now();
  let spread = 0;
  try {
    while (Date.now() - started < readyTimeout) {
      await page.clock.runFor(100);
      await page.waitForTimeout(150);
      if (!(await page.evaluate(readyExpression))) continue;
      const png = await page.screenshot({ clip: { x: 0, y: 0, ...VIEWPORTS[args.vp ?? 'desktop'].clip }, animations: 'allow', timeout: Math.max(5000, readyTimeout - (Date.now() - started)) });
      spread = await lumaSpread(analysis, png);
      if (spread >= readyLuma) { console.log(`ready after ${Date.now() - started} ms (luma spread ${spread.toFixed(1)})`); return; }
    }
    throw new Error(`Page not ready after ${readyTimeout} ms (expression: ${readyExpression}; last luma spread ${spread.toFixed(1)}, needs ${readyLuma})`);
  } finally {
    await analysisContext.close();
  }
}

const playwright = await loadPlaywright();
const { chromium } = playwright.chromium ? playwright : playwright.default;
const browser = await chromium.launch({
  channel: 'chrome',
  headless: true,
  args: ['--host-resolver-rules=MAP * ~NOTFOUND, EXCLUDE 127.0.0.1, EXCLUDE localhost', '--hide-scrollbars', ...extraChromeArgs],
});
const frames = mkdtempSync(path.join(os.tmpdir(), 'portfolio-clip-'));
try {
  const { clip, out: size, scroll, ...contextOptions } = vp;
  const context = await browser.newContext({ ...contextOptions, reducedMotion: 'no-preference' });
  const page = await context.newPage();
  const offsite = [];
  page.on('request', r => { const h = new URL(r.url()).hostname; if (/^https?:/.test(r.url()) && h !== host) offsite.push(r.url()); });
  await page.clock.install({ time: new Date('2026-11-22T10:00:00Z') });
  await page.goto(url, { waitUntil: 'load' });
  await page.evaluate(() => document.fonts.ready);
  await page.clock.runFor(settle);
  if (readyExpression) await waitUntilReady(page);
  // Pause the fake clock before capturing frames: clock.install() leaves real-time sync running, so slow WebGL screenshots would otherwise advance page time ~15-20x too fast.
  const pausedAt = await page.evaluate(() => Date.now());
  await page.clock.pauseAt(pausedAt);
  // In smooth mode, do not dispatch a synthetic mouse move (keeps 3D pointer-tracking scenes facing straight ahead and avoids accidental hover states while scrolling);
  // advance 2 calm frames before f0000 so WebGL / Framer finish any post-pause frame cleanly.
  if (scrollMode === 'smooth') {
    await page.clock.runFor(34);
  } else {
    await page.mouse.move(clip.width / 2, clip.height / 2);
  }

  // C2 smooth ease-in / steady glide / ease-out curve (cosine-blended velocity ramp over fraction r at each end).
  function smoothProgress(u, r = 0.14) {
    if (u <= 0) return 0;
    if (u >= 1) return 1;
    const area = 1 - r;
    if (u < r) return (0.5 * u - (r / (2 * Math.PI)) * Math.sin((Math.PI * u) / r)) / area;
    if (u <= 1 - r) return (u - 0.5 * r) / area;
    const w = 1 - u;
    return 1 - (0.5 * w - (r / (2 * Math.PI)) * Math.sin((Math.PI * w) / r)) / area;
  }

  const total = Math.round(fps * seconds);
  const totalMs = seconds * 1000;
  const maxScroll = await page.evaluate(() => Math.max(0, document.documentElement.scrollHeight - window.innerHeight));
  const moveMs = Math.max(1, totalMs - holdStartMs - holdEndMs);
  const targetDistance = Math.min(maxScroll, explicitDistance ?? (scrollPerSecond * (moveMs / 1000)));
  const wheelPerFrame = scrollPerSecond / fps;
  let pending = 0;
  let elapsedMs = 0;
  let lastScrollY = -1;
  for (let i = 0; i < total; i += 1) {
    const file = path.join(frames, `f${String(i).padStart(4, '0')}.png`);
    await page.screenshot({ path: file, clip: { x: 0, y: 0, ...clip }, animations: 'allow' });
    const nextMs = Math.round(((i + 1) * 1000) / fps);
    const deltaMs = nextMs - elapsedMs;
    elapsedMs = nextMs;
    if (scrollMode === 'smooth') {
      const u = (nextMs - holdStartMs) / moveMs;
      const nextY = Math.round(targetDistance * smoothProgress(u));
      if (nextY !== lastScrollY) {
        await page.evaluate(y => window.scrollTo({ top: y, behavior: 'instant' }), nextY);
        lastScrollY = nextY;
      }
    } else {
      pending += wheelPerFrame;
      if (pending >= 1) {
        const delta = Math.floor(pending);
        pending -= delta;
        await page.mouse.wheel(0, delta);
      }
    }
    await page.clock.runFor(deltaMs);
  }
  await context.close();
  if (offsite.length) console.warn(`Blocked off-site requests (${offsite.length}):\n  ${[...new Set(offsite)].slice(0, 10).join('\n  ')}`);

  mkdirSync(path.dirname(path.resolve(out)), { recursive: true });
  const scale = `scale=${size[0]}:${size[1]}:flags=lanczos`;
  run(ffmpeg, ['-v', 'error', '-y', '-i', path.join(frames, 'f0000.png'), '-vf', scale, '-c:v', 'libwebp', '-quality', '82', '-compression_level', '6', `${out}.webp`]);
  let crf = 24;
  for (;;) {
    run(ffmpeg, ['-v', 'error', '-y', '-framerate', String(fps), '-i', path.join(frames, 'f%04d.png'),
      '-vf', `${scale},format=yuvj420p`, '-c:v', 'libx264', '-profile:v', 'high', '-preset', 'slow', '-crf', String(crf),
      '-r', String(fps), '-movflags', '+faststart', '-an', `${out}.mp4`]);
    const bytes = statSync(`${out}.mp4`).size;
    if (bytes < maxBytes || crf >= 36) { console.log(`${out}.mp4: ${bytes} bytes (crf ${crf}); ${out}.webp: ${statSync(`${out}.webp`).size} bytes`); break; }
    crf += 2;
  }
} finally {
  await browser.close();
  rmSync(frames, { recursive: true, force: true });
}
