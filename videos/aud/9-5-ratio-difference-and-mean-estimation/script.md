---
number: 9.5
title: Ratio, difference, and mean: // project the error three ways
subtitle: One sample, three estimates, and when to use each
bear: idea
voice: Boyd
spoken: shine
links: Sampling for Substantive Tests: the chapter, practice questions, and simulations
---

## One sample, three answers (hook)

```screen
# How much is wrong __@ti0 in the whole account__?
cards h=150
- @h1 :divide: __@h1b Mean-per-unit__ ;; Project the average
- @h2 :percent: __@h2b Ratio__ ;; Project the percentage
- @h3 :dollar-sign: __@h3b Difference__ ;; Project the dollars
text @est Three ways to __@est2* estimate__, from one sample
--- @pl
# The books say __@ti1 $1,200,000__
[left 42]
image piano-store 1:1 w=520
[right]
big Polar Inc.
list plain
- @pl It sells __@pl2 musical instruments__
- @i4 It has __@i42 4,000__ of them
- @tst We are its auditors, // and we test __@t100 100__
--- @smp
# The sample is __@ti2 $1,600 too high__
[left 40]
image instrument-count 1:1 w=500
[right]
table Our 100 instruments |
- @s1 On the books | ((@b32=black $32,000))
- @s2 Should be | ((@b30 $30,400))
- (total) @s3 Too high by | __@s32* $1,600__
--- @thr
# Now ask about all 4,000: __@ti3 three answers__
table If we project | The inventory should be
- @a1 The average instrument | ((@a12 $1,216,000))
- @a2 The percentage that is right | ((@a22 1,140,000))
- @a3 The dollars that are wrong | ((@a32 1,136,000))
text @dis The first one is __@dis2=yellow* more than the books say__, from a sample that was too high
```

You tested a sample, and you know how much of it is wrong. So how much is wrong [ti0] in the whole account? [est] There are three classic ways to [est2] estimate that: [h1] [h1b] mean-per-unit, [h2] [h2b] ratio, [h3] and [h3b] difference estimation. [pl] Take Polar Inc. It sells [pl2] musical instruments. [i4] It has [i42] 4,000 of them, from pianos down to little harmonicas, and its books say that they cost [ti1] $1,200,000. [tst] We're the auditors, and we test [t100] 100 of them. [smp] [s1] On the books, those 100 are [b32] $32,000. [s2] They should be [b30] $30,400. [s3] So our sample is [s32] [ti2] $1,600 too high. [thr] Now, what should the whole inventory be? One sample gives us [ti3] three answers. [a1] It's [a12] $1,216,000, [a2] or [a22] $1,140,000, [a3] or [a32] $1,136,000. [dis] And look at the first one. Our sample was too high, and that answer is still [dis2] more than the books say. [title] In this video, we'll work out [mean ratio diff] all three, and see [off] why the first one is so different. Then we'll see [choose] which one to use, what to do with [oneoff] a mistake that looks like bad luck, and [room] how close the answer is. And last, there's [humana] a real audit.

## Mean: the average item (mean)

```screen
# Mean-per-unit: project __@ti1 the average__
[left 40]
image old-guitar 1:1 w=470
[right]
eq @m2 $30,400 | @m3 ÷ 100 items | @m4 = __@m42 $304__
text @avg What the average instrument // __@avg2* should be on the books at__
--- @all
# Then say that __@ti2 all 4,000__ are like that
svg h=250
<many name="guitar" count="40" across="20" x="0" y="10" size="52" step="76" green="1" data-at="all" />
small Each one is 100 instruments. The auditor tested the green one.
eq @m5 $304 | @m6 × 4,000 | @m7 = [g:**$1,216,000**]
text @nob It never looked at __@nob2=yellow* what the books say__
```

The first way is called [ti1] mean-per-unit estimation. Mean is just another word for average. [m2] Take what the sample should be, $30,400, [m3] and divide it by 100 items. [m4] That's [m42] $304. [avg] So that's what the average instrument [avg2] should be on the books at. [all] Now we say that [ti2] all 4,000 are like that. [m5] $304, [m6] times 4,000, [m7] is $1,216,000. [nob] Notice that we never looked at [nob2] what the books say. That's the reason that this answer is so different.

## Ratio: the same percentage (ratio)

