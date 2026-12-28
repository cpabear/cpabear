---
number: 9.2
title: Putting money away: // IRA and HSA contributions
subtitle: Two jars, and what happens when they spill
bear: piggy
voice: Rob
spoken: shine
links: Adjustments and Deductions: the chapter and its practice questions
---

## Two accounts that save tax (hook)

```screen
# Two accounts that help you __@ti1 save__
[left 40]
image two-jars 1:1 w=500
[right]
list plain
- @ira __@ira2* Individual retirement account__ (IRA) ;; For when you stop working
- @hsa __@hsa2* Health savings account__ (HSA) ;; For medical costs
text @lim But only __@lim2=yellow so much__ fits
--- @fig
# How many returns had __@ti2=yellow too much__ in one?
columns h=340 bare lines=2
- @f1 green Health savings // accounts // __@f1b 515,000__ | 515
- @f2 gray Roth // IRAs // __@f2b 139,000__ | 139
- @f3 gray Traditional // IRAs // __@f3b 62,000__ | 62
small IRS, Publication 4801, tax year 2023, estimates
```

An IRA and an HSA are two accounts where you [ti1] save money, and often pay less tax for it. [ira] An IRA, an [ira2] individual retirement account, is for when you stop working. [hsa] An HSA, a [hsa2] health savings account, is for medical costs. [lim] But the law only lets you put in [lim2] so much, and it's easy to go over. [fig] For 2023, [f1] about [f1b] 515,000 returns reported [ti2] too much money in a health savings account, and most of them paid a tax on it. [f2] For a Roth IRA, it was about [f2b] 139,000, [f3] and for a traditional IRA, about [f3b] 62,000. [title] In this video, we'll ask four questions. [who] Who may put money in? [fill months share] How much fits? [deduct] Is it deductible? [spill] And what happens to the part that's too much? Then we'll see [out] what's taxed when the money moves, or comes out.

## Who may put money in? (who)

```screen
# Each account asks for __@ti1 something else__
buckets h=210
- @w1 ![pay-stubs] An IRA
  - @w1 __@w1b* Earned income__, like wages
  - @w1c Not __@w1d=yellow interest or dividends__
- @w2 ![medicine] An HSA
  - @w2 A certain kind of __@w2b* health plan__
--- @la
# Lars wants __@ti2 both__
[left 40]
image lars 1:1 w=520 | @la+0.3 Lars
[right]
list plain
- @la1 He has wages: __@la1b an IRA is fine__
- @la2 For an HSA, he has to pass // __@la2b three questions__
--- @q0
# May he put money in __@ti3 an HSA__?
stairs
- @q1 A __@q1b* high-deductible // health plan__ (HDHP)? | @q1+1.5 No > No HSA money
- @q2 Is it his __@q2b* only // health plan__? | @q2+1.5 No > No HSA money
- @q3 Is he still __@q3b* outside // Medicare__? | @q3+1.5 No > No HSA money
- @q4 (end) He may // put money in
--- @new
# Newer rules let __@ti4 more people pass__
cards h=210
- @n1 ![shield] A __@n1b* bronze plan__ ;; Or a catastrophic // one, from 2026
- @n2 ![doctor] A doctor's // __@n2b* monthly fee__ ;; Within a limit
- @n3 ![video-visit] A visit __@n3b* by video__ ;; Paid before the deductible
```

