---
number: 5.2
title: Capitalized interest
subtitle: When interest belongs in the asset
bear: hourglass
voice: Tegan
spoken: shine
links: Property, Plant, and Equipment: the chapter, practice questions, and simulations
strip: Average the spending | Apply the rates | Check the cap
---

## Interest that goes into an asset (hook)

```screen
# Interest can be part of __@ti1 what you build__
[left 40]
image bean-warehouse 1:1 w=520
[right]
big @def Capitalized interest
list plain
- @loan __@loan2 Interest__, while a company builds
- @cost It goes into __@cost2* the cost of the asset__
- @dep It becomes an expense later, // __@dep2 as depreciation__
--- @rc
# Royal Caribbean puts interest __@ti2* into its ships__
[left 40]
image cruise-yard 1:1 w=520
[right]
logo royal-caribbean-group
big @rc A cruise ship takes years to build
list plain
- @pay It __@pay2 pays the shipyard__ // as the work goes on
- @in The interest on that money // goes into __@in2* the cost of the ship__
small Royal Caribbean Group's Form 10-K for 2025
--- @amt
# In 2025, that was __@ti3 $85 million__
logo royal-caribbean-group
columns h=380 max=110 $
- @n23 2023 | ((@n23b=black 99))
- @n24 2024 | ((@n24b=black 63))
- @amt 2025 | ((@n25+0.8* 85))
text @line On its income statement: "Interest expense, // __@line2=line net of interest capitalized__"
small @amt Interest capitalized, in millions. Form 10-K for 2025, Notes 2 and 6
```

When a company builds something for itself, [def] some of the interest on its loans can go into [ti1] the cost of what it builds. That's called capitalized interest. [loan] So the [loan2] interest isn't an expense right away. [cost] It's part of [cost2] the asset, [dep] and it becomes an expense later, [dep2] as depreciation. [rc] Royal Caribbean does this with its ships. A cruise ship takes years to build, [pay] and the company [pay2] pays the shipyard as the work goes on. [in] The interest on that money goes [ti2] into the ship, as part of [in2] its cost. [amt] In 2025, that was [ti3] [n25] $85 million. [n24] The year before, it was [n24b] 63, [n23] and before that, [n23b] 99. [line] So the income statement has a line that says "Interest expense, [line2] net of interest capitalized." [title] In this video, we'll see [why] why interest goes in, and then find the number in three steps. We'll [average] average the spending, [rates] apply the rates, [cap] and check the cap. Then we'll see [lands] where it lands on the statements, [second] what a second year adds, [period] when it starts and stops, and [traps] two facts that fool people.

## Why interest goes in at all (why)

```screen
# Kodiak Partners builds __@ti1 its own warehouse__
[left 40]
image beans 1:1 w=500
[right]
big @k It sells coffee beans
list plain
- @k1 The work takes all of __@k1b Year 1__
- @k2 It pays the builders __@k2b $600,000__
- @k3 Its interest for the year, // on everything it owes: __@k3b $105,000__
text @k4 How much of that interest is __@k4b* the warehouse's__?
--- @tie
# The money is tied up __@ti4 while the work goes on__
timeline 0..12 pad=60
- @tie2 span row=2 gray 0..12 A building it __@tie3 cannot use yet__
- @run span row=1 green 0..12 __@run2 Interest__ on that money
- @tie 0 January 1 ;; Work starts
- @tie 12 December 31 ;; Ready to use
--- @av
# Only the __@ti2* avoidable interest__ goes in
buckets h=230
- @a1 ![bean-warehouse] There only because // the company is __@a1b building__
  - @a2 __@a2+0.3* Into the warehouse__
- @o1 ![beans] There __@o1b anyway__
  - @o2 __@o2+0.3 An expense__
--- @which
# Which assets __@ti3 can take interest__?
buckets h=230
- @w1 ![ship] These can
  - @w1 Built for __@w1b* its own use__
  - @w2 One big project, // __@w2b* to sell or lease__
- @w3 ![machine-row] These cannot
  - @w3 Made __@w3b=yellow* over and over__
  - @w4 __@w4b=yellow* Already in use__
```

