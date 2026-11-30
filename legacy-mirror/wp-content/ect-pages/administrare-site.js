/* Page script for /administrare-site/: progressive enhancement for package CTA buttons.
   Without JS, every button still jumps cleanly to #formular_contact_bottom, mobile tabs work in pure CSS,
   and FAQ items work via native details/summary. */
(() => {
  const page = document.querySelector('.ect-page--administrare-site');
  if (!page) return;

  const message = document.getElementById('form-field-message1');
  if (!message) return;

  const buttons = page.querySelectorAll('[data-adm-msg]');
  buttons.forEach((button) => {
    button.addEventListener('click', () => {
      const preset = button.getAttribute('data-adm-msg');
      if (!preset) return;
      if (!message.value.trim() || [...buttons].some((b) => b.getAttribute('data-adm-msg') === message.value)) {
        message.value = preset;
      }
    });
  });
})();
