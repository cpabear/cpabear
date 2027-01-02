---
number: 10.6
title: Inventory you cannot see: // warehouses, consignments, // and goods in transit
subtitle: Who owns it matters more than where it is
bear: biplane
voice: Brendon
spoken: shine
links: Auditing Inventory and Cost of Sales: the chapter, practice questions, and simulations
---

## The goods that aren't here (hook)

```screen
# Some inventory is __@ti1* somewhere else__
cards h=240
- @h1 ![warehouse] In a public warehouse
- @h2 ![maple-toys] In somebody else's shop
- @h3 ![truck] On the road
list numbers
- @q1 Does the company __@q1+0.4* own it__?
- @q2 Is it __@q2+0.4* really there__?
--- @traf
# Trafigura bought nickel that was __@ti2 out at sea__
logo trafigura
[left 38]
image ship 1:1 w=480
[right]
big @traf0 One of the largest metal traders in the world
list plain
- @tr1 It bought __@tr1b 107 cargoes__, in containers
- @tr2 It paid about __@tr2+0.4 $500 million__
- @tr3 The shipping papers __@tr3+0.7 all said nickel__
--- @open
# In November 2022, somebody __@ti3 opened a few__
logo trafigura
[left 38]
image open-container 1:1 w=480
[right]
big @op1 What looked like __@op1+1.0=yellow carbon steel__
columns h=300 w=640
- @op2 gray Paid, about | $500 million
- @op3 green Sold for, just under | $10 million
--- @court
# What does __@ti4 a shipping paper__ tell you?
logo trafigura
[left 38]
image contract 1:1 w=460
[right]
text @court A court in England called Trafigura a // "...__@cq=line victim of fraud on a grand scale__"
small @court High Court of England and Wales, January 30, 2026
list
- (v@les) @les Who __@les+0.6* owns__ the goods
- (x@les2) @les2 What is really __@les2+1.1=yellow* in the box__
```

Some of a company's inventory isn't there at the count. It's [ti1] somewhere else: [h1] in a public warehouse, [h2] in somebody else's shop, [h3] or on the road. So there are two questions. [q1] Does the company own it? [q2] And is it really there? [traf] Here's what can happen. [traf0] Trafigura is one of the largest metal traders in the world. [tr1] It bought [tr1b] 107 cargoes of nickel, in containers that were already [ti2] out at sea, [tr2] and it paid about $500 million. [tr3] The shipping papers all said nickel. [open] In November 2022, in the port of Rotterdam, somebody [ti3] opened a few. [op1] Inside was what looked like carbon steel. [op2] Trafigura had paid about $500 million, [op3] and what was really there sold for just under $10 million. [court] In 2026, a court in England found that it was the, quote, [cq] "victim of fraud on a grand scale." So what does [ti4] a shipping paper tell you? [les] It can tell you who owns the goods. [les2] It can't prove what's in the box. [title] In this video, [gap] a company says that it has $385,000 more than what was counted. We'll look for it [consign] in a shop, [house] in a warehouse, [roads] and on three trucks. We'll test [cut] the last truck of the year, [total] add it all up, [worth] and ask what it's worth.

## Where is the other $385,000? (gap)

```screen
# Cub Entertainment sells __@ti1 board games__
[left 34]
image board-games 1:1 w=440
[right]
stack max=1005000 Its inventory, December 31
- @c1 gray 620000 __@c1b $620,000__ ;; What was counted
- @c3 (hatch) 385000 __@c3b=yellow $385,000__ ;; Where is it?
text @c2 The balance sheet says __@c2b $1,005,000__
--- @own
# __@ti2 Who owns it__ matters more than where it is
buckets h=200
- @w1 ![board-games] In the total
  - @w1+0.4 Cub Entertainment __@w1+0.6* owns it__
  - @w1b Even if it's __@w1b+0.4 far away__
- @w2 ![puzzles] Not in the total
  - @w2+0.4 Somebody else __@w2+0.6=yellow* owns it__
  - @w2b Even if it's __@w2b+0.4 right here__
```

Our client, Cub Entertainment, sells [ti1] board games. [c1] On December 31, we watched it count its own warehouse, and we agree with [c1b] $620,000. [c2] But the balance sheet says [c2b] $1,005,000. [c3] So where's the other [c3b] $385,000? [own] It may be fine. [ti2] Who owns it matters more than where it is. [w1] If Cub owns the goods, they belong in the total, [w1b] even if they're far away. [w2] And if somebody else owns them, they stay out, [w2b] even if they're right here in front of us.

