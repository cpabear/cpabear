---
uid: bar-public-company-reporting-topics
description: "Regulations S-X and S-K, XBRL, and segment reporting under ASC 280, with the 10% tests. Free BAR chapter with practice questions."
---

# Public Company Reporting Topics

<Picture name="stock-exchange-bell" />

A company whose securities trade publicly reports not only under GAAP but also under the rules of the Securities and Exchange Commission (SEC). Those rules decide what goes into an annual report, how the financial statements are formatted, how the data are tagged for computers to read, and how a company breaks its results into segments. The 2027 BAR blueprint (Area II, Group J) asks you to recall the requirements of **Regulation S-X** and **Regulation S-K**, the purpose and key characteristics of **XBRL**, the criteria for identifying **reportable segments**, and the required **segment disclosures**. All four are "recall" tasks, so this chapter focuses on the rules and the reasoning behind them, with one worked example of the segment tests.

---

## Regulation S-X: The Financial Statements {/* #regulation-s-x-the-financial-statements */}

**Regulation S-X** sets the **form and content of the financial statements** a company files with the SEC, including those in registration statements and in the annual report on Form 10-K. One way to remember the split between the two regulations: S-X governs the numbers (the financial statements, their notes, and the periods presented), and S-K governs the words around them.

The articles most worth knowing:

| Article | What it covers |
| --- | --- |
| Article 2 | Qualifications and reports of accountants, including auditor independence |
| Article 3 | Which financial statements are required and for which periods |
| Article 3A | Consolidated and combined financial statements |
| Article 4 | Rules of general application: form, order, and terminology |
| Article 5 | Line items for commercial and industrial companies |
| Article 8 | Financial statements of smaller reporting companies |
| Article 10 | Interim financial statements (as in Form 10-Q) |
| Article 11 | Pro forma financial information, for example after a significant acquisition |
| Article 12 | Supporting schedules, such as valuation and qualifying accounts |

In an annual filing, a company generally presents:

- **Balance sheets** as of the end of the two most recent fiscal years, and
- **Statements of income, comprehensive income, cash flows, and changes in stockholders' equity** for each of the three most recent fiscal years.

A smaller reporting company, under Article 8, may present two years of each of these statements instead of three.

Several related SEC topics are tested in FAR rather than here: the purpose and contents of Forms 10-K, 10-Q, and 8-K, filer categories and deadlines, interim reporting under ASC 270 (including ASU 2025-11, eligible for testing January 1, 2028), and earnings per share. See the FAR [Public Company Reporting (SEC, EPS)](../../far/specialized-reporting/public-company-reporting.md) chapter.

<MultipleChoice id="MCQ-BAR-00772">

Bear Co., a large accelerated filer that is not a smaller reporting company, files its annual report on Form 10-K for the fiscal year ended December 31, Year 3. Under Regulation S-X, which of the following financial statements must the filing include?

- [o] Balance sheets at two year-ends; income statements for three years
  > Regulation S-X requires balance sheets as of the end of the two most recent fiscal years and statements of income, comprehensive income, cash flows, and changes in equity for each of the three most recent fiscal years.
- Balance sheets at three year-ends; income statements for three years
  > This gives the balance sheets the same three-year span as the other statements. Regulation S-X requires balance sheets for only the two most recent year-ends.
- Balance sheets at two year-ends; income statements for two years
  > Two years of each statement is the relief Article 8 gives a smaller reporting company. Bear is not one, so it presents three years of income statements.
- Balance sheets at three year-ends; income statements for five years
  > Five years echoes the selected financial data table that Regulation S-K Item 301 once required. The SEC eliminated that item, and it never set the periods of the financial statements.

A company that is not a smaller reporting company includes in its annual filing balance sheets as of the end of Years 2 and 3 and statements of income, comprehensive income, cash flows, and changes in stockholders' equity for Years 1, 2, and 3. Its status as a large accelerated filer affects its filing deadline, not the periods presented.

```drawing
id: FIG-BAR-01423
# Three years of income, but only two balance sheets
text: A timeline. A period: Income, cash flows, and equity: all three years. Year 1 begins. December 31, Year 2: Balance sheet. December 31, Year 3: Balance sheet.
timeline 0..3
- span green 0..3 Income, cash flows, and equity: all three years
- 0 w=300 Year 1 begins
- 2 w=420 December 31, Year 2 ;; Balance sheet
- 3 w=420 December 31, Year 3 ;; Balance sheet
```

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-00773">

Kodiak Corp., a smaller reporting company, files its annual report on Form 10-K for the fiscal year ended December 31, Year 3. Under Regulation S-X, for how many fiscal year-ends must the filing present balance sheets, and for how many fiscal years must it present statements of cash flows, respectively?

- One; one
  > This assumes a smaller reporting company presents only the current year. Its relief reduces the income, comprehensive income, cash flow, and equity statements from three years to two; it still presents the prior year for comparison.
- One; two
  > This cuts the balance sheets to one year-end as well. Every registrant, including a smaller reporting company, presents balance sheets at the two most recent year-ends; the relief applies only to the other statements.
- [o] Two; two
  > Kodiak presents balance sheets at December 31, Year 2 and Year 3, and statements of cash flows for Years 2 and 3, the two years Article 8 allows a smaller reporting company.
- Two; three
  > This is the requirement for a registrant that is not a smaller reporting company. A smaller reporting company may present two years of the income, comprehensive income, cash flow, and equity statements instead of three.

Regulation S-X generally requires balance sheets at the end of the two most recent fiscal years and statements of income, comprehensive income, cash flows, and changes in stockholders' equity for each of the three most recent fiscal years. Article 8 lets a smaller reporting company present two years of each of those statements instead of three. Its balance sheet requirement stays at two year-ends, so Kodiak presents balance sheets at December 31, Year 2 and Year 3, and statements of cash flows for Years 2 and 3.

</MultipleChoice>

### Interim Financial Statements (Article 10) {/* #interim-financial-statements-article-10 */}

<Picture name="exhibits" />

Article 10 sets the form, content, and periods of the interim financial statements in a quarterly report on Form 10-Q. (How interim amounts are recognized and measured is ASC 270, a FAR topic.) Interim statements may be condensed to their major captions, and their notes may be shortened, because a company may presume that readers have its latest audited annual statements. They need not be audited, but an independent accountant must review them before the company files.

Each statement covers its own set of periods:

| Statement | Periods presented |
| --- | --- |
| Balance sheet | The end of the most recent fiscal quarter and the end of the preceding fiscal year |
| Income statement (and comprehensive income) | The most recent quarter and the year to date, each with the same period of the preceding year |
| Statement of cash flows | The year to date, with the same period of the preceding year |
| Changes in stockholders' equity (a statement or a note) | The year to date, with the same period of the preceding year, and a subtotal for each quarter |

Two details trip people up. The comparative balance sheet is the last annual one, not the one at the same quarter-end a year earlier; a company adds that one only when it is needed to understand seasonal swings in its financial condition. And the statement of cash flows has no quarter-only column.

<Picture name="filing-cabinet" />

For example, Bear Co., whose fiscal year ends December 31, files its Form 10-Q for the quarter ended September 30, Year 2. It presents balance sheets at September 30, Year 2, and December 31, Year 1; income statements for the three months and the nine months ended September 30, Year 2 and Year 1; and statements of cash flows for the nine months ended September 30, Year 2 and Year 1.

```drawing
id: FIG-BAR-00162
# Only income gets a three-month column
text: What Bear Co.'s Form 10-Q for September 30, Year 2, covers in Year 2. The balance sheet is at two dates, December 31, Year 1, and September 30, Year 2. The income statement covers all nine months and the last three. The statement of cash flows covers the nine months only.
svg h=510
<text x="0" y="56">Balance sheet</text><circle cx="452" cy="44" r="13" fill="var(--text)" /><circle cx="1668" cy="44" r="13" fill="var(--text)" />
<text x="0" y="178">Income statement</text><bar x="440" y="130" width="1240" class="gray" /><bar x="1267" y="222" width="413" class="green" /><text class="ax" x="1235" y="270" text-anchor="end">The quarter on its own</text>
<text x="0" y="392">Cash flows</text><bar x="440" y="344" width="1240" class="gray" />
<text class="ax" x="440" y="484">December 31, Year 1</text><text class="ax" x="1680" y="484" text-anchor="end">September 30, Year 2</text>
[phone]
svg h=720 w=760
<text x="0" y="36">Balance sheet</text><circle cx="13" cy="84" r="12" fill="var(--text)" /><circle cx="747" cy="84" r="12" fill="var(--text)" />
<text x="0" y="190">Income statement</text><bar x="0" y="220" width="760" class="gray" /><bar x="507" y="312" width="253" class="green" /><text class="ax" x="475" y="360" text-anchor="end">The quarter on its own</text>
<text x="0" y="486">Cash flows</text><bar x="0" y="516" width="760" class="gray" />
<text class="ax" x="0" y="650">December 31,</text><text class="ax" x="0" y="694">Year 1</text><text class="ax" x="760" y="650" text-anchor="end">September 30,</text><text class="ax" x="760" y="694" text-anchor="end">Year 2</text>
```

<MultipleChoice id="MCQ-BAR-00774">

Grizzly Inc., an accelerated filer whose fiscal year ends December 31, must file its Form 10-Q for the quarter ended June 30, Year 2, within 40 days after the quarter ends. Under Regulation S-X, for which periods must the 10-Q present statements of cash flows?

- The three months ended June 30, Year 2 and Year 1
  > This gives the statement of cash flows a quarter-only column. Article 10 requires cash flows only for the year to date, with the same period of the preceding year.
- The three and six months ended June 30, Year 2 and Year 1
  > These are the periods for the income statement, which shows both the quarter and the year to date. The statement of cash flows covers the year to date only.
- [o] The six months ended June 30, Year 2 and Year 1
  > Article 10 requires interim statements of cash flows for the year to date, here the six months ended June 30, Year 2, and for the same period of the preceding year.
- The six months ended June 30, Year 2, and the year ended December 31, Year 1
  > This borrows the balance sheet's comparison with the end of the preceding fiscal year. The comparative statement of cash flows covers the same year-to-date period of the preceding year.

