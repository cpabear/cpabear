---
uid: aud-auditing-inventory-and-cost-of-sales
description: "Auditing inventory: observing the count, goods held by others, valuation, cutoff, and cost of sales. Free AUD chapter with practice questions."
---

# Auditing Inventory and Cost of Sales

Inventory is often one of the largest assets on the balance sheet, and it is hard to audit from the records alone. Quantities can be inflated, goods can be counted that belong to someone else, and items that will never sell can sit on the books at full cost. Because ending inventory flows straight into cost of sales, an error in one is an error in the other. This chapter follows the inventory audit in the order the auditor performs it: observing the physical count, dealing with inventory held by others, testing valuation, testing cutoff, and using analytical procedures on cost of sales.

---

## Observing the Physical Count {/* #observing-the-physical-count */}

When inventory is material, AU-C 501 (and PCAOB AS 2510 for issuers) requires the auditor to obtain evidence about its **existence and condition** by **attending the physical count**, unless that is impracticable, and by performing procedures on the final inventory records to confirm that they reflect the count results.

The requirement goes back to a scandal. In 1938, it came out that about \$20 million of the inventory and receivables of McKesson & Robbins, a seller of drugs and chemicals, did not exist. Its auditor had not gone to look at the goods or written to the customers, which nobody required then. After that case, as a [PCAOB speech on the history of auditing](https://pcaobus.org/news-events/speeches/speech-detail/independent-oversight-of-the-auditing-profession-lessons-from-u-s-history_32) tells it, the profession made auditors do both.

Management takes the count; the auditor observes it. The auditor's job is to evaluate whether management's counting procedures are adequate and are being followed, and to make enough test counts to corroborate the results.

The work falls into three stages:

1. **Before the count**, the auditor reviews management's written count instructions to confirm they provide for an orderly, complete count: prenumbered tags or count sheets, two-person teams, a plan for identifying damaged and obsolete goods, and a halt to shipping and receiving during the count.
2. **During the count**, the auditor tours the facility, observes whether count teams follow the instructions, and makes **test counts**. The auditor records the last receiving report and last shipping document used before the count, for later cutoff testing, and notes goods that look damaged, obsolete, or slow-moving. Goods held for others (such as goods held on consignment for a supplier) should be segregated and excluded.
3. **After the count**, the auditor traces the test counts to the final inventory listing, accounts for all prenumbered tags (used, unused, and voided), and tests the listing's accuracy by recalculating quantity times price and footing the totals. If the entity keeps perpetual records, the auditor also compares the count results with them and investigates significant differences and the adjustments made to correct them.

If a test count does not agree with the count team's figure, the auditor has the item recounted and the tag corrected. Frequent disagreements suggest that the count itself is unreliable, and the auditor may ask management to recount the affected area before concluding that the final records reflect the count.

The auditor also keeps control of the test counts, because they are the auditor's own evidence. MiniScribe, which made disk drives, came up millions of dollars short at its count in January 1987. A federal appeals court [found in 1996](https://law.resource.org/pub/us/case/reporter/F3/102/102.F3d.1043.94-1592.95-1022.html) that people at the company "broke into the auditors' work trunks at Miniscribe after business hours and altered the test count." In December 1987, the court said, the company was short again, so it bought 26,000 bricks, wrapped them on pallets that weighed about as much as pallets of disk drives, and booked them as about \$4 million of inventory on its way to customers. Goods that are not on the floor need evidence of their own.

:::tip[Dual-Direction Testing]

Test counts run in two directions. **From the floor to the count records** tests **completeness**: is every item on the shelves recorded? **From the count records to the floor** tests **existence**: does every recorded item actually exist?

:::

Each direction can find what the other one misses. Say that Kodiak Partners has 48 tents on the shelf and 48 on its count sheet, so the tents agree both ways. A pallet of 60 backpacks has no tag and is not on the sheet, and the sheet lists 200 compasses where the shelf is empty.

```drawing
# Which test finds the mistake?
text: Goods on Kodiak's floor beside its count sheet. The 48 tents are in both places. The 60 backpacks are on the floor and not on the sheet, and a test from the floor to the sheet finds them, which is completeness. The 200 compasses are on the sheet and not on the floor, and a test from the sheet to the floor finds that, which is existence.
slide: aud/10.5/two/3
svg h=440 w=1680
<rect x="1116" y="4" width="560" height="420" rx="8" fill="#ffffff" stroke="var(--line)" stroke-width="2" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" />
<text x="0" y="70" font-weight="500">On the floor</text><path class="gr" d="M0 104H480" />
<text x="1156" y="70" font-weight="500">Count sheet</text><path class="gr" d="M1156 104H1636" />
<text x="0" y="180">Tents</text><text x="480" y="180" text-anchor="end">48</text><text x="1156" y="180">Tents</text><text x="1636" y="180" text-anchor="end">48</text>
<text x="0" y="275">Backpacks</text><text x="480" y="275" text-anchor="end">60</text><text x="1156" y="275" style="fill:var(--quiet)">Not on the sheet</text>
<text x="0" y="370" style="fill:var(--quiet)">An empty shelf</text><text x="1156" y="370">Compasses</text><text x="1636" y="370" text-anchor="end">200</text>
<text x="800" y="180" text-anchor="middle" class="ax">Both agree</text>
<arrow x="530" y="228" height="70" width="540" class="green" text="Completeness" />
<arrow x="530" y="323" height="70" width="540" class="gray" way="back" text="Existence" />
[phone]
table | On the // floor | On the // sheet
- Tents | 48 | 48
- Backpacks | 60 | __=None__
- Compasses | __=None__ | 200
list plain
- From the floor to the sheet, completeness: finds the backpacks
- From the sheet to the floor, existence: finds the compasses
```

Not every count happens on the balance sheet date. If the count takes place before year-end, the auditor tests the transactions between the count date and year-end (a rollforward). If the entity keeps reliable perpetual records and counts sections of inventory throughout the year (cycle counts), the auditor observes some of those counts and evaluates the counting program. If the auditor cannot attend on the planned date because of unforeseen circumstances, the auditor makes or observes some counts on another date and tests the transactions in between. If attending the count is impracticable, for example because the inventory is in a location that would be unsafe for the auditor, or because the auditor was engaged after year-end, the auditor performs alternative procedures, such as observing a current count and reconciling it back to the year-end quantities, or examining documentation of later sales of specific items purchased before the count. General inconvenience, difficulty, or cost does not make attendance impracticable. If no alternative procedure provides sufficient appropriate evidence, the auditor has a scope limitation and modifies the opinion.

```drawing
# When may the auditor miss the count?
text: Two questions about attending the count. Is attending impracticable? If not, the auditor attends, because cost and inconvenience are not reasons. Do alternative procedures give enough evidence? If not, there is a scope limitation, and the opinion is modified. If both answers are yes, the auditor relies on the alternative procedures.
slide: aud/10.5/cant/3
fork
- Is attending impracticable? ;; Unsafe, or engaged after year-end | No > Attend the count
- Do other procedures give enough evidence? | No > Modify the opinion
- (end) Rely on the other procedures
```

**Example.** Grizzly Industries manufactures electronic components. At the year-end count, the auditor confirms that shipping and receiving are shut down, observes two-person teams at work, and makes 40 test counts in both directions. The auditor notes a bin of circuit boards for a discontinued product line and later traces all 40 test counts to the final listing. The obsolete boards become a valuation question for later in the audit.

<MultipleChoice id="MCQ-AUD-00699">

Kodiak Partners, a nonissuer, engages Honeycomb & Hollow LLP in March, Year 2, to audit its financial statements for the year ended December 31, Year 1. Inventory is material, Kodiak keeps perpetual inventory records, and Kodiak's employees counted the inventory on December 31, Year 1. Because the auditor was engaged after year-end, it could not attend that count. What should the auditor do?

- Rely on management's written representation about year-end quantities
  > Written representations support other evidence but never replace procedures the auditor can perform. A representation alone is not sufficient evidence that the inventory existed.
- Vouch the cost of the year's purchases to vendor invoices
  > Vendor invoices support the cost of inventory (valuation), not whether the goods on hand at year-end existed in the recorded quantities.
- Express a qualified opinion because the count was not observed
  > Missing the count does not by itself require a modified opinion. The auditor first performs alternative procedures and modifies the opinion only if they cannot provide sufficient appropriate evidence.
- [o] Observe a current count and test the transactions back to year-end
  > When attending the count is impracticable, the auditor performs alternative procedures. Observing a count now and testing the receipts and shipments in between can provide evidence about year-end quantities.

An auditor engaged after year-end cannot attend the year-end count, so attendance is impracticable. AU-C 501 then requires alternative procedures that provide evidence about the existence and condition of the inventory, such as observing a current count and reconciling it back to the year-end quantities through the intervening transactions, or examining documentation of later sales of specific items that were on hand at year-end. Kodiak's perpetual records make the rollback practical. Only if no alternative procedure provides sufficient appropriate evidence does the auditor have a scope limitation, which leads to a qualified opinion or a disclaimer.

</MultipleChoice>

<MultipleChoice id="MCQ-AUD-00700">

During Grizzly Industries' year-end inventory count, the auditor selects bins of components on the warehouse floor, counts them, and agrees each count to the count team's tag for that bin. Grizzly keeps perpetual records and uses prenumbered tags. Which assertion about inventory does this procedure primarily test?

- [o] Completeness
  > The test starts with goods physically on hand and looks for them in the count records. Goods on the floor with no tag, or with an understated tag, would show up as omissions.
- Existence
  > Existence is tested in the other direction: selecting tags from the count records and finding the goods on the floor.
- Rights and obligations
  > Ownership is tested by examining cutoff documents, consignment agreements, and confirmations. Counting goods on the floor cannot show whether Grizzly owns them.
- Valuation
  > Valuation concerns cost and net realizable value, tested by vouching unit costs and comparing them with selling prices after year-end. A test count addresses quantities.

Test counts run in two directions. Starting from the goods on the floor and tracing them to the count records tests completeness: is every item on hand recorded? Starting from the count records and finding the goods tests existence: does every recorded item actually exist? The prenumbered tags and perpetual records are part of Grizzly's count controls, but they do not change which assertion this direction tests.

</MultipleChoice>

### Rolling an Early Count Forward {/* #rolling-an-early-count-forward */}

A count before year-end saves time at the busiest point of the year, but it is only as good as the records that carry it to year-end. It suits an entity whose controls over receiving, shipping, and the perpetual records are effective, with a short gap between the count and the balance sheet date. The weaker those controls and the longer the gap, the more the auditor will want the count at or near year-end. Whenever the count is early, AU-C 501 requires the auditor to obtain evidence that the changes in inventory between the count date and year-end were properly recorded.

The usual tool is a **rollforward**: inventory at the count, plus purchases received between the count and year-end, less the cost of goods shipped in the same period, should equal year-end inventory. The auditor vouches a sample of the purchases and shipments in the gap to receiving reports, shipping documents, and invoices, tests cutoff at both ends of the gap, and investigates any difference between the rollforward and the year-end records.

**Example.** Kodiak Partners counts its inventory on October 31 at a cost of \$900,000. From November 1 to December 31 it receives purchases of \$400,000 and records sales of \$750,000 at a gross margin of 40%, so its cost of goods sold is \$450,000. The rollforward supports year-end inventory of \$900,000 + \$400,000 - \$450,000 = \$850,000. If Kodiak's perpetual records show \$910,000, the auditor investigates the \$60,000 difference before accepting the year-end balance.

```drawing
# The rollforward falls $60,000 short of Kodiak's records
text: A running total of Kodiak's inventory. The count on October 31 is $900,000. Purchases add $400,000 and the cost of goods sold takes off $450,000, which gives $850,000 at December 31. Kodiak's records show $910,000, or $60,000 more.
slide: aud/10.5/early/2
bridge h=420 $
- (start) Count, // October 31 | 900000
- Purchases | +400000
- Cost of // goods sold | -450000
- (total) Expected, // December 31 | 850000
- Not // explained | +60000
- (total) Kodiak's // records | 910000
[phone]
svg h=624 w=760
<text x="0" y="32" font-weight="500">Count, October 31</text><text x="760" y="32" text-anchor="end" font-weight="500">$900,000</text><bar x="0" y="48" width="526" class="dark" height="34" />
<text x="0" y="136">Purchases</text><text x="760" y="136" text-anchor="end">+$400,000</text><bar x="526" y="152" width="234" class="green" height="34" />
<text x="0" y="240">Cost of goods sold</text><text x="760" y="240" text-anchor="end">-$450,000</text><bar x="497" y="256" width="263" class="gray" height="34" />
<text x="0" y="344" font-weight="500">Expected, December 31</text><text x="760" y="344" text-anchor="end" font-weight="500">$850,000</text><bar x="0" y="360" width="497" class="dark" height="34" />
<text x="0" y="448">Not explained</text><text x="760" y="448" text-anchor="end">+$60,000</text><bar x="497" y="464" width="35" class="green" height="34" />
<text x="0" y="552" font-weight="500">Kodiak's records</text><text x="760" y="552" text-anchor="end" font-weight="500">$910,000</text><bar x="0" y="568" width="532" class="dark" height="34" />
```

<MultipleChoice id="MCQ-AUD-00701">

Panda Industries counted its inventory on November 30, Year 1, at a cost of \$800,000. The auditor observed the count and found Panda's controls over receiving, shipping, and its perpetual records effective. In December, Panda received purchases costing \$150,000 and recorded sales of \$300,000 at a gross margin of 40%. Panda's inventory is insured for \$1,000,000. What amount of inventory at December 31, Year 1, does the auditor's rollforward support?

- \$650,000
  > This subtracts December sales at their selling price. Inventory is carried at cost, so the rollforward subtracts the cost of the goods sold, \$180,000.
- [o] \$770,000
  > The count plus December purchases less the cost of December sales: \$800,000 + \$150,000 - (\$300,000 × 60%) = \$770,000.
- \$830,000
  > This subtracts the gross profit on December sales, \$120,000, instead of their cost. The cost of goods sold is the other 60% of sales.
- \$950,000
  > This adds December purchases but leaves out the goods shipped in December, which left inventory before year-end.

When inventory is counted before year-end, the auditor obtains evidence that the changes between the count date and year-end were properly recorded. The rollforward starts with the count, adds purchases received in the gap, and subtracts the cost of goods shipped. With a 40% gross margin, the cost of December sales is 60% of \$300,000, or \$180,000, so year-end inventory should be \$800,000 + \$150,000 - \$180,000 = \$770,000. The insured amount does not enter the calculation.

</MultipleChoice>

---

## Inventory Held by Others {/* #inventory-held-by-others */}

Some inventory sits outside the entity's own facilities: in a public warehouse, with a processor, or on consignment with a retailer. When that inventory is material, the auditor obtains evidence about its existence and condition by one or both of the following:

- **Requesting confirmation** from the third party of the quantities and condition of goods held for the entity.
- **Performing inspection or other procedures**, such as attending the third party's count, reviewing a SOC 1 report or another auditor's report on the warehouse's controls, or examining warehouse receipts.

Confirmation is strongest when the third party is independent and reputable. If the custodian is related to the entity, or the inventory is a large part of total assets, the auditor usually adds procedures beyond the confirmation. If the warehouse receipts have been pledged as collateral, the auditor may also confirm with the lender.

A warehouse receipt is good evidence, and it is still worth an inspection when something looks wrong. In March 2023, the London Metal Exchange, where people trade nickel that sits in approved warehouses, [found](https://www.lme.com/-/media/Files/News/Notices/2023/03/WAREHOUSING-23-044-INVALIDATION-OF-NINE-NICKEL-WARRANTS-AND-ASIAN-HOURS-NICKEL-TRADING-POSTPONEMENT.pdf) that nine lots in one warehouse were not the metal that the papers promised. What gave it away was "the weight of the bags." The exchange had every bag of nickel in its warehouses checked and found no more.

**Example.** Panda Industries stores \$1.8 million of finished goods in an independent public warehouse. The auditor sends a confirmation request directly to the warehouse, which replies with quantities that agree with Panda's records. Because the goods are material, the auditor also reviews the warehouse operator's SOC 1 Type 2 report on its inventory controls.

Ownership runs the other way, too. Goods the entity has shipped **out** on consignment still belong to the entity and belong in its inventory. Goods it holds **for** a consignor do not.

```drawing
# Who owns the goods matters more than where they are
text: Three places where goods may sit. Goods stored in a public warehouse and goods shipped out on consignment are the entity's, so they are in its inventory. Goods on its own shelves that it holds for a consignor are not its own, so they are left out.
slide: aud/10.6/gap/2
cards h=230
- ![stores-goods] Stored in a public // warehouse ;; Include in inventory
- ![maple-toys] Shipped out // on consignment ;; Include in inventory
- ![puzzles] Held for // a consignor ;; __Leave out__ of inventory
```

<MultipleChoice id="MCQ-AUD-00702">

Panda Industries, a nonissuer, stores finished goods equal to 35% of its total assets in a warehouse owned by a company that Panda's CEO controls. The warehouse returns a confirmation of the quantities it holds for Panda, and the quantities agree with Panda's records. What should the auditor do next?

- Accept the confirmation as sufficient evidence that the inventory exists
  > A confirmation is strongest when the custodian is independent. A warehouse controlled by Panda's CEO is not, and the inventory is a large part of total assets, so the reply alone is not enough.
- [o] Perform added procedures, such as observing a count at the warehouse
  > When the custodian is related to the entity or the inventory is a large share of total assets, the auditor goes beyond confirmation, for example by attending a count at the warehouse.
- Obtain a written representation from the CEO about the quantities held
  > A representation from the person who controls the custodian adds no independent evidence. Written representations support, but never replace, procedures the auditor can perform.
- Modify the opinion because a related party holds the inventory
  > Nothing prevents the auditor from obtaining evidence, so there is no scope limitation. The relationship calls for more procedures, not a modified opinion.

When material inventory is held by a third party, the auditor obtains evidence about its existence and condition by confirmation, by inspection or other procedures, or both. Confirmation is most reliable when the custodian is independent and reputable. Here the custodian is controlled by Panda's CEO and the goods are 35% of total assets, so the auditor adds procedures such as observing a count at the warehouse or examining evidence of the goods' later sale. If the auditor could not obtain sufficient appropriate evidence, it would then face a scope limitation.

</MultipleChoice>

<MultipleChoice id="MCQ-AUD-00703">

Bear Co.'s count of the goods in its own warehouse at December 31, Year 1, totals \$500,000 at cost. That total includes \$40,000 of goods that Bear holds on consignment for a supplier. It does not include Bear's own goods held by retailers on consignment, which cost \$60,000 and have a retail selling price of \$90,000. What amount should the auditor expect Bear to report as inventory in its December 31, Year 1, balance sheet?

- \$460,000
  > This removes the supplier's goods but leaves out Bear's goods at the retailers. Goods shipped out on consignment still belong to Bear.
- \$500,000
  > This is the count as taken. It includes goods Bear holds for a consignor, which Bear does not own, and leaves out Bear's own goods on consignment at the retailers.
- [o] \$520,000
  > The \$500,000 count, less the \$40,000 of goods that belong to the supplier, plus the \$60,000 cost of Bear's goods held by the retailers.
- \$550,000
  > This adds Bear's goods at the retailers at their \$90,000 selling price. Inventory is carried at cost, or a lower net realizable value, so those goods are included at \$60,000.

Ownership, not location, decides what belongs in inventory. Goods the entity has shipped out on consignment still belong to it, and goods it holds for a consignor do not: \$500,000 - \$40,000 + \$60,000 = \$520,000. Because the goods at the retailers are inventory held by others, the auditor would obtain evidence of their existence and condition, for example by confirming them with the retailers.

</MultipleChoice>

---

## Valuation {/* #valuation */}

Inventory is measured at the lower of cost and net realizable value (lower of cost or market for entities using LIFO or the retail method). The auditor tests both halves:

- **Cost.** For purchased goods, the auditor vouches unit costs to vendor invoices and checks that the costing method (FIFO, weighted average) is applied correctly. For manufactured goods, the auditor tests how material, labor, and overhead are accumulated and how overhead is allocated.
- **Net realizable value.** The auditor compares carrying amounts to selling prices after year-end, less costs to complete and sell. An item that sold in January for less than its cost needs a write-down.

Obsolete and slow-moving goods are the classic valuation risk. Observation at the count helps, but it is not enough, because management knows things a walk-through will not reveal. The auditor **inquires** of management, production, and sales personnel about obsolete, damaged, or excess goods, and analyzes aging and turnover reports, often using data analytics to flag items with no sales in the last year.

**Example.** Cub Entertainment holds an inventory of DVDs and other physical media. When the auditor asks about obsolescence, management acknowledges that sales of physical media have fallen sharply as customers moved to streaming. The aging report shows that 30% of the titles have not sold in over 18 months. The auditor evaluates management's obsolescence reserve against these facts and proposes a larger write-down to net realizable value.

<MultipleChoice id="MCQ-AUD-00704">

Grizzly Industries carries its finished goods at FIFO cost and measures them at the lower of cost and net realizable value. During the count, the auditor noted circuit boards for a discontinued product line. Which procedure would provide the best evidence that the finished goods are not carried above net realizable value?

- [o] Comparing carrying amounts with later selling prices, less costs to sell
  > Net realizable value is the expected selling price less the costs to complete and sell. Prices actually obtained after year-end are direct evidence of it, and a sale below cost shows a write-down is needed.
- Vouching the unit costs on the final inventory listing to vendor invoices
  > Vouching unit costs supports the cost half of the measurement. It says nothing about whether the goods can be sold for at least that amount.
- Tracing test counts from the count records to the final inventory listing
  > Tracing test counts supports the quantities in the listing, which bears on existence and the accuracy of the listing, not on the goods' realizable value.
- Confirming the quantities held at outside locations with the custodians
  > Confirmation addresses the existence of goods held by others. It does not show what the goods are worth.

Inventory is measured at the lower of cost and net realizable value, so the auditor tests both. Cost is tested by vouching unit costs and testing the costing method. Net realizable value is tested by comparing carrying amounts with selling prices after year-end, less the costs to complete and sell, supported by inquiries about obsolete, damaged, or excess goods and by aging and turnover reports. The discontinued circuit boards are exactly the kind of item that may need a write-down.

</MultipleChoice>

### Fixed Overhead and Abnormal Capacity {/* #fixed-overhead-and-abnormal-capacity */}

For manufactured goods, testing cost includes testing how fixed production overhead is assigned to units. GAAP allocates fixed overhead on the basis of the plant's **normal capacity**, the production expected over a number of periods under normal circumstances. When production is abnormally low, because of a strike, a long shutdown, or a collapse in demand, the fixed overhead per unit does not rise. The overhead left unallocated is expensed in the period it is incurred, rather than loaded into inventory as the cost of idle plant. In a period of abnormally high production, the rate per unit falls, so inventory is not carried above actual cost.

The auditor compares the year's production with normal capacity, recalculates the overhead rate, and looks for idle-capacity costs that were capitalized. The risk runs one way: spreading a slow year's fixed overhead over fewer units overstates the cost of each unit, and so overstates ending inventory.

**Example.** Polar Inc.'s fixed production overhead is \$1,200,000 a year, and its normal capacity is 100,000 units, so the rate is \$12 a unit. A three-month strike cut Year 1 production to 75,000 units. Polar assigns \$900,000 (75,000 × \$12) to the units produced and expenses the other \$300,000 as incurred. Had Polar spread the whole \$1,200,000 over 75,000 units, at \$16 a unit, each unit left in ending inventory would have carried \$4 of idle-plant cost.

```drawing
# A strike does not make each unit cost more
text: Two bars of Polar's fixed overhead for the strike year, $1,200,000. At the normal rate, $900,000 goes to the 75,000 units at $12 each, and $300,000 is an expense of the year. Spread over 75,000 units, all $1,200,000 would go to the units at $16 each, which overstates inventory.
slide: aud/10.6/worth/5
stack max=1200000 At the normal rate, $12 a unit
- gray 900000 $900,000 ;; To the 75,000 units
- green 300000 $300,000 ;; An expense of the year
stack max=1200000 Spread over fewer units, $16 a unit: too much
- gray 1200000 $1,200,000 ;; To the 75,000 units
```

<MultipleChoice id="MCQ-AUD-00705">

Grizzly Industries' fixed production overhead was \$2,000,000 for Year 1, and the normal capacity of its plant is 200,000 units. Because a major customer cut its orders sharply, Grizzly produced only 160,000 units, an abnormally low level. Grizzly spread the entire \$2,000,000 over the units it produced, and 40,000 of those units remain in ending inventory. Direct costs are \$30 a unit. By what amount does the fixed overhead in Grizzly's ending inventory exceed the amount GAAP allows?

- \$0
  > This accepts spreading fixed overhead over actual production. When production is abnormally low, the rate stays at the normal-capacity rate of \$10 a unit, and the rest is expensed.
- [o] \$100,000
  > Grizzly charged \$12.50 a unit (\$2,000,000 ÷ 160,000) instead of \$10 (\$2,000,000 ÷ 200,000), so each of the 40,000 units in ending inventory carries \$2.50 too much.
- \$400,000
  > This is all of the overhead that should have been expensed as idle-plant cost. Most of it is attached to the 120,000 units already sold, so it is in cost of sales, not in inventory.
- \$500,000
  > This is all the fixed overhead in ending inventory, 40,000 × \$12.50. Inventory may carry fixed overhead at the normal-capacity rate of \$10 a unit.

Fixed production overhead is allocated on the basis of normal capacity: \$2,000,000 ÷ 200,000 = \$10 a unit. Abnormally low production does not raise the rate, so the \$400,000 of overhead for the 40,000 units of idle capacity should have been expensed. By using \$12.50 a unit, Grizzly put \$2.50 too much into each unit produced; for the 40,000 units in ending inventory, that is \$100,000, which the auditor proposes to remove from inventory. The direct costs are correct and do not enter the calculation.

</MultipleChoice>

---

## Cutoff and Ownership {/* #cutoff-and-ownership */}

Cutoff testing makes sure inventory transactions near year-end land in the right period, using the receiving and shipping document numbers the auditor recorded at the count.

- **Purchases.** Goods received before year-end should be in inventory with the related payable recorded; goods received after year-end should be excluded from both. Goods in transit at year-end belong to the buyer if they were shipped **FOB shipping point**, even though they have not arrived.
- **Sales.** Goods shipped before year-end under FOB shipping point terms are excluded from inventory and recorded in cost of sales. Goods shipped under **FOB destination** terms remain the seller's inventory until they are delivered.

```drawing
# Both trucks are carrying Kodiak's inventory on December 31
text: Two trucks on the road at year-end. Goods coming in from a supplier under FOB shipping point became Kodiak's when they left the supplier. Goods going out to a customer under FOB destination stay Kodiak's until they arrive in January. Both are in Kodiak's inventory on December 31.
slide: aud/10.6/roads/3
svg h=650 w=1680
<text x="0" y="36" font-weight="500">Coming in, FOB shipping point</text>
<icon name="warehouse" x="50" y="96" size="80" class="gray" /><icon name="warehouse" x="1630" y="96" size="80" class="green" /><text x="0" y="240" class="ax">Supplier</text><text x="1680" y="240" text-anchor="end" class="ax">Kodiak Partners</text>
<road y="136" from="180" to="1500" around="840" /><road y="136" from="180" to="1500" around="840" class="green" />
<icon name="truck" x="840" y="94" size="84" /><text x="840" y="240" text-anchor="middle" class="ax">December 31</text>
<path d="M136 80V194" style="stroke:var(--green);stroke-width:6;fill:none" /><text x="160" y="96">Title passes here, in December</text>
<wave y="316" />
<text x="0" y="436" font-weight="500">Going out, FOB destination</text>
<icon name="warehouse" x="50" y="496" size="80" class="green" /><icon name="store" x="1630" y="496" size="80" class="gray" /><text x="0" y="640" class="ax">Kodiak Partners</text><text x="1680" y="640" text-anchor="end" class="ax">Customer</text>
<road y="536" from="180" to="1500" around="840" /><road y="536" from="180" to="1500" around="840" class="green" />
<icon name="truck" x="840" y="494" size="84" /><text x="840" y="640" text-anchor="middle" class="ax">December 31</text>
<path d="M1544 480V594" style="stroke:var(--green);stroke-width:6;fill:none" /><text x="1520" y="496" text-anchor="end">Title passes here, in January</text>
[phone]
svg h=690 w=760
<text x="0" y="32" font-weight="500">Coming in, FOB shipping point</text>
<icon name="warehouse" x="40" y="146" size="72" class="gray" /><icon name="warehouse" x="720" y="146" size="72" class="green" /><text x="0" y="280" class="ax">Supplier</text><text x="760" y="280" text-anchor="end" class="ax">Kodiak Partners</text>
<road y="182" from="130" to="640" around="380" /><road y="182" from="130" to="640" around="380" class="green" />
<icon name="truck" x="380" y="142" size="78" />
<path d="M103 84V240" style="stroke:var(--green);stroke-width:6;fill:none" /><text x="124" y="106">Title passes in December</text>
<wave y="350" />
<text x="0" y="446" font-weight="500">Going out, FOB destination</text>
<icon name="warehouse" x="40" y="560" size="72" class="green" /><icon name="store" x="720" y="560" size="72" class="gray" /><text x="0" y="684" class="ax">Kodiak Partners</text><text x="760" y="684" text-anchor="end" class="ax">Customer</text>
<road y="596" from="130" to="640" around="380" /><road y="596" from="130" to="640" around="380" class="green" />
<icon name="truck" x="380" y="556" size="78" />
<path d="M660 498V650" style="stroke:var(--green);stroke-width:6;fill:none" /><text x="638" y="520" text-anchor="end">Title passes in January</text>
```

<Logos of="trafigura" />

Shipping papers show who owns goods in transit, and they do not show what is in the box. Trafigura, one of the world's largest traders of metal and oil, paid about \$500 million for 107 cargoes of nickel in containers at sea, with shipping papers for every one. In November 2022, some of the containers were opened in Rotterdam, and they held what looked like carbon steel. What was in the cargoes sold for just under \$10 million. In January 2026, [a court in England](https://www.judiciary.uk/wp-content/uploads/2026/01/Trafigura-v-Gupta-and-others.pdf) called the company a "victim of fraud on a grand scale." When goods in transit are this material, papers alone may not be enough.

**Example.** Kodiak Partners' last receiving report before December 31 is #2945. The auditor confirms that the goods on #2945 were counted and that the related payable was recorded. Report #2946, dated January 2, covers goods that are properly excluded from both year-end inventory and accounts payable.

An inventory cutoff error always has a partner: a purchase recorded in the wrong period also misstates payables, and a sale recorded in the wrong period also misstates revenue and receivables. The related procedures appear in [Auditing Payables and Expenses](./auditing-payables-and-expenses.md) and [Auditing Receivables and Revenue](./auditing-receivables-and-revenue.md).

<MultipleChoice id="MCQ-AUD-00706">

At Bear Co.'s December 31, Year 1, inventory count, the auditor recorded that the last receiving report used before the count was number 3120. In testing purchases cutoff, the auditor examines four receiving reports and the related entries:

| Receiving report | Date received | Terms and date shipped | Included in Dec. 31 inventory | Payable recorded in |
|---|---|---|---|---|
| 3118 | Dec. 30 | FOB shipping point, Dec. 26 | Yes | December |
| 3120 | Dec. 31 | FOB destination, Dec. 29 | Yes | December |
| 3121 | Jan. 2 | FOB shipping point, Dec. 29 | Yes | December |
| 3122 | Jan. 3 | FOB destination, Dec. 30 | No | December |

Which receiving report indicates a cutoff error?

- Report 3118
  > The goods were received and counted before year-end, with the payable recorded in December. Inventory and payables are both recorded in the same period, so the cutoff is proper.
- Report 3120
  > Goods shipped FOB destination belong to Bear once delivered, and these arrived on December 31. Including them in inventory with a December payable is proper.
- Report 3121
  > Under FOB shipping point, Bear owned the goods once they were shipped on December 29, so including them in year-end inventory with a December payable is proper even though they arrived in January.
- [o] Report 3122
  > Under FOB destination, the seller owned these goods until they arrived on January 3. Leaving them out of inventory is right, but recording the payable in December overstates accounts payable and purchases.

Cutoff testing uses the last receiving report recorded at the count to check that purchases near year-end are recorded in the right period, and that inventory and the related payable are recorded together. Goods received by year-end, or shipped to Bear FOB shipping point by year-end, belong in inventory with a December payable. Goods still in transit under FOB destination at year-end belong to the seller, so neither the goods nor the payable belongs in Bear's December 31 balance sheet. Report 3122 records the payable without the goods, a cutoff error that overstates payables.

</MultipleChoice>

---

## Cost of Sales {/* #cost-of-sales */}

Because cost of sales equals beginning inventory plus purchases minus ending inventory, much of the evidence for cost of sales comes from the inventory and purchases testing above. The auditor adds **analytical procedures**: comparing gross margin by product line and by month to the prior year, budgets, and industry data, and computing inventory turnover. A gross margin that jumps in the last month of the year can point to overstated ending inventory, since every dollar of overstated inventory is a dollar of understated cost of sales.

<MultipleChoice id="MCQ-AUD-00707">

Polar Inc. uses a periodic inventory system. Its gross margin was between 29% and 31% in each of the first 11 months of Year 1 and 41% in December. Polar's selling prices, product mix, and suppliers did not change during the year. Which misstatement does this pattern most likely indicate?

- Understated ending inventory
  > Understating ending inventory overstates cost of sales, which would push December's gross margin down, not up.
- Overstated December purchases
  > Recording purchases too early raises cost of sales under a periodic system, which would lower the gross margin.
- [o] Overstated ending inventory
  > Cost of sales is beginning inventory plus purchases minus ending inventory, so every dollar of overstated ending inventory is a dollar of understated cost of sales. That raises the margin in the month the year-end count is recorded.
- Understated December sales
  > Leaving sales out reduces revenue while the goods shipped still flow into cost of sales, which lowers the gross margin.

Because cost of sales equals beginning inventory plus purchases minus ending inventory, much of the evidence for cost of sales comes from the inventory testing, and analytical procedures on gross margin can point to a misstatement. A margin that jumps in the last month of the year, with no change in prices, mix, or suppliers to explain it, suggests that ending inventory is overstated. The auditor would follow up with tests of the count, the pricing of the inventory, and cutoff.

</MultipleChoice>

### Opening Inventory in a First-Year Audit {/* #opening-inventory-in-a-first-year-audit */}

Cost of sales depends on two inventory balances, not one. In a first-year audit, the auditor did not observe the count at the beginning of the year, yet an error in opening inventory flows straight into this year's cost of sales and net income. AU-C 510 requires the auditor to obtain sufficient appropriate evidence about whether the opening balances contain misstatements that materially affect the current period's financial statements.

Several procedures can supply it. If another auditor audited the prior year, the auditor can review that predecessor's working papers, including those on the prior year-end count. The auditor can also test the records behind the opening balance, such as the prior-year count sheets and costing, and, when the entity keeps reliable perpetual records, observe a current count and reconcile it back to the opening quantities through the year's purchases and sales.

If none of this provides enough evidence, the problem is confined to the statements that report the year's activity. Opening inventory affects this year's results of operations and cash flows, but not the year-end balance sheet, which rests on the year-end count the auditor did observe. So, when the possible effects are material but not pervasive, the auditor can express an unmodified opinion on financial position and a qualified opinion on results of operations and cash flows. If the possible effects are pervasive, the auditor disclaims an opinion on results of operations and cash flows instead, and the opinion on financial position can still be unmodified.

```drawing
# Opening inventory touches the year, and not its last day
text: A timeline of the first year audited. The auditor did not observe the opening inventory on January 1 and did observe the count on December 31. When the possible effect is material but not pervasive, results of operations and cash flows, which cover the year between, get a qualified opinion. The balance sheet, at December 31, gets an unmodified one.
slide: aud/10.5/cant/5
timeline 0..12 pad=200
- 0 w=320 January 1 ;; Opening inventory // __=yellow not observed__
- 12 w=400 December 31 ;; Count observed. // Balance sheet: unmodified
- span gray 0..12 Operations and cash flows: qualified, if not pervasive
```

<MultipleChoice id="MCQ-AUD-00708">

Panda Industries engages Honeycomb & Hollow LLP to audit its Year 1 financial statements, the first year the firm has audited Panda. Another firm audited Panda's prior-year statements and observed the count at the end of that year, and Panda has authorized that firm to give Honeycomb & Hollow access to its working papers. Opening inventory is material. Which procedure would provide evidence about Panda's opening inventory?

- Making test counts at the December 31, Year 1, count
  > Test counts at year-end support the ending inventory. Without a reconciliation back to the beginning of the year, they say nothing about opening inventory.
- Vouching Year 1 purchases to vendor invoices and receiving reports
  > Vouching purchases supports the purchases recorded during the year, the middle of the cost of sales calculation, not the opening balance.
- Obtaining a written representation about the opening inventory
  > Written representations support other evidence but cannot replace procedures the auditor can perform, and the predecessor's working papers are available.
- [o] Reviewing the predecessor's working papers on the prior-year count
  > The predecessor observed the count that produced the opening balance, and its working papers on that count are evidence the auditor can review.

In a first-year audit, AU-C 510 requires the auditor to obtain evidence that the opening balances do not contain misstatements that materially affect the current period. Because opening inventory flows into this year's cost of sales, it matters even though the auditor observes only the year-end count. Reviewing the predecessor auditor's working papers on the prior-year count is a direct source of that evidence. The auditor can also test the prior-year records or observe a current count and reconcile it back to the opening quantities.

</MultipleChoice>

<MultipleChoice id="MCQ-AUD-00709">

Polar Inc.'s new auditor cannot obtain sufficient appropriate evidence about Polar's opening inventory for Year 1: the predecessor auditor will not provide access to its working papers, and Polar's prior-year count records were lost. The auditor observed the December 31, Year 1, count and obtained sufficient appropriate evidence about every amount in the year-end balance sheet. The possible effects of the matter are material but not pervasive. What opinions should the auditor express on financial position and on results of operations and cash flows, respectively?

- [o] Unmodified; qualified
  > Opening inventory affects only this year's cost of sales and net income. The year-end balance sheet is supported, so only the results of operations and cash flows carry the qualification.
- Qualified; unmodified
  > This reverses the effect. The year-end balance sheet rests on the year-end count the auditor observed; the unsupported opening balance flows into this year's cost of sales.
- Qualified; qualified
  > This qualifies the balance sheet too. The scope limitation affects only the statements that report the year's activity, and the auditor has sufficient evidence for the year-end balance sheet, so its opinion on financial position is unmodified.
- Unmodified; adverse
  > An adverse opinion is for statements the auditor has found to be materially and pervasively misstated. Here the auditor lacks evidence, which calls for a qualified opinion when the possible effects are material but not pervasive.

When the auditor cannot obtain sufficient appropriate evidence about opening inventory, the possible misstatement affects the current year's income statement and statement of cash flows, but not the year-end balance sheet, which the auditor audited in full. Because the possible effects are material but not pervasive (confined to particular items rather than affecting the statements as a whole), the auditor expresses a qualified opinion on the results of operations and cash flows and an unmodified opinion on financial position. If the possible effects were pervasive, the auditor would disclaim an opinion on the results of operations and cash flows instead.

</MultipleChoice>

---

## Presentation and Disclosure {/* #presentation-and-disclosure */}

Finally, the auditor checks that the notes disclose the costing method, the major categories of inventory (raw materials, work in process, finished goods), significant write-downs, and any inventory **pledged as collateral**. Bear Co., for example, uses FIFO and reports \$2.1 million of raw materials, \$0.8 million of work in process, and \$3.5 million of finished goods. The auditor agrees these amounts to the final inventory listing and confirms that the note discloses the \$1.2 million of finished goods pledged under the company's revolving credit facility, which the bank confirmation also reported.

:::warning[Common Exam Trap]

The auditor **observes** the client's count and makes **test counts**; the auditor does not take the inventory. Responsibility for the count and the inventory records belongs to management.

:::

<MultipleChoice id="MCQ-AUD-00710">

Bear Co.'s bank confirmation reports that \$1,200,000 of Bear's finished goods secures its revolving credit facility. Bear's inventory note discloses its FIFO costing method and its major categories of inventory but does not mention the pledge. The auditor has agreed the category amounts to the final inventory listing. What should the auditor do?

- Propose removing the \$1,200,000 of pledged goods from inventory
  > Pledging goods as collateral does not transfer ownership. Bear still owns them, so they stay in inventory.
- [o] Ask Bear to disclose the pledged inventory in the notes
  > Inventory pledged as collateral must be disclosed. Without the disclosure, the notes leave out a restriction on the assets that users need to know about.
- Propose reclassifying the pledged goods as a noncurrent asset
  > A pledge does not change when the goods are expected to be sold. Inventory held for sale in the normal operating cycle remains current.
- Accept the note, since the bank confirmation already reports the pledge
  > The confirmation is the auditor's evidence, and users never see it. The financial statements themselves must disclose the pledge.

The auditor checks that the notes disclose the costing method, the major categories of inventory, significant write-downs, and any inventory pledged as collateral. A pledge found through the bank confirmation or the loan agreement must appear in the notes, while the goods remain Bear's inventory, measured and classified as before. If Bear refused to add a material omitted disclosure, the auditor would consider the effect on the opinion.

</MultipleChoice>

## Review Questions {/* #review-questions */}

These questions review the whole chapter. Some combine rules from more than one section.

<MultipleChoice id="MCQ-AUD-00711">

After Polar Inc.'s year-end count, the auditor accounts for all of the prenumbered count tags, including those that were unused or voided, before tracing the test counts to the final inventory listing. What is the main purpose of accounting for the tags?

- To confirm that each counted item was priced at its correct cost
  > Pricing is tested by vouching unit costs and recalculating quantity times price. The tag sequence says nothing about cost.
- To verify that goods held for others were excluded from the count
  > Goods held for others are identified and segregated during the count and checked against consignment records. Tag numbers do not show who owns the goods.
- [o] To make sure no tags were added to or dropped from the final listing
  > Accounting for every tag number, used, unused, or voided, shows that the final listing includes all the tags from the count and no tags added afterward.
- To test that the count teams followed the written count instructions
  > Compliance with the instructions is evaluated by observing the count teams at work. The tag sequence is checked after the count.

After the count, the auditor accounts for all prenumbered tags, traces test counts to the final listing, and tests the listing's accuracy. Accounting for the tag sequence shows that no tags were lost, which would understate the listing, and that none were added after the count, which would overstate it. It supports the completeness and existence of the final listing, which the auditor then tests further by tracing test counts and recalculating quantity times price.

</MultipleChoice>

<MultipleChoice id="MCQ-AUD-00712">

Panda Industries stores finished goods costing \$1,500,000, a material amount, in an independent and reputable public warehouse. The warehouse confirms the quantities directly to the auditor, and they agree with Panda's records. Panda's loan agreement shows that the warehouse receipts for these goods have been pledged to its bank as collateral. Which additional procedure should the auditor most likely perform?

- Propose removing the pledged goods from Panda's inventory
  > Pledging warehouse receipts as collateral does not transfer ownership. The goods remain Panda's inventory, and the pledge is disclosed.
- Observe a count at the warehouse in place of the confirmation
  > A confirmation from an independent, reputable warehouse is appropriate evidence of existence, and a count would not reveal anything about the pledge.
- Obtain a representation that the receipts have not been pledged
  > The loan agreement already shows the pledge, so a representation that contradicts it would be worthless. Representations do not replace evidence from the lender.
- [o] Confirm the pledged warehouse receipts with the bank
  > When warehouse receipts have been pledged as collateral, the auditor may confirm with the lender, which holds the receipts and knows the terms of the pledge.

When material inventory is held in a public warehouse, the auditor confirms it with the warehouse, adding other procedures when the custodian is related or the goods are a large part of total assets. If the warehouse receipts have been pledged as collateral, the auditor may also confirm the details with the lender. The goods remain Panda's inventory, and the auditor checks that the notes disclose the pledged inventory.

</MultipleChoice>

<MultipleChoice id="MCQ-AUD-00713">

Grizzly Industries uses FIFO. At December 31, Year 1, it holds 2,000 units of a discontinued product that cost \$50 a unit. In January, Year 2, before the auditor's report date, Grizzly sold all 2,000 units for \$48 a unit and paid sales commissions of \$3 a unit. The product's replacement cost at year-end was \$44 a unit, and Grizzly's normal profit margin on it was \$4 a unit. What write-down should the auditor expect Grizzly to record at December 31, Year 1?

- \$4,000
  > This compares cost with the \$48 selling price but ignores the \$3 commission. Net realizable value is the selling price less the costs to sell.
- [o] \$10,000
  > Net realizable value is \$48 - \$3 = \$45, so each unit is written down \$5 from its \$50 cost: 2,000 × \$5.
- \$12,000
  > This writes the units down to their \$44 replacement cost, the market value under the lower of cost or market rule. A FIFO entity uses the lower of cost and net realizable value.
- \$18,000
  > This writes the units down to net realizable value less a normal profit margin, \$41, the floor under the lower of cost or market rule. That rule does not apply to a FIFO entity.

Grizzly uses FIFO, so its inventory is measured at the lower of cost and net realizable value. The January sales, made before the report date, are direct evidence of net realizable value at year-end: \$48 less \$3 of selling costs, or \$45 a unit. The write-down is (\$50 - \$45) × 2,000 = \$10,000. Replacement cost and the normal profit margin matter only under the lower of cost or market rule, which applies to entities using LIFO or the retail method.

</MultipleChoice>

<MultipleChoice id="MCQ-AUD-00714">

On December 30, Year 1, Bear Co. shipped goods that cost \$30,000 to a customer under FOB destination terms, at a price of \$45,000. The goods arrived on January 3, Year 2. Bear recorded the sale and removed the goods from its inventory records on December 30, and the goods were not part of its year-end count. What amount, if any, should the auditor propose adding to Bear's December 31, Year 1, inventory?

- \$0
  > The goods left Bear's warehouse, but under FOB destination terms Bear owned them until they arrived on January 3. They belong in its year-end inventory.
- \$15,000
  > This is the gross profit on the sale. Inventory is restored at the goods' cost, not at the profit recorded too early.
- [o] \$30,000
  > Bear still owned the goods at year-end, so inventory increases by their \$30,000 cost, and the sale and its cost of sales move to Year 2.
- \$45,000
  > This restores the goods at their selling price. Inventory is carried at cost, \$30,000; the \$45,000 is revenue recorded too early.

Under FOB destination terms, goods remain the seller's inventory until they are delivered. Bear's goods were in transit at year-end, so Bear still owned them: the auditor proposes adding their \$30,000 cost to inventory and reversing the \$45,000 sale and the \$30,000 cost of sales, which belong in Year 2. Until corrected, the error understates inventory by \$30,000 and overstates Year 1 gross profit by \$15,000. Cutoff tests find this kind of error: the auditor examines the shipping documents near the last one recorded at the count and checks each shipment's terms against the period in which the sale was recorded.

</MultipleChoice>

<MultipleChoice id="MCQ-AUD-00715">

Kodiak Partners' cost of sales for Year 2 was \$3,600,000, and its sales were \$4,800,000. Its inventory was \$500,000 at the beginning of Year 2 and \$700,000 at the end. Inventory turnover was 9.0 times in Year 1, and Kodiak's prices, product mix, and suppliers did not change. What was Kodiak's inventory turnover for Year 2, and which risk does the change most likely point to, respectively?

- [o] 6.0 times; obsolete or slow-moving goods
  > Turnover is cost of sales over average inventory, \$3,600,000 ÷ \$600,000 = 6.0. Inventory building up faster than goods are sold points to items that are not selling, which may need a write-down.
- 6.0 times; understated ending inventory
  > The turnover is right, but the direction is wrong. Understated ending inventory would raise turnover, not lower it.
- 7.2 times; obsolete or slow-moving goods
  > This divides cost of sales by beginning inventory alone. Turnover uses the average of beginning and ending inventory, \$600,000.
- 8.0 times; obsolete or slow-moving goods
  > This divides sales, rather than cost of sales, by average inventory. Inventory is carried at cost, so turnover uses cost of sales.

Inventory turnover is cost of sales divided by average inventory: \$3,600,000 ÷ \$600,000 = 6.0 times, down from 9.0, where average inventory is (\$500,000 + \$700,000) ÷ 2 = \$600,000. With prices, mix, and suppliers unchanged, slower turnover means inventory is piling up relative to sales, a sign of obsolete or slow-moving goods that may be carried above net realizable value. The auditor would follow up with aging reports, inquiries about obsolete items, and tests of net realizable value.

</MultipleChoice>
