---
number: 12.9
title: One building, // every layer of gain
subtitle: Three layers, and the losses that bite into them
bear: chart
voice: Brendon
spoken: shine
links: Gains and Losses on Asset Disposition: the chapter, practice questions, and a simulation
---

## A gain with layers (hook)

```screen
# A gain on a building __@ti1 comes in layers__
[left 40]
image layer-cake 1:1 w=500
[right]
list plain
- @l1 Top: __@l1b the usual long-term rates__
- @l2 Middle: __@l2b taxed at 25% or less__
- @l3 Bottom: __@l3b ordinary income__
text @l4 It is one sale, // and __@l4b* three different taxes__
--- @av
# Then other losses __@ti2 take a bite__
[left 40]
image warehouse 1:1 w=500
[right]
table In Avery's year | Amount
- @a1 Gain on a warehouse | ((@a1b=black $300,000))
- @a2 Loss on a parking lot | ((@a2b=black (40,000)))
- @a3 Old business losses | ((@a3b=black (50,000)))
- @a4 Loss on shares | ((@a4b=black (20,000)))
text @a5 Which layer does __@a5b* each one__ come out of?
```

When you sell a building that your business used, the gain [ti1] comes in layers, like a cake. [l1] The top layer gets [l1b] the usual long-term rates, which are the low ones. [l2] The middle layer is taxed at [l2b] 25% or less. [l3] And at the bottom, there may be some [l3b] ordinary income. [l4] So it's one sale, but there can be [l4b] three different taxes on it. [av] Then other losses come along, and each one [ti2] takes a bite. Avery has all of them in the same year. [a1] She has a gain of [a1b] $300,000 on a warehouse. [a2] She loses [a2b] $40,000 on a parking lot. [a3] She has [a3b] $50,000 of old losses, [a4] and she loses [a4b] $20,000 on some shares. [a5] Which layer does [a5b] each of them come out of? It isn't always the same one, and it changes her tax. [title] In this video, we'll [find] find the layers. Then we'll take the bites, one at a time: [land] the parking lot, [past] the old losses, and [stock] the shares. After that, we'll see what's different [company] when a corporation owns the building, [split] or when partners do. And last, we'll [sum] work out the tax.

## Three layers in one warehouse (find)

```screen
# Start with __@ti1 the whole gain__
[left 40]
image warehouse 1:1 w=500
[right]
table Avery's warehouse | Amount
- @c Cost, without the land | ((@c1=black $640,000))
- @d Depreciation | ((@d1=black (200,000)))
- (total) @b Her basis | ((@b1=black $440,000))
- @p The price | ((@p1=black $740,000))
- (total) @g Her gain | ((@g1* $300,000))
--- @ex
# Did she deduct __@ti2 faster than straight-line__?
[left 40]
image inside-walls 1:1 w=500
[right]
list plain
- @y1 Most buildings __@y1b only get straight-line__
- @y2 Then there is __@y2b=yellow no bottom layer__
- @y3 But Avery redid the inside, // and took __@y3b* bonus depreciation__ on it
--- @xt
# So she has __@ti4 a bottom layer__
table Her depreciation | Amount
- @x1 What she deducted | ((@x1b=black $200,000))
- @x2 With straight-line alone | ((@x2b=black (170,000)))
- (total) @x3 The extra | ((@x3b $30,000))
text @x4 The extra is __@x4b* ordinary income__
text @x5 The rule is __@x5b Section 1250 recapture__
--- @cake
# Now __@ti3 stack the layers__
svg h=560
<column x="480" y="453.5" width="230" height="42.5" class="dark" data-at="o0" />
<text data-at="o0" x="740" y="487.75" font-weight="500">$30,000</text>
<column x="480" y="190" width="230" height="259.5" class="gray" data-at="m0" />
<text data-at="m0" x="740" y="332.75" font-weight="500" ring="m1">$170,000</text>
<column x="480" y="35" width="230" height="151" class="green" data-at="t0" />
<text data-at="t0" x="740" y="123.5" font-weight="500" ring="t1">$100,000</text>
<text data-at="o0" x="450" y="488" text-anchor="end" class="ax">Ordinary income</text>
<text data-at="m2" x="450" y="289" text-anchor="end" class="ax" hl="m2b">25% or less</text>
<text data-at="m3" x="450" y="333" text-anchor="end" class="ax" hl="m3b">Unrecaptured</text>
<text data-at="m3" x="450" y="377" text-anchor="end" class="ax" hl="m3b">Section 1250 gain</text>
<text data-at="t2" x="450" y="102" text-anchor="end" class="ax" hl="t2b">Usual long-term rates</text>
<text data-at="t3" x="450" y="146" text-anchor="end" class="ax" hl="t3b">0, 15, or 20%</text>
<text data-at="o0" x="930" y="488" class="ax">The extra depreciation</text>
<text data-at="m0" x="930" y="311" class="ax">The rest of</text>
<text data-at="m0" x="930" y="355" class="ax">the depreciation</text>
<text data-at="t0" x="930" y="124" class="ax">Above what she paid</text>
```

