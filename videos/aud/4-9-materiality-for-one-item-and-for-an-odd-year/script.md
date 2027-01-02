---
number: 4.9
title: Materiality for one item, // and for an odd year
subtitle: Special items, adjusted benchmarks, and small errors that matter
bear: crystal-ball
voice: Wren
spoken: shine
links: Materiality: the chapter, practice questions, and a simulation
---

## Five percent of what? (hook)

```screen
# How big does a mistake have to be __@ti1 to matter__?
[left 38]
image hotel-beds 1:1 w=460
[right]
big That's __@h1* materiality__
list plain
- @h2 A usual start: __@h2b 5% of income before taxes__
- @h3 Easy, in __@h3b a normal year__
--- @odd1
# But it's October, and __@ti2=yellow this year is odd__
table Grizzly Hospitality Inc. |
- @i1 Income before taxes, nine months so far | $4,500,000
- @i2 5% of that | ((@i2b=black $225,000))
list plain
- @i3 That is not __@i3b=yellow a whole year__
- @i4 And part of it came from __@i4b=yellow selling a hotel__
```

How big does a mistake have to be [ti1] to matter to the people who read the statements? [h1] That's materiality. [h2] A usual way to start is [h2b] 5% of income before taxes. [h3] And in [h3b] a normal year, that's easy. [odd1] But say that it's October, we're planning an audit, and [ti2] this year is odd. [i1] So far, Grizzly Hospitality has earned $4,500,000. [i2] 5% of that is [i2b] $225,000. And that's the wrong number, for two reasons. [i3] Nine months aren't [i3b] a whole year. [i4] And some of that money came from [i4b] selling a hotel, which won't happen again. [title] In this video, we'll fix that number, [order] in the right order, and see [wrong] what happens if you get the order wrong. Then we'll look at [season] a business with one big season, and at [jump] profits that jump, or disappear. After that, we'll give [item] one item a number of its own. [four] And we'll finish with four small mistakes, where the biggest one is the harmless one.

## Take out, then stretch (order)

```screen
# Grizzly Hospitality Inc. __@ti0 runs 14 hotels__
[left 38]
image hotel-check 1:1 w=460
[right]
list plain
- @x1 Its guests travel __@x1b for work__, all year
- @x2 It is private: __@x2b AICPA standards__
- @x3 We plan the audit in October, // __@x3b before the year is over__
--- @tak
# First, take out __@ti1 what won't happen again__
[left 38]
image mountain-hotel 1:1 w=460
[right]
table Grizzly Hospitality Inc. | Nine months
- @a1 Income before taxes | $4,500,000
- @a2 Gain on the hotel that it sold | __@a2b=yellow (900,000)__
- (total) @a3 What the other hotels earned | ((@a3b=black $3,600,000))
text @a4 This is called __@a4b* normalizing__
--- @str
# Then stretch it __@ti2 to a whole year__
columns h=330 max=4800000 $ lines=1
- @b1 gray Nine months | 3600000
- @b3 green Twelve months | ((@b3b 4800000))
eq @b2 $3,600,000 ÷ 9 = __@b2b $400,000__ a month | @b3 × 12 = $4,800,000
text @b4 This is called __@b4b* annualizing__. It works here because the months are __@b5 about the same__.
--- @five
# Now take __@ti3 the percentage__
eq @c1 $4,800,000 × 5% | @c2 = ((@c2b $240,000))
table Income before taxes |
- @c3 Two years ago | @c3 $4,500,000
- @c4 Last year | @c4 $5,100,000
- (total) @c5 This year, by our math | @c5 __@c5b $4,800,000__
text @c6 The 5% is __@c6b* our judgment__. The standards do not set one.
```

Here's our client. Grizzly Hospitality [ti0] runs 14 hotels. [x1] The guests travel [x1b] for work, all through the year. [x2] It's a private company, so we follow [x2b] the AICPA's standards. [x3] And we plan the audit in October, [x3b] before the year is over. [tak] So first, take out [ti1] what won't happen again. [a1] Start with the $4,500,000. [a2] In June, the company sold a hotel, and made [a2b] $900,000 on the sale. [a3] Without that, the other hotels earned [a3b] $3,600,000. [a4] This step is called [a4b] normalizing. [str] Then stretch the number [ti2] to a whole year. [b1] We have nine months. [b2] So divide by nine, and you get [b2b] $400,000 a month. [b3] Times twelve, that's [b3b] $4,800,000. [b4] This step is [b4b] annualizing. And it works here, because business travelers come all year, so the months are [b5] about the same. [five] Now take [ti3] the percentage. [c1] 5% of $4,800,000 [c2] is [c2b] $240,000. Is that reasonable? Look back. [c3] Two years ago, the company earned $4,500,000, [c4] and last year, $5,100,000. [c5] So [c5b] $4,800,000 fits. [c6] And that 5% is [c6b] our judgment. The standards don't set a percentage.

