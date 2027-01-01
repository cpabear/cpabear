---
chapter: isc-sql-queries
---

## what-select-does-to-the-table
title: Reading and changing
section: what-a-query-is

`SELECT` query: effect on the table it reads

???

**None.** It only reads. The filtering and sorting apply to the result, which is a separate table to look at.

So an auditor can be given `SELECT` access with no risk to the records.

## query-as-evidence
title: A saved query vs. manual filtering
section: what-a-query-is

Saved query vs. filtering a spreadsheet by hand: advantage for an auditor

???

The query is a **record of how the list was made**. It can be read, reviewed, and run again with the same logic. Clicks leave no trail.

## select-star
title: The star in SELECT
section: choosing-columns

`SELECT *` vs. `SELECT Name, City`

???

- **`SELECT *`:** every column.
- **`SELECT Name, City`:** those two columns, in that order.

Both return **every row**, unless a `WHERE` leaves some out.

## quotes-in-sql
title: Single quotes
section: keeping-some-of-the-rows

`WHERE`: what goes in single quotes?

???

**Text and dates:** `State = 'TX'`, `DueDate >= '2026-12-01'`.

**No quotes** for numbers or the names of columns: `Amount > 10000`. A word without quotes is taken for the name of a column.

## group-by-rows-returned
title: Size of a grouped result
section: counting-and-adding-up

`GROUP BY Branch`: how many rows come back?

???

**One for each different branch in the table.** The totals of those rows should add up to the total of the whole table.

A branch with no rows in the table does not appear, not even with a zero.

## error-vs-wrong-answer
title: What a database checks
section: errors-and-wrong-answers

Query runs without an error: what does that show?

???

Only that it is **well formed**: the table and the columns exist, and the clauses are in order.

It does not show that the query asks the **right question**. A wrong filter gives a wrong result with no warning.

## select-query-clauses
title: Clauses of a query
section: the-basic-shape

SQL: `SELECT`, `FROM`, `WHERE`, `ORDER BY`

???

- **`SELECT`:** which **columns** to return.
- **`FROM`:** which **table** to read.
- **`WHERE`:** which **rows** to keep.
- **`ORDER BY`:** how to **sort** the result.

## order-by-and-completeness
title: ORDER BY
section: the-basic-shape

`ORDER BY Amount`: default direction

???

**Ascending**, smallest first. Sorting never adds or removes rows, so on its own it **never affects completeness**.

## select-distinct
title: SELECT DISTINCT
section: the-basic-shape

`SELECT DISTINCT Status`: result

???

**Each status value once.** It shows the values the column actually holds, so the filter can match them, including codes or misspellings nobody expected.

## query-processing-order
title: Query processing order
section: the-order-a-query-runs-in

SQL clauses: processing order

???

1. `FROM` (and `JOIN`)
2. `WHERE`
3. `GROUP BY`
4. `HAVING`
5. `SELECT` (then `DISTINCT`)
6. `ORDER BY`

The query is written with `SELECT` first, but totals and output columns are computed near the end.

## where-rows-are-lost
title: Where a query loses rows
section: the-order-a-query-runs-in

Query completeness: clauses to read most closely

???

**`FROM` and `JOIN`, `WHERE`, `GROUP BY`, and `HAVING`**, the first steps the database processes. That is where rows are lost.

## and-before-or
title: Mixing AND and OR
section: comparison-and-logical-operators

Which Texas and California POs does this return?

```sql
SELECT PO FROM PurchaseOrders
WHERE State = 'TX'
  OR State = 'CA'
  AND Amount > 5000;
```

???

**Every Texas PO, and California POs over 5000.** `AND` is applied before `OR`, so the amount test applies only to California. To test both states, put parentheses around the two state tests.

## excluding-several-values
title: Excluding two values
section: excluding-several-values

Meant to exclude paid and void invoices (no NULLs): returns what?

```sql
WHERE Status <> 'Paid'
  OR Status <> 'Void'
```

???

**Every invoice.** A paid invoice is not void, and a void one is not paid, so each row passes one of the tests.

Join the tests with `AND`, or write `Status NOT IN ('Paid', 'Void')`.

## between-endpoints
title: BETWEEN endpoints
section: in-between-and-like

`BETWEEN 500 AND 900` returns which: 499, 500, 750, 900, 901?

???

**500, 750, and 900.** `BETWEEN` includes both endpoints.

## between-with-times
title: BETWEEN on dates with times
section: in-between-and-like

PaidOn holds times: what does this December filter miss?

```sql
WHERE PaidOn BETWEEN
  '2026-12-01' AND '2026-12-31'
```

???

Payments made **during December 31**, because `'2026-12-31'` means the first instant of that day. The safe form works with or without times:

```sql
WHERE PaidOn >= '2026-12-01'
  AND PaidOn < '2027-01-01'
```

## like-wildcards
title: LIKE wildcards
section: in-between-and-like

`LIKE` wildcards: `%` vs. `_`

???

- **`%`:** any number of characters, including none.
- **`_`:** exactly one character.

## like-pattern-scenario
title: Matching account codes with LIKE
section: in-between-and-like

Which match `LIKE '5_0'`: 500, 510, 5000, 5B0, 505?

???

