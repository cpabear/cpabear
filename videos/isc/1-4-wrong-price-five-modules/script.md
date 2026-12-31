---
number: 1.4
title: One wrong price, // five modules
subtitle: How far a mistake travels, and where to stop it
bear: bicycle
question: MCQ-ISC-00028
---

## Two keys the wrong way around (hook)

```screen
# What's wrong with this order?
[left 48]
doc Price list ;; Grizzly Inc.
- @p1 Trail tent | $250
- Camp stove | $90
- Lantern | $35
[right]
doc Sales order 5118 ;; For Polar Inc.
- @o1 Trail tents | 40
- @o1+0.4 (hl@see) Price of each | $205
- @o3 Total | $8,200
```

Look at these two for a second. [p1] Grizzly Inc. sells a tent for $250. [o1] Polar orders 40 of them. A clerk types it in, and presses save. [pause 2] [see] The clerk typed $205. It's an easy mistake, with two digits the wrong way around. [o3] So the order says $8,200, and it should say $10,000. That's one box on one screen. By the time the clerk picks up a coffee, how many places are wrong? [title] In this video, we'll follow that price through five parts of Grizzly's system, and see where somebody could've stopped it.

## One set of records (hub)

```screen
# Five modules, and one set of records
svg h=640
<g data-at="once" data-fx="fade"><text x="0" y="624" font-weight="500">Typed once,</text></g><g data-at="two" data-fx="fade"><text x="214" y="624" font-weight="500">so nobody looks twice</text></g>
<g data-at="erp" data-fx="fade" data-hide="1"><path d="M130 232V400" stroke="var(--building)" stroke-width="40" /></g><g data-at="erp" data-fx="fade" data-hide="1"><path d="M485 232V400" stroke="var(--building)" stroke-width="40" /></g><g data-at="erp" data-fx="fade" data-hide="1"><path d="M840 232V400" stroke="var(--building)" stroke-width="40" /></g><g data-at="erp" data-fx="fade" data-hide="1"><path d="M1195 232V400" stroke="var(--building)" stroke-width="40" /></g><g data-at="erp" data-fx="fade" data-hide="1"><path d="M1550 232V400" stroke="var(--building)" stroke-width="40" /></g>
<g data-at="sales" data-fx="fade"><icon name="shopping-cart" x="130" y="0" size="96" /><text x="130" y="156" text-anchor="middle">Sales</text></g>
<g data-at="inv" data-fx="fade"><icon name="package" x="485" y="0" size="96" /><text x="485" y="156" text-anchor="middle">Inventory</text></g>
<g data-at="ar" data-fx="fade"><icon name="receipt" x="840" y="0" size="96" /><text x="840" y="156" text-anchor="middle">Receivables</text></g>
<g data-at="gl" data-fx="fade"><icon name="notebook-pen" x="1195" y="0" size="96" /><text x="1195" y="156" text-anchor="middle">General ledger</text></g>
<g data-at="mgt" data-fx="fade"><icon name="chart-column" x="1550" y="0" size="96" /><text x="1550" y="156" text-anchor="middle">Management</text><text x="1550" y="206" text-anchor="middle">accounting</text></g>
<g data-at="inv" data-fx="fade" data-hide="1"><icon name="keyboard" x="308" y="12" size="60" class="gray" /></g>
<g data-at="ar" data-fx="fade" data-hide="1"><icon name="keyboard" x="663" y="12" size="60" class="gray" /></g>
<g data-at="gl" data-fx="fade" data-hide="1"><icon name="keyboard" x="1018" y="12" size="60" class="gray" /></g>
<g data-at="mgt" data-fx="fade" data-hide="1"><icon name="keyboard" x="1373" y="12" size="60" class="gray" /></g>
<g data-at="erp" data-fx="fade" data-hide="1"><rect x="268" y="0" width="80" height="84" fill="#ffffff" /><rect x="623" y="0" width="80" height="84" fill="#ffffff" /><rect x="978" y="0" width="80" height="84" fill="#ffffff" /><rect x="1333" y="0" width="80" height="84" fill="#ffffff" /><rect x="0" y="380" width="1680" height="170" fill="var(--tint)" /><icon name="database" x="640" y="421" size="88" class="green" /><text x="712" y="478">One shared database</text></g>
```