First, who may put money in? The two accounts look at [ti1] different things. [w1] For an IRA, you need [w1b] earned income, such as wages, or profit from your own business. [w1c] [w1d] Interest and dividends don't count. [w2] For an HSA, it isn't your job that matters. It's your [w2b] health plan. [la] Lars is 40, he's single, and he checks tickets on a train. He'd like to have [ti2] both. [la1] He has wages, so [la1b] an IRA is fine. [la2] For the HSA, he has to pass [la2b] three questions. [q0] [q1] Does he have a [q1b] high-deductible health plan? That's one where you pay a lot yourself before the insurance starts. He does. [q2] Is it his [q2b] only health plan? Dental and vision are fine. But a regular plan would stop him, even one from a spouse's job. [q3] And is he still [q3b] outside Medicare? He is. [q4] So he may put money in [ti3] an HSA. [new] Newer rules make it [ti4] easier to pass. [n1] Since 2026, [n1b] a bronze or catastrophic plan from an exchange counts as a high-deductible plan. [n2] You can also pay a primary care doctor [n2b] a monthly fee, within a limit. [n3] And the plan can pay for a visit [n3b] by video before the deductible. That rule is now permanent.

## How much fits in an HSA? (fill)

```screen
# At __@ti1 Microsoft__, the company fills part of it
logo microsoft
stack @m0 max=4400 The limit for one person, 2026: __@m0b=black $4,400__
- @m1 gray 1000 __@m1b $1,000__ ;; From Microsoft
- @m2 green 3400 __@m2b $3,400__ ;; From the employee, at most
text @mq Together, they "__@mq2=line cannot exceed__" the limit
small Microsoft, U.S. benefits site, Health Savings Account, 2026, for some employees with a plan for one person
--- @way
# There are __@ti4 two ways in__
buckets h=210
- @v1 ![company-adds] Through work
  - @v1 On __@v1b 13.2 million__ forms
  - @v1c Not in wages, so __@v1d=yellow* no deduction__
- @v2 ![piggybank] On your own
  - @v2 On __@v2b 2.1 million__ forms
  - @v2c You __@v2d* deduct it__
small IRS, Publication 4801, tax year 2023, estimates, of 16.9 million forms for HSAs
--- @lim
# There are __@ti2 three numbers__ for 2026
[left 40]
image family 1:1 w=480
[right]
table The limit |
- @l1 A plan for one person | ((@l1b $4,400))
- @l2 A family plan | ((@l2b $8,750))
- @l3 Age 55 or older | __@l3b* + $1,000__
--- @jar
# Is there room for __@ti3 Lars's $4,000__?
[left 60]
svg h=520
<defs><clipPath id="hclip"><path d="M244 90H506Q540 90 540 124V454Q540 500 494 500H256Q210 500 210 454V124Q210 90 244 90Z" /></clipPath></defs>
<path d="M244 90H506Q540 90 540 124V454Q540 500 494 500H256Q210 500 210 454V124Q210 90 244 90Z" fill="var(--track)" />
<path d="M258 86V50H492V86Z" fill="var(--track)" />
<rect x="242" y="28" width="266" height="20" rx="8" fill="var(--line)" />
<g data-at="emp" data-fx="fade" clip-path="url(#hclip)"><rect x="210" y="425.5" width="330" height="74.5" fill="var(--ahead)" /><rect x="210" y="425.5" width="330" height="5" fill="var(--quiet)" /></g>
<g data-at="emp"><text x="576" y="450" font-weight="500" ring="emp2">$800</text><text class="ax" x="576" y="500">His employer</text></g>
<g data-at="his" data-fx="fade" clip-path="url(#hclip)"><rect x="210" y="90" width="330" height="335.5" fill="var(--tint)" /><rect x="210" y="90" width="330" height="5" fill="var(--green)" /></g>
<g data-at="his"><text x="576" y="244" font-weight="500" ring="his2">$3,600</text><text class="ax" x="576" y="294">From Lars</text></g>
<g data-at="over" data-fx="fade"><icon name="circle-dollar-sign" x="48" y="470" size="58" class="gray" /></g>
<g data-at="over" data-fx="fade"><icon name="circle-dollar-sign" x="116" y="470" size="58" class="gray" /></g>
<g data-at="over" data-fx="fade"><icon name="circle-dollar-sign" x="82" y="412" size="58" class="gray" /></g>
<g data-at="over"><text x="82" y="304" text-anchor="middle" font-weight="500" hl="over2">$400</text><text class="ax" x="82" y="350" text-anchor="middle">Too much</text></g>
[right]
list plain
- @hold His jar holds __@hold2 $4,400__
- @room His employer's money // __@room2* takes up room__
```

