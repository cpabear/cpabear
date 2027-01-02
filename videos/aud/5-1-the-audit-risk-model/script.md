---
number: 5.1
title: The audit risk model, // with numbers
subtitle: How much can you afford to miss?
bear: fishing
voice: Reece
spoken: shine
links: Risk Assessment Procedures: the chapter, practice questions, and a simulation
---

## What audit risk is (hook)

```screen
# An auditor can say __@ti1 yes to a wrong number__
[left 38]
image audit 1:1 w=480
[right]
big Audit risk
list plain
- @wrong The statements are // __@b1* materially misstated__
- @fine And the auditor says // __@b2* they are fine__
--- @need
# The model turns that risk __@num into numbers__
[left 38]
image calculator-tape 1:1 w=460
[right]
big The audit risk model
list plain
- @need The auditor keeps the risk // __@low* acceptably low__
- @work The model says __@work+0.5* how much testing__ // that takes
--- @who
# When __@ti2 one risk__ is high
logo compass-minerals
[left 38]
image road-salt 1:1 w=480
[right]
list plain
- @salt It sells __@salt+0.3 salt for icy roads__
- @bad __@fy Fiscal 2025:__ its controls // over financial reporting // were __@bad2=yellow not effective__
--- @kpmg
# The auditor __@ti3 does more__
logo compass-minerals | kpmg
text @q "...__@q1=line increased the number of__ // __@q2=line sample selections__..."
small @q KPMG's report in Compass Minerals' Form 10-K for fiscal 2025
text @ours The report never names __@ours+0.6 the audit risk model__: // __@same we make that link__
```

Audit risk is the risk that [wrong] a company's statements are [b1] wrong, by enough to matter, [fine] and the auditor [ti1] says that [b2] they're fine. [need] An auditor doesn't look at everything, so there's always some risk of that. The job is to keep it [low] acceptably low. And the audit risk model turns it [num] into numbers, [work] and tells you how much testing you have to do. [who] Here's a real company where [ti2] one risk was high. Compass Minerals sells [salt] salt for icy roads. In its report for [fy] fiscal 2025, [bad] it said that its controls over financial reporting [bad2] were not effective. [kpmg] So its auditor, {KPMG|K P M G}, [ti3] picked more items to test than it otherwise would have. [q] In its words, it [q1] "increased the number of [q2] sample selections." [ours] The report never names the model, so [same] that link is ours. But the idea is the same: more risk, more work. [title] In this video, we'll see [polar] the three things that have to go wrong, [whose] which risks belong to the company, and [solve] how you solve for the one that's yours. Then [fail moves] a control fails, and the numbers move. We'll see [lower] how you answer that, and [untested changes] what happens when you never test the control.

## Three things have to go wrong (polar)

```screen
# Is Polar Inc.'s __@ti1 inventory__ right?
[left 38]
image many-lamps 1:1 w=480
[right]
big Polar Inc.
list plain
- @sells It makes __@sells+0.3 desk lamps__
- @we We are __@we+0.4 its auditors__
- @ar We accept an audit risk of __@ar4* 4%__
--- @three
# For us to be wrong, __@ti2 three things__ happen
svg h=430
<trail y="250" stops="g1 160, g2 580, g3 1000, g4 1420" />
<g data-at="g1"><icon name="pencil" x="160" y="150" size="64" /><text x="160" y="330" text-anchor="middle">A mistake<tspan x="160" dy="52">gets in</tspan></text></g>
<g data-at="g2"><icon name="shield-off" x="580" y="150" size="64" /><text x="580" y="330" text-anchor="middle">The company's<tspan x="580" dy="52">controls miss it</tspan></text></g>
<g data-at="g3"><icon name="search-x" x="1000" y="150" size="64" /><text x="1000" y="330" text-anchor="middle">Our tests<tspan x="1000" dy="52">miss it, too</tspan></text></g>
<g data-at="g4"><icon name="file-check" x="1420" y="150" size="64" /><text x="1420" y="330" text-anchor="middle">Our opinion says<tspan x="1420" dy="52">it is fine</tspan></text></g>
--- @inh
# How easily could it be __@ti3 wrong__?
[left 38]
image lamp-crates 6:5 w=500
[right]
big __@irn Inherent risk__
list plain
- @bef Before you think about __@bef+0.7* any controls__
- @tho Thousands of lamps, __@tho+0.6 counted by hand__
- @ir Here, we say __@ir8* 80%__
--- @con
# Would __@ti4 the company__ catch it?
[left 38]
image two-counts 1:1 w=500
[right]
big __@crn Control risk__
list plain
- @prev Its controls do not prevent the mistake, // or find it and fix it __@prev2* in time__
- @sec Here, the control is __@sec+0.2 a second count__
- @cr We plan to test it, and say __@cr5* 50%__
--- @det
# Would __@ti5 we__ catch it?
[left 38]
image auditor-counts 1:1 w=500
[right]
table tight Polar Inc.'s inventory | Risk
- Inherent risk | 80%
- Control risk | 50%
- @det __@drn Detection risk__ | @blank __@blank=yellow ?__
text @miss Our own tests __@miss+0.4* miss a mistake__ that is there
```

