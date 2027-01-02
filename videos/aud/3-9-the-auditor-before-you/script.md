---
number: 3.9
title: The auditor before you
subtitle: What to ask, who has to agree, and how to test opening balances
bear: coins
voice: Boyd
spoken: shine
links: Engagement Acceptance and Terms: the chapter, practice questions, and a simulation
---

## Taking over an audit (hook)

```screen
# Sometimes, a company __@s1 changes auditors__
[left 38]
image fires-auditor 1:1 w=480
[right]
big @s2 One firm leaves, and __@s2b another takes over__
list plain
- @p1 The __@p1b* predecessor__ did last year's audit
- @p2 The __@p2b* successor__ does this year's: __@p2c that is you__
--- @op
# You start with __@op1 numbers that you never checked__
[left 38]
image two-auditors-two-years 1:1 w=480
[right]
list plain
- @o1 Year 1 ends with its __@o1b closing balances__
- @o2 They are Year 2's __@o2b* opening balances__
- @o3 If they are wrong, __@o3b=yellow your year is wrong, too__
--- @tl
# The new auditor has four jobs, __@tl1 in this order__
timeline 0..12 pad=0
- @t1 1.5 w=270 __@t1+0.3 Ask__ ;; Talk to the // old auditor
- @t2 4.5 ^ w=270 __@t2+0.3 Decide__ ;; Take the job, // or turn it down
- @t3 7.5 w=270 __@t3+0.3 Read__ ;; Look at the // old auditor's files
- @t4 10.5 ^ w=270 __@t4+0.3 Test__ ;; Check the // opening balances
- @t5 span green 0..6 Before you accept
- @t6 span gray 6..12 After you accept
```

[s1] Sometimes, a company changes auditors. [s2] One firm leaves, [s2b] and another takes over. [p1] The firm that did last year's audit is called [p1b] the predecessor. [p2] The firm that comes in is [p2b] the successor. And today, [p2c] that's you. [op] Here's what makes it hard. You start with [op1] numbers that you never checked. [o1] Year 1 ends with its [o1b] closing balances. [o2] On the next morning, they're Year 2's [o2b] opening balances. [o3] And if they're wrong, [o3b] your year is wrong, too. [tl] So the new auditor has four jobs, [tl1] in this order. [t1] You talk to the old auditor. [t2] You decide whether to take the job. [t5] Those two come before you accept. [t3] Then you can read the old auditor's files, [t4] and you test the opening balances. [t6] Those come after. [title] In this video, we'll take over one audit. We'll see [panda] who has to agree, [ask] what to ask, and [limits] what to do when somebody won't answer. Then we'll look at [papers] the old files, and [why test] the opening balances. And we'll finish with [reports] your report, and [old] an old mistake.

## Who calls, and who agrees (panda)

```screen
# Panda Logistics Inc. __@a1 sells forklifts__
[left 38]
image forklift 1:1 w=480
[right]
big @a2 It is a __@a2b private company__
list plain
- @a3 Another firm __@a3b audited Year 1__
- @a4 It asks __@a4b Bear Partners LLP__ to audit Year 2
- @a5 That is __@a5b our firm__
--- @ar
# First, we have to __@ar1 talk to the old auditor__
svg h=520
<g data-at="b1"><picture name="audit" x="180" y="330" width="290" height="250" /><text x="180" y="385" text-anchor="middle" hl="b1+0.2">Bear Partners LLP</text></g>
<g data-at="b2"><picture name="boss" x="790" y="330" width="290" height="250" /><text x="790" y="385" text-anchor="middle" hl="b2+0.2">Panda Logistics Inc.</text></g>
<g data-at="b3"><picture name="leaving" x="1400" y="330" width="250" height="250" /><text x="1400" y="385" text-anchor="middle" hl="b3+0.2">The old auditor</text></g>
<arrow x="345" y="150" width="280" class="green" data-at="c1" text="1. May we?" />
<arrow x="955" y="150" width="280" class="green" data-at="c2" text="2. Go ahead" />
<arrow x="180" y="440" width="1220" class="gray" way="back" data-at="c3" text="3. A prompt and full answer" />
--- @mx
# Two things are easy to __@mx1=yellow mix up__
buckets h=230
- @m1 ![phonecall] Who makes the call?
  - @m1a __@m1b* The new auditor__
  - @m1c Don't wait to be called
- @m2 ![handshake] Who has to agree to it?
  - @m2a __@m2b* The client__
  - @m2c The old auditor can't stop the change
```

