---
number: 8.6
title: Ratios that point to trouble, // at the start and at the end
subtitle: Three ratios, and the direction that each one moves
bear: chart
voice: Tegan
spoken: shine
links: Analytical Procedures: the chapter, practice questions, and simulations
---

## Two numbers, side by side (hook)

```screen
# One number says little. __@ti1 Two say more__.
[left 38]
image blender-shelf 1:1 w=480
[right]
logo sunbeam
big @sun Sunbeam ;; Blenders, toasters, and grills
text @sal Sales in 1997: __@sal+0.8 up 19%__
--- @rec
# Why did these grow __@ti2=yellow so much faster__?
logo sunbeam
columns h=400 % lines=1
- @rec-3 gray Sales | 19%
- @rec green What customers // owed it | ((@rec+1.4 38%))
- @inv green Its inventory | ((@inv+1.0 58%))
small @rec Growth in 1997 (ours), from Sunbeam Corporation's Form 10-K, filed March 6, 1998
--- @sec
# Later, 1997 __@ti3=yellow had to be corrected__
logo sunbeam
[left 38]
image fixed-report 1:1 w=470
[right]
text @sec Restated income was // "__@half=line approximately one-half of the amount__ // __@half+1.2=line previously reported__"
small @sec SEC order, May 15, 2001, settled without // admitting or denying the findings
text @cl The ratios could not prove it. // They could show __@cl2 where to look__.
```

One number from a company's books doesn't tell you much. [ti1] Put two of them side by side, in a ratio, and they can show you where the trouble might be. [sun] Take Sunbeam, which made blenders, toasters, and grills. [sal] In 1997, its sales went up by 19%. [rec] The amount that customers owed it went up by 38%. [inv] And its inventory went up by 58%. Those usually grow about as fast as sales do, so why did they grow [ti2] two and three times as fast? [sec] Later, [ti3] Sunbeam corrected its numbers for 1997. The SEC found that the new income was only [half] about half of what it had reported. [cl] The ratios couldn't prove that. But they could show you [cl2] where to look. [title] In this video, we do that for a company that makes winter coats. [twice] We look at the start of the audit, and at the end. [days margin turn] We learn three ratios, [push] and which way each mistake moves them. [months] Then we look at the sales by month, [test again] and find out what went wrong.

## Twice in every audit (twice)

```screen
# We look at the whole picture __@ti1 twice__
timeline 0..10 pad=200
- @plan 0.6 Planning ;; Where could it be wrong?
- @work span gray 1.8..8.2 The testing
- @over 9.4 The overall review ;; Does it all make sense?
text @req __@req+0.5 Required both times__. In between, it is __@opt=yellow optional__.
--- @far
# At the start, __@ti2 big numbers__ are enough
[left 38]
image telescope 1:1 w=480
[right]
list
- (v@f1) @f1 Totals for the year, // or for each quarter
- (v@f2) @f2 They tell us __@f2+0.5 where to look__
- (x@f3) @f3 They do not tell us // __@f3+0.6=yellow what is wrong__
```

There are [ti1] two times in every audit when we look at the whole picture. [plan] The first is when we plan. We ask, where could this be wrong? [work] Then we do our testing. [over] And near the end, we ask, does it all make sense now? [req] Analytical procedures are required both times. In between, when you're testing an account, [opt] they're optional. [far] At the start, you use [ti2] big numbers, [f1] like the totals for the year. They aren't precise, and that's fine. [f2] They only have to tell you where to look. [f3] They won't tell you what's wrong.

## Ratio 1: how long do customers take? (days)

```screen
# Our client sells __@ti1 winter coats__
[left 34]
image coat-rack 1:1 w=450
[right]
table tight Polar Inc. | Year 1 | Year 2
- @s1 Credit sales, __@s1+0.8 up 25%__ | $8,760,000 | $10,950,000
- @s2 Receivables, __@s2+2.2=yellow up 136%__ | 864,000 | 2,040,000
text @ask How long does __@ask+0.6 a customer take to pay__?
--- @day
# First, what does it sell __@ti4 in a day__?
table tight Polar Inc. | Year 1 | Year 2
- Credit sales | $8,760,000 | $10,950,000
- @day Days in a year | ÷ 365 | ÷ 365
- (total) @da1 Sales in a day | __@da1+1.2 $24,000__ | __@da2 $30,000__
--- @r
# __@ti2 68 days__ of sales are still unpaid
table tight Polar Inc. | Year 1 | Year 2
- @r Receivables, at year-end | $864,000 | $2,040,000
- @r+1.0 Sales in a day | $24,000 | $30,000
- (total) @y1 Days' sales in receivables | ((@y1+2.6=black 36 days)) | ((@y2+2.6 68 days))
blocks 70 ;; Day 1 | Day 70
- @y1+2.6 gray 36
- @y2+2.6 green 32
--- @mean
# It went up, and __@ti3=yellow nothing explains it__
cards h=250
- @m1 ![shrug] They will not pay ;; Is the amount __@m1b right__? // Valuation
- @m2 ![empty-hanger] They never bought it ;; Did the sale __@m2b happen__? // Existence, occurrence
text @same Same customers, and the same 30 days to pay
```

