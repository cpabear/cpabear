---
number: 6.1
title: One invoice, // drawn three ways
subtitle: A flowchart, a data flow diagram, and BPMN
bear: camera
spoken: shine
---

## Three people, one invoice (hook)

```screen
# A __@pm* process model__ is a drawing of how work gets done
[left 42]
image desk-differs-from-chart 1:1 w=500
[right]
big @bp A business process
text Work that a company does // __@bp2 over and over__
big @pm2 A process model
text A drawing of who does what, // and __@pm3 what happens next__
--- @bill
# One bill, on its way through __@pol Polar Inc.__
cards h=250
- @bill2 ![invoice] It comes in
- @ty ![invoice-keying-clerk] __@ty2 Typed in__
- @ck ![database] __@ck2 Checked__ ;; With the order // and the goods
- @okk ![check] __@ok2 Paid later__ ;; If they match
--- @img
# __@three Three people__ want you to draw that
[left 42]
image team 4:3 w=560
[right]
list numbers
- @q1 What if it __@q1b doesn't match__?
- @q2 Where is __@q2b the data__ kept?
- @q3 __@q3b Who__ does each step?
text @one One drawing can answer __@one2=yellow only one of them__
```

[bp] A business process is work that a company does [bp2] over and over, like paying its bills. And a [pm] [pm2] process model is a drawing of it. It shows who does what, and [pm3] what happens next. An auditor reads one to find the places where things can go wrong. [pause 0.8] [bill] [bill2] A bill comes in at [pol] Polar Inc. [ty] Somebody [ty2] types it in. [ck] The system [ck2] checks it against the order and the goods that came, [okk] and if they match, it goes on [ok2] the list to be paid. [img] Now [three] three people want you to draw that. [q1] The first one asks what happens if it [q1b] doesn't match. [q2] The second one asks where [q2b] the data's kept, like the vendor's bank account. [q3] And the third one asks [q3b] who does each step. [one] You could make a perfect drawing, and still answer [one2] only one of them. [title] In this video, we'll [flow] draw the same [context] invoice three [bpmn] ways, and see what each drawing tells you, and what it leaves out.

## The shape says who does it (shapes)

```screen
# A __@fc* flowchart__ shows the steps, in order
svg h=340 w=1680
<g data-at="d" data-fx="fade"><path d="M165 24H355V136C307.5 112 222.0 162 165 138Z" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><text x="260" y="220" text-anchor="middle" font-weight="500" hl="d2">Document</text><text x="260" y="270" text-anchor="middle" class="ax">A bill, or a report</text></g>
<g data-at="dia" data-fx="fade"><path d="M840 10L945 80L840 150L735 80Z" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><text x="840" y="220" text-anchor="middle" font-weight="500" hl="dia2">Decision</text><text x="840" y="270" text-anchor="middle" class="ax">A question inside</text></g>
<g data-at="cyl" data-fx="fade"><path d="M1340 30V134A80 14 0 0 0 1500 134V30" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><ellipse cx="1420" cy="30" rx="80" ry="14" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><text x="1420" y="220" text-anchor="middle" font-weight="500" hl="cyl2">Database</text><text x="1420" y="270" text-anchor="middle" class="ax">Data on a computer</text></g>
--- @wk
# For work, the shape says __@who who does it__
svg h=300 w=1680
<g data-at="mi" data-fx="fade"><path d="M160 53L360 23V137H160Z" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><text x="260" y="220" text-anchor="middle" font-weight="500" hl="mi2*">Manual input</text><text x="260" y="270" text-anchor="middle" class="ax">Somebody types</text></g>
<g data-at="mo" data-fx="fade"><path d="M732 23H948L909 137H771Z" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><text x="840" y="220" text-anchor="middle" font-weight="500" hl="mo2*">Manual operation</text><text x="840" y="270" text-anchor="middle" class="ax">Somebody works by hand</text></g>
<g data-at="pr" data-fx="fade"><rect x="1320" y="23" width="200" height="114" rx="3" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><text x="1420" y="220" text-anchor="middle" font-weight="500" hl="pr2*">Process</text><text x="1420" y="270" text-anchor="middle" class="ax">A computer does it</text></g>
text @eye Now you can see __@eye2 where the people are__
--- @kinds
# There are __@kinds2 two kinds__ of flowchart
buckets h=200
- @docf ![envelope] __@docf2* Document flowchart__
  - @docf3 Follows __@docf4 each piece of paper__, // until it is filed
- @sysf ![monitor] __@sysf2* System flowchart__
  - @sysf3 Follows __@sysf4 the data__: // what goes in, and what comes out
--- @fil
# An upside-down triangle is __@fil2* paper, filed away__
svg h=300 w=1680
<g data-at="fa" data-fx="fade"><path d="M190 20H330L260 138Z" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><text x="260" y="70" text-anchor="middle">A</text><text x="260" y="220" text-anchor="middle" font-weight="500" hl="fa2">Alphabetical</text><text x="260" y="270" text-anchor="middle" class="ax">By name</text></g>
<g data-at="fn" data-fx="fade"><path d="M770 20H910L840 138Z" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><text x="840" y="70" text-anchor="middle">N</text><text x="840" y="220" text-anchor="middle" font-weight="500" hl="fn2">Numerical</text><text x="840" y="270" text-anchor="middle" class="ax">By number</text></g>
<g data-at="fd" data-fx="fade"><path d="M1350 20H1490L1420 138Z" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><text x="1420" y="70" text-anchor="middle">D</text><text x="1420" y="220" text-anchor="middle" font-weight="500" hl="fd2">By date</text><text x="1420" y="270" text-anchor="middle" class="ax"></text></g>
```

Let's start with a flowchart. [fc] It shows the steps in order, and arrows say what comes next. [d] A wavy bottom is [d2] a document, like a bill or a report. [dia] A diamond is [dia2] a decision, with a question inside. [cyl] A cylinder is [cyl2] data that's kept on a computer. [wk] And when there's work to do, the shape can tell you [who] who's doing it. [mi] If the top slopes, like a keyboard, somebody's typing. That's [mi2] manual input. [mo] If it's wider at the top, somebody's doing it by hand. That's [mo2] a manual operation. [pr] And a plain rectangle is a step that [pr2] a computer does. [eye] So before you've read a word, you can see [eye2] where the people are. [pause 0.8] [kinds] You'll hear about [kinds2] two kinds. [docf] [docf2] A document flowchart [docf3] follows [docf4] each piece of paper from one department to the next, until somebody files it. [sysf] [sysf2] A system flowchart [sysf3] follows [sysf4] the data through a computer. What goes in, what the program does, and what comes out. [fil] And if you see a triangle, upside down, that's [fil2] paper in a filing cabinet. The letter says how it's sorted. [fa] A is [fa2] alphabetical, [fn] N is [fn2] by number, [fd] and D is [fd2] by date.

## The flowchart (flow)

