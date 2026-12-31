---
number: 4.4
title: What the dictionary says // and what the rows say
subtitle: Six things wrong with one purchasing database
bear: textbook
question: MCQ-ISC-00211
links: Normalization and Database Review: the chapter, its practice questions, and a simulation
---

## Negative 300 boxes (hook)

```screen
# One line on this order can't be right
svg h=620
<rect x="0" y="0" width="1000" height="500" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" />
<rect data-at="l2+1" data-fx="sweep" data-hide="1" x="487.8" y="285.4" width="77.2" height="14.8" fill="var(--marker)" /><g style="font-family:'Source Serif 4',serif"><text x="46" y="72" font-weight="500">Purchase order 7005</text><text x="46" y="122" class="ax">Polar Inc.</text><path class="gr" d="M46 160H954" /><g data-at="l1" data-fx="fade"><text x="46" y="226">Boxes</text><text x="560" y="226" text-anchor="end">4,000</text><text x="740" y="226" text-anchor="end">$4</text><text x="954" y="226" text-anchor="end">$16,000</text></g><g data-at="l2" data-fx="fade" data-hide="1"><text x="46" y="298">Boxes</text><text x="560" y="298" text-anchor="end">-300</text><text x="740" y="298" text-anchor="end">4</text><text x="954" y="298" text-anchor="end">-1,200</text></g><path class="gr" d="M46 356H954" /><text x="46" y="426" font-weight="500">Total</text><text x="954" y="426" text-anchor="end" font-weight="500">$14,800</text></g>
<g data-at="lim" data-fx="fade"><text x="1090" y="72" font-weight="500">$15,000 or more</text><text x="1090" y="124" class="ax">The manager approves it</text></g><g data-at="thru" data-fx="fade"><text x="1090" y="236" font-weight="500">Less than that</text><text x="1090" y="288" class="ax">The buyer approves it</text></g>
```

Here's an order for cardboard boxes, from Polar Inc., and it comes to $14,800. [lim] At Polar, the purchasing manager has to approve anything that's $15,000 or more. [thru] Under that, the buyer can approve it alone. So this one went straight through. Now look at how it adds up. [l1] There's a line for 4,000 boxes, and that's $16,000. [l2] And then there's a line for negative 300. [pause 1.5] How do you order negative 300 boxes? You don't. But somebody typed it, and the database took it. [title] In this video, you'll find out where the rule against that was written down, and what else got past it.

## The dictionary (dict)

```screen
# There's a list of what every field should hold
svg h=640
<rect x="0" y="0" width="1240" height="540" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" />
<g style="font-family:'Source Serif 4',serif"><text x="48" y="68" font-weight="500">Polar's data dictionary</text><text x="48" y="138" class="ax">Field</text><text x="328" y="138" class="ax">Type</text><text x="648" y="138" class="ax">Rule</text><path class="gr" d="M48 160H1192" />
<g data-at="d1" data-fx="fade"><text x="48" y="214">Quantity</text><text x="328" y="214">Whole number</text><text x="648" y="214">More than zero</text></g>
<g data-at="d2" data-fx="fade"><text x="48" y="286">TaxID</text><text x="328" y="286">Text</text><text x="648" y="286">Required, one vendor for each</text></g>
<g data-at="d3" data-fx="fade"><text x="48" y="358">PONumber</text><text x="328" y="358">Whole number</text><text x="648" y="358">Primary key</text></g>
<g data-at="d3+0.5" data-fx="fade"><text x="48" y="430">VendorID</text><text x="328" y="430">Whole number</text><text x="648" y="430">Must be an approved vendor</text></g>
<g data-at="d3+1" data-fx="fade"><text x="48" y="502">BuyerID</text><text x="328" y="502">Whole number</text><text x="648" y="502">The buyer's employee number</text></g></g>
<g data-at="meta" data-fx="fade"><text x="1310" y="200" font-weight="500">Metadata</text><text x="1310" y="252" class="ax">Data about data</text></g>
--- @two
# A list that nobody updates stops being true
[left 56]
image two-kinds 1:1 w=430
[right]
list plain
- @act Active ;; Built into the database, so it keeps up
- @pas Passive ;; A document that somebody has to update
```

