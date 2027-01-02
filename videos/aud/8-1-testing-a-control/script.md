---
number: 8.1
title: Testing a control: // how, when, and how often
subtitle: A signature is a start, but it is not proof
bear: checklist
voice: Brendon
spoken: shine
links: Tests of Controls: the chapter, practice questions, and simulations
---

## What a test of controls is for (hook)

```screen
# When can an auditor __@ti1 rely on a control__?
[left 38]
image stamp 1:1 w=470
[right]
big A control
list plain
- @pre __@pre+0.2 Prevents__ a mistake, // __@cat or catches it__
- @sec Such as a second person // who __@sec+0.8 checks every bill__
--- @toc
# First, the auditor __@ti0* tests the control__
cards h=220
- @how ![magnifier] __@how+0.2 How__ ;; do we test it?
- @whn ![calendar] __@whn+0.2 When__ ;; in the year?
- @oft ![hourglass] __@oft+0.3 How often__ ;; do we do it again?
--- @old
# Inspectors __@ti2 open the auditors' files__
[left 42]
image file-inspectors 1:1 w=540
[right]
big @old The PCAOB ;; Public Company Accounting // Oversight Board
list plain
- @eig In 2012, it reported on // __@eig+0.6 eight audit firms__
- @one In one of those audits, the work // on controls __@one+1.4=yellow fell short__
--- @six
# The test stopped __@six2=yellow six months early__
timeline 0..12 pad=60
- @six year gray 0..12 The year under audit
- @six 6 The controls are tested
- @gap 12 Year-end
- @six span green 0..6 Tested
- @gap span gray 6..12 Only questions
text @ask Even for the controls with __@ask+1.1=yellow higher risk__
--- @quo
# Asking was __@ti4=yellow not enough__
[left 38]
image review-talk 1:1 w=500
[right]
text @quo "__@q1=line Inquiry alone does not provide__ // __@q2=line sufficient evidence__ to support a // conclusion about the effectiveness // of a control."
small @quo PCAOB Release No. 2012-006, December 10, 2012
list
- (x@l1) @l1 The team __@l1+0.4=yellow only asked__
- (x@l2) @l2 It left __@l2+0.4=yellow half of the year__ open
```

A control is a step that [pre] prevents mistakes, [cat] or catches them. [sec] Think of a second person who checks every bill. When a control works, an auditor can [ti1] rely on it, and test fewer of the bills. [toc] But first, the auditor has to [ti0] test the control. [how] How do you do it? [whn] When? [oft] And how often do you have to do it again? [old] Auditors don't always get it right. The PCAOB [ti2] inspects the audits of public companies, and [eig] in 2012, it reported on eight firms. [one] One audit team had tested the company's controls, and [six] it had stopped [six2] six months before year-end. [gap] For the rest of the year, it only asked questions, [ask] even about the controls with higher risk. [quo] The PCAOB said that this [ti4] wasn't enough. And its report gives the rule: "[q1] Inquiry alone does not provide [q2] sufficient evidence." So that work had two problems. [l1] The team only asked. [l2] And it left half of the year open. [title] In this video, we test one person's signature, and we fix both of those problems. [why] When do you have to test a control? [four program review] How do you test it? [miss] What if it fails? [rest last] And what about the rest of the year, and last year?

## When you have to test one (why)

