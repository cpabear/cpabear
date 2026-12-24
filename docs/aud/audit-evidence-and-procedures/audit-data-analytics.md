---
uid: aud-audit-data-analytics
description: "Audit data analytics: preparing data, the four kinds of analytics, and acting on outliers and results. Free AUD chapter with practice questions."
---

# Audit Data Analytics

For most of auditing's history, the auditor looked at a sample because looking at everything was impossible. **Audit data analytics (ADAs)** change that: with the right data and software, the auditor can analyze every transaction in a population, find the handful that look wrong, and focus the work there. This chapter covers what ADAs are and the process for performing them, the data skills the blueprint tests (how relational databases are structured, measurement scales, requesting and transforming data), the four categories of analytics, how ADAs are used at each stage of the audit, and how to read and act on the results. The reliability of the underlying data is covered in [Reliability of Data and Information](./reliability-of-data-and-information.md).

---

## What Audit Data Analytics Are {/* #what-audit-data-analytics-are */}

Audit data analytics are techniques for discovering and analyzing **patterns, anomalies, and other useful information** in the data underlying an audit, often across **entire populations**, through analysis, modeling, and visualization. They can be used in risk assessment, tests of controls, substantive procedures, and the overall conclusion.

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

The planning step is where many analytics go wrong. An analysis without a clear objective produces a list of oddities, not audit evidence.

<MultipleChoice id="MCQ-AUD-00540">

The audit team at Polar Inc. plans an ADA to identify Year 2 sales recorded without a matching shipment. It has defined the objective, the population, the technique, and what will count as a notable item. Polar's IT staff then extracted the sales and shipping tables, and the team transformed them into a usable form. Under the AICPA's ADA process, what should the team do next?

- Run the matching query on the prepared tables
  > Performing the ADA is the fourth step. Before relying on the data, the team must consider their relevance and reliability.
- [o] Test the data's completeness and accuracy
  > The third step, consider relevance and reliability, validates the data before the team relies on them, for example by agreeing record counts and totals to Polar's system.
- Investigate the sales the query flags as notable
  > Investigating notable items is part of the fifth step, evaluating the results, which comes after the ADA has been performed.
- Decide which assertion the analysis will address
  > That is part of the first step, planning, which the team has already completed by defining the objective.

The AICPA's ADA process has five steps: plan the ADA; access and prepare the data; consider the relevance and reliability of the data; perform the ADA; and evaluate the results and conclude. Polar's team has planned and has accessed and prepared the data, so it now validates the data, asking whether they are complete and accurate and whether they could have been altered, before running the query. Results built on unreliable data are not good audit evidence.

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

**Normalization** is the process of organizing tables so that each fact is stored only once. In a normalized design, a customer's address is kept in the customer table, not repeated on every invoice. That reduces redundancy and prevents inconsistencies, such as one invoice showing an old address and another the new one. For the auditor, the practical consequence is that answering most questions requires **joining** tables through their keys.

**Example:** Grizzly Inc.'s sales orders, shipments, and invoices sit in three tables linked by the order number. The auditor writes a query that joins the shipping table to the invoice table and lists shipments with no matching invoice. Each one is a possible unbilled, unrecorded sale, so the query tests the **completeness** of revenue.

The ISC chapters [Relational Databases](../../isc/data-management/relational-databases.md) and [Normalization and Database Review](../../isc/data-management/normalization-and-database-review.md) cover keys, integrity rules, and normalization in more depth, with an example of examining a database's structure.

<MultipleChoice id="MCQ-AUD-00541">

Bear Co.'s invoices table and shipments table are linked by order number, a foreign key in the invoices table. The shipments table holds every shipment from the start of Year 2 through February, Year 3. The auditor writes a query that lists each invoice recorded as Year 2 revenue whose order number has no matching record in the shipments table. Which assertion about Year 2 revenue does this query most directly test?

- Completeness
  > Completeness is tested in the other direction: listing shipments with no matching invoice, which points to sales that were never billed or recorded.
