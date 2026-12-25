---
number: 4.1
title: Whose inventory is it? // Shipping terms and consignment
subtitle: Do not ask where the goods are. Ask who owns them
bear: biplane
question: MCQ-FAR-00210
links: Inventory: the chapter, practice questions, and simulations
---

## One truck, two counts (hook)

```screen
# Whose canvas is on the truck?
svg h=204
<g data-at="truck" data-fx="fade"><g transform="translate(0 10) scale(5.8333)" style="fill:none;stroke:var(--text);stroke-width:1.6;stroke-linecap:round;stroke-linejoin:round"><path d="M18 21V10a1 1 0 0 0-1-1H7a1 1 0 0 0-1 1v11" /><path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V8a2 2 0 0 1 1.132-1.803l7.95-3.974a2 2 0 0 1 1.837 0l7.948 3.974A2 2 0 0 1 22 8z" /><path d="M6 13h12" /><path d="M6 17h12" /></g><g transform="translate(1540 10) scale(5.8333)" style="fill:none;stroke:var(--text);stroke-width:1.6;stroke-linecap:round;stroke-linejoin:round"><path d="M18 21V10a1 1 0 0 0-1-1H7a1 1 0 0 0-1 1v11" /><path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V8a2 2 0 0 1 1.132-1.803l7.95-3.974a2 2 0 0 1 1.837 0l7.948 3.974A2 2 0 0 1 22 8z" /><path d="M6 13h12" /><path d="M6 17h12" /></g><rect x="170" y="126" width="1340" height="16" rx="8" style="fill:var(--line)" /><text x="70" y="190" text-anchor="middle">Supplier</text><text x="1610" y="190" text-anchor="middle">Panda</text></g>
<g data-at="truck+0.4" data-fx="left"><g transform="translate(765.0 1.0) scale(6.2500)" style="fill:none;stroke:var(--text);stroke-width:1.6;stroke-linecap:round;stroke-linejoin:round"><path d="M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2" /><path d="M15 18H9" /><path d="M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.624l-3.48-4.35A1 1 0 0 0 17.52 8H14" /><circle cx="17" cy="18" r="2" /><circle cx="7" cy="18" r="2" /></g></g>
<g data-at="truck+0.4"><text x="840.0" y="190" text-anchor="middle">$30,000 of canvas</text></g>
list plain
- @sup The supplier's count: not there
- @pan Panda's count: not there either
- @ans The answer is in the **shipping terms**
```

It's midnight on December 31. [truck] A truck is on the highway with $30,000 of canvas, on its way from a supplier to Panda Industries. Tonight, both companies are counting their inventory. [sup] The supplier looks in its warehouse, and the canvas isn't there. [pan] Panda looks in its own, and it isn't there either. But somebody owns it, so it has to be in somebody's inventory. [ans] The answer is on the shipping papers, if you know how to read them. [title] In this video, you'll learn how, and then we'll track down everything else that a year-end count gets wrong.

## A count only sees the building (count)

```screen
# A count only sees what is in the building
[left 48]
doc Panda's count ;; December 31
- @c1 Canvas and poles | $110,000
- @c2 Finished tents | 165,000
- @c2+0.8 Sleeping bags | 25,000
- @c3 (total) In the warehouse | $300,000
[right]
note @rule Goods belong to whoever holds title ;; Wherever they happen to be
list
- @in Here, but not Panda's ;; Take it out
- @out Panda's, but not here ;; Add it
```

Panda makes tents. [c1] Its crew counts the canvas and the poles, [c2] the finished tents, and some sleeping bags, [c3] and comes up with $300,000, at cost. And they counted perfectly. But a count only tells you what's in the building, and that isn't the question. [rule] Goods go in the inventory of whoever holds title to them, wherever they happen to be. Title just means legal ownership. So there are two ways that a perfect count can be wrong. [in] There can be goods in the building that don't belong to Panda. Those come out. [out] And there can be goods that belong to Panda, but aren't in the building. Those go in. Let's start with that truck.

## The word after FOB (buy)

