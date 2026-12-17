// Reservation form. Texts live in script.js (object T).
(function () {
  'use strict';
  // URL of the Google Apps Script web app (ends in /exec). See README, "Reservations".
  // While this is empty, the form and its button are only shown on localhost.
  var ENDPOINT = 'https://script.google.com/macros/s/AKfycbzYicFPOG9sNMfBoSBOfsHTRhsW_qYsDsXi7tj1OtsWhjVYK5QaYXY3tD88J8mPKngxcQ/exec';
  var PRICE_BOTTLE = 12, PRICE_REFILL = 10, MAX = 48;

  var dialog = document.getElementById('reserveren');
  var form = document.getElementById('order-form');
  if (!dialog || !form || !dialog.showModal) return;
  if (!ENDPOINT && !/^(localhost|127\.0\.0\.1)$/.test(location.hostname)) return;

  function open() { if (!dialog.open) dialog.showModal(); }
  Array.prototype.forEach.call(document.querySelectorAll('[data-order-link]'), function (a) {
    a.hidden = false;
    a.addEventListener('click', function (e) { e.preventDefault(); open(); });
  });

  var el = form.elements;
  var total = document.getElementById('order-total');
  var where = document.getElementById('order-where');
  var error = document.getElementById('order-error');
  var waLink = document.getElementById('order-wa');
  var done = document.getElementById('order-done');
  var summary = document.getElementById('order-summary');
  var button = form.querySelector('[type="submit"]');
  var errorKey = null;
  var sent = null;
  var busy = false;
  var id = newId();

  function t() { return window.kotronakiText(); }
  function newId() { return Date.now().toString(36) + Math.random().toString(36).slice(2, 10); }
  function count(input) {
    var v = input.value.trim();
    if (v === '') return 0;
    var n = Number(v);
    return Number.isInteger(n) && n >= 0 && n <= MAX ? n : NaN;
  }
  function euro(n) { return '€ ' + n; }

  function values() {
    return {
      id: id,
      naam: el.naam.value.trim(),
      email: el.email.value.trim(),
      telefoon: el.telefoon.value.trim(),
      flessen: count(el.flessen),
      navullingen: count(el.navullingen),
      plek: el.plek.value,
      plekTekst: el.plek.value === 'anders' ? el.plekTekst.value.trim() : '',
      opmerking: el.opmerking.value.trim(),
      website: el.website.value
    };
  }

  // Same rules as apps-script/Code.gs.
  function check(v) {
    if (!v.naam) return ['errName', el.naam];
    if (!v.email && !v.telefoon) return ['errContact', el.email];
    if (v.email && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.email)) return ['errEmail', el.email];
    var digits = v.telefoon.replace(/\D/g, '').length;
    if (v.telefoon && (!/^\+?[0-9 ()./-]+$/.test(v.telefoon) || digits < 8 || digits > 15)) return ['errPhone', el.telefoon];
    if (isNaN(v.flessen) || isNaN(v.navullingen) || v.flessen + v.navullingen < 1) return ['errAmount', el.flessen];
    return null;
  }

  function render() {
    var f = count(el.flessen) || 0, n = count(el.navullingen) || 0;
    total.textContent = euro(f * PRICE_BOTTLE + n * PRICE_REFILL);
    where.hidden = el.plek.value !== 'anders';
    button.firstElementChild.textContent = t()[busy ? 'sending' : 'send'];
    if (errorKey) error.firstElementChild.textContent = t()[errorKey];
    if (sent) {
      summary.textContent = t().sumBottles + ': ' + sent.flessen + ' · ' + t().sumRefills + ': ' + sent.navullingen +
        ' · ' + t().fTotal + ': ' + euro(sent.flessen * PRICE_BOTTLE + sent.navullingen * PRICE_REFILL);
    }
  }

  function showError(key, withWhatsApp, v) {
    errorKey = key;
    error.hidden = false;
    waLink.hidden = !withWhatsApp;
    if (withWhatsApp) {
      // Prefill the message so the visitor does not have to type the order again.
      var text = [t().waOrder, t().sumBottles + ': ' + v.flessen, t().sumRefills + ': ' + v.navullingen,
        t().fPickup + ': ' + (v.plek === 'anders' ? v.plekTekst || t().fOther : t().fKiosk), v.naam];
      waLink.href = 'https://wa.me/32480644891?text=' + encodeURIComponent(text.join('\n'));
    }
    render();
  }

  function hideError() { errorKey = null; error.hidden = true; }

  function send(v) {
    if (!ENDPOINT) return Promise.reject(new Error('no endpoint'));
    var abort = new AbortController();
    var timer = setTimeout(function () { abort.abort(); }, 30000);
    // A plain text body keeps this a "simple" request: Apps Script cannot answer a CORS preflight.
    return fetch(ENDPOINT, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(v), signal: abort.signal })
      .then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); })
      .then(function (json) { if (!json.ok) throw new Error(json.error); })
      .finally(function () { clearTimeout(timer); });
  }

  form.addEventListener('input', function () { hideError(); render(); });
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    if (busy) return;
    hideError();
    var v = values();
    var problem = check(v);
    if (problem) { showError(problem[0]); problem[1].focus(); return; }
    busy = true;
    button.disabled = true;
    render();
    send(v).then(function () {
      sent = v;
      form.hidden = true;
      done.hidden = false;
      done.focus();
    }, function () {
      showError('errSend', true, v);
    }).then(function () {
      busy = false;
      button.disabled = false;
      render();
    });
  });

  function startOver() {
    form.reset();
    sent = null;
    id = newId();
    done.hidden = true;
    form.hidden = false;
    render();
  }
  document.getElementById('order-again').addEventListener('click', function () {
    startOver();
    el.naam.focus();
  });

  // Close with the cross, Escape or a click next to the popup. Typed input is kept until it is sent.
  document.getElementById('order-close').addEventListener('click', function () { dialog.close(); });
  document.getElementById('order-back').addEventListener('click', function () {
    dialog.close();
    window.scrollTo(0, 0);
  });
  var downOutside = false;
  function outside(e) {
    var r = dialog.getBoundingClientRect();
    return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
  }
  dialog.addEventListener('mousedown', function (e) { downOutside = e.target === dialog && outside(e); });
  dialog.addEventListener('click', function (e) { if (downOutside && e.target === dialog && outside(e)) dialog.close(); });
  dialog.addEventListener('close', function () {
    if (sent) startOver();
    if (location.hash === '#reserveren') history.replaceState(null, '', location.pathname + location.search);
  });
  // kotronaki.be/#reserveren opens the form directly.
  if (location.hash === '#reserveren') open();
  document.addEventListener('langchange', render);
  render();
})();
