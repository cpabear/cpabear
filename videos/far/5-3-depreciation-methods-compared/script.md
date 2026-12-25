---
number: 5.3
title: Depreciation methods compared
subtitle: The same total, at a different speed
bear: chart
links: Property, Plant, and Equipment: the chapter, practice questions, and simulations
---

## Three right answers (hook)

```screen
# One machine, and three right answers
[left 34]
big Panda's machine
table
- @cost Cost | $100,000
- @life Useful life | 5 years
- @salv Salvage value | $10,000
[right]
columns h=470 $
- @o1 gray Method A | $18,000
- @o2 gray Method B | $30,000
- @o3 gray Method C | $40,000
small @ask Depreciation expense for the first year
```

[cost] Panda Industries buys a machine for $100,000. [life] It'll last five years, [salv] and then Panda expects to sell it for $10,000. [ask] So how much depreciation goes in the first year? [o1] It could be $18,000. [o2] It could be $30,000. [o3] Or it could be $40,000. All three are right. [title] In this video, we'll run this one machine through every method on the exam, put them on one chart, and see how they lead to the same place.

## What depreciation is (what)

```screen
# Depreciation spreads the cost
stack max=100 What Panda paid: $100,000
- @base green 90 $90,000 ;; The depreciable base, used up over five years
- @salv gray 10 $10,000 ;; Salvage
text @eqb Cost - salvage value **= depreciable base**
note @mkt Market value does not matter here ;; @mkt2 Depreciation spreads what Panda paid. It does not follow the price.
```

First, what are we doing here? Panda paid $100,000, [salv] and it expects to get $10,000 back at the end. That's the salvage value. [base] The other $90,000 gets used up along the way, so it has to become an expense, a piece at a time. [eqb] That $90,000 is called the depreciable base. [mkt] Notice what's missing: the machine's market value. [mkt2] If a question tells you that the fair value is $70,000 this year, that's just there to distract you. Depreciation spreads out a cost. It doesn't try to follow the price.

## Straight-line (sl)

```screen
# Straight-line: the same amount every year
columns h=420 max=26000 $
- @bars gray Year 1 | $18,000
- @bars+0.3 gray Year 2 | $18,000
- @bars+0.6 gray Year 3 | $18,000
- @bars+0.9 gray Year 4 | $18,000
- @bars+1.2 gray Year 5 | $18,000
eq @f1 $90,000 ÷ 5 years | @f2 **= $18,000 a year**
```

Start with the easy one. Straight-line. [f1] Take the depreciable base, $90,000, and divide it by five years. [f2] That's $18,000, [bars] and every year is the same.

## Sum-of-the-years'-digits (syd)

