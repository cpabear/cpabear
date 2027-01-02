---
number: 16.8
title: Budget variances, // and a full ratio analysis
subtitle: Sales beat the plan, so why did income miss it?
bear: graduate
voice: Tegan
spoken: shine
links: Financial Ratio Analysis: the chapter, practice questions, and a simulation
---

## The plan, and what happened (hook)

```screen
# A budget is __@ti1 a plan__
[left 38]
image telescope 1:1 w=520
[right]
list plain
- @bu The budget: __@bu2 what it plans to earn__
- @ac The actual result: __@ac2 what it earned__
- @va The difference: __@va2* a variance__
--- @nf
# Netflix __@ti2=yellow* missed its own forecast__
logo netflix
columns h=400 $ lines=1
- @nf1 gray Forecast | ((@nf2=black $3.63 billion))
- @nf3 green Actual | ((@nf4 $3.25 billion))
small Operating income, July to September 2025, from Netflix's letters to shareholders
--- @rv
# But its revenue was __@ti3* almost as planned__
logo netflix
stack max=11.53 Forecast revenue: __@rv1 $11.53 billion__
- @rv+0.4 gray 11.53
stack max=11.53 Actual revenue: __@rv2 $11.51 billion__
- @rv2-0.2 green 11.51
text @rv3 So __@rv4=yellow where did the money go__?
```

A budget is [ti1] a plan. [bu] It says what a company [bu2] plans to earn. [ac] At the end of the year, you can see [ac2] what it really earned, [va] and the difference is called [va2] a variance. [nf] Big companies have them, too. In July 2025, [nf1] Netflix expected about [nf2] $3.63 billion of operating income for the three months to September. [nf3] It got about [nf4] $3.25 billion, so it [ti2] missed its own forecast. [rv] But its revenue was [ti3] almost what it had planned: [rv1] $11.53 billion in the forecast, [rv2] and $11.51 billion in the end. [rv3] So [rv4] where did the money go? You'll see in a few minutes. [title] In this video, we'll follow one company. We'll [sides] compare its year with the budget, [bridge planned] find out where its income went, and see [volume] why some of that is normal, and [careful] what a variance can't tell you. Then we'll [bills returns] use the ratios from the last two videos, and [tell] put it all in one short report.

## Good for income, or bad for it? (sides)

```screen
# It rained __@ti1 more than usual__
[left 38]
image wet-street 1:1 w=500
[right]
big Grizzly Inc. makes umbrellas
list plain
- @sa It planned to sell __@sa1 $1,000,000__
- @sb It sold __@sb1* $1,100,000__
--- @ru
# Ask what it did __@ti2* to income__
table The actual number is | Above the budget | Below the budget
- @r1 Revenue | @r1a! __@r1a+0.2 Favorable__ | @r1b! __@r1b+0.2=yellow Unfavorable__
- @r2 A cost | @r2a! __@r2a+0.2=yellow Unfavorable__ | @r2b! __@r2b+0.2 Favorable__
text @r3 You will see __@r3b F for favorable__, and __@r3c=yellow U for unfavorable__
--- @yr
# So how was __@ti3 the whole year__?
table Grizzly Inc., Year 2 | Budget | Actual | Variance
- @t1 Sales | $1,000,000 | $1,100,000 | @t1b! __@t1b+0.2 $100,000 F__
- @t2 Cost of goods sold | 600,000 | 715,000 | @t2b! __@t2b+0.2=yellow 115,000 U__
- @t3 Advertising | 60,000 | 40,000 | @t3b! __@t3b+0.2 20,000 F__
- @t4 Other expenses | 190,000 | 215,000 | @t4b! __@t4b+0.2=yellow 25,000 U__
- (total) @t5 Operating income | $150,000 | $130,000 | @t5b! ((@t5b+0.2=black $20,000 U))
```

Grizzly Inc. makes umbrellas, and this year, it rained [ti1] more than usual. [sa] It planned to sell [sa1] $1,000,000 of them, [sb] and it sold [sb1] $1,100,000. That sounds like a good year. For every variance, [ru] ask what it did [ti2] to income. [r1] If revenue is above the budget, income is higher, [r1a] so that's favorable. [r1b] If it's below, that's unfavorable. [r2] For a cost, it's the other way around. [r2a] Above the budget is unfavorable, [r2b] and below it is favorable. [r3] You'll see them written as [r3b] F and [r3c] U. [yr] So how was [ti3] the whole year? [t1] Sales were $100,000 over, [t1b] and that's favorable. [t2] The cost of goods sold was $115,000 over, too, but that's a cost, so it's [t2b] unfavorable. [t3] Advertising was $20,000 under, [t3b] favorable, [t4] and the other expenses were $25,000 over, [t4b] unfavorable. [t5] So operating income should have been $150,000, and it was $130,000. [t5b] It missed the plan by $20,000, even with the extra sales.