Years ago, each department had its own program. [sales] Sales would take the order. [inv] Then somebody would type it again for the warehouse, [ar] and again for the invoice, [gl] and again for the ledger, [mgt] and again for management accounting, which reports the margins. An enterprise resource planning system, or ERP, puts them all [erp] on one database. Each part is called a module, and they all use the same records. So [once] you type it once, and everybody has it. It's faster, and you lose all those typing mistakes. But you lose something else too. Every time that somebody typed the order again, there was a chance that they'd stop and say, wait, $205? Now nobody types it again, so [two] nobody looks twice.

## Follow the price (river)

```screen
# The green is where the wrong price goes
svg h=680
<path data-at="inv" data-fx="draw" data-d="1.3" d="M220 300C370 300 370 110 520 110" fill="none" stroke="var(--building)" stroke-width="46" pathLength="1000" stroke-dasharray="1000 1000" />
<path data-at="gl" data-fx="draw" data-d="1.3" d="M750 110C910 110 900 300 1030 300" fill="none" stroke="var(--building)" stroke-width="46" pathLength="1000" stroke-dasharray="1000 1000" />
<path data-at="ar" data-fx="draw" data-d="1.3" d="M220 300C370 300 370 490 520 490" fill="none" stroke="var(--marker)" stroke-width="46" pathLength="1000" stroke-dasharray="1000 1000" />
<path data-at="gl" data-fx="draw" data-d="1.3" d="M750 490C910 490 900 300 1030 300" fill="none" stroke="var(--marker)" stroke-width="46" pathLength="1000" stroke-dasharray="1000 1000" />
<path data-at="mgt" data-fx="draw" data-d="1.3" d="M1250 300H1450" fill="none" stroke="var(--marker)" stroke-width="46" pathLength="1000" stroke-dasharray="1000 1000" />
<g data-at="save" data-fx="fade"><icon name="shopping-cart" x="120" y="258" size="84" /><text x="120" y="396" text-anchor="middle" font-weight="500">Sales</text><text x="120" y="444" text-anchor="middle">40 at $205</text></g><g data-at="four" data-fx="fade" data-hide="1"><circle cx="176" cy="260" r="24" fill="var(--quiet)" /><path d="M166.9 250.9L185.1 269.1M185.1 250.9L166.9 269.1" stroke="#ffffff" stroke-width="4.8" stroke-linecap="round" /></g>
<g data-at="inv" data-fx="fade"><icon name="package" x="635" y="68" size="84" /><text x="635" y="206" text-anchor="middle" font-weight="500">Inventory</text><text x="635" y="254" text-anchor="middle">40 tents out</text></g><g data-at="cst" data-fx="fade"><text x="635" y="302" text-anchor="middle" class="ax">They cost $6,000</text></g>
<g data-at="ar" data-fx="fade"><icon name="receipt" x="635" y="448" size="84" /><text x="635" y="586" text-anchor="middle" font-weight="500">Receivables</text><text x="635" y="634" text-anchor="middle">$8,200</text></g><g data-at="four" data-fx="fade" data-hide="1"><circle cx="691" cy="450" r="24" fill="var(--quiet)" /><path d="M681.9 440.9L700.1 459.1M700.1 440.9L681.9 459.1" stroke="#ffffff" stroke-width="4.8" stroke-linecap="round" /></g>
<g data-at="gl" data-fx="fade"><icon name="notebook-pen" x="1140" y="258" size="84" /><text x="1140" y="396" text-anchor="middle" font-weight="500">General ledger</text><text x="1140" y="444" text-anchor="middle">$8,200 of sales</text></g><g data-at="four" data-fx="fade" data-hide="1"><circle cx="1196" cy="260" r="24" fill="var(--quiet)" /><path d="M1186.9 250.9L1205.1 269.1M1205.1 250.9L1186.9 269.1" stroke="#ffffff" stroke-width="4.8" stroke-linecap="round" /></g>
<g data-at="mgt" data-fx="fade"><icon name="chart-column" x="1560" y="258" size="84" /><text x="1560" y="396" text-anchor="middle" font-weight="500">Margin report</text><text x="1560" y="444" text-anchor="middle">$2,200</text></g><g data-at="mgt2" data-fx="fade"><text x="1560" y="492" text-anchor="middle" class="ax">Not $4,000</text></g><g data-at="four" data-fx="fade" data-hide="1"><circle cx="1616" cy="260" r="24" fill="var(--quiet)" /><path d="M1606.9 250.9L1625.1 269.1M1625.1 250.9L1606.9 269.1" stroke="#ffffff" stroke-width="4.8" stroke-linecap="round" /></g>
```

