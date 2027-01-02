---
number: 8.14
title: An exception: // one mistake, or a pattern?
subtitle: Ask why it happened, and decide what else it touches
bear: checklist
voice: Gillian
spoken: shine
links: Substantive Procedures: the chapter, practice questions, and a simulation
---

## When two numbers don't match (hook)

```screen
# An exception is __@t0 a difference__
buckets h=230
- @a1 ![ledger] What the company's books say
  - @a2 This store owes __@a2b $26,000__
- @b1 ![letter] What the evidence says
  - @b2 The store says __@b2b=yellow $20,000__
text @t2 It may be nothing, or __@t2b the first sign of a pattern__
--- @qs
# We ask __@q0 three questions__ about it
[left 38]
image magnifier 1:1 w=480
[right]
list numbers
- @q1 Are the books __@q1b really wrong__?
- @q2 __@q2b* Why__ did it happen?
- @q3 What else __@q3b* does it touch__?
--- @co
# Meet __@ko Kodiak Distribution Inc.__
[left 38]
image tagged-tents 1:1 w=480
[right]
big @k1 It sells tents __@k1b to stores__
list plain
- @k2 On December 31, Year 2, // the stores owe it __@k2b $4,000,000__
- @k3 Not public, so we follow __@k3b AICPA__ standards ;; @k3c American Institute of CPAs
```

When auditors test a number, they compare [a1] what the company's books say [b1] with what the evidence says. Here, [a2] the books say that a store owes [a2b] $26,000. [b2] The store says [b2b] $20,000. That's an exception, which just means [t0] a difference. [t2] It may be nothing. It may be one small mistake. Or it may be [t2b] the first sign of a pattern. [qs] So we ask [q0] three questions. [q1] Are the books [q1b] really wrong? [q2] [q2b] Why did it happen? [q3] And what else [q3b] does it touch? [co] Our client is [ko] Kodiak Distribution Inc. [k1] It sells tents, and other camping gear, [k1b] to stores. [k2] At the end of Year 2, those stores owe it [k2b] $4,000,000. [k3] It isn't a public company, so we follow the standards of [k3b] the AICPA, [k3c] the American Institute of CPAs. [title] In this video, we'll see [three] three differences, [real] which of them are really wrong, [project] and what they say about the whole account. Then, [oneoff] a mistake that looks like bad luck, [why] one that's a pattern, [control] what it means for the controls, [early] and what changes if we find it early.

## Three differences (three)

```screen
# We ask about $400,000 of it
stack max=4000000 What the stores owe: $4,000,000
- @s1 green 400000 10%
- @s2 gray 3600000 $3,600,000 ;; We never see these
list plain
- @s1 Our sample: stores that owe __@s1b $400,000__
- @s0 We write to the stores, and ask __@s0b how much they owe__
- @s3 The sample is __@s3b 10%__ of the account
--- @an
# Three answers __@e0=yellow don't match__
cards h=230
- @e1 ![mailbox] __@e1b A late check__ ;; @e1c $6,000
- @e2 ![price-list] __@e2b A wrong price__ ;; @e2c $3,000, // on two bills
- @e3 ![invoice] __@e3b Billed twice__ ;; @e3c $5,000
```

We can't check with every store, so we take a sample. [s1] We pick stores that owe [s1b] $400,000 in all. [s2] The other $3,600,000, we never see. [s0] Then we write to those stores, and ask [s0b] how much they owe. [s3] So our sample is [s3b] 10% of the account. [an] Most of the answers agree with the books. But three of them [e0] don't match. [e1] One store says that [e1b] its check is in the mail. [e1c] That's $6,000. [e2] One says that it was charged [e2b] the wrong price, [e2c] on two bills. That's $3,000 too much. [e3] And one was [e3b] billed twice for the same order, [e3c] for $5,000.

## Are the books really wrong? (real)