Our client is Polar, and it makes [ti1] winter coats. [s1] Its sales went up by 25%, to $10,950,000. [s2] But the amount that customers owe it went up by 136%. That's more than double. [ask] So how long do they take to pay? That's our first ratio, days' sales in receivables. [day] Take the credit sales, and divide them by 365. That's what Polar sells [ti4] in one day. [da1] In Year 1, it's $24,000. [da2] In Year 2, it's $30,000. [r] Now, how many days of sales are in the receivables? [y1] $864,000, at $24,000 a day, is 36 days. [y2] And $2,040,000, at $30,000 a day, is [ti2] 68 days. [mean] It's nearly twice as long, and [ti3] nothing explains it. [same] Polar has the same customers, and they still get 30 days to pay. So there are two things to worry about. [m1] Maybe some of them can't pay. Then is the amount [m1b] right? That's valuation. [m2] Or maybe some of them never bought anything. Then the sale never [m2b] happened, and the receivable doesn't exist.

## Ratio 2: how much is left? (margin)

```screen
# The same coat makes __@ti1=yellow more profit__
[left 34]
image sale-coat 1:1 w=440
[right]
stack max=100 Year 1: out of $100 of sales
- @c1 gray 60 $60 ;; Cost of the coats
- @m1 green 40 __@m1+0.5 $40__ ;; Gross profit
stack max=100 Year 2: out of $100 of sales
- @c2 gray 54 $54 ;; Cost of the coats
- @m2 green 46 __@m2+0.4 $46__ ;; Gross profit
text @nop __@nop+0.6=yellow* Same prices, same costs__
--- @fake
# A sale with no coat __@ti2=yellow has no cost__
table Polar Inc. | Sales | Cost
- @k1 A real sale | $200 | $120
- @k2 A sale that never happened | __@k2+0.8=yellow $200__ | __@k3=yellow $0__
text @k4 So the gross margin __@k4+0.4 goes up__
--- @fall
# It can __@ti3 fall__, too
columns h=300 % lines=1
- @fl1 gray Last year | 40%
- @fl2 green This year | ((@fl2 31%))
text @fl3 Other companies like it did not change
text @fl4 Look at the __@fl4+0.5* inventory__, and at __@fl5* revenue near year-end__
```

The second ratio is the gross margin. [c1] In Year 1, out of every $100 of sales, $60 paid for the coats, [m1] and $40 was left. That's 40%. [c2] In Year 2, [m2] it's 46%. That sounds like good news. But Polar has [nop] the same prices, and the same costs. So how does the same coat make [ti1] more profit? [fake] Think about a sale that never happened. [k1] When Polar really sells a coat, it records $200 of revenue, and $120 of cost. [k2] If somebody makes up a sale, there's $200 of revenue, [k3] but no coat left the building, so there may be [ti2] no cost. [k4] And the margin goes up. [fall] It can [ti3] fall, too. [fl1] Say that another client's margin [fl2] drops from 40% to 31%, [fl3] and other companies like it didn't change. [fl4] Then you look harder at its inventory, [fl5] and at which year its last sales belong in.

## Ratio 3: how fast does it sell? (turn)

