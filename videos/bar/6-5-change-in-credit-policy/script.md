---
number: 6.5
title: Should we // loosen credit?
subtitle: More sales, and less money
bear: scale
question: MCQ-BAR-00384
---

## A plan to sell more (hook)

```screen
# "Give them 60 days, and we'll sell 10% more"
[left 48]
image working-capital-pipes 1:1 w=440
[right]
table The plan |
- @a Time to pay | 60 days, not 30
- @b Sales | Up $3,650,000
- (hl@d) @c Income | @d! Down $108,000
```

Panda Industries has a sales manager with a plan. [a] Give the stores 60 days to pay, not 30, and accept a few that we've been turning down. [b] Sales will go up 10%. That's another $3,650,000 a year. It sounds great, and the sales manager's right about the sales. [c] But at the end of the year, Panda would have made [d] $108,000 less than it does now. So where does the money go? [title] In this video, we'll take that plan apart, one line at a time, and then you'll do the next one.

## Four knobs (policy)

```screen
# A credit policy has four parts
table Part | The question | Panda's plan
- @s Standards | Who gets credit? | @s2 Weaker stores, too
- @t Terms | How long do they get? | @t2 60 days, not 30
- @l Limits | How much can they owe? | No change
- @c Collections | How hard do we chase them? | @c2 $100,000 more work
note @loose When you loosen any of them ;; Sales go up, and so do the costs of waiting
```

First, what is Panda changing? A credit policy has four parts. [s] Standards are about who gets credit at all. [t] Terms are the deal that they get, which is how long they have, and whether there's a discount for paying early. [l] Limits are how much one customer can owe you, [c] and collections are how hard you go after the late ones. People mix up the first two. [s2] If you say yes to weaker stores, you changed your standards. [t2] If you give everybody 60 days, you changed your terms. This plan does both. [c2] And it'll take more work to collect. [loose] When you loosen credit, sales go up. But bad debts go up too, and so does the money that you're waiting for.

## What the new sales leave (margin)

```screen
# $3,650,000 of sales leaves $730,000
[left 66]
stack max=3650000 New sales
- @v gray 2920000 $2,920,000 ;; Variable costs, 80%
- @m green 730000 $730,000 ;; Contribution margin
note @f Fixed costs do not change ;; So leave them out
[right]
image factory 1:1 w=380
```

Start with the good news. Panda sells another $3,650,000 of gear. But it has to buy that gear, ship it, and pay a commission on it. [v] That takes 80 cents of every dollar. [m] What's left is the contribution margin, 20%, and that's $730,000. [f] The rent and the salaries don't change, so leave them out. So the most that this plan can add is $730,000. Not 3.6 million. Now everything else has to come out of that.

## Bad debts go up on everybody (bad)

```screen
# The new rate applies to all of the sales
[left 60]
columns h=440 $ max=850000
- @b1 Now | 365000
- @b2 green With the plan | 803000
[right]
table Bad debts |
- @b1 1% of all sales | $365,000
- @b2 2% of all sales | 803,000
- (total) @b3 More | $438,000
```

Next, the stores that never pay. [b1] Right now, that's 1% of sales, or $365,000. [b2] With the plan, it's 2%. But 2% of what? Not just the new sales. The question will usually tell you that it's 2% of all sales, so that's $803,000. [b3] The difference is $438,000. So more than half of the new margin is already gone. If you only put the 2% on the new sales, you'd get $73,000, and the plan would look a lot better than it is.

## The old customers wait, too (wait)

