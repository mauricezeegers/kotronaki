// Language switch (Dutch is the default) and photo carousel.
(function () {
  'use strict';
  var T = {
    nl: {
      title: 'Kotronaki | Extra vergine olijfolie van onze familiegaard',
      desc: 'Kotronaki: extra vergine, koud geëxtraheerde olijfolie uit de olijfgaard van familie Antoniou in Messinia. € 12 voor een fles van 500 ml, € 10 voor navullen. Afhalen bij Imkerij Hees van Maurice Zeegers of op een afgesproken plek.',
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
      send: 'Reservering versturen', newCustomer: 'Ben je een nieuwe klant? Dan neem ik zelf contact met je op.', sending: 'Bezig met versturen…',
      errName: 'Vul je naam in.', errContact: 'Vul een e-mailadres of telefoonnummer in.', errEmail: 'Controleer je e-mailadres.',
      errPhone: 'Controleer je telefoonnummer.', errAmount: 'Kies minstens één fles of navulling (hooguit 48 per soort).',
      errSend: 'Versturen is niet gelukt.', viaWhatsapp: 'Reserveer via WhatsApp',
      doneTitle: 'Bedankt, je reservering is ontvangen.', doneText: 'Je betaalt bij het afhalen. Ben je een nieuwe klant? Dan neem ik zelf contact met je op.',
      again: 'Nog een reservering', sumBottles: 'Flessen', sumRefills: 'Navullingen',
      waOrder: 'Hallo, ik wil graag Kotronaki-olijfolie reserveren.'
    },
    de: {
      title: 'Kotronaki | Natives Olivenöl extra aus unserem Familienhain',
      desc: 'Kotronaki: natives Olivenöl extra, kalt extrahiert, aus dem Olivenhain der Familie Antoniou in Messinia. 12 € für die 500-ml-Flasche, 10 € zum Nachfüllen. Abholung bei Imkerij Hees von Maurice Zeegers oder an einem vereinbarten Ort.',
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
      send: 'Reservierung senden', newCustomer: 'Bist du neu bei uns? Dann melde ich mich persönlich bei dir.', sending: 'Wird gesendet…',
      errName: 'Bitte gib deinen Namen ein.', errContact: 'Bitte gib eine E-Mail-Adresse oder Telefonnummer ein.', errEmail: 'Bitte prüfe deine E-Mail-Adresse.',
      errPhone: 'Bitte prüfe deine Telefonnummer.', errAmount: 'Wähle mindestens eine Flasche oder Nachfüllung (höchstens 48 je Art).',
      errSend: 'Das Senden hat nicht geklappt.', viaWhatsapp: 'Über WhatsApp reservieren',
      doneTitle: 'Danke, deine Reservierung ist angekommen.', doneText: 'Bezahlt wird bei der Abholung. Bist du neu bei uns? Dann melde ich mich persönlich bei dir.',
      again: 'Noch eine Reservierung', sumBottles: 'Flaschen', sumRefills: 'Nachfüllungen',
      waOrder: 'Hallo, ich möchte Kotronaki-Olivenöl reservieren.'
    },
    en: {
      title: 'Kotronaki | Extra virgin olive oil from our family grove',
      desc: 'Kotronaki: extra virgin, cold extracted olive oil from the Antoniou family olive grove in Messinia. € 12 for a 500 ml bottle, € 10 for a refill. Pickup at Imkerij Hees of Maurice Zeegers or at an agreed place.',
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
      send: 'Send reservation', newCustomer: 'New customer? Then I will contact you myself.', sending: 'Sending…',
      errName: 'Please enter your name.', errContact: 'Please enter an email address or phone number.', errEmail: 'Please check your email address.',
      errPhone: 'Please check your phone number.', errAmount: 'Choose at least one bottle or refill (48 of each at most).',
      errSend: 'Sending did not work.', viaWhatsapp: 'Reserve via WhatsApp',
      doneTitle: 'Thank you, we have received your reservation.', doneText: 'You pay when you pick up. New customer? Then I will contact you myself.',
      again: 'Another reservation', sumBottles: 'Bottles', sumRefills: 'Refills',
      waOrder: 'Hello, I would like to reserve Kotronaki olive oil.'
    },
    el: {
      title: 'Kotronaki | Εξαιρετικό παρθένο ελαιόλαδο από τον ελαιώνα της οικογένειάς μας',
      desc: 'Kotronaki: εξαιρετικό παρθένο ελαιόλαδο ψυχρής εξαγωγής από τον ελαιώνα της οικογένειας Αντωνίου στη Μεσσηνία. 12 € το μπουκάλι των 500 ml, 10 € το ξαναγέμισμα. Παραλαβή από το Imkerij Hees του Maurice Zeegers ή από συμφωνημένο σημείο.',
      langLabel: 'Γλώσσα',
      h1a: 'Κάθε ελαιώνας έχει μια ιστορία.',
      h1b: 'Η δική μας αρχίζει στο Κοτρωνάκι, το μικρό λιθάρι.',
      story: 'Το Kotronaki πήρε το όνομά του από έναν από τους ελαιώνες της οικογένειάς μας στην Πελοπόννησο και καθρεφτίζει τη γη που αγαπάμε: βραχώδες ελληνικό χώμα, αιωνόβιες ελιές και μια οικογενειακή παράδοση ριζωμένη σε αυτόν τον ξεχωριστό τόπο.',
      altTree: 'Σχέδιο με μια παλιά ελιά μπροστά σε ένα πέτρινο σπίτι, κυπαρίσσια και βουνά',
      unitBottle: '500 ml', unitRefill: 'Γέμισμα',
      carousel: 'Φωτογραφίες', slides: 'Φωτογραφίες του Kotronaki', dots: 'Επιλογή φωτογραφίας', photoOf: 'Φωτογραφία {n} από {m}',
      cap1: 'Ο ελαιώνας Κοτρωνάκι', cap2: 'Παραλαβή από το περίπτερο', cap3: 'Η συγκομιδή της ελιάς', cap4: 'Το μπουκάλι μας, συγκομιδή 2026',
      alt1: 'Δύο άντρες ανάμεσα στις ελιές του ελαιώνα Κοτρωνάκι, με θέα στους πράσινους λόφους ως τη θάλασσα',
      alt2: 'Το ξύλινο περίπτερο παραλαβής με την πινακίδα Kotronaki δίπλα σε μια πινακίδα για μέλι',
      alt3: 'Ένας άντρας βάζει κλαδιά ελιάς σε πράσινη μηχανή συγκομιδής ανάμεσα στα δέντρα',
      alt4: 'Πήλινο μπουκάλι με μεταλλικό κούμπωμα και την ετικέτα Kotronaki extra virgin olive oil',
      kiosk: 'Στο περίπτερο του', pickup: 'Παραλαβή', direction: 'Διαδρομή', newTab: 'ανοίγει σε νέα καρτέλα',
      variety: 'Κορωνέικες ελιές | Εξαιρετικό παρθένο | Ψυχρή εξαγωγή',
      producer: 'Παραγωγή και εμφιάλωση: Οικογένεια Αντωνίου · Σιδηρόκαστρο, 23200, Μεσσηνία',
      origin: 'Προϊόν Ελλάδας',
      waText: 'Γεια σας, έχω μια ερώτηση για το ελαιόλαδο Kotronaki.',
      reserve: 'Κράτηση', orderTitle: 'Κράτηση μπουκαλιών', orderLead: 'Δεν πληρώνετε online, αλλά κατά την παραλαβή.',
      fName: 'Όνομα (υποχρεωτικό)', fContact: 'Πώς θα σας βρούμε; Συμπληρώστε τουλάχιστον ένα.', fEmail: 'Email', fPhone: 'Τηλέφωνο ή WhatsApp',
      fBottles: 'Μπουκάλια 500 ml (12 €)', fRefills: 'Ξαναγεμίσματα (10 €)', fTotal: 'Σύνολο',
      fPickup: 'Σημείο παραλαβής', fKiosk: 'Περίπτερο στο Hees', fOther: 'Άλλο', fWhere: 'Από πού θέλετε να παραλάβετε;',
      fNote: 'Σχόλιο (προαιρετικό)', fConsent: 'Στείλτε μου μήνυμα για τη νέα συγκομιδή και πριν από τα Χριστούγεννα.',
      fPrivacy: 'Χρησιμοποιούμε τα στοιχεία σας για αυτή την κράτηση. Αποθηκεύονται σε υπολογιστικό φύλλο Google του Imkerij Hees.',
      send: 'Αποστολή κράτησης', newCustomer: 'Είστε νέος πελάτης; Τότε θα επικοινωνήσω ο ίδιος μαζί σας.', sending: 'Αποστολή…',
      errName: 'Γράψτε το όνομά σας.', errContact: 'Γράψτε email ή αριθμό τηλεφώνου.', errEmail: 'Ελέγξτε το email σας.',
      errPhone: 'Ελέγξτε τον αριθμό τηλεφώνου.', errAmount: 'Διαλέξτε τουλάχιστον ένα μπουκάλι ή ξαναγέμισμα (έως 48 από το καθένα).',
      errSend: 'Η αποστολή δεν έγινε.', viaWhatsapp: 'Κράτηση μέσω WhatsApp',
      doneTitle: 'Ευχαριστούμε, λάβαμε την κράτησή σας.', doneText: 'Πληρώνετε κατά την παραλαβή. Είστε νέος πελάτης; Τότε θα επικοινωνήσω ο ίδιος μαζί σας.',
      again: 'Νέα κράτηση', sumBottles: 'Μπουκάλια', sumRefills: 'Ξαναγεμίσματα',
      waOrder: 'Γεια σας, θέλω να κάνω κράτηση για ελαιόλαδο Kotronaki.'
    }
  };
  var LANGS = ['nl', 'de', 'en', 'el'];
  var KEY = 'kotronaki-lang';

  function each(sel, fn) { Array.prototype.forEach.call(document.querySelectorAll(sel), fn); }

  function initial() {
    var q = /[?&]lang=(nl|de|en|el)\b/.exec(location.search);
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