## What if you skip a step? (wrong)

```screen
# Two ways __@ti1=yellow to get it wrong__
table What somebody did | Income used | Materiality
- @d1 Left the gain in | @d1b $6,000,000 | @d1c __@d1c+0.2=yellow $300,000__
- @d3 Forgot the last three months | @d3b $3,600,000 | @d3c __@d3c+0.2=yellow $180,000__
- (total) @d4 Take out, then stretch | @d4 $4,800,000 | @d4 ((@d4b $240,000))
--- @gai
# A third way: do it __@ti2=yellow in the wrong order__
table Stretch first, and then take out the gain |
- @d2 Nine months, stretched to twelve | $6,000,000
- @d2b The gain | (900,000)
- (total) @d2c Too high, by $300,000 | ((@d2d=black $5,100,000))
--- @ins
# Part of the gain __@ti5=yellow is still in there__
stack @e1 max=1200000 The gain, stretched from nine months to twelve: __@e1b $1,200,000__
- @e2 gray 900000 __@e2b $900,000__ ;; You take this out
- @e3 green 300000 __@e3b=yellow $300,000__ ;; This is still in there
text @e4 So take it out __@e4b* before__ you stretch
--- @hilo
# Wrong in __@ti3 two directions__
buckets h=200
- @f1 ![careless] Too high
  - @f2 We test __@f2b=yellow too little__
  - @f3 A mistake that matters can get past us
- @f4 ![overtime] Too low
  - @f5 We test __@f5b too much__
  - @f6 It costs time, and finds small things
```

Here's what goes wrong [ti1] if you skip a step. [d1] One person leaves the gain in, and stretches all of it. [d1b] That makes $6,000,000, [d1c] and materiality comes out at $300,000. [d3] Another one takes the gain out, but forgets to stretch. [d3b] So it stays at $3,600,000, [d3c] and $180,000. [d4] The right answer is in between: [d4b] $240,000. [gai] And there's a third way to get it wrong. You do both steps, but [ti2] in the wrong order. [d2] You stretch first, and get $6,000,000. [d2b] Then you take out the gain of $900,000, [d2c] and you have [d2d] $5,100,000. That's $300,000 too high. Why? [ins] Because part of the gain [ti5] is still in there. [e1] When you stretched nine months to twelve, you stretched the gain, too, [e1b] to $1,200,000. [e2] You took out [e2b] $900,000, [e3] so [e3b] $300,000 stayed. [e4] That's why you take it out [e4b] before you stretch. [hilo] And it can go wrong in [ti3] two directions. [f1] If your number is too high, [f2] you test [f2b] too little, [f3] and a mistake that matters can get past you. [f4] If it's too low, [f5] you test [f5b] too much. [f6] That's safer, but you spend hours on small things.

## When most of the year is still to come (season)

```screen
# A toy store earns most of its money __@ti1 in one season__
columns h=420 max=1400000 $ lines=2
- @g1 gray January // to March | 200000
- @g2 gray April // to June | 200000
- @g3 gray July // to September | 200000
- @g4 green October // to December | ((@g4b 1400000))
--- @fal
# The stretch is __@ti3=yellow not even close__
[left 38]
image toys 1:1 w=460
[right]
table | Income | 5% of it
- @g50 First nine months | @g50b $600,000 |
- @g5 Stretched to a year | @g5b $800,000 | @g5c __@g5c+0.2=yellow $40,000__
- @g6 The real year | @g6b $2,000,000 | @g6c __@g6c+0.2* $100,000__
--- @use
# So don't stretch. __@ti2 Find a whole year.__
[left 38]
image calendar 1:1 w=460
[right]
list ticks
- @j1 __@j1b Last year's__ full year
- @j2 Or __@j2b this year's budget__, // if past budgets came true
- @j3 Then look again when __@j3b* the real year is in__
```

