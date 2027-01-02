---
number: 3.3
title: Overhead variances: // spending, efficiency, // and volume
subtitle: One of the three has nothing to do with spending
bear: coffee
voice: Wren
spoken: shine
---

## $580 is left over (hook)

```screen
# Overhead is the cost __@ti1 of running the workshop__
cards h=250
- @a ![power-plant] It isn't in any one crate ;; Power, glue, __@a2 and rent__
- @b ![calculator-tape] So it goes in // __@b2 with a rate__
- @c ![last-slice] And some is // __@c2* left over__
--- @pa
# Panda Industries has __@ti2* $580__ to explain
[left 42]
image workshop 1:1 w=500
[right]
table Overhead, last week | Total
- @sp Spent | __@sp2 $2,080__
- @in Put into 100 crates | __@in2 $1,500__
- (total) @gap Left over, or underapplied | ((@gap2 $580))
--- @odd
# Most of it __@ti3=yellow isn't about spending__ at all
stack @st max=580 The $580 that is left over
- gray 180 $180
- @s1 green 400 __@s1b $400__ ;; Nobody spent it
text @cut Cut every bill, and __@cut2 it would still be there__
```

Overhead is the cost [ti1] of running a workshop, like [a] the power, the glue, [a2] and the rent. You can't see it in any one crate. [b] So a company puts it in [b2] with a rate, [c] and there's nearly always some [c2] left over. Three variances explain why. [pa] Take Panda Industries, which makes bamboo crates. [sp] Last week, it spent [sp2] $2,080 on overhead. [in] But only [in2] $1,500 of that went into the crates. [gap] So [ti2] [gap2] $580 is left over, or underapplied, and somebody has to explain it. [odd] Here's the odd part. [st] [s1] [s1b] $400 of that [ti3] has nothing to do with what anybody spent. [cut] You could cut every bill in the building, [cut2] and it would still be there. [title] In this video, we'll set [rate] the rate, and count [hours] the hours. Then we'll explain the $580, [var fix] one piece at a time, [four ways] and put the pieces together. [busy] We'll do a busy week, [cap] change the plan, [week] and close the books.

## A rate for overhead (rate)

```screen
# Variable overhead __@ti1 already has a rate__
[left 42]
image power-plant 1:1 w=460
[right]
big @b __@b1* $10__ for each labor hour
list plain
- @b3 Glue and power ;; More hours, more of both
- @b4 Each crate ;; Should take __@b5 half an hour__
--- @fo
# Fixed overhead needs __@ti2* a plan__
[left 42]
image landlord 1:1 w=460
[right]
table Fixed overhead | One week
- @f1 Rent, and the supervisor | __@f2 $1,400__
- @h1 Planned: 140 crates | __@h2 70 hours__
- (total) @r1 Rate | __@r2* $20 an hour__
text @dn The 70 hours are the __@dn2 denominator level__
--- @ap
# The crates take overhead for __@ti3* the hours allowed__
table 100 crates | Hours allowed | Rate | Put into crates
- @a1 Variable | __@a2 50__ | $10 | __@a3 $500__
- @a4 Fixed | 50 | $20 | __@a5 $1,000__
- (total) @a6 In all | 50 | $30 | ((@a7 $1,500))
text @jc In job costing, it was the hours __@jc2 really worked__
```

You need a rate, and there are two kinds of overhead. [b] Variable overhead, [b3] like glue and power, grows with the work. [ti1] Panda expects [b1] $10 of it for each labor hour. [b4] And each crate should take [b5] half an hour. [fo] Fixed overhead is harder. [f1] The rent and the supervisor cost [f2] $1,400 a week, however many hours people work. So how do you turn that into a rate? You divide it [ti2] by a plan. [h1] Panda planned to make 140 crates, [h2] and that's 70 hours. [r1] $1,400 over 70 is [r2] $20 an hour. [dn] That 70 is called [dn2] the denominator level. [ap] Now, what really got made? 100 crates. [a1] At half an hour each, [ti3] they're allowed [a2] 50 hours. At $10, that's [a3] $500 of variable overhead. [a4] At $20, it's [a5] $1,000 of fixed. [a6] So [a7] $1,500 went into the crates. [jc] In job costing, we used the hours that people [jc2] really worked. With standard costs, you use the hours that the crates were allowed.