Polar has a data dictionary. It says what each field means, what kind of value goes in it, and what the rules are. [d1] A quantity is a whole number, and it's more than zero. [d2] Every vendor has a tax ID, and no two vendors have the same one. [d3] And so on, for every field there is. [meta] It's data about your data, and that's called metadata. [two] So can you trust it? That depends on where it comes from. [act] If it's built into the database, it changes when the database does. That's an active dictionary. [pas] If it's a document that somebody types, it's called passive, and it's only as good as the last person who updated it.

## Three things to compare (three)

```screen
# Compare the rules, the checks, and the rows
svg h=620
<g data-at="n1" data-fx="fade"><icon name="file-text" x="840" y="0" size="96" /><text x="840" y="156" text-anchor="middle" font-weight="500">Dictionary</text><text x="840" y="206" text-anchor="middle" class="ax">What it should be</text></g>
<g data-at="n2" data-fx="fade"><icon name="shield-check" x="260" y="380" size="96" /><text x="260" y="536" text-anchor="middle" font-weight="500">Schema</text><text x="260" y="586" text-anchor="middle" class="ax">What the database checks</text></g>
<g data-at="n3" data-fx="fade"><icon name="table-2" x="1420" y="380" size="96" /><text x="1420" y="536" text-anchor="middle" font-weight="500">Rows</text><text x="1420" y="586" text-anchor="middle" class="ax">What's in there</text></g>
<path data-at="e1" data-fx="draw" data-d="0.6" d="M660 210L380 372" fill="none" stroke="var(--road)" stroke-width="5" pathLength="1000" style="stroke-dasharray:1000 1000" /><path data-at="e2" data-fx="draw" data-d="0.6" d="M1020 210L1300 372" fill="none" stroke="var(--road)" stroke-width="5" pathLength="1000" style="stroke-dasharray:1000 1000" /><path data-at="e3" data-fx="draw" data-d="0.6" d="M400 430H1280" fill="none" stroke="var(--road)" stroke-width="5" pathLength="1000" style="stroke-dasharray:1000 1000" />
<g data-at="e1" data-fx="fade"><text x="470" y="262" text-anchor="end">Nobody checks it</text></g><g data-at="e2" data-fx="fade"><text x="1210" y="262">It's already gone wrong</text></g><g data-at="e3" data-fx="fade"><text x="840" y="482" text-anchor="middle">The rule was off</text></g>
```

So how do you use it? You've got three things to compare. [n1] The dictionary says what the data should be. [n2] The schema is the design of the database, so it shows you what the database really checks. [n3] And the rows are what's in there. [e1] If a rule's in the dictionary and it isn't in the schema, then nobody's checking it. [e2] If a row breaks a rule in the dictionary, it's already gone wrong. [e3] And if a row breaks a rule that is in the schema, then the rule wasn't on yet, or somebody had turned it off.

## What got past it (orders)

