---
number: 7.1
title: Property into and out of // an S corporation
subtitle: Why the way out is taxed, and the way in is not
bear: high-five
voice: Reece
spoken: shine
links: S Corporations: the chapter, its practice questions, and a simulation
---

## Two trips (hook)

```screen
# __@ti1* Property__ can go into an S corporation, or out
buckets h=260
- @a1 ![tools-into-the-company] __@a1b The way in__
  - @a2 From __@a2b the owner__ // to the company
- @b1 ![truck-given-to-owner] __@b1b The way out__
  - @b2 From __@b2b the company__ // to the owner
--- @go
# Cole and Cub Corp. make __@ti2 both trips__ this year
svg h=430
<g data-at="go" data-fx="fade"><icon name="user" x="60" y="190" size="72" /><text x="60" y="310" text-anchor="middle" style="font-size:32px;fill:var(--quiet)">Cole</text></g>
<building x="580" y="20" width="420" height="300" /><g data-at="go" data-fx="fade"><icon name="armchair" x="680" y="220" size="72" /><icon name="armchair" x="790" y="220" size="72" /><icon name="armchair" x="900" y="220" size="72" /></g><text x="790" y="396" text-anchor="middle" font-weight="500">Cub Corp.</text>
<road y="226" from="140" to="540" around="340" data-at="in" />
<g data-at="in+0.4" data-fx="left"><icon name="trees" x="340" y="190" size="72" /></g><g data-at="in+0.4"><text x="340" y="310" text-anchor="middle" style="font-size:32px;fill:var(--quiet)">A piece of land</text></g>
<road y="226" from="1040" to="1440" around="1240" data-at="fl" />
<g data-at="fl+0.4" data-fx="left"><icon name="forklift" x="1240" y="190" size="72" /></g><g data-at="fl+0.4"><text x="1240" y="310" text-anchor="middle" style="font-size:32px;fill:var(--quiet)">A forklift</text></g>
<g data-at="fl" data-fx="fade"><icon name="house" x="1510" y="190" size="72" /><text x="1510" y="310" text-anchor="middle" style="font-size:32px;fill:var(--quiet)">His farm</text></g>
--- @wh
# __@ti3 No sale and no cash__, but one trip is taxed
[left 38]
image tax-return 1:1 w=450
[right]
table What it adds to Cole's income | This year
- @y1 One trip | ((@y1b $35,000))
- @y2 The other trip | ((@y2b=black $0))
```

The owner of an S corporation can move [ti1] property, not just cash. [a1] Sometimes it goes [a1b] in, [a2] from [a2b] the owner to the company. [b1] And sometimes it comes [b1b] out, [b2] from [b2b] the company to the owner. [go] Cole owns all of Cub Corp., which builds furniture. It has been an S corporation since its first day. This year, it makes [ti2] both trips. [in] Cole signs over a piece of land, so that Cub can build on it. [fl] And Cub gives him one of its forklifts, for his farm. [wh] There's [ti3] no sale, and there's no cash. [y1] But one of these trips puts [y1b] $35,000 of income on Cole's tax return, [y2] and the other one puts [y2b] nothing there. [title] In this video, we'll [land] take the land in, [mort big] with its mortgage, [out] bring the forklift out, [van] and see what happens to property that has lost value.

## The land goes in (land)

```screen
# __@ti0 The land__ has __@ti1 a gain inside it__
[left 38]
image farmland 1:1 w=450
[right]
stack max=150000 What it is worth: __@v $150,000__
- @b0 gray 90000 __@b0b $90,000__ ;; Cole's basis
- @g (hatch) 60000 __@gb $60,000__ ;; Gain
text @bas Basis: his cost __@bas2 for tax purposes__
--- @rule
# Does he report that gain? __@ti2* Not yet__
[left 38]
image section-351-control 1:1 w=450
[right]
big @r1 __@r1b Section 351__ covers the way in
list
- @r2 The same rule as for __@r2b a C corporation__
- @r3 The owners who put property in // need __@r3b* at least 80%__ right after
- @r4 Cole has ((@r4b 100%))
```

You've already seen what cash does to an owner's stock basis. This time, it's property. Start with [ti0] the land. It's worth [v] $150,000. [b0] Cole's basis in it is [b0b] $90,000. [bas] Basis is what he has in it [bas2] for tax purposes, which is usually what he paid. [g] So there's [gb] $60,000 of gain [ti1] inside that land. [rule] Does he report it now? For the way in, an S corporation follows [r1] [r1b] Section 351, [r2] the same rule as [r2b] a C corporation. [r3] The owners who put in property have to control the company right after, and control means [r3b] at least 80%. [r4] Cole has [r4b] 100%. So he reports [ti2] no gain yet.