## From the plan to the result (bridge)

```screen
# The extra sales __@ti1 did not cover the extra costs__
bridge h=440 $
- @b0 (start) Budget | 150,000
- @b1 Sales | __@b1b +100,000__
- @b2 Cost of // goods sold | __@b2b=yellow -115,000__
- @b3 Advertising | +20,000
- @b4 Other // expenses | -25,000
- @b5 (total) Actual | ((@b5b 130,000))
--- @net
# Don't add them up __@ti2=yellow* too soon__
table Grizzly Inc. | Budget | Actual | Variance
- @n1 Advertising | $60,000 | $40,000 | $20,000 F
- @n2 Other expenses | 190,000 | 215,000 | 25,000 U
- (total) @n3 Together | $250,000 | $255,000 | ((@n3b=black $5,000 U))
text @n4 The $5,000 __@n4b=yellow hides a problem of $25,000__
```

You can draw that as a walk from the plan to the result. [b0] Start with the budget, $150,000. [b1] The extra sales take it [b1b] up by $100,000. [b2] The cost of goods sold takes it [b2b] down by $115,000, so [ti1] the extra sales didn't even cover it. [b3] The advertising gives back $20,000, [b4] the other expenses take away $25,000, [b5] and you land on [b5b] $130,000. [net] But don't add things up [ti2] too soon. [n1] Say that a manager puts the advertising [n2] and the other expenses on one line. [n3] Together, they're only [n3b] $5,000 over the budget, and that looks fine. [n4] But the good one [n4b] hides a problem of $25,000. That's why you look at each line.

## One cost that nobody planned (planned)

```screen
# Netflix's income __@ti1 fell short in one place__
logo netflix
bridge h=420 $
- @w0 (start) Forecast | 3.63
- @w1 Brazil, // about | __@w1b=yellow -0.62__
- @w2 Everything // else, about | __@w2b +0.24__
- @w3 (total) Actual | 3.25
small Operating income, in billions, from Netflix's letters. We worked out "everything else".
--- @qt
# Without it, Netflix __@ti2 would have beaten its forecast__
logo netflix
[left 38]
image movie-night 1:1 w=480
[right]
big @qt1 "Absent this expense, // __@qt2=line we would have exceeded__ // our Q3'25 operating margin forecast."
small Netflix, letter to shareholders, October 21, 2025
text @qt3 One total, __@qt4* two different stories__
```

So what happened at Netflix? Do the same walk. [w0] Start with the forecast. [w1] There was a tax dispute in Brazil, and it cost [w1b] about $0.62 billion. That wasn't in the forecast. [w2] Everything else together was [w2b] about $0.24 billion better than planned. We worked that part out. [w3] So Netflix's income [ti1] fell short in one place, [qt] and Netflix says so itself. [qt1] Without this expense, it [ti2] [qt2] would have done better than its forecast for the operating margin. [qt3] One total hid [qt4] two very different stories, and the walk shows you both.

## More sales cost more (volume)

```screen
# Costs went up __@ti5=yellow* faster than sales__
columns h=400 lines=1
- (legend) green Grizzly Inc., over the budget by about
- @pc1 Sales | ((@pc1b=black 10%))
- @pc2 Cost of goods sold | ((@pc2b 19%))
--- @more
# More umbrellas __@ti1 cost more to make__
[left 38]
image umbrella-bench 1:1 w=500
[right]
list plain
- @c0 Goods cost __@c0b $115,000__ more than planned
- @c1 In the budget, goods cost // __@c1b 60 cents__ for each $1 of sales
- @c2 It sold __@c2b $100,000__ more than planned
- @c3 $100,000 × 60% = __@c3b* $60,000__
--- @sp
# About half of it __@ti2 is normal__
stack max=115 Cost of goods sold: $115,000 over
- @d1 gray 60 __@d1b $60,000__ ;; Comes with the extra sales
- @d2 green 55 __@d2b=yellow $55,000__ ;; Still to explain
text @d3 Look for the reason __@d3b* in the second part__
--- @gm
# Each sale __@ti3=yellow* left less__
columns h=400 lines=1
- (legend) green Gross margin
- @g1 Budget | ((@g1b=black 40%))
- @g2 Actual | ((@g2b 35%))
text @g3 On $1,100,000 of sales, 5% is __@g3b $55,000__
--- @dry
# Favorable is __@ti4=yellow* not always good__
[left 38]
image dry-day 1:1 w=500
[right]
list plain
- @y1 Say that it sold only $900,000
- @y2 The goods cost $540,000, // so the variance is __@y2b $60,000 F__
- @y3 But only because // __@y3b=yellow it sold fewer umbrellas__
```

