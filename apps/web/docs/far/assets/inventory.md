---
uid: far-inventory
description: "Inventory: FIFO, LIFO, and average cost, lower of cost and NRV, goods in transit, and estimating ending inventory. Free FAR chapter with practice questions."
---

# Inventory

<Picture name="supermarket" />

For most companies that sell goods, inventory is the largest current asset, and cost of goods sold is the largest expense. The two are linked: every dollar of cost that is not left in ending inventory ends up in cost of goods sold, so an inventory error is also an income error. Under U.S. GAAP (**ASC 330**), FAR inventory questions usually combine three issues: who owns the goods, which cost flow assumption is used, and whether the carrying amount must be written down. This chapter takes them in that order, then covers purchase commitments, estimation methods, and the rollforward and count reconciliations that appear in simulations.

## What Counts as Inventory {/* #what-counts-as-inventory */}

Inventory includes goods held for sale in the ordinary course of business, goods in production, and materials that will be consumed in production. A manufacturer such as Panda Industries carries three kinds: **raw materials** (lumber waiting to be used), **work in process** (partially completed goods), and **finished goods** ready for sale. A retailer carries only merchandise inventory.

<Picture name="sewing-tent" />

The cost of inventory includes the purchase price and the costs of bringing the goods to a saleable condition and location, such as freight-in and, for a manufacturer, direct labor and allocated overhead. Purchase discounts reduce cost. Selling costs, freight-out, and abnormal amounts of waste or idle capacity are expensed as incurred rather than added to inventory.

A manufacturer allocates fixed production overhead to units on the basis of the plant's **normal capacity**. When production is abnormally low, because of a strike or a long shutdown, the fixed overhead per unit is not increased: the overhead left unallocated is expensed in the period. When production is abnormally high, the rate per unit is lowered so that inventory is not carried above actual cost.

Polar Co. sews tents. Its fixed production overhead is \$300,000 a year, and in a normal year it makes 15,000 tents, so each tent takes \$20. In a year with a long strike, it makes only 10,000. Each tent still takes \$20, not \$30, so \$200,000 goes into inventory, and the other \$100,000 is an expense of the year.

```drawing
id: FIG-FAR-00097
# The unused capacity is an expense
text: The factory's fixed overhead of $300,000 in the year of the strike, in two parts. The 10,000 tents take $200,000, still $20 each. The other $100,000 is an expense of the year.
slide: far/4.1/cost/3
stack max=300000 Fixed overhead for the year: $300,000
- gray 200000 $200,000 ;; Into the 10,000 tents
- green 100000 $100,000 ;; An expense of the year
```

<MultipleChoice id="MCQ-FAR-00205">

Panda Industries normally produces 10,000 units a year, but a two-month strike cut its Year 2 production to 8,000 units. It had no beginning inventory and sold 6,000 of the units in Year 2. Its Year 2 costs were:

| Cost | Amount |
|---|---:|
| Direct materials used, including \$12,000 of materials wasted when a machine malfunctioned, an abnormal loss | \$252,000 |
| Direct labor | 160,000 |
| Variable manufacturing overhead | 80,000 |
| Fixed manufacturing overhead | 200,000 |
| Selling and administrative expenses | 90,000 |

What amount should Panda report as inventory in its December 31, Year 2, balance sheet?

- \$120,000
  > This leaves out fixed manufacturing overhead, as variable costing would: 2,000 units × \$60 = \$120,000. GAAP requires absorption costing, so fixed production overhead is part of inventory cost, allocated at normal capacity.
- [o] \$160,000
  > Each unit costs \$80: \$60 of materials, labor, and variable overhead (\$480,000 ÷ 8,000) plus \$20 of fixed overhead (\$200,000 ÷ 10,000 units of normal capacity). The 2,000 units on hand cost \$160,000.
- \$163,000
  > This includes the \$12,000 of wasted materials in the cost of the units, adding \$1.50 a unit (\$12,000 ÷ 8,000), so 2,000 × \$81.50 = \$163,000. Abnormal spoilage is expensed in the period, not carried in inventory.
- \$170,000
  > This spreads all \$200,000 of fixed overhead over the 8,000 units produced (\$25 a unit), so 2,000 × \$85 = \$170,000. When production is abnormally low, fixed overhead is allocated at normal capacity, and the \$40,000 not allocated is expensed.

The fixed overhead rate is \$200,000 ÷ 10,000 = \$20 a unit, so \$160,000 is allocated to the 8,000 units produced and \$40,000 is expensed. The abnormal spoilage (\$12,000) and the selling and administrative expenses are expensed too. Unit cost is (\$240,000 + \$160,000 + \$80,000 + \$160,000) ÷ 8,000 = \$80, and the 2,000 units on hand are reported at \$160,000.

```drawing
id: FIG-FAR-00361
# The strike's idle capacity never reaches inventory
text: A bar. Fixed overhead: $200,000, or $20 for each of 10,000 units: $160,000 (cost of the 8,000 units made) and $40,000 (expensed).
stack max=200000 Fixed overhead: $200,000, or $20 for each of 10,000 units
- gray 160000 $160,000 ;; Cost of the 8,000 units made
- green 40000 $40,000 ;; Expensed
```

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00206">

Kodiak Partners bought merchandise invoiced at \$80,000, terms 2/10, n/30, FOB shipping point, and paid within the discount period. It also paid \$3,000 of freight and \$1,200 of insurance on the goods in transit to its warehouse. On selling the goods, it paid \$4,500 of freight to customers and \$2,000 of sales commissions. What amount should Kodiak record as the cost of the merchandise in inventory?

- [o] \$82,600
  > The invoice price net of the 2% discount (\$78,400), plus the \$3,000 of freight and \$1,200 of insurance that brought the goods to Kodiak's warehouse.
- \$84,200
  > This ignores the purchase discount (\$80,000 + \$3,000 + \$1,200). A discount taken reduces the cost of the goods by \$1,600 (\$80,000 × 2%).
- \$84,600
  > This adds the \$2,000 of sales commissions (\$82,600 + \$2,000). Commissions are a selling cost, expensed as incurred.
- \$87,100
  > This adds the \$4,500 of freight to customers (\$82,600 + \$4,500). Freight-out is a selling cost, not a cost of bringing the goods to a saleable location.

Inventory cost is the purchase price, net of purchase discounts, plus the costs of bringing the goods to a saleable condition and location: \$80,000 × 98% + \$3,000 + \$1,200 = \$82,600. Under FOB shipping point terms, Kodiak owned the goods in transit, so the freight and insurance to its warehouse are part of their cost. Freight-out and sales commissions are selling costs, expensed as incurred.

</MultipleChoice>

### Purchase Discounts: Gross and Net Methods {/* #purchase-discounts-gross-and-net-methods */}

<Picture name="calendar" />

A supplier's cash discount, such as 2/10, n/30 (2% off if paid within 10 days, otherwise the full price within 30), can be recorded in two ways. Under the **gross method**, the purchase is recorded at the full invoice price, and a discount taken is credited to purchase discounts, which reduces the cost of the goods. Under the **net method**, the purchase is recorded at the invoice price less the discount, on the view that the net price is what the goods really cost. If the company then misses the discount, the extra amount it pays is not added to inventory. It is debited to **purchase discounts lost**, an expense of the period, because it is the cost of paying late, not a cost of the goods. Both methods are acceptable; the net method has the advantage of showing management what its late payments cost.

Panda Industries uses the net method. It buys materials at an invoice price of \$50,000, terms 2/10, n/30, and records the materials and the payable at \$49,000. It pays on day 25, after the discount period has ended:

```journal
Dr. Accounts payable[l] 49,000
Dr. Purchase discounts lost[x] 1,000
    Cr. Cash[a] 50,000
```

The materials stay at \$49,000. Under the gross method, they would have been recorded at \$50,000, the amount Panda paid, and the lost discount would never have appeared in the accounts.

If Panda had paid within the 10 days, the two methods would have ended in the same place. Under the net method, it would have paid off the \$49,000 payable and nothing else. Under the gross method, with a perpetual system, the discount taken brings the materials down to \$49,000 (with a periodic system, the \$1,000 goes to Purchase discounts instead):

```journal
Dr. Accounts payable[l] 50,000
    Cr. Inventory[a] 1,000
    Cr. Cash[a] 49,000
```

A **trade discount** is something else: a percentage that the supplier takes off its list price, for a large customer, say. It comes off before the invoice is written, so it is never in the books. Materials with a list price of \$62,500, less a 20% trade discount, are a \$50,000 purchase, and a cash discount is then a percentage of the \$50,000.

<MultipleChoice id="MCQ-FAR-00207">

On November 10, Year 2, Grizzly Inc., which uses the net method, bought merchandise invoiced at \$60,000, terms 2/10, n/30, FOB shipping point, and paid \$900 of freight to its store. It paid the invoice on December 5 and spent \$700 advertising the goods, all unsold at year-end. What amount should Grizzly report as the cost of the merchandise in its December 31, Year 2, inventory?

- \$58,800
  > This leaves out the \$900 of freight. Under FOB shipping point terms, Grizzly owned the goods in transit, and the freight to bring them to its store is part of their cost.
- [o] \$59,700
  > The net price of \$58,800 (\$60,000 × 98%) plus \$900 of freight. Under the net method, the discount Grizzly lost by paying late is an expense, not a cost of the goods.
- \$60,400
  > This adds the \$700 of advertising (\$59,700 + \$700). Advertising is a selling cost, expensed as incurred.
- \$60,900
  > This records the goods at the full invoice price, as the gross method does, plus the freight (\$60,000 + \$900). Under the net method, the goods stay at the net price, and the \$1,200 Grizzly paid for missing the discount is an expense, purchase discounts lost.

Under the net method, Grizzly records the purchase at \$60,000 × 98% = \$58,800, and the freight-in adds \$900, for a cost of \$59,700. Grizzly paid 25 days after the invoice date, after the 10-day discount period, so it paid the full \$60,000 and charged the \$1,200 difference to expense:

```journal
Dec 5, Year 2
Dr. Accounts payable[l] 58,800
Dr. Purchase discounts lost[x] 1,200
    Cr. Cash[a] 60,000
```

The advertising is a selling cost, expensed as incurred, so it never enters inventory.

</MultipleChoice>

## Ownership of Goods {/* #ownership-of-goods */}

The first step in many inventory problems is deciding who owns the goods at year-end, because goods belong in the inventory of whoever holds title, wherever the goods happen to be.

For goods in transit, the shipping terms decide. Under free on board (FOB) terms, title passes at the named point:

| Shipping term | When title passes | Goods in transit at year-end belong to |
| --- | --- | --- |
| FOB shipping point | When the seller hands the goods to the carrier | The buyer |
| FOB destination | When the buyer receives the goods | The seller |

At December 31, Year 1, two trucks are on their way to Panda Industries. One carries \$30,000 of canvas, shipped FOB shipping point on December 29. The other carries \$20,000 of poles, shipped FOB destination, and arrives on January 3. A count of Panda's warehouse finds neither, but Panda already owns the canvas.

```drawing
id: FIG-FAR-00098
# FOB names the place where title passes
text: Two trucks between a supplier and Panda Industries. Shipped FOB shipping point, the $30,000 of canvas is Panda's from December 29, when it leaves the supplier, so Panda adds $30,000. Shipped FOB destination, the $20,000 of poles is the supplier's until it reaches Panda on January 3, so Panda leaves it out.
slide: far/4.1/buy/2
svg h=800 w=1680
<text x="0" y="32" font-weight="500">FOB shipping point</text><text x="1680" y="32" text-anchor="end" font-weight="500">The buyer's: add $30,000</text>
<picture name="warehouse" x="80" y="264" width="160" height="150" /><picture name="warehouse" x="1600" y="264" width="160" height="150" /><text x="0" y="314" style="font-size:32px;fill:var(--quiet)">Supplier</text><text x="1680" y="314" text-anchor="end" style="font-size:32px;fill:var(--quiet)">Panda Industries</text>
<road y="212" from="224" to="1490" around="840" class="green" />
<picture name="truck" x="840" y="262" width="180" height="140" /><text x="840" y="314" text-anchor="middle" style="font-size:32px;fill:var(--quiet)">$30,000 of canvas</text>
<arrow x="190" y="70" width="620" height="64" class="green" size="34" text="Title passes here" date="December 29" />
<path d="M193 70V252" style="stroke:var(--green);stroke-width:6;fill:none" />
<wave y="396" />
<text x="0" y="512" font-weight="500">FOB destination</text><text x="1680" y="512" text-anchor="end" font-weight="500">The seller's: leave it out</text>
<picture name="warehouse" x="80" y="744" width="160" height="150" /><picture name="warehouse" x="1600" y="744" width="160" height="150" /><text x="0" y="794" style="font-size:32px;fill:var(--quiet)">Supplier</text><text x="1680" y="794" text-anchor="end" style="font-size:32px;fill:var(--quiet)">Panda Industries</text>
<road y="692" from="190" to="1456" around="840" />
<picture name="truck" x="840" y="742" width="180" height="140" /><text x="840" y="794" text-anchor="middle" style="font-size:32px;fill:var(--quiet)">$20,000 of poles</text>
<path d="M1487 550V732" style="stroke:var(--green);stroke-width:6;fill:none" />
<arrow x="870" y="550" width="620" height="64" class="green" size="34" text="Title passes here" date="January 3" tip="plain" />
[phone]
svg h=960 w=820
<text x="0" y="32" font-weight="500">FOB shipping point</text>
<picture name="warehouse" x="68" y="284" width="136" height="130" /><picture name="warehouse" x="752" y="284" width="136" height="130" /><text x="0" y="332" style="font-size:32px;fill:var(--quiet)">Supplier</text><text x="820" y="332" text-anchor="end" style="font-size:32px;fill:var(--quiet)">Panda Industries</text>
<road y="238" from="182" to="670" around="410" class="green" />
<picture name="truck" x="410" y="282" width="160" height="120" />
<arrow x="150" y="74" width="580" height="64" class="green" size="34" text="Title passes here" date="December 29" />
<path d="M153 74V276" style="stroke:var(--green);stroke-width:6;fill:none" />
<text x="0" y="402" font-weight="500">The buyer's: add $30,000 of canvas</text>
<wave y="470" />
<text x="0" y="580" font-weight="500">FOB destination</text>
<picture name="warehouse" x="68" y="832" width="136" height="130" /><picture name="warehouse" x="752" y="832" width="136" height="130" /><text x="0" y="880" style="font-size:32px;fill:var(--quiet)">Supplier</text><text x="820" y="880" text-anchor="end" style="font-size:32px;fill:var(--quiet)">Panda Industries</text>
<road y="786" from="150" to="640" around="410" />
<picture name="truck" x="410" y="830" width="160" height="120" />
<path d="M667 622V824" style="stroke:var(--green);stroke-width:6;fill:none" />
<arrow x="90" y="622" width="580" height="64" class="green" size="34" text="Title passes here" date="January 3" tip="plain" />
<text x="0" y="950" font-weight="500">The seller's: leave out $20,000 of poles</text>
```

