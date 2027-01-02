---
number: 7.2
title: Vouching and tracing: // which way are you going?
subtitle: Where the test starts decides what it can find
bear: globe
voice: Boyd
spoken: shine
links: Audit Evidence: the chapter, practice questions, and simulations
---

## Two directions (hook)

```screen
# The same papers, and __@ti1 two directions__
svg h=570
<trail y="268" stops="pap 190, bks 1400" />
<g data-at="pap"><icon name="files" x="190" y="184" size="46" /><text class="sm" x="190" y="332" text-anchor="middle" hl="mp">The source<tspan x="190" dy="42">documents</tspan></text></g>
<g data-at="bks"><icon name="book-text" x="1400" y="184" size="46" /><text class="sm" x="1400" y="332" text-anchor="middle" hl="mb">The<tspan x="1400" dy="42">books</tspan></text></g>
<arrow x="152" y="466" width="1250" class="gray" way="back" data-at="back" text="Vouching goes back: is it real?" />
<arrow x="190" y="20" width="1250" class="green" data-at="fwd" text="Tracing goes forward: was it recorded?" />
--- @liv
# Livent put on __@ti2 big musicals__
[left 38]
image musical 1:1 w=500
[right]
big @rag Ragtime, and Show Boat
list plain
- @liv2 On Broadway, __@liv2 in the 1990s__
- @lq At the end of a quarter, some of // its bills __@lq2=yellow left its books__
--- @pull
# The bills __@ti3 came back later__
[left 38]
image pulled-bills 1:1 w=500
[right]
text @er "...__@er2=line literally erasing them__ // from the company's books"
small @er SEC order against Livent, January 13, 1999
list plain
- @put Back in the next quarter, // __@put2 as if they were new__
- @hid Its list was __@hid2=yellow hidden // from its auditors__
--- @low
# How much were its expenses __@ti4 too low__?
columns h=430 $
- @lo1 Fiscal 1995 | 3.5
- @lo1+0.5 green Fiscal 1996 | ((@lo2b 18.1))
- @lo1+1 Fiscal 1997 | 8.5
small @low In millions. Source: the SEC's order
--- @try
# Could you find them __@ti5 in the ledger__?
[left 38]
image ledger 1:1 w=480
[right]
list
- (v@ev) @ev An expense that is in the books // __@ev2 may well have a bill__
- (x@nev) @nev The missing ones __@nev2=yellow* are not there to pick__
```

Vouching and tracing are two ways to follow a transaction, between [pap] the papers behind it, and [bks] the books. They use the same papers, and they go in [ti1] two directions. [back] Vouching starts in [mb] the books, and goes back. It asks, is this real? [fwd] Tracing starts with [mp] the papers, and goes forward. It asks, was this recorded? [liv] Livent was a company that put on [ti2] big musicals, [rag] like Ragtime and Show Boat, [liv2] in the 1990s. [lq] At the end of a quarter, the SEC found, it took [lq2] some of its bills out of its books. [pull] The order says, quote, [er] [er2] "literally erasing them from the company's books." [put] In the next quarter, [ti3] they came back, [put2] as if they were new. [hid] The company kept a list of them, and hid that list from [hid2] its auditors. [low] So its expenses were [ti4] too low, [lo1] three years in a row. In fiscal 1996, they were too low by [lo2b] $18.1 million. [try] Now, say that you test those books by picking expenses [ti5] in the ledger, and asking to see the bills. [ev] The ones that you pick [ev2] may well have a bill. [nev] But you'd never find the missing ones, because [nev2] they weren't there to pick. [title] In this video, we'll follow [chain] one sale through its papers. Then we'll test a company's sales in both directions, [vouch] back [trace] and forward, and see [both] what each test can't find. We'll do the same with [turn] bills, inventory, and payroll. And we'll see [pick] how to choose what you test, and [error] what to do when you find a mistake.

## One sale, from order to ledger (chain)