Polar Inc. [sells] makes desk lamps, [we] and we're its auditors. We're looking at one number, [ti1] its inventory. [ar] And for that number, we'll accept an audit risk of [ar4] 4%. On the exam, you're given that percentage. [three] Now, for us to be wrong, [ti2] three things have to happen, one after the other. [g1] A mistake gets into the number. [g2] Polar's controls miss it. [g3] And then our tests miss it, too. [g4] So it's in the statements, and our opinion says they're fine. [inh] Each of those has a name. The first is [irn] inherent risk. How easily could this number be [ti3] wrong, [bef] before you think about any controls? [tho] People count thousands of lamps by hand, so it's high. [ir] We assess it at [ir8] 80%. [con] The second is [crn] control risk. Would [ti4] Polar catch the mistake itself? [prev] It's the risk that its controls don't prevent it, or find it and fix it [prev2] in time. [sec] When Polar counts the warehouse, a second team counts every shelf again, without seeing the first number. [cr] We plan to test whether that works, and for now, we put control risk at [cr5] 50%. [det] The third is [drn] detection risk. Would [ti5] we catch it? [miss] It's the risk that our own tests miss a mistake that's really there. [blank] And that number is still empty, because it's what the model gives you.

## 100 companies just like it (hundred)

```screen
# Start with __@hun 100 companies__ like Polar Inc.
stack max=100 Inherent risk is __@i8 80%__
- @b0 green 80 __@b80 80__ ;; Have a mistake that matters
- @b1 gray 20 __@b1+0.5 20__ ;; Do not
stack max=100 Control risk is __@c5 50%__
- @b2 green 40 __@b40 40__ ;; Their controls miss it
- @b2c gray 40 __@b2c+0.3 40__ ;; They catch it
--- @forty
# We can miss __@ti1 4 out of 40__
text @a0 We accept an audit risk of __@a4 4%__: 4 companies out of 100
stack max=40 The 40 mistakes that reach us
- @fnd gray 36 __@fnd+0.3 36__ ;; Our tests find them
- @mis green 4 __@mis+0.3 4__ ;; They get past us
eq @ten 4 ÷ 40 | @ten2 = ((@ten3 10%))
text @ten2 Our __@dr2* detection risk__: the share that our tests can miss
```

Before any formula, picture [hun] 100 companies, all of them just like Polar. Inherent risk is [i8] 80%, [b0] so [b80] 80 of them have a mistake that matters, [b1] and 20 don't. Control risk is [c5] 50%, [b2c] so their controls catch half of those 80. [b2] The other [b40] 40 mistakes are still there. [forty] Now it's our turn. Those 40 mistakes reach us, [a0] and we accept an audit risk of [a4] 4%. [mis] So only 4 of them can get past us, [fnd] and our tests have to find the other 36. [ten] Well, [ti1] 4 out of 40 [ten2] is [ten3] 10%. That's our [dr2] detection risk. It's the share of those mistakes that our tests can miss.

## Two are the company's, one is ours (whose)

```screen
# __@ti1 Whose risk__ is it?
buckets h=200
- @co ![warehouse] __@co+0.4 Polar Inc.'s__
  - @co1 Inherent risk
  - @co2 Control risk
  - @ass We __@ass+0.2* assess__ them
- @us ![audit] __@us+0.6 Ours__
  - @us Detection risk
  - @set We __@set+0.2* set__ it
--- @rmm
# The company's two risks, __@ti2 together__
table Polar Inc.'s inventory |
- Inherent risk | 80%
- @cx Control risk | × 50%
- @calc (total) __@rn Risk of material misstatement__ (RMM) | ((@m40 40%))
text @bfr The risk that the statements are wrong __@bfr2* before the audit__
--- @sep
# Do you assess the two __@ti4 separately__?
buckets h=210
- @aic ![shopkeeper] A private company
  - @sp1 AICPA rules: __@sp2* always separately__
- @pca ![stock-exchange-bell] A public company
  - @pc1 PCAOB rules: separately, // __@pc2* or together__
--- @trap
# Which risk can __@ti3 the auditor lower__?
cards h=230
- @t1 ![many-lamps] __@t1+0.2 Inherent risk__ ;; @n1 __@n1=yellow* No__
- @t2 ![two-counts] __@t2+0.2 Control risk__ ;; @n2 __@n2=yellow* No__
- @t3 ![auditor-counts] Detection risk ;; @y3 __@y3* Yes__
```

