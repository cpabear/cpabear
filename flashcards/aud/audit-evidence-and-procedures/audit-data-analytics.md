---
chapter: aud-audit-data-analytics
---

## ada-process-steps
title: Steps of the ADA process
section: the-ada-process

Audit data analytic (ADA): five steps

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

Database record vs. field

???

**Record:** a row, which is one customer.

**Field**, also called an **attribute**: a column, such as the customer's name or credit limit.

## primary-vs-foreign-key
title: Primary key vs. foreign key
section: relational-databases

Invoice table: primary vs. foreign key

???

- **Primary key:** the invoice number, which uniquely identifies each record in the table.
- **Foreign key:** the customer number, which refers to the primary key of the customer table and so links the two tables.

## normalization
title: Normalization
section: relational-databases

Database normalization

???

Organizing tables so that **each fact is stored only once**, which reduces redundancy and prevents inconsistencies.

The practical consequence is that the auditor usually has to **join** tables through their keys to answer a question.

## unmatched-shipments-query
title: Shipments with no matching invoice
section: relational-databases

Shipments with no invoice: which revenue assertion?

???

**Completeness.** Each unmatched shipment is a possible unbilled, unrecorded sale.

## measurement-scales
title: Four measurement scales
section: measurement-scales

Four measurement scales, and what each adds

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

Measurement scale: credit rating, date, vendor ID, amount

???

- Customer credit rating: **ordinal**
- Invoice date: **interval**
- Vendor ID: **nominal**, even if it is a number, so an average of vendor IDs means nothing
- Invoice amount: **ratio**

## discrete-vs-continuous
title: Discrete vs. continuous data
section: measurement-scales

Discrete vs. continuous data

???

**Discrete** data take countable values, such as the number of invoices or employees.

**Continuous** data can take any value in a range, such as weight or elapsed time.

## data-extraction-request
title: Data extraction request
section: requesting-data

Data request: item that checks completeness

???

**Control totals**: the record counts and dollar totals that should accompany the file.

A data dictionary describing each field also helps, but its job is to help the auditor interpret the data correctly.

## etl-stages
title: Extract, transform, load
section: transforming-data

Extract, transform, load (ETL)

???

- **Extract:** pull the data from the source system.
- **Transform:** clean and convert it, such as removing duplicates, standardizing dates, and joining tables.
- **Load:** import it into the analysis tool.

## reconciling-prepared-data
title: Checking data after cleaning
section: transforming-data

Cleaning client data: two duties, and why

???

1. **Document** every transformation.
2. Confirm that the prepared data still **reconcile to the source totals**.

Cleaning can silently drop records.

## structured-vs-unstructured
title: Structured vs. unstructured data
section: structured-and-unstructured-data

Structured or not: payroll register, scanned leases, emails

???

**Structured:** the payroll register, which fits predefined rows and fields.

**Unstructured:** the contracts and emails. They have no predefined format and must be processed before analysis, which raises extra questions about completeness and extraction accuracy.

## four-categories-of-analytics
title: Four categories of analytics
section: four-categories-of-analytics

Four categories of analytics

???

- **Descriptive:** What happened?
- **Diagnostic:** Why did it happen?
- **Predictive:** What is likely to happen?
- **Prescriptive:** What should we do about it?

Most audit analytics in use today are descriptive or diagnostic.

## classify-freight-drilldown
title: Classifying a drill-down analysis
section: four-categories-of-analytics

Freight increase by carrier: category of analytics?

???

**Diagnostic.** It asks why something happened. Summarizing freight expense by month, with no search for a cause, would be descriptive.

## classify-risk-score-analytic
title: Classifying a risk score analysis
section: four-categories-of-analytics

Risk scores pick sites to visit: category of analytics?

???

**Prescriptive.** It tells the auditor what to do. Modeling what is likely to happen, such as expected losses, would be predictive.

## spike-below-approval-limit
title: Unexpected leading digit in payments
section: risk-assessment

Benford's Law: too many vendor payments start with 4. Approval needed at \$5,000 or more.

Risk suggested?

???

