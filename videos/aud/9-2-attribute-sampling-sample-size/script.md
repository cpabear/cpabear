---
number: 9.2
title: Attribute sampling 1: // how many items to test
subtitle: Three judgments that set the size of the sample
bear: checklist
voice: Tegan
spoken: shine
links: Sampling for Tests of Controls: the chapter, practice questions, and a simulation
---

## How many do you need? (hook)

```screen
# How many items do you __@ti1 have to test__?
[left 38]
image filing-pile 1:1 w=480
[right]
big @att __@att+0.4* Attribute sampling__
list plain
- @smp You want to rely on a control, // so you __@smp+1.4 test a sample__
- @each Each item is __@each+0.7* a yes or a no__: // the control happened, or it didn't
- @oft You ask __@oft+0.8 how often it fails__
--- @gao
# The government __@ti2 checks its credit cards__
[left 38]
image card 1:1 w=460
[right]
big The GAO ;; Government Accountability Office
list plain
- @buy Government workers buy things // with a __@buy+0.8 government card__
- @app Did somebody else __@app+0.6 approve__ // each purchase?
small GAO-08-333, Governmentwide Purchase Cards, March 2008
--- @one
# Two groups, and __@prec* the same sample size__
svg h=430
<g data-at="one"><text x="0" y="36">All purchases over $50</text><bar x="0" y="62" width="1240" class="gray" /><text x="0" y="186" class="ax">Over 16 million</text></g><text data-at="big!" x="330" y="186" hl="big+0.2">More than 25 times as many</text><text data-at="n1!" x="1330" y="106" ring="n1">Tested: 96</text>
<g data-at="two"><text x="0" y="278">Those over $2,500</text><bar x="0" y="304" width="46" class="gray" lines="4" /><text x="0" y="428" class="ax">Over 600,000</text></g><text data-at="n2!" x="1330" y="348" ring="n2">Tested: 96</text>
text The size of the pile __@pil=yellow* does not decide it__
small GAO was estimating a rate, so its 96 is not from the tables in this video
```

[smp] When you want to rely on a control, you usually test a sample. [each] Each item is a yes or a no. The control happened, or it didn't. [oft] You ask how often it fails, and that's [att] attribute sampling. So the first question is, [ti1] how many do you test? [gao] Here's a real one. In 2008, the GAO, the government's own auditor, reported on [ti2] government credit cards. [buy] Workers use them to buy things for their offices. [app] Did somebody approve what they bought? [one] There were more than 16 million purchases, and [n1] the GAO tested 96. [two] Then it looked at the large ones alone. That was more than 600,000, and [n2] it tested 96 again. One group was [big] more than 25 times as large. But [prec] the samples were the same size, and the two answers were about equally precise. So it isn't the size of the pile [pil] that decides. [title] In this video, we'll see what does. [fail pile] First, what you test, [tolerate expect] and the three numbers that you choose. [read dials] Then how to find the size in a table, and which way each number moves it. [crowd several] And last, the size of the company, and one sample for several controls.

## What counts as a failure (fail)

```screen
# Owen approves __@ti1 every purchase order__
[left 38]
image owen 1:1 w=520 | @owen Owen
[right]
big @pol Polar Inc. ;; It makes skis
list plain
- @wood It buys a lot of wood and steel
- @owen Owen, the purchasing manager, // __@appr approves every order__
- @def We decide __@def+0.4 what a failure is__ // before we open anything
--- @doc
# This order __@ti2=yellow counts as a failure__
[left 48]
doc Purchase order ;; Polar Inc.
- @doc Ash boards | $2,400
- @cam Received | Yes
- @none Approved by | __@none+0.4=yellow Nobody__
[right]
big @dev __@dev+0.3* A deviation__
list plain
- @dev2 The control did not happen
- @once It counts __@once+0.4* once__, // for $24 or __@dol for $24,000__
- @nod We count failures, __@nod+0.9 and not dollars__
```

[pol] Polar makes skis, [wood] and it buys a lot of wood and steel. [owen] Owen, the purchasing manager, has to [appr] approve [ti1] every purchase order. We're the auditors, and [def] we decide what a failure is before we open anything. [doc] Here's an order for some boards. The price is right, [cam] and the wood came in. [none] But nobody approved it. [ti2] That's a failure, and the exam calls it [dev] a deviation. [dev2] The control was supposed to happen, and it didn't. [once] It counts once. It doesn't matter if the order was for $24, or [dol] for $24,000. [nod] We're counting failures, and not dollars.