## Three counts of hours (hours)

```screen
# Most mistakes are about __@ti1 which hours to use__
columns h=400
- @p gray Planned // for 140 crates | __@p1 70__
- @w gray Worked // by the crew | __@w1 60__
- @al green Allowed // for 100 crates | __@al1 50__
text @al2 The hours allowed __@al2 put overhead into the crates__
--- @gaps
# Each gap __@ti2* becomes a variance__
buckets h=220
- @g1 ![hourjar] Worked 60, allowed 50 ;; The crew took // __@g1b 10 hours too long__
- @g2 ![half-used-plant] Planned 70, allowed 50 ;; For 40 crates never made, // __@g2b 20 hours not needed__
```

Before we go on, look at the hours, because most mistakes with overhead are really mistakes [ti1] with hours. There are three of them. [p] [p1] 70 is what Panda planned, for 140 crates. [w] [w1] 60 is what the crew worked. [al] And [al1] 50 is what the 100 crates were allowed. That's the one that [al2] puts overhead into crates. [gaps] Now look at the two gaps. [g1] The crew worked [g1b] 10 hours longer than it should have. [g2] And Panda made 40 crates fewer than it planned, so [g2b] 20 of the planned hours weren't needed. [ti2] Each of those gaps is going to be a variance.

## Variable overhead is like labor (var)

```screen
# Variable overhead has __@ti1 two strips__, like labor
svg h=640
<g data-at="r" data-fx="fade"><rect x="100" y="180" width="960" height="386" fill="var(--track)" /><rect x="100" y="180" width="960" height="5" fill="var(--quiet)" /></g>
<g data-at="e" data-fx="fade"><rect x="1063" y="180" width="189" height="386" fill="var(--tint)" /><rect x="1063" y="180" width="189" height="5" fill="var(--green)" /></g>
<g data-at="s" data-fx="fade"><rect x="100" y="154" width="1152" height="23" fill="var(--line)" /><rect x="100" y="154" width="1152" height="5" fill="var(--text)" /></g>
<path d="M86 568H1394" stroke="var(--text)" stroke-width="3" />
<text x="70" y="206" text-anchor="end">$10</text>
<text data-at="r" data-fx="fade" x="580" y="385" text-anchor="middle" font-weight="500" hl="r2">50 × $10 = $500</text>
<text x="1066" y="620" text-anchor="end">50 hours</text>
<text data-at="e" data-fx="fade" x="1252" y="620" text-anchor="middle">60 hours</text>
<text data-at="e1" data-fx="fade" x="1292" y="390" class="ax" hl="e1">10 × $10 = $100 U</text>
<text data-at="e2" data-fx="fade" x="1292" y="338" font-weight="500" hl="e2*">Efficiency variance</text>
<text data-at="s1" data-fx="fade" x="500" y="118" class="ax" hl="s3">$630 - $600 = $30 U</text>
<text data-at="s2" data-fx="fade" x="100" y="118" font-weight="500" hl="s2*">Spending variance</text>
--- @sh
# "Efficiency" here __@ti2=yellow is not about the glue__
table The same 10 extra hours | At the standard rate | Variance
- @l1 Labor efficiency | $18 | __@l2 $180 U__
- @o1 Overhead efficiency | $10 | __@o2 $100 U__
buckets
- @x1 The crew was slow ;; It shows in // __@x2 both efficiency variances__
- @x3 Somebody wasted glue ;; It shows in // __@x4* the spending variance__
```