## The land brings its mortgage (mort)

```screen
# Cub Corp. takes over __@ti1 the mortgage__, too
[left 38]
image mortgage-comes-along 1:1 w=450
[right]
table The land goes in | Amount
- @b1 Cole's basis in the land | __@b1b $90,000__
- @b2 __@b2c Mortgage that leaves him__ | __@b2b (50,000)__
- (total) @b3 Added to his stock basis | ((@b3b $40,000))
--- @part
# A shareholder gets __@ti2=yellow no share of the debt__
buckets h=230
- @p1 ![partners-share-the-load] __@p1b A partner__
  - @p2 Adds back // __@p2b a share of the debt__
- @s1 ![bank] __@s1b A shareholder__
  - @s2 __@s2b* Adds nothing__: // the company owes the bank
```

Since there's no gain, [b1] his [b1b] $90,000 of basis moves over from the land to his stock. But this land has [ti1] a mortgage, and Cub takes that over, too. [b2] It's [b2b] $50,000. Cole doesn't have to pay it [b2c] anymore, so it's as if Cub had handed him $50,000 in cash. You subtract it. [b3] His stock basis goes up by [b3b] $40,000. [part] Now, be careful if you've just studied partnerships. [p1] [p1b] A partner [p2] would add back [p2b] a share of that mortgage. [s1] [s1b] A shareholder [s2] [s2b] adds nothing. What an S corporation owes to a bank is [ti2] never part of a shareholder's basis.

## A mortgage above his basis (big)

```screen
# What if the mortgage is __@ti1 $110,000__?
stack max=110000 Cole's basis in the land
- @x1 gray 90000 __@x1b $90,000__
stack max=110000 The mortgage that leaves him
- @x2 gray 90000 __@x2b $90,000__ ;; Covered by his basis
- @x3 green 20000 __@x3b* $20,000__ ;; A gain, now
text @x0 Basis __@x0b cannot go below zero__
--- @cmp
# The gain brings his new basis __@ti2 back up to zero__
table Mortgage | $50,000 | $110,000
- @r1 Cole's basis in the land | $90,000 | $90,000
- @r2 Mortgage that leaves him | (50,000) | @r2b (110,000)
- @r3 Gain that he reports | 0 | ((@r3b 20,000))
- (total) @r4 Added to his stock basis | __@r4a $40,000__ | @r4c ((@r4b $0))
--- @cub
# Cub Corp. starts with __@ti3 Cole's basis__, plus __@ti4 his gain__
table Mortgage | $50,000 | $110,000
- @s1 Cole's basis in the land | @s1a $90,000 | @s1b $90,000
- @s2 Gain that he reports | @s2a 0 | @s2b __@s2c 20,000__
- (total) @s3 Cub Corp.'s basis in the land | @s3a __@s3c $90,000__ | @s3b ((@s3d $110,000))
text @no __@no2=yellow The land's value, $150,000__, is __@no3* not in this table__
```

So is the way in always free? Make the mortgage bigger. This time, Cole owes [ti1] $110,000 on the land, and Cub takes over all of it. [x1] His basis is still [x1b] $90,000. [x2] That covers the first [x2b] $90,000 of the mortgage. [x0] But basis [x0b] can't go below zero. [x3] So the other [x3b] $20,000 is a gain, and he's taxed on it now. [cmp] Put the two mortgages side by side. [r1] His basis is the same. [r2] You subtract the mortgage. [r4] The small one leaves him with [r4a] $40,000, as before. [r2b] The big one is too big. [r3] So add back [r3b] the $20,000 gain, [r4c] and that [ti2] brings him up to [r4b] exactly zero. [cub] And what's Cub's basis in the land? [s1] It starts with [ti3] Cole's basis. [s2] Then it adds [ti4] any gain that he reports. [s1a] With the small mortgage, [s2a] he has no gain, [s3] [s3a] so it's [s3c] $90,000. [s1b] With the big one, [s2b] he reports [s2c] $20,000, [s3b] so it's [s3d] $110,000. [no] Notice what we never used: [no2] the land's value. The exam will often give it to you, and you [no3] don't need it here. From now on, we're back to the smaller mortgage.

## When the way in is taxed (alone)

