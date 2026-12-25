---
number: 10.5
title: Estimated tax // safe harbors
subtitle: How much to pay in, and when
bear: flag
---

## Paid in full, and still in trouble (hook)

```screen
[left 44]
image furniture-shop 4:3 ;; A bear in a workshop full of handmade chairs, sawdust on the apron, holding an open letter from the tax office and looking puzzled
[right]
# Why is there a penalty?
table Elsie's 2026 tax | Amount
- @a Tax on her return | $30,000
- @b Paid with it, on April 15 | (30,000)
- (total) @c Still owed | $0
text @d And then she gets ==@d+0.7 a penalty==
```

Elsie builds chairs, and she works for herself. [a] For 2026, her tax is $30,000. [b] She files on time, on April 15, and she sends every dollar with it. [c] So she doesn't owe a thing. A few weeks later, there's a letter. [d] It's a penalty. For what? [title] For waiting. In this video, you'll see how much Elsie had to pay in during the year, on which dates, and how to find the smallest amount that keeps her safe.

## You pay as you earn (dates)

```screen
# Four payments, but not four equal quarters
timeline 0..13 pad=70
- @p1 span gray 0..3 3 months
- @p2 span green 3..5 2 months
- @p3 span gray 5..8 3 months
- @p4 span green 8..12 4 months
- @d1 3.5 April 15
- @d2 5.5 June 15
- @d3 8.5 Sept. 15
- @d4 12.5 January 15
text @w No paycheck, so nobody takes the tax out for her
```

The tax law wants its money during the year, not at the end. If you have a job, that happens without you. It comes out of every paycheck. [w] But nobody does that for Elsie, so she has to send it in herself, four times. That's estimated tax. Now look at the dates, because they aren't what you'd guess. [p1] The first payment is for three months, [d1] and it's due on April 15. [p2] The next one is for only two months, [d2] and it's due on June 15. [p3] Then three months, [d3] and September 15. [p4] And then four, [d4] due on January 15 of the next year. It isn't December. If you see December in the choices, that's for corporations.

## Three targets (targets)

```screen
# How much is enough?
columns h=400 $ lines=2 max=27000
- @a gray 90% of this // year's tax | $27,000
- @b green 100% of last // year's tax | $24,000
- @c gray 110% of last // year's tax | $26,400
text @t Elsie's tax: $30,000 this year, and $24,000 last year
```

So how much is enough? She doesn't have to get it exactly right. There are targets, and if she hits one, she's safe. [t] You need two numbers, her tax for this year, $30,000, and her tax for last year, $24,000. [a] The first target is 90% of this year's tax. That's $27,000. But there's a problem with it. In April, how would she know what this year's tax is going to be? [b] That's why there's a second one, 100% of last year's tax. She knows that number already. It's $24,000. [c] And for people with a high income, that second one goes up, to 110%. That would be $26,400.

## Which last-year target is hers? (income)

```screen
# Look at last year's income, not this year's
tree
- @q Was last year's adjusted gross income over $150,000?
  - @n No ;; 100% of last year's tax
  - @y Yes ;; 110% of last year's tax
text @s The line is $75,000 for married filing separately
text @e Elsie's was $130,000, so she gets ==@e+0.8 100%==
eq @low The lower of $27,000 and $24,000 | **= $24,000**
```

She only gets one of those last two. Which one is it? [q] It depends on her adjusted gross income, and it's last year's income that matters. [n] If it was $150,000 or less, use 100%. [y] If it was more than that, use 110%. [s] For somebody who's married and files separately, the line is half as high. [e] Elsie made $130,000 last year, so hers is 100%, and that's $24,000. [low] Then she takes the lower of the two that are left, $27,000 or $24,000. She only needs to hit one of them, so she picks the easy one.

## Build up to it (build)

```screen
# Four payments of $6,000 keep her safe
bridge h=470 min=0 max=30000 $
- @a April | +6000
- @b June | +6000
- @c September | +6000
- @d January | +6000
- (total) @s Safe | 24000
- @r With the return | +6000
text @t A safe harbor stops the penalty. It does not lower the tax.
```

Divide it by four. [a] That's $6,000 in April, [b] $6,000 in June, [c] September, [d] and January. [s] Now she's paid in $24,000, and she's safe. But her tax is still $30,000. [r] So she sends the last $6,000 with her return in April. [t] People mix this up, so be careful. A safe harbor doesn't make the tax any smaller. It just means that there's no penalty for paying the rest of it with her return.

## Change last year, change the target (try)

```screen
# How much is each payment now?
[left 62]
table | Before | Now
- @a This year's tax | $30,000 | $30,000
- @b Last year's tax | 24,000 | 24,000
- (hl@c+0.6) @c Last year's income | 130,000 | 170,000
[right]
countdown
--- @go
# At $170,000, the target moves up
table | This year: 90% | Last year | Each payment
- @r1 Income of $130,000 | $27,000 | 100%: $24,000 | $6,000
- @r2 Income of $170,000 | 27,000 | 110%: 26,400 | @r2b ==@r2b+0.5 6,600==
text @bad If this year's tax falls to $20,000
eq @bad2 90% × $20,000 = $18,000 | **so $4,500 each**
```

Let's change one thing. [a] [b] Both taxes stay the same. [c] But last year, Elsie's income was $170,000. How much does she have to pay each time? [stop] Stop the video here, and work it out. [pause 8] [go] [r1] Before, it was $6,000. [r2] Now she's over $150,000, so last year's target is 110%, or $26,400. That's still lower than $27,000. [r2b] So it's $6,600 each time. Don't stop when you get to 110%. You still have to compare. [bad] Suppose that business is slow, and this year's tax is only $20,000. [bad2] Then 90% of that is $18,000, and that's the lower one, so each payment is $4,500.

