---
number: 7.9
title: Property out of // an S corporation
subtitle: A sale that never happened, and a loss that can disappear
bear: calculator
voice: Brendon
spoken: shine
links: S Corporations: the chapter, its practice questions, and a simulation
---

## A sale without a buyer (hook)

```screen
# For tax, property that goes to the owner __@ti1 is sold__
[left 38]
image sawmill 1:1 w=480
[right]
big @a0 Kodiak Corp. runs __@a0b a sawmill__
list plain
- @a1 Tessa owns __@a1b all of it__
- @a2 It has been an S corporation // __@a2b since its first day__
- @a3 She wants to own // some of its land __@a3b herself__
--- @tw
# The land can reach her __@tw1 in two ways__
buckets h=230
- @b1 ![land-leaves-the-fence] __@b1b The company keeps going__
  - @b2 This is __@b2b* a distribution__
- @c1 ![closed-office] __@c1b The company closes__
  - @c2 This is __@c2b* a complete liquidation__
text @d1 The big difference between them is __@d1b* what happens to a loss__
```

When an S corporation gives property to its owner, the tax law acts as if the company [ti1] sold it. Nobody paid a cent, and there can still be tax. [a0] Take Kodiak Corp., which runs [a0b] a sawmill. [a1] Tessa owns [a1b] all of it, [a2] and it's been an S corporation [a2b] since its first day. [a3] Now she'd like to own some of its land [a3b] herself. [tw] The land can reach her [tw1] in two ways. [b1] In the first one, [b1b] the company keeps going, and just hands her the land. [b2] That's [b2b] a distribution. [c1] In the second one, [c1b] the company closes, and everything that it owns goes to her. [c2] That's [c2b] a complete liquidation. The rules are almost the same. [d1] The big difference is [d1b] what happens to a loss. [title] In this video, Tessa will [gain] take some land while the company keeps going, and [loss] we'll see what happens if it has lost value. Then we'll [close] close the company, [mix] see why the kind of gain matters, [count] and use a loss. And we'll [mort] add a mortgage, and [part] see how a partnership is different.

## The company keeps going (gain)

```screen
# The land has __@g1 a gain inside it__
[left 38]
image land-with-old-price 1:1 w=460
[right]
stack max=90000 What the land is worth: __@v0 $90,000__
- @v1 gray 40000 __@v1b $40,000__ ;; Kodiak Corp.'s basis
- @v2 green 50000 __@v2b* $50,000__ ;; Gain
text @v3 Kodiak Corp. reports it, __@v3b as if it sold the land__
text @v4 The gain passes through to __@v4b* Tessa__
--- @or
# The gain goes in __@or1* before the land comes out__
bridge h=400 $
- @p0 (start) Her stock basis | 50000
- @p1 The gain | ((@p1b=black +50000))
- @p2 The land's value | ((@p2b=black -90000))
- @p3 (total) What is left | ((@p3b 10000))
text @p4 With the land first, __@p4b=yellow $40,000 of it doesn't fit__
--- @ow
# She is taxed __@ow1* once__
buckets h=220
- @w1 ![tax-return] Her income
  - @w2 __@w2b $50,000__ of gain, this year
- @w3 ![forest-lot] Her basis in the land
  - @w4 __@w4b $90,000__, what it is worth today
text @w5 If she sells it for $90,000, there is __@w5b no more gain__
--- @ki
# What kind of gain? __@ki1 Look at the property__
buckets h=220
- @l1 ![farmland] Land, held for years
  - @l2 __@l2b* Long-term capital gain__
- @m1 ![factory-machine] A machine
  - @m2 Its basis fell because of __@m2b depreciation__
  - @m3 __@m3b* Ordinary income__, up to // the depreciation deducted
```

