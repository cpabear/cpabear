---
number: 7.4
title: Simulation: // review a depreciation schedule
subtitle: Calloway Grounds, one asset at a time
bear: aud
strip: What is allowed | Convention | Rates | Total
links: This simulation, more on depreciation, and the chapter
---

## It adds up, and it is wrong (hook)

```screen
# Every total agrees, and every line is wrong
doc Draft depreciation schedule ;; Calloway Grounds, 2026
- @a Excavator | 9,095
- @a+0.3 Riding mowers | 42,858
- @a+0.6 (hl@pk) Pickup truck, used | 36,000
- @a+0.9 (hl@tr) Equipment trailer | 12,000
- @a+1.2 Skid-steer loader | 80,000
- @a+1.5 Yard paving | 4,500
- (total) @t Total for 2026 | 184,453
```

Teresa Calloway has a landscaping business, and a staff accountant has drafted her depreciation schedule for 2026. [a] There are six assets on it. [t] Add them up, and you get $184,453, exactly what the draft says. The multiplication is right, too. And still, every one of these six lines is wrong. How can that be? A computer never makes a mistake with 20% of something. But it doesn't know [pk] who sold her the pickup, and it doesn't know [tr] when she got rid of the trailer. Somebody has to tell it, and somebody has to check. [title] That's you. Let's work the whole simulation.

## What is on the screen (view)

```screen
# Know where everything is before you start
[left 68]
shot exam-view.png
- @exh (until@open) box 38,400,1912,208 ;; 1
- @open (until@colb) box 2008,230,940,1400 ;; 1
- @colb (until@colc) box 988,1030,350,668 ;; 2
- @colc box 1338,1030,492,668 ;; 3
[right]
list numbers
- @exh Exhibits ;; Each opens beside the task
- @colb Column B ;; What the draft says
- @colc Column C ;; Yours, and 0 is an answer
[full]
small Practice exam view. Not affiliated with or endorsed by the AICPA, NASBA, or Prometric.
```

This is the simulation, in our practice exam view. It's linked below the video. [exh] There are three exhibits along the top: the draft, the notes from a meeting with the client, and a table of rates. [open] Click one, and it opens beside the task. [colb] Column B is what the draft says. [colc] Column C is yours. The first answer comes from a list, and it's the convention for the year. The other seven are amounts, and if there's no deduction, you enter zero.

## What each exhibit is for (plan)

```screen
# Read the notes before you touch a rate
table Exhibit | What it gives you
- @p1 Draft schedule | Costs and dates, and a claim to test
- @p2 Client notes | Who sold it, what she elected, what she sold
- @p3 MACRS rates | The rate, once you know which row
--- @order
# The first line needs an answer from farther down
table To find | You first need
- @o1 Most of the amounts | @o2 A rate
- @o3 A rate | @o4 The convention
- @o5 The convention | @o6 ==@o6+0.5 What Section 179 is allowed==
```

What's each exhibit for? [p1] The draft gives you the costs and the dates. You can use those, but test the rest. [p2] The notes are where the answers are. Who sold her this? What did she elect? Is it still there at the end of the year? [p3] And the rate table is easy, once you know which row to use. [order] So don't start with a rate. [o1] Most of these amounts [o2] need one, [o3] and the rate [o4] depends on the convention. [o5] The convention depends on how much was bought late in the year, [o6] and that's measured after Section 179. So the first thing to settle is what Teresa is allowed to expense.

## Your turn first (try)

```screen
# Try it before we work it
[left 58]
list numbers
- @go Open the simulation linked below the video
- @time Give yourself about 20 minutes
- @no Fill in every cell before you open **Show Correct Answer**
[right]
countdown Come back when you're done
```

Try it yourself first. You'll get much more out of the rest of this video. [go] Open it from the link below. [time] Give yourself about 20 minutes, [no] and don't look at the correct answers until every cell is filled in. [stop] Stop the video here, and come back when you're done. [pause 8]

## Start with what is allowed (allowed)

```screen
strip 1
# Look past the asset, to the story behind it
table | What the notes say | So it gets
- @p Pickup truck | Bought from her father | @p2! No 179, and no bonus
- @m Riding mowers | $40,000 of Section 179 | @m2! $40,000 of 179
- @t Equipment trailer | Sold in October 2026 | @t2! Nothing
- @c Mowers and loader | No bonus on 7-year property | @c2! MACRS
- @y Yard paving | No special election | @y2! 100% bonus
--- @tot
strip done 1 @res 179: $40,000
# Two lines are finished already
table | Draft | Corrected
- @r1 Total Section 179 deduction | 76,000 | @a1! 40,000
- @r2 Equipment trailer | 12,000 | @a2! 0
text @basis The $12,000 is still there: it is her **basis** when she sells
```

