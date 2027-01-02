---
number: 7.2
title: Goodwill later on: sell part // of the unit, or amortize it
subtitle: A slice that leaves, and a line that slopes down
bear: pie
voice: Tegan
spoken: shine
---

## A gain that shrank (hook)

```screen
# What happens to goodwill __@ti1* after the deal__?
cards h=240
- @a ![goodwill-goes-along] __@a1 You sell__ a part ;; Some goodwill goes along
- @b ![hourglass] __@b1 You amortize it__ ;; Private companies only
--- @tr
# Bear Co. __@ti2 sold its food trucks__
[left 38]
image coffeetruck 1:1 w=450
[right]
table The food trucks | Amount
- @p Sold for | __@p2 $500,000__
- @n Net assets on the books | __@n2 (360,000)__
- (total) @g The gain, at first | __@g2 $140,000__
--- @wh
# The income statement says __@wh1 $40,000__
stack max=140 Price, less net assets: $140,000
- @r green 40 __@r2 $40,000__ ;; Reported
- @m (hatch) 100 __@m2=yellow* $100,000__ ;; Where did it go?
```

You buy a business, and you put its goodwill on the books. So what happens to that goodwill [ti1] after the deal? [a] You may [a1] sell a part of the business, and some of the goodwill goes along. [b] Or, in a private company, [b1] you may amortize it. Let's start with a sale. [tr] Bear Co. owns a group of restaurants, and this year, it [ti2] sold its food trucks. [p] The buyer paid [p2] $500,000. [n] The trucks, the ovens, and everything that went with them, less what they owed, were on the books at [n2] $360,000. [g] So Bear made [g2] $140,000, right? That's what the manager thought. [wh] But then the income statement came out, and it says [wh1] [r] [r2] $40,000. Nobody made a mistake. [m] So where did the other [m2] $100,000 go? [title] In this video, we'll find it. We'll work out [slice entry] the slice of goodwill that leaves, [which] when there isn't one, and [cater] what it does to another sale. Then we'll [private] amortize goodwill, [life] change its life, and [fold] fold other assets into it.

## The slice that leaves (slice)

```screen
# The trucks were part of __@ti1 a reporting unit__
[left 38]
image goodwill-goes-along 1:1 w=450
[right]
list plain
- @u1 One unit: __@u1b the restaurants and the trucks__
- @u2 The unit has __@u2b goodwill__
- @u3 Sell a business out of it, // and __@u3b* some goodwill goes, too__
--- @cut
# __@ti2 How much__ of it goes?
stack max=2000 What the unit is worth: __@v3 $2,000,000__
- @v1 green 500 __@v1b $500,000__ ;; Trucks, __@v4* 25%__
- @v2 gray 1500 __@v2b $1,500,000__ ;; The restaurants that stay
stack @w max=400 Its goodwill: __@w0 $400,000__
- @w1 green 100 ((@w1b $100,000)) ;; Leaves
- @w2 gray 300 __@w2b $300,000__ ;; Stays
--- @fv
# Cut it by __@ti3* fair value__
buckets h=230
- @x1 ![price-tag] __@x1b Fair value__
  - @x2 What the trucks sold for
  - @x3 What the rest __@x3b is worth now__
- @y1 ![explains-books] __@y1b=yellow Carrying amount__
  - @y2 What the books say
  - @y3 __@y3b=yellow Not used for the cut__
--- @te
# Then test __@ti4* what stays__
[left 38]
image restaurant 1:1 w=450
[right]
list plain
- @z1 The unit just lost a big piece
- @z1b That is __@z1c a triggering event__
- @z2 So test the other __@z2b* $300,000__ // for impairment
```

