---
number: 8.4
title: Five sales // that the data flagged
subtitle: Open each contract, and keep only what is revenue
bear: lantern
voice: Gillian
spoken: shine
links: Revenue Recognition: the chapter, its practice questions, and a simulation
---

## The same flag, two answers (hook)

```screen
# A flag shows you __@ti1 where to look__
[left 38]
image statement-detective 1:1 w=460
[right]
big @f1 The contract tells you __@f1b* how much is revenue__
text @f2 Black Bear Inc. makes __@f2b gear for camping__
text @f3 The data flagged __@f3b five of its sales__
--- @sm
# The same flag, and __@ti2 two different answers__
buckets h=230
- @a1 ![canoe-rack] 50 canoes
  - @a2 Billed, and __@a2b not shipped__
  - @a3 Revenue: __@a3b* all $100,000__
- @b1 ![tent-count] 400 tents
  - @b2 Billed, and __@b2b not shipped__
  - @b3 Revenue: __@b3b=yellow* nothing__
--- @fi
# This is __@ti3 where we will end__
stack max=600 What the company recorded
- @e1 gray 600 __@e1b $600,000__ ;; Five flagged sales
stack max=600 What is really revenue
- @e2 green 160 __@e2b* $160,000__ ;; Stays
- @e3 (hatch) 440 __@e3b $440,000__ ;; Comes out
```

When the data flags a sale, it only shows you [ti1] where to look. [f1] It's the contract that tells you [f1b] how much of it is revenue. So let's open a few. [f2] Black Bear makes [f2b] gear for camping, [f3] and at year-end, a computer flagged [f3b] five of its sales. [sm] Look at two of them. [a1] One is 50 canoes, [a2] billed in December, and [a2b] still in the warehouse. [b1] The other is 400 tents, [b2] and it's the same story. They're billed, [b2b] and they haven't left. But they get [ti2] different answers. [a3] The canoes are [a3b] $100,000 of revenue. [b3] And the tents are [b3b] nothing. [fi] Here's [ti3] where we'll end. [e1] The company recorded [e1b] $600,000 on these five sales. [e2] Only [e2b] $160,000 of it is revenue this year, [e3] so [e3b] $440,000 has to come out. [title] In this video, we'll see [data] why the data flagged them, and [order] the order to work in. Then we'll take [canoes] the canoes, [tents] the tents, [bags] some sleeping bags, [slide] a water slide, [name] and the company's own name. Last, we'll [finish] add it all up, [books] fix the books, [slips] and see where people slip.

## What the data saw (data)

```screen
# More revenue, but __@ti1=yellow not more orders__
[left 50]
columns h=340 $ max=2900000
- @d1 gray Quarter 3 | 2,000,000
- @d2 green Quarter 4 | 2,500,000
[right]
table | Quarter 3 | Quarter 4
- @d3 Orders | 500 | __@d3b 503__
text @d4 Revenue is up __@d4b 25%__
text @d5 Orders are __@d5b=yellow flat__
--- @fl
# Five sales that __@ti2 do not look like the rest__
table Sale | Recorded | What the data saw
- @s1 Canoes | $100,000 | __@s1b Billed, not shipped__
- @s2 Tents | 80,000 | __@s2b Billed, not shipped__
- @s3 Sleeping bags | 100,000 | __@s3b Shipped, and not paid for__
- @s4 Water slide | 200,000 | __@s4b The largest sale by far__
- @s5 The company's name | 120,000 | __@s5b No goods at all__
- (total) @s6 Total | ((@s6b $600,000)) |
```

Start with what the data saw. [d1] In the third quarter, Black Bear had $2 million of revenue. [d2] In the fourth, it had $2.5 million. [d4] That's [d4b] 25% more. [d3] But it had 500 orders in the third quarter, and [d3b] 503 in the fourth. [d5] [d5b] [ti1] So the extra revenue didn't come from more orders. [fl] The computer then listed five sales that [ti2] don't look like the rest. [s1] The canoes [s1b] were billed, but not shipped, [s2] and [s2b] so were the tents. [s3] The sleeping bags were shipped, [s3b] but nobody has paid for them. [s4] The water slide is [s4b] the largest sale by far. [s5] And the last one is the company's name, [s5b] with no goods at all. [s6] Together, they're [s6b] $600,000.