```screen
# Most of the new receivables come from old customers
svg h=450
<rect data-at="now" data-fx="fade" x="0" y="42" width="765" height="340" fill="var(--track)" /><rect data-at="now" data-fx="fade" x="0" y="42" width="765" height="5" fill="var(--quiet)" />
<text data-at="now" data-fx="fade" x="30" y="190" font-weight="500">Today: $4,500,000</text><text data-at="now" data-fx="fade" class="ax" x="30" y="238">45 days × $100,000 a day</text>
<rect data-at="old" data-fx="left" x="771" y="42" width="504" height="340" fill="var(--tint)" /><rect data-at="old" data-fx="left" x="771" y="42" width="504" height="5" fill="var(--green)" />
<text data-at="old" data-fx="fade" x="801" y="190" font-weight="500">Old customers</text><text data-at="old" data-fx="fade" x="801" y="238">30 more days: $3,000,000</text>
<rect data-at="new" data-fx="fade" x="0" y="4" width="1275" height="32" fill="var(--ahead)" />
<text data-at="new" data-fx="fade" x="1305" y="34" font-weight="500">New sales: $750,000</text>
<path d="M0 384H1275" stroke="var(--text)" stroke-width="4" />
<text class="ax" x="765" y="434" text-anchor="middle">Day 45</text><text data-at="old" data-fx="fade" class="ax" x="1275" y="434" text-anchor="middle">Day 75</text>
text @big Most of the wait is for sales that Panda ==@big+1 already had==
--- @x1
# Then find what that wait costs
[left 68]
table What the wait costs |
- @x1 More receivables | $3,750,000
- @x2 Panda's cost in them, at 80% | $3,000,000
- (total) @x3 At 10% a year | $300,000
note @x4 If a question uses the whole receivable ;; Follow the question
[right]
image cash 1:1 w=380
```

Here's the one that people miss. When somebody owes you money, you've already paid for the goods, and you're waiting. [now] Today, Panda waits 45 days, and it sells $100,000 a day, so customers owe it $4,500,000. With the plan, they'll take about 75 days. [new] The new sales are this thin strip on top, just $750,000. [old] But look at this. The customers that Panda already has get 60 days, too. They were paying just fine, and now they'll take another 30 days. That's $3,000,000, [big] and it didn't buy a single new sale. [x1] So receivables go up by $3,750,000. [x2] Panda didn't spend all of that. Its cost is 80%, so it has another $3,000,000 tied up. [x3] It wants to earn 10% on its money, so waiting costs $300,000 a year. [x4] If a question puts the rate on the whole receivable, just follow the question.

## Put it on the scale (verdict)

```screen
# The plan sells more, and it loses $108,000
[left 66]
stack max=838000 What it adds
- @p1 green 730000 $730,000 ;; Margin
stack max=838000 What it costs
- @p2 gray 438000 $438,000 ;; Bad debts
- @p3 dark 300000 $300,000 ;; Waiting
- @p4 gray 100000 $100,000 ;; Collections
note @p5 $730,000 - $838,000 = ==@p5+1.5 ($108,000)== ;; @p6 Stop after the bad debts, and it looks like a gain of $292,000
[right]
image budget-blueprint-desk 1:1 w=380
```

Now put it all together. [p1] It adds $730,000. [p2] Bad debts take $438,000. [p3] Waiting takes $300,000. [p4] And the extra collection work is $100,000. [p5] The costs win, by $108,000. So Panda should say no. [p6] And here's the classic mistake. If you count the margin and the bad debts, and then you stop, it's a gain of $292,000. That number's going to be one of your choices, and it says yes to a bad plan.

## You do the next one (try)

```screen
# What if Panda offers a 1% discount?
[left 60]
table 1/10, net 30 |
- @f1 Sales | $36,500,000
- @f2 Sales that get the discount | 40%
- @f3 Bad debts | 0.8%, not 1%
- @f4 Money tied up | $880,000 less
- @f5 Return | 10%
[right]
countdown Does income go up, or down?
image coins 1:1 w=290
--- @done
# This plan adds $15,000, if the estimate is right
[left 68]
table 1/10, net 30 | Change in income
- @w1 Discounts: 1% × 40% × $36,500,000 | ($146,000)
- @w2 Bad debts: 0.2% × $36,500,000 | 73,000
- @w3 Less waiting: 10% × $880,000 | 88,000
- (total) @w4 In all | $15,000
note @w5 Without the drop in bad debts ;; It loses $58,000
[right]
image plan 1:1 w=380
```

