---
chapter: isc-sql-joins-and-query-review
---

## inner-join
title: Inner join
section: inner-joins

Inner join: rows returned

???

Only rows with a match in **both** tables. Rows with no match are **dropped without any warning**, and those are often the ones most worth investigating, such as an invoice for a customer who does not exist.

## reconciling-a-joined-result
title: Reconciling a joined result
section: inner-joins

Open invoices inner joined to Customers total \$91,500. Invoices alone shows \$96,000 open.

Likely cause?

???

**\$4,500 of open invoices have no matching customer**, so the inner join dropped them. Compare the record count and control total of any joined result to the source table, because the result itself shows no sign of the gap.

## join-that-repeats-rows
title: Joining invoices to a contacts table
section: inner-joins

One customer's 3 invoices, totaling \$25,000, are inner joined to its two contact rows.

Rows returned, and total?

???

**6 rows and \$50,000.** Each invoice pairs with both contacts. Before trusting a total built on a join, check that the column joined to is unique in the second table.

## cartesian-product
title: Missing join condition
section: missing-join-conditions

Invoices (10 rows, \$80,000) and Customers (4 rows) in `FROM`, no join condition.

Rows, `SUM(Amount)`, and name of the result?

???

**40 rows and \$320,000**, a **Cartesian product**: every row of one table paired with every row of the other. The row count is the product of the two counts, and totals are a multiple of the true ones.

## left-join
title: Left join
section: left-joins-and-finding-unmatched-records

Left join: rows returned

???

**Every row of the first (left) table**, matched where possible, with **NULLs** in the second table's columns where there is no match. The table that must be complete belongs on the left.

## finding-unmatched-records
title: Left join with a NULL test
section: left-joins-and-finding-unmatched-records

What does this query find?

```sql
SELECT s.ShipmentID
FROM Shipments AS s
LEFT JOIN Invoices AS i
  ON s.ShipmentID = i.ShipmentID
WHERE i.InvoiceID IS NULL;
```

???

**Shipments that have no invoice.** The left join keeps every shipment, and the NULL test keeps only those with no match. This is the standard way to find unmatched records, such as payments to vendors not on the approved list.

## counting-in-a-left-join
title: Counting matches in a left join
section: left-joins-and-finding-unmatched-records

Left join, vendor with no payments: `COUNT(*)` vs. `COUNT(p.PaymentID)`

???

- **`COUNT(*)`: 1**, because it counts the vendor's own row.
- **`COUNT(p.PaymentID)`: 0**, because that column is NULL for the vendor.

To count matches, count a column from the right table.

## on-vs-where
title: ON vs. WHERE in left joins
section: left-joins-and-finding-unmatched-records

Why does this omit customers with no open invoices?

```sql
SELECT c.CustomerName, i.Amount
FROM Customers AS c
LEFT JOIN Invoices AS i
  ON c.CustomerID = i.CustomerID
WHERE i.Status = 'Open';
```

???

`WHERE` tests the right table, whose columns are NULL for unmatched customers, so it **undoes the left join**. Move the test into the join: `AND i.Status = 'Open'` after `ON`.

`ON` decides which rows match; `WHERE` decides which rows survive.

## full-outer-join
title: Join for a two-way comparison
section: right-and-full-outer-joins

Two-way comparison, subledger to bank file: which join?

???

A **full outer join**. It keeps every row from both tables, matched where possible, so unmatched items on either side appear, with NULLs on the other side.

## join-row-counts
title: Row counts by join type
section: right-and-full-outer-joins

Payments to vendors V1, V2, V9. Vendors: V1, V2, V3. One row each.

Rows: inner, left from Payments, full outer?

???

- **Inner: 2** (V1, V2).
- **Left from Payments: 3** (adds V9, with a NULL vendor).
- **Full outer: 4** (adds V3, with a NULL payment).

## not-in-with-null
title: NOT IN with a subquery
section: subqueries

One UserID in AuthUsers is NULL.

```sql
SELECT EntryID FROM Entries
WHERE PostedBy NOT IN
  (SELECT UserID FROM AuthUsers);
```

What does this return?

???

**No rows at all**, because every comparison with the NULL is unknown. The test for unauthorized entries looks clean.

Add `WHERE UserID IS NOT NULL` inside the subquery, or rewrite the test as a left join or with `NOT EXISTS`.