Under Article 10 of Regulation S-X, a Form 10-Q presents balance sheets at the end of the most recent quarter and the end of the preceding fiscal year, income statements for the quarter and the year to date with the same periods of the preceding year, and statements of cash flows for the year to date with the same period of the preceding year. Grizzly's second-quarter 10-Q therefore presents cash flows for the six months ended June 30, Year 2 and Year 1. Its 40-day deadline, which follows from its filer status, does not affect the periods presented.

</MultipleChoice>

---

## Regulation S-K: Everything Around the Financial Statements {/* #regulation-s-k-everything-around-the-financial-statements */}

**Regulation S-K** sets the requirements for the **nonfinancial-statement** parts of SEC filings: the business description, risk factors, management's discussion and analysis, executive compensation, governance, and similar items. These disclosures give context to the numbers.

| Item | Topic | What it requires |
| --- | --- | --- |
| 101 | Description of business | The business and its development, principal products and services, competition, and human capital |
| 103 | Legal proceedings | Material pending legal proceedings |
| 105 | Risk factors | The material factors that make an investment speculative or risky |
| 106 | Cybersecurity | Processes for assessing and managing cybersecurity risks, the board's oversight, and management's role |
| 201 | Market for common equity | Where the stock trades, holders, and dividends |
| 303 | MD&A | Management's discussion and analysis of financial condition and results of operations |
| 305 | Market risk | Quantitative and qualitative disclosures about market risk (Form 10-K Item 7A) |
| 402 | Executive compensation | Pay of the named executive officers and directors |
| 404 | Related-person transactions | Transactions with directors, officers, and major shareholders |
| 407 | Corporate governance | Director independence, board committees, and the audit committee financial expert |

<Picture name="shield" />

Two recent changes are worth knowing. Item 106, adopted in 2023, added annual cybersecurity disclosures to Form 10-K, together with a new Form 8-K Item 1.05 for material cybersecurity incidents. And the SEC's 2020 amendments **eliminated** Item 301 (selected financial data), so older materials that list a five-year selected data table are out of date.

Some SEC rules you may read about are not in force, and proposals are not tested. The climate disclosure rules adopted in March 2024 (Regulation S-K Subpart 1500 and Regulation S-X Article 14) were stayed during litigation and never took effect; the SEC stopped defending them in 2025 and proposed rescinding them in May 2026. Also in May 2026, the SEC proposed letting companies file semiannual reports on a new Form 10-S instead of quarterly 10-Qs, and simplifying filer status categories. As of late 2026 none of these proposals has been adopted, so learn the current rules.

```drawing
id: FIG-BAR-00163
# One rule for the numbers, one for the words
text: Regulation S-X governs the financial statements and their notes. Regulation S-K governs what surrounds them, such as the description of the business, the risk factors, and management's discussion and analysis.
cards
- ![trial-balance-sorter] Regulation S-X ;; The financial statements // and their notes
- ![megaphone] Regulation S-K ;; The business, its risks, // and management's view
```

<MultipleChoice id="MCQ-BAR-00775">

Bear Co. is preparing its annual report on Form 10-K. Which of the following parts of the filing is governed by Regulation S-K rather than Regulation S-X?

- The balance sheets at the two most recent year-ends
  > The financial statements, including which balance sheets are presented, are governed by Regulation S-X.
- [o] The quantitative disclosures about market risk
  > Quantitative and qualitative disclosures about market risk are Regulation S-K Item 305 (Form 10-K Item 7A). They contain numbers, but they are disclosures around the financial statements, not part of them.
- The notes to the consolidated financial statements
  > The notes are part of the financial statements, so their form and content fall under Regulation S-X.
- The schedule of valuation and qualifying accounts
  > Supporting schedules, such as valuation and qualifying accounts, are covered by Regulation S-X Article 12.

Regulation S-X governs the financial statements themselves: their form and content, the notes, the periods presented, and the supporting schedules. Regulation S-K governs everything around them, such as the business description, risk factors, MD&A, and market risk. The market risk disclosures are quantitative, but they describe the company's exposure to changes in rates and prices outside the financial statements.

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-00776">

Panda Industries, an SEC registrant, determines that a cybersecurity incident it suffered is material. Under the SEC's cybersecurity disclosure rules, how must Panda report the incident?

- [o] On Form 8-K, under Item 1.05
  > A material cybersecurity incident is reported currently on Form 8-K under Item 1.05, within four business days after Panda determines that the incident is material.
- In its next Form 10-K, under Item 106
  > Item 106 requires annual disclosure of the company's processes for managing cybersecurity risk, the board's oversight, and management's role. A material incident cannot wait for the annual report.
- In the risk factors section of its next Form 10-K
  > Risk factors (Item 105) describe what makes an investment speculative or risky. An incident that has already occurred and is material is reported currently on Form 8-K.
- In MD&A in its next quarterly report on Form 10-Q
  > A periodic report is too late. The SEC's rules require a current report on Form 8-K for a material cybersecurity incident.

The SEC's cybersecurity rules have two parts. Regulation S-K Item 106 requires annual disclosures in Form 10-K about how the company assesses and manages cybersecurity risk, how the board oversees it, and management's role. Form 8-K Item 1.05 requires a current report of a material cybersecurity incident, filed within four business days after the company determines that the incident is material.

```drawing
id: FIG-BAR-01424
# The four days start when Panda finds it material
text: A timeline. A period: Finding out how bad it is. A period: Four business days. The incident. Found material. Form 8-K is due: Item 1.05.
timeline 0..10
- span gray 0..4 Finding out how bad it is
- span green 4..9 Four business days
- 0 The incident
- 4 w=360 Found material
- 9 w=420 Form 8-K is due ;; Item 1.05
```

</MultipleChoice>

### MD&A (Item 303) {/* #mda-item-303 */}

**MD&A** is management's explanation of the financial statements, written so that investors can see the company "through the eyes of management." Its objective is to give the information needed to understand the company's financial condition, changes in it, and results of operations, with emphasis on known trends, events, and uncertainties that are reasonably likely to affect the future. MD&A covers:

- **Liquidity and capital resources**, including material cash requirements from known contractual and other obligations. Management looks at the next 12 months and, separately, at the time after that, and says how the company expects to get the cash it will need. The table of contractual obligations that older filings show is no longer required, but the obligations still have to be discussed. Off-balance-sheet arrangements no longer get a separate section: an instruction to Item 303 calls for material ones to be discussed in the broader context of MD&A, wherever they affect the company. Most such arrangements bear on cash needs and funding, so they are usually discussed here, and the capital resources discussion must consider any off-balance-sheet financing arrangements.
- **Results of operations**, including significant components of revenue and expense, unusual events, and the reasons for material changes.
- **Critical accounting estimates**: estimates that involve a significant level of uncertainty and have had or are reasonably likely to have a material effect, with why they are uncertain and how sensitive they are.

Do not confuse SEC MD&A with the MD&A that GASB requires state and local governments to present as required supplementary information. The two serve similar purposes but come from different frameworks.

<MultipleChoice id="MCQ-BAR-00777">

Bear Co., a large accelerated filer, is drafting management's discussion and analysis (MD&A) for its annual report on Form 10-K. Which of the following does Regulation S-K require Bear to include in MD&A?

- A five-year table of selected financial data
  > Selected financial data was Item 301, which the SEC has eliminated. It was never part of MD&A.
- The compensation of its named executive officers
  > Executive compensation is Item 402, a separate disclosure usually presented in the proxy statement and incorporated into Form 10-K, not part of MD&A.
- The board's oversight of cybersecurity risk
  > Cybersecurity risk management and the board's oversight of it are Item 106, reported in a separate item of Form 10-K, not in MD&A.
- [o] Its critical accounting estimates
  > MD&A must discuss critical accounting estimates: estimates that involve a significant level of uncertainty and have had or are reasonably likely to have a material effect, with why they are uncertain and how sensitive they are.

MD&A (Item 303) presents the company's financial condition and results through the eyes of management: liquidity and capital resources, results of operations, and critical accounting estimates, with emphasis on known trends, events, and uncertainties. Executive compensation (Item 402) and cybersecurity (Item 106) are separate Regulation S-K items, and the five-year selected financial data table (Item 301) no longer exists.

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-00778">

Grizzly Inc., an SEC registrant, has material off-balance-sheet arrangements: guarantees of its suppliers' bank loans that could require Grizzly to pay material amounts of cash. Under the SEC's current MD&A requirements, where in its MD&A should Grizzly discuss these arrangements?

- In a separate off-balance-sheet section
  > A separate section for off-balance-sheet arrangements was required before the SEC amended Item 303. They are now discussed in the broader context of MD&A, where they affect the company.
- [o] Within liquidity and capital resources
  > Guarantees that could call for material cash payments bear on Grizzly's cash needs, so they belong with its material cash requirements from known contractual and other obligations.
- Within critical accounting estimates
  > Critical accounting estimates are estimates that involve significant uncertainty and are reasonably likely to have a material effect. Arrangements that affect liquidity are discussed elsewhere.
- In a contractual obligations table
  > The SEC's amendments to Item 303 eliminated the contractual obligations table. Material cash requirements, including those that arrangements like these guarantees could create, are discussed within liquidity and capital resources.

MD&A covers liquidity and capital resources, results of operations, and critical accounting estimates. Under the current Item 303, off-balance-sheet arrangements do not get a section of their own: material ones are discussed in the broader context of MD&A, wherever they affect the company. Guarantees that could require material cash payments affect Grizzly's liquidity, so they are discussed within liquidity and capital resources, where the company explains its material cash requirements and the commitments that could affect its liquidity. Older materials that show a separate off-balance-sheet section or a contractual obligations table are out of date.

</MultipleChoice>

### Price, Volume, and What Management Already Knows {/* #price-volume-and-what-management-already-knows */}

"Revenue grew by 33%" says what happened, not why. When revenue changes materially, MD&A describes how much of the change came from **prices**, how much from the **volume** of goods or services sold, and how much from **new products**. Investors need the split because a price increase is hard to repeat every year, while more customers may keep coming.

For example, the Cloud segment of Panda Industries had 15,000 customers in Year 1, who paid \$1,000 each. In Year 2, it had 16,000 customers, who paid \$1,250 each, so its revenue grew from \$15,000,000 to \$20,000,000:

- **Volume:** 1,000 more customers × \$1,000, the old price = \$1,000,000
- **Price:** 16,000 customers × \$250 more = \$4,000,000