Here's our company. Panda Logistics [a1] sells forklifts. [a2] It's [a2b] a private company. [a3] Another firm [a3b] audited Year 1, [a4] and now Panda asks [a4b] Bear Partners to audit Year 2. [a5] That's [a5b] our firm. [ar] Before we say yes, we have to [ar1] talk to the old auditor. [b1] Here we are, [b3] and here's the old auditor. But it can't talk about a client without the client's permission. [b2] So Panda is in this, too. [c1] First, we ask Panda for permission. [c2] Panda tells the old auditor to answer everything. [c3] And then the old auditor answers us, promptly and in full. [mx] Two things are easy to [mx1] mix up here. [m1] Who makes the call? [m1a] [m1b] The new auditor does. [m1c] You don't wait for the old one to call you. [m2] And who has to agree to it? [m2a] [m2b] The client does. [m2c] The old auditor has no vote. It can't stop the change.

## Six questions for the old auditor (ask)

```screen
# Three questions are about __@q0 the people__
[left 38]
image review-talk 1:1 w=500
[right]
list numbers
- @q1 Is there any doubt about // __@q1b* management's integrity__?
- @q2 Did you __@q2b* disagree__ with them about // the accounting, or about the audit?
- @q3 Why do you think the company is // __@q3b* changing auditors__?
--- @qq
# Three are about __@qq1 what the old auditor found__
cards h=250
- @q4 ![gavel] __@q4+0.3 Broken rules__ ;; Fraud, or broken laws, // told to __@q4b* the board__
- @q5 ![weak-lock-or-left-open] __@q5+0.3 Weak controls__ ;; Significant deficiencies, // and __@q5b* material weaknesses__
- @q6 ![related-party-hidden-string] __@q6+0.3 Hidden ties__ ;; __@q6b* Related parties__ // __@q6c* Significant unusual // transactions__
--- @dc
# Then you __@dc1* write it all down__
[left 38]
image notes 1:1 w=460
[right]
list ticks
- @d1 What you __@d1b asked__
- @d2 What they __@d2b answered__
text @d3 The PCAOB says so, too: ask __@d3b before you accept__
```

So what do we ask? There are six questions, and [q0] three are about the people. [q1] Is there any reason to doubt [q1b] management's integrity? An audit leans on what managers tell you, so this one comes first. [q2] Did you [q2b] disagree with them about the accounting, or about the audit? [q3] And why do you think the company is [q3b] changing auditors? [qq] The other three are about [qq1] what the old auditor found. [q4] Was there any fraud, or any broken law, that it [q4b] told the board about? [q5] Were there serious weaknesses in the controls? The standards call those significant deficiencies, and the worst ones, [q5b] material weaknesses. [q6] And what does it know about [q6b] related parties, like a company that the owner's brother runs, and about [q6c] significant unusual transactions? [dc] Then you [dc1] write it all down, [d1] what you [d1b] asked, [d2] and what they [d2b] answered. [d3] The PCAOB has the same rule for public companies. You ask [d3b] before you accept.

## When somebody won't answer (limits)

