---
number: 15.7
title: Governments 1: measurement focus // and basis of accounting
subtitle: What a statement measures, and when
bear: hourglass
---

## One truck, two costs (hook)

```screen
# What did the fire truck cost this year?
svg h=560
<g class="icon" transform="translate(720 0) scale(10)" style="stroke-width:0.50"><path d="M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2" /><path d="M15 18H9" /><path d="M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.624l-3.48-4.35A1 1 0 0 0 17.52 8H14" /><circle cx="17" cy="18" r="2" /><circle cx="7" cy="18" r="2" /></g>
<text x="840" y="292" text-anchor="middle" style="font-weight: 500">Bear City's new fire truck</text>
<text x="840" y="340" text-anchor="middle" class="ax">$200,000, and it lasts ten years</text>
<g data-at="a"><text x="330" y="430" text-anchor="middle">The General Fund says</text><text x="330" y="510" text-anchor="middle" style="font-size:64px;font-weight: 500">$200,000</text></g>
<g data-at="b"><text x="1350" y="430" text-anchor="middle">The government-wide statements say</text><text x="1350" y="510" text-anchor="middle" style="font-size:64px;font-weight: 500">$20,000</text></g>
```

On January 1, Bear City paid $200,000 for a new fire truck. It should last ten years. So what did that truck cost the city this year? [a] One set of its statements says $200,000. [b] Another set says $20,000. It's the same city, the same year, and the same truck. And both of them are right. [title] In this video, you'll learn why a government keeps two sets of statements, how each one treats a truck, a loan, and a tax bill, and which one goes with which fund.

## Two different questions (views)

```screen
# Each set answers its own question
buckets
- @a1 What can we spend soon?
  - @a2 Cash, now or in time
  - @a3 Bills that have to be paid with it
- @b1 What do we own, and owe?
  - @b2 Everything, trucks and bonds included
  - @b3 And what this year's services cost
```

Think about who reads these. The city council has to plan next month's spending. [a1] So it asks, What can we spend soon? For that, you'd count [a2] the cash, and whatever will turn into cash in time, [a3] and the bills that have to be paid with it. You wouldn't count the fire truck. You can't pay a police officer with a fire truck. [b1] But a taxpayer might ask, What does this city own, and what does it owe? For that, you'd count [b2] everything, trucks and bonds included. [b3] And you'd want to know what this year's services really cost. That's how a business thinks. No single statement can answer both questions, so the city prepares two sets.

## The two terms (terms)

```screen
# What, and when
table | Near-term view | Long-term view
- @m Measurement focus ;; **What** is measured | @m1 Current financial // resources | @m2 Economic // resources
- @t Basis of accounting ;; **When** it is recorded | @t1 Modified // accrual | @t2 Accrual
note @pair They come in pairs ;; @mix An answer that mixes the two columns is wrong.
```

Now put the official names on that. [m] The measurement focus is what you're measuring. [m1] If it's the money that the city can spend soon, that's current financial resources. [m2] If it's everything, that's economic resources. [t] The basis of accounting is when you record things. [t1] The near-term view uses modified accrual, [t2] and the long-term view uses accrual, like a business. [pair] They come in pairs. Current financial resources goes with modified accrual, and economic resources goes with accrual. [mix] So on the exam, if an answer choice mixes them up, you can cross it out right away.

## Who uses which (who)

```screen
# Only governmental funds use the near-term view
table Statements | Measurement focus | Basis
- @g (hl@g2) Governmental funds ;; General Fund, capital projects | @g1 Current financial resources | @g1 Modified accrual
- @p Proprietary funds ;; Water utility, motor pool | @p1 Economic resources | @p1 Accrual
- @f Fiduciary funds ;; Pensions, money held for others | @f1 Economic resources | @f1 Accrual
- @w Government-wide statements | @w1 Economic resources | @w1 Accrual
```

