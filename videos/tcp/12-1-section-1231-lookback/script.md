---
number: 12.1
title: Section 1231 and // the five-year lookback
subtitle: How an old loss changes the tax on a new gain
bear: watering-can
voice: Brendon
spoken: shine
links: Gains and Losses on Asset Disposition: the chapter, its practice questions, and a simulation
---

## A gain with a past (hook)

```screen
# __@ti1* Section 1231__: the things that a business uses
cards h=250
- @p1 ![empty-lot] Its land
- @p2 ![truck-sale] Its trucks
- @p3 ![skid-steer-loader] Its equipment
text @p4 Sell one of them, and __@p4b the gain or loss has its own rule__
--- @ir
# Iris sells __@ti2 the lot where she parked her trucks__
[left 36]
image land-deal 1:1 w=450
[right]
table 2027 | Her gain
- @l Long-term capital gain | ((@l1=black $30,000))
- @o Ordinary income | ((@o1* 20,000))
- (total) @t Total gain | ((@t1=black $50,000))
small @y0 She owned the lot for __@y1 12 years__
--- @why
# Why isn't __@ti3 all of it__ long-term?
timeline 2022..2027 pad=80
- @e1 2022.5 2022 ;; __@e1b An old loss__, // and she forgot about it
- @e2 2026.5 2027 ;; The gain on the lot
```

[ti1] Section 1231 is a tax rule about the things that a business uses: [p1] its land, [p2] its trucks, [p3] its equipment. [p4] When the business sells one of them, [p4b] the gain or the loss follows a rule of its own. [ir] Take Iris, who runs a landscaping business. In 2027, she sells [ti2] the lot where she used to park her trucks. [y0] She's had it for [y1] 12 years, [t] and her gain is [t1] $50,000. That sounds like a long-term gain, [l] and [l1] most of it is. [o] But [o1] $20,000 of it is ordinary income, so she pays her regular rate on that part. [why] Why isn't [ti3] all of it long-term? [e2] It has nothing to do with the lot. [e1] It starts back in 2022, [e1b] with an old loss that she's forgotten all about. [title] In this video, we'll see [kinds] what counts as Section 1231 property, [both] why it's good to have, and [net] how a whole year comes down to one number. Then we'll look at [trick] the trick that the law wanted to stop, [six] six years of Iris's sales, [wait] what happens if she waits until January, and [whose] whose old losses count.

## Three kinds of property (kinds)

```screen
# Ask: __@ti1 what does she use it for__?
buckets h=190
- @cap ![shares] __@cap1* Capital__ ;; __@cap2 An investment__, or for herself
  - @c1 Her shares of stock
  - @c2 Her own car
- @ord ![mowers] __@ord1* Ordinary__ ;; For sale, or __@ord2 too new__
  - @o1 Plants for sale
  - @o2 A mower that she used // for 8 months
- @biz ![empty-lot] __@biz1* Section 1231__ ;; __@biz2 Used in the business__
  - @b1 The storage lot
  - @b2 A truck, used for 3 years
--- @day
# Held for __@ti2 more than one year__
[left 34]
image calendar 1:1 w=400
[right]
text @d0 She bought a mower on __@d0b April 10, 2026__
table Sold on | Time held | Kind
- @d1 April 10, 2027 | @d1b Exactly 1 year | @d1c __@d1d=yellow* Ordinary__
- @d2 April 11, 2027 | @d2b 1 year and a day | @d2c __@d2d* Section 1231__
--- @city
# It counts even if __@ti3 she didn't choose to sell__
[left 38]
image highway-through-the-lot 1:1 w=480
[right]
big @r1 The city takes her land for a road
list plain
- @r2 Land that the business uses: __@r2b yes__
- @r3 Land that is only an investment: __@r3b yes, too__
- @r4 Both, if held for __@r4b more than a year__
--- @ani
# Farm animals have __@ti4 longer clocks__
[left 38]
image horses 1:1 w=460
[right]
table Held for the farm's work | Time needed
- @a1 Cattle and horses | @a1b __@a1c 24 months__
- @a2 Other animals, such as pigs | @a2b __@a2c 12 months__
- @a3 Chickens and other poultry | @a3b __@a3c=yellow They never count__
```