Start with [ti1] the whole gain. [c] Avery paid [c1] $640,000 for the warehouse, and we'll leave out the land under it. [d] She's deducted [d1] $200,000 of depreciation, [b] so her basis is [b1] $440,000. [p] She sells it for [p1] $740,000, [g] and her gain is [g1] $300,000. [ex] Now we'll cut it into layers, from the bottom up. For the bottom one, ask if she deducted [ti2] faster than straight-line. [y1] Most buildings [y1b] only get straight-line, so nothing was fast about it, [y2] and then there's [y2b] no bottom layer. [y3] But Avery once redid the inside, and she took [y3b] bonus depreciation on that work, so she deducted it right away. [xt] So she does have [ti4] a bottom layer. How big is it? [x1] In all, she's deducted [x1b] $200,000. [x2] With straight-line, it would've been [x2b] $170,000. [x3] The extra is [x3b] $30,000, [x4] and that's [x4b] ordinary income. [x5] It's called [x5b] {Section 1250|Section twelve-fifty} recapture. [cake] So let's [ti3] stack them up. [o0] There's the $30,000. [m0] The middle layer is the rest of the depreciation, [m1] $170,000. [m2] It's taxed at [m2b] 25% or less, [m3] and the forms call it [m3b] unrecaptured {Section 1250|Section twelve-fifty} gain. [t0] The top layer is the part above what she paid. That's [t1] $100,000, [t2] and it gets the [t2b] usual long-term rates. [t3] For her, that's [t3b] 0, 15, or 20%, depending on her income.

## The parking lot (land)

```screen
# The first bite is __@ti1 a parking lot__
[left 40]
image parking-lot 1:1 w=500
[right]
table Section 1231, this year | Amount
- @w __@w2 The middle and top layers__ | ((@w1=black $270,000))
- @l Parking lot, sold at a loss | ((@l1=black (40,000)))
- (total) @n Net gain | ((@n1* $230,000))
text @bo The bottom layer __@bo1 stays as it is__
--- @lim
# The middle layer has __@ti4 a limit__
[left 40]
image min-max-gate 1:1 w=500
[right]
list plain
- @m1 It can't be bigger // than the __@m1b* net Section 1231 gain__
- @m2 The net gain is __@m2b $230,000__
- @m3 The middle is $170,000, // so __@m3b it still fits__
--- @cut
# So the loss comes off __@ti2 the top__
svg h=560
<column x="340" y="453.5" width="210" height="42.5" class="dark" />
<text x="580" y="487.75" font-weight="500">$30,000</text>
<text class="ax" x="310" y="487.75" text-anchor="end">Ordinary</text>
<column x="340" y="190" width="210" height="259.5" class="gray" />
<text x="580" y="332.75" font-weight="500">$170,000</text>
<text class="ax" x="310" y="332.75" text-anchor="end">25% or less</text>
<column x="340" y="35" width="210" height="151" class="green" />
<text x="580" y="123.5" font-weight="500">$100,000</text>
<text class="ax" x="310" y="123.5" text-anchor="end">Usual rates</text>
<column x="960" y="453.5" width="210" height="42.5" class="dark" data-at="af" />
<text data-at="af" x="1200" y="487.75" font-weight="500">$30,000</text>
<column x="960" y="190" width="210" height="259.5" class="gray" data-at="af" />
<text data-at="af" x="1200" y="332.75" font-weight="500" ring="a1">$170,000</text>
<column x="960" y="97" width="210" height="89" class="green" data-at="af" />
<text data-at="af" x="1200" y="154.5" font-weight="500" ring="a3">$60,000</text>
<rect data-at="a2!" x="962" y="35" width="206" height="56" fill="var(--line)" opacity="0.55" />
<text data-at="a2!" x="1200" y="75" class="ax" hl="a2b">$40,000 bitten off</text>
<text x="445" y="552" text-anchor="middle" class="ax">Before</text>
<text data-at="af" x="1065" y="552" text-anchor="middle" class="ax">After the lot</text>
--- @big
# What if the loss __@ti3 is bigger__?
table If the lot loses | $40,000 | $130,000
- @r1 Net Section 1231 gain | @r1a $230,000 | @r1b ((@r1c=black $140,000))
- @r2 Middle layer: __@r2c no bigger than the net__ | @r2a 170,000 | @r2b ((@r2d 140,000))
- @r3 Top layer | @r3a 60,000 | @r3b ((@r3c 0))
text @r4 A loss on business land eats __@r4b* from the top down__
```