## Take them in the same order (order)

```screen
# Ask the same things, __@ti1 in the same order__
[left 38]
image checklist 1:1 w=420
[right]
list numbers
- @o1 __@o1b Open the contract__
- @o2 __@o2b* Who had control__ on December 31?
- @o3 __@o3b How much__ is revenue this year?
- @o4 __@o4b Fix both accounts__
text @o5 Control comes __@o5b before the amount__
--- @ct
# Control means __@ti2 the goods are the customer's to use__
[left 38]
image camp-gear 1:1 w=440
[right]
list plain
- @c1 The customer can __@c1b use them, or sell them__
- @c2 The seller __@c2b can't give them to anyone else__
text @c3 No control, __@c3b=yellow* no revenue yet__
```

Take every sale [ti1] in the same order. [o1] First, [o1b] open the contract. [o2] Second, ask [o2b] who had control of the goods on December 31. [o3] Third, work out [o3b] how much is revenue this year. [o4] And fourth, [o4b] fix both accounts. [o5] Control comes [o5b] before the amount, because without it, there's no amount to work out. [ct] So what is control? It means that the goods are [ti2] the customer's to use. [c1] The customer can [c1b] use them, or sell them, [c2] and the seller [c2b] can't give them to anyone else. [c3] It isn't about the bill, and it isn't always about the truck. If the customer doesn't have control, [c3b] there's no revenue yet.

## The canoes (canoes)

```screen
# The canoes are sold, but __@ti1 still in the warehouse__
[left 38]
image canoe-rack 1:1 w=480
[right]
doc Order ;; 50 canoes for a summer camp
- @k1 Price | $2,000 each
- @k2 Request | "Please keep them until our boathouse is ready"
text @k3 This is called __@k3b bill-and-hold__
--- @fo
# A bill-and-hold sale has to pass __@ti2 four tests__
table Test | The canoes | Pass?
- @t1 __@t1b A good reason__ | The camp asked | @t1c Yes
- @t2 __@t2b Set apart__ | The camp's name is on each one | @t2c Yes
- @t3 __@t3b Ready to go__ | They can ship today | @t3c Yes
- @t4 __@t4b Nobody else can have them__ | They are kept for the camp | @t4c Yes
eq @r1 50 canoes | @r2 × $2,000 | @r3 = ((@r3+0.5 $100,000))
```

First, the canoes. [k1] A summer camp bought 50 of them, at $2,000 each. They're finished, and billed, [ti1] and they're still in Black Bear's warehouse. [k2] But the camp asked for that, because its boathouse isn't ready. [k3] It's called [k3b] bill-and-hold: you send the bill, and you hold the goods. [fo] It's a sale only if it passes [ti2] four tests. [t1] One, there's [t1b] a good reason for it. [t1c] There is, because the customer asked. [t2] Two, the goods are [t2b] set apart as the customer's. [t2c] The camp's name is on every canoe. [t3] Three, they're [t3b] ready to go. [t3c] They could ship today. [t4] And four, [t4b] nobody else can have them. Black Bear can't use them, or send them to another customer. [t4c] It passes all four. [r1] So 50 canoes, [r2] at $2,000 each, [r3] are $100,000 of revenue this year. Leave this one alone.

## The tents (tents)

