---
number: 6.1
title: One invoice, // drawn three ways
subtitle: A flowchart, a data flow diagram, and BPMN
bear: camera
question: MCQ-ISC-00295
---

## Three people, one invoice (hook)

```screen
# One drawing won't answer all three
[left 52]
image @img one-sheet 4:3 ;; Three coworkers lean over one big sheet of paper on a table, with a half-drawn chart on it, and each of them points at a different corner
[right]
list numbers
- @q1 What if it doesn't match?
- @q2 Where is the data kept?
- @q3 Who does each step?
```

A bill comes in at Polar Inc. Somebody types it in. The system checks it against the order and the goods that came, and if they match, it goes on the list to be paid. [img] Now three people want you to draw that. [q1] The first one asks what happens if it doesn't match. [q2] The second one asks where the data's kept, like the vendor's bank account. [q3] And the third one asks who does each step. You could make a perfect drawing, and still answer only one of them. [title] In this video, we'll draw the same invoice three ways, and see what each drawing tells you, and what it leaves out.

## The shape says who does it (shapes)

```screen
# In a flowchart, the shape says who does the work
svg h=290
<g data-at="d" data-fx="fade"><path d="M69 20H259V134C211.5 110 126 160 69 136Z" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><text x="164" y="220" text-anchor="middle" font-weight="500">Document</text><text x="164" y="270" text-anchor="middle" class="ax">An invoice, a report</text></g>
<g data-at="mi" data-fx="fade"><path d="M500 53L700 23V137H500Z" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><text x="600" y="220" text-anchor="middle" font-weight="500">Manual input</text><text x="600" y="270" text-anchor="middle" class="ax">Typed in</text></g>
<g data-at="mo" data-fx="fade"><path d="M942 23H1158L1122 137H978Z" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><text x="1050" y="220" text-anchor="middle" font-weight="500">Manual operation</text><text x="1050" y="270" text-anchor="middle" class="ax">Done by hand</text></g>
<g data-at="pr" data-fx="fade"><rect x="1400" y="23" width="200" height="114" rx="3" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><text x="1500" y="220" text-anchor="middle" font-weight="500">Process</text><text x="1500" y="270" text-anchor="middle" class="ax">Done by a computer</text></g>
text @doc2 A document flowchart follows the paper
```

Let's start with a flowchart. AUD showed you how to draw one, so I'll only add what's new. [d] A document often has a wavy bottom. And when there's work to do, the shape can tell you who's doing it. [mi] If the top slopes, like a keyboard, somebody's typing. That's manual input. [mo] If it's wider at the top, somebody's doing it by hand. That's a manual operation. [pr] And a plain rectangle is a step that a computer does. So before you've read a word, you can see where the people are. [doc2] And if a chart follows each piece of paper from one department to the next, it's called a document flowchart.

## The flowchart (flow)

