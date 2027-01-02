---
uid: far-reconciling-inventory-ppe-and-payables
description: "Reconcile inventory, PP&E, and payables to the general ledger with three worked exercises and a checklist. Free FAR chapter with practice questions."
---

# Reconciling Inventory, PP&E, and Payables

<Picture name="patio-count" />

Inventory, property, plant, and equipment, and payables are reconciled the same way as cash and receivables, but their evidence is harder to pin down. Goods sit in a warehouse, in a truck, or on a retailer's shelf; machines are bought, scrapped, and repaired; invoices arrive weeks after the goods. Each account has a ledger balance and a detailed record behind it: the perpetual inventory records and the physical count, the fixed asset register, and the vendor subledger and vendor statements. A correction in one account often reaches another, too: a purchase found in payables changes the inventory count, and an error in the fixed asset register changes depreciation.

The FAR blueprint tests five tasks on these accounts in Area II, all at the **Analysis** skill level:

- **Rollforwards:** preparing a rollforward of the inventory account balance, and of the property, plant and equipment account balance, "using various sources of data and information."
- **Subledgers:** reconciling and investigating "differences between the subledger and general ledger" for inventory, for property, plant and equipment, and for accounts payable and accrued liabilities, "to determine whether an adjustment is necessary."

<Picture name="ledger" />

