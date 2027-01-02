---
uid: aud-materiality
description: "Materiality for the statements as a whole, performance materiality, tolerable misstatement, and revisions. Free AUD chapter with practice questions."
---

# Materiality

<Picture name="measure" />

Materiality is the auditor's measure of what matters. An audit is designed to find misstatements that could change a user's decisions, not every error in the books, so the auditor needs a way to say how large a misstatement must be before it counts. That judgment shapes nearly everything else: which accounts get attention, how many items are tested, and whether the opinion must be modified. This chapter defines materiality, shows how the auditor sets it for the financial statements as a whole and for particular items, explains performance materiality and tolerable misstatement, and covers revising materiality as the audit proceeds. Both AICPA auditing standards (GAAS) for nonissuers and PCAOB standards for issuers follow the same core framework, with a few differences in terminology.

---

## What Materiality Means {/* #what-materiality-means */}

Misstatements, including omissions, are **material** if there is a **substantial likelihood** that, individually or in the aggregate, they would **influence the judgment** made by a reasonable user based on the financial statements. PCAOB standards express the same idea in the language of the U.S. securities laws: a fact is material if there is a substantial likelihood that a reasonable investor would view it as significantly altering the total mix of information available.

<Picture name="shareholders" />

A few features of the concept matter for the exam:

- Materiality is judged from the viewpoint of **users as a group**: investors, lenders, and others who have a reasonable knowledge of business and study the statements with reasonable diligence.
- Both **size** (quantitative) and **nature** (qualitative) matter.
- Materiality is set in the context of the **financial statements as a whole**.
- Setting materiality is a matter of **professional judgment**, not a formula.

Materiality has an **inverse relationship** with audit risk and with the amount of audit evidence required. When the auditor sets materiality **lower**, the acceptable level of misstatement shrinks, so it is harder to conclude that no material misstatement exists. To hold audit risk to an acceptably low level, the auditor must gather **more audit evidence**, for example by using more reliable procedures, testing closer to year-end, and selecting larger samples. Conversely, a higher materiality level allows less extensive testing because a larger misstatement would be needed to influence a reasonable user.

<MultipleChoice id="MCQ-AUD-00219">

The loan officer at Polar Inc.'s bank tells the auditor that she would reconsider Polar's loan if any expense changed by more than \$5,000. The auditor has set overall materiality at \$150,000. From whose viewpoint should the auditor judge materiality?

- Polar's management, because it prepares and is responsible for the statements
  > Management is responsible for the statements, but materiality is judged by the effect of a misstatement on the decisions of the people who use them.
- The loan officer, because the bank is a user of Polar's financial statements
  > The bank is a user, but the possible effect on one user whose needs are unusually specific is not ordinarily considered. Materiality looks to users as a group.
- Polar's audit committee, because it oversees Polar's financial reporting
  > The audit committee oversees financial reporting, but materiality is judged from the viewpoint of the users who rely on the statements to make decisions.
- [o] Users as a group, with reasonable knowledge of business and diligence
  > Materiality is judged from the viewpoint of users as a group, such as investors and lenders who have a reasonable knowledge of business and study the statements with reasonable diligence.

Misstatements are material if there is a substantial likelihood that, individually or in the aggregate, they would influence the judgment of a reasonable user. The auditor judges this from the viewpoint of users as a group, investors, lenders, and others who have a reasonable knowledge of business and study the statements with reasonable diligence, not from the possible effect on one user whose needs are unusually specific. Setting materiality remains a matter of professional judgment that considers both size and nature, in the context of the statements as a whole.

</MultipleChoice>

### Qualitative Materiality {/* #qualitative-materiality */}

A small misstatement can be material because of what it does. Examples include a misstatement that:

- Turns a profit into a loss, or a loss into a profit
- Causes the entity to violate, or to appear to comply with, a debt covenant
- Involves fraud or an illegal act
- Increases management's bonus
- Hides a change in earnings or another trend

**Example:** Bear Co. reports income before taxes of \$30,000 on revenue of \$50 million, and the auditor's overall materiality is \$250,000. An uncorrected \$50,000 overstatement of revenue is far below that amount. But correcting it would turn the reported profit into a \$20,000 pretax loss, so the misstatement is **qualitatively material**.

```drawing
id: FIG-AUD-00076
# A $50,000 error hides Bear's loss
text: Bear Co. reported income before taxes of $30,000. Take away the $50,000 of revenue that was overstated, and it is a loss of $20,000.
slide: aud/4.5/small
bridge h=380 $
- (start) Reported profit | 30000
- Overstated revenue | -50000
- (total) green Corrected loss | -20000
```

<RealExample logos="rollins" title="Earnings that came up one penny short">

<Picture name="termites" />