## subquery-benchmark
title: Benchmark set by a subquery
section: subqueries-that-return-one-value

Open invoices: 3000 and 5000. Paid: 10000. Which does this return?

```sql
SELECT ID FROM Invoices
WHERE Status = 'Open'
  AND Amount >
  (SELECT AVG(Amount)
   FROM Invoices);
```

???

**None.** The outer filter does not reach inside the subquery, so the benchmark is the average of all three, 6000. To compare with open invoices only, repeat the filter inside the subquery.

## exists-vs-join
title: EXISTS vs. a join
section: exists-and-not-exists

Vendor with five payments: rows from `EXISTS` vs. inner join

???

- **`EXISTS`: once.** It asks only whether the subquery finds at least one row.
- **Inner join: five times**, once for each match.

## union-vs-union-all
title: UNION vs. UNION ALL
section: stacking-results-with-union

Two files each show vendor 40 paid \$6,000. Stack VendorID and Amount.

`UNION` vs. `UNION ALL` result?

???

- **`UNION`: one row**, because it removes duplicate rows, so a real payment of \$6,000 is lost.
- **`UNION ALL`: both rows.**

For a population, use `UNION ALL`, and reconcile the count to the sum of the two sources.

## union-column-matching
title: How UNION matches columns
section: stacking-results-with-union

`UNION ALL`: how columns are matched

???

**By position, not by name.** If the second query lists CustomerID and InvoiceID in the opposite order, customer numbers land in the InvoiceID column with no error, because both are whole numbers.

## vendor-totals-by-join
title: Vendor totals by type of join
section: left-joins-and-finding-unmatched-records

Four vendors, one without payments: left vs. inner join rows

???

- **Left join: 4 rows.** The vendor with no payments has a NULL total.
- **Inner join: 3 rows.** That vendor is left out.

## join-to-spot-inactive-vendors
title: Payments report for vendor cleanup
section: left-joins-and-finding-unmatched-records

Payments report to spot inactive vendors: which join?

???

A **left join from Vendors to Payments**. It shows the whole vendor master file, including vendors with no payments. An inner join would hide exactly those vendors.

## ghost-employee-query
title: Payroll joined to employees
section: left-joins-and-finding-unmatched-records

Payroll inner joined to Employees: which payment is missed?

???

A payment to someone **not in Employees at all**, such as a ghost employee. The inner join drops those rows. Use a **left join** from Payroll with `WHERE e.EmployeeID IS NULL`.

## cleaning-text-before-matching
title: Cleaning text before matching
section: string-functions

`v.Address = e.Address` finds nothing: why might it miss some?

???

The comparison is **exact**, so a different capital letter or a trailing space hides a match. Compare `UPPER(TRIM(...))` on both sides.

Even that misses "Street" against "St", so real tests also standardize abbreviations or use fuzzy matching.

## string-function-results
title: Reading string functions
section: string-functions

What does each return?

1. `REPLACE('98-1112223', '-', '')`
2. `LEFT('50200', 1)`
3. `SUBSTRING('Kodiak Corp.', 1, 6)`

???

1. **981112223:** every hyphen is replaced with nothing.
2. **5:** one character from the left.
3. **Kodiak:** six characters, starting at the first.

## keyword-search-pattern
title: Keyword search on descriptions
section: searching-descriptions-for-keywords

`UPPER(Description) LIKE 'REVERS%'`: "Reversal of accrual" or "accrual reversal"?

???

**Only "Reversal of accrual".** With no leading `%`, the description must begin with the stem. `'%REVERS%'` finds both.

No keyword search finds entries with blank or uninformative descriptions, so it supplements other tests rather than replacing them.

## sql-command-categories
title: Categories of SQL commands
section: commands-that-change-data-or-structure

DML vs. DDL vs. DCL

???

- **DML** (changes rows): `UPDATE`, `DELETE`, and also `INSERT`.
- **DDL** (changes structure): `DROP`, `ALTER`, and also `CREATE`.
- **DCL** (changes access rights): `GRANT`, `REVOKE`.

## dml-in-production
title: Direct data changes in production
section: commands-that-change-data-or-structure

Why restrict direct DML on production data?

???

They **bypass the application's edit checks and approvals**. They also act on every row the `WHERE` clause selects, so an `UPDATE` with no `WHERE` changes every row in the table.

## commit-vs-rollback
title: COMMIT vs. ROLLBACK
section: transactions-commit-and-rollback

