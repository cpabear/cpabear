---
number: 1.4
title: One wrong price, // five modules
subtitle: How far a mistake travels, and where to stop it
bear: bicycle
spoken: shine
---

## Two keys the wrong way around (hook)

```screen
# One system that __@ti1 everybody shares__
[left 38]
image shared-big-table 1:1 w=470
[right]
big @er __@er2* Enterprise resource planning__ (ERP)
list plain
- @er3 Type it once, and __@er4 everybody has it__
- @er5 So one mistake __@er6=yellow goes everywhere too__
--- @look
# A price list, and __@ti2=yellow one typed order__
[left 48]
doc Price list ;; Grizzly Inc.
- @p1 Trail tent, each | __@p2 $250__
[right]
doc Sales order 5118 ;; For Polar Inc.
- @o1 Trail tents | __@o2 40__
- @o1+0.4 Price of each | __@see=yellow* $205__
- @o3 Total | __@o4 $8,200__
- @o5 It should say | __@o6* $10,000__
[full]
text @box One box, on one screen. __@box2 How many places are wrong?__
```

Most companies run on one big system that [ti1] sales, inventory, and accounting all share. [er] It's called an [er2] enterprise resource planning system, or ERP. [er3] The good part is that you type something once, and [er4] everybody has it. [er5] The bad part is that one mistake [er6] gets everywhere too. [pause 0.8] [look] Look at these two for a second. [p1] Grizzly Inc. sells a tent for [p2] $250. [o1] Polar orders [o2] 40 of them. A clerk [ti2] types it in, and presses save. [pause 1.5] The clerk typed [see] $205. It's an easy mistake, with two digits the wrong way around. [o3] So the order says [o4] $8,200, [o5] and it should say [o6] $10,000. [box] That's one box on one screen. By the time the clerk picks up a coffee, [box2] how many places are wrong? [title] In this video, we'll [river] follow that price through five parts of Grizzly's system, and see [agree] where somebody could've stopped it.

## One set of records (hub)

```screen
# Before, each department had __@ti1 its own program__
svg h=420
<g data-at="sales" data-fx="fade"><picture name="gear-shop" x="140" y="190" width="190" height="190" /></g><text x="140" y="256" text-anchor="middle" font-weight="500" data-at="sales">Sales</text>
<g data-at="inv" data-fx="fade"><picture name="warehouse" x="465" y="190" width="190" height="190" /></g><text x="465" y="256" text-anchor="middle" font-weight="500" data-at="inv">Inventory</text>
<g data-at="inv" data-fx="fade"><icon name="keyboard" x="303" y="90" size="76" class="gray" /></g>
<g data-at="ar" data-fx="fade"><picture name="invoice" x="790" y="190" width="190" height="190" /></g><text x="790" y="256" text-anchor="middle" font-weight="500" data-at="ar">Receivables</text>
<g data-at="ar" data-fx="fade"><icon name="keyboard" x="628" y="90" size="76" class="gray" /></g>
<g data-at="gl" data-fx="fade"><picture name="ledger" x="1115" y="190" width="190" height="190" /></g><text x="1115" y="256" text-anchor="middle" font-weight="500" data-at="gl">General ledger</text>
<g data-at="gl" data-fx="fade"><icon name="keyboard" x="953" y="90" size="76" class="gray" /></g>
<g data-at="mgt" data-fx="fade"><picture name="bar-chart" x="1440" y="190" width="190" height="190" /></g><text x="1440" y="256" text-anchor="middle" font-weight="500" data-at="mgt">Management</text><text x="1440" y="300" text-anchor="middle" font-weight="500" data-at="mgt">accounting</text>
<g data-at="mgt" data-fx="fade"><icon name="keyboard" x="1278" y="90" size="76" class="gray" /></g>
<text x="790" y="400" class="ax" text-anchor="middle" data-at="again" hl="again">Every keyboard: somebody types the order again</text>
--- @erp0
# An ERP puts them all __@ti2* on one database__
svg h=520
<path d="M140 312V400" stroke="var(--tint)" stroke-width="34" data-at="erp" data-fx="fade" />
<picture name="gear-shop" x="140" y="176" width="176" height="176" /><text x="140" y="240" text-anchor="middle" font-weight="500" hl="mod">Sales</text>
<path d="M465 312V400" stroke="var(--tint)" stroke-width="34" data-at="erp" data-fx="fade" />
<picture name="warehouse" x="465" y="176" width="176" height="176" /><text x="465" y="240" text-anchor="middle" font-weight="500" hl="mod">Inventory</text>
<path d="M790 312V400" stroke="var(--tint)" stroke-width="34" data-at="erp" data-fx="fade" />
<picture name="invoice" x="790" y="176" width="176" height="176" /><text x="790" y="240" text-anchor="middle" font-weight="500" hl="mod">Receivables</text>
<path d="M1115 312V400" stroke="var(--tint)" stroke-width="34" data-at="erp" data-fx="fade" />
<picture name="ledger" x="1115" y="176" width="176" height="176" /><text x="1115" y="240" text-anchor="middle" font-weight="500" hl="mod">General ledger</text>
<path d="M1440 312V400" stroke="var(--tint)" stroke-width="34" data-at="erp" data-fx="fade" />
<picture name="bar-chart" x="1440" y="176" width="176" height="176" /><text x="1440" y="240" text-anchor="middle" font-weight="500" hl="mod">Management</text><text x="1440" y="284" text-anchor="middle" font-weight="500" hl="mod">accounting</text>
<g data-at="erp" data-fx="fade"><rect x="0" y="392" width="1580" height="120" rx="8" fill="var(--tint)" /><icon name="database" x="560" y="414" size="76" class="green" /><text x="622" y="468" font-weight="500">One shared database</text></g>
--- @once
# Typed once, so __@two=yellow* nobody looks twice__
buckets h=210
- @once1 ![keyboard] What you gain ;; @fast It is __@fast2 faster, with no // mistakes from typing it again__
- @lose ![magnifier] What you lose ;; A chance that __@lose2 somebody // stops and asks about $205__
```