```screen
# Polar Inc. __@ti1 builds bicycles__
[left 38]
image bike-line 1:1 w=500
[right]
big @po One sale, from start to finish
list plain
- @po2 A customer __@po2+0.4 orders__ some bikes
- @po3 The warehouse __@po3+0.4 ships__ them
- @po4 The office __@po4+0.4 bills__ them, and records them
--- @tr
# Each step __@ti2 leaves a record__
svg h=400
<trail y="268" stops="c1 120, c2 455, c3 790, c4 1125, c5 1460" />
<g data-at="c1"><icon name="shopping-cart" x="120" y="184" size="46" /><text class="sm" x="120" y="332" text-anchor="middle" hl="h1">Customer's<tspan x="120" dy="42">order</tspan></text></g>
<g data-at="c2"><icon name="truck" x="455" y="184" size="46" /><text class="sm" x="455" y="332" text-anchor="middle" hl="h2">Shipping<tspan x="455" dy="42">document</tspan></text></g>
<g data-at="c3"><icon name="receipt-text" x="790" y="184" size="46" /><text class="sm" x="790" y="332" text-anchor="middle" hl="h3">Sales<tspan x="790" dy="42">invoice</tspan></text></g>
<g data-at="c4"><icon name="notebook-pen" x="1125" y="184" size="46" /><text class="sm" x="1125" y="332" text-anchor="middle" hl="h4">Sales<tspan x="1125" dy="42">journal</tspan></text></g>
<g data-at="c5"><icon name="book-text" x="1460" y="184" size="46" /><text class="sm" x="1460" y="332" text-anchor="middle" hl="h5">General<tspan x="1460" dy="42">ledger</tspan></text></g>
--- @wh
# Which ones are __@ti3 the papers__, and which are the books?
svg h=510
<trail y="268" stops="wh 120, wh+0.2 455, wh+0.4 790, bk 1125, bk+0.2 1460" />
<g data-at="wh"><icon name="shopping-cart" x="120" y="184" size="46" /><text class="sm" x="120" y="332" text-anchor="middle">Customer's<tspan x="120" dy="42">order</tspan></text></g>
<g data-at="wh+0.2"><icon name="truck" x="455" y="184" size="46" /><text class="sm" x="455" y="332" text-anchor="middle">Shipping<tspan x="455" dy="42">document</tspan></text></g>
<g data-at="wh+0.4"><icon name="receipt-text" x="790" y="184" size="46" /><text class="sm" x="790" y="332" text-anchor="middle">Sales<tspan x="790" dy="42">invoice</tspan></text></g>
<g data-at="bk"><icon name="notebook-pen" x="1125" y="184" size="46" /><text class="sm" x="1125" y="332" text-anchor="middle">Sales<tspan x="1125" dy="42">journal</tspan></text></g>
<g data-at="bk+0.2"><icon name="book-text" x="1460" y="184" size="46" /><text class="sm" x="1460" y="332" text-anchor="middle">General<tspan x="1460" dy="42">ledger</tspan></text></g>
<path d="M30 416H890" stroke="var(--green)" stroke-width="4" stroke-linecap="round" data-at="src" data-fx="left" data-hide="1" />
<text x="455" y="476" text-anchor="middle" data-at="src" hl="src2*">Source documents</text>
<path d="M1030 416H1550" stroke="var(--quiet)" stroke-width="4" stroke-linecap="round" data-at="bk" data-fx="left" data-hide="1" />
<text x="1292" y="476" text-anchor="middle" data-at="bk" hl="bk2*">The books</text>
text @same One line, and __@same2* two ends to start from__
```

Polar Inc. [ti1] builds bicycles. Here's [po] what one sale looks like. [po2] A customer orders some bikes, [po3] the warehouse ships them, [po4] and the office bills them, and records them. [tr] Each step [ti2] leaves a record behind. [c1] There's [h1] the order. [c2] There's [h2] a shipping document, which the warehouse fills out when the bikes leave. [c3] Then [h3] the invoice. [c4] The sale goes in [h4] the sales journal, [c5] and the total goes to [h5] the general ledger. [wh] The [ti3] papers on the left are [src] what the exam calls [src2] source documents. They're made when something really happens. [bk] And on the right are [bk2] the books. Vouching and tracing [same] both go along this line. They just start from [same2] different ends of it.