```drawing
id: FIG-BAR-01535
# Most of the growth is a higher price
text: Cloud's revenue grew by $5,000,000. Of that, $1,000,000 came from 1,000 more customers, and $4,000,000 came from charging each of 16,000 customers $250 more.
stack max=5000000 Growth in Cloud's revenue: $5,000,000
- gray 1000000 $1,000,000 ;; Volume
- green 4000000 $4,000,000 ;; Price
```

MD&A also looks ahead. Suppose that in December, a rival starts to sell the same service for \$900. Cloud has lost no sales yet, but management knows about the rival, and lower revenue is reasonably likely, so the company discusses it in this year's MD&A rather than waiting for sales to fall.

For a critical accounting estimate, the sensitivity is a computation too. Panda Industries sold \$25,000,000 of laptops and expects warranty repairs to cost 2% of sales, or \$500,000. At 4%, the cost would be \$1,000,000, and income before taxes would be \$500,000 lower. If that is material, MD&A gives the effect along with the reason that the estimate is uncertain.

---

## XBRL {/* #xbrl */}

**XBRL (eXtensible Business Reporting Language)** is an open, XML-based standard for tagging business and financial data so software can read it. The SEC requires public companies to tag the financial statements, notes, and cover page of their filings, which makes data easier to find, compare across companies, and analyze, and reduces the rekeying of numbers by hand.

<Picture name="software-code-sprint" />

The SEC requires **Inline XBRL**, in which the tags are embedded directly in the HTML filing itself. A single document is therefore readable by people in a browser and by machines, instead of a human-readable filing plus a separate XBRL exhibit.

Tags come from a **taxonomy**, a dictionary of standardized elements. For financial statements, filers use the **U.S. GAAP Financial Reporting Taxonomy**, maintained by the FASB. A taxonomy has several kinds of information:

| Component | What it does |
| --- | --- |
| Elements | Individual concepts, such as Revenues or Assets |
| Labels | Human-readable names for each element |
| References | Links from an element to the authoritative literature, such as the ASC paragraph |
| Calculation relationships | How elements add up, such as current assets summing to total current assets |
| Presentation relationships | How elements are ordered and grouped for display |
| Dimensions | Axes for breaking data down, such as by segment or geographic area |

When no standard element fits a concept, a company may create an **extension element**, but it should use standard elements whenever possible so its data stay comparable with other filers'. XBRL tagging is not covered by the auditor's opinion on the financial statements.

<MultipleChoice id="MCQ-BAR-00779">

Polar Inc. files its annual report on Form 10-K with the SEC, with its financial data tagged in Inline XBRL. Which of the following statements about Polar's XBRL tagging is correct?

- [o] The tags are embedded in the same HTML document that people read.
  > Inline XBRL places the tags directly in the HTML filing, so a single document can be read by people in a browser and by software.
- Polar tags its financial statements but not its notes or cover page.
  > The SEC requires tagging of the notes and the cover page as well as the financial statements themselves.
- The tags come from a U.S. GAAP taxonomy that the SEC maintains.
  > The U.S. GAAP Financial Reporting Taxonomy is maintained by the FASB. The SEC requires filers to use it but does not maintain it.
- The auditor's opinion on the financial statements covers the tags.
  > XBRL tagging is not covered by the auditor's opinion on the financial statements.

XBRL is an XML-based standard for tagging financial data so software can read it. Inline XBRL embeds the tags in the HTML filing itself, in place of a human-readable document plus a separate XBRL exhibit. Filers tag the financial statements, notes, and cover page with elements from the FASB's U.S. GAAP Financial Reporting Taxonomy, creating extension elements only when no standard element fits. The tags are not covered by the auditor's opinion.

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-00780">

Polar Inc. tags its segment note in Inline XBRL, reporting revenue for each of its three reportable segments. Which component of the U.S. GAAP Financial Reporting Taxonomy lets Polar break the Revenues element down by segment?

- Labels
  > Labels are the human-readable names of elements. They do not break a value down.
- References
  > References link an element to the authoritative literature, such as the ASC paragraph that requires it.
- Calculation relationships
  > Calculation relationships show how elements add up, such as current assets summing to total current assets. They do not split one element by segment.
- [o] Dimensions
  > Dimensions are axes for breaking data down, such as by segment or geographic area, so the same Revenues element can carry a value for each segment.

A taxonomy is a dictionary of standardized elements, with labels, references, calculation relationships, presentation relationships, and dimensions. Dimensions let a filer report one concept, such as revenue, along an axis such as segment or geographic area, without creating a separate element for each segment. Using the standard element with a dimension also keeps Polar's data comparable with other filers'.

</MultipleChoice>

### Facts, Contexts, and Period Types {/* #facts-contexts-and-period-types */}

<Picture name="machine-tags" />

Each amount tagged in a filing becomes an XBRL **fact**, and a fact carries more than an element and a number. It also has a **context**, which identifies the reporting entity, the period, and any dimension members (such as a segment), and, if the fact is a number, a **unit** such as U.S. dollars, shares, or dollars per share. The context is how software tells Polar Inc.'s Year 2 revenue for its Cloud segment apart from its Year 1 consolidated revenue, though both are tagged with the same Revenues element. Comparative amounts are tagged too, each with its own context.

The taxonomy also fixes certain attributes of each element. Its **data type** says what kind of value it holds, such as a monetary amount, a number of shares, or a block of text like a whole note. Its **period type** is either **instant**, for an amount measured at a point in time, or **duration**, for an amount that builds up over a span of time. Balances such as cash, inventory, and total assets are instants, tagged with a single date; flows such as revenues, net income, and cash provided by operating activities are durations, tagged with a start date and an end date. The period type follows what the amount measures, not which statement shows it: the cash balance at the bottom of the statement of cash flows is an instant. A monetary element also has a **balance type**, which says whether its amount is normally a debit or a credit.

For example, Polar's inventory at December 31, Year 2, is tagged with an instant context dated December 31, Year 2, and its Year 2 revenues with a duration context running from January 1 to December 31, Year 2.

```drawing
id: FIG-BAR-00164
# Inventory has a date, and revenue has a span
text: Two facts that Polar Inc. tags for Year 2, along a line from January 1 to December 31. Its revenues are a duration that runs over the whole year. Its inventory is an instant, on December 31 alone.
timeline 0..12
- span green 0..12 Revenues: the whole year
- 0 January 1
- 12 December 31 ;; Inventory: this day alone
```

<MultipleChoice id="MCQ-BAR-00781">

Polar Inc. tags its Year 2 Form 10-K in Inline XBRL. Its statement of cash flows adds back depreciation of \$300,000 in arriving at cash provided by operating activities of \$1,100,000 and ends with cash of \$900,000 at December 31, Year 2. What period types do the elements for depreciation and for the ending cash balance carry, respectively?

- Duration; duration
  > This treats every amount on the statement of cash flows as a flow. The ending cash balance is measured at a point in time, so its element is an instant wherever it appears.
- [o] Duration; instant
  > Depreciation builds up over Year 2, so it is a duration. Cash at December 31, Year 2, is a balance at a point in time, so it is an instant, even on the statement of cash flows.
- Instant; duration
  > This reverses the two. Depreciation accumulates over the year, a duration, while the cash balance is measured on a single date, an instant.
- Instant; instant
  > This tags every amount at the period-end date. Depreciation is a flow over the year, so its element has a duration period type, with a start date and an end date.

Every element in the taxonomy has a period type. Instants are balances measured at a point in time and carry a single date; durations are flows over a span of time and carry a start date and an end date. Depreciation for Year 2 is a duration, as is cash provided by operating activities. The cash balance at December 31, Year 2, is an instant, whether it appears on the balance sheet or at the bottom of the statement of cash flows, because the period type follows what the amount measures, not where it is shown.

</MultipleChoice>

---

## Segment Reporting (ASC 280) {/* #segment-reporting-asc-280 */}

<Picture name="shops" />

Investors in a diversified company want to know how each of its businesses is doing. **ASC 280** requires public entities to report information about their **operating segments**, in annual and interim statements, so readers can see the company the way its management sees it.

### The Management Approach {/* #the-management-approach */}

ASC 280 uses the **management approach**: segments follow the way the **chief operating decision maker (CODM)**, the person or group that allocates resources and assesses performance (often the CEO or an executive committee), organizes the business internally.

An **operating segment** is a component of a public entity that has all three of these characteristics:

1. It engages in business activities from which it may earn revenues and incur expenses (including revenues and expenses from transactions with other parts of the same company).
2. Its operating results are **regularly reviewed by the CODM** to make decisions about resources and assess performance.
3. **Discrete financial information** is available for it.

A corporate headquarters or a functional department that earns no revenue, or earns only incidental revenue, is not an operating segment. The first characteristic asks whether a component **may** earn revenue, not whether it already does, so a start-up operation can be an operating segment before it earns any. A component that sells mainly or only to other segments of the same company can be one too.

<MultipleChoice id="MCQ-BAR-00782">

Bear Co., a public entity, is identifying its operating segments. Its chief executive officer is its chief operating decision maker (CODM). Which of the following is an operating segment?

- Its headquarters, which earns only incidental rental revenue
  > A corporate headquarters that earns no revenue, or only incidental revenue, is not an operating segment.
- A product line whose results the CODM does not regularly review
  > An operating segment's results must be regularly reviewed by the CODM to allocate resources and assess performance. Discrete information alone is not enough.
- A sales region for which no discrete financial information is prepared
  > Without discrete financial information, the CODM cannot review the region's results on their own, so it is not an operating segment.
- [o] A start-up division with no revenue yet, reviewed monthly by the CODM
  > A start-up can be an operating segment before it earns revenue, because it engages in activities from which it may earn revenue, and the CODM regularly reviews its discrete results.

An operating segment engages in business activities from which it may earn revenues and incur expenses, has operating results that the CODM regularly reviews, and has discrete financial information. The start-up division meets all three, because it may earn revenue in the future. The headquarters fails the first characteristic, the product line the second, and the sales region the third.

```drawing
id: FIG-BAR-01425
# No revenue yet is fine, but no review is not
text: Questions in order. Is it a business that may earn revenue? If no: The headquarters. Does the CODM review its results? If no: The product line. Does it have its own financial information? If no: The sales region. At the end: An operating segment: the start-up.
fork
- Is it a business that may earn revenue? | No > The headquarters
- Does the CODM review its results? | No > The product line
- Does it have its own financial information? | No > The sales region
- (end) An operating segment: the start-up
```