Years ago, each department had [ti1] its own program. [sales] Sales would take the order. [inv] Then somebody would type it again for the warehouse, [ar] and again for the invoice, [gl] [again] and again for the ledger, [mgt] and again for management accounting, which reports the margins. [erp0] An enterprise resource planning system, or ERP, puts them all [erp] [ti2] on one database. Each part is called [mod] a module, and they all use the same records. So [once] [once1] you type it once, and everybody has it. [fast] It's faster, and [fast2] you lose all those typing mistakes. [lose] But you lose something else too. Every time that somebody typed the order again, there was a chance that [lose2] they'd stop and say, wait, $205? Now nobody types it again, so [two] nobody looks twice.

## The accounting side of it (ais)

```screen
# The accounting part has __@ti1 a name too__
[left 38]
image transactions-funnel-to-books 1:1 w=450
[right]
big @ais __@ais2* Accounting information system__ (AIS)
list plain
- @d1 It __@d1b collects, records, stores, and processes__ // the financial data
- @d2 It can be __@d2b modules of the ERP__, // or __@d2c a program of its own__
--- @np
# Nine processes, and __@p9b* they all end in the ledger__
svg h=410
<rect x="10" y="6" width="356" height="100" rx="8" fill="var(--building)" /><text x="188" y="71" text-anchor="middle" hl="p1">Sales</text>
<rect x="412" y="6" width="356" height="100" rx="8" fill="var(--building)" /><text x="590" y="71" text-anchor="middle" hl="p2">Cash collections</text>
<rect x="814" y="6" width="356" height="100" rx="8" fill="var(--building)" /><text x="992" y="71" text-anchor="middle" hl="p3">Purchasing</text>
<rect x="1216" y="6" width="356" height="100" rx="8" fill="var(--building)" /><text x="1394" y="71" text-anchor="middle" hl="p4">Disbursements</text>
<rect x="10" y="136" width="356" height="100" rx="8" fill="var(--building)" /><text x="188" y="201" text-anchor="middle" hl="p5">HR and payroll</text>
<rect x="412" y="136" width="356" height="100" rx="8" fill="var(--building)" /><text x="590" y="201" text-anchor="middle" hl="p6">Production</text>
<rect x="814" y="136" width="356" height="100" rx="8" fill="var(--building)" /><text x="992" y="201" text-anchor="middle" hl="p7">Treasury</text>
<rect x="1216" y="136" width="356" height="100" rx="8" fill="var(--building)" /><text x="1394" y="201" text-anchor="middle" hl="p8">Fixed assets</text>
<rect x="10" y="290" width="1562" height="110" rx="8" fill="var(--tint)" data-at="p9" data-fx="fade" /><text x="790" y="360" text-anchor="middle" font-weight="500" data-at="p9">General ledger and reporting</text>
<path d="M188 236V290" stroke="var(--building)" stroke-width="20" data-at="p9" data-fx="fade" />
<path d="M590 236V290" stroke="var(--building)" stroke-width="20" data-at="p9" data-fx="fade" />
<path d="M992 236V290" stroke="var(--building)" stroke-width="20" data-at="p9" data-fx="fade" />
<path d="M1394 236V290" stroke="var(--building)" stroke-width="20" data-at="p9" data-fx="fade" />
```

There's a second name to know. [ais] The [ais2] accounting information system, or AIS, is [ti1] the part that works with the money. [d1] It [d1b] collects, records, stores, and processes the financial data. [d2] It can be [d2b] a few modules of the ERP, or [d2c] a program of its own. [np] It covers nine processes. [p1] Sales, and [p2] the cash that customers pay. [p3] Purchasing, and [p4] the cash that goes out to vendors. [p5] Human resources and payroll, [p6] production, [p7] treasury, and [p8] fixed assets. [p9] And they all end in the ninth one, [p9b] the general ledger and the reports.

## Follow the price (river)

