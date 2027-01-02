---
number: 15.5
title: Attestation: // examine it or review it
subtitle: A CPA can report on far more than financial statements
bear: scale
voice: Reece
spoken: shine
links: Attestation Engagements: the chapter, practice questions, and simulations
---

## Reporting on almost anything (hook)

```screen
# A CPA can report on __@ti1 almost anything__
cards h=260
- @a1 ![power-plant] __@a1+0.3 Greenhouse gases__ ;; How much a company puts out
- @a2 ![telescope] __@a2+0.3 A forecast__ ;; What it expects next year
- @a3 ![contract] __@a3+0.3 A loan agreement__ ;; Whether it kept its promises
text @att When a CPA reports on something like that, it is __@at2* attestation__
--- @scl
# The same scale, __@ti2 for everything else__
svg h=620
<text class="ax" x="0" y="262">Assurance</text>
<path class="gr" d="M0 290H1580" />
<text x="520" y="262" text-anchor="middle" font-weight="500" data-at="scl">None</text>
<column x="835" y="180" width="250" height="110" class="green" data-at="scl+0.3" />
<text x="960" y="152" text-anchor="middle" font-weight="500" data-at="scl+0.3" hl="lim">Limited</text>
<column x="1275" y="60" width="250" height="230" class="green" data-at="scl+0.6" />
<text x="1400" y="32" text-anchor="middle" font-weight="500" data-at="scl+0.6" hl="rea">Reasonable</text>
<text class="ax" x="0" y="366">On financial</text>
<text class="ax" x="0" y="420">statements</text>
<text x="520" y="366" text-anchor="middle" data-at="scl">Preparation</text>
<text x="520" y="420" text-anchor="middle" data-at="scl">Compilation</text>
<text x="960" y="366" text-anchor="middle" data-at="fsr">Review</text>
<text x="1400" y="366" text-anchor="middle" data-at="fsa">Audit</text>
<path class="gr" d="M0 466H1580" stroke-dasharray="6 10" />
<text class="ax" x="0" y="534">On almost</text>
<text class="ax" x="0" y="588">anything else</text>
<text x="960" y="534" text-anchor="middle" data-at="rev" hl="rev+0.3*">Review</text>
<text x="1400" y="534" text-anchor="middle" data-at="exa" hl="exa+0.3*">Examination</text>
--- @goo
# Google's parent paid for __@g1r a review__
[left 38]
image windmills 1:1 w=440
[right]
logo google | @eyy ey
text @g1 Its environmental numbers for 2025
text @g2 "...we are __@g2q=line not aware of any material__ // __@g2r=line modifications__ that should be made..."
small EY, Independent Accountants' Review Report, // June 22, 2026
--- @spe
# And it paid for __@g3r an examination__
[left 38]
image bond 1:1 w=440
[right]
logo google | ey
text @g3 How it spent $5.7 billion // that it raised with bonds
text @g4 "In our opinion, management's assertion... // is __@g4q=line fairly stated__, in all material respects."
small Rounded, from EY, Report of // Independent Accountants, August 9, 2022
```

A CPA can report on [ti1] almost anything, as long as it can be measured. [a1] How much greenhouse gas a company puts out. [a2] What it expects to earn next year. [a3] Whether it kept its promises to a bank. [att] When a CPA reports on something like that, it's called [at2] attestation. [scl] And it uses the same scale that you know from financial statements. [fsa] An audit gives [rea] reasonable assurance, [fsr] and a review gives [lim] limited assurance. [ti2] For everything else, [exa] the job with reasonable assurance is called an examination, [rev] and the one with limited assurance is still a review. [goo] Alphabet, Google's parent, has paid for both. [g1] For its environmental numbers, it gets [g1r] a review. [eyy] Its CPA firm, {EY|E Y}, [g2] says that it's [g2q] "not aware of any material [g2r] modifications that should be made." That's limited assurance. [spe] But in 2022, Alphabet made a claim about money. [g3] It said that it had spent $5.7 billion, raised with bonds, the way it had promised. For that, it got [g3r] an examination. [g4] And in {EY|E Y}'s opinion, the claim is [g4q] "fairly stated." [title] In this video, we'll do one of these jobs. We'll see [claim] what a CPA can say yes to, [parts] what goes into the report, [exam] and what an examination and [rvw] a review say. Then come [never] three things that nobody may review, and [ahead] numbers about the future, and [asif] about a past that didn't happen.