Here's [ti1] the first bite. That same year, Avery sells a parking lot that her business used, and she loses money on it. [bo] The bottom layer is ordinary income already, so that [bo1] stays as it is. [w] The other two are {Section 1231|Section twelve thirty-one} gain. [w2] That's the name for a gain on business property that you've had for more than a year. That's [w1] $270,000. [l] The lot is a {Section 1231|Section twelve thirty-one} loss of [l1] $40,000. [n] You net the two, and that leaves [n1] $230,000. [lim] So which layer got smaller? The middle layer has [ti4] a limit. [m1] It can't be bigger than [m1b] the net {Section 1231|Section twelve thirty-one} gain. [m2] The net gain is [m2b] $230,000, [m3] and the middle is only $170,000, so [m3b] it still fits. [cut] That means the loss comes off [ti2] the top. [af] The middle is still [a1] $170,000. [a2] The $40,000 is [a2b] bitten off the top layer, and that leaves [a3] $60,000 there. [big] What if the lot had lost [ti3] a lot more? [r1] [r1a] Say that it lost $130,000. [r1b] The net is only [r1c] $140,000 now. [r2] [r2a] The middle [r2c] can't be bigger than that, [r2b] so it shrinks to [r2d] $140,000, too. [r3] [r3a] And the top is [r3b] [r3c] gone. [r4] So a loss on business land eats the cake [r4b] from the top down. Her real loss was $40,000, so we'll go on with that one.

## The old losses (past)

```screen
# The second bite comes from __@ti1 earlier years__
[left 40]
image old-years-come-along 1:1 w=500
[right]
list plain
- @y1 In the last five years, she had // __@y1b $50,000 of net Section 1231 losses__
- @y2 They came off her __@y2b ordinary income__
- @y3 So the same amount of this year's gain // __@y3b* becomes ordinary income__
--- @cut
# It comes out of __@ti2 the middle__
svg h=560
<column x="340" y="453.5" width="210" height="42.5" class="dark" />
<text x="580" y="487.75" font-weight="500">$30,000</text>
<text class="ax" x="310" y="487.75" text-anchor="end">Ordinary</text>
<column x="340" y="190" width="210" height="259.5" class="gray" />
<text x="580" y="332.75" font-weight="500">$170,000</text>
<text class="ax" x="310" y="332.75" text-anchor="end">25% or less</text>
<column x="340" y="97" width="210" height="89" class="green" />
<text x="580" y="154.5" font-weight="500">$60,000</text>
<text class="ax" x="310" y="154.5" text-anchor="end">Usual rates</text>
<column x="960" y="376" width="210" height="120" class="dark" data-at="pa" />
<text data-at="pa" x="1200" y="449" font-weight="500" ring="b2">$80,000</text>
<column x="960" y="190" width="210" height="182" class="gray" data-at="pa" />
<text data-at="pa" x="1200" y="294" font-weight="500" ring="b1">$120,000</text>
<column x="960" y="97" width="210" height="89" class="green" data-at="pa" />
<text data-at="pa" x="1200" y="154.5" font-weight="500" ring="b3">$60,000</text>
<text x="445" y="552" text-anchor="middle" class="ax">Before</text>
<text data-at="pa" x="1065" y="552" text-anchor="middle" class="ax">After the lookback</text>
--- @good
# That is __@ti3 the better place__ for it
[left 40]
image marked-return 1:1 w=500
[right]
list plain
- @z1 The 25% layer got smaller, // and __@z1b the cheaper one didn't__
- @z2 On Form 4797, the $50,000 moves // from Part I to __@z2b* Part II__
```

