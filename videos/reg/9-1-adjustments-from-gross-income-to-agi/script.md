---
number: 9.1
title: Adjustments: from // gross income to AGI
subtitle: What comes off first, even without itemizing
bear: graduate
voice: Rob
spoken: shine
links: Adjustments and Deductions: the chapter, practice questions, and a simulation
---

## The deductions that come first (hook)

```screen
# An __@ti1* adjustment__ comes off your income first
[left 40]
image tax-return 1:1 w=480
[right]
table |
- @g Gross income |
- @it Less: __@it2 adjustments__ | No need to itemize
- (total) @agi __@agi2* Adjusted gross income__ (AGI) |
--- @fig
# Who takes them? __@ti2 About 35.8 million__ returns
columns h=330 bare lines=2
- @c1 green __@c1b Half of their // self-employment tax__ // 21.9 million | 21.9
- @c2 gray __@c2b Student // loan interest__ // 6.8 million | 6.8
- @c3 gray __@c3b Classroom // supplies__ // 3.8 million | 3.8
- @c4 gray Alimony, // from old decrees // __@c4b=yellow 279,000__ | 0.28
small IRS, Publication 4801, tax year 2023, estimates. One return can have several.
```

An [ti1] adjustment is a deduction that comes off your income first. [g] You start with gross income, [it] take off [it2] the adjustments, [agi] and what's left is your [agi2] adjusted gross income, or AGI. You get them even if you never itemize. [fig] For 2023, [ti2] about 35.8 million tax returns claimed at least one. [c1] The most common was [c1b] half of the self-employment tax. [c2] Then came [c2b] interest on student loans, [c3] and [c3b] what teachers spend on their classrooms. [c4] But alimony is nearly gone, at about [c4b] 279,000, and we'll see why. [title] In this video, we'll see why [line] coming off first matters. Then we'll follow a teacher through [school] her classroom and her loans, [alimony] her alimony, [odd] and a penalty from her bank. We'll add [self] people who work for themselves, [total] find where her income ends up, [below] and look at four new deductions that seem like adjustments, but aren't.

## Above the line (line)

```screen
# The way down __@ti1 a tax return__
table | Who gets it?
- @g Gross income |
- @adj Less: adjustments | __@adj2 Anybody who qualifies__
- (total) @agi __@agi2* AGI, the line__ |
- @ded Less: standard, or itemized | __@ded2 The larger one__
- (total) @tx Taxable income |
--- @bth
# So you do __@ti2 not have to choose__
cards h=250 join=+
- @b1 ![checklist] __@b1b* All of the adjustments__
- @b2 ![shield] __@b2b* The whole // standard deduction__
--- @why
# A lower AGI __@ti3 moves later limits__
table | AGI of __@a100 $100,000__ | AGI of __@a80 $80,000__
- @fl Medical costs count // __@flb above 7.5% of AGI__ | $7,500 | ((@fl2 $6,000))
- @ce Cash gifts count // __@ceb up to 60% of AGI__ | $60,000 | ((@ce2 $48,000))
--- @is
# Is a lower AGI __@ti4 good news?__
buckets h=210
- @lo ![medicine] A floor
  - @lo Medical costs count above it
  - @lo2 Lower __@lo3* helps you__
- @lc ![donation] A ceiling
  - @lc Cash gifts count up to it
  - @lc2 Lower __@lc3=yellow* can hurt__
```

Here's the way down [ti1] a tax return. [g] It starts with gross income. [adj] The adjustments come off for [adj2] anybody who qualifies. People say that they're above the line, [agi] and the line is [agi2] AGI. [ded] Below it, you take the standard deduction, or your itemized deductions, [ded2] whichever is larger, [tx] and what's left is taxable income. [bth] So you [ti2] don't have to choose. [b1] Somebody can take [b1b] all of them, [b2] and still take [b2b] the whole standard deduction. [why] There's a second reason to care about AGI. Some [ti3] later limits are a percentage of it. Say that adjustments take somebody from [a100] $100,000 [a80] to $80,000. [fl] Medical costs only count [flb] above 7.5% of AGI, and that drops [fl2] to $6,000. [ce] Cash gifts to charity only count [ceb] up to 60%, and that drops, too, [ce2] to $48,000. [is] So is a lower AGI [ti4] good news? Usually. [lo] The medical limit is a floor. When it's lower, [lo2] more of the cost counts, and that [lo3] helps you. [lc] But the one for gifts is a ceiling. [lc2] If you give a lot, a lower one [lc3] can hurt.