Stretching has one weak spot. Take a toy store. It earns [g1] $200,000 from January to March, [g2] $200,000 in the spring, [g3] $200,000 in the summer, [g4] and then the holidays come, and it earns [g4b] $1,400,000. So most of its money comes [ti1] in one season. [fal] Say that it's October again. [g50] The first nine months come to [g50b] $600,000. [g5] Stretch them to a year, and you get [g5b] $800,000, [g5c] so materiality would be $40,000. [g6] But the real year will be [g6b] $2,000,000, [g6c] and 5% of that is $100,000. So the stretch is [ti3] not even close. [use] So here, you don't stretch. You look for [ti2] a whole year. [j1] You could use [j1b] last year's, [j2] or [j2b] this year's budget, if the company's budgets usually come true. [j3] And whichever you use, look at your number again when [j3b] the real year is in.

## When profit jumps, or disappears (jump)

```screen
# A farm's profit __@ti1 jumps with the weather__
columns h=330 max=5000000 $ lines=1
- @k1 gray Year 1 | 1000000
- @k2 gray Year 2 | 5000000
- @k3 gray Year 3 | 3000000
- @k4 green Average | ((@k4b 3000000))
eq @k5 $3,000,000 × 5% | @k6 = ((@k6b $150,000))
text @k7 With one year at a time, it would go from __@k7b=yellow $50,000__ to __@k7c=yellow $250,000__
--- @fer
# For a ferry company, 2019 was __@ti2 a normal year__
[left 38]
image ferry 1:1 w=500
[right]
big @l1 Irish Continental Group
list plain
- @l2 Its auditor used __@l2b about 6% of profit__, // without the unusual items
- @l3 Materiality was __@l3b €2.8 million__
small Annual report 2019, auditor's report
--- @cov
# In 2020, it __@ti8=yellow couldn't count on a profit__
text @l6 The auditor said that profit "__@l6b=line could not be reliably estimated__"
table Irish Continental Group | 2019 | 2020
- @l4 Percentage | @l4 About 6% | @l4b About 0.8%
- @l5 Of what? | @l5 Profit | @l5b __@l5b+0.2* Revenue__
- (total) @l7 Materiality | @l7 €2.8 million | ((@l7b €2.1 million))
small Annual report 2020, auditor's report
--- @fix
# Match the fix __@ti3 to the problem__
table What's odd? | What to do
- @m1 One strange event | @m1b __@m1b+0.2* Take it out__
- @m2 Nine months, all alike | @m2b __@m2b+0.2* Stretch it__
- @m3 One big season | @m3b __@m3b+0.2* Use a whole year__
- @m4 It jumps every year | @m4b __@m4b+0.2* Average a few years__
- @m5 No profit to count on | @m5b __@m5b+0.2* Use revenue__
```

What about a profit that [ti1] jumps every year? Take a farm. [k1] It earns $1,000,000, [k2] then $5,000,000, [k3] then $3,000,000. It all depends on the weather. There's no strange event to take out. [k4] So we use the average, [k4b] $3,000,000, [k5] and 5% of that [k6] is [k6b] $150,000. [k7] With one year at a time, materiality would jump, too, from [k7b] $50,000 to [k7c] $250,000. And the farm is the same size. [fer] And sometimes, you can't count on any profit. [l1] Irish Continental Group runs Irish Ferries. Its audit follows Irish rules, but the thinking is the same. 2019 was [ti2] a normal year. [l2] Its auditor used [l2b] about 6% of profit, without the unusual items, [l3] and that came to [l3b] 2.8 million euros. [cov] Then came 2020, and people stopped traveling. [l6] The auditor said that profit [l6b] could not be reliably estimated. So [ti8] it couldn't start from profit. [l4] Instead of 6%, it used [l4b] about 0.8%, [l5] and it took that from [l5b] revenue. [l7] That came to [l7b] 2.1 million euros. [fix] So match the fix [ti3] to the problem. [m1] If one strange event bent the number, [m1b] take it out. [m2] If you only have nine months, and they're all alike, [m2b] stretch them. [m3] If there's one big season, [m3b] use a whole year. [m4] If profit jumps every year, [m4b] take an average. [m5] And if there's no profit to count on, [m5b] use revenue.

## One item with its own number (item)