The second bite comes from [ti1] earlier years. [y1] In the last five years, Avery had [y1b] $50,000 of net {Section 1231|Section twelve thirty-one} losses. [y2] Back then, she took them off her [y2b] ordinary income, in full. So before this year's gain gets any low rates, the law wants that back. [y3] $50,000 of the gain [y3b] becomes ordinary income. That's the lookback rule. [cut] And which layer does it come out of? This time, it's [ti2] the middle. [pa] The middle goes down to [b1] $120,000. Nothing disappears here. It just drops to the bottom, and that grows to [b2] $80,000. The top doesn't change. It's still [b3] $60,000. [good] And for Avery, the middle is [ti3] the better place to lose it. [z1] The layer that got smaller was already taxed at 25%, and [z1b] the cheaper one didn't change. [z2] On the form, Form 4797, those $50,000 move from {Part I|Part one} to [z2b] {Part II|Part two}, where the ordinary income goes.

## The shares (stock)

```screen
# The third bite is __@ti4 a loss on shares__
[left 40]
image share-drop 1:1 w=500
[right]
list plain
- @p1 What is left of the gain // is __@p1b long-term capital gain__
- @p2 So now it meets __@p2b her shares__, // which lost $20,000
- @p3 It depends on __@p3b* how long she had them__
--- @how
# A year or less, or __@ti1 more than a year__?
svg h=560
<column x="290" y="248" width="190" height="248" class="gray" />
<text x="510" y="385" font-weight="500">$120,000</text>
<text class="ax" x="260" y="385" text-anchor="end">25% or less</text>
<column x="290" y="122" width="190" height="122" class="green" />
<text x="510" y="196" font-weight="500">$60,000</text>
<text class="ax" x="260" y="196" text-anchor="end">Usual rates</text>
<column x="720" y="290" width="190" height="206" class="gray" data-at="s1" />
<text data-at="s1" x="940" y="406" font-weight="500" ring="s2b">$100,000</text>
<column x="720" y="164" width="190" height="122" class="green" data-at="s1" />
<text data-at="s1" x="940" y="238" font-weight="500">$60,000</text>
<column x="1150" y="248" width="190" height="248" class="gray" data-at="s3" />
<text data-at="s3" x="1370" y="385" font-weight="500">$120,000</text>
<column x="1150" y="164" width="190" height="80" class="green" data-at="s3" />
<text data-at="s3" x="1370" y="217" font-weight="500" ring="s4b">$40,000</text>
<text x="385" y="552" text-anchor="middle" class="ax">Before</text>
<text data-at="s1" x="815" y="552" text-anchor="middle" class="ax" hl="s1b">Short-term loss</text>
<text data-at="s3" x="1245" y="552" text-anchor="middle" class="ax" hl="s3b">Long-term loss</text>
--- @save
# The same $20,000 saves __@ti2 a different amount__
table A $20,000 loss | Comes out of | Rate | Tax saved
- @v1 Short-term | @v1a The middle | @v1b 25% | @v1c ((@v1d $5,000))
- @v2 Long-term | @v2a The top | @v2b 15% | @v2c ((@v2d $3,000))
text @v3 A loss carried over from an earlier year // comes out of __@v3b* the middle first__, even a long-term one
```

The third bite is [ti4] a loss on shares. [p1] What's left of the gain is [p1b] long-term capital gain now, so it moves to Schedule D. [p2] And that's where it meets [p2b] Avery's shares, which lost her $20,000. Which layer do they bite? [p3] That depends on [p3b] how long she had them. [how] Was it a year or less, [ti1] or more than a year? [s1] With a year or less, it's [s1b] a short-term loss, and it comes out of the middle. That leaves [s2b] $100,000 there. [s3] With more than a year, it's [s3b] a long-term loss. It belongs with the gains at the usual rates, so it comes off the top, and that leaves [s4b] $40,000. [save] And it makes [ti2] a difference. [v1] The short-term loss [v1a] comes out of the 25% layer, [v1b] so it can save her [v1c] [v1d] $5,000. [v2] The long-term one [v2a] comes off the top. [v2b] If her rate there is 15%, [v2c] it saves [v2d] $3,000. [v3] And what about a loss that she carried over from an earlier year? That comes out of [v3b] the middle first, too, even if it was a long-term loss.

