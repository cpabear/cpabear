---
uid: isc-normalization-and-database-review
description: "First, second, and third normal form, and how to review the structure of a database. Free ISC chapter with practice questions."
---

# Normalization and Database Review

<Picture name="two-address-books" />

A database can declare every integrity rule and document every field in its dictionary and still store the same fact in several places. When it does, the copies drift apart: a customer's credit limit is raised on one row but not on another, and the database gives two answers to one question. **Normalization** is the discipline of table design that prevents this. It is the third of the three tests in the ISC blueprint task, at the **Application** skill level: "Examine a relational database's structure to determine whether it applies data integrity rules, uses a data dictionary, and normalizes the data." The AUD blueprint also lists normalization among the components of a relational database that a candidate should be able to explain, at the **Remembering and Understanding** level.

This chapter builds on [Relational Databases](./relational-databases.md), which covers tables, keys, relationships, the data integrity rules, and the data dictionary. It starts with the anomalies that redundant data causes and the first three normal forms that remove them, then shows when redundancy is deliberate and acceptable and how to judge dependencies from a few sample rows. It then combines normalization with the other two tests in a checklist for examining a database's structure, applies the checklist to Polar Inc.'s purchasing database, which has six planted problems, and closes with practice questions.

The examples use Bear Co.'s sales database from [The Sample Database](./relational-databases.md#the-sample-database). Bear Co., a wholesaler of camping gear, records its sales in four related tables:

| Table | Primary key | Other fields |
|---|---|---|
| Customers | CustomerID | CustomerName, State, CreditLimit |
| Invoices | InvoiceID | CustomerID (a foreign key to Customers), InvoiceDate, Amount, Status |
| Products | ProductID | ProductName, ListPrice |
| InvoiceLines | InvoiceID and ProductID, each a foreign key | Quantity, UnitPrice |

InvoiceLines records each product on each invoice, with the quantity sold and the price charged. The normalization section shows how this design follows from the single spreadsheet Bear used before it.

---

## Normalization {/* #normalization */}

<Picture name="each-thing-one-drawer" />

**Normalization** organizes fields into tables so that each fact is stored in exactly one place. It works by finding fields that describe something other than the record they sit in and moving them to a table of their own. Each **normal form** removes one kind of misplaced field, and the test to remember is the old one: every non-key field must depend on *the key, the whole key, and nothing but the key*.

### Anomalies: Why Normalize {/* #anomalies-why-normalize */}

Before its current system, Bear Co. tracked sales in a spreadsheet with one row per invoice. These are the rows for four invoices (the dates and statuses are left out to save space):

| InvoiceID | CustomerID | CustomerName | CreditLimit | Items |
|---:|---:|---|---:|---|
| 5001 | 101 | Polar Inc. | 40000 | 201 Trail Tent, 20 at \$400; 203 Camp Stove, 50 at \$80 |
| 5002 | 102 | Grizzly Inc. | 60000 | 201 Trail Tent, 60 at \$400; 202 Sleeping Bag, 140 at \$150 |
| 5003 | 101 | Polar Inc. | 50000 | 201 Trail Tent, 30 at \$400; 202 Sleeping Bag, 40 at \$150 |
| 5006 | 104 | Kodiak Partners | 20000 | 202 Sleeping Bag, 20 at \$150; 203 Camp Stove, 50 at \$80 |

Storing everything in one table invites three kinds of **anomaly**:

- **Update anomaly.** A fact stored on several rows must be changed on all of them. Polar Inc.'s credit limit was raised from \$40,000 to \$50,000, and only the newer row shows it, so the file now gives two answers.
- **Insert anomaly.** A fact cannot be recorded until an unrelated fact exists. Sun Bear Sporting, an approved customer with no invoices yet, has no row to hold its credit limit.
- **Delete anomaly.** Deleting one fact destroys another. Delete invoice 5006, Kodiak Partners' only invoice, because it was voided, and the file no longer knows that Kodiak exists.

```drawing
id: FIG-ISC-00043
# One table for two kinds of facts fails in three ways
text: Rows of Bear Co.'s spreadsheet, each with an invoice number and a customer. Update: invoices 5001 and 5003 are both Polar Inc.'s, with credit limits of $40,000 and $50,000, so one customer has two limits. Insert: Sun Bear Sporting has no invoice yet, so there is no row for it. Delete: voiding invoice 5006, Kodiak Partners' only one, removes the customer too.
svg h=296
<text x="0" y="34" font-weight="500">Update</text><rect x="0" y="64" width="120" height="76" fill="var(--track)" /><rect x="126" y="64" width="374" height="76" fill="var(--track)" /><text x="20" y="115">5001</text><text x="148" y="115">Polar Inc., $40,000</text><rect x="0" y="146" width="120" height="76" fill="var(--track)" /><rect x="126" y="146" width="374" height="76" fill="var(--tint)" /><text x="20" y="197">5003</text><text x="148" y="197">Polar Inc., $50,000</text><text x="0" y="274" class="ax">Two limits for one customer</text>
<text x="590" y="34" font-weight="500">Insert</text><rect x="590" y="64" width="120" height="76" fill="var(--track)" /><rect x="716" y="64" width="374" height="76" fill="var(--track)" /><text x="738" y="115">Sun Bear Sporting</text><text x="590" y="192" class="ax"><tspan x="590">No invoice yet, so there</tspan><tspan x="590" dy="46">is no row to put it on</tspan></text>
<text x="1180" y="34" font-weight="500">Delete</text><rect x="1180" y="64" width="120" height="76" fill="var(--track)" /><rect x="1306" y="64" width="374" height="76" fill="var(--track)" /><text x="1200" y="115">5006</text><text x="1328" y="115">Kodiak Partners</text><path d="M1180 102H1680" fill="none" stroke="var(--text)" stroke-width="4" /><text x="1180" y="192" class="ax"><tspan x="1180">Void the only invoice,</tspan><tspan x="1180" dy="46">and the customer goes too</tspan></text>
[phone]
svg h=800 w=760
<text x="0" y="34" font-weight="500">Update</text><rect x="0" y="64" width="140" height="76" fill="var(--track)" /><rect x="146" y="64" width="494" height="76" fill="var(--track)" /><text x="20" y="115">5001</text><text x="168" y="115">Polar Inc., $40,000</text><rect x="0" y="146" width="140" height="76" fill="var(--track)" /><rect x="146" y="146" width="494" height="76" fill="var(--tint)" /><text x="20" y="197">5003</text><text x="168" y="197">Polar Inc., $50,000</text><text x="0" y="270" class="ax">Two limits for one customer</text>
<text x="0" y="360" font-weight="500">Insert</text><rect x="0" y="390" width="140" height="76" fill="var(--track)" /><rect x="146" y="390" width="494" height="76" fill="var(--track)" /><text x="168" y="441">Sun Bear Sporting</text><text x="0" y="514" class="ax">No invoice yet, so no row</text>
<text x="0" y="604" font-weight="500">Delete</text><rect x="0" y="634" width="140" height="76" fill="var(--track)" /><rect x="146" y="634" width="494" height="76" fill="var(--track)" /><text x="20" y="685">5006</text><text x="168" y="685">Kodiak Partners</text><path d="M0 672H640" fill="none" stroke="var(--text)" stroke-width="4" /><text x="0" y="758" class="ax">Void the invoice, lose the customer</text>
```

<MultipleChoice id="MCQ-ISC-00198">

Grizzly Inc. kept consulting billings in a single table with one row per billing, which repeated the client's name, address, and payment terms. When a clerk deleted a new client's only billing, the client's address and payment terms were lost too. Which of the following problems does this illustrate?

- An update anomaly
  > An update anomaly arises when a fact stored on several rows is changed on some of them but not all. Here a fact was lost through a deletion.
- An insert anomaly
  > An insert anomaly arises when a fact cannot be recorded until an unrelated fact exists, such as a client with no billings yet. Here the client's details were recorded and then lost.
- [o] A delete anomaly
  > Deleting one fact, the billing, also destroyed other facts, the client's details, because the client had no record of its own apart from its billings.
- An orphan record
  > An orphan is a child record whose foreign key points to a parent that does not exist. Nothing here is left pointing to a missing parent; the client's details are simply gone.

Storing facts about different things in one table invites three anomalies: update (a fact repeated on several rows changed in only some), insert (a fact that cannot be recorded until an unrelated one exists), and delete (removing one fact destroys another). Grizzly's table holds facts about clients and facts about billings, so deleting the client's only billing deleted the client too. Normalizing fixes it: the client's details move to a Clients table keyed by a client ID, which stays in the billings table as a foreign key, and canceling a billing leaves the client in Clients.

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00199">

Polar Inc. tracks consulting work in a single table with one row per engagement, which repeats the client's name, contact person, and billing address. Until a new client's first engagement starts, there is nowhere to record its billing address. Which of the following problems does this illustrate?

- An update anomaly
  > An update anomaly arises when a fact stored on several rows is changed on some of them but not all. Nothing has been changed here.
- [o] An insert anomaly
  > The client's details can be recorded only on an engagement row, so a fact about the client cannot be stored until an unrelated fact, an engagement, exists.
- A delete anomaly
  > A delete anomaly arises when removing one fact destroys another. Nothing has been deleted; the address cannot be entered in the first place.
- A referential integrity violation
  > Referential integrity concerns foreign keys that point to missing parents. The table has no client table to point to at all, which is the design flaw behind the anomaly.

Storing facts about two kinds of things in one table invites update, insert, and delete anomalies. Polar's table stores client facts only on engagement rows, so a client with no engagement has nowhere to go. Normalizing fixes it: a Clients table keyed by a client ID holds each client's name, contact, and address once, and the engagements table carries the client ID as a foreign key, so a client can be recorded the day it signs.

</MultipleChoice>

### First Normal Form {/* #first-normal-form */}

<Picture name="one-cell-one-item" />

A table is in **first normal form (1NF)** when every field holds a single, atomic value, there are no repeating groups, and each row is identified by a key. The Items column holds several products in one cell. Numbered columns such as Product1, Qty1, Product2, Qty2 are the same problem in another shape: the third product has nowhere to go. The fix is one row per invoice line, identified by the composite key (InvoiceID, ProductID):

| InvoiceID | ProductID | ProductName | Quantity | UnitPrice | CustomerID | CustomerName | CreditLimit |
|---:|---:|---|---:|---:|---:|---|---:|
| 5001 | 201 | Trail Tent | 20 | 400 | 101 | Polar Inc. | 40000 |
| 5001 | 203 | Camp Stove | 50 | 80 | 101 | Polar Inc. | 40000 |
| 5002 | 201 | Trail Tent | 60 | 400 | 102 | Grizzly Inc. | 60000 |
| 5002 | 202 | Sleeping Bag | 140 | 150 | 102 | Grizzly Inc. | 60000 |
| 5003 | 201 | Trail Tent | 30 | 400 | 101 | Polar Inc. | 50000 |
| 5003 | 202 | Sleeping Bag | 40 | 150 | 101 | Polar Inc. | 50000 |
| 5006 | 202 | Sleeping Bag | 20 | 150 | 104 | Kodiak Partners | 20000 |
| 5006 | 203 | Camp Stove | 50 | 80 | 104 | Kodiak Partners | 20000 |

The table can now be queried, but the redundancy is worse: Polar Inc.'s name and credit limit appear on four rows, and Trail Tent on three.

<MultipleChoice id="MCQ-ISC-00200">

Kodiak Corp.'s Vendors table has the fields VendorID (the primary key), VendorName, Phone1, Phone2, and Phone3. Some vendors have four or more phone numbers, and clerks have started typing two numbers, separated by a comma, into Phone3. Which of the following changes brings the design into first normal form?

- Adding Phone4 and Phone5 fields to Vendors
  > More numbered columns enlarge the repeating group rather than remove it. The sixth number still has nowhere to go, and every search must read five columns.
- Widening Phone3 so it can hold a list of numbers
  > A list in one field is a value that is not atomic, the very thing first normal form forbids. Finding one number in the list becomes a text search.
- Moving the three phone fields to a one-to-one table
  > A one-to-one table with the same three columns moves the repeating group without removing it.
- [o] A VendorPhones table with one row per phone number
  > One row for each number, keyed by VendorID and the number, holds any count of numbers in a single column, with every field atomic.

First normal form requires each field to hold one atomic value and the table to have no repeating groups. Phone1, Phone2, and Phone3 are a repeating group, and the comma-separated entries in Phone3 have already broken the one-value rule. The fix moves the phones to a child table, VendorPhones (VendorID, PhoneNumber), with VendorID a foreign key to Vendors. Any number of phones then fits, and a fraud test that compares vendor phone numbers with employee phone numbers reads one column.

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00201">

An analyst reviews four tables in Panda Industries' HR database. Which of the following tables violates first normal form?

- A Departments table keyed by DepartmentID, with DepartmentName and ManagerID
  > Every field describes the department and holds one value, so the table breaks none of the first three normal forms.
- A Staff table keyed by EmployeeID, with DepartmentID and DepartmentName
  > DepartmentName depends on DepartmentID, another non-key field, which breaks third normal form. Every field still holds one value, so the table is in 1NF.
- A Timesheets table keyed by EmployeeID and ProjectID, with EmployeeName
  > EmployeeName depends on EmployeeID alone, part of the composite key, which breaks second normal form. Every field still holds one value, so the table is in 1NF.
- [o] A Training table keyed by EmployeeID, with Courses such as "Excel, SQL"
  > A field that holds a list is not atomic, which breaks first normal form. Finding everyone who has taken SQL becomes a text search.

Work up the forms. First normal form requires every field to hold one atomic value and the table to have no repeating groups, and only the Training table breaks it, because its Courses field holds a list. The Timesheets table is in 1NF but fails 2NF, with a partial dependency on part of its key. The Staff table is in 2NF but fails 3NF, with a transitive dependency. The Departments table passes all three. The fix for Training is a table with one row for each course each employee has taken, keyed by EmployeeID and the course.

</MultipleChoice>

### Second Normal Form {/* #second-normal-form */}

<Picture name="half-a-key" />