**Payments kept just under the approval limit**, possibly to a fictitious vendor. A cluster between \$4,000 and \$4,999 would avoid the manager's review, so the auditor investigates those payments.

## benford-conditions
title: When Benford's Law fits
section: when-benfords-law-fits

Benford's Law: three population features

???

The amounts:

1. Come from **ordinary business activity**, such as quantities times prices.
2. Span **several orders of magnitude**.
3. Are **numerous**, usually a thousand or more records.

## benford-misfits
title: When Benford's Law does not fit
section: when-benfords-law-fits

Benford's Law: four kinds of unsuitable data

???

1. **Assigned numbers**, such as check or invoice numbers.
2. Amounts with **built-in limits**, such as capped meal claims.
3. Amounts **set by policy or price**, such as fixed fees.
4. **Small populations**.

In these, a departure from Benford's Law is a false alarm, not a sign of misstatement.

## benford-population-choice
title: Choosing a population for Benford's Law
section: when-benfords-law-fits

Benford's Law: 20,000 vendor payments from \$30 to \$500,000, or 9,000 membership fees of \$45 or \$49?

???

**The vendor payments.** They come from ordinary purchasing and span several orders of magnitude.

Every membership fee starts with the digit 4 because of the price list, so the test would tell the auditor nothing about the fees.

## journal-entry-roll-forward
title: Roll-forward of a journal entry file
section: journal-entry-analytics

Accounts payable: opening \$300,000, file credits \$900,000, debits \$850,000, trial balance \$330,000.

Journal entry file ready to test?

???

**No.** The file rolls forward to \$300,000 + \$900,000 - \$850,000 = \$350,000, which is \$20,000 off the trial balance.

Either entries are missing from the file, or it holds entries the ledger does not. The auditor resolves the difference before selecting any entries.

## post-closing-entry-filter
title: Finding post-closing entries
section: journal-entry-analytics

Backdated post-closing entries: which dates to filter?

???

**Both dates:** a **posting date** (when it was entered) after the close, and an **effective date** (the period it affects) within the year under audit.

A filter on either date alone cannot find these entries.

## choosing-a-visualization
title: Choosing a visualization
section: visualizations

Best chart: trend, outliers, concentrations, distribution, categories

???

- Trend over time: **line chart**
- Relationship and outliers: **scatter plot**
- Concentrations of activity: **heat map**
- Frequency distribution: **histogram**
- Comparison of categories: **bar or column chart**

## r-squared
title: Coefficient of determination
section: judging-a-regression-model

Revenue regression with an $R^2$ of 0.90

???

**The drivers explain 90% of the variation in revenue.** $R^2$ runs from 0 to 1.

A low $R^2$ means the expectation is too imprecise to detect much. A high one proves nothing if the drivers' data are unreliable.

## independent-drivers
title: Choosing a regression driver
section: judging-a-regression-model

Regression of sales on receivables: why poor?

???

Receivables come from the **same records** as sales. A fictitious sale raises both, so the model predicts the misstatement instead of revealing it.

**Nonfinancial operating data** from outside the accounting records, such as units shipped or attendance, make the best drivers.

## regression-expectation
title: Expectation from a regression model
section: judging-a-regression-model

Monthly revenue model: \$200,000 + (\$30 × units shipped). March: 10,000 units, recorded \$560,000.

Difference from expectation?

???

**\$60,000 above it.** The expectation is \$200,000 + (\$30 × 10,000) = \$500,000. The auditor investigates if \$60,000 exceeds the threshold.

## flagged-items-steps
title: Handling items an ADA flags
section: evaluating-exceptions

Items an ADA flags: five steps

???

1. **Investigate the cause**: a misstatement, an unusual but legitimate item, or a data problem.
2. **Measure the amount** against tolerable misstatement.
3. **Identify the assertions** affected.
4. **Consider the population**: does a systematic error imply more?
5. **Decide** whether more procedures are needed.

## no-exceptions
title: ADA with no exceptions
section: evaluating-exceptions

ADA of every item, no exceptions: assertion proven?

???

**No.** The auditor still considers whether the analysis was designed well, whether the data were reliable, and whether the technique could have detected the misstatements that might exist.
