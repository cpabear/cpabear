---
number: 1.3
title: Return on equity went up. // Is that good news?
subtitle: Five numbers multiply into one, so find the one that moved
bear: trophy
voice: Brendon
spoken: shine
links: Financial Statement Analysis: the chapter, its practice questions, and simulations
---

## The best year yet (hook)

```screen
# __@ti1 Return on equity__: what the owners earn on their money
[left 38]
image cinema 1:1 w=480
[right]
eq @d0 Net income | @d0b ÷ Equity
list plain
- @d1 Cub Entertainment owns __@d1b movie theaters__
- @d2 Its president calls this __@d2b a record year__
--- @num
# So should a stockholder __@ti2 be happy__?
table Cub Entertainment | Last year | This year
- @roe Return on equity | __@roe1 18%__ | __@roe2 31.5%__
- @ni Net income | __@ni1 $360,000__ | __@ni2=yellow* $315,000__
text @how It earned less, and got __@how2 its best return ever__
```

[ti1] Return on equity tells you what the owners of a company earn on the money that they have in it. [d0] You take net income, [d0b] and divide it by equity. [d1] Now, here's Cub Entertainment, which owns [d1b] movie theaters. [d2] Its president has written to the stockholders, and calls this [d2b] a record year. [num] You own some of the stock, so should you [ti2] be happy? [roe] Last year, the return on equity was [roe1] 18%, and this year, it's [roe2] 31.5%. [ni] Then you see the next line. Net income was [ni1] $360,000, and now it's only [ni2] $315,000. [how] So Cub earned less, and it got [how2] its best return ever. How can that be? [title] In this video, we'll see [swap] what Cub did, and break its return [three] into three pieces, and then [five] into five. We'll find [moved] the pieces that moved, and see [works] when borrowing helps, and when it hurts. Then we'll look at [eps] earnings per share, and at [mcd] a real company whose return on equity means nothing at all.

## What Cub really did (swap)

```screen
# Cub Entertainment __@ti1 bought back its own stock__
[left 38]
image company-buys-its-shares 1:1 w=480
[right]
list plain
- @s1 The same __@s1b tickets and prices__
- @s2 A new loan: __@s2b* $1,000,000, at 6%__
- @s3 All of it went to __@s3b the stockholders__
--- @bal
# Borrowed money __@ti2 took the owners' place__
columns h=400 $ stacked
- (legend) green Equity
- (legend) gray Liabilities
- @b1 Before the loan | 2,000,000 | 2,000,000
- @b2 After the buyback | 1,000,000 | 3,000,000
text @b3 The assets are __@b3b $4,000,000__ both times
--- @fr
# The bottom of the fraction was __@ti3* cut in half__
table Return on equity | Last year | This year
- @f1 Net income | $360,000 | __@f1b $315,000__
- @f2 ÷ Average equity | 2,000,000 | __@f2b* 1,000,000__
- @f3 (total) Return on equity | __@f3a 18%__ | __@f3b 31.5%__
--- @av
# On the exam, use __@ti4* average equity__
table Equity | Beginning | Ending | Average
- @f4 Last year | $2,000,000 | $2,000,000 | __@f4b $2,000,000__
- @f5 This year | $1,000,000 | $1,000,000 | __@f5b $1,000,000__
text @f6 Cub Entertainment __@f6b pays out all of its income__ as dividends
```

Cub had [s1] the same theaters this year, and it sold [s1b] the same number of tickets, at the same prices. But on the first day of the year, [s2] it took a new loan. It borrowed [s2b] $1,000,000, at 6%. [s3] And it gave all of that money to [s3b] its stockholders, by [ti1] buying back its own stock. [bal] So look at the balance sheet. [b1] Before the loan, the owners had $2,000,000 in the company, and the other $2,000,000 was liabilities. [b2] Now the owners have $1,000,000, and the liabilities are $3,000,000. Borrowed money [ti2] took the owners' place. [b3] The assets are still [b3b] $4,000,000, because these are the same theaters. [fr] Return on equity is net income divided by average equity. [f1] Net income is down to [f1b] $315,000. [f2] But equity went from $2,000,000 [f2b] to $1,000,000. The bottom of the fraction was [ti3] cut in half, [f3] so the return went from [f3a] 18% [f3b] to 31.5%. [av] On the exam, use [ti4] average equity. That's the beginning balance plus the ending balance, divided by 2. [f6] Cub [f6b] pays out all of its income as dividends, so its equity doesn't move during the year. [f4] Last year, it averaged [f4b] $2,000,000. [f5] And this year, it was $1,000,000 from the first day to the last, [f5b] so that's the average.