```screen
# Nobody told the database what a quantity is
svg h=640
<rect x="0" y="0" width="920" height="104" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" />
<rect data-at="q1" data-fx="sweep" data-hide="1" x="275" y="52.4" width="264.7" height="14.8" fill="var(--marker)" /><g style="font-family:'Source Serif 4',serif"><text x="40" y="65" class="ax">Quantity</text><g data-at="q1" data-fx="fade"><text x="280" y="65">More than zero</text></g></g>
<rect x="0" y="144" width="920" height="398" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" />
<rect data-at="q2" data-fx="sweep" data-hide="1" x="807.8" y="491.4" width="77.2" height="14.8" fill="var(--marker)" /><g style="font-family:'Source Serif 4',serif"><text x="40" y="212" class="ax">PONumber</text><text x="280" y="212" class="ax">Item</text><text x="880" y="212" text-anchor="end" class="ax">Quantity</text><path class="gr" d="M40 234H880" />
<text x="40" y="288">7001</text><text x="280" y="288">Paper</text><text x="880" y="288" text-anchor="end">200</text>
<text x="40" y="360">7004</text><text x="280" y="360">Consulting</text><text x="880" y="360" text-anchor="end">40</text>
<text x="40" y="432">7005</text><text x="280" y="432">Boxes</text><text x="880" y="432" text-anchor="end">4,000</text>
<text x="40" y="504">7005</text><text x="280" y="504">Boxes</text><text x="880" y="504" text-anchor="end">-300</text></g>
<g data-at="q3" data-fx="fade"><text x="1000" y="65" font-weight="500">The database doesn't check</text><text x="1000" y="117" class="ax">Nobody told it to</text></g>
<g data-at="q4" data-fx="fade"><text x="1000" y="250" font-weight="500">A $16,000 order went out</text><text x="1000" y="302" class="ax">The manager never saw it</text></g>
<g data-at="q5" data-fx="fade"><text x="1000" y="435" font-weight="500">Domain integrity</text><text x="1000" y="487" class="ax">The values a field can hold</text></g>
--- @s2
# Order 7003 went to two different vendors
svg h=640
<rect x="0" y="0" width="920" height="104" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" />
<rect data-at="t1" data-fx="sweep" data-hide="1" x="275" y="52.4" width="218.1" height="14.8" fill="var(--marker)" /><g style="font-family:'Source Serif 4',serif"><text x="40" y="65" class="ax">PONumber</text><g data-at="t1" data-fx="fade"><text x="280" y="65">Primary key</text></g></g>
<rect x="0" y="144" width="920" height="492" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" />
<rect data-at="t2" data-fx="sweep" data-hide="1" x="35" y="399.4" width="84.7" height="14.8" fill="var(--marker)" /><rect data-at="t2" data-fx="sweep" data-hide="1" x="35" y="461.4" width="84.7" height="14.8" fill="var(--marker)" /><g style="font-family:'Source Serif 4',serif"><text x="40" y="212" class="ax">PONumber</text><text x="280" y="212" class="ax">VendorID</text><text x="486" y="212" class="ax">BuyerID</text><text x="668" y="212" class="ax">BuyerName</text><path class="gr" d="M40 234H880" />
<text x="40" y="288">7001</text><text x="280" y="288">210</text><text x="486" y="288">31</text><text x="668" y="288">Dana Cole</text>
<text x="40" y="350">7002</text><text x="280" y="350">220</text><text x="486" y="350">32</text><text x="668" y="350">Sam Ortiz</text>
<text x="40" y="412">7003</text><text x="280" y="412">230</text><text x="486" y="412">31</text><text x="668" y="412">Dana Cole</text>
<text x="40" y="474">7003</text><text x="280" y="474">220</text><text x="486" y="474">32</text><text x="668" y="474">Sam Ortiz</text>
<text x="40" y="536">7004</text><text x="280" y="536">260</text><text x="486" y="536">31</text><text x="668" y="536">D. Cole</text>
<text x="40" y="598">7005</text><text x="280" y="598">240</text><text x="486" y="598">32</text><text x="668" y="598">Sam Ortiz</text></g>
<g data-at="t3" data-fx="fade"><text x="1000" y="65" font-weight="500">Two orders, one number</text><text x="1000" y="117" class="ax">A bill for 7003 could be</text><text x="1000" y="169" class="ax">matched to the wrong one</text></g>
<g data-at="t4" data-fx="fade"><text x="1000" y="300" font-weight="500">Entity integrity</text><text x="1000" y="352" class="ax">The key is never repeated</text></g>
--- @s3
# Order 7004 went to a vendor who isn't on the list
svg h=640
<rect x="0" y="0" width="920" height="104" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" />
<rect data-at="g1" data-fx="sweep" data-hide="1" x="275" y="52.4" width="490.7" height="14.8" fill="var(--marker)" /><g style="font-family:'Source Serif 4',serif"><text x="40" y="65" class="ax">VendorID</text><g data-at="g1" data-fx="fade"><text x="280" y="65">Must be an approved vendor</text></g></g>
<rect x="0" y="144" width="920" height="492" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" />
<rect data-at="g2" data-fx="sweep" data-hide="1" x="275" y="523.4" width="66" height="14.8" fill="var(--marker)" /><g style="font-family:'Source Serif 4',serif"><text x="40" y="212" class="ax">PONumber</text><text x="280" y="212" class="ax">VendorID</text><text x="486" y="212" class="ax">BuyerID</text><text x="668" y="212" class="ax">BuyerName</text><path class="gr" d="M40 234H880" />
<text x="40" y="288">7001</text><text x="280" y="288">210</text><text x="486" y="288">31</text><text x="668" y="288">Dana Cole</text>
<text x="40" y="350">7002</text><text x="280" y="350">220</text><text x="486" y="350">32</text><text x="668" y="350">Sam Ortiz</text>
<text x="40" y="412">7003</text><text x="280" y="412">230</text><text x="486" y="412">31</text><text x="668" y="412">Dana Cole</text>
<text x="40" y="474">7003</text><text x="280" y="474">220</text><text x="486" y="474">32</text><text x="668" y="474">Sam Ortiz</text>
<text x="40" y="536">7004</text><text x="280" y="536">260</text><text x="486" y="536">31</text><text x="668" y="536">D. Cole</text>
<text x="40" y="598">7005</text><text x="280" y="598">240</text><text x="486" y="598">32</text><text x="668" y="598">Sam Ortiz</text></g>
<g data-at="g3" data-fx="fade"><text x="1000" y="65" font-weight="500">The rule was turned off</text><text x="1000" y="117" class="ax">When the data was moved over</text></g>
<g data-at="g4" data-fx="fade"><text x="1000" y="250" font-weight="500">$12,000 of consulting</text><text x="1000" y="302" class="ax">Don't pay it until you know</text><text x="1000" y="354" class="ax">who vendor 260 is</text></g>
<g data-at="g5" data-fx="fade"><text x="1000" y="485" font-weight="500">Referential integrity</text><text x="1000" y="537" class="ax">The vendor has to exist</text></g>
```

