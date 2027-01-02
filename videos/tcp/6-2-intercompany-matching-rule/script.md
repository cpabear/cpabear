---
number: 6.2
title: Sales inside the group: // the matching rule
subtitle: A $60,000 gain that waits for its turn
bear: hourglass
voice: Reece
spoken: shine
links: Intercompany Transactions in Consolidated Returns: the chapter, its practice questions, and a simulation
---

## A gain with no tax (hook)

```screen
# When does a sale __@a0* inside a group__ count?
[left 38]
image goods-still-in-the-family 1:1 w=480
[right]
big @a1 Two companies file // __@a1b one tax return__
list plain
- @a2 One of them sells // __@a2b something to the other__
- @a3 __@a3b* The matching rule__ says // when the gain is taxed
--- @lot
# Koala Inc. sells __@c0 some land__ in 2026
[left 38]
image land-deal 1:1 w=460
[right]
table Koala Inc.'s sale | Amount
- @c Price | ((@c2=black $100,000))
- @d What it paid | @d2 (40,000)
- (total) @e Gain | __@e2* $60,000__
--- @z
# In 2026, it is taxed on __@z0=yellow* none of it__
cards h=230
- @z1 ![office] Koala Inc. ;; The seller
- @z2 ![bakery] The bakery ;; The buyer. // Koala Inc. owns __@z2b all of it__
- @z3 ![hourglass] The gain ;; It isn't lost. // __@z3b It waits__
```

Two companies are in one group, [a1] and they file [a1b] one tax return. Then [a2] one of them [a2b] sells something to the other. [a0] When does that gain get taxed? [a3] [a3b] The matching rule decides. [lot] Here's one. Koala Inc. has [c0] some land. In 2026, it sells the land [c] [c2] for $100,000. [d] It had paid $40,000, [d2] years ago. [e] So that's [e2] a $60,000 gain. How much of it is taxed in 2026? [z] [z0] None of it. And that's because of who bought it. [z1] The seller is Koala. [z2] The buyer is the bakery, and Koala owns [z2b] all of the bakery. They file one consolidated return. [z3] So the gain is real, and it isn't lost, but [z3b] it has to wait. [title] In this video, we'll see why. [one] We'll think of the group as one company. [land] We'll watch the land until it's sold, and [match] see how the two sides match. Then [goods] we'll try inventory, [oven] an oven, and [pay] fees and dividends. We'll see what happens [leave] when somebody leaves, [loss] what happens to a loss, and [stock] what it all does to Koala's own stock.

## One company, two rooms (one)

```screen
# Think of the group as __@f0* one company__
svg h=560
<building x="0" y="10" width="1060" height="440" />
<g data-at="in" data-fx="fade"><picture name="office" x="180" y="332" width="170" height="210" /><text x="180" y="396" text-anchor="middle" font-weight="500">Koala Inc.</text></g>
<g data-at="in" data-fx="fade"><picture name="bakery" x="880" y="332" width="180" height="200" /><text x="880" y="396" text-anchor="middle" font-weight="500">The bakery</text></g>
<road y="265" from="290" to="770" around="530" data-at="mv" />
<g data-at="in" data-fx="fade"><picture name="empty-lot" x="530" y="332" width="170" height="150" /></g>
<text data-at="no" x="530" y="530" text-anchor="middle" font-weight="500" hl="no2">Inside, nothing has been sold</text>
<road y="265" from="1100" to="1350" data-at="out" class="green" />
<g data-at="out" data-fx="fade"><picture name="panda-portrait" x="1450" y="332" width="170" height="180" /><text x="1450" y="396" text-anchor="middle" font-weight="500">An outsider</text></g>
<text data-at="yes" x="1350" y="530" text-anchor="middle" font-weight="500" hl="yes*">Outside, it counts</text>
--- @acct
# One charge, and __@f1 one sale__
[left 38]
image land-leaves-the-fence 1:1 w=460
[right]
big @f2 What one room charged the other // __@f2b=yellow doesn't matter yet__
list plain
- @f3 The company makes its money // __@f3b* when the land goes out the gate__
- @f4 Consolidated statements // __@f4b follow the same idea__
```

