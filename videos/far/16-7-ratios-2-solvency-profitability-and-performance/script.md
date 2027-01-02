---
number: 16.7
title: Ratios 2: solvency, // profitability, and performance
subtitle: Where a high return on equity comes from
bear: calculator
voice: Reece
spoken: shine
links: Financial Ratio Analysis: the chapter and its practice questions
---

## A return over 100 percent (hook)

```screen
# What does a company __@ti1 earn for its owners__?
[left 38]
image shareholders 1:1 w=520
[right]
big __@roe* Return on equity__
text @roe2 __@roe3 Net income__ ÷ average total equity
--- @ap
# Apple's was __@ti2 about 142%__
logo apple
columns h=400 $ lines=1
- @ap1 green Net income | $132 billion
- @ap2 gray Average equity | $93 billion
eq @ap3 $132 billion ÷ $93 billion | @ap4 = about ((@ap4+0.5 142%))
small We worked it out from Apple's Form 10-K for the year ended September 26, 2026
--- @how
# It has far more in assets __@ti3* than its owners' part__
logo apple
stack max=4.1 For each $1 of equity, about __@h1 $4 of assets__
- @how+0.3 green 1 __@h2 $1__ ;; Equity
- @h3 gray 3.1 About $3 ;; __@h4* Liabilities__
text @h5 A return can be high because of __@h5b good business__, // or because of __@h5c=yellow what it owes__
```

What does a company [ti1] earn for its owners? The ratio for that is [roe] return on equity: [roe2] [roe3] net income, divided by the average total equity. [ap] In fiscal 2026, Apple [ap1] earned about $132 billion, [ap2] and its equity was about $93 billion, on average. [ap3] We worked out the return, and it's [ap4] [ti2] about 142%. How can a return be over 100%? [how] Because [ti3] equity is only a part of what Apple works with. For each dollar of equity, it has [h1] about four dollars of assets. [h2] The owners' part is one dollar, [h3] and the other three are [h4] liabilities. [h5] So a high return can come from [h5b] good business, or from [h5c] what a company owes, and these ratios tell you which. [title] In this video, we'll compare two companies. We'll see what [margin] each one keeps from a dollar of sales, [assets] what it earns on its assets, and [owe] who paid for those. We'll [dupont interest] put that together, and ask if the debt is safe. Then we'll see when [negative] a ratio stops working, what [leases] a lease does, and what [market] the market says.

## What is left of each dollar (margin)

```screen
# Which one __@ti1 is the better business__?
cards h=290
- @p1 ![guitar-maker] Panda Industries ;; Makes __@p1b guitars__, by hand
- @p2 ![polar-checkout] Polar Inc. ;; Runs __@p2b supermarkets__
text @p3 Each one made __@p3b* $200,000__ this year
--- @is
# They earn it __@ti2 in very different ways__
statement Income statements ;; Year 2 | Panda Industries | Polar Inc.
- @s1 Net sales | ((@s1b=black $2,000,000)) | ((@s1c=black $5,000,000))
- @s2 Cost of goods sold | (1,000,000) | (4,000,000)
- (total) @s3 Gross profit | 1,000,000 | 1,000,000
- @s4 Other expenses, with interest and tax | (800,000) | (800,000)
- (double) @s5 Net income | __@s5b $200,000__ | __@s5c $200,000__
--- @fm
# Two margins compare it __@ti4 with sales__
[left 38]
image layer-cake 1:1 w=460
[right]
list plain
- @fm1 __@fm1+0.3* Gross margin__ // Gross profit ÷ net sales
- @fm2 __@fm2+0.3* Net margin__, or return on sales // Net income ÷ net sales
--- @dol
# Look at __@ti3 one dollar of sales__
stack max=100 Panda Industries: gross margin __@g1 50%__, net margin __@n1 10%__
- @dol+0.3 gray 50 50 cents ;; Goods
- @o1 gray 40 40 cents ;; Everything else
- @n1 green 10 10 cents ;; Left
stack max=100 Polar Inc.: gross margin __@g2 20%__, net margin __@n2 4%__
- @g2-0.4 gray 80 80 cents ;; Goods
- @o2 gray 16 16 cents
- @n2 green 4 4 cents
```

