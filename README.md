# Kotronaki

One-page website for Kotronaki extra virgin olive oil from the Antoniou family. Visitors read the story, reserve bottles with a form and pick up the oil at the Imkerij Hees kiosk or at an agreed place. No online payment and no web shop.

Static files served with GitHub Pages: no framework, no build step, no cookies and no tracking. The only external request is sending the reservation form. Address: https://kotronaki.be/ (also https://mauricezeegers.github.io/kotronaki/). kotronaki.gr redirects to kotronaki.be at the registrar (Theory 7).

## Structure

* `index.html`: the whole page. The Dutch text in it is the default and the fallback without JavaScript
* `script.js`: language switch (NL default, DE, EN, EL; choice kept in `localStorage`, or `?lang=de` in the address) with all texts in the four languages, and the photo carousel (12 seconds per photo)
* `order.js`: the reservation form (total, checks, sending)
* `apps-script/Code.gs`: the web app that writes reservations to the Google Sheet
* `style.css`: all styling. Sizes use container units (`cqw`), so the card scales like the printed folder; below 760 px width it stacks into one column
* `assets/img/`: tree and olive branches cut out of the folder (transparent WebP), the gold fleur, and `og.jpg` for link previews
* `assets/photos/`: the carousel photos (grove, bottle, kiosk, harvest)
* `assets/fonts/`: self-hosted Crimson Text, plus EB Garamond for Greek letters (SIL Open Font License)
* `favicon.svg`, `apple-touch-icon.png`

No cookies. Nothing is sent anywhere until a visitor submits the form.

## Local preview

```
python3 -m http.server 8765
```

Then open http://localhost:8765/

## Reservations

The form posts to a Google Apps Script web app, which writes to the sheet "Kotronaki klanten" (tabs Bestellingen and Klanten). While `ENDPOINT` in `order.js` is empty, the form and the "Reserveren" button are only shown on localhost, where sending ends in the error message with the WhatsApp link.

Deploy once:

1. Open the sheet "Kotronaki klanten", then Extensions, Apps Script.
2. Replace the contents of `Code.gs` with `apps-script/Code.gs` and save.
3. Deploy, New deployment, type "Web app". Execute as: **Me**. Who has access: **Anyone**.
4. Authorise the script when asked and copy the web app URL (ends in `/exec`).
5. Paste it in `order.js`: `var ENDPOINT = 'https://script.google.com/macros/s/.../exec';`
6. Commit, push, and send one test reservation on the live site. Delete the test rows from both tabs.

After a change to `Code.gs`: Deploy, Manage deployments, edit, Version "New version", Deploy. The URL stays the same. A "New deployment" would give a new URL.

The round (`Oogst 2026`, `Kerst 2027`) and the maximum number per order are set at the top of `Code.gs`. Prices are in `index.html`, `script.js`, `order.js` and the tab Prijzen.

Each reservation also sends an e-mail to the account that deployed the web app (or to `MELDING_AAN` at the top of `Code.gs`). Google asks permission for this once.

The script matches customers by name. For a name already in Klanten it adds only the order; contact details and the invitation boxes of that customer are not changed.

## Changing texts and links

Texts are in `script.js` (object `T`, one block per language) and, for Dutch, also in `index.html` (look for `data-i18n`). Everything else is in `index.html`: prices (`.price`), the Greek line, the footer lines, the Direction link (Google Maps share link) and the WhatsApp link (`wa.me/32480644891` with a prefilled message).

## Replacing the photo

Export two WebP files, 700 and 1100 px wide, as `assets/photos/grove-700.webp` and `grove-1100.webp`. Keep the originals outside the repo; re-saving as WebP drops camera metadata such as GPS.

## Deploy

GitHub Pages serves branch `main`, folder `/` (Settings, Pages, "Deploy from a branch"). Every push to `main` is live after about a minute.

## Custom domain

Not registered or configured yet, so there is no `CNAME` file. The steps are the same for `kotronaki.be` and `kotronaki.gr`; replace `kotronaki.be` below with the chosen domain.

1. Register the domain.
2. Verify it on your GitHub account: account Settings, Pages, "Add a domain". Add the TXT record GitHub shows (host `_github-pages-challenge-mauricezeegers`) and leave it in place.
3. At the DNS provider, remove default parking records (including wildcards), then add:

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

Leave any MX, SPF and DMARC records as they are.

4. In the repo: Settings, Pages, "Custom domain", enter `kotronaki.be`, Save. GitHub commits a file `CNAME` containing that one line. Run `git pull` afterwards.
5. Replace the old address in `index.html` (canonical and Open Graph tags):

```
sed -i '' 's#https://mauricezeegers.github.io/kotronaki/#https://kotronaki.be/#g' index.html
```

6. Check DNS: `dig +short kotronaki.be A` and `dig +short www.kotronaki.be CNAME`.

GitHub Pages serves one custom domain per site. Point a second domain to the first with the forwarding service of its registrar (choose one that supports forwarding over HTTPS).

## HTTPS

Settings, Pages: wait until the DNS check succeeds and the certificate is issued (usually within an hour, at most a day), then tick "Enforce HTTPS". If no certificate appears, remove the custom domain, save, and enter it again. That was needed for manihousewithseaview.gr.

This repo is supported by Claude Code, commit messages are generated by Copilot.
