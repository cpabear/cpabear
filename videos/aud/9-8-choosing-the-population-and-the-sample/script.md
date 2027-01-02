---
number: 9.8
title: Choosing the population // and the sample
subtitle: The right list, the right unit, and random, systematic, or haphazard
bear: chart
voice: Tegan
spoken: shine
links: Audit Sampling Concepts: the chapter, practice questions, and a simulation
---

## Two choices come first (hook)

```screen
# __@sm A sample__ starts with __@ti1 two choices__
cards h=250
- @c1 ![customer-cards] __@c1+0.3 Which list?__ ;; It is called __@c1b* the population__
- @c2 ![sample-selection-jar] __@c2+0.3 How do you pick?__ ;; These are __@c2b* selection methods__
--- @dig
# In 1936, a magazine asked __@ti2 10 million people__
[left 38]
image newspaper 1:1 w=500
[right]
big @dig The Literary Digest
list plain
- @who Who should be the next president?
- @ans __@ans+0.4 Almost 2.4 million__ ballots came back
- @said They said Alf Landon, __@said2 with 54%__
small @dig Lohr and Brick, "Roosevelt Predicted to Win," // Statistics, Politics and Policy, 2017
--- @lost
# He lost, by __@lost+0.3=yellow a lot__
[left 38]
image campaign-stage 1:1 w=500
[right]
big @fr Franklin Roosevelt won // __@fr2 more than 60%__ of the vote
list plain
- @w1 The list was largely __@w1b=yellow phone books // and car owners__
- @w2 Only about __@w2b=yellow 1 in 4__ answered
- @like So the people in the sample // __@like2=yellow were not like all the voters__
```

An auditor tests a few items, and learns from them about all the rest. That's [sm] a sample. And before you test anything, [ti1] you have two choices to make. [c1] Which list do you pick from? [c1b] That list is called the population. [c2] And how do you pick? [c2b] Those ways are called selection methods. [dig] Get them wrong, and even a huge sample won't save you. In 1936, a magazine called the Literary Digest sent ballots to [ti2] 10 million people. [who] It asked who should be the next president, [ans] and almost 2.4 million ballots came back. [said] They said that Alf Landon would win, [said2] with 54% of the vote. [lost] He lost. [fr] Franklin Roosevelt won, with [fr2] more than 60%. So what went wrong? [w1] The magazine's list came largely from [w1b] phone books and lists of car owners. [w2] And only about [w2b] one person in four answered. [like] So the people in the sample [like2] weren't like all the voters, and a bigger pile of ballots couldn't fix that. [title] In this video, we'll audit one company, and choose [dir] the right list, and check that [comp] nobody is missing from it. We'll decide [units] what one item is, and [count] what counts as wrong. Then we'll see [pick] how to pick the items, and [stat] what makes a sample statistical.

## Each question needs its own list (dir)

```screen
# Panda Hardware Inc. __@a0 sells to builders__
[left 40]
image hardware-shop 1:1 w=540
[right]
list plain
- @a1 Builders buy now, and __@a1b pay later__
- @a2 At year-end, they owe it __@a2b $4,800,000__
- @a3 And it __@a3b owes its own suppliers__
--- @e1
# Do the builders __@e1b really owe this__?
svg h=430
<picture name="customer-cards" x="330" y="330" width="330" height="300" data-at="e2" />
<road y="200" from="540" to="1080" data-at="e3" />
<picture name="shipping-log" x="1300" y="330" width="360" height="300" data-at="e3" />
<text x="330" y="396" text-anchor="middle" data-at="e2">Start with the customer list</text>
<text x="1300" y="396" text-anchor="middle" data-at="e3">Was it really shipped?</text>
text @e1c This question is called __@e1d* existence__
--- @m1
# Did it __@m1b leave out a bill__?
svg h=430
<picture name="packages" x="330" y="330" width="330" height="300" data-at="m3" />
<road y="200" from="540" to="1080" data-at="m4" />
<picture name="ledger" x="1300" y="310" width="380" height="280" data-at="m4" />
<text x="330" y="396" text-anchor="middle" data-at="m3">Start with what came in</text>
<text x="1300" y="396" text-anchor="middle" data-at="m4">Is the bill in the books?</text>
text @m1c This question is called __@m1d* completeness__
--- @j0
# The missing bill __@j3b shows up in January__
timeline 0..10 pad=60
- @j1 1.5 ^ December 20 ;; Lumber comes in
- @j2 5 __@j2b=yellow December 31__ ;; The bill is not in the books
- @j3 8.5 ^ __@j3+0.3 January 15__ ;; The supplier gets paid
text @j4 So pick from __@j4b* the payments made after year-end__
--- @n0
# What if you picked from __@n0+0.4=yellow the recorded bills__?
[left 38]
image bills 1:1 w=500
[right]
list
- (x@n1) @n1 Test 40, and you miss it
- (x@n2) @n2 Test 80, and __@n2b=yellow you still miss it__
text @n3 This is __@n3b* nonsampling risk__: // the wrong test, not bad luck
```

