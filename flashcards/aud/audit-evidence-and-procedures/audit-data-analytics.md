---
chapter: aud-audit-data-analytics
---

## ada-process-steps
title: Steps of the ADA process
section: the-ada-process

What are the five steps for performing an audit data analytic (ADA), in order?

???

1. **Plan** the ADA: objective, population, technique, and what counts as a notable item.
2. **Access and prepare** the data.
3. Consider the data's **relevance and reliability**.
4. **Perform** the ADA.
5. **Evaluate** the results and conclude.

Reliability comes before the analysis is run, not after.

## record-vs-field
title: Record vs. field
section: relational-databases

In a database table of customers, what is a record and what is a field?

???

**Record:** a row, which is one customer.

**Field**, also called an **attribute**: a column, such as the customer's name or credit limit.

## primary-vs-foreign-key
title: Primary key vs. foreign key
section: relational-databases

An invoice table has an invoice number and a customer number on each row. Which is the primary key and which is a foreign key?

???

- **Primary key:** the invoice number, which uniquely identifies each record in the table.
- **Foreign key:** the customer number, which refers to the primary key of the customer table and so links the two tables.

## normalization
title: Normalization
section: relational-databases

What is normalization of a database, and what does it mean for an auditor who wants to analyze the data?

???

Organizing tables so that **each fact is stored only once**, which reduces redundancy and prevents inconsistencies.

The practical consequence is that the auditor usually has to **join** tables through their keys to answer a question.

## unmatched-shipments-query
title: Shipments with no matching invoice
section: relational-databases

An auditor joins the shipping table to the invoice table and lists shipments that have no invoice. Which assertion about revenue does the query test?

???

**Completeness.** Each unmatched shipment is a possible unbilled, unrecorded sale.

## measurement-scales
title: Four measurement scales
section: measurement-scales

What are the four measurement scales for data, and what does each one add to the one before it?

???

| Scale | What the data have |
|---|---|
| **Nominal** | Labels with no order |
| **Ordinal** | A meaningful order, unequal gaps |
| **Interval** | Order and equal gaps, no true zero |
| **Ratio** | Order, equal gaps, and a true zero |

Only ratio data support all arithmetic, including ratios.

## classify-by-scale
title: Classifying fields by scale
section: measurement-scales

Classify each field by measurement scale: customer credit rating, invoice date, vendor ID, and invoice amount.

???

- Customer credit rating: **ordinal**
- Invoice date: **interval**
- Vendor ID: **nominal**, even if it is a number, so an average of vendor IDs means nothing
- Invoice amount: **ratio**

## discrete-vs-continuous
title: Discrete vs. continuous data
section: measurement-scales

What is the difference between discrete and continuous data?

???

**Discrete** data take countable values, such as the number of invoices or employees.

**Continuous** data can take any value in a range, such as weight or elapsed time.

## data-extraction-request
title: Data extraction request
section: requesting-data

Besides naming the source system, tables, fields, and period, what should a data extraction request ask for so the auditor can check that the extraction is complete?

???

**Control totals**: the record counts and dollar totals that should accompany the file.

A data dictionary describing each field also helps, but its job is to help the auditor interpret the data correctly.

## etl-stages
title: Extract, transform, load
section: transforming-data

What happens at each stage of extract, transform, load (ETL)?

???

- **Extract:** pull the data from the source system.
- **Transform:** clean and convert it, such as removing duplicates, standardizing dates, and joining tables.
- **Load:** import it into the analysis tool.

## reconciling-prepared-data
title: Checking data after cleaning
section: transforming-data

An auditor cleans a client's data file before analyzing it. What two things should the auditor do about the cleaning, and why?

???

1. **Document** every transformation.
2. Confirm that the prepared data still **reconcile to the source totals**.

Cleaning can silently drop records.

## structured-vs-unstructured
title: Structured vs. unstructured data
section: structured-and-unstructured-data

A payroll register, a set of scanned lease contracts, and a folder of emails: which are structured data, and which are unstructured?

???

**Structured:** the payroll register, which fits predefined rows and fields.

**Unstructured:** the contracts and emails. They have no predefined format and must be processed before analysis, which raises extra questions about completeness and extraction accuracy.

## four-categories-of-analytics
title: Four categories of analytics
section: four-categories-of-analytics

What question does each of the four categories of analytics answer?

???

- **Descriptive:** What happened?
- **Diagnostic:** Why did it happen?
- **Predictive:** What is likely to happen?
- **Prescriptive:** What should we do about it?

Most audit analytics in use today are descriptive or diagnostic.

## classify-freight-drilldown
title: Classifying a drill-down analysis
section: four-categories-of-analytics

Freight expense jumped 25% in the second quarter. The auditor breaks the increase down by carrier and region to find its source. Which category of analytics is this?

???

**Diagnostic.** It asks why something happened. Summarizing freight expense by month, with no search for a cause, would be descriptive.

## classify-risk-score-analytic
title: Classifying a risk score analysis
section: four-categories-of-analytics