Panda Industries [p1] makes [p1b] guitars, by hand. Polar Inc. [p2] runs [p2b] supermarkets. [p3] This year, each one made [p3b] $200,000. So which one [ti1] is the better business? [is] They earn that money [ti2] in very different ways. [s1] Panda sold [s1b] $2,000,000 of guitars, and Polar sold [s1c] $5,000,000 of food. [s2] Take off what the goods cost, [s3] and the gross profit is $1,000,000 for both. [s4] The other expenses, with interest and tax, are the same, too, [s5] so each one is left with [s5b] [s5c] $200,000. [fm] To compare them, divide by [ti4] sales. [fm1] Gross margin is gross profit over net sales, [fm2] and net margin is net income over net sales. Some people call that one return on sales. [dol] So look at [ti3] one dollar of sales. At Panda, the wood and the work cost 50 cents, so its gross margin is [g1] 50%. [o1] Everything else takes 40, and ten cents are left. That's a net margin of [n1] 10%. At Polar, the food takes 80 cents, so its gross margin is [g2] 20%. [o2] After everything else, only four cents are left, [n2] so its net margin is 4%.

## The same return on assets (assets)

```screen
# How long does __@ti3 each sale take__?
cards h=290
- @w1 ![hourglass] Panda Industries ;; A guitar may __@w1b wait for months__
- @w2 ![register] Polar Inc. ;; Food sells __@w2b every day__
--- @tat
# A supermarket __@ti1* sells all day long__
columns h=400 $ lines=1
- (legend) green Sales for each $1 of average assets
- @t1 Panda Industries | ((@t1b=black $1.00))
- @t2 Polar Inc. | ((@t2b $2.50))
text @t3 Both have __@t3b $2,000,000__ of assets
--- @roa
# Small margin, __@ti2 many sales__
table Return on assets | Net margin | Asset turnover | Result
- @r1 Panda Industries | __@r1b 10%__ | × __@r1c 1.0__ | ((@r1d 10%))
- @r2 Polar Inc. | __@r2b 4%__ | × __@r2c 2.5__ | ((@r2d 10%))
text @r3 It is also __@r3b net income ÷ average total assets__
```

Panda keeps more of each dollar. So is it the better one? Not so fast. How long does [ti3] each sale take? [w1] A guitar may [w1b] wait for months until somebody buys it, [w2] but food sells [w2b] every day. [tat] [t3] Say that both companies have [t3b] $2,000,000 of assets, all year. [t1] For each dollar of them, Panda sells [t1b] one dollar of guitars, [t2] and Polar sells [t2b] $2.50 of food, because [ti1] it sells all day long. That's total asset turnover. [roa] Now multiply. [r1] Panda keeps [r1b] 10% of each sale, and it turns its assets over [r1c] once, [r1d] so it earns 10% on them. [r2] Polar keeps only [r2b] 4%, but it does that [r2c] two and a half times, [r2d] and that's 10%, too. [ti2] A small margin with many sales can be just as good. This is return on assets, [r3] and you can get it in one step: [r3b] net income, over the average total assets.

## Who paid for the assets (owe)

```screen
# Who __@ti1 paid for the $2,000,000__?
stack max=2000 Panda Industries
- @a1 gray 1000 __@a1b $1,000,000__ ;; Liabilities
- @a2 green 1000 __@a2b $1,000,000__ ;; Equity
stack max=2000 Polar Inc.
- @b1 gray 1500 __@b1b $1,500,000__ ;; Liabilities
- @b2 green 500 __@b2b $500,000__ ;; Equity
--- @all
# In these ratios, debt means __@ti2=yellow* all liabilities__
cards h=250
- @c1 ![loan] __@c1b Loans__ ;; From a bank
- @c2 ![bills] __@c2b Bills__ ;; From suppliers
- @c3 ![pay-stubs] __@c3b Wages__ ;; For last week's work
--- @three
# Three ratios say __@ti3 the same thing__
table | Panda Industries | Polar Inc.
- @d1 __@d1b Debt-to-assets__ ;; Liabilities ÷ assets | ((@d1c=black 0.50)) | ((@d1d 0.75))
- @d2 __@d2b Debt-to-equity__ ;; Liabilities ÷ equity | ((@d2c=black 1.0)) | ((@d2d 3.0))
- @d3 __@d3b Equity multiplier__ ;; Average assets ÷ average equity | ((@d3c=black 2.0)) | ((@d3d 4.0))
text @d5 With the same balances, it is debt-to-equity __@d5b* plus 1__
```

