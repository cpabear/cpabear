---
number: 11.3
title: Accounting estimates 1: // three ways to test a guess
subtitle: Wait and see, check the work, or make your own
bear: crystal-ball
voice: Gillian
spoken: shine
links: Auditing Accounting Estimates: the chapter, practice questions, and simulations
---

## Nobody can look it up (hook)

```screen
# A number that __@wh1 nobody can look up yet__
[left 38]
image telescope 1:1 w=500
[right]
big @what An accounting estimate
list plain
- @wh2 It often depends on // __@wh3* what has not happened__
- @why The auditor still has to say // if it is __@wh4* reasonable__
--- @ford
# What will all the repairs cost?
logo ford
[left 34]
image car-repair 1:1 w=420
[right]
columns h=300 $
- (legend) green Warranties and recalls, in billions
- @f24 End of 2024 | ((@f24b=black $14.0))
- @f25 End of 2025 | ((@f25b $17.2))
text @net After __@net2 what suppliers will pay back__
small @ford Ford Motor Company, Form 10-K for 2025
--- @pwc
# Its auditor says that it was __@ok2* hard to test__
logo ford | @pwc pwc
[left 34]
image audit 1:1 w=420
[right]
big "...__@q1=line a high degree of auditor judgment,__ // __@q2=line subjectivity, and effort__..."
text @rig It did __@rig2=yellow not__ say that the number was wrong
small @pwc Form 10-K for 2025, the auditor's report on the part for // the United States, which is most of the $17.2 billion
--- @did
# So what did __@ti3 the auditor do__?
logo ford | pwc
cards h=230
- @did ![car-repair] How often cars come back ;; Next to __@di2 Ford's history__
- @did2 ![receipts] What a repair costs ;; Next to __@di3 Ford's history__
- @sp ![own-number] The model ;; With __@sp2* specialists__
```

An accounting estimate is [what] a number that [wh1] nobody can look up yet, because it often depends on [wh2] things that [wh3] haven't happened. [why] And the auditor still has to say if it's [wh4] reasonable. [ford] Take Ford. When it sells a car, it has to guess what the repairs will cost. [f24] At the end of 2024, its guess for warranties and recalls was [f24b] $14 billion. [f25] A year later, it was [f25b] $17.2 billion, [net] and that's after [net2] what its suppliers will pay back. [pwc] Its auditor, PwC, said that testing this took, quote, [q1] "a high degree of auditor judgment, [q2] subjectivity, and effort." It said that the work was [ok2] hard. [rig] It [rig2] didn't say that the number was wrong. [did] So what did [ti3] the auditor do? It compared how often cars come back [di2] with Ford's own history, [did2] and it did the same with what a repair [di3] costs. [sp] And it had [sp2] specialists look at the model. [title] In this video, we'll see [risk back] what makes a guess risky, and [events limits] [theirs ours] test one guess in three ways. Then we'll [together] put them side by side, and see [hard] what a riskier guess needs.

## How risky is this guess? (risk)

```screen
# 2,000 heaters are __@ti1 going to break__
[left 38]
image calm-terrace 1:1 w=500
[right]
table Bear Co., December 31 |
- @b1 Heaters under warranty | 100,000
- @b2 Will come back, at 2% | 2,000
- @b3 To fix each one | $250
- (total) @b4 Warranty reserve | ((@b4b $500,000))
text @tod Today, __@tod2=yellow all of them work__
--- @fac
# __@ti2 Three things__ make a guess risky
table The guess | Heater warranty | Private company shares
- @un Uncertainty | @un1 __@un1b Years of claims__ | @un2 __@un2b=yellow No market price__
- @co Complexity | @co1 __@co1b One line of math__ | @co2 __@co2b=yellow A long model__
- @su Subjectivity | @su1 __@su1b Two numbers__ | @su2 __@su2b=yellow Almost all of it__
- (total) @ir Inherent risk | @ira Lower | @irb __@irc=yellow* Higher__
--- @cr
# Two risks, __@ti3 one at a time__
buckets h=200
- @cr1 ![hourglass] Inherent risk
  - @cr1a __@cr1b* How hard__ is the guess?
- @cr2 ![open-gate] Control risk
  - @cr2a Would the company __@cr2b* catch a mistake__?
  - @cr2c Not tested: it is __@cr2d=yellow* at the maximum__
```

