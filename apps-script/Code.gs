/**
 * Web app behind the reservation form on kotronaki.be.
 * Writes to the sheet "Kotronaki klanten", tabs "Bestellingen" and "Klanten".
 * Never writes Bestellingen F:G or Klanten J:K: those are formulas.
 */

var SPREADSHEET_ID = '10pdZ1-EG3kHpur3VoH9KUguyNzMbXMhHY8MDN2eBJSM';

// Round written in Bestellingen B. Fill in RONDE_VAST to force one, e.g. 'Kerst 2027'.
var RONDE_VAST = '';
// Months (1-12) that belong to the harvest round; all other months are "Kerst".
// January and February get the year of the harvest, so January 2027 is "Oogst 2026".
var OOGST_MAANDEN = [9, 10, 11, 12, 1, 2];

// Notification of each reservation. Empty: the Google account that deployed the web app.
var MELDING_AAN = '';

var MAX_AANTAL = 48;

function doPost(e) {
  try {
    var data = JSON.parse(e.postData.contents);
    // Honeypot: tell the bot it worked and write nothing.
    if (data.website) return json({ ok: true });

    var order = validate(data);
    if (order.error) return json({ ok: false, error: order.error });

    var saved;
    var lock = LockService.getScriptLock();
    lock.waitLock(20000);
    try {
      // A resend of the same form (after a timeout) is not written twice.
      var cache = CacheService.getScriptCache();
      if (order.id && cache.get(order.id)) return json({ ok: true });
      saved = save(order);
      SpreadsheetApp.flush();
      if (order.id) cache.put(order.id, '1', 21600);
    } finally {
      lock.releaseLock();
    }
    notify(order, saved);
    return json({ ok: true });
  } catch (err) {
    console.error(err);
    return json({ ok: false, error: 'server' });
  }
}

function json(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}

function clean(value, max) {
  return String(value == null ? '' : value).replace(/[\u0000-\u001f\u007f]+/g, ' ').trim().slice(0, max);
}

// Keep visitor input from being read as a formula.
function asText(value) {
  return /^[=+\-@']/.test(value) ? "'" + value : value;
}

function amount(value) {
  var n = Number(value || 0);
  return Math.floor(n) === n && n >= 0 && n <= MAX_AANTAL ? n : NaN;
}

// Same rules as order.js.
function validate(data) {
  var o = {
    id: clean(data.id, 40),
    naam: clean(data.naam, 80),
    email: clean(data.email, 120),
    telefoon: clean(data.telefoon, 30),
    flessen: amount(data.flessen),
    navullingen: amount(data.navullingen),
    plek: data.plek === 'anders' ? 'anders' : 'Kiosk Hees',
    opmerking: clean(data.opmerking, 500),
    toestemming: data.toestemming === true
  };
  var plekTekst = clean(data.plekTekst, 120);
  if (o.plek === 'anders' && plekTekst) o.plek = 'anders (' + plekTekst + ')';

  if (!o.naam) return { error: 'naam' };
  if (!o.email && !o.telefoon) return { error: 'contact' };
  if (o.email && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(o.email)) return { error: 'email' };
  if (o.telefoon) {
    var digits = o.telefoon.replace(/\D/g, '').length;
    if (!/^\+?[0-9 ()./-]+$/.test(o.telefoon) || digits < 8 || digits > 15) return { error: 'telefoon' };
  }
  if (isNaN(o.flessen) || isNaN(o.navullingen) || o.flessen + o.navullingen < 1) return { error: 'aantal' };
  return o;
}

function ronde(date) {
  if (RONDE_VAST) return RONDE_VAST;
  var tz = 'Europe/Brussels';
  var maand = Number(Utilities.formatDate(date, tz, 'M'));
  var jaar = Number(Utilities.formatDate(date, tz, 'yyyy'));
  if (OOGST_MAANDEN.indexOf(maand) === -1) return 'Kerst ' + jaar;
  return 'Oogst ' + (maand <= 2 ? jaar - 1 : jaar);
}

// First row after the last one with a value in the given column. getLastRow() is no use here:
// the checkboxes and formulas run far below the data.
function nextRow(sheet, column) {
  var values = sheet.getRange(1, column, sheet.getMaxRows(), 1).getValues();
  var row = values.length;
  while (row > 1 && values[row - 1][0] === '') row--;
  return row + 1;
}

function ensureRows(sheet, lastRow) {
  var missing = lastRow - sheet.getMaxRows();
  if (missing > 0) sheet.insertRowsAfter(sheet.getMaxRows(), missing);
}

// Returns the name as it is in the list, adding the customer first when new.
function customer(sheet, o) {
  var rows = nextRow(sheet, 1) - 2;
  var names = rows > 0 ? sheet.getRange(2, 1, rows, 1).getValues() : [];
  var wanted = o.naam.toLowerCase();
  for (var i = 0; i < names.length; i++) {
    if (String(names[i][0]).trim().toLowerCase() === wanted) return { naam: String(names[i][0]), nieuw: false };
  }
  var row = rows + 2;
  ensureRows(sheet, row);
  sheet.getRange(row, 1, 1, 9).setValues([[
    asText(o.naam),
    'Overig',
    'Website',
    asText(o.email),
    o.telefoon ? "'" + o.telefoon : '',
    o.telefoon ? 'WhatsApp' : 'E-mail',
    'Klant',
    o.toestemming,
    o.toestemming
  ]]);
  return { naam: o.naam, nieuw: true };
}

function save(o) {
  var book = SpreadsheetApp.openById(SPREADSHEET_ID);
  var orders = book.getSheetByName('Bestellingen');
  var klant = customer(book.getSheetByName('Klanten'), o);
  var now = new Date();
  var note = 'Via website, afhalen: ' + o.plek + '. ' + o.opmerking;

  var lines = [];
  if (o.flessen) lines.push([o.flessen, 'Fles']);
  if (o.navullingen) lines.push([o.navullingen, 'Navulling']);

  var row = nextRow(orders, 3);
  ensureRows(orders, row + lines.length - 1);
  orders.getRange(row, 1, lines.length, 5).setValues(lines.map(function (line) {
    return [now, ronde(now), asText(klant.naam), line[0], line[1]];
  }));
  orders.getRange(row, 8, lines.length, 4).setValues(lines.map(function () {
    return [false, '', '', note.trim()];
  }));
  return { nieuw: klant.nieuw, sheetUrl: book.getUrl() };
}

// The reservation is already in the sheet, so a failed mail must not look like a failed order.
function notify(o, saved) {
  try {
    var message = {
      to: MELDING_AAN || Session.getEffectiveUser().getEmail(),
      subject: 'Kotronaki reservering: ' + o.naam + (saved.nieuw ? ' (nieuwe klant)' : ''),
      body: [
        saved.nieuw ? 'Nieuwe klant, neem contact op.' : 'Bekende klant. Controleer of de contactgegevens nog kloppen met de Sheet.',
        '',
        'Naam: ' + o.naam,
        'E-mail: ' + (o.email || '-'),
        'Telefoon/WhatsApp: ' + (o.telefoon || '-'),
        'Flessen 500 ml: ' + o.flessen,
        'Navullingen: ' + o.navullingen,
        'Afhalen: ' + o.plek,
        'Opmerking: ' + (o.opmerking || '-'),
        'Uitnodigen oogst en kerst: ' + (o.toestemming ? 'ja' : 'nee'),
        '',
        saved.sheetUrl
      ].join('\n')
    };
    if (o.email) message.replyTo = o.email;
    MailApp.sendEmail(message);
  } catch (err) {
    console.error(err);
  }
}