So who uses which? [g] The governmental funds, like the General Fund, or a fund for building a courthouse, [g1] use the near-term view. [p] Proprietary funds run like a business. The water utility sends bills to its customers, [p1] so it uses the long-term view. [f] Fiduciary funds hold money for somebody else, like the employees' pensions. [f1] They use the long-term view, too. [w] And so do the government-wide statements, which put the city's own activities together. [w1] [g2] So there's really only one thing to remember. Governmental funds are the different ones.

## The truck in both sets (truck)

```screen
# The same truck, recorded twice
[left 48]
journal General Fund
- @j1 Dr Expenditures | 200,000
- @j2 Cr Cash | 200,000
list
- @j3 No asset
- @j4 No depreciation
[right]
journal Government-wide
- @k1 Dr Fire truck | 200,000
- @k2 Cr Cash | 200,000
list
- @k2 An asset, for $200,000
- @k3 Depreciation, $20,000 a year
--- @y1
# One big year, or ten small ones
columns h=500 $
- (legend) gray Expenditure in the General Fund
- (legend) green Expense, government-wide
- @y1 Year 1 | 200000 | 20000
- @y2 Year 2 | 0 | 20000
- @y2+0.3 Year 3 | 0 | 20000
- @y2+0.6 Years 4 to 10, each | 0 | 20000
```

Back to the truck. The General Fund is a governmental fund, and it just wants to know what happened to its spendable money. [j1] $200,000 of it is gone. So debit expenditures, [j2] and credit cash. An expenditure isn't an expense. It means that the fund used up spendable money. [j3] The fund doesn't report a truck, [j4] so there's nothing to depreciate. [k1] In the government-wide statements, the city still has $200,000 of value. It just changed from cash [k2] to a truck. So it's a capital asset, [k3] and each year, a tenth of it, $20,000, goes to depreciation expense. [y1] Now look at the years side by side. The fund takes all of it in Year 1, [y2] and after that, nothing, even though the truck is still running. The government-wide statements spread it over all ten years. That's your $200,000, and your $20,000.

## Borrowing the money (loan)

```screen
# If Bear City borrows for the truck
table A $150,000 long-term loan | General Fund | Government-wide
- @l1 The cash comes in | @l2 Other financing source | @l3 A liability
- @i1 Interest builds up | @i2 Recorded when due | @i3 Accrued
- @p1 Principal is paid | @p2 Expenditure | @p3 Less liability
```

What if the city had borrowed some of that money? Say that it's a long-term loan for $150,000. [l1] When the cash comes in, [l2] the General Fund has more to spend, so it reports an other financing source. That isn't revenue, but it isn't a liability in the fund, either. Nobody has to pay it back soon. [l3] In the government-wide statements, it's a liability from the first day. [i1] Then the interest builds up. [i2] The fund generally records interest when it's due, [i3] and the government-wide statements accrue it as time goes by. [p1] And when the city pays back some principal, [p2] that's an expenditure in the fund, because spendable money went out. [p3] Government-wide, it only makes the liability smaller.

## When a tax becomes revenue (tax)

```screen
# Bear City sends out $1,000,000 of tax bills
timeline 0..18 pad=0
- @c1 span green 0..12 Collected in Year 1: $900,000
- @c2 span green 12..14 $60,000
- @c3 span gray 14..18 Later: $30,000
- @c1 12 December // 31
- @c2 14 60 days // later
text @bad The other $10,000 will never be collected
text @av **Available** for property taxes: within 60 days after year-end
--- @cmp
# The 60 days count only in the fund
table Year 1 property taxes | General Fund | Government-wide
- @d1 Collected in Year 1 | $900,000 | $900,000
- @d2 Collected within 60 days | 60,000 | 60,000
- @d3 Collected later | - | @d4 30,000
- (total) @d5 Revenue | $960,000 | $990,000
text @def In the fund, the $30,000 is a **deferred inflow of resources**
```