```screen
# The store says that __@r0 it has paid__
table  | What is owed
- @r1 In Kodiak Distribution Inc.'s books | $26,000
- @r2 Check mailed on December 30 | (6,000)
- @r3 (total) In the store's books | ((@r3b $20,000))
--- @wh
# Where was the check __@w0 at year-end__?
timeline 0..6 pad=0
- @w1 1 w=320 December 30 ;; The store mails it
- @w2 2 w=320 row=2 December 31 ;; The year ends
- @w3 5 w=320 January 3 ;; It arrives
- @w4 span green 1..5 __@w4b In the mail__
list plain
- @w5 So the books were __@w5b* right__
- @w6 This is a __@w6b* timing difference__, not a misstatement
--- @nc
# But what if no check __@n0=yellow ever came__?
[left 38]
image shrug 1:1 w=480
[right]
list plain
- @n1 The store may be __@n1b wrong__
- @n2 Kodiak Distribution Inc. may have // put it __@n2b in another store's account__
- @n3 Or somebody __@n3b=yellow stole it__
--- @to
# So __@o0 $8,000__ of it is really wrong
table The difference | Amount | Misstatement
- @o1 A late check | $6,000 | __@o1b None__
- @o2 A wrong price | 3,000 | __@o2b $3,000__
- @o3 Billed twice | 5,000 | __@o3b 5,000__
- @o4 (total) In our sample | | ((@o4b $8,000))
```

Start with the first question. Are the books really wrong? Take the store with the check. [r1] Kodiak's books say $26,000. [r2] The store mailed a check for $6,000 on December 30, [r0] so in its own books, that's already paid. [r3] It shows [r3b] $20,000. [wh] So where was the check [w0] at year-end? We look at Kodiak's bank deposits. [w1] The store mailed it on December 30. [w2] The year ended on December 31. [w3] And it arrived on January 3. [w4] So at year-end, it was still [w4b] in the mail. [w5] Kodiak hadn't been paid yet, and its books were [w5b] right. [w6] We call this [w6b] a timing difference. It isn't a misstatement, which is a number that's really wrong. [nc] But what if no check [n0] ever came? Then we'd keep looking. [n1] Maybe the store is [n1b] wrong. [n2] Maybe Kodiak put the money [n2b] in another store's account. [n3] Or maybe somebody [n3b] stole it. So we always follow the money to the bank. [to] Now we can add up what's wrong. [o1] The late check is [o1b] nothing. [o2] The wrong price is [o2b] $3,000. [o3] The bill that went out twice is [o3b] $5,000. [o4] That makes [o0] [o4b] $8,000.

## From the sample to the whole account (project)

```screen
# The sample __@p0 speaks for the rest__
eq @p1 $8,000 | @p2 ÷ $400,000 | @p3 = __@p3b 2%__
eq @p4 $4,000,000 | @p5 × 2% | @p6 = ((@p6b $80,000))
text @p7 This is the __@p7b* projected misstatement__
--- @tw
# Don't add the __@d0=yellow $8,000 again__
columns h=340 $
- @d1 green Right | ((@d1b 80000))
- @d2 gray Wrong | ((@d2b=black 88000))
text @d3 The $80,000 __@d3b* already has the $8,000 in it__
--- @li
# Is $80,000 __@l0 too much__?
stack max=120000 The most that we can accept in this account: $120,000
- @l1 green 80000 __@l1b $80,000__ ;; Projected
- @l2 gray 40000 __@l2b $40,000__ ;; Room that is left
list plain
- @l3 $120,000 is the __@l3b* tolerable misstatement__
- @l4 The closer we get to it, the more __@l4b=yellow the real amount may pass it__
--- @kp
# Every misstatement goes __@kp0 on a list__
[left 38]
image checklist 1:1 w=460
[right]
list plain
- @kp1 We ask Kodiak Distribution Inc. // __@kp1b to correct its books__
- @kp2 We __@kp2b* list every misstatement__ that we find
- @kp3 At the end, we look at them __@kp3b all together__
```

