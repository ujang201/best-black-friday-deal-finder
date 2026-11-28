[![Black Friday Deal Finder](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01)
[![Rank](https://make.fun/badge/black-friday-deal-finder-01/ujang201/best-black-friday-deal-finder/rank.svg)](https://make.fun/bounty/black-friday-deal-finder-01)
[![Reward](https://make.fun/badge/black-friday-deal-finder-01/ujang201/best-black-friday-deal-finder/reward.svg)](https://make.fun/bounty/black-friday-deal-finder-01)

# DealHound — Real Black Friday Deals, Checked Today

DealHound is a static deal finder for Black Friday and Cyber Monday 2026. It lists **34 real deals** from Amazon, Best Buy, Target and Walmart — each one found and checked by hand on 28 Nov 2026, 07:24 WIB, by reading a deals roundup or a live-checked list that names the store and the price. Together they save **$8,572.48** off list prices, including 5 deals at their lowest tracked price.

Every deal shows its product, store, store link, sale price, usual price, discount and the time its price was checked, plus an honest verdict:

- **NEW LOW** — the lowest price tracked for the product
- **STRONG DEAL** — a deep, genuine price cut
- **ROUTINE CUT** — a real cut, but small or common for the product

## Use it

Search deals or stores, filter by category, store and minimum discount, and sort by biggest discount, biggest saving or price. Click a deal for its detail page: the verdict, the evidence behind it, and the source where the price was read.

Serve it locally:

```sh
node serve.ts
# open http://localhost:8080
```

## How it is built

- `app/` — the site as plain static files, no build step: `index.html`, `style.css`, and ES modules (`main.js` wires search, filters, sorting and hash routing; `views.js` draws the list and deal pages; `data.js` holds the 34 checked deals; `format.js` formats prices).
- `main.ts` — the hand-in program (Node 22, standard library only): copies `app/` and `screenshots/` to `/output` and writes `dossier.json` with the vendored make.fun library.
- `vendor/makefun-frontend.ts` — the kit's copy, unchanged.
- `screenshots/` — 3 real renders of the site in a browser (desktop list, desktop deal page, phone list).
- `serve.ts` — a tiny static server for local testing.

Prices were read from the deals sources named on each deal on 28 Nov 2026; stores can change prices or sell out, so check at the store before buying. DealHound is not affiliated with Amazon, Best Buy, Target or Walmart.

Built for the [Black Friday deal finder bounty](https://make.fun/bounty/black-friday-deal-finder-01) on make.fun.

---

Made with [make.fun](https://make.fun/r/wfjv7kgb)
