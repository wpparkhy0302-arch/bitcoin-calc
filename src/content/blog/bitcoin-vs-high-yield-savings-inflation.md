---
title: "High-Yield Savings (4%) vs. Inflation vs. Bitcoin Scenarios"
description: "A $500/month saver compared: idle cash, a 4% HYSA before and after 22% tax, and Bitcoin DCA under four CAGR scenarios over 5, 10, and 20 years."
pubDate: 2026-12-28
---

![High-yield savings at 4% vs. inflation vs. Bitcoin DCA: $500 a month over 10 years with LatteCalc](/blog/bitcoin-vs-high-yield-savings-inflation.png)

*Chart summary: $500 a month left idle for 10 years stays $60,000 nominal but holds only about $44,646 of today's purchasing power at 3% inflation. A 4% HYSA reaches $70,328 after 22% federal tax ($52,331 real); Bitcoin DCA at Base 21% projects $181,715 nominal ($135,213 real).*

Most savers face the same three-way choice with $500 that arrives every month: leave it in checking, park it in a high-yield savings account (HYSA) paying around 4%, or dollar-cost average into Bitcoin. Each option answers a different question — safety, liquidity, or growth — and the numbers diverge sharply once inflation and taxes are included.

This guide runs **$500 a month** through all three paths over **5, 10, and 20 years**, matching the per-purchase model on the [LatteCalc Bitcoin Opportunity Cost Calculator](/) and the [$500 a Month in Bitcoin calculator](/dca/500-dollars-a-month/). Bitcoin results use **Bear (15%)**, **Base (21%)**, **Bull (35%)**, and **Hyperbull (55%)** growth assumptions.

*Educational disclaimer: This article models hypothetical scenarios and constant rates for illustration only. It is not financial, tax, or investment advice. Bitcoin is highly volatile and can fall 70% or more; savings rates and inflation change over time.*

---

## The Setup: $500 a Month for 5, 10, and 20 Years

Contribution totals:

| Horizon | Monthly | Per Year | Total Contributed |
| :--- | :---: | :---: | :---: |
| 5 years | $500 | $6,000 | $30,000 |
| 10 years | $500 | $6,000 | $60,000 |
| 20 years | $500 | $6,000 | $120,000 |

Assumptions:

- **Inflation:** 3.0% per year (CPI). "Real" or "today's dollars" divides the horizon value by 1.03 raised to the number of years.
- **HYSA:** 4.0% APY, compounded monthly, $500 deposited at the start of each month.
- **Bitcoin:** monthly DCA from a **$49,348** reference price, before fees and taxes.

## What 3% Inflation Does to Idle Cash

At 0%, cash loses purchasing power:

| Years | Value of $1 in Today's Dollars | Purchasing Power Lost |
| :--- | :---: | :---: |
| 5 | $0.8626 | 13.7% |
| 10 | $0.7441 | 25.6% |
| 20 | $0.5537 | 44.6% |

Money left in a zero-interest checking account still shows $60,000 after 10 years, but buys only what **$44,646** buys today — a $15,354 real loss. After 20 years, $120,000 is worth about **$66,441** (−44.6%).

## A 4% High-Yield Savings Account, Before and After Tax

A 4.0% APY savings account is FDIC-insured (up to $250,000 per depositor, per insured bank, per ownership category) and does not fall in price. Interest is taxed as ordinary income each year. At a 22% federal marginal rate — state and local taxes excluded — the after-tax yield is **4.0% × (1 − 0.22) = 3.12%**.

| Horizon | Pre-Tax Balance | Pre-Tax Real Value | After-Tax (22%) Balance | After-Tax Real Value |
| :--- | :---: | :---: | :---: | :---: |
| 5 years | $33,198 | $28,637 | $32,468 | $28,008 |
| 10 years | $73,588 | $54,756 | $70,328 | $52,331 |
| 20 years | $182,516 | $101,055 | $165,950 | $91,882 |

Subtract 3% inflation and the real annual return is **+0.97% before tax** and just **+0.12% after tax**: a 4% HYSA roughly holds its ground after tax rather than growing purchasing power. Over 10 years it earns **$13,588** before tax and **$10,328** after tax ($3,260 to federal tax). After-tax real value ($52,331) beats idle cash ($44,646) by $7,685 — stability and a small real cushion, not compounding wealth.