```screen
# Inventory counts tents, so __@ti1 it is right__
svg h=500
<path d="M220 250C360 250 360 95 490 95" fill="none" stroke="var(--building)" stroke-width="40" data-at="inv" data-fx="draw" data-d="1.3" pathLength="1000" stroke-dasharray="1000 1000" />




<g data-at="save" data-fx="fade"><picture name="gear-shop" x="110" y="315" width="140" height="140" /></g><text x="110" y="368" text-anchor="middle" font-weight="500" data-at="save">Sales</text>
<text x="110" y="416" text-anchor="middle" data-at="save">40 at $205</text>
<g data-at="inv" data-fx="fade"><picture name="warehouse" x="605" y="160" width="140" height="140" /></g><text x="605" y="213" text-anchor="middle" font-weight="500" data-at="inv">Inventory</text>
<text x="605" y="261" text-anchor="middle" data-at="inv" hl="inv2">40 tents out</text>
<text x="605" y="307" text-anchor="middle" data-at="cst" hl="cst">They cost $6,000</text>
--- @ar
# Receivables: __@ti2=yellow the invoice is wrong__
svg h=625
<path d="M220 250C360 250 360 95 490 95" fill="none" stroke="var(--building)" stroke-width="40" />

<path d="M220 250C360 250 360 405 490 405" fill="none" stroke="var(--marker)" stroke-width="40" data-at="ar" data-fx="draw" data-d="1.3" pathLength="1000" stroke-dasharray="1000 1000" />


<g><picture name="gear-shop" x="110" y="315" width="140" height="140" /></g><text x="110" y="368" text-anchor="middle" font-weight="500">Sales</text>
<text x="110" y="416" text-anchor="middle">40 at $205</text>
<g><picture name="warehouse" x="605" y="160" width="140" height="140" /></g><text x="605" y="213" text-anchor="middle" font-weight="500">Inventory</text>
<text x="605" y="261" text-anchor="middle">40 tents out</text>
<text x="605" y="307" text-anchor="middle">They cost $6,000</text>
<g data-at="ar" data-fx="fade"><picture name="invoice" x="605" y="470" width="140" height="140" /></g><text x="605" y="523" text-anchor="middle" font-weight="500" data-at="ar">Receivables</text>
<text x="605" y="571" text-anchor="middle" data-at="ar" hl="ar2=yellow">$8,200</text>
<rect x="0" y="8" width="34" height="34" rx="4" fill="var(--marker)" /><text x="50" y="38" class="ax">The wrong price</text>
--- @gl
# The ledger balances, and __@ti3=yellow it is still wrong__
svg h=625
<path d="M220 250C360 250 360 95 490 95" fill="none" stroke="var(--building)" stroke-width="40" />
<path d="M720 95C880 95 870 250 990 250" fill="none" stroke="var(--building)" stroke-width="40" data-at="gl2" data-fx="draw" data-d="1.3" pathLength="1000" stroke-dasharray="1000 1000" />
<path d="M220 250C360 250 360 405 490 405" fill="none" stroke="var(--marker)" stroke-width="40" />
<path d="M720 405C880 405 870 250 990 250" fill="none" stroke="var(--marker)" stroke-width="40" data-at="gl2" data-fx="draw" data-d="1.3" pathLength="1000" stroke-dasharray="1000 1000" />

<g><picture name="gear-shop" x="110" y="315" width="140" height="140" /></g><text x="110" y="368" text-anchor="middle" font-weight="500">Sales</text>
<text x="110" y="416" text-anchor="middle">40 at $205</text>
<g><picture name="warehouse" x="605" y="160" width="140" height="140" /></g><text x="605" y="213" text-anchor="middle" font-weight="500">Inventory</text>
<text x="605" y="261" text-anchor="middle">40 tents out</text>
<text x="605" y="307" text-anchor="middle">They cost $6,000</text>
<g><picture name="invoice" x="605" y="470" width="140" height="140" /></g><text x="605" y="523" text-anchor="middle" font-weight="500">Receivables</text>
<text x="605" y="571" text-anchor="middle">$8,200</text>
<g data-at="gl2" data-fx="fade"><picture name="ledger" x="1100" y="315" width="140" height="140" /></g><text x="1100" y="368" text-anchor="middle" font-weight="500" data-at="gl2">General ledger</text>
<text x="1100" y="416" text-anchor="middle" data-at="gl2" hl="gl3=yellow">$8,200 of sales</text>
<rect x="0" y="8" width="34" height="34" rx="4" fill="var(--marker)" /><text x="50" y="38" class="ax">The wrong price</text>
--- @mgt
# The managers read __@ti4=yellow the wrong margin__
svg h=625
<path d="M220 250C360 250 360 95 490 95" fill="none" stroke="var(--building)" stroke-width="40" />
<path d="M720 95C880 95 870 250 990 250" fill="none" stroke="var(--building)" stroke-width="40" />
<path d="M220 250C360 250 360 405 490 405" fill="none" stroke="var(--marker)" stroke-width="40" />
<path d="M720 405C880 405 870 250 990 250" fill="none" stroke="var(--marker)" stroke-width="40" />
<path d="M1210 250H1370" fill="none" stroke="var(--marker)" stroke-width="40" data-at="mgt" data-fx="draw" data-d="1.3" pathLength="1000" stroke-dasharray="1000 1000" />
<g><picture name="gear-shop" x="110" y="315" width="140" height="140" /></g><text x="110" y="368" text-anchor="middle" font-weight="500">Sales</text>
<text x="110" y="416" text-anchor="middle">40 at $205</text>
<g><picture name="warehouse" x="605" y="160" width="140" height="140" /></g><text x="605" y="213" text-anchor="middle" font-weight="500">Inventory</text>
<text x="605" y="261" text-anchor="middle">40 tents out</text>
<text x="605" y="307" text-anchor="middle">They cost $6,000</text>
<g><picture name="invoice" x="605" y="470" width="140" height="140" /></g><text x="605" y="523" text-anchor="middle" font-weight="500">Receivables</text>
<text x="605" y="571" text-anchor="middle">$8,200</text>
<g><picture name="ledger" x="1100" y="315" width="140" height="140" /></g><text x="1100" y="368" text-anchor="middle" font-weight="500">General ledger</text>
<text x="1100" y="416" text-anchor="middle">$8,200 of sales</text>
<g data-at="mgt" data-fx="fade"><picture name="bar-chart" x="1470" y="315" width="140" height="140" /></g><text x="1470" y="368" text-anchor="middle" font-weight="500" data-at="mgt">Margin report</text>
<text x="1470" y="416" text-anchor="middle" data-at="mgt" hl="mgt1=yellow">$2,200</text>
<text x="1470" y="462" text-anchor="middle" data-at="mgt2" hl="mgt2">Not $4,000</text>
<rect x="0" y="8" width="34" height="34" rx="4" fill="var(--marker)" /><text x="50" y="38" class="ax">The wrong price</text>
--- @four
# Five modules, and __@ti5=yellow four of them are wrong__
svg h=625
<path d="M220 250C360 250 360 95 490 95" fill="none" stroke="var(--building)" stroke-width="40" />
<path d="M720 95C880 95 870 250 990 250" fill="none" stroke="var(--building)" stroke-width="40" />
<path d="M220 250C360 250 360 405 490 405" fill="none" stroke="var(--marker)" stroke-width="40" />
<path d="M720 405C880 405 870 250 990 250" fill="none" stroke="var(--marker)" stroke-width="40" />
<path d="M1210 250H1370" fill="none" stroke="var(--marker)" stroke-width="40" />
<g><picture name="gear-shop" x="110" y="315" width="140" height="140" /></g><text x="110" y="368" text-anchor="middle" font-weight="500">Sales</text>
<text x="110" y="416" text-anchor="middle">40 at $205</text>
<g data-at="four+0.00" data-fx="fade" data-hide="1"><circle cx="184" cy="198" r="26" fill="var(--quiet)" /><path d="M174 188l20 20M194 188l-20 20" stroke="#ffffff" stroke-width="5" stroke-linecap="round" /></g>
<g><picture name="warehouse" x="605" y="160" width="140" height="140" /></g><text x="605" y="213" text-anchor="middle" font-weight="500">Inventory</text>
<text x="605" y="261" text-anchor="middle">40 tents out</text>
<text x="605" y="307" text-anchor="middle">They cost $6,000</text>
<g><picture name="invoice" x="605" y="470" width="140" height="140" /></g><text x="605" y="523" text-anchor="middle" font-weight="500">Receivables</text>
<text x="605" y="571" text-anchor="middle">$8,200</text>
<g data-at="four+0.35" data-fx="fade" data-hide="1"><circle cx="679" cy="353" r="26" fill="var(--quiet)" /><path d="M669 343l20 20M689 343l-20 20" stroke="#ffffff" stroke-width="5" stroke-linecap="round" /></g>
<g><picture name="ledger" x="1100" y="315" width="140" height="140" /></g><text x="1100" y="368" text-anchor="middle" font-weight="500">General ledger</text>
<text x="1100" y="416" text-anchor="middle">$8,200 of sales</text>
<g data-at="four+0.70" data-fx="fade" data-hide="1"><circle cx="1174" cy="198" r="26" fill="var(--quiet)" /><path d="M1164 188l20 20M1184 188l-20 20" stroke="#ffffff" stroke-width="5" stroke-linecap="round" /></g>
<g><picture name="bar-chart" x="1470" y="315" width="140" height="140" /></g><text x="1470" y="368" text-anchor="middle" font-weight="500">Margin report</text>
<text x="1470" y="416" text-anchor="middle">$2,200</text>
<text x="1470" y="462" text-anchor="middle">Not $4,000</text>
<g data-at="four+1.05" data-fx="fade" data-hide="1"><circle cx="1544" cy="198" r="26" fill="var(--quiet)" /><path d="M1534 188l20 20M1554 188l-20 20" stroke="#ffffff" stroke-width="5" stroke-linecap="round" /></g>
<rect x="0" y="8" width="34" height="34" rx="4" fill="var(--marker)" /><text x="50" y="38" class="ax">The wrong price</text>
```