So far, it's a tie. Now, who [ti1] paid for those assets? [a1] At Panda, [a1b] half of the money came from people it owes, [a2] and [a2b] half came from its owners. [b1] At Polar, [b1b] $1,500,000 is owed, [b2] and the owners' part is only [b2b] $500,000. [all] Be careful with the word debt here. In these ratios, it means [ti2] all liabilities: [c1] not only [c1b] loans, [c2] but [c2b] what it owes suppliers, [c3] and [c3b] the wages it hasn't paid yet. [three] Three ratios say [ti3] the same thing. [d1] [d1b] Debt-to-assets is liabilities over assets. Panda's is [d1c] 0.50, and Polar's is [d1d] 0.75. [d2] [d2b] Debt-to-equity is liabilities over equity: [d2c] 1 for Panda, [d2d] and 3 for Polar. [d3] And [d3b] the equity multiplier is average assets over average equity, [d3c] so it's 2 and [d3d] 4. [d5] If the balances are the same, it's always debt-to-equity [d5b] plus one.

## Where the return comes from (dupont)

```screen
# Return on equity __@ti1 has three parts__
tree
- @e0 Return on equity ;; Net income ÷ average equity
  - @e1 __@e1b Net margin__ ;; Net income ÷ // net sales
  - @e2 __@e2b Asset turnover__ ;; Net sales ÷ // average assets
  - @e3 __@e3b* Equity multiplier__ ;; Average assets ÷ // average equity
text @e4 Multiply them. This is __@e4b DuPont analysis__.
--- @tw
# The whole difference is __@ti2=yellow* what Polar Inc. owes__
table | Margin | Turnover | Multiplier | Return on equity
- @f1 Panda Industries | 10% | × 1.0 | × ((@f1b=black 2.0)) | ((@f1c=black 20%))
- @f2 Polar Inc. | 4% | × 2.5 | × ((@f2b 4.0)) | ((@f2c 40%))
text @f3 Return on assets: __@f3b 10% for both__
--- @bb
# What if Panda Industries __@ti3 borrows, too__?
[left 38]
image guitar-shares 1:1 w=500
[right]
list plain
- @k1 It borrows __@k1b $500,000__
- @k2 With that cash, // it __@k2b buys back shares__
- @k3 The guitars and the sales // __@k3b do not change__
--- @aft
# It did not sell __@ti4 one more guitar__
table Panda Industries | Before | After
- @m1 Average total assets | $2,000,000 | $2,000,000
- @m2 Average total equity | 1,000,000 | ((@m2b=black 500,000))
- @m3 Net income, before the new interest | 200,000 | 200,000
- (total) @m4 Return on equity | ((@m4b=black 20%)) | ((@m4c 40%))
```

Now for the owners. [e0] Return on equity [ti1] has three parts. [e1] [e1b] Net margin is how much the company keeps from each sale. [e2] [e2b] Asset turnover is how much it sells. [e3] And [e3b] the equity multiplier goes up with what it owes. [e4] Multiply the three, and you have the return. It's called [e4b] DuPont analysis. [tw] [f1] For Panda, that's 10%, times 1, [f1b] times 2, [f1c] or 20%. [f2] For Polar, it's 4%, times 2.5, [f2b] times 4, [f2c] or 40%. That's twice as much. But remember, [f3] the return on assets was [f3b] the same. So the whole difference is [ti2] what Polar owes. [bb] You can see it if Panda [ti3] borrows, too. [k1] Say that it borrows [k1b] $500,000, [k2] and buys back [k2b] its own shares. [k3] The guitars and the sales [k3b] don't change. [aft] [m1] The assets are the same, because the bank's cash came in, and went right out again to the owners who sold. [m2] But the equity is [m2b] only half as big. [m3] So before the new interest, [m4] the return goes from [m4b] 20% to [m4c] 40%. And Panda didn't sell [ti4] one more guitar.