</MultipleChoice>

### Aggregation {/* #aggregation */}

<Picture name="two-shops" />

Before applying the quantitative tests, two or more operating segments **may be aggregated** into one if aggregation is consistent with the objective of ASC 280, the segments have **similar economic characteristics** (such as similar long-term gross margins), and they are similar in **each** of the following:

1. The nature of the products and services
2. The nature of the production processes
3. The type or class of customer
4. The methods used to distribute products or provide services
5. The nature of the regulatory environment, if applicable

For example, if Bear Co.'s East Region and West Region both sell commercial insurance to mid-sized businesses through independent agents, under the same regulations and with similar margins, Bear Co. may report them as one "Commercial Insurance" segment.

<MultipleChoice id="MCQ-BAR-00783">

Panda Industries, a public entity, has two operating segments, Northern and Southern. Both make the same frozen foods in similar plants, ship them through the same independent distributors, operate under the same food safety regulations, and have similar long-term gross margins. Which of the following additional facts would prevent Panda from aggregating the two segments into one reportable segment?

- [o] Northern sells to grocery chains, and Southern to school districts
  > Aggregation requires the segments to be similar in each of the five qualitative areas, including the type or class of customer. Grocery chains and school districts are different classes of customer.
- Southern's revenue is about three times Northern's revenue
  > Size is not one of the aggregation criteria. Segments with similar economic and qualitative characteristics may be aggregated whatever their relative size.
- Each of the two segments has its own segment manager
  > Separate managers are common for separate operating segments, and management structure is not one of the aggregation criteria.
- Southern meets one of the 10% tests on its own, but Northern does not
  > Aggregation is considered before the quantitative tests, and segments that meet the criteria may be combined even if one of them would be reportable on its own.

Two or more operating segments may be aggregated if aggregation is consistent with the objective of ASC 280, they have similar economic characteristics, and they are similar in each of five qualitative areas: products and services, production processes, type or class of customer, distribution methods, and regulatory environment. Northern and Southern match on everything except their customers, and a difference in any one area prevents aggregation. Relative size, separate management, and the results of the 10% tests are not criteria.

</MultipleChoice>

### The Quantitative Tests {/* #the-quantitative-tests */}

An operating segment is a **reportable segment**, and must be reported separately, if it meets **any one** of three 10% tests:

| Test | The segment's... | ...is at least 10% of |
| --- | --- | --- |
| **Revenue** | Revenue, including intersegment sales | The combined revenue of all operating segments |
| **Profit or loss** | Profit or loss, in absolute amount | The greater, in absolute amount, of (a) the combined profit of all segments that reported a profit, or (b) the combined loss of all segments that reported a loss |
| **Assets** | Assets | The combined assets of all operating segments |

<Picture name="stake" />

Then a second check applies: the **external** revenue of the reportable segments must total at least **75% of consolidated revenue**. If it does not, the company adds more operating segments as reportable, even ones that fail every 10% test, until the 75% level is reached. Intersegment sales count in the 10% revenue test but not in this one. Operating segments that are not reportable are combined and shown as **"all other."** As a practical matter, once a company has more than about 10 reportable segments, it should consider whether the information has become too detailed.

```mermaid
%% FIG-BAR-00165
flowchart TD
    A["Identify operating segments<br/>using the management approach"] --> B{"Revenue at least 10%<br/>of combined segment<br/>revenue?"}
    B -- Yes --> F["Reportable segment"]
    B -- No --> C{"Profit or loss at least 10%<br/>of the greater of combined<br/>profits or combined losses?"}
    C -- Yes --> F
    C -- No --> D{"Assets at least 10%<br/>of combined<br/>segment assets?"}
    D -- Yes --> F
    D -- No --> E["Not reportable on its own;<br/>include in all other"]
    F --> G{"Reportable segments' external<br/>revenue at least 75% of<br/>consolidated revenue?"}
    G -- Yes --> H["Done"]
    G -- No --> I["Add segments until<br/>75% is reached"]
```

<MultipleChoice id="MCQ-BAR-00784">

Bear Co., a public entity, has seven operating segments. Three of them meet at least one of the 10% tests; the other four meet none. Revenue for Year 1 was:

| Segment | External revenue | Intersegment revenue |
|---|---:|---:|
| Retail | \$2,600,000 | \$400,000 |
| Wholesale | 1,500,000 | 300,000 |
| Online | 900,000 | 0 |
| Four other segments | 2,000,000 | 0 |

Bear's consolidated revenue is \$7,000,000. What amount of additional external revenue, if any, must Bear bring into its reportable segments, by treating more operating segments as reportable, to meet the 75% test?

- \$0
  > This counts intersegment revenue: \$5,700,000 of total revenue is more than 75% of \$7,000,000. Intersegment sales count in the 10% revenue test but not in the 75% test.
- \$75,000
  > This includes intersegment revenue on both sides: 75% of \$7,700,000 is \$5,775,000, compared with \$5,700,000. The test compares external revenue only with consolidated revenue, which excludes intersegment sales.
- [o] \$250,000
  > The three reportable segments have \$5,000,000 of external revenue, and 75% of consolidated revenue is \$5,250,000, so \$250,000 more is needed.
- \$775,000
  > This takes 75% of \$7,700,000, a base that wrongly includes \$700,000 of intersegment revenue. Consolidated revenue, \$7,000,000, already excludes intersegment sales.

The reportable segments' external revenue is \$2,600,000 + \$1,500,000 + \$900,000 = \$5,000,000. The 75% test requires 75% × \$7,000,000 = \$5,250,000. Bear falls \$250,000 short, so it must treat more operating segments as reportable, even though they fail every 10% test, until their added external revenue is at least \$250,000.

```drawing
id: FIG-BAR-01426
# Bear's three segments stop $250,000 short of the line
text: A bar. Revenue: $7,000,000: $2,600,000 (retail), $1,500,000 (wholesale), $900,000 (online), $2,000,000 (four others) and 75%.
stack max=7000000 Revenue: $7,000,000
- gray 2600000 $2,600,000 ;; Retail
- gray 1500000 $1,500,000 ;; Wholesale
- gray 900000 $900,000 ;; Online
- (hatch) 2000000 $2,000,000 ;; Four others
- (mark) 5250000 75%
```

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-00785">

Bear Co., a public entity, has six operating segments. For Year 2, they earned \$8,000,000 of revenue from external customers and \$1,500,000 from sales to one another. Bear's corporate headquarters, which is not an operating segment, earned \$200,000 of incidental rental revenue from outside tenants, so Bear's consolidated revenue is \$8,200,000. Under the revenue test, a segment is reportable if its revenue is at least what amount?

- \$800,000
  > This leaves out intersegment sales. The revenue test compares each segment's revenue, including intersegment sales, with the combined revenue of all operating segments, also including intersegment sales.
- \$820,000
  > This uses consolidated revenue, which excludes intersegment sales and includes the headquarters' revenue. The base is the combined revenue of the operating segments.
- [o] \$950,000
  > The combined revenue of all operating segments, including intersegment sales, is \$9,500,000, and 10% of it is \$950,000.
- \$970,000
  > This adds the headquarters' rental revenue to the base. Headquarters is not an operating segment, so its revenue is not part of combined segment revenue.

Under the revenue test, an operating segment is reportable if its revenue, including intersegment sales, is at least 10% of the combined revenue, external and intersegment, of all operating segments: 10% × (\$8,000,000 + \$1,500,000) = \$950,000. Intersegment sales count here but not in the 75% test, which compares the reportable segments' external revenue with consolidated revenue. The headquarters' incidental revenue is in neither segment total; it is a reconciling item between segment revenue and consolidated revenue.

```drawing
id: FIG-BAR-01427
# Sales between segments count in one test, not the other
text: Bars to compare. For the 10% test: $9,500,000: $8,000,000 (outside customers) and $1,500,000 (other segments). For the 75% test: $8,200,000: $8,000,000 (outside customers) and $200,000 (headquarters).
stack max=9500000 For the 10% test: $9,500,000
- gray 8000000 $8,000,000 ;; Outside customers
- green 1500000 $1,500,000 ;; Other segments
stack max=9500000 For the 75% test: $8,200,000
- gray 8000000 $8,000,000 ;; Outside customers
- dark 200000 $200,000 ;; Headquarters
```

</MultipleChoice>

### Example: Bear Co.'s Five Segments {/* #example-bear-cos-five-segments */}

Bear Co. has five operating segments. All revenue is from external customers.

| Segment | Revenue | Profit (loss) | Assets |
| --- | ---: | ---: | ---: |
| A | \$400,000 | \$120,000 | \$2,000,000 |
| B | \$250,000 | \$60,000 | \$1,500,000 |
| C | \$180,000 | \$20,000 | \$800,000 |
| D | \$120,000 | (\$150,000) | \$500,000 |
| E | \$50,000 | (\$10,000) | \$200,000 |
| **Total** | **\$1,000,000** | **\$40,000** | **\$5,000,000** |

The three thresholds are:

- **Revenue:** 10% × \$1,000,000 = \$100,000.
- **Profit or loss:** The profitable segments earned \$200,000 in total (A, B, and C), and the loss segments lost \$160,000 in total (D and E). The greater is \$200,000, so the threshold is \$20,000. Net segment profit (\$40,000) plays no role.
- **Assets:** 10% × \$5,000,000 = \$500,000.

| Segment | Revenue at least \$100,000? | Profit or loss at least \$20,000? | Assets at least \$500,000? | Reportable? |
| --- | --- | --- | --- | --- |
| A | Yes | Yes | Yes | Yes |
| B | Yes | Yes | Yes | Yes |
| C | Yes | Yes (exactly \$20,000) | Yes | Yes |
| D | Yes | Yes (\$150,000 loss) | Yes (exactly \$500,000) | Yes |
| E | No | No | No | No |

Segments A through D are reportable, and E goes in "all other." The 75% check is met: the four reportable segments have \$950,000 of the \$1,000,000 of external revenue, or 95%.

The most common mistake on this test is to compare each segment with 10% of **net** profit. The comparison base is the larger of total profits or total losses, each taken separately.