## Gwen's classroom and her loans (school)

```screen
# What did __@ti1 Gwen__ pay in 2026?
[left 40]
image teacher 1:1 w=500 | @fa Gwen
[right]
table From her own pocket |
- @s1 Supplies for her class | ((@s1b $500))
- @s2 Interest on student loans | ((@s2b $2,900))
text @s3 She __@s3b will not itemize__
--- @cap
# Supplies __@ti2 stop at a cap__
[left 40]
image class-supplies 1:1 w=460
[right]
stack @a0 max=500 She paid $500
- @a1 green 350 __@a1b $350__ ;; An adjustment
- @a2 gray 150 __@a2b $150__ ;; Only if __@a2c she itemizes__
list plain
- @a3 The cap is __@a3b* for each teacher__
--- @lcap
# So does __@ti5 her loan interest__
[left 40]
image university 1:1 w=460
[right]
stack @b0 max=2900 She paid $2,900
- @b1 green 2500 __@b1b $2,500__ ;; An adjustment
- @b2 (hatch) 400 __@b2b=yellow $400__ ;; Lost
list plain
- @b3 At higher incomes, // the deduction __@x3b* phases out__
--- @who
# For supplies, __@ti3 who is asking?__
buckets h=210
- @w1 ![class-supplies] An adjustment
  - @w1 K-12 __@wa teachers__, __@wb counselors__, // __@wc principals__, and __@we aides__
  - @w1c With __@w1d* 900 hours__ in the year
- @w2 ![coach] Only if they itemize
  - @w2 A coach __@w2b=yellow* who does not teach__
small @w3 From 2026, a newer law adds teachers of younger children.
--- @loan
# Who cannot deduct __@ti4 loan interest__?
buckets h=210
- @x1 ![couple] Married
  - @x1 They __@x1b=yellow* file separately__
- @x2 ![graduate] In somebody's family
  - @x2 They __@x2b=yellow* are claimed // as a dependent__
```

[fa] Gwen teaches science to 12-year-olds. So what did [ti1] she pay for in 2026? [s1] She spent [s1b] $500 of her own money on supplies for her class. [s2] And she paid [s2b] $2,900 of interest on her student loans. [s3] She [s3b] won't itemize this year. [cap] The supplies [ti2] stop at a cap. [a0] For 2026, [a1] it's [a1b] $350. [a2] The other [a2b] $150 is an itemized deduction, starting in 2026. That only helps [a2c] somebody who itemizes, and Gwen won't. [a3] The cap is [a3b] for each teacher, so a married couple who both teach can each take it. [lcap] [b0] There's a cap for [ti5] her loan interest, too. [b1] Nobody can deduct more than [b1b] $2,500 a year. [b2] The last [b2b] $400 is just lost. [b3] And at higher incomes, the whole deduction [x3b] phases out. A question will say where that starts, and Gwen is below it. [who] The exam likes to change [ti3] who's asking. [w1] For supplies, it can be [wa] a teacher, [wb] a counselor, [wc] a principal, [we] or an aide, from kindergarten through high school. But they need [w1c] at least [w1d] 900 hours in the school year. [w2] A coach [w2b] who doesn't teach can only itemize. [w3] And a newer law adds people who teach younger children. [loan] For [ti4] the loan interest, two people can't take it at all. [x1] One is married, and [x1b] files separately. [x2] The other [x2b] is claimed as somebody's dependent.

## The date on the decree (alimony)

