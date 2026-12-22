---
chapter: isc-sql-queries
---

## order-by-and-completeness
title: ORDER BY
section: the-basic-shape

In which direction does `ORDER BY Amount` sort when neither `ASC` nor `DESC` is stated, and can the sort on its own make a result incomplete?

???

**Ascending**, smallest first. Sorting never adds or removes rows, so on its own it **never affects completeness**.

## select-distinct
title: SELECT DISTINCT
section: the-basic-shape

What does `SELECT DISTINCT Status FROM Payments` return, and why run it before writing a filter on Status?

???

**Each status value once.** It shows the values the column actually holds, so the filter can match them, including codes or misspellings nobody expected.

## query-processing-order
title: Query processing order
section: the-order-a-query-runs-in

In what order does a database process the clauses `SELECT`, `FROM`, `WHERE`, `GROUP BY`, `HAVING`, and `ORDER BY`?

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

When reviewing a query for completeness, which clauses deserve the closest reading?

???

**`FROM` and `JOIN`, `WHERE`, `GROUP BY`, and `HAVING`**, the first steps the database processes. That is where rows are lost.

## and-before-or
title: Mixing AND and OR
section: comparison-and-logical-operators

Which POs does this query return?

| PO | State | Amount |
|---:|---|---:|
| 1 | TX | 2000 |
| 2 | CA | 3000 |
| 3 | CA | 8000 |

```sql
SELECT PO FROM PurchaseOrders
WHERE State = 'TX'
  OR State = 'CA'
  AND Amount > 5000;
```

???

**1 and 3.** `AND` is applied before `OR`, so the amount test applies only to California, and every Texas PO comes back. To test both states, use parentheses: `(State = 'TX' OR State = 'CA') AND Amount > 5000`.

## excluding-several-values
title: Excluding two values
section: excluding-several-values

An analyst wants to leave out paid and void invoices. Every invoice has a status. What does this filter return, and how should it be written?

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

Which of these amounts does `Amount BETWEEN 500 AND 900` return: 499, 500, 750, 900, 901?

???

**500, 750, and 900.** `BETWEEN` includes both endpoints.

## between-with-times
title: BETWEEN on dates with times
section: in-between-and-like

PaidOn stores a date and a time. What does this December filter miss, and what is the safe form?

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

In a `LIKE` pattern, what do `%` and `_` each stand for?

???

- **`%`:** any number of characters, including none.
- **`_`:** exactly one character.

## like-pattern-scenario
title: Matching account codes with LIKE
section: in-between-and-like

Which of these account codes match `AccountCode LIKE '5_0'`: 500, 510, 5000, 5B0, 505?

???

**500, 510, and 5B0.** The underscore stands for exactly one character of any kind. 5000 has two characters between the 5 and the last 0, and 505 does not end in 0.

## null-meaning
title: Meaning of NULL
section: missing-values-null

What does NULL mean in a database field, and what does a comparison with NULL evaluate to?

???

The value is **missing or unknown**, which is not the same as zero or blank text. Any comparison with it is **unknown**, neither true nor false, and `WHERE` keeps only rows whose condition is true.

## testing-for-null
title: Testing for NULL
section: missing-values-null

A control test looks for payments with no approver using `WHERE ApprovedBy = NULL`. What does it return, and what is the correct test?

???

**Nothing**, even if approvers are missing, so the test looks clean. The correct test is `WHERE ApprovedBy IS NULL`.

## not-equal-skips-null
title: Not equal and NULL
section: missing-values-null

Of 100 invoices, 60 have the status Paid, 30 Open, and 10 have no status (NULL). How many does `WHERE Status <> 'Paid'` return?

???

**30.** The 10 invoices with no status are skipped, because NULL is not known to be different from 'Paid'. To include them, add `OR Status IS NULL`.

## null-in-arithmetic
title: NULL in arithmetic vs. aggregates
section: null-in-calculations-and-coalesce

One of 20 employees has a NULL PayRate. What happens to that employee in `PayRate * 1.05`, and in `SUM(PayRate)`?

???

- **`PayRate * 1.05` returns NULL** for that row, with no error. Any calculation that includes a NULL is NULL.
- **`SUM(PayRate)` skips the NULL** and adds the other 19 rates.

## coalesce
title: COALESCE
section: null-in-calculations-and-coalesce

