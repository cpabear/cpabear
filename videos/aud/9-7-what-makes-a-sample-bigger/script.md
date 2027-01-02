---
number: 9.7
title: What makes a sample bigger?
subtitle: Every factor, for a control and for a balance
bear: rocket
voice: Reece
spoken: shine
links: Sampling for Tests of Controls: the chapter, practice questions, and a simulation
---

## Seven million people, 125 tested (hook)

```screen
# Seven million people, and __@ti0 125 tested__
[left 42]
image crowd-few 1:1 w=520
[right]
big California's Medicaid program
list plain
- @h1 In 2018, federal auditors // reported on __@h12 7,072,052 people__
- @h2 Medicaid paid for their health care. // Did they __@h22 really qualify__?
- @h3 The auditors tested __@h32* 125__
small Department of Health and Human Services (HHS), Office of Inspector General, A-09-17-02002, December 2018
--- @hos
# One hospital got __@ti1 a larger sample__
[left 36]
image hospital 1:1 w=440
[right]
table Two audits | How many | Tested
- @r1 California's people | 7,072,052 | ((@r12=black 125))
- @r2 One hospital's claims | 3,088 | ((@r22 240))
text @r3 So the size of the group // __@r32* is not what decides__
small HHS Office of Inspector General, A-04-16-04049, January 2018. The comparison is ours.
--- @so
# So what does __@ti2 make a sample bigger__?
cards h=250
- @cc1 ![stamp] __@cc12 For a control__ ;; How often does it fail?
- @cc2 ![cash] __@cc22 For a balance__ ;; How many dollars are wrong?
```

In 2018, [h1] federal auditors reported on [h12] about 7 million people in California. [h2] Medicaid had paid for their health care, and the question was if they [h22] really qualified. [h3] The auditors tested [ti0] [h32] 125. [hos] [r1] Remember that number, [r12] 125. [r2] Now look at one hospital, where the same office had about 3,000 claims to check. [r22] It tested 240. So the smaller group got the [ti1] larger sample. They were two different audits, with different questions. But [r3] the size of the group clearly [r32] isn't what decides. [so] So [ti2] what does? [cc1] You need to know it [cc12] for a control, where you ask how often it fails. [cc2] And you need to know it [cc22] for a balance, where you ask how many dollars are wrong. [title] In this video, we'll put the two side by side. [same] First, the three questions that they share, [tol exp sure] and what each answer does to the sample. [chain] Then how one test can change the other, [crowd] and what happens when the company grows, [spread] or when the items are very different. And last, [facts] we'll take some facts, like the ones on the exam, and find what's behind them.

## The same three questions (same)

```screen
# Companies owe Cub Entertainment __@ti1 $2,000,000__
[left 42]
image cinema 1:1 w=520
[right]
big Cub Entertainment ;; It runs movie theaters
list plain
- @k2 Companies pay to show // __@k22 ads before the movies__
- @k3 A manager __@k32 checks each bill__ // before it goes out
- @k4 So we test __@k42* the control__, // and we test __@k43* the balance__
--- @q0
# Both sizes come from __@ti2 three questions__
table We ask | For the control | For the balance
- @q1 How much can we accept? | __@q12 Tolerable deviation rate__ | __@q13 Tolerable misstatement__
- @q2 How much do we expect? | __@q22 Expected deviation rate__ | __@q23 Expected misstatement__
- @q3 What risk do we take? | __@q32 Risk of overreliance__ | __@q33 Risk of incorrect acceptance__
--- @st
# They start __@ti3 almost even__
[left 50]
columns h=430
- @s1 The control | ((@s12 59))
- @s2 green The balance | ((@s22 60))
[right]
list plain
- @a1 Accept 5%, // or __@a12 $100,000 of $2,000,000__
- @a2 Expect __@a22 no mistakes__
- @a3 Be __@a32 95% sure__
```

