---
number: 13.1
title: Accounting changes: // prospective or retrospective?
subtitle: Which years change, and by how much
bear: hourglass
voice: Reece
spoken: shine
links: Accounting Changes and Error Corrections: the chapter, practice questions, and simulations
---

## When the accounting changes (hook)

```screen
# When a company __@ti1 changes its accounting__
[left 40]
image three-folders 1:1 w=480
[right]
list plain
- @a1 It has a new __@a1b* estimate__, // or a new __@a2b* method__
- @a3 Does the change __@a3b* start now__?
- @a4 Or does it __@a4b* go back__, // to the years already reported?
--- @ama
# Amazon had __@ti2 a new estimate__
logo amazon
[left 40]
image servers 1:1 w=460
[right]
big @m1 How long does __@m1b a server__ last?
list plain
- @m2 From 2024: __@m2b six years__, not five
- @m3 Net income for 2024: // __@m3b $2.5 billion higher__
- @m4 Earlier years: __@m4b* no change__
small Amazon's Form 10-K for 2024
--- @whi
# Whirlpool had __@ti3 a new method__
logo whirlpool
table Net earnings | First reported | After the change
- @w4 __@w4b 2019__ | $1,184 million | $1,168 million
- @w3 __@w3c 2020__ | ((@w3b=black $1,081 million)) | ((@w3d $1,075 million))
text @w2 In 2021, its U.S. inventory went __@w2b from LIFO to FIFO__
small Whirlpool's Form 8-K of April 2021
```

Sometimes a company [ti1] changes its accounting. [a1] It has a new [a1b] estimate, or it picks a new [a2b] method. The question is which years that changes. [a3] Does it [a3b] start now? [a4] Or does the company have to [a4b] go back, and change the years that it already reported? [ama] Here's one that started now. [m1] Amazon has to estimate how long [m1b] a server lasts. [m2] From 2024, [ti2] it said [m2b] six years, not five. [m3] That made its net income for the year [m3b] $2.5 billion higher. [m4] And the earlier years [m4b] stayed the way they were. [whi] Here's one that went back. [w2] In 2021, Whirlpool [ti3] changed a method. For its U.S. inventory, it went [w2b] from LIFO to FIFO. [w3] So [w3c] 2020 went from [w3b] $1,081 million of net earnings to [w3d] $1,075 million. [w4] And [w4b] 2019 changed, too. [title] In this video, we'll see [ways] how to tell which way a change goes. We'll go forward with [estimate] an estimate, [method] and a depreciation method. We'll go back with [principle] a new principle, and [show] put it in the statements. Then, [limits] what if you can't go back? After that, [entity] a different entity, and [notes] what the notes say.

## Forward or back? (ways)

```screen
# Grizzly Inc. makes __@ti1 two changes__
buckets h=250
- @g1 ![log-truck] __@g1b A truck__
  - @g2 It will last __@g2b 8 years__, not 10
- @g3 ![lumber] __@g3b The lumber__
  - @g4 Its cost goes from FIFO // to __@g4b weighted average__
--- @two
# There are only __@ti2 two directions__
timeline 0..5 pad=0
- @two year gray 0..1 __@y1* Year 1__
- @two year gray 1..2 __@y2* Year 2__
- @two year green 2..3 Year 3
- @two year gray 3..4 Year 4
- @two year gray 4..5 Year 5
- @two 2 ^ w=420 January 1, Year 3 ;; __@bef The change__
- @pro span row=1 gray 2..5 __@pro2* Prospective__
- @ret span row=2 green 0..5 __@ret2* Retrospective__
--- @why
# Ask __@ti3 what happened__
buckets h=210
- @n1 ![magnifier] __@n1b Something new was learned__
  - @n2 The old numbers __@n2b were not wrong__
  - @n3 So __@n3b* go forward__
- @k1 ![signpost] __@k1b A new method was chosen__
  - @k2 The years __@k2b have to match__
  - @k3 So __@k3b* go back__
```