Kodiak Partners sells coffee beans, and [k] it's building [ti1] its own warehouse. [k1] The work takes all of [k1b] Year 1, [k2] and it pays the builders [k2b] $600,000. [k3] Its interest for the year, on everything that it owes, is [k3b] $105,000. [k4] So how much of that belongs to [k4b] the warehouse? [tie] The cost of an asset is everything it takes to get it ready. And [ti4] while the work goes on, [tie2] Kodiak's money is tied up in a building that [tie3] it can't use yet. [run] But [run2] the interest on that money keeps running. So it's one more cost of getting the warehouse ready. [av] But only [ti2] the avoidable interest goes in. [a1] That's the interest that Kodiak wouldn't have if it weren't [a1b] building. [a2] It goes into the warehouse. [o1] The rest would be there [o1b] anyway, [o2] so it's an expense. [which] So which assets [ti3] can take interest? [w1] One that a company builds [w1b] for its own use, [w2] or one big project [w2b] to sell or lease, like a ship. [w3] But not goods that it makes [w3b] over and over, in large quantities. [w4] And not an asset that's [w4b] already in use.

## Step 1: average the spending (average)

```screen
strip 1
# Each payment counts for __@ti1 the months it was out__
timeline 0..12 pad=70
- @j1 span row=3 gray 0..12 $200,000 for __@j1b 12 months__
- @j2 span row=2 gray 6..12 $300,000 for __@j2b 6 months__
- @j3 span row=1 gray 9..12 $100,000, __@j3b 3 months__
- @j1 0 January 1
- @j2 6 July 1
- @j3 9 October 1
- @j1 12 December 31
--- @tab
strip done 1 @tt $375,000
# The longer it was out, __@ti2 the more it counts__
table Paid on | Amount | Months out | Counts for
- @t1 January 1 | $200,000 | 12/12 | __@t1b $200,000__
- @t2 July 1 | 300,000 | 6/12 | __@t2b 150,000__
- @t3 October 1 | 100,000 | 3/12 | __@t3b 25,000__
- @tt (total) Total | $600,000 | | ((@tt2 $375,000))
--- @stairs
# On average, __@ti3 $375,000__ was tied up
chart h=400 x=0..12 y=0..600:200 $ xt="0 January 1, 6 July 1, 9 October 1, 12 December 31"
- @stairs line dark 0,200 6,200 6,500 9,500 9,600 12,600 at=6.7,90 to=5.3 ;; Spent so far, in thousands
- @avg hline green 375 at=0.35,455 ;; The average for the year: $375
- @lo! ring 2.6,200 w=200 h=60
- @hi! ring 7.5,500 w=200 h=60
--- @name
# A long name for __@ti4 a simple average__
[left 38]
image calendar 1:1 w=480
[right]
big @name Weighted-average // accumulated expenditures
list plain
- @name2 __@name2+0.4* The $375,000__
- @full Not __@full2=yellow the full $600,000__: most of it // was __@full3 paid later__ in the year
```

Step one. Kodiak didn't pay the $600,000 all at once, so each payment counts only for [ti1] the months it was out: from the day Kodiak paid it to the end of the year. [j1] It paid $200,000 on January 1, and that was out for [j1b] all 12 months. [j2] It paid $300,000 on July 1, which was out for [j2b] six. [j3] And it paid $100,000 on October 1, which was out for [j3b] three. [tab] Now put [ti2] the months to work. [t1] The first payment [t1b] counts in full. [t2] The second was out for half of the year, so it counts for half, [t2b] $150,000. [t3] And the last counts for a quarter, [t3b] $25,000. [tt] Together, that's [tt2] $375,000. [stairs] Here's the same thing as a picture. The line is everything that Kodiak had spent so far, and it goes up like stairs. [avg] [ti3] $375,000 is the average height of those stairs. [lo] Until July, Kodiak had spent less than that, [hi] and after July, it had spent more. [name] The exam has a long name for [ti4] this average: weighted-average accumulated expenditures. [name2] It just means how much was tied up, on average. [full] If you use [full2] the full $600,000, you charge interest on money that Kodiak [full3] hadn't spent yet.

