---
number: 12.4
title: Valuation allowance, rate changes, // and loss carryforwards
subtitle: Three ways to shrink a deferred tax asset
bear: balloons
voice: Rob
spoken: shine
links: Accounting for Income Taxes: the chapter, practice questions, and simulations
---

## Is the asset worth it? (hook)

```screen
# A deferred tax asset is __@ti1 tax you expect to save__
[left 38]
image coin-jar 1:1 w=500
[right]
big @a1 But will you save it?
list plain
- @a2 You need __@a2b* enough income__ later
- @a3 And the __@a3b* tax rate__ can change
--- @ub
# Uber had __@ti2 a lot of doubt__
logo uber
[left 38]
image safe 1:1 w=460
[right]
list plain
- @u1 It lost money __@u1b for years__
- @u2 It set nearly all of its U.S. asset // aside, in a __@u2b* valuation allowance__
- @u3 By 2024, it had __@u3b steady profits__
- @u4 It released __@u4b $6.4 billion__ of it
small From Uber's Form 10-K for 2024: // federal and state, together.
--- @ur
# Less doubt meant __@ti3 less tax expense__
logo uber
table In billions | 2024
- @u5 Income before income taxes | ((@u5b=black $4.1))
- @u6 Income tax benefit | ((@u6b $5.8))
- @u7 Net income | __@u7b* $9.9__
small Rounded, from Uber's Form 10-K for 2024. A few smaller lines are left out.
```

A deferred tax asset is [ti1] tax that a company expects to save in a later year. [a1] But will it really save it? [a2] For that, it needs [a2b] enough income later. [a3] And the [a3b] tax rate can change. [ub] Look at Uber. [u1] It lost money [u1b] for years, so there was [ti2] a lot of doubt. [u2] It set nearly all of its deferred tax assets in the United States aside, with what's called [u2b] a valuation allowance. [u3] By 2024, it was making [u3b] steady profits there, [u4] and it released [u4b] $6.4 billion of that allowance. [ur] [u5] That year, its income before taxes was [u5b] $4.1 billion. [u6] Its income tax wasn't an expense at all, but a benefit, [u6b] of $5.8 billion. [u7] So its net income was [u7b] $9.9 billion. Less doubt meant [ti3] less tax expense, and no cash came in for it. [title] In this video, we'll follow one deferred tax asset for two years. We'll see how [loss] a loss creates it, [forward] how long it lasts, and [doubt] when to doubt it. We'll record [allow] the allowance, [use] use up some of the loss, and [release] take the allowance back. Then [rate] the tax rate changes, [citi] as it did for Citigroup. And we'll finish with [credit] tax credits.

## A loss creates an asset (loss)

```screen
# Grizzly Inc. __@ti1 had a rainy year__
[left 38]
image rainy-lot 1:1 w=500
[right]
big @b1 It runs drive-in movie theaters
list plain
- @b2 Year 1: a loss of __@b2b $400,000__
- @b3 For taxes, that is a // __@b3b* net operating loss__
--- @la
# A loss now can __@ti2 lower a later tax bill__
eq @c1 $400,000 | @c2 × 25% | @c3 = ((@c3+0.4 $100,000))
journal End of Year 1
- @j1 Dr __@j1+0.3* Deferred tax asset__ | 100,000
- @j2 Cr __@j2+0.3 Income tax benefit__ | 100,000
```

Grizzly runs [b1] drive-in movie theaters. In Year 1, [ti1] it rained all summer, [b2] and it lost [b2b] $400,000. [b3] When the deductions on a tax return are more than the income, that's called [b3b] a net operating loss. Grizzly pays no tax for Year 1, and that's not all. [la] It can carry the loss forward, and deduct it [ti2] in a later year. [c1] So take $400,000, [c2] times the 25% rate, [c3] and it can save $100,000 later. [j1] Debit a deferred tax asset, because this loss will lower a later tax bill. [j2] Credit income tax benefit, because that makes the Year 1 loss smaller.

## The rules for carrying it forward (forward)