Panda Hardware Inc. [a0] sells lumber and tools to builders. [a1] The builders buy now, and [a1b] pay later. [a2] At the end of the year, they owe Panda [a2b] $4,800,000. [a3] And Panda [a3b] owes money to its own suppliers. That gives us two questions. [e1] First, do the builders [e1b] really owe this? [e1c] That's called [e1d] existence. [e2] To answer it, you start with what's in the books: the list of customers. [e3] You pick from it, and for each one, you look for proof, such as the shipping record. [m1] Second, did Panda [m1b] leave out a bill that it owes? [m1c] That's called [m1d] completeness. Now Panda's own list can't help you, because a missing bill isn't on it. [m3] So you start outside the books, say with the goods that came in, [m4] and look for each one in the books. [j0] Here's another good place to start. [j1] Say that lumber came in on December 20, [j2] and at year-end, [j2b] nobody had recorded the bill. [j3] In January, the supplier gets paid, [j3b] and there it is. [j4] So you can also pick from [j4b] the payments made after year-end. [n0] And what if you picked from the recorded bills, by mistake? [n1] You test 40, and you miss it. [n2] So you test 80, and [n2b] you still miss it. [n3] That's [n3b] nonsampling risk. You ran the wrong test, and a bigger sample won't help.

## Is anybody missing? (comp)

```screen
# Who made __@b0 the list__?
[left 38]
image customer-cards 1:1 w=500
[right]
big @b1 Panda Hardware Inc. did
list plain
- @b2 3,010 customers are on it
- @b3 So first, get evidence // that __@b3b* it is complete__
--- @ft
# Add it up, and __@ft2 compare__
[left 52]
doc Customer list ;; Panda Hardware Inc.
- @f1 All 3,010 balances | __@f1b $4,800,000__
- @f2 The general ledger | __@f2b $4,800,000__
- (total) @f3 Difference | ((@f3b $0))
[right]
text @f1 Adding up the list // is called __@f1c* footing__
text @f4 They agree, so // __@f4b* you can pick from it__
--- @mi
# What if one store __@mi+0.5=yellow was left off__?
[left 52]
doc Customer list ;; Panda Hardware Inc.
- @g1 The whole list | __@g1b $4,500,000__
- @g2 The general ledger | __@g2b $4,800,000__
- (total) @g3 Difference | __@g3b=yellow $300,000__
[right]
text @g4 That store's customers // __@g4b=yellow could never be picked__
text @g5 So the sample __@g5b says nothing // about them__
--- @no
# These __@no2=yellow don't prove it__
list
- (x@h1) @h1 A manager __@h1b says__ that it is complete
- (x@h2) @h2 You __@h2b sort it__ by size
- (x@h3) @h3 You __@h3b take out__ the small balances
```

So you have the customer list. But who made [b0] the list? [b1] Panda's own staff did. [b2] It has 3,010 customers on it. [b3] So before you pick anybody, you need evidence that [b3b] nobody's missing. [ft] Here's how you get it. [f1] Add up every balance. That's called [f1c] footing the list, and it comes to [f1b] $4,800,000. [f2] Then [ft2] compare that with the general ledger. [f2b] It says $4,800,000, too. [f3] The difference is [f3b] zero, [f4] so [f4b] you can pick from it. [mi] Now, say that one store was left off. [g1] The list adds up to [g1b] $4,500,000, [g2] and the ledger still says [g2b] $4,800,000. [g3] You're [g3b] $300,000 short. [g4] That store's customers [g4b] could never be picked, [g5] so your sample would [g5b] say nothing about them. [no] And some things [no2] don't prove that a list is complete. [h1] A manager [h1b] says that it is. That's not enough alone. [h2] You [h2b] sort it by size. That's useful, but nobody new turns up. [h3] Or you [h3b] take out the small balances, and now even more is missing.

## What is one item? (units)