## Step 2: apply the rates (rates)

```screen
strip 2
# The construction loan __@ti1 goes first__
stack max=375 The $375,000 that was tied up
- @loan green 250 __@loan2* $250,000__ ;; A loan at 10%, just for the warehouse
- @rest gray 125 __@rest2 $125,000__ ;; The rest
eq @l1 $250,000 × 10% | @l1+0.8 = __@l2 $25,000__
--- @other
# The rest could have paid down __@ti4 other debt__
cards h=220
- @n1 ![loan] A $600,000 note ;; __@n1b At 6%__
- @n2 ![bank] $400,000 of bonds ;; __@n2b At 11%__
text @q So what rate goes on the $125,000: __@q2=yellow* 6%, 11%, or something else__?
--- @debts
# The rate on the rest is __@ti2 an average, too__
table Other debt | Amount | Rate | Interest
- @d1 The note | $600,000 | 6% | __@d1b $36,000__
- @d2 The bonds | 400,000 | 11% | __@d2b 44,000__
- @d3 (total) Total | $1,000,000 | ((@d3r 8%)) | $80,000
text @simple Not __@simple2=yellow 8.5%__: the two debts are not the same size
--- @both
strip done 2 @tot $35,000
# Two parts, __@ti3 two rates__
bridge h=380 $
- @p1 (start) $250,000 // at 10% | ((@p1b=black 25))
- @p2 $125,000 // at 8% | ((@p2b=black +10))
- @tot (total) Avoidable // interest | ((@tot2 35))
small @p1 In thousands of dollars
--- @bad
# Three __@ti5=yellow common mistakes__
table What goes wrong | The result
- @m1 The full __@m1b=yellow $600,000__, not the average | @m1c ((@m1c+0.2=black $53,000))
- @m2 10% on __@m2b=yellow all $375,000__ | @m2c ((@m2c+0.2=black $37,500))
- @m3 8.5%, __@m3b=yellow the simple average__ | @m3c ((@m3c+0.2=black $35,625))
```

Step two. What did that money cost? [loan] Kodiak took a loan of [loan2] $250,000 at 10%, just to build this warehouse, and that [ti1] goes first. [l1] $250,000, times 10%, is [l2] $25,000. [rest] But that leaves [rest2] $125,000. [other] Kodiak could have used that money to pay down [ti4] its other debt. [n1] It has a $600,000 note [n1b] at 6%, [n2] and $400,000 of bonds [n2b] at 11%. [q] So what rate goes on the $125,000? [q2] Six, 11, or something else? [debts] Use [ti2] the average on all of that debt. [d1] The note costs [d1b] $36,000 a year, [d2] and the bonds cost [d2b] $44,000. [d3] That's $80,000 on a million dollars, or [d3r] 8%. [simple] The simple average of 6 and 11 is [simple2] 8.5, and that's wrong. The note is bigger, so its rate counts more. [both] Now put [ti3] the two rates together. [p1] The loan gives us [p1b] $25,000. [p2] And $125,000 at 8% is [p2b] $10,000. [tot] So Kodiak's avoidable interest is [tot2] $35,000. [bad] Three mistakes are [ti5] common here. [m1] One is to use the full [m1b] $600,000 and not the average. That gives you [m1c] $53,000. [m2] Another is to put the loan's 10% on [m2b] all $375,000, [m2c] and that's $37,500. [m3] The third is to use [m3b] the simple average rate, 8.5%, [m3c] for $35,625.

## Step 3: check the cap (cap)