[save] So the clerk presses save, and the order starts to move. [inv] First, it goes to inventory. Forty tents leave the warehouse, and that's right. Inventory counts tents. It doesn't care what they sold for. [cst] So the cost of those tents is right too. It's $6,000. [ar] The other way, it goes to receivables. Polar gets an invoice for $8,200. That one's wrong. [gl] Both of them end up in the general ledger. The sale posts at $8,200, and so does the receivable. The debits equal the credits, so nothing looks strange. [mgt] And then it's in the report that the managers read. It says that they made $2,200 on this order, and [mgt2] it should've been $4,000. So we've got five modules, and [four] the number is wrong in four of them. It took about a second.

## They all agree (agree)

```screen
# They all agree, and they're all wrong
[left 68]
table Where you look | Amount
- @a1 Sales order | $8,200
- @a2 Invoice | $8,200
- @a3 General ledger | $8,200
- @a4 (hl@a4+0.5) 40 at the list price | $10,000
[right]
image sql-table-join 1:1 w=370
--- @front
# The place for a control is before the order is saved
[left 48]
image review-talk 1:1 w=430
[right]
list plain
- @k1 The price comes from the list ;; The clerk doesn't type it
- @k2 A different price needs approval ;; A manager's, not the clerk's
- @k3 A weak control somewhere? ;; Follow it downstream
```

Could you find it by comparing one module with another? [a1] The order says $8,200. [a2] The invoice says $8,200. [a3] The ledger says $8,200. They all agree. Of course they do. They're all copies of the same mistake. You'd only find it by going back to something outside the order, [a4] like the price list. [front] That's why the control has to be at the front, before the order's saved. [k1] The system looks up the price, so the clerk never types it. [k2] And if somebody wants a different one, a manager approves it first. So when you find a weak control in a system like this, don't stop there. [k3] Follow it downstream, and see what it touched.

## The price on the list (master)