[save] So the clerk presses save, and the order starts to move. [inv] First, it goes to inventory. [inv2] Forty tents leave the warehouse, and [ti1] that's right. Inventory counts tents. It doesn't care what they sold for. So the cost of those tents is right too. [cst] It's $6,000. [ar] The other way, it goes to receivables. Polar gets [ti2] an invoice for [ar2] $8,200. That one's wrong. [gl] Both of them end up in [gl2] the general ledger. The sale posts at [gl3] $8,200, and so does the receivable. The debits equal the credits, so [ti3] nothing looks strange. [mgt] And then it's in [ti4] the report that the managers read. It says that they made [mgt1] $2,200 on this order, and it should've been [mgt2] $4,000. [four] So we've got five modules, and [ti5] the number is wrong in four of them. It took about a second.

## They all agree (agree)

```screen
# They all agree, and they are __@ti1=yellow* all wrong__
[left 62]
table Where you look | Amount
- @a1 Sales order | __@a1b $8,200__
- @a2 Invoice | __@a2b $8,200__
- @a3 General ledger | __@a3b $8,200__
- @a4 40 tents at the __@a4b list price__ | __@a5* $10,000__
[right]
image one-sale-many-ripples 1:1 w=440
--- @front
# The control belongs __@ti2* before the order is saved__
[left 38]
image price-list 1:1 w=430
[right]
list numbers
- @k1 __@k1b The price comes from the list__ ;; The clerk never types it
- @k2 __@k2b A manager approves__ a different price ;; Before the order is saved
--- @k3
# A weak control? __@ti3 Do not stop there__
buckets h=210
- @k3 ![misconfigured-gate] Find the weak control ;; Here, a price that // __@k3a a clerk can type__
- @k4 ![one-sale-many-ripples] Follow it downstream ;; See __@k4b everything it touched__
```