```screen
# FOB names the place where title passes
svg h=562
<g data-at="r1"><text x="0" y="32" text-anchor="start" font-weight="500">FOB shipping point</text></g>
<g data-at="r1" data-fx="fade"><g transform="translate(0 64) scale(5.8333)" style="fill:none;stroke:var(--text);stroke-width:1.6;stroke-linecap:round;stroke-linejoin:round"><path d="M18 21V10a1 1 0 0 0-1-1H7a1 1 0 0 0-1 1v11" /><path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V8a2 2 0 0 1 1.132-1.803l7.95-3.974a2 2 0 0 1 1.837 0l7.948 3.974A2 2 0 0 1 22 8z" /><path d="M6 13h12" /><path d="M6 17h12" /></g><g transform="translate(1540 64) scale(5.8333)" style="fill:none;stroke:var(--text);stroke-width:1.6;stroke-linecap:round;stroke-linejoin:round"><path d="M18 21V10a1 1 0 0 0-1-1H7a1 1 0 0 0-1 1v11" /><path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V8a2 2 0 0 1 1.132-1.803l7.95-3.974a2 2 0 0 1 1.837 0l7.948 3.974A2 2 0 0 1 22 8z" /><path d="M6 13h12" /><path d="M6 17h12" /></g><rect x="170" y="180" width="1340" height="16" rx="8" style="fill:var(--line)" /><text x="70" y="244" text-anchor="middle">Supplier</text><text x="1610" y="244" text-anchor="middle">Panda</text></g>
<g data-at="g1" data-fx="fade" data-hide=""><rect x="170" y="180" width="1340" height="16" rx="8" style="fill:var(--green)" /></g>
<g data-at="r1+0.4" data-fx="left"><g transform="translate(765.0 55.0) scale(6.2500)" style="fill:none;stroke:var(--text);stroke-width:1.6;stroke-linecap:round;stroke-linejoin:round"><path d="M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2" /><path d="M15 18H9" /><path d="M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.624l-3.48-4.35A1 1 0 0 0 17.52 8H14" /><circle cx="17" cy="18" r="2" /><circle cx="7" cy="18" r="2" /></g></g>
<g data-at="r1+0.4"><text x="840.0" y="244" text-anchor="middle">$30,000 of canvas</text></g>
<g data-at="m1" data-hide=""><circle cx="178" cy="188" r="17" style="fill:var(--text)" /><text x="230" y="144" text-anchor="start" font-weight="500">Title passes here</text></g>
<g data-at="d1" data-hide=""><text x="184" y="244" text-anchor="start">December 29</text></g>
<g data-at="y1" data-hide=""><text x="1680" y="32" text-anchor="end" font-weight="500">Panda's: add $30,000</text></g>
<g data-at="r2"><text x="0" y="336" text-anchor="start" font-weight="500">FOB destination</text></g>
<g data-at="r2" data-fx="fade"><g transform="translate(0 368) scale(5.8333)" style="fill:none;stroke:var(--text);stroke-width:1.6;stroke-linecap:round;stroke-linejoin:round"><path d="M18 21V10a1 1 0 0 0-1-1H7a1 1 0 0 0-1 1v11" /><path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V8a2 2 0 0 1 1.132-1.803l7.95-3.974a2 2 0 0 1 1.837 0l7.948 3.974A2 2 0 0 1 22 8z" /><path d="M6 13h12" /><path d="M6 17h12" /></g><g transform="translate(1540 368) scale(5.8333)" style="fill:none;stroke:var(--text);stroke-width:1.6;stroke-linecap:round;stroke-linejoin:round"><path d="M18 21V10a1 1 0 0 0-1-1H7a1 1 0 0 0-1 1v11" /><path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V8a2 2 0 0 1 1.132-1.803l7.95-3.974a2 2 0 0 1 1.837 0l7.948 3.974A2 2 0 0 1 22 8z" /><path d="M6 13h12" /><path d="M6 17h12" /></g><rect x="170" y="484" width="1340" height="16" rx="8" style="fill:var(--line)" /><text x="70" y="548" text-anchor="middle">Supplier</text><text x="1610" y="548" text-anchor="middle">Panda</text></g>
<g data-at="r2+0.4" data-fx="left"><g transform="translate(765.0 359.0) scale(6.2500)" style="fill:none;stroke:var(--text);stroke-width:1.6;stroke-linecap:round;stroke-linejoin:round"><path d="M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2" /><path d="M15 18H9" /><path d="M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.624l-3.48-4.35A1 1 0 0 0 17.52 8H14" /><circle cx="17" cy="18" r="2" /><circle cx="7" cy="18" r="2" /></g></g>
<g data-at="r2+0.4"><text x="840.0" y="548" text-anchor="middle">$20,000 of poles</text></g>
<g data-at="m2" data-hide=""><circle cx="1502" cy="492" r="17" style="fill:var(--text)" /><text x="1450" y="448" text-anchor="end" font-weight="500">Title passes here</text></g>
<g data-at="d2" data-hide=""><text x="1496" y="548" text-anchor="end">January 3</text></g>
<g data-at="y2" data-hide=""><text x="1680" y="336" text-anchor="end" font-weight="500">The supplier's: leave it out</text></g>
```

