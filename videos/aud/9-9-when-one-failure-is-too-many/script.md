---
number: 9.9
title: When one failure // is too many
subtitle: Discovery sampling, and what to do when a control does not pass
bear: pie
voice: Brendon
spoken: shine
links: Sampling for Tests of Controls: the chapter, practice questions, and a simulation
---

## Some things should never happen (hook)

```screen
# For some controls, __@a0=yellow one failure is too many__
buckets h=230
- @a1 ![stamp] A missing signature
  - @a1b A few in a year // __@a1c may be fine__
- @a2 ![moves-cash] Money sent to a thief
  - @a2b __@a2c=yellow Even once__ is serious
text @a3 To look for it, you use __@a3b* discovery sampling__
--- @k0
# It happened __@k0b=yellow at Koss__
logo koss
[left 38]
image headphones 1:1 w=480
[right]
big @k0 Koss makes headphones
list plain
- @k1 A senior accounting officer stole // __@k1b more than $30 million__
- @k2 The SEC said that the CEO was supposed // to approve __@k2b big invoices__
- @k3 But a wire transfer __@k3b=yellow is not an invoice__
small @k0 SEC, complaints against Koss and its former officer, // 2010 and 2011
--- @w0
# In October 2009, __@w1 17 wires__ went out
logo koss
svg h=300
<many name="landmark" count="17" across="17" x="0" y="40" size="60" step="88" green="1 2 3 4 5 6 7 8 9 10 11 12 13 14 15 16 17" data-at="w1" />
<text x="0" y="180" data-at="w2">Together: about <tspan font-weight="500">$1.5 million</tspan></text>
<text x="0" y="250" data-at="w4">Each one: almost <tspan font-weight="500">$90,000</tspan>, on average</text>
text @w3 __@w3b* Find just one__, and you have a thread to pull
small @w0 SEC, complaints against Koss and its former officer, 2010 and 2011
```

Most controls can fail now and then. For a few of them, [a0] one failure is too many. [a1] Say that a manager forgets to sign a bill. [a1b] If it happens a few times in a year, [a1c] that may be fine. [a2] But what if somebody sends the company's money to a thief? [a2b] Then [a2c] even once is serious. [a3] So auditors have a special kind of sample for this, called [a3b] discovery sampling. [k0] It has happened. Koss makes headphones, and [k0b] for years, [k1] a senior accounting officer stole [k1b] more than $30 million from it. [k2] The SEC said that the CEO was supposed to approve [k2b] big invoices. [k3] But a wire transfer [k3b] isn't an invoice, so that rule never saw them. [w0] In October 2009 alone, the officer sent [w1] 17 wires. [w2] Together, they took about $1.5 million. [w4] That's almost $90,000 each, on average. [w3] So if you [w3b] find just one wire like that, you pull on it, and the rest can come out. [title] In this video, we'll see [fit] when discovery sampling fits, [size] how many items it takes, and [zero] what it means if you find nothing, [one] or if you find one. Then, when a control does fail, we'll see [chain] what that does to your other work, [other] if another control can help, and [tell] who has to know.

## Did it ever happen? (fit)

```screen
# Grizzly Electronics Inc. __@b1 sends 12,000 wires__
[left 40]
image television 1:1 w=520
[right]
list plain
- @b1 It sells televisions, and // __@b1b pays its suppliers by wire__
- @b2 The chief financial officer (CFO) // __@b2b approves every wire__
- @b3 One wire without that could be __@b3b=yellow theft__
--- @c0
# You can ask __@c0b two different questions__
buckets h=210
- @c1 ![checklist] How often does it fail?
  - @c1b You expect __@c1d a few failures__
  - @c1c Ordinary __@c1e* attribute sampling__
- @c2 ![magnifier] Does it ever happen?
  - @c2b You expect __@c2d none__
  - @c2c __@c2e* Discovery sampling__
--- @d0
# It doesn't fit a control that __@d0b=yellow fails a lot__
svg h=330
<text x="0" y="40" data-at="d1">A control fails 4% of the time. You test 50.</text>
<many name="file-text" count="50" across="25" x="0" y="80" size="42" step="60" green="18 37" data-at="d2" />
text @d3 You will almost always find one, // so finding one __@d3b=yellow tells you nothing new__
--- @dd
# And it doesn't __@ddb=yellow count dollars__
buckets h=210
- @dd1 ![stamp] Was it approved?
  - @dd1b Yes or no
  - @dd1c __@dd1c+0.2* Discovery sampling__ can help
- @dd2 ![cash] How much is wrong?
  - @dd2b An amount
  - @dd2c You need __@dd2d* variables sampling__
```