So [ti1] whose risks are these? [co] The first two are Polar's. [co1] Inherent risk [co2] and control risk are there, whether anybody audits the company or not. [ass] So all that we can do is assess them. [us] Detection risk is ours. It's about our own tests, [set] so we're the ones who set it. [rmm] Now put Polar's two risks [ti2] together. [cx] 80% times 50% [calc] is [m40] 40%. That's the [rn] risk of material misstatement, or RMM. [bfr] It's the risk that the statements are wrong [bfr2] before the audit even starts. [sep] So do you assess those two [ti4] separately, or jump straight to one number? [aic] For a private company, [sp1] the AICPA's rules say [sp2] always separately. [pca] For a public company, [pc1] the PCAOB's rules let you assess them separately, [pc2] or together. [trap] Now, here's a point that the exam likes to check. [ti3] Which risk can the auditor lower? [t1] Inherent risk? [n1] No. The lamps are as hard to count as they were. [t2] Control risk? [n2] No, those are Polar's controls. [t3] It's detection risk, [y3] because those are our own tests.

## Solve for detection risk (solve)

```screen
# Here is __@ti1 the model__
table __@f1 Audit risk__ | = __@f1+0.8 RMM__ | × __@f1b Detection risk__
- @f2 __@k4 4%__ | = __@k4b 40%__ | × __@qq=yellow ?__
eq @f3 4% ÷ 40% | @f4 = ((@k10 10%))
text @f4 Divide audit risk __@f5* by RMM__
--- @lo
# A low number means __@ti2* more work__
buckets h=210
- @lo ![filing-pile] __@lo+0.5 Low__ detection risk
  - @mi Our tests can miss // __@mi+0.6 very little__
- @hi ![report] __@hi+0.2 High__ detection risk
  - @hi2 Our tests can miss // __@hi2+0.6 more__
--- @bad
# Three __@ti3 easy mistakes__ with this math
table The wrong math | The mistake
- @x1 4% × 80% × 50% = __@x1+0.6=yellow 1.6%__ | Multiplies __@y1* all three__
- @x2 4% ÷ 80% = __@x2+0.6=yellow 5%__ | Leaves out __@y2* control risk__
- @x3 4% ÷ 50% = __@x3+0.6=yellow 8%__ | Leaves out __@y3* inherent risk__
text @fst __@fst+0.3 Get RMM first__, and then divide
```

Now, [ti1] here's the model itself. [f1] Audit risk equals RMM, times [f1b] detection risk. [f2] We know the [k4] 4%, we know [k4b] the 40%, and [qq] this is the one we want. [f3] So divide. 4% divided by 40% [f4] is [k10] 10%, the same as our 100 companies. [f5] So it's always audit risk, divided by RMM. [lo] And be careful with what that means. A low detection risk sounds like less work, but [ti2] it's more. [mi] It says that your tests can miss very little, so they have to be better. [hi] A high detection risk [hi2] lets them miss more, so you can do less. [bad] There are [ti3] three easy mistakes to make here. [x1] 1.6% comes from multiplying [y1] all three numbers. [x2] 5% comes from dividing by inherent risk alone, and [y2] leaving out control risk. [x3] And 8% leaves out [y3] inherent risk. So [fst] get RMM first, and then divide.

## The second count that nobody did (fail)

```screen
# Now we __@ti1 test the control__
[left 57]
doc Count sheet ;; Polar Inc., aisle 12, October 31
- @s1 Desk lamps, first count | ((@n240 240))
- @s2 Desk lamps, second count | __@bl=yellow (blank)__
[right]
note @sheet One of Polar Inc.'s sheets ;; From its October count
note @all The others are __@all+0.5 the same__ ;; No second count
--- @nob
# Nobody did __@ti2 the second count__
[left 38]
image one-count 1:1 w=500
[right]
table tight Polar Inc.'s inventory | Risk
- @inh Inherent risk | __@inh+0.4 80%__
- @hun Control risk | ((@h100 100%))
- @rm (total) RMM | ((@r80 80%))
--- @oft
# Does a failed control mean __@ti3 100%__?
[left 38]
image open-gate 1:1 w=500
[right]
list plain
- @raz It __@raz+0.3* raises control risk__
- @oft2 __@oft2+0.2* Often__ all the way to 100%, // the maximum
- @here Here, it does: it is __@one* the only control__ // that Polar Inc. relied on
```

