---
chapter: bar-public-company-reporting-topics
---

## regulation-s-x-vs-s-k
title: Regulation S-X vs. Regulation S-K
section: regulation-s-x-the-financial-statements

What does each of the SEC's Regulation S-X and Regulation S-K govern in a public company's filings?

???

- **Regulation S-X:** the form and content of the **financial statements**, their notes, and the periods presented.
- **Regulation S-K:** the **nonfinancial-statement** disclosures around them, such as the business description, risk factors, MD&A, and executive compensation.

S-X governs the numbers, and S-K the words.

## annual-statement-periods
title: Periods in an annual SEC filing
section: regulation-s-x-the-financial-statements

In an annual SEC filing, how many years does a public company present of each financial statement, and what may a smaller reporting company do instead?

???

- **Balance sheet:** two years.
- **Income, comprehensive income, cash flows, and changes in stockholders' equity:** three years.

A smaller reporting company may present **two years of each**.

## form-10-q-assurance
title: Assurance on interim statements
section: interim-financial-statements-article-10

What must an independent accountant do with the interim financial statements before a public company files its Form 10-Q?

???

**Review** them. They need not be audited, and they may be condensed, with shortened notes, because readers are presumed to have the latest audited annual statements.

## form-10-q-balance-sheets
title: Balance sheets in a Form 10-Q
section: interim-financial-statements-article-10

A calendar-year public company files its Form 10-Q for the quarter ended June 30, Year 2. As of which two dates does it present balance sheets?

???

**June 30, Year 2, and December 31, Year 1.** The comparative is the last fiscal year-end, not June 30, Year 1, which is added only when needed to understand seasonal swings in financial condition.

## form-10-q-flow-statements
title: Income and cash flow periods in a 10-Q
section: interim-financial-statements-article-10

In a Form 10-Q, which periods do the income statement and the statement of cash flows cover?

???

- **Income statement:** the most recent quarter **and** the year to date.
- **Statement of cash flows:** the year to date **only**.

Each is shown with the same period of the preceding year.

## regulation-s-k-cybersecurity
title: Cybersecurity disclosures
section: regulation-s-k-everything-around-the-financial-statements

What does Regulation S-K require a public company to disclose each year about cybersecurity, and where is a material cybersecurity incident reported?

???

**Annually, on Form 10-K:** its processes for assessing and managing cybersecurity risks, the board's oversight, and management's role.

**A material incident:** on **Form 8-K**.

## mda-content
title: Main topics of MD&A
section: mda-item-303

What three main areas does management's discussion and analysis (MD&A) in an SEC filing cover?

???

1. **Liquidity and capital resources**, including material cash requirements
2. **Results of operations**
3. **Critical accounting estimates**

Its emphasis is on known trends, events, and uncertainties reasonably likely to affect the future.

## critical-accounting-estimates
title: Critical accounting estimates
section: mda-item-303

What two features make an estimate a critical accounting estimate in SEC MD&A?

???

1. It involves a **significant level of uncertainty**.
2. It has had, or is reasonably likely to have, a **material effect**.

MD&A explains why the estimate is uncertain and how sensitive it is.

## inline-xbrl
title: Inline XBRL
section: xbrl

What is Inline XBRL, and what does it replace?

???

XBRL tags **embedded directly in the HTML filing**, so one document can be read by people in a browser and by software. It replaces a human-readable filing plus a separate XBRL exhibit.

The SEC requires it for the financial statements, notes, and cover page.

## xbrl-taxonomy
title: XBRL taxonomy and extensions
section: xbrl

In XBRL, what is a taxonomy, who maintains the one for U.S. GAAP, and when may a company create an extension element?

???

A **taxonomy** is a dictionary of standardized elements. The **FASB** maintains the U.S. GAAP Financial Reporting Taxonomy.

A company may create an extension element **only when no standard element fits**, since extensions make its data harder to compare.

## xbrl-audit-coverage
title: XBRL and the auditor
section: xbrl

Does the auditor's opinion on a public company's financial statements cover the XBRL tagging?

???

**No.** The opinion covers the financial statements themselves, not the tags.

## xbrl-context
title: XBRL fact and context
section: facts-contexts-and-period-types

Two amounts in a filing carry the same Revenues element. What three things in an XBRL fact's context tell software how they differ?

???

1. The reporting **entity**
2. The **period**
3. Any **dimension members**, such as a segment

A numeric fact also has a unit, such as U.S. dollars or shares.

## xbrl-period-type
title: Instant vs. duration
section: facts-contexts-and-period-types

In XBRL, which period type goes with each of these: total assets, net income, and the ending cash balance on the statement of cash flows?

???

- **Total assets:** instant
- **Net income:** duration
- **Ending cash balance:** instant

The period type follows what the amount measures (a point in time or a span of time), not which statement shows it.