Could you find it by comparing one module with another? [a1] The order says [a1b] $8,200. [a2] The invoice says [a2b] $8,200. [a3] The ledger says [a3b] $8,200. They all agree. Of course they do. They're [ti1] all copies of the same mistake. You'd only find it by going back to something outside the order, [a4] like the [a4b] [a5] price list. [front] That's why the control has to be at the front, [ti2] before the order's saved. [k1] The system [k1b] looks up the price, so the clerk never types it. [k2] And if somebody wants a different one, [k2b] a manager approves it first. [k3] So when you find [k3a] a weak control in a system like this, [ti3] don't stop there. [k4] Follow it downstream, and see [k4b] what it touched.

## Real time, or in a batch (batch)

```screen
# There are two ways __@ti1 to process transactions__
buckets h=210
- @rt ![daily-sales-till] __@rtn* Online real-time__ ;; Each entry changes the records // __@rt2 as soon as it is saved__
- @ba ![payroll-batch-oven] __@ban* Batch__ ;; Many entries wait, and // __@ba2 one run handles them all__
--- @cmp
# Each way needs __@ti2 its own controls__
table  | Batch | Real time
- @q1 Are the records current? | __@q1b Not between runs__ | __@q1c Always__
- @q2 What do you check? | __@q2b Totals__, before and after the run | __@q2c Each entry__, on the screen
text @q3 In real time, also limit __@q3b who can type__, and keep __@q3c a log of every entry__
```

Why did it only take a second? There are [ti1] two ways to process transactions. [rt] Grizzly's orders work [rtn] online, in real time. Each one changes the records [rt2] as soon as it's saved, so the next clerk sees how many tents are really left. [ba] The other way is [ban] a batch. You collect transactions for a while, like two weeks of time cards, and [ba2] one payroll run handles them all. [cmp] That changes [ti2] the controls. [q1] With a batch, the records [q1b] are out of date between runs. In real time, they're [q1c] always current. [q2] But a batch has a beginning and an end, so you can [q2b] add it up, and compare the totals before and after the run. In real time, there's nothing to add up. So you check [q2c] each entry on the screen, [q3] you limit [q3b] who can type one, and you keep [q3c] a log of every entry.

## The price on the list (master)