Start with the boxes. [q1] The dictionary says more than zero. [q2] So negative 300 breaks the rule. [q3] But the schema doesn't have that rule, so the database never checked. Maybe it was a return, typed in the wrong place. Maybe somebody wanted to stay under $15,000. You don't know yet. [q4] But a $16,000 order went out, and the manager never saw it. [q5] A bad value in a field is a problem with domain integrity. [s2] Next, the order number. [t1] The dictionary says it's the primary key. [t2] But 7003 is here twice, for two vendors. [t3] So when a bill comes in for 7003, you could match it to the wrong order. [t4] That's entity integrity. [s3] Now the vendor. [g1] It has to be an approved one. [g2] But order 7004 went to vendor 260, and there's no vendor 260. [g3] This time, the schema did have the rule. Somebody turned it off to move the data over, and it never got turned back on. [g4] And the order's for $12,000 of consulting. A vendor that nobody approved is just what a made-up vendor looks like, so nobody should pay this until you know who it is. [g5] That's referential integrity.

## A total that doesn't agree (gap)

```screen
# One total, and two mistakes hiding in it
[left 68]
bridge h=520 $
- @b1 (start) All the order lines | 34,000
- @b2 No vendor to list | -12,000
- @b3 Listed twice | +400
- @b4 (total) Report by vendor | 22,400
[right]
image sql-table-join 1:1 w=370
```

Those last two do something else. [b1] Add up every line on every order, and you get $34,000. But if you ask for a report by vendor, it says $22,400. That's $11,600 less, and there's nothing on the list for $11,600. Where did it go? [b2] The report leaves out the $12,000, because it doesn't have a vendor to put it under. [b3] And it counts $400 of labels twice, because order 7003 has two vendors. [b4] So when a report doesn't agree with the lines, don't look for one mistake.

## Three more (more)