**500, 510, and 5B0.** The underscore stands for exactly one character of any kind. 5000 has two characters between the 5 and the last 0, and 505 does not end in 0.

## null-meaning
title: Meaning of NULL
section: missing-values-null

NULL in a database field

???

The value is **missing or unknown**, which is not the same as zero or blank text. Any comparison with it is **unknown**, neither true nor false, and `WHERE` keeps only rows whose condition is true.

## testing-for-null
title: Testing for NULL
section: missing-values-null

`WHERE ApprovedBy = NULL` returns what?

???

**Nothing**, even if approvers are missing, so the test looks clean. The correct test is `WHERE ApprovedBy IS NULL`.

## not-equal-skips-null
title: Not equal and NULL
section: missing-values-null

60 Paid, 30 Open, 10 NULL: how many does `Status <> 'Paid'` return?

???

**30.** The 10 invoices with no status are skipped, because NULL is not known to be different from 'Paid'. To include them, add `OR Status IS NULL`.

## null-in-arithmetic
title: NULL in arithmetic vs. aggregates
section: null-in-calculations-and-coalesce

One NULL PayRate in 20: `PayRate * 1.05` vs. `SUM(PayRate)`

???

- **`PayRate * 1.05` returns NULL** for that row, with no error. Any calculation that includes a NULL is NULL.
- **`SUM(PayRate)` skips the NULL** and adds the other 19 rates.

## coalesce
title: COALESCE
section: null-in-calculations-and-coalesce

`COALESCE(CreditLimit, 0)` returns what?

???

The credit limit where there is one, and **0 where it is NULL**: `COALESCE` returns its first argument that is not NULL.

It is a mistake when the replacement does not mean what the procedure needs, such as putting zeros nobody set into an average.

## count-star-vs-column
title: Counting rows vs. counting values
section: count-sum-avg-min-and-max

Vendors: `COUNT(*)` is 400, `COUNT(TaxID)` is 385. Meaning?

???

**15 vendors have no tax ID on file.** `COUNT(*)` counts every row, while `COUNT(TaxID)` counts only rows where the column has a value.

`COUNT(DISTINCT TaxID)` would count the different values.

## average-with-null
title: AVG with a missing value
section: count-sum-avg-min-and-max

Bonus 3000, 6000, 9000, NULL: `AVG(Bonus)` vs. `AVG(COALESCE(Bonus, 0))`

???

- **`AVG(Bonus)`: 6000**, or 18,000 ÷ 3. Aggregates ignore NULLs.
- **`AVG(COALESCE(Bonus, 0))`: 4500**, or 18,000 ÷ 4.

## aggregates-over-no-rows
title: Aggregates when no rows match
section: aggregates-over-no-rows

No `GROUP BY`, no rows match: `COUNT(*)` and `SUM(Amount)`?

???

One row: a count of **0** and a sum of **NULL**.

Check that the filter matches values the column actually holds. An empty result can come from a misspelled status as easily as from a clean population.

## group-by-rule
title: Columns allowed with GROUP BY
section: group-by-and-having

`GROUP BY` query: rule for `SELECT` columns

???

It must either be **in the `GROUP BY`** or sit **inside an aggregate function**. A few products accept a query that breaks this rule and show a value from any one row of the group, which can mislead.

## where-vs-having
title: WHERE vs. HAVING
section: group-by-and-having

`WHERE` vs. `HAVING`

???

**`WHERE` filters rows; `HAVING` filters groups, by their totals.** `WHERE` runs before the rows are grouped, when no totals exist yet.

## where-and-having-together
title: WHERE and HAVING together
section: group-by-and-having

Vendor A: paid 900, open 300. Vendor B: open 700 and 500. What does this return?

```sql
SELECT Vendor, SUM(Amount) AS Owed
FROM Bills
WHERE Status = 'Open'
GROUP BY Vendor
HAVING SUM(Amount) > 1000;
```

???

**One row: vendor B, 1200.** `WHERE` first removes A's paid bill, so A's total is only 300, and `HAVING` drops it.

## nulls-in-groups
title: NULLs in a GROUP BY
section: nulls-in-groups

Three NULL statuses, `GROUP BY Status`: how grouped?

???

They form **one group, labeled NULL**. `COUNT(*)` shows 3 and `COUNT(Status)` shows 0.

Unlike a filter such as `WHERE Status <> 'Paid'`, the summary keeps these rows, so it still reconciles to the table.

## case-first-true-condition
title: Reading a CASE expression
section: grouping-into-categories-with-case

Invoice 120 days past due: what does this return?

```sql
CASE
  WHEN Days > 30 THEN 'Late'
  WHEN Days > 90 THEN 'Very late'
  ELSE 'Current'
END
```

???

**'Late'.** `CASE` returns the result of the first condition that is true and ignores the rest, so 'Very late' never appears. Put the test for more than 90 days first.

## customers-over-a-total
title: Finding customers over a total
section: group-by-and-having
calculation: no

Customers whose open invoices total over \$10,000: which test in `WHERE`, and which in `HAVING`?

???

- **`WHERE Status = 'Open'`**, because each invoice has its own status.
- **`HAVING SUM(Amount) > 10000`**, because the totals exist only after `GROUP BY CustomerID`.
