---
number: 13.4
title: One error, two years
subtitle: Four small mistakes, and which ones fix themselves
bear: knitting
voice: Gillian
spoken: shine
strip: Inventory | Wages | Lessons | Machine
links: Accounting Changes and Error Corrections: the chapter, practice questions, and simulations
---

## When an error reaches the next year (hook)

```screen
# One error touches __@ti1 two years__
[left 40]
image dominoes 1:1 w=490
[right]
list plain
- @a0 Year 1 ends __@a0b too high__
- @a1 So Year 2 starts __@a1b too high__
- @a2 Some errors __@a2b* fix themselves__
- @a3 Some __@a3b=yellow* stay for years__
--- @tan
# Tandy Leather's two years __@ti2 changed places__
[left 50]
cap @b0 Net income, as first reported
columns h=350 $ max=4.5
- (legend) gray In millions
- @b1 gray 2017 | ((@b1b=black 4.5))
- @b2 gray 2018 | ((@b2b=black 2.0))
[right]
cap @b3 After it corrected its errors
columns h=350 $ max=4.5
- (legend) green In millions
- @b4 green 2017 | ((@b4b 2.5))
- @b5 green 2018 | ((@b5b 4.4))
[full]
small Rounded, from the SEC's order against Tandy Leather, July 21, 2021
```

Say that something in your books is too high [a0] when Year 1 [a0b] ends. [a1] Then Year 2 [a1b] starts with it. So [ti1] one error touches two years. [a2] Some errors [a2b] fix themselves by the end of the second one. [a3] And some [a3b] stay for years. [tan] Here's what errors can do to two years. Tandy Leather sells leather, and the tools to work it. [b0] In its first reports, net income fell by more than half, [b1] from [b1b] $4.5 million in 2017 [b2] to [b2b] $2 million in 2018. [b3] Then it corrected its inventory, and some other errors. [b4] Now 2017 was [b4b] $2.5 million, [b5] and 2018 was [b5b] $4.4 million. [ti2] The bad year was the good one. [title] In this video, we'll make four errors in one ski shop, and follow each through two years: [inv] a wrong count, [wag] unpaid wages, [adv] lessons that were paid in advance, [mac] and a machine. Then [all] we'll add them up, [when] and correct them, which depends on when you find them. We'll put [tax] taxes back in. And at the end, [mart] Stein Mart, where a new error came in every quarter.

## Ending inventory is too high (inv)

```screen
strip 1
# Polar Co. counts some skis __@ti1 twice__
[left 40]
image double-count 1:1 w=490
[right]
list plain
- @c1 Counted on __@c1b December 31, Year 1__
- @c2 Inventory: __@c2b* $10,000 too high__
- @c3 Taxes: __@c3b left out for now__
--- @one
# Year 1: the cost is too low, so __@ti2 income is too high__
table Year 1 | Recorded | Should be
- @d1 Goods it could sell | __@d1b $300,000__ | $300,000
- @d2 Ending inventory | ((@d2c=black (60,000))) | ((@d2b (50,000)))
- @d3 (total) Cost of goods sold | __@d3b $240,000__ | __@d3c $250,000__
text @d4 Cost of goods sold is __@d4b* $10,000 too low__
--- @two
# Year 2: the cost is too high, so __@ti3 income is too low__
table Year 2 | Recorded | Should be
- @e1 Beginning inventory | ((@e1b=black $60,000)) | $50,000
- @e2 Purchases | 270,000 | 270,000
- @e3 Ending inventory, __@e3b right__ | (70,000) | (70,000)
- @e4 (total) Cost of goods sold | __@e4b $260,000__ | __@e4c $250,000__
text @e5 Cost of goods sold is __@e5b* $10,000 too high__
--- @grd
# By the end of Year 2, __@ti4 it fixed itself__
strip done 1 @f3 Fixed
table Polar Co. is off by | Year 1 | Year 2
- @f1 Net income | __@f1b $10,000 too high__ | __@f1c $10,000 too low__
- @f2 Retained earnings, year-end | __@f2b=yellow $10,000 too high__ | __@f3b* Right__
--- @rul
# Which way does income go?
[left 40]
image seesaw 1:1 w=480
[right]
list plain
- @h1 __@h1a Ending__ inventory and income: // __@h1b* the same way__
- @h2 __@h2a Beginning__ inventory and income: // __@h2b* opposite ways__
```