```screen
# Drawing one: __@sup what happens next?__
svg h=640 w=1680
<g data-at="a" data-fx="fade"><path d="M15 222H165V312C127.5 288 60.0 338 15 314Z" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><text x="90" y="366" text-anchor="middle">Vendor</text><text x="90" y="410" text-anchor="middle">invoice</text></g>
<g data-at="b" data-fx="fade"><path d="M166 270L304 270M293 259L304 270L293 281" fill="none" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" /><path d="M310 248L470 225V315H310Z" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><text x="390" y="366" text-anchor="middle">Clerk keys it in</text></g>
<g data-at="c" data-fx="fade"><path d="M472 270L644 270M633 259L644 270L633 281" fill="none" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" /><rect x="650" y="225" width="160" height="90" rx="3" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><text x="704" y="202" text-anchor="end">System compares</text></g>
<g data-at="po" data-fx="fade"><path d="M670 28V96A60 14 0 0 0 790 96V28" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><ellipse cx="730" cy="28" rx="60" ry="14" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><path d="M730 114L730 219M719 208L730 219L741 208" fill="none" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" /><text x="816" y="76">Order and receipt</text></g>
<g data-at="m" data-fx="fade"><path d="M812 270L1000 270M989 259L1000 270L989 281" fill="none" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" /><path d="M1080 215L1155 270L1080 325L1005 270Z" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><text x="1080" y="188" text-anchor="middle">Match?</text></g>
<g data-at="y" data-fx="fade"><path d="M1157 270L1284 270M1273 259L1284 270L1273 281" fill="none" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" /><text x="1216" y="248" text-anchor="middle" class="ax">Yes</text><path d="M1290 236V304A60 14 0 0 0 1410 304V236" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><ellipse cx="1350" cy="236" rx="60" ry="14" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><text x="1350" y="366" text-anchor="middle">Open payables</text></g>
<g data-at="nx" data-fx="fade"><path d="M1412 270L1560 270M1549 259L1560 270L1549 281" fill="none" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" /><path d="M1566 228H1646V277L1606 312L1566 277Z" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><text x="1606" y="282" text-anchor="middle">A</text><text x="1606" y="366" text-anchor="middle">Payment</text></g>
<g data-at="n" data-fx="fade"><path d="M1080 327L1080 465M1069 454L1080 465L1091 454" fill="none" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" /><path d="M1005 472H1155V562C1117.5 538 1050.0 588 1005 564Z" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><text x="1106" y="394" class="ax">No</text><text x="1080" y="616" text-anchor="middle">Exception report</text></g>
<g data-at="r" data-fx="fade"><path d="M1003 520L822 520M833 509L822 520L833 531" fill="none" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" /><path d="M645 475H815L784 565H676Z" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><text x="730" y="616" text-anchor="middle">Buyer resolves it</text></g>
<g data-at="bk" data-fx="fade"><path d="M730 472L730 322M719 333L730 322L741 333" fill="none" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" /></g>
--- @again
# __@bk2 An arrow that goes back__ is __@rw* rework__
svg h=640 w=1680
<g><path d="M15 222H165V312C127.5 288 60.0 338 15 314Z" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><text x="90" y="366" text-anchor="middle">Vendor</text><text x="90" y="410" text-anchor="middle">invoice</text></g>
<g><path d="M166 270L304 270M293 259L304 270L293 281" fill="none" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" /><path d="M310 248L470 225V315H310Z" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><text x="390" y="366" text-anchor="middle">Clerk keys it in</text></g>
<g><path d="M472 270L644 270M633 259L644 270L633 281" fill="none" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" /><rect x="650" y="225" width="160" height="90" rx="3" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><text x="704" y="202" text-anchor="end">System compares</text></g>
<g><path d="M670 28V96A60 14 0 0 0 790 96V28" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><ellipse cx="730" cy="28" rx="60" ry="14" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><path d="M730 114L730 219M719 208L730 219L741 208" fill="none" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" /><text x="816" y="76">Order and receipt</text></g>
<g><path d="M812 270L1000 270M989 259L1000 270L989 281" fill="none" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" /><path d="M1080 215L1155 270L1080 325L1005 270Z" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><text x="1080" y="188" text-anchor="middle">Match?</text></g>
<g><path d="M1157 270L1284 270M1273 259L1284 270L1273 281" fill="none" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" /><text x="1216" y="248" text-anchor="middle" class="ax">Yes</text><path d="M1290 236V304A60 14 0 0 0 1410 304V236" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><ellipse cx="1350" cy="236" rx="60" ry="14" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><text x="1350" y="366" text-anchor="middle">Open payables</text></g>
<g><path d="M1412 270L1560 270M1549 259L1560 270L1549 281" fill="none" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" /><path d="M1566 228H1646V277L1606 312L1566 277Z" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><text x="1606" y="282" text-anchor="middle">A</text><text x="1606" y="366" text-anchor="middle">Payment</text></g>
<g><path d="M1080 327L1080 465M1069 454L1080 465L1091 454" fill="none" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" /><path d="M1005 472H1155V562C1117.5 538 1050.0 588 1005 564Z" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><text x="1106" y="394" class="ax">No</text><text x="1080" y="616" text-anchor="middle">Exception report</text></g>
<g><path d="M1003 520L822 520M833 509L822 520L833 531" fill="none" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" /><path d="M645 475H815L784 565H676Z" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><text x="730" y="616" text-anchor="middle">Buyer resolves it</text></g>
<g><path d="M730 472L730 322M719 333L730 322L741 333" fill="none" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" /></g>
<g data-at="loop" data-fx="fade" data-hide="1"><path d="M1080 327L1080 465M1069 454L1080 465L1091 454" fill="none" stroke="var(--green)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" /><path d="M1005 472H1155V562C1117.5 538 1050.0 588 1005 564Z" fill="#ffffff" stroke="var(--green)" stroke-width="4" stroke-linejoin="round" /><path d="M1003 520L822 520M833 509L822 520L833 531" fill="none" stroke="var(--green)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" /><path d="M645 475H815L784 565H676Z" fill="#ffffff" stroke="var(--green)" stroke-width="4" stroke-linejoin="round" /><path d="M730 472L730 322M719 333L730 322L741 333" fill="none" stroke="var(--green)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" /></g>
<g data-at="pct" data-fx="fade"><text x="0" y="40" font-weight="500" ring="pct+0.5">225 of 1,500</text><text x="0" y="92" class="ax">invoices a month</text></g>
--- @hire
# Don't just hire somebody. Ask __@cause why invoices fail__
[left 38]
image filing-pile 1:1 w=460
[right]
big @pile More people // clear the pile __@pile2=yellow every month__
big @price The right price on the order // __@price2* stops it__
--- @sofar
# The flowchart answers __@v1 the first person__
[left 38]
image map-and-footprints 1:1 w=440
[right]
list plain
- (v@v2) What if it doesn't match? // __@v3 The buyer gets it__
- (x@lo) Where is the bank account? // __@lo2=yellow It isn't here__
```

