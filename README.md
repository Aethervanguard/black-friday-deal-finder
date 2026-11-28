# RealPrice Friday v2 — Black Friday Deal Finder

[![make.fun](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![rank](https://make.fun/badge/black-friday-deal-finder-01/Aethervanguard/black-friday-deal-finder/rank.svg)](https://make.fun/bounty/black-friday-deal-finder-01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![reward](https://make.fun/badge/black-friday-deal-finder-01/Aethervanguard/black-friday-deal-finder/reward.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)

An entry for the [make.fun Black Friday deal finder bounty](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01): a static site of **172 verified Black Friday and Cyber Monday deals** (169 real deals + 3 flagged MSRP-inflated listings), checked on the evening of **28 Nov 2026**, from **21 stores**.

This is the second entry ("v2") after the first ("v1", 69 deals, Round 3 rank 2174 of 7,271). v2 is a separate, additional entry; v1 stays live. v2 is clearly stronger: more than twice the deals, 26 all-time lows, cross-store price checks for 9 products, and a flagged section that calls out fake discounts instead of celebrating them.

## What it does

- 169 verified deals, each with the product, its store, a link to it at that store, the sale price, the usual price, the saving, the evidence, and the named source that showed the price.
- A signal on every deal: **NEW LOW** (a source reports the lowest price yet), **STRONG** (40%+ off), **FAIR** (15–39% off), or **ROUTINE** (under 15% off).
- **Cross-store price checks**: 9 products sold at 2–3 stores each, listed side by side with the cheapest store marked — a deal that costs more elsewhere is not a win.
- **Flagged: MSRP-inflated**: 3 listings whose "was" price is inflated against the product's real selling history, listed so shoppers are not fooled.
- Search plus filters by category, store, minimum discount and signal, and sorting by biggest % off, biggest saving, or price.
- Works on desktop and on a phone, from static files with no network request.

## How the prices were checked

Every price was read on the evening of 28 Nov 2026 (WIB) from a deals source that names the store — The Shortcut, TechSpot, WIRED, Tom's Guide, CNET, Slickdeals, Benzinga, CNN, 9to5Toys, 9to5Google, Macworld, MacRumors, PhoneArena, DealNews, PopSci, Bob Vila, Lifehacker, TechFuelHQ and others. The source is named on each deal card, and the site says when the price was checked. Prices move fast on Black Friday weekend, so the store's page is the final word.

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
- `app/data.js` — the 172 verified deals
- `app/style.css` — the look
- `app/main.js` — search, filters, sorting, cross-store tables, flagged section
- `screenshots/` — 4 real renders of the site (desktop + phone)
- `main.ts` — the handover program
- `vendor/makefun-frontend.ts` — the kit's library, unchanged

RealPrice Friday is an independent deal board, not affiliated with any store or brand shown.
