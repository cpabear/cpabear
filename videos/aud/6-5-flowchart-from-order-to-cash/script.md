---
number: 6.5
title: Draw the flowchart: // from order to cash
subtitle: Six pages, five shapes, and three holes
bear: painting
question: MCQ-AUD-00372
---

## Six pages (hook)

```screen
# There are three holes in these six pages
[left 45]
svg h=620
<rect x="120" y="0" width="500" height="580" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" />
<g style="font-family:'Source Serif 4',serif"><text x="164" y="76" font-weight="500">How we sell a bike</text><text x="164" y="124" class="ax">Page 1 of 6</text></g>
<path d="M164 180H572" stroke="var(--track)" stroke-width="14" /><path d="M164 220H560" stroke="var(--track)" stroke-width="14" /><path d="M164 260H576" stroke="var(--track)" stroke-width="14" /><path d="M164 300H430" stroke="var(--track)" stroke-width="14" /><path d="M164 360H566" stroke="var(--track)" stroke-width="14" /><path d="M164 400H574" stroke="var(--track)" stroke-width="14" /><path d="M164 440H552" stroke="var(--track)" stroke-width="14" /><path d="M164 480H566" stroke="var(--track)" stroke-width="14" /><path d="M164 520H380" stroke="var(--track)" stroke-width="14" />
[right]
list
- @a A shop sends an order
- @b Somebody types it in
- @c The bikes ship
- @d The shop gets a bill
- @e The money comes in
```

You ask a client how it sells a bike, and you get back six pages. [a] A shop sends an order. [b] Somebody types it in. [c] The bikes ship, [d] the shop gets a bill, [e] and the money comes in. It's clear, it's friendly, and everything in it is true. But there are three holes in this process. You could read these pages twice, and never see one. [title] In this video, we'll take the same six pages, and draw them, one shape at a time. By the time we're done, the holes will be hard to miss.

## Five shapes (shapes)

```screen
# You only need five shapes
svg h=430
<g data-at="s1" data-fx="fade"><rect x="45" y="31" width="210" height="118" rx="59" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><text x="150" y="236" text-anchor="middle" font-weight="500">Start or end</text></g>
<g data-at="s2" data-fx="fade"><rect x="390" y="31" width="210" height="118" rx="3" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><text x="495" y="236" text-anchor="middle" font-weight="500">Step</text><text x="495" y="286" class="ax" text-anchor="middle">Somebody does it</text></g>
<g data-at="s3" data-fx="fade"><path d="M840 19.2L957.6 90L840 160.8L722.4 90Z" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><text x="840" y="236" text-anchor="middle" font-weight="500">Decision</text><text x="840" y="286" class="ax" text-anchor="middle">Two ways out</text></g>
<g data-at="s4" data-fx="fade"><path d="M1106 31H1298L1264 149H1072Z" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><text x="1185" y="236" text-anchor="middle" font-weight="500">Document</text><text x="1185" y="286" class="ax" text-anchor="middle">In or out</text></g>
<g data-at="s5" data-fx="fade"><path d="M1452.3 36.92V143.08A77.7 13 0 0 0 1607.7 143.08V36.92" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><ellipse cx="1530" cy="36.92" rx="77.7" ry="13" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><text x="1530" y="236" text-anchor="middle" font-weight="500">File</text><text x="1530" y="286" class="ax" text-anchor="middle">Data is kept</text></g>
<g data-at="old" data-fx="fade"><path d="M1130 339H1240V397C1212.5 373 1163 431 1130 405Z" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><text x="1262" y="384" class="ax">The older way</text></g>
```

You only need five shapes. [s1] A rounded box is where the process starts, or where it ends. [s2] A plain rectangle is a step, something that a person or a system does. [s3] A diamond is a decision, so there should always be at least two ways out of it. [s4] A slanted box is a document, or anything else that goes in or comes out. [s5] And a cylinder is a file, a place where data is kept. [old] In older audit files, you'll see a document with a wavy bottom. It means the same thing.

## The order comes in (draw1)