```screen
# Drawing one: what happens next?
svg h=640
<g data-at="a" data-fx="fade"><path d="M15 222H165V312C127.5 288 60 338 15 314Z" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><text x="90" y="366" text-anchor="middle">Vendor</text><text x="90" y="410" text-anchor="middle">invoice</text></g>
<g data-at="b" data-fx="fade"><path d="M166 270L304 270M293 259L304 270L293 281" fill="none" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" /><path d="M310 255L470 225V315H310Z" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><text x="390" y="366" text-anchor="middle">Clerk keys it in</text></g>
<g data-at="c" data-fx="fade"><path d="M472 270L644 270M633 259L644 270L633 281" fill="none" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" /><rect x="650" y="225" width="160" height="90" rx="3" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><text x="704" y="202" text-anchor="end">ERP compares</text></g>
<g data-at="po" data-fx="fade"><path d="M670 28V96A60 14 0 0 0 790 96V28" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><ellipse cx="730" cy="28" rx="60" ry="14" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><path d="M730 114L730 219M719 208L730 219L741 208" fill="none" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" /><text x="816" y="76">Order and receipt</text></g>
<g data-at="m" data-fx="fade"><path d="M812 270L1000 270M989 259L1000 270L989 281" fill="none" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" /><path d="M1080 215L1155 270L1080 325L1005 270Z" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><text x="1080" y="188" text-anchor="middle">Match?</text></g>
<g data-at="y" data-fx="fade"><path d="M1157 270L1284 270M1273 259L1284 270L1273 281" fill="none" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" /><text x="1216" y="248" text-anchor="middle" class="ax">Yes</text><path d="M1290 236V304A60 14 0 0 0 1410 304V236" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><ellipse cx="1350" cy="236" rx="60" ry="14" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><text x="1350" y="366" text-anchor="middle">Open payables</text></g>
<g data-at="nx" data-fx="fade"><path d="M1412 270L1560 270M1549 259L1560 270L1549 281" fill="none" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" /><path d="M1566 228H1646V276.7L1606 312L1566 276.7Z" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><text x="1606" y="282" text-anchor="middle">A</text><text x="1606" y="366" text-anchor="middle">Payment</text></g>
<g data-at="n" data-fx="fade"><text x="1106" y="394" class="ax">No</text><text x="1080" y="616" text-anchor="middle">Exception report</text></g>
<g data-at="r" data-fx="fade"><text x="730" y="616" text-anchor="middle">Buyer resolves it</text></g>
<g data-at="n" data-fx="fade"><path d="M1080 327L1080 465M1069 454L1080 465L1091 454" fill="none" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" /><path d="M1005 472H1155V562C1117.5 538 1050 588 1005 564Z" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /></g>
<g data-at="r" data-fx="fade"><path d="M1003 520L822 520M833 509L822 520L833 531" fill="none" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" /><path d="M645 475H815L785 565H675Z" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /></g>
<g data-at="bk" data-fx="fade"><path d="M730 472L730 322M719 333L730 322L741 333" fill="none" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" /></g>
--- @again
# An arrow that goes back is rework
svg h=640
<g><path d="M15 222H165V312C127.5 288 60 338 15 314Z" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><text x="90" y="366" text-anchor="middle">Vendor</text><text x="90" y="410" text-anchor="middle">invoice</text></g>
<g><path d="M166 270L304 270M293 259L304 270L293 281" fill="none" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" /><path d="M310 255L470 225V315H310Z" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><text x="390" y="366" text-anchor="middle">Clerk keys it in</text></g>
<g><path d="M472 270L644 270M633 259L644 270L633 281" fill="none" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" /><rect x="650" y="225" width="160" height="90" rx="3" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><text x="704" y="202" text-anchor="end">ERP compares</text></g>
<g><path d="M670 28V96A60 14 0 0 0 790 96V28" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><ellipse cx="730" cy="28" rx="60" ry="14" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><path d="M730 114L730 219M719 208L730 219L741 208" fill="none" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" /><text x="816" y="76">Order and receipt</text></g>
<g><path d="M812 270L1000 270M989 259L1000 270L989 281" fill="none" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" /><path d="M1080 215L1155 270L1080 325L1005 270Z" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><text x="1080" y="188" text-anchor="middle">Match?</text></g>
<g><path d="M1157 270L1284 270M1273 259L1284 270L1273 281" fill="none" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" /><text x="1216" y="248" text-anchor="middle" class="ax">Yes</text><path d="M1290 236V304A60 14 0 0 0 1410 304V236" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><ellipse cx="1350" cy="236" rx="60" ry="14" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><text x="1350" y="366" text-anchor="middle">Open payables</text></g>
<g><path d="M1412 270L1560 270M1549 259L1560 270L1549 281" fill="none" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" /><path d="M1566 228H1646V276.7L1606 312L1566 276.7Z" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><text x="1606" y="282" text-anchor="middle">A</text><text x="1606" y="366" text-anchor="middle">Payment</text></g>
<g><text x="1106" y="394" class="ax">No</text><text x="1080" y="616" text-anchor="middle">Exception report</text></g>
<g><text x="730" y="616" text-anchor="middle">Buyer resolves it</text></g>
<g><path d="M1080 327L1080 465M1069 454L1080 465L1091 454" fill="none" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" /><path d="M1005 472H1155V562C1117.5 538 1050 588 1005 564Z" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /></g>
<g><path d="M1003 520L822 520M833 509L822 520L833 531" fill="none" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" /><path d="M645 475H815L785 565H675Z" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /></g>
<g><path d="M730 472L730 322M719 333L730 322L741 333" fill="none" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" /></g>
<g data-at="loop" data-fx="fade" data-hide="1"><g><path d="M1080 327L1080 465M1069 454L1080 465L1091 454" fill="none" stroke="var(--green)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" /><path d="M1005 472H1155V562C1117.5 538 1050 588 1005 564Z" fill="#ffffff" stroke="var(--green)" stroke-width="4" stroke-linejoin="round" /></g><g><path d="M1003 520L822 520M833 509L822 520L833 531" fill="none" stroke="var(--green)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" /><path d="M645 475H815L785 565H675Z" fill="#ffffff" stroke="var(--green)" stroke-width="4" stroke-linejoin="round" /></g><g><path d="M730 472L730 322M719 333L730 322L741 333" fill="none" stroke="var(--green)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" /></g></g>
<g data-at="pct" data-fx="fade"><text x="0" y="40" font-weight="500">Say 225 of 1,500 fail</text><text x="0" y="88" class="ax">15% go around again</text></g>
<g data-at="lo" data-fx="fade"><text x="0" y="520" font-weight="500">Left out</text><text x="0" y="568" class="ax">The vendor's bank account</text></g>
```