`COMMIT`, `ROLLBACK`, and atomicity

???

- **`COMMIT`** makes the changes permanent.
- **`ROLLBACK`** undoes every change since the transaction began, but only before `COMMIT`.
- **Atomicity:** either every change in the transaction is made, or none is.

## autocommit
title: Autocommit mode
section: transactions-commit-and-rollback

`UPDATE` in autocommit mode: can it be rolled back?

???

**No.** Autocommit commits each statement the moment it runs, so nothing is left to roll back. The change can be undone only by another change, or by restoring a backup and replaying the database log.

## developer-deletes-invoices
title: Developer deleting paid invoices
section: commands-that-change-data-or-structure

Developer deletes invoices in production: three weaknesses

???

1. **Segregation of duties:** a developer can change production data.
2. **Change management:** no request, approval, or testing.
3. **Data retention:** records the company must keep, and their audit trail, were destroyed.

## restricting-production-changes
title: Limiting production database changes
section: commands-that-change-data-or-structure

Developers can change production data: three fixes

???

1. Take the rights away with **`REVOKE`**.
2. Run data changes through **approved procedures**.
3. **Review the database logs.**

## relevant-vs-complete
title: Relevant vs. complete data set
section: examining-a-query-for-relevance-and-completeness

Query data set: relevant vs. complete

???

- **Relevant:** it is the population the procedure needs, with the right table, columns, period, and kind of transaction.
- **Complete:** nothing that belongs in that population was left out.

## query-review-first-and-last-steps
title: First and last query review steps
section: examining-a-query-for-relevance-and-completeness

Query review: first and last steps

???

**First, start from the objective:** write down the population in words, such as "every Year 2 sales invoice, of any status".

**Last, reconcile the output:** compare its record count and control total to an independent source, such as the general ledger. That catches what the reading missed.

## sign-convention-trap
title: Sign conventions in a revenue query
section: example-revenue-journal-entries

Credits stored as negatives: what does `Amount > 0` find in revenue?

???

**Only the debits to revenue**, such as returns and reversals. Revenue is recorded with credits, so the condition drops the entries that record revenue itself. Remove it, and agree the total to the general ledger.

## duplicate-payments-query
title: Duplicate payments query
section: example-duplicate-payments

Exact text, grouped by all columns, `HAVING COUNT(*) > 1`: duplicates found?

| Vendor | InvoiceNo | Amount |
|---:|---|---:|
| 50 | K-9 | 700 |
| 50 | k-9 | 700 |
| 60 | 31 | 400 |
| 60 | 31 | 400 |

???

**Only vendor 60's.** "K-9" and "k-9" fall in different groups. Grouping on `UPPER(TRIM(InvoiceNo))` finds both, though it still misses a number keyed as "K9".

## self-join-condition
title: Self-join for near duplicates
section: near-duplicates-with-a-self-join

Self-join: two jobs of `p1.PaymentID < p2.PaymentID`

???

1. It stops each payment from **matching itself**.
2. It lists each pair **once** rather than in both orders.

Writing `<>` instead does only the first, so every pair appears twice.

## self-join-pairs
title: Counting pairs from a self-join
section: near-duplicates-with-a-self-join

Four matching payments, self-join with `p1.PaymentID < p2.PaymentID`: rows?

???

**6**, one for each pair: AB, AC, AD, BC, BD, and CD. The number of pairs is not the number of extra payments, which is at most 3.

## credit-limit-report-gaps
title: Gaps in a credit limit report
section: example-customers-over-their-credit-limit

Inner join, `HAVING SUM(Amount) > CreditLimit`: two groups never shown

???

1. **Invoices with no matching customer**, which the inner join drops.
2. **Customers whose credit limit is NULL**, because a total compared with NULL is never true.

## unrecorded-termination
title: NULL termination dates
section: examining-a-query-for-relevance-and-completeness

`TerminationDate < PayDate`: which terminated staff are missed?

???

**Anyone whose termination was never recorded.** The NULL date excludes that person just as it correctly excludes current employees.

## limit-without-order-by
title: LIMIT and TOP
section: dialect-differences

`LIMIT 10` without `ORDER BY` returns what?

???

**Whichever ten rows the database reads first**, not the ten largest. It needs `ORDER BY Amount DESC` as well. This is the one case where sorting affects which rows a data set holds.