Now the revenue side. Bear City sends out $1,000,000 of property tax bills for Year 1. [c1] By December 31, it has collected $900,000. [c2] Another $60,000 comes in within 60 days after the end of the year, [c3] and $30,000 comes in later than that. [bad] The last $10,000 will never be collected. Modified accrual says that revenue has to be measurable, and available. [av] Available means that it comes in soon enough to pay this year's bills. And for property taxes, soon enough is no more than 60 days after the year ends. [cmp] So the General Fund counts [d1] the $900,000, [d2] and the $60,000. [d3] The $30,000 is too late to be Year 1 revenue. [def] Until it's available, the fund reports it as a deferred inflow of resources. [d4] The government-wide statements don't have a 60-day test. They count all of the taxes the city expects to collect. [d5] So Year 1 revenue is $960,000 in the fund, and $990,000 government-wide.

## A bill that isn't due yet (due)

```screen
# A $300,000 settlement, paid over three years
blocks 3 ;; Year 1 | Year 3
- @s1 green 1
table At the end of Year 1 | General Fund | Government-wide
- @s2 Cost this year | @s2 $100,000 | @s4 $300,000
- @s3 Liability | @s3 $0 | @s5 $200,000
```

There's one more place where the two views split, and it's for bills that aren't due yet. Suppose that Bear City loses a lawsuit in Year 1, and agrees to pay $300,000, in three equal payments, one a year. [s1] It makes the first one this December. [s2] The General Fund reports an expenditure of $100,000, because that's what came due. [s3] It doesn't report the other $200,000 at all. [s4] The government-wide statements report the whole $300,000 as an expense in Year 1, [s5] and the $200,000 that's left as a liability. Unused vacation works the same way.

## Side by side (recap)

```screen
# The two views, side by side
table | Governmental funds | Everything else
- @r1 Focus and basis | @r1 Current financial, // modified accrual | @r1b Economic, // accrual
- @r2 A truck | @r2 Expenditure | @r2b Asset, depreciated
- @r3 A long-term loan | @r3 Other financing source | @r3b Liability
- @r4 Property taxes | @r4 60-day test | @r4b No 60-day test
```

Here they are, side by side. [r1] Governmental funds use current financial resources, and modified accrual. [r1b] Everything else uses economic resources, and accrual. [r2] The truck is an expenditure in the fund, [r2b] and an asset everywhere else. [r3] A long-term loan is an other financing source, [r3b] or a liability. [r4] And property taxes have a 60-day test in the fund, [r4b] and none in the other view. If you get stuck, go back to the question that each one answers. What can we spend soon? Or, what do we own, and owe?

## Your turn (question)

Now you try one from the book. It's about a motor pool, so first decide what kind of fund that is. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# The motor pool runs like a business
[left 44]
list numbers
- @f1 It is an internal service fund
- @f2 That is a proprietary fund
- @f3 So: **economic resources, // and accrual**
[right]
answers
- @ok Economic resources; accrual
- @x1 Current financial resources; modified accrual ;; Only for a governmental fund
- @x2 Economic resources; modified accrual ;; Mixes the pairs
- @x3 Current financial resources; accrual ;; Mixes the pairs
```

[f1] The motor pool charges the other departments for the cars they use, so the county reports it in an internal service fund. [f2] That's a proprietary fund. It covers its costs with what it charges, like a business. [f3] So it's economic resources, [ok] and accrual. The motor pool reports its cars as assets, and depreciates them. Now the wrong answers. [x1] Current financial resources and modified accrual is the tempting one, because the customers are the police and the parks department. But selling to governmental departments doesn't make it a governmental fund. [x2] [x3] And the last two mix the pairs, so you could cross them out before you even thought about cars.

## Where to go next (outro)

So the fire truck cost $200,000 of spendable money, and $20,000 of service. [links] The full chapter is free on cpabear.com, along with practice questions and simulations. [next] In the next video, we'll start with a property tax bill, and find out which of eleven kinds of funds the money goes in. [date] See you there.