So here's [sup] how Polar's invoice is supposed to go. [a] It comes in as a document. [b] A clerk in accounts payable keys it in. [c] The system compares it [po] with the order and the receipt, which are already in the database. [m] Do they match? [y] If they do, it goes into open payables, [nx] and this shape, like home plate, says that the story continues on another page. [n] If they don't, it prints on an exception report. [r] The buyer sorts it out, [bk] and it goes back to be matched again.

[again] Now, [bk2] any arrow that goes back to an earlier step is worth a second look. [loop] It means that somebody's [rw] doing the work twice. [pct] Say that 225 of Polar's 1,500 invoices go around this loop each month. [hire] Before you hire somebody to [pile] work through [pile2] that pile, ask [cause] why they fail. [price] Maybe the prices on the orders [price2] are out of date. [sofar] So the first person has [v1] [v2] an answer. [v3] [lo] But look for the vendor's bank account. [lo2] It isn't on here.

## The edge of the process (context)

```screen
# A __@dfd* data flow diagram__ follows the data
[left 38]
image envelope 1:1 w=440
[right]
big @forg Not __@forg2=yellow the steps__
big @wh Only __@wh2 where the data goes__

--- @v
# Drawing two: __@dr what goes in, and what comes out__
svg h=330 w=1680
<g data-at="v" data-fx="fade"><rect x="30" y="65" width="200" height="130" rx="3" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><text x="130" y="254" text-anchor="middle">Vendor</text><text x="130" y="304" text-anchor="middle" class="ax" hl="ee">External entity</text></g>
<g data-at="pu" data-fx="fade"><rect x="1450" y="65" width="200" height="130" rx="3" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><text x="1550" y="254" text-anchor="middle">Purchasing</text><text x="1550" y="304" text-anchor="middle" class="ax" hl="ee2">External entity</text></g>
<g data-at="p0" data-fx="fade"><rect x="730" y="55" width="220" height="150" rx="34" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><text x="840" y="145" text-anchor="middle" font-weight="500">0</text><text x="840" y="254" text-anchor="middle">Approve invoices</text><text x="840" y="304" text-anchor="middle" class="ax">The work</text></g>
<g data-at="inv" data-fx="fade"><path d="M234 130L724 130M713 119L724 130L713 141" fill="none" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" /><text x="478" y="106" text-anchor="middle">Invoice</text></g>
<g data-at="por" data-fx="fade"><path d="M1446 96L956 96M967 85L956 96L967 107" fill="none" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" /><text x="1200" y="72" text-anchor="middle">Order and receipt</text></g>
<g data-at="ex" data-fx="fade"><path d="M954 164L1444 164M1433 153L1444 164L1433 175" fill="none" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" /><text x="1200" y="214" text-anchor="middle">Exception</text></g>
--- @edge
# A __@cd* context diagram__ shows only __@edge3 the edge__
svg h=330 w=1680
<g><rect x="30" y="65" width="200" height="130" rx="3" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><text x="130" y="254" text-anchor="middle">Vendor</text><text x="130" y="304" text-anchor="middle" class="ax">External entity</text></g>
<g><rect x="1450" y="65" width="200" height="130" rx="3" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><text x="1550" y="254" text-anchor="middle">Purchasing</text><text x="1550" y="304" text-anchor="middle" class="ax">External entity</text></g>
<g><rect x="730" y="55" width="220" height="150" rx="34" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><text x="840" y="145" text-anchor="middle" font-weight="500" ring="zero">0</text><text x="840" y="254" text-anchor="middle">Approve invoices</text><text x="840" y="304" text-anchor="middle" class="ax">The whole process</text></g>
<g><path d="M234 130L724 130M713 119L724 130L713 141" fill="none" stroke="var(--green)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" /><text x="478" y="106" text-anchor="middle">Invoice</text></g>
<g><path d="M1446 96L956 96M967 85L956 96L967 107" fill="none" stroke="var(--green)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" /><text x="1200" y="72" text-anchor="middle">Order and receipt</text></g>
<g><path d="M954 164L1444 164M1433 153L1444 164L1433 175" fill="none" stroke="var(--green)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" /><text x="1200" y="214" text-anchor="middle">Exception</text></g>
text @one1 One box for __@one2 the whole process__
```

For the second person, [forg] forget about [forg2] the steps. A [dfd] data flow diagram shows you [wh] one thing, and that's [wh2] where the data goes. [v] Anybody outside the process gets a plain box, like the vendor, [pu] and the purchasing department. They're called [ee] external [ee2] entities. [p0] The work itself is one rounded box. [inv] The invoice [dr] comes in. [por] The order and the receipt come in. [ex] And if something's wrong, an exception goes back out. [edge] This one's called [cd] a context diagram. [one1] The [one2] whole process is a single box, with the number [zero] zero, so all it shows you is [edge3] the edge.

## Open the box (level)

