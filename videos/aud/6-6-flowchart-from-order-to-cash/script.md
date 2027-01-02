---
number: 6.6
title: Draw the flowchart: // from order to cash
subtitle: One sale, one shape at a time, until the holes show
bear: painting
voice: Reece
spoken: shine
links: Business Processes and Walkthroughs: the chapter, practice questions, and simulations
---

## What a flowchart is for (hook)

```screen
# A drawing of __@what how a process works__
svg h=330
<g data-at="shp"><rect x="4" y="60" width="200" height="110" rx="4" fill="#ffffff" stroke="var(--text)" stroke-width="4" /><text x="104" y="128" text-anchor="middle">A step</text></g>
<g data-at="shp2"><path d="M214 115H372M356 105L372 115L356 125" fill="none" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" /><path d="M420 60H650L610 170H380Z" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><text x="515" y="128" text-anchor="middle">A document</text></g>
<g data-at="shp3"><path d="M638 115H786M770 105L786 115L770 125" fill="none" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" /><path d="M940 25L1088 115L940 205L792 115Z" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><text x="940" y="107" text-anchor="middle">A</text><text x="940" y="149" text-anchor="middle">question</text></g>
list plain
- @how It shows __@how+0.3* how a number gets // into the financial statements__
- @whr And __@whr+0.3* where it could go wrong__
--- @hsy
# When one part of the path __@prb+1.2=yellow breaks__
logo hershey
svg h=420
<trail y="250" stops="hsy+1 170, sys 620, sys+1.2 1070, sys+2.2 1460" />
<g data-at="hsy+1"><picture name="supermarket" x="170" y="215" width="250" height="200" /><text x="170" y="324" text-anchor="middle">Order</text></g>
<g data-at="sys"><picture name="warehouse" x="620" y="215" width="250" height="200" /><text x="620" y="324" text-anchor="middle" hl="prb2=yellow*">Warehouse</text></g>
<g data-at="sys+1.2"><picture name="truck" x="1070" y="215" width="220" height="200" /><text x="1070" y="324" text-anchor="middle">Truck</text></g>
<g data-at="sys+2.2"><picture name="invoice" x="1460" y="215" width="220" height="200" /><text x="1460" y="324" text-anchor="middle">Bill</text></g>
text @lst Its annual report spoke of "__@lst+0.4=line lost sales__"
small Hershey Foods Corporation, Form 10-K for 1999
```

A flowchart is a drawing of [what] how a process works. [shp] Each shape is a step, [shp2] a document, [shp3] or a question, and the arrows show what comes next. An auditor draws one to see [how] how a number gets into the financial statements, and [whr] where it could go wrong on the way. [hsy] That path matters. In 1999, Hershey, the candy company, switched on a new computer system [sys] for taking orders, shipping, and billing. [prb] The orders came in, but it had trouble [prb2] in its warehouses and with filling the orders, right before Halloween. [lst] And it lost sales. [title] In this video, we'll [pick] pick a process, [draw money] draw it one shape at a time, and [holes] find three holes in it. Then [wrong] we'll ask what they could do to the numbers, [fix] close them, try [page6] one more page, and [forms] see when something else works better than a flowchart.

## Pick the process first (pick)

```screen
# Start with __@big a number that matters__
table __@sig+0.2* Significant account__ | The process that makes it
- @otc Sales and receivables | __@otc+1.6* Order to cash__
- @ptp Purchases and payables | __@ptp+1.6* Purchase to pay__
- @pay Wages | __@pay+0.6* Payroll__
- @cls Every account | __@cls+1.2* The close__, in every audit
text @svc If __@svc+0.4 another company__ does part of the work, // draw __@svc2* that part, too__
--- @bbb
# __@bbb+0.3 Black Bear Bikes__ tells us how it sells
[left 38]
image six-pages 1:1 w=500
[right]
big Black Bear Bikes
list plain
- @sel It sells bikes __@sel+0.4 to bike shops__
- @pgs It gave the auditor __@pgs+0.6 six pages__
- @snd They __@snd+0.3=yellow sound fine__ when you read them
```

You don't draw everything that a company does. You start with [big] a number that matters, which auditors call [sig] a significant account, and ask which process makes it. [otc] Sales and receivables come from order to cash. [ptp] Purchases and payables come from purchase to pay. [pay] Wages come from payroll. [cls] And one process touches every account, the close at the end of the year. That one matters in every audit. [svc] And if another company does part of the work, like a payroll service, [svc2] that part belongs in your drawing, too. [bbb] Our client is Black Bear Bikes. [sel] It sells bikes to bike shops, so sales is the number that we're after. [pgs] It gave us six pages that describe how it sells a bike. [snd] And they sound fine when you read them. So let's draw them.

## The order comes in (draw)

```screen
# It starts with __@ord+0.8 an order__
svg h=640
<g data-at="st!" data-fx="fade"><rect x="2" y="190" width="166" height="92" rx="46" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><text x="85" y="249" text-anchor="middle">Start</text></g>
<g data-at="ord!" data-fx="fade"><path d="M174 236L300 236M286.3 244.2L300 236L286.3 227.8" fill="none" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" /><path d="M335 190H495L465 282H305Z" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><text x="400" y="249" text-anchor="middle">Order</text></g>
<g data-at="st2!"><text x="0" y="470" hl="st2+0.1*">A rounded box</text><text x="290" y="470">Where a process starts, or ends</text></g><g data-at="par!"><text x="0" y="540" hl="par+0.3*">A slanted box</text><text x="290" y="540">A document, or anything else that goes in or comes out</text></g><g data-at="wav!"><path d="M1150 176H1310V282C1270 250 1200 326 1150 290Z" fill="#ffffff" stroke="var(--quiet)" stroke-width="4" stroke-linejoin="round" /><text class="ax" x="1230" y="370" text-anchor="middle">The older way</text></g>
--- @typ
# Then somebody __@typ+1 types it in__
svg h=640
<g><rect x="2" y="190" width="166" height="92" rx="46" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><text x="85" y="249" text-anchor="middle">Start</text></g>
<g><path d="M174 236L300 236M286.3 244.2L300 236L286.3 227.8" fill="none" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" /><path d="M335 190H495L465 282H305Z" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><text x="400" y="249" text-anchor="middle">Order</text></g>
<g data-at="typ!" data-fx="fade"><picture name="ana" x="800" y="176" width="170" height="150" /></g>
<g data-at="typ!" data-fx="fade"><path d="M486 236L708 236M694.3 244.2L708 236L694.3 227.8" fill="none" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" /><rect x="715" y="190" width="170" height="92" rx="4" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><text x="800" y="249" text-anchor="middle">Type it in</text></g>
<g data-at="fil!" data-fx="fade"><path d="M800 286L800 342M791.8 328.3L800 342L808.2 328.3" fill="none" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" /><path d="M710 365V439A90 15 0 0 0 890 439V365" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><ellipse cx="800" cy="365" rx="90" ry="15" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><text x="800" y="425" text-anchor="middle">Order file</text></g>
<g data-at="stp!"><text x="0" y="540" hl="stp+0.8*">A plain box</text><text x="290" y="540">A step</text></g><g data-at="cyl!"><text x="0" y="610" hl="cyl+0.2*">A cylinder</text><text x="290" y="610">A file, where data is kept</text></g>
--- @crd
# Then comes __@dia+0.1 a question__
svg h=640
<g><rect x="2" y="190" width="166" height="92" rx="46" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><text x="85" y="249" text-anchor="middle">Start</text></g>
<g><path d="M174 236L300 236M286.3 244.2L300 236L286.3 227.8" fill="none" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" /><path d="M335 190H495L465 282H305Z" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><text x="400" y="249" text-anchor="middle">Order</text></g>
<g><picture name="ana" x="800" y="176" width="170" height="150" /></g>
<g><path d="M486 236L708 236M694.3 244.2L708 236L694.3 227.8" fill="none" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" /><rect x="715" y="190" width="170" height="92" rx="4" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><text x="800" y="249" text-anchor="middle">Type it in</text></g>
<g><path d="M800 286L800 342M791.8 328.3L800 342L808.2 328.3" fill="none" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" /><path d="M710 365V439A90 15 0 0 0 890 439V365" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><ellipse cx="800" cy="365" rx="90" ry="15" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><text x="800" y="425" text-anchor="middle">Order file</text></g>
<g data-at="crd!" data-fx="fade"><path d="M889 236L984 236M970.3 244.2L984 236L970.3 227.8" fill="none" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" /><path d="M1110 161L1230 236L1110 311L990 236Z" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><text x="1110" y="228" text-anchor="middle">Credit</text><text x="1110" y="270" text-anchor="middle">OK?</text></g>
<g data-at="gsh!" data-fx="fade"><picture name="gus" x="1400" y="176" width="170" height="150" /></g>
<g data-at="gsh!" data-fx="fade"><path d="M1234 236L1308 236M1294.3 244.2L1308 236L1294.3 227.8" fill="none" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" /><text x="1268" y="216" class="ax" text-anchor="middle">Yes</text><rect x="1315" y="190" width="170" height="92" rx="4" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><text x="1400" y="249" text-anchor="middle">Ship it</text></g>
<g data-at="dia2!"><text x="0" y="540" hl="dia2+0.1*">A diamond</text><text x="290" y="540">A question</text></g><g data-at="two!"><text x="290" y="610" hl="two+0.1*">Two ways out</text></g>
```

