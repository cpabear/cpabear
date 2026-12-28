---
number: 13.6
title: The accumulated adjustments // account and distributions
subtitle: Which layer does the cash come from?
bear: journal
voice: Rob
spoken: shine
links: S Corporation: the chapter, its practice questions, and a simulation
---

## Cash comes out in layers (hook)

```screen
# Cash can come out of an S corporation __@ti1 in layers__
[left 38]
image earth-layers 1:1 w=500
[right]
big @a1 The top layer __@a1b* goes first__
list plain
- @a2 Some layers are __@a2b tax free__
- @a3 One is __@a3b=yellow* a dividend__
--- @sk
# Skechers was __@ti2 an S corporation__
logo skechers
[left 38]
image sneakers 1:1 w=460
[right]
big @s1 From __@s1b May 1992__ to __@s2b June 1999__
list plain
- @s3 Then "the Company terminated // __@s3b=line its S Corporation status__"
- @s4 And it __@s4b sold stock to the public__
small Skechers, Form 10-K for 1999
--- @pd
# In 1999, it paid its owners __@ti3* for its S years__
stack max=35.4 Distributions tied to its S years: __@p1 about $35 million__
- @p2 green 21 __@p2b $21 million__ ;; Paid with money from its stock sale
- @p2+0.6 gray 14.4 The rest
text @p5 The owners had __@p5b* already been taxed__ on those years' earnings
small Skechers, Form 10-K for 1999, rounded
--- @rul
# Why would owners __@ti4 take that cash out__?
[left 38]
image new-chest 1:1 w=470
[right]
big @p3 They are taxed on the profit // of an S corporation __@p3b every year__
list plain
- @p6 Even when it __@p6b stays in the company__
- @p4 So later, it can come out __@p4b* tax free__, // up to their stock basis
```

When an S corporation pays its owner cash, the tax depends on where that cash comes from. Think of [ti1] layers in the ground. [a1] The top layer [a1b] goes first. [a2] Some layers are [a2b] tax free, [a3] and one of them is [a3b] a dividend. [sk] Skechers, the shoe company, was [ti2] an S corporation, [s1] from [s1b] May 1992 to [s2b] June 1999. Then, it says, [s3] quote, "the Company terminated [s3b] its S Corporation status," [s4] and right after that, it [s4b] sold stock to the public. [pd] In the same year, it also paid its owners [ti3] for its S years. It declared [p1] about $35 million of distributions, [p2] and paid about [p2b] $21 million of that with money from the stock sale. [p5] The filing also says that the owners had [p5b] already been taxed on the company's earnings from those years. [rul] Why would owners [ti4] take that cash out? [p3] They're taxed on an S corporation's profit [p3b] every year, [p6] even when it [p6b] stays in the company. [p4] So later, it can come out [p4b] tax free, up to their stock basis. [title] So in this video, we'll start with the easy case, [never] a company that was never a C corporation. Then we'll meet one that was, and has [two] two kinds of profit. We'll [aaa] keep count of the good kind, and [order] go down through the layers. We'll go [deep] all the way to the bottom, and end with [lossy] a year with a loss.

## The easy case: never a C corporation (never)

```screen
# Always an S corporation? __@ti1* Skip the layers.__
[left 38]
image shares 1:1 w=460
[right]
big @n0 You only need __@n0b the owner's stock basis__
table After the year's income |
- @n1 Stock basis | ((@n1b=black $50,000))
- @n2 Cash that the owner takes out | ((@n2b=black $60,000))
--- @spl
# Basis comes out tax free, and __@tn the rest is a gain__
stack max=60000 The cash: $60,000
- @n3 green 50000 __@n3b $50,000__ ;; Tax free: the stock basis
- @n4 dark 10000 __@n4b $10,000__ ;; Capital gain
list plain
- @n5 None of it is __@n5b* a dividend__
- @n6 The owner was __@n6b taxed on the profit already__
```

So, the easy case. If a corporation has always been an S corporation, you can [ti1] skip the layers. [n0] You only need [n0b] the owner's stock basis. [n1] Say that it's [n1b] $50,000, after the year's income went in, [n2] and the owner takes out [n2b] $60,000. [spl] [n3] The first [n3b] $50,000 is tax free. [n4] The other $10,000 [tn] goes past the basis, so it's [n4b] a capital gain. [n5] And that's all. None of it is [n5b] a dividend, [n6] because the owner was [n6b] taxed on the profit already, in the year when it was earned.

## Two kinds of profit (two)