Take Cub Entertainment. It runs movie theaters, and other companies owe it [ti1] $2,000,000. [k2] They pay it to show [k22] ads before the movies. [k3] And before a bill goes out, a manager [k32] checks it. [k4] So we have two things to test: [k42] the control, [k43] and the balance. [q0] One counts mistakes, and the other counts dollars. But both sizes come from [ti2] the same three questions. [q1] How much can we accept? For the control, it's the [q12] tolerable deviation rate. For the balance, it's [q13] tolerable misstatement. [q2] How much do we expect to find? It's [q22] a rate again, [q23] and an amount. [q3] And what risk do we take of being wrong? That's [q32] overreliance, [q33] or incorrect acceptance. [st] Now give both of them the same answers. [a1] We can accept 5%, and [a12] 5% of $2,000,000 is $100,000. [a2] We expect [a22] no mistakes, [a3] and we want to be [a32] 95% sure. [s1] The control takes [s12] 59 bills, [s2] and the balance takes [s22] 60. They [ti3] start almost even, so let's change one answer at a time.

## How much can you accept? (tol)

```screen
# Accept less, and __@ti1 test more__
columns h=440
- (legend) gray The control
- (legend) green The balance
- @t1 10%, or $200,000 | 29 | 30
- @t2 5%, or $100,000 | 59 | 60
- @t3 2%, or $40,000 | ((@t32=black 149)) | ((@t33 150))
text @hal Cub Entertainment: half as much, so __@hal2* twice the sample__
--- @wy
# Why would you __@ti2 accept less__?
buckets h=200
- @w1 ![stamp] The control
  - @w12 You want to __@w13* rely on it more__
- @w2 ![scale] The balance
  - @w22 Performance materiality __@w23* goes down__
  - @w24 So tolerable misstatement // usually does, too
```

Start with what you can accept. [t1] If you can accept 10%, it's only 29 or 30. [t2] At 5%, it's 59 or 60. [hal] So half as much means [hal2] twice the sample. [t3] And at 2%, it's [t32] 149, [t33] or 150. [ti1] If you accept less, you test more, and it's the same in both tests. [wy] So why would you [ti2] accept less? [w1] For a control, it's because [w12] you want to [w13] rely on it more. [w2] For a balance, it's often because [w22] performance materiality [w23] goes down. [w24] Tolerable misstatement can't be higher than that, so it usually goes down, too.

## How much do you expect? (exp)

```screen
# Expect more, and __@ti1 test more__
columns h=440
- (legend) gray The control
- (legend) green The balance
- @e1 No mistakes | 59 | 60
- @e2 1%, or $20,000 | 93 | 89
- @e3 2%, or $40,000 | ((@e32=black 181)) | ((@e33 167))
small Cub Entertainment, 95% confidence, and 5% or $100,000 is tolerable
--- @rm
# Because you __@ti2 run out of room__
stack max=100000 Expect no mistakes: 60 balances
- @m1 green 100000 $100,000 ;; Room to work with
stack max=100000 Expect $40,000: 167 balances
- @m2 (hatch) 64000 ((@m22=black $64,000)) ;; $40,000 × __@fac 1.6__, set aside
- @m3 green 36000 __@m32 $36,000__ ;; What is left
--- @too
# If you expect __@ti3=yellow too much__, stop
buckets h=200
- @o1 ![filing-pile] The control
  - @o12 It can't pass, so __@o13=yellow* don't test it__
- @o2 ![folder-tower] The balance
  - @o22 A much larger sample, or __@o23* every item__
--- @ly
# How do you know __@ti4 what to expect__?
[left 42]
image old-binder 1:1 w=520
[right]
list plain
- @y1 Look at __@y12* last year's audit__
- @y2 It found many mistakes? // Expect them again
- @y3 The sample is __@y32 larger__ // before you start
```

