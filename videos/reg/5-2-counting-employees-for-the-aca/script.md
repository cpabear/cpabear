---
number: 5.2
title: Counting employees for // the Affordable Care Act
subtitle: When 42 employees count as 52
bear: coffee
voice: Reece
spoken: shine
---

## Fifty is a large employer (hook)

```screen
# A __@ti1 large employer__ has two choices
[left 38]
image hospital 1:1 w=470
[right]
list plain
- @off __@of2* Offer health coverage__ // to its full-time employees
- @rsk Or __@rs2 risk a payment__ to the IRS
- @fty Large means __@ft2* 50 full-time employees__, // with __@ptm part-timers__ added in
small Affordable Care Act
--- @dar
# In 2012, a restaurant company __@tst ran a test__
logo olive-garden
[left 38]
image waiter 1:1 w=500
[right]
big @own Before the rule took effect
list plain
- @mkt In __@mk2 four markets__, more workers // on __@pt part-time schedules__
- @und That means __@un2* under 30 hours__ a week
small Associated Press, October 2012
--- @mor
# In December, it __@drp dropped the idea__
logo olive-garden
[left 38]
image shifts 1:1 w=480
[right]
list plain
- @mor __@mr2 Morale__ went down
- @cus So did __@cu2 customer satisfaction__
- @say Its full-time employees // __@sy2* would stay full-time__
small Nation's Restaurant News, December 2012
```

Under the Affordable Care Act, [ti1] a large employer has to [off] [of2] offer health coverage to its full-time employees, [rsk] or [rs2] risk a payment to the IRS. [fty] And large means [ft2] 50 full-time employees, with [ptm] the part-timers added in. So hours matter, and companies know it. [dar] Darden Restaurants owns Olive Garden, and in 2012, it [tst] ran a test. [own] The rule hadn't taken effect yet. [mkt] In [mk2] four markets, it put more of its workers on [pt] part-time schedules, [und] which means [un2] less than 30 hours a week. [mor] But its own surveys found that this hurt [mr2] morale, [cus] and [cu2] customer satisfaction, too. In December, it [drp] dropped the idea. [say] Its full-time employees [sy2] would stay full-time. [title] In this video, we'll see [full pool fifty] how to count to 50, [traps months] and what people get wrong. Then [none costly] what a large employer can owe, and [ptc small] the two tax credits in the same law.

## Who is full-time? (full)

```screen
# __@ti1 Polar Inc.__ runs four cafes
[left 38]
image cafe 1:1 w=480
[right]
big @lrg Is it a large employer for 2026?
list plain
- @fpp __@fp2 42 people__ work full-time
- @ptt __@pt2 24 people__ work part-time
--- @prv
# The count comes from __@ti2 the year before__
timeline pad=0 0..24
- @prv year gray 0..12 2025
- @prv year gray 12..24 2026
- @cnt span green 0..12 __@cn2* Count the employees__
- @ans span green 12..24 __@an2 Large, or not__
text @fix The answer holds for __@fx2* the whole year__
--- @wk
# Full-time starts at 30 hours, __@ti3=yellow not 40__
columns h=370 bare max=40
- @wk gray A usual // full-time week | 40
- @lw green __@lw2* The law__ // __@w30 30 hours__ | 30
- @sbx gray {starbucks} // __@s20 20 hours__ | 20
text @mo If you count by the month, it is __@mo2* 130 hours__
small @sbs Average hours a week. Starbucks Form 10-K, fiscal 2026
```

Let's count for a made-up company. [ti1] Polar Inc. runs four cafes. [fpp] In every month of 2025, [fp2] 42 people worked full-time, [ptt] and [pt2] 24 worked part-time. [lrg] Is it a large employer for 2026? [prv] The first thing to know is that the count comes from [ti2] the year before. [cnt] So [cn2] you count 2025, [ans] and [an2] that decides 2026, [fix] for [fx2] the whole year. [wk] Next, who's full-time? For this law, [ti3] it isn't 40 hours a week. [lw] The law [lw2] starts at an average of [w30] 30. [mo] Or if you count by the month, it's [mo2] 130 hours. [sbx] A company can be more generous than that. [sbs] In its annual report for 2026, Starbucks says that it offers health benefits to people who work an average of [s20] 20 hours a week or more. That's its own choice. For the count to 50, it's always 30.

