---
number: 7.1
title: MACRS and // its conventions
subtitle: How long, how fast, and when the first year starts
bear: hourglass
---

## The March copier (hook)

```screen
[left 44]
image copy-shop 4:3 ;; A koala behind the counter of a small copy shop, next to a big new copier with a ribbon on it
[right]
# Why did the March copier change?
table Its first-year depreciation | Amount
- @a On its own | $12,000
- @n With a second copier | @b $21,000
text @same The same copier, and the same price
```

Koala Inc. runs a copy shop. In March 2026, it buys a copier for $60,000, and it works out the first year of tax depreciation. [a] $12,000. Then, in November, it buys a second copier. [n] And now the deduction for the first one, the one from March, [b] is $21,000. [same] Nobody touched that copier. It cost the same, and it went into service on the same day. So how can something you buy in November change the deduction for something you bought in March? [title] In this video, we'll follow Koala's purchases for three years, and you'll see how MACRS turns a cost into a deduction.

## Which class (class)

```screen
# First: how many years?
columns h=400
- @c1 gray Copiers | 5
- @c2 gray Office furniture | 7
- @c3 gray Parking lots | 15
- @c4 gray Rental homes | 27.5
- @c5 gray Stores and offices | 39
text @land **Land is never depreciable**, so take it out of the price first
```

MACRS is the tax system for depreciation. You don't have to guess how long something will last. The law puts it in a class, and the class gives you the years. [c1] Copiers, computers, and cars are 5-year property. [c2] Office furniture and fixtures are 7-year, and so is anything that doesn't have a class of its own. [c3] Parking lots, fences, and sidewalks are land improvements, and those take 15 years. [c4] A building that people rent as their home is 27.5. [c5] And a store, an office, or a warehouse is 39. [land] But the land under it never gets a deduction. When one price covers both, take the land out first.

## Which method (rate)

```screen
# Second: how fast?
table Property | Method
- @m1 3-, 5-, 7-, and 10-year | 200% declining balance
- @m2 Most 15- and 20-year | 150% declining balance
- @m3 Buildings | Straight-line
eq @r The copier: 2 ÷ 5 years | @r2 **= 40% a year**
```

The class also gives you the method. [m1] For most equipment, it's 200% declining balance. That's twice the straight-line rate, so more of the deduction comes early. [m2] Most 15- and 20-year property uses 150%. [m3] And buildings are straight-line. [r] So for the copier, take 2, divide by 5 years, [r2] and you get 40% a year, of whatever hasn't been deducted yet.

## The half-year convention (half)