So how much fits? [m0] For 2026, the limit for a plan that covers one person is [m0b] $4,400. [m1] [ti1] Microsoft puts [m1b] $1,000 of that into the accounts of some of its employees. [m2] So its benefits page says that the employee can add [m2b] $3,400, [mq] because the two together [mq2] cannot exceed the limit. [way] Money gets into an HSA in [ti4] two ways, and the tax return treats them differently. [v1] For 2023, about [v1b] 13.2 million forms showed money that came through an employer. [v1c] That money is left out of wages, so there's [v1d] no deduction for it. [v2] About [v2b] 2.1 million showed money that people put in directly, [v2c] and they [v2d] deduct that. [lim] For the limit, there are [ti2] three numbers. [l1] It's [l1b] $4,400 for one person, [l2] and [l2b] $8,750 for a family plan. [l3] And from age 55, you can add [l3b] $1,000. [jar] Lars's plan covers only him, and he put in [ti3] $4,000. [hold] Think of a jar that holds [hold2] $4,400. [emp] His employer already put in [emp2] $800. [room] He can't deduct that, but it still [room2] takes up room. [his] So there's room for [his2] $3,600 from Lars, and he deducts that. [over] The last [over2] $400 is too much.

## Joining partway through the year (months)

```screen
# What if Lars joins __@ti1 on October 1__?
blocks 12 ;; January | December
- @mo gray 9
- @mo+0.4 green 3
table His limit for 2026 |
- @m1 3 of 12 months | ((@m1b $1,100))
- @m2 If he has the plan __@m2b* on December 1__ | ((@m2c $4,400))
--- @test
# The larger limit comes with __@ti2 a promise__
timeline 0..27 pad=90
- @y1 year gray 0..12 2026
- @y2 year gray 12..24 2027
- @dec 11 ^ w=330 December 1 ;; He has the plan
- @end2 24 ^ w=330 __@endb December 31__ ;; Now it is safe
- @keep span green 11..24 He keeps the plan
table If he drops it in 2027 |
- @x1 Goes into his income | ((@x1b $3,300))
- @x2 Another 10% | ((@x2b=black $330))
```

What if Lars had only joined the plan [ti1] on October 1? [mo] Then he counts each month when he has it on the first day. [m1] That's three of 12, so his limit is [m1b] $1,100. [m2] But there's a shortcut. If he still has the plan [m2b] on December 1, he may put in the whole [m2c] $4,400. [test] [y1] It comes with [ti2] a promise. [dec] He had the plan on December 1, [y2] [keep] so he has to keep that kind of plan until [end2] [endb] the end of the next year. [x1] What if he drops it in 2027? Then the extra [x1b] $3,300 goes into his income for 2027, [x2] and he pays another 10%, which is [x2b] $330. Only death or disability excuses him.

## How much fits in an IRA? (share)