It's November, and [ti1] we test the control. [sheet] This is one of Polar's count sheets, from the end of October. [s1] The first team counted [n240] 240 lamps in aisle 12. [s2] And the second count [bl] is blank. [all] We pull more sheets, and they're all like that. [nob] Nobody did [ti2] the second count. [inh] Inherent risk stays at 80%, because the lamps didn't change. [hun] But control risk goes from 50% to [h100] 100%. [rm] So RMM is now [r80] 80%. [oft] Does [ti3] every failed control mean 100%? No. [raz] It raises control risk, [oft2] and often it goes all the way to the maximum. [here] Here, it goes to 100%, because [one] it's the one control that Polar relied on.

## Watch the numbers move (moves)

```screen
# One risk goes up, __@ti1* another comes down__
svg h=500
<text x="0" y="56" font-weight="500">Control risk</text>
<text x="0" y="226" font-weight="500">RMM</text>
<text x="0" y="396" font-weight="500">Detection risk</text>
<rect x="420" y="10" width="900" height="64" style="fill:var(--track)" /><rect x="420" y="180" width="900" height="64" style="fill:var(--track)" /><rect x="420" y="350" width="900" height="64" style="fill:var(--track)" />
<bar x="420" y="10" width="450" height="64" class="dark" /><bar x="888" y="10" width="432" lines="25" height="64" class="dark" data-at="m1!" data-fx="sweep" />
<bar x="420" y="180" width="360" height="64" class="dark" /><bar x="798" y="180" width="342" lines="20" height="64" class="dark" data-at="m2!" data-fx="sweep" />
<bar x="420" y="350" width="90" height="64" class="green" /><rect x="465" y="350" width="46" height="64" style="fill:var(--track)" data-at="m4!" data-fx="fade" />
<text class="ax" x="0" y="106">50%<tspan data-at="m1!" data-fx="fade">, then 100%</tspan></text>
<text class="ax" x="0" y="276">40%<tspan data-at="m2!" data-fx="fade">, then 80%</tspan></text>
<text class="ax" x="0" y="446">10%<tspan data-at="m4!" data-fx="fade">, then 5%</tspan></text>
<text x="1360" y="56" data-at="m1!" data-fx="fade" ring="m1+0.5">100%</text>
<text x="1360" y="226" data-at="m2!" data-fx="fade" ring="m2+0.8">80%</text>
<text x="1360" y="396" data-at="m4!" data-fx="fade" ring="d5">5%</text>
--- @draw
# Why does it drop __@ti2 by half__?
svg h=560
<path d="M330 30V430H1500" fill="none" stroke="var(--text)" stroke-width="4" />
<rect x="332" y="128" width="500" height="300" style="fill:var(--tint)" data-at="area" data-fx="fade" />
<rect x="832" y="128" width="500" height="300" style="fill:var(--track)" data-at="wide!" data-fx="sweep" />
<text x="582" y="222" text-anchor="middle" data-at="area!" data-fx="fade">Audit risk<tspan x="582" dy="54" font-weight="500">4%</tspan></text>
<text x="1082" y="222" text-anchor="middle" data-at="wide!+0.6" data-fx="fade" hl="more=yellow">Another 4%</text>
<rect x="330" y="120" width="1010" height="158" style="fill:#fff" data-at="cut!" data-fx="fade" />
<rect x="832" y="278" width="500" height="150" style="fill:var(--tint)" data-at="cut!" data-fx="fade" />
<text x="832" y="368" text-anchor="middle" font-weight="500" data-at="same!" data-fx="fade">Audit risk: 4% again</text>
<path d="M330 30V430" fill="none" stroke="var(--text)" stroke-width="4" />
<text x="284" y="142" text-anchor="end" data-at="up" ring="up+0.8">10%</text>
<text x="284" y="292" text-anchor="end" data-at="cut" ring="cut+1">5%</text>
<text x="832" y="484" text-anchor="middle" data-at="bot" ring="bot+0.6">40%</text>
<text x="1332" y="484" text-anchor="middle" data-at="wide" ring="wide+0.5">80%</text>
<text class="ax" x="332" y="540" data-at="bot">Risk of material misstatement (RMM)</text>
<text class="ax" x="300" y="56" text-anchor="end" data-at="up">Detection risk</text>
--- @back
# Back to __@ti3 our 100 companies__
stack max=80 Before: 40 mistakes reach us
- @p1 gray 36 36 ;; We find them
- @p1 green 4 4 ;; We miss
stack max=80 After: 80 mistakes reach us
- @p2 gray 76 __@p76 76__ ;; We find them
- @p3 green 4 __@p3+0.3 4__ ;; We miss
```