- Cutoff
  > Cutoff concerns sales recorded in the wrong period. It would be tested by comparing the invoice dates of matched records with their shipment dates, such as December invoices shipped in January.
- [o] Occurrence
  > An invoice with no shipment at all, even two months after year-end, may record a sale that never happened. Starting from recorded invoices and looking for support tests occurrence.
- Classification
  > Classification asks whether transactions were recorded in the proper accounts. Matching invoices to shipments says nothing about the accounts used.

A query that joins two tables and lists the records in one table with no match in the other works like a test of direction. Starting from recorded invoices and looking for the shipments that support them is the database version of vouching, so it tests occurrence. Starting from shipments and looking for invoices is tracing, which tests completeness, as in the Grizzly Inc. example above. Because the shipments table runs two months past year-end, an unmatched Year 2 invoice is not merely a late shipment; it has no shipment at all.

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

The auditor of Polar Inc. sends Polar's IT department a request for the year's sales transactions from its ERP system. The request names the source tables and fields, covers January 1 through December 31, Year 2, asks for a delimited text file, and includes a data dictionary template for Polar to fill in. Which additional item in the request would best let the auditor confirm that the file received contains every transaction?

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

<MultipleChoice id="MCQ-AUD-00544">

While preparing Bear Co.'s Year 2 vendor payment file for analysis, an audit staff member removes rows that look like duplicates, converts dates stored as text into date fields, and standardizes vendor names. The source system reported 18,400 payments totaling \$62.5 million; the cleaned file holds 18,150 payments totaling \$61.9 million. Tolerable misstatement for disbursements is \$900,000. What should the auditor do before running the analysis?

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

Grizzly Inc.'s gross margin fell from 38% to 32% this year. To find out why, the audit team breaks the decline down by product line, region, and month, and finds that it came almost entirely from one region, where a large customer began receiving volume rebates. Which category of data analytics did the team use?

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

**Example:** Planning the audit of Grizzly Inc., the team runs a Benford's Law analysis on all vendor payments over \$1,000. Payments beginning with the digit 8 occur far more often than expected. Investigation finds a procurement clerk who set up a fictitious vendor and billed between \$8,000 and \$8,999 each time, staying just under the \$10,000 level that requires a manager's approval.

<MultipleChoice id="MCQ-AUD-00547">

Planning the audit of Polar Inc., the auditor runs a Benford's Law analysis on all 40,000 employee expense reimbursements for Year 2. Reimbursements of \$5,000 or more require a vice president's approval. Benford's Law predicts that about 30% of amounts begin with the digit 1, about 10% with 4, and about 5% with 9. Which result would most likely point to a risk of misstatement?

- About 30% of the amounts begin with the digit 1
  > This matches what Benford's Law predicts for naturally occurring amounts, so it raises no flag.
- About 5% of the amounts begin with the digit 9
  > This matches the prediction for the digit 9, so it raises no flag.
- The share of each leading digit falls steadily from 1 to 9
  > A steady decline from 1 to 9 is the pattern Benford's Law predicts, so it is what the auditor expects to see.
- [o] About 16% of the amounts begin with the digit 4
  > This is far above the predicted 10%, and amounts from \$4,000 to \$4,999 sit just under the \$5,000 approval limit, which suggests claims kept under the limit to avoid review.

Benford's Law predicts the frequency of leading digits in many naturally occurring sets of amounts: about 30% begin with 1, and the share falls steadily to about 5% for 9. Results that match the prediction raise no flag. A leading digit of 4 on 16% of the amounts, against a predicted 10%, departs sharply, and with a \$5,000 approval limit it points to reimbursements kept just under the limit, as in the Grizzly Inc. example with the digit 8. The auditor drills into those amounts and plans more work on reimbursements.

</MultipleChoice>

#### When Benford's Law Fits {/* #when-benfords-law-fits */}