```screen
strip 3
strip done 3 @under Under $105,000
# Never more than __@ti1 the interest it really had__
stack @act max=105 Kodiak Partners' interest for Year 1: __@act2 $105,000__
- @under green 35 __@under2* $35,000__ ;; Into the warehouse
- @left gray 70 __@left2 $70,000__ ;; Interest expense
eq @sum $25,000 on the loan + $80,000 on the rest | @sum+1 = $105,000
--- @e0
strip off
# One year of interest, __@ti2 in two places__
journal December 31, Year 1
- @e1 Dr __@e1+0.4* Building under construction__ | 35,000
- @e2 Dr __@e2+0.4 Interest expense__ | 70,000
- @e3 Cr __@e3+0.4 Interest payable__ | 105,000
--- @big
# When does the cap __@ti3 change the answer__?
columns h=310 max=140 $
- (legend) gray Avoidable interest
- (legend) green Actual interest
- @c1 Kodiak Partners | ((@c1a 35)) | 105
- @c2 If it spent much more | ((@c2a=black 120)) | @c2b ((@c2c 105))
text @low Capitalize __@low2* the lower one__
small @big In thousands of dollars
```

Step three is a check. A company can't capitalize more than [ti1] the interest it really had. [act] Kodiak's was [act2] $105,000. [sum] That's $25,000 on the construction loan, and $80,000 on the rest. [under] Our [under2] $35,000 is less, so all of it goes into the warehouse. [left] The other [left2] $70,000 is an expense. [e0] So the interest goes [ti2] in two places. [e1] Debit building under construction for the part that belongs to the warehouse. [e2] Debit interest expense for the rest. [e3] And credit interest payable for all of it. [big] When does the cap [ti3] change the answer? When a company spends much more than it owes. [c1] Kodiak's avoidable interest was [c1a] $35,000, far below the cap. [c2] But say that it spent a lot more, and steps one and two gave you [c2a] $120,000. [c2b] Its actual interest is still [c2c] $105,000, so that's all it can capitalize. [low] Compare the two, and take [low2] the lower one.

## Where it lands, now and later (lands)

```screen
# It paid $600,000 for __@ti1 a $635,000 warehouse__
[left 38]
image ready-empty 1:1 w=500
[right]
stack max=635 On the balance sheet: __@bsx $635,000__
- @s1 gray 600 __@s1b $600,000__ ;; Paid to the builders
- @s2 green 35 __@s2b* $35,000__ ;; Interest
--- @err
# If it all goes to expense, __@ti2=yellow two numbers are wrong__
statement Kodiak Partners ;; Year 1 | Capitalized | All expensed
- @i1 __@i1+0.4 Interest expense__ | ((@v1 $70,000)) | ((@v2=black $105,000))
- @i2 __@i2+0.4 Warehouse__ | ((@v3 $635,000)) | ((@v4=black $600,000))
text @wr Income and assets would both be __@wr2=yellow $35,000 too low__
--- @yr
# The interest __@ti3 comes back__ as depreciation
[left 40]
image ready-empty 1:1 w=480
[right]
big @yr Say it lasts __@yr2 25 years__
list plain
- @y1 $35,000 ÷ 25 = __@y1b* $1,400 a year__
- @y2 Year 1 income: __@y2b higher__
- @y3 The next 25 years: __@y3b a little lower__
text @y4 The interest is not gone. It __@y4b* moved__.
```

Now look at the statements. [s1] Kodiak paid the builders [s1b] $600,000, [s2] and it adds [s2b] $35,000 of interest. So the balance sheet has [ti1] a warehouse that cost [bsx] $635,000. [err] What if Kodiak forgot, and called all of the interest an expense? Then [ti2] two numbers would be wrong. [i1] Interest expense should be [v1] $70,000, and it would say [v2] $105,000. [i2] The warehouse should be [v3] $635,000, and it would say [v4] $600,000. [wr] So income and assets would both be [wr2] $35,000 too low. [yr] But the interest [ti3] comes back. Say that the warehouse lasts [yr2] 25 years, and it's worth nothing at the end. [y1] Then the interest adds [y1b] $1,400 to depreciation, every year. [y2] So Year 1 income is [y2b] higher, [y3] and each of the next 25 years is [y3b] a little lower. [y4] The interest isn't gone. It just [y4b] moved.

## When the work takes a second year (second)