```screen
# One bad order, or one bad list
svg h=660
<g data-at="md" data-fx="fade"><text x="0" y="640" font-weight="500">Master data</text><text x="232" y="640">Customers, vendors, employees, products, and prices</text></g>
<rect x="0" y="0" width="56" height="66" rx="4" fill="var(--building)" /><rect x="0" y="84" width="56" height="66" rx="4" fill="var(--building)" /><rect x="0" y="168" width="56" height="66" rx="4" fill="var(--building)" /><rect x="0" y="252" width="56" height="66" rx="4" fill="var(--building)" /><rect x="0" y="336" width="56" height="66" rx="4" fill="var(--building)" /><rect x="80" y="0" width="56" height="66" rx="4" fill="var(--building)" /><rect x="80" y="84" width="56" height="66" rx="4" fill="var(--building)" /><rect x="80" y="168" width="56" height="66" rx="4" fill="var(--building)" /><rect x="80" y="252" width="56" height="66" rx="4" fill="var(--building)" /><rect x="80" y="336" width="56" height="66" rx="4" fill="var(--building)" /><rect x="160" y="0" width="56" height="66" rx="4" fill="var(--building)" /><rect x="160" y="84" width="56" height="66" rx="4" fill="var(--building)" /><rect x="160" y="168" width="56" height="66" rx="4" fill="var(--building)" /><rect x="160" y="252" width="56" height="66" rx="4" fill="var(--building)" /><rect x="160" y="336" width="56" height="66" rx="4" fill="var(--building)" /><rect x="240" y="0" width="56" height="66" rx="4" fill="var(--building)" /><rect x="240" y="84" width="56" height="66" rx="4" fill="var(--building)" /><rect x="240" y="168" width="56" height="66" rx="4" fill="var(--building)" /><rect x="240" y="252" width="56" height="66" rx="4" fill="var(--building)" /><rect x="240" y="336" width="56" height="66" rx="4" fill="var(--building)" /><rect x="320" y="0" width="56" height="66" rx="4" fill="var(--building)" /><rect x="320" y="84" width="56" height="66" rx="4" fill="var(--building)" /><rect x="320" y="168" width="56" height="66" rx="4" fill="var(--building)" /><rect x="320" y="252" width="56" height="66" rx="4" fill="var(--building)" /><rect x="320" y="336" width="56" height="66" rx="4" fill="var(--building)" /><rect x="400" y="0" width="56" height="66" rx="4" fill="var(--building)" /><rect x="400" y="84" width="56" height="66" rx="4" fill="var(--building)" /><rect x="400" y="168" width="56" height="66" rx="4" fill="var(--building)" /><rect x="400" y="252" width="56" height="66" rx="4" fill="var(--building)" /><rect x="400" y="336" width="56" height="66" rx="4" fill="var(--building)" /><rect x="480" y="0" width="56" height="66" rx="4" fill="var(--building)" /><rect x="480" y="84" width="56" height="66" rx="4" fill="var(--building)" /><rect x="480" y="168" width="56" height="66" rx="4" fill="var(--building)" /><rect x="480" y="252" width="56" height="66" rx="4" fill="var(--building)" /><rect x="480" y="336" width="56" height="66" rx="4" fill="var(--building)" /><rect x="560" y="0" width="56" height="66" rx="4" fill="var(--building)" /><rect x="560" y="84" width="56" height="66" rx="4" fill="var(--building)" /><rect x="560" y="168" width="56" height="66" rx="4" fill="var(--building)" /><rect x="560" y="252" width="56" height="66" rx="4" fill="var(--building)" /><rect x="560" y="336" width="56" height="66" rx="4" fill="var(--building)" /><rect x="640" y="0" width="56" height="66" rx="4" fill="var(--building)" /><rect x="640" y="84" width="56" height="66" rx="4" fill="var(--building)" /><rect x="640" y="168" width="56" height="66" rx="4" fill="var(--building)" /><rect x="640" y="252" width="56" height="66" rx="4" fill="var(--building)" /><rect x="640" y="336" width="56" height="66" rx="4" fill="var(--building)" /><g data-at="one" data-fx="fade" data-hide="1"><rect x="320" y="168" width="56" height="66" rx="4" fill="var(--marker)" /></g>
<rect x="984" y="0" width="56" height="66" rx="4" fill="var(--building)" /><rect x="984" y="84" width="56" height="66" rx="4" fill="var(--building)" /><rect x="984" y="168" width="56" height="66" rx="4" fill="var(--building)" /><rect x="984" y="252" width="56" height="66" rx="4" fill="var(--building)" /><rect x="984" y="336" width="56" height="66" rx="4" fill="var(--building)" /><g data-at="all" data-fx="fade" data-hide="1"><rect x="984" y="0" width="56" height="66" rx="4" fill="var(--marker)" /><rect x="984" y="84" width="56" height="66" rx="4" fill="var(--marker)" /><rect x="984" y="168" width="56" height="66" rx="4" fill="var(--marker)" /><rect x="984" y="252" width="56" height="66" rx="4" fill="var(--marker)" /><rect x="984" y="336" width="56" height="66" rx="4" fill="var(--marker)" /></g><rect x="1064" y="0" width="56" height="66" rx="4" fill="var(--building)" /><rect x="1064" y="84" width="56" height="66" rx="4" fill="var(--building)" /><rect x="1064" y="168" width="56" height="66" rx="4" fill="var(--building)" /><rect x="1064" y="252" width="56" height="66" rx="4" fill="var(--building)" /><rect x="1064" y="336" width="56" height="66" rx="4" fill="var(--building)" /><g data-at="all+0.12" data-fx="fade" data-hide="1"><rect x="1064" y="0" width="56" height="66" rx="4" fill="var(--marker)" /><rect x="1064" y="84" width="56" height="66" rx="4" fill="var(--marker)" /><rect x="1064" y="168" width="56" height="66" rx="4" fill="var(--marker)" /><rect x="1064" y="252" width="56" height="66" rx="4" fill="var(--marker)" /><rect x="1064" y="336" width="56" height="66" rx="4" fill="var(--marker)" /></g><rect x="1144" y="0" width="56" height="66" rx="4" fill="var(--building)" /><rect x="1144" y="84" width="56" height="66" rx="4" fill="var(--building)" /><rect x="1144" y="168" width="56" height="66" rx="4" fill="var(--building)" /><rect x="1144" y="252" width="56" height="66" rx="4" fill="var(--building)" /><rect x="1144" y="336" width="56" height="66" rx="4" fill="var(--building)" /><g data-at="all+0.24" data-fx="fade" data-hide="1"><rect x="1144" y="0" width="56" height="66" rx="4" fill="var(--marker)" /><rect x="1144" y="84" width="56" height="66" rx="4" fill="var(--marker)" /><rect x="1144" y="168" width="56" height="66" rx="4" fill="var(--marker)" /><rect x="1144" y="252" width="56" height="66" rx="4" fill="var(--marker)" /><rect x="1144" y="336" width="56" height="66" rx="4" fill="var(--marker)" /></g><rect x="1224" y="0" width="56" height="66" rx="4" fill="var(--building)" /><rect x="1224" y="84" width="56" height="66" rx="4" fill="var(--building)" /><rect x="1224" y="168" width="56" height="66" rx="4" fill="var(--building)" /><rect x="1224" y="252" width="56" height="66" rx="4" fill="var(--building)" /><rect x="1224" y="336" width="56" height="66" rx="4" fill="var(--building)" /><g data-at="all+0.36" data-fx="fade" data-hide="1"><rect x="1224" y="0" width="56" height="66" rx="4" fill="var(--marker)" /><rect x="1224" y="84" width="56" height="66" rx="4" fill="var(--marker)" /><rect x="1224" y="168" width="56" height="66" rx="4" fill="var(--marker)" /><rect x="1224" y="252" width="56" height="66" rx="4" fill="var(--marker)" /><rect x="1224" y="336" width="56" height="66" rx="4" fill="var(--marker)" /></g><rect x="1304" y="0" width="56" height="66" rx="4" fill="var(--building)" /><rect x="1304" y="84" width="56" height="66" rx="4" fill="var(--building)" /><rect x="1304" y="168" width="56" height="66" rx="4" fill="var(--building)" /><rect x="1304" y="252" width="56" height="66" rx="4" fill="var(--building)" /><rect x="1304" y="336" width="56" height="66" rx="4" fill="var(--building)" /><g data-at="all+0.48" data-fx="fade" data-hide="1"><rect x="1304" y="0" width="56" height="66" rx="4" fill="var(--marker)" /><rect x="1304" y="84" width="56" height="66" rx="4" fill="var(--marker)" /><rect x="1304" y="168" width="56" height="66" rx="4" fill="var(--marker)" /><rect x="1304" y="252" width="56" height="66" rx="4" fill="var(--marker)" /><rect x="1304" y="336" width="56" height="66" rx="4" fill="var(--marker)" /></g><rect x="1384" y="0" width="56" height="66" rx="4" fill="var(--building)" /><rect x="1384" y="84" width="56" height="66" rx="4" fill="var(--building)" /><rect x="1384" y="168" width="56" height="66" rx="4" fill="var(--building)" /><rect x="1384" y="252" width="56" height="66" rx="4" fill="var(--building)" /><rect x="1384" y="336" width="56" height="66" rx="4" fill="var(--building)" /><g data-at="all+0.60" data-fx="fade" data-hide="1"><rect x="1384" y="0" width="56" height="66" rx="4" fill="var(--marker)" /><rect x="1384" y="84" width="56" height="66" rx="4" fill="var(--marker)" /><rect x="1384" y="168" width="56" height="66" rx="4" fill="var(--marker)" /><rect x="1384" y="252" width="56" height="66" rx="4" fill="var(--marker)" /><rect x="1384" y="336" width="56" height="66" rx="4" fill="var(--marker)" /></g><rect x="1464" y="0" width="56" height="66" rx="4" fill="var(--building)" /><rect x="1464" y="84" width="56" height="66" rx="4" fill="var(--building)" /><rect x="1464" y="168" width="56" height="66" rx="4" fill="var(--building)" /><rect x="1464" y="252" width="56" height="66" rx="4" fill="var(--building)" /><rect x="1464" y="336" width="56" height="66" rx="4" fill="var(--building)" /><g data-at="all+0.72" data-fx="fade" data-hide="1"><rect x="1464" y="0" width="56" height="66" rx="4" fill="var(--marker)" /><rect x="1464" y="84" width="56" height="66" rx="4" fill="var(--marker)" /><rect x="1464" y="168" width="56" height="66" rx="4" fill="var(--marker)" /><rect x="1464" y="252" width="56" height="66" rx="4" fill="var(--marker)" /><rect x="1464" y="336" width="56" height="66" rx="4" fill="var(--marker)" /></g><rect x="1544" y="0" width="56" height="66" rx="4" fill="var(--building)" /><rect x="1544" y="84" width="56" height="66" rx="4" fill="var(--building)" /><rect x="1544" y="168" width="56" height="66" rx="4" fill="var(--building)" /><rect x="1544" y="252" width="56" height="66" rx="4" fill="var(--building)" /><rect x="1544" y="336" width="56" height="66" rx="4" fill="var(--building)" /><g data-at="all+0.84" data-fx="fade" data-hide="1"><rect x="1544" y="0" width="56" height="66" rx="4" fill="var(--marker)" /><rect x="1544" y="84" width="56" height="66" rx="4" fill="var(--marker)" /><rect x="1544" y="168" width="56" height="66" rx="4" fill="var(--marker)" /><rect x="1544" y="252" width="56" height="66" rx="4" fill="var(--marker)" /><rect x="1544" y="336" width="56" height="66" rx="4" fill="var(--marker)" /></g><rect x="1624" y="0" width="56" height="66" rx="4" fill="var(--building)" /><rect x="1624" y="84" width="56" height="66" rx="4" fill="var(--building)" /><rect x="1624" y="168" width="56" height="66" rx="4" fill="var(--building)" /><rect x="1624" y="252" width="56" height="66" rx="4" fill="var(--building)" /><rect x="1624" y="336" width="56" height="66" rx="4" fill="var(--building)" /><g data-at="all+0.96" data-fx="fade" data-hide="1"><rect x="1624" y="0" width="56" height="66" rx="4" fill="var(--marker)" /><rect x="1624" y="84" width="56" height="66" rx="4" fill="var(--marker)" /><rect x="1624" y="168" width="56" height="66" rx="4" fill="var(--marker)" /><rect x="1624" y="252" width="56" height="66" rx="4" fill="var(--marker)" /><rect x="1624" y="336" width="56" height="66" rx="4" fill="var(--marker)" /></g>
<g data-at="one" data-fx="fade"><text x="0" y="490" font-weight="500">One wrong order</text><text x="0" y="542">Those 40 tents</text></g>
<g data-at="all" data-fx="fade"><text x="984" y="490" font-weight="500">One wrong price on the list</text><text x="984" y="542">Every tent from now on</text></g>
--- @who
# So the list gets controls of its own
[left 70]
table Changed this week | <Who changed it | <Who approved it
- @w1 New vendor | <Data team | <Purchasing manager
- @w2 (hl@w2+0.8) Tent price, to $205 | <Sales clerk | <Nobody
- @w3 Polar's credit limit | <Data team | <Credit manager
note @call A vendor has a new bank account? ;; Call the number that's already on file
[right]
image tracker 1:1 w=350
```