FOB stands for free on board, and the words after it name the place where title passes. [r1] Say the papers read FOB shipping point. The shipping point is where the trip starts. [m1] So title passes right there, at the supplier's dock, when the goods are handed to the trucking company. [g1] From then on, they're Panda's, for the whole trip. [d1] That truck left on December 29. So at midnight on the 31st, the canvas belongs to Panda, even though nobody at Panda has seen it yet. [y1] Add the $30,000. [r2] Now here's a second truck, with $20,000 of tent poles. These papers read FOB destination. The destination is where the trip ends. [m2] So title doesn't pass until the poles get to Panda's dock, [d2] and that won't be until January 3. [y2] On December 31, they still belong to the supplier. Leave them out.

## The same rule, from the other side (sell)

```screen
# Turn the truck around, and the rule stays
table On the road at midnight | Whose is it? | The count
- @b1 Bought, FOB shipping point | Panda's | Add $30,000
- @b2 Bought, FOB destination | The supplier's | No change
- @s1 Sold, FOB shipping point | @s1a The customer's | No change
- @s2 Sold, FOB destination | @s2a! **Panda's** | @s2b! **Add $14,000**
note @cost Add the cost, not the price ;; The customer will pay $22,000 for tents that cost ==@hc $14,000==.
--- @short
# On the road, only the shipping terms matter
svg h=214
<g data-at="short" data-fx="fade"><g transform="translate(0 20) scale(5.8333)" style="fill:none;stroke:var(--text);stroke-width:1.6;stroke-linecap:round;stroke-linejoin:round"><path d="M18 21V10a1 1 0 0 0-1-1H7a1 1 0 0 0-1 1v11" /><path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V8a2 2 0 0 1 1.132-1.803l7.95-3.974a2 2 0 0 1 1.837 0l7.948 3.974A2 2 0 0 1 22 8z" /><path d="M6 13h12" /><path d="M6 17h12" /></g><g transform="translate(1540 20) scale(5.8333)" style="fill:none;stroke:var(--text);stroke-width:1.6;stroke-linecap:round;stroke-linejoin:round"><path d="M18 21V10a1 1 0 0 0-1-1H7a1 1 0 0 0-1 1v11" /><path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V8a2 2 0 0 1 1.132-1.803l7.95-3.974a2 2 0 0 1 1.837 0l7.948 3.974A2 2 0 0 1 22 8z" /><path d="M6 13h12" /><path d="M6 17h12" /></g><rect x="170" y="136" width="1340" height="16" rx="8" style="fill:var(--line)" /><text x="70" y="200" text-anchor="middle">Seller</text><text x="1610" y="200" text-anchor="middle">Buyer</text></g>
<g data-at="short+0.4" data-fx="left"><g transform="translate(765.0 11.0) scale(6.2500)" style="fill:none;stroke:var(--text);stroke-width:1.6;stroke-linecap:round;stroke-linejoin:round"><path d="M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2" /><path d="M15 18H9" /><path d="M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.624l-3.48-4.35A1 1 0 0 0 17.52 8H14" /><circle cx="17" cy="18" r="2" /><circle cx="7" cy="18" r="2" /></g></g>
<g data-at="short+0.4"><text x="840.0" y="200" text-anchor="middle">December 31</text></g>
<g data-at="sp" data-hide=""><circle cx="178" cy="144" r="17" style="fill:var(--text)" /><text x="230" y="100" text-anchor="start" font-weight="500">FOB shipping point</text></g>
<g data-at="de" data-hide=""><circle cx="1502" cy="144" r="17" style="fill:var(--text)" /><text x="1450" y="100" text-anchor="end" font-weight="500">FOB destination</text></g>
table Terms | Whose is it on the road?
- @sp FOB shipping point | **The buyer's**
- @de FOB destination | **The seller's**
```