## Three pieces (three)

```screen
# The __@ti1 DuPont model__ splits the return into pieces
table Piece | How to get it | Last year | This year
- @p1 Net profit margin | Net income ÷ revenue | __@p1a 7.2%__ | __@p1b=yellow 6.3%__
- @p2 Asset turnover | Revenue ÷ assets | __@p2a 1.25__ | __@p2b 1.25__
- @p3 Leverage | Assets ÷ equity | __@p3a 2.0__ | __@p3b* 4.0__
- @p4 (total) Return on equity | Multiply them | __@p4a 18%__ | __@p4b 31.5%__
text @rv Revenue: __@rvb $5,000,000__, both years
--- @de
# If you only know debt-to-equity, __@ti2* add 1__
table Cub Entertainment | Last year | This year
- @d1 Liabilities ÷ equity | __@d1a 1.0__ | __@d1b 3.0__
- @d2 Equity ÷ equity | 1.0 | 1.0
- @d3 (total) Assets ÷ equity | __@d3a 2.0__ | __@d3b 4.0__
```

To find out why, take the return apart. The tool for that is [ti1] the DuPont model. It has three pieces, and when you multiply them, you get the return on equity. [p1] The first is the net profit margin. Cub has [rv] [rvb] $5,000,000 of revenue, so its margin went from [p1a] 7.2% down to [p1b] 6.3%. [p2] The second is asset turnover. Each dollar of assets brought in [p2a] $1.25 of revenue, [p2b] both years. [p3] The third is leverage, also called the equity multiplier. That's assets divided by equity. They were [p3a] 2 times equity, and now they're [p3b] 4 times. [p4] Multiply, and you get [p4a] 18%, [p4b] and 31.5%. [de] The exam may give you debt-to-equity instead. [d1] For Cub, that's [d1a] 1.0, and then [d1b] 3.0. [d2] Assets are liabilities plus equity, so [ti2] add 1, [d3] and you have the leverage, [d3a] 2.0 [d3b] and 4.0.

## Five pieces (five)

```screen
# The margin fell. Did __@ti1 the theaters__ get worse?
bridge h=400 $
- @i1 (start) Operating // income | 600000
- @i2 Interest | -120000
- @i3 Taxes | -120000
- @i4 (total) Net income // last year | 360000
text @i5 The margin mixes __@i5b three different things__
--- @fiv
# So __@ti2 split the margin__ into three pieces
table Last year | Divide | Result
- @q1 Tax burden: what is left after taxes | __@q1a $360,000 ÷ $480,000__ | __@q1b 0.75__
- @q2 Interest burden: what is left after interest | __@q2a $480,000 ÷ $600,000__ | __@q2b 0.80__
- @q3 Operating margin: what the theaters earn | __@q3a $600,000 ÷ $5,000,000__ | __@q3b 12%__
- @q4 (total) Net profit margin | Multiply them | __@q4b 7.2%__
--- @all
# With the other two, that makes __@ti3* five pieces__
cards h=150 join=×
- @z1 __@z1b 0.75__ ;; Tax burden
- @z2 __@z2b 0.80__ ;; Interest burden
- @z3 __@z3b 12%__ ;; Operating margin
- @z4 __@z4b 1.25__ ;; Asset turnover
- @z5 __@z5b 2.0__ ;; Leverage
big @z6 Return on equity: __@z6b* 18%__
```

But the margin fell. So did [ti1] the theaters get worse? You can't tell yet, and here's why. [i1] Last year, Cub had $600,000 of operating income. [i2] Then it paid $120,000 of interest, [i3] and $120,000 of taxes, [i4] and that left $360,000. [i5] So the margin mixes [i5b] three different things: running the theaters, paying lenders, and paying taxes. [fiv] The longer version of the model [ti2] splits that margin. [q1] The tax burden is the part that's left after taxes. Cub had $480,000 before tax, and kept [q1a] $360,000, [q1b] so that's 0.75. [q2] The interest burden is the part that's left after interest. That's [q2a] $480,000 out of $600,000, [q2b] or 0.80. Careful with those names. A higher number means that less went to taxes or to lenders. [q3] And the operating margin is what running the theaters earns. That's [q3a] $600,000 out of $5,000,000, [q3b] or 12%. [q4] Multiply the three, and you're back at [q4b] 7.2%. [all] Put the other two beside them, and you have [ti3] five pieces. [z1] [z1b] 0.75 after taxes, [z2] [z2b] 0.80 after interest, [z3] an operating margin of [z3b] 12%, [z4] a turnover of [z4b] 1.25, [z5] and leverage of [z5b] 2.0. [z6] Multiply all five, and it's still [z6b] 18%.