So here's how Polar's invoice is supposed to go. [a] It comes in as a document. [b] A clerk in accounts payable keys it in. [c] The system compares it [po] with the order and the receipt, which are already in the database. [m] Do they match? [y] If they do, it goes into open payables, [nx] and this shape, like home plate, says that the story continues on another page. [n] If they don't, it prints on an exception report. [r] The buyer sorts it out, [bk] and it goes back to be matched again.

[again] Now, any arrow that goes back to an earlier step is worth a second look. [loop] It means that somebody's doing the work twice. [pct] Say that 225 of Polar's 1,500 invoices go around this loop each month. Before you hire somebody to work through that pile, ask why they fail. Maybe the prices on the orders are out of date. So the first person has an answer. [lo] But look for the vendor's bank account. It isn't on here.

## The edge of the process (context)

```screen
# Drawing two: forget the steps, follow the data
svg h=320
<g data-at="v" data-fx="fade"><rect x="30" y="65" width="200" height="130" rx="3" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><text x="130" y="254" text-anchor="middle">Vendor</text><text x="130" y="304" text-anchor="middle" class="ax">Outside</text></g>
<g data-at="pu" data-fx="fade"><rect x="1450" y="65" width="200" height="130" rx="3" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><text x="1550" y="254" text-anchor="middle">Purchasing</text><text x="1550" y="304" text-anchor="middle" class="ax">Outside</text></g>
<g data-at="p0" data-fx="fade"><rect x="730" y="55" width="220" height="150" rx="34" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><text x="840" y="145" text-anchor="middle" font-weight="500">0</text><text x="840" y="254" text-anchor="middle">Approve invoices</text><text x="840" y="304" text-anchor="middle" class="ax">The process</text></g>
<g data-at="inv" data-fx="fade"><path d="M234 130L724 130M713 119L724 130L713 141" fill="none" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" /><text x="478" y="106" text-anchor="middle">Invoice</text></g>
<g data-at="por" data-fx="fade"><path d="M1446 96L956 96M967 85L956 96L967 107" fill="none" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" /><text x="1200" y="72" text-anchor="middle">Order and receipt</text></g>
<g data-at="ex" data-fx="fade"><path d="M954 164L1444 164M1433 153L1444 164L1433 175" fill="none" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" /><text x="1200" y="214" text-anchor="middle">Exception</text></g>
note @edge A context diagram ;; What comes in, and what goes out
```

For the second person, forget about the steps. A data flow diagram shows you one thing, and that's where the data goes. [v] Anybody outside the process gets a plain box, like the vendor, [pu] and the purchasing department. They're called external entities. [p0] The work itself is one rounded box. [inv] The invoice comes in. [por] The order and the receipt come in. [ex] And if something's wrong, an exception goes back out. [edge] This one's called a context diagram. The whole process is a single box, with the number zero, so all it shows you is the edge.

## Open the box (level)

