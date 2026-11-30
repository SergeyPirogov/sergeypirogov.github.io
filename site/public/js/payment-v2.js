// Same flow as the old payment.js: USD price → UAH at the current rate (rounded up to 10),
// the Vercel proxy returns a Portmone payment URL, the browser goes there.
(function () {
  const FALLBACK_RATE = 42;
  const CACHE_KEY = 'uah_rate';
  const CACHE_TTL = 24 * 60 * 60 * 1000;
  const PAYMENT_API = 'https://payment-proxy-iota.vercel.app/api/generate-payment-url';

  async function getRate() {
    try {
      const cached = JSON.parse(localStorage.getItem(CACHE_KEY) || 'null');
      if (cached && Date.now() < cached.exp) return cached.rate;
    } catch (e) {}
    try {
      const r = await fetch('https://api.exchangerate-api.com/v4/latest/USD');
      const rate = (await r.json()).rates.UAH;
      try { localStorage.setItem(CACHE_KEY, JSON.stringify({ rate, exp: Date.now() + CACHE_TTL })); } catch (e) {}
      return rate;
    } catch (e) {
      return FALLBACK_RATE;
    }
  }

  const toUah = (usd, rate) => Math.ceil(usd * rate / 10) * 10;

  async function init() {
    const btn = document.querySelector('[data-price-usd]');
    if (!btn) return;
    const form = btn.closest('form');
    const input = form.querySelector('.payment-email-input');
    const err = form.parentElement.querySelector('.err');
    // Attach the handler first, so a click before the rate arrives still starts the payment.
    form.addEventListener('submit', async function (ev) {
      ev.preventDefault();
      err.hidden = true;
      const email = input.value.trim();
      if (!email || !input.checkValidity()) {
        input.classList.add('is-invalid');
        input.focus();
        return;
      }
      input.classList.remove('is-invalid');
      btn.disabled = true;
      try {
        const res = await fetch(PAYMENT_API, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            amount: toUah(parseFloat(btn.dataset.priceUsd), await getRate()),
            description: btn.dataset.description,
            attribute1: email,
          }),
        });
        if (!res.ok) throw new Error('the payment service did not answer');
        window.location.href = (await res.json()).paymentUrl;
      } catch (e) {
        btn.disabled = false;
        err.textContent = 'Could not start the payment: ' + e.message + '. Try again, or write to @spirogov on Telegram.';
        err.hidden = false;
      }
    });

    const rate = await getRate();
    btn.querySelector('.pay-amount').textContent = toUah(parseFloat(btn.dataset.priceUsd), rate).toLocaleString('uk-UA') + ' UAH';
  }

  document.readyState === 'loading' ? document.addEventListener('DOMContentLoaded', init) : init();
})();
