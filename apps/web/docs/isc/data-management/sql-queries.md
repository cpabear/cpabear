---
uid: isc-sql-queries
description: "SQL for the CPA exam, from the very basics: SELECT, WHERE, GROUP BY, and HAVING, with queries you can run. Free ISC chapter with practice questions."
---

# SQL Queries

<Picture name="typing" />

Most audit data sets start life as a query. A list of journal entries to test, an aged receivables report, a file of vendor payments to scan for duplicates: someone wrote a few lines of **Structured Query Language (SQL)** to pull each one from a database. If the query asks for the wrong rows, the data set is wrong, and every procedure performed on it inherits the error without anyone noticing. A query that silently drops 3% of the population looks exactly like one that does not.

That is why the ISC blueprint includes this task at the **Application** skill level: "Examine a standard SQL query (common commands, clauses, operators, aggregate functions and string functions) to determine whether the retrieved data set is relevant and complete." You will not be asked to write a program. You will be shown a query, often with a small table of data, and asked what it returns, whether that is the population the procedure needs, and what it leaves out.

<Picture name="sql-table-join" />

This chapter teaches you to read a query the way a reviewer does, and it assumes that you have never seen one. It begins with a small sample database that every example uses. [SQL from the Beginning](#sql-from-the-beginning) then builds a query one line at a time, and if you already write SQL, you can skip to [Reading a SELECT Query](#reading-a-select-query). From there the chapter works through the parts of a query in the order they matter, each with its traps: selecting and sorting, filtering with `WHERE`, and summarizing with aggregate functions, and it closes with practice questions.

[SQL Joins and Query Review](./sql-joins-and-query-review.md) continues with queries that combine tables, string functions that clean text, and the commands that change data or structure, then brings everything together in a checklist for relevance and completeness with three audit-style worked examples, and ends with the differences between SQL dialects. The database concepts behind both chapters are taught elsewhere: tables, keys, and integrity rules in [Relational Databases](./relational-databases.md), which builds this same sample database and explains its structure, and normalization in [Normalization and Database Review](./normalization-and-database-review.md). You do not need either one first, since the little you have to know about keys is explained here.

The best way to learn SQL is to use it, so the queries with a Run button work. Run one, change something, and run it again. You cannot break anything, because every run starts from a fresh copy of the tables.

---

## The Sample Database {/* #the-sample-database */}

A **database** keeps its data in **tables**, which look like the sheets of a spreadsheet. Each **row** is one thing, such as one customer, and each **column** holds one fact about it, such as the customer's state. **Bear Co.** keeps its customers and its sales invoices in two tables. Nearly every example in this chapter runs against these rows, and every result shown is what the query returns.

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

<Picture name="customer-cards" />

Each customer has a number of its own, which no other customer shares. That makes CustomerID the **primary key** of Customers, the column that tells its rows apart. An invoice does not repeat the customer's name and state. It carries the customer's number, and the number leads to the rest: invoice 5002 is for customer 102, which is Grizzly Inc. In Invoices, CustomerID is a **foreign key**, a column that points to the key of another table. Two rows are planted to show how queries go wrong, as real data often does:

- **Invoice 5007** points to customer 199, who does not exist. The database is not enforcing referential integrity.
- **Sun Bear Sporting** has no credit limit on file. Its CreditLimit is **NULL**, which means unknown or missing, not zero.

<MultipleChoice id="MCQ-ISC-00223">

In Bear Co.'s database, invoice 5007 carries CustomerID 199, but the Customers table has no customer 199. Which of the following data integrity rules does this show the database is not enforcing?

- [o] Referential integrity, which requires foreign keys to match
  > CustomerID in Invoices is a foreign key to Customers. Referential integrity requires every foreign key value to match a primary key in the parent table, and 199 matches none.
- Entity integrity, which requires unique, non-null primary keys
  > Entity integrity concerns each table's own primary key. Invoice 5007 has a unique, non-null InvoiceID; what is wrong is the customer it points to.
- Domain integrity, which limits each column to allowed values
  > Domain integrity keeps each value within the column's allowed type and values, such as a status from a fixed list. An invoice that points to a customer who does not exist breaks the link between two related tables.
- Normalization, which stores each fact in exactly one place
  > Normalization prevents redundancy, such as a customer's details repeated on every invoice. An invoice with no matching customer is an integrity problem, not redundancy.

CustomerID is the primary key of Customers and a foreign key in Invoices, linking each invoice to the customer billed. Referential integrity requires every foreign key value to match a primary key in the parent table. A database that enforced it, through a `REFERENCES` constraint, would have refused to save invoice 5007. Because Bear's does not, its reports have to reckon with an invoice whose customer cannot be checked for credit or found by an inner join.

```drawing
id: FIG-ISC-00191
# The fault is in the link, not in either table
text: A table. Entity integrity, What it is about: A table's own key; Broken here?: No. Domain integrity, What it is about: The values allowed; Broken here?: No. Referential integrity, What it is about: A key that points elsewhere; Broken here?: Yes.
table Rule | What it is about | Broken here?
- Entity integrity | A table's own key | No
- Domain integrity | The values allowed | No
- Referential integrity | __A key that points elsewhere__ | __Yes__
[phone]
table Integrity | It is about | Broken?
- Entity | A table's own key | No
- Domain | The values allowed | No
- Referential | A key that points elsewhere | __Yes__
```

</MultipleChoice>

---

## SQL from the Beginning {/* #sql-from-the-beginning */}

### What a Query Is {/* #what-a-query-is */}

A **query** is a question, written so that a database can answer it, and **SQL** is the language it is written in. Some people say the letters, S-Q-L, and others say "sequel".

You have probably asked the same kinds of questions of a spreadsheet, with clicks in place of words:

| In a spreadsheet | In SQL |
|---|---|
| Open the right sheet | `FROM` |
| Hide the columns you do not need | `SELECT` |
| Filter the rows | `WHERE` |
| Sort | `ORDER BY` |
| Summarize with a pivot table | `GROUP BY`, with `COUNT` or `SUM` |
| Look up a value on another sheet | `JOIN`, in [the next chapter](./sql-joins-and-query-review.md) |

Two things are different. First, a query says what you want, not how to get it. There are no steps to program: you describe the result, and the database works out how to find it. Second, a query is text, so it can be saved, reviewed, and run again next month with exactly the same logic. For an auditor, that makes it evidence. Clicks in a spreadsheet leave no record of how a list was made, and a query is that record.

A `SELECT` query also only reads. Its result is a new table for you to look at, and the tables in the database stay as they were. That is why an auditor's access usually allows `SELECT` and nothing else. Other commands do change data, and [the next chapter](./sql-joins-and-query-review.md#commands-that-change-data-or-structure) covers them.

<MultipleChoice id="MCQ-ISC-01224">

Grizzly Inc.'s Payments table holds 900 payments. An internal auditor whose access allows only `SELECT` queries runs one that returns the 40 payments over \$25,000, the largest first. What does the Payments table hold after the query runs?

- The 40 payments that the query returned
  > This treats the filter as a deletion. A filter decides which rows go into the result, and the rows it leaves out are still in the table.
- The 860 payments that the query left out
  > This treats the result as rows moved out of the table. The result is a copy of them, and the 40 payments are still in Payments.
- The same 900, now with the largest first
  > The sort applies to the result alone. A query that sorts does not rearrange the table it reads.
- [o] The same 900 payments as before
  > A `SELECT` query only reads. It builds a result to look at and changes nothing in the tables.

A `SELECT` query reads the table and builds a separate result: here, 40 rows, sorted by amount. Nothing is removed, moved, or reordered in Payments. That is why an auditor is usually given access that allows `SELECT` and nothing else: the auditor can extract any data the audit needs, with no way to change the client's records, by accident or otherwise.

```drawing
id: FIG-ISC-00192
# The result is a copy of 40 rows, and the table keeps all 900
text: Bars to compare. The Payments table, before and after: 900 payments. The query's result: 40 payments.
stack max=900 The Payments table, before and after
- gray 900 900 payments
stack max=900 The query's result
- green 40 40 payments
```

</MultipleChoice>

### Your First Query {/* #your-first-query */}

<Picture name="keyboard" />

The shortest useful query has two parts, and it reads almost like English: show me everything from the Customers table. `SELECT` says which columns you want, and the star means all of them. `FROM` says which table to read.

```breakdown
SELECT
* | every column
FROM
Customers | the table to read
```

Press Run to see the answer, which is the whole table.

```sql db=bear-sales
SELECT * FROM Customers
```

Now change `Customers` to `Invoices` and run it again. Eight invoices come back, with all five of their columns. That is how everyone works with SQL, beginner or expert: write a little, run it, look at what came back, and change it. If you get lost, Reset brings the first version back.

### Choosing Columns {/* #choosing-columns */}

Most questions need only a few of the columns. Name the ones you want, with a comma between them:

```sql db=bear-sales
SELECT CustomerName, State
FROM Customers
```

| CustomerName | State |
|---|---|
| Polar Inc. | IL |
| Grizzly Inc. | NY |
| Panda Industries | CA |
| Kodiak Partners | IL |
| Sun Bear Sporting | TX |

The columns come back in the order you name them. All five customers are still there, because choosing columns never drops a row. The query is on two lines now, which makes no difference to the database: a new line for each part only makes it easier to read.

<MultipleChoice id="MCQ-ISC-01225">

Kodiak Corp.'s Vendors table has 200 vendors and six columns: VendorID, VendorName, City, State, TaxID, and Terms. An analyst runs this query:

```sql
SELECT VendorName, State
FROM Vendors
```

How many rows and how many columns does the result have, respectively?

- 2; 6
  > This takes the two names after `SELECT` for rows. They are columns, and the query has nothing that would leave out a row.
- 2; 200
  > The two numbers are right and the wrong way around. Each vendor is a row, and each name after `SELECT` is a column.
- [o] 200; 2
  > `SELECT` names two columns, and with no `WHERE` every vendor's row comes back.
- 200; 6
  > This is the whole table, which `SELECT *` would return. Naming two columns leaves the other four out.

`SELECT` decides the columns of a result, and `WHERE` decides its rows. This query names two columns and has no `WHERE`, so it returns two columns for each of the 200 vendors. If two vendors share a name and a state, both rows come back: a query keeps repeated rows unless it is told to drop them.

```drawing
id: FIG-ISC-00193
# `SELECT` trims the columns, and nothing trims the rows
text: A table. Rows, In the table: 200; In the result: 200. Columns, In the table: 6; In the result: 2.
table | In the table | In the result
- Rows | 200 | 200
- Columns | 6 | __2__
```

</MultipleChoice>

### Keeping Some of the Rows {/* #keeping-some-of-the-rows */}

`WHERE` adds a test. The database puts the test to each row, one at a time, and keeps only the rows that pass.

```breakdown
WHERE
State | the column to test
= | how to compare
'IL' | the value to look for
```

This query keeps the customers in Illinois:

```sql db=bear-sales
SELECT CustomerName, State
FROM Customers
WHERE State = 'IL'
```

| CustomerName | State |
|---|---|
| Polar Inc. | IL |
| Kodiak Partners | IL |

Read it as a sentence, and it says what it does: show the name and the state, from Customers, where the state is IL.

```drawing
id: FIG-ISC-00162
# `SELECT` picks the columns, and `WHERE` the rows
text: The Customers table, with what the query returns in black and the rest in gray. SELECT CustomerName, State picks two of the four columns. WHERE State = 'IL' tests each row: Polar Inc. and Kodiak Partners are in Illinois and are kept, and the other three rows are left out.
svg h=476 w=1500
<text x="270" y="36">`SELECT` picks these</text>
<path d="M270 62H760" fill="none" stroke="var(--green)" stroke-width="5" />
<text class="ax" x="0" y="116">CustomerID</text>
<text x="270" y="116">CustomerName</text>
<text x="670" y="116">State</text>
<text class="ax" x="1060" y="116" text-anchor="end">CreditLimit</text>
<path class="gr" d="M0 138H1060" />
<text class="ax" x="0" y="190">101</text>
<text x="270" y="190">Polar Inc.</text>
<text x="670" y="190">IL</text>
<text class="ax" x="1060" y="190" text-anchor="end">50000</text>
<path d="M1110 156V202" fill="none" stroke="var(--green)" stroke-width="5" />
<text x="1136" y="190">Is it IL? Yes, keep it</text>
<text class="ax" x="0" y="254">102</text>
<text class="ax" x="270" y="254">Grizzly Inc.</text>
<text class="ax" x="670" y="254">NY</text>
<text class="ax" x="1060" y="254" text-anchor="end">60000</text>
<text class="ax" x="1136" y="254">No</text>
<text class="ax" x="0" y="318">103</text>
<text class="ax" x="270" y="318">Panda Industries</text>
<text class="ax" x="670" y="318">CA</text>
<text class="ax" x="1060" y="318" text-anchor="end">30000</text>
<text class="ax" x="1136" y="318">No</text>
<text class="ax" x="0" y="382">104</text>
<text x="270" y="382">Kodiak Partners</text>
<text x="670" y="382">IL</text>
<text class="ax" x="1060" y="382" text-anchor="end">20000</text>
<path d="M1110 348V394" fill="none" stroke="var(--green)" stroke-width="5" />
<text x="1136" y="382">Is it IL? Yes, keep it</text>
<text class="ax" x="0" y="446">105</text>
<text class="ax" x="270" y="446">Sun Bear Sporting</text>
<text class="ax" x="670" y="446">TX</text>
<text class="ax" x="1060" y="446" text-anchor="end">`NULL`</text>
<text class="ax" x="1136" y="446">No</text>
[phone]
svg h=540 w=760
<text x="240" y="36">`SELECT` picks these</text>
<path d="M240 62H690" fill="none" stroke="var(--green)" stroke-width="5" />
<text class="ax" x="0" y="116">CustomerID</text>
<text x="240" y="116">CustomerName</text>
<text x="600" y="116">State</text>
<path class="gr" d="M0 138H690" />
<text class="ax" x="0" y="190">101</text>
<text x="240" y="190">Polar Inc.</text>
<text x="600" y="190">IL</text>
<path d="M716 156V202" fill="none" stroke="var(--green)" stroke-width="5" />
<text class="ax" x="0" y="254">102</text>
<text class="ax" x="240" y="254">Grizzly Inc.</text>
<text class="ax" x="600" y="254">NY</text>
<text class="ax" x="0" y="318">103</text>
<text class="ax" x="240" y="318">Panda Industries</text>
<text class="ax" x="600" y="318">CA</text>
<text class="ax" x="0" y="382">104</text>
<text x="240" y="382">Kodiak Partners</text>
<text x="600" y="382">IL</text>
<path d="M716 348V394" fill="none" stroke="var(--green)" stroke-width="5" />
<text class="ax" x="0" y="446">105</text>
<text class="ax" x="240" y="446">Sun Bear Sporting</text>
<text class="ax" x="600" y="446">TX</text>
<text class="ax" x="0" y="524">`WHERE` keeps the marked rows</text>
```

Look at the quotes around `'IL'`. **Text goes in single quotes, and so do dates. Numbers and the names of columns do not.** A word without quotes is taken for the name of a column.

| Kind | A test | Quotes |
|---|---|---|
| Text | `State = 'IL'` | Yes |
| Date | `InvoiceDate >= '2026-12-01'` | Yes: year, month, day |
| Number | `Amount > 10000` | No, and no comma |

To ask for two things at once, join the tests with `AND`. A row has to pass both. This query finds the open invoices over \$10,000:

```sql db=bear-sales
SELECT InvoiceID, InvoiceDate, Amount
FROM Invoices
WHERE Status = 'Open' AND Amount > 10000
```

| InvoiceID | InvoiceDate | Amount |
|---:|---|---:|
| 5002 | 2026-11-15 | 45000 |
| 5003 | 2026-12-02 | 18000 |
| 5005 | 2026-12-18 | 30000 |

Notice that Status is tested and not shown. `WHERE` can test any column of the table, whether or not `SELECT` names it. So you cannot tell from a result alone how it was filtered, and a reviewer asks for the query, not only for the list.

Mind the edge of a test, too. `Amount > 10000` means more than \$10,000, so an invoice for exactly \$10,000 is left out. `Amount >= 10000` means at least \$10,000, and keeps it.

<MultipleChoice id="MCQ-ISC-01226">

Kodiak Corp.'s Vendors table stores each vendor's state as a two-letter code in the State column. An analyst wants the vendors in Texas. Which of the following `WHERE` clauses returns them?

- `WHERE State = TX`
  > Without quotes, the database takes TX for the name of a column. There is no such column, so the query stops with an error.
- [o] `WHERE State = 'TX'`
  > State is a column, so it has no quotes, and TX is text, so it does. The test matches what the column holds.
- `WHERE 'State' = 'TX'`
  > In quotes, 'State' is the word itself and not the column. The word never equals 'TX', so no row passes.
- `WHERE State = 'Texas'`
  > The clause is well formed, but the column holds two-letter codes. No row holds the word Texas, so nothing comes back.

Text goes in single quotes, and the names of columns do not. The text also has to match what the column really holds, here a two-letter code.

```breakdown
WHERE
State | a column, with no quotes
=
'TX' | text, in quotes, as the column holds it
```

The wrong clauses fail in different ways. Leaving out the quotes stops the query with an error, which nobody can miss. Quoting the column's name or testing for the full name of the state gives an empty result with no error, which looks the same as having no vendors in Texas.

</MultipleChoice>

### Putting the Rows in Order {/* #putting-the-rows-in-order */}

A table has no order of its own. Unless a query asks for one, the rows may come back in any order. `ORDER BY` goes last and sorts the result.

```breakdown
ORDER BY
Amount | the column to sort by
DESC | the largest first
```

Here are the open invoices, from the largest to the smallest:

```sql db=bear-sales
SELECT InvoiceID, Amount
FROM Invoices
WHERE Status = 'Open'
ORDER BY Amount DESC
```

| InvoiceID | Amount |
|---:|---:|
| 5002 | 45000 |
| 5005 | 30000 |
| 5003 | 18000 |
| 5006 | 7000 |
| 5008 | 6000 |
| 5007 | 4000 |

`DESC` is short for descending. Take it out and run the query again, and the smallest comes first.

### Counting and Adding Up {/* #counting-and-adding-up */}

So far, each row of a result has been a row of the table. A query can also turn many rows into one answer. `COUNT(*)` counts the rows, and `SUM(Amount)` adds up a column. `AS` names the answer, which would have no good name otherwise:

```breakdown
SUM(Amount) | the answer to work out
AS
Total | the name to show over it
```

```sql db=bear-sales
SELECT COUNT(*) AS InvoiceCount, SUM(Amount) AS Total
FROM Invoices
WHERE Status = 'Open'
```

| InvoiceCount | Total |
|---:|---:|
| 6 | 110000 |

Bear Co. has six open invoices for \$110,000. `WHERE` does its work first, so only the open invoices are counted. Delete that line, and the same query covers the whole table: 8 invoices for \$131,500.

What if you want the count and the total for each status? `GROUP BY` sorts the rows into piles, one for each different value, and gives back one row for each pile:

```sql db=bear-sales
SELECT Status, COUNT(*) AS InvoiceCount, SUM(Amount) AS Total
FROM Invoices
GROUP BY Status
```

| Status | InvoiceCount | Total |
|---|---:|---:|
| Disputed | 1 | 9500 |
| Open | 6 | 110000 |
| Paid | 1 | 12000 |

```drawing
id: FIG-ISC-00163
# `GROUP BY` makes a pile for each status
text: Bear Co.'s eight invoices, each joined by a line to the pile for its status. Six go to Open, one to Disputed, and one to Paid. Each pile becomes one row of the result: Open, 6 invoices, $110,000; Disputed, 1 invoice, $9,500; Paid, 1 invoice, $12,000.
svg h=528 w=1400
<text x="0" y="34">Invoices</text>
<text x="830" y="34">Result</text>
<path d="M300 84C550.0 84 550.0 442.4 800 442.4" fill="none" stroke="var(--line)" stroke-width="4" />
<text x="0" y="96">5001</text>
<text class="ax" x="120" y="96">Paid</text>
<path d="M300 140C550.0 140 550.0 280.0 800 280.0" fill="none" stroke="var(--green)" stroke-width="5" />
<text x="0" y="152">5002</text>
<text class="ax" x="120" y="152">Open</text>
<path d="M300 196C550.0 196 550.0 280.0 800 280.0" fill="none" stroke="var(--green)" stroke-width="5" />
<text x="0" y="208">5003</text>
<text class="ax" x="120" y="208">Open</text>
<path d="M300 252C550.0 252 550.0 117.6 800 117.6" fill="none" stroke="var(--line)" stroke-width="4" />
<text x="0" y="264">5004</text>
<text class="ax" x="120" y="264">Disputed</text>
<path d="M300 308C550.0 308 550.0 280.0 800 280.0" fill="none" stroke="var(--green)" stroke-width="5" />
<text x="0" y="320">5005</text>
<text class="ax" x="120" y="320">Open</text>
<path d="M300 364C550.0 364 550.0 280.0 800 280.0" fill="none" stroke="var(--green)" stroke-width="5" />
<text x="0" y="376">5006</text>
<text class="ax" x="120" y="376">Open</text>
<path d="M300 420C550.0 420 550.0 280.0 800 280.0" fill="none" stroke="var(--green)" stroke-width="5" />
<text x="0" y="432">5007</text>
<text class="ax" x="120" y="432">Open</text>
<path d="M300 476C550.0 476 550.0 280.0 800 280.0" fill="none" stroke="var(--green)" stroke-width="5" />
<text x="0" y="488">5008</text>
<text class="ax" x="120" y="488">Open</text>
<text x="830" y="129.6">Disputed</text>
<text class="ax" x="1030" y="129.6">1 invoice, $9,500</text>
<text x="830" y="292.0">Open</text>
<text class="ax" x="1030" y="292.0">6 invoices, $110,000</text>
<text x="830" y="454.4">Paid</text>
<text class="ax" x="1030" y="454.4">1 invoice, $12,000</text>
[phone]
svg h=528 w=760
<text x="0" y="34">Invoices</text>
<text x="520" y="34">Result</text>
<path d="M290 84C390.0 84 390.0 442.4 490 442.4" fill="none" stroke="var(--line)" stroke-width="4" />
<text x="0" y="96">5001</text>
<text class="ax" x="120" y="96">Paid</text>
<path d="M290 140C390.0 140 390.0 280.0 490 280.0" fill="none" stroke="var(--green)" stroke-width="5" />
<text x="0" y="152">5002</text>
<text class="ax" x="120" y="152">Open</text>
<path d="M290 196C390.0 196 390.0 280.0 490 280.0" fill="none" stroke="var(--green)" stroke-width="5" />
<text x="0" y="208">5003</text>
<text class="ax" x="120" y="208">Open</text>
<path d="M290 252C390.0 252 390.0 117.6 490 117.6" fill="none" stroke="var(--line)" stroke-width="4" />
<text x="0" y="264">5004</text>
<text class="ax" x="120" y="264">Disputed</text>
<path d="M290 308C390.0 308 390.0 280.0 490 280.0" fill="none" stroke="var(--green)" stroke-width="5" />
<text x="0" y="320">5005</text>
<text class="ax" x="120" y="320">Open</text>
<path d="M290 364C390.0 364 390.0 280.0 490 280.0" fill="none" stroke="var(--green)" stroke-width="5" />
<text x="0" y="376">5006</text>
<text class="ax" x="120" y="376">Open</text>
<path d="M290 420C390.0 420 390.0 280.0 490 280.0" fill="none" stroke="var(--green)" stroke-width="5" />
<text x="0" y="432">5007</text>
<text class="ax" x="120" y="432">Open</text>
<path d="M290 476C390.0 476 390.0 280.0 490 280.0" fill="none" stroke="var(--green)" stroke-width="5" />
<text x="0" y="488">5008</text>
<text class="ax" x="120" y="488">Open</text>
<text x="520" y="121.6">Disputed</text>
<text class="ax" x="520" y="167.6">$9,500</text>
<text x="520" y="284.0">Open</text>
<text class="ax" x="520" y="330.0">$110,000</text>
<text x="520" y="446.4">Paid</text>
<text class="ax" x="520" y="492.4">$12,000</text>
```

Now add up the piles. The counts come to 8 and the totals to \$131,500, the same as the whole table, so no invoice was lost on the way. Reviewers make that check all the time, and you will see it again and again in this chapter and the next.

A pile with nothing in it does not show at all. Suppose an invoice could also be Canceled, and none were. The result would have no row for Canceled, not even one with a zero, so a list of groups never says what is missing from it.

<MultipleChoice id="MCQ-ISC-01227">

Kodiak Corp. has four vendors, numbered 301 to 304. Its Payments table holds these rows:

| PaymentID | VendorID | Amount |
|---:|---:|---:|
| 1 | 301 | 2400 |
| 2 | 302 | 5000 |
| 3 | 301 | 1500 |
| 4 | 303 | 800 |
| 5 | 302 | 5000 |
| 6 | 301 | 900 |

How many rows does this query return?

```sql
SELECT VendorID, SUM(Amount) AS Paid
FROM Payments
GROUP BY VendorID
```

- 1
  > A single row, with the total of all the payments, is what `SUM(Amount)` gives with no `GROUP BY`. Grouping gives a total for each vendor.
- [o] 3
  > `GROUP BY VendorID` makes one pile for each vendor number in the table, 301, 302, and 303, and returns one row for each.
- 4
  > This counts vendor 304, who has no payments. The query reads only Payments, where 304 never appears, so there is no pile for it.
- 6
  > This is one row for each payment. Grouping turns the payments of one vendor into a single row with their total.

`GROUP BY` makes one pile for each different value it finds and returns one row for each pile. Payments holds three vendor numbers: 301 (\$2,400 + \$1,500 + \$900 = \$4,800), 302 (\$5,000 + \$5,000 = \$10,000), and 303 (\$800). Vendor 304 is missing, not listed with a zero, because a query can only group the rows it reads. To see vendors with no payments, a query has to read the list of vendors too.

```drawing
id: FIG-ISC-00194
# Six payments make three piles, and each pile is one row
text: Bars to compare. Vendor 301: $4,800: $2,400, $1,500 and $900. Vendor 302: $10,000: $5,000 and $5,000. Vendor 303: $800: $800.
stack max=10000 Vendor 301: $4,800
- green 2400 $2,400
- green 1500 $1,500
- green 900 $900
stack max=10000 Vendor 302: $10,000
- green 5000 $5,000
- green 5000 $5,000
stack max=10000 Vendor 303: $800
- green 800 $800
```

</MultipleChoice>

### Errors and Wrong Answers {/* #errors-and-wrong-answers */}

Mistakes in a query come in two kinds. The first kind stops it. Here the quotes around IL are missing:

```sql db=bear-sales error
SELECT CustomerName, State
FROM Customers
WHERE State = IL
-- Error: no such column: IL
```

The database found a word with no quotes, went looking for a column by that name, and gave up. A misspelled name stops a query in the same way, and so do lines in the wrong order, such as `WHERE` above `FROM`. An error is a nuisance, but it is safe: there is no result, so nobody can rely on it.

The second kind of mistake runs:

```sql db=bear-sales
SELECT CustomerName, State
FROM Customers
WHERE State = 'il'
```

There is no error, and there are no rows. The table holds its codes in capitals, and SQLite, like many databases, does not treat `'il'` and `'IL'` as the same text. (Some databases do, depending on their settings.) The database answered exactly the question it was asked. Someone in a hurry would report that Bear Co. has no customers in Illinois, and it has two.

So **the database checks that a query is well formed, and never that it asks the right question.** That second check is the reviewer's job, and it is the one the exam tests. The rest of this chapter and the next are about queries that run without an error and still give the wrong answer.

<MultipleChoice id="MCQ-ISC-01228">

An analyst at Panda Industries writes a query to list the sales invoices still unpaid at December 31, Year 2. The query is meant to read the Invoices table, whose Status column holds Open, Disputed, or Paid. Which of the following mistakes would the database report as an error?

- [o] The table's name is typed as Invoicess, and no table has that name
  > The database cannot read a table that does not exist, so it stops with an error and returns nothing.
- The date test keeps invoices from Year 1 and leaves out those from Year 2
  > The test is well formed, so the query runs and returns the wrong year. Only someone who knows the purpose can see the mistake.
- The status test keeps Open and leaves out Disputed, which is also unpaid
  > The query runs and returns the open invoices. Nothing tells the analyst that the disputed ones belong in the list too.
- The query sorts by customer, though the analyst meant to sort by amount
  > Sorting by either column is valid SQL. The rows come back in an order the analyst did not want, with no error.

A database reports what it cannot carry out: a table or a column that does not exist, missing quotes, or clauses in the wrong order. It has no way to know what the analyst meant. A test for the wrong year, a status left out, and the wrong sort are all valid SQL, so they run and return a result that looks as good as the right one. That is why a query that ran without an error still has to be reviewed against the purpose of the data set.

```drawing
id: FIG-ISC-00195
# The database checks the SQL, and a person checks the purpose
text: A table. A table that does not exist: Reports an error. The wrong year: Runs the query. A status left out: Runs the query. The wrong sort: Runs the query.
table Mistake | What the database does
- A table that does not exist | __Reports an error__
- The wrong year | Runs the query
- A status left out | Runs the query
- The wrong sort | Runs the query
```

</MultipleChoice>

---

## Reading a SELECT Query {/* #reading-a-select-query */}

### The Basic Shape {/* #the-basic-shape */}

Each part of a query that starts with a keyword, such as `WHERE State = 'IL'`, is a **clause**. Almost every query you will see on the exam is a `SELECT`, built from the same clauses in the same order:

```sql db=bear-sales
SELECT CustomerName, CreditLimit   -- which columns to return
FROM Customers                     -- which table to read
WHERE State = 'IL'                 -- which rows to keep
ORDER BY CreditLimit DESC          -- how to sort the result
```

| CustomerName | CreditLimit |
|---|---:|
| Polar Inc. | 50000 |
| Kodiak Partners | 20000 |

A few more conventions help you read any query:

- Text after two hyphens (`--`) is a comment that the database ignores.
- `AS` gives a column or table a short **alias**: `SUM(Amount) AS Total` names a computed column, and `FROM Invoices AS i` lets the query write `i.Amount` instead of `Invoices.Amount`.
- `ORDER BY` sorts ascending (`ASC`) unless `DESC` is stated. Sorting never adds or removes rows, so on its own it never affects completeness. (Keeping only the first rows of a result is the exception, covered under Dialect Differences in [SQL Joins and Query Review](./sql-joins-and-query-review.md#dialect-differences).)
- `SELECT DISTINCT Status FROM Invoices` returns each value once: Paid, Open, and Disputed. `DISTINCT` is useful for seeing what values a column actually holds before you filter on it.
- SQL keywords are not case-sensitive, and line breaks do not matter. Writing keywords in capitals is only a convention. A semicolon may mark the end of a query.

<MultipleChoice id="MCQ-ISC-00224">

Bear Co.'s Invoices table holds these rows:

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

How many rows does this query return?

```sql
SELECT DISTINCT CustomerID, Status
FROM Invoices
```

- 3
  > This counts the different statuses (Paid, Open, and Disputed), as if `DISTINCT` applied only to Status. It applies to the whole output row.
- 5
  > This counts the different customer IDs (101, 102, 103, 104, and 199), as if `DISTINCT` applied only to CustomerID.
- [o] 7
  > `DISTINCT` removes output rows that repeat in every selected column. Of the eight invoices, only 5002 and 5005 share a pair, customer 102 and Open, so seven rows remain.
- 8
  > This is the number of invoices, the result without `DISTINCT`. Invoices 5002 and 5005 produce the same output row, and `DISTINCT` keeps one of them.

`DISTINCT` compares whole output rows, every selected column together. The eight invoices give these pairs: 101 Paid, 102 Open, 101 Open, 103 Disputed, 102 Open again, 104 Open, 199 Open, and 103 Open. Only the second 102 Open is a repeat, so seven rows remain. Listing the combinations of two fields this way is a quick profile of the data, but its row count is a count of combinations, not of customers or of statuses.

```drawing
id: FIG-ISC-00196
# Eight invoices fill seven pairs
text: A table. 101, Paid: 1; Open: 1. 102, Open: 2. 103, Open: 1; Disputed: 1. 104, Open: 1. 199, Open: 1.
table Customer | Paid | Open | Disputed
- 101 | 1 | 1 |
- 102 |  | __2__ |
- 103 |  | 1 | 1
- 104 |  | 1 |
- 199 |  | 1 |
[phone]
table ID | Paid | Open | Disputed
- 101 | 1 | 1 |
- 102 |  | __2__ |
- 103 |  | 1 | 1
- 104 |  | 1 |
- 199 |  | 1 |
```

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00225">

Bear Co.'s Customers table holds these rows:

| CustomerName | CreditLimit |
|---|---:|
| Polar Inc. | 50000 |
| Grizzly Inc. | 60000 |
| Panda Industries | 30000 |
| Kodiak Partners | 20000 |
| Sun Bear Sporting | NULL |

Which customer is listed first in the result of this query?

```sql
SELECT CustomerName, CreditLimit
FROM Customers
WHERE CreditLimit >= 30000
ORDER BY CreditLimit
```

- Grizzly Inc.
  > Grizzly has the highest limit, \$60,000, so it would come first only with `DESC`. `ORDER BY` sorts ascending unless `DESC` is stated.
- Kodiak Partners
  > Kodiak has the lowest limit in the table, \$20,000, but `WHERE` keeps only limits of \$30,000 or more, so Kodiak is not in the result at all.
- [o] Panda Industries
  > `WHERE` keeps Polar, Grizzly, and Panda, and with no direction stated `ORDER BY` sorts ascending, so Panda's \$30,000, the smallest limit kept, comes first.
- Sun Bear Sporting
  > Some databases sort NULLs first, but Sun Bear Sporting never reaches the sort: its NULL limit makes the `WHERE` condition unknown, so the row is dropped.

The query filters first and sorts last. `>=` keeps a limit of exactly \$30,000, so Panda Industries stays in; Kodiak Partners (\$20,000) fails the test, and Sun Bear Sporting's NULL limit makes the comparison unknown, so it is dropped too. `ORDER BY CreditLimit` with no direction sorts ascending: Panda Industries (\$30,000), Polar Inc. (\$50,000), and Grizzly Inc. (\$60,000). The sort changes only the order of the three rows, never which rows are returned.

```drawing
id: FIG-ISC-00197
# The filter keeps three, and the sort puts the smallest first
text: A table. Panda Industries, Limit: $30,000; At least $30,000?: Yes; Place: 1. Polar Inc., Limit: 50,000; At least $30,000?: Yes; Place: 2. Grizzly Inc., Limit: 60,000; At least $30,000?: Yes; Place: 3. Kodiak Partners, Limit: 20,000; At least $30,000?: No; Place: -. Sun Bear Sporting, Limit: NULL; At least $30,000?: Unknown; Place: -.
table Customer | Limit | At least $30,000? | Place
- Panda Industries | $30,000 | Yes | __1__
- Polar Inc. | 50,000 | Yes | 2
- Grizzly Inc. | 60,000 | Yes | 3
- Kodiak Partners | 20,000 | No | -
- Sun Bear Sporting | `NULL` | Unknown | -
[phone]
table Customer | Limit | Kept? | Place
- Panda | $30,000 | Yes | __1__
- Polar | 50,000 | Yes | 2
- Grizzly | 60,000 | Yes | 3
- Kodiak | 20,000 | No | -
- Sun Bear | `NULL` | No | -
```

</MultipleChoice>

### The Order a Query Runs In {/* #the-order-a-query-runs-in */}

A query is written in one order but processed in another. Knowing the processing order explains most of the rules in this chapter, such as why `WHERE` cannot filter on a total and `HAVING` can.

| Step | Clause | What happens |
|---:|---|---|
| 1 | `FROM` and `JOIN` | The tables are read and combined |
| 2 | `WHERE` | Individual rows are kept or discarded |
| 3 | `GROUP BY` | The remaining rows are collected into groups |
| 4 | `HAVING` | Whole groups are kept or discarded |
| 5 | `SELECT` | The output columns, including totals, are computed |
| 6 | `DISTINCT` | Duplicate output rows are removed |
| 7 | `ORDER BY` | The result is sorted |

When you examine a query for completeness, the rows are lost in steps 1 to 4. Read those clauses most carefully.

```drawing
id: FIG-ISC-00049
# `SELECT` is written first but runs fifth
text: The clauses of a query in the order they are written, SELECT, DISTINCT, FROM and JOIN, WHERE, GROUP BY, HAVING, and ORDER BY, joined by lines to the order they run in: FROM and JOIN first, then WHERE, GROUP BY, HAVING, SELECT, DISTINCT, and ORDER BY. The first four steps are green, because rows are lost only there, so read them first when you check for completeness.
svg h=500
<text class="ax" x="0" y="36">As written</text>
<text class="ax" x="830" y="36">As it runs</text>
<path d="M260 100C530 100 530 348 800 348" fill="none" stroke="var(--line)" stroke-width="4" />
<path d="M260 162C530 162 530 410 800 410" fill="none" stroke="var(--line)" stroke-width="4" />
<path d="M260 224C530 224 530 100 800 100" fill="none" stroke="var(--green)" stroke-width="5" />
<path d="M260 286C530 286 530 162 800 162" fill="none" stroke="var(--green)" stroke-width="5" />
<path d="M260 348C530 348 530 224 800 224" fill="none" stroke="var(--green)" stroke-width="5" />
<path d="M260 410C530 410 530 286 800 286" fill="none" stroke="var(--green)" stroke-width="5" />
<path d="M260 472C530 472 530 472 800 472" fill="none" stroke="var(--line)" stroke-width="4" />
<text x="0" y="112">`SELECT`</text>
<text x="0" y="174">`DISTINCT`</text>
<text x="0" y="236">`FROM, JOIN`</text>
<text x="0" y="298">`WHERE`</text>
<text x="0" y="360">`GROUP BY`</text>
<text x="0" y="422">`HAVING`</text>
<text x="0" y="484">`ORDER BY`</text>
<text class="ax" x="830" y="112">1</text>
<text x="874" y="112">`FROM, JOIN`</text>
<text class="ax" x="830" y="174">2</text>
<text x="874" y="174">`WHERE`</text>
<text class="ax" x="830" y="236">3</text>
<text x="874" y="236">`GROUP BY`</text>
<text class="ax" x="830" y="298">4</text>
<text x="874" y="298">`HAVING`</text>
<text class="ax" x="830" y="360">5</text>
<text x="874" y="360">`SELECT`</text>
<text class="ax" x="830" y="422">6</text>
<text x="874" y="422">`DISTINCT`</text>
<text class="ax" x="830" y="484">7</text>
<text x="874" y="484">`ORDER BY`</text>
<path d="M1150 76V310" fill="none" stroke="var(--green)" stroke-width="4" />
<text x="1186" y="184"><tspan x="1186">Rows are lost in these steps,</tspan><tspan x="1186" dy="50">so read them first when you</tspan><tspan x="1186" dy="50">check for completeness</tspan></text>
[phone]
svg h=570 w=760
<text class="ax" x="0" y="36">As written</text>
<text class="ax" x="466" y="36">As it runs</text>
<path d="M240 100C340 100 340 364 440 364" fill="none" stroke="var(--line)" stroke-width="4" />
<path d="M240 166C340 166 340 430 440 430" fill="none" stroke="var(--line)" stroke-width="4" />
<path d="M240 232C340 232 340 100 440 100" fill="none" stroke="var(--green)" stroke-width="5" />
<path d="M240 298C340 298 340 166 440 166" fill="none" stroke="var(--green)" stroke-width="5" />
<path d="M240 364C340 364 340 232 440 232" fill="none" stroke="var(--green)" stroke-width="5" />
<path d="M240 430C340 430 340 298 440 298" fill="none" stroke="var(--green)" stroke-width="5" />
<path d="M240 496C340 496 340 496 440 496" fill="none" stroke="var(--line)" stroke-width="4" />
<text x="0" y="112">`SELECT`</text>
<text x="0" y="178">`DISTINCT`</text>
<text x="0" y="244">`FROM, JOIN`</text>
<text x="0" y="310">`WHERE`</text>
<text x="0" y="376">`GROUP BY`</text>
<text x="0" y="442">`HAVING`</text>
<text x="0" y="508">`ORDER BY`</text>
<text class="ax" x="466" y="112">1</text>
<text x="510" y="112">`FROM, JOIN`</text>
<text class="ax" x="466" y="178">2</text>
<text x="510" y="178">`WHERE`</text>
<text class="ax" x="466" y="244">3</text>
<text x="510" y="244">`GROUP BY`</text>
<text class="ax" x="466" y="310">4</text>
<text x="510" y="310">`HAVING`</text>
<text class="ax" x="466" y="376">5</text>
<text x="510" y="376">`SELECT`</text>
<text class="ax" x="466" y="442">6</text>
<text x="510" y="442">`DISTINCT`</text>
<text class="ax" x="466" y="508">7</text>
<text x="510" y="508">`ORDER BY`</text>
small Rows are lost only in the green steps.
```

<MultipleChoice id="MCQ-ISC-00226">

Bear Co.'s Invoices table holds these rows:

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

An analyst wants the customers whose invoices total more than \$20,000, and writes:

```sql
SELECT CustomerID, SUM(Amount) AS Total
FROM Invoices
WHERE SUM(Amount) > 20000
GROUP BY CustomerID
```

What happens when the query runs?

- It returns customers 101 and 102, whose totals exceed \$20,000.
  > That is what the analyst wanted, and what `HAVING SUM(Amount) > 20000` after the `GROUP BY` would return. A total cannot be tested in `WHERE`.
- It returns customer 102, whose two invoices each exceed \$20,000.
  > That is the result of `WHERE Amount > 20000`, which tests each invoice's own amount. `SUM(Amount)` is not a row's amount.
- It returns all five customers, since the table's total exceeds \$20,000.
  > This treats `SUM(Amount)` in `WHERE` as the total of the whole table, \$131,500, which would make the condition true for every row. The database does not evaluate it that way.
- [o] It returns an error, because no totals exist when `WHERE` runs.
  > `WHERE` is step 2, before `GROUP BY` forms the groups in step 3, so there is no total to test. The database rejects an aggregate function in `WHERE`.

Processing order explains the rule. `WHERE` keeps or discards individual rows before any grouping, so it can test only values in a row, and aggregate functions such as `SUM` are not allowed in it. `HAVING` runs after `GROUP BY` and filters the groups on their totals.

```breakdown
GROUP BY CustomerID | makes one group a customer
HAVING
SUM(Amount) > 20000 | tests each group's total
```

Moving the condition to `HAVING SUM(Amount) > 20000` returns customers 101 (\$30,000) and 102 (\$75,000).

</MultipleChoice>

---

## Filtering Rows with WHERE {/* #filtering-rows-with-where */}

The `WHERE` clause defines the population. It is where relevance and completeness are usually won or lost.

### Comparison and Logical Operators {/* #comparison-and-logical-operators */}

| Operator | Meaning | Example |
|---|---|---|
| `=` and `<>` | Equal, not equal (some databases also accept `!=`) | `Status <> 'Paid'` |
| `>`, `<`, `>=`, `<=` | Greater or less than | `Amount >= 10000` |
| `AND` | Both conditions must be true | `State = 'IL' AND Amount > 0` |
| `OR` | Either condition may be true | `Status = 'Open' OR Status = 'Disputed'` |
| `NOT` | Reverses a condition | `NOT State = 'IL'` |

The trap is the order in which SQL evaluates them: **`AND` is applied before `OR`**, just as multiplication comes before addition. Suppose an analyst wants open or disputed invoices over \$10,000 and writes:

```sql db=bear-sales
SELECT InvoiceID, Status, Amount
FROM Invoices
WHERE Status = 'Open' OR Status = 'Disputed' AND Amount > 10000
```

SQL reads the condition as `Status = 'Open' OR (Status = 'Disputed' AND Amount > 10000)`, so every open invoice comes back, whatever its amount:

| InvoiceID | Status | Amount |
|---:|---|---:|
| 5002 | Open | 45000 |
| 5003 | Open | 18000 |
| 5005 | Open | 30000 |
| 5006 | Open | 7000 |
| 5007 | Open | 4000 |
| 5008 | Open | 6000 |

Parentheses fix it. `WHERE (Status = 'Open' OR Status = 'Disputed') AND Amount > 10000` returns only invoices 5002, 5003, and 5005. Whenever a `WHERE` clause mixes `AND` and `OR` without parentheses, work out what it really says before you trust the result.

```drawing
id: FIG-ISC-00050
# Parentheses decide what the $10,000 test applies to
text: Two ways to group the same three tests. Without parentheses, SQL joins the amount test to the disputed status alone: open invoices of any amount, or disputed invoices over $10,000. It returns 6 invoices that total $110,000. With parentheses around the two statuses, the amount test applies to both, and the query returns 3 invoices that total $93,000.
svg h=384
<text x="0" y="34" font-weight="500">Without parentheses</text>
<rect x="0" y="62" width="392" height="96" fill="var(--track)" />
<text x="32" y="123.0">`Status = 'Open'`</text>
<text class="ax" x="447" y="123" text-anchor="middle">`OR`</text>
<rect x="502" y="62" width="888" height="96" fill="var(--track)" />
<text x="534" y="123.0">`Status = 'Disputed' AND Amount &gt; 10000`</text>
<text x="1680" y="102" text-anchor="end" font-weight="500">6 invoices</text>
<text class="ax" x="1680" y="150" text-anchor="end">$110,000</text>
<text x="0" y="254" font-weight="500">With parentheses</text>
<rect x="0" y="282" width="888" height="96" fill="var(--tint)" />
<text x="32" y="343.0">`Status = 'Open' OR Status = 'Disputed'`</text>
<text class="ax" x="956" y="343" text-anchor="middle">`AND`</text>
<rect x="1024" y="282" width="366" height="96" fill="var(--tint)" />
<text x="1056" y="343.0">`Amount &gt; 10000`</text>
<text x="1680" y="322" text-anchor="end" font-weight="500">3 invoices</text>
<text class="ax" x="1680" y="370" text-anchor="end">$93,000</text>
[phone]
svg h=790 w=760
<text x="0" y="34" font-weight="500">Without parentheses</text>
<rect x="0" y="60" width="540" height="86" fill="var(--track)" />
<text x="32" y="116.0">`Status = 'Open'`</text>
<text class="ax" x="270" y="196" text-anchor="middle">`OR`</text>
<rect x="0" y="218" width="540" height="136" fill="var(--track)" />
<text x="32" y="275.0"><tspan x="32">`Status = 'Disputed'`</tspan><tspan x="32" dy="48">`AND Amount &gt; 10000`</tspan></text>
<text x="760" y="196" text-anchor="end" font-weight="500">6 invoices</text>
<text class="ax" x="760" y="244" text-anchor="end">$110,000</text>
<text x="0" y="464" font-weight="500">With parentheses</text>
<rect x="0" y="490" width="540" height="136" fill="var(--tint)" />
<text x="32" y="547.0"><tspan x="32">`Status = 'Open'`</tspan><tspan x="32" dy="48">`OR Status = 'Disputed'`</tspan></text>
<text class="ax" x="270" y="676" text-anchor="middle">`AND`</text>
<rect x="0" y="698" width="540" height="86" fill="var(--tint)" />
<text x="32" y="754.0">`Amount &gt; 10000`</text>
<text x="760" y="626" text-anchor="end" font-weight="500">3 invoices</text>
<text class="ax" x="760" y="674" text-anchor="end">$93,000</text>
```

<MultipleChoice id="MCQ-ISC-00227">

Bear Co.'s Invoices table holds these rows:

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

An analyst wants the total of the open invoices billed to Polar Inc. (customer 101) and Panda Industries (customer 103), and writes:

```sql
SELECT SUM(Amount) AS Total
FROM Invoices
WHERE CustomerID = 101 OR CustomerID = 103 AND Status = 'Open'
```

What total does the query return?

- \$24,000
  > This is the total the analyst wanted, invoices 5003 and 5008. It applies the status test to both customers, as if the two customer conditions were in parentheses.
- \$33,500
  > This attaches the status test to the wrong customer: customer 101's open invoice (\$18,000) plus both of customer 103's invoices (\$9,500 + \$6,000). `AND` is evaluated first and joins only the conditions next to it, `CustomerID = 103` and the status test, so the status test applies to customer 103 and every invoice of customer 101 is kept.
- [o] \$36,000
  > `AND` is evaluated before `OR`, so the condition means customer 101 with any status, or customer 103 with a status of Open: \$12,000 + \$18,000 + \$6,000.
- \$45,500
  > This totals every invoice of both customers, ignoring the status test altogether.

SQL reads the condition as `CustomerID = 101 OR (CustomerID = 103 AND Status = 'Open')`.

```breakdown
WHERE
CustomerID = 101 | any status
OR
CustomerID = 103 AND Status = 'Open' | read together, before OR
```

Every invoice of customer 101 qualifies, paid invoice 5001 (\$12,000) and open invoice 5003 (\$18,000), and of customer 103's two invoices only open invoice 5008 (\$6,000) does, for \$36,000. Paid invoice 5001 has slipped into a total of open invoices. The fix is `WHERE CustomerID IN (101, 103) AND Status = 'Open'`, or parentheses around the two customer conditions, which returns the \$24,000 the analyst wanted.

```drawing
id: FIG-ISC-00198
# A paid invoice slips into a total of open ones
text: Bars to compare. What the analyst wanted: $24,000: $18,000 (5003, open) and $6,000 (5008, open). What the query returns: $36,000: $18,000 (5003, open), $6,000 (5008, open) and $12,000 (5001, paid).
stack max=36000 What the analyst wanted: $24,000
- gray 18000 $18,000 ;; 5003, open
- gray 6000 $6,000 ;; 5008, open
stack max=36000 What the query returns: $36,000
- gray 18000 $18,000 ;; 5003, open
- gray 6000 $6,000 ;; 5008, open
- green 12000 $12,000 ;; 5001, paid
```

</MultipleChoice>

#### Excluding Several Values {/* #excluding-several-values */}

`NOT` and `<>` set a trap of their own when a query must leave out more than one value. Suppose an analyst wants the invoices that are neither paid nor disputed and writes `WHERE Status <> 'Paid' OR Status <> 'Disputed'`. In plain English that sounds right, but SQL tests each row against each condition. A paid invoice is not Disputed, so the second condition is true for it; a disputed invoice is not Paid, so the first is true for it. Every invoice with a status passes one test or the other, and the query returns all eight rows.

To exclude several values, every test must hold at once, so the conditions are joined with `AND`:

```sql
WHERE Status <> 'Paid' AND Status <> 'Disputed'
```

This returns the six open invoices. The rule behind it, from logic (De Morgan's law), is that `NOT (A OR B)` means `NOT A AND NOT B`, so `WHERE NOT (Status = 'Paid' OR Status = 'Disputed')` returns the same six rows, and so does the shorter `WHERE Status NOT IN ('Paid', 'Disputed')`. Watch the parentheses: `NOT` binds even more tightly than `AND` and applies only to the condition right after it, so `WHERE NOT Status = 'Paid' OR Status = 'Disputed'` means `(NOT Status = 'Paid') OR Status = 'Disputed'` and returns seven rows, every invoice except 5001. A list of `<>` conditions joined by `OR` is almost always a mistake: it is true for every row that has a value.

<MultipleChoice id="MCQ-ISC-00228">

Kodiak Corp.'s JournalEntries table records the Source of every entry as AP, AR, Payroll, or Manual, and no Source is NULL. An auditor wants only the entries that came from neither the AP nor the AR interface. Which `WHERE` clause returns them?

- `WHERE Source <> 'AP' OR Source <> 'AR'`
  > Every entry differs from at least one of the two values, an AP entry from AR and an AR entry from AP, so this returns every entry in the table. Exclusions must be joined with `AND`.
- `WHERE NOT (Source = 'AP' AND Source = 'AR')`
  > No entry comes from both interfaces, so the condition inside the parentheses is false for every row, and `NOT` makes it true for every row. Negating two conditions joined by `AND` keeps any row that fails either one.
- `WHERE NOT Source = 'AP' OR Source = 'AR'`
  > `NOT` applies only to the condition right after it, so this keeps every entry that is not from AP, including the AR entries the auditor wants to leave out.
- [o] `WHERE NOT (Source = 'AP' OR Source = 'AR')`
  > The parentheses make `NOT` apply to the whole condition, so an entry is kept only if it is neither AP nor AR: the Payroll and Manual entries.

The auditor wants entries that are not AP and not AR. By De Morgan's law, `NOT (Source = 'AP' OR Source = 'AR')` means `Source <> 'AP' AND Source <> 'AR'`, which keeps only the Payroll and Manual entries; `Source NOT IN ('AP', 'AR')` says the same thing more briefly.

```breakdown
WHERE NOT | the opposite of what follows
(
Source = 'AP' OR Source = 'AR' | from either interface
)
```

The two `<>` conditions joined by `OR` are true for every entry, so that clause returns the whole table, and a test of manual entries drawn from it would be diluted with every routine interface posting.

```drawing
id: FIG-ISC-00199
# With `OR`, every entry differs from one of the two
text: A table. AP, Not AP AND not AR: No; Not AP OR not AR: Yes. AR, Not AP AND not AR: No; Not AP OR not AR: Yes. Payroll, Not AP AND not AR: Yes; Not AP OR not AR: Yes. Manual, Not AP AND not AR: Yes; Not AP OR not AR: Yes.
table Source | Not AP `AND` not AR | Not AP `OR` not AR
- AP | No | __=yellow Yes__
- AR | No | __=yellow Yes__
- Payroll | Yes | Yes
- Manual | Yes | Yes
[phone]
table Source | With `AND` | With `OR`
- AP | No | __=yellow Yes__
- AR | No | __=yellow Yes__
- Payroll | Yes | Yes
- Manual | Yes | Yes
```

</MultipleChoice>

### IN, BETWEEN, and LIKE {/* #in-between-and-like */}

| Operator | Meaning | Example |
|---|---|---|
| `IN (...)` | Matches any value in a list; a shorter way to write several `OR` conditions | `Status IN ('Open', 'Disputed')` |
| `BETWEEN x AND y` | Matches a range, **including both endpoints** | `Amount BETWEEN 1000 AND 5000` |
| `LIKE` | Matches a text pattern: `%` stands for any number of characters (including none) and `_` for exactly one | `CustomerName LIKE 'P%'` |

<Picture name="magnifier" />

`CustomerName LIKE 'P%'` returns Polar Inc. and Panda Industries, the names that begin with P. `CustomerName LIKE '%Inc.'` returns Polar Inc. and Grizzly Inc., the names that end in "Inc.". `AccountCode LIKE '4_0'` would match 400, 410, and 4X0, but not 4000. Whether `LIKE` treats capital and small letters as the same depends on the database's settings, so a pattern test on names should not assume it.

Date ranges deserve special care, because `BETWEEN` keeps both of its ends:

```breakdown
InvoiceDate | the column to test
BETWEEN
'2026-12-01' | the first value to keep
AND
'2026-12-31' | the last value to keep
```

This query asks for December 2026 invoices:

```sql db=bear-sales
SELECT InvoiceID, InvoiceDate, Amount
FROM Invoices
WHERE InvoiceDate BETWEEN '2026-12-01' AND '2026-12-31'
```

| InvoiceID | InvoiceDate | Amount |
|---:|---|---:|
| 5003 | 2026-12-02 | 18000 |
| 5004 | 2026-12-10 | 9500 |
| 5005 | 2026-12-18 | 30000 |
| 5006 | 2026-12-31 | 7000 |
| 5007 | 2026-12-20 | 4000 |

That is right here, because InvoiceDate holds dates only. But many systems store a time with the date. If invoice 5006 were stamped 2026-12-31 14:30, the same query would drop it: `'2026-12-31'` means the first instant of December 31, and 2:30 p.m. is later than that. Invoices recorded on the last day of the period are exactly the ones a cutoff test cares about. The safe form works whether or not a time is stored:

```sql
WHERE InvoiceDate >= '2026-12-01' AND InvoiceDate < '2027-01-01'
```

```drawing
id: FIG-ISC-00051
# `BETWEEN` stops as December 31 begins
text: The last days of December 2026, with invoice 5006 stamped December 31 at 2:30 p.m. BETWEEN '2026-12-01' AND '2026-12-31' stops at the first instant of December 31, so it leaves the invoice out. The test for dates on or after December 1 and before January 1 runs to the end of December 31, so it takes the invoice in.
svg h=400
<text x="0" y="34">`BETWEEN '2026-12-01' AND '2026-12-31'`</text>
<bar x="0" y="58" width="900" height="56" class="gray" />
<text x="0" y="186">`&gt;= '2026-12-01' AND &lt; '2027-01-01'`</text>
<bar x="0" y="210" width="1400" height="56" class="green" />
<path d="M1202 40V330" fill="none" stroke="var(--text)" stroke-width="3" stroke-dasharray="14 12" />
<text x="1226" y="46">Invoice 5006</text>
<text class="ax" x="1226" y="92">2:30 p.m.</text>
<path d="M0 330H1680" fill="none" stroke="var(--text)" stroke-width="3" />
<path d="M400 318V342M900 318V342M1400 318V342" fill="none" stroke="var(--text)" stroke-width="3" />
<text class="ax" x="650" y="388" text-anchor="middle">December 30</text>
<text x="1150" y="388" text-anchor="middle" font-weight="500">December 31</text>
<text class="ax" x="1540" y="388" text-anchor="middle">January 1</text>
[phone]
svg h=392 w=760
<text x="0" y="34">`BETWEEN ... AND '2026-12-31'`</text>
<bar x="0" y="56" width="250" height="56" class="gray" />
<text x="0" y="180">`&lt; '2027-01-01'`</text>
<bar x="0" y="202" width="650" height="56" class="green" />
<path d="M492 62V320" fill="none" stroke="var(--text)" stroke-width="3" stroke-dasharray="14 12" />
<text x="514" y="96">Invoice 5006</text>
<text class="ax" x="514" y="142">2:30 p.m.</text>
<path d="M0 320H760" fill="none" stroke="var(--text)" stroke-width="3" />
<path d="M250 308V332M650 308V332" fill="none" stroke="var(--text)" stroke-width="3" />
<text x="450" y="378" text-anchor="middle" font-weight="500">December 31</text>
<text class="ax" x="112" y="378" text-anchor="middle">December 30</text>
```

<MultipleChoice id="MCQ-ISC-00229">

Bear Co.'s Invoices table holds these rows:

| InvoiceID | Amount | Status |
|---:|---:|---|
| 5001 | 12000 | Paid |
| 5002 | 45000 | Open |
| 5003 | 18000 | Open |
| 5004 | 9500 | Disputed |
| 5005 | 30000 | Open |
| 5006 | 7000 | Open |
| 5007 | 4000 | Open |
| 5008 | 6000 | Open |

An auditor wants the invoices with amounts from \$7,000 to \$18,000, and runs:

```sql
SELECT COUNT(*) AS Invoices, SUM(Amount) AS Total
FROM Invoices
WHERE Amount BETWEEN 7000 AND 18000
```

What total does the query return?

- \$21,500
  > This leaves out both endpoints, as if `BETWEEN` meant greater than 7000 and less than 18000. `BETWEEN` includes both, so invoices 5006 (\$7,000) and 5003 (\$18,000) belong.
- \$28,500
  > This includes \$7,000 but excludes \$18,000, treating `BETWEEN` like the half-open form `>= 7000 AND < 18000` that suits date ranges. `BETWEEN` includes the upper endpoint too.
- \$39,500
  > This includes \$18,000 but excludes \$7,000. `BETWEEN` includes the lower endpoint as well.
- [o] \$46,500
  > `BETWEEN` includes both endpoints, so four invoices qualify: 5001 (\$12,000), 5003 (\$18,000), 5004 (\$9,500), and 5006 (\$7,000).

`BETWEEN x AND y` means greater than or equal to x and less than or equal to y. Four invoices fall in the range: \$12,000 + \$18,000 + \$9,500 + \$7,000 = \$46,500. The query has no status condition, so paid invoice 5001 is included. On amounts, the inclusive endpoints are what the auditor wants. On dates that may carry a time, the same inclusiveness is the trap: the upper endpoint is the first instant of the last day, which is why the half-open form is safer for date ranges.

```drawing
id: FIG-ISC-00200
# Both ends of the range are in it
text: Columns for the eight invoices, from the smallest to the largest. Four are in the range: 5006, $7,000, 5004, $9,500, 5001, $12,000, and 5003, $18,000. Invoices 5007, $4,000, and 5008, $6,000, are below it, and 5005, $30,000, and 5002, $45,000, are above it.
columns h=340 $
- gray 5007 | 4000
- gray 5008 | 6000
- green 5006 | 7000
- green 5004 | 9500
- green 5001 | 12000
- green 5003 | 18000
- gray 5005 | 30000
- gray 5002 | 45000
[phone]
table Invoice | Amount | In the range?
- 5008 | $6,000 | No
- 5006 | 7,000 | __Yes__
- 5004 | 9,500 | Yes
- 5001 | 12,000 | Yes
- 5003 | 18,000 | __Yes__
- 5005 | 30,000 | No
```

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00230">

Bear Co.'s Invoices table holds these rows:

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

Which of the following `WHERE` clauses returns the same rows as `WHERE CustomerID IN (102, 104)`?

- `WHERE CustomerID = 102 AND CustomerID = 104`
  > No row can hold two customer IDs at once, so this returns nothing. `IN` stands for equality tests joined by `OR`, not `AND`.
- `WHERE CustomerID BETWEEN 102 AND 104`
  > `BETWEEN` matches the whole range, both endpoints included, so it also returns customer 103's invoices, 5004 and 5008.
- `WHERE CustomerID NOT IN (101, 103)`
  > This keeps every invoice whose customer is neither 101 nor 103, which includes invoice 5007 for customer 199. Listing what to leave out is not the same as listing what to keep.
- [o] `WHERE CustomerID = 102 OR CustomerID = 104`
  > `IN` matches any value in its list, so it is shorthand for one equality test per value, joined by `OR`.

`IN (102, 104)` returns invoices 5002 and 5005 for customer 102 and 5006 for customer 104, \$82,000 in all. Written out, it is `CustomerID = 102 OR CustomerID = 104`. A range test sweeps in every value between its endpoints, and a `NOT IN` list sweeps in every value not listed, including values nobody expected, such as customer 199. When the population is a known list of values, `IN` states it exactly.

```drawing
id: FIG-ISC-00201
# Only the list names exactly the customers wanted
text: A table. IN (102, 104): 102 and 104. BETWEEN 102 AND 104: 102, 103, and 104. NOT IN (101, 103): 102, 104, and 199.
table `WHERE CustomerID` | Customers returned
- `IN (102, 104)` | __102 and 104__
- `BETWEEN 102 AND 104` | 102, 103, and 104
- `NOT IN (101, 103)` | 102, 104, and 199
[phone]
table Test | Customers
- `IN (102, 104)` | __102, 104__
- `BETWEEN 102 AND 104` | 102, 103, 104
- `NOT IN (101, 103)` | 102, 104, 199
```

</MultipleChoice>

### Missing Values: NULL {/* #missing-values-null */}

**NULL** marks a value that is missing or unknown. It is not zero and not blank text, and it does not behave like an ordinary value. Any comparison with NULL, even `= NULL`, is neither true nor false but unknown, and `WHERE` keeps only rows whose condition is true. Three consequences follow:

- `WHERE CreditLimit < 25000` returns only Kodiak Partners. Sun Bear Sporting, whose limit is unknown, is not returned, even though a missing credit limit is a bigger control concern than a low one.
- `WHERE CreditLimit = NULL` returns **nothing**. A control test written this way to find customers without a credit limit would report no exceptions and look clean.
- `WHERE CreditLimit IS NULL` is the correct test; it returns Sun Bear Sporting. Its opposite is `IS NOT NULL`.

<Picture name="form" />

The same logic catches `<>`. If some invoices had no Status recorded, `WHERE Status <> 'Paid'` would skip them, because NULL is not known to be different from 'Paid'. When a column can be empty, ask what the query does with the empty rows.

<MultipleChoice id="MCQ-ISC-00231">

Bear Co.'s Customers table holds these rows:

| CustomerName | CreditLimit |
|---|---:|
| Polar Inc. | 50000 |
| Grizzly Inc. | 60000 |
| Panda Industries | 30000 |
| Kodiak Partners | 20000 |
| Sun Bear Sporting | NULL |

To list the customers whose credit limit is not more than \$40,000, an analyst runs this query:

```sql
SELECT CustomerName
FROM Customers
WHERE NOT (CreditLimit > 40000)
```

Which customers does the query return?

- [o] Panda Industries and Kodiak Partners
  > Their limits, \$30,000 and \$20,000, make the inner condition false, and `NOT` makes it true. Sun Bear Sporting's NULL makes the inner condition unknown, and `NOT` leaves it unknown.
- Panda Industries, Kodiak Partners, and Sun Bear Sporting
  > This assumes `NOT` turns an unknown result into true. The opposite of unknown is still unknown, and `WHERE` keeps only rows whose condition is true.
- Polar Inc. and Grizzly Inc.
  > These are the customers with limits over \$40,000, the result without `NOT`.
- No customers, because one credit limit is NULL
  > This assumes one unknown value spoils the whole query. `WHERE` tests each row on its own, so the NULL affects only Sun Bear Sporting's row, and the other four customers are tested normally.

A comparison with NULL is unknown, and `NOT` does not change that: not unknown is still unknown. So the query returns Panda Industries and Kodiak Partners and silently leaves out Sun Bear Sporting, the customer with no limit at all, which a credit review most needs to see. Adding `OR CreditLimit IS NULL` brings it in. Whenever a filtered field can be empty, write the test for the empty rows explicitly.

```drawing
id: FIG-ISC-00202
# `NOT` turns a yes into a no, but unknown stays unknown
text: A table. Polar Inc., Limit above $40,000?: Yes; After NOT: No; Returned?: No. Grizzly Inc., Limit above $40,000?: Yes; After NOT: No; Returned?: No. Panda Industries, Limit above $40,000?: No; After NOT: Yes; Returned?: Yes. Kodiak Partners, Limit above $40,000?: No; After NOT: Yes; Returned?: Yes. Sun Bear Sporting, Limit above $40,000?: Unknown; After NOT: Unknown; Returned?: No.
table Customer | Limit above $40,000? | After `NOT` | Returned?
- Polar Inc. | Yes | No | No
- Grizzly Inc. | Yes | No | No
- Panda Industries | No | Yes | Yes
- Kodiak Partners | No | Yes | Yes
- Sun Bear Sporting | Unknown | Unknown | __No__
[phone]
table Customer | Above? | After `NOT`
- Polar | Yes | No
- Grizzly | Yes | No
- Panda | No | __Yes__
- Kodiak | No | __Yes__
- Sun Bear | Unknown | Unknown
```

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00232">

Kodiak Corp.'s Orders table holds these rows. Two orders were saved with no status.

| OrderID | Status | Amount |
|---:|---|---:|
| 801 | Paid | 2200 |
| 802 | Open | 3500 |
| 803 | NULL | 1200 |
| 804 | Disputed | 800 |
| 805 | Open | 1500 |
| 806 | NULL | 2600 |

To total the orders that have not been paid, an analyst runs:

```sql
SELECT SUM(Amount) AS Unpaid
FROM Orders
WHERE Status <> 'Paid'
```

What total does the query return?

- \$0
  > This assumes a NULL anywhere in the column empties the whole result. `WHERE` compares each row with 'Paid' on its own, so the NULLs affect only their own rows.
- \$5,000
  > This keeps only the open orders, as if `<> 'Paid'` meant `= 'Open'`. Disputed order 804 has not been paid either, so it is included.
- [o] \$5,800
  > Orders 802, 804, and 805 have a status known to differ from Paid: \$3,500 + \$800 + \$1,500. For the two NULL rows the comparison is unknown, so `WHERE` drops them.
- \$9,600
  > This counts the two orders with no status as unpaid. A comparison with NULL is unknown, not true, so `WHERE` drops orders 803 and 806.

`<>` keeps the rows whose status is known to differ from Paid. Orders 803 and 806 have a NULL status, so the comparison is unknown and `WHERE` discards them, leaving \$3,500 + \$800 + \$1,500 = \$5,800. The \$3,800 of orders with no status may well be unpaid, and a total of unpaid orders should include them or report them separately: `WHERE Status <> 'Paid' OR Status IS NULL` returns \$9,600.

```drawing
id: FIG-ISC-00203
# Orders with no status drop out of the total
text: A bar. Orders not marked Paid: $9,600: $5,800 (in the total: Open or Disputed) and $3,800 (no status: dropped).
stack max=9600 Orders not marked Paid: $9,600
- green 5800 $5,800 ;; In the total: Open or Disputed
- (hatch) 3800 $3,800 ;; No status: dropped
```

</MultipleChoice>

#### NULL in Calculations and COALESCE {/* #null-in-calculations-and-coalesce */}

NULL also spreads through arithmetic. Any calculation that includes a NULL returns NULL: if Sun Bear Sporting's credit limit is unknown, then so is `CreditLimit - 18000`, and so is `CreditLimit * 1.10`. A query that lists each customer's limit after a planned 10% increase shows NULL for Sun Bear Sporting, with no error, and any later test on the new limit drops the row. Aggregate functions behave differently: `SUM(CreditLimit)` skips the NULL and adds the other four limits, but `CreditLimit + 5000` on Sun Bear's row has no value to add to.

The function **`COALESCE`** replaces a NULL with a value you choose. It returns the first of its arguments that is not NULL, so `COALESCE(CreditLimit, 0)` returns the limit where there is one and 0 where there is not. (SQL Server also offers `ISNULL`, and Oracle `NVL`, for the same job.)

```breakdown
COALESCE(
CreditLimit | the value to use
,
0 | or this, if it is NULL
)
```

That makes a NULL row behave like a known value, which helps or hurts depending on the objective. In a credit review, `WHERE COALESCE(CreditLimit, 0) < 25000` returns Kodiak Partners and Sun Bear Sporting, treating a customer with no limit on file as a customer approved for no credit, which is what the review needs. In a summary, though, `AVG(COALESCE(CreditLimit, 0))` returns \$32,000, the \$160,000 of limits divided by all 5 customers, which mixes a limit nobody set into the average. Replace a NULL only when the replacement means what the procedure needs, and say in the workpapers what was replaced.

<MultipleChoice id="MCQ-ISC-00233">

Panda Industries' SalesLines table holds these rows. A NULL discount means none was keyed for the line.

| LineID | Quantity | UnitPrice | Discount |
|---:|---:|---:|---:|
| 1 | 10 | 100 | 50 |
| 2 | 5 | 200 | NULL |
| 3 | 20 | 50 | 0 |
| 4 | 8 | 125 | 100 |

What does this query return?

```sql
SELECT SUM(Quantity * UnitPrice - Discount) AS NetSales
FROM SalesLines
```

- NULL
  > `SUM` ignores NULLs, so a NULL on one line does not make the total NULL. Only the calculation on line 2 is NULL, and that line drops out of the sum.
- \$1,700
  > This subtracts each discount from the unit price before multiplying, as if the expression read `Quantity * (UnitPrice - Discount)`. Multiplication comes first, so each discount comes off the line total once.
- [o] \$2,850
  > Lines 1, 3, and 4 net to \$950, \$1,000, and \$900. Line 2's calculation includes a NULL discount, so its result is NULL, and `SUM` skips it.
- \$3,850
  > This treats the missing discount as zero, so line 2 adds \$1,000. Arithmetic with NULL returns NULL; it does not ignore the NULL and use the other values.

Each row's expression is computed first, and the results are then summed.

```breakdown
SUM(
Quantity * UnitPrice | the sale before its discount
-
Discount | NULL makes the whole row NULL
)
```

Line 1 is 10 × \$100 - \$50 = \$950, line 3 is 20 × \$50 - \$0 = \$1,000, and line 4 is 8 × \$125 - \$100 = \$900. Line 2 is 5 × \$200 minus an unknown discount, which is unknown, so its result is NULL, and `SUM` ignores it: \$950 + \$1,000 + \$900 = \$2,850. The \$1,000 of sales on line 2 has vanished from the total without an error. `COALESCE(Discount, 0)` inside the expression would bring it back, giving \$3,850, if a missing discount really means no discount.

```drawing
id: FIG-ISC-00204
# One missing discount takes a $1,000 sale with it
text: A table. 1, Sale: $1,000; Discount: $50; Net: $950. 2, Sale: 1,000; Discount: NULL; Net: NULL. 3, Sale: 1,000; Discount: 0; Net: 1,000. 4, Sale: 1,000; Discount: 100; Net: 900. SUM, Net: $2,850.
table Line | Sale | Discount | Net
- 1 | $1,000 | $50 | $950
- 2 | 1,000 | `NULL` | __`NULL`__
- 3 | 1,000 | 0 | 1,000
- 4 | 1,000 | 100 | 900
- (total) `SUM` | | | $2,850
```

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00234">

Bear Co.'s Customers table holds these rows:

| CustomerName | State | CreditLimit |
|---|---|---:|
| Polar Inc. | IL | 50000 |
| Grizzly Inc. | NY | 60000 |
| Panda Industries | CA | 30000 |
| Kodiak Partners | IL | 20000 |
| Sun Bear Sporting | TX | NULL |

What does this query return?

```sql
SELECT AVG(COALESCE(CreditLimit, 0)) AS AverageLimit
FROM Customers
WHERE State <> 'NY'
```

- \$20,000
  > This divides the right total, \$100,000, by all five customers in the table. `WHERE` has already removed Grizzly Inc., so four rows are averaged.
- [o] \$25,000
  > `WHERE` keeps the four customers outside New York, and `COALESCE` turns Sun Bear Sporting's NULL into 0, so the average is \$100,000 ÷ 4.
- \$32,000
  > This averages all five customers with the NULL replaced by 0, \$160,000 ÷ 5, ignoring the `WHERE` clause that leaves out Grizzly Inc.
- \$33,333
  > This is the average without `COALESCE`: `AVG` would skip the NULL and divide \$100,000 by 3. `COALESCE` turns the NULL into a 0, which `AVG` counts.

`WHERE State <> 'NY'` keeps Polar Inc. (\$50,000), Panda Industries (\$30,000), Kodiak Partners (\$20,000), and Sun Bear Sporting (NULL). `COALESCE(CreditLimit, 0)` replaces the NULL with 0 before `AVG` sees it, so all four rows count: \$100,000 ÷ 4 = \$25,000.

```breakdown
AVG(
COALESCE(CreditLimit, 0) | the limit, or 0 if it is NULL
)
```

Without `COALESCE`, `AVG` would ignore Sun Bear Sporting and return \$33,333 (rounded). Which figure is useful depends on the question: \$25,000 is the average credit approved per customer, counting a customer with no limit as approved for nothing, and \$33,333 is the average of the limits on file.

```drawing
id: FIG-ISC-00205
# As a zero, the missing limit pulls the average down
text: Columns for the four customers outside New York, with a line at their average, $25,000. Polar has a limit of $50,000, Panda $30,000, and Kodiak $20,000. Sun Bear's missing limit counts as $0.
svg h=420 w=1500
<column x="10" y="10" width="170" height="300" class="gray" />
<text x="95" y="360" text-anchor="middle">$50,000</text>
<text class="ax" x="95" y="406" text-anchor="middle">Polar</text>
<column x="215" y="130" width="170" height="180" class="gray" />
<text x="300" y="360" text-anchor="middle">$30,000</text>
<text class="ax" x="300" y="406" text-anchor="middle">Panda</text>
<column x="420" y="190" width="170" height="120" class="gray" />
<text x="505" y="360" text-anchor="middle">$20,000</text>
<text class="ax" x="505" y="406" text-anchor="middle">Kodiak</text>
<column x="625" y="310" width="170" height="0" class="green" />
<text x="710" y="360" text-anchor="middle" font-weight="500">$0</text>
<text class="ax" x="710" y="406" text-anchor="middle">Sun Bear</text>
<path d="M0 310H820" fill="none" stroke="var(--text)" stroke-width="3" />
<path d="M0 160H820" fill="none" stroke="var(--text)" stroke-width="3" stroke-dasharray="14 12" />
<text x="840" y="172" font-weight="500">Average: $25,000</text>
[phone]
svg h=362 w=760
<text class="ax" x="0" y="106">Polar</text>
<text x="270" y="106" text-anchor="end">$50,000</text>
<bar x="290" y="66" width="470" height="56" class="gray" />
<text class="ax" x="0" y="180">Panda</text>
<text x="270" y="180" text-anchor="end">$30,000</text>
<bar x="290" y="140" width="282" height="56" class="gray" />
<text class="ax" x="0" y="254">Kodiak</text>
<text x="270" y="254" text-anchor="end">$20,000</text>
<bar x="290" y="214" width="188" height="56" class="gray" />
<text class="ax" x="0" y="328">Sun Bear</text>
<text x="270" y="328" text-anchor="end" font-weight="500">$0</text>
<bar x="290" y="288" width="0" height="56" class="green" />
<path d="M525 50V362" fill="none" stroke="var(--text)" stroke-width="3" stroke-dasharray="14 12" />
<text x="525" y="34" text-anchor="middle" font-weight="500">Average: $25,000</text>
```

</MultipleChoice>

---

## Summarizing with Aggregate Functions {/* #summarizing-with-aggregate-functions */}

### COUNT, SUM, AVG, MIN, and MAX {/* #count-sum-avg-min-and-max */}

An **aggregate function** turns many rows into one value. Every function except `COUNT(*)` **ignores NULLs**, which is usually what you want and occasionally a trap.

```sql db=bear-sales
SELECT COUNT(*)           AS AllRows,
       COUNT(CreditLimit) AS WithLimit,
       SUM(CreditLimit)   AS Total,
       AVG(CreditLimit)   AS Average,
       MIN(CreditLimit)   AS Smallest,
       MAX(CreditLimit)   AS Largest
FROM Customers
```

| AllRows | WithLimit | Total | Average | Smallest | Largest |
|---:|---:|---:|---:|---:|---:|
| 5 | 4 | 160000 | 40000 | 20000 | 60000 |

`COUNT(*)` counts rows, so it finds all 5 customers. `COUNT(CreditLimit)` counts only rows where that column has a value, so it finds 4. The gap between the two is a quick way to measure missing data. `AVG` divides the \$160,000 total by the 4 customers that have a limit, giving \$40,000, not by all 5 (which would give \$32,000). `COUNT(DISTINCT CustomerID)` counts different values: run against Invoices it returns 5, because customer 199 counts too.

```drawing
id: FIG-ISC-00052
# `AVG` divides by the four limits it can see
text: The credit limits of Bear Co.'s five customers: Polar $50,000, Grizzly $60,000, Panda $30,000, Kodiak $20,000, and Sun Bear NULL. AVG skips the NULL and divides the $160,000 total by 4, which gives $40,000. When COALESCE turns the NULL into 0, the average divides by 5 and falls to $32,000.
svg h=476
<column x="10" y="70" width="170" height="300" class="gray" />
<text x="95.0" y="420" text-anchor="middle">Polar</text>
<text class="ax" x="95.0" y="466" text-anchor="middle">$50,000</text>
<column x="215" y="10" width="170" height="360" class="gray" />
<text x="300.0" y="420" text-anchor="middle">Grizzly</text>
<text class="ax" x="300.0" y="466" text-anchor="middle">$60,000</text>
<column x="420" y="190" width="170" height="180" class="gray" />
<text x="505.0" y="420" text-anchor="middle">Panda</text>
<text class="ax" x="505.0" y="466" text-anchor="middle">$30,000</text>
<column x="625" y="250" width="170" height="120" class="gray" />
<text x="710.0" y="420" text-anchor="middle">Kodiak</text>
<text class="ax" x="710.0" y="466" text-anchor="middle">$20,000</text>
<bar x="830" y="326" width="170" height="40" class="hatch" />
<text x="915.0" y="420" text-anchor="middle">Sun Bear</text>
<text x="915.0" y="466" text-anchor="middle" font-weight="500">`NULL`</text>
<path d="M0 370H1030" fill="none" stroke="var(--text)" stroke-width="3" />
<path d="M0 130H1030" fill="none" stroke="var(--green)" stroke-width="5" />
<path d="M0 178H1030" fill="none" stroke="var(--text)" stroke-width="3" stroke-dasharray="14 12" />
<text x="1060" y="136" font-weight="500" fill="var(--green-text)">$40,000</text>
<text x="1216" y="136">`AVG`, over the 4 limits</text>
<text x="1060" y="196" font-weight="500">$32,000</text>
<text x="1216" y="196">With `NULL` as 0, over 5</text>
[phone]
svg h=626 w=760
<column x="0" y="120" width="144" height="400" class="gray" />
<text x="72.0" y="570" text-anchor="middle">Polar</text>
<text class="ax sm" x="72.0" y="616" text-anchor="middle">$50,000</text>
<column x="154" y="40" width="144" height="480" class="gray" />
<text x="226.0" y="570" text-anchor="middle">Grizzly</text>
<text class="ax sm" x="226.0" y="616" text-anchor="middle">$60,000</text>
<column x="308" y="280" width="144" height="240" class="gray" />
<text x="380.0" y="570" text-anchor="middle">Panda</text>
<text class="ax sm" x="380.0" y="616" text-anchor="middle">$30,000</text>
<column x="462" y="360" width="144" height="160" class="gray" />
<text x="534.0" y="570" text-anchor="middle">Kodiak</text>
<text class="ax sm" x="534.0" y="616" text-anchor="middle">$20,000</text>
<bar x="616" y="476" width="144" height="40" class="hatch" />
<text x="688.0" y="570" text-anchor="middle">Sun Bear</text>
<text x="688.0" y="616" text-anchor="middle" font-weight="500">`NULL`</text>
<path d="M0 520H760" fill="none" stroke="var(--text)" stroke-width="3" />
<path d="M0 200H760" fill="none" stroke="var(--green)" stroke-width="5" />
<path d="M0 264H760" fill="none" stroke="var(--text)" stroke-width="3" stroke-dasharray="14 12" />
<text x="760" y="182" text-anchor="end" font-weight="500" fill="var(--green-text)">`AVG`: $40,000</text>
<text x="760" y="310" text-anchor="end">As 0: $32,000</text>
```

<MultipleChoice id="MCQ-ISC-00235">

Kodiak Corp.'s Bonuses table holds these rows. A NULL bonus means the employee's bonus has not been set yet.

| EmployeeID | Department | Bonus |
|---:|---|---:|
| 21 | Sales | 4500 |
| 22 | Sales | NULL |
| 23 | Sales | 1500 |
| 24 | Sales | 0 |
| 25 | Finance | 3000 |

What does this query return?

```sql
SELECT AVG(Bonus) AS AverageBonus
FROM Bonuses
WHERE Department = 'Sales'
```

- \$1,500
  > This treats the NULL as zero and divides \$6,000 by all four Sales rows. `AVG` ignores NULLs, so the missing bonus is left out of the count.
- [o] \$2,000
  > `AVG` ignores the NULL but counts the zero, which is a real value: (\$4,500 + \$1,500 + \$0) ÷ 3 = \$2,000.
- \$2,250
  > This averages the four bonuses in the whole table, \$9,000 ÷ 4, ignoring the `WHERE` clause that limits the query to the Sales department.
- \$3,000
  > This leaves out the zero as well as the NULL, dividing \$6,000 by 2. A zero is a known value, not a missing one, so `AVG` counts it.

`WHERE` keeps the four Sales rows. Aggregate functions other than `COUNT(*)` ignore NULLs, so `AVG` skips employee 22 and averages the other three, including employee 24's zero: \$6,000 ÷ 3 = \$2,000. A NULL means unknown; a zero is a known amount. For the same rows, `COUNT(*)` would return 4 and `COUNT(Bonus)` 3, and that gap is a quick measure of missing data.

```drawing
id: FIG-ISC-00206
# A zero counts in the average, and a `NULL` does not
text: A table. 21, Bonus: $4,500; Employees averaged: 1. 22, Bonus: NULL; Employees averaged: 0. 23, Bonus: 1,500; Employees averaged: 1. 24, Bonus: 0; Employees averaged: 1. Total, Bonus: $6,000; Employees averaged: 3.
table Sales employee | Bonus | Employees averaged
- 21 | $4,500 | 1
- 22 | `NULL` | __0__
- 23 | 1,500 | 1
- 24 | 0 | __1__
- (total) Total | $6,000 | 3
[phone]
table Employee | Bonus | Counted
- 21 | $4,500 | 1
- 22 | `NULL` | __0__
- 23 | 1,500 | 1
- 24 | 0 | __1__
- (total) Total | $6,000 | 3
```

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00236">

Bear Co.'s Invoices table holds these rows, and its Customers table has no customer 199:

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
SELECT COUNT(DISTINCT CustomerID) AS Customers
FROM Invoices
WHERE Amount < 10000
```

- 2
  > This leaves out customer 199, as if the count checked the Customers table. The query reads only Invoices, where 199 is a value like any other.
- [o] 3
  > Four invoices are under \$10,000 (5004, 5006, 5007, and 5008), billed to customers 103, 104, 199, and 103 again, which are three different values.
- 4
  > This counts the four invoices. `DISTINCT` counts each different customer ID once, and customer 103 has two of the invoices.
- 5
  > This is the number of different customers in the whole table. `WHERE` keeps only invoices under \$10,000, and customers 101 and 102 have none.

`WHERE` runs first and keeps invoices 5004 (\$9,500), 5006 (\$7,000), 5007 (\$4,000), and 5008 (\$6,000). `COUNT(DISTINCT CustomerID)` then counts the different customer IDs among them: 103, 104, and 199, or 3. For the same rows, `COUNT(*)` would return 4. Because the count comes from Invoices alone, customer 199 is counted even though it has no master record.

```drawing
id: FIG-ISC-00207
# Two of the four invoices lead to the same customer
text: The four invoices under $10,000 on the left, joined by lines to the customers billed. Invoices 5004, $9,500, and 5008, $6,000, both lead to customer 103, 5006, $7,000, to customer 104, and 5007, $4,000, to customer 199. That makes three customers.
svg h=320 w=1500
<text class="ax" x="16" y="34">Invoices under $10,000</text>
<text class="ax" x="776" y="34">Customers</text>
<path class="gr" d="M0 58H500" />
<path class="gr" d="M760 58H1060" />
<path d="M514 224C630 224 630 160 746 160" fill="none" stroke="var(--line)" stroke-width="4" />
<path d="M514 288C630 288 630 224 746 224" fill="none" stroke="var(--line)" stroke-width="4" />
<path d="M514 96C630 96 630 96 746 96" fill="none" stroke="var(--green)" stroke-width="5" />
<path d="M514 160C630 160 630 96 746 96" fill="none" stroke="var(--green)" stroke-width="5" />
<text x="16" y="109">5004</text>
<text x="484" y="109" text-anchor="end">$9,500</text>
<text x="16" y="173">5008</text>
<text x="484" y="173" text-anchor="end">$6,000</text>
<text x="16" y="237">5006</text>
<text x="484" y="237" text-anchor="end">$7,000</text>
<text x="16" y="301">5007</text>
<text x="484" y="301" text-anchor="end">$4,000</text>
<text x="776" y="109">103</text>
<text x="776" y="173">104</text>
<text x="776" y="237">199</text>
[phone]
svg h=320 w=760
<text class="ax" x="16" y="34">Invoices under $10,000</text>
<text class="ax" x="536" y="34">Customers</text>
<path class="gr" d="M0 58H400" />
<path class="gr" d="M520 58H760" />
<path d="M414 224C460 224 460 160 506 160" fill="none" stroke="var(--line)" stroke-width="4" />
<path d="M414 288C460 288 460 224 506 224" fill="none" stroke="var(--line)" stroke-width="4" />
<path d="M414 96C460 96 460 96 506 96" fill="none" stroke="var(--green)" stroke-width="5" />
<path d="M414 160C460 160 460 96 506 96" fill="none" stroke="var(--green)" stroke-width="5" />
<text x="16" y="109">5004</text>
<text x="384" y="109" text-anchor="end">$9,500</text>
<text x="16" y="173">5008</text>
<text x="384" y="173" text-anchor="end">$6,000</text>
<text x="16" y="237">5006</text>
<text x="384" y="237" text-anchor="end">$7,000</text>
<text x="16" y="301">5007</text>
<text x="384" y="301" text-anchor="end">$4,000</text>
<text x="536" y="109">103</text>
<text x="536" y="173">104</text>
<text x="536" y="237">199</text>
```

</MultipleChoice>

#### Aggregates Over No Rows {/* #aggregates-over-no-rows */}

<Picture name="lost-records" />

When `WHERE` keeps no rows at all, a query with aggregate functions and no `GROUP BY` still returns one row, and the functions disagree about what to put in it. `COUNT` returns 0, because it counted and found nothing. `SUM`, `AVG`, `MIN`, and `MAX` return NULL, because there is nothing to add up, average, or compare. Bear Co. has no void invoices:

```sql db=bear-sales
SELECT COUNT(*) AS VoidCount, SUM(Amount) AS VoidTotal
FROM Invoices
WHERE Status = 'Void'
```

| VoidCount | VoidTotal |
|---:|---:|
| 0 | NULL |

The difference matters when the result is used. A report may show the NULL total as a blank, and a spreadsheet may read it as zero, so an empty result can look like a clean one. Yet a filter that matches nothing is as likely to be wrong, through a misspelled status or a code the system does not use, as right. Before concluding that no such items exist, check the values the column actually holds, with `SELECT DISTINCT Status FROM Invoices`, and confirm that the filter matches them. Arithmetic on the NULL total, such as subtracting it from a general ledger balance, also returns NULL rather than a difference; `COALESCE(SUM(Amount), 0)` returns 0 instead, which is right once the filter is known to be correct.

With `GROUP BY`, an empty input gives a different result again: no rows means no groups, so the query returns no rows at all rather than one row of zeros.

<MultipleChoice id="MCQ-ISC-00237">

The largest of the eight invoices in Bear Co.'s Invoices table is for \$45,000. What does this query return?

```sql
SELECT COUNT(*) AS Invoices, SUM(Amount) AS Total, MAX(Amount) AS Largest
FROM Invoices
WHERE Amount > 50000
```

- [o] One row: 0, NULL, and NULL
  > No invoice exceeds \$50,000, so `COUNT` finds nothing to count and returns 0, while `SUM` and `MAX` have no values to work on and return NULL.
- One row: 0, 0, and 0
  > This treats an empty total as zero. `SUM` and `MAX` return NULL when no rows qualify; only `COUNT` returns 0.
- One row: NULL, NULL, and NULL
  > `COUNT` never returns NULL. Counting no rows gives 0, so it is the one aggregate that reports an empty result as a number.
- No rows, because no invoice qualifies
  > That is what happens when the query has a `GROUP BY`, since no rows form no groups. Without one, aggregate functions always return a single row.

The largest invoice is \$45,000, so `WHERE Amount > 50000` keeps nothing. A query with aggregate functions and no `GROUP BY` still returns one row: `COUNT(*)` reports 0, and `SUM` and `MAX`, which have no values to add or compare, report NULL. A reviewer who sees a blank total should check the count and the filter before concluding that no large invoices exist. Here the result is right, but the same blank would appear if the filter had been mistyped.

```drawing
id: FIG-ISC-00208
# With no rows, only the count has an answer
text: A table. Invoices, What it asks: How many are there?; Answer: 0. Total, What it asks: What do they add up to?; Answer: NULL. Largest, What it asks: Which is the largest?; Answer: NULL.
table Column | What it asks | Answer
- `Invoices` | How many are there? | __0__
- `Total` | What do they add up to? | `NULL`
- `Largest` | Which is the largest? | `NULL`
[phone]
table Column | It asks | Answer
- `Invoices` | How many? | __0__
- `Total` | The sum? | `NULL`
- `Largest` | The largest? | `NULL`
```

</MultipleChoice>

### GROUP BY and HAVING {/* #group-by-and-having */}

<Picture name="sorting" />

`GROUP BY` produces one result row per group instead of one for the whole table. Every column in the `SELECT` list must either be in the `GROUP BY` or sit inside an aggregate function. Standard SQL rejects a query that breaks this rule. A few products accept it, such as SQLite, and MySQL when its `ONLY_FULL_GROUP_BY` setting, on by default, is turned off, and show a value from any one row of each group, which can mislead a reviewer, because the result looks valid.

```sql db=bear-sales
SELECT CustomerID, COUNT(*) AS InvoiceCount, SUM(Amount) AS Total
FROM Invoices
GROUP BY CustomerID
```

| CustomerID | InvoiceCount | Total |
|---:|---:|---:|
| 101 | 2 | 30000 |
| 102 | 2 | 75000 |
| 103 | 2 | 15500 |
| 104 | 1 | 7000 |
| 199 | 1 | 4000 |

`HAVING` filters the groups after they are totaled. Adding `HAVING SUM(Amount) > 20000` keeps only customers 101 (\$30,000) and 102 (\$75,000). `WHERE` could not do this, because when `WHERE` runs (step 2) no totals exist yet.

The two filters are often used together, and the difference between them changes the answer:

```breakdown
WHERE Status = 'Open' | which invoices to add up
GROUP BY CustomerID | a total for each customer
HAVING SUM(Amount) > 20000 | which totals to keep
```

```sql db=bear-sales
SELECT CustomerID, COUNT(*) AS InvoiceCount, SUM(Amount) AS Total
FROM Invoices
WHERE Status = 'Open'
GROUP BY CustomerID
HAVING SUM(Amount) > 20000
```

| CustomerID | InvoiceCount | Total |
|---:|---:|---:|
| 102 | 2 | 75000 |

`WHERE` first removes the paid and disputed invoices, so customer 101's total drops to the \$18,000 still open, and `HAVING` then drops customer 101. The rule of thumb: **`WHERE` filters rows, `HAVING` filters totals.**

```drawing
id: FIG-ISC-00053
# `WHERE` drops invoices, then `HAVING` drops customers
text: Bear Co.'s query one step at a time. FROM starts with 8 invoices that total $131,500. WHERE keeps the 6 that are open, $110,000. GROUP BY collects them into 5 customers, with one total for each. HAVING keeps the 1 customer whose total is over $20,000: customer 102, with $75,000.
svg h=326
<text x="0" y="34">`FROM`</text>
<icon name="file-text" x="28.0" y="70" size="56" />
<icon name="file-text" x="100.0" y="70" size="56" />
<icon name="file-text" x="172.0" y="70" size="56" />
<icon name="file-text" x="244.0" y="70" size="56" />
<icon name="file-text" x="28.0" y="142" size="56" />
<icon name="file-text" x="100.0" y="142" size="56" />
<icon name="file-text" x="172.0" y="142" size="56" />
<icon name="file-text" x="244.0" y="142" size="56" />
<text x="0" y="268" font-weight="500">8 invoices</text>
<text class="ax" x="0" y="316">$131,500</text>
<text x="414" y="34">`WHERE`</text>
<icon name="file-text" x="442.0" y="70" size="56" class="gray" />
<icon name="file-text" x="514.0" y="70" size="56" />
<icon name="file-text" x="586.0" y="70" size="56" />
<icon name="file-text" x="658.0" y="70" size="56" class="gray" />
<icon name="file-text" x="442.0" y="142" size="56" />
<icon name="file-text" x="514.0" y="142" size="56" />
<icon name="file-text" x="586.0" y="142" size="56" />
<icon name="file-text" x="658.0" y="142" size="56" />
<text x="414" y="268" font-weight="500">6 are open</text>
<text class="ax" x="414" y="316">$110,000</text>
<text x="828" y="34">`GROUP BY`</text>
<icon name="user" x="856.0" y="70" size="56" />
<icon name="user" x="928.0" y="70" size="56" />
<icon name="user" x="1000.0" y="70" size="56" />
<icon name="user" x="856.0" y="142" size="56" />
<icon name="user" x="928.0" y="142" size="56" />
<text x="828" y="268" font-weight="500">5 customers</text>
<text class="ax" x="828" y="316">One total for each</text>
<text x="1242" y="34">`HAVING`</text>
<icon name="user" x="1270.0" y="70" size="56" class="gray" />
<icon name="user" x="1342.0" y="70" size="56" class="green" />
<icon name="user" x="1414.0" y="70" size="56" class="gray" />
<icon name="user" x="1270.0" y="142" size="56" class="gray" />
<icon name="user" x="1342.0" y="142" size="56" class="gray" />
<text x="1242" y="268" font-weight="500">1 is over $20,000</text>
<text class="ax" x="1242" y="316">Customer 102: $75,000</text>
[phone]
svg h=880 w=760
<text x="0" y="34">`FROM`</text>
<icon name="file-text" x="25.0" y="64" size="50" />
<icon name="file-text" x="89.0" y="64" size="50" />
<icon name="file-text" x="153.0" y="64" size="50" />
<icon name="file-text" x="217.0" y="64" size="50" />
<icon name="file-text" x="25.0" y="128" size="50" />
<icon name="file-text" x="89.0" y="128" size="50" />
<icon name="file-text" x="153.0" y="128" size="50" />
<icon name="file-text" x="217.0" y="128" size="50" />
<text x="330" y="100" font-weight="500">8 invoices</text>
<text class="ax" x="330" y="148">$131,500</text>
<text x="0" y="264">`WHERE`</text>
<icon name="file-text" x="25.0" y="294" size="50" class="gray" />
<icon name="file-text" x="89.0" y="294" size="50" />
<icon name="file-text" x="153.0" y="294" size="50" />
<icon name="file-text" x="217.0" y="294" size="50" class="gray" />
<icon name="file-text" x="25.0" y="358" size="50" />
<icon name="file-text" x="89.0" y="358" size="50" />
<icon name="file-text" x="153.0" y="358" size="50" />
<icon name="file-text" x="217.0" y="358" size="50" />
<text x="330" y="330" font-weight="500">6 are open</text>
<text class="ax" x="330" y="378">$110,000</text>
<text x="0" y="494">`GROUP BY`</text>
<icon name="user" x="25.0" y="524" size="50" />
<icon name="user" x="89.0" y="524" size="50" />
<icon name="user" x="153.0" y="524" size="50" />
<icon name="user" x="25.0" y="588" size="50" />
<icon name="user" x="89.0" y="588" size="50" />
<text x="330" y="560" font-weight="500">5 customers</text>
<text class="ax" x="330" y="608">One total for each</text>
<text x="0" y="724">`HAVING`</text>
<icon name="user" x="25.0" y="754" size="50" class="gray" />
<icon name="user" x="89.0" y="754" size="50" class="green" />
<icon name="user" x="153.0" y="754" size="50" class="gray" />
<icon name="user" x="25.0" y="818" size="50" class="gray" />
<icon name="user" x="89.0" y="818" size="50" class="gray" />
<text x="330" y="790" font-weight="500">1 is over $20,000</text>
<text class="ax" x="330" y="838">Customer 102: $75,000</text>
```

<MultipleChoice id="MCQ-ISC-00238">

Bear Co.'s Invoices table holds these rows:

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

What does this query return?

```sql
SELECT CustomerID, COUNT(*) AS OpenInvoices, SUM(Amount) AS Total
FROM Invoices
WHERE Status = 'Open'
GROUP BY CustomerID
HAVING COUNT(*) > 1
```

- [o] One row: customer 102
  > `WHERE` keeps the six open invoices, grouping gives customer 102 two of them and every other customer one, and `HAVING` keeps only customer 102, with \$75,000.
- Two rows: customers 102 and 103
  > This counts customer 103's disputed invoice 5004 as open. `WHERE` keeps only invoices whose status is Open, so customer 103 has one open invoice, 5008.
- Three rows: customers 101, 102, and 103
  > These three customers each have two invoices in the whole table. `WHERE` removes the paid and disputed invoices before the groups are counted, so 101 and 103 have one open invoice each.
- Five rows: customers 101, 102, 103, 104, and 199
  > This lists every customer with an open invoice, ignoring `HAVING`, which drops the groups that have only one row.

The clauses run in order: `WHERE` filters rows, `GROUP BY` forms groups from the rows that remain, and `HAVING` filters the groups.

```breakdown
WHERE Status = 'Open' | tests each invoice
GROUP BY CustomerID | makes one group a customer
HAVING COUNT(*) > 1 | tests each group
```

The six open invoices are 5002 and 5005 (customer 102), 5003 (101), 5006 (104), 5007 (199), and 5008 (103). Only customer 102 has more than one, so the result is one row: customer 102, 2 invoices, \$75,000.

```drawing
id: FIG-ISC-00209
# Only one group has more than one open invoice
text: A table. 101, Open invoices: 5003; Count: 1; Returned?: No. 102, Open invoices: 5002 and 5005; Count: 2; Returned?: Yes. 103, Open invoices: 5008; Count: 1; Returned?: No. 104, Open invoices: 5006; Count: 1; Returned?: No. 199, Open invoices: 5007; Count: 1; Returned?: No.
table Customer | Open invoices | Count | Returned?
- 101 | 5003 | 1 | No
- 102 | 5002 and 5005 | __2__ | Yes
- 103 | 5008 | 1 | No
- 104 | 5006 | 1 | No
- 199 | 5007 | 1 | No
[phone]
table Customer | Open | Returned?
- 101 | 1 | No
- 102 | __2__ | Yes
- 103 | 1 | No
- 104 | 1 | No
- 199 | 1 | No
```

</MultipleChoice>

#### NULLs in Groups {/* #nulls-in-groups */}

`GROUP BY` treats NULL differently from `WHERE`. A comparison with NULL is unknown, but when rows are grouped, all the rows with NULL in the grouping column go into **one** group, labeled NULL. (`DISTINCT` works the same way and lists NULL once.) So a summary by status keeps the rows that have no status, which is what an auditor wants, as long as the reader notices the NULL group rather than taking it for a blank line.

Suppose Kodiak Corp.'s Orders table holds six orders, two of them saved with no status, and an analyst summarizes it:

```sql db=kodiak-orders
SELECT Status, COUNT(*) AS Orders, COUNT(Status) AS WithStatus, SUM(Amount) AS Total
FROM Orders
GROUP BY Status
```

| Status | Orders | WithStatus | Total |
|---|---:|---:|---:|
| Disputed | 1 | 1 | 800 |
| Open | 2 | 2 | 5000 |
| Paid | 1 | 1 | 2200 |
| NULL | 2 | 0 | 3800 |

The NULL group holds the two orders with no status, \$1,200 and \$2,600. Inside it the usual rules apply: `COUNT(*)` counts its 2 rows, but `COUNT(Status)` counts 0, because it counts only values that are present. The four groups add up to all 6 orders and \$11,800, so the summary reconciles to the table, which the result of a `WHERE Status <> 'Paid'` filter would not. Where the NULL group appears in a sorted result, first or last, depends on the database.

<MultipleChoice id="MCQ-ISC-00239">

Panda Industries' Expenses table holds these claims. A NULL ApproverID means the claim was paid without a recorded approval.

| ClaimID | ApproverID | Amount |
|---:|---|---:|
| 61 | M12 | 400 |
| 62 | NULL | 950 |
| 63 | M15 | 300 |
| 64 | M12 | 700 |
| 65 | NULL | 1200 |
| 66 | NULL | 250 |

```sql
SELECT ApproverID, COUNT(*) AS Claims, COUNT(ApproverID) AS Approved, SUM(Amount) AS Total
FROM Expenses
GROUP BY ApproverID
```

What does the result show for the claims with no approver?

- No row, because grouping drops NULL values
  > That is how `WHERE` treats a comparison with NULL. `GROUP BY` keeps the NULL rows and collects them into a group of their own.
- Three rows, one for each of claims 62, 65, and 66
  > This assumes each NULL forms its own group because NULL never equals NULL in a comparison. For grouping, all NULLs are collected together.
- [o] One row: NULL, 3, 0, and \$2,400
  > The three claims with no approver form one group. `COUNT(*)` counts its 3 rows, `COUNT(ApproverID)` finds no values to count, and the amounts total \$2,400.
- One row: NULL, 3, 3, and \$2,400
  > The group is right, but `COUNT(ApproverID)` counts only rows where ApproverID has a value, and no row in this group has one.

`GROUP BY` puts all rows with a NULL ApproverID into one group, so the result has three rows: M12 (2 claims, \$1,100), M15 (1 claim, \$300), and NULL (3 claims, \$2,400). Within the NULL group, `COUNT(*)` counts rows and returns 3, while `COUNT(ApproverID)` counts values and returns 0. The NULL group is the finding: \$2,400 of claims were paid with no approval recorded, and a reviewer reading the summary should treat that row as an exception, not as a blank line.

```drawing
id: FIG-ISC-00210
# The claims with no approver share one row
text: A table. M12, Claims: 2; Approved: 2; Total: $1,100. M15, Claims: 1; Approved: 1; Total: 300. NULL, Claims: 3; Approved: 0; Total: 2,400.
table `ApproverID` | `Claims` | `Approved` | `Total`
- M12 | 2 | 2 | $1,100
- M15 | 1 | 1 | 300
- __`NULL`__ | 3 | 0 | 2,400
[phone]
table Approver | Claims | Approved | Total
- M12 | 2 | 2 | $1,100
- M15 | 1 | 1 | 300
- __`NULL`__ | 3 | 0 | 2,400
```

</MultipleChoice>

### Grouping into Categories with CASE {/* #grouping-into-categories-with-case */}

<Picture name="aging-piles" />

Many audit summaries sort rows into categories that no column holds: invoices by size, receivables by age. The **`CASE`** expression builds the category row by row. It tests its `WHEN` conditions in the order written, returns the result of the **first** one that is true, and ignores the rest. If none is true, it returns the `ELSE` value, or NULL when there is no `ELSE`.

```breakdown
CASE
WHEN
Amount >= 20000 | the test for a row
THEN
'Large' | the answer if it passes
ELSE
'Small' | the answer if none does
END
```

```sql db=bear-sales
SELECT CASE WHEN Amount >= 20000 THEN 'Large'
            WHEN Amount >= 10000 THEN 'Medium'
            ELSE 'Small'
       END AS SizeBand,
       COUNT(*) AS Invoices, SUM(Amount) AS Total
FROM Invoices
GROUP BY CASE WHEN Amount >= 20000 THEN 'Large'
              WHEN Amount >= 10000 THEN 'Medium'
              ELSE 'Small'
         END
```

| SizeBand | Invoices | Total |
|---|---:|---:|
| Large | 2 | 75000 |
| Medium | 2 | 30000 |
| Small | 4 | 26500 |

Invoice 5002 (\$45,000) also meets the Medium test, but `CASE` stops at the first true condition, so it is counted once, as Large. The order of the tests matters: with the Medium test written first, every invoice of \$10,000 or more would land in Medium, and the Large band would not appear at all. A comparison with NULL is unknown, not true, so a row with a NULL amount would skip every `WHEN` and fall to the `ELSE`.

<Picture name="calculator-tape" />

Two checks catch most `CASE` errors. Read the bands for overlaps and gaps the objective does not intend, and reconcile the band totals to the source table, here 8 invoices and \$131,500. A row that fits no band, in a `CASE` with no `ELSE`, lands in a NULL group, which the reconciliation shows. `CASE` can also total by condition in one pass: `SUM(CASE WHEN Status = 'Open' THEN Amount ELSE 0 END)` adds only the open amounts, so one query can show open and paid totals side by side.

```drawing
id: FIG-ISC-00054
# Test for Medium first, and nothing is Large
text: The same 8 invoices, $131,500 in all, sorted by two versions of the CASE. With the Large test first, 2 invoices of $75,000 are Large, 2 of $30,000 are Medium, and 4 of $26,500 are Small. With the Medium test first, CASE stops there for every invoice of $10,000 or more, so 4 invoices of $105,000 are Medium, 4 of $26,500 are Small, and none is Large.
stack max=131500 The Large test first
- green 75000 $75,000 ;; Large, 2 invoices
- dark 30000 $30,000 ;; Medium, 2 invoices
- gray 26500 $26,500 ;; Small, 4 invoices
stack max=131500 The Medium test first
- dark 105000 $105,000 ;; Medium, 4 invoices
- gray 26500 $26,500 ;; Small, 4 invoices
```

<MultipleChoice id="MCQ-ISC-00240">

Kodiak Corp.'s analyst ages its open receivables:

| InvoiceID | DaysPastDue | Balance |
|---:|---:|---:|
| 7101 | 0 | 5000 |
| 7102 | 45 | 3000 |
| 7103 | 120 | 8000 |
| 7104 | 30 | 2500 |
| 7105 | 95 | 2200 |
| 7106 | 60 | 1500 |
| 7107 | 20 | 4000 |

```sql
SELECT CASE WHEN DaysPastDue > 30 THEN 'Over 30'
            WHEN DaysPastDue > 90 THEN 'Over 90'
            ELSE 'Current'
       END AS AgeBand,
       SUM(Balance) AS Total
FROM Receivables
GROUP BY CASE WHEN DaysPastDue > 30 THEN 'Over 30'
              WHEN DaysPastDue > 90 THEN 'Over 90'
              ELSE 'Current'
         END
```

How many rows does the result have, and what total does it show for the Over 30 band, respectively?

- [o] 2; \$14,700
  > Every invoice more than 90 days past due is also more than 30, and `CASE` stops at the first true test, so invoices 7102, 7103, 7105, and 7106 all land in Over 30. No row reaches the Over 90 test, so only two bands appear.
- 2; \$17,200
  > This includes invoice 7104, as if `> 30` meant 30 days or more. An invoice exactly 30 days past due fails the test and falls to Current.
- 3; \$4,500
  > This assumes each invoice goes to the band that fits it best, as if the Over 90 test came first. `CASE` takes the first true condition in the order written.
- 3; \$14,700
  > The total is right, but a band that no row reaches does not appear with a zero. `GROUP BY` forms groups only from rows that exist, so the result has no Over 90 row.

`CASE` tests its conditions in order and stops at the first true one. Every invoice more than 30 days past due goes to Over 30, including the two more than 90 days past due: \$3,000 + \$8,000 + \$2,200 + \$1,500 = \$14,700. The other three invoices, including 7104 at exactly 30 days, fall to Current (\$11,500). The Over 90 test is never reached, so the result has two rows, and the report hides \$10,200 of the oldest balances inside a younger band. Testing `> 90` first fixes it: Over 90 \$10,200, Over 30 \$4,500, and Current \$11,500.

```drawing
id: FIG-ISC-00211
# The first test takes everything the second was meant for
text: Questions in order. More than 30 days past due? If yes: Over 30: $14,700. More than 90 days past due? If yes: Over 90: no invoice is left. At the end: Current: $11,500.
fork
- More than 30 days past due? | Yes > Over 30: $14,700
- More than 90 days past due? | Yes > Over 90: no invoice is left
- (end) Current: $11,500
```

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00241">

Bear Co.'s Invoices table holds these rows:

| InvoiceID | Amount | Status |
|---:|---:|---|
| 5001 | 12000 | Paid |
| 5002 | 45000 | Open |
| 5003 | 18000 | Open |
| 5004 | 9500 | Disputed |
| 5005 | 30000 | Open |
| 5006 | 7000 | Open |
| 5007 | 4000 | Open |
| 5008 | 6000 | Open |

An analyst summarizes them:

```sql
SELECT CASE WHEN Status = 'Open' THEN 'Unpaid'
            WHEN Status = 'Paid' THEN 'Collected'
       END AS Category,
       SUM(Amount) AS Total
FROM Invoices
GROUP BY CASE WHEN Status = 'Open' THEN 'Unpaid'
              WHEN Status = 'Paid' THEN 'Collected'
         END
```

Where does disputed invoice 5004 appear in the result?

- In the Unpaid row, which totals \$119,500
  > A disputed invoice has not been paid, but `CASE` tests for the exact value Open, and Disputed does not match it. The Unpaid row holds only the six open invoices, \$110,000.
- In the Collected row, which totals \$21,500
  > This assumes a row that fits no condition takes the last result listed. With no `ELSE`, such a row gets NULL.
- Nowhere, because `CASE` drops rows that fit no `WHEN`
  > `CASE` only computes a value; it never removes rows, as `WHERE` does. A row that fits no condition stays in the result with a NULL category.
- [o] In a NULL row, which totals \$9,500
  > Invoice 5004 matches neither `WHEN`, and the expression has no `ELSE`, so its category is NULL, and `GROUP BY` puts it in a NULL group of its own.

With no `ELSE`, `CASE` returns NULL for any row that meets none of its conditions. The result has three rows: Unpaid (\$110,000), Collected (\$12,000), and NULL (\$9,500, invoice 5004). The totals still reconcile to the table's \$131,500, which is how a reviewer would notice the third row, but a report that labels only the Unpaid and Collected lines leaves the disputed receivable out of both. Testing `Status IN ('Open', 'Disputed')` for Unpaid, or adding an `ELSE` that names the leftover rows, fixes the summary.

```drawing
id: FIG-ISC-00212
# The disputed invoice is in the total, under no name
text: A bar. The three rows add up to $131,500: $110,000 (Unpaid), $12,000 (Collected) and $9,500 (NULL).
stack max=131500 The three rows add up to $131,500
- gray 110000 $110,000 ;; Unpaid
- gray 12000 $12,000 ;; Collected
- green 9500 $9,500 ;; `NULL`
```

</MultipleChoice>

---

## Summary {/* #summary */}

| Topic | Key Point |
|---|---|
| The basics | `SELECT` picks the columns, `FROM` the table, and `WHERE` the rows; text and dates go in single quotes; a database reports a query it cannot run, never one that asks the wrong question |
| The task | Read a query and decide whether the data it returns is relevant (the right population) and complete (nothing missing) |
| Processing order | `FROM` and `JOIN`, `WHERE`, `GROUP BY`, `HAVING`, `SELECT`, `DISTINCT`, `ORDER BY`; rows are lost in the first four |
| `AND` and `OR` | `AND` is evaluated first; check for missing parentheses |
| `BETWEEN` | Includes both endpoints; on dates that carry a time, the last day can be lost, so prefer `< next day` |
| `LIKE` | `%` matches any number of characters, `_` exactly one; relies on coding conventions |
| NULL | Comparisons with NULL are never true; use `IS NULL`; aggregates other than `COUNT(*)` ignore NULLs |
| `WHERE` vs. `HAVING` | `WHERE` filters rows before grouping; `HAVING` filters totals after grouping |

---

## Practice Questions {/* #practice-questions */}

Questions 1, 2, and 5 use the sample Customers and Invoices tables. Question 4 uses the names in the Vendors table from [String Functions](./sql-joins-and-query-review.md#string-functions): Honey Supply LLC, Den Builders, Salmon Logistics, and Cub Consulting.

1. {/* #PRB-ISC-00024 */} What does this query return?

   ```sql
   SELECT CustomerID, SUM(Amount) AS OpenTotal
   FROM Invoices
   WHERE Status = 'Open'
   GROUP BY CustomerID
   HAVING SUM(Amount) > 10000
   ```

2. {/* #PRB-ISC-00025 */} An auditor wants every 2026 invoice that has not been paid. The query uses `WHERE Status = 'Open' AND InvoiceDate BETWEEN '2026-01-01' AND '2026-12-31'`. Is the data set relevant and complete?

3. {/* #PRB-ISC-00026 */} `SELECT COUNT(*) FROM JournalEntries` returns 1,000, and `SELECT COUNT(ApprovedBy) FROM JournalEntries` returns 940. What do the 60 missing entries represent, and how would you list them?

4. {/* #PRB-ISC-00027 */} Which vendor names match `VendorName LIKE '_e%'`?

5. {/* #PRB-ISC-00028 */} What does this query return, and what did its author probably intend?

   ```sql
   SELECT CustomerName, State, CreditLimit
   FROM Customers
   WHERE State = 'IL' OR State = 'NY' AND CreditLimit > 40000
   ```

:::tip[Answers]

1. Customer 101 with \$18,000 and customer 102 with \$75,000. `WHERE` keeps the six open invoices; grouping gives 101: \$18,000, 102: \$75,000, 103: \$6,000, 104: \$7,000, and 199: \$4,000; `HAVING` keeps the two totals over \$10,000.

2. **Not complete.** A disputed invoice has not been paid, but `Status = 'Open'` excludes it, so invoice 5004 (\$9,500) is missing. Use `Status IN ('Open', 'Disputed')`, or `Status <> 'Paid'` if no status is ever blank. If InvoiceDate stores a time, also replace the `BETWEEN` with `InvoiceDate < '2027-01-01'` so that December 31 is captured in full.

3. They are entries with no approver recorded: `COUNT(ApprovedBy)` skips NULLs, while `COUNT(*)` counts every row. List them with `SELECT * FROM JournalEntries WHERE ApprovedBy IS NULL`, then find out whether they were posted without approval or the approval was not captured.

4. **Den Builders** only. `_` matches exactly one character (the D) and the next character must be e. The second letters of the other names are o, a, and u.

5. Because `AND` is evaluated first, the condition means `State = 'IL' OR (State = 'NY' AND CreditLimit > 40000)`, so it returns Polar Inc. (IL, \$50,000), Grizzly Inc. (NY, \$60,000), and **Kodiak Partners** (IL, \$20,000). The author probably wanted Illinois or New York customers with limits over \$40,000, which is `WHERE State IN ('IL', 'NY') AND CreditLimit > 40000` and returns only Polar Inc. and Grizzly Inc.

:::

## Review Questions {/* #review-questions */}

These questions review the whole chapter. Some combine rules from more than one section.

<MultipleChoice id="MCQ-ISC-00242">

Bear Co.'s Invoices table holds these rows:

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

What is the first row of this query's result?

```sql
SELECT CustomerID, SUM(Amount) AS Total
FROM Invoices
GROUP BY CustomerID
ORDER BY Total DESC
```

- [o] Customer 102, with \$75,000
  > `ORDER BY` runs after `SELECT` has computed and named the totals, so it can sort on the alias. Customer 102's \$75,000 is the largest.
- Customer 199, with \$4,000
  > This is the smallest total, which would come first in an ascending sort. `DESC` puts the largest first.
- Customer 101, with \$30,000
  > This is the lowest customer number, the order the rows might come back in without a sort. `ORDER BY Total DESC` sorts on the totals, not the IDs.
- An error, because the alias `Total` does not exist yet
  > An alias cannot be used in `WHERE`, which runs before `SELECT`. `ORDER BY` runs last, after the alias exists.

Processing order explains the result. `GROUP BY` forms one group per customer, `SELECT` computes and names each total, and `ORDER BY`, the last step, sorts on that name: 102 (\$75,000), 101 (\$30,000), 103 (\$15,500), 104 (\$7,000), and 199 (\$4,000). The same alias in a `WHERE` clause would fail, because `WHERE` runs before the totals exist; a filter on the total belongs in `HAVING`, written with the aggregate itself.

```drawing
id: FIG-ISC-00213
# The customers, sorted by their totals
text: Columns for the total of each customer's invoices, in the order of the result: 102, $75,000, then 101, $30,000, 103, $15,500, 104, $7,000, and 199, $4,000.
columns h=340 $
- green 102 | 75000
- gray 101 | 30000
- gray 103 | 15500
- gray 104 | 7000
- gray 199 | 4000
```

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00243">

Bear Co.'s Customers table holds these rows:

| CustomerName | CreditLimit |
|---|---:|
| Polar Inc. | 50000 |
| Grizzly Inc. | 60000 |
| Panda Industries | 30000 |
| Kodiak Partners | 20000 |
| Sun Bear Sporting | NULL |

What does this query return for Customers and Limits, respectively?

```sql
SELECT COUNT(*) AS Customers, SUM(CreditLimit) AS Limits
FROM Customers
WHERE CustomerName NOT LIKE '%Inc.'
```

- 2; \$50,000
  > The total is right, but `COUNT(*)` counts rows, including Sun Bear Sporting's, whose credit limit is NULL. Only `COUNT(CreditLimit)` would skip it.
- 2; \$110,000
  > These are Polar Inc. and Grizzly Inc., the names that end in "Inc.", which is the result of `LIKE` without `NOT`.
- 3; NULL
  > The count is right, but `SUM` ignores NULLs, so Sun Bear Sporting's missing limit does not make the total NULL.
- [o] 3; \$50,000
  > `NOT LIKE '%Inc.'` keeps Panda Industries, Kodiak Partners, and Sun Bear Sporting. `COUNT(*)` counts all three rows, and `SUM` adds \$30,000 + \$20,000, skipping the NULL.

`'%Inc.'` matches names that end in "Inc.", Polar Inc. and Grizzly Inc., so `NOT LIKE` keeps the other three customers.

```breakdown
CustomerName NOT LIKE
'% | anything, or nothing
Inc.' | then these letters, at the end
```

`COUNT(*)` counts rows whatever their values, giving 3, while `SUM(CreditLimit)` adds only the values present: \$30,000 + \$20,000 = \$50,000. The pairing hides something a reviewer should notice: one of the three customers counted has no limit at all, which `COUNT(CreditLimit)`, returning 2, would reveal.

```drawing
id: FIG-ISC-00214
# Three customers are counted, and only two have a limit
text: A table. Panda Industries, Counted: 1; Limit: $30,000. Kodiak Partners, Counted: 1; Limit: 20,000. Sun Bear Sporting, Counted: 1; Limit: NULL. Result, Counted: 3; Limit: $50,000.
table Name does not end in Inc. | Counted | Limit
- Panda Industries | 1 | $30,000
- Kodiak Partners | 1 | 20,000
- Sun Bear Sporting | __1__ | __`NULL`__
- (total) Result | 3 | $50,000
[phone]
table Customer | Counted | Limit
- Panda | 1 | $30,000
- Kodiak | 1 | 20,000
- Sun Bear | __1__ | __`NULL`__
- (total) Result | 3 | $50,000
```

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00244">

Kodiak Corp.'s Orders table holds six orders with these statuses: Paid, Open, NULL, Disputed, Open, and NULL. How many rows does `SELECT DISTINCT Status FROM Orders` return, and what does `SELECT COUNT(DISTINCT Status) FROM Orders` return, respectively?

- 3; 3
  > The count is right, but `DISTINCT` in a `SELECT` list keeps NULL as a value of its own, listed once, so the list has four rows.
- 3; 4
  > This reverses the two rules. The list of distinct values includes NULL once, while `COUNT` skips NULLs even when it counts distinct values.
- [o] 4; 3
  > `SELECT DISTINCT` lists Paid, Open, Disputed, and NULL. `COUNT(DISTINCT Status)`, like every aggregate other than `COUNT(*)`, ignores NULLs, so it counts the three statuses that are present.
- 4; 4
  > The list is right, but `COUNT(DISTINCT Status)` ignores NULLs. It counts only values that are present.

`DISTINCT` removes repeated output rows and treats all NULLs as one value, so the list has four rows: Paid, Open, Disputed, and a NULL. `COUNT(DISTINCT Status)` counts the different values that are present and skips NULLs, so it returns 3. The difference of one is the signal that some orders have no status at all. `COUNT(*)` would return 6 and `COUNT(Status)` 4, a gap of two orders with no status.

```drawing
id: FIG-ISC-00215
# The list shows the `NULL`, and the count skips it
text: A table. Paid, DISTINCT lists: 1; COUNT(DISTINCT) counts: 1. Open, twice, DISTINCT lists: 1; COUNT(DISTINCT) counts: 1. Disputed, DISTINCT lists: 1; COUNT(DISTINCT) counts: 1. NULL, twice, DISTINCT lists: 1; COUNT(DISTINCT) counts: 0. Result, DISTINCT lists: 4; COUNT(DISTINCT) counts: 3.
table Status | `DISTINCT` lists | `COUNT(DISTINCT)` counts
- Paid | 1 | 1
- Open, twice | 1 | 1
- Disputed | 1 | 1
- `NULL`, twice | 1 | __0__
- (total) Result | 4 | 3
[phone]
table Status | Listed | Counted
- Paid | 1 | 1
- Open, twice | 1 | 1
- Disputed | 1 | 1
- `NULL`, twice | 1 | __0__
- (total) Result | 4 | 3
```

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00245">

Bear Co.'s Invoices table holds these rows:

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

Under standard SQL, which of these queries fails with an error?

- [o] `SELECT CustomerID, Status, SUM(Amount) FROM Invoices GROUP BY CustomerID`
  > Status is neither in the `GROUP BY` nor inside an aggregate. Customer 101 has a paid and an open invoice, and customer 103 a disputed and an open one, so each of their result rows has no single status to show.
- `SELECT Status, COUNT(*) FROM Invoices GROUP BY Status`
  > Status is the grouping column and `COUNT(*)` is an aggregate, so each output column has one value per group: Paid 1, Open 6, and Disputed 1.
- `SELECT COUNT(*), SUM(Amount) FROM Invoices WHERE Amount > 10000`
  > A query may use aggregates with no `GROUP BY`; the whole filtered table is then one group, and the result is one row: 4 invoices totaling \$105,000.
- `SELECT CustomerID, SUM(Amount) FROM Invoices WHERE Status = 'Open' GROUP BY CustomerID`
  > CustomerID is grouped and Amount is summed, so the query is valid. The `WHERE` clause filters rows before grouping, as it may.

Every column in a grouped query's `SELECT` list must either appear in the `GROUP BY` or sit inside an aggregate function, because the result has one row per group and each column must have one value for that row. Grouping by CustomerID gives customer 101 one row, but its invoices carry two statuses, Paid and Open, as customer 103's carry Disputed and Open, so the database cannot choose and rejects the query. (SQLite, and MySQL with `ONLY_FULL_GROUP_BY` off, would instead run it and show the status of any one of each customer's invoices, a result that looks valid but is not.) Adding Status to the `GROUP BY` would make it valid, with one row for each combination of customer and status.

```drawing
id: FIG-ISC-00216
# One row has room for one status, and customer 101 has two
text: A table. Invoice 5001, Status: Paid; Amount: $12,000. Invoice 5003, Status: Open; Amount: 18,000. Its one row, Status: Which one?; Amount: $30,000.
table Customer 101 | Status | Amount
- Invoice 5001 | Paid | $12,000
- Invoice 5003 | Open | 18,000
- (total) Its one row | __=yellow Which one?__ | $30,000
```

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00246">

Bear Co.'s Customers table holds these rows:

| CustomerName | CreditLimit |
|---|---:|
| Polar Inc. | 50000 |
| Grizzly Inc. | 60000 |
| Panda Industries | 30000 |
| Kodiak Partners | 20000 |
| Sun Bear Sporting | NULL |

What does this query return?

```sql
SELECT CASE WHEN CreditLimit >= 40000 THEN 'High'
            WHEN CreditLimit < 40000 THEN 'Low'
            ELSE 'None'
       END AS LimitBand,
       COUNT(*) AS Customers
FROM Customers
GROUP BY CASE WHEN CreditLimit >= 40000 THEN 'High'
              WHEN CreditLimit < 40000 THEN 'Low'
              ELSE 'None'
         END
```

- High 2 and Low 3
  > This treats Sun Bear Sporting's NULL limit as zero, which is less than \$40,000. A comparison with NULL is unknown, so the Low test is not true for it.
- [o] High 2, Low 2, and None 1
  > For Sun Bear Sporting, both comparisons with its NULL limit are unknown, not true, so `CASE` falls through to the `ELSE`.
- High 2 and Low 2
  > This drops Sun Bear Sporting, as `WHERE` drops a row whose condition is unknown. `CASE` keeps every row and gives this one its `ELSE` value.
- High 2, Low 2, and NULL 1
  > This is what the query would show without an `ELSE`. Here the `ELSE` gives the row the label None.

`CASE` tests each customer's limit in order. Polar Inc. (\$50,000) and Grizzly Inc. (\$60,000) are High; Panda Industries (\$30,000) and Kodiak Partners (\$20,000) are Low. Sun Bear Sporting's NULL makes both comparisons unknown, and `CASE` treats unknown as not true, so the row reaches the `ELSE` and is labeled None.

```breakdown
CASE
WHEN CreditLimit >= 40000 | unknown for a NULL
WHEN CreditLimit < 40000 | unknown for a NULL

ELSE 'None' | what is left, NULLs included
END
```

The two tests look as if they cover every possible limit, yet a third band appears. The bands total 5 customers, which reconciles to the table.

```drawing
id: FIG-ISC-00217
# A missing limit fails both tests and lands in `ELSE`
text: A table. Polar Inc., $40,000 or more?: Yes; Band: High. Grizzly Inc., $40,000 or more?: Yes; Band: High. Panda Industries, $40,000 or more?: No; Less than $40,000?: Yes; Band: Low. Kodiak Partners, $40,000 or more?: No; Less than $40,000?: Yes; Band: Low. Sun Bear Sporting, $40,000 or more?: Unknown; Less than $40,000?: Unknown; Band: None.
table Customer | $40,000 or more? | Less than $40,000? | Band
- Polar Inc. | Yes | | High
- Grizzly Inc. | Yes | | High
- Panda Industries | No | Yes | Low
- Kodiak Partners | No | Yes | Low
- Sun Bear Sporting | Unknown | Unknown | __None__
[phone]
table Customer | Limit | Band
- Polar | $50,000 | High
- Grizzly | 60,000 | High
- Panda | 30,000 | Low
- Kodiak | 20,000 | Low
- Sun Bear | `NULL` | __None__
```

</MultipleChoice>