```screen
# Is __@ti1 Gwen's check__ deductible?
[left 40]
image gwen-check 1:1 w=500 | @fy Gwen
[right]
big @am __@am2 $900__ a month
list plain
- @ex To her ex-husband
- @de Under a __@de2 divorce decree__ from 2016
--- @date
# For alimony, __@ti2* look at the date__
timeline 0..12 pad=90
- @old 2.6 ^ w=330 __@gd Gwen's decree__ ;; 2016
- @jan 6 w=330 January 1, 2019
- @old span green 0..6 The old rule
- @new span gray 6..12 The new rule
table The decree | Who pays it | Who gets it
- @old Before 2019 | __@old1 Deducts it__ | __@old2 Is taxed on it__
- @new 2019 or later | __@new1=yellow* No deduction__ | __@new2=yellow* No income__
--- @tst
# It also has to __@ti3 work like alimony__
cards h=190
- @t1 ![check] __@t1b* Cash,__ // or a check
- @t4 ![form] Not called // __@t4b* anything else__
- @t2 ![house] __@t2b* Separate__ // homes
- @t3 ![hourglass] Ends if the // receiver __@t3b* dies__
text @md Changed later? The old rule stays, __@md2* unless the change says so__
--- @trap
# The words __@ti4=yellow child support__ may not be there
[left 48]
doc Divorce decree ;; 2016
- @c1 Gwen pays, each month | $900
- (hl@c2b) @c2 Once their child is 18 | $600
[right]
stack @c3 max=900 $900 a month
- @c4 gray 300 __@c4b=yellow* $300__ ;; Child support
- @c5 green 600 __@c5b $600__ ;; Alimony
eq @c6 $600 × 12 | = ((@c7 $7,200))
```

[fy] Gwen also writes a check every month. [am] It's [am2] $900, [ex] to her ex-husband, [de] under [de2] a divorce decree from 2016. Can she deduct [ti1] that? [date] For alimony, [ti2] look at the date. [old] If the decree is from before 2019, the person who pays [old1] deducts it, and the person who gets it is [old2] taxed on it. [jan] For one signed [new] in 2019 or later, neither one happens. There's [new1] no deduction, and [new2] no income. That's why alimony is nearly gone from tax returns. But [gd] Gwen's decree is from 2016, so she can deduct it. [tst] The payments have to [ti3] work like alimony, too. [t1] They're in [t1b] cash, or by check. [t4] The decree doesn't [t4b] call them something else. [t2] The two people live in [t2b] separate homes. [t3] And the payments end if the one who gets them [t3b] dies. [md] What if they change an old decree later? The old rule stays, [md2] unless the change says that the new one applies. [trap] Now here's the trap. Gwen's decree never says [ti4] child support. [c1] It says $900 a month, [c2] and then [c2b] $600 once their child turns 18. [c3] So why does $300 stop? Because of the child. [c4] That makes it [c4b] child support from the first day, and nobody ever deducts child support. [c5] Only [c5b] $600 is alimony. [c6] For twelve months, that's [c7] $7,200.

## A penalty, a move, and a trip (odd)

```screen
# One is in, and __@ti1=yellow two are mostly out__
cards h=220
- @p1 ![bank] __@p1b* A penalty__ ;; Taking savings out early
- @p2 ![moving] __@p2b* A move__ ;; For a new job
- @p3 ![plane] __@p3b* A work trip__ ;; That nobody paid back
--- @cd
# Her bank kept __@ti2 $137__ of her interest
[left 40]
image safe 1:1 w=460
[right]
table A certificate of deposit (CD) |
- @d1 Interest she reports | __@d1b* All $1,000__
- @d2 An adjustment | ((@d2b $137))
text @d3 There is __@d3b no cap__
--- @out
# These two __@ti3 used to help__ more people
buckets h=200
- @m1 ![uniform] A move
  - @m1 Only __@m1b* the Armed Forces__, // under orders
  - @m2 And __@m2b some intelligence jobs__
- @m3 ![plane] A work trip
  - @m3 __@m3b=yellow* Not an adjustment__
  - @m4 __@m4b=yellow* Not itemized, either__
```