Panda has trucks on the road, too, taking tents to its customers. [b1] [b2] So the truck is going the other way, but the rule is the same. [s1] Panda sold some tents FOB shipping point, and they left on December 30. [s1a] Title passed at Panda's own dock. So those tents are the customer's now, and the count is right to leave them out. [s2] Another load left the same day, FOB destination. Whose are those? [pause 1.5] [s2a] They're still Panda's. The customer doesn't get title until they arrive. That means no sale yet, [s2b] and the tents go back into Panda's inventory. [cost] Be careful with the amount, though. The customer is going to pay $22,000, but the tents cost Panda $14,000. Inventory is at cost, [hc] so add $14,000. [short] Here's a shortcut for anything on the road at year-end. [sp] Shipping point means that it's the buyer's. [de] Destination means that it's the seller's. It doesn't matter which one you are.

## On somebody else's shelf (consign)

```screen
# On consignment, the goods move and title stays
svg h=330
<g data-at="ware" data-fx="fade"><path d="M0 36L480 4L960 36V270H0Z" style="fill:none;stroke:var(--text);stroke-width:4;stroke-linejoin:round" /><text x="480.0" y="320" text-anchor="middle" font-weight="500">Panda's warehouse</text></g>
<g data-at="shop" data-fx="fade"><path d="M1180 36L1430 4L1680 36V270H1180Z" style="fill:none;stroke:var(--text);stroke-width:4;stroke-linejoin:round" /><text x="1430.0" y="320" text-anchor="middle" font-weight="500">The outdoor shop</text></g>
<g data-at="ware"><rect x="40" y="90" width="560" height="140" rx="8" style="fill:var(--track)" /><rect x="40" y="90" width="560" height="140" rx="8" style="fill:var(--tint)" data-at="ours" data-fx="fade" data-hide="" /><text x="320.0" y="154.0" text-anchor="middle" font-weight="500">$275,000</text><text x="320.0" y="200.0" text-anchor="middle">Panda&#39;s own</text><rect x="620" y="90" width="300" height="140" rx="8" style="fill:var(--track)" /><rect x="620" y="90" width="300" height="140" rx="8" style="fill:white" data-at="theirs" data-fx="fade" data-hide="" /><rect x="621.5" y="91.5" width="297" height="137" rx="7" style="fill:none;stroke:var(--quiet)" stroke-width="3" stroke-dasharray="12 9" data-at="theirs" data-fx="fade" data-hide="" /><text x="770.0" y="154.0" text-anchor="middle" font-weight="500">$25,000</text><text x="770.0" y="200.0" text-anchor="middle">Kodiak&#39;s</text></g>
<g data-at="shop"><rect x="1250" y="90" width="360" height="140" rx="8" style="fill:var(--track)" /><rect x="1250" y="90" width="360" height="140" rx="8" style="fill:var(--tint)" data-at="ours" data-fx="fade" data-hide="" /><text x="1430.0" y="154.0" text-anchor="middle" font-weight="500">$18,000</text><text x="1430.0" y="200.0" text-anchor="middle">Panda&#39;s</text></g>
buckets
- @or Consignor ;; Sends the goods, keeps title
- @ee Consignee ;; Holds and sells them for the owner
```

Next, goods that are sitting on somebody else's shelf. [shop] In December, Panda sent some tents that cost $18,000 to an outdoor shop, on consignment. That means the shop isn't buying them. It's selling them for Panda. [or] Panda is the consignor. It sends the goods, and it keeps title until the shop sells them to somebody. [ee] The shop is the consignee, and it never puts them in its own inventory. So Panda didn't make a sale when it shipped them. [ours] At year-end, none of them have sold, so add the $18,000. Now turn that one around, too. [ware] Remember the $25,000 of sleeping bags in Panda's own warehouse? [theirs] They belong to Kodiak Partners. Panda is selling them for Kodiak, on consignment. The crew counted them, because they were in the building. But this time, Panda is the consignee, so they have to come out.

## When title is not enough (control)

```screen
# In two deals, ask who controls the goods
buckets
- @rep Repurchase agreement
  - @rep1 Panda sells tents, but must buy them back for the same price or more
  - @rep2 That is a loan: **still Panda's**
- @bill Bill-and-hold
  - @b0 The customer's, if **all four** are true:
  - @t1 1. A real reason to wait
  - @t2 2. Set aside as the customer's
  - @t3 3. Ready to go
  - @t4 4. Not available to anyone else
```