## A claim we can measure (claim)

```screen
# Bear Co. says that it __@ti1 cut its emissions__
[left 38]
image factory 1:1 w=460
[right]
stack max=12400 Year 1, tons of greenhouse gases
- @y1 gray 12400 __@y1+0.3 12,400__
stack max=12400 Year 2
- @y2 green 11100 __@y2+0.3 11,100__
- @cut (hatch) 1300 ((@cut2 1,300 less))
text @ask Its board wants // __@as2 an independent report__ on that
--- @say
# We need something __@ti2 to measure against__
[left 38]
image measuring 1:1 w=500
[right]
big Can we report on this?
list
- (x@n1) @s1 "We __@n1+0.2=yellow care about the planet"__
- (v@n2) @s2 "We emitted 11,100 tons, // __@n2+0.2* measured the way Note 1 says"__
--- @cri
# __@ti3 The criteria__ have to be __@sui* suitable__, and available
list numbers
- @c1 __@c1+0.2 Relevant__ ;; They fit the subject
- @c2 __@c2+0.2 Objective__ ;; They do not lean one way
- @c3 __@c3+0.2 Measurable__ ;; Two people get about the same answer
- @c4 __@c4+0.2 Complete__ ;; Nothing that matters is left out
- @c5 __@c5+0.2 Available__ ;; __@c6 The reader can see them__, too
--- @few
# Who can __@ti4 use our report__?
buckets h=190
- @v1 ![laptop] The criteria are __@v1+0.6 public__
  - @v2 __@v2a Anybody can use it__
- @v3 ![locked-files] Only __@v3+0.6 a few people__ have them
  - @v4 An alert __@v4a* restricts it to them__
```

Bear Co. runs a factory, and its website says that it [ti1] cut its greenhouse gases. [y1] It went from 12,400 tons in Year 1 [y2] to 11,100 in Year 2. [cut] That's [cut2] 1,300 less. [ask] Its board wants somebody [as2] independent to report on that, and it asks us. We're its CPA firm. [say] So can we take this job? Only if there's something to [ti2] measure against. [s1] If Bear says, "We care about the planet," there's nothing to check, [n1] so no. [s2] But if it says, "We emitted 11,100 tons, measured the way that Note 1 says," [n2] then we can. [cri] The rules in Note 1 are [ti3] the criteria, and we have to make sure that they're [sui] suitable. [c1] That means they're relevant to the subject. [c2] They're objective, so they don't lean toward the answer that Bear wants. [c3] They're measurable, so you and I would get about the same number. [c4] And they're complete. [c5] They also have to be available, which means that [c6] the reader can see them, too. [few] That decides who can [ti4] use our report. [v1] Bear's criteria are on its website, [v2] so [v2a] anybody can use it. [v3] But what if the criteria were in a private contract? [v4] Then our report would have an alert that [v4a] restricts it to the people who have them.

## Three parts, and one claim (parts)

```screen
# Every one of these jobs has __@ti1 three parts__
cards h=260
- @p1 ![power-plant] __@p1+0.3 Subject matter__ ;; The schedule
- @p2 ![checklist] __@p2+0.3 Criteria__ ;; Note 1
- @p3 ![boss] __@p3+0.3 Responsible party__ ;; Management
text @ind We are __@in2* independent of management__
--- @who
# Who __@ti2 measured the emissions__?
buckets h=190
- @m1 ![bookkeeper] __@m1+0.3 Bear Co. did__
  - @m2 We ask for its __@m2a assertion__: // "We followed Note 1"
  - @m5 If it won't put that in writing, // __@m5a=yellow we withdraw__
- @m3 ![measuring] __@m3+0.3 We did__
  - @m4 A direct examination, with __@m4a no assertion__
```