[st] It starts when a shop wants bikes, [st2] and a rounded box is where a process starts, or ends. [ord] The shop sends an order. That's a document, [par] so it gets a slanted box. [wav] In an older audit file, you might see one with a wavy bottom. It means the same thing. [typ] Ana, in sales, types it in. [stp] A step like that is a plain box. [fil] Now the order's in the computer, [cyl] and a cylinder is a file. [crd] Next, the computer checks the shop's credit limit. [dia] That's a question, [dia2] so it's a diamond, and it should have [two] two ways out. If the answer is yes, [gsh] Gus, in the warehouse, ships the bikes.

## The money comes in (money)

```screen
# Then, __@bil+1 the bill__ and __@pd+0.8 the cash__
svg h=640
<g><rect x="2" y="190" width="166" height="92" rx="46" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><text x="85" y="249" text-anchor="middle">Start</text></g>
<g><path d="M174 236L300 236M286.3 244.2L300 236L286.3 227.8" fill="none" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" /><path d="M335 190H495L465 282H305Z" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><text x="400" y="249" text-anchor="middle">Order</text></g>
<g><picture name="ana" x="800" y="176" width="170" height="150" /></g>
<g><path d="M486 236L708 236M694.3 244.2L708 236L694.3 227.8" fill="none" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" /><rect x="715" y="190" width="170" height="92" rx="4" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><text x="800" y="249" text-anchor="middle">Type it in</text></g>
<g><path d="M800 286L800 342M791.8 328.3L800 342L808.2 328.3" fill="none" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" /><path d="M710 365V439A90 15 0 0 0 890 439V365" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><ellipse cx="800" cy="365" rx="90" ry="15" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><text x="800" y="425" text-anchor="middle">Order file</text></g>
<g><path d="M889 236L984 236M970.3 244.2L984 236L970.3 227.8" fill="none" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" /><path d="M1110 161L1230 236L1110 311L990 236Z" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><text x="1110" y="228" text-anchor="middle">Credit</text><text x="1110" y="270" text-anchor="middle">OK?</text></g>
<g><picture name="gus" x="1400" y="176" width="170" height="150" /></g>
<g><path d="M1234 236L1308 236M1294.3 244.2L1308 236L1294.3 227.8" fill="none" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" /><text x="1268" y="216" class="ax" text-anchor="middle">Yes</text><rect x="1315" y="190" width="170" height="92" rx="4" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><text x="1400" y="249" text-anchor="middle">Ship it</text></g>
<g data-at="sdc!" data-fx="fade"><path d="M1380 286L1380 512M1371.8 498.3L1380 512L1388.2 498.3" fill="none" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" /><path d="M1286 515H1508L1474 625H1252Z" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><text x="1380" y="562" text-anchor="middle">Shipping</text><text x="1380" y="604" text-anchor="middle">document</text></g>
<g data-at="bil!" data-fx="fade"><picture name="rosa" x="966" y="544" width="150" height="126" /></g>
<g data-at="bil!" data-fx="fade"><path d="M800 458L800 518M791.8 504.3L800 518L808.2 504.3" fill="none" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" /><rect x="715" y="524" width="170" height="92" rx="4" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><text x="800" y="583" text-anchor="middle">Bill it</text></g>
<g data-at="inv!" data-fx="fade"><path d="M711 570L664 570M677.7 561.8L664 570L677.7 578.2" fill="none" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" /><path d="M510 524H664L634 616H480Z" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><text x="572" y="583" text-anchor="middle">Invoice</text></g>
<g data-at="pd!" data-fx="fade"><path d="M486 570L438 570M451.7 561.8L438 570L451.7 578.2" fill="none" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" /><rect x="263" y="524" width="170" height="92" rx="4" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><text x="348" y="583" text-anchor="middle">Get paid</text></g>
<g data-at="led!" data-fx="fade"><path d="M259 570L196 570M209.7 561.8L196 570L209.7 578.2" fill="none" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" /><path d="M28 533V607A80 15 0 0 0 188 607V533" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><ellipse cx="108" cy="533" rx="80" ry="15" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><text x="108" y="593" text-anchor="middle" hl="fin*">Ledger</text></g>
--- @fiv
# __@pnt* Five words__ __@fiv+0.6 to look for__
svg h=640
<g><rect x="2" y="190" width="166" height="92" rx="46" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><text x="85" y="249" text-anchor="middle">Start</text></g>
<g><path d="M174 236L300 236M286.3 244.2L300 236L286.3 227.8" fill="none" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" /><path d="M335 190H495L465 282H305Z" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><text x="400" y="249" text-anchor="middle">Order</text></g>
<g><picture name="ana" x="800" y="176" width="170" height="150" /></g>
<g><path d="M486 236L708 236M694.3 244.2L708 236L694.3 227.8" fill="none" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" /><rect x="715" y="190" width="170" height="92" rx="4" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><text x="800" y="249" text-anchor="middle">Type it in</text></g>
<g><path d="M800 286L800 342M791.8 328.3L800 342L808.2 328.3" fill="none" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" /><path d="M710 365V439A90 15 0 0 0 890 439V365" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><ellipse cx="800" cy="365" rx="90" ry="15" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><text x="800" y="425" text-anchor="middle">Order file</text></g>
<g><path d="M889 236L984 236M970.3 244.2L984 236L970.3 227.8" fill="none" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" /><path d="M1110 161L1230 236L1110 311L990 236Z" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><text x="1110" y="228" text-anchor="middle">Credit</text><text x="1110" y="270" text-anchor="middle">OK?</text></g>
<g><picture name="gus" x="1400" y="176" width="170" height="150" /></g>
<g><path d="M1234 236L1308 236M1294.3 244.2L1308 236L1294.3 227.8" fill="none" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" /><text x="1268" y="216" class="ax" text-anchor="middle">Yes</text><rect x="1315" y="190" width="170" height="92" rx="4" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><text x="1400" y="249" text-anchor="middle">Ship it</text></g>
<g><path d="M1380 286L1380 512M1371.8 498.3L1380 512L1388.2 498.3" fill="none" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" /><path d="M1286 515H1508L1474 625H1252Z" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><text x="1380" y="562" text-anchor="middle">Shipping</text><text x="1380" y="604" text-anchor="middle">document</text></g>
<g><picture name="rosa" x="966" y="544" width="150" height="126" /></g>
<g><path d="M800 458L800 518M791.8 504.3L800 518L808.2 504.3" fill="none" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" /><rect x="715" y="524" width="170" height="92" rx="4" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><text x="800" y="583" text-anchor="middle">Bill it</text></g>
<g><path d="M711 570L664 570M677.7 561.8L664 570L677.7 578.2" fill="none" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" /><path d="M510 524H664L634 616H480Z" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><text x="572" y="583" text-anchor="middle">Invoice</text></g>
<g><path d="M486 570L438 570M451.7 561.8L438 570L451.7 578.2" fill="none" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" /><rect x="263" y="524" width="170" height="92" rx="4" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><text x="348" y="583" text-anchor="middle">Get paid</text></g>
<g><path d="M259 570L196 570M209.7 561.8L196 570L209.7 578.2" fill="none" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" /><path d="M28 533V607A80 15 0 0 0 188 607V533" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><ellipse cx="108" cy="533" rx="80" ry="15" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><text x="108" y="593" text-anchor="middle">Ledger</text></g>
<text data-at="ini" x="400" y="160" text-anchor="middle" hl="ini+0.1*">Initiated</text><text data-at="aut" x="1110" y="136" text-anchor="middle" hl="aut+0.1*">Authorized</text><text data-at="rec" x="572" y="494" text-anchor="middle" hl="rec+0.1*">Recorded</text><text data-at="prc" x="348" y="494" text-anchor="middle" hl="prc+0.1*">Processed</text><text data-at="rpt" x="108" y="494" text-anchor="middle" hl="rpt+0.1*">Reported</text>
--- @sid
# Some data comes in __@sid+0.8 from the side__
svg h=640
<g><rect x="2" y="190" width="166" height="92" rx="46" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><text x="85" y="249" text-anchor="middle">Start</text></g>
<g><path d="M174 236L300 236M286.3 244.2L300 236L286.3 227.8" fill="none" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" /><path d="M335 190H495L465 282H305Z" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><text x="400" y="249" text-anchor="middle">Order</text></g>
<g><picture name="ana" x="800" y="176" width="170" height="150" /></g>
<g><path d="M486 236L708 236M694.3 244.2L708 236L694.3 227.8" fill="none" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" /><rect x="715" y="190" width="170" height="92" rx="4" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><text x="800" y="249" text-anchor="middle">Type it in</text></g>
<g><path d="M800 286L800 342M791.8 328.3L800 342L808.2 328.3" fill="none" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" /><path d="M710 365V439A90 15 0 0 0 890 439V365" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><ellipse cx="800" cy="365" rx="90" ry="15" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><text x="800" y="425" text-anchor="middle">Order file</text></g>
<g><path d="M889 236L984 236M970.3 244.2L984 236L970.3 227.8" fill="none" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" /><path d="M1110 161L1230 236L1110 311L990 236Z" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><text x="1110" y="228" text-anchor="middle">Credit</text><text x="1110" y="270" text-anchor="middle">OK?</text></g>
<g><picture name="gus" x="1400" y="176" width="170" height="150" /></g>
<g><path d="M1234 236L1308 236M1294.3 244.2L1308 236L1294.3 227.8" fill="none" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" /><text x="1268" y="216" class="ax" text-anchor="middle">Yes</text><rect x="1315" y="190" width="170" height="92" rx="4" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><text x="1400" y="249" text-anchor="middle">Ship it</text></g>
<g><path d="M1380 286L1380 512M1371.8 498.3L1380 512L1388.2 498.3" fill="none" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" /><path d="M1286 515H1508L1474 625H1252Z" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><text x="1380" y="562" text-anchor="middle">Shipping</text><text x="1380" y="604" text-anchor="middle">document</text></g>
<g><picture name="rosa" x="966" y="544" width="150" height="126" /></g>
<g><path d="M800 458L800 518M791.8 504.3L800 518L808.2 504.3" fill="none" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" /><rect x="715" y="524" width="170" height="92" rx="4" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><text x="800" y="583" text-anchor="middle">Bill it</text></g>
<g><path d="M711 570L664 570M677.7 561.8L664 570L677.7 578.2" fill="none" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" /><path d="M510 524H664L634 616H480Z" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><text x="572" y="583" text-anchor="middle">Invoice</text></g>
<g><path d="M486 570L438 570M451.7 561.8L438 570L451.7 578.2" fill="none" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" /><rect x="263" y="524" width="170" height="92" rx="4" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><text x="348" y="583" text-anchor="middle">Get paid</text></g>
<g><path d="M259 570L196 570M209.7 561.8L196 570L209.7 578.2" fill="none" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" /><path d="M28 533V607A80 15 0 0 0 188 607V533" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><ellipse cx="108" cy="533" rx="80" ry="15" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><text x="108" y="593" text-anchor="middle">Ledger</text></g>
<g data-at="lim!" data-fx="fade"><path d="M1110 116L1110 154M1101.8 140.3L1110 154L1118.2 140.3" fill="none" stroke="var(--quiet)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" /><path d="M992 25V95A118 15 0 0 0 1228 95V25" fill="#ffffff" stroke="var(--quiet)" stroke-width="4" stroke-linejoin="round" /><ellipse cx="1110" cy="25" rx="118" ry="15" fill="#ffffff" stroke="var(--quiet)" stroke-width="4" stroke-linejoin="round" /><text x="1110" y="83" text-anchor="middle" hl="lim+0.6*">Credit limits</text></g>
<g data-at="prl!" data-fx="fade"><path d="M572 458L572 518M563.8 504.3L572 518L580.2 504.3" fill="none" stroke="var(--quiet)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" /><path d="M484 365V439A88 15 0 0 0 660 439V365" fill="#ffffff" stroke="var(--quiet)" stroke-width="4" stroke-linejoin="round" /><ellipse cx="572" cy="365" rx="88" ry="15" fill="#ffffff" stroke="var(--quiet)" stroke-width="4" stroke-linejoin="round" /><text x="572" y="425" text-anchor="middle" hl="prl+0.4*">Price list</text></g>
<text data-at="ind" x="0" y="70" hl="ind+0.1*">Indirect flows</text><text data-at="wpr!" x="0" y="372" hl="wpr+0.3=yellow">One wrong price,</text><text data-at="wpr!" x="0" y="420">many wrong invoices</text>
```

