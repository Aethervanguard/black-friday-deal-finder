# RealPrice Friday — Black Friday Deal Finder

[![make.fun](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![rank](https://make.fun/badge/black-friday-deal-finder-01/Aethervanguard/black-friday-deal-finder/rank.svg)](https://make.fun/bounty/black-friday-deal-finder-01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![reward](https://make.fun/badge/black-friday-deal-finder-01/Aethervanguard/black-friday-deal-finder/reward.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)

An entry for the [make.fun Black Friday deal finder bounty](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01): a static site of **69 real Black Friday and Cyber Monday deals**, checked on **28 Nov 2026**, from **Amazon, Best Buy, Walmart, Target, Newegg and eBay**.

## What it does

- 69 verified deals, each with the product, its store, a link to it at that store, the sale price, the usual price, the saving, and when the price was checked.
- A signal on every deal that says whether it is really a deal: **NEW LOW** (lowest price reported this year), **STRONG** (40%+ off), **FAIR** (15–39% off), or **ROUTINE** (under 15% off) — with the evidence on the card.
- Search plus filters by category, store, minimum discount and signal, and sorting by biggest % off, biggest saving, or price.
- Works on desktop and on a phone, from static files with no network request.

## How the prices were checked

Every price was read on 28 Nov 2026 from a deals source that names the store — The Shortcut, TechSpot, WIRED, Benzinga via TradingView, FINCHANNEL, The Gadgets Central, The Sun Report, Daily Fox News, or a live price check. The source is named on each deal card, and the site says when the price was checked. Prices move fast on Black Friday weekend, so the store's page is the final word.

## Run it

```sh
# serve app/ with any static server, then open http://localhost:8080
npx serve app
# or: python3 -m http.server 8080 --directory app
```

## Hand it in

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` (Node 22) copies `app/` and `screenshots/` to the output directory and writes `dossier.json` with the vendored make.fun library in `vendor/makefun-frontend.ts`.

## Layout

- `app/index.html` — the page
- `app/data.js` — the 69 verified deals
- `app/style.css` — the look
- `app/main.js` — search, filters, sorting, rendering
- `screenshots/` — 4 real renders of the site (desktop + phone)
- `main.ts` — the handover program
- `vendor/makefun-frontend.ts` — the kit's library, unchanged

RealPrice Friday is an independent deal board, not affiliated with any store or brand shown.