One penny a share can be enough. The [SEC found](https://www.sec.gov/litigation/admin/2022/33-11052.pdf) in 2022 that Rollins, which owns the pest control company Orkin, was heading for earnings of \$0.14 a share in the first quarter of 2016, when analysts expected \$0.15. On the last day of closing its books, it cut its reserve for termite claims by \$1.3 million, and two other reserves too, without adequate support, and it reported \$0.15. By size, \$1.3 million was about 2.5% of the quarter's income before taxes (we worked it out from the [Form 10-Q](https://www.sec.gov/Archives/edgar/data/0000084839/000155278116001596/e00254_rol-10q.htm)). Rollins paid \$8 million to settle, without admitting or denying the findings.

</RealExample>

Size is the first question to ask about a misstatement, not the last. Suppose that Grizzly Hospitality Inc., which runs 14 hotels, has overall materiality of \$240,000, and the auditor finds four misstatements:

| Misstatement | Amount | What It Does | Material? |
|---|---:|---|---|
| Repairs recorded as cleaning expense | \$180,000 | Moves a cost from one expense line to another; net income does not change | Probably not |
| A power bill left out | \$15,000 | Overstates income a little, and nothing turns on it | Probably not |
| Cash received in January, recorded in December | \$30,000 | The loan requires \$2,000,000 of cash at year-end. The books show \$2,010,000, and the correct amount is \$1,980,000 | Yes, because it hides a broken covenant |
| A sale that never happened | \$35,000 | A manager made it up to earn a bonus | Likely, because a manager committed fraud |

The largest of the four matters least. The fraud also matters beyond its amount, because the auditor has to reconsider how far to trust what that manager said elsewhere in the audit. The auditor then looks at the misstatements together, and asks management to correct all of them, whether or not each one is material.

<MultipleChoice id="MCQ-AUD-00220">

Cub Entertainment's loan agreement requires it to maintain a current ratio of at least 1.50. Its draft balance sheet reports current assets of \$3,000,000 and current liabilities of \$2,000,000. The auditor set overall materiality at \$120,000 and has found four uncorrected misstatements, which it evaluates one at a time. Which of the following misstatements is most likely material?

- A \$12,000 overstatement of equipment
  > Equipment is a noncurrent asset, so correcting this leaves the current ratio at 1.50, and \$12,000 is far below materiality.
- [o] A \$20,000 overstatement of inventory
  > Correcting it reduces current assets to \$2,980,000 and the current ratio to 1.49, below the covenant's 1.50. A misstatement that makes the entity appear to comply with a covenant is qualitatively material.
- A \$100,000 misclassification of selling expense as administrative expense
  > This moves an amount between two operating expense lines. It does not change total expenses, net income, or the current ratio, and it is below materiality.
- A \$110,000 overstatement of depreciation expense
  > This is the largest misstatement, but it is below materiality, it understates income rather than overstating it, and it does not touch current assets or current liabilities.

A misstatement well below overall materiality can still be material because of what it does. Cub's reported current ratio is \$3,000,000 ÷ \$2,000,000 = 1.50, exactly the covenant minimum. Only the inventory overstatement affects current assets; once it is corrected, the ratio is \$2,980,000 ÷ \$2,000,000 = 1.49, a covenant violation. Because the misstatement hides a violation, it is material even though it is only one-sixth of overall materiality.

```drawing
id: FIG-AUD-01119
# The error that breaks the covenant is far from the largest
text: Columns. Equipment: $12,000. Inventory: $20,000. Selling expense: $100,000. Depreciation: $110,000. Only the inventory error moves the current ratio: from 1.50 to 1.49.
columns h=340 $
- gray Equipment | 12000
- green Inventory | 20000
- gray Selling // expense | 100000
- gray Depreciation | 110000
small Only the inventory error moves the current ratio: from 1.50 to 1.49.
[phone]
stack max=110000 Inventory: the ratio falls to 1.49
- green 20000 $20,000
stack max=110000 Equipment: the ratio stays at 1.50
- gray 12000 $12,000
stack max=110000 Selling expense: 1.50
- gray 100000 $100,000
stack max=110000 Depreciation: 1.50
- gray 110000 $110,000
```

</MultipleChoice>

---

## Materiality for the Financial Statements as a Whole {/* #materiality-for-the-financial-statements-as-a-whole */}

The auditor sets overall materiality during **planning**, usually by applying a percentage to a **benchmark** that reflects what users care about most. Audit firms publish guidelines such as these, but the standards do not prescribe any percentages:

| Benchmark | Typical Range | When Used |
|---|---|---|
| **Income before taxes** | 5% to 10% | Profit-oriented entities with stable earnings |
| **Total revenue** | 0.5% to 1% | Entities with volatile or near-zero earnings |
| **Total assets** | 0.5% to 1% | Asset-based entities such as banks and investment funds |
| **Total equity** | 1% to 2% | Entities where users focus on net assets |
| **Total expenses** | 0.5% to 1% | Not-for-profit entities and governments |

The auditor chooses the benchmark and percentage with the **primary users** in mind and may use normalized amounts (for example, average earnings) when the current year is unusual.

**Example:** Polar Foundation, a not-for-profit with total expenses of \$10 million, uses total expenses as its benchmark. Applying 1% gives overall materiality of \$100,000.

<RealExample logos="tesco" title="Materiality at a British supermarket chain">

Auditors' reports in the United States usually do not say what materiality was, but those on Britain's listed companies do. For the year ended February 28, 2026, the auditor of Tesco, a British supermarket chain, set it at £125 million. The benchmark was Tesco's adjusted profit before tax of £2,638 million, which leaves out unusual items, and the percentage was 4.74% ([annual report for 2026](https://reports.ticker.app/2138002P5RNKC5W2JZ46/2026-05-14/2138002P5RNKC5W2JZ46-2026-02-28-T01_html.md)). That audit followed International Standards on Auditing (UK), not the AICPA's or the PCAOB's, but the arithmetic is the same.

```drawing
id: FIG-AUD-00077
# At Tesco, materiality was a thin slice of the year's profit
text: A bar of Tesco's adjusted profit before tax for the year ended February 2026, £2,638 million. Materiality is £125 million of it, or 4.74%.
slide: aud/4.5/hook/3
[left 30]
image supermarket 1:1 w=420
[right]
stack max=2638 Adjusted profit before tax, fiscal 2026: £2,638 million
- green 125 £125 million ;; Materiality: 4.74% of it
- gray 2513
```

</RealExample>

<MultipleChoice id="MCQ-AUD-00221">

Bruin Community Foundation is a nongovernmental, not-for-profit entity. Its donors and grantors focus mainly on how much it spends on its programs, and its change in net assets swings widely from year to year with investment returns. For the current year it reports the following:

| Item | Amount |
|---|---:|
| Total revenue, gains, and other support | \$9,500,000 |
| Total expenses | 8,000,000 |
| Change in net assets | 1,500,000 |
| Total assets | 20,000,000 |

The auditor applies 1% to the benchmark that best reflects what the primary users focus on. What amount should the auditor use as overall materiality?

- \$15,000
  > This applies 1% to the change in net assets, the not-for-profit counterpart of income. It is volatile here and is not what Bruin's donors and grantors focus on.
- [o] \$80,000
  > Total expenses reflect what users of a not-for-profit's statements care about most, how much it spends on its programs, so 1% × \$8,000,000 = \$80,000.
- \$95,000
  > This applies 1% to total revenue, gains, and other support, a benchmark more suited to a business with volatile or near-zero earnings than to a foundation whose users focus on spending.
- \$200,000
  > This applies 1% to total assets, a benchmark for asset-based entities such as banks and investment funds, where users focus on the assets held.

The auditor chooses the benchmark and percentage with the primary users in mind. For a not-for-profit whose donors and grantors focus on program spending, total expenses is the usual benchmark, and a volatile change in net assets is a poor one. Overall materiality is 1% × \$8,000,000 = \$80,000. The standards prescribe no benchmark or percentage; firm guidelines and professional judgment do.

</MultipleChoice>

### Materiality for Particular Items {/* #materiality-for-particular-items */}

<Picture name="ceo-truck" />

Sometimes users care about certain amounts or disclosures at a level **below** overall materiality, such as related party transactions, executive compensation, or a key disclosure in a regulated industry. The auditor then sets a lower **materiality level for those particular classes of transactions, account balances, or disclosures**, and a performance materiality for each that is lower still. PCAOB standards have the same requirement for issuers: the auditor sets a separate, lower materiality level for any account or disclosure where smaller misstatements would influence a reasonable investor.

**Example:** Grizzly Inc.'s overall materiality is \$500,000. Its shareholders pay close attention to dealings with officers, so the auditor sets a materiality level of \$40,000 for related party transactions and their disclosure. An undisclosed \$60,000 purchase of supplies from a company owned by the CFO is only 12% of overall materiality, but it is material to that disclosure.

```drawing
id: FIG-AUD-00078
# The $60,000 purchase is over one materiality level and far under the other
text: The undisclosed purchase of $60,000 against two levels of materiality. It is over the $40,000 that the auditor set for related party transactions, and far under the $500,000 for the statements as a whole.
slide: aud/4.5/item/2
svg h=380
<bar x="0" y="200" width="168" class="green" />
<text x="0" y="326" font-weight="500">$60,000</text><text class="ax" x="0" y="372">The purchase from the CFO's company</text>
<path d="M112 110V282M1400 110V282" fill="none" stroke="var(--text)" stroke-width="4" stroke-dasharray="4 10" stroke-linecap="round" />
<text x="112" y="38" font-weight="500">$40,000 materiality</text><text class="ax" x="112" y="84">Related party transactions</text>
<text x="1400" y="38" text-anchor="middle" font-weight="500">$500,000 materiality</text><text class="ax" x="1400" y="84" text-anchor="middle">The statements as a whole</text>
[phone]
svg h=380
<bar x="0" y="200" width="84" class="green" />
<text x="0" y="326" font-weight="500">$60,000</text><text class="ax" x="0" y="372">The purchase from the CFO's company</text>
<path d="M56 110V282M700 110V282" fill="none" stroke="var(--text)" stroke-width="4" stroke-dasharray="4 10" stroke-linecap="round" />
<text x="56" y="38" font-weight="500">$40,000</text><text class="ax" x="56" y="84">For related parties</text>
<text x="750" y="38" text-anchor="end" font-weight="500">$500,000</text><text class="ax" x="750" y="84" text-anchor="end">For the statements</text>
```

Only what users care about justifies a lower level. Three other facts sound like reasons and are not:

| The Fact | What It Calls For |
|---|---|
| The account is small | Nothing extra; a small balance is less likely to hold a material misstatement |
| The account had misstatements last year | Lower **performance materiality**, which means more testing |
| The account is tested with a sample | **Tolerable misstatement** for that sample |

Each lower level gets a cushion of its own. If Grizzly's performance materiality is 70% of materiality, the auditor works with \$350,000 for the statements as a whole and with \$28,000 (\$40,000 × 70%) for related party transactions.

<MultipleChoice id="MCQ-AUD-00222">

The auditor of Panda Industries, a nonissuer, has set overall materiality at \$600,000. In which of the following situations should the auditor also set a lower materiality level for a particular account or disclosure?

- [o] Users would be influenced by smaller misstatements of executive pay
  > When misstatements smaller than overall materiality could reasonably influence users' decisions about a particular item, the auditor sets a lower materiality level for it, with a performance materiality lower still.
- Panda's prepaid insurance balance is only \$90,000, well below overall materiality
  > The size of a balance does not call for its own materiality level. A small balance is simply less likely to be materially misstated.
- Last year's audit found many misstatements in Panda's accrued liabilities
  > Expected misstatements are a reason to set performance materiality lower, not a separate materiality level for an item users care about.
- The auditor will use audit sampling to test Panda's accounts receivable
  > Applying performance materiality to a sampling procedure gives tolerable misstatement. It does not create a lower materiality level for the account.

Sometimes users care about particular amounts or disclosures at a level below overall materiality, such as related party transactions, executive compensation, or a key disclosure in a regulated industry. The auditor then sets a lower materiality level for those classes of transactions, account balances, or disclosures, and a performance materiality for each that is lower still; PCAOB standards have the same requirement for issuers. A small balance, a history of misstatements, and the use of sampling call for other responses: no special level, a lower performance materiality, and tolerable misstatement.

</MultipleChoice>

### Normalized and Annualized Benchmarks {/* #normalized-and-annualized-benchmarks */}

Choosing a benchmark is half the decision; the other half is choosing the figure to apply the percentage to. Materiality is set during planning, before the year's results are final, so the auditor works from the relevant financial data available: prior years' results, results for the year to date, and budgets or forecasts, adjusted for significant changes in the entity's circumstances (such as an acquisition) and in its industry or the economy.

<Picture name="burned-bakery" />

Two adjustments come up often. When results are available for only part of the year, the auditor **annualizes** them, or uses the budget, so that materiality reflects a full year. And when the current year's earnings are exceptionally high or low because of an unusual event, the auditor may conclude that a **normalized** figure, such as pretax income excluding a one-time item or an average of recent years, better reflects what users focus on.

**Example:** Planning the audit of Kodiak Corp. in October, the auditor has pretax income of \$2,700,000 for the nine months ended September 30. Kodiak's business is not seasonal, so annualized pretax income is \$2,700,000 ÷ 9 × 12 = \$3,600,000, and 5% gives planning materiality of \$180,000. Kodiak's pretax income in each of the past three years was between \$3,400,000 and \$3,800,000, so the annualized figure fits its history. Had a one-time loss wiped out most of this year's earnings, the auditor might instead have used a normalized figure, such as average pretax income for recent years.

```drawing
id: FIG-AUD-00079
# Nine months of Kodiak's income, made into a full year
text: Twelve blocks, one for each month. The nine months to September brought in $2,700,000. Divided by 9 and multiplied by 12, that is $3,600,000 for the year, and 5% of it is $180,000.
slide: aud/4.5/pick/3
blocks 12 ;; January to September | Still to come
- gray 9
- green 3
eq $2,700,000 | ÷ 9 × 12 | = $3,600,000
eq $3,600,000 | × 5% | = $180,000
```

<MultipleChoice id="MCQ-AUD-00223">

Polar Inc., whose business is not seasonal, has pretax income of \$3,000,000 for the nine months ended September 30, including a one-time gain of \$600,000. The auditor sets overall materiality at 5% of annualized pretax income, excluding the gain. What amount should the auditor use?

- \$120,000
  > This removes the gain but does not annualize: 5% × \$2,400,000 covers only nine months.
- \$150,000
  > This applies 5% to the nine months' reported pretax income of \$3,000,000, without removing the one-time gain or annualizing.
- [o] \$160,000
  > Pretax income without the gain is \$2,400,000 for nine months, or \$2,400,000 ÷ 9 × 12 = \$3,200,000 for a full year, and 5% of that is \$160,000.
- \$200,000
  > This annualizes the reported \$3,000,000 with the gain included (\$4,000,000). A one-time gain does not recur in the remaining months, and the auditor has decided to exclude it.

Materiality is set from the relevant financial data available at planning, adjusted so that it reflects a full year and what users focus on. Removing the one-time gain leaves \$3,000,000 - \$600,000 = \$2,400,000 for nine months. Annualizing gives \$2,400,000 ÷ 9 × 12 = \$3,200,000, and 5% of that is \$160,000.

```drawing
id: FIG-AUD-01120
# First take out the gain, then fill in the year
text: Bars to compare. Nine months as reported: $3,000,000: $2,400,000 (without the gain) and $600,000 (one-time gain). A full year: $3,200,000: $2,400,000 (nine months) and $800,000 (three more). Materiality is 5% of $3,200,000, or $160,000.
stack max=3200000 Nine months as reported: $3,000,000
- gray 2400000 $2,400,000 ;; Without the gain
- (hatch) 600000 $600,000 ;; One-time gain
stack max=3200000 A full year: $3,200,000
- green 2400000 $2,400,000 ;; Nine months
- dark 800000 $800,000 ;; Three more
small Materiality is 5% of $3,200,000, or $160,000.
```

</MultipleChoice>

<MultipleChoice id="MCQ-AUD-00224">

Honeycomb & Hollow LLP is planning four audits. For which of the following clients would it most likely base overall materiality on a normalized amount rather than on the current year's results?

- [o] A one-time lawsuit settlement has sharply cut this year's pretax income
  > When an unusual event makes the current year's earnings exceptionally low or high, a normalized figure, such as pretax income before the settlement or an average of recent years, may better reflect what users focus on.
- Pretax income has grown steadily, by about 5% a year, for the past decade
  > Steady, predictable earnings are exactly when current-year pretax income works well as a benchmark. Nothing needs normalizing.
- The entity is a not-for-profit whose donors focus on its program spending
  > A not-for-profit calls for a different benchmark, such as total expenses, not a normalized version of income.
- Prior audits of the entity found many misstatements in accrued liabilities
  > A history of misstatements is a reason to set performance materiality lower, not to change the figure the benchmark percentage is applied to.

Materiality is based on relevant financial data, adjusted for significant changes in circumstances. When an exceptional event makes the current year's earnings unusually high or low, the auditor may conclude that a normalized figure better reflects what users focus on, such as pretax income excluding the one-time item or an average of recent years. Steady earnings need no adjustment, a not-for-profit calls for a different benchmark, and expected misstatements affect performance materiality instead.

</MultipleChoice>

#### When an Unusual Item Falls in a Partial Year {/* #when-an-unusual-item-falls-in-a-partial-year */}

When nine months of results include an unusual item, the auditor makes both adjustments, and the order matters: take the item out first, and then annualize.

**Example:** Grizzly Hospitality Inc.'s guests travel for business all year, so its months are much alike. Its pretax income for the nine months to September 30 is \$4,500,000, which includes a \$900,000 gain on the sale of a hotel.

- **Normalize:** \$4,500,000 - \$900,000 = \$3,600,000
- **Annualize:** \$3,600,000 ÷ 9 × 12 = \$4,800,000
- **Apply 5%:** \$4,800,000 × 5% = **\$240,000**

Each shortcut gives a different and worse answer:

| Shortcut | Income Used | Materiality |
|---|---:|---:|
| Leave the gain in | \$6,000,000 | \$300,000 |
| Annualize first, and then take out the gain | \$5,100,000 | \$255,000 |
| Take out the gain, and forget to annualize | \$3,600,000 | \$180,000 |

The second shortcut fails because annualizing stretches the gain too, from \$900,000 to \$1,200,000, so taking out \$900,000 leaves \$300,000 of it behind. A materiality level that is too high leads to too little testing, which is the more dangerous mistake. One that is too low costs hours without adding useful evidence.

#### When Annualizing or One Year's Profit Will Not Do {/* #when-annualizing-or-one-years-profit-will-not-do */}

**A seasonal business.** Annualizing assumes that the months to come will look like the months so far. A toy store that earns \$200,000 in each of the first three quarters and \$1,400,000 in the fourth has pretax income of \$2,000,000 for the year. In October, annualizing its first \$600,000 gives only \$800,000:

```drawing
id: FIG-AUD-01715
# Nine months say little about a toy store's year
text: Four columns of a toy store's pretax income. It earns $200,000 in each of the first three quarters and $1,400,000 in the fourth. Nine months annualized would be $800,000, but the year brings in $2,000,000.
columns h=340 max=1400000 $
- gray First // quarter | 200000
- gray Second // quarter | 200000
- gray Third // quarter | 200000
- green Fourth // quarter | 1400000
```

Materiality would come out at \$40,000 instead of \$100,000. The auditor starts from a whole year instead: last year's results, or this year's budget if the company's budgets have proved reliable. Either way, the auditor compares the figure with the actual results once they are in.

**A profit that jumps every year.** A farm that earns \$1,000,000, \$5,000,000, and \$3,000,000 in three years has no unusual item to take out. Its profit follows the weather. If the auditor used one year at a time, materiality at 5% would swing from \$50,000 to \$250,000, though the farm had not changed. An average of the three years, \$3,000,000, gives a steadier \$150,000.

**No profit to count on.** When profit is near zero, or cannot be estimated, the auditor moves to another benchmark, such as revenue, with a percentage that suits it. Irish Continental Group, which runs Irish Ferries, is an example from Europe, where auditors' reports on listed companies explain materiality. [For 2019](https://icg.ie/annual-reports/2019/financial-statements/independent-auditors-report.html), its auditor set materiality at €2.8 million, about 6% of profit before tax and unusual items. [For 2020](https://icg.ie/annual-reports/2020/financial-statements/independent-auditors-report.html), when the pandemic kept travelers at home, the auditor wrote that profit "could not be reliably estimated", and it used about 0.8% of revenue instead, or €2.1 million. Those audits followed Ireland's version of the international standards, but an auditor in the United States would reason the same way.

| The Problem | What the Auditor Does |
|---|---|
| One unusual event | Takes it out |
| Part of a year, and the months are alike | Annualizes |
| One big season | Uses a full year: last year's results or a reliable budget |
| Profit that jumps every year | Averages a few years |
| Little or no profit, or none that can be estimated | Changes the benchmark, often to revenue |

---

## Performance Materiality {/* #performance-materiality */}

<Picture name="fish-scale" />

If every procedure were designed only to catch misstatements as large as overall materiality, several smaller misstatements, each just under that amount, could slip through and add up to a material total. **Performance materiality** prevents this. It is the amount (or amounts) set **below** overall materiality to reduce to an appropriately low level the probability that **uncorrected and undetected misstatements, in total,** exceed materiality.

Suppose that overall materiality is \$500,000 and that every test is designed to find misstatements of that size. Three misstatements of \$200,000 each could then go unnoticed. None of them is material by itself, but together they overstate income by \$600,000:

```drawing
id: FIG-AUD-00080
# Three small misstatements add up to a material one
text: A bar of three misstatements of $200,000 each. The first two make $400,000, and the third takes the total to $600,000, past the $500,000 of overall materiality.
slide: aud/4.6/cush/3
stack max=700000 In all: $600,000
- gray 200000 $200,000 ;; The first
- gray 200000 $200,000 ;; The second
- green 200000 $200,000 ;; The third
- (mark) 500000 Materiality: $500,000
```

Performance materiality is a matter of judgment, often set at roughly 50% to 75% of overall materiality. It is set **lower** when:

- Prior audits found many misstatements
- More misstatements are expected this year
- The auditor's understanding of the entity is limited, as in a first-year audit

**Example:** Grizzly Inc.'s overall materiality is \$500,000. Several misstatements were found in last year's audit, so the auditor sets performance materiality at \$350,000 (70%). Procedures are designed around \$350,000, which leaves a \$150,000 cushion for misstatements the audit does not detect.

```drawing
id: FIG-AUD-00081
# Grizzly's auditor tests with $350,000 and keeps a cushion
text: A bar of Grizzly Inc.'s overall materiality of $500,000. Performance materiality is $350,000, or 70% of it. The other $150,000 is a cushion for misstatements that the audit does not detect.
slide: aud/4.6/cush/4
stack max=500000 Overall materiality: $500,000
- green 350000 $350,000 ;; Performance materiality: 70%
- (hatch) 150000 $150,000 ;; The cushion
```

Performance materiality is used to **plan and perform** procedures. Overall materiality is used at the end to **evaluate** whether the uncorrected misstatements, taken together, are material.

<RealExample logos="marks-and-spencer" title="Lower profit, and more work done by hand">

<Picture name="bookkeeper" />

The two amounts can move for different reasons. Marks & Spencer, the British retailer whose systems went offline in April 2025 (see [Planning the Audit](./planning-the-audit.md)), shows both. For the year ended March 28, 2026, its auditor set materiality at £33.5 million, down from £37.0 million the year before, because profit was lower. It also lowered performance materiality from 65% to 55% of that, because more of the work was done by hand and errors were more likely ([annual report for 2026](https://corporate.marksandspencer.com/sites/marksandspencer/files/marksandspencer/annual-report/m-and-s-annual-report-and-financial-statements-2026.pdf)). These were British audits, and their standards use the term performance materiality too.

</RealExample>

<MultipleChoice id="MCQ-AUD-00225">

Honeycomb & Hollow LLP sets overall materiality for each of four nonissuer clients and then sets performance materiality somewhere between 50% and 75% of that amount. For which of the following clients would Honeycomb most likely set performance materiality at the low end of that range?

- Bear Co., whose prior audits found few misstatements and whose controls are effective
  > Few misstatements in the past and effective controls mean little undetected misstatement is expected, which supports performance materiality at the high end of the range.
- Polar Inc., whose overall materiality is based on revenue rather than pretax income
  > The benchmark sets overall materiality. It does not tell the auditor how much undetected misstatement to expect, which is what the gap between the two amounts is for.
- Grizzly Inc., for which Honeycomb plans to use statistical rather than nonstatistical sampling
  > Statistical sampling measures sampling risk in a particular test. It does not change how much room the auditor needs for undetected misstatements across the whole audit.
- [o] Panda Industries, a new client whose prior audits found many misstatements
  > A first-year audit, with a limited understanding of the entity, and a history of many misstatements both raise the chance of undetected misstatements, so the auditor leaves a larger cushion.

Performance materiality is set below overall materiality to reduce to an appropriately low level the probability that uncorrected and undetected misstatements, in total, exceed materiality. The more misstatement the auditor expects, the lower it sets performance materiality. It is set lower when prior audits found many misstatements, when more misstatements are expected, and when the auditor's understanding of the entity is limited, as in a first-year audit.

```drawing
id: FIG-AUD-01121
# The more errors it expects, the bigger the cushion
text: Bars to compare. Panda: a new client with many past misstatements: 50% (performance materiality) and 50% (cushion). A client with good controls and few misstatements: 75% (performance materiality) and 25% (cushion).
stack max=100 Panda: a new client with many past misstatements
- green 50 __50%__ ;; Performance materiality
- (hatch) 50 50% ;; Cushion
stack max=100 A client with good controls and few misstatements
- gray 75 75% ;; Performance materiality
- (hatch) 25 25% ;; Cushion
```

</MultipleChoice>

### Component Performance Materiality in Group Audits {/* #component-performance-materiality-in-group-audits */}

In a **group audit** covering multiple subsidiaries, divisions, or other components, small misstatements at different components can combine into a material misstatement for the group as a whole. To address this **aggregation risk**, the group auditor determines **component performance materiality** at an amount **lower than group performance materiality** for each component where audit procedures are performed. Setting a lower threshold at the component level reduces to an appropriately low level the probability that the aggregate of uncorrected and undetected misstatements across all components exceeds group materiality. Different components may receive different amounts, and the sum of component performance materialities across components may exceed group materiality, as long as each individual component's threshold stays below group performance materiality (see [Group Audits](../audit-evidence-and-procedures/group-audits.md)).

---

## Tolerable Misstatement {/* #tolerable-misstatement */}

**Tolerable misstatement** is the application of performance materiality to a particular **sampling procedure**: the amount of misstatement in a population that the auditor can accept and still conclude that the population is fairly stated. It may equal performance materiality or be set lower.

**Example:** Cub Entertainment's overall materiality is \$200,000 and performance materiality is \$140,000. For a sample of receivables, the auditor sets tolerable misstatement at \$140,000. If the projected misstatement from the sample approaches or exceeds \$140,000, the auditor concludes the balance may be materially misstated and performs more work.

**PCAOB terminology differs.** PCAOB standards do not use "performance materiality." They require the auditor to set **tolerable misstatement** at the account or disclosure level, below materiality for the financial statements as a whole, which plays the same role. When a question involves an issuer, expect "tolerable misstatement"; for a nonissuer, expect "performance materiality."

| Concept | Level | Purpose |
|---|---|---|
| **Overall materiality** | Financial statements as a whole | Evaluating the total of uncorrected misstatements |
| **Materiality for particular items** | Specific classes, balances, or disclosures | Items users care about at a lower threshold |
| **Performance materiality** (AICPA) | Below overall materiality | Designing procedures with a cushion for undetected misstatements |
| **Tolerable misstatement** | A sample or an account (PCAOB) | Maximum acceptable misstatement in that population or account |

At the other end of the scale, the auditor also sets an amount below which misstatements are **clearly trivial** (often called the **posting threshold**). Clearly trivial is not another way of saying immaterial: it is a much smaller amount, commonly set in practice at **3% to 5% of overall materiality** as a rule of thumb, for misstatements that would be inconsequential even added together. Misstatements above that amount are accumulated and evaluated with the others found during the audit.

<RealExample logos="tesco" title="Three amounts, one under the other">

Tesco's auditor reports all three. Below its materiality of £125 million for the year ended February 28, 2026, it set performance materiality at 65%, or about £81 million. It explained why it did not go higher: weaknesses in the company's IT systems were still there for part of the year. And it agreed to report to the audit committee every difference above £6.25 million, which is 5% of materiality ([annual report for 2026](https://reports.ticker.app/2138002P5RNKC5W2JZ46/2026-05-14/2138002P5RNKC5W2JZ46-2026-02-28-T01_html.md)). So a misstatement of £20 million would be far below materiality, and the audit committee would still hear about it.

</RealExample>

<MultipleChoice id="MCQ-AUD-00226">

Honeycomb & Hollow LLP set overall materiality for Kodiak Corp., a nonissuer, at \$500,000, performance materiality at \$350,000, and the threshold for clearly trivial misstatements at \$20,000. During the audit, it finds four misstatements, of \$8,000, \$15,000, \$45,000, and \$70,000. What total should Honeycomb accumulate for evaluation?

- \$0
  > This treats clearly trivial as another way of saying immaterial and accumulates only misstatements above materiality or performance materiality. Every misstatement above the much smaller clearly trivial amount is accumulated.
- \$75,000
  > This subtracts the \$20,000 threshold from each misstatement above it, as if it were a deductible. A misstatement above the threshold is accumulated in full.
- [o] \$115,000
  > The \$45,000 and \$70,000 misstatements exceed the \$20,000 clearly trivial threshold, so both are accumulated in full.
- \$138,000
  > This also includes the \$8,000 and \$15,000 misstatements, which are below the clearly trivial threshold and so are not accumulated.

The auditor sets an amount below which misstatements are clearly trivial, meaning inconsequential even when added together. It is not another word for immaterial: it is much smaller than materiality. Every misstatement above it is accumulated and evaluated with the others found during the audit, so Honeycomb accumulates \$45,000 + \$70,000 = \$115,000, and at the end of the audit it evaluates the uncorrected total against overall materiality of \$500,000.

```drawing
id: FIG-AUD-01122
# Only what clears $20,000 is carried to the end
text: Bars to compare. Accumulated, each over $20,000: $115,000: $45,000 and $70,000. Clearly trivial, each under $20,000: $8,000 and $15,000.
stack max=115000 Accumulated, each over $20,000: $115,000
- green 45000 $45,000
- green 70000 $70,000
stack max=115000 Clearly trivial, each under $20,000
- gray 8000 $8,000
- gray 15000 $15,000
```

</MultipleChoice>

### Materiality in an Integrated Audit {/* #materiality-in-an-integrated-audit */}

<Picture name="report" />

In an integrated audit of an issuer, the auditor gives two opinions, one on the financial statements and one on internal control over financial reporting, but it does not set two materialities. PCAOB standards require the auditor, in planning the audit of internal control, to use the same materiality considerations it would use in planning the audit of the company's annual financial statements. The logic is simple: internal control over financial reporting matters because it prevents or detects material misstatements in those statements, so the yardstick is the same.

The same yardstick runs through the control work. The auditor identifies significant accounts and disclosures, those with a reasonable possibility of containing a material misstatement, using that materiality, and it applies the same idea of materiality when it judges whether a control deficiency is a material weakness.

**Example:** For the integrated audit of Grizzly Industries, an issuer, the auditor sets materiality for the annual financial statements at \$2,000,000. It uses the same \$2,000,000 when it decides which accounts are significant for the audit of internal control, rather than setting a lower or higher amount for the opinion on internal control.

<MultipleChoice id="MCQ-AUD-00227">

In an integrated audit of Polar Inc., an issuer, Honeycomb & Hollow LLP sets annual materiality at \$1,200,000, or 5% of pretax income, and tolerable misstatement for receivables at \$800,000. Pretax income averages \$6,000,000 a quarter. What materiality should Honeycomb use in planning the audit of internal control over financial reporting?

- \$0
  > Materiality still applies in the audit of internal control: the auditor uses it to identify significant accounts and to judge whether a deficiency is a material weakness.
- \$300,000
  > This applies 5% to one quarter's pretax income. PCAOB standards use the same materiality considerations as the audit of the annual financial statements.
- \$800,000
  > This is tolerable misstatement for one account, used in planning the procedures on receivables. It is not materiality for the audit as a whole.
- [o] \$1,200,000
  > PCAOB standards require the auditor to use the same materiality considerations in planning the audit of internal control as in planning the audit of the annual financial statements.

In an integrated audit, the auditor uses one set of materiality considerations. PCAOB standards require the materiality considerations used in planning the audit of internal control over financial reporting to be the same as those used in planning the audit of the annual financial statements, here \$1,200,000, which is 5% of annual pretax income of about \$24,000,000. Tolerable misstatement is set below that amount for individual accounts, and a quarter's results do not set materiality for the annual audit.

</MultipleChoice>

---

## Revising Materiality During the Audit {/* #revising-materiality-during-the-audit */}

<Picture name="trend" />

Materiality is set early, often from estimated or interim figures, so it may need to change. The auditor revises materiality whenever information comes to light that would have led to a **different amount** had it been known at the start. Common reasons are:

- **Actual results** differ significantly from the estimates used in planning
- **New information** emerges, such as previously unknown related party transactions
- **Circumstances change**, such as a major acquisition, disposal, or restructuring

When materiality is lowered, the auditor also reconsiders performance materiality and whether the nature, timing, and extent of further procedures are still adequate.

**Example:** Honeycomb & Hollow LLP, a CPA firm, sets planning materiality for Sloth Security at \$250,000, which is 5% of estimated pretax income of \$5 million. During fieldwork, an unexpected impairment charge drops expected pretax income to \$2 million. The firm lowers materiality to \$100,000 (5% of \$2 million), lowers performance materiality to \$70,000, and expands its substantive testing to match.

Think of the audit as a net and of materiality as the size of its holes. To catch smaller misstatements, it needs smaller holes:

```drawing
id: FIG-AUD-00082
# When materiality goes down, the work goes up
text: Two nets. In planning, materiality for Sloth Security is $250,000, or 5% of $5 million, and the net has large holes. After the revision, it is $100,000, or 5% of $2 million, and the net has small holes, so the audit needs more testing.
slide: aud/4.6/enough/2
buckets h=300
- ![net-wide] Planned: $250,000
  - 5% of $5 million
- ![net-fine] Revised: $100,000
  - 5% of $2 million
  - __More testing__
```

:::tip[Exam Tip]

If a question asks when the auditor should revise materiality, the answer is whenever the auditor becomes aware of information that would have caused a different amount to be set initially. A lower materiality means more audit work, not less.

:::

<MultipleChoice id="MCQ-AUD-00228">

An auditor set overall materiality for Grizzly Inc. at 5% of estimated pretax income of \$6,000,000 and performance materiality at 60% of overall materiality. Actual pretax income is \$4,000,000, and the auditor revises both amounts using the same percentages. What amount should performance materiality now be?

- [o] \$120,000
  > Revised overall materiality is 5% × \$4,000,000 = \$200,000, and performance materiality is 60% of that.
- \$180,000
  > This is the original performance materiality (60% of \$300,000). When overall materiality is lowered, performance materiality is lowered with it.
- \$200,000
  > This is the revised overall materiality. Performance materiality is set below it, at 60%.
- \$300,000
  > This is the original overall materiality (5% of \$6,000,000), neither revised for actual results nor reduced to performance materiality.

The auditor revises materiality when information comes to light that would have led to a different amount at the start, such as actual results well below the planning estimate. Revised overall materiality is 5% × \$4,000,000 = \$200,000, and performance materiality is 60% × \$200,000 = \$120,000. The lower amounts call for more extensive procedures.

```drawing
id: FIG-AUD-01123
# A lower profit pulls both amounts down with it
text: A table. Pretax income, Estimate: $6,000,000; Actual: $4,000,000. Overall materiality, 5%, Estimate: 300,000; Actual: 200,000. Performance materiality, 60%, Estimate: 180,000; Actual: $120,000.
table | Estimate | Actual
- Pretax income | $6,000,000 | $4,000,000
- Overall materiality, 5% | 300,000 | 200,000
- Performance materiality, 60% | 180,000 | __$120,000__
[phone]
table | Estimate | Actual
- Pretax income | $6,000,000 | $4,000,000
- Overall, 5% | 300,000 | 200,000
- Performance, 60% | 180,000 | __$120,000__
```

</MultipleChoice>

<MultipleChoice id="MCQ-AUD-00229">

Honeycomb & Hollow LLP set planning materiality for Panda Industries, a nonissuer, at 5% of Panda's estimated pretax income for Year 2. Which of the following events during fieldwork should lead Honeycomb to revise overall materiality?

- Panda's CFO asks Honeycomb to use a higher amount so the audit can finish sooner
  > A client's request is not information that would have changed the amount at the start. Materiality reflects users' needs, not the client's schedule.
- Tests of Panda's sales controls find more deviations than Honeycomb expected
  > Deviations change the assessment of control risk and the substantive procedures needed. They do not change the amount that would influence users' decisions.
- [o] Panda sells a division, and its pretax income turns out far below the estimate
  > Actual results that differ significantly from the planning estimate, and changed circumstances such as a major disposal, would have led to a different amount at the start, so materiality is revised.
- Honeycomb finds a small misstatement in prepaid expenses, which Panda corrects
  > A small corrected misstatement is accumulated and evaluated, but it is not information that would have changed the amount set at the start.

Materiality is often set from estimated or interim figures, so the auditor revises it whenever information comes to light that would have led to a different amount had it been known at the start: actual results that differ significantly from the estimates, new information, or changed circumstances such as a major acquisition, disposal, or restructuring. When materiality is lowered, the auditor also reconsiders performance materiality and the further procedures. Control deviations, a client's preferences, and a small corrected misstatement do not change what amount would influence users.

</MultipleChoice>

### Documenting Materiality {/* #documenting-materiality */}

<Picture name="audit" />

Materiality rests on judgment, so the working papers have to show what the auditor decided and why. AICPA auditing standards require the auditor to document the following amounts and the factors considered in determining each one:

- Materiality for the financial statements as a whole
- Materiality for particular classes of transactions, account balances, or disclosures, if any
- Performance materiality
- Any revision of these amounts as the audit progressed

The factors matter as much as the numbers. A reviewer should be able to see the benchmark chosen and why it suits the users, the percentage applied, and the reasons performance materiality sits where it does, such as the misstatements found in prior audits. When an amount is revised, the file keeps both the original and the revised amounts, with the reason for the change. The amount below which misstatements are clearly trivial is documented too, under the standard on evaluating misstatements, along with the misstatements accumulated during the audit. Materiality is the auditor's judgment, and nothing in the standard asks management to approve the amounts.

**Example:** Honeycomb & Hollow LLP sets materiality for Bear Co. at \$400,000, which is 5% of estimated pretax income of \$8,000,000, because Bear's lenders focus on earnings. It sets performance materiality at \$300,000 (75%) because past audits found few misstatements, and the clearly trivial amount at \$20,000. When actual pretax income comes in at \$6,000,000, it revises materiality to \$300,000 and performance materiality to \$225,000. The file shows each amount, the reasons behind it, and both the planning and the revised figures.

<MultipleChoice id="MCQ-AUD-00230">

An auditor set overall materiality for Grizzly Inc., a nonissuer, at 5% of estimated pretax income and performance materiality at 60% of that amount, then lowered both when actual results came in below the estimate. Which of the following must the auditor include in the audit documentation?

- [o] The factors it considered in setting performance materiality
  > AICPA auditing standards require the auditor to document each materiality amount and the factors considered in determining it, and performance materiality is one of those amounts.
- Management's written agreement with the materiality amounts it used
  > Materiality is the auditor's judgment. The standard does not require management to agree to or approve the amounts.
- A separate materiality level for every account in the trial balance
  > A lower materiality level is set, and documented, only for particular items that users would judge at a smaller amount. Materiality is not set account by account.
- The revised materiality only, replacing the amounts set in planning
  > The documentation covers any revision as the audit progressed, so the file keeps the planning amounts alongside the revised ones and the reason for the change.

Because materiality is a matter of judgment, AICPA auditing standards require the auditor to document the amounts and the factors considered in determining them: materiality for the financial statements as a whole, materiality for particular items if any, performance materiality, and any revision of these as the audit progressed. For Grizzly, the file shows the 5% benchmark, the 60% performance materiality and the reasons for it, and both the planning and the revised amounts. Management does not approve materiality, and separate levels are set only for particular items that need them.

</MultipleChoice>

---

## Summary {/* #summary */}

| Concept | Key Point |
|---|---|
| **Materiality** | Substantial likelihood that a misstatement would influence the judgment of a reasonable user; quantitative and qualitative; inversely related to audit risk and required audit evidence |
| **Overall materiality** | Set in planning as a percentage of a benchmark chosen with the primary users in mind |
| **Benchmark adjustments** | Take out unusual items first, then annualize; use a full year for a seasonal business, an average for volatile profit, or another benchmark when profit is not usable |
| **Particular items** | Lower materiality for items users care about at smaller amounts |
| **Performance materiality** | Below overall materiality; leaves a cushion for undetected misstatements |
| **Component performance materiality** | In group audits, set lower than group performance materiality to address aggregation risk across components |
| **Tolerable misstatement** | Performance materiality applied to a sample; the PCAOB's account-level counterpart to performance materiality |
| **Clearly trivial** | Posting threshold (commonly 3% to 5% of overall materiality); misstatements above it are accumulated |
| **Revision** | Required when new information would have changed the original amount |

## Review Questions {/* #review-questions */}

These questions review the whole chapter. Some combine rules from more than one section.

<MultipleChoice id="MCQ-AUD-00231">

Panda Industries, a nonissuer, has hovered near break-even for several years, and its owners and lenders follow its sales closely. For the current year it reports the following:

| Item | Amount |
|---|---:|
| Total revenue | \$80,000,000 |
| Pretax income | 40,000 |
| Total assets | 60,000,000 |
| Total equity | 20,000,000 |

The auditor's firm guidelines call for 5% of pretax income, 0.5% of total revenue, 0.5% of total assets, or 1% of total equity, depending on the benchmark chosen. What amount should the auditor most likely use as overall materiality?

- \$2,000
  > This applies 5% to pretax income near zero. A percentage of near-zero earnings gives an amount too small to be meaningful, so the auditor uses another benchmark.
- \$200,000
  > This applies 1% to total equity, a benchmark for entities whose users focus on net assets. Panda's users follow its sales.
- \$300,000
  > This applies 0.5% to total assets, a benchmark for asset-based entities such as banks and investment funds.
- [o] \$400,000
  > Total revenue is the usual benchmark for an entity with volatile or near-zero earnings, and 0.5% × \$80,000,000 = \$400,000.

The auditor chooses the benchmark with the primary users in mind. Pretax income of \$40,000 would give materiality of only \$2,000, and averaging recent years would not help, since Panda has been near break-even for several years. Firm guidelines turn to total revenue for entities with volatile or near-zero earnings: 0.5% × \$80,000,000 = \$400,000. Because pretax income is so small, the auditor also keeps in mind that a far smaller misstatement could turn the profit into a loss, which would make it qualitatively material.

```drawing
id: FIG-AUD-01124
# Near break-even, 5% of profit is next to nothing
text: Columns. Pretax income: $2,000. Total equity: $200,000. Total assets: $300,000. Total revenue: $400,000. What each benchmark would give as Panda's overall materiality.
columns h=340 $
- gray Pretax // income | 2000
- gray Total // equity | 200000
- gray Total // assets | 300000
- green Total // revenue | 400000
small What each benchmark would give as Panda's overall materiality.
[phone]
stack max=400000 5% of pretax income
- gray 2000 $2,000
stack max=400000 1% of total equity
- gray 200000 $200,000
stack max=400000 0.5% of total assets
- gray 300000 $300,000
stack max=400000 0.5% of total revenue
- green 400000 __$400,000__
```

</MultipleChoice>

<MultipleChoice id="MCQ-AUD-00232">

The auditor of Sloth Security sets overall materiality at \$600,000 and a materiality level of \$50,000 for related party transactions, with performance materiality at 70% of each. What amount should the auditor use as performance materiality in designing procedures on related party transactions?

- \$15,000
  > This is the cushion between the related party materiality level and its performance materiality (\$50,000 - \$35,000), not the performance materiality itself.
- [o] \$35,000
  > Each particular-item materiality level has its own performance materiality, lower still: 70% × \$50,000 = \$35,000.
- \$50,000
  > This is the materiality level for related party transactions. Procedures are designed around a lower performance materiality, which leaves room for misstatements that go undetected.
- \$420,000
  > This is performance materiality for the financial statements as a whole (70% × \$600,000). Users care about related party transactions at a much smaller amount.

When users would be influenced by smaller misstatements of particular items, the auditor sets a lower materiality level for those items and a performance materiality for each that is lower still, for the same reason it sets performance materiality below overall materiality: to leave room for misstatements it does not detect. Here that amount is 70% × \$50,000 = \$35,000.

```drawing
id: FIG-AUD-01125
# Each materiality level gets its own, lower working amount
text: A table. The statements as a whole, Materiality: $600,000; Performance materiality, 70%: $420,000. Related party transactions, Materiality: $50,000; Performance materiality, 70%: $35,000.
table | Materiality | Performance materiality, 70%
- The statements as a whole | $600,000 | $420,000
- Related party transactions | $50,000 | __$35,000__
[phone]
table | Materiality | At 70%
- The whole | $600,000 | $420,000
- Related parties | $50,000 | __$35,000__
```

</MultipleChoice>

<MultipleChoice id="MCQ-AUD-00233">

Honeycomb & Hollow LLP audits Grizzly Industries, an issuer, under PCAOB standards. After setting materiality for the financial statements as a whole, it sets a lower amount for each account and disclosure, which it uses to design its procedures and which leaves room for misstatements it does not detect. What do PCAOB auditing standards call this amount?

- Performance materiality
  > This is the AICPA term for the amount set below overall materiality to design procedures. PCAOB standards do not use it.
- [o] Tolerable misstatement
  > PCAOB standards require the auditor to set tolerable misstatement at the account or disclosure level, below materiality for the financial statements as a whole, where it plays the role of performance materiality.
- Materiality for particular items
  > A separate, lower materiality level applies only to accounts or disclosures where smaller misstatements would influence a reasonable investor. It is not the amount set for every account.
- The clearly trivial threshold
  > This is the amount below which misstatements are inconsequential even when added together. It is far smaller than the amount used to design procedures.

The PCAOB's terminology differs from the AICPA's. PCAOB standards do not use "performance materiality"; they require tolerable misstatement at the account or disclosure level, set below materiality for the financial statements as a whole, which plays the same role. For an issuer, expect "tolerable misstatement"; for a nonissuer, expect "performance materiality."

```drawing
id: FIG-AUD-01126
# For an issuer, one name covers both amounts
text: A table. An account, Nonissuer: Performance materiality; Issuer: Tolerable misstatement. A sample, Nonissuer: Tolerable misstatement; Issuer: Tolerable misstatement.
table Amount set for | Nonissuer | Issuer
- An account | Performance materiality | __Tolerable misstatement__
- A sample | Tolerable misstatement | Tolerable misstatement
[phone]
buckets
- Nonissuer
  - For an account: performance materiality
  - For a sample: tolerable misstatement
- Issuer
  - For both: __tolerable misstatement__
```

</MultipleChoice>

<MultipleChoice id="MCQ-AUD-00234">

The auditor of Kodiak Corp. set performance materiality at \$280,000 and the clearly trivial threshold at \$15,000. The controller deliberately understated a liability by \$6,000 so that income would reach the level that triggers his bonus. Should the auditor accumulate this misstatement for evaluation?

- No, because \$6,000 is below the \$15,000 clearly trivial threshold
  > The threshold measures size, but a clearly trivial misstatement must also be inconsequential by its nature. A deliberate misstatement that triggers a bonus is not.
- No, because \$6,000 is far below performance materiality of \$280,000
  > Performance materiality is used to design procedures, not to decide which misstatements to accumulate. A small misstatement can still matter because of what it does.
- [o] Yes, because its nature keeps it from being clearly trivial
  > Clearly trivial means clearly inconsequential by size, nature, or circumstances. A deliberate misstatement that increases management's bonus is not inconsequential, however small it is.
- Yes, but only if other misstatements bring the total above \$15,000
  > Whether this misstatement is accumulated does not depend on the others. Its nature alone keeps it from being clearly trivial.

The clearly trivial amount is for misstatements that are inconsequential even when added together, judged by their nature and circumstances as well as their size. The same qualities that can make a small misstatement material, such as fraud or an increase in management's bonus, keep it from being clearly trivial. The auditor accumulates the \$6,000 understatement and evaluates it with the other misstatements found during the audit.

```drawing
id: FIG-AUD-01127
# Small is not enough to be clearly trivial
text: Questions in order. Is it more than the $15,000 threshold? If yes: Accumulate it. Is it harmless by its nature? (It was deliberate, to win a bonus). If no: Accumulate it. At the end: Clearly trivial: leave it out.
fork
- Is it more than the $15,000 threshold? | Yes > Accumulate it
- Is it harmless by its nature? ;; It was deliberate, to win a bonus | No > __Accumulate it__
- (end) Clearly trivial: leave it out
```

</MultipleChoice>

<MultipleChoice id="MCQ-AUD-00235">

Near the end of fieldwork on the audit of Bear Co., a nonissuer, Honeycomb & Hollow LLP learns that Bear's actual pretax income is well below the estimate it used in planning. It lowers overall materiality from \$300,000 to \$180,000. What should Honeycomb do next?

- Keep performance materiality as planned, since it was set at the start of the audit
  > Performance materiality is set below overall materiality. When overall materiality is lowered, the auditor reconsiders performance materiality too.
- [o] Reconsider performance materiality and the adequacy of its procedures
  > When materiality is lowered, the auditor reconsiders performance materiality and whether the nature, timing, and extent of further procedures are still adequate.
- Reduce the remaining procedures, since most of the work is already done
  > A lower materiality means more audit work, not less. Procedures designed around \$300,000 may no longer be enough.
- Return to the original \$300,000 at the end to evaluate the uncorrected misstatements
  > The revised amount replaces the original because it reflects information that would have led to a different amount at the start. The uncorrected misstatements are evaluated against \$180,000.

The auditor revises materiality when information comes to light that would have led to a different amount at the start, such as actual results well below the planning estimate. Procedures designed around \$300,000 may not be enough at \$180,000, so Honeycomb reconsiders performance materiality and the nature, timing, and extent of its further procedures, usually expanding them, and evaluates the uncorrected misstatements against the revised amount.

</MultipleChoice>