Let's use it. Grizzly Electronics Inc. [b1] sells televisions, and [b1b] it pays its suppliers by wire, 12,000 times a year. [b2] The chief financial officer, or CFO, has to [b2b] approve every wire before it goes. [b3] A wire that skips that step [b3b] could be theft. [c0] Now, you can ask [c0b] two different questions about a control. [c1] One is, how often does it fail? [c1b] You expect [c1d] a few failures, and you want to know the rate. [c1c] That's ordinary [c1e] attribute sampling. [c2] The other question is, does it ever happen? [c2b] You expect [c2d] none, and one would matter a lot. [c2c] That's [c2e] discovery sampling. [d0] So it doesn't fit a control that [d0b] fails a lot. [d1] Say that one fails 4% of the time, and you test 50 items. [d2] On average, two of them will be failures. [d3] You'll almost always find at least one, so finding one [d3b] tells you nothing new. [dd] And discovery sampling doesn't [ddb] count dollars, either. [dd1] Was this wire approved? [dd1b] That's a yes or a no, [dd1c] so discovery sampling can help. [dd2] But how much is the inventory overstated? [dd2b] That's an amount, [dd2c] and for that, you need [dd2d] variables sampling.

## How many do you test? (size)

```screen
# You __@e0 set two numbers__
cards h=230
- @e1 ![lottery-balls] __@e1+0.3 The critical rate__ ;; @e1b The lowest rate that // you want to catch: __@e1c* 1%__
- @e2 ![target] __@e2+0.3 Confidence__ ;; @e2b How sure you are // to catch it: __@e2c* 95%__
--- @f0
# If 1 wire in 100 is bad, __@f0b will you catch one__?
table tight You test | The chance of catching at least one
- @f1 1 | ((@f1b=black 1%))
- @f2 100 | ((@f2b=black 63%))
- @f3 299 | ((@f3b 95%))
--- @f4
# Why only 63%, when you test __@f4b 100 wires__?
[left 38]
image covered-eyes 1:1 w=480
[right]
big @f5 Each wire has a __@f5b 99%__ chance of being fine
eq @f6 99% | @f6+0.5 × 99% | @f6+1 × 99%... | @f7 = __@f7b=yellow 37%__
text @f8 So you miss every bad wire __@f8b=yellow 37% of the time__
text @f9 And you catch one __@f9b* the other 63%__
--- @g0
# The chance __@g1 climbs, and then slows down__
chart h=520 x=0..350 y=0..100:25 % left=130 xt="0 0, 100 100, 200 200, 300 300"
- @g1 line green 0,0.0 10,9.6 20,18.2 30,26.0 45,36.4 60,45.3 80,55.2 100,63.4 120,70.1 140,75.5 160,80.0 180,83.6 200,86.6 230,90.1 260,92.7 299,95.0 330,96.4 350,97.0 dur=2.2
- @g2! (ring@g2+0.3) dot dark 230,90.1 at=170,72 ;; 230 for 90%
- @g3! (ring@g3+0.3) dot dark 299,95.0 at=280,76 ;; 299 for 95%
text Wires tested, if 1% of all the wires are bad. The last 5 points take __@g4* 69 more__
--- @h0
# A table __@h0b gives you the size__
table Critical rate | 90% confidence | 95% confidence
- @h1 5% | 45 | __@h1b 59__
- @h2 2% | 114 | __@h2b 149__
- @h3 1% | 230 | ((@h3b 299))
text @h4 To catch something rarer, __@h4b* you test more__
--- @i0
# The critical rate is __@i0b* your decision__
list
- (x@i1) @i1 Management says that bad wires // are __@i1b=yellow close to zero__
- (x@i2) @i2 Grizzly Electronics Inc. // has __@i2b=yellow 12,000 wires__
- (v@i3) @i3 You want to catch a rate // __@i3b of 1% or more__, and be 95% sure
```