Now let's make it worse. [one] The clerk's mistake was on one order. That's 40 tents. [all] But say that somebody changes the price on the list. Now every tent that Grizzly sells is $205, until someone notices. [md] The price list is master data. So are the records for customers, vendors, and employees. They sit still, and every transaction uses them. That means that one change to master data can do as much damage as thousands of orders. [who] So it gets controls of its own. This is every change from one week, and somebody who doesn't make the changes reads it. [w1] There's a new vendor. The data team added it, and a manager approved it. That's how it should look. It's a small team, and they don't handle the orders that use what they change. [w2] And here's a tent price, changed by a sales clerk. Nobody approved it, so that's the one you'd ask about. [w3] The last one's fine. But some changes need more than a signature. [call] Say that an email asks you to send a vendor's money to a new bank account. You call the vendor, at the number you already had. Never the one in the email.

## Fix it without erasing it (trail)

```screen
# The mistake stays in the ledger
svg h=560
<rect x="0" y="0" width="1680" height="440" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" />
<g style="font-family:'Source Serif 4',serif"><rect data-at="trl" data-fx="sweep" x="254" y="167" width="192" height="17" fill="var(--marker)" /><rect data-at="trl" data-fx="sweep" x="254" y="237" width="318" height="17" fill="var(--marker)" /><rect data-at="trl" data-fx="sweep" x="254" y="307" width="320" height="17" fill="var(--marker)" /><text x="56" y="78" font-weight="500">Entry</text><text x="260" y="78" font-weight="500">What it's for</text><text x="880" y="78" font-weight="500">Who</text><text x="1200" y="78" font-weight="500">When</text><text x="1624" y="78" text-anchor="end" font-weight="500">Amount</text>
<path class="gr" d="M40 112H1640" />
<g data-at="l1" data-fx="fade"><text x="56" y="176">901</text><text x="260" y="176">Order 5118</text><text x="880" y="176">Sales clerk</text><text x="1200" y="176">Mon 9:14</text><text x="1624" y="176" text-anchor="end">$8,200</text></g>
<g data-at="l2" data-fx="fade"><text x="56" y="246">902</text><text x="260" y="246">Reverses entry 901</text><text x="880" y="246">Accountant</text><text x="1200" y="246">Tue 10:02</text><text x="1624" y="246" text-anchor="end">($8,200)</text></g>
<g data-at="l3" data-fx="fade"><text x="56" y="316">903</text><text x="260" y="316">Order 5118, at $250</text><text x="880" y="316">Accountant</text><text x="1200" y="316">Tue 10:04</text><text x="1624" y="316" text-anchor="end">$10,000</text></g>
<path class="gr" d="M40 348H1640" />
<rect data-at="l4" data-fx="sweep" x="1499" y="391" width="131" height="17" fill="var(--marker)" /><g data-at="l4" data-fx="fade"><text x="260" y="400">Polar owes</text><text x="1624" y="400" text-anchor="end">$10,000</text></g>
</g>
<g data-at="l5" data-fx="fade"><text x="0" y="530" font-weight="500">Three entries, and nothing erased</text></g><g data-at="aud" data-fx="fade"><text x="1680" y="530" text-anchor="end" font-weight="500">That's the audit trail</text></g>
```