This page applies the method taught in [How Reconciliations and Rollforwards Work](./reconciliations-and-rollforwards.md#how-reconciliations-and-rollforwards-work), on the page that also covers cash and trade receivables, so read that section first. Its core is the rollforward identity: the beginning balance, plus increases, less decreases, equals the ending balance. Each line comes from its own journal or source document, never solved for, and the computed ending balance is compared with the general ledger. Each difference is then traced and classified, and only errors in the general ledger, and items it carries in the wrong period, call for an entry.

Three exercises from the 2026 close follow, numbered 3 to 5 because they follow the two on the cash and receivables page: Kodiak Partners' inventory, and Grizzly Inc.'s property, plant, and equipment and its payables and accrued liabilities. Each gives the source data, a draft prepared by a staff accountant with errors planted in it, the review findings, the corrected schedules, and the adjusting entries. A review checklist, common traps, a summary, and practice questions close the page. The accounting rules are taught in [Inventory](../assets/inventory.md), [Property, Plant, and Equipment](../assets/property-plant-and-equipment.md), and [Current Liabilities and Contingencies](../liabilities/current-liabilities.md); this page applies them.

---

## Exercise 3: Kodiak Partners (Inventory) {/* #exercise-3-kodiak-partners-inventory */}

{/* #EX-FAR-00004 */}

Kodiak Partners distributes camping gear and keeps perpetual inventory records at FIFO cost. On December 31, 2026, its staff counted everything in the warehouse, and the count was priced at the unit costs in the perpetual records. Who owns goods in transit and on consignment is covered in [Ownership of Goods](../assets/inventory.md#ownership-of-goods), and the inventory identity in [Rollforwards and Count Reconciliations](../assets/inventory.md#rollforwards-and-count-reconciliations).

### Source Data {/* #source-data-2 */}

| Balance at December 31 | Amount |
|---|---:|
| General ledger | \$261,300 |
| Perpetual records | 259,300 |
| Physical count, as tagged | 245,000 |

<Picture name="packages" />

The ledger's activity for the year: beginning inventory of \$230,000 (agreed to the 2025 financial statements), purchases of \$1,460,000, returns to vendors of \$10,000, and cost of goods sold of \$1,418,700. The perpetual records agreed with the ledger at January 1. Receiving, shipping, and count records show:

1. Sleeping bags from Sloth Bear Textiles, cost \$8,000, shipped FOB shipping point on December 29 and arrived January 4. Kodiak recorded the invoice on December 30.
2. Lanterns from Cub Gear Co., cost \$5,000, shipped FOB destination on December 30 and arrived January 5. Kodiak recorded the invoice on December 31.
3. Backpacks from Moon Bear Supply, \$3,500 at the purchase order price, arrived December 30 (receiving report RR-6620) and were counted. No invoice had arrived by year-end, and nothing was recorded.
4. Camp stoves costing \$2,000 were returned to Panda Industries as defective on December 18 under debit memo DM-118. The warehouse removed them from the perpetual records, but the debit memo was never recorded in the ledger.
5. Kayaks that Kodiak holds on consignment for Sun Bear Boats, \$6,000 at Sun Bear's cost, were in the warehouse and were counted.
6. Goods costing \$9,000 that Kodiak has placed on consignment with Bear Valley Outfitters were not counted.

The count itself was well controlled: every tag was accounted for, and recounts of high-value items agreed.

### Staff Draft {/* #staff-draft-2 */}

The staff compared the count with the ledger and proposed writing the ledger down to the count:

```journal
Dec 31
Dr. Cost of goods sold[x] 16,300
    Cr. Inventory[a] 16,300
```

with this rollforward:

| Inventory, 2026 | Amount |
|---|---:|
| Balance, January 1 | \$230,000 |
| Add: purchases | 1,460,000 |
| Less: returns to vendors | (10,000) |
| Less: cost of goods sold | (1,418,700) |
| Less: shrinkage | (16,300) |
| **Balance, December 31, per count** | **\$245,000** |

### Review Findings {/* #review-findings-2 */}

<Picture name="careless" />

**Shrinkage is what is left over, not the whole difference.** Writing \$16,300 off as shrinkage, 6.7% of the count, treats every difference as goods lost or stolen. Before any amount is called shrinkage, the count must be adjusted to the goods Kodiak owns, and the records must be corrected for their own errors. Work the three comparisons in order.

**Perpetual records to ledger: \$2,000.** The ledger exceeds the perpetual records by exactly the debit memo. The stoves are gone and Panda Industries owes Kodiak a credit, so the perpetual records are right and the ledger is wrong. The ledger needs an entry, and the debit memo must also post to Panda's account in the payables subledger.

**Count to owned goods.** The count captured what was in the building, which is not the same as what Kodiak owns. The Sloth Bear sleeping bags (\$8,000) were Kodiak's from the moment they shipped FOB shipping point, and the goods at Bear Valley Outfitters (\$9,000) remain Kodiak's until Bear Valley sells them; both are added. The Sun Bear Boats kayaks (\$6,000) belong to the consignor and come out. Owned inventory is \$256,000. None of these needs an entry: the records already treat each item correctly.

```drawing
id: FIG-FAR-00190
# From goods counted to goods owned
text: The count of $245,000, plus $8,000 of sleeping bags in transit, plus $9,000 of goods on consignment at Bear Valley, less $6,000 of Sun Bear's kayaks, is owned inventory of $256,000.
slide: far/4.6/sheet/3
bridge h=430 min=235000 $
- (start) Count | 245000
- Sleeping bags // in transit | +8000
- Goods at // Bear Valley | +9000
- Sun Bear's // kayaks | -6000
- (total) Owned | 256000
small The columns start at $235,000
[phone]
table From the count | Amount
- Count | $245,000
- Sleeping bags in transit | 8,000
- Goods at Bear Valley | 9,000
- Sun Bear's kayaks | (6,000)
- (total) Owned | $256,000
```

<Picture name="delivery-truck" />

**Records to owned goods.** Two items are wrong in both the perpetual records and the ledger. The Cub Gear lanterns shipped FOB destination and were still in transit at year-end, so Kodiak did not own them yet; recording the invoice on December 31 was a cutoff error that overstates both inventory and payables by \$5,000. The Moon Bear backpacks were received and owned at year-end but recorded nowhere; Kodiak accrues them at the purchase order price as goods received not invoiced. With both fixed, the perpetual records show \$257,800.

**The residual is shrinkage.** The corrected records (\$257,800) exceed the owned goods counted (\$256,000) by \$1,800, 0.7% of inventory. That is the shrinkage, and it should be traced to the item-level count differences before it is written off.

The \$16,300 that the staff wanted to write off was three things. The count was \$11,000 short of what Kodiak owns (\$8,000 + \$9,000 - \$6,000), the ledger was \$3,500 too high because of its own errors, and only the last \$1,800 was shrinkage.

```drawing
id: FIG-FAR-00191
# Most of the $16,300 was never missing
text: The staff's $16,300 in three parts. $11,000 corrects the count, $3,500 is the ledger's own errors, net, and only $1,800 is shrinkage.
slide: far/4.6/left/2
stack max=16300 The staff's write-off: $16,300
- gray 11000 $11,000 ;; Corrects the count
- dark 3500 $3,500 ;; The ledger's errors
- green 1800 $1,800 ;; Shrinkage
```

<MultipleChoice id="MCQ-FAR-00935">

Kodiak Partners compares its December 31, Year 2, physical count with its perpetual records, which agree with its general ledger. Which of the following items requires an entry in Kodiak's general ledger?

- [o] Goods bought FOB destination and in transit, invoice recorded December 31
  > Kodiak did not own the goods until they arrived in January, so recording the purchase in December was a cutoff error. Inventory and payables are both overstated, and the ledger needs an entry to reverse them.
- Goods bought FOB shipping point and in transit, invoice recorded December 30
  > Kodiak owned these goods from the moment they shipped, so the records are right. The goods are added to the count, with no entry.
- Goods held on consignment for a supplier, which were counted
  > The goods belong to the supplier and are not in Kodiak's records. They are taken out of the count, with no entry.
- Goods Kodiak placed on consignment with a retailer, which were not counted
  > Kodiak still owns the goods, and its records include them. They are added to the count, with no entry.

Adjusting the count to the goods Kodiak owns and correcting the records are separate steps. Goods in transit to Kodiak under FOB shipping point terms and goods out on consignment are added to the count, and goods held for others are taken out of it; the records already treat all three correctly. A purchase recorded before Kodiak owned the goods is an error in the records, so the ledger needs an entry.

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00936">

At December 31, Year 2, Kodiak Partners' inventory is \$148,500 in its general ledger and \$146,000 in its perpetual records. The ledger and the payables subledger omit Kodiak's \$2,500 debit memo for stoves returned to Panda Industries on December 18. Panda has not yet issued a credit memo. Which of the following should Kodiak do?

- Add the stoves back to the perpetual records to agree with the ledger
  > This fixes the wrong record. The stoves are gone, so the perpetual records are right, and changing them would make both records wrong.
- Write the \$2,500 off to cost of goods sold as inventory shrinkage
  > Shrinkage is goods lost or stolen. These goods were returned, and Panda owes Kodiak a credit for them, so the amount reduces payables, not income.
- Wait for Panda's credit memo before recording the return
  > Kodiak's debit memo is the source document for a return that has happened. Panda's delay is a timing difference on the vendor's side, not a reason to leave Kodiak's books wrong.
- [o] Record the debit memo in the ledger and in Panda's payables account
  > The ledger is wrong, so it needs the entry, and the debit memo must also post to Panda's account in the payables subledger, or the payables reconciliation will be off by \$2,500.

When the perpetual records and the ledger disagree, the record that matches the source document is right. The debit memo shows the stoves went back to Panda, so the ledger is corrected, and the payables subledger with it:

```journal
Dec 31, Year 2
Dr. Accounts payable[l] 2,500
    Cr. Inventory[a] 2,500
```

</MultipleChoice>

### Corrected Reconciliation, Rollforward, and Entries {/* #corrected-reconciliation-rollforward-and-entries */}

| Perpetual records | | Physical count | |
|---|---:|---|---:|
| Balance | \$259,300 | As tagged | \$245,000 |
| Less: Cub Gear lanterns | (5,000) | Add: Sloth Bear goods in transit | 8,000 |
| Add: Moon Bear backpacks | 3,500 | Add: goods at Bear Valley Outfitters | 9,000 |
| Less: shrinkage (the residual) | (1,800) | Less: Sun Bear Boats kayaks | (6,000) |
| **Corrected** | **\$256,000** | **Owned inventory** | **\$256,000** |

| Inventory, 2026 | Amount |
|---|---:|
| Balance, January 1 | \$230,000 |
| Add: purchases (\$1,460,000 - \$5,000 + \$3,500) | 1,458,500 |
| Less: returns to vendors (\$10,000 + \$2,000) | (12,000) |
| Less: cost of goods sold | (1,418,700) |
| Less: shrinkage | (1,800) |
| **Balance, December 31** | **\$256,000** |

The ledger moves from \$261,300 to \$256,000 through four entries in place of the staff's one:

```journal
Dec 31
Dr. Accounts payable[l] 2,000
    Cr. Inventory[a] 2,000
```

```journal
Dec 31
Dr. Accounts payable[l] 5,000
    Cr. Inventory[a] 5,000
```

```journal
Dec 31
Dr. Inventory[a] 3,500
    Cr. Goods received not invoiced[l] 3,500
```

```journal
Dec 31
Dr. Cost of goods sold[x] 1,800
    Cr. Inventory[a] 1,800
```

Total cost of goods sold is \$1,420,500. The staff's entry would have overstated it by \$14,500, understated inventory by \$11,000, and left liabilities overstated by a net \$3,500: \$7,000 too much in payables for the return and the lanterns, and \$3,500 too little for the backpacks.

<MultipleChoice id="MCQ-FAR-00937">

Kodiak Partners' warehouse count at December 31, Year 2, totals \$180,000. It includes \$6,000 of goods held on consignment for a supplier and excludes \$9,000 of Kodiak's goods on consignment at a retailer and \$4,000 of goods in transit, bought FOB shipping point. Kodiak's perpetual records show \$191,300 and are correct except for an unrecorded \$2,500 return to a vendor. What amount should Kodiak record as inventory shrinkage for Year 2?

- [o] \$1,800
  > Owned goods are \$187,000 (\$180,000 - \$6,000 + \$9,000 + \$4,000), and the corrected records are \$188,800 (\$191,300 - \$2,500). The \$1,800 left over is shrinkage.
- \$4,300
  > This adjusts the count but not the records. The unrecorded return is a recording error with its own entry against the vendor's payable, not goods that went missing.
- \$5,800
  > This leaves out the goods in transit. Kodiak bought them FOB shipping point, so it owned them from the moment they shipped.
- \$10,800
  > This leaves out the goods at the retailer. A consignor keeps ownership of consigned goods until the consignee sells them.

First adjust the count to the goods Kodiak owns: remove the supplier's consigned goods and add Kodiak's goods at the retailer and in transit, for \$187,000. Then correct the records for their own error, the unrecorded return, for \$188,800. Only the residual, \$1,800, is shrinkage.

```journal
Dec 31, Year 2
Dr. Accounts payable[l] 2,500
    Cr. Inventory[a] 2,500
```

```journal
Dec 31, Year 2
Dr. Cost of goods sold[x] 1,800
    Cr. Inventory[a] 1,800
```

```drawing
id: FIG-FAR-01357
# Fix both sides first, and what is left is shrinkage
text: A table. Before, Count: $180,000; Records: $191,300. A supplier's goods, Count: (6,000). At the retailer, Count: 9,000. In transit, Count: 4,000. Return to a vendor, Records: (2,500). After, Count: $187,000; Records: $188,800. $188,800 - $187,000 = $1,800 of shrinkage.
table | Count | Records
- Before | $180,000 | $191,300
- A supplier's goods | (6,000) |
- At the retailer | 9,000 |
- In transit | 4,000 |
- Return to a vendor | | (2,500)
- (total) After | $187,000 | $188,800
small $188,800 - $187,000 = $1,800 of shrinkage.
```

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00938">

Panda Industries uses a periodic inventory system. For Year 2, its records show correct beginning inventory of \$140,000, purchases of \$860,000, and ending inventory of \$170,000 from a physical count of the goods in its warehouse on December 31, Year 2. A cutoff review finds:

| Item | Cost |
|---|---:|
| Goods shipped FOB destination December 30, received January 4, Year 3; invoice recorded as a Year 2 purchase | \$12,000 |
| Goods received and counted December 29; invoice recorded as a Year 3 purchase | 7,000 |
| Goods shipped FOB shipping point December 30, received January 3, Year 3; invoice recorded as a Year 2 purchase | 4,000 |

What amount should Panda report as cost of goods sold for Year 2?

- [o] \$821,000
  > Purchases are \$855,000 (\$860,000 - \$12,000 + \$7,000), and ending inventory is \$174,000 (\$170,000 + \$4,000 in transit): \$140,000 + \$855,000 - \$174,000.
- \$825,000
  > This corrects purchases but leaves ending inventory at the count. Panda owned the goods shipped FOB shipping point while they were in transit, so they are added to the count.
- \$830,000
  > This uses the records as they stand. Two of the three items are cutoff errors in purchases, and the third is owned inventory missing from the count.
- \$833,000
  > This leaves the FOB destination goods in purchases. Panda did not own them until they arrived in January, so they are a Year 3 purchase.

In a periodic system, cost of goods sold is beginning inventory plus purchases less ending inventory, so a cutoff error in either purchases or the count flows straight into it. Corrected purchases are \$855,000, corrected ending inventory is \$174,000, and cost of goods sold is \$140,000 + \$855,000 - \$174,000 = \$821,000.

```drawing
id: FIG-FAR-01358
# Cutoff errors made cost of goods sold $9,000 too high
text: A table. Beginning inventory, As recorded: $140,000; Corrected: $140,000. Purchases, As recorded: 860,000; Corrected: 855,000. Ending inventory, As recorded: (170,000); Corrected: (174,000). Cost of goods sold, As recorded: $830,000; Corrected: $821,000.
table | As recorded | Corrected
- Beginning inventory | $140,000 | $140,000
- Purchases | 860,000 | __855,000__
- Ending inventory | (170,000) | __(174,000)__
- (total) Cost of goods sold | $830,000 | $821,000
```

</MultipleChoice>

### Rollforwards Under a Periodic System {/* #rollforwards-under-a-periodic-system */}

Kodiak keeps perpetual records, so it can compare the count with what the records say should be on hand and isolate shrinkage as the residual. A company on a periodic system has no such records. The count sets ending inventory, and cost of goods sold is whatever the identity leaves over:

$$
\text{Cost of goods sold} = \text{Beginning inventory} + \text{Net purchases} - \text{Ending inventory}
$$

<Picture name="in-charge" />

Net purchases come from the ledger's purchase accounts: purchases, plus freight-in, less purchase returns and allowances, less purchase discounts taken. Freight-out, the cost of delivering goods to customers, is a selling expense and stays out of the rollforward.

Because cost of goods sold is a residual, it absorbs whatever the count does not find. Shrinkage is never recorded on its own; it is already inside cost of goods sold. To size it, compare the count with an independent estimate of what should be on hand, usually from the [gross profit method](../assets/inventory.md#gross-profit-method): estimated cost of goods sold is net sales times (1 - the gross profit rate), and estimated ending inventory is goods available for sale less that amount. An estimate well above the count points to shrinkage, or to a count or cutoff error, to investigate. The estimate is a test, not a substitute: the annual financial statements use the count.

Panda Industries begins the year with \$50,000 of inventory and records purchases of \$400,000, freight-in of \$10,000, purchase returns of \$6,000, and purchase discounts of \$4,000, so net purchases are \$400,000 and goods available for sale \$450,000. The count is \$60,000, so cost of goods sold is \$390,000. Net sales were \$600,000, and Panda's gross profit rate is steady at 36%, so the estimate of cost of goods sold is \$384,000 and of ending inventory \$66,000. The \$6,000 gap is the likely shrinkage, and it is already part of the \$390,000.

<Picture name="old-tv-shop" />

Because the count sets cost of goods sold, a false count goes straight into profit: each dollar added to ending inventory is a dollar less of cost of goods sold. Crazy Eddie, a chain of electronics stores in the 1980s, overstated its inventory at March 2, 1986, by about \$10 million through the "falsification of count sheets or inventory tickets," as its founder admitted in pleading guilty in a criminal case ([SEC litigation release](https://www.sec.gov/files/litigation/litreleases/lr15251.txt)).

<MultipleChoice id="MCQ-FAR-00939">

Bear Co. uses a periodic inventory system. Its records for Year 2 show:

| Item | Amount |
|---|---:|
| Inventory, January 1 | \$80,000 |
| Purchases | 520,000 |
| Freight-in | 12,000 |
| Freight-out | 9,000 |
| Purchase returns and allowances | 14,000 |
| Purchase discounts taken | 7,000 |
| Inventory, December 31, per physical count | 95,000 |

Net sales were \$800,000. What amount should Bear report as cost of goods sold for Year 2?

- [o] \$496,000
  > Net purchases are \$511,000 (\$520,000 + \$12,000 - \$14,000 - \$7,000), so cost of goods sold is \$80,000 + \$511,000 - \$95,000.
- \$503,000
  > This leaves the purchase discounts in cost. Discounts taken reduce what Bear paid for the goods, so they reduce net purchases.
- \$505,000
  > This adds freight-out. Delivering goods to customers is a selling expense; only freight-in is part of the cost of inventory.
- \$510,000
  > This ignores the purchase returns. Goods sent back to suppliers are not part of the cost of goods available for sale.

In a periodic system, cost of goods sold is the residual of the identity. Net purchases are purchases plus freight-in less returns and discounts: \$520,000 + \$12,000 - \$14,000 - \$7,000 = \$511,000. Cost of goods sold is \$80,000 + \$511,000 - \$95,000 = \$496,000. Freight-out is a selling expense, and net sales are not needed.

```drawing
id: FIG-FAR-01359
# What came in and is not there at the end was sold
text: A running total: January 1, $80,000; purchases, plus $520,000; freight-in, plus $12,000; returns and discounts, minus $21,000; December 31, minus $95,000; cost of goods sold, $496,000. Freight-out of $9,000 is a selling expense.
bridge h=360 $
- (start) January 1 | 80000
- Purchases | +520000
- Freight-in | +12000
- Returns and // discounts | -21000
- December 31 | -95000
- (total) Cost of // goods sold | 496000
small Freight-out of $9,000 is a selling expense.
[phone]
table | Amount
- January 1 | $80,000
- Purchases | 520,000
- Freight-in | 12,000
- Returns and discounts | (21,000)
- December 31 | (95,000)
- (total) Cost of goods sold | $496,000
small Freight-out of $9,000 is a selling expense.
```

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00940">

Grizzly Inc., which uses a periodic inventory system, had Year 2 beginning inventory of \$120,000, net purchases of \$680,000, and net sales of \$900,000. Its gross profit rate is consistently 25% of net sales, and its December 31, Year 2, physical count totals \$118,000. What amount should Grizzly report as cost of goods sold for Year 2, and what amount of inventory shrinkage does the gross profit method suggest, respectively?

- \$675,000; \$7,000
  > This reports the gross profit method's estimate as cost of goods sold. The estimate is a test; the annual financial statements use the count, and the goods that went missing are a real cost.
- \$682,000; \$0
  > This assumes that a periodic system has no shrinkage because it records none. The count is \$7,000 below the estimate, and the missing goods are already in cost of goods sold.
- [o] \$682,000; \$7,000
  > Cost of goods sold is \$800,000 of goods available less the \$118,000 count. The estimate of ending inventory is \$125,000 (\$800,000 - 75% of \$900,000), \$7,000 more than the count.
- \$689,000; \$7,000
  > This adds the shrinkage on top of cost of goods sold. Because the count sets ending inventory, the \$7,000 is already in the \$682,000.

Goods available for sale are \$800,000 (\$120,000 + \$680,000). With the count setting ending inventory, cost of goods sold is \$800,000 - \$118,000 = \$682,000. The gross profit method estimates cost of goods sold at \$675,000 (75% of \$900,000) and ending inventory at \$125,000, so about \$7,000 of goods are unaccounted for. That \$7,000 is already inside the \$682,000; Grizzly investigates it but records no separate entry.

```drawing
id: FIG-FAR-01360
# The missing goods are already in cost of goods sold
text: A bar. Cost of goods sold: $682,000: $675,000 (sold, by the estimate: 75% of net sales) and $7,000 (missing).
stack max=682000 Cost of goods sold: $682,000
- gray 675000 $675,000 ;; Sold, by the estimate: 75% of net sales
- green 7000 $7,000 ;; Missing
```

</MultipleChoice>

### Damaged Goods Found in the Count {/* #damaged-goods-found-in-the-count */}

A count measures more than quantity. Count teams also note goods that are damaged, obsolete, or otherwise worth less than they cost, and those goods raise a different question from shrinkage. Shrinkage is goods that are missing; a write-down is for goods that are there but worth less than their cost. Kodiak uses FIFO, so it measures inventory at the [lower of cost and net realizable value](../assets/inventory.md#lower-of-cost-and-net-realizable-value), and damaged goods are written down to their net realizable value: the estimated selling price less the costs to complete and sell them. The write-down is a loss in the period it occurs, and the written-down amount becomes the goods' new cost.

<Picture name="rusty-loungers" />

In the reconciliation, price the count at the records' unit costs first, so that the comparison with the perpetual records isolates goods that are missing. Then write the damaged goods down. The rollforward shows the two as separate lines because they have different causes and call for different responses: shrinkage points to a control problem in the warehouse, and a write-down to slow-moving or mishandled stock.

At its count, Kodiak finds 40 tents with torn fabric, carried at \$150 each (\$6,000). Repaired for \$10 each, they can be sold for \$70, so their net realizable value is \$2,400 (40 × \$60), and Kodiak writes them down by \$3,600:

```journal
Dec 31
Dr. Loss on inventory write-down[lo] 3,600
    Cr. Inventory[a] 3,600
```

<MultipleChoice id="MCQ-FAR-00941">

Kodiak Partners uses FIFO. At December 31, Year 2, its corrected perpetual records show inventory of \$300,000, and its count of the goods it owns, at the records' unit costs, totals \$296,500. The count includes 50 damaged lanterns with a cost of \$80 each, a selling price of \$45, selling costs of \$5, and a replacement cost of \$60. What amounts should Kodiak record as inventory shrinkage and as a write-down of the lanterns, respectively?

- \$1,500; \$2,000
  > This nets the write-down against the count difference. The count was priced at cost, so the whole \$3,500 shortfall is goods that are missing, and the write-down is a separate loss on goods that are there.
- \$3,500; \$1,000
  > This writes the lanterns down to their \$60 replacement cost. Kodiak uses FIFO, so it compares cost with net realizable value, \$40 a lantern; replacement cost does not enter the test.
- \$3,500; \$1,750
  > This uses the \$45 selling price without deducting the \$5 of selling costs. Net realizable value is the selling price less the costs to sell.
- [o] \$3,500; \$2,000
  > The count, priced at cost, is \$3,500 short of the records. The lanterns cost \$4,000 and have a net realizable value of \$2,000 (50 × \$40), so they are written down by \$2,000.

Keep the two losses apart. Priced at the records' unit costs, the count shows \$3,500 of goods missing, which is shrinkage. The lanterns are present but worth less than cost: net realizable value is \$45 - \$5 = \$40 a lantern, or \$2,000, against a cost of \$4,000, so they are written down by \$2,000. Kodiak reports inventory of \$294,500 (\$296,500 - \$2,000).

```journal
Dec 31, Year 2
Dr. Cost of goods sold[x] 3,500
    Cr. Inventory[a] 3,500
```

```journal
Dec 31, Year 2
Dr. Loss on inventory write-down[lo] 2,000
    Cr. Inventory[a] 2,000
```

```drawing
id: FIG-FAR-01361
# First the goods that are gone, then the damaged ones
text: A running total: Records, $300,000; shrinkage, minus $3,500; counted, at cost, $296,500; lanterns written down, minus $2,000; inventory, $294,500.
bridge h=360 min=290000 $
- (start) Records | 300000
- Shrinkage | -3500
- (total) Counted, // at cost | 296500
- Lanterns // written down | -2000
- (total) Inventory | 294500
small The columns start at $290,000.
[phone]
table | Amount
- Records | $300,000
- Shrinkage | (3,500)
- (total) Counted, at cost | $296,500
- Lanterns written down | (2,000)
- (total) Inventory | $294,500
```

</MultipleChoice>

---

## Exercise 4: Grizzly Inc. (Property, Plant, and Equipment) {/* #exercise-4-grizzly-inc-property-plant-and-equipment */}

{/* #EX-FAR-00005 */}

Grizzly Inc. makes granola and trail mix. Its fixed asset register is the subledger for property, plant, and equipment: it computes depreciation each month, and the total is posted to the general ledger. Grizzly uses straight-line depreciation with no salvage value, from the month an asset is placed in service through the month it is sold or retired, and it records impairment losses in accumulated depreciation, as in the [impairment example in Property, Plant, and Equipment](../assets/property-plant-and-equipment.md#impairment-of-assets-held-for-use). The same chapter's [rollforward](../assets/property-plant-and-equipment.md#rollforwards-and-subledger-reconciliations) ends with the balances Grizzly carries into 2026.

### Source Data {/* #source-data-3 */}

| January 1, 2026 | Cost | Accumulated depreciation |
|---|---:|---:|
| Land | \$100,000 | |
| Buildings (40-year life) | 500,000 | \$150,000 |
| Equipment (10-year lives) | 350,000 | 185,000 |
| Construction in progress | 40,000 | |
| **Total** | **\$990,000** | **\$335,000** |

<Picture name="machine-tags" />

Equipment includes a packaging machine (cost \$150,000, accumulated depreciation \$60,000), a forklift (\$25,000, fully depreciated), and a mixer (\$40,000, accumulated depreciation \$28,000). The rest cost \$135,000, with accumulated depreciation of \$72,000 and annual depreciation of \$13,500. The year's events:

1. **Trucks.** On March 1, Grizzly bought two delivery trucks for \$120,000 (5-year life).
2. **Warehouse addition.** Construction in progress held \$40,000 of 2025 costs for a warehouse addition. Grizzly paid \$160,000 more in 2026, and the addition was placed in service on October 1 (40-year life).
3. **Mixer.** Sold on June 30 for \$7,000 cash.
4. **Forklift.** Scrapped in November with no proceeds; the plant manager sent a retirement form to the fixed asset clerk.
5. **Packaging machine.** At December 31, after the year's depreciation, its carrying amount is \$75,000. Its undiscounted future cash flows are \$60,000 and its fair value is \$45,000, so Grizzly recorded a \$30,000 impairment loss in the ledger.

At December 31, the ledger and the register show:

| Class | Ledger cost | Register cost | Ledger accum. depr. | Register accum. depr. |
|---|---:|---:|---:|---:|
| Land | \$100,000 | \$100,000 | | |
| Buildings | 700,000 | 660,000 | \$163,500 | \$163,500 |
| Equipment | 430,000 | 405,000 | 237,500 | 180,500 |
| **Total** | **\$1,230,000** | **\$1,165,000** | **\$401,000** | **\$344,000** |

The ledger shows depreciation expense of \$64,000 (posted from the register), the \$30,000 impairment loss, and a \$5,000 loss on the sale of the mixer.

### Staff Draft {/* #staff-draft-3 */}

The staff built the rollforward from the ledger's activity:

| | Cost | Accumulated depreciation | Net |
|---|---:|---:|---:|
| Beginning balance | \$990,000 | \$(335,000) | \$655,000 |
| Additions | 280,000 | | 280,000 |
| Depreciation | | (64,000) | (64,000) |
| Impairment | | (30,000) | (30,000) |
| Disposals | (40,000) | 28,000 | (12,000) |
| **Ending balance per ledger** | **\$1,230,000** | **\$(401,000)** | **\$829,000** |

and compared net book value with the register: "Ledger \$829,000, register \$821,000. The \$8,000 difference is under 1% of net PP&E and is immaterial. Update the register to agree with the ledger next year."

<MultipleChoice id="MCQ-FAR-00942">

Grizzly Inc.'s fixed asset register is the subledger for its equipment, and Grizzly records impairment losses in accumulated depreciation. At December 31, Year 2, the register and the general ledger show the same net book value for equipment, \$412,000, but the ledger's cost and accumulated depreciation are each \$18,000 higher than the register's. Which of the following errors, if it were the only one, would explain the differences?

- A new machine costing \$18,000 recorded only in the ledger
  > This would raise the ledger's cost but not its accumulated depreciation, so the ledger's net book value would be \$18,000 higher than the register's.
- An \$18,000 impairment loss recorded only in the ledger
  > Recorded in accumulated depreciation, an impairment raises it without changing cost, so the ledger's net book value would be \$18,000 lower.
- [o] A fully depreciated truck removed only from the register
  > Retiring a fully depreciated asset removes equal amounts of cost and accumulated depreciation. Recorded only in the register, it leaves the ledger's cost and accumulated depreciation each \$18,000 higher, with the same net book value.
- Depreciation of \$18,000 posted twice to the ledger
  > This raises the ledger's accumulated depreciation without changing cost, so the ledger's net book value would be \$18,000 lower.

Reconcile cost and accumulated depreciation separately, because a net comparison misses any error that moves both by the same amount. Of these errors, only the retirement of a fully depreciated asset does that. If the truck was in fact scrapped, the ledger is wrong and needs the entry:

```journal
Dec 31, Year 2
Dr. Accumulated depreciation[ca] 18,000
    Cr. Equipment[a] 18,000
```

```drawing
id: FIG-FAR-01471
# Only a retired asset raises both by the same amount
text: A table. Machine only in the ledger, Ledger's cost: $18,000 higher; Ledger's depreciation: The same. Impairment only in the ledger, Ledger's cost: The same; Ledger's depreciation: $18,000 higher. Depreciation posted twice, Ledger's cost: The same; Ledger's depreciation: $18,000 higher. Truck still in the ledger, Ledger's cost: $18,000 higher; Ledger's depreciation: $18,000 higher.
table Error | Ledger's cost | Ledger's depreciation
- Machine only in the ledger | $18,000 higher | The same
- Impairment only in the ledger | The same | $18,000 higher
- Depreciation posted twice | The same | $18,000 higher
- (total) Truck still in the ledger | __$18,000 higher__ | __$18,000 higher__
[phone]
table Too high in the ledger | Cost | Depreciation
- New machine | $18,000 |
- Impairment | | $18,000
- Posted twice | | $18,000
- (total) Retired truck | __$18,000__ | __$18,000__
```

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00943">

Grizzly Inc.'s fixed asset register computes the depreciation posted to its general ledger. At December 31, Year 2, the register's net book value is \$8,000 less than the ledger's. Grizzly's materiality for the financial statements is \$60,000. Which of the following should Grizzly do about the difference?

- [o] Trace it to individual assets and correct the record that is wrong
  > A subledger is corrected item by item from source documents. Tracing the difference shows which record is wrong for each asset, and whether a register error has flowed into the ledger's depreciation.
- Make no change, because the difference is below materiality
  > A small net difference can be built from large differences in cost and accumulated depreciation running in both directions. It must be explained before its size means anything.
- Adjust the register's totals so that they agree with the ledger
  > Forcing the register to a total copies any ledger errors into it, such as a retired asset the ledger still carries, and spreads the rest over assets without knowing which ones they belong to.
- Adjust the ledger to agree with the register, which holds the detail
  > The register is not automatically right. Some differences may be ledger errors and others register errors; only tracing each one shows which record to fix.

Never force one record to the other's total. Reconcile cost and accumulated depreciation separately, by class and by asset, trace each difference to its source documents, and correct the record that is wrong. Because the ledger takes its depreciation from the register, a register error found this way may also need a ledger entry for depreciation.

</MultipleChoice>

### Review Findings {/* #review-findings-3 */}

<Picture name="three-folders" />

**A rollforward built from the ledger's own postings proves nothing.** It agrees with the ledger by construction. Rebuild each line from its source: the truck invoice, the construction project ledger, the bill of sale, the retirement form, the depreciation schedule, and the impairment analysis.

**Net agreement hides gross differences.** The \$8,000 net difference is made of a \$65,000 difference in cost and a \$57,000 difference in accumulated depreciation. Reconcile each column, and each asset class, separately. The four items below explain both columns, and each is a specific error with a specific fix.

**The forklift is still in the ledger.** The register removed it, but no journal entry was posted. Cost and accumulated depreciation are each overstated by \$25,000. Net book value is unaffected, which is exactly why a net comparison missed it. This is a ledger error.

**The mixer's disposal entry used the wrong accumulated depreciation.** The register charged \$2,000 of depreciation for January through June (\$4,000 × 6/12), and that amount was posted to the ledger. But the disposal entry removed only the \$28,000 balance from January 1. At the sale date accumulated depreciation was \$30,000, the book value was \$10,000, and the loss on a \$7,000 sale is \$3,000, not \$5,000. This is a ledger error: accumulated depreciation and the loss are each overstated by \$2,000.

<Picture name="warehouse" />

**The register is missing \$40,000 of the warehouse addition.** The ledger correctly transferred all \$200,000 from construction in progress to buildings on October 1, but the register recorded only the \$160,000 paid in 2026. The register is wrong and is corrected directly. Because the ledger takes its depreciation from the register, the error flowed through: the register charged \$1,000 on the addition for October through December (\$160,000 ÷ 40 × 3/12), against \$1,250 on the full \$200,000. The ledger needs a \$250 entry.

**The impairment is missing from the register.** The ledger recorded it correctly, so this is a register error with no ledger entry. It still matters: left alone, the register would depreciate the packaging machine at \$15,000 in 2027 instead of \$9,000 (its \$45,000 new carrying amount over the remaining 5 years), and the 2027 ledger would be wrong.

```drawing
id: FIG-FAR-00192
# A net $8,000 hides two large differences
text: Two bars. The ledger's cost is $65,000 higher than the register's, $25,000 for the forklift and $40,000 for the warehouse addition. Its accumulated depreciation is $57,000 higher, $25,000 for the forklift, $30,000 for the impairment, and $2,000 for the mixer. The ledger is wrong about the forklift and the mixer, and the register about the other two.
slide: far/5.7/explain
stack max=65000 Cost: the ledger is $65,000 higher
- green 25000 $25,000 ;; Forklift
- gray 40000 $40,000 ;; Warehouse addition
stack max=65000 Accumulated depreciation: $57,000 higher
- green 25000 $25,000 ;; Forklift
- gray 30000 $30,000 ;; Impairment
- green 2000 $2,000 ;; Mixer
small Green: the ledger is wrong. Gray: the register is wrong.
```

**The rest agrees with its sources.** The trucks cost \$120,000 and were depreciated for 10 months, \$20,000 (\$120,000 ÷ 5 × 10/12). Depreciation for the year should be \$64,250: \$13,750 on buildings (\$12,500 plus \$1,250 on the addition) and \$50,500 on equipment (\$15,000, \$2,000, \$13,500, and \$20,000).

<MultipleChoice id="MCQ-FAR-00944">

In November, Year 2, Grizzly Inc. scrapped a conveyor that cost \$40,000 and had accumulated depreciation of \$34,000, receiving nothing for it. It removed the conveyor from its fixed asset register but not its general ledger. Ignoring income taxes, what is the effect of the error on year-end net property, plant, and equipment and Year 2 net income, respectively?

- No effect; no effect
  > This would be right for a fully depreciated asset, whose cost and accumulated depreciation offset. The conveyor still had a \$6,000 book value when it was scrapped.
- Overstated; no effect
  > This sees the leftover book value but not the missing loss. Writing off the conveyor's \$6,000 book value is a loss in Year 2.
- Overstated; understated
  > This sees the leftover book value but runs the income effect the wrong way. The missing entry is a loss, and leaving out a loss makes net income higher than it should be, not lower.
- [o] Overstated; overstated
  > The ledger still carries the conveyor's \$6,000 book value (\$40,000 - \$34,000), and the \$6,000 loss on scrapping it was never recorded.

Scrapping an asset removes its cost and accumulated depreciation, and when nothing is received, its book value becomes a loss. Without the entry, net property, plant, and equipment and Year 2 net income are both overstated by \$6,000.

```journal
Nov 30, Year 2
Dr. Accumulated depreciation[ca] 34,000
Dr. Loss on disposal of equipment[lo] 6,000
    Cr. Equipment[a] 40,000
```

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00945">

At December 31, Year 2, after that year's depreciation, Grizzly Inc.'s machine had a cost of \$128,000, accumulated depreciation of \$64,000, and 4 years of remaining life with no salvage value. Its undiscounted future cash flows were \$50,000, and its fair value was \$40,000. Grizzly recorded an impairment loss in its ledger but not in the register that computes its depreciation. What amount should Grizzly report as depreciation on the machine for Year 3?

- \$5,000
  > This spreads the new carrying amount over the machine's original 8-year life (\$40,000 ÷ 8): half its cost has been depreciated, so 4 years have passed and 4 remain. After an impairment, the written-down amount is depreciated over the remaining useful life of 4 years.
- [o] \$10,000
  > The impairment writes the machine down to its \$40,000 fair value, which becomes its new cost basis, depreciated over the 4 remaining years.
- \$12,500
  > This depreciates the \$50,000 of undiscounted cash flows. Those cash flows only decide whether the asset is impaired; the loss and the new basis use fair value.
- \$16,000
  > This is what the uncorrected register would compute from the \$64,000 carrying amount before the impairment. Unless the register is updated, it will overstate the ledger's depreciation by \$6,000 a year.

The \$64,000 carrying amount exceeds the \$50,000 of undiscounted cash flows, so the machine is impaired, and the loss is \$24,000 (\$64,000 - \$40,000). The \$40,000 is the new basis, depreciated over the remaining 4 years at \$10,000 a year. Because Grizzly posts depreciation from the register, the register must record the impairment too, or the ledger will take \$16,000 a year from it.

```drawing
id: FIG-FAR-01362
# Year 3 starts from the new and lower basis
text: Bars to compare. Carrying amount: $64,000. Undiscounted cash flows: too low, so it is impaired: $50,000. Fair value: the new basis, over 4 years: $10,000 (Year 3), $30,000 (later) and $24,000 (loss).
stack max=64000 Carrying amount
- gray 64000 $64,000
stack max=64000 Undiscounted cash flows: too low, so it is impaired
- gray 50000 $50,000
stack max=64000 Fair value: the new basis, over 4 years
- green 10000 $10,000 ;; Year 3
- gray 30000 $30,000 ;; Later
- (hatch) 24000 $24,000 ;; Loss
```

</MultipleChoice>

### Corrected Rollforward and Entries {/* #corrected-rollforward-and-entries */}

The cost rollforward by class shows the transfer, which moves cost between classes without changing the total:

| Cost | Land | Buildings | Equipment | CIP | Total |
|---|---:|---:|---:|---:|---:|
| Beginning | \$100,000 | \$500,000 | \$350,000 | \$40,000 | \$990,000 |
| Additions | | | 120,000 | 160,000 | 280,000 |
| Transfers | | 200,000 | | (200,000) | 0 |
| Disposals | | | (65,000) | | (65,000) |
| **Ending** | **\$100,000** | **\$700,000** | **\$405,000** | **\$0** | **\$1,205,000** |

| Accumulated depreciation | Buildings | Equipment | Total |
|---|---:|---:|---:|
| Beginning | \$150,000 | \$185,000 | \$335,000 |
| Depreciation | 13,750 | 50,500 | 64,250 |
| Impairment | | 30,000 | 30,000 |
| Disposals | | (55,000) | (55,000) |
| **Ending** | **\$163,750** | **\$210,500** | **\$374,250** |

Net property, plant, and equipment is \$830,750 (\$1,205,000 - \$374,250). Both records reach those balances:

| | Cost | Accumulated depreciation |
|---|---:|---:|
| Per ledger | \$1,230,000 | \$401,000 |
| Forklift retired | (25,000) | (25,000) |
| Mixer disposal | | (2,000) |
| Depreciation on addition | | 250 |
| **Corrected ledger** | **\$1,205,000** | **\$374,250** |
| Per register | \$1,165,000 | \$344,000 |
| 2025 addition costs | 40,000 | |
| Depreciation on addition | | 250 |
| Impairment | | 30,000 |
| **Corrected register** | **\$1,205,000** | **\$374,250** |

Grizzly records three entries:

```journal
Dec 31
Dr. Accumulated depreciation[ca] 25,000
    Cr. Equipment[a] 25,000
```

```journal
Dec 31
Dr. Accumulated depreciation[ca] 2,000
    Cr. Loss on sale of equipment[lo] 2,000
```

```journal
Dec 31
Dr. Depreciation expense[x] 250
    Cr. Accumulated depreciation[ca] 250
```

The staff's plan to update the register to agree with the ledger would have put the scrapped forklift back into the register and forced the other differences onto assets without knowing which ones they belong to. A subledger is corrected item by item from source documents, never forced to a total.

<Picture name="dusty-files" />

Records that do not match the assets cannot support a balance sheet. In November 2026, the U.S. Government Accountability Office reported that the Department of Defense's records of its spare parts for the F-35 fighter jet, an estimated 26 million parts worth about \$31 billion, "are inaccurate and incomplete," which keeps the parts off its financial statements ([GAO report](https://files.gao.gov/reports/GAO-27-108713/index.html)). Governments have accounting rules of their own, but the idea is the same.

<MultipleChoice id="MCQ-FAR-00946">

On April 30, Year 2, Grizzly Inc. sold for \$9,000 a machine that cost \$48,000 and had accumulated depreciation of \$36,000 at January 1, Year 2. Straight-line depreciation of \$6,000 a year, taken through the month of sale, was posted for January through April. The disposal entry removed \$36,000 of accumulated depreciation and recorded a \$3,000 loss. What amount, if any, should Grizzly report as a loss on the sale for Year 2?

- \$0
  > This takes a half year of depreciation (\$3,000), as a half-year convention would. Grizzly depreciates through the month of sale, so the machine gets four months, or \$2,000.
- [o] \$1,000
  > Accumulated depreciation at the sale date is \$38,000 (\$36,000 + \$6,000 × 4/12), so the book value is \$10,000, and selling for \$9,000 produces a \$1,000 loss.
- \$1,500
  > This stops depreciation at the end of March. Grizzly's policy includes the month of sale, so April's \$500 belongs in accumulated depreciation too.
- \$3,000
  > This is the loss the ledger recorded. The disposal entry removed only the January 1 balance of accumulated depreciation, though \$2,000 more had been posted for January through April.

At the sale date the machine's accumulated depreciation is \$38,000 and its book value \$10,000, so the loss is \$1,000. The ledger's disposal entry left \$2,000 in accumulated depreciation for a machine Grizzly no longer owns and overstated the loss by the same amount. One entry fixes both:

```journal
Dec 31, Year 2
Dr. Accumulated depreciation[ca] 2,000
    Cr. Loss on sale of equipment[lo] 2,000
```

```drawing
id: FIG-FAR-01363
# Four more months of depreciation shrink the loss
text: A table. Cost, In the entry: $48,000; At the sale date: $48,000. Accumulated depreciation, In the entry: (36,000); At the sale date: (38,000). Book value, In the entry: $12,000; At the sale date: $10,000. Cash received, In the entry: (9,000); At the sale date: (9,000). Loss, In the entry: $3,000; At the sale date: $1,000.
table | In the entry | At the sale date
- Cost | $48,000 | $48,000
- Accumulated depreciation | (36,000) | __(38,000)__
- Book value | $12,000 | $10,000
- Cash received | (9,000) | (9,000)
- (total) Loss | $3,000 | $1,000
```

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00947">

Grizzly Inc.'s equipment records for Year 2 show:

| | Cost | Accumulated depreciation |
|---|---:|---:|
| Balance, January 1 | \$480,000 | \$210,000 |
| Balance, December 31 | 530,000 | 236,000 |

During Year 2, Grizzly bought equipment for \$90,000, transferred a \$30,000 completed project from construction in progress to equipment, and recorded depreciation of \$48,000. Its only disposal was the sale of a machine for \$41,000 cash. What amount, if any, should Grizzly report as a loss on the sale?

- \$0
  > This leaves the \$30,000 transfer out of the cost rollforward, which puts the machine's cost at \$40,000 and shows a gain. The transfer added to equipment, so the machine removed must have cost \$70,000.
- \$3,000
  > This uses the \$26,000 increase in accumulated depreciation as the amount removed for the machine. Depreciation added \$48,000, so the machine took \$22,000 out with it.
- [o] \$7,000
  > The machine cost \$70,000 (\$480,000 + \$90,000 + \$30,000 - \$530,000) and carried \$22,000 of accumulated depreciation (\$210,000 + \$48,000 - \$236,000), so its \$48,000 book value exceeds the proceeds by \$7,000.
- \$29,000
  > This compares the proceeds with the machine's cost and ignores its accumulated depreciation. A gain or loss is measured against book value.

Solve each rollforward for its disposal line. Cost: \$480,000 + \$90,000 + \$30,000 - disposals = \$530,000, so the machine cost \$70,000. Accumulated depreciation: \$210,000 + \$48,000 - disposals = \$236,000, so \$22,000 was removed. The book value is \$48,000, and the sale for \$41,000 produces a \$7,000 loss.

```drawing
id: FIG-FAR-01364
# The sale is the line missing from each account
text: Two T accounts for Year 2. Equipment starts at $480,000, gains $90,000 bought and $30,000 transferred in, and ends at $530,000, so $70,000 was sold. Accumulated depreciation starts at $210,000, gains $48,000 of expense, and ends at $236,000, so $22,000 came off with the sale. The book value of $48,000, less $41,000 of cash, is a $7,000 loss.
[left 50]
tacct Equipment
- left Jan. 1 | 480,000
- left Bought | 90,000
- left Transferred in | 30,000
- right Sold | __70,000__
- left (total) Dec. 31 | 530,000
[right]
tacct Accumulated depreciation
- right Jan. 1 | 210,000
- right Expense | 48,000
- left Sold | __22,000__
- right (total) Dec. 31 | 236,000
small Book value: $70,000 - $22,000 = $48,000.
```

</MultipleChoice>

### Testing Additions {/* #testing-additions */}

The additions line is where capitalization errors collect, so reviewers test it in both directions. Vouching each addition to its invoice and work order finds costs that were capitalized but should have been expensed, such as ordinary repairs and maintenance, which keep an asset in working order without extending its life or adding capacity (the rules are in [Costs After Acquisition](../assets/property-plant-and-equipment.md#costs-after-acquisition)). Scanning repairs and maintenance expense for large items finds the opposite: costs that belong in an asset, such as the freight, installation, and testing needed to get a new machine ready for use, or an overhaul that extends an asset's life.

```drawing
id: FIG-FAR-00193
# Test additions from both sides
text: Two directions. Going from the additions to their invoices finds repairs recorded as assets. Going through repairs expense finds an asset's costs recorded as repairs.
slide: far/5.7/adds
buckets h=210
- ![magnifier] From additions to invoices
  - Finds repairs // recorded as assets
- ![receipts] From repairs expense
  - Finds an asset's costs // recorded as repairs
```

<Picture name="warranty-fix" />

Either error also misstates depreciation, because the register depreciates whatever cost it holds. A repair recorded as an addition has been depreciated since the month it was recorded, so correcting it moves the cost to expense and reverses the depreciation taken on it. A capitalizable cost that was expensed is added to the asset and depreciated from the month the asset was placed in service, not from the month the error is found.

Grizzly's register shows a \$6,000 addition to equipment on July 1 for routine servicing of its ovens, depreciated over 10 years. Correcting it charges \$6,000 to repairs and maintenance expense and reverses \$300 of depreciation (\$6,000 ÷ 10 × 6/12), a net decrease in income of \$5,700.

<MultipleChoice id="MCQ-FAR-00948">

On April 1, Year 2, Grizzly Inc. paid \$9,000 for routine maintenance on its packaging line and recorded it that day as an equipment addition. Its fixed asset register computes the depreciation posted to its ledger, straight-line over 10 years with no salvage value, from the month an asset is placed in service. When the maintenance is corrected, by what amount will Grizzly's Year 2 income before income taxes decrease?

- \$8,100
  > This reverses a full year of depreciation on the \$9,000. The register depreciated it only from April, so it took nine months, \$675.
- [o] \$8,325
  > Expensing the \$9,000 lowers income, and reversing the \$675 of depreciation the register took on it (\$9,000 ÷ 10 × 9/12) raises it.
- \$8,550
  > This reverses a half year of depreciation, as a half-year convention would. The register depreciated the \$9,000 from April, so it took nine months.
- \$9,000
  > This expenses the maintenance but leaves the depreciation the register took on it. Once the cost is removed from equipment, the \$675 of depreciation on it is reversed too.

Routine maintenance keeps the line working, so it is expensed when incurred. The correction moves \$9,000 from equipment to repairs and maintenance expense and reverses the \$675 the register depreciated on it from April through December: income falls by \$9,000 - \$675 = \$8,325.

```journal
Dec 31, Year 2
Dr. Repairs and maintenance expense[x] 9,000
Dr. Accumulated depreciation[ca] 675
    Cr. Equipment[a] 9,000
    Cr. Depreciation expense[x] 675
```

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00949">

On March 1, Year 2, Panda Industries placed in service a machine bought for \$108,000. It charged to repairs and maintenance expense \$12,000 to install and test the machine and \$1,500 for routine servicing of its other machines. Panda depreciates machinery straight-line over 10 years with no salvage value, from the month placed in service. By what net amount will correcting the error in December, Year 2, increase Panda's Year 2 income before income taxes?

- [o] \$11,000
  > Capitalizing the \$12,000 raises income, and depreciating it from March, \$1,000 (\$12,000 ÷ 10 × 10/12), lowers it.
- \$11,900
  > This depreciates the installation cost only for December, when the error was found. Depreciation runs from the month the machine was placed in service, March.
- \$12,000
  > This capitalizes the installation but takes no depreciation on it. The added cost is depreciated from March, along with the rest of the machine.
- \$12,375
  > This also capitalizes the routine servicing of the other machines. Servicing keeps machines in working order, so it stays in expense.

Installation and testing are costs of getting the machine ready for use, so they are part of its cost, \$120,000 in all. The correction moves \$12,000 from expense to the machine and adds ten months of depreciation on it, \$1,000, for a net increase in income of \$11,000. Depreciation on the machine for Year 2 becomes \$10,000 (\$120,000 ÷ 10 × 10/12).

```journal
Dec 31, Year 2
Dr. Machinery[a] 12,000
Dr. Depreciation expense[x] 1,000
    Cr. Repairs and maintenance expense[x] 12,000
    Cr. Accumulated depreciation[ca] 1,000
```

```drawing
id: FIG-FAR-01365
# Installation leaves repairs, and servicing stays
text: A table. Installing and testing, As recorded: $12,000; Corrected: $0. Servicing other machines, As recorded: 1,500; Corrected: 1,500. Depreciation, ten months, As recorded: 9,000; Corrected: 10,000. Total, As recorded: $22,500; Corrected: $11,500. Expense falls, and income rises, by $11,000.
table Year 2 expense | As recorded | Corrected
- Installing and testing | $12,000 | $0
- Servicing other machines | 1,500 | 1,500
- Depreciation, ten months | 9,000 | 10,000
- (total) Total | $22,500 | $11,500
small Expense falls, and income rises, by $11,000.
```

</MultipleChoice>

### Construction in Progress {/* #construction-in-progress */}

Construction in progress (CIP) collects the costs of assets being built or installed, including interest capitalized during construction. Nothing in it is in use, so it is not depreciated. When a project is placed in service, its cost is transferred to the class it belongs to, and depreciation begins that month; interest capitalization has already ended, because the asset is ready for its intended use. In the cost rollforward, the transfer is a reduction in CIP and an equal addition to the other class, so total cost does not change, as the warehouse addition in this exercise shows.

<Picture name="half-line" />

A project left in CIP after it is placed in service is easy to miss. The ledger's total cost is right, so nothing looks wrong in total, but the cost sits in the wrong class, and depreciation is understated from the in-service date, because the register depreciates nothing in CIP. Reviewers compare the CIP project list with completion reports, occupancy permits, and production records, and ask when each project began to be used, not when its last invoice was paid.

Bear Co.'s CIP at December 31 holds \$90,000 for a packing line that began operating on October 1 and has a 10-year life. Bear transfers the \$90,000 to equipment and records \$2,250 of depreciation (\$90,000 ÷ 10 × 3/12).

If Bear pays the project's last invoice on December 15, the answer is the same, because the line has been in use since October 1.

```drawing
id: FIG-FAR-00194
# Depreciation starts when the line is in use
text: A timeline from October to December. Bear Co.'s packing line is in use from October 1, so it has three months of depreciation, $2,250. The last invoice, paid on December 15, does not matter.
slide: far/5.7/adds/4
timeline pad=0 8..12.6
- 9 October 1 ;; The line is in use
- 11.5 ^ December 15 ;; The last invoice is paid
- 12 December 31
- span green 9..12 Three months of depreciation, $2,250
```

<MultipleChoice id="MCQ-FAR-00950">

At December 31, Year 2, Grizzly Inc.'s construction in progress account holds \$120,000 for an unfinished warehouse expansion and \$240,000, including \$8,000 of capitalized interest, for a production line that began operating on July 1, Year 2. The line has a 10-year life with no salvage value and is depreciated from the month placed in service. What amounts should Grizzly report as year-end construction in progress and Year 2 depreciation on the line, respectively?

- [o] \$120,000; \$12,000
  > The line was placed in service on July 1, so its \$240,000 moves to equipment and is depreciated for six months: \$240,000 ÷ 10 × 6/12.
- \$120,000; \$24,000
  > This takes a full year of depreciation. The line began operating on July 1, so Year 2 gets six months.
- \$360,000; \$0
  > This leaves the line in construction in progress, as recorded. It has been in use since July 1, so it belongs in equipment, and its depreciation began then.
- \$360,000; \$12,000
  > This depreciates the line but leaves its cost in construction in progress. Once an asset is placed in service, its cost is transferred to the class it belongs to.

Depreciation starts when an asset is placed in service, whatever the state of its paperwork. The line has been used since July 1, so Grizzly transfers its \$240,000, including the capitalized interest, from construction in progress to equipment, which leaves \$120,000 for the warehouse expansion, and records \$12,000 of depreciation for July through December.

```journal
Dec 31, Year 2
Dr. Equipment[a] 240,000
    Cr. Construction in progress[a] 240,000
```

```journal
Dec 31, Year 2
Dr. Depreciation expense[x] 12,000
    Cr. Accumulated depreciation[ca] 12,000
```

</MultipleChoice>

### A Bakery's Ledger and Register {/* #a-bakerys-ledger-and-register */}

<Picture name="baking" />

Polar Bakery Co. depreciates its machines over 10 years, straight-line, with no salvage value, from the month a machine is first used through the month it is sold. Its register computes the depreciation, and the ledger copies the total. At December 31, Year 2, the two look almost the same after depreciation, but each column on its own is far apart:

| December 31, Year 2 | Ledger | Register | Apart |
|---|---:|---:|---:|
| Cost | \$850,000 | \$777,000 | \$73,000 |
| Accumulated depreciation | (378,100) | (303,100) | 75,000 |
| **Net** | **\$471,900** | **\$473,900** | **\$2,000** |

The documents explain four differences:

- **Oven, first used on April 1.** The invoice was \$100,000, delivery \$4,000, and installation \$16,000, so it cost \$120,000. The register has all of it. The ledger has only the invoice, and the other \$20,000 is in repairs expense.
- **Servicing in July.** The bakery paid \$12,000 to oil its machines and change worn parts. The ledger has an expense, which is right. The register added a \$12,000 machine and depreciated it for six months, \$12,000 ÷ 10 × 6/12 = \$600, and the ledger copied that \$600.
- **Mixer, sold on June 30 for \$35,000.** It had cost \$80,000, with \$46,000 of depreciation by January 1 and \$4,000 more through June, so its carrying amount was \$30,000 and the gain \$5,000. The register took the mixer out. The ledger debited cash, called all \$35,000 a gain, and left the mixer's cost and depreciation in place.
- **Bag sealer, scrapped in November.** It had cost \$25,000 and was fully depreciated. The register took it out, and the ledger still has it. Its net amount is zero, so a comparison of net amounts never finds it.

The ledger needs four entries:

```journal
Dec 31, Year 2
Dr. Machines[a] 20,000
    Cr. Repairs expense[x] 20,000
```

```journal
Dec 31, Year 2
Dr. Accumulated depreciation[ca] 600
    Cr. Depreciation expense[x] 600
```

```journal
Dec 31, Year 2
Dr. Accumulated depreciation[ca] 50,000
Dr. Gain on sale[g] 30,000
    Cr. Machines[a] 80,000
```

```journal
Dec 31, Year 2
Dr. Accumulated depreciation[ca] 25,000
    Cr. Machines[a] 25,000
```

The register needs only one change: the \$12,000 of servicing comes out, with its \$600 of depreciation. Then both records have \$765,000 of cost and \$302,500 of accumulated depreciation, or \$462,500 net. Neither record was right before, so copying one to the other would have copied its mistakes.

Writing off the \$2,000 would have been worse than doing nothing. The ledger was the lower of the two, so the write-off would add \$2,000 to income and leave all four mistakes in place. The entries lower income by \$9,400 (\$20,000 + \$600 - \$30,000).

### What Neither Record Shows {/* #what-neither-record-shows */}

A reconciliation finds the differences between two records. When both have the same mistake, there is no difference to find. Two mistakes of that kind are common: an asset that is in use but still in construction in progress in both records, and an asset that is gone but that nobody reported as sold, scrapped, or stolen.

<Picture name="bread-line-quality-gate" />

Finding them takes a walk through the building, in both directions:

- **From the register to the floor.** Pick assets from the register, and look for each one. This finds assets that are gone.
- **From the floor to the register.** Pick assets that you see, and look for each one in the register. This finds assets that were never added, and projects that are finished and in use.

On such a walk, Polar Bakery Co. finds a \$60,000 line that checks its buns, running since September 1, although both records have it in construction in progress. It moves the \$60,000 to machines and records four months of depreciation, \$60,000 ÷ 10 × 4/12 = \$2,000.

### Cash Flows From the Rollforward {/* #cash-flows-from-the-rollforward */}

A PP&E rollforward is also where the investing section of the statement of cash flows starts, but its additions line is not the cash paid. Two adjustments come up often. First, assets acquired without paying cash, by signing a note to the seller, issuing stock, or trading other assets, are additions in the rollforward but are left out of investing activities. They are disclosed as noncash investing and financing activities, and later payments of principal on a note to the seller are financing outflows. Second, additions bought on account are paid when the invoice is paid: amounts owed for PP&E at year-end were not paid this year, and amounts owed at the start of the year were. Cash paid for additions is the additions line, less noncash acquisitions, less any increase (or plus any decrease) in payables for PP&E during the year.

<Picture name="cash" />

On the other side, a disposal's investing inflow is its cash proceeds, which equal the book value removed in the rollforward plus any gain or less any loss. Proceeds and purchases are reported separately, never netted.

Polar Co.'s equipment additions for the year are \$400,000, including a \$100,000 machine bought with a note payable to the seller, and its payables for equipment rose from \$20,000 to \$35,000. Polar paid \$285,000 for equipment (\$400,000 - \$100,000 - \$15,000).

```drawing
id: FIG-FAR-00195
# Not every addition was paid for in cash
text: Polar Co.'s additions of $400,000, less the $100,000 machine bought with a note, less the $15,000 rise in payables for equipment, are $285,000 of cash paid.
bridge h=430 $
- (start) Additions | 400000
- Bought // with a note | -100000
- Rise in // payables | -15000
- (total) Cash paid | 285000
[phone]
table From the additions | Amount
- Additions | $400,000
- Bought with a note | (100,000)
- Rise in payables | (15,000)
- (total) Cash paid | $285,000
```

<MultipleChoice id="MCQ-FAR-00951">

Kodiak Partners' equipment rollforward for Year 2 shows:

| Equipment at cost | Amount |
|---|---:|
| Balance, January 1 | \$800,000 |
| Additions | 260,000 |
| Disposals | (50,000) |
| Balance, December 31 | \$1,010,000 |

The additions include a \$90,000 machine acquired by signing a three-year note payable to the seller, with the first payment due in Year 3. The other additions were bought for cash. The equipment disposed of was sold for \$12,000 cash, at a \$3,000 gain. What amount should Kodiak report as cash paid to purchase equipment in its Year 2 statement of cash flows?

- \$120,000
  > This starts from the \$210,000 net increase in the cost balance (\$1,010,000 - \$800,000) and subtracts the \$90,000 machine. The disposal reduced the balance without any purchase, so cash paid starts from the \$260,000 of additions.
- \$158,000
  > This nets the \$12,000 of proceeds from the sale against the purchases. Proceeds and purchases are reported separately in investing activities.
- [o] \$170,000
  > The \$260,000 of additions less the \$90,000 machine bought with a note to the seller, which used no cash.
- \$260,000
  > This includes the machine bought with a note. An acquisition financed by the seller uses no cash; it is disclosed as a noncash investing and financing activity.

Start from the additions line and remove what used no cash: \$260,000 - \$90,000 = \$170,000. The note-financed machine is disclosed as a noncash investing and financing activity, and the principal payments on the note, beginning in Year 3, will be financing outflows. The \$12,000 of proceeds is a separate investing inflow.

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00952">

Bear Co.'s fixed asset rollforward shows \$540,000 of additions for Year 2, all bought on account from equipment dealers. Bear owed the dealers \$45,000 at January 1, Year 2, and \$70,000 at December 31, Year 2, and it pays them on normal 30-day terms. Year 2 depreciation was \$95,000. What amount should Bear report as cash paid to purchase property, plant, and equipment for Year 2?

- \$470,000
  > This subtracts the amount owed at year-end but leaves out the \$45,000 owed at the start of the year, which Bear paid in Year 2.
- [o] \$515,000
  > The additions less the \$25,000 increase in the amount owed to the dealers: Bear paid the \$45,000 it owed at January 1 and \$470,000 of this year's purchases.
- \$540,000
  > This treats every addition as paid. The \$70,000 still owed at year-end will be paid in Year 3.
- \$565,000
  > This adds the increase in the amount owed instead of subtracting it. A rising balance owed means Bear paid less than it bought.

Cash paid is the additions adjusted for the change in what Bear owes for them: \$540,000 + \$45,000 - \$70,000 = \$515,000. Depreciation uses no cash and does not enter the computation.

```drawing
id: FIG-FAR-01366
# The payments are the line missing from the account
text: A T account of Owed to equipment dealers: credit side, Jan. 1, $45,000; credit side, Bought, $540,000; debit side, Paid, $515,000; credit side, Dec. 31, $70,000.
tacct Owed to equipment dealers
- right Jan. 1 | 45,000
- right Bought | 540,000
- left Paid | __515,000__
- right (total) Dec. 31 | 70,000
```

</MultipleChoice>

---

## Exercise 5: Grizzly Inc. (Payables and Accrued Liabilities) {/* #exercise-5-grizzly-inc-payables-and-accrued-liabilities */}

{/* #EX-FAR-00006 */}

The same close covers Grizzly's payables. Its accounts payable subledger lists each vendor's open invoices, and its accrued liabilities account is supported by a schedule. At year-end Grizzly also accrues goods received but not yet invoiced (GRNI) from its unmatched receiving reports. Reconciling the vendor subledger to the ledger is taught in [Reconciling Payables to the General Ledger](../liabilities/current-liabilities.md#reconciling-payables-to-the-general-ledger), and the auditor's version of the completeness search in [The Search for Unrecorded Liabilities](../../aud/auditing-specific-accounts-and-transactions/auditing-payables-and-expenses.md#the-search-for-unrecorded-liabilities).

### Source Data {/* #source-data-4 */}

1. **Vendor statement.** Sun Bear Packaging, which supplies cartons and film, reports a balance of \$57,600 at December 31. Grizzly's subledger shows \$31,200 for Sun Bear Packaging.
2. **Check 8812.** Grizzly recorded and mailed a \$12,000 check to Sun Bear Packaging on December 30. It cleared the bank on January 6.
3. **Invoice SB-5521.** Dated December 29, \$7,800, for film shipped FOB shipping point that day. The film arrived January 4, and the invoice arrived January 6. Grizzly had not recorded it at year-end.
4. **Debit memo DM-77.** Grizzly returned \$2,400 of damaged cartons to Sun Bear Packaging on December 22 and recorded the debit memo.
5. **Invoice SB-5480.** A \$4,200 Sun Bear Packaging invoice that Grizzly's payables clerk posted on December 10 to the account of Sun Bear Plastics, a different vendor.
6. **Ledger and subledger.** The payables subledger totals \$486,500; the ledger control account shows \$475,000. The accrued liabilities account shows \$48,000; the supporting schedule lists accrued wages of \$38,000 and accrued interest of \$6,000.
7. **Payables system records.** The void register shows check 8790 to Panda Industries for \$5,500, lost in the mail, stopped and voided on December 15, and replaced by check 8801, which cleared December 28. A \$4,000 invoice from Bruin Freight was entered in the payables system with ledger account 2100, Accrued liabilities. A December 28 manual entry in the ledger debits payables and credits inventory for \$2,000, a credit memo from Black Bear Farms for spoiled oats.
8. **Receiving reports.** Reports for goods received through December 30 with no invoice matched: RR-4410, Black Bear Farms, \$6,000; RR-4415, Honey Bear Apiaries, \$3,200; RR-4419, Cub Nut Co., \$4,500. The payables system shows Honey Bear's invoice for RR-4415 entered on December 31.
9. **Unpaid invoices on hand in January.** Ursa Legal LLP, dated January 14, \$9,500, "services rendered December 2026"; and Cub Nut Co., dated January 5, \$5,000, for almonds shipped FOB shipping point January 5.

### Staff Draft {/* #staff-draft-4 */}

The vendor statement reconciliation:

| Sun Bear Packaging | Amount |
|---|---:|
| Balance per vendor statement | \$57,600 |
| Less: check 8812 in transit | (12,000) |
| Less: invoices SB-5521 and SB-5480, not recorded by Grizzly | (12,000) |
| Less: DM-77, not recorded by vendor | (2,400) |
| **Balance per Grizzly** | **\$31,200** |

The staff proposed recording both invoices (\$12,000 to inventory and payables) and reversing DM-77 "to agree with the vendor."

The subledger reconciliation:

| Item | Amount |
|---|---:|
| Balance per subledger | \$486,500 |
| Balance per ledger | 475,000 |
| **Difference** | **\$11,500** |
| Void of check 8790; a replacement was issued, so reverse the void in the subledger | \$5,500 |
| Bruin Freight invoice coded to accrued liabilities; still a current liability, no entry | 4,000 |
| Black Bear Farms credit memo, ledger only; enter it in the subledger | 2,000 |
| **Total** | **\$11,500** |

The staff accrued GRNI of \$13,700 from the receiving report list and reported that a search of January payments over \$5,000 found no unrecorded liabilities.

<MultipleChoice id="MCQ-FAR-00953">

At December 31, Year 2, Grizzly Inc.'s payables subledger exceeds its accounts payable control account by \$3,000, and its accrued liabilities account shows \$52,000 against a supporting schedule of \$49,000. Both differences come from one Bruin Freight invoice that a clerk coded to accrued liabilities. Which of the following should Grizzly do?

- Make no entry, since both accounts are current liabilities
  > Total current liabilities are right, but accounts payable and accrued liabilities are separate lines on the balance sheet, and each account must agree with its own support.
- [o] Reclassify the invoice to accounts payable
  > The invoice is an amount owed to a vendor, correctly in the subledger. The ledger is wrong, so one reclassification entry clears both differences.
- Add the invoice to the accrued liabilities schedule
  > This makes the schedule agree with the ledger by making both wrong. An invoiced amount owed to a vendor is a payable, not an accrual.
- Delete the invoice from the payables subledger
  > The subledger is right: Grizzly owes Bruin Freight \$3,000. Deleting the invoice would make the payables records agree by making both wrong.

The same \$3,000 explains both reconciliations, and in each one the ledger is the record that is wrong. Reclassifying the invoice brings accounts payable into agreement with the subledger and accrued liabilities into agreement with the schedule:

```journal
Dec 31, Year 2
Dr. Accrued liabilities[l] 3,000
    Cr. Accounts payable[l] 3,000
```

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00954">

Grizzly Inc.'s staff searched for unrecorded liabilities at December 31, Year 2, by reviewing payments over \$5,000 made in January, Year 3. The search missed an unpaid \$9,500 invoice from Ursa Legal LLP, dated January 14, for services rendered in December. Which of the following procedures would most likely have found the invoice?

- Reviewing all January payments, not only those over \$5,000
  > The invoice was still unpaid, so no review of payments, however broad, would have reached it.
- Reconciling the payables subledger to the general ledger
  > The invoice was in neither record, so the two agree. A reconciliation finds only differences between the records it compares.
- Recomputing the accrued wages and interest on the schedule
  > Recomputing the items on the schedule tests their amounts, not whether the schedule is complete. The legal fees are not on it.
- [o] Reviewing unpaid invoices received after year-end
  > Invoices received after year-end, paid or not, show obligations for goods and services received by December 31. The Ursa Legal invoice is dated in January but is for December services.

A search for unrecorded liabilities looks at both payments after year-end and unpaid invoices received after year-end, without a threshold that skips small items. The legal services were rendered in December, so the fees are a Year 2 expense:

```journal
Dec 31, Year 2
Dr. Legal fees expense[x] 9,500
    Cr. Accrued liabilities[l] 9,500
```

```drawing
id: FIG-FAR-01367
# Why a review of January's payments missed the invoice
text: Questions in order. Was the invoice paid in January? If no: Missed: Ursa Legal's $9,500. Was the payment over $5,000? If no: Missed. At the end: Found. A review of unpaid invoices would have found it.
fork
- Was the invoice paid in January? | No > __Missed: Ursa Legal's $9,500__
- Was the payment over $5,000? | No > Missed
- (end) Found
small A review of unpaid invoices would have found it.
```

</MultipleChoice>

### Review Findings {/* #review-findings-4 */}

**Check 8812 is a timing difference.** Grizzly paid on December 30; Sun Bear Packaging will record the payment when it arrives. The January 6 clearing confirms it. No entry.

<Picture name="wrap-rolls" />

**SB-5521 is an unrecorded liability.** The film shipped FOB shipping point on December 29, so Grizzly owned it, and owed for it, at year-end, even though it arrived in January. The staff was right to record it. The film also belongs in Grizzly's year-end inventory as goods in transit.

**SB-5480 is already recorded.** It sits in Sun Bear Plastics' account. Recording it again would double count \$4,200 and invite a duplicate payment. This is a subledger error: move the invoice to Sun Bear Packaging's account, with no ledger entry. Before calling any invoice unrecorded, search the whole subledger and the GRNI listing for it.

**DM-77 is the vendor's timing, not Grizzly's error.** Grizzly returned the cartons and recorded the debit memo; Sun Bear Packaging has not yet issued its credit. Reversing the memo would put \$2,400 back into payables and inventory for cartons Grizzly no longer has. The response is to ask the vendor for its credit memo.

<Picture name="check" />

**The void is right; the ledger missed it.** The original check was stopped and never cleared, and the replacement cleared once, so Grizzly paid the invoice once. The subledger shows that. The ledger recorded both checks but not the void, so both cash and payables are understated by \$5,500. This is a ledger error, and it should also surface on the December bank reconciliation, where check 8790 either leaves a \$5,500 difference or sits on the outstanding check list although payment on it was stopped.

**The Bruin Freight invoice is in the wrong ledger account.** Payables and accrued liabilities are separate lines on the balance sheet, and the accrued liabilities account must agree with its schedule. It does not: \$48,000 against \$44,000, the same \$4,000. This is a ledger error that needs a reclassification.

**The Black Bear Farms credit memo belongs in the subledger.** The staff was right: the ledger is correct, and the subledger is corrected with no ledger entry.

**The GRNI list double counts RR-4415.** It was run on December 30, and Honey Bear's invoice was entered in payables on December 31. Goods received not invoiced are \$10,500 (\$6,000 + \$4,500). A GRNI list must be run at the same cutoff as the payables balance.

<Picture name="bills" />

**The search for unrecorded liabilities was too narrow.** Searching only January payments over \$5,000 misses invoices that are still unpaid and smaller items. The unpaid invoices on hand include Ursa Legal's \$9,500 bill for December services, an expense of 2026 that must be accrued. The Cub Nut Co. invoice is for almonds shipped January 5, a 2027 purchase, and is correctly left out. With SB-5521, which the vendor statement turned up, unrecorded liabilities total \$17,300.

```drawing
id: FIG-FAR-00196
# What had happened by December 31?
text: A timeline around the end of 2026. The film shipped on December 29 is owed at year-end. The almonds shipped on January 5 are not. The lawyer's bill, dated January 14, is for work in December, so it is owed.
slide: far/7.8/cutoff/2
timeline pad=0 0..20
- year green 0..6 2026
- year gray 6..20 2027
- 4 w=330 December 29 ;; Film is shipped: // owed
- 10 w=330 January 5 ;; Almonds are shipped: // not owed
- 17.5 w=360 January 14 ;; A bill for December's // legal work: owed
```

<MultipleChoice id="MCQ-FAR-00955">

At year-end, Grizzly Inc. accrues goods received but not invoiced (GRNI) from a list of unmatched receiving reports. The list run on December 30, Year 2, totals \$13,700, including \$3,200 of goods whose invoice was entered in accounts payable on December 31. Uninvoiced goods costing \$2,100 were received on December 31. None of the goods has been paid for. What amount should Grizzly accrue as GRNI at December 31, Year 2?

- \$10,500
  > This removes the goods invoiced on December 31 but misses the goods received that day. A list run a day early is wrong in both directions.
- [o] \$12,600
  > The December 30 list of \$13,700, less the \$3,200 now in accounts payable, plus the \$2,100 received after the list was run.
- \$13,700
  > This accrues the list as run on December 30. By December 31, \$3,200 of it was already in accounts payable, and \$2,100 more had been received.
- \$15,800
  > This adds the December 31 receipt but keeps the goods invoiced that day, which would count \$3,200 in both GRNI and accounts payable.

A GRNI list must be run at the same cutoff as the payables balance it supplements. As of December 31, goods received and not invoiced are \$13,700 - \$3,200 + \$2,100 = \$12,600.

```drawing
id: FIG-FAR-01368
# A list that is one day old needs two changes
text: A running total: List of December 30, $13,700; invoice entered, minus $3,200; goods received December 31, plus $2,100; GRNI at December 31, $12,600.
bridge h=340 min=8000 $
- (start) List of // December 30 | 13700
- Invoice // entered | -3200
- Goods received // December 31 | +2100
- (total) GRNI at // December 31 | 12600
small The columns start at $8,000.
[phone]
table | Amount
- List of December 30 | $13,700
- Invoice entered | (3,200)
- Goods received December 31 | 2,100
- (total) GRNI at December 31 | $12,600
```

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00956">

In December, Year 2, Grizzly Inc. stopped payment on a lost \$5,500 check to a supplier and issued a replacement. The payables subledger shows the first check as void, but the general ledger recorded both checks and not the void. What is the effect of the error on year-end working capital and accounts payable, respectively?

- Understated; no effect
  > This sees the extra credit to cash but not the extra debit to payables. Each check recorded reduced both cash and accounts payable.
- Understated; understated
  > This sees that cash and payables are both understated but counts only the cash in working capital. Equal understatements of a current asset and a current liability offset.
- No effect; overstated
  > This runs the payables effect the wrong way. A void reinstates the payable the check paid; without it, the ledger shows the invoice paid twice, so payables are too low.
- [o] No effect; understated
  > Recording both checks without the void reduced cash and accounts payable by \$5,500 twice. Both are understated by \$5,500, so working capital is unchanged.

Voiding a check reverses its entry. Without the void, the ledger shows two payments for one invoice, so cash and accounts payable are each understated by \$5,500. Current assets and current liabilities are understated by the same amount, so working capital is unaffected, though the current ratio is not.

```journal
Dec 31, Year 2
Dr. Cash[a] 5,500
    Cr. Accounts payable[l] 5,500
```

```drawing
id: FIG-FAR-01369
# The ledger shows one invoice paid twice
text: Bars to compare. In the ledger: $11,000 paid: $5,500 (replacement check) and $5,500 (lost check, never reversed). In fact: $5,500 paid: $5,500 (replacement check). Cash and accounts payable are each $5,500 too low.
stack max=11000 In the ledger: $11,000 paid
- gray 5500 $5,500 ;; Replacement check
- green 5500 $5,500 ;; Lost check, never reversed
stack max=11000 In fact: $5,500 paid
- gray 5500 $5,500 ;; Replacement check
small Cash and accounts payable are each $5,500 too low.
```

</MultipleChoice>

### Corrected Reconciliations and Entries {/* #corrected-reconciliations-and-entries */}

| Grizzly's subledger | | Vendor statement | |
|---|---:|---|---:|
| Sun Bear Packaging | \$31,200 | Balance | \$57,600 |
| Add: SB-5521 | 7,800 | Less: check 8812 in transit | (12,000) |
| Add: SB-5480, moved from Sun Bear Plastics | 4,200 | Less: DM-77 not yet credited | (2,400) |
| **Corrected** | **\$43,200** | **Corrected** | **\$43,200** |

| Balance per ledger | | Balance per subledger | |
|---|---:|---|---:|
| Balance | \$475,000 | Balance | \$486,500 |
| Add: void of check 8790 | 5,500 | Less: Black Bear Farms credit memo | (2,000) |
| Add: Bruin Freight reclassified | 4,000 | | |
| Add: SB-5521 | 7,800 | Add: SB-5521 | 7,800 |
| **Corrected** | **\$492,300** | **Corrected** | **\$492,300** |

Accrued liabilities fall by the \$4,000 reclassification and rise by \$10,500 of GRNI and the \$9,500 legal accrual, from \$48,000 to \$64,000, which agrees with the completed schedule (\$38,000 + \$6,000 + \$10,500 + \$9,500). Grizzly records:

```journal
Dec 31
Dr. Cash[a] 5,500
    Cr. Accounts payable[l] 5,500
```

```journal
Dec 31
Dr. Accrued liabilities[l] 4,000
    Cr. Accounts payable[l] 4,000
```

```journal
Dec 31
Dr. Inventory[a] 7,800
    Cr. Accounts payable[l] 7,800
```

```journal
Dec 31
Dr. Inventory[a] 10,500
    Cr. Accrued liabilities[l] 10,500
```

```journal
Dec 31
Dr. Legal fees expense[x] 9,500
    Cr. Accrued liabilities[l] 9,500
```

The staff's version would have left total liabilities understated by only \$5,200 (\$551,100 against \$556,300), a small net figure built from errors of \$2,400 to \$9,500 running in both directions. As with fixed assets, the net is not the test; each item is.

<MultipleChoice id="MCQ-FAR-00957">

Bear Co.'s search for unrecorded liabilities at December 31, Year 1, turns up the following items. None was recorded in Year 1 unless its description says so.

| Item | Amount |
|---|---:|
| Goods shipped FOB destination December 29 and received January 3 | \$7,000 |
| Electricity used in December, billed January 8 | 1,800 |
| Supplies received December 30; the invoice was posted in December to another vendor's account | 4,200 |
| Inventory received December 31, with no invoice yet | 5,500 |
| Consulting services performed January 2 to 9, billed January 10 | 3,000 |

What total amount should Bear add to its liabilities at December 31, Year 1?

- [o] \$7,300
  > The December electricity (\$1,800) and the inventory received on December 31 (\$5,500) are Year 1 obligations that are missing from the books.
- \$10,300
  > This adds the January consulting. The services were performed in Year 2, so they are a Year 2 expense, even though the bill arrived while the search was under way.
- \$11,500
  > This adds the \$4,200 supplies invoice, which is already recorded, though in the wrong vendor's account. That is a subledger error, fixed by moving the invoice; recording it again would count it twice.
- \$14,300
  > This adds the goods shipped FOB destination. Title passed when they arrived on January 3, so they are a Year 2 purchase.

A liability belongs in Year 1 when Bear received the goods or services, or took title to them, by December 31, whenever the invoice arrives. That covers the electricity and the inventory received on December 31, a goods-received-not-invoiced accrual: \$1,800 + \$5,500 = \$7,300.

```journal
Dec 31, Year 1
Dr. Utilities expense[x] 1,800
Dr. Inventory[a] 5,500
    Cr. Accrued liabilities[l] 7,300
```

```drawing
id: FIG-FAR-01370
# Two tests for each item on the list
text: Questions in order. Was it received by December 31? If no: Year 2: FOB destination goods, consulting. Is it already recorded? If yes: Nothing to add: supplies. At the end: Add electricity and inventory: $7,300.
fork
- Was it received by December 31? | No > Year 2: FOB destination goods, consulting
- Is it already recorded? | Yes > Nothing to add: supplies
- (end) Add electricity and inventory: $7,300
```

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00958">

At December 31, Year 2, Grizzly Inc.'s payables subledger shows \$20,500 owed to Panda Industries, and Panda's statement shows \$34,800. A review explains the difference:

| Item | Amount |
|---|---:|
| Grizzly's check mailed December 30, not yet received by Panda | \$6,000 |
| Panda invoice for goods shipped FOB shipping point December 28 and received January 3; not recorded by Grizzly | 4,500 |
| Panda invoice for goods shipped FOB destination December 31 and received January 4; not recorded by Grizzly | 2,700 |
| Grizzly's debit memo for goods returned December 27, not yet credited by Panda | 1,100 |

What amount should Grizzly's corrected subledger show as owed to Panda at December 31, Year 2?

- \$20,500
  > This accepts the subledger as it stands. The goods shipped FOB shipping point on December 28 were Grizzly's at year-end, so it owed for them.
- [o] \$25,000
  > The subledger's \$20,500 plus the \$4,500 invoice for goods Grizzly owned at year-end. The other items are Panda's to record or belong to Year 3.
- \$26,100
  > This reverses the debit memo to agree with Panda. Grizzly returned the goods and recorded the memo correctly; Panda has not yet issued its credit.
- \$27,700
  > This also records the invoice for goods shipped FOB destination. Grizzly did not own those goods, or owe for them, until they arrived in January.

Correct only the record that is wrong. The check in the mail and the debit memo are timing differences on Panda's side, and the FOB destination invoice is a Year 3 purchase. Only the FOB shipping point invoice is a liability Grizzly has not recorded: \$20,500 + \$4,500 = \$25,000. Panda's side reaches the same figure: \$34,800 - \$6,000 - \$2,700 - \$1,100 = \$25,000.

```drawing
id: FIG-FAR-01371
# Fix both sides, and they meet at $25,000
text: A table. Before, Grizzly's subledger: $20,500; Panda's statement: $34,800. Check in the mail, Panda's statement: (6,000). Shipped FOB shipping point, Grizzly's subledger: 4,500. Shipped FOB destination, Panda's statement: (2,700). Goods returned, Panda's statement: (1,100). After, Grizzly's subledger: $25,000; Panda's statement: $25,000.
table | Grizzly's subledger | Panda's statement
- Before | $20,500 | $34,800
- Check in the mail | | (6,000)
- Shipped FOB shipping point | __4,500__ |
- Shipped FOB destination | | (2,700)
- Goods returned | | (1,100)
- (total) After | $25,000 | $25,000
[phone]
table | Grizzly | Panda
- Before | $20,500 | $34,800
- Check in the mail | | (6,000)
- FOB shipping point | __4,500__ |
- FOB destination | | (2,700)
- Goods returned | | (1,100)
- (total) After | $25,000 | $25,000
```

</MultipleChoice>

### Payroll Liabilities {/* #payroll-liabilities */}

<Picture name="pay-stubs" />

Grizzly's accrued liabilities schedule lists accrued wages, but payroll leaves other liability accounts behind: income taxes and FICA withheld, the employer's own payroll taxes, and amounts withheld for benefits such as health insurance, all covered in [Payroll Taxes and Deductions](../liabilities/current-liabilities.md#payroll-taxes-and-deductions). None has a vendor subledger, so each is reconciled to the payroll records. A withholding account should equal the amounts withheld, plus the employer's matching taxes where they share the account, for pay periods not yet remitted, usually the last payroll or two of the year. A balance that grows month after month means remittances are being posted somewhere else, often to expense. The remittance settled the liability, so the fix is a reclassification from that expense to the liability. A debit balance is the opposite problem: more has been charged to the account than was credited to it, as when a pay period's withholdings were never recorded or another payment was posted there by mistake.

Accrued vacation pay is reconciled to a schedule of the vacation employees have earned but not used, priced at their pay rates, as in [Compensated Absences](../liabilities/current-liabilities.md#compensated-absences-vacation-and-sick-pay). Raises reprice the whole balance, so the year's expense is not simply the days earned at last year's rates. Like the allowance for credit losses, the liability is measured from its schedule, and the expense is what it takes to bring the account to that balance: the ending liability, plus vacation paid during the year, less the beginning liability.

Sloth Security withholds \$2,000 a month from employees for their share of health insurance premiums and pays the insurer \$6,000 a month, debiting employee benefits expense for the full \$6,000. After twelve months the withholding account shows a \$24,000 credit balance, though every premium has been paid. The employees' share is already in wages expense, so benefits expense is overstated by \$24,000:

```journal
Dec 31
Dr. Health insurance premiums withheld[l] 24,000
    Cr. Employee benefits expense[x] 24,000
```

<MultipleChoice id="MCQ-FAR-00959">

Each month, Panda Industries withholds \$3,000 from employees' pay for health insurance premiums, crediting a liability account. It pays the insurer \$10,000, including its own \$7,000 share, and debits employee benefits expense for the full amount. The liability account had a zero balance at January 1, Year 2, and the December premium was paid on December 28. What amount should Panda report as employee benefits expense for health insurance for Year 2?

- \$36,000
  > This is the employees' share, which Panda withheld from their pay. It is part of the wages expense already recorded, not a cost of Panda's own.
- [o] \$84,000
  > Panda's own share, \$7,000 a month. The employees' \$3,000 a month is part of their gross wages, already in wages expense.
- \$120,000
  > This is the expense as recorded. Each payment also remitted the \$3,000 withheld that month, so \$36,000 of the payments settled the liability rather than adding expense.
- \$156,000
  > This also charges the \$36,000 balance in the withholding account to expense, as if those premiums were still owed. The insurer has been paid in full, so the balance is an error, not an unpaid cost.

A withholding account should hold only amounts withheld and not yet remitted. Panda remitted every premium, so the correct balance is \$0, yet the account shows \$36,000 (\$3,000 × 12) because the remittances were charged to expense. Reclassifying the \$36,000 clears the account and leaves the expense at Panda's own share, \$7,000 × 12 = \$84,000.

```journal
Dec 31, Year 2
Dr. Health insurance premiums withheld[l] 36,000
    Cr. Employee benefits expense[x] 36,000
```

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00960">

Kodiak Partners' vacation liability was \$40,000 at January 1, Year 2. During Year 2, Kodiak paid employees \$85,000 for vacation taken, debiting the vacation liability. At December 31, Year 2, its schedule of vacation days earned but not used, priced at employees' current pay rates after a 4% raise in July, totals \$52,000. What amount should Kodiak report as vacation expense for Year 2?

- \$12,000
  > This is only the change in the liability. The \$85,000 paid for vacation taken reduced the liability, so the expense also had to replace it.
- \$85,000
  > This is the vacation paid, as on a cash basis. Under accrual accounting the expense is what employees earned, which also raised the liability by \$12,000.
- [o] \$97,000
  > The liability rose by \$12,000 even though \$85,000 was paid out of it, so the expense was \$52,000 + \$85,000 - \$40,000.
- \$137,000
  > This leaves out the beginning balance. The \$40,000 owed at January 1 was expensed in Year 1, when the employees earned it.

Roll the liability forward with the schedule setting the ending balance: \$40,000 + expense - \$85,000 = \$52,000, so the expense is \$97,000. The 4% raise is already reflected in the schedule's \$52,000.

```drawing
id: FIG-FAR-01372
# The expense is the line missing from the liability
text: A T account of Vacation liability: debit side, Vacation taken, $85,000; credit side, Jan. 1, $40,000; credit side, Expense, $97,000; credit side, Dec. 31, $52,000.
tacct Vacation liability
- left Vacation taken | 85,000
- right Jan. 1 | 40,000
- right Expense | __97,000__
- right (total) Dec. 31 | 52,000
```

</MultipleChoice>

### Truing Up Accruals {/* #truing-up-accruals */}

<Picture name="calendar" />

An accrual is an estimate, and the invoice that settles it rarely matches to the dollar. What to do with the difference depends on when the information arrives. An invoice received after year-end but before the financial statements are issued (or available to be issued) shows the amount of a liability that existed at the balance sheet date. It is a recognized subsequent event under U.S. GAAP, covered in [Type I: Recognized Subsequent Events](../special-topics-and-transactions/subsequent-events.md#type-i-recognized-subsequent-events), so the year-end accrual is adjusted to it.

An invoice that arrives after the statements have been issued is a different matter. If the accrual was a reasonable estimate from the information available when the statements were prepared, the difference is a change in accounting estimate: it goes into the period in which the invoice arrives, with no restatement. Only an accrual that ignored information available at the time, or contained a mistake in arithmetic, is an error to be corrected by restatement.

<Picture name="power-plant" />

Grizzly accrued \$18,000 for December electricity, estimated from November's bill. The invoice arrives on January 12 for \$19,200, and Grizzly issues its statements on February 20, so it raises the year-end accrual to \$19,200, and the extra \$1,200 is an expense of the year just ended. Had the invoice arrived in March, after the statements were issued, the \$1,200 would be an expense of the new year.

```drawing
id: FIG-FAR-00197
# Which year gets the $1,200?
text: A timeline. Grizzly issues its statements on February 20. An invoice that comes before then, on January 12, adjusts the old year's accrual. An invoice that comes after, in March, is an expense of the new year.
slide: far/7.8/trueup/2
timeline pad=0 0..12
- 1 w=300 December 31 ;; $18,000 accrued
- 6.5 ^ w=420 February 20 ;; The statements are issued
- 3.6 w=360 January 12 ;; The invoice: $19,200
- 10 w=360 March ;; If it came here
- span green 1..6.5 The old year's expense
- span gray 6.5..12 The new year's expense
```

<MultipleChoice id="MCQ-FAR-00961">

Bear Co. accrued \$25,000 at December 31, Year 2, for legal services its attorneys performed in December, based on the attorneys' estimate. On February 10, Year 3, Bear received the invoice: \$35,000, of which \$31,000 is for December services and \$4,000 for services in January, Year 3. Bear issued its Year 2 financial statements on March 5, Year 3. What amount should Bear report as accrued legal fees at December 31, Year 2?

- \$0
  > This waits for the invoice. Bear received the services in December, so it owed for them at December 31, whenever the bill arrived.
- \$25,000
  > This keeps the estimate. The invoice arrived before the statements were issued and shows the amount owed at year-end, so the accrual is adjusted to it.
- [o] \$31,000
  > The invoice is evidence of the liability that existed at December 31 for December services, and it arrived before the statements were issued.
- \$35,000
  > This accrues the whole invoice. The \$4,000 for January services is an expense and a liability of Year 3.

An invoice received after year-end but before the statements are issued is better evidence of a year-end liability, a recognized subsequent event. Bear raises the accrual from \$25,000 to \$31,000, the amount for December services, and records the extra \$6,000 as Year 2 legal fees. The January services belong to Year 3.

```journal
Dec 31, Year 2
Dr. Legal fees expense[x] 6,000
    Cr. Accrued liabilities[l] 6,000
```

```drawing
id: FIG-FAR-01373
# Only December's work belongs to Year 2
text: Bars to compare. The invoice of February 10: $35,000: $31,000 (december: a Year 2 liability) and $4,000 (january: Year 3). Accrued at first: $25,000 and $6,000 (to add).
stack max=35000 The invoice of February 10: $35,000
- green 31000 $31,000 ;; December: a Year 2 liability
- gray 4000 $4,000 ;; January: Year 3
stack max=35000 Accrued at first
- gray 25000 $25,000
- (hatch) 6000 $6,000 ;; To add
```

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00962">

At December 31, Year 2, Panda Industries accrued \$40,000 for December freight, using a method that had been reliable for years. It issued its Year 2 financial statements on February 20, Year 3. In April, the carrier's invoice arrived for \$43,500, including fuel surcharges not announced until then. How should Panda account for the \$3,500 difference?

- Restate Year 2 to increase freight expense
  > Restatement corrects errors. Panda's estimate used the information available when the statements were prepared, so the difference is a change in estimate, not an error.
- Adjust Year 3 opening retained earnings
  > An adjustment to opening retained earnings is how an error in prior-year statements is corrected. A change in estimate never goes to retained earnings directly; it goes through income.
- Record it in Year 2 as a recognized subsequent event
  > Subsequent events are evaluated only through the date the statements are issued. The invoice arrived after February 20, when the Year 2 statements were already final.
- [o] Include it in freight expense for Year 3
  > The accrual was a reasonable estimate, and the new information arrived after the statements were issued, so the difference is a change in estimate, recognized in the period it becomes known.

Before issuance, a later invoice adjusts the year-end accrual. After issuance, a reasonable estimate that turns out to differ is a change in accounting estimate, accounted for prospectively: Panda charges the \$3,500 to freight expense in Year 3, with no restatement.

```drawing
id: FIG-FAR-01374
# The invoice came after the statements went out
text: A timeline. December 31: Accrues $40,000. February 20: Statements are issued. April: Invoice: $43,500. A period: Would change Year 2. A period: Changes Year 3.
timeline 0..5
- 0 w=380 December 31 ;; Accrues $40,000
- 2 w=380 February 20 ;; Statements are issued
- 4 w=380 April ;; Invoice: $43,500
- span gray 0..2 Would change Year 2
- span green 2..5 Changes Year 3
```

</MultipleChoice>

---

## Review Checklist {/* #review-checklist */}

- **Same date, right balances.** Each balance agrees to its report (trial balance, register, count, vendor statement), all as of the same date and cutoff, and the rollforward's beginning balance agrees to last period's closing balance.
- **Every line from a source.** Each rollforward line traces to a journal or document; journal totals are split into the parts that affect the account; nothing is a balancing figure.
- **Every item traced and classified.** Each reconciling item is supported and labeled as a ledger error, a subledger or outside-record error, a timing difference, a cutoff error, or unexplained.
- **Gross, not net.** Cost and accumulated depreciation, and each vendor, are reconciled separately; a net agreement is not a conclusion.
- **Outside the books.** Shipping and receiving records around year-end, count adjustments for ownership, vendor statements, and the search for unrecorded liabilities cover what both records may have missed.
- **Entries only where the ledger is wrong.** Subledger and outside-record errors are fixed where they occurred; timing differences get no entry.
- **Downstream effects.** Depreciation is recomputed after register corrections, and the inventory count is updated for purchases found in payables.
- **Follow-through.** Timing items, such as payments in transit and debit memos the vendor has not yet credited, clear next period; control findings are reported.

<MultipleChoice id="MCQ-FAR-00963">

After counting its warehouse on December 31, Year 2, Grizzly Inc. finds an unrecorded \$7,800 invoice for film shipped FOB shipping point on December 29 and received on January 4, Year 3. It debits its perpetual inventory and credits accounts payable at December 31. Which of the following other steps does the correction require?

- Accrue the film as goods received but not invoiced
  > The invoice is now in accounts payable. Accruing the film as well would count the same \$7,800 liability twice, and the film was not received by year-end.
- Record the invoice again when the film arrives in January
  > The purchase is recorded once, when Grizzly took title on December 29. Recording it again on arrival would count it twice.
- Disclose the purchase in the notes as a subsequent event
  > The purchase is a Year 2 transaction, recognized in the Year 2 financial statements. It is not an event after the balance sheet date.
- [o] Add the film to the year-end count as goods in transit
  > The film was Grizzly's at year-end but was not in the warehouse to be counted. Unless it is added, comparing the count with the corrected records would show \$7,800 of false shrinkage.

A correction found in one reconciliation can change another. Under FOB shipping point terms, Grizzly owned the film from December 29, so the liability and the inventory both belong in Year 2. The inventory records now include the film, so the count must include it too, as goods in transit, before the two are compared.

```drawing
id: FIG-FAR-01375
# Grizzly owned the film before it could count it
text: A timeline. December 29: Shipped: title passes. December 31: The warehouse is counted. January 4: The film arrives. A period: In transit, and Grizzly's.
timeline 0..6
- 0 December 29 ;; Shipped: title passes
- 2 December 31 ;; The warehouse is counted
- 6 January 4 ;; The film arrives
- span green 0..6 In transit, and Grizzly's
```

</MultipleChoice>

## Common Traps {/* #common-traps */}

The most common trap is the plug, in either form: a residual booked to miscellaneous expense, or a rollforward line solved for instead of sourced. Both make the schedule agree and destroy its value as evidence. Close behind is accepting a small net difference: in Exercises 4 and 5, net differences of \$8,000 and \$5,200 were built from errors of up to \$40,000, and the forklift had no net effect at all.

<Picture name="mailbox" />

The second trap is fixing the wrong record. The record that matches the source document is right, whichever it is. Reversing a valid void or a debit memo the vendor has not yet processed makes the records agree by making both wrong. The mirror-image error is booking entries for timing items such as payments in the mail.

The third trap is forgetting that a reconciliation cannot find what is in neither record. Goods received with no invoice and services billed weeks later turn up only in receiving reports and post-year-end invoices. On the exam, a fact pattern that mentions shipping terms, receiving dates, or January invoices is pointing at cutoff.

<RealExample logos="ppg" title="Taxes and legal costs left for the next quarter">

Sometimes such costs are left out on purpose. When PPG, the paint company, closed its books for the first quarter of 2018, the SEC found, a senior accounting officer told subordinates to leave about \$312,000 of legal and property tax accruals for the next quarter. The costs were in neither record, so no comparison of the two would have shown them. Somebody reported it inside the company, and PPG corrected the quarter before it filed and later restated 2016 and 2017. It settled without admitting or denying the findings ([SEC order](https://www.sec.gov/files/litigation/admin/2019/33-10701.pdf)).

</RealExample>

<Picture name="drawer-check" />

Cutoff applies to payments, too. A check recorded as written on December 31 but held in the office until January has paid nothing: the company still has the cash and still owes the vendor. Holding checks this way flatters the current ratio of a company whose ratio is above 1, because it shrinks current assets and current liabilities by the same amount. At year-end, the held checks are added back to both cash and accounts payable.

<MultipleChoice id="MCQ-FAR-00964">

Grizzly Inc.'s draft December 31, Year 2, balance sheet reports current assets of \$360,000 and current liabilities of \$240,000. A review finds that checks totaling \$60,000, payable to suppliers on account, were recorded on December 31 but held in the office and not mailed until January 8, Year 3. What is Grizzly's current ratio at December 31, Year 2, after correcting the error?

- [o] 1.40
  > Adding the \$60,000 back to cash and to accounts payable gives \$420,000 of current assets and \$300,000 of current liabilities.
- 1.50
  > This is the ratio as drafted. The checks had not been mailed, so Grizzly had not paid its suppliers at year-end.
- 1.67
  > This subtracts the \$60,000 from both totals again, as if the payment were recorded a second time. The correction reverses the payment, adding the amount back to both.
- 1.75
  > This adds the \$60,000 back to cash but not to accounts payable. Until the checks are mailed, Grizzly still owes its suppliers.

A check is a payment only when it leaves the company's control. Reversing the entry for the held checks adds \$60,000 to both current assets and current liabilities: \$420,000 ÷ \$300,000 = 1.40. Recording the checks early raised the ratio from 1.40 to 1.50, because equal reductions to both sides raise a ratio that is above 1.

```drawing
id: FIG-FAR-01376
# The held checks go back on both sides
text: Columns. Draft: 1.50: $360,000 (Current assets), $240,000 (Current liabilities). Corrected: 1.40: $420,000 (Current assets), $300,000 (Current liabilities). Each side grows by the same $60,000, so the ratio falls.
columns h=360 $
- (legend) green Current assets
- (legend) gray Current liabilities
- Draft: 1.50 | 360000 | 240000
- Corrected: 1.40 | 420000 | 300000
small Each side grows by the same $60,000, so the ratio falls.
[phone]
table Current | Draft | Corrected
- Assets | $360,000 | $420,000
- Liabilities | 240,000 | 300,000
- (total) Ratio | 1.50 | __1.40__
small Each side grows by the same $60,000.
```

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00965">

On December 30, Year 2, Grizzly Inc. mailed a \$12,000 check in payment of an invoice on account but recorded it on January 4, Year 3. The check cleared the bank on January 6. What is the effect of the error on December 31, Year 2, cash and accounts payable, respectively?

- Overstated; no effect
  > This sees that the payment is missing from cash but not that it also never reduced the payable. A payment on account reduces both.
- No effect; overstated
  > This takes cash as the bank's balance, which still included the \$12,000 at year-end. The balance sheet reports cash per the books, which should have recorded the check when it was mailed; at the bank, it is an outstanding check.
- [o] Overstated; overstated
  > The check left Grizzly's control on December 30, so it paid the supplier in Year 2. Recording it in January keeps \$12,000 in both cash and accounts payable at year-end.
- Understated; understated
  > This is the effect of the opposite error, a check recorded in December but held in the office until January. This check was mailed in December and recorded late.

A check is a payment when it leaves the company's control, here when it was mailed on December 30. Grizzly's books should show it in Year 2, and on the December bank reconciliation it is an outstanding check, because it cleared in January.

```journal
Dec 31, Year 2
Dr. Accounts payable[l] 12,000
    Cr. Cash[a] 12,000
```

```drawing
id: FIG-FAR-01377
# It was a payment on the day it was mailed
text: A timeline. December 30: Mailed. December 31: Year ends. January 4: Recorded. January 6: Clears the bank. A period: Cash and payables are $12,000 too high.
timeline 0..7
- 0 w=300 December 30 ;; __Mailed__
- 1 ^ w=300 December 31 ;; Year ends
- 5 w=260 January 4 ;; Recorded
- 7 w=260 January 6 ;; Clears the bank
- span green 0..5 Cash and payables are $12,000 too high
```

</MultipleChoice>

---

## Summary {/* #summary */}

| Topic | Key point |
|---|---|
| Rollforward | Beginning + increases - decreases = ending; every line from a source, none solved for |
| Subledger reconciliation | Two halves, each corrected for its own errors, ending at the same balance |
| Ledger error | Correct the general ledger |
| Subledger or outside-record error | Correct that record; no ledger entry |
| Timing difference | No entry if the cutoff is right; record in the right period if it is not |
| Unexplained difference | Investigate until explained; never plug; consider materiality and controls |
| Inventory | Adjust the count to owned goods, correct the records, then shrinkage is the residual |
| PP&E | Reconcile cost and accumulated depreciation separately; register errors can flow into depreciation |
| Payables and accruals | Agreement does not prove completeness; accrue GRNI and search unpaid invoices for unrecorded liabilities |

---

## Practice Questions {/* #practice-questions */}

1. {/* #PRB-FAR-00011 */} Sun Bear Co.'s payables subledger totals \$150,000 and its ledger control account \$151,000. A review finds: (a) a \$2,000 invoice posted to the ledger twice, once by the interface and once by a manual entry; (b) a valid \$1,000 vendor credit memo posted to the ledger by journal entry but never entered in the subledger; and (c) a \$4,000 invoice for goods shipped FOB destination and received January 3, entered in both records with a December 31 date. Which items need a ledger entry, and what is the corrected payables balance?

2. {/* #PRB-FAR-00012 */} Black Bear Supply's year-end count, as tagged, is \$100,000. It includes \$3,000 of goods held on consignment for another company. It excludes \$5,000 of goods bought FOB shipping point and in transit at year-end, \$4,000 of goods out on consignment at a retailer, and \$2,000 of goods sold FOB destination and in transit to the customer. What is the correct inventory? If the perpetual records, after correcting every recording error, show \$110,500, how much is shrinkage?

3. {/* #PRB-FAR-00013 */} Accumulated depreciation begins the year at \$400,000. Depreciation is \$60,000, and an impairment loss of \$15,000 is recorded in accumulated depreciation. An asset with a cost of \$50,000 and a book value of \$10,000 at the date of sale (after its current-year depreciation) is sold. What is the ending balance of accumulated depreciation?

4. {/* #PRB-FAR-00014 */} Polar Co.'s search for unrecorded liabilities at December 31 finds: (a) \$8,000 paid January 10 for inventory received December 28, not recorded at year-end; (b) \$6,000 paid January 12 for goods shipped FOB shipping point on January 3; (c) a \$2,500 invoice received January 15 for repairs performed in December; and (d) \$4,000 paid January 8 on an invoice recorded in payables in December. How much should Polar accrue?

:::tip[Answers]

1. **Items (a) and (c); corrected balance \$145,000.** Item (a) is a ledger error: reverse the duplicate (debit payables \$2,000). Item (b) is a subledger error: enter the credit memo in the subledger, with no ledger entry. After those two, both records show \$149,000. Item (c) is in both records, so the reconciliation cannot show it, but it is a cutoff error: the goods were not Sun Bear's until January 3, so the \$4,000 is reversed out of both records (debit payables, credit inventory). Corrected payables are \$145,000.

2. **\$108,000; shrinkage \$2,500.** \$100,000 - \$3,000 + \$5,000 + \$4,000 + \$2,000 = \$108,000. Goods sold FOB destination still belong to the seller while in transit. Shrinkage is the residual after ownership and recording corrections: \$110,500 - \$108,000 = \$2,500.

3. **\$435,000.** The asset sold carried \$40,000 of accumulated depreciation (\$50,000 cost - \$10,000 book value), so \$400,000 + \$60,000 + \$15,000 - \$40,000 = \$435,000.

4. **\$10,500.** Accrue (a), \$8,000, for goods owned and received in December, and (c), \$2,500, for December repairs. Item (b) is a January purchase, because title passed at shipment on January 3. Item (d) was already recorded.

:::

## Review Questions {/* #review-questions */}

These questions review the whole chapter. Some combine rules from more than one section.

<MultipleChoice id="MCQ-FAR-00966">

Kodiak Partners' purchases journal for Year 2 totals \$742,000: \$700,000 of merchandise, \$12,000 of office supplies, and a \$30,000 delivery van, all bought on account. Merchandise returned to vendors under debit memos totaled \$9,000. Inventory was \$95,000 at January 1, Year 2, and \$110,000 at December 31, Year 2, with no shrinkage or write-downs. What amount should Kodiak report as cost of goods sold for Year 2?

- [o] \$676,000
  > Only the merchandise is an inventory purchase: \$95,000 + \$700,000 - \$9,000 - \$110,000.
- \$685,000
  > This leaves out the returns to vendors. Goods sent back under debit memos leave inventory without being sold.
- \$688,000
  > This counts the office supplies as merchandise. Supplies are recorded as supplies or as expense, not as inventory, so they never reach cost of goods sold.
- \$718,000
  > This uses the purchases journal's total. The supplies and the van were bought on account, so they belong in the payables rollforward, but they are not inventory.

A journal total is not always a rollforward line. The purchases journal feeds the payables rollforward in full, but only its merchandise feeds the inventory rollforward: \$95,000 + \$700,000 - \$9,000 - cost of goods sold = \$110,000, so cost of goods sold is \$676,000.

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00967">

On December 31, Year 2, Kodiak Partners shipped goods costing \$6,000 to a customer FOB shipping point for \$10,000. It recorded the invoice and relieved inventory on January 4, Year 3. Its perpetual records show \$250,000 at December 31, Year 2, with no other errors. Its count that day, \$241,500, includes \$3,000 of goods held on consignment for a supplier and excludes the goods shipped. What amount should Kodiak record as inventory shrinkage for Year 2?

- \$1,500
  > This removes the \$10,000 selling price from the records. The records carry the goods at their \$6,000 cost, so the correction is \$6,000.
- \$2,500
  > This leaves the supplier's consigned goods in the count. Kodiak does not own them, so they come out before the count is compared with the records.
- [o] \$5,500
  > The corrected records are \$244,000 (\$250,000 - the \$6,000 of goods sold), and the goods Kodiak owns are \$238,500 (\$241,500 - \$3,000).
- \$11,500
  > This treats the goods shipped on December 31 as missing. They were sold, and control passed at shipment; the records still carry them only because the invoice was recorded late.

Correct the records and the count before calling anything shrinkage. The December 31 sale belongs in Year 2, so the records lose the goods' \$6,000 cost when the sale is recorded. The supplier's goods come out of the count. The residual, \$244,000 - \$238,500 = \$5,500, is shrinkage.

```journal
Dec 31, Year 2
Dr. Accounts receivable[a] 10,000
Dr. Cost of goods sold[x] 6,000
    Cr. Sales revenue[r] 10,000
    Cr. Inventory[a] 6,000
```

```journal
Dec 31, Year 2
Dr. Cost of goods sold[x] 5,500
    Cr. Inventory[a] 5,500
```

```drawing
id: FIG-FAR-01378
# The goods sold that day were never missing
text: A running total: Records, $250,000; sold on December 31, minus $6,000; corrected records, $244,000; shrinkage, minus $5,500; owned goods counted, $238,500. The count leaves out the supplier's $3,000.
bridge h=360 min=230000 $
- (start) Records | 250000
- Sold on // December 31 | -6000
- (total) Corrected // records | 244000
- Shrinkage | -5500
- (total) Owned goods // counted | 238500
small The columns start at $230,000. The count leaves out the supplier's $3,000.
[phone]
table | Amount
- Records | $250,000
- Sold on December 31 | (6,000)
- (total) Corrected records | $244,000
- Shrinkage | (5,500)
- (total) Owned goods counted | $238,500
small The count leaves out the supplier's $3,000.
```

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00968">

At December 31, Year 2, Kodiak Partners' records show inventory of \$200,000 and its physical count totals \$190,000. The staff proposed charging the \$10,000 difference to cost of goods sold. The count omits \$6,000 of Kodiak's goods on consignment at a retailer and includes \$2,000 of goods received on December 30 that were never recorded. All other records are correct. By what amount would the staff's entry overstate Year 2 cost of goods sold?

- [o] \$4,000
  > Shrinkage is only \$6,000, the corrected records of \$202,000 less the \$196,000 of goods Kodiak owns, but the staff charged \$10,000.
- \$6,000
  > This adds the consigned goods to the count but leaves the goods received on December 30 out of the records. Corrected, the records are \$202,000, so shrinkage is \$6,000, not \$4,000.
- \$8,000
  > This subtracts the unrecorded receipt from the records. Goods Kodiak received and owns but never recorded are added to the records, which raises them to \$202,000.
- \$10,000
  > This treats the staff's whole write-down as unsupported. After the corrections, \$6,000 of goods are still missing, and that shrinkage belongs in cost of goods sold.

Adjust the count to the goods Kodiak owns (\$190,000 + \$6,000 = \$196,000) and correct the records (\$200,000 + \$2,000 = \$202,000); only the \$6,000 left is shrinkage. The staff's \$10,000 write-down overstated cost of goods sold by \$4,000, understated inventory by \$6,000 (\$190,000 against \$196,000), and left out the \$2,000 liability for the goods received.

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00969">

In Year 2, Polar Co. paid \$40,000 for routine truck maintenance, recorded it as an addition to equipment, and depreciated it by \$4,000. Polar uses the indirect method. What is the effect of the error on Year 2 net cash provided by operating activities and net cash used in investing activities, respectively?

- No effect; no effect
  > Total cash is right, but the payment is reported in the wrong section of the statement.
- No effect; overstated
  > This sees the investing outflow but treats operating cash flows as unaffected. A maintenance payment is an operating outflow, so leaving it out overstates operating cash flows by \$40,000.
- Understated; overstated
  > This runs the operating effect the wrong way. Moving the payment out of operating activities makes operating cash flows higher, not lower.
- [o] Overstated; overstated
  > The \$40,000 belongs in operating activities as a payment for maintenance. Reported as a purchase of equipment, it overstates both net cash from operations and net cash used in investing.

Capitalizing a repair moves its cash payment from operating to investing activities. Under the indirect method, net income is overstated by \$36,000 (\$40,000 less the \$4,000 of depreciation), and adding back the \$4,000 of depreciation brings the overstatement of operating cash flows to the full \$40,000. Investing outflows are overstated by the same amount, and total cash is unaffected.

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00970">

Grizzly Inc. reports property, plant, and equipment, including construction in progress, net of accumulated depreciation. Its Year 2 records show:

| Item | Amount |
|---|---:|
| Net property, plant, and equipment, January 1 | \$500,000 |
| Equipment bought for cash | 90,000 |
| Construction costs paid and added to construction in progress | 60,000 |
| Completed project transferred from construction in progress to buildings | 75,000 |
| Depreciation expense | 48,000 |

Grizzly also sold a machine with a cost of \$40,000 and accumulated depreciation of \$28,000 for \$15,000 in cash. What amount should Grizzly report as net property, plant, and equipment at December 31, Year 2?

- \$587,000
  > This removes the \$15,000 of proceeds. The rollforward removes the machine's book value, \$12,000; the proceeds go to cash, and the \$3,000 gain to income.
- [o] \$590,000
  > \$500,000 + \$90,000 + \$60,000 - \$48,000 - the \$12,000 book value of the machine sold (\$40,000 - \$28,000).
- \$602,000
  > This leaves out the machine sold. A disposal removes the asset's cost and its accumulated depreciation, a net \$12,000.
- \$665,000
  > This adds the completed project as if it were a new purchase. Construction in progress is already part of property, plant, and equipment, so moving the \$75,000 to buildings changes the class, not the total.

With construction in progress included, the total grows by what was spent, not by what was transferred: \$500,000 + \$90,000 + \$60,000 - \$48,000 - \$12,000 = \$590,000. The transfer moves \$75,000 between classes, and the sale removes the machine's \$12,000 book value. Grizzly reports a \$3,000 gain and a \$15,000 investing inflow.

```drawing
id: FIG-FAR-01379
# Only what was spent makes the total grow
text: A running total: January 1, $500,000; equipment, plus $90,000; construction, plus $60,000; depreciation, minus $48,000; machine sold, minus $12,000; December 31, $590,000. The $75,000 transfer changes nothing in total.
bridge h=360 min=400000 $
- (start) January 1 | 500000
- Equipment | +90000
- Construction | +60000
- Depreciation | -48000
- Machine sold | -12000
- (total) December 31 | 590000
small The columns start at $400,000. The $75,000 transfer changes nothing in total.
[phone]
table | Amount
- January 1 | $500,000
- Equipment | 90,000
- Construction | 60,000
- Depreciation | (48,000)
- Machine sold | (12,000)
- (total) December 31 | $590,000
small The $75,000 transfer changes nothing in total.
```

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00971">

Polar Co.'s Year 2 equipment rollforward shows additions of \$300,000, including an \$80,000 machine acquired by signing a note payable to the seller, due in Year 4. Polar paid cash for the other additions when it bought them. During Year 2, Polar sold equipment with a cost of \$60,000 and accumulated depreciation of \$45,000, at a \$5,000 gain. Polar had no other investing activities. What amount should Polar report as net cash used in investing activities for Year 2?

- [o] \$200,000
  > Cash paid for equipment is \$220,000 (\$300,000 - \$80,000), and the sale brought in \$20,000 (the \$15,000 book value plus the \$5,000 gain).
- \$205,000
  > This uses the \$15,000 book value as the proceeds. The equipment sold at a \$5,000 gain, so Polar received \$20,000.
- \$220,000
  > This leaves out the proceeds from the sale. Cash received from selling equipment is an investing inflow, reported separately from purchases.
- \$280,000
  > This treats the note-financed machine as a cash purchase. It is a noncash investing and financing activity, disclosed rather than reported in the statement.

Investing activities report the cash actually paid and received. Purchases: \$300,000 - \$80,000 = \$220,000 paid. Proceeds: the \$15,000 book value (\$60,000 - \$45,000) plus the \$5,000 gain, or \$20,000. Net cash used is \$200,000, with purchases and proceeds shown on separate lines, and the \$80,000 machine is disclosed as a noncash activity.

```drawing
id: FIG-FAR-01380
# From additions to the cash that really left
text: A running total: Additions, $300,000; bought with a note, minus $80,000; cash paid, $220,000; cash from the sale, minus $20,000; net cash used, $200,000.
bridge h=360 $
- (start) Additions | 300000
- Bought with // a note | -80000
- (total) Cash paid | 220000
- Cash from // the sale | -20000
- (total) Net cash used | 200000
[phone]
table | Amount
- Additions | $300,000
- Bought with a note | (80,000)
- (total) Cash paid | $220,000
- Cash from the sale | (20,000)
- (total) Net cash used | $200,000
```

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00972">

On December 28, Year 2, Grizzly Inc. received and took title to a \$48,000 machine. It recorded the machine when the invoice arrived on January 6, Year 3, and placed it in service on January 15, Year 3. Grizzly depreciates machinery straight-line over 10 years with no salvage value, from the month placed in service. What amounts should Grizzly add to equipment at December 31, Year 2, and to Year 2 depreciation expense, respectively?

- \$0; \$0
  > This waits for the invoice. Grizzly took title on December 28, so it owned the machine, and owed for it, at year-end.
- [o] \$48,000; \$0
  > Grizzly owned the machine at December 31, so it is an asset and a liability then, but it was not placed in service until January, so Year 2 has no depreciation on it.
- \$48,000; \$400
  > This depreciates the machine for December, the month it arrived. Depreciation begins when an asset is placed in service, January, Year 3.
- \$48,000; \$2,400
  > This takes a half year of depreciation, as a half-year convention would. Grizzly depreciates from the month an asset is placed in service, which was in Year 3.

The search for unrecorded liabilities finds the machine: Grizzly received it and took title in December, so the asset and the liability belong in Year 2, whenever the invoice arrives. Depreciation is a separate question, answered by the in-service date, so Year 2 has none.

```journal
Dec 31, Year 2
Dr. Equipment[a] 48,000
    Cr. Accrued liabilities[l] 48,000
```

```drawing
id: FIG-FAR-01381
# Owning it and using it are two different dates
text: A timeline. December 28: Grizzly has title. December 31: Year ends. January 6: Invoice arrives. January 15: In service. A period: Equipment, not yet depreciated. A period: Depreciated.
timeline 0..26
- 0 w=330 December 28 ;; Grizzly has title
- 3 ^ w=300 December 31 ;; Year ends
- 9 w=300 January 6 ;; Invoice arrives
- 18 w=300 January 15 ;; In service
- span gray 0..18 Equipment, not yet depreciated
- span green 18..26 Depreciated
```

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00973">

On December 30, Year 2, Grizzly Inc. mailed and recorded an \$8,000 check to its vendor Panda Industries, which received it on January 3, Year 3. The check cleared Grizzly's bank on January 6. How should it appear in Grizzly's December 31, Year 2, bank reconciliation and in its reconciliation of Panda's December 31 statement, respectively?

- [o] Outstanding check; payment in transit
  > The bank had not paid the check at December 31, so it is outstanding, and Panda had not received it, so it is a payment in transit on the vendor's side. Neither needs an entry.
- Outstanding check; no reconciling item
  > Panda had not received the check by December 31, so its statement still shows the \$8,000 as owed. The difference is listed as a payment in transit.
- No reconciling item; payment in transit
  > The check cleared the bank on January 6, so the bank's December 31 balance still includes the \$8,000. It is an outstanding check.
- Book error; payment in transit
  > This treats recording the check in December as a mistake. A check is a payment when it leaves Grizzly's control, here on December 30, so the books are right.

The same payment can be a timing difference in two reconciliations at once. Grizzly's books are right: the check paid the invoice when it was mailed. The bank and the vendor have not caught up, so it is an outstanding check in the bank reconciliation and a payment in transit in the vendor statement reconciliation, and both clear in January without an entry.

```drawing
id: FIG-FAR-01382
# One check, and two records that are behind
text: A timeline. December 30: Mailed and recorded. December 31: Year ends. January 3: Panda receives it. January 6: The bank pays it. A period: Panda: payment in transit. A period: Bank: outstanding check.
timeline 0..8
- 0 w=300 December 30 ;; Mailed and recorded
- 1 ^ w=300 December 31 ;; Year ends
- 4 w=300 January 3 ;; Panda receives it
- 7 w=300 January 6 ;; The bank pays it
- span green row=2 0..4 Panda: payment in transit
- span gray 0..7 Bank: outstanding check
```

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00974">

While reconciling Sun Bear Packaging's December 31, Year 2, statement to its payables subledger, Grizzly Inc. finds a \$4,800 Sun Bear invoice, dated December 20, that is not in Sun Bear's account. Grizzly received the goods on December 21. What should Grizzly do before it records the invoice?

- Record the invoice, since the vendor's statement lists it
  > The invoice may already be recorded, in another vendor's account or as goods received not invoiced. Recording it again would count the liability twice and invite a duplicate payment.
- Ask Sun Bear to remove the invoice from its statement
  > Grizzly received the goods on December 21, so it owes for them. The vendor's statement is not wrong to list the invoice.
- Treat the invoice as a timing difference on Sun Bear's side
  > A vendor-side timing difference is something the vendor has not yet recorded, such as a payment in the mail. Here the vendor has recorded the invoice, and the question is whether Grizzly has.
- [o] Search the subledger and the GRNI list for the invoice
  > An invoice missing from one vendor's account may have been posted to another vendor's account or accrued as goods received not invoiced. Only if it is in neither is it an unrecorded liability.

Before calling an invoice unrecorded, search every place it could be. If it was posted to the wrong vendor, it is moved within the subledger with no ledger entry; if it was accrued as goods received not invoiced, the accrual is replaced by the payable; only if it is nowhere is a new liability recorded.

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00975">

Panda Industries' December 31, Year 2, bank statement shows a \$14,200 electronic payment to the Internal Revenue Service that day for payroll taxes: \$9,000 of income tax and employee FICA withheld from the December 15 payroll, and \$5,200 of employer FICA on it. Panda recorded both the withholdings and its own taxes as liabilities when it ran that payroll, but it has not recorded the payment. How should Panda treat the payment?

- Add it back to the balance per bank as a bank error
  > The payment is Panda's own, made from its account. It is a book-side item that Panda has not yet recorded, not a mistake by the bank.
- Deduct it from the balance per books; debit payroll tax expense \$14,200
  > This charges the whole payment to expense. The withholdings are part of the wages already expensed, and the employer's taxes were expensed when the payroll was recorded.
- Deduct it from the balance per books; debit payroll tax expense \$5,200 and the liabilities \$9,000
  > This charges the employer's FICA to expense a second time. Panda accrued it as an expense and a liability when it ran the payroll, so the payment only settles the liability.
- [o] Deduct it from the balance per books; debit the payroll tax liabilities \$14,200
  > The payment settles liabilities Panda already recorded, so cash and the liabilities each fall by \$14,200, with no new expense.

A payment the bank has processed but the books have not recorded is a book-side item. Because the withholdings and the employer's taxes were recorded as liabilities when the payroll was run, the payment settles them. Charging any of it to expense would count it twice and leave a balance in the liability accounts that the payroll records cannot support.

```journal
Dec 31, Year 2
Dr. Payroll taxes payable[l] 14,200
    Cr. Cash[a] 14,200
```

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00976">

Grizzly Inc.'s draft December 31, Year 2, balance sheet reports current assets of \$500,000 and current liabilities of \$250,000. Its search for unrecorded liabilities finds two items, neither recorded in Year 2: \$50,000 of inventory received on December 30, which is missing from both the perpetual records and the ledger, and \$25,000 of legal fees for services performed in December, billed in January, Year 3. What is Grizzly's current ratio at December 31, Year 2, after the corrections?

- 1.54
  > This adds both liabilities but not the inventory. Goods Grizzly received and owns are an asset as well as a liability.
- [o] 1.69
  > Current assets rise by the \$50,000 of inventory to \$550,000, and current liabilities by \$75,000 to \$325,000.
- 1.83
  > This records the inventory and its liability but not the legal fees. Services received in December are a Year 2 expense and liability, whenever the bill arrives.
- 2.00
  > This is the ratio as drafted, before the unrecorded liabilities are added.

Each unrecorded liability has its own other side. The inventory adds \$50,000 to both current assets and current liabilities, and the legal fees add \$25,000 to current liabilities and to expense. Corrected, the ratio is \$550,000 ÷ \$325,000 = 1.69, down from 2.00: equal additions to both sides lower a ratio above 1, and the fees add only to liabilities.

```drawing
id: FIG-FAR-01383
# The inventory touches both sides, and the fees only one
text: A table. Draft: 2.00, Current assets: $500,000; Current liabilities: $250,000. Inventory received, Current assets: 50,000; Current liabilities: 50,000. Legal fees, Current liabilities: 25,000. Corrected: 1.69, Current assets: $550,000; Current liabilities: $325,000.
table | Current assets | Current liabilities
- Draft: 2.00 | $500,000 | $250,000
- Inventory received | 50,000 | 50,000
- Legal fees | | __25,000__
- (total) Corrected: 1.69 | $550,000 | $325,000
[phone]
table Current | Assets | Liabilities
- Draft: 2.00 | $500,000 | $250,000
- Inventory | 50,000 | 50,000
- Legal fees | | __25,000__
- (total) Corrected: 1.69 | $550,000 | $325,000
```

</MultipleChoice>
