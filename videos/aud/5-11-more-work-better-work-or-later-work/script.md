---
number: 5.11
title: More work, better work, // or later work
subtitle: Change the nature, timing, and extent of a test when the risk goes up
bear: star
voice: Boyd
spoken: shine
links: Risk Assessment Procedures: the chapter, practice questions, and a simulation
---

## Three ways to change a test (hook)

```screen
# When a risk goes up, __@up1 change your tests__
[left 38]
image tilted-scale 1:1 w=480
[right]
list plain
- @a1 You can't change __@a1b the company__
- @a2 You can change __@a2b* your own work__
--- @th
# There are __@th1 three things__ you can change
cards h=230
- @n1 ![magnifier] __@n1b Nature__ ;; __@n1c Better__ work: // the kind of test
- @t1 ![calendar] __@t1b Timing__ ;; __@t1c Later__ work: // the day you test
- @e1 ![sample-selection-jar] __@e1b Extent__ ;; __@e1c More__ work: // how much you test
```

An auditor finds that a risk is higher than the plan said. What now? You can't change [a1] [a1b] the company. [a2] But you can change [a2b] your own work. So when a risk goes up, [up1] you change your tests. [th] There are [th1] three things you can change. [n1] One is [n1b] nature. That's the kind of test, so it means [n1c] better work. [t1] The next is [t1b] timing. That's the day you test, and it usually means [t1c] later work. [e1] And the last is [e1b] extent. That's how much you test, so it means [e1c] more work. [title] In this video, one company's risk goes up in the middle of the audit, and we'll plan its tests again. We'll see [room] how much room you have for a mistake. Then [nature timing extent] we'll take the three changes, one at a time, and [again] put the new plan together. After that, [surprise] a test finds something that nobody expected, and we'll see [oneway] what your tests can say about controls.

## How much room do you have? (room)

```screen
# We audit __@k0 Panda Manufacturing Co.__
[left 38]
image mixer 1:1 w=500
[right]
big @k1 It makes __@k1b kitchen mixers__
list plain
- @k2 Its mixers fill // __@k2b three warehouses__
- @k3 Inventory on the books: ((@k3b $6,000,000))
- @k4 The worry: __@k4b* are they really there?__
--- @tr
# Two risks come from the company, __@tr1 one from you__
table Risk | What it asks | Plan
- @r1 Inherent risk | Would a mistake __@r1b happen__? | ((@r1c=black 50%))
- @r2 Control risk | Would the controls __@r2b miss it__? | ((@r2c=black 50%))
- @r3 Detection risk | Would your tests __@r3b miss it__? | __@r3c You set this__
--- @ma
# First, work out __@ma1 how much you may miss__
list plain
- @m0 Risk of material misstatement (RMM)
eq @m1 50% | @m2 × 50% | @m3 = ((@m3+0.3=black 25%))
list plain
- @m4 Audit risk, the limit for the whole audit: __@m4b 5%__
eq @m5 5% | @m6 ÷ 25% | @m7 = ((@m7+0.3 20%))
text @m8 You may miss __@m8b* 20 mistakes in 100__
--- @fa
# Then a control __@fa1=yellow fails your test__
[left 38]
image packages 1:1 w=480
[right]
big @f1 Workers should count some shelves __@f1b every week__
list plain
- @f2 You check 20 weeks
- @f3 In 8 of them, __@f3b=yellow nobody counted__
- @f4 So you can't rely on it: // control risk is now ((@f4b 100%))
--- @cu
# Now you have __@cu1 half the room__
columns h=380 max=100
- (legend) gray Plan
- (legend) green Now
- @c1 Control risk | 50% | ((@c1b 100%))
- @c2 RMM | 25% | ((@c2b 50%))
- @c3 Detection risk | 20% | ((@c3b 10%))
```