```screen
# Third: when does the first year start?
svg h=262
<g><rect x="0" y="62" width="129" height="120" fill="var(--track)" /><rect x="0" y="62" width="129" height="4" fill="var(--line)" /><rect x="141" y="62" width="129" height="120" fill="var(--track)" /><rect x="141" y="62" width="129" height="4" fill="var(--line)" /><rect x="282" y="62" width="129" height="120" fill="var(--track)" /><rect x="282" y="62" width="129" height="4" fill="var(--line)" /><rect x="423" y="62" width="129" height="120" fill="var(--track)" /><rect x="423" y="62" width="129" height="4" fill="var(--line)" /><rect x="564" y="62" width="129" height="120" fill="var(--track)" /><rect x="564" y="62" width="129" height="4" fill="var(--line)" /><rect x="705" y="62" width="129" height="120" fill="var(--track)" /><rect x="705" y="62" width="129" height="4" fill="var(--line)" /><rect x="846" y="62" width="129" height="120" fill="var(--track)" /><rect x="846" y="62" width="129" height="4" fill="var(--line)" /><rect x="987" y="62" width="129" height="120" fill="var(--track)" /><rect x="987" y="62" width="129" height="4" fill="var(--line)" /><rect x="1128" y="62" width="129" height="120" fill="var(--track)" /><rect x="1128" y="62" width="129" height="4" fill="var(--line)" /><rect x="1269" y="62" width="129" height="120" fill="var(--track)" /><rect x="1269" y="62" width="129" height="4" fill="var(--line)" /><rect x="1410" y="62" width="129" height="120" fill="var(--track)" /><rect x="1410" y="62" width="129" height="4" fill="var(--line)" /><rect x="1551" y="62" width="129" height="120" fill="var(--track)" /><rect x="1551" y="62" width="129" height="4" fill="var(--line)" /></g>
<column x="846" y="62" width="129" height="120" class="green" data-at="h+0.10" data-fx="fade" />
<column x="987" y="62" width="129" height="120" class="green" data-at="h+0.17" data-fx="fade" />
<column x="1128" y="62" width="129" height="120" class="green" data-at="h+0.24" data-fx="fade" />
<column x="1269" y="62" width="129" height="120" class="green" data-at="h+0.31" data-fx="fade" />
<column x="1410" y="62" width="129" height="120" class="green" data-at="h+0.38" data-fx="fade" />
<column x="1551" y="62" width="129" height="120" class="green" data-at="h+0.45" data-fx="fade" />
<icon name="shopping-cart" x="346.5" y="0" size="46" data-at="buy" />
<g><text class="sm ax" x="64.5" y="226" text-anchor="middle">Jan</text><text class="sm ax" x="205.5" y="226" text-anchor="middle">Feb</text><text class="sm ax" x="346.5" y="226" text-anchor="middle">Mar</text><text class="sm ax" x="487.5" y="226" text-anchor="middle">Apr</text><text class="sm ax" x="628.5" y="226" text-anchor="middle">May</text><text class="sm ax" x="769.5" y="226" text-anchor="middle">Jun</text><text class="sm ax" x="910.5" y="226" text-anchor="middle">Jul</text><text class="sm ax" x="1051.5" y="226" text-anchor="middle">Aug</text><text class="sm ax" x="1192.5" y="226" text-anchor="middle">Sep</text><text class="sm ax" x="1333.5" y="226" text-anchor="middle">Oct</text><text class="sm ax" x="1474.5" y="226" text-anchor="middle">Nov</text><text class="sm ax" x="1615.5" y="226" text-anchor="middle">Dec</text></g>
eq @e $60,000 × 40% × 1/2 | @e2 **= $12,000**
--- @six
# So 5-year property takes six tax years
columns h=330 $ bare lines=2
- @y1 green 2026 // $12,000 | 12000
- @y2 gray 2027 // $19,200 | 19200
- @y3 gray 2028 // $11,520 | 11520
- @y4 gray 2029 // $6,912 | 6912
- @y4+0.4 gray 2030 // $6,912 | 6912
- @y6 green 2031 // $3,456 | 3456
note @trap Table rates go on the full cost, every year ;; @tab 20%, 32%, 19.20%, 11.52%, 11.52%, 5.76%
```

Now the first year. There are two ways to deduct a lot more of it, Section 179 and bonus depreciation. They're in the next video, so in this one, Koala always turns them both down. [buy] It bought the copier in March, so does it get 10 months? No. It depends on the convention, and for equipment, you start with the half-year convention. Whatever day you bought it, [h] you act as if it was the middle of the year. So it's six months, for a copier from January or from December. [e] $60,000, times 40%, times a half, [e2] is $12,000. That's our first number. [six] Suppose that Koala buys nothing else this year, and look at the whole life of this copier. [y1] After 2026, it still has $48,000 to go. [y2] So 2027 is 40% of that. [y3] 2028 is 40% of what's left after that. [y4] Then straight-line on the rest catches up, and MACRS switches to it. [y6] And since the first year was only half a year, the other half shows up at the end, in a sixth tax year. If Koala sells it before then, it gets half a year for the year of the sale, too. [trap] On the exam, you'll often get a table of rates. [tab] Use each rate on the full $60,000, not on what's left. The table has already done the shrinking for you.

## The 40% test (test)

```screen
# How much came in the last quarter?
stack max=160000 Bought in 2026: $160,000
- @n green 100000 $100,000 ;; @pct November: 62.5%
- @m gray 60000 $60,000 ;; March
- (mark) @line 64000 40%
table @out Does it count in the test? | Answer
- @o1 Buildings | No, they have their own convention
- @o2 Cost expensed under Section 179 | No, it comes off first
- @o3 Bonus depreciation | Yes, the cost still counts
```

