---
number: 16.6
title: Ratios 1: liquidity and activity
subtitle: Can it pay its bills, and how fast does cash come back?
bear: hourglass
links: Financial Ratio Analysis: the chapter and its practice questions
---

## Profitable, and short of cash (hook)

```screen
# Panda looks fine from here
table Panda Industries, Year 2 |
- @a Net income | $220,000
- @b Current assets | $1,200,000
- @c Current liabilities | $600,000
- @d Cash | $60,000
big @q So why can't it pay its suppliers?
```

Panda Industries had a good year. [a] It made $220,000. [b] It has $1,200,000 of current assets, [c] and only $600,000 of bills coming due. That's two dollars for every dollar it owes. And yet, every month, when its suppliers want their money, [d] there isn't enough cash. [q] How does a company like that run short? [title] In this video, we'll take Panda apart with a few ratios. The first ones ask what it could use to pay its bills. The rest ask how long the cash takes to come back.

## Three ratios, each one stricter (liquid)

```screen
# Take away what is hard to spend
stack @ca max=1200 Current assets: $90,000 is cash and securities
- @cash green 90
- @ar gray 450 $450,000 ;; Net receivables
- @inv gray 600 $600,000 ;; Inventory
- @pre gray 60
table Over $600,000 of current liabilities | Assets | Ratio
- @r1 Current: everything | $1,200,000 | @r1n 2.00
- @r2 Quick: no inventory or prepaids | 540,000 | @r2n 0.90
- @r3 Cash: no receivables either | 90,000 | @r3n 0.15
```

Start with [ca] the current assets. [r1] The current ratio divides all of them by the current liabilities, [r1n] and that's two. Looks safe. But could Panda really spend all of that? [inv] Half of it is inventory, and Panda has to sell that first. [pre] There's a little prepaid expense too, and that never turns into cash. [r2] So take both of them out. That's the quick ratio. What's left is $540,000, [r2n] and the ratio is 0.90. Now it's below one, which is a warning sign. Panda can't cover its bills without selling inventory. One detail for the exam. [ar] Receivables go in net, after the allowance for credit losses. [r3] You can go one step further, and take out the receivables. [cash] Only cash and marketable securities are left, $90,000. [r3n] This is the cash ratio, and it's 0.15.

## The ratio you can push (push)

```screen
# Paying a bill can raise the ratio
table | Before | Pay $60,000 | After
- @p1 Current assets | $1,200,000 | @p1b (60,000) | $1,140,000
- @p2 Current liabilities | 600,000 | @p2b (60,000) | 540,000
- (double) @p3 Current ratio | 2.00 | | ==@p4 2.11==
- @p5 Working capital | $600,000 | | $600,000
text @p6 Below 1.0, the same payment makes the ratio fall.
```

Here's a question that the exam likes. Suppose that on December 31, Panda uses its last $60,000 of cash to pay its suppliers. What happens to the current ratio? [p1] Current assets go down, [p1b] because cash went out. [p2] Current liabilities go down [p2b] by the same amount. So it feels like nothing should change. [p5] And working capital doesn't. That's current assets minus current liabilities, and it's still $600,000. [p3] But the ratio isn't a difference. It's $1,140,000 over $540,000, [p4] and that's about 2.11. It went up. When a ratio starts above one, taking the same amount off both sides raises it. [p6] When it starts below one, the ratio falls. So a company can make this ratio look better just by paying a bill at year-end. That's why you want more than one ratio.

## From a balance to a number of days (collect)

```screen
# How long do customers take to pay?
eq @s1 $3,650,000 credit sales ÷ 365 | @s2 **= $10,000 a day**
eq @a1 ($350,000 + $450,000) ÷ 2 | @a2 **= $400,000 average receivables**
blocks 40 ;; $10,000 for each day | 40 days
- @d1 green 40
--- @turn
# Or go through turnover
table
- @t1 Receivable turnover | $3,650,000 ÷ $400,000 | @t2 9.125 times
- @t3 Days sales outstanding | 365 ÷ 9.125 | @t4 **40 days**
note @avg Average, or ending? ;; @avg2 A year of sales against one day's balance: use the average.
```

So Panda is slow to get its cash. How slow? Take the customers first. [s1] Panda sold $3,650,000 on credit this year. Divide by 365, [s2] and that's $10,000 a day. [a1] Receivables began the year at $350,000 and ended at $450,000, [a2] so on average, customers owed $400,000. [d1] At $10,000 a day, that's 40 days of sales waiting to be collected. This is called days sales outstanding, or {DSO|D S O}. [turn] The book gets there in two steps, and you should know both. [t1] First, receivable turnover. That's net credit sales, divided by average net receivables. [t2] It's a little over nine times a year. [t3] Then divide 365 by it, [t4] and you're back at 40 days. [avg] Why the average? Because sales happen all year, and a balance is only one day. [avg2] When you compare the two, use the average, unless the question says something else. And leave out cash sales. They never became receivables.

## Inventory and suppliers (stock)

```screen
# Use cost for both of these
eq @c1 $2,190,000 cost of goods sold ÷ 365 | @c2 **= $6,000 a day**
table | Balance | ÷ $6,000 a day
- @i1 Inventory | @i2 $540,000 average | @i3 **90 days**
- @p1 Accounts payable | @p2 $180,000 ==@endb ending== | @p3 **30 days**
text @why Inventory and payables are carried at cost, not at selling price.
```