```screen
# Ratio: project __@ti1 the percentage__
stack max=100 The sample: $32,000 on the books
- @r1 green 95 __@r12 $30,400__ ;; Right: 95%
- @r3 (hatch) 5 $1,600 ;; 5%
stack max=100 The whole inventory: $1,200,000 on the books
- @r5 green 95 __@r52* $1,140,000__ ;; Right: 95%
- @r6 (hatch) 5 $60,000 ;; 5%
text @r8 So the books are __@r82* $60,000 too high__
--- @rt
# The ratio is __@ti2 what is right, over the books__
[left 38]
image calculator-tape 1:1 w=460
[right]
eq @q1 $30,400 | @q2 ÷ $32,000 | @q3 = __@q32* 0.95__
eq @q4 0.95 | @q4+0.6 × $1,200,000 | @q5 = [g:**$1,140,000**]
```

The second way does use the books. The sample is $32,000 on the books, [r1] and [r12] $30,400 of that is right. That's 95%. [r3] The other 5% is wrong. So now we project [ti1] the percentage. [r5] We say that 95% of the whole inventory is right, too, and that's [r52] $1,140,000. [r6] The other 5% is $60,000, [r8] so the books are [r82] $60,000 too high. [rt] This one's called ratio estimation, and the ratio is [ti2] what's right, over what's on the books. [q1] $30,400, [q2] divided by $32,000, [q3] is [q32] 0.95. [q4] Then you multiply that by all of the inventory on the books, [q5] and you have your answer.

## Difference: the same dollars (diff)

```screen
# Difference: project __@ti1 the dollars__
[left 40]
image piano-truck 1:1 w=490
[right]
eq @d1 $1,600 | @d2 ÷ 100 items | @d3 = __@d32* $16 an item__
eq @d4 $16 | @d5 × 4,000 | @d6 = [g:**$64,000**]
--- @tk
# Take it off __@ti2 the books__
bridge h=440 $
- @k1 (start) On the books | 1,200,000
- @k2 Too high by | -64,000
- @k3 (total) Should be | ((@k32 1,136,000))
--- @cmp
# What each one __@ti3 carries over__
table Method | What it projects | Uses the books?
- @c1 Mean-per-unit | The average, __@c12* $304__ | __@c13=yellow* No__
- @c2 Ratio | The percentage, __@c22* 95%__ | Yes
- @c3 Difference | The dollars, __@c32* $16 an item__ | Yes
text @cv Together, they are called __@cv2* classical variables sampling__
```

The third way is difference estimation. Here, we project [ti1] the dollars. [d1] Our sample is wrong by $1,600, [d2] and there are 100 items, [d3] so that's [d32] $16 an item. [d4] Say that every instrument is wrong by about $16. [d5] Times 4,000, [d6] that's $64,000. [tk] Now take that off [ti2] the books. [k1] $1,200,000, [k2] minus $64,000, [k3] is [k32] $1,136,000. [cmp] So it's the same sample every time, and what changes is [ti3] what you carry over. [c1] The mean carries over [c12] the average, and it [c13] doesn't use the books. [c2] The ratio carries over [c22] the percentage. [c3] And the difference carries over [c32] the dollars. Those two start from the books, so they land close together. [cv] And as a family, they're called [cv2] classical variables sampling.

## Why the first one is so different (off)

```screen
# Our sample has __@ti1 too many expensive ones__
columns h=440 $
- @o1 Average on the books, // our 100 | ((@o12 320))
- @o2 Average on the books, // all 4,000 | ((@o22=black 300))
text @o3 Mean-per-unit __@o32=yellow makes everything look this expensive__
--- @fish
# One big one __@ti2 moves the average__
[left 40]
image big-fish 1:1 w=500
[right]
list plain
- @p1 One more piano in the 100, // at __@p12 $12,000__
- @p2 The average goes up // by __@p22 about $120__
- @p3 Times 4,000: // __@p32* nearly half a million dollars__
--- @grp
# So sort them into __@ti3 groups__ first
image three-groups 2:1 w=820
big @str __@str2* Stratification__
text @str Inside each group, the items __@alik* are a lot alike__, // and each group gets __@owt a test of its own__
--- @shr
# Few items, and __@ti4 a lot of the money__
columns h=410
- (legend) gray Share of the items
- (legend) green Share of the dollars
- @g1 20 pianos | 0.5% | 20%
- @g2 480 guitars and violins | 12% | 40%
- @g3 3,500 small ones | 87.5% | 40%
text @tst The auditor can test __@tst2* all 20 pianos__, and needs fewer items in total
```

