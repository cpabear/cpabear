---
number: 5.1
title: What capital costs: // the weighted average
subtitle: The bank is not the only one waiting to be paid
bear: pie
voice: Gillian
spoken: shine
---

## What does money cost? (hook)

```screen
# What does a company __@ti1 pay for its money__?
cards h=240
- @a ![bank] Lenders ;; They want __@a1 interest__
- @b ![shareholders] Owners ;; They want __@b1 a return__, too
- @c ![capital-mix-scale] __@c1* WACC__ ;; Weighted average // cost of capital
--- @gz
# Grizzly Inc. wants to __@ti2 build a greenhouse__
[left 42]
image tomatoes 1:1 w=500
[right]
table | A year
- @earn It should earn | ((@e1 8.5%))
- @bank Lenders want | ((@b2=black 8%))
- (total) @q Left over | @q2! 0.5%?
--- @no
# The answer is __@no2=yellow* no__
[left 42]
image manager-says-no 1:1 w=500
[right]
big @n1 The lenders are __@n1b only one group__
text @n2 Somebody else put up money, too, // and they __@n2b want more than 8%__
```

[ti1] What does a company pay for the money it uses? [a] Its lenders want [a1] interest. [b] Its owners want [b1] a return on what they put in, too. [c] Average all of that, and you get [c1] the weighted average cost of capital, or {WACC|whack}. [gz] Take Grizzly Inc. It grows tomatoes, and it wants to [ti2] build a greenhouse. [earn] The greenhouse should earn [e1] 8.5% a year, after taxes. [bank] If Grizzly sells bonds to pay for it, lenders want [b2] 8%. So that's an easy yes, isn't it? Earn 8.5%, pay 8%, [q] and [q2] keep the difference. [no] But the answer is [no2] no. Grizzly would be worse off with that greenhouse than without it. [n1] The lenders are [n1b] only one group. [n2] Other people put up money, too, [n2b] and they want more than 8%. [title] In this video, we'll see [groups] whose money it is, and what each group wants for it: [debt] the bonds, [pref] the preferred stock, [beta dividends] and the common stock. Then we'll [blend] blend it all into one rate, [borrow weights] clear up two mistakes, [koala] and do a second company from start to finish.

## Whose money is it? (groups)

```screen
# __@ti1 Three groups__ paid for Grizzly Inc.
stack max=10 At market value: __@v1 $10,000,000__
- @d gray 4 __@d1 $4,000,000__ ;; Bonds
- @p gray 2 __@p1 $2,000,000__ ;; Preferred stock
- @c green 4 __@c1 $4,000,000__ ;; Common stock
--- @ord
# The __@ti2* later you are paid__, the more you want
cards h=230
- @o1 ![bond] Bondholders ;; Paid __@o1b first__ // They want the least
- @o2 ![preferred-first] Preferred stockholders ;; Paid __@o2b next__ // They want more
- @o3 ![shareholders] Common stockholders ;; Paid __@o3b last__ // They want __@o3c the most__
--- @avg
# WACC is __@ti3* the rate to beat__
[left 42]
image hurdles 4:3 w=540
[right]
list
- (v@w1) The project __@w1b beats it__ ;; Every group gets what it wants, and something is left over
- (x@w2) The project __@w2b=yellow falls short__ ;; Somebody does not get what they want
```

In FAR, you found the interest on one bond. Here, the question is bigger. What does all of a company's money cost? [ti1] Three groups gave Grizzly its money, and [v1] at today's market prices, it comes to $10,000,000. [d] The bonds are [d1] $4,000,000 of it. [p] Preferred stock is [p1] $2,000,000. [c] And common stock is the other [c1] $4,000,000. [ord] They don't all want the same return. [o1] Bondholders get paid [o1b] first. That's the safest place to be, so they want the least. [o2] Preferred stockholders come [o2b] next, before anything goes to the common. [o3] Common stockholders are [o3b] last. They get whatever's left, and in a bad year, that could be nothing. [ti2] So they want [o3c] the most. [avg] The average of the three, weighted by size, is [ti3] the rate to beat. [w1] If a project [w1b] beats it, every group gets what it wants, and there's something left over. [w2] If the project [w2b] falls short, somebody doesn't. So let's price them, one group at a time.

