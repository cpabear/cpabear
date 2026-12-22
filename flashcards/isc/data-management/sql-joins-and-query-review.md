---
chapter: isc-sql-joins-and-query-review
---

## inner-join
title: Inner join
section: inner-joins

Which rows does an inner join return, and what is the completeness risk?

???

Only rows with a match in **both** tables. Rows with no match are **dropped without any warning**, and those are often the ones most worth investigating, such as an invoice for a customer who does not exist.

## reconciling-a-joined-result
title: Reconciling a joined result
section: inner-joins

A list of open invoices, inner joined to Customers for the names, totals \$91,500. The Invoices table alone shows \$96,000 open. What is the likely cause?

???

**\$4,500 of open invoices have no matching customer**, so the inner join dropped them. Compare the record count and control total of any joined result to the source table, because the result itself shows no sign of the gap.

## join-that-repeats-rows
title: Joining invoices to a contacts table
section: inner-joins

Koala Co. has 3 invoices totaling \$25,000 and two rows in a CustomerContacts table. Invoices is inner joined to CustomerContacts on CustomerID. How many rows does Koala get, and what do its amounts total?

???

**6 rows and \$50,000.** Each invoice pairs with both contacts. Before trusting a total built on a join, check that the column joined to is unique in the second table.

## cartesian-product
title: Missing join condition
section: missing-join-conditions

A query lists Invoices (10 rows, \$80,000) and Customers (4 rows) in `FROM` with nothing relating them. How many rows come back, what does `SUM(Amount)` show, and what is the result called?

???

**40 rows and \$320,000**, a **Cartesian product**: every row of one table paired with every row of the other. The row count is the product of the two counts, and totals are a multiple of the true ones.

## left-join
title: Left join
section: left-joins-and-finding-unmatched-records

Which rows does a left join return, and what appears where there is no match?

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

Vendors is left joined to Payments and grouped by vendor. For a vendor with no payments, what do `COUNT(*)` and `COUNT(p.PaymentID)` show?

???

- **`COUNT(*)`: 1**, because it counts the vendor's own row.
- **`COUNT(p.PaymentID)`: 0**, because that column is NULL for the vendor.

To count matches, count a column from the right table.

## on-vs-where
title: ON vs. WHERE in left joins
section: left-joins-and-finding-unmatched-records

Why does this query leave out customers with no open invoices, and how is it fixed?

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

Which join suits a two-way comparison, such as reconciling a subledger to a bank file, and why?

???

A **full outer join**. It keeps every row from both tables, matched where possible, so unmatched items on either side appear, with NULLs on the other side.

## join-row-counts
title: Row counts by join type
section: right-and-full-outer-joins

Payments has three rows, for vendors V1, V2, and V9. Vendors has one row each for V1, V2, and V3. Joined on vendor, how many rows does each return: an inner join, a left join from Payments, a full outer join?

???

- **Inner: 2** (V1, V2).
- **Left from Payments: 3** (adds V9, with a NULL vendor).
- **Full outer: 4** (adds V3, with a NULL payment).

## not-in-with-null
title: NOT IN with a subquery
section: subqueries

One UserID in the AuthUsers table is NULL. What does this query return, and how is it fixed?

```sql
SELECT EntryID FROM Entries
WHERE PostedBy NOT IN
  (SELECT UserID FROM AuthUsers);
```

???

**No rows at all**, because every comparison with the NULL is unknown. The test for unauthorized entries looks clean.

Add `WHERE UserID IS NOT NULL` inside the subquery, or rewrite the test as a left join or with `NOT EXISTS`.

## subquery-benchmark
title: Benchmark set by a subquery
section: subqueries-that-return-one-value

The open invoices are 3000 and 5000, and the only paid one is 10000. Which does this query return?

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

A vendor has five payments. How many times is the vendor returned by a query that tests `EXISTS` on Payments, and by one that inner joins to Payments?

???

- **`EXISTS`: once.** It asks only whether the subquery finds at least one row.
- **Inner join: five times**, once for each match.