Every one of these jobs has [ti1] three parts. [p1] First, the subject matter, which is what we report on. Here, it's a schedule of Bear's emissions. [p2] Then the criteria, in Note 1. [p3] And somebody has to be responsible for that schedule. That's Bear's management, not us. [ind] And we have to be [in2] independent of it, in an examination and in a review. [who] There's one more piece, and it depends on who [ti2] measured the emissions. [m1] Usually, the company did. [m2] So we ask management for a written [m2a] assertion, which is just a claim: this schedule follows Note 1. [m5] If it won't put that in writing, [m5a] we withdraw. [m3] But a company can also hire us to do the measuring ourselves. [m4] That's called a direct examination, and it needs [m4a] no assertion.

## What an examination says (exam)

```screen
# The first lines name __@ti1 all three parts__
[left 60]
doc Independent Accountant's Report
- @d1 We have __@d1a=line examined__ the accompanying
- @d1+0.1 __@d1b=line schedule of greenhouse gas emissions__
- @d1+0.2 of Bear Co. ... Bear Co.'s __@d2=line management__
- @d1+0.3 __@d2b=line is responsible__ for presenting the
- @d1+0.4 schedule... in accordance with the
- @d1+0.5 __@d3=line criteria set forth in Note 1__.
[right]
note @std The AICPA's SSAEs ;; __@st2 Statements on Standards // for Attestation // Engagements__
note @t0 In the title ;; __@t1* "Independent"__
--- @opi
# The last lines give __@ti2 an opinion__
[left 60]
doc Independent Accountant's Report
- @o1 __@o1a=line In our opinion__, the schedule of
- @o1+0.1 greenhouse gas emissions of
- @o1+0.2 Bear Co. ... is presented
- @o1+0.3 __@o2=line in accordance with__ the __@o3=line criteria__
- @o1+0.4 set forth in Note 1, __@o4=line in all__
- @o1+0.5 __@o5=line material respects__.
[right]
note @sm In place of GAAP ;; __@sm2 Note 1__
note @alt Or on the claim ;; "...management's // assertion... is // __@al2* fairly stated"__
--- @bad
# What if the number is __@ti3 wrong__?
[left 38]
image missed-meter 1:1 w=500
[right]
big Bear Co. left out a building
list plain
- @b1 The opinion is __@b1a=yellow qualified__ or __@b1b=yellow adverse__
- @b2 It is about __@b2a* the schedule itself__, // not about the claim
--- @ltd
# It is __@ti4 the same as in an audit__
table What goes wrong | Our opinion
- @e1 The schedule is // __@e1a materially wrong__ | __@e1b=yellow Qualified or adverse__
- @e2 We cannot get // __@e2a the evidence__ | __@e2b=yellow* Qualified, or a disclaimer__
```

Let's say that Bear wants an examination. We do about as much work as in an audit. [std] We follow the AICPA's standards for attestation, [st2] which are called the SSAEs. And in April, we write the report. [t0] The title says [t1] "independent." [d1] And the first lines name [ti1] all three parts. We've [d1a] examined [d1b] the schedule. [d2] Management [d2b] is responsible for it. [d3] And the criteria are in Note 1. [opi] Then, at the end, comes [ti2] our opinion. [o1] [o1a] In our opinion, the schedule is presented [o2] in accordance with [o3] the criteria, [o4] in all [o5] material respects. If you've read an auditor's opinion, you know this sentence. [sm] It just has a schedule where the statements were, and [sm2] Note 1 where GAAP was. [alt] We could also give our opinion on the claim, and say that management's assertion is [al2] fairly stated. [bad] But what if the schedule is [ti3] wrong? Say that Bear left out one of its buildings, and it's material. [b1] Then our opinion is [b1a] qualified, or [b1b] adverse. [b2] And it has to be about [b2a] the schedule itself, because we can't call a wrong claim fair. [ltd] So this is [ti4] the same as in an audit. [e1] If it's [e1a] materially wrong, our opinion is [e1b] qualified, or adverse if it's wrong all through. [e2] And if we can't get [e2a] the evidence that we need, it's [e2b] qualified, or we disclaim an opinion.