```screen
# Robin approves __@ti1 every invoice__
[left 38]
image canvas-rolls 1:1 w=470
[right]
big @koa Koala Inc. makes tents
list plain
- @aic Not a public company, so we follow // the AICPA (American Institute of CPAs)
- @rob Robin runs accounts payable
- @sig No supplier is paid until // __@sig+0.6 Robin signs__
--- @mat
# Robin __@ti2 compares three papers__
doc Invoice package ;; Koala Inc.
- @po Purchase order | What Koala Inc. __@po+0.5 ordered__
- @rr Receiving report | What __@rr+0.4 came in__
- @inv Invoice | What the supplier __@inv+0.5 billed__
- @ok Approved | __@ok+0.8 Robin__
text @ctl The control: one person __@ctl2 compares__, before __@ctl3 any money goes out__
--- @two
# Testing it is often __@ti3 your choice__
stack max=100 We test Robin's control, and it works
- @c0 green 30 Test the control
- @c1 gray 38 Test __@c1+0.4 fewer__ payments
stack max=100 We leave the control alone
- @s0 gray 100 Test the payments
text @s1 Not tested, so control risk is __@s1b* at the maximum__
--- @must
# Three times when you __@ti4* have to test__
cards h=250
- @m1 ![handshake] You plan // __@m1+0.6 to rely on it__ ;; and do less other work
- @m2 ![servers] Other tests // __@m2+0.4 cannot do it alone__ ;; highly automated, // with little on paper
- @m3 ![shareholders] An __@m3+0.4 integrated audit__ // of a public company ;; Under the // PCAOB's rules
text @we We want to rely on Robin, so __@we2 we test__
```

[koa] Koala makes tents, and it buys a lot of canvas. [aic] It isn't a public company, so we follow the AICPA's rules. [rob] Robin runs accounts payable there, and [ti1] approves every invoice. [sig] No supplier gets paid until Robin signs. [mat] Before that, Robin [ti2] compares three papers: [po] what Koala ordered, [rr] what came in, [inv] and what the supplier billed. [ok] If all three agree, Robin signs. So [ctl] that's the control: one person, [ctl2] comparing three papers, before [ctl3] any money goes out. [two] Do you have to test that? Often, it's [ti3] your choice. [c0] If you test the control, and it works, [c1] you can test fewer payments. Fewer, but never none. [s0] Or you leave the control alone, and test the payments only. [s1] Then control risk is [s1b] at the maximum. [must] But there are three times when you [ti4] have to test. [m1] When you plan to rely on the control. [m2] When your other tests can't do the job alone, because nearly everything happens inside a system. [m3] And in an integrated audit of a public company, where you give an opinion on internal control, too. [we] Here, we want to rely on Robin, so [we2] we test.

## Four ways to test a control (four)

```screen
# __@ti1 Ask__, and then __@ti2 watch__
[left 38]
image robin-matches 1:1 w=520 | @wat Robin
[right]
list plain
- @inq Inquiry: "Does it happen every time?" // "__@inq2=line Every one__," says Robin.
- @inq3 It is __@inq3+0.4=yellow never enough__ by itself
- @wat Observation: we watch Robin work
- @obs2 It shows __@obs2+0.4=yellow one day__, and Robin // knows that we are there
--- @ins
# Then look for __@ti3 the signature__
[left 38]
image careless 1:1 w=500
[right]
table tight Inspection |
- @pay Payments that we look at | 25
- @sgn Signed by Robin | ((@sgn+0.5 25))
text @sgn2 A signature proves that Robin signed. // It doesn't prove that Robin __@sgn3=yellow compared__.
--- @rep
# What if __@ti4=yellow one of the 25__ looked like this?
svg h=440
<rect x="0" y="6" width="470" height="410" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" />
<rect x="555" y="6" width="470" height="410" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" />
<rect x="1110" y="6" width="470" height="410" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" />
<g style="font-family:'Source Serif 4',serif">
<text x="36" y="72" font-weight="500">Purchase order</text><path class="gr" d="M36 104H434" /><text data-at="p1" x="36" y="180" hl="p1+0.4">100 rolls</text>
<text x="591" y="72" font-weight="500">Receiving report</text><path class="gr" d="M591 104H989" /><text data-at="p2" x="591" y="180" hl="p2+0.4">100 rolls</text>
<text x="1146" y="72" font-weight="500">Invoice</text><path class="gr" d="M1146 104H1544" /><text data-at="p3" x="1146" y="180" hl="p3+0.8=yellow*">120 rolls</text>
<g data-at="p4"><text x="1146" y="350" class="ax">Approved</text><text x="1544" y="350" text-anchor="end" font-style="italic">Robin</text></g>
</g>
text @red Reperformance: we __@red2* match the papers ourselves__
text @all25 At Koala Inc., all 25 payments __@all25+0.8 agree__
--- @bar
# From the __@b1=yellow weakest__ to __@b4 the strongest__
svg h=560
<path d="M0 420H1580" stroke="var(--text)" stroke-width="3" />
<g data-at="b1"><column x="60" y="350" width="220" height="70" class="gray" /><icon name="message-circle" x="170" y="272" size="52" /><text x="170" y="480" text-anchor="middle">Inquiry</text><text x="170" y="530" text-anchor="middle" class="sm">Never alone</text></g>
<g data-at="b2"><column x="473" y="270" width="220" height="150" class="gray" /><icon name="eye" x="583" y="192" size="52" /><text x="583" y="480" text-anchor="middle">Observation</text><text x="583" y="530" text-anchor="middle" class="sm">One moment</text></g>
<g data-at="b3"><column x="886" y="180" width="220" height="240" class="gray" /><icon name="file-search" x="996" y="102" size="52" /><text x="996" y="480" text-anchor="middle">Inspection</text><text x="996" y="530" text-anchor="middle" class="sm">Needs a paper trail</text></g>
<g data-at="b4"><column x="1299" y="90" width="220" height="330" class="green" /><icon name="repeat" x="1409" y="12" size="52" /><text x="1409" y="480" text-anchor="middle">Reperformance</text><text x="1409" y="530" text-anchor="middle" class="sm">We do it again</text></g>
```