```screen
# Sum-of-the-years'-digits: 15 blocks
svg h=410
<g data-at="b1" data-fx="fade"><g fill="var(--tint)"><rect x="60" y="0" width="200" height="62" rx="8" /><rect x="60" y="70" width="200" height="62" rx="8" /><rect x="60" y="140" width="200" height="62" rx="8" /><rect x="60" y="210" width="200" height="62" rx="8" /><rect x="60" y="280" width="200" height="62" rx="8" /></g><text x="160" y="394" text-anchor="middle" font-weight="600">Year 1</text></g>
<g data-at="b2" data-fx="fade"><g fill="var(--track)"><rect x="400" y="70" width="200" height="62" rx="8" /><rect x="400" y="140" width="200" height="62" rx="8" /><rect x="400" y="210" width="200" height="62" rx="8" /><rect x="400" y="280" width="200" height="62" rx="8" /></g><text x="500" y="394" text-anchor="middle" font-weight="600">Year 2</text></g>
<g data-at="b3" data-fx="fade"><g fill="var(--track)"><rect x="740" y="140" width="200" height="62" rx="8" /><rect x="740" y="210" width="200" height="62" rx="8" /><rect x="740" y="280" width="200" height="62" rx="8" /></g><text x="840" y="394" text-anchor="middle" font-weight="600">Year 3</text></g>
<g data-at="b4" data-fx="fade"><g fill="var(--track)"><rect x="1080" y="210" width="200" height="62" rx="8" /><rect x="1080" y="280" width="200" height="62" rx="8" /></g><text x="1180" y="394" text-anchor="middle" font-weight="600">Year 4</text></g>
<g data-at="b5" data-fx="fade"><g fill="var(--track)"><rect x="1420" y="280" width="200" height="62" rx="8" /></g><text x="1520" y="394" text-anchor="middle" font-weight="600">Year 5</text></g>
<g data-at="sum" data-fx="fade"><text x="1010" y="44" font-weight="600">5 + 4 + 3 + 2 + 1 = 15</text></g>
<g data-at="short" data-fx="fade"><text class="ax" x="1010" y="104">The shortcut: 5 × 6 ÷ 2 = 15</text></g>
eq @each $90,000 ÷ 15 blocks | **= $6,000 a block**
--- @amts
# The fraction counts down
table tight Year | Fraction of $90,000 | Depreciation | Book value
- @amts 1 | 5/15 | $30,000 | $70,000
- @y2 2 | 4/15 | 24,000 | 46,000
- @y3 3 | 3/15 | 18,000 | 28,000
- @y4 4 | 2/15 | 12,000 | 16,000
- @y5 5 | 1/15 | 6,000 | @end5 **10,000**
note @trap The mistake: counting up ;; The top number is the years that are left, not the number of the year.
```

Next, sum-of-the-years'-digits. The name sounds hard, but it's just blocks. [b1] The machine has five years left, so Year 1 gets five blocks. [b2] Year 2 gets four, [b3] then three, [b4] two, [b5] and one. Count them. [sum] Five plus four, plus three, plus two, plus one is 15. That's the sum of the digits. [short] For a long life, there's a shortcut: the years, times the years plus one, divided by two. Five times six, divided by two, is 15. [each] So split the $90,000 into 15 blocks, and each one is worth $6,000. [amts] Year 1 gets five of them, $30,000. [y2] Year 2 gets four, $24,000. [y3] Then $18,000, [y4] $12,000, [y5] and $6,000. [end5] And the machine ends up at $10,000, its salvage value. [trap] The mistake here is to count up instead of down. In Year 2, the top number isn't 2. It's 4, because four years are left.

## Double-declining balance (ddb)

```screen
# Double-declining balance: 40% of what is left
eq @r1 Straight-line takes 1/5, or 20%. | @r2 Double it: **40%**
table tight Year | Starts at | × 40% | Ends at
- @d1 1 | $100,000 | @d1b $40,000 | @d1c $60,000
- @d2 2 | 60,000 | 24,000 | 36,000
- @d3 3 | 36,000 | 14,400 | 21,600
- @d4 4 | 21,600 | 8,640 | 12,960
- @d5 5 | 12,960 | ~~@d5x 5,184~~ | @d5x Too low
--- @floor
# Stop at the salvage value
stack max=12.96 Book value at the start of Year 5: $12,960
- @floor2 gray 10 $10,000 ;; Salvage value, the floor
- @floor3 green 2.96 $2,960
eq @floor3 Year 5 depreciation **= $2,960**, | @not not $5,184
buckets
- @w1 To compute each year ;; Ignore salvage value
- @w2 To know when to stop ;; Use salvage value
```

Now the one with the most traps. Double-declining balance. [r1] Straight-line takes a fifth of the cost each year. That's 20%. [r2] Double it, and you get 40%. Then every year, take 40% of the book value at the start of that year. [d1] In Year 1, that's 40% of $100,000. [d1b] $40,000. Did you catch that? It's 40% of the full $100,000, not the $90,000. This method ignores salvage value when it computes the expense. [d1c] That leaves $60,000. [d2] In Year 2, take 40% of $60,000. That's $24,000. [d3] Year 3 is $14,400, [d4] and Year 4 is $8,640. [d5] Now slow down for Year 5. 40% of $12,960 is $5,184. [d5x] That would leave $7,776, and the salvage value is $10,000. You can't go below it. [floor] So the last year is different. [floor2] The floor is $10,000, [floor3] and that leaves only $2,960 to take. [not] So take that, and stop. Here's how to remember it. [w1] When you compute the year, ignore salvage value. [w2] When you're near the end, it's the floor.