Grizzly Inc. runs a sawmill. On January 1, Year 3, it makes [ti1] two changes. [g1] It decides that [g1b] a truck [g2] will last [g2b] 8 years, not 10. [g3] And it changes how it costs [g3b] its lumber, [g4] from FIFO to [g4b] weighted average. [two] There are only [ti2] two directions to go. [pro] [pro2] Prospective means from here on. Nothing before [bef] the change moves. [ret] [ret2] Retrospective means that you act as if you'd always used the new way, so [y1] Year 1 and [y2] Year 2 change, too. [why] Which one is it? Ask [ti3] what happened. [n1] If the company [n1b] learned something new, [n2] the old numbers [n2b] weren't wrong. They used the best information there was. [n3] So [n3b] go forward. [k1] If it [k1b] chose a different method, [k2] then this year and last year [k2b] have to match, or nobody can compare them. [k3] So [k3b] go back.

## A new estimate goes forward (estimate)

```screen
# The truck is on the books __@ti1 at $120,000__
[left 40]
image log-truck 1:1 w=500
[right]
table January 1, Year 3 |
- @c1 Cost, with a 10-year life | ((@c1b=black $150,000))
- @c2 Two years of depreciation | ((@c2b=black (30,000)))
- @c3 (total) Book value | ((@c3b $120,000))
--- @lin
# The line gets steeper, and __@ti2 nothing behind it moves__
chart h=470 x=0..10 y=0..150000:50000 $ xt="0 Bought, 2 Year 3 begins, 8 After 8 years, 10 After 10 years"
- @lin line dark 0,150000 2,120000
- @old line gray dash=1 2,120000 10,0 at=6.3,98000 to=5.4 ;; Old plan: $15,000 a year
- @rg! ring date 8 w=230
- @new line green 2,120000 8,0 at=0.4,42000 to=5 ;; New plan: $20,000 a year
eq @e1 __@e1b $120,000__ ÷ __@e2 6 years left__ | @e3 = ((@e3b **$20,000**))
--- @ent
# The change itself needs __@ti3 no entry__
journal December 31, Year 3
- @j1 Dr __@j1b Depreciation expense__ | 20,000
- @j2 Cr __@j2b Accumulated depreciation__ | 20,000
text @j3 Years 1 and 2 __@j3b* keep their $15,000__
--- @bad
# Two ways to __@ti4=yellow get this wrong__
table Depreciation for Year 3 | The mistake | Result
- @b1 $150,000 ÷ 8 | __@b1b=yellow Starts again from the cost__ | $18,750
- @b2 $120,000 ÷ 8 | __@b2b=yellow Forgets the two years gone__ | $15,000
- @b3 (total) $120,000 ÷ 6 | __@b3b* What is left, over the years left__ | $20,000
--- @sal
# What if __@ti5 the salvage value__ changes, too?
[left 40]
image log-truck 1:1 w=470
[right]
text @s1 Now it should sell for __@s1b $12,000__ at the end
eq @s2 $120,000 - __@s2b $12,000__ | @s3 = $108,000
eq @s4 $108,000 ÷ 6 | @s5 = ((@s5b **$18,000**))
--- @amz
# Amazon changed its estimate __@ti6 again__
logo amazon
table | 2024 | 2025
- @z1 How long servers last | Six years | __@z1b Five years__, for some
- @z3 Net income | $2.5 billion higher | ((@z3b $1.0 billion lower))
- @z4 Earlier years | __@z4b* No change__ | __@z5b* No change__
small Amazon's Forms 10-K for 2024 and 2025
```

Start with the truck. [c1] It cost [c1b] $150,000, with a 10-year life and no salvage value. [c2] After two years, Grizzly has depreciated [c2b] $30,000. [c3] So on January 1, Year 3, the book value is [ti1] [c3b] $120,000. [lin] On this chart, the book value falls each year. [old] The old plan was $15,000 a year, for eight more years. But now the truck will last [rg] only 8 years in total, and two are gone. [e1] So take [e1b] what's left, and spread it over [e2] the six years that are left. [new] [e3] That's [e3b] $20,000 a year. The line gets steeper, and [ti2] nothing behind it moves. [ent] The change itself [ti3] doesn't need an entry. [j1] Year 3 just has a larger [j1b] depreciation expense, [j2] with the same credit to [j2b] accumulated depreciation. [j3] The first two years [j3b] keep their $15,000. [bad] Here are the wrong answers [ti4] you may see on the exam. [b1] One [b1b] starts again from the cost, and divides $150,000 by 8. [b2] The other uses the book value, but divides it by 8, too. It [b2b] forgets that two years are gone. [b3] Always use [b3b] what's left, over the years that are left. [sal] Now change one more fact. Grizzly thinks [ti5] the truck will [s1] sell for [s1b] $12,000 at the end. [s2] Take [s2b] that off first, [s3] and $108,000 is left to depreciate. [s4] Over six years, [s5] it's [s5b] $18,000 a year. [amz] And an estimate can change [ti6] again. [z1] In 2025, Amazon went back to [z1b] five years for some of its servers, because, it said, technology was moving faster. Its depreciation went up, [z3] so net income was [z3b] $1.0 billion lower. [z4] Both times, [z4b] the earlier years [z5b] didn't change.

