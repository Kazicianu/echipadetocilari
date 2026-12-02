/* Shows the fixed back-to-top arrow after one screen of scrolling; scripts/lib/back-to-top.mjs holds the rules. */
(() => {
  const root = document.documentElement;
  const update = () => root.classList.toggle('ect-scrolled', window.scrollY >= window.innerHeight);
  window.addEventListener('scroll', update, { passive: true });
  window.addEventListener('resize', update);
  update();

  // Mute when covering interactive bottom-right controls: the homepage carousel or the contact form on narrow phones.
  const narrow = typeof window.matchMedia === 'function' ? window.matchMedia('(max-width: 767px)') : null;
  const showcase = [...document.querySelectorAll('.ect-showcase')];
  const contact = [...document.querySelectorAll('#formular_contact_bottom')];
  const muters = [...showcase, ...contact];
  if (!muters.length || !('IntersectionObserver' in window)) return;
  const inside = new Set();
  const syncMute = () => {
    const active = [...inside].some((el) => !contact.includes(el) || Boolean(narrow && narrow.matches));
    root.classList.toggle('ect-top-muted', active);
  };
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => (entry.isIntersecting ? inside.add(entry.target) : inside.delete(entry.target)));
    syncMute();
  }, { rootMargin: '-75% 0px 0px 0px' });
  muters.forEach(el => observer.observe(el));
  if (narrow && typeof narrow.addEventListener === 'function') narrow.addEventListener('change', syncMute);
})();
