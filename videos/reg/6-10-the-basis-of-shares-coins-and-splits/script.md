---
number: 6.10
title: The basis of shares, // coins, and splits
subtitle: Lots, reinvested dividends, splits, and holding periods
bear: chart
voice: Boyd
spoken: shine
links: Determination of Basis: the chapter, practice questions, and a simulation
---

## Two shares, two bases (hook)

```screen
# Two shares of one stock __@ti1 look the same__
[left 38]
image shares 1:1 w=480
[right]
big @h0 Your __@h0b* basis__ is what you paid
list plain
- @h1 You bought one for __@h1b $40__
- @h2 And one, a year later, for __@h2b $70__
--- @sell
# You sell one of them for __@ti2 $80__
table Which one was it? | Basis | Your gain
- @s1 The first | ((@s1b=black $40)) | ((@s1c $40))
- @s2 The second | ((@s2b=black $70)) | ((@s2c $10))
text @s3 So it matters __@s3b* which one you sold__
```

Two shares of the same stock [ti1] look exactly the same. But for tax, each one has a basis of its own. [h0] Your basis is [h0b] what you paid for something, and it decides how big your gain is. [h1] Say that you bought one share for [h1b] $40, [h2] and another one, a year later, for [h2b] $70. [sell] Now you sell one of them for [ti2] $80. What's your gain? [s1] If it was the first share, your basis is [s1b] $40, and your gain is [s1c] $40, too. [s2] If it was the second, your basis is [s2b] $70, and your gain is only [s2c] $10. [s3] So it really matters [s3b] which one you sold. [title] In this video, we'll follow one investor, Nora. She'll [lots] buy the same stock twice, [reinvest] use a dividend to buy more, [splits] and see her shares split. Then [pick] she'll sell some of them, and say which. After that, we'll look at [classes] shares of another kind, [wallets] digital coins, [earned] coins that she didn't buy, and [clock] how long she's held each one.

## Every purchase is a lot (lots)

```screen
# Nora buys Grizzly Inc. stock __@ti1 twice__
[left 40]
image stock-lots-drawer 1:1 w=500
[right]
table What she buys | Basis
- @l1 February 2024: __@l1a 100 shares at $40__ | ((@l1b=black $4,000))
- @l2 August 2025: __@l2a 100 shares at $70__ | ((@l2b=black $7,000))
text @l3 Each purchase is __@l3b* a lot__
--- @two
# Each lot keeps __@ti2 two facts__
buckets h=220
- @a1 ![receipts] What it cost
  - @a2 Decides __@a2b how big the gain is__
- @b1 ![calendar] When she bought it
  - @b2 More than a year: __@b2b* long-term__
  - @b3 A year or less: __@b3b=yellow* short-term__
```

Nora buys stock in Grizzly Inc. [ti1] twice. [l1] In February 2024, she buys [l1a] 100 shares at $40. That's [l1b] $4,000. [l2] In August 2025, she buys [l2a] 100 more, at $70, for [l2b] $7,000. [l3] Each purchase is called [l3b] a lot. [two] And each lot keeps [ti2] two facts of its own. [a1] The first is what it cost. [a2] That decides [a2b] how big her gain is when she sells. [b1] The second is when she bought it. [b2] If she's held it for more than a year, her gain is [b2b] long-term, and it gets lower tax rates. [b3] If it's a year or less, it's [b3b] short-term, and it's taxed like her pay.

## A dividend that buys more shares (reinvest)

