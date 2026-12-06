// Pay button → the payment proxy → Portmone.
// The browser sends only the course id and the email: the proxy reads the price from /trainings/prices.json,
// converts it at the NBU rate, numbers the order and builds the Portmone link (success page: /thanks/).
(function () {
  const API = 'https://payment-proxy-iota.vercel.app/api';

  async function init() {
    const btn = document.querySelector('[data-course]');
    if (!btn) return;
    const course = btn.dataset.course;
    const form = btn.closest('form');
    const input = form.querySelector('.payment-email-input');
    const err = form.parentElement.querySelector('.err');
    const amount = btn.querySelector('.pay-amount');

    // Attach the handler first, so a click before the price arrives still starts the payment.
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
        const res = await fetch(API + '/generate-payment-url', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ course: course, email: email }),
        });
        const data = await res.json().catch(function () { return {}; });
        if (!res.ok || !data.paymentUrl) throw new Error(data.error || (document.documentElement.dataset.ui === 'uk' ? 'платіжний сервіс не відповів' : 'the payment service did not answer'));
        window.location.href = data.paymentUrl;
      } catch (e) {
        btn.disabled = false;
        err.textContent = document.documentElement.dataset.ui === 'uk'
          ? 'Не вдалося почати оплату: ' + e.message + '. Спробуйте ще раз або напишіть @spirogov у Telegram.'
          : 'Could not start the payment: ' + e.message + '. Try again, or write to @spirogov on Telegram.';
        err.hidden = false;
      }
    });

    // Show the price in UAH that Portmone will charge; the USD price stays if this fails.
    try {
      const res = await fetch(API + '/quote?course=' + encodeURIComponent(course));
      if (res.ok) amount.textContent = (await res.json()).uah.toLocaleString('uk-UA') + (document.documentElement.dataset.ui === 'uk' ? ' грн' : ' UAH');
    } catch (e) {}
  }

  document.readyState === 'loading' ? document.addEventListener('DOMContentLoaded', init) : init();
})();