## Bonds: interest saves tax (debt)

```screen
# Use __@ti1* the rate that lenders want today__
[left 38]
image bond 1:1 w=450
[right]
table Grizzly Inc.'s bonds | Rate
- @old Printed on them years ago | __@old2=yellow 10%__
- @now What lenders want today: // __@y1* the yield__ | ((@now2 8%))
--- @tx
# Interest __@ti2* saves tax__
stack max=8 Interest on each $100 borrowed: __@i1 $8__
- @net green 6 __@net2 $6__ ;; What it costs Grizzly Inc.
- @tax (hatch) 2 __@tax2 $2__ ;; Tax saved, at 25%
eq @f 8% × (1 - 25%) | @f2 = ((@f3 6%))
```

Bonds first. [old] Grizzly's bonds say [old2] 10% on them. But they were sold years ago, when rates were higher, so don't use that. What matters is [ti1] what it would cost to borrow now. [now] Lenders today want [now2] 8%. That's called [y1] the yield. [tx] Then take off the tax. [ti2] Interest is deductible, so it makes Grizzly's tax bill smaller. For every $100 that it borrows, it pays [i1] $8 of interest. [tax] Its tax rate is 25%, so that saves [tax2] $2 of tax. [net] What's left is [net2] $6, and that's what the money really costs. [f] So take the yield, times 1 minus the tax rate. [f2] The bonds cost [f3] 6%.

## Preferred stock: no help from tax (pref)

```screen
# Preferred stock: __@ti1 the dividend over the price__
[left 38]
image preferred-first 1:1 w=450
[right]
table One preferred share | Amount
- @a The dividend, each year | ((@a1 $8))
- @b What Grizzly Inc. got for it | ((@b1=black $100))
eq @c $8 ÷ $100 | @c2 = ((@c3 8%))
--- @cmp
# __@ti2=yellow* A dividend saves no tax__
columns h=390 %
- (legend) gray What it pays
- (legend) green What it costs
- @bb Bonds | ((@bb1=black 8%)) | ((@bb2 6%))
- @pp Preferred stock | ((@pp1=black 8%)) | ((@pp2 8%))
text @adj Only the debt gets __@adj2* the tax adjustment__
```

Next, the preferred stock. [a] Each share pays a fixed dividend of [a1] $8 a year. [b] When Grizzly sold a share, it got [b1] $100 for it, after the costs of selling it. [c] So take [ti1] the dividend over that price. 8 over 100 [c2] is [c3] 8%. [cmp] Now put it beside the bonds. [bb] Grizzly pays bondholders [bb1] 8%, and it costs only [bb2] 6%. [pp] It pays preferred stockholders [pp1] 8%, too, and it costs [pp2] the full 8%. Why? Because [ti2] a dividend isn't an expense, so it saves no tax. [adj] So on the exam, only the debt gets [adj2] the tax adjustment.

## Common stock, with a beta (beta)

```screen
# Common stock: __@ti1 nobody sends a bill__
buckets h=210
- @m1 ![share-price] You are given __@m1b* a beta__
  - @m1c The capital asset // pricing model (CAPM)
- @m2 ![cash] You are given __@m2b* a dividend that grows__
  - @m2c The dividend growth model
--- @bet
# __@ti2* Beta__ measures a stock's risk
table When the market goes... | A beta of 1 | Grizzly Inc.: __@gb 1.5__
- @u Up 10% | @u1 Up 10% | @u2 __@u3 Up 15%__
- @dn Down 10% | @dn1 Down 10% | @dn2 __@dn3=yellow Down 15%__
--- @prm
# The pay for taking risk: __@ti3* the market risk premium__
[left 38]
image stock-exchange-bell 1:1 w=450
[right]
table A year | Rate
- @rm The whole stock market // is expected to earn | ((@rm2=black 9%))
- @rf The risk-free rate | ((@rf2=black 3%))
- (total) @prem The market risk premium | @prem ((@prem2 6%))
--- @bld
# Grizzly Inc.'s owners want __@ti4* 12%__
stack max=12 The cost of common stock
- @b1 gray 3 __@b1b 3%__ ;; Risk-free rate
- @b2 green 9 __@b2b 9%__ ;; 1.5 × 6%: beta // times the premium
--- @trp
# The trap: __@ti5=yellow* beta times the whole 9%__
table | Beta part | Add the 3%
- @t2 With the market's return | @t2a 1.5 × 9% = 13.5% | @t2b __@t2c=yellow 16.5%: too high__
- @t1 With the premium | @t1a 1.5 × 6% = 9% | @t1b __@t1c 12%__
text @t3 Given the return? __@t3b* Subtract the risk-free rate first__
```

