---
number: 11.6
title: Four lease questions // after day one
subtitle: Year-end, the current part, free rent, and the shelves
bear: camera
strip: Year-end | Due next year | Free rent | The shelves
links: Lease Accounting: the chapter, practice questions, and simulations
---

## The numbers start to move (hook)

```screen
[left 46]
image shelves 4:3 ;; The same warehouse, now full, with tall new shelves and a forklift at work
[right]
# A year later, the numbers have moved
table The lease | The question
- @a Conveyor | What is owed at year-end?
- @b Forklifts | What is due next year?
- @c Office | What does free rent cost?
- @d Warehouse | What life do shelves get?
```

In the last video, Bear Co. measured four leases on the first day. That's the easy part, because nothing has moved yet. Now it's a year later, and the exam has new questions. [a] What does Bear owe on the conveyor at year-end? [b] How much of the forklift lease is due next year? [c] What does an office cost while the rent is free? [d] And how long do the new shelves in the warehouse count? [title] Four short problems, and one rule for each. Let's go.

## Problem 1: the conveyor at year-end (yearend)

```screen
strip 1
# What does Bear owe on December 31, Year 1?
[left 58]
table tight
- @l Liability on January 1 | $58,213
- @r Rent each January 1 | $20,000
- @p Paid so far | $20,000
- @i Rate | 6%
[right]
countdown
```

First, the conveyor. [l] The liability was $58,213 on January 1, [r] and Bear pays its rent of $20,000 every January 1. [p] The first payment was made on day one, and the $58,213 is what was left after it. [i] The rate is 6%. So what does Bear owe on December 31 of the same year? [stop] Stop the video here, and work it out. [pause 8]

## The conveyor, worked (yearendtwo)

```screen
strip 1
# No payment falls in the year, so the debt grows
timeline 0..12 pad=170
- @none span green 0..11.8 Interest only
- @day 0 January 1, Year 1 ;; Paid $20,000
- @ye 11.8 Year-end ;; Next rent is due tomorrow
--- @t1
# So Bear owes more than it did on day one
table
- @t1 Liability after the first payment | $58,213
- @t2 Interest for the year, at 6% | 3,493
- @t3 (total) Liability on December 31 | $61,706
strip done 1 @t3 $61,706
note @miss If you got $41,706, you paid too soon ;; That $20,000 goes out on January 1, Year 2
```

Look at the calendar. [day] Bear paid on the first day of Year 1. [ye] The next payment is due the day after year-end. [none] So between those two dates, Bear pays nothing at all, and the debt just collects interest. [t1] Start with $58,213. [t2] 6% of that is $3,493. [t3] Add it, and Bear owes $61,706. That feels strange, because you expect a debt to go down. [miss] If you got $41,706, you took away a payment that hasn't happened yet. Always check the date of the payment before you touch the balance.

## Problem 2: the forklifts, due next year (current)

```screen
strip 2
# How much is current at the end of Year 1?
[left 58]
table tight
- @l Liability on January 1 | $77,965
- @r Rent each December 31 | $22,500
- @i Rate | 6%
[right]
countdown
```

Next, the forklifts. [l] They started at $77,965, [r] and $22,500 of rent is paid at the end of every year. [i] The rate is 6% again. Bear is preparing its balance sheet at the end of Year 1, just after the first payment. How much of the liability is current? [stop] Stop the video here, and work it out. [pause 8]

## The forklifts, worked (currenttwo)

```screen
strip 2
# Current means next year's principal
table | Interest | Principal | Balance
- @s0 Day one | | | $77,965
- @y1 Year 1 | @i1 4,678 | @p1 17,822 | @b1 60,143
- @y2 Year 2 | @i2 3,609 | @p2 ==@cur 18,891== | @b2 41,252
eq @cur Current: **$18,891** | @non  [q:Noncurrent: $41,252]
strip done 2 @cur $18,891
note @miss Not the whole $22,500 ;; $3,609 of it is interest for Year 2, which Bear doesn't owe yet
```

You need two rows of the schedule. [s0] Start with $77,965. [y1] In Year 1, [i1] interest is 6% of that, which is $4,678. [p1] The rest of the $22,500 is principal, $17,822, [b1] and that leaves $60,143. That's the total at year-end. Now, how much of it goes away next year? [y2] Run Year 2. [i2] Interest is $3,609, [p2] so $18,891 is principal, [b2] and $41,252 will still be there. [cur] So the current part is $18,891, [non] and the rest is noncurrent. [miss] Why not the whole $22,500? Because part of that payment is interest for Year 2, and on the last day of Year 1, that interest hasn't built up yet. And if you got $17,822, that's the principal from the year that just ended.

## Problem 3: six months free (free)

```screen
strip 3
# What is the lease cost in Year 1?
[left 58]
table tight
- @t An operating lease | 3 years
- @r Rent each month | $6,000
- @f Free | The first 6 months
[right]
countdown
```

Bear needs an office, too. [t] It's an operating lease, for three years. [r] The rent is $6,000 a month, [f] and to get Bear to sign, the landlord made the first six months free. What is Bear's lease cost for Year 1? [stop] Stop the video here, and work it out. [pause 8]

## The office, worked (freetwo)

