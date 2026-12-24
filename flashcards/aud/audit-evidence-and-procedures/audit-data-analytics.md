---
chapter: aud-audit-data-analytics
---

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

## data-request-contents
title: Contents of a data request
section: requesting-data

Data extraction request: five things to specify

???

1. **Source system** and tables
2. **Fields** needed and their data types
3. **Period** covered
4. **File format**
5. **Control totals** (record counts and dollar totals), which let the auditor check that the extraction is complete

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

## classify-analytics
title: Classifying three analytics
section: four-categories-of-analytics

Kind of analytic? Entries by user, bad debt model, cause of a warranty jump

???

- Entries summarized by user: **descriptive**
- Model of expected bad debts: **predictive**
- Drilling into the cause of a jump: **diagnostic**

One that tells the auditor where to concentrate testing, such as risk scores, is **prescriptive**.

## spike-below-approval-limit
title: Unexpected leading digit in payments
section: risk-assessment
calculation: no

Benford's Law: too many vendor payments start with 4. Approval needed at \$5,000 or more.

Risk suggested?

???

**Payments kept just under the approval limit**, possibly to a fictitious vendor. A cluster between \$4,000 and \$4,999 would avoid the manager's review, so the auditor investigates those payments.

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