The second question is what you expect to find. [e1] With no mistakes, we had 59 and 60. [e2] If you expect just 1%, it's 93, and 89. [e3] And at 2%, it's [e32] 181, [e33] and 167. [ti1] So if you expect more, you test more, [rm] and it goes up fast. That's because a mistake that you expect uses up some of the room, and at last you [ti2] run out of it. [m1] You can tolerate $100,000. [m2] If you expect $40,000, the formula multiplies it by [fac] 1.6, a factor from a table, and sets that much aside. It's [m22] $64,000, [m3] so only [m32] $36,000 is left to work with. [too] And what if you expect [ti3] too much? [o1] For the control, [o12] it can't pass, so you [o13] don't even test it. You just don't rely on it. [o2] For the balance, [o22] you take a much larger sample, or you look at [o23] every item. [ly] So how do you know [ti4] what to expect? [y1] A good place to start is [y12] last year's audit. [y2] If it found a lot of mistakes, you expect them again, [y3] and the sample is [y32] larger before you even start.

## How sure do you have to be? (sure)

```screen
# A little less sure, and __@ti1 a smaller sample__
columns h=440
- (legend) gray The control
- (legend) green The balance
- @u1 95% confidence | 59 | 60
- @u2 90% confidence | ((@u22=black 45)) | ((@u23 47))
small Cub Entertainment, no mistakes expected, and 5% or $100,000 is tolerable
--- @rk
# Risk is __@ti2=yellow the other side__ of confidence
stack max=100 95% confident
- @z1 green 95 95% ;; Confidence
- @z1 gray 5 5% ;; Risk
stack max=100 90% confident
- @z2 green 90 90% ;; Confidence
- @z2 gray 10 ((@z22 10%)) ;; Risk
text @z3 Accept more risk, and __@z32* test fewer__
```

The third question is how sure you have to be. [u1] At 95%, it's 59 and 60. [u2] At 90%, it's [u22] 45, [u23] and 47. [ti1] So if you're a little less sure, the sample is smaller. [rk] And watch the words here, because the exam may give you the risk, and that's [ti2] the other side. [z1] If you're 95% sure, you take a 5% risk. [z2] If you're 90% sure, it's [z22] a 10% risk. [z3] So when the risk that you accept goes up, [z32] you test fewer items. Read the question slowly, and see which of the two words it uses.

## One test changes the other (chain)

```screen
# The control fails, and __@ti1 the other sample grows__
[left 42]
image dominoes 1:1 w=500
[right]
list numbers
- @c1 Managers __@c12=yellow didn't check the bills__
- @c2 The balance is more likely // to be wrong
- @c3 So we accept __@c32 less risk__ // of missing it
- @c4 We test __@c42* more balances__
text @c5 Does the control work well? // Then we can test __@c52 fewer__
--- @fa
# From 20 balances __@ti2 to 60__
eq @f1 $2,000,000 | @f1+1 ÷ $100,000 | @f12 = 20
table Is it likely to be wrong, // and would our other tests miss it? | Factor | Cub Entertainment's sample
- @f2 Both risks are low | 1.0 | ((@f22=black 20))
- @f3 Both are at the maximum | 3.0 | ((@f32 60))
--- @ot
# Another good test __@ti3 makes it smaller__
[left 42]
image calculator-tape 1:1 w=460
[right]
list plain
- @p1 Seats sold and ad prices tell you // about __@p12 what the ads should bring in__
- @p2 If that is precise, and the books agree, // you have __@p22 some evidence already__
- @p3 So the sample can be __@p32* smaller__
```

These two tests are also connected. Say that the control fails. [c1] Managers [c12] didn't check the bills. [c2] Now the balance is more likely to be wrong, [c3] so we accept [c32] less risk of missing it, [c4] and we test [c42] more balances. [ti1] So when one test fails, the other sample grows. [c5] And if the control works well, we can test [c52] fewer. [fa] How much? If you don't use statistics, there's a simple formula. [f1] $2,000,000, divided by $100,000, [f12] is 20. [f2] If both risks are low, multiply it by 1, and it's [f22] 20 balances. [f3] If both are at the maximum, multiply it by 3, and it's [f32] [ti2] 60. [ot] It works the other way, too. [p1] From the ad prices, you could work out about [p12] how much the ads should bring in. [p2] If that's precise, and the books agree with it, you already have [p22] some evidence. [p3] So [ti3] the sample can be [p32] smaller.

## What if the company grows? (crowd)