## Which orders you pick from (pile)

```screen
# Pick from every order, for __@ti1 the whole year__
timeline 0..12 pad=0
- @all year gray 0..12 Every order that Owen had to approve
- @sep 9 September 30
- @gap 12 December 31
- @sep span green 0..9 We picked only from here
- @gap span gray 9..12 We know nothing
list plain
- @unit One order is the __@unit+0.5 sampling unit__
- @ext Test those months, too, __@ext+0.7 or cover them another way__
--- @chg
# The control changed, so it is __@ti2 two populations__
timeline 0..12 pad=0
- @chg year gray 0..12 Every order in the year
- @may 4 May 1 ;; A new system
- @sign span gray 0..4 Owen signs
- @blk span green 4..12 The system blocks an order with no approval
text Two controls, and __@each2* each has its own months__
--- @samp
# So each control gets __@own2 its own test__
[left 50]
image owen 1:1 w=420
cap @samp __@samp+0.4 Owen's signature__
text @samp2 __@samp2* A sample__ of the orders // that he signed
[right]
image servers 1:1 w=420
cap @auto __@auto+0.4 The system__
text @auto2 __@auto2* Once, or a few times__, if the // __@gen general controls__ around it work
--- @nos
# Two controls that __@ti3=yellow you don't sample__
cards h=230
- @prog ![servers] __@prog+0.3 A program__ ;; It works the same way each time ;; @prog2 __@prog2* Test it once, or a few times__
- @duty ![review-talk] __@duty+0.3 Nothing on paper__ ;; Such as two jobs, for two people ;; @wat __@wat* Watch, and ask__
```

So which orders do you pick from? [all] From every one that Owen had to approve, for [ti1] the whole year. [unit] Each order is one sampling unit. [sep] Say that we only picked from January through September. [gap] Then we'd know nothing about the last three months. [ext] We'd have to test those too, or cover them another way. [chg] And sometimes a control changes. [sign] Through April, Owen signs each order. [may] On May 1, a new system takes over, and [blk] it blocks any order without an approval. Those are two different controls, so they're [ti2] two populations, and [each2] each one covers its own months. [samp] So each control gets [own2] its own test. For Owen's signature, [samp2] we take a sample of the orders that he signed. [auto] For the system, [auto2] we test it once, or a few times. That's enough if the [gen] general controls around it work, such as who can change the program. [nos] So [ti3] some controls don't get a sample. [prog] A program works the same way each time, [prog2] so a few tests are usually enough. [duty] And some controls leave nothing on paper, like giving two jobs to two different people. [wat] For those, you watch, and you ask.

## What you can tolerate (tolerate)

```screen
# __@ti1=yellow No control is perfect__
[left 38]
image owen-away 1:1 w=500
[right]
list plain
- @perf Owen gets sick, or goes __@perf+1 on vacation__
- @que How often could it fail, and // we would __@que+1.4 still rely on it__?
big @tdr __@tdr+0.3* Tolerable deviation rate__
--- @five
# At Polar Inc., we can __@ti2 tolerate 5%__
svg h=300
<many name="file-text" count="100" across="25" x="0" y="10" size="44" step="62" green="7 28 51 74 90" data-at="fv" />
list plain
- @fv 5 orders out of every 100 with no approval, __@mor=yellow and no more__
- @bef We choose it __@bef+0.6* before we open anything__, // so the results __@mind can't change our minds__
--- @depends
# The more you rely on it, __@ti3 the less you tolerate__
table You plan to rely on it | You can tolerate | Your sample
- @a A lot | @a1 Very few failures | @a2 __@a2+0.2* Larger__
- @b A little | @b1 A few more | @b2 __@b2+0.2* Smaller__
- @c Not at all | @c1 | @c1 __@c1+0.2=yellow* No test__
```

Now you choose three numbers. [ti1] No control is perfect. [perf] Owen gets sick, or goes on vacation, and an order gets through. [que] So how often could this control fail, and we'd still rely on it? [tdr] That's the tolerable deviation rate. [five] At Polar, we [ti2] can tolerate 5%. [fv] That's five orders out of every 100, [mor] and no more. [bef] We choose it now, before we open anything, so the results [mind] can't change our minds. How do you choose it? [depends] It depends on what you plan to do. [a] Say that you'll rely on this control a lot, and do much less work later. [a1] Then you can only tolerate a few failures, [a2] and you need a larger sample, to show that there aren't more. So [ti3] the more you rely on it, the less you tolerate. [b] If you rely on it a little, [b1] you can tolerate a few more, [b2] and a smaller sample will do. [c] And if you won't rely on it at all, [c1] don't test it.