Watch the three risks. [m1] Control risk goes from 50% to 100%. [m2] That takes RMM from 40% to 80%. And we still accept an audit risk of only 4%. So [ti1] detection risk has to [m4] come down, from 10% [d5] to 5%. [draw] Why does it drop [ti2] by half? Draw it. [bot] Along the bottom is RMM, 40%. [up] Up the side is detection risk, 10%. [area] Multiply the two, and the space inside is audit risk, 4%. [wide] Now RMM doubles. If we don't change our tests, we get [more] another 4%. That's 8% in all, twice what we accept. [cut] So we cut the height in half, to 5%, [same] and we're back to 4%. That's why the two move in opposite directions. [back] And in [ti3] our 100 companies? [p1] Before, 40 mistakes reached us, and we had to find 36. [p2] Now, all 80 reach us, [p3] we still can't miss more than 4, so we have to find [p76] 76.

## How you bring it down (lower)

```screen
# From 10% __@ti1 to 5%__: change the tests
cards h=250
- @nat ![auditor-counts] __@nat+0.1* Nature__ ;; __@n1 We count the lamps__, // not just read sheets
- @tim ![calendar] __@tim+0.1* Timing__ ;; __@n2 On December 31__, // not in November
- @ext ![lamp-crates] __@ext+0.1* Extent__ ;; __@n3 60 shelves__, // not 20
--- @zero
# It __@ti2=yellow never gets to zero__
buckets h=210
- @z1 ![lamp-crates] __@z0b* Sampling risk__
  - @z1 We test some shelves, __@z1+1 not all__
  - @z1c They may __@z1d not be like the rest__
- @z2 ![careless] __@n0b* Nonsampling risk__
  - @z2 We choose __@z2+0.9 the wrong test__
  - @z3 Or we __@z3+0.3 misread what we find__
```

So how do you get from 10% [ti1] to 5%? You change your own tests, in three ways. [nat] Nature is [n1] what kind of test you do. We count lamps ourselves, instead of only reading Polar's sheets. [tim] Timing is when you do it. We count [n2] on December 31, the balance sheet date, and not in November. [ext] And extent is how much you test. We count [n3] 60 shelves, not 20. [zero] Could we do so much that detection risk is zero? No, [ti2] it never gets there. [z1] We test some of the shelves, not all of them, [z1c] and the ones we pick may [z1d] not be like the rest. That's called [z0b] sampling risk. [z2] We can also choose the wrong test, [z3] or misread what we find. That's [n0b] nonsampling risk, and it's there even if you test every shelf.

## What if you never test the control? (untested)

```screen
# The controls over sales __@ti1 look good__
svg h=430
<trail y="250" stops="w1 160, w2 580, w3 1000, w4 1420" />
<g data-at="w1"><icon name="shopping-cart" x="160" y="150" size="64" /><text x="160" y="330" text-anchor="middle">Order</text></g>
<g data-at="w2"><icon name="truck" x="580" y="150" size="64" /><text x="580" y="330" text-anchor="middle">Shipment</text></g>
<g data-at="w3"><icon name="receipt-text" x="1000" y="150" size="64" /><text x="1000" y="330" text-anchor="middle">Invoice</text></g>
<g data-at="w4"><icon name="banknote" x="1420" y="150" size="64" /><text x="1420" y="330" text-anchor="middle">Payment</text></g>
<text x="790" y="420" text-anchor="middle" data-at="walk" hl="walk+0.6">A walkthrough follows one sale</text>
--- @low
# So is control risk __@ti2=yellow low__?
buckets h=200
- @ex ![plan] A walkthrough shows
  - @ex The control is __@ex1 designed well__
  - @ex And it is __@ex2 in place__
- @op ![calendar] A test of controls shows
  - @op It __@op1* works__, and it // __@op2* worked all year__
--- @cmp
# __@ti3 Not tested__ means 100%
table Receivables: we accept 3% | Not tested | __@ev Tested, and it works__
- @c0 Inherent risk | 60% | 60%
- @c1 Control risk | ((@c1b=black 100%)) | @d1 ((@d1b 50%))
- @c2 RMM | __@c2+0.4 60%__ | @d2 __@d2+0.2 30%__
- @c3 (total) Detection risk | ((@c3b=black 5%)) | @d3 ((@d3b 10%))
text @nz Even good controls never take control risk __@nz+0.8=yellow to zero__
```