Start with the company that keeps going. [v0] The land is worth $90,000. [v1] Kodiak bought it years ago, and its basis is [v1b] $40,000. [v2] So there's [g1] a gain of [v2b] $50,000 inside it. [v3] When the land goes to Tessa, Kodiak has to report that gain, [v3b] as if it had sold the land to a stranger. [v4] But an S corporation usually pays no tax itself, so the gain passes through to [v4b] Tessa, on her K-1. [or] Now her stock basis, and here, the order matters. [p0] She starts with $50,000. [p1] First, [p1b] the gain goes in, and that makes $100,000. [p2] Then the land comes out, at its value, [p2b] $90,000. [p3] And [p3b] $10,000 is left. What if you take the land out first? [p4] Then [p4b] $40,000 of it doesn't fit, and you'd tax her on a second gain that isn't real. [or1] So the gain always goes in first. [ow] Done right, she's taxed [ow1] once. [w1] She has [w2] [w2b] $50,000 of gain this year. [w3] And her basis in the land is [w4] [w4b] $90,000, what it's worth today. [w5] So if she sells it tomorrow for $90,000, there's [w5b] no more gain. [ki] What kind of gain is it? [ki1] Look at the property. [l1] Land that Kodiak held for years as an investment gives her [l2] [l2b] a long-term capital gain. [m1] But say that it was a machine, [m2] and its basis was low because of [m2b] depreciation. [m3] Then the gain is [m3b] ordinary income, up to the depreciation that was deducted.

## Land that has lost value (loss)

```screen
# A new highway made this land __@lo1=yellow worth less__
[left 38]
image highway-through-the-lot 1:1 w=470
[right]
stack max=60000 Kodiak Corp.'s basis: __@s0 $60,000__
- @s1 gray 35000 __@s1b $35,000__ ;; What it is worth
- @s2 (hatch) 25000 __@s2b $25,000__ ;; The loss
text @s3 If Tessa takes it, __@s3b=yellow* nobody deducts the loss__
text @s4 Her basis in the land is __@s4b only $35,000__
--- @se
# So __@se1* sell it first__, and give her the cash
table Tessa starts with $80,000 | She takes the land | It is sold first
- @r1 Loss on her K-1 | __@r1a=yellow $0__ | __@r1b ($25,000)__
- @r2 What comes out to her | (35,000) | (35,000)
- (total) @r3 Her stock basis | ((@r3a=black $45,000)) | ((@r3b=black $20,000))
- @r4 The $25,000 loss | __@r4a=yellow* Gone for good__ | __@r4b* She can use it__
text @r5 The buyer can't be __@r5b=yellow Tessa, or her close family__
```

Now take another piece of land. [lo1] A highway was built through it, so it's worth less than before. [s0] Kodiak's basis is $60,000, [s1] and it's worth [s1b] $35,000. [s2] So there's a loss of [s2b] $25,000. Does the company get to deduct it? Not if it keeps going. A gain counts, and a loss doesn't. [s3] So if Tessa takes the land, [s3b] nobody ever deducts that $25,000. [s4] And her basis in the land is [s4b] only $35,000, what it's worth. [se] So what should they do? [se1] Sell it first, to somebody else. Say that her stock basis is $80,000. [r1] If she takes the land, the loss on her K-1 is [r1a] zero. If Kodiak sells it, it's [r1b] $25,000. [r2] Either way, $35,000 comes out to her, in land or in cash. [r3] She ends with a basis of [r3a] $45,000, or [r3b] $20,000. That looks worse, [r4] but on the left, the loss is [r4a] gone for good, and on the right, [r4b] she can use it. [r5] Just don't sell it [r5b] to Tessa, or to her close family. A loss on that sale wouldn't count, either.

## The company closes (close)

```screen
# When Kodiak Corp. closes, __@q1 two things happen__
[left 38]
image closed-office 1:1 w=470
[right]
list numbers
- @q2 The company __@q2b* sells everything__, as far as the tax law goes
- @q3 Tessa __@q3b* sells her stock__, for whatever she receives
text @q4 The first one __@q4b changes her basis__ for the second
--- @ev
# First, the company __@ev1 sells everything__
table What goes to Tessa | Basis | Value
- @e1 Cash | $20,000 | $20,000
- @e2 Land | 140,000 | 240,000
- (total) @e3 All of it | $160,000 | ((@e3b=black $260,000))
- @e4 The land's gain | | ((@e4b $100,000))
--- @st
# Second, Tessa __@st1 sells her stock__
bridge h=400 $
- @f1 (start) Her basis | 180000
- @f2 The gain | ((@f2b=black +100000))
- @f3 (total) Basis now | ((@f3b=black 280000))
- @f4 (start) She receives | ((@f4b=black 260000))
text @f5 She receives less than her basis, // so she has a __@f5b* $20,000 capital loss__
--- @on
# Did the gain __@on1 get taxed twice__?
[left 38]
image scale 1:1 w=440
[right]
text @h0 The two sales together:
eq @h1 $100,000 | @h2 - $20,000 | @h3 = ((@h3b $80,000))
text @h4 What she really made:
eq @h5 $260,000 | @h6 - $180,000 | @h7 = ((@h7b $80,000))
text @h8 So it is __@h8b* taxed once__
```

