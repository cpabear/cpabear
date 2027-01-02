---
uid: aud-audit-data-analytics
description: "Audit data analytics: preparing data, the four kinds of analytics, and acting on outliers and results. Free AUD chapter with practice questions."
---

# Audit Data Analytics

<Picture name="exhibits" />

For most of auditing's history, the auditor looked at a sample because looking at everything was impossible. **Audit data analytics (ADAs)** change that: with the right data and software, the auditor can analyze every transaction in a population, find the handful that look wrong, and focus the work there. This chapter covers what ADAs are and the process for performing them, core data skills (how relational databases are structured, measurement scales, requesting and transforming data), the four categories of analytics, how ADAs are used at each stage of the audit, and how to read and act on the results. The reliability of the underlying data is covered in [Reliability of Data and Information](./reliability-of-data-and-information.md).

---

## What Audit Data Analytics Are {/* #what-audit-data-analytics-are */}

Audit data analytics are techniques for discovering and analyzing **patterns, anomalies, and other useful information** in the data underlying an audit, often across **entire populations**, through analysis, modeling, and visualization. They can be used in risk assessment, tests of controls, substantive procedures, and the overall conclusion.

<Picture name="packages" />

**Example:** The audit team at Bear Co. compares every sales transaction recorded during the year with the shipping records. The analysis flags 47 sales totaling \$218,000 that were recorded with no shipment within 15 days. Instead of hoping a random sample of invoices would hit a cutoff problem, the team now knows exactly which transactions to examine.

The main benefits are broader coverage (100% of transactions instead of a sample), better targeting of audit effort toward the riskiest items, and patterns that manual review would miss. ADAs do not replace judgment: the auditor still decides what to analyze, whether the data can be trusted, and what the results mean.

---

## The ADA Process {/* #the-ada-process */}

The AICPA's guidance describes five steps:

| Step | Activity | Key Questions |
|---|---|---|
| **1. Plan the ADA** | Define the objective, the population, the technique, and what will count as a notable item | What risk or assertion does the analysis address? What data are needed? |
| **2. Access and prepare the data** | Request or extract the data and transform it into a usable form | Where do the data come from? What format are they in? |
| **3. Consider relevance and reliability** | Validate the data before relying on them | Are the data complete and accurate? Could they have been altered? |
| **4. Perform the ADA** | Run the analysis | Is the technique appropriate for the objective? |
| **5. Evaluate the results and conclude** | Investigate notable items and decide whether the objective was met | Is the evidence sufficient and appropriate? Are more procedures needed? |

The planning step is where many analytics go wrong. An analysis without a clear objective produces a list of oddities, not audit evidence. The plan also says, before anyone sees a result, what will count as a notable item. An auditor who decides that afterward is tempted to draw the line wherever the follow-up is easiest.