```screen
# Wade's company __@ti1 drills water wells__
[left 38]
image wade 1:1 w=520 | @wa Wade
[right]
big @w1 Bear Co.
list plain
- @w2 Wade owns __@w2b all of the stock__
- @w3 It is an S corporation, // but __@w3b=yellow* it was not always one__
--- @tm
# It was __@ti2 a C corporation__ for six years
timeline 2014.6..2027 pad=0
- @t1 span dark 2015..2021 __@t1b A C corporation__
- @t2 span green 2021..2027 __@t2b An S corporation__
- @t1 2015 Start of 2015
- @t2 2021 January 1, 2021
text @t3 So it can hold __@t3b* two kinds of profit__
--- @kin
# Who paid the tax __@ti3 on each kind__?
cards h=250
- @o1 ![old-chest] From the C years ;; Taxed to the company. // Wade's tax __@o2=yellow* is still to come__.
- @o3 ![new-chest] From the S years ;; Taxed to Wade. // He has __@o4* paid his tax already__.
--- @nam
# Each kind has __@ti4 a long name__
table Profit that is still in Bear Co. | What it is called
- @m1 $25,000 from the C years | __@m1b Accumulated earnings and profits__
- @m2 $20,000 from the S years | __@m2b* Accumulated adjustments account__
text @m3 For short: __@m4 accumulated E&P__, and __@m3b AAA__
small Amounts on January 1, 2025
--- @ask
# So ask __@ti5 two questions first__
stairs
- @v1 Was it ever // __@v1b a C corporation__? | @v1c No > Basis only
- @v2 Are old earnings // __@v2b still left__? | @v2c No > Basis only
- @v3 (end) Count the layers
```

But a lot of companies have a past. [wa] This is Wade, and his company [ti1] drills water wells. [w1] It's Bear Co., [w2] and Wade owns [w2b] all of it. [w3] Today it's an S corporation, but [w3b] it wasn't always one. [tm] [t1] For its first six years, it was [t1b] [ti2] a C corporation. [t2] On January 1, 2021, it became [t2b] an S corporation. [t3] So there can be [t3b] two kinds of profit in there. The difference is [kin] who paid the tax [ti3] on each kind. [o1] In the C years, the company did. Wade hasn't paid tax on that profit yet, so [o2] his part is still to come, when it's paid out to him. [o3] In the S years, the profit was taxed to Wade himself, so he's [o4] paid his tax already. Becoming an S corporation didn't make the old profit go away. [nam] Each kind has [ti4] a long name. [m1] What's left from the C years is $25,000, and it's called [m1b] accumulated earnings and profits, [m3] or [m4] accumulated E&P. [m2] What's left from the S years is $20,000. That's in [m2b] the accumulated adjustments account, or [m3b] AAA. [ask] So when an S corporation pays out cash, ask [ti5] two questions first. [v1] Was it ever [v1b] a C corporation? [v1c] If not, only the stock basis counts. [v2] And are any of those old earnings [v2b] still left? [v2c] If not, it's the same. For Bear Co., the answer is yes both times, so [v3] we count the layers.

## Keeping count (aaa)

```screen
# AAA counts __@ti1* what Wade was taxed on__
[left 38]
image ledger 1:1 w=470
[right]
big @b1 And did not take out yet
list plain
- @b2 It is __@b2b the company's__ account, // not Wade's
- @b3 It started __@b3b at zero__, // on the first day as an S corporation
--- @tab
# 2025: AAA and basis, __@ti2 side by side__
table Bear Co.'s 2025 | AAA | Wade's basis
- @c1 January 1 | ((@c1b=black $20,000)) | ((@c1c=black $41,000))
- @c2 Business income | ((@c2b 45,000)) | 45,000
- @c3 Tax-exempt interest | ((@c3b=black 0)) | ((@c3c 4,000))
- @c4 A fine | ((@c4b=black (5,000))) | (5,000)
- (total) @c5 December 31 | ((@c5b $60,000)) | ((@c5c $85,000))
--- @gap
# Why is his basis __@ti3 $25,000 higher__?
stack max=85000 Wade's basis: $85,000
- @g1 green 60000 __@g1b $60,000__ ;; In AAA too
- @g2 gray 21000 __@g2b $21,000__ ;; Price of his stock
- @g3 gray 4000 __@g3b $4,000__ ;; Interest
text @g4 AAA leaves out __@g4b=yellow* tax-exempt income__
--- @why
# Why does AAA __@wy leave the interest out__?
[left 38]
image coins 1:1 w=460
[right]
list plain
- @y7 AAA counts what Wade __@y7b was taxed on__
- @y8 Nobody paid tax on __@y8b=yellow* this interest__
- @y9 It is still in his basis, // so it comes out __@y9b* after the old earnings__
```