## From the books, back to the papers (vouch)

```screen
# Vouching starts in __@ti1 the journal__
svg h=400
<trail y="268" stops="va 1400, va2 997, va3 593, va4 190" />
<g data-at="va"><icon name="notebook-pen" x="1400" y="184" size="46" /><text class="sm" x="1400" y="332" text-anchor="middle" hl="va*">Sales<tspan x="1400" dy="42">journal</tspan></text></g>
<g data-at="va2"><icon name="receipt-text" x="997" y="184" size="46" /><text class="sm" x="997" y="332" text-anchor="middle">Sales<tspan x="997" dy="42">invoice</tspan></text></g>
<g data-at="va3"><icon name="truck" x="593" y="184" size="46" /><text class="sm" x="593" y="332" text-anchor="middle">Shipping<tspan x="593" dy="42">document</tspan></text></g>
<g data-at="va4"><icon name="shopping-cart" x="190" y="184" size="46" /><text class="sm" x="190" y="332" text-anchor="middle">Customer's<tspan x="190" dy="42">order</tspan></text></g>
<arrow x="152" y="20" width="1248" class="gray" way="back" data-at="vb" text="Vouching goes back: is it real?" />
--- @jr
# Is each recorded sale __@ti2 real__?
svg h=500
<rect x="0" y="0" width="655" height="490" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" />
<rect x="925" y="0" width="655" height="490" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" />
<g style="font-family:'Source Serif 4',serif">
<text x="965" y="70" font-weight="500" hl="from*">Sales journal</text><path class="gr" d="M40 104H615" />
<text x="40" y="70" font-weight="500">Shipping documents</text><path class="gr" d="M965 104H1540" />
<text x="965" y="178">Cub Entertainment</text><text x="1540" y="178" text-anchor="end">$4,200</text>
<text x="40" y="178">Cub Entertainment</text><text x="615" y="178" text-anchor="end" class="ax">December 28</text>
<text x="965" y="262">Grizzly Inc.</text><text x="1540" y="262" text-anchor="end">1,900</text>
<text x="40" y="262">Grizzly Inc.</text><text x="615" y="262" text-anchor="end" class="ax">December 29</text>
<text x="965" y="346" hl="v3b=yellow*">Kodiak Partners</text><text x="1540" y="346" text-anchor="end">9,600</text>
<text x="40" y="346">Panda Industries</text><text x="615" y="346" text-anchor="end" class="ax">December 30</text>
<text x="965" y="430">Sloth Security</text><text x="1540" y="430" text-anchor="end">2,700</text>
<text x="40" y="430">Sloth Security</text><text x="615" y="430" text-anchor="end" class="ax">December 31</text>
</g>
<path data-at="v1" data-fx="fade" d="M676 165H904M696 151L676 165L696 179" fill="none" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" />
<path data-at="v2" data-fx="fade" d="M676 249H904M696 235L676 249L696 263" fill="none" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" />
<path data-at="v3" data-fx="fade" d="M736 333H904" fill="none" stroke="var(--quiet)" stroke-width="4" stroke-dasharray="14 10" /><g data-at="v3b" data-fx="fade" data-hide="1"><circle cx="700" cy="333" r="24" fill="var(--quiet)" /><path d="M691 324L709 342M709 324L691 342" stroke="#ffffff" stroke-width="5" stroke-linecap="round" /></g>
<path data-at="v4" data-fx="fade" d="M676 417H904M696 403L676 417L696 431" fill="none" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" />
--- @hi
# This one sale makes the total __@ti3=yellow too high__
stack max=18400 Polar Inc.'s last four recorded sales
- @hi gray 8800 $8,800 ;; Real sales
- @hi1 (hatch) 9600 __@hi2=yellow $9,600__ ;; Never happened
text @occ Vouching tests __@occ2* occurrence__, or __@exi* existence__ for a balance
--- @ev
# Sometimes you go back __@ti4 to the thing itself__
logo evergrande
[left 38]
image empty-lot 1:1 w=490
[right]
list plain
- @evg Evergrande, a __@evg1 large developer__, recorded // __@evg2=yellow almost $80 billion__ too much revenue
- @ev1 Its auditor passed some projects // as __@ev1b ready for buyers__
- @vac Some were still "__@vac2=line a piece of vacant land__"
small @ev China Securities Regulatory Commission, and the Boston Globe, September 13, 2024
--- @rec
# Its auditor had __@ti5 records of site visits__
logo evergrande
svg h=300
<many name="file-text" count="100" across="25" x="0" y="10" size="40" step="62" green="12" data-at="n88" />
text @n88 About __@n88b=yellow 88 of every 100__ did not match what was really done
text @swp Its auditor let it swap some sites, and leave others out: // when you vouch, __@swp2* you pick the items__
small @rec The regulator's statement, September 13, 2024
```