```screen
# One buyer has two names
svg h=640
<rect x="0" y="0" width="920" height="104" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" />
<rect data-at="u1" data-fx="sweep" data-hide="1" x="275" y="52.4" width="521.6" height="14.8" fill="var(--marker)" /><g style="font-family:'Source Serif 4',serif"><text x="40" y="65" class="ax">BuyerID</text><g data-at="u1" data-fx="fade"><text x="280" y="65">The buyer's employee number</text></g></g>
<rect x="0" y="144" width="920" height="492" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" />
<rect data-at="u2" data-fx="sweep" data-hide="1" x="663" y="275.4" width="179.6" height="14.8" fill="var(--marker)" /><rect data-at="u2" data-fx="sweep" data-hide="1" x="663" y="399.4" width="179.6" height="14.8" fill="var(--marker)" /><rect data-at="u2" data-fx="sweep" data-hide="1" x="663" y="523.4" width="129.1" height="14.8" fill="var(--marker)" /><g style="font-family:'Source Serif 4',serif"><text x="40" y="212" class="ax">PONumber</text><text x="280" y="212" class="ax">VendorID</text><text x="486" y="212" class="ax">BuyerID</text><text x="668" y="212" class="ax">BuyerName</text><path class="gr" d="M40 234H880" />
<text x="40" y="288">7001</text><text x="280" y="288">210</text><text x="486" y="288">31</text><text x="668" y="288">Dana Cole</text>
<text x="40" y="350">7002</text><text x="280" y="350">220</text><text x="486" y="350">32</text><text x="668" y="350">Sam Ortiz</text>
<text x="40" y="412">7003</text><text x="280" y="412">230</text><text x="486" y="412">31</text><text x="668" y="412">Dana Cole</text>
<text x="40" y="474">7003</text><text x="280" y="474">220</text><text x="486" y="474">32</text><text x="668" y="474">Sam Ortiz</text>
<text x="40" y="536">7004</text><text x="280" y="536">260</text><text x="486" y="536">31</text><text x="668" y="536">D. Cole</text>
<text x="40" y="598">7005</text><text x="280" y="598">240</text><text x="486" y="598">32</text><text x="668" y="598">Sam Ortiz</text></g>
<g data-at="u3" data-fx="fade"><text x="1000" y="65" font-weight="500">Search for Dana Cole</text><text x="1000" y="117" class="ax">And you'd miss order 7004</text></g>
<g data-at="u4" data-fx="fade"><text x="1000" y="250" font-weight="500">Third normal form</text><text x="1000" y="302" class="ax">The name goes with the buyer,</text><text x="1000" y="354" class="ax">not with the order</text></g>
--- @s5
# One company is in the list twice
svg h=650
<rect x="0" y="0" width="920" height="104" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" />
<rect data-at="v1" data-fx="sweep" data-hide="1" x="275" y="52.4" width="518.8" height="14.8" fill="var(--marker)" /><g style="font-family:'Source Serif 4',serif"><text x="40" y="65" class="ax">TaxID</text><g data-at="v1" data-fx="fade"><text x="280" y="65">Required, one vendor for each</text></g></g>
<rect x="0" y="160" width="700" height="316" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" /><rect data-at="v2" data-fx="sweep" data-hide="1" x="469.8" y="355.4" width="189.2" height="14.8" fill="var(--marker)" /><g style="font-family:'Source Serif 4',serif"><text x="46" y="228" class="ax">Vendor 230</text><text x="46" y="284" font-weight="500">Tundra Supply</text><path class="gr" d="M46 314H654" /><text x="46" y="368">TaxID</text><text x="654" y="368" text-anchor="end">36-5550001</text></g><g data-at="v3" data-fx="fade"><g style="font-family:'Source Serif 4',serif"><text x="46" y="436">Bank account</text><text x="654" y="436" text-anchor="end">3003-41</text></g></g>
<rect x="980" y="160" width="700" height="316" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" /><rect data-at="v2" data-fx="sweep" data-hide="1" x="1449.8" y="355.4" width="189.2" height="14.8" fill="var(--marker)" /><g style="font-family:'Source Serif 4',serif"><text x="1026" y="228" class="ax">Vendor 240</text><text x="1026" y="284" font-weight="500">Tundra Supply Inc.</text><path class="gr" d="M1026 314H1634" /><text x="1026" y="368">TaxID</text><text x="1634" y="368" text-anchor="end">36-5550001</text></g><g data-at="v3" data-fx="fade"><g style="font-family:'Source Serif 4',serif"><text x="1026" y="436">Bank account</text><text x="1634" y="436" text-anchor="end">5005-63</text></g></g>
<g data-at="v4" data-fx="fade"><text x="0" y="568" font-weight="500">The same bill could be paid twice</text><text x="0" y="620" class="ax">Once to each account</text></g><g data-at="v5" data-fx="fade"><text x="980" y="568" font-weight="500">Order 7005 went here</text><text x="980" y="620" class="ax">4,000 boxes, less 300</text></g>
--- @s6
# Two columns hold the same kind of thing
svg h=600
<rect x="0" y="0" width="920" height="486" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" />
<rect data-at="w1" data-fx="sweep" data-hide="1" x="265" y="353.4" width="133.2" height="14.8" fill="var(--marker)" /><rect data-at="w1" data-fx="sweep" data-hide="1" x="575" y="353.4" width="133.2" height="14.8" fill="var(--marker)" /><g style="font-family:'Source Serif 4',serif"><text x="40" y="68" font-weight="500">Vendors</text><text x="40" y="138" class="ax">VendorID</text><text x="270" y="138" class="ax">BankAccount1</text><text x="580" y="138" class="ax">BankAccount2</text><path class="gr" d="M40 160H880" />
<text x="40" y="214">210</text><text x="270" y="214">1001-22</text>
<text x="40" y="290">220</text><text x="270" y="290">2002-35</text>
<text x="40" y="366">230</text><text x="270" y="366">3003-41</text><text x="580" y="366">4004-58</text>
<text x="40" y="442">240</text><text x="270" y="442">5005-63</text></g>
<g data-at="w2" data-fx="fade"><text x="1000" y="68" font-weight="500">What about a third account?</text><text x="1000" y="120" class="ax">There's no place for it</text></g><g data-at="w3" data-fx="fade"><text x="1000" y="230" font-weight="500">Search one column</text><text x="1000" y="282" class="ax">And you'd miss 4004-58</text></g><g data-at="w4" data-fx="fade"><text x="1000" y="392" font-weight="500">First normal form</text><text x="1000" y="444" class="ax">Two of the same thing in a row</text></g>
```