Our company is [k0] Panda Manufacturing Co. [k1] It makes [k1b] kitchen mixers, [k2] and they fill [k2b] three warehouses. [k3] The books say that they cost [k3b] $6 million. [k4] Our worry is simple. [k4b] Are they really there? [tr] Two risks come from the company, and [tr1] one comes from you. [r1] Inherent risk asks if a mistake would [r1b] happen in the first place. We planned on [r1c] 50%. [r2] Control risk asks if the company's controls would [r2b] miss it. That's [r2c] 50%, too. [r3] And detection risk asks if your own tests would [r3b] miss it. [r3c] You set that one. [ma] So how much [ma1] may you miss? [m0] Start with the risk of material misstatement, or RMM. [m1] Take 50%, [m2] times 50%, [m3] and you get 25%. [m4] For the whole audit, you've set a limit of [m4b] 5%. That's called audit risk. [m5] Divide the 5% [m6] by 25%, [m7] and detection risk is 20%. [m8] Out of a hundred mistakes that get that far, your tests may miss [m8b] 20. [fa] Then a control [fa1] fails your test. [f1] Panda's workers should count some of the shelves [f1b] every week. [f2] You check 20 weeks. [f3] In 8 of them, [f3b] nobody counted. [f4] So you can't rely on that control, and control risk goes to [f4b] 100%. [cu] Do the same math again. [c1] With control risk at [c1b] 100%, [c2] RMM is [c2b] 50%. [c3] Divide 5% by that, and detection risk is [c3b] 10%. So you have [cu1] half the room for a mistake.

## Nature: better work (nature)

```screen
# Some proof is __@na1 stronger__ than other proof
svg h=560
<g data-at="p1" data-fx="fade"><column x="40" y="410" width="250" height="40" class="gray" /><picture name="panda-manager" x="165" y="402" width="180" height="150" /><text x="165" y="500" text-anchor="middle" hl="p1b">Ask</text><text class="ax" x="165" y="545" text-anchor="middle">the manager</text></g>
<g data-at="p2" data-fx="fade"><column x="430" y="340" width="250" height="110" class="gray" /><picture name="shipping-log" x="555" y="332" width="220" height="160" /><text x="555" y="500" text-anchor="middle" hl="p2b">Read</text><text class="ax" x="555" y="545" text-anchor="middle">their records</text></g>
<g data-at="p3" data-fx="fade"><column x="820" y="265" width="250" height="185" class="gray" /><picture name="watched-count" x="945" y="257" width="210" height="170" /><text x="945" y="500" text-anchor="middle" hl="p3b">Watch</text><text class="ax" x="945" y="545" text-anchor="middle">their count</text></g>
<g data-at="p4" data-fx="fade"><column x="1210" y="185" width="250" height="265" class="green" /><picture name="goods-received" x="1335" y="177" width="200" height="175" /><text x="1335" y="500" text-anchor="middle" hl="p4b*">Count</text><text class="ax" x="1335" y="545" text-anchor="middle">some yourself</text></g>
--- @wh
# What makes proof __@wh1* strong__?
table Stronger | Weaker
- @s1 It comes __@s1b from outside__ | It comes from inside the company
- @s2 You __@s2b see it yourself__ | Somebody tells you
- @s3 You look at __@s3b single items__ | You compare totals
--- @we
# More of a weak test is __@we1=yellow still weak__
[left 38]
image team 4:3 w=520
[right]
list plain
- @w1 Ask __@w1b three managers__, // and all three say yes
- @w2 All three __@w2b work for the company__
- @w3 So change __@w3b* the kind of test__ first
--- @lo
# When the risk is low, __@lo1 a light test can do__
[left 38]
image keys 1:1 w=460
[right]
big Rent on an office
eq @l1 12 months | @l2 × $20,000 | @l3 = ((@l3+0.3 $240,000))
list plain
- @l4 The books say $240,000, // so __@l4b* comparing totals is enough__
```