Let's vouch first. We [ti1] start in [va] the sales journal, and [vb] we go back: [va2] to the invoice, [va3] the shipping document, [va4] and the order. [jr] Here are the last four sales of the year, and we ask if each one is [ti2] real. [from] We pick from the journal. [v1] Cub Entertainment has a shipping document. [v2] So does Grizzly. [v4] So does Sloth. [v3] But for Kodiak Partners, [v3b] there's nothing. We ask why, and we look for an order, or a payment. There isn't one. [hi] Somebody recorded a sale that [hi1] never happened, so this one makes Polar's total [hi2] $9,600 [ti3] too high. [occ] That's what vouching finds. The assertion is [occ2] occurrence, or, for a balance, [exi] existence. [ev] And sometimes, you go back [ti4] to the thing itself. [evg] Evergrande was one of China's [evg1] largest property developers. China's securities regulator said that it had recorded [evg2] almost $80 billion too much revenue, over two years. [ev1] Its auditor had passed some of its projects as [ev1b] ready for buyers. But when the regulator went to look, some were still, quote, [vac] [vac2] "a piece of vacant land." [rec] The auditor had [ti5] records of visits to the building sites. [n88] But in 2024, the regulator said that about [n88b] 88 percent of them didn't match what had really been done. [swp] And it said that the auditor had let the company swap some of the sites, and leave others out. So when you vouch, [swp2] you pick the items.

## From the papers, forward to the books (trace)

```screen
# Tracing starts with __@ti1 the papers__
svg h=400
<trail y="268" stops="ta 190, ta2 593, ta3 997, ta4 1400" />
<g data-at="ta"><icon name="truck" x="190" y="184" size="46" /><text class="sm" x="190" y="332" text-anchor="middle" hl="ta*">Shipping<tspan x="190" dy="42">document</tspan></text></g>
<g data-at="ta2"><icon name="receipt-text" x="593" y="184" size="46" /><text class="sm" x="593" y="332" text-anchor="middle">Sales<tspan x="593" dy="42">invoice</tspan></text></g>
<g data-at="ta3"><icon name="notebook-pen" x="997" y="184" size="46" /><text class="sm" x="997" y="332" text-anchor="middle">Sales<tspan x="997" dy="42">journal</tspan></text></g>
<g data-at="ta4"><icon name="book-text" x="1400" y="184" size="46" /><text class="sm" x="1400" y="332" text-anchor="middle">General<tspan x="1400" dy="42">ledger</tspan></text></g>
<arrow x="190" y="20" width="1248" class="green" data-at="tb" text="Tracing goes forward: was it recorded?" />
--- @sj
# Was each shipment __@ti2 recorded__?
svg h=500
<rect x="0" y="0" width="655" height="490" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" />
<rect x="925" y="0" width="655" height="490" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" />
<g style="font-family:'Source Serif 4',serif">
<text x="965" y="70" font-weight="500">Sales journal</text><path class="gr" d="M40 104H615" />
<text x="40" y="70" font-weight="500" hl="from*">Shipping documents</text><path class="gr" d="M965 104H1540" />
<text x="965" y="178">Cub Entertainment</text><text x="1540" y="178" text-anchor="end">$4,200</text>
<text x="40" y="178">Cub Entertainment</text><text x="615" y="178" text-anchor="end" class="ax">December 28</text>
<text x="965" y="262">Grizzly Inc.</text><text x="1540" y="262" text-anchor="end">1,900</text>
<text x="40" y="262">Grizzly Inc.</text><text x="615" y="262" text-anchor="end" class="ax">December 29</text>
<text x="965" y="346">Kodiak Partners</text><text x="1540" y="346" text-anchor="end">9,600</text>
<text x="40" y="346" hl="v3b=yellow*">Panda Industries</text><text x="615" y="346" text-anchor="end" class="ax">December 30</text>
<text x="965" y="430">Sloth Security</text><text x="1540" y="430" text-anchor="end">2,700</text>
<text x="40" y="430">Sloth Security</text><text x="615" y="430" text-anchor="end" class="ax">December 31</text>
</g>
<path data-at="v1" data-fx="fade" d="M676 165H904M884 151L904 165L884 179" fill="none" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" />
<path data-at="v2" data-fx="fade" d="M676 249H904M884 235L904 249L884 263" fill="none" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" />
<path data-at="v3" data-fx="fade" d="M676 333H844" fill="none" stroke="var(--quiet)" stroke-width="4" stroke-dasharray="14 10" /><g data-at="v3b" data-fx="fade" data-hide="1"><circle cx="880" cy="333" r="24" fill="var(--quiet)" /><path d="M871 324L889 342M889 324L871 342" stroke="#ffffff" stroke-width="5" stroke-linecap="round" /></g>
<path data-at="v4" data-fx="fade" d="M676 417H904M884 403L904 417L884 431" fill="none" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" />
--- @fell
# One shipping paper __@ti3=yellow never got to the office__
[left 38]
image fallen-slip 1:1 w=500
[right]
list plain
- @lft The bikes left on December 30
- @lo This mistake makes the total // __@lo2=yellow $3,100 too low__
text @cmp Tracing tests __@cmp2* completeness__
```