Here's the idea behind all of it. On a consolidated return, you treat the members [f0] as if they were one company, with a few departments. [in] So Koala and the bakery are like two rooms in the same building. [mv] If you carry something from one room to the other, have you sold it? [no] No. [no2] The company still has it. [out] But when the land goes out the door, to somebody outside the group, [yes] that's a sale. [acct] [f2] So what one room charged the other [f2b] doesn't matter yet. [f3] The company really makes its money [f3b] when the land goes out the gate. [f1] That's the one sale that counts. [f4] You've seen this before, with consolidated financial statements. [f4b] It's the same idea. The tax rules just get there in their own way.

## The land leaves (land)

```screen
# In 2028, the bakery sells it __@h0 for $130,000__
timeline 0..12 pad=150
- @y6a year gray 0..4 2026
- @y7a year gray 4..8 2027
- @y8a year green 8..12 2028
- @y6 1.5 w=460 Koala Inc. sells it ;; To the bakery
- @y7 6 w=380 Nothing happens ;; The bakery holds it
- @y8 10 w=440 The bakery sells it ;; To an outsider
--- @tab
# Now __@b0* both gains__ count, in the same year
table Gain on the return | Koala Inc. | The bakery | The group
- @t6 2026 | $0 | $0 | $0
- @t7 2027 | 0 | 0 | 0
- @t8 2028 | @k8 __@k8+0.2* $60,000__ | @b8 __@b8+0.2=black $30,000__ | @g8 ((@g8+0.2 $90,000))
--- @chk
# It is what __@p0* one company__ would have made
stack max=130 The outsider pays $130,000
- @p1 gray 40 $40,000 ;; What Koala Inc. paid
- @p2 green 60 __@p2b $60,000__ ;; Koala Inc.'s gain
- @p3 dark 30 __@p3b $30,000__ ;; The bakery's gain
eq @p4 $130,000 - $40,000 | @p5 = ((@p5+0.3 $90,000))
```

So watch the land for three years. [y6a] [y6] In 2026, Koala sells it to the bakery, and nothing goes on the return. [y7a] [y7] In 2027, the bakery just holds it. Still nothing. [y8a] [y8] Then in 2028, the bakery sells it to an outsider, [h0] for $130,000. [tab] So here's what goes on the return. [t6] Zero in 2026, [t7] zero in 2027, [t8] and in 2028, [b0] both gains show up at once. The bakery paid Koala's price for the land, [b8] so it has its own gain of $30,000. [k8] And Koala finally counts its $60,000. [g8] Together, that's $90,000. Is that the right number? [chk] Think of it [p0] as one company. [p1] It paid $40,000 for the land. [p4] It sold it for $130,000, [p5] so it should have $90,000 of gain. And it does. [p2] [p2b] Some of it is Koala's, [p3] [p3b] and the rest is the bakery's.

## Why it's called matching (match)

```screen
# Koala Inc. counts __@m0* the difference__
table The outsider pays $130,000 | Gain
- @one What one company would report | @o1 $90,000
- @bak What the bakery reports | @b1 (30,000)
- (total) @koa So Koala Inc. counts | @k1 ((@k1+0.2 $60,000))
--- @low
# It is __@n0* still $60,000__ at a bad price
table The outsider pays only $90,000 | Gain or loss
- @n1 What one company would report | @n1b $50,000
- @n2 What the bakery reports: a loss | @n2b ((@n2b+0.2=black ($10,000)))
- (total) @n3 So Koala Inc. counts | @n3b ((@n3b+0.2 $60,000))
--- @bas
# The bakery's basis __@q0* doesn't change__
[left 38]
image land-with-old-price 1:1 w=450
[right]
big @q1 For tax, the land stays at __@q1b $100,000__
list plain
- @q2 On consolidated statements, // you'd put it back to __@q2b=black $40,000__
- @q3 For tax, you leave it alone, // and __@q3b* hold back the gain__
```

Now you can see why it's called matching. Every year, you ask two questions. [one] What would one company report? [bak] And what does the bakery report? [m0] Koala counts the difference. [o1] When the land is sold, one company would report $90,000. [b1] The bakery reports $30,000 of it. [koa] So Koala counts [k1] $60,000. [low] Now try it with a bad price. Say that the outsider only pays $90,000. [n1] One company would still have a gain, [n1b] of $50,000. [n2] But the bakery paid more than that, [n2b] so it has a $10,000 loss. [n3] How much does Koala have to count, to turn that loss into the right gain? [n3b] $60,000. [n0] So Koala's number doesn't change. [bas] And notice something else that didn't change. [q0] The bakery's basis [q1] is the [q1b] $100,000 that it paid. [q2] On consolidated financial statements, you'd put the land back to [q2b] $40,000. [q3] For tax, you leave the basis alone, and you [q3b] hold back the seller's gain. People mix those up.