But Koala did buy something else. [n] In November, it spent $100,000 on a bigger copier, [m] so that's $160,000 for the year. And here's the weak spot in the half-year convention. You could buy everything in the last week of December, and still get six months. So the law has a test. How much of what you bought this year went into service in the last three months? [pct] For Koala, it's 62.5%. [line] The limit is 40%. If you go over it, you lose the half-year convention, and not only for the late purchase. You lose it for everything in the test. [out] But some things stay out of it. [o1] Buildings do, because they have a convention of their own. [o2] And so does any cost that you expense under Section 179, because that comes off first. [o3] Bonus depreciation is different. That cost still counts, even if you deduct all of it.

## The mid-quarter convention (quarter)

```screen
# Each copier starts in the middle of its quarter
svg h=476
<g><rect x="372" y="62" width="99" height="104" fill="var(--track)" /><rect x="372" y="62" width="99" height="4" fill="var(--line)" /><rect x="481" y="62" width="99" height="104" fill="var(--track)" /><rect x="481" y="62" width="99" height="4" fill="var(--line)" /><rect x="590" y="62" width="99" height="104" fill="var(--track)" /><rect x="590" y="62" width="99" height="4" fill="var(--line)" /><rect x="699" y="62" width="99" height="104" fill="var(--track)" /><rect x="699" y="62" width="99" height="4" fill="var(--line)" /><rect x="808" y="62" width="99" height="104" fill="var(--track)" /><rect x="808" y="62" width="99" height="4" fill="var(--line)" /><rect x="917" y="62" width="99" height="104" fill="var(--track)" /><rect x="917" y="62" width="99" height="4" fill="var(--line)" /><rect x="1026" y="62" width="99" height="104" fill="var(--track)" /><rect x="1026" y="62" width="99" height="4" fill="var(--line)" /><rect x="1135" y="62" width="99" height="104" fill="var(--track)" /><rect x="1135" y="62" width="99" height="4" fill="var(--line)" /><rect x="1244" y="62" width="99" height="104" fill="var(--track)" /><rect x="1244" y="62" width="99" height="4" fill="var(--line)" /><rect x="1353" y="62" width="99" height="104" fill="var(--track)" /><rect x="1353" y="62" width="99" height="4" fill="var(--line)" /><rect x="1462" y="62" width="99" height="104" fill="var(--track)" /><rect x="1462" y="62" width="99" height="4" fill="var(--line)" /><rect x="1571" y="62" width="99" height="104" fill="var(--track)" /><rect x="1571" y="62" width="99" height="4" fill="var(--line)" /></g>
<column x="530.5" y="62" width="49.5" height="104" class="green" data-at="q1+0.10" data-fx="fade" />
<column x="590" y="62" width="99" height="104" class="green" data-at="q1+0.17" data-fx="fade" />
<column x="699" y="62" width="99" height="104" class="green" data-at="q1+0.24" data-fx="fade" />
<column x="808" y="62" width="99" height="104" class="green" data-at="q1+0.31" data-fx="fade" />
<column x="917" y="62" width="99" height="104" class="green" data-at="q1+0.38" data-fx="fade" />
<column x="1026" y="62" width="99" height="104" class="green" data-at="q1+0.45" data-fx="fade" />
<column x="1135" y="62" width="99" height="104" class="green" data-at="q1+0.52" data-fx="fade" />
<column x="1244" y="62" width="99" height="104" class="green" data-at="q1+0.59" data-fx="fade" />
<column x="1353" y="62" width="99" height="104" class="green" data-at="q1+0.66" data-fx="fade" />
<column x="1462" y="62" width="99" height="104" class="green" data-at="q1+0.73" data-fx="fade" />
<column x="1571" y="62" width="99" height="104" class="green" data-at="q1+0.80" data-fx="fade" />
<icon name="shopping-cart" x="639.5" y="0" size="46" data-at="q1" />
<g data-at="q1"><text x="0" y="110">March copier</text><text class="ax" x="0" y="156">10.5 months</text></g>
<g><rect x="372" y="264" width="99" height="104" fill="var(--track)" /><rect x="372" y="264" width="99" height="4" fill="var(--line)" /><rect x="481" y="264" width="99" height="104" fill="var(--track)" /><rect x="481" y="264" width="99" height="4" fill="var(--line)" /><rect x="590" y="264" width="99" height="104" fill="var(--track)" /><rect x="590" y="264" width="99" height="4" fill="var(--line)" /><rect x="699" y="264" width="99" height="104" fill="var(--track)" /><rect x="699" y="264" width="99" height="4" fill="var(--line)" /><rect x="808" y="264" width="99" height="104" fill="var(--track)" /><rect x="808" y="264" width="99" height="4" fill="var(--line)" /><rect x="917" y="264" width="99" height="104" fill="var(--track)" /><rect x="917" y="264" width="99" height="4" fill="var(--line)" /><rect x="1026" y="264" width="99" height="104" fill="var(--track)" /><rect x="1026" y="264" width="99" height="4" fill="var(--line)" /><rect x="1135" y="264" width="99" height="104" fill="var(--track)" /><rect x="1135" y="264" width="99" height="4" fill="var(--line)" /><rect x="1244" y="264" width="99" height="104" fill="var(--track)" /><rect x="1244" y="264" width="99" height="4" fill="var(--line)" /><rect x="1353" y="264" width="99" height="104" fill="var(--track)" /><rect x="1353" y="264" width="99" height="4" fill="var(--line)" /><rect x="1462" y="264" width="99" height="104" fill="var(--track)" /><rect x="1462" y="264" width="99" height="4" fill="var(--line)" /><rect x="1571" y="264" width="99" height="104" fill="var(--track)" /><rect x="1571" y="264" width="99" height="4" fill="var(--line)" /></g>
<column x="1511.5" y="264" width="49.5" height="104" class="green" data-at="q4+0.10" data-fx="fade" />
<column x="1571" y="264" width="99" height="104" class="green" data-at="q4+0.17" data-fx="fade" />
<icon name="shopping-cart" x="1511.5" y="202" size="46" data-at="q4" />
<g data-at="q4"><text x="0" y="312">November copier</text><text class="ax" x="0" y="358">1.5 months</text></g>
<path class="gr" d="M372 398H689" /><text class="sm ax" x="530.5" y="446" text-anchor="middle">First quarter</text>
<path class="gr" d="M699 398H1016" /><text class="sm ax" x="857.5" y="446" text-anchor="middle">Second quarter</text>
<path class="gr" d="M1026 398H1343" /><text class="sm ax" x="1184.5" y="446" text-anchor="middle">Third quarter</text>
<path class="gr" d="M1353 398H1670" /><text class="sm ax" x="1511.5" y="446" text-anchor="middle">Last quarter</text>

--- @math
# One copier gains, but the year loses
table First-year depreciation | Half-year | Mid-quarter
- @mar March: $60,000 | 12,000 | ==@mq1 21,000==
- @nov November: $100,000 | 20,000 | @mq2 5,000
- (total) @tot Total for 2026 | $32,000 | @mq3 $26,000
```

