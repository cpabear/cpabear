---
chapter: isc-normalization-and-database-review
---

## normalization-test
title: The test for a normalized table
section: normalization

Normalization: goal and test

???

To store **each fact in exactly one place**. Every non-key field must depend on **the key, the whole key, and nothing but the key**.

"The whole key" is second normal form, and "nothing but the key" is third.

## three-anomalies
title: Three anomalies
section: anomalies-why-normalize

Everything stored in one table: three anomalies

???

- **Update:** a fact on several rows must be changed on all of them, and one gets missed.
- **Insert:** a fact cannot be recorded until an unrelated fact exists.
- **Delete:** deleting one fact destroys another.

## classify-anomalies
title: Classifying anomalies
section: anomalies-why-normalize

Vendor details only on POs. Which anomaly?

1. Vendor with no orders can't be added
2. One vendor, two addresses
3. Deleting an order erases a vendor

???

1. **Insert anomaly**
2. **Update anomaly**
3. **Delete anomaly**

A separate Vendors table, with one row per vendor, cures all three.

## first-normal-form
title: First normal form
section: first-normal-form

First normal form (1NF): requirements

???

1. Every field holds a **single, atomic value**.
2. There are **no repeating groups**.
3. Each row is **identified by a key**.

Numbered columns such as Product1, Product2 are a repeating group, just like a list in one cell.

## numbered-columns
title: Numbered phone columns
section: first-normal-form

Vendors: VendorID (key), Phone1, Phone2, Phone3.

Normal form broken?

???

**First normal form**: the phone columns are a repeating group, and a fourth number has nowhere to go. Move the numbers to a separate table with one row per vendor and phone number.

## second-normal-form
title: Second normal form
section: second-normal-form

Second normal form (2NF)

???

The table is in 1NF, and every non-key field depends on the **whole** primary key. It removes the **partial dependency**, a field that depends on only part of a composite key.

## single-field-key
title: Tables with a single-field key
section: second-normal-form

Single-field key only: can second normal form be broken?

???

**No.** A partial dependency needs a composite key to depend on part of. If such a table has a misplaced field, it depends on another non-key field, which is a third normal form problem.

## partial-dependency-scenario
title: Work order parts table
section: second-normal-form

Key (WorkOrderID, PartID), QuantityUsed, PartDescription.

Normal form broken?

???

**Second normal form.** PartDescription depends on PartID alone, part of the key. Move it to a Parts table keyed by PartID. QuantityUsed depends on the whole key, so it stays.

## surrogate-does-not-cure
title: Surrogate in place of composite key
section: second-normal-form

Does a surrogate key cure a partial dependency?

???

**No.** The old fields still identify each row, so they are still a candidate key, and the test applies to every candidate key. The field that depends on part of them still repeats.

## price-on-invoice-line
title: Price stored on an invoice line
section: second-normal-form

UnitPrice on invoice lines, ListPrice on products: redundant?

???

**No.** It is a different fact: the price charged on that invoice. If the list price changes later, the old invoice must still show what was billed. Ask whether a field describes the record it sits in.

## third-normal-form
title: Third normal form
section: third-normal-form

Third normal form (3NF)

???

The table is in 2NF, and no non-key field depends on **another non-key field**. It removes the **transitive dependency**, a chain such as InvoiceID to CustomerID to CreditLimit.

3NF is the usual target for a transaction system.

## transitive-dependency-scenario
title: Shipments table
section: third-normal-form

Shipments: ShipmentID (key), CarrierID, CarrierName.

Normal form broken?

???

**Third normal form.** CarrierName depends on CarrierID, a non-key field. Move it to a Carriers table keyed by CarrierID, and leave CarrierID in Shipments as a foreign key.

## lossless-split
title: Lossless split
section: third-normal-form

Lossless split in normalization

???

**Joining the new tables on their keys rebuilds exactly the rows of the original table**, so no information was lost.

## stored-calculated-field
title: Stored calculated field
section: calculated-fields

Invoice dated March 1; stored DaysOutstanding last updated March 21.

Shown on May 30, and true figure?

???

It shows **20**; the true figure is **90**. A stored value calculated from the calendar is right only on the day it is computed. The cure is to calculate it in a query each time it is read.

## judging-redundancy
title: Judging redundancy in a design
section: when-denormalization-is-deliberate

Redundant data acceptable or deficient: three questions

???

1. Is it **deliberate**?
2. Is it **documented** in the data dictionary?
3. Is it **reconciled** to the data it repeats?