```screen
# One item is __@u0* a sampling unit__
cards h=230
- @u1 ![customer-cards] __@u1+0.4 One balance__ ;; What one customer owes
- @u2 ![calendar] __@u2+0.4 One day__ ;; For a control that // runs every day
- @u3 ![cash] __@u3+0.4 One dollar__ ;; For monetary unit sampling
--- @tn
# First, test __@tn+0.5 the ten biggest__
stack max=4800000 h=130 What the builders owe Panda Hardware Inc.
- @s1 gray 1800000 __@s1b $1,800,000__ ;; The 10 biggest
- @s3 green 3000000 __@s3b $3,000,000__ ;; The other 3,000
text @s2 Test __@s2d all 10__. This part is __@s2c=yellow not sampling__
text @s4 Pick __@s4b 60__ of the 3,000. Project them __@s5b* to the $3,000,000 only__
--- @da
# Software can look at __@da1 every entry__
[left 38]
image ai-schedule-magnifier 1:1 w=500
[right]
list plain
- @d1 It reads all __@d1b 25,000__ entries, // and flags __@d1c 90__ made on weekends
- @d2 You test the 90
- @d3 They tell you about the 90, // and __@d3b=yellow nothing about the rest__
```

Next, decide what one item is. That's called [u0] a sampling unit. [u1] For what the builders owe, it's one customer's balance. [u2] For a control that somebody performs every day, it's one day. [u3] And in monetary unit sampling, it's one dollar. [tn] Now look at who owes the most. [s1] Just 10 customers owe [s1b] $1,800,000. So you [s2] test [s2d] all 10. That's called selecting specific items, and it's [s2c] not sampling, because nobody in that group was skipped. [s3] The other 3,000 customers owe [s3b] $3,000,000. [s4] From those, you pick a sample of [s4b] 60. And whatever the 60 show, you project it [s5b] to the $3,000,000 only. The 10 big ones already speak for themselves. [da] It's the same when software helps you. [da1] It can look at every entry in the books. [d1] Say it reads [d1b] 25,000 of them, and flags [d1c] 90 that were made on weekends. [d2] You test those 90. [d3] They tell you about the 90, and [d3b] nothing about the rest.

## What counts as wrong? (count)

```screen
# Decide __@q0 what counts as wrong__ before you start
buckets h=230
- @q1 ![mailbox] A check in the mail
  - @q1b December 30 // to January 3
  - @q1c __@q1c+0.2* Not wrong__
- @q2 ![moved-accounts] The wrong customer
  - @q2b The total is still right
  - @q2c __@q2c+0.2* Not wrong here__, but ask why
- @q3 ![warehouse] Billed, never shipped
  - @q3b Nobody owes this
  - @q3c __@q3c+0.2=yellow Wrong__
--- @vo
# The test __@vo1 doesn't apply__: pick another
[left 38]
image strike-line 1:1 w=500
[right]
big @v1 You check that payments // were approved
list plain
- @v2 You pick a check that was __@v2b voided__
- @v3 It never needed an approval
- @v4 So you __@v4b* replace it__
--- @lo
# You __@lo1=yellow can't test it__: count it as wrong
[left 38]
image lost-records 1:1 w=500
[right]
big @l1 A flood ruined the papers, // and there is no other proof
list plain
- @l2 You __@l2b=yellow don't replace it__
- @l3 For a balance, it is __@l3b a misstatement__
- @l4 For a control, it is __@l4b a deviation__
--- @nr
# No answer? __@nr1 Look for other proof first__
[left 38]
image january-payment 1:1 w=500
[right]
list plain
- @r1 A builder __@r1b doesn't answer__ your letter
- @r2 Did the builder __@r2b* pay after year-end__?
- @r3 Is there a __@r3b* shipping record__?
- @r4 Only if nothing works, __@r4b=yellow count it as wrong__
```

And decide [q0] what counts as wrong before you start. Remember, we're asking if the builders really owe this money. [q1] One builder mailed a check [q1b] on December 30, and it came on January 3. At year-end, the money was still owed, so [q1c] that's not a misstatement. [q2] One payment was put on the wrong customer's account. [q2b] The total is still right, so [q2c] it's not a misstatement in this test. But ask why it happened, because it can be a sign of theft. [q3] And one bill is for lumber that never shipped. [q3b] Nobody owes that, so [q3c] it's wrong. [vo] Some items can't be tested the way you planned. Sometimes, the test just [vo1] doesn't apply. [v1] Say you're checking that payments were approved, [v2] and you pick a check that was [v2b] voided. [v3] It was never paid, so it never needed an approval. [v4] Make sure that it really was voided, and then [v4b] replace it with another one. [lo] But sometimes, the test applies, and you [lo1] can't do it. [l1] A flood ruined the papers, and there's no other proof. [l2] Then you [l2b] don't replace it. You count it as wrong. [l3] For a balance, it's [l3b] a misstatement. [l4] For a control, it's [l4b] a deviation, which means a failure. And ask if somebody is hiding something. [nr] What if you write to a builder, [r1] and [r1b] nobody answers? That's not wrong yet. [nr1] Look for other proof first. [r2] Did the builder [r2b] pay after year-end? [r3] Is there [r3b] a shipping record? [r4] Only if nothing works do you [r4b] count it as wrong.

