/* Local interactions only. No analytics, network requests, or submitted data. */
(() => {
  const status = document.querySelector('[data-copy-status]');
  let dismissStatus;

  function announce(message) {
    if (!status) return;
    clearTimeout(dismissStatus);
    status.textContent = message;
    status.classList.add('is-visible');
    dismissStatus = setTimeout(() => {
      status.classList.remove('is-visible');
    }, 3500);
  }

  function legacyCopy(value) {
    const activeElement = document.activeElement;
    const field = document.createElement('textarea');
    field.value = value;
    field.readOnly = true;
    field.setAttribute('aria-label', '客服邮箱');
    Object.assign(field.style, { position: 'fixed', top: '0', left: '-9999px', opacity: '0' });
    document.body.appendChild(field);
    field.select();
    let copied = false;
    try { copied = document.execCommand('copy'); } catch { /* Selectable address remains available. */ }
    field.remove();
    if (activeElement instanceof HTMLElement) activeElement.focus({ preventScroll: true });
    return copied;
  }

  document.querySelectorAll('[data-copy-email]').forEach(button => {
    button.addEventListener('click', async () => {
      const email = button.dataset.copyEmail;
      let copied = false;
      if (navigator.clipboard && window.isSecureContext) {
        try {
          await navigator.clipboard.writeText(email);
          copied = true;
        } catch { /* Fall back for browsers with clipboard permission disabled. */ }
      }
      if (!copied) copied = legacyCopy(email);
      announce(copied ? '邮箱已复制' : '未能自动复制，请长按或选中上方邮箱地址复制');
    });
  });
})();
