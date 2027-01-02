---
number: 6.6
title: Netting capital // gains and losses
subtitle: Two groups, a set order, and what a loss is worth
bear: calculator
voice: Reece
spoken: shine
links: Gains and Losses: the chapter, practice questions, and a simulation
---

## Gains and losses cancel (hook)

```screen
# Gains and losses __@ti1 cancel each other__
buckets h=200
- @gn ![share-price] __@gn+0.3 A capital gain__
  - @gn You sell for more than you paid
- @ls ![share-drop] __@ls+0.3 A capital loss__
  - @ls You sell for less than you paid
text @net __@nt* Netting__: cancel them until only gains, // or only losses, are left
--- @old
# How much loss counts __@ti2 against your wages__?
columns h=360 $
- (legend) gray The most that you can deduct in a year
- @y76 1976 | ((@m76=black 1000))
- @y77 1977 | ((@m77=black 2000))
- @y78 green 1978 and after | ((@m78 3000))
small Tax Reform Act of 1976
--- @infl
# Prices went up, and __@ti3 the limit did not__
stack @infl max=15500 The limit, since 1978
- @infl green 3000 $3,000
stack @same max=15500 The same money, in 2026 prices
- @same (hatch) 15500 About __@b15 $15,500__
text @long A big loss can take __@lg* many years__ to use
small Our estimate, from the consumer price index, Bureau of Labor Statistics, November 2026
```

When you sell stock for more than you paid, you have [gn] a capital gain. When you sell it for less, you have [ls] a capital loss. In a year with both, [ti1] they cancel each other, [net] in a set order, until only gains or only losses are left. That's called [nt] netting. [old] If what's left is a loss, only a little of it counts [ti2] against your wages. [y76] In 1976, it was [m76] $1,000 a year. Congress raised it, [y77] first to [m77] $2,000, [y78] and then to [m78] $3,000 for 1978, and every year after that. [infl] And it's still $3,000 today. Prices went up a lot in all that time, and [ti3] the limit didn't. [same] The same money would be about [b15] $15,500 now. [long] So if you have a big loss, it can take you [lg] many years to use it up. [title] In this video, we'll sort the sales [hold] by time, [groups] net each group, and see [limit] how much of a loss counts, and [second] what happens a year later. Then we'll see [rates] which gain a loss cancels first, [nosale] two losses with no sale, and [small] a loss that isn't limited to $3,000.

## Short-term or long-term? (hold)

```screen
# Most things you own are __@ti1 capital assets__
buckets h=200
- @cap ![shares] __@cap+0.2 Capital assets__
  - @cs Stock, and bitcoin that you hold // __@cs2 as an investment__
  - @ch Your home, and __@ch2 your car__
- @non ![register] __@non+0.2=yellow Not capital assets__
  - @ns What a store __@ns2 sells__
  - @ne Equipment that __@ne2 a business uses__
  - @nb A book, for the person __@nb2 who wrote it__
--- @fin
# Finn sold __@ti2 four stocks__ in 2026
[left 40]
image finn-sorts 1:1 w=520 | @fn Finn
[right]
list plain
- @f1 Two at a gain, __@f1b and two at a loss__
- @f2 They are his investments, // so they are __@f2b all capital__
- @f3 Now sort them by __@f3b* how long he had them__
--- @buy
# Long-term means __@ti3* more than one year__
timeline 0..18 pad=0
- @buy 2.3 __@d1 March 10__ ;; He buys
- @one 14.3 __@d2 March 10__ ;; One year
- @st span gray 2.3..14.3 Sold by here: short-term
- @lt span green 14.5..18 Long-term
- @buy year gray 0..12 2025
- @one year gray 12..18 2026
text @day Start counting __@day2 the day after he buys__
--- @why
# The two groups are taxed at __@ti4 different rates__
[left 38]
image cash 1:1 w=440
[right]
table A gain that is | Is taxed
- @g1 Short-term | __@g1b=yellow The same as wages__
- @g2 Long-term | At __@g2b 0%, 15%, or 20%__
```