Back to Grizzly. [pc1] Its sales were [pc1b] 10% over the budget, [pc2] but its cost of goods sold was [pc2b] about 19% over. So the costs went up [ti5] faster than the sales. [more] Now, [c0] is all of that [c0b] $115,000 bad news? No, because more umbrellas [ti1] cost more to make. [c1] In the budget, the goods cost [c1b] 60 cents for each dollar of sales. [c2] Grizzly sold [c2b] $100,000 more than it planned, [c3] so you'd expect [c3b] $60,000 of extra cost. [sp] [d1] That part comes with [d1b] the extra sales, so about half of it [ti2] is normal. [d2] The other [d2b] $55,000 isn't. The extra sales don't explain it, [d3] so that's [d3b] where you look for a reason. [gm] You can see it in the gross margin, too. [g1] The plan was [g1b] 40%, [g2] and Grizzly got [g2b] 35%, so each sale [ti3] left less profit. [g3] And 5% of the actual sales is that [g3b] $55,000 again. [dry] Now turn it around. [y1] Say that the summer is dry, and it sells only $900,000. [y2] Then the goods cost $540,000, and the variance is [y2b] $60,000, favorable. [ti4] Is that good? No. [y3] It's only because [y3b] it sold fewer umbrellas.

## What a variance can't tell you (careful)

```screen
# Less advertising: __@ti1 good, or bad__?
[left 38]
image megaphone 1:1 w=460
[right]
big Grizzly Inc. saved $20,000
list plain
- @a1 It can be __@a1b good work__
- @a2 Or it can __@a2b=yellow cost sales next year__
--- @bd
# Was it __@ti2 a good plan__?
[left 38]
image low-hurdle 1:1 w=500
[right]
list plain
- @e1 If the budget is too easy, // __@e1b=yellow anybody can beat it__
- @e2 If nobody can reach it, // __@e2b=yellow every variance looks bad__
--- @on
# One year is __@ti3=yellow* not a trend__
[left 38]
image calendar 1:1 w=460
[right]
text @o1 This year, it rained a lot
big @o2 A variance tells you __@o2b* where to look__. // It does not tell you __@o2c=yellow why__.
```

So be careful with these words. Grizzly spent $20,000 less on advertising, and that's favorable. But [ti1] is it good? [a1] Maybe somebody [a1b] did good work, [a2] and maybe it'll [a2b] cost sales next year. The variance can't tell you. [bd] And was it [ti2] a good plan in the first place? [e1] If a budget is too easy, [e1b] anybody can beat it. [e2] And if nobody can reach it, [e2b] every variance looks bad. [on] Also, one year is [ti3] not a trend. [o1] This year, it rained a lot, and next year, it may not. [o2] So a variance tells you [o2b] where to look. It doesn't tell you [o2c] why.

## Can it pay its bills? (bills)

```screen
# The ratios use __@ti1 the balance sheet, too__
statement Grizzly Inc. ;; December 31 | Year 2 | Year 1
- @f1 Cash | ((@f1b=black $40,000)) | $60,000
- @f2 Net receivables | 100,000 | 90,000
- @f3 Inventory | ((@f3b=black 156,000)) | 130,000
- @f4 Prepaid expenses | 10,000 | 10,000
- (total) @f5 Current assets | $306,000 | $290,000
- (total) @f6 Current liabilities | $170,000 | $145,000
--- @qk
# Now it needs __@ti2=yellow* to sell umbrellas first__
table Grizzly Inc. | Year 1 | Year 2
- @h1 Current ratio ;; Year 2: $306,000 ÷ $170,000 | ((@h1b=black 2.00)) | ((@h1c 1.80))
- @h2 Quick ratio ;; Year 2: $140,000 ÷ $170,000 | ((@h2b=black 1.03)) | ((@h2c=yellow 0.82))
text @h3 The quick ratio leaves out __@h3b inventory and prepaid expenses__
--- @inv
# Its umbrellas __@ti3 wait longer__
[left 38]
image umbrella-stock 1:1 w=500
[right]
list plain
- @i1 $715,000 ÷ $143,000 of average // inventory = __@i1b 5.0 times__
- @i2 365 ÷ 5.0 = __@i2b* 73 days__
- @i3 Last year: __@i3b 61 days__
--- @sit
# Some of its cash __@ti4=yellow* is on the shelf__
stack max=143 Grizzly Inc., Year 2: average inventory of $143,000
- @j1 gray 119 __@j1b $119,000__ ;; Enough at last year's speed
- @j2 green 24 __@j2b $24,000__ ;; Extra
text @j3 $715,000 ÷ 6.0 times = __@j3b about $119,000__
```