## Which one moved? (moved)

```screen
# Only __@ti0 the interest__ is different this year
table Cub Entertainment | Last year | This year
- @j1 Operating income | $600,000 | __@j1b $600,000__
- @j2 Interest | (120,000) | __@j2b=yellow (180,000)__
- @j3 Income before tax | $480,000 | __@j3b $420,000__
- @j4 Taxes, at 25% | (120,000) | __@j4b (105,000)__
- @j5 (total) Net income | $360,000 | __@j5b* $315,000__
--- @side
# The theaters did __@ti1 nothing new__
svg h=436
<path d="M0 331.5H1540" stroke="var(--text)" stroke-width="3" />
<g data-at="tax" data-fx="fade"><column x="10" y="200" width="86" height="130" class="gray" /><text x="53" y="184" text-anchor="middle">0.75</text><text x="106" y="386" text-anchor="middle" font-weight="500">Tax</text><text x="106" y="430" text-anchor="middle" font-weight="500">burden</text></g>
<g data-at="tax2" data-fx="fade"><column x="116" y="200" width="86" height="130" class="gray" /><text x="159" y="184" text-anchor="middle">0.75</text></g>
<text x="238" y="290" text-anchor="middle" class="ax">×</text>
<g data-at="int" data-fx="fade"><column x="274" y="200" width="86" height="130" class="gray" /><text x="317" y="184" text-anchor="middle">0.80</text><text x="370" y="386" text-anchor="middle" font-weight="500">Interest</text><text x="370" y="430" text-anchor="middle" font-weight="500">burden</text></g>
<g data-at="int2" data-fx="fade"><column x="380" y="216" width="86" height="114" class="green" /><text x="423" y="200" text-anchor="middle" font-weight="500" hl="int3">0.70</text></g>
<text x="502" y="290" text-anchor="middle" class="ax">×</text>
<g data-at="op" data-fx="fade"><column x="538" y="200" width="86" height="130" class="gray" /><text x="581" y="184" text-anchor="middle">12%</text><text x="634" y="386" text-anchor="middle" font-weight="500">Operating</text><text x="634" y="430" text-anchor="middle" font-weight="500">margin</text></g>
<g data-at="op2" data-fx="fade"><column x="644" y="200" width="86" height="130" class="gray" /><text x="687" y="184" text-anchor="middle">12%</text></g>
<text x="766" y="290" text-anchor="middle" class="ax">×</text>
<g data-at="turn" data-fx="fade"><column x="802" y="200" width="86" height="130" class="gray" /><text x="845" y="184" text-anchor="middle">1.25</text><text x="898" y="386" text-anchor="middle" font-weight="500">Asset</text><text x="898" y="430" text-anchor="middle" font-weight="500">turnover</text></g>
<g data-at="turn2" data-fx="fade"><column x="908" y="200" width="86" height="130" class="gray" /><text x="951" y="184" text-anchor="middle">1.25</text></g>
<text x="1030" y="290" text-anchor="middle" class="ax">×</text>
<g data-at="lev" data-fx="fade"><column x="1066" y="200" width="86" height="130" class="gray" /><text x="1109" y="184" text-anchor="middle">2.0</text><text x="1162" y="386" text-anchor="middle" font-weight="500">Leverage</text></g>
<g data-at="lev2" data-fx="fade"><column x="1172" y="70" width="86" height="260" class="green" /><text x="1215" y="54" text-anchor="middle" font-weight="500" hl="lev3">4.0</text></g>
<text x="1294" y="290" text-anchor="middle" class="ax">=</text>
<g data-at="roe" data-fx="fade"><column x="1330" y="200" width="86" height="130" class="gray" /><text x="1373" y="184" text-anchor="middle">18%</text><text x="1426" y="386" text-anchor="middle" font-weight="500">Return</text><text x="1426" y="430" text-anchor="middle" font-weight="500">on equity</text></g>
<g data-at="roe2" data-fx="fade"><column x="1436" y="102" width="86" height="228" class="green" /><text x="1479" y="86" text-anchor="middle" font-weight="500" hl="roe3">31.5%</text></g>
text @same Leverage doubled, and interest took back __@same2 only a little__
--- @mean
# The piece that moved __@ti2 tells you what happened__
buckets h=230
- @m1 ![projector] Margin or turnover
  - @m2 The company __@m2b runs better__, // or worse
- @m3 ![capital-mix-scale] Leverage went up
  - @m4 The owners take on // __@m4b=yellow* more risk__
```