So why is the mean so far off? [o1] The 100 instruments in our sample cost [o12] $320 on the books, on average. [o2] But all 4,000 of them only average [o22] $300. So we happened to pick [ti1] a few too many expensive ones, [o3] and this method [o32] makes the whole inventory look that expensive. [fish] And when the items are very different, [ti2] one big one can move the average a lot. [p1] Say that one more of our 100 is a piano, and it costs [p12] $12,000. [p2] The average goes up by [p22] about $120. [p3] Multiply that by 4,000, and it's [p32] nearly half a million dollars. [grp] So the auditor sorts the items into [ti3] groups first. [str] That's called [str2] stratification. Inside each group, the items [alik] are a lot alike, so the average doesn't jump around. And each group gets [owt] a test of its own. [shr] Look at Polar's inventory. [g1] The 20 pianos are half of one percent of the items, and they're [ti4] 20% of the money. [g2] The guitars and violins are 12% and 40%. [g3] And the small ones are most of the items, and only 40% of the money. [tst] So we can test [tst2] all 20 pianos, and sample the other two groups. And we need fewer items in total.

## Which one to use (choose)

```screen
# Does the mistake __@ti1 grow with the price__?
chart h=520 x=0..900 y=0..60:20 $ xt="0 $0, 450 A $450 instrument, 900 A $900 one"
- @l1 line green 0,0 900,45 dur=2.4 at=270,40 ;; 5% too much on each
- @cg! ring 100,5
- @xg! ring 800,40
text @w1 The bookkeeper __@w11=yellow forgot a 5% discount__: __@w12* use the ratio__
--- @l2
# Or is it __@ti4 the same on every item__?
chart h=520 x=0..900 y=0..60:20 $ xt="0 $0, 450 A $450 instrument, 900 A $900 one"
- line gray 0,0 900,45
- @l2 line green 0,16 900,16 dur=2.4 at=560,7 ;; $16 too much on each
text @w2 __@w21=yellow $16 of selling costs__ on every item: __@w22* use the difference__
--- @wt
# Can you __@ti2 trust the records__?
[left 40]
image coffee-spill 1:1 w=480
[right]
list plain
- @t1 If the item-by-item records // are a mess, use __@t12* the mean__
- @t2 It does not need them
- @t3 But it usually needs // __@t32=yellow* the largest sample__
--- @few
# And did you find __@ti3 enough mistakes__?
[left 40]
image magnifier 1:1 w=460
[right]
list plain
- @f1 Ratio and difference need // __@f12 a fair number of mistakes__ // in the sample
- @f2 With few or none, use // __@f22* monetary unit sampling__ (MUS)
```

So which one do you use? Ask what kind of mistake it is. Say that the suppliers gave Polar 5% off, [w1] and the bookkeeper [w11] forgot to take it off. [l1] Then [cg] a cheap guitar is wrong by a little, and [xg] an expensive one is wrong by a lot. The mistake [ti1] grows with the price, so you [w12] use the ratio. [l2] [w2] Now say that the bookkeeper added [w21] $16 of selling costs to every item. Those costs don't belong in inventory. And this time, it's [ti4] the same $16 on a harmonica as it is on a piano. The price has nothing to do with it. So you [w22] use the difference. [wt] And what if you can't [ti2] trust the records? [t1] If the item-by-item records are a mess, you use [t12] the mean, [t2] because it doesn't need them. [t3] But it usually takes [t32] the largest sample. [few] And last, did you find [ti3] enough mistakes? [f1] The ratio and the difference both need [f12] a fair number of them in the sample. [f2] If you find only a few, or none, [f22] monetary unit sampling is usually the better choice.

## A mistake that looks like bad luck (oneoff)

```screen
# "It will not __@ti1 happen again"__
[left 40]
image double-count 1:1 w=500
[right]
list plain
- @g6 $600 of the $1,600 is one guitar // that __@g62 somebody counted twice__
- @mgr The manager says it was // __@mgr2 a one-time mistake__
--- @lv
# Do you __@ti2 leave it out__?
table The guitar | Mistakes in the sample | For all 4,000
- @x1 Left out | $1,000 | ((@x12=black $40,000))
- @x2 Kept in | 1,600 | ((@x22 64,000))
text @ans Keep it in. The auditor __@ans2* projects every mistake in the sample__
--- @why
# One in 100 __@ti3 stands for others__
svg h=330
<many name="guitar" count="100" across="25" x="0" y="10" size="44" step="62" green="1" data-at="why" />
text @oth If 1 in our 100 was counted twice, there may be __@oth2* about 40 in the 4,000__
--- @y0
# So what about __@ti5 the reason__?
[left 38]
image search 1:1 w=450
[right]
list
- (v@y1) @y1 Find out __@y12 why it happened__, // and where else it could
- (v@y2) @y2 Still __@y22* project it__
- (v@y3) @y3 __@y31 All 20 pianos__ tested? Count // those mistakes __@y32* as found__
```