When the bikes go out, Gus prints [sdc] a shipping document. In the office, [bil] Rosa opens the order file, and bills the shop. [inv] Out comes an invoice. [pd] The shop pays it, [led] and the bill and the payment both go into the ledger. [fin] That's where we stop, because that's the number that we started from. [fiv] Now check that nothing's missing. There are five words to look for. The sale is [ini] initiated when the order comes in. It's [aut] authorized when the credit is approved. It's [rec] recorded on an invoice, [prc] processed when it's paid and posted, [rpt] and reported when it gets to the ledger, and the financial statements. If you can't [pnt] point to all five, your chart isn't finished. [sid] And some data comes in from the side. [lim] The credit limits decide what happens at the diamond. [prl] And every invoice takes its prices from a price list. Those are [ind] indirect flows. Nothing gets posted from them, so they're easy to forget. But [wpr] one wrong price goes onto every invoice for that bike.

## Three holes (holes)

```screen
# A question with __@h1+0.6=yellow only one way out__
svg h=640
<g><rect x="2" y="190" width="166" height="92" rx="46" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><text x="85" y="249" text-anchor="middle">Start</text></g>
<g><path d="M174 236L300 236M286.3 244.2L300 236L286.3 227.8" fill="none" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" /><path d="M335 190H495L465 282H305Z" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><text x="400" y="249" text-anchor="middle">Order</text></g>
<g><picture name="ana" x="800" y="176" width="170" height="150" /></g>
<g><path d="M486 236L708 236M694.3 244.2L708 236L694.3 227.8" fill="none" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" /><rect x="715" y="190" width="170" height="92" rx="4" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><text x="800" y="249" text-anchor="middle">Type it in</text></g>
<g><path d="M800 286L800 342M791.8 328.3L800 342L808.2 328.3" fill="none" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" /><path d="M710 365V439A90 15 0 0 0 890 439V365" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><ellipse cx="800" cy="365" rx="90" ry="15" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><text x="800" y="425" text-anchor="middle">Order file</text></g>
<g><path d="M889 236L984 236M970.3 244.2L984 236L970.3 227.8" fill="none" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" /><path d="M1110 161L1230 236L1110 311L990 236Z" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><text x="1110" y="228" text-anchor="middle">Credit</text><text x="1110" y="270" text-anchor="middle">OK?</text></g>
<g><picture name="gus" x="1400" y="176" width="170" height="150" /></g>
<g><path d="M1234 236L1308 236M1294.3 244.2L1308 236L1294.3 227.8" fill="none" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" /><text x="1268" y="216" class="ax" text-anchor="middle">Yes</text><rect x="1315" y="190" width="170" height="92" rx="4" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><text x="1400" y="249" text-anchor="middle">Ship it</text></g>
<g><path d="M1380 286L1380 512M1371.8 498.3L1380 512L1388.2 498.3" fill="none" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" /><path d="M1286 515H1508L1474 625H1252Z" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><text x="1380" y="562" text-anchor="middle">Shipping</text><text x="1380" y="604" text-anchor="middle">document</text></g>
<g><picture name="rosa" x="966" y="544" width="150" height="126" /></g>
<g><path d="M800 458L800 518M791.8 504.3L800 518L808.2 504.3" fill="none" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" /><rect x="715" y="524" width="170" height="92" rx="4" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><text x="800" y="583" text-anchor="middle">Bill it</text></g>
<g><path d="M711 570L664 570M677.7 561.8L664 570L677.7 578.2" fill="none" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" /><path d="M510 524H664L634 616H480Z" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><text x="572" y="583" text-anchor="middle">Invoice</text></g>
<g><path d="M486 570L438 570M451.7 561.8L438 570L451.7 578.2" fill="none" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" /><rect x="263" y="524" width="170" height="92" rx="4" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><text x="348" y="583" text-anchor="middle">Get paid</text></g>
<g><path d="M259 570L196 570M209.7 561.8L196 570L209.7 578.2" fill="none" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" /><path d="M28 533V607A80 15 0 0 0 188 607V533" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><ellipse cx="108" cy="533" rx="80" ry="15" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><text x="108" y="593" text-anchor="middle">Ledger</text></g>
<g><path d="M1110 116L1110 154M1101.8 140.3L1110 154L1118.2 140.3" fill="none" stroke="var(--quiet)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" /><path d="M992 25V95A118 15 0 0 0 1228 95V25" fill="#ffffff" stroke="var(--quiet)" stroke-width="4" stroke-linejoin="round" /><ellipse cx="1110" cy="25" rx="118" ry="15" fill="#ffffff" stroke="var(--quiet)" stroke-width="4" stroke-linejoin="round" /><text x="1110" y="83" text-anchor="middle">Credit limits</text></g>
<g><path d="M572 458L572 518M563.8 504.3L572 518L580.2 504.3" fill="none" stroke="var(--quiet)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" /><path d="M484 365V439A88 15 0 0 0 660 439V365" fill="#ffffff" stroke="var(--quiet)" stroke-width="4" stroke-linejoin="round" /><ellipse cx="572" cy="365" rx="88" ry="15" fill="#ffffff" stroke="var(--quiet)" stroke-width="4" stroke-linejoin="round" /><text x="572" y="425" text-anchor="middle">Price list</text></g>
<g data-at="qn1!"><path d="M1110 316V362" fill="none" stroke="var(--quiet)" stroke-width="4" stroke-linecap="round" /><text x="1110" y="414" text-anchor="middle" font-weight="500" ring="qn1+0.4*">?</text></g>
--- @ask
# So __@ask+0.3 ask__ what happens
[left 38]
image ana 1:1 w=500 | @an Ana
[right]
big @q1 "I __@q1+0.3=yellow* let it through__, // and tell the owner later."
text @q2 So the bikes go to a shop // that __@q2+1.5=yellow might never pay__
text @six The six pages __@six+0.8 never mentioned it__
--- @h2
# A document that __@qn2+0.2=yellow goes nowhere__
svg h=640
<g><rect x="2" y="190" width="166" height="92" rx="46" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><text x="85" y="249" text-anchor="middle">Start</text></g>
<g><path d="M174 236L300 236M286.3 244.2L300 236L286.3 227.8" fill="none" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" /><path d="M335 190H495L465 282H305Z" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><text x="400" y="249" text-anchor="middle">Order</text></g>
<g><picture name="ana" x="800" y="176" width="170" height="150" /></g>
<g><path d="M486 236L708 236M694.3 244.2L708 236L694.3 227.8" fill="none" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" /><rect x="715" y="190" width="170" height="92" rx="4" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><text x="800" y="249" text-anchor="middle">Type it in</text></g>
<g><path d="M800 286L800 342M791.8 328.3L800 342L808.2 328.3" fill="none" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" /><path d="M710 365V439A90 15 0 0 0 890 439V365" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><ellipse cx="800" cy="365" rx="90" ry="15" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><text x="800" y="425" text-anchor="middle">Order file</text></g>
<g><path d="M889 236L984 236M970.3 244.2L984 236L970.3 227.8" fill="none" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" /><path d="M1110 161L1230 236L1110 311L990 236Z" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><text x="1110" y="228" text-anchor="middle">Credit</text><text x="1110" y="270" text-anchor="middle">OK?</text></g>
<g><picture name="gus" x="1400" y="176" width="170" height="150" /></g>
<g><path d="M1234 236L1308 236M1294.3 244.2L1308 236L1294.3 227.8" fill="none" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" /><text x="1268" y="216" class="ax" text-anchor="middle">Yes</text><rect x="1315" y="190" width="170" height="92" rx="4" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><text x="1400" y="249" text-anchor="middle">Ship it</text></g>
<g><path d="M1380 286L1380 512M1371.8 498.3L1380 512L1388.2 498.3" fill="none" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" /><path d="M1286 515H1508L1474 625H1252Z" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><text x="1380" y="562" text-anchor="middle">Shipping</text><text x="1380" y="604" text-anchor="middle">document</text></g>
<g><picture name="rosa" x="966" y="544" width="150" height="126" /></g>
<g><path d="M800 458L800 518M791.8 504.3L800 518L808.2 504.3" fill="none" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" /><rect x="715" y="524" width="170" height="92" rx="4" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><text x="800" y="583" text-anchor="middle">Bill it</text></g>
<g><path d="M711 570L664 570M677.7 561.8L664 570L677.7 578.2" fill="none" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" /><path d="M510 524H664L634 616H480Z" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><text x="572" y="583" text-anchor="middle">Invoice</text></g>
<g><path d="M486 570L438 570M451.7 561.8L438 570L451.7 578.2" fill="none" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" /><rect x="263" y="524" width="170" height="92" rx="4" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><text x="348" y="583" text-anchor="middle">Get paid</text></g>
<g><path d="M259 570L196 570M209.7 561.8L196 570L209.7 578.2" fill="none" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" /><path d="M28 533V607A80 15 0 0 0 188 607V533" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><ellipse cx="108" cy="533" rx="80" ry="15" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><text x="108" y="593" text-anchor="middle">Ledger</text></g>
<g><path d="M1110 116L1110 154M1101.8 140.3L1110 154L1118.2 140.3" fill="none" stroke="var(--quiet)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" /><path d="M992 25V95A118 15 0 0 0 1228 95V25" fill="#ffffff" stroke="var(--quiet)" stroke-width="4" stroke-linejoin="round" /><ellipse cx="1110" cy="25" rx="118" ry="15" fill="#ffffff" stroke="var(--quiet)" stroke-width="4" stroke-linejoin="round" /><text x="1110" y="83" text-anchor="middle">Credit limits</text></g>
<g><path d="M572 458L572 518M563.8 504.3L572 518L580.2 504.3" fill="none" stroke="var(--quiet)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" /><path d="M484 365V439A88 15 0 0 0 660 439V365" fill="#ffffff" stroke="var(--quiet)" stroke-width="4" stroke-linejoin="round" /><ellipse cx="572" cy="365" rx="88" ry="15" fill="#ffffff" stroke="var(--quiet)" stroke-width="4" stroke-linejoin="round" /><text x="572" y="425" text-anchor="middle">Price list</text></g>
<g data-at="qn2!"><path d="M1262 570H1216" fill="none" stroke="var(--quiet)" stroke-width="4" stroke-linecap="round" /><text x="1176" y="583" text-anchor="middle" font-weight="500" ring="qn2+0.4*">?</text></g>
--- @bxd
# It goes in __@bxd+1.4=yellow a box by the door__
[left 38]
image box-by-door 1:1 w=500
[right]
table One order, at $900 a bike | Bikes | Amount
- @o12 The shop orders | __@o12+0.6 12__ | $10,800
- @s10 Gus ships | ((@s10+1.4 10)) | $9,000
- @b12 Rosa bills | ((@b12+0.7=black 12)) | $10,800
- @dif (total) Billed, and never shipped | 2 | __@dif+0.4=yellow* $1,800__
--- @wk
# The same hole is __@wk+0.8=yellow open all year__
stack @one max=93600 One short order
- @one gray 1800 ((@one+0.5 $1,800))
stack @wk2 max=93600 One short order a week
- @wk2 dark 93600 ((@yrr $93,600)) ;; Sales that __@nvr=yellow* never happened__
--- @h3
# One person with __@bks the bikes__ and __@cnt+0.8 the count__
svg h=640
<g><rect x="2" y="190" width="166" height="92" rx="46" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><text x="85" y="249" text-anchor="middle">Start</text></g>
<g><path d="M174 236L300 236M286.3 244.2L300 236L286.3 227.8" fill="none" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" /><path d="M335 190H495L465 282H305Z" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><text x="400" y="249" text-anchor="middle">Order</text></g>
<g><picture name="ana" x="800" y="176" width="170" height="150" /></g>
<g><path d="M486 236L708 236M694.3 244.2L708 236L694.3 227.8" fill="none" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" /><rect x="715" y="190" width="170" height="92" rx="4" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><text x="800" y="249" text-anchor="middle">Type it in</text></g>
<g><path d="M800 286L800 342M791.8 328.3L800 342L808.2 328.3" fill="none" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" /><path d="M710 365V439A90 15 0 0 0 890 439V365" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><ellipse cx="800" cy="365" rx="90" ry="15" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><text x="800" y="425" text-anchor="middle">Order file</text></g>
<g><path d="M889 236L984 236M970.3 244.2L984 236L970.3 227.8" fill="none" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" /><path d="M1110 161L1230 236L1110 311L990 236Z" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><text x="1110" y="228" text-anchor="middle">Credit</text><text x="1110" y="270" text-anchor="middle">OK?</text></g>
<g><picture name="gus" x="1400" y="176" width="170" height="150" /></g>
<g><path d="M1234 236L1308 236M1294.3 244.2L1308 236L1294.3 227.8" fill="none" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" /><text x="1268" y="216" class="ax" text-anchor="middle">Yes</text><rect x="1315" y="190" width="170" height="92" rx="4" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><text x="1400" y="249" text-anchor="middle">Ship it</text></g>
<g><path d="M1380 286L1380 512M1371.8 498.3L1380 512L1388.2 498.3" fill="none" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" /><path d="M1286 515H1508L1474 625H1252Z" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><text x="1380" y="562" text-anchor="middle">Shipping</text><text x="1380" y="604" text-anchor="middle">document</text></g>
<g><picture name="rosa" x="966" y="544" width="150" height="126" /></g>
<g><path d="M800 458L800 518M791.8 504.3L800 518L808.2 504.3" fill="none" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" /><rect x="715" y="524" width="170" height="92" rx="4" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><text x="800" y="583" text-anchor="middle">Bill it</text></g>
<g><path d="M711 570L664 570M677.7 561.8L664 570L677.7 578.2" fill="none" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" /><path d="M510 524H664L634 616H480Z" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><text x="572" y="583" text-anchor="middle">Invoice</text></g>
<g><path d="M486 570L438 570M451.7 561.8L438 570L451.7 578.2" fill="none" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" /><rect x="263" y="524" width="170" height="92" rx="4" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><text x="348" y="583" text-anchor="middle">Get paid</text></g>
<g><path d="M259 570L196 570M209.7 561.8L196 570L209.7 578.2" fill="none" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" /><path d="M28 533V607A80 15 0 0 0 188 607V533" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><ellipse cx="108" cy="533" rx="80" ry="15" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><text x="108" y="593" text-anchor="middle">Ledger</text></g>
<g><path d="M1110 116L1110 154M1101.8 140.3L1110 154L1118.2 140.3" fill="none" stroke="var(--quiet)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" /><path d="M992 25V95A118 15 0 0 0 1228 95V25" fill="#ffffff" stroke="var(--quiet)" stroke-width="4" stroke-linejoin="round" /><ellipse cx="1110" cy="25" rx="118" ry="15" fill="#ffffff" stroke="var(--quiet)" stroke-width="4" stroke-linejoin="round" /><text x="1110" y="83" text-anchor="middle">Credit limits</text></g>
<g><path d="M572 458L572 518M563.8 504.3L572 518L580.2 504.3" fill="none" stroke="var(--quiet)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" /><path d="M484 365V439A88 15 0 0 0 660 439V365" fill="#ffffff" stroke="var(--quiet)" stroke-width="4" stroke-linejoin="round" /><ellipse cx="572" cy="365" rx="88" ry="15" fill="#ffffff" stroke="var(--quiet)" stroke-width="4" stroke-linejoin="round" /><text x="572" y="425" text-anchor="middle">Price list</text></g>
<g data-at="cnt!" data-fx="fade"><path d="M1462 286L1494 340M1479.9 332.4L1494 340L1494.1 324.0" fill="none" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" /><path d="M1451 358V446A61 15 0 0 0 1573 446V358" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><ellipse cx="1512" cy="358" rx="61" ry="15" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><text x="1512" y="404" text-anchor="middle">Bike</text><text x="1512" y="446" text-anchor="middle">count</text></g>
--- @mis
# If a bike __@mis+0.4=yellow goes missing__...
[left 38]
image gus 1:1 w=500 | @mis+0.2 Gus
[right]
list plain
- @chg The same person could __@chg+0.8=yellow* change the count__
- @nob And __@nob+0.2 nobody else would know__
- @sod That is a problem with // __@sod+0.1* segregation of duties__
--- @thr
# Three things to look for __@thr+0.8 on any chart__
cards h=230
- @t1 ![ana] A question // __@t1+0.4* with one way out__
- @t2 ![box-by-door] A document // that __@t2+0.7* goes nowhere__
- @t3 ![gus] One person with // __@t3+0.8* the goods and the records__
```