Now let's close the company. [q1] Two things happen, one right after the other. [q2] First, as far as the tax law goes, the company [q2b] sells everything that it owns. [q3] Then Tessa [q3b] sells her stock back, for whatever she receives. [q4] And the first sale [q4b] changes her basis for the second. [ev] So take [ev1] the first sale. [e1] She gets $20,000 in cash, [e2] and land that's worth $240,000. [e3] That's [e3b] $260,000. [e4] The land's basis is $140,000, so the gain is [e4b] $100,000, and it goes on her K-1. [st] Now [st1] the second sale. [f1] Before all this, her stock basis was $180,000. [f2] [f2b] The gain goes in first, [f3] so now it's [f3b] $280,000. [f4] And for that stock, she receives [f4b] $260,000. [f5] So she has [f5b] a capital loss of $20,000. [on] A gain, and then a loss? That looks strange, so check it. [h0] Put the two sales together. [h1] $100,000 of gain, [h2] less a $20,000 loss, [h3] is [h3b] $80,000. [h4] Now look at what she really made. [h5] She received $260,000, [h6] for stock that had a basis of $180,000. [h7] That's [h7b] $80,000, too. [on1] So nothing was taxed twice. [h8] In an S corporation, it's [h8b] taxed once.

## When the gain and the loss don't mix (mix)

```screen
# What if the gain came __@mi1=yellow from a machine__?
buckets h=230
- @i1 ![factory-machine] The company's sale
  - @i2 $100,000 of __@i2b=yellow* ordinary income__
- @i3 ![shares] Her stock
  - @i4 $20,000 of __@i4b=yellow* capital loss__
text @i5 A capital loss can lower other income // by only __@i5b* $3,000 a year__
--- @mt
# The same company, and __@mt1 more tax this year__
table Tessa, with no other capital gains | Gain on land | On a machine
- @j1 On her K-1 | $100,000 | $100,000
- @j2 Loss she can use | (20,000) | __@j2b=yellow (3,000)__
- (total) @j3 Taxed this year | ((@j3a=black $80,000)) | ((@j3b $97,000))
text @j4 The other __@j4b $17,000 of the loss__ waits for later years
```

That worked because both numbers were capital. But [mi1] what if the gain had come from a machine? [i1] Then the $100,000 on her K-1 is [i2] [i2b] ordinary income, because of the depreciation. [i3] Her stock is still a capital asset, so the $20,000 is still [i4] [i4b] a capital loss. [i5] And in one year, a capital loss can lower other income by only [i5b] $3,000. [mt] Put the two side by side. [j1] The K-1 says $100,000 both times. [j2] With land, she uses the whole $20,000 loss. With a machine, and no other capital gains, she uses [j2b] $3,000. [j3] So she's taxed on [j3a] $80,000, or on [j3b] $97,000. [mt1] It's the same company, and the same money. [j4] The other [j4b] $17,000 of the loss waits for later years.

## This time, a loss counts (count)