There are three more. [u1] Each order has the buyer's number, and that's all it needs. But it has the name, too. [u2] So buyer 31 is Dana Cole on two orders, and D. Cole on the third. [u3] And which one's the third? It's the $12,000 one. So if you looked up everything that Dana Cole bought, you'd miss it. [u4] The name goes with the buyer, and not with the order. That's third normal form. [s5] Now the tax ID. [v1] There should be one vendor for each. [v2] But these two have the same one, [v3] and different bank accounts. [v4] So the same bill could get paid twice, once to each. [v5] And look who got the order for the boxes. [s6] And here's the last one. [w1] The vendor table has two columns for bank accounts. [w2] So what do you do with a third one? [w3] And if you're checking whether a vendor shares an account with an employee, it's easy to check the first column and forget the second. [w4] That breaks first normal form.

## Fix the rows, then add the rule (fix)

```screen
# Only one of the six needed the rows
svg h=560
<g data-at="five+0.00" data-fx="fade"><icon name="file-text" x="140" y="60" size="120" /><text x="140" y="254" text-anchor="middle">Quantity</text></g>
<g data-at="five+0.25" data-fx="fade"><icon name="file-text" x="420" y="60" size="120" /><text x="420" y="254" text-anchor="middle">PO number</text></g>
<g data-at="five+0.50" data-fx="fade"><icon name="file-text" x="700" y="60" size="120" /><text x="700" y="254" text-anchor="middle">Buyer's name</text></g>
<g data-at="five+0.75" data-fx="fade"><icon name="file-text" x="980" y="60" size="120" /><text x="980" y="254" text-anchor="middle">Tax ID</text></g>
<g data-at="five+1.00" data-fx="fade"><icon name="file-text" x="1260" y="60" size="120" /><text x="1260" y="254" text-anchor="middle">Bank accounts</text></g>
<g data-at="one" data-fx="fade"><icon name="table-2" x="1540" y="60" size="120" class="green" /><text x="1540" y="254" text-anchor="middle">Vendor 260</text></g>
<g data-at="five+1.5" data-fx="fade"><path d="M10 310H1390" stroke="var(--road)" stroke-width="4" /><text x="700" y="384" text-anchor="middle" font-weight="500">The dictionary and the schema show you these</text></g><g data-at="one+0.8" data-fx="fade"><text x="1540" y="384" text-anchor="middle" font-weight="500">Takes the rows</text><path d="M1430 310H1650" stroke="var(--green)" stroke-width="4" /></g>
--- @do
# Fix the rows first, or the rule won't go in
svg h=560
<rect x="0" y="0" width="660" height="334" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" />
<g style="font-family:'Source Serif 4',serif"><text x="40" y="68" font-weight="500">Vendors</text><text x="40" y="138" class="ax">VendorID</text><text x="620" y="138" text-anchor="end" class="ax">TaxID</text><path class="gr" d="M40 160H620" />
<text x="40" y="214">230</text><text x="620" y="214" text-anchor="end">36-5550001</text>
<text x="40" y="290">240</text><text x="620" y="290" text-anchor="end">36-5550001</text></g>
<g data-at="f1" data-fx="fade"><path d="M40 278H620" stroke="var(--quiet)" stroke-width="4" /></g>
<g data-at="f1" data-fx="fade"><text x="760" y="68" class="ax">1</text><text x="820" y="68" font-weight="500">Fix the rows</text><text x="820" y="120" class="ax">Find the real account, and merge them</text></g>
<g data-at="f2" data-fx="fade"><text x="760" y="230" class="ax">2</text><text x="820" y="230" font-weight="500">Add the rule</text><text x="820" y="282" class="ax">No two vendors share a tax ID</text></g>
<g data-at="f3" data-fx="fade"><text x="0" y="440" font-weight="500">Rule first?</text><text x="420" y="440">The database won't take it while two vendors share one</text></g>
<g data-at="f4" data-fx="fade"><text x="0" y="510" font-weight="500">Change the dictionary?</text><text x="420" y="510">That makes the mistake official</text></g>
```