```screen
# The loss goes forward, __@ti1 not back__
[left 38]
image loss-bridge 1:1 w=500
[right]
list plain
- @d1 Back to earlier years? __@d1b=yellow No__
- @d2 Forward to later years? __@d2b* Yes, with no time limit__
small @d3 There are a few exceptions, such as farming losses
--- @li
# It covers only __@ti2 80% of a year's income__
stack max=100 Taxable income, before the loss
- @d4 gray 80 __@d4b* 80%__ ;; The loss can cover this
- @d5 green 20 __@d5b 20%__ ;; Still taxed
text @d6 So even with a very large loss, // Grizzly Inc. __@d6b pays some tax__
```

There are three rules for a loss like this one. First, [d1] can Grizzly take it back to earlier years, and get a refund? [d1b] No. The loss only goes forward, [ti1] not back. [d3] There are a few exceptions, such as farming losses. [d2] Second, it can go forward [d2b] with no time limit. [li] And third, in any year, [d4] the loss can cover at most [d4b] 80% of that year's taxable income. [d5] The other [d5b] 20% is still taxed. So it's never [ti2] the whole income. [d6] Even with a very large loss, Grizzly [d6b] pays some tax in every good year.

## Will it use the loss? (doubt)

```screen
# The test is __@ti1 more likely than not__
[left 38]
image evidence-scale 1:1 w=500
[right]
big @e1 That means ((@e1b more than 50%))
list plain
- @e2 More likely to be used? __@e2b Keep it__
- @e3 More likely to go unused? // Set it aside, in a __@e3b* valuation allowance__
--- @ag
# Some things __@ti2 count against it__
cards h=250
- @f1 ![worried] __@f1+0.2 Losses lately__ ;; They are // __@f1b hard to overcome__
- @f2 ![share-drop] __@f2+0.2 Losses ahead__ ;; It expects more // of them soon
- @f3 ![hourglass] __@f3+0.2 A time limit__ ;; Other carryforwards // did expire unused
--- @so
# Four things can __@ti3 use up the asset__
cards h=190
- @g1 ![full-lot] __@g1+0.2 Later profits__ ;; Income in // later years
- @g2 ![calendar] __@g2+0.2 Reversals__ ;; Of deferred // tax liabilities
- @g3 ![tax-return] __@g3+0.2 Earlier years__ ;; If the law lets // it go back
- @g4 ![signpost] __@g4+0.2 Planning__ ;; A step to // __@g4b use it in time__
```

Now, will Grizzly ever use that loss? The test is [ti1] more likely than not, [e1] and that just means [e1b] more than 50%. [e2] If Grizzly is more likely than not to use the asset, [e2b] it keeps all of it. [e3] If it's more likely than not that some part will go unused, it sets that part aside, in [e3b] a valuation allowance. [ag] So what [ti2] counts against it? [f1] Most of all, losses in the last few years, because those are facts, and they're [f1b] hard to overcome. [f2] Then, more losses that it expects soon. [f3] And a history of other carryforwards that ran out of time. [so] On the other side, four things can [ti3] use up the asset. [g1] The first is income in later years. [g2] The second is deferred tax liabilities, because when they reverse, they add taxable income. [g3] The third is income in earlier years, but only if the law lets the loss go back. [g4] And the fourth is tax planning, which means a step that helps the company [g4b] use the asset in time.

## Record the allowance (allow)

```screen
# Grizzly Inc. expects to use __@ti1 $70,000 of it__
stack max=100000 Deferred tax asset, end of Year 1: __@h1b $100,000__
- @h2 gray 70000 __@h2b $70,000__ ;; Likely to be used
- @h3 green 30000 __@h3b* $30,000__ ;; Not likely: // needs an allowance
--- @he
# The allowance __@ti2 adds to tax expense__
journal End of Year 1
- @k1 Dr __@k1+0.3* Income tax expense__ | 30,000
- @k2 Cr __@k2+0.3* Valuation allowance__ | 30,000
--- @hn
# The net asset __@ti5 is $70,000__
[left 38]
image covered-jar 1:1 w=460
[right]
table Balance sheet, end of Year 1 | Amount
- @k4 Deferred tax asset | $100,000
- @k5 Valuation allowance | @k5b (30,000)
- @k6 (double) Net | ((@k6b $70,000))
text @k3 It works like the allowance for __@k3b bad debts__
--- @hs
# So the loss __@ti3 is $330,000__
statement Grizzly Inc. ;; Income statement, Year 1 | Amount
- @l1 Loss before tax | ($400,000)
- @l2 Tax benefit, __@l2b net of the allowance__ | 70,000
- @l3 (double) Net loss | ((@l3b ($330,000)))
```