Benford's Law describes amounts that arise naturally, so a departure from it means something only in data that would otherwise follow it. Before running the test, the auditor asks whether the population fits. It generally does when the amounts come from ordinary business activity (quantities times prices, say), span several orders of magnitude, from tens of dollars to hundreds of thousands, and are numerous, usually a thousand or more records, so that chance swings in the counts even out.

Four kinds of data do not fit:

- **Assigned numbers**, such as check, invoice, or employee numbers, which are labels issued in sequence rather than amounts
- **Amounts with built-in limits**, such as meal claims capped at a daily allowance, which pile up at or just under the cap
- **Amounts set by policy or price**, such as fixed fees or a price list, which cluster at a few values
- **Small populations**, where the digit counts are too few to settle into any pattern

In data like these, the leading digits reflect the numbering system, the cap, or the price list, so a departure from Benford's Law is not a sign of misstatement and the analysis produces false alarms instead of evidence.

**Example:** Sloth Security's auditor considers two Year 2 populations for a Benford's Law test. Sloth's 30,000 vendor payments run from \$20 to \$400,000 and come from ordinary purchasing, so they suit the test. Its 4,800 monthly monitoring charges are billed at contract rates of \$250 or \$275, so every charge begins with the digit 2. That result reflects the price list, not a misstatement, and the test would tell the auditor nothing about the charges.

<MultipleChoice id="MCQ-AUD-00548">

Planning the audit of Polar Inc., the auditor wants to run a Benford's Law analysis on one of Polar's Year 2 populations to look for signs of fabricated amounts. Polar's controller says each population below was extracted from the ERP system and reconciled to the general ledger. Which population is best suited to the analysis?

- Check numbers of all 8,000 checks Polar issued during Year 2
  > Check numbers are assigned in sequence, so their leading digits depend on where the numbering started, not on any natural process.
- Amounts of 9,000 meal claims, each capped at a \$75 daily allowance
  > A built-in limit shapes the amounts, which bunch at or just under the cap. Their leading digits will depart from Benford's Law whether or not anything is wrong.
- [o] Amounts of all 60,000 vendor invoices, from \$12 to \$2.5 million
  > A large population of amounts from ordinary purchasing, spanning several orders of magnitude with no cap or set price, is the kind of data Benford's Law describes.
- Amounts of 3,000 monthly service fees, each billed at \$40 or \$90
  > Fees set by a price list cluster at two values, so every amount begins with 4 or 9. The pattern reflects the prices, not a misstatement.

Benford's Law is a useful benchmark only for data that would naturally follow it: numerous amounts from ordinary activity that span several orders of magnitude. Assigned numbers such as check numbers, amounts with built-in limits such as capped meal claims, and amounts set by policy or price such as fixed fees all have leading digits shaped by something other than chance, so a departure from Benford's Law would be a false alarm. The 60,000 vendor invoices, from \$12 to \$2.5 million, fit the law's conditions. That every population was reconciled to the general ledger supports its completeness but does not make it suitable for the test.

</MultipleChoice>

### Tests of Controls {/* #tests-of-controls */}

ADAs can test a control across the whole population instead of a sample: checking every purchase for a three-way match, confirming that every disbursement over the approval limit at Sloth Security carries the required authorization, or analyzing user access logs for conflicts in segregation of duties.

### Tests of Details {/* #tests-of-details */}

ADAs can provide direct evidence about assertions: matching the full revenue population to shipping records (occurrence and cutoff), comparing the inventory master file to the general ledger, or recalculating depreciation for every asset Bear Co. owns. When an analysis covers the whole population and the data are reliable, the auditor may not need a separate sample for that assertion. Under PCAOB amendments effective for fiscal years beginning on or after December 15, 2025, the auditor must investigate the items such an analysis flags, consider whether the items not flagged could still be materially misstated, and, if one analysis serves several purposes, achieve the objective of each (see [Substantive Procedures](./substantive-procedures.md)).

<MultipleChoice id="MCQ-AUD-00549">