```screen
# Grizzly Inc. pays Nora __@ti1 a dividend__
[left 38]
image cash 1:1 w=480
[right]
big @d1 December 2025: __@d1b $1,200__
list plain
- @d2 She never sees __@d2b the cash__
- @d3 It buys her __@d3b 20 more shares at $60__
- @d4 This is __@d4b* a reinvested dividend__
--- @as
# It is as if she did __@ti2 two things__
buckets h=220
- @e1 ![cash] She got $1,200
  - @e1a She is __@e1b taxed on it__, in 2025
- @e2 ![shares] She bought shares
  - @e2a So she has __@e2b a third lot__
  - @e2c Its basis is __@e2d* $1,200__
--- @fo
# What if she __@ti3=yellow forgets that basis__?
table She sells the 20 shares | Right | Wrong
- @f1 What she gets | $1,500 | $1,500
- @f2 Basis | ((@f2b=black (1,200))) | @f3 ((@f3b=black 0))
- (total) @f4 Gain | ((@f4b $300)) | @f5 __@f5b=yellow $1,500__
text @f6 She would pay tax on the same $1,200 __@f6b=yellow* twice__
```

In December 2025, Grizzly Inc. pays Nora [ti1] a dividend. [d1] It's [d1b] $1,200. [d2] But she never sees [d2b] the cash. [d3] Her account uses it to buy [d3b] 20 more shares, at $60 each. [d4] That's called [d4b] a reinvested dividend. [as] For tax, it's as if she did [ti2] two things. [e1] First, she got $1,200 in cash, [e1a] so she's [e1b] taxed on it, in 2025. [e2] Then she spent that money on shares. [e2a] So she has [e2b] a third lot, [e2c] and its basis is [e2d] $1,200. [fo] People often [ti3] forget that basis. [f1] Say that she sells those 20 shares later, for $1,500. [f2] Her basis is [f2b] $1,200, [f4] so her gain is only [f4b] $300. [f3] If she forgets, and uses a basis of [f3b] zero, [f5] she reports a gain of [f5b] $1,500. [f6] Then she's paid tax on the same $1,200 [f6b] twice.

## Two shares for every one (splits)

```screen
# In March 2026, the stock __@ti1 splits 2 for 1__
[left 38]
image split-share 1:1 w=480
[right]
list plain
- @s1 Every share becomes __@s1b two__
- @s2 Each one is worth __@s2b half as much__
- @s3 So Nora has __@s3b no income__
- @s4 And her basis __@s4b* stays the same__
--- @on
# The basis is __@ti2 spread over more shares__
stack @on max=4000 First lot, before: 100 shares
- @b1 gray 4000 __@b1b $4,000__ ;; $40 a share
stack @b2 max=4000 First lot, after: 200 shares
- @b2 gray 2000 $2,000 ;; The old 100, at __@b2b $20 a share__
- @b3 green 2000 $2,000 ;; The new 100, at __@b3b* $20 a share__
--- @ta
# Do that for __@ti3* each lot on its own__
table Lot | Shares now | Basis | A share | Bought in
- @m1 First | 200 | $4,000 | ((@m1b=black $20)) | February 2024
- @m2 Second | 200 | 7,000 | ((@m2b=black $35)) | August 2025
- @m3 Third | 40 | 1,200 | ((@m3b=black $30)) | December 2025
- (total) @m4 All | 440 | ((@m4b $12,200)) | | @m5 __@m5b* The dates stay__
```

In March 2026, Grizzly Inc. [ti1] splits its stock, 2 for 1. [s1] Every share becomes [s1b] two. [s2] But the company is the same, so each new share is worth [s2b] half as much. [s3] Nora hasn't gained anything, so she has [s3b] no income. [s4] And she hasn't paid anything, so her basis [s4b] stays the same. [on] It's just [ti2] spread over more shares. [b1] Her first lot was 100 shares, with a basis of [b1b] $4,000. [b2] Now it's 200 shares. The old ones have a basis of [b2b] $20 each, [b3] and so do [b3b] the new ones. [ta] She does that for [ti3] each lot on its own. [m1] In the first lot, it's [m1b] $20 a share now. [m2] In the second, it's [m2b] $35, [m3] and in the third, [m3b] $30. [m4] She has 440 shares, and in all, her basis is still [m4b] $12,200. [m5] [m5b] The dates stay, too. A new share counts as held for as long as the old one that it came from.