Now look at the whole thing for a few seconds. Does anything bother you? [h1] Look at the diamond. There's a "yes." [qn1] Where's the "no"? What happens when a shop is over its limit? [ask] We ask [an] Ana. [q1] "I let it through, and tell the owner later." [q2] So the bikes go to a shop that might never pay for them. [six] The six pages never mentioned that. The drawing made us ask. [h2] Now follow the shipping document. An arrow goes in, [qn2] and nothing comes out. None of the six pages says where it goes next. [bxd] We ask Gus, and it goes in a box by the door. Rosa never sees it. Does that matter? [o12] A shop orders 12 bikes, at $900 each. [s10] The warehouse only has 10, so Gus ships 10. [b12] But Rosa bills from the order, so the bill says 12. [dif] That's $1,800 of sales, for two bikes that never left. [wk] And the hole is open all year. [one] One order is $1,800. [wk2] But if it happens once a week, that's [yrr] $93,600 by the end of the year, in sales that [nvr] never happened. [h3] The third hole isn't a shape. It's a name. Gus has [bks] the bikes, and Gus also [cnt] keeps the count of them. [mis] If a bike goes missing, [chg] the same person could change the count, [nob] and nobody else would know. That's a problem with [sod] segregation of duties. [thr] So on any chart, look for these three. [t1] A question with only one way out. [t2] A document that goes nowhere. [t3] And one person who has the goods, and the records of them.