AAA is a count of [ti1] what Wade was taxed on, [b1] and didn't take out yet. [b2] It's [b2b] the company's account, not his, [b3] and it started [b3b] at zero on the first day as an S corporation. It looks a lot like stock basis, so [tab] let's put them [ti2] side by side for 2025. [c1] AAA starts at [c1b] $20,000, and Wade's basis starts at [c1c] $41,000. [c2] The company earns [c2b] $45,000, and that goes into both. [c3] It also gets $4,000 of tax-exempt interest. That goes into [c3c] his basis, but [c3b] not into AAA. [c4] A fine of [c4b] $5,000 comes out of both. [c5] So on December 31, AAA is [c5b] $60,000, and his basis is [c5c] $85,000. [gap] Why is his basis [ti3] $25,000 higher? [g1] They share [g1b] $60,000. [g2] But his basis also has the [g2b] $21,000 that he paid for his stock, [g3] and the [g3b] $4,000 of interest. [g4] Don't forget that one. AAA leaves out [g4b] tax-exempt income. [why] Why does it [wy] leave the interest out? [y7] Because AAA counts what Wade [y7b] was taxed on, [y8] and nobody paid tax on [y8b] this interest. [y9] It's still in his basis, so it can come out tax free, too, but only [y9b] after the old earnings.

## Down through the layers (order)

```screen
# In 2026, Wade takes out __@ti1 $75,000__
[left 38]
image cash 1:1 w=460
[right]
list plain
- @d1 Bear Co. only __@d1b breaks even__ that year
- @d2 His basis is still __@d2b $85,000__
text @d3 So is all of it __@d3b=yellow tax free__?
--- @dr
# No: the old earnings are __@ti2=yellow in the way__
svg h=640
<g data-at="dr"><bar x="0" y="150" width="600" height="231" class="gray" /><bar x="0" y="385" width="600" height="94" class="gray" /><bar x="0" y="483" width="600" height="94" class="gray" /></g>
<g data-at="e1" data-fx="sweep"><bar x="0" y="150" width="600" height="231" class="green" /></g>
<g data-at="e2" data-fx="sweep"><bar x="0" y="385" width="600" height="55" class="dark" /></g>
<g data-at="dr"><picture name="drill-rig" x="297" y="150" width="190" height="150" /></g>
<path d="M300 150V381" pathLength="1000" data-at="e1" data-fx="draw" data-d="0.8" style="stroke-dasharray:1000;stroke:#fff;stroke-width:30;fill:none" />
<path d="M300 150V381" pathLength="1000" data-at="e1" data-fx="draw" data-d="0.8" style="stroke-dasharray:1000;stroke:var(--quiet);stroke-width:12;fill:none" />
<path d="M300 381V440" pathLength="1000" data-at="e2" data-fx="draw" data-d="0.8" style="stroke-dasharray:1000;stroke:#fff;stroke-width:30;fill:none" />
<path d="M300 381V440" pathLength="1000" data-at="e2" data-fx="draw" data-d="0.8" style="stroke-dasharray:1000;stroke:var(--quiet);stroke-width:12;fill:none" />
<text x="660" y="280" font-weight="500" data-at="dr">1. AAA</text><text x="1190" y="280" data-at="e1" hl="e1b">$60,000 tax free</text>
<text x="660" y="446" font-weight="500" data-at="dr">2. Old C earnings</text><text x="1190" y="446" data-at="e2" hl="e2b=yellow*">$15,000 dividend</text>
<text x="660" y="544" font-weight="500" data-at="dr">3. The rest of his basis</text><text x="1190" y="544" class="ax" data-at="e3">Not reached</text>
--- @aft
# The dividend does __@ti3=yellow not touch his basis__
[left 38]
image old-chest 1:1 w=460
[right]
table Wade's basis in 2026 |
- @f1 Before the cash | ((@f1b=black $85,000))
- @f2 Out of AAA | ((@f2b (60,000)))
- @f3 The $15,000 dividend | ((@f3b=black 0))
- (total) @f4 After the cash | ((@f4b $25,000))
text @f5 Bear Co. still has __@f5b $10,000__ of old C earnings
--- @inc
# What if Bear Co. __@ti6 earned $10,000__ first?
list plain
- @l1 AAA starts the year at __@l1b $60,000__
- @l5 The year's income __@l2b* goes in first__, and adds __@l2c $10,000__
stack max=75000 The same cash: $75,000
- @l3 green 70000 __@l3b $70,000__ ;; Out of AAA, tax free
- @l4 dark 5000 __@l4b $5,000__ ;; Dividend
--- @wro
# How much is the dividend? __@ti4 Three wrong answers__
table Wade takes out $75,000 | Dividend
- @x1 __@x1c Done right__ | __@x1b* $15,000__
- @x2 Forget the old earnings | ((@x2b=black $0))
- @x3 Put the tax-exempt interest into AAA | ((@x3b=black $11,000))
- @x4 Pay the old earnings out first | ((@x4b=black $25,000))
```