There are two deals where title alone won't give you the answer, and you have to ask who controls the goods. [rep] The first is a repurchase agreement. [rep1] Say that Panda sells tents to a finance company, and has to buy them back later, for the same price or more. [rep2] That isn't really a sale. It's a loan, so the tents stay in Panda's inventory. [bill] The second is bill-and-hold. A customer gets the bill, and asks Panda to hang on to the tents for a while. [b0] They can be the customer's while they're still in Panda's warehouse, but only if four things are true. [t1] There's a real reason for it, like the customer has no room yet. [t2] The tents are set aside as the customer's. [t3] They're ready to go. [t4] And Panda can't use them, or send them to anybody else. If any one of those fails, they stay in Panda's inventory. We'll come back to both of these when we get to revenue.

## From the count to the balance sheet (total)

```screen
# The balance sheet should say $337,000
bridge h=440 max=350000 $
- @b0 (start) The count | 300,000
- @b1 Kodiak's // sleeping bags | -25,000
- @b2 Canvas // on the road | +30,000
- @b3 Tents // on the road | +14,000
- @b4 Tents // at the shop | +18,000
- @b5 (total) Panda's // inventory | 337,000
text @ap If the bill is not on the books yet, **accounts payable** goes up by $30,000
```

Now put it all together. [b0] The count was $300,000. [b1] Take out the $25,000 of sleeping bags that belong to Kodiak. [b2] Add the canvas that's on its way in, $30,000. [b3] Add the tents that are on their way out, FOB destination, $14,000. [b4] And add the tents at the shop, $18,000. [b5] That comes to $337,000. Notice the two loads that didn't change anything: the poles coming in FOB destination, and the tents going out FOB shipping point. The exam puts those in to tempt you. [ap] And don't forget the other side. If the canvas is Panda's, then Panda owes the supplier for it. So if that bill isn't on the books yet, accounts payable goes up by $30,000, too.

## The whole thing on one screen (recap)

```screen
# Whose is it on December 31?
recap
- @r1 On the road, FOB shipping point | @r1b The buyer's
- @r2 On the road, FOB destination | @r2b The seller's
- @r3 Sent out on consignment | @r3b Yours until it is sold
- @r4 Held for someone on consignment | @r4b Never yours
- @r5 Sold, but you must buy it back | @r5b Still yours
```

Here it is on one screen. [r1] On the road, FOB shipping point, [r1b] it's the buyer's. [r2] FOB destination, [r2b] it's the seller's. [r3] If you sent goods out on consignment, [r3b] they're yours until they're sold. [r4] If you're holding goods for somebody else on consignment, [r4b] they're never yours, even if your crew counted them. [r5] And if you sold something, but you have to buy it back for the same price or more, [r5b] it's still yours.

## Your turn (question)

Now you try one from the book. There's nothing on the road this time. All four groups of goods are sitting in Panda's own warehouse, but only one of them belongs in Panda's inventory. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# Two questions for anything in the building
flow
- @f1 Does somebody else own it? | Yes > Leave it out
- @f2 Billed and held, // with all four conditions true? | Yes > Leave it out
- @f3 (end) It is Panda's inventory
--- @ans
# Panda's: the goods it can still ship elsewhere
answers
- @x1 Goods billed to a customer at its request, set aside... ;; All four conditions are true
- @x2 Goods another manufacturer consigned... ;; Panda is only the consignee
- @x3 Goods a customer sent back... ;; They still belong to the customer
- @ok Goods billed to a customer at its request but still... ;; The fourth condition fails
```

A count would pick up all four, because they're all in the building. So ask two questions. [f1] First, does somebody else own the goods? If so, they come out, wherever they are. [f2] Second, has Panda billed a customer, and held on to the goods? Then check the four conditions. If they're all true, the goods are the customer's. [f3] If not, they're still in Panda's inventory. [ans] Now take the choices in order. [x1] The first group is billed at the customer's request, set aside in its name, and ready to ship. That's a good bill-and-hold sale, so those goods belong to the customer. [x2] The second group is on consignment, and Panda is only the consignee. Those belong to the other manufacturer. [x3] The third group came back for repairs. The customer bought those goods, and it's getting them back in January, so they were never Panda's to count. [ok] That leaves the last one. These were billed at the customer's request, too, but Panda can still use them for somebody else's order. So the customer doesn't control them yet, and Panda does. One condition fails, and that's enough.

## Where to go next (outro)

So that's whose inventory it is. [links] The full chapter is free on cpabear.com, along with practice questions, and a simulation with a year-end count to fix, trucks on the road and all. [next] In the next video, we know what's ours, so we'll work out what it cost. [date] See you there.