```screen
# Some readers open __@ti1 one note first__
[left 38]
image read-between-numbers 1:1 w=480
[right]
list plain
- @n0 For the statements as a whole: __@n0b $240,000__
- @n1 Most of Grizzly Hospitality Inc.'s owners // __@n1b don't work there__
- @n2 They want to know __@n2b what the officers are paid__
- @n3 So that note gets __@n3b* a lower level__
big @n4 The pay note: __@n4b* $30,000__
--- @usu
# Three items that __@ti6 often get one__
cards h=250
- @w1 ![cash-chest] __@w1b* What officers // are paid__
- @w2 ![related-party-hidden-string] __@w2b* Deals with // related parties__
- @w3 ![robot-test] __@w3b* What the industry // is judged by__ ;; @w3c Such as research costs
--- @bon
# A $45,000 bonus __@ti2=yellow is missing from the note__
stack max=240000 The statements as a whole: $240,000
- @o1 green 45000 __@o1b $45,000__
- @o1 (hatch) 195000 Far below it
stack @o2 max=240000 The pay note: __@o2b $30,000__
- @o2 gray 30000 
- @o3 green 15000 __@o3b=yellow $15,000 over__
text @o4 So for that note, it is __@o4b* material__
--- @pm
# Each number gets __@ti3 a cushion__
table | The statements | The pay note
- @p1 Materiality | @p1 $240,000 | @p1b $30,000
- @p2 Performance materiality, 70% | @p2b ((@p2b+0.2=black $168,000)) | @p3 ((@p3b $21,000))
text @p4 Small mistakes can __@p4b add up__, so we test with less
small @p5 For a public company, the PCAOB says the same about __@p5b tolerable misstatement__
--- @rea
# Is that a reason for __@ti4 a lower level__?
table What somebody says | Yes or no
- @r1 "Readers care about smaller mistakes here." | @r1b __@r1b+0.2* Yes__
- @r2 "It's a small account." | @r2b __@r2b+0.2=yellow No__
- @r3 "It had mistakes last year." | @r3b __@r3b+0.2=yellow No__: lower performance materiality
- @r4 "We only test a sample of it." | @r4b __@r4b+0.2=yellow No__: that's tolerable misstatement
```

[n0] Our [n0b] $240,000 covers the statements as a whole. But some readers open [ti1] one note first. [n1] Most of Grizzly Hospitality's owners [n1b] don't work there. [n2] And they want to know [n2b] what the officers are paid. A much smaller mistake there would change what they think. [n3] So that note gets [n3b] a lower materiality level of its own. [n4] We pick [n4b] $30,000. [usu] Three items [ti6] often get one. [w1] There's [w1b] what the officers are paid. [w2] There are deals [w2b] with related parties. [w3] And there's the line that [w3b] a whole industry is judged by, [w3c] such as research costs at a drug company. [bon] Now, back at the hotels, we find that a bonus of $45,000 [ti2] is missing from that note. [o1] Beside the $240,000, [o1b] it's small. [o2] But the pay note has [o2b] $30,000, [o3] and it's [o3b] $15,000 over that. [o4] So for that note, it's [o4b] material. [pm] And each number gets [ti3] a cushion, because [p4] small mistakes can [p4b] add up. [p1] The statements have $240,000, [p1b] and the pay note has $30,000. [p2] We test with less than that, and we call it performance materiality. Here, it's 70%, [p2b] so that's $168,000, [p3] and [p3b] $21,000. [p5] For a public company, the PCAOB says the same about [p5b] tolerable misstatement. [rea] So when does an item get [ti4] a lower level? [r1] When readers care about smaller mistakes there. [r1b] That's a good reason. [r2] It's a small account? [r2b] No. That only makes a big mistake less likely. [r3] It had mistakes last year? [r3b] No. For that, you lower performance materiality. [r4] We only test a sample of it? [r4b] No. That's what tolerable misstatement is for.

## Four small mistakes (four)