Variable overhead is the easy half, because it's [ti1] the same rectangle that we drew for labor. [r] 50 hours, at $10, is [r2] $500. That's what it should've cost. [e] The crew worked 60 hours. So there's a strip on the side, 10 extra hours, at $10. [e1] That's $100, and it's [e2] the efficiency variance. [s] And what did Panda really spend on variable overhead? [s1] $630. At $10 an hour, 60 hours should've cost $600. [s3] The other $30 is [s2] the spending variance. [sh] Be careful with that word, efficiency. You'd think it means that somebody [ti2] wasted glue. It doesn't. [l1] The crew's 10 extra hours made [l2] a labor variance in the last video. [o1] The same 10 hours bring [o2] $10 of overhead each along with them. [x1] So a slow crew shows up [x2] in both. [x3] If somebody really did waste glue, you'd find it in [x4] the spending variance.

## Fixed overhead asks two questions (fix)

```screen
# First, __@ti1 did it spend more__ than planned?
[left 42]
image landlord 1:1 w=460
[right]
big @rn The rent is __@rn2 the rent__
table Fixed overhead | One week
- @q1 Spent | __@q1a $1,450__
- @q2 Budget | __@q2a $1,400__
- (total) @q3 Spending variance | ((@q3a $50 U))
--- @vol
# Second, __@ti2 did it make as much__ as planned?
stack @bu max=1400 The $1,400 budget, meant for __@bu2 140 crates__
- @in gray 1000 __@in2 $1,000__ ;; __@in1 50 hours × $20__ // for 100 crates
- @no (hatch) 400 __@no2 $400__ ;; Meant for 40 more
text @pv The __@pv2* production volume variance__: $1,400 - $1,000 = __@pv3 $400 U__
--- @mean
# It's the cost of __@ti3* a workshop that is too big__ for the week
[left 42]
image half-used-plant 1:1 w=500
[right]
list plain
- @m1 Made less than planned ;; __@m1b Unfavorable__
- @m2 Made more than planned ;; __@m2b Favorable__
- @m3 Either way ;; __@m3b The rent is the same__
```

Fixed overhead can't have a strip on the side. [rn] The rent is [rn2] the rent, and nobody uses it faster by working slowly. So it gets two questions. [ti1] First, did Panda spend more than it planned? [q1] It spent [q1a] $1,450, [q2] and the budget was [q2a] $1,400. [q3] So the spending variance is [q3a] $50, unfavorable. [vol] Second, [ti2] did it make as much as it planned? [bu] The rate was set so that [bu2] 140 crates would use up the whole $1,400. [in] But only 100 showed up. At [in1] 50 hours and $20, they took [in2] $1,000 with them. [no] The other [no2] $400 was meant for 40 crates that never got made. [pv] It's called [pv2] the production volume variance, [pv3] and it's $400, unfavorable. [mean] Nobody spent it. It's the cost of [ti3] a workshop that was bigger than the week. [m1] It's [m1b] unfavorable when you make less than you planned, [m2] and [m2b] favorable when you make more. [m3] But either way, [m3b] the rent is the same.

## From spent to applied (four)