## Which shares did she sell? (pick)

```screen
# In June 2026, she sells __@ti1 200 shares__
[left 38]
image share-price 1:1 w=480
[right]
big @q1 She gets $40 a share: __@q1b $8,000__
list plain
- @q2 She owns __@q2b 440 shares__, in three lots
- @q3 So __@q3b* which 200__ did she sell?
--- @fi
# If she says nothing, __@ti2 the oldest go first__
blocks 11 ;; February 2024 | December 2025
- @o1 green 5
- @o2 gray 6
text @o3 This is __@o3b* first in, first out (FIFO)__
small Each block is 40 shares
--- @sp
# Or she can __@ti3 pick the second lot__
table She gets $8,000 | The first lot | The second lot
- @c1 Basis | ((@c1b=black $4,000)) | @c3 ((@c3b=black $7,000))
- @c2 Gain | ((@c2b $4,000)) | @c4 ((@c4b $1,000))
- @c5 Kind of gain | __@c5b Long-term__ | @c6 __@c6b=yellow* Short-term__
text @c7 Picking a lot is __@c7b* specific identification__
--- @wh
# She has to pick __@ti4 when she sells__
[left 38]
image smartphone 1:1 w=460
[right]
list plain
- @w1 She tells her broker __@w1b which lot__
- @w2 The broker __@w2b confirms it__, in writing
- @w3 At tax time, it is __@w3b=yellow* too late__
--- @av
# Do not use __@ti6=yellow an average__
eq @v1 $12,200 ÷ 440 shares | @v2 = ((@v2+0.3=black $27.73))
list plain
- @v3 She __@v3b=yellow* cannot use it__ for these shares
- @v4 An average is for __@v4b mutual funds__
- @v5 And for some plans that __@v5b reinvest dividends__
```

In June 2026, Nora sells [ti1] 200 of her shares. [q1] She gets $40 for each one, [q1b] $8,000 in all. [q2] She owns [q2b] 440 shares, in three lots. [q3] So [q3b] which 200 did she sell? [fi] If she says nothing, the law says that [ti2] the oldest ones go first. [o1] These are her 200 oldest shares, the first lot, [o2] and she keeps the rest. [o3] It's called [o3b] first in, first out, or FIFO. [sp] Or she can [ti3] pick another lot. Let's compare them. [c1] The first lot has a basis of [c1b] $4,000, [c2] so her gain is [c2b] $4,000. [c3] The second lot has a basis of [c3b] $7,000, [c4] so her gain is only [c4b] $1,000. [c5] But look at the kind of gain. She's had the first lot for over two years, so that's [c5b] long-term. [c6] She's had the second for ten months, so that's [c6b] short-term. [c7] Picking a lot like this is called [c7b] specific identification. [wh] There's one condition. She has to pick [ti4] when she sells. [w1] She tells her broker [w1b] which lot it is, [w2] and the broker [w2b] confirms it in writing. [w3] If she waits until she does her taxes, it's [w3b] too late, and the oldest shares went first. [av] One thing that she can't do is use [ti6] an average. [v1] Her basis, divided by 440 shares, [v2] is $27.73. [v3] She [v3b] can't use that for shares that she bought herself. [v4] An average is for [v4b] mutual funds, [v5] and for some plans that [v5b] reinvest dividends.

## Shares of another kind (classes)