## All three on one chart (compare)

```screen
# Three roads from $100,000 to $10,000
chart h=590 x=0..5 y=0..100:20 $ xt="0 Bought, 1 Year 1, 2 Year 2, 3 Year 3, 4 Year 4, 5 Year 5"
- @l1 line gray 0,100 5,10 at=2.3,72 ;; Straight-line
- @l2 line dark 0,100 1,70 2,46 3,28 4,16 5,10 at=0.42,24 ;; Sum-of-the-years'-digits
- @l3 line green 0,100 1,60 2,36 3,21.6 4,12.96 5,10 at=0.42,38 ;; Double-declining
small @l1 Book value at the end of each year, in thousands
--- @tot
# Same total, different years
table | Straight-line | Sum of the digits | Double-declining
- @early Year 1 | $18,000 | $30,000 | $40,000
- @late Year 5 | 18,000 | 6,000 | 2,960
- @tot (total) All five years | $90,000 | $90,000 | $90,000
text @inc More depreciation early means **lower income early**, and higher income later
```

Let's put them on one chart. This is the machine's book value, year by year. [l1] Straight-line comes down in a straight line. That's where the name comes from. [l2] Sum-of-the-years'-digits drops faster at first, and then it flattens out. [l3] And double-declining drops the fastest. But look at the right side. All three get to $10,000. [tot] So the total is the same, $90,000, whichever one Panda picks. [early] The only thing that changes is when. The two faster ones take more in the early years, [late] and less at the end. [inc] So with the faster methods, income is lower at first, and higher later on. If the exam asks which method gives the highest net income in Year 1, it's straight-line.

## Units of production (units)

```screen
# Units of production: use, not time
[left 48]
table Panda's machine |
- @base Depreciable base | $90,000
- @est Units over its life | 300,000
- @rate (total) For each unit | $0.30
[right]
columns h=400 $
- @u1 green 70,000 units | $21,000
- @u2 gray 40,000 units | $12,000
[full]
text @years The five years are not used at all. Only the units count.
text @mine **Depletion** is the same math, for a mine or an oil well
```

There's one more method, and this one doesn't care about time. [base] Units of production starts with the same $90,000, [est] but it divides by how much the machine can make. Say that's 300,000 units. [rate] Then every unit costs 30 cents of depreciation. [u1] If Panda makes 70,000 units this year, that's $21,000. [u2] If it makes 40,000 next year, it's $12,000. [years] A question may still tell you that the life is five years. With this method, you don't need it. [mine] And when a company digs up a mine or pumps an oil well, it uses the same math. There, it's called depletion.

## A machine bought in July (partial)

```screen
# Bought on July 1: half a year first
timeline 0..24 pad=110
- @p1 span green 6..12 6 months
- @p2 span gray 12..24 12 months
- @p0 0 January 1, // Year 1
- @p1 6 July 1
- @p2 12 January 1, // Year 2
- @p2 24 December 31, // Year 2
table Double-declining balance |
- @c1 Year 1: $100,000 × 40% × 6/12 | @c1n $20,000
- @c2 Year 2: ($100,000 - $20,000) × 40% | @c2n $32,000
```

[p0] Companies don't buy everything on January 1, so expect a date in the middle of the year. [p1] Say that Panda bought the machine on July 1, and it uses double-declining balance. The usual way is to count to the nearest month. In Year 1, Panda had it for six months, [c1] so take the full year's $40,000, and cut it in half. [c1n] $20,000. [p2] Year 2 is a full year, so take the whole 40%. But 40% of what? [c2] Of the book value on January 1. That's $100,000, minus the $20,000 you just took. [c2n] So Year 2 is $32,000. Get the first year right, and the rest is the same as before.