```screen
# Write down __@ti1 four totals__
table  | Fixed | Variable | Total
- @a Really spent | $1,450 | $630 | __@a1 $2,080__
- @b Budget for 60 hours worked | __@b1 1,400__ | __@b2 600__ | __@b3 2,000__
- @c Budget for 50 hours allowed | __@c1 1,400__ | __@c2 500__ | __@c3 1,900__
- @d Put into the crates | __@d1* 1,000__ | 500 | __@d3 1,500__
--- @walk
# Each step down __@ti2* is one variance__
svg h=620
<g><column x="20" y="90" width="230" height="416" class="gray" /><text x="135" y="68" text-anchor="middle" font-weight="500">$2,080</text><text x="135" y="562" text-anchor="middle">Spent</text></g>
<g><column x="450" y="106" width="230" height="400" class="gray" /><text x="565" y="84" text-anchor="middle" font-weight="500">$2,000</text><text x="565" y="562" text-anchor="middle">For 60 hours</text></g>
<g><column x="880" y="126" width="230" height="380" class="gray" /><text x="995" y="104" text-anchor="middle" font-weight="500">$1,900</text><text x="995" y="562" text-anchor="middle">For 50 hours</text></g>
<g><column x="1310" y="206" width="230" height="300" class="gray" /><text x="1425" y="184" text-anchor="middle" font-weight="500">$1,500</text><text x="1425" y="562" text-anchor="middle">In the crates</text></g>
<path d="M10 506H1550" stroke="var(--text)" stroke-width="3" />
<g data-at="v1" data-fx="fade"><text x="350" y="300" text-anchor="middle" font-weight="500">Spending</text><text x="350" y="350" text-anchor="middle" class="ax" hl="v1b">$80 U</text></g>
<g data-at="v2" data-fx="fade"><text x="780" y="300" text-anchor="middle" font-weight="500">Efficiency</text><text x="780" y="350" text-anchor="middle" class="ax" hl="v2b">$100 U</text></g>
<g data-at="v3" data-fx="fade"><text x="1210" y="300" text-anchor="middle" font-weight="500">Volume</text><text x="1210" y="350" text-anchor="middle" class="ax" hl="v3b">$400 U</text></g>
text @sum $80 + $100 + $400 = __@sum2 $580__
```

Now let's walk from one end to the other, with [ti1] four totals. [a] Panda spent [a1] $2,080, fixed and variable together. [b] What should it cost for the 60 hours that people worked? [b1] $1,400 of fixed, and 60 times $10, [b2] $600. That's [b3] $2,000. [c] And for the 50 hours that were allowed? [c1] Still $1,400 of fixed, [c2] and $500. That's [c3] $1,900. [d] Last, the crates took [d3] $1,500 with them. Only here does the fixed part change, [d1] to $1,000. A budget keeps the lump sum whole. It's the rate that breaks it up. [walk] Now look at [ti2] the steps between them. [v1] The first is spending, [v1b] $80. [v2] The second is efficiency, [v2b] $100. [v3] And the third is volume, [v3b] $400. [sum] Add them up, and there's your [sum2] $580.

## Four-way, three-way, two-way (ways)

```screen
# It's the same $580, __@ti1 cut three ways__
svg h=590
<g data-at="w4"><text x="0" y="82" font-weight="500" hl="w4n">Four-way</text>
<path d="M300 40H620M660 40H940M980 40H1250" stroke="var(--quiet)" stroke-width="5" /><path d="M1290 40H1560" stroke="var(--green)" stroke-width="5" />
<text x="300" y="90" hl="a1">$30 U</text><text x="300" y="134" class="ax">Variable spending</text><text x="660" y="90" hl="a2">$50 U</text><text x="660" y="134" class="ax">Fixed spending</text><text x="980" y="90" hl="a3">$100 U</text><text x="980" y="134" class="ax">Efficiency</text><text x="1290" y="90" hl="a4">$400 U</text><text x="1290" y="134" class="ax">Volume</text></g>
<g data-at="w3"><text x="0" y="292" font-weight="500" hl="w3n">Three-way</text>
<path d="M300 250H940M980 250H1250" stroke="var(--quiet)" stroke-width="5" /><path d="M1290 250H1560" stroke="var(--green)" stroke-width="5" />
<text x="300" y="300" hl="b1">$80 U</text><text x="300" y="344" class="ax">Spending</text><text x="980" y="300">$100 U</text><text x="980" y="344" class="ax">Efficiency</text><text x="1290" y="300">$400 U</text><text x="1290" y="344" class="ax">Volume</text></g>
<g data-at="w2"><text x="0" y="502" font-weight="500" hl="w2n">Two-way</text>
<path d="M300 460H1250" stroke="var(--quiet)" stroke-width="5" /><path d="M1290 460H1560" stroke="var(--green)" stroke-width="5" />
<text x="300" y="510" hl="c1">$180 U</text><text x="300" y="554" class="ax" hl="c2">Budget, or controllable</text><text x="1290" y="510">$400 U</text><text x="1290" y="554" class="ax" hl="c3*">Volume</text></g>
--- @fst
# Find __@ti2* the volume variance__ first
[left 42]
image half-used-plant 1:1 w=480
[right]
eq @f1 $580 left over | - $400 of volume
eq @f2 **= __@f3 $180 U__**
```