```screen
# More bills, and __@ti1 almost the same sample__
columns h=440
- @g1 100 bills | ((@g12=black 45))
- @g2 500 bills | 56
- @g3 5,000 bills | 59
- @g4 50,000 bills | ((@g42 59))
small The smallest sample with a 95% chance of catching a mistake, if 5% of the bills are wrong. We worked these out.
--- @g5
# Every pick has __@ti5 the same chance__
[left 42]
image bills 1:1 w=480
[right]
list plain
- @g51 5% of the bills are wrong
- @g52 5% of a small pile, // or __@g53* 5% of a huge one__
- @g54 So one pick tells you // __@g55* the same amount__
--- @ten
# So "test 10%" is __@ti2=yellow a bad rule__
[left 42]
image folder-tower 1:1 w=500
[right]
list plain
- @n1 10% of 100 bills is __@n12=yellow only 10__
- @n2 10% of 50,000 is __@n22=yellow 5,000__
- @n3 You need __@n32* 45, and 59__
--- @cal
# California had __@ti3 30 and 30__
table Paid for each person | People | Tested
- @x1 Under $1,550 | 5,504,647 | 60
- @x2 $1,550 to under $9,200 | 1,453,603 | ((@x22 30))
- @x3 $9,200 to under $1,000,000 | 113,797 | ((@x32 30))
- @x4 $1,000,000 or more | 5 | __@x42* All 5__
small HHS Office of Inspector General, A-09-17-02002, December 2018
--- @dol
# But dollars __@ti4=yellow can change a lot__
table Cub Entertainment | It is owed | We can tolerate | Sample
- @d1 Now | $2,000,000 | $100,000 | 60
- @d2 Twice the customers | 2,000,000 | 100,000 | ((@d22=black 60))
- @d3 Twice the dollars | 4,000,000 | 100,000 | ((@d32 120))
- @d4 Both amounts double | 4,000,000 | 200,000 | 60
```

Now, what if the company grows? [g1] With only 100 bills, we'd test [g12] 45. [g2] With 500, it's 56. [g3] And with 5,000, it's 59. [g4] With 50,000, it's [g42] still 59. [ti1] It's almost the same sample. [g5] Why? [g51] Say that 5% of the bills are wrong. [g52] It doesn't matter if the pile is small, [g53] or huge. [ti5] Every bill that you pick has the same chance of being wrong, [g54] so it tells you [g55] the same amount. The size only matters when the pile is really small. [ten] So a rule like "test 10%" is [ti2] a bad one. [n1] In a small company, [n12] it's only 10 bills, [n2] and in a large one, [n22] it's 5,000. [n3] You need [n32] 45, and 59. [cal] Look at California again. The auditors sorted people by [x1] how much each one had cost. [x2] This group had about one and a half million people, and [x22] 30 were tested. [x3] This one had about 114,000, and it was [ti3] [x32] 30 again. [x4] The last group had only five people, [x42] so they tested all of them. [dol] But be careful with [ti4] dollars. [d1] Cub is owed $2,000,000, and we test 60 balances. [d2] With twice as many customers, and the same dollars, it's [d22] still 60. [d3] But with twice as many dollars, it's [d32] 120, because the same $100,000 is a smaller part of them. [d4] If what we can tolerate doubles as well, we're back at 60.

## Are the items alike? (spread)

```screen
# Very different amounts __@ti1 need more items__
[left 42]
image mixed-boxes 1:1 w=520
[right]
big @v0 __@v02 Variability__
list plain
- @v1 Some customers owe $50, // and some owe __@v12 $500,000__
- @v2 It matters in __@v22* classical variables sampling__
- @v3 For a control, it's yes or no, // so __@v32=yellow this one doesn't count__
--- @srt
# So sort them, and __@ti2 test fewer__
cards h=230
- @w5 ![doctor] California did it ;; Four groups, by cost
- @w6 ![search] __@w62* It tested all 5__ ;; Each one had cost $1,000,000 or more
text @w7 Inside each group, the items are __@w72* more alike__
```