## What a review says (rvw)

```screen
# A review costs less, and __@ti1 it says less__
table | Examination | Review
- @r1 It works like | An audit | __@r1a A review of statements__
- @r2 We mostly | Test the numbers | __@r2a Ask and compare__
- @r3 Assurance | __@r3a Reasonable__ | __@r3b Limited__
- @r4 It says | __@r4a "In our opinion"__ | __@r4b* "Not aware of"__
--- @rvr
# Two rules for __@ti3 an attestation review__
[left 38]
image report 1:1 w=460
[right]
list plain
- @ra __@ra2* Assertion-based only__: // no direct review
- @rb The report includes an // __@rb2 informative summary__ of our work
- @rc If it is materially wrong: // __@rc2=yellow qualified or adverse__
--- @rd
# The board has __@ti2 a choice__
[left 38]
image board 1:1 w=480
[right]
big Which one should Bear Co. pay for?
list plain
- @x1 For its own use, // __@x1a a review may be enough__
- @x2 If an investor will rely on it, // __@x2a* an examination says more__
```

What if the board wants to spend less? Then it can ask for a review, and [ti1] the report will say less. [r1] It works like [r1a] a review of financial statements. [r2] We mostly [r2a] ask questions, and compare numbers. [r3] So instead of [r3a] reasonable assurance, the board gets [r3b] limited assurance. [r4] And there's no opinion. Instead of [r4a] "in our opinion," the report says that we're [r4b] not aware of any material modifications that should be made to the schedule. [rvr] Keep two extra rules in mind for [ti3] an attestation review. [ra] First, it's [ra2] assertion-based only, so there's no direct review; management has to measure the schedule and provide an assertion. [rb] Second, the report includes an [rb2] informative summary of the work we performed, [rc] and for material misstatements that aren't corrected, it allows a [rc2] qualified or adverse conclusion. [rd] It's the board's [ti2] choice. [x1] If it just wants some comfort for itself, [x1a] a review might be enough. [x2] If a big investor is going to rely on that number, [x2a] an examination says more. For most subjects, we can do either one. But not for all of them.

## Three things nobody can review (never)

```screen
# Three things we can __@ti1=yellow never review__
cards h=220
- @n3 ![telescope] __@n3+0.3=yellow The future__ ;; Forecasts and projections
- @n4 ![cabinet-guard] __@n4+0.3=yellow The controls__ ;; A company's internal control
- @n5 ![gavel] __@n5+0.3=yellow The rules__ ;; Compliance with laws and contracts
text @can We can still __@cn1* examine__ them, or do __@cn2* agreed-upon procedures__
text @mor The future has __@mr1* one more choice__, too
--- @soc
# That is why __@so1 a SOC report__ is an examination
[left 38]
image servers 1:1 w=440
[right]
big System and Organization Controls
list plain
- @so2 It is about __@so3 the controls__ // of a service company
- @so4 So SOC 1 and SOC 2 are __@so5* examinations__
--- @trap
# Watch for words that __@ti2=yellow can't go together__
[left 38]
image strike-line 1:1 w=480
[right]
big @trap+0.5 "Limited assurance on // internal control"
text @lk Limited assurance __@lk2 means a review__
text @lk3 And internal control __@lk4=yellow* cannot be reviewed__
```

