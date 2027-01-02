---
number: 9.3
title: One liquidation, // three entities
subtitle: The same land and the same cash, taxed three ways
bear: scale
spoken: shine
---

## Closing the gate (hook)

```screen
# Closing a company is called __@li a liquidation__
[left 38]
image lastday 1:1 w=480
[right]
list plain
- @lq1 The company __@lq1b ends__
- @lq2 The owner takes __@lq2b* everything it has__
--- @nn
# __@nn1 Nina__ is closing Black Bear Orchards
[left 36]
image harvest 1:1 w=450
[right]
table It owns | Cost | Worth today
- @land Land | @land0 ((@land0b=black $100,000)) | @land1 ((@land1b=black $300,000))
- @cash Cash | | @cash1 ((@cash1b=black 42,000))
- (total) @all It all goes to Nina | | @all1 ((@all1b $342,000))
text @q What does __@q1 the tax__ cost?
--- @dep
# It depends on __@dep1 the kind of entity__
table The same closing | Tax now
- @o1 C corporation | ((@o1b=black $86,000))
- @o2 S corporation | ((@o2b=black 52,400))
- @o3 Partnership | ((@o3b* 0))
```

[li] When a company closes for good, [lq1] [lq1b] and it ends, [lq2] its owners take [lq2b] everything that it has. That's called a liquidation. [pause 0.8] [nn] [nn1] Nina is closing Black Bear Orchards. [land] It owns some land [land0] that cost [land0b] $100,000, [land1] and it's worth [land1b] $300,000 now. [cash] It also has [cash1] [cash1b] $42,000 in the bank. [all] Nina will take [all1] all of it, [all1b] and that's the end of the company. [q] So how much [q1] tax is there? [dep] That depends on [dep1] what kind of entity it is. [o1] If it's a C corporation, the answer is [o1b] $86,000. [o2] If it's an S corporation, it's [o2b] $52,400. [o3] And if it's a partnership, [o3b] it's nothing at all, at least for now. [title] In this video, we'll close the same company three times, and find out where each of those numbers comes from.

## Two places to look (lanes)

```screen
# The property makes __@ti1 one trip__, with two stops
cards h=300
- @co ![office] It leaves the company ;; __@cob Stop 1:__ is the company taxed?
- @ow ![keys] It reaches the owner ;; __@owb Stop 2:__ is the owner taxed?
text @or Check them __@orb* in that order__
--- @c0
# Tax can hit it __@ti2 twice, once, or not yet__
svg h=560
<g data-at="c0"><text class="sm ax" x="700" y="40" text-anchor="middle">Leaves the company</text><text class="sm ax" x="1380" y="40" text-anchor="middle">Reaches the owner</text></g>
<g data-at="c0"><text x="0" y="133" font-weight="500" hl="c0b">C corporation</text></g>
<trail y="120" stops="c1 700, c2 1380" />
<g data-at="c1"><text class="sm" x="700" y="180" text-anchor="middle" hl="c1b">Taxed at 21%</text></g>
<g data-at="c2"><text class="sm" x="1380" y="180" text-anchor="middle" hl="c2b">Taxed again</text></g>
<g data-at="s0"><text x="0" y="303" font-weight="500" hl="s0b">S corporation</text></g>
<trail y="290" stops="s1 700, s2 1380" />
<g data-at="s1"><text class="sm" x="700" y="350" text-anchor="middle" hl="s1b">A gain, but no tax</text></g>
<g data-at="s2"><text class="sm" x="1380" y="350" text-anchor="middle" hl="s2b">Taxed once, on all of it</text></g>
<g data-at="p0"><text x="0" y="473" font-weight="500" hl="p0b">Partnership</text></g>
<trail y="460" stops="p1 700, p2 1380" />
<g data-at="p1"><text class="sm" x="700" y="520" text-anchor="middle" hl="p1b">No gain</text></g>
<g data-at="p2"><text class="sm" x="1380" y="520" text-anchor="middle" hl="p2b">Usually nothing yet</text></g>
```

When a company closes, its property makes [ti1] one trip. [co] It leaves the company, [ow] and it reaches the owner. So there are two places where tax can happen, [cob] [owb] and [or] you check them [orb] in that order. [c0] Take [c0b] a C corporation. [c1] It's taxed [c1b] as if it sold everything at today's value. [c2] Then the owner [c2b] is taxed, too, on what she gets. That's two levels [ti2] of tax. [s0] An S corporation [s0b] starts out the same way. [s1] It also acts as if it sold everything. [s1b] But it doesn't pay the tax. The gain passes through, [s2] so the owner pays, [s2b] and only once. [p0] A partnership [p0b] is the odd one out. [p1] It doesn't act [p1b] as if it sold anything. [p2] And most of the time, [p2b] the partner isn't taxed yet, either.

