---
uid: isc-sql-joins-and-query-review
description: "SQL joins, string functions, and checking a query for relevance and completeness. Free ISC chapter with practice questions."
---

# SQL Joins and Query Review

<Picture name="sql-table-join" />

The queries in [SQL Queries](./sql-queries.md) each read one table. Audit populations rarely come from one table: an invoice's customer, a payment's vendor, and a journal entry's approver each sit in a table of their own, and the query that brings them together decides which rows make it into the data set. This chapter continues the same ISC blueprint task, at the **Application** skill level: "Examine a standard SQL query (common commands, clauses, operators, aggregate functions and string functions) to determine whether the retrieved data set is relevant and complete."

The chapter starts with joins, from a first one worked by hand to the ways that a join can drop or repeat rows without any warning, along with subqueries and `UNION`. It then covers the string functions that make messy text comparable and the commands that change data or structure, which matter for controls. A checklist for relevance and completeness then brings together everything in both chapters, and three audit-style worked examples apply it. The chapter ends with the differences between SQL dialects and practice questions. It assumes you can read a single-table query: `SELECT`, `WHERE`, `GROUP BY` and `HAVING`, the aggregate functions, and the way NULL behaves, all covered in SQL Queries.

Many examples run against Bear Co.'s sample database from [SQL Queries](./sql-queries.md#the-sample-database), repeated here so you can check each result. CustomerID is the primary key of Customers and a foreign key in Invoices.

**Customers**

| CustomerID | CustomerName | State | CreditLimit |
|---:|---|---|---:|
| 101 | Polar Inc. | IL | 50000 |
| 102 | Grizzly Inc. | NY | 60000 |
| 103 | Panda Industries | CA | 30000 |
| 104 | Kodiak Partners | IL | 20000 |
| 105 | Sun Bear Sporting | TX | NULL |

**Invoices**

| InvoiceID | CustomerID | InvoiceDate | Amount | Status |
|---:|---:|---|---:|---|
| 5001 | 101 | 2026-11-03 | 12000 | Paid |
| 5002 | 102 | 2026-11-15 | 45000 | Open |
| 5003 | 101 | 2026-12-02 | 18000 | Open |
| 5004 | 103 | 2026-12-10 | 9500 | Disputed |
| 5005 | 102 | 2026-12-18 | 30000 | Open |
| 5006 | 104 | 2026-12-31 | 7000 | Open |
| 5007 | 199 | 2026-12-20 | 4000 | Open |
| 5008 | 103 | 2027-01-04 | 6000 | Open |

Two rows are planted to show how queries go wrong. Invoice 5007 points to customer 199, who does not exist, because the database is not enforcing referential integrity. Sun Bear Sporting's CreditLimit is NULL, which means unknown or missing, not zero.

---

## Combining Tables with Joins {/* #combining-tables-with-joins */}

<Picture name="puzzles" />

Accounting data is spread across tables on purpose (that is what normalization does), so most useful queries join them. A **join** matches rows in two tables on a related column, usually a foreign key to a primary key. The join type decides what happens to rows that have no match, and that is a completeness question every time.

### Your First Join {/* #your-first-join */}

Who owes Bear Co. the \$45,000 on invoice 5002? The Invoices table says only that it was billed to customer 102. To find the name, you take that number to the Customers table, look down the CustomerID column until you come to 102, and read across: Grizzly Inc. You have just done a join by hand, for one row.

```drawing
id: FIG-ISC-00164
# The customer's number leads to the name
text: Two tables side by side. In Invoices, invoice 5002 has CustomerID 102. A green line leads from that number to 102 in Customers, whose name is Grizzly Inc. Gray lines match invoice 5003 to customer 101, Polar Inc., and invoice 5004 to customer 103, Panda Industries.
svg h=330 w=1500
<text x="0" y="34">Invoices</text>
<text x="900" y="34">Customers</text>
<text class="ax" x="0" y="96">InvoiceID</text>
<text class="ax" x="360" y="96" text-anchor="end">Amount</text>
<text class="ax" x="620" y="96" text-anchor="end">CustomerID</text>
<text class="ax" x="900" y="96">CustomerID</text>
<text class="ax" x="1160" y="96">CustomerName</text>
<path class="gr" d="M0 116H620" />
<path class="gr" d="M900 116H1500" />
<path d="M640 220C760.0 220 760.0 156 880 156" fill="none" stroke="var(--line)" stroke-width="4" />
<path d="M640 284C760.0 284 760.0 284 880 284" fill="none" stroke="var(--line)" stroke-width="4" />
<path d="M640 156C760.0 156 760.0 220 880 220" fill="none" stroke="var(--green)" stroke-width="5" />
<text x="0" y="168">5002</text>
<text x="360" y="168" text-anchor="end">45000</text>
<text x="620" y="168" text-anchor="end">102</text>
<text class="ax" x="0" y="232">5003</text>
<text class="ax" x="360" y="232" text-anchor="end">18000</text>
<text class="ax" x="620" y="232" text-anchor="end">101</text>
<text class="ax" x="0" y="296">5004</text>
<text class="ax" x="360" y="296" text-anchor="end">9500</text>
<text class="ax" x="620" y="296" text-anchor="end">103</text>
<text class="ax" x="900" y="168">101</text>
<text class="ax" x="1160" y="168">Polar Inc.</text>
<text x="900" y="232">102</text>
<text x="1160" y="232">Grizzly Inc.</text>
<text class="ax" x="900" y="296">103</text>
<text class="ax" x="1160" y="296">Panda Industries</text>
[phone]
svg h=272 w=760
<text x="0" y="34">Invoices</text>
<text x="400" y="34">Customers</text>
<path class="gr" d="M0 58H290" />
<path class="gr" d="M400 58H760" />
<path d="M310 162C345.0 162 345.0 98 380 98" fill="none" stroke="var(--line)" stroke-width="4" />
<path d="M310 226C345.0 226 345.0 226 380 226" fill="none" stroke="var(--line)" stroke-width="4" />
<path d="M310 98C345.0 98 345.0 162 380 162" fill="none" stroke="var(--green)" stroke-width="5" />
<text x="0" y="110">5002</text>
<text x="290" y="110" text-anchor="end">102</text>
<text class="ax" x="0" y="174">5003</text>
<text class="ax" x="290" y="174" text-anchor="end">101</text>
<text class="ax" x="0" y="238">5004</text>
<text class="ax" x="290" y="238" text-anchor="end">103</text>
<text class="ax" x="400" y="110">101</text>
<text class="ax" x="480" y="110">Polar Inc.</text>
<text x="400" y="174">102</text>
<text x="480" y="174">Grizzly Inc.</text>
<text class="ax" x="400" y="238">103</text>
<text class="ax" x="480" y="238">Panda Industries</text>
```

A query does the same for every row at once. `JOIN` names the second table, and `ON` says what its rows have to match:

```breakdown
FROM
Invoices | the first table
JOIN
Customers | the table to add
ON
Invoices.CustomerID = Customers.CustomerID | how a row finds its match
```

```sql db=bear-sales
SELECT Invoices.InvoiceID, Customers.CustomerName, Invoices.Amount
FROM Invoices
JOIN Customers ON Invoices.CustomerID = Customers.CustomerID
ORDER BY Invoices.InvoiceID
```

| InvoiceID | CustomerName | Amount |
|---:|---|---:|
| 5001 | Polar Inc. | 12000 |
| 5002 | Grizzly Inc. | 45000 |
| 5003 | Polar Inc. | 18000 |
| 5004 | Panda Industries | 9500 |
| 5005 | Grizzly Inc. | 30000 |
| 5006 | Kodiak Partners | 7000 |
| 5008 | Panda Industries | 6000 |

Two things are new:

- **`JOIN ... ON`:** `JOIN` names the second table, and `ON` says when two rows belong together: when the customer number on the invoice equals the customer number in Customers.
- **`Invoices.CustomerID`:** a table's name, a period, and a column's name. Both tables have a CustomerID column, so the query has to say which one it means. Most queries give each table a short alias with `AS` and write `i.CustomerID` in its place, as the next one does.

If you have used a lookup function in a spreadsheet, such as `XLOOKUP`, this is the same idea. One thing is not. A lookup that fails shows an error in its cell, where you can see it. Count the rows above: Bear Co. has eight invoices, and seven came back. Nothing in the result says so.

<MultipleChoice id="MCQ-ISC-01223">

Grizzly Inc. keeps its employees in an Employees table (EmployeeID, EmployeeName, Department) and its expense reports in a Reports table (ReportID, EmployeeID, ApproverID, Amount), where ApproverID holds the EmployeeID of the manager who approved the report. An auditor wants to list each report with the name of the manager who approved it. Which of the following conditions should follow `ON` in the join?

- `Reports.ReportID = Employees.EmployeeID`
  > These columns number two different things, reports and employees. Any match between them is a coincidence and would pair a report with an unrelated person.
- `Reports.EmployeeID = Employees.EmployeeID`
  > This is a valid join, and it finds the employee who submitted the report. The query would run and show that name where the approver's belongs.
- [o] `Reports.ApproverID = Employees.EmployeeID`
  > ApproverID holds the approving manager's employee number, so matching it to EmployeeID leads to that manager's name.
- `Reports.ApproverID = Employees.EmployeeName`
  > This compares a number with a name, so no rows match. The name is what the join is meant to bring back, not what it matches on.

The `ON` condition says which rows belong together: a foreign key in one table equals the primary key it points to in the other. Reports has two foreign keys to Employees, one for the person who submitted the report and one for the manager who approved it, so a reviewer has to check which of them the query uses. Joining on EmployeeID runs without an error and lists real names, but they are the submitters, and a test of approvals built on it would examine the wrong people.

```drawing
id: FIG-ISC-00218
# Two columns lead to an employee, and one is the approver
text: A table. EmployeeID, Whose number it is: Who submitted the report; A join on it lists: The submitters. ApproverID, Whose number it is: Who approved it; A join on it lists: The managers.
table Column in `Reports` | Whose number it is | A join on it lists
- `EmployeeID` | Who submitted the report | The submitters
- `ApproverID` | Who approved it | __The managers__
[phone]
table Column | Whose number | The join lists
- `EmployeeID` | Who submitted | Submitters
- `ApproverID` | Who approved | __Managers__
```

</MultipleChoice>

### Inner Joins {/* #inner-joins */}

The join above is an **inner join** (written `INNER JOIN` or just `JOIN`), which returns only rows that have a match in **both** tables. Most queries give each table a short alias, which saves writing its whole name before every column:

```breakdown
Invoices | the table
AS
i | its name in this query
```

This query lists open invoices with customer names:

```sql db=bear-sales
SELECT i.InvoiceID, c.CustomerName, i.Amount
FROM Invoices AS i
INNER JOIN Customers AS c ON i.CustomerID = c.CustomerID
WHERE i.Status = 'Open'
```

| InvoiceID | CustomerName | Amount |
|---:|---|---:|
| 5002 | Grizzly Inc. | 45000 |
| 5003 | Polar Inc. | 18000 |
| 5005 | Grizzly Inc. | 30000 |
| 5006 | Kodiak Partners | 7000 |
| 5008 | Panda Industries | 6000 |

There are six open invoices, but only five come back. Invoice 5007 points to customer 199, who has no row in Customers, so the inner join drops it without any warning. The result totals \$106,000. The Invoices table alone shows \$110,000 open. A reviewer who **reconciles the record count and control total** of the result to the source table finds the \$4,000 gap at once; a reviewer who only reads the result never will. And the missing invoice is exactly the one most worth investigating: a receivable from a customer the system does not know.

```drawing
id: FIG-ISC-00055
# The inner join drops invoice 5007 without a word
text: Bear Co.'s open invoices before and after an inner join to Customers. The Invoices table holds 6 open invoices for $110,000. The join returns 5 of them, for $106,000. Invoice 5007, for $4,000, is dropped because customer 199 does not exist.
stack max=6 In the Invoices table: 6 open invoices
- gray 5 5 invoices ;; $106,000
- green 1 Invoice 5007 ;; $4,000
stack max=6 Returned by the inner join: 5
- gray 5 5 invoices ;; $106,000
```

<Picture name="copy-shop" />

A join can also **add** rows. An inner join pairs each row with every matching row in the other table, so when the column joined to is not unique on the other side, rows repeat. If Grizzly Inc. had two contacts in a CustomerContacts table, a join from Invoices to that table would return each Grizzly invoice twice, and a total of the result would count \$75,000 of invoices as \$150,000. Before trusting a total built on a join, check that the column joined to is unique in the second table, as a primary key is. When it is not, the result's record count and control total will not agree with the source table, which is one more reason to reconcile them.

<MultipleChoice id="MCQ-ISC-00247">

Bear Co.'s CustomerContacts table lists the people to call about each customer's account:

| CustomerID | ContactName |
|---:|---|
| 101 | Ana Reyes |
| 102 | Jin Park |
| 102 | Lee Chen |
| 103 | Mia Ortiz |
| 105 | Sam Tan |

Its Invoices table holds these rows:

| InvoiceID | CustomerID | Amount | Status |
|---:|---:|---:|---|
| 5001 | 101 | 12000 | Paid |
| 5002 | 102 | 45000 | Open |
| 5003 | 101 | 18000 | Open |
| 5004 | 103 | 9500 | Disputed |
| 5005 | 102 | 30000 | Open |
| 5006 | 104 | 7000 | Open |
| 5007 | 199 | 4000 | Open |
| 5008 | 103 | 6000 | Open |

An analyst joins the two tables to total the open invoices of customers that have a contact:

```sql
SELECT SUM(i.Amount) AS OpenTotal
FROM Invoices AS i
INNER JOIN CustomerContacts AS k ON i.CustomerID = k.CustomerID
WHERE i.Status = 'Open'
```

What total does the query return?

- \$99,000
  > This drops the invoices of customers 104 and 199, which have no contact, but counts customer 102's invoices once. Customer 102 has two contacts, so each of its invoices is returned twice.
- \$110,000
  > This is the total of all six open invoices in Invoices. The inner join drops the invoices with no matching contact and repeats those with two.
- [o] \$174,000
  > Customer 101's \$18,000 and customer 103's \$6,000 match one contact each, and customer 102's \$75,000 matches two contacts, so it is counted twice: \$18,000 + \$150,000 + \$6,000.
- \$185,000
  > This counts customer 102's invoices twice but keeps the \$11,000 of invoices for customers 104 and 199. An inner join drops rows that have no match.

The join changes the population in two directions at once. Invoices 5006 (customer 104) and 5007 (customer 199) have no contact, so they are dropped, and the total misses \$11,000. Customer 102's invoices 5002 and 5005 each match two contacts, so each appears twice, and the total gains \$75,000. The result, \$174,000, is both incomplete and overstated, and reconciling it to the \$110,000 of open invoices in Invoices exposes both errors. Joining to a table whose join column is unique, such as Customers, avoids the duplication.

```drawing
id: FIG-ISC-00219
# One join loses $11,000 and adds $75,000
text: A running total: Open invoices, $110,000; no contact on file, minus $11,000; Grizzly's counted twice, plus $75,000; the query's total, $174,000.
bridge h=360 $
- (start) Open // invoices | 110000
- No contact // on file | -11000
- Grizzly's // counted twice | +75000
- (total) The query's // total | 174000
[phone]
table | Amount
- Open invoices | $110,000
- No contact on file | (11,000)
- Grizzly's counted twice | 75,000
- (total) The query's total | $174,000
```

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00248">

An analyst at Bear Co. joins the Invoices and Customers tables with an inner join to list every invoice with its customer's name. The query runs without an error. Which procedure would best show whether the result is missing any invoices?

- [o] Reconcile its record count and amount total to Invoices
  > An inner join drops unmatched rows without a warning. Comparing the result's count and total with the source table shows any gap.
- Scan the result for invoices with a NULL customer name
  > An inner join returns only matched rows, so an invoice with no customer is dropped, not shown with a NULL. A left join would show the NULL.
- Run the query a second time and compare the two results
  > The second run drops the same rows as the first. Getting the same answer twice shows consistency, not completeness.
- Confirm that each customer name in the result is in Customers
  > Every name in the result came from Customers through the join, so this check always passes. It looks only at rows that are there.

An inner join drops rows that have no match in the other table, silently. An invoice billed to a customer who is not in Customers simply disappears. Reading the result cannot reveal a row that is not there, and rerunning the query only repeats the omission. Reconciling the record count and control total to the source table finds the gap at once. If the result has seven rows totaling \$127,500 and Invoices has eight totaling \$131,500, an invoice for \$4,000 is missing, and a left join with an `IS NULL` test then identifies it.

```drawing
id: FIG-ISC-00220
# The totals show a gap that no reading of the list can
text: A table. Invoices table, Records: 8; Amount: $131,500. Result of the join, Records: 7; Amount: 127,500. Dropped, Records: 1; Amount: $4,000.
table | Records | Amount
- `Invoices` table | 8 | $131,500
- Result of the join | 7 | 127,500
- (total) Dropped | 1 | $4,000
```

</MultipleChoice>

#### Missing Join Conditions {/* #missing-join-conditions */}

Older queries often join tables by listing them in `FROM`, separated by a comma, and putting the matching condition in `WHERE`:

```sql db=bear-sales
SELECT i.InvoiceID, c.CustomerName, i.Amount
FROM Invoices AS i, Customers AS c
WHERE i.CustomerID = c.CustomerID
```

This is an inner join written another way, and it returns the same seven rows; invoice 5007 drops out here too. The danger in this style is what happens when the matching condition is left out. With nothing relating the two tables, the database pairs **every** row of the first with **every** row of the second, a result called a **Cartesian product** (the same result `CROSS JOIN` asks for on purpose). Bear's 8 invoices and 5 customers give 8 × 5 = 40 rows, each invoice repeated once for every customer, and `SUM(i.Amount)` over them returns \$657,500, five times the \$131,500 in Invoices. Other conditions in `WHERE` still filter the rows, but they filter the combinations, so they do not undo the multiplication.

A Cartesian product is easy to spot once you look for it: the row count is the product of the two tables' counts, and every total is a multiple of the true one. Reconciling the record count and control total to the source table catches it at once. The same thing happens when a query joins three tables and connects only two of them: every row of the result is repeated once for each row of the unconnected table.