```screen
strip 3
# Spread what Bear pays over all 36 months
stack max=36 36 months in the office
- @fr gray 6 6 months ;; Free
- @pay green 30 30 payments ;; $6,000 each
eq @pay+0.5 30 × $6,000 | @all **= $180,000**
eq @sp $180,000 ÷ 3 years | @cost **= $60,000 a year**
strip done 3 @cost $60,000
--- @two
# Cost and cash don't match in Year 1
columns h=420 $
- @c1 Paid | 36000
- @c2 Lease cost | 60000
note @gap Bear has $24,000 of accrued rent ;; So the right-of-use asset is $24,000 less than the liability
```

Free months aren't free, really. The landlord just built them into the price. So take everything that Bear will pay, and spread it over every month that Bear has the office, including the free ones. There are 36 months. [fr] Six of them are free, [pay] so there are only 30 payments. 30 times $6,000 [all] is $180,000. [sp] Divide that by three years, [cost] and the cost is $60,000 a year. If you got $72,000, you counted the free months as if Bear paid for them. [two] And if you got $36,000, that's the cash. [c1] In Year 1, Bear pays for only six months, [c2] but it uses the office for all twelve. [gap] So at the end of the year, Bear has $24,000 of cost that it hasn't paid for. That's called accrued rent, and it's why the right-of-use asset ends up $24,000 below the liability.

## Problem 4: the shelves (shelves)

```screen
strip 4
# How much amortization on the shelves in Year 3?
[left 58]
table tight
- @c Cost of the shelves | $96,000
- @d Built on | January 1, Year 3
- @u They will last | 10 years
- @t Lease term, from Year 1 | 8 years
- @n Residual value | $0
[right]
countdown
```

The last problem isn't about the rent at all. It's about what Bear adds to the building. [c] Bear spends $96,000 on shelves, bolted to the floor, [d] and they're ready on January 1 of Year 3. [u] They'll last for 10 years. [t] The lease on the warehouse runs for eight years, and it started in Year 1. [n] The shelves stay with the building, and they'll be worth nothing to Bear in the end. How much amortization does Bear record in Year 3? [stop] Stop the video here, and work it out. [pause 8]

## The shelves, worked (shelvestwo)

```screen
strip 4
# Use the shorter one: the life, or the lease that is left
timeline 0..12 pad=170 up=1
- @left span green 2..8 6 years left
- @life span gray 2..12 row=2 10 years of use
- @st 0 Day one
- @blt 2 Year 3 ;; Shelves
- @over 8 The lease ends
eq @calc $96,000 ÷ 6 years | @tot **= $16,000**
strip done 4 @tot $16,000
--- @wrong
# Two ways to miss it, and one exception
table tight If you got | You probably
- @x1 $9,600 | Used the 10 years that the shelves last
- @x2 $12,000 | Used all 8 years of the lease
note @cc When $9,600 is right ;; The landlord is under common control with Bear, such as its own parent. Then use the life of the shelves
```

Shelves that are bolted to someone else's floor are a leasehold improvement. You amortize them over their useful life, or over what's left of the lease, whichever is shorter. [life] The shelves would last for 10 years. [st] The lease started on day one, [blt] but the shelves weren't there until Year 3. [over] And the lease ends after Year 8, [left] so only six years are left. Six is shorter. [calc] $96,000, divided by six, [tot] is $16,000 a year. [wrong] Here are the two misses. [x1] $9,600 uses the full life of the shelves, but Bear won't be there to use them. [x2] $12,000 uses all eight years of the lease, but two of those are already gone. [cc] There's one exception. Suppose the landlord is Bear's own parent company. Then the two are under common control, and Bear uses the life of the shelves, as long as it keeps using the building.

## One rule for each (recap)

```screen
# One rule for each question
recap
- @r1 What is owed at year-end | Add interest, then check the dates
- @r2 What is current | Next year's principal
- @r3 What free rent costs | All the rent ÷ all the years
- @r4 How long improvements count | The shorter: life, or lease left
```

Let's put the four rules next to each other. [r1] For the balance at year-end, add the interest, and check the date of the next payment. [r2] The current part is next year's principal, and not next year's payment. [r3] When some of the rent is free, take all of the rent, and spread it over all of the years. [r4] And improvements last as long as the shorter one, their own life, or the lease that's left.

## Your turn (question)

Here's one from the book, about how leases look on the balance sheet. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# Name the line, and never mix the two kinds
answers
- @ok Finance lease ROU assets in property and equipment... ;; Fine, as long as the notes say so
- @x1 Finance and operating lease ROU assets combined... ;; The two kinds never share a line
- @x2 The whole of next year's lease payments... ;; Part of them is next year's interest
- @x3 Operating lease liabilities presented in full... ;; They have a current part, too
```

[x1] Start with the one that's never allowed. A finance lease and an operating lease can't share a line, even if the notes explain it. [x2] The next one you just did. The current part is principal, and not the whole payment. [x3] And operating leases get split into current and noncurrent, the same as finance leases. [ok] That leaves the first one. Bear could put its finance leases in with property and equipment, as long as the notes say that they're in there.

## Where to go next (outro)

That's a full year of leases. [links] The chapter, with practice questions and simulations, is free on cpabear.com. [next] In the next video, we'll take on a whole simulation, with rent that follows an index, and a renewal that changes the numbers. [date] See you there.