Everything that Iris sells is one of three kinds, so start by asking [ti1] what she uses it for. [cap] The first kind is [cap1] capital property. That's what she holds as [cap2] an investment, [c1] like shares of stock, or what she owns just for herself, [c2] like her own car. [ord] The second kind is [ord1] ordinary property. [o1] That's her inventory, the plants that she sells. It's also anything that the business [ord2] hasn't owned for long, [o2] like a mower that she used for only 8 months. [biz] And the third kind is the one we're here for, [biz1] Section 1231 property. It's the land that [biz2] a business uses, and the things that it depreciates, held for more than one year. [b1] So the storage lot is on the list, [b2] and so is a truck that she used for 3 years. [day] Be careful with [ti2] more than one year. [d0] Say that she bought a mower on [d0b] April 10, 2026. [d1] If she sells it on April 10 of the next year, [d1b] that's exactly one year, [d1c] and [d1d] it's ordinary. [d2] She has to wait [d2b] one more day [d2c] for it to be [d2d] Section 1231 property. [city] It also counts when [ti3] she didn't choose to sell. [r1] Say that the city takes some of her land for a new road, and pays her for it. [r2] If the business used that land, [r2b] that counts like a sale. [r3] And it counts even if the land was [r3b] only an investment, [r4] as long as she held it for [r4b] more than a year. [ani] One more group: farm animals have [ti4] longer clocks. [a1] Cattle and horses [a1b] need at least [a1c] 24 months. [a2] Other animals [a2b] need at least [a2c] 12. [a3] And chickens [a3b] [a3c] never count.

## The better of both (both)

```screen
# 2022: she sells two old trucks __@ti1 at a loss__
[left 42]
image truck-sale 1:1 w=520
[right]
table The two trucks | Amount
- @s1 The price | ((@s1b=black $16,000))
- @s2 Her tax basis ;; The cost, less the depreciation | ((@s2b=black (40,000)))
- (total) @s3 Her loss | ((@s3b* ($24,000)))
--- @st
# On these trucks, the loss __@ti2 all counts now__
stack max=24 A $24,000 loss on stock, with no gains to use it on
- @k1 gray 3 __@k1b=yellow $3,000__ ;; This year
- @k2 (hatch) 21 $21,000 ;; Has to wait
stack @tk max=24 A $24,000 loss on her trucks
- @t1 green 24 __@t1b $24,000__ ;; An ordinary loss, all of it this year
--- @bo
# Section 1231 gives you __@ti3 the better of both__
[left 34]
image best-of-both-coat 1:1 w=420
[right]
table For the whole year | It counts as
- @g1 A net loss | @g1b __@g1c* An ordinary loss__ ;; No $3,000 limit
- @g2 A net gain | @g2b __@g2c* A long-term capital gain__ ;; The lower rates
```

So why does this kind get a rule of its own? Go back to 2022, when Iris sold two old trucks [ti1] at a loss. [s1] She got [s1b] $16,000 for them. [s2] Her tax basis was [s2b] $40,000. That's what was left of the cost after depreciation. [s3] So she lost [s3b] $24,000. [st] You may remember what a loss like that is worth on stock. [k1] If she has no gains to use it on, she deducts [k1b] $3,000 a year, [k2] and the rest has to wait. [tk] But these were trucks, and the business used them. [t1] So it was an ordinary loss, and [ti2] she deducted [t1b] all $24,000 right away. [bo] That's why people say that Section 1231 gives you [ti3] the better of both. [g1] A net loss [g1b] is [g1c] an ordinary loss, with no $3,000 limit. [g2] And a net gain [g2b] usually counts as [g2c] a long-term capital gain, with the lower rates.

