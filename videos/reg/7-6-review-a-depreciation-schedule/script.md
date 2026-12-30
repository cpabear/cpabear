---
number: 7.6
title: Simulation: // review a depreciation schedule
subtitle: Calloway Grounds, one asset at a time
bear: aud
voice: Rob
spoken: shine
links: This simulation, more like it, and the chapter
---

## Check the facts behind every number (hook)

```screen
# What is __@ti1 a depreciation schedule__?
[left 38]
image checklist 1:1 w=480
[right]
big @own What a business owns, // and what it deducts this year
list plain
- @m1 Is __@m1+0.4* the date__ right?
- @m2 Is __@m2+0.3* the class__ right?
- @m3 Is the thing __@m3+0.5* still there__?
--- @wm
# __@ti2 Waste Management__'s trucks, in the 1990s
logo wm
[left 38]
image garbage-truck 1:1 w=500
[right]
big @sec In 2002, the SEC sued // __@sec+0.8 six former officers__
text @q It said that they // "__@q+1=line avoided depreciation expenses__ // on their garbage trucks"
small Securities and Exchange Commission (SEC), March 2002
--- @how
# How do you __@ti3 avoid depreciation__?
logo wm
buckets h=220
- @lng ![hourglass] __@lng+0.2 Longer lives__
  - @lng+0.6 The trucks last more years // on paper
- @sal ![coins] __@sal+0.2 Higher salvage value__
  - @sal+0.6 They are worth more at the end, // on paper
text @corr The company corrected its profits by about __@corr2 $1.7 billion__, for this and more
--- @tax
# On a tax return, the facts __@ti4 come from you__
buckets h=220
- @law ![law-books] The law sets
  - @law+0.5 __@law+0.6 The years__
  - @nos __@nos+0.3=yellow No salvage value__
- @inp ![exhibits] Somebody enters
  - @d1 __@d1+0.1* The dates__
  - @d2 __@d2+0.1* The classes__
  - @d3 __@d3+0.1* The elections__
```

[ti1] A depreciation schedule lists what a business owns, [own] and what it deducts for each thing this year. To review one, you check the facts behind every number. [m1] Is the date right? [m2] Is the class right? [m3] Does the business still have it? When those facts are wrong, the numbers can be very wrong. [wm] Look at [ti2] Waste Management, and its garbage trucks. [sec] In 2002, the SEC sued six of its former officers. [q] It said that in the 1990s, they "avoided depreciation expenses on their garbage trucks." [how] How do you [ti3] do that? [lng] The SEC said that they gave the trucks longer lives, [sal] and a higher value at the end, without good support. [corr] The company had already corrected its profits by about [corr2] $1.7 billion, for this and other things. [tax] Those were its financial statements. On a tax return, nobody gets to pick a life or a salvage value. [law] The law sets the years, [nos] and salvage value isn't used at all. But [inp] [ti4] somebody still enters [d1] the dates, [d2] the classes, [d3] and the elections. [title] In this video, we'll work a whole simulation. We'll see [view] what's on the screen, [test] find the convention, and correct the schedule [excavator mowers pickup loader paving] one asset at a time. Then we'll [total] look at the total, and [older] at mistakes from earlier years.

## What is on the screen (view)

```screen
# __@ti1 Calloway Grounds__ needs a review
[left 38]
image teresa 1:1 w=500 | @ter Teresa Calloway
[right]
big @ti1+0.5 Her landscaping business
list plain
- @stf A staff accountant drafted // the __@stf+0.8 2026 schedule__
- @you __@you+0.2* You review it__ // against the client's notes
--- @shot
# There are __@ti2 three exhibits__ and three columns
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
- @colc Column C ;; Yours, and __@zero 0__ is an answer
[full]
small Practice exam view. Not affiliated with or endorsed by the AICPA, NASBA, or Prometric.
--- @ex
# What is __@ti3 in the exhibits__?
cards h=230
- @e1 ![ledger] __@e1+0.2 The draft__ ;; Costs and dates
- @e2 ![notes] __@e2+0.2* The client's notes__ ;; The pickup's seller, // what she elected, // and what she sold
- @e3 ![calendar] __@e3+0.2 The rates__ ;; Only useful once you know // __@e3b which row__
--- @dr
# Every total agrees, and __@all=yellow every line is wrong__
doc Draft depreciation schedule ;; Calloway Grounds, 2026
- @dr+0.3 Excavator | 9,095
- @dr+0.3 Riding mowers | 42,858
- @dr+0.3 Pickup truck, used | 36,000
- @dr+0.3 Equipment trailer | 12,000
- @dr+0.3 Skid-steer loader | 80,000
- @dr+0.3 Yard paving | 4,500
- (total) @add Total for 2026 | ((@add+0.6=black 184,453))
```