```drawing
id: FIG-ISC-00056
# Without a condition, every invoice meets every customer
text: A grid of Bear Co.'s 8 invoices, 5001 to 5008, against its 5 customers, Polar, Grizzly, Panda, Kodiak, and Sun Bear. With no matching condition, the database returns all 40 rows, for $657,500 in all, where the table holds $131,500. Only 7 of the 40 are real matches: Polar with 5001 and 5003, Grizzly with 5002 and 5005, Panda with 5004 and 5008, and Kodiak with 5006.
svg h=520
<text x="0" y="76">Polar</text><rect x="230" y="28" width="110" height="80" fill="var(--tint)" /><rect x="348" y="28" width="110" height="80" fill="var(--track)" /><rect x="466" y="28" width="110" height="80" fill="var(--tint)" /><rect x="584" y="28" width="110" height="80" fill="var(--track)" /><rect x="702" y="28" width="110" height="80" fill="var(--track)" /><rect x="820" y="28" width="110" height="80" fill="var(--track)" /><rect x="938" y="28" width="110" height="80" fill="var(--track)" /><rect x="1056" y="28" width="110" height="80" fill="var(--track)" /><text x="0" y="164">Grizzly</text><rect x="230" y="116" width="110" height="80" fill="var(--track)" /><rect x="348" y="116" width="110" height="80" fill="var(--tint)" /><rect x="466" y="116" width="110" height="80" fill="var(--track)" /><rect x="584" y="116" width="110" height="80" fill="var(--track)" /><rect x="702" y="116" width="110" height="80" fill="var(--tint)" /><rect x="820" y="116" width="110" height="80" fill="var(--track)" /><rect x="938" y="116" width="110" height="80" fill="var(--track)" /><rect x="1056" y="116" width="110" height="80" fill="var(--track)" /><text x="0" y="252">Panda</text><rect x="230" y="204" width="110" height="80" fill="var(--track)" /><rect x="348" y="204" width="110" height="80" fill="var(--track)" /><rect x="466" y="204" width="110" height="80" fill="var(--track)" /><rect x="584" y="204" width="110" height="80" fill="var(--tint)" /><rect x="702" y="204" width="110" height="80" fill="var(--track)" /><rect x="820" y="204" width="110" height="80" fill="var(--track)" /><rect x="938" y="204" width="110" height="80" fill="var(--track)" /><rect x="1056" y="204" width="110" height="80" fill="var(--tint)" /><text x="0" y="340">Kodiak</text><rect x="230" y="292" width="110" height="80" fill="var(--track)" /><rect x="348" y="292" width="110" height="80" fill="var(--track)" /><rect x="466" y="292" width="110" height="80" fill="var(--track)" /><rect x="584" y="292" width="110" height="80" fill="var(--track)" /><rect x="702" y="292" width="110" height="80" fill="var(--track)" /><rect x="820" y="292" width="110" height="80" fill="var(--tint)" /><rect x="938" y="292" width="110" height="80" fill="var(--track)" /><rect x="1056" y="292" width="110" height="80" fill="var(--track)" /><text x="0" y="428">Sun Bear</text><rect x="230" y="380" width="110" height="80" fill="var(--track)" /><rect x="348" y="380" width="110" height="80" fill="var(--track)" /><rect x="466" y="380" width="110" height="80" fill="var(--track)" /><rect x="584" y="380" width="110" height="80" fill="var(--track)" /><rect x="702" y="380" width="110" height="80" fill="var(--track)" /><rect x="820" y="380" width="110" height="80" fill="var(--track)" /><rect x="938" y="380" width="110" height="80" fill="var(--track)" /><rect x="1056" y="380" width="110" height="80" fill="var(--track)" /><text x="285" y="510" text-anchor="middle" class="ax">5001</text><text x="403" y="510" text-anchor="middle" class="ax">5002</text><text x="521" y="510" text-anchor="middle" class="ax">5003</text><text x="639" y="510" text-anchor="middle" class="ax">5004</text><text x="757" y="510" text-anchor="middle" class="ax">5005</text><text x="875" y="510" text-anchor="middle" class="ax">5006</text><text x="993" y="510" text-anchor="middle" class="ax">5007</text><text x="1111" y="510" text-anchor="middle" class="ax">5008</text><text x="1270" y="76" font-weight="500">40 rows</text><text x="1270" y="124" class="ax"><tspan x="1270">$657,500 in all,</tspan><tspan x="1270" dy="46">where the table</tspan><tspan x="1270" dy="46">holds $131,500</tspan></text><text x="1270" y="340" fill="var(--green-text)" font-weight="500">7 real matches</text>
[phone]
svg h=730 w=760
<text x="163" y="34" text-anchor="middle" class="ax sm">Polar</text><text x="289" y="34" text-anchor="middle" class="ax sm">Grizzly</text><text x="415" y="34" text-anchor="middle" class="ax sm">Panda</text><text x="541" y="34" text-anchor="middle" class="ax sm">Kodiak</text><text x="684" y="34" text-anchor="middle" class="ax sm">Sun Bear</text><text x="0" y="97" class="ax sm">5001</text><rect x="104" y="56" width="118" height="54" fill="var(--tint)" /><rect x="230" y="56" width="118" height="54" fill="var(--track)" /><rect x="356" y="56" width="118" height="54" fill="var(--track)" /><rect x="482" y="56" width="118" height="54" fill="var(--track)" /><rect x="608" y="56" width="152" height="54" fill="var(--track)" /><text x="0" y="159" class="ax sm">5002</text><rect x="104" y="118" width="118" height="54" fill="var(--track)" /><rect x="230" y="118" width="118" height="54" fill="var(--tint)" /><rect x="356" y="118" width="118" height="54" fill="var(--track)" /><rect x="482" y="118" width="118" height="54" fill="var(--track)" /><rect x="608" y="118" width="152" height="54" fill="var(--track)" /><text x="0" y="221" class="ax sm">5003</text><rect x="104" y="180" width="118" height="54" fill="var(--tint)" /><rect x="230" y="180" width="118" height="54" fill="var(--track)" /><rect x="356" y="180" width="118" height="54" fill="var(--track)" /><rect x="482" y="180" width="118" height="54" fill="var(--track)" /><rect x="608" y="180" width="152" height="54" fill="var(--track)" /><text x="0" y="283" class="ax sm">5004</text><rect x="104" y="242" width="118" height="54" fill="var(--track)" /><rect x="230" y="242" width="118" height="54" fill="var(--track)" /><rect x="356" y="242" width="118" height="54" fill="var(--tint)" /><rect x="482" y="242" width="118" height="54" fill="var(--track)" /><rect x="608" y="242" width="152" height="54" fill="var(--track)" /><text x="0" y="345" class="ax sm">5005</text><rect x="104" y="304" width="118" height="54" fill="var(--track)" /><rect x="230" y="304" width="118" height="54" fill="var(--tint)" /><rect x="356" y="304" width="118" height="54" fill="var(--track)" /><rect x="482" y="304" width="118" height="54" fill="var(--track)" /><rect x="608" y="304" width="152" height="54" fill="var(--track)" /><text x="0" y="407" class="ax sm">5006</text><rect x="104" y="366" width="118" height="54" fill="var(--track)" /><rect x="230" y="366" width="118" height="54" fill="var(--track)" /><rect x="356" y="366" width="118" height="54" fill="var(--track)" /><rect x="482" y="366" width="118" height="54" fill="var(--tint)" /><rect x="608" y="366" width="152" height="54" fill="var(--track)" /><text x="0" y="469" class="ax sm">5007</text><rect x="104" y="428" width="118" height="54" fill="var(--track)" /><rect x="230" y="428" width="118" height="54" fill="var(--track)" /><rect x="356" y="428" width="118" height="54" fill="var(--track)" /><rect x="482" y="428" width="118" height="54" fill="var(--track)" /><rect x="608" y="428" width="152" height="54" fill="var(--track)" /><text x="0" y="531" class="ax sm">5008</text><rect x="104" y="490" width="118" height="54" fill="var(--track)" /><rect x="230" y="490" width="118" height="54" fill="var(--track)" /><rect x="356" y="490" width="118" height="54" fill="var(--tint)" /><rect x="482" y="490" width="118" height="54" fill="var(--track)" /><rect x="608" y="490" width="152" height="54" fill="var(--track)" /><text x="0" y="620" font-weight="500">40 rows</text><text x="0" y="666" class="ax"><tspan x="0">$657,500 in all, where the</tspan><tspan x="0" dy="46">table holds $131,500</tspan></text><text x="750" y="620" text-anchor="end" fill="var(--green-text)" font-weight="500">7 real matches</text>
```

<MultipleChoice id="MCQ-ISC-00249">

Bear Co.'s Customers and Invoices tables hold these rows:

**Customers**

| CustomerID | CustomerName | State |
|---:|---|---|
| 101 | Polar Inc. | IL |
| 102 | Grizzly Inc. | NY |
| 103 | Panda Industries | CA |
| 104 | Kodiak Partners | IL |
| 105 | Sun Bear Sporting | TX |

**Invoices**

| InvoiceID | CustomerID | Amount | Status |
|---:|---:|---:|---|
| 5001 | 101 | 12000 | Paid |
| 5002 | 102 | 45000 | Open |
| 5003 | 101 | 18000 | Open |
| 5004 | 103 | 9500 | Disputed |
| 5005 | 102 | 30000 | Open |
| 5006 | 104 | 7000 | Open |
| 5007 | 199 | 4000 | Open |
| 5008 | 103 | 6000 | Open |

An analyst wants the total of the open invoices billed to Illinois customers and writes:

```sql
SELECT SUM(i.Amount) AS Total
FROM Invoices AS i, Customers AS c
WHERE i.Status = 'Open' AND c.State = 'IL'
```

What total does the query return?

- \$25,000
  > This is the total the analyst wanted, invoices 5003 and 5006. It assumes the tables are matched on CustomerID, but the query never says so.
- \$110,000
  > This is the total of all six open invoices, as if the Customers table had no effect. With no join condition, each invoice is paired with every customer that passes the state test.
- [o] \$220,000
  > With no condition matching the tables, each of the six open invoices is paired with both Illinois customers, so every open invoice is counted twice: 2 × \$110,000.
- \$550,000
  > This pairs the open invoices with all five customers, ignoring the state test. `WHERE` still keeps only the combinations whose customer is in Illinois, which leaves two customers.

The `FROM` clause lists both tables, but no condition links an invoice to its customer, so the query forms every combination of invoice and customer, and `WHERE` then keeps the combinations of an open invoice with an Illinois customer: 6 × 2 = 12 rows. Each open invoice appears twice, and the total is 2 × \$110,000 = \$220,000, nearly nine times the \$25,000 the analyst wanted. Adding `AND i.CustomerID = c.CustomerID` fixes it, and reconciling the result to Invoices would have shown a total larger than all the open invoices combined.

```drawing
id: FIG-ISC-00221
# With no link, each open invoice counts twice
text: Bars to compare. The analyst wanted $25,000, the open invoices of the Illinois customers. The query returns $220,000: all $110,000 of open invoices paired with Polar, and the same $110,000 again paired with Kodiak.
stack max=220000 What the analyst wanted
- gray 25000 $25,000 ;; Illinois customers
stack max=220000 What the query returns: __$220,000__
- green 110000 $110,000 ;; All open invoices, with Polar
- green 110000 $110,000 ;; The same ones, with Kodiak
```

</MultipleChoice>

### Left Joins and Finding Unmatched Records {/* #left-joins-and-finding-unmatched-records */}

<Picture name="search" />

A **left join** (`LEFT JOIN`, also called a left outer join) returns **every** row from the first (left) table, matched where possible, with NULLs where the second table has no match. Changing the join type in the query above returns all six open invoices, with invoice 5007 showing a NULL customer name.

A left join followed by a test for NULL is the standard way to find unmatched records, one of the most useful queries in auditing:

```breakdown
FROM Invoices AS i | keeps every invoice
LEFT JOIN Customers AS c | adds its customer, or NULL

ON i.CustomerID = c.CustomerID | how they match
WHERE c.CustomerID IS NULL | keeps the ones that found none
```

```sql db=bear-sales
-- Invoices whose customer does not exist
SELECT i.InvoiceID, i.CustomerID, i.Amount
FROM Invoices AS i
LEFT JOIN Customers AS c ON i.CustomerID = c.CustomerID
WHERE c.CustomerID IS NULL
```

This returns invoice 5007 (customer 199, \$4,000). Reversing the tables finds customers with no invoices: `FROM Customers AS c LEFT JOIN Invoices AS i ON c.CustomerID = i.CustomerID WHERE i.InvoiceID IS NULL` returns Sun Bear Sporting. The same pattern finds payments to vendors not on the approved vendor list, payroll checks for people not in the employee master file, and shipments with no invoice.

```drawing
id: FIG-ISC-00057
# The row with no customer is the one to find
text: The 8 rows of a left join from Invoices to Customers, with the customer number that each invoice finds. Invoices 5001 and 5003 find 101, 5002 and 5005 find 102, 5004 and 5008 find 103, and 5006 finds 104. Invoice 5007 finds no customer, so its customer is NULL, and the test IS NULL returns this row alone.
svg h=330
<text x="0" y="80" font-weight="500">Invoice</text><text x="0" y="178" font-weight="500">Customer</text><rect x="250" y="24" width="170" height="90" fill="var(--track)" /><text x="335" y="82" text-anchor="middle">5001</text><rect x="250" y="122" width="170" height="90" fill="var(--track)" /><text x="335" y="180" text-anchor="middle">101</text><rect x="430" y="24" width="170" height="90" fill="var(--track)" /><text x="515" y="82" text-anchor="middle">5002</text><rect x="430" y="122" width="170" height="90" fill="var(--track)" /><text x="515" y="180" text-anchor="middle">102</text><rect x="610" y="24" width="170" height="90" fill="var(--track)" /><text x="695" y="82" text-anchor="middle">5003</text><rect x="610" y="122" width="170" height="90" fill="var(--track)" /><text x="695" y="180" text-anchor="middle">101</text><rect x="790" y="24" width="170" height="90" fill="var(--track)" /><text x="875" y="82" text-anchor="middle">5004</text><rect x="790" y="122" width="170" height="90" fill="var(--track)" /><text x="875" y="180" text-anchor="middle">103</text><rect x="970" y="24" width="170" height="90" fill="var(--track)" /><text x="1055" y="82" text-anchor="middle">5005</text><rect x="970" y="122" width="170" height="90" fill="var(--track)" /><text x="1055" y="180" text-anchor="middle">102</text><rect x="1150" y="24" width="170" height="90" fill="var(--track)" /><text x="1235" y="82" text-anchor="middle">5006</text><rect x="1150" y="122" width="170" height="90" fill="var(--track)" /><text x="1235" y="180" text-anchor="middle">104</text><rect x="1330" y="24" width="170" height="90" fill="var(--tint)" /><text x="1415" y="82" text-anchor="middle">5007</text><rect x="1330" y="122" width="170" height="90" fill="var(--tint)" /><text x="1415" y="180" text-anchor="middle">`NULL`</text><rect x="1510" y="24" width="170" height="90" fill="var(--track)" /><text x="1595" y="82" text-anchor="middle">5008</text><rect x="1510" y="122" width="170" height="90" fill="var(--track)" /><text x="1595" y="180" text-anchor="middle">103</text><path d="M1415 224V262" fill="none" stroke="var(--green)" stroke-width="4" /><text x="1415" y="308" text-anchor="middle" fill="var(--green-text)">`IS NULL` returns this row alone</text>
[phone]
svg h=640 w=760
<text x="105" y="34" text-anchor="middle" class="ax">Invoice</text><text x="325" y="34" text-anchor="middle" class="ax">Customer</text><rect x="0" y="56" width="210" height="64" fill="var(--track)" /><text x="105" y="101" text-anchor="middle">5001</text><rect x="218" y="56" width="214" height="64" fill="var(--track)" /><text x="325" y="101" text-anchor="middle">101</text><rect x="0" y="128" width="210" height="64" fill="var(--track)" /><text x="105" y="173" text-anchor="middle">5002</text><rect x="218" y="128" width="214" height="64" fill="var(--track)" /><text x="325" y="173" text-anchor="middle">102</text><rect x="0" y="200" width="210" height="64" fill="var(--track)" /><text x="105" y="245" text-anchor="middle">5003</text><rect x="218" y="200" width="214" height="64" fill="var(--track)" /><text x="325" y="245" text-anchor="middle">101</text><rect x="0" y="272" width="210" height="64" fill="var(--track)" /><text x="105" y="317" text-anchor="middle">5004</text><rect x="218" y="272" width="214" height="64" fill="var(--track)" /><text x="325" y="317" text-anchor="middle">103</text><rect x="0" y="344" width="210" height="64" fill="var(--track)" /><text x="105" y="389" text-anchor="middle">5005</text><rect x="218" y="344" width="214" height="64" fill="var(--track)" /><text x="325" y="389" text-anchor="middle">102</text><rect x="0" y="416" width="210" height="64" fill="var(--track)" /><text x="105" y="461" text-anchor="middle">5006</text><rect x="218" y="416" width="214" height="64" fill="var(--track)" /><text x="325" y="461" text-anchor="middle">104</text><rect x="0" y="488" width="210" height="64" fill="var(--tint)" /><text x="105" y="533" text-anchor="middle">5007</text><rect x="218" y="488" width="214" height="64" fill="var(--tint)" /><text x="325" y="533" text-anchor="middle">`NULL`</text><path d="M444 520H478" fill="none" stroke="var(--green)" stroke-width="4" /><text x="494" y="512" fill="var(--green-text)"><tspan x="494">`IS NULL` finds</tspan><tspan x="494" dy="46">this row alone</tspan></text><rect x="0" y="560" width="210" height="64" fill="var(--track)" /><text x="105" y="605" text-anchor="middle">5008</text><rect x="218" y="560" width="214" height="64" fill="var(--track)" /><text x="325" y="605" text-anchor="middle">103</text>
```

Left joins also matter for summaries. This query totals sales for every customer, including those with none:

```sql db=bear-sales
SELECT c.CustomerName, COUNT(i.InvoiceID) AS InvoiceCount, SUM(i.Amount) AS Total
FROM Customers AS c
LEFT JOIN Invoices AS i ON c.CustomerID = i.CustomerID
GROUP BY c.CustomerName
ORDER BY Total DESC
```

| CustomerName | InvoiceCount | Total |
|---|---:|---:|
| Grizzly Inc. | 2 | 75000 |
| Polar Inc. | 2 | 30000 |
| Panda Industries | 2 | 15500 |
| Kodiak Partners | 1 | 7000 |
| Sun Bear Sporting | 0 | NULL |

Sun Bear Sporting appears with a count of 0 because the query counts `i.InvoiceID`, which is NULL for it. `COUNT(*)` would have counted the row itself and shown 1. Notice also what this query does **not** show: invoice 5007, because it starts from Customers. The left table decides which rows are guaranteed to appear.

A condition on the right table needs care. Put it in `WHERE` and it undoes the left join: the rows kept for customers with no match have NULL in every invoice column, so a test such as `i.Status = 'Open'` is unknown for them, and `WHERE` discards them. The query then returns what an inner join would. To keep every customer and match only its open invoices, put the condition in the join itself: `LEFT JOIN Invoices AS i ON c.CustomerID = i.CustomerID AND i.Status = 'Open'`. A condition in `ON` decides which rows match; a condition in `WHERE` decides which rows survive.

<MultipleChoice id="MCQ-ISC-00250">

Bear Co.'s Customers and Invoices tables hold these rows:

**Customers**

| CustomerID | CustomerName |
|---:|---|
| 101 | Polar Inc. |
| 102 | Grizzly Inc. |
| 103 | Panda Industries |
| 104 | Kodiak Partners |
| 105 | Sun Bear Sporting |

**Invoices**

| InvoiceID | CustomerID | Amount |
|---:|---:|---:|
| 5001 | 101 | 12000 |
| 5002 | 102 | 45000 |
| 5003 | 101 | 18000 |
| 5004 | 103 | 9500 |
| 5005 | 102 | 30000 |
| 5006 | 104 | 7000 |
| 5007 | 199 | 4000 |
| 5008 | 103 | 6000 |

What number does this query return?

```sql
SELECT COUNT(*) AS RowsReturned
FROM Customers AS c
LEFT JOIN Invoices AS i ON c.CustomerID = i.CustomerID
```

- 5
  > This assumes a left join returns one row per customer. A customer with several invoices appears once for each, so Polar, Grizzly, and Panda each produce two rows.
- 7
  > This is the inner join's count: the seven invoices that match a customer. A left join also keeps Sun Bear Sporting, which has no invoices, as one row with NULLs on the invoice side.
- [o] 8
  > The seven invoices that match a customer give seven rows, and Sun Bear Sporting, with no invoices, adds one row with NULLs: 2 + 2 + 2 + 1 + 1 = 8.
- 9
  > This also counts invoice 5007, which points to customer 199. A left join from Customers keeps every customer, not every invoice, so the orphan is dropped. Only a full outer join would keep both.

The left table decides which rows are guaranteed to appear. Polar Inc. has two invoices, Grizzly Inc. two, Panda Industries two, and Kodiak Partners one, which gives seven matched rows; Sun Bear Sporting has none and appears once with NULLs, for 8. Orphan invoice 5007 is not in the result, because no customer matches it. Notice that 8 is also the number of rows in Invoices, so a reviewer who reconciled record counts alone would wrongly conclude that every invoice is present. The control total exposes the gap: the result's amounts total \$127,500, against \$131,500 in Invoices.

```drawing
id: FIG-ISC-00222
# Sun Bear gets a row, and invoice 5007 does not
text: Customers on the left, each joined by lines to its invoices on the right. Polar Inc., Grizzly Inc., and Panda Industries have two rows each and Kodiak Partners one. Sun Bear Sporting has no invoice but still gets one row, for 8 rows in all. Invoice 5007 has no line, so it is not in the result.
svg h=576 w=1500
<text class="ax" x="16" y="34">Customers, with their rows</text>
<text class="ax" x="816" y="34">Invoices</text>
<rect x="0" y="323" width="560" height="58" fill="var(--tint)" />
<path class="gr" d="M0 58H560" />
<path class="gr" d="M800 58H1000" />
<path d="M574 96C680 96 680 96 786 96" fill="none" stroke="var(--line)" stroke-width="4" />
<path d="M574 96C680 96 680 224 786 224" fill="none" stroke="var(--line)" stroke-width="4" />
<path d="M574 160C680 160 680 160 786 160" fill="none" stroke="var(--line)" stroke-width="4" />
<path d="M574 160C680 160 680 352 786 352" fill="none" stroke="var(--line)" stroke-width="4" />
<path d="M574 224C680 224 680 288 786 288" fill="none" stroke="var(--line)" stroke-width="4" />
<path d="M574 224C680 224 680 544 786 544" fill="none" stroke="var(--line)" stroke-width="4" />
<path d="M574 288C680 288 680 416 786 416" fill="none" stroke="var(--line)" stroke-width="4" />
<text x="16" y="109">Polar Inc.</text>
<text x="544" y="109" text-anchor="end">2</text>
<text x="16" y="173">Grizzly Inc.</text>
<text x="544" y="173" text-anchor="end">2</text>
<text x="16" y="237">Panda Industries</text>
<text x="544" y="237" text-anchor="end">2</text>
<text x="16" y="301">Kodiak Partners</text>
<text x="544" y="301" text-anchor="end">1</text>
<text x="16" y="365">Sun Bear Sporting</text>
<text x="544" y="365" text-anchor="end">1</text>
<text x="816" y="109">5001</text>
<text x="816" y="173">5002</text>
<text x="816" y="237">5003</text>
<text x="816" y="301">5004</text>
<text x="816" y="365">5005</text>
<text x="816" y="429">5006</text>
<text class="ax" x="816" y="493">5007</text>
<text x="816" y="557">5008</text>
[phone]
svg h=576 w=760
<text class="ax" x="16" y="34">Customers, with their rows</text>
<text class="ax" x="586" y="34">Invoices</text>
<rect x="0" y="323" width="440" height="58" fill="var(--tint)" />
<path class="gr" d="M0 58H440" />
<path class="gr" d="M570 58H740" />
<path d="M454 96C505 96 505 96 556 96" fill="none" stroke="var(--line)" stroke-width="4" />
<path d="M454 96C505 96 505 224 556 224" fill="none" stroke="var(--line)" stroke-width="4" />
<path d="M454 160C505 160 505 160 556 160" fill="none" stroke="var(--line)" stroke-width="4" />
<path d="M454 160C505 160 505 352 556 352" fill="none" stroke="var(--line)" stroke-width="4" />
<path d="M454 224C505 224 505 288 556 288" fill="none" stroke="var(--line)" stroke-width="4" />
<path d="M454 224C505 224 505 544 556 544" fill="none" stroke="var(--line)" stroke-width="4" />
<path d="M454 288C505 288 505 416 556 416" fill="none" stroke="var(--line)" stroke-width="4" />
<text x="16" y="109">Polar Inc.</text>
<text x="424" y="109" text-anchor="end">2</text>
<text x="16" y="173">Grizzly Inc.</text>
<text x="424" y="173" text-anchor="end">2</text>
<text x="16" y="237">Panda Industries</text>
<text x="424" y="237" text-anchor="end">2</text>
<text x="16" y="301">Kodiak Partners</text>
<text x="424" y="301" text-anchor="end">1</text>
<text x="16" y="365">Sun Bear Sporting</text>
<text x="424" y="365" text-anchor="end">1</text>
<text x="586" y="109">5001</text>
<text x="586" y="173">5002</text>
<text x="586" y="237">5003</text>
<text x="586" y="301">5004</text>
<text x="586" y="365">5005</text>
<text x="586" y="429">5006</text>
<text class="ax" x="586" y="493">5007</text>
<text x="586" y="557">5008</text>
```

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00251">