## Goods on the shelf (goods)

```screen
# The bakery sells pies __@s0 to the shops__
[left 38]
image frozen-desserts 1:1 w=460
[right]
table Frozen pies, fall of 2027 | Amount
- @s1 What the shops pay | $50,000
- @s2 What they cost to make | (30,000)
- (total) @s3 The bakery's profit | ((@s3+0.3=black $20,000))
--- @yr
# Only what was __@u0* sold to customers__ counts
svg h=440
<many picture="box" count="6" across="6" x="0" y="0" size="140" step="160" data-at="u1" green="6" />
<many picture="box" count="2" across="2" x="1090" y="0" size="140" step="160" data-at="u2" />
<text data-at="u1" x="0" y="206" font-weight="500">Three quarters went to customers</text>
<text data-at="u2" x="1090" y="206" font-weight="500">A quarter is left</text>
<text data-at="u3" x="0" y="290">$20,000 × 75%</text>
<text data-at="u3b" x="0" y="360" font-weight="500" ring="u3b+0.3*">$15,000</text><text data-at="u3b" class="ax" x="210" y="360">is taxed this year</text>
<text data-at="u4" x="1090" y="290">$20,000 × 25%</text>
<text data-at="u4b" x="1090" y="360" font-weight="500" ring="u4b+0.3">$5,000</text><text data-at="u4b" class="ax" x="1280" y="360">waits</text>
--- @mis
# Two __@ms=yellow easy mistakes__ with the pies
table What gets held back | Amount |
- @ms1 The whole profit | $20,000 | @ms1b __@ms1b+0.2=yellow Too much__
- @ms2 The part that was sold | $15,000 | @ms2b __@ms2b+0.2=yellow The wrong part__
- @ms3 The part still on the shelf | $5,000 | @ms3b __@ms3b+0.2* Right__
```

Next is inventory. In the last video, a chain of shops joined the group. That fall, the bakery [s0] sells them frozen pies. [s1] The shops pay $50,000, [s2] and the pies cost $30,000 to make. [s3] So the bakery's profit is $20,000. [yr] On the last day of the year, [u1] three quarters of the pies have gone to customers, [u2] and a quarter of them are still in the shops' freezers. So how much of the profit counts? [u0] Only the part that got outside. [u3] That's 75% of it, [u3b] or $15,000 this year. [u4] The other 25% [u4b] is $5,000, and it waits until the rest of the pies are sold. [mis] There are [ms] two easy mistakes here. [ms1] One is to hold back the whole profit, [ms1b] and that's too much. [ms2] The other is to hold back the part that was sold, [ms2b] and that's the wrong part. [ms3] What you hold back is the profit [ms3b] that's still on the shelf.

## An oven (oven)

```screen
# The bakery __@v0 won't resell__ this one
[left 38]
image oven 1:1 w=440
[right]
table Koala Inc. sells an oven | Amount
- @e1 Price | $78,000
- @e2 Koala Inc.'s basis | (48,000)
- (total) @e3 Gain | ((@e3+0.3=black $30,000))
text @e4 So it comes in __@e4b* a little each year__
--- @dep
# The bakery depreciates it __@w0 in two parts__
stack max=78 The bakery paid $78,000
- @w1 gray 48 $48,000 ;; Koala Inc.'s old basis
- @w2 green 30 $30,000 ;; The extra that it paid
table Each year | Years left | Depreciation
- @w3 The old basis | @w3b 6 | @w3c $8,000
- @w4 The extra | @w4b 10 | @w4c $3,000
- (total) @w5 Together | | @w5c ((@w5c+0.2=black $11,000))
--- @net
# The gain comes in with __@x0* the extra depreciation__
table Each year | Two companies | One company
- @x1 The bakery's depreciation | @x1b ($11,000) | @x1c ($8,000)
- @x2 Koala Inc.'s gain | @x2b __@x2b+0.2* 3,000__ | @x2c 0
- (total) @x3 The group's deduction | @x3b ((@x3b+0.2 ($8,000))) | @x3c ((@x3c+0.2=black ($8,000)))
text @x4 The gain comes in as __@x4b* ordinary income__
--- @sel
# If the oven is sold, __@i0 the rest comes in__
[left 38]
image gain-doled-out-yearly 1:1 w=450
[right]
big @i1 Say it's sold after 2 years
list plain
- @i2 Already counted: 2 × $3,000 = __@i2b=black $6,000__
- @i3 Left: $30,000 - $6,000 = __@i3b* $24,000__
```