[ter] Teresa Calloway has a landscaping business, [ti1] Calloway Grounds. [stf] A staff accountant has drafted her depreciation schedule for 2026, [you] and you have to review it. [shot] This is the simulation, in our practice exam view. It's linked below the video. [exh] There are three [ti2] exhibits along the top. [open] Click one, and it opens beside the task. [colb] Column B is what the draft says. [colc] Column C is for your answers, [zero] and if there's no deduction, you enter a zero. [ex] What's in [ti3] the exhibits? [e1] The draft has the costs and the dates. [e2] The notes are from a meeting with Teresa. They say who sold her the pickup, what she elected, and what she sold. [e3] And the rates are only useful once you know [e3b] which row to use. So read the notes first. [dr] Here's the draft. [add] It adds up to $184,453, and the multiplication is right, too. But [all] every line in it is wrong. Let's see why.

## The convention comes first (test)

```screen
# Is it __@ti1 half-year__, as the draft says?
[left 38]
image calendar 1:1 w=480
[right]
big @rule More than __@rule+0.6* 40%__ // in the last three months?
list plain
- @mq Then this year's additions // use __@mq+0.9* mid-quarter__
--- @ord
# Which __@ord+0.6 cost__ goes into the test?
stack max=60000 The mowers __@mwc+0.7=black cost $60,000__
- @o179 gray 40000 $40,000 ;; Section 179 comes off first
- @o20 green 20000 __@o20+0.5 $20,000__ ;; In the test
text @obon Bonus comes later, so the test __@obon+0.8=yellow ignores it__
--- @what
# What goes into __@ti2 the test__?
cards h=165
- @m ![mowers] Mowers ;; __@m2 $20,000__
- @p ![pickup] Pickup ;; __@p2 $36,000__
- @t ![trailer] Trailer ;; __@t2=yellow $0__
- @l ![loader] Loader ;; __@l2 $80,000__
- @y ![paving] Paving ;; __@y2 $90,000__
text @t2+0.8 Bought and sold in one year: left out
text @byt Bonus comes later: the paving __@byt+0.8* counts in full__
--- @q
# The last quarter is __@ti3 far over 40%__
stack max=226000 In the test: __@q+0.8 $226,000__
- @f green 170000 __@f2 $170,000__ ;; October and November
- @q+1.6 gray 56000 $56,000 ;; March and June
- (mark) @f 90400 40%
eq @pct $170,000 ÷ $226,000 = ((@pct+0.4 75%))
table Answer 1 | Draft | Correct
- @ans Convention for the 2026 additions | Half-year | __@ans2* Mid-quarter__
```

The first answer is the convention for this year's additions. The draft says [ti1] half-year. [rule] But if more than 40% of the year's cost came in the last three months, [mq] all of this year's additions have to use mid-quarter. [ord] Which cost do you use for this test? Take [mwc] the mowers. They cost $60,000, and Teresa wants $40,000 of Section 179 on them. [o179] That comes off first, [o20] so $20,000 goes into the test. [obon] Bonus is different. It comes after the test, so for now, you ignore it. [what] So what goes into [ti2] the test? [m] The mowers, [m2] $20,000. [p] The pickup is $36,000. It can't use Section 179, as we'll see, so [p2] all of it counts. [t] The trailer was bought and sold in the same year, so [t2] it stays out. [l] The loader is [l2] $80,000. [y] And the paving is [y2] $90,000. Bonus will take that whole cost, [byt] but the test comes first, so it still counts. [q] That's $226,000. [f] The loader and the paving came in October and November, [f2] $170,000 together. [pct] That's 75%, so it's [ti3] far over the limit. [ans] The answer isn't half-year. It's [ans2] mid-quarter.