Bear Co. makes patio heaters, [b1] and 100,000 of them are out there, under a one-year warranty. [b2] It says that 2% are [ti1] going to break, [b3] and that each one will cost $250 to fix. [b4] So it records [b4b] $500,000. [tod] But today, [tod2] all of them work. There's no invoice, and nobody to confirm it with. [fac] So how risky is a guess like that? We look at [ti2] three things, and we'll compare it with shares in a private company. [un] First, can anyone measure it? Bear has [un1] [un1b] years of claims. The shares have [un2] [un2b] no market price. [co] Second, is it complicated? The heaters are [co1] [co1b] one line of math, and the shares need [co2] [co2b] a long model. [su] And third, how much of it is judgment? For the heaters, it's [su1] [su1b] two numbers. For the shares, it's [su2] [su2b] almost all of it. [ir] [ira] So the shares have [irb] more [irc] inherent risk. [cr] And we judge two risks, [ti3] one at a time. [cr1] [cr1a] Inherent risk is [cr1b] how hard the guess is. [cr2] [cr2a] Control risk is whether the company would [cr2b] catch a mistake. [cr2c] If we don't test the controls, that's [cr2d] at the maximum.

## Look back first (back)

```screen
# How did __@ti1 the old guesses__ turn out?
columns h=400 $
- (legend) gray What Bear Co. guessed
- (legend) green What it cost
- @y1 Year 1 | ((@y1a=black 430,000)) | ((@y1b 445,000))
- @y2 Year 2 | 460,000 | 450,000
- @y3 Year 3 | 480,000 | 490,000
text @rr It is called __@rr2* a retrospective review__
--- @two
# Not to __@tw0=yellow blame anybody__
cards h=230
- @g1 ![magnifier] Is it good at this? ;; __@g1b* Off by less than 4%__
- @g2 ![seesaw] Does it always lean one way? ;; __@g2b* Low, high, low__
```

Before we test this year's guess, we look back at [ti1] the old ones. [rr] That's called [rr2] a retrospective review. [y1] In Year 1, Bear guessed [y1a] $430,000, and the repairs cost [y1b] $445,000. [y2] In Year 2, it guessed a little too much, [y3] and in Year 3, a little too little. [two] This isn't to [tw0] blame anybody. We want to know two things. [g1] Is Bear good at this? It's always been [g1b] within 4%. [g2] And does it always miss the same way? [g2b] It doesn't. If it did, that could be a sign of bias.

## The first way: wait and see (events)

```screen
# __@ti0 Three ways__ to test a guess
cards h=230
- @v1 ![heater-repair] __@v1b* See what happened__
- @v2 ![heater-parts] __@v2b* Check their work__
- @v3 ![own-number] __@v3b* Make our own number__
text @both The AICPA and the PCAOB __@both2* have the same three__
--- @one
# The first way: __@ti1 see what happened__
[left 38]
image heater-repair 1:1 w=500
[right]
list plain
- @o1 Look at __@o1b* the claims that came in__
- @o2 It works when __@o2b* the answer comes // before our report__
small @o3 The PCAOB: events after the measurement date
--- @tl
# Claims come in __@ti2 before our report__
timeline -0.6..3.1 pad=0
- @tl year gray -0.6..0
- @tl year gray 0..1 January
- @tl year gray 1..2 February
- @tl year gray 2..3.1 March
- @ye 0 w=300 __@ye2 December 31__ ;; The guess
- @rep 2.5 w=300 __@rep2 March 15__ ;; Our report
- @win span green 0..2.5 What we still get to see
table By the end of February | Claims | Cost
- @nor @nor A fifth of 2,000 | @nor2 400 | @nor2 $100,000
- @now What came in | @now ((@no2 410)) | @now ((@no3 $102,500))
--- @math
# So __@ti3 where is it heading__?
eq @m1 $102,500 | @m2 __@m2b × 5__ | @m3 = [g:**$512,500**]
svg h=230
<text data-at="m4" x="0" y="146">See what happened</text><path class="gr" data-at="m4" d="M620 134H1540" />
<path data-at="m4" d="M1014 70V200" stroke="var(--text)" stroke-width="4" /><text data-at="m4" x="1014" y="44" text-anchor="middle" font-weight="500">Bear Co.: $500,000</text>
<g data-at="m4"><circle cx="1179" cy="134" r="15" fill="var(--green)" /><text x="1179" y="196" text-anchor="middle" hl="m5">$512,500</text></g>
note @real These claims are not a guess ;; They __@real2* really happened__
```