```screen
# The IRA limit is __@ti5* for each person__
[left 40]
image retired 1:1 w=460
[right]
table For 2026 | The limit
- @who1 Under age 50 | ((@who1b $7,500))
- @who2 Age 50 or older | ((@who2b $8,600))
text @per It is not __@per2=yellow for each account__
small IRS, Notice 2025-67
--- @one
# Both of his IRAs __@ti1* share one jar__
[left 60]
svg h=520
<defs><clipPath id="iclip"><path d="M244 90H506Q540 90 540 124V454Q540 500 494 500H256Q210 500 210 454V124Q210 90 244 90Z" /></clipPath></defs>
<path d="M244 90H506Q540 90 540 124V454Q540 500 494 500H256Q210 500 210 454V124Q210 90 244 90Z" fill="var(--track)" />
<path d="M258 86V50H492V86Z" fill="var(--track)" />
<rect x="242" y="28" width="266" height="20" rx="8" fill="var(--line)" />
<g data-at="trad" data-fx="fade" clip-path="url(#iclip)"><rect x="210" y="226.7" width="330" height="273.3" fill="var(--tint)" /><rect x="210" y="226.7" width="330" height="5" fill="var(--green)" /></g>
<g data-at="trad"><text x="576" y="360" font-weight="500" ring="trad2">$5,000</text><text class="ax" x="576" y="410">Traditional, first</text></g>
<g data-at="roth" data-fx="fade" clip-path="url(#iclip)"><rect x="210" y="90" width="330" height="136.7" fill="var(--ahead)" /><rect x="210" y="90" width="330" height="5" fill="var(--quiet)" /></g>
<g data-at="roth"><text x="576" y="150" font-weight="500" ring="roth2">$2,500</text><text class="ax" x="576" y="200">Roth</text></g>
<g data-at="over" data-fx="fade"><icon name="circle-dollar-sign" x="48" y="470" size="58" class="gray" /></g>
<g data-at="over" data-fx="fade"><icon name="circle-dollar-sign" x="116" y="470" size="58" class="gray" /></g>
<g data-at="over" data-fx="fade"><icon name="circle-dollar-sign" x="82" y="412" size="58" class="gray" /></g>
<g data-at="over"><text x="82" y="304" text-anchor="middle" font-weight="500" hl="over2">$1,000</text><text class="ax" x="82" y="350" text-anchor="middle">Too much</text></g>
[right]
list plain
- @jarb His jar holds __@hold2x $7,500__
- @lt He put in $5,000 // and __@lt2 $3,500__
--- @rh
# For a Roth IRA, __@ti4 income matters__, too
[left 40]
image safe 1:1 w=460
[right]
list plain
- @rh1 Up to a point: __@rh1b all the room__ that is left
- @rh2 Above it: __@rh2b less room__
- @rh3 Higher still: __@rh3b=yellow* no Roth__ at all
text @rh4 The question __@rh4b gives you the range__
--- @co
# Cora's husband has __@ti2 no pay__
[left 40]
image couple 1:1 w=500 | @co+0.3 Cora
[right]
table On a joint return |
- @c1 Cora's wages | ((@c1b $12,000))
- @c2 Interest | $2,000
- @c3 Each puts in an IRA | ((@c3b $7,500))
text @c4 He can use __@c4b* her pay__
--- @cap
# But they cannot put in __@ti3* more than they earned__
stack @s0 max=15000 They put in $15,000
- @s1 green 7500 __@s1b $7,500__ ;; Cora
- @s2 green 4500 __@s2b $4,500__ ;; Her husband
- @s3 (hatch) 3000 __@s3b=yellow $3,000__ ;; Too much
- (mark) @line 12000 $12,000 of pay
text @s4 The interest __@s4b=yellow* is not pay__
```

Now the IRAs. [who1] For 2026, the limit is [who1b] $7,500. [who2] From age 50, it's $1,100 more, [who2b] or $8,600. And that's [ti5] for each person, [per] not [per2] for each account. [one] So a traditional IRA and a Roth IRA [ti1] share one jar. [jarb] Lars's holds [hold2x] $7,500. [lt] He put $5,000 in his traditional IRA, and [lt2] $3,500 in his Roth. [trad] The traditional one goes in first, so all [trad2] $5,000 fits. [roth] That leaves room for [roth2] $2,500 in the Roth, [over] and the last [over2] $1,000 is too much. [rh] For a Roth, [ti4] income matters, too. [rh1] Up to a point, you can use [rh1b] all the room that's left. [rh2] Above that, there's [rh2b] less and less, [rh3] and then you can't put in [rh3b] anything. [rh4] The range changes each year, so a question will [rh4b] give it to you. Lars is below it. [co] Next, meet Cora. She works part time in a flower shop, and her husband has [ti2] no pay at all. [c1] She earned [c1b] $12,000, [c2] and they have some interest. [c3] Each of them puts [c3b] $7,500 in an IRA. [c4] May he? Yes. On a joint return, he can use [c4b] her pay. [cap] But together, they can't put in [ti3] more than they earned. [s0] They put in $15,000, [line] and she earned $12,000. [s1] So Cora's [s1b] $7,500 fits, [s2] and [s2b] $4,500 of her husband's. [s3] The other [s3b] $3,000 is too much. [s4] And the interest doesn't help, because it [s4b] isn't pay.