```screen
# Drawing two again: __@lz* level 0__ opens the box
svg h=650 w=1680
<g data-at="l0" data-fx="fade"><rect x="5" y="245" width="170" height="110" rx="3" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><text x="90" y="406" text-anchor="middle">Vendor</text><rect x="900" y="542" width="170" height="96" rx="3" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><text x="1093" y="604">Purchasing</text></g>
<g data-at="p1" data-fx="fade"><rect x="455" y="240" width="170" height="120" rx="30" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><text x="540" y="313" text-anchor="middle" font-weight="500">1</text><text x="540" y="412" text-anchor="middle">Record invoice</text><path d="M177 300L450 300M439 289L450 300L439 311" fill="none" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" /><text x="314" y="276" text-anchor="middle">Invoice</text></g>
<g data-at="p2" data-fx="fade"><rect x="900" y="240" width="170" height="120" rx="30" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><text x="985" y="313" text-anchor="middle" font-weight="500">2</text><text x="985" y="216" text-anchor="middle">Match invoice</text><path d="M627 300L895 300M884 289L895 300L884 311" fill="none" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" /><text x="761" y="276" text-anchor="middle">Invoice data</text></g>
<g data-at="p2" data-fx="fade"><path d="M951 538L951 366M940 377L951 366L962 377" fill="none" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" /><text x="925" y="480" text-anchor="end">Order and receipt</text><path d="M1019 364L1019 536M1008 525L1019 536L1030 525" fill="none" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" /><text x="1045" y="480">Exception</text></g>
<g data-at="d1" data-fx="fade"><path d="M375 22H705M375 98H705" fill="none" stroke="var(--text)" stroke-width="4" stroke-linecap="round" /><text x="540" y="73" text-anchor="middle">D1 Vendor master</text><path d="M1350 262H1680M1350 338H1680" fill="none" stroke="var(--text)" stroke-width="4" stroke-linecap="round" /><text x="1515" y="313" text-anchor="middle">D2 Open payables</text><text x="740" y="73" class="ax" hl="ds">A data store</text></g>
<g data-at="d1b" data-fx="fade"><path d="M540 100L540 235M529 224L540 235L551 224" fill="none" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" /><text x="566" y="184">Vendor data</text></g>
<g data-at="d2" data-fx="fade"><path d="M1072 300L1340 300M1329 289L1340 300L1329 311" fill="none" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" /><text x="1206" y="354" text-anchor="middle">Approved</text><text x="1206" y="396" text-anchor="middle">invoice</text></g>
--- @rule
# Whatever crossed the edge __@bal still crosses it__
svg h=650 w=1680
<g><rect x="5" y="245" width="170" height="110" rx="3" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><text x="90" y="406" text-anchor="middle">Vendor</text><rect x="900" y="542" width="170" height="96" rx="3" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><text x="1093" y="604">Purchasing</text></g>
<g><rect x="455" y="240" width="170" height="120" rx="30" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><text x="540" y="313" text-anchor="middle" font-weight="500">1</text><text x="540" y="412" text-anchor="middle">Record invoice</text><path d="M177 300L450 300M439 289L450 300L439 311" fill="none" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" /><text x="314" y="276" text-anchor="middle">Invoice</text></g>
<g><rect x="900" y="240" width="170" height="120" rx="30" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><text x="985" y="313" text-anchor="middle" font-weight="500">2</text><text x="985" y="216" text-anchor="middle">Match invoice</text><path d="M627 300L895 300M884 289L895 300L884 311" fill="none" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" /><text x="761" y="276" text-anchor="middle">Invoice data</text></g>
<g><path d="M951 538L951 366M940 377L951 366L962 377" fill="none" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" /><text x="925" y="480" text-anchor="end">Order and receipt</text><path d="M1019 364L1019 536M1008 525L1019 536L1030 525" fill="none" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" /><text x="1045" y="480">Exception</text></g>
<g><path d="M375 22H705M375 98H705" fill="none" stroke="var(--text)" stroke-width="4" stroke-linecap="round" /><text x="540" y="73" text-anchor="middle">D1 Vendor master</text><path d="M1350 262H1680M1350 338H1680" fill="none" stroke="var(--text)" stroke-width="4" stroke-linecap="round" /><text x="1515" y="313" text-anchor="middle">D2 Open payables</text></g>
<g><path d="M540 100L540 235M529 224L540 235L551 224" fill="none" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" /><text x="566" y="184">Vendor data</text></g>
<g><path d="M1072 300L1340 300M1329 289L1340 300L1329 311" fill="none" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" /><text x="1206" y="354" text-anchor="middle">Approved</text><text x="1206" y="396" text-anchor="middle">invoice</text></g>
<g data-at="b1" data-fx="fade" data-hide="1"><path d="M177 300L450 300M439 289L450 300L439 311" fill="none" stroke="var(--green)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" /></g>
<g data-at="b2" data-fx="fade" data-hide="1"><path d="M951 538L951 366M940 377L951 366L962 377" fill="none" stroke="var(--green)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" /></g>
<g data-at="b3" data-fx="fade" data-hide="1"><path d="M1019 364L1019 536M1008 525L1019 536L1030 525" fill="none" stroke="var(--green)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" /></g>
<g data-at="balt" data-fx="fade"><text x="0" y="554" class="ax">This is called</text><text x="0" y="606" font-weight="500" hl="balt+0.2*">balancing</text></g>
--- @vm0
# Where is the data kept? __@vm* In the vendor master__
svg h=650 w=1680
<g><rect x="5" y="245" width="170" height="110" rx="3" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><text x="90" y="406" text-anchor="middle">Vendor</text><rect x="900" y="542" width="170" height="96" rx="3" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><text x="1093" y="604">Purchasing</text></g>
<g><rect x="455" y="240" width="170" height="120" rx="30" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><text x="540" y="313" text-anchor="middle" font-weight="500">1</text><text x="540" y="412" text-anchor="middle">Record invoice</text><path d="M177 300L450 300M439 289L450 300L439 311" fill="none" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" /><text x="314" y="276" text-anchor="middle">Invoice</text></g>
<g><rect x="900" y="240" width="170" height="120" rx="30" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><text x="985" y="313" text-anchor="middle" font-weight="500">2</text><text x="985" y="216" text-anchor="middle">Match invoice</text><path d="M627 300L895 300M884 289L895 300L884 311" fill="none" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" /><text x="761" y="276" text-anchor="middle">Invoice data</text></g>
<g><path d="M951 538L951 366M940 377L951 366L962 377" fill="none" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" /><text x="925" y="480" text-anchor="end">Order and receipt</text><path d="M1019 364L1019 536M1008 525L1019 536L1030 525" fill="none" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" /><text x="1045" y="480">Exception</text></g>
<g><path d="M375 22H705M375 98H705" fill="none" stroke="var(--text)" stroke-width="4" stroke-linecap="round" /><text x="540" y="73" text-anchor="middle">D1 Vendor master</text><path d="M1350 262H1680M1350 338H1680" fill="none" stroke="var(--text)" stroke-width="4" stroke-linecap="round" /><text x="1515" y="313" text-anchor="middle">D2 Open payables</text></g>
<g><path d="M540 100L540 235M529 224L540 235L551 224" fill="none" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" /><text x="566" y="184">Vendor data</text></g>
<g><path d="M1072 300L1340 300M1329 289L1340 300L1329 311" fill="none" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" /><text x="1206" y="354" text-anchor="middle">Approved</text><text x="1206" y="396" text-anchor="middle">invoice</text></g>
<g data-at="vm" data-fx="fade" data-hide="1"><path d="M375 22H705M375 98H705" fill="none" stroke="var(--green)" stroke-width="4" stroke-linecap="round" /></g>
<g data-at="rd" data-fx="fade" data-hide="1"><path d="M540 100L540 235M529 224L540 235L551 224" fill="none" stroke="var(--green)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" /></g>
<g data-at="vm" data-fx="fade"><text x="0" y="40" class="ax">Who the vendors are</text></g><g data-at="ba" data-fx="fade"><text x="0" y="92" hl="ba">Their bank accounts</text></g>
--- @chg
# Change that file, and __@money the money goes somewhere else__
[left 38]
image database 1:1 w=440
[right]
big @who3 Who can change it?
text @who4 The drawing __@who5=yellow won't say__
big @fo So go and __@fo2* find out__
--- @lo
# A data flow diagram __@nv=yellow never shows this__
[left 38]
image signpost 1:1 w=440
[right]
list plain
- (x@lo1) A __@lo2 decision__
- (x@lo3) What happens __@lo4 first__
- (x@lo5) Who __@lo6 approves__ anything
```

[l0] Now open the box. This one's called [lz] level 0. [p1] There's a numbered process for each big piece of work. One, record the invoice. [p2] Two, match it. [d1] And there's something new, the pairs of lines. Those are [ds] data stores, the places where data is kept. [d1b] Recording an invoice reads the vendor master, [d2] and matching one writes to open payables. [rule] There's one rule to check. Whatever crossed the edge before [bal] still has to cross it here. [b1] The invoice comes in, [b2] the order and the receipt come in, [b3] and the exception goes out. [balt] That's called balancing.