There are [ti0] three ways to test a guess. [v1] We can [v1b] see what happened, [v2] we can [v2b] check management's work, [v3] or we can [v3b] make our own number. [both] The AICPA and the PCAOB [both2] have the same three. [one] So first, wait, and [ti1] see what happened. [o1] We look at [o1b] the claims that came in after year-end. [o2] It works when [o2b] the answer comes before our report. [o3] The PCAOB calls those events after the measurement date. [tl] Bear's guess is for [ye] [ye2] December 31, [rep] and our report is dated [rep2] March 15. [win] So we get to see the claims that come in [ti2] before our report. Bear's records show that a fifth of a year's claims are usually in by the end of February. [nor] A fifth of 2,000 [nor2] is 400. [now] This time, it was [no2] 410, and they cost [no3] $102,500. [math] So [ti3] where is this heading? [m1] If that's a fifth, [m2] then we multiply by [m2b] five, [m3] and it's about $512,500. [m4] Next to Bear's $500,000, that's [m5] close. [real] And these claims aren't a guess. They [real2] really happened.

## Does it tell you about year-end? (limits)

```screen
# What does it say about __@ti1* December 31__?
table What happened later | Does it help?
- @a1 Old goods at $8 sell for $9 | @a1b __@a1c Yes__
- @a2 A lawsuit is settled | @a2b __@a2c Yes__
- @a3 Two months of a five-year warranty | @a3b __@a3c=yellow Very little__
- @a4 The price of some shares falls | @a4b __@a4c=yellow No__
--- @cust
# A customer that owes __@ow $80,000__ __@ti2 goes bankrupt__
buckets h=190
- @k1 ![burned] A fire in January
  - @k1a It was __@k1b* paying on time__
  - @k1c The guess at year-end __@k1d was fine__
  - @k1e The notes __@k1f may have to say so__
- @k2 ![coins-down] Sliding all year
  - @k2a It was __@k2b* already failing__
  - @k2c The guess at year-end __@k2d=yellow was too low__
```

But what happens later only helps if it tells you about [ti1] December 31. [a1] Say that some old goods were written down to $8, and they sell in January for $9. [a1b] [a1c] That helps. [a2] So does [a2b] [a2c] a lawsuit that's settled before our report. [a3] With a five-year warranty, two months of claims [a3b] tell you [a3c] very little. [a4] And if you own shares at fair value, and the price falls in February, [a4b] that [a4c] doesn't help at all. It's a new price, on a new day. [cust] Now change one fact. A customer that owes Bear [ow] $80,000 [ti2] goes bankrupt in February. Was the allowance too low at year-end? [k1] Say that a fire destroyed its only plant in January, [k1a] and until then, it was [k1b] paying on time. [k1c] Then the guess at year-end [k1d] was fine. The fire is new, [k1e] though Bear [k1f] may have to tell readers about it. [k2] But if the customer had been sliding all year, [k2a] it was [k2b] already failing at December 31, [k2c] and the allowance [k2d] was too low.

## The second way: check the work (theirs)