To obtain evidence about the occurrence of sales, the auditor of Kodiak Corp., an issuer, matches all 250,000 of Kodiak's recorded sales for Year 2 to shipping records, using data the auditor has tested and found reliable. The analysis flags 30 sales with no matching shipment and finds a match for every other sale. Under PCAOB auditing standards, which of the following must the auditor do?

- Rely on the matched sales without considering them further
  > The amended PCAOB standards also require the auditor to consider whether items the analysis did not flag could still be materially misstated, for example sales matched to the wrong shipment.
- Vouch a random sample of the matched sales as well
  > When an analysis covers the whole population and the data are reliable, the auditor may not need a separate sample for that assertion.
- [o] Investigate the flagged sales and consider the others too
  > The amended PCAOB standards require the auditor to investigate the items an analysis flags and to consider whether items not flagged could still be materially misstated.
- Treat the 30 flagged sales as misstatements and project them
  > A flagged item may be a misstatement, a legitimate transaction, or a data problem, so each is investigated first. Projection is for samples, and here the whole population was tested.

ADAs can provide direct evidence about assertions, and a full-population match using reliable data may make a separate sample unnecessary. Under the PCAOB's amendments, the auditor must investigate the items such an analysis flags, consider whether the items not flagged could still be materially misstated, and, if one analysis serves several purposes, achieve the objective of each. Each of the 30 flagged sales may prove to be a misstatement, a legitimate transaction, or a data problem, and what the investigation finds decides whether more procedures are needed.

</MultipleChoice>

### Analytical Procedures and the Overall Conclusion {/* #analytical-procedures-and-the-overall-conclusion */}

ADAs sharpen analytical procedures: a regression of Polar Inc.'s monthly revenue on headcount, contract volume, and season gives a much more precise expectation than a simple trend. At the end of the audit, visualizing key ratios by quarter helps the auditor judge whether the statements as a whole fit what was learned during the audit.

### Journal Entry Analytics {/* #journal-entry-analytics */}

