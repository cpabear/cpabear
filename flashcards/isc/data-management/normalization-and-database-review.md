---
chapter: isc-normalization-and-database-review
---

## normalization-test
title: The test for a normalized table
section: normalization

What is the goal of normalization, and what one-sentence test does every non-key field have to pass?

???

To store **each fact in exactly one place**. Every non-key field must depend on **the key, the whole key, and nothing but the key**.

"The whole key" is second normal form, and "nothing but the key" is third.

## three-anomalies
title: Three anomalies
section: anomalies-why-normalize

What three anomalies come from storing everything in one table?

???

- **Update:** a fact on several rows must be changed on all of them, and one gets missed.
- **Insert:** a fact cannot be recorded until an unrelated fact exists.
- **Delete:** deleting one fact destroys another.

## classify-anomalies
title: Classifying anomalies
section: anomalies-why-normalize

Koala Co. keeps vendor details only on its purchase orders. Name each anomaly:

1. A new vendor with no orders cannot be recorded.
2. One vendor shows two addresses.
3. Deleting a vendor's only order erases its address.

???

1. **Insert anomaly**
2. **Update anomaly**
3. **Delete anomaly**

A separate Vendors table, with one row per vendor, cures all three.

## first-normal-form
title: First normal form
section: first-normal-form

What does first normal form (1NF) require?

???

1. Every field holds a **single, atomic value**.
2. There are **no repeating groups**.
3. Each row is **identified by a key**.

Numbered columns such as Product1, Product2 are a repeating group, just like a list in one cell.

## numbered-columns
title: Numbered phone columns
section: first-normal-form

A Vendors table has the fields VendorID (the primary key), Phone1, Phone2, and Phone3. Which normal form does it break, and what is the fix?

???

**First normal form**: the phone columns are a repeating group, and a fourth number has nowhere to go. Move the numbers to a separate table with one row per vendor and phone number.

## second-normal-form
title: Second normal form
section: second-normal-form

What does second normal form (2NF) require, and what is the problem it removes called?

???

The table is in 1NF, and every non-key field depends on the **whole** primary key. It removes the **partial dependency**, a field that depends on only part of a composite key.

## single-field-key
title: Tables with a single-field key
section: second-normal-form

A table in first normal form has one single-field key, and no other combination of fields identifies its rows. Can it break second normal form?

???

**No.** A partial dependency needs a composite key to depend on part of. If such a table has a misplaced field, it depends on another non-key field, which is a third normal form problem.

## partial-dependency-scenario
title: Work order parts table
section: second-normal-form

A WorkOrderParts table has the composite key (WorkOrderID, PartID) and the fields QuantityUsed and PartDescription. Which normal form does it break, and what is the fix?

???

**Second normal form.** PartDescription depends on PartID alone, part of the key. Move it to a Parts table keyed by PartID. QuantityUsed depends on the whole key, so it stays.

## surrogate-does-not-cure
title: Surrogate in place of composite key
section: second-normal-form

A table with a partial dependency replaces its composite key with a system-assigned number. Is it now in second normal form?

???

**No.** The old fields still identify each row, so they are still a candidate key, and the test applies to every candidate key. The field that depends on part of them still repeats.

## price-on-invoice-line
title: Price stored on an invoice line
section: second-normal-form

InvoiceLines stores UnitPrice, and Products stores ListPrice. Is the price on the invoice line redundant data that should be removed?

???

**No.** It is a different fact: the price charged on that invoice. If the list price changes later, the old invoice must still show what was billed. Ask whether a field describes the record it sits in.

## third-normal-form
title: Third normal form
section: third-normal-form

What does third normal form (3NF) require, and what is the problem it removes called?

???

The table is in 2NF, and no non-key field depends on **another non-key field**. It removes the **transitive dependency**, a chain such as InvoiceID to CustomerID to CreditLimit.

3NF is the usual target for a transaction system.

## transitive-dependency-scenario
title: Shipments table
section: third-normal-form

A Shipments table has the primary key ShipmentID and the fields ShipDate, CarrierID, and CarrierName. Which normal form does it break, and what is the fix?

???

**Third normal form.** CarrierName depends on CarrierID, a non-key field. Move it to a Carriers table keyed by CarrierID, and leave CarrierID in Shipments as a foreign key.

## lossless-split
title: Lossless split
section: third-normal-form

When a table is split into several to normalize it, what makes the split lossless?

???

**Joining the new tables on their keys rebuilds exactly the rows of the original table**, so no information was lost.

## stored-calculated-field
title: Stored calculated field
section: calculated-fields

An invoice dated March 1 was last edited on March 21, when the system updated its stored DaysOutstanding field. What does the field show on May 30, and what is the true figure?

???

It shows **20**; the true figure is **90**. A stored value calculated from the calendar is right only on the day it is computed. The cure is to calculate it in a query each time it is read.

## judging-redundancy
title: Judging redundancy in a design
section: when-denormalization-is-deliberate

An examiner finds data stored redundantly. What three questions decide whether that is acceptable denormalization or a deficiency?

???

1. Is it **deliberate**?
2. Is it **documented** in the data dictionary?
3. Is it **reconciled** to the data it repeats?

## warehouse-denormalization
title: Redundancy in a data warehouse
section: when-denormalization-is-deliberate

Why is repeated data acceptable in a warehouse's star schema but risky in a table that clerks edit?

???

Warehouse tables are **loaded by a controlled ETL process and not edited by users**, so the anomalies that come from changing one fact in several places do not arise. The repetition makes reading faster, because reports need fewer joins.

## sample-rows-and-dependencies
title: Dependencies in sample rows
section: finding-dependencies-in-sample-rows

What can a few sample rows show about whether one field determines another, and what can they not show?