```screen
# First, the order
svg h=660
<g data-at="a" data-fx="fade"><rect x="55" y="148" width="150" height="84" rx="42" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><text x="130" y="110" text-anchor="middle">Start</text></g>
<g data-at="b" data-fx="fade"><path d="M451 148H583L549 232H417Z" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><path d="M205 190L412 190M401 179L412 190L401 201" fill="none" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" /><text x="500" y="110" text-anchor="middle">Order</text></g>
<g data-at="c" data-fx="fade"><rect x="795" y="148" width="150" height="84" rx="3" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><path d="M588 190L790 190M779 179L790 190L779 201" fill="none" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" /><text x="870" y="110" text-anchor="middle">Type it in</text></g>
<g data-at="k" data-fx="fade"><path d="M814.5 320.96V389.04A55.5 13 0 0 0 925.5 389.04V320.96" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><ellipse cx="870" cy="320.96" rx="55.5" ry="13" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><path d="M870 234L870 300M859 289L870 300L881 289" fill="none" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" /><text x="790" y="367" text-anchor="end">Order file</text></g>
<g data-at="d" data-fx="fade"><path d="M1200 139.6L1284 190L1200 240.4L1116 190Z" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><path d="M946 190L1112 190M1101 179L1112 190L1101 201" fill="none" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" /><text x="1200" y="110" text-anchor="middle">Within the limit?</text></g>
<g data-at="e" data-fx="fade"><rect x="1455" y="148" width="150" height="84" rx="3" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><path d="M1286 190L1450 190M1439 179L1450 190L1439 201" fill="none" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" /><text x="1368" y="168" class="ax" text-anchor="middle">Yes</text><text x="1530" y="110" text-anchor="middle">Ship it</text></g>
```

Our client is Black Bear Bikes, and it sells to bike shops. Let's go down its first two pages, and draw. [a] It starts when a shop wants some bikes. [b] The shop sends an order. What shape is that? It's a document, so it's slanted. [c] Ana, in sales, types it in. That's a step. [k] Now the order is in the system, and that's a file, so it's a cylinder. [d] Next, the system asks if the shop is within its credit limit. That's a question, so it's a diamond. [e] And if it is, the warehouse ships the bikes.

## And the money comes in (draw2)

```screen
# Then, the bill and the cash
svg h=660
<g><rect x="55" y="148" width="150" height="84" rx="42" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><text x="130" y="110" text-anchor="middle">Start</text></g>
<g><path d="M451 148H583L549 232H417Z" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><path d="M205 190L412 190M401 179L412 190L401 201" fill="none" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" /><text x="500" y="110" text-anchor="middle">Order</text></g>
<g><rect x="795" y="148" width="150" height="84" rx="3" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><path d="M588 190L790 190M779 179L790 190L779 201" fill="none" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" /><text x="870" y="110" text-anchor="middle">Type it in</text></g>
<g><path d="M814.5 320.96V389.04A55.5 13 0 0 0 925.5 389.04V320.96" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><ellipse cx="870" cy="320.96" rx="55.5" ry="13" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><path d="M870 234L870 300M859 289L870 300L881 289" fill="none" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" /><text x="790" y="367" text-anchor="end">Order file</text></g>
<g><path d="M1200 139.6L1284 190L1200 240.4L1116 190Z" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><path d="M946 190L1112 190M1101 179L1112 190L1101 201" fill="none" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" /><text x="1200" y="110" text-anchor="middle">Within the limit?</text></g>
<g><rect x="1455" y="148" width="150" height="84" rx="3" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><path d="M1286 190L1450 190M1439 179L1450 190L1439 201" fill="none" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" /><text x="1368" y="168" class="ax" text-anchor="middle">Yes</text><text x="1530" y="110" text-anchor="middle">Ship it</text></g>
<g data-at="f" data-fx="fade"><path d="M1481 478H1613L1579 562H1447Z" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><path d="M1530 234L1530 472M1519 461L1530 472L1541 461" fill="none" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" /><text x="1530" y="614" text-anchor="middle">Shipping</text><text x="1530" y="658" text-anchor="middle">document</text></g>
<g data-at="g" data-fx="fade"><rect x="795" y="478" width="150" height="84" rx="3" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><path d="M870 404L870 472M859 461L870 472L881 461" fill="none" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" /><text x="870" y="614" text-anchor="middle">Bill it</text></g>
<g data-at="h" data-fx="fade"><path d="M571 478H703L669 562H537Z" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><path d="M794 520L708 520M719 531L708 520L719 509" fill="none" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" /><text x="620" y="614" text-anchor="middle">Invoice</text></g>
<g data-at="i" data-fx="fade"><rect x="295" y="478" width="150" height="84" rx="3" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><path d="M532 520L450 520M461 531L450 520L461 509" fill="none" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" /><text x="370" y="614" text-anchor="middle">Get paid</text></g>
<g data-at="j" data-fx="fade"><path d="M74.5 485.96V554.04A55.5 13 0 0 0 185.5 554.04V485.96" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><ellipse cx="130" cy="485.96" rx="55.5" ry="13" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><path d="M294 520L192 520M203 531L192 520L203 509" fill="none" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" /><text x="130" y="614" text-anchor="middle">Ledger</text></g>
```

