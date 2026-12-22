---
chapter: isc-relational-databases
---

## tables-records-fields
title: Tables, records, and fields
section: tables-records-and-fields

In a relational database, what are a table, a record, and a field?

???

- **Table:** data about one kind of thing, such as customers. Also called a relation.
- **Record:** one row, such as one customer. Also called a tuple.
- **Field:** one column, such as the customer's name. Also called an attribute.

## amounts-stored-as-text
title: Amounts stored as text
section: data-types

An Amount field is stored as text and holds 12000, 9500, 30000, and 800. In what order does a sort from largest to smallest return them?

???

**9500, 800, 30000, 12000.** Text is compared character by character, so "9" beats "8", "3", and "1" whatever the size of the number. Amounts belong in an exact decimal type.

## codes-that-look-like-numbers
title: Codes that look like numbers
section: codes-that-look-like-numbers

What test decides whether a field made of digits, such as a ZIP code or a bank routing number, belongs in a numeric type or a text type?

???

**Will anyone ever add, average, or compare the values as quantities?** If not, it is a code and belongs in a text type.

Stored as numbers, codes lose their leading zeros, so account 0450 comes back as 450. System-assigned integer keys are the exception.

## database-view
title: Database view
section: views

What is a database view, and what data does it store?

???

A **saved query** that users and programs can read as though it were a table. It stores **no data of its own**: each read runs the query against the base tables, so it always shows their current contents.

## view-as-audit-source
title: Report drawn from a view
section: views

An auditor's extraction of receivables reads a view named OpenInvoices rather than the Invoices table. What should the auditor examine first?

???

**The view's definition**, starting with what its `WHERE` clause and joins leave out. A view that selects only the status "Open" would drop disputed invoices, even though they are unpaid.

## primary-key-rules
title: Primary key
section: primary-and-candidate-keys

What does a primary key do, and what two rules must its values meet?

???

It identifies **exactly one record** in a table. Its values must be:

1. **Unique**
2. **Never NULL**

## candidate-vs-alternate-key
title: Candidate key vs. alternate key
section: primary-and-candidate-keys

How does a candidate key differ from an alternate key, and what constraint should an alternate key have?

???

- **Candidate key:** any field, or minimal set of fields, that could serve as the primary key.
- **Alternate key:** a candidate key that was not chosen as the primary key. Declare it `UNIQUE` so the database keeps it unique too.

## foreign-key
title: Foreign key
section: foreign-keys

What is a foreign key, and which table is the parent and which the child?

???

A field that holds the **primary key of a record in another table**. The table with the primary key is the parent; the table with the foreign key is the child.

A foreign key need not be unique: one customer's ID can appear on many invoices.

## composite-key-scenario
title: Primary key of a Timesheets table
section: composite-keys

A Timesheets table holds one row per employee per day, with the fields EmployeeID, WorkDate, and Hours. What is its primary key?

???

**The pair (EmployeeID, WorkDate)**, a composite key. Neither field is unique alone, since an employee works many days and many employees work each day, but the two together identify one row.

## natural-vs-surrogate-key
title: Natural key vs. surrogate key
section: natural-and-surrogate-keys

What is the difference between a natural key and a surrogate key, and why do most accounting systems use surrogate keys as primary keys?

???

A **natural key** has meaning outside the system, such as a TIN. A **surrogate key** is a system-assigned number with no other meaning.

Natural keys can change, can be missing when the record is created, and can be confidential.

## surrogate-key-weakness
title: Weakness of surrogate keys
section: natural-and-surrogate-keys

What problem do surrogate keys fail to prevent, and what control addresses it?

???

**Duplicate records.** The same vendor set up twice gets two valid vendor IDs, which can lead to duplicate payments. The control is a `UNIQUE` constraint on the natural key, such as the vendor's TIN.

## gaps-in-assigned-numbers
title: Gaps in system-assigned numbers
section: gaps-in-system-assigned-numbers

Kodiak Corp.'s system-assigned invoice numbers for the year run from 3001 to 3250. The table holds 241 invoices, and the error log shows 6 inserts that failed a constraint. How many numbers are unexplained?

???

**3.** There are 250 numbers in the range, so 9 are missing, and failed inserts explain 6.

A system-assigned key is unique, not gapless. A gap is a lead to follow up, not proof that a record was deleted.

## employee-table-keys
title: SSN or EmployeeID as the key
section: natural-and-surrogate-keys

An Employees table has EmployeeID, assigned by the payroll system, and SSN. Both are candidate keys. Why is EmployeeID the better primary key?

???

An SSN is **confidential**, and as a primary key it would be copied into every table that refers to an employee. It may also be **missing** when a new hire is set up, or need **correcting** later.

## ssn-constraint
title: Constraint on the SSN field
section: primary-and-candidate-keys