???

Rows can **disprove** a dependency: the same value in one field with two different values in the other. They can never **prove** one, because the next row may break the pattern.

Confirm a dependency from the data dictionary or the data's owner.

## dependency-from-rows
title: Testing a dependency on sample data
section: finding-dependencies-in-sample-rows

Which dependencies do these rows rule out: ItemCode determines Warehouse, or ItemCode determines Description?

| ItemCode | Description | Warehouse |
|---|---|---|
| A10 | Lantern | East |
| A10 | Lantern | West |
| B20 | Tarp | East |

???

**ItemCode determines Warehouse** is ruled out, since A10 appears with both East and West.

ItemCode may determine Description, but the rows cannot prove it. Check the data dictionary.

## customer-city-on-orders
title: Customer details on every order
section: third-normal-form

An Orders table, keyed by OrderID, also stores CustomerID, CustomerName, and CustomerCity. Which normal form does it break, and what goes wrong when a customer moves?

???

**Third normal form**: the name and city depend on CustomerID, a non-key field. When a customer moves, every one of its order rows must change, and missing one leaves the data inconsistent.

## orders-after-the-split
title: Linking orders to customers
section: third-normal-form

CustomerName and CustomerCity move from an Orders table to a new Customers table. What stays in Orders, and what should the database enforce?

???

**CustomerID stays, as a foreign key.** The database should enforce **referential integrity**, so that no order can point to a customer who does not exist.

## timesheet-partial-dependencies
title: Timesheet table with two problems
section: second-normal-form

A timesheet table has the key (EmployeeID, ProjectID) and the fields HoursWorked, EmployeeName, and ProjectBudget. Which fields break second normal form, and where do they belong?

???

- **EmployeeName** depends only on EmployeeID. Move it to an Employees table.
- **ProjectBudget** depends only on ProjectID. Move it to a Projects table.

HoursWorked depends on the whole key, so it stays.

## timesheet-as-junction-table
title: Role of a normalized timesheet table
section: second-normal-form

A normalized timesheet table holds only EmployeeID, ProjectID, and HoursWorked. What kind of table is it, and what are the two IDs?

???

A **junction table** for the many-to-many relationship between employees and projects. Together the IDs are its primary key, and each is also a **foreign key** to its own table.

## repeated-region-manager
title: Regional manager on every row
section: when-denormalization-is-deliberate

A warehouse's customer dimension table repeats the regional manager on every customer row. What four conditions make this acceptable rather than a deficiency?

???

1. A controlled ETL process **loads** it from normalized sources.
2. Users **cannot edit** it.
3. Each load is **reconciled** to the source.
4. The data dictionary **documents** the design.

## reporting-a-finding
title: Writing up a database finding
section: examining-a-databases-structure

An examiner finds a problem in a database's structure. What four things should the conclusion state about it?

???

1. The **rule** it breaks.
2. The **error** it allows.
3. Whether that error **has already happened**.
4. The **fix**: correct the data first, then add the constraint or change the design so it cannot recur.

## limits-of-check
title: Limits of a CHECK constraint
section: rules-that-span-rows-or-tables

In most databases, which of these rules can a `CHECK` constraint enforce?

1. Quantity × UnitCost on a line is at most \$50,000.
2. An invoice's Amount equals the total of its lines.
3. A payment is not dated before the invoice it pays.

???

**Only the first.** A `CHECK` tests the fields of the row being saved. In most databases it cannot look at other rows or other tables, which the second and third rules need.

## rules-spanning-tables
title: Enforcing rules that span tables
section: rules-that-span-rows-or-tables

Where is a rule applied when it compares rows in different tables, such as open invoices against a customer's credit limit, and why should an examiner still test the data?

???

In the **application or a trigger**. An application can be bypassed by imports and direct changes, and a trigger can be switched off, often for bulk loads and migrations.

## duplicate-po-number
title: Purchase orders with no primary key
section: solution

A PurchaseOrders table declares no primary key, and PO 6120 appears twice, for two vendors. What can go wrong in the three-way match, and why can POLines not declare a foreign key to the table?

???

One vendor's invoice can be **approved against the other vendor's PO**, because documents are matched by PO number.

A foreign key must point to a **primary or unique key**, and PONumber is neither.

## negative-line-threshold
title: Negative line on a purchase order
section: solution

Orders of \$10,000 or more need a manager's approval. A PO has one line of 500 units at \$22 and another of -60 units at \$22. Is it routed to the manager, and what constraint is missing?

???

**No.** The total is \$11,000 - \$1,320 = \$9,680, just under the threshold, although \$11,000 of goods were ordered. `CHECK (Quantity > 0)` would refuse the negative line, and returns belong on debit memos.

## one-id-two-names
title: Query that groups orders by buyer
section: solution

What does this query find, and what kind of problem do its results show?

```sql
SELECT BuyerID
FROM PurchaseOrders
GROUP BY BuyerID
HAVING
  COUNT(DISTINCT BuyerName) > 1;
```

???

**Buyers recorded under more than one name.** That is an update anomaly, caused by storing BuyerName, which depends on BuyerID, on every PO (a transitive dependency). The fix is a Buyers table keyed by BuyerID.

## orders-by-vendor-gap
title: Orders by vendor vs. PO lines
section: solution

PO lines total \$50,000. An \$8,000 PO points to a vendor that does not exist, and \$1,500 of lines belong to a PO number listed twice, under two vendors. What does an orders-by-vendor report built with inner joins total?

???

**\$43,500.** The report drops the \$8,000 orphan and counts the \$1,500 twice: \$50,000 - \$8,000 + \$1,500.

Reconciling the report to the PO lines reveals both problems at once.