There are four ways to test it. First, you [ti1] ask. That's inquiry. [inq] "Does this happen every time?" [inq2] "Every one," says Robin. [inq3] That's a start, but it's never enough by itself. [wat] Next, you [ti2] watch Robin work. That's observation, and [obs2] it shows you one day, when Robin knows that you're there. [ins] Third is inspection. You look for [ti3] the signature. [pay] We pick 25 payments, [sgn] and Robin signed all 25. [sgn2] But all that proves is that Robin signed. Did Robin really [sgn3] compare the papers? [rep] Say that [ti4] one of the 25 looked like this. [p1] Koala ordered 100 rolls. [p2] 100 came in. [p3] And the supplier billed 120. [p4] Robin signed it anyway. [red] So here's the fourth way: [red2] match the papers yourself. That's reperformance. [all25] We do it for all 25, and at Koala, they agree. [bar] So, in order: [b1] Asking is the weakest. [b2] Watching covers one moment. [b3] Inspecting is stronger, if the control leaves something behind. [b4] And doing it again is the strongest.

## When a program does the checking (program)

```screen
# __@ti1 A person__, or __@ti2 a program__?
table | A person | A program
- @w1 Works the same // way every time? | @w1a __@w1a+0.2=yellow No__ | @w1b Yes, __@w1b+0.6 until it changes__
- @w2 So we test | @w2a __@w2a+0.4 A sample__ from // all over the year | @w2b As few as __@w2b+0.4 one__
- @w3 As long as | | @w3 The __@w3+0.4* ITGCs__ work
small @w3 ITGCs: information technology (IT) general controls, over __@w4 who gets in__ and __@w5 program changes__
--- @ben
# Next year, that test __@ti3 can still count__
cards h=230
- @be1 ![laptop] Year 1 ;; We test the program: // __@be1+0.6 the baseline__
- @be2 ![system-setup] Year 2 ;; We test the ITGCs __@be2+0.5 again__
- @be3 ![locked-files] Year 2 ;; The program // has __@be3+0.6 not changed__
text @be4 __@be4+0.2* Benchmarking__, in the PCAOB's integrated audit
small @be5 Automated controls only, and not forever
```

