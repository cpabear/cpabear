---
number: 6.2
title: Sales inside the group: // the matching rule
subtitle: A $60,000 gain that waits for its turn
bear: hourglass
---

## A gain with no tax (hook)

```screen
# Koala sells some land
svg h=240
<g data-at="lot" data-fx="fade"><icon name="building-2" x="120" y="60" size="110" /><text x="120" y="236" text-anchor="middle" font-weight="500">Koala Inc.</text></g>
<g data-at="buy" data-fx="fade"><icon name="croissant" x="1560" y="60" size="110" /><text x="1560" y="236" text-anchor="middle" font-weight="500">The bakery</text></g>
<road y="115" from="240" to="1440" around="840" data-at="buy" />
<g data-at="lot" data-fx="fade"><icon name="land-plot" x="840" y="60" size="110" /></g>
<g data-at="price"><text x="840" y="236" text-anchor="middle" font-weight="500">Sold for $100,000</text></g>
eq $100,000 | @c - $40,000 | @g **= a $60,000 gain**
text @z! In Koala's income for 2026: ==@z+0.8 $0==
```

[lot] Koala Inc. has a piece of land [c] that it bought years ago for $40,000. In 2026, it sells the land [price] for $100,000. The buyer pays in cash, and the deed is signed. [g] So that's a $60,000 gain. How much of it goes in Koala's income for 2026? [pause 1] [z] None. And that's because of who bought it. [buy] It was the bakery. Koala owns all of the bakery, and the two of them file one consolidated return. So the gain is real, and it isn't lost, but it has to wait. [title] In this video, we'll find out what it's waiting for. Then we'll try the same rule on inventory and on an oven, and see what happens if somebody leaves the group early.

## One company, two rooms (one)

```screen
# Think of the group as one company
svg h=560
<building x="0" y="10" width="1060" height="440" />
<g data-at="in" data-fx="fade"><icon name="building-2" x="180" y="220" size="90" /><text x="180" y="372" text-anchor="middle" font-weight="500">Koala Inc.</text></g>
<g data-at="in" data-fx="fade"><icon name="croissant" x="880" y="220" size="90" /><text x="880" y="372" text-anchor="middle" font-weight="500">The bakery</text></g>
<road y="265" from="270" to="790" around="530" data-at="in" />
<g data-at="in" data-fx="fade"><icon name="land-plot" x="530" y="220" size="90" /></g>
<g data-at="no"><text x="530" y="530" text-anchor="middle" font-weight="500">Inside, nothing has been sold</text></g>
<road y="265" from="1100" to="1480" data-at="out" class="green" />
<g data-at="out" data-fx="fade"><icon name="user-round" x="1580" y="220" size="90" /><text x="1580" y="372" text-anchor="middle" font-weight="500">A stranger</text></g>
<g data-at="yes"><text x="1390" y="530" text-anchor="middle" font-weight="500">Outside, it counts</text></g>
```

Here's the idea behind all of it. On a consolidated return, you treat the members as if they were one company with a few departments. [in] So Koala and the bakery are like two rooms in the same building. If you carry something from one room to the other, have you sold it? [no] No. The company still has it. It doesn't matter what one room charged the other. [out] But when the land goes out the door, to somebody who isn't in the group, [yes] that's a sale. That's when the company really makes its money. FAR did something like this with consolidated statements. The tax rules get to the same total, but they do it in their own way.

## The land leaves (land)

```screen
# In 2028, the bakery sells it for $130,000
table tight Gain on the return | Koala Inc. | The bakery | The group
- @y6 2026 | $0 | $0 | $0
- @y7 2027 | 0 | 0 | 0
- @y8 2028 | @k8 $60,000 | @b8 $30,000 | @g8 $90,000
stack @chk max=130 The stranger pays $130,000
- @p1 gray 40 $40,000 ;; What Koala paid
- @p2 green 60 $60,000 ;; Koala's gain
- @p3 gray 30 $30,000 ;; The bakery's gain
```

So watch the land for three years. [y6] In 2026, Koala sells it to the bakery. Nothing goes on the return. [y7] In 2027, the bakery just holds it. Still nothing. [y8] Then in 2028, the bakery sells it to a stranger for $130,000. Now both gains show up, in the same year. The bakery paid $100,000 for it, [b8] so it has its own gain of $30,000. [k8] And Koala finally counts its $60,000. [g8] Together, that's $90,000. Is that the right number? [chk] Think of it as one company. [p1] It paid $40,000 for the land. It sold it for $130,000. So it should have $90,000 of gain, and it does. [p2] Some of it is Koala's, [p3] and the rest is the bakery's.