## If a corporation owned it (company)

```screen
# Now __@ti1 a corporation__ sells the same warehouse
[left 40]
image factory 1:1 w=500
[right]
list plain
- @g1 __@g1b Grizzly Inc.__ is a C corporation
- @g2 It pays __@g2b 21% on everything__
- @g3 So it has __@g3b=yellow* no 25% layer__
--- @why
# So why should it __@ti4 care about the layers__?
[left 40]
image narrow-loss-pipe 1:1 w=500
[right]
list plain
- @g4 A corporation's capital losses // can only come off __@g4b* capital gains__
- @g5 So it has to know __@g5b how much is ordinary__
--- @cut
# __@ti2 Section 291__ makes the bottom layer bigger
table Grizzly Inc.'s warehouse | Amount
- @e1 The extra depreciation | ((@e1b=black $30,000))
- @e2 Section 291: __@e2b 20%__ of the other $170,000 | ((@e2c 34,000))
- (total) @e3 Ordinary income | ((@e3b $64,000))
- @e4 The rest: Section 1231 gain | ((@e4b* $236,000))
--- @bites
# Then it takes __@ti3 the same bites__
bridge h=450 $
- @h1 (start) Section 1231 // gain | 236000
- @h2 The lot | -40000
- @h3 The lookback | -50000
- @h4 (total) Capital gain | 146000
text @h5 Old capital losses can come off // __@h5b* this much, and no more__
```

Now let's say that [ti1] a corporation sells the same warehouse. [g1] This one is [g1b] Grizzly, a C corporation. [g2] It pays [g2b] 21% on everything, [g3] so for Grizzly, there's [g3b] no 25% layer. [why] So why should it [ti4] care about the layers at all? [g4] Because a corporation's capital losses can only come off [g4b] capital gains. [g5] It has to know [g5b] how much of this gain is ordinary, and how much isn't. [cut] So we'll cut it up again. [e1] The extra [e1b] $30,000 is ordinary, like before. [e2] Then there's [ti2] Section 291, which is only for corporations. It takes [e2b] 20% of the other $170,000, [e2c] and that's $34,000 more. [e3] So [e3b] $64,000 is ordinary income. [e4] The rest, [e4b] $236,000, is {Section 1231|Section twelve thirty-one} gain. [bites] Say that Grizzly has the same lot and the same old losses. Then it takes [ti3] the same bites. [h1] Start with $236,000. [h2] The lot takes $40,000. [h3] The lookback turns $50,000 into ordinary income. [h4] And that leaves $146,000 of capital gain. [h5] If Grizzly has old capital losses that it's never been able to use, they can come off [h5b] that much, and no more.

## If partners owned it (split)

```screen
# Partners get a share of __@ti1 every layer__
[left 40]
image bakery-partners-split 1:1 w=500
[right]
list plain
- @k1 The partnership __@k1b works out the layers__
- @k2 Each partner's share of each one // is on __@k2b Schedule K-1__
- @k3 The old losses and the shares // are on __@k3b* each partner's own return__
- @k5 So the same K-1 can mean // __@k5b different tax__
- @k4 An S corporation __@k4b does the same__
```

And if two partners owned the warehouse, each of them gets a share of [ti1] every layer. [k1] The partnership itself pays no income tax. It [k1b] works out the layers, [k2] and then it reports each partner's share of each one on [k2b] Schedule K-1. [k3] But old losses and losses on shares are [k3b] on each partner's own return. [k5] So two partners can get the same K-1, and pay [k5b] different amounts of tax. [k4] An S corporation [k4b] does the same for its shareholders.

## What the layers cost her (sum)