Now let's pay some cash. In 2026, [d1] Bear Co. only [d1b] breaks even, and Wade takes out [ti1] $75,000. [d2] His basis is still [d2b] $85,000. That's more than the cash. [d3] So is all of it [d3b] tax free? In a company that was never a C corporation, it would be. [dr] But here, the old earnings are [ti2] in the way. [e1] The first layer is AAA, so [e1b] $60,000 comes out tax free. [e2] The next layer is the old C corporation earnings. The other [e2b] $15,000 comes from there, and it's a dividend. [e3] The third layer is the rest of Wade's basis, but the cash never gets that deep. [aft] And what does that leave him? [f1] His basis was [f1b] $85,000. [f2] The $60,000 out of AAA [f2b] lowers it. [f3] The dividend [ti3] doesn't touch it, [f3b] because he pays tax on it. [f4] So he ends with [f4b] $25,000. [f5] And Bear Co. still has [f5b] $10,000 of the old earnings. [inc] What if Bear Co. had [ti6] earned $10,000 that year? [l1] AAA starts at [l1b] $60,000. [l5] The year's income [l2b] goes in first, and that adds [l2c] $10,000 before the cash comes out. [l3] So AAA covers [l3b] $70,000 of the cash, [l4] and only [l4b] $5,000 is a dividend. [wro] Back to the year when it broke even. An exam question can offer you [ti4] three wrong answers here. [x1] Done [x1c] right, the dividend is [x1b] $15,000. [x2] Forget the old earnings, and you get [x2b] zero. [x3] Put the $4,000 of tax-exempt interest into AAA, and you get [x3b] $11,000. [x4] And pay the old earnings out first, and you get [x4b] $25,000.

## All the way to the bottom (deep)