Now look at this year. [j1] The theaters earned the same [j1b] $600,000. [j2] But with the new loan, [ti0] the interest is [j2b] $180,000. [j3] That leaves [j3b] $420,000 before tax. [j4] The tax rate is still 25%, so taxes are [j4b] $105,000, [j5] and net income is [j5b] $315,000. [side] So put the five pieces side by side. [tax] The tax burden [tax2] didn't change. [int] The interest burden did. Cub keeps less of its operating income, [int2] [int3] only 0.70. [op] The operating margin [op2] is the same 12%. [turn] Turnover [turn2] is the same, too. So the theaters did [ti1] nothing new. [lev] And then there's leverage. [lev2] It went from 2.0 [lev3] to 4.0. [roe] Multiply again, and 18% [roe2] becomes [roe3] 31.5%. [same] Leverage doubled the return, and the extra interest took back [same2] only a little. [mean] On the exam, that's what this model is for. The piece that moved [ti2] tells you what happened. [m1] If it's the margin or the turnover, [m2] the company is [m2b] run better, or worse. [m3] If leverage went up, [m4] the owners are taking on [m4b] more risk.

## When borrowing helps (works)

```screen
# It worked because __@ti1 the assets earn more__ than the loan costs
stack max=15 Cub Entertainment's assets: $600,000 on $4,000,000
- @e1 green 15 __@e1b $15__ ;; Earned on every $100, before interest
stack @cost max=15 The new loan: $60,000 on $1,000,000
- @c1 gray 6 __@c1b $6__ ;; Paid on every $100
text @c2 The owners keep __@c2b* the difference__
--- @bad
# In a bad year, __@ti2=yellow it works against them__
[left 36]
image rainy-lot 1:1 w=440
[right]
table A bad year | Old debt only | With the loan
- @w1 Operating income | $150,000 | $150,000
- @w2 Interest | (120,000) | __@w2b (180,000)__
- @w3 (total) Income before tax | __@w3a $30,000__ | __@w3b=yellow* ($30,000)__
text @w0 Assets now earn __@w0b $3.75 on every $100__
--- @cov
# Lenders watch this, too: __@ti3 times interest earned__
table Operating income ÷ interest | Times
- @v1 Last year: $600,000 ÷ $120,000 | __@v1b 5.0__
- @v2 This year: $600,000 ÷ $180,000 | __@v2b=yellow* 3.3__
text @v3 A lower number means __@v3b less room__ for a bad year
```

So why did the buyback raise the return at all? Compare two numbers. [e1] Before interest, Cub's assets earn $600,000 on $4,000,000. That's [e1b] $15 for every $100. [cost] The loan costs [c1] [c1b] $6 for every $100. So [ti1] the assets earn more than the loan costs, [c2] and the owners keep [c2b] the difference. [bad] But [ti2] it works against them, too. Say that fewer people go to the movies. [w1] Operating income drops to $150,000. [w0] That's only [w0b] $3.75 on every $100 of assets, and the loan still costs $6. [w2] With only the old debt, interest would be $120,000. Now it's [w2b] $180,000. [w3] So without the new loan, Cub would still make [w3a] $30,000 before tax. With it, the same bad year is [w3b] a loss of $30,000. [cov] Lenders watch for that with [ti3] times interest earned, which is operating income divided by interest. [v1] Last year, Cub earned its interest [v1b] 5 times. [v2] This year, it's [v2b] 3.3 times. [v3] The business is the same, but there's [v3b] less room for a bad year.

## And earnings per share? (eps)

```screen
# For earnings per share, __@ti1 the price matters__
[left 36]
image buy-back 1:1 w=440
[right]
table Price | $1,000,000 buys | Shares left
- @u0 Before | | __@u0b 120,000__
- @u1 $40 | __@u1b 25,000__ | __@u1c 95,000__
- @u2 $80 | __@u2b 12,500__ | __@u2c 107,500__
--- @ep
# The same buyback can __@ti3 raise it, or lower it__
table | Before | At $40 a share | At $80 a share
- @n1 Net income | $360,000 | __@n2 $315,000__ | __@n3 $315,000__
- @h1 ÷ Shares | __@h1b 120,000__ | __@h2 95,000__ | __@h3 107,500__
- @g1 (total) Earnings per share | __@g1b $3.00__ | __@g2 $3.32__ | __@g3=yellow* $2.93__
--- @yi
# Compare __@ti2 two percentages__ before the buyback
table Price of a share | The share earns | The loan costs | Earnings per share
- @y1 $40 | __@y1b 7.5%__ | __@y1c 4.5%__ | __@y1d Goes up__
- @y2 $80 | __@y2b 3.75%__ | __@y2c 4.5%__ | __@y2d=yellow* Goes down__
text @y3 After tax, 6% costs 6% × (1 - 25%) = __@y3b 4.5%__
```