## First, the company (company)

```screen
# Stop 1: what happens __@ti1 inside the company__?
[left 34]
image land-with-old-price 1:1 w=420
[right]
table Gain on the land | Amount
- @v1 What it's worth | ((@v1b=black $300,000))
- @v0 What it cost | ((@v0b=black (100,000)))
- (total) @g1 The C corporation's gain | ((@g1b $200,000))
- @g2 The S corporation's gain | ((@g2b $200,000))
- @g3 The partnership's gain | ((@g3b* $0))
--- @t
# Who __@ti2 pays tax__ on that gain?
table | C corporation | S corporation | Partnership
- @tt Tax at 21% | @t1 ((@t1b=black $42,000)) | @t2 $0 | @t2 $0
- @k0 Cash before | @k0 $42,000 | @k0 $42,000 | @k0 $42,000
- (total) @k Cash left | @k1 ((@k1b=black $0)) | @k2 ((@k2b $42,000)) | @k2 $42,000
--- @as
# Two things kept __@ti3 simple__
list plain
- @as1 The S corporation __@as1b was never a C corporation__ ;; Or it could owe __@as1c the built-in gains tax__
- @as2 The partnership's numbers are __@as2b Nina's share__ ;; And she put in __@as2c only cash__
```

Now let's put the numbers in, one row at a time. [ti1] We'll start inside the company. [v0] The land cost [v0b] $100,000, [v1] and it's worth [v1b] $300,000. [g1] So the C corporation has a gain of [g1b] $200,000, [g2] and the S corporation [g2b] has the same one. [g3] The partnership [g3b] has none. [t] Who [ti2] pays tax on that? [tt] [t1] The C corporation does, at 21%, and that's [t1b] $42,000. [t2] The other two don't pay anything. [k0] And look at what that does to the bank account. [k] [k1] The C corporation's cash [k1b] is gone, [k2] and the others [k2b] still have theirs. [as] I'm keeping two of these [ti3] simple. [as1] The S corporation [as1b] was never a C corporation, or it could owe a tax of its own, [as1c] on built-in gains. [as2] And in the partnership, these numbers are [as2b] Nina's share, [as2c] and she put in only cash.

## Then, the owner (owner)

```screen
# Stop 2: what does __@ti1 Nina get__?
table | C corporation | S corporation | Partnership
- @l Land | @r1 $300,000 | @r2 $300,000 | @r2 $300,000
- @h Cash | @r1b ((@r1c=black 0)) | @r2 42,000 | @r2 42,000
- (total) @rr She receives | @r1d ((@r1e=black $300,000)) | @r2b ((@r2c $342,000)) | @r2b $342,000
--- @b
# What's __@ti2 her basis__?
table | C corporation | S corporation | Partnership
- @b0 What she put in | @b0b $80,000 | @b0b $80,000 | @b0b $80,000
- @b2 Gain that passed through | | @b2b ((@b2c 200,000)) |
- (total) @bt Her basis | @b1 ((@b1b=black $80,000)) | @b4 ((@b4b* $280,000)) | @b3 ((@b3b=black $80,000))
text @pass The $200,000 goes in __@passb first__, before anything else
--- @n
# And what is __@ti3 her gain__?
table | C corporation | S corporation | Partnership
- @n She receives | @n $300,000 | @n $342,000 | @n Cash: $42,000
- @n Her basis | @n (80,000) | @n (280,000) | @n (80,000)
- (total) @n Her gain | @n1 ((@n1b $220,000)) | @n2 ((@n2b $62,000)) | @n3 ((@n3b* None))
text @n4 A partner has a gain only when __@n4b cash is more than basis__. // And $42,000 is __@n5 less than $80,000__
```