An analyst wants every Bear Co. customer with its number of open invoices, showing 0 for a customer that has none, and writes:

```sql
SELECT c.CustomerName, COUNT(i.InvoiceID) AS OpenInvoices
FROM Customers AS c
LEFT JOIN Invoices AS i ON c.CustomerID = i.CustomerID
WHERE i.Status = 'Open'
GROUP BY c.CustomerName
```

The result leaves out Sun Bear Sporting, a customer with no invoices:

| CustomerName | OpenInvoices |
|---|---:|
| Grizzly Inc. | 2 |
| Kodiak Partners | 1 |
| Panda Industries | 1 |
| Polar Inc. | 1 |

Which of the following changes produces the list the analyst wanted?

- Change `COUNT(i.InvoiceID)` to `COUNT(*)`
  > The count is computed after `WHERE` has already discarded Sun Bear Sporting's row, so changing it cannot bring the row back. (With the row restored, `COUNT(*)` would show Sun Bear with 1 instead of 0.)
- [o] Move the status test from `WHERE` to `ON`
  > With `AND i.Status = 'Open'` in the join condition, the status test decides which invoices match, and the left join still keeps every customer. Sun Bear Sporting appears with 0.
- Change the `LEFT JOIN` to a `FULL OUTER JOIN`
  > `WHERE` still discards every row whose status is NULL, so Sun Bear Sporting is still dropped. The full join could add only open invoices with no customer on file.
- Group by `c.CustomerID` instead of the name
  > Grouping decides how the remaining rows are collected, not which rows remain. Sun Bear Sporting's row is gone before the grouping starts.

The left join keeps Sun Bear Sporting as a row with NULL in every invoice column. `WHERE i.Status = 'Open'` is unknown for that row, so it is discarded, and the query returns what an inner join would: Polar Inc. 1, Grizzly Inc. 2, Panda Industries 1, and Kodiak Partners 1. Moving the test into the `ON` clause makes it part of the matching, so Sun Bear Sporting survives the join with no matched invoice, and `COUNT(i.InvoiceID)` counts 0 for it.

```breakdown
LEFT JOIN Invoices AS i | keeps every customer

ON c.CustomerID = i.CustomerID
AND i.Status = 'Open' | matches open invoices only
```

```drawing
id: FIG-ISC-00223
# The same row, tested after the join or during it
text: A table. After the join, Test in WHERE: Status is NULL; Test in ON: Status is NULL. Then WHERE, Test in WHERE: Unknown: dropped; Test in ON: No test left. In the list?, Test in WHERE: No; Test in ON: Yes, with 0.
table Sun Bear's row | Test in `WHERE` | Test in `ON`
- After the join | Status is `NULL` | Status is `NULL`
- Then `WHERE` | Unknown: dropped | No test left
- (total) In the list? | No | __Yes, with 0__
[phone]
table Sun Bear's row | `WHERE` | `ON`
- After the join | `NULL` | `NULL`
- Then `WHERE` | Dropped | No test
- (total) In the list? | No | __Yes, with 0__
```

</MultipleChoice>

### Right and Full Outer Joins {/* #right-and-full-outer-joins */}

<Picture name="notes-check" />

A **right join** keeps every row of the second table instead of the first; any right join can be rewritten as a left join by swapping the tables. A **full outer join** keeps every row from both tables, matched where possible, which suits a two-way comparison such as reconciling a subledger to a bank file: unmatched items on either side appear with NULLs on the other.

| Join | Rows returned | Typical use |
|---|---|---|
| `INNER JOIN` | Only rows that match in both tables | Combining records that must exist on both sides |
| `LEFT JOIN` | All rows from the left table, plus matches | Keeping the whole population; finding unmatched records |
| `RIGHT JOIN` | All rows from the right table, plus matches | Same as a left join with the tables swapped |
| `FULL OUTER JOIN` | All rows from both tables | Two-way reconciliations |

```drawing
id: FIG-ISC-00058
# `LEFT` and `RIGHT` each keep one stray row, `FULL` keeps both
text: What four joins from Invoices to Customers return. The two tables have 7 matches, plus invoice 5007, which has no customer, and Sun Bear Sporting, which has no invoice. INNER returns the 7 matches. LEFT adds invoice 5007, for 8 rows. RIGHT adds Sun Bear instead, also for 8 rows. FULL OUTER adds both, for 9 rows.
svg h=440
<text x="410" y="34" text-anchor="middle" class="ax">Invoice 5007</text><text x="890" y="34" text-anchor="middle" class="ax">7 matches</text><text x="1370" y="34" text-anchor="middle" class="ax">Sun Bear</text><text x="0" y="116" font-weight="500">`INNER`</text><text x="1680" y="116" text-anchor="end">7 rows</text><rect x="530" y="62" width="96" height="82" fill="var(--track)" /><rect x="634" y="62" width="96" height="82" fill="var(--track)" /><rect x="738" y="62" width="96" height="82" fill="var(--track)" /><rect x="842" y="62" width="96" height="82" fill="var(--track)" /><rect x="946" y="62" width="96" height="82" fill="var(--track)" /><rect x="1050" y="62" width="96" height="82" fill="var(--track)" /><rect x="1154" y="62" width="96" height="82" fill="var(--track)" /><text x="0" y="212" font-weight="500">`LEFT`</text><text x="1680" y="212" text-anchor="end">8 rows</text><rect x="320" y="158" width="180" height="82" fill="var(--tint)" /><rect x="530" y="158" width="96" height="82" fill="var(--track)" /><rect x="634" y="158" width="96" height="82" fill="var(--track)" /><rect x="738" y="158" width="96" height="82" fill="var(--track)" /><rect x="842" y="158" width="96" height="82" fill="var(--track)" /><rect x="946" y="158" width="96" height="82" fill="var(--track)" /><rect x="1050" y="158" width="96" height="82" fill="var(--track)" /><rect x="1154" y="158" width="96" height="82" fill="var(--track)" /><text x="0" y="308" font-weight="500">`RIGHT`</text><text x="1680" y="308" text-anchor="end">8 rows</text><rect x="530" y="254" width="96" height="82" fill="var(--track)" /><rect x="634" y="254" width="96" height="82" fill="var(--track)" /><rect x="738" y="254" width="96" height="82" fill="var(--track)" /><rect x="842" y="254" width="96" height="82" fill="var(--track)" /><rect x="946" y="254" width="96" height="82" fill="var(--track)" /><rect x="1050" y="254" width="96" height="82" fill="var(--track)" /><rect x="1154" y="254" width="96" height="82" fill="var(--track)" /><rect x="1280" y="254" width="180" height="82" fill="var(--tint)" /><text x="0" y="404" font-weight="500">`FULL OUTER`</text><text x="1680" y="404" text-anchor="end">9 rows</text><rect x="320" y="350" width="180" height="82" fill="var(--tint)" /><rect x="530" y="350" width="96" height="82" fill="var(--track)" /><rect x="634" y="350" width="96" height="82" fill="var(--track)" /><rect x="738" y="350" width="96" height="82" fill="var(--track)" /><rect x="842" y="350" width="96" height="82" fill="var(--track)" /><rect x="946" y="350" width="96" height="82" fill="var(--track)" /><rect x="1050" y="350" width="96" height="82" fill="var(--track)" /><rect x="1154" y="350" width="96" height="82" fill="var(--track)" /><rect x="1280" y="350" width="180" height="82" fill="var(--tint)" />
[phone]
svg h=700 w=760
<text x="64" y="34" text-anchor="middle" class="ax">5007</text><text x="350" y="34" text-anchor="middle" class="ax">7 matches</text><text x="640" y="34" text-anchor="middle" class="ax">Sun Bear</text><text x="0" y="102" font-weight="500">`INNER`</text><text x="760" y="102" text-anchor="end">7 rows</text><rect x="146" y="124" width="52" height="64" fill="var(--track)" /><rect x="206" y="124" width="52" height="64" fill="var(--track)" /><rect x="266" y="124" width="52" height="64" fill="var(--track)" /><rect x="326" y="124" width="52" height="64" fill="var(--track)" /><rect x="386" y="124" width="52" height="64" fill="var(--track)" /><rect x="446" y="124" width="52" height="64" fill="var(--track)" /><rect x="506" y="124" width="52" height="64" fill="var(--track)" /><text x="0" y="262" font-weight="500">`LEFT`</text><text x="760" y="262" text-anchor="end">8 rows</text><rect x="0" y="284" width="128" height="64" fill="var(--tint)" /><rect x="146" y="284" width="52" height="64" fill="var(--track)" /><rect x="206" y="284" width="52" height="64" fill="var(--track)" /><rect x="266" y="284" width="52" height="64" fill="var(--track)" /><rect x="326" y="284" width="52" height="64" fill="var(--track)" /><rect x="386" y="284" width="52" height="64" fill="var(--track)" /><rect x="446" y="284" width="52" height="64" fill="var(--track)" /><rect x="506" y="284" width="52" height="64" fill="var(--track)" /><text x="0" y="422" font-weight="500">`RIGHT`</text><text x="760" y="422" text-anchor="end">8 rows</text><rect x="146" y="444" width="52" height="64" fill="var(--track)" /><rect x="206" y="444" width="52" height="64" fill="var(--track)" /><rect x="266" y="444" width="52" height="64" fill="var(--track)" /><rect x="326" y="444" width="52" height="64" fill="var(--track)" /><rect x="386" y="444" width="52" height="64" fill="var(--track)" /><rect x="446" y="444" width="52" height="64" fill="var(--track)" /><rect x="506" y="444" width="52" height="64" fill="var(--track)" /><rect x="576" y="444" width="184" height="64" fill="var(--tint)" /><text x="0" y="582" font-weight="500">`FULL OUTER`</text><text x="760" y="582" text-anchor="end">9 rows</text><rect x="0" y="604" width="128" height="64" fill="var(--tint)" /><rect x="146" y="604" width="52" height="64" fill="var(--track)" /><rect x="206" y="604" width="52" height="64" fill="var(--track)" /><rect x="266" y="604" width="52" height="64" fill="var(--track)" /><rect x="326" y="604" width="52" height="64" fill="var(--track)" /><rect x="386" y="604" width="52" height="64" fill="var(--track)" /><rect x="446" y="604" width="52" height="64" fill="var(--track)" /><rect x="506" y="604" width="52" height="64" fill="var(--track)" /><rect x="576" y="604" width="184" height="64" fill="var(--tint)" />
```

<MultipleChoice id="MCQ-ISC-00252">

Bear Co.'s treasury reconciles the deposits recorded in its cash receipts journal to the deposits in its bank's file, matching on the deposit reference:

**Receipts**

| ReceiptID | DepositRef | Amount |
|---:|---|---:|
| 601 | D-11 | 5000 |
| 602 | D-12 | 3000 |
| 603 | D-13 | 2500 |

**BankDeposits**

| DepositRef | Amount |
|---|---:|
| D-11 | 5000 |
| D-12 | 3000 |
| D-14 | 1500 |

```sql
SELECT r.DepositRef AS ReceiptRef, d.DepositRef AS BankRef
FROM Receipts AS r
FULL OUTER JOIN BankDeposits AS d ON r.DepositRef = d.DepositRef
WHERE r.DepositRef IS NULL OR d.DepositRef IS NULL
```

What does the query return?

- No rows
  > This is what an inner join would return. It keeps only matched pairs, so neither reference can be NULL.
- One row: receipt D-13, which has no deposit
  > This is a left join's result. It keeps every receipt but drops the bank deposits that have no receipt.
- One row: deposit D-14, which has no receipt
  > This is a right join's result. It keeps every bank deposit but drops the receipts that have no deposit.
- [o] Two rows: receipt D-13 and deposit D-14
  > A full outer join keeps the unmatched rows from both tables, with NULLs on the missing side, and the `WHERE` clause keeps only those.

The full outer join returns four rows: the two matched deposits (D-11 and D-12), receipt D-13 with no bank deposit, and bank deposit D-14 with no receipt. The `WHERE` clause keeps the last two, the reconciling items, and each needs follow-up. D-13 is \$2,500 recorded but not in the bank's file (a deposit in transit, or cash recorded and never deposited), and D-14 is \$1,500 in the bank that the books do not show. Only a full outer join finds both kinds of exception in one query.

```drawing
id: FIG-ISC-00224
# The full join finds the strays on both sides
text: Receipts on the left and bank deposits on the right. Lines join D-11, $5,000, and D-12, $3,000, which are on both sides. Receipt D-13, $2,500, and bank deposit D-14, $1,500, have no line, and these are the two rows the query returns.
svg h=256 w=1500
<text class="ax" x="16" y="34">Receipts</text>
<text class="ax" x="716" y="34">Bank deposits</text>
<rect x="0" y="195" width="430" height="58" fill="var(--tint)" />
<rect x="700" y="195" width="460" height="58" fill="var(--tint)" />
<path class="gr" d="M0 58H430" />
<path class="gr" d="M700 58H1160" />
<path d="M444 96C565 96 565 96 686 96" fill="none" stroke="var(--line)" stroke-width="4" />
<path d="M444 160C565 160 565 160 686 160" fill="none" stroke="var(--line)" stroke-width="4" />
<text class="ax w" x="16" y="109">D-11</text>
<text class="ax" x="414" y="109" text-anchor="end">$5,000</text>
<text class="ax w" x="16" y="173">D-12</text>
<text class="ax" x="414" y="173" text-anchor="end">$3,000</text>
<text x="16" y="237">D-13</text>
<text x="414" y="237" text-anchor="end">$2,500</text>
<text class="ax w" x="716" y="109">D-11</text>
<text class="ax" x="1144" y="109" text-anchor="end">$5,000</text>
<text class="ax w" x="716" y="173">D-12</text>
<text class="ax" x="1144" y="173" text-anchor="end">$3,000</text>
<text x="716" y="237">D-14</text>
<text x="1144" y="237" text-anchor="end">$1,500</text>
[phone]
svg h=256 w=760
<text class="ax" x="16" y="34">Receipts</text>
<text class="ax" x="446" y="34">Bank deposits</text>
<rect x="0" y="195" width="310" height="58" fill="var(--tint)" />
<rect x="430" y="195" width="330" height="58" fill="var(--tint)" />
<path class="gr" d="M0 58H310" />
<path class="gr" d="M430 58H760" />
<path d="M324 96C370 96 370 96 416 96" fill="none" stroke="var(--line)" stroke-width="4" />
<path d="M324 160C370 160 370 160 416 160" fill="none" stroke="var(--line)" stroke-width="4" />
<text class="ax w" x="16" y="109">D-11</text>
<text class="ax" x="294" y="109" text-anchor="end">$5,000</text>
<text class="ax w" x="16" y="173">D-12</text>
<text class="ax" x="294" y="173" text-anchor="end">$3,000</text>
<text x="16" y="237">D-13</text>
<text x="294" y="237" text-anchor="end">$2,500</text>
<text class="ax w" x="446" y="109">D-11</text>
<text class="ax" x="744" y="109" text-anchor="end">$5,000</text>
<text class="ax w" x="446" y="173">D-12</text>
<text class="ax" x="744" y="173" text-anchor="end">$3,000</text>
<text x="446" y="237">D-14</text>
<text x="744" y="237" text-anchor="end">$1,500</text>
```

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00253">

Seven of the eight invoices in Bear Co.'s Invoices table match one of the five customers in its Customers table, and invoice 5007 matches none. One customer, Sun Bear Sporting, has no invoices. An analyst writes this query:

```sql
SELECT c.CustomerName, i.InvoiceID
FROM Invoices AS i
RIGHT JOIN Customers AS c ON i.CustomerID = c.CustomerID
```

Keeping the same `SELECT` list and `ON` condition, which `FROM` clause returns the same rows?

- [o] `FROM Customers AS c LEFT JOIN Invoices AS i`
  > A right join keeps every row of the second table. Swapping the tables and making it a left join keeps every customer, matched to its invoices, with Sun Bear Sporting on a row of its own.
- `FROM Customers AS c INNER JOIN Invoices AS i`
  > An inner join keeps only matched rows, so Sun Bear Sporting, which has no invoices, drops out.
- `FROM Customers AS c FULL OUTER JOIN Invoices AS i`
  > A full outer join keeps every row from both tables, so it adds orphan invoice 5007 with no customer name.
- `FROM Invoices AS i LEFT JOIN Customers AS c`
  > This changes the join type without swapping the tables, so it keeps every invoice instead of every customer: orphan invoice 5007 comes in, and Sun Bear Sporting drops out.

The right join keeps every row of Customers, the table on its right, and matches invoices where it can: seven matched rows plus Sun Bear Sporting with a NULL invoice, 8 rows in all. Any right join can be rewritten as a left join by swapping the tables, which is why many analysts write only left joins and put the table that must be complete first. Changing the word without moving the tables reverses which table is kept whole.

```drawing
id: FIG-ISC-00225
# Swap the tables along with the word
text: A table. Invoices RIGHT JOIN Customers, Kept whole: Customers; The extra row: Sun Bear. Customers LEFT JOIN Invoices, Kept whole: Customers; The extra row: Sun Bear. Invoices LEFT JOIN Customers, Kept whole: Invoices; The extra row: Invoice 5007.
table `FROM` clause | Kept whole | The extra row
- `Invoices RIGHT JOIN Customers` | Customers | Sun Bear
- `Customers LEFT JOIN Invoices` | __Customers__ | __Sun Bear__
- `Invoices LEFT JOIN Customers` | Invoices | Invoice 5007
[phone]
table Join | Kept whole | Extra row
- The query's `RIGHT JOIN` | Customers | Sun Bear
- `LEFT JOIN`, tables swapped | __Customers__ | __Sun Bear__
- `LEFT JOIN`, not swapped | Invoices | 5007
```

</MultipleChoice>

### Subqueries {/* #subqueries */}

A **subquery** is a query inside another query, usually in the `WHERE` clause. The database runs the one in parentheses first and gives its answer to the other:

```breakdown
WHERE CustomerID IN | needs a list
(
SELECT CustomerID FROM Customers WHERE State = 'IL' | makes the list
)
```

This one returns invoices billed to Illinois customers (5001, 5003, and 5006):

```sql db=bear-sales
SELECT InvoiceID, Amount
FROM Invoices
WHERE CustomerID IN (SELECT CustomerID FROM Customers WHERE State = 'IL')
```

`NOT IN` with a subquery carries the NULL trap in its strongest form. A query to find journal entries posted by users who are not on the authorized list, `WHERE PostedBy NOT IN (SELECT UserID FROM AuthorizedUsers)`, returns **no rows at all** if even one UserID in the list is NULL, because every comparison with that NULL is unknown. Adding `WHERE UserID IS NOT NULL` inside the subquery, or rewriting the test as a left join, fixes it.

<MultipleChoice id="MCQ-ISC-00254">

Kodiak Corp.'s auditor wants the journal entries posted by users who are not on the authorized list. One AuthorizedUsers row was saved with no UserID, and one entry has no PostedBy recorded:

**JournalEntries**

| EntryID | PostedBy |
|---:|---|
| 701 | jlee |
| 702 | mkim |
| 703 | xpark |
| 704 | mkim |
| 705 | tnoor |
| 706 | NULL |

**AuthorizedUsers**

| UserID |
|---|
| jlee |
| mkim |
| NULL |
| tnoor |

```sql
SELECT EntryID
FROM JournalEntries
WHERE PostedBy NOT IN (SELECT UserID FROM AuthorizedUsers)
```

How many rows does the query return?

- [o] 0
  > No entry passes. For jlee, mkim, and tnoor the user is on the list, so `NOT IN` is false. For xpark and the entry with no user, the comparison with the NULL in the list is unknown, so `NOT IN` is unknown rather than true.
- 1
  > This is the result the auditor intended, entry 703 by xpark. It ignores the NULL in the list, which makes the test unknown, never true, for any user not on the list.
- 2
  > This adds entry 706, as if a missing PostedBy were not in the list. A NULL PostedBy makes `NOT IN` unknown even against a list with no NULLs, so entry 706 is never returned.