## What could go wrong? (wrong)

```screen
# Tie each one to __@tie an assertion__
table What could go wrong | Assertion
- @w1 A shop __@w1+0.8 cannot pay__ | __@v1* Valuation__
- @w2 Billed, and __@w2+1 never shipped__ | __@v2* Occurrence__
- @w3 Shipped, and __@w3+1.2 never billed__ | __@v3* Completeness__
- @w5 Counted, and __@w5+1.6 not there__ | __@v5* Existence__
- @w4 __@w4+0.2 A wrong price__ on the bill | __@v4* Accuracy__
--- @hnd
# Look hardest at __@ho0 the hand-offs__
svg h=640
<g><rect x="2" y="190" width="166" height="92" rx="46" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><text x="85" y="249" text-anchor="middle">Start</text></g>
<g><path d="M174 236L300 236M286.3 244.2L300 236L286.3 227.8" fill="none" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" /><path d="M335 190H495L465 282H305Z" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><text x="400" y="249" text-anchor="middle">Order</text></g>
<g><picture name="ana" x="800" y="176" width="170" height="150" /></g>
<g><path d="M486 236L708 236M694.3 244.2L708 236L694.3 227.8" fill="none" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" /><rect x="715" y="190" width="170" height="92" rx="4" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><text x="800" y="249" text-anchor="middle">Type it in</text></g>
<g><path d="M800 286L800 342M791.8 328.3L800 342L808.2 328.3" fill="none" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" /><path d="M710 365V439A90 15 0 0 0 890 439V365" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><ellipse cx="800" cy="365" rx="90" ry="15" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><text x="800" y="425" text-anchor="middle">Order file</text></g>
<g><path d="M889 236L984 236M970.3 244.2L984 236L970.3 227.8" fill="none" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" /><path d="M1110 161L1230 236L1110 311L990 236Z" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><text x="1110" y="228" text-anchor="middle">Credit</text><text x="1110" y="270" text-anchor="middle">OK?</text></g>
<g><picture name="gus" x="1400" y="176" width="170" height="150" /></g>
<g><path d="M1234 236L1308 236M1294.3 244.2L1308 236L1294.3 227.8" fill="none" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" /><text x="1268" y="216" class="ax" text-anchor="middle">Yes</text><rect x="1315" y="190" width="170" height="92" rx="4" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><text x="1400" y="249" text-anchor="middle">Ship it</text></g>
<g><path d="M1380 286L1380 512M1371.8 498.3L1380 512L1388.2 498.3" fill="none" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" /><path d="M1286 515H1508L1474 625H1252Z" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><text x="1380" y="562" text-anchor="middle">Shipping</text><text x="1380" y="604" text-anchor="middle">document</text></g>
<g><picture name="rosa" x="966" y="544" width="150" height="126" /></g>
<g><path d="M800 458L800 518M791.8 504.3L800 518L808.2 504.3" fill="none" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" /><rect x="715" y="524" width="170" height="92" rx="4" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><text x="800" y="583" text-anchor="middle">Bill it</text></g>
<g><path d="M711 570L664 570M677.7 561.8L664 570L677.7 578.2" fill="none" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" /><path d="M510 524H664L634 616H480Z" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><text x="572" y="583" text-anchor="middle">Invoice</text></g>
<g><path d="M486 570L438 570M451.7 561.8L438 570L451.7 578.2" fill="none" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" /><rect x="263" y="524" width="170" height="92" rx="4" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><text x="348" y="583" text-anchor="middle">Get paid</text></g>
<g><path d="M259 570L196 570M209.7 561.8L196 570L209.7 578.2" fill="none" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" /><path d="M28 533V607A80 15 0 0 0 188 607V533" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><ellipse cx="108" cy="533" rx="80" ry="15" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><text x="108" y="593" text-anchor="middle">Ledger</text></g>
<g><path d="M1110 116L1110 154M1101.8 140.3L1110 154L1118.2 140.3" fill="none" stroke="var(--quiet)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" /><path d="M992 25V95A118 15 0 0 0 1228 95V25" fill="#ffffff" stroke="var(--quiet)" stroke-width="4" stroke-linejoin="round" /><ellipse cx="1110" cy="25" rx="118" ry="15" fill="#ffffff" stroke="var(--quiet)" stroke-width="4" stroke-linejoin="round" /><text x="1110" y="83" text-anchor="middle">Credit limits</text></g>
<g><path d="M572 458L572 518M563.8 504.3L572 518L580.2 504.3" fill="none" stroke="var(--quiet)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" /><path d="M484 365V439A88 15 0 0 0 660 439V365" fill="#ffffff" stroke="var(--quiet)" stroke-width="4" stroke-linejoin="round" /><ellipse cx="572" cy="365" rx="88" ry="15" fill="#ffffff" stroke="var(--quiet)" stroke-width="4" stroke-linejoin="round" /><text x="572" y="425" text-anchor="middle">Price list</text></g>
<g><path d="M1462 286L1494 340M1479.9 332.4L1494 340L1494.1 324.0" fill="none" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" /><path d="M1451 358V446A61 15 0 0 0 1573 446V358" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><ellipse cx="1512" cy="358" rx="61" ry="15" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><text x="1512" y="404" text-anchor="middle">Bike</text><text x="1512" y="446" text-anchor="middle">count</text></g>
<text data-at="ho1" x="952" y="216" text-anchor="middle" hl="ho1+0.1*">Ana</text><text data-at="ho1+0.6" x="1268" y="280" text-anchor="middle" hl="ho1+0.8*">Gus</text><text data-at="los!" x="0" y="372" hl="los+0.1=yellow*">Lost, added twice,</text><text data-at="los!" x="0" y="420" hl="los+1.4=yellow*">or changed</text>
```