```screen
# What if the work runs __@s0 into Year 2__?
[left 38]
image builder 1:1 w=460
[right]
stack max=635 Year 2 starts with __@s4* $635,000__
- @s2 gray 600 __@s2b $600,000__ ;; Paid in Year 1
- @s3 green 35 __@s3b $35,000__ ;; Year 1's interest
text @s5 It is all there __@s5b from the first day__
--- @yt
# Year 2's average __@yt0 starts high__
table Year 2 | Amount | Months out | Counts for
- @u1 January 1 | $635,000 | 12/12 | __@u1b $635,000__
- @u2 July 1 | 200,000 | 6/12 | __@u2b 100,000__
- @u3 (total) Total | $835,000 | | ((@u3b $735,000))
text @u4 Last year's interest __@u4b* now costs interest, too__
```

What if the work isn't done in Year 1, and runs [s0] into Year 2? Then Year 2 doesn't start from zero. [s2] The [s2b] $600,000 is still tied up in the building. [s3] And the [s3b] $35,000 of interest is part of its cost now, so it's tied up, too. So Year 2 starts with [s4] $635,000, [s5] and all of it is there [s5b] from the first day. [yt] That means its average [yt0] starts high. [u1] The $635,000 is out for 12 months, so it [u1b] counts in full. [u2] Say that Kodiak pays another $200,000 on July 1. That's out for half of the year, so it counts for [u2b] $100,000. [u3] The average for Year 2 is [u3b] $735,000. Then apply the rates and check the cap, as before. [u4] So last year's interest [u4b] now costs interest, too.

## When it starts and stops (period)

```screen
# It starts when __@ti1 all three are true__
cards h=230
- @g1 ![cash] __@g1b* Money is spent__ ;; On the asset
- @g2 ![builder] __@g2b* Work is under way__ ;; To get it ready
- @g3 ![loan] __@g3b* Interest is adding up__ ;; On what the company owes
--- @fin
# It stops when the asset is __@ti2 ready to use__
timeline 0..12 pad=30
- @fin 0 January 1 ;; Work starts
- @ready 10 __@ready2* October 31__ ;; Ready to use
- @move 11 ^ December 1 ;; Moves in
- @cs span green 0..10 Into the warehouse
- @ex span gray 10..12 Expense
text @which Which date counts? __@which2* The day it is ready__, even if nobody is using it
--- @brk
# These breaks __@ti3 do not stop the clock__
cards h=240
- @b1 ![strike] __@b1b* A two-week strike__ ;; It is short
- @b2 ![engineer] __@b2b* A city inspector__ ;; It comes from outside
- @b3 ![wet-concrete] __@b3b* Concrete that dries__ ;; It is part of the job
--- @boyd
# The company's own halt __@own=yellow stops the clock__
[left 38]
image stopped-tower 1:1 w=500
[right]
big @cas Boyd Gaming runs casinos
list plain
- @aug In __@aug2 August 2008__, it suspended // the work on a resort in Las Vegas
text @q Its policy: "capitalization of interest // __@q2=line will cease until such activities are resumed__"
small Boyd Gaming's Forms 10-K for 2008 and 2010
--- @fall
# Then its capitalized interest __@ti5 fell to nothing__
columns h=400 max=44 $
- @fall 2007 | ((@f7b=black 18))
- @f8 2008 | ((@f8b=black 38))
- @f9 2009 | ((@f9b 0.4))
- @f10 2010 | ((@f10b* 0))
small @fall In millions, rounded. By 2009, most of its building had stopped. Forms 10-K for 2008 and 2010
```