```screen
# What if the wrong price __@ti1=yellow is on the list?__
svg h=430
<g data-at="one" data-fx="fade"><rect x="0" y="0" width="62" height="58" rx="4" fill="var(--building)" /><rect x="0" y="74" width="62" height="58" rx="4" fill="var(--building)" /><rect x="0" y="148" width="62" height="58" rx="4" fill="var(--building)" /><rect x="0" y="222" width="62" height="58" rx="4" fill="var(--building)" /><rect x="78" y="0" width="62" height="58" rx="4" fill="var(--building)" /><rect x="78" y="74" width="62" height="58" rx="4" fill="var(--building)" /><rect x="78" y="148" width="62" height="58" rx="4" fill="var(--building)" /><rect x="78" y="222" width="62" height="58" rx="4" fill="var(--building)" /><rect x="156" y="0" width="62" height="58" rx="4" fill="var(--building)" /><rect x="156" y="74" width="62" height="58" rx="4" fill="var(--building)" /><rect x="156" y="148" width="62" height="58" rx="4" fill="var(--building)" /><rect x="156" y="222" width="62" height="58" rx="4" fill="var(--building)" /><rect x="234" y="0" width="62" height="58" rx="4" fill="var(--building)" /><rect x="234" y="74" width="62" height="58" rx="4" fill="var(--building)" /><rect x="234" y="148" width="62" height="58" rx="4" fill="var(--building)" /><rect x="234" y="222" width="62" height="58" rx="4" fill="var(--building)" /><rect x="312" y="0" width="62" height="58" rx="4" fill="var(--building)" /><rect x="312" y="74" width="62" height="58" rx="4" fill="var(--building)" /><rect x="312" y="148" width="62" height="58" rx="4" fill="var(--building)" /><rect x="312" y="222" width="62" height="58" rx="4" fill="var(--building)" /><rect x="390" y="0" width="62" height="58" rx="4" fill="var(--building)" /><rect x="390" y="74" width="62" height="58" rx="4" fill="var(--building)" /><rect x="390" y="148" width="62" height="58" rx="4" fill="var(--building)" /><rect x="390" y="222" width="62" height="58" rx="4" fill="var(--building)" /><rect x="468" y="0" width="62" height="58" rx="4" fill="var(--building)" /><rect x="468" y="74" width="62" height="58" rx="4" fill="var(--building)" /><rect x="468" y="148" width="62" height="58" rx="4" fill="var(--building)" /><rect x="468" y="222" width="62" height="58" rx="4" fill="var(--building)" /><rect x="546" y="0" width="62" height="58" rx="4" fill="var(--building)" /><rect x="546" y="74" width="62" height="58" rx="4" fill="var(--building)" /><rect x="546" y="148" width="62" height="58" rx="4" fill="var(--building)" /><rect x="546" y="222" width="62" height="58" rx="4" fill="var(--building)" /></g><g data-at="one2" data-fx="fade" data-hide="1"><rect x="234" y="74" width="62" height="58" rx="4" fill="var(--marker)" /></g>
<g data-at="all" data-fx="fade"><rect x="880" y="0" width="62" height="58" rx="4" fill="var(--building)" /><rect x="880" y="74" width="62" height="58" rx="4" fill="var(--building)" /><rect x="880" y="148" width="62" height="58" rx="4" fill="var(--building)" /><rect x="880" y="222" width="62" height="58" rx="4" fill="var(--building)" /><rect x="958" y="0" width="62" height="58" rx="4" fill="var(--building)" /><rect x="958" y="74" width="62" height="58" rx="4" fill="var(--building)" /><rect x="958" y="148" width="62" height="58" rx="4" fill="var(--building)" /><rect x="958" y="222" width="62" height="58" rx="4" fill="var(--building)" /><rect x="1036" y="0" width="62" height="58" rx="4" fill="var(--building)" /><rect x="1036" y="74" width="62" height="58" rx="4" fill="var(--building)" /><rect x="1036" y="148" width="62" height="58" rx="4" fill="var(--building)" /><rect x="1036" y="222" width="62" height="58" rx="4" fill="var(--building)" /><rect x="1114" y="0" width="62" height="58" rx="4" fill="var(--building)" /><rect x="1114" y="74" width="62" height="58" rx="4" fill="var(--building)" /><rect x="1114" y="148" width="62" height="58" rx="4" fill="var(--building)" /><rect x="1114" y="222" width="62" height="58" rx="4" fill="var(--building)" /><rect x="1192" y="0" width="62" height="58" rx="4" fill="var(--building)" /><rect x="1192" y="74" width="62" height="58" rx="4" fill="var(--building)" /><rect x="1192" y="148" width="62" height="58" rx="4" fill="var(--building)" /><rect x="1192" y="222" width="62" height="58" rx="4" fill="var(--building)" /><rect x="1270" y="0" width="62" height="58" rx="4" fill="var(--building)" /><rect x="1270" y="74" width="62" height="58" rx="4" fill="var(--building)" /><rect x="1270" y="148" width="62" height="58" rx="4" fill="var(--building)" /><rect x="1270" y="222" width="62" height="58" rx="4" fill="var(--building)" /><rect x="1348" y="0" width="62" height="58" rx="4" fill="var(--building)" /><rect x="1348" y="74" width="62" height="58" rx="4" fill="var(--building)" /><rect x="1348" y="148" width="62" height="58" rx="4" fill="var(--building)" /><rect x="1348" y="222" width="62" height="58" rx="4" fill="var(--building)" /><rect x="1426" y="0" width="62" height="58" rx="4" fill="var(--building)" /><rect x="1426" y="74" width="62" height="58" rx="4" fill="var(--building)" /><rect x="1426" y="148" width="62" height="58" rx="4" fill="var(--building)" /><rect x="1426" y="222" width="62" height="58" rx="4" fill="var(--building)" /></g>
<g data-at="all2+0.00" data-fx="fade" data-hide="1"><rect x="880" y="0" width="62" height="58" rx="4" fill="var(--marker)" /><rect x="880" y="74" width="62" height="58" rx="4" fill="var(--marker)" /><rect x="880" y="148" width="62" height="58" rx="4" fill="var(--marker)" /><rect x="880" y="222" width="62" height="58" rx="4" fill="var(--marker)" /></g>
<g data-at="all2+0.12" data-fx="fade" data-hide="1"><rect x="958" y="0" width="62" height="58" rx="4" fill="var(--marker)" /><rect x="958" y="74" width="62" height="58" rx="4" fill="var(--marker)" /><rect x="958" y="148" width="62" height="58" rx="4" fill="var(--marker)" /><rect x="958" y="222" width="62" height="58" rx="4" fill="var(--marker)" /></g>
<g data-at="all2+0.24" data-fx="fade" data-hide="1"><rect x="1036" y="0" width="62" height="58" rx="4" fill="var(--marker)" /><rect x="1036" y="74" width="62" height="58" rx="4" fill="var(--marker)" /><rect x="1036" y="148" width="62" height="58" rx="4" fill="var(--marker)" /><rect x="1036" y="222" width="62" height="58" rx="4" fill="var(--marker)" /></g>
<g data-at="all2+0.36" data-fx="fade" data-hide="1"><rect x="1114" y="0" width="62" height="58" rx="4" fill="var(--marker)" /><rect x="1114" y="74" width="62" height="58" rx="4" fill="var(--marker)" /><rect x="1114" y="148" width="62" height="58" rx="4" fill="var(--marker)" /><rect x="1114" y="222" width="62" height="58" rx="4" fill="var(--marker)" /></g>
<g data-at="all2+0.48" data-fx="fade" data-hide="1"><rect x="1192" y="0" width="62" height="58" rx="4" fill="var(--marker)" /><rect x="1192" y="74" width="62" height="58" rx="4" fill="var(--marker)" /><rect x="1192" y="148" width="62" height="58" rx="4" fill="var(--marker)" /><rect x="1192" y="222" width="62" height="58" rx="4" fill="var(--marker)" /></g>
<g data-at="all2+0.60" data-fx="fade" data-hide="1"><rect x="1270" y="0" width="62" height="58" rx="4" fill="var(--marker)" /><rect x="1270" y="74" width="62" height="58" rx="4" fill="var(--marker)" /><rect x="1270" y="148" width="62" height="58" rx="4" fill="var(--marker)" /><rect x="1270" y="222" width="62" height="58" rx="4" fill="var(--marker)" /></g>
<g data-at="all2+0.72" data-fx="fade" data-hide="1"><rect x="1348" y="0" width="62" height="58" rx="4" fill="var(--marker)" /><rect x="1348" y="74" width="62" height="58" rx="4" fill="var(--marker)" /><rect x="1348" y="148" width="62" height="58" rx="4" fill="var(--marker)" /><rect x="1348" y="222" width="62" height="58" rx="4" fill="var(--marker)" /></g>
<g data-at="all2+0.84" data-fx="fade" data-hide="1"><rect x="1426" y="0" width="62" height="58" rx="4" fill="var(--marker)" /><rect x="1426" y="74" width="62" height="58" rx="4" fill="var(--marker)" /><rect x="1426" y="148" width="62" height="58" rx="4" fill="var(--marker)" /><rect x="1426" y="222" width="62" height="58" rx="4" fill="var(--marker)" /></g>
<text x="0" y="356" font-weight="500" data-at="one">One wrong order</text>
<text x="0" y="410" data-at="one" hl="one2">Those 40 tents</text>
<text x="880" y="356" font-weight="500" data-at="all">One wrong price on the list</text>
<text x="880" y="410" data-at="all" hl="all2">Every tent at $205, until someone notices</text>
--- @md
# The price list is __@ti2* master data__
[left 38]
image address-card-master 1:1 w=450
[right]
list plain
- @md1 Also the records for __@md2 customers, // vendors, and employees__
- @md3 They sit still, and __@md4 every transaction uses them__
- @md5 One change can do as much damage // as __@md6=yellow thousands of orders__
--- @who
# Somebody else reads __@ti3 every change to the list__
table Changed this week | Who changed it | Who approved it
- @w1 New vendor | __@w1b Data team__ | __@w1c Purchasing manager__
- @w2 Tent price, to $205 | __@w2b=yellow* Sales clerk__ | __@w2c=yellow* Nobody__
- @w3 Polar Inc.'s credit limit | Data team | __@w3b Credit manager__
text @tm The data team __@tm2 does not handle the orders__ that use its records
--- @call
# Some changes need __@ti4 more than a signature__
[left 38]
image phone-tower 1:1 w=440
[right]
list plain
- @cl1 An email gives you __@cl1b=yellow a new bank account__ // for a vendor
- @cl2 Call the vendor at __@cl2b* the number you had__
- @cl3 __@cl3b Never__ the one in the email
--- @sod
# The data team __@ti5 does not use what it changes__
[left 38]
image one-key-many-doors 1:1 w=450
[right]
list numbers
- @sd1 One person can __@sd1b add a vendor__
- @sd2 The same person can __@sd2b enter its bills__
- @sd3 So the vendor __@sd3b=yellow could be invented__
text @sd4 Different people do those jobs: __@sd4b* segregation of duties__
```

