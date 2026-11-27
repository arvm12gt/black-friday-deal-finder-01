# Deal Lantern — Black Friday 2026, checked live

[![make.fun](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01)
[![rank](https://make.fun/badge/black-friday-deal-finder-01/arvm12gt/black-friday-deal-finder-01/rank.svg)](https://make.fun/bounty/black-friday-deal-finder-01)
[![reward](https://make.fun/badge/black-friday-deal-finder-01/arvm12gt/black-friday-deal-finder-01/reward.svg)](https://make.fun/bounty/black-friday-deal-finder-01)

A Black Friday deal finder built for the [make.fun bounty](https://make.fun/bounty/black-friday-deal-finder-01): 27 real deals, each found and checked on 27 November 2026, Black Friday itself.

## What makes it different

Most deal sites list prices nobody verified. Deal Lantern lists only deals a store page or a deals source naming the store showed at that price when checked — and says so on every card, with the source and its own update date. Each deal carries an honest verdict:

- **NEW LOW** — the source reports an all-time low (7 deals, incl. AirPods Pro 3 at $149, Apple Watch Series 12 at $299).
- **STRONG DEAL** — a deep cut on a flagship (11 deals, incl. Echo Spot at 62% off, Shark vacuum at 60% off).
- **GOOD DEAL** — a solid discount, not a historic low (9 deals).

Discounts are computed from the sale price and the usual price the source states, never typed in by hand. Where the same product is cheaper at another store, the card says so (AirPods Pro 3: Amazon $149 vs Walmart $179; MacBook Air M5: Amazon $989 vs Best Buy $1,049).

## The site

Static files under `app/` — no build step, no network requests, no framework:

- `app/index.html` — the page: masthead, stats, toolbar, deal grid, methodology.
- `app/deals.js` — the 27 deals: product, store, store link, sale and usual price, source, verdict, cross-store comparison.
- `app/filters.js` — narrowing and ordering: search, category, store, minimum discount, five sorts.
- `app/views.js` — drawing: deal cards, the deal detail page, the empty state.
- `app/app.js` — wiring: state, controls, hash routes (`#/deal/<id>`).
- `app/style.css` — the original design: dark navy masthead, amber lantern accent.

Search, category/store/discount filters and sorting all work; every deal has its own detail page with a cross-store comparison table and a "how we checked it" note.

## Run it

```sh
# serve app/ and open it
python3 -m http.server 8080 --directory app
# or: node --run serve (any static server with app/ at its root)
```

## Hand-in

`main.ts` (Node 22, standard library only) copies `app/` and `screenshots/` to `/output` and writes `/output/dossier.json` with the kit's vendored `vendor/makefun-frontend.ts`:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`screenshots/` holds 4 real renders of the site's own code: the deal list, a deal detail page, the "new lows" filter, and the phone layout.