How many times do you test? That depends on who does the checking. [w1] [ti1] A person gets tired, [w1a] so it isn't the same every time. [w1b] [ti2] A program does the same thing until somebody changes it. [w2] So for a person, [w2a] you test a sample from all over the year. [w2b] For a program, one test may be enough, [w3] as long as the IT general controls work. Those control [w4] who can get in, and [w5] who can change the program. [ben] In an integrated audit, that one test [ti3] can still count the next year. [be1] You test the program once, and that's the baseline. [be2] The next year, you test the general controls again, [be3] and check that the program hasn't changed. [be4] That's called benchmarking. [be5] It never works for people, and even a program needs a new baseline sooner or later.

## When the control is a review (review)

```screen
# When somebody __@ti1 looks it over__, and signs
svg h=440
<g data-at="v1"><text x="0" y="62">Testing review controls</text><bar x="620" y="20" width="714" class="green" /><text x="1360" y="62" hl="v1+0.8*">51%</text></g>
<g data-at="v2"><text x="0" y="172">Picking the controls</text><bar x="620" y="130" width="490" class="gray" /><text x="1136" y="172">35%</text></g>
<g data-at="v3"><text x="0" y="282">Checking the data</text><bar x="620" y="240" width="322" class="gray" /><text x="968" y="282">23%</text></g>
<g data-at="v4"><text x="0" y="392">Testing other controls</text><bar x="620" y="350" width="280" class="gray" /><text x="926" y="392">20%</text></g>
text @src Shares of the staff's comments: __@src+0.6=yellow one comment can be in two groups__
small @src PCAOB staff, Staff Update on 2025 Inspections, October 2026. 2025 is an estimate.
--- @con
# A controller looks for __@ti2 big differences__
[left 38]
image controller-calls 1:1 w=510
[right]
big @con Each month, __@con+0.8 spending against budget__
list plain
- @c50 Every difference over __@c50+0.5 $50,000__ // gets a question
- @cin Then the controller signs
--- @thr
# Test __@ti3 what happened next__, not the signature
list numbers
- @n1 What does the reviewer __@n1+0.4 look for__?
- @n2 Pick differences over $50,000, and see // __@n2+1.0* how each one was solved__
- @n3 Is the report behind it __@n3+0.8 complete and accurate__?
--- @pre
# Could it catch __@ti4 a material misstatement__?
columns h=400 $ lines=1
- @mt gray Our materiality | 400000
- @t1 green The controller // asks at | ((@t1+0.5 50000))
- @t2 gray What if it // were this? | ((@t2+0.9=black 1000000))
list
- (v@t1b) @t1b At $50,000, the review is __@t1b+0.8* precise enough__
- (x@t2b) @t2b At $1,000,000, it is __@t2b+0.8=yellow no use to us__
```

Now for a control that needs more than that. In a review, somebody [ti1] looks something over, and signs. Every year, the PCAOB's staff writes comments on audits of internal control. [v1] In 2025, about half of those comments were about testing reviews. [v2] Picking the controls, [v3] checking the data behind them, [v4] and testing other controls came up less often. [src] And these overlap, because one comment can be in two groups. [con] So how do you test a review? Say that a controller looks for [ti2] big differences between spending and budget. [c50] Anything over $50,000 gets a question, [cin] and then the controller signs. [thr] The signature isn't what you test. Test [ti3] what happened next. [n1] Find out what the controller looks for. [n2] Pick some differences over $50,000, and see how each one was solved. [n3] And check that the report itself is complete and accurate. [pre] Then ask if the review could catch [ti4] a material misstatement. [mt] Say that materiality is $400,000. [t1] A controller who asks at $50,000 [t1b] is precise enough. [t2] What if the controller only asked at $1 million? [t2b] Then the review is no use to you, no matter how often somebody signs.

## When the control was missed (miss)