Now go to Nina's side. What [ti1] does she get? [l] [r1] From the C corporation, just the land, [h] [r1b] [r1c] because the cash went to the tax. [rr] [r1d] [r1e] [r2] From the other two, she gets the land and the cash. [r2b] That's [r2c] $342,000. [b] Next, you need [ti2] her basis. [b0] She put in [b0b] $80,000, and that's the same in all three. [bt] [b1] For the C corporation, [b1b] it stays $80,000. [b3] For the partnership, [b3b] too. [b2] But the S corporation's [b2b] $200,000 [b2c] passed through to her, and she's taxed on it. [pass] So it goes into her basis [passb] first, before you do anything else. [b4] That makes it [b4b] $280,000. [n] Now find [ti3] her gain. [n1] With the C corporation, it's [n1b] $220,000. [n2] With the S corporation, it's [n2b] $62,000, on top of the $200,000 that passed through. [n3] And with the partnership, [n3b] there isn't one. [n4] A partner has a gain only when [n4b] the cash is more than her basis, [n5] and $42,000 isn't more than $80,000.

## The bill (bill)

```screen
# The C corporation's gain is __@ti1 taxed twice__
text @r0 Say that Nina pays __@r0b 20%__ on every gain
stack @c0 max=86 C corporation
- @c1 dark 42 __@c1b $42,000__ ;; The company, at 21%
- @c2 gray 44 __@c2b $44,000__ ;; Nina, 20% of $220,000
eq @c3 $42,000 | @c3 + $44,000 | @c3+0.3 = ((@c3b* $86,000))
--- @s0
# The S corporation's gain is __@ti2 taxed once__
stack max=86 S corporation: two gains on Nina's return
- @s1 gray 40 __@s1b $200,000__ ;; Passed through
- @s2 gray 12.4 __@s2b $62,000__ ;; At the end
eq @s3 20% of $262,000 | @s4 = ((@s4b* $52,400))
text @p And the partnership: __@pb* $0 this year__
```

Say that [r0] Nina pays [r0b] 20% on every gain that she reports. [c0] With the C corporation, [c1] the company paid [c1b] $42,000, [c2] and she pays 20% of $220,000, which is [c2b] $44,000. [c3] That's [c3b] $86,000, [ti1] on land that's worth $300,000. [s0] With the S corporation, she has two gains, [s1] the [s1b] $200,000 [s2] and the [s2b] $62,000. [s3] 20% of that [s4] is [s4b] $52,400. It's the same growth in value, [ti2] but it's only taxed once. [p] And with the partnership, [pb] she pays nothing this year.

## Late, not free (later)

```screen
# Look at __@ti1 the land she has now__
[left 34]
image deed 1:1 w=420
[right]
table Nina's basis in the land | Amount
- @v1 From a C or an S corporation | ((@v1b=black $300,000))
- (label) @e From a partnership
- @e1 Her own basis | ((@e1b=black $80,000))
- @e2 The cash she got | ((@e2b=black (42,000)))
- (total) @e3 What's left for the land | ((@v3 $38,000))
--- @w
# What if she sells the land __@ti2 next week__?
[left 34]
image land-deal 1:1 w=420
[right]
table For $300,000 | Her gain
- @w1 From a C or an S corporation | ((@w1b=black None))
- @w3 From a partnership | ((@w3b $262,000))
text @w4 The same $262,000 that __@w4b the S corporation's owner__ had
text @w5 The tax didn't go away. __@w5b* It waited__
```

So is the partnership a free pass? [ti1] Look at the land that she's holding now. What's her basis in it? [v1] With the two corporations, it's [v1b] $300,000. The gain has been taxed already, so she starts fresh at today's value. [e] The partnership is different. [e1] She takes her own [e1b] $80,000, [e2] subtracts the [e2b] $42,000 of cash, [e3] and whatever's left goes to the land. That's only [v3] $38,000. [w] Now say that she sells the land [ti2] next week for $300,000. [w1] With a corporation, [w1b] there's no gain. [w3] With the partnership, she has [w3b] $262,000 of it. [w4] And that's exactly what [w4b] the S corporation taxed the first time. [w5] So the tax didn't go away. [w5b] It waited for her to sell.

## When it can't wait (limits)

```screen
# One: __@ti1 a lot of cash__
[left 34]
image cash 1:1 w=420
[right]
table Nina leaves the partnership | Amount
- @a The cash she gets | ((@ab=black $100,000))
- @a1 Her basis | ((@a1b=black (80,000)))
- (total) @a2 A gain, right away | ((@a2b* $20,000))
--- @l
# Two: __@ti2 a loss__, when there's no land
[left 34]
image harvest 1:1 w=420
[right]
table She gets cash and inventory | Amount
- @l9 Her basis | ((@l9+0.5=black $80,000))
- @x1 The cash | ((@x1b=black (42,000)))
- (total) @x4 What's left | ((@x4b=black $38,000))
- @x2 Inventory keeps __@x2b its old basis__ | @x3 ((@x3b=black (10,000)))
- (total) @l1 A capital loss | ((@l1b* $28,000))
--- @only
# She gets a loss only if she takes __@ti3 nothing else__
cards h=260
- @i1 ![cash] __@i1b Cash__
- @i2 ![harvest] __@i2b Inventory__
- @i3 ![invoice] __@i3b Unrealized receivables__ ;; __@i4 Not paid, // and not taxed yet__
```