```screen
# What if __@l0=yellow the client__ limits the call?
[left 38]
image confirmation-refusal-stop 1:1 w=480
[right]
big @l1 "Don't ask them about __@l1b=yellow the fraud__"
list
- (x@l2) @l2 Call anyway, and __@l2b=yellow go around the client__
- (x@l3) @l3 Accept now, and __@l3b=yellow look into it later__
- (v@l4) @l4 __@l4b* Ask why__, and take it very seriously
text @l5 Often, it is a reason to __@l5b turn the job down__
--- @lo
# What if __@lo1 the old auditor__ holds back?
[left 38]
image lawyer 1:1 w=460
[right]
big @v1 Say the two are __@v1b in a lawsuit__
list plain
- @v2 Then it may give __@v2b a limited answer__
- @v3 But it has to __@v3b* say that it is limited__
- @v4 And you ask yourself __@v4b what it left out__
```

Now, what if the answers don't come? Say [l0] the client limits the call. [l1] Panda's managers tell us, "Don't ask them about [l1b] the fraud." [l2] We can't [l2b] go around them, because the old auditor still needs their permission. [l3] And we don't accept the job now, and [l3b] look into it later. The questions come first. [l4] What we do is [l4b] ask why, and take the answer very seriously. [l5] A limit like that is often a reason to [l5b] turn the job down. [lo] It can also be [lo1] the old auditor who holds back. [v1] Say it's [v1b] in a lawsuit with Panda. [v2] Then it may give us [v2b] a limited answer. [v3] But it has to [v3b] say that the answer is limited, [v4] and we have to ask ourselves [v4b] what it left out.

## The old auditor's files (papers)

```screen
# We accept. Now we can ask for __@w0 the files__
[left 38]
image predecessor-auditor-handover 1:1 w=500
[right]
big @w1 Auditors call them __@w1b* workpapers__
list plain
- @w2 What the auditor __@w2b did, and what it found__
- @w3 Reading them is usual, but __@w3b* not required__
--- @wh
# Again, both of them __@wh1 have a say__
buckets h=230
- @x1 ![boss] The client
  - @x1a Has to __@x1b* give permission__ again
- @x2 ![filing-cabinet] The old auditor
  - @x2a Decides __@x2b* what you may see and copy__
  - @x2c Shares what __@x2d still matters__, like inventory
--- @le
# The old auditor may want __@le1 two letters__ first
cards h=250
- @e1 ![signs-report] __@e1b From the client__ ;; "Yes, you may // open the files"
- @e2 ![letter-desk] __@e2b From us__ ;; "This is how // we'll use them"
text @e3 Both are __@e3b* normal__
--- @ow
# The opinion is __@ow1* yours alone__
[left 38]
image report 1:1 w=440
[right]
list
- (v@y1) @y1 The files can __@y1b save you some work__
- (x@y2) @y2 Your report can't say that you __@y2b=yellow relied on the old firm__
```

Say the answers are good, and we accept the job. Now we can ask for [w0] the old auditor's files. [w1] Auditors call them [w1b] workpapers. [w2] They show what the auditor [w2b] did, and what it found. [w3] The call was required. Reading the files is usual, but it's [w3b] not required. [wh] Again, both of them [wh1] have a say. [x1] The client [x1a] has to [x1b] give permission again, this time for the files. [x2] And the old auditor, who owns them, [x2a] decides [x2b] what you may see, and what you may copy. [x2c] Usually, it shares whatever [x2d] still matters this year, like its work on inventory, or on a lawsuit. [le] First, it may ask for [le1] two letters. [e1] One is [e1b] from the client, and says that the files may be opened. [e2] The other is [e2b] from us, and says how we'll use them. [e3] Both are [e3b] normal. They don't mean that somebody is hiding something. [ow] And remember that the opinion is [ow1] yours alone. [y1] The files can [y1b] save you some work. [y2] But your report can't say that you [y2b] relied on the old firm.

## Why the opening balances matter (why)