[vm0] And now you can answer the second person. [vm] The vendor master is where Polar keeps its vendors, and [ba] their bank accounts. [rd] Process one reads it. [chg] So [who3] whoever can change that file can change [money] where the money goes. [who4] The drawing [who5] won't tell you who that is, but now you know [fo] to go and [fo2] find out. [lo] But there's [lo1] no [lo2] diamond on here. [lo3] You can't tell what happens [lo4] first, [lo5] or whether anybody [lo6] approves anything. A data flow diagram [nv] never shows that.

## What, or how? (logical)

```screen
# A data flow diagram comes in __@two two versions__
buckets h=210
- @lg ![checklist] __@lg2* Logical__
  - @lg3 What __@lg4 has to be done__
  - @lg5 "Match invoice"
- @ph ![monitor] __@ph2* Physical__
  - @ph3 How __@ph4 it is done today__
  - @ph5 "The system compares // it with the order"
--- @chk
# Checking what people do? __@chk2* The physical one__
[left 42]
image desk-differs-from-chart 1:1 w=480
[right]
big @see You can watch __@see2 a person__, // or __@see3 a screen__
text @idea You can't watch __@idea2=yellow an idea__
--- @new
# Buying a new system? __@new2* The logical one__
[left 42]
image budget-blueprint-desk 1:1 w=480
[right]
big @hab Start from what Polar Inc. __@hab2 needs__
text @hab3 Not from __@hab4=yellow what it does today__
```

A data flow diagram comes in [two] two versions, and you'll have to choose between them. [lg] [lg2] A logical one shows [lg3] what [lg4] has to be done. Ours is like that. [lg5] Process two just says, match invoice. [ph] [ph2] A physical one shows [ph3] how [ph4] it's done today, and who does it, or what does it. [ph5] The system compares the invoice with the order on file. [chk] So say that you want to check whether people really work the way the drawing says. You need [chk2] the physical one. [see] You can stand there and watch [see2] a person, or [see3] a screen. [idea] You can't watch [idea2] an idea. [new] But say that Polar's buying a new system. Then start from [new2] the logical one. [hab] It tells you what Polar [hab2] needs, [hab3] without copying [hab4] the way it does things today.

## Three mistakes to look for (try)

```screen
# Each of these has __@mis=yellow a mistake__
svg h=250 w=1680
<g data-at="t1" data-fx="fade"><path d="M30 52L190 52M179 41L190 52L179 63" fill="none" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" /><path d="M30 108L190 108M179 97L190 108L179 119" fill="none" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" /><rect x="195" y="20" width="170" height="120" rx="30" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><text x="280" y="93" text-anchor="middle" font-weight="500">4</text><text x="280" y="192" text-anchor="middle">Rate vendors</text></g>
<g data-at="t2" data-fx="fade"><rect x="695" y="20" width="170" height="120" rx="30" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><text x="780" y="93" text-anchor="middle" font-weight="500">5</text><text x="780" y="192" text-anchor="middle">List refunds</text><path d="M867 80L1030 80M1019 69L1030 80L1019 91" fill="none" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" /></g>
<g data-at="t3" data-fx="fade"><rect x="1185" y="25" width="150" height="110" rx="3" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><text x="1260" y="192" text-anchor="middle">Vendor</text><path d="M1337 80L1444 80M1433 69L1444 80L1433 91" fill="none" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" /><path d="M1450 42H1680M1450 118H1680" fill="none" stroke="var(--text)" stroke-width="4" stroke-linecap="round" /><text x="1565" y="93" text-anchor="middle">D1</text><text x="1565" y="192" text-anchor="middle">Vendor file</text></g>
text @rl Every process needs __@rl2 something in__, and __@rl3 something out__
--- @done
# Every flow needs __@np3 a process__ at one end
svg h=390 w=1680
<g><path d="M30 52L190 52M179 41L190 52L179 63" fill="none" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" /><path d="M30 108L190 108M179 97L190 108L179 119" fill="none" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" /><rect x="195" y="20" width="170" height="120" rx="30" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><text x="280" y="93" text-anchor="middle" font-weight="500">4</text><text x="280" y="192" text-anchor="middle">Rate vendors</text></g>
<g><rect x="695" y="20" width="170" height="120" rx="30" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><text x="780" y="93" text-anchor="middle" font-weight="500">5</text><text x="780" y="192" text-anchor="middle">List refunds</text><path d="M867 80L1030 80M1019 69L1030 80L1019 91" fill="none" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" /></g>
<g><rect x="1185" y="25" width="150" height="110" rx="3" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><text x="1260" y="192" text-anchor="middle">Vendor</text><path d="M1337 80L1444 80M1433 69L1444 80L1433 91" fill="none" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" /><path d="M1450 42H1680M1450 118H1680" fill="none" stroke="var(--text)" stroke-width="4" stroke-linecap="round" /><text x="1565" y="93" text-anchor="middle">D1</text><text x="1565" y="192" text-anchor="middle">Vendor file</text></g>
<g data-at="a1!" data-fx="fade"><text x="280" y="320" text-anchor="middle" font-weight="500" hl="bh">A black hole</text><text x="280" y="370" text-anchor="middle" class="ax">In, and never out</text></g>
<g data-at="a2!" data-fx="fade"><text x="780" y="320" text-anchor="middle" font-weight="500" hl="mir">A miracle</text><text x="780" y="370" text-anchor="middle" class="ax">Out of nowhere</text></g>
<g data-at="a3!" data-fx="fade"><text x="1420" y="320" text-anchor="middle" font-weight="500" hl="np">No process</text><text x="1420" y="370" text-anchor="middle" class="ax">Data can't move itself</text></g>
```

Every flow has to start or end at a process, [rl] and every process needs [rl2] something in, and [rl3] something out. So here are three little pieces of a data flow diagram, and each one has [mis] a mistake. [t1] In the first one, two flows go into process 4. [t2] In the second, one comes out of process 5. [t3] And in the third, a vendor's new address goes into a file. So what's wrong with them? [pause 1.5] [done] [a1] Process 4 takes data in, and nothing comes out. That's called [bh] a black hole. Maybe somebody forgot to draw the report, or maybe nobody uses it. [a2] Process 5 is the opposite. Something comes out, and nothing went in. That's [mir] a miracle. [a3] And in the third one, there's [np] no process at all. [np3] Data can't go from a vendor to a file by itself.

## The lanes (bpmn)

