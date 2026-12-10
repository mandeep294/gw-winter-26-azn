/* en-startseite-contact-us-html — contact form, interim behaviour (stardust/dynamic-features.md row 3):
   validates like the source (required fields show "This field is mandatory") and, on every submit, sends
   NOTHING and shows a "no backend connected" notice (hidden at rest). No network request is made. */
(() => {
  const form = document.querySelector('form[data-no-backend]');
  if (!form) return;
  const notice = form.parentElement.querySelector('.cmp-dynamicform__form-error-msg');
  const valid = (el) => (el.type === 'checkbox' ? el.checked : el.value.trim() !== '');
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    let ok = true;
    form.querySelectorAll('[required]').forEach((el) => {
      const group = el.closest('.cmp-dynamicform__form-group');
      const good = valid(el);
      group.classList.toggle('has-error', !good);
      el.setAttribute('aria-invalid', String(!good));
      if (!good) ok = false;
    });
    if (!notice) return;
    notice.textContent = ok
      ? 'No backend connected: this form is a preview and your message was not sent.'
      : 'No backend connected: this form is a preview and sends nothing. Please complete the mandatory fields.';
    notice.hidden = false;
  });
  form.addEventListener('reset', () => {
    form.querySelectorAll('.has-error').forEach((g) => g.classList.remove('has-error'));
    if (notice) notice.hidden = true;
  });
})();