```screen
# This one __@ti1 did not move__
table tight Polar Inc. | Year 1 | Year 2
- @t1 Cost of goods sold | $5,256,000 | $5,913,000
- @t2 Average inventory | 876,000 | 985,500
- (total) @t3 Inventory turnover | ((@t3+0.6=black 6 times)) | ((@t3+1.6=black 6 times))
text @clear So the warehouse is __@clear+0.6* not the first place__ to look
--- @old
# Extra stock would __@ti2=yellow push it down__
[left 38]
image dusty-coats 1:1 w=480
[right]
svg h=330
<g data-at="old"><text x="0" y="70">Cost of goods sold</text><path d="M0 104H420" stroke="var(--text)" stroke-width="4" /><text x="0" y="162" hl="o1">Average inventory</text></g>
<g data-at="o1"><pointer from="520 176" to="520 112" class="green" data-at="o1" /><text x="560" y="162">goes up</text></g>
<g data-at="o2"><text x="0" y="290" hl="o2+0.5=yellow*">So the turnover goes down</text></g>
```

The third one is inventory turnover. How many times a year does Polar sell all of its stock? [t1] Take the cost of goods sold, [t2] and divide it by the average inventory. [t3] It's 6 times, in both years, so [ti1] it didn't move. That's a clue, too. [clear] It says that the warehouse isn't the first place to look. [old] Say that Polar had a lot of old coats that nobody wants, still on the books at full cost. [o1] Then the inventory would be too high, and the cost of goods sold wouldn't change. [o2] So the turnover would [ti2] go down. And it didn't. So we start with the sales, and with the receivables.

## Which way does it push? (push)

```screen
# Fake sales push __@ti3=yellow the days up__
svg h=330
<g data-at="q0"><text x="560" y="70" text-anchor="middle" hl="q2=yellow">Receivables</text><path d="M330 104H790" stroke="var(--text)" stroke-width="4" /><text x="560" y="162" text-anchor="middle">Sales in a day</text></g>
<g data-at="q2"><pointer from="880 84" to="880 20" class="green" data-at="q2" /><text x="920" y="70">up by the whole sale</text></g>
<g data-at="q1"><text x="0" y="70" class="sm">A sale that</text><text x="0" y="114" class="sm" hl="q1+0.6=yellow">never happened</text></g>
<g data-at="q3"><text x="920" y="162">up by the sale ÷ 365</text></g>
<g data-at="q4"><text x="560" y="290" text-anchor="middle" hl="q4+0.6=yellow*">So the days go up</text></g>
--- @tab
# Each mistake pushes __@ti1 one of the two__
table If this happened | Days | Turnover | Assertion
- @p1 Sales that are not real | __@p1a=yellow Up__ | @p1a No change | __@n1 Occurrence, // existence__
- @p2 Customers who can't pay | __@p2a=yellow Up__ | @p2a No change | __@n2 Valuation__
- @p3 Old stock, not written down | @p3a No change | __@p3a=yellow Down__ | __@n3 Valuation__
- @p4 Stock, counted twice | @p4a No change | __@p4a=yellow Down__ | __@n4 Existence__
--- @sbm
# Now look __@ti2 at Sunbeam__ again
logo sunbeam
text @sb1 Days' sales in receivables
columns h=280 lines=1
- @sb1 gray 1996 | ((@sb1+2.0=black 79))
- @sb1b green 1997 | ((@sb1b+0.4 92))
text @sb2 In 1997 it reported a profit, but __@sb2b=yellow its operations used about $8 million of cash__
small @sb1 Days are ours. Sunbeam Corporation, Form 10-K for 1997
--- @sb3
# Does the reason __@ti5=yellow explain it all__?
logo sunbeam
[left 38]
image explains-books 1:1 w=480
[right]
text @sb3 Its reason: "__@sb3+1.4=line higher accounts__ // __@sb3+2.2=line receivable due to increased sales__"
table tight Sunbeam | 1997
- @sb4 Sales | __@sb4+0.4 Up 19%__
- @sb5 Receivables | __@sb5+0.4=yellow* Up 38%__
small @sb3 Sunbeam Corporation, Form 10-K for 1997
```