What about earnings per share? With fewer shares, it can go up, too, but that depends on [ti1] the price. [u0] Before the buyback, Cub had [u0b] 120,000 shares. [u1] At $40 a share, $1,000,000 buys back [u1b] 25,000 of them, [u1c] and 95,000 are left. [u2] At $80, it buys back only [u2b] 12,500, [u2c] and 107,500 are left. [ep] Now divide. [n1] Before the buyback, $360,000 of net income [h1] over [h1b] 120,000 shares [g1] was [g1b] $3.00 a share. [n2] At $40, net income is lower, [h2] but so is the number of shares, [g2] and you get $3.32. [n3] At $80, net income is the same, [h3] but there are more shares left, [g3] and you get only $2.93. So the same buyback can [ti3] raise it, or lower it. [yi] You can see it coming, if you compare [ti2] two percentages. First, what the loan costs after tax. [y3] Interest is deductible, so a 6% loan costs [y3b] 4.5%. Then, divide earnings per share by the price. That's called the earnings yield. [y1] At $40, a share earns [y1b] 7.5%. [y1c] That's more than the loan costs, so earnings per share [y1d] goes up. [y2] At $80, it earns only [y2b] 3.75%. [y2c] That's less than the loan costs, so earnings per share [y2d] goes down.

## When it stops meaning anything (mcd)

```screen
# At the __@mc1 end of 2024__, equity was __@ti1=yellow below zero__
logo mcdonalds
stack max=77.4 Retained earnings, and everything else in equity
- @k1 green 66.8 __@k1b $66.8 billion__ ;; Profits kept in the company
- @k2 gray 6.7 __@k2b $6.7 billion__ ;; Everything else
stack @ts max=77.4 Treasury stock
- @k3 dark 77.4 __@k3b* $77.4 billion__ ;; Paid for its own shares
text @k4 Total equity: __@k4b=yellow* below zero, by $3.8 billion__
--- @neg
# When equity is tiny or negative, __@ti2 look elsewhere__
list
- (x@n5+0.6) @n5 Return on equity ;; A good profit gives you __@n5b=yellow a negative return__
- (v@n6+0.6) @n6 Return on assets
- (v@n7+0.6) @n7 Operating margin
```

If a company takes this far enough, the number stops meaning anything. Look at McDonald's, at the [mc1] end of 2024. [k1] It had [k1b] $66.8 billion of retained earnings, which are profits that it kept over the years. [k2] Everything else in equity added [k2b] almost $7 billion. [ts] But look at [k3] its treasury stock. It had paid [k3b] $77.4 billion for its own shares, and that comes off equity. [k4] So its total equity was [ti1] [k4b] below zero, by $3.8 billion. [neg] [n5] If you divide a good profit by a negative number, you get [n5b] a negative return, and that tells you nothing. So when equity is tiny, or negative, [ti2] look at something else, [n6] such as the return on assets, [n7] or the operating margin.

## Is it good news? (recap)

```screen
# When return on equity goes up, __@ti1 ask these__
recap
- @r1 :search: Which piece moved? | @r1b Margin and turnover // are __@r1c* the business__
- @r2 :layers: Was it leverage? | @r2b Then there is __@r2c* more risk__, too
- @r3 :scale: Why did it work? | @r3b Assets earned more // than __@r3c* the loan costs__
- @r4 :ticket: Earnings per share? | @r4b It depends on __@r4c* the price paid__
- @r5 :circle-minus: How much equity is left? | @r5b Near zero, __@r5c* look elsewhere__
```

So is Cub's record good news? When return on equity goes up, [ti1] ask five things. [r1] Which piece moved? [r1b] The margin and the turnover are about [r1c] the business. [r2] Was it leverage? [r2b] Then there's [r2c] more risk, too. [r3] Why did it work? [r3b] Because the assets earned more than [r3c] the loan costs, and that can change. [r4] What happened to earnings per share? [r4b] That depends on [r4c] the price paid. [r5] And how much equity is left? [r5b] When it's near zero, [r5c] look at something else.

## Where to go next (outro)

[links] So Cub's theaters had an ordinary year, and it was the loan that set the record. A higher return can come from a better business, or from a bigger loan, and now you can tell which. [next] In the next video, a manager turns down a project that would make the company richer, and the reason is how the company grades its managers.