What you get in its place is the mid-quarter convention. Now each asset starts in the middle of the quarter that you bought it in. [q1] March is in the first quarter, so the first copier starts in the middle of February. That's 10.5 months. [q4] November is in the last quarter, so the second one starts in the middle of November. It gets only a month and a half. [math] And that's how the March copier changed. [mar] $60,000, times 40%, times 10.5 out of 12, [mq1] is $21,000. [nov] But look at the other one. With half a year, it would have been $20,000. [mq2] Now it's $5,000. [tot] Put them together, and Koala deducts $26,000. [mq3] That's $6,000 less than the half-year convention would have given it. So the first copier got a better deal, but the company didn't.

## The mid-month convention (month)

```screen
# A building starts in the middle of its month
svg h=262
<g><rect x="0" y="62" width="129" height="120" fill="var(--track)" /><rect x="0" y="62" width="129" height="4" fill="var(--line)" /><rect x="141" y="62" width="129" height="120" fill="var(--track)" /><rect x="141" y="62" width="129" height="4" fill="var(--line)" /><rect x="282" y="62" width="129" height="120" fill="var(--track)" /><rect x="282" y="62" width="129" height="4" fill="var(--line)" /><rect x="423" y="62" width="129" height="120" fill="var(--track)" /><rect x="423" y="62" width="129" height="4" fill="var(--line)" /><rect x="564" y="62" width="129" height="120" fill="var(--track)" /><rect x="564" y="62" width="129" height="4" fill="var(--line)" /><rect x="705" y="62" width="129" height="120" fill="var(--track)" /><rect x="705" y="62" width="129" height="4" fill="var(--line)" /><rect x="846" y="62" width="129" height="120" fill="var(--track)" /><rect x="846" y="62" width="129" height="4" fill="var(--line)" /><rect x="987" y="62" width="129" height="120" fill="var(--track)" /><rect x="987" y="62" width="129" height="4" fill="var(--line)" /><rect x="1128" y="62" width="129" height="120" fill="var(--track)" /><rect x="1128" y="62" width="129" height="4" fill="var(--line)" /><rect x="1269" y="62" width="129" height="120" fill="var(--track)" /><rect x="1269" y="62" width="129" height="4" fill="var(--line)" /><rect x="1410" y="62" width="129" height="120" fill="var(--track)" /><rect x="1410" y="62" width="129" height="4" fill="var(--line)" /><rect x="1551" y="62" width="129" height="120" fill="var(--track)" /><rect x="1551" y="62" width="129" height="4" fill="var(--line)" /></g>
<column x="628.5" y="62" width="64.5" height="120" class="green" data-at="h+0.10" data-fx="fade" />
<column x="705" y="62" width="129" height="120" class="green" data-at="h+0.17" data-fx="fade" />
<column x="846" y="62" width="129" height="120" class="green" data-at="h+0.24" data-fx="fade" />
<column x="987" y="62" width="129" height="120" class="green" data-at="h+0.31" data-fx="fade" />
<column x="1128" y="62" width="129" height="120" class="green" data-at="h+0.38" data-fx="fade" />
<column x="1269" y="62" width="129" height="120" class="green" data-at="h+0.45" data-fx="fade" />
<column x="1410" y="62" width="129" height="120" class="green" data-at="h+0.52" data-fx="fade" />
<column x="1551" y="62" width="129" height="120" class="green" data-at="h+0.59" data-fx="fade" />
<icon name="store" x="628.5" y="0" size="46" data-at="buy" />
<g><text class="sm ax" x="64.5" y="226" text-anchor="middle">Jan</text><text class="sm ax" x="205.5" y="226" text-anchor="middle">Feb</text><text class="sm ax" x="346.5" y="226" text-anchor="middle">Mar</text><text class="sm ax" x="487.5" y="226" text-anchor="middle">Apr</text><text class="sm ax" x="628.5" y="226" text-anchor="middle">May</text><text class="sm ax" x="769.5" y="226" text-anchor="middle">Jun</text><text class="sm ax" x="910.5" y="226" text-anchor="middle">Jul</text><text class="sm ax" x="1051.5" y="226" text-anchor="middle">Aug</text><text class="sm ax" x="1192.5" y="226" text-anchor="middle">Sep</text><text class="sm ax" x="1333.5" y="226" text-anchor="middle">Oct</text><text class="sm ax" x="1474.5" y="226" text-anchor="middle">Nov</text><text class="sm ax" x="1615.5" y="226" text-anchor="middle">Dec</text></g>
[left 47]
table The shop building | Amount
- @p Price | $900,000
- @l Land | (120,000)
- (total) @b Building | $780,000
[right]
eq @y $780,000 ÷ 39 | @y2 = $20,000 a year
eq @f $20,000 × 7.5/12 | @f2 **= $12,500**
```