Now the other four pages. [f] The warehouse prints a shipping document, and that goes with the truck. [g] Meanwhile, Rosa, in billing, opens the order file, and bills the shop. [h] So out comes an invoice. [i] The shop pays it. [j] And all of that gets posted to the ledger. That's where we can stop, because that's what we're auditing. The auditor started from a number, sales, and asked how it got there. Now here's the whole thing on one screen. Before I go on, look at it for a few seconds. Does anything bother you? [pause 3]

## Hole one (no)

```screen
# A decision with only one way out
[left 52]
svg h=470
<path d="M170 59.2L287.6 130L170 200.8L52.4 130Z" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" />
<text x="170" y="30" text-anchor="middle">Within the limit?</text>
<path d="M290 130L540 130M529 119L540 130L529 141" fill="none" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" />
<text x="415" y="106" class="ax" text-anchor="middle">Yes</text>
<rect x="545" y="71" width="210" height="118" rx="3" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" />
<text x="650" y="40" text-anchor="middle">Ship it</text>
<g data-at="no" data-fx="fade" data-hide="1"><path d="M170 204L170 300" fill="none" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" /><text x="194" y="262" class="ax">No</text><text x="170" y="378" text-anchor="middle" font-weight="500" style="fill:var(--green);font-size:84px">?</text></g>
[right]
note @said What Ana said ;; @said2 "I ship it, and tell them later"
note @wrong What could go wrong? ;; A sale to a shop that can't pay
```

Hole number one is the diamond. The client's pages say, "The system checks that the shop is within its limit, and then we ship." That sounds complete, doesn't it? But a diamond needs two ways out, [no] and we've only drawn one. What happens when the answer is no? The pages don't say. [said] So you ask Ana. [said2] And Ana says, "Oh, then I ship it anyway, and tell them later." [wrong] Now you know something that isn't in the six pages. Black Bear can sell to a shop that's never going to pay, and that receivable isn't worth what the books say.

## Hole two (drawer)

```screen
# A document that goes nowhere
[left 66]
table One order, at $900 a bike | Bikes | Amount
- @o Ordered | 12 | $10,800
- @s Shipped | 10 | 9,000
- @b Billed | 12 | 10,800
- (total) @x Billed, and never shipped | 2 | ==@x+0.6 $1,800==
[right]
svg h=400
<path d="M171 17H343L309 123H137Z" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" />
<text x="240" y="184" text-anchor="middle">Shipping document</text>
<path d="M240 214L240 286" fill="none" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" />
<g data-at="box" data-fx="fade"><text x="240" y="350" text-anchor="middle" font-weight="500">A box by the door</text></g>
```

Hole number two is over on the right. Look at the shipping document. An arrow goes in, and nothing comes out. So where does it go? You ask, and it turns out that it goes [box] into a box by the warehouse door. Does that matter? Let's try one order. [o] A shop orders 12 bikes, at $900 each. [s] There are only 10 in the warehouse, so 10 go out, and the shipping document says so. [b] But Rosa never sees it. Rosa bills from the order, and the order says 12. [x] So Black Bear just recorded $1,800 of sales for two bikes that are still waiting to be built. The one piece of paper that knew better was in the box.

## Hole three (gus)