The food trucks were never a company by themselves. They were in [ti1] a reporting unit, which is the level where goodwill is tested. [u1] This unit has [u1b] the restaurants and the trucks, [u2] and it has [u2b] goodwill. [u3] So when Bear sells a business out of it, [u3b] some of the goodwill has to go, too. [cut] [ti2] How much? Look at what things are worth. [v1] The trucks sold for [v1b] $500,000. [v2] The restaurants that Bear kept are worth [v2b] $1,500,000. [v3] Together, that's $2,000,000, so the trucks were [v4] 25% of the unit. [w] Now cut the goodwill in the same place. The unit has [w0] $400,000 of it. [w1] 25% is [w1b] $100,000, and that leaves with the trucks. [w2] The other [w2b] $300,000 stays with the restaurants. [fv] Notice what we used to make the cut. We used [ti3] fair value on both sides. [x1] [x1b] That's [x2] what the trucks sold for, [x3] and what the rest [x3b] is worth now. [y1] We didn't use [y1b] the carrying amounts, [y2] which are what the books say. [y3] An exam question may give you those, too, and they have [y3b] nothing to do with the cut. [te] One more step. Bear has to test [ti4] what stays. [z1] The unit just lost a big piece, [z1b] and that's [z1c] a triggering event. [z2] So the other [z2b] $300,000 gets an impairment test, right away.

## The entry (entry)

```screen
# So goodwill is __@ti1 part of the cost__
[left 62]
journal The sale
- @j1 Dr Cash | __@j1b 500,000__
- @j2 Cr Net assets sold | __@j2b 360,000__
- @j3 Cr Goodwill | __@j3b 100,000__
- @j4 Cr Gain on disposal | __@j4b* 40,000__
[right]
table Given up | Amount
- @k1 Net assets | 360,000
- @k2 Goodwill | 100,000
- (total) @k3 In all | __@k3b $460,000__
--- @why
# __@ti2 Why__ goodwill belongs in there
[left 38]
image coffeetruck 1:1 w=440
[right]
list plain
- @y1 Part of the old price was for // __@y1b everything working together__
- @y2 The trucks __@y2b earned money__ from that
text @y3 Leave goodwill out, and the gain // is __@y3b=yellow* $100,000 too high__
```

That's where the missing $100,000 went. Here's the entry. [j1] Bear gets [j1b] $500,000 in cash. [j2] The net assets come off the books at [j2b] $360,000. [j3] And [j3b] $100,000 of goodwill comes off with them. [k1] [k2] So [ti1] what Bear gave up [k3] was on the books at [k3b] $460,000. [j4] And the gain is [j4b] $40,000. [why] [ti2] Why does that make sense? [y1] When Bear bought these restaurants, part of the price was for the staff, the name, and [y1b] everything working together. [y2] The trucks [y2b] earned some of their money from that. [y3] So if you leave the goodwill out, the gain comes out [y3b] $100,000 too high. That's the most common mistake here.

## When nothing leaves, or all of it does (which)

```screen
# Two questions __@ti1 before you cut__
fork
- @q1 Is it __@q1b a business__? | @n1 No > No goodwill leaves
- @q2 Was it ever __@q2b part of the unit__? | @n2 No > It takes its own goodwill
- @e (end) It takes a share, by fair value
--- @wa
# A warehouse is __@ti2=yellow* not a business__
[left 38]
image warehouse 1:1 w=450
[right]
list plain
- @w1 It is in the unit
- @w2 But it is __@w2b one asset__
- @w3 Goodwill that leaves: __@w3b* none__
text @w4 Gain = price - __@w4b its own carrying amount__
--- @st
# A cafe that __@ti3 never joined in__
[left 38]
image cafe 1:1 w=450
[right]
list plain
- @s1 Bought last year, // with __@s1b $80,000__ of goodwill
- @s2 It kept __@s2b its own staff__ and suppliers
- @s3 The restaurants __@s3b got nothing__ out of it
- @s4 Goodwill that leaves: __@s4b* all $80,000__
```