So let's look closer, with the ratios. They use [ti1] the balance sheet, too. [f1] Grizzly's cash went down [f1b] to $40,000, [f2] [f3] and its inventory went up [f3b] to $156,000. [f4] [f5] Its current assets are $306,000, [f6] and its current liabilities are $170,000. [qk] [h1] So the current ratio went [h1b] from 2.00 [h1c] to 1.80. That's still fine. [h2] But the quick ratio [h3] leaves out [h3b] the inventory and the prepaid expenses, and it went [h2b] from 1.03 [h2c] to 0.82. Last year, Grizzly could cover its bills without selling anything. Now it [ti2] has to sell umbrellas first. [inv] And that's slower than before. [i1] The cost of goods sold over the average inventory is [i1b] five times a year, [i2] so umbrellas wait [i2b] 73 days. [i3] Last year, it was [i3b] about 61. Even in a rainy year, they [ti3] wait longer. [sit] What does that cost? [j3] Last year, inventory turned over 6 times. At that speed, [j3b] [j1] [j1b] about $119,000 of umbrellas would be enough. [j2] So about [j2b] $24,000 of its cash [ti4] is on the shelf, and not in the bank.

## Which part of the return moved? (returns)

```screen
# Return on equity __@ti1=yellow* went down__
columns h=420 lines=1
- (legend) green Grizzly Inc.'s return on equity
- @k1 Year 1 | ((@k1b=black 25%))
- @k2 Year 2 | ((@k2b 20%))
--- @lv
# Only one of the three __@ti2 changed__
table Grizzly Inc. | Year 1 | Year 2
- @l1 __@l6* Net margin__ ;; Year 2: $88,000 ÷ $1,100,000 of net sales | ((@l1b=black 10%)) | ((@l1c=yellow 8%))
- @l2 × Asset turnover ;; Year 2: $1,100,000 ÷ $880,000 of average assets | 1.25 | __@l2b 1.25__
- @l3 × Equity multiplier ;; Year 2: $880,000 ÷ $440,000 of average equity | 2.0 | __@l3b 2.0__
- (total) @l4 Return on equity | 25% | ((@l4b=black 20%))
--- @ti
# It can still __@ti3 pay its interest__
stack max=10 Grizzly Inc., Year 1: operating income ÷ interest
- @m1 gray 9.3 __@m1b 9.3__
stack max=10 Year 2: $130,000 ÷ $20,000
- @m2 green 6.5 __@m2b 6.5__
- (mark) @m4 6 At least 6.0
text @m5 With $10,000 less, it is __@m5b 6.0__: __@m3b=yellow less room__ for a bad year
```

And what about its owners? [k1] Their return on equity [ti1] went down, [k1b] from 25% [k2] to [k2b] 20%. Three things make that number, so which one [lv] [ti2] changed? [l1] The net margin was [l1b] 10%, and now it's [l1c] 8%. [l2] The asset turnover is [l2b] the same, 1.25. [l3] And the equity multiplier is [l3b] the same, 2. [l4] So the return went down [l4b] to 20% for one reason, [l6] the margin: each sale leaves less. Its sales and its debt aren't the problem. [ti] Can it still [ti3] pay its interest? Yes. [m1] Last year, it could pay it [m1b] 9.3 times, [m2] and now it's [m2b] 6.5. But say that its loan asks for [m4] at least 6. If its operating income falls by [m5] another $10,000, Grizzly is down [m5b] to 6. So there's [m3b] much less room for a bad year.

## What to tell the board (tell)