```screen
# First, check that __@ti1 nothing got lost__
table After the lot and the lookback | Avery | Grizzly Inc.
- @q1 Ordinary income | @q1a ((@q1b=black $80,000)) | @q1c ((@q1d=black $114,000))
- @q2 Taxed at 25% or less | @q2a ((@q2b=black 120,000)) | @q2c 0
- @q3 Other capital gain | @q3a ((@q3b=black 60,000)) | @q3c ((@q3d=black 146,000))
- (total) @q4 Total | @q4a ((@q4b $260,000)) | @q4c ((@q4d $260,000))
text @q5 __@q5a $300,000 from the warehouse__, less __@q5c $40,000 on the lot__, // __@q5b* is $260,000__
--- @tax
# So what's __@ti2 Avery's tax__?
table Layer | Amount | Rate | Tax
- @u1 Bottom | @u1a $80,000 | @u1b 35% | @u1c ((@u1d=black $28,000))
- @u2 Middle | @u2a 120,000 | @u2b 25% | @u2c ((@u2d=black 30,000))
- @u3 Top | @u3a 60,000 | @u3b 15% | @u3c ((@u3d=black 9,000))
- (total) @u4 Total | @u4 $260,000 | | @u4c ((@u4d* $67,000))
--- @low
# One rate for everything would be __@ti3 far too low__
[left 40]
image calculator-tape 1:1 w=500
[right]
table Avery's tax | Amount
- @w1 All of it at 15% | ((@w1b=black $39,000))
- @w2 Layer by layer | ((@w2b $67,000))
- (total) @w3 Tax that gets missed | ((@w3b* $28,000))
```

Let's put it all together, without the shares. First, check that [ti1] nothing got lost. [q1] Avery has [q1a] [q1b] $80,000 of ordinary income, [q2] [q2a] [q2b] $120,000 in the 25% layer, [q3] and [q3a] [q3b] $60,000 on top. [q4] [q4a] [q4b] That's $260,000. Grizzly has [q1c] [q1d] $114,000 of ordinary income, [q2c] nothing in the middle, [q3c] and [q3d] $146,000 of capital gain. [q4c] [q4d] That's $260,000, too. [q5] Is that right? They each gained [q5a] $300,000 on the warehouse, and lost [q5c] $40,000 on the lot. So yes, [q5b] $260,000 is all of it. [tax] So what does [ti2] Avery pay? Say that her ordinary rate is 35%, and her usual long-term rate is 15%. [u1] [u1a] [u1b] The bottom layer costs her [u1c] [u1d] $28,000. [u2] [u2a] [u2b] The middle costs [u2c] [u2d] $30,000, [u3] [u3a] [u3b] and the top costs [u3c] [u3d] $9,000. [u4] In all, that's [u4c] [u4d] $67,000. [low] This is why the layers matter. [w1] If somebody just taxed all of it at 15%, they'd get [w1b] $39,000, and that's [ti3] far too low. [w2] Layer by layer, it's [w2b] $67,000, [w3] so they'd miss [w3b] $28,000 of her tax.

## The whole thing on one screen (recap)

```screen
# Which layer __@ti1 does it bite__?
recap
- @r1 :layers: Extra depreciation | __@r1b* The bottom__: ordinary income
- @r2 :square-parking: A loss on business land | __@r2b* The top__ first
- @r3 :history: Old Section 1231 losses | __@r3b* The middle__ first
- @r4 :trending-down: A short-term loss, or an old one // carried over | __@r4b* The middle__ first
- @r5 :calendar: This year's long-term loss | __@r5b* The top__ first
- @r6 :building-2: A C corporation | __@r6b Section 291__, and no 25% layer
```

So for every loss, ask [ti1] which layer it bites. [r1] The extra depreciation [r1b] is the bottom layer, and that's ordinary income. [r2] A loss on business land comes off [r2b] the top first. [r3] Old {Section 1231|Section twelve thirty-one} losses come out of [r3b] the middle first, and drop to the bottom. [r4] A short-term loss on shares, or an old one that was carried over, comes out of [r4b] the middle first, too. [r5] This year's long-term loss comes off [r5b] the top. [r6] And a C corporation has [r6b] Section 291, and no 25% layer at all.

## Where to go next (outro)

[links] Now try it with numbers of your own. Draw the cake, and take the bites in this order. [next] In the next video, a corporation has sold several things in one year, and the tax software has questions about them. We'll clear its messages, one at a time.