## Is it deductible? (deduct)

```screen
# If it fits, __@ti1 is it deductible__?
cards h=210
- @d1 ![medicine] An HSA ;; __@d1b* Yes__, what you put in yourself
- @d2 ![safe] A Roth IRA ;; __@d2b=yellow* Never__
- @d3 ![piggybank] A traditional IRA ;; __@d3b* It depends__
text @d4 Does either spouse have __@d4b a retirement plan at work__?
--- @whose
# __@ti4 Whose plan__ is it?
table 2026: who has a plan at work? | The deduction shrinks between
- @z1 Nobody | __@z1b* It never does__
- @z2 You, and you are single | __@z2b $81,000 and $91,000__
- @z3 You, on a joint return | __@z3b $129,000 and $149,000__
- @z4 Only your spouse | __@z4b* $242,000 and $252,000__
small IRS, Notice 2025-67
--- @ch
# Lars has a plan, so his deduction __@ti2* phases out__
chart h=520 x=75..97 y=0..7500:2500 $ xt="81 $81 thousand, 91 $91 thousand"
- @p1 line green 75,7500 81,7500 at=76,5400 to=78.5 ;; All $7,500
- @p2 line green 81,7500 91,0 dur=1.6
- @p3 line green 91,0 97,0 at=93,1900 to=94.5 ;; Nothing
- @dot dot dark 87,3000 at=88,3600 ;; Lars, $87,000
small Up: the most he can deduct. Across: modified AGI. Single, 2026: IRS, Notice 2025-67.
--- @stp
# Lars keeps __@ti6 40%__ of it
[left 40]
image lars 1:1 w=460
[right]
eq @e1 $87,000 - $81,000 | @e1b = $6,000
eq @e2 $6,000 ÷ $10,000 | @e2b = __@e2c=yellow 60% lost__
eq @e3 $7,500 × 40% | @e3b = ((@e3c $3,000))
--- @non
# So what is __@ti3 the other $2,000__?
[left 40]
image piggybank 1:1 w=440
[right]
stack max=5000 His traditional IRA: $5,000
- @nn1 green 3000 __@nn1b $3,000__ ;; Deducted
- @nn2 gray 2000 __@nn2b=black $2,000__ ;; Not deducted
list plain
- @nn3 It is not __@nn3b=yellow* too much__: it fit
- @nn4 It is his __@nn4b* basis__, not taxed again
--- @tr
# A new account __@ti5 for a child__
[left 40]
image parent-child 1:1 w=480
[right]
big @tr1 A Trump account, since July 2026
list plain
- @tr2 For a child __@tr2b under 18__
- @tr3 Up to __@tr3b $5,000__ a year
- @tr4 A traditional IRA, but __@tr4b=yellow* no deduction__
```