Common stock is harder. [ti1] Nobody promised those owners a number, so you have to estimate what they want. The exam gives you two ways. [m1] If you're given [m1b] a beta, [m1c] use the capital asset pricing model, or {CAPM|cap-em}. [m2] If you're given [m2b] a dividend that grows, [m2c] use the dividend growth model. [bet] We'll do beta first. [ti2] Beta says how much a stock moves when the whole market moves. [u] Say that the market goes up 10%. [u1] A stock with a beta of 1 tends to go up 10%, too. [gb] Grizzly's beta is 1.5, [u2] so it tends to go up [u3] 15%. [dn] And when the market falls 10%, [dn1] [dn2] Grizzly tends to fall [dn3] 15%. That's more risk, so its owners want more. [prm] How much more? [rm] The whole stock market is expected to earn [rm2] 9%. [rf] With no risk at all, you could earn [rf2] 3%. [prem] So people want [prem2] 6% extra for owning stocks. That's [ti3] the market risk premium. [bld] Now put it together. Grizzly's owners want [b1] the safe [b1b] 3%, [b2] plus one and a half times the 6% premium. That's [b2b] 9%. [ti4] 3 plus 9 is 12%. [trp] Here's the trap. [t2] If you multiply [ti5] beta by the market's whole 9%, [t2a] you get 13.5%, [t2b] and then [t2c] 16.5% in all. That's too high, because the 9% already has the 3% in it. [t1] Use the premium, [t1a] [t1b] and you get [t1c] the right answer. [t3] So if a question gives you the market's return, [t3b] subtract the risk-free rate first.

## Common stock, with a dividend (dividends)

```screen
# Use __@ti1* next year's dividend__
[left 38]
image coins 1:1 w=450
[right]
table Grizzly Inc.'s common stock | Amount
- @d0 The dividend it just paid | __@d0b=yellow $4.00__
- @g Growth, every year | __@g1 5%__
- @d1 Next year's dividend | ((@d1b $4.20))
- @p0 The price of a share today | __@p0b $60__
--- @yy
# An owner gets __@ti2 two things__
stack max=12 What a $60 share gives its owner
- @y1 gray 7 __@y1b 7%__ ;; The dividend: $4.20 ÷ $60
- @y2 green 5 __@y2b 5%__ ;; The growth
text @y3 In all, that is __@y3b* 12% again__
--- @new
# __@ti3 New shares__ cost a little more
[left 38]
image underwriter-keeps-slice 1:1 w=450
[right]
table One new share | Amount
- @n0 The buyer pays | __@n0b $60__
- @fee __@fee3* Flotation costs__, // to sell the share | __@fee2=yellow (4)__
- (total) @kept Grizzly Inc. keeps | @kept ((@k2 $56))
eq @n1 $4.20 ÷ $56 = 7.5% | @n2 + 5% | @n3 = ((@n4 12.5%))
text @rt Profits that it keeps: divide by __@rt2* the $60__
```

The other way uses dividends. [d0] Grizzly just paid [d0b] $4 a share, [g] and its dividend grows [g1] 5% a year. Somebody who buys a share today doesn't get that $4. It's gone. [d1] The first one that they'll get is [ti1] next year's, [d1b] and that's $4.20. [p0] A share sells for [p0b] $60. [yy] So the owner gets [ti2] two things. [y1] There's the dividend, $4.20 on a $60 share. That's [y1b] 7%. [y2] And there's the growth, [y2b] 5%. [y3] In all, that's [y3b] 12% again. [new] There's one more step if Grizzly sells [ti3] new shares. [n0] A buyer pays [n0b] $60, [fee] but it costs Grizzly [fee2] $4 to sell each one. Those are called [fee3] flotation costs. [kept] So Grizzly keeps only [k2] $56. [n1] Divide by that instead, and the dividend part is 7.5%. [n2] Add the growth, [n3] and new shares cost [n4] 12.5%. [rt] For profits that Grizzly keeps, nobody has to sell anything, so use [rt2] the $60.