Polar has a ski shop. [c1] On [c1b] the last day of Year 1, somebody counts the skis, and counts a few of them [ti1] twice. [c2] So ending inventory is [c2b] $10,000 too high. [c3] We'll leave taxes [c3b] for later. [one] What does that do to income? [d1] In Year 1, Polar had [d1b] $300,000 of goods that it could sell. [d2] Take off the skis that are left. That should be [d2b] $50,000, but the books say [d2c] $60,000. [d3] The rest is the cost of what it sold: [d3b] $240,000 in the books, when it should be [d3c] $250,000. [d4] So that cost is [d4b] $10,000 too low, and [ti2] income is $10,000 too high. [two] Now turn the page to Year 2. [e1] It starts with last year's count, so it starts with [e1b] $10,000 too much. [e2] Polar buys more skis, [e3] and at the end of the year, the count is [e3b] right. [e4] So the cost of what it sold comes to [e4b] $260,000, not [e4c] $250,000. [e5] This time, it's [e5b] $10,000 too high, and [ti3] income is too low. [grd] Put the two years side by side. [f1] Net income is [f1b] $10,000 too high, then [f1c] $10,000 too low. [f2] So retained earnings are [f2b] too high when Year 1 ends. [f3] And when Year 2 ends, they're [f3b] right. [ti4] It fixed itself. [rul] Here's a way to remember the direction. [h1] [h1a] Ending inventory and income go [h1b] the same way. [h2] [h2a] Beginning inventory and income go [h2b] opposite ways.

## Wages that nobody recorded (wag)

```screen
strip 2
# The work is done __@ti1 before the year ends__
timeline 9..15 pad=0
- @g0 year gray 9..12 The end of Year 1
- @g0 year gray 12..15 The start of Year 2
- @g1 11.8 ^ w=560 The last week of December ;; Workers earn __@g1b $6,000__
- @g2 13.6 w=560 January ;; Polar Co. pays, and __@g2b=yellow records the expense__
text @g3 The expense belongs to __@g3b* Year 1__
--- @wgr
# The expense is __@ti2 one year late__
strip done 2 @i4 Fixed
table Polar Co. is off by | Year 1 | Year 2
- @i1 Wages expense | __@i1b $6,000 too low__ | __@i1c $6,000 too high__
- @i2 Net income | __@i2b $6,000 too high__ | __@i2c $6,000 too low__
- @i3 Retained earnings, year-end | $6,000 too high | __@i4b* Right__
```

The second error is about wages. [g0] [g1] In the last week of December, the people in the shop earn [g1b] $6,000. [g2] They're paid in January, and that's when Polar [g2b] records the expense. But [ti1] the work was done before the year ended. [g3] So the expense belongs to [g3b] Year 1. [wgr] [ti2] It's one year late. [i1] Wages expense is [i1b] too low in Year 1, and [i1c] too high in Year 2. [i2] Income goes the other way: [i2b] $6,000 too high, then [i2c] $6,000 too low. [i3] So retained earnings are wrong when Year 1 ends, [i4] and when Year 2 ends, they're [i4b] right. It fixed itself, too.

## Lessons paid in advance (adv)

```screen
strip 3
# Customers pay for __@ti1 next month's lessons__
[left 40]
image ski-lesson 1:1 w=490
[right]
list plain
- @j1 Paid in December: __@j1b $15,000__
- @j2 Taught in __@j2b January__
- @j3 Recorded at once, __@j3b=yellow as revenue__
- @j4 It should be __@j4b* unearned revenue__
--- @agr
# Year 2 teaches, and __@ti2 records no revenue__
strip done 3 @k3 Fixed
table Polar Co. is off by | Year 1 | Year 2
- @k1 Lesson revenue | __@k1b $15,000 too high__ | __@k1c $15,000 too low__
- @k2 Net income | $15,000 too high | $15,000 too low
- @k4 Retained earnings, year-end | $15,000 too high | __@k3b* Right__
--- @mir
# Paying early is __@ti3 the mirror image__
buckets h=250
- @l1 ![ski-lesson] __@l1b A customer pays you early__
  - @l2 Income is __@l2b* too high__, // then too low
- @l3 ![insurance] __@l3b You pay early__, for insurance
  - @l4 Income is __@l4b* too low__, // then too high
```