## Why it's called matching (match)

```screen
# Koala makes up the difference
table If the stranger pays | $130,000 | $90,000
- @one One company would report | @o1 $90,000 | @o2 $50,000
- @bak The bakery reports | @b1 $30,000 | @b2 ($10,000)
- @koa So Koala reports | @k1 $60,000 | @k2! ==@k2+0.8 $60,000==
note @bas The bakery's basis stays at $100,000 ;; Only the year of Koala's gain moves
```

That's what the word matching means. Each year, you ask two questions. [one] What would one company report? [bak] And what does the bakery report? [koa] Koala counts whatever makes up the difference. In 2028, one company would report [o1] $90,000. The bakery reports [b1] $30,000. So Koala has to count [k1] $60,000. Now try it with a bad price. Say that the stranger only pays $90,000. The bakery paid $100,000, [b2] so it has a $10,000 loss. One company would have [o2] a $50,000 gain. So how much does Koala count? [pause 1.5] [k2] Still $60,000. And notice what didn't change. [bas] The bakery's basis is the $100,000 that it paid. On consolidated financial statements, you'd put the land back to $40,000. For tax, you leave it alone, and you hold back Koala's gain.

## Goods on the shelf (goods)

```screen
# Three out of four pies are sold
svg h=340
<building x="0" y="10" width="640" height="250" /><text x="320" y="326" text-anchor="middle" font-weight="500">The shops</text>
<g data-at="pies" data-fx="fade"><icon name="package" x="320" y="142" size="100" /></g>
<road y="192" from="690" to="1000" data-at="sold" class="green" />
<g data-at="sold" data-fx="fade"><icon name="package" x="1110" y="142" size="100" /><icon name="package" x="1340" y="142" size="100" /><icon name="package" x="1570" y="142" size="100" /><text x="1340" y="326" text-anchor="middle" font-weight="500">Customers</text></g>
table tight The bakery's $20,000 profit | Amount
- @c1 75% was sold to customers | @c1b $15,000 this year
- @c2 25% is still in the shops | @c2b $5,000 waits
```

Now inventory. In the last video, the shops joined the group. That fall, the bakery sells them frozen pies for $50,000. The pies cost $30,000 to make, so the bakery's profit is $20,000. [pies] At the end of the year, a quarter of the pies are still in the shops' freezers. [sold] The other three quarters went to customers. So how much of that profit counts? [c1] Only the part that got outside. [c1b] That's $15,000 this year. [c2] The other $5,000 [c2b] waits until the rest of the pies are sold. The trap here is to hold back the whole $20,000. Or to go the other way, and hold back the part that was sold.

## An oven (oven)

```screen
# An oven that nobody will resell
[left 48]
image oven 1:1 w=430
[right]
table Koala sells it to the bakery | 
- @e1 Price | $78,000
- @e2 Koala's basis | (48,000)
- (total) @e3 Koala's gain | $30,000
--- @dep
# The gain comes back with the extra depreciation
stack max=78 The bakery pays Koala $78,000 for an oven
- @o1 gray 48 $48,000 ;; Koala's basis, 6 years left
- @o2 green 30 $30,000 ;; Koala's gain, over 10 years
table tight Each of the next 6 years | As two companies | As one
- @d1 The bakery's depreciation | @d1b ($11,000) | @d1c ($8,000)
- @d2 Koala's gain, as ordinary income | @d2b 3,000 | @d2c 0
- (total) @d3 The group's deduction | @d3b ($8,000) | @d3c ($8,000)
```

But what if the thing never leaves? [e1] Koala sells the bakery a big oven for $78,000. [e2] Its basis is $48,000, [e3] so the gain is $30,000. The bakery isn't going to sell the oven. It's going to use it up. So Koala's gain comes in a little at a time, as the bakery depreciates it. [dep] Here's how. [o1] Koala had 6 years left, at $8,000 a year, and the bakery just keeps that going. [o2] And it gets to depreciate the extra $30,000, too, as if that part were a new oven. Over 10 years, that's $3,000 a year. [d1] [d1b] So it deducts $11,000. [d2] [d2b] And each year, Koala counts $3,000 of its gain, as ordinary income. [d3] The two of them net to $8,000. [d3b] And that's [d1c] [d2c] [d3c] exactly what one company would've had. We've left out bonus depreciation, and the group can't claim it on used property that it buys from itself, anyway.