## Blend them into one rate (blend)

```screen
# The average comes to __@ti1* 8.8%__
svg h=600
<g data-at="b1" data-fx="fade"><rect x="100" y="290" width="397" height="180" fill="var(--track)" /><rect x="100" y="290" width="397" height="5" fill="var(--quiet)" /></g>
<g data-at="b2" data-fx="fade"><rect x="500" y="230" width="197" height="240" fill="var(--track)" /><rect x="500" y="230" width="197" height="5" fill="var(--quiet)" /></g>
<g data-at="b3" data-fx="fade"><rect x="700" y="110" width="400" height="360" fill="var(--track)" /><rect x="700" y="110" width="400" height="5" fill="var(--quiet)" /></g>
<path d="M86 472H1114" stroke="var(--text)" stroke-width="3" />
<path data-at="avg" data-fx="draw" d="M100 206H1100" stroke="var(--green)" stroke-width="6" pathLength="1000" stroke-dasharray="1000" />
<text data-at="b1" x="298" y="384" text-anchor="middle" ring="c1">6%</text><text data-at="b1" x="298" y="526" text-anchor="middle">Bonds</text><text data-at="b1" x="298" y="572" text-anchor="middle" class="ax">40% of the money</text>
<text data-at="b2" x="598" y="384" text-anchor="middle" ring="c2">8%</text><text data-at="b2" x="598" y="526" text-anchor="middle">Preferred</text><text data-at="b2" x="598" y="572" text-anchor="middle" class="ax">20%</text>
<text data-at="b3" x="900" y="384" text-anchor="middle" ring="c3">12%</text><text data-at="b3" x="900" y="526" text-anchor="middle">Common</text><text data-at="b3" x="900" y="572" text-anchor="middle" class="ax">40%</text>
<text data-at="wd" x="1150" y="400" hl="wd">Width: share of the money</text>
<text data-at="ht" x="1150" y="452" hl="ht">Height: what it costs</text>
<g data-at="avg!+0.8" data-fx="fade"><text x="1150" y="202" font-weight="500">8.8%</text><text x="1150" y="248" class="ax">The weighted average</text></g>
--- @tab
# Each __@ti2 weight times its cost__
table Grizzly Inc.'s capital | Weight | Cost | Weight × cost
- @t1 Bonds | 40% | 6% | @t1b __@t1c 2.4%__
- @t2 Preferred stock | 20% | 8% | @t2b __@t2c 1.6%__
- @t3 Common stock | 40% | 12% | @t3b __@t3c 4.8%__
- (total) @t4 WACC | @t4 100% | | @t4 ((@t4b 8.8%))
--- @usd
# The greenhouse is __@ti3=yellow* $3,000 a year short__
stack max=88000 What the three groups want on $1,000,000: __@s0 $88,000__
- @s1 gray 24000 __@s1b $24,000__ ;; Bonds
- @s2 gray 16000 __@s2b $16,000__ ;; Preferred
- @s3 gray 48000 __@s3b $48,000__ ;; Common
stack max=88000 What the greenhouse earns, at 8.5%
- @s4 green 85000 __@s4b $85,000__
- @s5 (hatch) 3000
```

Now blend them. [wd] The width of each block is how much of the money came from that group, [ht] and the height is what it costs. [b1] Bonds are 40% of the money, at [c1] 6%. [b2] Preferred stock is 20%, at [c2] 8%. [b3] And common stock is the other 40%, at [c3] 12%. [avg] Level all of that out, and you get [ti1] 8.8%. [tab] Here it is in numbers. Take [ti2] each weight, times its cost. [t1] For the bonds, 40% of 6% [t1b] is [t1c] 2.4%. [t2] The preferred stock adds [t2b] [t2c] 1.6%. [t3] The common stock adds [t3b] [t3c] 4.8%. [t4] So {WACC|whack} is [t4b] 8.8%. [usd] And now you can see why the greenhouse is a no. Say that it costs $1,000,000. [s1] Each year, the bonds cost [s1b] $24,000, after tax. [s2] The preferred stockholders want [s2b] $16,000, [s3] and the common stockholders want [s3b] $48,000. That's [s0] $88,000 in all. [s4] The greenhouse earns [s4b] $85,000. [s5] It's enough for the lenders, but it's [ti3] $3,000 short of enough for everybody.

