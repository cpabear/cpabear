---
number: 8.2
title: Three clauses // that move revenue
subtitle: A rebate, an acceptance test, and a bonus
bear: dancing
voice: Tegan
spoken: shine
links: Revenue Recognition: the chapter, its practice questions, and a simulation
---

## Half again as many freezers (hook)

```screen
# A clause can change __@ti1 how much revenue, or when__
[left 38]
image contract 1:1 w=460
[right]
big @f1 The sales say __@f1b one thing__
text @f2 The revenue says __@f2b=yellow something else__
text @f3 And __@f3b* both can be right__
--- @dc
# 50% more freezers, but only __@ti2=yellow 15% more revenue__
[left 38]
image frozen-desserts 1:1 w=440
[right]
table Sold to Koala Inc. | Quarter 2 | Quarter 3
- @u Freezers | 200 | __@u2 300__
- @r Revenue | $200,000 | __@r2 $230,000__
text @n1 Nothing came back, and the invoice price __@n1b was still $1,000__
```

Some clauses in a contract [ti1] change how much revenue you record, or when you record it. [f1] So the sales can say [f1b] one thing, [f2] and the revenue can say [f2b] something else. [f3] And [f3b] they can both be right. [dc] Here's an example. Polar sells ice cream freezers to Koala, a chain of grocery stores. [u] In the third quarter, it sold [u2] 300 of them, and that's 50% more than the quarter before. [r] But its revenue went up [ti2] by only 15%, [r2] to $230,000. [n1] Nobody sent anything back, and the price on the invoice [n1b] was still $1,000. So where did the rest of it go? [title] It's in the contract. In this video, we'll read three clauses that move revenue. The first one is [rebate] a rebate. We'll see what happens [catch] when the estimate changes, [year] and how the year ends. Then we'll look at [names] other clauses that work the same way. The second one is [accept] a test that the goods have to pass. And the third one is [bonus] a bonus, [later] and the day when it's safe to count it.

## The rebate (rebate)

```screen
# The first clause __@ti1 changes the price later__
[left 38]
image supermarket 1:1 w=460
[right]
doc Supply agreement ;; Polar Inc. and Koala Inc., Year 1
- @p Price of a freezer | $1,000
- @over More than 1,000 in the year | $900
- (hl@every+0.5) @every That price is for | All of them
--- @es
# So Polar Inc. has to __@ti2 estimate its own price__
table Quarter | Freezers | Price | Revenue
- @q1 First | 200 | @q1b $1,000 | @q1c __@q1d $200,000__
- @q2 Second | 200 | $1,000 | __@q2b $200,000__
text @g1 At that rate: __@g1b 800 in the year__
text @g2 So __@g2b* no rebate__ is expected
```

The first clause [ti1] changes the price later. [p] Polar sells a freezer for $1,000. [over] But if Koala buys more than 1,000 of them this year, the price drops to $900. [every] And it drops for every one of them, even the ones from January. [es] So in January, Polar doesn't really know its price. It has to [ti2] estimate it. [q1] In the first quarter, Koala buys 200. [g1] At that rate, it'll buy [g1b] 800 by December, [g2] so Polar doesn't expect [g2b] to owe a rebate. [q1b] It uses the full price, $1,000, [q1c] and that's [q1d] $200,000 of revenue. [q2] The second quarter goes the same way, [q2b] with another $200,000.

## When the estimate changes (catch)

```screen
# In July, __@ti1 the estimate changes__
[left 42]
image three-storefronts 1:1 w=540
[right]
big @j1 Koala Inc. buys __@j1b more stores__
list plain
- @j2 Now it will need __@j2b well over 1,000__ freezers
- @j3 So the price of each one is __@j3b* $900__
--- @br
# The third quarter __@ti2 fixes the first two__
[left 62]
bridge h=400 $
- @b1 (start) 300 at $900 | 270000
- @b2 First 400 | -40000
- @b3 (total) Quarter 3 | 230000
[right]
eq @c1 400 freezers | @c2 × $100 | @c3 = ((@c3+0.4=black $40,000))
text @c4 Recorded at $1,000, __@c4b now expected at $900__
text @b3 Quarter 2 was $200,000, // so this is __@c5* 15% more__
--- @al
# Leave the first two quarters __@ti3 as they were__
columns h=380 $ max=280000
- @a1 gray Quarter 1 | 200000
- @a1 gray Quarter 2 | 200000
- @a2 green Quarter 3 | 230000
text @a3 The old estimate was reasonable __@a3b* with the facts at the time__
--- @en
# Bill $1,000 each, and __@ti4 set the rebate aside__
journal Quarter 3
- @ar Dr __@arb Accounts receivable__ | 300,000
- @rev Cr __@revb Sales revenue__ | 230,000
- @ref Cr __@refb* Refund liability__ | 70,000
text @rx 700 freezers so far, __@rxb at $100 each__
```