## An old asset keeps its convention (excavator)

```screen
# The excavator is __@ti1 from 2024__
[left 38]
image excavator 1:1 w=500
[right]
big @x1 The draft has $9,095
list plain
- @x2 Does it move to mid-quarter? __@x3=yellow No__
- @x4 That is only for __@x4+0.4* this year's additions__
- @hy The excavator stays on __@hy+0.6* half-year__
--- @tl
# 2026 is its third year, and __@ti2 its last__
timeline pad=0 0..36
- @tl+0.3 3.5 __@tl+0.6 April 2024__ ;; Placed in service
- @y3 span green 24..30 __@hf* Half of 2026__
- @sold 31.5 __@sold+0.4 August 2026__ ;; Sold
- @tl year gray 0..12 2024
- @tl year gray 12..24 2025
- @tl year gray 24..36 2026
text @hw Under half-year, the year of a sale is __@hw+0.6 half a year__, too
--- @c0
# The draft stopped __@ti3 one step early__
table Excavator, 2026 | Amount
- @c1 Third year: $52,000 × 17.49% | ((@c1b=black $9,094.80))
- @c2 Half, because she sold it | × 1/2
- (total) @c3 Answer 2 | ((@c3+0.4 $4,547))
text @rnd Round __@rnd2* once, at the end__
```

Next is the excavator. Teresa started using it [ti1] in April 2024, [x1] and the draft has $9,095. [x2] Does it move to mid-quarter, too? [x3] No. [x4] That's only for this year's additions. [hy] An older asset keeps the convention that it started with, and for the excavator, that's half-year. [tl] So what's wrong with the draft? 2026 is its third year. [sold] But Teresa sold it in August, so it's also [ti2] the last one. [hw] Under half-year, the year of a sale is half a year, whatever the month. [y3] So the excavator gets [hf] half of 2026. [c0] Now the math. [c1] A full third year is 17.49% of the $52,000 cost, [c1b] or about $9,095. And [ti3] there the draft stopped. [c2] Take half of it, [c3] and the answer is $4,547. [rnd] Don't round before you take the half. If you round twice, you can be off by a dollar. Round [rnd2] once, at the end.

## The mowers, and how to read the rates (mowers)

```screen
# The mowers have __@ti1 $20,000 left__
[left 38]
image mowers 1:1 w=500
[right]
big @mw $60,000, in March 2026
list plain
- @mw1 Section 179 takes __@mw2 $40,000__
- @mw3 Bonus takes nothing: she __@mw3+0.9* elected out__ // for 7-year property
- @mw4 So MACRS gets __@mw4+0.4 $20,000__
small MACRS: Modified Accelerated Cost Recovery System
--- @rt
# Which __@ti2* row__, and which __@ti2b* column__?
[left 64]
table First-year rate | 5-year | 7-year | 15-year
- @hr Half-year | 20.00% | __@hr2=yellow 14.29%__ | 5.00%
- @q1 __@q1+0.3 Quarter 1, March__ | 35.00% | ((@q1b 25.00%)) | 8.75%
- @rt+0.3 Quarter 2 | 25.00% | 17.85% | 6.25%
- @rt+0.3 Quarter 3 | 15.00% | 10.71% | 3.75%
- @rt+0.3 Quarter 4 | 5.00% | 3.57% | 1.25%
[right]
big @mch Mowers: // 7-year, in March
eq @mc $20,000 × 25%
eq @mc+0.8 = ((@mc+1.2 $5,000))
text @sep MACRS only
```