```screen
# Drawing three: __@nm3* BPMN__
[left 42]
image swim-lanes 1:1 w=480
[right]
big @nm1 Business Process Model // and Notation
text @nm2 A standard way to draw __@nm4 who does what__
--- @vp
# One pool for each company, __@lns* one lane for each role__
svg h=650 w=1680
<g><rect x="2" y="2" width="1676" height="74" rx="3" fill="none" stroke="var(--road)" stroke-width="3" /></g>
<g><rect x="2" y="140" width="1676" height="504" rx="3" fill="none" stroke="var(--road)" stroke-width="3" /><path d="M66 140V644" stroke="var(--road)" stroke-width="3" /></g>
<text x="840" y="52" text-anchor="middle" font-weight="500" data-at="vp">Vendor</text>
<text data-at="pool" transform="translate(46 392.0) rotate(-90)" text-anchor="middle" font-weight="500">Polar Inc.</text>
<g data-at="lanes" data-fx="fade"><g><path d="M66 304H1678" stroke="var(--road)" stroke-width="3" /><path d="M66 488H1678" stroke="var(--road)" stroke-width="3" /></g><text x="100" y="234" font-weight="500">Clerk</text><text x="100" y="408" font-weight="500">System</text><text x="100" y="584" font-weight="500">Buyer</text></g>
<g data-at="pl!" data-fx="fade"><text x="1180" y="52" hl="pl">This is a pool</text></g>
<g data-at="ln!" data-fx="fade"><text x="500" y="234" hl="ln">This is a lane</text></g>
--- @s
# Now follow __@msg3 the invoice__ through the lanes
svg h=720 w=1680
<g><rect x="2" y="2" width="1676" height="74" rx="3" fill="none" stroke="var(--road)" stroke-width="3" /></g>
<g><rect x="2" y="140" width="1676" height="504" rx="3" fill="none" stroke="var(--road)" stroke-width="3" /><path d="M66 140V644" stroke="var(--road)" stroke-width="3" /></g>
<g><path d="M66 304H1678" stroke="var(--road)" stroke-width="3" /><path d="M66 488H1678" stroke="var(--road)" stroke-width="3" /></g>
<text x="840" y="52" text-anchor="middle" font-weight="500">Vendor</text>
<text transform="translate(46 392.0) rotate(-90)" text-anchor="middle" font-weight="500">Polar Inc.</text>
<text x="100" y="251" font-weight="500">Clerk</text>
<text x="100" y="425" font-weight="500">System</text>
<text x="100" y="601" font-weight="500">Buyer</text>
<g data-at="s" data-fx="fade"><circle cx="390" cy="238" r="30" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /></g>
<g data-at="msg" data-fx="fade"><path d="M390 92L390 204" fill="none" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="14 12" /><path d="M379 193L390 204L401 193" fill="none" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" /><circle cx="390" cy="84" r="9" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><text x="416" y="119">Invoice</text></g>
<g data-at="e" data-fx="fade"><path d="M424 238L490 238M479 227L490 238L479 249" fill="none" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" /><rect x="495" y="198" width="150" height="80" rx="22" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><text x="570" y="180" text-anchor="middle">Enter it</text></g>
<g data-at="m" data-fx="fade"><path d="M647 238L700 238L700 412L750 412M739 401L750 412L739 423" fill="none" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" /><rect x="755" y="372" width="150" height="80" rx="22" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><text x="830" y="354" text-anchor="middle">Match it</text></g>
<g data-at="gw" data-fx="fade"><path d="M907 412L1030 412M1019 401L1030 412L1019 423" fill="none" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" /><path d="M1090 366L1146 412L1090 458L1034 412Z" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><path d="M1076 398L1104 426M1104 398L1076 426" stroke="var(--text)" stroke-width="7" stroke-linecap="round" /><text x="1090" y="352" text-anchor="middle">Match?</text></g>
<g data-at="post" data-fx="fade"><path d="M1148 412L1280 412M1269 401L1280 412L1269 423" fill="none" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" /><text x="1210" y="392" text-anchor="middle" class="ax">Yes</text><rect x="1285" y="372" width="150" height="80" rx="22" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><text x="1360" y="354" text-anchor="middle">Post it</text></g>
<g data-at="end1" data-fx="fade"><path d="M1437 412L1552 412M1541 401L1552 412L1541 423" fill="none" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" /><circle cx="1590" cy="412" r="28" fill="#ffffff" stroke="var(--text)" stroke-width="11" stroke-linejoin="round" /></g>
<g data-at="no" data-fx="fade"><path d="M1090 460L1090 544M1079 533L1090 544L1101 533" fill="none" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" /><text x="1114" y="534" class="ax">No</text><rect x="1015" y="548" width="150" height="80" rx="22" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><text x="1190" y="601">Resolve it</text></g>
<g data-at="back" data-fx="fade"><path d="M1013 588L830 588L830 457M819 468L830 457L841 468" fill="none" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" /></g>
<g data-at="msg!" data-fx="fade"><text x="100" y="704" class="ax" hl="msg2">Dashed: message flow</text></g>
<g data-at="seq!" data-fx="fade"><text x="620" y="704" class="ax" hl="seq2">Solid: sequence flow</text></g>
<g data-at="gw!" data-fx="fade"><text x="1130" y="704" class="ax" hl="gw2">Diamond: gateway</text></g>
--- @read
# Who does what? __@side Read the left side__
svg h=650 w=1680
<g><rect x="2" y="2" width="1676" height="74" rx="3" fill="none" stroke="var(--road)" stroke-width="3" /></g>
<g><rect x="2" y="140" width="1676" height="504" rx="3" fill="none" stroke="var(--road)" stroke-width="3" /><path d="M66 140V644" stroke="var(--road)" stroke-width="3" /></g>
<g><path d="M66 304H1678" stroke="var(--road)" stroke-width="3" /><path d="M66 488H1678" stroke="var(--road)" stroke-width="3" /></g>
<text x="840" y="52" text-anchor="middle" font-weight="500">Vendor</text>
<text transform="translate(46 392.0) rotate(-90)" text-anchor="middle" font-weight="500">Polar Inc.</text>
<text x="100" y="251" font-weight="500" hl="w1*">Clerk</text>
<text x="100" y="425" font-weight="500" hl="w2*">System</text>
<text x="100" y="601" font-weight="500" hl="w3*">Buyer</text>
<g><circle cx="390" cy="238" r="30" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /></g>
<g><path d="M390 92L390 204" fill="none" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="14 12" /><path d="M379 193L390 204L401 193" fill="none" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" /><circle cx="390" cy="84" r="9" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><text x="416" y="119">Invoice</text></g>
<g><path d="M424 238L490 238M479 227L490 238L479 249" fill="none" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" /><rect x="495" y="198" width="150" height="80" rx="22" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><text x="570" y="180" text-anchor="middle">Enter it</text></g>
<g><path d="M647 238L700 238L700 412L750 412M739 401L750 412L739 423" fill="none" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" /><rect x="755" y="372" width="150" height="80" rx="22" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><text x="830" y="354" text-anchor="middle">Match it</text></g>
<g><path d="M907 412L1030 412M1019 401L1030 412L1019 423" fill="none" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" /><path d="M1090 366L1146 412L1090 458L1034 412Z" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><path d="M1076 398L1104 426M1104 398L1076 426" stroke="var(--text)" stroke-width="7" stroke-linecap="round" /><text x="1090" y="352" text-anchor="middle">Match?</text></g>
<g><path d="M1148 412L1280 412M1269 401L1280 412L1269 423" fill="none" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" /><text x="1210" y="392" text-anchor="middle" class="ax">Yes</text><rect x="1285" y="372" width="150" height="80" rx="22" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><text x="1360" y="354" text-anchor="middle">Post it</text></g>
<g><path d="M1437 412L1552 412M1541 401L1552 412L1541 423" fill="none" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" /><circle cx="1590" cy="412" r="28" fill="#ffffff" stroke="var(--text)" stroke-width="11" stroke-linejoin="round" /></g>
<g><path d="M1090 460L1090 544M1079 533L1090 544L1101 533" fill="none" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" /><text x="1114" y="534" class="ax">No</text><rect x="1015" y="548" width="150" height="80" rx="22" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><text x="1190" y="601">Resolve it</text></g>
<g><path d="M1013 588L830 588L830 457M819 468L830 457L841 468" fill="none" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" /></g>
--- @bad
# One lane does all three? __@badt=yellow* That's a problem__
svg h=290 w=1680
<rect x="2" y="40" width="1576" height="230" rx="3" fill="none" stroke="var(--road)" stroke-width="3" />
<text x="40" y="168" font-weight="500">One clerk</text>
<g data-at="b1" data-fx="fade"><rect x="330" y="90" width="276" height="130" rx="22" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><text x="468" y="145" text-anchor="middle">Adds</text><text x="468" y="190" text-anchor="middle">a vendor</text></g>
<g data-at="b2" data-fx="fade"><path d="M612 155L756 155M745 144L756 155L745 166" fill="none" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" /><rect x="760" y="90" width="276" height="130" rx="22" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><text x="898" y="145" text-anchor="middle">Records</text><text x="898" y="190" text-anchor="middle">the invoice</text></g>
<g data-at="b3" data-fx="fade"><path d="M1042 155L1186 155M1175 144L1186 155L1175 166" fill="none" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" /><rect x="1190" y="90" width="276" height="130" rx="22" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><text x="1328" y="145" text-anchor="middle">Sends</text><text x="1328" y="190" text-anchor="middle">the money</text></g>
text @sod __@sod2* Segregation of duties__: no one person should do all of this
--- @lo
# What does BPMN __@lo1=yellow leave out__?
[left 38]
image database 1:1 w=440
[right]
list plain
- (v@lo) Who does each step
- (x@lo3) __@lo4=yellow Where the data is kept__
```