Welcome back. Go through the notes, and look for the story behind each asset. [p] Teresa bought the pickup from her father. A parent is a related party, and used property from a related party [p2] doesn't get Section 179 or bonus depreciation. The draft expensed all of it. [m] She wants $40,000 of Section 179 for the mowers, and the notes say that the limits don't matter here, [m2] so that's fine. [t] She bought the trailer in February, and she sold it in October. An asset that comes and goes in the same year [t2] gets no depreciation at all. [c] She elected out of bonus for all 7-year property. That's the mowers and the loader, [c2] so they're on regular MACRS. [y] But the paving is 15-year property. She didn't elect out for that class, [y2] so it gets the bonus. [tot] Now you can fill in two of the lines. [r1] The total for Section 179 [res] [a1] is $40,000, for the mowers alone. [r2] And the trailer [a2] is zero. [basis] She doesn't lose that $12,000. It's her basis when she figures the gain or loss on the sale.

## What goes into the 40% test (test)

```screen
strip 2
# Test the cost after Section 179, but before bonus
table 2026 additions | Cost | In the test
- @m Riding mowers | 60,000 | @m2! 20,000
- @p Pickup truck | 36,000 | @p2! 36,000
- @t Equipment trailer | 12,000 | @t2! 0
- @l Skid-steer loader | 80,000 | @l2! 80,000
- @y Yard paving | 90,000 | @y2! 90,000
- (total) @s Total | $278,000 | @s2! $226,000
--- @q
strip done 2 @mq Mid-quarter
# The last quarter is far over the line
stack max=226000 In the test: $226,000
- @f green 170000 $170,000 ;; October and November: 75.2%
- @e gray 56000 $56,000 ;; March and June
- (mark) @line 90400 40%
table Line 1 | Draft | Corrected
- @row Convention for the additions | Half-year | @ans! **Mid-quarter**
```

Next is the convention. If more than 40% of the year's cost comes in the last three months, it's mid-quarter. So what goes into the test? [m] For the mowers, take off the Section 179 first, [m2] and that leaves $20,000. [p] The pickup [p2] goes in at its full cost, because it didn't get any Section 179. [t] The trailer [t2] stays out, because it was bought and sold in the same year. [l] The loader [l2] is $80,000. [y] And here's the one that people miss. The whole cost of the paving is going to be deducted as a bonus. But the test comes before the bonus, [y2] so all $90,000 counts. [s] That makes [s2] $226,000. [q] [e] The mowers and the pickup came in the first half of the year. [f] The loader and the paving came in October and November, $170,000 together. [line] That's 75%, and the limit is 40%. [row] So it isn't half-year. [ans] [mq] It's mid-quarter, for everything she added this year.

## Now you can use the rates (rates)

```screen
strip 3
# The quarter decides the rate
columns h=310 bare lines=3
- @r0 gray Half-year // 14.29% | 14.29
- @r1 green Quarter 1 // 25% // mowers | 25
- @r2 gray Quarter 2 // 17.85% | 17.85
- @r3 gray Quarter 3 // 10.71% | 10.71
- @r4 green Quarter 4 // 3.57% // loader | 3.57
small @r0 First-year rates for 7-year property
--- @three
strip 3
# Three assets on regular MACRS
table | Cost left × rate | Draft | Corrected
- @m Riding mowers | 20,000 × 25% | 2,858 | @m2! 5,000
- @p Pickup truck | 36,000 × 25% | 36,000 | @p2! 9,000
- @l Skid-steer loader | 80,000 × 3.57% | 80,000 | @l2! 2,856
note @same The two 25% rates are not the same one ;; @same2 7-year in quarter 1, and 5-year in quarter 2
```

Now open the rate table. [r0] The draft used 14.29% for 7-year property, whatever the month. [r1] Under mid-quarter, something from January through March gets 25%. [r2] [r3] It goes down every quarter, [r4] and for the last one, it's only 3.57%. [three] [m] The mowers came in March. $20,000 is left after Section 179, at 25%, [m2] and that's $5,000. [p] The pickup came in June, and at 8,200 pounds, it's too heavy for the cap on cars. It's 5-year property in the second quarter, and that rate [p2] gives you $9,000. [same] Those are both 25%, [same2] but they come from different columns and different rows, so don't copy one to the other. [l] The loader came in October. $80,000 at 3.57% [l2] is $2,856. The draft had $80,000, because the staff accountant missed the election.

## The paving goes the other way (paving)

```screen
strip 3
# This one was far too low
[left 54]
columns h=400 $
- @d gray Draft: 5% | 4500
- @ans! green Corrected: 100% | 90000
[right]
list plain
- @w1 15-year property
- @w2 Bonus covers 20 years or less
- @w3 Acquired after January 19, 2025
```