```screen
# Level 0 opens the box
svg h=650
<g data-at="l0" data-fx="fade"><rect x="5" y="245" width="170" height="110" rx="3" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><text x="90" y="406" text-anchor="middle">Vendor</text><rect x="900" y="542" width="170" height="96" rx="3" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><text x="1093" y="604">Purchasing</text></g>
<g data-at="p1" data-fx="fade"><rect x="455" y="240" width="170" height="120" rx="30" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><text x="540" y="313" text-anchor="middle" font-weight="500">1</text><text x="540" y="412" text-anchor="middle">Record invoice</text></g>
<g data-at="p1" data-fx="fade"><path d="M177 300L450 300M439 289L450 300L439 311" fill="none" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" /><text x="314" y="276" text-anchor="middle">Invoice</text></g>
<g data-at="p2" data-fx="fade"><rect x="900" y="240" width="170" height="120" rx="30" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><text x="985" y="313" text-anchor="middle" font-weight="500">2</text><text x="985" y="216" text-anchor="middle">Match invoice</text></g>
<g data-at="p2" data-fx="fade"><path d="M627 300L895 300M884 289L895 300L884 311" fill="none" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" /><text x="761" y="276" text-anchor="middle">Invoice data</text></g>
<g data-at="p2" data-fx="fade"><path d="M951 538L951 366M940 377L951 366L962 377" fill="none" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" /><text x="925" y="480" text-anchor="end">Order and receipt</text><path d="M1019 364L1019 536M1008 525L1019 536L1030 525" fill="none" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" /><text x="1045" y="480">Exception</text></g>
<g data-at="d1" data-fx="fade"><path d="M375 22H705M375 98H705" fill="none" stroke="var(--text)" stroke-width="4" stroke-linecap="round" /><text x="540" y="73" text-anchor="middle">D1 Vendor master</text><path d="M540 100L540 235M529 224L540 235L551 224" fill="none" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" /><text x="566" y="184">Vendor data</text></g>
<g data-at="d2" data-fx="fade"><path d="M1350 262H1680M1350 338H1680" fill="none" stroke="var(--text)" stroke-width="4" stroke-linecap="round" /><text x="1515" y="313" text-anchor="middle">D2 Open payables</text><path d="M1072 300L1340 300M1329 289L1340 300L1329 311" fill="none" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" /><text x="1206" y="354" text-anchor="middle">Approved</text><text x="1206" y="396" text-anchor="middle">invoice</text></g>
<g data-at="bal" data-fx="fade" data-hide="1"><path d="M177 300L450 300M439 289L450 300L439 311" fill="none" stroke="var(--green)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" /><path d="M951 538L951 366M940 377L951 366L962 377" fill="none" stroke="var(--green)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" /><path d="M1019 364L1019 536M1008 525L1019 536L1030 525" fill="none" stroke="var(--green)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" /></g>
--- @vm0
# Whoever can change that file can change who gets paid
svg h=650
<g><rect x="5" y="245" width="170" height="110" rx="3" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><text x="90" y="406" text-anchor="middle">Vendor</text><rect x="900" y="542" width="170" height="96" rx="3" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><text x="1093" y="604">Purchasing</text></g>
<g><rect x="455" y="240" width="170" height="120" rx="30" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><text x="540" y="313" text-anchor="middle" font-weight="500">1</text><text x="540" y="412" text-anchor="middle">Record invoice</text></g>
<g><path d="M177 300L450 300M439 289L450 300L439 311" fill="none" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" /><text x="314" y="276" text-anchor="middle">Invoice</text></g>
<g><rect x="900" y="240" width="170" height="120" rx="30" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><text x="985" y="313" text-anchor="middle" font-weight="500">2</text><text x="985" y="216" text-anchor="middle">Match invoice</text></g>
<g><path d="M627 300L895 300M884 289L895 300L884 311" fill="none" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" /><text x="761" y="276" text-anchor="middle">Invoice data</text></g>
<g><path d="M951 538L951 366M940 377L951 366L962 377" fill="none" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" /><text x="925" y="480" text-anchor="end">Order and receipt</text><path d="M1019 364L1019 536M1008 525L1019 536L1030 525" fill="none" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" /><text x="1045" y="480">Exception</text></g>
<g><path d="M375 22H705M375 98H705" fill="none" stroke="var(--text)" stroke-width="4" stroke-linecap="round" /><text x="540" y="73" text-anchor="middle">D1 Vendor master</text><path d="M540 100L540 235M529 224L540 235L551 224" fill="none" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" /><text x="566" y="184">Vendor data</text></g>
<g><path d="M1350 262H1680M1350 338H1680" fill="none" stroke="var(--text)" stroke-width="4" stroke-linecap="round" /><text x="1515" y="313" text-anchor="middle">D2 Open payables</text><path d="M1072 300L1340 300M1329 289L1340 300L1329 311" fill="none" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" /><text x="1206" y="354" text-anchor="middle">Approved</text><text x="1206" y="396" text-anchor="middle">invoice</text></g>
<g data-at="lo" data-fx="fade"><text x="0" y="520" font-weight="500">Left out</text><text x="0" y="568" class="ax">What comes first,</text><text x="0" y="614" class="ax">and who approves</text></g>
<g data-at="vm" data-fx="fade" data-hide="1"><path d="M375 22H705M375 98H705" fill="none" stroke="var(--green)" stroke-width="4" stroke-linecap="round" /><path d="M540 100L540 235M529 224L540 235L551 224" fill="none" stroke="var(--green)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" /></g>
```