For each hole, the auditor asks what it could do to the financial statements, and [tie] ties it to an assertion. [w1] If a shop can't pay, receivables are worth less than they say. That's [v1] valuation. [w2] Bikes that were billed and never shipped aren't sales. That's [v2] occurrence. [w3] Turn it around. Bikes that were shipped and never billed are missing from sales. That's [v3] completeness. And with those papers in a box, nobody would notice. [w5] If Gus keeps counting a bike that's gone, the company reports a bike that it doesn't have. That's [v5] existence. [w4] And a wrong price is [v4] accuracy. [hnd] Look hardest where something gets typed in, or [ho0] handed from one person to the next, like [ho1] from Ana to Gus. It can be two programs, too, when one sends its data to the other every night. That's where things get [los] lost, added twice, or changed.

## Close the holes (fix)

```screen
# The same chart, with __@mgt+0.6 three changes__
svg h=640
<g><rect x="2" y="190" width="166" height="92" rx="46" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><text x="85" y="249" text-anchor="middle">Start</text></g>
<g><path d="M174 236L300 236M286.3 244.2L300 236L286.3 227.8" fill="none" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" /><path d="M335 190H495L465 282H305Z" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><text x="400" y="249" text-anchor="middle">Order</text></g>
<g><picture name="ana" x="800" y="176" width="170" height="150" /></g>
<g><path d="M486 236L708 236M694.3 244.2L708 236L694.3 227.8" fill="none" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" /><rect x="715" y="190" width="170" height="92" rx="4" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><text x="800" y="249" text-anchor="middle">Type it in</text></g>
<g><path d="M800 286L800 342M791.8 328.3L800 342L808.2 328.3" fill="none" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" /><path d="M710 365V439A90 15 0 0 0 890 439V365" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><ellipse cx="800" cy="365" rx="90" ry="15" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><text x="800" y="425" text-anchor="middle">Order file</text></g>
<g><path d="M889 236L984 236M970.3 244.2L984 236L970.3 227.8" fill="none" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" /><path d="M1110 161L1230 236L1110 311L990 236Z" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><text x="1110" y="228" text-anchor="middle">Credit</text><text x="1110" y="270" text-anchor="middle">OK?</text></g>
<g><picture name="gus" x="1400" y="176" width="170" height="150" /></g>
<g><path d="M1234 236L1308 236M1294.3 244.2L1308 236L1294.3 227.8" fill="none" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" /><text x="1268" y="216" class="ax" text-anchor="middle">Yes</text><rect x="1315" y="190" width="170" height="92" rx="4" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><text x="1400" y="249" text-anchor="middle">Ship it</text></g>
<g><path d="M1380 286L1380 512M1371.8 498.3L1380 512L1388.2 498.3" fill="none" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" /><path d="M1286 515H1508L1474 625H1252Z" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><text x="1380" y="562" text-anchor="middle">Shipping</text><text x="1380" y="604" text-anchor="middle">document</text></g>
<g><picture name="rosa" x="966" y="544" width="150" height="126" /></g>
<g><path d="M800 458L800 518M791.8 504.3L800 518L808.2 504.3" fill="none" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" /><rect x="715" y="524" width="170" height="92" rx="4" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><text x="800" y="583" text-anchor="middle" hl="f2b+0.1*">Bill it</text></g>
<g><path d="M711 570L664 570M677.7 561.8L664 570L677.7 578.2" fill="none" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" /><path d="M510 524H664L634 616H480Z" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><text x="572" y="583" text-anchor="middle">Invoice</text></g>
<g><path d="M486 570L438 570M451.7 561.8L438 570L451.7 578.2" fill="none" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" /><rect x="263" y="524" width="170" height="92" rx="4" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><text x="348" y="583" text-anchor="middle">Get paid</text></g>
<g><path d="M259 570L196 570M209.7 561.8L196 570L209.7 578.2" fill="none" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" /><path d="M28 533V607A80 15 0 0 0 188 607V533" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><ellipse cx="108" cy="533" rx="80" ry="15" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><text x="108" y="593" text-anchor="middle">Ledger</text></g>
<g><path d="M1110 116L1110 154M1101.8 140.3L1110 154L1118.2 140.3" fill="none" stroke="var(--quiet)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" /><path d="M992 25V95A118 15 0 0 0 1228 95V25" fill="#ffffff" stroke="var(--quiet)" stroke-width="4" stroke-linejoin="round" /><ellipse cx="1110" cy="25" rx="118" ry="15" fill="#ffffff" stroke="var(--quiet)" stroke-width="4" stroke-linejoin="round" /><text x="1110" y="83" text-anchor="middle">Credit limits</text></g>
<g><path d="M572 458L572 518M563.8 504.3L572 518L580.2 504.3" fill="none" stroke="var(--quiet)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" /><path d="M484 365V439A88 15 0 0 0 660 439V365" fill="#ffffff" stroke="var(--quiet)" stroke-width="4" stroke-linejoin="round" /><ellipse cx="572" cy="365" rx="88" ry="15" fill="#ffffff" stroke="var(--quiet)" stroke-width="4" stroke-linejoin="round" /><text x="572" y="425" text-anchor="middle">Price list</text></g>
<g data-at="f1!" data-fx="fade"><path d="M1110 316L1110 348M1101.8 334.3L1110 348L1118.2 334.3" fill="none" stroke="var(--green)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" /><text x="1134" y="345" class="ax">No</text><rect x="1032" y="352" width="164" height="104" rx="4" fill="#ffffff" stroke="var(--green)" stroke-width="4" stroke-linejoin="round" /><text x="1114" y="396" text-anchor="middle" hl="f1+1.4*">Owner</text><text x="1114" y="438" text-anchor="middle" hl="f1+1.4*">decides</text></g>
<g data-at="f1y!" data-fx="fade"><path d="M1200 404H1345V290M1336.8 303.7L1345 290L1353.2 303.7" fill="none" stroke="var(--green)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" /><text x="1262" y="388" class="ax" text-anchor="middle">Yes</text></g>
<g data-at="f1n!" data-fx="fade"><path d="M1114 460L1114 488M1105.8 474.3L1114 488L1122.2 474.3" fill="none" stroke="var(--green)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" /><text x="1138" y="488" class="ax">No</text><rect x="1050" y="494" width="128" height="54" rx="27" fill="#ffffff" stroke="var(--green)" stroke-width="4" /><text x="1114" y="534" text-anchor="middle">Stop</text></g>
<g data-at="f2!" data-fx="fade"><path d="M1262 570L892 570M905.7 561.8L892 570L905.7 578.2" fill="none" stroke="var(--green)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" /></g>
<g data-at="f3!" data-fx="fade"><path d="M1451 358V446A61 15 0 0 0 1573 446V358" fill="#ffffff" stroke="var(--green)" stroke-width="4" stroke-linejoin="round" /><ellipse cx="1512" cy="358" rx="61" ry="15" fill="#ffffff" stroke="var(--green)" stroke-width="4" stroke-linejoin="round" /><text x="1512" y="404" text-anchor="middle" hl="f3b+0.1*">Bike</text><text x="1512" y="446" text-anchor="middle" hl="f3b+0.1*">count</text><path d="M1466 512L1492 468M1492.1 484.0L1492 468L1477.9 475.6" fill="none" stroke="var(--green)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" /><text x="1512" y="323" text-anchor="middle" hl="f3+1.4*">Not Gus</text></g>
--- @tel
# What __@tel+0.4 the auditor__ does
[left 38]
image explains-books 6:5 w=560
[right]
list plain
- @tel2 __@tel2+0.2* Tells management__ about the holes
- @pln __@pln+0.4* Tests more__, where the holes were
- @oct A change in October __@oct+1.2=yellow* does not fix March__
--- @mv
# And if __@mv+0.6 the system changes__?
cards h=220
- @old ![old-computer] The old system ;; __@old+0.6 4,812__ unpaid invoices ;; @dol $9,630,000
- @nw ![servers] The new system ;; __@nw+0.6* 4,812__ unpaid invoices ;; @dol __@dol+0.4* $9,630,000__
text @apv Compare __@apv+0.2 the count and the dollars__, before anybody uses the new one
```