Teresa bought the riding mowers in March, [mw] for $60,000. [mw1] The notes say that the limits on Section 179 aren't a problem, so [mw2] $40,000 is fine. [mw3] There's no bonus, because Teresa elected out of it for all 7-year property. [mw4] That leaves [ti1] $20,000 for MACRS. [rt] Now open the rates, and find [ti2] the right row, and [ti2b] the right column. [hr] The draft used half-year, [hr2] 14.29%. But you know that it's mid-quarter. [mch] The mowers are 7-year property, [q1] and March is in the first quarter, so it's [q1b] 25%. [mc] 25% of $20,000 is $5,000. [sep] This line asks only for MACRS, so leave the $40,000 out.

## The pickup came from her father (pickup)

```screen
# Who __@ti1* sold her__ the pickup?
[left 38]
image pickup 1:1 w=500
[right]
big @pk Bought used, from her father
list plain
- @pk2 A parent is __@pk2+0.4* a related party__
- @n1 Section 179: __@n1+0.5=yellow no__
- @n2 Bonus: __@n2+0.3=yellow no__
- @n3 MACRS: __@n3+0.4 yes__
--- @rt2
# The pickup has __@ti2 a different 25%__
[left 64]
table First-year rate | 5-year | 7-year | 15-year
- @rt2+0.3 Half-year | 20.00% | 14.29% | 5.00%
- @rt2+0.3 Quarter 1 | 35.00% | 25.00% | 8.75%
- @jun __@jun+0.3 Quarter 2, June__ | ((@r25 25.00%)) | 17.85% | 6.25%
- @rt2+0.3 Quarter 3 | 15.00% | 10.71% | 3.75%
- @rt2+0.3 Quarter 4 | 5.00% | 3.57% | 1.25%
[right]
big @pch Pickup: // 5-year, in June
eq @pc $36,000 × 25%
eq @pc+0.8 = ((@pc+1.2 $9,000))
text @ag __@ag+0.3 Look it up__ again
--- @cap
# Is there __@ti3 a yearly limit__ on it?
buckets h=240
- @lb1 ![car] __@lb1+0.3 Passenger cars__
  - @lb1+1 A limit for each year
  - @lbw __@lbw+0.2* 6,000 pounds or less__
- @lb ![pickup] __@lb+0.3 Her pickup__
  - @lb+0.8 8,200 pounds, fully loaded
  - @lb2 __@lb2+0.3* Too heavy__ for the limit
```

The draft took Section 179 for the whole pickup. The notes tell you [ti1] who sold it to her. [pk] She bought it used, from her father, [pk2] and a parent is a related party. [n1] So there's no Section 179, [n2] and no bonus, either. [n3] Only MACRS is left. [rt2] Back to the rates. [pch] A pickup is 5-year property, [jun] and June is in the second quarter. That's [r25] 25%, [pc] and 25% of $36,000 is $9,000. [ti2] It's the same 25% that the mowers had, but it comes from another row and another column. So [ag] look it up again each time. [cap] You may also ask if there's [ti3] a yearly limit on it. [lb1] That limit is for passenger cars, [lbw] at 6,000 pounds or less. [lb] The notes say that this pickup weighs 8,200 pounds, loaded, [lb2] so it's too heavy to count as one.

## The trailer and the loader (loader)

```screen
# The trailer was bought and sold __@ti1* in one year__
[left 38]
image trailer 1:1 w=500
[right]
big @tr1 Bought in February, // sold in October
list plain
- @tr2 __@tr2+0.6=yellow No bonus__, and no MACRS
- @tr3 The answer is __@tr3+0.3 $0__
- @tr4 Her __@tr5 basis for the sale__: $12,000
--- @ld
# The loader is __@ti2 7-year property__, too
[left 38]
image loader 1:1 w=500
[right]
big @ld1 The draft: $80,000 of bonus
list plain
- @ld2 Ready to use in __@ld2+0.5 October 2026__
--- @ld3
# She elected out for __@ti4 the whole class__
cards h=230
- @ld3+0.4 ![mowers] Riding mowers ;; 7-year: __@ld4=yellow no bonus__
- @ld3+0.8 ![loader] Skid-steer loader ;; 7-year: __@ld4+0.5=yellow no bonus__
- @ld5 ![paving] Yard paving ;; 15-year: __@ld5+1 still gets bonus__
--- @rt3
# October has __@ti3 the lowest rate__
columns h=330 %
- @a1 gray Quarter 1 | 25%
- @a1+0.2 gray Quarter 2 | 17.85%
- @a1+0.4 gray Quarter 3 | 10.71%
- @a4 green Quarter 4 | ((@a4+0.6 3.57%))
eq @lc $80,000 × 3.57% = ((@lc+1 $2,856))
small First-year rates for 7-year property, under mid-quarter
```