Nature comes first, because it matters most. Some proof is [na1] stronger than other proof. Say you want to know if the mixers are there. [p1] You could [p1b] ask the warehouse manager. That's the weakest. [p2] You could [p2b] read the company's own records. That's a little better. [p3] You could [p3b] watch the workers while they count. [p4] Or you could [p4b] count some yourself. That's the strongest. [wh] So what makes proof [wh1] strong? [s1] It comes [s1b] from outside the company. [s2] You [s2b] see it yourself. [s3] Or you look at [s3b] single items, and not just at totals. A test like that is called a test of details. [we] Here's a mistake that people make. They do [we1] more of a weak test. [w1] You ask [w1b] three managers, and all three say yes. [w2] But all three [w2b] work for the company. [w3] So change [w3b] the kind of test first. [lo] You don't need the strongest test every time, though. When the risk is low, [lo1] a light one can do. Take Panda's office rent. [l1] It's 12 months, [l2] at $20,000 each, [l3] so you expect $240,000. [l4] That's what the books say, so [l4b] comparing totals is enough.

## Timing: later work (timing)

```screen
# The plan was to count __@ti1 at October 31__
timeline 9.4..12.5
- @o1 10 w=320 __@o1b October 31__ ;; You count
- @o2 12 w=320 __@o2b December 31__ ;; The date of // the balance sheet
- @o3 span green 10..12 __@o3b Two months__ that you didn't see
text @o4 An early count is fine, if you __@o4b* cover the two months__
--- @br
# You would __@br1 roll the count forward__
bridge h=340 $
- @b1 (start) October count | 5,200,000
- @b2 Made | +1,600,000
- @b3 Sold | -800,000
- @b4 (total) Expected at year-end | 6,000,000
text @b5 Then you test what was __@b5b* made and sold__ in those two months
--- @co
# Can you test __@co1 only the controls__ for those months?
[left 38]
image weigh-dates 1:1 w=480
[right]
list
- (x@v1) @v1 Controls __@v1b=yellow alone__ are never enough
- (v@v2) @v2 More __@v2b* tests of the amounts__
- (v@v3) @v3 Or tests of the amounts __@v3b with__ tests of controls
--- @la
# Now the controls are weak, so __@la1* count at year-end__
table Test early when | Test at year-end when
- @e1 The risk is low | @y1 The risk is __@y1b high__
- @e2 The controls work | @y2 The controls __@y2b are weak__
- @e3 The balance is easy to predict | @y3 The balance __@y3b jumps around__
--- @ga
# An earlier count __@y4=yellow makes the gap longer__
columns h=360 max=3
- @ga1 gray September 30 | ((@ga1b=black 3))
- @ga2 gray October 31 | ((@ga2b=black 2))
- @ga3 green December 31 | ((@ga3b 0))
small Months that you don't see
```

Next is timing. Our plan was to count [ti1] [o1] at [o1b] October 31. That's called an interim date. [o2] But the balance sheet is for [o2b] December 31. [o3] So there are [o3b] two months that you didn't see. [o4] An early count is fine, if you [o4b] cover those two months. [br] One way is to [br1] roll the count forward. [b1] In October, you counted $5.2 million. [b2] Add $1.6 million of mixers that Panda made after that. [b3] Take off $800,000 that it sold. [b4] So at December 31, you expect $6 million. [b5] Then you test what was [b5b] made and sold, because the answer rests on it. [co] Could you skip that, and test [co1] only the controls for those months? [v1] No. Controls [v1b] alone are never enough. [v2] You need more [v2b] tests of the amounts, [v3] or tests of the amounts [v3b] together with tests of controls. [la] But now, we know that Panda's controls are weak. So we [la1] count at year-end. When can you test early? [e1] When the risk is low, [e2] the controls work, [e3] and the balance is easy to predict. [y1] Test at year-end when the risk is [y1b] high, [y2] when the controls [y2b] are weak, [y3] or when the balance [y3b] jumps around. [ga] And watch the direction. [ga1] If you count at September 30, there are [ga1b] three months that you don't see. [ga2] At October 31, it's [ga2b] two. [ga3] At December 31, it's [ga3b] zero. So an earlier count [y4] makes the gap longer.

## Extent: more work (extent)