## Can it carry the debt (interest)

```screen
# Owners get paid __@ti1=yellow* after the interest__
[left 38]
image banker 1:1 w=500
[right]
list numbers
- @h1 __@h1b Lenders__ get their interest
- @h2 __@h2b The government__ gets its tax
- @h3 __@h3b Owners__ get what is left
--- @tie
# How many times could it __@ti4 pay its interest__?
table | Panda Industries | Polar Inc.
- @i1 Net income | $200,000 | $200,000
- @i2 Add income tax | 70,000 | 70,000
- @i3 Add interest | 30,000 | ((@i3b=black 90,000))
- (total) @i4 EBIT ;; Earnings before interest and taxes | __@i4b $300,000__ | __@i4c $360,000__
- @i5 Times interest earned ;; EBIT ÷ interest | ((@i5b 10.0)) | ((@i5c=black 4.0))
--- @bad
# If a bad year __@ti2 cuts EBIT in half__
columns h=400 lines=1
- (legend) green Times interest earned, before
- (legend) gray After
- @j1 Panda Industries | 10.0 | ((@j1b=black 5.0))
- @j2 Polar Inc. | 4.0 | ((@j2b=yellow 2.0))
text @j3 EBIT is not __@j3b=yellow net income__
--- @ebb
# EBITDA adds back __@ti5 two more costs__
bridge h=350 $
- @ebb+0.3 (start) Polar Inc.'s // net income | 200,000
- @l5 Tax and // interest | +160,000
- @l3 __@l3b Depreciation and // amortization__ | +40,000
- @l6 (total) EBITDA | 400,000
text @l7 It is __@l7b=yellow not a GAAP number__
text @l8 Polar Inc. and Panda Industries __@l8b have the same EBITDA__
--- @ebd
# Lenders often __@ti3 set a limit__
stack max=4 Panda Industries: $600,000 of debt ÷ $400,000
- @l1 green 1.5 __@l1b 1.5__
- (mark) @lm 3 Limit: 3.0
stack max=4 Polar Inc.: $1,200,000 of debt ÷ $400,000
- @l2 gray 3 __@l2b=yellow 3.0__
- (mark) @lm 3 Limit: 3.0
text @l4 Year-end debt ÷ EBITDA. Here, debt is only what __@l4b* it pays interest on__
--- @risk
# More return, __@ti6=yellow* and more risk__
table | Panda Industries | Polar Inc.
- @n1 Return on equity | 20% | __@n1b 40%__
- @n2 Times interest earned | 10.0 | __@n2b=yellow 4.0__
- @n3 Debt-to-EBITDA | 1.5 | __@n3b=yellow 3.0__
```

So is Polar the better one, with twice the return? Its owners get paid last, [ti1] after the interest. [h1] First come [h1b] the lenders, [h2] then [h2b] the government, [h3] and [h3b] the owners get what's left. [tie] So can each company pay [ti4] its interest? [i1] Start with net income, and add back [i2] the income tax [i3] and the interest. Polar owes more, so it pays more: [i3b] $90,000. [i4] That gives you EBIT, earnings before interest and taxes. [i4b] [i4c] Divide it by the interest, [i5] and you get times interest earned. Panda could pay its interest [i5b] ten times, and Polar [i5c] four. [bad] So what if a bad year [ti2] cuts EBIT in half? [j1] Then Panda is at [j1b] five, [j2] but Polar is at [j2b] two. [j3] On the exam, a common mistake is to divide [j3b] net income by the interest. [ebb] Lenders also use EBITDA, which adds back [ti5] two more costs. For Polar, start with net income, [l5] add the tax and the interest, and that's EBIT again. [l3] Then add [l3b] depreciation and amortization, [l6] and you have $400,000. [l7] It's [l7b] not a GAAP number, but it's close to the cash that operations earn before interest and tax. [l8] Panda has more depreciation, so its EBITDA is [l8b] the same. [ebd] Now compare the debt with it. Lenders often [ti3] set a limit for that. [l4] And here, debt means only what [l4b] the company pays interest on, including the part that's due within a year. [l1] For Panda, debt to EBITDA is [l1b] 1.5. [l2] For Polar, it's [l2b] 3. [lm] So if the limit in its loan agreement is 3, it has no room to borrow more. [risk] So who's better? [n1] Polar's owners earn [n1b] twice as much, [n2] but it could pay its interest only [n2b] four times, [n3] and it owes [n3b] three years of EBITDA. More return, [ti6] and more risk.