You don't always cut a slice. Ask two questions [ti1] before you cut. [q1] Is the thing that you sold [q1b] a business? [n1] If not, no goodwill leaves. [q2] If it is a business, was it ever really [q2b] part of the unit? [n2] If not, it takes its own goodwill. [e] And if it was, it takes a share, by fair value. Let's try two. [wa] Say that Bear sells a warehouse. [w1] It's in the same unit, and the unit has goodwill. [w2] But a warehouse is [w2b] one asset. [ti2] It isn't a business. [w3] So [w3b] no goodwill leaves with it. [w4] The gain is just the price, less [w4b] what the warehouse was on the books for. [st] Now say that Bear bought a small cafe last year. [s1] The deal came with [s1b] $80,000 of goodwill, and Bear put that in the restaurant unit. [s2] But the cafe kept [s2b] its own staff and its own suppliers. [ti3] Nothing was ever combined. This year, Bear sells it. [s3] The restaurants [s3b] never got any use out of that goodwill. [s4] So [s4b] all $80,000 goes with the cafe, and you don't need a percentage.

## A gain that turns into a loss (cater)

```screen
# Next, Bear Co. sells __@ti1 its catering business__
[left 38]
image waiter 1:1 w=460
[right]
table The facts | Amount
- @f1 Price for catering | __@f1b $450,000__
- @f2 Its net assets on the books | __@f2b $400,000__
- @f3 What it keeps is worth | __@f3b $1,050,000__
- @f4 Goodwill in the unit | __@f4b $300,000__
--- @pc
# First, __@ti2 the percentage__
stack max=1500 The whole unit: __@s3b $1,500,000__
- @s1 green 450 $450,000 ;; Catering, sold
- @s2 gray 1050 $1,050,000 ;; What stays
eq @s4 $450,000 | @s5 ÷ $1,500,000 | @s6 = ((@s6b 30%))
list plain
- @s7 Divide by __@s7b* the whole unit__
- @s8 __@s8b=yellow Not by what is left__: $450,000 ÷ $1,050,000 is __@s9=yellow about 43%__
--- @done
# It looked like a gain, but __@ti3 it is a loss__
bridge h=420 $
- @a1 (start) Price | 450000
- @a2 Net assets | -400000
- @a3 30% of // goodwill | -90000
- @a4 (total) Loss | -40000
text @a5 Without goodwill, it looked like __@a5b a gain of $50,000__
```

Here's one where the goodwill changes the answer completely. A year later, Bear sells [ti1] its catering business. [f1] The price is [f1b] $450,000. [f2] Its net assets are on the books at [f2b] $400,000. [f3] What Bear keeps is worth [f3b] $1,050,000, [f4] and the unit still has [f4b] $300,000 of goodwill. [pc] You need [ti2] the percentage first. [s1] Take the $450,000 that was sold, [s2] and add the $1,050,000 that stays. So the whole unit was worth [s3b] $1,500,000. [s4] Catering was $450,000 [s5] of that, [s6] and that's [s6b] 30%. [s7] Divide by [s7b] the whole unit, [s8] and [s8b] not by what's left. That would give you [s9] about 43%, and it's an easy mistake to make. [done] Now work out the result. [a1] Start with the price, $450,000. [a2] Take off the net assets, $400,000. [a5] Up to here, it looks like [a5b] a gain of $50,000. [a3] But 30% of the goodwill goes, too, and that's $90,000. [a4] So Bear [ti3] lost $40,000 on this deal.

## A private company can amortize it (private)