Now the inventory. How long does it sit there before it's sold? The idea is the same, with one change. [c1] Use cost of goods sold, not sales. [why] Inventory is on the books at cost, so compare it with cost. [c2] That's $6,000 a day. [i1] Inventory went from $480,000 to $600,000, [i2] so the average is $540,000, [i3] and that's 90 days. Panda's goods sit for three months. [p1] Last, the suppliers. How long does Panda take to pay them? That's days payables outstanding, or {DPO|D P O}. [p2] It owes $180,000 at year-end, [p3] and at $6,000 a day, that's 30 days. Did you see what changed? For {DPO|D P O}, the book uses [endb] the ending balance, not the average. It's an exception, so watch for it. But if a question gives you average payables, use them.

## Put it on a timeline (cycle)

```screen
# Cash is gone for 100 days
timeline 0..130 pad=150
- @k0 0 Day 0 ;; Buys goods
- @k1 30 Day 30 ;; Pays supplier
- @k2 90 Day 90 ;; Sells
- @k3 130 Day 130 ;; Collects
- @k2 span gray row=2 0..90 In inventory, 90
- @k3 span gray row=2 90..130 Collecting, 40
- @ccc span green row=1 30..130 Cash is out, 100 days
eq @f1 90 + 40 | @f2 - 30 | @f3 **= 100 days**
```

Now we can see what's wrong. Follow one purchase. [k0] On day 0, Panda buys goods on credit. [k1] On day 30, it pays the supplier. The cash is gone. [k2] But the goods sit there until day 90, when somebody finally buys them. [k3] And that customer pays 40 days later, on day 130. [ccc] So from day 30 to day 130, Panda is out of cash. That's 100 days. This is the cash conversion cycle, [f1] and the formula is just the picture. Add the days in inventory and the days to collect. [f2] Then subtract the days that the supplier waited. [f3] 100 days. So that's the answer. Panda makes money on every sale. It just has to wait 100 days to get its cash back, and the next supplier won't.

## How to make it shorter (shorter)

```screen
# Which of these would help?
table Panda could | Changes | Cycle
- @o1 Give customers 60 days to pay | Collecting goes up | @o1n! Longer
- @o2 Hold more safety stock | Inventory days go up | @o2n! Longer
- @o3 Pay early to get a discount | Payable days go down | @o3n! Longer
- (hl@o4n) @o4 Take 45 days to pay suppliers | Payable days go up | @o4n! Shorter
--- @ocf
# One more ratio uses the ending balance
stack @x2 max=600 Current liabilities at year-end: $600,000
- @x1 green 300 $300,000 ;; Cash from operations
- (hatch) @x5 300 $300,000 ;; Not covered
eq @x4 Operating cash flow ratio: | @x4 $300,000 ÷ $600,000 | @x3 **= 0.50**
```

So what could Panda do? Four ideas. You tell me which one makes the cycle shorter. [o1] Give customers 60 days to pay. [o1n] No, that's more waiting. [o2] Keep more inventory, to be safe. [o2n] That's longer too. [o3] Pay suppliers early, to get a discount. [o3n] The discount may be worth it, but the cash leaves sooner, so the cycle gets longer. [o4] Take 45 days to pay instead of 30. [o4n] That one makes it shorter. But push it too far, and the suppliers will stop being friendly. [ocf] And here's one last ratio, because it checks everything we've said. [x1] Take the cash that operations brought in this year, $300,000, [x2] and divide it by the current liabilities at the end of the year, not the average. [x3] That's 0.50. [x4] It's the operating cash flow ratio. [x5] The cash from a whole year covers only half of what's coming due.

## The whole thing on one screen (recap)

```screen
# What it has, then how long it takes
recap
- @r1 Current ratio | @r1 All current assets
- @r2 Quick ratio | @r2 Cash, securities, net receivables
- @r3 DSO | @r3 Average receivables ÷ sales a day
- @r4 Days in inventory | @r4 Average inventory ÷ cost a day
- @r5 DPO | @r5 Ending payables ÷ cost a day
- @r6 Cash conversion cycle | @r6 Inventory + DSO - DPO
```

Here's everything in one place. [r1] The current ratio counts all of the current assets. [r2] The quick ratio leaves out inventory and prepaids. [r3] {DSO|D S O} is average receivables over sales a day. [r4] Days in inventory is average inventory over cost a day. [r5] {DPO|D P O} is ending payables over cost a day. [r6] And the cash conversion cycle adds days in inventory and {DSO|D S O}, and subtracts {DPO|D P O}.

## Your turn (question)

Now you try one from the book. Kodiak Partners wants its cash conversion cycle. {DSO|D S O} is given, so you need the other two. Before you divide, stop and ask which number goes on the bottom. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# Cost a day goes on the bottom
[left 58]
eq @w1 $1,095,000 ÷ 365 = $3,000 a day
table | Days
- @w2 Inventory, $150,000 ÷ $3,000 | 50.0
- @w3 DSO, given | 36.0
- @w4 DPO, $90,000 ÷ $3,000 | (30.0)
- (double) @ok Cash conversion cycle | 56.0
[right]
answers
- @x1 51.0 days ;; Uses sales a day
- @ok 56.0 days
- @x2 59.3 days ;; Uses ending inventory
- @x3 86.0 days ;; Leaves out DPO
```

[w1] Cost of goods sold is $1,095,000. Over 365 days, that's $3,000 a day. [w2] Inventory began at $140,000 and ended at $160,000, so the average is $150,000, or 50 days. [w3] {DSO|D S O} is 36. [w4] Payables are $90,000 at year-end, and that's 30 days. [ok] So 50 plus 36, minus 30, is 56 days. [x1] If you got 51, you divided by sales a day, but inventory and payables are carried at cost. [x2] 59.3 uses the ending inventory instead of the average. [x3] And 86 forgets that Kodiak's suppliers wait 30 days for their money.

## Where to go next (outro)

That's liquidity and activity. [links] The full chapter is free on cpabear.com, along with its practice questions. [next] In the next video, we'll meet a company that earns less on every sale, and more for its owners. We'll use ratios to find out how. [date] See you there.