Then in July, [ti1] that changes. [j1] Koala buys [j1b] another chain of stores. [j2] Now it'll need a lot more freezers, and Polar expects it to go [j2b] well over 1,000. [j3] So the price of each one is [j3b] $900. [br] Koala takes 300 in the third quarter. [b1] At $900 each, that's $270,000. [c1] But what about the first 400? [c4] Polar recorded $1,000 for each of them, [c4b] and now it expects to keep only $900. [c2] That's $100 too much on every one, [c3] or $40,000. [b2] And it comes out now, [ti2] in the third quarter. [b3] That leaves $230,000, [c5] so there's your 15%. [al] Look at what Polar didn't do. [a1] It left the first two quarters [ti3] as they were. [a3] The estimate was reasonable, [a3b] with the facts that Polar had at the time. [a2] So the whole change goes in the quarter when the estimate changed. [en] Here's the entry. The invoices still say $1,000, [ar] so [arb] receivables go up by the full $300,000. [rev] [revb] Revenue is the $230,000. [ref] And the other $70,000 is [refb] a refund liability, [ti4] because Polar expects to give it back. [rx] That's 700 freezers so far, [rxb] at $100 each.

## The end of the year (year)

```screen
# In the fourth quarter, __@ti1 nothing is left to fix__
journal Quarter 4
- @d1 Dr Accounts receivable | 500,000
- @d2 Cr __@d2b Sales revenue__ | 450,000
- @d3 Cr Refund liability | 50,000
text @d4 500 more freezers, __@d4b at $900 each__
--- @pr
# Now check __@ti2 the whole year__
table Quarter | Freezers | Revenue
- @e1 First | 200 | $200,000
- @e1 Second | 200 | 200,000
- @e1 Third | 300 | 230,000
- @e1 Fourth | 500 | 450,000
- (total) @e2 Year | 1,200 | ((@e2b $1,080,000))
text @e3 1,200 at $900: __@e3b* the same amount__
--- @st
# Then the customer __@ti4 gets its money back__
[left 62]
journal After December 31
- @i1 Dr __@i1b Refund liability__ | 120,000
- @i2 Cr __@i2b Accounts receivable__ | 120,000
text @i3 1,200 freezers, __@i3b at $100 each__
text @i4 Revenue __@i4b does not change__
[right]
image money-back 1:1 w=420
--- @ow
# It can also go __@ti3 the other way__
[left 38]
image signpost 1:1 w=440
[right]
table If a rebate was expected from the start | Revenue
- @o1 First 400, at $900 | __@o1b $360,000__
- @o2 Then the customer cuts back: $100 more each | __@o2b* + $40,000__
```

In the fourth quarter, [ti1] there's nothing left to fix. [d4] Koala takes 500 more, [d4b] at $900, [d2] so [d2b] revenue is $450,000. [d1] Polar bills $500,000, [d3] and the other $50,000 joins the refund liability. [pr] Now check [ti2] the whole year. [e1] Add up the four quarters, [e2] and you get [e2b] $1,080,000. [e3] And 1,200 freezers at $900 is [e3b] exactly the same. The catch-up got Polar to the right place. [st] After the year ends, [ti4] Koala gets its money back. [i3] That's $100 [i3b] for each of the 1,200 freezers. [i1] The [i1b] refund liability goes away, [i2] and Koala [i2b] owes $120,000 less. [i4] But revenue [i4b] doesn't change, because Polar took this out already. [ow] It can go [ti3] the other way, too. [o1] Say that Polar had expected a rebate from the start. Then the first 400 would be at $900, for [o1b] $360,000. [o2] If Koala cuts back in July, every one of them is worth $100 more. So the third quarter gets [o2b] an extra $40,000 of revenue.

## Other clauses like it (names)

```screen
# Other clauses can __@ti1 lower the price, too__
buckets h=230
- @n1 ![calendar] __@n1b* A late penalty__
  - @n1c Money off, // if delivery is late
- @n2 ![price-tag] __@n2b* A price match__
  - @n2c Money back, // if the price drops
- @n3 ![january-returns] __@n3b* A right to return__
  - @n3c All of the money back
text @n4 Record only what you __@n4b expect to keep__
--- @lp
# A late penalty comes off __@ti2 from the start__
table One display case | Amount
- @y1 Price | __@y1b $50,000__
- @y2 Two weeks late, at $2,000 a week | (4,000)
- (double) @y3 Price to use | ((@y3b $46,000))
```