```screen
# __@ti1 A private company__ has a choice
[left 38]
image company-handover-deal 1:1 w=460
[right]
big @g1 Grizzly Inc. buys a company
list plain
- @g2 Goodwill: __@g2b $480,000__
- @g3 A public company ;; Test it, and __@g3b never amortize it__
- @g4 A private company ;; The same, or __@g4b* amortize it__
--- @sl
# __@ti3 Straight down__, over 10 years
[left 62]
chart h=560 x=0..10 y=0..480000:120000 $ xt="0 Bought, 5 Year 5, 10 Year 10"
- @pub line gray 0,480000 10,480000 at=6.2,440000 ;; Public company
- @pri line green 0,480000 10,0 at=4.6,300000 ;; Grizzly Inc.
[right]
big @j0 10 years, or less
journal Each year
- @j1 Dr Amortization | __@j1b 48,000__
- @j2 Cr Goodwill | __@j2b 48,000__
--- @rules
# It also __@ti2* tests less often__
table | Public company | Private, by choice
- @r1 __@r1a Amortize?__ | @r1b No | @r1c __@r1d* 10 years or less__
- @r2 __@r2a When to test__ | @r2b Every year, or // a triggering event | @r2c __@r2d* Only after a // triggering event__
- @r3 __@r3a What to test__ | @r3b The unit | @r3c The unit, or // __@r3d the whole company__
- @r4 __@r4a The loss__ | @r4b The gap, // up to goodwill | @r4c __@r4d The same__
```

So a sale is one way for goodwill to leave. Here's another. [g1] Say that Grizzly Inc. buys a company, [g2] and the deal comes with [g2b] $480,000 of goodwill. [g3] A public company would test that goodwill, and [g3b] never amortize it. [g4] But Grizzly is [ti1] a private company, so it has a choice. It may [g4b] amortize it. A not-for-profit may do that, too. [sl] [pub] On a public company's books, the goodwill stays at $480,000 until something goes wrong. [pri] On Grizzly's books, it goes [ti3] straight down, [j0] over 10 years. Grizzly can use less if it can show that a shorter life fits better, but it can never use more. [j1] So each year, it debits amortization expense for [j1b] $48,000, [j2] and [j2b] credits goodwill. [rules] [r1] That's [r1a] the first difference. [r1b] A public company doesn't amortize goodwill, [r1c] and Grizzly does, over [r1d] 10 years or less. [r2] The second one is [r2a] when you test. [r2b] A public company tests every year, no matter what. [r2c] Grizzly tests [ti2] [r2d] only after a triggering event, which is a sign that something's wrong. [r3] Then, [r3a] what do you test? [r3b] A public company tests the unit. [r3c] Grizzly may test [r3d] the whole company at once. [r4] And [r4a] the loss [r4b] is the gap between carrying amount and fair value, up to the goodwill, [r4c] and that's [r4d] the same for both.

## The life can change (life)

```screen
# After 3 years, things __@ti1 look worse__
[left 38]
image hourglass 1:1 w=440
[right]
table Grizzly Inc.'s goodwill | Amount
- @a1 At the start | __@a1b $480,000__
- @a2 3 years × $48,000 | __@a2b (144,000)__
- (total) @a3 What is left | __@a3b $336,000__
--- @nw
# Spread __@ti2 what is left__ over the new life
columns h=440 $
- @y1 gray Years 1 to 3 // (each year) | 48000
- @y2 green Years 4 to 7 // (each year) | ((@y2b 84000))
list plain
- @y3 New life: __@y3b 4 more years__
- @y4 Years 1 to 3 __@y4b* stay as they were__
--- @lim
# It can get longer, __@ti3=yellow but not past 10__
stack max=10 Years, in all
- @l1 gray 3 __@l1b 3 years__ ;; Already used
- @l2 green 7 __@l2b* 7 years__ ;; The most that is left
text @l3 Each deal's goodwill has __@l3b its own 10 years__
```

What if Grizzly picked the wrong life? It can change it. Say that three years go by, and the business it bought [ti1] is losing customers fast. [a1] The goodwill started at [a1b] $480,000. [a2] Three years of amortization took off [a2b] $144,000. [a3] So [a3b] $336,000 is left. [nw] Now Grizzly thinks that it has only [y3] [y3b] four more years. So it spreads [ti2] what's left over those four. [y1] The expense was $48,000 a year, [y2] and now it's [y2b] $84,000. [y4] The first three years [y4b] stay as they were, because this is a change in estimate. [lim] The life can get longer, too, [ti3] but there's a limit. It's 10 years in all. [l1] Grizzly has already used [l1b] three, [l2] so [l2b] seven more is the most it could pick. [l3] And if it buys another company, that goodwill gets [l3b] its own 10 years.