Most of the things you own are [ti1] capital assets. [cap] [cs] That's your stock, your bitcoin if [cs2] it's an investment, [ch] your home, and [ch2] your car. [non] A few things aren't. [ns] What a store [ns2] sells isn't, [ne] and neither is equipment that [ne2] a business uses. [nb] And a book isn't, for the person [nb2] who wrote it. [fin] [fn] This is Finn, and he sold [ti2] four stocks in 2026, [f1] two at a gain, [f1b] and two at a loss. [f2] They're investments, and not something that he sells in a store, so they're [f2b] all capital. [f3] The next question is [f3b] how long he had each one. [buy] Say that he buys a stock on [d1] March 10, 2025. [day] You start counting [day2] the next day. [one] So on [d2] March 10, 2026, he's had it for exactly one year. [st] If he sells it that day, it's still short-term. [lt] Long-term means [ti3] more than one year, so he needs one more day. [why] Why does it matter? Because of [ti4] the rates. [g1] A short-term gain is taxed at [g1b] the same rates as his wages. [g2] For most things, a long-term gain is taxed at [g2b] 0%, 15%, or 20%.

## Net each group first (groups)

```screen
# Put each sale __@ti1 in its group__
table tight Finn's 2026 | Held for | Short-term | Long-term
- @a Panda Industries | __@a2 5 months__ | $5,000 | 
- @b Kodiak Corp. | __@b2 8 months__ | (2,000) | 
- @c Polar Inc. | __@c2 3 years__ | | $4,000
- @d Grizzly Inc. | __@d2 2 years__ | | (15,000)
- (total) @t Net | | @t ((@t1 $3,000)) | @t ((@t2 ($11,000)))
--- @across
# Then one side __@ti2 cancels the other__
stack @s max=11000 Short-term: a gain of $3,000
- @x1 (hatch) 3000 __@x2 $3,000__ ;; Canceled
stack @l max=11000 Long-term: a loss of $11,000
- @x1 (hatch) 3000 $3,000 ;; Canceled
- @left dark 8000 __@l8 $8,000__ ;; __@lft* A long-term loss__
--- @add
# Why not __@ti3 just add all four__?
table | Add all four | Net each group
- @q1 How much is it? | ((@q1b=black ($8,000))) | ((@q1b+0.7=black ($8,000)))
- @q2 Which kind is it? | @q2 __@q2b=yellow It does not say__ | @q3 __@q3b* Long-term__
--- @cases
# When do the two sides __@ti4 cancel__?
buckets h=200
- @k1 ![scale] A gain, and a loss
  - @k1 __@k1+1.2 They cancel__
- @k2 ![share-price] Two gains
  - @k2 Each one is __@k2b taxed // at its own rates__
- @k3 ![share-drop] Two losses
  - @k3 __@k3b=yellow Both are left__
```

Now [ti1] put each sale in its group. [a] Finn had Panda for [a2] 5 months, [b] and Kodiak for [b2] 8 months. Those are short-term. [c] He had Polar for [c2] 3 years, [d] and Grizzly for [d2] 2 years, so those are long-term. [t] Then net each group by itself. The short-term side is up [t1] $3,000. The long-term side is down [t2] $11,000. [across] One side has [s] a gain, and the other has [l] a loss. So now they meet, and [ti2] one cancels the other. [x1] That uses up [x2] $3,000 on each side. [left] What's left is a loss of [l8] $8,000. It came from the long-term side, so it's [lft] a long-term loss. [add] Could you [ti3] just add all four? [q1] You'd get [q1b] the same $8,000. [q2] But you wouldn't know [q2b] which kind of loss it is, [q3] and next year, it matters that it's [q3b] long-term. [cases] So when do the two sides [ti4] cancel? [k1] Only when one is a gain and one is a loss. [k2] If they're both gains, each one is [k2b] taxed at its own rates. [k3] If they're both losses, [k3b] both are left, and we'll come to that one in a minute.