The third one goes through revenue. [j1] In December, customers pay [j1b] $15,000 for ski lessons, [j2] and the lessons are [j2b] in January. [ti1] So it's next month's work. [j3] But Polar records it all [j3b] as revenue when the cash comes in. [j4] It owes those people a lesson, so it should be a liability, [j4b] unearned revenue. [agr] [k1] Year 1's revenue is [k1b] $15,000 too high. Then Polar teaches the lessons in Year 2, [ti2] and records nothing, so that year is [k1c] $15,000 too low. [k2] Income goes the same way. [k4] And at the end of Year 2, [k3] retained earnings are [k3b] right. That's three out of three. [mir] Now turn it around. [l1] When [l1b] a customer pays you early, and you call it revenue, [l2] income is [l2b] too high first. [l3] When [l3b] you pay early, say for next year's insurance, and you call it expense, [ti3] it's the mirror image. [l4] Income is [l4b] too low first.

## A machine that went to expense (mac)

```screen
strip 4
# The last error is __@ti1 a machine__
[left 40]
image snow-machine 1:1 w=490
[right]
list plain
- @m1 Bought January 1, Year 1: __@m1b $40,000__
- @m2 It lasts __@m2b four years__
- @m3 Recorded as __@m3b=yellow repairs expense__
--- @mgr
# Two years later, it is __@ti2=yellow still wrong__
strip done 4 @n4 Not yet
table Polar Co. | Year 1 | Year 2
- @n1 Expense, recorded | $40,000 | $0
- @n2 Expense, should be | 10,000 | 10,000
- @n3 Net income is off by | __@n3b $30,000 too low__ | __@n3c $10,000 too high__
- @n4 Retained earnings, year-end | $30,000 too low | __@n4b=yellow* $20,000 too low__
--- @lng
# It takes __@ti3 as long as the machine lasts__
columns h=400 $ max=30000
- (legend) green Retained earnings are too low by
- @o1 End of // Year 1 | ((@o1b 30000))
- @o2 End of // Year 2 | ((@o2b 20000))
- @o3 End of // Year 3 | ((@o3b 10000))
- @o4 End of // Year 4 | ((@o4b 0))
```

[ti1] The last error is a machine. [m1] On the first day of Year 1, Polar pays [m1b] $40,000 for one that makes snow. [m2] It should last [m2b] four years, [m3] but somebody records it as [m3b] repairs expense. [mgr] [n1] So Year 1 takes all $40,000, and Year 2 takes nothing. [n2] Each of them should've had $10,000 of depreciation. [n3] So Year 1's income is [n3b] $30,000 too low, and Year 2's is [n3c] $10,000 too high. It's coming back, but slowly. [n4] When Year 2 ends, retained earnings are [ti2] still [n4b] $20,000 too low. [lng] After that, $10,000 comes back every year. [o1] Retained earnings start out [o1b] $30,000 too low. [o2] A year later, it's [o2b] $20,000, [o3] and then it's [o3b] $10,000. [o4] And after four years, it's [o4b] zero. [ti3] That error lasts as long as the machine would.

## All four at once (all)