Now let's make it worse. [one] The clerk's mistake was on one order. That's [one2] 40 tents. [all] But say that somebody changes [ti1] the price on the list. Now [all2] every tent that Grizzly sells is $205, until someone notices. [md] The price list is [ti2] master data. [md1] So are the records for [md2] customers, vendors, and employees. [md3] They sit still, and [md4] every transaction uses them. [md5] That means that one change to master data can do as much damage as [md6] thousands of orders. [who] So it gets controls of its own. This is every change from one week, and [ti3] somebody who doesn't make the changes reads it. [w1] There's a new vendor. [w1b] The data team added it, and [w1c] a manager approved it. That's how it should look. [tm] It's a small team, and they [tm2] don't handle the orders that use what they change. [w2] And here's a tent price, changed by [w2b] a sales clerk. [w2c] Nobody approved it, so that's the one you'd ask about. [w3] The last one's [w3b] fine. [call] But some changes need [ti4] more than a signature. [cl1] Say that an email asks you to send a vendor's money to [cl1b] a new bank account. [cl2] You call the vendor, at [cl2b] the number you already had. [cl3] [cl3b] Never the one in the email. [pause 0.8] [sod] Why is it a problem if the team that changes master data [ti5] also handles the transactions? [sd1] Well, if one person can [sd1b] add a vendor, [sd2] and can also [sd2b] enter that vendor's bills, [sd3] then the vendor [sd3b] could be made up, and the money would go to that person. [sd4] So the two jobs go to different people. That's [sd4b] segregation of duties.