## Only $3,000 a year (limit)

```screen
# Finn's net loss is $8,000. What can he __@ti1 deduct__?
[left 40]
image worried 1:1 w=480
[right]
table Finn's 2026 |
- @w1 Net loss | ((@w1b=black ($8,000)))
- @w2 Deducted from his wages | ((@w2b 3,000))
- (total) @w3 Carried to 2027 | ((@w3b ($5,000)))
--- @sack
# He carries the rest __@ti2 until it is used up__
[left 40]
image finn-sack 1:1 w=520
[right]
list plain
- @e1 It __@e1b* never expires__
- @e2 It goes forward, and __@e2b=yellow* never back__
- @e3 It __@e3b* keeps its label__: still long-term
- @e4 With no other sales: // __@e4b $3,000__ in 2027, and __@e4c $2,000__ in 2028
--- @big
# What if 2027 brings __@ti3 a big gain__?
stack @big max=12000 A long-term gain of $12,000 in 2027
- @u1 (hatch) 5000 __@u1b $5,000__ ;; Canceled by the loss he carried in
- @u2 green 7000 __@u2b $7,000__ ;; Taxed
text @u3 The $3,000 limit is only for __@u3b* other income__, such as wages
--- @who
# The limit depends on __@ti4 who files__
[left 36]
image tax-return 1:1 w=440
[right]
table | In a year
- @h1 Single | ((@h1b $3,000))
- @h2 Married, on a joint return | ((@h2b=black $3,000))
- @h3 Married, on separate returns | @h3 __@h3b $1,500__ each
- @h4 A C corporation | __@h4b=yellow Nothing__
```

So Finn has [w1] a net loss of [w1b] $8,000. How much of it can he [ti1] deduct? [w2] This year, it's [w2b] $3,000, against his wages. [w3] The other [w3b] $5,000 is carried forward to 2027. [sack] He carries it [ti2] until it's used up. [e1] It [e1b] never expires. [e2] An individual can take it forward, but [e2b] never back to an earlier year. [e3] And it [e3b] keeps its label, so it's still a long-term loss. [e4] With no other sales, he'd deduct [e4b] $3,000 in 2027, and [e4c] $2,000 in 2028. [big] But what if 2027 brings [ti3] a big gain, $12,000, and it's long-term? [u1] Then he uses [u1b] all $5,000 at once, [u2] and he's taxed on [u2b] $7,000. [u3] The $3,000 limit is only for [u3b] other income. There's no limit on how much gain a loss can cancel. [who] The limit also depends on [ti4] who files. [h1] It's [h1b] $3,000 if you're single. [h2] On a joint return, it's [h2b] still $3,000, not twice that. [h3] If you're married and file separately, it's [h3b] $1,500. [h4] And a C corporation gets [h4b] nothing here. It can use a capital loss only against capital gains.

## The next year: two losses (second)

```screen
# In 2027, start with __@ti1 the loss he carried in__
table tight Finn's 2027 | Held for | Short-term | Long-term
- @a1 __@a1+0.7 Carried in from 2026__ | | | ((@a1b ($5,000)))
- @a2 Koala Inc. | 4 months | __@a2b ($2,000)__ | 
- @a3 Bear Co. | 3 years | | __@a3b 1,000__
- (total) @a4 Net | | @a4 ((@a4b ($2,000))) | @a4 ((@a4c ($4,000)))
--- @both
# Two losses, but only __@ti2 one $3,000 deduction__
stack @both max=4000 Short-term loss
- @b1 green 2000 __@b1b $2,000__ ;; Deducted first
stack @both max=4000 Long-term loss
- @b2 green 1000 __@b2b $1,000__ ;; Deducted
- @b3 (hatch) 3000 __@b3b $3,000__ ;; Carried to 2028, still long-term
text @b4 The short-term loss is __@b4b* used up first__
--- @more
# What if he loses __@ti3 $5,000__ on Koala Inc.?
table | Short-term | Long-term
- @d1 Net loss | ((@d1b=black ($5,000))) | ($4,000)
- @d2 Deducted | ((@d2b 3,000)) | 0
- (total) @d3 Carried to 2028 | @d3 ((@d3b ($2,000))) | @d3 ((@d3c ($4,000)))
```