- 6
  > This assumes the NULL makes every comparison true. Comparisons with NULL are unknown, never true, so they remove rows rather than add them.

`PostedBy NOT IN (list)` means PostedBy differs from every value in the list. For entry 703, xpark differs from jlee, mkim, and tnoor, but its comparison with the NULL is unknown, so the whole test is unknown and the row is dropped.

```breakdown
WHERE PostedBy NOT IN | must differ from every value
(
SELECT UserID FROM AuthorizedUsers | a list with a NULL in it
)
```

Entries by listed users fail the test anyway, so the query returns nothing, and a test for unauthorized posting reports no exceptions and looks clean. Adding `WHERE UserID IS NOT NULL` inside the subquery returns entry 703. A left join from JournalEntries to AuthorizedUsers, keeping the rows with no match, returns 703 and 706, and entry 706, posted with no user recorded, deserves follow-up as well.

```drawing
id: FIG-ISC-00226
# One `NULL` in the list spoils every answer
text: A table. jlee?: Yes. mkim?: Yes. tnoor?: Yes. NULL?: Unknown. All of them?: Unknown, so entry 703 is dropped.
table Does xpark differ from | Answer
- jlee? | Yes
- mkim? | Yes
- tnoor? | Yes
- `NULL`? | __=yellow Unknown__
- (total) All of them? | Unknown, so entry 703 is dropped
```

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00255">

Bear Co.'s Customers and Invoices tables hold these rows:

**Customers**

| CustomerID | CustomerName | CreditLimit |
|---:|---|---:|
| 101 | Polar Inc. | 50000 |
| 102 | Grizzly Inc. | 60000 |
| 103 | Panda Industries | 30000 |
| 104 | Kodiak Partners | 20000 |
| 105 | Sun Bear Sporting | NULL |

**Invoices**

| InvoiceID | CustomerID | Amount |
|---:|---:|---:|
| 5001 | 101 | 12000 |
| 5002 | 102 | 45000 |
| 5003 | 101 | 18000 |
| 5004 | 103 | 9500 |
| 5005 | 102 | 30000 |
| 5006 | 104 | 7000 |
| 5007 | 199 | 4000 |
| 5008 | 103 | 6000 |

To find invoices billed to customers that do not exist, an auditor runs this query:

```sql
SELECT InvoiceID
FROM Invoices
WHERE CustomerID NOT IN (SELECT CustomerID FROM Customers)
```

What does the query return?

- No rows
  > The trap that empties a `NOT IN` result needs a NULL in the subquery's list. The subquery returns CustomerID, and no customer row has a NULL ID; Sun Bear Sporting's NULL is in another column.
- [o] One row: invoice 5007
  > The subquery lists customers 101 through 105. Only invoice 5007's customer, 199, is not on the list, and with no NULL in the list the test is true for it.
- One row: customer 105, which has no invoices
  > The query tests each invoice against the list of customers, so it can return only invoices. Finding customers with no invoices takes a query that starts from Customers.
- Seven rows: every invoice except 5007
  > This is the result of `IN`, which keeps invoices whose customer is on the list. `NOT IN` keeps those whose customer is not.

`NOT IN` keeps an invoice when its CustomerID differs from every value the subquery returns. The subquery lists the five customer IDs, and none of them is NULL, as a primary key never is, so the trap that empties a `NOT IN` result does not arise. Only invoice 5007 (customer 199, \$4,000) is returned, the same orphan a left join with an `IS NULL` test would find. The trap arises only when the column the subquery returns can hold a NULL.

```drawing
id: FIG-ISC-00227
# Only one customer billed differs from the whole list
text: A table. 101, Invoices: 5001 and 5003; On the list?: Yes; Returned?: No. 102, Invoices: 5002 and 5005; On the list?: Yes; Returned?: No. 103, Invoices: 5004 and 5008; On the list?: Yes; Returned?: No. 104, Invoices: 5006; On the list?: Yes; Returned?: No. 199, Invoices: 5007; On the list?: No; Returned?: Yes.
table Customer billed | Invoices | On the list? | Returned?
- 101 | 5001 and 5003 | Yes | No
- 102 | 5002 and 5005 | Yes | No
- 103 | 5004 and 5008 | Yes | No
- 104 | 5006 | Yes | No
- 199 | 5007 | __No__ | __Yes__
[phone]
table Billed | Invoices | On the list?
- 101 | 5001, 5003 | Yes
- 102 | 5002, 5005 | Yes
- 103 | 5004, 5008 | Yes
- 104 | 5006 | Yes
- 199 | __5007__ | __No__
```

</MultipleChoice>

#### Subqueries That Return One Value {/* #subqueries-that-return-one-value */}

<Picture name="calculator-tape" />

A subquery can also return a single value, which the outer query uses as if it had been typed into the condition. This is how a query compares each row with a total or an average, which `WHERE` cannot do on its own:

```sql db=bear-sales
SELECT InvoiceID, Amount
FROM Invoices
WHERE Amount > (SELECT AVG(Amount) FROM Invoices)
```

The subquery returns \$16,437.50 (\$131,500 ÷ 8), and the outer query keeps the invoices above it: 5002 (\$45,000), 5003 (\$18,000), and 5005 (\$30,000). The aggregate is allowed here because it sits inside its own `SELECT`, which reads the whole table and finishes before the outer `WHERE` uses the result.

Two rules keep such a query honest. First, the subquery must return exactly one value. One that can return several rows, such as `(SELECT CreditLimit FROM Customers WHERE State = 'IL')`, makes a comparison like `>` fail with an error; `IN` is the operator for a list. Second, the subquery has its own `WHERE` clause, and the outer query's filters do not reach inside it. The benchmark is whatever the subquery says: the average of the open invoices only, `(SELECT AVG(Amount) FROM Invoices WHERE Status = 'Open')`, is \$18,333.33 (\$110,000 ÷ 6), and against that benchmark invoice 5003 no longer qualifies. Read the inner query as carefully as the outer one, because it decides what every row is measured against.

<MultipleChoice id="MCQ-ISC-00256">

Polar Inc.'s Expenses table holds six claims: Sales claims of \$300, \$850, \$650, and \$1,400, and Finance claims of \$1,500 and \$700. An auditor runs:

```sql
SELECT SUM(Amount) AS Total
FROM Expenses
WHERE Department = 'Sales'
  AND Amount > (SELECT AVG(Amount) FROM Expenses)
```

What does the query return?

- [o] \$1,400
  > The subquery averages all six claims, \$5,400 ÷ 6 = \$900, and only one Sales claim, \$1,400, is above it.
- \$2,250
  > This compares the Sales claims with the Sales average, \$800, as if the outer `WHERE` also filtered the subquery. The subquery has no department condition, so it averages every claim.
- \$2,900
  > This totals every claim above the \$900 average, including Finance's \$1,500. The outer `WHERE` keeps only Sales claims.
- An error, because `WHERE` cannot use an aggregate function
  > An aggregate cannot sit directly in `WHERE`, but this one is inside its own `SELECT`, which computes the average before the outer `WHERE` uses it.

The subquery runs on its own and returns the average of every claim in the table: (\$300 + \$850 + \$650 + \$1,400 + \$1,500 + \$700) ÷ 6 = \$5,400 ÷ 6 = \$900. The outer query then keeps the Sales claims above \$900, which is only the \$1,400 claim. Had the auditor wanted claims that are high for their own department, the subquery would need its own `WHERE Department = 'Sales'`, which gives an \$800 benchmark and a total of \$850 + \$1,400 = \$2,250.

```drawing
id: FIG-ISC-00228
# Only one Sales claim is above the average of all six
text: Columns for the six claims, with a line at their average, $900. The Sales claims are $300, $850, $650, and $1,400, and the Finance claims $1,500 and $700. Only the $1,400 claim is both a Sales claim and above the line.
svg h=420 w=1500
<column x="10" y="250" width="170" height="60" class="gray" />
<text x="95" y="360" text-anchor="middle">$300</text>
<text class="ax" x="95" y="406" text-anchor="middle">Sales</text>
<column x="215" y="140" width="170" height="170" class="gray" />
<text x="300" y="360" text-anchor="middle">$850</text>
<text class="ax" x="300" y="406" text-anchor="middle">Sales</text>
<column x="420" y="180" width="170" height="130" class="gray" />
<text x="505" y="360" text-anchor="middle">$650</text>
<text class="ax" x="505" y="406" text-anchor="middle">Sales</text>
<column x="625" y="30" width="170" height="280" class="green" />
<text x="710" y="360" text-anchor="middle" font-weight="500">$1,400</text>
<text class="ax" x="710" y="406" text-anchor="middle">Sales</text>
<column x="830" y="10" width="170" height="300" class="gray" />
<text x="915" y="360" text-anchor="middle">$1,500</text>
<text class="ax" x="915" y="406" text-anchor="middle">Finance</text>
<column x="1035" y="170" width="170" height="140" class="gray" />
<text x="1120" y="360" text-anchor="middle">$700</text>
<text class="ax" x="1120" y="406" text-anchor="middle">Finance</text>
<path d="M0 310H1230" fill="none" stroke="var(--text)" stroke-width="3" />
<path d="M0 130H1230" fill="none" stroke="var(--text)" stroke-width="3" stroke-dasharray="14 12" />
<text x="1250" y="142" font-weight="500">Average: $900</text>
[phone]
svg h=510 w=760
<text class="ax" x="0" y="106">Sales</text>
<text x="270" y="106" text-anchor="end">$300</text>
<bar x="290" y="66" width="94" height="56" class="gray" />
<text class="ax" x="0" y="180">Sales</text>
<text x="270" y="180" text-anchor="end">$850</text>
<bar x="290" y="140" width="266.333" height="56" class="gray" />
<text class="ax" x="0" y="254">Sales</text>
<text x="270" y="254" text-anchor="end">$650</text>
<bar x="290" y="214" width="203.667" height="56" class="gray" />
<text class="ax" x="0" y="328">Sales</text>
<text x="270" y="328" text-anchor="end" font-weight="500">$1,400</text>
<bar x="290" y="288" width="438.667" height="56" class="green" />
<text class="ax" x="0" y="402">Finance</text>
<text x="270" y="402" text-anchor="end">$1,500</text>
<bar x="290" y="362" width="470" height="56" class="gray" />
<text class="ax" x="0" y="476">Finance</text>
<text x="270" y="476" text-anchor="end">$700</text>
<bar x="290" y="436" width="219.333" height="56" class="gray" />
<path d="M572 50V510" fill="none" stroke="var(--text)" stroke-width="3" stroke-dasharray="14 12" />
<text x="572" y="34" text-anchor="middle" font-weight="500">Average: $900</text>
```

</MultipleChoice>

#### EXISTS and NOT EXISTS {/* #exists-and-not-exists */}

`EXISTS` asks a yes-or-no question about each row of the outer query: does the subquery find at least one row? The subquery usually refers to the outer row, so in effect it runs once for each:

```breakdown
WHERE NOT EXISTS | true if it finds no row
(
SELECT 1 FROM Invoices AS i
WHERE i.CustomerID = c.CustomerID | for this customer
)
```

```sql db=bear-sales
-- Customers with no invoices
SELECT c.CustomerName
FROM Customers AS c
WHERE NOT EXISTS (SELECT 1 FROM Invoices AS i WHERE i.CustomerID = c.CustomerID)
```

For Sun Bear Sporting the subquery finds no invoice, so `NOT EXISTS` is true and the customer is returned; for every other customer it finds at least one. What the subquery selects does not matter (`SELECT 1` and `SELECT *` behave the same); only whether it finds a row.

Two properties make `EXISTS` useful in audit queries. It never repeats an outer row: Grizzly Inc. passes the test once whether it has one matching invoice or ten, where a join would return it once per match. And `NOT EXISTS` is the safe replacement for `NOT IN`. Its answer is always true or false, never unknown, so a NULL in the subquery's table can only fail to match and cannot empty the result. Rewritten as `FROM JournalEntries AS j WHERE NOT EXISTS (SELECT 1 FROM AuthorizedUsers AS a WHERE a.UserID = j.PostedBy)`, the test for unauthorized posting described above returns every entry whose user is not on the list, even when the list holds a NULL, and it also returns any entry with no user recorded, since no row of the list can match a NULL.

<MultipleChoice id="MCQ-ISC-00257">

Bear Co.'s Customers and Invoices tables hold these rows:

**Customers**

| CustomerID | CustomerName |
|---:|---|
| 101 | Polar Inc. |
| 102 | Grizzly Inc. |
| 103 | Panda Industries |
| 104 | Kodiak Partners |
| 105 | Sun Bear Sporting |

**Invoices**

| InvoiceID | CustomerID | Status |
|---:|---:|---|
| 5001 | 101 | Paid |
| 5002 | 102 | Open |
| 5003 | 101 | Open |
| 5004 | 103 | Disputed |
| 5005 | 102 | Open |
| 5006 | 104 | Open |
| 5007 | 199 | Open |
| 5008 | 103 | Open |

What number does this query return?

```sql
SELECT COUNT(*) AS Customers
FROM Customers AS c
WHERE EXISTS (SELECT 1 FROM Invoices AS i
              WHERE i.CustomerID = c.CustomerID AND i.Status = 'Open')
```

- 1
  > This counts the customers with no open invoice, which is what `NOT EXISTS` would return: Sun Bear Sporting. `EXISTS` keeps the customers for which the subquery finds a row.
- [o] 4
  > Polar Inc., Grizzly Inc., Panda Industries, and Kodiak Partners each have at least one open invoice, and `EXISTS` counts each customer once.
- 5
  > This is the count an inner join on the same condition would give, five matched open invoices, with Grizzly counted once for each of its two. `EXISTS` returns each customer at most once.
- 6
  > This counts the six open invoices, including orphan 5007. The query counts customers, and customer 199 has no row in Customers.

The outer query reads Customers, and `EXISTS` keeps a customer if the subquery finds at least one open invoice for it.

```breakdown
WHERE EXISTS | true if it finds a row
(
SELECT 1 FROM Invoices AS i

WHERE i.CustomerID = c.CustomerID | for this customer
AND i.Status = 'Open' | and not yet paid
)
```

Polar Inc. (5003), Grizzly Inc. (5002 and 5005), Panda Industries (5008), and Kodiak Partners (5006) qualify; Sun Bear Sporting has no invoices at all. So the count is 4. A join on the same condition would return Grizzly twice, and orphan invoice 5007 cannot be counted because the query starts from Customers.

```drawing
id: FIG-ISC-00229
# `EXISTS` counts a customer once, however many it finds
text: A table. Polar Inc., Open invoices: 5003; Counted: 1. Grizzly Inc., Open invoices: 5002 and 5005; Counted: 1. Panda Industries, Open invoices: 5008; Counted: 1. Kodiak Partners, Open invoices: 5006; Counted: 1. Sun Bear Sporting, Open invoices: None; Counted: 0. Customers, Counted: 4.
table Customer | Open invoices | Counted
- Polar Inc. | 5003 | 1
- Grizzly Inc. | 5002 and 5005 | __1__
- Panda Industries | 5008 | 1
- Kodiak Partners | 5006 | 1
- Sun Bear Sporting | None | 0
- (total) Customers | | 4
```

</MultipleChoice>

### Stacking Results with UNION {/* #stacking-results-with-union */}

<Picture name="two-kinds" />

A join sets tables side by side; **`UNION`** stacks the results of two queries one above the other. It is how an analyst combines current and archived records, or the payments of two divisions that use separate systems, into one population:

```sql db=archived-invoices
SELECT InvoiceID, CustomerID, Amount FROM Invoices
UNION ALL
SELECT InvoiceID, CustomerID, Amount FROM ArchivedInvoices
```

The two queries must return the same number of columns, with compatible data types, and the columns are matched by **position**, not by name: the first column of the second query goes under the first column of the first, whatever either is called. A second query that listed `CustomerID, InvoiceID, Amount` would put customer numbers in the InvoiceID column without any error, because both are whole numbers.

The completeness trap is the difference between the two forms. **`UNION ALL`** keeps every row from both queries. Plain **`UNION`** removes duplicate rows from the combined result, as `DISTINCT` does, comparing every selected column. That is harmless when each row carries a unique identifier, but it drops real transactions when the selected columns do not identify them. Suppose Bear Co.'s two divisions each paid Den Builders \$15,000 in the same month, and an analyst stacks the two payment files selecting only VendorID and Amount: `UNION` returns one row for the two payments, and a total built on it is \$15,000 short. For a population, use `UNION ALL`, and reconcile the combined record count to the sum of the two sources' counts.

```drawing
id: FIG-ISC-00059
# `UNION` turns two payments into one
text: Bear Co.'s two divisions each paid Den Builders $15,000 in the same month. UNION ALL returns both rows. UNION returns one row for $15,000, because it takes the second payment for a duplicate, so the second payment is gone.
svg h=250
<text x="0" y="34" font-weight="500">`UNION ALL`</text><text x="900" y="34" font-weight="500">`UNION`</text><rect x="0" y="64" width="780" height="82" fill="var(--track)" /><text x="30" y="118">Den Builders</text><text x="750" y="118" text-anchor="end">$15,000</text><rect x="0" y="152" width="780" height="82" fill="var(--track)" /><text x="30" y="206">Den Builders</text><text x="750" y="206" text-anchor="end">$15,000</text><rect x="900" y="64" width="780" height="82" fill="var(--tint)" /><text x="930" y="118">Den Builders</text><text x="1650" y="118" text-anchor="end">$15,000</text><text x="900" y="206" fill="var(--green-text)">The second payment is gone</text>
[phone]
svg h=450 w=760
<text x="0" y="34" font-weight="500">`UNION ALL`</text><rect x="0" y="60" width="600" height="74" fill="var(--track)" /><text x="24" y="109">Den Builders</text><text x="576" y="109" text-anchor="end">$15,000</text><rect x="0" y="140" width="600" height="74" fill="var(--track)" /><text x="24" y="189">Den Builders</text><text x="576" y="189" text-anchor="end">$15,000</text><text x="0" y="290" font-weight="500">`UNION`</text><rect x="0" y="316" width="600" height="74" fill="var(--tint)" /><text x="24" y="365">Den Builders</text><text x="576" y="365" text-anchor="end">$15,000</text><text x="0" y="436" fill="var(--green-text)">The second payment is gone</text>
```

<MultipleChoice id="MCQ-ISC-00258">

Kodiak Corp.'s two divisions record vendor payments in separate tables:

**NorthPayments**

| VendorID | Amount |
|---:|---:|
| 302 | 15000 |
| 301 | 8200 |
| 303 | 2400 |
| 301 | 8200 |

**SouthPayments**

| VendorID | Amount |
|---:|---:|
| 302 | 15000 |
| 301 | 3100 |

How many rows does this query return?

```sql
SELECT VendorID, Amount FROM NorthPayments
UNION
SELECT VendorID, Amount FROM SouthPayments
```

- 3
  > This counts the three different vendors, as if `UNION` compared only the first column. It compares every selected column, so vendor 301's two amounts stay separate.
- [o] 4
  > `UNION` removes every repeated row in the combined result: the second 301 for \$8,200 in North and the 302 for \$15,000 in South. Four different rows remain.
- 5
  > This removes the repeat between the two tables but keeps the one within NorthPayments. `UNION` removes duplicates from the whole combined result, including those from the same table.
- 6
  > This is the result of `UNION ALL`, which keeps every row. Plain `UNION` removes the repeated rows.

The six payments form four different rows: 302 for \$15,000, 301 for \$8,200, 303 for \$2,400, and 301 for \$3,100. `UNION` keeps each once, so two real payments, \$8,200 and \$15,000, disappear from the population, and a total built on the result is \$23,200 short. Whether they are duplicate payments or legitimate ones, the auditor needs to see them; `UNION ALL` returns all six rows, and selecting a payment ID with each row would keep them apart.

```drawing
id: FIG-ISC-00230
# `UNION` keeps one of each, so two payments vanish
text: A table. Vendor 302, $15,000, Made: 2; Kept: 1. Vendor 301, $8,200, Made: 2; Kept: 1. Vendor 303, $2,400, Made: 1; Kept: 1. Vendor 301, $3,100, Made: 1; Kept: 1. Rows, Made: 6; Kept: 4.
table Payment | Made | Kept
- Vendor 302, $15,000 | 2 | __1__
- Vendor 301, $8,200 | 2 | __1__
- Vendor 303, $2,400 | 1 | 1
- Vendor 301, $3,100 | 1 | 1
- (total) Rows | 6 | 4
```

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00259">

Bear Co.'s analyst combines current and archived invoices. InvoiceID and Amount are both numeric columns.

```sql
SELECT InvoiceID, Amount FROM Invoices
UNION ALL
SELECT Amount, InvoiceID FROM ArchivedInvoices
```

What does the query return?

- [o] Archived amounts under InvoiceID and archived IDs under Amount
  > Columns are matched by position, and both are numeric, so the database stacks the rows without complaint and the archived values land in the wrong columns.
- The rows of both tables, with each column matched by its name
  > `UNION ALL` does not read column names. It lines up columns by position, so the archive's first column, Amount, goes under InvoiceID.
- An error, because the second query lists its columns in another order
  > The database checks only that both queries return the same number of columns with compatible types. Both conditions are met, so the query runs.