In every audit, AU-C 240 requires the auditor to test the appropriateness of journal entries, as a response to the risk of [management override](../audit-planning-and-risk-assessment/fraud-risk.md#management-override-a-fraud-risk-in-every-audit). Analytics let the auditor examine every entry in the year and pick out those with fraud characteristics, but two steps make the selection trustworthy.

**First, prove the population is complete.** An analysis of a journal entry file that is missing entries could miss exactly the ones that matter. The usual check is a **roll-forward**: for each account, the beginning balance (agreed to the prior year's audited balances) plus the debits and minus the credits in the file should equal the ending balance in the trial balance. For an account with a credit balance, such as a liability, the credits add and the debits subtract. Any difference means entries are missing from the file or the file holds entries the ledger does not, and the auditor resolves it before selecting anything.

**Example:** Bear Co.'s cash account began the year at \$400,000. The journal entry file shows debits to cash of \$2,150,000 and credits of \$2,300,000, which roll forward to \$400,000 + \$2,150,000 - \$2,300,000 = \$250,000. The trial balance shows \$310,000, so the file does not account for \$60,000 of net debits to cash, and the auditor asks why before testing.

**Second, use both dates.** Each entry carries an **effective date**, the period it affects, and a **posting date**, the day it was entered, often with the user and time. Entries posted after the books were closed but dated back into the year under audit change that year's results after the fact, and post-closing entries are among the fraud characteristics the auditor looks for. A filter on either date alone cannot find them; the auditor selects entries whose posting date falls after the close and whose effective date falls in the year under audit.

<MultipleChoice id="MCQ-AUD-00550">

Before testing journal entries at Polar Inc., the auditor rolls forward accounts receivable using Polar's journal entry file for Year 2. Receivables were \$820,000 at the beginning of the year, agreed to the prior year's audited statements. The file shows debits to receivables of \$5,400,000 and credits of \$5,150,000. The trial balance shows receivables of \$1,000,000 at December 31, Year 2, and an allowance for credit losses of \$45,000. By what amount does the file fail to reconcile to the trial balance?

- [o] \$70,000
  > The roll-forward gives \$820,000 + \$5,400,000 - \$5,150,000 = \$1,070,000, which is \$70,000 more than the \$1,000,000 in the trial balance.
- \$180,000
  > This is the change in the trial balance for the year (\$1,000,000 - \$820,000). The roll-forward compares that change with the file's net activity of \$250,000.
- \$250,000
  > This is the file's net activity (\$5,400,000 - \$5,150,000), not the difference. It leaves out the beginning balance and the trial balance.
- \$430,000
  > This treats the debits as decreases and the credits as increases. Receivables are an asset, so debits add. Reversing them gives \$820,000 - \$5,400,000 + \$5,150,000 = \$570,000, which is \$430,000 below the trial balance.

The roll-forward checks that the journal entry file is complete before the auditor relies on it to select entries. Receivables, an asset, roll forward as beginning balance plus debits minus credits: \$820,000 + \$5,400,000 - \$5,150,000 = \$1,070,000. The trial balance shows \$1,000,000, so the file holds \$70,000 more net debits than the ledger reflects, whether from entries in the file that never posted or credits missing from the file. The auditor resolves the difference before selecting entries. The allowance is a separate account and does not enter the roll-forward of receivables.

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

</MultipleChoice>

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

<MultipleChoice id="MCQ-AUD-00552">

The auditor of Grizzly Inc. wants to find customer invoices that took unusually long to collect for their size, because slow payment of an otherwise ordinary invoice may point to a dispute or a fictitious sale. The data include each invoice's amount, customer, invoice date, and number of days until payment. Which visualization best suits this objective?

- [o] A scatter plot of amount against days to pay
  > Plotting each invoice by its amount and its days to payment shows the relationship between the two, so invoices that fall far from the pattern stand out.
- A line chart of total collections by month
  > A line chart shows trends over time, such as seasonal collections, but it hides individual invoices and their size.
- A bar chart of total receivables by customer
  > A bar chart compares categories, such as customers, but totals hide the relationship between an invoice's size and how long it took to collect.
- A histogram of days to payment for every invoice
  > A histogram shows how one variable is distributed. It can show that some invoices were slow, but not whether an invoice was slow for its size.

Match the chart to the question. Bar charts compare categories, line charts show trends over time, histograms show the distribution of one variable, heat maps show concentrations of activity, and scatter plots show the relationship between two variables and the outliers from it. Here the objective is an outlier from a relationship (collection time for a given invoice size), so a scatter plot of amount against days to pay is the right tool. The auditor then investigates the outliers, for example by reading correspondence with those customers.

</MultipleChoice>

### Interpretation Techniques {/* #interpretation-techniques */}

**Regression analysis** models the relationship between the amount being audited and one or more drivers, then compares the model's prediction with the recorded amount.

**Example:** The auditor models Cub Entertainment's monthly revenue using active subscribers, average ticket price, and a seasonal index. The model predicts December revenue of \$4.2 million; recorded revenue is \$5.1 million. The \$900,000 difference exceeds the auditor's threshold. Investigation shows that management recorded \$850,000 of gift card sales as revenue instead of deferring them as a contract liability.

**Variance analysis** compares recorded amounts with budgets, prior periods, or benchmarks, such as identifying Kodiak Partners' departments that overspent budget by more than 10% and corroborating management's explanations. **Trend analysis** looks for unusual changes over time, such as a buildup of Bear Co.'s inventory over three years or a falling allowance-to-receivables ratio.

<MultipleChoice id="MCQ-AUD-00553">

The auditor models Cub Entertainment's monthly revenue by regression on active subscribers and a seasonal index. The model predicts March, Year 2, revenue of \$2,400,000; recorded March revenue is \$2,750,000, and the auditor's threshold for investigation is \$150,000. Investigation shows that Cub recorded \$300,000 of annual memberships sold in March entirely as March revenue. The membership contracts, which the auditor inspected, give 12 months of access starting March 1. By what amount is March revenue overstated because of the memberships?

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

**Are the drivers independent of the amount being audited?** A driver built from the same records, such as receivables used to model sales, moves with any misstatement: a fictitious sale raises both, so the model predicts the misstatement instead of revealing it. Nonfinancial operating data from outside the accounting records, such as attendance or units shipped, make the best drivers.

**Are the drivers' data reliable?** A close fit built on untested data proves nothing, so the auditor tests the source of the drivers' data as for any expectation.

To use the model, the auditor applies its intercept and coefficient to the period's actual drivers. **Example:** The auditor models Cub Entertainment's monthly ticket revenue on attendance, using three years of data from a turnstile system whose controls the auditor tested. The model is revenue = \$150,000 + (\$40 × attendance), with an $R^2$ of 0.94. For a month with 50,000 visitors, the expectation is \$150,000 + (\$40 × 50,000) = \$2,150,000, which the auditor compares with recorded ticket revenue.

<MultipleChoice id="MCQ-AUD-00554">

The auditor of Polar Inc. models monthly freight-out expense by regression on units shipped, using 36 months of data from a shipping system whose controls the auditor tested. The model is freight-out expense = \$20,000 + (\$3.50 × units shipped). In December, Year 2, Polar shipped 60,000 units and received orders for 62,000 units; in December, Year 1, it shipped 50,000 units. Recorded freight-out expense for December, Year 2, is \$262,000. What is the auditor's expectation of freight-out expense for December, Year 2?

- \$195,000
  > This applies the model to December, Year 1's 50,000 units. The expectation for December, Year 2, uses that month's actual units shipped.
- \$210,000
  > This multiplies 60,000 units by \$3.50 but leaves out the \$20,000 intercept, the fixed part of the monthly cost.
- [o] \$230,000
  > The model gives \$20,000 + (\$3.50 × 60,000) = \$20,000 + \$210,000 = \$230,000.
- \$237,000
  > This applies the model to the 62,000 units ordered. Freight-out is driven by units shipped, the driver the model was built on.

The auditor applies the model's intercept and coefficient to the period's actual driver: \$20,000 + (\$3.50 × 60,000) = \$230,000. Recorded expense of \$262,000 is \$32,000 above that expectation, which the auditor compares with the threshold set for the procedure. Units ordered and the prior year's shipments are not the driver the model uses for December, Year 2.

</MultipleChoice>

<MultipleChoice id="MCQ-AUD-00555">

Bear Co. runs 40 retail stores. As a substantive analytical procedure for sales, its auditor will build a regression model of monthly sales by store from 36 months of data. The auditor is choosing among four models, each with a different driver. Which model would give the most reliable expectation of sales?

- Receivables from Bear's own sales ledger, with an $R^2$ of 0.97
  > Receivables come from the same sales entries being audited, so a fictitious sale would raise both and the model would predict the misstatement instead of revealing it.
- Store traffic counts, which the auditor tested, with an $R^2$ of 0.45
  > The data are reliable, but traffic explains less than half the variation in sales in this model, so the expectation would be too imprecise to detect much.
- Sales staff headcount from an untested spreadsheet, with an $R^2$ of 0.93
  > A close fit does not help when the driver's data are untested. An expectation is only as good as the data behind it.
- [o] Store traffic counts, which the auditor tested, with an $R^2$ of 0.91
  > Traffic counts are independent of the sales records, the auditor tested them, and they explain 91% of the variation in sales, so the model meets all three tests.

A regression model is judged on three questions: how well it fits ($R^2$, the share of the variation the drivers explain), whether the drivers are independent of the amount being audited, and whether the drivers' data are reliable. The receivables model fits best but fails independence, because receivables are built from the same sales entries. The headcount model rests on untested data, and the traffic model with an $R^2$ of 0.45 fits too poorly to give a precise expectation. Only the tested traffic counts with an $R^2$ of 0.91 pass all three.

</MultipleChoice>

### Evaluating Exceptions {/* #evaluating-exceptions */}

When an ADA flags items, the auditor:

1. **Investigates the cause**: a misstatement, an unusual but legitimate transaction, or a data problem
2. **Measures the amount** and compares it with tolerable misstatement
3. **Identifies the assertions** affected
4. **Considers the population**: whether a systematic error implies a larger misstatement
5. **Decides whether more procedures are needed** or the ADA provides sufficient evidence

:::warning

An ADA that finds **no exceptions** does not prove the assertion is free of misstatement. The auditor must consider whether the analysis was designed well, whether the data were reliable, and whether the technique could have detected the misstatements that might exist.

:::

<MultipleChoice id="MCQ-AUD-00556">

To address a cutoff risk for revenue at Panda Industries, the auditor's ADA joins every invoice recorded in Year 2 to the shipments table by order number. Every invoice has a matching shipment, so the ADA reports no exceptions. The auditor extracted the shipments table directly from Panda's system and tested its reliability. What is the most appropriate conclusion about cutoff?

- Cutoff is supported, because every invoice matched a shipment
  > No exceptions does not prove an assertion. A December invoice for a January shipment still matches by order number, so this design could not detect a cutoff error.
- Cutoff is supported, because the shipping data were tested
  > Reliable data are necessary but not enough. The technique must also be able to detect the misstatement at issue.
- [o] Cutoff is not tested, because the match ignores the dates
  > Cutoff concerns the period in which sales are recorded. The ADA would have to compare each invoice date with its shipment date to reveal a December invoice for a January shipment.
- Cutoff is not tested, because a full-population ADA is not evidence
  > A full-population ADA can provide direct evidence about assertions. The problem is this ADA's design, not the use of analytics.

An ADA that finds no exceptions does not prove the assertion is free of misstatement. The auditor considers whether the analysis was designed well, whether the data were reliable, and whether the technique could have detected the misstatements that might exist. Here the data were reliable, but the design fails the last test: matching invoices to shipments by order number speaks to occurrence, while cutoff needs a comparison of invoice and shipment dates for sales near year-end. The auditor reruns the ADA with a date comparison or performs other cutoff procedures.

</MultipleChoice>

---

## Putting It Together: Auditing Revenue at Grizzly Inc. {/* #putting-it-together-auditing-revenue-at-grizzly-inc */}

Grizzly Inc., a midsize manufacturer, reports revenue of \$48 million.

- **Planning (descriptive):** The auditor imports all 32,000 sales transactions and summarizes them by month, customer, and product line. December revenue is 35% above the monthly average, and one customer accounts for 22% of annual revenue.
- **Risk assessment (diagnostic):** Drilling into December shows that 60% of the increase comes from five large orders in the last week of the year, a **cutoff** risk. The customer concentration raises a **valuation** (collectibility) risk.
- **Testing (full-population matching):** The auditor matches all 32,000 sales to shipping records. It finds 112 sales totaling \$1.3 million that were recorded in December but not shipped until January. The five large orders did ship before year-end.
- **Evaluation:** The \$1.3 million cutoff error exceeds tolerable misstatement of \$500,000. The auditor proposes moving the revenue to January, and management records the correction. Because the errors cluster at year-end, the auditor also considers whether they were intentional and evaluates the weakness in cutoff controls as a possible deficiency.
- **Documentation:** The workpapers record the objective, the data source and the reliability testing, the technique, the results, and the conclusion, linked to the **occurrence** and **cutoff** assertions for revenue.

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

Panda Industries' ERP system keeps a customers table, in which each record is identified by its customer number, and an invoices table, in which each record is identified by its invoice number. Each invoice record also carries the number of the customer billed. The auditor will join the two tables to compare each invoice with the customer's credit limit. As it appears in the invoices table, how is the customer number field best described?

- A primary key, measured on a nominal scale
  > The invoices table's primary key is the invoice number. A customer number repeats on every invoice to that customer, so it cannot identify each invoice uniquely.
- [o] A foreign key, measured on a nominal scale
  > On each invoice, the customer number refers to the primary key of the customers table, which makes it a foreign key, and as a label it is nominal data.
- A foreign key, measured on an ordinal scale
  > Ordinal data have a meaningful order, such as risk ratings. A customer number is a label whose digits rank nothing.
- A foreign key, measured on a ratio scale
  > Being made of digits does not make a field a quantity. Adding or averaging customer numbers produces a meaningless result.

A primary key uniquely identifies each record in its own table, and a foreign key is a field in one table that refers to another table's primary key. The customer number is the primary key of the customers table; on each invoice it is a foreign key, which is what lets the auditor join an invoice to its customer's credit limit. As data, a customer number is a label, so it is nominal: useful for counting and grouping, such as invoices per customer, but not for arithmetic.

</MultipleChoice>

<MultipleChoice id="MCQ-AUD-00558">

Grizzly Inc.'s auditor plans to compute, for every Year 2 invoice, the number of days between the shipment date and the invoice date, to look for sales billed before the goods shipped. In the file Grizzly provided, both date fields are stored as text, all in the same month/day/year format. On what scale are the dates measured, and what must the auditor do to the fields before computing the days, respectively?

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

Panda Industries gives customers 90 days to return goods. To evaluate Panda's refund liability at December 31, Year 2, the auditor uses three years of sales and return data to estimate how many of the units Panda sold in the last 90 days of Year 2 customers will send back. Which category of data analytics is the auditor using?

- Descriptive
  > Descriptive analytics summarize what happened, such as last year's total returns. The auditor is estimating returns that have not happened yet.
- Diagnostic
  > Diagnostic analytics explain why something happened, such as drilling into a spike in returns. The auditor is estimating future returns, not explaining past ones.
- [o] Predictive
  > Estimating how many recent sales will be returned, from historical patterns, answers "What is likely to happen?", the question predictive analytics address.
- Prescriptive
  > Prescriptive analytics recommend what to do, such as where to concentrate testing. The auditor is estimating an outcome, not choosing a course of action.

Descriptive analytics answer what happened, diagnostic analytics why it happened, predictive analytics what is likely to happen, and prescriptive analytics what to do about it. A model that uses historical sales and returns to estimate the returns still to come from recent sales is predictive, like the table's example of modeling expected bad debts from historical collections. The auditor compares the model's estimate with Panda's recorded refund liability.

</MultipleChoice>

<MultipleChoice id="MCQ-AUD-00560">

Planning the audit of Kodiak Partners, the auditor wants to see at a glance whether any of Kodiak's 25 accounting staff posted unusual numbers of journal entries late at night, which could point to a risk of management override. The auditor has every entry's user, posting date, posting time, and amount. Which visualization best suits this objective?

- A line chart of the number of entries posted each month
  > A line chart shows trends over time, but monthly totals hide both the users and the hours of posting.
- A histogram of entry amounts across all users and hours
  > A histogram shows the distribution of one variable, here the amounts. It says nothing about who posted entries or when.
- A scatter plot of each entry's amount against its user ID
  > A scatter plot shows the relationship between two measured variables. A user ID is only a label, and the plot leaves out the time of posting.
- [o] A heat map of entry counts by user and hour of posting
  > A heat map shows concentrations of activity, so a user with many entries in late-night hours stands out at once.

In risk assessment, ADAs look for journal entries posted at odd hours or by unusual users, two signs of possible management override. The objective is a concentration of activity across two categories, user and hour, which is what a heat map shows. Line charts show trends over time, histograms the distribution of one variable, and scatter plots the relationship between two variables. The auditor would then select the late-night entries for testing.

</MultipleChoice>

<MultipleChoice id="MCQ-AUD-00561">

As a test of controls, the auditor of Kodiak Corp., a nonissuer, uses an ADA to check all 9,000 of Kodiak's Year 2 disbursements over \$10,000 for the second approval Kodiak's policy requires. The auditor tested the data and found them reliable. The ADA flags 6 disbursements, totaling \$84,000, with no second approval recorded. Tolerable misstatement for disbursements is \$600,000, and the auditor had planned to rely on the control. What should the auditor do next?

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