There are two times when a partner doesn't wait. The first is [ti1] a lot of cash. [a] Say that Nina gets [ab] $100,000 in cash, and then the land. [a1] Her basis is only [a1b] $80,000, [a2] so she has a [a2b] $20,000 gain right away. [l] The second is [ti2] a loss. [l9] This time there's no land. [x1] She gets the [x1b] $42,000 of cash, and some inventory that cost the partnership $10,000. [x4] The cash brings her basis down to [x4b] $38,000. Land could take all of that. [x2] But inventory can't have [x2b] a higher basis than the partnership had, [x3] so it stops at [x3b] $10,000. [l1] That leaves [l1b] $28,000 with nowhere to go, and it's a capital loss. [only] She gets that loss only when there's [ti3] nothing in the box but [i1] [i1b] cash, [i2] [i2b] inventory, [i3] [i3b] and unrealized receivables. [pause 0.8] Those are bills that customers [i4] haven't paid yet, so nobody has been taxed on them.

## If there's a mortgage (debt)

```screen
# A mortgage __@ti1 comes off what she gets__
[left 34]
image mortgage-taken-over 1:1 w=420
[right]
table @d0 From a corporation | Amount
- @d1 The land | ((@d1b=black $300,000))
- @d2 The mortgage she takes over | ((@d2b=black (60,000)))
- (total) @d3 What she gets for her stock | ((@d3b $240,000))
text @d4 Her basis in the land is still __@d4b* $300,000__
--- @pd
# For a partner, debt __@ti2 works like cash__
[left 36]
image bank 1:1 w=450
[right]
list plain
- @u0 Nina's share of the bank loan: __@u0b $50,000__
- @u6 It's part of __@u6b her $80,000 basis__
- @u7 Now it's __@u7b* paid off__
--- @u1
# So she gets __@ti3 more than cash__
table From a partnership | Amount
- @u1 The cash she gets | ((@u1b=black $42,000))
- @u2 Her share of the loan, paid off | ((@u2b=black 50,000))
- (total) @u3 It all counts as cash | ((@u3b=black $92,000))
- @u4 Her basis | ((@u4b=black (80,000)))
- (total) @u5 Her gain | ((@u5b* $12,000))
```

What if there's a mortgage on the land, and Nina takes it over? [d0] With the two corporations, the company's side is the same, [ti1] but she gets less. [d1] The land's worth [d1b] $300,000. [d2] Take off the mortgage, say [d2b] $60,000, [d3] and what she gets for her stock is [d3b] $240,000. [d4] Her basis in the land is still [d4b] all $300,000, because she has to pay that debt. [pd] For a partner, [ti2] debt works like cash. [u0] Say that the partnership has a bank loan, and Nina's share of it is [u0b] $50,000. [u6] That's part of [u6b] her $80,000 basis. [u7] Before the partnership closes, it [u7b] pays off the loan. [u1] So she gets [u1b] $42,000 of cash, [u2] [ti3] and she's also free of [u2b] $50,000 of debt. [u3] That counts as [u3b] $92,000 of cash. [u4] It's more than [u4b] her basis, [u5] so now she has [u5b] a $12,000 gain.

## A second company (try)

```screen
# Do it once more, with __@ti1 Cub Co.__
[left 34]
image farmland 1:1 w=420
[right]
table Cub Co. is closing | Amount
- @f1 Its land, worth today | ((@f1b=black $250,000))
- @f2 The land's basis | ((@f2b=black 150,000))
- @f3 Cash, before any tax | ((@f3b=black 21,000))
- @f4 The owner's basis | ((@f4b=black 120,000))
text @f5 How much gain does __@f5b the owner__ report?
```

Let's do it once more, with another company. [ti1] Cub is closing. [f1] It has land that's worth [f1b] $250,000, [f2] and it paid [f2b] $150,000 for that land. [f3] It also has [f3b] $21,000 of cash. [f4] The owner's basis is [f4b] $120,000. [f5] So how much gain [f5b] does the owner report? We'll take the three kinds in order. [pause 1.5]