But what if the thing never gets sold? [v0] The bakery needs an oven, and it's going to use it up. [e1] Koala sells it one for $78,000. [e2] Koala's basis is $48,000, [e3] so the gain is $30,000. [e4] It can't wait for a sale that won't come. So it comes in [e4b] a little each year, with the depreciation. [dep] The bakery depreciates its cost [w0] in two parts. [w1] The first $48,000 is Koala's old basis, [w3] [w3b] with 6 years left. [w3c] That's $8,000 a year, and it just keeps going. [w2] The other $30,000 is the extra that the bakery paid. [w4] It's treated as a new oven, [w4b] and it goes over 10 years. [w4c] That's $3,000 a year. [w5] So the bakery deducts [w5c] $11,000. [net] Now match it. [x1] The bakery deducts [x1b] $11,000, [x1c] and one company would only have deducted $8,000. [x2] So each year, Koala counts [x2b] $3,000 of its gain. [x0] It's the same as the extra depreciation. [x3] [x3b] The two of them net to $8,000, [x2c] [x3c] and that's what one company would have had. [x4] And because Koala's gain is making up for depreciation, [x4b] it's ordinary income. [sel] What if the bakery does sell the oven, [i1] say, after 2 years? [i2] Koala has already counted [i2b] $6,000. [i0] [i3] So the other [i3b] $24,000 comes in that day.

## Fees and dividends (pay)

```screen
# Some things __@jj don't need to wait__
[left 38]
image mop-bucket 1:1 w=440
[right]
big @ja Koala Inc. cleans the bakery
list plain
- @jb It charges __@jb2=black $12,000__ for the year
- @jc Both sides land // __@jc2* in the same year__
--- @fee
# So a fee __@j0* takes care of itself__
table Cleaning the bakery | Amount
- @j1 Koala Inc.'s income | $12,000
- @j2 The bakery's deduction | (12,000)
- (total) @j3 On the group's return | ((@j3+0.3 $0))
text @j4 Rent and interest work __@j4b the same way__. __@j4c Leave both sides in__
--- @div
# A dividend __@l0* isn't income__ at all
[left 38]
image pocket-to-pocket 1:1 w=460
[right]
big @l1 The bakery pays Koala Inc. // __@l1b a $30,000 dividend__
list plain
- @l2 Koala Inc. __@l2b* leaves it out__ of income
- @l3 __@l3b=yellow No deduction__ for dividends received, // because nothing was taxed
```

Some things [jj] don't need to wait. [ja] Say that Koala cleans the bakery every week. [jb] It charges the bakery [jb2] $12,000 for the year. [jc] The work and the bill [jc2] are in the same year. [fee] [j1] So Koala has $12,000 of income, [j2] and the bakery has a $12,000 deduction. [j3] It nets to zero in the same year, [j0] so it takes care of itself. [j4] Rent and interest [j4b] work the same way. Just [j4c] leave both sides in. If you only take out one of them, your answer is wrong. [div] A dividend is different. [l1] Say that the bakery pays Koala [l1b] a $30,000 dividend. The bakery can't deduct a dividend, so there's nothing to match. [l0] [l2] Koala simply [l2b] leaves it out of income. [l3] And there's [l3b] no dividends received deduction on it, because Koala was never taxed on it.

## Somebody leaves (leave)

```screen
# If the bakery leaves, __@aa0=yellow* the gain can't wait__
timeline 0..12 pad=150
- @aa1 0 w=400 2026 ;; Koala Inc. sells // the land
- @aa2 span gray 0..8 The $60,000 waits
- @aa3 8 w=420 Late 2028 ;; Koala Inc. sells // the bakery
- @aa4 11.6 w=340 Someday ;; The land is sold
--- @acc
# This is __@ab0* the acceleration rule__
[left 38]
image clock-stops-early 1:1 w=460
[right]
big @ab1 Koala Inc. counts all __@ab1b $60,000__
list plain
- @ab2 __@ab2b* Just before__ the bakery leaves
- @ab3 On the group's 2028 return
- @ab4 The same if __@ab4b the seller leaves__
```