[nm2] The third drawing is [nm3] BPMN, [nm4] which is short for [nm1] Business Process Model and Notation. [vp] Each company gets a big rectangle, called [pl] a pool. [pool] This one's Polar, [lanes] and inside it, [lns] everybody who does something gets [ln] a lane. [s] A thin circle is where it starts. [msg] A dashed arrow is [msg2] a message flow, from one pool to another. Here, that's [msg3] the invoice. [seq] Inside the pool, solid arrows show the order. They're called [seq2] sequence flows. [e] The clerk enters the invoice. [m] The system matches it. [gw] A diamond is called [gw2] a gateway. [post] If it matches, the system posts it, [end1] and a thick circle is the end. [no] If it doesn't, the buyer resolves it, [back] and it goes back.

[read] So where's the third person's answer? It's down [side] the left side. [w1] The clerk enters, [w2] the system matches, [w3] the buyer resolves. [bad] If you ever see a single lane that [b1] adds a vendor, [b2] records the invoice, and [b3] sends the money, [badt] that's a problem with the [sod] [sod2] segregation of duties, and you can see it before you ask anybody. [lo] And what does this one [lo1] leave out? [lo3] The files. Nothing here says [lo4] where the data's kept.

## The mark in the diamond (gate)

```screen
# The mark in the diamond __@gm changes the control__
svg h=390 w=1680
<g data-at="dm" data-fx="fade"><path d="M64 94L126 150L64 206L2 150Z" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /></g>
<g data-at="ap" data-fx="fade"><path d="M126 150L164 150L164 62L200 62M189 51L200 62L189 73" fill="none" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" /><rect x="202" y="24" width="124" height="76" rx="22" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /></g>
<text x="344" y="75" data-at="mn">Manager</text>
<g data-at="ap" data-fx="fade"><path d="M126 150L164 150L164 238L200 238M189 227L200 238L189 249" fill="none" stroke="var(--road)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" /><rect x="202" y="200" width="124" height="76" rx="22" fill="#ffffff" stroke="var(--road)" stroke-width="4" stroke-linejoin="round" /></g>
<text x="344" y="251" data-at="cn">Controller</text>
<g data-at="x!" data-fx="fade"><path d="M49 135L79 165M79 135L49 165" stroke="var(--text)" stroke-width="8" stroke-linecap="round" /></g>
<g data-at="x" data-fx="fade"><text x="2" y="370" font-weight="500" hl="x2">One or the other</text></g>
<g data-at="plus" data-fx="fade"><path d="M711 150L749 150L749 238L785 238M774 227L785 238L774 249" fill="none" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" /><rect x="787" y="200" width="124" height="76" rx="22" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><text x="929" y="251">Controller</text><path d="M711 150L749 150L749 62L785 62M774 51L785 62L774 73" fill="none" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" /><rect x="787" y="24" width="124" height="76" rx="22" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><text x="929" y="75">Manager</text><path d="M649 94L711 150L649 206L587 150Z" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><path d="M628 150H670M649 129V171" stroke="var(--text)" stroke-width="8" stroke-linecap="round" /></g>
<g data-at="plus" data-fx="fade"><text x="587" y="370" font-weight="500" hl="plus2">Both, every time</text></g>
<g data-at="o" data-fx="fade"><path d="M1296 150L1334 150L1334 238L1370 238M1359 227L1370 238L1359 249" fill="none" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" /><rect x="1372" y="200" width="124" height="76" rx="22" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><text x="1514" y="251">Controller</text><path d="M1296 150L1334 150L1334 62L1370 62M1359 51L1370 62L1359 73" fill="none" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" /><rect x="1372" y="24" width="124" height="76" rx="22" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><text x="1514" y="75">Manager</text><path d="M1234 94L1296 150L1234 206L1172 150Z" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><circle cx="1234" cy="150" r="20" fill="none" stroke="var(--text)" stroke-width="7" /></g>
<g data-at="o" data-fx="fade"><text x="1172" y="370" font-weight="500" hl="o2">One or more</text></g>
--- @two
# "Every payment gets two approvals"
[left 44]
svg h=300 w=700
<g><path d="M126 150L164 150L164 238L200 238M189 227L200 238L189 249" fill="none" stroke="var(--road)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" /><rect x="202" y="200" width="124" height="76" rx="22" fill="#ffffff" stroke="var(--road)" stroke-width="4" stroke-linejoin="round" /><text x="344" y="251" class="ax">Controller</text><path d="M126 150L164 150L164 62L200 62M189 51L200 62L189 73" fill="none" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" /><rect x="202" y="24" width="124" height="76" rx="22" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><text x="344" y="75">Manager</text><path d="M64 94L126 150L64 206L2 150Z" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><path d="M49 135L79 165M79 135L49 165" stroke="var(--text)" stroke-width="8" stroke-linecap="round" /></g>
[right]
big @lk Look at __@lk2 the mark__
big @if An X means __@if2=yellow only one__
--- @nam
# Each one has __@nam2 a name__
svg h=320 w=1680
<g data-at="nx" data-fx="fade"><path d="M260 12L336 80L260 148L184 80Z" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><path d="M244 64L276 96M276 64L244 96" stroke="var(--text)" stroke-width="9" stroke-linecap="round" /><text x="260" y="220" text-anchor="middle" font-weight="500" hl="nx2*">Exclusive gateway</text><text x="260" y="272" text-anchor="middle" class="ax">One path</text></g>
<g data-at="np" data-fx="fade"><path d="M840 12L916 80L840 148L764 80Z" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><path d="M816 80H864M840 56V104" stroke="var(--text)" stroke-width="9" stroke-linecap="round" /><text x="840" y="220" text-anchor="middle" font-weight="500" hl="np2*">Parallel gateway</text><text x="840" y="272" text-anchor="middle" class="ax">Every path</text></g>
<g data-at="ni" data-fx="fade"><path d="M1420 12L1496 80L1420 148L1344 80Z" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><circle cx="1420" cy="80" r="23" fill="none" stroke="var(--text)" stroke-width="8" /><text x="1420" y="220" text-anchor="middle" font-weight="500" hl="ni2*">Inclusive gateway</text><text x="1420" y="272" text-anchor="middle" class="ax">One or more</text></g>
--- @tim
# At the same time? __@slow The slower one decides__
svg h=430 w=1680
<text x="0" y="92" data-at="h1">Manager</text>
<bar x="330" y="44" width="250" class="gray" data-at="h1" /><g data-at="h1" data-fx="fade"><text x="610" y="92" font-weight="500" ring="h1+0.3">1 hour</text></g>
<text x="0" y="222" data-at="h4">Controller</text>
<bar x="330" y="174" width="1000" class="green" data-at="h4" /><g data-at="h4" data-fx="fade"><text x="1360" y="222" font-weight="500" ring="h4+0.3">4 hours</text></g>
<g data-at="dn!" data-fx="fade"><path d="M1330 30V300" stroke="var(--text)" stroke-width="4" stroke-dasharray="14 12" /><text x="1330" y="350" text-anchor="middle" hl="dn2">Both are done</text></g>
<g data-at="five!" data-fx="fade"><text x="330" y="350" class="ax">1 + 4 = 5</text><path d="M322 338H508" stroke="var(--text)" stroke-width="4" /></g>
--- @clk
# A clock on the edge is __@dl* a deadline__
svg h=430 w=1680
<g data-at="mg" data-fx="fade"><rect x="120" y="60" width="420" height="150" rx="22" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><text x="330" y="146" text-anchor="middle">Manager approves</text></g>
<g data-at="clk2" data-fx="fade"><circle cx="440" cy="210" r="38" fill="#ffffff" stroke="var(--text)" stroke-width="3" stroke-dasharray="9 7" /><circle cx="440" cy="210" r="29" fill="#ffffff" stroke="var(--text)" stroke-width="3" stroke-dasharray="9 7" /><path d="M440 192V210L453 218" fill="none" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" /><text x="330" y="284" text-anchor="end" font-weight="500" ring="d3">3 days</text></g>
<g data-at="tell" data-fx="fade"><path d="M440 252L440 350L790 350M779 339L790 350L779 361" fill="none" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" /><rect x="795" y="290" width="420" height="120" rx="22" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><text x="1005" y="362" text-anchor="middle">Tell the controller</text></g>
<g data-at="still" data-fx="fade"><path d="M542 135L1180 135M1169 124L1180 135L1169 146" fill="none" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" /><circle cx="1222" cy="135" r="28" fill="#ffffff" stroke="var(--text)" stroke-width="11" stroke-linejoin="round" /></g>
```