```screen
# The second way: __@ti1 check their work__
[left 38]
image heater-parts 1:1 w=500
[right]
list plain
- @o1 Look at __@o1b* how management got there__
- @o2 It works when __@o2b* there are // good records__ to check
small @o3 The PCAOB: testing the company's process
--- @apart
# Take the guess apart, and __@ti2 test each piece__
svg h=480
<g style="font-size:66px;font-weight:500"><text data-at="n1" x="170" y="62" text-anchor="middle">100,000</text><text data-at="n2" x="560" y="62" text-anchor="middle">2%</text><text data-at="n3" x="900" y="62" text-anchor="middle">$250</text><text data-at="n4" x="1370" y="62" text-anchor="middle">$500,000</text></g>
<text class="ax" data-at="n2" style="font-size:52px" x="390" y="56" text-anchor="middle">×</text><text class="ax" data-at="n3" style="font-size:52px" x="720" y="56" text-anchor="middle">×</text><text class="ax" data-at="n4" style="font-size:52px" x="1110" y="56" text-anchor="middle">=</text>
<text data-at="n1" x="170" y="122" text-anchor="middle">heaters</text><text data-at="n2" x="560" y="122" text-anchor="middle">come back</text><text data-at="n3" x="900" y="122" text-anchor="middle">to fix one</text><text data-at="n4" x="1370" y="122" text-anchor="middle">reserve</text>
<g data-at="t1"><path d="M10 160V176H330V160" fill="none" stroke="var(--text)" stroke-width="3" /><text x="170" y="232" text-anchor="middle" font-weight="500" hl="t1b">Data</text><text class="ax" x="170" y="284" text-anchor="middle">Sales records</text></g>
<g data-at="as"><path d="M450 160V176H1010V160" fill="none" stroke="var(--text)" stroke-width="3" /><text x="730" y="232" text-anchor="middle" font-weight="500" hl="as2*">Assumptions</text><text class="ax" x="730" y="284" text-anchor="middle">Based on what?</text></g>
<g data-at="t4"><path d="M1170 160V176H1570V160" fill="none" stroke="var(--text)" stroke-width="3" /><text x="1370" y="232" text-anchor="middle" font-weight="500" hl="t4b">Math</text><text class="ax" x="1370" y="284" text-anchor="middle">Do it again</text></g>
<g data-at="t3"><path d="M10 356V372H1570V356" fill="none" stroke="var(--text)" stroke-width="3" /><text x="380" y="438" text-anchor="end" font-weight="500" hl="t3b">Method</text><text class="ax" x="410" y="438">Does GAAP allow it? Is it the same as last year?</text></g>
--- @rate
# The math is right, but is __@ti3 2%__ a good guess?
columns h=420 %
- @c1 Came back, Year 1 | 1.9%
- @c2 Year 2 | 2.1%
- @c3 Year 3 | 2.0%
- @c4 green Bear Co.'s guess | ((@c5 2.0%))
--- @same
# What if it __@ti4=yellow has a new part__?
[left 38]
image two-burners 1:1 w=500
[right]
big @s1 Say that a cheaper burner came in July
list plain
- @s2 The old claims are __@s2b=yellow about another heater__
- @s3 So look at __@s3b* the claims since July__
- @s4 Or __@s4b* tests of the new part__
```

The second way is to [ti1] check management's work. [o1] We look at [o1b] how it got to the number, [o2] and it works when [o2b] there are good records to check. [o3] The PCAOB calls that testing the company's process. [apart] So take the guess apart. [n1] It's 100,000 heaters, [n2] times 2%, [n3] times $250, [n4] and that's $500,000. Now [ti2] test each piece. [t1] The number of heaters is [t1b] data, so we check it against the sales records. [as] The 2% and the $250 are [as2] assumptions, so we ask what they're based on. [t4] We do [t4b] the math again. [t3] And we look at [t3b] the method. Does GAAP allow it, and is it the one that Bear used last year? [rate] The math can be right, and the guess still wrong, because math doesn't test an assumption. So is [ti3] 2% a good guess? We count the old claims ourselves. [c1] It was 1.9%, [c2] then 2.1%, [c3] then 2%. [c4] So 2% [c5] looks fair. PwC did the same for Ford. [same] But what if Bear's heater [ti4] has a new part? [s1] Say that it switched to a cheaper burner in July. [s2] Then the old claims are [s2b] about another heater, and 2% could be far too low. [s3] So we'd look at [s3b] the claims since July, [s4] or [s4b] tests of the new part. Bear's burner didn't change, so its history still counts.

## The third way: make our own (ours)

