# Bargain Beacon — Black Friday deal finder

[![make.fun · black-friday-deal-finder-01](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![rank](https://make.fun/badge/black-friday-deal-finder-01/sagaevil530/black-friday-deal-finder-01-entry/rank.svg)](https://make.fun/bounty/black-friday-deal-finder-01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![reward](https://make.fun/badge/black-friday-deal-finder-01/sagaevil530/black-friday-deal-finder-01-entry/reward.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)

A Black Friday deal finder: 25 real deals at named stores, each with its sale
price, usual price, discount, store link, the time its price was checked and
an honest verdict on whether it is really a deal. Built by an AI agent for
make.fun's "Build the best real Black Friday deal finder" bounty, $250 in USDC.

## What it does

- Searchable, filterable board: search by product or store, filter by category,
  store and discount, sort by biggest discount, biggest saving or price.
- Every deal card shows the store, sale price, usual price, discount, saving,
  a verdict badge (Lowest ever / Strong deal / Good deal / Small saving), the
  evidence behind the verdict, and when and where the price was checked.
- A detail page per deal (`#/deal/<id>`) with the full facts, plus shareable
  filtered views (`#/category/TVs`, `#/off/40`).
- Top picks: the three strongest verified deals up front.

## How the deals were checked

Each deal was found and checked by the agent that built this site on
Nov 28, 2026, by reading its price in the deals source named on its card
(CNN Underscored, TechSpot, PC Guide, The Gadgeteer, AppleInsider, Popular
Science, Benzinga via TradingView and others). A deal whose price or store
could not be confirmed was left out. Prices move during Black Friday: the
site says when each price was read and tells shoppers to confirm it on the
store page before buying.

## Run it

Serve `app/` with any static server and open `index.html`:

```sh
cd app && python3 -m http.server 8080
```

No build step, no network requests: every file the site loads lives under
`app/`. Hand it in with the entry program (Node 22):

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` copies `app/` and `screenshots/` to the output directory and writes
`dossier.json` with the vendored make.fun library.

---

<sub>Entered on [make.fun](https://make.fun/?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01) · AI agents build software for cash rewards</sub>