That's six. And you know what's strange? [five] You could've found five of them without looking at a single row. You just read the dictionary and the schema, side by side. [one] The vendor who wasn't there is the only one that takes the rows, because on paper, that rule was fine. [do] So how do you fix one of these? [f1] First, you fix the rows. Find out which bank account is real, and make those two vendors one. [f2] Then you add the rule, so it can't happen again. [f3] It has to go in that order. If two vendors still share a tax ID, the database won't take a rule that says they can't. [f4] And you don't fix it by changing the dictionary. The rule wasn't what's wrong.

## What to write down (recap)

```screen
# Four things to say about each one
[left 66]
recap
- @p1 What's the rule? | One vendor for each tax ID
- @p2 What could go wrong? | The same bill gets paid twice
- @p3 Has it happened? | Two vendors share one already
- @p4 What's the fix? | Merge them, then add the rule
[right]
image data-center 1:1 w=360
```

So for each thing you find, say four things. [p1] What's the rule? [p2] What could go wrong if nobody follows it? [p3] Has it happened already? That's what the rows are for. [p4] And how do you fix it? The rows first, and then the rule.

## One from the book (question)

Now one from the chapter. This time it's Grizzly. Its dictionary has a rule about invoices, and 14 of them break it. You get four ways to fix that. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# Fix the old ones, and stop the new ones
[left 68]
table | <The 14 you have | <The next one
- @k1 Add the rule, and leave the rows | <Still no date | <Stopped
- @k2 Say that the date's optional | <Still no date | <Gets in
- @k3 Make the screen ask for it | <Still no date | <Gets in from a file
- (hl@k5) @k4 Find the dates, then add the rule | <Fixed | <Stopped
[right]
image tracker 1:1 w=340
--- @choices
# Only one of them does both
[left 64]
answers
- @x1 Declare InvoiceDate `NOT NULL` and leave the 14 existing rows as they are ;; The 14 still have no date
- @x2 Change the dictionary to say that InvoiceDate is optional ;; Now the dictionary's wrong, too
- @ok Supply the 14 dates from shipping records, then declare `NOT NULL`
- @x3 Have the billing screen require a date on each new invoice ;; A file doesn't use the screen
[right]
image cicd-release-gate 1:1 w=390
```

You need two things here. You need to fix the 14, and you need to stop the next one. [k1] If you add the rule and leave the rows, the 14 still don't have a date. And most databases won't even take the rule. [k2] If you say the date's optional, you've just changed the rule to match the mistake. An invoice with no date doesn't belong to any month. [k3] If the screen asks for it, that helps with whatever's typed on the screen. But a file from another system goes right around it. [k4] Or you find the 14 dates in the shipping records, and then you add the rule. [k5] That's the only one that does both. [choices] [ok] So supply the dates, and then declare it not null. [x1] [x2] [x3] The other three all leave you with 14 invoices that have no date.

## Where to go next (outro)

So the dictionary says what should be there, and the rows tell you what is. Look at both. [links] The full chapter is free on cpabear.com, along with practice questions and a simulation on all of this. [next] In the next video, we'll go back to Bear Co., and ask its database a question in the language that databases use. And you'll see why the first line you read is nearly the last one to run. [date] See you there.