There's one more, and it's only for balances. Say that [v1] some customers owe $50, and some owe [v12] $500,000. [v0] That's called [v02] variability, and [ti1] it takes more items to get a good picture. [v2] It matters in [v22] classical variables sampling, which works with averages. [v3] For a control, every item is just a yes or a no, so [v32] this doesn't count. [srt] What can you do about it? [ti2] Sort them. [w7] Inside each group, the items are [w72] more alike, so you need fewer in total. [w5] California did that with its people. It made four groups, by how much each person had cost. [w6] And in the top group, [w62] it tested all five.

## What is behind the fact? (facts)

```screen
# What does each fact __@ti1 change__?
table The fact | What it changes | The sample
- @b1 We want to rely more // on a control | Tolerable rate: __@b12 lower__ | __@b13* Larger__
- @b2 Performance materiality // goes down | Tolerable misstatement: __@b22 lower__ | __@b23* Larger__
--- @mo
# These two make it __@ti4 larger, too__
cards h=250
- @b3 ![notes-check] __@b31 Last year, we found many mistakes__ ;; So we expect more ;; @b33 A __@b34* larger sample__
- @b4 ![closed-office] __@b41 The controls are weak__ ;; So we accept less risk in the balance ;; @b43 A __@b44* larger sample__
--- @sm
# Two make it __@ti2 smaller__
table The fact | What it changes | The sample
- @i1 Another test covers // the same assertion well | Risk that we accept: __@i12 higher__ | __@i13* Smaller__
- @i2 We sort the balances by size | Variability: __@i22 lower__ | __@i23* Smaller__
--- @not
# And one __@ti3=yellow does nothing__
[left 42]
image filing-pile 1:1 w=480
[right]
list plain
- @l1 The company sends // __@l12 twice as many bills__
- @l2 The total is the same
- @l3 So the sample stays // __@l32* about the same__
```

On the exam, nobody tells you the factor. They give you a fact, and you ask yourself what it [ti1] changes. [b1] We want to rely more on a control. So the tolerable rate is [b12] lower, and the sample is [b13] larger. [b2] Performance materiality goes down. Tolerable misstatement is [b22] lower, so it's [b23] larger again. [mo] Here are two more. [b3] Last year, we [b31] found many mistakes. We expect more this year, [b33] so it's [b34] larger. [b4] And this year, [b41] the controls are weak. We accept less risk in the balance, [b43] so that sample is [b44] larger, [ti4] too. [sm] Now two that make it [ti2] smaller. [i1] Another test covers the same assertion, and it's a good one. We can accept [i12] more risk here, so it's [i13] smaller. [i2] And we sort the balances by size. There's [i22] less variability in each group, so it's [i23] smaller, too. [not] And one [ti3] does nothing. [l1] The company sends [l12] twice as many bills, [l2] for the same total. [l3] What we can accept is the same, and so is what we expect. So the sample stays [l32] about the same.

## The whole thing on one screen (recap)

```screen
# What __@ti1 makes a sample bigger__
recap
- @r1 :ruler: What you can accept | __@y1* Less__
- @r2 :eye: The mistakes you expect | __@y2* More__
- @r3 :shield-check: The risk you accept | __@y3* Less__
- @r4 :shuffle: How different the amounts are | __@y4* More__, until you sort them
- @r5 :files: The number of items | It __@y5=yellow* hardly matters__
- @r6 :dollar-sign: The dollars | Compare them with __@y6* what you can tolerate__
```

So, what [ti1] makes a sample bigger? [r1] You can accept [y1] less, so you have to look harder. [r2] You expect [y2] more mistakes, so you have less room. [r3] You accept [y3] less risk, which is the same as being more sure. [r4] Or, in a balance, the amounts are [y4] more different, until you sort them. [r5] The number of items [y5] hardly matters. [r6] And the dollars only matter next to [y6] what you can tolerate.

## Where to go next (outro)

[links] So when you see a fact, find what it changes, and the size follows. [next] In the next video, we'll ask what comes before the size: which list you pick from, and how you pick. And we'll meet a huge sample that got it wrong.