## One number for the year (net)

```screen
# You don't look at __@ti1 one sale at a time__
table Iris's Section 1231 sales in 2026 | Gain or loss
- @a A corner of her land | ((@a1=black $9,000))
- @b An old loader | ((@b1=black (15,000)))
- (total) @n Net Section 1231 loss | ((@n1* ($6,000)))
text @n2 It's a loss, so __@n2b all $6,000 is ordinary__
--- @rec
# First, take out __@ti2 recapture__
[left 38]
image depreciation-comes-back 1:1 w=460
[right]
big @rc1 The gain that comes from depreciation
list plain
- @rc2 It is ordinary income, __@rc2b whatever happens next__
- @rc3 It never gets into __@rc3b the net__
--- @cas
# Fire, storm, and theft __@ti3 get a net of their own__
cards h=230
- @f1 ![burned-truck] A truck burns ;; A __@f1b $7,000__ loss
- @f2 ![house-storm] A storm hits her little office ;; A __@f2b $3,000__ gain, after insurance
text @f3 Together: __@f3b* a $4,000 loss__
--- @cs2
# What happens to __@ti4 that $4,000__?
table Net result of fire, storm, and theft | Where it goes
- @h1 A net loss | @h1b __@h1c* Ordinary__, and out of Section 1231 ;; @h1d Her long-term gains stay whole
- @h2 A net gain | @h2b __@h2c* Into Section 1231__, with the other sales
```

But you don't look at [ti1] one sale at a time. You add up the whole year, and that gives you one number. In 2026, Iris had two sales. [a] She made [a1] $9,000 on a corner of her land, [b] and she lost [b1] $15,000 on an old loader. [n] So 2026 is [n1] a net loss of $6,000, [n2] and because it's a loss, [n2b] all of it is ordinary. Two things come out before you do that. [rec] The first is [ti2] recapture. [rc1] When you sell equipment at a gain, part of the gain is there only because of the depreciation that you took. [rc2] That part is ordinary income, [rc2b] no matter what, [rc3] so it never gets into [rc3b] the net. Nothing that Iris sells in this video has any. [cas] The second is [ti3] fire, storm, and theft. They get a small net of their own. [f1] Say that one of her trucks burns, and she loses [f1b] $7,000. [f2] Then a storm wrecks her little office, and the insurance pays [f2b] $3,000 more than her basis. [f3] Together, that's [f3b] a $4,000 loss. [cs2] So what happens to [ti4] that $4,000? [h1] When it's a loss, [h1b] it's [h1c] ordinary, and it stays out of Section 1231. [h1d] That's good news, because it doesn't use up any of her long-term gains. [h2] If it had been a gain, [h2b] it would've gone [h2c] into Section 1231, with everything else.

## The trick it stops (trick)

```screen
# A deal this good __@ti1=yellow invites a trick__
cards h=250
- @w1 ![truck-sale] A truck that lost value ;; A __@w1b $20,000__ loss
- @w2 ![empty-lot] Land that gained value ;; A __@w2b $20,000__ gain
text @w3 Her rates: __@w3b 24%__ on ordinary income, __@w3c 15%__ on long-term gains
--- @both2
# What if she sells them __@ti2 a year apart__?
table | Same year | A year apart
- @v1 Tax saved by the loss, at 24% | @v1a $0 | @v1b ((@v1c=black $4,800))
- @v2 Tax on the gain, at 15% | @v2a 0 | @v2b ((@v2c=black (3,000)))
- (total) @v3 She comes out ahead by | @v3a ((@v3b=black $0)) | @v3c ((@v3d* $1,800))
text @ev Sell __@ev1 the losers__ one year, and __@ev2 the winners__ the next
--- @law
# So the law __@ti3 looks back five years__
[left 34]
image old-years-come-along 1:1 w=440
[right]
list numbers
- @u1 You have __@u1b a net gain__ this year
- @u2 Look at __@u2b the five years before it__
- @u3 Did you deduct __@u3b net losses__ in those years?
- @u4 This gain __@u4b* pays them back first__, // as ordinary income
```