Now turn around. We [ti1] start with [ta] the shipping documents, and [tb] go forward, [ta2] to the invoice, [ta3] the sales journal, [ta4] and the ledger. [sj] The question now is if each shipment was [ti2] recorded. [from] We pick from the shipping documents, and we get them from the warehouse. [v1] Cub's is in the journal. [v2] So is Grizzly's. [v4] So is Sloth's. [v3] But Panda Industries, on December 30, [v3b] isn't there. [fell] The warehouse kept a copy, but the office's copy got lost, and [ti3] never got there. [lft] So the bikes left, and nobody recorded the sale. [lo] This one makes Polar's total [lo2] $3,100 too low. [cmp] That's what tracing finds: something that was left out. The assertion is [cmp2] completeness.

## What each test can't find (both)

```screen
# __@ti1 Two mistakes__, and two tests
bridge h=470 $
- @b0 (start) Recorded | 18,400
- @b1 Vouching finds | -9,600
- @b2 Tracing finds | +3,100
- @b3 (total) What really happened | 11,900
--- @cant
# Neither test finds __@ti2=yellow the other mistake__
table You pick from | The fake sale | The missing sale
- @x1 __@x1b The sales journal__ | Found | @n1 __@n1b=yellow It is not in there__
- @x2 __@x2b The shipping documents__ | @n2 __@n2b=yellow There isn't one__ | Found
--- @dbl
# Would it help to __@ti3 test more__?
[left 38]
image bike-boxes 1:1 w=500
[right]
list
- (x@d1) @d1 Trace 80 shipments, not 40: // you still __@d1b=yellow never see a fake sale__
- (v@d2) @d2 __@d2b* Turn around__, and vouch the sales
--- @which
# So ask __@ti4 which mistake__ worries you
cards h=330
- @k1 ![empty-lot] Something may __@k1b=yellow not be real__ ;; @k1c __@k1d* Vouch__ from the books
- @k2 ![fallen-slip] Something may __@k2b=yellow be missing__ ;; @k2c __@k2d* Trace__ from the papers
--- @oth
# Neither one answers __@ti6 every question__
cards h=210
- @oa ![wallet] __@oa2 Will they pay?__ ;; @oa3 Look at __@oa4 cash // that comes in later__
- @ob ![deed] __@ob2 Who owns it?__ ;; @ob3 Read __@ob4 the title, // and the loan papers__
- @oc ![notes] __@oc2 Are the notes clear?__ ;; @oc3 __@oc4 Read them__
text @od All of these are __@od2* tests of details__
--- @exam
# The exam tells you __@ti5 where the test starts__
[left 34]
image student 1:1 w=440
[right]
note @m1 "Selects __@m1b=line recorded sales__, // and looks at the shipping documents" ;; @m1c __@m1d* Vouching__, for occurrence
note @m2 "Selects __@m2b=line receiving reports__, // and compares them // to the purchases journal" ;; @m2c __@m2d* Tracing__, for completeness
```