## The other two numbers (expect)

```screen
# What do you __@ti1 expect to find__?
[left 38]
image skis 1:1 w=460
[right]
big @exp __@exp+0.6* Expected deviation rate__
list plain
- @last Last year, we tested Owen's approval
- @clean It was __@clean+0.2 clean__
- @none So this year, we expect __@none+0.6* no failures__
--- @conf
# And __@ti2 how sure__ do you want to be?
stack max=100 If you accept a 5% risk
- @c95 green 95 __@c95+0.4 95%__ ;; Confidence
- @r5 gray 5 __@r5+0.4 5%__ ;; Risk
list plain
- @over The risk is __@over+0.5* overreliance__: the sample says that it works, and it doesn't
- @com For a control, auditors __@com+0.8* commonly accept only 5% or 10%__
- @bec The sample is usually __@bec+1 the main evidence__
--- @twof
# Careful: these are __@ti3=yellow two different 5%s__
buckets h=200
- @x1 ![stamp] The control ;; Tolerable rate: 5%
  - @x1b How often __@x1b+0.3* it can fail__
- @x2 ![lottery-balls] The sample ;; Risk of overreliance: 5%
  - @x2b How often __@x2b+0.3* it can fool you__
```

The second number is [exp] the expected deviation rate. [ti1] How often do you think that it fails? [last] We tested Owen's approval last year, too, [clean] and it was clean. [none] So this year, we expect no failures. [conf] The third number is confidence, or [ti2] how sure you want to be. [over] The risk here is overreliance. The sample says that the control works, and it doesn't. [r5] If you accept a 5% risk of that, [c95] you're working at 95% confidence. [com] Auditors commonly accept only 5% or 10%, [bec] because the sample is usually the main evidence that the control works. [twof] Now be careful, because there are [ti3] two 5%s here, and they aren't the same. [x1] The tolerable rate is about the control. [x1b] It's how often it can fail. [x2] The other one is about the sample. [x2b] It's how often it can fool you.

## Read the size from a table (read)

```screen
# First, do you __@ti1 need a sample__?
fork
- @q1 Will you __@q1+0.4 rely on__ this control? | @q1n No > Don't test it
- @q2 Do you expect __@q2+0.4 fewer failures__ // than you can tolerate? | @q2n No > __@max=yellow Control risk // at the maximum__
- @fin (end) Look up the size
--- @tab
# Find the row, and __@ti2 then the column__
[left 36]
image notes 1:1 w=440
[right]
table You expect | __@col Tolerate 5%__ | Tolerate 10%
- __@row None__ | ((@hit 59)) | 29
- 1% | 93 | 46
small Part of the AICPA's table of sample sizes, // at 95% confidence
text @mem Don't memorize the sizes. // Know __@mem+1.4* which way they move__.
```

So those are the three. But before you look up a size, [ti1] make sure that you need one. [q1] Will you rely on this control? [q1n] If not, there's no need to test it. [q2] And do you expect fewer failures than you can tolerate? [q2n] If you expect as many as you can tolerate, or more, this test can't help you. You skip it, and assess [max] control risk at the maximum. [fin] At Polar, it's yes to both. [tab] This is part of the table for 95% confidence. [row] Find the row for what you expect, none. [ti2] Then find the column for [col] what you can tolerate, 5%. [hit] They meet at 59, so we test 59 of Owen's orders. [mem] You don't have to memorize any of these. But you do need to know which way they move.

## Change one number at a time (dials)