```screen
# __@ti1 A minority owner__ puts in a machine alone
[left 38]
image new-investor-alone 4:3 w=500
[right]
table Shares | Before | New | After
- @c1 Cole | 75 | 0 | 75
- @f1 Faye | 25 | @f2 __@f2b 20__ | @f3 ((@f3b 45))
- (total) @t1 Everyone | 100 | 20 | __@t1b 120__
text @pc Faye has 45 of 120, or __@pc2=yellow 37.5%__
--- @tx
# Without control, it is __@ti2=yellow taxed like a sale__
[left 38]
image wood-router-machine 1:1 w=430
[right]
table Faye's machine | Amount
- @m1 Value of her new shares | __@m1b $40,000__
- @m2 Her basis in the machine | __@m2b (10,000)__
- (total) @m3 Gain, taxed now | ((@m3b $30,000))
text @m4 The new shares and the machine: // a basis of __@m4b $40,000__ each
--- @fixa
# She needed __@ti3 the others to join her__
[left 38]
image joins-with-the-others 1:1 w=450
[right]
big @j1 Cole puts in property, // at __@j1b the same time__
list
- @j2 Count the two of them __@j2b together__
- @j3 Now they have ((@j3b 100%)), so no gain
- @j4 A __@j4b=yellow tiny amount__ does not count
```

Control matters later on, too. Say that Cub had two owners instead: [c1] Cole, with 75 shares, and [f1] Faye, with 25. A few years later, [ti1] Faye puts in a machine, [f2] and she gets [f2b] 20 new shares. Nobody else puts in anything. [f3] She ends up with [f3b] 45 shares [t1] out of [t1b] 120. [pc] That's only [pc2] 37.5%, a long way from 80%. [tx] So Section 351 doesn't cover her, and it's [ti2] taxed like a sale. [m1] Her new shares are worth [m1b] $40,000, [m2] and her basis in the machine is [m2b] $10,000. [m3] She reports a gain of [m3b] $30,000. [m4] And since the gain was taxed, her new shares and Cub's machine each start at [m4b] $40,000. [fixa] How could she have avoided that? She needed [ti3] the others to join her. [j1] If Cole puts in property at [j1b] the same time, [j2] you count them [j2b] together, [j3] and they have [j3b] 100%. [j4] But it has to be real. [j4b] A tiny amount, only to pass the test, doesn't count.

## The forklift comes out (out)

```screen
# __@ti1 The law acts as if__ Cub Corp. sold __@tif the forklift__
[left 38]
image forklift 1:1 w=450
[right]
table Cub Corp.'s forklift | Amount
- @v What it is worth today | __@vb $50,000__
- @c Basis, after depreciation | __@cb (15,000)__
- (total) @g Gain | ((@gb $35,000))
--- @cc
# Cole pays the tax, and __@ti2 only once__
buckets h=230
- @k1 ![twice-sliced-pie] __@k1b In a C corporation__
  - @k2 The company pays tax // on __@k2b the gain__
  - @k3 Then Cole pays tax // on __@k3b a dividend__
- @s1 ![tax-return] __@s1b In an S corporation__
  - @s2 The gain __@s2b* passes through__ // to Cole's own return
--- @kind
# Here, all of it is __@ti3 ordinary income__
stack max=50000 The forklift is worth __@z0 $50,000__
- @z2 gray 15000 __@z2b $15,000__ ;; The basis that is left
- @z3 green 35000 __@z3b* $35,000__ ;; Old deductions, coming back
text @z1 Cub Corp. has __@z1b deducted depreciation__ for years
```

Back to our year, where Cole owns everything. Now [tif] the forklift comes out, and that's different. Say that a corporation hands over something [v] that's worth more than its basis. The tax law [ti1] acts as if it sold it, at today's value. So Cub sold a forklift for [vb] $50,000. [c] After years of depreciation, its basis was [cb] $15,000. [g] That's [gb] $35,000 of gain. [cc] Who pays tax on it? [k1] In [k1b] a C corporation, [k2] the company would pay tax on [k2b] the gain, [k3] and then Cole could pay tax again, on [k3b] a dividend. [s1] But Cub is [s1b] an S corporation. [s2] So the gain [s2b] passes through to Cole, and it's taxed [ti2] once. [kind] What kind of income is it? [ti3] Ordinary income. The forklift is worth [z0] $50,000. [z1] But Cub has [z1b] deducted depreciation for years, [z2] and that pushed the basis down to [z2b] $15,000. [z3] So the [z3b] $35,000 is just those old deductions, coming back.

## Gain first, and then the forklift (order)