Three more costs often come up together. [p1] There's [p1b] a penalty for taking savings out early, [p2] there's [p2b] a move for a new job, [p3] and [p3b] a work trip that nobody paid back. The first one is an adjustment for anybody. But the other [ti1] two mostly aren't. [cd] In March, Gwen needed cash. So she closed a certificate of deposit early, and the bank kept [ti2] $137 of her interest. [d1] She still reports [d1b] all $1,000 of the interest as income. [d2] Then the [d2b] $137 comes off as an adjustment, [d3] and there's [d3b] no cap on it. [out] The other two [ti3] used to help more people. [m1] A move is only for [m1b] the Armed Forces now, when they move under orders, [m2] and for [m2b] some jobs in intelligence. [m3] And if you work for somebody, and you pay for a work trip yourself, that's [m3b] not an adjustment, [m4] and it's [m4b] not an itemized deduction, either. That one is gone for good.

## People who work for themselves (self)

```screen
# On weekends, Gwen works __@ti1 for herself__
[left 40]
image gwen-camera 1:1 w=500
[right]
table Wedding photos |
- @n1 Her profit | $20,000
- @n2 Self-employment tax | __@n2b=black $2,826__
- (total) @n3 Half of the tax | ((@n3b $1,413))
--- @n4
# Why is it only __@ti5 half__?
stack max=2826 Gwen pays all of it: $2,826
- @n5 gray 1413 __@n5b=black $1,413__ ;; What an employee pays
- @n6 green 1413 __@n6b $1,413__ ;; What __@n6c* an employer__ would pay
--- @hk
# Hank gets __@ti2 two more adjustments__
[left 40]
image hank 1:1 w=500 | @hk+0.4 Hank
[right]
big @h1 A profit of __@h1b $70,000__
list plain
- @h2 His __@h2b* health insurance__
- @h3 His own __@h3b* retirement plan__
--- @ins
# The insurance goes __@ti3 month by month__
blocks 12 ;; January | December
- @ok green 6
- @no gray 6
table Hank pays __@pm $500 a month__ | Months | He deducts
- @ok Before his wife's __@job new job__ | 6 | ((@ok1 $3,000))
- @no Once he __@no2=yellow* could join__ her plan | 6 | ((@no1=black $0))
small @lim Never more than what his business earns
--- @sep
# For his own SEP, 25% __@ti4 turns into 20%__
[left 34]
image hank 1:1 w=400
[right]
table Simplified employee // pension (SEP) | 2026
- @e1 Hank's profit | $70,000
- @e2 Half of the tax | (4,945)
- @e3 What is left | $65,055
- (total) @e4 The most he can put in: __@e4b* 20%__ | ((@e5 $13,011))
```

On weekends, Gwen takes photos at weddings, so she also works [ti1] for herself. [n1] In 2026, her profit is $20,000. [n2] She pays [n2b] $2,826 of self-employment tax on it, [n3] and half of that, [n3b] $1,413, is an adjustment. [n4] Why only [ti5] half? At a regular job, [n5] the employee pays [n5b] one half, [n6] and the employer pays [n6b] the other. Gwen pays both, so she gets a deduction for the half that [n6c] an employer would pay. [hk] Her friend Hank takes care of gardens. He works for himself all year, [h1] and his profit is [h1b] $70,000. He takes half of his tax off, too, and he gets [ti2] two more. [h2] One is his [h2b] health insurance, for himself and his family. [h3] The other is his own [h3b] retirement plan. [ins] The insurance goes [ti3] month by month. Hank pays [pm] $500 a month. On July 1, his wife starts [job] a new job, and her employer helps to pay for a health plan. [ok] For the first six months, he deducts [ok1] $3,000. [no] From July on, he gets [no1] nothing, because he [no2] could join her plan. It doesn't matter whether he does. [lim] And the deduction can't be more than his business earns. [sep] His retirement plan is a {SEP|sep}. For an employee, the limit is 25% of pay. For an owner, it [ti4] turns into 20%. [e1] Start with his profit, [e2] take off half of his self-employment tax, [e3] and that leaves $65,055. [e4] Then take [e4b] 20%, and he can put in up to [e5] $13,011.