[l0] Now open the box. This one's called level 0. [p1] There's a numbered process for each big piece of work. One, record the invoice. [p2] Two, match it. [d1] And there's something new, the pairs of lines. Those are data stores, the places where data is kept. Recording an invoice reads the vendor master, [d2] and matching one writes to open payables. There's one rule to check. [bal] Whatever crossed the edge before still has to cross it here. The invoice comes in, the order and the receipt come in, and the exception goes out. That's called balancing.

[vm0] And now you can answer the second person. [vm] The vendor master is where Polar keeps its vendors, and their bank accounts. Process one reads it. So whoever can change that file can change where the money goes. The drawing won't tell you who that is, but now you know to go and find out. [lo] But there's no diamond on here. You can't tell what happens first, or whether anybody approves anything. A data flow diagram never shows that.

## What's wrong with these? (try)

```screen
# Each of these has a mistake
svg h=240
<g data-at="t1" data-fx="fade"><path d="M30 52L190 52M179 41L190 52L179 63" fill="none" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" /><path d="M30 108L190 108M179 97L190 108L179 119" fill="none" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" /><rect x="195" y="20" width="170" height="120" rx="30" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><text x="280" y="93" text-anchor="middle" font-weight="500">4</text><text x="280" y="192" text-anchor="middle">Prepare report</text></g>
<g data-at="t2" data-fx="fade"><rect x="695" y="20" width="170" height="120" rx="30" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><text x="780" y="93" text-anchor="middle" font-weight="500">5</text><text x="780" y="192" text-anchor="middle">List refunds</text><path d="M867 80L1030 80M1019 69L1030 80L1019 91" fill="none" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" /></g>
<g data-at="t3" data-fx="fade"><rect x="1185" y="25" width="150" height="110" rx="3" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><text x="1260" y="192" text-anchor="middle">Vendor</text><path d="M1337 80L1444 80M1433 69L1444 80L1433 91" fill="none" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" /><path d="M1450 42H1680M1450 118H1680" fill="none" stroke="var(--text)" stroke-width="4" stroke-linecap="round" /><text x="1565" y="93" text-anchor="middle">D2</text></g>
countdown What's wrong with each one?
--- @done
# Every flow starts or ends at a process
svg h=390
<g><path d="M30 52L190 52M179 41L190 52L179 63" fill="none" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" /><path d="M30 108L190 108M179 97L190 108L179 119" fill="none" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" /><rect x="195" y="20" width="170" height="120" rx="30" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><text x="280" y="93" text-anchor="middle" font-weight="500">4</text><text x="280" y="192" text-anchor="middle">Prepare report</text></g>
<g><rect x="695" y="20" width="170" height="120" rx="30" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><text x="780" y="93" text-anchor="middle" font-weight="500">5</text><text x="780" y="192" text-anchor="middle">List refunds</text><path d="M867 80L1030 80M1019 69L1030 80L1019 91" fill="none" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" /></g>
<g><rect x="1185" y="25" width="150" height="110" rx="3" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><text x="1260" y="192" text-anchor="middle">Vendor</text><path d="M1337 80L1444 80M1433 69L1444 80L1433 91" fill="none" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" /><path d="M1450 42H1680M1450 118H1680" fill="none" stroke="var(--text)" stroke-width="4" stroke-linecap="round" /><text x="1565" y="93" text-anchor="middle">D2</text></g>
<g data-at="a1!" data-fx="fade"><text x="280" y="320" text-anchor="middle" font-weight="500">A black hole</text><text x="280" y="370" text-anchor="middle" class="ax">In, and never out</text></g>
<g data-at="a2!" data-fx="fade"><text x="780" y="320" text-anchor="middle" font-weight="500">A miracle</text><text x="780" y="370" text-anchor="middle" class="ax">Out of nowhere</text></g>
<g data-at="a3!" data-fx="fade"><text x="1420" y="320" text-anchor="middle" font-weight="500">No process</text><text x="1420" y="370" text-anchor="middle" class="ax">Data can't move itself</text></g>
```