Other clauses [ti1] can lower the price, too, and they work the same way. [n1] With [n1b] a late penalty, [n1c] some money comes off if the seller delivers late. [n2] With [n2b] a price match, [n2c] some money goes back if the price drops. [n3] And with [n3b] a right to return, [n3c] all of it can go back. In each one, you don't know the price yet. [n4] So estimate it, and record only what you [n4b] expect to keep. [lp] Here's a small one. [y1] Polar sells a display case for [y1b] $50,000, and it has to take off $2,000 for each week that it's late. [y2] If it expects to be two weeks late, that's $4,000. [ti2] So from the start, [y3] the price is [y3b] $46,000.

## The acceptance test (accept)

```screen
# The second clause says __@ti1 the customer can test the goods__
[left 38]
image goods-received 1:1 w=460
[right]
big @a0 Does the seller have to wait?
text @a1 Ask: __@a1b* could the seller run the test first__, before it ships?
--- @tb
# One test is __@ti2 only a formality__
table What the customer tests | Seller can do it first? | Revenue
- @f Freezers: size and weight | @f1 __@f1b Yes__ | @f2 __@f2b* When control passes__
- @c Cold room: five days in the customer's building | @c1 __@c1b=yellow No__ | @c2 __@c2b* Only when accepted__
--- @tl
# The same truck, but __@ti3 two different years__
timeline 0..40 pad=90
- @s1 5 __@s1b December 20__ ;; Polar Inc. ships both
- @s2 16 December 31 ;; Year-end
- @s3 26 __@s3b January 10__ ;; Cold room accepted
- @s4 span green 5..16 Freezers: Year 1
- @s5 span gray 26..40 Cold room: Year 2
--- @gt
# Goods on trial are __@ti4 not sold yet__
[left 38]
image ice-cream-machine 1:1 w=420
[right]
big @g1 The customer __@g1b=yellow has not promised to pay__
text @g2 There is a sale when:
list plain
- @g3 it __@g3b accepts the goods__, or
- @g4 __@g4b the trial ends__
```

The second clause says that [ti1] the customer can test the goods, and send back whatever doesn't pass. [a0] So does the seller have to wait? [a1] Ask one question. [a1b] Could the seller run that test first, before it ships? [tb] Say that Polar sells Koala two things. [f] For the freezers, the test is size and weight. [f1] Polar can measure those in its own plant, [f1b] so it already knows that they pass. The acceptance is [ti2] only a formality, [f2] and Polar records the revenue [f2b] when control passes. [c] The other one is a cold room. It has to stay below zero for five days in Koala's building, with people going in and out. [c1] Polar [c1b] can't test that at home. [c2] So Koala doesn't have control [c2b] until it accepts. [tl] Now put them on the same truck. [s1] They both leave on [s1b] December 20, [s2] and the year ends on December 31. [s4] The freezers are Year 1 revenue. [s3] But Koala accepts the cold room on [s3b] January 10, [s5] so that's Year 2. [ti3] It's one truck, and two different years. [gt] What about goods that go out [ti4] on trial? It's the same idea. [g1] The customer [g1b] hasn't promised to pay for them. [g2] So there's no sale [g3] until it [g3b] accepts them, [g4] or [g4b] the trial ends.

## The bonus (bonus)

```screen
# The third clause is __@ti1 a bonus__
[left 38]
image power-button 1:1 w=440
[right]
doc Cold room agreement ;; Polar Inc. and Koala Inc.
- @h1 Cold room | January, Year 2
- @h2 Service | Years 2 and 3
- (hl@h3+0.6) @h3 Bonus for power saved | Up to $80,000
text @h4 Can it go in the price __@h4b on day one__?
--- @cs
# A bonus counts only if it will __@ti2* probably stay__
buckets h=210
- @k1 ![what-if-weather] __@k1b* Out of your control__
  - @k1c The weather, and // the price of power
- @k2 ![hourglass] __@k2b* A long wait__
  - @k2c Two years
- @k3 ![shrug] __@k3b* Little experience__
  - @k3c The first contract // of this kind
- @k4 ![coins] __@k4b* A wide range__
  - @k4c From $0 to $80,000
text @zero In the price on day one: __@zero+0.5* $0__
```