So how do you close them? Management does that, not the auditor. [mgt] It makes three changes. [f1] An order over the limit goes to the owner, not Ana. [f1y] If the owner says yes, it ships. [f1n] If not, it stops there. [f2] A copy of the shipping document goes to Rosa, so the bill says [f2b] what really left. [f3] And another copy goes to somebody outside the warehouse, who [f3b] keeps the count. So if a bike goes missing, the numbers won't match. [tel] And what does the auditor do? [tel2] The auditor tells management about the holes, and [pln] tests more where the holes were. [oct] Because a change that starts in October doesn't fix a sale from March. [mv] And if the company moves to a new system, like Hershey did, look at the move, too. [old] If the old system had 4,812 unpaid invoices, [nw] the new one should have the same number, [dol] and the same dollars. [apv] Somebody should compare them before the new system is used.

## A page with no holes (page6)

```screen
# Page six: __@bck+0.6 a bike comes back__
svg h=540
<g data-at="bck!" data-fx="fade"><rect x="2" y="190" width="166" height="92" rx="46" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><text x="85" y="249" text-anchor="middle">Start</text></g>
<g data-at="rs!" data-fx="fade"><path d="M174 236L262 236M248.3 244.2L262 236L248.3 227.8" fill="none" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" /><path d="M297 183H475L443 289H265Z" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><text x="370" y="228" text-anchor="middle">Return</text><text x="370" y="270" text-anchor="middle">slip</text><picture name="gus" x="370" y="168" width="170" height="150" /></g>
<g data-at="ap!" data-fx="fade"><path d="M466 236L566 236M552.3 244.2L566 236L552.3 227.8" fill="none" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" /><path d="M710 156L850 236L710 316L570 236Z" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><text x="710" y="228" text-anchor="middle">Give a</text><text x="710" y="270" text-anchor="middle">credit?</text><text x="710" y="145" text-anchor="middle" class="ax">Sales manager</text></g>
<g data-at="cr!" data-fx="fade"><path d="M854 236L966 236M952.3 244.2L966 236L952.3 227.8" fill="none" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" /><text x="908" y="216" class="ax" text-anchor="middle">Yes</text><rect x="970" y="190" width="180" height="92" rx="4" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><text x="1060" y="249" text-anchor="middle">Record it</text><picture name="rosa" x="1060" y="176" width="170" height="150" /></g>
<g data-at="ac!" data-fx="fade"><path d="M1154 236L1262 236M1248.3 244.2L1262 236L1248.3 227.8" fill="none" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" /><path d="M1268 189V283A108 15 0 0 0 1484 283V189" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><ellipse cx="1376" cy="189" rx="108" ry="15" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><text x="1376" y="240" text-anchor="middle">The shop's</text><text x="1376" y="282" text-anchor="middle">account</text></g>
<g data-at="nc!" data-fx="fade"><path d="M710 322L710 398M701.8 384.3L710 398L718.2 384.3" fill="none" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" /><text x="734" y="372" class="ax">No</text><path d="M611 401H841L809 511H579Z" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><text x="710" y="448" text-anchor="middle">A letter</text><text x="710" y="490" text-anchor="middle">to the shop</text></g>
--- @chk
# Check __@chk+0.4 the same three things__
list numbers
- @k1 Does each question have __@k1+1 two ways out__? ;; __@y1* Yes__
- @k2 Does each document __@k2+0.6 go somewhere__? ;; __@y2* To the manager, then to Rosa__
- @k3 Is one person __@k3+0.7 holding both__? ;; @y3 __@y3+1.6* No, three people do it__
--- @tru
# A chart shows what __@tld people told you__
[left 38]
image client-visit 1:1 w=500
[right]
list plain
- @tld It is __@tld+0.4=yellow* what they say__ they do
- @flo To see if it is true, // __@flo+0.9* follow a real sale__
```