A deal this good [ti1] invites a trick. Say that Iris has [w1] a truck that would sell at [w1b] a $20,000 loss, [w2] and some land that would sell at [w2b] a $20,000 gain. [w3] She pays [w3b] 24% on ordinary income, and [w3c] 15% on long-term gains. [both2] If she sells them both in the same year, they cancel out. [v1] [v1a] The loss saves her nothing, [v2] [v2a] the gain costs her nothing, [v3] [v3a] and she ends up [v3b] right where she started. So what if she sells them [ti2] a year apart? [v1b] The loss saves her [v1c] $4,800. [v2b] The next year, the gain costs her only [v2c] $3,000. [v3c] She hasn't made a cent, and she's [v3d] $1,800 ahead. [ev] Everybody would do it. They'd sell [ev1] the losers one year, and [ev2] the winners the next. [law] So the law [ti3] looks back five years. It works like this. [u1] When you have [u1b] a net gain, [u2] look at [u2b] the five years before it. [u3] Did you deduct [u3b] net losses in those years? [u4] Then this year's gain [u4b] pays them back first, and that part is ordinary income.

## Six years of sales (six)

```screen
# Each old loss __@ti1 goes on a tab__
svg h=590
<path d="M280 262H1462" stroke="var(--text)" stroke-width="3" />
<text data-at="up" class="sm ax" x="0" y="190" hl="up1">Net gain</text>
<text data-at="dn" class="sm ax" x="0" y="350" hl="dn1">Net loss</text>
<g data-at="y22"><g transform="translate(0 640) scale(1 -1)"><column x="302" y="267" width="130" height="106" class="dark" /></g><text x="367" y="419" text-anchor="middle" ring="y22b">($24,000)</text></g>
<text class="ax" x="367" y="506" text-anchor="middle">2022</text>
<text data-at="o22!" x="367" y="576" text-anchor="middle" font-weight="500" ring="o22b">$24,000</text>
<g data-at="y23"><text class="ax" x="572" y="240" text-anchor="middle">$0</text></g>
<text class="ax" x="572" y="506" text-anchor="middle">2023</text>
<text data-at="o23!" x="572" y="576" text-anchor="middle" font-weight="500">24,000</text>
<g data-at="y24"><column x="712" y="214" width="130" height="44" class="gray" /><text x="777" y="192" text-anchor="middle" ring="y24b">$10,000</text></g>
<text class="ax" x="777" y="506" text-anchor="middle">2024</text>
<text data-at="o24!" x="777" y="576" text-anchor="middle" font-weight="500" ring="o24b">14,000</text>
<g data-at="y25"><text class="ax" x="982" y="240" text-anchor="middle">$0</text></g>
<text class="ax" x="982" y="506" text-anchor="middle">2025</text>
<text data-at="o25!" x="982" y="576" text-anchor="middle" font-weight="500">14,000</text>
<g data-at="y26"><g transform="translate(0 560) scale(1 -1)"><column x="1122" y="267" width="130" height="26" class="dark" /></g><text x="1187" y="339" text-anchor="middle" ring="y26b">($6,000)</text></g>
<text class="ax" x="1187" y="506" text-anchor="middle">2026</text>
<text data-at="o26!" x="1187" y="576" text-anchor="middle" font-weight="500" ring="o26b">20,000</text>
<text data-at="tab" x="0" y="576" font-weight="500" hl="tab1">The tab</text>
<path class="gr" d="M0 530H1262" />
--- @y27
# 2027: the gain __@ti2 pays off the tab first__
stack max=50000 The gain on the lot: __@g0 $50,000__
- @g1 dark 20000 __@g1b $20,000__ ;; Pays off the tab, // so it's ordinary
- @g2 green 30000 __@g2b $30,000__ ;; What's left is // long-term capital gain
text @g3 The tab is now __@g3b $0__
--- @bill
# What it does to __@ti3 her tax__
table | Gain | Rate | Tax
- @q1 Ordinary income | @q1 $20,000 | @q1b 24% | @q1c ((@q1d=black $4,800))
- @q2 Long-term capital gain | @q2 30,000 | @q2b 15% | @q2c ((@q2d=black 4,500))
- (total) @q3 Total | @q3 $50,000 | | @q3 ((@q3b* $9,300))
```

