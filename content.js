(() => {
  const GUARD_MS = 30000; // don't repeat a step within 30 s (prevents redirect loops)
  const PASSKEY_RE = /passkey|sicherheitsschl|security key/i;

  const once = (step) => {
    const key = 'hePasskey:' + step;
    if (Date.now() - Number(sessionStorage.getItem(key) || 0) < GUARD_MS) return false;
    sessionStorage.setItem(key, String(Date.now()));
    return true;
  };

  // Step 3: passkey page
  const passkeyBtn = document.getElementById('authenticateWebAuthnButton');
  if (passkeyBtn) {
    const hasError = document.querySelector('.alert-error, .pf-m-danger, .kc-feedback-text, #input-error');
    if (!hasError && once('webauthn')) passkeyBtn.click();
    return;
  }

  // Step 2: method selection page
  const selectForm = document.getElementById('kc-select-credential-form');
  if (selectForm) {
    const label = [...selectForm.querySelectorAll('h1, h2, h3, div, span, a, button')]
      .find((el) => el.children.length === 0 && PASSKEY_RE.test(el.textContent));
    const target = label && label.closest('button, a, [onclick], .select-auth-box-parent, .pf-c-data-list__item-row, .pf-v5-c-data-list__item-row');
    if (target && once('select')) target.click();
    return;
  }

  // Step 1: OTP page -> "Try another way"
  const tryForm = document.forms['kc-select-try-another-way-form'];
  if (document.querySelector('input#otp, input[name="otp"]') && tryForm && once('try')) tryForm.submit();
})();