At the end of Year 1, the asset is [h1b] $100,000. [h2] Grizzly thinks that it's likely to use [ti1] only [h2b] $70,000 of that. [h3] So it needs an allowance of [h3b] $30,000. [he] [k1] Debit income tax expense, because Grizzly now expects to save less. [k2] Credit the valuation allowance, which is a contra asset. So the allowance [ti2] adds to tax expense. [hn] [k3] On the balance sheet, it works like the allowance for [k3b] bad debts. [k4] The asset stays at $100,000, [k5] the allowance takes off [k5b] $30,000, [k6] and the net asset [ti5] is [k6b] $70,000. [hs] [l1] So in Year 1, Grizzly lost $400,000 before tax. [l2] The benefit is only $70,000, [l2b] net of the allowance, [l3] and its net loss [ti3] is [l3b] $330,000.

## Year 2: use some of the loss (use)

```screen
# In Year 2, __@ti1 the theaters are full__
[left 38]
image full-lot 1:1 w=460
[right]
table Year 2 tax return | Amount
- @m1 Income before the loss | ((@m1b=black $200,000))
- @m2 Loss used, at most 80% | @m2b (160,000)
- @m3 (total) Still taxed | $40,000
- @m4 (double) Current tax, at 25% | ((@m4b $10,000))
--- @ta
# The asset goes down __@ti2 by what it used__
table The loss | Amount | At 25%
- @n1 Start of Year 2 | $400,000 | $100,000
- @n2 Used in Year 2 | (160,000) | ((@n2b (40,000)))
- @n3 (double) Left for later | $240,000 | ((@n3b $60,000))
--- @tj
# The tax is still __@ti3 25% of $200,000__
journal End of Year 2
- @o1 Dr __@o1+0.3* Income tax expense__ | 50,000
- @o2 Cr __@o2+0.3 Income taxes payable__ | 10,000
- @o3 Cr __@o3+0.3 Deferred tax asset__ | 40,000
text @o4 The loss changed what it pays, __@o4b* not its tax expense__
```

In Year 2, the weather is good, and [ti1] the theaters are full. [m1] Grizzly earns [m1b] $200,000. [m2] It still has a loss of $400,000, but it can cover only 80% of the income. [m2b] That's $160,000. [m3] So $40,000 is still taxed, [m4] and the current tax is [m4b] $10,000. [ta] Next, take off [ti2] what it used. [n1] It started with $400,000 of loss. [n2] It used $160,000, and at 25%, that's [n2b] $40,000 off the asset. [n3] So $240,000 is left, and the asset is [n3b] $60,000. [tj] Now the entry. [o2] Credit income taxes payable for $10,000. [o3] Credit the asset for $40,000, because that part is used up. [o1] And debit income tax expense for both, $50,000. That's [ti3] 25% of $200,000, so using the loss [o4] changed what Grizzly pays this year, but [o4b] not its tax expense.

## Take the allowance back (release)

```screen
# Grizzly Inc. now expects __@ti1 to use it all__
[left 38]
image drive-in 1:1 w=460
[right]
journal End of Year 2
- @p1 Dr __@p1+0.3 Valuation allowance__ | 30,000
- @p2 Cr __@p2+0.3* Income tax expense__ | 30,000
--- @rt
# Taking it back __@ti2 lowers tax expense__
bridge h=330 $
- @q1 (start) Current | ((@q1b=black 10000))
- @q2 Loss used | __@q2b +40000__
- @q3 Allowance taken back | __@q3b -30000__
- @q4 (total) Tax expense | ((@q4b 20000))
text @q5 Look at the doubt again __@q5b* at every balance sheet date__
```

At the end of Year 2, Grizzly looks ahead again. It expects good years now, so it's likely [ti1] to use all of the loss that's left. The doubt is gone, and the allowance goes, too. [p1] Debit the valuation allowance for $30,000, because it isn't needed now. [p2] Credit income tax expense, because Grizzly expects to save more. [rt] So here's Year 2. [q1] The current tax is [q1b] $10,000. [q2] The loss that it used adds [q2b] $40,000. [q3] And taking back the allowance [q3b] [ti2] lowers it by $30,000, [q4] so tax expense is only [q4b] $20,000. That's what happened at Uber. [q5] You look at the doubt again [q5b] at every balance sheet date, and it can go either way.