## warehouse-denormalization
title: Redundancy in a data warehouse
section: when-denormalization-is-deliberate

Why is repeated data acceptable in a star schema?

???

Warehouse tables are **loaded by a controlled ETL process and not edited by users**, so the anomalies that come from changing one fact in several places do not arise. The repetition makes reading faster, because reports need fewer joins.

## sample-rows-and-dependencies
title: Dependencies in sample rows
section: finding-dependencies-in-sample-rows

Field dependency: what sample rows can and can't show

???

Rows can **disprove** a dependency: the same value in one field with two different values in the other. They can never **prove** one, because the next row may break the pattern.

Confirm a dependency from the data dictionary or the data's owner.

## dependency-from-rows
title: Testing a dependency on sample data
section: finding-dependencies-in-sample-rows

Ruled out: ItemCode determines Warehouse, or Description?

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

Orders also stores customer name and city: normal form broken?

???

**Third normal form**: the name and city depend on CustomerID, a non-key field. When a customer moves, every one of its order rows must change, and missing one leaves the data inconsistent.

## orders-after-the-split
title: Linking orders to customers
section: third-normal-form

Customer name and city move out of Orders: what stays?

???

**CustomerID stays, as a foreign key.** The database should enforce **referential integrity**, so that no order can point to a customer who does not exist.

## timesheet-partial-dependencies
title: Timesheet table with two problems
section: second-normal-form

Key (EmployeeID, ProjectID): where do name, budget, hours belong?

???

- **EmployeeName** depends only on EmployeeID. Move it to an Employees table.
- **ProjectBudget** depends only on ProjectID. Move it to a Projects table.

HoursWorked depends on the whole key, so it stays.

## timesheet-as-junction-table
title: Role of a normalized timesheet table
section: second-normal-form

Timesheet (EmployeeID, ProjectID, HoursWorked): kind of table?

???

A **junction table** for the many-to-many relationship between employees and projects. Together the IDs are its primary key, and each is also a **foreign key** to its own table.

## repeated-region-manager
title: Regional manager on every row
section: when-denormalization-is-deliberate

Repeated data in a dimension table: four conditions

???

1. A controlled ETL process **loads** it from normalized sources.
2. Users **cannot edit** it.
3. Each load is **reconciled** to the source.
4. The data dictionary **documents** the design.

## reporting-a-finding
title: Writing up a database finding
section: examining-a-databases-structure

Database design finding: four things to state

???

1. The **rule** it breaks.
2. The **error** it allows.
3. Whether that error **has already happened**.
4. The **fix**: correct the data first, then add the constraint or change the design so it cannot recur.

## limits-of-check
title: Limits of a CHECK constraint
section: rules-that-span-rows-or-tables

Which can a `CHECK` enforce?

1. Quantity × UnitCost at most \$50,000
2. Invoice Amount equals the sum of its lines
3. Payment not dated before its invoice

???

**Only the first.** A `CHECK` tests the fields of the row being saved. In most databases it cannot look at other rows or other tables, which the second and third rules need.

## rules-spanning-tables
title: Enforcing rules that span tables
section: rules-that-span-rows-or-tables

Rules that span tables: where are they applied?

???

In the **application or a trigger**. An application can be bypassed by imports and direct changes, and a trigger can be switched off, often for bulk loads and migrations.

## duplicate-po-number
title: Purchase orders with no primary key
section: solution

No primary key; PO 6120 appears twice, for two vendors.

Risk in the three-way match?

???

One vendor's invoice can be **approved against the other vendor's PO**, because documents are matched by PO number.

A foreign key must point to a **primary or unique key**, and PONumber is neither.

## negative-line-threshold
title: Negative line on a purchase order
section: solution

Manager approval needed at \$10,000. PO: 500 units at \$22, and -60 units at \$22.

Sent to the manager? Missing constraint?

???

**No.** The total is \$11,000 - \$1,320 = \$9,680, just under the threshold, although \$11,000 of goods were ordered. `CHECK (Quantity > 0)` would refuse the negative line, and returns belong on debit memos.

## one-id-two-names
title: Query that groups orders by buyer
section: solution

What does this query find?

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

PO lines \$50,000: \$8,000 on a PO with a nonexistent vendor, \$1,500 on a PO listed twice.

Orders-by-vendor total with inner joins?

???

**\$43,500.** The report drops the \$8,000 orphan and counts the \$1,500 twice: \$50,000 - \$8,000 + \$1,500.

Reconciling the report to the PO lines reveals both problems at once.