```drawing
id: FIG-BAR-00166
# The larger total sets the test, not the net
text: The profits and losses of Bear Co.'s five segments, added up apart. Segments A, B, and C earned $120,000, $60,000, and $20,000, for $200,000. Segments D and E lost $150,000 and $10,000, for $160,000. The larger total is $200,000, so a segment needs a profit or a loss of at least 10% of it, $20,000.
stack max=200000 Profits: $200,000, so the test is $20,000
- green 120000 $120,000 ;; A
- green 60000 $60,000 ;; B
- green 20000 $20,000 ;; C
stack max=200000 Losses: $160,000
- gray 150000 $150,000 ;; D
- gray 10000 $10,000 ;; E
```

<MultipleChoice id="MCQ-BAR-00786">

Polar Inc. has six operating segments. Their profit or loss for Year 2, as reported to the chief operating decision maker, is:

| Segment | Profit (loss) |
|---|---:|
| Software | \$400,000 |
| Hardware | 200,000 |
| Services | (500,000) |
| Cloud | 80,000 |
| Training | (60,000) |
| Licensing | 20,000 |

Under the profit or loss test, a segment is reportable if the absolute amount of its profit or loss is at least what amount?

- \$14,000
  > This is 10% of the net combined result of \$140,000. The test never uses the net amount; it uses the greater of total profits or total losses, each taken separately.
- \$56,000
  > This is 10% of the combined losses of \$560,000. The base is the greater of combined profits and combined losses, and the profits, \$700,000, are greater.
- [o] \$70,000
  > The profitable segments earned \$700,000 in total, and the loss segments lost \$560,000. The greater is \$700,000, and 10% of it is \$70,000.
- \$126,000
  > This is 10% of the sum of all six absolute amounts, \$1,260,000. The test uses the greater of total profits or total losses, not their sum.

The profit or loss test compares the absolute amount of each segment's result with 10% of the greater, in absolute amount, of the combined profit of all segments that reported a profit or the combined loss of all segments that reported a loss. Combined profits are \$400,000 + \$200,000 + \$80,000 + \$20,000 = \$700,000, and combined losses are \$500,000 + \$60,000 = \$560,000, so the threshold is \$70,000. Software, Hardware, Services, and Cloud meet it. Training and Licensing do not, though either could still be reportable under the revenue or assets test.

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-00787">

Kodiak Corp., a public entity, has five operating segments. All revenue is from external customers. For Year 2:

| Segment | Revenue | Profit (loss) | Assets |
|---|---:|---:|---:|
| North | \$6,800,000 | \$900,000 | \$13,600,000 |
| South | 1,000,000 | 200,000 | 1,900,000 |
| East | 500,000 | (150,000) | 1,500,000 |
| West | 400,000 | 110,000 | 1,800,000 |
| Central | 300,000 | (30,000) | 1,200,000 |

Which of Kodiak's segments are reportable segments?

- North only
  > This requires a segment to meet all three 10% tests. A segment is reportable if it meets any one of them, so South (revenue and profit) and East (loss) are reportable as well.
- North and South
  > This leaves out East because it reported a loss. The profit or loss test uses the absolute amount, and East's \$150,000 loss exceeds the \$121,000 threshold.
- [o] North, South, and East
  > North meets all three tests, South meets the revenue and profit tests, and East's \$150,000 loss meets the profit or loss test. West and Central meet none.
- North, South, East, and West
  > This sets the profit or loss threshold at 10% of the net result of \$1,030,000, or \$103,000, which West's \$110,000 profit meets. The base is the greater of combined profits (\$1,210,000) or combined losses (\$180,000), so the threshold is \$121,000.

The thresholds are 10% of combined revenue of \$9,000,000, or \$900,000; 10% of the greater of combined profits (\$900,000 + \$200,000 + \$110,000 = \$1,210,000) or combined losses (\$150,000 + \$30,000 = \$180,000), or \$121,000; and 10% of combined assets of \$20,000,000, or \$2,000,000. North meets all three, South meets the revenue and profit tests (its assets fall just short), and East meets only the profit or loss test, which is enough. West's \$110,000 profit and Central's \$30,000 loss are below \$121,000, and neither meets another test. The three reportable segments have \$8,300,000 of the \$9,000,000 of revenue, more than 75%, so no others need to be added.

```drawing
id: FIG-BAR-01428
# One Yes in a row is enough
text: A table. North, Revenue: Yes; Profit or loss: Yes; Assets: Yes. South, Revenue: Yes; Profit or loss: Yes; Assets: No. East, Revenue: No; Profit or loss: Yes; Assets: No. West, Revenue: No; Profit or loss: No; Assets: No. Central, Revenue: No; Profit or loss: No; Assets: No.
table Reaches 10% of | Revenue | Profit or loss | Assets
- North | __Yes__ | __Yes__ | __Yes__
- South | __Yes__ | __Yes__ | No
- East | No | __Yes__ | No
- West | No | No | No
- Central | No | No | No
[phone]
table | Revenue | Profit | Assets
- North | __Yes__ | __Yes__ | __Yes__
- South | __Yes__ | __Yes__ | No
- East | No | __Yes__ | No
- West | No | No | No
- Central | No | No | No
```

</MultipleChoice>

### Segments That Fall Below the Thresholds {/* #segments-that-fall-below-the-thresholds */}

<Picture name="height-bar" />

An operating segment that meets none of the 10% tests does not have to vanish into "all other." ASC 280 gives the company two ways to show it on its own.

First, management may report the segment separately if it believes the information would be useful to readers of the financial statements. Second, the company may combine two or more operating segments that each fall below all of the thresholds into one reportable segment, but only if they have similar economic characteristics and share a **majority** of the five aggregation criteria: products and services, production processes, type or class of customer, distribution methods, and regulatory environment. This is a looser standard than the aggregation described earlier, which requires similarity in **each** of the five, and it is available only for segments too small to be reportable on their own. Both routes are optional, though the 75% test can still require the company to add segments.

Operating segments that are not reported separately or combined in either way go into "all other." The company describes the sources of the revenue in that category and shows it apart from the other reconciling items in its reconciliations.

For example, Bear Co.'s Kayak and Canoe segments each fall below all three thresholds. They have similar long-term gross margins, and both build small boats in similar plants under the same safety regulations, but Kayak sells online to consumers while Canoe sells to outfitters through dealers. The two share three of the five criteria, a majority, so Bear may combine them into one reportable segment. It could not aggregate them under the stricter test, because they differ in customers and in distribution methods.

<MultipleChoice id="MCQ-BAR-00788">

Panda Industries, a public entity, has two operating segments, Pizza and Desserts, that meet none of the 10% tests. They have similar long-term gross margins and sell similar frozen foods to grocery chains through the same independent distributors. Pizza's products are made in bakeries and Desserts' in dairy plants, and their regulators differ. Panda's reportable segments already exceed the 75% test. Which of the following describes how Panda may report Pizza and Desserts?

- [o] It may combine them, since they share a majority of the criteria
  > Segments that each fall below all the thresholds may be combined into one reportable segment if they have similar economic characteristics and share a majority of the five criteria. Pizza and Desserts share three: products, customers, and distribution methods.
- It may not combine them, since they differ in two of the criteria
  > This applies the aggregation rule, which requires similarity in each of the five criteria. Segments that fall below all the thresholds need to share only a majority of them.
- It must combine them, since they share a majority of the criteria
  > Combining small segments is an option, not a requirement. Panda may instead leave Pizza and Desserts in all other, or report either one separately if management believes the information would be useful.
- It may combine them only if together they meet a 10% test
  > Nothing requires the combined segment to pass a 10% test. Combining small segments that meet the criteria produces a reportable segment.

Operating segments that meet none of the 10% tests may be combined into a reportable segment only if they have similar economic characteristics and share a majority of the five aggregation criteria: products and services, production processes, type or class of customer, distribution methods, and regulatory environment. Pizza and Desserts have similar margins and match on products (frozen foods), customers (grocery chains), and distribution (the same distributors), three of the five, so Panda may combine them. They could not be aggregated under the general rule, which requires similarity in all five, because their production processes and regulators differ. Because the 75% test is already met, nothing requires Panda to report either segment.

</MultipleChoice>

### Changes in Reportable Segments {/* #changes-in-reportable-segments */}

<Picture name="calendar" />

The tests are applied every year, so a segment can cross a threshold in either direction, and a company can reorganize the way it manages its business. ASC 280 handles each case so that the years presented stay comparable:

- **A segment drops below the thresholds.** If an operating segment was reportable in the immediately preceding period and management judges it to be of continuing significance, the company keeps reporting it separately in the current period, even though it meets none of the tests.
- **A segment newly meets a threshold.** If an operating segment becomes reportable in the current period because of the quantitative tests, the company restates the prior-period segment data it presents for comparison to show that segment separately, even though it met no test in those periods, unless restating is impracticable.
- **The company reorganizes.** If a change in the company's internal structure changes the composition of its reportable segments, the company recasts the segment information for earlier periods, including interim periods, unless that is impracticable, and discloses whether it has done so. If it does not recast, then in the year of the change it discloses the current period's segment information under both the old basis and the new basis, unless that too is impracticable.

Information is impracticable to present when it is not available and the cost to develop it would be excessive.

For example, Bear Co.'s Outdoor segment met none of the tests in Years 1 and 2 and was included in all other. In Year 3 its revenue passes the 10% threshold. Bear's Year 3 annual report, which presents income statements for three years, shows Outdoor as a separate segment for Years 1, 2, and 3.

<MultipleChoice id="MCQ-BAR-00789">

Bear Co., a public entity, reported its Marine segment as reportable in Year 1. In Year 2, a long strike left Marine meeting none of the 10% tests, and the external revenue of Bear's other reportable segments was 92% of consolidated revenue. Management expects Marine to recover in Year 3 and judges it to be of continuing significance. How should Bear report Marine in its Year 2 segment note?

- In all other, since it meets none of the 10% tests
  > This applies the tests as if each year stood alone. A segment that was reportable in the immediately preceding period and that management judges to be of continuing significance is still reported separately.
- In all other, with Year 1 restated to put it there too
  > Restatement runs the other way: prior periods are restated to show a newly reportable segment separately. Nothing moves a segment of continuing significance into all other.
- Separately, only if it is needed to reach the 75% level
  > The 75% test is one way a small segment becomes reportable, but not the only one. Bear's other segments already exceed 75%, and Marine stays separate because of its continuing significance.