Let's try one more page, the last one. [bck] A shop sends a bike back. [rs] Gus fills in a return slip, [ap] and the sales manager decides if the shop gets a credit. [cr] If it's a yes, Rosa records the credit [ac] in the shop's account. [nc] If it's a no, the shop gets a letter. [chk] Now check the same three things. [k1] Does the question have two ways out? [y1] It does. [k2] Does the document go somewhere? [y2] It goes to the manager, and then to Rosa. [k3] Does one person have the goods and the records? [y3] Gus has the bike, the manager approves, and Rosa keeps the records. So this page has no holes. [tru] But remember what a chart is. It shows what [tld] people told you. [flo] To see if it's true, you have to follow a real sale, and that's a different job.

## Narrative, flowchart, or diagram? (forms)

```screen
# Three ways to __@wri write down a process__
cards h=220
- @nar ![six-pages] A narrative ;; __@nar+0.8* Words__ ;; __@nar2 Simple steps__, or mostly judgment
- @flw ![chart-on-board] A flowchart ;; __@flw+0.6* Shapes__ ;; Many steps, and __@flw2 many decisions__
- @prm ![team] A process diagram ;; __@prm+1* Lanes__ ;; Work that __@prm2 crosses departments__
--- @lan
# One __@lan+0.4 lane__ for each department
svg h=560
<path class="gr" d="M0 180H1540M0 370H1540" />
<text x="0" y="104" font-weight="500">Sales</text><text x="0" y="288" font-weight="500">Warehouse</text><text x="0" y="478" font-weight="500">Billing</text>
<g data-at="l1!" data-fx="fade"><rect x="300" y="45" width="200" height="92" rx="4" fill="#ffffff" stroke="var(--text)" stroke-width="4" /><text x="400" y="104" text-anchor="middle">Type it in</text></g>
<g data-at="l2!" data-fx="fade"><path d="M506 91H710V222M700 208L710 224L720 208" fill="none" stroke="var(--green)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" /><rect x="610" y="230" width="200" height="92" rx="4" fill="#ffffff" stroke="var(--text)" stroke-width="4" /><text x="710" y="289" text-anchor="middle">Ship it</text></g>
<g data-at="l3!" data-fx="fade"><path d="M816 276H1020V412M1010 398L1020 414L1030 398" fill="none" stroke="var(--green)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" /><rect x="920" y="420" width="200" height="92" rx="4" fill="#ffffff" stroke="var(--text)" stroke-width="4" /><text x="1020" y="479" text-anchor="middle">Bill it</text></g>
text @crs When an arrow __@crs* crosses a line__, somebody hands something over
```

A flowchart isn't the only way to [wri] write this down. [nar] Those six pages were a narrative. It's just words, and it's fine for [nar2] a simple process, or one that's mostly judgment. [flw] A flowchart is better when there are a lot of steps and [flw2] decisions, because the holes show. [prm] And a process diagram often gives each department a lane of its own, so it's good for work that [prm2] crosses departments. [lan] Here's our sale in lanes. [l1] Sales types it in, [l2] the warehouse ships it, [l3] and billing sends the bill. When an arrow [crs] crosses a line, somebody's handing something over. And you know what to ask there.

## The whole thing on one screen (recap)

```screen
# From six pages to three holes
recap
- @r1 :target: Pick | A __@z1* number that matters__, and the process behind it
- @r2 :shapes: Draw | From __@z2* the start__ to __@z3* the ledger__
- @r3 :database: The side | __@z4* Prices and limits__ change every sale
- @r4 :circle-question-mark: Look for | No "no," __@z5* a dead end__, or __@z6* one person with both__
- @r5 :triangle-alert: Ask | What could go wrong, and __@z7* which assertion__?
- @r6 :arrow-left-right: Hand-offs | Where things get __@z8* lost or changed__
```

So here's how you do it. [r1] Pick [z1] a number that matters, and find the process behind it. [r2] Draw it from [z2] the start to [z3] the ledger. [r3] Put in what comes from the side, like [z4] prices and credit limits. [r4] Then look for the holes. A question with no "no," [z5] a dead end, or [z6] one person who has the goods and the records. [r5] For each one, ask what could go wrong, and [z7] which assertion that is. [r6] And look hardest at the hand-offs, where things get [z8] lost or changed.

## Where to go next (outro)

[links] So the story sounded fine, and the drawing showed three holes in it. [next] In the next video, we'll follow one real order from start to end, and ask to see every paper on the way.