[dm] The mark inside that diamond [gm] matters, too. [ap] Suppose that two approvals come after it, the [mn] manager's and the [cn] controller's. [x] An X means that it takes [x2] one path or the other, never both. [plus] A plus means [plus2] both of them, every time, and the work waits until both are done. [o] And a circle means [o2] one or more, whichever ones apply. [two] So if somebody tells you that every payment gets two approvals, [lk] look at [lk2] the mark. [if] If it's an X, [if2] it gets one. [pause 0.8] [nam] You'll need [nam2] their names, too. [nx] The X is [nx2] an exclusive gateway. [np] The plus is [np2] a parallel gateway. [ni] And the circle is [ni2] an inclusive gateway. [tim] The plus also changes how you count the time. Say that the manager takes [h1] one hour, and the controller takes [h4] four. [five] You don't add them up, because they work at the same time. [dn] The work moves on when [dn2] both are done, so it waits for [slow] the slower one. That's four hours. [clk] There's one more mark to know. [clk2] A circle with a clock in it, on the edge of a box, is [dl] a deadline. [mg] Here, if the manager hasn't approved the invoice in [d3] three days, [tell] the controller hears about it. [still] The manager can still approve it. But one person on vacation can't stop everything.

## Match the drawing to the question (recap)

```screen
# What does each drawing __@each tell you__?
table  | Flowchart | Data flow | BPMN
- @r1 What happens next, and what if not? | __@r1a Yes__ | __@r1b=yellow No__ | __@r1c Yes__
- @r2 What data, and where is it kept? | __@r2a Some__ | __@r2b Yes__ | __@r2c=yellow No__
- @r3 Who does each step? | __@r3a With columns__ | __@r3b=yellow No__ | __@r3c Yes__
--- @marks
# What to look for in __@any any drawing__
recap
- @k1 :undo-2: An arrow that goes back | __@k1b* Rework__
- @k2 :box: A box that you open | __@k2b* Every flow__ must still be there
- @k3 :circle-help: Nothing in, or nothing out | __@k3b* A mistake__
- @k4 :user: One lane that does it all | __@k4b* No segregation of duties__
- @k5 :diamond: The mark in a diamond | __@k5b One__, __@k5c all__, or __@k5d some__
```

So let's go back [each] to our three people. [r1] What happens next, and what if it doesn't match? [r1a] A flowchart tells you, [r1c] and so does BPMN. [r1b] A data flow diagram doesn't. [r2] What data does each process use, and where is it kept? [r2b] That's the data flow diagram. [r2a] Our flowchart showed some of the files, [r2c] and BPMN didn't show any. [r3] And who does each step? [r3c] That's what the lanes are for. [r3a] A flowchart can do it too, if you give each department a column. [r3b] And a data flow diagram can't. [pause 0.8] [marks] And [any] any drawing can show you a problem. [k1] An arrow that goes back means [k1b] rework. [k2] When you open a box, [k2b] every flow still has to be there. [k3] If nothing goes in, or nothing comes out, [k3b] that's a mistake. [k4] One lane that does everything means [k4b] no segregation of duties. [k5] And check the diamond. X is [k5b] one, a plus is [k5c] all, and a circle is [k5d] some.

## Where to go next (outro)

[links] So it was the same invoice every time. What changed was the question. [next] In the next video, we'll put numbers on a process like this one, and find the one step that's holding up all the rest.
