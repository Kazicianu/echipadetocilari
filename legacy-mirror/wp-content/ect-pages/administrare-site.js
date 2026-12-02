/* Page script for /administrare-site/: platform tabs (WAI-ARIA) and package handoff to the shared contact form.
   All platform panels stay in the HTML; without JS the CSS shows every panel cleanly. */
(() => {
  const page = document.querySelector('.ect-page--administrare-site');
  if (!page) return;

  /* 1. Platform selector tabs (supports ?platforma=wordpress|cod|shopify|altceva). */
  const tablist = page.querySelector('[data-mnt-tabs] [role="tablist"]');
  if (tablist) {
    const tabs = [...tablist.querySelectorAll('[role="tab"]')];
    const panelOf = (tab) => document.getElementById(tab.getAttribute('aria-controls'));

    const select = (tab, { focus = false } = {}) => {
      tabs.forEach((item) => {
        const on = item === tab;
        item.setAttribute('aria-selected', String(on));
        item.tabIndex = on ? 0 : -1;
        const panel = panelOf(item);
        if (panel) panel.hidden = !on;
      });
      if (focus) tab.focus();
    };

    tabs.forEach((tab, index) => {
      tab.addEventListener('click', () => select(tab));
      tab.addEventListener('keydown', (event) => {
        const last = tabs.length - 1;
        let next = null;
        if (event.key === 'ArrowRight') next = index === last ? 0 : index + 1;
        else if (event.key === 'ArrowLeft') next = index === 0 ? last : index - 1;
        else if (event.key === 'Home') next = 0;
        else if (event.key === 'End') next = last;
        if (next === null) return;
        event.preventDefault();
        select(tabs[next], { focus: true });
      });
    });

    const queryKey = new URLSearchParams(window.location.search).get('platforma');
    const requested = queryKey && tabs.find((tab) => tab.getAttribute('data-platform') === queryKey);
    const initial = requested || tabs.find((tab) => tab.getAttribute('aria-selected') === 'true') || tabs[0];
    if (initial) select(initial);
  }

  /* 2. Package CTA handoff: prefill contact message (without overwriting user text) and show dismissible plan badge. */
  let lastPrefill = '';
  const pickedBox = document.querySelector('[data-mnt-picked]');
  const pickedText = document.querySelector('[data-mnt-picked-label]');
  const pickedClear = document.querySelector('[data-mnt-picked-clear]');
  const messageField = () => document.getElementById('form-field-message1');

  const clearPicked = () => {
    if (pickedBox) pickedBox.hidden = true;
    const field = messageField();
    if (field && field.value === lastPrefill) {
      field.value = '';
      field.dispatchEvent(new Event('input', { bubbles: true }));
    }
    lastPrefill = '';
  };

  if (pickedClear) {
    pickedClear.addEventListener('click', clearPicked);
  }

  page.querySelectorAll('a.mnt-price__cta[data-prefill]').forEach((link) => {
    link.addEventListener('click', () => {
      const prefill = link.getAttribute('data-prefill');
      const label = link.getAttribute('data-plan-label');
      const field = messageField();
      if (pickedBox && pickedText && label) {
        pickedText.textContent = label;
        pickedBox.hidden = false;
      }
      if (field && prefill && (field.value.trim() === '' || field.value === lastPrefill)) {
        field.value = prefill;
        lastPrefill = prefill;
        field.dispatchEvent(new Event('input', { bubbles: true }));
        field.dispatchEvent(new Event('change', { bubbles: true }));
      }
    });
  });
})();