[tr1] Teresa bought the trailer in February, and sold it in October. When you buy and sell something [ti1] in the same year, [tr2] it gets no bonus and no MACRS. [tr3] So the answer is zero. [tr4] She doesn't lose the $12,000. It's [tr5] her basis when she figures the gain or loss on the sale. [ld] The loader is next. [ld1] The draft took bonus on all $80,000. But a loader is [ti2] 7-year property, like the mowers, [ld2] and it was ready to use in October 2026. [ld3] An election out covers [ti4] the whole class for the year. [ld4] So the mowers and the loader both go without it. [ld5] The paving is in another class, and we'll come to that. [rt3] Back to the loader. It gets the regular rates. [a1] The rate goes down every quarter, [a4] and in the last one, it's only 3.57%. That's [ti3] the lowest of the four. [lc] 3.57% of $80,000 is $2,856.

## The paving gets more, not less (paving)

```screen
# The draft was __@ti1 far too low__ here
[left 38]
image paving 1:1 w=500
[right]
big @pv The draft: 5%, or $4,500
list plain
- @pv2 A land improvement: __@pv2+0.8* 15-year property__
- @pv3 She elected out __@pv3+0.6 only for 7-year__
- @pv5 Acquired after January 19, 2025
--- @cmp
# So the paving still __@ti2* gets bonus__
columns h=430 $
- @cmp gray Draft | ((@cmp+0.5=black 4500))
- @cor green Correct | ((@cor+0.6 90000))
text @less A review can also __@less+0.7* find a deduction__
```

The last asset is the paving in the yard, and here, the draft was [ti1] far too low. [pv] It took 5%, or $4,500. [pv2] Paving is a land improvement, so it's 15-year property. [pv3] Teresa elected out of bonus only for 7-year property, [pv5] and she acquired the paving after January 19, 2025. [cmp] So it still [ti2] gets bonus. In place of $4,500, [cor] it's the whole $90,000. [less] A review doesn't only take deductions away. It can find one, too.

## What the total was hiding (total)

```screen
# The last answer is __@ti1 Section 179__
table Section 179 | Draft | Correct
- @s1 Riding mowers | $40,000 | $40,000
- @s2 Pickup truck | 36,000 | __@s2+1=yellow 0__
- (total) @s3 Answer 8 | $76,000 | ((@s3+0.4 $40,000))
--- @tb
# The __@ti2 corrected__ schedule
table 2026 deduction | Draft | Correct
- @b1 Excavator | 9,095 | @b1 ((@b1+0.4 4,547))
- @b2 Riding mowers | 42,858 | @b2 ((@b2+0.4 45,000))
- @b3 Pickup truck | 36,000 | @b3 ((@b3+0.4 9,000))
- @b4 Equipment trailer | 12,000 | @b4 ((@b4+0.4 0))
- @b5 Skid-steer loader | 80,000 | @b5 ((@b5+0.4 2,856))
- @b6 Yard paving | 4,500 | @b6 ((@b6+0.4 90,000))
- (total) @b7 Total | $184,453 | @b7 ((@b7+0.6 $151,403))
--- @net
# The mistakes __@ti3* hid each other__
bridge h=400 $
- @n1 (start) Draft | ((@n1+0.4=black 184453))
- @n2 Four lines too high | ((@n2+0.7 -120692))
- @n3 green Two lines too low | ((@n3+0.6 +87642))
- @n4 (total) Correct | ((@n4+0.4 151403))
text @n5 A total that looks about right __@n5+0.8=yellow proves nothing__
```