## What if the rate changes? (rate)

```screen
# Wait until a new rate __@ti1 is enacted__
timeline pad=0 0..3
- @r0 year gray 0..2 Year 2
- @r00 year green 2..3 Year 3
- @r1 0.4 ^ Proposed ;; Do nothing
- @r2 1.4 ^ __@r2+0.3* Enacted__ ;; Change the balance
- @r3 2.02 ^ In effect ;; Already done
--- @r7
# With one new rate, __@ti5 just multiply again__
table Loss left: $240,000 | Enacted rate | Asset
- @r8 Before the new law | 25% | ((@r8b=black $60,000))
- @r9 After the new law | @r9a 20% | ((@r9b $48,000))
- @r10 (double) The asset goes down | | @r10b __@r10b+0.2* $12,000__
--- @r4
# Two rates: use the one __@ti2 for each year__
timeline pad=0 0..2
- @s1 year gray 0..1 Year 3: 25%
- @s2 year green 1..2 Year 4: __@s2b 20%__
- @s3 span gray 0..1 Uses __@s3b $120,000__ of the loss
- @s4 span green 1..2 Uses __@s4b $120,000__
text @s5 Ask __@s5b* in which year__ the loss will be used
--- @r5
# The asset is now __@ti3 $54,000__
table Loss used in | Amount | Enacted rate | Tax saved
- @t1 Year 3 | $120,000 | 25% | ((@t1b=black $30,000))
- @t2 Year 4 | 120,000 | 20% | ((@t2b $24,000))
- @t3 (double) The asset, end of Year 2 | $240,000 | | ((@t3b $54,000))
--- @r6
# The change goes into __@ti4 this year's expense__
eq @v1 $60,000 | @v2 - $54,000 | @v3 = ((@v3+0.4 $6,000))
journal End of Year 2
- @v4 Dr __@v4+0.3* Income tax expense__ | 6,000
- @v5 Cr __@v5+0.3 Deferred tax asset__ | 6,000
text @v6 A deferred tax liability goes the other way: // a lower rate makes it __@v6b smaller, which is a benefit__
```

The last thing that can shrink the asset is a new tax rate. [r0] Say that in Year 2, [r1] someone proposes a lower rate. Do nothing yet. [r2] But as soon as the law [ti1] is enacted, change the balance, [r00] [r3] even if the new rate takes effect later. [r7] If one new rate covers all of the later years, [ti5] just multiply again. [r8] Grizzly has $240,000 of loss left, and at 25%, that was [r8b] $60,000. [r9] [r9a] At 20%, it's only [r9b] $48,000, [r10] so the asset goes down by [r10b] $12,000. [r4] But the exam may give you a different rate [ti2] for each year. [s1] Say that it stays at 25% for Year 3, [s2] and goes down to [s2b] 20% in Year 4. [s5] Then ask [s5b] in which year Grizzly will use its loss. [s3] It expects to use [s3b] $120,000 in Year 3, [s4] and the other [s4b] $120,000 in Year 4. [r5] [t1] The first part will save 25%, or [t1b] $30,000. [t2] The second will save only 20%, or [t2b] $24,000. [t3] So the asset is now [ti3] [t3b] $54,000. [r6] [v1] It was $60,000, [v2] so it went down [v3] by $6,000. [v4] Debit income tax expense, because Grizzly will save less, [v5] and credit the asset. All of it goes into [ti4] this year's expense. [v6] A liability goes the other way. A lower rate makes it [v6b] smaller, and that's a benefit.

## Citigroup, in December 2017 (citi)