Let's go back to the land, and change one fact. [aa1] Koala sells it to the bakery in 2026, [aa2] and the $60,000 waits. But this time, the bakery never sells the land. [aa3] Late in 2028, Koala sells the bakery itself, to a buyer outside the group, and the land goes with it. [aa4] Someday the bakery may sell that land. But it won't be on Koala's return anymore, so there'll be nothing left to match. [aa0] So the gain can't wait any longer. [acc] [ab1] Koala counts all of the [ab1b] $60,000 [ab2] [ab2b] just before the bakery leaves, [ab3] and it goes on the group's return for 2028. [ab0] That's called the acceleration rule. [ab4] It works the same way [ab4b] if the seller is the one who leaves.

## What about a loss? (loss)

```screen
# Inside the group, a loss __@ac0* waits, too__
[left 62]
table Koala Inc. sells at a loss to | Its loss
- @ac1 A member of its own group | @ac2 __@ac2b* Waits, and then counts__
- @ac3 Ana, who owns all of Koala Inc. | @ac4 __@ac4b=yellow* Is disallowed__
[right]
image waiting-suitcase 1:1 w=420
```

What if Koala had sold something at a loss? [ac0] It works the same way. [ac1] If the buyer is a member of the group, the loss [ac2] [ac2b] waits, and it counts when the property goes outside. [ac3] Compare that with a sale to Ana, who owns all of Koala. She's a related party, and she isn't in the group. [ac4] So that loss [ac4b] is disallowed. Inside the group, it's only late.

## Koala's stock in the bakery (stock)

```screen
# Koala Inc.'s __@ad0* stock basis moves__ every year
bridge h=420 $
- (start) @ad1 Basis // at first | 200000
- @ad2 The bakery's // income | 80000
- @ad3 Its dividend | -30000
- (total) @ad4 Basis now | 250000
--- @why
# So the same money __@ae0* isn't taxed twice__
table If Koala Inc. sells the bakery for $250,000 | Gain
- @ae1 With the old basis of $200,000 | @ae2 __@ae2+0.2=yellow $50,000__
- @ae3 With the new basis of $250,000 | @ae4 ((@ae4+0.2 $0))
text @ae5 Losses push the basis down, and it can go __@ae5b* below zero__
text @ae6 That's __@ae6b* an excess loss account__. It's taxed when the stock is sold
```

One last thing. Koala owns the bakery's stock, and that stock has a basis. [ad0] On a consolidated return, it moves every year. [ad1] Say that it starts at $200,000. [ad2] The bakery earns $80,000 of taxable income, so the basis goes up. [ad3] It pays the $30,000 dividend, so the basis comes down. [ad4] Now it's $250,000. [why] Why bother? [ae1] Say that Koala sells the bakery for $250,000. With the old basis, it'd have [ae2] a $50,000 gain. But that's income that the bakery earned, and the group already paid tax on it. [ae3] With the new basis, [ae4] the gain is zero. [ae0] So nothing is taxed twice. [ae5] When the group uses the bakery's losses, the basis goes down. It can even go [ae5b] below zero. [ae6] That's called [ae6b] an excess loss account, and Koala is taxed on it when it sells the stock.

## The whole thing (recap)

```screen
# When does __@rq the seller's gain__ count?
recap
- @r1 :land-plot: Land | @r1b __@r1c* When it's sold__ outside the group
- @r2 :package: Inventory | @r2b __@r2c* As the goods go__ to customers
- @r3 :microwave: An oven, or a machine | @r3b __@r3c* Year by year__, with the depreciation
- @r4 :door-open: Somebody leaves | @r4b __@r4c* Right before__ they go
- @r5 :tag: The buyer's basis | @r5b __@r5c* What it paid__
- @r6 :coins: A dividend | @r6b __@r6c* Left out__ of income
```

So the question is always the same. [rq] When does the seller's gain count? [r1] For land, [r1b] [r1c] it's when the land is sold outside. [r2] For inventory, [r2b] [r2c] it's as the goods go to customers. [r3] For something you depreciate, [r3b] [r3c] it's a little every year. [r4] If the buyer or the seller leaves the group, [r4b] [r4c] it's right before they go. [r5] The buyer's basis [r5b] [r5c] is just what it paid. [r6] And a dividend between members [r6b] [r6c] is left out.

## Where to go next (outro)

[links] So when you see a sale between two members, don't ask how big the gain is. Ask what has gone outside. [next] In the next video, we'll take a whole group, with a year of sales inside and outside, down to one number: its consolidated taxable income. [date] Get some paper for that one.