So Polar has [ti1] two mistakes. [b0] It recorded $18,400. [b1] Take out the $9,600 sale that vouching found, [b2] add the $3,100 sale that tracing found, [b3] and what really happened is $11,900. [cant] But look at what each test [ti2] can't do. [x1] When you pick from [x1b] the journal, you can never pick Panda's sale, because [n1b] [n1] it isn't in there. [x2] When you pick from [x2b] the shipping documents, you can never pick Kodiak's, because [n2] [n2b] there isn't one. [dbl] And [ti3] testing more won't help. [d1] Say that you're worried about fake sales, and you trace 80 shipments instead of 40. You [d1b] still won't see one. The plan sounds careful, but it goes the wrong way. [d2] You have to [d2b] turn around. [which] So before you pick anything, ask [ti4] which mistake you're worried about. [k1] Could something in the books [k1b] not be real? [k1c] Then you [k1d] vouch. [k2] Could something real [k2b] be missing? [k2c] Then you [k2d] trace. [oth] And neither direction answers [ti6] every question. [oa] [oa2] Will the customer pay? [oa3] For that, look at [oa4] the cash that comes in after year-end. [ob] [ob2] Who owns the equipment? [ob3] Read [ob4] the title, and the loan papers. [oc] And [oc2] are the notes clear and complete? [oc3] [oc4] Read them. [od] All of these are called [od2] tests of details, because you look at the items themselves, one at a time. [exam] And in an exam question, look for [ti5] what the auditor picks from. [m1] If it says, "selects [m1b] recorded sales," the test starts in the books. [m1c] So that's [m1d] vouching. [m2] If it says, "selects [m2b] receiving reports," it starts with the papers. [m2c] So that's [m2d] tracing.

## Bills, inventory, and payroll (turn)

```screen
# With bills, the worry is __@ti1 what is missing__
svg h=400
<trail y="268" stops="rr 190, bi 795, pj 1400" />
<g data-at="rr"><icon name="package-check" x="190" y="184" size="46" /><text class="sm" x="190" y="332" text-anchor="middle" hl="rr*">Receiving<tspan x="190" dy="42">report</tspan></text></g>
<g data-at="bi"><icon name="file-text" x="795" y="184" size="46" /><text class="sm" x="795" y="332" text-anchor="middle">Supplier's<tspan x="795" dy="42">bill</tspan></text></g>
<g data-at="pj"><icon name="notebook-pen" x="1400" y="184" size="46" /><text class="sm" x="1400" y="332" text-anchor="middle">Purchases<tspan x="1400" dy="42">journal</tspan></text></g>
<arrow x="190" y="20" width="1250" class="green" data-at="ap2" text="From the receiving report to the journal: completeness" />
--- @inv
# At a count, __@ti2 the sheet is the books__
[left 38]
image shelf-count 1:1 w=480
[right]
list plain
- @iv1 Pick a line on the sheet: // __@iv1b find it on the shelf__
- @iv2 Pick a box on the shelf: // __@iv2b find it on the sheet__
--- @inv2
# It is __@ti3 the same line__ again
svg h=570
<trail y="268" stops="st 190, st+0.3 1400" />
<g data-at="st"><icon name="package" x="190" y="184" size="46" /><text class="sm" x="190" y="332" text-anchor="middle">The goods<tspan x="190" dy="42">on the shelf</tspan></text></g>
<g data-at="st+0.3"><icon name="clipboard-list" x="1400" y="184" size="46" /><text class="sm" x="1400" y="332" text-anchor="middle">The count<tspan x="1400" dy="42">sheet</tspan></text></g>
<arrow x="152" y="466" width="1250" class="gray" way="back" data-at="sh1" text="From the sheet: existence" />
<arrow x="190" y="20" width="1250" class="green" data-at="sh2" text="From the shelf: completeness" />
--- @pay
# Payroll has __@ti4 a worker at one end__
svg h=570
<trail y="268" stops="py 190, py+0.3 1400" />
<g data-at="py"><icon name="clock" x="190" y="184" size="46" /><text class="sm" x="190" y="332" text-anchor="middle">The time<tspan x="190" dy="42">card</tspan></text></g>
<g data-at="py+0.3"><icon name="book-text" x="1400" y="184" size="46" /><text class="sm" x="1400" y="332" text-anchor="middle">The payroll<tspan x="1400" dy="42">register</tspan></text></g>
<arrow x="152" y="466" width="1250" class="gray" way="back" data-at="py1" text="From the register to the time card: occurrence" />
<arrow x="190" y="20" width="1250" class="green" data-at="py2" text="From the time card to the register: completeness" />
```