```screen
# Remember __@rm1 the highway land__?
buckets h=230
- @rk ![highway-through-the-lot] The company keeps going
  - @rk1 The $25,000 loss is __@rk2=yellow* gone__
- @rc ![closed-office] The company closes
  - @rc1 The $25,000 loss __@rc2* counts__
--- @lc
# The loss __@co1* goes into her basis first__
table Kodiak Corp. closes, with the highway land | Amount
- @n1 Tessa's stock basis | $90,000
- @n2 The land's loss | ((@n2b=black (25,000)))
- (total) @n3 Her basis now | $65,000
- @n4 Cash of $45,000, and land worth $35,000 | __@n4b $80,000__
- (total) @n5 Capital gain on her stock | ((@n5b $15,000))
--- @ck
# Check it: __@ck1* she lost $10,000__
[left 38]
image magnifier 1:1 w=440
[right]
text @n6 The two sales together:
eq @n7 $25,000 | @n7+0.6 - $15,000 | @n8 = ((@n8b $10,000))
text @n9 What she really lost:
eq @na $90,000 | @nb - $80,000 | @nc = ((@ncb $10,000))
--- @li
# But there is __@li1=yellow a limit for big owners__
[left 38]
image tools-into-the-company 1:1 w=450
[right]
big @o1 Does the owner who gets it // have __@o1b more than half__ of the stock?
list
- @o2 It isn't __@o2a pro rata__, a fair share // for every owner: __@o2b=yellow* no loss__
- @o3 An owner put it in, tax-free, during // the last __@o3b five years__: __@o3c=yellow* no loss__
text @o4 So nobody can __@o4b add a loss at the end__
--- @bi
# Was it __@bi1 a C corporation before__?
[left 38]
image hourglass 1:1 w=440
[right]
big @t1 The __@t1b* built-in gains tax__
list plain
- @t2 It became an S corporation // __@t2b in the last five years__
- @t3 The gain __@t3b was already there__ // when it changed
- @t4 Then __@t4b=yellow the company itself__ pays 21% on it
```

Here's the big difference. Remember [rm1] the highway land? [rk] While the company keeps going, [rk1] its $25,000 loss is [rk2] gone. [rc] But when the company closes, [rc1] the loss [rc2] counts. [lc] And again, it [co1] goes into her basis first. [n1] Say that Tessa's stock basis is $90,000. [n2] The loss passes through to her, [n2b] $25,000, [n3] and that leaves $65,000. [n4] She gets $45,000 in cash, and the land, which is worth $35,000. That's [n4b] $80,000, [n5] so she has a gain on her stock, [n5b] $15,000. [ck] Now check it. [n6] Put the two sales together. [n7] A $25,000 loss, less a $15,000 gain, [n8] is [n8b] $10,000. [n9] And what did she really lose? [na] Her stock had a basis of $90,000, [nb] and she got $80,000 for it. [nc] So [ck1] she lost [ncb] $10,000, and the law counts exactly that. [li] But there's [li1] a limit. [o1] It's for property that goes to an owner who has [o1b] more than half of the stock, like Tessa. [o2] If the property isn't handed out [o2a] pro rata, which means a fair share for every owner, [o2b] the loss doesn't count. [o3] And if an owner put it in, tax-free, during [o3b] the last five years, [o3c] it doesn't count, either. [o4] So nobody can [o4b] add a loss just before the company closes. [bi] There's one more thing to ask. [bi1] Was this company a C corporation before? Kodiak never was. [t1] But if it was, watch for [t1b] the built-in gains tax. [t2] It applies if the company changed [t2b] in the last five years, [t3] to a gain that [t3b] was already there on the day it changed. [t4] And [t4b] the company itself pays it, at 21%.

## A building with a mortgage (mort)

```screen
# Tessa gets a building __@mo1 and its mortgage__
[left 38]
image mortgage-comes-along 1:1 w=460
[right]
table Kodiak Corp.'s building | Amount
- @x1 Value | $400,000
- @x2 Basis | 220,000
- (total) @x3 Gain on her K-1 | ((@x3b=black $180,000))
- @x4 Mortgage | __@x4b=yellow $120,000__
--- @wh
# The mortgage __@wh1* lowers what she receives__
text @y0 She receives the building and $20,000, less the mortgage:
eq @y1 $400,000 | @y2 + $20,000 | @y3 - $120,000 | @y4 = ((@y4b $300,000))
text @y5 Her stock basis, with the gain:
eq @y6 $150,000 | @y7 + $180,000 | @y8 = ((@y8b=black $330,000))
text @y9 So she has a __@y9b* $30,000 capital loss__
text @y10 Her basis in the building is __@y10b* all $400,000__
--- @ov
# What if it owes __@ov1=yellow more than it's worth__?
columns h=300 max=140000 $
- @z1 gray Value | 100000
- @z2 green Mortgage | 120000
- @z3 gray Basis | 90000
text @zs It counts as sold __@zsb* for the mortgage__
eq @z4 $120,000 | @z5 - $90,000 | @z6 = ((@z6b $30,000)) of gain
```