The third clause is [ti1] a bonus. [h1] Koala buys that cold room [h2] together with two years of service. [h3] And it'll pay Polar up to $80,000 more, depending on how much it saves on power. [h4] Polar would love to put that in the price [h4b] on day one. [cs] But the constraint says that a bonus counts only if it will [ti2] probably stay. You can't be likely to take back a significant part of it later. So look for four warning signs. [k1] One, it's [k1b] out of your control, [k1c] like the weather, or the price of power. [k2] Two, there's [k2b] a long wait to find out. [k2c] Here, it's two years. [k3] Three, you have [k3b] little experience, [k3c] because this is your first contract of this kind. [k4] And four, there's [k4b] a wide range of amounts, [k4c] from nothing to $80,000. Polar has all four. [zero] So on day one, it counts nothing.

## When the bonus goes in (later)

```screen
# A year later, part of it __@ti1 is safe__
[left 38]
image open-gate 1:1 w=440
[right]
big @l1 End of Year 2: __@l1b* $40,000 is safe__
text @l2 The savings depend on __@l2b the cold room and the service__
text @l3 So __@l3b both get a part__
--- @sp
# Split it with __@ti2 the shares from day one__
table | Share | Of the $40,000
- @m1 Cold room | @m1b __@m1c 75%__ | @m3 __@m3b $30,000__
- @m2 Service | @m2b __@m2c 25%__ | @m4 __@m4b 10,000__
text @m5 Prices changed since then? __@m5b=yellow* Leave the shares alone__
--- @yr
# What is __@ti3 already done__ is revenue now
table | Year 2 | Year 3
- @n1 Cold room: delivered | __@n1b $30,000__ |
- @n2 Service: one of two years | __@n2b 5,000__ | @n3 __@n3b $5,000__
- (total) @n4 Bonus in revenue | ((@n4b $35,000)) | $5,000
--- @on
# What did __@ti4 the bonus depend on__?
cards h=250 =|
- @v1 ![power-button] On both promises ;; __@v1b Both get a part__
- @v2 ![warehouse] On the cold room alone ;; __@v2b* The cold room gets it all__
```

A year later, things look different. [l1] By the end of Year 2, Polar has a full year of power bills, and it decides that [l1b] $40,000 of the bonus [ti1] is safe. So how much of that is revenue now? [l2] The savings depend on [l2b] the cold room and on the service, [l3] so [l3b] they both get a part. [sp] Use [ti2] the shares from day one. [m1] The cold room [m1b] was [m1c] 75% of the price, [m2] and the service [m2b] was [m2c] 25%. [m3] So the cold room gets [m3b] $30,000, [m4] and the service gets [m4b] $10,000. [m5] You may read that Polar charges different prices by now. [m5b] Leave the shares alone. They were set on day one, and they stay that way. [yr] Now ask what's [ti3] already done. [n1] The cold room has been delivered, so [n1b] all $30,000 is revenue today. [n2] One of the two years of service is over, so that's [n2b] $5,000 now, [n3] and [n3b] $5,000 in Year 3. [n4] Year 2 gets [n4b] $35,000. [on] Just check [ti4] what the bonus depends on. [v1] Here, it was both promises, [v1b] so both got a part. [v2] If it depended on the cold room alone, [v2b] the cold room would get all of it.

## Three questions (recap)

```screen
# Ask __@ti1 one question__ for each clause
buckets h=210
- @r1 ![price-tag] A rebate on every unit
  - @r1a __@r1b* What do you expect now?__
  - @r1c If it changed, // catch up this quarter
- @r2 ![goods-received] An acceptance test
  - @r2a __@r2b* Could you test it first?__
  - @r2c If not, wait // for the customer
- @r3 ![power-button] A bonus
  - @r3a __@r3b* Will it probably stay?__
  - @r3c If not, leave it out, // and look again
```

So when you find one of these clauses, [ti1] ask its question. [r1] For a rebate that reaches back to every unit, [r1a] ask [r1b] what you expect now. [r1c] If that has changed, catch up in the same quarter. [r2] For an acceptance test, [r2a] ask [r2b] if the seller could run it first. [r2c] If it couldn't, wait for the customer. [r3] And for a bonus, [r3a] ask [r3b] if it'll probably stay. [r3c] If you can't say yes, leave it out, and look again next time.

## Where to go next (outro)

[links] So the next time that revenue doesn't move the way the sales did, read the contract before you look for a mistake. [next] In the next video, we'll start from the other end. All we'll have is the data, and there's a mistake in it.