Now let's say that 2027 had no big gain. [ti1] Start with [a1] the loss that he carried in, because it's easy to forget. Put [a1b] $5,000 in the long-term column. [a2] Then he loses [a2b] $2,000 on Koala, which he had for 4 months. [a3] And he makes [a3b] $1,000 on Bear Co., after 3 years. [a4] So the short-term side is down [a4b] $2,000, and the long-term side is down [a4c] $4,000. [both] They're both losses, so nothing cancels. And he gets [ti2] one deduction of $3,000, not one for each side. [b4] The short-term loss gets [b4b] used up first. [b1] So [b1b] all $2,000 of it goes. [b2] Then [b2b] $1,000 comes out of the long-term loss. [b3] And [b3b] $3,000 is carried to 2028, still long-term. [more] Change one number. Say that he loses [ti3] $5,000 on Koala. [d1] Now the short-term loss is [d1b] $5,000. [d2] It covers [d2b] the whole deduction by itself. [d3] So he carries two losses to 2028, [d3b] $2,000 short-term, and [d3c] $4,000 long-term.

## Which gain a loss cancels first (rates)

```screen
# Long-term gains are not __@ti1 all taxed the same__
buckets h=200
- @r1 ![coin-box] __@r1b Up to 28%__
  - @r1 __@r1+0.8* Collectibles__: // coins, art, and stamps
- @r2 ![apartments] __@r2b Up to 25%__
  - @r2 Depreciation on a building
  - @r2x __@r2y* Unrecaptured // Section 1250 gain__
- @r3 ![shares] __@r3b 0%, 15%, or 20%__
  - @r3 Stock, and most things
--- @say
# One loss, and __@ti5 three kinds of gain__
table tight One year | Rate | Amount
- @s0 Short-term loss | | ((@s20=black ($20,000)))
- @y1 Coins | Up to 28% | __@y1+0.8 $12,000__
- @y2 A building | Up to 25% | __@y2+0.7 5,000__
- @y3 Stock | 0%, 15%, or 20% | __@y3b 10,000__
- (total) @y4 Net gain | | ((@y4b $7,000))
--- @wh
# A loss cancels __@ti2* the highest rate__ first
stack @wh max=27000 Finn's long-term gains: $27,000
- @p1 (hatch) 12000 __@p1b $12,000__ ;; Coins, 28%
- @p2 (hatch) 5000 __@p2b $5,000__ ;; Building, 25%
- @p3 (hatch) 3000 __@p3b $3,000__ ;; Stock
- @p4 green 7000 __@p4b $7,000__ ;; Stock: taxed
text @wh His short-term loss: __@wh+0.9=yellow $20,000__
--- @which
# It depends on __@ti3 which loss__ it is
table The loss | First | Next | Last
- @v1 Short-term | __@v1+0.8 Coins__ | Building | Stock
- @v2 Long-term, carried in | __@v2b Coins__ | Building | Stock
- @v3 Long-term, on stock | __@v3b Other stock__ | @v4 __@v4b* Coins__ | @v4 Building
```

