// Newsletter sign-up, confirm and unsubscribe. Talks to the Netlify functions
// in netlify/functions/; the Supabase key never reaches the browser.
(function () {
  const API = '/.netlify/functions/';

  async function post(fn, body) {
    const res = await fetch(API + fn, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    });
    let data = {};
    try { data = await res.json(); } catch (e) { /* empty body */ }
    if (!res.ok) throw new Error(data.error || 'Something went wrong. Please try again.');
    return data;
  }

  document.querySelectorAll('[data-newsletter-form]').forEach((form) => {
    const status = form.querySelector('.nl-status');
    const button = form.querySelector('button[type=submit]');
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const email = form.email.value.trim();
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        status.textContent = 'Please enter a valid email address.';
        form.email.focus();
        return;
      }
      button.disabled = true;
      status.textContent = 'Sending…';
      try {
        await post('newsletter-subscribe', {
          email,
          lang: form.lang.value,
          website: form.website.value,
        });
        status.textContent = 'Almost done: check your inbox for a confirmation link.';
        form.reset();
      } catch (err) {
        status.textContent = err.message;
      } finally {
        button.disabled = false;
      }
    });
  });

  const action = document.querySelector('[data-newsletter-action]');
  if (action) {
    const kind = action.dataset.newsletterAction;
    const token = new URLSearchParams(location.search).get('token') || '';
    const show = (state) => action.querySelectorAll('[data-state]').forEach((el) => {
      el.hidden = el.dataset.state !== state;
    });
    if (!/^[a-f0-9]{32,64}$/.test(token)) { show('error'); return; }
    action.querySelector('button').addEventListener('click', async (e) => {
      e.target.disabled = true;
      try {
        await post(kind === 'confirm' ? 'newsletter-confirm' : 'newsletter-unsubscribe', { token });
        show('done');
      } catch (err) {
        show('error');
      }
    });
  }
})();