```screen
# One person with the bikes and the count
svg h=430
<rect x="105" y="21" width="210" height="118" rx="3" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><text x="210" y="200" text-anchor="middle">Type it in</text>
<g data-at="n1" data-fx="fade"><text x="210" y="306" text-anchor="middle" font-weight="500">Ana</text></g>
<rect x="525" y="21" width="210" height="118" rx="3" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><text x="630" y="200" text-anchor="middle">Bill it</text>
<g data-at="n2" data-fx="fade"><text x="630" y="306" text-anchor="middle" font-weight="500">Rosa</text></g>
<rect x="945" y="21" width="210" height="118" rx="3" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><text x="1050" y="200" text-anchor="middle">Ship it</text>
<path data-at="both" data-fx="fade" data-hide="1" d="M1016 293H1084" stroke="var(--marker)" stroke-width="54" stroke-linecap="round" />
<g data-at="n3" data-fx="fade"><text x="1050" y="306" text-anchor="middle" font-weight="500">Gus</text></g>
<path d="M1392.3 26.92V133.08A77.7 13 0 0 0 1547.7 133.08V26.92" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><ellipse cx="1470" cy="26.92" rx="77.7" ry="13" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><text x="1470" y="200" text-anchor="middle">Inventory file</text>
<path data-at="both" data-fx="fade" data-hide="1" d="M1436 293H1504" stroke="var(--marker)" stroke-width="54" stroke-linecap="round" />
<g data-at="n4" data-fx="fade"><text x="1470" y="306" text-anchor="middle" font-weight="500">Gus</text></g>
```

You can't see the third hole in the shapes. You have to write a name next to each one. [n1] Ana types in the orders. [n2] Rosa sends the bills. [n3] Gus runs the warehouse, and ships the bikes. And one file isn't on our chart yet, because the pages only mention it once. Who keeps the count of what's in the warehouse? [n4] Gus does. [both] So Gus has the bikes, and the records of the bikes. If one goes missing, Gus can lower the count by one, and everything agrees. We talked about this in the video on segregation of duties. On a flowchart, you find it by reading the names.

## The same chart, fixed (fixed)

```screen
# Close the holes
svg h=660
<g><rect x="55" y="148" width="150" height="84" rx="42" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><text x="130" y="110" text-anchor="middle">Start</text></g>
<g><path d="M451 148H583L549 232H417Z" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><path d="M205 190L412 190M401 179L412 190L401 201" fill="none" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" /><text x="500" y="110" text-anchor="middle">Order</text></g>
<g><rect x="795" y="148" width="150" height="84" rx="3" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><path d="M588 190L790 190M779 179L790 190L779 201" fill="none" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" /><text x="870" y="110" text-anchor="middle">Type it in</text></g>
<g><path d="M814.5 320.96V389.04A55.5 13 0 0 0 925.5 389.04V320.96" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><ellipse cx="870" cy="320.96" rx="55.5" ry="13" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><path d="M870 234L870 300M859 289L870 300L881 289" fill="none" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" /><text x="790" y="367" text-anchor="end">Order file</text></g>
<g><path d="M1200 139.6L1284 190L1200 240.4L1116 190Z" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><path d="M946 190L1112 190M1101 179L1112 190L1101 201" fill="none" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" /><text x="1200" y="110" text-anchor="middle">Within the limit?</text></g>
<g><rect x="1455" y="148" width="150" height="84" rx="3" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><path d="M1286 190L1450 190M1439 179L1450 190L1439 201" fill="none" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" /><text x="1368" y="168" class="ax" text-anchor="middle">Yes</text><text x="1530" y="110" text-anchor="middle">Ship it</text></g>
<g><path d="M1481 478H1613L1579 562H1447Z" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><path d="M1530 234L1530 472M1519 461L1530 472L1541 461" fill="none" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" /><text x="1530" y="614" text-anchor="middle">Shipping</text><text x="1530" y="658" text-anchor="middle">document</text></g>
<g><rect x="795" y="478" width="150" height="84" rx="3" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><path d="M870 404L870 472M859 461L870 472L881 461" fill="none" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" /><text x="870" y="614" text-anchor="middle">Bill it</text></g>
<g><path d="M571 478H703L669 562H537Z" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><path d="M794 520L708 520M719 531L708 520L719 509" fill="none" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" /><text x="620" y="614" text-anchor="middle">Invoice</text></g>
<g><rect x="295" y="478" width="150" height="84" rx="3" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><path d="M532 520L450 520M461 531L450 520L461 509" fill="none" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" /><text x="370" y="614" text-anchor="middle">Get paid</text></g>
<g><path d="M74.5 485.96V554.04A55.5 13 0 0 0 185.5 554.04V485.96" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><ellipse cx="130" cy="485.96" rx="55.5" ry="13" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><path d="M294 520L192 520M203 531L192 520L203 509" fill="none" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" /><text x="130" y="614" text-anchor="middle">Ledger</text></g>
<g data-at="x1" data-fx="fade" data-hide="1"><path d="M1200 246L1200 306M1189 295L1200 306L1211 295" fill="none" stroke="var(--green)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" /><text x="1222" y="288" class="ax">No</text><rect x="1125" y="312" width="150" height="84" rx="3" fill="var(--tint)" stroke="var(--green)" stroke-width="4" stroke-linejoin="round" /><text x="1200" y="442" text-anchor="middle">Someone else decides</text></g>
<g data-at="x2" data-fx="fade" data-hide="1"><path d="M1442 520L952 520M963 531L952 520L963 509" fill="none" stroke="var(--green)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" /><text x="1197" y="572" text-anchor="middle">Bill what shipped</text></g>
```