A table is in **second normal form (2NF)** when it is in 1NF and every non-key field depends on the *whole* primary key. A field that depends on only part of a composite key is a **partial dependency**. A table with a single-field key cannot have one, so it is in 2NF as soon as it is in 1NF, unless some other combination of fields also identifies each row: strictly, the test applies to every [candidate key](./relational-databases.md#primary-and-candidate-keys), not only the one declared primary. That is why replacing a composite key with a system-assigned number cures nothing. The old fields still identify each row, and a field that depends on part of them still repeats. To test each field, ask what you need to know to determine it:

| Field | Determined by | Dependency |
|---|---|---|
| Quantity, UnitPrice | InvoiceID and ProductID | On the whole key |
| ProductName | ProductID alone | Partial |
| CustomerID | InvoiceID alone | Partial |
| CustomerName, CreditLimit | InvoiceID alone, through CustomerID | Partial |

Each partial dependency moves to a table keyed by the part it depends on, so the 1NF table splits into three:

| Table | Primary key | Other fields | Rows |
|---|---|---|---:|
| InvoiceLines | InvoiceID, ProductID | Quantity, UnitPrice | 8 |
| Products | ProductID | ProductName | 3 |
| Invoices | InvoiceID | CustomerID, CustomerName, CreditLimit | 4 |

Products now stores each name once, and it can hold a product before the product sells. UnitPrice stays in InvoiceLines, even though it looks like a copy of the product's price, because it is a different fact: the price charged on this invoice. If the tent's list price rises to \$420 next year, invoices 5001 to 5003 must still show the \$400 that was billed.

```drawing
id: FIG-ISC-00044
# Only Quantity and UnitPrice need the whole key
text: What each field in Bear Co.'s table depends on. Quantity and UnitPrice need both parts of the key, InvoiceID and ProductID, so they stay in InvoiceLines. ProductName needs ProductID alone, so it moves to Products. CustomerID, CustomerName, and CreditLimit need InvoiceID alone, so they move to Invoices.
svg h=430
<rect x="0" y="0" width="240" height="100" fill="var(--tint)" /><text x="120" y="62" text-anchor="middle">InvoiceID</text><rect x="248" y="0" width="240" height="100" fill="var(--tint)" /><text x="368" y="62" text-anchor="middle">ProductID</text><road y="50.0" from="530" to="720" /><text x="760" y="36" font-weight="500">Quantity, UnitPrice</text><text x="760" y="84" class="ax">Stay in InvoiceLines</text>
<rect x="0" y="160" width="240" height="100" fill="var(--track)" /><rect x="248" y="160" width="240" height="100" fill="var(--tint)" /><text x="368" y="222" text-anchor="middle">ProductID</text><road y="210.0" from="530" to="720" /><text x="760" y="196" font-weight="500">ProductName</text><text x="760" y="244" class="ax">Moves to Products</text>
<rect x="0" y="320" width="240" height="100" fill="var(--tint)" /><text x="120" y="382" text-anchor="middle">InvoiceID</text><rect x="248" y="320" width="240" height="100" fill="var(--track)" /><road y="370.0" from="530" to="720" /><text x="760" y="356" font-weight="500">CustomerID, CustomerName, CreditLimit</text><text x="760" y="404" class="ax">Move to Invoices</text>
[phone]
svg h=470 w=760
<rect x="0" y="0" width="180" height="100" fill="var(--tint)" /><text x="90" y="62" text-anchor="middle" class="sm">InvoiceID</text><rect x="188" y="0" width="180" height="100" fill="var(--tint)" /><text x="278" y="62" text-anchor="middle" class="sm">ProductID</text><text x="410" y="40" font-weight="500" class="sm">Quantity, UnitPrice</text><text x="410" y="84" class="ax sm">Stay in InvoiceLines</text>
<rect x="0" y="165" width="180" height="100" fill="var(--track)" /><rect x="188" y="165" width="180" height="100" fill="var(--tint)" /><text x="278" y="227" text-anchor="middle" class="sm">ProductID</text><text x="410" y="205" font-weight="500" class="sm">ProductName</text><text x="410" y="249" class="ax sm">Moves to Products</text>
<rect x="0" y="330" width="180" height="100" fill="var(--tint)" /><text x="90" y="392" text-anchor="middle" class="sm">InvoiceID</text><rect x="188" y="330" width="180" height="100" fill="var(--track)" /><text x="410" y="370" font-weight="500" class="sm">Customer fields</text><text x="410" y="414" class="ax sm">Move to Invoices</text>
```

<MultipleChoice id="MCQ-ISC-00202">

Polar Inc.'s Budget table has the composite primary key (DepartmentID, AccountCode) and two other fields, BudgetAmount and AccountDescription. Polar has 40 departments, and each account's description is repeated on the row of every department that budgets for that account. Which of the following changes brings the table into second normal form?

- [o] Move AccountDescription to an Accounts table
  > AccountDescription depends on AccountCode alone, part of the key. Moving it to a table keyed by AccountCode stores each description once.
- Move BudgetAmount to a Departments table
  > Each budget amount belongs to one department and one account, so it depends on the whole key. In a table keyed by department, the account detail would be lost.
- Replace the key with a system-assigned number
  > A surrogate key changes the label, not the dependency. DepartmentID and AccountCode would still identify each row, a candidate key, and AccountDescription would still depend on AccountCode alone and repeat on every department's row.
- Give each department a budget table of its own
  > Forty tables would each still repeat the account descriptions, and every report across departments would have to combine them.

A table is in second normal form when every non-key field depends on the whole primary key. BudgetAmount does: it takes both a department and an account to know it. AccountDescription does not: it depends on AccountCode alone, a partial dependency that repeats each description on up to 40 rows, so renaming an account means changing all of them. The fix keeps (DepartmentID, AccountCode, BudgetAmount) in Budget and moves the description to an Accounts table keyed by AccountCode, with Budget.AccountCode as a foreign key to it.

```drawing
id: FIG-ISC-00349
# The description needs only half of the key
text: The primary key has two parts, DepartmentID and AccountCode. BudgetAmount needs both parts. AccountDescription needs AccountCode alone, so it moves to another table.
svg h=402 w=1250
<text x="0" y="34" class="ax">Primary key</text>
<path d="M2 62H358V146H2Z" fill="none" stroke="var(--text)" stroke-width="4" />
<text x="180" y="117" text-anchor="middle" font-weight="500">`DepartmentID`</text>
<path d="M362 62H718V146H362Z" fill="none" stroke="var(--text)" stroke-width="4" />
<text x="540" y="117" text-anchor="middle" font-weight="500">`AccountCode`</text>
<path d="M180 158L330 246" fill="none" stroke="var(--text)" stroke-width="4" /><path d="M323.6 232.4L330 246L315 247" fill="none" stroke="var(--text)" stroke-width="4" />
<path d="M510 158L390 246" fill="none" stroke="var(--text)" stroke-width="4" /><path d="M405 245.5L390 246L395 231.8" fill="none" stroke="var(--text)" stroke-width="4" />
<path d="M580 158L1010 246" fill="none" stroke="var(--green)" stroke-width="5" /><path d="M999.6 235.2L1010 246L996.2 251.8" fill="none" stroke="var(--green)" stroke-width="5" />
<path d="M206 258H514A16 16 0 0 1 530 274V326A16 16 0 0 1 514 342H206A16 16 0 0 1 190 326V274A16 16 0 0 1 206 258Z" fill="none" stroke="var(--text)" stroke-width="4" /><text x="360" y="313" text-anchor="middle">`BudgetAmount`</text>
<path d="M796 258H1224A16 16 0 0 1 1240 274V326A16 16 0 0 1 1224 342H796A16 16 0 0 1 780 326V274A16 16 0 0 1 796 258Z" fill="var(--tint)" stroke="var(--text)" stroke-width="4" /><text x="1010" y="313" text-anchor="middle">`AccountDescription`</text>
<text x="360" y="388" class="ax" text-anchor="middle">Needs both parts</text>
<text x="1010" y="388" class="ax" text-anchor="middle">Needs one part, so it moves</text>
[phone]
svg h=402 w=760
<text x="0" y="34" class="ax">Primary key</text>
<path d="M2 62H338V146H2Z" fill="none" stroke="var(--text)" stroke-width="4" />
<text x="170" y="117" class="sm" text-anchor="middle" font-weight="500">`DepartmentID`</text>
<path d="M352 62H688V146H352Z" fill="none" stroke="var(--text)" stroke-width="4" />
<text x="520" y="117" class="sm" text-anchor="middle" font-weight="500">`AccountCode`</text>
<path d="M170 158L130 246" fill="none" stroke="var(--text)" stroke-width="4" /><path d="M142.8 238.2L130 246L127.4 231.2" fill="none" stroke="var(--text)" stroke-width="4" />
<path d="M490 158L190 246" fill="none" stroke="var(--text)" stroke-width="4" /><path d="M204.3 250.6L190 246L199.5 234.4" fill="none" stroke="var(--text)" stroke-width="4" />
<path d="M560 158L540 246" fill="none" stroke="var(--green)" stroke-width="5" /><path d="M551 235.8L540 246L534.5 232.1" fill="none" stroke="var(--green)" stroke-width="5" />
<path d="M26 258H294A16 16 0 0 1 310 274V326A16 16 0 0 1 294 342H26A16 16 0 0 1 10 326V274A16 16 0 0 1 26 258Z" fill="none" stroke="var(--text)" stroke-width="4" /><text x="160" y="313" class="sm" text-anchor="middle">`BudgetAmount`</text>
<path d="M338 258H742A16 16 0 0 1 758 274V326A16 16 0 0 1 742 342H338A16 16 0 0 1 322 326V274A16 16 0 0 1 338 258Z" fill="var(--tint)" stroke="var(--text)" stroke-width="4" /><text x="540" y="313" class="sm" text-anchor="middle">`AccountDescription`</text>
<text x="160" y="388" class="ax" text-anchor="middle">Needs both</text>
<text x="540" y="388" class="ax" text-anchor="middle">Needs one, so it moves</text>
```

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00203">

While normalizing Bear Co.'s sales data, a developer proposes removing UnitPrice from InvoiceLines, which is keyed by (InvoiceID, ProductID), because Products already stores each product's ListPrice. Bear plans to raise the Trail Tent's list price from \$400 to \$420 next year. Why should UnitPrice stay in InvoiceLines?

- [o] It is the price charged on that invoice, a fact about the line
  > UnitPrice is the price billed for this product on this invoice, so it depends on both InvoiceID and ProductID. It can differ from the list price and must not change when the list price does.
- It is part of the table's primary key, so it cannot be moved
  > The key is (InvoiceID, ProductID). UnitPrice is a non-key field.
- It depends on ProductID alone, a dependency second normal form allows
  > A field that depends on part of a composite key is a partial dependency, which second normal form forbids. And the price charged does not depend on the product alone.
- It keeps the table from having no fields outside its key
  > The normal forms do not require any non-key fields. UnitPrice stays because of what it means, not to fill the table.

Repeated values are not always redundancy. ListPrice in Products is what Bear currently asks for a product; UnitPrice in InvoiceLines is what Bear charged on a particular invoice, so it depends on the whole key and belongs on the line. If UnitPrice were removed and invoices were priced from Products, raising the tent's list price to \$420 would change invoices 5001 to 5003, which billed \$400. Ask whether a field describes the record it sits in: the price charged describes the line.

</MultipleChoice>

### Third Normal Form {/* #third-normal-form */}

<Picture name="refile" />

A table is in **third normal form (3NF)** when it is in 2NF and no non-key field depends on another non-key field. A chain such as InvoiceID determining CustomerID, and CustomerID determining CustomerName and CreditLimit, is a **transitive dependency**, and the 2NF Invoices table still has one:

| InvoiceID | CustomerID | CustomerName | CreditLimit |
|---:|---:|---|---:|
| 5001 | 101 | Polar Inc. | 40000 |
| 5002 | 102 | Grizzly Inc. | 60000 |
| 5003 | 101 | Polar Inc. | 50000 |
| 5006 | 104 | Kodiak Partners | 20000 |

The fix moves the customer fields to a Customers table keyed by CustomerID and leaves CustomerID in Invoices as a foreign key. Doing so forces the question the spreadsheet hid: Polar Inc. has two credit limits, and a table keyed by CustomerID can hold only one. The credit file says \$50,000, so that is the value that goes into Customers. The result is four tables in 3NF:

| Table | Primary key | Other fields | Rows |
|---|---|---|---:|
| Customers | CustomerID | CustomerName, CreditLimit | 3 |
| Invoices | InvoiceID | CustomerID (foreign key) | 4 |
| Products | ProductID | ProductName | 3 |
| InvoiceLines | InvoiceID, ProductID | Quantity, UnitPrice | 8 |

These are the sample database's tables; the live versions also carry the fields left out above (state, date, status, and list price). Polar Inc.'s credit limit is now stored once instead of four times, customers and products can exist before they have sales, and voiding Kodiak's invoice leaves Kodiak in Customers. Nothing was lost: joining the four tables on their keys rebuilds all eight rows of the 1NF table, which makes the split **lossless**. Higher normal forms exist (Boyce-Codd, fourth, and fifth normal form deal with rarer dependencies), but 3NF is the usual target for a transaction system and for exam questions.

```drawing
id: FIG-ISC-00045
# Polar's credit limit goes from four cells to one
text: Bear Co.'s sales data in three normal forms, drawn as grids of cells with Polar Inc.'s credit limit in green. In first normal form it is 1 table of 8 rows, and the limit is stored 4 times. In second normal form it is 3 tables, and the limit is stored twice. In third normal form it is 4 tables, and the limit is stored once.
svg h=370
<rect x="0" y="0" width="44" height="26" fill="var(--track)" /><rect x="48" y="0" width="44" height="26" fill="var(--track)" /><rect x="96" y="0" width="44" height="26" fill="var(--track)" /><rect x="144" y="0" width="44" height="26" fill="var(--track)" /><rect x="192" y="0" width="44" height="26" fill="var(--track)" /><rect x="240" y="0" width="44" height="26" fill="var(--track)" /><rect x="288" y="0" width="44" height="26" fill="var(--track)" /><rect x="336" y="0" width="44" height="26" fill="var(--green)" /><rect x="0" y="30" width="44" height="26" fill="var(--track)" /><rect x="48" y="30" width="44" height="26" fill="var(--track)" /><rect x="96" y="30" width="44" height="26" fill="var(--track)" /><rect x="144" y="30" width="44" height="26" fill="var(--track)" /><rect x="192" y="30" width="44" height="26" fill="var(--track)" /><rect x="240" y="30" width="44" height="26" fill="var(--track)" /><rect x="288" y="30" width="44" height="26" fill="var(--track)" /><rect x="336" y="30" width="44" height="26" fill="var(--green)" /><rect x="0" y="60" width="44" height="26" fill="var(--track)" /><rect x="48" y="60" width="44" height="26" fill="var(--track)" /><rect x="96" y="60" width="44" height="26" fill="var(--track)" /><rect x="144" y="60" width="44" height="26" fill="var(--track)" /><rect x="192" y="60" width="44" height="26" fill="var(--track)" /><rect x="240" y="60" width="44" height="26" fill="var(--track)" /><rect x="288" y="60" width="44" height="26" fill="var(--track)" /><rect x="336" y="60" width="44" height="26" fill="var(--track)" /><rect x="0" y="90" width="44" height="26" fill="var(--track)" /><rect x="48" y="90" width="44" height="26" fill="var(--track)" /><rect x="96" y="90" width="44" height="26" fill="var(--track)" /><rect x="144" y="90" width="44" height="26" fill="var(--track)" /><rect x="192" y="90" width="44" height="26" fill="var(--track)" /><rect x="240" y="90" width="44" height="26" fill="var(--track)" /><rect x="288" y="90" width="44" height="26" fill="var(--track)" /><rect x="336" y="90" width="44" height="26" fill="var(--track)" /><rect x="0" y="120" width="44" height="26" fill="var(--track)" /><rect x="48" y="120" width="44" height="26" fill="var(--track)" /><rect x="96" y="120" width="44" height="26" fill="var(--track)" /><rect x="144" y="120" width="44" height="26" fill="var(--track)" /><rect x="192" y="120" width="44" height="26" fill="var(--track)" /><rect x="240" y="120" width="44" height="26" fill="var(--track)" /><rect x="288" y="120" width="44" height="26" fill="var(--track)" /><rect x="336" y="120" width="44" height="26" fill="var(--green)" /><rect x="0" y="150" width="44" height="26" fill="var(--track)" /><rect x="48" y="150" width="44" height="26" fill="var(--track)" /><rect x="96" y="150" width="44" height="26" fill="var(--track)" /><rect x="144" y="150" width="44" height="26" fill="var(--track)" /><rect x="192" y="150" width="44" height="26" fill="var(--track)" /><rect x="240" y="150" width="44" height="26" fill="var(--track)" /><rect x="288" y="150" width="44" height="26" fill="var(--track)" /><rect x="336" y="150" width="44" height="26" fill="var(--green)" /><rect x="0" y="180" width="44" height="26" fill="var(--track)" /><rect x="48" y="180" width="44" height="26" fill="var(--track)" /><rect x="96" y="180" width="44" height="26" fill="var(--track)" /><rect x="144" y="180" width="44" height="26" fill="var(--track)" /><rect x="192" y="180" width="44" height="26" fill="var(--track)" /><rect x="240" y="180" width="44" height="26" fill="var(--track)" /><rect x="288" y="180" width="44" height="26" fill="var(--track)" /><rect x="336" y="180" width="44" height="26" fill="var(--track)" /><rect x="0" y="210" width="44" height="26" fill="var(--track)" /><rect x="48" y="210" width="44" height="26" fill="var(--track)" /><rect x="96" y="210" width="44" height="26" fill="var(--track)" /><rect x="144" y="210" width="44" height="26" fill="var(--track)" /><rect x="192" y="210" width="44" height="26" fill="var(--track)" /><rect x="240" y="210" width="44" height="26" fill="var(--track)" /><rect x="288" y="210" width="44" height="26" fill="var(--track)" /><rect x="336" y="210" width="44" height="26" fill="var(--track)" /><text x="0" y="296" font-weight="500">First normal form</text><text x="0" y="344" class="ax">1 table, stored 4 times</text>
<rect x="590" y="0" width="44" height="26" fill="var(--track)" /><rect x="638" y="0" width="44" height="26" fill="var(--track)" /><rect x="686" y="0" width="44" height="26" fill="var(--track)" /><rect x="734" y="0" width="44" height="26" fill="var(--track)" /><rect x="590" y="30" width="44" height="26" fill="var(--track)" /><rect x="638" y="30" width="44" height="26" fill="var(--track)" /><rect x="686" y="30" width="44" height="26" fill="var(--track)" /><rect x="734" y="30" width="44" height="26" fill="var(--track)" /><rect x="590" y="60" width="44" height="26" fill="var(--track)" /><rect x="638" y="60" width="44" height="26" fill="var(--track)" /><rect x="686" y="60" width="44" height="26" fill="var(--track)" /><rect x="734" y="60" width="44" height="26" fill="var(--track)" /><rect x="590" y="90" width="44" height="26" fill="var(--track)" /><rect x="638" y="90" width="44" height="26" fill="var(--track)" /><rect x="686" y="90" width="44" height="26" fill="var(--track)" /><rect x="734" y="90" width="44" height="26" fill="var(--track)" /><rect x="590" y="120" width="44" height="26" fill="var(--track)" /><rect x="638" y="120" width="44" height="26" fill="var(--track)" /><rect x="686" y="120" width="44" height="26" fill="var(--track)" /><rect x="734" y="120" width="44" height="26" fill="var(--track)" /><rect x="590" y="150" width="44" height="26" fill="var(--track)" /><rect x="638" y="150" width="44" height="26" fill="var(--track)" /><rect x="686" y="150" width="44" height="26" fill="var(--track)" /><rect x="734" y="150" width="44" height="26" fill="var(--track)" /><rect x="590" y="180" width="44" height="26" fill="var(--track)" /><rect x="638" y="180" width="44" height="26" fill="var(--track)" /><rect x="686" y="180" width="44" height="26" fill="var(--track)" /><rect x="734" y="180" width="44" height="26" fill="var(--track)" /><rect x="590" y="210" width="44" height="26" fill="var(--track)" /><rect x="638" y="210" width="44" height="26" fill="var(--track)" /><rect x="686" y="210" width="44" height="26" fill="var(--track)" /><rect x="734" y="210" width="44" height="26" fill="var(--track)" /><rect x="808.4" y="0" width="44" height="26" fill="var(--track)" /><rect x="856.4" y="0" width="44" height="26" fill="var(--track)" /><rect x="904.4" y="0" width="44" height="26" fill="var(--track)" /><rect x="952.4" y="0" width="44" height="26" fill="var(--green)" /><rect x="808.4" y="30" width="44" height="26" fill="var(--track)" /><rect x="856.4" y="30" width="44" height="26" fill="var(--track)" /><rect x="904.4" y="30" width="44" height="26" fill="var(--track)" /><rect x="952.4" y="30" width="44" height="26" fill="var(--track)" /><rect x="808.4" y="60" width="44" height="26" fill="var(--track)" /><rect x="856.4" y="60" width="44" height="26" fill="var(--track)" /><rect x="904.4" y="60" width="44" height="26" fill="var(--track)" /><rect x="952.4" y="60" width="44" height="26" fill="var(--green)" /><rect x="808.4" y="90" width="44" height="26" fill="var(--track)" /><rect x="856.4" y="90" width="44" height="26" fill="var(--track)" /><rect x="904.4" y="90" width="44" height="26" fill="var(--track)" /><rect x="952.4" y="90" width="44" height="26" fill="var(--track)" /><rect x="808.4" y="150" width="44" height="26" fill="var(--track)" /><rect x="856.4" y="150" width="44" height="26" fill="var(--track)" /><rect x="808.4" y="180" width="44" height="26" fill="var(--track)" /><rect x="856.4" y="180" width="44" height="26" fill="var(--track)" /><rect x="808.4" y="210" width="44" height="26" fill="var(--track)" /><rect x="856.4" y="210" width="44" height="26" fill="var(--track)" /><text x="590" y="296" font-weight="500">Second normal form</text><text x="590" y="344" class="ax">3 tables, stored twice</text>
<rect x="1180" y="0" width="44" height="26" fill="var(--track)" /><rect x="1228" y="0" width="44" height="26" fill="var(--track)" /><rect x="1276" y="0" width="44" height="26" fill="var(--track)" /><rect x="1324" y="0" width="44" height="26" fill="var(--track)" /><rect x="1180" y="30" width="44" height="26" fill="var(--track)" /><rect x="1228" y="30" width="44" height="26" fill="var(--track)" /><rect x="1276" y="30" width="44" height="26" fill="var(--track)" /><rect x="1324" y="30" width="44" height="26" fill="var(--track)" /><rect x="1180" y="60" width="44" height="26" fill="var(--track)" /><rect x="1228" y="60" width="44" height="26" fill="var(--track)" /><rect x="1276" y="60" width="44" height="26" fill="var(--track)" /><rect x="1324" y="60" width="44" height="26" fill="var(--track)" /><rect x="1180" y="90" width="44" height="26" fill="var(--track)" /><rect x="1228" y="90" width="44" height="26" fill="var(--track)" /><rect x="1276" y="90" width="44" height="26" fill="var(--track)" /><rect x="1324" y="90" width="44" height="26" fill="var(--track)" /><rect x="1180" y="120" width="44" height="26" fill="var(--track)" /><rect x="1228" y="120" width="44" height="26" fill="var(--track)" /><rect x="1276" y="120" width="44" height="26" fill="var(--track)" /><rect x="1324" y="120" width="44" height="26" fill="var(--track)" /><rect x="1180" y="150" width="44" height="26" fill="var(--track)" /><rect x="1228" y="150" width="44" height="26" fill="var(--track)" /><rect x="1276" y="150" width="44" height="26" fill="var(--track)" /><rect x="1324" y="150" width="44" height="26" fill="var(--track)" /><rect x="1180" y="180" width="44" height="26" fill="var(--track)" /><rect x="1228" y="180" width="44" height="26" fill="var(--track)" /><rect x="1276" y="180" width="44" height="26" fill="var(--track)" /><rect x="1324" y="180" width="44" height="26" fill="var(--track)" /><rect x="1180" y="210" width="44" height="26" fill="var(--track)" /><rect x="1228" y="210" width="44" height="26" fill="var(--track)" /><rect x="1276" y="210" width="44" height="26" fill="var(--track)" /><rect x="1324" y="210" width="44" height="26" fill="var(--track)" /><rect x="1398.4" y="0" width="44" height="26" fill="var(--track)" /><rect x="1446.4" y="0" width="44" height="26" fill="var(--track)" /><rect x="1398.4" y="30" width="44" height="26" fill="var(--track)" /><rect x="1446.4" y="30" width="44" height="26" fill="var(--track)" /><rect x="1398.4" y="60" width="44" height="26" fill="var(--track)" /><rect x="1446.4" y="60" width="44" height="26" fill="var(--track)" /><rect x="1398.4" y="90" width="44" height="26" fill="var(--track)" /><rect x="1446.4" y="90" width="44" height="26" fill="var(--track)" /><rect x="1398.4" y="150" width="44" height="26" fill="var(--track)" /><rect x="1446.4" y="150" width="44" height="26" fill="var(--track)" /><rect x="1398.4" y="180" width="44" height="26" fill="var(--track)" /><rect x="1446.4" y="180" width="44" height="26" fill="var(--track)" /><rect x="1398.4" y="210" width="44" height="26" fill="var(--track)" /><rect x="1446.4" y="210" width="44" height="26" fill="var(--track)" /><rect x="1520.8" y="0" width="44" height="26" fill="var(--track)" /><rect x="1568.8" y="0" width="44" height="26" fill="var(--track)" /><rect x="1616.8" y="0" width="44" height="26" fill="var(--green)" /><rect x="1520.8" y="30" width="44" height="26" fill="var(--track)" /><rect x="1568.8" y="30" width="44" height="26" fill="var(--track)" /><rect x="1616.8" y="30" width="44" height="26" fill="var(--track)" /><rect x="1520.8" y="60" width="44" height="26" fill="var(--track)" /><rect x="1568.8" y="60" width="44" height="26" fill="var(--track)" /><rect x="1616.8" y="60" width="44" height="26" fill="var(--track)" /><text x="1180" y="296" font-weight="500">Third normal form</text><text x="1180" y="344" class="ax">4 tables, stored once</text>
[phone]
svg h=660 w=760
<rect x="0" y="0" width="33" height="18" fill="var(--track)" /><rect x="37" y="0" width="33" height="18" fill="var(--track)" /><rect x="74" y="0" width="33" height="18" fill="var(--track)" /><rect x="111" y="0" width="33" height="18" fill="var(--track)" /><rect x="148" y="0" width="33" height="18" fill="var(--track)" /><rect x="185" y="0" width="33" height="18" fill="var(--track)" /><rect x="222" y="0" width="33" height="18" fill="var(--track)" /><rect x="259" y="0" width="33" height="18" fill="var(--green)" /><rect x="0" y="22" width="33" height="18" fill="var(--track)" /><rect x="37" y="22" width="33" height="18" fill="var(--track)" /><rect x="74" y="22" width="33" height="18" fill="var(--track)" /><rect x="111" y="22" width="33" height="18" fill="var(--track)" /><rect x="148" y="22" width="33" height="18" fill="var(--track)" /><rect x="185" y="22" width="33" height="18" fill="var(--track)" /><rect x="222" y="22" width="33" height="18" fill="var(--track)" /><rect x="259" y="22" width="33" height="18" fill="var(--green)" /><rect x="0" y="44" width="33" height="18" fill="var(--track)" /><rect x="37" y="44" width="33" height="18" fill="var(--track)" /><rect x="74" y="44" width="33" height="18" fill="var(--track)" /><rect x="111" y="44" width="33" height="18" fill="var(--track)" /><rect x="148" y="44" width="33" height="18" fill="var(--track)" /><rect x="185" y="44" width="33" height="18" fill="var(--track)" /><rect x="222" y="44" width="33" height="18" fill="var(--track)" /><rect x="259" y="44" width="33" height="18" fill="var(--track)" /><rect x="0" y="66" width="33" height="18" fill="var(--track)" /><rect x="37" y="66" width="33" height="18" fill="var(--track)" /><rect x="74" y="66" width="33" height="18" fill="var(--track)" /><rect x="111" y="66" width="33" height="18" fill="var(--track)" /><rect x="148" y="66" width="33" height="18" fill="var(--track)" /><rect x="185" y="66" width="33" height="18" fill="var(--track)" /><rect x="222" y="66" width="33" height="18" fill="var(--track)" /><rect x="259" y="66" width="33" height="18" fill="var(--track)" /><rect x="0" y="88" width="33" height="18" fill="var(--track)" /><rect x="37" y="88" width="33" height="18" fill="var(--track)" /><rect x="74" y="88" width="33" height="18" fill="var(--track)" /><rect x="111" y="88" width="33" height="18" fill="var(--track)" /><rect x="148" y="88" width="33" height="18" fill="var(--track)" /><rect x="185" y="88" width="33" height="18" fill="var(--track)" /><rect x="222" y="88" width="33" height="18" fill="var(--track)" /><rect x="259" y="88" width="33" height="18" fill="var(--green)" /><rect x="0" y="110" width="33" height="18" fill="var(--track)" /><rect x="37" y="110" width="33" height="18" fill="var(--track)" /><rect x="74" y="110" width="33" height="18" fill="var(--track)" /><rect x="111" y="110" width="33" height="18" fill="var(--track)" /><rect x="148" y="110" width="33" height="18" fill="var(--track)" /><rect x="185" y="110" width="33" height="18" fill="var(--track)" /><rect x="222" y="110" width="33" height="18" fill="var(--track)" /><rect x="259" y="110" width="33" height="18" fill="var(--green)" /><rect x="0" y="132" width="33" height="18" fill="var(--track)" /><rect x="37" y="132" width="33" height="18" fill="var(--track)" /><rect x="74" y="132" width="33" height="18" fill="var(--track)" /><rect x="111" y="132" width="33" height="18" fill="var(--track)" /><rect x="148" y="132" width="33" height="18" fill="var(--track)" /><rect x="185" y="132" width="33" height="18" fill="var(--track)" /><rect x="222" y="132" width="33" height="18" fill="var(--track)" /><rect x="259" y="132" width="33" height="18" fill="var(--track)" /><rect x="0" y="154" width="33" height="18" fill="var(--track)" /><rect x="37" y="154" width="33" height="18" fill="var(--track)" /><rect x="74" y="154" width="33" height="18" fill="var(--track)" /><rect x="111" y="154" width="33" height="18" fill="var(--track)" /><rect x="148" y="154" width="33" height="18" fill="var(--track)" /><rect x="185" y="154" width="33" height="18" fill="var(--track)" /><rect x="222" y="154" width="33" height="18" fill="var(--track)" /><rect x="259" y="154" width="33" height="18" fill="var(--track)" /><text x="420" y="62" font-weight="500" class="sm">First normal form</text><text x="420" y="106" class="ax sm"><tspan x="420">1 table</tspan><tspan x="420" dy="42">stored 4 times</tspan></text>
<rect x="0" y="230" width="33" height="18" fill="var(--track)" /><rect x="37" y="230" width="33" height="18" fill="var(--track)" /><rect x="74" y="230" width="33" height="18" fill="var(--track)" /><rect x="111" y="230" width="33" height="18" fill="var(--track)" /><rect x="0" y="252" width="33" height="18" fill="var(--track)" /><rect x="37" y="252" width="33" height="18" fill="var(--track)" /><rect x="74" y="252" width="33" height="18" fill="var(--track)" /><rect x="111" y="252" width="33" height="18" fill="var(--track)" /><rect x="0" y="274" width="33" height="18" fill="var(--track)" /><rect x="37" y="274" width="33" height="18" fill="var(--track)" /><rect x="74" y="274" width="33" height="18" fill="var(--track)" /><rect x="111" y="274" width="33" height="18" fill="var(--track)" /><rect x="0" y="296" width="33" height="18" fill="var(--track)" /><rect x="37" y="296" width="33" height="18" fill="var(--track)" /><rect x="74" y="296" width="33" height="18" fill="var(--track)" /><rect x="111" y="296" width="33" height="18" fill="var(--track)" /><rect x="0" y="318" width="33" height="18" fill="var(--track)" /><rect x="37" y="318" width="33" height="18" fill="var(--track)" /><rect x="74" y="318" width="33" height="18" fill="var(--track)" /><rect x="111" y="318" width="33" height="18" fill="var(--track)" /><rect x="0" y="340" width="33" height="18" fill="var(--track)" /><rect x="37" y="340" width="33" height="18" fill="var(--track)" /><rect x="74" y="340" width="33" height="18" fill="var(--track)" /><rect x="111" y="340" width="33" height="18" fill="var(--track)" /><rect x="0" y="362" width="33" height="18" fill="var(--track)" /><rect x="37" y="362" width="33" height="18" fill="var(--track)" /><rect x="74" y="362" width="33" height="18" fill="var(--track)" /><rect x="111" y="362" width="33" height="18" fill="var(--track)" /><rect x="0" y="384" width="33" height="18" fill="var(--track)" /><rect x="37" y="384" width="33" height="18" fill="var(--track)" /><rect x="74" y="384" width="33" height="18" fill="var(--track)" /><rect x="111" y="384" width="33" height="18" fill="var(--track)" /><rect x="167.8" y="230" width="33" height="18" fill="var(--track)" /><rect x="204.8" y="230" width="33" height="18" fill="var(--track)" /><rect x="241.8" y="230" width="33" height="18" fill="var(--track)" /><rect x="278.8" y="230" width="33" height="18" fill="var(--green)" /><rect x="167.8" y="252" width="33" height="18" fill="var(--track)" /><rect x="204.8" y="252" width="33" height="18" fill="var(--track)" /><rect x="241.8" y="252" width="33" height="18" fill="var(--track)" /><rect x="278.8" y="252" width="33" height="18" fill="var(--track)" /><rect x="167.8" y="274" width="33" height="18" fill="var(--track)" /><rect x="204.8" y="274" width="33" height="18" fill="var(--track)" /><rect x="241.8" y="274" width="33" height="18" fill="var(--track)" /><rect x="278.8" y="274" width="33" height="18" fill="var(--green)" /><rect x="167.8" y="296" width="33" height="18" fill="var(--track)" /><rect x="204.8" y="296" width="33" height="18" fill="var(--track)" /><rect x="241.8" y="296" width="33" height="18" fill="var(--track)" /><rect x="278.8" y="296" width="33" height="18" fill="var(--track)" /><rect x="167.8" y="340" width="33" height="18" fill="var(--track)" /><rect x="204.8" y="340" width="33" height="18" fill="var(--track)" /><rect x="167.8" y="362" width="33" height="18" fill="var(--track)" /><rect x="204.8" y="362" width="33" height="18" fill="var(--track)" /><rect x="167.8" y="384" width="33" height="18" fill="var(--track)" /><rect x="204.8" y="384" width="33" height="18" fill="var(--track)" /><text x="420" y="292" font-weight="500" class="sm">Second normal form</text><text x="420" y="336" class="ax sm"><tspan x="420">3 tables</tspan><tspan x="420" dy="42">stored twice</tspan></text>
<rect x="0" y="460" width="33" height="18" fill="var(--track)" /><rect x="37" y="460" width="33" height="18" fill="var(--track)" /><rect x="74" y="460" width="33" height="18" fill="var(--track)" /><rect x="111" y="460" width="33" height="18" fill="var(--track)" /><rect x="0" y="482" width="33" height="18" fill="var(--track)" /><rect x="37" y="482" width="33" height="18" fill="var(--track)" /><rect x="74" y="482" width="33" height="18" fill="var(--track)" /><rect x="111" y="482" width="33" height="18" fill="var(--track)" /><rect x="0" y="504" width="33" height="18" fill="var(--track)" /><rect x="37" y="504" width="33" height="18" fill="var(--track)" /><rect x="74" y="504" width="33" height="18" fill="var(--track)" /><rect x="111" y="504" width="33" height="18" fill="var(--track)" /><rect x="0" y="526" width="33" height="18" fill="var(--track)" /><rect x="37" y="526" width="33" height="18" fill="var(--track)" /><rect x="74" y="526" width="33" height="18" fill="var(--track)" /><rect x="111" y="526" width="33" height="18" fill="var(--track)" /><rect x="0" y="548" width="33" height="18" fill="var(--track)" /><rect x="37" y="548" width="33" height="18" fill="var(--track)" /><rect x="74" y="548" width="33" height="18" fill="var(--track)" /><rect x="111" y="548" width="33" height="18" fill="var(--track)" /><rect x="0" y="570" width="33" height="18" fill="var(--track)" /><rect x="37" y="570" width="33" height="18" fill="var(--track)" /><rect x="74" y="570" width="33" height="18" fill="var(--track)" /><rect x="111" y="570" width="33" height="18" fill="var(--track)" /><rect x="0" y="592" width="33" height="18" fill="var(--track)" /><rect x="37" y="592" width="33" height="18" fill="var(--track)" /><rect x="74" y="592" width="33" height="18" fill="var(--track)" /><rect x="111" y="592" width="33" height="18" fill="var(--track)" /><rect x="0" y="614" width="33" height="18" fill="var(--track)" /><rect x="37" y="614" width="33" height="18" fill="var(--track)" /><rect x="74" y="614" width="33" height="18" fill="var(--track)" /><rect x="111" y="614" width="33" height="18" fill="var(--track)" /><rect x="167.8" y="460" width="33" height="18" fill="var(--track)" /><rect x="204.8" y="460" width="33" height="18" fill="var(--track)" /><rect x="167.8" y="482" width="33" height="18" fill="var(--track)" /><rect x="204.8" y="482" width="33" height="18" fill="var(--track)" /><rect x="167.8" y="504" width="33" height="18" fill="var(--track)" /><rect x="204.8" y="504" width="33" height="18" fill="var(--track)" /><rect x="167.8" y="526" width="33" height="18" fill="var(--track)" /><rect x="204.8" y="526" width="33" height="18" fill="var(--track)" /><rect x="167.8" y="570" width="33" height="18" fill="var(--track)" /><rect x="204.8" y="570" width="33" height="18" fill="var(--track)" /><rect x="167.8" y="592" width="33" height="18" fill="var(--track)" /><rect x="204.8" y="592" width="33" height="18" fill="var(--track)" /><rect x="167.8" y="614" width="33" height="18" fill="var(--track)" /><rect x="204.8" y="614" width="33" height="18" fill="var(--track)" /><rect x="261.6" y="460" width="33" height="18" fill="var(--track)" /><rect x="298.6" y="460" width="33" height="18" fill="var(--track)" /><rect x="335.6" y="460" width="33" height="18" fill="var(--green)" /><rect x="261.6" y="482" width="33" height="18" fill="var(--track)" /><rect x="298.6" y="482" width="33" height="18" fill="var(--track)" /><rect x="335.6" y="482" width="33" height="18" fill="var(--track)" /><rect x="261.6" y="504" width="33" height="18" fill="var(--track)" /><rect x="298.6" y="504" width="33" height="18" fill="var(--track)" /><rect x="335.6" y="504" width="33" height="18" fill="var(--track)" /><text x="420" y="522" font-weight="500" class="sm">Third normal form</text><text x="420" y="566" class="ax sm"><tspan x="420">4 tables</tspan><tspan x="420" dy="42">stored once</tspan></text>
```

<MultipleChoice id="MCQ-ISC-00204">

Kodiak Corp.'s Employees table has the primary key EmployeeID and the fields EmployeeName, HireDate, DepartmentID, and DepartmentName. Every field holds a single value. Which normal form, if any, does the table violate?

- None, because DepartmentName is a foreign key and may repeat
  > Only DepartmentID is a foreign key. DepartmentName describes the department, not the employee, so storing it on every employee row is redundancy.
- First normal form, because DepartmentName repeats on many rows
  > First normal form requires single values and no repeating groups within a row. Every field here holds one value, so the table is in 1NF; repetition across rows is a question for the higher forms.
- Second normal form, because DepartmentName depends on part of the key
  > A partial dependency needs a composite key. With the single-field key EmployeeID, the table is in 2NF as soon as it is in 1NF.
- [o] Third normal form, because DepartmentName depends on DepartmentID
  > EmployeeID determines DepartmentID, and DepartmentID determines DepartmentName, so DepartmentName depends on a non-key field. That transitive dependency breaks 3NF.

Work up the forms. The table is in 1NF, since every field holds one value and the key identifies each row. It is in 2NF, because a partial dependency needs a composite key and EmployeeID is a single field. It fails 3NF, because DepartmentName depends on DepartmentID, another non-key field: a transitive dependency. Renaming a department would mean changing every one of its employees' rows. The fix moves DepartmentName to a Departments table keyed by DepartmentID and keeps DepartmentID in Employees as a foreign key.

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00205">

Grizzly Inc. splits a table with one row per invoice line into four tables in third normal form: Customers, Invoices, Products, and InvoiceLines. An analyst then joins the four tables on their keys and gets back every row of the original table, with the same values. What does this show about the split?

- It is denormalized, because the data is stored redundantly on purpose
  > Denormalization stores data redundantly to make reading faster. The four tables store each fact once.
- [o] It is lossless, because no information was lost in the split
  > A split is lossless when joining the new tables on their keys rebuilds the original rows exactly. The facts are stored once each, and nothing is lost.
- It is in first normal form only, not yet in third normal form
  > Rebuilding the rows says nothing about the normal form, and the four tables are already in third normal form.
- It has broken referential integrity among the four tables
  > An orphan would drop out of the inner joins and leave the rebuild short. Getting back every row is consistent with links that hold.

Normalization moves fields into tables of their own, but it must not lose anything. When joining the tables on their keys rebuilds every row of the original table, the split is lossless: each fact is stored once, and every combination the original table held can still be produced by a query. A split that could not rebuild the rows, because a link between the tables was missing, would have lost information along with the redundancy.

</MultipleChoice>

#### Calculated Fields {/* #calculated-fields */}

<Picture name="calculator-tape" />

A **calculated** (or derived) field holds a value that can be worked out from other stored data. Two kinds turn up in accounting tables, and normalization treats both as a fact stored a second time.

The first is calculated from other fields in the same row. If InvoiceLines stored a LineTotal beside Quantity and UnitPrice, LineTotal would depend on two non-key fields rather than on the key, the same kind of dependency third normal form removes. Change the quantity on a line without changing its total, and the row disagrees with itself.

The second is calculated from the calendar, such as an employee's age or an invoice's days outstanding. Stored, such a value is right only on the day it is computed. A DaysOutstanding field updated whenever an invoice is edited would show 10 for an invoice dated November 1 and last edited November 11, and it would still show 10 on December 31, when the invoice is 60 days old.

The cure for both is to calculate when reading: a query can work out `Quantity * UnitPrice`, or the days between InvoiceDate and the aging date, every time it runs. For values calculated from the row, many databases also offer a computed (generated) column, which the database maintains itself, so it cannot drift. A calculated value stored any other way is deliberate redundancy, acceptable only when it is documented and reconciled, like Bear Co.'s stored invoice totals in the next section.

<MultipleChoice id="MCQ-ISC-00206">

Panda Industries' InvoiceLines table is keyed by (InvoiceID, LineNumber) and holds ProductID, Quantity, UnitPrice, and LineTotal. The billing program sets LineTotal to Quantity times UnitPrice when a line is saved, and clerks can later edit any field. Which of the following fields is stored redundantly?

- [o] LineTotal, because Quantity and UnitPrice determine it
  > LineTotal depends on two non-key fields, so it is a second copy of a fact the row already holds, and an edit to the quantity or price can leave it wrong.
- InvoiceID, because it repeats on every line of an invoice
  > InvoiceID is part of the key and a foreign key to Invoices. It repeats by design, linking each line to its invoice.
- ProductID, because Products already lists every product
  > ProductID is a foreign key: it points to the product rather than copying its details, which is how tables are linked.
- UnitPrice, because Products already holds each list price
  > UnitPrice is the price charged on this line, which can differ from the list price and must not change when the list price does.

A calculated field repeats a fact the table already holds. LineTotal is determined by Quantity and UnitPrice, two non-key fields, the kind of dependency third normal form removes, and because clerks can edit the line, the stored total can drift from the values it came from. Panda can drop the field and calculate `Quantity * UnitPrice` in queries, make LineTotal a computed column, or keep it and reconcile it. The other fields only look redundant: a foreign key repeats by design, and the price charged is a fact about the line.

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00207">

Kodiak Corp.'s receivables aging lists invoices more than 45 days old as past due, using a stored DaysOutstanding field that is recalculated only when an invoice is edited. Invoice 812, for \$9,000, is dated November 6, Year 1, and was last edited on November 21, Year 1. What age does the aging show at December 31, Year 1, and what is the actual age, respectively?

- 15 days; 40 days
  > 15 days is what the aging shows, but 40 days measures the actual age from the last edit. The age runs from the invoice date, November 6.
- [o] 15 days; 55 days
  > The field was last calculated on November 21, 15 days after the invoice date, and on December 31 the invoice is 55 days old.
- 40 days; 55 days
  > 40 days is how far the stored value has fallen behind, the time since it was last calculated, not the value the aging reads.
- 55 days; 55 days
  > This assumes the stored field is current. It was last calculated on November 21 and has not changed since.

Days outstanding is calculated from the calendar, so a stored value is right only on the day it was computed. On November 21 the invoice was 15 days old (November 6 to November 21), and the field still says 15. At December 31 it is 55 days old (24 days left in November plus 31 in December). The aging therefore lists a \$9,000 past-due invoice as current. The fix is for the aging to calculate each invoice's age from InvoiceDate every time it runs.

```drawing
id: FIG-ISC-00350
# The stored age stopped counting on November 21
text: A timeline. November 6: Invoice date. November 21: Last edit. Day 45: Then past due. December 31: Report. A period: Stored: 15 days. A period: Actual age: 55 days.
timeline 0..55
- 0 w=280 November 6 ;; Invoice date
- 15 w=280 November 21 ;; Last edit
- 45 w=250 Day 45 ;; Then past due
- 55 w=250 December 31 ;; Report
- span green 0..15 Stored: 15 days
- span row=2 gray 0..55 Actual age: 55 days
```

</MultipleChoice>

### A Second Example: Koala Inc.'s Repairs {/* #a-second-example-koala-incs-repairs */}

Here are the same three steps on a smaller table. Koala Inc. fixes bikes, and it keeps one table with a row for each kind of part used on each repair. One repair can use several parts, and one part is used on many repairs, so it takes both RepairID and PartID to name a row, and together they are the key:

| RepairID | PartID | QuantityUsed | PartName | Mechanic | PayRate |
|---|---|---:|---|---|---:|
| 71 | P4 | 2 | Brake pad | Fern | 30 |
| 71 | P9 | 1 | Chain | Fern | 30 |
| 72 | P9 | 1 | Chain | Reed | 28 |

- **First normal form.** Every field holds one value, no group of fields repeats, and the key names each row, so the table is already in 1NF.
- **Second normal form: does each field need the whole key?** QuantityUsed does, because how many brake pads were used depends on the repair and on the part. PartName needs only the PartID, so it moves to a Parts table. Mechanic and PayRate need only the RepairID, so they move to a Repairs table.
- **Third normal form: does a field get there through another field?** In the new Repairs table, the repair determines the mechanic, and the mechanic determines the pay rate. So PayRate moves again, to a Mechanics table, and Mechanic stays in Repairs as a foreign key. (A real shop would give each mechanic a number, because two can share a name.)

| Table | Primary key | Other fields | Rows |
|---|---|---|---:|
| RepairParts | RepairID, PartID | QuantityUsed | 3 |
| Parts | PartID | PartName | 2 |
| Repairs | RepairID | Mechanic (foreign key) | 2 |
| Mechanics | Mechanic | PayRate | 2 |

If Fern gets a raise, one row changes. In the first table, every row with a part that Fern ever used would have to change, and a missed one would leave Fern with two rates.

The third step assumes that a pay rate belongs to the mechanic. If Koala needed to know what it paid for the work on each repair, the rate paid that day would be a fact about the repair, and it would stay there, as the price charged stays on an invoice line.

### When Denormalization Is Deliberate {/* #when-denormalization-is-deliberate */}

**Denormalization** stores some data redundantly on purpose, usually to make reading faster. A data warehouse's star schema keeps each dimension in one wide table so that reports need fewer joins (the [Database Schemas](./data-management.md#database-schemas) section of Data Management compares star and snowflake designs). Because those tables are loaded by a controlled ETL process and are not edited by users, the anomalies that come from changing one fact in several places do not arise.

<Picture name="notes-check" />

Transaction systems use deliberate redundancy too. Bear Co.'s Invoices table stores Amount, the invoice total, even though the lines already determine it, so that statements and agings do not have to add up lines every time. A stored total is safe only if it stays equal to its parts, and the examiner tests that with a reconciliation:

```sql db=bear-sales
SELECT i.InvoiceID, i.Amount, SUM(l.Quantity * l.UnitPrice) AS LineTotal
FROM Invoices AS i
JOIN InvoiceLines AS l ON l.InvoiceID = i.InvoiceID
GROUP BY i.InvoiceID, i.Amount
HAVING i.Amount <> SUM(l.Quantity * l.UnitPrice);
```

For the four invoices with lines, it returns no rows. (It uses an inner join, so a complete test also looks for invoices with no lines at all.) When you find redundancy, the question is not "is this normalized?" but "is it deliberate, documented in the dictionary, and reconciled?" The same repetition that is sound in a read-only warehouse table is an anomaly waiting to happen in a table that clerks edit.

```drawing
id: FIG-ISC-00046
# A stored total is safe while it equals its lines
text: Invoice 5001 twice. Its lines are $8,000 of Trail Tents and $4,000 of Camp Stoves. The Amount stored in the Invoices table is $12,000, which has to stay equal to the two lines.
stack max=12000 The lines of invoice 5001
- gray 8000 $8,000 ;; 20 Trail Tents
- gray 4000 $4,000 ;; 50 Camp Stoves
stack max=12000 The Amount stored in Invoices
- green 12000 $12,000 ;; Has to equal the lines
```

<MultipleChoice id="MCQ-ISC-00208">

Kodiak Corp. stores each invoice's total in Invoices.Amount. An auditor runs the query below against these rows:

**Invoices**

| InvoiceID | Amount |
|---:|---:|
| 801 | 1500 |
| 802 | 900 |
| 803 | 600 |

**InvoiceLines**

| InvoiceID | ProductID | Quantity | UnitPrice |
|---:|---:|---:|---:|
| 801 | 201 | 10 | 100 |
| 801 | 203 | 5 | 100 |
| 802 | 202 | 4 | 200 |

```sql
SELECT i.InvoiceID, i.Amount, SUM(l.Quantity * l.UnitPrice) AS LineTotal
FROM Invoices AS i
JOIN InvoiceLines AS l ON l.InvoiceID = i.InvoiceID
GROUP BY i.InvoiceID, i.Amount
HAVING i.Amount <> SUM(l.Quantity * l.UnitPrice);
```

What does the query return?

- No rows
  > Invoice 802's lines total 4 × \$200 = \$800, not the \$900 stored, so at least one invoice fails to reconcile.
- [o] Invoice 802 only
  > Invoice 801's lines total \$1,500, matching its Amount, and invoice 802's total \$800 against \$900 stored. Invoice 803 has no lines, so the inner join drops it before any comparison.
- Invoices 801 and 802
  > This lists every invoice that has lines, as if `HAVING` were not there. `HAVING` keeps only the invoices whose stored amount differs from their lines.
- Invoices 802 and 803
  > Invoice 803 does not reconcile either, but it has no lines, so the inner join drops it. Finding it takes a separate query for invoices with no lines.

The query joins each invoice to its lines, totals the lines, and keeps the invoices whose stored Amount differs. Invoice 801 agrees (10 × \$100 + 5 × \$100 = \$1,500), and invoice 802 does not (\$800 against \$900). Invoice 803, a \$600 invoice with no lines at all, is the bigger problem, and the inner join hides it. That is why a complete test also looks for invoices with no lines, with a left join from Invoices and `WHERE l.InvoiceID IS NULL`. A stored total is safe only when a reconciliation like this is run and its exceptions are followed up.

```drawing
id: FIG-ISC-00351
# The join hides the invoice with no lines
text: A table. 801, Amount: $1,500; Its lines: $1,500; What the query does: Leaves it out: they agree. 802, Amount: $900; Its lines: $800; What the query does: Returns it. 803, Amount: $600; Its lines: None; What the query does: Never sees it.
table Invoice | Amount | Its lines | What the query does
- 801 | $1,500 | $1,500 | Leaves it out: they agree
- 802 | $900 | $800 | __Returns it__
- 803 | $600 | None | __=yellow Never sees it__
[phone]
table Invoice | Amount | Lines | Result
- 801 | $1,500 | $1,500 | Agrees
- 802 | $900 | $800 | __Returned__
- 803 | $600 | None | __=yellow Hidden__
```

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00209">

Panda Industries stores each invoice's total in Invoices.Amount, although the lines in InvoiceLines already determine it, so that statements and agings do not have to add up lines. Clerks can edit both tables. Which of the following controls best makes this deliberate redundancy acceptable?

- `CHECK (Amount > 0)` on Invoices.Amount
  > The check keeps each total positive, but a positive total can still differ from the sum of its lines.
- A `UNIQUE` constraint on Invoices.Amount
  > Two invoices can have the same total. `UNIQUE` would refuse the second and does nothing to keep totals equal to their lines.
- [o] Reconciling each Amount to its lines regularly
  > A stored total is safe only if it stays equal to its parts, and a regular reconciliation, with its exceptions followed up, shows whether it does.
- Dropping InvoiceLines and keeping only the totals
  > This removes the redundancy by throwing away the detail of what was sold, which billing, inventory, and sales analysis need.

Denormalization stores data redundantly on purpose, usually to make reading faster. The question is not whether the design is normalized but whether the redundancy is deliberate, documented in the dictionary, and reconciled. Because Panda's clerks can edit both tables, a total and its lines can drift apart. A reconciliation query that lists each invoice whose Amount differs from the sum of its lines, together with a test for invoices that have no lines at all, shows whether they have.

</MultipleChoice>

### Finding Dependencies in Sample Rows {/* #finding-dependencies-in-sample-rows */}

The normal forms are tests of **dependencies**. One field determines another when each value of the first goes with exactly one value of the second: CustomerID determines CustomerName, and InvoiceID determines CustomerID. On the exam, as in practice, dependencies often have to be judged from a table layout and a few sample rows, and sample rows can do only half the job.

<Picture name="broken-pattern" />

Rows can **disprove** a dependency. If two rows have the same value in one field and different values in another, the first does not determine the second. Bear Co.'s 1NF table shows the Trail Tent at \$400 on every line, but a single line billing it at \$380 would prove that ProductID does not determine UnitPrice.

Rows cannot **prove** one. In the sample Products table, every product has a different list price, so ListPrice appears to determine ProductName, but nothing stops two products from sharing a price tomorrow. Whether a dependency holds is a business rule, and the place to confirm it is the data dictionary or the data's owner: does each item code have exactly one description, or can the description vary by warehouse? So the examiner uses the rows to rule dependencies out and the dictionary to rule them in, and only then decides which normal form a table breaks.

<MultipleChoice id="MCQ-ISC-00210">

An auditor reviews these sample rows from Grizzly Inc.'s Shipments table, whose primary key is ShipmentID:

| ShipmentID | CarrierID | CarrierName | DriverID | DriverName | Weight (pounds) |
|---:|---|---|---|---|---:|
| 901 | C1 | Glacier Freight | D7 | Lee | 1,200 |
| 902 | C2 | Arctic Haul | D9 | Ruiz | 800 |
| 903 | C1 | Glacier Freight | D8 | Patel | 1,200 |
| 904 | C1 | Glacier Freight | D7 | Lee | 450 |

Which dependency do the rows disprove?

- CarrierID determines CarrierName
  > C1 appears three times, always as Glacier Freight, so the rows are consistent with this dependency. They cannot prove it, but they do not disprove it.
- DriverID determines DriverName
  > D7 appears twice, both times as Lee, so the rows are consistent with this dependency.
- [o] CarrierID determines DriverID
  > C1 appears with driver D7 on shipments 901 and 904 and with D8 on shipment 903. One carrier, two drivers: CarrierID does not determine DriverID.
- Weight determines CarrierID
  > Both 1,200-pound shipments went by C1, so the rows happen to fit this pattern. They do not disprove it, though no business rule would make it true.

Sample rows can disprove a dependency but never prove one: two rows with the same value in one field and different values in another show that the first does not determine the second. Only CarrierID and DriverID fail that test, since carrier C1 appears with drivers D7 and D8. The other three pairings fit the rows. Two of them, the carrier's name and the driver's name, are dependencies the business would confirm, and they put the table out of third normal form, because each name depends on a non-key ID. The weight pattern is a coincidence of four rows, which is why the rows rule dependencies out and the dictionary rules them in.

```drawing
id: FIG-ISC-00352
# One carrier with two drivers settles it
text: Two sets of lines drawn from the rows. Each carrier leads to one name: C1 to Glacier Freight and C2 to Arctic Haul, so the rows fit. But C1 leads to two drivers, D7 and D8, which disproves that the carrier determines the driver. C2 leads to D9.
svg h=372 w=1400
<text x="4" y="36" font-weight="500">Carrier and its name</text>
<path d="M134 104L312 104" fill="none" stroke="var(--text)" stroke-width="4" /><path d="M299.6 95.5L312 104L299.6 112.5" fill="none" stroke="var(--text)" stroke-width="4" />
<path d="M134 188L312 188" fill="none" stroke="var(--text)" stroke-width="4" /><path d="M299.6 179.5L312 188L299.6 196.5" fill="none" stroke="var(--text)" stroke-width="4" />
<path d="M20 72H108A16 16 0 0 1 124 88V120A16 16 0 0 1 108 136H20A16 16 0 0 1 4 120V88A16 16 0 0 1 20 72Z" fill="none" stroke="var(--text)" stroke-width="4" /><text x="64" y="117" text-anchor="middle">C1</text>
<path d="M20 156H108A16 16 0 0 1 124 172V204A16 16 0 0 1 108 220H20A16 16 0 0 1 4 204V172A16 16 0 0 1 20 156Z" fill="none" stroke="var(--text)" stroke-width="4" /><text x="64" y="201" text-anchor="middle">C2</text>
<path d="M340 72H608A16 16 0 0 1 624 88V120A16 16 0 0 1 608 136H340A16 16 0 0 1 324 120V88A16 16 0 0 1 340 72Z" fill="none" stroke="var(--text)" stroke-width="4" /><text x="474" y="117" text-anchor="middle">Glacier Freight</text>
<path d="M340 156H608A16 16 0 0 1 624 172V204A16 16 0 0 1 608 220H340A16 16 0 0 1 324 204V172A16 16 0 0 1 340 156Z" fill="none" stroke="var(--text)" stroke-width="4" /><text x="474" y="201" text-anchor="middle">Arctic Haul</text>
<text x="4" y="278" class="ax">One name for each: the rows fit</text>
<text x="860" y="36" font-weight="500">Carrier and its driver</text>
<path d="M990 146L1168 104" fill="none" stroke="var(--green)" stroke-width="5" /><path d="M1154 98.6L1168 104L1157.9 115.1" fill="none" stroke="var(--green)" stroke-width="5" />
<path d="M990 146L1168 188" fill="none" stroke="var(--green)" stroke-width="5" /><path d="M1157.9 176.9L1168 188L1154 193.4" fill="none" stroke="var(--green)" stroke-width="5" />
<path d="M990 272L1168 272" fill="none" stroke="var(--text)" stroke-width="4" /><path d="M1155.6 263.5L1168 272L1155.6 280.5" fill="none" stroke="var(--text)" stroke-width="4" />
<path d="M876 114H964A16 16 0 0 1 980 130V162A16 16 0 0 1 964 178H876A16 16 0 0 1 860 162V130A16 16 0 0 1 876 114Z" fill="none" stroke="var(--text)" stroke-width="4" /><text x="920" y="159" text-anchor="middle">C1</text>
<path d="M876 240H964A16 16 0 0 1 980 256V288A16 16 0 0 1 964 304H876A16 16 0 0 1 860 288V256A16 16 0 0 1 876 240Z" fill="none" stroke="var(--text)" stroke-width="4" /><text x="920" y="285" text-anchor="middle">C2</text>
<path d="M1196 72H1304A16 16 0 0 1 1320 88V120A16 16 0 0 1 1304 136H1196A16 16 0 0 1 1180 120V88A16 16 0 0 1 1196 72Z" fill="var(--tint)" stroke="var(--text)" stroke-width="4" /><text x="1250" y="117" text-anchor="middle">D7</text>
<path d="M1196 156H1304A16 16 0 0 1 1320 172V204A16 16 0 0 1 1304 220H1196A16 16 0 0 1 1180 204V172A16 16 0 0 1 1196 156Z" fill="var(--tint)" stroke="var(--text)" stroke-width="4" /><text x="1250" y="201" text-anchor="middle">D8</text>
<path d="M1196 240H1304A16 16 0 0 1 1320 256V288A16 16 0 0 1 1304 304H1196A16 16 0 0 1 1180 288V256A16 16 0 0 1 1196 240Z" fill="none" stroke="var(--text)" stroke-width="4" /><text x="1250" y="285" text-anchor="middle">D9</text>
<text x="860" y="362" font-weight="500" fill="var(--green-text)">Two drivers for C1: disproved</text>
[phone]
svg h=680 w=760
<text x="4" y="36" font-weight="500">Carrier and its name</text>
<path d="M134 104L312 104" fill="none" stroke="var(--text)" stroke-width="4" /><path d="M299.6 95.5L312 104L299.6 112.5" fill="none" stroke="var(--text)" stroke-width="4" />
<path d="M134 188L312 188" fill="none" stroke="var(--text)" stroke-width="4" /><path d="M299.6 179.5L312 188L299.6 196.5" fill="none" stroke="var(--text)" stroke-width="4" />
<path d="M20 72H108A16 16 0 0 1 124 88V120A16 16 0 0 1 108 136H20A16 16 0 0 1 4 120V88A16 16 0 0 1 20 72Z" fill="none" stroke="var(--text)" stroke-width="4" /><text x="64" y="117" text-anchor="middle">C1</text>
<path d="M20 156H108A16 16 0 0 1 124 172V204A16 16 0 0 1 108 220H20A16 16 0 0 1 4 204V172A16 16 0 0 1 20 156Z" fill="none" stroke="var(--text)" stroke-width="4" /><text x="64" y="201" text-anchor="middle">C2</text>
<path d="M340 72H628A16 16 0 0 1 644 88V120A16 16 0 0 1 628 136H340A16 16 0 0 1 324 120V88A16 16 0 0 1 340 72Z" fill="none" stroke="var(--text)" stroke-width="4" /><text x="484" y="117" text-anchor="middle">Glacier Freight</text>
<path d="M340 156H628A16 16 0 0 1 644 172V204A16 16 0 0 1 628 220H340A16 16 0 0 1 324 204V172A16 16 0 0 1 340 156Z" fill="none" stroke="var(--text)" stroke-width="4" /><text x="484" y="201" text-anchor="middle">Arctic Haul</text>
<text x="4" y="278" class="ax">One name for each: the rows fit</text>
<text x="4" y="348" font-weight="500">Carrier and its driver</text>
<path d="M134 458L312 416" fill="none" stroke="var(--green)" stroke-width="5" /><path d="M298 410.6L312 416L301.9 427.1" fill="none" stroke="var(--green)" stroke-width="5" />
<path d="M134 458L312 500" fill="none" stroke="var(--green)" stroke-width="5" /><path d="M301.9 488.9L312 500L298 505.4" fill="none" stroke="var(--green)" stroke-width="5" />
<path d="M134 584L312 584" fill="none" stroke="var(--text)" stroke-width="4" /><path d="M299.6 575.5L312 584L299.6 592.5" fill="none" stroke="var(--text)" stroke-width="4" />
<path d="M20 426H108A16 16 0 0 1 124 442V474A16 16 0 0 1 108 490H20A16 16 0 0 1 4 474V442A16 16 0 0 1 20 426Z" fill="none" stroke="var(--text)" stroke-width="4" /><text x="64" y="471" text-anchor="middle">C1</text>
<path d="M20 552H108A16 16 0 0 1 124 568V600A16 16 0 0 1 108 616H20A16 16 0 0 1 4 600V568A16 16 0 0 1 20 552Z" fill="none" stroke="var(--text)" stroke-width="4" /><text x="64" y="597" text-anchor="middle">C2</text>
<path d="M340 384H628A16 16 0 0 1 644 400V432A16 16 0 0 1 628 448H340A16 16 0 0 1 324 432V400A16 16 0 0 1 340 384Z" fill="var(--tint)" stroke="var(--text)" stroke-width="4" /><text x="484" y="429" text-anchor="middle">D7</text>
<path d="M340 468H628A16 16 0 0 1 644 484V516A16 16 0 0 1 628 532H340A16 16 0 0 1 324 516V484A16 16 0 0 1 340 468Z" fill="var(--tint)" stroke="var(--text)" stroke-width="4" /><text x="484" y="513" text-anchor="middle">D8</text>
<path d="M340 552H628A16 16 0 0 1 644 568V600A16 16 0 0 1 628 616H340A16 16 0 0 1 324 600V568A16 16 0 0 1 340 552Z" fill="none" stroke="var(--text)" stroke-width="4" /><text x="484" y="597" text-anchor="middle">D9</text>
<text x="4" y="674" font-weight="500" fill="var(--green-text)">Two drivers for C1: disproved</text>
```

</MultipleChoice>

---

## Examining a Database's Structure {/* #examining-a-databases-structure */}

<Picture name="schema-inspection" />

The blueprint task combines the three tests. Work through them in this order:

1. **Gather the evidence:** the schema (table definitions or a catalog listing), the data dictionary, an ER diagram if one exists, and read access to the data.
2. **Entity integrity.** Does every table declare a primary key? Query for duplicate and NULL keys.
3. **Referential integrity.** Is every relationship a declared foreign key, and is enforcement on? Query for orphans with a left join, and check the delete rules: `CASCADE` from a master file to financial transactions is a red flag.
4. **Domain integrity.** Do the types fit? Are required fields `NOT NULL`, alternate keys `UNIQUE`, and allowed values enforced by `CHECK` or a lookup table? Query for values outside the rules.
5. **Data dictionary.** Does it exist, cover every field, agree with the schema, and name an owner for each table? Are its updates part of change management?
6. **Normalization.** Look for fields holding lists, numbered repeating columns, fields that depend on part of a composite key, and fields that describe another non-key field. Ask whether each redundancy is deliberate, documented, and reconciled.
7. **Conclude.** For each problem, state the rule it breaks, the error it allows, whether that error has already happened, and the fix: correct the data, then add the constraint or change the design so it cannot recur.

<MultipleChoice id="MCQ-ISC-00211">

Grizzly Inc.'s data dictionary says every invoice must have an InvoiceDate, the date the goods shipped. The schema declares the field without `NOT NULL`, and a query finds 14 invoices with no date. Which response best closes the finding?

- Declare InvoiceDate `NOT NULL` and leave the 14 existing rows as they are
  > Most databases refuse to add `NOT NULL` while rows break it, and where a rule can be added without checking old rows, the 14 invoices would still escape every cutoff test.
- Change the dictionary to say that InvoiceDate is optional
  > This makes the documentation match the error. An invoice with no date cannot be assigned to a period, so the dictionary's rule is the right one.
- [o] Supply the 14 dates from shipping records, then declare `NOT NULL`
  > Correcting the data first deals with the errors that have already happened, and the constraint then keeps them from recurring.
- Have the billing screen require a date on each new invoice
  > An application check protects only the data entered through that screen. Imports and direct inserts would still save invoices with no date.

The last step of an examination is to conclude on each finding: the rule it breaks (domain integrity, as the dictionary defines it), the error it allows (an invoice that escapes period cutoff), whether the error has already happened (14 times), and the fix. The fix has two parts, in this order. First correct the data, here from the shipping records, since the dictionary defines the date as the shipping date. Then add the constraint, so that the database itself refuses a missing date from any source.

</MultipleChoice>

### Rules That Span Rows or Tables {/* #rules-that-span-rows-or-tables */}

<Picture name="min-max-gate" />

Each kind of constraint tests one thing. A `CHECK` tests a condition on the fields of the row being saved, so it can do arithmetic with them and compare them, as in `CHECK (Quantity * UnitCost <= 100000)`, but in most databases it cannot look at other rows or other tables. `UNIQUE` and the primary key compare one value across rows, and a foreign key looks up one row in another table, but neither adds anything up. Many business rules need more than that:

| Rule | Why no constraint applies it |
|---|---|
| An invoice's Amount equals the total of its lines | It adds up rows in another table |
| A customer's open invoices stay within its credit limit | It adds up rows and compares the total with another table |
| A PO of \$15,000 or more is approved by the purchasing manager | The PO's total comes from its lines |
| A payment is not dated before the invoice it pays | It compares the row with a row in another table |

Rules like these are applied by the application or by a trigger, which can query other tables and refuse the change. An examiner treats both with the caution that [disabled constraints](./relational-databases.md#declared-is-not-the-same-as-enforced) call for: an application can be bypassed by imports and direct changes, and a trigger can be switched off, often for the same bulk loads and migrations. So for each such rule, the examiner finds out where it is applied and tests the data with a query, such as the reconciliation of stored totals under denormalization above, or the credit limit test in [SQL Joins and Query Review](./sql-joins-and-query-review.md#example-customers-over-their-credit-limit).

<MultipleChoice id="MCQ-ISC-00212">

Panda Industries' POLines table holds PONumber, LineNumber, ItemCode, Quantity, and UnitCost. Its other tables hold customers, invoices, invoice lines, and payments. Which of the following rules could Panda apply with a `CHECK` constraint?

- Each customer's open invoices total no more than its credit limit
  > This adds up a customer's invoices and compares the total with a field in Customers. A `CHECK` sees only the row being saved.
- Each invoice's Amount equals the total of the invoice's lines
  > The lines are rows in another table. Keeping the total equal to them takes a trigger or a reconciliation.
- Each payment is dated on or after the invoice it pays
  > The invoice's date sits in another table, out of reach of a `CHECK` on Payments.
- [o] Each PO line's quantity times unit cost is under \$100,000
  > Quantity and UnitCost are fields of the same row, and a `CHECK` can do arithmetic with them: `CHECK (Quantity * UnitCost < 100000)`.

A `CHECK` tests a condition on the row being saved. It can compare that row's fields and do arithmetic with them, but in most databases it cannot read other rows or other tables. A limit on a line's extended cost uses only Quantity and UnitCost from the same row, so a `CHECK` on POLines can apply it. The other three rules each need data from other rows or tables, so they fall to a trigger or the application, and the examiner tests them with queries.

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00213">

Kodiak Corp. applies its credit rule, that a customer's open invoices may not exceed its credit limit, with a trigger on the Invoices table. During a data migration, the database administrator disabled the trigger for two days and then enabled it again. Which of the following responses by the auditor best addresses the risk?

- [o] Query the data for customers whose open invoices exceed their limits
  > A disabled trigger refuses nothing, so invoices saved during the migration may break the rule. Only a test of the data shows whether any do.
- Confirm that the trigger is enabled now, which shows the rule held all year
  > The trigger's state today says nothing about the two days it was off. Invoices saved then were never checked.
- Recommend replacing the trigger with a `CHECK` constraint on Invoices
  > A `CHECK` sees only the row being saved, so it cannot add up a customer's invoices or read its credit limit.
- Recommend replacing the trigger with a foreign key from Invoices to Customers
  > A foreign key checks only that the customer exists. It cannot compare a total with the credit limit.

Rules that span rows or tables are applied by triggers or by the application, and both can be switched off or bypassed, just as constraints can. Enabling the trigger again protects new invoices but does nothing about those saved while it was off, so the auditor tests the data: total each customer's open invoices, compare the total with its credit limit, and follow up every exception, looking first at invoices saved during the migration. Neither a `CHECK` nor a foreign key could apply this rule.

</MultipleChoice>

---

## Example: Examining Polar Inc.'s Purchasing Database {/* #example-examining-polar-incs-purchasing-database */}

<Picture name="new-purchasing-system" />

**Polar Inc.** moved its purchasing system to a new database during the year, and its internal auditor examines the structure before relying on the system's reports. Polar's policy requires the purchasing manager's approval for any purchase order (PO) of \$15,000 or more; below that, the buyer's own approval is enough. The auditor receives the schema, an excerpt from the data dictionary, and sample rows. Six problems are planted in them. Try to find them before reading the solution.

### The Schema {/* #the-schema */}

```sql db=empty
CREATE TABLE Vendors (
  VendorID     INTEGER PRIMARY KEY,
  VendorName   VARCHAR(60) NOT NULL,
  TaxID        CHAR(10),
  BankAccount1 VARCHAR(20),
  BankAccount2 VARCHAR(20)
);

CREATE TABLE PurchaseOrders (
  PONumber  INTEGER,
  VendorID  INTEGER NOT NULL REFERENCES Vendors (VendorID),
  PODate    DATE NOT NULL,
  BuyerID   INTEGER NOT NULL,
  BuyerName VARCHAR(40)
);

CREATE TABLE POLines (
  PONumber   INTEGER NOT NULL,
  LineNumber INTEGER NOT NULL,
  ItemCode   VARCHAR(12) NOT NULL,
  Quantity   INTEGER NOT NULL,
  UnitCost   DECIMAL(12, 2) NOT NULL,
  PRIMARY KEY (PONumber, LineNumber)
);
```

### The Data Dictionary (Excerpt) {/* #the-data-dictionary-excerpt */}

| Field | Type | Key | Required | Rule |
|---|---|---|---|---|
| Vendors.VendorID | Integer | Primary | Yes | Assigned by the system |
| Vendors.TaxID | Text, 10 | Alternate | Yes | Format NN-NNNNNNN; one vendor record per TIN |
| Vendors.BankAccount1, BankAccount2 | Text, 20 | None | No | Accounts for payments; changes approved by the treasurer |
| PurchaseOrders.PONumber | Integer | Primary | Yes | Assigned by the system in sequence |
| PurchaseOrders.VendorID | Integer | Foreign, to Vendors | Yes | Must be an approved vendor |
| PurchaseOrders.BuyerID | Integer | None | Yes | Employee number of the buyer |
| PurchaseOrders.BuyerName | Text, 40 | None | No | Buyer's name |
| POLines.Quantity | Integer | None | Yes | Whole number greater than 0 |
| POLines.UnitCost | Decimal(12, 2) | None | Yes | Agreed price per unit |

### Sample Rows {/* #sample-rows */}

**Vendors**

| VendorID | VendorName | TaxID | BankAccount1 | BankAccount2 |
|---:|---|---|---|---|
| 210 | Arctic Paper Co. | 36-1234567 | 1001-22 | NULL |
| 220 | Glacier Freight | 36-7654321 | 2002-35 | NULL |
| 230 | Tundra Supply | 36-5550001 | 3003-41 | 4004-58 |
| 240 | Tundra Supply Inc. | 36-5550001 | 5005-63 | NULL |

**PurchaseOrders**

| PONumber | VendorID | PODate | BuyerID | BuyerName |
|---:|---:|---|---:|---|
| 7001 | 210 | 2026-10-02 | 31 | Dana Cole |
| 7002 | 220 | 2026-10-09 | 32 | Sam Ortiz |
| 7003 | 230 | 2026-10-15 | 31 | Dana Cole |
| 7003 | 220 | 2026-10-16 | 32 | Sam Ortiz |
| 7004 | 260 | 2026-10-20 | 31 | D. Cole |
| 7005 | 240 | 2026-10-28 | 32 | Sam Ortiz |

**POLines**

| PONumber | LineNumber | ItemCode | Quantity | UnitCost |
|---:|---:|---|---:|---:|
| 7001 | 1 | PAPER-A4 | 200 | 25.00 |
| 7002 | 1 | FREIGHT | 1 | 1800.00 |
| 7003 | 1 | LABELS | 1000 | 0.40 |
| 7004 | 1 | CONSULT | 40 | 300.00 |
| 7005 | 1 | BOXES | 4000 | 4.00 |
| 7005 | 2 | BOXES | -300 | 4.00 |

### Solution {/* #solution */}

<Picture name="audit" />

Each query below was run against these rows in SQLite, with foreign key enforcement off, as the auditor found the database.

**1. PurchaseOrders has no primary key (entity integrity).** The dictionary calls PONumber the primary key, but the schema declares none. This query returns PO 7003, which appears twice, once for Tundra Supply and once for Glacier Freight:

```sql db=polar-purchasing
SELECT PONumber, COUNT(*) AS Times
FROM PurchaseOrders
GROUP BY PONumber
HAVING COUNT(*) > 1;
```

Receipts, vendor invoices, and lines are all matched to POs by number, so anything for PO 7003 can attach to the wrong order, and the three-way match can approve one vendor's invoice against the other vendor's PO. A report that joins lines to POs gives PO 7003's \$400 of labels to both vendors. And POLines cannot declare a foreign key to PurchaseOrders at all, because a foreign key must point to a primary or unique key. **Fix:** confirm which order the labels belong to, renumber the other, declare PONumber the primary key with system-assigned numbers, and add the foreign key from POLines.

**2. The foreign key to Vendors is not enforced (referential integrity).** The schema declares `REFERENCES Vendors`, yet PO 7004 points to vendor 260, which does not exist:

```sql db=polar-purchasing
SELECT po.PONumber, po.VendorID
FROM PurchaseOrders AS po
LEFT JOIN Vendors AS v ON po.VendorID = v.VendorID
WHERE v.VendorID IS NULL;
```

An orphan behind a declared foreign key means enforcement was off when the row was saved; the database administrator confirms that it was switched off for the migration and never switched back on. PO 7004 is a \$12,000 consulting order (40 hours at \$300) to a vendor that never went through vendor approval or a TIN check, which is the profile of a fictitious vendor, and any report that joins orders to vendors leaves it out. A reconciliation catches the first two findings together: a report of orders by vendor built with inner joins totals \$22,400, while POLines totals \$34,000. The \$11,600 gap is PO 7004's \$12,000, which the report omits, less the \$400 of labels it counts twice. **Fix:** investigate PO 7004 before paying anything on it, turn enforcement on, and run the orphan check on every relationship.

```drawing
id: FIG-ISC-00047
# Two errors leave the report $11,600 short
text: From the $34,000 in Polar Inc.'s POLines table to the $22,400 in its report by vendor. The report leaves out the $12,000 of PO 7004, whose vendor does not exist, and counts PO 7003's $400 of labels twice. The net gap is $11,600.
bridge
- (start) POLines | 34000
- PO 7004 left out | -12000
- PO 7003 counted twice | +400
- (total) The report | 22400
[phone]
table
- POLines | $34,000
- PO 7004 left out | -$12,000
- PO 7003 counted twice | +$400
- (total) The report | $22,400
```

**3. A quantity violates its dictionary definition (domain integrity).** The dictionary requires a whole number greater than 0, the schema has no `CHECK`, and `SELECT * FROM POLines WHERE Quantity <= 0` returns line 2 of PO 7005: -300 boxes at \$4.00. PO 7005 orders 4,000 boxes for \$16,000, and the negative line nets \$1,200 off, leaving a total of \$14,800, just under the \$15,000 threshold. Whether it was a return keyed in the wrong place or a deliberate way around the threshold, the line let a \$16,000 order go out on the buyer's approval alone. **Fix:** add `CHECK (Quantity > 0)`, record returns through debit memos, and have the purchasing manager review PO 7005.

```drawing
id: FIG-ISC-00048
# A line of -300 boxes slips the order under the limit
text: Polar Inc.'s PO 7005, twice, against the $15,000 approval limit. What was ordered, 4,000 boxes for $16,000, is over the limit. With a second line of -300 boxes, or -$1,200, the total is $14,800, just under it, so the buyer's approval was enough.
svg h=440
<text x="0" y="120" font-weight="500">What was ordered: $16,000</text><rect x="0" y="142" width="1600" height="64" fill="var(--road)" /><text x="0" y="284" font-weight="500">What the total says: $14,800</text><rect x="0" y="306" width="1480" height="64" fill="var(--road)" /><path d="M1500 60V390" fill="none" stroke="var(--green)" stroke-width="5" /><text x="1512" y="40" text-anchor="middle" fill="var(--green-text)">Limit: $15,000</text><text x="0" y="424" class="ax">After a second line of -300 boxes, or -$1,200</text>
[phone]
svg h=490 w=760
<text x="0" y="120" font-weight="500">What was ordered: $16,000</text><rect x="0" y="142" width="736" height="64" fill="var(--road)" /><text x="0" y="284" font-weight="500">What the total says: $14,800</text><rect x="0" y="306" width="680.8" height="64" fill="var(--road)" /><path d="M690 60V390" fill="none" stroke="var(--green)" stroke-width="5" /><text x="690" y="40" text-anchor="end" fill="var(--green-text)">Limit: $15,000</text><text x="0" y="424" class="ax"><tspan x="0">After a second line of -300 boxes,</tspan><tspan x="0" dy="46">or -$1,200</tspan></text>
```

**4. BankAccount1 and BankAccount2 are a repeating group (1NF).** A vendor with a third account does not fit, so someone will overwrite an account and lose the record of where past payments went. Every test on bank accounts must read both columns: a match of vendor accounts to employee accounts that reads only BankAccount1 misses Tundra Supply's 4004-58. And there is nowhere to record when each account was added and who approved it, which is the evidence needed to catch a fraudulent change of bank details. **Fix:** a VendorBankAccounts table with one row per account, recording the date added and the approver.

**5. BuyerName depends on BuyerID (3NF, transitive dependency).** The name describes the buyer, not the order, and storing it on every PO has already produced an update anomaly:

```sql db=polar-purchasing
SELECT BuyerID, COUNT(DISTINCT BuyerName) AS Names
FROM PurchaseOrders
GROUP BY BuyerID
HAVING COUNT(DISTINCT BuyerName) > 1;
```

<Picture name="same-buyer-two-names" />

The query returns buyer 31, who is "Dana Cole" on POs 7001 and 7003 but "D. Cole" on PO 7004, the \$12,000 order to the unknown vendor. A review of purchasing by buyer name splits Dana Cole's activity in two. **Fix:** a Buyers table keyed by BuyerID, holding the name and approval limit, with BuyerID in PurchaseOrders declared a foreign key to it and BuyerName removed.

**6. The dictionary's TaxID rule is missing from the schema.** The dictionary says TaxID is a required alternate key, one vendor record per TIN, but the schema declares it with neither `NOT NULL` nor `UNIQUE`. Grouping Vendors by TaxID with `HAVING COUNT(*) > 1` returns 36-5550001, shared by Tundra Supply (230) and Tundra Supply Inc. (240). Duplicate vendor records let the same invoice be paid once under each record, and they split the vendor's purchase history. These two also pay into different bank accounts, and vendor 240 is the one that received PO 7005. **Fix:** confirm the genuine bank account through a known contact, merge the records, declare `TaxID CHAR(10) NOT NULL UNIQUE` (the database refuses the constraint until the duplicate is gone), and compare dictionary and schema as part of change management.

Two features look odd but are sound. The composite key (PONumber, LineNumber) is right for a table of lines, and UnitCost is the price agreed for that order, a fact about the line rather than a copy of a catalog price.

| Finding | Rule broken | Evidence in the data |
|---|---|---|
| 1. No primary key on PurchaseOrders | Entity integrity | PO 7003 appears twice |
| 2. Foreign key to Vendors not enforced | Referential integrity | PO 7004 to vendor 260, \$12,000 |
| 3. Quantity below zero | Domain integrity, as the dictionary defines it | PO 7005 line 2, -300 |
| 4. BankAccount1 and BankAccount2 | 1NF: repeating group | Vendor 230 has two accounts |
| 5. BuyerName stored on each PO | 3NF: transitive dependency | Buyer 31 under two names |
| 6. TaxID neither unique nor required | Dictionary disagrees with schema | Vendors 230 and 240 share a TIN |

After the data is cleaned, the corrected design closes each finding with a constraint:

```sql db=empty
CREATE TABLE Buyers (
  BuyerID       INTEGER PRIMARY KEY,
  BuyerName     VARCHAR(40) NOT NULL,
  ApprovalLimit DECIMAL(12, 2) NOT NULL
);

CREATE TABLE Vendors (
  VendorID   INTEGER PRIMARY KEY,
  VendorName VARCHAR(60) NOT NULL,
  TaxID      CHAR(10) NOT NULL UNIQUE
);

CREATE TABLE VendorBankAccounts (
  VendorID      INTEGER NOT NULL REFERENCES Vendors (VendorID),
  AccountNumber VARCHAR(20) NOT NULL,
  AddedOn       DATE NOT NULL,
  ApprovedBy    INTEGER NOT NULL,
  PRIMARY KEY (VendorID, AccountNumber)
);

CREATE TABLE PurchaseOrders (
  PONumber INTEGER PRIMARY KEY,
  VendorID INTEGER NOT NULL REFERENCES Vendors (VendorID),
  PODate   DATE NOT NULL,
  BuyerID  INTEGER NOT NULL REFERENCES Buyers (BuyerID)
);

CREATE TABLE POLines (
  PONumber   INTEGER NOT NULL REFERENCES PurchaseOrders (PONumber),
  LineNumber INTEGER NOT NULL,
  ItemCode   VARCHAR(12) NOT NULL,
  Quantity   INTEGER NOT NULL CHECK (Quantity > 0),
  UnitCost   DECIMAL(12, 2) NOT NULL CHECK (UnitCost > 0),
  PRIMARY KEY (PONumber, LineNumber)
);
```

With enforcement on, this design refuses a second vendor with TIN 36-5550001, a second PO 7005, a PO to vendor 260, and a line with a quantity of -300.

<MultipleChoice id="MCQ-ISC-00214">

An auditor examining Polar Inc.'s purchasing database receives its schema, which declares the tables, fields, keys, and constraints, and its data dictionary, but none of its rows. Which of the following problems could the auditor identify from these documents alone?

- [o] Vendor bank accounts are kept in two numbered fields.
  > The schema itself declares BankAccount1 and BankAccount2, a repeating group, so the design flaw is visible without looking at a single row.
- PO 7004 is issued to vendor 260, which does not exist.
  > The schema declares the foreign key to Vendors. Only the data shows that enforcement was off and an orphan was saved.
- Buyer 31 appears on purchase orders under two names.
  > The schema shows that BuyerName is stored on each order, a design that allows inconsistent names, but only the rows show that it has happened.
- Vendors 230 and 240 share one taxpayer number.
  > Comparing the schema with the dictionary shows that TaxID is not declared `UNIQUE`, but only the rows show that two vendors actually share a TIN.

The schema and the dictionary show what the database allows; only the data shows what has happened. From the documents alone the auditor could find design flaws: the repeating bank account fields, BuyerName stored on each order, and the TaxID rule missing from the schema. A foreign key that is declared but not enforced needs the data (or a question to the administrator about enforcement), and so does every consequence: the orphan PO 7004, the two names for buyer 31, and the shared TIN. That is why an examiner first gathers both the documents and read access to the data.

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00215">

In Kodiak Corp.'s purchasing database, which enforces no keys, the POLines table totals \$50,000. PO 9002, whose lines total \$2,500, appears twice in PurchaseOrders, once for each of two existing vendors. PO 9004, whose lines total \$6,000, points to a vendor that does not exist. Every other PO appears once, for an existing vendor. A report joins POLines to PurchaseOrders, and PurchaseOrders to Vendors, with inner joins. What total does the report show?

- \$41,500
  > This drops PO 9002's lines along with PO 9004's. A duplicated PO number does not remove lines from an inner join; it matches each line twice.
- \$44,000
  > This drops the orphan PO 9004 but counts PO 9002's lines only once. Each of those lines matches both rows numbered 9002, so it is counted twice.
- [o] \$46,500
  > The inner join to Vendors drops PO 9004's \$6,000, and the duplicate PO number counts PO 9002's \$2,500 a second time: \$50,000 - \$6,000 + \$2,500.
- \$52,500
  > This counts PO 9002 twice but keeps PO 9004. An inner join drops a row with no match, so the orphan's \$6,000 falls out.

Inner joins keep only rows with a match on both sides, and they repeat a row once for every match. PO 9004's lines match its purchase order, but that order matches no vendor, so its \$6,000 drops out. Each of PO 9002's lines matches two purchase order rows, so its \$2,500 appears twice. The report totals \$50,000 - \$6,000 + \$2,500 = \$46,500. The \$3,500 gap from POLines is the net of two errors, a \$6,000 omission and a \$2,500 double count, so a reconciliation finds both only if each part of the difference is explained.

</MultipleChoice>

---

## Summary {/* #summary */}

| Topic | Key Point |
|---|---|
| Anomalies | Update, insert, and delete anomalies come from storing one fact in several places |
| 1NF, 2NF, 3NF | Atomic values and no repeating groups; no partial dependencies; no transitive dependencies |
| Denormalization | Deliberate redundancy for faster reading, acceptable when documented and reconciled |
| Enforcement | Test the data: constraints can be disabled, and application checks can be bypassed |

---

## Common Traps {/* #common-traps */}

- **Repeated values are not always redundancy.** A foreign key repeats by design, and a price copied onto an invoice line records what was charged. Ask whether the field describes the record it sits in.
- **2NF is only about composite keys.** A 1NF table whose only key is a single field is already in 2NF; a field that depends on another non-key field is a 3NF problem.
- **A declared constraint proves nothing until the data agrees.** An orphan, a duplicate key, or a forbidden value in the data means the rule was not applied, whatever the schema says.
- **A denormalized warehouse is not a deficiency in itself.** The question is whether the redundancy is deliberate and controlled.

---

## Practice Questions {/* #practice-questions */}

1. {/* #PRB-ISC-00021 */} **Polar Inc.**'s Orders table has the fields OrderID (the primary key), CustomerID, CustomerName, CustomerCity, and OrderTotal. Which normal form does the table violate, what problem can that cause, and how would you fix it?

2. {/* #PRB-ISC-00022 */} A timesheet table has the composite primary key (EmployeeID, ProjectID) and the fields HoursWorked, EmployeeName, and ProjectBudget. Which normal form does it violate, and how would you fix it?

3. {/* #PRB-ISC-00023 */} **Bear Co.**'s data warehouse has a customer dimension table that repeats each customer's region name and regional manager on every customer row. An IT reviewer reports this as a normalization deficiency. Do you agree?

:::tip[Answers]

1. It violates **third normal form (3NF)**. CustomerName and CustomerCity depend on CustomerID, a non-key field, rather than on OrderID (a transitive dependency). Every order repeats the customer's details, so when a customer moves, every one of its order rows must be updated, and missing one leaves the data inconsistent. Move CustomerName and CustomerCity to a Customers table keyed by CustomerID, and keep CustomerID in Orders as a foreign key, with **referential integrity** enforced so that no order can point to a customer who does not exist.

2. It violates **second normal form (2NF)**. EmployeeName depends only on EmployeeID and ProjectBudget only on ProjectID, so each depends on part of the key. Move them to an Employees table and a Projects table, and keep the timesheet table as (EmployeeID, ProjectID, HoursWorked) with both IDs as foreign keys. It is then a junction table for the many-to-many relationship between employees and projects.

3. **Not necessarily.** Star schema dimensions are denormalized on purpose, so reports need fewer joins. The design is acceptable if the table is loaded by a controlled ETL process from normalized sources, users cannot edit it, each load is reconciled to the source, and the design is documented in the data dictionary. It would be a deficiency if users updated the table directly, because then the anomalies normalization prevents could occur.

:::

## Review Questions {/* #review-questions */}

These questions review the whole chapter. Some combine rules from more than one section.

<MultipleChoice id="MCQ-ISC-00216">

Kodiak Corp.'s Orders table has the primary key OrderID and the fields OrderDate, CustomerID, CustomerName, and CustomerPhone, each holding a single value. A clerk enters a customer's new telephone number on three recent orders but not on 40 older ones. Which problem has occurred, and which normal form does the table break, respectively?

- [o] An update anomaly; third normal form
  > The number is stored on many rows and was changed on only some, and it depends on CustomerID, a non-key field: a transitive dependency.
- An update anomaly; second normal form
  > Second normal form concerns fields that depend on part of a composite key. OrderID is a single field, so the table is in 2NF.
- An update anomaly; first normal form
  > Every field holds one value and there is no repeating group, so the table is in 1NF. Repetition across rows is a question for the higher forms.
- An insert anomaly; third normal form
  > An insert anomaly is a fact that cannot be recorded until an unrelated one exists. Here a fact was recorded and then changed in only some places.

Storing a fact on many rows invites an update anomaly: change it in some places and the table gives two answers. The cause is the design. CustomerName and CustomerPhone describe the customer, so they depend on CustomerID, a non-key field, rather than on OrderID: a transitive dependency, which third normal form forbids. Moving them to a Customers table keyed by CustomerID stores each number once, so one change updates it everywhere.

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00217">

Grizzly Inc. tracks sales in one table with a row for each product on each order. Its primary key is (OrderID, ProductID), and its other fields are Quantity, ProductName, OrderDate, CustomerID, and CustomerName. Each order is for one customer. How many tables result when the table is normalized to third normal form?

- 1
  > This treats the table as already in third normal form because every field holds one value. That makes it 1NF only: several fields depend on part of the key.
- 2
  > This moves every field that depends on part of the key into one table, but the product fields depend on ProductID and the order fields on OrderID, so they need separate tables.
- 3
  > This stops at second normal form. Orders would still hold CustomerName, which depends on CustomerID, a non-key field.
- [o] 4
  > Order lines, products, orders, and customers each get a table keyed by what their fields depend on.

Test each field against the key. Quantity depends on the whole key, so it stays in the lines table, keyed by (OrderID, ProductID). ProductName depends on ProductID alone, and OrderDate and CustomerID on OrderID alone, so second normal form moves them to Products and Orders. CustomerName depends on CustomerID, a non-key field in Orders, so third normal form moves it to Customers. The result is four tables, and joining them on their keys rebuilds the original rows.

```drawing
id: FIG-ISC-00353
# Each field sits with the key that it depends on
text: Four tables joined by their keys. Customers has CustomerID and CustomerName. Orders has OrderID, OrderDate, and CustomerID. Order lines has OrderID, ProductID, and Quantity, with the first two as its key. Products has ProductID and ProductName.
svg h=304 w=1642
<path d="M4 54H332V118H4Z" fill="var(--tint)" />
<text x="8" y="34" font-weight="500">Customers</text>
<path d="M4 54H332V240H4Z" fill="none" stroke="var(--text)" stroke-width="4" />
<text x="26" y="100" font-weight="500">`CustomerID`</text>
<text x="26" y="158">`CustomerName`</text>
<path d="M440 54H768V118H440Z" fill="var(--tint)" />
<text x="444" y="34" font-weight="500">Orders</text>
<path d="M440 54H768V240H440Z" fill="none" stroke="var(--text)" stroke-width="4" />
<text x="462" y="100" font-weight="500">`OrderID`</text>
<text x="462" y="158">`OrderDate`</text>
<text x="462" y="216">`CustomerID`</text>
<path d="M876 118H1204V176H876Z" fill="var(--tint)" />
<path d="M876 54H1204V118H876Z" fill="var(--tint)" />
<text x="880" y="34" font-weight="500">Order lines</text>
<path d="M876 54H1204V240H876Z" fill="none" stroke="var(--text)" stroke-width="4" />
<text x="898" y="100" font-weight="500">`OrderID`</text>
<text x="898" y="158" font-weight="500">`ProductID`</text>
<text x="898" y="216">`Quantity`</text>
<path d="M1312 54H1640V118H1312Z" fill="var(--tint)" />
<text x="1316" y="34" font-weight="500">Products</text>
<path d="M1312 54H1640V240H1312Z" fill="none" stroke="var(--text)" stroke-width="4" />
<text x="1334" y="100" font-weight="500">`ProductID`</text>
<text x="1334" y="158">`ProductName`</text>
<path d="M332 89L386 89L386 205L440 205" fill="none" stroke="var(--road)" stroke-width="5" />
<path d="M768 89L822 89L822 89L876 89" fill="none" stroke="var(--road)" stroke-width="5" />
<path d="M1204 147L1258 147L1258 89L1312 89" fill="none" stroke="var(--road)" stroke-width="5" />
<text x="0" y="296" class="ax">Shaded: the primary key</text>
[phone]
svg h=594 w=800
<path d="M2 54H338V118H2Z" fill="var(--tint)" />
<text x="6" y="34" font-weight="500">Customers</text>
<path d="M2 54H338V240H2Z" fill="none" stroke="var(--text)" stroke-width="4" />
<text x="24" y="100" font-weight="500">`CustomerID`</text>
<text x="24" y="158">`CustomerName`</text>
<path d="M422 54H758V118H422Z" fill="var(--tint)" />
<text x="426" y="34" font-weight="500">Orders</text>
<path d="M422 54H758V240H422Z" fill="none" stroke="var(--text)" stroke-width="4" />
<text x="444" y="100" font-weight="500">`OrderID`</text>
<text x="444" y="158">`OrderDate`</text>
<text x="444" y="216">`CustomerID`</text>
<path d="M2 344H338V408H2Z" fill="var(--tint)" />
<text x="6" y="324" font-weight="500">Products</text>
<path d="M2 344H338V530H2Z" fill="none" stroke="var(--text)" stroke-width="4" />
<text x="24" y="390" font-weight="500">`ProductID`</text>
<text x="24" y="448">`ProductName`</text>
<path d="M422 408H758V466H422Z" fill="var(--tint)" />
<path d="M422 344H758V408H422Z" fill="var(--tint)" />
<text x="426" y="324" font-weight="500">Order lines</text>
<path d="M422 344H758V530H422Z" fill="none" stroke="var(--text)" stroke-width="4" />
<text x="444" y="390" font-weight="500">`OrderID`</text>
<text x="444" y="448" font-weight="500">`ProductID`</text>
<text x="444" y="506">`Quantity`</text>
<path d="M338 89L380 89L380 205L422 205" fill="none" stroke="var(--road)" stroke-width="5" />
<path d="M338 379L380 379L380 437L422 437" fill="none" stroke="var(--road)" stroke-width="5" />
<path d="M758 89L790 89L790 379L758 379" fill="none" stroke="var(--road)" stroke-width="5" />
<text x="0" y="586" class="ax">Shaded: the primary key</text>
```

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00218">

The data dictionary entry for Panda Industries' PurchaseOrders.BuyerName reads: "Buyer's name. Source: copied from the Employees table when the purchase order is created." PurchaseOrders also holds BuyerID, the buyer's employee number. What does the entry suggest to an examiner?

- BuyerName is a foreign key, so it should be declared `REFERENCES Employees`
  > A foreign key holds the parent's primary key, here the employee number, which BuyerID already holds. A name is not a key.
- [o] BuyerName repeats data held elsewhere and depends on BuyerID, not the PO
  > The source shows that the name is copied from Employees, and BuyerID determines it, a transitive dependency that third normal form removes.
- BuyerName is calculated, so the dictionary should record its formula
  > Copying a value is not calculating one. The issue is that the same fact is stored in two tables.
- BuyerName is an alternate key, so it should be declared `UNIQUE`
  > A buyer issues many purchase orders, so the name repeats in the table by design, and `UNIQUE` would allow each buyer only one PO.

The dictionary's source element shows where each field's values come from, and a source that says "copied from another table" is a signal to look for redundancy. BuyerName depends on BuyerID, a non-key field, rather than on the PO number: a transitive dependency. Unlike a price charged, which can differ from the list price, the name records nothing about the order that BuyerID does not already record, and copies of one fact can disagree. The fix is to drop BuyerName and read the name from Employees through BuyerID.

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00219">

While normalizing, a developer splits Bear Co.'s second normal form Invoices table, with the fields InvoiceID, CustomerID, CustomerName, and CreditLimit. CustomerName and CreditLimit move to a new Customers table keyed by CustomerID, and, to avoid storing anything twice, the developer also removes CustomerID from Invoices. What is the result?

- Nothing is lost, because each fact is now stored exactly once
  > A foreign key is not a repeated fact; it is the link between the tables. Without it, the fact of which customer each invoice belongs to is gone.
- Nothing is lost, because a join on CustomerName rebuilds the link
  > CustomerName is no longer in Invoices, so the two tables share no field to join on.
- [o] The tables no longer show which customer each invoice is for
  > Removing CustomerID from Invoices removed the only link between an invoice and its customer, so joining the tables cannot rebuild the original rows.
- Invoices now breaks entity integrity, because it lost a key field
  > InvoiceID is still the primary key, unique and never NULL. CustomerID was a foreign key, and losing it breaks the link, not entity integrity.

Third normal form moves the customer's details to a Customers table but leaves CustomerID in Invoices as a foreign key, because which customer an invoice belongs to is a fact about the invoice. A foreign key repeats by design and is not redundancy. Without it, no join can rebuild the original rows, so the split is not lossless: Bear would still know its invoices and its customers, but not who owes what. The correct result keeps CustomerID in Invoices as a foreign key to Customers (CustomerID, CustomerName, CreditLimit).

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00220">

An examiner finds that Grizzly Inc.'s InvoiceLines table declares Quantity as `INTEGER NOT NULL` with no `CHECK`, although the data dictionary requires a quantity greater than 0. A query for lines with a quantity of 0 or less returns no rows. What should the examiner conclude?

- No finding, because the data hold no invalid quantities
  > Clean data show that the error has not happened yet, not that anything prevents it. The rule is still not applied.
- A finding that foreign key enforcement has been switched off
  > Quantity is not a foreign key, and nothing in the evidence concerns enforcement. The problem is a missing `CHECK`.
- A finding that the data must be corrected before a `CHECK` is added
  > The query found no invalid rows, so there is nothing to correct. The `CHECK` can be added now.
- [o] A design finding: the rule is unenforced but not yet broken
  > The dictionary's rule has no constraint behind it, so any program or person could save a negative quantity. The clean data lower the immediate concern but leave the gap.

An examination concludes on each problem by stating the rule it breaks, the error it allows, whether that error has already happened, and the fix. Here the rule is domain integrity as the dictionary defines it, the error is a zero or negative quantity, such as -300 units, and the data show it has not happened yet. That changes the urgency, not the finding. The fix is still `CHECK (Quantity > 0)`, which can be added at once because no existing row breaks it.

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00221">

Polar Inc.'s purchasing database declares a foreign key from PurchaseOrders.VendorID to Vendors, but foreign key enforcement was switched off for a data migration and never switched back on. The schema has no primary key on PurchaseOrders, no `CHECK` on the quantity of each order line, and no `UNIQUE` on each vendor's TaxID. If the administrator had turned enforcement back on as soon as the migration ended and changed nothing else, which of the following would the database then have refused?

- A second purchase order numbered 7003, for another vendor
  > PurchaseOrders declares no primary key, so nothing refuses a duplicate PO number, with or without foreign key enforcement.
- [o] A purchase order to vendor 260, which does not exist
  > The schema already declares `REFERENCES Vendors` on PurchaseOrders.VendorID. With enforcement on, an order to a vendor that does not exist is refused.
- A line ordering -300 boxes at \$4.00 each on PO 7005
  > Quantity has no `CHECK`, so a negative quantity passes whether or not foreign keys are enforced.
- A second vendor record that reuses TIN 36-5550001
  > TaxID is declared neither `UNIQUE` nor `NOT NULL`, so the duplicate passes.

A declared constraint protects the data only while it is enforced, and enforcement can protect only what is declared. Polar's schema declares one relevant rule, the foreign key from PurchaseOrders to Vendors, so turning enforcement on would have refused the order to vendor 260. The other problems come from rules the schema never declared (no primary key on PurchaseOrders, no `CHECK` on Quantity, no `UNIQUE` on TaxID), so enforcement alone changes nothing for them. That is why the fixes include both turning enforcement on and adding the missing constraints.

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00222">

In Polar Inc.'s purchasing database, POLines is keyed by (PONumber, LineNumber), and PO 7005 has two lines for the same item code, BOXES: line 1 for 4,000 boxes and line 2 for -300. Which of the following primary keys would have refused line 2 while still letting a PO list several different items?

- [o] PONumber and ItemCode
  > The pair (7005, BOXES) already exists from line 1, so line 2 is refused, while different items on one PO still form different pairs.
- PONumber alone
  > This refuses line 2, but it also refuses the second line of every PO, so no PO could list more than one item.
- PONumber and LineNumber
  > This is the key Polar has. Line 2 has a new line number, so the pair is new and the line is accepted.
- LineNumber and ItemCode
  > The pair (2, BOXES) does not exist yet, so line 2 is accepted. This key would instead refuse BOXES as line 1 on two different POs.

A composite key builds a business rule into the table: (PONumber, ItemCode) allows each item only once per PO. It would have refused the negative line, but it would also block a legitimate order for one item at two prices. A better fix may be to keep the line-numbered key and close the gap differently, with `CHECK (Quantity > 0)` and returns recorded through debit memos. Choosing a key is choosing which rule the database enforces.

</MultipleChoice>