## Somebody leaves (leave)

```screen
# If the bakery leaves first, the gain can't wait
timeline 0..3 pad=150
- @s1 0 2026 ;; Koala sells the land
- @w span gray 0..2 The $60,000 waits
- @s2 2 Late 2028 ;; Koala sells the bakery
- @s3 2.75 Someday ;; The land is sold
note @acc Koala counts the $60,000 just before the bakery leaves ;; It goes on the group's 2028 return
```

Let's go back to the land, and change one fact. [s1] Koala sells it to the bakery in 2026, [w] and the $60,000 waits. But this time, the bakery never sells the land. [s2] Late in 2028, Koala sells the bakery itself, to a buyer outside the group. The land goes with it. So now what? [s3] Someday the bakery will sell that land, but it won't be on Koala's return anymore. There'll be nothing left to match. So the gain can't wait any longer. [acc] Koala counts all $60,000 right before the bakery leaves. That's called the acceleration rule. It works the same way if the seller is the one who leaves.

## What about a loss? (loss)

```screen
# Inside the group, a loss waits, too
[left 68]
table Koala sells at a loss to | Its loss
- @l1 A member of its own group | @l1b Waits, and then counts
- @l2 Ana, who owns all of Koala | @l2b Is ==@l2b+0.6 disallowed==
[right]
image bakery 1:1 w=360
```

One more change. What if Koala had sold the land at a loss? It works the same way. [l1] [l1b] The loss waits, and it counts when the land goes outside. That's better than what you saw in REG, with a sale to a relative. [l2] If Koala sold the land to Ana, who owns all of Koala, [l2b] the loss would be disallowed. Inside the group, it's only late.

## The whole thing (recap)

```screen
# The gain waits, and the buyer's basis stays
[left 66]
recap
- @r1 Land | @r1b When it's sold outside the group
- @r2 Inventory | @r2b As the goods go to customers
- @r3 An oven, or a machine | @r3b Year by year, with the depreciation
- @r4 Somebody leaves | @r4b Right before they go
- @r5 The buyer's basis | @r5b What it paid
[right]
image two-books 1:1 w=360
```

So the question is always the same: when does the seller's gain count? [r1] [r1b] For land, it's when the land goes outside. [r2] [r2b] For inventory, it's as the goods get to customers. [r3] [r3b] For something you depreciate, it's a little each year. [r4] [r4b] If the buyer or the seller leaves the group, it's right before they go. [r5] [r5b] And the buyer's basis is always just what it paid.

## One from the book (question)

Here's one from the practice set. It's land again, with two other members, and it's still in the group at the end of the year. The question isn't how much. It asks you what the matching rule really changes. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# It only moves the year
[left 46]
table Cub Supply's gain | 
- @a1 How much | $100,000
- @a2 Is it taxed? | Yes
- @a3 When | ==@a3+0.8 Not in 2026==
[right]
answers
- @ok The year Cub Supply takes its gain into account
- @x1 Kodiak Realty's basis in the land ;; It stays at the $250,000 cost
- @x2 The total gain the group reports on the land over time ;; The same as for one company
- @x3 Whether Cub Supply's gain is ever taxed ;; It waits, but it doesn't go away
```

Cub Supply sold land for $250,000, and its basis was $150,000. [a1] So it has a $100,000 gain, and the rule doesn't change that. [a2] It will be taxed. [a3] The only thing that moves is when. [ok] So it's the year that Cub Supply takes its gain into account. [x1] Kodiak Realty's basis is what it paid, $250,000. That choice is thinking of the financial statements. [x2] The total gain over the years is the same as it'd be for one company. [x3] And the gain will be taxed someday. It's only waiting for the land to leave the group, or for somebody to leave it.

## Where to go next (outro)

So when you see a sale between two members, don't ask how big the gain is. Ask what has gone outside. [links] The full chapter is free on cpabear.com, along with practice questions on every kind of property. [next] In the next video, we'll use this rule in a simulation, and take a whole group down to one number, its consolidated taxable income. [date] See you there.