## One big payment does not fix it (late)

```screen
# The gap is what she pays for
chart h=430 left=170 x=0..13 y=0..24000:6000 $ xt="3.5 April, 5.5 June, 8.5 September, 12.5 January"
- @need area gray 3.5,0 3.5,6000 5.5,6000 5.5,12000 8.5,12000 8.5,18000 12.5,18000 12.5,0
- @need+0.3 line gray at=0.3,20500 0,0 3.5,0 3.5,6000 5.5,6000 5.5,12000 8.5,12000 8.5,18000 12.5,18000 12.5,24000 13,24000 ;; What she had to pay by then
- @paid line green at=6,2600 0,0 12.5,0 12.5,24000 13,24000 ;; What she paid
text @rate Each gap has its own penalty
small @int Like interest: the federal short-term rate plus 3 points, and not deductible
```

Now back to that letter. Elsie paid nothing until April. But what if she'd remembered in January, and sent the whole $24,000 at once? Would she be safe? [need] Here's what she had to have in by each date. It goes up in steps. [paid] And here's what she paid. Nothing, nothing, nothing, and then all of it. In the end, she'd hit the target. [rate] But the penalty looks at each date on its own, and she'd be behind on the first three. So she'd pay for each of those gaps, for as long as it was open. [int] It works like interest. The rate is the federal short-term rate, plus 3 points, and she can't deduct it.

## The one thing that goes back in time (withheld)

```screen
# $4,000 short in December: two ways to pay
table When it counts | April | June | September | January
- @e She sends a payment | $0 | $0 | $0 | $4,000
- (hl@w+0.8) @w It comes out of her pay | 1,000 | 1,000 | 1,000 | 1,000
text @why Withholding counts as if it was paid evenly all year
```

There is one way to fix it late, and the exam likes it a lot. Say that Elsie also has a part-time job, and in December, she sees that she's $4,000 short, $1,000 for each date. [e] If she sends in a payment of $4,000, it counts on the day that she pays it. The first three dates are still short. [w] But what if she asks her boss to take an extra $4,000 out of her December pay? [why] Withholding counts as if it came out evenly, all year long. So $1,000 goes to each date, even back in April, and the gaps are gone.

## When there's no penalty at all (none)

```screen
# Check these before you do any math
table | Then
- @a She owes less than $1,000 | @a2! No penalty
- @b No tax at all last year | @b2! No penalty
- @c No return for a full year last year | @c2! Only the 90% target
small @n What she owes is after withholding and refundable credits
```

Before you do any math, look for these. [a] If she owes less than $1,000 [n] after her withholding and refundable credits, [a2] there's no penalty. [b] If she had no tax at all for last year, and it was a full year, [b2] there's no penalty, either, no matter how big this year is. [c] But last year's target needs a return for all 12 months of last year. If there isn't one, [c2] she only has the 90%.

## From two taxes to one payment (recap)

```screen
# Find the smallest safe payment
recap
- @r1 Check the ways out | @r1b Under $1,000, or no tax last year
- @r2 Take 90% of this year's tax | @r2b You have to estimate it
- @r3 Look at last year's income | @r3b Over $150,000: 110%
- @r4 Pay the lower one | @r4b In four parts, on time
- @r5 Send the rest with the return | @r5b No penalty on it
```

Here are the steps. [r1] First, check the ways out, [r1b] under $1,000, or no tax last year. [r2] Take 90% of this year's tax, [r2b] which is only an estimate until the year ends. [r3] Then look at last year's income, [r3b] to see if it's 100% or 110% of last year's tax. [r4] Pay the lower one, [r4b] in four parts, and on time. [r5] And the rest goes in with the return, [r5b] with no penalty.

## Your turn (question)

Here's one from the book. Victor works for himself. You get his tax for both years, and his income for one of them. Find the smallest total that keeps him safe. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# Victor has two targets, and 110% is one of them
[left 56]
table Victor | Amount
- @a 90% of $50,000 | $45,000
- @b Last year's income: $180,000 | 110%
- @c 110% of $40,000 | $44,000
- (total) @d The lower one | $44,000
eq @e $44,000 ÷ 4 | **= $11,000 each time**
[right]
answers
- @x1 $36,000 ;; 90% of last year's tax
- @x2 $40,000 ;; Misses the 110%
- @ok $44,000
- @x3 $45,000 ;; Safe, but not the smallest
```

[a] 90% of this year's $50,000 is $45,000. That's one target. [b] Last year's income was $180,000, and that's over $150,000, [c] so the other one is 110% of last year's $40,000. That's $44,000. [d] The lower one is $44,000. [ok] That's the answer, [e] and it's $11,000 each time. [x1] If you got $36,000, you took 90% of the wrong year. The 90% always goes with this year. [x2] $40,000 is what you get if you miss his income. [x3] And $45,000 would keep him safe, but the question asks for the smallest. He'll still owe $6,000 with his return, and that's fine.

## Where to go next (outro)

So the penalty was never about the $30,000. It was about the dates. [links] The full chapter is free on cpabear.com, along with practice questions. [next] In the next video, we'll do a whole simulation together. Somebody hands you a draft Form 1040, and a stack of papers that don't agree with it. [date] See you there.