Here are five years of Iris's results, and she had no losses before them. [up] Up is [up1] a net gain. [dn] Down is [dn1] a net loss. [tab] And the row at the bottom is like [tab1] a tab at a store. It's what she still has to pay back. [y22] In 2022, she deducted [y22b] $24,000 as an ordinary loss, [o22] so [ti1] it goes [o22b] on the tab. [y23] In 2023, nothing happened, [o23] so the tab is the same. [y24] Then in 2024, she had a net gain of [y24b] $10,000. All of it was ordinary income that year, [o24] and it brought the tab down to [o24b] $14,000. People forget that step. [y25] [o25] In 2025, nothing. [y26] And then came the [y26b] $6,000 loss of 2026, [o26] so the tab goes up to [o26b] $20,000. [y27] Now it's 2027, and she's sold the lot for a gain of [g0] $50,000. [g1] The first [g1b] $20,000 [ti2] pays off the tab, so that part is ordinary. [g2] The other [g2b] $30,000 is a long-term capital gain. [g3] And the tab is [g3b] clear. [bill] What does that do to [ti3] her tax? [q1] The first part [q1b] is taxed at 24%, [q1c] and that's [q1d] $4,800. [q2] The rest [q2b] is taxed at 15%, [q2c] which is [q2d] $4,500. [q3] So she pays [q3b] $9,300.

## What if she waits? (wait)

```screen
# The buyer would be happy __@ti1 to close in January__
[left 42]
image weigh-dates 1:1 w=500
[right]
list plain
- @x0 Today: __@x0b December 2027__
- @x1 The gain: __@x1b still $50,000__
- @x2 Other sales: __@x2b none__
- @x3 The five years: __@x3b* not the same ones__
--- @done
# By January 2028, __@ti2 2022 is too old__
timeline 2022..2028 pad=80
- @w1 span row=2 gray 2022..2027 From 2027: 2022 to 2026
- @w2 span green 2023..2028 From 2028: 2023 to 2027
- @z1 2022.5 __@z1b=yellow $14,000__ ;; Left from 2022
- @z2 2026.5 __@z2b $6,000__ ;; Left from 2026
--- @cmp
# One month later, and __@ti3 $1,260 less tax__
table If she sells in | December 2027 | January 2028
- @m1 Ordinary income, at 24% | @m1a $20,000 | @m1b ((@m1c=black $6,000))
- @m2 Long-term gain, at 15% | @m2a 30,000 | @m2b ((@m2c=black 44,000))
- (total) @m3 Her tax | @m3a ((@m3b=black $9,300)) | @m3c ((@m3d* $8,040))
text @chk Before a client sells, check __@chk1 how old the losses are__
```

Now change one thing. [x0] It's [x0b] December of 2027, and she hasn't sold the lot yet. The buyer would be just as happy [ti1] to close in January. Should she wait? [x1] The gain is [x1b] still $50,000, [x2] and she has [x2b] no other sales. [x3] But the five years [x3b] aren't the same ones. [done] [w1] From 2027, you look back at 2022 to 2026. [w2] From 2028, you look back at 2023 to 2027. So by January, [ti2] 2022 is too old to count. [z1] The [z1b] $14,000 that was left from that year is gone for good. [z2] Only the [z2b] $6,000 from 2026 is still on the tab. [cmp] Compare the two. [m1] [m1a] In December, $20,000 of the gain would be ordinary. [m1b] In January, it's [m1c] $6,000, [m2] [m2a] [m2b] and the other [m2c] $44,000 is long-term. [m3] So her tax goes from [m3a] [m3b] $9,300 [m3c] to [m3d] $8,040. [ti3] That's $1,260 less, just for waiting a month. [chk] So before a client closes a sale, check [chk1] how old the losses are.