```screen
# Polar Inc. gives her __@ti1 preferred shares__
[left 38]
image unequal-shares 1:1 w=480
[right]
list plain
- @p1 Nora has __@p1b 200 common shares__
- @p2 Bought in 2023, for __@p2b $30,000__
- @p3 In 2026, she gets __@p3b 100 preferred shares__
- @p4 She could not __@p4b* choose cash__, so it is not taxed
--- @va
# They are not alike, so split __@ti2* by value__
stack @va max=50000 What they are worth that day: $50,000
- @v1 gray 40000 $40,000 ;; Common: __@v1b 80%__
- @v2 green 10000 $10,000 ;; Preferred: __@v2b 20%__
stack @u0 max=30000 Her basis: $30,000
- @u1 gray 24000 __@u1b $24,000__ ;; Common
- @u2 green 6000 __@u2b* $6,000__ ;; Preferred
--- @sa
# Then she sells __@ti3 the common shares__
table Two months later |
- @k1 What she gets | ((@k1b=black $41,000))
- @k2 Basis, and no longer $30,000 | ((@k2b=black (24,000)))
- (total) @k3 Gain | ((@k3b $17,000))
text @k4 For both kinds, the time goes back to __@k4b* 2023__
--- @ca
# What if she __@ti4=yellow could choose cash__?
[left 38]
image cash 1:1 w=460
[right]
big @r1 She can take $600, or __@r1b 10 shares worth $600__
list plain
- @r2 She takes the shares, and __@r2b=yellow is taxed on $600__
- @r3 So their basis is __@r3b* $600__
- @r4 It is __@r4b a new lot__, from that day
```

Sometimes a company gives its owners [ti1] shares of another kind. [p1] Nora also has [p1b] 200 common shares of Polar Inc. [p2] She bought them in 2023, for [p2b] $30,000. [p3] In 2026, Polar gives her [p3b] 100 preferred shares. Preferred shares get their dividends before common shares do. [p4] She couldn't [p4b] choose cash instead, so this isn't taxed. [va] Her $30,000 has to cover both kinds now. But they aren't alike, so you can't just count them. You split it [ti2] by value. [v1] On that day, the common shares are worth $40,000. That's [v1b] 80% of the total. [v2] The preferred shares are worth $10,000, [v2b] 20%. [u0] So split her basis the same way. [u1] The common shares keep [u1b] $24,000, [u2] and the preferred shares get [u2b] $6,000. [sa] Two months later, she sells [ti3] the common shares. [k1] She gets [k1b] $41,000. [k2] Their basis isn't $30,000 anymore. It's [k2b] $24,000, [k3] so her gain is [k3b] $17,000. [k4] It's long-term, because she's had them since 2023. And the preferred shares count [k4b] from 2023, too. [ca] But what if the company lets her [ti4] choose cash? [r1] She can take $600, or [r1b] 10 shares that are worth $600. [r2] She takes the shares. She could have had the money, so she's [r2b] taxed on $600, as income. [r3] That makes their basis [r3b] $600. [r4] And they're [r4b] a new lot, with a clock that starts that day.

## Coins in two places (wallets)

```screen
# For tax, a digital coin is __@ti1 property__
[left 38]
image digital-coin 1:1 w=460
[right]
big @a1 It works __@a1b* like a share of stock__
list plain
- @a2 Each purchase is __@a2b a lot__
- @a3 Basis is the price, __@a3b plus any fee__
- @a4 A sale makes __@a4b a gain or a loss__
--- @pl
# Nora keeps hers __@ti2 in two places__
[left 34]
image two-wallets 1:1 w=430
[right]
table One coin each | Basis
- @b1 Her own wallet, 2023 | ((@b1b=black $9,000))
- @b2 An exchange, January 2026: // __@b2a $21,800 + $200 fee__ | ((@b2b=black $22,000))
- @b3 The exchange, May 2026 | ((@b3b=black $17,000))
--- @se
# She sells one from the exchange, for __@ti3 $25,000__
columns h=400 $
- @c1 green January coin | ((@c1b 3000))
- @c2 May coin | ((@c2b=black 8000))
- @c3 Her wallet's coin | ((@c3b=black 16000))
text @c4 Since 2025, each wallet or account __@c4b* stands on its own__
--- @fo
# The exchange sends her __@ti4 Form 1099-DA__
table She sells in | What she got | Her basis
- @f1 2025 | @f1 Shown | @f2 __@f2b=yellow Not shown__
- @f3 2026 or later | @f3 Shown | @f4 __@f4b Only for some coins__
text @f5 Those are coins bought __@f5b* in that account, in 2026 or later__
--- @ev
# She reports __@ti5 every sale__ herself
[left 34]
image tax-return 1:1 w=430
[right]
list numbers
- @g1 Form 8949 ;; @g1a Lists __@g1b each sale__
- @g2 Schedule D ;; @g2a __@g2b Adds them up__
text @g3 Even if __@g3b* no form comes__
```