```screen
# What if Robin __@ti1=yellow missed three__?
blocks 40 ;; Payment 1 | Payment 40
- @m40 green 37
- @m3 gray 3
list plain
- @m3 Three were signed, and __@m3+0.8=yellow never matched__
- @dev Each one is __@dev+0.4* a deviation__
--- @whd
# First, find out __@ti2 why it happened__
cards h=230
- @r1 ![waiting-line] One busy // __@r1+0.5 afternoon__?
- @r2 ![shrug] A rule that somebody // __@r2+0.5 misunderstood__?
- @r3 ![kept-money] Something done // __@r3+0.5=yellow on purpose__?
--- @rat
# Then compare it with __@ti3 what we can accept__
stack max=10 In our sample, 3 of 40
- @rt1 gray 7.5 __@rt1+1.0=yellow 7.5%__
stack max=10 The tolerable rate
- @rt2 green 5 __@rt2+1.0 5%__
--- @rt3
# So we __@ti4=yellow can't rely on it__ as we planned
[left 38]
image audit 1:1 w=500
[right]
list plain
- @smp Even if the three // payments were __@smp+0.4 small__
- @res Control risk __@res+0.4 goes up__
- @mre We __@mre+0.2* test more payments__
- @icd We ask if it is // a __@icd+0.8* control deficiency__
```

What if it goes the other way? [m40] Say that we test 40 payments, and [m3] [ti1] three of them were signed, but never matched. [dev] Each one of those is a deviation. [whd] First, find out [ti2] why. [r1] Was it one busy afternoon? [r2] Did somebody misunderstand the rule? [r3] Or was it done on purpose? [rat] Then compare the rate with [ti3] what you can accept. [rt1] Three out of 40 is 7.5%. [rt2] Before the test, we decided to accept up to 5%. That's the tolerable rate. [rt3] So we [ti4] can't rely on Robin the way that we planned, [smp] even if all three payments were small. [res] Control risk goes up, [mre] and we test more payments. [icd] We also ask if it's a deficiency in Koala's internal control.

## The rest of the year (rest)

```screen
# We stopped testing __@ti1=yellow in September__
timeline 0..12 pad=60
- @jan year gray 0..12 The year under audit
- @sep 9 September 30 ;; The interim date
- @dec 12 December 31
- @jan span green 0..9 25 payments, all matched
- @gap span gray 9..12 Not tested
text @dec We want to rely on the control __@dec+0.5 for the whole year__
--- @two
# So we take __@ti2* two more steps__
[left 40]
image robin-leaves 1:1 w=540
[right]
list numbers
- @s1 Has the control __@s1+0.5 changed__? // Ask, __@s1b and inspect__
- @s2 __@s2+0.4 How much more__ do we test?
text @lef In October, Robin left Koala Inc.
--- @mor
# We test more when __@ti3 more is at stake__
cards h=230
- @h1 ![longday] A lot of the year // is __@h1+0.4 still left__
- @h2 ![broken-bridge] The risk // is __@h2+0.4 higher__
- @h3 ![scissors] We plan to // __@h3+0.4 cut other work__ a lot
text @h4 At Koala Inc.: __@h4b a quarter of the year__, and __@h5 a new person__
--- @mid
# A new control in July is __@ti4* a second control__
timeline 0..12 pad=60
- @mid 6 July 1 ;; Cub Entertainment // changes its refunds
- @old1 span gray 0..6 A supervisor approves refunds
- @new1 span green 6..12 The system limits refunds
text @two2 Test __@two2+0.4 each one__ for the months when it worked
--- @one1
# Some controls work on __@ti5 one day__
[left 38]
image tent-count 1:1 w=500
[right]
list ticks
- @o1 Every count tag has // __@o1+0.3 its own number__
- @o2 A supervisor __@o2+0.3 counts again__
text @onc We test these __@onc+0.4 at the count__
```