The exam may ask for a two-way, a three-way, or a four-way analysis. It sounds like three new topics, but it's [ti1] the same $580, cut into more pieces or fewer. [w4] [w4n] Four-way keeps everything apart. [a1] Variable spending, $30. [a2] Fixed spending, $50. [a3] Efficiency, $100. [a4] And volume, $400. [w3] [w3n] Three-way puts the two spending variances together, [b1] so that's $80. [w2] [w2n] And two-way puts everything except volume into one number, [c1] $180. [c2] That's the budget variance, or the controllable variance, because it's the part that the workshop can do something about. [c3] The volume variance is the same in all three. [fst] So [ti2] find that one first. [f1] Take it away from the $580, [f2] and what's left is [f3] the two-way number.

## A busy week (busy)

```screen
# Now Panda Industries makes __@ti1 more than it planned__
[left 42]
image factory 1:1 w=440
[right]
table This week | Number
- @t1 Crates made | __@t1b 150__
- @t3 Hours worked | __@t3b 78__
- @t2 Hours allowed, at 0.5 | __@t2b 75__
--- @go
# The volume variance is __@ti2* favorable__
[left 62]
table Fixed overhead, this week | Total
- @g2 Put into crates: 75 × $20 | __@g2b $1,500__
- @g1 Budget | __@g1b 1,400__
- (total) @g3 Volume variance | ((@g3b $100 F))
text @g4 __@g4b=yellow Not 78 hours__: go by the hours allowed
[right]
image landlord 1:1 w=440
```

What about a busy week? [t1] This week, Panda makes [ti1] [t1b] 150 crates, [t3] and the crew works [t3b] 78 hours. What's the volume variance now? [t2] Start with the hours allowed. 150 crates, at half an hour each, is [t2b] 75. [go] [g2] At $20 an hour, they take [g2b] $1,500 of fixed overhead with them. [g1] The budget is still [g1b] $1,400. [g3] So the crates took [g3b] $100 more than the budget, and that's [ti2] favorable. It doesn't mean that Panda saved $100. The rent is the same. It just got more out of the workshop. [g4] And did you see the trap? The [g4b] 78 hours don't matter here. Overhead goes in with the hours allowed.

## What if the plan were bigger? (cap)

```screen
# The volume variance __@ti1 depends on the plan__
[left 42]
image half-used-plant 1:1 w=500
[right]
list plain
- @k1 Expected this week ;; __@k1b 140 crates__, or 70 hours
- @k2 Practical capacity ;; __@k2b 200 crates__, or 100 hours
  - @k3 With time for __@k3b repairs and holidays__
--- @two
# A bigger plan means __@ti2* a lower rate__
table 100 crates, 50 hours allowed | Plan: 70 hours | Plan: 100 hours
- @z1 $1,400 ÷ the plan | $20 an hour | __@z1b $14 an hour__
- @z2 Put into crates | $1,000 | __@z2b $700__
- @z3 Volume variance | $400 U | __@z3b* $700 U__
- @z4 Spending variance | $50 U | __@z4b $50 U__
text @z5 It shows __@z5b what the empty part costs__
--- @vc
# In variable costing, __@ti3 there is no volume variance__
buckets h=220
- @y1 ![materials-labor-overhead] Absorption costing ;; Fixed overhead // __@y1b goes into the crates__
- @y2 ![landlord] Variable costing ;; Fixed overhead is // __@y2b* an expense of the week__
```