So the money fits. [ti1] Is it deductible? [d1] For an HSA, [d1b] yes, for what you put in yourself. [d2] For a Roth IRA, [d2b] never. [d3] And for a traditional IRA, [d3b] it depends. [d4] Do you, or your spouse, have [d4b] a retirement plan at work? If so, a high income can take the deduction away. [whose] So ask [ti4] whose plan it is. [z1] If nobody has one, [z1b] you can deduct all of it, at any income. [z2] For a single person with a plan, the deduction [z2b] shrinks between these two numbers. [z3] On a joint return, [z3b] they're higher, [z4] and if only your spouse has the plan, [z4b] they're much higher. You don't have to memorize them. [ch] Lars is single, and he has a 401(k) plan at work, so his deduction [ti2] can phase out. [p1] Up to a modified AGI of $81,000, he could deduct $7,500. [p2] Then it shrinks, [p3] and from $91,000, there's nothing. [dot] Lars's is $87,000, so he's on the way down. [stp] How far? [e1] He's [e1b] $6,000 over the start, [e2] and the range is $10,000 wide. [e2b] So he loses [e2c] 60%, and he keeps [ti6] 40%. [e3] And 40% of $7,500 [e3b] is [e3c] $3,000. [non] But he put in $5,000. So what's [ti3] the other $2,000? [nn1] He deducts [nn1b] $3,000. [nn2] The [nn2b] $2,000 isn't deducted, [nn3] but it isn't [nn3b] too much, either. It fit in the jar. [nn4] So it's his [nn4b] basis, and it won't be taxed again when it comes out. [tr] There's also a new kind of traditional IRA, [ti5] for a child. [tr1] It's called a Trump account, and it started in July 2026. [tr2] The child has to be [tr2b] under 18, [tr3] the limit is [tr3b] $5,000 a year, [tr4] and there's [tr4b] no deduction.

## What if it's too much? (spill)

```screen
# The extra costs __@ti1=yellow* 6%, every year__
[left 40]
image jar-over 1:1 w=500
[right]
table Lars's extra money | Over | 6%
- @s1 His HSA | $400 | ((@s1b $24))
- @s2 His Roth IRA | 1,000 | ((@s2b $60))
- (total) @s3 For 2026 | $1,400 | __@s3b $84__
--- @yr
# And it __@ti3=yellow comes back__ until he takes it out
columns h=300 $ bare lines=2
- @g1 gray 2026 // __@g1b $84__ | 84
- @g2 gray 2027 // __@g2b $84__ | 84
- @g3 gray 2028 // __@g3b $84__ | 84
text @g4 Three years: __@g4b=yellow* $252__
--- @dt
# He has __@ti2 time to fix it__
timeline 0..12 pad=140
- @t0 year gray 0..12 2027
- @t1 3.5 ^ w=380 __@t1b April 15__ ;; Last day to put money in
- @t2 9.5 ^ w=380 __@t2b October 15__ ;; Last day to take it out
--- @ext
# Does __@ti5 an extension__ help?
[left 40]
image calendar 1:1 w=460
[right]
table For 2026 |
- @t1c Putting money in | __@t1d=yellow* No__
- @t2c Taking the extra out | __@t2d* Yes__
text @t3 What the extra money earned // comes out too, and __@t3b* it is income__
```

Now the money that didn't fit. It isn't deductible, and there's a tax of [ti1] 6% on it. [s1] On the $400 in his HSA, that's [s1b] $24, [s2] and on the $1,000 in his Roth, it's [s2b] $60. [s3] So Lars owes [s3b] $84. [yr] And it [ti3] comes back. Say that he leaves the money there, and fills both accounts again every year. [g1] He pays [g1b] $84 for 2026, [g2] [g2b] $84 for 2027, [g3] and [g3b] $84 for 2028. [g4] After three years, that's [g4b] $252. [dt] But [t0] he has [ti2] time to fix it, and the exam likes to mix up two dates. [t1] For 2026, the last day to put money in is [t1b] April 15, 2027. [t2] But he can have until [t2b] October 15 to take the extra out. [ext] Why the difference? It's about [ti5] an extension. [t1c] To put money in, it [t1d] doesn't help. [t2c] To take the extra out, it [t2d] does. And if he takes it out in time, there's no 6%. [t3] He also takes out whatever that money earned, and [t3b] that's income.

## When the money comes out (out)

