---
title: "Bitcoin DCA Through 70% Drawdown: Sats, Breakeven, Recovery"
description: "What happens to a $500/month Bitcoin DCA through a 70% crash? See sats per dollar, a 4-year cycle model, breakeven price, and recovery math."
pubDate: 2026-12-30
---

![Bitcoin DCA through a 70% drawdown: $1 buys 6,755 sats at the $14,804 trough versus 2,026 at $49,348, and a 4-year cycle model breaks even near $27,135](/blog/bitcoin-drawdowns-how-dca-behaves.png)

*Chart summary: A 70% drop takes Bitcoin from LatteCalc's $49,348 reference price to $14,804.40 — 6,755 sats per $1 instead of 2,026. In a 4-year cycle model, $500 a month through that crash accumulates 88,447,573 sats (0.884476 BTC) by month 48 and breaks even at just +83.3% above the trough.*

Every long-term Bitcoin holder eventually faces the same decision in a bad market: the price is down 70% and the monthly buy is due tomorrow. This guide runs the arithmetic with LatteCalc's formulas — sats per dollar at the bottom, a 4-year drawdown cycle for a $500 monthly plan, breakeven price, and recovery time.

All figures use the site's **$49,348** reference price and the same assumptions found on every calculator page: **Bear 15%**, **Base 21%**, **Bull 35%**, and **Hyperbull 55%** CAGR.

*Educational disclaimer: This article models hypothetical price paths for illustration only — not financial, tax, or investment advice. Bitcoin is highly volatile, can lose most of its value, and has spent years below its previous high. Fees, spreads, and taxes are excluded.*

---

## What a 70% Drawdown Does to Price and Purchasing Power

A 70% drawdown drops the price to 30% of its peak — **$14,804.40** from $49,348. Recovery gains are not symmetric: +100% from a 50% loss, **+233.3%** from 70%, and +400% from 80%.

For a recurring buyer the same table shows the other side. A satoshi is 0.00000001 BTC, so `sats per dollar = 100,000,000 ÷ BTC price` ([sats per dollar explained](/blog/sats-per-dollar-explained/)).

| Drop From $49,348 | BTC Price | Sats per $1 | Multiple of $49,348 | Gain Needed to Recover | Sats Bought for $500 |
| :---: | :---: | :---: | :---: | :---: | :---: |
| −30% | $34,543.60 | 2,895 | 1.43× | +42.9% | 1,447,446 |
| −50% | $24,674.00 | 4,053 | 2.00× | +100.0% | 2,026,425 |
| −70% | $14,804.40 | 6,755 | 3.33× | +233.3% | 3,377,374 |
| −80% | $9,869.60 | 10,132 | 5.00× | +400.0% | 5,066,061 |

A $500 purchase at the starting price buys 1,013,212 sats. The same $500 at the 70% trough buys **3,377,374 sats — 3.33× more**. That is the mechanical case for buying through a crash, and it pays off only if the price recovers and you still hold the sats.

## Why Recurring Buys Behave Differently From a Lump Sum

A lump sum at the top falls the full 70%; a monthly buyer's paper loss is smaller because later contributions were made at falling prices.

After twelve months of buying into a 70% slide, the model's buyer has contributed $6,000 and holds **0.224013 BTC worth $3,316.38 — a 44.7% paper loss, not 70%**. The same $6,000 invested all at once at $49,348 would be worth $1,800.

That improvement shows up in **average cost**, which is also your breakeven price. In the cycle model below, the $500-a-month buyer's average cost ends at **$27,134.72** — +83.3% above the trough, versus +233.3% for an investor who bought once at $49,348.

## A 4-Year Cycle Model: $500/Month Through a 70% Drawdown

Compare three hypothetical 4-year paths that start at $49,348 and invest $500 a month for 48 months ($24,000):

- **Path A — Steady 21% climb:** the Base scenario, ending at **$105,781.82**.
- **Path B — Drawdown cycle:** falls 70% over 12 months to $14,804.40, holds the trough 6 months, then recovers in 30 months to the **same $105,781.82 endpoint**.
- **Path C — Flat:** $49,348 all four years.