## operating-segment-characteristics
title: Operating segment characteristics
section: the-management-approach

What three characteristics make a component of a public entity an operating segment?

???

1. It engages in business activities from which it **may earn revenues and incur expenses**.
2. Its operating results are **regularly reviewed by the chief operating decision maker (CODM)**.
3. **Discrete financial information** is available for it.

## operating-segment-calls
title: Judging operating segments
section: the-management-approach

The CODM regularly reviews discrete results for each of these: (1) corporate headquarters, which earns no revenue, (2) a start-up unit with no revenue yet, and (3) a plant that sells only to other segments. Which can be operating segments?

???

**(2) and (3).** The test is whether a component **may** earn revenue, and sales to other segments count. Headquarters earns no revenue, or only incidental revenue, so it is not an operating segment.

## segment-aggregation-criteria
title: Aggregating operating segments
section: aggregation

Before the 10% tests, two operating segments with similar economic characteristics may be aggregated if they are similar in **each** of which five areas?

???

1. Products and services
2. Production processes
3. Type or class of customer
4. Distribution methods
5. Regulatory environment, if applicable

Aggregation must also be consistent with the objective of segment reporting.

## segment-ten-percent-tests
title: Three 10% segment tests
section: the-quantitative-tests

An operating segment is reportable if it meets any one of three 10% tests. What is each compared with?

???

1. **Revenue** (including intersegment sales): combined revenue of all operating segments.
2. **Profit or loss** (absolute amount): the **greater** of total profits of the profitable segments or total losses of the loss segments.
3. **Assets:** combined assets of all operating segments.

## segment-profit-test-computation
title: Segment profit or loss threshold
section: the-quantitative-tests

Polar Co.'s four segments report profits of \$300,000 and \$100,000 and losses of \$450,000 and \$42,000. What is the threshold for the 10% profit or loss test, and does the \$42,000 loss segment meet it?

???

**\$49,200, and no.** Total profits are \$400,000 and total losses \$492,000. The greater is \$492,000, and \$42,000 is below 10% of it.

Never use the net amount (here, a \$92,000 loss) as the base.

## segment-seventy-five-percent-test
title: 75% segment test
section: the-quantitative-tests

Which segments and which revenue go into the 75% test, and what happens if it is not met?

???

The **external** revenue of the **reportable** segments must total at least 75% of **consolidated revenue**. If it does not, the company adds operating segments, even ones that fail every 10% test, until it does.

Intersegment sales count in the 10% revenue test but not here.

## combining-small-segments
title: Combining segments below the thresholds
section: segments-that-fall-below-the-thresholds

Two operating segments each fail all three 10% tests. They have similar economic characteristics. How many of the five aggregation criteria must they share to be combined into one reportable segment?

???

A **majority** (three of the five). That is looser than ordinary aggregation, which requires similarity in each area, and it is only for segments below all of the thresholds.

## segment-drops-below-thresholds
title: Segment that drops below the tests
section: changes-in-reportable-segments

A segment was reportable last year but meets none of the 10% tests this year. When must the company keep reporting it separately?

???

When management judges it to be of **continuing significance**.

## newly-reportable-segment
title: Newly reportable segment
section: changes-in-reportable-segments

A segment meets a 10% test for the first time this year. What does the company do with the prior-year segment data it presents for comparison?

???

It **restates** the data to show that segment separately, even though the segment met no test in those years, unless restating is impracticable.

## segment-expense-disclosures
title: Segment expense disclosures
section: updated-requirements-asu-2023-07

Which segment expenses must a public entity disclose for each reportable segment, and what goes in "other segment items"?

???

**Significant expense categories** that are **regularly provided to the CODM** and included in segment profit or loss.

**Other segment items** are the difference between segment revenue, less those significant expenses, and segment profit or loss, with a description of what they include.

## single-segment-entity
title: Entity with one reportable segment
section: updated-requirements-asu-2023-07

A public entity has only one reportable segment. Which segment disclosures must it provide?

???

**All of them**, including significant segment expenses and other segment items. Having a single segment is no exemption.

## major-customer
title: Major customer disclosure
section: the-full-set-of-disclosures

At what level of revenue is a customer a major customer in segment reporting, and what must the company disclose?

???

**10% or more** of total revenue from a single external customer. Disclose that fact, the **amount** from each such customer, and the **segments** reporting it. The customer's name is not required.

Entities under common control count as one customer, as does the federal government.

## segment-measurement-basis
title: Basis of segment amounts
section: measuring-and-reconciling-segment-amounts

The CODM reviews a segment's inventory at FIFO, but the consolidated balance sheet uses LIFO. Which amount does the segment note report?

???

**FIFO.** Each segment amount is the measure reported to the CODM, even when it differs from the consolidated statements. The reconciliation to consolidated totals explains the difference.