```screen
# Now __@ti1 put the clues together__
cards h=250
- @p1 ![trend] __@p1b Gross margin__ ;; 35%, not 40%
- @p2 ![umbrella-stock] __@p2b Inventory__ ;; 73 days, not 61
- @p3 ![signpost] __@p3b Asset turnover, // equity multiplier__ ;; No change
--- @rp
# Say __@ti2 what you know__
doc Report to the board ;; Grizzly Inc., Year 2
- @u1 Sales were $100,000 over the budget.
- @u2 Operating income was __@u2b $20,000 under it__.
- @u3 The goods cost __@u3b $55,000 more__ than the sales explain.
- @u4 Umbrellas wait __@u4b 12 days longer__.
--- @one
# Two reasons can __@ti5=yellow* look the same__
table One umbrella | Plan | Cost goes up | Price goes down
- @o3 Price | $20.00 | $20.00 | __@o3b=yellow $18.50__
- @o4 Cost | 12.00 | __@o4b=yellow 13.00__ | 12.00
- (total) @o5 Left | $8.00 | $7.00 | $6.50
- @o6 Gross margin | 40% | ((@o6b=black 35%)) | ((@o6c=black about 35%))
--- @dk
# And say __@ti3=yellow* what you don't know__
[left 38]
image magnifier 1:1 w=460
[right]
list plain
- @x1 Did it __@x1b lower its prices__?
- @x2 Or did cloth and work __@x2b cost more__?
- @x3 The ratios __@x3b=yellow cannot tell you__. Ask!
--- @ex
# Every reason needs __@ti4* a number__
table Somebody on the board says | Do the numbers show it?
- @ch1 Grizzly Inc. borrowed too much | @ch1b! __@ch1b+0.2=yellow No__ ;; The equity multiplier is still 2.0
- @ch2 Nobody wanted umbrellas | @ch2b! __@ch2b+0.2=yellow No__ ;; Sales were $100,000 over the plan
- @ch3 Each sale left less than planned | @ch3b! __@ch3b+0.2* Yes__ ;; The gross margin was 35%, not 40%
--- @ch
# Go __@ti6 in the same order__ every time
[left 38]
image board 1:1 w=500
[right]
list numbers
- @v1 Work out __@v1b the number__
- @v2 Say if it is __@v2b favorable__
- @v3 Give a reason __@v3b* that a number supports__
```

The board wants to know what happened, so [ti1] put the clues together. [p1] The [p1b] gross margin is 35%, not 40. [p2] The [p2b] inventory waits 73 days, not 61. [p3] And [p3b] the asset turnover and the equity multiplier didn't change. [rp] In your report, say [ti2] what you know. [u1] Sales beat the budget by $100,000, [u2] but operating income was [u2b] $20,000 under it. [u3] The goods cost [u3b] $55,000 more than the extra sales explain. [u4] And umbrellas wait [u4b] about 12 days longer. [one] But why? Look at one umbrella. [o3] In the plan, it sells for $20, [o4] and costs $12, [o5] so $8 are left, [o6] or 40%. If the cost goes up [o4b] to $13, the margin is [o6b] 35%. And if the price goes down [o3b] to $18.50, it's [o6c] about 35%, too. Two different reasons [ti5] look the same. [dk] So in your report, say [ti3] what you don't know. [x1] Did Grizzly [x1b] lower its prices, [x2] or did cloth and work [x2b] cost more? [x3] The ratios [x3b] can't tell you that, so somebody has to ask. [ex] The board has some ideas of its own. For each one, [ti4] look for a number. [ch1] Did Grizzly borrow too much? [ch1b] No, the equity multiplier is still 2. [ch2] Did nobody want umbrellas? [ch2b] No, sales were $100,000 over the plan. [ch3] Did each sale leave less than planned? [ch3b] Yes. The gross margin was 35%, not 40. [ch] So whenever you compare a plan with a result, [ti6] go in the same order. [v1] Work out [v1b] the number. [v2] Say if it's [v2b] favorable. [v3] Then give a reason, but only one [v3b] that a number supports.

## The whole thing on one screen (recap)

```screen
# Find where it changed, __@ti1 then ask why__
recap
- @z1 :umbrella: Favorable, or unfavorable | @z1b Did it make __@z1c* income higher__?
- @z2 :list: Each line | @z2b __@z2c* A total can hide__ a problem
- @z3 :factory: More sales | @z3b __@z3c* Some extra cost__ is normal
- @z4 :wallet: Quick ratio | @z4b Without __@z4c* selling goods__
- @z5 :network: Return on equity | @z5b Which of the __@z5c* three parts__ moved?
- @z6 :search: Your report | @z6b __@z6c* Only what the numbers show__
```

Here's the whole thing. [z1] A variance is favorable [z1b] if it made [z1c] income higher. [z2] Look at each line, because [z2b] [z2c] a total can hide a problem. [z3] When sales go up, [z3b] [z3c] some extra cost is normal. [z4] The quick ratio asks if a company can pay its bills [z4b] without [z4c] selling its goods. [z5] For return on equity, find out [z5b] which of [z5c] the three parts moved. [z6] And in your report, [z6b] [z6c] say only what the numbers show. First find where it changed, and [ti1] then ask why.

## Where to go next (outro)

[links] So Grizzly sold more than it planned, and it still earned less. Now you know how to find out where the money went. [next] In the next video, we'll go back to diluted earnings per share. One company has options, bonds, and preferred stock, all at the same time, and we'll take them in the right order.