## Why not borrow all of it? (borrow)

```screen
# Why not use __@ti1 the 6%__?
[left 42]
image banker 1:1 w=470
[right]
list plain
- @a1 The bonds alone cost __@a1b 6%__
- @a2 The greenhouse earns __@a2b 8.5%__
- @a3 But the more it borrows, // __@a3b=yellow the less it can borrow next time__
--- @two
# Judge every project at __@ti2* the average__
table | It earns | By its own money | At 8.8%
- @g1 The greenhouse, // paid for with bonds | @g1 __@g1b 8.5%__ | @g2 __@g2b=yellow 6%: yes__ | @g3 __@g3b* No__
- @k1 A sauce factory next year, // paid for with stock | @k1 __@k1b 11%__ | @k2 __@k2b=yellow 12.5%: no__ | @k3 __@k3b* Yes__
--- @rsk
# 8.8% is for __@ti3* projects like its own__
[left 42]
image coaster 1:1 w=500
[right]
big @r1 What about a roller coaster?
text @r2 __@r2b More risk__ needs __@r2c* a higher rate__
```

But wait. If Grizzly sells bonds to pay for the greenhouse, [a1] the bonds cost only [a1b] 6%. [a2] The greenhouse earns [a2b] 8.5%. So why not use [ti1] the 6%? [a3] Because lenders will only go so far. The more Grizzly borrows now, [a3b] the less it can borrow next time. [two] Say that next year, it has a better idea. Look at what happens. [g1] The greenhouse earns [g1b] 8.5%. [g2] Against the cost of bonds, [g2b] that looks like a yes. [k1] A sauce factory would earn [k1b] 11%. But Grizzly has borrowed all it can, so it has to sell stock, [k2] and against 12.5%, [k2b] that looks like a no. So it builds the worse project, and turns down the better one. [ti2] Judge both at the average, and [g3] the greenhouse is [g3b] a no, [k3] and the factory is [k3b] a yes. [rsk] There's one limit. That 8.8% is for [ti3] projects about as risky as the rest of Grizzly. [r1] What if it wanted to build a roller coaster? [r2] [r2b] More risk needs [r2c] a higher rate.

## Market value or book value? (weights)

```screen
# The books make common stock __@ti1 look small__
stack max=100 Weights at __@m0* market value__
- @m1 gray 40 40% ;; Bonds
- @m1 gray 20 20% ;; Preferred
- @m1 green 40 __@m2 40%__ ;; Common
stack max=100 Weights at __@k0 book value__
- @k1 gray 45 45% ;; Bonds
- @k1 gray 25 25% ;; Preferred
- @k1 green 30 __@k2=yellow 30%__ ;; Common
--- @bk
# Against 8.3%, __@ti2=yellow* earning 8.5% looks fine__
table At book value | Weight | Cost | Weight × cost
- @c1 Bonds | 45% | 6% | 2.7%
- @c2 Preferred stock | 25% | 8% | 2.0%
- @c3 Common stock | 30% | 12% | 3.6%
- (total) @c4 The average | @c4 100% | | @c4 ((@c4b 8.3%))
text @c5 __@c5b* Use market values__, unless you are told to use book values
```

Here's one more place to slip. [m0] We took the weights from market values, [m1] and common stock was [m2] 40% of the money. What if somebody takes them from the balance sheet? [k1] At [k0] book value, common stock is only [k2] 30%. [ti1] The books remember what Grizzly got for its stock years ago, and not what it's worth now. [bk] So [c1] the bonds count for more, [c2] the preferred counts for more, [c3] and the most expensive money counts for less. [c4] The average drops to [c4b] 8.3%. Now a greenhouse that [ti2] earns 8.5% looks fine. Grizzly would build it, and lose value. [c5] So [c5b] use market values, unless a question tells you to use book values.