So how does Grizzly fix the order? Polar agrees that the price was $250. The easy way would be to open the entry and type over it. A good system won't let you. [l1] The first entry stays there. [l2] Then an accountant posts a second one that reverses it, [l3] and a third one at the right price. [l4] Polar owes $10,000, which is right. [l5] And anybody can see what happened. Each line says who did it, and when, and [trl] which one it came from. [aud] That's called an audit trail. You can start at the number in the financial statements and walk back to the order. Or you can start at the order, and walk forward. If somebody could type over an entry, you'd be walking on a path with holes in it.

## What to remember (recap)

```screen
# Stop it at the front, or follow it to the end
[left 66]
recap
- @r1 One entry | Every module gets it
- @r2 The modules agree | They could all be wrong
- @r3 The best place for a control | Before it is saved
- @r4 Master data | One change hits every transaction
- @r5 Fixing it | Reverse it, then enter it again
[right]
image cicd-release-gate 1:1 w=360
```

So here's what to remember. [r1] In an ERP system, you enter it once, and every module gets it. [r2] So the modules agreeing with each other doesn't prove much. [r3] The best place for a control is before it's saved. [r4] Master data needs the most care, because one change hits every transaction that uses it. [r5] And when something's wrong, you reverse it and enter it again.

## One from the book (question)