The sales manager comes back with a new idea. Go the other way. Offer a 1% discount to anybody who pays within 10 days. [f1] Sales stay the same. [f2] Customers with 40% of the sales take it. [f3] Bad debts drop a little, [f4] and because the money comes in sooner, Panda has $880,000 less tied up. [f5] It still wants 10%. So does this one make money? [stop] Stop the video here, and work it out. [pause 8] [done] [w1] The discount costs $146,000. Only 40% of the sales get it, so if you got $365,000, you gave it to everybody. [w2] Bad debts go down by $73,000. [w3] And Panda saves 10% of $880,000, which is $88,000. [w4] It comes out ahead by $15,000. That's close, so ask what it depends on. [w5] If the bad debts don't really go down, it's a loss.

## One customer at a time (five)

```screen
# The five Cs, for one store
[left 54]
doc Credit request: $200,000 ;; Sporting goods chain
- @c1 Pays suppliers | On time
- @c2 Equity | Strong
- (hl@c3+2) @c3 Cash flow | Just covers its loans
- @c4 Its industry | A warm winter
- @c5 Assets pledged | None
[right]
list plain
- @c1 Character ;; Will it try to pay?
- @c2 Capital ;; How big is its cushion?
- @c3 Capacity ;; Can it pay?
- @c4 Conditions ;; What is happening around it?
- @c5 Collateral ;; What if it does not pay?
```

All of that was about customers as a group. For just one of them, credit managers use the five Cs. A chain of stores wants $200,000 of credit. [c1] It's always paid on time. That's character. [c2] It has a lot of equity, and that's capital. [c3] But its cash flow just barely covers its loans. That's capacity. Character is whether it wants to pay, and capacity is whether it can. [c4] It was a warm winter, so nobody's buying skis. Those are the conditions. [c5] And it isn't pledging anything, so there's no collateral. So Panda doesn't say no. It says yes to $50,000, and it'll look again when the cash flow gets better.

## In what order (recap)

```screen
# Five lines, and you need all of them
recap
- @r1 The margin on new sales | @r1b Not the sales themselves
- @r2 Bad debts | @r2b New rate, on all of the sales
- @r3 The cost of waiting | @r3b Extra receivables × cost ratio × return
- @r4 Discounts | @r4b Only the customers who take one
- @r5 Anything else | @r5b Such as collections
```

So the next time that somebody wants to loosen credit, go line by line. [r1] What do the new sales [r1b] leave after variable costs? [r2] What happens to bad debts, [r2b] on everything you sell? [r3] How much more are you waiting for, [r3b] and what does it cost to wait? [r4] Is there a discount, [r4b] and who takes it? [r5] And is there anything else, [r5b] like more people to collect? If you leave out the third one, almost any plan looks good.

## One from the book (question)

This one from the book has no numbers in it. Grizzly Inc. changes something about how it gives credit, and you have to say what it changed, and what that does to bad debts. Read what stays the same, too. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# Who gets credit is a standard
[left 50]
table The change |
- @a Time to pay | Still net 30
- (hl@b+1) @b Customers | Weaker ones, too
- @c Bad debts | Go up
[right]
answers
- @x1 Collection policy; increase ;; Late payers are treated the same
- @x2 Credit terms; increase ;; Still net 30
- @x3 Credit standards; decrease ;; Weaker customers default more
- @ok Credit standards; increase
```

[a] The customers still get 30 days, so the terms didn't change. [b] What changed is who can buy on credit. That's credit standards. [c] And if you sell to customers who are more likely not to pay, more of them won't. [ok] So it's credit standards, and bad debts increase. [x1] Collection policy is what you do after a customer's late. [x2] Credit terms would've been a good answer if Grizzly had gone from 30 days to 60. [x3] And a decrease has it backward. You lower your standards to get more sales, and you pay for that with more bad debts.

## Where to go next (outro)

[links] The full chapter is free on cpabear.com, along with practice questions on credit policy and the five Cs. [next] In the next video, we'll go to the other end of the warehouse. How many tents should Panda order at a time, and when should it pay for them? One of those answers is worth 37% a year. [date] See you there.