What does `COALESCE(CreditLimit, 0)` return, and when is it a mistake to use it?

???

The credit limit where there is one, and **0 where it is NULL**: `COALESCE` returns its first argument that is not NULL.

It is a mistake when the replacement does not mean what the procedure needs, such as putting zeros nobody set into an average.

## count-star-vs-column
title: Counting rows vs. counting values
section: count-sum-avg-min-and-max

`COUNT(*)` on a Vendors table returns 400, and `COUNT(TaxID)` returns 385. What does the difference show?

???

**15 vendors have no tax ID on file.** `COUNT(*)` counts every row, while `COUNT(TaxID)` counts only rows where the column has a value.

`COUNT(DISTINCT TaxID)` would count the different values.

## average-with-null
title: AVG with a missing value
section: count-sum-avg-min-and-max

A Bonus column holds 3000, 6000, 9000, and NULL. What do `AVG(Bonus)` and `AVG(COALESCE(Bonus, 0))` return?

???

- **`AVG(Bonus)`: 6000**, or 18,000 ÷ 3. Aggregates ignore NULLs.
- **`AVG(COALESCE(Bonus, 0))`: 4500**, or 18,000 ÷ 4.

## aggregates-over-no-rows
title: Aggregates when no rows match
section: aggregates-over-no-rows

A query with no `GROUP BY` selects `COUNT(*)` and `SUM(Amount)`, and its `WHERE` clause matches no rows. What does it return, and what should the reviewer check?

???

One row: a count of **0** and a sum of **NULL**.

Check that the filter matches values the column actually holds. An empty result can come from a misspelled status as easily as from a clean population.

## group-by-rule
title: Columns allowed with GROUP BY
section: group-by-and-having

In standard SQL, what must be true of every column in the `SELECT` list of a query that uses `GROUP BY`?

???

It must either be **in the `GROUP BY`** or sit **inside an aggregate function**. A few products accept a query that breaks this rule and show a value from any one row of the group, which can mislead.

## where-vs-having
title: WHERE vs. HAVING
section: group-by-and-having

What does `WHERE` filter, what does `HAVING` filter, and why can `WHERE` not test `SUM(Amount) > 20000`?

???

**`WHERE` filters rows; `HAVING` filters groups, by their totals.** `WHERE` runs before the rows are grouped, when no totals exist yet.

## where-and-having-together
title: WHERE and HAVING together
section: group-by-and-having

What does this query return?

| Vendor | Amount | Status |
|---|---:|---|
| A | 900 | Paid |
| A | 300 | Open |
| B | 700 | Open |
| B | 500 | Open |

```sql
SELECT Vendor, SUM(Amount) AS Owed
FROM Bills
WHERE Status = 'Open'
GROUP BY Vendor
HAVING SUM(Amount) > 1000;
```

???

**One row: vendor B, 1200.** `WHERE` first removes A's paid bill, so A's total is only 300, and `HAVING` drops it. Without the `WHERE`, A would total 1200 and stay in.

## nulls-in-groups
title: NULLs in a GROUP BY
section: nulls-in-groups

Three orders have no status. In a summary with `GROUP BY Status`, what happens to them, and what do `COUNT(*)` and `COUNT(Status)` show for them?

???

They form **one group, labeled NULL**. `COUNT(*)` shows 3 and `COUNT(Status)` shows 0.

Unlike a filter such as `WHERE Status <> 'Paid'`, the summary keeps these rows, so it still reconciles to the table.

## case-first-true-condition
title: Reading a CASE expression
section: grouping-into-categories-with-case

An invoice is 120 days past due. What does this expression return, and what is wrong with it?

```sql
CASE
  WHEN Days > 30 THEN 'Late'
  WHEN Days > 90 THEN 'Very late'
  ELSE 'Current'
END
```

???

**'Late'.** `CASE` returns the result of the first condition that is true and ignores the rest, so 'Very late' never appears. Put the test for more than 90 days first.

## case-with-null
title: CASE and a missing value
section: grouping-into-categories-with-case

A `CASE` expression sorts invoices into bands by Amount. Where does an invoice with a NULL Amount go, and what check catches rows that fit no band?

???

It fails every `WHEN`, so it falls to the **`ELSE`** value, or to NULL when there is no `ELSE`. **Reconcile the band counts and totals to the source table.**