Identical endpoints mean every difference comes from what happened in between.

| Path (Spent $24,000) | Sats Accumulated | BTC | Avg Cost / BTC | End Value | Total Return |
| :--- | :---: | :---: | :---: | :---: | :---: |
| A. Steady 21% climb | 34,299,331 | 0.342993 | $69,972.21 | $36,282.46 | +51.2% |
| B. 70% drawdown cycle | 88,447,573 | 0.884476 | $27,134.72 | $93,561.45 | +289.8% |
| C. Flat at $49,348 | 48,634,190 | 0.486342 | $49,348.00 | $24,000.00 | 0.0% |

Same money, same start, same endpoint: Path B finished with **54,148,242 more sats than Path A (+157.9%)** and $57,279 more in value. A buyer who paused during the crash captured none of that discount.

| Buy # | Price at Purchase | Sats per $500 |
| :---: | :---: | :---: |
| 1 | $49,348.00 | 1,013,212 |
| 19 | $14,804.40 | 3,377,374 |
| 48 | $99,070.35 | 504,692 |

### What the Drawdown Feels Like Along the Way

| Month | Contributed | BTC Held | BTC Price | Stack Value | Paper P/L |
| :---: | :---: | :---: | :---: | :---: | :---: |
| 12 | $6,000 | 0.224013 | $14,804.40 | $3,316.38 | −44.7% |
| 18 | $9,000 | 0.426655 | $14,804.40 | $6,316.38 | −29.8% |
| 30 | $15,000 | 0.716557 | $32,508.65 | $23,294.31 | +55.3% |
| 48 | $24,000 | 0.884476 | $105,781.82 | $93,561.45 | +289.8% |

At month 30, Bitcoin is at **$32,508.65 — still 34% below the starting price** — yet the plan is already up **+55.3%** on contributions. That is averaging down at work, and also when quitting feels easiest: a buyer who stopped at the trough locked in the −44.7% and missed the recovery.

## How Long Does It Take to Recover From a 70% Drop?

From the $14,804.40 trough back to $49,348, a constant growth rate needs:

| Scenario | CAGR | Years to Recover From −70% |
| :--- | :---: | :---: |
| Bear | 15% | 8.61 |
| Base | 21% | 6.32 |
| Bull | 35% | 4.01 |
| Hyperbull | 55% | 2.75 |

Real recoveries are not smooth, and Bear 15% implies **8.6 years underwater** for the investor who bought at the top. The monthly buyer gets back sooner because breakeven falls to $27,134.72 (+83.3% from the trough). The later the crash, the bigger the stakes: a 70% drop from the 10-year Base price of $331,988.67 lands at $99,596.60, where $500 buys 502,025 sats instead of 150,608.

## The Long-Horizon Frame: Four Scenarios Over 5, 10, and 20 Years

LatteCalc's [$500 a Month page](/dca/500-dollars-a-month/) models 12 purchases a year at each scenario's rising price (see [Bear, Base, Bull & Hyperbull Scenarios Explained](/blog/bear-base-bull-hyperbull-scenarios-explained/)):

| Horizon (Spent) | Bear 15% | Base 21% | Bull 35% | Hyperbull 55% |
| :--- | :---: | :---: | :---: | :---: |
| 5 Years ($30,000) | $43,671 | $50,564 | $70,531 | $110,793 |
| 10 Years ($60,000) | $131,509 | $181,715 | $386,794 | $1,102,016 |
| 20 Years ($120,000) | $663,537 | $1,404,206 | $8,163,899 | $89,309,357 |

A slower path stacks more coins: over 10 years, Bear 15% accumulates 65,873,058 sats against 27,899,808 for Hyperbull 55%. The 10-year Base case stacks **54,735,441 sats (0.547354 BTC)** at an average cost of $109,618.19, modeled at $181,715. None of these four scenarios contains a single down year — Bear 15% still climbs from $49,348 to $199,640.18 in ten years — which is why the drawdown test has to be run separately.

### Crashing at Different Points in a 10-Year Plan

Take the Base 21% path and inject one 70% drawdown — a 12-month slide to 30% of the path, then a 12-month climb back — keeping the 10-year endpoint at $331,988.67:

| 10-Year Path ($500/Month) | End Value | Sats | Avg Cost / BTC |
| :--- | :---: | :---: | :---: |
| No crash (Base 21%) | $181,715 | 54,735,441 | $109,618 |
| Crash at start | $244,566 | 73,666,828 | $81,448 |
| Crash starting year 1 | $233,658 | 70,381,215 | $85,250 |
| Crash starting year 4 | $211,035 | 63,567,073 | $94,388 |
| Crash starting year 7 | $198,266 | 59,720,667 | $100,468 |

Every row ends at the same price, and every crash row finishes higher: more purchases land at discounted prices, and each extra sat is worth the same at the end. The earlier the crash, the more of the plan buys cheap. The catch is the ride — a year-7 crash leaves only three years of discounted buys, and none of this helps an investor who sells at the bottom.

## What This Means for Your Own Plan

- **Write the rule before the crash.** The model cuts breakeven from +233.3% to +83.3%; it says nothing about money you might need soon. Compare lump-sum and DCA paths on [DCA vs. Lump Sum](/dca-vs-lumpsum/).
- **Track sats, not just account value.** See [the 10-year holding horizon](/blog/bitcoin-10-year-holding-horizon-case/) and [Bitcoin's volatility over long horizons](/blog/bitcoin-volatility-long-time-horizon/).
- **Keep a record of every lot.** Fifty buys in a crash year is fifty cost-basis entries, so set up a **crypto cost basis calculator** before you sell. The main [LatteCalc calculator](/) works as a **crypto profit calculator** for one purchase, and the four-scenario tables work as a **crypto future profit calculator** — read them as a spread, not a prediction.
- **Test your own number** on the [$100 a Month page](/dca/100-dollars-a-month/), the [$50 a Week page](/dca/50-dollars-a-week/), the [Freedom Planner](/freedom/), and the [FAQ](/faq/).

## Frequently Asked Questions

### How much does Bitcoin need to rise to recover from a 70% drop?
+233.3%. From $49,348 to $14,804.40 is a 70% loss, so the price must multiply by 3.333 to return to $49,348. An 80% drop needs +400% and a 50% drop needs +100% — which is why recovery from a deep bear market can take years: 8.61 at a 15% CAGR, 6.32 at 21%.

### Should I keep buying Bitcoin during a 70% drawdown?
LatteCalc cannot give investment advice. The arithmetic is clear: at the $14,804.40 trough a $500 buy collects 3,377,374 sats instead of 1,013,212, and continuing through the 4-year cycle pulled the model's breakeven to $27,135. The risks are real too: drawdowns can go deeper than 70%, and recovery has no fixed schedule. Whether to keep buying depends on your income, horizon, and ability to hold through further losses.

### What is the breakeven price after a 70% drawdown?
It depends on when you bought. A single purchase at $49,348 breaks even only at $49,348 (+233.3% from the trough). In the $500/month cycle model, average cost falls to $27,134.72, so the position breaks even at +83.3% above the trough — still 45% below the old high. Run your own purchase history through the [LatteCalc calculator](/) to compute yours.

## Key Takeaways

- **A 70% drop from $49,348 is $14,804.40 and needs +233.3% to recover.** A dollar buys 6,755 sats there instead of 2,026; a $500 buy jumps from 1,013,212 to 3,377,374 sats.
- **$500/month through a 4-year cycle accumulated 88,447,573 sats (0.884476 BTC)** and finished at $93,561.45, vs 34,299,331 sats and $36,282.46 on a steady 21% climb.
- **The DCA buyer's paper loss at the bottom was −44.7%, not −70%**, with average cost of $27,134.72 — breakeven at +83.3% from the trough.
- **The four-scenario baseline never dips:** Bear 15% still reaches $131,509 on $500/month over 10 years; Base 21% reaches $181,715 on 54,735,441 sats. A crash injected into the same plan adds sats — if you keep buying and don't sell the bottom.

---

*Educational content only — not financial, tax, or investment advice. Bitcoin is highly volatile and you can lose money. All projections are hypothetical constant-rate illustrations, not predictions. — LatteCalc Editorial Team*