<RealExample logos="tjx" title="A quarter of the inventory, still in transit">

<Picture name="ship" />

For a large retailer, goods on their way are a big part of inventory. TJX, which owns T.J. Maxx, Marshalls, and HomeGoods, records inventory when title transfers, which is typically when the goods are shipped. At January 31, 2026, \$1.8 billion of its \$7.3 billion of inventory was still in transit, and comparable amounts were already in its accounts payable ([Form 10-K for fiscal 2026](https://www.sec.gov/Archives/edgar/data/109198/000010919826000008/R11.htm)).

</RealExample>

The same rule works for goods going out. Two more trucks leave Panda on December 30, full of tents for customers, and both arrive in January. The first load was sold FOB shipping point, so it belongs to the customer from December 30: Panda leaves it out of inventory and records the sale in Year 1. The second was sold FOB destination. It is still Panda's at year-end, and the sale waits for Year 2. Panda adds those tents to its inventory at the \$14,000 they cost, not at the \$22,000 that the customer will pay.

<RealExample logos="tesla" title="Cars on their way to buyers">

Tesla shows the seller's side of the rule. It records the sale of a car when the car is delivered to the customer, so until then, the car is in Tesla's own inventory. Its finished goods, \$4.8 billion at December 31, 2025, include "products-in-transit to fulfill customer orders," along with the vehicles and energy products that it has for sale. Tesla does not say how much of the total was in transit ([Form 10-K for 2025](https://www.sec.gov/Archives/edgar/data/1318605/000162828026003952/R14.htm)).

</RealExample>

In a **consignment**, the consignor ships goods to a consignee (often a retailer) who sells them on the consignor's behalf. The consignor keeps title until the consignee sells the goods to a third party. If Panda Industries sends goods costing \$18,000 to a retailer on consignment, Panda records no sale when it ships them and continues to report the \$18,000 as inventory, even though the goods sit on the retailer's shelves. The retailer never includes them in its own inventory.

<RealExample logos="kay-jewelers" title="$596 million of jewelry that isn't its own">

Signet Jewelers, which owns Kay, Zales, and Jared, holds other companies' goods this way. At January 31, 2026, its balance sheet showed \$1.94 billion of inventory. It also held \$595.9 million of consignment inventory "which is not recorded on the consolidated balance sheets," and which it can return to the supplier without a penalty. So almost a quarter of the jewelry that it held was not its own ([annual report for fiscal 2026, Note 12](https://s26.q4cdn.com/755441662/files/doc_financials/annual/SIG-fy26-AR.pdf)).

</RealExample>

<MultipleChoice id="MCQ-FAR-00997">

Bear Co.'s physical count at December 31, Year 2, found goods costing \$500,000 in its warehouse, including \$35,000 of goods that Bear holds on consignment for another company. The count did not include the following:

| Item | Cost |
|---|---:|
| Goods bought from a supplier, shipped FOB shipping point on December 29, Year 2, and received January 4, Year 3 | \$40,000 |
| Goods bought from a supplier, shipped FOB destination on December 30, Year 2, and received January 3, Year 3 | 25,000 |
| Goods sold to a customer, shipped FOB destination on December 30, Year 2, and delivered January 2, Year 3 | 18,000 |
| Goods Bear sent to a retailer on consignment in December, Year 2, still unsold at year-end | 12,000 |

What amount should Bear report as inventory in its December 31, Year 2, balance sheet?

- \$495,000
  > This leaves out the \$40,000 of goods bought FOB shipping point (\$535,000 - \$40,000). Title passed to Bear when the supplier shipped them on December 29, so they are Bear's inventory while in transit.
- \$517,000
  > This leaves out the \$18,000 of goods shipped to a customer FOB destination (\$535,000 - \$18,000). Title does not pass until the customer receives them, so they are still Bear's at year-end.
- \$523,000
  > This leaves out the \$12,000 of goods on consignment at the retailer (\$535,000 - \$12,000). A consignor keeps title, and the goods stay in its inventory, until the consignee sells them.
- [o] \$535,000
  > The \$500,000 count, less the \$35,000 of goods Bear holds on consignment, plus \$40,000 in transit to Bear FOB shipping point, \$18,000 in transit to a customer FOB destination, and \$12,000 out on consignment.

Goods belong to whoever holds title: \$500,000 - \$35,000 + \$40,000 + \$18,000 + \$12,000 = \$535,000. The \$35,000 of consigned goods in Bear's warehouse belong to the consignor, and the \$25,000 shipped FOB destination still belongs to the supplier until Bear receives it in January.

```drawing
id: FIG-FAR-00363
# Title decides what counts, not the warehouse
text: A running total: Counted, $500,000; held for another, minus $35,000; bought, FOB shipping point, plus $40,000; sold, FOB destination, plus $18,000; at the retailer, plus $12,000; Bear's inventory, $535,000.
bridge h=360 min=400000 $
- (start) Counted | 500000
- Held for // another | -35000
- Bought, FOB // shipping point | +40000
- Sold, FOB // destination | +18000
- At the // retailer | +12000
- (total) Bear's // inventory | 535000
small The columns start at $400,000.
[phone]
table What Bear owns | Cost
- Counted in the warehouse | $500,000
- Held for another company | (35,000)
- Bought, FOB shipping point | 40,000
- Sold, FOB destination | 18,000
- At the retailer, unsold | 12,000
- (total) Bear's inventory | $535,000
```

</MultipleChoice>

### Repurchase Agreements and Bill-and-Hold Sales {/* #repurchase-agreements-and-bill-and-hold-sales */}

The rule that goods belong to whoever holds title has two exceptions worth knowing. Both come from the revenue recognition standard, which asks whether the buyer has obtained **control** of the goods.

<Picture name="loan" />

In a **repurchase agreement**, a company sells inventory and either must buy it back (a forward) or has the right to buy it back (a call option). A buyer that must or may have to return the goods cannot direct their use, so control has not passed and no sale is recorded. When the repurchase price is **at least the original selling price**, the arrangement is a **financing**: the seller keeps the goods in its inventory, records the cash received as a liability, and recognizes the excess of the repurchase price over the cash received as interest over the term. (A repurchase price below the original selling price makes the arrangement a lease.) Grizzly Inc. transfers goods that cost \$60,000 to a finance company on December 1 for \$80,000 and must buy them back on March 1 for \$83,000. Grizzly keeps the goods in inventory at \$60,000, records an \$80,000 liability, and accrues interest of \$1,000 a month, so the liability is \$81,000 at December 31.

```drawing
id: FIG-FAR-00099
# Grizzly has borrowed $80,000
text: A timeline from December 1 to March 1. Grizzly receives $80,000 on December 1, owes $81,000 on December 31, and pays $83,000 on March 1. Interest is $1,000 a month, and the goods stay in Grizzly's inventory at $60,000 the whole time.
slide: far/4.1/control
timeline 0..3 pad=120
- span row=2 gray 0..3 The goods stay in Grizzly's inventory, at $60,000
- span row=1 green 0..3 Interest, $1,000 a month
- 0 December 1 ;; Receives $80,000
- 1 December 31 ;; Owes $81,000
- 3 March 1 ;; Pays $83,000
```

<Picture name="sleeping-bags" />

In a **bill-and-hold** arrangement, the seller bills the customer but keeps the goods at the customer's request. The customer obtains control, and the goods leave the seller's inventory, only when all four of these criteria are met: the reason for the arrangement is substantive (the customer has no space for the goods yet, say); the goods are identified separately as the customer's; they are ready for physical transfer; and the seller cannot use them or direct them to another customer. If any one fails, the goods stay in the seller's inventory, and no revenue is recognized.

```drawing
id: FIG-FAR-00100
# Bill-and-hold: all four must be true
text: The four criteria. There is a real reason to wait, the goods are set aside as the customer's, they are ready to go, and the seller cannot use them or sell them to anybody else.
slide: far/4.1/control/4
cards h=200
- ![inside-walls] A real reason // to wait
- ![tagged-tents] Set aside as // the customer's
- ![delivery-truck] Ready to go
- ![roped-tents] Not for // anybody else
```

<MultipleChoice id="MCQ-FAR-00209">

On November 1, Year 2, Bear Co. shipped inventory that cost \$120,000 to Polar Co., a finance company, for \$150,000 in cash, agreeing to buy it back on April 30, Year 3, for \$159,000. Bear's year-end count of its own warehouse was \$500,000. Bear accrues interest straight-line. What amounts should Bear report as inventory and as its liability to Polar in its December 31, Year 2, balance sheet, respectively?

- \$500,000; \$0
  > This treats the transfer as a sale. Because Bear must buy the goods back, Polar never obtains control, and because the repurchase price exceeds the cash received, the arrangement is a financing. The goods stay in Bear's inventory.
- \$620,000; \$150,000
  > This records the liability at the cash received but accrues no interest. The \$9,000 excess of the repurchase price is interest, accrued over the six months at \$1,500 a month.
- [o] \$620,000; \$153,000
  > The goods at Polar stay in Bear's inventory at their \$120,000 cost, and the \$150,000 liability has grown by two months of interest, \$3,000.
- \$620,000; \$159,000
  > This records the full repurchase price as the liability at once. The \$9,000 difference is interest, which accrues over the term; by December 31, only two months of it have accrued.

Bear must buy the goods back, so Polar does not obtain control, and because the \$159,000 repurchase price is at least the \$150,000 Bear received, the transfer is a financing, not a sale. Bear keeps the goods in inventory: \$500,000 + \$120,000 = \$620,000. It records the \$150,000 it received as a liability and accrues the \$9,000 difference as interest over the six months to April 30, \$1,500 a month. Two months have passed by December 31, so the liability is \$150,000 + \$3,000 = \$153,000.

```drawing
id: FIG-FAR-00364
# A sale with a promise to buy back is a loan
text: A timeline. November 1: Receives $150,000. December 31: Owes $153,000. April 30: Pays $159,000. A period: $3,000 of interest. A period: $6,000 of interest.
timeline 0..6
- 0 November 1 ;; Receives $150,000
- 2 __December 31__ ;; Owes $153,000
- 6 April 30 ;; Pays $159,000
- span green 0..2 $3,000 of interest
- span gray 2..6 $6,000 of interest
```

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00210">

Which of the following groups of goods, all in Panda Industries' warehouse at December 31, Year 2, should Panda include in its inventory?

- Goods billed to a customer at its request, set aside in its name, and ready to ship
  > This bill-and-hold arrangement meets all four criteria: a substantive reason, goods identified as the customer's, ready for transfer, and set aside so that Panda cannot use them. The customer controls the goods, so they are not Panda's inventory.
- Goods another manufacturer consigned to Panda for sale to Panda's customers
  > Consigned goods belong to the consignor until they are sold. Panda, the consignee, never includes them in its inventory.
- Goods a customer sent back for warranty repairs, to be returned to it in January
  > The customer owns these goods; Panda holds them only to repair them. They were sold earlier and are not Panda's inventory.
- [o] Goods billed to a customer at its request but still available for other orders
  > A bill-and-hold arrangement transfers control only if the seller cannot use the goods or direct them to another customer. Panda can, so the goods stay in its inventory.

Goods in a company's warehouse are not always its inventory. In a bill-and-hold arrangement, the customer obtains control, and the goods leave the seller's inventory, only when the reason for the arrangement is substantive, the goods are identified separately as the customer's, they are ready for physical transfer, and the seller cannot use them or direct them to another customer. Goods that Panda can still use to fill other orders fail the last criterion, so Panda keeps them in inventory and recognizes no revenue for them. Consigned goods belong to the consignor, and goods held for repair belong to the customer.

```drawing
id: FIG-FAR-00365
# When billed goods leave the seller's inventory
text: Questions in order. Is the reason for holding them real? If no: Still the seller's. Are they set apart as the customer's? If no: Still the seller's. Are they ready to ship? If no: Still the seller's. Could the seller use them for another order? If yes: Still the seller's. At the end: The customer's.
fork
- Is the reason for holding them real? | No > Still the seller's
- Are they set apart as the customer's? | No > Still the seller's
- Are they ready to ship? | No > Still the seller's
- Could the seller use them for another order? | Yes > __Still the seller's__
- (end) The customer's
```

</MultipleChoice>

### Goods Pledged for a Loan {/* #goods-pledged-for-a-loan */}

A company that borrows often **pledges** inventory to the lender: if the loan is not repaid, the lender can take the goods. A pledge does not change who owns them. Polar Co. borrows \$100,000 from a bank on December 31 and pledges lumber that cost \$140,000. The lumber stays in Polar's inventory at \$140,000, and the loan is a \$100,000 note payable. Polar shows the two separately and never takes one from the other, and its notes say which goods are pledged.

<Picture name="guitar-pawn" />

A repurchase agreement that counts as a financing is the same thing in another form, and it works like a pawnshop. You hand over a guitar and get cash. Later, you pay back a little more and take the guitar home. You never sold it: you borrowed money. So the \$80,000 deal between Grizzly Inc. and the finance company, above, has the entries of a loan, with no revenue and no cost of goods sold:

```journal
Dec 1
Dr. Cash[a] 80,000
    Cr. Liability to repurchase goods[l] 80,000
```

```journal
Dec 31
Dr. Interest expense[x] 1,000
    Cr. Liability to repurchase goods[l] 1,000
```

```journal
Mar 1
Dr. Interest expense[x] 2,000
Dr. Liability to repurchase goods[l] 81,000
    Cr. Cash[a] 83,000
```

If Grizzly recorded a sale instead, its December 31 statements would be wrong in four places. Inventory would be \$60,000 too low, the \$81,000 liability would be missing, the income statement would show \$20,000 of gross profit that Grizzly has not earned, and the \$1,000 of interest would not be there.

## Cost Flow Assumptions {/* #cost-flow-assumptions */}

When identical units are bought at different prices, the company needs a rule for which costs go to cost of goods sold and which stay in ending inventory. U.S. generally accepted accounting principles (GAAP) permit several:

| Method | Basic idea |
| --- | --- |
| Specific identification | Tracks the actual cost of each specific item |
| First-in, first-out (FIFO) | Oldest costs move to cost of goods sold first |
| Last-in, first-out (LIFO) | Newest costs move to cost of goods sold first |
| Weighted average | One average unit cost for the period (periodic system) |
| Moving average | A new average after each purchase (perpetual system) |

A **periodic** system determines ending inventory by physical count and computes cost of goods sold at period-end. A **perpetual** system updates inventory with each purchase and sale and keeps a running balance. FIFO gives the same answer under either system. LIFO and the average methods can give different answers, because the perpetual versions apply the method at each sale date using only the units on hand at that point.

<MultipleChoice id="MCQ-FAR-00211">

Kodiak Partners uses a perpetual inventory system and LIFO. Its records for March, Year 2, show:

| Date | Transaction | Units | Unit cost |
|---|---|---:|---:|
| Mar. 1 | Beginning inventory | 100 | \$20 |
| Mar. 9 | Sale | 60 | |
| Mar. 18 | Purchase | 160 | 25 |
| Mar. 26 | Sale | 150 | |

Kodiak sold the units for \$40 each. What amount should Kodiak report as cost of goods sold for March, Year 2?

- \$4,750
  > This is FIFO, which sends the oldest costs to cost of goods sold first: 100 units at \$20 and 110 at \$25 (\$2,000 + \$2,750).
- \$4,800
  > This is the moving-average method: after the March 18 purchase, the 200 units on hand cost \$4,800 (\$800 + \$4,000), or \$24 each, so the March 26 sale costs 150 × \$24 = \$3,600, and \$1,200 + \$3,600 = \$4,800.
- [o] \$4,950
  > Each sale takes the newest units on hand that day: the March 9 sale takes 60 units at \$20 (\$1,200), and the March 26 sale takes 150 of the units bought March 18 at \$25 (\$3,750).
- \$5,000
  > This is periodic LIFO, which applies the method once, at month-end, so the March 9 sale draws on units bought on March 18: 160 × \$25 + 50 × \$20 = \$5,000. A perpetual system applies LIFO at each sale date, using only the units on hand then.

Perpetual LIFO costs each sale from the most recent purchases on hand at the date of the sale. On March 9 only the beginning units are on hand, so the sale costs 60 × \$20 = \$1,200, leaving 40 units at \$20. On March 26 the sale takes 150 of the 160 units bought at \$25, \$3,750, leaving 10 units at \$25 and 40 at \$20. Cost of goods sold is \$4,950. Periodic LIFO would charge the 210 units sold with the 160 newest units at \$25 and 50 at \$20, \$5,000.

```drawing
id: FIG-FAR-00366
# Perpetual LIFO looks only at what is on hand that day
text: Bars to compare. March 9: 60 sold, all from the beginning units: 60 at $20 ($1,200 sold) and 40 at $20 (left). March 26: 150 sold, all from the new purchase: 150 at $25 ($3,750 sold) and 10 (left).
stack max=160 March 9: 60 sold, all from the beginning units
- green 60 60 at $20 ;; $1,200 sold
- gray 40 40 at $20 ;; Left
stack max=160 March 26: 150 sold, all from the new purchase
- green 150 150 at $25 ;; $3,750 sold
- gray 10 10 ;; Left
```

</MultipleChoice>

### Comparing the Methods {/* #comparing-the-methods */}

Bear Co. purchases the following units during a period of rising prices:

| Date | Units | Cost per unit |
| --- | ---: | ---: |
| Jan. 3 | 100 | \$10 |
| Mar. 8 | 100 | \$12 |
| Oct. 2 | 100 | \$14 |

Goods available for sale are 300 units costing \$3,600. Bear sells 220 units, so 80 units remain. Using a periodic system:

| Method | Ending inventory (80 units) | Cost of goods sold (220 units) |
| --- | ---: | ---: |
| FIFO | 80 × \$14 = \$1,120 | \$2,480 |
| LIFO | 80 × \$10 = \$800 | \$2,800 |
| Weighted average (\$3,600 ÷ 300 = \$12) | 80 × \$12 = \$960 | \$2,640 |

<Picture name="lamp-shelf" />

FIFO leaves the newest costs in ending inventory, and LIFO leaves the oldest. So when prices are rising, FIFO produces the highest ending inventory and the highest net income, LIFO produces the lowest of both, and weighted average falls in between. A simple memory aid: when prices rise, LIFO means lowest. The exam often asks which method gives the highest income or the highest ending inventory rather than for every journal entry.

```drawing
id: FIG-FAR-00101
# The same 300 units, and which 80 are left
text: Bear Co.'s 300 units, twice, in three rows of 100, one for each purchase. Under FIFO, the 80 units left are from October, at $14, or $1,120. Under LIFO, they are from January, at $10, or $800.
slide: far/4.2/fifo
[left 50]
cap FIFO
svg w=760 h=290
<text x="0" y="56">January, $10</text><text x="0" y="156">March, $12</text><text x="0" y="256">October, $14</text>
<many picture="box" count="5" across="5" x="280" y="10" size="68" step="88" /><many picture="box" count="5" across="5" x="280" y="110" size="68" step="88" /><many picture="box" count="5" across="5" x="280" y="210" size="68" step="88" green="2 3 4 5" />
big __80 units at $14: $1,120__
small Each box is 20 units
[right]
cap LIFO
svg w=760 h=290
<text x="0" y="56">January, $10</text><text x="0" y="156">March, $12</text><text x="0" y="256">October, $14</text>
<many picture="box" count="5" across="5" x="280" y="10" size="68" step="88" green="4" /><many picture="box" count="5" across="5" x="280" y="110" size="68" step="88" /><many picture="box" count="5" across="5" x="280" y="210" size="68" step="88" />
big __80 units at $10: $800__
small The boxes in full color are left
```

<MultipleChoice id="MCQ-FAR-00212">

Bear Co. uses a perpetual inventory system and the moving-average method. Its records for January, Year 2, show:

| Date | Transaction | Units | Unit cost |
|---|---|---:|---:|
| Jan. 1 | Beginning inventory | 200 | \$10 |
| Jan. 10 | Purchase | 300 | 12 |
| Jan. 15 | Sale | 400 | |
| Jan. 20 | Purchase | 300 | 14 |

What amount should Bear report as inventory at January 31, Year 2?

- \$4,800
  > This prices the 400 units on hand at a simple average of the three unit costs (400 × \$12). An average weights each cost by its units, and a moving average is recomputed after each purchase.
- \$4,900
  > This is the periodic weighted average: \$9,800 of goods available ÷ 800 units = \$12.25 a unit, times 400 units on hand. Under the moving-average method, the January 15 sale is costed at the average on that date, before the January 20 purchase.
- \$5,200
  > This is perpetual LIFO: the sale takes the 300 units at \$12 and 100 at \$10, leaving 100 at \$10 plus the 300 bought at \$14. Bear uses the moving-average method.
- [o] \$5,320
  > After the January 10 purchase, 500 units cost \$5,600 (\$11.20 a unit). The sale removes 400 at \$11.20, leaving 100 units at \$1,120, and the January 20 purchase adds \$4,200.

A moving average is recomputed after each purchase, and each sale is costed at the average on the date of the sale. On January 15, the average is \$5,600 ÷ 500 = \$11.20, so cost of goods sold is \$4,480. The 100 units left (\$1,120) plus the 300 units bought January 20 (\$4,200) give ending inventory of \$5,320, or \$13.30 a unit.

```drawing
id: FIG-FAR-00367
# Each purchase makes a new average
text: A timeline. January 1: $10.00 a unit. January 10: $11.20 a unit. January 15: 400 sold at $11.20. January 20: $13.30 a unit.
timeline 0..30
- 0 w=300 January 1 ;; $10.00 a unit
- 10 w=300 January 10 ;; $11.20 a unit
- 15 ^ w=420 January 15 ;; 400 sold at $11.20
- 20 w=300 January 20 ;; __$13.30__ a unit
```

</MultipleChoice>

### The Same Goods Under a Perpetual System {/* #the-same-goods-under-a-perpetual-system */}

The computations above wait until year-end and look at the whole year at once. A perpetual system works out the cost of each sale on the day it happens, from the units that are on hand that day. So the dates of the sales matter. Suppose that Bear sold its 220 units on two dates, 150 units on June 1 and 70 on December 1.

**Perpetual LIFO** takes the newest units on hand at each sale:

- **June 1:** Bear holds 100 units at \$12 and 100 at \$10. It sells the 100 at \$12, then 50 at \$10, for a cost of \$1,200 + \$500 = \$1,700.
- **December 1:** Bear holds 50 units at \$10 and the 100 from October at \$14. It sells 70 at \$14, for a cost of \$980.
- **For the year:** cost of goods sold is **\$2,680**. The 80 units left are 30 at \$14 and 50 at \$10, or **\$920**.

Periodic LIFO sent all 100 of October's units to cost of goods sold, including 30 that Bear still holds. Perpetual LIFO cannot do that, because those units had not been bought when Bear made its June sale.

The **moving average** is worked out again after each purchase, and each sale uses the latest one:

- **After March 8:** 200 units cost \$2,200, an average of \$11. The June sale costs 150 × \$11 = \$1,650, which leaves 50 units at \$550.
- **After October 2:** 150 units cost \$550 + \$1,400 = \$1,950, an average of \$13. The December sale costs 70 × \$13 = \$910.
- **For the year:** cost of goods sold is **\$2,560**, and the 80 units left are at 80 × \$13 = **\$1,040**.

| Method | Cost of goods sold, periodic | Cost of goods sold, perpetual |
| --- | ---: | ---: |
| FIFO | \$2,480 | \$2,480 |
| LIFO | \$2,800 | \$2,680 |
| Average cost | \$2,640 | \$2,560 |

FIFO is the same both ways, because the oldest units are the oldest on any date. For LIFO and average cost, always check which system the company uses before you compute anything.

### LIFO Layers and Dollar-Value LIFO {/* #lifo-layers-and-dollar-value-lifo */}

Under LIFO, each year in which a company buys more than it sells adds a new **layer** to inventory, priced at that year's costs, on top of the older layers. If the company later sells more than it buys, it dips into the old layers, a **LIFO liquidation**. When prices have been rising, those old, low costs flow into cost of goods sold and inflate income. A company that uses LIFO on its federal income tax return must also use it in its financial statements (the **LIFO conformity rule**), and LIFO companies commonly disclose the **LIFO reserve**, the difference between inventory at FIFO (or current cost) and at LIFO.

<RealExample logos="caterpillar" title="A LIFO liquidation that raised profit">

<Picture name="excavator" />

Caterpillar's 2009 results show how much a liquidation can add. Its sales fell 37% that year, and it cut its inventory sharply, which reached layers from earlier years with lower costs. That raised its profit before tax by \$300 million, and its profit per share by \$0.39, to \$1.43 ([2009 results](https://www.sec.gov/Archives/edgar/data/18230/000001823010000040/ex_99-1.htm)). Caterpillar calls it a LIFO decrement, another name for the same thing.

</RealExample>

Tracking layers unit by unit is impractical for a company with thousands of products, so most LIFO companies use **dollar-value LIFO**, which measures layers in dollars with a price index. Grizzly Inc. adopted dollar-value LIFO when its inventory was \$100,000 (a base-year index of 1.00). At the end of Year 1, inventory at year-end prices is \$132,000, and the price index is 1.10:

1. Convert ending inventory to base-year prices: \$132,000 ÷ 1.10 = \$120,000.
2. Find the new layer at base-year prices: \$120,000 - \$100,000 = \$20,000.
3. Price each layer at the index for the year it was added: (\$100,000 × 1.00) + (\$20,000 × 1.10) = \$122,000.

<Picture name="earth-layers" />

Ending inventory under dollar-value LIFO is \$122,000. In a later year when inventory at base-year prices falls, no layer is added, and the decrease comes out of the most recent layer first, then older ones.

Suppose that Grizzly's inventory at base-year prices is \$135,000 at the end of Year 2 and \$112,000 at the end of Year 3. Year 2 adds a \$15,000 layer. The \$23,000 decrease in Year 3 takes all of that layer and \$8,000 of the Year 1 layer, so ending inventory is (\$100,000 × 1.00) + (\$12,000 × 1.10) = \$113,200.

```drawing
id: FIG-FAR-00102
# The newest layer comes off first
text: Grizzly's inventory at base-year prices, in layers. At the end of Year 1, the $100,000 base and a $20,000 layer from Year 1. At the end of Year 2, a $15,000 layer from Year 2 on top. At the end of Year 3, the Year 2 layer is gone, and $12,000 of the Year 1 layer is left on the $100,000 base.
slide: far/4.3/three/2
columns h=600 $ stacked | phone: columns h=700 $ stacked
- (legend) gray Base layer
- (legend) green Year 1 layer
- (legend) dark Year 2 layer
- Year 1 | 100 | 20
- Year 2 | 100 | 20 | 15
- Year 3 | 100 | 12
small At the end of each year, in thousands of dollars at base-year prices
```

A layer that is gone does not come back. Suppose that inventory at base-year prices grows again, to \$120,000 at the end of Year 4, when the index is 1.25. That is the same amount as at the end of Year 1, but the \$8,000 increase is a new layer, priced at Year 4's index: (\$100,000 × 1.00) + (\$12,000 × 1.10) + (\$8,000 × 1.25) = \$123,200.

<RealExample logos="publix" title="Layers in dollars for thousands of groceries">

A supermarket sells far too many products to keep layers for each one. Publix uses dollar-value LIFO for 83% of its inventories at December 27, 2025. Under FIFO, its inventories would have been \$989 million higher, which shows how far old layers can fall behind today's costs ([Form 10-K for 2025](https://www.sec.gov/Archives/edgar/data/81061/000008106126000038/R10.htm)).

</RealExample>

Where does the price index come from? Most companies compute it with the **double-extension method**, which prices every item in ending inventory twice, once at current-year cost and once at base-year cost:

$$
\text{Price index} = \frac{\text{Ending inventory at current-year cost}}{\text{Ending inventory at base-year cost}}
$$

Extending the entire pool matters because a single item's price change does not reflect the pool's mix. Suppose a pool holds two products at the end of Year 1:

| Product | Units | Base-year unit cost | Current-year unit cost | Ending inventory at base-year cost | Ending inventory at current-year cost |
|---|---:|---:|---:|---:|---:|
| Product A | 2,000 | \$10 | \$13 (+30%) | \$20,000 | \$26,000 |
| Product B | 4,000 | 20 | 21 (+5%) | 80,000 | 84,000 |
| **Total pool** | | | | **\$100,000** | **\$110,000** |

The pool's double-extension price index is \$110,000 ÷ \$100,000 = **1.10**. Neither product's individual price ratio (1.30 or 1.05), nor their simple average (1.175), equals 1.10: because Product B accounts for 80% of the pool at base-year cost, the double-extension formula weights each item's price change by its share of the ending pool.

<MultipleChoice id="MCQ-FAR-00213">

Grizzly Inc. adopted dollar-value LIFO on January 1, Year 1, when its inventory was \$200,000 (a base-year price index of 1.00). Its inventory at year-end prices and its price indexes were:

| Date | Inventory at year-end prices | Price index |
|---|---:|---:|
| December 31, Year 1 | \$231,000 | 1.05 |
| December 31, Year 2 | 225,500 | 1.10 |

What amount should Grizzly report as inventory in its December 31, Year 2, balance sheet?

- [o] \$205,250
  > At base-year prices, inventory fell from \$220,000 to \$205,000, so \$15,000 of the Year 1 layer is gone. Left are the \$200,000 base layer and \$5,000 of the Year 1 layer at 1.05 (\$5,250).
- \$205,500
  > This prices the remaining \$5,000 layer at the Year 2 index of 1.10 (\$200,000 + \$5,000 × 1.10). Each layer keeps the index of the year it was added, and this one came from Year 1.
- \$221,000
  > This is the Year 1 balance (\$200,000 + \$20,000 × 1.05). Inventory at base-year prices fell in Year 2, so no layer was added, and the decrease comes out of the Year 1 layer.
- \$225,500
  > This is inventory at current year-end prices. Dollar-value LIFO restates inventory to base-year prices to measure the change in quantity, then prices each layer at its own year's index.

Convert each year-end inventory to base-year prices: \$231,000 ÷ 1.05 = \$220,000 for Year 1 (a \$20,000 layer, priced at \$21,000), and \$225,500 ÷ 1.10 = \$205,000 for Year 2. The \$15,000 decrease comes out of the most recent layer, leaving \$5,000 of it: \$200,000 + \$5,000 × 1.05 = \$205,250.

```drawing
id: FIG-FAR-00368
# The decrease eats into the newest layer
text: Bars to compare. End of Year 1, in base-year prices: $200,000 (base layer, at 1.00) and $20,000 (Year 1, at 1.05). End of Year 2, in base-year prices: $200,000 (base layer, at 1.00) and $5,000 (Year 1, at 1.05).
stack max=220000 End of Year 1, in base-year prices
- gray 200000 $200,000 ;; Base layer, at 1.00
- green 20000 $20,000 ;; Year 1, at 1.05
stack max=220000 End of Year 2, in base-year prices
- gray 200000 $200,000 ;; Base layer, at 1.00
- green 5000 $5,000 ;; Year 1, at 1.05
- (hatch) 15000
```

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00214">

Kodiak Partners uses a periodic inventory system and LIFO. Its inventory at January 1, Year 2, consisted of two layers: a base layer of 600 units at \$10 and a Year 1 layer of 400 units at \$14. During Year 2, Kodiak bought 5,000 units at \$20 each and sold 5,300 units at \$35 each. What amount should Kodiak report as cost of goods sold for Year 2?

- \$97,600
  > This is FIFO, which sends the beginning layers to cost of goods sold first: 600 units at \$10, 400 at \$14, and 4,300 at \$20 (\$6,000 + \$5,600 + \$86,000). Kodiak uses LIFO.
- \$100,000
  > This charges only the 5,000 units bought in Year 2. Kodiak sold 300 more units than it bought, and their cost comes out of the beginning layers.
- \$103,000
  > This takes the 300 extra units from the base layer at \$10 (\$100,000 + \$3,000). A liquidation comes out of the most recent layer first, here the Year 1 layer at \$14.
- [o] \$104,200
  > The 5,000 units bought at \$20 are sold first (\$100,000), and the other 300 come out of the most recent layer, the Year 1 layer at \$14 (\$4,200).

Under LIFO, the newest costs go to cost of goods sold first. Kodiak sold 300 units more than it bought, so it dipped into its old layers, a LIFO liquidation, starting with the most recent: 5,000 × \$20 + 300 × \$14 = \$104,200. Ending inventory is the base layer and 100 units of the Year 1 layer, \$7,400. Had Kodiak bought 300 more units at \$20, cost of goods sold would have been \$106,000, so the liquidation raised Year 2 gross profit by \$1,800.

```drawing
id: FIG-FAR-00369
# Selling more than it bought reaches an old layer
text: A table. Bought at $20, Had: 5,000; Sold: 5,000; Left: 0. Year 1 layer at $14, Had: 400; Sold: 300; Left: 100. Base layer at $10, Had: 600; Sold: 0; Left: 600. Units, Had: 6,000; Sold: 5,300; Left: 700.
table Newest first | Had | Sold | Left
- Bought at $20 | 5,000 | 5,000 | 0
- Year 1 layer at $14 | 400 | __300__ | 100
- Base layer at $10 | 600 | 0 | 600
- (total) Units | 6,000 | 5,300 | 700
```

</MultipleChoice>

#### LIFO Reserve Formulas {/* #lifo-reserve-formulas */}

Financial statement users often compare a LIFO company with a FIFO competitor using the disclosed **LIFO reserve** (the excess of FIFO inventory over LIFO inventory at the balance sheet date). Three formulas convert LIFO figures to FIFO and estimate the cumulative tax effect:

$$
\text{FIFO inventory} = \text{LIFO inventory} + \text{LIFO reserve}
$$

$$
\text{FIFO COGS} = \text{LIFO COGS} - \Delta \text{LIFO reserve}
$$

$$
\text{Cumulative tax savings} = \text{LIFO reserve} \times \text{Tax rate}
$$

Here $\Delta \text{LIFO reserve}$ is the ending LIFO reserve minus the beginning LIFO reserve. When prices rise and the reserve increases, FIFO cost of goods sold is lower than LIFO cost of goods sold by that increase. If a LIFO liquidation or falling prices shrink the reserve, $\Delta \text{LIFO reserve}$ is negative, so FIFO cost of goods sold is higher than LIFO cost of goods sold.

Suppose Polar Co. uses LIFO, faces a 25% tax rate, and reports Year 2 LIFO cost of goods sold of \$750,000, beginning LIFO inventory of \$180,000 (beginning LIFO reserve \$30,000), and ending LIFO inventory of \$210,000 (ending LIFO reserve \$42,000):

- **Ending FIFO inventory:** \$210,000 + \$42,000 = **\$252,000**.
- **Change in LIFO reserve:** \$42,000 - \$30,000 = \$12,000 increase.
- **Year 2 FIFO COGS:** \$750,000 - \$12,000 = **\$738,000**.
- **Cumulative tax savings:** \$42,000 × 25% = **\$10,500** (\$3,000 of which came from Year 2's \$12,000 reserve increase).

<RealExample logos="kroger" title="A reserve that grew by $626 million in a year">

Kroger prints both answers on its balance sheet: its inventory at FIFO, and under it a LIFO reserve that takes the amount down to LIFO. In fiscal 2022, a year of high food prices, the reserve grew from \$1.57 billion to \$2.20 billion, and inventory was \$9.76 billion at FIFO but \$7.56 billion at LIFO ([balance sheet](https://www.sec.gov/Archives/edgar/data/56873/000155837023004767/R2.htm)). The reserve's rise, \$626 million, went to the income statement as a "LIFO charge." Kroger earned \$2.9 billion before tax that year, and without the charge, it would have been about \$3.5 billion ([income statement](https://www.sec.gov/Archives/edgar/data/56873/000155837023004767/R4.htm)).

</RealExample>

## Subsequent Measurement {/* #subsequent-measurement */}

Inventory is recorded at cost, but it may not stay there. U.S. GAAP requires a departure from cost when the goods' utility falls below their cost, through damage, obsolescence, or falling prices, because inventory should not be carried above what the company can recover by selling it. Which test applies depends on the cost flow method:

| Cost flow method | Measurement rule |
| --- | --- |
| FIFO, average cost, and every other method except LIFO and the retail method | Lower of cost and net realizable value |
| LIFO or the retail inventory method | Lower of cost or market |

<RealExample logos="kroger" title="One grocery company, two tests">

A company with two cost methods needs both tests. In fiscal 2025, Kroger had about 91% of its inventory on LIFO, which it states at the lower of cost or market. The rest, including substantially all of its fuel, was on FIFO, which it states at the lower of cost or net realizable value ([Form 10-K for fiscal 2025](https://www.sec.gov/Archives/edgar/data/56873/000110465926037723/R10.htm)).

</RealExample>

<MultipleChoice id="MCQ-FAR-00215">

Panda Industries uses LIFO for its camping stoves and the weighted-average method for its tents. Which measurement rule should Panda apply to the stoves and to the tents, respectively?

- Lower of cost and NRV; lower of cost and NRV
  > This applies the newer test to all inventory. U.S. GAAP kept lower of cost or market for inventory measured using LIFO or the retail inventory method.
- Lower of cost and NRV; lower of cost or market
  > This reverses the rule. Lower of cost or market survives only for LIFO and the retail inventory method, and weighted average uses lower of cost and NRV.
- [o] Lower of cost or market; lower of cost and NRV
  > LIFO inventory is carried at the lower of cost or market. Every other method except the retail inventory method, including weighted average, uses lower of cost and NRV.
- Lower of cost or market; lower of cost or market
  > This applies the older test to all inventory. Only LIFO and the retail inventory method use lower of cost or market; the tents' cost is compared with NRV.

Which test applies depends on the cost flow method. NRV, net realizable value, is the estimated selling price less the costs to complete and sell. Inventory measured using LIFO or the retail inventory method is carried at the lower of cost or market, where market is replacement cost limited by a ceiling (NRV) and a floor (NRV less a normal profit margin). Inventory measured using any other method, including FIFO and average cost, is carried at the lower of cost and NRV.

</MultipleChoice>

### Lower of Cost and Net Realizable Value {/* #lower-of-cost-and-net-realizable-value */}

**Net realizable value (NRV)** is the estimated selling price in the ordinary course of business, less reasonably predictable costs of completion, disposal, and transportation:

$$
\text{NRV} = \text{Estimated selling price} - \text{Costs to complete and sell}
$$

Bear Co. has inventory with a cost of \$48,000 and an estimated selling price of \$45,000. It expects \$2,000 of completion costs and \$1,500 of selling costs:

$$
\text{NRV} = \$45{,}000 - \$2{,}000 - \$1{,}500 = \$41{,}500
$$

Because NRV is below cost, Bear writes the inventory down by \$6,500:

```journal
Dr. Loss on inventory write-down[lo]    6,500
    Cr. Inventory[a]                   6,500
```

The written-down amount becomes the new cost basis. GAAP does not allow the write-down to be reversed if prices later recover (other than a recovery within the same fiscal year in interim reports).

If Bear still has the goods at the end of Year 2, when their NRV is back up to \$46,000, they stay on its books at \$41,500.

```drawing
id: FIG-FAR-00103
# The write-down is the new cost
text: A line chart, in thousands of dollars. Bear Co.'s inventory is on the books at its cost of $48 until the end of Year 1, when it is written down to its NRV of $41.5. By the end of Year 2, NRV is back up to $46, and the inventory stays at $41.5.
slide: far/4.4/basis
chart h=480 x=0..2 y=36..52:4 $ right=150 xt="0 Bought, 1 End of Year 1, 2 End of Year 2"
- line dark 1,41.5 2,46 at=1.15,47.5 ;; NRV
- line green 0,48 1,48 1,41.5 2,41.5 at=0.03,43.8 ;; On the books
- dot dark 2,46 at=2.03,46 ;; $46
- dot green 2,41.5 at=2.03,41.5 ;; $41.5
small In thousands of dollars
```

The recovery is not lost. It reaches income when the goods are sold, because their cost of goods sold is only \$41,500.

<RealExample logos="nvidia" title="Written down in one quarter, sold in the next">

NVIDIA's notes say it plainly: once inventory has been written down, "it creates a new cost basis for the inventory that is not subsequently written-up" ([Form 10-K for fiscal 2026](https://www.sec.gov/Archives/edgar/data/1045810/000104581026000021/R10.htm)). In the quarter that ended in April 2025, it wrote down chips called the H20 (see [Firm Purchase Commitments](#firm-purchase-commitments)). In the next quarter, it sold about \$650 million of them to a customer outside China, and \$180 million that it had set aside came back into profit ([second quarter results](https://nvidianews.nvidia.com/news/nvidia-announces-financial-results-for-second-quarter-fiscal-2026)). The sale brought it back, not a write-up.

</RealExample>

**Aggregation level.** Under U.S. GAAP, a company may apply lower of cost and NRV (and likewise lower of cost or market) on an **item-by-item** basis, by **major category**, or to **total inventory**, as long as it uses the chosen level consistently from period to period. **Item-by-item** always produces the lowest ending inventory and the largest write-down, because an excess of NRV over cost on one item cannot offset a shortfall on another. **Total inventory** produces the highest ending inventory and the smallest write-down, with category-level testing in between. For example, suppose a company holds Item A (cost \$10,000, NRV \$12,000) and Item B (cost \$10,000, NRV \$7,000):

- **Item-by-item:** \$10,000 + \$7,000 = **\$17,000** (\$3,000 write-down).
- **Total inventory:** lower of \$20,000 total cost and \$19,000 total NRV = **\$19,000** (\$1,000 write-down).

<MultipleChoice id="MCQ-FAR-00216">

Panda Industries uses FIFO and applies the lower of cost and net realizable value to each product separately. At December 31, Year 2, its inventory consisted of the following:

| Product | Cost | Estimated selling price | Costs to complete and sell | Normal profit margin |
|---|---:|---:|---:|---:|
| Tents | \$40,000 | \$46,000 | \$4,000 | \$5,000 |
| Sleeping bags | 30,000 | 32,000 | 5,000 | 3,000 |
| Stoves | 25,000 | 24,000 | 2,000 | 2,500 |

What amount should Panda report as inventory in its December 31, Year 2, balance sheet?

- \$80,500
  > This subtracts the normal profit margin from each NRV (\$37,000 + \$24,000 + \$19,500). That is the floor in the lower of cost or market rule, which applies only to inventory measured under LIFO or the retail method. Lower of cost and NRV has no floor.
- [o] \$89,000
  > Each product is carried at the lower of its cost and its NRV: Tents at cost of \$40,000 (NRV \$42,000), Sleeping bags at NRV of \$27,000, and Stoves at NRV of \$22,000.
- \$91,000
  > This compares total cost (\$95,000) with total NRV (\$91,000). Panda applies the test to each product, so the gain on Tents cannot offset the losses on the other two.
- \$95,000
  > This is total cost, with no write-down. Sleeping bags and Stoves both have an NRV below cost.

NRV is the estimated selling price less the costs to complete and sell: \$42,000 for Tents, \$27,000 for Sleeping bags, and \$22,000 for Stoves. Comparing each product's NRV with its cost gives \$40,000 + \$27,000 + \$22,000 = \$89,000. The normal profit margin is a distractor: it matters only under lower of cost or market.

```drawing
id: FIG-FAR-00371
# The lower bar of each pair goes on the balance sheet
text: Columns. Tents: $40,000 (Cost), $42,000 (Net realizable value). Sleeping bags: $30,000 (Cost), $27,000 (Net realizable value). Stoves: $25,000 (Cost), $22,000 (Net realizable value).
columns h=360 $
- (legend) gray Cost
- (legend) green Net realizable value
- Tents | 40000 | 42000
- Sleeping bags | 30000 | 27000
- Stoves | 25000 | 22000
[phone]
table Product | Cost | NRV
- Tents | __$40,000__ | $42,000
- Sleeping bags | 30,000 | __$27,000__
- Stoves | 25,000 | __$22,000__
- (total) Inventory | | $89,000
```

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00217">

Panda Industries uses FIFO. At December 31, Year 1, it wrote a batch of solar lanterns down from their \$60,000 cost to their \$52,000 net realizable value. The lanterns were still on hand at December 31, Year 2, when their net realizable value had recovered to \$58,000 and their replacement cost was \$50,000. At what amount should Panda report the lanterns in its December 31, Year 2, balance sheet?

- \$50,000
  > This uses replacement cost, which matters only under the lower of cost or market rule for LIFO and the retail method. Panda uses FIFO, so it compares cost with NRV.
- [o] \$52,000
  > The write-down made \$52,000 the lanterns' new cost basis. Their \$58,000 NRV is above that cost, so they stay at \$52,000.
- \$58,000
  > This writes the lanterns back up to their recovered NRV. GAAP does not allow a write-down to be reversed in annual financial statements.
- \$60,000
  > This restores the original cost. The write-down replaced \$60,000 as the lanterns' cost basis, and it is not reversed when prices recover.

A write-down to NRV creates a new cost basis. Each later year compares that basis with the current NRV: \$52,000 against \$58,000, so no further write-down is needed, and the \$6,000 recovery is not recognized. Only a recovery within the same fiscal year, in interim reports, may be reversed.

```drawing
id: FIG-FAR-00372
# The write-down sets a new and lower cost
text: Bars to compare. Cost: $60,000. Year 1, written down to NRV: $52,000: the new cost and $8,000 loss. Year 2, when NRV is $58,000: $52,000: still the cost and Not recognized.
stack max=60000 Cost
- gray 60000 $60,000
stack max=60000 Year 1, written down to NRV
- green 52000 $52,000: the new cost
- (hatch) 8000 $8,000 loss
stack max=60000 Year 2, when NRV is $58,000
- green 52000 $52,000: __still the cost__
- (hatch) 6000 Not recognized
```

</MultipleChoice>

### Lower of Cost or Market {/* #lower-of-cost-or-market */}

<Picture name="balloon-room" />

Inventory measured using LIFO or the retail inventory method is carried at the **lower of cost or market (LCM)**. Here "market" means replacement cost, limited by a ceiling and a floor:

- The **ceiling** is NRV.
- The **floor** is NRV minus a normal profit margin.
- **Market** is replacement cost if it falls between the two. If replacement cost is above the ceiling, market is the ceiling; if it is below the floor, market is the floor. (Equivalently, market is the middle value of the three.)

Then compare market with cost and report the lower amount.

Grizzly Inc. uses LIFO. One item has a cost of \$100, a replacement cost of \$70, an expected selling price of \$110, costs to sell of \$20, and a normal profit margin of \$15. The ceiling is \$90 (\$110 - \$20) and the floor is \$75 (\$90 - \$15). Replacement cost of \$70 is below the floor, so market is \$75. Because market is below cost, the item is written down by \$25 to \$75.

With the same ceiling and floor, a replacement cost of \$95 would make market \$90, and one of \$80 would make it \$80.

```drawing
id: FIG-FAR-00104
# Market stays between the floor and the ceiling
text: Three replacement costs, against the floor of $75 and the ceiling of $90. At $95, market is the ceiling, $90. At $80, market is $80. At Grizzly's $70, market is the floor, $75.
slide: far/4.4/line/2
svg h=600 w=1680
<text class="ax" x="0" y="36">Replacement</text><text class="ax" x="0" y="80">cost</text>
<text class="ax" x="700" y="36" text-anchor="middle">Floor</text><text x="700" y="84" text-anchor="middle">$75</text><text class="ax" x="1120" y="36" text-anchor="middle">Ceiling</text><text x="1120" y="84" text-anchor="middle">$90</text>
<text class="ax" x="1680" y="36" text-anchor="end">Market</text>
<path d="M700 116V580M1120 116V580" fill="none" style="stroke:var(--quiet)" stroke-width="2" />
<text x="0" y="215">$95</text><path d="M420 200H1400" fill="none" style="stroke:var(--line)" stroke-width="4" /><circle cx="1260" cy="200" r="15" style="fill:var(--text)" />
<path d="M1242 200H1120" fill="none" style="stroke:var(--green)" stroke-width="8" /><circle cx="1120" cy="200" r="17" style="fill:var(--green)" /><text x="1680" y="215" text-anchor="end">$90</text>
<text x="0" y="365">$80</text><path d="M420 350H1400" fill="none" style="stroke:var(--line)" stroke-width="4" /><circle cx="840" cy="350" r="17" style="fill:var(--green)" /><text x="1680" y="365" text-anchor="end">$80</text>
<text x="0" y="515">$70, Grizzly's</text><path d="M420 500H1400" fill="none" style="stroke:var(--line)" stroke-width="4" /><circle cx="560" cy="500" r="15" style="fill:var(--text)" />
<path d="M578 500H700" fill="none" style="stroke:var(--green)" stroke-width="8" /><circle cx="700" cy="500" r="17" style="fill:var(--green)" /><text x="1680" y="515" text-anchor="end">$75</text>
[phone]
svg h=600 w=820
<text class="ax" x="0" y="36">Replacement</text><text class="ax" x="0" y="80">cost</text>
<text class="ax" x="370" y="36" text-anchor="middle">Floor</text><text x="370" y="84" text-anchor="middle">$75</text><text class="ax" x="550" y="36" text-anchor="middle">Ceiling</text><text x="550" y="84" text-anchor="middle">$90</text>
<text class="ax" x="820" y="36" text-anchor="end">Market</text>
<path d="M370 116V580M550 116V580" fill="none" style="stroke:var(--quiet)" stroke-width="2" />
<text x="0" y="215">$95</text><path d="M240 200H680" fill="none" style="stroke:var(--line)" stroke-width="4" /><circle cx="610" cy="200" r="14" style="fill:var(--text)" />
<path d="M594 200H550" fill="none" style="stroke:var(--green)" stroke-width="8" /><circle cx="550" cy="200" r="16" style="fill:var(--green)" /><text x="820" y="215" text-anchor="end">$90</text>
<text x="0" y="365">$80</text><path d="M240 350H680" fill="none" style="stroke:var(--line)" stroke-width="4" /><circle cx="430" cy="350" r="16" style="fill:var(--green)" /><text x="820" y="365" text-anchor="end">$80</text>
<text x="0" y="515">$70</text><path d="M240 500H680" fill="none" style="stroke:var(--line)" stroke-width="4" /><circle cx="310" cy="500" r="14" style="fill:var(--text)" />
<path d="M326 500H370" fill="none" style="stroke:var(--green)" stroke-width="8" /><circle cx="370" cy="500" r="16" style="fill:var(--green)" /><text x="820" y="515" text-anchor="end">$75</text>
```

<MultipleChoice id="MCQ-FAR-00218">

Kodiak Partners uses LIFO and applies the lower of cost or market to each item separately. At December 31, Year 2, its inventory included:

| Item | Units | Unit cost | Replacement cost | Selling price | Costs to sell | Normal profit |
|---|---:|---:|---:|---:|---:|---:|
| Lanterns | 1,000 | \$60 | \$58 | \$64 | \$8 | \$10 |
| Stoves | 500 | 40 | 30 | 50 | 5 | 9 |

All amounts except units are per unit. What amount should Kodiak report as inventory in its December 31, Year 2, balance sheet?

- \$64,000
  > This uses the floor as market for both items (1,000 × \$46 + 500 × \$36). The floor applies only when replacement cost is below it, as it is for stoves; the lanterns' replacement cost is above the ceiling, so their market is the ceiling.
- \$73,000
  > This uses replacement cost as market without the ceiling and floor (1,000 × \$58 + 500 × \$30). Market cannot exceed NRV (\$56 for lanterns) or fall below NRV less the normal profit (\$36 for stoves).
- [o] \$74,000
  > Lanterns: replacement cost of \$58 is above the \$56 ceiling, so market is \$56. Stoves: replacement cost of \$30 is below the \$36 floor, so market is \$36. Both are below cost: 1,000 × \$56 + 500 × \$36.
- \$76,000
  > This applies the lower of cost and NRV, which leaves stoves at their \$40 cost (NRV \$45): 1,000 × \$56 + 500 × \$40. Kodiak uses LIFO, so it applies the lower of cost or market, and the stoves' market is the \$36 floor.

For each item, market is the middle value of replacement cost, the ceiling (NRV), and the floor (NRV less a normal profit). Lanterns: ceiling \$56, floor \$46, replacement cost \$58, so market is \$56. Stoves: ceiling \$45, floor \$36, replacement cost \$30, so market is \$36. Each market is below cost, so inventory is \$56,000 + \$18,000 = \$74,000.

```drawing
id: FIG-FAR-00373
# Market is the middle one of three amounts
text: A table. Ceiling: NRV, Lanterns: $56; Stoves: $45. Replacement cost, Lanterns: 58; Stoves: 30. Floor: NRV less profit, Lanterns: 46; Stoves: $36. Cost, Lanterns: $60; Stoves: $40. Market is highlighted. Both are below cost.
table | Lanterns | Stoves
- Ceiling: NRV | __$56__ | $45
- Replacement cost | 58 | 30
- Floor: NRV less profit | 46 | __$36__
- (total) Cost | $60 | $40
small Market is highlighted. Both are below cost.
```

</MultipleChoice>

## Firm Purchase Commitments {/* #firm-purchase-commitments */}

A company may sign a noncancelable contract to buy inventory at a fixed price in the future. If the market price falls below the contract price before delivery, the company has a loss on a contract it cannot escape, and it recognizes that loss in the period of the decline rather than waiting for the goods to arrive.

Polar Co. commits to buy materials for \$90,000. Before delivery, the market value drops to \$74,000:

```journal
Dr. Estimated loss on purchase commitment[lo]    16,000
    Cr. Estimated liability on purchase commitment[l]   16,000
```

When the materials arrive and Polar pays the contract price, the liability absorbs the loss already recognized, and the inventory goes on the books at \$74,000:

```journal
Dr. Inventory[a]    74,000
Dr. Estimated liability on purchase commitment[l]   16,000
    Cr. Cash[a]   90,000
```

What if the price keeps falling? Suppose that the first drop came by the end of Year 1, and that the materials are worth only \$70,000 when they arrive in Year 2. The liability still clears for \$16,000, and the further \$4,000 is a loss of Year 2, when it happened:

```journal
Dr. Inventory[a]    70,000
Dr. Estimated liability on purchase commitment[l]   16,000
Dr. Loss on purchase commitment[lo]   4,000
    Cr. Cash[a]   90,000
```

```drawing
id: FIG-FAR-01689
# Each year takes its own part of the loss
text: A running total. Polar Co. pays $90,000 for the materials. Year 1's loss takes off $16,000 and Year 2's loss takes off $4,000, so the materials go into inventory at $70,000.
bridge h=380 $
- (start) Price // paid | 90000
- Year 1 // loss | -16000
- Year 2 // loss | -4000
- (total) Cost on // the books | 70000
```

The rule works in one direction only. If the market price rises above the contract price, the contract has become a bargain, but Polar records no gain for it. The profit comes when it sells the goods.

<RealExample logos="nvidia" title="Chips that needed an export license">

<Picture name="graphics-card" />

One charge can hold both an inventory write-down and a loss on commitments. In April 2025, the U.S. government told NVIDIA that it needed a license to export its H20 chips, which were designed mainly for China, to that market. In the quarter that ended that month, NVIDIA took a charge of \$4.5 billion: \$1.9 billion for the chips it held, and \$2.6 billion for those it had ordered from its suppliers ([Form 10-Q for the first quarter of fiscal 2026](https://www.sec.gov/Archives/edgar/data/1045810/000104581025000116/R15.htm)).

</RealExample>

<MultipleChoice id="MCQ-FAR-00219">

At December 31, Year 2, when the market price of resin was \$5.10 a pound, Polar Co. had a noncancelable contract to buy 20,000 pounds at \$6.00 a pound on March 1, Year 3. The market price fell to \$4.80 by February 15, Year 3, when Polar issued its Year 2 financial statements. What amount should Polar report as a liability for the purchase commitment in its December 31, Year 2, balance sheet?

- \$0
  > This waits until the resin is delivered. Polar cannot escape the contract, so it recognizes the loss, and a liability for it, in the period the price declines.
- [o] \$18,000
  > The contract price exceeds the year-end market price by \$0.90 a pound: 20,000 × \$0.90.
- \$24,000
  > This uses the February 15 price: 20,000 × (\$6.00 - \$4.80). The loss is measured with the market price at the balance sheet date; the further decline after year-end is a Year 3 loss.
- \$120,000
  > This records the whole contract price as a liability (20,000 × \$6.00), as if Polar had already bought the resin. Until delivery, Polar records only the loss on the commitment.

A loss on a noncancelable purchase commitment is recognized in the period the market price falls below the contract price: 20,000 × (\$6.00 - \$5.10) = \$18,000.

```journal
Dec 31, Year 2
Dr. Estimated loss on purchase commitment[lo] 18,000
    Cr. Estimated liability on purchase commitment[l] 18,000
```

The further decline to \$4.80 happened after the balance sheet date, so it belongs to Year 3. If the price is still \$4.80 when the resin arrives, Polar records the resin at \$96,000, debits the \$18,000 liability, and recognizes the remaining \$6,000 as a Year 3 loss.

```drawing
id: FIG-FAR-00374
# The loss stops at the balance sheet date
text: A timeline. The contract: $6.00 a pound. December 31: $5.10: a Year 2 loss of 90 cents. February 15: $4.80: 30 cents more, in Year 3.
timeline 0..4
- 0 w=420 The contract ;; $6.00 a pound
- 2 w=420 December 31 ;; $5.10: a Year 2 loss of 90 cents
- 4 w=420 February 15 ;; $4.80: 30 cents more, in Year 3
```

</MultipleChoice>

### Commitments Protected by Sales Contracts {/* #commitments-protected-by-sales-contracts */}

<Picture name="pledged-inventory-crate" />

A fall in the market price of goods under a purchase commitment hurts the company only if it will not get its money back when it uses or sells the goods. Under U.S. GAAP, there is no loss when the amounts the company will realize from the goods are **adequately protected by firm sales contracts**: for example, when it has already agreed to sell the goods, or the products it will make from them, at a price that covers the contract price and the remaining costs. The commitment's price is still above market, but the goods are worth what they cost to the company, so it records no loss and no liability, and the goods go into inventory at the contract price when they arrive. The protection reaches only the goods the sales contract covers. A commitment for other materials is still tested on its own.

Return to Polar Co.'s \$90,000 commitment, whose market value fell to \$74,000. Suppose that before the decline, Polar had signed a noncancelable contract to sell the finished products made from the materials for \$140,000, and it expects \$30,000 of further costs to make and deliver them. Polar will realize \$110,000 from materials that cost it \$90,000, so the commitment is protected. Polar records no loss, and it records the materials at \$90,000 when they are delivered.

If the sales contract had covered only half of the materials, it would have protected only that half. The other half has no buyer, so half of the \$16,000 decline, \$8,000, is a loss in the period of the decline.

<MultipleChoice id="MCQ-FAR-00220">

At December 31, Year 2, Kodiak Partners had two noncancelable contracts to buy materials for delivery in Year 3:

| Material | Contract price | Market value, December 31, Year 2 | Market value, February 10, Year 3 |
|---|---:|---:|---:|
| Copper | \$200,000 | \$170,000 | \$165,000 |
| Aluminum | 120,000 | 105,000 | 100,000 |

A firm contract to sell the products made from the copper covers the copper's contract price and all other costs. No sales contract covers the aluminum. What amount should Kodiak report as a loss on purchase commitments in its Year 2 income statement, issued on February 10, Year 3?

- \$0
  > This treats the aluminum commitment as protected too. Only the copper is covered by a firm sales contract, so the aluminum's \$15,000 decline is a Year 2 loss.
- [o] \$15,000
  > The aluminum's contract price exceeds its market value at the balance sheet date by \$15,000. The copper is protected by a firm sales contract, so its decline is not a loss.
- \$20,000
  > This measures the aluminum loss with the February 10 market value (\$120,000 - \$100,000). The loss is measured at the balance sheet date; the further \$5,000 decline belongs to Year 3.
- \$45,000
  > This also recognizes the \$30,000 decline on the copper (\$30,000 + \$15,000). A commitment protected by a firm sales contract causes no loss, because Kodiak will recover the copper's full contract price.

A decline in market price below the price of a noncancelable purchase commitment is a loss in the period of the decline, unless the amounts to be realized from the goods are adequately protected by firm sales contracts. The copper is protected, so its \$30,000 decline is not a loss. The aluminum is not: its loss is \$120,000 - \$105,000 = \$15,000, measured at December 31, Year 2. The further \$5,000 decline by February 10 is a Year 3 loss.

</MultipleChoice>

## Estimating Ending Inventory {/* #estimating-ending-inventory */}

<Picture name="flooded-shop" />

When a physical count is not practical, for example at an interim date or after a fire destroys the warehouse, companies estimate ending inventory from historical relationships. The gross profit method is only an estimate. The retail inventory method goes further: many retailers use it as their costing method in annual financial statements, applying it to a physical count taken at retail prices.

### Gross Profit Method {/* #gross-profit-method */}

The gross profit method works backward from an assumed gross profit percentage:

$$
\text{Estimated COGS} = \text{Net sales} \times (1 - \text{Gross profit \%})
$$

$$
\text{Estimated ending inventory} = \text{Goods available for sale} - \text{Estimated COGS}
$$

Bear Co. has beginning inventory of \$50,000 and purchases of \$200,000, so goods available for sale are \$250,000. Net sales for the period are \$275,000, and the historical gross profit percentage is 40%. Estimated cost of goods sold is \$165,000 (\$275,000 × 60%), so estimated ending inventory is \$85,000 (\$250,000 - \$165,000).

```drawing
id: FIG-FAR-00105
# From sales back to the goods that are left
text: Two bars. Bear Co.'s net sales of $275,000 are $165,000 of estimated cost, 60%, and $110,000 of gross profit, 40%. Its goods available for sale of $250,000, less the same $165,000, leave estimated ending inventory of $85,000.
slide: far/4.5/flood/2
stack max=275000 Net sales: $275,000
- dark 165000 $165,000 ;; 60%, the estimated cost // of goods sold
- gray 110000 $110,000 ;; 40%, gross profit
stack max=275000 Goods available for sale: $250,000
- dark 165000 $165,000 ;; Already sold
- green 85000 $85,000 ;; Estimated ending inventory
```

The gross profit method is **not** acceptable for annual financial statements under GAAP. It is used for interim reporting, insurance claims, and reasonableness checks.

:::tip[Markup on cost versus gross profit on sales]

Read carefully how the percentage is expressed. A markup on cost and a gross profit percentage on sales give different answers. To convert, gross profit on sales = markup on cost ÷ (1 + markup on cost). A 25% markup on cost equals a 20% gross profit on sales.

:::

<MultipleChoice id="MCQ-FAR-00221">

A fire on June 30, Year 2, destroyed most of Polar Co.'s inventory. Goods costing \$8,000 were salvaged undamaged. Polar's records for the first half of Year 2 show:

| Item | Amount |
|---|---:|
| Inventory, January 1, Year 2 | \$80,000 |
| Purchases | 320,000 |
| Purchase returns | 6,000 |
| Freight-in | 10,000 |
| Net sales | 450,000 |

Polar has consistently priced its goods at a markup of 25% on cost. Using the gross profit method, what is the estimated cost of the inventory destroyed by the fire?

- [o] \$36,000
  > Goods available of \$404,000 less estimated cost of goods sold of \$360,000 (\$450,000 ÷ 1.25) leaves \$44,000 on hand at June 30, of which \$8,000 was salvaged.
- \$42,000
  > This does not deduct the \$6,000 of purchase returns: \$410,000 - \$360,000 - \$8,000. Goods sent back to suppliers are no longer available for sale.
- \$44,000
  > This is the estimated inventory on hand before the fire (\$404,000 - \$360,000). The \$8,000 of salvaged goods was not lost.
- \$58,500
  > This treats the 25% markup on cost as a 25% gross profit on sales, giving cost of goods sold of \$337,500 (\$450,000 × 75%) and a loss of \$404,000 - \$337,500 - \$8,000. A 25% markup on cost is a 20% gross profit on sales, so cost of goods sold is 80% of sales.

Goods available for sale are \$80,000 + \$320,000 - \$6,000 + \$10,000 = \$404,000, with freight-in included as part of the cost of purchases. With a 25% markup on cost, sales are 125% of cost, so estimated cost of goods sold is \$450,000 ÷ 1.25 = \$360,000, and estimated inventory at June 30 is \$44,000. Subtracting the \$8,000 salvaged leaves a loss of \$36,000.

</MultipleChoice>

### Retail Inventory Method {/* #retail-inventory-method */}

The retail inventory method keeps track of inventory at both cost and retail prices and converts ending inventory at retail to cost using a **cost-to-retail ratio**:

$$
\text{Ending inventory at cost} = \text{Ending inventory at retail} \times \frac{\text{Goods available at cost}}{\text{Goods available at retail}}
$$

The **conventional retail method** approximates lower of cost or market by including net markups but excluding net markdowns from the ratio's denominator. A larger denominator gives a lower ratio and a lower, more conservative ending inventory. Including both markups and markdowns gives an average cost result instead.

Polar Co. has the following data:

| | At Cost | At Retail |
|---|---:|---:|
| Beginning inventory | \$30,000 | \$50,000 |
| Purchases | 120,000 | 180,000 |
| Net markups | | 20,000 |
| **Goods available before markdowns** | **\$150,000** | **\$250,000** |
| Net markdowns | | (10,000) |
| Net sales | | (210,000) |
| **Ending inventory at retail** | | **\$30,000** |

Under the conventional method, the ratio is 60% (\$150,000 ÷ \$250,000), and ending inventory at cost is \$18,000 (\$30,000 × 60%). Under the average cost version, the markdowns are also included, so the ratio is 62.5% (\$150,000 ÷ \$240,000) and ending inventory is \$18,750.

<RealExample logos="target" title="A large retailer on the retail method">

Target uses the retail method, together with LIFO, for the vast majority of its inventory, which was \$12.3 billion at January 31, 2026. It describes the method as "an averaging method that has been widely used in the retail industry due to its practicality" ([Form 10-K for 2025](https://www.sec.gov/Archives/edgar/data/27419/000002741926000016/R19.htm)).

</RealExample>

What the method gives up is the cost of each item. One ratio stands for every product in a department, whether it cost 40% of its price or 70%.

<RealExample logos="macys" title="A department store that gave up the average">

Macy's used the retail method with LIFO for years, with one average cost-to-retail ratio for each merchandise department. On February 4, 2024, it changed to a LIFO cost method that gives each item its own cost, and said that this is more accurate for a single unit. It was a change of method, not the correction of an error ([Form 10-K for 2025](https://www.sec.gov/Archives/edgar/data/794367/000162828026021721/R11.htm)).

</RealExample>

<MultipleChoice id="MCQ-FAR-00222">

Polar Co. uses the conventional retail inventory method, which approximates lower of cost or market. Its records for Year 2 show:

| | Cost | Retail |
|---|---:|---:|
| Beginning inventory | \$36,000 | \$60,000 |
| Purchases | 154,000 | 240,000 |
| Freight-in | 2,000 | |
| Net markups | | 20,000 |
| Net markdowns | | 12,000 |
| Net sales | | 248,000 |

What amount should Polar report as inventory at cost in its December 31, Year 2, balance sheet?

- [o] \$36,000
  > The cost-to-retail ratio is 60% (\$192,000 ÷ \$320,000, with markups but not markdowns), and ending inventory at retail is \$60,000 (\$320,000 - \$12,000 - \$248,000).
- \$37,403
  > This includes the markdowns in the ratio's denominator (\$192,000 ÷ \$308,000, times \$60,000), which gives the average cost version. The conventional method leaves markdowns out of the ratio so that it approximates lower of cost or market.
- \$38,400
  > This leaves the net markups out of the ratio's denominator (\$192,000 ÷ \$300,000 = 64%, times \$60,000). The conventional method includes markups, which lowers the ratio.
- \$43,200
  > This does not subtract the markdowns in computing ending inventory at retail (\$72,000 × 60%). Markdowns are left out of the ratio, but they still reduce the retail value of the goods on hand.

Goods available at cost are \$192,000, including freight-in. At retail, before markdowns, they are \$320,000, so the conventional ratio is 60%. Ending inventory at retail is \$320,000 - \$12,000 - \$248,000 = \$60,000, and at cost it is \$60,000 × 60% = \$36,000.

</MultipleChoice>

#### Returns, Discounts, and Shrinkage {/* #returns-discounts-and-shrinkage */}

<Picture name="tagged-shelf" />

Real retail records hold more than purchases, markups, markdowns, and sales, and each extra item needs a place. The guiding idea is that the cost-to-retail ratio should show the normal relationship between what the goods available cost and what they are priced to sell for. Items that change the goods available therefore go in before the ratio is computed, in whichever columns they affect. Items that reduce the goods on hand once they are available come out of the retail column afterward, like sales.

| Item | Cost column | Retail column | Conventional (LCM) ratio | Average cost ratio |
|---|---|---|---|---|
| Freight-in | Add | None | Numerator | Numerator |
| Purchase returns | Subtract | Subtract | Both | Both |
| Purchase discounts and allowances | Subtract | None | Numerator | Numerator |
| Net markups | None | Add | Denominator | Denominator |
| Net markdowns | None | Subtract | Excluded (after ratio) | Denominator |
| Abnormal spoilage or shortages | Subtract | Subtract | Both | Both |
| Normal spoilage or shrinkage | None | Subtract | Excluded (after ratio) | Excluded (after ratio) |
| Employee discounts | None | Subtract | Excluded (after ratio) | Excluded (after ratio) |
| Sales returns | None | Reduce sales | Excluded | Excluded |
| Sales discounts | None | None | Excluded | Excluded |

Notice the one difference between the two ratio columns: **net markdowns** are included in the denominator under the average cost method, but excluded from the ratio under the conventional (LCM) method and subtracted from retail afterward (along with net sales, employee discounts, and normal shrinkage) to arrive at ending inventory at retail. Sales discounts are left out altogether because they reduce the cash collected for goods already sold at their full retail price, not the goods on hand.

Bear Co. uses the conventional method. Its goods available before markdowns are \$120,000 at cost and \$200,000 at retail, a ratio of 60%. During the year it has net markdowns of \$10,000, net sales of \$150,000, employee discounts of \$2,000, and normal shrinkage of \$3,000. Ending inventory at retail is \$200,000 - \$10,000 - \$150,000 - \$2,000 - \$3,000 = \$35,000, and at cost it is \$35,000 × 60% = \$21,000.

<MultipleChoice id="MCQ-FAR-00223">

Grizzly Inc. uses the conventional retail inventory method. Its records for Year 2 show:

| | Cost | Retail |
|---|---:|---:|
| Beginning inventory | \$30,000 | \$50,000 |
| Purchases | 165,000 | 270,000 |
| Purchase returns | 5,000 | 8,000 |
| Freight-in | 4,000 | |
| Net markups | | 8,000 |
| Net markdowns | | 6,000 |
| Goods stolen in a break-in, an abnormal shortage | 14,000 | 20,000 |
| Net sales | | 244,000 |

What amount should Grizzly report as inventory at cost in its December 31, Year 2, balance sheet?

- [o] \$30,000
  > Goods available, net of the returns and the theft, are \$180,000 at cost and \$300,000 at retail before markdowns, a 60% ratio. Ending inventory at retail is \$50,000 (\$300,000 - \$6,000 - \$244,000).
- \$30,313
  > This treats the theft like normal shrinkage, subtracting it from retail after the ratio is computed (\$194,000 ÷ \$320,000 = 60.625%, times \$50,000). An abnormal shortage comes out of both columns before the ratio.
- \$33,896
  > This subtracts the purchase returns from cost but not from retail (\$180,000 ÷ \$308,000, times \$58,000). Goods returned to suppliers leave both columns.
- \$42,438
  > This ignores the theft (\$194,000 ÷ \$320,000, times \$70,000). The stolen goods are no longer on hand, and an abnormal shortage comes out of both columns before the ratio.

Freight-in is added to cost only, and the purchase returns and the abnormal shortage are subtracted from both columns before the ratio is computed. Goods available before markdowns are \$30,000 + \$165,000 - \$5,000 + \$4,000 - \$14,000 = \$180,000 at cost and \$50,000 + \$270,000 - \$8,000 + \$8,000 - \$20,000 = \$300,000 at retail, so the conventional ratio is 60%. Ending inventory at retail is \$300,000 - \$6,000 - \$244,000 = \$50,000, and at cost it is \$50,000 × 60% = \$30,000. The \$14,000 cost of the stolen goods is reported separately as a loss.

```drawing
id: FIG-FAR-00378
# Each item in its own place in the computation
text: A table. Beginning inventory, Cost: $30,000; Retail: $50,000. Purchases, less returns, Cost: 160,000; Retail: 262,000. Freight-in, Cost: 4,000. Net markups, Retail: 8,000. Stolen goods, Cost: (14,000); Retail: (20,000). For the ratio, 60%, Cost: $180,000; Retail: $300,000.
table | Cost | Retail
- Beginning inventory | $30,000 | $50,000
- Purchases, less returns | 160,000 | 262,000
- Freight-in | 4,000 |
- Net markups | | 8,000
- Stolen goods | (14,000) | (20,000)
- (total) For the ratio, 60% | $180,000 | $300,000
```

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00224">

Panda Industries uses the conventional retail inventory method for its outlet stores. For Year 2, its goods available for sale before markdowns were \$195,000 at cost and \$300,000 at retail. Its other Year 2 records show:

| Item | Retail |
|---|---:|
| Net markdowns | \$12,000 |
| Gross sales | 240,000 |
| Sales returns | 8,000 |
| Sales discounts | 3,000 |
| Discounts given to employees on their purchases | 4,000 |
| Normal shrinkage | 2,000 |

What amount should Panda report as inventory at cost in its December 31, Year 2, balance sheet?

- \$27,300
  > This subtracts gross sales without taking off the sales returns (\$42,000 × 65%). Returned goods are back on hand, so sales returns reduce the sales subtracted from retail.
- \$30,550
  > This also subtracts the \$3,000 of sales discounts (\$47,000 × 65%). Sales discounts reduce the cash collected, not the goods on hand, so the retail method ignores them.
- [o] \$32,500
  > Ending inventory at retail is \$50,000 (\$300,000 - \$12,000 - \$232,000 - \$4,000 - \$2,000), and the ratio is 65% (\$195,000 ÷ \$300,000).
- \$33,163
  > This subtracts the employee discounts and normal shrinkage before computing the ratio (\$195,000 ÷ \$294,000, times \$50,000). They come out of retail after the ratio is computed, like sales.

The conventional ratio is \$195,000 ÷ \$300,000 = 65%. Net sales are \$240,000 - \$8,000 = \$232,000. Employee discounts and normal shrinkage reduce the goods on hand at retail, like sales, after the ratio is computed, and sales discounts are ignored. Ending inventory at retail is \$300,000 - \$12,000 - \$232,000 - \$4,000 - \$2,000 = \$50,000, and at cost it is \$50,000 × 65% = \$32,500.

```drawing
id: FIG-FAR-00379
# From goods available to goods on hand, at retail
text: A running total: Available, $300,000; net markdowns, minus $12,000; net sales, minus $232,000; employee discounts, minus $4,000; shrinkage, minus $2,000; on hand, $50,000. At the 65% ratio, what is on hand is $32,500 at cost.
bridge h=360 $
- (start) Available | 300000
- Net // markdowns | -12000
- Net sales | -232000
- Employee // discounts | -4000
- Shrinkage | -2000
- (total) On hand | 50000
small At the 65% ratio, what is on hand is $32,500 at cost.
[phone]
table At retail | Amount
- Available | $300,000
- Net markdowns | (12,000)
- Net sales | (232,000)
- Employee discounts | (4,000)
- Normal shrinkage | (2,000)
- (total) On hand, $32,500 at cost | $50,000
```

</MultipleChoice>

---

## Rollforwards and Count Reconciliations {/* #rollforwards-and-count-reconciliations */}

Every inventory balance must satisfy one identity:

$$
\text{Beginning inventory} + \text{Net purchases} - \text{Cost of goods sold} = \text{Ending inventory}
$$

A simulation may give you any three of the amounts and ask for the fourth, or give you all four and ask you to find the error. Because this year's ending inventory is next year's beginning inventory, an error in ending inventory misstates income in both years; [Accounting Changes and Error Corrections](../special-topics-and-transactions/accounting-changes-and-error-corrections.md) shows how to correct one.

<Picture name="tent-count" />

Under a perpetual system, the general ledger balance should agree with the inventory subledger, and both should agree with the physical count. Differences point to specific problems: goods received but not yet recorded, cutoff errors at year-end (often involving FOB terms or consigned goods), pricing errors, or **shrinkage** from theft, breakage, or spoilage. Correct recording errors where they occurred. Shrinkage that is confirmed by the count is written off, usually to cost of goods sold. If Kodiak Partners' perpetual records show \$52,000 of inventory but the count supports only \$50,500, and the difference is shrinkage, Kodiak records:

```journal
Dr. Cost of goods sold[x]    1,500
    Cr. Inventory[a]         1,500
```

<RealExample logos="target" title="An estimate first, and the count later">

A large company cannot wait for a count to learn that goods are missing. Target estimates its shrinkage, which it calls shrink, during the year. The estimate "is based on historical losses and is adjusted to reflect results of actual physical inventory counts" ([Form 10-K for 2025](https://corporate.target.com/investors/annual/2025-annual-report/10-k-report/10-k-part-ii/item-7-management-s-discussion-and-analysis-of-financial-condition-and-results-of-operations)). It matters to profit: Target says that a 10% rise in the year-end reserve would have added about \$110 million to its cost of sales.

</RealExample>

All of this rests on an honest count, since the books are corrected to it. Every dollar of ending inventory that is not really there is a dollar missing from cost of goods sold, so it adds a dollar to the year's profit.

<Picture name="old-tv-shop" />

Crazy Eddie, a chain of electronics stores in the 1980s, shows what can go wrong. When it counted its inventory on March 2, 1986, count sheets or inventory tickets were falsified, and inventory was overstated by about \$10 million. Its founder admitted this in pleading guilty in a criminal case, and said that the main purpose was to raise the price of the company's stock ([SEC Litigation Release No. 15251](https://www.sec.gov/files/litigation/litreleases/lr15251.txt)).

For reference, the basic perpetual entries are a purchase (debit Inventory, credit Accounts Payable) and, for each sale, two entries: one recording the revenue and receivable at the selling price, and one moving the cost of the goods from Inventory to Cost of Goods Sold.

[Exercise 3 in Reconciling Inventory, PP&E, and Payables](../reconciliations/reconciling-inventory-ppe-and-payables.md#exercise-3-kodiak-partners-inventory) works a full year-end reconciliation of the general ledger, the perpetual records, and the physical count, with goods in transit, consigned goods, a cutoff error, and shrinkage, and ends with the corrected rollforward and adjusting entries.

<MultipleChoice id="MCQ-FAR-00225">

Bear Co. uses a periodic inventory system. Its December 31, Year 1, physical count left out goods costing \$15,000, and the error was never discovered. Its December 31, Year 2, count was correct. Ignoring income taxes, what was the effect on net income for Year 1 and Year 2, respectively?

- Overstated; understated
  > This runs both effects the wrong way, as if goods had been counted twice. Leaving goods out of the count understates ending inventory, which overstates cost of goods sold.
- Understated; no effect
  > This misses that Year 1's ending inventory is Year 2's beginning inventory. The understated beginning inventory understates Year 2 cost of goods sold.
- Understated; understated
  > This carries the Year 1 effect forward in the same direction. In Year 2 the error sits in beginning inventory, where it lowers cost of goods sold and raises net income.
- [o] Understated; overstated
  > Year 1 cost of goods sold is \$15,000 too high, so Year 1 net income is too low. The same \$15,000 makes Year 2 beginning inventory, and so Year 2 cost of goods sold, too low, so Year 2 net income is too high.

Cost of goods sold is beginning inventory plus purchases less ending inventory. Leaving \$15,000 out of the Year 1 count understates ending inventory, overstates Year 1 cost of goods sold, and understates Year 1 net income by \$15,000. In Year 2 the same \$15,000 understates beginning inventory and cost of goods sold, so Year 2 net income is overstated by \$15,000. The error counterbalances: retained earnings are correct at December 31, Year 2.

```drawing
id: FIG-FAR-00380
# One mistake, two years, opposite signs
text: A table. Beginning inventory, Year 1: Correct; Year 2: $15,000 too low. Ending inventory, Year 1: $15,000 too low; Year 2: Correct. Cost of goods sold, Year 1: $15,000 too high; Year 2: $15,000 too low. Net income, Year 1: $15,000 too low; Year 2: $15,000 too high.
table | Year 1 | Year 2
- Beginning inventory | Correct | $15,000 too low
- Ending inventory | $15,000 too low | Correct
- Cost of goods sold | $15,000 too high | $15,000 too low
- (total) Net income | __$15,000 too low__ | __$15,000 too high__
[phone]
table Off by $15,000 | Year 1 | Year 2
- Beginning inventory | Correct | Too low
- Ending inventory | Too low | Correct
- Cost of goods sold | Too high | Too low
- (total) Net income | __Too low__ | __Too high__
```

</MultipleChoice>

### Periodic Inventory Entries {/* #periodic-inventory-entries */}

Under a **periodic** system, purchases and related adjustments go to temporary accounts during the period rather than to the Inventory account. Suppose Bear Co. uses a periodic system (gross method) with beginning inventory of \$40,000. During Year 1, Bear buys merchandise of \$200,000 on account (terms 2/10, n/30), pays \$5,000 of freight-in, and pays the invoice within the discount period for a \$4,000 purchase discount:

```journal
Dr. Purchases[x] 200,000
    Cr. Accounts payable[l] 200,000
```

```journal
Dr. Freight-in[x] 5,000
    Cr. Cash[a] 5,000
```

```journal
Dr. Accounts payable[l] 200,000
    Cr. Purchase discounts[cx] 4,000
    Cr. Cash[a] 196,000
```

At year-end, a physical count shows ending inventory of \$51,000. Bear closes beginning inventory and the temporary purchase accounts, records ending inventory, and records cost of goods sold of \$190,000 (\$40,000 + \$200,000 + \$5,000 - \$4,000 - \$51,000):

```journal
Dec 31, Year 1
Dr. Inventory (ending)[a] 51,000
Dr. Purchase discounts[cx] 4,000
Dr. Cost of goods sold[x] 190,000
    Cr. Inventory (beginning)[a] 40,000
    Cr. Purchases[x] 200,000
    Cr. Freight-in[x] 5,000
```

### Offsetting Cutoff Errors {/* #offsetting-cutoff-errors */}

Not every year-end cutoff error changes net income. Under a periodic system, suppose Bear Co. buys \$12,000 of goods shipped FOB shipping point on December 30, Year 1, that are still in transit at year-end. Bear forgets to record the purchase in Year 1 **and** omits the goods from its December 31, Year 1, ending inventory count, recording the invoice in January, Year 2, when the truck arrives.

Because cost of goods sold is $\text{Beginning inventory} + \text{Purchases} - \text{Ending inventory}$, understating both Purchases and Ending inventory by \$12,000 cancels out:

- **Year 1 cost of goods sold and net income:** **no effect** (-\$12,000 in purchases minus -\$12,000 in ending inventory = \$0).
- **December 31, Year 1, balance sheet:** both **Inventory** and **Accounts payable** are **understated by \$12,000** (working capital is unchanged, though the current ratio is distorted whenever it is not 1:1).
- **Year 2 cost of goods sold and net income:** **no effect** (Year 2 beginning inventory is understated by \$12,000 while Year 2 purchases are overstated by \$12,000, so the two errors cancel again).

## Review Questions {/* #review-questions */}

These questions review the whole chapter. Some combine rules from more than one section.

<MultipleChoice id="MCQ-FAR-00226">

In December, Year 2, Panda Industries shipped 100 tents that cost it \$180 each to Grizzly Inc., which sells them on consignment for Panda at \$300 each and keeps a 15% commission. Panda paid \$900 to ship the tents to Grizzly. By December 31, Year 2, Grizzly had sold 40 of the tents. What amount should Panda report as inventory on consignment in its December 31, Year 2, balance sheet?

- \$0
  > This leaves the tents out because they are in Grizzly's store. A consignor keeps title until the consignee sells the goods, so the 60 unsold tents are still Panda's inventory.
- \$7,560
  > This keeps the 40 tents Grizzly sold (40 × \$189). Those tents now belong to Grizzly's customers, and their cost goes to Panda's cost of goods sold; the 60 unsold tents remain in inventory.
- \$10,800
  > This leaves out the freight (60 × \$180). Shipping the tents to Grizzly brings them to the place where they will be sold, so the \$540 of freight on the 60 tents on hand is part of their cost.
- [o] \$11,340
  > The 60 unsold tents at their \$180 cost plus their share of the freight, \$9 a tent: 60 × \$189.

A consignor keeps title to consigned goods until the consignee sells them, so the 60 tents still at Grizzly are Panda's inventory. The freight to deliver them to Grizzly, where they will be sold, is a cost of bringing them to a saleable location: \$900 ÷ 100 = \$9 a tent. Inventory on consignment is 60 × (\$180 + \$9) = \$11,340. The cost of the 40 tents sold, \$7,560, goes to cost of goods sold, and the selling price and commission affect Panda's revenue and selling expense, not its inventory.

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00227">

Grizzly Inc. uses a periodic inventory system and the weighted-average method. Its records for Year 2 show:

| Date | Transaction | Units | Unit cost |
|---|---|---:|---:|
| Jan. 1 | Beginning inventory | 400 | \$5 |
| Mar. 12 | Purchase | 600 | 6 |
| Sep. 20 | Purchase | 1,000 | 7 |

Grizzly sold 1,500 units during Year 2 at \$12 each. What amount should Grizzly report as cost of goods sold for Year 2?

- \$9,000
  > This uses a simple average of the three unit costs (1,500 × \$6). A weighted average weights each cost by its units, which gives \$6.30 here.
- \$9,100
  > This is FIFO, which sends the oldest costs to cost of goods sold first: 400 units at \$5, 600 at \$6, and 500 at \$7 (\$2,000 + \$3,600 + \$3,500).
- [o] \$9,450
  > Goods available cost \$12,600 for 2,000 units, a weighted-average cost of \$6.30, and 1,500 units were sold (1,500 × \$6.30).
- \$10,000
  > This is LIFO, which sends the newest costs to cost of goods sold first: 1,000 units at \$7 and 500 at \$6 (\$7,000 + \$3,000).

Goods available for sale are 400 × \$5 + 600 × \$6 + 1,000 × \$7 = \$2,000 + \$3,600 + \$7,000 = \$12,600 for 2,000 units. The periodic weighted-average cost is \$12,600 ÷ 2,000 = \$6.30 a unit, so cost of goods sold is 1,500 × \$6.30 = \$9,450, and the 500 units on hand are \$3,150.

```drawing
id: FIG-FAR-00382
# One average for the whole year
text: A bar. Everything that was available: 2,000 units for $12,600: $9,450 (1,500 sold, at $6.30) and $3,150 (500 on hand, at $6.30).
stack max=12600 Everything that was available: 2,000 units for $12,600
- green 9450 $9,450 ;; 1,500 sold, at $6.30
- gray 3150 $3,150 ;; 500 on hand, at $6.30
```

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00228">

Bear Co. uses LIFO and discloses its LIFO reserve, the difference between its inventory at FIFO and at LIFO. Its records show:

| | January 1, Year 2 | December 31, Year 2 |
|---|---:|---:|
| Inventory at LIFO | \$200,000 | \$230,000 |
| LIFO reserve | 40,000 | 55,000 |

Bear's sales for Year 2 were \$1,400,000, and its cost of goods sold under LIFO was \$900,000. What would Bear's cost of goods sold for Year 2 have been under FIFO?

- \$845,000
  > This subtracts the whole \$55,000 ending reserve (\$900,000 - \$55,000). The reserve is the cumulative difference since Bear adopted LIFO; only the \$15,000 increase in it arose in Year 2.
- [o] \$885,000
  > LIFO cost of goods sold less the \$15,000 increase in the LIFO reserve (\$55,000 - \$40,000). FIFO inventory grew \$15,000 more during the year than LIFO inventory did (\$45,000 against \$30,000), so \$15,000 less cost flows to cost of goods sold.
- \$900,000
  > This assumes the cost flow method changes only the balance sheet. Purchases are the same under either method, so a difference in inventory also changes cost of goods sold.
- \$915,000
  > This adds the \$15,000 increase in the reserve instead of subtracting it (\$900,000 + \$15,000). A growing reserve means more cost stays in FIFO inventory, so FIFO cost of goods sold is lower.

Purchases are the same under either method: \$900,000 + \$230,000 - \$200,000 = \$930,000. FIFO inventory is LIFO inventory plus the reserve: \$240,000 at January 1 and \$285,000 at December 31. FIFO cost of goods sold is \$240,000 + \$930,000 - \$285,000 = \$885,000, which is LIFO cost of goods sold less the \$15,000 increase in the reserve.

```drawing
id: FIG-FAR-00383
# The reserve grew by what LIFO charged on top
text: Bars to compare. January 1: FIFO inventory of $240,000: $200,000 (LIFO) and $40,000 (reserve). December 31: FIFO inventory of $285,000: $230,000 (LIFO) and $55,000 (reserve, up $15,000).
stack max=285000 January 1: FIFO inventory of $240,000
- gray 200000 $200,000 ;; LIFO
- green 40000 $40,000 ;; Reserve
stack max=285000 December 31: FIFO inventory of $285,000
- gray 230000 $230,000 ;; LIFO
- green 55000 $55,000 ;; Reserve, up __$15,000__
```

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00229">

Polar Co. uses a periodic inventory system and FIFO for its only product. Its records for Year 2 show:

| Date | Transaction | Units | Unit cost |
|---|---|---:|---:|
| Jan. 1 | Beginning inventory | 200 | \$20 |
| Apr. 8 | Purchase | 300 | 22 |
| Sep. 15 | Purchase | 500 | 25 |

Polar sold 700 units in Year 2. At December 31, Year 2, each unit had an estimated selling price of \$26, costs to sell of \$3, a replacement cost of \$21, and a normal profit margin of \$4. What amount should Polar report as inventory in its December 31, Year 2, balance sheet?

- \$5,700
  > This subtracts the normal profit margin from NRV (\$23 - \$4 = \$19 a unit, times 300). That is the floor in the lower of cost or market rule; lower of cost and NRV has no floor.
- \$6,200
  > This costs the 300 units at LIFO (200 at \$20 and 100 at \$22). Polar uses FIFO, so the units on hand are the last ones bought, at \$25.
- \$6,300
  > This uses replacement cost (300 × \$21), which is market under the lower of cost or market rule. That rule applies only to LIFO and the retail method; Polar uses FIFO, so it compares cost with NRV.
- [o] \$6,900
  > FIFO cost of the 300 units on hand is \$7,500 (300 × \$25), and NRV is \$6,900 (300 × \$23), the lower of the two.

Under periodic FIFO, the 300 units on hand are the last ones bought, at \$25 each: \$7,500. NRV is the selling price less the costs to sell, \$26 - \$3 = \$23 a unit, or \$6,900. Because NRV is below cost, Polar writes the inventory down by \$600 to \$6,900. Replacement cost and the normal profit margin matter only under lower of cost or market.

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00230">

On May 31, Year 2, a fire destroyed all of the inventory in Bear Co.'s warehouse. Bear's records for January 1 through May 31, Year 2, show:

| Item | Amount |
|---|---:|
| Inventory, January 1, Year 2 | \$50,000 |
| Purchases | 210,000 |
| Net sales | 260,000 |

Purchases include \$12,000 of goods shipped to Bear FOB shipping point on May 28, which were in transit on May 31 and arrived on June 3. Bear's gross profit has averaged 25% of net sales. Using the gross profit method, what is the estimated cost of the inventory destroyed by the fire?

- [o] \$53,000
  > Estimated inventory at May 31 is \$65,000 (\$260,000 of goods available less cost of goods sold of \$195,000, which is \$260,000 × 75%), and \$12,000 of it was in transit, not in the warehouse.
- \$65,000
  > This is the estimate of all the inventory Bear owned on May 31, including the \$12,000 in transit. Those goods were not in the warehouse, so they were not destroyed.
- \$77,000
  > This adds the \$12,000 of goods in transit to the estimate, as goods Bear owns (\$65,000 + \$12,000). They are already in purchases, and because they were not in the warehouse, they are subtracted from the loss, not added.
- \$183,000
  > This treats the 25% gross profit rate as the cost of goods sold rate (\$260,000 × 25% = \$65,000), leaving \$260,000 - \$65,000 - \$12,000. Cost of goods sold is 75% of net sales.

Goods available for sale are \$50,000 + \$210,000 = \$260,000. With a 25% gross profit on sales, cost of goods sold is 75% of net sales: \$260,000 × 75% = \$195,000. Estimated inventory owned at May 31 is \$260,000 - \$195,000 = \$65,000. That includes the \$12,000 of goods in transit, which Bear owned under FOB shipping point terms but which were not in the warehouse, so the inventory destroyed is \$65,000 - \$12,000 = \$53,000.

```drawing
id: FIG-FAR-00385
# Goods on the road did not burn
text: A running total: Goods available, $260,000; estimated cost of sales, minus $195,000; still in transit, minus $12,000; destroyed, $53,000.
bridge h=360 $
- (start) Goods // available | 260000
- Estimated // cost of sales | -195000
- Still in // transit | -12000
- (total) Destroyed | 53000
[phone]
table | Amount
- Goods available | $260,000
- Estimated cost of sales | (195,000)
- Still in transit | (12,000)
- (total) Destroyed | $53,000
```

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00231">

At December 31, Year 2, Kodiak Partners' perpetual records showed inventory of \$84,000, but its physical count found goods costing \$80,500. The count included goods costing \$1,500 received on December 30 but not yet recorded; the rest of the difference was shrinkage. What amounts should Kodiak report as inventory in its December 31, Year 2, balance sheet and record as inventory shrinkage, respectively?

- [o] \$80,500; \$5,000
  > The count, which already includes the \$1,500 receipt, is the correct inventory. Once the receipt is recorded, the records show \$85,500 (\$84,000 + \$1,500), so goods costing \$5,000 (\$85,500 - \$80,500) are missing.
- \$82,000; \$2,000
  > This treats the receipt as recorded in the perpetual records but missing from the count, adding it to the count (\$80,500 + \$1,500) and comparing that with the \$84,000 of records. It is the other way around: the goods were counted, but their receipt was never recorded.
- \$82,000; \$3,500
  > This adds the \$1,500 receipt to the count, although the count already includes it, so the goods are counted twice: \$80,500 + \$1,500 = \$82,000, against corrected records of \$85,500.
- \$84,000; \$0
  > This accepts the perpetual records. The count shows what is actually on hand, and the records are corrected to agree with it.

First record the unrecorded receipt, which brings the perpetual records to \$85,500. The count of \$80,500 already includes those goods, so it is the correct inventory, and the remaining \$5,000 difference is shrinkage, written off to cost of goods sold:

```journal
Dec 31, Year 2
Dr. Inventory[a] 1,500
    Cr. Accounts payable[l] 1,500
```

```journal
Dec 31, Year 2
Dr. Cost of goods sold[x] 5,000
    Cr. Inventory[a] 5,000
```

</MultipleChoice>