In May 2027, Koala buys the building that its shop is in. [p] It pays $900,000, [l] and $120,000 of that is for the land. [b] So the building is $780,000. [y] A shop is 39-year property, on the straight-line method, [y2] so that's $20,000 a year. And a building uses the mid-month convention. [buy] Whatever day in May Koala bought it, it starts in the middle of the month. [h] So count half of May, and then June through December. That's 7.5 months, [f] and the first year [f2] is $12,500. It works the same way when Koala sells it. If that's in September, the last year is January through August, and half of September.

## Your turn with Koala (try)

```screen
# 2028: how much for the copiers?
[left 60]
table Koala buys | Cost
- @a Copiers, in May | $70,000
- @b Copiers, in October | $30,000
- @c A store building, in December | $800,000
[right]
countdown
--- @done
# Take the building out before you test
stack max=100000 The copiers: $100,000
- @o green 30000 $30,000 ;; October: 30%
- @m gray 70000 $70,000 ;; May
- (mark) @line 40000 40%
eq @e $100,000 × 40% × 1/2 | @e2 **= $20,000**
```

Now you try it. In 2028, Koala opens a second shop. [a] It buys copiers in May for $70,000, [b] more copiers in October for $30,000, [c] and a store building in December for $800,000. Which convention do the copiers use, and what's their first-year depreciation, with the same 40% rate? [stop] Stop the video here, and work it out. [pause 8] [done] Did you put the building in the test? Then you got over 90% in the last quarter, and you used mid-quarter. But the building doesn't count. [m] So you have $100,000 of copiers, [o] and 30% of that came in October. [line] That's under the line, and the half-year convention stays. [e] $100,000, times 40%, times a half, [e2] is $20,000. The building just goes its own way, with the mid-month convention.