What would fix them? [x1] When the answer is no, the order stops, and somebody other than Ana decides. [x2] The shipping document goes to Rosa, and Rosa bills what really left the building. And for the third one, somebody who isn't in the warehouse keeps the count. Now, fixing it is the client's job, not ours. What the chart gives us is a list of questions to go and ask. And when we do, we don't just take people's word for it. That's the next video.

## Where to look (lanes)

```screen
# Look where the work changes hands
svg h=610
<text x="0" y="112" font-weight="500">Sales</text>
<text x="0" y="312" font-weight="500">Warehouse</text>
<path class="gr" d="M0 200H1680" />
<text x="0" y="512" font-weight="500">Billing</text>
<path class="gr" d="M0 400H1680" />
<path d="M321 58H453L419 142H287Z" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><text x="370" y="184" text-anchor="middle">Order</text>
<rect x="615" y="58" width="150" height="84" rx="3" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><text x="690" y="184" text-anchor="middle">Type it in</text><path d="M458 100L611 100M600 89L611 100L600 111" fill="none" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" />
<rect x="935" y="258" width="150" height="84" rx="3" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><text x="1010" y="384" text-anchor="middle">Ship it</text>
<rect x="1255" y="458" width="150" height="84" rx="3" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><text x="1330" y="584" text-anchor="middle">Bill it</text>
<path d="M769 100H1010V254M999 243L1010 254L1021 243" fill="none" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" /><path d="M1089 300H1330V454M1319 443L1330 454L1341 443" fill="none" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" />
<g data-at="h1" data-fx="fade" data-hide="1"><path d="M769 100H1010V254M999 243L1010 254L1021 243" fill="none" stroke="var(--green)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" /><text x="1040" y="170" class="ax">Hand-off</text></g>
<g data-at="h2" data-fx="fade" data-hide="1"><path d="M1089 300H1330V454M1319 443L1330 454L1341 443" fill="none" stroke="var(--green)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" /><text x="1360" y="370" class="ax">Hand-off</text></g>
```

One more way to draw it. If a process goes through a lot of departments, give each one its own lane. That's called a process diagram. And it's good at showing you something. A number can only go wrong when somebody creates it, changes it, moves it, or adds it up. The moves are the easy ones to miss, and here you can see them. [h1] Sales hands it to the warehouse. [h2] The warehouse hands it to billing. Every time the line drops into another lane, something could get lost, or copied twice, or changed on the way. So those are the places where you ask, what could go wrong?

## Draw this one (try)