Now for the calendar. [jan] We tested payments from January [sep] [ti1] through September. That's an interim date. [gap] But three months are still open, [dec] and we want to rely on the control for the whole year. That was the second problem. [two] To fix it, you take [ti2] two steps. [s1] First, find out if the control has changed. You ask, [s1b] and you look at the invoices from the fall. They have a new signature. [lef] Robin left in October. [s2] Second, decide how much more to test. We pick some payments that the new person signed. [mor] The rules don't give you a number. You [ti3] test more when [h1] a lot of the year is left, [h2] when the risk is higher, [h3] or when you plan to cut a lot of your other work. [h4] At Koala, [h4b] a quarter of the year is left, and [h5] there's a new person, so one or two payments won't do. [mid] And what if the control itself is new? [old1] At Cub Entertainment, a supervisor approved each refund through June. [new1] In July, the system took over. [two2] Those are [ti4] two controls, so you test each one for its own months. [one1] Other controls only work on [ti5] one day. At a year-end count, [o1] every tag has a number, [o2] and a supervisor counts again. [onc] You test that at the count.

## Can last year's test still count? (last)

```screen
# Can we use __@ti0 an old test__?
[left 38]
image old-folder 1:1 w=520
[right]
big @aic2 For Koala Inc., __@aic2+0.8 the AICPA's rules__
list plain
- @yes2 __@yes2+0.2* Yes__, within limits
--- @yrs
# AICPA: an old test __@ti1 can count__
svg h=420
<g data-at="yrs"><text x="840" y="44" text-anchor="middle">Year 1</text><text x="1063" y="44" text-anchor="middle">Year 2</text><text x="1286" y="44" text-anchor="middle">Year 3</text><text x="1509" y="44" text-anchor="middle">Year 4</text></g>
<path class="gr" d="M0 76H1580" /><path class="gr" d="M0 190H1580" /><path class="gr" d="M0 304H1580" />
<text data-at="yrs" x="0" y="147">Nothing has changed</text>
<text data-at="chg" x="0" y="261">It changes in Year 2</text>
<text data-at="sig" x="0" y="375">For a significant risk</text>
<g data-at="y1"><icon name="flask-conical" x="840" y="110" size="50" class="green" /></g><g data-at="y2"><icon name="eye" x="1063" y="113" size="44" class="gray" /></g><g data-at="y3"><icon name="eye" x="1286" y="113" size="44" class="gray" /></g><g data-at="y4"><icon name="flask-conical" x="1509" y="110" size="50" class="green" /></g>
<g data-at="chg"><icon name="flask-conical" x="840" y="224" size="50" class="green" /></g><g data-at="chg2"><icon name="flask-conical" x="1063" y="224" size="50" class="green" /></g><g data-at="chg3"><icon name="eye" x="1286" y="227" size="44" class="gray" /><icon name="eye" x="1509" y="227" size="44" class="gray" /></g>
<g data-at="sig2"><icon name="flask-conical" x="840" y="338" size="50" class="green" /><icon name="flask-conical" x="1063" y="338" size="50" class="green" /><icon name="flask-conical" x="1286" y="338" size="50" class="green" /><icon name="flask-conical" x="1509" y="338" size="50" class="green" /></g>
text @y1 A flask is a test. An eye means: __@y2b+0.4 ask, and look__, to see that nothing changed
text @som And we test __@som2* some controls in every audit__
--- @pca
# PCAOB: evidence __@ti2* every year__
[left 38]
image two-kinds 1:1 w=480
[right]
list plain
- @pc1 For every control that we __@pc1+0.6 rely on__
- @pc2 What we learned before can // make the test __@pc2+0.6 smaller__
- @pc3 The AICPA's __@pc3+0.4=yellow third-audit rule__ // is not in these rules
--- @try
# It is Year 3 at Koala Inc. __@ti3 What do we test?__
table The control | What we know | Test it now?
- @t1 Approving new suppliers | Tested in Year 1, // and nothing changed | @t1b It can wait
- @t2 Approving price changes | __@t2+1.0=yellow New software__ | @t2b __@t2b+0.2 Yes__
- @t3 Reviewing late sales | __@t3+1.2=yellow A significant risk__ | @t3b __@t3b+0.2 Yes, every year__
```