## A new depreciation method (method)

```screen
# Now __@ti1 the saw__ gets a new method
[left 40]
image band-saw 1:1 w=500
[right]
list plain
- @f1 It cost __@f1b $100,000__
- @f2 A __@f2b five-year life__, // and no salvage value
- @f3 Depreciated by // __@f3b double-declining balance__
- @f4 Now: __@f4b* straight-line__
--- @col
# The $36,000 that is left __@ti2 is spread evenly__
columns h=370 $ max=40000
- @d1 Year 1 | ((@d1b=black 40000))
- @d2 Year 2 | ((@d2b=black 24000))
- @d3 green Year 3 | ((@d4b 12000))
- @d3 green Year 4 | 12000
- @d3 green Year 5 | 12000
eq @bv __@bvb $36,000__ of book value ÷ __@yr 3 years left__ | @d4 = **$12,000**
--- @nam
# Two things at once, __@ti3* so it goes forward__
buckets h=190
- @p1 ![signpost] The method is new
  - @p2 That is __@p2b a change in principle__
- @p3 ![magnifier] The reason is // how the saw __@p3b wears out__
  - @p4 And that is __@p4b* an estimate__
text @p5 "A change in estimate __@p5b=line effected by a change in principle__"
text @p6 So explain why the new method __@p6b* is preferable__
```

Here's one that the exam likes. Grizzly has [ti1] a big saw. [f1] It cost [f1b] $100,000, [f2] with a [f2b] five-year life. [f3] It was depreciated by [f3b] double-declining balance, 40% a year. [f4] Now Grizzly wants [f4b] straight-line. [col] [d1] Year 1's depreciation was [d1b] $40,000, [d2] and Year 2's was [d2b] $24,000. [bv] That leaves a book value of [bvb] $36,000. [d3] So [ti2] spread it over [yr] the three years that are left. [d4] It's [d4b] $12,000 a year. [nam] But why doesn't it go back? [p1] A new method [p2] sounds like [p2b] a change in principle. [p3] But the reason for it is a new view of how the saw [p3b] wears out, [p4] and that's [p4b] an estimate. [p5] So the rules call it a change in estimate [p5b] effected by a change in principle, [ti3] and it goes forward. [p6] The method did change, though, so Grizzly has to explain why the new one [p6b] is preferable.

## A new principle goes back (principle)

```screen
# FIFO to weighted average: __@ti1 a new method__
[left 40]
image lumber 1:1 w=500
[right]
big @q1 A change in __@q1b* accounting principle__
list plain
- @q2 By choice: only if the new one // is __@q2b* preferable__
- @q3 By a new standard: follow // __@q3b that standard's own steps__
--- @wrl
# Whirlpool had to __@ti2 give a reason__
logo whirlpool
[left 40]
image big-washer 1:1 w=470
[right]
big @r1 One reason for FIFO:
text @r1 "provides better // __@r1b=line comparability with our peers__"
small Whirlpool's Form 10-Q for the first quarter of 2021
--- @inv
# The lumber __@ti3 costs less__ under the new method
table Inventory at year-end | FIFO | Weighted average | Difference
- @i1 Year 1 | $120,000 | $100,000 | ((@i1b $20,000))
- @i2 Year 2 | 150,000 | 120,000 | ((@i2b $30,000))
--- @spl
# Each part goes to __@ti4 its own year__
timeline 0..3 pad=0
- @v1 year gray 0..1 Year 1, not shown
- @v2 year green 1..2 Year 2, shown again
- @v2 year gray 2..3 Year 3
- @v3 1 w=520 January 1, Year 2 ;; Retained earnings: __@v3b* $20,000__
- @v4 1.85 ^ w=520 During Year 2 ;; Cost of goods sold: __@v4b* $10,000__
text @v5 Use the start of __@v5b* the earliest year shown__, __@v6=yellow* not the day of the change__
```