## Goods on consignment (consign)

```screen
# Cub Entertainment's games, in __@ti1 Maple Toys' shop__
svg h=500 w=1680
<building x="0" y="20" width="620" height="280" data-at="consign" /><building x="1060" y="20" width="620" height="280" data-at="consign" />
<g data-at="consign"><icon name="dices" x="115" y="188" size="84" /><icon name="dices" x="245" y="188" size="84" /><icon name="dices" x="375" y="188" size="84" /><icon name="dices" x="505" y="188" size="84" /></g>
<road y="230" from="680" to="1000" data-at="sh" />
<g data-at="sh" data-fx="left"><icon name="dices" x="1305" y="188" size="84" class="green" /><icon name="dices" x="1435" y="188" size="84" class="green" /></g>
<g data-at="sh"><text x="840" y="186" text-anchor="middle" hl="sh+0.4">$80,000</text></g>
<g data-at="consign"><text x="310" y="378" text-anchor="middle" font-weight="500">Cub Entertainment</text><text x="1370" y="378" text-anchor="middle" font-weight="500">Maple Toys</text></g>
<g data-at="ks2"><text x="310" y="440" text-anchor="middle" hl="ks2+0.2*">Still owns the games</text></g><g data-at="ks"><text x="1370" y="440" text-anchor="middle" hl="ks+0.3">Only sells them</text></g>
text @kad On December 31, none had sold: __@kad2* add $80,000__
--- @how
# How do __@ti2 we check that__?
[left 38]
image letter 1:1 w=460
[right]
list numbers
- @hw1 __@hw1+0.2 Read__ the consignment agreement
- @hw2 __@hw2+0.3* Ask Maple Toys__ what it holds
- @hw3 If it's a lot, __@hw3+0.6 go and look__
text @hw2b The reply comes __@hw2b+0.3 straight to us__
--- @ott
# It works __@ti3 the other way__, too
[left 38]
image puzzles 1:1 w=480
[right]
big @ot1 $20,000 of puzzles
list plain
- @ot1 In __@ot1+0.4 Cub Entertainment's warehouse__
- @ot2 But they belong to __@ot2+0.7 Otter Co.__
- @ot3 So __@ot3+0.3=yellow* they come out__
text @ot4 They should be __@ot4+0.5 set apart__. Here, __@ot5=yellow they were not__
```

First, [consign] goods on consignment. [sh] Cub sent $80,000 of games to a shop, [ti1] Maple Toys. [ks] The shop isn't buying them. It only sells them for Cub, [ks2] and Cub still owns them until a customer buys one. [kad] By December 31, none had sold. So Cub is right to [kad2] add $80,000. [how] And how do [ti2] we check that? [hw1] We read the consignment agreement. [hw2] We ask Maple Toys to confirm what it holds, [hw2b] and the reply comes straight to us. [hw3] If it's a lot, we go and look. [ott] It works [ti3] the other way, too. [ot1] In Cub's own warehouse, there are $20,000 of puzzles. [ot2] But they belong to a company called Otter, and Cub is only selling them for it. [ot3] So they come out. [ot4] In a good count, they're set apart, and nobody counts them. Here, [ot5] they were on the shelf with everything else, so somebody did.

## In a public warehouse (house)