```screen
# A larger sample leaves __@ex1 less room for luck__
stack max=100 The plan
- @x1 gray 40 __@x1b 40 kinds of mixers__
stack max=100 Now
- @x2 green 100 __@x2b* 100 kinds of mixers__
text @x3 Sampling risk: your sample __@x3b may not look like the rest__
small @x5 You also test more when each item __@x5b proves less__
--- @wr
# But more __@wr1=yellow won't fix the wrong test__
[left 38]
image wrong-net-for-fish 1:1 w=480
[right]
big @z1 The worry: some mixers are __@z1b too old to sell__
list plain
- @z2 Count 40, or count 400: // you learn that __@z2b they are there__
- @z3 You don't learn __@z3b=yellow what they will sell for__
- @z4 This is part of __@z4b* nonsampling risk__
--- @ze
# That is why detection risk is __@ze1=yellow never zero__
buckets h=220
- @q1 ![sample-selection-jar] __@q1b Sampling risk__
  - @q2 Comes down with __@q2b* a larger sample__
- @q3 ![careless] __@q3b Nonsampling risk__
  - @q4 Comes down with __@q4b* planning and review__
text @q5 However much you test, __@q5b=yellow you are never certain__
```

The last one is extent. [x1] The plan was to count [x1b] 40 kinds of mixers. [x2] Now we'll count [x2b] 100. Why does that help? [x3] Any sample [x3b] may not look like the rest. That's called sampling risk, and with a larger sample, there's [ex1] less room for luck. [x5] You also need more items when each one [x5b] proves less, like a form that the company filled in by itself. [wr] But more [wr1] won't fix the wrong test. [z1] Say your worry is that some mixers are [z1b] too old to sell. [z2] You can count 40 of them, or 400, and you'll learn that [z2b] they're there. [z3] You won't learn [z3b] what they'll sell for. [z4] Picking the wrong test is part of [z4b] nonsampling risk. It's any mistake that has nothing to do with the sample. [ze] So detection risk is [ze1] never zero. [q1] [q1b] Sampling risk [q2] comes down with [q2b] a larger sample. [q3] [q3b] Nonsampling risk [q4] comes down with [q4b] planning, and with somebody who reviews the work. But neither one goes away. [q5] So however much you test, [q5b] you're never certain.

## Put the new plan together (again)

```screen
# One risk went up, and __@ag1 three things changed__
table Counting the mixers | The plan | Now
- @g1 __@g1b Nature__ | Watch the workers count | @g2 __@g2b* Count some yourself__, too
- @g3 __@g3b Timing__ | October 31 | @g4 __@g4b* December 31__
- @g5 __@g5b Extent__ | 40 kinds of mixers | @g6 __@g6b* 100__
--- @ol
# Another worry needs __@ol1 other changes__
[left 38]
image blender-shelf 1:1 w=480
[right]
big @ol2 Some mixers may be __@ol3 too old to sell__
list plain
- @ol4 Nature: look up __@ol5* what they really sold for__
- @ol6 Timing: look at sales __@ol7* after year-end__
- @ol8 Extent: every model with __@ol9* no sale in six months__
```

So here's the whole plan, before and after. One risk went up, and [ag1] three things changed. [g1] For [g1b] nature, we were going to watch the workers count. [g2] Now we'll [g2b] count some ourselves, too. [g3] For [g3b] timing, it was October 31. [g4] Now it's [g4b] December 31. [g5] And for [g5b] extent, it was 40 kinds of mixers. [g6] Now it's [g6b] 100. [ol] You won't always change the same things, because another worry needs [ol1] other changes. [ol2] Go back to the mixers that may be [ol3] too old to sell. [ol4] For nature, don't count them. Look up [ol5] what they really sold for. [ol6] For timing, look at the sales [ol7] after year-end, in January and February. That's the best sign of what they were worth. [ol8] And for extent, look at every model with [ol9] no sale in six months. So always start from the worry.

## When a test surprises you (surprise)