This works for much more than sales. With bills, the usual worry is [ti1] what's missing, because leaving one out makes a company look like it owes less. So we start with [rr] the receiving reports, which show what came in. [ap2] And we trace forward, [bi] past the supplier's bill, [pj] to the purchases journal. That's completeness. [inv] At an inventory count, the books are [ti2] the count sheet. [iv1] You can pick a line on the sheet, and [iv1b] go and find it on the shelf. [iv2] Or you can pick a box on the shelf, and [iv2b] look for it on the sheet. Auditors do both. [inv2] So [st] it's [ti3] the same line again. [sh1] Go from the sheet to the shelf, and you're testing existence: is it really there? [sh2] Go from the shelf to the sheet, and you're testing completeness: did they count it? [pay] And payroll [ti4] has a worker at one end. [py] The time card shows the work, and the payroll register is the books. [py1] Go back from the register, and you can find a worker who doesn't exist. [py2] Go forward from the time cards, and you can find work that was never recorded.

## How do you choose what to test? (pick)

```screen
# There are __@ti1 three ways__ to choose
svg h=430
<many name="receipt-text" count="40" across="8" x="0" y="10" size="40" step="56" green="1 2 3 4 5 6 7 8 9 10 11 12 13 14 15 16 17 18 19 20 21 22 23 24 25 26 27 28 29 30 31 32 33 34 35 36 37 38 39 40" data-at="al" />
<text x="0" y="362" font-weight="500" data-at="al" hl="al2*">All of them</text>
<text x="0" y="412" class="ax" data-at="al">If few, or by computer</text>
<many name="receipt-text" count="40" across="8" x="565" y="10" size="40" step="56" green="4 11 22 37" data-at="sp" />
<text x="565" y="362" font-weight="500" data-at="sp" hl="sp2*">Specific ones</text>
<text x="565" y="412" class="ax" data-at="sp">Over $10,000, or odd</text>
<many name="receipt-text" count="40" across="8" x="1130" y="10" size="40" step="56" green="2 9 13 18 24 27 33 40" data-at="sa" />
<text x="1130" y="362" font-weight="500" data-at="sa" hl="sa2*">A sample</text>
<text x="1130" y="412" class="ax" data-at="sa">Each one had a chance</text>
--- @lst
# What do the results __@ti2 tell you__?
text @pj To project: __@pj2* use the results to estimate the rest__
table | You learn about | Can you project it?
- @t0 __@t0b All of them__ | Everything | Nothing left to project
- @t1 __@t1b Specific items__ | __@t1c=yellow Only those items__ | @t1d __@t1e=yellow* No__
- @t2 __@t2b A sample__ | __@t2c* All the items it came from__ | @t2d __@t2e* Yes__
```