```screen
# Two ways to __@ti1 get evidence__
[left 38]
image stores-goods 1:1 w=500
[right]
big @pw $250,000 of games, // in __@pw2 a public warehouse__
list numbers
- @wa __@wa+0.7* Confirm__: ask the warehouse
- @wb Or __@wb+0.3* do other work__ of our own
text @either We can use __@either+0.2 one, or both__
small @either AICPA and PCAOB standards
--- @more
# What __@ti5 other work__ can you do?
cards h=240
- @wb2 ![watched-count] Look at the goods ;; __@wb2+0.4 Inspect__ them, or __@wb3 watch a count__
- @wc ![checklist] Look at its controls ;; Read __@wc+1.5 a SOC 1 report__
- @wd ![contract] Look at the papers ;; __@wd+0.4 Warehouse receipts__
small @soc SOC stands for system and organization controls
--- @conf
# What does __@ti2 the reply__ say?
[left 58]
doc Warehouse confirmation ;; Cub Entertainment's games
- @k1 Sent to | __@k1+0.3* The auditor__
- @k2 We hold | __@k2+0.2 12,500 games__
- @k3 Condition | __@k3+0.3 Good__
- @k4 Pledged as collateral | __@k4+0.3=yellow To a bank__
[right]
note @k5 So we may ask __@k5+0.6 the bank__, too ;; And the notes should __@k6* disclose it__
--- @enough
# When is __@ti3 a letter enough__?
stairs
- @e1 Is the warehouse // independent? | @e4 No > Do more
- @e2 Is it a small part // of total assets? | @e5 No > Do more
- @e3 (end) A letter // may be enough
--- @lme
# Then the __@ti4=yellow weight was wrong__
[left 38]
image bag-scale 1:1 w=480
[right]
big @lme0 London Metal Exchange, March 2023
list plain
- @lm1 Nine lots in one warehouse were // __@lm1+1.4=yellow not the metal__ in the papers
- @lm2 One thing gave it away: // "__@lm2b=line the weight of the bags__"
small @lme0 London Metal Exchange, Notice 23/044, // March 17, 2023
--- @lm3
# That is nine receipts __@lm3b out of 6,337__
[left 38]
image magnifier 1:1 w=460
[right]
list
- (v@lm4) @lm4 A warehouse receipt is __@lm4+0.7* good evidence__
- (x@lm5) @lm5 It doesn't prove __@lm5+0.5=yellow what is in the bag__
text @lm6 If something looks wrong, __@lm6+0.8* go and check__
```

Cub also keeps [pw] $250,000 of games in [pw2] a public warehouse, which stores goods for many companies. There are two ways to [ti1] get evidence about them. [wa] We can ask the warehouse to confirm how many there are, and what condition they're in. [wb] Or we can do other work of our own. [either] We use one, or both. [more] So what is that [ti5] other work? [wb2] You can go and inspect the games, [wb3] or watch the warehouse count them. [wc] You can read another auditor's report on its controls, such as a SOC 1 report. [soc] The letters stand for system and organization controls. [wd] And you can look at the warehouse receipts, the papers that say what the warehouse took in. [conf] Here's [ti2] the reply. [k1] It came straight to us. [k2] They hold 12,500 games, [k3] in good condition. [k4] And look: they're pledged to a bank, as collateral for a loan. [k5] So we may ask the bank about it, too, [k6] and the notes should disclose it. [enough] But [ti3] when is a letter enough? [e1] Is the warehouse independent, with a good name? [e2] Is this a small part of Cub's total assets? [e3] Then a letter may be enough. [e4] But say that Cub's own CEO controlled the warehouse, [e5] or that a third of its assets were in there. Then we'd do more, such as go and look. [lme] Even good papers can be wrong. [lme0] Take the London Metal Exchange, where people trade nickel that sits in warehouses. [lm1] In March 2023, it found nine lots that weren't the metal that the papers promised. [lm2] One thing that gave it away was, quote, [lm2b] "the weight of the bags." [ti4] It was wrong. [lm3] The exchange had every bag of nickel in its warehouses checked, and found no more. So that's nine receipts [lm3b] out of 6,337. [lm4] A warehouse receipt is good evidence. [lm5] But it doesn't prove what's in the bag. [lm6] So if something looks wrong, go and check.

## Three trucks on December 31 (roads)

