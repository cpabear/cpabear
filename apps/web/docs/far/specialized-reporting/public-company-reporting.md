---
uid: far-public-company-reporting
description: "SEC reporting on Forms 10-K, 10-Q, and 8-K, filer deadlines, and basic and diluted earnings per share. Free FAR chapter with practice questions."
---

# Public Company Reporting (SEC, EPS)

<Picture name="government" />

A company whose securities trade publicly in the United States takes on a continuing duty to report to investors. The **Securities Exchange Act of 1934** requires registered companies to file periodic reports with the **Securities and Exchange Commission (SEC)**, and the SEC's rules say what those reports contain and when they are due. Public companies must also report **earnings per share (EPS)**, the most widely quoted measure of a company's performance. FAR tests both halves of this chapter: the purpose of Forms 10-K, 10-Q, and 8-K and the main items in the 10-K and 10-Q, and the calculation of basic and diluted EPS.

## The SEC's Role {/* #the-secs-role */}

The SEC has statutory authority to set accounting standards for public companies, but it has long relied on the Financial Accounting Standards Board (FASB) to set them. What the SEC does set is **reporting and disclosure** requirements. **Regulation S-X** governs the form and content of the financial statements in SEC filings, and **Regulation S-K** governs the other disclosures, such as the description of the business, risk factors, and management's discussion and analysis. The detailed requirements of the two regulations, XBRL tagging, and segment reporting are tested in BAR; see the BAR [Public Company Reporting Topics](../../bar/technical-accounting-combinations-and-reporting/public-company-reporting-topics.md) chapter.

---

## Filer Categories {/* #filer-categories */}

The SEC classifies registrants into three filer categories based on **public float**, the market value of voting and nonvoting common equity held by nonaffiliates, measured on the last business day of the company's second fiscal quarter. The category determines filing deadlines and whether the auditor must attest to internal control.

| Filer Type | Public Float |
|---|---|
| **Large Accelerated Filer** | ≥ \$700 million |
| **Accelerated Filer** | ≥ \$75 million but < \$700 million |
| **Non-Accelerated Filer** | < \$75 million |

A **smaller reporting company (SRC)** has public float below \$250 million, or annual revenue below \$100 million with public float below \$700 million. SRC status is separate from filer category and allows scaled-down disclosures. The two overlap in one way: a company that qualifies as an SRC under the revenue test (annual revenue below \$100 million) is a non-accelerated filer even if its public float is \$75 million or more.

Two SEC proposals from May 2026 would change this picture. One would collapse the filer categories into two (large accelerated filers, with a \$2 billion public float threshold, and non-accelerated filers), and the other would let companies file a semiannual report on a new Form 10-S instead of quarterly 10-Qs. As of late 2026 neither has been adopted, and proposals are not tested, so learn the current rules in this chapter.

<MultipleChoice id="MCQ-FAR-00818">

Kodiak Corp., an SEC filer for several years, had Year 1 revenue of \$80 million. On the last business day of its second fiscal quarter of Year 2, nonaffiliates held \$500 million of its common stock, and officers and directors held \$300 million. What is Kodiak's filer category for its Year 2 Form 10-K, and must that 10-K include an auditor's attestation report on internal control, respectively?

- [o] Non-accelerated filer; no
  > Revenue below \$100 million and public float below \$700 million make Kodiak a smaller reporting company under the revenue test, and therefore a non-accelerated filer. Non-accelerated filers need no auditor's attestation on internal control.
- Non-accelerated filer; yes
  > The filer category is right, but the auditor's attestation on internal control is required only of accelerated and large accelerated filers.
- Accelerated filer; yes
  > This applies only the public float test. A company that qualifies as a smaller reporting company under the revenue test is a non-accelerated filer even when its public float is \$75 million or more.
- Large accelerated filer; yes
  > This counts the shares held by officers and directors. Public float includes only common equity held by nonaffiliates, \$500 million here.

Public float is measured on the last business day of the second fiscal quarter and leaves out shares held by affiliates such as officers and directors, so Kodiak's is \$500 million. That would make it an accelerated filer, except that a company with annual revenue below \$100 million and public float below \$700 million qualifies as a smaller reporting company under the revenue test and is a non-accelerated filer. A non-accelerated filer files its 10-K within 90 days and includes management's report on internal control, but no auditor's attestation on it.

```drawing
id: FIG-FAR-01630
# Low revenue takes Kodiak out of the accelerated group
text: Questions in order. Is the public float $700 million or more? If yes: Large accelerated filer. Is annual revenue below $100 million? If yes: Non-accelerated filer. At the end: Accelerated filer. Kodiak's float is $500 million, and its revenue is $80 million.
fork
- Is the public float $700 million or more? | Yes > Large accelerated filer
- Is annual revenue below $100 million? | Yes > __Non-accelerated filer__
- (end) Accelerated filer
small Kodiak's float is $500 million, and its revenue is $80 million.
```

</MultipleChoice>

---

## Form 10-K (Annual Report) {/* #form-10-k-annual-report */}

<Picture name="signs-report" />