## union-vs-union-all
title: UNION vs. UNION ALL
section: stacking-results-with-union

Two divisions each paid vendor 40 \$6,000. An analyst stacks the two payment files, selecting only VendorID and Amount. What do `UNION` and `UNION ALL` return?

???

- **`UNION`: one row**, because it removes duplicate rows, so a real payment of \$6,000 is lost.
- **`UNION ALL`: both rows.**

For a population, use `UNION ALL`, and reconcile the count to the sum of the two sources.

## union-column-matching
title: How UNION matches columns
section: stacking-results-with-union

When `UNION ALL` stacks two queries, how are their columns matched, and what error can that hide?

???

**By position, not by name.** If the second query lists CustomerID and InvoiceID in the opposite order, customer numbers land in the InvoiceID column with no error, because both are whole numbers.

## vendor-totals-by-join
title: Vendor totals by type of join
section: left-joins-and-finding-unmatched-records

Vendors holds four vendors, one of them with no payments. A query joins it to Payments and totals the payments by vendor. What does a left join from Vendors return, and what does an inner join return?

???

- **Left join: 4 rows.** The vendor with no payments has a NULL total.
- **Inner join: 3 rows.** That vendor is left out.

## join-to-spot-inactive-vendors
title: Payments report for vendor cleanup
section: left-joins-and-finding-unmatched-records

A report of total payments by vendor will also be used to spot inactive vendors that should be removed. Which join does it need, and why?

???

A **left join from Vendors to Payments**. It shows the whole vendor master file, including vendors with no payments. An inner join would hide exactly those vendors.

## ghost-employee-query
title: Payroll joined to employees
section: left-joins-and-finding-unmatched-records

To find payments to terminated employees, an analyst inner joins Payroll to Employees. What improper payment can this never find, and what would find it?

???

A payment to someone **not in Employees at all**, such as a ghost employee. The inner join drops those rows. Use a **left join** from Payroll with `WHERE e.EmployeeID IS NULL`.

## cleaning-text-before-matching
title: Cleaning text before matching
section: string-functions

A test joins vendor addresses to employee addresses with `v.Address = e.Address` and finds no matches. Why might it still have missed some, and which two functions help?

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

A journal entry search uses `UPPER(Description) LIKE 'REVERS%'`. Which does it find: "Reversal of accrual", "accrual reversal"?

???

**Only "Reversal of accrual".** With no leading `%`, the description must begin with the stem. `'%REVERS%'` finds both.

No keyword search finds entries with blank or uninformative descriptions, so it supplements other tests rather than replacing them.

## sql-command-categories
title: Categories of SQL commands
section: commands-that-change-data-or-structure

Classify these commands as data manipulation (DML), data definition (DDL), or data control (DCL): `DROP`, `GRANT`, `UPDATE`, `ALTER`, `DELETE`, `REVOKE`.

???

- **DML** (changes rows): `UPDATE`, `DELETE`, and also `INSERT`.
- **DDL** (changes structure): `DROP`, `ALTER`, and also `CREATE`.
- **DCL** (changes access rights): `GRANT`, `REVOKE`.

## dml-in-production
title: Direct data changes in production
section: commands-that-change-data-or-structure

Why should `INSERT`, `UPDATE`, and `DELETE` run directly on production data be restricted, approved, and logged?

???

They **bypass the application's edit checks and approvals**. They also act on every row the `WHERE` clause selects, so an `UPDATE` with no `WHERE` changes every row in the table.

## commit-vs-rollback
title: COMMIT vs. ROLLBACK
section: transactions-commit-and-rollback

In a database transaction, what do `COMMIT` and `ROLLBACK` do, and what does atomicity mean?

???

- **`COMMIT`** makes the changes permanent.
- **`ROLLBACK`** undoes every change since the transaction began, but only before `COMMIT`.
- **Atomicity:** either every change in the transaction is made, or none is.

## autocommit
title: Autocommit mode
section: transactions-commit-and-rollback

An administrator runs an `UPDATE` with no `WHERE` clause in a tool set to autocommit. Can the administrator roll it back?

???