```screen
# If you tolerate less, you __@ti1 test more__
text Expect no failures, at 95% confidence
columns h=370
- @t10 gray Tolerate 10% | 29
- @t5 green Tolerate 5% | 59
- @t3 gray Tolerate 3% | 99
- @t2 gray Tolerate 2% | ((@t2n 149))
--- @ex
# If you expect more, you __@ti2 test more__
text Tolerate 5%, at 95% confidence
columns h=370
- @e0 green Expect none | 59
- @e1 gray Expect 1% | 93
- @e2 gray Expect 2% | ((@e2n 181))
--- @why
# Why? You are __@ti3 closer to the limit__
svg h=440
<text x="0" y="86" >Expect none</text>
<path d="M330 72H1430" stroke="var(--line)" stroke-width="6" stroke-linecap="round" /><path d="M1430 36V108" stroke="var(--text)" stroke-width="5" />
<g data-at="g0"><path d="M330 72H1420" stroke="var(--marker)" stroke-width="30" /><circle cx="330" cy="72" r="17" fill="var(--green)" /></g><text data-at="g0" x="880" y="148" text-anchor="middle" hl="g0+0.4">A lot of room</text>
<text x="0" y="286">Expect 2%</text>
<path d="M330 272H1430" stroke="var(--line)" stroke-width="6" stroke-linecap="round" /><path d="M1430 236V308" stroke="var(--text)" stroke-width="5" />
<g data-at="g2"><path d="M770 272H1420" stroke="var(--marker)" stroke-width="30" /><circle cx="770" cy="272" r="17" fill="var(--green)" /></g><text data-at="g2" x="1095" y="348" text-anchor="middle" hl="g2+0.4">Less room</text>
<text x="330" y="420" text-anchor="middle" class="ax">0%</text><text x="1430" y="420" text-anchor="middle" class="ax">5%, your limit</text>
text @shp So it takes more orders __@shp+1 to be sure__
--- @cf
# If you want to be surer, you __@ti4 test more__
stack max=59 At 90% confidence, __@rk a 10% risk__
- @c90 gray 45 __@c90+0.5 45__ ;; Orders
stack max=59 At 95% confidence, a 5% risk
- @c59 green 59 __@c59+0.5 59__ ;; Orders
text Accept more risk, and __@les+0.7* test less__
--- @sum
# Two go up together, and __@ti5=yellow two go the other way__
table When this goes up | Your sample
- @s1 Confidence | __@s1b* Gets larger__
- @s2 The failures that you expect | __@s2b* Gets larger__
- @s3 The failures that you tolerate | __@s3b=yellow* Gets smaller__
- @s4 __@s4r The risk of overreliance__ that you accept | __@s4b=yellow* Gets smaller__
```

So let's move them, one at a time. [t5] We can tolerate 5%, and that's 59. [t10] If we could tolerate 10%, 29 would be enough. [t3] At 3%, it's 99, [t2] and at 2%, it's [t2n] 149. It's harder to show that hardly anything fails, so [ti1] you test more. [ex] Now go back to 5%, and change [ti2] what we expect. [e0] None is 59. [e1] If we expect 1%, it's 93. [e2] And at 2%, it's [e2n] 181. Why so many? [why] Look at the space that's left. [g0] If we expect none, there's a lot of room before we get to 5%. [g2] If we expect 2%, there's less. [ti3] We're closer to the limit, [shp] so it takes more orders to be sure which side we're on. [cf] And the last one is [ti4] confidence. [c59] At 95%, it's 59. [c90] At 90%, it's 45. That's [rk] a 10% risk of being wrong, in place of 5. If you accept [les] more risk, you can test less. [sum] So put them together. [s1] More confidence, [s1b] a larger sample. [s2] More failures expected, [s2b] a larger sample. [s3] But if you can tolerate more failures, [s3b] you need a smaller one. [s4] And careful: a question may not say confidence. It may say [s4r] the risk of overreliance that you accept. More risk is less confidence, so [s4b] the sample is smaller. [ti5] Those two go the other way.

## How big is the company? (crowd)

```screen
# Does a bigger company need __@ti1 a bigger sample__?
cards h=230
- @p ![ski-factory] Polar Inc. ;; 4,000 orders a year ;; @pn Test __@pn+0.2* 59__
- @g ![bike-line] Grizzly Industries ;; 40,000 orders a year ;; @gn! Test __@gn+0.4* about 59__
--- @soup
# One spoon is enough __@ti2 for either pot__
[left 42]
image two-pots 1:1 w=560
[right]
list plain
- @stir The soup is __@stir+0.6 stirred well__
- @pot It doesn't matter // __@pot+0.7 how big the pot is__
- @rnd Picking at random __@rnd+0.8* does the stirring__
--- @small
# The population __@ti3=yellow hardly matters__
cards h=230
- @trap ![filing-cabinet] From 5,000 orders // to 50,000 ;; The sample stays __@trap2=yellow* about the same__
- @tiny ![invoice] Only 100 orders ;; You need __@tiny2* fewer than usual__
```

