---
number: 1.3
title: AMT: what is added back, // and the credit that comes back
subtitle: A second tax on shares she hasn't sold
bear: scale
voice: Gillian
spoken: shine
---

## A line on Dana's return (hook)

```screen
# AMT: the __@ti1* alternative minimum tax__
[left 38]
image rita 1:1 w=430
[right]
table __@is1 Her ISO shares__ in Kodiak Corp. | 2026
- @b She buys | __@b1 1,000__
- @pa She pays, for each one | __@pa1 $10__
- @wo One is worth | __@wo1 $50__
- @s She sells | __@s1 None__
- @c Money that she makes | __@c1=yellow $0__
--- @do
# She owes AMT on shares that she __@ti2=yellow hasn't sold__
doc Dana's tax for 2026 ;; Draft
- @reg Regular tax, with nothing for the ISO | $24,800
- (hl@amt2) @amt Alternative minimum tax | 1,200
- @tot Total | $26,000
--- @where
# Does she ever __@wh2 get it back__?
[left 40]
image two-scales-higher-wins 1:1 w=450
[right]
big @wh Where does the __@wh1 $1,200__ come from?
text @wh2 And is it __@wh3 gone for good__?
```

The alternative minimum tax, or [ti1] AMT, can make you pay tax on money that you haven't made yet. Here's Dana again, in 2026. She used her {ISOs|I S O's}, [is1] her incentive stock options, to buy [b] [b1] 1,000 shares of Kodiak. [pa] She paid [pa1] $10 a share, [wo] and they were worth [wo1] $50. [s] She hasn't sold [s1] any of them, [c] so she hasn't made [c1] any money yet. [do] [reg] And there's no regular tax on it. That's the good thing about an {ISO|I S O}. [amt] But then there's this line. It says that she owes [amt2] another $1,200, for the AMT, on shares that she [ti2] hasn't sold. [tot] So she pays $26,000 in all. [where] [wh] Where did that [wh1] $1,200 come from? [wh2] And does she ever get it back, or is it [wh3] gone for good? [title] In this video, we'll see [two] how the second tax works, and [build] build Dana's from the top. We'll find out [free] how many shares she could have bought with no AMT at all, and [big] what happens when the numbers get big. Then we'll see [kinds measure] which part comes back, [sale] the year that she sells, and [credit] how she gets her money.

## A second tax (two)

```screen
# AMT: figure the tax __@ti1* twice__
table | Regular tax | Minimum tax
- @r1 Deductions | @a1 __@a1b The usual ones__ | @b1 __@b1b* Some are added back__
- @r2 Exemption | @a2 None | @b2 __@b2b* A large one__
- @r3 Rates | @a3 __@a3b 10% to 37%__ | @b3 __@b3b* 26% and 28%__
- @r4 Long-term gains | @a4 0%, 15%, or 20% | @b4 __@b4b The same__
--- @ten
# The AMT is __@df* only the difference__
[left 38]
image two-scales-higher-wins 1:1 w=440
[right]
big @ten1 What the second way gives you
text @ten2 It is called __@ten3 the tentative minimum tax__
text @df1 If it is higher, you pay __@df2 the extra__, too
```

Let's start from the beginning. The AMT comes from a second way to figure the same person's tax. So you do it [ti1] twice: once the regular way, and then once more, with other rules. [r1] The regular tax lets you take [a1] [a1b] the usual deductions. [b1] The second way [b1b] adds some of those back. [r2] [a2] [b2] Then it takes off one [b2b] large exemption. [r3] [a3] And in place of all those [a3b] brackets, [b3] it has just two rates, [b3b] 26% and 28%. [r4] [a4] Long-term gains keep their low rates [b4] [b4b] either way. [ten] [ten1] What you get from the second way has a name. [ten2] It's called [ten3] the tentative minimum tax. [df1] If it's higher than your regular tax, you pay [df2] the extra, too. And the AMT is [df] only that difference.

## Dana's second tax (build)

```screen
# The AMT counts the __@ti0* $40,000__ that she was ahead
[left 36]
image rita 1:1 w=430
[right]
stack max=50 One share, on the day she buys: $50
- @n10 gray 10 __@n10b $10__ ;; Paid
- @n40 green 40 __@n40b $40__ ;; Ahead
list
- (v@y1) @y1 It counts __@y1b in the year that she buys__
- (v@y2) @y2 She still has the shares __@y2b on December 31__
--- @br
# __@ti1 Add things back__, then __@ti2 take off the exemption__
bridge h=560 $
- @ti (start) Taxable income | ((@tib 134,000))
- @sd gray Standard // deduction | ((@sdb +16,100))
- @iso green Her ISO | ((@isob +40,000))
- @amti (total) AMTI | ((@amtib 190,100))
- @ex Exemption | ((@exb=black -90,100))
- @base (total) AMT base | ((@baseb 100,000))
--- @calc
# So Dana owes __@ti3* $1,200__ of AMT
[left 36]
image old-folder 1:1 w=430
[right]
table Dana in 2026 | Tax
- @t1 Minimum tax: $100,000 × 26% | __@t1b $26,000__
- @t2 Regular tax | __@t2b (24,800)__
- (total) @t3 AMT | ((@t3b $1,200))
text @wo Without the shares, she would owe __@wo1 no AMT__
```

So let's build Dana's, and start with the shares. [n10] When she bought, she paid [n10b] $10 for something worth $50. [n40] So she was [n40b] $40 a share ahead, and on all of them, that's [ti0] $40,000. The regular tax leaves it out. [y1] The AMT counts it, [y1b] in the year that she buys, [y2] as long as she still has the shares [y2b] on December 31. [br] Now build the whole thing. She's single. [ti] Start with her regular taxable income, [tib] $134,000. [ti1] Then add things back. [sd] The AMT doesn't allow the standard deduction. For 2026, that's [sdb] $16,100, so it goes back in. [iso] And then there's [isob] the $40,000. [amti] Now we're at [amtib] $190,100. That's called alternative minimum taxable income, or {AMTI|A M T I}. [ex] Then [ti2] take off the exemption. For a single person in 2026, it's [exb] $90,100. [base] And that leaves an even [baseb] $100,000. [calc] [t1] At 26%, her minimum tax is [t1b] $26,000. [t2] Her regular tax, rounded to the nearest hundred, is [t2b] $24,800. [t3] So she owes [ti3] [t3b] $1,200 more. [wo] And without those shares, she'd owe [wo1] no AMT at all.

## How many were free? (free)

```screen
# How many shares could she buy __@q0* with no AMT__?
stack max=24800 Regular tax: __@reg $24,800__
- gray 24800 $24,800
stack max=24800 Minimum tax, without the shares
- @m1 green 15600 __@m1b $15,600__ ;; $60,000 × 26%
- @m2 (hatch) 9200 __@m2b $9,200__ ;; Room
--- @sh
# So __@ti2* 884 shares__ fit in the room
table Her room is $9,200 |
- @s1 Tax on each extra dollar | __@s1b 26 cents__
- @s2 $9,200 / 26% | __@s2b $35,385__
- @s3 Divided by $40 a share | __@s3b 884 shares__
--- @pl
# The rest __@pl0 can wait until January__
[left 38]
image wait-for-next-year 1:1 w=440
[right]
table Her 1,000 shares | AMT
- @pd December: __@pd1 884 shares__ | __@pd2 $0__
- @pj January: __@pj1* the other 116__ | __@pj2 Next year's room__
```

That gives us a question that a good adviser asks before December. How many shares could she have bought [q0] with no AMT? Well, take the shares out. Her [reg] regular tax is still $24,800. [m1] And her minimum tax, on a base of $60,000, is only [m1b] $15,600. [m2] So there's room for [m2b] $9,200 more. [sh] [s1] Every dollar that she's ahead on the shares adds [s1b] 26 cents. [s2] So divide $9,200 by 26%, and you get [s2b] $35,385. [s3] At $40 a share, that's [s3b] [ti2] 884 shares. [pl] So with a little planning, she splits it. [pd] In December, she buys [pd1] 884 shares, [pd2] with no AMT. [pj] And [pl0] in January, she buys [pj1] the other 116, [pj2] and uses the next year's room.

## When the numbers get big (big)

```screen
# What if she had bought __@ti1 10,000 shares__?
[left 32]
image shares 1:1 w=400
[right]
table Ten times the stock |
- @x1 Income and standard deduction | __@x1b $150,100__
- @x2 Her ISO: $40 a share | __@x2b 400,000__
- (total) @x3 AMTI | ((@x3b $550,100))
--- @sk
# Over $500,000, the exemption __@ti2=yellow* shrinks__
stack max=90100 The exemption: $90,100
- @k2 green 65050 __@k2b $65,050__ ;; What is left
- @k1 (hatch) 25050 __@k1b=yellow $25,050__ ;; Half of the $50,100 over
text @k3 She loses __@k3b* 50 cents__ for each dollar over the line
text @k4 On a joint return, the line is __@k4b $1,000,000__
--- @rt
# Then the higher rate starts, at __@ti3 28%__
table AMT base: $550,100 - $65,050 = $485,050 | | Tax
- @v1 The first $244,500 | __@v1b 26%__ | __@v1c $63,570__
- @v2 The other $240,550 | __@v2b 28%__ | __@v2c 67,354__
- (total) @v3 Minimum tax | | ((@v3b=black $130,924))
- (total) @v4 AMT, over the $24,800 | | ((@v4b $106,124))
```

But what if Dana had bought ten times as much, [ti1] 10,000 shares? [x1] Her taxable income and the standard deduction still add up to [x1b] $150,100. [x2] Now the shares add [x2b] $400,000. [x3] So her {AMTI|A M T I} is [x3b] $550,100. [sk] And here, two more rules wake up. The first is about the exemption. Over $500,000, [ti2] it starts to shrink. [k3] She loses [k3b] 50 cents of it for every dollar over the line. [k1] She's over by $50,100, so she loses half of that, [k1b] $25,050. [k2] And she only has [k2b] $65,050 left. [k4] For a couple, the line is [k4b] $1,000,000. [rt] The second rule is [ti3] the higher rate. [v1] The first $244,500 of her base is taxed at [v1b] 26%. [v1c] [v2] The rest is at [v2b] 28%. [v2c] [v3] That's [v3b] about $131,000 of minimum tax. [v4] So her AMT is more than [v4b] $106,000, and she still hasn't sold a share.

## Which part comes back (kinds)

```screen
# Is Dana's $1,200 __@ki=yellow gone__?
[left 38]
image unusual-return-drawer 1:1 w=440
[right]
big @ki1 It depends on __@ki2 what caused it__
--- @dfr
# __@ti1* Deferral items__ only change the year
cards h=270
- @d1 ![rita] Her ISO stock ;; __@d1b Added now__, and off when she sells
- @d2 ![factory-machine] Depreciation ;; __@d2b Added early__, and off later
text @d3 AMT from these __@d3b* comes back as a credit__
--- @exc
# __@ti2=yellow* Exclusion items__ never turn around
[left 36]
image bond 1:1 w=430
[right]
list
- @e1 The __@e1b standard deduction__
- @e2 The deduction for __@e2b state and local taxes__
- @e3 Interest on __@e3b private activity bonds__
text @e4 AMT from these is __@e4b=yellow* gone for good__
```

Back to her 1,000 shares, and to that $1,200. Is it [ki] gone? [ki1] It depends on [ki2] what caused it. [dfr] Some items only change when the income is taxed. They're called [ti1] deferral items. [d1] Dana's stock is one. The AMT counts that $40,000 [d1b] now, so it won't count it again when she sells. [d2] Depreciation is another. On some property, it's slower for the AMT, so you [d2b] add the difference in the early years, and it comes off in the later ones. [d3] When items like these cause the AMT, [d3b] it comes back as a credit. [exc] But others never turn around. They're called [ti2] exclusion items. [e1] The AMT never allows [e1b] the standard deduction. [e2] And if you itemize, it adds back [e2b] state and local taxes. [e3] It also counts the interest on [e3b] private activity bonds. Those are bonds that a city sells to help a private business, and the regular tax leaves their interest out. [e4] If those cause the AMT, [e4b] it's gone for good.

## How much comes back (measure)

```screen
# Work it again, with __@ti1* only the exclusion items__
table Dana, with | Her ISO | Only the exclusion items
- @m1 AMT base | __@m1b $100,000__ | @m2 __@m2b $60,000__
- @m3 Minimum tax | $26,000 | __@m3b 15,600__
- @m4 Regular tax | 24,800 | 24,800
- (total) @m5 AMT | @m5 $1,200 | __@m5b* $0__
text @m6 So __@m6b* all $1,200__ becomes a credit
--- @chg
# The same $40,000 can come from __@ti2 two places__
stack max=11600 With $40,000 of bond interest: __@b1b $1,200 of AMT__
- @b1 gray 1200 __@b2b=yellow $1,200__ ;; Gone
stack max=11600 With the bonds and her ISO: __@c1b $11,600 of AMT__
- @c2 gray 1200 __@c2b=yellow $1,200__ ;; Gone
- @c3 green 10400 __@c3b* $10,400__ ;; The credit
```

So how much of her AMT comes back? Work it one more time, [ti1] with only the exclusion items. For Dana, that's just the standard deduction. [m1] Leave the stock out, and her base drops from [m1b] $100,000 [m2] to [m2b] $60,000. [m3] The minimum tax on that is [m3b] $15,600, [m4] and that's well below her regular tax. [m5] So there'd be [m5b] no AMT. The stock caused all of it, [m6] and [m6b] all $1,200 becomes a credit. [chg] Now change the facts. She has no stock, but she has $40,000 of interest on private activity bonds. [b1] It's [ti2] the same $40,000, so it's the same [b1b] $1,200. But this one's an exclusion item, so [b2b] all of it is gone, and there's no credit. What if she has both, the bonds and the stock? Then the AMT is [c1b] $11,600. [c2] The bonds and the standard deduction cause [c2b] $1,200 of that by themselves. [c3] So the credit is the other [c3b] $10,400.

## The year she sells (sale)

```screen
# The same shares have __@ti1* two bases__
[left 30]
image quick-sale 1:1 w=390
[right]
table Dana sells in 2027 | Regular tax | Minimum tax
- @sp Price of a share | __@sp1 $80__ | $80
- @bas Basis of a share | __@ba (10)__ | __@bb=yellow* (50)__
- (total) @g Gain on a share | $70 | $30
- @g2 On 1,000 shares | __@ga $70,000__ | __@gb $30,000__
text @tu $40,000 was __@tu1 added in 2026__, and now it __@tu2* comes off__
--- @tx
# In 2027, there is __@ti2* no AMT__
table Dana in 2027 | Regular tax | Minimum tax
- @t Tax on the gain, at 15% | __@ta $10,500__ | __@tb $4,500__
- @o Tax on her other income | __@oa 25,100__ | __@ob 15,600__
- (total) @tot Total | ((@tta $35,600)) | ((@ttb=black $20,100))
```

Back to Dana, and just the stock. On December 1, 2027, she sells all 1,000 shares [sp] at [sp1] $80. [bas] For regular tax, her basis is [ba] the $10 that she paid. For the AMT, it's [bb] $50, because the AMT already counted the other $40. So she has [ti1] two bases, and that's the step that people forget. [g] So her regular gain is $70 a share, and her AMT gain is only $30. [g2] On all of them, that's [ga] $70,000 and [gb] $30,000. And there's the turnaround. [tu] We [tu1] added $40,000 in 2026, and we [tu2] take $40,000 off in 2027. [tx] [t] Both gains are taxed at 15%. That's [ta] $10,500 for the regular tax, and [tb] $4,500 for the minimum tax. [o] Then say that her other income adds [oa] $25,100 of regular tax, and [ob] $15,600 of minimum tax. [tot] That's [tta] $35,600, against [ttb] $20,100. The regular tax is higher, so there's [ti2] no AMT this time. But look at how far apart they are. That gap is where the credit goes.

## The credit (credit)

```screen
# The $1,200 __@ti1 goes across__, and __@ti2* comes off__
svg h=606
<path d="M0 502H500" stroke="var(--text)" stroke-width="3" /><path d="M960 502H1460" stroke="var(--text)" stroke-width="3" />
<g data-at="y1"><text x="0" y="40" font-weight="500">2026</text></g>
<g data-at="y2"><text x="960" y="40" font-weight="500">2027</text></g>
<column x="0" y="221.4" width="200" height="278.6" class="gray" data-at="y1" />
<column x="300" y="221.4" width="200" height="278.6" class="gray" data-at="y1" />
<rect x="300" y="204.9" width="200" height="13.5" fill="var(--green)" data-at="amt" data-fx="fade" data-hide="1" />
<g data-at="y1"><text x="100" y="552" text-anchor="middle" font-weight="500">$24,800</text><text class="ax" x="100" y="598" text-anchor="middle">Regular tax</text></g>
<g data-at="y1"><text x="400" y="552" text-anchor="middle" font-weight="500">$26,000</text><text class="ax" x="400" y="598" text-anchor="middle">Minimum tax</text></g>
<g data-at="amt+0.3"><text x="400" y="180" text-anchor="middle" font-weight="500" hl="amt2">$1,200 of AMT</text></g>
<arrow x="560" y="300" width="340" class="green" data-at="car" text="$1,200 credit" />
<column x="960" y="113.5" width="200" height="386.5" class="gray" data-at="y2" />
<bar x="960" y="97" width="200" height="13.5" class="hatch" data-at="off" />
<column x="1260" y="274.1" width="200" height="225.9" class="gray" data-at="y2" />
<g data-at="off+0.3"><text x="1190" y="116" font-weight="500" hl="off2">$1,200 comes off</text></g>
<g data-at="pay!"><text x="1190" y="180" hl="pay1">She pays $34,400</text></g>
<g data-at="floor"><path d="M960 274.1H1500" stroke="var(--text)" stroke-width="3" stroke-dasharray="12 9" /><text x="1275" y="250" hl="floor2">No lower</text></g>
<g data-at="y2"><text x="1060" y="552" text-anchor="middle" font-weight="500" hl="y2b">$35,600</text><text class="ax" x="1060" y="598" text-anchor="middle">Regular tax</text></g>
<g data-at="y2"><text x="1360" y="552" text-anchor="middle" font-weight="500">$20,100</text><text class="ax" x="1360" y="598" text-anchor="middle">Minimum tax</text></g>
--- @room
# The credit can only use __@ti3* the room there is__
table Dana's 2027 | As it was | With less regular tax
- @rm0 Regular tax | $35,600 | @less __@less1 $20,600__
- @rm1 Minimum tax | (20,100) | @less (20,100)
- (total) @rm Room | __@rmb $15,500__ | @rm2 __@rm2b $500__
- @u Credit used | __@ub $1,200__ | @u2 __@u2b $500__
- @cf0 Carried to 2028 | __@cf0b 0__ | @cf __@cfb* $700__
--- @fwd
# It never expires, and it __@ti4=yellow* never goes back__
[left 40]
image credit-thaws-later 1:1 w=460
[right]
list plain
- @f1 She can use it in __@f1b any later year__ with room
- @f2 She __@f2b doesn't have to sell__ the shares
text @f3 So she did not pay $1,200 more: // she paid it __@f3b* a year sooner__
```

Here are both years. [y1] In 2026, the minimum tax was higher, [amt] and [amt2] the extra $1,200 was her AMT. [car] It became a credit, and it [ti1] moved to the next year. [y2] In 2027, [y2b] the regular tax is far above the minimum tax, so there's room. [off] [off2] All $1,200 [ti2] comes off, [pay] and she pays [pay1] $34,400. [floor] There's one limit. The credit can bring her down to that year's minimum tax, [floor2] and not a dollar lower. [room] So [ti3] the room matters. [rm0] [rm1] [rm] Dana had [rmb] $15,500 of it. [u] She used [ub] the whole credit, [cf0] with [cf0b] nothing left over. [less] But say that her regular tax had been only [less1] $20,600. [rm2] That's just [rm2b] $500 of room, [u2] so she'd use [u2b] $500, [cf] and the other [cfb] $700 would keep waiting. [fwd] It never expires, but it only goes forward. It [ti4] never goes back to an earlier year. [f1] She can use it in [f1b] any later year that has room, [f2] and she [f2b] doesn't even have to sell the shares. [f3] So look at both years together. She didn't pay $1,200 more. She paid it [f3b] a year sooner.

## The whole thing (recap)

```screen
# When you see an ISO, work the AMT __@ti1* twice__
recap
- @r1 AMTI | @r1b Taxable income, __@r1c* plus the add-backs__
- @r2 Minimum tax | @r2b 26% or 28%, __@r2c* after the exemption__
- @r3 AMT | @r3b Only the part __@r3c* above the regular tax__
- @r4 The credit | @r4b AMT, less __@r4c* the exclusion items' share__
- @r5 Using the credit | @r5b Down to __@r5c* that year's minimum tax__
```

So when a problem brings up the AMT, go in this order. [r1] [r1b] Start with taxable income, and [r1c] add things back. [r2] [r2b] [r2c] Take off the exemption, and use the AMT's own rates. [r3] [r3b] Compare that with the regular tax, and the AMT is [r3c] only the difference. [r4] [r4b] Take out [r4c] whatever the exclusion items cause by themselves, and the rest is a credit. [r5] [r5b] And use it in any later year, [r5c] down to the minimum tax. When you see an {ISO|I S O}, do that [ti1] twice. Once for the year she buys, and once for the year she sells.

## Where to go next (outro)

[links] So Dana's $1,200 wasn't lost. It was only early. [next] In the next video, a mother gives her bonds to her son, so that his low rate applies to the interest. We'll see how much of that really works. [date] Thanks for your time.