Every flow has to start or end at a process, and every process needs something in, and something out. So here are three little pieces of a data flow diagram, and each one has a mistake. [t1] In the first one, two flows go into process 4. [t2] In the second, one comes out of process 5. [t3] And in the third, the vendor's invoice goes to a data store. [stop] Stop the video here, and work it out. [pause 8] [done] [a1] Process 4 takes data in, and nothing comes out. That's called a black hole. Maybe somebody forgot to draw the report, or maybe nobody uses it. [a2] Process 5 is the opposite. Something comes out, and nothing went in. That's a miracle. [a3] And in the third one, there's no process at all. Data can't go from a vendor to a file by itself.

## The lanes (bpmn)

```screen
# Drawing three: everybody gets a lane
svg h=710
<g data-at="vp" data-fx="fade"><rect x="2" y="2" width="1676" height="74" rx="3" fill="none" stroke="var(--road)" stroke-width="3" /><text x="840" y="52" text-anchor="middle" font-weight="500">Vendor</text></g>
<g data-at="pool" data-fx="fade"><rect x="2" y="140" width="1676" height="504" rx="3" fill="none" stroke="var(--road)" stroke-width="3" /><path d="M66 140V644" stroke="var(--road)" stroke-width="3" /><text transform="translate(46 392.0) rotate(-90)" text-anchor="middle" font-weight="500">Polar Inc.</text></g>
<g data-at="lanes" data-fx="fade"><path d="M66 304H1678" stroke="var(--road)" stroke-width="3" /><path d="M66 488H1678" stroke="var(--road)" stroke-width="3" /><text x="100" y="251" font-weight="500">AP clerk</text><text x="100" y="425" font-weight="500">ERP system</text><text x="100" y="601" font-weight="500">Buyer</text></g>
<g data-at="s" data-fx="fade"><circle cx="390" cy="238" r="30" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /></g>
<g data-at="msg" data-fx="fade"><path d="M390 92L390 204" fill="none" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="14 12" /><path d="M379 193L390 204L401 193" fill="none" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" /><circle cx="390" cy="84" r="9" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><text x="416" y="119">Invoice</text></g>
<g data-at="e" data-fx="fade"><path d="M424 238L490 238M479 227L490 238L479 249" fill="none" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" /><rect x="495" y="198" width="150" height="80" rx="22" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><text x="570" y="180" text-anchor="middle">Enter it</text></g>
<g data-at="m" data-fx="fade"><path d="M647 238L700 238L700 412L750 412M739 401L750 412L739 423" fill="none" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" /><rect x="755" y="372" width="150" height="80" rx="22" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><text x="830" y="354" text-anchor="middle">Match it</text></g>
<g data-at="gw" data-fx="fade"><path d="M907 412L1030 412M1019 401L1030 412L1019 423" fill="none" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" /><path d="M1090 366L1146 412L1090 458L1034 412Z" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><path d="M1076 398L1104 426M1104 398L1076 426" stroke="var(--text)" stroke-width="7" stroke-linecap="round" /><text x="1090" y="352" text-anchor="middle">Match?</text></g>
<g data-at="post" data-fx="fade"><path d="M1148 412L1280 412M1269 401L1280 412L1269 423" fill="none" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" /><text x="1210" y="392" text-anchor="middle" class="ax">Yes</text><rect x="1285" y="372" width="150" height="80" rx="22" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><text x="1360" y="354" text-anchor="middle">Post it</text></g>
<g data-at="end1" data-fx="fade"><path d="M1437 412L1552 412M1541 401L1552 412L1541 423" fill="none" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" /><circle cx="1590" cy="412" r="28" fill="#ffffff" stroke="var(--text)" stroke-width="11" stroke-linejoin="round" /></g>
<g data-at="no" data-fx="fade"><path d="M1090 460L1090 544M1079 533L1090 544L1101 533" fill="none" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" /><text x="1114" y="534" class="ax">No</text><rect x="1015" y="548" width="150" height="80" rx="22" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><text x="1190" y="601">Resolve it</text></g>
<g data-at="back" data-fx="fade"><path d="M1013 588L830 588L830 457M819 468L830 457L841 468" fill="none" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" /></g>
--- @read
# Read the left side, and you know who does what
svg h=710
<g><rect x="2" y="2" width="1676" height="74" rx="3" fill="none" stroke="var(--road)" stroke-width="3" /><text x="840" y="52" text-anchor="middle" font-weight="500">Vendor</text></g>
<g><rect x="2" y="140" width="1676" height="504" rx="3" fill="none" stroke="var(--road)" stroke-width="3" /><path d="M66 140V644" stroke="var(--road)" stroke-width="3" /><text transform="translate(46 392.0) rotate(-90)" text-anchor="middle" font-weight="500">Polar Inc.</text></g>
<g data-at="who" data-fx="fade" data-hide="1"><path d="M118 238H224" stroke="var(--marker)" stroke-width="54" stroke-linecap="round" /><path d="M118 412H282" stroke="var(--marker)" stroke-width="54" stroke-linecap="round" /><path d="M118 588H182" stroke="var(--marker)" stroke-width="54" stroke-linecap="round" /></g>
<g><path d="M66 304H1678" stroke="var(--road)" stroke-width="3" /><path d="M66 488H1678" stroke="var(--road)" stroke-width="3" /><text x="100" y="251" font-weight="500">AP clerk</text><text x="100" y="425" font-weight="500">ERP system</text><text x="100" y="601" font-weight="500">Buyer</text></g>
<g><circle cx="390" cy="238" r="30" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /></g>
<g><path d="M390 92L390 204" fill="none" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="14 12" /><path d="M379 193L390 204L401 193" fill="none" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" /><circle cx="390" cy="84" r="9" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><text x="416" y="119">Invoice</text></g>
<g><path d="M424 238L490 238M479 227L490 238L479 249" fill="none" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" /><rect x="495" y="198" width="150" height="80" rx="22" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><text x="570" y="180" text-anchor="middle">Enter it</text></g>
<g><path d="M647 238L700 238L700 412L750 412M739 401L750 412L739 423" fill="none" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" /><rect x="755" y="372" width="150" height="80" rx="22" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><text x="830" y="354" text-anchor="middle">Match it</text></g>
<g><path d="M907 412L1030 412M1019 401L1030 412L1019 423" fill="none" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" /><path d="M1090 366L1146 412L1090 458L1034 412Z" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><path d="M1076 398L1104 426M1104 398L1076 426" stroke="var(--text)" stroke-width="7" stroke-linecap="round" /><text x="1090" y="352" text-anchor="middle">Match?</text></g>
<g><path d="M1148 412L1280 412M1269 401L1280 412L1269 423" fill="none" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" /><text x="1210" y="392" text-anchor="middle" class="ax">Yes</text><rect x="1285" y="372" width="150" height="80" rx="22" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><text x="1360" y="354" text-anchor="middle">Post it</text></g>
<g><path d="M1437 412L1552 412M1541 401L1552 412L1541 423" fill="none" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" /><circle cx="1590" cy="412" r="28" fill="#ffffff" stroke="var(--text)" stroke-width="11" stroke-linejoin="round" /></g>
<g><path d="M1090 460L1090 544M1079 533L1090 544L1101 533" fill="none" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" /><text x="1114" y="534" class="ax">No</text><rect x="1015" y="548" width="150" height="80" rx="22" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><text x="1190" y="601">Resolve it</text></g>
<g><path d="M1013 588L830 588L830 457M819 468L830 457L841 468" fill="none" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" /></g>
<g data-at="lo" data-fx="fade"><text x="0" y="704" font-weight="500">Left out</text><text x="162" y="704" class="ax">Where the data is kept</text></g>
```

