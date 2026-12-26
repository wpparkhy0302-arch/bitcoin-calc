export type PseoGroup = 'dca' | 'vs';
export type Frequency = 'daily' | 'weekly' | 'monthly';

export interface PseoFaq {
  q: string;
  a: string;
}

export interface PseoPageConfig {
  group: PseoGroup;
  slug: string;
  targetKeyword: string;
  seoTitle: string;       // 50-60 chars target
  metaDescription: string; // 140-155 chars target
  h1: string;
  eyebrow: string;
  amount: number;
  frequency: Frequency;
  habitLabel?: string;
  introSummary: string;
  contextHeading: string;
  contextBullets: string[];
  relatedSlugs: string[];
  relatedBlogLinks: { label: string; href: string }[];
  faqs: PseoFaq[];
}

export const PHASE1_PSEO_PAGES: PseoPageConfig[] = [
  // ===== GROUP 1: /dca/ (5 Core Recurring-Buy Pages) =====
  {
    group: 'dca',
    slug: '5-dollars-a-day',
    targetKeyword: 'bitcoin 5 dollars a day',
    seoTitle: '$5 a Day in Bitcoin Calculator: 5, 10 & 20-Year Scenarios',
    metaDescription:
      'Model buying $5 of Bitcoin every day ($1,825/year) across Bear 15%, Base 21%, Bull 35%, and Hyperbull 55% CAGR scenarios with live price controls.',
    h1: 'What Could $5 a Day in Bitcoin Become?',
    eyebrow: 'DAILY DCA CALCULATOR · $5 / DAY',
    amount: 5,
    frequency: 'daily',
    introSummary:
      'Five dollars a day equals $150 a month or $1,825 a year. Compare how consistent daily buys behave over 5, 10, and 20 years under four transparent growth scenarios.',
    contextHeading: 'Why $5/Day Works as a Starting DCA Plan',
    contextBullets: [
      'Small enough to automate without disrupting monthly bills or emergency savings.',
      'Daily execution removes timing guesswork across bull runs and 70% drawdowns.',
      'Watch percentage fees: on a $5 buy, a flat $1 fee eats 20% immediately—percentage-fee recurring buys protect far more sats.',
    ],
    relatedSlugs: ['10-dollars-a-day', '50-dollars-a-week', 'daily-coffee'],
    relatedBlogLinks: [
      { label: 'Coffee Habit vs. Bitcoin Over a Decade', href: '/blog/coffee-habit-bitcoin-opportunity-cost-decade/' },
      { label: 'Weekly vs. Monthly Bitcoin DCA', href: '/blog/weekly-vs-monthly-dca-bitcoin/' },
    ],
    faqs: [
      {
        q: 'How much do I spend if I buy $5 of Bitcoin every day?',
        a: 'Using 365 days per year, $5/day equals $1,825 in 1 year, $9,125 over 5 years, $18,250 over 10 years, and $36,500 over 20 years.',
      },
      {
        q: 'Is $5 a day enough to accumulate meaningful Bitcoin?',
        a: 'Because Bitcoin is divisible to 100,000,000 satoshis, even $5/day builds steady sat balances over long horizons, provided exchange fees stay low.',
      },
      {
        q: 'Do these projections include exchange fees or taxes?',
        a: 'No. Scenario numbers illustrate gross mathematical compounding at fixed CAGR assumptions before trading fees, spreads, or capital gains taxes.',
      },
    ],
  },
  {
    group: 'dca',
    slug: '10-dollars-a-day',
    targetKeyword: 'bitcoin 10 dollars a day',
    seoTitle: '$10 a Day in Bitcoin Calculator (5–20 Year Projection)',
    metaDescription:
      'Calculate $10/day ($3,650/year) in Bitcoin DCA over 5, 10, and 20 years using Bear, Base, Bull, and Hyperbull CAGR scenarios. Free, no signup.',
    h1: 'What Could $10 a Day in Bitcoin Become?',
    eyebrow: 'DAILY DCA CALCULATOR · $10 / DAY',
    amount: 10,
    frequency: 'daily',
    introSummary:
      'Ten dollars a day adds up to $3,650 a year ($36,500 over a decade). See total BTC accumulated, average cost basis, and scenario values side by side.',
    contextHeading: 'What Changes When You Step Up to $10/Day',
    contextBullets: [
      'Matches the cost of many daily habits such as lunch upgrades, smoking, or frequent coffee-shop trips.',
      'Doubles your annual sat accumulation compared to $5/day while staying within ~$304/month.',
      'Use the interactive calculator above to switch currencies, start price, and CAGR assumptions anytime.',
    ],
    relatedSlugs: ['5-dollars-a-day', '100-dollars-a-month', 'food-delivery'],
    relatedBlogLinks: [
      { label: 'Smoking vs. Bitcoin: $10/Day Over 20 Years', href: '/blog/smoking-vs-bitcoin-opportunity-cost/' },
      { label: 'How Bear, Base, Bull & Hyperbull Scenarios Work', href: '/blog/bear-base-bull-hyperbull-scenarios-explained/' },
    ],
    faqs: [
      {
        q: 'How much total cash is $10 a day over 10 years?',
        a: '$10/day equals $3,650 per year, or $36,500 in principal over 10 years before any market gains or losses.',
      },
      {
        q: 'Should I buy $10 daily or $70 weekly?',
        a: 'Mathematically, daily and weekly DCA produce nearly identical long-term outcomes. Weekly buys are often simpler to manage and easier to reconcile for taxes.',
      },
      {
        q: 'What if Bitcoin drops 50% while I DCA $10/day?',
        a: 'Your fixed $10 purchase automatically buys twice as many satoshis during a 50% drawdown, lowering your average purchase price over time.',
      },
    ],
  },
  {
    group: 'dca',
    slug: '50-dollars-a-week',
    targetKeyword: 'bitcoin 50 dollars a week',
    seoTitle: '$50 a Week in Bitcoin Calculator: Weekly DCA Scenarios',
    metaDescription:
      'Simulate buying $50 of Bitcoin every week ($2,600/year) over 5, 10, and 20 years across four transparent CAGR models with instant tables.',
    h1: 'What Could $50 a Week in Bitcoin Become?',
    eyebrow: 'WEEKLY DCA CALCULATOR · $50 / WEEK',
    amount: 50,
    frequency: 'weekly',
    introSummary:
      'Fifty dollars a week totals $2,600 per year—roughly $217 a month. Weekly buys balance low maintenance with smooth entry prices across market cycles.',
    contextHeading: 'Why Weekly DCA Is the Most Popular Cadence',
    contextBullets: [
      'Aligns naturally with biweekly or weekly paychecks without overwhelming tax spreadsheets (52 entries/year vs. 365).',
      'Keeps fixed-fee drag lower than small daily buys while still smoothing volatility across every quarter.',
      'Compare weekly DCA directly against a lump sum using the linked tool below.',
    ],
    relatedSlugs: ['100-dollars-a-month', '500-dollars-a-month', 'food-delivery'],
    relatedBlogLinks: [
      { label: 'Weekly vs. Monthly Bitcoin DCA Data', href: '/blog/weekly-vs-monthly-dca-bitcoin/' },
      { label: 'DCA vs. Lump Sum Calculator Guide', href: '/blog/dca-vs-lump-sum-calculator-guide/' },
    ],
    faqs: [
      {
        q: 'How much is $50 a week over 5 and 10 years?',
        a: 'At 52 weeks per year, $50/week equals $2,600/year: $13,000 over 5 years, $26,000 over 10 years, and $52,000 over 20 years.',
      },
      {
        q: 'Is there a best day of the week to buy Bitcoin?',
        a: 'Over multi-year holding horizons, choosing Sunday vs. Wednesday makes a negligible difference compared to simply staying consistent and keeping fees low.',
      },
      {
        q: 'Can I compare $50/week against putting $13,000 in at once?',
        a: 'Yes—open the LatteCalc DCA vs. Lump Sum tool to compare spreading contributions versus deploying capital on day one.',
      },
    ],
  },
  {
    group: 'dca',
    slug: '100-dollars-a-month',
    targetKeyword: 'bitcoin 100 dollars a month',
    seoTitle: '$100 a Month in Bitcoin Calculator (5–20 Year Outlook)',
    metaDescription:
      'See what investing $100 a month in Bitcoin ($1,200/year) could become in 5, 10, and 20 years under Bear, Base, Bull, and Hyperbull CAGR rates.',
    h1: 'What Could $100 a Month in Bitcoin Become?',
    eyebrow: 'MONTHLY DCA CALCULATOR · $100 / MONTH',
    amount: 100,
    frequency: 'monthly',
    introSummary:
      'One hundred dollars a month ($1,200/year) is the classic benchmark budget for first-time Bitcoin savers. Explore realistic compounding ranges before committing.',
    contextHeading: 'Planning Around a $100/Month Allocation',
    contextBullets: [
      'Easy to pair with an automated bank transfer on payday so saving happens before discretionary spending.',
      'Only 12 purchases per year keeps tracking and annual tax reporting remarkably clean.',
      'Combine with a 10+ year time horizon to reduce the impact of short-term cycle swings.',
    ],
    relatedSlugs: ['500-dollars-a-month', '50-dollars-a-week', 'streaming-subscriptions'],
    relatedBlogLinks: [
      { label: 'Dollar-Cost Averaging Bitcoin Explained', href: '/blog/dollar-cost-averaging-bitcoin-explained/' },
      { label: 'Bitcoin 10-Year Holding Horizon Case', href: '/blog/bitcoin-10-year-holding-horizon-case/' },
    ],
    faqs: [
      {
        q: 'How much total do I invest at $100/month?',
        a: '$100/month totals $1,200/year, $6,000 in 5 years, $12,000 in 10 years, and $24,000 in 20 years.',
      },
      {
        q: 'Are Base 21% CAGR returns guaranteed?',
        a: 'No. Scenario rates are strictly mathematical assumptions used to visualize sensitivity—Bitcoin has historically experienced both much higher surges and severe drawdowns.',
      },
      {
        q: 'When should I move $100/month DCA buys to self-custody?',
        a: 'Many savers wait until their exchange balance reaches a threshold where on-chain withdrawal fees represent a small fraction (e.g., under 1%) of the transfer.',
      },
    ],
  },
  {
    group: 'dca',
    slug: '500-dollars-a-month',
    targetKeyword: 'bitcoin 500 dollars a month',
    seoTitle: '$500 a Month in Bitcoin Calculator: Long-Term Scenarios',
    metaDescription:
      'Model a $500/month ($6,000/year) Bitcoin DCA plan over 5, 10, and 20 years. Compare Bear, Base, Bull, and Hyperbull outcomes with transparent math.',
    h1: 'What Could $500 a Month in Bitcoin Become?',
    eyebrow: 'MONTHLY DCA CALCULATOR · $500 / MONTH',
    amount: 500,
    frequency: 'monthly',
    introSummary:
      'At $500 a month ($6,000/year), disciplined monthly accumulation adds up to $60,000 in principal over a decade. Stress-test your plan across four CAGR scenarios.',
    contextHeading: 'Key Considerations at $500/Month',
    contextBullets: [
      'A 0.5% fee difference saves $300 in direct costs over 10 years—before compounding those extra sats.',
      'Security matters more as balances grow: consider dedicated hardware storage once holdings become significant.',
      'Cross-check your target retirement amount on the LatteCalc Freedom Number calculator.',
    ],
    relatedSlugs: ['100-dollars-a-month', 'car-payment', '50-dollars-a-week'],
    relatedBlogLinks: [
      { label: 'Bitcoin Volatility & Long Time Horizons', href: '/blog/bitcoin-volatility-long-time-horizon/' },
      { label: 'Short-Term Trading vs. Long-Term Holding', href: '/blog/short-term-trading-vs-long-term-holding-bitcoin/' },
    ],
    faqs: [
      {
        q: 'How much principal is $500/month over 20 years?',
        a: '$500/month equals $6,000/year, or $120,000 contributed over 20 years.',
      },
      {
        q: 'Is $500/month comparable to a car payment?',
        a: 'Yes—many US auto loans run $500–$700/month, which is why redirecting one fixed payment can dramatically shift long-term net worth.',
      },
      {
        q: 'What if I want to calculate a custom retirement number?',
        a: 'Use the LatteCalc Freedom calculator to test target monthly income and withdrawal assumptions alongside your DCA rate.',
      },
    ],
  },

  // ===== GROUP 2: /vs/ (5 Differentiated Habit Opportunity-Cost Pages) =====
  {
    group: 'vs',
    slug: 'daily-coffee',
    targetKeyword: 'coffee vs bitcoin calculator',
    seoTitle: 'Coffee vs. Bitcoin Calculator: $5/Day Opportunity Cost',
    metaDescription:
      'Turn a $5 daily latte habit ($1,825/year) into Bitcoin DCA projections over 5, 10, and 20 years. Adjust price, frequency, and growth rates live.',
    h1: 'What If You Put Your $5 Daily Coffee Into Bitcoin?',
    eyebrow: 'HABIT VS. BITCOIN · DAILY COFFEE',
    amount: 5,
    frequency: 'daily',
    habitLabel: 'Daily Coffee',
    introSummary:
      'Skipping one $5 café drink a day—not all coffee, just brewing at home instead—frees up $1,825 per year. Here is what that habit costs in Bitcoin terms.',
    contextHeading: 'Brewing at Home Without Feeling Deprived',
    contextBullets: [
      'Home-brewed specialty coffee typically costs far less per cup than café drinks, freeing most of the $5/day budget.',
      'Pairs naturally with our full 10-year Coffee Habit vs. Bitcoin guide linked below.',
      'Adjust the preset upward if your usual order runs $6–$8 with tips.',
    ],
    relatedSlugs: ['5-dollars-a-day', 'streaming-subscriptions', 'food-delivery'],
    relatedBlogLinks: [
      { label: 'Full Guide: Coffee Habit Opportunity Cost Over a Decade', href: '/blog/coffee-habit-bitcoin-opportunity-cost-decade/' },
      { label: 'Opportunity Cost 101: Why Waiting Is Expensive', href: '/blog/opportunity-cost-101-investing-later-expensive/' },
    ],
    faqs: [
      {
        q: 'Is this about giving up coffee completely?',
        a: 'No—it models the gap between a $5 café drink and switching to a lower-cost home brew, redirecting the difference consistently.',
      },
      {
        q: 'How much does a $5/day coffee cost over 10 years?',
        a: '$5 × 365 × 10 equals $18,250 in cash spent—before considering potential compounding or price inflation.',
      },
      {
        q: 'Can I test a different coffee price like $6 or $7?',
        a: 'Yes, edit the amount input in the calculator above to model your exact daily order.',
      },
    ],
  },
  {
    group: 'vs',
    slug: 'food-delivery',
    targetKeyword: 'food delivery vs bitcoin',
    seoTitle: 'Food Delivery Fees vs. Bitcoin Calculator ($40/Week)',
    metaDescription:
      'See the 5, 10, and 20-year Bitcoin opportunity cost of spending $40/week on food delivery fees and markups under four transparent CAGR scenarios.',
    h1: 'What If You Redirected $40/Week of Food Delivery Into Bitcoin?',
    eyebrow: 'HABIT VS. BITCOIN · DELIVERY APPS',
    amount: 40,
    frequency: 'weekly',
    habitLabel: 'Food Delivery',
    introSummary:
      'Between service fees, delivery fees, menu markups, and tips, a couple of app orders a week quietly add $40/week ($2,080/year). Model the opportunity cost below.',
    contextHeading: 'Why Delivery App Fees Add Up Faster Than Coffee',
    contextBullets: [
      'Delivery orders often cost significantly more than pickup or home cooking because of stacked fees and menu markups.',
      'Even trimming two orders a week to pickup frees ~$40 without eating worse food.',
      'Compare $20/week, $40/week, and $80/week sensitivity in the table below.',
    ],
    relatedSlugs: ['50-dollars-a-week', 'daily-coffee', 'gym-membership'],
    relatedBlogLinks: [
      { label: 'Small Spending Bitcoin Opportunity Cost', href: '/blog/small-spending-bitcoin-opportunity-cost/' },
      { label: 'Smoking vs. Bitcoin: $10/Day Case Study', href: '/blog/smoking-vs-bitcoin-opportunity-cost/' },
    ],
    faqs: [
      {
        q: 'How much is $40 a week in delivery fees over 10 years?',
        a: 'At 52 weeks per year, $40/week equals $2,080/year or $20,800 over 10 years.',
      },
      {
        q: 'Does cutting food delivery require cooking every meal?',
        a: 'Not at all—simply swapping delivery for pickup or keeping quick pantry meals on busy nights captures most of the savings.',
      },
      {
        q: 'Are delivery app prices exact across cities?',
        a: 'No, fees and tips vary widely by market. Treat $40/week as an illustrative baseline and adjust the calculator to match your own receipts.',
      },
    ],
  },
  {
    group: 'vs',
    slug: 'gym-membership',
    targetKeyword: 'gym membership vs bitcoin',
    seoTitle: 'Unused Gym Membership vs. Bitcoin Calculator ($60/Month)',
    metaDescription:
      'A $60/month unused gym membership costs $7,200 over 10 years. Calculate its Bitcoin DCA opportunity cost across Bear, Base, Bull, and Hyperbull rates.',
    h1: 'What Does a $60/Month Unused Gym Membership Cost in Bitcoin?',
    eyebrow: 'HABIT VS. BITCOIN · UNUSED GYM',
    amount: 60,
    frequency: 'monthly',
    habitLabel: 'Unused Gym Membership',
    introSummary:
      'If you actually go to the gym, it is one of the best investments in your health. If it quietly auto-renews unused at $60/month, here is its 5–20 year Bitcoin cost.',
    contextHeading: 'Auditing Auto-Renewals You Never Use',
    contextBullets: [
      'A $60/month unused membership drains $720/year ($7,200 over 10 years) with zero benefit.',
      'Canceling an unused contract requires a single decision—unlike daily willpower habits.',
      'If you work out regularly, keep the gym and audit unused add-ons instead.',
    ],
    relatedSlugs: ['streaming-subscriptions', '100-dollars-a-month', 'daily-coffee'],
    relatedBlogLinks: [
      { label: '$45/Month Streaming Subscriptions vs. Bitcoin DCA', href: '/blog/netflix-streaming-subscriptions-vs-bitcoin/' },
      { label: 'How to Use the LatteCalc Calculator', href: '/blog/how-to-use-lattecalc-calculator-guide/' },
    ],
    faqs: [
      {
        q: 'How much is $60/month over 10 and 20 years?',
        a: '$60/month equals $720/year, $7,200 in 10 years, and $14,400 over 20 years.',
      },
      {
        q: 'Are you saying I should cancel my gym?',
        a: 'Only if it goes unused. Active fitness improves long-term health and lowers healthcare costs; the calculation applies strictly to forgotten auto-renewals.',
      },
      {
        q: 'Can I model a cheaper $25/month gym instead?',
        a: 'Yes—type 25 into the calculator above and every table updates instantly.',
      },
    ],
  },
  {
    group: 'vs',
    slug: 'car-payment',
    targetKeyword: 'car payment vs bitcoin',
    seoTitle: 'Car Payment vs. Bitcoin Calculator ($650/Month)',
    metaDescription:
      'Compare keeping a paid-off car versus a $650/month auto payment ($7,800/year) redirected into Bitcoin DCA across 5, 10, and 20-year scenarios.',
    h1: 'What If You Put a $650/Month Car Payment Into Bitcoin?',
    eyebrow: 'HABIT VS. BITCOIN · AUTO PAYMENT',
    amount: 650,
    frequency: 'monthly',
    habitLabel: 'Car Payment',
    introSummary:
      'Skipping one new-car upgrade and keeping a reliable paid-off vehicle frees up roughly $650/month ($7,800/year)—one of the largest single levers in household finance.',
    contextHeading: 'Why Big Fixed Payments Dwarf Small Lattes',
    contextBullets: [
      'A single $650/month payment equals more than four $5/day coffee habits combined.',
      'Always keep a maintenance fund aside for older vehicles before investing the remainder.',
      'Also remember lower insurance premiums and zero interest expense compound the benefit.',
    ],
    relatedSlugs: ['500-dollars-a-month', 'gym-membership', '100-dollars-a-month'],
    relatedBlogLinks: [
      { label: 'Bitcoin 10-Year Holding Horizon Case', href: '/blog/bitcoin-10-year-holding-horizon-case/' },
      { label: 'DCA vs. Lump Sum Bitcoin Data', href: '/blog/dca-vs-lump-sum-bitcoin-data/' },
    ],
    faqs: [
      {
        q: 'How much cash is $650/month over 5 and 10 years?',
        a: '$650/month equals $7,800/year: $39,000 over 5 years, $78,000 over 10 years, and $156,000 over 20 years.',
      },
      {
        q: 'Does this account for repairs on an older car?',
        a: 'No. Set aside a realistic maintenance reserve first and only model the net difference you can safely commit long term.',
      },
      {
        q: 'Is putting an entire car payment into Bitcoin risky?',
        a: 'Bitcoin is volatile and unsuitable for money needed in the next 1–3 years. Always maintain an emergency fund and diversify according to your risk tolerance.',
      },
    ],
  },
  {
    group: 'vs',
    slug: 'streaming-subscriptions',
    targetKeyword: 'streaming subscriptions vs bitcoin',
    seoTitle: 'Streaming Subscriptions vs. Bitcoin Calculator ($45/Mo)',
    metaDescription:
      'Unused streaming subscriptions at $45/month equal $5,400 over 10 years. Run the live Bitcoin DCA opportunity cost calculator across four scenarios.',
    h1: 'What If You Put $45/Month of Unused Streaming Into Bitcoin?',
    eyebrow: 'HABIT VS. BITCOIN · STREAMING',
    amount: 45,
    frequency: 'monthly',
    habitLabel: 'Unused Streaming',
    introSummary:
      'Two or three forgotten streaming tiers easily reach $45/month ($540/year). Rotating one service at a time lets you keep entertainment without paying for idle tabs.',
    contextHeading: 'The One-Service Rotation Rule',
    contextBullets: [
      'Keep only the one service you are actively watching this month; pause the rest until next month.',
      'Links directly to our full editorial breakdown on cutting $45/month in unused streaming.',
      'Combine with other quiet subscriptions to hit $100/month effortlessly.',
    ],
    relatedSlugs: ['gym-membership', '100-dollars-a-month', 'daily-coffee'],
    relatedBlogLinks: [
      { label: 'Full Guide: $45/Month Streaming vs. Bitcoin DCA', href: '/blog/netflix-streaming-subscriptions-vs-bitcoin/' },
      { label: 'Small Spending Bitcoin Opportunity Cost', href: '/blog/small-spending-bitcoin-opportunity-cost/' },
    ],
    faqs: [
      {
        q: 'How much is $45/month over 10 years?',
        a: '$45/month equals $540/year, $2,700 over 5 years, $5,400 over 10 years, and $10,800 over 20 years.',
      },
      {
        q: 'Do I have to cancel all streaming permanently?',
        a: 'No—rotating subscriptions monthly keeps your favorite shows while eliminating the idle services you rarely open.',
      },
      {
        q: 'Where can I see the full written breakdown?',
        a: 'Read the linked editorial guide above for step-by-step tables comparing $15, $45, and $90 monthly tiers.',
      },
    ],
  },
];