An Employees table uses EmployeeID as its primary key and also stores SSN. What constraint should SSN have, and what payroll fraud does it help prevent?

???

**`UNIQUE`**, so the same person cannot be set up twice. A second record is one way a **ghost employee** gets onto the payroll.

## one-to-many-foreign-key
title: One-to-many relationship
section: relationships-and-cardinality

In a one-to-many relationship, such as one vendor with many purchase orders, which table holds the foreign key?

???

**The table on the "many" side.** Each purchase order carries the ID of its one vendor.

## junction-table
title: Many-to-many relationship
section: relationships-and-cardinality

How does a relational database represent a many-to-many relationship, such as invoices and products?

???

With a **junction table** (also called a bridge or associative table) that holds one row for each pairing. It turns one many-to-many relationship into two one-to-many relationships and holds the facts about each pairing, such as the quantity.

## three-integrity-rules
title: Three data integrity rules
section: data-integrity-rules

What do entity integrity, referential integrity, and domain integrity each require?

???

- **Entity:** every table has a primary key that is never NULL or duplicated.
- **Referential:** every foreign key value matches a record in the parent table, or is NULL where the design allows it.
- **Domain:** every value is one that makes sense for its field, by type, size, format, range, and whether it may be empty.

## classify-integrity-failures
title: Classifying integrity failures
section: data-integrity-rules

Which data integrity rule does each error break?

1. Two payments share number 8810.
2. A payment is coded to vendor 77, who is not in Vendors.
3. A payment's status is typed as "Clrd".

???

1. **Entity integrity:** a duplicated primary key.
2. **Referential integrity:** the payment is an orphan, a child record with no parent.
3. **Domain integrity:** the value is not one the field allows.

## links-between-databases
title: Links between two databases
section: links-between-databases

Customers are kept in a CRM system and invoices in a separate billing system. Why can a foreign key not link them directly, and what is the usual design instead?

???

A foreign key works only **inside one database**. The usual design copies the customer data into the billing system, declares the foreign key to the copy, and **regularly reconciles the copy to the CRM** by record counts and customer numbers.

## referential-actions
title: Referential actions on delete
section: what-happens-when-a-parent-record-changes

When someone deletes a parent record, what do `RESTRICT`, `CASCADE`, and `SET NULL` each do about its child records?

???

- **`RESTRICT`:** refuses the delete while children point to the parent.
- **`CASCADE`:** deletes the children too.
- **`SET NULL`:** keeps the children but empties their foreign key. It fails if the field is `NOT NULL`.

## delete-rule-for-financial-records
title: Delete rule for financial records
section: what-happens-when-a-parent-record-changes

Which referential action is safe between Vendors and the vendor invoices that refer to them, and where does `CASCADE` belong?

???

**`RESTRICT`.** Vendors, customers, and accounts with transactions should be deactivated, never deleted, or one delete could erase the invoices and their audit trail.

`CASCADE` belongs between a document and its own parts, such as a draft invoice and its lines.

## inactive-vendor-payment
title: Payment to an inactive vendor
section: deactivating-instead-of-deleting

A vendor record has been marked inactive with an InactiveDate. Will the foreign key from Payments to Vendors refuse a new payment to that vendor?

???

**No.** A foreign key tests only whether the parent row exists, and the inactive vendor's row still does. The application or a **trigger** has to refuse the payment, and an examiner should also query for payments dated after the InactiveDate.

## check-and-null
title: CHECK and NULL values
section: domain-integrity

A field is declared `CHECK (Discount >= 0)` and nothing else. Which of these values does the database reject: -5, 0, NULL?

???

**Only -5.** A `CHECK` rejects a value only when its condition is false. For a NULL the condition is unknown, so the value passes. Only `NOT NULL` stops a missing value.

## default-value-risk
title: Risk of a default value
section: default-values

A ReceiptDate field is declared `NOT NULL DEFAULT CURRENT_DATE`. What is the risk?

???

A receipt keyed without a date gets **the date it was keyed**, which looks like one somebody entered. The default turns missing data into wrong data, and no search for missing dates will find it.

A default is sound when it states a true business rule, such as "new invoices are open".

## blank-is-not-null
title: NOT NULL field with no tax ID
section: blank-is-not-null

In most databases, why can a TaxID field declared `NOT NULL` still have no tax ID in it, and how does a query find those rows?

???

An **empty string or a string of spaces is a value**, so it passes `NOT NULL`. Test for both:

```sql
SELECT VendorID, VendorName
FROM Vendors
WHERE TaxID IS NULL
  OR TRIM(TaxID) = '';
```

## lookup-table
title: Lookup table vs. CHECK list
section: lookup-tables

How does a lookup table enforce a list of allowed values, and when is it better than a `CHECK` that lists them?

???

The field is declared a **foreign key to the lookup table**, which holds one row per allowed value, so any other value is refused. It is better when the list is **long or changes often**, such as a chart of accounts, because adding a value changes data rather than the schema.