[ti1] Did you notice what we never asked? We never asked how many orders there are. [p] Polar has 4,000, [pn] and we test 59. [g] Grizzly makes bicycles, and it has 40,000. With the same three numbers, [gn] we'd test about 59 there, too. [soup] Think of soup. [stir] If it's stirred well, [ti2] one spoon tells you if it needs salt. [pot] It doesn't matter how big the pot is. [rnd] And when you pick at random, that does the stirring. [small] So the size of the population [ti3] hardly matters. [trap] If a question goes from 5,000 orders to 50,000, the sample stays [trap2] about the same. [tiny] It only counts when the population is very small. With 100 orders, your sample is a big part of the whole, so you [tiny2] need fewer.

## One sample, several controls (several)

```screen
# Test __@ti1 three controls__ at once
[left 36]
image tagged-bikes 1:1 w=460
[right]
table tight Grizzly Industries' sales invoices | Needs
- @k1 Was the credit approved? | 29
- @k2 Is there a shipping document? | 59
- @k3 Did a clerk check the price? | ((@k3+0.9 93))
list plain
- @one93 Take one sample of __@one93+0.6* 93__, the largest
- @own Judge each control __@own+0.5 by itself__
--- @disc
# When even one would be __@ti2=yellow too many__
[left 38]
image lottery-balls 1:1 w=480
[right]
big @dsc __@dsc+0.2* Discovery sampling__
list plain
- @wire Did anyone send money // __@wire+0.8 without permission__?
- @exp0 You expect __@exp0+0.4 none__
- @crit You choose a __@crit+0.8 critical rate__, // the lowest that you want to catch
--- @size
# The sizes for __@ti3 discovery sampling__
table Critical rate | 90% confidence | 95% confidence
- 5% | 45 | 59
- @z2 __@z2+0.2 2%__ | 114 | ((@z149 149))
list plain
- @least If 2% or more were wrong, 149 transfers // would very likely show you __@lst* at least one__
- @nof None wrong? At 95% confidence, // the rate is __@blw* below 2%__
```

Pulling papers takes time, so auditors often test [ti1] several controls on the same ones. Say that we pick Grizzly's sales invoices, and check three things. [k1] Was the credit approved? That needs 29. [k2] Is there a shipping document? That needs 59. [k3] And did a clerk check the price? That needs 93. [one93] Take one sample, as large as the largest. 93 covers all three. [own] Then you judge each control by itself. [disc] And sometimes, even one failure would be [ti2] too many. [wire] Did anyone at Grizzly send money without permission? [dsc] For that, you use discovery sampling. [exp0] You expect none, and [crit] you choose a critical rate, the lowest rate that you want to be nearly sure to catch. [size] These sizes come from [ti3] the same kind of table. [z2] At 2%, with 95% confidence, you test [z149] 149 transfers. [least] If 2% or more of all the transfers were wrong, those 149 would very likely show you [lst] at least one. [nof] And if you find none, you can say, with 95% confidence, that the rate is [blw] below 2%.

## What moves the sample (recap)

```screen
# Three numbers __@ti1 set the size__
recap
- @r1 :calendar: Pick from | Every item, for __@r1b* the whole period__
- @r2 :target: Tolerate more failures | A __@r2b=yellow* smaller__ sample
- @r3 :binoculars: Expect more failures | A __@r3b* larger__ sample
- @r4 :shield-check: Want more confidence | A __@r4b* larger__ sample
- @r5 :files: A bigger population | It __@r5b* hardly matters__
- @r6 :list-checks: Several controls | One sample, as large as __@r6b* the largest__
```

So [r1] pick from every item that the control covers, [r1b] for the whole period. Then [ti1] three numbers set the size. [r2] If you can tolerate more failures, the sample is [r2b] smaller. [r3] If you expect more, it's [r3b] larger. [r4] If you want more confidence, it's [r4b] larger, too. [r5] A bigger population [r5b] hardly matters, unless it's very small. [r6] And if you test several controls at once, take [r6b] the largest size.

## Where to go next (outro)

[links] So don't ask how big the company is. Ask how much failure you can tolerate, and how sure you need to be. [next] In the next video, we test 100 bills, and two of them fail. Can we still rely on the control?