## Koala Inc., start to finish (koala)

```screen
# A second company: __@ti1 Koala Inc.__
table What we know | Bonds | Common stock
- @f1 Share of the money | @f1 __@f1b 50%__ | @f1 __@f1c 50%__
- @f2 Yield, and tax rate | @f2 __@f2b 8%__, and __@f2c 25%__ |
- @f3 Risk-free rate | | @f3 __@f3b 4%__
- @f4 Market risk premium | | @f4 __@f4b* 5%__
- @f5 Beta | | @f5 __@f5b 1.2__
--- @done
# Koala Inc.'s money costs __@ti2* 8%__
table | Cost | Weight | Weight × cost
- @a1 Bonds: 8% × 75% | @a1b ((@a1c 6%)) | @a3 50% | @a3 3%
- @a2 Common stock: 4% + 1.2 × 5% | @a2b ((@a2c 10%)) | @a4 50% | @a4 5%
- (total) @a5 WACC | | @a5 100% | @a5 ((@a5b 8%))
--- @wi
# What if __@ti3 one number changes__?
table The change | What it does | WACC
- @x0 As we had it | | @x0 8%
- @x1 The tax rate goes __@x1b up to 30%__ | @x2 The bonds cost __@x2b 5.6%__ | @x3 __@x3b* 7.8%__
- @y1 The beta goes __@y1b up to 1.4__ | @y2 The stock costs __@y2b 11%__ | @y3 __@y3b* 8.5%__
```

Let's do [ti1] a second company from start to finish. [f1] Koala Inc.'s money is half [f1b] bonds and half [f1c] common stock. [f2] Its bonds yield [f2b] 8%, and its tax rate is [f2c] 25%. [f3] The risk-free rate is [f3b] 4%. [f4] The market risk premium is [f4b] 5%. That's already the premium, so there's nothing to subtract. [f5] And Koala's beta is [f5b] 1.2. [done] Start with the bonds. [a1] 8%, times 75%, [a1b] is [a1c] 6%. [a2] For the stock, 1.2 times 5% is 6%, and 4% more [a2b] makes [a2c] 10%. Now the weights. [a3] Half of 6% is 3%. [a4] Half of 10% is 5%. [a5] So Koala's {WACC|whack} is [a5b] [ti2] 8%. [wi] The exam also likes to ask what happens [ti3] if one number changes. [x0] [x1] Say that the tax rate goes [x1b] up to 30%. [x2] Interest saves more tax, so the bonds cost [x2b] 5.6%, [x3] and the average falls to [x3b] 7.8%. [y1] Or say that the beta goes [y1b] up to 1.4, with the tax rate back where it was. [y2] The owners want [y2b] 11%, [y3] and the average rises to [y3b] 8.5%.

## The five steps (recap)

```screen
# __@ti1 Price each group__, then blend
recap
- @r1 :receipt: Bonds | @r1b Yield today __@r1c* × (1 - tax rate)__
- @r2 :award: Preferred stock | @r2b Dividend ÷ net price, __@r2c* no tax__
- @r3 :activity: Common stock, with a beta | @r3b Risk-free rate __@r3c* + beta × premium__
- @r4 :sprout: Common stock, with a dividend | @r4b __@r4c* Next dividend__ ÷ price + growth
- @r5 :scale: The weights | @r5b __@r5c* Market values__
```

Here's the whole thing. [ti1] Price each group, then blend. [r1] For bonds, [r1b] take the yield today, and [r1c] take off the tax. [r2] For preferred stock, [r2b] take the dividend over the net price, [r2c] with no tax. [r3] For common stock with a beta, [r3b] it's the risk-free rate, [r3c] plus beta times the premium. [r4] With a dividend that grows, [r4b] it's [r4c] next year's dividend over the price, plus the growth. [r5] Then weight them [r5b] [r5c] by market value.

## Where to go next (outro)

[links] So the next time somebody says, "We can borrow at 8%," ask who else is waiting to be paid. [next] In the next video, Bear Co. needs a million dollars, and it has to choose between borrowing it and selling stock. We'll see which one earns more per share, and when the answer flips.