```screen
# What if he takes out __@ti1 $120,000__ instead?
svg h=640
<g data-at="start"><bar x="0" y="150" width="600" height="231" class="gray" /><bar x="0" y="385" width="600" height="94" class="gray" /><bar x="0" y="483" width="600" height="94" class="gray" /><bar x="0" y="581" width="600" height="39" class="gray" /></g>
<g data-at="h1" data-fx="sweep"><bar x="0" y="150" width="600" height="231" class="green" /></g>
<g data-at="h2" data-fx="sweep"><bar x="0" y="385" width="600" height="94" class="dark" /></g>
<g data-at="h3" data-fx="sweep"><bar x="0" y="483" width="600" height="94" class="green" /></g>
<g data-at="h4" data-fx="sweep"><bar x="0" y="581" width="600" height="39" class="dark" /></g>
<g data-at="start"><picture name="drill-rig" x="297" y="150" width="190" height="150" /></g>
<path d="M300 150V381" pathLength="1000" data-at="h1" data-fx="draw" data-d="0.8" style="stroke-dasharray:1000;stroke:#fff;stroke-width:30;fill:none" />
<path d="M300 150V381" pathLength="1000" data-at="h1" data-fx="draw" data-d="0.8" style="stroke-dasharray:1000;stroke:var(--quiet);stroke-width:12;fill:none" />
<path d="M300 381V479" pathLength="1000" data-at="h2" data-fx="draw" data-d="0.8" style="stroke-dasharray:1000;stroke:#fff;stroke-width:30;fill:none" />
<path d="M300 381V479" pathLength="1000" data-at="h2" data-fx="draw" data-d="0.8" style="stroke-dasharray:1000;stroke:var(--quiet);stroke-width:12;fill:none" />
<path d="M300 479V577" pathLength="1000" data-at="h3" data-fx="draw" data-d="0.8" style="stroke-dasharray:1000;stroke:#fff;stroke-width:30;fill:none" />
<path d="M300 479V577" pathLength="1000" data-at="h3" data-fx="draw" data-d="0.8" style="stroke-dasharray:1000;stroke:var(--quiet);stroke-width:12;fill:none" />
<path d="M300 577V620" pathLength="1000" data-at="h4" data-fx="draw" data-d="0.8" style="stroke-dasharray:1000;stroke:#fff;stroke-width:30;fill:none" />
<path d="M300 577V620" pathLength="1000" data-at="h4" data-fx="draw" data-d="0.8" style="stroke-dasharray:1000;stroke:var(--quiet);stroke-width:12;fill:none" />
<text x="660" y="280" font-weight="500" data-at="start">1. AAA</text><text x="1190" y="280" data-at="h1" hl="h1b">$60,000 tax free</text>
<text x="660" y="446" font-weight="500" data-at="start">2. Old C earnings</text><text x="1190" y="446" data-at="h2" hl="h2b=yellow">$25,000 dividend</text>
<text x="660" y="544" font-weight="500" data-at="start">3. The rest of his basis</text><text x="1190" y="544" data-at="h3" hl="h3b">$25,000 tax free</text>
<text x="660" y="615" font-weight="500" data-at="start">4. Past his basis</text><text x="1190" y="615" data-at="h4" hl="h4b=yellow">$10,000 gain</text>
--- @sum
# Only $35,000 of it __@ti2 is taxed__
table Wade takes out $120,000 | Tax free | Taxed
- @i1 AAA | ((@i1b $60,000)) | 0
- @i2 Old C earnings, a dividend | 0 | ((@i2b=black $25,000))
- @i3 The rest of his basis | ((@i3b 25,000)) | 0
- @i4 Past his basis, a capital gain | 0 | ((@i4b=black 10,000))
- (total) @i5 The whole $120,000 | ((@i5b $85,000)) | ((@i5c=black $35,000))
--- @sml
# AAA is tax free __@ti3* only up to his basis__
[left 38]
image ledger 1:1 w=460
[right]
table What if his basis were $50,000? |
- @j1 Out of AAA | ((@j1b=black $60,000))
- @j2 Tax free, up to his basis | ((@j2b (50,000)))
- (total) @j3 A capital gain | ((@j3b=black $10,000))
--- @gon
# And then __@ti5 the old earnings are gone__
[left 38]
image old-chest 1:1 w=460
[right]
list plain
- @k1 The $120,000 used up // __@k1b all $25,000__ of them
- @k2 The S years __@k2b do not add any__
- @k3 So the next time, // __@k3b* only his basis counts__
```

What if he takes out [ti1] $120,000 instead? Now the cash goes all the way down. [h1] AAA is first, and [h1b] $60,000 is tax free. [h2] Then come the old C corporation earnings, all [h2b] $25,000 of them, and that's a dividend. [h3] Below that is the rest of his basis. It was $85,000, AAA used up $60,000, so [h3b] $25,000 is left. That's tax free, too. [h4] And the last [h4b] $10,000 is past his basis, so it's a capital gain. [sum] Now add it up. [i1] There's [i1b] $60,000 tax free. [i2] There's a dividend of [i2b] $25,000. [i3] There's another [i3b] $25,000 tax free, [i4] and a gain of [i4b] $10,000. [i5] So [i5b] $85,000 is tax free, which is exactly his basis, and only [i5c] $35,000 [ti2] is taxed. That's a good check: the tax-free part can never be more than his basis. [sml] AAA is tax free, too, but [ti3] only up to his basis. Say that his basis were just $50,000. [j1] The [j1b] $60,000 still comes out of AAA, [j2] but only [j2b] $50,000 of it is tax free, [j3] and [j3b] $10,000 is a capital gain. [gon] One more thing about the $120,000. [k1] It used up [k1b] all $25,000 of [ti5] the old earnings. [k2] The S years [k2b] don't add any new ones. [k3] So the next time, it's the easy case again, and [k3b] only his basis counts.

## A year with a loss (lossy)