```screen
# The tents are __@ti1=yellow on a shelf with all the others__
[left 38]
image tent-count 1:1 w=480
[right]
doc Order ;; 400 tents for a chain of stores
- @p1 Price | $200 each, $80,000 in all
- @p2 Request | "Please wait until spring"
- (hl@p3+0.5) @p3 Warehouse | No names, and some were sold to others
--- @cm
# One no __@ti2* is enough__
table Test | Canoes | Tents
- @q1 A good reason | Yes | @q1b Yes
- @q2 Set apart | Yes | @q2b __@q2c=yellow* No__
- @q3 Ready to go | Yes | @q3b Yes
- @q4 Nobody else can have them | Yes | @q4b __@q4c=yellow* No__
- (total) @q5 Revenue this year | $100,000 | @q5b ((@q5c $0))
text @q6 Comes out: __@q6b=yellow $80,000__
```

Now the tents. [p1] A chain of stores ordered 400 of them at $200, and that's $80,000. [p2] The chain asked Black Bear to wait until spring. So it sounds just like the canoes. [p3] But these tents have no names on them. They're [ti1] on a shelf with all the others, and Black Bear has been sending some to other customers. [cm] Put the two side by side. [q1] There's a good reason, [q1b] because the chain asked. [q2] But the tents [q2b] [q2c] aren't set apart. [q3] They're ready to go, [q3b] so that one's fine. [q4] But other customers [q4b] [q4c] can have them, and they do. [ti2] One no is enough, and here there are two. [q5] So this year's revenue [q5b] [q5c] is zero, [q6] and [q6b] all $80,000 comes out.

## The sleeping bags (bags)

```screen
# The store pays __@ti1 only for what it sells__
[left 38]
image sleeping-bags 1:1 w=460
[right]
doc Agreement ;; 800 sleeping bags for one store
- @g1 Price | $125 each
- (hl@g0+0.4) @g0 Recorded | $100,000
- @g2 The store pays | After it sells a bag
- @g3 The rest | Can be sent back
text @g4 This is __@g4b* a consignment__, not a sale
--- @nb
# So count __@ti2 the bags that were sold__
stack max=800 800 sleeping bags
- @h1 green 320 __@h1b 320__ ;; Sold by the store
- @h2 (hatch) 480 __@h2b 480__ ;; Still Black Bear Inc.'s inventory
eq @h3 320 bags | @h4 × $125 | @h5 = ((@h5+0.5 $40,000))
text @h6 Recorded: $100,000, so __@h6b=yellow $60,000 comes out__
```

The sleeping bags did leave the warehouse. [g1] Black Bear sent 800 of them to a store, at $125 each, [g0] and recorded $100,000. So why hasn't the store paid? [g2] Read the agreement. The store pays [ti1] only after it sells a bag, [g3] and it can send back the rest. [g4] That's [g4b] a consignment. The store is only showing the goods, and they still belong to Black Bear. [nb] So don't count the bags that were shipped. Count [ti2] the ones that were sold. [h1] By December 31, the store had sold [h1b] 320. [h2] The other [h2b] 480 are still Black Bear's inventory, even though they're across town. [h3] Take the 320 bags, [h4] at $125, [h5] and that's $40,000 of revenue. [h6] So the other [h6b] $60,000 comes out.

## The water slide (slide)

```screen
# The water slide has to __@ti1 pass a test__
[left 38]
image water-slide 1:1 w=460
[right]
doc Order ;; One water slide for a campground
- @w1 Price | $200,000
- @w2 Delivered | December 12
- (hl@w3+0.6) @w3 Test | 200 people an hour, on the campground's own hill
- @w4 Accepted | January 9
--- @wt
# Could the seller __@ti2 run the test first__?
text @y5 No: it needs __@y5b the hill, the water, and the people__
timeline 0..42 pad=90
- @y6 5 __@y6b December 12__ ;; Delivered
- @y7 19 December 31 ;; __@y3b=yellow* $0 this year__
- @y8 28 __@y8b January 9__ ;; Accepted
- @y2 span gray 5..28 Not the customer's yet
- @y4 span green 28..42 $200,000 next year
```