So you know where to start. How do you choose which ones to test? There are [ti1] three ways. [al] You can test [al2] all of them, if there are only a few and they're large, or if a computer can check every line. [sp] You can pick [sp2] specific ones, like every sale over $10,000, or the ones that look odd. [sa] Or you can take [sa2] a sample, where every sale has a chance of being picked. [lst] So what do the results [ti2] tell you? [pj] The question is if you can project them, which means that you [pj2] use them to estimate the rest. [t0] If you test [t0b] everything, you know about everything. [t1] With [t1b] specific items, you learn about [t1c] those items, and nothing else, [t1d] so you [t1e] can't project what you find. If the rest could be materially wrong, it needs a test of its own. [t2] With [t2b] a sample, you learn about [t2c] everything that it came from, [t2d] so you [t2e] can.

## When you find a mistake (error)

```screen
# One sale was __@ti1 recorded twice__
stack max=5000000 Polar Inc.'s sales
- @e2 gray 4500000 $4,500,000 ;; Not tested
- @e1 green 500000 __@e1b $500,000__ ;; Our sample
list numbers
- @q1 __@q1b Why__ did it happen?
- @q2 Is it __@q2b really a mistake__?
- @q3 __@q3b How much__ is it? ;; $4,000 too high
--- @cl
# "That only __@ti2=line happened once__"
[left 38]
image shrug 1:1 w=470
[right]
big @cl2 "The power went out. // Just fix __@cl2+0.8=line that one__."
list
- (x@no) @no Fix one, and forget the rest
- (v@yes) @yes A sample __@yes2* stands for all the sales__
text @pr So the rest may have __@pr2=yellow mistakes, too__
--- @proj
# So __@ti3 project the mistake__
table | Sales | Mistakes
- @r1 Our sample | $500,000 | __@r1b $4,000__
- @r2 Share of it that is wrong | @r2 | __@r2b 0.8%__
- @r3 All of Polar Inc.'s sales | $5,000,000 | __@r4* $40,000__
text @iso U.S. standards have __@iso2=yellow* no exception__, // even for a mistake that looks like it happened once
```

Last, say that you find a mistake. [e1] We vouched a sample of [e1b] $500,000, [e2] out of Polar's $5 million of sales for the year, and [ti1] one sale was recorded twice. We ask three things. [q1] [q1b] Why did it happen? It may have happened to other sales, too. [q2] Is it [q2b] really a mistake? [q3] And [q3b] how much is it? It's $4,000. [cl] Polar's clerk says, "That only [ti2] happened once. [cl2] The power went out. Just fix that one." [no] But we can't fix one sale, and forget the rest. [yes] A sample [yes2] stands for all the sales that it came from. [pr] So if it has a mistake in it, the rest [pr2] may have mistakes, too. [proj] So we [ti3] project the mistake. [r1] We found [r1b] $4,000 in a sample of $500,000. [r2] That's [r2b] 0.8% of it. [r3] Now take 0.8% of all $5 million of sales, and that's [r4] $40,000. [iso] Even if it really was a one-time thing, U.S. standards have [iso2] no exception for that. It gets projected with the rest.

## Which way are you going? (recap)

```screen
# It all depends on where you start
recap
- @r1 :undo-2: Vouching | From __@z1* the books__ back to the papers
- @r2 :trending-up: It finds | What is __@z2* not real__: occurrence, or existence
- @r3 :redo-2: Tracing | From __@z3* the papers__ forward to the books
- @r4 :trending-down: It finds | What is __@z4* missing__: completeness
- @r5 :list-checks: Choosing items | Only __@z5* a sample__ tells you about the rest
- @r6 :calculator: A mistake in a sample | __@z6 Project it__, always
```

So here it is. [r1] Vouching goes from [z1] the books back to the papers. [r2] It finds what's [z2] not real, so amounts that are too high. That's occurrence, or existence. [r3] Tracing goes from [z3] the papers forward to the books. [r4] It finds what's [z4] missing, so amounts that are too low. That's completeness. [r5] Of the three ways to choose, only [z5] a sample tells you about the items that you didn't test. [r6] And a mistake in a sample [z6] gets projected, always.

## Where to go next (outro)

[links] So before you pick a single item, decide which mistake you're looking for, and you'll know where to start. [next] In the next video, we'll interview a sales manager, who says one sentence that doesn't fit. [date] Bye for now.