Now, what about a mistake that [ti1] won't happen again? [g6] Say that $600 of our $1,600 comes from one guitar that [g62] somebody counted twice. [mgr] The warehouse manager says that it was [mgr2] a one-time mistake, and you may believe it. [lv] So do you [ti2] leave it out? [x1] If you do, the difference method gives you [x12] $40,000 for the whole inventory. [x2] If you keep it in, it's [x22] $64,000. [ans] And the answer is to keep it in. U.S. auditors [ans2] project every mistake that they find in the sample. [why] Think about it. We only looked at 100 instruments. If one of them was counted twice, there may be [ti3] others that we didn't pick. [oth] At that rate, it's [oth2] about 40 in the whole inventory. [y0] [ti5] The reason still matters. [y1] We find out [y12] why it happened, because that tells us where to look next. [y2] But we [y22] project it anyway. [y3] It's different when you test a whole group. If we test [y31] all 20 pianos, there's nothing left to project, so we count those mistakes [y32] as found.

## How close is the answer? (room)

```screen
# An estimate needs __@ti1 a range__
timeline 1040..1240 pad=0
- @e1 1140 w=300 __@e12 $1,140,000__ ;; The ratio estimate
- @e2 span green 1065..1215 $75,000 each way
- @e3 1065 w=260 $1,065,000
- @e3 1215 w=260 $1,215,000
- @e5 1200 ^ w=320 __@e52 $1,200,000__ ;; On the books
text @prc $75,000: the __@prc1 allowance for sampling risk__, or __@prc2* the precision__
text @in The books are __@in2* inside the range__, so the sample supports them
--- @out
# Test more, and the range __@ti2 gets narrower__
timeline 1040..1240 pad=0
- @out 1140 w=300 $1,140,000 ;; The ratio estimate
- @o2 span green 1090..1190 $50,000 each way
- @o3 1090 w=230 $1,090,000
- @o3 1190 w=230 $1,190,000
- @o9 1200 ^ w=320 __@o9b=yellow $1,200,000__ ;; On the books
text @ou The books are now __@ou2=yellow* outside__ the range
text @ou3 The auditor looks further, or __@ou4 proposes an adjustment__
--- @rk
# Either answer __@ti5 can be wrong__
table The sample says | But the books are | It is called | It hurts
- @i1 Accept them | Materially wrong | __@i12 Incorrect acceptance__ | __@i13=yellow* Effectiveness__
- @i2 Reject them | Fairly stated | __@i22 Incorrect rejection__ | __@i23* Efficiency__
--- @tol
# And without __@ti3 the statistics__?
cards h=210
- @j1 ![calculator-tape] __@j12 Project it__ ;; The same way
- @j2 ![scale] __@j22* Compare it__ ;; With tolerable misstatement
- @j3 ![checklist] __@j32* Close? Test more__ ;; The sample could be unlucky
--- @lst
# Then it goes __@ti4 on the list__
[left 40]
image strike-line 1:1 w=470
[right]
doc Uncorrected misstatements ;; Polar Inc., Year 1
- @lst2 Inventory, projected | $60,000
- @lst3 Other accounts | ...
text @lst4 Small ones can __@lst5* add up__
```

An estimate from a sample is never exactly right, so it comes with [ti1] a range. Take [e1] the ratio estimate, [e12] $1,140,000. [prc] Say that the [prc1] allowance for sampling risk is $75,000. The exam may call that [prc2] the precision. [e2] So we go $75,000 each way, [e3] and the range goes from $1,065,000 to $1,215,000. [e5] The books say [e52] $1,200,000. [in] That's [in2] inside, so our sample supports the books. [out] What if we test more items, and get the same estimate? A larger sample makes the range [ti2] narrower. [o2] Say that it's only $50,000 each way. [o3] Now it stops at $1,190,000, [o9] and the books say [o9b] $1,200,000. [ou] That's [ou2] outside, [ou3] so we look further, or we [ou4] propose an adjustment. [rk] And [ti5] either answer can be wrong. [i1] If we accept books that are materially wrong, that's [i12] incorrect acceptance. It hurts [i13] effectiveness, because our opinion may be wrong. [i2] If we reject books that are fine, that's [i22] incorrect rejection. It only hurts [i23] efficiency, because we do extra work. [tol] And what if you didn't use [ti3] statistics to plan the sample? Then there's no range to work out. [j1] You still [j12] project the mistakes, [j2] and you [j22] compare that with tolerable misstatement. [j3] And [j32] if it's close, you test more, because the sample could have been unlucky. [lst] And even if you accept the inventory, the amount that you projected goes [ti4] on the list of misstatements [lst2] that the company didn't correct. [lst3] The other accounts are on it, too, [lst4] and small ones can [lst5] add up.