The water slide is the big one. [w1] A campground ordered it for $200,000. [w2] It was delivered on December 12, so the truck isn't the problem. [w3] But the contract has [ti1] a test. The slide has to carry 200 people an hour, on the campground's own hill. [w4] And the campground accepted it on January 9. [wt] Ask if the seller could [ti2] run the test first. It couldn't, [y5] because the test needs [y5b] that hill, and the water, and the people. [y6] So from [y6b] December 12 on, the slide is standing there, [y2] but the campground doesn't have control yet. [y7] That makes this year's revenue [y3b] zero. [y8] When the campground accepts it, [y8b] on January 9, [y4] the sale is real, and all $200,000 of it belongs to next year.

## The company's name (name)

```screen
# The last sale is __@ti1 the company's own name__
[left 38]
image cold-snap-jackets 1:1 w=460
[right]
doc License ;; A clothing company puts the name on its jackets
- @v1 Price | $120,000, paid at the start
- @v2 Starts | September 1
- @v3 Lasts | Two years
--- @tk
# What kind of license __@ti2 is it__?
buckets h=230
- @x1 ![evergreen-brand] A name or a logo
  - @x2 Its value depends on // __@x2b what the owner keeps doing__
  - @x3 Revenue: __@x3b* over time__
- @x4 ![software-box] Finished software
  - @x5 It works __@x5b on its own__
  - @x6 Revenue: __@x6b all at once__
--- @mo
# So the name earns revenue __@ti3 month by month__
eq @m1 $120,000 | @m2 ÷ 24 months | @m3 = ((@m3+0.5=black $5,000)) a month
stack max=120 By December 31
- @m4 green 20 ((@m4b $20,000)) ;; Four months
- @m5 (hatch) 100 __@m5b* $100,000__ ;; Contract liability
text @m6 There are __@m6b 20 months__ still to come
```

The last sale has no goods at all. [ti1] It's a license. A clothing company can put Black Bear's name on its jackets. [v1] It paid $120,000 at the start, [v2] on September 1, [v3] and the license lasts two years. Black Bear has the cash, so it recorded all of it. [tk] But ask [ti2] what kind of license it is. [x1] This is a name. [x2] It's worth something only if [x2b] the owner keeps looking after it, [x3] so the revenue comes in [x3b] over time. [x4] Finished software is different. [x5] It works [x5b] on its own, [x6] so that revenue comes in [x6b] all at once, when the customer can start to use it. [mo] So the name earns revenue [ti3] month by month. [m1] Take the $120,000, [m2] over 24 months, [m3] and that's $5,000 a month. [m4] September to December is four months, so Black Bear has earned [m4b] $20,000. [m5] The other [m5b] $100,000 is a contract liability, [m6] because there are [m6b] 20 months still to come.

## Add it all up (finish)

```screen
# Here is __@ti1 the finished table__
table Sale | Recorded | Revenue this year | Comes out
- @z1 Canoes | $100,000 | @z1b __@z1c $100,000__ | $0
- @z2 Tents | 80,000 | @z2b __@z2c 0__ | 80,000
- @z3 Sleeping bags | 100,000 | @z3b __@z3c 40,000__ | 60,000
- @z4 Water slide | 200,000 | @z4b __@z4c 0__ | 200,000
- @z5 The company's name | 120,000 | @z5b __@z5c 20,000__ | 100,000
- (total) @z6 Total | $600,000 | @z6b ((@z6c $160,000)) | @z7 ((@z7b $440,000))
--- @rq
# Now the quarter __@ti2 looks like its orders__
columns h=360 $ max=2900000
- @n1 gray Quarter 3 | 2,000,000
- @n2 gray Quarter 4, recorded | 2,500,000
- @n3 green Quarter 4, corrected | ((@n3b 2,060,000))
text @n4 Up __@n4b 3%__, not 25%
```