Which mistake moves which ratio? The exam likes to ask that. So take one at a time, and [q0] look at the two numbers in the ratio. [q1] Say that somebody makes up a credit sale. [q2] The whole sale is added to receivables, and nobody will ever pay it. [q3] But the sales in a day hardly change, because that one sale is spread over 365 days. [q4] So [ti3] the days go up. [tab] Now go through four mistakes. [p1] Credit sales that aren't real? [p1a] The days go up, [n1] and you worry about occurrence and existence. [p2] Real customers who can't pay? [p2a] The days go up again, [n2] but this time, it's valuation. [p3] Old stock that should have been written down? There's extra inventory, [p3a] so the turnover goes down. [n3] That's valuation, too. [p4] Stock that somebody counted twice? [p4a] That's extra inventory again, so the turnover goes down. [n4] And that's existence. So [ti1] each mistake points to one of these two ratios. [sbm] Now go [ti2] back to Sunbeam. [sb1] Its days' sales in receivables went from 79 in 1996, [sb1b] to 92 in 1997. That's our own math. [sb2] And in 1997, it reported a profit. That should bring in cash, [sb2b] but its operations used about $8 million of it. [sb3] What was the company's reason? Higher receivables, because of higher sales. [sb4] But sales were up by 19%, [sb5] and receivables were up by 38%. More sales [ti5] can explain only part of that, so you'd keep asking.

## Look at the sales by month (months)

```screen
# For revenue, we __@ti4 have to look closer__
[left 38]
image receipts 1:1 w=480
[right]
text @pre We already presume // __@pre2=yellow a risk of fraud__ in revenue
table tight Whose rules | When we plan
- @rul AICPA | Analytical procedures // on revenue
- @rul2 PCAOB | Much the same
small @rul AICPA: American Institute of CPAs. // PCAOB: Public Company // Accounting Oversight Board
--- @jul
# December looks __@ti1=yellow too good__
columns h=430 $ lines=1
- @jul gray September | 835,000
- @jul+0.2 gray October | 825,000
- @jul+0.4 gray November | 825,000
- @dec green December | ((@dec+0.8 1,875,000))
text @hid The year's total __@hid+0.5=yellow would hide it__
--- @cap
# Could it have made __@ti2 that many coats__?
[left 32]
image factory 1:1 w=420
[right]
stack max=54750 Its factory can make
- @make gray 50000 50,000 coats
stack max=54750 At $200 each, its sales are
- @sold green 50000 54,750 coats
- @sold (hatch) 4750 __@sold+1.4=yellow 4,750__
text @buy It buys no coats, and __@sto its stock did not go down__
--- @jan
# Do they __@ti3=yellow come back__ in January?
[left 38]
image coat-returns 1:1 w=500
[right]
list
- @jan1 A lot of returns // right after year-end
- @jan2 Maybe a __@jan2+0.5=yellow side agreement__ // let customers send them back
- (x@jan3) @jan3 Then they __@jan3+0.6=yellow may not be sales__ at all
```

For revenue, [ti4] we have to look closer. [pre] We already presume that there's [pre2] a risk of fraud in it. [rul] So when we plan, the AICPA's rules say that we have to use analytical procedures on revenue. [rul2] The PCAOB's rules are similar. [jul] So we look at Polar's sales by month. Most months are about $825,000. [dec] December is $1,875,000, and that looks [ti1] too good. [hid] You'd never see it in the total for the year. [cap] Here's another one. Could Polar have made [ti2] that many coats? [make] Its factory can make 50,000 a year. [sold] But at $200 each, its sales come to 54,750. [buy] It doesn't buy coats from anybody else, and [sto] its stock didn't go down. So where did the other 4,750 come from? [jan] And in January, do the coats [ti3] come back? [jan1] If a lot of them do, [jan2] maybe there was a side agreement that let customers return them. [jan3] Then December's sales may not be sales at all.

## From a clue to a test (test)

```screen
# A ratio is a clue, so __@ti1 we go and test__
svg h=360
<trail y="150" stops="k1 230, k2 790, k3 1350" />
<g data-at="k1"><icon name="search" x="230" y="44" size="56" /><text x="230" y="226" text-anchor="middle">The clue</text><text x="230" y="276" text-anchor="middle" class="sm">68 days, and a big December</text></g>
<g data-at="k2"><icon name="shield-alert" x="790" y="44" size="56" /><text x="790" y="226" text-anchor="middle">The risk</text><text x="790" y="276" text-anchor="middle" class="sm" hl="k2+0.8=yellow*">Are the sales real?</text></g>
<g data-at="k3"><icon name="clipboard-check" x="1350" y="44" size="56" /><text x="1350" y="226" text-anchor="middle">The tests</text><text x="1350" y="276" text-anchor="middle" class="sm" hl="k3+0.8*">Is it true?</text></g>
--- @hows
# We ask outside, and __@ti3 we look for proof__
cards h=260
- @hw1 ![postbox] Write to the customers ;; Do they __@hw1b owe it__?
- @hw2 ![delivery-truck] Go from each sale // to its shipping record ;; Did the coats __@hw2b leave__?
--- @find
# $1,095,000 of coats __@ti2=yellow never left__
[left 38]
image truck 1:1 w=480
[right]
list
- (x@f1) @f1 December sales with // __@f1+0.7=yellow no shipping records__
- (v@f2) @f2 So they come out // of __@f2+0.7 sales, and of receivables__
- (v@f3) @f3 And we do __@f3+0.3* more work on fraud__
```