```screen
# Your turn: draw what happens when a bike comes back
[left 56]
doc Page 6 ;; When a bike comes back
- @p1 The warehouse fills out a slip |
- @p2 The manager approves it |
- @p3 Rosa credits the shop |
- @p4 It's in the shop's record |
[right]
countdown Four shapes, and one question
--- @done
# Four shapes, and one question
svg h=430
<g data-at="r1" data-fx="fade"><path d="M161 48H293L259 132H127Z" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><text x="210" y="186" text-anchor="middle">Return slip</text></g>
<g data-at="r2" data-fx="fade"><path d="M630 39.6L714 90L630 140.4L546 90Z" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><text x="630" y="22" text-anchor="middle">Approved?</text><path d="M298 90L540 90M529 79L540 90L529 101" fill="none" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" /></g>
<g data-at="r3" data-fx="fade"><rect x="975" y="48" width="150" height="84" rx="3" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><text x="1050" y="186" text-anchor="middle">Credit the shop</text><path d="M716 90L969 90M958 79L969 90L958 101" fill="none" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" /><text x="840" y="66" class="ax" text-anchor="middle">Yes</text></g>
<g data-at="r4" data-fx="fade"><path d="M1414.5 55.96V124.04A55.5 13 0 0 0 1525.5 124.04V55.96" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><ellipse cx="1470" cy="55.96" rx="55.5" ry="13" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><text x="1470" y="186" text-anchor="middle">Shop's record</text><path d="M1138 90L1408 90M1397 79L1408 90L1397 101" fill="none" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" /></g>
<g data-at="r5" data-fx="fade" data-hide="1"><path d="M630 146L630 236" fill="none" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" /><text x="652" y="200" class="ax">No</text><text x="630" y="300" text-anchor="middle" font-weight="500" style="fill:var(--green);font-size:72px">?</text></g>
```

Now you draw one. This is page 6, about what happens when a bike comes back. [p1] The warehouse fills out a slip. [p2] The manager approves it. [p3] Rosa credits the shop, [p4] and that goes in the shop's record. Which four shapes do you need? And what would you ask? [stop] Stop the video here, and work it out. [pause 8] [done] [r1] The slip is a document, so it's slanted. [r2] The approval is a decision, so it's a diamond. [r3] The credit is a step, so it's a rectangle. [r4] And the shop's record is a file, so it's a cylinder. And the question? [r5] What happens if the manager says no?

## Before you answer (recap)

```screen
# Three things to look for on any flowchart
recap
- @r1 A diamond with one way out | Ask about the no
- @r2 A document that goes nowhere | Ask who uses it
- @r3 The same name on the goods and the records | Ask who checks
```

So on any flowchart, look for three things. [r1] A decision with only one way out. [r2] A document that nobody uses. [r3] And one person who has both the goods and the records.

## Your turn (question)

And here's one from the book, about Grizzly's payroll. It walks you through the process in a sentence, and asks you for just one of the shapes. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# Draw all of it, and the answer is there
[left 50]
svg h=600
<g data-at="k1" data-fx="fade"><path d="M51 18H183L149 102H17Z" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><text x="230" y="54">Time sheets</text><text x="230" y="100" class="ax">Go in</text></g>
<g data-at="k2" data-fx="fade"><rect x="25" y="178" width="150" height="84" rx="3" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><text x="230" y="214">Enter the hours</text><text x="230" y="260" class="ax">A step</text></g>
<g data-at="k3" data-fx="fade"><path d="M44.5 345.96V414.04A55.5 13 0 0 0 155.5 414.04V345.96" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><ellipse cx="100" cy="345.96" rx="55.5" ry="13" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><text x="230" y="374" font-weight="500">Employee master file</text><text x="230" y="420" class="ax">Data is kept</text></g>
<g data-at="k4" data-fx="fade"><path d="M100 489.6L184 540L100 590.4L16 540Z" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><text x="230" y="534">Release the run?</text><text x="230" y="580" class="ax">Yes or no</text></g>
[right]
answers
- @ok A cylinder
- @x3 A diamond ;; The manager's decision
- @x1 A parallelogram ;; The time sheets
- @x2 A rectangle ;; The clerk's step
```

Let's draw all of it. [k1] The time sheets go in, [x1] so they're a parallelogram. That's the book's name for the slanted box. [k2] The clerk enters the hours. That's a step, [x2] and it's a rectangle. [k3] Then the system looks up a pay rate. Where? In the employee master file. It was there yesterday, and it'll be there tomorrow. It's a place where data is kept, [ok] so it's a cylinder. [k4] And the manager decides whether to release the pay. [x3] That's your diamond. All four shapes are in the question. You just had to know which one they asked for.

## Where to go next (outro)

So the six pages were all true, and the holes were in what they left out. [links] The full chapter is free on cpabear.com, along with practice questions on all of this. [next] In the next video, we'll take a flowchart out into a real company, pick one sale, and walk it all the way through. [date] See you there.