- [o] Separately, as a segment of continuing significance
  > Marine was reportable in Year 1, the immediately preceding period, and management judges it to be of continuing significance, so Bear continues to report it separately in Year 2.

When a segment that was reportable in the immediately preceding period falls below all the thresholds, the company continues to report it separately if management judges it to be of continuing significance. Marine was reportable in Year 1 and is expected to recover, so Bear reports it separately in Year 2, and its Year 1 and Year 2 segment information stay comparable. The 75% test does not change the answer: it can add segments to the reportable ones, but it does not remove a segment reported for its continuing significance.

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-00790">

At the start of Year 3, Polar Inc. reorganizes, and its chief operating decision maker (CODM) now reviews three product segments, Software, Hardware, and Services, in place of two geographic segments. Each product segment meets a 10% test. Polar's Year 3 annual report presents income statements for Years 1, 2, and 3, and the earlier years can be recast at reasonable cost. How should Polar present the segment information for Years 1 and 2?

- [o] Recast to the three product segments, with that fact disclosed
  > When a reorganization changes the composition of the reportable segments, the earlier periods are recast to the new structure unless that is impracticable, and the company discloses that it has recast them.
- As originally reported, by the two geographic segments
  > This treats the reorganization prospectively. Segment information for earlier periods is recast so that all three years are presented on the same basis.
- As originally reported, with Year 3 also shown on the old basis
  > Showing the current year under both the old and the new bases is the fallback when recasting is impracticable. Here the information is available at reasonable cost, so Polar recasts.
- Recast to the product segments for Year 2 only
  > Recasting covers all the earlier periods presented, including interim periods, not only the immediately preceding year.

A change in internal structure that changes the composition of the reportable segments calls for recasting the segment information for earlier periods, including interim periods, unless that is impracticable, along with a disclosure of whether the company recast. Only when recasting is impracticable does the company instead show the current year's information under both the old and the new bases. Polar can recast at reasonable cost, so its Year 3 note shows Software, Hardware, and Services for all three years.

</MultipleChoice>

---

## Required Segment Disclosures {/* #required-segment-disclosures */}

### Significant Segment Expenses and Expanded Disclosures {/* #updated-requirements-asu-2023-07 */}

<Picture name="receipts" />

Expanded segment disclosure rules under **ASC 280** focus on giving investors visibility into each segment's major expenses. The 10% tests, the 75% test, and the aggregation criteria did not change. The main requirements:

- **Significant segment expenses.** For each reportable segment, the company discloses the significant expense categories and amounts that are **regularly provided to the CODM** and included in segment profit or loss.
- **Other segment items.** For each reportable segment, the company discloses the difference between segment revenue, less the significant expenses, and segment profit or loss, with a qualitative description of what it includes.
- **Interim reporting.** All the annual disclosures about segment profit or loss and assets are now required in **interim** periods too, and the significant expense and other segment item disclosures apply annually and in interim periods.
- **More than one profit measure.** If the CODM uses more than one measure of segment profit or loss, the company may report more than one, but at least one must be the measure **most consistent with GAAP** as applied in the consolidated statements.
- **The CODM.** The company discloses the CODM's **title and position** and explains how the CODM uses the reported measures to assess performance and allocate resources.
- **Single-segment entities.** A public entity with only **one** reportable segment must provide all of the segment disclosures, including the new ones.

For example, Polar Inc.'s CODM, its chief executive officer, receives monthly reports for the Software segment showing employee compensation and cloud hosting costs separately. Its segment note for Software might show:

| Software segment | Amount |
| --- | ---: |
| Revenue | \$900,000 |
| Less: employee compensation | (400,000) |
| Less: cloud hosting | (150,000) |
| Less: other segment items (rent, travel, and other operating costs) | (50,000) |
| **Segment operating income** | **\$300,000** |

<MultipleChoice id="MCQ-BAR-00791">

Polar Inc., a public entity, reports segment operating income as its measure of segment profit. Monthly reports to its chief operating decision maker (CODM) show the Cloud segment's cost of revenue and employee compensation separately. Cloud's other operating costs, mainly rent and travel, are included in segment operating income but not reported separately. A \$150,000 allocation of corporate overhead is not included. For Year 2, Cloud reported:

| Cloud segment | Amount |
|---|---:|
| Revenue | \$3,000,000 |
| Cost of revenue | 1,200,000 |
| Employee compensation | 700,000 |
| Segment operating income | 800,000 |

Under the expanded segment disclosure requirements, what amount should Polar disclose as other segment items for Cloud?

- \$0
  > This assumes costs not regularly provided to the CODM drop out of the disclosure. Other segment items exist to bridge from revenue less the significant expenses to segment profit, so they include those costs.
- [o] \$300,000
  > Revenue of \$3,000,000 less the significant expenses of \$1,900,000 is \$1,100,000, and segment operating income is \$800,000, so other segment items are \$300,000.
- \$450,000
  > This adds the \$150,000 corporate overhead allocation. That allocation is not included in segment operating income, so it is not part of the bridge to that measure.
- \$1,100,000
  > This is revenue less the significant expenses. Other segment items are the difference between that amount and segment profit or loss.

Significant segment expenses are the categories regularly provided to the CODM and included in segment profit or loss: cost of revenue (\$1,200,000) and employee compensation (\$700,000). Other segment items are the difference between revenue less those expenses and segment operating income: \$3,000,000 - \$1,900,000 - \$800,000 = \$300,000, which is the rent, travel, and other operating costs, described qualitatively in the note. The corporate overhead allocation falls outside the segment measure, so it appears in the reconciliation to consolidated income, not in other segment items.

```drawing
id: FIG-BAR-01429
# What the CODM's reports do not name is still a cost
text: A bar. Cloud's revenue: $3,000,000: $1,200,000 (cost of revenue), $700,000 (compensation), $800,000 (segment income) and $300,000 (other).
stack max=3000000 Cloud's revenue: $3,000,000
- gray 1200000 $1,200,000 ;; Cost of revenue
- gray 700000 $700,000 ;; Compensation
- dark 800000 $800,000 ;; Segment income
- green 300000 $300,000 ;; Other
```

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-00792">

Grizzly Inc., a public entity, manages its business as a single operating segment. Its chief executive officer, the chief operating decision maker (CODM), reviews consolidated net income and receives monthly reports that show cost of sales and selling expenses separately. Under the expanded segment disclosure requirements, which of the following is true of Grizzly's segment disclosures?

- It is exempt, because it has only one reportable segment
  > A public entity with a single reportable segment is not exempt. The expanded requirements state that it must provide all of the segment disclosures.
- [o] It provides all segment disclosures, including significant expenses
  > A public entity with one reportable segment must provide all of the segment disclosures, including the significant segment expenses regularly provided to the CODM, here cost of sales and selling expenses.
- It provides only entity-wide disclosures, such as major customers
  > Entity-wide disclosures are required, but they are not enough. A single-segment entity also discloses its measure of segment profit or loss, significant expenses, and the other segment disclosures.
- It discloses significant expenses annually but not in interim periods
  > The significant expense and other segment item disclosures apply in interim periods as well as annually.

The expanded segment disclosures apply in full to a public entity with only one reportable segment. Grizzly discloses its measure of segment profit or loss (here consolidated net income), the significant expense categories regularly provided to the CODM (cost of sales and selling expenses), other segment items, the CODM's title and position, and how the CODM uses the measure, in both annual and interim periods.

</MultipleChoice>

### The Full Set of Disclosures {/* #the-full-set-of-disclosures */}

| Category | What is disclosed |
| --- | --- |
| **General information** | The factors used to identify reportable segments (including whether segments have been aggregated), the types of products and services each segment sells, and the title and position of the CODM |
| **Profit or loss and assets** | A measure of profit or loss and total assets for each reportable segment. Also, when included in the measure reviewed by the CODM or otherwise regularly provided to the CODM: revenues from external customers, intersegment revenues, interest revenue and expense, depreciation and amortization, income tax expense, equity in the income of equity method investees, and significant noncash items. Plus the significant expense categories and other segment items described above |
| **Measurement** | How segment profit or loss and assets are measured, and how the CODM uses the measures |
| **Reconciliations** | Segment totals reconciled to consolidated revenue, profit or loss (before income taxes), assets, and other significant items |
| **Entity-wide disclosures** | Revenue by product or service; revenue and long-lived assets by geographic area (domestic and foreign); and **major customers** |

The **major customer** disclosure applies when revenue from a single external customer is **10% or more** of total revenue. The company discloses that fact, the amount of revenue from each such customer, and the segment or segments reporting it, but it does not have to name the customer. A group of entities under common control counts as one customer, and so do the federal government, a state government, a local government (a county or city, for example), and a foreign government, each on its own. So if Polar Inc. earns 12% of its revenue from various agencies of the federal government, it must disclose that the federal government is a major customer, the amount, and which segments report the sales.

<MultipleChoice id="MCQ-BAR-00793">

Polar Inc., a public entity, reported total revenue of \$50,000,000 for Year 2. Its largest customers were:

| Customer | Revenue |
|---|---:|
| Kodiak Corp. | \$3,000,000 |
| Sloth Security, a subsidiary of Kodiak Corp. | 2,500,000 |
| U.S. Department of Defense | 2,000,000 |
| U.S. Department of Energy | 2,000,000 |
| U.S. Department of Transportation | 2,000,000 |
| A state government | 4,500,000 |
| A national retailer | 4,000,000 |

No other customer provided more than \$1,000,000. What total revenue must Polar disclose as revenue from major customers?

- \$0
  > This treats each company and each federal agency as a separate customer, none of which reaches \$5,000,000. A group of entities under common control is one customer, and so is the federal government.
- \$6,000,000
  > This counts the federal government but treats Kodiak and its subsidiary as two customers. Entities under common control are one customer, and together they provide \$5,500,000.
- [o] \$11,500,000
  > The federal government (\$6,000,000) and the Kodiak group (\$5,500,000) each provide at least 10% of revenue, or \$5,000,000.
- \$16,000,000
  > This combines the state government with the federal agencies. Each level of government is a separate customer, and the state's \$4,500,000 is below 10% of revenue.

A major customer is a single external customer that provides 10% or more of total revenue, here \$5,000,000. Entities under common control count as one customer, so Kodiak and Sloth Security together provide \$5,500,000. Each level of government (federal, state, local, or foreign) counts as one customer, so the three federal agencies together provide \$6,000,000, while the state government (\$4,500,000) and the retailer (\$4,000,000) fall short. Polar discloses the revenue from each major customer and the segments that report it, but it does not have to name the customers.