The third drawing is BPMN, which is short for Business Process Model and Notation. [vp] Each company gets a big rectangle, called a pool. [pool] This one's Polar, [lanes] and inside it, everybody who does something gets a lane. [s] A thin circle is where it starts. [msg] A dashed arrow is a message flow, from one pool to another. Here, that's the invoice. [e] Inside the pool, solid arrows show the order. They're called sequence flows. The clerk enters the invoice. [m] The system matches it. [gw] A diamond is called a gateway. [post] If it matches, the system posts it, [end1] and a thick circle is the end. [no] If it doesn't, the buyer resolves it, [back] and it goes back.

[read] So where's the third person's answer? [who] It's down the left side. The clerk enters, the system matches, the buyer resolves. If you ever see a single lane that adds a vendor, records the invoice, and sends the money, that's a problem with the segregation of duties, and you can see it before you ask anybody. [lo] And what does this one leave out? The files. Nothing here says where the data's kept.

## The mark in the diamond (gate)

```screen
# The mark in the diamond changes the control
svg h=390
<g data-at="x" data-fx="fade"><path d="M126 150L164 150L164 238L200 238M189 227L200 238L189 249" fill="none" stroke="var(--road)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" /><rect x="202" y="200" width="124" height="76" rx="22" fill="#ffffff" stroke="var(--road)" stroke-width="4" stroke-linejoin="round" /><text x="344" y="251" class="ax">Controller</text><path d="M126 150L164 150L164 62L200 62M189 51L200 62L189 73" fill="none" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" /><rect x="202" y="24" width="124" height="76" rx="22" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><text x="344" y="75">Manager</text><path d="M64 94L126 150L64 206L2 150Z" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><path d="M49 135L79 165M79 135L49 165" stroke="var(--text)" stroke-width="8" stroke-linecap="round" /><text x="2" y="370" font-weight="500">One or the other</text></g>
<g data-at="plus" data-fx="fade"><path d="M711 150L749 150L749 62L785 62M774 51L785 62L774 73" fill="none" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" /><rect x="787" y="24" width="124" height="76" rx="22" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><text x="929" y="75">Manager</text><path d="M711 150L749 150L749 238L785 238M774 227L785 238L774 249" fill="none" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" /><rect x="787" y="200" width="124" height="76" rx="22" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><text x="929" y="251">Controller</text><path d="M649 94L711 150L649 206L587 150Z" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><path d="M628 150H670M649 129V171" stroke="var(--text)" stroke-width="8" stroke-linecap="round" /><text x="587" y="370" font-weight="500">Both, every time</text></g>
<g data-at="o" data-fx="fade"><path d="M1296 150L1334 150L1334 62L1370 62M1359 51L1370 62L1359 73" fill="none" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" /><rect x="1372" y="24" width="124" height="76" rx="22" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><text x="1514" y="75">Manager</text><path d="M1296 150L1334 150L1334 238L1370 238M1359 227L1370 238L1359 249" fill="none" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" /><rect x="1372" y="200" width="124" height="76" rx="22" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><text x="1514" y="251">Controller</text><path d="M1234 94L1296 150L1234 206L1172 150Z" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><circle cx="1234" cy="150" r="20" fill="none" stroke="var(--text)" stroke-width="7" /><text x="1172" y="370" font-weight="500">One or more</text></g>
```