- Only the current invoices, because the archived columns do not match
  > `UNION ALL` never drops one query's rows for a mismatch. It either runs and stacks everything or fails with an error.

`UNION` and `UNION ALL` match columns by position: the first column of each query forms the first column of the result, which takes its name from the first query. Here the archive's amounts appear as invoice IDs and its invoice IDs as amounts, with no error, because both columns are numbers. A total of the Amount column would add archived invoice numbers to current amounts. A reviewer should read the column lists of every query in a union side by side, and reconciling the Amount total to the two sources would expose the mix-up.

```drawing
id: FIG-ISC-00231
# A union matches columns by place, not by name
text: A table. InvoiceID, From Invoices: InvoiceID; From ArchivedInvoices: Amount. Amount, From Invoices: Amount; From ArchivedInvoices: InvoiceID.
table Column in the result | From `Invoices` | From `ArchivedInvoices`
- `InvoiceID` | `InvoiceID` | __`Amount`__
- `Amount` | `Amount` | __`InvoiceID`__
[phone]
table Result | Current | Archived
- `InvoiceID` | `InvoiceID` | __`Amount`__
- `Amount` | `Amount` | __`InvoiceID`__
```

</MultipleChoice>

---

## String Functions {/* #string-functions */}

<Picture name="typing" />

Text fields are where data from different people and systems disagrees: extra spaces, inconsistent capitals, dashes in some ID numbers and not others. **String functions** clean or take apart text so that values that mean the same thing compare as equal.

| Function | Purpose | Example | Result |
|---|---|---|---|
| `UPPER()`, `LOWER()` | Change text to capitals or small letters | `UPPER('Panda Industries')` | PANDA INDUSTRIES |
| `TRIM()` | Remove spaces at the start and end (`LTRIM` and `RTRIM` remove one side) | `TRIM(' 12 Oak St ')` | 12 Oak St |
| `LENGTH()` | Count characters (`LEN()` in some databases) | `LENGTH('Panda Industries')` | 16 |
| `SUBSTRING()` | Take part of a string: start position, then number of characters | `SUBSTRING('Panda Industries', 1, 5)` | Panda |
| `LEFT()`, `RIGHT()` | Take characters from one end | `LEFT('40100', 1)` | 4 |
| `CONCAT()` | Join strings together | `CONCAT('CA', '-', 103)` | CA-103 |
| `REPLACE()` | Replace every occurrence of some text | `REPLACE('12-3456789', '-', '')` | 123456789 |

What goes between the parentheses is always in the same order:

```breakdown
SUBSTRING(
'Panda Industries' | the text to take from
,
1 | the character to start at
,
5 | how many to take
)

REPLACE(
'12-3456789' | the text to change
,
'-' | what to look for
,
'' | what to put in its place
)
```

String functions most often appear in a join condition or a `WHERE` clause, where they decide whether a match is found. Consider a common fraud test: matching Bear Co.'s vendor addresses to its employee addresses, which can reveal an employee billing the company through a fictitious vendor.

**Vendors**

| VendorID | VendorName | Address | TaxID |
|---:|---|---|---|
| 301 | Honey Supply LLC | 400 Main St | 12-3456789 |
| 302 | Den Builders | `12 Oak St ` | 98-7654321 |
| 303 | Salmon Logistics | 77 River Rd | 4455 |
| 304 | Cub Consulting | 9 Pine Ave | NULL |

**Employees**

| EmployeeID | EmployeeName | Address |
|---:|---|---|
| 11 | Morgan Lee | 12 OAK ST |
| 12 | Avery Kim | 85 Elm St |
| 13 | Riley Diaz | 9 pine ave |

<Picture name="mailbox" />