But $8,000 is only what we found in the sample. What about the stores that we didn't ask? [p0] The sample speaks for them, too. [p1] We take the $8,000, [p2] and divide it by the $400,000 that we checked. [p3] So [p3b] 2% of our sample was wrong. [p4] Then we take the whole account, [p5] and say that 2% of it is wrong, too. [p6] That's [p6b] $80,000. [p7] It's called [p7b] the projected misstatement. [tw] There's one easy mistake here. Don't add [d0] the $8,000 again. [d1] The answer is [d1b] $80,000, [d2] and not [d2b] $88,000. [d3] The $80,000 is for the whole account, so [d3b] it already has the $8,000 in it. [li] Is $80,000 [l0] too much? When we planned this test, we decided on the most that we could accept in this account. [l3] That's called [l3b] tolerable misstatement. Here, it's $120,000. [l1] We're at [l1b] $80,000, [l2] so there's [l2b] $40,000 of room left. [l4] But remember that this is only an estimate. The closer we get to the limit, the more likely it is that [l4b] the real amount is over it. [kp] So what happens with these numbers? [kp1] We ask Kodiak [kp1b] to correct its books. [kp2] And we keep [kp0] [kp2b] a list of every misstatement in the audit. [kp3] At the end, we look at them [kp3b] all together.

## A mistake that looks like bad luck (oneoff)

```screen
# On July 18, __@u0=yellow the power went out__
[left 38]
image unplugged 1:1 w=460
[right]
list plain
- @u1 The computer stopped // __@u1b in the middle of the bills__
- @u2 A clerk __@u2b started it again__
- @u3 One store got the same bill twice: __@u3b $5,000__
--- @on
# It happened __@v0 only once__
[left 38]
image boss 1:1 w=480
[right]
list plain
- @v1 We check __@v1b every bill__ from July 18
- @v2 We find __@v2b no other duplicates__
- @v3 The manager: "That was bad luck. // __@v3b=yellow Leave it out__ of your estimate."
--- @st
# Under U.S. standards, __@x0* it stays in__
stack max=80000 Our estimate: $80,000
- @x1 gray 30000 __@x1b $30,000__ ;; From the wrong price
- @x2 green 50000 __@x2b $50,000__ ;; From the double bill
stack max=80000 Without the double bill: __@x3=yellow not allowed__
- @x4 gray 30000 $30,000
--- @wy
# Who lets you __@y0 leave it out__?
table The standards | Can we leave it out?
- @y1 AICPA | __@y1b=yellow No__
- @y2 PCAOB, for public companies // (Public Company Accounting Oversight Board) | __@y2b=yellow No__
- @y3 International | Only in __@y3b extremely rare__ cases
list plain
- @y4 The sample stands for __@y4b* bills that we never saw__
- @y5 There may have been __@y5b other bad days__
```

Now the second question. Why did it happen? Let's look at the store that was billed twice. [u0] On July 18, the power went out. [u1] The computer stopped [u1b] in the middle of the day's bills. [u2] A clerk [u2b] started it again, [u3] and one store got the same bill twice. That was the [u3b] $5,000. [on] Could there be more like it? [v1] We check [v1b] every bill from July 18, [v2] and we find [v2b] no others. So it happened [v0] only once. [v3] Then the manager says, "That was just bad luck. [v3b] Leave it out of your estimate." Can we? [st] No. Under U.S. standards, [x0] it stays in. [x1] In our estimate, the wrong price stands for [x1b] $30,000, [x2] and the double bill stands for [x2b] $50,000. [x4] If we left it out, we'd be down to $30,000, [x3] and that's not allowed. [wy] So who [y0] does let us? [y1] The AICPA's standards [y1b] don't let you leave it out. [y2] Neither do [y2b] the PCAOB's, for public companies. [y3] International standards do, but only in [y3b] extremely rare cases. Why are U.S. standards so strict? [y4] Because the sample stands for [y4b] thousands of bills that we never saw. We know about one bad day. [y5] But there may have been [y5b] others. And if we could leave out bad luck, soon everything would look like bad luck.