Now, coins. Bitcoin and the like are called digital assets, and for tax, they're [ti1] property. [a1] So a coin works [a1b] like a share of stock. [a2] Each purchase is [a2b] a lot. [a3] The basis is the price, [a3b] plus any fee that she paid. [a4] And when she sells, she has [a4b] a gain or a loss. [pl] Nora has three coins of the same kind, [ti2] in two places. [b1] One is in her own wallet. She bought it in 2023, for [b1b] $9,000. [b2] Two are on an exchange. One is from January 2026. It cost [b2a] $21,800, and a $200 fee, so its basis is [b2b] $22,000. [b3] The other is from May, after the price had dropped, and it cost [b3b] $17,000. [se] In October, she sells one coin from the exchange, for [ti3] $25,000. Which one was it? [c1] If she doesn't say, it's the oldest one there, from January. Her gain is [c1b] $3,000. [c2] If she picks the May coin, before she sells, it's [c2b] $8,000. So this time, she's better off saying nothing. [c3] The oldest of all is in her own wallet, with a gain of [c3b] $16,000. But it can't be that one. [c4] Since 2025, each wallet or account [c4b] stands on its own. [fo] After the year ends, the exchange sends her [ti4] {Form 1099-DA|Form ten ninety-nine D A}. [f1] For a sale in 2025, it shows what she got, [f2] but [f2b] not her basis. [f3] From 2026 on, [f4] it shows the basis, too, but [f4b] only for some coins. [f5] She has to have bought the coin [f5b] in that account, in 2026 or later. [ev] So she keeps her own records, and reports [ti5] every sale herself. [g1] Form 8949 [g1a] lists [g1b] each one, [g2] and Schedule D [g2a] [g2b] adds them up. [g3] She does that [g3b] even if no form comes.

## Coins that she didn't buy (earned)

```screen
# Nora earns a coin as __@ti1 a reward__
[left 38]
image coin-sprout 1:1 w=480
[right]
big @a1 This is called __@a1b* staking__
list plain
- @a2 She gets a new coin, __@a2b worth $500__
- @a3 When she can sell it, __@a3b she has $500 of income__
- @a4 So its basis is __@a4b* $500__
--- @lt
# Later, only __@ti2 the growth__ is a gain
stack @lt max=620 She sells it, six months later, for $620
- @b1 gray 500 __@b1b $500__ ;; Taxed already, as income
- @b2 green 120 __@b2b* $120__ ;; A short-term gain
text @b3 Pay in coins, mining, and some airdrops __@b3b work the same way__
--- @us
# __@ti3=yellow Using a coin__ is a sale, too
[left 38]
image coin-swap 1:1 w=480
[right]
list plain
- @c1 She buys a $2,000 laptop __@c1b with coins__
- @c2 They had cost her __@c2b $1,400__
- @c3 So she has __@c3b* a gain of $600__
- @c4 Trading one coin for another // __@c4b=yellow* is taxed, too__
```

You can also get coins without buying them. [ti1] Say that Nora lets a network use her coins, and it pays her a reward in new ones. [a1] That's called [a1b] staking. [a2] She gets a new coin that's [a2b] worth $500. [a3] As soon as it's hers to sell, [a3b] she has $500 of income, like pay. [a4] And because she's been taxed on it, her basis is [a4b] $500. [lt] So later, only [ti2] the growth is a gain. Six months on, she sells it for $620. [b1] The first [b1b] $500 was taxed already. [b2] Her gain is [b2b] $120, and it's short-term. [b3] Coins that you get as pay, from mining, or in an airdrop after a network splits all [b3b] work the same way. [us] And here's one that surprises people. [ti3] Using a coin is a sale, too. [c1] Say that she buys a $2,000 laptop [c1b] with coins. [c2] They had cost her [c2b] $1,400. [c3] She's just sold them for a laptop, so she has [c3b] a gain of $600. [c4] And if she trades one kind of coin for another, [c4b] that's taxed, too.