## Gwen's AGI, from top to bottom (total)

```screen
# Five adjustments take off __@ti1 $11,600__
bridge h=440 min=60000 max=82000 $
- @b0 (start) Gross income | ((@b0b=black 81000))
- @b1 Alimony | -7200
- @b2 Loan interest | -2500
- @b3 Half of the tax | -1413
- @b4 Supplies | -350
- @b5 Penalty | -137
- @b6 (total) AGI | ((@b6b 69400))
small @b0 Salary $60,000, photos $20,000, and interest $1,000. The bars start at $60,000.
--- @nxt
# She gave up __@ti2 nothing__ to get them
[left 40]
image gwen-check 1:1 w=460
[right]
table Gwen, 2026 |
- @y1 Gross income | $81,000
- @y2 Her adjustments | (11,600)
- (total) @y3 AGI | ((@y3b $69,400))
- @y4 The standard deduction | (__@y4b* 16,100__)
```

Now let's take Gwen [b0] from top to bottom. With her salary, her photos, and her interest, gross income is [b0b] $81,000. [b1] Alimony takes off $7,200, without the child support. [b2] The loan interest stops at $2,500. [b3] Half of the self-employment tax is $1,413. [b4] The supplies stop at $350, [b5] and the bank's penalty is $137. [ti1] Altogether, that's $11,600, [b6] so her AGI is [b6b] $69,400. [nxt] And she gave up [ti2] nothing to get them. [y1] From $81,000, [y2] her adjustments took her [y3] to [y3b] $69,400. [y4] And she still takes her whole standard deduction, [y4b] $16,100, below the line.

## Four deductions that come later (below)

```screen
# Four new ones, from __@ti1 2025 through 2028__
cards h=200
- @d1 ![tip-tray] __@d1b Tips__
- @d2 ![overtime] __@d2b Overtime__
- @d3 ![retired] __@d3b 65 or older__
- @d4 ![new-suv] __@d4b Car loan // interest__
--- @s1a
# They go on __@ti6 Schedule 1-A__, after AGI
[left 48]
image schedule-1a-deductions 3:2 w=600
[right]
list plain
- @d5 __@d5b No need to itemize__, so they sound like adjustments
- @d6 They come off __@d6b=yellow* after AGI__, on Schedule 1-A
- @d7 Lower taxable income; __@d7b AGI stays the same__
--- @lim
# Each one has __@ti2 its own limit__
table Single / joint | Max | Shrinks above | Phase-out
- @l1 Tips | $25k / $25k | __@l1b $150k / $300k__ | $100 per $1k
- @l2 Overtime | $12.5k / $25k | __@l2b $150k / $300k__ | $100 per $1k
- @l3 65 or older | $6,000 each | __@l3b $75k / $150k__ | 6% of excess
- @l4 Car loan interest | $10k / $10k | __@l4b $100k / $200k__ | $200 per $1k
text @l5 Married? First three require __@l5b* a joint return__; car loan interest allows filing separately
--- @ot
# Only __@ti3 the "half" in time and a half__ counts
stack @o1 max=6000 100 hours of overtime, at $60 an hour: __@o1b $6,000__
- @o2 gray 4000 __@o2b=black $4,000__ ;; The regular rate, $40
- @o3 green 2000 __@o3b* $2,000__ ;; The extra $20: this is deducted
text @o4 All $6,000 is __@o4b* still in gross income__
--- @hi
# With income of $160,000, it __@ti4 shrinks__
[left 40]
image overtime 1:1 w=460
[right]
eq $160,000 - $150,000 | @i1 = __@i1b $10,000 over__
eq @i2 10 × $100 | @i2b = ((@i2c=black $1,000)) less
eq @i3 $2,000 - $1,000 | @i3b = ((@i3c $1,000)) deducted
--- @vw
# For a car loan, __@ti5* final assembly__ is in the U.S.
logo volkswagen
buckets h=200
- @v1 ![new-suv] The Atlas
  - @v1 Chattanooga, __@v1b Tennessee__
  - @v3 The interest __@v3b* can count__
- @v2 ![new-sedan] The Jetta
  - @v2 Puebla, __@v2b Mexico__
  - @v4 The interest __@v4b=yellow* does not__
small Volkswagen Newsroom, plant pages, August and February 2026
```