## Bitcoin Monthly DCA Under Four Scenarios

Bitcoin numbers use LatteCalc's exact formula:

`btcAmt = Σ [ amount / (btcNow × (1 + cagr)^(i / n)) ]`, with `value = btcAmt × btcNow × (1 + cagr)^years`

Here *n* = 12 monthly buys, *btcNow* = $49,348, and *cagr* is one of the four rates. Each $500 buy gathers more satoshis when the modeled price is lower; the stack is then valued at the horizon price.

### Nominal Projected Value

| Scenario (CAGR) | 5 Years | 10 Years | 20 Years |
| :--- | :---: | :---: | :---: |
| **Bear (15%)** | $43,671 | $131,509 | $663,537 |
| **Base (21%)** | $50,564 | $181,715 | $1,404,206 |
| **Bull (35%)** | $70,531 | $386,794 | $8,163,899 |
| **Hyperbull (55%)** | $110,793 | $1,102,016 | $89,309,357 |

### Inflation-Adjusted (Real) Value at 3%

| Scenario (CAGR) | 5 Years | 10 Years | 20 Years |
| :--- | :---: | :---: | :---: |
| **Bear (15%)** | $37,671 | $97,855 | $367,384 |
| **Base (21%)** | $43,617 | $135,213 | $777,475 |
| **Bull (35%)** | $60,841 | $287,811 | $4,520,153 |
| **Hyperbull (55%)** | $95,571 | $820,003 | $49,448,425 |

In the 10-year Base case, $500 a month accumulates **0.547354 BTC (54,735,441 sats)** at a projected 2036 price of **$331,989** — 3.03× the $60,000 contributed, or 2.25× in today's dollars. Even Bear (15%) lands at 2.19× nominal. The wide gap is the point: constant CAGR assumptions show sensitivity, not predictions. For the rates, see [Bear, Base, Bull and Hyperbull Scenarios Explained](/blog/bear-base-bull-hyperbull-scenarios-explained/); for schedule effects, [Daily vs. Weekly Bitcoin DCA](/blog/daily-vs-weekly-dca-bitcoin/).

## Side by Side: Where $60,000 Lands After 10 Years

| Strategy | Nominal Value | Real Value (3% Inflation) | Nominal Multiple |
| :--- | :---: | :---: | :---: |
| Idle cash (0%) | $60,000 | $44,646 | 1.00× |
| HYSA 4% pre-tax | $73,588 | $54,756 | 1.23× |
| HYSA 4% after 22% tax | $70,328 | $52,331 | 1.17× |
| Bitcoin Bear 15% | $131,509 | $97,855 | 2.19× |
| Bitcoin Base 21% | $181,715 | $135,213 | 3.03× |
| Bitcoin Bull 35% | $386,794 | $287,811 | 6.45× |
| Bitcoin Hyperbull 55% | $1,102,016 | $820,003 | 18.37× |

Across 2%–4% inflation the 10-year ordering holds: Bitcoin Base real value moves from $149,070 to $122,760, after-tax HYSA real from $57,693 to $47,511, idle cash from $49,221 to $40,534.

## The Breakeven Is Low — the Risk Is Not

Because both methods compound monthly at a constant annual rate, a neat identity appears: a Bitcoin DCA growing at *X*% a year ends with the same value as a savings account paying *X*% APY with the same deposits. So Bitcoin would need only **4.00%** average annual growth to match the pre-tax HYSA, **3.12%** to match it after 22% tax, and **3.00%** to preserve the purchasing power of the $60,000 contributed.

All four scenarios clear that bar — on paper. The reasons to still choose the HYSA are not in the formula:

- **Insurance.** HYSA balances are FDIC-insured up to $250,000 per depositor, per bank, per ownership category. Bitcoin has no backstop; you can lose a large share, or in theory everything.
- **70%+ drawdowns have happened repeatedly.** Bitcoin fell more than 70% from its highs in 2018 and again in 2022. A 70% drop on the 10-year Base projection of $181,715 would be roughly a $127,200 paper decline, to about $54,500.
- **Volatility.** The swings that create the Bull and Hyperbull columns make a 2-year car fund or emergency reserve a poor fit for Bitcoin. DCA smooths entry prices but not drawdowns — see [Bitcoin Volatility Over Long Time Horizons](/blog/bitcoin-volatility-long-time-horizon/). A constant 15% or 21% path is a modeling tool, not a forecast.

## Taxes, Records, and Cost Basis

HYSA interest is reported annually on Form 1099-INT and taxed as ordinary income. Bitcoin is usually taxed when sold: in the U.S., lots held over a year may qualify for long-term capital gains rates, while shorter holdings are taxed at ordinary rates — and each monthly $500 buy creates its own lot with its own date and cost basis. A crypto cost basis calculator, such as the one on the [DCA vs. Lump Sum page](/dca-vs-lumpsum/), keeps 120 monthly lots from becoming a spreadsheet project. Tax rules vary by country; confirm your situation with a qualified tax professional.

## How to Choose Without Guessing

1. **Emergency fund first.** Keep 3–6 months of expenses in the FDIC-insured HYSA; that money should not face a 70% drawdown.
2. **Check the real yield.** An HYSA paying below 3% APY at a 22% tax rate and 3% inflation is quietly losing purchasing power.
3. **Size Bitcoin to your horizon.** Only money not needed for 5–10 years belongs in a volatile asset. The [$500 a month calculator](/dca/500-dollars-a-month/) and the [LatteCalc calculator](/) work as a crypto profit calculator or a crypto future profit calculator for any monthly amount.
4. **Plan income goals.** The [Freedom Planner](/freedom/) estimates how a stack could cover recurring expenses; the [FAQ](/faq/) explains terms such as sats, CAGR, and return on spend.

For a smaller budget, see the [$100 a Month in Bitcoin page](/dca/100-dollars-a-month/).

## Frequently Asked Questions

### Is a 4% high-yield savings account better than Bitcoin?

They serve different purposes. A 4% HYSA is FDIC-insured and never drops in price, but after 22% federal tax and 3% inflation its real return is only about 0.12% a year. Bitcoin's modeled scenarios are far higher but come with 70%+ drawdowns and no insurance. Money needed soon belongs in the HYSA; long-horizon risk capital is where Bitcoin fits. Not financial advice.

### How much does $500 a month in a 4% HYSA grow to in 10 years?

Depositing $500 at the start of each month at 4.0% APY gives about **$73,588** after 10 years before tax — $13,588 of interest. After 22% federal tax the balance is about **$70,328**, worth roughly **$52,331** in today's purchasing power at 3% inflation.

### What Bitcoin growth rate is needed to beat a 4% HYSA?

Under LatteCalc's constant-CAGR formula, Bitcoin DCA must grow about **4.0% a year** to tie a pre-tax 4% HYSA, **3.12%** to tie it after 22% tax, and **3.0%** just to keep pace with 3% inflation. The four scenarios (15% to 55%) clear that bar mathematically, but real returns depend on the price path and can be negative.

## Key Takeaways

- $500 a month equals $30,000 over 5 years, $60,000 over 10, and $120,000 over 20.
- At 3% inflation, $1 falls to $0.744 after 10 years; $60,000 idle keeps only **$44,646** of purchasing power.
- A 4% HYSA reaches **$73,588** pre-tax and **$70,328** after 22% tax in 10 years — a real return of just 0.12% a year after tax.
- Bitcoin DCA at Base 21% projects **$181,715** nominal (**$135,213** real) over 10 years from 0.547354 BTC; Bear 15% projects $131,509.
- Bitcoin needs only 4.0% growth to match the HYSA on paper, but trades FDIC insurance and stability for volatility and 70%+ drawdown risk.

Run your own $500 a month numbers on the [LatteCalc Calculator](/).

---

*Educational content only — not financial, tax, or investment advice. Bitcoin is highly volatile and you can lose money. Savings rates, inflation, and tax rules change; all projections are hypothetical constant-rate illustrations, not predictions. — LatteCalc Editorial Team*