Here's one from the chapter. Kodiak Corp. gives its people access by role, and you're looking at pairs of rights. Which pair would let one person get money sent to a vendor that doesn't exist? [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# To pay a fake vendor, you need two things
[left 42]
table tight You'd need | <Whose job
- @n1 A vendor on the list | <Data team
- @n2 An invoice from it | <Payables clerk
note @n3 Two jobs, two people
[right]
answers
- @ok Adding new vendors and entering vendor invoices
- @x1 Entering vendor invoices and viewing the open payables report ;; Looking doesn't add a vendor
- @x2 Entering sales orders and viewing customer credit limits ;; No vendor, and no payment
- @x3 Approving purchase requisitions and viewing the vendor master file ;; Looking, again
```

What would you need to pay a vendor that doesn't exist? [n1] First, it has to be on the vendor list, or the system won't pay it. [n2] And then it has to send an invoice. [ok] So the dangerous pair is adding vendors and entering their invoices. One person could make up a company, and then bill for it. The first right is over master data, and the second is over the transactions that use it. [n3] Those should never be in the same hands. [x1] The next pair has the invoices, but only a look at a report. [x2] The one with sales orders has nothing to do with vendors. [x3] And the last one can see the vendor list, but can't change it. When you read these, watch for the word viewing. Looking at something is a lot less dangerous than changing it.

## Where to go next (outro)

So when a number's wrong in one of these systems, ask where it came in, and then follow it all the way down. [links] The full chapter is free on cpabear.com, along with practice questions on all of this. [next] In the next video, the order doesn't come from a clerk at all. It comes straight from the customer's computer, and we'll see what has to be checked when there's no paper. [date] See you there.