So far, the draft has mostly been too high. [d] For the paving, it's far too low. It took 5% of the cost, and that's $4,500. But a new parking lot is a land improvement, [w1] so it's 15-year property, [w2] and bonus covers anything up to 20. [w3] It was acquired after January 19, 2025, so the rate is 100%. Teresa wanted the bonus wherever she could get it, [ans] so all $90,000 is deducted this year. A review isn't only there to take deductions away.

## The one from 2024 (excavator)

```screen
strip done 3 @done Six lines
# An old asset keeps its old convention
timeline 0..36 pad=60
- @a 3.5 April 2024 ;; In service
- @h span gray 6..24 Half-year convention, from 2024
- @y3 span green 24..30 Half of 2026
- @s 31.5 August 2026 ;; Sold
eq @e A full third year: $52,000 × 17.49% | @e2 = $9,095
eq @e3 The year she sold it: half | @e4! **= $4,547**
```

The last asset is the oldest. [a] The excavator went into service in April 2024. You just changed the convention to mid-quarter, so do you change it here, too? No. That was only for this year's additions. [h] The excavator started on the half-year convention, and it stays there until the end. [y3] 2026 is its third year, so [e] the rate is 17.49%. [e2] That's $9,095, and it's what the draft has. But Teresa sold it [s] in August. With the half-year convention, you get half a year in the year that you sell, too, whatever the month. [e3] So take half, before you round, [e4] [done] and it's $4,547.

## The corrected schedule (total)

```screen
strip done 4 @t2 $151,403
# The corrected schedule
table tight 2026 deduction | Draft | Corrected
- @a Excavator | 9,095 | @a2! 4,547
- @b Riding mowers | 42,858 | @b2! 45,000
- @c Pickup truck | 36,000 | @c2! 9,000
- @d Equipment trailer | 12,000 | @d2! 0
- @e Skid-steer loader | 80,000 | @e2! 2,856
- @f Yard paving | 4,500 | @f2! 90,000
- (total) @t Total | $184,453 | @t2! $151,403
--- @net
strip done 4
# A total can look better than the lines
bridge h=400 $
- @n1 (start) Draft | 184453
- @n2 Lines too high | -120692
- @n3 gray Lines too low | +87642
- @n4 (total) green Corrected | 151403
```

Now put the whole schedule together. [a] The excavator is [a2] $4,547. [b] The mowers are [b2] $45,000, with the Section 179. [c] The pickup is [c2] $9,000, [d] the trailer is [d2] zero, [e] the loader is [e2] $2,856, [f] and the paving is [f2] $90,000. [t] The total [t2] is $151,403. [net] [n1] So the draft was $33,050 too high. That's bad, but the lines are a lot worse. [n2] Some of them were too high, by almost $121,000 together. [n3] And others were too low, by almost $88,000. [n4] They were hiding each other. So a total that looks about right doesn't prove anything.

## If the mistake is older (older)

```screen
# How long has it been wrong?
table The mistake is on | The fix
- @one One return | Amend that return
- @two Two or more in a row | Form 3115, with this year's return
note @base The missed years still reduce the basis ;; @base2 Even if nobody ever deducted them
```

This draft hasn't been filed, so you can just fix it. What if you find something that has been wrong for years, like an asset that nobody ever depreciated? [one] If it's wrong on only one return, you generally amend that return. [two] If it's wrong on two or more in a row, you can't. By then, it's a method of accounting, so you ask to change it, on Form 3115, with this year's return. [base] And fix it before she sells. The basis goes down by the depreciation that she could have taken, [base2] even if she never took it.

## The habits to keep (recap)

```screen
# Five habits for reviewing a schedule
recap
- @r1 Read the notes first | @r1b Who sold it, and is it still here?
- @r2 Match each election to its class | @r2b 7-year, but not 15-year
- @r3 Then run the 40% test | @r3b After Section 179, before bonus
- @r4 Leave old assets alone | @r4b They keep their convention
- @r5 Check each line | @r5b A total can hide mistakes
```

So here's what to take to your next one. [r1] Read the notes before the rates, [r1b] and ask who sold each asset, and whether it's still there. [r2] Match every election to its class. [r2b] Teresa's was for 7-year property, and nothing else. [r3] Then run the 40% test, [r3b] after Section 179, and before bonus. [r4] Leave the older assets [r4b] on the convention they started with. [r5] And check every line, [r5b] because a total can hide a lot.

## Where to go next (outro)

That's the whole simulation. [links] It's free on cpabear.com, along with more of them on depreciation, and the full chapter on reviewing a schedule. [next] In the next video, we start on income, with somebody's paycheck, and everything their employer gives them that isn't on it. [date] See you there.