```screen
# The new auditor needs to know __@g0 two things__
cards h=250
- @g1 ![scale] __@g1+0.3 Are they right?__ ;; No mistake that is __@g1b* material__ // to this year's statements
- @g2 ![two-books] __@g2+0.3 Same rules as last year?__ ;; Or a change that is handled // and __@g2b* disclosed properly__
--- @br
# Opening inventory __@br1 ends up in this year's cost__
bridge h=440 $
- @b1 (start) Opening // inventory | ((@b1b=black 300,000))
- @b2 Bought in // Year 2 | +1,200,000
- @b3 Closing // inventory | -400,000
- @b4 (total) Cost of // goods sold | ((@b4b 1,100,000))
--- @wr
# What if the opening inventory is __@wr1=yellow $50,000 too high__?
table Year 2 | In the books | Correct
- @h1 Opening inventory | $300,000 | @h1b ((@h1c=black $250,000))
- @h2 Bought in Year 2 | 1,200,000 | 1,200,000
- @h3 Closing inventory | (400,000) | (400,000)
- @h4 (total) Cost of goods sold | $1,100,000 | @h4b ((@h4c $1,050,000))
text @h5 So Year 2's profit is __@h5b=yellow $50,000 too low__
```

Now the opening balances. The new auditor needs to know [g0] two things about them. [g1] Are they right? You're looking for a mistake that's [g1b] material, so big that it matters to people who read this year's statements. [g2] And did the company use the same accounting rules as last year? If it changed one, the change has to be handled, and [g2b] disclosed properly. [br] Here's why you care about last year's numbers. They [br1] end up in this year's. [b1] Panda opens Year 2 with [b1b] $300,000 of forklifts. [b2] It buys another $1,200,000, [b3] and $400,000 are left at the end. [b4] So the cost of the ones it sold is [b4b] $1,100,000. [wr] Now say the opening number is [wr1] $50,000 too high. [h1] It should have been [h1b] [h1c] $250,000. [h2] The purchases are right, [h3] and the closing inventory is right. [h4] But the cost of goods sold [h4b] should be [h4c] $1,050,000. [h5] So the cost is too high, and Year 2's profit is [h5b] $50,000 too low. Yet nobody made a mistake in Year 2.

## How to test them (test)

```screen
# Did somebody __@k0 audit last year__?
buckets h=230
- @k1 ![pass-file] Yes
  - @k1a Start with __@k1b* the old auditor's files__
  - @k1c Then add __@k1d tests of your own__
- @k2 ![empty-page] No
  - @k2a There are __@k2b=yellow no audit files__ to read
  - @k2c So you __@k2d* test the balances yourself__
--- @re
# For receivables, __@re1 follow the cash__
[left 38]
image cash 1:1 w=440
[right]
stack max=180000 Customers owed $180,000 on January 1
- @r1 green 176000 __@r1b $176,000__ ;; Paid by March
- @r2 gray 4000 __@r2b $4,000__
text @r3 The cash came in, so __@r3b* the customers really owed it__
--- @in
# For inventory, __@in1 count now and work back__
bridge h=420
- @i1 (start) Counted on // March 31 | ((@i1b=black 42))
- @i2 Sold since // January 1 | +25
- @i3 Bought since // January 1 | -17
- @i4 (total) There on // January 1 | ((@i4b 50))
text @i5 50 forklifts × $6,000 = __@i5b* $300,000__
--- @ne
# Three things are __@ne1=yellow not enough by themselves__
table What you have | Why it isn't enough
- @n1 __@n1+0.2 The old auditor's report__ | It is an opinion, __@n1b=yellow not the evidence__
- @n2 __@n2+0.2 A letter from management__ | It __@n2b=yellow backs up evidence__, but can't replace it
- @n3 __@n3+0.2 A customer's letter on December 31__ | It proves __@n3b=yellow the end of the year__, not the start
```