```screen
# FOB says __@ti1 where title passes__
[left 38]
image delivery-truck 1:1 w=470
[right]
big @fob FOB means __@fob+0.8 free on board__
list plain
- @nxt The next words __@nxt+0.5* name a place__
- @bef Before it, the goods are __@bef+0.8 the seller's__
- @aft After it, they are __@aft+0.6 the buyer's__
--- @r1
# A truck __@ti3 coming in__
svg h=420 w=1680
<g data-at="r1"><text x="0" y="40" font-weight="500" style="font-size:1.1em" hl="h1">FOB shipping point</text></g>
<g data-at="r1"><icon name="warehouse" x="70" y="124" size="100" /><icon name="warehouse" x="1610" y="124" size="100" class="green" /><text x="0" y="290" class="ax">The supplier</text><text x="1680" y="290" text-anchor="end" class="ax">Cub Entertainment</text></g>
<road y="174" from="200" to="1480" around="840" data-at="r1" /><road y="174" from="200" to="1480" around="840" class="green" data-at="m1+0.6" />
<g data-at="r1+0.4" data-fx="left"><icon name="truck" x="840" y="126" size="96" /></g><g data-at="r1+0.4"><text x="840" y="290" text-anchor="middle" class="ax">$45,000 of games</text></g>
<path d="M156 106V242" pathLength="1000" data-at="m1!" data-fx="draw" data-d="0.6" style="stroke-dasharray:1000;stroke:var(--green);stroke-width:6;fill:none" /><text data-at="m1!" x="180" y="122" style="fill:var(--green)">Title passes here</text>
<g data-at="y1" data-hide=""><text x="1680" y="40" text-anchor="end" style="font-size:1.1em" hl="y1+0.3*">Add $45,000</text></g>
text @w45 On December 31, it is on the road, and __@w45+0.9 already Cub Entertainment's__
--- @out
# Two trucks __@ti4 going out__
svg h=640 w=1680
<g data-at="r2"><text x="0" y="36" font-weight="500" style="font-size:1.1em" hl="h2">FOB shipping point</text><icon name="warehouse" x="50" y="92" size="84" class="green" /><icon name="store" x="1630" y="92" size="84" /><text x="0" y="238" class="ax">Cub Entertainment</text><text x="1680" y="238" text-anchor="end" class="ax">A customer</text></g>
<road y="134" from="180" to="1500" around="840" data-at="r2" />
<g data-at="r2+0.4" data-fx="left"><icon name="truck" x="840" y="92" size="84" /></g><g data-at="r2+0.4"><text x="840" y="238" text-anchor="middle" class="ax">$25,000</text></g>
<path d="M136 78V192" pathLength="1000" data-at="m2!" data-fx="draw" data-d="0.6" style="stroke-dasharray:1000;stroke:var(--green);stroke-width:6;fill:none" /><text data-at="m2!" x="158" y="92" style="fill:var(--green)">Title passes here</text>
<g data-at="y2" data-hide=""><text x="1680" y="36" text-anchor="end" style="font-size:1.1em" hl="y2+0.3=yellow*">Leave out $25,000</text></g>
<wave y="310" data-at="r2" />
<g data-at="r3"><text x="0" y="426" font-weight="500" style="font-size:1.1em" hl="h3">FOB destination</text><icon name="warehouse" x="50" y="482" size="84" class="green" /><icon name="store" x="1630" y="482" size="84" /><text x="0" y="628" class="ax">Cub Entertainment</text><text x="1680" y="628" text-anchor="end" class="ax">A customer</text></g>
<road y="524" from="180" to="1500" around="840" data-at="r3" /><road y="524" from="180" to="1500" around="840" class="green" data-at="y3" />
<g data-at="r3+0.4" data-fx="left"><icon name="truck" x="840" y="482" size="84" /></g><g data-at="r3+0.4"><text x="840" y="628" text-anchor="middle" class="ax">$30,000</text></g>
<path d="M1544 468V582" pathLength="1000" data-at="m3!" data-fx="draw" data-d="0.6" style="stroke-dasharray:1000;stroke:var(--green);stroke-width:6;fill:none" /><text data-at="m3!" x="1522" y="482" text-anchor="end" style="fill:var(--green)">Title passes here, in January</text>
<g data-at="y3" data-hide=""><text x="1680" y="426" text-anchor="end" style="font-size:1.1em" hl="y3+0.3*">Add $30,000</text></g>
--- @four
# Is it __@ti2 in the inventory__?
table On the road, December 31 | FOB shipping point | FOB destination
- @z1 Coming in | __@z1+0.4* Yes__ | @z1b __@z1b+0.3=yellow* No__
- @z2 Going out | __@z2+0.5=yellow* No__ | @z2b __@z2b+0.3* Yes__
```

Now the trucks. The shipping papers say FOB, and that tells us [ti1] where title passes. [fob] It's short for free on board, [nxt] and the next words name a place. [bef] Before that place, the goods are the seller's. [aft] After it, they're the buyer's. [r1] So here's a truck that's [ti3] coming in, with $45,000 of games for Cub, [h1] FOB shipping point. [m1] Title passed when it left the supplier. [y1] So add $45,000. [w45] On December 31, nobody at Cub has seen those games, but they're Cub's. [out] There are also two trucks [ti4] going out. [r2] One has $25,000 of games, [h2] FOB shipping point. [m2] Title passed when it left Cub, [y2] so those are the customer's now. Leave them out. [r3] The other has $30,000 of games, [h3] FOB destination. [m3] Title passes when it gets there, in January. [y3] So on December 31, they're still Cub's. Add them. [four] So ask yourself: is it [ti2] in the inventory? [z1] Coming in, yes at shipping point, [z1b] and no at destination. [z2] Going out, it's the other way around: no, [z2b] and yes.