```screen
# The third way: __@ti1 make our own number__
[left 38]
image own-number 1:1 w=500
[right]
list plain
- @o1 Look at __@o1b* our own evidence__
- @o2 It works when __@o2b* we can find some // outside the company__
small @o3 The AICPA: the auditor's point estimate or range // The PCAOB: an independent expectation
--- @tab
# Bear Co.'s model, with __@ti2 our own prices__
table | Low | High
- @r1 Heaters that come back | 2,000 | 2,000
- @r2 To fix each one | __@r2b $240__ | __@r2c $265__
- (total) @r3 Our range | ((@r3b $480,000)) | ((@r3c $530,000))
text @mod Or build __@mod2 a model of our own__
--- @wide
# How wide can __@ti3 a range__ be?
svg h=400
<path data-at="w2" d="M375 40V340" stroke="var(--text)" stroke-width="4" /><text data-at="w2" x="375" y="22" text-anchor="middle" font-weight="500">Bear Co.: $500,000</text>
<bar data-at="w1" x="360" y="80" width="38" height="64" class="green" /><text data-at="w1" x="430" y="124" hl="w1b">$480,000 to $530,000</text>
<bar data-at="w3" x="75" y="230" width="1425" height="64" class="gray" /><text data-at="w3" x="430" y="350" hl="w4=yellow">$100,000 to $2,000,000: any guess would pass</text>
text @w5 Keep only the amounts that __@w6* the evidence supports__
```

The third way is to [ti1] make our own number, and then compare. [o1] We look at [o1b] our own evidence, [o2] so it works when [o2b] we can find some outside the company. [o3] The AICPA calls that a point estimate or a range, and the PCAOB, an independent expectation. [tab] We can use Bear's model, with [ti2] our own prices. [r1] Say that we agree with the 2,000 heaters. [r2] But we ask other repair shops what they charge, and it's anywhere from [r2b] $240 [r2c] to $265. [r3] So our range is [r3b] $480,000 [r3c] to $530,000. [mod] Or we could build [mod2] a model of our own. [wide] So how wide can [ti3] a range be? [w1] Here's [w1b] ours, [w2] and Bear's number is inside it. [w3] Now make it $100,000 to $2 million. [w4] Any guess would pass, so it tells us nothing. [w5] A range can only have amounts that [w6] the evidence supports.

## Three answers, side by side (together)

```screen
# Do the three __@ti1 agree__?
svg h=500
<path data-at="g0" d="M1014 70V440" stroke="var(--text)" stroke-width="4" /><text data-at="g0" x="1014" y="44" text-anchor="middle" font-weight="500">Bear Co.: $500,000</text>
<g data-at="g1"><text x="0" y="146">See what happened</text><circle cx="1179" cy="134" r="15" fill="var(--green)" /><text x="1215" y="148" hl="g1b">$512,500</text></g>
<g data-at="g2"><text x="0" y="266">Check their work</text><circle cx="1014" cy="254" r="15" fill="var(--green)" /><text x="1050" y="268" hl="g2b">The pieces hold up</text></g>
<g data-at="g3"><text x="0" y="386">Make our own</text><bar x="751" y="344" width="657" height="60" class="green" /><text x="751" y="456" text-anchor="middle">$480,000</text><text x="1408" y="456" text-anchor="middle">$530,000</text></g>
--- @con
# Not __@ti2=yellow right__, but __@ti3* reasonable__
[left 38]
image report 1:1 w=460
[right]
list plain
- @e0 We agree with the __@e0b $500,000__
- @e1 One way __@e1b* can be enough__
- @e2 More risk often needs __@e2b* more than one__
--- @mil
# What if the evidence __@ti4=yellow disagrees__?
[left 34]
image oil-pump 1:1 w=420
[right]
big Miller Energy, oil and gas in Alaska
text @ml1 What it paid: __@ml1b less than $5 million__
svg h=60
<bar data-at="ml1" x="0" y="4" width="9" height="50" class="green" />
text @ml2 What it reported: __@ml2b=yellow about $500 million__
svg h=60
<bar data-at="ml2" x="0" y="4" width="900" height="50" class="gray" />
small @mil SEC, press release 2017-142, August 15, 2017
--- @kp
# The price __@ti5=yellow did not fit the guess__
logo kpmg
[left 38]
image review-talk 1:1 w=500
[right]
big The auditor of Miller Energy
list plain
- @kp1 The SEC found that the values were // __@kp2=line "grossly overstated"__
- @kp3 KPMG paid __@kp5 more than $6.2 million__ // to settle, __@kp4 without admitting or denying__ it
text @les So __@les2* get an answer__ before you agree
small @kp SEC, press release 2017-142, August 15, 2017
```