Does any of this prove that something's wrong? No. [k1] A ratio is only a clue. [k2] It tells you which risk to worry about. For Polar, it's whether the sales are real. [k3] And then [ti1] you go and test that. [hows] How? [hw1] We write to the customers, and ask if [hw1b] they owe the money. [hw2] And we take each sale in the books, and [ti3] we look for its shipping record, to see if [hw2b] the coats ever left. [find] And this is what we find. [f1] $1,095,000 of those sales have no shipping records, because [ti2] the coats never left. [f2] So Polar takes them out of its sales, and out of its receivables. [f3] And we do more work on fraud, because this doesn't look like a simple mistake.

## The same ratios, at the end (again)

```screen
# With audited numbers, __@ti1 it makes sense__
table tight Polar Inc. | Year 1 | Year 2, before | __@aud+0.3 Year 2, audited__
- @a1 Sales | $8,760,000 | $10,950,000 | __@b1 $9,855,000__
- @a2 Days' sales in receivables | 36 | 68 | ((@b2+0.6 35))
- @a3 Gross margin | 40% | 46% | ((@b3+0.6 40%))
--- @odd
# What if something __@ti2=yellow still looks strange__?
[left 38]
image second-look 1:1 w=510
[right]
table tight Polar Inc. | Year 1 | Year 2
- @war Warranty cost, // as a part of sales | 2% | __@war+2.2=yellow 1%__
text @war2 None of our work explains it
--- @risk
# Then you __@ti3=yellow don't sign yet__
list numbers
- @g1 Change your __@g1+0.5 risk assessment__
- @g2 __@g2+0.3 Do more work__, before the report goes out
- @g3 Ask if it could be __@g3+0.7 fraud__
text @g4 Such as: sales jump in the last month, and __@g5=yellow* the cash does not come in__
```

Now we're near the end of the audit, and we do the overall review. We use the same ratios, but this time, [aud] the numbers are audited. [a1] Sales are [b1] $9,855,000. [a2] The days' sales in receivables are [b2] 35. [a3] And the gross margin is [b3] back to 40%. So [ti1] it makes sense again. [odd] But what if something [ti2] still looks strange? [war] Say that Polar's warranty cost used to be 2% of its sales, and now it's 1%. [war2] And nothing in our work explains it. [risk] Then we've found a risk that we didn't see before, so we [ti3] don't sign yet. [g1] You change your risk assessment, [g2] and you do more work before the report goes out. [g3] And you ask if it could be fraud. [g4] One sign of that is when sales jump in the last month of the year, [g5] and the cash doesn't come in.

## Recap (recap)

```screen
# A ratio shows you __@ti1 where to look__
recap
- @r1 :calendar-range: When? | __@r1b* At the start and at the end__, always
- @r2 :hourglass: Days in receivables up | __@r2b* Are the sales real?__ Will they pay?
- @r3 :boxes: Turnover down | Is the stock there? __@r3b* Can it be sold?__
- @r4 :percent: Gross margin moves | Did __@r4b* prices or costs__ change?
- @r5 :trending-up: Revenue | Look __@r5b* by month__, and at returns
- @r6 :flag: A new risk at the end | __@r6b* More work__ before you sign
```

So a ratio shows you [ti1] where to look. [r1] You have to look [r1b] at the start of every audit, and again at the end. [r2] If the days in receivables go up, ask [r2b] if the sales are real, and if the customers will pay. [r3] If the turnover goes down, ask if the stock is really there, [r3b] and if anybody will buy it. [r4] If the gross margin moves, ask if [r4b] prices or costs did, too. [r5] For revenue, look at it [r5b] by month, and at what came back in January. [r6] And if you find a new risk at the end, [r6b] do more work before you sign.

## Send-off (outro)

[links] So when a ratio moves, ask what could have pushed it. [next] Next time, we write to somebody outside the company, and ask if a balance is real. And we make sure that nobody gets in between. [date] Rest your eyes for a minute first.