## When a ratio stops working (negative)

```screen
# At Starbucks, equity __@ti1=yellow* is below zero__
logo starbucks
stack max=36.1 Assets: __@q1b $28.4 billion__
- @q1 green 28.4
stack max=36.1 Liabilities: __@q2b $36.1 billion__
- @q2 gray 36.1 With __@q4 store leases__, for example
text @q3 Equity: about __@q3b=yellow minus $7.7 billion__
small Starbucks, Form 10-K for the year ended September 27, 2026
--- @use
# So which ratios __@ti2 still work__?
logo starbucks
[left 38]
image cafe 1:1 w=480
[right]
list plain
- (x@w1) Return on equity
- (x@w2) Debt-to-equity
- (v@w3) Debt-to-assets: __@w3b about 1.27__
text @w4 It still __@w4b* earned $2.5 billion__ that year
small Rounded, from Starbucks' Form 10-K. // We worked out the 1.27.
```

What if the owners' part gets smaller and smaller? Look at Starbucks. In September 2026, [q1] it had [q1b] $28.4 billion of assets, [q2] and [q2b] $36.1 billion of liabilities. [q3] So its equity was [ti1] below zero, by [q3b] about $7.7 billion. Those liabilities aren't all loans. They include [q4] store leases, for example. [use] But if you divide by a number below zero, the answer means nothing. So which ratios [ti2] still work? [w1] Not return on equity, [w2] and not debt-to-equity. [w3] But debt-to-assets does. We worked it out, and it's [w3b] about 1.27. Does that mean the company was losing money? No. [w4] It [w4b] earned about $2.5 billion that year.

## What a lease does (leases)

```screen
# Panda Industries __@ti1 leases a workshop__
[left 38]
image bigger-workshop 1:1 w=500
[right]
big A five-year lease
list plain
- @u1 Right-of-use asset: __@u1b + $500,000__
- @u2 Lease liability: __@u2b + $500,000__
--- @aa
# It looks __@ti2=yellow* more in debt__
table Panda Industries | Before | After
- @v1 Total assets | $2,000,000 | $2,500,000
- @v2 Total liabilities | 1,000,000 | 1,500,000
- @v3 Debt-to-assets | ((@v3b=black 0.50)) | ((@v3c 0.60))
- @v4 Debt-to-equity | ((@v4b=black 1.0)) | ((@v4c 1.5))
text @v5 The current ratio __@v5b=yellow falls__, too
--- @fo
# EBITDA depends on __@ti3 the kind of lease__
buckets h=60
- @x1 Finance lease
  - @x2 __@x2b Amortization__ and __@x2c interest__
  - @x3 Both are added back
  - @x4 EBITDA: __@x4+0.3* $400,000__
- @y1 Operating lease
  - @y2 One __@y2b lease cost__, // about $115,000 a year
  - @y3 It is __@y3b=yellow not added back__
  - @y4 EBITDA: __@y4+0.3=yellow* $285,000__
```

Leases move these ratios, too. Say that Panda [ti1] leases a bigger workshop, for five years. [u1] It records a right-of-use asset [u1b] of $500,000, [u2] and a lease liability [u2b] of the same amount. [aa] [v1] Assets go up, [v2] and liabilities go up. The equity stays the same, so Panda looks [ti2] more in debt. [v3] Debt-to-assets goes [v3b] from 0.50 [v3c] to 0.60, [v4] and debt-to-equity [v4b] from 1 [v4c] to 1.5. [v5] The current ratio [v5b] falls, too, because a part of the liability is due within a year, and the asset isn't current. [fo] What about EBITDA? [ti3] That depends on the kind of lease. Say that nothing else changes. [x1] A finance lease has [x2] [x2b] amortization and [x2c] interest. [x3] You add both of them back, [x4] so EBITDA doesn't change. [y1] An operating lease has [y2] one [y2b] lease cost, here about $115,000 a year. [y3] That's [y3b] not added back, [y4] so EBITDA falls to $285,000.