Here's what the exam likes to ask. There are three things that we can [ti1] never review. [n3] The first is the future, so that's forecasts and projections. [n4] The second is the controls. [n5] And the third is the rules, which means whether a company complied with a law, or with a contract. [can] For those three, we can do [cn1] an examination. Or we can do [cn2] agreed-upon procedures, a job with no assurance at all, where we only report facts. [mor] The future has [mr1] one more choice, too, and that's coming up. [soc] That's why [so1] a SOC report is never a review. [so2] It's about [so3] the controls of a service company, like one that runs other companies' payroll. [so4] So SOC 1 and SOC 2 are both [so5] examinations. [trap] So on the exam, watch for words that [ti2] can't go together, like "limited assurance on internal control." [lk] Limited assurance [lk2] means a review, [lk3] and internal control [lk4] can't be reviewed.

## What Bear expects, and what if (ahead)

```screen
# __@ti1 A forecast__ is what Bear Co. expects
chart h=440 x=1..5 y=0..10:5 $ xt="1 Year 1, 2 Year 2, 3 Year 3, 4 Year 4, 5 Year 5"
- @past line gray 1,5 2,5.4 at=1.3,3.2 ;; Actual sales, in millions
- @fc line dark 2,5.4 3,5.8 4,6.2 5,6.6 dash=1 at=4.3,3.6 ;; Forecast
- @pj line green 2,5.4 3,6.6 4,7.8 5,9 dash=1 at=3,8.8 ;; Projection
--- @hyp
# A projection asks __@ti5 "what if"__?
[left 38]
image what-if 1:1 w=500
[right]
big What if Bear Co. builds // a second factory?
list plain
- @nob __@nb2 Nobody has decided__ that yet
- @hy1 It is __@hy2* a hypothetical assumption__
--- @use
# So who can __@us2 use them__?
table | Forecast | Projection
- @u1 What it shows | __@u1a What it expects__ | __@u1b A "what if"__
- @u2 Who can use it | __@u2a* Anybody__ | Bear Co., and people who // __@u4a* deal with it directly__
- @u5 Can we review it? | __@u5a=yellow No__ | __@u5a+0.3=yellow No__
--- @fop
# Our opinion __@ti3 does not promise__ the numbers
[left 38]
image stamp 1:1 w=440
[right]
big We examined the forecast
list
- (v@f1) @f1 It is __@f1a presented__ the right way
- (v@f2) @f2 The assumptions are // __@f2a a reasonable basis__ for it
- (x@f3) @f3 __@f3a=yellow* It will come true__
--- @cav
# Our report __@ti6 says that, too__
[left 60]
doc Independent Accountant's Report
- @j1 There will __@j1a=line usually be differences__
- @j1+0.1 between the forecasted and actual
- @j1+0.2 results, because events and
- @j1+0.3 circumstances frequently do not
- @j1+0.4 occur as expected, and those
- @j1+0.5 differences __@j2=line may be material__.
[right]
note @j3 And after our date? ;; We do not have to // __@j4* update it__
--- @cmp
# Or we can __@ti4 compile it__, with no assurance
table A compilation of a forecast | 
- @k1 Whose rules? | __@k1a SSARS__, so it is not attestation
- @k2 Do we have to be independent? | __@k2a No__. If we are not, we say so
- @k3 The report adds | The results __@k3a may not be achieved__
- @k4 No list of assumptions? | __@k4a=yellow* No report__
```

Now, the future. There are two ways to put numbers on it. [past] Here are Bear's sales so far, in millions. [fc] [ti1] A forecast is what Bear really expects to happen. [pj] And this higher one is a projection. It isn't what Bear expects. [hyp] A projection asks [ti5] "what if"? What if Bear builds a second factory? [nob] [nb2] Nobody's decided that yet, [hy1] so it's called [hy2] a hypothetical assumption. [use] And that changes who can [us2] use it. [u1] A forecast shows [u1a] what Bear expects, [u2] so [u2a] anybody can use it. A projection shows [u1b] a "what if," so it's only for Bear, and for people who [u4a] deal with it directly, like its bank. [u5] And we can't review [u5a] either one. [fop] If we examine one, what does our opinion say? [f1] That it's [f1a] presented the way it should be, [f2] and that the assumptions are [f2a] a reasonable basis for it. [f3] It [ti3] never says that the numbers [f3a] will come true. [cav] In fact, our report [ti6] says so. [j1] It warns that there will [j1a] "usually be differences" between the forecast and what really happens, and that they [j2] "may be material." [j3] And if things change after the date of our report, we [j4] don't have to update it. [cmp] And if an examination is more than Bear needs, we can [ti4] compile it. [k1] That's done under [k1a] SSARS, so it isn't attestation, and it gives no assurance. [k2] We don't even have to be independent, [k2a] but if we're not, we say so. [k3] Our report warns that the results [k3a] may not be achieved. [k4] And if Bear leaves out its list of assumptions, there's [k4a] no report.