## How do you pick? (pick)

```screen
# These two can be __@p0* statistical__
svg h=430
<text x="0" y="40" font-weight="500" data-at="p1">Random</text>
<text x="230" y="40" class="ax" data-at="p1b">Every item has the same chance</text>
<many name="file-text" count="40" across="40" x="0" y="72" size="30" step="38" green="6 13 16 34" data-at="p1" />
<text x="0" y="250" font-weight="500" data-at="p2">Systematic</text>
<text x="270" y="250" class="ax" data-at="p2b">Every tenth one, after a random start</text>
<many name="file-text" count="40" across="40" x="0" y="282" size="30" step="38" green="4 14 24 34" data-at="p2" />
--- @sy
# Pick __@sy1 every 50th customer__
eq @y1 3,000 customers | @y1b ÷ 60 | @y2 = ((@y2+0.3 50))
svg h=260
<text x="0" y="40" data-at="y3">Random start, from 1 to 50</text>
<trail y="140" stops="y3b 200, y4 590, y5 980, y6 1370" />
<text x="200" y="220" text-anchor="middle" data-at="y3b">17</text>
<text x="590" y="220" text-anchor="middle" data-at="y4">67</text>
<text x="980" y="220" text-anchor="middle" data-at="y5">117</text>
<text x="1370" y="220" text-anchor="middle" data-at="y6">167</text>
--- @cy
# Every seventh day is __@cy1=yellow the same day__
[left 46]
svg h=460 w=760
<text x="20" y="36" class="ax">Mon</text><text x="125" y="36" class="ax">Tue</text><text x="230" y="36" class="ax">Wed</text><text x="335" y="36" class="ax">Thu</text><text x="440" y="36" class="ax">Fri</text><text x="545" y="36" class="ax">Sat</text><text x="650" y="36" class="ax">Sun</text>
<many name="calendar" count="28" across="7" x="20" y="70" size="64" step="105" green="1 8 15 22" data-at="k1" />
[right]
list plain
- @k0 A manager counts the cash __@k0b every day__
- @k1 You pick every seventh day, // and get __@k2=yellow only Mondays__
- @k3 The other six days // __@k3b=yellow are never tested__
- @k4 Change the step, or // __@k4b* pick at random__
--- @hp
# These two can __@hp0=yellow never be statistical__
svg h=430
<text x="0" y="40" font-weight="500" data-at="x1">Haphazard</text>
<text x="270" y="40" class="ax" data-at="x1b">No system, <tspan data-at="x2">and no favorites</tspan></text>
<many name="file-text" count="40" across="40" x="0" y="72" size="30" step="38" green="9 15 27 38" data-at="x1" />
<text x="0" y="250" font-weight="500" data-at="x3">Block</text>
<text x="160" y="250" class="ax" data-at="x3b">All in a row, such as December</text>
<text x="0" y="400" data-at="x4">December may not look like the rest of the year</text>
<many name="file-text" count="40" across="40" x="0" y="282" size="30" step="38" green="37 38 39 40" data-at="x3" />
--- @mu
# Or pick __@mu1 every 50,000th dollar__
eq @z1 $3,000,000 | @z1b ÷ 60 | @z2 = ((@z2+0.3 $50,000))
table tight A customer owes | The chance of being picked
- @z3 $50,000 | __@z3b* Certain__
- @z4 $5,000 | __@z4b 1 in 10__
- @z5 $0 | __@z5b=yellow None__
```