```screen
# What is taxed __@ti1 when it comes out__?
table From | Taxed?
- @o1 An HSA, for medical costs | __@o1b* No__
- @o2 An HSA, for a vacation | __@o2b=yellow* Yes, plus 20%__ before age 65
- @o3 A traditional IRA | __@o3b=yellow Yes__, except for basis
- @o4 A Roth IRA | __@o4b* No__, if it qualifies
--- @cv
# A __@ti2* Roth conversion__ is taxed the same way
[left 40]
image jar-pour 1:1 w=500
[right]
list plain
- @cv1 Traditional IRA to Roth IRA
- @cv2 __@cv2b Taxed__, except for basis
- @cv3 The 10% tax for being young // __@cv3b* does not apply__
--- @k0
# Converting $6,000 that __@ti3 was not deducted__
[left 40]
image piggybank 1:1 w=440
[right]
stack @k00 max=6000 The only traditional IRA
- @k01 green 6000 __@k01b $6,000__ ;; All of it is basis
big @k02 Taxed: __@k02b* $0__
--- @k9
# But the law __@ti4=yellow adds all of them together__
table | It is the only one | __@k2a Another has $54,000__
- @k1 All traditional IRAs | $6,000 | @k3 __@k3a $60,000__
- @k1 The part that is basis | 100% | @k3b ((@k3c 10%))
- @k1 Tax free | $6,000 | @k4 __@k4b $600__
- @k1 Taxed | $0 | @k5 __@k5b=yellow* $5,400__
```

Last, what's taxed [ti1] when it comes out? [o1] From an HSA, medical costs are [o1b] tax free. [o2] But for a vacation, it's income, [o2b] plus another 20% before you're 65. [o3] A traditional IRA [o3b] is taxed, except for any basis. [o4] And a Roth [o4b] isn't, if it meets the rules. [cv] [cv1] You can also move money from a traditional IRA to a Roth. That's [ti2] a conversion. [cv2] It's [cv2b] taxed as if it came out, [cv3] but the extra 10% for being too young [cv3b] doesn't apply. [k0] Say somebody puts in $6,000 that they [ti3] can't deduct, and then converts it. [k00] It's their only traditional IRA. [k01] So all [k01b] $6,000 is basis, [k02] and [k02b] nothing is taxed. [k9] [k1] But what if [k2a] another one holds $54,000 that was never taxed? The law [ti4] adds them together, [k3] and that's [k3a] $60,000. [k3b] So basis is only [k3c] 10%. [k4] Then [k4b] $600 is tax free, [k5] and [k5b] $5,400 is taxed.

## Four questions, in order (recap)

```screen
# Before you deduct a contribution
recap
- @r1 :user-check: Who may put money in? | IRA: __@k1* pay__. HSA: __@k2* the right plan__
- @r2 :stethoscope: How much fits in an HSA? | Your employer's money __@k3* counts__
- @r3 :users-round: How much fits in an IRA? | One limit, __@k4* traditional first__
- @r4 :trending-down: Is it deductible? | A plan at work: it may __@k5* phase out__
- @r5 :triangle-alert: Is it too much? | Take it out, or pay __@k6=yellow* 6% a year__
```

So here are the questions, in order. [r1] Who may put money in? An IRA needs [k1] pay, and an HSA needs [k2] the right health plan. [r2] How much fits in an HSA? Your employer's money [k3] counts. [r3] In an IRA, each person has one limit, and [k4] the traditional one goes first. [r4] Is it deductible? With a plan at work, it may [k5] phase out. [r5] And if it's too much, take it out in time, or pay [k6] 6% a year.

## Where to go next (outro)

So before you deduct it, ask who else put money in, and how much room was left. [links] The full chapter is free on cpabear.com, along with practice questions on all of this. [next] In the next video, we'll go below the line, and see if one family's medical bills and state taxes can beat the standard deduction. [date] See you there.