## Parts and groups (groups)

```screen
# By the part, or by the group
buckets
- @g1 Component ;; Each big part has its own life
  - @g1a A plane's engines, apart from its body
  - @g1b U.S. GAAP allows it, but does not require it
- @g2 Composite ;; One rate for a whole group
  - @g2a A fleet of trucks
  - @g2b Retire one truck: ==@g2b+0.5 no gain or loss==
  - @g2c The difference goes to accumulated depreciation
```

Two more words that you'll see. [g1] Component depreciation splits one asset into its big parts. [g1a] A plane's engines wear out long before the rest of it, so they get a shorter life of their own. [g1b] In the U.S., that's allowed, but not required. [g2] Composite depreciation goes the other way. [g2a] It takes a whole group, like a fleet of trucks, and uses one rate for all of it. [g2b] And here's what the exam asks. When one truck is retired, there's no gain or loss, whatever it sells for. [g2c] The difference between its cost and the cash goes to accumulated depreciation.

## The whole thing on one screen (recap)

```screen
# Every method in one line
recap
- @r1 Straight-line | @r1b (Cost - salvage) ÷ years
- @r2 Sum-of-the-years'-digits | @r2b (Cost - salvage) × years left ÷ sum
- @r3 Double-declining balance | @r3b Book value × (2 ÷ years)
- @r4 Units of production | @r4b (Cost - salvage) ÷ total units × units
- @r5 Bought during the year | @r5b First year × months ÷ 12
```

Here it is on one screen. [r1] Straight-line: [r1b] cost minus salvage, divided by the years. [r2] Sum-of-the-years'-digits: [r2b] cost minus salvage, times the years left, over the sum. [r3] Double-declining: [r3b] book value, times two over the life. No salvage in that one, except as the floor. [r4] Units of production: [r4b] cost minus salvage, for each unit. [r5] And if the asset was bought during the year, [r5b] cut the first year down to the months it was in use.

## Your turn (question)

Now you try one from the book. Kodiak Corp. buys a machine on April 1, and uses double-declining balance. The question asks about Year 2, so you'll need Year 1 first. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# Kodiak's Year 2: $33,600
[left 54]
table | Year 1 | Year 2
- @s1 Starts at | $120,000 | @s4 $84,000
- @s2 Rate | 40% | @s5 40%
- @s3 Months in use | 9 | @s5 12
- @s3b Depreciation | $36,000 | @ok **$33,600**
- @s3c (total) Ends at | $84,000 | @ok $50,400
[right]
answers
- @w1 $21,600 ;; Straight-line
- @w2 $28,800 ;; Takes a full first year
- @w3 $30,240 ;; Subtracts salvage value first
- @ok $33,600
```

Year 1 first. [s1] The machine costs $120,000. [s2] Two times a fifth is 40%. [s3] From April to December is nine months. [s3b] So Year 1 is $120,000, times 40%, times nine twelfths. That's $36,000, [s3c] and it leaves $84,000. [s4] That's where Year 2 starts. [s5] It's a full year, so take 40% of it. [ok] $33,600. The book value is still far above the $12,000 of salvage value, so the floor doesn't matter yet. Now the wrong answers. [w1] $21,600 is straight-line. [w2] $28,800 takes all twelve months in Year 1, so Year 2 starts too low. [w3] And $30,240 subtracts the salvage value before it uses the rate. With this method, you never do that.

## Where to go next (outro)

That's depreciation. [links] The full chapter is free on cpabear.com, along with practice questions, and a simulation where you check somebody else's depreciation schedule. [next] Depreciation takes an asset down slowly. In the next video, something goes wrong, and the asset has to come down all at once. [date] See you there.