## A mistake that is a pattern (why)

```screen
# Two bills had __@z0=yellow the old price__
[left 38]
image price-list 1:1 w=480
[right]
big @z1 The store is __@z1b North Coast Retail__
list plain
- @z2 From October 1, its price is __@z2b 5% lower__
- @z3 Nobody __@z3b=yellow changed it in the computer__
--- @sh
# The two causes reach __@h0 very different places__
buckets h=230
- @h1 ![unplugged] The power cut
  - @h2 __@h2b One day__, in July
- @h3 ![price-list] The old price
  - @h4 __@h4b=yellow Every bill__ to this store, // since October 1
--- @al
# So we look at __@g0* the whole group__
big @g0b North Coast Retail: __@g0c 14 bills__ since October 1
eq @g1 $360,000 | @g2 × 5% | @g3 = ((@g3b $18,000))
list plain
- @g4 For this group, we don't estimate. We __@g5b* know__.
- @g6 For the rest, we still __@g6b go by the sample__
--- @sm
# Ask what the mistakes __@m0 have in common__
cards h=230
- @m1 ![gear-shop] __@m1b One customer__
- @m2 ![warehouse] __@m2b One place__
- @m3 ![calendar] __@m3b One period__
--- @fr
# Or did somebody do it __@f0=yellow on purpose__?
[left 38]
image ghost-employee-payroll 1:1 w=500
[right]
big @f1 Then it is __@f1b=yellow fraud__
list plain
- @f2 Even a small amount __@f2b can matter__
- @f3 We think again about __@f3b* the risk of fraud__
- @f4 And we tell __@f4b* the right people__ at the company
```

If everything stays in the estimate, why do we ask about the cause? Because the cause tells us where else to look. [z0] Take the two bills with the wrong price. [z1] Both went to one store, [z1b] North Coast Retail. [z2] It has a contract, and from October 1, its price is [z2b] 5% lower. [z3] But nobody [z3b] changed it in the computer. [sh] So look at how far [h0] each cause reaches. [h1] The power cut touched [h2] [h2b] one day in July. [h3] But the old price is on [h4] [h4b] every bill to this store, since October 1. That's a pattern. [al] And when there's a pattern, we can look at [g0] the whole group. [g0b] Kodiak lists every bill to North Coast Retail since October 1. There are [g0c] 14, and none has been paid yet. [g1] They come to $360,000. [g2] Each one is 5% too high, [g3] so together, they're too high by [g3b] $18,000. [g4] For this group, we don't have to estimate. We [g5b] know. [g6] For the rest of the account, we still [g6b] go by the sample. [sm] So when you find more than one mistake, ask what they [m0] have in common. [m1] It may be [m1b] one customer, as it was here. [m2] It may be [m2b] one place, like a single warehouse. [m3] Or [m3b] one period, like the weeks when somebody new did the job. [fr] And there's one more cause to think about. Did somebody do it [f0] on purpose? [f1] Then it's [f1b] fraud, [f2] and even a small amount [f2b] can matter, because it tells us whom we can't trust. [f3] We think again about [f3b] the risk of fraud in the whole audit, [f4] and we tell [f4b] the right people at the company, above whoever did it.

## What it says about the controls (control)

```screen
# Somebody should have __@c0=yellow caught the old price__
[left 38]
image careless 1:1 w=480
[right]
list plain
- @c1 A manager __@c1b reviews the prices__ every month
- @c2 The old price stayed __@c2b=yellow for three months__
- @c3 So that control __@c3b=yellow isn't working__
--- @cw
# That changes __@c4 three things__
list numbers
- @c5 We can't __@c5b rely on the control__
- @c6 Control risk __@c6b goes up__ ;; @c6c The risk that the company's own checks miss a mistake
- @c7 It may be __@c7b* a control deficiency__ ;; @c7c A weakness in the company's controls
--- @pu
# In a public company, it can be __@i0=yellow more serious__
[left 38]
image pcaob-board 1:1 w=480
[right]
list plain
- @i1 We find __@i1b a material misstatement__
- @i2 The company's own controls // __@i2b=yellow would not have found it__
- @i3 PCAOB: a sign of __@i3b* a material weakness__
```