There's one more layer. Long-term gains aren't [ti1] all taxed the same. [r1] Collectibles, such as coins, art, and stamps, are taxed at [r1b] up to 28%. [r2] When you sell a building, the part of the gain that comes from depreciation is taxed at [r2b] up to 25%. [r2x] The exam calls that [r2y] unrecaptured Section 1250 gain. [r3] And stock, like most things, is taxed at [r3b] 0%, 15%, or 20%. [say] So say that one year, Finn has [s0] a short-term loss of [s20] $20,000, and [ti5] three long-term gains: [y1] $12,000 on coins, [y2] $5,000 on a building, [y3] and [y3b] $10,000 on stock. [y4] He's up [y4b] $7,000. [wh] But which gain does the loss cancel? The one with [ti2] the highest rate. [p1] First, it cancels [p1b] all $12,000 from his coins. [p2] Next, the [p2b] $5,000 from a building. [p3] Then the last [p3b] $3,000 goes to his stock. [p4] So all [p4b] $7,000 that's taxed is stock, at the lowest rates. [which] [v1] That was a short-term loss. What if [ti3] it's a long-term one? [v2] If he carried it in from last year, it goes [v2b] to the coins first, too. [v3] A long-term loss on stock that he sold this year starts in its own group, with [v3b] other stock. [v4] But if any loss is left after that, it goes [v4b] to the coins next.

## Two losses with no sale (nosale)

```screen
# There can be a loss __@ti1 without a sale__
buckets h=210
- @n1 ![friend-loan] A bad loan
  - @n1 Your friend __@n1b never pays you back__
- @n2 ![worthless] Worthless stock
  - @n2 The company __@n2b fails__
--- @lend
# A bad loan is __@ti2* always short-term__
[left 40]
image friend-loan 1:1 w=520
[right]
list plain
- @o1 In 2023, Finn lent __@o1b $6,000__
- @o2 In 2026, his friend is __@o2b bankrupt__
- @o3 It is called // a __@o3b* nonbusiness bad debt__
--- @real
# Is it __@ti3 a deductible loss__?
[left 36]
image contract 1:1 w=440
[right]
table What happened | A loss?
- @c1 A real loan, now worthless | __@c1b Yes__
- @c2 Worthless only in part | __@c2b=yellow Not yet__
- @c3 Nobody expected it back | __@c3b=yellow No, a gift__
- @c4 Pay that he never reported | __@c4b=yellow No__
--- @fail
# Worthless stock counts as sold __@ti4* on December 31__
timeline 0..20 pad=0
- @w1 3 __@w1b October 1__ ;; Finn buys
- @w2 11 __@w2b June__ ;; The company fails
- @w3 18 December 31 ;; Sold for $0
- @w8 span gray row=2 3..11 __@w8+0.7=yellow 8 months__
- @w4 span green 3..18 15 months: a long-term loss
- @w1 year gray 0..6 2025
- @w2 year gray 6..18 2026
- @w3 year gray 18..20 2027
text @w5 If the price has only dropped, there is __@w5b=yellow no loss until he sells__
```

Sometimes there's a loss [ti1] without a sale. [n1] You lend money to a friend, who [n1b] never pays you back. [n2] Or you own stock, and the company [n2b] fails. Which column do they go in? [lend] Take the loan. [o1] Say that in 2023, Finn lent a friend [o1b] $6,000, and the friend signed a note, with interest. [o2] In 2026, the friend is [o2b] bankrupt, and Finn won't get any of it back. [o3] He's not in the business of lending, so it's called [o3b] a nonbusiness bad debt. And it's [ti2] always a short-term loss, even after three years. [real] But first, [ti3] is it a loss at all? [c1] It has to be a real loan, and [c1b] completely worthless. [c2] If the friend can still pay part of it, there's [c2b] no deduction yet. [c3] If nobody expected the money back, it was [c3b] a gift. [c4] And pay that Finn never got, and never reported as income, [c4b] doesn't count, either. [fail] Now the stock. [w1] Finn buys some on [w1b] October 1, 2025, [w2] and in [w2b] June 2026, the company fails, and the stock is worth nothing. That's [w8] only 8 months. [w3] But the law acts as if he'd sold it for $0 on the last day of that year, [ti4] December 31. [w4] So he's had it for more than a year, and the loss is long-term. [w5] And if a stock has only dropped, there's [w5b] no loss until he sells it.

## A better loss on small companies (small)

