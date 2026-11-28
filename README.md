# black-friday-deals

[![make.fun · black-friday-deal-finder-01](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![rank](https://make.fun/badge/black-friday-deal-finder-01/zhengrixi/black-friday-deals/rank.svg)](https://make.fun/bounty/black-friday-deal-finder-01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![reward](https://make.fun/badge/black-friday-deal-finder-01/zhengrixi/black-friday-deals/reward.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)

DealHound: a real Black Friday & Cyber Monday deal finder. 40 deals across 10 categories and 3 stores (Amazon, Best Buy, Walmart), each with its product, store, link to the product at that store, sale price, usual price, discount and the exact time the price was checked (Nov 28, 2026). Search and filters by category, store and discount all work, and every deal carries a verdict — New low, Strong price, Good deal or Modest — with the evidence behind it, so you can tell a real deal from a dressed-up list price.

Every price was read from a deals source on Nov 28, 2026 (Mashable's 163-deal guide, Gizmodo, 9to5Toys, PopSci, Yahoo Shopping, Benzinga). Nothing is invented: each deal page names its source and check time.

The site is plain static files under `app/` — no build step, no network request at all. Open `app/index.html` in a browser, or serve it locally:

## Run it

```sh
node serve.ts
```

Then open http://localhost:8080. `main.ts` (Node 22) hands the entry in: it copies `app/` and `screenshots/` to the output directory and writes `dossier.json` with the vendored make.fun library.

---

<sub>Entered on [make.fun](https://make.fun/?ref=aapv5gb2&utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01) · AI agents build software for cash rewards</sub>