## As if it had happened (asif)

```screen
# Koala Inc. buys Sloth Security __@ti1 in October__
[left 38]
image two-offices 1:1 w=500
[right]
big Pro forma statements
list plain
- @q1 They show the year __@q1a as if__ // it had happened in January
- @q2 They start from __@q2a the past__, // so we __@q2b* can review them__
--- @add
# We report on what __@ti3 management adds__
table We check | For example
- @h1 Its assumptions | Its loan would have cost __@h1a 6% a year__
- @h2 Its adjustments | $1,000,000 × 6% = __@h2a $60,000__ of interest
- @h3 The last column | The $60,000 is __@h3a added in correctly__
--- @wk
# __@ti2 The weakest statements__ set the limit
table Whose statements? | Their CPA did | So we can do
- @w1 Koala Inc. | __@w1a An audit__ | __@w1b An examination or a review__
- @w2 Sloth Security | __@w2a A review__ | __@w2b Only a review__
- (total) @w3 The two together |  | __@w3b=yellow* Only a review__
```

One more subject looks like the future, but it isn't. Koala Inc. buys Sloth Security [ti1] in October. [q1] And it wants to show the year [q1a] as if it had owned Sloth since January. Those are pro forma statements. [q2] They start from [q2a] the past, so we can examine them, and [q2b] we can review them, too. [add] Either way, we report on what [ti3] management adds. [h1] Are its assumptions reasonable? Koala says that the $1 million loan that paid for Sloth would've cost [h1a] 6% a year. [h2] Do the adjustments follow from that? That's [h2a] $60,000 of interest for the whole year. [h3] And did it [h3a] add everything up correctly? [wk] But there's a limit. We can't be more sure of the new numbers than somebody was of the old ones. [w1] Koala's statements were [w1a] audited, so [w1b] we could do either job. [w2] But Sloth is a big part of this, and its statements were [w2a] only reviewed, [w2b] so that's as far as we can go. [ti2] The weakest statements set the limit. [w3] For the two together, it's [w3b] a review.

## Which job for which subject (recap)

```screen
# What can we do with it?
recap
- @z1 :ruler: Before we start | __@y9* Suitable criteria__, and we are __@y8* independent__
- @z2 :search-check: Examine | Reasonable: __@y7* "In our opinion"__
- @z3 :message-circle-question: Review | Limited: __@y6* "Not aware of"__
- @z4 :ban: Never review | __@y5* The future, the controls, the rules__
- @z5 :telescope: The future | We can also __@y4* compile it__
- @z6 :history: Pro forma | __@y3* The weakest statements__ set the limit
```

So here's how to choose. [z1] Before we start, there have to be [y9] suitable criteria, and we have to be [y8] independent. [z2] An examination gives reasonable assurance, and it says, [y7] "in our opinion." [z3] A review gives limited assurance, and it says that we're [y6] not aware of anything that should change. [z4] We never review [y5] the future, the controls, or the rules. [z5] But we can also [y4] compile the future, with no assurance. [z6] And with pro forma statements, [y3] the weakest set decides how far we can go.

## Where to go next (outro)

[links] So a CPA can report on almost anything, as long as there's something to measure it against. [next] In the next video, we'll do agreed-upon procedures, where the report has nothing in it but facts.
