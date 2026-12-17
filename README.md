# Kotronaki

One-page website for Kotronaki extra virgin olive oil from the Antoniou family. Visitors read the story, reserve bottles with a form and pick up the oil at the Imkerij Hees kiosk or at an agreed place. No online payment and no web shop.

Static files served with GitHub Pages: no framework, no build step, no cookies and no tracking. The only external request is sending the reservation form. Address: https://kotronaki.be/ (also https://mauricezeegers.github.io/kotronaki/). kotronaki.gr redirects to kotronaki.be at the registrar (Theory 7).

## Structure

* `index.html`: the whole page. The Dutch text in it is the default and the fallback without JavaScript
* `script.js`: language switch (NL default, DE, EN; choice kept in `localStorage`, or `?lang=de` in the address) with all texts in the three languages, and the photo carousel (12 seconds per photo)
* `order.js`: the reservation popup (opens from the "Reserveren" button or `#reserveren`; total, checks, sending)
* `apps-script/Code.gs`: the web app that writes reservations to the Google Sheet
* `style.css`: all styling. Sizes use container units (`cqw`), so the card scales like the printed folder; below 760 px width it stacks into one column
* `assets/img/`: tree and olive branches cut out of the folder (transparent WebP), the gold fleur, and `og.jpg` for link previews
* `assets/photos/`: the carousel photos (grove, bottle, kiosk, harvest)
* `assets/fonts/`: self-hosted EB Garamond, Latin and Greek (SIL Open Font License)
* `favicon.svg`, `apple-touch-icon.png`

No cookies. Nothing is sent anywhere until a visitor submits the form.

## Local preview

```
python3 -m http.server 8765
```

Then open http://localhost:8765/

## Reservations

The form posts to a Google Apps Script web app, which writes to the sheet "Kotronaki klanten" (tabs Bestellingen and Klanten). The web app URL is `ENDPOINT` at the top of `order.js`. If it is emptied, the form and the "Reserveren" button are only shown on localhost.

A submission on localhost goes to the real web app and writes to the real sheet.

Setting it up again from scratch:

1. Open the sheet "Kotronaki klanten", then Extensions, Apps Script.
2. Replace the contents of `Code.gs` with `apps-script/Code.gs` and save.
3. Deploy, New deployment, type "Web app". Execute as: **Me**. Who has access: **Anyone**.
4. Authorise the script when asked and copy the web app URL (ends in `/exec`).
5. Paste it in `order.js`: `var ENDPOINT = 'https://script.google.com/macros/s/.../exec';`
6. Commit, push, and send one test reservation on the live site. Delete the test rows from both tabs.

After a change to `Code.gs`: Deploy, Manage deployments, edit, Version "New version", Deploy. The URL stays the same. A "New deployment" would give a new URL.

The maximum number per order is set at the top of `Code.gs`. The script writes by column position: if a column in Bestellingen or Klanten is added, moved or removed, update `Code.gs` and deploy a new version. Prices are in `index.html`, `script.js`, `order.js` and the tab Prijzen.

Each reservation also sends an e-mail to the account that deployed the web app (or to `MELDING_AAN` at the top of `Code.gs`). Google asks permission for this once.

The script matches customers by name. For a name already in Klanten it adds only the order; contact details of that customer are not changed. The invitation boxes in Klanten are left to set by hand.

## Changing texts and links

Texts are in `script.js` (object `T`, one block per language) and, for Dutch, also in `index.html` (look for `data-i18n`). Everything else is in `index.html`: prices (`.price`), the Greek line, the footer lines, the Direction link (Google Maps share link) and the WhatsApp link (`wa.me/32480644891` with a prefilled message).

## Replacing the photo

Export two WebP files, 700 and 1100 px wide, as `assets/photos/grove-700.webp` and `grove-1100.webp`. Keep the originals outside the repo; re-saving as WebP drops camera metadata such as GPS.

## Deploy

GitHub Pages serves branch `main`, folder `/` (Settings, Pages, "Deploy from a branch"). Every push to `main` is live after about a minute.

## Custom domain

The site is served at https://kotronaki.be/. The file `CNAME` holds that name; the DNS records at the registrar point to GitHub Pages:

| Type | Host | Value |
|---|---|---|
| A | @ | 185.199.108.153 |
| A | @ | 185.199.109.153 |
| A | @ | 185.199.110.153 |
| A | @ | 185.199.111.153 |
| AAAA | @ | 2606:50c0:8000::153 |
| AAAA | @ | 2606:50c0:8001::153 |
| AAAA | @ | 2606:50c0:8002::153 |
| AAAA | @ | 2606:50c0:8003::153 |
| CNAME | www | mauricezeegers.github.io. |

Check with `dig +short kotronaki.be A` and `dig +short www.kotronaki.be CNAME`. GitHub Pages serves one custom domain per site, so kotronaki.gr is forwarded to kotronaki.be by its registrar.

## HTTPS

Settings, Pages: wait until the DNS check succeeds and the certificate is issued (usually within an hour, at most a day), then tick "Enforce HTTPS". If no certificate appears, remove the custom domain, save, and enter it again. That was needed for manihousewithseaview.gr.

This repo is supported by Claude Code, commit messages are generated by Copilot.