Next, look at what Polar's customers owe it. We [walk] take one sale, and follow it through the whole system, [w1] from the order, [w2] to the shipment, [w3] to the invoice, [w4] to the payment. That's a walkthrough, and the controls [ti1] look good. [low] So can we say that control risk is [ti2] low? Not yet. [ex] A walkthrough shows that a control is [ex1] designed well, and that it's [ex2] in place. [op] It doesn't show that the control [op1] works, or that it [op2] worked all year. For that, you have to test it. [cmp] And if you don't plan to test it, [ti3] control risk is 100%, however good it looks. [c0] Say that we accept 3% here, and inherent risk is 60%. [c1] With no test, control risk is [c1b] 100%. [c2] RMM is 60%, the same as inherent risk, [c3] and detection risk is [c3b] 5%. [d1] If we test the controls, and they support [d1b] 50%, [d2] RMM is 30%, [d3] and detection risk can be [d3b] 10%. The controls didn't change. But now we have [ev] evidence that they work, so we can do less of the other testing. [nz] But no control is perfect, so control risk never goes to zero.

## The assessment can change (changes)

```screen
# Start with __@ti1* risk assessment procedures__
cards h=190
- @a1 ![explains-books] __@a1b Inquiries__ ;; Ask people
- @a2 ![calculator-tape] __@a2b Analytical // procedures__ ;; Do the // numbers fit?
- @a3 ![magnifier] __@a3b Observation // and inspection__ ;; Watch, // and read
- @a4 ![team] __@a4b Team // discussion__ ;; Where could // it be wrong?
text @req Required in __@req+0.3* every audit__, and __@alone=yellow* never enough alone__
--- @fin
# The first assessment is __@ti2 not the last__
[left 38]
image one-count 1:1 w=460
[right]
list numbers
- @p1 __@p1+0.2 Plan__ the tests around it
- @p2 Something __@p2+0.5 does not fit__
- @p3 __@p3+0.2* Change__ the assessment, // and __@p3b* the tests__
- @p4 __@p4+0.2* Before the audit ends__, // ask if it is still right
```

In a real audit, nobody hands you these risks. They come from [ti1] risk assessment procedures. [a1] You make [a1b] inquiries, which means that you ask people questions. [a2] You do [a2b] analytical procedures, to see if the numbers make sense. [a3] There's [a3b] observation and inspection: you watch people work, and you read documents. [a4] And the audit team has [a4b] a discussion about where the statements could be wrong. [req] Every audit needs them, but [alone] they're never enough evidence for an opinion on their own. [fin] And your first assessment is [ti2] a starting point. [p1] You plan your tests around it. [p2] Then something doesn't fit, like that blank column. [p3] So you change the assessment, and [p3b] you change the tests. [p4] And before the audit ends, you ask one more time if your assessments still make sense.

## The whole model on one screen (recap)

```screen
# From three risks to one answer
recap
- @r1 :building-2: The company's risks | Inherent risk and control risk: __@z1* assess them__
- @r2 :search: Our risk | Detection risk: __@z2* set it__
- @r3 :divide: The math | __@z3* Audit risk ÷ RMM__
- @r4 :shield-off: A control not tested | Control risk is __@z4* 100%__
- @r5 :trending-up: RMM goes up | Detection risk __@z5* comes down__
- @r6 :clipboard-list: More work | __@z6* Nature, timing, and extent__
```

So here's the whole model. [r1] Inherent risk and control risk belong to the company, and you [z1] assess them. [r2] Detection risk is yours, and you [z2] set it. [r3] To find it, divide audit risk [z3] by RMM. [r4] If you don't test a control, control risk is [z4] 100%. [r5] When RMM goes up, detection risk has to [z5] come down. [r6] And you bring it down with your own tests: [z6] their nature, their timing, and their extent.

## Where to go next (outro)

[links] So you can't choose how risky a company is. You can choose how hard you look. [next] In the next video, we take just one of these risks, inherent risk, and put the accounts of one company in order, from low to high.