## Fix it without erasing it (trail)

```screen
# Type over it? __@no=yellow A good system will not let you__
[left 38]
image eraser 1:1 w=450
[right]
list plain
- @e0 Polar Inc. agrees: the price __@e1 was $250__
- @e2 The easy way: open the entry, // and __@e3 type over it__
--- @l1
# The mistake __@ti1* stays in the ledger__
table Entry | What it is for | Who | When | <Amount
- @l1 901 | Order 5118 | Sales clerk | Mon 9:14 | __@l1b $8,200__
- @l2 902 | __@trl Reverses entry 901__ | Accountant | Tue 10:02 | __@l2b ($8,200)__
- @l3 903 | Order 5118, at $250 | Accountant | Tue 10:04 | __@l3b $10,000__
text @l4 Polar Inc. owes __@l4b* $10,000__
--- @aud
# This is called __@ti2* an audit trail__
[left 38]
image map-and-footprints 1:1 w=470
[right]
list plain
- @b1 __@b1b Backward__: from the financial statements // to the order
- @b2 __@b2b Forward__: from the order // to the financial statements
- @b3 Type over an entry, and // __@b3b=yellow the path has holes in it__
--- @need
# An electronic trail __@ti3 needs four things__
list numbers
- @n1 __@n1b A number__ for every transaction ;; From the system
- @n2 __@n2b Who__ entered it, and who approved it ;; And when
- @n3 __@n3b Links__ between the records ;; Order, shipment, invoice, and entry
- @n4 __@n4b A log__ of every change ;; @n5 Which __@n5b=yellow nobody can edit__
```

So how does Grizzly fix the order? [e0] Polar agrees that the price [e1] was $250. [e2] The easy way would be to open the entry and [e3] type over it. [no] A good system won't let you. [l1] The [l1b] first entry [ti1] stays there. [l2] Then an accountant posts [l2b] a second one that reverses it, [l3] and a third one at [l3b] the right price. [l4] Polar owes [l4b] $10,000, which is right. And anybody can see what happened. Each line says who did it, and when, and [trl] which one it came from. [aud] That's called [ti2] an audit trail. [b1] You can start at the number in the financial statements and [b1b] walk back to the order. [b2] Or you can start at the order, and [b2b] walk forward. [b3] If somebody could type over an entry, you'd be walking on a path with [b3b] holes in it. [pause 0.8] [need] So what does a system need, to keep a trail like that? [ti3] Four things. [n1] The system gives [n1b] every transaction a number of its own. [n2] It records [n2b] who entered it, who approved it, and when. [n3] It [n3b] links the records that belong together, like the order, the shipment, the invoice, and the entry. [n4] And it keeps [n4b] a log of every change. [n5] That log has to be protected, [n5b] so that nobody can clean up after themselves.

## What to remember (recap)

```screen
# __@ti9 Stop it at the front__, or follow it to the end
[left 66]
recap
- @r1 :keyboard: __@r1b* One ERP entry__ | Every module gets it
- @r2 :copy: __@r2b* The modules agree__ | They could all be wrong
- @r3 :shield-check: __@r3b* The best control__ | Before it is saved
- @r4 :database: __@r4b* Master data__ | One change hits every transaction
- @r5 :undo-2: __@r5b* Fixing it__ | Reverse it, and enter it again
[right]
image one-sale-many-ripples 1:1 w=360
```

So here's what to remember. [r1] In an ERP system, [r1b] you enter it once, and every module gets it. [r2] So [r2b] the modules agreeing with each other doesn't prove much. [r3] [r3b] The best place for a control is [ti9] before it's saved. [r4] [r4b] Master data needs the most care, because one change hits every transaction that uses it. [r5] And when something's wrong, [r5b] you reverse it and enter it again.

## Where to go next (outro)

[links] So when a number's wrong in one of these systems, ask where it came in, and then follow it all the way down. [next] In the next video, the order doesn't come from a clerk at all. It comes straight from the customer's computer, and we'll see what has to be checked when there's no paper.