So how do you test a balance from before your time? First, ask whether somebody [k0] audited last year. [k1] If they did, [k1a] start with [k1b] the old auditor's files, [k1c] and add [k1d] tests of your own where you need them. [k2] If nobody did, [k2a] there are [k2b] no audit files to read, [k2c] so you [k2d] test the balances yourself. [re] For receivables, you can [re1] follow the cash. [r1] Customers owed Panda $180,000 on January 1, and by March, they'd paid [r1b] $176,000 of it. [r2] Only [r2b] $4,000 is open. [r3] So the cash tells you that [r3b] they really owed it. [in] For inventory, you [in1] count it now, and work back. [i1] On March 31, we count [i1b] 42 forklifts. [i2] Panda has sold 25 since January 1, so we add those back. [i3] It has bought 17, so we take those out. [i4] On January 1, there must have been [i4b] 50. [i5] At $6,000 each, that's [i5b] $300,000, just what the books say. [ne] But three things are [ne1] not enough by themselves. [n1] One is the old auditor's report. It gives you an opinion, [n1b] not the evidence. [n2] One is a letter from Panda's managers. It [n2b] backs up other evidence, but it can't replace it. [n3] And one is a letter from a customer about December 31. That proves [n3b] the end of the year, not the start.

## What it does to your report (reports)

```screen
# If it goes badly, there are __@w10 three opinions__
cards h=250
- @w11 ![one-bad-apple] __@w11+0.3 Qualified__ ;; All fine, __@w11b except // for one thing__
- @w12 ![padlock] __@w12+0.3 Disclaimer__ ;; __@w12b We can't say__ // if it is right
- @w13 ![torn-report] __@w13+0.3 Adverse__ ;; The statements are // __@w13b=yellow wrong as a whole__
--- @pf
# First, say we can't prove __@f0=yellow the opening inventory__
[left 38]
image watched-count 1:1 w=480
[right]
big @f1 We only counted it __@f1b at the end__ of Year 2
table Statement | Our opinion
- @f2 Balance sheet // at the end of Year 2 | __@f2b* Unmodified__
- @f3 Income and cash flows | __@f3b=yellow* Qualified, // or a disclaimer__
--- @mi
# Or we find a mistake, and the company __@mi1=yellow won't fix it__
[left 38]
image quarrel 1:1 w=480
[right]
big @mi2 The opening inventory is __@mi2b $50,000 too high__
list plain
- @mi5 That is __@mi5b material__ to Year 2's profit
- @mi3 So the opinion is __@mi3b=yellow* qualified, or adverse__
--- @fk
# Two questions __@fk1 settle it__
fork
- @z1 Do you have __@z1b enough evidence__? | @z1n No > Qualified, or __@z1c=yellow* a disclaimer__
- @z2 Are the balances __@z2b right__? | @z2n No > Qualified, or __@z2c=yellow* adverse__
- @z3 (end) No effect __@z3b* on your report__
```

A clean opinion is called unmodified. But if this goes badly, there are [w10] three others. [w11] Qualified means that everything is fine, [w11b] except for one thing. [w12] A disclaimer means that [w12b] we can't say. [w13] And adverse means that the statements are [w13b] wrong as a whole. [pf] First, say we can't prove [f0] the opening inventory. [f1] We were hired too late, and we only counted it [f1b] at the end of Year 2. [f2] That's enough for the balance sheet at the end of the year, so there, the opinion can be [f2b] unmodified. [f3] But the opening inventory runs through income and cash flows. There, the opinion is [f3b] qualified, or it's a disclaimer. [mi] Now say we do have the evidence, and it shows a mistake that Panda [mi1] won't fix. [mi2] The opening inventory is [mi2b] $50,000 too high, [mi5] and that's [mi5b] material to Year 2's profit. [mi3] Then the opinion is [mi3b] qualified, or adverse. [fk] So two questions [fk1] settle it. [z1] Do you have [z1b] enough evidence? [z1n] If not, it's qualified, or [z1c] a disclaimer. [z2] Are the balances [z2b] right? [z2n] If not, it's qualified, or [z2c] adverse. [z3] And if both answers are yes, last year has [z3b] no effect on your report.

## Problems from last year (old)