```drawing
id: FIG-BAR-01430
# Add up the buyers that count as one customer
text: Bars to compare. Kodiak group: $5,500,000: $3,000,000 (Kodiak), $2,500,000 (Sloth Security) and 10%. The federal government: $6,000,000: $2,000,000 (Defense), $2,000,000 (Energy) and $2,000,000 (Transportation).
stack max=6000000 Kodiak group: $5,500,000
- green 3000000 $3,000,000 ;; Kodiak
- green 2500000 $2,500,000 ;; Sloth Security
- (mark) 5000000 10%
stack max=6000000 The federal government: $6,000,000
- green 2000000 $2,000,000 ;; Defense
- green 2000000 $2,000,000 ;; Energy
- green 2000000 $2,000,000 ;; Transportation
- (mark) 5000000
```

</MultipleChoice>

### Measuring and Reconciling Segment Amounts {/* #measuring-and-reconciling-segment-amounts */}

<Picture name="boss" />

Segment amounts follow the management approach too. Each amount reported for a segment is the measure reported to the CODM, even when it differs from the way GAAP is applied in the consolidated statements. Adjustments and eliminations made in preparing the consolidated statements, and allocations of corporate revenues, expenses, gains, and losses, are included in segment profit or loss only if they are included in the measure the CODM uses. Likewise, a segment's assets include only the assets in the CODM's measure, and any amounts that are allocated must be allocated on a reasonable basis. So if the CODM reviews segment inventory at FIFO while the consolidated balance sheet uses LIFO, the segment note reports FIFO amounts.

The reconciliations close the gap. The company reconciles the reportable segments' totals to consolidated revenue, to consolidated income before income taxes and discontinued operations, to consolidated assets, and to the consolidated amount of every other significant item it discloses, identifying and describing each significant reconciling item. The "all other" category appears on its own line, separate from the other reconciling items.

<Picture name="head-office-not-included" />

For example, Bear Co.'s reportable segments earned \$900,000 of segment profit, and its other operating segments earned \$60,000. The CODM's measure leaves out corporate headquarters expenses and interest expense, and consolidation eliminates the profit on intersegment sales still in ending inventory:

| Reconciliation of segment profit | Amount |
| --- | ---: |
| Total profit of reportable segments | \$900,000 |
| All other | 60,000 |
| Unallocated corporate expenses | (250,000) |
| Interest expense | (80,000) |
| Elimination of intersegment profit in inventory | (30,000) |
| **Consolidated income before income taxes** | **\$600,000** |

```drawing
id: FIG-BAR-00167
# The segments leave out costs that Bear still has
text: Bear Co.'s segments earned $960,000 in all, $900,000 in the reportable segments and $60,000 in the others. Of that, $250,000 goes to corporate expenses, $80,000 to interest, and $30,000 is profit on sales between segments. That leaves $600,000 of income before taxes.
stack max=960000 Profit of all the segments: $960,000
- green 600000 $600,000 ;; Income before taxes
- dark 250000 $250,000 ;; Corporate // expenses
- gray 110000 $110,000 ;; Interest, and sales // between segments
[phone]
stack max=960000 Profit of all the segments: $960,000
- green 600000 $600,000 ;; Income before taxes
- dark 250000 $250,000 ;; Corporate expenses
- gray 80000 $80,000 ;; Interest
- gray 30000 $30,000 ;; Sales between segments
```

<MultipleChoice id="MCQ-BAR-00794">

Kodiak Corp., a public entity, measures inventory at LIFO in its consolidated balance sheet. Its chief operating decision maker (CODM) reviews segment assets with inventory measured at FIFO, and Kodiak records its \$400,000 LIFO reserve only at the corporate level. Which of the following describes how Kodiak should report segment assets in its segment note?

- At FIFO, with no reconciliation to consolidated assets
  > FIFO is the right measure, but the total of the segments' assets must be reconciled to consolidated assets, with each significant reconciling item identified.
- [o] At FIFO, with the LIFO reserve as a reconciling item
  > Segment assets are reported as the CODM measures them, at FIFO. The \$400,000 LIFO reserve is a significant reconciling item between total segment assets and consolidated assets.
- At FIFO, with the LIFO reserve shown in all other
  > The all other category holds the operating segments that are not reportable. A consolidation adjustment such as the LIFO reserve is a separate reconciling item.
- At LIFO, the basis used in the consolidated balance sheet
  > Segment amounts follow the CODM's measure, not the basis used in the consolidated statements, and Kodiak's CODM reviews inventory at FIFO.

Each segment amount is the measure reported to the CODM, and adjustments made in preparing the consolidated statements are included in segment amounts only if the CODM's measure includes them. Kodiak's CODM reviews inventory at FIFO, so segment assets are reported at FIFO. The reconciliation of total segment assets to consolidated assets then shows the \$400,000 LIFO reserve as a reconciling item, on a line separate from the all other category.

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-00795">

Grizzly Inc., a public entity, has three reportable segments. Their operating profit, the measure its chief operating decision maker (CODM) uses, totaled \$2,400,000 for Year 2, after \$600,000 of depreciation. Grizzly's other operating segments earned \$150,000. The CODM's measure leaves out \$300,000 of interest expense and \$500,000 of unallocated corporate expenses, and consolidation eliminates \$100,000 of profit on intersegment sales still in ending inventory. Income tax expense was \$420,000. What amount should the reconciliation in Grizzly's segment note show as consolidated income before income taxes?

- \$1,230,000
  > This subtracts the \$420,000 of income tax expense, which reconciles to net income. The reconciliation ends with consolidated income before income taxes.
- \$1,500,000
  > This leaves out the \$150,000 earned by the operating segments that are not reportable. The all other category is part of the reconciliation, on its own line.
- [o] \$1,650,000
  > Total segment profit of \$2,400,000 plus \$150,000 from all other, less interest of \$300,000, corporate expenses of \$500,000, and the \$100,000 intersegment profit elimination, is \$1,650,000.
- \$1,750,000
  > This skips the elimination of the \$100,000 of intersegment profit still in inventory. Segment profit includes that profit, but consolidated income does not.

The reconciliation starts with the reportable segments' total profit, adds the all other category, and then applies each reconciling item: \$2,400,000 + \$150,000 - \$300,000 - \$500,000 - \$100,000 = \$1,650,000. Depreciation is already deducted in segment operating profit, so it is not a reconciling item, and income tax expense falls below the amount being reconciled to.

</MultipleChoice>

---

## Summary {/* #summary */}

| Topic | Key point |
| --- | --- |
| Regulation S-X | Form, content, and periods of the financial statements: two years of balance sheets, three years of the other statements (two for smaller reporting companies) |
| Regulation S-K | Nonfinancial-statement disclosures: business, risk factors, cybersecurity (Item 106), MD&A, market risk, compensation, governance |
| MD&A | Liquidity and capital resources, results of operations, and critical accounting estimates, through the eyes of management |
| XBRL | XML-based tagging; Inline XBRL makes one document readable by people and machines; FASB maintains the U.S. GAAP taxonomy |
| Operating segment | Earns revenues and incurs expenses, reviewed regularly by the CODM, with discrete information |
| Aggregation | Similar economics and similar in all five qualitative areas |
| 10% tests | Revenue, absolute profit or loss (against the greater of total profits or total losses), and assets; meeting any one makes a segment reportable |
| 75% test | Reportable segments' external revenue must be at least 75% of consolidated revenue |
| Segment expense disclosures (ASC 280) | Significant segment expenses, other segment items, interim disclosures, CODM title, and full disclosures for single-segment entities |
| Major customer | 10% or more of revenue; disclose the amount and segment, not the name |

## Review Questions {/* #review-questions */}

These questions review the whole chapter. Some combine rules from more than one section.

<MultipleChoice id="MCQ-BAR-00796">

Panda Industries, a large accelerated filer whose fiscal year ends December 31, files its Form 10-Q for the quarter ended June 30, Year 3. Its business is not seasonal. Its most recent Form 10-K presented balance sheets at December 31, Year 2 and Year 1. Under Regulation S-X, as of which dates must the 10-Q present balance sheets?

- [o] June 30, Year 3, and December 31, Year 2
  > Article 10 requires a balance sheet at the end of the most recent fiscal quarter and one at the end of the preceding fiscal year.
- June 30, Year 3, and March 31, Year 3
  > This compares the balance sheet with the end of the preceding quarter. The comparative balance sheet in a 10-Q is the one at the end of the preceding fiscal year.
- June 30, Year 3, and June 30, Year 2
  > This applies the income statement's comparison with the same period of the preceding year. A balance sheet at the prior-year quarter-end is needed only to understand seasonal fluctuations, and Panda's business is not seasonal.
- June 30, Year 3; December 31, Year 2; and December 31, Year 1
  > This carries both of the 10-K's year-end balance sheets into the 10-Q. Beside the current quarter-end balance sheet, Article 10 requires only the one at the end of the preceding fiscal year.

Under Article 10 of Regulation S-X, a Form 10-Q presents an interim balance sheet at the end of the most recent fiscal quarter and a balance sheet at the end of the preceding fiscal year, here June 30, Year 3, and December 31, Year 2. A balance sheet at the same quarter-end a year earlier is added only when it is needed to understand seasonal fluctuations. The second year-end balance sheet in the 10-K is an annual requirement under Article 3 and does not carry into the quarterly report.

```drawing
id: FIG-BAR-01431
# The quarter-end now, and the last year-end
text: A timeline. December 31, Year 1: Only in the 10-K. June 30, Year 2: Only if seasonal. December 31, Year 2: In the 10-Q. June 30, Year 3: In the 10-Q.
timeline 0..18
- 0 w=420 December 31, Year 1 ;; Only in the 10-K
- 6 w=420 June 30, Year 2 ;; Only if seasonal
- 12 w=420 __December 31, Year 2__ ;; In the 10-Q
- 18 w=420 __June 30, Year 3__ ;; In the 10-Q
```

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-00797">

Grizzly Inc., an SEC registrant, is preparing the management's discussion and analysis (MD&A) section of its annual report on Form 10-K. Which of the following is most likely a critical accounting estimate that Grizzly should discuss in MD&A?