```screen
# Put all four __@ti1 in one set of books__
table Income is too high, or (too low) | Year 1 | Year 2
- @p1 Skis counted twice | __@p1b $10,000__ | $(10,000)
- @p2 Wages not recorded | __@p2b 6,000__ | (6,000)
- @p3 Lessons paid early | __@p3b 15,000__ | (15,000)
- @p4 Machine in expense | __@p4b (30,000)__ | __@p4c 10,000__
- @p5 (total) Together | ((@p5b $1,000)) | ((@p5c $(21,000)))
--- @rep
# Year 1 looks __@ti2 almost right__
[left 40]
image four-tags 1:1 w=490
[right]
table Net income | Reported | Right
- @q1 Year 1 | __@q1a $100,000__ | ((@q1b $99,000))
- @q2 Year 2 | __@q2a 120,000__ | ((@q2b 141,000))
--- @bal
# But the balance sheet is __@ti3=yellow* wrong in four places__
cards h=210
- @r1 ![skis] Ending // inventory: // $10,000 // __@r1b too high__
- @r2 ![pay-window] Wages // payable: // $6,000 // __@r2b too low__
- @r3 ![ski-lesson] Unearned // revenue: // $15,000 // __@r3b too low__
- @r4 ![snow-machine] The snow // machine: // $30,000 // __@r4b missing__
```

Now put all four [ti1] in one set of books. [p1] In Year 1, the count makes income [p1b] $10,000 too high. [p2] The wages add [p2b] $6,000, [p3] and the lessons [p3b] $15,000. [p4] But the machine goes the other way, by [p4b] $30,000. [p5] So together, they're off by only [p5b] $1,000. In Year 2, the first three turn around, and only [p4c] $10,000 of the machine comes back. That's [p5c] $21,000 too low. [rep] [q1] Polar had reported [q1a] $100,000 for Year 1, and the right number is [q1b] $99,000. So [ti2] it looks almost right. [q2] But Year 2 reported [q2a] $120,000, and that should've been [q2b] $141,000. [bal] And is Year 1 really almost right? Look at its balance sheet. It's [ti3] wrong in four places. [r1] Inventory is [r1b] too high. [r2] Polar owes its workers $6,000, and [r2b] wages payable don't show it. [r3] It owes $15,000 of lessons, and [r3b] unearned revenue doesn't show that. [r4] And [r4b] a whole machine is missing. Errors can hide each other in income, so check the balance sheet, too.

## Correct them when you find them (when)

```screen
# The entry depends on __@ti1 when you find the error__
timeline 0..36 pad=0
- @s0 year gray 0..12 Year 1
- @s0 year gray 12..24 Year 2
- @s0 year gray 24..36 Year 3
- @s1 8 w=430 __@s1b Year 1 is still open__ ;; Fix its own accounts
- @s2 19.5 w=430 __@s2b Year 2 is still open__ ;; Retained earnings
- @s3 31 w=430 __@s3b Year 3 or later__ ;; Often no entry
text @s4 One error, and __@s4b* three answers__
--- @y1e
# Year 1 is __@ti2 still open__
[left 40]
image double-count 1:1 w=470
[right]
journal End of Year 1
- @t1 Dr __@t1b Cost of goods sold__ | 10,000
- @t2 Cr __@t2b Inventory__ | 10,000
--- @y2e
# In Year 2, the debit goes to __@ti3 retained earnings__
table Before closing Year 2 | Debit | Credit
- @u1 Skis, $10,000 | Retained earnings | __@u1b Inventory__
- @u2 Wages, $6,000 | Retained earnings | __@u2b Wages expense__
- @u3 Lessons, $15,000 | Retained earnings | __@u3b Lesson revenue__
small Periodic inventory system (skis entry adjusts Year 2 beginning inventory)
--- @y2m
# The machine __@ti4 comes back__
journal Before closing Year 2
- @v1 Dr __@v1b Machine__ | 40,000
- @v2 Cr __@v2b Accumulated depreciation__ | 10,000
- @v3 Cr __@v3b Retained earnings__ | 30,000
text @v4 Then Year 2 records __@v4b* its own $10,000__
--- @y3e
# In Year 3, __@ti5 only the machine__ needs an entry
[left 36]
image snow-machine 1:1 w=430
[right]
journal January 1, Year 3
- @w1 Dr Machine | 40,000
- @w2 Cr Accumulated depreciation | 20,000
- @w3 Cr Retained earnings | 20,000
text @w4 The other three: __@w4b* no entry__
--- @res
# No entry does __@ti6=yellow not mean no work__
[left 40]
image old-folder 1:1 w=470
[right]
list plain
- @z1 Retained earnings are __@z1b right__
- @z2 The income of Years 1 and 2 // is __@z2b=yellow still wrong__
- @z3 Material, and in the report? // __@z3b* Restate for all four__
```