## How long has she held it? (clock)

```screen
# The clock starts __@ti1* the day after__ you buy
timeline 0..24 pad=20
- @y1 year gray 0..12 2025
- @y2 year gray 12..24 2026
- @d1 2.3 March 10 ;; She buys
- @d2 14.3 March 10 ;; Exactly a year
- @e1 span gray 2.3..14.3 __@e1b=yellow Short-term__
- @e2 span green 14.3..24 __@e2b* Long-term__
text @e3 One more day, __@e3b* March 11__, and it is long-term
--- @al
# Every way to get one, __@ti2 in one table__
table How she got it | Her basis | Her clock
- @k1 Bought it | @k1b Price, plus fees | @k1c __@k1d The day after__
- @k2 Was taxed on it | @k2b What she was taxed on | @k2c __@k2d The day after__
- @k3 In a split | @k3b Part of the old basis | @k3c __@k3d The old shares' date__
- @k4 As a gift | @k4b Usually the giver's | @k4c __@k4d Usually the giver's date__
- @k5 Inherited it | @k5b Value at death | @k5c __@k5d* Always long-term__
```

One last thing, the clock. You start counting [ti1] the day after you buy. [y1] Say that Nora buys a share [d1] on March 10, 2025. [y2] [d2] On March 10, 2026, she's held it for exactly a year. [e1] That isn't more than a year, so it's still [e1b] short-term. [e3] If she waits one more day, [e3b] until March 11, [e2] it's [e2b] long-term. [al] And here's every way to get a share or a coin, [ti2] in one table. [k1] If she buys it, [k1b] her basis is the price, plus fees, [k1c] and the clock starts [k1d] the day after. [k2] If she was taxed when she got it, [k2b] that amount is her basis, [k2c] and the clock starts [k2d] the day after, too. [k3] Shares from a split [k3b] take part of the old basis, [k3c] and [k3d] the old shares' date. [k4] With a gift, [k4b] it's usually the giver's basis, [k4c] and [k4d] the giver's date. It's different if the value had dropped. [k5] And if she inherits it, [k5b] her basis is its value at death, [k5c] and it's [k5d] always long-term.

## Shares and coins on one screen (recap)

```screen
# What is the basis, and since when?
recap
- @r1 :layers: Every purchase | A lot, with __@r1b* its own cost and date__
- @r2 :repeat: Reinvested dividend | Taxed now, so __@r2b* it is a new lot__
- @r3 :split: A split | __@r3b* The same basis__, on more shares
- @r4 :list-ordered: A sale | __@r4b* The oldest go first__, unless you pick in time
- @r5 :chart-pie: Another kind of share | Split the basis __@r5b* by value__
- @r6 :wallet: Coins | The same rules, __@r6b* one wallet at a time__
```

Here's the whole thing. [r1] Every purchase is a lot, with [r1b] its own cost and its own date. [r2] A reinvested dividend is taxed now, so [r2b] it's a new lot. [r3] A split puts [r3b] the same basis on more shares. [r4] When you sell, [r4b] the oldest go first, unless you pick a lot in time. [r5] For shares of another kind, you split the basis [r5b] by value. [r6] And coins follow the same rules, [r6b] one wallet at a time.

## Where to go next (outro)

[links] So whenever you see a sale of shares or coins, first ask which ones were sold. Then ask what they cost, and when they were bought. [next] In the next video, a husband and wife own some land together, and one of them dies. We'll see how much of the basis changes. [date] Keep those old receipts.