There are also four newer deductions, for [ti1] 2025 through 2028, that are easy to put in the wrong place. [d1] They're for [d1b] tips, [d2] [d2b] overtime, [d3] people who are [d3b] 65 or older, [d4] and [d4b] interest on a car loan. [s1a] [d5] You [d5b] don't have to itemize, so they sound like adjustments. [d6] But they go on [ti6] Schedule 1-A, [d6b] after AGI. [d7] They lower taxable income, and [d7b] AGI stays the same. [lim] Each one has [ti2] its own limit, and each one shrinks at higher incomes. [l1] Tips cap at $25,000 and drop $100 per $1,000 above [l1b] $150,000 single or $300,000 joint. [l2] Overtime caps at $12,500 single or $25,000 joint, with the same [l2b] $150,000 and $300,000 phase-out. [l3] The age deduction is $6,000 each and shrinks by 6% above [l3b] $75,000 single or $150,000 joint. [l4] Car loan interest caps at $10,000 and drops $200 per $1,000 above [l4b] $100,000 single or $200,000 joint. [l5] For the first three, a married couple must [l5b] file jointly, while married separate filers can still claim car loan interest. [ot] Overtime has a trap. [o1] Say somebody earns $40 an hour, and $60 for overtime. For 100 hours, that's [o1b] $6,000. [o2] But [o2b] $4,000 of it is only the regular rate. [o3] What's deducted is [ti3] the half in time and a half, [o3b] $2,000. [o4] And the whole $6,000 is [o4b] still in gross income. [hi] What if their income is $160,000? Then it [ti4] shrinks. [i1] They're [i1b] $10,000 over. [i2] The deduction loses $100 for each $1,000, so that's [i2b] [i2c] $1,000, [i3] and they keep [i3b] [i3c] $1,000. [vw] For a car loan, the car has to be new, for personal use, and its [ti5] final assembly has to be in the United States. [v1] Volkswagen builds the Atlas in Chattanooga, [v1b] Tennessee, [v2] and the Jetta in Puebla, [v2b] Mexico. [v3] So the interest on a new Atlas [v3b] can count. [v4] On a Jetta from Puebla, it [v4b] doesn't.

## What comes off first (recap)

```screen
# From gross income to AGI
recap
- @r1 :list-start: Adjustments | Before AGI, __@k1* no need to itemize__
- @r2 :pencil-ruler: Supplies and loan interest | They __@k2* stop at a cap__
- @r3 :calendar-days: Alimony | A decree from __@k3* before 2019__
- @r4 :landmark: Taking savings out early | __@k4* All__ of the penalty
- @r5 :sprout: Working for yourself | __@k5* Half of the tax__, insurance, your plan
- @r6 :car: Tips, overtime, age, car loans | __@k6=yellow* After__ AGI
```

So here's the list. [r1] Adjustments come off before AGI, and there's [k1] no need to itemize. [r2] A teacher's supplies and student loan interest [k2] stop at a cap. [r3] Alimony counts if the decree is from [k3] before 2019. [r4] For savings that come out early, it's [k4] all of the penalty. [r5] If you work for yourself, it's [k5] half of the tax, your health insurance, and your retirement plan. [r6] And tips, overtime, age, and car loans come [k6] after AGI.

## Where to go next (outro)

So before you look at the standard deduction, ask what comes off first. [links] The full chapter is free on cpabear.com, along with practice questions, and a simulation where you work out a couple's adjustments. [next] In the next video, we'll do two adjustments with limits of their own, IRAs and HSAs, and see what happens when somebody puts in too much. [date] See you there.