```screen
# A surprise __@sp1 changes the plan__, too
[left 38]
image bills 1:1 w=480
[right]
big @sp2 Accounts payable: __@sp3b what it owes__
list plain
- @h0 The plan said __@h0b a low risk__
- @h0c So test early, at October 31
- @h1 Then only __@h1b compare totals__
--- @su
# The early test finds __@su1=yellow $90,000 of missing bills__
[left 38]
image missing-invoice 1:1 w=500
[right]
list plain
- @h2 The bills are real, // and __@h2b=yellow nobody recorded them__
- @h3 The limit for one account: __@h3b $200,000__
--- @ig
# It is under the limit. __@ig1=yellow Can you ignore it?__
list numbers
- @i1 Ask __@i1b why it happened__ ;; A clerk holds bills __@i1c until the goods are checked__
- @i2 Raise __@i2b* the risk__ ;; It will still happen __@i2c in November and December__
- @i3 Change __@i3b* the rest of the plan__ ;; Look at __@i3c single bills__, not totals
- @i4 Keep __@i4b* the $90,000__ ;; Add it to the __@i4c list of mistakes__
```

A surprise [sp1] changes the plan, too. [sp2] Look at Panda's accounts payable. That's [sp3b] what it owes to its suppliers. [h0] We'd said that this was [h0b] a low risk. [h0c] So we tested early, at October 31. [h1] For the last two months, we'd only [h1b] compare totals. [su] Then the early test finds [su1] $90,000 of missing bills. [h2] They're real, and [h2b] nobody recorded them. [h3] For one account, our limit is [h3b] $200,000. That limit is called performance materiality. [ig] So $90,000 is under it. [ig1] Can you ignore it? No. [i1] First, ask [i1b] why it happened. It turns out that a clerk holds the bills [i1c] until the goods are checked. [i2] So you raise [i2b] the risk, because that will still happen [i2c] in November and December. [i3] Then you change [i3b] the rest of the plan, and look at [i3c] single bills in those two months. [i4] And you keep [i4b] the $90,000 on your [i4c] list of mistakes. The early work isn't wasted. You just can't lean on it as much.

## What your tests say about controls (oneway)

```screen
# A mistake __@on1 tells you something__. No mistake does not.
buckets h=230
- @j1 ![missing-invoice] You find a mistake
  - @j2 A control __@j2b* should have caught it__
  - @j3 So it may __@j3b not be working__
- @j4 ![watched-count] You find nothing wrong
  - @j5 Maybe the control works
  - @j5a Maybe __@j5b nobody made a mistake__
  - @j6 To know, __@j6b* test the control__
```

One more thing. Your tests of amounts can speak about controls, but only in one direction. [j1] When you find a mistake, it [on1] tells you something. [j2] Some control [j2b] should have caught it, [j3] so that control may [j3b] not be working. [j4] But say you find nothing wrong. [j5] Maybe the control works. [j5a] Or maybe [j5b] nobody made a mistake this year. [j6] If you want to know, you have to [j6b] test the control itself.

## The whole thing on one screen (recap)

```screen
# More work, better work, or later work
recap
- @ra :scale: The risk goes up | @rab Detection risk __@rac* comes down__
- @rb :search-check: Nature | @rbb Better proof, and it __@rbc* comes first__
- @rc :calendar: Timing | @rcb High risk: __@rcc* at year-end__
- @rd :clock: An early test | @rdb __@rdc* Cover the months__ that are left
- @re :layers: Extent | @reb A larger sample, __@rec* of the right test__
- @rf :triangle-alert: A surprise | @rfb Raise the risk, and __@rfc* change the plan__
```

Here's all of it on one screen. [ra] When the risk goes up, [rab] detection risk has to [rac] come down. [rb] Nature means better proof, [rbb] and it [rbc] comes first. [rc] With timing, [rcb] a high risk means testing [rcc] at year-end. [rd] If you do test early, [rdb] you [rdc] cover the months that are left. [re] Extent means a larger sample, [reb] but [rec] of the right test. [rf] And when a test surprises you, [rfb] raise the risk, and [rfc] change the plan.

## Where to go next (outro)

[links] So when a risk goes up, ask for better proof first. Then ask when, and how much. [next] In the next video, we leave honest mistakes behind. We'll see how employees steal, and which test finds each theft. [date] Thanks for your time.