```screen
# A new law cut the rate __@ti2 from 35% to 21%__
logo citigroup
[left 38]
image government 1:1 w=460
[right]
big @w4 Enacted __@w4b December 22, 2017__
list plain
- @w5 The new rate started __@w5b in 2018__
- @w6 But Citigroup changed its assets // __@w6b* in 2017__
--- @wb
# Citigroup took __@ti1 a $22.6 billion charge__
logo citigroup
stack max=22.6 One charge, in billions: __@w0 $22.6__
- @w1 green 12.4 __@w1b $12.4__ ;; __@w1c Assets measured again__
- @w2 gray 7.9 __@w2b $7.9__ ;; Valuation // allowance
- @w3 gray 2.3 __@w3b $2.3__ ;; Credits
text @w7 No cash was paid: __@w7b* it all went into tax expense__
small From Citigroup's Form 10-K for 2017. The first part covers the lower rate and a change in how foreign income is taxed.
```

Here's a real one. [w4] On [w4b] December 22, 2017, a new law was enacted. It cut the federal rate for corporations [ti2] from 35% to 21%. [w5] The new rate didn't start until [w5b] 2018. [w6] But Citigroup had very large deferred tax assets, and it had to change them [w6b] in 2017. [wb] So it took [ti1] a charge of [w0] $22.6 billion. [w1] The largest part was [w1b] $12.4 billion. That was for [w1c] measuring the assets again, because of the lower rate and new rules for foreign income. [w2] Then there was [w2b] $7.9 billion for a valuation allowance, [w3] and [w3b] $2.3 billion for smaller credits. [w7] No cash was paid. [w7b] It all went into income tax expense.

## A credit is worth more than a loss (credit)

```screen
# A tax credit __@ti1 has no rate__
cards h=230
- @x1 ![tax-return] __@x1+0.2 A $20,000 loss__ ;; Saves 25% of it: __@x1b $5,000__
- @x2 ![gift-card] __@x2+0.2 A $20,000 credit__ ;; Saves all of it: __@x2b* $20,000__
--- @xc
# What is left over __@ti2 is an asset__
table Panda Industries, Year 2 | Amount
- @x3 Tax credit | $20,000
- @x4 Used on this year's tax | @x4b (12,000)
- @x5 (double) Deferred tax asset | ((@x5b $8,000))
text @x6 It gets the same test: __@x6b* more likely than not__
```

One more kind of carryforward is a tax credit. [x1] A loss of $20,000 lowers the income, so at 25%, it saves [x1b] $5,000. [x2] But a credit of $20,000 lowers the tax itself, so it saves [x2b] all $20,000. [ti1] There's no rate to multiply by. [xc] [x3] Say that Panda Industries has a credit of $20,000, [x4] but this year, it can use only [x4b] $12,000. [x5] It carries the other [x5b] $8,000 forward, and all of that [ti2] is a deferred tax asset. [x6] And it gets the same test. If it's [x6b] more likely than not to go unused, it needs an allowance.

## On one screen (recap)

```screen
# Three ways __@ti1 to shrink the asset__
recap
- @y1 :cloud-rain: A loss | @y1b Loss × enacted rate = __@y1c* deferred tax asset__
- @y2 :chart-pie: Use it | @y2b At most __@y2c* 80% of a year's income__
- @y3 :circle-question-mark: Doubt it | @y3b Allowance for the part __@y3c* more likely to go unused__
- @y4 :undo-2: Doubt gone | @y4b Take it back, and __@y4c* tax expense goes down__
- @y5 :percent: New rate | @y5b Change it __@y5c* when the law is enacted__
- @y6 :ticket: A credit | @y6b __@y6c* Full amount__, with no rate
```

Let's put it on one screen. [y1] A loss, times the enacted rate, [y1b] gives you [y1c] a deferred tax asset. There are three ways [ti1] to shrink it. [y2] You can use it, [y2b] for at most [y2c] 80% of a year's income. [y3] You can doubt it, [y3b] and set up an allowance for the part that's [y3c] more likely than not to go unused. [y4] If the doubt goes away, [y4b] take the allowance back, and [y4c] tax expense goes down. [y5] And the rate can fall. [y5b] Change the balance [y5c] when the law is enacted, and not before. [y6] Last, a credit counts [y6b] at [y6c] its full amount.

## Where to go next (outro)

So whenever you see a deferred tax asset, ask how much of it the company will really use, and at what rate. [links] The full chapter is free on cpabear.com, along with practice questions and simulations. [next] In the next video, we'll look at a deduction that the IRS might not agree with. [date] See you there.