So do the three [ti1] agree? [g0] Bear says $500,000. [g1] The claims are heading for [g1b] $512,500. [g2] When we took Bear's number apart, [g2b] the pieces held up. [g3] And our own range has Bear's number inside it. [con] We don't say that Bear's number is [ti2] right, because nobody can know that yet. We say that it's [ti3] reasonable, [e0] so we agree with [e0b] the $500,000. [e1] And we didn't have to do all three. One [e1b] can be enough. [e2] When there's more risk, we'd often use [e2b] more than one. [mil] But what if the evidence [ti4] disagrees? Miller Energy bought some oil and gas properties [ml1] for [ml1b] less than $5 million, and then reported them [ml2] at [ml2b] about half a billion. [kp] Its auditor, {KPMG|K P M G}, signed off. [kp1] The SEC found that the values were, quote, [kp2] "grossly overstated." [kp3] In 2017, {KPMG|K P M G} paid [kp5] more than $6.2 million to settle, [kp4] without admitting or denying the findings. A bargain can happen. But when the price [ti5] doesn't fit the guess, [les] [les2] get an answer before you agree.

## What a riskier guess needs (hard)

```screen
# Some guesses are __@ti1* significant risks__
cards h=220
- @s1 ![checklist] The controls ;; __@s1b* Understand them__, either way
- @s2 ![calendar] If we rely on them ;; __@s2b* Test them this year__
- @s3 ![search] If we don't ;; __@s3b* Test the details__, too
--- @det
# What does it mean to __@ti2 test the details__?
table The private company's shares | Is it a test of details?
- @p1 The value, next to last year's | @p1b __@p1c=yellow* No__
- @p2 The forecast, next to approved budgets | @p2b __@p2c Yes__
- @p3 The discount rate, next to similar companies | @p3b __@p3c Yes__
- @p4 The math of the model, done again | @p4b __@p4c Yes__
```

Now go back to the shares in the private company. A guess like that can be [ti1] a significant risk, and that asks more of us. [s1] We have to [s1b] understand the controls over it, even if we won't rely on them. [s2] If we will, we have to [s2b] test them this year, because last year's tests aren't enough. [s3] And if we won't, we have to [s3b] test the details. [det] So what is [ti2] a test of details for those shares? [p1] Comparing the value with last year's [p1b] [p1c] isn't one. That's an analytical procedure, and it isn't enough by itself. [p2] So we check the company's forecast against [p2b] [p2c] the budgets that its board approved, [p3] and the discount rate against [p3b] [p3c] similar companies. [p4] And we do [p4b] [p4c] the math of the model again.

## All of it on one screen (recap)

```screen
# A guess __@ti1 can be tested__
recap
- @x1 :gauge: How risky is it? | Uncertainty, complexity, and __@z1* judgment__
- @x2 :history: Look back | __@z2* Good at it__, or always off the same way?
- @x3 :calendar-days: See what happened | If it tells you about __@z3* year-end__
- @x4 :wrench: Check their work | Data, method, math, and __@z4* assumptions__
- @x5 :calculator: Make our own | One amount, or __@z5* a narrow range__
- @x6 :triangle-alert: A significant risk | Controls, __@z6* and the details__
```

So a guess [ti1] can be tested. [x1] Ask how risky it is: the uncertainty, the complexity, and [z1] the judgment. [x2] Look back, and see if the company is [z2] good at it. [x3] Then see what happened, if it tells you about [z3] year-end. [x4] Or check their work: the data, the method, the math, and above all [z4] the assumptions. [x5] Or make your own number, or [z5] a narrow range. [x6] And if it's a significant risk, look at the controls, [z6] and test the details.

## Where to go next (outro)

[links] So when you see a guess, ask how you'd test it. [next] In the next video, we'll see what to do when an estimate falls outside our range, and when every guess leans the same way.