So how many wires do you test? [e0] You set two numbers. [e1] The first is the critical rate. [e1b] That's the lowest rate of failure that you want to be sure to catch. Let's say [e1c] 1%. [e2] The second is [e2b] how sure you want to be of catching it. That's the confidence level, and we'll take [e2c] 95%. [f0] Why does the sample have to be big? Say that 1 wire in 100 is bad, [f0b] and see if you'd catch one. [f1] Test a single wire, and your chance is [f1b] 1%. [f2] Test 100, and it's still only [f2b] 63%. [f3] It takes 299 wires to get to [f3b] 95%. [f4] Why is it only 63%, when you test [f4b] 100 of them? [f5] Well, each wire that you pick has a [f5b] 99% chance of being fine. [f6] So multiply 99% by 99%, and again, 100 times. [f7] You get [f7b] 37%. [f8] That's how often [f8b] every wire you pick is a good one, and you miss the bad ones. [f9] The other 63% of the time, [f9b] you catch at least one. [g0] Here's the same thing as a picture, with every size of sample. [g1] The chance climbs quickly at first, and then it slows down. [g2] You reach 90% at 230 wires. [g3] You reach 95% at 299. So those last 5 points take you [g4] 69 more wires. [h0] You don't have to work that out. [h0b] A table gives you the size. [h1] At 95% confidence, a critical rate of 5% takes [h1b] 59 items. [h2] 2% takes [h2b] 149. [h3] And 1% takes [h3b] 299. [h4] So to catch something rarer, [h4b] you test more. [i0] And the critical rate is [i0b] your decision. [i1] Management may tell you that bad wires are [i1b] close to zero. That doesn't set it. [i2] Having [i2b] 12,000 wires hardly changes the sample, either. [i3] What counts is the rate that [i3b] you want to catch, and how sure you want to be.

## What if you find nothing? (zero)

```screen
# All 299 wires __@j0* were approved__
[left 38]
image authorization-signed 1:1 w=500
[right]
big @j1 You are 95% confident
list plain
- @j2 Fewer than __@j2b* 1 in 100__ wires are bad
- @j3 That does __@j3b=yellow not__ mean that there are none
--- @l0
# There could still be __@l0b=yellow a few__
big @l1 Grizzly Electronics Inc. sent __@l1b 12,000__ wires
stack max=12000 h=130
- @l1 gray 11880 ;; The other wires
- @l2 green 120 __@l2b 120__ ;; 1% of all of them
text @l3 The sample says that there are __@l3b* fewer than 120__ // It can't say that there are __@l3c=yellow zero__
```

Say that you test all 299, and [j0] the CFO approved every one. What do you know now? [j1] You can be 95% confident [j2] that fewer than [j2b] 1 wire in 100 is bad. [j3] But that does [j3b] not mean that there are none. [l0] There could still be [l0b] a few. [l1] Grizzly sent [l1b] 12,000 wires. [l2] And 1% of that is [l2b] 120. [l3] So your sample tells you that there are [l3b] fewer than 120 bad ones. It can't tell you that there are [l3c] zero.

## What if you find one? (one)

```screen
# Wire 187 was __@m0=yellow never approved__
[left 54]
doc Wire 187 ;; Grizzly Electronics Inc.
- @m1 Amount | __@m1b $38,500__
- @m2 CFO approval | __@m2b=yellow None__
- @m3 Paid to | __@m3b=yellow Unknown company__
- @m4 What came back | __@m4b=yellow Nothing__
[right]
text @m5 Now you __@m5b=yellow can't say__ // "fewer than 1 in 100"
--- @n0
# So __@n0b* stop, and investigate__
[left 38]
image follow-one-case 1:1 w=500
[right]
list numbers
- @n1 Who __@n1b sent it__, and where did it go?
- @n2 What else did __@n2b that person__ send?
- @n3 Think again about the __@n3b* risk of fraud__
- @n4 Tell __@n4b the managers above__ that person
- @n5 Was it a manager? Then tell __@n5b the board__
--- @o0
# What you __@o0b=yellow don't do__
list
- (x@o1) @o1 Finish the sample, and say that // __@o1b 1 in 299__ is less than 1%
- (x@o2) @o2 __@o2b=yellow Replace it__ with another wire
- (x@o3) @o3 Ask for the signature __@o3b=yellow now__
```