So how do you correct them? Say that they're all material. [s0] Then it depends on [ti1] when you find them. [s1] If [s1b] Year 1 is still open, you fix its own accounts. [s2] During [s2b] Year 2, you go through retained earnings. [s3] And from [s3b] Year 3 on, there's often no entry. [s4] So one error has [s4b] three answers. [y1e] Take the skis. If Year 1 is [ti2] still open, nothing is in retained earnings yet. So fix the accounts that are wrong. [t1] Debit [t1b] cost of goods sold, because it's too low, [t2] and credit [t2b] inventory, because it's too high. [y2e] In Year 2, last year's income is already in [ti3] retained earnings, so that's where the debits go. [u1] For the skis, assuming a periodic inventory system, credit [u1b] inventory to fix Year 2's beginning balance. [u2] For the wages, credit [u2b] wages expense, because Year 2 paid for Year 1's work. [u3] For the lessons, credit [u3b] revenue, because Year 2 did the teaching. [y2m] And the machine [ti4] comes back. [v1] Debit [v1b] the machine for its full cost. [v2] Credit [v2b] accumulated depreciation for Year 1, [v3] and credit [v3b] retained earnings for the $30,000 that Year 1 was missing. [v4] Then Year 2 takes [v4b] its own $10,000. [y3e] In Year 3, [ti5] only the machine needs an entry. [w1] It comes back, [w2] now with two years of depreciation, [w3] and retained earnings get $20,000. [w4] The other three need [w4b] no entry. [res] But that [ti6] doesn't mean no work. [z1] Retained earnings are [z1b] right. [z2] But the income of Years 1 and 2 is [z2b] still wrong. [z3] The errors are material, so if the report shows those years, [z3b] restate them, for all four.

## Put the taxes back in (tax)

```screen
strip off
# The tax return had __@ti1 the same mistake__
[left 40]
image tax-return 1:1 w=450
[right]
list plain
- @x1 Year 1's income was // __@x1b $10,000 too high__
- @x2 At 25%, Polar Co. paid // __@x2b $2,500 too much tax__
- @x3 It can __@x3b* claim that back__
--- @txe
# The correction is __@ti2 net of tax__
journal Before closing Year 2
- @y1 Dr __@y1b* Retained earnings__ | 7,500
- @y2 Dr __@y2b Income tax refund receivable__ | 2,500
- @y3 Cr __@y3b Inventory__ | 10,000
small Periodic inventory system
```

What about taxes? Go back to the skis, and say that the tax return had [ti1] the same mistake. [x1] Year 1's income was [x1b] $10,000 too high. [x2] So at 25%, Polar paid [x2b] $2,500 too much, [x3] and it can [x3b] claim that back. [txe] Here's the entry in Year 2 under a periodic inventory system. [y1] Retained earnings lose [y1b] only $7,500, [ti2] net of tax. [y2] The other $2,500 is [y2b] a refund that Polar will get. [y3] And [y3b] inventory still comes down by the full $10,000.

## A new error every quarter (mart)