## Cub Co., three ways (solved)

```screen
# As a C corporation, __@ti1 the tax comes first__
[left 50]
table Inside Cub Co. | Amount
- @c0 Its gain | ((@c0b=black $100,000))
- @p1 Its tax, at 21% | ((@p1b=black $21,000))
- @p1c Cash left | ((@p1c+0.4=black $0))
[right]
table The owner | Amount
- @r1 The land | ((@r1b=black $250,000))
- @b1 The owner's basis | ((@b1b=black (120,000)))
- (total) @t1 The owner's gain | ((@t1b $130,000))
--- @p2
# As an S corporation, __@ti2 the basis goes up first__
[left 50]
table The owner's basis | Amount
- @p2 At the start | $120,000
- @p2 Passed through, and taxed | ((@p2b 100,000))
- (total) @b2 The new basis | ((@b2b=black $220,000))
[right]
table The owner | Amount
- @r2 The land and the cash | ((@r2b=black $271,000))
- @r3 The new basis | (220,000)
- (total) @r4 One more gain | ((@r4b=black $51,000))
- (total) @t2 In all | ((@t2b $151,000))
--- @p3
# As a partnership, __@ti3 there's no gain yet__
[left 34]
image waiting-bill 1:1 w=420
[right]
table The owner | Amount
- @p3 The cash | ((@t3=black $21,000))
- @p3 The owner's basis | ((@t3b=black $120,000))
- (total) @t3 Gain now | ((@t3c* None))
--- @but
# Which way is __@ti4 cheaper__?
table | C corporation | S corporation
- @but The owner's gain | $130,000 | ((@but+1=black $151,000))
- @x1 The company's own tax | ((@x1b=black $21,000)) | @x1 $0
- @x2 The owner's tax, at 20% | @x3 26,000 | @x5 30,200
- (total) @x3 All of the tax | @x3 ((@x4=black $47,000)) | @x5 ((@x5b* $30,200))
```

[c0] The company's gain is [c0b] $100,000. [p1] With a C corporation, it's taxed inside, [p1b] so the tax takes all $21,000 [p1c] of the cash. [r1] The owner gets the land, [ti1] for [r1b] $250,000. [b1] Take off [b1b] the basis, [t1] and the gain is [t1b] $130,000. [p2] With an S corporation, the [p2b] $100,000 passes through. [b2] So [ti2] the basis goes up to [b2b] $220,000. [r2] The owner gets the land and the cash, [r2b] $271,000. [r3] [r4] That's another [r4b] $51,000 of gain, [t2] and [t2b] $151,000 in all. [p3] And with a partnership, [ti3] there's none, [t3] because the cash [t3b] is less than the basis. [t3c] [but] Did you notice that the S corporation's owner reports the most? [x1] It's still [ti4] the cheaper way out, because the C corporation paid [x1b] a tax of its own. [pause 0.8] [x2] Say that the owner pays 20%, too. [x3] Then the C corporation costs [x4] $47,000 in all, [x5] and the S corporation costs only [x5b] $30,200.

## The whole thing (recap)

```screen
# Two levels, one level, or __@ti1 later__
table | C corporation | S corporation | Partnership
- @x1 The company | @c1 __@c1b Pays 21%__ | @s1 __@s1b Passes it on__ | @p1 __@p1b No gain__
- @x2 The owner | @cs __@cs+0.5 Taxed again__ | @cs Basis up first, __@sb then taxed__ | @p2 Only if __@p2b cash is over basis__
- @x3 Basis in the land | @x3b __@x3c Today's value__ | @x3b __@x3c Today's value__ | @x4 __@x4b* What's left of hers__
```

Here it is in three rows. [x1] First, the company. [c1] A C corporation [c1b] pays. [s1] An S corporation [s1b] passes its gain through. [p1] A partnership [p1b] has none. [x2] Then, the owner. [cs] In both corporations, she compares what she gets with her stock basis, and the S corporation [sb] raises that basis first. [p2] In a partnership, she has a gain only when [p2b] the cash is more than her basis. [x3] And last, the property. [x3b] From a corporation, it comes at [x3c] today's value. [x4] From a partnership, it takes [x4b] what's left of her own basis, so the tax comes [ti1] later.

## Where to go next (outro)

[links] So when a company holds land that has gone up, a partnership is the easiest one to leave. [next] In the next video, somebody wants to buy the company instead of closing it. We'll see if it's better for the owners to sell their stock, or the company's assets.
