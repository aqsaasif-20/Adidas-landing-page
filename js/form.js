export function initForm() {

  const SUBMIT_RESET_DELAY  = 3000;
  const POPUP_VISIBLE_DELAY = 3500;

  const form      = document.getElementById('contactForm');
  const submitBtn = document.getElementById('submitBtn');
  const popup     = document.getElementById('successPopup');

  if (!form || !submitBtn) return;

  function showError(fieldId, errorId, message) {
    const field = document.getElementById(fieldId);
    const error = document.getElementById(errorId);
    if (field) {
      field.classList.add('is-invalid');
      if (field.closest('.select-wrapper')) {
        field.closest('.select-wrapper').classList.add('is-invalid');
      }
    }
    if (error) {
      error.textContent = message;
      error.hidden = false;
    }
  }

  function clearError(fieldId, errorId) {
    const field = document.getElementById(fieldId);
    const error = document.getElementById(errorId);
    if (field) {
      field.classList.remove('is-invalid');
      if (field.closest('.select-wrapper')) {
        field.closest('.select-wrapper').classList.remove('is-invalid');
      }
    }
    if (error) error.hidden = true;
  }

  // Clear errors on input / change
  form.querySelector('#contact-name')?.addEventListener('input', () => {
    clearError('contact-name', 'name-error');
  });

  form.querySelector('#contact-email')?.addEventListener('input', () => {
    clearError('contact-email', 'email-error');
  });

  form.querySelector('#contact-country')?.addEventListener('change', () => {
    clearError('contact-country', 'country-error');
  });

  form.querySelector('#contact-state')?.addEventListener('change', () => {
    clearError('contact-state', 'state-error');
  });

  function showSuccessPopup() {
    if (!popup) return;
    popup.setAttribute('aria-hidden', 'false');
    popup.classList.add('show');
    setTimeout(() => {
      popup.classList.remove('show');
      popup.setAttribute('aria-hidden', 'true');
    }, POPUP_VISIBLE_DELAY);
  }

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const nameField    = form.querySelector('#contact-name');
    const emailField   = form.querySelector('#contact-email');
    const countryField = form.querySelector('#contact-country');
    const stateField   = form.querySelector('#contact-state');

    const name    = nameField?.value.trim()  ?? '';
    const email   = emailField?.value.trim() ?? '';
    const country = countryField?.value      ?? '';
    const state   = stateField?.value        ?? '';

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    let hasError = false;

    // Clear previous errors first
    clearError('contact-name',    'name-error');
    clearError('contact-email',   'email-error');
    clearError('contact-country', 'country-error');
    clearError('contact-state',   'state-error');

    // Validate name
    if (!name) {
      showError('contact-name', 'name-error', 'Name is required');
      hasError = true;
    }

    // Validate email
    if (!email) {
      showError('contact-email', 'email-error', 'Email is required');
      hasError = true;
    } else if (!emailRegex.test(email)) {
      showError('contact-email', 'email-error', 'Please enter a valid email address');
      hasError = true;
    }

    // Validate country
    if (!country) {
      showError('contact-country', 'country-error', 'Country is required');
      hasError = true;
    }

    // Validate state
    if (!state) {
      showError('contact-state', 'state-error', 'State is required');
      hasError = true;
    }

    if (hasError) return;

    // SUCCESS
    submitBtn.textContent = 'SUBMITTED!';
    submitBtn.disabled    = true;
    showSuccessPopup();
    form.reset();

    setTimeout(() => {
      submitBtn.textContent = 'SUBMIT';
      submitBtn.disabled    = false;
    }, SUBMIT_RESET_DELAY);
  });
}