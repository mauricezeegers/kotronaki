// Language switch (Dutch is the default) and photo carousel.
(function () {
  'use strict';
  var T = {
    nl: {
      title: 'Kotronaki | Extra vergine olijfolie van onze familiegaard',
      desc: 'Kotronaki: extra vergine, koud geëxtraheerde olijfolie uit de olijfgaard van familie Antoniou in Messinia. € 12 voor een fles van 500 ml, € 10 voor navullen. Alleen afhalen bij Imkerij Hees van Maurice Zeegers.',
      langLabel: 'Taal',
      h1a: 'Elke olijfgaard heeft een verhaal.',
      h1b: 'Het onze begint bij Kotronaki, het kleine steentje.',
      story: 'Genoemd naar een van de olijfgaarden van onze familie op de Peloponnesos, weerspiegelt Kotronaki het land waar we van houden: rotsachtige Griekse grond, eeuwenoude olijfbomen en een familietraditie die op deze bijzondere plek geworteld is.',
      altTree: 'Tekening van een oude olijfboom voor een stenen huisje, met cipressen en bergen',
      unitBottle: '500 ml fles', unitRefill: 'Navullen',
      carousel: 'Foto’s', slides: 'Foto’s van Kotronaki', dots: 'Kies een foto', photoOf: 'Foto {n} van {m}',
      cap1: 'Kotronaki olijfboomgaard', cap2: 'Afhalen bij het kioskje', cap3: 'De olijvenoogst', cap4: 'Onze fles, oogst 2026',
      alt1: 'Twee mannen tussen de olijfbomen in de olijfgaard Kotronaki, met uitzicht over groene heuvels naar de zee',
      alt2: 'Het houten afhaalkioskje met het Kotronaki-bord naast een honingbord',
      alt3: 'Een man voert olijftakken in een groene oogstmachine tussen de olijfbomen',
      alt4: 'Stenen fles met beugelsluiting en het etiket van Kotronaki extra virgin olive oil',
      kiosk: 'Bij het kioskje van', pickup: 'Afhalen', direction: 'Route', newTab: 'opent in een nieuw tabblad',
      variety: 'Koroneiki olijven | Extra vergine | Koud geëxtraheerd',
      producer: 'Geproduceerd en gebotteld door: Familie Antoniou · Sidirokastro, 23200, Messinia',
      origin: 'Product van Griekenland',
      waText: 'Hallo, ik heb een vraag over de Kotronaki-olijfolie.',
      reserve: 'Reserveren', orderTitle: 'Flessen reserveren', orderLead: 'Je betaalt niet online, maar bij het afhalen.',
      fName: 'Naam (verplicht)', fContact: 'Hoe bereiken we je? Vul minstens één in.', fEmail: 'E-mail', fPhone: 'Telefoon of WhatsApp',
      fBottles: 'Flessen 500 ml (€ 12)', fRefills: 'Navullingen (€ 10)', fTotal: 'Totaal',
      fPickup: 'Afhaalplek', fKiosk: 'Kiosk Hees', fOther: 'Anders', fWhere: 'Waar wil je afhalen?',
      fNote: 'Opmerking (optioneel)', fConsent: 'Stuur mij een bericht bij de nieuwe oogst en rond kerst.',
      fPrivacy: 'We gebruiken je gegevens voor deze reservering. Ze staan in een Google-spreadsheet van Imkerij Hees.',
      send: 'Reservering versturen', close: 'Sluiten', sending: 'Bezig met versturen…',
      errName: 'Vul je naam in.', errContact: 'Vul een e-mailadres of telefoonnummer in.', errEmail: 'Controleer je e-mailadres.',
      errPhone: 'Controleer je telefoonnummer.', errAmount: 'Kies minstens één fles of navulling (hooguit 48 per soort).',
      errSend: 'Versturen is niet gelukt.', viaWhatsapp: 'Reserveer via WhatsApp',
      doneTitle: 'Bedankt voor de bestelling.', doneText: 'Wij nemen contact met je op.',
      again: 'Nog een reservering', sumBottles: 'Flessen', sumRefills: 'Navullingen',
      waOrder: 'Hallo, ik wil graag Kotronaki-olijfolie reserveren.'
    },
    de: {
      title: 'Kotronaki | Natives Olivenöl extra aus unserem Familienhain',
      desc: 'Kotronaki: natives Olivenöl extra, kalt extrahiert, aus dem Olivenhain der Familie Antoniou in Messinia. 12 € für die 500-ml-Flasche, 10 € zum Nachfüllen. Nur Abholung bei Imkerij Hees von Maurice Zeegers.',
      langLabel: 'Sprache',
      h1a: 'Jeder Olivenhain hat eine Geschichte.',
      h1b: 'Unsere beginnt bei Kotronaki, dem kleinen Stein.',
      story: 'Benannt nach einem der Olivenhaine unserer Familie auf dem Peloponnes, spiegelt Kotronaki das Land wider, das wir lieben: felsigen griechischen Boden, uralte Olivenbäume und eine Familientradition, die an diesem besonderen Ort verwurzelt ist.',
      altTree: 'Zeichnung eines alten Olivenbaums vor einem Steinhaus, mit Zypressen und Bergen',
      unitBottle: '500 ml Flasche', unitRefill: 'Nachfüllen',
      carousel: 'Fotos', slides: 'Fotos von Kotronaki', dots: 'Foto wählen', photoOf: 'Foto {n} von {m}',
      cap1: 'Olivenhain Kotronaki', cap2: 'Abholung am Kiosk', cap3: 'Die Olivenernte', cap4: 'Unsere Flasche, Ernte 2026',
      alt1: 'Zwei Männer zwischen den Olivenbäumen im Olivenhain Kotronaki, mit Blick über grüne Hügel zum Meer',
      alt2: 'Der hölzerne Abholkiosk mit dem Kotronaki-Schild neben einem Honigschild',
      alt3: 'Ein Mann steckt Olivenzweige in eine grüne Erntemaschine zwischen den Olivenbäumen',
      alt4: 'Steinzeugflasche mit Bügelverschluss und dem Etikett von Kotronaki extra virgin olive oil',
      kiosk: 'Am Kiosk von', pickup: 'Abholung', direction: 'Route', newTab: 'öffnet in einem neuen Tab',
      variety: 'Koroneiki-Oliven | Nativ extra | Kalt extrahiert',
      producer: 'Hergestellt und abgefüllt von: Familie Antoniou · Sidirokastro, 23200, Messinia',
      origin: 'Produkt aus Griechenland',
      waText: 'Hallo, ich habe eine Frage zum Kotronaki-Olivenöl.',
      reserve: 'Reservieren', orderTitle: 'Flaschen reservieren', orderLead: 'Du bezahlst nicht online, sondern bei der Abholung.',
      fName: 'Name (Pflichtfeld)', fContact: 'Wie erreichen wir dich? Bitte mindestens eines ausfüllen.', fEmail: 'E-Mail', fPhone: 'Telefon oder WhatsApp',
      fBottles: 'Flaschen 500 ml (12 €)', fRefills: 'Nachfüllungen (10 €)', fTotal: 'Gesamt',
      fPickup: 'Abholort', fKiosk: 'Kiosk Hees', fOther: 'Anderer Ort', fWhere: 'Wo möchtest du abholen?',
      fNote: 'Anmerkung (optional)', fConsent: 'Schickt mir eine Nachricht zur neuen Ernte und vor Weihnachten.',
      fPrivacy: 'Wir verwenden deine Angaben für diese Reservierung. Sie werden in einer Google-Tabelle von Imkerij Hees gespeichert.',
      send: 'Reservierung senden', close: 'Schließen', sending: 'Wird gesendet…',
      errName: 'Bitte gib deinen Namen ein.', errContact: 'Bitte gib eine E-Mail-Adresse oder Telefonnummer ein.', errEmail: 'Bitte prüfe deine E-Mail-Adresse.',
      errPhone: 'Bitte prüfe deine Telefonnummer.', errAmount: 'Wähle mindestens eine Flasche oder Nachfüllung (höchstens 48 je Art).',
      errSend: 'Das Senden hat nicht geklappt.', viaWhatsapp: 'Über WhatsApp reservieren',
      doneTitle: 'Danke für deine Bestellung.', doneText: 'Wir melden uns bei dir.',
      again: 'Noch eine Reservierung', sumBottles: 'Flaschen', sumRefills: 'Nachfüllungen',
      waOrder: 'Hallo, ich möchte Kotronaki-Olivenöl reservieren.'
    },
    en: {
      title: 'Kotronaki | Extra virgin olive oil from our family grove',
      desc: 'Kotronaki: extra virgin, cold extracted olive oil from the Antoniou family olive grove in Messinia. € 12 for a 500 ml bottle, € 10 for a refill. Pickup only at Imkerij Hees of Maurice Zeegers.',
      langLabel: 'Language',
      h1a: 'Every olive grove has a story.',
      h1b: 'Ours begins at Kotronaki, the little stone.',
      story: 'Named after one of our family’s olive groves in the Peloponnese, Kotronaki reflects the land we cherish: rocky Greek soil, enduring olive trees and a family tradition rooted in this special place.',
      altTree: 'Drawing of an old olive tree in front of a stone house, cypresses and mountains',
      unitBottle: '500 ml bottle', unitRefill: 'Refill',
      carousel: 'Photos', slides: 'Photos of Kotronaki', dots: 'Choose a photo', photoOf: 'Photo {n} of {m}',
      cap1: 'Kotronaki olive grove', cap2: 'Pickup at the kiosk', cap3: 'The olive harvest', cap4: 'Our bottle, harvest 2026',
      alt1: 'Two men standing between olive trees in the Kotronaki grove, looking out over green hills towards the sea',
      alt2: 'The wooden pickup kiosk with the Kotronaki sign next to a honey sign',
      alt3: 'A man feeding olive branches into a green harvesting machine between the olive trees',
      alt4: 'Stoneware bottle with a swing top and the Kotronaki extra virgin olive oil label',
      kiosk: 'At the kiosk of', pickup: 'Pickup', direction: 'Direction', newTab: 'opens in a new tab',
      variety: 'Koroneiki olives | Extra virgin | Cold extracted',
      producer: 'Produced and bottled by: The Antoniou Family · Sidirokastro, 23200, Messinia',
      origin: 'Product of Greece',
      waText: 'Hello, I have a question about the Kotronaki olive oil.',
      reserve: 'Reserve', orderTitle: 'Reserve bottles', orderLead: 'You do not pay online. You pay when you pick up.',
      fName: 'Name (required)', fContact: 'How can we reach you? Fill in at least one.', fEmail: 'Email', fPhone: 'Phone or WhatsApp',
      fBottles: '500 ml bottles (€ 12)', fRefills: 'Refills (€ 10)', fTotal: 'Total',
      fPickup: 'Pickup place', fKiosk: 'Kiosk Hees', fOther: 'Other', fWhere: 'Where would you like to pick up?',
      fNote: 'Note (optional)', fConsent: 'Send me a message about the new harvest and before Christmas.',
      fPrivacy: 'We use your details for this reservation. They are kept in a Google spreadsheet of Imkerij Hees.',
      send: 'Send reservation', close: 'Close', sending: 'Sending…',
      errName: 'Please enter your name.', errContact: 'Please enter an email address or phone number.', errEmail: 'Please check your email address.',
      errPhone: 'Please check your phone number.', errAmount: 'Choose at least one bottle or refill (48 of each at most).',
      errSend: 'Sending did not work.', viaWhatsapp: 'Reserve via WhatsApp',
      doneTitle: 'Thank you for your order.', doneText: 'We will contact you.',
      again: 'Another reservation', sumBottles: 'Bottles', sumRefills: 'Refills',
      waOrder: 'Hello, I would like to reserve Kotronaki olive oil.'
    }
  };
  var LANGS = ['nl', 'de', 'en'];
  var KEY = 'kotronaki-lang';

  function each(sel, fn) { Array.prototype.forEach.call(document.querySelectorAll(sel), fn); }

  function initial() {
    var q = /[?&]lang=(nl|de|en)\b/.exec(location.search);
    if (q) return q[1];
    try { var saved = localStorage.getItem(KEY); if (LANGS.indexOf(saved) > -1) return saved; } catch (e) { /* no storage */ }
    return 'nl';
  }

  function apply(lang) {
    var t = T[lang];
    document.documentElement.lang = lang;
    document.title = t.title;
    var d = document.querySelector('meta[name="description"]');
    if (d) d.setAttribute('content', t.desc);
    each('[data-i18n]', function (el) { el.textContent = t[el.getAttribute('data-i18n')]; });
    each('[data-i18n-alt]', function (el) { el.alt = t[el.getAttribute('data-i18n-alt')]; });
    each('[data-i18n-aria]', function (el) { el.setAttribute('aria-label', t[el.getAttribute('data-i18n-aria')]); });
    each('[data-i18n-caption]', function (el) { el.setAttribute('data-caption', t[el.getAttribute('data-i18n-caption')]); });
    var wa = document.getElementById('whatsapp');
    if (wa) wa.href = wa.getAttribute('data-wa') + '?text=' + encodeURIComponent(t.waText);
    each('.langs button', function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-lang') === lang)); });
    document.dispatchEvent(new CustomEvent('langchange', { detail: t }));
  }

  each('.langs button', function (b) {
    b.addEventListener('click', function () {
      var lang = b.getAttribute('data-lang');
      apply(lang);
      try { localStorage.setItem(KEY, lang); } catch (e) { /* choice not kept */ }
    });
  });
  window.kotronakiText = function () { return T[document.documentElement.lang] || T.nl; };

  // ---- photo carousel ----
  var root = document.getElementById('carousel');
  if (root) initCarousel(root);
  apply(initial());

  function initCarousel(root) {
  var track = root.querySelector('.slides');
  var slides = track.children;
  var caption = root.querySelector('figcaption');
  var dots = root.querySelector('.dots');
  var count = slides.length;
  var current = 0;
  var paused = false;
  var timer = null;
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  for (var i = 0; i < count; i++) {
    var b = document.createElement('button');
    b.type = 'button';
    b.setAttribute('aria-label', window.kotronakiText().photoOf.replace('{n}', i + 1).replace('{m}', count));
    b.addEventListener('click', go.bind(null, i, true));
    dots.appendChild(b);
  }

  function show(i) {
    current = i;
    caption.textContent = slides[i].getAttribute('data-caption') || '';
    Array.prototype.forEach.call(dots.children, function (d, n) {
      if (n === i) d.setAttribute('aria-current', 'true'); else d.removeAttribute('aria-current');
    });
  }

  function go(i, fromUser) {
    if (fromUser) stop();
    track.scrollTo({ left: i * track.clientWidth, behavior: reduce ? 'auto' : 'smooth' });
  }

  var ticking = false;
  track.addEventListener('scroll', function () {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(function () {
      ticking = false;
      var i = Math.round(track.scrollLeft / track.clientWidth);
      if (i !== current && i >= 0 && i < count) show(i);
    });
  }, { passive: true });

  function start() {
    if (reduce || timer) return;
    timer = setInterval(function () {
      if (!paused && !document.hidden) go((current + 1) % count, false);
    }, 12000);
  }
  function stop() { if (timer) { clearInterval(timer); timer = null; } }

  // Pause while the visitor looks at, touches or focuses the photos; a deliberate choice stops autoplay.
  root.addEventListener('mouseenter', function () { paused = true; });
  root.addEventListener('mouseleave', function () { paused = false; });
  root.addEventListener('focusin', function () { paused = true; });
  root.addEventListener('focusout', function () { paused = false; });
  track.addEventListener('touchstart', stop, { passive: true });
  track.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowRight') { e.preventDefault(); go(Math.min(current + 1, count - 1), true); }
    if (e.key === 'ArrowLeft') { e.preventDefault(); go(Math.max(current - 1, 0), true); }
  });

  document.addEventListener('langchange', function () {
    Array.prototype.forEach.call(dots.children, function (d, n) {
      d.setAttribute('aria-label', window.kotronakiText().photoOf.replace('{n}', n + 1).replace('{m}', count));
    });
    show(current);
  });

  show(0);
  start();
  }
})();