## primary-key-vs-unique
title: Primary key vs. UNIQUE constraint
section: unique-keys-nulls-and-indexes

Both refuse duplicates. In what two ways does a primary key differ from a `UNIQUE` constraint?

???

1. A table has **one** primary key but any number of `UNIQUE` constraints.
2. A primary key can **never be NULL**; a `UNIQUE` field can. In most databases it can even hold many NULLs.

So a required alternate key needs `NOT NULL UNIQUE`.

## plain-vs-unique-index
title: Plain index vs. unique index
section: unique-keys-nulls-and-indexes

The dictionary calls a vendor's TIN unique, and the schema shows only a plain index on it. Does the database refuse a second vendor with the same TIN?

???

**No.** A plain index only makes searches faster and enforces nothing. A `UNIQUE` index or a `UNIQUE` constraint would refuse the duplicate.

## declared-vs-enforced
title: Declared vs. enforced constraints
section: declared-is-not-the-same-as-enforced

A schema declares a foreign key, yet the data contains an orphan. How can that happen?

???

A declared rule may not be applied. The constraint may have been **disabled** for a bulk load, **added without checking existing rows**, or never enforced by the database. So test the data as well as the design.

Checks built only into an application screen are bypassed by imports, interfaces, and direct inserts.

## deleting-a-customer-with-cascade
title: Deleting a customer with open invoices
section: what-happens-when-a-parent-record-changes

The foreign key from Invoices to Customers uses `ON DELETE CASCADE`. What happens when someone deletes a customer with \$75,000 of open invoices, and what rule should be used instead?

???

The delete also erases **the invoices, their lines, and their audit trail**, \$75,000 of receivables. Use **`RESTRICT`** (or `NO ACTION`), and mark former customers inactive instead.

## unexpected-status-values
title: Status values not in the dictionary
section: domain-integrity

The data dictionary allows the statuses Open, Paid, and Disputed. `SELECT DISTINCT Status` also returns Void and paid. What does this show about the database?

???

**Domain integrity is not enforced.** With no `CHECK` or lookup table on Status, any text can be saved.

## lowercase-status-rows
title: Rows with the status "paid"
section: domain-integrity

In a database that compares text exactly, some paid invoices carry the status 'paid' rather than 'Paid'. What happens in a query that tests `Status = 'Paid'`?

???

It **misses them**, so those invoices may be reported as unpaid. Correct the rows, then add a `CHECK` or a lookup table.

## distinct-count-gap
title: Gap between two invoice counts
section: entity-integrity

An Invoices table has 1,200 rows, but `COUNT(DISTINCT InvoiceID)` returns 1,198. What can explain the gap, and what does it show?

???

**Duplicate numbers, NULL numbers, or both**: `COUNT(DISTINCT)` counts each value once and ignores NULLs. InvoiceID is not enforced as a primary key.

## finding-duplicate-ids
title: Listing repeated invoice numbers
section: entity-integrity

InvoiceID is not enforced as a primary key. What query lists the invoice numbers that appear more than once?

???

```sql
SELECT InvoiceID, COUNT(*)
FROM Invoices
GROUP BY InvoiceID
HAVING COUNT(*) > 1;
```

A second query, with `WHERE InvoiceID IS NULL`, lists the rows with no number.

## data-dictionary
title: Data dictionary
section: the-data-dictionary

What is a data dictionary, and what does an examiner use it for?

???

A catalog of **metadata**, or data about the data: each field's meaning, type, allowed values, key status, source, and owner. It states what the database is **supposed** to enforce, so both the schema and the data are tested against it.

## active-vs-passive-dictionary
title: Active vs. passive dictionary
section: what-a-data-dictionary-records

How does an active data dictionary differ from a passive one, and what is the risk of the passive kind?

???

An **active** dictionary is built on the database's own system catalog, which updates automatically when the structure changes. A **passive** one is a separately maintained document or tool, which **drifts from the schema** whenever someone changes a field without updating it.

## dictionary-schema-mismatch
title: Comparing the dictionary with the schema
section: how-an-examiner-uses-the-dictionary

The dictionary says CustomerID is required, but the system catalog shows the field with IS_NULLABLE = YES. What is the finding?

???

**A required field the database does not enforce.** Each dictionary rule should appear in the schema as a constraint, here `NOT NULL`. The next step is to query the data for rows that already break the rule.

## status-missing-from-dictionary
title: Void status in the data
section: how-an-examiner-uses-the-dictionary

Some invoices have the status Void, which the data dictionary does not list. What are the two possible explanations, and what follows from each?

???

- It is a **real status** the dictionary leaves out: update the dictionary.
- It is an **invalid entry**: correct the rows.

Either way, add a `CHECK` or a lookup table that matches the dictionary.