Now say that Kodiak owns a building, too, [mo1] and the building has a mortgage. [x1] It's worth $400,000, [x2] and its basis is $220,000. [x3] So when the company closes, [x3b] $180,000 of gain goes on Tessa's K-1. The mortgage doesn't change that. [x4] But she has to pay [x4b] the $120,000 mortgage from now on. [wh] So it [wh1] lowers what she receives. [y0] [y1] She gets the $400,000 building, [y2] plus $20,000 in cash, [y3] less the $120,000 mortgage. [y4] That's [y4b] $300,000. [y5] [y6] Her stock basis was $150,000, [y7] and the gain adds $180,000. [y8] So it's [y8b] $330,000. [y9] She has [y9b] a $30,000 capital loss. [y10] And her basis in the building is [y10b] the full $400,000, because she's the one who'll pay off the mortgage. [ov] Here's the last twist. What if a building owes [ov1] more than it's worth? [z1] This one's worth $100,000, [z2] but its mortgage is $120,000. [zs] Then the law acts as if it sold [zsb] for the mortgage, not for the value. [z3] Its basis is $90,000. [z4] So take $120,000, [z5] less $90,000, [z6] and the gain is [z6b] $30,000.

## A partnership would wait (part)

```screen
# Which kind of company __@pk1 gives up the property__?
buckets h=230
- @k1 ![sawmill] An S corporation
  - @k2 For tax, it __@k2b* sells the property__
- @k3 ![partners-share-the-load] A partnership
  - @k4 It __@k4b* just hands it over__
text @k0 Both pass their income through to the owners
--- @pt
# A partnership __@pa1* usually waits__
table Property goes to an owner | S corporation | Partnership
- @u1 It has gained value | __@u1a Taxed now__ | __@u1b* The gain waits__
- @u2 It has lost value | __@u2a=yellow Lost, unless it closes__ | __@u2b* The loss waits__
- @u3 The owner's basis in it | __@u3a Its value__ | __@u3b The partnership's basis__
text @u4 So ask first: __@u4b* which kind of company is it__?
```

It's easy to mix up an S corporation and a partnership, [k0] because both pass their income through to the owners. But look at what happens when [pk1] property goes out. [k1] [k2] For tax, an S corporation [k2b] sells it. [k3] [k4] A partnership [k4b] just hands it over. [pt] So the tax in a partnership [pa1] usually waits. [u1] If the property has gained value, an S corporation's owner is [u1a] taxed now. In a partnership, [u1b] the gain waits until somebody sells it. [u2] If it has lost value, an S corporation's loss [u2a] is gone, unless the company closes. In a partnership, [u2b] the loss waits, too. [u3] And that's because of the basis. From an S corporation, it's [u3a] the property's value. From a partnership, it's usually [u3b] the basis that the partnership had. [u4] So before you work out anything, ask [u4b] which kind of company it is.

## The whole thing (recap)

```screen
# Property out of an S corporation
recap
- @r1 :trending-up: It gained value | @r1b __@z1* Taxed as if it was sold__
- @r2 :list-ordered: Stock basis | @r2b Gain in first, __@z2* then the value out__
- @r3 :trending-down: It lost value | @r3b No loss, so __@z3* sell it first__
- @r4 :door-closed: The company closes | @r4b __@z4* Two sales__: everything, then the stock
- @r5 :check: A loss when it closes | @r5b It counts, __@z5* with limits__
- @r6 :landmark: A mortgage | @r6b Lowers __@z6* what she receives__
```

Here's the whole thing. [r1] When property that has gained value goes to the owner, [r1b] it's [z1] taxed as if it was sold. [r2] In her stock basis, [r2b] the gain goes in first, [z2] and then the property comes out at its value. [r3] When property has lost value, and the company keeps going, [r3b] nobody gets the loss. So [z3] sell it first. [r4] When the company closes, [r4b] there are [z4] two sales: everything that it owns, and then the stock. [r5] That's when a loss [r5b] counts, [z5] with limits for big owners. [r6] And a mortgage [r6b] lowers [z6] what she receives, but not her basis in the building.

## Where to go next (outro)

[links] So before an owner takes something home from an S corporation, find out what it's worth, and what its basis is. [next] In the next video, Tessa has a different problem. Another company of hers loses money, and we'll follow her basis through three years.