```screen
# __@ti1 The gain goes in__ before the forklift comes out
bridge h=430 $
- @p0 (start) $40,000 // + $40,000 | ((@p0b=black 80000))
- @p1 The gain | ((@p1b +35000))
- @p2 The forklift, // at its value | ((@p2b -50000))
- @p3 (total) After | ((@p3b 65000))
text @fmv Cole's basis in the forklift: its value, __@fmv2* $50,000__
--- @low
# What if Cole had __@ti2 very little basis__?
[left 38]
image small-pay 1:1 w=450
[right]
table Cole's stock basis | Amount
- @q1 Before | __@q1b $10,000__
- @q2 The gain | __@q2b 35,000__
- (total) @q3 Ready for the forklift | $45,000
- @q4 The forklift, at its value | __@q4b (50,000)__
- @q5 The part that did not fit | ((@q5b $5,000))
text @q6 That is __@q6b* one more gain__, a capital gain
```

Now go to his stock basis, where the order matters. [p0] He had $40,000 on January 1, and the land added $40,000. So he's at [p0b] $80,000. [p1] First, [ti1] the gain goes in. Cole is taxed on that [p1b] $35,000, so it counts, like any other income. [p2] Then the forklift comes out, at its value, [p2b] $50,000. [p3] That leaves [p3b] $65,000. [fmv] And his own basis in the forklift is [fmv2] $50,000, because the gain on it has been taxed. [low] Now say that Cole had [ti2] very little basis to begin with. [q1] Start at [q1b] $10,000. [q2] Add the [q2b] $35,000 gain, [q3] and he has $45,000. [q4] But the forklift is worth [q4b] $50,000. [q5] So [q5b] $5,000 of it doesn't fit, [q6] and that's [q6b] one more gain. It's the same rule as when too much cash comes out.

## Property that has lost value (van)

```screen
# Cole takes __@ti1 an old van__, too
[left 38]
image one-van 1:1 w=450
[right]
table Cub Corp.'s van | Amount
- @w1 What it is worth today | __@w1b $10,000__
- @w2 Basis | __@w2b (30,000)__
- (total) @w3 Lost value | ((@w3b=black $20,000))
--- @los
# A gain counts, and __@ti2=yellow* a loss does not__
table Cub Corp. gives Cole the van | Amount
- @l2 Loss that passes through to him | __@l2b=yellow $0__
- @l3 What his stock basis goes down by | __@l3b $10,000__
- @l4 His basis in the van | __@l4b $10,000__
text @l5 The other $20,000 is __@l5b=yellow gone__
--- @two
# Sell it first, and __@ti3 the loss is his__
table The $10,000 van | Cub Corp. gives it to him | Cub Corp. sells it first
- @n1 Cole gets | The van | @n1b __@n1c $10,000 of cash__
- @n2 Loss on his return | $0 | @n2b ((@n2c $20,000))
- @n3 His stock basis, from $65,000 | @n3a $55,000 | @n3b __@n3c $35,000__
text @n4 The buyer is somebody __@n4b he is not related to__
--- @wayin
# The same is true __@ti4 on the way in__
[left 38]
image land-with-old-price 1:1 w=450
[right]
list plain
- @i1 An owner puts in land that has lost value
- @i2 Section 351 allows __@i2b=yellow no loss__, either
- @i3 So he sells it, __@i3b* deducts the loss__, // and puts in the cash
```

Later that year, Cole takes [ti1] an old van, too. This one has gone down in value. [w1] It's worth [w1b] $10,000, [w2] and Cub's basis is [w2b] $30,000. [w3] So it has lost [w3b] $20,000. The forklift made a gain. So does the van make a loss? [los] No. A gain counts, and [ti2] a loss doesn't. [l2] [l2b] Nothing passes through to Cole. [l3] His stock basis still goes down by the van's value, [l3b] $10,000. [l4] And his basis in the van is only [l4b] $10,000. [l5] So the other $20,000 is [l5b] gone. Cub can't use it, and neither can he. [two] What should they have done? [n1] [n1b] Cub could sell the van, and pay Cole [n1c] the $10,000 in cash. [n2] [n2b] Now [n2c] the $20,000 loss passes through, and he can [ti3] use it. [n3] If he takes the van, his stock basis ends at [n3a] $55,000. [n3b] If Cub sells it, he ends at [n3c] $35,000, because he used the loss. [n4] The buyer just can't be [n4b] Cole himself, or someone he's related to. [wayin] It works the same [ti4] on the way in. [i1] Say that an owner puts in land that has lost value. [i2] Section 351 allows [i2b] no loss, just as it taxes no gain. [i3] So it's better to sell the land, [i3b] deduct the loss, and put in the cash.