Now the lumber. It goes from FIFO to weighted average, [ti1] from one accepted method to another. [q1] So it's a change in [q1b] accounting principle. [q2] A company can choose one only if the new method is [q2b] preferable. [q3] If a new standard requires the change, the company follows [q3b] the steps in that standard. [wrl] Whirlpool [ti2] had to give its reasons. [r1] One was that FIFO, quote, "provides better [r1b] comparability with our peers." [inv] So go back. What would the lumber have cost under the new method? [ti3] Less. [i1] At the end of Year 1, [i1b] $20,000 less. [i2] At the end of Year 2, [i2b] $30,000 less. [spl] Now put each part in [ti4] the year it belongs to. [v2] The new report shows Year 2 next to Year 3. [v1] It doesn't show Year 1, so there's no income statement to change. [v3] That first [v3b] $20,000 goes into retained earnings, at the start of Year 2. [v4] The difference grew by [v4b] $10,000 during Year 2, so that goes into Year 2's cost of goods sold. [v5] The exam likes to test that first date. It's the start of [v5b] the earliest year in the report, [v6] not the day of the change.

## Into the statements (show)

```screen
# The adjustment is __@ti1* net of tax__
stack max=20000 Before Year 2
- @t1 gray 5000 __@t1b $5,000__ ;; Tax, at 25%
- @t2 green 15000 __@t2b $15,000__ ;; Out of retained earnings
stack max=20000 During Year 2
- @t3 gray 2500 $2,500 ;; Tax
- @t4 green 7500 __@t4b $7,500__ ;; Out of net income
--- @sta
# Year 2, __@ti2 as if it had always been this way__
statement Grizzly Inc. ;; Income statement, Year 2 | First reported | __@asa As adjusted__
- @u1 Income before income taxes | __@u1a $80,000__ | __@u1b $70,000__
- @u2 __@u2+0.2 Income tax expense__ | (20,000) | (17,500)
- @u3 (double) Net income | ((@u3a=black $60,000)) | ((@u3c $52,500))
text @asb Not "as restated": __@asc=yellow* that is for errors__
--- @ret
# Retained earnings __@ti5 start lower__, and end lower
statement Grizzly Inc. ;; Statement of retained earnings, Year 2 | First reported | As adjusted
- @u4 Balance, January 1 | $400,000 | ((@u4c $385,000))
- @u4n __@u4n+0.2 Net income__ | 60,000 | 52,500
- @u5 (double) Balance, December 31 | ((@u5d=black $460,000)) | ((@u5c $437,500))
text @u6 $15,000 + $7,500 = __@u6b* $22,500 less__
--- @jou
# One entry brings __@ti3 the books__ up to date
journal January 1, Year 3
- @x1 Dr __@x1b Retained earnings__ | 22,500
- @x2 Dr __@x2b Deferred tax asset__ | 7,500
- @x3 Cr __@x3b Inventory__ | 30,000
text @x4 The whole $30,000, and __@x4b=yellow* none of it in Year 3's income__
--- @wh2
# Whirlpool's adjustment was __@ti4 net of tax, too__
logo whirlpool
stack max=114 Inventory: $114 million higher
- @y1 gray 28 __@y1b $28 million__ ;; Deferred income taxes
- @y2 green 86 __@y2b $86 million__ ;; Into retained earnings
text @y3 That is all of the years __@y3b through December 31, 2020__
small Whirlpool's Form 10-Q for the first quarter of 2021
--- @dip
# So why did 2019 and 2020 __@ti6 go down__?
logo whirlpool
table Net earnings, after the change |
- @p3 Before 2019 | __@p3b* Higher__
- @p1 2019 | __@p1b $16 million lower__
- @p2 2020 | __@p2b $6 million lower__
- (total) @p4 All of the years together | ((@p4b $86 million higher))
small Whirlpool's Form 8-K of April 2021, and Form 10-Q for the first quarter of 2021
```