## A real one: $269 million (humana)

```screen
# An audit of payments, and __@ti1=yellow Humana disputed it__
logo humana
[left 40]
image chart-check 1:1 w=490
[right]
list plain
- @h1 Medicare __@h12 pays Humana more__ // for a member who is sicker
- @h2 In 2021, government auditors reported // on __@h22 about 256,000 members__ of one contract
- @h3 They tested __@h32* 200 members__
--- @tab
# They took it __@ti2 one group at a time__
logo humana
[left 38]
image doctor 1:1 w=460
[right]
text @v3 The members with __@v31 the highest risk scores__
eq @v4 $182,722 | @v5 ÷ 100 = __@v52 $1,827__ a member
eq @v6 × 85,145 members | @v7 = [g:**$155.6 million**]
text @df We call this __@df2* the difference method__. // The report does not use that name
--- @v8
# Three groups come to __@ti4 $269 million__
logo humana
bridge h=430 $
- @v81 (start) Lowest scores | 20.6
- @v82 In the middle | +92.8
- @v83 Highest scores | +155.6
- (total) @v9 In all | ((@v92 269.0))
small In millions of dollars. HHS Office of Inspector General, audit A-07-16-01165, April 2021. We worked out each group's amount from its tables.
--- @rng
# They asked for __@ti3 the low end__
logo humana
timeline 170..370 pad=0
- @n1 span green 197.7..340.3 At 90% confidence
- @n2 197.7 w=330 __@n22* $197.7 million__ ;; What they asked for
- @n1 269 $269.0 million
- @n1 340.3 $340.3 million
text @dsp Humana __@dsp2=yellow* disagreed__ with the findings and questioned the sampling method
text @nf It is an estimate, not __@nf2=yellow a finding of fraud__
```

Here's a real one. It's a government audit of payments, not of financial statements, and [ti1] Humana disputed it. [h1] Medicare [h12] pays Humana more for a member who's sicker. [h2] In 2021, auditors reported on [h22] about 256,000 members in one of its contracts. [h3] They looked at the medical records of [h32] 200 of them. [tab] And they went [ti2] one group at a time, by how sick the members were. [v3] Take the group with [v31] the highest risk scores. [v4] They tested 100 of those members, and Humana was overpaid by about $183,000. [v5] That's [v52] $1,827 a member. [v6] Times about 85,000 members, [v7] it's $155.6 million. [df] We'd call that [df2] the difference method. That's our name for it, and not the report's. [v8] Then they added the groups up. [v81] The lowest scores came to $20.6 million, [v82] the middle group to 92.8, [v83] and the highest to 155.6. [v9] That makes [v92] [ti4] $269 million, from a sample of 200 people. [rng] And there was [n1] a range, too. [n2] They asked for [ti3] the low end back, [n22] $197.7 million. [dsp] Humana [dsp2] disagreed with the findings, and with the way that they did the sample. [nf] And it's an estimate of overpayments, [nf2] not a finding of fraud.

## The whole thing on one screen (recap)

```screen
# Three ways __@ti1 from 100 to 4,000__
recap
- @r1 :divide: Mean-per-unit | __@z1* The average__ × the items
- @r2 :percent: Ratio | __@z2* The percentage that is right__ × the books
- @r3 :dollar-sign: Difference | __@z3* The dollars wrong an item__ × the items
- @r4 :layers: Very different items | Sort them into __@z4* groups__ first
- @r5 :repeat: A one-time mistake | __@z5* Project it__ with the rest
- @r6 :move-horizontal: The range | Are the books __@z6* inside it__?
```

So, there are three ways to get [ti1] from 100 items to all 4,000. [r1] With the mean, you multiply [z1] the average by the number of items, and it works when the records don't. [r2] With the ratio, you take [z2] the percentage that's right, when mistakes grow with the price. [r3] With the difference, you take [z3] the dollars that are wrong on each item, when they're all about the same. [r4] If the items are very different, sort them into [z4] groups first. [r5] A mistake that looks like it won't happen again? [z5] Project it with the rest. [r6] And at the end, see if the books are [z6] inside the range.

## Where to go next (outro)

[links] So the sample is only half of the job. The other half is asking what kind of mistake you found. [next] In the next video, we'll take a sample without any statistics, and still say what the mistakes in it mean. [date] Stretch your legs first.