The volume variance [ti1] also depends on the plan itself. [k1] Panda used [k1b] 140 crates, because that's what it expected to make. [k2] But in a normal week, the workshop could make [k2b] 200. That's called practical capacity. It's all that you can make, [k3] after you leave time for [k3b] repairs and holidays. [two] So what if the rate had used that? [z1] $1,400 over 100 hours is only [z1b] $14 an hour. [ti2] It's a lower rate, [z2] so the same crates take just [z2b] $700. [z3] And now, the volume variance is [z3b] $700, not $400. [z4] The spending variance is [z4b] still $50, because the budget didn't change. [z5] Many companies like the bigger plan, because it shows [z5b] what the empty part of the workshop costs. [vc] And under variable costing, [ti3] you have no volume variance at all. [y1] In absorption costing, the rent [y1b] goes into the crates, so some can be left over. [y2] In variable costing, it's [y2b] just an expense, and it never goes in.

## The whole week, closed (week)

```screen
# 100 crates should have cost __@ti1 $3,900__
table One crate | Should cost
- @c1 Bamboo | __@c1b $15__
- @c2 Labor | __@c2b 9__
- @c3 Overhead, 0.5 hours × $30 | __@c3b 15__
- (total) @c4 In all | __@c4b* $39__
--- @br
# The variances explain __@ti2* every dollar__
bridge h=440 $
- @d1 (start) Should cost | __@d1b 3,900__
- @d2 gray Materials | __@d2b +660__
- @d4 gray Overhead: // the workshop | __@d4b +180__
- @d5 green Overhead: // volume | __@d5b +400__
- @d6 (total) Did cost | __@d6b 5,140__
small @d3 Labor: $180 U and $180 F come to __@d3b $0__
--- @cl
# When the year ends, __@ti3 close them__
buckets h=200
- @n1 ![coins] Small ;; All to // __@n1b* cost of goods sold__
- @n2 ![small-pay] Large ;; Shared with // __@n2b* inventory__
```

Let's put the whole week together, with the last video's numbers. One crate should cost [c1] [c1b] $15 of bamboo, [c2] [c2b] $9 of labor, [c3] and [c3b] $15 of overhead. [c4] That's [c4b] $39, so 100 of them should cost [ti1] $3,900. [br] [d1] Start from [d1b] there. [d2] The bamboo ran [d2b] $660 over. [d3] The two labor variances came to [d3b] nothing. [d4] Overhead that the workshop controls was [d4b] $180, [d5] and volume was [d5b] $400. [d6] And that's what the week did cost, [d6b] $5,140. [ti2] Every dollar has a name. [cl] So where do the variances go? [ti3] At the end of the year, you close them. [n1] If they're small, they all go to [n1b] cost of goods sold. [n2] If they're large, you share them out, because some of those crates are still [n2b] in inventory.

## The way to work it (recap)

```screen
# Four totals, __@ti1 three steps__
recap
- @r1 :receipt: Spent | @r1c What the overhead __@r1c* really cost__
- @r2 :clock: Budget at hours worked | @r2b The step to here is __@r2c* spending__
- @r3 :timer: Budget at hours allowed | @r3b The step to here is __@r3c* efficiency__
- @r4 :package: Hours allowed × rate | @r4b The step to here is __@r4c* volume__
- @r5 :house: Fixed overhead | @r5b __@r5c Never__ an efficiency variance
```

So here's how to work any of these. Write down four totals, and you'll have [ti1] three steps. [r1] The first is [r1c] what was really spent. [r2] Next, the budget for the hours worked. [r2b] The step to there is [r2c] spending. [r3] Then the budget for the hours allowed. [r3b] That step is [r3c] efficiency. [r4] And last, the hours allowed, times the full rate. [r4b] That step is [r4c] volume. [r5] And remember that fixed overhead [r5b] [r5c] never has an efficiency variance.

## Where to go next (outro)

[links] So when somebody shows you overhead that's left over, ask how much was spent, and how much was just an empty workshop. [next] In the next video, we'll change the recipe. Somebody swaps an expensive ingredient for a cheap one, and we'll find out if it saved anything. [date] Have something to write on.