The mark inside that diamond matters, too. Suppose that two approvals come after it, the manager's and the controller's. [x] An X means that it takes one path or the other, never both. [plus] A plus means both of them, every time, and the work waits until both are done. [o] And a circle means one or more, whichever ones apply. So if somebody tells you that every payment gets two approvals, look at the mark. If it's an X, it gets one.

## Match the drawing to the question (recap)

```screen
# What does each drawing tell you?
table  | Flowchart | Data flow | BPMN
- @r1 What happens next, and what if not? | @r1a Yes | @r1b No | @r1c Yes
- @r2 What data, and where is it kept? | @r2a Some | @r2b Yes | @r2c No
- @r3 Who does each step? | @r3a Some | @r3b No | @r3c Yes
```

So let's go back to our three people. [r1] What happens next, and what if it doesn't match? [r1a] A flowchart tells you, [r1c] and so does BPMN. [r1b] A data flow diagram doesn't. [r2] What data does each process use, and where is it kept? [r2b] That's the data flow diagram. [r2a] Our flowchart showed some of the files, [r2c] and BPMN didn't show any. [r3] And who does each step? [r3c] That's what the lanes are for. [r3a] A flowchart can do it too, if you give each department a column. [r3b] And a data flow diagram can't.

## One from the book (question)

Here's one from the chapter. It's Polar again, but this time it's payroll, and an IT auditor is about to plan some tests. Read the three things that this auditor needs the drawing to show. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# Processes, stores, and who's outside
[left 40]
list
- (v@k1) @k1 Each process
- (v@k2) @k2 The stores it reads and writes
- (v@k3) @k3 The entities outside
[right]
answers
- @x1 A context diagram of payroll ;; One box, and no stores
- @ok A level 0 data flow diagram of payroll
- @x2 A document flowchart of payroll ;; Follows the paper
- @x3 A BPMN diagram with a lane for each payroll role ;; Who, and in what order
```

The auditor wants to know who can read and change the data. So the drawing has to show [k1] each process, [k2] the data stores that it reads and writes, [k3] and who's outside. [ok] That's a data flow diagram, at level 0. [x1] A context diagram is the same kind of drawing, but payroll is one box, and there aren't any stores in it. [x2] A document flowchart follows the paper between departments. It doesn't match each process to its data. [x3] And BPMN shows who does what, and when. This auditor will want that later, to see where the controls are.

## Where to go next (outro)

So it was the same invoice every time. What changed was the question. [links] The full chapter is free on cpabear.com, along with practice questions on all three. [next] In the next video, we'll put numbers on a process like this one, and find the one step that's holding up all the rest. [date] See you there.