The auditor scores each of a client's warehouses for risk and uses the scores to decide which ones to visit. Which category of analytics is this?

???

**Prescriptive.** It tells the auditor what to do. Modeling what is likely to happen, such as expected losses, would be predictive.

## spike-below-approval-limit
title: Unexpected leading digit in payments
section: risk-assessment

A Benford's Law analysis of vendor payments shows far more amounts starting with the digit 4 than expected. Payments of \$5,000 or more need a manager's approval. What risk does this suggest?

???

**Payments kept just under the approval limit**, possibly to a fictitious vendor. A cluster between \$4,000 and \$4,999 would avoid the manager's review, so the auditor investigates those payments.

## benford-conditions
title: When Benford's Law fits
section: when-benfords-law-fits

What three features make a population suitable for a Benford's Law analysis?

???

The amounts:

1. Come from **ordinary business activity**, such as quantities times prices.
2. Span **several orders of magnitude**.
3. Are **numerous**, usually a thousand or more records.

## benford-misfits
title: When Benford's Law does not fit
section: when-benfords-law-fits

What four kinds of data do not suit a Benford's Law analysis?

???

1. **Assigned numbers**, such as check or invoice numbers.
2. Amounts with **built-in limits**, such as capped meal claims.
3. Amounts **set by policy or price**, such as fixed fees.
4. **Small populations**.

In these, a departure from Benford's Law is a false alarm, not a sign of misstatement.

## benford-population-choice
title: Choosing a population for Benford's Law
section: when-benfords-law-fits

Which population suits a Benford's Law analysis: 20,000 vendor payments from \$30 to \$500,000, or 9,000 membership fees billed at \$45 or \$49 each?

???

**The vendor payments.** They come from ordinary purchasing and span several orders of magnitude.

Every membership fee starts with the digit 4 because of the price list, so the test would tell the auditor nothing about the fees.

## journal-entry-roll-forward
title: Roll-forward of a journal entry file
section: journal-entry-analytics

Accounts payable began the year at \$300,000. The journal entry file shows credits of \$900,000 and debits of \$850,000 to the account. The trial balance shows \$330,000. Is the file ready for journal entry testing?

???

**No.** The file rolls forward to \$300,000 + \$900,000 - \$850,000 = \$350,000, which is \$20,000 off the trial balance.

Either entries are missing from the file, or it holds entries the ledger does not. The auditor resolves the difference before selecting any entries.

## post-closing-entry-filter
title: Finding post-closing entries
section: journal-entry-analytics

Which dates does an auditor filter on to find journal entries made after the books closed but dated back into the year under audit?

???

**Both dates:** a **posting date** (when it was entered) after the close, and an **effective date** (the period it affects) within the year under audit.

A filter on either date alone cannot find these entries.

## choosing-a-visualization
title: Choosing a visualization
section: visualizations

Which visualization best shows each of these: a trend over time, outliers in a relationship, concentrations of activity, a frequency distribution, and a comparison of categories?

???

- Trend over time: **line chart**
- Relationship and outliers: **scatter plot**
- Concentrations of activity: **heat map**
- Frequency distribution: **histogram**
- Comparison of categories: **bar or column chart**

## r-squared
title: Coefficient of determination
section: judging-a-regression-model

A regression model of monthly revenue has an $R^2$ of 0.90. What does that tell the auditor?

???

**The drivers explain 90% of the variation in revenue.** $R^2$ runs from 0 to 1.

A low $R^2$ means the expectation is too imprecise to detect much. A high one proves nothing if the drivers' data are unreliable.

## independent-drivers
title: Choosing a regression driver
section: judging-a-regression-model

An auditor models sales using year-end receivables as the driver. Why is that a poor choice, and what would be better?

???

Receivables come from the **same records** as sales. A fictitious sale raises both, so the model predicts the misstatement instead of revealing it.

**Nonfinancial operating data** from outside the accounting records, such as units shipped or attendance, make the best drivers.

## regression-expectation
title: Expectation from a regression model
section: judging-a-regression-model

A model gives monthly revenue = \$200,000 + (\$30 × units shipped). In March, 10,000 units shipped and recorded revenue is \$560,000. How far is recorded revenue from the expectation?

???

**\$60,000 above it.** The expectation is \$200,000 + (\$30 × 10,000) = \$500,000. The auditor investigates if \$60,000 exceeds the threshold.

## flagged-items-steps
title: Handling items an ADA flags
section: evaluating-exceptions

When an ADA flags exceptions, what five things does the auditor do?

???

1. **Investigate the cause**: a misstatement, an unusual but legitimate item, or a data problem.
2. **Measure the amount** against tolerable misstatement.
3. **Identify the assertions** affected.
4. **Consider the population**: does a systematic error imply more?
5. **Decide** whether more procedures are needed.

## no-exceptions
title: ADA with no exceptions
section: evaluating-exceptions

An ADA covers every transaction in the population and finds no exceptions. Does that prove the assertion is free of misstatement?

???

**No.** The auditor still considers whether the analysis was designed well, whether the data were reliable, and whether the technique could have detected the misstatements that might exist.