Here's [ti1] the finished table. [z1] The canoes [z1b] passed all four tests, [z1c] so they stay. [z2] The tents [z2b] [z2c] come out. [z3] For the sleeping bags, [z3b] keep [z3c] the $40,000 that the store really sold. [z4] The water slide [z4b] [z4c] waits for next year. [z5] And the name [z5b] keeps [z5c] its four months. [z6] So out of $600,000, [z6b] [z6c] $160,000 is revenue, [z7] and [z7b] $440,000 comes out. [rq] Does that make sense? [n1] The third quarter had $2 million. [n2] The fourth was recorded at $2.5 million. [n3] Take out the $440,000, and it's [n3b] $2,060,000. [n4] That's up by [n4b] 3%, not 25%, and [ti2] it looks like the orders again.

## Fix the books (books)

```screen
# Start with __@ti1 the revenue__
journal December 31
- @j1 Dr __@j1b Revenue__ | 440,000
- @j2 Cr __@j2b Accounts receivable__ | 340,000
- @j3 Cr __@j3b* Contract liability__ | 100,000
text @j4 Tents, bags, and slide: __@j4b $80,000 + $60,000 + $200,000__
--- @gd
# Then __@ti2 bring the goods back__
journal December 31
- @i1 Dr __@i1b* Inventory__ | 204,000
- @i2 Cr __@i2b Cost of goods sold__ | 204,000
text @i3 The goods cost 60% of the price: __@i3b 60% of $340,000__
eq @i4 $440,000 | @i5 - $204,000 | @i6 = ((@i6+0.5 $236,000)) less income
```

Now fix the books. Start with [ti1] the revenue. [j1] Debit [j1b] revenue for the whole $440,000. [j4] The tents, the bags, and the slide were [j4b] billed too early, [j2] so $340,000 comes out of [j2b] receivables. [j3] But the clothing company has already paid, so its $100,000 is [j3b] a contract liability. [gd] Then [ti2] bring the goods back. The tents, the unsold bags, and the slide still belong to Black Bear. [i3] Say that they cost 60% of the price. [i3b] 60% of $340,000 is $204,000. [i1] So debit [i1b] inventory, [i2] and credit [i2b] cost of goods sold. The name had no goods, so it isn't in this one. [i4] In all, revenue falls by $440,000, [i5] the cost falls by $204,000, [i6] and income is $236,000 lower.

## Where people slip (slips)

```screen
# Three easy ways __@ti1=yellow to get it wrong__
buckets h=230
- @y1 ![canoe-rack] __@y1b=yellow* Take out everything__
  - @y1c The canoes // were fine
- @y2 ![sleeping-bags] __@y2b=yellow* Take out a whole sale__
  - @y2c Part of it // may be revenue
- @y3 ![warehouse] __@y3b=yellow* Stop at the revenue__
  - @y3c Inventory and cost // change, too
--- @rx
# Let the contract __@ti2 tell you which rule__
recap
- @r1 :warehouse: Still in your warehouse | @r1b __@r1c* Four tests__, all of them
- @r2 :store: In somebody else's store | @r2b Only __@r2c* what was sold__
- @r3 :clipboard-check: A test at the customer's place | @r3b __@r3c* Wait__ until it is accepted
- @r4 :badge-check: A name or a logo | @r4b __@r4c* Month by month__
```

There are three easy ways [ti1] to get this wrong. [y1] One is [y1b] to take out everything that the data flagged. [y1c] The canoes were flagged, and they were fine. [y2] Another is [y2b] to take out a whole sale [y2c] when part of it is revenue, like the bags and the name. [y3] And the third is [y3b] to stop at the revenue. [y3c] The goods come back, and the cost goes down with them. [rx] So let the contract [ti2] tell you which rule to use. [r1] If the goods are still in your warehouse, [r1b] use [r1c] the four tests, and they have to pass them all. [r2] If they're in somebody else's store, [r2b] count only [r2c] what was sold. [r3] If there's a test at the customer's place, [r3b] [r3c] wait until the customer accepts. [r4] And if it's a name or a logo, [r4b] it earns revenue [r4c] month by month.

## Where to go next (outro)

[links] So when a report flags a sale, don't fix it, and don't trust it. Open the contract first. [next] In the next video, a company pays its people with stock options. No cash goes out, and it still has a cost to record.