## The last truck of the year (cut)

```screen
# Where does __@ti1 December end__?
[left 38]
image calendar 1:1 w=460
[right]
doc Our notes ;; From the count, December 31
- @lr Last receiving report | __@lr+0.6* 5120__
- @ls Last shipping document | __@ls+0.6* 8846__
--- @tab
# Which year does __@ti4 each delivery__ belong in?
table tight Receiving report | Came | Cub Entertainment recorded it
- @n0 5119 | December 30 | __@n0+0.6 December__
- @n1 5120, __@n1b the last one__ | December 31 | __@n1+0.6 December__
- @n2 5121 | __@n2+0.5 January 2__ | @n3 __@n3+0.6 January__
- @n6 5122 | __@n6+0.5 January 3__ | @n7 __@n7+0.3=yellow* December?__
--- @terms
# After the last one, __@ti5* read the terms__
table Receiving report | It came | So it belongs in
- @n4 5121, __@n4b $15,000__ | __@n4+1.0 FOB destination__ | @n5 __@n5* January__
- @n8 5122, $45,000 | __@n8b FOB shipping point__ | @n9 __@n9* December__
text @n9 Both are __@n9+1.0 recorded in the right year__
--- @part
# A cutoff mistake __@ti2* has a partner__
[left 50]
tacct Inventory
- @pa1 left 5121 | 15,000
[right]
tacct Accounts payable
- @pa2 right 5121 | 15,000
[full]
text @pa3 With truck 5121 in December, both are __@pa3+0.4=yellow $15,000 too high__
--- @sale
# And if it is __@ti3 a sale__?
[left 38]
image delivery-truck 1:1 w=460
[right]
big @sale0 $30,000 of games, FOB destination
table If it is a December sale |
- @sa1 Inventory | __@sa1+0.5=yellow $30,000 too low__
- @sa2 Revenue | __@sa2+0.3=yellow Too high__
- @sa3 Receivables | __@sa3+0.3=yellow Too high__
```

At the count, we wrote down two numbers, so that we'd know [ti1] where December ends. [lr] The last receiving report was number 5120, [ls] and the last shipping document was 8846. [tab] Now we can check [ti4] each delivery around year-end. [n0] Number 5119 came on December 30, [n1] and 5120, [n1b] the last one, on December 31. Cub recorded both in December. Good. [n2] But 5121 came on January 2, [n3] and Cub recorded it in January. [n6] And 5122 came on January 3, [n7] but Cub put that one in December. Is that a mistake? [terms] After the last number, you have to [ti5] read the terms. [n4] 5121 came FOB destination, so those [n4b] $15,000 of games weren't Cub's until they got here. [n5] January is right. [n8] 5122 is the truck with $45,000 of games, [n8b] FOB shipping point. They were Cub's as soon as it left the supplier, [n9] so December is right. [part] What if Cub had put 5121 in December? A cutoff mistake [ti2] has a partner. [pa1] The games would be in inventory, [pa2] and their bill would be in payables. [pa3] So both would be $15,000 too high. [sale] What if [ti3] it's a sale? [sale0] Remember the truck that's going out, FOB destination. Say that Cub had already recorded a sale. [sa1] Then inventory would be $30,000 too low, [sa2] and revenue [sa3] and receivables would be too high.

## So does it add up? (total)

```screen
# We __@ti1 found it all__
bridge h=440 max=1050000 $
- @b0 (start) The // count | 620000
- @b1 Otter Co.'s // puzzles | -20000
- @b2 Public // warehouse | +250000
- @b3 Maple // Toys | +80000
- @b4 Truck // coming in | +45000
- @b5 Truck // going out | +30000
- @b6 (total) green Balance // sheet | 1005000
text @b7 The truck with $25,000 __@b7+0.5=yellow is not in it__: it's the customer's
```

So does it add up? [b0] Start with the count, $620,000. [b1] Take out Otter's puzzles, $20,000. [b2] Add $250,000 in the public warehouse, [b3] $80,000 at Maple Toys, [b4] $45,000 on the truck coming in, [b5] and $30,000 on the truck that gets there in January. [b6] That's $1,005,000. It agrees with the balance sheet, so [ti1] we found it all. [b7] And the truck with $25,000 isn't in there, because it's the customer's.

## Owned, but what is it worth? (worth)