## Before you multiply anything (recap)

```screen
# Five questions for every purchase
recap
- @r1 How many years? | @r1b By its class, and never for land
- @r2 How fast? | @r2b 200%, 150%, or straight-line
- @r3 Is it a building? | @r3b Mid-month
- @r4 Over 40% in the last quarter? | @r4b Mid-quarter, for all but buildings
- @r5 None of these? | @r5b Half-year
```

Here it is on one screen. [r1] How many years does it take? [r1b] That's the class. [r2] How fast? [r2b] The class tells you that, too. Then find the convention. [r3] If it's a building, [r3b] it's mid-month. [r4] For everything else, run the test. If more than 40% came in the last quarter, [r4b] it's mid-quarter, for all of it. [r5] And if not, [r5b] it's the half-year convention.

## Your turn (question)

Here's one from the book. Panda buys an office building, and some furniture in the same month. You need the first year's depreciation for the building. Two things in there don't belong in your answer, so watch for them. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# Take out the land, then count the months
[left 54]
table tight Panda's building | Amount
- @a Price | $1,170,000
- @l Land | (195,000)
- (total) @c Building | $975,000
- @d A year: ÷ 39 | 25,000
- (hl@e+0.5) @e 2026: × 4.5/12 | 9,375
[right]
answers
- @x1 $8,333 ;; Starts in September
- @ok $9,375
- @x2 $11,250 ;; Depreciates the land
- @x3 $12,500 ;; Takes half a year
```

[a] Start with the price, [l] and take out the land. [c] That leaves $975,000 for the building. [d] It's an office, so divide by 39 years, and you get $25,000 a year. Panda bought it in August, so count half of August, and then September through December. That's 4.5 months, [e] and [ok] the answer is $9,375. The furniture is 7-year property, with a convention of its own. It doesn't change a thing here. [x1] If you got $8,333, you started in September, and lost half a month. [x2] $11,250 depreciates the land. [x3] And $12,500 takes half a year. That's for equipment, not for buildings.

## Where to go next (outro)

So the next time a deduction looks wrong, check what else the company bought that year. [links] The full chapter is free on cpabear.com, along with practice questions, and a simulation where a company buys two buildings and sells an old one. [next] In the next video, a business deducts a whole machine in its first year, and you'll see when it can't. [date] See you there.