```screen
strip off
# What if Year 2 has __@ti1 its own error__?
[left 38]
image double-count 1:1 w=450
[right]
table Inventory is too high by |
- @aa1 End of Year 1 | ((@aa1b=black $10,000))
- @aa2 End of Year 2 | ((@aa2b 4,000))
- @aa3 (total) Year 2's income | __@aa3b* $6,000 too low__
--- @ste
# Stein Mart __@ti2a lowered its prices__, but __@ti2=yellow not its inventory__
[left 40]
image sale-coat 1:1 w=470
[right]
text @dd1 It lowered inventory
text @dd2 __@dd2b=line "at the time the product was sold__
text @dd3 as opposed to __@dd3b=line immediately__ // when the markdown was taken."
small SEC order against Stein Mart, September 22, 2015, // settled without admitting or denying the findings
--- @qua
# Pretax income, off in __@ti3 every quarter__ of fiscal 2011
svg h=490
<line x1="960" x2="960" y1="0" y2="480" stroke="var(--quiet)" stroke-width="2" />
<text x="936" y="36" text-anchor="end" font-weight="500">Too low</text><text x="984" y="36" font-weight="500">Too high</text>
<g data-at="ee1"><text x="0" y="112">First quarter</text><bar x="972" y="72" width="275" height="50" class="green" /><text x="1268" y="112" hl="ee1b">$3,051,000</text></g>
<g data-at="ee2"><text x="0" y="192">Second quarter</text><bar x="777" y="152" width="171" height="50" class="gray" /><text x="756" y="192" text-anchor="end" hl="ee2b">$1,904,000</text></g>
<g data-at="ee3"><text x="0" y="272">Third quarter</text><bar x="972" y="232" width="88" height="50" class="green" /><text x="1081" y="272" hl="ee3b">$975,000</text></g>
<g data-at="ee4"><text x="0" y="352">Fourth quarter</text><bar x="695" y="312" width="253" height="50" class="gray" /><text x="674" y="352" text-anchor="end" hl="ee4b">$2,817,000</text></g>
<g data-at="ee5"><text x="0" y="458" font-weight="500" hl="ee6">The whole year</text><bar x="885" y="418" width="63" height="50" class="gray" /><text x="852" y="458" text-anchor="end" ring="ee5b">$696,000</text></g>
small SEC order against Stein Mart, September 22, 2015
```

One more. Say that Year 2 has [ti1] its own error. [aa1] Inventory was [aa1b] $10,000 too high at the end of Year 1, [aa2] and at the end of Year 2, it's [aa2b] $4,000 too high. [aa3] So Year 2's income is $4,000 too high, less the $10,000 that comes back. That's [aa3b] $6,000 too low. [ste] This happened to Stein Mart, a chain of discount clothing stores. When it [ti2a] cut a price for good, it should've lowered its inventory that day. [dd1] But the SEC found that for some items, it did that, quote, [dd2] [dd2b] "at the time the product was sold [dd3] as opposed to [dd3b] immediately when the markdown was taken." [ti2] So inventory was too high in between. [qua] And every quarter, old errors came back, [ti3] while new ones came in. [ee1] In fiscal 2011, the first quarter was [ee1b] about $3 million too high. [ee2] The second was [ee2b] almost $2 million too low. [ee3] The third, [ee3b] about $1 million too high. [ee4] The fourth, [ee4b] almost $3 million too low. [ee5] And the whole year? Only [ee5b] about $700,000 too low. So [ee6] a year can look almost right, while no quarter in it is.

## The whole thing on one screen (recap)

```screen
strip off
# One error, two years
recap
- @r1 :package: Ending inventory | __@r1b* Income goes the same way__
- @r2 :repeat: Inventory, accruals, advances | __@r2b* Fixed when Year 2 ends__
- @r3 :snowflake: An asset in expense | __@r3b=yellow* Wrong for as long as it lasts__
- @r4 :lock-open: Found before closing | __@r4b* Fix that year's own accounts__
- @r5 :landmark: Found in Year 2 | __@r5b* Retained earnings__, net of tax
- @r6 :history: Fixed itself | No entry. If material, __@r6b* restate__
```

Here's all of it. [r1] When ending inventory is wrong, income is wrong [r1b] the same way. [r2] Errors in inventory, accruals, and advances are [r2b] fixed when the second year ends. [r3] An asset that went to expense stays wrong [r3b] for as long as it should've lasted. [r4] If the year is open, [r4b] fix its own accounts. [r5] If it's closed, go to [r5b] retained earnings. [r6] And if the error fixed itself, there's no entry, but when it's material, you still [r6b] restate the years you show.

## Where to go next (outro)

[links] So when you find an error, don't stop at the year where it was made. Follow it into the next one. [next] In the next video, the year is over, the statements aren't out yet, and then something big happens. [date] Nice work getting through this one.