## Whose losses count? (whose)

```screen
# The gain comes from __@ti1 a partnership__
[left 42]
image partners 1:1 w=500
[right]
big @j1 The bakery sells its old parking lot
list plain
- @j2 Iris's share of the Section 1231 gain: __@j2b $50,000__
- @j3 The bakery __@j3b never had a loss__
--- @hers
# It's __@ti2 her history__ that counts
table 2027 | Iris's return
- @i1 Her share of the gain | ((@i1b=black $50,000))
- @i2 Her own loss this year, on a mower | ((@i2b=black (10,000)))
- (total) @i3 Net Section 1231 gain | ((@i3b $40,000))
- @i4 Pays off her own tab: __@i4b ordinary__ | ((@i4c* $20,000))
- @i5 The rest: __@i5b long-term__ | ((@i5c* 20,000))
--- @ent
# Who looks back at __@ti3 old losses__?
cards h=230
- @n1 ![partners] Partnership ;; __@n1b Each partner__
- @n2 ![small-shops-online-books] S corporation ;; __@n2b Each shareholder__
- @n3 ![office] C corporation ;; __@n3b The company__
```

One more change. Say that Iris never sold her lot. Instead, the gain comes from [ti1] a partnership. She owns part of a bakery with a friend, [j1] and the bakery sells its old parking lot. [j2] Her share of the Section 1231 gain is [j2b] $50,000, and it reaches her on a form called Schedule K-1. [j3] The bakery [j3b] has never had a loss. So is all of it long-term? No. [hers] It's [ti2] her own history that counts. [i1] She starts with [i1b] the $50,000. [i2] Then she nets it with her own sales. Say that she lost [i2b] $10,000 on a mower this year. [i3] That leaves [i3b] $40,000. [i4] And now she looks back at [i4b] her own tab, so the first [i4c] $20,000 is ordinary. [i5] Only [i5b] what's left, [i5c] the other $20,000, is long-term. [ent] So who looks back at [ti3] old losses? [n1] With a partnership, it's [n1b] each partner. [n2] With an S corporation, it's [n2b] each shareholder. [n3] But a C corporation [n3b] does all of this itself, on its own return, and its shareholders never see it.

## In order (recap)

```screen
# Five steps, __@ti1 always in this order__
recap
- @r1 :tractor: Is it Section 1231 property? | @r1b __@r1c* Used in a business, more than a year__
- @r2 :undo-2: Take out recapture | @r2b __@r2c* Ordinary income__
- @r3 :sigma: Net the whole year | @r3b __@r3c* A net loss is ordinary, so stop there__
- @r4 :history: Look back five years | @r4b __@r4c* Ordinary, up to the losses still on the tab__
- @r5 :trending-up: Whatever is left | @r5b __@r5c* Long-term capital gain__
```

So here are the steps, [ti1] always in this order. [r1] First, is it Section 1231 property? [r1b] That means [r1c] used in a business, and held for more than a year. [r2] Take out any recapture, [r2b] because that's [r2c] ordinary income no matter what. [r3] Then net the whole year. [r3b] If it's [r3c] a loss, it's ordinary, and you're done. [r4] If it's a gain, look back five years. [r4b] It's [r4c] ordinary, up to the losses that are still on the tab. [r5] And whatever's left [r5b] is [r5c] a long-term capital gain.

## Where to go next (outro)

[links] So before you call a gain long-term, look back five years. [next] In the next video, we'll go back to the step that comes first, and that's recapture. One oven has two possible prices, and the price decides what kind of gain it is. [date] Work the numbers along with us.