## The whole year (year)

```screen
# Cole's stock basis: __@ti1 what adds goes first__
[left 66]
table The year, in order | Amount
- @y1 January 1 | __@y1b $40,000__
- @y2 The land, less its mortgage | __@y2b 40,000__
- @y3 Gain on the forklift | __@y3b 35,000__
- @y4 The forklift, at its value | __@y4b (50,000)__
- @y5 The van, at its value | __@y5b (10,000)__
- (total) @y6 December 31 | ((@y6b $55,000))
[right]
image books-close 1:1 w=360
```

Here's the whole year on one schedule, if he takes both the forklift and the van. [y1] He starts with [y1b] $40,000. [ti1] Everything that adds goes first. [y2] That's the land, [y2b] $40,000 after its mortgage, [y3] and the [y3b] $35,000 gain. Then the property comes out. [y4] The forklift takes off [y4b] $50,000, [y5] and the van takes off [y5b] $10,000. [y6] He ends the year with [y6b] $55,000.

## Somebody else's gain (share)

```screen
# Cole and Faye start __@ti1 a company together__
buckets h=230
- @a ![land-with-old-price] __@ab Cole puts in the land__
  - @a2 With __@a3=yellow $60,000 of gain__ // still inside it
- @f ![cash] __@fb Faye puts in cash__
  - @f2 With __@f3 no gain__ // inside it
text @h Each gets __@h2 half of the stock__
--- @sold
# Later, the company sells the land for __@ti2 $150,000__
stack max=60000 The gain of __@s0 $60,000__ is split by shares
- @c gray 30000 __@c2 $30,000__ ;; Cole's half
- @fs green 30000 __@fs2 $30,000__ ;; Faye's half
text @unf It all built up __@unf2=yellow before Faye came in__
--- @how
# The owners have to __@ti3 plan for that__
buckets h=230
- @u1 ![unequal-shares] __@u1b Fewer shares for Cole__
  - @u2 The land brings // __@u2b a tax bill__
- @u3 ![land-deal] __@u3b Cole sells the land__
  - @u4 He pays // __@u4b all of the tax__
```

One more thing about that land. What if Cole hadn't been alone? Say that he and his friend Faye [ti1] start a company together. [a] He puts in [ab] the land, [a2] and the [a3] $60,000 of gain is still inside it. [f] She puts in [fb] cash, [f2] and cash [f3] never has a gain inside it. Suppose that what they put in is worth the same. [h] So they each get [h2] half of the stock, and that looks fair. [sold] Later, the company sells the land for [ti2] $150,000. That's [s0] a $60,000 gain. An S corporation splits every item by shares. [c] So half goes to [c2] Cole, [fs] and half goes to [fs2] Faye. [unf] But that whole gain built up [unf2] before she came in. A partnership has a rule to stop this, and an S corporation doesn't. [how] So the owners have to [ti3] plan for it, before they start. [u1] They could give Cole [u1b] fewer shares, [u2] because his land brings [u2b] a tax bill with it. [u3] Or he could [u3b] sell the land to the company, instead of putting it in. [u4] Then he pays [u4b] all of the tax on that $60,000 himself.

## The whole thing (recap)

```screen
# In at basis, and __@ti1* out at value__
recap
- @r1 :log-in: Property goes in | @r1b No gain, with __@r1c* 80% control__
- @r2 :landmark: It has a mortgage | @r2b Subtract it. __@r2c* Below zero__ is a gain
- @r3 :log-out: It comes out, worth more | @r3b __@r3c* The gain__ goes into basis first
- @r4 :minus: Then basis drops | @r4b By the property's __@r4c* value__
- @r5 :trending-down: It comes out, worth less | @r5b __@r5c=yellow* No loss__ for anybody
```

So property goes in at basis, and it comes [ti1] out at value. [r1] On the way in, there's no gain, [r1b] if the owners who put it in have [r1c] 80% control. [r2] If it has a mortgage, [r2b] subtract that, and anything [r2c] below zero is a gain. [r3] When something comes out that's worth more than its basis, [r3b] [r3c] the gain passes through, and it goes into stock basis first. [r4] Then basis drops [r4b] by what the property [r4c] is worth. [r5] And if it's worth less than its basis, [r5b] [r5c] nobody gets the loss. So sell it instead.

## Where to go next (outro)

[links] So the land went in for free, and the forklift is what cost Cole. [next] In the next video, somebody sells her stock in the middle of the year, while the company keeps earning. So who pays tax on the year's income?