**Example:** The objective is to find out whether the sales that Grizzly Inc. recorded in Year 2 belong in Year 2. The population is every recorded sale, the technique is to match each sale to its shipment, and a notable item is a sale with no shipment or with one that left after December 31. [Putting It Together](#putting-it-together-auditing-revenue-at-grizzly-inc) follows this plan from start to finish.

<MultipleChoice id="MCQ-AUD-00540">

The audit team at Polar Inc. planned an ADA to find sales without a matching shipment, extracted the sales and shipping tables, and transformed them into a usable form. Under the AICPA's ADA process, which of the following should the team do next?

- Run the matching query on the prepared tables
  > Performing the ADA is the fourth step. Before relying on the data, the team must consider their relevance and reliability.
- [o] Test the data's completeness and accuracy
  > The third step, consider relevance and reliability, validates the data before the team relies on them, for example by agreeing record counts and totals to Polar's system.
- Investigate the sales the query flags as notable
  > Investigating notable items is part of the fifth step, evaluating the results, which comes after the ADA has been performed.
- Decide which assertion the analysis will address
  > That is part of the first step, planning, which the team has already completed by defining the objective.

The AICPA's ADA process has five steps: plan the ADA; access and prepare the data; consider the relevance and reliability of the data; perform the ADA; and evaluate the results and conclude. Polar's team has planned and has accessed and prepared the data, so it now validates the data, asking whether they are complete and accurate and whether they could have been altered, before running the query. Results built on unreliable data are not good audit evidence.

```drawing
id: FIG-AUD-00895
# Polar's team has two steps behind it, and three to go
text: A timeline. Plan. Prepare data. Test the data. Run the query. Conclude. A period: Done. A period: Still to do.
timeline 0..4 pad=60
- 0 w=300 Plan
- 1 w=300 Prepare data
- 2 w=340 __Test the data__
- 3 w=300 Run the query
- 4 w=300 Conclude
- span gray 0..1.5 Done
- span green 1.5..4 Still to do
```

</MultipleChoice>

---

## Working With Data {/* #working-with-data */}

### Relational Databases {/* #relational-databases */}

Most accounting data lives in **relational databases**, which organize data into related tables.

- A **table** holds data about one kind of thing, such as customers, invoices, or products.
- Each row is a **record** (one customer, one invoice).
- Each column is a **field**, also called an **attribute** (customer name, invoice date, amount).
- A **primary key** is a field that uniquely identifies each record in a table, such as the invoice number.
- A **foreign key** is a field in one table that refers to the primary key of another, which is how tables are linked. The customer number on each invoice is a foreign key pointing to the customer table.

<Picture name="customer-cards" />

**Normalization** is the process of organizing tables so that each fact is stored only once. In a normalized design, a customer's address is kept in the customer table, not repeated on every invoice. That reduces redundancy and prevents inconsistencies, such as one invoice showing an old address and another the new one. For the auditor, the practical consequence is that answering most questions requires **joining** tables through their keys.

**Example:** Grizzly Inc.'s sales orders, shipments, and invoices sit in three tables linked by the order number. The auditor writes a query that joins the shipping table to the invoice table and lists shipments with no matching invoice. Each one is a possible unbilled, unrecorded sale, so the query tests the **completeness** of revenue.

Say that order 4102 shipped in December, and nobody billed the customer. The order number links the two tables, so the query finds it:

```drawing
id: FIG-AUD-00197
# Order 4102 was shipped, and never billed
text: Extracts of two of Grizzly's tables. In the shipments table, shipments 871, 872, and 873 are for orders 4101, 4102, and 4103. In the invoices table, invoices 5220 and 5221 are for orders 4101 and 4103. The shipment number and the invoice number are primary keys, and the order number is the foreign key that links the tables. Order 4102 has no invoice.
slide: aud/7.5/keys/2
[left 50]
table Shipments table | <Order
- Shipment 871 | <4101
- Shipment 872 | <__4102__
- Shipment 873 | <4103
small Primary key: the shipment number
[right]
table Invoices table | <Order
- Invoice 5220 | <4101
- Invoice 5221 | <4103
- __=yellow No invoice__ | <4102
small Primary key: the invoice number
```

The ISC chapters [Relational Databases](../../isc/data-management/relational-databases.md) and [Normalization and Database Review](../../isc/data-management/normalization-and-database-review.md) cover keys, integrity rules, and normalization in more depth, with an example of examining a database's structure.

<MultipleChoice id="MCQ-AUD-00541">

Bear Co.'s shipments table holds every shipment through February, Year 3. The auditor lists each invoice recorded as Year 2 revenue whose order number has no match in that table. Which assertion about Year 2 revenue does this query most directly test?

- Completeness
  > Completeness is tested in the other direction: listing shipments with no matching invoice, which points to sales that were never billed or recorded.
- Cutoff
  > Cutoff concerns sales recorded in the wrong period. It would be tested by comparing the invoice dates of matched records with their shipment dates, such as December invoices shipped in January.
- [o] Occurrence
  > An invoice with no shipment at all, even two months after year-end, may record a sale that never happened. Starting from recorded invoices and looking for support tests occurrence.
- Classification
  > Classification asks whether transactions were recorded in the proper accounts. Matching invoices to shipments says nothing about the accounts used.

A query that joins two tables and lists the records in one table with no match in the other works like a test of direction. Starting from recorded invoices and looking for the shipments that support them is the database version of vouching, so it tests occurrence. Starting from shipments and looking for invoices is tracing, which tests completeness. Because the shipments table runs two months past year-end, an unmatched Year 2 invoice is not merely a late shipment; it has no shipment at all.

```drawing
id: FIG-AUD-00896
# The list you start from decides what you can test
text: A table. Recorded invoices, Look for: A shipment; What turns up: Sales with no goods sent; Assertion: Occurrence. Shipments, Look for: An invoice; What turns up: Goods sent, never billed; Assertion: Completeness.
table Start from | Look for | What turns up | Assertion
- Recorded invoices | A shipment | Sales with no goods sent | __Occurrence__
- Shipments | An invoice | Goods sent, never billed | Completeness
[phone]
table Start from | Look for | Assertion
- Invoices | A shipment | __Occurrence__
- Shipments | An invoice | Completeness
```

</MultipleChoice>

### Measurement Scales {/* #measurement-scales */}

The type of data determines which analyses make sense:

| Scale | Characteristics | Audit Examples | Meaningful Operations |
|---|---|---|---|
| **Nominal** | Labels or categories with no order | Vendor ID, state, general ledger account type | Counting, grouping |
| **Ordinal** | Categories with a meaningful order but unequal gaps | Credit ratings, risk ratings (high, medium, low) | Ranking, medians |
| **Interval** | Ordered, equal gaps, no true zero | Calendar dates, temperature in degrees Fahrenheit | Differences (days between dates) |
| **Ratio** | Ordered, equal gaps, and a true zero | Dollar amounts, quantities, days outstanding | All arithmetic, including ratios |

Data are also **discrete** or **continuous**. Discrete data take countable values, such as the number of invoices or employees. Continuous data can take any value in a range, such as weight or elapsed time. Averaging a nominal field such as vendor ID produces a number with no meaning, so matching the analysis to the scale matters.

<MultipleChoice id="MCQ-AUD-00542">

The auditor of Polar Inc. imports Polar's customer master file into an analytics tool. Which of the following fields is measured on an ordinal scale?

- Customer account number assigned by the ERP system
  > An account number is a label. Its digits identify the customer but have no order or size that means anything, so it is nominal.
- [o] Credit risk tier (low, medium, high)
  > The tiers have a meaningful order, but the gaps between them are not equal or measurable, which is what defines an ordinal scale.
- Date the customer's account was opened
  > Dates are ordered with equal gaps, so the days between two dates are meaningful, but there is no true zero. That makes them interval data.
- Balance owed in dollars at year-end
  > Dollar amounts have equal gaps and a true zero, so ratios such as one balance being twice another are meaningful. That is a ratio scale.

Nominal data are labels (account numbers), ordinal data are ordered categories (risk tiers, credit ratings), interval data have equal gaps but no true zero (calendar dates), and ratio data have a true zero (dollar amounts, quantities). The scale limits the analysis: the auditor can rank customers by risk tier or find the median tier, but averaging the tiers or the account numbers produces a meaningless number.

</MultipleChoice>

### Requesting Data {/* #requesting-data */}

A good **data extraction request** is specific. It identifies the source system and tables, the fields (attributes) needed and their data types, the period covered, the file format, and the control totals (record counts and dollar totals) that should accompany the file so the auditor can check that the extraction is complete. A data dictionary describing each field helps the auditor interpret the data correctly.

<MultipleChoice id="MCQ-AUD-00543">

The auditor of Polar Inc. requests a file of the year's sales transactions from Polar's ERP system, naming the tables, fields, period, and file format. Which additional item would best let the auditor confirm that the file contains every transaction?

- The data type and maximum length of each field in the file
  > Data types help the auditor load and interpret the data correctly, but they say nothing about whether records are missing.
- The name of the Polar employee who runs the extraction
  > Knowing who ran the extraction may matter for authenticity, but it does not show whether the file includes every transaction.
- A list of the Polar users who can post sales transactions
  > A list of users with posting access relates to controls over the ERP system, not to whether this extraction captured the full population.
- [o] Record counts and dollar totals from the ERP system
  > Control totals let the auditor compare the number of records and the dollar total in the file with what the system holds, revealing records dropped or added in the extraction.

A specific data request identifies the source system and tables, the fields and their data types, the period, the file format, and the control totals that should accompany the file. The control totals (record counts and dollar totals) are what let the auditor check that the extraction is complete. After transforming the data, the auditor confirms that the prepared file still reconciles to those totals, because cleaning can silently drop records. Agreement with the source system shows that the file is complete relative to the system, though not that the system itself captured every sale.

</MultipleChoice>

### Transforming Data {/* #transforming-data */}

Raw data rarely arrive ready to analyze. Auditors often describe preparation as **ETL: extract, transform, load**.

| Stage | Key Activities | Risk If Done Poorly |
|---|---|---|
| **Extract** | Pull data from the source system by query, download, or interface | Missing records or periods |
| **Transform** | Clean and scrub the data: remove duplicates, standardize dates, currencies, and names, handle blank fields, convert data types, join tables | Analysis distorted by data quality problems or by errors introduced during cleaning |
| **Load** | Import the prepared data into the analysis tool | Truncated or corrupted records during import |

Every transformation should be documented, and the auditor should confirm that the prepared data still reconcile to the source totals. Cleaning that silently drops records is a common way for an analysis to go wrong.

<Picture name="same-card" />

**Example:** Koala Inc.'s payroll system reports 7 checks for the December 5 payday, totaling \$20,400. The file that the auditor receives holds 8 rows and \$23,000. The \$2,600 difference is check 704, which is in the file twice and in the system once, so the auditor removes the copy. The other two problems are fixed, not deleted: the auditor corrects the date of check 703, which an office abroad typed with the day first, and looks up the missing employee number in the payroll system. Dropping check 706 because its row is hard to use would leave the file \$2,700 short.

```drawing
id: FIG-AUD-00198
# One payday in the file, before the cleaning
text: The 8 rows in Koala's file for the December 5 payday. Check 704, for $2,600, is in the file twice. Check 703 has its day and month swapped, and check 706 has no employee number. The file's rows total $23,000, and the payroll system reports 7 checks and $20,400.
slide: aud/7.5/totals
table tight Check | <Employee | <Date | <What is wrong | Amount
- 701 | <211 | <12/05 | < | $2,400
- 702 | <212 | <12/05 | < | 3,100
- 703 | <213 | <05/12 | <Day and month swapped | 2,800
- 704 | <214 | <12/05 | < | 2,600
- 704 | <214 | <12/05 | <__=yellow In the file twice__ | 2,600
- 705 | <215 | <12/05 | < | 3,300
- 706 | <Blank | <12/05 | <No employee number | 2,700
- 707 | <219 | <12/05 | < | 3,500
- (total) File | <8 rows | | | $23,000
- System | <7 checks | | | $20,400
[phone]
table tight Check | <What is wrong | Amount
- 701 | < | $2,400
- 702 | < | 3,100
- 703 | <Day and month swapped | 2,800
- 704 | < | 2,600
- 704 | <__=yellow In the file twice__ | 2,600
- 705 | < | 3,300
- 706 | <No employee number | 2,700
- 707 | < | 3,500
- (total) File | <8 rows | $23,000
- System | <7 checks | $20,400
```

Loading can lose records, too. In eight days in the fall of 2020, [15,841 COVID-19 cases](https://www.gov.uk/government/news/phe-statement-on-delayed-reporting-of-covid-19-cases) were missing from England's daily count. The laboratories' files were loaded into a spreadsheet template in an old format, [the BBC reported](https://www.bbc.com/news/technology-54423988), which had room for about 1,400 cases: "When that total was reached, further cases were simply left off." Nothing was wrong with the files, or with the rows that got in. A count of the records before and after the load is what shows that some are missing.

Blank fields are just as easy to misread during transformation. In March 2015, the Social Security Administration's Office of the Inspector General (report A-06-14-34030) found about 6.5 million people in its files aged 112 or older with no date of death recorded, at a time when only 35 people that old were known to be living worldwide. Almost none of those numbers were receiving benefits: payments went to 266 of them, of which 13 were probably right and 253 reflected mistakes in the records. A blank field is a question about the data first, not automatic proof of improper payments, so the auditor checks the source rather than deleting the row or jumping to conclusions.

<MultipleChoice id="MCQ-AUD-00544">

An auditor removes apparent duplicates from Bear Co.'s vendor payment file and standardizes its dates and names. The source system reported 18,400 payments of \$62.5 million; the cleaned file holds 18,150 of \$61.9 million. Tolerable misstatement is \$900,000. What should the auditor do next?

- [o] Reconcile the cleaned file to the source and explain the gap
  > Prepared data should still reconcile to the source totals. The 250 payments and \$600,000 removed must be explained and documented, because cleaning that silently drops records is a common way for an analysis to go wrong.
- Run the analysis, since \$600,000 is below tolerable misstatement
  > The gap is not a misstatement to compare with tolerable misstatement; it is a hole in the population. The removed rows might even be real duplicate payments, which the analysis may be looking for.
- Request a new extract, since any cleaning makes data unreliable
  > Transforming data is a normal part of preparing it. The problem is not that the data were cleaned but that the cleaning has not been reconciled and documented.
- Analyze the raw file instead and drop the cleaning steps
  > Skipping the transformation would leave inconsistent dates and vendor names that distort the analysis. The auditor keeps the cleaning and reconciles its effect.

In ETL, the transform stage cleans the data: removing duplicates, standardizing dates and names, and converting data types. Every transformation should be documented, and the prepared data should still reconcile to the source totals. Here 250 payments and \$600,000 (\$62.5 million - \$61.9 million) dropped out. The auditor finds out why, for example whether the rows were duplicated in the extraction or were real duplicate payments that belong in the population, and documents the result before running the analysis.

</MultipleChoice>

### Structured and Unstructured Data {/* #structured-and-unstructured-data */}

Most ADAs use **structured data**, which fits predefined rows and fields: general ledger detail, payroll registers, inventory files. **Unstructured data**, such as emails, contracts, and scanned documents, has no predefined format and must be processed before it can be analyzed, which raises extra questions about completeness and extraction accuracy. AI tools that read contracts or summarize documents are one way auditors now work with unstructured data; their output still has to be checked against the source documents (see the AI-generated lease schedule example in [Reliability of Data and Information](./reliability-of-data-and-information.md#applying-the-four-attributes-to-an-ai-generated-schedule)).

<MultipleChoice id="MCQ-AUD-00545">

Kodiak Corp. has 300 equipment leases, kept as scanned contracts. The auditor uses an AI tool to read the contracts and produce a schedule of each lease's start date, term, and monthly payment, which the auditor plans to use to recalculate Kodiak's lease liabilities. What should the auditor do with the schedule?

- Use it as is, since the tool turned it into structured data
  > Converting unstructured data into rows and fields raises questions about completeness and extraction accuracy; it does not answer them.
- Rely on it, since the auditor's own tool produced it
  > Who ran the tool does not make its output accurate. AI output still has to be checked against the source documents.
- Set it aside, since unstructured data cannot be audit evidence
  > Unstructured data can be used once it is processed, as long as the auditor addresses the completeness and accuracy of the extraction.
- [o] Check its terms and completeness against the source contracts
  > AI output must be checked against the source documents, including whether every contract was captured and whether the extracted terms are accurate.

Structured data fit predefined rows and fields. Unstructured data, such as scanned contracts, emails, and other documents, must be processed before analysis, which raises extra questions about completeness and extraction accuracy. AI tools that read contracts are one way to process them, but their output still has to be checked against the source documents. Before recalculating the lease liabilities, the auditor agrees extracted terms to the contracts and checks that the schedule includes all 300 leases.

</MultipleChoice>

---

## Four Categories of Analytics {/* #four-categories-of-analytics */}

| Category | Question It Answers | Audit Example |
|---|---|---|
| **Descriptive** | What happened? | Summarizing all of Polar Inc.'s journal entries by user, date, and amount |
| **Diagnostic** | Why did it happen? | Drilling into Bear Co.'s 40% third-quarter jump in warranty expense by product line and return data |
| **Predictive** | What is likely to happen? | Modeling expected bad debts for Cub Entertainment from historical collections and the current aging |
| **Prescriptive** | What should we do about it? | Using risk scores by customer segment to decide where Kodiak Partners' revenue testing should concentrate |

Most audit analytics in use today are descriptive or diagnostic. Be ready to classify a described procedure into the right category.

<MultipleChoice id="MCQ-AUD-00546">

Grizzly Inc.'s gross margin fell from 38% to 32% this year. To find out why, the audit team breaks the decline down by product line, region, and month, and finds that it came almost entirely from one region, where a large customer began receiving volume rebates. Which of the following categories of data analytics did the team use?

- [o] Diagnostic
  > Drilling into the decline by product line, region, and month to find its cause answers "Why did it happen?", the question diagnostic analytics address.
- Descriptive
  > Descriptive analytics summarize what happened, such as reporting the drop from 38% to 32%. The team went further and found the cause.
- Predictive
  > Predictive analytics estimate what is likely to happen, such as forecasting next year's margin. The team analyzed a change that had already occurred.
- Prescriptive
  > Prescriptive analytics recommend what to do, such as where to concentrate testing. The team's work identified a cause, not a course of action.

Descriptive analytics answer what happened, diagnostic analytics why it happened, predictive analytics what is likely to happen, and prescriptive analytics what to do about it. Here the team started from a known change and drilled into the data to explain it. The finding then shapes the audit: the team would test how the rebates were recorded and whether the liability for rebates owed at year-end is complete.

</MultipleChoice>

---

## Using ADAs Throughout the Audit {/* #using-adas-throughout-the-audit */}

### Risk Assessment {/* #risk-assessment */}

ADAs help identify where misstatements are most likely: unusual growth by product line or customer, journal entries posted at odd hours, by unusual users, or in round amounts, and digit patterns that depart from what **Benford's Law** predicts.

<Picture name="fake-vendor" />

**Example:** Planning the audit of Grizzly Inc., the team runs a Benford's Law analysis on all vendor payments over \$1,000. Payments beginning with the digit 8 occur far more often than expected. Investigation finds a procurement clerk who set up a fictitious vendor and billed between \$8,000 and \$8,999 each time, staying just under the \$10,000 level that requires a manager's approval.

Say that an 8 begins 10% of the payments. Benford's Law predicts about 5%, so the eights stand far above the line while every other digit stays close to it:

```drawing
id: FIG-AUD-00199
# Too many of Grizzly's payments begin with an 8
text: Nine columns, one for each first digit, against what Benford's Law predicts, from about 30% for the digit 1 down to about 5% for the digit 9. Grizzly's payments stay close to the prediction for every digit but the 8, which begins 10% of them, about twice the predicted 5%.
slide: aud/7.6/ben
svg h=520
<column x="10" y="69.6" width="104" height="360.4" class="gray" /><path d="M2 50.7h120" stroke="var(--text)" stroke-width="6" fill="none" /><text x="62" y="486" text-anchor="middle">1</text>
<column x="192" y="219.6" width="104" height="210.4" class="gray" /><path d="M184 208.1h120" stroke="var(--text)" stroke-width="6" fill="none" /><text x="244" y="486" text-anchor="middle">2</text>
<column x="374" y="281.3" width="104" height="148.7" class="gray" /><path d="M366 272.6h120" stroke="var(--text)" stroke-width="6" fill="none" /><text x="426" y="486" text-anchor="middle">3</text>
<column x="556" y="314.1" width="104" height="115.9" class="gray" /><path d="M548 307.9h120" stroke="var(--text)" stroke-width="6" fill="none" /><text x="608" y="486" text-anchor="middle">4</text>
<column x="738" y="335.5" width="104" height="94.5" class="gray" /><path d="M730 330.2h120" stroke="var(--text)" stroke-width="6" fill="none" /><text x="790" y="486" text-anchor="middle">5</text>
<column x="920" y="350.6" width="104" height="79.4" class="gray" /><path d="M912 345.6h120" stroke="var(--text)" stroke-width="6" fill="none" /><text x="972" y="486" text-anchor="middle">6</text>
<column x="1102" y="360.7" width="104" height="69.3" class="gray" /><path d="M1094 356.9h120" stroke="var(--text)" stroke-width="6" fill="none" /><text x="1154" y="486" text-anchor="middle">7</text>
<column x="1284" y="305.3" width="104" height="124.7" class="green" /><path d="M1276 365.5h120" stroke="var(--text)" stroke-width="6" fill="none" /><text x="1336" y="486" text-anchor="middle">8</text>
<column x="1466" y="373.3" width="104" height="56.7" class="gray" /><path d="M1458 372.3h120" stroke="var(--text)" stroke-width="6" fill="none" /><text x="1518" y="486" text-anchor="middle">9</text>
<text x="1336" y="285.3" text-anchor="middle" font-weight="500">10%</text>
<path d="M560 48h70" stroke="var(--text)" stroke-width="6" fill="none" /><text x="655" y="61">What Benford's Law predicts</text>
<text x="560" y="122" class="ax">The columns: Grizzly's payments over $1,000,</text>
<text x="560" y="168" class="ax">by their first digit</text>
[phone]
svg w=820 h=640
<path d="M230 32h70" stroke="var(--text)" stroke-width="6" fill="none" /><text x="320" y="45">What Benford's Law predicts</text>
<text x="230" y="100" class="ax">The columns: Grizzly's payments</text>
<text x="230" y="146" class="ax">over $1,000, by their first digit</text>
<column x="10" y="183.9" width="62" height="386.1" class="gray" /><path d="M2 163.6h78" stroke="var(--text)" stroke-width="6" fill="none" /><text x="41" y="626" text-anchor="middle">1</text>
<column x="100" y="344.6" width="62" height="225.4" class="gray" /><path d="M92 332.3h78" stroke="var(--text)" stroke-width="6" fill="none" /><text x="131" y="626" text-anchor="middle">2</text>
<column x="190" y="410.7" width="62" height="159.3" class="gray" /><path d="M182 401.3h78" stroke="var(--text)" stroke-width="6" fill="none" /><text x="221" y="626" text-anchor="middle">3</text>
<column x="280" y="445.8" width="62" height="124.2" class="gray" /><path d="M272 439.2h78" stroke="var(--text)" stroke-width="6" fill="none" /><text x="311" y="626" text-anchor="middle">4</text>
<column x="370" y="468.8" width="62" height="101.2" class="gray" /><path d="M362 463.1h78" stroke="var(--text)" stroke-width="6" fill="none" /><text x="401" y="626" text-anchor="middle">5</text>
<column x="460" y="484.9" width="62" height="85" class="gray" /><path d="M452 479.6h78" stroke="var(--text)" stroke-width="6" fill="none" /><text x="491" y="626" text-anchor="middle">6</text>
<column x="550" y="495.8" width="62" height="74.2" class="gray" /><path d="M542 491.7h78" stroke="var(--text)" stroke-width="6" fill="none" /><text x="581" y="626" text-anchor="middle">7</text>
<column x="640" y="436.4" width="62" height="133.7" class="green" /><path d="M632 500.9h78" stroke="var(--text)" stroke-width="6" fill="none" /><text x="671" y="626" text-anchor="middle">8</text>
<column x="730" y="509.2" width="62" height="60.8" class="gray" /><path d="M722 508.2h78" stroke="var(--text)" stroke-width="6" fill="none" /><text x="761" y="626" text-anchor="middle">9</text>
<text x="671" y="416.4" text-anchor="middle" font-weight="500">10%</text>
```

<MultipleChoice id="MCQ-AUD-00547">

Polar Inc.'s expense reimbursements of \$5,000 or more need a vice president's approval. Under Benford's Law, about 30% of amounts begin with 1, 10% with 4, and 5% with 9. Which result of analyzing all 40,000 reimbursements most likely points to a risk of misstatement?

- About 30% of the amounts begin with the digit 1
  > This matches what Benford's Law predicts for naturally occurring amounts, so it raises no flag.
- About 5% of the amounts begin with the digit 9
  > This matches the prediction for the digit 9, so it raises no flag.
- The share of each leading digit falls steadily from 1 to 9
  > A steady decline from 1 to 9 is the pattern Benford's Law predicts, so it is what the auditor expects to see.
- [o] About 16% of the amounts begin with the digit 4
  > This is far above the predicted 10%, and amounts from \$4,000 to \$4,999 sit just under the \$5,000 approval limit, which suggests claims kept under the limit to avoid review.

Benford's Law predicts the frequency of leading digits in many naturally occurring sets of amounts: about 30% begin with 1, and the share falls steadily to about 5% for 9. Results that match the prediction raise no flag. A leading digit of 4 on 16% of the amounts, against a predicted 10%, departs sharply, and with a \$5,000 approval limit it points to reimbursements kept just under the limit. The auditor drills into those amounts and plans more work on reimbursements.

</MultipleChoice>

#### When Benford's Law Fits {/* #when-benfords-law-fits */}

Benford's Law describes amounts that arise naturally, so a departure from it means something only in data that would otherwise follow it. Before running the test, the auditor asks whether the population fits. It generally does when the amounts come from ordinary business activity (quantities times prices, say), span several orders of magnitude, from tens of dollars to hundreds of thousands, and are numerous, usually a thousand or more records, so that chance swings in the counts even out.

Four kinds of data do not fit:

- **Assigned numbers**, such as check, invoice, or employee numbers, which are labels issued in sequence rather than amounts
- **Amounts with built-in limits**, such as meal claims capped at a daily allowance, which pile up at or just under the cap
- **Amounts set by policy or price**, such as fixed fees or a price list, which cluster at a few values
- **Small populations**, where the digit counts are too few to settle into any pattern

<Picture name="price-list" />

In data like these, the leading digits reflect the numbering system, the cap, or the price list, so a departure from Benford's Law is not a sign of misstatement and the analysis produces false alarms instead of evidence.

**Example:** Sloth Security's auditor considers two Year 2 populations for a Benford's Law test. Sloth's 30,000 vendor payments run from \$20 to \$400,000 and come from ordinary purchasing, so they suit the test. Its 4,800 monthly monitoring charges are billed at contract rates of \$250 or \$275, so every charge begins with the digit 2. That result reflects the price list, not a misstatement, and the test would tell the auditor nothing about the charges.

<MultipleChoice id="MCQ-AUD-00548">

Planning the audit of Polar Inc., the auditor wants to run a Benford's Law analysis on one of Polar's Year 2 populations to look for signs of fabricated amounts. Polar's controller says each population below was extracted from the ERP system and reconciled to the general ledger. Which of the following populations is best suited to the analysis?

- Check numbers of all 8,000 checks Polar issued during Year 2
  > Check numbers are assigned in sequence, so their leading digits depend on where the numbering started, not on any natural process.
- Amounts of 9,000 meal claims, each capped at a \$75 daily allowance
  > A built-in limit shapes the amounts, which bunch at or just under the cap. Their leading digits will depart from Benford's Law whether or not anything is wrong.
- [o] Amounts of all 60,000 vendor invoices, from \$12 to \$2.5 million
  > A large population of amounts from ordinary purchasing, spanning several orders of magnitude with no cap or set price, is the kind of data Benford's Law describes.
- Amounts of 3,000 monthly service fees, each billed at \$40 or \$90
  > Fees set by a price list cluster at two values, so every amount begins with 4 or 9. The pattern reflects the prices, not a misstatement.

Benford's Law is a useful benchmark only for data that would naturally follow it: numerous amounts from ordinary activity that span several orders of magnitude. Assigned numbers such as check numbers, amounts with built-in limits such as capped meal claims, and amounts set by policy or price such as fixed fees all have leading digits shaped by something other than chance, so a departure from Benford's Law would be a false alarm. The 60,000 vendor invoices, from \$12 to \$2.5 million, fit the law's conditions. That every population was reconciled to the general ledger supports its completeness but does not make it suitable for the test.

```drawing
id: FIG-AUD-00903
# Only the vendor invoices pass every test
text: Questions in order. Do the amounts come from ordinary activity? If no: Check numbers: assigned in order. Are they free of a built-in limit? If no: Meal claims: capped at $75. Do they spread over a wide range? If no: Service fees: $40 or $90. At the end: 60,000 vendor invoices.
fork
- Do the amounts come from ordinary activity? | No > Check numbers: assigned in order
- Are they free of a built-in limit? | No > Meal claims: capped at $75
- Do they spread over a wide range? | No > Service fees: $40 or $90
- (end) 60,000 vendor invoices
```

</MultipleChoice>

### Tests of Controls {/* #tests-of-controls */}

ADAs can test a control across the whole population instead of a sample: checking every purchase for a three-way match, confirming that every disbursement over the approval limit at Sloth Security carries the required authorization, or analyzing user access logs for conflicts in segregation of duties.

### Tests of Details {/* #tests-of-details */}

<Picture name="delivery-truck" />

ADAs can provide direct evidence about assertions: matching the full revenue population to shipping records (occurrence and cutoff), comparing the inventory master file to the general ledger, or recalculating depreciation for every asset Bear Co. owns. When an analysis covers the whole population and the data are reliable, the auditor may not need a separate sample for that assertion. Under PCAOB standards, the auditor must investigate the items such an analysis flags, consider whether the items not flagged could still be materially misstated, and, if one analysis serves several purposes, achieve the objective of each (see [Substantive Procedures](./substantive-procedures.md)).

<MultipleChoice id="MCQ-AUD-00549">

To test the occurrence of sales, the auditor of Kodiak Corp., an issuer, matches all 250,000 recorded sales to reliable shipping data. The analysis flags 30 sales with no match. Under PCAOB auditing standards, which of the following must the auditor do?

- Rely on the matched sales without considering them further
  > PCAOB standards also require the auditor to consider whether items the analysis did not flag could still be materially misstated, for example sales matched to the wrong shipment.
- Vouch a random sample of the matched sales as well
  > When an analysis covers the whole population and the data are reliable, the auditor may not need a separate sample for that assertion.
- [o] Investigate the flagged sales and consider the others too
  > PCAOB standards require the auditor to investigate the items an analysis flags and to consider whether items not flagged could still be materially misstated.
- Treat the 30 flagged sales as misstatements and project them
  > A flagged item may be a misstatement, a legitimate transaction, or a data problem, so each is investigated first. Projection is for samples, and here the whole population was tested.

ADAs can provide direct evidence about assertions, and a full-population match using reliable data may make a separate sample unnecessary. Under PCAOB standards, the auditor must investigate the items such an analysis flags, consider whether the items not flagged could still be materially misstated, and, if one analysis serves several purposes, achieve the objective of each. Each of the 30 flagged sales may prove to be a misstatement, a legitimate transaction, or a data problem, and what the investigation finds decides whether more procedures are needed.

</MultipleChoice>

### Analytical Procedures and the Overall Conclusion {/* #analytical-procedures-and-the-overall-conclusion */}

ADAs sharpen analytical procedures: a regression of Polar Inc.'s monthly revenue on headcount, contract volume, and season gives a much more precise expectation than a simple trend. At the end of the audit, visualizing key ratios by quarter helps the auditor judge whether the statements as a whole fit what was learned during the audit.

### Journal Entry Analytics {/* #journal-entry-analytics */}

In every audit, AICPA auditing standards (GAAS) and PCAOB standards require the auditor to test the appropriateness of journal entries, as a response to the risk of [management override](../audit-planning-and-risk-assessment/fraud-risk.md#management-override-a-fraud-risk-in-every-audit). Analytics let the auditor examine every entry in the year and pick out those with fraud characteristics, but two steps make the selection trustworthy.

<Picture name="hidden-page" />

**First, prove the population is complete.** An analysis of a journal entry file that is missing entries could miss exactly the ones that matter. The usual check is a **roll-forward**: for each account, the beginning balance (agreed to the prior year's audited balances) plus the debits and minus the credits in the file should equal the ending balance in the trial balance. For an account with a credit balance, such as a liability, the credits add and the debits subtract. Any difference means entries are missing from the file or the file holds entries the ledger does not, and the auditor resolves it before selecting anything.

**Example:** Bear Co.'s cash account began the year at \$400,000. The journal entry file shows debits to cash of \$2,150,000 and credits of \$2,300,000, which roll forward to \$400,000 + \$2,150,000 - \$2,300,000 = \$250,000. The trial balance shows \$310,000, so the file does not account for \$60,000 of net debits to cash, and the auditor asks why before testing.

```drawing
id: FIG-AUD-00200
# The file does not explain Bear's cash balance
text: A T account of Bear Co.'s cash, from the journal entry file. The beginning balance of $400,000 plus debits of $2,150,000, less credits of $2,300,000, leaves $250,000. The trial balance shows $310,000, so the file leaves $60,000 unexplained.
slide: aud/7.7/sales/3
[left 56]
tacct Cash, from the journal entry file
- left Beginning | 400,000
- left Debits | 2,150,000
- right Credits | 2,300,000
- left (total) Ending | 250,000
[right]
table Cash |
- Trial balance | $310,000
- From the file | 250,000
- (total) Not explained | __=yellow $60,000__
```

Do not judge a difference by its size. It is only what is left after the missing debits and credits offset each other. A difference of \$6,000 in accrued expenses could be \$96,000 of missing credits, for December's bills, and a missing debit of \$90,000 that someone has to explain. One common cause is a file that stops on December 31. Some of the year's entries are made in January, so the auditor asks for every entry that affects the year, whatever day it was made.

**Second, use both dates.** Each entry carries an **effective date**, the period it affects, and a **posting date**, the day it was entered, often with the user and time. Entries posted after the books were closed but dated back into the year under audit change that year's results after the fact, and post-closing entries are among the fraud characteristics the auditor looks for. A filter on either date alone cannot find them; the auditor selects entries whose posting date falls after the close and whose effective date falls in the year under audit.

Say that a company closes its Year 2 books on January 14, Year 3. Of the three entries below, only the sale was posted after the close and dated back into Year 2:

```drawing
id: FIG-AUD-00201
# Only one entry changes Year 2 after the close
text: Three entries, with the books closed on January 14, Year 3. A sale dated December 31 was posted on January 22, after the close, so it changes Year 2, and the auditor selects it. January's rent, dated January 6 and posted on January 20, belongs to Year 3. Depreciation dated December 31 was posted that same day, before the close. The filter leaves both of them out.
slide: aud/7.7/dates/2
svg h=580
<text x="480" y="32" text-anchor="middle" class="ax">December 31</text><text x="816" y="32" text-anchor="middle" class="ax">Books closed</text>
<text x="0" y="133" font-weight="500">A sale</text>
<path d="M480 86V154M816 86V154" stroke="var(--line)" stroke-width="4" /><path d="M995 120H496" stroke="var(--quiet)" stroke-width="4" fill="none" /><circle cx="1008" cy="120" r="13" fill="none" stroke="var(--text)" stroke-width="6" /><circle cx="480" cy="120" r="16" fill="var(--green)" />
<text x="1180" y="112" font-weight="500">Select it</text><text x="1180" y="162" class="ax">It changes Year 2</text>
<text x="0" y="283" font-weight="500">January rent</text>
<path d="M480 236V304M816 236V304" stroke="var(--line)" stroke-width="4" /><path d="M947 270H640" stroke="var(--quiet)" stroke-width="4" fill="none" /><circle cx="960" cy="270" r="13" fill="none" stroke="var(--text)" stroke-width="6" /><circle cx="624" cy="270" r="16" fill="var(--quiet)" />
<text x="1180" y="262" font-weight="500">Leave it</text><text x="1180" y="312" class="ax">It belongs to Year 3</text>
<text x="0" y="433" font-weight="500">Depreciation</text>
<path d="M480 386V454M816 386V454" stroke="var(--line)" stroke-width="4" /><circle cx="480" cy="420" r="23" fill="none" stroke="var(--text)" stroke-width="6" /><circle cx="480" cy="420" r="16" fill="var(--quiet)" />
<text x="1180" y="412" font-weight="500">Leave it</text><text x="1180" y="462" class="ax">Posted before the close</text>
<circle cx="480" cy="550" r="16" fill="var(--quiet)" /><text x="514" y="563">Effective date</text><circle cx="870" cy="550" r="13" fill="none" stroke="var(--text)" stroke-width="6" /><text x="902" y="563">Posting date</text>
[phone]
svg w=760 h=790
<text x="0" y="32" class="ax">December 31</text><text x="488" y="32" text-anchor="middle" class="ax">Books closed</text>
<text x="0" y="96" font-weight="500">A sale</text>
<path d="M40 122V190M488 122V190" stroke="var(--line)" stroke-width="4" /><path d="M731 156H56" stroke="var(--quiet)" stroke-width="4" fill="none" /><circle cx="744" cy="156" r="13" fill="none" stroke="var(--text)" stroke-width="6" /><circle cx="40" cy="156" r="16" fill="var(--green)" />
<text x="0" y="238"><tspan font-weight="500">Select it.</tspan> <tspan class="ax">It changes Year 2</tspan></text>
<text x="0" y="316" font-weight="500">January rent</text>
<path d="M40 342V410M488 342V410" stroke="var(--line)" stroke-width="4" /><path d="M667 376H248" stroke="var(--quiet)" stroke-width="4" fill="none" /><circle cx="680" cy="376" r="13" fill="none" stroke="var(--text)" stroke-width="6" /><circle cx="232" cy="376" r="16" fill="var(--quiet)" />
<text x="0" y="458"><tspan font-weight="500">Leave it.</tspan> <tspan class="ax">It belongs to Year 3</tspan></text>
<text x="0" y="536" font-weight="500">Depreciation</text>
<path d="M40 562V630M488 562V630" stroke="var(--line)" stroke-width="4" /><circle cx="40" cy="596" r="23" fill="none" stroke="var(--text)" stroke-width="6" /><circle cx="40" cy="596" r="16" fill="var(--quiet)" />
<text x="0" y="678"><tspan font-weight="500">Leave it.</tspan> <tspan class="ax">Posted before the close</tspan></text>
<circle cx="16" cy="760" r="16" fill="var(--quiet)" /><text x="50" y="773">Effective date</text><circle cx="406" cy="760" r="13" fill="none" stroke="var(--text)" stroke-width="6" /><text x="438" y="773">Posting date</text>
```

<RealExample logos="interface" title="A late entry, just enough to round up">

<Picture name="carpet-tiles" />

Dates are one clue. A late entry made by hand, with little behind it, is another. In October 2015, the first draft of a quarter at Interface, which makes carpet tiles, came to 2 cents a share less than the 31 cents that analysts expected. [The SEC found](https://www.sec.gov/files/litigation/admin/2020/33-10854.pdf) that a manager told the staff to find "a pick up of about 740k," that manual entries followed the same day, and that the last, worth a fifth of a cent, was just enough to round up to 31. Entries like these, it said, regularly had "nothing more than an email or oral directive" behind them. Interface settled in 2020 without admitting or denying the findings.

</RealExample>

<MultipleChoice id="MCQ-AUD-00550">

Polar Inc.'s Year 2 journal entry file shows debits to accounts receivable of \$5,400,000 and credits of \$5,150,000. Receivables were \$820,000 at the beginning of the year and are \$1,000,000 in the year-end trial balance. By what amount does the file fail to reconcile?

- [o] \$70,000
  > The roll-forward gives \$820,000 + \$5,400,000 - \$5,150,000 = \$1,070,000, which is \$70,000 more than the \$1,000,000 in the trial balance.
- \$180,000
  > This is the change in the trial balance for the year (\$1,000,000 - \$820,000). The roll-forward compares that change with the file's net activity of \$250,000.
- \$250,000
  > This is the file's net activity (\$5,400,000 - \$5,150,000), not the difference. It leaves out the beginning balance and the trial balance.
- \$430,000
  > This treats the debits as decreases and the credits as increases. Receivables are an asset, so debits add. Reversing them gives \$820,000 - \$5,400,000 + \$5,150,000 = \$570,000, which is \$430,000 below the trial balance.

The roll-forward checks that the journal entry file is complete before the auditor relies on it to select entries. Receivables, an asset, roll forward as beginning balance plus debits minus credits: \$820,000 + \$5,400,000 - \$5,150,000 = \$1,070,000. The trial balance shows \$1,000,000, so the file holds \$70,000 more net debits than the ledger reflects, whether from entries in the file that never posted or credits missing from the file. The auditor resolves the difference before selecting entries.

```drawing
id: FIG-AUD-00905
# The file leaves $70,000 more than the trial balance
text: A T account of Receivables, from the file: debit side, Beginning, $820,000; debit side, Debits, $5,400,000; credit side, Credits, $5,150,000; debit side, Ending, $1,070,000. A table. From the file: $1,070,000. Trial balance: 1,000,000. Gap: $70,000.
[left 56]
tacct Receivables, from the file
- left Beginning | 820,000
- left Debits | 5,400,000
- right Credits | 5,150,000
- left (total) Ending | 1,070,000
[right]
table Receivables |
- From the file | $1,070,000
- Trial balance | 1,000,000
- (total) Gap | $70,000
```

</MultipleChoice>

<MultipleChoice id="MCQ-AUD-00551">

Grizzly Inc. closed its books for Year 2 on January 10, Year 3. As part of testing journal entries for management override, the auditor wants to select entries that changed Year 2 results after the books were closed. The journal entry file shows each entry's posting date, effective date, user, and amount. Which entries should the auditor's filter select?

- Entries with effective dates after December 31, Year 2
  > Entries effective after year-end affect Year 3, not Year 2. A filter on effective date alone misses the point, which is when Year 2 entries were made.
- [o] Entries posted after January 10, Year 3, with effective dates in Year 2
  > Entries entered after the close but dated in Year 2 change Year 2 results after the fact, so the filter needs both the posting date and the effective date.
- Entries posted after January 10, Year 3, with effective dates in Year 3
  > These are ordinary Year 3 entries. They were made after the close but do not touch Year 2.
- Entries posted before January 10, Year 3, with effective dates in Year 2
  > These are the year's normal entries, including the closing entries made before the books were closed. They are not post-closing entries.

Each journal entry has an effective date, the period it affects, and a posting date, the day it was entered. Post-closing entries are among the fraud characteristics auditors look for because they change the year's results after the books were closed. Finding them takes both dates: a posting date after January 10, Year 3, and an effective date in Year 2. A filter on effective date alone finds entries for the wrong year, and a filter on posting date alone mixes post-closing Year 2 entries with ordinary Year 3 activity.

```drawing
id: FIG-AUD-00906
# Both dates together pick out the late changes
text: A table. Year 2, Posted by January 10: Before the close; Posted after January 10: Select these. Year 3, Posted by January 10: Belongs to Year 3; Posted after January 10: Belongs to Year 3.
table Effective in | Posted by January 10 | Posted after January 10
- Year 2 | Before the close | __Select these__
- Year 3 | Belongs to Year 3 | Belongs to Year 3
[phone]
table Effective in | By January 10 | After it
- Year 2 | Before the close | __Select__
- Year 3 | In Year 3 | In Year 3
```

</MultipleChoice>

#### Following Up the Entries That Stand Out {/* #following-up-the-entries-that-stand-out */}

An entry that stands out is a question, not a misstatement. For each one, the auditor asks what should be behind it, such as a bill, a contract, or a shipping document, and looks at that. The auditor also asks the people who make entries about any request that seemed inappropriate or unusual, because a manager may have someone else make the entry.

**Example:** Panda Tents Inc.'s file holds 24,060 entries for Year 2, and its books closed on January 12, Year 3. The auditor tests four entries that stand out:

| Entry | Why it stands out | What is behind it |
|---|---|---|
| \$40,000 of advertising | A round amount, with no description | A contract for exactly \$40,000, for ads that ran in December. It is right. |
| A \$120,000 sale | Posted January 18, dated December 31 | The tents shipped on December 29, and only the invoice was late. It is right. |
| \$60,000 moved from repairs expense to equipment | Made by the controller, on a Sunday night | Bills for ordinary repairs of old machines. Income is \$60,000 too high. |
| \$90,000 taken out of shipping expense | Posted January 20, dated December 31 | Only a phone call from the controller, and then a \$90,000 bill for December's shipping. Income is \$90,000 too high. |

Both misstatements raise income, and both lead back to the controller. Corrected, income before tax falls from \$1,050,000 to \$900,000, and Panda Tents' bank requires at least \$1,000,000. None of that proves intent, but the auditor has to consider whether the misstatements are fraud. So the work grows. The auditor tells managers above the controller and those charged with governance, asks the company to correct both entries, looks for more like them in the rest of the year, and thinks again about whatever else the controller has said during the audit.

---

## Reading and Acting on the Results {/* #reading-and-acting-on-the-results */}

### Visualizations {/* #visualizations */}

| Visualization | Best Used For | Audit Example |
|---|---|---|
| **Bar or column chart** | Comparing categories | Revenue by product line at Bear Co. across periods |
| **Line chart** | Trends over time | Monthly sales at Grizzly Inc., to spot departures from seasonality |
| **Scatter plot** | Relationships and outliers | Invoice amount against days to payment at Polar Inc. |
| **Heat map** | Concentrations of activity | Journal entry volume by user and hour at Sloth Security |
| **Histogram** | Frequency distributions | Vendor payment amounts at Bear Co., including leading-digit patterns |

A scatter plot is the natural choice for spotting outliers, and a line chart for trends over time.

```drawing
id: FIG-AUD-00202
# Each chart is good at one thing
text: Five small charts. A bar chart compares categories. A line chart shows a trend over time. A scatter plot shows a relationship and the dot that does not fit it. A histogram shows how many amounts are small and how many are large. A heat map shows where activity piles up.
slide: aud/7.6/pick
svg w=1680 h=400
<g transform="translate(30 0)"><rect x="20" y="80" width="40" height="120" rx="3" fill="var(--quiet)" /><rect x="74" y="30" width="40" height="170" rx="3" fill="var(--quiet)" /><rect x="128" y="116" width="40" height="84" rx="3" fill="var(--quiet)" /><rect x="182" y="50" width="40" height="150" rx="3" fill="var(--quiet)" /><path d="M0 201.5H250" stroke="var(--text)" stroke-width="3" /><text x="125" y="272" text-anchor="middle" font-weight="500">Bar</text><text x="125" y="322" text-anchor="middle" class="ax sm">Compares</text><text x="125" y="366" text-anchor="middle" class="ax sm">categories</text></g>
<g transform="translate(376 0)"><path d="M10 170L58 140L106 152L154 96L202 108L240 44" fill="none" stroke="var(--quiet)" stroke-width="7" stroke-linecap="round" stroke-linejoin="round" /><path d="M0 201.5H250" stroke="var(--text)" stroke-width="3" /><text x="125" y="272" text-anchor="middle" font-weight="500">Line</text><text x="125" y="322" text-anchor="middle" class="ax sm">Shows a trend</text><text x="125" y="366" text-anchor="middle" class="ax sm">over time</text></g>
<g transform="translate(722 0)"><circle cx="19" cy="182" r="8" fill="var(--quiet)" /><circle cx="45" cy="158" r="8" fill="var(--quiet)" /><circle cx="67" cy="164" r="8" fill="var(--quiet)" /><circle cx="97" cy="130" r="8" fill="var(--quiet)" /><circle cx="121" cy="138" r="8" fill="var(--quiet)" /><circle cx="143" cy="104" r="8" fill="var(--quiet)" /><circle cx="175" cy="90" r="8" fill="var(--quiet)" /><circle cx="199" cy="76" r="8" fill="var(--quiet)" /><circle cx="229" cy="46" r="8" fill="var(--quiet)" /><circle cx="57" cy="62" r="9" fill="var(--text)" /><circle cx="57" cy="62" r="24" fill="none" stroke="var(--green)" stroke-width="5" /><path d="M0 201.5H250" stroke="var(--text)" stroke-width="3" /><text x="125" y="272" text-anchor="middle" font-weight="500">Scatter plot</text><text x="125" y="322" text-anchor="middle" class="ax sm">Shows a relationship,</text><text x="125" y="366" text-anchor="middle" class="ax sm">and what is odd</text></g>
<g transform="translate(1068 0)"><rect x="13" y="172" width="28" height="28" rx="3" fill="var(--quiet)" /><rect x="45" y="122" width="28" height="78" rx="3" fill="var(--quiet)" /><rect x="77" y="50" width="28" height="150" rx="3" fill="var(--quiet)" /><rect x="109" y="16" width="28" height="184" rx="3" fill="var(--quiet)" /><rect x="141" y="72" width="28" height="128" rx="3" fill="var(--quiet)" /><rect x="173" y="138" width="28" height="62" rx="3" fill="var(--quiet)" /><rect x="205" y="178" width="28" height="22" rx="3" fill="var(--quiet)" /><path d="M0 201.5H250" stroke="var(--text)" stroke-width="3" /><text x="125" y="272" text-anchor="middle" font-weight="500">Histogram</text><text x="125" y="322" text-anchor="middle" class="ax sm">How many small,</text><text x="125" y="366" text-anchor="middle" class="ax sm">how many large</text></g>
<g transform="translate(1414 0)"><rect x="17" y="26" width="38" height="38" rx="4" fill="var(--text)" opacity="0.12" /><rect x="60" y="26" width="38" height="38" rx="4" fill="var(--text)" opacity="0.2" /><rect x="103" y="26" width="38" height="38" rx="4" fill="var(--text)" opacity="0.2" /><rect x="146" y="26" width="38" height="38" rx="4" fill="var(--text)" opacity="0.14" /><rect x="189" y="26" width="38" height="38" rx="4" fill="var(--text)" opacity="0.1" /><rect x="17" y="69" width="38" height="38" rx="4" fill="var(--text)" opacity="0.2" /><rect x="60" y="69" width="38" height="38" rx="4" fill="var(--text)" opacity="0.5" /><rect x="103" y="69" width="38" height="38" rx="4" fill="var(--text)" opacity="0.62" /><rect x="146" y="69" width="38" height="38" rx="4" fill="var(--text)" opacity="0.3" /><rect x="189" y="69" width="38" height="38" rx="4" fill="var(--text)" opacity="0.14" /><rect x="17" y="112" width="38" height="38" rx="4" fill="var(--text)" opacity="0.14" /><rect x="60" y="112" width="38" height="38" rx="4" fill="var(--text)" opacity="0.36" /><rect x="103" y="112" width="38" height="38" rx="4" fill="var(--text)" opacity="0.9" /><rect x="146" y="112" width="38" height="38" rx="4" fill="var(--text)" opacity="0.5" /><rect x="189" y="112" width="38" height="38" rx="4" fill="var(--text)" opacity="0.18" /><rect x="17" y="155" width="38" height="38" rx="4" fill="var(--text)" opacity="0.1" /><rect x="60" y="155" width="38" height="38" rx="4" fill="var(--text)" opacity="0.16" /><rect x="103" y="155" width="38" height="38" rx="4" fill="var(--text)" opacity="0.28" /><rect x="146" y="155" width="38" height="38" rx="4" fill="var(--text)" opacity="0.2" /><rect x="189" y="155" width="38" height="38" rx="4" fill="var(--text)" opacity="0.1" /><path d="M0 201.5H250" stroke="var(--text)" stroke-width="3" /><text x="125" y="272" text-anchor="middle" font-weight="500">Heat map</text><text x="125" y="322" text-anchor="middle" class="ax sm">Where activity</text><text x="125" y="366" text-anchor="middle" class="ax sm">piles up</text></g>
[phone]
svg w=760 h=1260
<g transform="translate(0 0)"><rect x="20" y="80" width="40" height="120" rx="3" fill="var(--quiet)" /><rect x="74" y="30" width="40" height="170" rx="3" fill="var(--quiet)" /><rect x="128" y="116" width="40" height="84" rx="3" fill="var(--quiet)" /><rect x="182" y="50" width="40" height="150" rx="3" fill="var(--quiet)" /><path d="M0 201.5H250" stroke="var(--text)" stroke-width="3" /><text x="310" y="78" font-weight="500">Bar</text><text x="310" y="128" class="ax">Compares</text><text x="310" y="176" class="ax">categories</text></g>
<g transform="translate(0 260)"><path d="M10 170L58 140L106 152L154 96L202 108L240 44" fill="none" stroke="var(--quiet)" stroke-width="7" stroke-linecap="round" stroke-linejoin="round" /><path d="M0 201.5H250" stroke="var(--text)" stroke-width="3" /><text x="310" y="78" font-weight="500">Line</text><text x="310" y="128" class="ax">Shows a trend</text><text x="310" y="176" class="ax">over time</text></g>
<g transform="translate(0 520)"><circle cx="19" cy="182" r="8" fill="var(--quiet)" /><circle cx="45" cy="158" r="8" fill="var(--quiet)" /><circle cx="67" cy="164" r="8" fill="var(--quiet)" /><circle cx="97" cy="130" r="8" fill="var(--quiet)" /><circle cx="121" cy="138" r="8" fill="var(--quiet)" /><circle cx="143" cy="104" r="8" fill="var(--quiet)" /><circle cx="175" cy="90" r="8" fill="var(--quiet)" /><circle cx="199" cy="76" r="8" fill="var(--quiet)" /><circle cx="229" cy="46" r="8" fill="var(--quiet)" /><circle cx="57" cy="62" r="9" fill="var(--text)" /><circle cx="57" cy="62" r="24" fill="none" stroke="var(--green)" stroke-width="5" /><path d="M0 201.5H250" stroke="var(--text)" stroke-width="3" /><text x="310" y="78" font-weight="500">Scatter plot</text><text x="310" y="128" class="ax">Shows a relationship,</text><text x="310" y="176" class="ax">and what is odd</text></g>
<g transform="translate(0 780)"><rect x="13" y="172" width="28" height="28" rx="3" fill="var(--quiet)" /><rect x="45" y="122" width="28" height="78" rx="3" fill="var(--quiet)" /><rect x="77" y="50" width="28" height="150" rx="3" fill="var(--quiet)" /><rect x="109" y="16" width="28" height="184" rx="3" fill="var(--quiet)" /><rect x="141" y="72" width="28" height="128" rx="3" fill="var(--quiet)" /><rect x="173" y="138" width="28" height="62" rx="3" fill="var(--quiet)" /><rect x="205" y="178" width="28" height="22" rx="3" fill="var(--quiet)" /><path d="M0 201.5H250" stroke="var(--text)" stroke-width="3" /><text x="310" y="78" font-weight="500">Histogram</text><text x="310" y="128" class="ax">How many small,</text><text x="310" y="176" class="ax">how many large</text></g>
<g transform="translate(0 1040)"><rect x="17" y="26" width="38" height="38" rx="4" fill="var(--text)" opacity="0.12" /><rect x="60" y="26" width="38" height="38" rx="4" fill="var(--text)" opacity="0.2" /><rect x="103" y="26" width="38" height="38" rx="4" fill="var(--text)" opacity="0.2" /><rect x="146" y="26" width="38" height="38" rx="4" fill="var(--text)" opacity="0.14" /><rect x="189" y="26" width="38" height="38" rx="4" fill="var(--text)" opacity="0.1" /><rect x="17" y="69" width="38" height="38" rx="4" fill="var(--text)" opacity="0.2" /><rect x="60" y="69" width="38" height="38" rx="4" fill="var(--text)" opacity="0.5" /><rect x="103" y="69" width="38" height="38" rx="4" fill="var(--text)" opacity="0.62" /><rect x="146" y="69" width="38" height="38" rx="4" fill="var(--text)" opacity="0.3" /><rect x="189" y="69" width="38" height="38" rx="4" fill="var(--text)" opacity="0.14" /><rect x="17" y="112" width="38" height="38" rx="4" fill="var(--text)" opacity="0.14" /><rect x="60" y="112" width="38" height="38" rx="4" fill="var(--text)" opacity="0.36" /><rect x="103" y="112" width="38" height="38" rx="4" fill="var(--text)" opacity="0.9" /><rect x="146" y="112" width="38" height="38" rx="4" fill="var(--text)" opacity="0.5" /><rect x="189" y="112" width="38" height="38" rx="4" fill="var(--text)" opacity="0.18" /><rect x="17" y="155" width="38" height="38" rx="4" fill="var(--text)" opacity="0.1" /><rect x="60" y="155" width="38" height="38" rx="4" fill="var(--text)" opacity="0.16" /><rect x="103" y="155" width="38" height="38" rx="4" fill="var(--text)" opacity="0.28" /><rect x="146" y="155" width="38" height="38" rx="4" fill="var(--text)" opacity="0.2" /><rect x="189" y="155" width="38" height="38" rx="4" fill="var(--text)" opacity="0.1" /><path d="M0 201.5H250" stroke="var(--text)" stroke-width="3" /><text x="310" y="78" font-weight="500">Heat map</text><text x="310" y="128" class="ax">Where activity</text><text x="310" y="176" class="ax">piles up</text></g>
```

<MultipleChoice id="MCQ-AUD-00552">

The auditor of Grizzly Inc. wants to find customer invoices that took unusually long to collect for their size, because slow payment of an otherwise ordinary invoice may point to a dispute or a fictitious sale. The data include each invoice's amount, customer, invoice date, and number of days until payment. Which of the following visualizations best suits this objective?

- [o] A scatter plot of amount against days to pay
  > Plotting each invoice by its amount and its days to payment shows the relationship between the two, so invoices that fall far from the pattern stand out.
- A line chart of total collections by month
  > A line chart shows trends over time, such as seasonal collections, but it hides individual invoices and their size.
- A bar chart of total receivables by customer
  > A bar chart compares categories, such as customers, but totals hide the relationship between an invoice's size and how long it took to collect.
- A histogram of days to payment for every invoice
  > A histogram shows how one variable is distributed. It can show that some invoices were slow, but not whether an invoice was slow for its size.

Match the chart to the question. Bar charts compare categories, line charts show trends over time, histograms show the distribution of one variable, heat maps show concentrations of activity, and scatter plots show the relationship between two variables and the outliers from it. Here the objective is an outlier from a relationship (collection time for a given invoice size), so a scatter plot of amount against days to pay is the right tool. The auditor then investigates the outliers, for example by reading correspondence with those customers.

```drawing
id: FIG-AUD-00907
# One invoice of ordinary size took far too long
text: A scatter plot of invoices, with the amount along the bottom and the days until payment up the side. Most dots rise gently together from left to right. One dot, for an invoice of ordinary size, stands far above the others.
svg h=480
<circle cx="71" cy="382" r="9" fill="var(--quiet)" /><circle cx="132" cy="385" r="9" fill="var(--quiet)" /><circle cx="194" cy="362" r="9" fill="var(--quiet)" /><circle cx="255" cy="371" r="9" fill="var(--quiet)" /><circle cx="317" cy="371" r="9" fill="var(--quiet)" /><circle cx="378" cy="346" r="9" fill="var(--quiet)" /><circle cx="440" cy="310" r="9" fill="var(--quiet)" /><circle cx="502" cy="312" r="9" fill="var(--quiet)" /><circle cx="563" cy="309" r="9" fill="var(--quiet)" /><circle cx="625" cy="335" r="9" fill="var(--quiet)" /><circle cx="686" cy="311" r="9" fill="var(--quiet)" /><circle cx="748" cy="321" r="9" fill="var(--quiet)" /><circle cx="809" cy="322" r="9" fill="var(--quiet)" /><circle cx="871" cy="321" r="9" fill="var(--quiet)" /><circle cx="932" cy="309" r="9" fill="var(--quiet)" /><circle cx="994" cy="262" r="9" fill="var(--quiet)" /><circle cx="1055" cy="262" r="9" fill="var(--quiet)" /><circle cx="1117" cy="258" r="9" fill="var(--quiet)" /><circle cx="1178" cy="253" r="9" fill="var(--quiet)" /><circle cx="1240" cy="284" r="9" fill="var(--quiet)" /><circle cx="1302" cy="272" r="9" fill="var(--quiet)" /><circle cx="1363" cy="248" r="9" fill="var(--quiet)" /><circle cx="1425" cy="236" r="9" fill="var(--quiet)" /><circle cx="1486" cy="223" r="9" fill="var(--quiet)" /><circle cx="1548" cy="217" r="9" fill="var(--quiet)" /><circle cx="1609" cy="258" r="9" fill="var(--quiet)" /><circle cx="712" cy="71" r="10" fill="var(--text)" /><circle cx="712" cy="71" r="23" fill="none" stroke="var(--green)" stroke-width="5" /><path d="M0 0V420H1680" fill="none" stroke="var(--text)" stroke-width="3" />
<text x="24" y="36" class="ax">Days to pay</text><text x="1680" y="470" class="ax" text-anchor="end">Amount of the invoice</text><text x="756" y="85">Slow for its size: investigate</text>
[phone]
svg h=480
<circle cx="53" cy="361" r="8" fill="var(--quiet)" /><circle cx="79" cy="352" r="8" fill="var(--quiet)" /><circle cx="105" cy="356" r="8" fill="var(--quiet)" /><circle cx="132" cy="370" r="8" fill="var(--quiet)" /><circle cx="158" cy="347" r="8" fill="var(--quiet)" /><circle cx="184" cy="364" r="8" fill="var(--quiet)" /><circle cx="210" cy="309" r="8" fill="var(--quiet)" /><circle cx="236" cy="308" r="8" fill="var(--quiet)" /><circle cx="262" cy="321" r="8" fill="var(--quiet)" /><circle cx="288" cy="331" r="8" fill="var(--quiet)" /><circle cx="315" cy="290" r="8" fill="var(--quiet)" /><circle cx="341" cy="304" r="8" fill="var(--quiet)" /><circle cx="367" cy="280" r="8" fill="var(--quiet)" /><circle cx="393" cy="277" r="8" fill="var(--quiet)" /><circle cx="419" cy="292" r="8" fill="var(--quiet)" /><circle cx="445" cy="292" r="8" fill="var(--quiet)" /><circle cx="472" cy="276" r="8" fill="var(--quiet)" /><circle cx="498" cy="280" r="8" fill="var(--quiet)" /><circle cx="524" cy="291" r="8" fill="var(--quiet)" /><circle cx="550" cy="277" r="8" fill="var(--quiet)" /><circle cx="576" cy="242" r="8" fill="var(--quiet)" /><circle cx="602" cy="282" r="8" fill="var(--quiet)" /><circle cx="628" cy="276" r="8" fill="var(--quiet)" /><circle cx="655" cy="237" r="8" fill="var(--quiet)" /><circle cx="681" cy="252" r="8" fill="var(--quiet)" /><circle cx="707" cy="232" r="8" fill="var(--quiet)" /><circle cx="326" cy="71" r="9" fill="var(--text)" /><circle cx="326" cy="71" r="21" fill="none" stroke="var(--green)" stroke-width="5" /><path d="M0 0V420H760" fill="none" stroke="var(--text)" stroke-width="3" />
<text x="20" y="34" class="ax">Days to pay</text><text x="760" y="470" class="ax" text-anchor="end">Amount of the invoice</text><text x="366" y="85">Slow for its size</text>
```

</MultipleChoice>

### Interpretation Techniques {/* #interpretation-techniques */}

**Regression analysis** models the relationship between the amount being audited and one or more drivers, then compares the model's prediction with the recorded amount.

<Picture name="stadium-seats" />

**Example:** The auditor models Cub Entertainment's monthly revenue using active subscribers, average ticket price, and a seasonal index. The model predicts December revenue of \$4.2 million; recorded revenue is \$5.1 million. The \$900,000 difference exceeds the auditor's threshold. Investigation shows that management recorded \$850,000 of gift card sales as revenue instead of deferring them as a contract liability.

**Variance analysis** compares recorded amounts with budgets, prior periods, or benchmarks, such as identifying Kodiak Partners' departments that overspent budget by more than 10% and corroborating management's explanations. **Trend analysis** looks for unusual changes over time, such as a buildup of Bear Co.'s inventory over three years or a falling allowance-to-receivables ratio.

<MultipleChoice id="MCQ-AUD-00553">

An auditor's regression model predicts March revenue of \$2,400,000 for Cub Entertainment. Recorded revenue is \$2,750,000, including all \$300,000 of 12-month memberships sold in March with access from March 1. The investigation threshold is \$150,000. By what amount do the memberships overstate March revenue?

- \$200,000
  > This is the \$350,000 difference less the \$150,000 threshold. The threshold decides what needs investigating; it is not subtracted from a misstatement.
- [o] \$275,000
  > Only one-twelfth of the memberships, \$25,000, was earned in March, so \$300,000 - \$25,000 = \$275,000 should have been deferred.
- \$300,000
  > This defers the whole amount, but one month of access, \$25,000, was provided in March and is March revenue.
- \$350,000
  > This treats the entire gap between the model and the recorded amount as misstatement. The regression gives an expectation; the misstatement is what the investigation found and corroborated.

Regression gives an expectation, here \$2,400,000, and the \$350,000 difference from recorded revenue exceeds the threshold, so the auditor investigates. The cause is memberships recorded in full when sold. With 12 months of access starting March 1, March earns \$300,000 / 12 = \$25,000, so March revenue is overstated by \$300,000 - \$25,000 = \$275,000, which belongs in a contract liability. After the correction, recorded revenue of \$2,475,000 is \$75,000 above the expectation, inside the threshold.

</MultipleChoice>

#### Judging a Regression Model {/* #judging-a-regression-model */}

A regression's prediction is only as good as the model behind it, so before relying on one the auditor asks three questions.

**How well does the model fit?** The **coefficient of determination**, $R^2$, runs from 0 to 1 and gives the share of the variation in the account that the drivers explain. An $R^2$ of 0.94 means the drivers explain 94% of the month-to-month variation. A low $R^2$ means the prediction can miss by a wide margin, so the expectation is too imprecise to detect much.

<Picture name="fake-receipt" />

**Are the drivers independent of the amount being audited?** A driver built from the same records, such as receivables used to model sales, moves with any misstatement: a fictitious sale raises both, so the model predicts the misstatement instead of revealing it. Nonfinancial operating data from outside the accounting records, such as attendance or units shipped, make the best drivers.

**Are the drivers' data reliable?** A close fit built on untested data proves nothing, so the auditor tests the source of the drivers' data as for any expectation.

To use the model, the auditor applies its intercept and coefficient to the period's actual drivers. **Example:** The auditor models Cub Entertainment's monthly ticket revenue on attendance, using three years of data from a turnstile system whose controls the auditor tested. The model is revenue = \$150,000 + (\$40 × attendance), with an $R^2$ of 0.94. For a month with 50,000 visitors, the expectation is \$150,000 + (\$40 × 50,000) = \$2,150,000, which the auditor compares with recorded ticket revenue.

```drawing
id: FIG-AUD-00203
# The model turns visitors into expected revenue
text: A scatter plot of Cub Entertainment's 36 months, with visitors along the bottom and ticket revenue up the side. The model's line starts at $150,000 and rises by $40 for each visitor, and the dots stay close to it. At 50,000 visitors, the line is at $2,150,000, which is the expectation.
slide: aud/7.6/model/2
svg h=630
<path class="gr" d="M230 510H1040" /><text x="210" y="523" text-anchor="end" class="ax">$0</text><path class="gr" d="M230 372.9H1040" /><text x="210" y="385.9" text-anchor="end" class="ax">$1 million</text><path class="gr" d="M230 235.7H1040" /><text x="210" y="248.7" text-anchor="end" class="ax">$2 million</text><path class="gr" d="M230 98.6H1040" /><text x="210" y="111.6" text-anchor="end" class="ax">$3 million</text>
<text x="230" y="562" text-anchor="middle" class="ax">0</text><text x="432.5" y="562" text-anchor="middle" class="ax">20,000</text><text x="635" y="562" text-anchor="middle" class="ax">40,000</text><text x="837.5" y="562" text-anchor="middle" class="ax">60,000</text><text x="1040" y="562" text-anchor="middle" class="ax">80,000</text>
<g fill="var(--quiet)"><circle cx="420.7" cy="376.8" r="9" /><circle cx="423.2" cy="348" r="9" /><circle cx="433.1" cy="382.1" r="9" /><circle cx="445.6" cy="409.8" r="9" /><circle cx="456.8" cy="338.4" r="9" /><circle cx="492.9" cy="360.8" r="9" /><circle cx="500.4" cy="353.3" r="9" /><circle cx="501.7" cy="327.7" r="9" /><circle cx="544" cy="350.1" r="9" /><circle cx="555.2" cy="317.1" r="9" /><circle cx="564" cy="321.3" r="9" /><circle cx="578.9" cy="301.1" r="9" /><circle cx="606.3" cy="288.3" r="9" /><circle cx="646.2" cy="286.2" r="9" /><circle cx="657.4" cy="291.5" r="9" /><circle cx="666.2" cy="262.7" r="9" /><circle cx="671.1" cy="189.2" r="9" /><circle cx="681.1" cy="215.8" r="9" /><circle cx="693.6" cy="200.9" r="9" /><circle cx="698.6" cy="256.3" r="9" /><circle cx="748.4" cy="213.7" r="9" /><circle cx="773.3" cy="226.5" r="9" /><circle cx="780.8" cy="170" r="9" /><circle cx="802" cy="186" r="9" /><circle cx="815.7" cy="140.2" r="9" /><circle cx="828.2" cy="191.3" r="9" /><circle cx="848.1" cy="155.1" r="9" /><circle cx="850.6" cy="170" r="9" /><circle cx="861.8" cy="145.5" r="9" /><circle cx="876.8" cy="158.3" r="9" /><circle cx="907.9" cy="113.5" r="9" /><circle cx="909.2" cy="106" r="9" /><circle cx="915.4" cy="87.9" r="9" /><circle cx="937.8" cy="102.8" r="9" /><circle cx="945.3" cy="131.6" r="9" /><circle cx="952.8" cy="93.3" r="9" /></g>
<path d="M230 489.4L1040 50.6" stroke="var(--green)" stroke-width="6" fill="none" />
<path d="M736.2 510V241.1" stroke="var(--text)" stroke-width="4" stroke-dasharray="4 10" stroke-linecap="round" fill="none" /><circle cx="736.2" cy="215.1" r="11" fill="var(--text)" /><circle cx="736.2" cy="215.1" r="25" fill="none" stroke="var(--text)" stroke-width="5" />
<text x="635" y="614" text-anchor="middle" class="ax">Visitors in the month</text>
<text x="1110" y="90" class="ax">Each dot is one month's</text><text x="1110" y="138" class="ax">ticket revenue</text>
<text x="1110" y="250" font-weight="500">The model, in green</text><text x="1110" y="300">$150,000, plus $40 a visitor</text>
<text x="1110" y="412" font-weight="500">At 50,000 visitors</text><text x="1110" y="462">It expects $2,150,000</text>
[phone]
svg w=800 h=860
<path class="gr" d="M210 430H740" /><text x="190" y="443" text-anchor="end" class="ax">$0</text><path class="gr" d="M210 315.7H740" /><text x="190" y="328.7" text-anchor="end" class="ax">$1 million</text><path class="gr" d="M210 201.4H740" /><text x="190" y="214.4" text-anchor="end" class="ax">$2 million</text><path class="gr" d="M210 87.1H740" /><text x="190" y="100.1" text-anchor="end" class="ax">$3 million</text>
<text x="210" y="482" text-anchor="middle" class="ax">0</text><text x="475" y="482" text-anchor="middle" class="ax">40,000</text><text x="740" y="482" text-anchor="middle" class="ax">80,000</text>
<g fill="var(--quiet)"><circle cx="334.8" cy="319" r="9" /><circle cx="336.4" cy="295" r="9" /><circle cx="342.9" cy="323.4" r="9" /><circle cx="351.1" cy="346.5" r="9" /><circle cx="358.4" cy="287" r="9" /><circle cx="382" cy="305.7" r="9" /><circle cx="386.9" cy="299.4" r="9" /><circle cx="387.8" cy="278.1" r="9" /><circle cx="415.5" cy="296.8" r="9" /><circle cx="422.8" cy="269.2" r="9" /><circle cx="428.5" cy="272.8" r="9" /><circle cx="438.3" cy="255.9" r="9" /><circle cx="456.2" cy="245.3" r="9" /><circle cx="482.3" cy="243.5" r="9" /><circle cx="489.7" cy="247.9" r="9" /><circle cx="495.4" cy="223.9" r="9" /><circle cx="498.6" cy="162.6" r="9" /><circle cx="505.2" cy="184.9" r="9" /><circle cx="513.3" cy="172.4" r="9" /><circle cx="516.6" cy="218.6" r="9" /><circle cx="549.2" cy="183.1" r="9" /><circle cx="565.5" cy="193.7" r="9" /><circle cx="570.4" cy="146.7" r="9" /><circle cx="584.3" cy="160" r="9" /><circle cx="593.2" cy="121.8" r="9" /><circle cx="601.4" cy="164.4" r="9" /><circle cx="614.4" cy="134.2" r="9" /><circle cx="616.1" cy="146.7" r="9" /><circle cx="623.4" cy="126.2" r="9" /><circle cx="633.2" cy="136.9" r="9" /><circle cx="653.6" cy="99.6" r="9" /><circle cx="654.4" cy="93.4" r="9" /><circle cx="658.5" cy="78.3" r="9" /><circle cx="673.1" cy="90.7" r="9" /><circle cx="678" cy="114.7" r="9" /><circle cx="682.9" cy="82.7" r="9" /></g>
<path d="M210 412.9L740 47.1" stroke="var(--green)" stroke-width="6" fill="none" />
<path d="M541.2 430V210.3" stroke="var(--text)" stroke-width="4" stroke-dasharray="4 10" stroke-linecap="round" fill="none" /><circle cx="541.2" cy="184.3" r="11" fill="var(--text)" /><circle cx="541.2" cy="184.3" r="25" fill="none" stroke="var(--text)" stroke-width="5" />
<text x="475" y="574" text-anchor="middle" class="ax">Visitors in the month</text>
<text x="0" y="660" class="ax">Each dot is one month's ticket revenue</text>
<text x="0" y="726"><tspan font-weight="500">The model, in green:</tspan></text><text x="0" y="774">$150,000, plus $40 a visitor</text>
<text x="0" y="840"><tspan font-weight="500">At 50,000 visitors,</tspan> it expects $2,150,000</text>
```

<MultipleChoice id="MCQ-AUD-00554">

Using regression, an auditor models Polar Inc.'s monthly freight-out expense as \$20,000 + (\$3.50 × units shipped). In December, Year 2, Polar shipped 60,000 units, compared with 50,000 in December, Year 1, and received orders for 62,000. What expense should the auditor expect for the month?

- \$195,000
  > This applies the model to December, Year 1's 50,000 units. The expectation for December, Year 2, uses that month's actual units shipped.
- \$210,000
  > This multiplies 60,000 units by \$3.50 but leaves out the \$20,000 intercept, the fixed part of the monthly cost.
- [o] \$230,000
  > The model gives \$20,000 + (\$3.50 × 60,000) = \$20,000 + \$210,000 = \$230,000.
- \$237,000
  > This applies the model to the 62,000 units ordered. Freight-out is driven by units shipped, the driver the model was built on.

The auditor applies the model's intercept and coefficient to the period's actual driver: \$20,000 + (\$3.50 × 60,000) = \$230,000. The auditor compares recorded expense with that expectation and investigates a difference above the threshold set for the procedure. Units ordered and the prior year's shipments are not the driver the model uses for December, Year 2.

```drawing
id: FIG-AUD-00909
# The model turns units shipped into freight expense
text: A line chart of freight-out expense by units shipped. The line starts at $20,000 with no units and rises by $3.50 a unit. At the 60,000 units that Polar shipped in December, it is at $230,000.
chart h=460 x=0..70 y=0..300000:100000 $ xt="0 0, 20 20, 40 40, 60 60"
- line gray 0,20000 70,265000
- dot green 60,230000 at=61,165000 ;; $230,000
small Freight-out for a month, by thousands of units shipped
[phone]
chart h=460 x=0..70 y=0..300000:100000 $ xt="0 0, 20 20, 40 40, 60 60"
- line gray 0,20000 70,265000
- dot green 60,230000 at=45,110000 ;; $230,000
small Freight-out for a month, by thousands of units shipped
```

</MultipleChoice>

<MultipleChoice id="MCQ-AUD-00555">

Bear Co. runs 40 retail stores. As a substantive analytical procedure for sales, its auditor will build a regression model of monthly sales by store from 36 months of data. The auditor is choosing among four models, each with a different driver. Which of the following models would give the most reliable expectation of sales?

- Receivables from Bear's own sales ledger, with an $R^2$ of 0.97
  > Receivables come from the same sales entries being audited, so a fictitious sale would raise both and the model would predict the misstatement instead of revealing it.
- Store traffic counts, which the auditor tested, with an $R^2$ of 0.45
  > The data are reliable, but traffic explains less than half the variation in sales in this model, so the expectation would be too imprecise to detect much.
- Sales staff headcount from an untested spreadsheet, with an $R^2$ of 0.93
  > A close fit does not help when the driver's data are untested. An expectation is only as good as the data behind it.
- [o] Store traffic counts, which the auditor tested, with an $R^2$ of 0.91
  > Traffic counts are independent of the sales records, the auditor tested them, and they explain 91% of the variation in sales, so the model meets all three tests.

A regression model is judged on three questions: how well it fits ($R^2$, the share of the variation the drivers explain), whether the drivers are independent of the amount being audited, and whether the drivers' data are reliable. The receivables model fits best but fails independence, because receivables are built from the same sales entries. The headcount model rests on untested data, and the traffic model with an $R^2$ of 0.45 fits too poorly to give a precise expectation. Only the tested traffic counts with an $R^2$ of 0.91 pass all three.

```drawing
id: FIG-AUD-00910
# Three questions leave one model
text: Questions in order. Does the model fit past sales well? If no: Traffic model: 0.45 is low. Is its driver independent of sales? If no: Receivables model. Has the driver's data been tested? If no: Headcount model. At the end: Traffic model at 0.91.
fork
- Does the model fit past sales well? | No > Traffic model: 0.45 is low
- Is its driver independent of sales? | No > Receivables model
- Has the driver's data been tested? | No > Headcount model
- (end) Traffic model at 0.91
```

</MultipleChoice>

### Evaluating Exceptions {/* #evaluating-exceptions */}

When an ADA flags items, the auditor:

1. **Investigates the cause**: a misstatement, an unusual but legitimate transaction, or a data problem
2. **Measures the amount** and compares it with tolerable misstatement
3. **Identifies the assertions** affected
4. **Considers the population**: whether a systematic error implies a larger misstatement
5. **Decides whether more procedures are needed** or the ADA provides sufficient evidence

Every flagged item turns out to be one of three things, and only one of them is a misstatement:

```drawing
id: FIG-AUD-00204
# What stands out is one of three things
text: Three kinds of flagged items. A misstatement, such as a December sale that shipped in January. An unusual but legitimate transaction, such as a clearance sale at half the usual price. A data problem, such as a ship date left blank in the file.
slide: aud/7.6/weigh
buckets h=230
- ![marked-return] __=yellow A misstatement__
  - A December sale that shipped in January
- ![cooler-sale] Unusual, but legitimate
  - A clearance sale at half the usual price
- ![lost-records] A data problem
  - A ship date left blank in the file
```

<Picture name="catheter-desk" />

Asking for the ordinary explanation first is the habit to learn. In 2023, bills to Medicare for one kind of catheter rose by more than 5,000% in a year, for another kind by 163%, and for a third by about 16%. Before the agency that runs Medicare called anything wrong, it looked for an ordinary reason, such as a new product. For the first two, [it wrote in 2024](https://www.govinfo.gov/content/pkg/FR-2024-09-27/html/2024-22054.htm), it "was unable to identify a clear justification for the increases," so it left them out of the figures it uses to measure other providers. It left the third alone.

:::warning

An ADA that finds **no exceptions** does not prove the assertion is free of misstatement. The auditor must consider whether the analysis was designed well, whether the data were reliable, and whether the technique could have detected the misstatements that might exist.

:::

<MultipleChoice id="MCQ-AUD-00556">

To address a cutoff risk for Panda Industries' revenue, the auditor's ADA matches every Year 2 invoice, by order number, to reliable shipping data. Every invoice has a match. Which of the following is the most appropriate conclusion about cutoff?

- Cutoff is supported, because every invoice matched a shipment
  > No exceptions does not prove an assertion. A December invoice for a January shipment still matches by order number, so this design could not detect a cutoff error.
- Cutoff is supported, because the shipping data were tested
  > Reliable data are necessary but not enough. The technique must also be able to detect the misstatement at issue.
- [o] Cutoff is not tested, because the match ignores the dates
  > Cutoff concerns the period in which sales are recorded. The ADA would have to compare each invoice date with its shipment date to reveal a December invoice for a January shipment.
- Cutoff is not tested, because a full-population ADA is not evidence
  > A full-population ADA can provide direct evidence about assertions. The problem is this ADA's design, not the use of analytics.

An ADA that finds no exceptions does not prove the assertion is free of misstatement. The auditor considers whether the analysis was designed well, whether the data were reliable, and whether the technique could have detected the misstatements that might exist. Here the data were reliable, but the design fails the last test: matching invoices to shipments by order number speaks to occurrence, while cutoff needs a comparison of invoice and shipment dates for sales near year-end. The auditor reruns the ADA with a date comparison or performs other cutoff procedures.

```drawing
id: FIG-AUD-00911
# A late shipment still matches by order number
text: A timeline. December: Billed. January: Shipped. A period: Same order number. The match is by order number, so nothing is flagged.
timeline -1..1 pad=0
- year gray -1..0 Year 2
- year gray 0..1 Year 3
- -0.2 w=300 December ;; Billed
- 0.2 w=300 January ;; Shipped
- span green -0.2..0.2 Same order number
small The match is by order number, so nothing is flagged.
```

</MultipleChoice>

---

## Putting It Together: Auditing Revenue at Grizzly Inc. {/* #putting-it-together-auditing-revenue-at-grizzly-inc */}

Grizzly Inc., a midsize manufacturer, reports revenue of \$48 million.

- **Planning (descriptive):** The auditor imports all 32,000 sales transactions and summarizes them by month, customer, and product line. December revenue is 35% above the monthly average, and one customer accounts for 22% of annual revenue.
- **Risk assessment (diagnostic):** Drilling into December shows that 60% of the increase comes from five large orders in the last week of the year, a **cutoff** risk. The customer concentration raises a **valuation** (collectibility) risk.
- **Testing (full-population matching):** The auditor matches all 32,000 sales to shipping records. It finds 112 sales totaling \$1.3 million that were recorded in December but not shipped until January. The five large orders did ship before year-end.
- **Evaluation:** The \$1.3 million cutoff error exceeds tolerable misstatement of \$500,000. The auditor proposes moving the revenue to January, and management records the correction. Because the errors cluster at year-end, the auditor also considers whether they were intentional and evaluates the weakness in cutoff controls as a possible deficiency.
- **Documentation:** The workpapers record the objective, the data source and the reliability testing, the technique, the results, and the conclusion, linked to the **occurrence** and **cutoff** assertions for revenue.

The bullets make the analytic look simple. The rest of this section looks at the three places where it could have gone wrong.

### Getting the Two Files Right {/* #getting-the-two-files-right */}

The match needs two files that share an order number: the year's sales, and the shipments with their dates. The sales file covers Year 2, but the shipments file has to run on into January of Year 3. Without those January days, a sale that shipped late would look like a sale that never shipped at all.

The auditor then agrees the sales file to Grizzly's general ledger. Here, the file is too long:

| Sales file | Rows | Amount |
|---|---:|---:|
| As received | 32,014 | \$48,021,000 |
| Rows that are in the file a second time | (14) | (21,000) |
| **Without the copies** | **32,000** | **\$48,000,000** |
| General ledger | 32,000 | \$48,000,000 |

Before deleting the 14 rows, the auditor finds out where they came from. Here, the export made copies, so the auditor takes them out and documents the change. If Grizzly's books held the same sales twice, the 14 rows would be a \$21,000 misstatement of revenue, and deleting them would have hidden it.

The shipping dates matter most, because the whole conclusion rests on them. The auditor tests who can change them and agrees a sample of them to receipts signed by the trucking company. If the billing staff could type a December date over a January shipment, the match would find nothing wrong, and a clean result from bad data proves nothing.

### Matching the Dates, Not Only the Order Numbers {/* #matching-the-dates-not-only-the-order-numbers */}

A match on the order number shows only that a shipment exists. Two orders show why that is not enough:

| Order | Sale recorded | Shipped | Order number matches? | Recorded in the right year? |
|---|---|---|---|---|
| 6120 | December 29, Year 2 | December 29, Year 2 | Yes | Yes |
| 6135 | December 30, Year 2 | January 3, Year 3 | Yes | **No** |

So the software asks two questions about each sale. If there is no shipment, the sale may not be real (**occurrence**). If the shipment left after December 31, the sale was recorded too early (**cutoff**). At Grizzly, every sale has a shipment, 31,888 sales for \$46.7 million shipped by year-end, and the other 112 shipped from January 2 to January 5.

The match runs from the recorded sales to the shipments, so it says nothing about **completeness**. To find shipments that were never billed, the auditor runs it the other way, from the shipments to the sales.

### From a Notable Item to a Misstatement {/* #from-a-notable-item-to-a-misstatement */}

A sale that the software picks out is not yet an error. When the auditor follows it up, it can turn out to be one of three things:

- **A misstatement,** such as the 112 sales. The trucking company's receipts confirm that the goods left in January.
- **Unusual but valid,** such as the five large orders of the last week. They looked the most suspicious, and they shipped from December 28 to December 30.
- **A data problem,** such as a shipping date that somebody typed wrong.

Because the test covered every sale, the \$1.3 million is the misstatement itself. The auditor does not project it, as it would an error found in a sample. Grizzly's correction moves the sales out of Year 2, and puts the goods, which had not left yet, back into inventory at their cost:

```journal
Dec 31, Year 2
Dr. Sales Revenue[r] 1,300,000
Cr. Accounts Receivable[a] 1,300,000
```

```drawing
id: FIG-AUD-01724
# Without the January sales, December is an ordinary month
text: Three columns of monthly revenue at Grizzly. An average month has $4,000,000. December had $5,400,000 as it was recorded, and has $4,100,000 after $1,300,000 of sales moves to January.
slide: aud/7.8/judge/6
columns h=330 $
- gray Average month | 4000000
- gray December, // as recorded | 5400000
- green December, // corrected | 4100000
```

The results also lead to work that the match cannot do. It does not show whether the 31,888 other sales have the right price, or whether a customer may send the goods back. It does not show whether the customer that accounts for 22% of revenue will pay, so the auditor looks at cash received after year-end and at the allowance for credit losses.

---

## Summary {/* #summary */}

| Topic | Key Point |
|---|---|
| **ADA process** | Plan; access and prepare data; consider relevance and reliability; perform; evaluate and conclude |
| **Relational databases** | Tables of records and fields linked by primary and foreign keys; normalization stores each fact once |
| **Measurement scales** | Nominal, ordinal, interval, ratio; discrete or continuous |
| **Data preparation** | Specific extraction requests with control totals; documented cleaning that still reconciles to the source |
| **Four categories** | Descriptive, diagnostic, predictive, prescriptive |
| **Uses** | Risk assessment, tests of controls, tests of details, analytical procedures, overall conclusion |
| **Zero exceptions** | Not proof of no misstatement; consider design, data reliability, and sensitivity |

## Review Questions {/* #review-questions */}

These questions review the whole chapter. Some combine rules from more than one section.

<MultipleChoice id="MCQ-AUD-00557">

In Panda Industries' ERP system, the customers table identifies each record by customer number, and the invoices table by invoice number. Each invoice record also carries the customer's number. How is the customer number field in the invoices table best described?

- A primary key, measured on a nominal scale
  > The invoices table's primary key is the invoice number. A customer number repeats on every invoice to that customer, so it cannot identify each invoice uniquely.
- [o] A foreign key, measured on a nominal scale
  > On each invoice, the customer number refers to the primary key of the customers table, which makes it a foreign key, and as a label it is nominal data.
- A foreign key, measured on an ordinal scale
  > Ordinal data have a meaningful order, such as risk ratings. A customer number is a label whose digits rank nothing.
- A foreign key, measured on a ratio scale
  > Being made of digits does not make a field a quantity. Adding or averaging customer numbers produces a meaningless result.

A primary key uniquely identifies each record in its own table, and a foreign key is a field in one table that refers to another table's primary key. The customer number is the primary key of the customers table; on each invoice it is a foreign key, which is what lets the auditor join an invoice to its customer's record. As data, a customer number is a label, so it is nominal: useful for counting and grouping, such as invoices per customer, but not for arithmetic.

</MultipleChoice>

<MultipleChoice id="MCQ-AUD-00558">

Grizzly Inc.'s auditor will compute the days between each invoice's shipment date and invoice date, both stored as text in the same format. On what scale are the dates measured, and what must the auditor first do to the fields, respectively?

- [o] Interval; convert both fields from text to a date data type
  > Dates are ordered with equal gaps but no true zero, so differences between them are meaningful, and a program can subtract them only once they are stored as dates.
- Interval; standardize the text so every date reads the same way
  > The dates already share one format. Consistent text is still text, and text cannot be subtracted; the fields must be converted to a date data type.
- Nominal; convert both fields from text to a date data type
  > Nominal data are labels with no order. Dates are ordered, with equal gaps between days, so they are not nominal.
- Ratio; convert both fields from text to a date data type
  > Dates have no true zero, so a ratio of two dates means nothing, though the difference between them does. That makes them interval data.

Calendar dates are the standard example of interval data: they are ordered with equal gaps, so the days between two dates are meaningful, but there is no true zero. To compute those days, the fields must hold dates, not text, so the transform stage of ETL includes converting data types. Because the text already follows one format, standardizing it would change nothing. After the conversion, the auditor confirms that the prepared file still reconciles to the source totals.

</MultipleChoice>

<MultipleChoice id="MCQ-AUD-00559">

Panda Industries gives customers 90 days to return goods. To evaluate Panda's refund liability at December 31, Year 2, the auditor uses three years of sales and return data to estimate how many of the units Panda sold in the last 90 days of Year 2 customers will send back. Which of the following categories of data analytics is the auditor using?

- Descriptive
  > Descriptive analytics summarize what happened, such as last year's total returns. The auditor is estimating returns that have not happened yet.
- Diagnostic
  > Diagnostic analytics explain why something happened, such as drilling into a spike in returns. The auditor is estimating future returns, not explaining past ones.
- [o] Predictive
  > Estimating how many recent sales will be returned, from historical patterns, answers "What is likely to happen?", the question predictive analytics address.
- Prescriptive
  > Prescriptive analytics recommend what to do, such as where to concentrate testing. The auditor is estimating an outcome, not choosing a course of action.

Descriptive analytics answer what happened, diagnostic analytics why it happened, predictive analytics what is likely to happen, and prescriptive analytics what to do about it. A model that uses historical sales and returns to estimate the returns still to come from recent sales is predictive, like one that models expected bad debts from historical collections. The auditor compares the model's estimate with Panda's recorded refund liability.

</MultipleChoice>

<MultipleChoice id="MCQ-AUD-00560">

Planning the audit of Kodiak Partners, the auditor wants to see at a glance whether any of Kodiak's 25 accounting staff posted unusual numbers of journal entries late at night, which could point to a risk of management override. The auditor has every entry's user, posting date, posting time, and amount. Which of the following visualizations best suits this objective?

- A line chart of the number of entries posted each month
  > A line chart shows trends over time, but monthly totals hide both the users and the hours of posting.
- A histogram of entry amounts across all users and hours
  > A histogram shows the distribution of one variable, here the amounts. It says nothing about who posted entries or when.
- A scatter plot of each entry's amount against its user ID
  > A scatter plot shows the relationship between two measured variables. A user ID is only a label, and the plot leaves out the time of posting.
- [o] A heat map of entry counts by user and hour of posting
  > A heat map shows concentrations of activity, so a user with many entries in late-night hours stands out at once.

In risk assessment, ADAs look for journal entries posted at odd hours or by unusual users, two signs of possible management override. The objective is a concentration of activity across two categories, user and hour, which is what a heat map shows. Line charts show trends over time, histograms the distribution of one variable, and scatter plots the relationship between two variables. The auditor would then select the late-night entries for testing.

```drawing
id: FIG-AUD-00914
# Late-night entries stand out at a glance
text: A heat map with a row for each user and a column for each hour of the day. Most entries are posted in working hours, by everyone. One user has many entries at 11 in the evening and midnight, which stand out.
svg h=395
<text x="0" y="32" class="ax">Each user</text><rect x="200" y="0" width="54" height="42" rx="4" fill="var(--text)" opacity="0.07" /><rect x="260" y="0" width="54" height="42" rx="4" fill="var(--text)" opacity="0.05" /><rect x="320" y="0" width="54" height="42" rx="4" fill="var(--text)" opacity="0.06" /><rect x="380" y="0" width="54" height="42" rx="4" fill="var(--text)" opacity="0.05" /><rect x="440" y="0" width="54" height="42" rx="4" fill="var(--text)" opacity="0.05" /><rect x="500" y="0" width="54" height="42" rx="4" fill="var(--text)" opacity="0.05" /><rect x="560" y="0" width="54" height="42" rx="4" fill="var(--text)" opacity="0.07" /><rect x="620" y="0" width="54" height="42" rx="4" fill="var(--text)" opacity="0.05" /><rect x="680" y="0" width="54" height="42" rx="4" fill="var(--text)" opacity="0.38" /><rect x="740" y="0" width="54" height="42" rx="4" fill="var(--text)" opacity="0.3" /><rect x="800" y="0" width="54" height="42" rx="4" fill="var(--text)" opacity="0.3" /><rect x="860" y="0" width="54" height="42" rx="4" fill="var(--text)" opacity="0.34" /><rect x="920" y="0" width="54" height="42" rx="4" fill="var(--text)" opacity="0.34" /><rect x="980" y="0" width="54" height="42" rx="4" fill="var(--text)" opacity="0.3" /><rect x="1040" y="0" width="54" height="42" rx="4" fill="var(--text)" opacity="0.38" /><rect x="1100" y="0" width="54" height="42" rx="4" fill="var(--text)" opacity="0.3" /><rect x="1160" y="0" width="54" height="42" rx="4" fill="var(--text)" opacity="0.34" /><rect x="1220" y="0" width="54" height="42" rx="4" fill="var(--text)" opacity="0.3" /><rect x="1280" y="0" width="54" height="42" rx="4" fill="var(--text)" opacity="0.05" /><rect x="1340" y="0" width="54" height="42" rx="4" fill="var(--text)" opacity="0.05" /><rect x="1400" y="0" width="54" height="42" rx="4" fill="var(--text)" opacity="0.05" /><rect x="1460" y="0" width="54" height="42" rx="4" fill="var(--text)" opacity="0.06" /><rect x="1520" y="0" width="54" height="42" rx="4" fill="var(--text)" opacity="0.05" /><rect x="1580" y="0" width="54" height="42" rx="4" fill="var(--text)" opacity="0.05" /><rect x="200" y="48" width="54" height="42" rx="4" fill="var(--text)" opacity="0.05" /><rect x="260" y="48" width="54" height="42" rx="4" fill="var(--text)" opacity="0.05" /><rect x="320" y="48" width="54" height="42" rx="4" fill="var(--text)" opacity="0.07" /><rect x="380" y="48" width="54" height="42" rx="4" fill="var(--text)" opacity="0.06" /><rect x="440" y="48" width="54" height="42" rx="4" fill="var(--text)" opacity="0.05" /><rect x="500" y="48" width="54" height="42" rx="4" fill="var(--text)" opacity="0.05" /><rect x="560" y="48" width="54" height="42" rx="4" fill="var(--text)" opacity="0.07" /><rect x="620" y="48" width="54" height="42" rx="4" fill="var(--text)" opacity="0.05" /><rect x="680" y="48" width="54" height="42" rx="4" fill="var(--text)" opacity="0.3" /><rect x="740" y="48" width="54" height="42" rx="4" fill="var(--text)" opacity="0.38" /><rect x="800" y="48" width="54" height="42" rx="4" fill="var(--text)" opacity="0.46" /><rect x="860" y="48" width="54" height="42" rx="4" fill="var(--text)" opacity="0.3" /><rect x="920" y="48" width="54" height="42" rx="4" fill="var(--text)" opacity="0.3" /><rect x="980" y="48" width="54" height="42" rx="4" fill="var(--text)" opacity="0.3" /><rect x="1040" y="48" width="54" height="42" rx="4" fill="var(--text)" opacity="0.38" /><rect x="1100" y="48" width="54" height="42" rx="4" fill="var(--text)" opacity="0.34" /><rect x="1160" y="48" width="54" height="42" rx="4" fill="var(--text)" opacity="0.34" /><rect x="1220" y="48" width="54" height="42" rx="4" fill="var(--text)" opacity="0.46" /><rect x="1280" y="48" width="54" height="42" rx="4" fill="var(--text)" opacity="0.06" /><rect x="1340" y="48" width="54" height="42" rx="4" fill="var(--text)" opacity="0.06" /><rect x="1400" y="48" width="54" height="42" rx="4" fill="var(--text)" opacity="0.07" /><rect x="1460" y="48" width="54" height="42" rx="4" fill="var(--text)" opacity="0.07" /><rect x="1520" y="48" width="54" height="42" rx="4" fill="var(--text)" opacity="0.05" /><rect x="1580" y="48" width="54" height="42" rx="4" fill="var(--text)" opacity="0.05" /><rect x="200" y="96" width="54" height="42" rx="4" fill="var(--text)" opacity="0.05" /><rect x="260" y="96" width="54" height="42" rx="4" fill="var(--text)" opacity="0.05" /><rect x="320" y="96" width="54" height="42" rx="4" fill="var(--text)" opacity="0.07" /><rect x="380" y="96" width="54" height="42" rx="4" fill="var(--text)" opacity="0.06" /><rect x="440" y="96" width="54" height="42" rx="4" fill="var(--text)" opacity="0.07" /><rect x="500" y="96" width="54" height="42" rx="4" fill="var(--text)" opacity="0.06" /><rect x="560" y="96" width="54" height="42" rx="4" fill="var(--text)" opacity="0.07" /><rect x="620" y="96" width="54" height="42" rx="4" fill="var(--text)" opacity="0.05" /><rect x="680" y="96" width="54" height="42" rx="4" fill="var(--text)" opacity="0.3" /><rect x="740" y="96" width="54" height="42" rx="4" fill="var(--text)" opacity="0.34" /><rect x="800" y="96" width="54" height="42" rx="4" fill="var(--text)" opacity="0.38" /><rect x="860" y="96" width="54" height="42" rx="4" fill="var(--text)" opacity="0.46" /><rect x="920" y="96" width="54" height="42" rx="4" fill="var(--text)" opacity="0.38" /><rect x="980" y="96" width="54" height="42" rx="4" fill="var(--text)" opacity="0.34" /><rect x="1040" y="96" width="54" height="42" rx="4" fill="var(--text)" opacity="0.34" /><rect x="1100" y="96" width="54" height="42" rx="4" fill="var(--text)" opacity="0.3" /><rect x="1160" y="96" width="54" height="42" rx="4" fill="var(--text)" opacity="0.3" /><rect x="1220" y="96" width="54" height="42" rx="4" fill="var(--text)" opacity="0.46" /><rect x="1280" y="96" width="54" height="42" rx="4" fill="var(--text)" opacity="0.07" /><rect x="1340" y="96" width="54" height="42" rx="4" fill="var(--text)" opacity="0.07" /><rect x="1400" y="96" width="54" height="42" rx="4" fill="var(--text)" opacity="0.06" /><rect x="1460" y="96" width="54" height="42" rx="4" fill="var(--text)" opacity="0.06" /><rect x="1520" y="96" width="54" height="42" rx="4" fill="var(--text)" opacity="0.05" /><rect x="1580" y="96" width="54" height="42" rx="4" fill="var(--text)" opacity="0.05" /><rect x="200" y="144" width="54" height="42" rx="4" fill="var(--text)" opacity="0.07" /><rect x="260" y="144" width="54" height="42" rx="4" fill="var(--text)" opacity="0.06" /><rect x="320" y="144" width="54" height="42" rx="4" fill="var(--text)" opacity="0.05" /><rect x="380" y="144" width="54" height="42" rx="4" fill="var(--text)" opacity="0.05" /><rect x="440" y="144" width="54" height="42" rx="4" fill="var(--text)" opacity="0.07" /><rect x="500" y="144" width="54" height="42" rx="4" fill="var(--text)" opacity="0.06" /><rect x="560" y="144" width="54" height="42" rx="4" fill="var(--text)" opacity="0.07" /><rect x="620" y="144" width="54" height="42" rx="4" fill="var(--text)" opacity="0.06" /><rect x="680" y="144" width="54" height="42" rx="4" fill="var(--text)" opacity="0.46" /><rect x="740" y="144" width="54" height="42" rx="4" fill="var(--text)" opacity="0.3" /><rect x="800" y="144" width="54" height="42" rx="4" fill="var(--text)" opacity="0.34" /><rect x="860" y="144" width="54" height="42" rx="4" fill="var(--text)" opacity="0.46" /><rect x="920" y="144" width="54" height="42" rx="4" fill="var(--text)" opacity="0.38" /><rect x="980" y="144" width="54" height="42" rx="4" fill="var(--text)" opacity="0.3" /><rect x="1040" y="144" width="54" height="42" rx="4" fill="var(--text)" opacity="0.34" /><rect x="1100" y="144" width="54" height="42" rx="4" fill="var(--text)" opacity="0.3" /><rect x="1160" y="144" width="54" height="42" rx="4" fill="var(--text)" opacity="0.38" /><rect x="1220" y="144" width="54" height="42" rx="4" fill="var(--text)" opacity="0.46" /><rect x="1280" y="144" width="54" height="42" rx="4" fill="var(--text)" opacity="0.05" /><rect x="1340" y="144" width="54" height="42" rx="4" fill="var(--text)" opacity="0.05" /><rect x="1400" y="144" width="54" height="42" rx="4" fill="var(--text)" opacity="0.06" /><rect x="1460" y="144" width="54" height="42" rx="4" fill="var(--text)" opacity="0.06" /><rect x="1520" y="144" width="54" height="42" rx="4" fill="var(--text)" opacity="0.06" /><rect x="1580" y="144" width="54" height="42" rx="4" fill="var(--text)" opacity="0.05" /><rect x="200" y="192" width="54" height="42" rx="4" fill="var(--text)" opacity="0.05" /><rect x="260" y="192" width="54" height="42" rx="4" fill="var(--text)" opacity="0.06" /><rect x="320" y="192" width="54" height="42" rx="4" fill="var(--text)" opacity="0.06" /><rect x="380" y="192" width="54" height="42" rx="4" fill="var(--text)" opacity="0.07" /><rect x="440" y="192" width="54" height="42" rx="4" fill="var(--text)" opacity="0.05" /><rect x="500" y="192" width="54" height="42" rx="4" fill="var(--text)" opacity="0.06" /><rect x="560" y="192" width="54" height="42" rx="4" fill="var(--text)" opacity="0.07" /><rect x="620" y="192" width="54" height="42" rx="4" fill="var(--text)" opacity="0.06" /><rect x="680" y="192" width="54" height="42" rx="4" fill="var(--text)" opacity="0.46" /><rect x="740" y="192" width="54" height="42" rx="4" fill="var(--text)" opacity="0.34" /><rect x="800" y="192" width="54" height="42" rx="4" fill="var(--text)" opacity="0.38" /><rect x="860" y="192" width="54" height="42" rx="4" fill="var(--text)" opacity="0.38" /><rect x="920" y="192" width="54" height="42" rx="4" fill="var(--text)" opacity="0.3" /><rect x="980" y="192" width="54" height="42" rx="4" fill="var(--text)" opacity="0.38" /><rect x="1040" y="192" width="54" height="42" rx="4" fill="var(--text)" opacity="0.38" /><rect x="1100" y="192" width="54" height="42" rx="4" fill="var(--text)" opacity="0.38" /><rect x="1160" y="192" width="54" height="42" rx="4" fill="var(--text)" opacity="0.38" /><rect x="1220" y="192" width="54" height="42" rx="4" fill="var(--text)" opacity="0.3" /><rect x="1280" y="192" width="54" height="42" rx="4" fill="var(--text)" opacity="0.06" /><rect x="1340" y="192" width="54" height="42" rx="4" fill="var(--text)" opacity="0.05" /><rect x="1400" y="192" width="54" height="42" rx="4" fill="var(--text)" opacity="0.07" /><rect x="1460" y="192" width="54" height="42" rx="4" fill="var(--text)" opacity="0.07" /><rect x="1520" y="192" width="54" height="42" rx="4" fill="var(--green)" /><rect x="1580" y="192" width="54" height="42" rx="4" fill="var(--green)" /><rect x="200" y="240" width="54" height="42" rx="4" fill="var(--text)" opacity="0.06" /><rect x="260" y="240" width="54" height="42" rx="4" fill="var(--text)" opacity="0.07" /><rect x="320" y="240" width="54" height="42" rx="4" fill="var(--text)" opacity="0.07" /><rect x="380" y="240" width="54" height="42" rx="4" fill="var(--text)" opacity="0.05" /><rect x="440" y="240" width="54" height="42" rx="4" fill="var(--text)" opacity="0.05" /><rect x="500" y="240" width="54" height="42" rx="4" fill="var(--text)" opacity="0.06" /><rect x="560" y="240" width="54" height="42" rx="4" fill="var(--text)" opacity="0.06" /><rect x="620" y="240" width="54" height="42" rx="4" fill="var(--text)" opacity="0.06" /><rect x="680" y="240" width="54" height="42" rx="4" fill="var(--text)" opacity="0.34" /><rect x="740" y="240" width="54" height="42" rx="4" fill="var(--text)" opacity="0.34" /><rect x="800" y="240" width="54" height="42" rx="4" fill="var(--text)" opacity="0.3" /><rect x="860" y="240" width="54" height="42" rx="4" fill="var(--text)" opacity="0.34" /><rect x="920" y="240" width="54" height="42" rx="4" fill="var(--text)" opacity="0.34" /><rect x="980" y="240" width="54" height="42" rx="4" fill="var(--text)" opacity="0.3" /><rect x="1040" y="240" width="54" height="42" rx="4" fill="var(--text)" opacity="0.38" /><rect x="1100" y="240" width="54" height="42" rx="4" fill="var(--text)" opacity="0.3" /><rect x="1160" y="240" width="54" height="42" rx="4" fill="var(--text)" opacity="0.38" /><rect x="1220" y="240" width="54" height="42" rx="4" fill="var(--text)" opacity="0.34" /><rect x="1280" y="240" width="54" height="42" rx="4" fill="var(--text)" opacity="0.05" /><rect x="1340" y="240" width="54" height="42" rx="4" fill="var(--text)" opacity="0.05" /><rect x="1400" y="240" width="54" height="42" rx="4" fill="var(--text)" opacity="0.07" /><rect x="1460" y="240" width="54" height="42" rx="4" fill="var(--text)" opacity="0.05" /><rect x="1520" y="240" width="54" height="42" rx="4" fill="var(--text)" opacity="0.05" /><rect x="1580" y="240" width="54" height="42" rx="4" fill="var(--text)" opacity="0.05" /><rect x="200" y="288" width="54" height="42" rx="4" fill="var(--text)" opacity="0.05" /><rect x="260" y="288" width="54" height="42" rx="4" fill="var(--text)" opacity="0.05" /><rect x="320" y="288" width="54" height="42" rx="4" fill="var(--text)" opacity="0.07" /><rect x="380" y="288" width="54" height="42" rx="4" fill="var(--text)" opacity="0.05" /><rect x="440" y="288" width="54" height="42" rx="4" fill="var(--text)" opacity="0.05" /><rect x="500" y="288" width="54" height="42" rx="4" fill="var(--text)" opacity="0.05" /><rect x="560" y="288" width="54" height="42" rx="4" fill="var(--text)" opacity="0.06" /><rect x="620" y="288" width="54" height="42" rx="4" fill="var(--text)" opacity="0.05" /><rect x="680" y="288" width="54" height="42" rx="4" fill="var(--text)" opacity="0.46" /><rect x="740" y="288" width="54" height="42" rx="4" fill="var(--text)" opacity="0.46" /><rect x="800" y="288" width="54" height="42" rx="4" fill="var(--text)" opacity="0.46" /><rect x="860" y="288" width="54" height="42" rx="4" fill="var(--text)" opacity="0.34" /><rect x="920" y="288" width="54" height="42" rx="4" fill="var(--text)" opacity="0.3" /><rect x="980" y="288" width="54" height="42" rx="4" fill="var(--text)" opacity="0.3" /><rect x="1040" y="288" width="54" height="42" rx="4" fill="var(--text)" opacity="0.34" /><rect x="1100" y="288" width="54" height="42" rx="4" fill="var(--text)" opacity="0.34" /><rect x="1160" y="288" width="54" height="42" rx="4" fill="var(--text)" opacity="0.34" /><rect x="1220" y="288" width="54" height="42" rx="4" fill="var(--text)" opacity="0.34" /><rect x="1280" y="288" width="54" height="42" rx="4" fill="var(--text)" opacity="0.07" /><rect x="1340" y="288" width="54" height="42" rx="4" fill="var(--text)" opacity="0.05" /><rect x="1400" y="288" width="54" height="42" rx="4" fill="var(--text)" opacity="0.05" /><rect x="1460" y="288" width="54" height="42" rx="4" fill="var(--text)" opacity="0.05" /><rect x="1520" y="288" width="54" height="42" rx="4" fill="var(--text)" opacity="0.07" /><rect x="1580" y="288" width="54" height="42" rx="4" fill="var(--text)" opacity="0.07" />
<text x="200" y="382" class="ax">Midnight</text><text x="947" y="382" class="ax" text-anchor="middle">Noon</text><text x="1634" y="382" class="ax" text-anchor="end">11 p.m.</text>
[phone]
svg h=460
<text x="0" y="34" class="ax">A row for each user</text><rect x="0" y="56" width="56" height="42" rx="4" fill="var(--text)" opacity="0.07" /><rect x="64" y="56" width="56" height="42" rx="4" fill="var(--text)" opacity="0.05" /><rect x="128" y="56" width="56" height="42" rx="4" fill="var(--text)" opacity="0.06" /><rect x="192" y="56" width="56" height="42" rx="4" fill="var(--text)" opacity="0.05" /><rect x="256" y="56" width="56" height="42" rx="4" fill="var(--text)" opacity="0.3" /><rect x="320" y="56" width="56" height="42" rx="4" fill="var(--text)" opacity="0.3" /><rect x="384" y="56" width="56" height="42" rx="4" fill="var(--text)" opacity="0.46" /><rect x="448" y="56" width="56" height="42" rx="4" fill="var(--text)" opacity="0.3" /><rect x="512" y="56" width="56" height="42" rx="4" fill="var(--text)" opacity="0.38" /><rect x="576" y="56" width="56" height="42" rx="4" fill="var(--text)" opacity="0.05" /><rect x="640" y="56" width="56" height="42" rx="4" fill="var(--text)" opacity="0.05" /><rect x="704" y="56" width="56" height="42" rx="4" fill="var(--text)" opacity="0.06" /><rect x="0" y="106" width="56" height="42" rx="4" fill="var(--text)" opacity="0.06" /><rect x="64" y="106" width="56" height="42" rx="4" fill="var(--text)" opacity="0.05" /><rect x="128" y="106" width="56" height="42" rx="4" fill="var(--text)" opacity="0.05" /><rect x="192" y="106" width="56" height="42" rx="4" fill="var(--text)" opacity="0.05" /><rect x="256" y="106" width="56" height="42" rx="4" fill="var(--text)" opacity="0.34" /><rect x="320" y="106" width="56" height="42" rx="4" fill="var(--text)" opacity="0.3" /><rect x="384" y="106" width="56" height="42" rx="4" fill="var(--text)" opacity="0.3" /><rect x="448" y="106" width="56" height="42" rx="4" fill="var(--text)" opacity="0.38" /><rect x="512" y="106" width="56" height="42" rx="4" fill="var(--text)" opacity="0.3" /><rect x="576" y="106" width="56" height="42" rx="4" fill="var(--text)" opacity="0.06" /><rect x="640" y="106" width="56" height="42" rx="4" fill="var(--text)" opacity="0.05" /><rect x="704" y="106" width="56" height="42" rx="4" fill="var(--text)" opacity="0.05" /><rect x="0" y="156" width="56" height="42" rx="4" fill="var(--text)" opacity="0.05" /><rect x="64" y="156" width="56" height="42" rx="4" fill="var(--text)" opacity="0.05" /><rect x="128" y="156" width="56" height="42" rx="4" fill="var(--text)" opacity="0.07" /><rect x="192" y="156" width="56" height="42" rx="4" fill="var(--text)" opacity="0.06" /><rect x="256" y="156" width="56" height="42" rx="4" fill="var(--text)" opacity="0.38" /><rect x="320" y="156" width="56" height="42" rx="4" fill="var(--text)" opacity="0.3" /><rect x="384" y="156" width="56" height="42" rx="4" fill="var(--text)" opacity="0.46" /><rect x="448" y="156" width="56" height="42" rx="4" fill="var(--text)" opacity="0.38" /><rect x="512" y="156" width="56" height="42" rx="4" fill="var(--text)" opacity="0.3" /><rect x="576" y="156" width="56" height="42" rx="4" fill="var(--text)" opacity="0.05" /><rect x="640" y="156" width="56" height="42" rx="4" fill="var(--text)" opacity="0.07" /><rect x="704" y="156" width="56" height="42" rx="4" fill="var(--text)" opacity="0.05" /><rect x="0" y="206" width="56" height="42" rx="4" fill="var(--text)" opacity="0.05" /><rect x="64" y="206" width="56" height="42" rx="4" fill="var(--text)" opacity="0.05" /><rect x="128" y="206" width="56" height="42" rx="4" fill="var(--text)" opacity="0.05" /><rect x="192" y="206" width="56" height="42" rx="4" fill="var(--text)" opacity="0.06" /><rect x="256" y="206" width="56" height="42" rx="4" fill="var(--text)" opacity="0.34" /><rect x="320" y="206" width="56" height="42" rx="4" fill="var(--text)" opacity="0.46" /><rect x="384" y="206" width="56" height="42" rx="4" fill="var(--text)" opacity="0.34" /><rect x="448" y="206" width="56" height="42" rx="4" fill="var(--text)" opacity="0.34" /><rect x="512" y="206" width="56" height="42" rx="4" fill="var(--text)" opacity="0.46" /><rect x="576" y="206" width="56" height="42" rx="4" fill="var(--text)" opacity="0.07" /><rect x="640" y="206" width="56" height="42" rx="4" fill="var(--text)" opacity="0.05" /><rect x="704" y="206" width="56" height="42" rx="4" fill="var(--text)" opacity="0.05" /><rect x="0" y="256" width="56" height="42" rx="4" fill="var(--text)" opacity="0.05" /><rect x="64" y="256" width="56" height="42" rx="4" fill="var(--text)" opacity="0.05" /><rect x="128" y="256" width="56" height="42" rx="4" fill="var(--text)" opacity="0.07" /><rect x="192" y="256" width="56" height="42" rx="4" fill="var(--text)" opacity="0.06" /><rect x="256" y="256" width="56" height="42" rx="4" fill="var(--text)" opacity="0.46" /><rect x="320" y="256" width="56" height="42" rx="4" fill="var(--text)" opacity="0.34" /><rect x="384" y="256" width="56" height="42" rx="4" fill="var(--text)" opacity="0.46" /><rect x="448" y="256" width="56" height="42" rx="4" fill="var(--text)" opacity="0.3" /><rect x="512" y="256" width="56" height="42" rx="4" fill="var(--text)" opacity="0.3" /><rect x="576" y="256" width="56" height="42" rx="4" fill="var(--text)" opacity="0.06" /><rect x="640" y="256" width="56" height="42" rx="4" fill="var(--text)" opacity="0.05" /><rect x="704" y="256" width="56" height="42" rx="4" fill="var(--green)" /><rect x="0" y="306" width="56" height="42" rx="4" fill="var(--text)" opacity="0.05" /><rect x="64" y="306" width="56" height="42" rx="4" fill="var(--text)" opacity="0.06" /><rect x="128" y="306" width="56" height="42" rx="4" fill="var(--text)" opacity="0.06" /><rect x="192" y="306" width="56" height="42" rx="4" fill="var(--text)" opacity="0.05" /><rect x="256" y="306" width="56" height="42" rx="4" fill="var(--text)" opacity="0.3" /><rect x="320" y="306" width="56" height="42" rx="4" fill="var(--text)" opacity="0.46" /><rect x="384" y="306" width="56" height="42" rx="4" fill="var(--text)" opacity="0.46" /><rect x="448" y="306" width="56" height="42" rx="4" fill="var(--text)" opacity="0.46" /><rect x="512" y="306" width="56" height="42" rx="4" fill="var(--text)" opacity="0.34" /><rect x="576" y="306" width="56" height="42" rx="4" fill="var(--text)" opacity="0.06" /><rect x="640" y="306" width="56" height="42" rx="4" fill="var(--text)" opacity="0.05" /><rect x="704" y="306" width="56" height="42" rx="4" fill="var(--text)" opacity="0.05" /><rect x="0" y="356" width="56" height="42" rx="4" fill="var(--text)" opacity="0.07" /><rect x="64" y="356" width="56" height="42" rx="4" fill="var(--text)" opacity="0.06" /><rect x="128" y="356" width="56" height="42" rx="4" fill="var(--text)" opacity="0.05" /><rect x="192" y="356" width="56" height="42" rx="4" fill="var(--text)" opacity="0.05" /><rect x="256" y="356" width="56" height="42" rx="4" fill="var(--text)" opacity="0.46" /><rect x="320" y="356" width="56" height="42" rx="4" fill="var(--text)" opacity="0.34" /><rect x="384" y="356" width="56" height="42" rx="4" fill="var(--text)" opacity="0.46" /><rect x="448" y="356" width="56" height="42" rx="4" fill="var(--text)" opacity="0.34" /><rect x="512" y="356" width="56" height="42" rx="4" fill="var(--text)" opacity="0.46" /><rect x="576" y="356" width="56" height="42" rx="4" fill="var(--text)" opacity="0.05" /><rect x="640" y="356" width="56" height="42" rx="4" fill="var(--text)" opacity="0.06" /><rect x="704" y="356" width="56" height="42" rx="4" fill="var(--text)" opacity="0.07" />
<text x="0" y="448" class="ax">Midnight</text><text x="412" y="448" class="ax" text-anchor="middle">Noon</text><text x="760" y="448" class="ax" text-anchor="end">11 p.m.</text>
```

</MultipleChoice>

<MultipleChoice id="MCQ-AUD-00561">

The auditor plans to rely on Kodiak Corp.'s second approval of disbursements over \$10,000. An ADA using reliable data checks all 9,000 and flags 6, totaling \$84,000, with no second approval recorded. Tolerable misstatement is \$600,000. Which of the following should the auditor do next?

- Accept the control as effective, since \$84,000 is below tolerable misstatement
  > Whether a control operated effectively depends on the deviations and their causes, not on comparing their dollar amount with tolerable misstatement.
- [o] Investigate why each lacks approval and evaluate the effect on reliance
  > Each flagged item may be a deviation, an approval recorded outside the system, or a data problem. Confirmed deviations call into question the planned reliance on the control.
- Project the 6 deviations to the population and compare with the tolerable rate
  > The ADA covered the whole population, so there is nothing to project. The 6 flagged items are all the exceptions there are.
- Report the 6 disbursements to the audit committee as a material weakness
  > The auditor first investigates the exceptions and then evaluates the severity of any deficiency. Six unapproved payments do not by themselves establish a material weakness.

An ADA can test a control over the whole population, so the 6 flagged disbursements are every exception, not a sample. The auditor investigates the cause of each: a control deviation, an approval recorded somewhere the data did not capture, or a data problem. For confirmed deviations, the auditor makes specific inquiries to understand them and their potential consequences, then decides whether the tests still support the planned reliance, whether more tests of controls are needed, or whether the risk must be addressed with substantive procedures. Any deficiency is evaluated for severity before it is communicated.

</MultipleChoice>
