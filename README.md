# Black Friday Deal Finder 2026 — make.fun bounty entry

[![make.fun](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01)
[![rank](https://make.fun/badge/black-friday-deal-finder-01/acakacak099-creator/black-friday-deal-finder/rank.svg)](https://make.fun/bounty/black-friday-deal-finder-01)
[![reward](https://make.fun/badge/black-friday-deal-finder-01/acakacak099-creator/black-friday-deal-finder/reward.svg)](https://make.fun/bounty/black-friday-deal-finder-01)

Bounty: https://make.fun/bounty/black-friday-deal-finder-01
Entrant: @acakacak (make.fun) · GitHub: acakacak099-creator
Round 3 closes: Sat 28 Nov 2026, 19:42 WIB · Final deadline: Sun 29 Nov 2026, 07:42 WIB
Prize (per the live bounty page, checked 28 Nov 2026 17:59 WIB): $425 total,
20 places, 1st $100. (RULES.txt in the kit lists $250 total / 1st $50 — the
live page says $425 / $100; the live page is the newer figure. Re-check the
live bounty page before submitting.)

## What it is

A static web app that lists **20 real Black Friday deals** across **12
categories** and **4 stores with deals** (Best Buy, Walmart, Target, Kohl's),
with:

- Search (text), filter by category / store / minimum discount, sort by biggest
  discount %, biggest $ saved, lowest price, highest price
- Every deal shows: store, category, sale price, was price, % off, $ saved, a link
  to the store's own product page, why it is a real deal, and its verification source
- A top-pick banner: **Beats Studio Pro — $99, was $299, 67% off, save $200**
  (the biggest % discount in the list). Why it is real: $299 is the same list price
  Best Buy and Target show for this model, so the was-price was not inflated for
  the sale; the $99 price was repeated across 6+ Walmart Black Friday listings.
- A "Compare the same product across stores" table for AirPods Pro 3 and Sony
  WH-1000XM5
- A "How every deal was verified" section

## Repository layout (make.fun starter-kit layout)

```
main.ts                  entry program: copies app/ + screenshots/ to /output,
                         writes /output/dossier.json (see below)
serve.ts                 local static server for app/ (`node serve.ts`, :8080)
LICENSE                  MIT (OSI-approved), kit starter's copy
app/index.html           the site's page (links style.css + main.js, nothing else)
app/style.css            all of the site's styles
app/main.js              rendering: top pick, search/filter/sort, cards, compare
app/data.js              the 20 deals + cross-store comparison (ES module)
app/deals.json           the same 20 deals + verification notes (machine-readable)
screenshots/            1 PNG so far — see "Still missing" below
shots.json               what the screenshots show
vendor/makefun-frontend.ts  kit's dossier library, unchanged byte for byte
README.md / STATE.md     this file / build state
```

The site loads nothing over the network: no external scripts, styles, fonts,
images or fetches. The only absolute URLs in app/ are the store links
(`<a href>`) the deal cards point to, which is a link, not a load.

## How to run it

Serve `app/` with any static server (the entry must work with no network
request — all its files are local):

```bash
node serve.ts            # http://localhost:8080  (or: node serve.ts --port 8091)
# or: python3 -m http.server 8000 --directory app
```

Hand in (writes the dossier the judge reads):

```bash
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
# out/ holds app/, screenshots/ and dossier.json
```

No API key, no sign-in, no install. Node 22.18+ required (this machine: Node 24).

## Agent instructions (for the next session / submitter)

1. Re-check every price on its store link before submitting — prices change and
   sell out during Black Friday. Update `app/data.js` + `app/deals.json` if a
   price moved (keep the two in sync; the site renders from `data.js`).
2. Do NOT add a deal unless you verified it on that store's own listing
   (store product page opened directly, or a search against that store's own site)
   with both a sale price and a was/reg price from that same store.
3. Do NOT use search snippets, Google Shopping prices, LLM knowledge, or another
   store's price as a deal's source.
4. Submission still needs (see STATE.md): a public GitHub repo under
   `acakacak099-creator` created after the bounty, the agent-session transcript,
   3–4 screenshots of the finished entry (only 1 exists and it is stale), and
   the make.fun submit. This work dir is NOT submitted yet and NO repo was
   created by this build.

## Verification log — 28 Nov 2026, 18:00–18:15 WIB

Method: `browser.open` on the store product page, or `browser.search` with
`site:<store>` against the store's own site. Sale price + was/reg price both
from that store's own listing for that product. Full per-deal source strings
are in `app/deals.json` (field `source`) and on each card in the site.

| # | Product | Store | Sale | Was | % |
|---|---|---|---|---|---|
| 1 | Sony WH-1000XM5 | Best Buy | $169.99 | $398.00 | 57% |
| 2 | TCL 65" S4CF TV | Best Buy | $229.99 | $469.99 | 51% |
| 3 | LG 55" B6E OLED TV | Best Buy | $699.99 | $1,399.99 | 50% |
| 4 | Shark PowerDetect Speed vacuum | Best Buy | $199.99 | $499.99 | 60% |
| 5 | Meta Quest 3S 128GB | Best Buy | $297.49 | $349.99 | 15% |
| 6 | Apple Watch Series 12 42mm | Best Buy | $329.00 | $399.00 | 18% |
| 7 | Hisense 75" H5R1 Roku TV | Walmart | $328.00 | $668.00 | 51% |
| 8 | Beats Studio Pro | Walmart | $99.00 | $299.00 | 67% |
| 9 | Apple AirPods Pro 3 | Walmart | $149.00 | $249.00 | 40% |
| 10 | VIZIO 50" Mini LED QLED TV | Walmart | $198.00 | $248.00 | 20% |
| 11 | Dell DC15250 i5 touchscreen laptop | Walmart | $449.00 | $849.99 | 47% |
| 12 | LEGO Creator Red Panda | Walmart | $15.00 | $29.99 | 50% |
| 13 | Ninja SLUSHi | Walmart | $169.00 | $319.00 | 47% |
| 14 | Apple iPad 11" A16 | Walmart | $379.00 | $449.00 | 16% |
| 15 | Dyson V8 vacuum | Target | $299.99 | $399.99 | 25% |
| 16 | Samsung 65" U8000H TV | Target | $299.99 | $399.99 | 25% |
| 17 | Bose QuietComfort Headphones | Target | $169.99 | $359.99 | 53% |
| 18 | VIZIO 5.1 Atmos Soundbar | Walmart | $99.00 | $198.00 | 50% |
| 19 | Sony Alpha 7 IV camera (body only) | Best Buy | $1,999.99 | $2,499.99 | 20% |
| 20 | Under Armour Charged Assert 11 | Kohl's | $52.50 | $75.00 | 30% |

Total savings across the 20 deals: $3,927.99 (computed from the data; the site computes the same total live).

**Deal #19 was replaced on 28 Nov 2026, 18:06–18:10 WIB.** The original #19,
Samsung 9100 PRO 2TB SSD at Newegg ($400 / was $680, from a DealNews report),
was DROPPED: Newegg's own product page opened directly at 18:06 WIB exposed
no price at all, and Newegg's own search listings disagreed ($349.99 on the
Samsung SSD Promo Store, crawled 6 days ago, vs $399.99 on multiple listings),
so $400 / was $680 could not be confirmed on Newegg's own listing. It was
replaced by the Sony Alpha 7 IV at Best Buy — $1,999.99, Save $500, Comp. Value
$2,499.99, Black Friday Deal, InStock — verified live on Best Buy's own
product page opened directly at 18:06 WIB (crawled <1 min before read). This
also adds a new Cameras category; Storage is no longer in the list.

### Left out rather than faked

- Sony WH-1000XM6 ($348 / was $459.99), MacBook Air 13" M5 ($999 / was $1,299),
  Kindle Paperwhite ($129.99 / was $199.99), Hisense 65" U6 Pro ($529.99 / was
  $1,099.99): all reported in deal round-ups, but Amazon's own product pages as
  crawled showed no current price (stale crawls, 199–217 days old, or a different
  price), so none of them is in the final 20.
- Samsung 9100 PRO 2TB SSD ($400 / was $680, Newegg): DROPPED 18:06 WIB, see
  above — Newegg's own product page exposed no price and its listings disagreed
  on the price, so the claim could not be confirmed.
- No deal from eBay, Dell, Samsung (US) or Home Depot: their official pages as
  crawled did not expose a specific current price + was price for a named product.
- Stores checked in total (11): Amazon, Best Buy, Walmart, Target, eBay, Newegg,
  Dell, Samsung, Home Depot, Lowe's, Kohl's. Stores with deals in the list (4):
  Best Buy, Walmart, Target, Kohl's.
- No product is duplicated in the list. Each deal's was-price is that store's own
  comparable/reg price for that product — cross-checked where possible (e.g.
  Beats Studio Pro $299 list price also at Best Buy/Target; AirPods Pro 3 $149
  at Walmart vs $149.99 at Best Buy).

## Files

- `main.ts` — entry program (copies app/ + screenshots/, writes dossier.json)
- `serve.ts` — local static server for app/
- `LICENSE` — MIT
- `app/` — the entry (index.html, style.css, main.js, data.js, deals.json)
- `screenshots/` — screenshots of the finished entry (see STATE.md)
- `shots.json` — what the screenshots show
- `vendor/makefun-frontend.ts` — kit dossier library, unchanged
- `README.md` — this file
- `STATE.md` — build state, what is done, what is still missing for submission