- Useful lives of office furniture, an immaterial share of its assets
  > Useful lives are estimates, but a critical accounting estimate must also have had, or be reasonably likely to have, a material effect. Immaterial office furniture does not qualify.
- Fair value of equity securities, taken from quoted market prices
  > A fair value read from quoted prices in an active market involves little estimation uncertainty, so it is not a critical accounting estimate.
- Its choice of the FIFO method, applied consistently for years
  > Choosing FIFO is an accounting policy, not an estimate. Critical accounting estimates are estimates that involve a significant level of uncertainty.
- [o] Material warranty costs on a new product with no claims history
  > With no claims history, the warranty estimate involves a significant level of uncertainty, and it is material, so it meets both parts of the definition.

Regulation S-K Item 303 requires MD&A to discuss critical accounting estimates: estimates that involve a significant level of estimation uncertainty and have had or are reasonably likely to have a material effect on financial condition or results of operations, with why they are uncertain and how sensitive they are. Warranty costs on a new product with no claims history meet both tests. The furniture estimate is immaterial, quoted market prices involve little uncertainty, and a policy choice such as FIFO is not an estimate at all.

```drawing
id: FIG-BAR-01432
# Critical means uncertain and material
text: Questions in order. Is it an estimate? If no: The choice of FIFO. Is it very uncertain? If no: Quoted market prices. Is it material? If no: The furniture's useful lives. At the end: Critical: the new warranty costs.
fork
- Is it an estimate? | No > The choice of FIFO
- Is it very uncertain? | No > Quoted market prices
- Is it material? | No > The furniture's useful lives
- (end) Critical: the new warranty costs
```

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-00798">

Polar Inc. presents a line item in its income statement that no element in the U.S. GAAP Financial Reporting Taxonomy describes. Every other amount in its financial statements matches a standard element. How should Polar tag the line item in its Inline XBRL filing?

- Leave the amount untagged, since no standard element fits
  > The SEC requires tagging of the financial statements, notes, and cover page, so an amount on the face of the income statement cannot be left untagged.
- [o] Create an extension element that defines the item
  > When no standard element fits a concept, the filer may create an extension element. Polar uses standard elements for everything else, so its data stay as comparable as possible with other filers'.
- Use the closest standard element, though its meaning differs
  > Standard elements are preferred only when they fit. Tagging the item with an element that means something else would misdescribe the data to anyone who uses it.
- Wait for the FASB to add an element, then tag the amount
  > The FASB maintains the taxonomy, but filers do not need it to add an element before they can tag a concept the taxonomy lacks. An extension element fills the gap in the current filing.

XBRL tags come from the FASB's U.S. GAAP Financial Reporting Taxonomy, and filers should use its standard elements whenever one fits, so that their data stay comparable with other filers'. When no standard element fits, the filer creates an extension element for that concept. The SEC requires the financial statements, notes, and cover page to be tagged, so the amount cannot simply be left untagged.

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-00799">

Grizzly Inc., a public entity, has six operating segments, and all of their revenue is from external customers. Camping East and Camping West have similar economic characteristics and are similar in all five qualitative areas, and Grizzly chooses to aggregate them. For Year 2:

| Segment | Revenue | Profit (loss) | Assets |
|---|---:|---:|---:|
| Apparel | \$4,500,000 | \$900,000 | \$9,000,000 |
| Footwear | 3,100,000 | 600,000 | 5,500,000 |
| Equipment | 900,000 | (1,000,000) | 1,800,000 |
| Camping East | 600,000 | 80,000 | 1,400,000 |
| Camping West | 500,000 | 40,000 | 1,200,000 |
| Fishing | 400,000 | 100,000 | 1,100,000 |

How many reportable segments does Grizzly have?

- 2
  > This requires a segment to meet all three 10% tests, as only Apparel and Footwear do. Meeting any one test is enough, so Equipment and the aggregated Camping segment are reportable too.
- 3
  > This applies the 10% tests to Camping East and Camping West one at a time, and neither meets a test alone. Aggregation comes before the tests, and the combined Camping segment meets the revenue and assets tests.
- [o] 4
  > Apparel, Footwear, Equipment, and the aggregated Camping segment each meet at least one 10% test. Fishing meets none.
- 5
  > This sets the profit or loss threshold at 10% of the net result of \$720,000, or \$72,000, which Fishing's \$100,000 profit meets. The base is the greater of combined profits or combined losses, so the threshold is \$172,000.

Grizzly aggregates Camping East and Camping West before applying the tests, so it tests five segments. The thresholds are 10% of combined revenue of \$10,000,000, or \$1,000,000; 10% of the greater of combined profits (\$1,720,000) or combined losses (\$1,000,000), or \$172,000; and 10% of combined assets of \$20,000,000, or \$2,000,000. Apparel and Footwear meet all three tests, and Equipment's \$1,000,000 loss meets the profit or loss test. Camping, with revenue of \$1,100,000 and assets of \$2,600,000, meets two tests, though its \$120,000 profit falls short. Fishing meets none. The four reportable segments have \$9,600,000 of the \$10,000,000 of revenue, more than 75%, so no other segment must be added.

```drawing
id: FIG-BAR-01433
# Neither camping segment passes alone, but together they do
text: A bar. Camping East and West: $1,100,000 of revenue: $600,000 (Camping East), $500,000 (Camping West) and 10%.
stack max=1100000 Camping East and West: $1,100,000 of revenue
- gray 600000 $600,000 ;; Camping East
- green 500000 $500,000 ;; Camping West
- (mark) 1000000 10%
```

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-00800">

Polar Inc., a public entity, included its Training segment in all other in Year 1, when it met none of the 10% tests. For Year 2, Training's revenue was \$1,300,000, of which \$300,000 came from other Polar segments, and the combined revenue of all operating segments, including intersegment sales, was \$12,000,000. Training's profit and assets were below the thresholds. The data to restate Year 1 are available at little cost. How should Polar present Training in its Year 2 segment note, which also covers Year 1?

- In all other for both years
  > This tests only Training's \$1,000,000 of external revenue. The revenue test includes intersegment sales, so Training's \$1,300,000 meets the \$1,200,000 threshold.
- [o] Separately for both years
  > Training meets the revenue test in Year 2, so it is reportable, and the Year 1 comparative data are restated to show it separately, even though it met no test in Year 1.
- Separately for both years, only if management elects to
  > Training meets the revenue test, so reporting it is required, not elective. Management's option to report a segment separately applies to segments that meet none of the tests.
- Separately for Year 2, and in all other for Year 1
  > This leaves the comparative year as originally reported. When a segment becomes reportable because of the quantitative tests, prior-period data are restated to show it separately unless that is impracticable.

The revenue threshold is 10% of the combined revenue of all operating segments, including intersegment sales: 10% × \$12,000,000 = \$1,200,000. Training's revenue, also including intersegment sales, is \$1,300,000, so Training is a reportable segment in Year 2, though its profit and assets fall short; meeting one test is enough. Because it became reportable through the quantitative tests, Polar restates the Year 1 comparative data to show Training separately, which is practicable here.

```drawing
id: FIG-BAR-01434
# Sales to other segments take Training over the line
text: A bar. Training's revenue: $1,300,000: $1,000,000 (outside customers), $300,000 (other segments) and 10%.
stack max=1300000 Training's revenue: $1,300,000
- gray 1000000 $1,000,000 ;; Outside customers
- green 300000 $300,000 ;; Other segments
- (mark) 1200000 10%
```

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-00801">

Kodiak Corp., a public entity, has three divisions, each an operating segment. Its board of directors approves the annual budget. Each month, an executive committee of the chief executive, financial, and operating officers reviews each division's results, in reports that the chief financial officer's staff prepares, and allocates capital and staff among the divisions. Under the expanded segment disclosure requirements, which of the following must Kodiak disclose about its chief operating decision maker (CODM)?

- The board of directors as CODM, since it approves the budget
  > Approving an annual budget is not the same as regularly reviewing segment results to allocate resources and assess performance. The executive committee does that each month.
- The chief financial officer as CODM, since that office prepares the reports
  > The CODM is the person or group that uses the segment reports to allocate resources and assess performance, not the one whose staff prepares them.
- Nothing, since a committee cannot serve as the CODM
  > The CODM can be a group, such as an executive committee, as well as an individual. Kodiak must still identify it and explain how it uses the reported measures.
- [o] The executive committee as CODM, and how it uses the reported measures
  > The executive committee regularly reviews the divisions' results to allocate resources and assess performance, so it is the CODM. Kodiak identifies it and explains how it uses the reported measures.

The CODM is a function, not a title: the person or group that allocates resources to the operating segments and assesses their performance. Kodiak's executive committee does both each month, so it is the CODM, even though the board approves the budget and the chief financial officer's staff prepares the reports. The expanded segment disclosures require Kodiak to identify its CODM, here the executive committee, and to explain how the CODM uses the reported measures of segment profit or loss to assess performance and allocate resources.

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-00802">

Panda Industries, a public entity, has a chief operating decision maker (CODM) who uses both adjusted EBITDA and segment operating income to assess performance and allocate resources. Of the two, segment operating income is more consistent with the measurement principles in Panda's consolidated financial statements. Under the expanded segment disclosure requirements, which of the following describes Panda's reporting of segment profit?

- [o] It must report operating income and may add adjusted EBITDA
  > When the CODM uses more than one measure, the company may report more than one, but at least one must be the measure most consistent with GAAP as applied in the consolidated statements, here segment operating income.
- It may report either measure alone, at its own choice
  > Reporting adjusted EBITDA alone would leave out the measure most consistent with GAAP, which must be among the measures reported.
- It must report both measures, since the CODM uses each of them
  > Reporting additional measures is permitted, not required. Panda meets the requirement by reporting segment operating income alone.
- It must report each segment's net income, measured under GAAP
  > Under the management approach, segment profit or loss is the measure the CODM uses. Nothing requires a segment net income figure measured as in the consolidated statements.

Under the expanded segment disclosures, a company whose CODM uses more than one measure of segment profit or loss may report more than one, but at least one reported measure must be the one most consistent with the measurement principles used in the consolidated financial statements. Panda must report segment operating income and may also report adjusted EBITDA. Either way, the reported measures come from what the CODM uses, not from a segment net income figure prepared as in the consolidated statements.

</MultipleChoice>