```screen
# The old report had __@j0=yellow a problem in it__
[left 38]
image farmland 1:1 w=480
[right]
big @j1 The company's land is carried // __@j1b $400,000 above its cost__
list plain
- @j2 So Year 1's report was __@j2b=yellow qualified__
- @j3 Still wrong in Year 2? __@j3b=yellow* Qualify again__
- @j4 Corrected? __@j4b* An unmodified opinion__, // with an __@j4c emphasis-of-matter paragraph__
--- @er
# You find a mistake that __@er1 the old auditor missed__
[left 38]
image old-folder 1:1 w=480
[right]
list numbers
- @u1 Ask the client to __@u1b* tell the old auditor__
- @u2 __@u2b* All three__ of you talk it through
- @u3 The client refuses? Think about __@u3b=yellow leaving the job__
--- @bk
# The fix belongs __@bk1 in Year 1__
buckets h=230
- @o5 ![error-correction-eraser] Correct Year 1
  - @o5a __@o5b* Restate it__, if you show both years
  - @o5c Or fix the __@o5d* opening retained earnings__
- @o6 ![worried] Charge it to Year 2
  - @o6a __@o6b=yellow Then Year 2 is wrong as well__
```

Two more things can come over from last year. The first is an old report with [j0] a problem in it. [j1] Panda carries its land at [j1b] $400,000 above its cost, and GAAP doesn't allow that. [j2] So the old auditor's opinion on Year 1 was [j2b] qualified. Is that our problem? [j3] If the land is still wrong in Year 2, and it's still material, yes. [j3b] We qualify again. [j4] If Panda has corrected it, we can give [j4b] an unmodified opinion, and add a paragraph that points to the change. That's called [j4c] an emphasis-of-matter paragraph. [er] The second is a mistake that [er1] the old auditor missed. [u1] You don't just call them. You ask the client to [u1b] tell the old auditor. [u2] Then [u2b] all three of you talk it through. [u3] And if the client refuses, you think about what that means for your audit, and even about [u3b] leaving the job. [bk] Either way, the fix belongs [bk1] in Year 1. [o5] [o5a] Panda [o5b] restates Year 1, if it shows both years. [o5c] If it shows only Year 2, it corrects [o5d] the opening retained earnings. [o6] It can't just charge the mistake to Year 2. [o6a] [o6b] Then Year 2 is wrong as well.

## Taking over, step by step (recap)

```screen
# The auditor before you
recap
- @r1 :phone: The call | @r1b Before you accept, __@r1c* with the client's permission__
- @r2 :list-checks: Six questions | @r2b Three on __@r2c* the people__, three on __@r2d* what was found__
- @r3 :hand: A limited answer | @r3b __@r3c=yellow* Ask why__, and take it seriously
- @r4 :folder-open: The old files | @r4b After you accept, but __@r4c* the opinion is yours__
- @r5 :scale: Opening balances | @r5b The files, later cash, and __@r5c* counting back__
- @r6 :file-text: Your report | @r6b Qualified, or worse: __@r6c=yellow* a disclaimer__, or __@r6d=yellow* adverse__
```

Let's go over it once more. [r1] The call comes [r1b] before you accept, and [r1c] with the client's permission. [r2] You ask six questions, [r2b] three about [r2c] the people, and three about [r2d] what the old auditor found. [r3] If somebody limits the answer, [r3b] [r3c] ask why, and take it seriously. [r4] You can read the old files [r4b] after you accept, but [r4c] the opinion is yours. [r5] You test the opening balances with [r5b] those files, with cash that came in later, and by [r5c] counting back. [r6] And if there's still a problem, [r6b] the opinion is qualified. Or worse, with no evidence, it's [r6c] a disclaimer, and with a mistake, it's [r6d] adverse.

## Where to go next (outro)

[links] So when you take over an audit, you take over its first numbers, too. Ask before you accept, and test them before you sign. [next] In the next video, a client signs up for an audit, and then wants less than that. Can it still change its mind? [date] See you there.