## Fold other assets in (fold)

```screen
# __@ti0 A second choice__: __@ti1 fewer assets to value__
cards h=230
- @c1 ![contract] __@c1b Customer contracts__ ;; That it can't sell alone
- @c2 ![handshake] __@c2b A noncompete agreement__ ;; The old owner stays // out of the market
- @c3 ![customer-cards] __@c3b=yellow A customer list__ ;; It could sell this, // so it stays apart
--- @fo
# They go __@ti2 into goodwill__
table What Grizzly Inc. bought | Kept apart | Folded in
- @t1 Equipment and the rest | $400,000 | $400,000
- @t2 Customer list | 100,000 | @t2b __@t2c 100,000__
- @t3 Contracts | 90,000 | @t3b __@t3c -__
- @t4 Noncompete agreement | 30,000 | @t4b __@t4c -__
- (total) @t5 Goodwill | __@t5a $480,000__ | @t5b ((@t5c $600,000))
--- @link
# The second choice __@ti3* needs the first__
tree
- @k0 Does it amortize goodwill?
  - @k1 No ;; @k1b It must keep // __@k1c the intangibles apart__
  - @k2 Yes
    - @k3 It keeps them apart
    - @k4 __@k4b Or it folds them in__
```

There's [ti0] a second choice, and it's easy to mix up with the first. A private company can have [ti1] fewer assets to value. That helps, because every valuation costs money. [c1] Some [c1b] customer contracts can't be sold apart from the business, so they can go into goodwill. [c2] So can [c2b] a noncompete agreement, which is the old owner's promise to stay out of the market. [c3] But look at [c3b] the customer list. Grizzly could sell that by itself, so it has to stay apart. [fo] Here's what that does. [t1] [t2] The equipment and [t2b] [t2c] the list don't change. [t3] The contracts, [t3b] [t3c] $90,000, [t4] and the noncompete, [t4b] [t4c] $30,000, go [ti2] into goodwill. [t5] So instead of [t5a] $480,000 of goodwill, [t5b] Grizzly has [t5c] $600,000. [link] But the second choice [ti3] needs the first. [k0] Does Grizzly amortize goodwill? [k1] If it doesn't, [k1b] it has to keep [k1c] the intangibles apart. Otherwise, they'd sit in goodwill, and nobody would ever amortize them. [k2] If it does amortize, [k3] it can still keep them apart, [k4] or [k4b] it can fold them in.

## Before you answer (recap)

```screen
# __@ti1 Goodwill later on__
recap
- @k1 :scissors: Sell a business from the unit | @k1b A share, __@k1c* by fair value__
- @k2 :warehouse: Sell just an asset | @k2b __@k2c* None__
- @k3 :store: It never joined the unit | @k3b __@k3c* Its own goodwill__, all of it
- @k4 :trending-down: A private company | @k4b It may amortize, over __@k4c* 10 years or less__
- @k5 :merge: Folding in intangibles | @k5b Only __@k5c* if it amortizes__
```

So that's [ti1] goodwill later on. [k1] When you sell a business out of a unit, [k1b] it takes a share of the goodwill, [k1c] by fair value. [k2] An asset that isn't a business [k2b] takes [k2c] none. [k3] A business that never really joined the unit [k3b] takes [k3c] its own. [k4] A private company [k4b] may amortize goodwill, over [k4c] 10 years or less. [k5] And it can fold in some intangibles, [k5b] but only [k5c] if it amortizes.

## Where to go next (outro)

[links] So when somebody shows you a gain on selling a business, ask what happened to the goodwill. [next] In the next video, a company builds its own software, and we'll take the invoices one at a time to see which ones become an asset. [date] Take your time.