Now say that you get to wire 187, and [m0] nobody approved it. [m1] It's for [m1b] $38,500. [m2] The CFO [m2b] never saw it. [m3] It went to [m3b] a company that nobody at Grizzly knows, [m4] and [m4b] nothing ever came back for it. [m5] Your plan only works if the sample has no failures at all. So now you [m5b] can't say that fewer than 1 in 100 are bad. [n0] You [n0b] stop sampling, and investigate. [n1] Find out who [n1b] sent this wire, and where the money went. [n2] Look at everything else that [n2b] that person sent. [n3] Think again about [n3b] the risk of fraud, in the whole audit. [n4] And tell [n4b] the managers above that person. [n5] If the person is a manager, then tell [n5b] the people who oversee the company, such as the board. [o0] There are also things that you [o0b] don't do. [o1] You don't finish the sample, and say that [o1b] 1 in 299 is less than 1%. [o2] You don't [o2b] replace the wire with another one. [o3] And a signature that you ask for [o3b] now proves nothing about the day it was sent.

## When an ordinary control fails (chain)

```screen
# A manager checks __@p0 every bill__ before it's paid
[left 38]
image clerk 1:1 w=500
[right]
table tight Ordinary attribute sample |
- @p1 Bills tested | 90
- @p2 Not checked | 3, or __@p2b 3.3%__
- @p3 Upper deviation rate | ((@p3b=black 8.4%))
- @p4 We can tolerate | 7%
text @p5 8.4% is more than 7%: // __@p5b=yellow* we can't rely on it__
--- @q0
# One failure __@q0b knocks over the next thing__
[left 38]
image dominoes 1:1 w=520
[right]
list numbers
- @q1 The control failed, so control risk // __@q1b goes up__
- @q2 A misstatement in the bills // is now __@q2b more likely__
- @q3 So you can accept __@q3b* less risk // of missing it__
- @q4 So you do __@q4b* more testing yourself__
--- @s0
# You can change __@s0b three things__
cards h=230
- @s1 ![letter] __@s1+0.3 Nature__ ;; @s1b Ask the suppliers, // not only the company
- @s2 ![calendar] __@s2+0.3 Timing__ ;; @s2b Test at year-end, // not in October
- @s3 ![filing-pile] __@s3+0.3 Extent__ ;; @s3b Test 75 balances, // not 25
```

Now take an ordinary control, where a few failures are fine. At Grizzly, a manager checks [p0] every supplier's bill before it's paid. [p1] You test 90 bills, [p2] and 3 of them were never checked. That's [p2b] 3.3%. [p3] But with an allowance for bad luck, the real rate could be as high as [p3b] 8.4%. [p4] You can only tolerate 7%, [p5] so you [p5b] can't rely on this control. What happens next? [q0] One thing [q0b] knocks over another. [q1] The control failed, so control risk, the risk that the controls miss a mistake, [q1b] goes up. [q2] That makes it [q2b] more likely that what Grizzly owes is misstated. [q3] So you can accept [q3b] less risk of missing it. That's called detection risk. [q4] And to get it lower, you do [q4b] more testing yourself. [s0] You can change [s0b] three things about that testing. [s1] Nature is the kind of test. [s1b] You could write to the suppliers, and not only look at Grizzly's own papers. [s2] Timing is when you do it. [s2b] You could test at year-end, and not in October. [s3] And extent is how much you do. [s3b] Say that you planned to test 25 balances. Now it's 75.

## Could another control help? (other)