The dates matter, too. The clock starts when [ti1] three things are all true. [g1] The company [g1b] has spent money, [g2] the work [g2b] is under way, [g3] and interest [g3b] is adding up. [fin] It stops when the asset is [ti2] ready to use. Say that Kodiak's warehouse was finished early. [ready] It was ready on [ready2] October 31, [move] and Kodiak moved in on December 1. [which] Which date counts? [which2] The day it's ready. [cs] The interest up to October 31 goes into the warehouse, [ex] and after that it's an expense, even though the building is empty. [brk] What about a break in the work? Some breaks [ti3] don't stop the clock. [b1] [b1b] A two-week strike doesn't, because it's short. [b2] Waiting for [b2b] a city inspector doesn't, because that comes from outside. [b3] And concrete that [b3b] has to dry doesn't, because that's part of the job. [boyd] But if [own] the company itself puts nearly all of the work on hold, the clock stops until the work starts again. Look at Boyd Gaming, [cas] which runs casinos. [aug] In [aug2] August 2008, it suspended the work on a resort in Las Vegas. [q] Its policy says that in that case, capitalization of interest [q2] "will cease until such activities are resumed." [fall] In 2007, it capitalized about [f7b] $18 million of interest, [f8] and in 2008, about [f8b] $38 million. [f9] In 2009, when most of its building had stopped, that was [f9b] less than half a million. [f10] And [f10b] in 2010, it was [ti5] nothing.

## Interest earned, and land (traps)

```screen
# Interest it __@ti1=yellow earns__ does not come off
[left 38]
image piggybank 1:1 w=460
[right]
list plain
- It borrowed __@bor $250,000__, // and needed __@nee $200,000__
- @bal So __@bal+0.3 $50,000__ waits in the bank
table Interest | Amount | Goes to
- @t4 __@t1 Avoidable__ | ((@t4b $35,000)) | The warehouse
- @t2 __@t2b Earned__ | __@t2c $1,000__ | @t3 __@t3b* Investment income__
--- @land
# Interest on land __@ti2 goes into the building__
buckets h=230
- @u1 ![excavator] The company is // __@u1b getting the land ready__
  - @u2 __@u2b The interest goes in__
  - @u3 To __@u3b* the building's cost__
- @u4 ![empty-lot] The company is // __@u4b=yellow just holding the land__
  - @u5 __@u5+0.3 An expense__
```

Two more facts catch people. The first is about the loan. Kodiak borrowed [bor] $250,000 on January 1, but it needed only [nee] $200,000 that day. [bal] So it put the rest in the bank until July, [t2] and [t2b] earned [t2c] $1,000. Should you take that off [t1] the avoidable interest? No. [ti1] Under U.S. GAAP, what it earns is generally [t3] [t3b] investment income, [t4] and Kodiak still capitalizes [t4b] $35,000. [land] The second is land. [u1] While a company is [u1b] getting land ready for a building, what it paid for the land counts as spending, [u2] and the interest on it [u2b] goes in. [u3] But it [ti2] goes into the cost of [u3b] the building, not the land. So it gets depreciated. [u4] If the company is [u4b] just holding the land, [u5] the interest is an expense.

## The whole thing on one screen (recap)

```screen
# From the spending to __@ti1 the interest that goes in__
recap
- @r1 :calendar-days: Average the spending | @r1b By __@z1* the months it was out__
- @r2 :hammer: The construction loan | @r2b __@z2* Its rate goes first__
- @r3 :scale: The rest | @r3b __@z3* The average rate__ on the other debt
- @r4 :shield-check: The cap | @r4b No more than __@z4* the actual interest__
- @r5 :clock: The clock | @r5b Stops when the asset __@z5* is ready__
- @r6 :piggy-bank: Interest earned | @r6b __@z6* Investment income__
```

Here it is on one screen, from the spending to [ti1] the interest that goes in. [r1] Average the spending, [r1b] with each payment counted for [z1] the months it was out. [r2] The construction loan comes first, [r2b] [z2] at its own rate. [r3] The rest gets [r3b] [z3] the average rate on the other debt. [r4] Check the cap, [r4b] which is [z4] the actual interest. [r5] The clock stops [r5b] when the asset [z5] is ready, or when the company itself stops the work. [r6] And interest that the company earns is [r6b] [z6] investment income.

## Where to go next (outro)

[links] Every step here asks the same thing: how much of this interest is there only because the company is building? [next] In the next video, the asset is in use, so its cost starts to turn into expense. There's more than one way to do that, and we'll put them side by side.