## The part-timers share one pool (pool)

```screen
# 42 is under 50, but __@ti1=yellow the count is not done__
[left 44]
image aca-fte-scale 3:2 w=540
[right]
big @cn The 24 part-timers __@cn2* count, too__
list plain
- @one But __@on2=yellow not one for one__
- @put All their hours go into __@pl2* one pool__
--- @each
# How many full-time people __@ti2 would that make__?
svg h=620
<g data-at="each"><text x="0" y="36">24 part-timers</text><text x="272" y="36" hl="h50">50 hours each</text></g>
<many name="user" count="24" across="24" x="0" y="62" size="44" step="62" data-at="each" />
<g data-at="tot"><text x="0" y="222" hl="t12">1,200 hours in the pool</text></g>
<g data-at="tot" data-fx="sweep"><bar x="0" y="250" width="1488" class="gray" /></g>
<g data-at="ten"><text x="0" y="424" hl="d120">Pieces of 120 hours</text></g>
<g data-at="ten" data-fx="sweep"><bar x="0" y="452" width="122" class="green" /><bar x="150" y="452" width="122" class="green" /><bar x="301" y="452" width="122" class="green" /><bar x="451" y="452" width="122" class="green" /><bar x="602" y="452" width="122" class="green" /><bar x="753" y="452" width="122" class="green" /><bar x="904" y="452" width="122" class="green" /><bar x="1054" y="452" width="122" class="green" /><bar x="1205" y="452" width="122" class="green" /><bar x="1356" y="452" width="122" class="green" /></g>
<g data-at="res"><text x="0" y="596" hl="t10">10 full-time equivalents</text></g>
--- @fte
# They are called __@ti3* full-time equivalents__
big @fte2 Or FTEs, for short
eq @e1 24 × 50 | @e2 ÷ ((@e2x=black 120)) | @e3 = ((@e3x 10))
text @nob __@nb2=yellow No one at Polar Inc.__ is an FTE. // It is only __@way a way to count hours__.
```