```screen
# Look for __@t0* a compensating control__
[left 38]
image bookkeeper 1:1 w=500
[right]
big @t1 Another control __@t1b over the same risk__
list plain
- @t2 Every Friday, an accountant // __@t2b matches each payment__ with its bill
- @t3 Would it catch a mistake __@t3b* that matters__?
- @t4 Does it work? __@t4b* You have to test it__, too
--- @u0
# The first control __@u0b=yellow still failed__
buckets h=230
- @u1 ![checklist] The Friday check works
  - @u1+0.8 You may be able // to rely on __@u1c* that one__
- @u2 ![broken-drill] The first one doesn't
  - @u2b You still have to judge // __@u2c=yellow how serious that is__
```

Before you do all that, [t0] look for a compensating control. [t1] That's another control that covers [t1b] the same risk. [t2] Say that every Friday, an accountant who doesn't pay the bills [t2b] matches each payment with its bill. [t3] Ask two things. Would it catch a mistake that's [t3b] big enough to matter? [t4] And does it really work? You [t4b] have to test it, like any other control. [u0] And the first control [u0b] still failed. [u1] If the Friday check works, you may be able to rely on [u1c] that one. [u2] But the company still has a control that doesn't work, so you [u2b] judge [u2c] how serious that is.

## Who has to know? (tell)

```screen
# How serious __@v0 is the failure__?
fork
- @v1 Could a __@v1b material misstatement__ get through? | @v1y Yes > __@v1c=yellow* Material weakness__
- @v2 Should __@v2b the board__ hear about it? | @v2y Yes > __@v2c* Significant deficiency__
- @v3 (end) __@v3b Control deficiency__
--- @x0
# The more serious it is, __@x0b the more people hear__
table tight How serious | Who you tell
- @x1 Control deficiency | __@x1b Management__, if it deserves // their attention
- @x2 Significant deficiency, or // material weakness | Management __@x2b and the board__, // __@x2c* in writing__
--- @y0
# Two things __@y0b=yellow don't make it go away__
list
- (x@y1) @y1 You found __@y1b no wrong amounts__. // What counts is what __@y1c* could__ get through.
- (x@y2) @y2 You did __@y2b more testing__. // That helps your audit, and not their control.
```

So [v0] how serious is it? [v1] Is there a reasonable chance that [v1b] a material misstatement gets through, and nobody catches it in time? [v1y] If so, it's [v1c] a material weakness, the most serious kind. [v2] If not, is it still important enough that [v2b] the board should hear about it? [v2y] Then it's [v2c] a significant deficiency. [v3] Anything else is just [v3b] a control deficiency. [x0] And that decides [x0b] who you tell. [x1] You tell [x1b] management about a control deficiency, if it deserves their attention. [x2] For the two serious kinds, you tell management [x2b] and those who oversee the company, such as the board, and you do it [x2c] in writing. [y0] Two things [y0b] don't make a deficiency go away. [y1] One is that you found [y1b] no wrong amounts. What counts is what [y1c] could get through. [y2] The other is that you did [y2b] more testing. That helps your audit. It doesn't fix their control.

## One failure, and what you do (recap)

```screen
# One failure, and __@ti1 what you do about it__
recap
- @r1 :search: When to use it | You expect __@r1b* none__, and one matters
- @r2 :calculator: The size | The __@r2b* critical rate__, and how sure you are
- @r3 :shield-check: You find none | It is __@r3b* below__ the critical rate, not zero
- @r4 :octagon-x: You find one | __@r4b=yellow* Stop__, and investigate
- @r5 :trending-up: A control fails | Do __@r5b* more testing yourself__
- @r6 :megaphone: And always | Judge __@r6b* how serious__ it is, and tell them
```

So [r1] use discovery sampling when you expect [r1b] no failures, and even one would matter. [r2] The size comes from the [r2b] critical rate, and how sure you want to be. [r3] If you find none, the real rate is probably [r3b] below the critical rate, but it may not be zero. [r4] If you find one, [r4b] stop, and investigate. [ti1] [r5] When any control fails, you do [r5b] more testing yourself. [r6] And you always judge [r6b] how serious it is, and tell the people who need to know.

## Where to go next (outro)

[links] That's the end of our unit on sampling. A few items can speak for thousands, if you pick them well, and listen when one of them is wrong. [next] In the next video, we'll turn to cash, and look for money that seems to be in two places at once. [date] See you over there.