## What the market says (market)

```screen
# One share of Polar Inc. __@ti1 costs $32__
[left 38]
image share-price 1:1 w=480
[right]
list plain
- @z1 It earned __@z1b $2.00__ a share
- @z5 Price ÷ earnings per share // = $32 ÷ $2.00 = __@z5b* 16 times__
- @z6 This is the price-to-earnings ratio, // or __@z6b P/E__
--- @div
# It paid out __@ti3 a part of its earnings__
stack max=200 Earnings per share: $2.00
- @z2 green 80 __@z2b $0.80__ ;; Dividends
- @z7 (hatch) 120 $1.20 ;; It kept this
list plain
- @z3 Payout: $0.80 ÷ $2.00 = __@z3b 40%__ of the earnings
- @z4 Yield: $0.80 ÷ $32 = __@z4b 2.5%__ of the price
--- @pf
# Preferred stock __@ti2 is paid first__
table If $100,000 of Polar Inc.'s equity were 8% preferred stock | Amount
- @pp1 Net income | $200,000
- @pp2 Less preferred dividends | __@pp2b (8,000)__
- (total) @pp3 Left for common shareholders | $192,000
- @pp4 Average common equity | ((@pp4b=black $400,000))
- (total) @pp5 Return on common equity | ((@pp5b 48%))
--- @wh
# Which dividends __@ti4 come off__?
[left 38]
image coins 1:1 w=460
[right]
list
- (v@pp6) Preferred dividends // __@pp6b They go to somebody else__
- (x@pp7) Common dividends // __@pp7b=yellow They go to the same owners__
```

Last, some investors start with the price. One share of Polar [ti1] costs $32. [z1] It earned [z1b] $2 a share, [z5] so investors pay [z5b] 16 times its earnings. [z6] That's the price-to-earnings ratio, or [z6b] {P/E|P E}. A high one usually means that they expect growth. [div] Polar also paid [ti3] a part of its earnings to them, [z2] a dividend of [z2b] 80 cents, [z7] and kept the rest. [z3] Compare that with the earnings, and the payout ratio is [z3b] 40%. [z4] Compare it with the price, and the dividend yield is [z4b] 2.5%. [pf] And if a company has preferred stock, [ti2] that's paid first. Say that $100,000 of Polar's equity is 8% preferred stock. [pp1] From net income, [pp2] take off [pp2b] $8,000 of preferred dividends, [pp3] and divide what's left [pp4] by the common equity, [pp4b] $400,000. [pp5] The return on common equity is [pp5b] 48%. [wh] So which dividends [ti4] come off? [pp6] The preferred ones, because [pp6b] they go to somebody else. [pp7] But not the common ones. [pp7b] They go to the same owners whose return you're measuring.

## The whole thing on one screen (recap)

```screen
# Ask __@ti1 where the return comes from__
recap
- @rr1 :guitar: Net margin | @rr1b __@rr1c* What is left__ of each sale
- @rr2 :store: Return on assets | @rr2b __@rr2c* Margin × turnover__
- @rr3 :network: Return on equity | @rr3b Then × __@rr3c* the equity multiplier__
- @rr4 :percent: Times interest earned | @rr4b __@rr4c* EBIT__ ÷ interest
- @rr5 :key-round: A new lease | @rr5b Looks like __@rr5c* more debt__
- @rr6 :award: Preferred stock | @rr6b Its dividends __@rr6c* come off first__
```

Here's the whole thing. [rr1] Net margin is [rr1b] [rr1c] what's left of each sale. [rr2] Multiply it by asset turnover, [rr2b] [rr2c] and you have the return on assets. [rr3] Multiply that by [rr3b] [rr3c] the equity multiplier, and you have the return on equity. [rr4] For times interest earned, [rr4b] use [rr4c] EBIT, not net income. [rr5] A new lease [rr5b] looks like [rr5c] more debt. [rr6] And preferred dividends [rr6b] [rr6c] come off first. So when a return is high, ask [ti1] where it comes from.

## Where to go next (outro)

[links] So Polar earns twice as much for its owners, but on their assets, both companies earn the same 10%. [next] In the next video, we'll compare a budget with what really happened, and then use all of these ratios on one company.