So Polar has 42 full-time people, and that's under 50. Is it safe? [ti1] Not yet. [cn] The 24 part-timers [cn2] count, too, [one] just [on2] not one for one. [put] You put all of their hours into [pl2] one pool, [each] and ask how many full-time people [ti2] that would make. Each of them worked [h50] 50 hours a month, [tot] and that's [t12] 1,200 hours in the pool. [ten] For this step, the law uses [d120] 120 hours a month for one person. [res] So the pool makes [t10] ten. [fte] Those ten are called [ti3] full-time equivalents, [fte2] or {FTEs|F T E's}. [e1] It's 24 people times 50 hours, [e2] divided by [e2x] 120, [e3] and you get [e3x] ten. [nob] You won't meet [nb2] any of those ten at the cafes. It's only [way] a way to count hours.

## Polar Inc. goes over the line (fifty)

```screen
# 42, and 10 more, makes __@ti1 52__
svg h=600
<many name="user" count="52" across="10" x="0" y="0" size="58" step="98" green="43 44 45 46 47 48 49 50 51 52" data-at="g10" />
<g data-at="g42"><text x="1080" y="196" hl="g42x">42 full-time people</text></g>
<g data-at="g10"><text x="1080" y="398" hl="g10x">10 FTEs</text></g>
<g data-at="ovr"><path d="M0 478 H970" stroke="var(--text)" stroke-width="3" /><text x="1080" y="494" hl="fif">50 is the line</text></g>
--- @ale
# So for 2026, it is __@ti2* an ALE__
[left 38]
image cafe 1:1 w=480
[right]
big @ale2 An __@al2 applicable large employer__
list plain
- @ofp It has to make its offer // to __@of3* full-time employees only__
- @npt Its part-timers __@np2 helped it get to 50__, // but it __@np3=yellow need not offer them anything__
--- @lay
# What if it __@ti3 lets ten people go__ in January?
[left 38]
image lastday 1:1 w=500
[right]
big @j2 January 2, 2026
list plain
- @nhp Large for 2026? __@nh2=yellow* Still yes__
- @pst The count came from 2025, // and __@ps2 2025 is over__
- @nxt It can change the answer __@nx2 for 2027__
```

[g42] So now add them up. [g42x] 42 full-time people, [g10] and [g10x] ten full-time equivalents, makes [ti1] 52. [ovr] The line is [fif] 50, and Polar just went over it. [ale] For all of 2026, it's [ti2] an {ALE|A L E}, [ale2] which stands for [al2] applicable large employer. [ofp] Now look at what that asks of it. Polar has to offer coverage [of3] to its full-time employees. [npt] The part-timers [np2] helped push it over 50, but it [np3] doesn't have to offer them anything. [lay] Now say that the owner reads this, and [ti3] lets ten full-time people go [j2] on January 2. Is Polar small again? [nhp] [nh2] Not for 2026. [pst] The count came from 2025, and [ps2] that year is over. [nxt] A smaller staff in 2026 can only change the answer [nx2] for 2027.

## 130 is not 120 (traps)

```screen
# Do not mix up __@ti1 the two numbers__
buckets h=210
- @u130 ![barista] ((@n130 130 hours))
  - @u130 One person, __@pe2* in a month__
  - @fq Is __@fq2 she full-time__?
- @u120 ![hourjar] ((@n120 120 hours))
  - @u120 __@po2* The whole pool__ // gets divided by it
  - @mx And it is __@mx2* the most one person // can put in__
--- @ada
# How much goes into the pool?
table Worked in one month | Hours | Counted
- @ada __@ad2 Ada__, a part-timer | ((@a125=black 125)) | @ap ((@a120 120))
- @con A contractor who // __@co2 repaired the kitchens__ | 160 | @cz ((@cz2 0))
text @und Ada is __@un3 under 130__, so she is not full-time
text @cno Contractors are __@cn3=yellow* not employees__
```

This is where the exam can catch you, because there are [ti1] two numbers that look alike. [u130] [n130] 130 is for one person, [pe2] in one month. [fq] It tells you if [fq2] she's full-time. [u120] [n120] 120 is what you divide [po2] the whole pool by. [mx] It's also [mx2] the most that one person can put in. [ada] Take [ad2] Ada. She's a part-timer, and in a busy month she worked [a125] 125 hours. [und] That's [un3] under 130, so she isn't full-time, and her hours go into the pool. [ap] But only [a120] 120 of them do. That way, nobody in the pool counts as more than one person. [con] And what about somebody who spent 160 hours [co2] repairing the kitchens? [cno] He's a contractor, [cn3] and contractors aren't employees, [cz] so his hours [cz2] count for nothing here.

## What if they work only three months? (months)

```screen
# Now they come only __@ti1 at the end of the year__
[left 38]
image october 1:1 w=480
[right]
big @oct October, November, and December
list plain
- @oth In the other months, Polar Inc. // has only its __@ot2 42 full-time people__
- @bsy In those three, the count is __@bs2 52__
--- @avg
# Take __@ti2* the average__ of all twelve months
columns h=290 bare max=52 lines=1
- @m9 gray Jan | 42
- @m9+0.1 gray Feb | 42
- @m9+0.2 gray Mar | 42
- @m9+0.3 gray Apr | 42
- @m9+0.4 gray May | 42
- @m9+0.5 gray Jun | 42
- @m9+0.6 gray Jul | 42
- @m9+0.7 gray Aug | 42
- @m9+0.8 gray Sep | 42
- @m3 green Oct | 52
- @m3+0.1 green Nov | 52
- @m3+0.2 green Dec | 52
eq @m9 9 × 42 = 378, | @m3+0.3 and 3 × 52 = 156
eq @s1 378 + 156 = ((@s1x=black 534)) | @s2 and 534 ÷ 12 = ((@s2x 44.5))
--- @not
# 44.5 is under 50, so it is __@ti3 not large__
[left 38]
image calendar 1:1 w=470
[right]
list ticks
- (v@av3) __@av4* The average__ of the year
- (x@mis) The __@ms2=yellow busiest month__
- (x@dcm) The __@dc2=yellow last month__
--- @sea
# An exception for __@se1 seasonal workers__
[left 38]
image harvest 1:1 w=450
[right]
table Panda Farms Inc. | People at work
- @f1 Nine months | ((@f1b=black 45))
- @f2 September to November | ((@f2b=black 125))
- (total) @f3 The average | ((@f3b 65))
--- @exs
# 65 is over 50, but it is __@se4 not an ALE__
[left 38]
image harvest 1:1 w=450
[right]
big @ex1 It passed 50 for only three months
list ticks
- (v@ex2) For __@ex2b* 120 days or fewer__
- (v@ex3) Because of __@ex3b* seasonal workers__
```

Now change one fact. Say the part-timers come in only [ti1] for the holidays, [oct] from October to December. [oth] For the other nine months, Polar has just [ot2] its 42 full-time people. [bsy] For those three, the count is [bs2] 52, and that's over the line. So is it large? [avg] The law takes [ti2] the average of all twelve months. [m9] Nine months at 42 is 378. [m3] Three months at 52 is 156. [s1] Together, that's [s1x] 534. [s2] Divide it by twelve months, and the average is [s2x] 44.5. [not] So this time, Polar is [ti3] not a large employer. [av3] What counts is [av4] the average. [mis] The mistake is to use [ms2] the busiest month, [dcm] or [dc2] the last one. [sea] There's also an exception for [se1] seasonal workers. Panda Farms grows apples. [f1] It has [f1b] 45 people for most of the year. [f2] In the fall, it hires 80 more to pick the apples, so for three months, it has [f2b] 125. [f3] The average for the year is [f3b] 65, and that's over 50. [exs] But Panda Farms is [se4] not a large employer. [ex1] Look at why it passed 50. [ex2] It was for [ex2b] 120 days or less, [ex3] and the extra people were all [ex3b] seasonal workers.

## What if it offers nothing? (none)

```screen
# Back to 52. Polar Inc. offers __@ti1=yellow no coverage__
stairs
- @s1 Is it // __@s1x an ALE__? | @s1+1.4 No > Owes nothing
- @s2 Did it leave out // __@s2x full-time staff__? | @s2+1.4 No > Owes nothing
- @s3 Did one of them // __@s3x get a tax credit__? | @s3+1.4 No > Owes nothing
- @s4 (end) It owes a payment
--- @exc
# What starts it is __@ti2 one person's credit__
[left 38]
image exchange 1:1 w=480
[right]
list plain
- @mar An exchange is __@ma2 a marketplace__ // for health insurance
- @buy One __@bu2* full-time employee__ // buys coverage there
- @get And gets __@ge2* the premium tax credit__
--- @pay
# How much is it for 2026?
table Polar Inc. offers nothing | Employees
- @p1 Full-time employees | ((@p42=black 42))
- @p2 The __@p2x first 30__ are free | (30)
- (total) @p3 It pays for | ((@p12 12))
eq @p4 12 × ((@p4x=black $3,340)) | @p5 = ((@p5x $40,080))
text @nof The 10 FTEs are __@no2=yellow* not in this count__
--- @n95
# How many have to __@ti3 get an offer__?
stack max=100 Full-time employees
- @n95+0.3 green 95 ((@n95x At least 95%)) ;; And __@dep their dependents__
- @n95+0.6 (hatch) 5 5%
text @els With fewer, it counts as __@el2=yellow* no offer__
```

Back to the Polar that counted 52. It's 2026, and Polar [ti1] offers no coverage at all. Does it owe something? Ask three questions. [s1] Is it [s1x] an {ALE|A L E}? Yes. [s2] Did it leave out [s2x] its full-time employees? Yes. [s3] And did at least one of them [s3x] get a tax credit for buying coverage somewhere else? Only then [s4] does it owe a payment. [exc] So it all starts with [ti2] one person. [mar] An exchange is [ma2] a marketplace for health insurance. [buy] One [bu2] full-time employee buys coverage there, [get] and gets the [ge2] premium tax credit. [pay] Then Polar pays for nearly everyone. [p1] It has [p42] 42 full-time employees. [p2] [p2x] The first 30 are free, [p3] and that leaves [p12] 12. [p4] The amount goes up every year, and for 2026, it's [p4x] $3,340 each. [p5] So Polar owes [p5x] $40,080 for the year. [nof] Notice that the ten equivalents [no2] aren't in there. They only helped to decide that Polar is large. [n95] And what if Polar covers some people, but not all? [ti3] The offer has to reach [n95x] at least 95% of them, and [dep] their dependents. [els] Below that, it's treated as [el2] no offer.

## What if the offer costs too much? (costly)

```screen
# There is __@ti1 a second payment__
buckets h=210
- @una ![bills] It costs too much
  - @un2 The offer is __@un4* not affordable__
- @min ![medicine] It pays too little
  - @mv5 Less than __@mv6 60%__ // of expected costs
  - @mi1 Below __@mi2* minimum value__
--- @aff
# How much is __@ta1 too much__?
[left 36]
image cook 1:1 w=450 | @ben Ben
[right]
text @a1 For 2026, the limit is ((@a1b 9.96%)) // of __@a1c household income__
text @a2 For the cheapest plan that covers // __@a2b* only the employee__
eq @b1 $40,000 × 9.96% | @b2 = ((@b2b=black $3,984)) a year
eq @b3 $3,984 ÷ 12 | @b4 = ((@b4b $332)) a month
text @b5 More than that is __@b5b=yellow* not affordable__
--- @har
# Polar Inc. can use __@th1 what it knows__
cards h=210
- @h1 ![w2] __@h1+0.3 Form W-2__ ;; What it paid Ben // that year
- @h2 ![overtime] __@h2+0.3 Rate of pay__ ;; What Ben earns // an hour or a month
- @h3 ![government] __@h3+0.3 Poverty line__ ;; The federal figure // for one person
text @h4 Each one is __@h4b* a safe harbor__. Pass one, and // the offer __@h5 counts as affordable__.
--- @who
# This time, __@tw1 fewer people count__
table The offer | Who it pays for
- @w1 __@w1b No offer__ | @w1c Everyone full-time, minus 30
- @w2 __@w2b An offer that fails__ | @w2c Only those who __@wh2* got the tax credit__
--- @cha
# Each one costs __@ti2 $5,010__, up to a limit
chart h=520 x=0..12 y=0..60000:20000 $ xt="0 0, 3 3 people, 8 8 people"
- @cha+0.4 line green 0,0 8,40080 12,40080 at=8.6,25000 to=9.5 ;; What Polar Inc. pays
- @t10 line gray 8,40080 11.6,58116 at=3.4,57000 to=9.4 ;; Without the limit
- @t3 dot green 3,15030 at=3.5,8000 ;; $15,030
- @lim dot green 8,40080 at=6.1,46000 ;; $40,080
--- @cap
# The second is never more than __@ti3* the first__
table Got the tax credit | At $5,010 each (2026) | Polar Inc. pays
- @c1 3 people | $15,030 | ((@c1x $15,030))
- @c2 10 people | ((@c2x=black $50,100)) | @c3 ((@c3x $40,080))
text @nst An employer __@ns2=yellow* never owes both__
--- @how
# How does the IRS know? __@ti4 Two forms__
[left 38]
image mailbox 1:1 w=470
[right]
list plain
- @fms __@fm2* Forms 1094-C and 1095-C__ // say __@fm3 who got an offer__
- @six The IRS has __@sx2 6 years__ // to ask for a payment
- @ltr Its first letter is __@lt2 a proposal__
- @ans Polar Inc. gets __@an2* at least 90 days__ // to answer it
```

Now say Polar does make an offer. There's [ti1] a second payment, for an offer that isn't good enough. That can happen in two ways. [una] The employee has to pay too much for it. [un2] Then it's [un4] not affordable. [min] Or the plan pays too little. [mv5] It has to pay at least [mv6] 60% of what medical care is expected to cost. [mi1] The law calls that [mi2] minimum value. [aff] So how much is [ta1] too much? [a1] For 2026, the limit is [a1b] 9.96% of [a1c] household income. [a2] And you look at the cheapest plan that covers [a2b] only the employee, without the family. [ben] Take Ben, a full-time cook. His household earns $40,000. [b1] 9.96% of that [b2] is [b2b] $3,984 a year, [b3] [b4] or [b4b] $332 a month. [b5] If Ben has to pay more than that, the offer [b5b] isn't affordable. [har] But how would Polar know what Ben's household earns? It doesn't have to. It can use [th1] something that it knows. [h1] It can take the wages on Ben's W-2. [h2] It can take his rate of pay. [h3] Or it can take the federal poverty line for one person. [h4] Each of these is called [h4b] a safe harbor. If Ben's share is low enough under any one of them, the offer [h5] counts as affordable. [who] So who does Polar pay for? [w1] With [w1b] no offer, [w1c] it paid for everyone full-time, minus 30. [w2] With [w2b] an offer that fails, [w2c] it pays only for the people who [wh2] got the tax credit. That's [tw1] fewer people. [cha] But the amount per person is higher, [ti2] $5,010 for 2026. [t3] If three people get the credit, that's $15,030. [lim] At eight people, it reaches $40,080, and there it stops, [t10] even if more people get the credit. [cap] That's because a company that made an offer never pays more than [ti3] it would for no offer at all. [c1] So for three people, Polar pays [c1x] the full amount. [c2] For ten, it would be [c2x] $50,100, [c3] but the limit comes in, and it pays [c3x] $40,080. [nst] And it [ns2] never owes both payments. [how] How would the IRS know? Every large employer files [ti4] two forms, [fms] [fm2] {1094-C|ten ninety-four C} and {1095-C|ten ninety-five C}, that [fm3] say who got an offer. [six] From then on, the IRS has [sx2] six years to ask for a payment. [ltr] The first letter only [lt2] proposes one, [ans] and Polar gets [an2] at least 90 days to answer.

## The credit that starts it (ptc)

```screen
# Who can get the __@ti1 premium tax credit__?
[left 38]
image barista 1:1 w=500 | @ada Ada
[right]
list ticks
- (v@q1) Buys coverage __@q1x* on an exchange__
- (v@q2) Has __@q2x no affordable offer__ // from an employer
- (v@q3) Has income from __@q3x* 100% to 400%__ // of the poverty line
text @own She is part-time, so her credit // __@ow2=yellow costs Polar Inc. nothing__
--- @adv
# Most people get it __@ti2 in advance__
svg h=560
<g data-at="adv" data-fx="fade"><picture name="government" x="190" y="360" width="320" height="310" /><picture name="insurance" x="1150" y="360" width="320" height="330" /></g>
<text x="190" y="424" text-anchor="middle">The government</text>
<text x="1150" y="424" text-anchor="middle">The insurer</text>
<road y="230" from="390" to="950" class="green" data-at="ins" />
<g data-at="ins"><text x="670" y="182" text-anchor="middle" hl="ins2">Ada's credit</text></g>
<g data-at="est"><text x="0" y="530" hl="est2">Based on what she expects to earn</text></g>
--- @f62
# At tax time, she __@ti3 checks it on Form 8962__
[left 38]
image tax-return 1:1 w=470
[right]
list plain
- @ref Too little? The credit is __@re2* refundable__, // so she gets the rest
- @mor Too much? From 2026, // she __@mo2=yellow* pays it all back__
- @pen No insurance at all? // __@pe2 No federal penalty__ since 2019
```

So what is this credit that starts it all? It's the [ti1] premium tax credit, and it helps people pay for their own coverage. [ada] Take Ada again. [q1] She buys hers [q1x] on an exchange. [q2] She's got [q2x] no affordable offer from an employer. [q3] And her household income is [q3x] at least 100% of the poverty line, and for 2026, no more than 400%. [own] Does her credit cost Polar anything? [ow2] No, because Ada works part-time. [adv] Most people don't wait for the credit. They get it [ti2] in advance. [ins] The government pays [ins2] straight to the insurer, [est] based on what Ada [est2] thinks she'll earn. [f62] Then she [ti3] checks it on Form 8962, with her tax return. [ref] If she got too little, she gets the rest, even if she owes no tax, because the credit is [re2] refundable. [mor] If she got too much, there used to be a limit on what she'd pay back. From 2026 on, [mo2] she pays back all of it. [pen] And if she'd bought no insurance at all? There's been [pe2] no federal penalty for that since 2019.

## A credit for small employers (small)

```screen
# There is __@ti1 a credit for employers__, too
[left 38]
image bakery 1:1 w=480
[right]
big @bak Bear Co. has __@ba2 13 FTEs__
list numbers
- @t1 __@t1x* Fewer than 25__ FTEs
- @t2 __@t2x Low average wages__
- @t3 Pays __@t3x* half the premiums__, or more
- @t4 Buys through __@t4x SHOP__
small @t4 Small Business Health Options Program
--- @thr
# Every FTE __@ti2 over 10__ makes it smaller
bridge h=400 $
- @b1 (start) Half of $30,000 // of premiums | ((@b1x 15000))
- @b2 3 FTEs over 10: // __@b2x 3/15 of it__ | ((@b2y -3000))
- @b3 (total) The credit | ((@b3x 12000))
--- @z25
# How the credit __@ti3 runs out__
[left 38]
image hourglass 1:1 w=470
[right]
list plain
- @z25 At __@z2 25 FTEs__, nothing is left
- @wag __@wa2 Higher wages__ cut it as well, // and the two cuts are __@wa3* added together__
- @tax A __@ta2 tax-exempt__ employer // starts at __@ta3* 35%__, not 50%
- @two It lasts only __@tw2 two years in a row__
```

The same law has [ti1] a credit for employers, too. Small ones. [bak] Bear Co. is a bakery with [ba2] 13 full-time equivalents. [t1] An employer needs [t1x] fewer than 25 of them, [t2] and [t2x] low average wages. [t3] It has to pay [t3x] at least half of the premiums, [t4] and buy the coverage through a government program [t4x] called {SHOP|shop}. [thr] Bear pays $30,000 of premiums. [b1] The credit starts at half of that, [b1x] $15,000. [b2] But each {FTE|F T E} [ti2] over ten takes a fifteenth away. Bear has three too many, so it [b2x] loses three fifteenths, or [b2y] $3,000, [b3] and gets [b3x] $12,000. [z25] [z2] At 25, [ti3] there's nothing left. [wag] [wa2] Higher wages cut the credit in the same way, and you [wa3] add the two cuts together. [tax] A [ta2] tax-exempt employer starts [ta3] at 35%. [two] And whoever takes it gets it for only [tw2] two years in a row.

## The whole count on one screen (recap)

```screen
# From hours to dollars
recap
- @r1 :calendar: Which year do you count? | __@z1* The year before__
- @r2 :clock: Who is full-time? | 30 hours a week, or __@z2* 130 a month__
- @r3 :users: And the part-timers? | Their hours, __@z3* divided by 120__
- @r4 :building-2: What makes an ALE? | __@z4* 50 or more__, on average
- @r5 :circle-slash: No offer | Everyone full-time, __@z5* minus 30__
- @r6 :badge-dollar-sign: An offer that fails | Only those __@z6* with the credit__
```

Here's the whole thing. [r1] You count [z1] the year before. [r2] Full-time means 30 hours a week, [z2] or 130 a month. [r3] For the part-timers, add up their hours, at most 120 each, and [z3] divide by 120. [r4] If the twelve months average [z4] 50 or more, it's a large employer. [r5] With no offer, it pays for everyone full-time, [z5] minus 30. [r6] With an offer that costs too much or pays too little, it pays only for the people [z6] with the credit, and never more than for no offer.

## Where to go next (outro)

[links] So when a small company tells you that it has 42 employees, ask about the hours of everybody else. [next] In the next video, a company wants to sell to a foreign government, and we'll see which payments are a crime.