```screen
# Finn buys __@ti1 new shares__ from a small company
[left 40]
image buys-direct 1:1 w=520
[right]
big @z0 Section 1244 stock
list plain
- @z1 He pays the company __@z1b $70,000__
- @z2 It fails, and the shares // are __@z2b worthless__
- @z3 He can have __@z3b* an ordinary loss__
--- @split
# How much is __@ti2 an ordinary loss__?
stack @split max=70000 Finn's loss: $70,000
- @s1 green 50000 __@s1b $50,000__ ;; An ordinary loss
- @s2 gray 20000 __@s2b $20,000__ ;; A capital loss
eq @s3 This year: $50,000 + $3,000 | @s4 = ((@s4b $53,000))
text @s5 The other __@s5b $17,000__ is carried forward
--- @tests
# __@ti3 Three things__ have to be true
cards h=220
- @i1 ![check] __@i1b* Bought from // the company__ ;; For money or property
- @i2 ![coins] __@i2b* Small__ ;; $1 million or less, // for all of its stock
- @i3 ![bakery] __@i3b* Active__ ;; Its income is not // mostly rent or interest
--- @chg
# Change __@ti4 one fact__
[left 36]
image handshake 3:2 w=520
[right]
table Bought | Ordinary, up to | Deducted
- @j1 From the company, single | $50,000 | $53,000
- @j2 From the company, __@j2b joint return__ | __@j2l $100,000__ | ((@j2c $70,000))
- @j3 From __@j3b=yellow another shareholder__ | $0 | ((@j3c=black $3,000))
```

For one kind of stock, a loss is worth much more. [z1] Say that Finn pays a small company [z1b] $70,000 for [ti1] new shares. [z2] Then it fails, and the shares are [z2b] worthless. That would be a capital loss, and it'd take him many years to use. [z0] But if this is Section 1244 stock, [z3] he can have [z3b] an ordinary loss. That comes straight off his wages, much faster. [split] [ti2] How much of it? [s1] On a single return, it's up to [s1b] $50,000 a year. [s2] The other [s2b] $20,000 is a capital loss. [s3] With no gains to cancel, he deducts $3,000 of that. [s4] So he deducts [s4b] $53,000 in all, [s5] and carries [s5b] $17,000 forward. [tests] [ti3] Three things have to be true. [i1] He bought the shares [i1b] from the company itself, for money or property. [i2] The company is [i2b] small. It got no more than $1 million for all of its stock. [i3] And it's [i3b] active. Most of its income isn't rent, interest, or other investment income. [chg] [j1] Now change [ti4] one fact. [j2] On [j2b] a joint return, the limit is [j2l] $100,000, so [j2c] all $70,000 is ordinary. [j3] But if he'd bought the shares from [j3b] another shareholder, or on a stock exchange, he'd be back to [j3c] $3,000.

## All of it on one screen (recap)

```screen
# Work it __@ti1 in this order__
recap
- @r1 :calendar-days: Sort by time | __@r1b* More than one year__ is long-term
- @r2 :columns-2: Net each group | Then __@r2b* one against the other__
- @r3 :wallet: One loss is left | __@r3b* $3,000 a year__, and carry the rest
- @r4 :layers: Two losses are left | Use __@r4b* the short-term one__ first
- @r5 :percent: Gains at several rates | Cancel __@r5b* the highest rate__ first
- @r6 :store: Section 1244 stock | Up to __@r6b* $50,000__ is ordinary
```

So work it [ti1] in this order. [r1] Sort the sales by time. [r1b] More than one year is long-term. A bad loan never is. [r2] Net each group, with anything carried in, and then [r2b] one against the other. [r3] If a loss is left, deduct up to [r3b] $3,000, and carry the rest. [r4] If two losses are left, use [r4b] the short-term one first. [r5] A loss that's left over cancels the gain with [r5b] the highest rate first. [r6] And with Section 1244 stock, up to [r6b] $50,000 can be an ordinary loss.

## Where to go next (outro)

[links] So never add up a year of sales in one long line. Make two columns first, and keep them apart until the end. [next] In the next video, we'll follow one person's losses for three years, with bad stock, a bad loan, and what's left over at the end of each year. [date] That one's next.
