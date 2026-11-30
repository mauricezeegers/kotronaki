(function () {
  'use strict';
  var LANGS = ['nl', 'de', 'en', 'el'];
  var KEY = 'kotronaki-lang';
  var texts = null;
  var buttons = document.querySelectorAll('[data-lang]');

  function stored() {
    try { return localStorage.getItem(KEY); } catch (e) { return null; }
  }

  function remember(lang) {
    try { localStorage.setItem(KEY, lang); } catch (e) { /* private mode: choice is not kept */ }
  }

  function preferred() {
    var saved = stored();
    if (LANGS.indexOf(saved) > -1) return saved;
    var list = navigator.languages || [navigator.language || ''];
    for (var i = 0; i < list.length; i++) {
      var code = String(list[i]).slice(0, 2).toLowerCase();
      if (LANGS.indexOf(code) > -1) return code;
    }
    return 'en';
  }

  function each(selector, fn) {
    Array.prototype.forEach.call(document.querySelectorAll(selector), fn);
  }

  function apply(lang) {
    var t = texts[lang];
    document.documentElement.lang = lang;
    document.title = t.title;
    document.querySelector('meta[name="description"]').setAttribute('content', t.desc);
    each('[data-i18n]', function (el) { el.textContent = t[el.getAttribute('data-i18n')]; });
    each('[data-i18n-alt]', function (el) { el.alt = t[el.getAttribute('data-i18n-alt')]; });
    each('[data-i18n-aria]', function (el) { el.setAttribute('aria-label', t[el.getAttribute('data-i18n-aria')]); });
    var wa = document.getElementById('whatsapp');
    wa.href = wa.getAttribute('data-wa') + '?text=' + encodeURIComponent(t.waText);
    Array.prototype.forEach.call(buttons, function (b) {
      b.setAttribute('aria-pressed', String(b.getAttribute('data-lang') === lang));
    });
  }

  fetch('translations.json')
    .then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); })
    .then(function (json) {
      texts = json;
      apply(preferred());
      Array.prototype.forEach.call(buttons, function (b) {
        b.addEventListener('click', function () {
          var lang = b.getAttribute('data-lang');
          apply(lang);
          remember(lang);
        });
      });
    })
    .catch(function () {
      var nav = document.querySelector('.langs');
      if (nav) nav.hidden = true;
    });
})();