The last answer is the total for [ti1] Section 179. [s1] The mowers have $40,000. [s2] The draft added $36,000 for the pickup, but the pickup can't use it. [s3] So it's $40,000. That's every answer. [tb] Now put the [ti2] corrected schedule together. [b1] The excavator is $4,547. [b2] The mowers are $45,000, with their Section 179. [b3] The pickup is $9,000, [b4] the trailer is zero, [b5] the loader is $2,856, [b6] and the paving is $90,000. [b7] The total is $151,403. [net] [n1] The draft was only about $33,000 more. But look at the lines. [n2] Four of them were too high, by almost $121,000 together. [n3] Two were too low, by almost $88,000. [n4] So the mistakes [ti3] hid each other. [n5] That's why you check every line, and not only the total.

## If the mistake is older (older)

```screen
# How many returns __@ti1 have the mistake__?
buckets h=220
- @o1 ![tax-return] __@o1+0.3 Only one return__
  - @o1b __@o1b+0.4* Amend__ that return
- @o2 ![filing-pile] __@o2+0.4 Two or more in a row__
  - @o2b __@o2b+0.4* Form 3115__, // with this year's return
--- @adj
# Form 3115 __@ti2 catches up__ on the missed years
buckets h=220
- @a1 ![cash] __@a1+0.4 She deducted too little__
  - @a1b She deducts the rest // __@a1b+0.7* all at once__, this year
- @a2 ![piggybank] __@a2+0.4 She deducted too much__
  - @a2b She adds it back to income, // usually over __@a2b+1.2* four years__
--- @bs
# Skipping depreciation __@ti3=yellow does not save basis__
[left 38]
image filing-cabinet 1:1 w=480
[right]
big @bs1 Basis goes down by what she took, // or __@bs1+1.6* could have taken__
text @bs2 So fix it __@bs2+0.3 before she sells__
```

This draft isn't filed yet, so you just fix it. But what if a mistake is already on a return? Ask [ti1] how many returns have it. [o1] If it's only one, [o1b] she can generally amend it. [o2] If it's two or more in a row, amending isn't allowed. By then, the mistake is a method of accounting, [o2b] and she changes it with Form 3115, filed with this year's return. [adj] That form also [ti2] catches up on the earlier years. [a1] If she deducted too little, [a1b] she deducts the rest all at once, this year. [a2] If she deducted too much, [a2b] she adds it back to income, usually over four years. [bs] And don't just leave a missing asset off the schedule. That [ti3] doesn't save her basis. [bs1] Basis goes down by the depreciation she took, or could have taken, whichever is more. [bs2] So fix it before she sells.

## Six habits for a review (recap)

```screen
# __@ti1 Six habits__ for the next schedule
recap
- @r1 :notebook-text: Read the notes first | @r1b __@r1b+0.2* Who sold it__, and is it still there?
- @r2 :calendar-clock: Then test the convention | @r2b __@r2c* After Section 179__, before bonus
- @r3 :history: Leave older assets alone | @r3b They __@r3b+0.3* keep their convention__
- @r4 :list-checks: Match each election to its class | @r4b __@r4c* 7-year__, but not 15-year
- @r5 :table-2: Look up each rate again | @r5b Its __@r5b+0.3 quarter__, and its __@r5c* class__
- @r6 :search-check: Check every line | @r6b __@r6b+0.3* A total can hide__ mistakes
```

Here are [ti1] six habits to take with you. [r1] Read the notes first, [r1b] and ask who sold each asset, and whether it's still there. [r2] Then test the convention, [r2b] with the cost [r2c] after Section 179 and before bonus. [r3] Leave the older assets alone, [r3b] because they keep their convention. [r4] Match each election to its class. [r4b] Teresa's was for [r4c] 7-year property, and nothing else. [r5] Look up each rate again, [r5b] by its quarter [r5c] and its class. [r6] And check every line, [r6b] because a total can hide a lot.

## Where to go next (outro)

The math on a schedule is almost never the problem, so go and check the facts. [links] This simulation is free on cpabear.com, along with more like it, and the full chapter on reviewing a schedule. [next] In the next video, the software has a list of messages about a schedule, and we'll clear them, one invoice at a time. [date] See you there.