Do you need to do all of this every year, or can you use [ti0] an old test? [aic2] Koala follows the AICPA's rules, [yes2] and they say yes, within limits. [yrs] Here's how it [ti1] can count. [y1] You test a control in Year 1. [y2] If it hasn't changed, you can use that test in Year 2, [y3] and in Year 3. [y2b] But each year, you ask, and you also observe or inspect, to be sure that nothing changed. [y4] And you test it at least once in every third audit, so by Year 4, it's time. [chg] If the control changes, [chg2] you test it that year, [chg3] and then you start counting again. [sig] And if it's for a significant risk, one of the most serious ones, [sig2] you test it every year. [som] You can't test everything in one year, either, and then rest for two. So you test [som2] some of them in every audit. [pca] The PCAOB wants evidence [ti2] every year, [pc1] for each control that you rely on. [pc2] What you know from before can only make the test smaller. [pc3] There's no third-audit rule. [try] So let's say it's Year 3 at Koala. [ti3] What do you test? [t1] The approval of new suppliers was tested in Year 1, and nothing's changed. [t1b] It can wait. [t2] Price changes run on new software, [t2b] so test that. [t3] And the review of late sales is for a significant risk. [t3b] Test it, this year and every year.

## One sample, two tests (both)

```screen
# One invoice can __@ti1 answer two questions__
doc Sales invoice, 1 of 50 ;; Koala Inc.
- @j1 Did a supervisor approve the credit? | __@j1+0.8 The control__
- @j2 Does the amount agree with the // order and the shipping document? | __@j2+1.0 The sale__
text @dp A __@dp+0.4* dual-purpose test__ needs a sample big enough __@dp2 for both__
--- @sep2
# Then judge the results __@ti2* separately__
table What we find | What it is
- @x1 Right amount, but no approval | __@x1b=yellow A deviation__
- @x2 Approved, but the wrong price | __@x2b=yellow A misstatement__
```

One last thing. The same sample can [ti1] do two jobs. Say that you pick 50 of Koala's sales invoices. [j1] Did a supervisor approve the customer's credit? That tests the control. [j2] Does the amount agree with the order and the shipping document? That tests the sale itself. [dp] It's called a dual-purpose test, and the sample has to be big enough [dp2] for both. [sep2] Then you judge the results [ti2] separately. [x1] The amount is right, but nobody approved it? [x1b] That's a deviation. [x2] It's approved, but the price is wrong? [x2b] That's a misstatement.

## Recap (recap)

```screen
# Before you __@ti1 rely on a control__
recap
- @r1 :scale: You plan to rely on it | __@r1b* Test it__ first
- @r2 :message-circle: Asking | __@r2b=yellow* Never enough__ by itself
- @r3 :file-search: A review | Test __@r3b* the follow-up__, not the signature
- @r4 :percent: Too many deviations | Rely less, and __@r4b* test more payments__
- @r5 :calendar-clock: An early test | Find what changed, and __@r5b* test some more__
- @r6 :history: Last year's test | AICPA: at least __@r6b* every third audit__ // PCAOB: evidence __@r6c* every year__
```

Let's put it together. Before you [ti1] rely on a control, [r1] and do less of your other work, [r1b] test it. [r2] Asking is [r2b] never enough by itself, so watch, inspect, or do it again. [r3] When the control is a review, test [r3b] what happened after it. [r4] If there are too many deviations, you rely less, and you [r4b] test more payments. [r5] If you tested early, find out what changed, and [r5b] test some more. [r6] And how often? Under the AICPA's rules, at least once in [r6b] every third audit, and every year for a significant risk. Under the PCAOB's, you need evidence [r6c] every year.

## Send-off (outro)

[links] A signature is a good start. Now you know how to find out what's behind it. [next] Next time, a control was tested in October, or maybe last year, and we'll see how far that test can take us. [date] Catch your breath first.