```screen
# One game __@ti1=yellow is not selling__
[left 34]
image unsold-games 1:1 w=440
[right]
big @g1 5,000 copies
columns h=300 $
- @g2 gray Cost | 14
- @g3 gray Price in January | 12
- @g5 green Less $2 to sell it | 10
text @g5b Net realizable value: __@g5b+0.4* $10__
--- @down
# So __@ti2 write it down__
eq @g6 ($14 - $10) | @g7 × 5,000 | @g8 = ((@g8+0.4 **$20,000**))
stack @g9 max=1005000 Of the __@g9+0.6 $1,005,000__
- @g10 green 985000 __@g10b* $985,000__ ;; Inventory, after the write-down
- @g9b (hatch) 20000 $20,000 ;; Expense
--- @sign
# How would you know __@ti3 to look__?
[left 38]
image worried 1:1 w=460
[right]
list ticks
- @s1 __@s1+0.4* Sales after year-end__, below cost
- @s2 Goods with __@s2+0.4 no sales__ in a year
- @s3 What we saw __@s3+0.3 at the count__
- @s4 And we __@s4+0.2 ask__ the people who sell it
--- @lifo
# Which rule does __@ti4 the company use__?
table Its cost method | It reports the lower of
- @l1 FIFO, or average cost | Cost, or __@l1+1.2* net realizable value__
- @l2 LIFO, or the retail method | Cost, or __@l2+1.2* market__
--- @idle
# What if __@ti5 a factory stands idle__?
[left 32]
image factory 1:1 w=420
[right]
big @po Polar Inc. has $1,200,000 of fixed overhead
table tight Polar Inc. | Units, at $12 | Their overhead
- @po1 A normal year | __@po1+1.2 100,000__ | $1,200,000
- @po2 A strike year | __@po2b 75,000__ | @po2c __@po2c+0.4* $900,000__
text @po3 The other __@po3+0.3=yellow* $300,000 is an expense__
```

There's one question left. What's it worth? [g1] Cub has 5,000 copies of a game that [ti1] isn't selling. [g2] Each one cost $14. [g3] In January, they sold for $12, [g5] and it costs $2 to sell one, [g5b] so net realizable value is $10. [down] That's below cost, so Cub has to [ti2] write it down. [g6] That's $4 a copy, [g7] for 5,000 copies, [g8] or $20,000. [g9] So take the $1,005,000, [g9b] take off $20,000, [g10] and the balance sheet should say [g10b] $985,000. [sign] How would you know [ti3] to look? [s1] Look at the first sales after year-end. Were any of them below cost? [s2] Look for goods that haven't sold in a year. [s3] Go back to what you saw at the count, such as boxes covered in dust. [s4] And ask the people who sell it. [lifo] Then check which rule [ti4] the company uses. [l1] With FIFO or average cost, it's the lower of cost and net realizable value. [l2] With LIFO or the retail method, it's the lower of cost or market. [idle] And if a client makes its own goods, ask what happens when [ti5] the factory stands idle. [po] Polar Inc. has $1,200,000 of fixed overhead. [po1] In a normal year, it makes 100,000 units, so each one gets $12. [po2] This year, a strike stopped the work, and it made only [po2b] 75,000. Each unit still gets $12, [po2c] so that's $900,000. [po3] The other $300,000 is an expense this year. It can't sit in inventory.

## Recap (recap)

```screen
# Who owns it, and __@ti1 is it there__?
recap
- @r1 :store: Our goods in a shop | __@r1b* Add them__, until they sell
- @r2 :puzzle: Somebody else's goods, here | __@r2b* Take them out__
- @r3 :warehouse: A public warehouse | Confirm, and often __@r3b* do more__
- @r4 :truck: On the road | __@r4b* FOB__ says who owns it
- @r5 :calendar-range: A cutoff mistake | Look for __@r5b* its partner__
- @r6 :tag: What it's worth | __@r6b* Sales after year-end__
```

So for goods that you can't see, ask who owns them, and [ti1] is it there? [r1] Our goods in somebody's shop are ours until they sell, so [r1b] add them. [r2] Somebody else's goods on our shelf [r2b] come out. [r3] For a public warehouse, get a confirmation, and often [r3b] do more. [r4] On the road, [r4b] FOB says who owns it. [r5] When you find a cutoff mistake, look for [r5b] its partner. [r6] And to see what the goods are worth, look at [r6b] the sales after year-end.

## Send-off (outro)

[links] So $385,000 was missing, and none of it was lost. It just wasn't here. [next] Next time, we'll audit property and equipment, where most of the balance was already there last year. [date] See you there.