**No.** Autocommit commits each statement the moment it runs, so nothing is left to roll back. The change can be undone only by another change, or by restoring a backup and replaying the database log.

## developer-deletes-invoices
title: Developer deleting paid invoices
section: commands-that-change-data-or-structure

To clean up old records, a developer deletes every paid invoice directly in the production database. What three control weaknesses does this show?

???

1. **Segregation of duties:** a developer can change production data.
2. **Change management:** no request, approval, or testing.
3. **Data retention:** records the company must keep, and their audit trail, were destroyed.

## restricting-production-changes
title: Limiting production database changes
section: commands-that-change-data-or-structure

Developers can run `UPDATE` and `DELETE` in a production database. What three steps would control this?

???

1. Take the rights away with **`REVOKE`**.
2. Run data changes through **approved procedures**.
3. **Review the database logs.**

## relevant-vs-complete
title: Relevant vs. complete data set
section: examining-a-query-for-relevance-and-completeness

When examining a SQL query, what makes the data set it retrieves relevant, and what makes it complete?

???

- **Relevant:** it is the population the procedure needs, with the right table, columns, period, and kind of transaction.
- **Complete:** nothing that belongs in that population was left out.

## query-review-first-and-last-steps
title: First and last query review steps
section: examining-a-query-for-relevance-and-completeness

In reviewing a query for relevance and completeness, what comes before reading the SQL, and what comes last?

???

**First, start from the objective:** write down the population in words, such as "every Year 2 sales invoice, of any status".

**Last, reconcile the output:** compare its record count and control total to an independent source, such as the general ledger. That catches what the reading missed.

## sign-convention-trap
title: Sign conventions in a revenue query
section: example-revenue-journal-entries

A system stores debits as positive amounts and credits as negative ones. An auditor's query for all revenue entries includes `Amount > 0`. What does it return?

???

**Only the debits to revenue**, such as returns and reversals. Revenue is recorded with credits, so the condition drops the entries that record revenue itself. Remove it, and agree the total to the general ledger.

## duplicate-payments-query
title: Duplicate payments query
section: example-duplicate-payments

Text is compared exactly. This query groups payments by Vendor, InvoiceNo, and Amount with `HAVING COUNT(*) > 1`. Which duplicates does it find?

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

A query joins Payments to itself, as p1 and p2, on the same vendor and amount. What two jobs does the added condition `p1.PaymentID < p2.PaymentID` do?

???

1. It stops each payment from **matching itself**.
2. It lists each pair **once** rather than in both orders.

Writing `<>` instead does only the first, so every pair appears twice.

## self-join-pairs
title: Counting pairs from a self-join
section: near-duplicates-with-a-self-join

Four payments share one vendor and amount. How many rows does a self-join on vendor and amount return for them, with `p1.PaymentID < p2.PaymentID`?

???

**6**, one for each pair: AB, AC, AD, BC, BD, and CD. The number of pairs is not the number of extra payments, which is at most 3.

## credit-limit-report-gaps
title: Gaps in a credit limit report
section: example-customers-over-their-credit-limit

A report inner joins Customers to unpaid Invoices and keeps customers `HAVING SUM(Amount) > CreditLimit`. Which two groups that credit control needs to see can it never show?

???

1. **Invoices with no matching customer**, which the inner join drops.
2. **Customers whose credit limit is NULL**, because a total compared with NULL is never true.

## unrecorded-termination
title: NULL termination dates
section: examining-a-query-for-relevance-and-completeness

A payroll test keeps rows where `TerminationDate < PayDate`. The date is NULL for current employees. Which terminated employees does it miss?

???

**Anyone whose termination was never recorded.** The NULL date excludes that person just as it correctly excludes current employees.

## limit-without-order-by
title: LIMIT and TOP
section: dialect-differences

A query for the ten largest payments ends with `LIMIT 10` (or uses `TOP 10`) and has no `ORDER BY`. What does it return?

???

**Whichever ten rows the database reads first**, not the ten largest. It needs `ORDER BY Amount DESC` as well. This is the one case where sorting affects which rows a data set holds.