```screen
# Four mistakes, __@ti1 all below $240,000__
columns h=330 max=240000 $ lines=2
- @s1 gray Repairs called // cleaning costs | 180000
- @s2 gray A power bill, // left out | 15000
- @s3 gray January's cash, // in December | 30000
- @s4 gray A sale that // never happened | 35000
list plain
- @s5 The biggest one is a __@s5b* classification error__
- @s6 Profit stays __@s6b the same__
--- @tow
# January's cash __@ti2=yellow hides a broken promise__
[left 38]
image bank 1:1 w=460
[right]
text @t1 The covenant: __@t1b at least $2,000,000__ of cash
table On December 31 |
- @t2 Cash in the books | @t2 $2,010,000
- @t4 Cash that came in January | __@t4b=yellow (30,000)__
- (total) @t5 Cash that it really had | ((@t5b $1,980,000))
text @t6 The bank would __@t6b* want to know that__
--- @fak
# And the fake sale __@ti3=yellow was no accident__
[left 38]
image covered-eyes 1:1 w=460
[right]
list plain
- @u1 A manager made it up, __@u1b to get a bonus__
- @u2 What __@u2b else__ did that person do?
- @u3 Can we believe __@u3b what they told us__?
text @u4 A small fraud __@u4b* is not a small thing__
--- @ver
# Size is __@ti4 only the first question__
table Mistake | Amount | Material?
- @v1 Repairs | @v1 $180,000 | @v1b Probably not
- @v2 The power bill | @v2 $15,000 | @v2b Probably not
- @v3 January's cash | @v3 $30,000 | @v3b __@v3b+0.2* Yes: the bank__
- @v4 The fake sale | @v4 $35,000 | @v4b __@v4b+0.2* Yes: a manager's fraud__
--- @tog
# Then look at them __@ti7 together__
table What it does to income | Too high by
- @y1 The power bill | $15,000
- @y2 The fake sale | $35,000
- (total) @y3 Together | ((@y3b=black $50,000))
text @y4 Ask the company __@y4b* to correct every one of them__
```

Last, the audit is almost done, and we've found four mistakes. All of them are [ti1] below $240,000. [s1] $180,000 of repairs were called cleaning costs. [s2] A power bill for $15,000 was left out. [s3] $30,000 of cash that came in January was counted in December. [s4] And there's a $35,000 sale that never happened. [s5] Look at the biggest one. It's [s5b] a classification error. It moves a cost from one line to another, [s6] so profit stays [s6b] the same. [tow] Now look at January's cash, because [ti2] it hides something. [t1] The company promised its bank to keep [t1b] at least $2,000,000 in cash. A promise like that is called a covenant. [t2] In the books, it has $2,010,000, so that looks fine. [t4] But [t4b] $30,000 of it came in January. [t5] So on December 31, it really had [t5b] $1,980,000. That small mistake hides a broken covenant, [t6] and the bank [t6b] would want to know that. [fak] And the fake sale [ti3] was no accident. [u1] A manager made it up [u1b] to get a bonus. [u2] So what [u2b] else did that person do? [u3] And can we still believe [u3b] what they told us? [u4] A small fraud [u4b] isn't a small thing. [ver] So size is [ti4] only the first question. [v1] The repairs are the biggest, and they're probably [v1b] not material. [v2] The power bill is small, and it changes nothing for a reader, so [v2b] probably not. [v3] January's cash is material, [v3b] because of the bank. [v4] And so is the fake sale, [v4b] because it's fraud by a manager. [tog] Then look at them [ti7] together, because small mistakes can add up. [y1] The power bill makes income $15,000 too high, [y2] and the fake sale, $35,000. [y3] Together, that's [y3b] $50,000. [y4] And we ask the company [y4b] to correct every one of them.

## Your number, for an odd year (recap)

```screen
# One item, and one odd year
recap
- @z1 :scissors: Once only | Normalize, __@re1* and do that first__
- @z2 :calendar: Part of a year | Annualize, if __@re2* the months are alike__
- @z3 :snowflake: One big season | Use __@re3* a whole year__
- @z4 :trending-up: It jumps | Average it, or __@re4* use revenue__
- @z5 :user: One item | A lower number, if __@re5* readers care about less__
- @z6 :scale: A small mistake | Ask __@re6* what it does__
```

So, let's put it together. [z1] If something happened only once, take it out, [re1] and do that first. That's normalizing. [z2] If you have part of a year, stretch it, as long as [re2] the months are alike. That's annualizing. [z3] If there's one big season, use [re3] a whole year. [z4] If profit jumps around, take an average, and if you can't count on it, [re4] use revenue. [z5] Give one item a lower number when [re5] readers care about smaller mistakes there. [z6] And when you find a small mistake, don't stop at its size. Ask [re6] what it does.

## Where to go next (outro)

[links] The next time that somebody hands you a 5%, ask them, 5% of what? [next] In the next video, we'll put numbers on the risk that an auditor gets it wrong, with the audit risk model. [date] Enjoy your stay.