Now the third question. What else does it touch? Start with the controls. [c0] Somebody at Kodiak should've caught the old price. [c1] A manager [c1b] reviews the price list every month. [c2] But the old price stayed there [c2b] for three months. [c3] So that control [c3b] isn't working. [cw] That changes [c4] three things. [c5] We can't [c5b] rely on that review, even if it passed our test earlier. [c6] Control risk [c6b] goes up. [c6c] That's the risk that the company's own checks miss a mistake. [c7] And this may be [c7b] a control deficiency, [c7c] a weakness that the company has to fix. [pu] In a public company, it can be [i0] more serious. [i1] Say that we find [i1b] a material misstatement, one that's big enough to matter. [i2] And the company's own controls [i2b] wouldn't have found it. [i3] Under the PCAOB's standards, that's a sign of [i3b] a material weakness, the worst kind of control problem.

## If we find it early (early)

```screen
# What if we ask the stores __@j0 in September__?
timeline 8..13 pad=0
- year gray 8..13 Year 2
- @j1 9 w=400 __@j1b September 30__ ;; @j1c $45,000 of returns // __@j1d=yellow were never recorded__
- @j2 12 w=320 December 31 ;; Year-end
- @j3 span gray 9..12 Our plan: __@j3b compare totals__
--- @cg
# Fixing the $45,000 __@x5=yellow is not enough__
[left 38]
image calendar 1:1 w=460
[right]
list numbers
- @x6 Think again about __@x6b the risk__
- @x7 Check the returns __@x7b* from October to December__
- @x8 Ask more stores __@x8b* on December 31__
```

One last case. What if we ask the stores early, [j0] in September? [j1] That's allowed when the risk is low. We write to them on [j1b] September 30. [j2] For the months up to December 31, [j3] we plan only to [j3b] compare the totals, and see if they make sense. [j1c] But then the answers show $45,000 of returns that [j1d] were never recorded. We didn't expect that. [cg] So is it enough for Kodiak to fix [x5] the $45,000? No. Whatever went wrong may still be going on. [x6] So we think again about [x6b] the risk, and we change our plan. [x7] We check the returns [x7b] from October to December, one by one. [x8] And we ask more stores [x8b] on December 31.

## The whole thing on one screen (recap)

```screen
# One mistake, __@ti1 or a pattern__?
recap
- @r11 :clock: Timing difference | The books are right, so it __@z11* doesn't count__
- @r12 :calculator: Projection | The sample's rate, on __@z12* the whole account__
- @r13 :zap: Bad luck | Under U.S. standards, it __@z13* stays in__
- @r14 :search: A pattern | Look at __@z14* the whole group__
- @r15 :shield-alert: Controls | One that missed it __@z15=yellow* isn't working__
- @r16 :calendar: Found early | __@z16* Change the plan__ for the rest of the year
```

So when two numbers don't match, is it one mistake, [ti1] or a pattern? [r11] First, if it's only timing, the books are right, and it [z11] doesn't count. [r12] If they're wrong, take the sample's rate, and use it on [z12] the whole account. [r13] A mistake that looks like bad luck [z13] stays in the estimate. [r14] If the mistakes have something in common, look at [z14] the whole group. [r15] A control that missed a mistake [z15] isn't working. [r16] And if you find it early, [z16] change the plan for the rest of the year.

## Where to go next (outro)

[links] You'll find practice questions on this with the chapter, on our website. [next] In the next video, the audit is almost done. We'll take one last look at the whole picture, and find two things that don't make sense.