Both amounts are [ti1] net of tax. [t1] At 25%, [t1b] $5,000 of the first part is tax, [t2] so [t2b] $15,000 comes out of retained earnings. [t3] Take the tax out of the second part, too, [t4] and Year 2's net income drops by [t4b] $7,500. [sta] So this is Year 2 [ti2] as if Grizzly had always used weighted average. [u1] Income before taxes goes from [u1a] $80,000 to [u1b] $70,000. [u2] The tax expense is lower, too, [u3] and net income goes from [u3a] $60,000 to [u3c] $52,500. The new column says [asa] as adjusted. [asb] It doesn't say as restated, because [asc] that word is for errors. [ret] Retained earnings [ti5] start the year lower, [u4] at [u4c] $385,000, not $400,000. [u4n] Add the new net income, [u5] and they end it at [u5c] $437,500, not [u5d] $460,000. [u6] The two parts together make it [u6b] $22,500 less. [jou] That's also what [ti3] the books need on January 1, Year 3. [x1] Debit [x1b] retained earnings for the $22,500, because it's all from past years. [x2] Debit the [x2b] deferred tax asset for the tax, [x3] and credit [x3b] inventory for the $30,000. [x4] None of it [x4b] goes in Year 3's income. [wh2] Whirlpool [ti4] did the same math, going up. Its inventory rose by $114 million. [y1] Of that, [y1b] $28 million was tax, [y2] and about [y2b] $86 million went into retained earnings. [y3] That's for all of the years [y3b] through 2020. [dip] But didn't its net earnings [ti6] go down? [p1] They did, by [p1b] $16 million in 2019, [p2] and [p2b] $6 million in 2020. [p3] The gains had built up [p3b] in the years before that, and they were larger. [p4] So the total was still [p4b] $86 million up.

## When you can't go back (limits)

```screen
# What if the old records __@ti1 are not there__?
[left 40]
image lost-records 1:1 w=490
[right]
big @o1 Going back can be __@o1b* impracticable__
list plain
- @o2 __@o2b Every reasonable effort__ has failed
- @o3 Or nobody can prove // __@o3b what management intended__ then
- @o4 Or nobody can separate what was // __@o4b known then__ from what came later
- @o5 Too much trouble? __@o5b=yellow* Not a reason__
--- @far
# Then go back __@ti2 as far as you can__
fork
- @h1 Is the total effect on the past known? | @h2 No > __@h2b* Go forward only__
- @h3 And the effect on each year shown? | @h4 No > __@h4b* Adjust opening balances__
- @h5 (end) Adjust every year shown
--- @lif
# A change __@ti3 to LIFO__ goes forward
[left 38]
image layer-cake 1:1 w=460
[right]
list plain
- @l1 The old layers usually // __@l1b cannot be rebuilt__
- @l2 The beginning inventory becomes // __@l2b* the first layer__
- @l3 __@l3b=yellow* From LIFO to FIFO__? That goes back
--- @bon
# A bonus __@ti4=yellow is not changed__ after the fact
buckets h=190
- @di ![lumber] __@dib Direct effects__
  - @di2 Inventory, cost of goods sold, and tax
  - @di3 __@di3b* Go back__
- @in ![cash] __@inb Indirect effects__
  - @in2 A bonus or a royalty based on profit
  - @in3 __@in3b* In the year of the change__
```

What if Grizzly [ti1] can't find its old records? [o1] A company may skip going back only if it's [o1b] impracticable. [o2] That means [o2b] every reasonable effort has failed. [o3] Or it would have to guess [o3b] what management intended back then. [o4] Or it would need big estimates, and nobody can separate what was [o4b] known then from what came out later. [o5] Cost and trouble [o5b] aren't enough. [far] Even then, go back [ti2] as far as you can. [h1] If nobody knows the total effect on the past, [h2] [h2b] go forward only. [h3] If the total is known, but not the effect on each year, [h4] [h4b] adjust the opening balances. [h5] And if you know both, retrospectively adjust every year in the report. [lif] The usual example is a change [ti3] to LIFO. [l1] The old layers usually [l1b] can't be rebuilt, [l2] so the beginning inventory becomes [l2b] the first layer. [l3] But a change [l3b] from LIFO goes back, like Whirlpool's. [bon] And one thing never goes back. [di] The [dib] direct effects do: [di2] the inventory, the cost of goods sold, and the tax. [di3] [di3b] But say that Grizzly paid a bonus based on its profit. [in] [in2] With less profit, the bonus would've been smaller. That's [inb] an indirect effect, [ti4] so the old years keep it. [in3] It belongs in [in3b] the year of the change.

## A different reporting entity (entity)