Joining on `v.Address = e.Address` finds **no matches**, and the test appears to pass. The addresses differ only in capitals and a trailing space (Den Builders' address was keyed with a space at the end), so cleaning both sides first changes the answer:

```sql db=bear-purchases
SELECT v.VendorName, e.EmployeeName
FROM Vendors AS v
INNER JOIN Employees AS e
  ON UPPER(TRIM(v.Address)) = UPPER(TRIM(e.Address))
```

| VendorName | EmployeeName |
|---|---|
| Den Builders | Morgan Lee |
| Cub Consulting | Riley Diaz |

Both matches need follow-up. Even the cleaned query would miss "12 Oak Street" written out in full, which is why real tests also standardize abbreviations or use fuzzy matching. The lesson for the exam: an exact text comparison on data entered by people is a completeness risk.

```drawing
id: FIG-ISC-00060
# Cleaned the same way, both addresses match
text: Two vendor addresses against two employee addresses. As typed, 12 Oak St and a space is not equal to 12 OAK ST, and 9 Pine Ave is not equal to 9 pine ave, so there are no matches. After UPPER(TRIM()) on both sides, both are 12 OAK ST and both are 9 PINE AVE, so there are two matches.
svg h=320
<text x="0" y="34" class="ax">Vendor</text><text x="560" y="34" class="ax">Employee</text><text x="1160" y="34" class="ax">Both, after `UPPER(TRIM())`</text><rect x="0" y="60" width="470" height="84" fill="var(--track)" /><text x="26" y="117">12 Oak St</text><text x="515" y="118" text-anchor="middle" class="ax">≠</text><rect x="560" y="60" width="470" height="84" fill="var(--track)" /><text x="586" y="117">12 OAK ST</text><rect x="1160" y="60" width="520" height="84" fill="var(--tint)" /><text x="1186" y="117">12 OAK ST</text><rect x="0" y="152" width="470" height="84" fill="var(--track)" /><text x="26" y="209">9 Pine Ave</text><text x="515" y="210" text-anchor="middle" class="ax">≠</text><rect x="560" y="152" width="470" height="84" fill="var(--track)" /><text x="586" y="209">9 pine ave</text><rect x="1160" y="152" width="520" height="84" fill="var(--tint)" /><text x="1186" y="209">9 PINE AVE</text><text x="444" y="117" text-anchor="end" class="ax">and a space</text><text x="0" y="300">No matches</text><text x="1160" y="300" fill="var(--green-text)">Two matches</text>
[phone]
svg h=610 w=760
<text x="0" y="34" class="ax">Vendor</text><text x="500" y="34" class="ax">Employee</text><rect x="0" y="56" width="446" height="74" fill="var(--track)" /><text x="26" y="108">12 Oak St</text><text x="473" y="108" text-anchor="middle" class="ax">≠</text><rect x="500" y="56" width="260" height="74" fill="var(--track)" /><text x="526" y="108">12 OAK ST</text><rect x="0" y="138" width="446" height="74" fill="var(--track)" /><text x="26" y="190">9 Pine Ave</text><text x="473" y="190" text-anchor="middle" class="ax">≠</text><rect x="500" y="138" width="260" height="74" fill="var(--track)" /><text x="526" y="190">9 pine ave</text><text x="424" y="108" text-anchor="end" class="ax">and a space</text><text x="0" y="268">No matches</text><text x="0" y="360" class="ax">Both, after `UPPER(TRIM())`</text><rect x="0" y="382" width="446" height="74" fill="var(--tint)" /><text x="26" y="434">12 OAK ST</text><rect x="0" y="464" width="446" height="74" fill="var(--tint)" /><text x="26" y="516">9 PINE AVE</text><text x="0" y="594" fill="var(--green-text)">Two matches</text>
```

String functions also test data quality directly. A U.S. taxpayer identification number has nine digits, so this query finds vendors whose number is malformed or missing:

```sql db=bear-purchases
SELECT VendorName, TaxID
FROM Vendors
WHERE LENGTH(REPLACE(TaxID, '-', '')) <> 9
   OR TaxID IS NULL
```

It returns Salmon Logistics (4455) and Cub Consulting (NULL). Without the `OR TaxID IS NULL` line, Cub Consulting would slip through: the length of a NULL is NULL, and NULL is not known to differ from 9.

<MultipleChoice id="MCQ-ISC-00260">

Bear Co.'s Payments table holds these payments to vendor 305. The invoice number on payment 9203 was keyed with a space at the end.

| PaymentID | VendorID | InvoiceNumber | Amount |
|---:|---:|---|---:|
| 9201 | 305 | K-200 | 2500 |
| 9202 | 305 | k-200 | 2500 |
| 9203 | 305 | `K-200 ` | 2500 |
| 9204 | 305 | K200 | 2500 |
| 9205 | 305 | K-201 | 1800 |

To count the different invoices paid, an auditor runs:

```sql
SELECT COUNT(DISTINCT UPPER(TRIM(InvoiceNumber))) AS InvoicesPaid
FROM Payments
WHERE VendorID = 305
```

What number does the query return?

- 2
  > This assumes the functions also remove the dash, so that K200 matches K-200. `UPPER` and `TRIM` change only capitals and outer spaces; removing the dash would take `REPLACE`.
- [o] 3
  > After cleaning, the five numbers read K-200, K-200, K-200, K200, and K-201, which are three different values.
- 4
  > This leaves the trailing space on payment 9203, as if `TRIM` removed only leading spaces. `TRIM` removes spaces at both ends, so that number matches K-200.
- 5
  > This is the count with no cleaning at all, where the small letter and the trailing space make each K-200 variant look different. `UPPER` and `TRIM` remove those differences.

`UPPER` turns k-200 into K-200, and `TRIM` removes the trailing space from payment 9203's number, so three payments now read K-200. K200, keyed without the dash, still differs, and K-201 is a different invoice: three distinct values.

```breakdown
COUNT(DISTINCT | counts each value once
UPPER( | in capitals
TRIM( | with no spaces at its ends
InvoiceNumber
)))
```

The result should prompt follow-up rather than comfort. Four payments of \$2,500 under variants of one invoice number look like one invoice paid four times, and grouping on `REPLACE(UPPER(TRIM(InvoiceNumber)), '-', '')` would show all four together.

```drawing
id: FIG-ISC-00232
# Five numbers as keyed, three once they are cleaned
text: A table. 9201, As keyed: K-200; After UPPER and TRIM: K-200. 9202, As keyed: k-200; After UPPER and TRIM: K-200. 9203, As keyed: K-200 and a space; After UPPER and TRIM: K-200. 9204, As keyed: K200; After UPPER and TRIM: K200. 9205, As keyed: K-201; After UPPER and TRIM: K-201.
table Payment | As keyed | After `UPPER` and `TRIM`
- 9201 | K-200 | __K-200__
- 9202 | k-200 | K-200
- 9203 | K-200 and a space | K-200
- 9204 | K200 | __K200__
- 9205 | K-201 | __K-201__
[phone]
table Payment | As keyed | Cleaned
- 9201 | K-200 | __K-200__
- 9202 | k-200 | K-200
- 9203 | K-200, space | K-200
- 9204 | K200 | __K200__
- 9205 | K-201 | __K-201__
```

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00261">

Kodiak Corp.'s auditor tests its vendor master file for malformed taxpayer identification numbers, which should have nine digits, with or without a dash after the second digit. Fjord Tools' number was keyed with a space in place of the dash.

| VendorID | VendorName | TaxID |
|---:|---|---|
| 401 | Arctic Paper | 36-1234567 |
| 402 | Glacier Freight | 361234568 |
| 403 | Tundra Supply | 36-555001 |
| 404 | Fjord Tools | 36 7654321 |
| 405 | Cub Consulting | NULL |

```sql
SELECT VendorName
FROM Vendors
WHERE LENGTH(REPLACE(TaxID, '-', '')) <> 9
```

Which vendors does the query return?

- Tundra Supply only
  > This assumes `REPLACE` also removed the space in Fjord Tools' number. It replaces only the text named, the dash, so that number is still 10 characters long.
- [o] Tundra Supply and Fjord Tools
  > With the dashes removed, Tundra Supply's number has 8 characters and Fjord Tools' has 10, counting the space. Cub Consulting's NULL gives a NULL length, which is not known to differ from 9.
- Arctic Paper and Fjord Tools
  > This measures the numbers without removing the dash: Arctic Paper's 10 characters fail, and Tundra Supply's 9, a dash and 8 digits, pass. `REPLACE` removes the dash first.
- Tundra Supply, Fjord Tools, and Cub Consulting
  > This counts the missing TIN as malformed. The length of NULL is NULL, and a comparison with NULL is never true, so Cub Consulting is not returned.

`REPLACE(TaxID, '-', '')` removes the dashes, and `LENGTH` counts what is left: 9 for Arctic Paper and Glacier Freight, 8 for Tundra Supply (a digit is missing), and 10 for Fjord Tools (the space counts as a character). Cub Consulting's NULL makes the whole condition unknown, so the vendor with no TIN at all is not reported. A complete test adds `OR TaxID IS NULL`, and a stricter one would also remove spaces or check that every remaining character is a digit.

```drawing
id: FIG-ISC-00233
# A space counts as a character, and `NULL` has no length
text: A table. Arctic Paper, Dashes removed: 361234567; Length: 9; Returned?: No. Glacier Freight, Dashes removed: 361234568; Length: 9; Returned?: No. Tundra Supply, Dashes removed: 36555001; Length: 8; Returned?: Yes. Fjord Tools, Dashes removed: 36 7654321; Length: 10; Returned?: Yes. Cub Consulting, Dashes removed: NULL; Length: NULL; Returned?: No.
table Vendor | Dashes removed | Length | Returned?
- Arctic Paper | 361234567 | 9 | No
- Glacier Freight | 361234568 | 9 | No
- __Tundra Supply__ | 36555001 | 8 | Yes
- __Fjord Tools__ | 36 7654321 | 10 | Yes
- Cub Consulting | `NULL` | `NULL` | No
[phone]
table Vendor | Length | Returned?
- Arctic Paper | 9 | No
- Glacier Freight | 9 | No
- __Tundra Supply__ | 8 | Yes
- __Fjord Tools__ | 10 | Yes
- Cub Consulting | `NULL` | No
```

</MultipleChoice>

### Searching Descriptions for Keywords {/* #searching-descriptions-for-keywords */}

<Picture name="audit" />

Journal entry testing often includes a keyword search: entries whose descriptions contain words such as "reverse", "adjust", "correct", or "plug", which can point to top-side adjustments or management override. In SQL that is a `LIKE` pattern with `%` on both sides, so the word can appear anywhere in the text, applied to the description after `UPPER` (or `LOWER`), so that capitals do not matter:

```sql db=entry-descriptions
SELECT EntryID, Description, Amount
FROM JournalEntries
WHERE UPPER(Description) LIKE '%REVERS%'
```

Searching for the stem REVERS rather than a whole word catches "Reversal", "reversing", and "REVERSED" alike. Each part of the pattern trades completeness against noise. Leaving off the leading `%` (`'REVERS%'`) finds only descriptions that **begin** with the word, so "Accrual reversal" is missed. Leaving out `UPPER` makes the search depend on how each person typed the word, wherever the database compares text with case sensitivity, and changing the text to one case while writing the pattern in the other matches nothing at all. A stem that is too short, such as `'%ADJ%'`, also sweeps in unrelated words. And no keyword search finds an entry whose description is blank, NULL, or uninformative, so keyword tests supplement, rather than replace, tests based on amounts, accounts, users, and timing.

<MultipleChoice id="MCQ-ISC-00262">

Kodiak Corp.'s database compares text with case sensitivity. Its JournalEntries table includes these descriptions:

| EntryID | Description |
|---:|---|
| 901 | Reversal of accrued bonus |
| 902 | Accrual reversal, rent |
| 903 | REVERSING ENTRY |
| 904 | Reverse sale to Polar Inc. |
| 905 | Revenue adjustment |
| 906 | NULL |

Which `WHERE` clause returns entries 901 through 904 and no others?

- `WHERE Description LIKE '%revers%'`
  > Without a change of case, the pattern matches only the small letters in entry 902. The capital R in 901 and 904 and the capitals in 903 do not match.
- `WHERE UPPER(Description) LIKE 'REVERS%'`
  > With no `%` in front, the pattern matches only descriptions that begin with the stem, so it misses entry 902, "Accrual reversal, rent".
- `WHERE LOWER(Description) LIKE '%REVERS%'`
  > `LOWER` turns every description into small letters, and a pattern in capitals then matches nothing. The case of the text and of the pattern must agree.
- [o] `WHERE UPPER(Description) LIKE '%REVERS%'`
  > `UPPER` removes the differences in capitals, and `%` on both sides finds the stem anywhere in the text, so entries 901 through 904 match.

`UPPER(Description)` turns each description into capitals, and `'%REVERS%'` matches any text that contains REVERS anywhere, with any characters, or none, before and after it.

```breakdown
UPPER(Description) | the description in capitals
LIKE
'% | anything, or nothing
REVERS | the stem
%' | anything, or nothing
```

Entries 901 through 904 all contain the stem. Entry 905's REVENUE shares only its first four letters, REVE, and entry 906's NULL description makes the test unknown, so neither is returned. An entry like 906 deserves its own test, because a journal entry with no description is itself worth a look.

</MultipleChoice>

---

## Commands That Change Data or Structure {/* #commands-that-change-data-or-structure */}

`SELECT` only reads. The other SQL commands change data, change the database's structure, or change who may do either, which makes them a controls topic as much as a syntax topic.

| Category | Commands | What they do | Control concern |
|---|---|---|---|
| **Data query** | `SELECT` | Reads data | Confidentiality: who can read what |
| **Data manipulation (DML)** | `INSERT`, `UPDATE`, `DELETE` | Add, change, or remove rows | Direct changes to production data bypass the application's edit checks and approvals, so they should be restricted, approved, and logged |
| **Data definition (DDL)** | `CREATE`, `ALTER`, `DROP` | Create, change, or remove tables, columns, and constraints | Structural changes belong in [change management](../information-systems/change-management.md) |
| **Data control (DCL)** | `GRANT`, `REVOKE` | Give or remove access rights | Logical access and segregation of duties |

`UPDATE` and `DELETE` act on every row their `WHERE` clause selects, so the `WHERE` clause is the whole control:

```breakdown
UPDATE
Customers | the table to change
SET
CreditLimit = 75000 | the new value
WHERE
CustomerID = 102 | which rows to change
```

```sql db=bear-sales
UPDATE Customers SET CreditLimit = 75000 WHERE CustomerID = 102;  -- changes Grizzly Inc. only
UPDATE Customers SET CreditLimit = 75000;                         -- changes every customer
```

<Picture name="zero-trust-keycard" />

The second statement differs only by a missing clause, and it raises every customer's credit limit. That is one reason only database administrators, working under change control, should be able to run data changes directly in production, and why the database log should record who did.

`CREATE TABLE` is where the integrity rules described in [Relational Databases](./relational-databases.md#data-integrity-rules) are switched on. Had Bear Co. defined its Invoices table like this, invoice 5007 could never have been saved:

```sql db=customers-only
CREATE TABLE Invoices (
  InvoiceID   INTEGER PRIMARY KEY,                                   -- entity integrity
  CustomerID  INTEGER NOT NULL REFERENCES Customers (CustomerID),   -- referential integrity
  InvoiceDate DATE NOT NULL,
  Amount      DECIMAL(12, 2) CHECK (Amount > 0),                     -- domain integrity
  Status      VARCHAR(10) CHECK (Status IN ('Open', 'Paid', 'Disputed'))
);
```

`PRIMARY KEY` enforces entity integrity (unique, non-null IDs), `REFERENCES` enforces referential integrity (every CustomerID must exist in Customers), and `NOT NULL` and `CHECK` enforce domain integrity. When you examine a database's structure, these constraints are the evidence that the rules are applied rather than merely intended.

Access is granted and removed the same way: `GRANT SELECT ON Invoices TO audit_team` lets the audit team read invoices without changing them, and `REVOKE UPDATE ON Customers FROM sales_clerk` removes a clerk's ability to change customer records. Finally, an application that builds SQL statements by pasting in whatever a user types is open to **SQL injection**, an attack covered in [Threats and Attacks](../security/threats-and-attacks.md#cyber-attack-techniques).

<MultipleChoice id="MCQ-ISC-00263">

Bear Co.'s database administrator runs this statement:

```sql
REVOKE UPDATE ON Customers FROM sales_clerk;
```

Which category of SQL command is this, and which control does it support, respectively?

- Data definition; change management over the database structure
  > Data definition commands (`CREATE`, `ALTER`, and `DROP`) change tables, columns, and constraints. `REVOKE` changes who may act on a table, not the table itself.
- Data manipulation; approval of direct changes to production data
  > Data manipulation commands (`INSERT`, `UPDATE`, and `DELETE`) change rows. This statement names `UPDATE` only as the right being removed, and it changes no data.
- Data query; confidentiality of the data users can read
  > `SELECT` is the data query command. This statement removes a right to change data, not a right to read it.
- [o] Data control; logical access and segregation of duties
  > `GRANT` and `REVOKE` are data control commands. Removing the sales clerk's right to change customer records limits the clerk's access to what the job needs.

SQL commands fall into four groups: data query (`SELECT`), data manipulation (`INSERT`, `UPDATE`, `DELETE`), data definition (`CREATE`, `ALTER`, `DROP`), and data control (`GRANT`, `REVOKE`). This statement takes away the sales clerk's right to update the Customers table, so it is data control, a logical access control. It also supports segregation of duties: a clerk who records sales should not be able to change customer records such as credit limits, which another function approves.

```drawing
id: FIG-ISC-00234
# Four kinds of command, and one is about who may do what
text: SQL commands: Query: SELECT; Manipulation: INSERT, UPDATE, DELETE; Definition: CREATE, ALTER, DROP; Control: GRANT, REVOKE.
tree
- SQL commands
  - Query ;; `SELECT`
  - Manipulation ;; `INSERT`, `UPDATE`, `DELETE`
  - Definition ;; `CREATE`, `ALTER`, `DROP`
  - __Control__ ;; `GRANT`, `REVOKE`
[phone]
table Kind | Commands
- Query | `SELECT`
- Manipulation | `INSERT`, `UPDATE`, `DELETE`
- Definition | `CREATE`, `ALTER`, `DROP`
- __Control__ | `GRANT`, `REVOKE`
```

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00264">

Bear Co.'s Customers table holds these rows:

| CustomerID | CustomerName | CreditLimit |
|---:|---|---:|
| 101 | Polar Inc. | 50000 |
| 102 | Grizzly Inc. | 60000 |
| 103 | Panda Industries | 30000 |
| 104 | Kodiak Partners | 20000 |
| 105 | Sun Bear Sporting | NULL |

The database administrator meant to raise Grizzly Inc.'s credit limit and ran this statement, leaving out the `WHERE` clause:

```sql
UPDATE Customers SET CreditLimit = 75000;
```

What does `SELECT SUM(CreditLimit) FROM Customers` return afterward?

- \$160,000
  > This assumes the database refuses an `UPDATE` with no `WHERE` clause and leaves the limits as they were. The statement runs, on every row.
- \$175,000
  > This is the result of the intended statement, which changes only Grizzly Inc.: \$160,000 - \$60,000 + \$75,000.
- \$300,000
  > This changes only the four customers that had a limit, as if the NULL row were skipped. `SET` replaces whatever is there, so Sun Bear Sporting's NULL becomes \$75,000 too.
- [o] \$375,000
  > With no `WHERE` clause, the statement changes all five customers, including Sun Bear Sporting, whose limit was NULL: 5 × \$75,000.

`UPDATE` changes every row its `WHERE` clause selects, and with no `WHERE` clause that is every row in the table.

```breakdown
UPDATE
Customers | the table to change
SET
CreditLimit = 75000 | the new value
WHERE CustomerID = 102 | the part left out
```

All five customers now have a \$75,000 limit, including Sun Bear Sporting, which now looks approved for credit though no one approved it. No constraint stops the statement, because \$75,000 is a valid limit. The controls lie outside the statement: limiting who can run data changes directly in production, requiring an approved request for each, and logging and reviewing what was run.

```drawing
id: FIG-ISC-00235
# One missing line changes five customers instead of one
text: A table. Polar Inc., As meant: $50,000; As run: $75,000. Grizzly Inc., As meant: 75,000; As run: 75,000. Panda Industries, As meant: 30,000; As run: 75,000. Kodiak Partners, As meant: 20,000; As run: 75,000. Sun Bear Sporting, As meant: None; As run: 75,000. Total, As meant: $175,000; As run: $375,000.
table Credit limit | As meant | As run
- Polar Inc. | $50,000 | $75,000
- Grizzly Inc. | __75,000__ | 75,000
- Panda Industries | 30,000 | 75,000
- Kodiak Partners | 20,000 | 75,000
- Sun Bear Sporting | None | 75,000
- (total) Total | $175,000 | __$375,000__
```

</MultipleChoice>

### Transactions: COMMIT and ROLLBACK {/* #transactions-commit-and-rollback */}

<Picture name="coin-move" />

Many business events change more than one row. Moving \$5,000 from one account to another takes two `UPDATE` statements, and if the system fails after the first, the books no longer balance. A **transaction** groups statements so that they succeed or fail as a unit: either every change is made or none is, a property called **atomicity**.

```sql db=accounts
BEGIN TRANSACTION;
UPDATE Accounts SET Balance = Balance - 5000 WHERE AccountID = 'A';
UPDATE Accounts SET Balance = Balance + 5000 WHERE AccountID = 'B';
COMMIT;
```

Until `COMMIT`, the changes are provisional, and other users normally do not see them. **`COMMIT`** makes them permanent. **`ROLLBACK`** undoes every change since the transaction began, and the database rolls back on its own any transaction left uncommitted when a session or the system fails. (Some databases write `START TRANSACTION` or `BEGIN` instead of `BEGIN TRANSACTION`.)

Two control points follow. A rollback is the easiest recovery from a mistaken statement, such as an `UPDATE` with no `WHERE` clause, but only before `COMMIT`. Once a change is committed, it can be undone only by another change, or by restoring from a backup and replaying the database log. And many query tools run in **autocommit** mode by default, committing each statement the moment it runs, so an administrator who expects to roll back may find nothing left to roll back. Running direct data changes inside an explicit transaction, and checking how many rows each statement changed before committing, is a simple safeguard.

<MultipleChoice id="MCQ-ISC-00265">

Bear Co.'s Customers table holds these rows:

| CustomerID | CustomerName | CreditLimit |
|---:|---|---:|
| 101 | Polar Inc. | 50000 |
| 102 | Grizzly Inc. | 60000 |
| 103 | Panda Industries | 30000 |
| 104 | Kodiak Partners | 20000 |
| 105 | Sun Bear Sporting | NULL |

The database administrator runs these statements:

```sql
BEGIN TRANSACTION;
UPDATE Customers SET CreditLimit = 75000 WHERE CustomerID = 102;
COMMIT;
BEGIN TRANSACTION;
UPDATE Customers SET CreditLimit = 40000 WHERE CustomerID = 104;
UPDATE Customers SET CreditLimit = 25000 WHERE CustomerID = 105;
ROLLBACK;
```

What does `SELECT SUM(CreditLimit) FROM Customers` return afterward?

- \$160,000
  > This assumes `ROLLBACK` also undoes Grizzly's change. That change was committed in an earlier transaction, and a rollback reaches back only to the start of its own transaction.
- [o] \$175,000
  > Grizzly's committed increase, from \$60,000 to \$75,000, stands. The rollback undoes both changes in the second transaction, so Kodiak Partners stays at \$20,000 and Sun Bear Sporting at NULL.
- \$195,000
  > This keeps Kodiak Partners' increase, as if `ROLLBACK` undid only the last statement. It undoes every change since the transaction began.
- \$220,000
  > This keeps all three changes, as if each `UPDATE` were saved when it ran. Inside an explicit transaction, nothing is permanent until `COMMIT`.

The first transaction commits Grizzly Inc.'s new \$75,000 limit, raising the total from \$160,000 to \$175,000. The second transaction changes Kodiak Partners to \$40,000 and Sun Bear Sporting to \$25,000, but `ROLLBACK` undoes both, so `SUM` adds \$50,000 + \$75,000 + \$30,000 + \$20,000 and skips Sun Bear's NULL: \$175,000. Had both transactions been committed, the total would be \$220,000.

```drawing
id: FIG-ISC-00236
# `COMMIT` keeps the first change, `ROLLBACK` undoes the rest
text: A timeline. BEGIN. COMMIT: Total: $175,000. BEGIN. ROLLBACK: Still $175,000. A period: Grizzly to $75,000. A period: Kodiak and Sun Bear: undone.
timeline 0..10
- 0 w=300 `BEGIN`
- 4 w=300 `COMMIT` ;; Total: __$175,000__
- 5.5 w=240 `BEGIN`
- 10 w=300 `ROLLBACK` ;; Still $175,000
- span green 0..4 Grizzly to $75,000
- span gray 5.5..10 Kodiak and Sun Bear: undone
```

</MultipleChoice>

---

## Examining a Query for Relevance and Completeness {/* #examining-a-query-for-relevance-and-completeness */}

<Picture name="checklist" />

A data set is **relevant** if it is the population the procedure needs: the right table, the right columns, the right period, and the right kind of transaction. It is **complete** if nothing that belongs in that population was left out. Work through a query in processing order:

1. **Start from the objective.** Write down the population in words before reading the SQL, for example "every 2026 sales invoice, of any status."
2. **Check the source.** Is the `FROM` table the authoritative source for that population, as the data dictionary describes it, or a copy, an extract, or an archive?
3. **Check each join.** Could an inner join drop rows that have no match? Is the table that must be complete on the left side of a left join?
4. **Check each `WHERE` condition.** Does it match the objective exactly? Look for `AND` and `OR` without parentheses, `BETWEEN` on a date that may carry a time, `LIKE` patterns that rely on a coding convention, comparisons that skip NULLs, and sign conventions for debits and credits.
5. **Check the summaries.** Is each aggregate the right one, at the right `GROUP BY` level, with `HAVING` used for totals and `WHERE` for rows?
6. **Reconcile the output.** Compare the record count and control total (such as the sum of Amount) to an independent source: the general ledger, a system report, or a count from the source table. This is the step that catches what the reading missed.

The three examples below apply the checklist.

<MultipleChoice id="MCQ-ISC-00266">

Bear Co.'s Invoices table holds these rows:

| InvoiceID | InvoiceDate | Amount | Status |
|---:|---|---:|---|
| 5001 | November 3, Year 1 | 12000 | Paid |
| 5002 | November 15, Year 1 | 45000 | Open |
| 5003 | December 2, Year 1 | 18000 | Open |
| 5004 | December 10, Year 1 | 9500 | Disputed |
| 5005 | December 18, Year 1 | 30000 | Open |
| 5006 | December 31, Year 1 | 7000 | Open |
| 5007 | December 20, Year 1 | 4000 | Open |
| 5008 | January 4, Year 2 | 6000 | Open |

An auditor needs every invoice that is dated in December and has not been paid. The auditor runs:

```sql
SELECT InvoiceID, InvoiceDate, Amount
FROM Invoices
WHERE Status <> 'Paid'
```

Is the resulting data set relevant and complete, respectively?

- Relevant; complete
  > Every unpaid December invoice is there, but the result also holds invoices from November and January, so it is not the population the procedure needs.
- Relevant; incomplete
  > Nothing that belongs is missing: the five unpaid December invoices, including disputed invoice 5004, are all returned. The problem is what was added, not what was left out.
- [o] Not relevant; complete
  > With no date condition, the result includes invoices 5002 (November) and 5008 (January), which fall outside the period. All five unpaid December invoices are there.
- Not relevant; incomplete
  > `Status <> 'Paid'` keeps disputed invoices as well as open ones, and no status in the table is NULL, so no unpaid December invoice is lost.

Start from the objective: unpaid invoices dated in December, which are 5003, 5004, 5005, 5006, and 5007. The query returns all five, so the data set is complete, but it also returns 5002 and 5008, which fall outside the period, so it is not relevant to the procedure as it stands. Extra rows are not harmless: totals and samples drawn from the result would include invoices that do not belong. Adding a December date range, written in the half-open form that captures the whole last day, makes the data set both relevant and complete.

```drawing
id: FIG-ISC-00237
# All five are there, and so are two that do not belong
text: A timeline. November 15: 5002 is returned too. December 1. December 31. January 4: 5008 is returned too. A period: The five invoices needed.
timeline 0..12
- 0 w=340 November 15 ;; __5002 is returned too__
- 3 w=300 December 1
- 9 w=300 December 31
- 12 w=340 January 4 ;; __5008 is returned too__
- span green 3..9 The five invoices needed
```

</MultipleChoice>

### Example: Revenue Journal Entries {/* #example-revenue-journal-entries */}

An auditor at **Bear Co.** needs every 2026 journal entry line posted to revenue accounts. The proposed query is:

```sql db=entry-lines
SELECT JournalID, PostDate, AccountCode, Amount
FROM JournalEntries
WHERE AccountCode LIKE '4%'
  AND PostDate BETWEEN '2026-01-01' AND '2026-12-31'
  AND Amount > 0
```

<Picture name="ledger" />

Bear Co.'s system stores debits as positive amounts and credits as negative amounts. Revenue is recorded with credits, so `Amount > 0` keeps only the **debits** to revenue (returns, reversals, and corrections) and drops the entries that record revenue itself. The data set is badly incomplete, and that condition should be removed. Two more checks are worth making. `LIKE '4%'` is relevant only if every revenue account, and nothing but revenue accounts, begins with 4, which the chart of accounts will confirm. And if PostDate stores a time, `BETWEEN ... '2026-12-31'` misses the postings made on December 31 after midnight, which are the ones a cutoff test most needs; `PostDate < '2027-01-01'` avoids the problem. Finally, the total of the corrected result should agree with the activity in the revenue accounts in the general ledger.

```drawing
id: FIG-ISC-00061
# The condition keeps the wrong side of zero
text: The amounts in Bear Co.'s revenue accounts, on both sides of 0. Credits, the revenue itself, are negative, so the query drops them. Debits, such as returns, are positive, and they are all that the condition Amount > 0 keeps.
svg h=240
<rect x="0" y="60" width="832" height="110" fill="var(--track)" /><rect x="848" y="60" width="832" height="110" fill="var(--tint)" /><text x="416" y="128" text-anchor="middle">Credits, the revenue itself</text><text x="1264" y="128" text-anchor="middle">Debits, such as returns</text><text x="0" y="34" class="ax">Negative</text><text x="840" y="34" text-anchor="middle" class="ax">0</text><text x="1680" y="34" text-anchor="end" class="ax">Positive</text><text x="0" y="226">Dropped</text><text x="1680" y="226" text-anchor="end" fill="var(--green-text)">Kept by `Amount > 0`</text>
[phone]
svg h=264 w=760
<rect x="0" y="56" width="374" height="140" fill="var(--track)" /><rect x="386" y="56" width="374" height="140" fill="var(--tint)" /><text x="187" y="114" text-anchor="middle"><tspan x="187">Credits, the</tspan><tspan x="187" dy="46">revenue itself</tspan></text><text x="573" y="114" text-anchor="middle"><tspan x="573">Debits, such</tspan><tspan x="573" dy="46">as returns</tspan></text><text x="0" y="34" class="ax">Negative</text><text x="380" y="34" text-anchor="middle" class="ax">0</text><text x="760" y="34" text-anchor="end" class="ax">Positive</text><text x="0" y="248">Dropped</text><text x="760" y="248" text-anchor="end" fill="var(--green-text)">Kept by `Amount > 0`</text>
```

<MultipleChoice id="MCQ-ISC-00267">

Bear Co.'s system stores debits as positive amounts and credits as negative amounts. Account codes have four digits, and every revenue account code, and no other code, begins with 4. An auditor wants only the journal entry lines that record revenue, that is, the credits to revenue accounts. Which `WHERE` clause returns them?

- `WHERE AccountCode LIKE '%4' AND Amount < 0`
  > `'%4'` matches codes that end in 4, such as 1104, and misses revenue codes such as 4000 and 4100. The 4 must be anchored at the start.
- [o] `WHERE AccountCode LIKE '4%' AND Amount < 0`
  > `'4%'` matches every code that begins with 4, and `Amount < 0` keeps the credits, the lines that record revenue.
- `WHERE AccountCode LIKE '4%' AND Amount > 0`
  > Positive amounts are debits. Debits to revenue are returns, reversals, and corrections, the opposite of the lines the auditor wants.
- `WHERE AccountCode LIKE '4_' AND Amount < 0`
  > `_` stands for exactly one character, so `'4_'` matches only two-character codes such as 41. Four-digit codes such as 4100 do not match.

`%` stands for any number of characters and `_` for exactly one, so `LIKE '4%'` is the pattern for codes that begin with 4. The sign condition must follow the system's convention: with credits stored as negative amounts, `Amount < 0` keeps the credits. For a complete test of the revenue accounts, the auditor would usually drop the sign condition altogether, so that returns and reversals are tested too, and reconcile the total to the activity in those accounts in the general ledger.

```drawing
id: FIG-ISC-00238
# The code finds revenue, and the sign finds the credits
text: A table. Code begins with 4, Below zero: a credit: Revenue recorded; Above zero: a debit: Returns and corrections. Any other code, Below zero: a credit: Not revenue; Above zero: a debit: Not revenue.
table | Below zero: a credit | Above zero: a debit
- Code begins with 4 | __Revenue recorded__ | Returns and corrections
- Any other code | Not revenue | Not revenue
[phone]
table Code | Credit | Debit
- Begins with 4 | __Revenue__ | Returns
- Any other | Not revenue | Not revenue
```

</MultipleChoice>

### Example: Duplicate Payments {/* #example-duplicate-payments */}

Bear Co.'s internal auditor wants to find vendor invoices paid twice. Its payments table holds six payments to the vendors listed in the string functions section:

| PaymentID | VendorID | InvoiceNumber | PaymentDate | Amount |
|---:|---:|---|---|---:|
| 9001 | 301 | H-1001 | 2026-10-05 | 8200 |
| 9002 | 302 | 552 | 2026-10-12 | 15000 |
| 9003 | 301 | H-1002 | 2026-10-19 | 3100 |
| 9004 | 302 | 552 | 2026-11-02 | 15000 |
| 9005 | 303 | SL-77 | 2026-11-09 | 2400 |
| 9006 | 301 | `h-1001 ` | 2026-11-23 | 8200 |

The proposed query groups payments by vendor, invoice number, and amount and keeps the groups paid more than once:

```sql db=bear-purchases
SELECT VendorID, InvoiceNumber, Amount, COUNT(*) AS TimesPaid
FROM Payments
GROUP BY VendorID, InvoiceNumber, Amount
HAVING COUNT(*) > 1
```

| VendorID | InvoiceNumber | Amount | TimesPaid |
|---:|---|---:|---:|
| 302 | 552 | 15000 | 2 |

The logic is sound, but the comparison is exact, so payment 9006 does not group with payment 9001. The clerk keyed the same invoice number in small letters with a trailing space, which is how duplicates usually get past the payables system's own duplicate check. Grouping on the cleaned value finds both:

```sql db=bear-purchases
SELECT VendorID, UPPER(TRIM(InvoiceNumber)) AS InvoiceKey, Amount, COUNT(*) AS TimesPaid
FROM Payments
GROUP BY VendorID, UPPER(TRIM(InvoiceNumber)), Amount
HAVING COUNT(*) > 1
```

| VendorID | InvoiceKey | Amount | TimesPaid |
|---:|---|---:|---:|
| 301 | H-1001 | 8200 | 2 |
| 302 | 552 | 15000 | 2 |

Even the improved query has limits worth stating in the workpapers: it misses a duplicate keyed as "H1001" without the dash, or paid to a second vendor record for the same supplier. A fuller test would also look for the same vendor and amount paid within a few days under any invoice number.

<MultipleChoice id="MCQ-ISC-00268">

Bear Co.'s Payments table holds these rows. The invoice number on payment 9006 was keyed with a space at the end.

| PaymentID | VendorID | InvoiceNumber | PaymentDate | Amount |
|---:|---:|---|---|---:|
| 9001 | 301 | H-1001 | October 5 | 8200 |
| 9002 | 302 | 552 | October 12 | 15000 |
| 9003 | 301 | H-1002 | October 19 | 3100 |
| 9004 | 302 | 552 | November 2 | 15000 |
| 9005 | 303 | SL-77 | November 9 | 2400 |
| 9006 | 301 | `h-1001 ` | November 23 | 8200 |

An analyst looks for invoices paid twice and includes PaymentDate so that the result shows when each duplicate was paid:

```sql
SELECT VendorID, UPPER(TRIM(InvoiceNumber)) AS InvoiceKey, Amount, PaymentDate,
       COUNT(*) AS TimesPaid
FROM Payments
GROUP BY VendorID, UPPER(TRIM(InvoiceNumber)), Amount, PaymentDate
HAVING COUNT(*) > 1
```

What does the query return?

- [o] No rows
  > Each duplicate was paid on a different date (October 5 and November 23 for H-1001, October 12 and November 2 for 552), so grouping by date puts every payment in a group of its own, and `HAVING` drops them all.
- One row, for vendor 302's invoice 552
  > This is the result when invoice numbers are compared exactly and PaymentDate is left out. The cleaned key would match H-1001 too, but the date splits both pairs.
- Two rows, for invoices H-1001 and 552
  > This is the result of the same query without PaymentDate. Adding the date to `GROUP BY` changes what counts as a duplicate.
- Four rows, one for each payment of a duplicated invoice
  > `GROUP BY` still collapses rows into groups; adding a column does not list the payments behind each group. And with the date added, no group has two rows.

Every column in `GROUP BY` becomes part of the definition of a duplicate. Adding PaymentDate redefines a duplicate as the same invoice paid twice on the same day, which almost never happens, so the test now reports nothing and looks clean. To show the dates, leave PaymentDate out of `GROUP BY` and add `MIN(PaymentDate)` and `MAX(PaymentDate)` as aggregates, or join the duplicate keys back to Payments to list each payment.

```drawing
id: FIG-ISC-00239
# Adding the date splits every duplicate apart
text: A table. Without the date: one group: 2. With the date: October 12: 1. With the date: November 2: 1.
table Groups for vendor 302, invoice 552 | Times paid
- Without the date: one group | __2__
- With the date: October 12 | 1
- With the date: November 2 | 1
```

</MultipleChoice>

#### Near Duplicates with a Self-Join {/* #near-duplicates-with-a-self-join */}

<Picture name="two-books" />

Grouping finds payments that agree exactly on every grouping column. To find payments that are merely alike, such as the same vendor and amount under any invoice number, a query joins the Payments table to **itself**. Each copy gets its own alias, so the query can compare one payment, p1, with another, p2:

```sql db=bear-purchases
SELECT p1.PaymentID AS FirstPayment, p2.PaymentID AS SecondPayment,
       p1.VendorID, p1.Amount
FROM Payments AS p1
INNER JOIN Payments AS p2
  ON  p1.VendorID = p2.VendorID
  AND p1.Amount = p2.Amount
  AND p1.PaymentID < p2.PaymentID
```

| FirstPayment | SecondPayment | VendorID | Amount |
|---:|---:|---:|---:|
| 9001 | 9006 | 301 | 8200 |
| 9002 | 9004 | 302 | 15000 |

The condition `p1.PaymentID < p2.PaymentID` does two jobs. It stops each payment from matching itself, which every payment would otherwise do, since it has the same vendor and amount as itself. And it lists each pair once: without it, 9002 and 9004 would appear both as (9002, 9004) and as (9004, 9002). Writing `<>` instead of `<` does the first job but not the second, so every pair appears twice.

The self-join finds payment 9006 without any string cleaning, because it ignores the invoice number altogether. The price is noise: a vendor billed the same monthly fee produces a pair every month, so auditors usually add a condition on the payment dates to keep only the pairs paid close together. Count pairs with care, too. Three payments with the same vendor and amount make three pairs, (A, B), (A, C), and (B, C), not two.

<MultipleChoice id="MCQ-ISC-00269">

Panda Industries' Payments table holds these rows:

| PaymentID | VendorID | Amount |
|---:|---:|---:|
| 501 | 40 | 1200 |
| 502 | 41 | 900 |
| 503 | 40 | 1200 |
| 504 | 40 | 1200 |
| 505 | 41 | 650 |
| 506 | 42 | 900 |

An analyst looks for possible duplicates with this query:

```sql
SELECT p1.PaymentID, p2.PaymentID
FROM Payments AS p1
INNER JOIN Payments AS p2
  ON  p1.VendorID = p2.VendorID
  AND p1.Amount = p2.Amount
  AND p1.PaymentID <> p2.PaymentID
```

How many rows does the query return?

- 2
  > This counts the extra payments to vendor 40, two beyond the first. The query returns pairs of payments, and three payments form three pairs, each listed in both orders.
- 3
  > This is the result with `<`, which lists each pair once. With `<>`, each pair appears twice, once in each order.
- [o] 6
  > Payments 501, 503, and 504 form three pairs, and `<>` lets each pair appear in both orders: 501 with 503, 503 with 501, and so on.
- 9
  > This also counts each of the three payments matched with itself. The `<>` condition rules out a payment pairing with itself.

Only vendor 40 has more than one payment of the same amount: 501, 503, and 504, each \$1,200. Payments 502 and 506 share an amount but not a vendor, and vendor 41's two payments differ in amount. The three payments form three pairs (501 and 503, 501 and 504, 503 and 504), and because `<>` is true in both directions, each pair is returned twice, for 6 rows.

```breakdown
ON p1.VendorID = p2.VendorID | the same vendor
AND p1.Amount = p2.Amount | the same amount

AND p1.PaymentID <> p2.PaymentID | not the payment itself
```

Changing `<>` to `<` returns each pair once, 3 rows, which is the list the analyst should review.

```drawing
id: FIG-ISC-00240
# The same three pairs, listed twice or once
text: A table. 501 and 503, With <>: 2; With <: 1. 501 and 504, With <>: 2; With <: 1. 503 and 504, With <>: 2; With <: 1. Rows, With <>: 6; With <: 3.
table Pair for vendor 40 | With `<>` | With `<`
- 501 and 503 | 2 | 1
- 501 and 504 | 2 | 1
- 503 and 504 | 2 | 1
- (total) Rows | __6__ | 3
```

</MultipleChoice>

### Example: Customers Over Their Credit Limit {/* #example-customers-over-their-credit-limit */}

Bear Co.'s credit manager uses this query to list customers whose unpaid balance exceeds their credit limit:

```sql db=bear-sales
SELECT c.CustomerName, c.CreditLimit, SUM(i.Amount) AS OpenBalance
FROM Customers AS c
INNER JOIN Invoices AS i ON c.CustomerID = i.CustomerID
WHERE i.Status IN ('Open', 'Disputed')
GROUP BY c.CustomerName, c.CreditLimit
HAVING SUM(i.Amount) > c.CreditLimit
```

| CustomerName | CreditLimit | OpenBalance |
|---|---:|---:|
| Grizzly Inc. | 60000 | 75000 |

The result is accurate as far as it goes: Grizzly Inc. owes \$75,000 against a \$60,000 limit. Treating disputed invoices as unpaid is relevant, and `HAVING` is the right place to compare a total with the limit. But the checklist finds two gaps in completeness. The inner join drops invoice 5007, a \$4,000 receivable from a customer with no master record, and therefore no credit limit at all. And a customer whose CreditLimit is NULL, like Sun Bear Sporting, could never be reported, because a total compared with NULL is never true. A complete exception report would add the orphaned invoices (a left join from Invoices) and the customers with no limit on file (`CreditLimit IS NULL`), the two groups the credit control most needs to see.

<MultipleChoice id="MCQ-ISC-00270">

Bear Co.'s Customers and Invoices tables hold these rows:

**Customers**

| CustomerID | CustomerName | CreditLimit |
|---:|---|---:|
| 101 | Polar Inc. | 50000 |
| 102 | Grizzly Inc. | 60000 |
| 103 | Panda Industries | 30000 |
| 104 | Kodiak Partners | 20000 |
| 105 | Sun Bear Sporting | NULL |

**Invoices**

| InvoiceID | CustomerID | Amount | Status |
|---:|---:|---:|---|
| 5001 | 101 | 12000 | Paid |
| 5002 | 102 | 45000 | Open |
| 5003 | 101 | 18000 | Open |
| 5004 | 103 | 9500 | Disputed |
| 5005 | 102 | 30000 | Open |
| 5006 | 104 | 7000 | Open |
| 5007 | 199 | 4000 | Open |
| 5008 | 103 | 6000 | Open |

To find customers over their credit limit, the credit manager runs this query:

```sql
SELECT i.CustomerID, c.CreditLimit, SUM(i.Amount) AS OpenBalance
FROM Invoices AS i
LEFT JOIN Customers AS c ON i.CustomerID = c.CustomerID
WHERE i.Status IN ('Open', 'Disputed')
GROUP BY i.CustomerID, c.CreditLimit
HAVING SUM(i.Amount) > c.CreditLimit OR c.CreditLimit IS NULL
```

Which customer IDs does the result list?

- Customer 102 only
  > This is the result an inner join would give. The left join from Invoices keeps orphan invoice 5007, and its NULL credit limit passes the `IS NULL` test.
- [o] Customers 102 and 199
  > Grizzly Inc. (102) owes \$75,000 against a \$60,000 limit. Invoice 5007's customer, 199, has no master record, so its credit limit comes back NULL and the `IS NULL` test keeps it.
- Customers 102 and 105
  > Sun Bear Sporting (105) has a NULL limit but no invoices. A left join from Invoices keeps every invoice, not every customer, so Sun Bear never appears.
- Customers 102, 105, and 199
  > Customer 199 belongs, but Sun Bear Sporting does not: with no invoices, it has no row in a query that starts from Invoices.

Starting from Invoices with a left join keeps every open or disputed invoice, including orphan 5007, and the `IS NULL` test reports any customer with no limit available, whether the customer record or only the limit is missing. The result lists Grizzly Inc. (\$75,000 against \$60,000) and customer 199 (\$4,000 with no master record). It still cannot list Sun Bear Sporting, whose missing limit is a risk even before it is billed. Finding it takes a second query that starts from Customers, `WHERE CreditLimit IS NULL`.

```drawing
id: FIG-ISC-00241
# Over the limit, or with no limit to be over
text: A table. 101, Open balance: $18,000; Limit: $50,000; Listed?: No. 102, Open balance: 75,000; Limit: 60,000; Listed?: Yes, over it. 103, Open balance: 15,500; Limit: 30,000; Listed?: No. 104, Open balance: 7,000; Limit: 20,000; Listed?: No. 199, Open balance: 4,000; Limit: NULL; Listed?: Yes, no limit.
table Customer | Open balance | Limit | Listed?
- 101 | $18,000 | $50,000 | No
- __102__ | 75,000 | 60,000 | Yes, over it
- 103 | 15,500 | 30,000 | No
- 104 | 7,000 | 20,000 | No
- __199__ | 4,000 | `NULL` | Yes, no limit
[phone]
table ID | Balance | Limit | Listed?
- 101 | $18,000 | $50,000 | No
- __102__ | 75,000 | 60,000 | Yes
- 103 | 15,500 | 30,000 | No
- 104 | 7,000 | 20,000 | No
- __199__ | 4,000 | `NULL` | Yes
```

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00271">

Bear Co.'s Customers table holds five customers, whose open and disputed invoices total these amounts:

| CustomerName | CreditLimit | Open and disputed invoices |
|---|---:|---:|
| Polar Inc. | 50000 | 18000 |
| Grizzly Inc. | 60000 | 75000 |
| Panda Industries | 30000 | 15500 |
| Kodiak Partners | 20000 | 7000 |
| Sun Bear Sporting | NULL | 80000 |

Invoice 5007, also open, is billed to customer 199, who is not in Customers. The credit manager runs this query:

```sql
SELECT c.CustomerName, c.CreditLimit, SUM(i.Amount) AS OpenBalance
FROM Customers AS c
INNER JOIN Invoices AS i ON c.CustomerID = i.CustomerID
WHERE i.Status IN ('Open', 'Disputed')
GROUP BY c.CustomerName, c.CreditLimit
HAVING SUM(i.Amount) > c.CreditLimit
```

Which customers does the result list?

- No customers
  > A NULL limit affects only Sun Bear's own group. Grizzly's \$75,000 is still compared with its \$60,000 limit in the normal way.
- Grizzly Inc. and customer 199
  > Invoice 5007 never reaches the `HAVING` test: the inner join drops it, because customer 199 has no row in Customers.
- Grizzly Inc. and Sun Bear Sporting
  > This treats the NULL limit as zero, or as a limit that any balance exceeds. A comparison with NULL is unknown, and `HAVING` keeps only groups whose condition is true.
- [o] Grizzly Inc. only
  > Grizzly's \$75,000 exceeds its \$60,000 limit. Sun Bear's \$80,000 is compared with a NULL limit, which makes the condition unknown, so `HAVING` drops the group.

The query compares each customer's open and disputed total with its credit limit in `HAVING`. Sun Bear Sporting's \$80,000 joins to its customer row, but its limit is NULL, so `SUM(i.Amount) > c.CreditLimit` is unknown and the group is dropped. Polar (\$18,000 open against \$50,000), Panda (\$15,500 against \$30,000), and Kodiak Partners (\$7,000 against \$20,000) are under their limits. The customer with no approved limit and the largest balance is exactly the one the report cannot show; adding `OR c.CreditLimit IS NULL` to `HAVING` brings it in.

```drawing
id: FIG-ISC-00242
# The largest balance has no limit to be compared with
text: Bars to compare. Grizzly Inc., with a limit of $60,000: $60,000 (within the limit) and $15,000 over (listed). Sun Bear Sporting, with no limit: $80,000 (the comparison is unknown: not listed).
stack max=80000 Grizzly Inc., with a limit of $60,000
- gray 60000 $60,000 ;; Within the limit
- green 15000 $15,000 over ;; __Listed__
stack max=80000 Sun Bear Sporting, with no limit
- (hatch) 80000 $80,000 ;; The comparison is unknown: not listed
```

</MultipleChoice>

---

## Dialect Differences {/* #dialect-differences */}

Every database product speaks a slightly different version of SQL. Exam questions use standard forms, but you may see these variations, and none of them changes the logic of a query:

| Task | Common standard form | Variations |
|---|---|---|
| Return only the first rows | `FETCH FIRST 10 ROWS ONLY`, or `LIMIT 10` | `SELECT TOP 10 ...` (Microsoft SQL Server) |
| Length of a string | `LENGTH()` or `CHAR_LENGTH()` | `LEN()` (SQL Server) |
| Part of a string | `SUBSTRING()` | `SUBSTR()` (Oracle, SQLite) |
| Join strings | `CONCAT()` | A plus sign in SQL Server, or two vertical bars in Oracle and PostgreSQL |
| Not equal | `<>` | `!=` |
| Date values | `'2026-12-31'` or `DATE '2026-12-31'` | Other formats depend on the database's settings |

The first row deserves a warning. `LIMIT`, `FETCH FIRST`, and `TOP` keep only the first rows of the result, which makes them the one case where sorting affects which rows a data set holds: without `ORDER BY`, the database may return whichever rows it reads first. A query for the ten largest payments needs `ORDER BY Amount DESC` as well as the limit.

<MultipleChoice id="MCQ-ISC-00272">

An analyst wants the ten largest payments in Kodiak Corp.'s Payments table, which holds 4,800 rows, and writes:

```sql
SELECT PaymentID, VendorID, Amount
FROM Payments
LIMIT 10
```

What does the query return?

- The ten largest payments, in descending order of amount
  > Nothing in the query refers to the amount. Without `ORDER BY Amount DESC`, the database has no reason to look for the largest payments.
- The ten smallest payments, since ascending is the default
  > Ascending is the default direction of an `ORDER BY`, but this query has no `ORDER BY`, so its rows come back in no defined order.
- An error, because `LIMIT` requires an `ORDER BY` clause
  > `LIMIT` is valid on its own. The query runs; it simply does not do what the analyst intended.
- [o] Ten payments, with no guarantee which ten
  > Without `ORDER BY`, the database returns whichever ten rows it reads first, often in the order they were stored, and the choice can change from one run to the next.

A limit keeps the first rows of the result, and only `ORDER BY` decides which rows come first. Without it, the "ten largest payments" are ten arbitrary payments, and a reviewer who tests them believes the largest items were covered. The fix is `ORDER BY Amount DESC LIMIT 10` (or `SELECT TOP 10 ... ORDER BY Amount DESC` in SQL Server). Whenever a query limits its rows, read its `ORDER BY` as carefully as its `WHERE`.

```drawing
id: FIG-ISC-00243
# The sort decides which ten, and here there is none
text: A table. LIMIT 10: Any ten. ORDER BY Amount LIMIT 10: The smallest. ORDER BY Amount DESC LIMIT 10: The largest.
table The query ends with | The ten payments it returns
- `LIMIT 10` | __Any ten__
- `ORDER BY Amount LIMIT 10` | The smallest
- `ORDER BY Amount DESC LIMIT 10` | The largest
[phone]
table The query ends with | Ten payments
- `LIMIT 10` | __Any__
- A sort by `Amount`, then `LIMIT 10` | The smallest
- The same sort with `DESC` | The largest
```

</MultipleChoice>

---

## Summary {/* #summary */}

| Topic | Key Point |
|---|---|
| The task | Read a query and decide whether the data it returns is relevant (the right population) and complete (nothing missing) |
| Inner join | Drops rows with no match in the other table, silently, and repeats rows that match more than once |
| Left join | Keeps every row of the left table, unless `WHERE` tests the right table; with `IS NULL`, finds unmatched records |
| String functions | `UPPER`, `TRIM`, `SUBSTRING`, `REPLACE`, and others make messy text comparable |
| `LIMIT` and `TOP` | Keep only the first rows; without `ORDER BY`, which rows come back is not defined |
| `UPDATE` and `DELETE` | Act on every row the `WHERE` clause selects; restrict, approve, and log them |
| Constraints | `PRIMARY KEY`, `REFERENCES`, `NOT NULL`, and `CHECK` enforce integrity in the database itself |
| Reconcile | Compare the result's record count and control total to an independent source |

---

## Practice Questions {/* #practice-questions */}

Question 1 uses the Vendors table from the string functions section and the Payments table from the duplicate payments example.

1. {/* #PRB-ISC-00029 */} Compare these two queries. How many rows does each return, and which one belongs in a report of total payments by vendor?

   ```sql
   SELECT v.VendorName, SUM(p.Amount) AS TotalPaid
   FROM Vendors AS v
   LEFT JOIN Payments AS p ON v.VendorID = p.VendorID
   GROUP BY v.VendorName
   ```

   The second query is identical except that it uses `INNER JOIN`.

2. {/* #PRB-ISC-00030 */} To find terminated employees who were still paid, an analyst writes:

   ```sql
   SELECT p.CheckNumber, p.EmployeeID, p.Amount
   FROM Payroll AS p
   INNER JOIN Employees AS e ON p.EmployeeID = e.EmployeeID
   WHERE e.TerminationDate < p.PayDate
   ```

   What kind of improper payment can this query never find, and how would you find it?

3. {/* #PRB-ISC-00031 */} A developer at **Panda Industries** runs `DELETE FROM Invoices WHERE Status = 'Paid'` directly in the production database to "clean up old records." What control weaknesses does this reveal?

:::tip[Answers]

1. The left join returns **4 rows**: Den Builders \$30,000, Honey Supply LLC \$19,500, Salmon Logistics \$2,400, and Cub Consulting with NULL, because it has no payments. The inner join returns **3 rows** and leaves Cub Consulting out. For a report of payments by vendor, either is accurate, but only the left join shows the whole vendor master file, which matters if the report is also used to spot inactive vendors that should be removed.

2. It can never find a payment to someone who is **not in the Employees table at all**, such as a fictitious "ghost" employee or a person deleted from the master file, because the inner join drops payroll rows with no matching employee. Find them with a left join from Payroll and `WHERE e.EmployeeID IS NULL`. Note also that if TerminationDate is NULL for current employees, they are correctly excluded, but so is anyone whose termination was never recorded.

3. The developer has **update and delete rights in production**, which breaks segregation of duties between development and operations. The change bypassed **change management** (no request, approval, or testing), and deleting paid invoices destroys records the company must keep under its **data retention** policy and the audit trail behind its revenue and receivables. Rights should be limited with `REVOKE`, data changes should run through approved procedures, and database logs should be reviewed.

:::

## Review Questions {/* #review-questions */}

These questions review the whole chapter. Some combine rules from more than one section.

<MultipleChoice id="MCQ-ISC-00273">

Polar Inc. checks that every shipment was billed and every bill was shipped:

**Shipments**

| ShipmentID | OrderRef |
|---:|---|
| 41 | O-1 |
| 42 | O-2 |
| 43 | O-3 |
| 44 | O-4 |

**Billings**

| OrderRef | Amount |
|---|---:|
| O-1 | 1000 |
| O-2 | 2500 |
| O-5 | 700 |

```sql
SELECT COUNT(*) AS RowsReturned, SUM(b.Amount) AS Billed
FROM Shipments AS s
FULL OUTER JOIN Billings AS b ON s.OrderRef = b.OrderRef
```

What does the query return for RowsReturned and Billed, respectively?

- 2; \$3,500
  > This is an inner join's result: only the two orders that were both shipped and billed. A full outer join also keeps the unmatched rows from each table.
- 3; \$4,200
  > This is a right join's result, every billing with its shipment where there is one. It drops the two shipments that were never billed.
- 4; \$3,500
  > This is a left join's result, every shipment with its billing where there is one. It drops the bill for O-5, which has no shipment.
- [o] 5; \$4,200
  > Two matched orders, two shipments with no billing, and one billing with no shipment make five rows. `SUM` adds the three billed amounts and skips the NULLs on the unbilled shipments.

The full outer join keeps every row from both tables: O-1 and O-2 matched, shipments 43 and 44 with NULL billing columns, and the O-5 billing with NULL shipment columns, 5 rows in all. `SUM(b.Amount)` adds \$1,000 + \$2,500 + \$700 = \$4,200 and ignores the NULLs. Each unmatched row is an exception: orders O-3 and O-4 may be revenue never billed, and O-5 may be a bill for goods never shipped. Adding `WHERE s.OrderRef IS NULL OR b.OrderRef IS NULL` would list just those three.

```drawing
id: FIG-ISC-00244
# Two pairs and three strays make five rows
text: Shipments on the left and billings on the right. Lines join orders O-1, $1,000, and O-2, $2,500. Orders O-3 and O-4 were shipped with no bill, and O-5, $700, was billed with no shipment. Each of the three is a row of its own, so there are 5 rows, and the bills add up to $4,200.
svg h=320 w=1500
<text class="ax" x="16" y="34">Shipments</text>
<text class="ax" x="576" y="34">Billings</text>
<rect x="0" y="195" width="300" height="58" fill="var(--tint)" />
<rect x="0" y="259" width="300" height="58" fill="var(--tint)" />
<rect x="560" y="195" width="400" height="58" fill="var(--tint)" />
<path class="gr" d="M0 58H300" />
<path class="gr" d="M560 58H960" />
<path d="M314 96C430 96 430 96 546 96" fill="none" stroke="var(--line)" stroke-width="4" />
<path d="M314 160C430 160 430 160 546 160" fill="none" stroke="var(--line)" stroke-width="4" />
<text x="16" y="109">O-1</text>
<text x="16" y="173">O-2</text>
<text x="16" y="237">O-3</text>
<text x="16" y="301">O-4</text>
<text x="576" y="109">O-1</text>
<text x="944" y="109" text-anchor="end">$1,000</text>
<text x="576" y="173">O-2</text>
<text x="944" y="173" text-anchor="end">$2,500</text>
<text x="576" y="237">O-5</text>
<text x="944" y="237" text-anchor="end">$700</text>
[phone]
svg h=320 w=760
<text class="ax" x="16" y="34">Shipments</text>
<text class="ax" x="406" y="34">Billings</text>
<rect x="0" y="195" width="240" height="58" fill="var(--tint)" />
<rect x="0" y="259" width="240" height="58" fill="var(--tint)" />
<rect x="390" y="195" width="370" height="58" fill="var(--tint)" />
<path class="gr" d="M0 58H240" />
<path class="gr" d="M390 58H760" />
<path d="M254 96C315 96 315 96 376 96" fill="none" stroke="var(--line)" stroke-width="4" />
<path d="M254 160C315 160 315 160 376 160" fill="none" stroke="var(--line)" stroke-width="4" />
<text x="16" y="109">O-1</text>
<text x="16" y="173">O-2</text>
<text x="16" y="237">O-3</text>
<text x="16" y="301">O-4</text>
<text x="406" y="109">O-1</text>
<text x="744" y="109" text-anchor="end">$1,000</text>
<text x="406" y="173">O-2</text>
<text x="744" y="173" text-anchor="end">$2,500</text>
<text x="406" y="237">O-5</text>
<text x="744" y="237" text-anchor="end">$700</text>
```

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00274">

Grizzly Inc.'s ApprovedVendors table lists vendors 301 and 302, and one row was saved with a NULL VendorID. Its Payments table holds six payments, to vendors 301, 302, 301, 302, 303, and 301. An auditor runs:

```sql
SELECT COUNT(*) AS Payments
FROM Payments
WHERE VendorID IN (SELECT VendorID FROM ApprovedVendors)
```

What number does the query return?

- 0
  > A NULL in the list empties the result of `NOT IN`, not of `IN`. For `IN`, one true comparison is enough, and the NULL cannot turn a match into a non-match.
- 1
  > This counts the payment to vendor 303, the result the auditor would get from `NOT IN` if the list had no NULL. `IN` keeps the payments whose vendor is on the list.
- [o] 5
  > Each payment to vendor 301 or 302 equals a value in the list, so `IN` is true for it. The payment to vendor 303 matches nothing, and its comparison with the NULL is unknown, so it is not counted.
- 6
  > This counts every payment, as if the NULL in the list matched any vendor. A comparison with NULL is unknown, never true, so the payment to vendor 303 is not counted.

`IN` is true when the value equals at least one item in the list. The five payments to vendors 301 and 302 find their match, and the NULL in the list does not matter for them. For the payment to vendor 303, the comparisons with 301 and 302 are false and the comparison with NULL is unknown, so `IN` is unknown and the row is dropped. The NULL trap is one-sided: it empties a `NOT IN` result, which would return nothing here, but leaves an `IN` result intact.

```drawing
id: FIG-ISC-00245
# `IN` needs one match, so the `NULL` does no harm here
text: A table. 301 or 302, Equals 301 or 302?: Yes; Equals NULL?: Unknown; Counted: 5. 303, Equals 301 or 302?: No; Equals NULL?: Unknown; Counted: 0.
table Payments to | Equals 301 or 302? | Equals `NULL`? | Counted
- 301 or 302 | Yes | Unknown | __5__
- 303 | No | Unknown | 0
[phone]
table Paid to | 301 or 302? | `NULL`? | Counted
- 301, 302 | Yes | Unknown | __5__
- 303 | No | Unknown | 0
```

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00275">

Bear Co.'s Vendors and Employees tables hold these rows. Den Builders' address was keyed with a space at the end.

**Vendors**

| VendorName | Address |
|---|---|
| Honey Supply LLC | 400 Main St |
| Den Builders | `12 Oak St ` |
| Salmon Logistics | 77 River Rd |
| Cub Consulting | 9 Pine Ave |

**Employees**

| EmployeeID | EmployeeName | Address |
|---:|---|---|
| 11 | Morgan Lee | 12 OAK ST |
| 12 | Avery Kim | 85 Elm St |
| 13 | Riley Diaz | 9 pine ave |

An auditor lists the vendors whose address matches no employee:

```sql
SELECT v.VendorName
FROM Vendors AS v
LEFT JOIN Employees AS e
  ON UPPER(TRIM(v.Address)) = UPPER(TRIM(e.Address))
WHERE e.EmployeeID IS NULL
```

How many vendors does the query return?

- 0
  > This is what an inner join with the same `WHERE` would return, since an inner join keeps only matched rows. A left join keeps every vendor and fills in NULLs where no employee matches.
- [o] 2
  > Den Builders and Cub Consulting match Morgan Lee and Riley Diaz once the addresses are cleaned, so only Honey Supply LLC and Salmon Logistics have NULL employee columns.
- 3
  > This leaves Den Builders unmatched, as if its trailing space still mattered. `TRIM` removes spaces at both ends, so its address matches Morgan Lee's.
- 4
  > This is the result with no cleaning, when the exact comparison matches no one. `UPPER` and `TRIM` make Den Builders and Cub Consulting match.

The left join keeps all four vendors. After `UPPER` and `TRIM`, Den Builders' address matches Morgan Lee's and Cub Consulting's matches Riley Diaz's, so those two vendors carry employee data, and the other two carry NULLs. `WHERE e.EmployeeID IS NULL` keeps the unmatched rows: Honey Supply LLC and Salmon Logistics. These are the vendors the address test clears; the two it leaves out are the matches that need follow-up.

```drawing
id: FIG-ISC-00246
# The query lists the vendors that no line leads from
text: Vendors on the left and employees on the right, with their addresses cleaned. Den Builders, 12 OAK ST, and Cub Consulting, 9 PINE AVE, are joined by lines to employees at the same addresses. Honey Supply, 400 MAIN ST, and Salmon Logistics, 77 RIVER RD, have no line, and these are the two that the query returns.
svg h=320 w=1500
<text class="ax" x="16" y="34">Vendors</text>
<text class="ax" x="896" y="34">Employees</text>
<rect x="0" y="67" width="660" height="58" fill="var(--tint)" />
<rect x="0" y="195" width="660" height="58" fill="var(--tint)" />
<path class="gr" d="M0 58H660" />
<path class="gr" d="M880 58H1180" />
<path d="M674 160C770 160 770 96 866 96" fill="none" stroke="var(--line)" stroke-width="4" />
<path d="M674 288C770 288 770 224 866 224" fill="none" stroke="var(--line)" stroke-width="4" />
<text x="16" y="109">Honey Supply</text>
<text x="644" y="109" text-anchor="end">400 MAIN ST</text>
<text class="ax" x="16" y="173">Den Builders</text>
<text class="ax" x="644" y="173" text-anchor="end">12 OAK ST</text>
<text x="16" y="237">Salmon Logistics</text>
<text x="644" y="237" text-anchor="end">77 RIVER RD</text>
<text class="ax" x="16" y="301">Cub Consulting</text>
<text class="ax" x="644" y="301" text-anchor="end">9 PINE AVE</text>
<text class="ax" x="896" y="109">12 OAK ST</text>
<text class="ax" x="896" y="173">85 ELM ST</text>
<text class="ax" x="896" y="237">9 PINE AVE</text>
[phone]
svg h=320 w=760
<text class="ax" x="16" y="34">Vendors</text>
<text class="ax" x="536" y="34">Employees</text>
<rect x="0" y="67" width="420" height="58" fill="var(--tint)" />
<rect x="0" y="195" width="420" height="58" fill="var(--tint)" />
<path class="gr" d="M0 58H420" />
<path class="gr" d="M520 58H760" />
<path d="M434 160C470 160 470 96 506 96" fill="none" stroke="var(--line)" stroke-width="4" />
<path d="M434 288C470 288 470 224 506 224" fill="none" stroke="var(--line)" stroke-width="4" />
<text x="16" y="109">Honey</text>
<text x="404" y="109" text-anchor="end">400 MAIN ST</text>
<text class="ax" x="16" y="173">Den</text>
<text class="ax" x="404" y="173" text-anchor="end">12 OAK ST</text>
<text x="16" y="237">Salmon</text>
<text x="404" y="237" text-anchor="end">77 RIVER RD</text>
<text class="ax" x="16" y="301">Cub</text>
<text class="ax" x="404" y="301" text-anchor="end">9 PINE AVE</text>
<text class="ax" x="536" y="109">12 OAK ST</text>
<text class="ax" x="536" y="173">85 ELM ST</text>
<text class="ax" x="536" y="237">9 PINE AVE</text>
```

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00276">

To find invoices paid twice, an analyst builds a matching key for each of Bear Co.'s payments:

```sql
SELECT PaymentID, CONCAT(VendorID, '-', UPPER(TRIM(InvoiceNumber))) AS PaymentKey
FROM Payments
```

What key does the query produce for payment 9006, vendor 301's payment of invoice number `h-1001 ` (with a trailing space)?

- `'301H-1001'`
  > This leaves out the dash that the query adds between the two parts. `CONCAT` joins all three arguments, including the `'-'` in the middle.
- `'301-H1001'`
  > This removes the dash inside the invoice number as well. `UPPER` and `TRIM` change only capitals and outer spaces; removing that dash would take `REPLACE`.
- [o] `'301-H-1001'`
  > `TRIM` removes the trailing space, `UPPER` capitalizes the h, and `CONCAT` joins the vendor ID, a dash, and the cleaned invoice number.
- `'301-h-1001 '`
  > This is the key with no cleaning. The functions inside `CONCAT` run first, so the small h and the trailing space are gone before the parts are joined.

Functions are applied from the inside out. `TRIM('h-1001 ')` gives `'h-1001'`, `UPPER` gives `'H-1001'`, and `CONCAT(301, '-', 'H-1001')` gives `'301-H-1001'`. Another payment of the same invoice, keyed as H-1001, would get the same key, so a `GROUP BY` on the key would put the two payments together. Because the key includes the vendor, it also keeps the same invoice number from two different vendors apart, which a key on the invoice number alone would merge.

```drawing
id: FIG-ISC-00247
# Work from the inside out
text: A table. As keyed: h-1001 and a space. TRIM: h-1001. UPPER: H-1001. CONCAT: 301-H-1001.
table Step | What it gives
- As keyed | `h-1001` and a space
- `TRIM` | `h-1001`
- `UPPER` | `H-1001`
- `CONCAT` | __`301-H-1001`__
```

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00277">

Bear Co.'s Customers table holds these rows:

| CustomerName | CreditLimit |
|---|---:|
| Polar Inc. | 50000 |
| Grizzly Inc. | 60000 |
| Panda Industries | 30000 |
| Kodiak Partners | 20000 |
| Sun Bear Sporting | NULL |

The credit manager runs this statement to bring every low limit up to a new floor:

```sql
UPDATE Customers SET CreditLimit = 40000 WHERE CreditLimit < 30000;
```

What does `SELECT SUM(CreditLimit) FROM Customers` return afterward?

- [o] \$180,000
  > Only Kodiak Partners' \$20,000 limit is below \$30,000, so it rises to \$40,000. Sun Bear Sporting's NULL makes the condition unknown, so its row is not changed.
- \$190,000
  > This also raises Panda Industries' limit, as if `<` included \$30,000. Panda's limit equals \$30,000, so it is not less than \$30,000.
- \$200,000
  > This sets all five customers to \$40,000, as if the statement had no `WHERE` clause. Only the rows the `WHERE` clause selects are changed.
- \$220,000
  > This also sets Sun Bear Sporting's limit, treating its NULL as below \$30,000. A comparison with NULL is unknown, so `UPDATE` skips the row.

`UPDATE` changes only the rows for which its `WHERE` condition is true. Kodiak Partners (\$20,000) qualifies; Panda Industries (\$30,000) does not, because \$30,000 is not less than \$30,000; and Sun Bear Sporting's NULL makes the condition unknown. Kodiak's limit rises by \$20,000, and the total from \$160,000 to \$180,000. The customer with no limit at all, the greatest credit risk, is the one the cleanup missed, which a follow-up query `WHERE CreditLimit IS NULL` would reveal.

```drawing
id: FIG-ISC-00248
# Exactly $30,000 is not below $30,000
text: A table. Polar Inc., Limit: $50,000; Below $30,000?: No; Afterward: $50,000. Grizzly Inc., Limit: 60,000; Below $30,000?: No; Afterward: 60,000. Panda Industries, Limit: 30,000; Below $30,000?: No; Afterward: 30,000. Kodiak Partners, Limit: 20,000; Below $30,000?: Yes; Afterward: 40,000. Sun Bear Sporting, Limit: NULL; Below $30,000?: Unknown; Afterward: NULL. Total, Limit: $160,000; Afterward: $180,000.
table Customer | Limit | Below $30,000? | Afterward
- Polar Inc. | $50,000 | No | $50,000
- Grizzly Inc. | 60,000 | No | 60,000
- Panda Industries | 30,000 | __No__ | 30,000
- Kodiak Partners | 20,000 | Yes | __40,000__
- Sun Bear Sporting | `NULL` | Unknown | `NULL`
- (total) Total | $160,000 | | $180,000
[phone]
table Customer | Below $30,000? | Afterward
- Polar | No | $50,000
- Grizzly | No | 60,000
- Panda | __No__ | 30,000
- Kodiak | Yes | __40,000__
- Sun Bear | Unknown | `NULL`
- (total) Total | | $180,000
```

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00278">

Bear Co.'s Invoices table declares InvoiceID the primary key, makes CustomerID a foreign key to Customers, requires a date and an amount greater than zero, and allows only the statuses Open, Paid, and Disputed. It holds invoices 5001 to 5006 and 5008. Customers holds customers 101 to 105, including Polar Inc., Kodiak Partners, and Sun Bear Sporting (105), whose credit limit is NULL. Bear tries to add four invoices, each with a date. Which of the following invoices does the database accept?

- Invoice 5008 for Kodiak Partners, \$3,000, Disputed
  > Invoice 5008 already exists, and the primary key requires each InvoiceID to be unique, so the row is refused under entity integrity.
- Invoice 5009 for customer 199, \$4,000, Open
  > Customer 199 has no row in Customers, so the `REFERENCES` constraint refuses the row. That is how referential integrity keeps out an orphan, an invoice whose customer does not exist.
- Invoice 5011 for Polar Inc., \$1,500, Void
  > The `CHECK` on Status allows only Open, Paid, and Disputed, so a status of Void is refused under domain integrity.
- [o] Invoice 5010 for Sun Bear Sporting, \$2,500, Open
  > Customer 105 exists, the amount is positive, and Open is an allowed status. Sun Bear's missing credit limit breaks no constraint on the Invoices table.

The constraints enforce the three integrity rules in the database itself. `PRIMARY KEY` refuses a second invoice 5008 (entity integrity), `REFERENCES Customers` refuses an invoice for a customer who does not exist (referential integrity), and the `CHECK` constraints refuse a zero or negative amount and any status outside the list (domain integrity). The Sun Bear Sporting invoice passes all of them. Whether Bear should bill a customer with no approved credit limit is a credit control question, which a constraint on the Invoices table does not answer.

```drawing
id: FIG-ISC-00249
# Each constraint turns away one invoice
text: Questions in order. Is the invoice number new? If no: 5008 is refused. Is the customer in the Customers table? If no: 5009 is refused. Is the status Open, Paid, or Disputed? If no: 5011 is refused. At the end: 5010 is accepted.
fork
- Is the invoice number new? | No > 5008 is refused
- Is the customer in the Customers table? | No > 5009 is refused
- Is the status Open, Paid, or Disputed? | No > 5011 is refused
- (end) 5010 is accepted
```

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00279">

Bear Co.'s internal auditors need to run queries against the Invoices table but must not be able to change any invoice. Which of the following statements gives them that access?

- `GRANT UPDATE ON Invoices TO internal_audit`
  > `UPDATE` is the right to change existing rows, the one right the auditors must not have, and on its own it does not let them read the table.
- `GRANT ALL ON Invoices TO internal_audit`
  > `ALL` includes reading but also inserting, changing, and deleting rows, far more than the auditors' work needs.
- [o] `GRANT SELECT ON Invoices TO internal_audit`
  > `SELECT` is the right to read. The auditors can query every invoice, and with no other right granted they cannot add, change, or delete one.
- `REVOKE SELECT ON Invoices FROM internal_audit`
  > `REVOKE` removes a right. Taking away `SELECT` would stop the auditors from reading the invoices at all.

`GRANT` and `REVOKE` are data control commands, and each names a right on a table.

```breakdown
GRANT
SELECT | the right to read
ON
Invoices | the table
TO
internal_audit | who gets it
```

Granting only `SELECT` gives the internal auditors read access, the least privilege their work requires, and keeps them from changing the records they audit. Rights to change data (`INSERT`, `UPDATE`, and `DELETE`) belong to the people and programs that process transactions, under restrictions, approvals, and logging.

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00280">

Bear Co.'s Customers and Invoices tables hold these rows:

**Customers**

| CustomerID | CustomerName | State |
|---:|---|---|
| 101 | Polar Inc. | IL |
| 102 | Grizzly Inc. | NY |
| 103 | Panda Industries | CA |
| 104 | Kodiak Partners | IL |
| 105 | Sun Bear Sporting | TX |

**Invoices**

| InvoiceID | CustomerID | Amount | Status |
|---:|---:|---:|---|
| 5001 | 101 | 12000 | Paid |
| 5002 | 102 | 45000 | Open |
| 5003 | 101 | 18000 | Open |
| 5004 | 103 | 9500 | Disputed |
| 5005 | 102 | 30000 | Open |
| 5006 | 104 | 7000 | Open |
| 5007 | 199 | 4000 | Open |
| 5008 | 103 | 6000 | Open |

An auditor needs every invoice billed to a customer in Illinois, whatever its status, and runs:

```sql
SELECT i.InvoiceID, i.Amount
FROM Invoices AS i
INNER JOIN Customers AS c ON i.CustomerID = c.CustomerID
WHERE c.State = 'IL' AND i.Status = 'Open'
```

Is the resulting data set relevant and complete, respectively?

- Relevant; complete
  > Every row returned is an Illinois invoice, but paid invoice 5001, billed to Polar Inc., is missing, so the data set is not complete.
- [o] Relevant; incomplete
  > Invoices 5003 and 5006 both belong in the population, so nothing extra was added, but the status test drops paid invoice 5001, which the procedure needs.
- Not relevant; complete
  > The join to Customers is what identifies the Illinois invoices, so it does not make the result irrelevant. The problem is a missing invoice, not an extra one.
- Not relevant; incomplete
  > The result holds no invoice from outside Illinois, so it is relevant. It is incomplete only because of the status test.

Start from the objective: every Illinois invoice, of any status. Polar Inc. and Kodiak Partners are the Illinois customers, and their invoices are 5001 (\$12,000, Paid), 5003 (\$18,000, Open), and 5006 (\$7,000, Open). The query returns 5003 and 5006, both in scope, so the data set is relevant, but `i.Status = 'Open'` drops 5001, so it is incomplete. Removing the status condition fixes it. The inner join does no harm here: the only unmatched invoice, 5007, has no customer record and so nothing to place it in Illinois.

```drawing
id: FIG-ISC-00250
# The status test drops an invoice that was needed
text: A table. 5001, $12,000, Status: Paid; Returned?: No. 5003, $18,000, Status: Open; Returned?: Yes. 5006, $7,000, Status: Open; Returned?: Yes.
table Illinois invoices | Status | Returned?
- 5001, $12,000 | Paid | __No__
- 5003, $18,000 | Open | Yes
- 5006, $7,000 | Open | Yes
```

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00281">

An analyst converts a query written for one database so that it will run on another. Which of the following changes alters the rows the query returns, not just its dialect?

- [o] Writing `'P_'` for `'P%'` in `LIKE`
  > The wildcards mean different things: `%` matches any number of characters and `_` exactly one, so `'P_'` keeps only two-character values beginning with P.
- Writing `!=` for `<>`
  > `!=` is another way to write not equal in many databases. The comparison, and the rows it keeps, are the same.
- Writing `TOP 10` for `LIMIT 10`
  > `TOP` is SQL Server's way of keeping the first rows. With the same `ORDER BY`, both keep the same ten rows; only where the words go differs.
- Writing `SUBSTR()` for `SUBSTRING()`
  > `SUBSTR()` is the name Oracle and SQLite use for the same function, taking the same start position and number of characters.

Dialects differ mostly in names and symbols: `!=` for `<>`, `TOP` for `LIMIT`, `SUBSTR()` for `SUBSTRING()`. None of these changes a query's logic. The `LIKE` wildcards are standard, and `%` and `_` are not interchangeable: `CustomerName LIKE 'P%'` returns every name that begins with P, while `LIKE 'P_'` returns only names of two characters that begin with P.

```drawing
id: FIG-ISC-00251
# Three changes of spelling and one of meaning
text: A table. !=, In place of: <>; The rows: The same. TOP 10, In place of: LIMIT 10; The rows: The same. SUBSTR(), In place of: SUBSTRING(); The rows: The same. 'P_', In place of: 'P%'; The rows: Only two-letter names.
table Written as | In place of | The rows
- `!=` | `<>` | The same
- `TOP 10` | `LIMIT 10` | The same
- `SUBSTR()` | `SUBSTRING()` | The same
- `'P_'` | `'P%'` | __Only two-letter names__
[phone]
table Written as | In place of | The rows
- `!=` | `<>` | The same
- `TOP 10` | `LIMIT 10` | The same
- `SUBSTR` | `SUBSTRING` | The same
- `'P_'` | `'P%'` | __Fewer__
```

</MultipleChoice>