Now, how do you pick? There are five ways. [p1] Random is the simplest. A computer picks the numbers, [p1b] and every item has the same chance. [p2] Systematic means that you start at a random place, [p2b] and take every tenth one from there, or every fiftieth. [p0] Both of these can be statistical. We'll come to what that means. [sy] Let's do it for Panda. [y1] There are 3,000 customers, and [y1b] you want 60 of them. [y2] So [sy1] you take every 50th one. [y3] Let a computer pick the start, from 1 to 50. [y3b] Say it's 17. [y4] Then it's 67, [y5] 117, [y6] 167, and so on down the list. [cy] But watch out for a pattern. [k0] At Panda, a manager counts the cash [k0b] every day, seven days a week. [k1] You start on a Monday, and pick every seventh day. [cy1] So you get [k2] only Mondays. [k3] If nobody counts the cash on Sundays, [k3b] you'd never know. [k4] So change the step, or [k4b] pick at random. [hp] The next two can [hp0] never be statistical. [x1] Haphazard means that you just pick, [x1b] with no system, [x2] but no favorites, either. So you don't skip the thick folders. [x3] A block is [x3b] a run of items, such as every bill in December. It's rarely good enough, [x4] because December may not look like the rest of the year. [mu] The last way picks dollars, not customers. It's monetary unit sampling. [z1] You have $3,000,000, and [z1b] you want 60 dollars out of it. [z2] So you take [mu1] every 50,000th dollar. [z3] A customer who owes $50,000 is [z3b] certain to be picked. [z4] One who owes $5,000 has [z4b] a chance of 1 in 10. [z5] And one who owes nothing [z5b] can't be picked at all.

## What makes it statistical? (stat)

```screen
# A statistical sample __@o0 passes two tests__
fork
- @o1 Were the items picked __@o1b at random__? | @o1n No > Nonstatistical
- @o2 (no) Did you __@o2b measure the sampling risk__? | @o2n No > Nonstatistical
- @o3 (end) __@o3b* Statistical__
--- @tr
# Random alone __@tr1=yellow is not enough__
[left 38]
image audit 1:1 w=500
[right]
list
- (v@t1) @t1 A computer picks __@t1b 60 customers__
- (x@t2) @t2 You judge the mistakes __@t2b=yellow yourself__, // and never measure the risk
text @t3 So it is __@t3b=yellow nonstatistical__
--- @bo
# You can __@bo1* use either one__
[left 38]
image scale 1:1 w=500
[right]
list plain
- @i1 The auditing standards __@i1b accept both__
- @i2 Neither one is __@i2b better evidence__
- @i3 If one needs 60 items, // the other needs __@i3b* about 60, too__
```

So what makes a sample statistical? [o0] It has to pass two tests. [o1] Were the items picked [o1b] at random? [o1n] If not, it's nonstatistical. [o2] And did you [o2b] measure the sampling risk? That's the risk that your sample, by bad luck, doesn't look like the whole. [o2n] If you didn't measure it, it's nonstatistical, too. [o3] Pass both, and [o3b] it's statistical. [tr] Here's the trap. [t1] A computer picks [t1b] 60 customers at random. [t2] You look at the mistakes, and judge [t2b] for yourself if they're too many. [tr1] Random alone isn't enough. [t3] You never measured the risk, so it's [t3b] nonstatistical. [bo] That doesn't make it a bad sample. You can [bo1] use either one. [i1] The auditing standards [i1b] accept both. [i2] Neither one gives you [i2b] better evidence. [i3] But nonstatistical isn't a way to do less work. If a statistical sample needs 60 items, the other needs [i3b] about 60, too.

## The right list, then the right pick (recap)

```screen
# The right list, and then __@ti1 the right pick__
recap
- @r1 :compass: Is it real? | Start __@r1b* in the books__
- @r2 :search: Is it all there? | Start __@r2b* outside the books__
- @r3 :calculator: The list | __@r3b* Add it up__, and compare with the ledger
- @r4 :file-x: The test doesn't apply | __@r4b* Replace__ the item
- @r5 :triangle-alert: You can't test it | Count it as __@r5b=yellow* wrong__
- @r6 :dices: Statistical | Random, and the __@r6b* risk is measured__
```

So first, get the right list. [r1] If you're asking whether something is real, start [r1b] in the books. [r2] If you're asking whether something was left out, start [r2b] outside the books. [r3] Before you pick, [r3b] add up the list, and compare it with the ledger. [ti1] Then pick your items. [r4] If the test doesn't apply to one, [r4b] replace it. [r5] If the test applies and you can't do it, count it as [r5b] wrong. [r6] And call the sample statistical only if it's random, and [r6b] the risk is measured.

## Where to go next (outro)

[links] A magazine had 2.4 million answers, and still got it wrong. So before you ask how many, ask which list, and how you picked. [next] In the next video, we'll test something that should never go wrong, not even once. [date] Until then, take care.