```screen
# Do the statements cover __@ti1 a different group__?
[left 40]
image shops 1:1 w=500
[right]
big @n1 A change in __@n1b* reporting entity__
list plain
- @n2 Consolidated statements // __@n2b replace separate ones__
- @n3 Or the group has // __@n3b different subsidiaries__
- @n7 __@n7b* Adjust every year shown__
--- @no
# Two things only __@ti2=yellow look like it__
buckets h=230
- @n5 ![handover] __@n5b It buys a business__
  - @n6 The new results count // __@n6b* from the day of the purchase__
- @n8 ![stake] __@n8b Its share grows to 25%__
  - @n9 The equity method starts // __@n9b* on the day it applies__
```

One more kind of change goes back. The statements can cover [ti1] a different group of companies than before. [n1] That's a change in [n1b] reporting entity. [n2] Say that consolidated statements [n2b] replace separate ones, [n3] or that the group now has [n3b] different subsidiaries. [n7] Then [n7b] retrospectively adjust every year shown, as if it had always been that group. [no] But two things only [ti2] look like it. [n5] One is when a company [n5b] buys a business. [n6] The new results come in [n6b] from the day of the purchase. [n8] The other is when its share of another company [n8b] grows to 25%, and now it needs the equity method. [n9] That starts [n9b] on that day, too. In both cases, nothing earlier changes.

## What the notes have to say (notes)

```screen
# The truck gets __@ti1 a note__
[left 56]
doc Note 3 ;; Change in estimate
- @k1 On January 1, Year 3, we changed
- @k1+0.1 (hl@k1b) the useful life of a truck.
- @k2 Depreciation for Year 3 // is higher by | $5,000
- @k3 (hl@k3b) Net income is lower by | $3,750
[right]
image log-truck 1:1 w=380
text @k4 And the effect __@k4b per share__
--- @whe
# When does __@ti3 an estimate__ need a note?
[left 38]
image hourglass 1:1 w=450
[right]
list plain
- @k5 It affects __@k5b* several future years__
- @k6 Or its effect is __@k6b* material__
- @k7 The usual update to an allowance // for credit losses __@k7b=yellow does not__, unless material
--- @all
# A change of method has to __@ti2 say why__
table | The notes give
- @y1 A new estimate | __@y1b* This year's__ effect on income
- @y2 A new depreciation method | The same, and why it is __@y2b* preferable__
- @y3 A new principle | Why it is preferable, // and the effect on __@y3b* every year shown__
- @y4 A new entity | The reason, and the effect on __@y4b* every year shown__
```

A reader has to know that something changed. [k1] So the truck gets [ti1] a note. It says that [k1b] the useful life changed, [k2] and that Year 3's depreciation is $5,000 higher. [k3] After tax, net income is [k3b] $3,750 lower. [k4] It gives the effect [k4b] per share, too. [whe] Does [ti3] every new estimate need one? No. [k5] It does when it affects [k5b] several future years, like the truck, [k6] or when the effect is [k6b] material. [k7] The usual update to an allowance for credit losses [k7b] doesn't, unless the effect is material. [all] So here's what each note gives. [y1] For a new estimate, it's [y1b] this year's effect on income. [y2] A new depreciation method gives the same, and [ti2] it says why the method is [y2b] preferable. [y3] A new principle says why, too, and then it gives the effect on [y3b] every year in the report. [y4] And so does [y4b] a new entity, with the reason for it.

## The whole thing on one screen (recap)

```screen
# Which way does it go?
recap
- @r1 :hourglass: A new estimate | __@r1b* Forward__, over the years left
- @r2 :trending-down: A new depreciation method | __@r2b* Forward__, and say why
- @r3 :package: A new principle | __@r3b* Back__, net of tax
- @r4 :layers: A change to LIFO | __@r4b* Forward__
- @r5 :building-2: A new reporting entity | __@r5b* Back__
- @r6 :banknote: Indirect effects (like a bonus) | __@r6b=yellow* Year of the change__, not back
```

Here it is on one screen. [r1] A new estimate goes [r1b] forward: what's left, over the years that are left. [r2] A new depreciation method goes [r2b] forward, too, with the reason. [r3] A new principle goes [r3b] back, net of tax, to the start of the earliest year in the report. [r4] A change to LIFO goes [r4b] forward. [r5] A new reporting entity goes [r5b] back. [r6] And indirect effects of a principle change, such as a profit-based bonus, stay in the [r6b] year of the change and never go back.

## Where to go next (outro)

[links] So when a company changes something, ask one question first. Did it learn something new, or did it choose a new method? [next] In the next video, a company leaves LIFO for FIFO, and we'll retrospectively adjust its old statements, entry and all. [date] Thanks for listening.