```screen
# What if 2026 is __@ti1=yellow a bad year__?
[left 38]
image broken-drill 1:1 w=500
[right]
table Bear Co.'s 2026 |
- @q1 AAA on January 1 | ((@q1b $60,000))
- @q2 Cash that Wade takes out | ((@q2b=black 50,000))
- @q3 The year's loss | ((@q3b=black 70,000))
text @q4 __@q4b Which one__ goes first?
--- @brg
# A loss can take AAA __@ti2* below zero__
bridge h=430 $ min=-60000
- @r1 (start) Jan 1 | ((@r1b=black 60000))
- @r2 Cash | ((@r2b -50000))
- @r3 Loss | ((@r3b=black -70000))
- @r4 (total) Dec 31 | ((@r4b=black -60000))
text @r5 A distribution __@r5b=yellow* cannot do that__
--- @bas
# Wade's basis __@ti3 stops at zero__
table Wade's basis in 2026 |
- @u1 Before the cash | $85,000
- @u2 The cash | ((@u2b=black (50,000)))
- (total) @u3 Room for the $70,000 loss | ((@u3b $35,000))
text @u4 The other __@u4b=yellow* $35,000 of the loss__ waits
--- @dif
# AAA and basis are __@ti5=yellow not the same__
table | AAA | Wade's stock basis
- @z1 Whose is it? | The company's | __@z1b Wade's__
- @z2 Tax-exempt income | __@z2b=yellow* Left out__ | __@z2c* Goes in__
- @z3 A loss | __@z3b=yellow* Can go below zero__ | __@z3c* Stops at zero__
--- @nxt
# In 2027, nothing can come __@ti4=yellow out of AAA__
[left 38]
image well-pump 1:1 w=490
[right]
list plain
- @v1 Bear Co. earns __@v1b $40,000__
- @v2 AAA is still __@v2b=yellow -$20,000__
- @v3 Wade takes out $10,000
- @v4 It comes from the old earnings: // __@v4b=yellow* a dividend__
```

Last, what about [ti1] a year with a loss? Say that 2026 goes badly, and the big drill breaks. [q1] AAA starts at [q1b] $60,000. [q2] Wade takes out [q2b] $50,000, [q3] and the year ends with a loss of [q3b] $70,000. [q4] So [q4b] which one goes first? [brg] The cash does. [r1] AAA starts at [r1b] $60,000. [r2] All [r2b] $50,000 of the cash comes out of it, tax free. [r3] Then comes the loss, [r3b] $70,000, and it takes AAA [ti2] below zero, [r4] to minus [r4b] $60,000. [r5] A loss can do that, but a distribution [r5b] can't. [bas] Wade's basis is different. It [ti3] stops at zero. [u1] From $85,000, [u2] the cash takes [u2b] $50,000, [u3] and that leaves room for [u3b] $35,000 of the loss. [u4] Wade never lent the company money, so he has no debt basis, and the other [u4b] $35,000 has to wait. [dif] So keep the two apart, because they're [ti5] not the same. [z1] AAA is the company's, and basis is [z1b] Wade's. [z2] Tax-exempt income is [z2b] left out of AAA, and it [z2c] goes into basis. [z3] And a loss can take AAA [z3b] below zero, but basis [z3c] stops there. [nxt] And the next year shows why that matters. [v1] In 2027, Bear Co. earns [v1b] $40,000, [v2] but AAA is still at [v2b] minus $20,000, [ti4] so nothing can come out of it. [v3] If Wade takes out $10,000, [v4] it comes from the old earnings, and it's [v4b] a dividend.

## The whole thing on one screen (recap)

```screen
# The layers, from the top
recap
- @y1 :check: Never a C corporation | Only __@y1b* stock basis__ counts
- @y2 :layers: First, AAA | __@y2b* Tax free__, up to stock basis
- @y3 :archive: Next, old C corporation earnings | __@y3b=yellow* A dividend__
- @y4 :wallet: Then the rest of the stock basis | __@y4b* Tax free__
- @y5 :trending-up: Last, anything past that | __@y5b=yellow* A capital gain__
- @y6 :trending-down: A year with a loss | __@y6b* The cash__ goes first
```

Here it is on one screen. [y1] If it was never a C corporation, only [y1b] stock basis counts. [y2] If it was, the cash comes from AAA first, [y2b] tax free, up to stock basis. [y3] Then from the old C corporation earnings, and that's [y3b] a dividend. [y4] Then from the rest of the stock basis, [y4b] tax free again. [y5] And anything past that is [y5b] a capital gain. [y6] In a year with a loss, [y6b] the cash goes first.

## Where to go next (outro)

So when a question mentions an S corporation, look for its past first. If it says accumulated earnings and profits, start counting layers. [links] The full chapter is free on cpabear.com, along with practice questions and a simulation. [next] In the next video, an owner works for the S corporation, and would like to skip the salary and take only distributions. We'll see why that doesn't work. [date] See you there.