The **Form 10-K** is the annual report filed with the SEC. It gives a complete picture of the company for the fiscal year, including its business and risk factors, its audited financial statements, and management's report on internal control over financial reporting (ICFR). Management's ICFR report is required of all filers (a newly public company is exempt in its first 10-K). The auditor's attestation on ICFR is required only for accelerated and large accelerated filers, and emerging growth companies are exempt. The 10-K also includes a cybersecurity section describing the company's processes for managing cybersecurity risk and the roles of the board and management in overseeing it. The Sample Financial Statements chapter shows [condensed statements](../financial-statement-presentation/sample-financial-statements.md#real-companies-statements) from four companies' recent 10-Ks.

FAR focuses on three items in **Part II** of the 10-K:

| Item | Title | What It Contains |
|---|---|---|
| **Item 7** | Management's Discussion and Analysis of Financial Condition and Results of Operations (MD&A) | Management's explanation of the results of operations, liquidity, and capital resources, including known trends, uncertainties, and critical accounting estimates |
| **Item 7A** | Quantitative and Qualitative Disclosures About Market Risk | The company's exposure to market risks such as interest rates, foreign currency exchange rates, commodity prices, and equity prices, and how it manages them (smaller reporting companies may omit this item) |
| **Item 8** | Financial Statements and Supplementary Data | The audited financial statements and notes (balance sheet, income statement, statement of comprehensive income, statement of cash flows, and statement of stockholders' equity) and the independent auditor's report. Balance sheets are presented for two years and the other statements generally for three (two for smaller reporting companies) |

The SEC eliminated the former requirement for a five-year table of selected financial data in 2021.

| Filer Type              | 10-K Deadline After Fiscal Year-End |
| ----------------------- | ------------------------------ |
| Large Accelerated Filer | **60 days**                    |
| Accelerated Filer       | **75 days**                    |
| Non-Accelerated Filer   | **90 days**                    |

Larger filers have the **shortest** deadlines, on the theory that they have the most resources to prepare their filings.

<RealExample logos="apple" title="38 of the 60 days">

Apple is a large accelerated filer, and far above the line: its public float was [about \$3.6 trillion](https://www.sec.gov/Archives/edgar/data/320193/000032019326000026/R1.htm) in March 2026. So it has 60 days after its fiscal year-end to file its Form 10-K. Its fiscal 2026 ended on September 26, 2026, and it [filed on November 3](https://www.sec.gov/Archives/edgar/data/320193/000032019326000026/0000320193-26-000026-index.htm), 38 days later.

</RealExample>

<MultipleChoice id="MCQ-FAR-00819">

Cub Entertainment has been an SEC registrant for five years. It is a non-accelerated filer and qualifies as a smaller reporting company. Which of the following may Cub omit from its annual report on Form 10-K?

- Management's report on internal control
  > Management's report on internal control over financial reporting is required in every 10-K after a company's first. Only the auditor's attestation on it is limited to larger filers.
- Management's discussion and analysis
  > MD&A, Item 7, is required of every registrant. A smaller reporting company may scale it down, but it may not leave it out.
- The audited statement of cash flows
  > The statement of cash flows is part of the audited financial statements in Item 8. A smaller reporting company presents two years of it rather than three, but it must present it.
- [o] Market risk disclosures in Item 7A
  > Smaller reporting companies may omit Item 7A, Quantitative and Qualitative Disclosures About Market Risk.

Smaller reporting companies get scaled disclosures. Of the items FAR focuses on, Item 7A is the one they may leave out entirely. They still include MD&A in Item 7 and the audited financial statements in Item 8, with two years of income statements and cash flows instead of three, as well as management's report on internal control. As a non-accelerated filer, Cub does not need an auditor's attestation on that report.

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00820">

Grizzly Inc. is a large accelerated filer that does not qualify as a smaller reporting company. Its fiscal year ends December 31, Year 3. What is the deadline for its Year 3 Form 10-K, and for how many years must the 10-K present audited income statements, respectively?

- 60 days after year-end; two years
  > The deadline is right, but two years is the rule for balance sheets, and for the income statements of a smaller reporting company. Grizzly presents income statements for three years.
- [o] 60 days after year-end; three years
  > A large accelerated filer has 60 days to file its 10-K, and every statement except the balance sheet generally covers three years.
- 75 days after year-end; three years
  > 75 days is the 10-K deadline for an accelerated filer. A large accelerated filer, with public float of \$700 million or more, has the shortest deadline, 60 days.
- 90 days after year-end; three years
  > 90 days is the 10-K deadline for a non-accelerated filer. A large accelerated filer has 60 days.

A 10-K is due 60 days after year-end for a large accelerated filer, 75 days for an accelerated filer, and 90 days for a non-accelerated filer. Item 8 presents balance sheets for two years and the other statements, including income statements, generally for three; a smaller reporting company presents two years of each. Grizzly's 10-K is due 60 days after December 31, Year 3, and includes income statements for Years 1 through 3.

```drawing
id: FIG-FAR-01631
# The larger the filer, the sooner its 10-K is due
text: Columns. Large accelerated: 60 (Days after year-end). Accelerated: 75 (Days after year-end). Non- accelerated: 90 (Days after year-end).
columns h=340
- (legend) green Days after year-end
- Large // accelerated | 60
- Accelerated | 75
- Non- // accelerated | 90
```

</MultipleChoice>

---

## Form 10-Q (Quarterly Report) {/* #form-10-q-quarterly-report */}

The **Form 10-Q** is the quarterly report, filed for each of the **first three fiscal quarters**. The 10-K covers the fourth quarter, so there is no fourth-quarter 10-Q. The 10-Q keeps investors informed between annual reports. Its financial statements are **unaudited** but are **reviewed** by the independent auditor.

```drawing
id: FIG-FAR-00343
# A year has three 10-Qs, and the 10-K covers the fourth quarter
text: A timeline of a large accelerated filer's fiscal year and the months after it. The 10-Q for each of the first three quarters is due 40 days after the quarter ends. After the fourth quarter comes the 10-K for the whole year, due 60 days after year-end.
slide: far/16.1/forms/3
timeline 0..15 pad=0
- span gray 0..3 Quarter 1
- span gray 3..6 Quarter 2
- span gray 6..9 Quarter 3
- span green 9..12 Quarter 4
- 4.3 10-Q ;; For quarter 1
- 7.3 10-Q ;; For quarter 2
- 10.3 10-Q ;; For quarter 3
- 14 10-K ;; For the whole year
[phone]
timeline 0..15
- year gray 0..12 The fiscal year
- year green 12..15 The next year
- 4.3 10-Q ;; For quarter 1
- 7.3 10-Q ;; For quarter 2
- 10.3 10-Q ;; For quarter 3
- 14 10-K ;; For the whole year
```

FAR focuses on the first three items in **Part I** of the 10-Q:

| Item | Title | What It Contains |
|---|---|---|
| **Item 1** | Financial Statements | Condensed interim financial statements: balance sheet, income statement, statement of comprehensive income, statement of cash flows, and an analysis of changes in stockholders' equity, with comparative periods and notes |
| **Item 2** | Management's Discussion and Analysis of Financial Condition and Results of Operations | Interim MD&A, focused on material changes since the last annual report |
| **Item 3** | Quantitative and Qualitative Disclosures About Market Risk | Material changes in market risk since the last 10-K |

Part II of the 10-Q covers other information, such as legal proceedings and material changes to risk factors.

| Filer Type              | 10-Q Deadline After Quarter-End |
| ----------------------- | -------------------------- |
| Large Accelerated Filer | **40 days**                |
| Accelerated Filer       | **40 days**                |
| Non-Accelerated Filer   | **45 days**                |

<Picture name="thick-thin" />

The interim statements in Item 1 follow U.S. GAAP interim reporting rules, which treat each quarter as an **integral part of the year** rather than a stand-alone period. Most revenues and expenses are recognized just as they would be in the annual statements, but costs that benefit the whole year, such as annual property taxes, may be spread across the quarters, and each quarter's income tax expense applies the **estimated annual effective tax rate** to year-to-date pretax income.

For example, Grizzly Inc. pays one property tax bill of \$12,000 for the year. The bill benefits all four quarters, so each quarter may take \$3,000 of it, whenever it is paid. Grizzly's income tax for the second quarter takes three steps:

- **First quarter.** Grizzly earns \$200,000 before tax and expects a rate of 30% for the year: \$200,000 × 30% = \$60,000.
- **Year to date.** By the end of the second quarter, it has earned \$500,000 before tax, and its estimate for the year is now 28%: \$500,000 × 28% = \$140,000.
- **Second quarter.** It reports what the first quarter has not recorded yet: \$140,000 - \$60,000 = **\$80,000**.

The first quarter's \$60,000 is not restated. The new rate changes the second quarter alone.

Coming change: a FASB update to interim reporting, eligible for testing January 1, 2028, gives a complete list of the disclosures required in interim financial statements and adds a principle that interim reports disclose events since the last annual period that have a material effect on the entity.

<MultipleChoice id="MCQ-FAR-00821">

Polar Co. is an accelerated filer with a December 31 fiscal year-end. What is the deadline for filing its Form 10-Q for the quarter ended March 31, Year 2, and what involvement by its independent auditor do the quarter's financial statements require, respectively?

- [o] 40 days after quarter-end; a review
  > Accelerated and large accelerated filers have 40 days to file a 10-Q, and the interim financial statements are reviewed, not audited, by the independent auditor.
- 40 days after quarter-end; an audit
  > The deadline is right, but 10-Q financial statements are unaudited. Only the annual statements in the 10-K are audited; the quarterly statements are reviewed.
- 45 days after quarter-end; a review
  > 45 days is the 10-Q deadline for a non-accelerated filer. Polar is an accelerated filer, so it has 40 days.
- 75 days after quarter-end; a review
  > 75 days is an accelerated filer's deadline for its annual report on Form 10-K, not for a quarterly report.

Large accelerated and accelerated filers file each 10-Q within 40 days after the quarter ends, and non-accelerated filers within 45 days. The 10-Q is filed for the first three quarters only, and its condensed interim statements are reviewed by the independent auditor rather than audited.

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00822">

Polar Co. reported pretax income of \$400,000 for the first quarter of Year 2 and \$600,000 for the second quarter. At the end of the first quarter, it estimated its effective income tax rate for Year 2 at 30%. At the end of the second quarter, it revised the estimate to 25%. What amount should Polar report as income tax expense in its Form 10-Q for the second quarter of Year 2?

- [o] \$130,000
  > Year-to-date tax is \$1,000,000 × 25% = \$250,000. The first quarter already reported \$120,000 (\$400,000 × 30%), so the second quarter reports the other \$130,000.
- \$150,000
  > This applies the new 25% rate to the second quarter's income alone. The rate is applied to year-to-date income, so the second quarter also absorbs the effect of the lower rate on the first quarter's income.
- \$180,000
  > This applies the first quarter's 30% estimate. Each quarter uses the latest estimate of the annual effective rate, which was 25% at the end of the second quarter.
- \$250,000
  > This is the tax on year-to-date income. The first quarter's \$120,000 was already reported, so the second quarter reports only the difference.

Under interim reporting rules, each quarter applies the estimated annual effective tax rate to year-to-date pretax income and then subtracts the tax already reported in earlier quarters. Year-to-date tax at the end of the second quarter is (\$400,000 + \$600,000) × 25% = \$250,000. Subtracting the \$120,000 reported for the first quarter leaves \$130,000 for the second. The first quarter is not restated; the change in estimate is absorbed in the quarter in which it is made.

```drawing
id: FIG-FAR-01632
# The second quarter takes what is left of six months' tax
text: A bar. Tax on six months at 25%: $250,000: $120,000 (reported in the first quarter, at 30%) and $130,000 (left for the second quarter).
stack max=250000 Tax on six months at 25%: $250,000
- gray 120000 $120,000 ;; Reported in the // first quarter, at 30%
- green 130000 $130,000 ;; Left for the // second quarter
```

</MultipleChoice>

### Periods Presented in a 10-Q {/* #periods-presented-in-a-10-q */}

The condensed statements in Item 1 compare each period with the same period a year earlier, except the balance sheet, which is compared with the end of the preceding fiscal year, the date of the most recent audited balance sheet:

| Statement | Periods presented |
|---|---|
| Balance sheet | The end of the current quarter and the end of the preceding fiscal year |
| Income statement and statement of comprehensive income | The current quarter and the year to date, and the same periods of the preceding year |
| Statement of changes in stockholders' equity (or note analysis) | The current quarter and the year to date, and the same periods of the preceding year (under Regulation S-X) |
| Statement of cash flows | The year to date and the same period of the preceding year |

A balance sheet at the end of the same quarter of the preceding year is added only when it is needed to understand the effect of seasonal swings on the company's financial condition.

Polar Co.'s 10-Q for the quarter ended September 30, Year 2, therefore includes balance sheets at September 30, Year 2, and December 31, Year 1; income statements and statements of changes in stockholders' equity (or note analyses) for the three and nine months ended September 30, Year 2 and Year 1; and statements of cash flows for the nine months ended September 30, Year 2 and Year 1. In the first-quarter 10-Q, the quarter and the year to date are the same period.

```drawing
id: FIG-FAR-00344
# The periods in Polar's third-quarter 10-Q
text: A timeline of Year 1 and Year 2. The income statements cover the third quarter and the nine months to September 30 of each year, and the cash flow statements cover the nine months. The balance sheets are at December 31, Year 1, and September 30, Year 2.
slide: far/16.1/quarterly/4
timeline 0..24 pad=0
- year gray 0..12 Year 1
- year gray 12..24 Year 2
- span row=1 gray 0..9 Nine months
- span row=2 green 6..9 Quarter
- span row=1 gray 12..21 Nine months
- span row=2 green 18..21 Quarter
- 11.95 December 31, Year 1 ;; Balance sheet
- 21 September 30, Year 2 ;; Balance sheet
small The income statements cover the quarters and the nine months, and the cash flow statements the nine months alone
```

<MultipleChoice id="MCQ-FAR-00823">

Grizzly Inc. is an accelerated filer with a December 31 fiscal year-end, and its business is not seasonal. Which balance sheets must Item 1 of its Form 10-Q for the quarter ended June 30, Year 3, present?

- At June 30, Year 3, and March 31, Year 3
  > The comparative balance sheet is at the end of the preceding fiscal year, not the preceding quarter.
- At June 30, Year 3, and June 30, Year 2
  > The same quarter of the preceding year is the comparison for the income statement. The balance sheet is compared with the preceding fiscal year-end.
- At June 30, Year 3, and both June 30 and December 31, Year 2
  > A balance sheet at the end of the same quarter a year earlier is needed only to show the effect of seasonal swings. Grizzly's business is not seasonal.
- [o] At June 30, Year 3, and December 31, Year 2
  > A 10-Q presents the balance sheet at the end of the current quarter and at the end of the preceding fiscal year.

Item 1 of Form 10-Q presents an interim balance sheet at the end of the most recent quarter and a balance sheet at the end of the preceding fiscal year, the latest audited one. Grizzly's income statements cover the three and six months ended June 30, Year 3, and the same periods of Year 2, and its statements of cash flows cover the six months ended June 30 of each year.

</MultipleChoice>

### Inventory in Interim Periods {/* #inventory-in-interim-periods */}

<Picture name="beans" />

Interim reporting rules include two inventory rules that keep a quarter from showing a loss or a profit that the year as a whole will not have.

**Declines in value.** A drop in inventory's value below cost (net realizable value, or market for inventory measured by LIFO or the retail method) is recognized as a loss in the quarter it occurs, not spread over the rest of the year. If the value of the same inventory recovers in a later quarter of the same fiscal year, the recovery is a gain in that quarter, but only up to the losses recognized earlier in the year, so the inventory never goes back above cost. A decline that is temporary, one reasonably expected to reverse before year-end, need not be recognized at all.

**Temporary LIFO liquidations.** A LIFO company that sells part of a base layer during a quarter and expects to replace it by year-end does not charge cost of goods sold with the old, low layer cost. It charges the expected replacement cost and records the difference as a liability until the inventory is replaced, because the liquidation will not exist at year-end.

Kodiak Corp. writes inventory down \$40,000 at March 31 for a decline it does not expect to reverse. By June 30, the inventory's value has risen \$55,000. The first quarter reports a \$40,000 loss and the second quarter a \$40,000 gain, which restores the inventory to cost; the other \$15,000 of increase is not recognized.

Grizzly Inc. uses LIFO. In the second quarter, it sells 1,000 sacks of coffee beans from a base layer that cost \$100 a sack, and it expects to replace them by December for \$160 a sack. Cost of goods sold takes the replacement cost, 1,000 × \$160 = \$160,000. Inventory goes down by the old cost, 1,000 × \$100 = \$100,000, and the \$60,000 difference is a liability:

```journal
Dr. Cost of Goods Sold[x] 160,000
Cr. Inventory[a] 100,000
Cr. Liability to Replace LIFO Inventory[l] 60,000
```

When Grizzly buys the new sacks for \$160,000, it puts the old layer back at its old cost and clears the liability:

```journal
Dr. Inventory[a] 100,000
Dr. Liability to Replace LIFO Inventory[l] 60,000
Cr. Cash[a] 160,000
```

Without this rule, the second quarter would match old, low costs with today's prices and show a profit that the year as a whole will not have.

<MultipleChoice id="MCQ-FAR-00824">

At March 31, Year 2, the net realizable value of one line of Bear Co.'s inventory was \$60,000 below cost, and Bear did not expect the decline to reverse by its December 31 year-end. By June 30, Year 2, the value of the inventory, all still on hand, had risen \$75,000, to \$15,000 above cost. What loss should Bear report in the first quarter and what gain in the second quarter, respectively?

- \$0; \$0
  > This defers the decline to year-end. Only a decline expected to reverse within the fiscal year may go unrecognized, and Bear did not expect this one to reverse.
- \$60,000; \$0
  > This applies the annual rule that a write-down is not reversed. Within a fiscal year, a recovery of an interim write-down on the same inventory is recognized as a gain.
- [o] \$60,000; \$60,000
  > The first quarter recognizes the decline, which Bear does not expect to reverse. The second quarter recognizes the recovery, but only up to the \$60,000 loss recognized earlier in the year.
- \$60,000; \$75,000
  > This recognizes the whole recovery. A recovery gain cannot exceed the losses recognized earlier in the year, so the inventory is not written up above cost.

Under interim reporting rules, an inventory loss from a decline in value is recognized in the interim period in which it occurs unless the decline is temporary. A recovery in a later interim period of the same year is a gain, limited to the losses recognized earlier: \$60,000. The inventory returns to its original cost, and the \$15,000 by which its value now exceeds cost is not recognized.

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00825">

Panda Industries uses the LIFO method and reports quarterly on Form 10-Q. During the first quarter of Year 2, it sold 10,000 units from a LIFO base layer that cost \$20 per unit. The units' current cost at March 31 was \$30 per unit, and Panda expects to replace them before December 31, Year 2, at \$32 per unit. What amount should Panda include in its first-quarter cost of goods sold for these 10,000 units?

- \$120,000
  > This is the difference between the expected replacement cost and the base layer cost, which Panda records as a liability. Cost of goods sold carries the full expected replacement cost.
- \$200,000
  > This charges the old base layer cost, as the annual statements would for a permanent liquidation. A liquidation Panda expects to reverse by year-end does not reach cost of goods sold at the low layer cost.
- \$300,000
  > This uses the current cost at March 31. The interim rule uses the expected cost of replacing the units, \$32 per unit.
- [o] \$320,000
  > Cost of goods sold includes the expected replacement cost, 10,000 × \$32, because the base layer is expected to be restored by year-end.

When a LIFO base layer is liquidated at an interim date and is expected to be replaced by year-end, interim cost of goods sold includes the expected replacement cost, not the layer's old cost: 10,000 × \$32 = \$320,000. Panda credits inventory for \$200,000 and a liability for the \$120,000 difference, which it clears when it replaces the units.

```drawing
id: FIG-FAR-01633
# The old layer's cost covers only part of the charge
text: A bar. Cost of goods sold: $320,000: $200,000 (comes out of inventory: the old layer, at $20) and $120,000 (a liability, until the units are replaced).
stack max=320000 Cost of goods sold: $320,000
- gray 200000 $200,000 ;; Comes out of inventory: the old layer, at $20
- green 120000 $120,000 ;; A liability, until the // units are replaced
```

</MultipleChoice>

---

## Form 8-K (Current Report) {/* #form-8-k-current-report */}

<Picture name="fires-auditor" />

The **Form 8-K** reports **material events** that occur between periodic filings, so investors do not have to wait for the next 10-Q or 10-K. It must generally be filed within **4 business days** of the triggering event. Common triggering events include:

- Entry into or termination of a material agreement
- Bankruptcy or receivership
- Completion of a significant acquisition or disposition of assets
- A **material cybersecurity incident** (Item 1.05), generally reported within four business days after the company determines the incident is material
- Changes in the company's certifying accountant
- A conclusion that previously issued financial statements should no longer be relied on
- Changes in control of the registrant
- Departure or appointment of directors or principal officers
- Unregistered sales of equity securities

Because the 8-K is event-driven, it does not contain a regular set of financial statements. The main exception is a significant business acquisition, which requires the acquired business's financial statements and pro forma financial information (these may be filed later by amendment).

<RealExample logos="berkshire-hathaway" title="A Form 8-K on the fourth business day">

<Picture name="board" />

Berkshire Hathaway used the whole window in 2025. On Sunday, May 4, its board voted for a new chief executive, effective January 1, 2026. That is an event under Item 5.02, and Berkshire filed its [Form 8-K](https://www.sec.gov/Archives/edgar/data/1067983/000119312525115695/d28310d8k.htm) on Thursday, May 8. When an event falls on a weekend, the count starts on the next business day, so by our count that was the fourth day.

```drawing
id: FIG-FAR-00345
# Berkshire's four business days
text: A timeline of five days in May 2025. The board votes on Sunday, May 4, which is not a business day. Monday is day 1, Tuesday is day 2, Wednesday is day 3, and Thursday, May 8, is day 4, when the 8-K is filed.
slide: far/16.1/hook/2
timeline 0..4 pad=170
- 0 Sunday ;; The board votes
- 1 Monday ;; Day 1
- 2 Tuesday ;; Day 2
- 3 Wednesday ;; Day 3
- 4 Thursday ;; __Day 4:__ // 8-K filed
```

</RealExample>

<MultipleChoice id="MCQ-FAR-00826">

On April 20, Year 2, Polar Co.'s information technology staff discovered a ransomware attack on its systems. Polar's management investigated without unreasonable delay and concluded on May 6, Year 2, that the incident was material. Polar's fiscal quarter ends June 30. When must Polar report the incident on Form 8-K?

- Within four business days after April 20
  > Discovery does not start the clock. Polar must first assess materiality, and the 8-K is due four business days after it concludes that the incident is material.
- In the 10-Q for the quarter ending June 30
  > A material cybersecurity incident is reported currently on Form 8-K. It does not wait for the next periodic report.
- [o] Within four business days after May 6
  > The four business days run from the date the company determines that the incident is material, a determination it must make without unreasonable delay after discovery.
- In the cybersecurity item of its next 10-K
  > The 10-K's cybersecurity item describes the company's risk management processes and governance. A material incident is reported on Form 8-K once it is found to be material.

Item 1.05 of Form 8-K requires a company to disclose a material cybersecurity incident within four business days after it determines that the incident is material, and it must make that determination without unreasonable delay after discovering the incident. Polar concluded on May 6, Year 2, so its 8-K is due four business days later.

```drawing
id: FIG-FAR-01634
# The clock starts at the conclusion, not the discovery
text: A timeline. April 20: Attack discovered. May 6: Found to be material. 8-K due. A period: Investigate without delay. A period: Four business days.
timeline 0..22 pad=120
- 0 w=340 April 20 ;; Attack discovered
- 16 w=340 May 6 ;; Found to be material
- 22 w=240 8-K due
- span gray 0..16 Investigate without delay
- span green 16..22 Four business days
```

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00827">

Kodiak Corp. is an SEC registrant. Which of the following events requires Kodiak to file a Form 8-K?

- Its auditor's review of its third-quarter financial statements
  > The review is part of the routine quarterly reporting cycle, and its results go in the 10-Q. A Form 8-K reports events between periodic filings.
- A 5% decline in the market price of its common stock
  > A change in the market price of the company's stock is not a corporate event reported on Form 8-K. The 8-K covers events such as acquisitions, material agreements, and changes in management or auditors.
- The hiring of a new regional sales manager
  > Departures and appointments of directors and principal officers require an 8-K, but a regional sales manager is not a principal officer.
- [o] The dismissal of its independent auditor
  > A change in the company's certifying accountant is a triggering event, so Kodiak must file an 8-K, generally within four business days.

Form 8-K reports material events between periodic filings, generally within four business days, and a change in the certifying accountant is one of the listed triggering events. Routine quarterly work belongs in the 10-Q, market price movements are not company events, and only changes in directors and principal officers, not other employees, trigger an 8-K.

</MultipleChoice>

---

## Earnings Per Share (EPS) {/* #earnings-per-share-eps */}

Under U.S. GAAP (**ASC 260**), public entities report EPS on the **face of the income statement**, for both **income from continuing operations** and **net income**.

| Structure   | Description                                                                              | EPS Reported                      |
| ----------- | ---------------------------------------------------------------------------------------- | --------------------------------- |
| **Simple**  | No potentially dilutive securities (for example, only common and nonconvertible preferred stock) | **Basic EPS** only                |
| **Complex** | Has potentially dilutive securities (options, warrants, convertibles, contingent shares) | **Basic EPS** and **Diluted EPS** |

With a complex capital structure, basic and diluted EPS are presented with **equal prominence**. Basic EPS measures performance using the shares actually outstanding. Diluted EPS shows what EPS would have been if every dilutive security had become common stock.

<MultipleChoice id="MCQ-FAR-00828">

Panda Industries is a public company. Its capital structure consists of common stock, nonconvertible preferred stock, and stock options whose exercise price is below the average market price of its common stock. In Year 2, Panda reported a gain from discontinued operations. Which per-share amounts must Panda present on the face of its Year 2 income statement?

- [o] Basic and diluted EPS, for continuing operations and net income
  > The options make Panda's capital structure complex, so it presents basic and diluted EPS with equal prominence, for both income from continuing operations and net income.
- Basic EPS only, for income from continuing operations and net income
  > Basic EPS alone is for a simple capital structure. Panda's options are potentially dilutive securities, which make its structure complex.
- Basic and diluted EPS, for net income only
  > Public entities report EPS on the face of the income statement for income from continuing operations as well as net income. The per-share amount for discontinued operations may go on the face or in the notes.
- Diluted EPS only, for income from continuing operations and net income
  > Diluted EPS does not replace basic EPS. With a complex capital structure, the two are presented with equal prominence.

A public entity reports EPS on the face of the income statement for income from continuing operations and for net income. Nonconvertible preferred stock does not make a capital structure complex, but stock options do, because they are potentially dilutive. So Panda presents both basic and diluted EPS, with equal prominence, on both lines. The per-share amount for the discontinued operation may be shown on the face of the income statement or in the notes.

```drawing
id: FIG-FAR-01635
# Two lines must show both figures on the statement itself
text: A table. Continuing operations, Basic: On the face; Diluted: On the face. Discontinued operation, Basic: Face or notes; Diluted: Face or notes. Net income, Basic: On the face; Diluted: On the face.
table Per share | Basic | Diluted
- Continuing operations | On the face | On the face
- Discontinued operation | Face or notes | Face or notes
- Net income | On the face | On the face
```

</MultipleChoice>

## Basic EPS {/* #basic-eps */}

$$
\text{Basic EPS} = \frac{\text{Income Available to Common Shareholders}}{\text{Weighted Average Common Shares Outstanding}}
$$

### Numerator: Income Available to Common Shareholders {/* #numerator-income-available-to-common-shareholders */}

Start with **net income** and subtract the dividends that belong to preferred shareholders for the period:

| Preferred Stock Type | Adjustment |
|---|---|
| **Cumulative preferred** | Subtract the **current year's dividend** whether or not it was declared (prior-year dividends in arrears are not subtracted again) |
| **Noncumulative preferred** | Subtract dividends **only if declared** |

The cumulative rule is the most commonly tested nuance. A cumulative preferred dividend that the board skipped is still owed to preferred shareholders before common shareholders get anything, so it reduces income available to common shareholders this year. Dividends paid in additional preferred shares (paid-in-kind, or PIK, dividends) are subtracted the same way; under updated FASB guidance effective in 2027, they are measured at the stated PIK rate times the liquidation preference.

<MultipleChoice id="MCQ-FAR-00829">

Panda Industries reported net income of \$500,000 for Year 2 and had 100,000 weighted average common shares outstanding. It also had two issues of nonconvertible preferred stock outstanding all year:

| Preferred stock | Annual dividend |
|---|---:|
| 6% cumulative, \$100 par, 10,000 shares | \$60,000 |
| 8% noncumulative, \$100 par, 5,000 shares | 40,000 |

The board declared no preferred dividends in Year 1 or Year 2, so the cumulative preferred stock had \$120,000 of dividends in arrears at December 31, Year 2. What amount should Panda report as basic EPS for Year 2?

- \$3.80
  > This subtracts all \$120,000 in arrears. The Year 1 dividend reduced Year 1 income available to common shareholders, so only the current year's \$60,000 is subtracted in Year 2.
- \$4.00
  > This also subtracts the \$40,000 noncumulative dividend. A noncumulative dividend is subtracted only if it is declared, and none was.
- [o] \$4.40
  > Income available to common shareholders is \$500,000 less the current year's \$60,000 cumulative dividend, declared or not: \$440,000 ÷ 100,000 = \$4.40.
- \$5.00
  > This subtracts no preferred dividends because none was declared. The current year's cumulative dividend is subtracted whether or not it is declared.

Basic EPS subtracts the dividends that belong to preferred shareholders for the period. For cumulative preferred stock, that is the current year's dividend whether or not it was declared (\$60,000); for noncumulative preferred stock, only dividends declared (none). (\$500,000 - \$60,000) ÷ 100,000 = \$4.40. The Year 1 dividend in arrears was already subtracted in computing Year 1 EPS and is not subtracted again.

```drawing
id: FIG-FAR-01636
# Only the noncumulative stock needs a declaration
text: Questions in order. Is the preferred stock cumulative? If yes: Subtract this year's $60,000. Did the board declare a dividend for it? If yes: Subtract what it declared. At the end: Subtract nothing: 8% stock.
fork
- Is the preferred stock cumulative? | Yes > Subtract this year's $60,000
- Did the board declare a dividend for it? | Yes > Subtract what it declared
- (end) Subtract nothing: 8% stock
```

</MultipleChoice>

#### Net Losses and Discontinued Operations {/* #net-losses-and-discontinued-operations */}

<Picture name="slice-first" />

The preferred dividend adjustment applies whatever the bottom line. When a company has a loss, the preferred dividend for the period is added to it, so the loss per share grows: the preferred shareholders' claim comes ahead of the common shareholders, who bear both the loss and the dividend. When the income statement reports discontinued operations, the dividend is subtracted from income from continuing operations as well as from net income. The per-share amount for discontinued operations is simply that line divided by the shares, with no dividend adjustment.

Grizzly Inc. reports a loss from continuing operations of \$300,000 and a gain from discontinued operations of \$500,000, so net income is \$200,000. It has 100,000 weighted average common shares and a \$40,000 cumulative preferred dividend for the year, declared or not:

| Line | Numerator | Basic per share |
|---|---:|---:|
| Loss from continuing operations | (\$340,000) | (\$3.40) |
| Discontinued operations | 500,000 | 5.00 |
| Net income | \$160,000 | \$1.60 |

The per-share amounts add across, (\$3.40) + \$5.00 = \$1.60, because the dividend reduces both the continuing operations line and net income.

<MultipleChoice id="MCQ-FAR-00830">

Panda Industries reported a loss from continuing operations of \$150,000 for Year 2 and a gain from discontinued operations, net of tax, of \$250,000, for net income of \$100,000. It had 50,000 weighted average common shares outstanding and 6%, \$100 par cumulative preferred stock with an annual dividend of \$30,000. The board declared no dividends in Year 2. What amount should Panda report as basic loss per share from continuing operations for Year 2?

- [o] (\$3.60)
  > The current year's cumulative preferred dividend is added to the loss: (\$150,000 + \$30,000) ÷ 50,000 = (\$3.60).
- (\$3.00)
  > This leaves out the preferred dividend because it was not declared. The current year's dividend on cumulative preferred stock is deducted whether or not it is declared.
- (\$2.40)
  > This subtracts the dividend from the loss, making the loss smaller. The dividend belongs to the preferred shareholders, so it makes the common shareholders' loss larger.
- \$1.40
  > This is basic EPS for net income, (\$100,000 - \$30,000) ÷ 50,000. The question asks for the continuing operations line, which is a loss.

Preferred dividends are deducted from income from continuing operations and from net income, and a loss is increased by them. The loss from continuing operations attributable to common shareholders is \$150,000 + \$30,000 = \$180,000, or (\$3.60) per share. Panda also reports \$5.00 per share for discontinued operations and \$1.40 for net income.

</MultipleChoice>

### Denominator: Weighted Average Shares Outstanding {/* #denominator-weighted-average-shares-outstanding */}

Shares are weighted by the **fraction of the year** they were outstanding. Bear Co. has the following common stock activity during the year:

| Date | Event | Shares |
|---|---|--:|
| Jan 1 | Beginning balance | 100,000 |
| Apr 1 | Issued new shares | +20,000 |
| Oct 1 | Repurchased treasury shares | (10,000) |

The weighted average common shares outstanding (WACSO) are:

$$
\text{WACSO} = (100{,}000 \times \tfrac{12}{12}) + (20{,}000 \times \tfrac{9}{12}) + (-10{,}000 \times \tfrac{3}{12})
$$

$$
= 100{,}000 + 15{,}000 - 2{,}500 = 112{,}500
$$

```drawing
id: FIG-FAR-00346
# Each share counts for the months it was there
text: Three bars over the months of a year. The first 100,000 shares are there for all 12 months and count as 100,000. The 20,000 issued on April 1 are there for 9 months and count as 15,000. The 10,000 bought back on October 1 are gone for 3 months, which takes off 2,500. The weighted average is 112,500.
slide: far/16.2/bottom/3
svg h=590 w=1680
<path class="gr" d="M0 66H1080M0 54V78M270 54V78M810 54V78M1080 54V78" /><text class="ax" x="0" y="37">January 1</text><text class="ax" x="270" y="37">April 1</text><text class="ax" x="810" y="37">October 1</text><text class="ax" x="1300" y="37" text-anchor="middle">Months</text><text class="ax" x="1680" y="37" text-anchor="end">Counts as</text>
<text x="0" y="130">100,000 at the start</text><bar x="0" y="150" width="1080" height="52" class="gray" /><text x="1300" y="192" text-anchor="middle">12 of 12</text><text x="1680" y="192" text-anchor="end">100,000</text>
<text x="270" y="272">20,000 issued</text><bar x="270" y="292" width="810" height="52" class="green" /><text x="1300" y="334" text-anchor="middle">9 of 12</text><text x="1680" y="334" text-anchor="end">15,000</text>
<text x="1080" y="414" text-anchor="end">10,000 bought back</text><bar x="810" y="434" width="270" height="52" class="hatch" /><text x="1300" y="476" text-anchor="middle">3 of 12</text><text x="1680" y="476" text-anchor="end">(2,500)</text>
<path class="gr" d="M1200 516H1680" /><text x="1080" y="572" text-anchor="end" font-weight="500">Weighted average</text><text x="1680" y="572" text-anchor="end" font-weight="500">112,500</text>
[phone]
svg h=520 w=760
<text x="0" y="34">100,000 for 12 months</text><text x="760" y="34" text-anchor="end">100,000</text><bar x="0" y="54" width="760" height="52" class="gray" />
<text x="0" y="174">20,000 for 9 months</text><text x="760" y="174" text-anchor="end">15,000</text><bar x="190" y="194" width="570" height="52" class="green" />
<text x="0" y="314">10,000 gone for 3 months</text><text x="760" y="314" text-anchor="end">(2,500)</text><bar x="570" y="334" width="190" height="52" class="hatch" />
<path class="gr" d="M0 424H760" /><text x="0" y="482" font-weight="500">Weighted average</text><text x="760" y="482" text-anchor="end" font-weight="500">112,500</text>
```

If Bear Co. reported net income of \$450,000 and had \$50,000 of cumulative preferred dividends:

$$
\text{Basic EPS} = \frac{\$450{,}000 - \$50{,}000}{112{,}500} = \frac{\$400{,}000}{112{,}500} = \$3.56
$$

### Stock Dividends and Stock Splits {/* #stock-dividends-and-stock-splits */}

<Picture name="four-eight" />

A stock dividend or split changes the number of shares without bringing in any resources, so it is treated as if it had occurred at the **beginning of the earliest period presented**. The shares are **retroactively adjusted** for all periods presented, and the new shares are **not** weighted by their issue date. The same treatment applies to a split or stock dividend that occurs **after year-end but before the statements are issued**. If Bear Co. declared a 2-for-1 stock split on July 1, the weighted average computation would use post-split share counts for the **entire year**, and prior-year EPS would be restated.

<RealExample logos="nvidia" title="EPS restated for a 10-for-1 split">

NVIDIA split its stock ten for one in June 2024, after it had filed its [10-K for fiscal 2024](https://www.sec.gov/Archives/edgar/data/1045810/000104581024000029/R3.htm), which reported basic EPS of \$12.05. Its [10-K for fiscal 2026](https://www.sec.gov/Archives/edgar/data/1045810/000104581026000021/R3.htm) shows \$1.21 for that same year. Net income for the year did not change, about \$29.8 billion in both. Only the shares were restated, from about 2.47 billion to about 24.7 billion.

</RealExample>

<MultipleChoice id="MCQ-FAR-00831">

Grizzly Inc. had 90,000 shares of common stock outstanding on January 1, Year 1. During Year 1, it issued 30,000 shares for cash on April 1, distributed a 10% stock dividend on July 1, and bought 12,000 shares of its own stock as treasury stock on October 1. What weighted average number of common shares should Grizzly use to compute basic EPS for Year 1?

- 115,500
  > This weights the 12,000 dividend shares from July 1. A stock dividend brings in no resources, so it is applied retroactively to the shares outstanding before it, as if it had occurred on January 1.
- 120,000
  > This is the number of shares outstanding at year-end (132,000 - 12,000). Basic EPS uses a weighted average, so the April shares count for nine months and the treasury shares are removed only for the last three.
- [o] 120,750
  > The 90,000 original shares, restated for the dividend, count as 99,000 for the full year; the 33,000 restated April shares count for nine months (24,750); and the treasury shares reduce the total by 12,000 × 3/12 (3,000).
- 123,750
  > This ignores the treasury stock purchase. Reacquired shares are no longer outstanding, so they reduce the weighted average from October 1.

Restate every share outstanding before the stock dividend by 110%, and weight each block by the months it was outstanding:

| Block | Shares after the dividend | Months | Weighted |
|---|---:|---:|---:|
| Original shares | 99,000 | 12 | 99,000 |
| Issued April 1 | 33,000 | 9 | 24,750 |
| Treasury stock, October 1 | (12,000) | 3 | (3,000) |
| **Weighted average** | | | **120,750** |

The treasury shares were bought after the dividend, so they need no restatement.

</MultipleChoice>

## Diluted EPS {/* #diluted-eps */}

Diluted EPS assumes that all **dilutive** potential common shares were converted or exercised. It shows the maximum potential dilution of earnings.

```drawing
id: FIG-FAR-00347
# Who else could own common stock?
text: Three pictures of potential common shares. Holders of options can buy shares at a set price. Holders of convertible bonds can trade them for shares. So can holders of convertible preferred stock.
slide: far/16.3/who/2
cards h=230
- ![option-shares] Holders of options ;; Can buy shares // at a set price
- ![bond-swap] Holders of // convertible bonds ;; Can trade them // for shares
- ![shares] Holders of convertible // preferred stock ;; Can trade it // for shares
```

$$
\text{Diluted EPS} = \frac{\text{Adjusted Income}}{\text{Adjusted Weighted Average Shares}}
$$

### If-Converted Method (Convertible Securities) {/* #if-converted-method-convertible-securities */}

<Picture name="bond" />

The **if-converted method** is used for **convertible bonds** and **convertible preferred stock**. It assumes conversion at the **beginning of the period** (or at the date of issuance, if later), so it removes the cost of the security from the numerator and adds the shares to the denominator. Convertible instruments that the issuer may settle in cash or shares are presumed to be settled in shares for this purpose.

For **convertible bonds**, the numerator adds back the **after-tax** interest expense that would not have been incurred. Grizzly Inc. has \$1,000,000 of 6% convertible bonds, convertible into 50,000 shares. The tax rate is 25%:

- **Numerator adjustment:** \$1,000,000 × 6% × (1 - 0.25) = +\$45,000
- **Denominator adjustment:** +50,000 shares

For **convertible preferred stock**, the numerator adds back the preferred dividends that were subtracted in basic EPS. There is **no tax adjustment**, because preferred dividends are not tax-deductible. Polar Co. has 10,000 shares of convertible preferred stock (\$5 dividend per share), each convertible into 4 common shares:

- **Numerator adjustment:** +\$50,000 (10,000 × \$5 of preferred dividends added back)
- **Denominator adjustment:** +40,000 shares (10,000 × 4)

<MultipleChoice id="MCQ-FAR-00832">

Polar Co. reported net income of \$1,200,000 for Year 1 and had 400,000 weighted average common shares outstanding. On July 1, Year 1, it issued \$2,000,000 of 6% convertible bonds at face. The bonds are convertible into a total of 80,000 shares of common stock, and none were converted during Year 1. Polar's income tax rate is 25%. What amount should Polar report as diluted EPS for Year 1?

- \$2.69
  > This adds back a full year of interest and all 80,000 shares, as if the bonds had been outstanding all year. Conversion is assumed at the beginning of the year or the issue date, whichever is later: July 1.
- [o] \$2.83
  > (\$1,200,000 + \$45,000) ÷ (400,000 + 40,000) = \$2.83, with six months of after-tax interest added back and the conversion shares weighted for six months.
- \$2.86
  > This adds back the \$60,000 of interest before tax. Without the interest deduction, Polar would have paid more tax, so only the \$45,000 after-tax amount is added back.
- \$3.00
  > This is basic EPS, which leaves the bonds out. The bonds add \$1.125 per incremental share, less than \$3.00, so they are dilutive and included.

Under the if-converted method, conversion is assumed at the beginning of the period or at the issue date, if later. Polar's bonds were outstanding for six months, so the numerator adds back six months of after-tax interest, \$2,000,000 × 6% × 6/12 × (1 - 0.25) = \$45,000, and the denominator adds 80,000 × 6/12 = 40,000 weighted shares. Diluted EPS is \$1,245,000 ÷ 440,000 = \$2.83, below basic EPS of \$3.00.

```drawing
id: FIG-FAR-01637
# The bonds cannot convert before they exist
text: A timeline. January 1. July 1: Bonds issued. December 31. A period: No effect. A period: Adds $45,000 and 40,000 shares.
timeline 0..12 pad=40
- 0 w=300 January 1
- 6 w=400 July 1 ;; Bonds issued
- 12 w=300 December 31
- span gray 0..6 No effect
- span green 6..12 Adds $45,000 and 40,000 shares
```

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00833">

Kodiak Corp. reported net income of \$800,000 for Year 1 and had 200,000 weighted average common shares outstanding. Throughout Year 1, it also had 20,000 shares of 6%, \$100 par convertible preferred stock outstanding, each convertible into 3 shares of common stock, and it declared and paid the \$120,000 preferred dividend. Kodiak's income tax rate is 25%. What amount should Kodiak report as diluted EPS for Year 1?

- \$2.62
  > This adds the 60,000 conversion shares but leaves the \$120,000 of preferred dividends subtracted. If the preferred stock had been converted, there would have been no preferred dividends, so they are added back.
- \$2.96
  > This adds back the preferred dividends net of tax, as for bond interest. Preferred dividends are not tax-deductible, so the full \$120,000 is added back.
- [o] \$3.08
  > With conversion assumed, there are no preferred dividends: \$800,000 ÷ (200,000 + 60,000) = \$3.08.
- \$3.40
  > This is basic EPS. The convertible preferred adds \$2.00 per incremental share (\$120,000 ÷ 60,000), less than \$3.40, so it is dilutive and must be included.

Basic EPS is (\$800,000 - \$120,000) ÷ 200,000 = \$3.40. Under the if-converted method, the preferred stock is assumed converted at the beginning of the year, so the \$120,000 dividend is added back with no tax adjustment, and 20,000 × 3 = 60,000 shares are added to the denominator. The incremental effect, \$120,000 ÷ 60,000 = \$2.00 per share, is below \$3.40, so the preferred is dilutive: \$800,000 ÷ 260,000 = \$3.08.

```drawing
id: FIG-FAR-01638
# Conversion adds only $2.00 for each new share
text: A table. Basic, Income: $680,000; Shares: 200,000; Per share: $3.40. Preferred, if converted, Income: 120,000; Shares: 60,000; Per share: 2.00. Diluted, Income: $800,000; Shares: 260,000; Per share: $3.08.
table | Income | Shares | Per share
- Basic | $680,000 | 200,000 | $3.40
- Preferred, if converted | 120,000 | 60,000 | __2.00__
- (total) Diluted | $800,000 | 260,000 | $3.08
[phone]
table In thousands | Income | Shares | EPS
- Basic | $680 | 200 | $3.40
- Preferred | 120 | 60 | __2.00__
- (total) Diluted | $800 | 260 | $3.08
```

</MultipleChoice>

#### Bonds Issued at a Discount or Premium {/* #bonds-issued-at-a-discount-or-premium */}

<Picture name="bond-sale" />

The numerator adds back the cost the company would have avoided if the bonds had been converted, and that cost is the **interest expense** for the period, not the cash coupon. For bonds issued at a discount, interest expense is the coupon plus the discount amortized, so the add-back is larger than the coupon; for bonds issued at a premium, it is the coupon minus the premium amortized, so the add-back is smaller. Either way, the add-back is net of tax, and the shares added are the same.

Bear Co. has \$1,000,000 of 5% convertible bonds, issued at a discount and convertible into 25,000 shares. In Year 2, Bear paid \$50,000 of interest and amortized \$6,000 of the discount, so its interest expense was \$56,000. At a 25% tax rate, diluted EPS adds back \$56,000 × (1 - 0.25) = \$42,000, not the \$37,500 that the after-tax coupon would give, and adds 25,000 shares.

<MultipleChoice id="MCQ-FAR-00834">

Polar Co. reported net income of \$900,000 for Year 2 and had 250,000 weighted average common shares outstanding. All year, it also had \$2,000,000 of 4% bonds, convertible into 50,000 common shares, on which it paid \$80,000 of interest and amortized \$8,000 of premium. Polar's income tax rate is 25%. What amount should Polar report as diluted EPS for Year 2?

- [o] \$3.18
  > Interest expense was \$72,000 (\$80,000 less \$8,000 of premium amortization), or \$54,000 after tax: (\$900,000 + \$54,000) ÷ (250,000 + 50,000) = \$3.18.
- \$3.20
  > This adds back the after-tax coupon, \$60,000. Conversion would have avoided the interest expense recognized, which the premium amortization reduces to \$72,000.
- \$3.22
  > This adds the premium amortization to the coupon, as for a discount. Amortizing a premium reduces interest expense.
- \$3.24
  > This adds back the \$72,000 of interest expense before tax. Without that deduction Polar would have paid more tax, so only \$54,000 is added back.

The if-converted method adds back the after-tax interest expense on the bonds, \$72,000 × (1 - 0.25) = \$54,000, and adds the 50,000 conversion shares. The incremental effect is \$1.08 per share, below basic EPS of \$3.60, so the bonds are dilutive: \$954,000 ÷ 300,000 = \$3.18.

```drawing
id: FIG-FAR-01639
# What the interest really costs Polar
text: A running total: Interest paid, $80,000; premium amortized, minus $8,000; tax saved, at 25%, minus $18,000; added back, $54,000.
bridge h=360 $
- (start) Interest // paid | 80000
- Premium // amortized | -8000
- Tax saved, // at 25% | -18000
- (total) Added back | 54000
[phone]
table | Amount
- Interest paid | $80,000
- Premium amortized | (8,000)
- Tax saved, at 25% | (18,000)
- (total) Added back | $54,000
```

</MultipleChoice>

### Treasury Stock Method (Options and Warrants) {/* #treasury-stock-method-options-and-warrants */}

<Picture name="buy-back" />

The **treasury stock method** is used for **stock options** and **warrants**. It assumes the options are exercised and the exercise proceeds are used to **buy back shares** at the average market price for the period:

1. Assume all options and warrants are exercised, and count the shares issued.
2. Calculate the proceeds: shares × exercise price.
3. Assume the proceeds are used to repurchase shares at the average market price.
4. **Net new shares** = shares issued minus shares repurchased.

Cub Entertainment has 10,000 stock options with an exercise price of \$20. The average market price is \$50.

$$
\text{Shares repurchased} = \frac{10{,}000 \times \$20}{\$50} = 4{,}000
$$

$$
\text{Net new shares} = 10{,}000 - 4{,}000 = 6{,}000
$$

The numerator does not change (options have no income effect), and the denominator increases by 6,000 shares. Options and warrants are dilutive **only when the exercise price is below the average market price** (in the money). If the exercise price is above the average market price, they are antidilutive and excluded.

```drawing
id: FIG-FAR-00348
# The option holders' money buys back 4,000 of the 10,000 shares
text: One bar of 10,000 shares that go out when the options are exercised. The $200,000 that comes in buys back 4,000 of them at $50 each. The other 6,000 are net new shares.
slide: far/16.3/options/2
stack max=10000 10,000 shares go out, and $200,000 comes in
- gray 4000 4,000 ;; Bought back at $50
- green 6000 6,000 ;; Net new shares
```

<RealExample logos="palantir" title="Stock options that lower diluted EPS">

Palantir's employees hold stock options and restricted stock units. In 2025, Palantir's basic EPS was \$0.69 and its diluted EPS was \$0.63, on the same net income. The treasury stock method added about 196 million shares to the roughly 2.4 billion in the basic denominator ([Form 10-K for 2025](https://www.sec.gov/Archives/edgar/data/1321655/000132165526000011/R20.htm)).

</RealExample>

<MultipleChoice id="MCQ-FAR-00835">

Cub Entertainment had the following outstanding throughout Year 1:

| Security | Number | Exercise price |
|---|---:|---:|
| Stock options | 10,000 | \$40 |
| Warrants | 5,000 | 55 |

Cub's common stock had an average market price of \$50 during Year 1 and closed the year at \$60. How many incremental shares should Cub add to the denominator of diluted EPS for Year 1?

- 1,500
  > This includes the warrants, which would reduce the total by 500 shares. Their exercise price is above the average market price, so they are antidilutive and left out.
- [o] 2,000
  > The options' \$400,000 of proceeds would buy back 8,000 shares at the \$50 average price, adding 2,000 net shares. The warrants are out of the money at the average price and are excluded.
- 3,750
  > This uses the \$60 year-end price for both securities, which also puts the warrants in the money. The treasury stock method uses the average market price for the period.
- 15,000
  > This adds every share that would be issued and assumes no buyback. The treasury stock method assumes the exercise proceeds buy back shares at the average market price.

Under the treasury stock method, options and warrants are dilutive only when their exercise price is below the average market price for the period. The options add 10,000 - (10,000 × \$40 ÷ \$50) = 10,000 - 8,000 = 2,000 shares. The warrants' \$55 exercise price is above the \$50 average, so assumed exercise would buy back more shares than it issues. They are antidilutive and excluded, and Cub discloses them among the securities left out of diluted EPS.

```drawing
id: FIG-FAR-01640
# Only a price under the average is dilutive
text: A timeline. $40: Options: included. $50: Average market price. $55: Warrants: left out. $60: Year-end price: not used. A period: Dilutive. A period: Antidilutive.
timeline 35..65
- 40 w=300 $40 ;; Options: // __included__
- 50 w=300 $50 ;; Average // market price
- 55 ^ w=300 $55 ;; Warrants: left out
- 60 w=300 $60 ;; Year-end price: // not used
- span green 35..50 Dilutive
- span gray 50..65 Antidilutive
```

</MultipleChoice>

### Potentially Dilutive Securities {/* #potentially-dilutive-securities */}

| Security | Method | Dilutive When |
|---|---|---|
| Stock options and warrants | Treasury stock | Exercise price < average market price |
| Convertible bonds | If-converted | Incremental EPS < EPS before including it |
| Convertible preferred | If-converted | Incremental EPS < EPS before including it |
| Contingently issuable shares | Include if the conditions are met | Conditions are satisfied as of period-end |

### Contingently Issuable Shares {/* #contingently-issuable-shares */}

**Contingently issuable shares** are common shares issuable for little or no cash consideration upon satisfaction of specified conditions, such as reaching an earnings target, opening a number of stores, or meeting a share-price threshold.

- **Basic EPS:** Include contingently issuable shares **only as of the date all necessary conditions have been satisfied** (so no contingency remains, or issuance depends solely on the passage of time).
- **Diluted EPS:** Include contingently issuable shares from the beginning of the period (or the date of the contingent share agreement, if later) **if the conditions are satisfied as of the reporting date, treating the reporting date as if it were the end of the contingency period**. If the condition is not satisfied as of the reporting date, exclude the shares from diluted EPS.

For example, on January 1, Year 1, Kodiak Corp. agrees to issue 10,000 common shares if cumulative net income for Years 1 and 2 combined is at least \$600,000. In Year 1, Kodiak earns \$650,000 of net income. Because a Year 2 loss could still reduce two-year cumulative net income below \$600,000, all conditions are not yet permanently satisfied, so **0 shares** enter Year 1 **basic EPS**. For Year 1 **diluted EPS**, however, Kodiak treats December 31, Year 1, as if it were the end of the contingency period; since \$650,000 already meets the \$600,000 target, **10,000 shares** are included in diluted EPS (if dilutive). Had Year 1 net income been \$500,000, **0 shares** would enter both basic and diluted EPS for Year 1.

### Antidilution {/* #antidilution */}

:::danger[Critical Rule]

A security is **antidilutive** if including it would **increase** EPS (or decrease the loss per share). Antidilutive securities are **excluded** from diluted EPS.

Compute each security's incremental EPS, rank the securities from **most dilutive to least dilutive** (lowest incremental EPS first), and add them one at a time. Stop when the next security would raise EPS.

:::

$$
\text{Incremental EPS} = \frac{\text{Increase in Numerator}}{\text{Increase in Denominator}}
$$

The test always uses **income from continuing operations** (after preferred dividends) as the benchmark, called the control number, even when the entity also reports discontinued operations. So if an entity reports a **loss from continuing operations**, every potential common share is antidilutive and diluted EPS equals basic EPS on every line, even if a gain on discontinued operations makes net income positive.

<RealExample logos="snapchat" title="200 million shares left out of a loss per share">

<Picture name="phone-photo" />

Snap, the company behind Snapchat, had a net loss of about \$460 million in 2025, and its loss per share was \$0.27, basic and diluted alike. It had more than [200 million potential shares](https://www.sec.gov/Archives/edgar/data/1564408/000156440826000013/R53.htm), mostly employees' stock units, and it left all of them out. With more shares, the loss per share would have been smaller.

</RealExample>

Sloth Security has income available to common shareholders of \$400,000 and 100,000 weighted average shares, so basic EPS is \$4.00. It has three potentially dilutive securities:

| Security | Numerator Effect | Denominator Effect | Incremental EPS |
|---|--:|--:|--:|
| Options | \$0 | +5,000 | \$0.00 |
| Convertible bonds | +\$30,000 | +10,000 | \$3.00 |
| Convertible preferred | +\$80,000 | +15,000 | \$5.33 |

Rank by incremental EPS: options (\$0.00), bonds (\$3.00), preferred (\$5.33).

1. **Add options:** EPS = \$400,000 / 105,000 = \$3.81 (dilutive)
2. **Add bonds:** EPS = \$430,000 / 115,000 = \$3.74 (dilutive)
3. **Add preferred:** EPS = \$510,000 / 130,000 = \$3.92 (antidilutive, because EPS rises from \$3.74)

**Diluted EPS = \$3.74**. The convertible preferred is excluded.

```drawing
id: FIG-FAR-00349
# Stop at the lowest EPS
text: A line chart of Sloth's EPS at each step. Basic EPS is $4.00. With the options it is $3.81, and with the bonds $3.74. With the preferred stock it would go back up to $3.92, so diluted EPS stops at $3.74.
slide: far/16.3/order/2
svg h=500 w=1680
<path d="M170 70L617 260L1063 330" style="fill:none;stroke:var(--text);stroke-width:6;stroke-linecap:round;stroke-linejoin:round" /><path d="M1063 330L1510 150" style="fill:none;stroke:var(--quiet);stroke-width:6;stroke-linecap:round;stroke-linejoin:round;stroke-dasharray:4 16" />
<circle cx="170" cy="70" r="13" style="fill:var(--text)" /><text x="170" y="38" text-anchor="middle" font-weight="500">$4.00</text><text class="ax" x="170" y="484" text-anchor="middle">Basic</text>
<circle cx="617" cy="260" r="13" style="fill:var(--text)" /><text x="665" y="228" text-anchor="middle" font-weight="500">$3.81</text><text class="ax" x="617" y="484" text-anchor="middle">Add the options</text>
<circle cx="1063" cy="330" r="13" style="fill:var(--green)" /><text x="1063" y="392" text-anchor="middle" font-weight="500">$3.74: diluted EPS</text><text class="ax" x="1063" y="484" text-anchor="middle">Add the bonds</text>
<circle cx="1510" cy="150" r="13" style="fill:var(--quiet)" /><text x="1510" y="118" text-anchor="middle" font-weight="500">$3.92: left out</text><text class="ax" x="1510" y="484" text-anchor="middle">Add the preferred</text>
[phone]
svg h=470 w=760
<path d="M70 70L275 231L470 291" style="fill:none;stroke:var(--text);stroke-width:6;stroke-linecap:round;stroke-linejoin:round" /><path d="M470 291L680 138" style="fill:none;stroke:var(--quiet);stroke-width:6;stroke-linecap:round;stroke-linejoin:round;stroke-dasharray:4 16" />
<circle cx="70" cy="70" r="13" style="fill:var(--text)" /><text x="70" y="38" text-anchor="middle" font-weight="500">$4.00</text><text class="ax" x="70" y="454" text-anchor="middle">Basic</text>
<circle cx="275" cy="231" r="13" style="fill:var(--text)" /><text x="330" y="199" text-anchor="middle" font-weight="500">$3.81</text><text class="ax" x="275" y="454" text-anchor="middle">Options</text>
<circle cx="470" cy="291" r="13" style="fill:var(--green)" /><text x="470" y="353" text-anchor="middle" font-weight="500">$3.74</text><text class="ax" x="470" y="454" text-anchor="middle">Bonds</text>
<circle cx="680" cy="138" r="13" style="fill:var(--quiet)" /><text x="680" y="106" text-anchor="middle" font-weight="500">$3.92</text><text class="ax" x="680" y="454" text-anchor="middle">Preferred</text>
```

#### Sequencing Example: Below Basic EPS, Yet Antidilutive {/* #sequencing-example-below-basic-eps-yet-antidilutive */}

Never test a security only against basic EPS. A security whose incremental EPS is **below basic EPS** can still be **antidilutive** once more-dilutive securities have pulled the running diluted EPS lower.

Suppose Bear Co. reports net income of \$680,000, pays \$180,000 of dividends on convertible preferred stock, and has 100,000 weighted average common shares outstanding. Income available to common shareholders is \$500,000, so **basic EPS is \$5.00** (\$500,000 ÷ 100,000). All year, Bear Co. also has three potentially dilutive securities, each with an incremental EPS below \$5.00:

| Rank | Security | Numerator Effect | Denominator Effect | Incremental EPS |
|---|---|--:|--:|--:|
| 1 | Stock options (treasury stock method) | \$0 | +20,000 | \$0.00 |
| 2 | 8% convertible bonds (\$1,000,000 face, 25% tax rate) | +\$60,000 | +30,000 | \$2.00 |
| 3 | Convertible preferred stock | +\$180,000 | +40,000 | \$4.50 |

Add them one at a time in rank order:

1. **Start (Basic EPS):** \$500,000 ÷ 100,000 = **\$5.00**
2. **Add options (\$0.00 < \$5.00):** \$500,000 ÷ 120,000 = **\$4.17** (dilutive)
3. **Add convertible bonds (\$2.00 < \$4.17):** (\$500,000 + \$60,000) ÷ (120,000 + 30,000) = \$560,000 ÷ 150,000 = **\$3.73** (dilutive)
4. **Test convertible preferred (\$4.50 > \$3.73):** Even though \$4.50 is below basic EPS of \$5.00, it exceeds the running diluted EPS of \$3.73. Including it would raise EPS to (\$560,000 + \$180,000) ÷ (150,000 + 40,000) = \$740,000 ÷ 190,000 = **\$3.89**, so it is **antidilutive** and excluded.

**Diluted EPS = \$3.73**. Ranking from lowest to highest incremental EPS and comparing each security to the **running diluted EPS** prevents mistakenly including the preferred stock.

### Securities Converted or Exercised During the Year {/* #securities-converted-or-exercised-during-the-year */}

When a convertible security is actually converted, or an option actually exercised, during the year, the new shares are part of basic EPS from the date they are issued. Diluted EPS still treats the security as if conversion or exercise had happened at the start of the year (or at issuance, if later), so it covers the part of the year before the actual event:

- **Conversions.** Diluted EPS adds the conversion shares, weighted for the period before conversion, and adds back the after-tax interest (or the preferred dividends) recognized in that period. Together with the shares already in basic EPS, the conversion shares count for the whole year.
- **Exercises.** Diluted EPS adds the treasury stock method's incremental shares, weighted for the period before exercise and computed with the average market price for that period.

As always, a security is included only if it is dilutive.

<Picture name="shareholders" />

On October 1, Year 2, holders converted all of Grizzly Inc.'s \$1,000,000 of 6% bonds, issued at face, into 40,000 shares. Grizzly's tax rate is 25%. Basic EPS weights the new shares for three months, 10,000 weighted shares, and Grizzly's net income already reflects nine months of interest expense, \$45,000. Diluted EPS adds 40,000 × 9/12 = 30,000 shares and \$45,000 × (1 - 0.25) = \$33,750 to the numerator, so the conversion shares count as 40,000 for the full year.

```drawing
id: FIG-FAR-00350
# The conversion shares count for the full year, in two parts
text: Two bars over the months of Year 2 for the 40,000 conversion shares. From October 1, for 3 months, they are real shares, and basic EPS counts 10,000. For the 9 months before that, they are still bonds, and diluted EPS adds 30,000. Together that is 40,000.
slide: far/16.3/year/2
svg h=450 w=1680
<path class="gr" d="M0 66H1080M0 54V78M810 54V78M1080 54V78" /><text class="ax" x="0" y="37">January 1</text><text class="ax" x="810" y="37">October 1</text><text class="ax" x="1300" y="37" text-anchor="middle">Months</text><text class="ax" x="1680" y="37" text-anchor="end">Counts as</text>
<text x="0" y="130">Still bonds: diluted EPS adds them</text><bar x="0" y="150" width="810" height="52" class="green" /><text x="1300" y="192" text-anchor="middle">9 of 12</text><text x="1680" y="192" text-anchor="end">30,000</text>
<text x="1080" y="272" text-anchor="end">Real shares: in basic EPS already</text><bar x="810" y="292" width="270" height="52" class="gray" /><text x="1300" y="334" text-anchor="middle">3 of 12</text><text x="1680" y="334" text-anchor="end">10,000</text>
<path class="gr" d="M1200 374H1680" /><text x="1080" y="430" text-anchor="end" font-weight="500">In diluted EPS</text><text x="1680" y="430" text-anchor="end" font-weight="500">40,000</text>
[phone]
svg h=470 w=760
<text x="0" y="34">Bonds for 9 months</text><text x="760" y="34" text-anchor="end">30,000</text><text class="ax" x="0" y="84">Diluted EPS adds them</text><bar x="0" y="104" width="570" height="52" class="green" />
<text x="0" y="224">Real shares for 3 months</text><text x="760" y="224" text-anchor="end">10,000</text><text class="ax" x="0" y="274">In basic EPS already</text><bar x="570" y="294" width="190" height="52" class="gray" />
<path class="gr" d="M0 384H760" /><text x="0" y="442" font-weight="500">In diluted EPS</text><text x="760" y="442" text-anchor="end" font-weight="500">40,000</text>
```

Options work the same way, with one more thing to watch: the average price. On April 1, Year 2, Polar Inc.'s employees exercised all of their 80,000 options, at \$25 a share. Polar's stock averaged \$40 from January through March and \$50 for the year as a whole.

- **Basic EPS** counts the real shares from April 1: 80,000 × 9/12 = **60,000 shares**.
- **Diluted EPS** also adds the three months when they were still options, at the average price of those three months. The \$2,000,000 that the employees pay (80,000 × \$25) would buy back \$2,000,000 ÷ \$40 = 50,000 shares, so 30,000 are new. Weighted for three months, that is 30,000 × 3/12 = **7,500 shares**.

Together, the options bring 67,500 shares to the denominator of diluted EPS. Using the \$50 average for the whole year would be a mistake, because after March there were no options left.

<MultipleChoice id="MCQ-FAR-00836">

Kodiak Corp. had 300,000 common shares outstanding on January 1, Year 2. On July 1, Year 2, holders converted all of its \$2,000,000 of 5% convertible bonds, issued at face, into 60,000 common shares. There were no other changes in common stock. Net income for Year 2 was \$1,060,000, and the income tax rate is 25%. What amount should Kodiak report as diluted EPS for Year 2?

- \$2.81
  > This adds all 60,000 conversion shares on top of the 30,000 weighted shares already in basic EPS, counting the last six months twice. Diluted EPS adds the shares only for the period before conversion.
- [o] \$3.05
  > (\$1,060,000 + \$37,500) ÷ (330,000 + 30,000) = \$3.05, with the bonds treated as converted at the start of the year.
- \$3.15
  > This adds back a full year of after-tax interest, \$75,000. Net income includes interest only for the six months before conversion, so only \$37,500 is added back.
- \$3.21
  > This is basic EPS, which counts the new shares only from July 1. Diluted EPS also assumes conversion for the six months before July 1.

Basic EPS uses 300,000 + 60,000 × 6/12 = 330,000 weighted shares: \$1,060,000 ÷ 330,000 = \$3.21. For diluted EPS, the bonds are treated as converted on January 1. The numerator adds back the after-tax interest recognized from January through June, \$2,000,000 × 5% × 6/12 × (1 - 0.25) = \$37,500, and the denominator adds 60,000 × 6/12 = 30,000 shares. The incremental \$1.25 per share is below \$3.21, so the bonds are dilutive: \$1,097,500 ÷ 360,000 = \$3.05.

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00837">

On January 1, Year 2, Bear Co. had 200,000 common shares and 20,000 stock options with an exercise price of \$30 outstanding. All of the options were exercised on April 1, Year 2, the only change in common stock. The stock's market price averaged \$40 from January 1 through March 31 and was \$50 at December 31. What number of shares should Bear use as the denominator of diluted EPS for Year 2?

- 215,000
  > This is the basic EPS denominator, which counts the exercised shares only from April 1. Diluted EPS also includes the options for the three months before exercise.
- [o] 216,250
  > Basic shares of 215,000 plus the options' 5,000 incremental shares (20,000 - 20,000 × \$30 ÷ \$40), weighted for three months, or 1,250.
- 217,000
  > This uses the \$50 price at December 31, giving 8,000 incremental shares. The treasury stock method uses the average market price for the period the options were outstanding.
- 220,000
  > This counts the 5,000 incremental shares for the full year. The options were outstanding only until April 1; after that, the shares actually issued are in the denominator.

Basic EPS weights the 20,000 new shares from April 1: 200,000 + 20,000 × 9/12 = 215,000. For January through March, the options are included under the treasury stock method at that period's \$40 average price: the \$600,000 of proceeds would buy back 15,000 shares, leaving 5,000 incremental shares, weighted for three months, or 1,250. The diluted denominator is 215,000 + 1,250 = 216,250.

```drawing
id: FIG-FAR-01641
# Net shares before the exercise, real shares after
text: A timeline. January 1. April 1: All exercised. December 31. A period: 5,000 net shares. A period: 20,000 shares outstanding. The net shares use the $40 average price of January through March.
timeline 0..12 pad=40
- 0 w=300 January 1
- 3 w=400 April 1 ;; All exercised
- 12 w=300 December 31
- span gray 0..3 5,000 net shares
- span green 3..12 20,000 shares outstanding
small The net shares use the $40 average price of January through March.
```

</MultipleChoice>

## Comprehensive Example {/* #comprehensive-example */}

Panda Industries reports the following for the year ended December 31:

| Item | Amount |
|---|---|
| Net income | \$900,000 |
| Cumulative preferred dividends (nonconvertible) | \$100,000 |
| Weighted average common shares | 200,000 |
| 8% convertible bonds (face \$500,000; convertible into 20,000 shares) | Interest = \$40,000 |
| Stock options (15,000 options, exercise price \$25, average market price \$50) | N/A |
| Tax rate | 25% |

**Step 1: Basic EPS**

$$
\text{Basic EPS} = \frac{\$900{,}000 - \$100{,}000}{200{,}000} = \frac{\$800{,}000}{200{,}000} = \$4.00
$$

**Step 2: Rank the potentially dilutive securities**

Options (treasury stock method): 15,000 - (15,000 × \$25 ÷ \$50) = 15,000 - 7,500 = **7,500 net shares**

| Security | Numerator Effect | Denominator Effect | Incremental EPS |
|---|---|--:|--:|
| Options | \$0 | +7,500 | \$0.00 |
| Convertible bonds | +\$30,000 (= \$40,000 × 0.75) | +20,000 | \$1.50 |

**Step 3: Add the most dilutive security first**

1. Add options: \$800,000 / (200,000 + 7,500) = \$800,000 / 207,500 = **\$3.86** (dilutive)
2. Add bonds: (\$800,000 + \$30,000) / (207,500 + 20,000) = \$830,000 / 227,500 = **\$3.65** (dilutive)

**Diluted EPS = \$3.65**

<MultipleChoice id="MCQ-FAR-00838">

Bear Co. reported Year 1 net income of \$750,000, paid \$30,000 of dividends on nonconvertible preferred stock, and had 300,000 weighted average common shares. All year, it also had 20,000 stock options with an exercise price of \$30 and \$1,000,000 of 5% bonds, issued at face and convertible into 40,000 common shares. The common stock's price averaged \$40 and ended the year at \$48. The income tax rate is 25%. What amount should Bear report as diluted EPS for Year 1?

- \$2.09
  > This adds the 40,000 conversion shares but not the \$37,500 of after-tax interest that conversion would have saved. The if-converted method adjusts both the numerator and the denominator.
- \$2.10
  > This adds all 20,000 option shares. The treasury stock method assumes the \$600,000 of exercise proceeds buy back 15,000 shares at the average price, so only 5,000 net shares are added.
- \$2.18
  > This buys back shares at the \$48 year-end price instead of the \$40 average price, which adds 7,500 net shares instead of 5,000. The treasury stock method uses the average market price for the period.
- [o] \$2.20
  > (\$750,000 - \$30,000 + \$37,500) ÷ (300,000 + 5,000 + 40,000) = \$757,500 ÷ 345,000 = \$2.20.

Basic EPS is (\$750,000 - \$30,000) ÷ 300,000 = \$2.40. Each security is tested in order, starting with the most dilutive. The options add 5,000 net shares and nothing to income, an incremental \$0 per share, so they go first and lower EPS to \$720,000 ÷ 305,000 = \$2.36. The bonds add \$37,500 of after-tax interest (\$1,000,000 × 5% × 0.75) and 40,000 shares, an incremental \$0.94 per share. That is below \$2.36, so the bonds are dilutive too: \$757,500 ÷ 345,000 = \$2.196, which rounds to \$2.20.

</MultipleChoice>

## EPS Disclosure Requirements {/* #eps-disclosure-requirements */}

<Picture name="report" />

U.S. GAAP EPS rules require basic and diluted EPS on the face of the income statement for income from continuing operations and net income; EPS for discontinued operations, on the face of the income statement or in the notes; a **reconciliation** of the numerators and denominators of basic and diluted EPS; and a description of potentially dilutive securities that were excluded because they were antidilutive.

## Review Questions {/* #review-questions */}

These questions review the whole chapter. Some combine rules from more than one section.

<MultipleChoice id="MCQ-FAR-00839">

Polar Co., a large accelerated filer, has a December 31 fiscal year-end. In which report, and by when, does Polar report its results for the fourth quarter of Year 2 (October through December) to the SEC?

- [o] In its Form 10-K, due 60 days after year-end
  > No 10-Q is filed for the fourth quarter. The annual report covers it, and a large accelerated filer files its 10-K within 60 days.
- In its Form 10-K, due 75 days after year-end
  > 75 days is the 10-K deadline for an accelerated filer, whose public float is below \$700 million. A large accelerated filer has 60 days.
- In its Form 10-K, due 90 days after year-end
  > 90 days is the 10-K deadline for a non-accelerated filer. A large accelerated filer has the shortest deadline, 60 days.
- In a Form 10-Q, due 40 days after the quarter ends
  > A 10-Q is filed only for the first three fiscal quarters. The fourth quarter is covered by the annual report on Form 10-K.

Form 10-Q is filed for each of the first three fiscal quarters, and Form 10-K covers the full year, including the fourth quarter. A large accelerated filer's 10-K is due 60 days after year-end (75 days for an accelerated filer and 90 for a non-accelerated filer), so Polar's Year 2 10-K is due 60 days after December 31, Year 2.

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00840">

Polar Co. is preparing its Form 10-Q for the first quarter of Year 2. First-quarter income before property tax and income tax was \$530,000. In January, Polar paid its \$120,000 property tax bill for all of Year 2. Its statutory federal income tax rate is 21%, and its estimated effective rate for Year 2 is 25%. What amount should Polar report as income tax expense for the quarter?

- \$102,500
  > This charges the whole \$120,000 property tax bill to the first quarter, when it was paid. The tax benefits the whole year, so the quarter bears \$30,000, and its pretax income is \$500,000.
- \$105,000
  > This applies the 21% statutory rate. Interim income tax expense applies the estimated annual effective tax rate, 25%, to year-to-date pretax income.
- [o] \$125,000
  > Pretax income is \$530,000 less a quarter of the property tax, or \$500,000, and the estimated annual effective rate gives \$500,000 × 25%.
- \$132,500
  > This leaves the property tax out of the first quarter. The bill covers the whole year, so a quarter of it, \$30,000, is an expense of the first quarter.

Under interim reporting rules, each quarter is an integral part of the year. A cost that benefits the whole year, such as an annual property tax bill, is spread across the quarters, so the first quarter bears \$120,000 ÷ 4 = \$30,000, and its pretax income is \$530,000 - \$30,000 = \$500,000. Income tax expense applies the estimated annual effective tax rate to year-to-date pretax income: \$500,000 × 25% = \$125,000. The 21% statutory rate is not used.

```drawing
id: FIG-FAR-01642
# One bill, four quarters
text: A bar. Property tax paid in January: $120,000: $30,000 (first quarter), $30,000 (second), $30,000 (third) and $30,000 (fourth).
stack max=120000 Property tax paid in January: $120,000
- green 30000 $30,000 ;; First quarter
- (hatch) 30000 $30,000 ;; Second
- (hatch) 30000 $30,000 ;; Third
- (hatch) 30000 $30,000 ;; Fourth
```

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00841">

Kodiak Corp., an SEC registrant, filed a Form 8-K for each of four events in Year 2. For which of the following must Kodiak also provide another entity's financial statements and pro forma financial information, in the 8-K or in a later amendment to it?

- The dismissal of its independent auditor
  > A change in the certifying accountant is reported on Form 8-K, but the report describes the change; it includes no financial statements.
- A material cybersecurity incident
  > Item 1.05 calls for a description of the incident and its material impact, not financial statements.
- The departure of its chief financial officer
  > The 8-K reports the departure of a principal officer, with no financial statements.
- [o] Its purchase of a significant business
  > The 8-K for a significant acquisition must include the acquired business's financial statements and pro forma financial information, which may be filed later by amendment.

Because the 8-K is event-driven, it usually contains no financial statements. The main exception is the completion of a significant business acquisition: Kodiak must provide the acquired business's financial statements and pro forma financial information showing the acquisition's effect, either in the initial 8-K or by a later amendment.

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00842">

Grizzly Inc. had 80,000 common shares outstanding on January 1, Year 2, and issued 20,000 for cash on July 1. Year 2 net income was \$520,000. Grizzly did not declare the \$40,000 annual dividend on its nonconvertible cumulative preferred stock. On February 10, Year 3, before issuing its Year 2 statements, it carried out a 2-for-1 stock split. What amount should Grizzly report as basic EPS for Year 2?

- \$2.40
  > This divides by the 200,000 shares outstanding at year-end after the split. Basic EPS uses a weighted average, so the July shares count for six months.
- [o] \$2.67
  > (\$520,000 - \$40,000) ÷ 180,000 = \$2.67, with the weighted average of 90,000 shares doubled for the split.
- \$2.89
  > This leaves out the preferred dividend because the board did not declare it. A cumulative dividend for the current year reduces income available to common shareholders either way.
- \$5.33
  > This ignores the stock split because it came after year-end. A split before the statements are issued is applied retroactively to all periods presented.

The weighted average before the split is 80,000 + 20,000 × 6/12 = 90,000 shares. The split took place before the statements were issued, so it is treated as if it had occurred at the beginning of the year: 90,000 × 2 = 180,000. Income available to common shareholders is \$520,000 - \$40,000 = \$480,000, and basic EPS is \$480,000 ÷ 180,000 = \$2.67.

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00843">

Panda Industries reported Year 1 net income of \$600,000 and had 150,000 weighted average common shares. All year, it also had 12,000 shares of preferred stock, each convertible into 2 common shares, on which it paid \$90,000 of dividends, and 30,000 stock options with an exercise price of \$20. The common stock's average market price was \$25, and the income tax rate is 25%. What amount should Panda report as diluted EPS for Year 1?

- \$3.21
  > This adds back the preferred dividends net of tax, which makes the preferred look dilutive. Preferred dividends are not tax-deductible, so the full \$90,000 is the add-back, and at \$3.75 per share the preferred is antidilutive.
- [o] \$3.27
  > The options add 6,000 shares: \$510,000 ÷ 156,000 = \$3.27. The preferred, at \$3.75 per incremental share, would raise EPS and is left out.
- \$3.33
  > This includes the convertible preferred. Its incremental EPS (\$90,000 ÷ 24,000 = \$3.75) is above \$3.27, so including it would raise EPS; it is antidilutive.
- \$3.40
  > This is basic EPS. The options are in the money at the \$25 average price, so they are dilutive and included.

Basic EPS is (\$600,000 - \$90,000) ÷ 150,000 = \$3.40. The options add 30,000 - (30,000 × \$20 ÷ \$25) = 6,000 shares and nothing to income, lowering EPS to \$510,000 ÷ 156,000 = \$3.27. The convertible preferred would add \$90,000 and 24,000 shares, \$3.75 per share, which is above \$3.27, so it is antidilutive and excluded. Diluted EPS is \$3.27.

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00844">

Kodiak Corp. reported a loss from continuing operations of \$200,000 and income from discontinued operations of \$500,000 for Year 2, for net income of \$300,000. It had 100,000 weighted average common shares outstanding and nonconvertible cumulative preferred stock with an annual dividend of \$20,000, which the board did not declare. Stock options outstanding all year would add 20,000 incremental shares under the treasury stock method. What amount should Kodiak report as diluted EPS for net income for Year 2?

- \$2.33
  > This adds the option shares because net income is positive. The test uses income from continuing operations, which is a loss, so the options are antidilutive on every line.
- \$2.60
  > This deducts the preferred dividend twice, once for continuing operations and again for net income. It is deducted once; it reduces both lines because net income includes continuing operations.
- [o] \$2.80
  > With a loss from continuing operations, the options are antidilutive, so diluted EPS equals basic: (\$300,000 - \$20,000) ÷ 100,000.
- \$3.00
  > This leaves out the undeclared preferred dividend. Income available to common shareholders is net of the current year's cumulative dividend, declared or not.

Income from continuing operations after preferred dividends, here a loss of \$220,000, is the control number for antidilution. Adding the option shares would reduce the loss per share, so they are antidilutive and left out of every line, including net income. Diluted EPS for net income equals basic EPS: \$280,000 ÷ 100,000 = \$2.80.

```drawing
id: FIG-FAR-01643
# The loss on the first line decides for both
text: A table. Continuing operations, Without the options: ($2.20); With the options: ($1.83). Net income, Without the options: $2.80; With the options: $2.33. A smaller loss is antidilutive, so the options stay out of every line.
table Per share | Without the options | With the options
- Continuing operations | ($2.20) | __=yellow ($1.83)__
- Net income | __$2.80__ | $2.33
small A smaller loss is antidilutive, so the options stay out of every line.
[phone]
table Options | Left out | Counted
- Continuing operations | ($2.20) | __=yellow ($1.83)__
- Net income | __$2.80__ | $2.33
small A smaller loss is antidilutive, so the options stay out of every line.
```

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00845">

Panda Industries has a complex capital structure. For Year 2, some of its stock options were left out of diluted EPS because including them would have been antidilutive. Which of the following must Panda disclose about EPS for Year 2?

- Diluted EPS recomputed to include the antidilutive options
  > Antidilutive securities are excluded from diluted EPS, and no figure that includes them is required. Panda describes the excluded securities instead.
- The average market price of its stock for each quarter
  > The average market price is an input to the treasury stock method, but EPS rules do not require it to be disclosed.
- Basic and diluted EPS for each of its operating segments
  > EPS is reported for the entity as a whole, on the face of the income statement. Segment disclosures do not include EPS.
- [o] The options left out of diluted EPS as antidilutive
  > U.S. GAAP requires a description of securities that could dilute EPS in the future but were excluded because they were antidilutive for the period.

Along with basic and diluted EPS on the face of the income statement, EPS rules require a reconciliation of the numerators and denominators of the basic and diluted computations and a description of potentially dilutive securities excluded from diluted EPS because they were antidilutive for the periods presented. Panda describes the excluded options so that readers can judge future dilution.

</MultipleChoice>
