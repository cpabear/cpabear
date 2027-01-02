---
number: 3.2
title: Materials and labor // variances as rectangles
subtitle: One strip for the price, and one for the quantity
bear: scale
spoken: shine
---

## The labor cost exactly $900 (hook)

```screen
# Materials or labor can cost too much __@ti1 in two ways__
cards h=250
- @a ![price-list] The price ;; Was each one // __@a2 too expensive__?
- @b ![bamboo-saw] The quantity ;; Did it use __@b2 too much__?
- @c ![scale] Two answers ;; Each one is // __@c2* a variance__
--- @pa
# The variance is zero, so __@ti2=yellow is everything fine__?
[left 44]
image workshop 1:1 w=500
[right]
table Labor for __@hu 100 crates__ | Cost
- @std It should have cost | __@std2 $900__
- @act It did cost | __@act2 $900__
- (total) @zero Variance | ((@zero2 $0))
--- @in
# Inside the zero, __@ti3 two things are hiding__
[left 50]
stack @p max=180 A problem
- @p green 180 __@p1 $180__
[right]
stack @s max=180 A saving that hides it
- @s (hatch) 180 __@s1 $180__
```

When materials or labor cost too much, [ti1] it's for one of two reasons. [a] Either you paid [a2] too much for each one, [b] or you used [b2] too much. You want to know which, so you get [c] a separate answer for each. Those answers are called [c2] variances. [pause 0.8] [pa] Panda Industries makes bamboo crates. Last week, it made [hu] 100 of them. [std] The labor should have cost [std2] $900. [act] And it cost [act2] $900, to the dollar. [zero] So the variance is [zero2] zero, and everybody can go home. [ti2] Right? Not yet. [in] Inside that zero, [p] there's [ti3] a problem that cost Panda [p1] $180, [s] and a saving of [s1] $180 that's hiding it. [title] In this video, [rect] we'll draw a cost as a rectangle, and then we'll [corner buy] cut strips off it until you can [labor] see both.

## What is allowed? (card)

```screen
# One number becomes __@ti1* two__
cards h=250
- @s1 ![ledger] Cost against budget ;; __@s1b One number__
- @s2 ![calculator-tape] The budget, // for what was made ;; __@s2b Still one number__
- @s3 ![scissors] The price, // and the quantity ;; __@s3b* Two numbers__
--- @cd
# The standard cost card __@ti2 for one crate__
[left 38]
image price-list 1:1 w=460
[right]
table One crate should take | Amount | At
- @mat Bamboo | __@mat1 3 pounds__ | __@mat2 $5 a pound__
- @lab Labor | __@lab1 0.5 hours__ | __@lab2 $18 an hour__
--- @al
# What is __@ti3 100 crates'__ worth?
table For 100 crates | Each | __@alw* Allowed__
- @al1 Bamboo | 3 pounds | __@al1b 300 pounds__
- @al2 Labor | 0.5 hours | __@al2b 50 hours__
--- @plan
# Go by what it made, __@ti4 not by the plan__
buckets h=220
- @pl ![plan] Crates it planned to make ;; __@pl2=yellow You do not need it__
- @mk ![factory] Crates it made ;; __@mk2* This sets what is allowed__
--- @from
# A good standard __@ti5 can be met__
buckets h=200
- @at ![bamboo-chairs] __@at2* Attainable__ ;; A good crew, // on a normal day
  - @at3 With __@at4 breaks__ and __@at5 a little waste__
- @id ![target] __@id2=yellow Ideal__ ;; No waste at all
  - @id3 Every variance is __@id4 unfavorable__
  - @id5 People __@id6 stop looking__
```

In FAR, you compared [s1] a cost with its budget, and you got [s1b] one number. [s2] In the last video, we adjusted that budget for [s2b] what was really made. [s3] Now we'll split the number [s3b] [ti1] in two. [cd] Here's Panda's standard cost card [ti2] for one crate. [mat] It should take [mat1] 3 pounds of bamboo, at [mat2] $5 a pound. [lab] And it should take [lab1] half an hour of labor, at [lab2] $18 an hour. [al] Panda made [ti3] 100 crates. So what is it [alw] allowed to use? [al1] [al1b] 300 pounds, [al2] and [al2b] 50 hours. [plan] Now, a question may also tell you [pl] how many crates Panda planned to make. [pl2] You don't need it. [mk] What you're allowed depends on [mk2] what you made, [ti4] not on what you meant to make. [pause 0.8] [from] And where does a standard come from? [at] Most companies pick one that a good crew [ti5] can meet on a normal day, [at3] with [at4] breaks and [at5] a little waste. It's called [at2] attainable. [id] An [id2] ideal standard allows for no waste at all. Nobody can meet it, [id3] so every variance is [id4] unfavorable, [id5] and after a while, people [id6] stop looking.

## A cost is a rectangle (rect)

```screen
# The area __@ti1* is the cost__
svg h=640
<g data-at="r" data-fx="fade"><rect x="100.0" y="196" width="960.0" height="370" fill="var(--track)" /><rect x="100.0" y="196" width="960.0" height="5" fill="var(--quiet)" /></g>
<path d="M100 568V150" data-at="p" data-fx="fade" stroke="var(--text)" stroke-width="3" />
<path d="M86 568H1394.0" stroke="var(--text)" stroke-width="3" />
<text data-at="p" data-fx="fade" x="70" y="209" text-anchor="end" hl="up0">$5</text>
<text data-at="p" data-fx="fade" x="100" y="128" text-anchor="middle" class="ax">Price</text>
<text data-at="q" data-fx="fade" x="1066.0" y="620" text-anchor="end" hl="al0">300 pounds</text>
<g data-at="r+0.5" data-fx="fade"><text x="1100.0" y="344" text-anchor="start" font-weight="500">What it should cost</text><text x="1100.0" y="390" text-anchor="start" class="ax">300 × $5</text></g>
<text data-at="r2" data-fx="fade" x="1100.0" y="446" text-anchor="start" font-weight="500" hl="r3">$1,500</text>
--- @over
# Panda Industries spent __@ti2 $660 too much__
svg h=640
<g data-at="up+0.3" data-fx="fade"><rect x="100.0" y="122" width="1152.0" height="444" fill="var(--tint)" /><rect x="100.0" y="122" width="1152.0" height="5" fill="var(--green)" /></g>
<g><rect x="100.0" y="196" width="960.0" height="370" fill="var(--track)" /><rect x="100.0" y="196" width="960.0" height="5" fill="var(--quiet)" /></g>
<path d="M86 568H1394.0" stroke="var(--text)" stroke-width="3" />
<text x="70" y="209" text-anchor="end">$5</text>
<text data-at="up" data-fx="fade" x="70" y="135" text-anchor="end" hl="up2">$6</text>
<text x="1066.0" y="620" text-anchor="end">300</text>
<text data-at="over" data-fx="fade" x="1252.0" y="620" text-anchor="middle" hl="ov2">360</text>
<text x="580" y="400" text-anchor="middle" font-weight="500">$1,500</text>
<g data-at="did" data-fx="fade"><text x="1292.0" y="270" text-anchor="start" font-weight="500">What it did cost</text><text x="1292.0" y="322" text-anchor="start" class="ax" hl="did2">360 × $6 = $2,160</text></g>
--- @where
# The $660 is in __@ti3 two strips__
svg h=580
<g><rect x="100.0" y="180" width="960.0" height="330" fill="var(--track)" /><rect x="100.0" y="180" width="960.0" height="5" fill="var(--quiet)" /></g>
<g data-at="qs" data-fx="fade"><rect x="1063.0" y="180" width="189.0" height="330" fill="var(--line)" /><rect x="1063.0" y="180" width="189.0" height="5" fill="var(--text)" /></g>
<g data-at="ps" data-fx="fade"><rect x="100.0" y="114" width="1152.0" height="63" fill="var(--tint)" /><rect x="100.0" y="114" width="1152.0" height="5" fill="var(--green)" /></g>
<path d="M86 512H1394.0" stroke="var(--text)" stroke-width="3" />
<text x="70" y="193" text-anchor="end">$5</text>
<text data-at="ps" data-fx="fade" x="70" y="127" text-anchor="end">$6</text>
<text x="1066.0" y="564" text-anchor="end">300</text>
<text data-at="qs" data-fx="fade" x="1252.0" y="564" text-anchor="middle">360</text>
<text data-at="qs1" data-fx="fade" x="1158" y="360" text-anchor="middle" hl="qs1">60 more</text>
<text data-at="q1" data-fx="fade" x="1292.0" y="358" text-anchor="start" class="ax" hl="q3">60 × $5 = $300 U</text>
<text data-at="q2" data-fx="fade" x="1292.0" y="306" text-anchor="start" font-weight="500" hl="q2*">Quantity variance</text>
<text data-at="p1" data-fx="fade" x="430" y="82" class="ax" hl="p3">360 × $1 = $360 U</text>
<text data-at="p2" data-fx="fade" x="100" y="82" font-weight="500" hl="p2*">Price variance</text>
text @sum $300 + $360 = $660, with __@sum2 nothing left over__. Both are __@unf unfavorable__.
```

A cost is a quantity times a price. So let's draw it that way. [q] The [al0] pounds go along the bottom, [p] and the [up0] price goes up the side. [r] Then [ti1] the area is the cost. 300 pounds at $5 [r2] is [r3] $1,500, and that's what the bamboo should have cost. [over] But Panda used [ov2] 360 pounds, [up] and it paid [up2] $6 for each one. [did] That's [did2] $2,160, or [ti2] $660 too much. [where] Now you can see [ti3] where the $660 is. [qs] There's a strip on the side. That's the extra bamboo, [qs1] 60 pounds more than 100 crates should need, [q1] at the standard price of $5. [q3] $300. [q2] It's called the quantity variance. [ps] And there's a strip on top. That's the extra price. Panda paid $1 too much, [p1] on all 360 pounds. [p3] $360. [p2] It's the price variance. [sum] 300 and 360 is 660, so there's [sum2] nothing left over. And both of them are [unf] unfavorable, because both of them made the cost go up.

## Who gets the corner? (corner)

```screen
# The corner goes with __@ti1* the price variance__
svg h=640
<g><rect x="100.0" y="196" width="960.0" height="370" fill="var(--track)" /><rect x="100.0" y="196" width="960.0" height="5" fill="var(--quiet)" /></g>
<g><rect x="1063.0" y="196" width="189.0" height="370" fill="var(--line)" /><rect x="1063.0" y="196" width="189.0" height="5" fill="var(--text)" /></g>
<g><rect x="100.0" y="122" width="960.0" height="71" fill="var(--line)" /><rect x="100.0" y="122" width="960.0" height="5" fill="var(--text)" /></g>
<g data-at="c" data-fx="fade"><rect x="1063.0" y="122" width="189.0" height="71" fill="var(--tint)" /><rect x="1063.0" y="122" width="189.0" height="5" fill="var(--green)" /></g>
<path d="M86 568H1394.0" stroke="var(--text)" stroke-width="3" />
<text x="70" y="209" text-anchor="end">$5</text>
<text x="70" y="135" text-anchor="end">$6</text>
<text x="1066.0" y="620" text-anchor="end">300</text>
<text x="1252.0" y="620" text-anchor="middle">360</text>
<text data-at="c+0.4" data-fx="fade" x="1292.0" y="146.0" text-anchor="start" font-weight="500">The corner</text>
<text data-at="c2" data-fx="fade" x="1292.0" y="196.0" text-anchor="start" class="ax" hl="c3">60 × $1 = $60</text>
<text data-at="eq" data-fx="fade" x="1158" y="390" text-anchor="middle" hl="eq">Quantity?</text>
<text data-at="ep" data-fx="fade" x="580" y="172" text-anchor="middle" hl="ep">Price?</text>
--- @why
# Each variance goes to __@ti2* whoever can control it__
buckets h=220
- @shop ![workshop] The workshop ;; Decides __@shop2 how much // bamboo__ it uses
- @buyer ![bamboo-truck] The buyer ;; Agrees to // __@buyer2 the price__
text @mkt A jump in the market price __@mkt2 stays out of the workshop's number__
--- @trap
# The quantity variance uses __@ti3* the standard price__
[left 68]
table For the quantity variance | Total
- @t1 60 pounds × __@t1a $5 standard__ | __@t1b $300__
- @t2 60 pounds × __@t2a=yellow $6 actual__ | __@t2b=yellow $360__
list plain
- @t4 Add the price variance ;; $360 + $360 = __@t5=yellow $720__
- @t6 Panda Industries was over by // only __@t7 $660__
[right]
image calculator-tape 1:1 w=380
```

There's one more piece to talk about. [c] It's this corner. [c2] The 60 extra pounds, times the extra dollar, is [c3] $60. So is that [eq] a quantity problem, [ep] or a price problem? It could be either one. But we have to put it somewhere, and [ti1] it goes with the price. [why] Here's why that makes sense. [shop] The people in the workshop decide [shop2] how much bamboo gets used. [buyer] Somebody else agrees to [buyer2] the price. [ti2] So if [mkt] the market price jumps, that [mkt2] shouldn't change the workshop's number. [trap] So the quantity variance always uses [ti3] the standard price. [t1] 60 pounds at [t1a] [t1b] $5. [t2] If you use [t2a] the $6 that Panda paid, you get [t2b] $360. That's the wrong answer that the exam likes to put in front of you. [t4] Add it to the price variance, and you're at [t5] $720. [t6] Panda was only [t7] $660 over. You counted the corner twice.

## Bought, or used? (buy)

```screen
# The top strip __@ti1 gets longer__ at purchase
svg h=500
<g><rect x="100.0" y="140" width="960.0" height="290" fill="var(--track)" /><rect x="100.0" y="140" width="960.0" height="5" fill="var(--quiet)" /></g>
<g><rect x="1063.0" y="140" width="189.0" height="290" fill="var(--line)" /><rect x="1063.0" y="140" width="189.0" height="5" fill="var(--text)" /></g>
<g><rect x="100.0" y="82" width="1152.0" height="55" fill="var(--tint)" /><rect x="100.0" y="82" width="1152.0" height="5" fill="var(--green)" /></g>
<g data-at="pur" data-fx="fade"><rect x="1255.0" y="82" width="125.0" height="55" fill="var(--tint)" /><rect x="1255.0" y="82" width="125.0" height="5" fill="var(--green)" /></g>
<bar x="1255.0" y="140" width="125.0" height="290" class="hatch" data-at="buy" data-fx="fade" />
<path d="M86 432H1394.0" stroke="var(--text)" stroke-width="3" />
<text x="70" y="153" text-anchor="end">$5</text>
<text x="70" y="95" text-anchor="end">$6</text>
<text x="1258.0" y="484" text-anchor="end" hl="us">360 used</text>
<text data-at="buy" data-fx="fade" x="1350.0" y="484" text-anchor="start" hl="bu2">400 bought</text>
<g data-at="st" data-fx="fade"><text x="1410.0" y="279.2" text-anchor="start" font-weight="500" hl="st">40 pounds</text><text x="1410.0" y="325.2" text-anchor="start" class="ax">In storage</text></g>
[left 50]
note @use At use ;; 360 × $1 = __@use2 $360__
[right]
note @pur At purchase ;; 400 × $1 = __@pur2 $400__
--- @most
# Most companies measure it __@ti2* at purchase__
buckets h=220
- @best ![bamboo-truck] At purchase ;; You hear __@b1* when somebody // agrees to the price__
- @late ![bamboo-saw] At use ;; You hear __@b2=yellow weeks later__, // when the bamboo is cut
--- @side
# Two numbers of pounds, and __@ti3 two jobs__
table Pounds | Price variance | Quantity variance
- @w1 400 bought | __@k1 At purchase__ | Never
- @w2 360 used | __@k2 At use__ | __@sd Always: 60 × $5__
```

So far, we've gone by the bamboo that Panda [us] used. But it didn't buy 360 pounds. [buy] It bought [bu2] 400, and the other [st] 40 are still in the storeroom. So [ti1] how long should the top strip be? [use] Measure the price variance at use, and it's 360 pounds. That's the [use2] $360 that we had. [pur] Measure it at purchase, and it's all 400, so it's [pur2] $400. [most] Most companies do it [ti2] at purchase, [best] and it's the better control. You hear about the price [b1] when somebody agrees to pay it, [late] and not [b2] weeks later, when the bamboo gets used. [side] The strip on the side doesn't change. [w2] It's still [sd] 60 pounds at $5. So when a question gives you [ti3] two numbers, [w1] pounds bought and pounds used, look for the words [k1] "at purchase" or [k2] "at use."

## Back to the zero (try)

```screen
# Labor has __@ti1 a rectangle__ too
[left 38]
image hourjar 1:1 w=440
[right]
table Labor for 100 crates | Hours | Rate
- @f1 Standard | __@f1a 50__ | __@f1b $18__
- @f2 Actual | __@f2a 60__ | __@f2b $15__
--- @nm
# The strips get __@ti2 new names__
table The strip | Materials | Labor
- @n1 On top | Price variance | __@n1b* Rate variance__
- @n2 On the side | Quantity variance | __@n2b* Efficiency variance__
```

Now let's go back to that zero, and [ti1] draw the labor. [f1] Panda was allowed [f1a] 50 hours, at [f1b] $18 an hour. [f2] The crew took [f2a] 60 hours, and it was paid [f2b] $15. [nm] The two strips have [ti2] other names when it's labor. [n1] The one on top is [n1b] the rate variance, [n2] and the one on the side is [n2b] the efficiency variance. The idea is the same.

## Inside the zero (labor)

```screen
# The two strips __@ti1* cancel out__
svg h=570
<g><rect x="100.0" y="104" width="960.0" height="396" fill="var(--track)" /><rect x="100.0" y="104" width="960.0" height="5" fill="var(--quiet)" /></g>
<g data-at="e" data-fx="fade"><rect x="1063.0" y="104" width="189.0" height="396" fill="var(--tint)" /><rect x="1063.0" y="104" width="189.0" height="5" fill="var(--green)" /></g>
<rect data-at="rt" data-fx="fade" data-hide="1" x="94" y="101" width="1164.0" height="69" fill="#ffffff" />
<bar x="100.0" y="104" width="1152.0" height="63" class="hatch" data-at="rt+0.2" data-fx="fade" data-hide="1" />
<rect data-at="rt+0.2" data-fx="fade" data-hide="1" x="100" y="170" width="960.0" height="5" fill="var(--quiet)" /><rect data-at="rt+0.2" data-fx="fade" data-hide="1" x="1063.0" y="170" width="189.0" height="5" fill="var(--green)" />
<path d="M86 502H1381.2" stroke="var(--text)" stroke-width="3" />
<text x="580" y="320" text-anchor="middle" hl="s9">50 × $18 = $900</text>
<text x="70" y="117" text-anchor="end">$18</text>
<text data-at="rt" data-fx="fade" x="70" y="183" text-anchor="end">$15</text>
<text x="1066.0" y="554" text-anchor="end">50 hours</text>
<text data-at="e" data-fx="fade" x="1252.0" y="554" text-anchor="middle">60 hours</text>
<text data-at="e+0.5" data-fx="fade" x="1292.0" y="302" text-anchor="start" font-weight="500">Efficiency variance</text>
<text data-at="e1" data-fx="fade" x="1292.0" y="354" text-anchor="start" class="ax" hl="e2">10 × $18 = $180 U</text>
<text data-at="rt+0.6" data-fx="fade" x="100" y="72" font-weight="500">Rate variance</text>
<text data-at="rt1" data-fx="fade" x="410" y="72" class="ax" hl="rt2">60 × $3 = $180 F</text>
text @net $180 U and $180 F come to __@net2 $0__
--- @luck
# One decision can __@ti2 make both strips__
[left 42]
image rookie-crew 1:1 w=500
[right]
big @cheap __@ch1 A cheaper crew__
list plain
- @cheap Paid less an hour ;; A favorable rate variance
- @slow Less experience, so __@sl1 it takes longer__ ;; An unfavorable efficiency variance
--- @keep
# Labor cannot wait __@ti3 in a storeroom__
buckets h=220
- @k1 ![bamboo-truck] Bamboo ;; At purchase, or at use
- @k2 ![hourjar] Labor ;; Always __@k3* the hours worked__
```

Start with the rectangle that Panda was allowed. 50 hours at $18 is [s9] $900. [e] The crew took 10 hours too long. [e1] At the standard rate, that's [e2] $180, and it's unfavorable. [rt] But it was paid $3 an hour less than standard, [rt1] on all 60 hours. So this time, a strip comes off the top. That's [rt2] $180, too, and it's favorable. [net] [ti1] Put them together, and you get [net2] zero. [luck] Is that just luck? Maybe not. [cheap] [ch1] A cheaper crew may have less experience, [slow] so [sl1] it takes longer. One decision can [ti2] make both strips. [keep] And one more thing. You can't keep labor [ti3] in a storeroom. [k1] So there's no choice between purchase and use. [k2] The rate variance is always on [k3] the hours that people worked.

## Into the books (entry)

```screen
# Each variance gets __@ti1 its own account__
[left 62]
journal Labor for 100 crates
- @wip Dr Work in process | __@wip2 900__
- @eff Dr Labor efficiency variance | __@eff2 180__
- @rate Cr Labor rate variance | __@rate2 180__
- @pay Cr Wages payable | __@pay2 900__
[right]
list plain
- @wip Should have cost ;; __@wip1 50 × $18__
- @pay Really owed ;; __@pay1 60 × $15__
- @dr Unfavorable ;; __@dr1* A debit__
- @cr Favorable ;; __@cr1* A credit__
--- @raw
# Bamboo goes in __@ti2* at the standard price__
[left 62]
journal Panda Industries buys 400 pounds
- @raw2 Dr Raw materials // 400 × $5 | __@raw3 2,000__
- @mpv Dr Materials price variance | __@mpv2 400__
- @ap Cr Accounts payable // 400 × $6 | __@ap2 2,400__
[right]
image bamboo-truck 1:1 w=440
--- @cut
# Then the workshop __@ti3 uses 360 pounds__
[left 62]
journal Bamboo for 100 crates
- @wk Dr Work in process // __@wk1 300 × $5__ | __@wk2 1,500__
- @mq Dr Materials quantity variance // __@mq1 60 × $5__ | __@mq2 300__
- @rm Cr Raw materials // __@rm1 360 × $5__ | __@rm2 1,800__
[right]
image bamboo-saw 1:1 w=440
```

So how does this get into the books? [wip] Work in process gets what the crates should have cost, [wip1] 50 hours at $18. [wip2] [pay] Wages payable gets what Panda really owes, [pay1] 60 hours at $15. [pay2] They're both $900 here, but that's only because of the zero. [eff] The variances get [ti1] accounts of their own. [dr] An [eff2] unfavorable one is [dr1] a debit, like an expense. [rate] [cr] A [rate2] favorable one is [cr1] a credit. [raw] Materials work the same way. If the price variance is taken at purchase, [raw2] raw materials goes on the books at [ti2] the standard price. That's 400 pounds at $5, or [raw3] $2,000, [ap] even though Panda paid [ap2] $2,400 for them. [pause 0.8] [mpv] The other [mpv2] $400 is a debit to the materials price variance. [cut] Then the workshop [ti3] uses the bamboo. [wk] Work in process gets only what 100 crates are allowed. That's [wk1] 300 pounds at $5, or [wk2] $1,500. [mq] The [mq1] 60 extra pounds are the quantity variance, [mq2] $300. [rm] And raw materials goes down by [rm1] all 360 pounds, still at $5. That's [rm2] $1,800.

## What if some are half done? (half)

```screen
# This week, some crates are __@ti1 only half done__
[left 40]
image half-line 1:1 w=480
[right]
table Crates | Number
- @h1 Started | __@h1b 160__
- @h2 Finished | __@h2b 100__
- @h3 Half done | __@h3b 60__
--- @count
# Count the work, __@ti2* one input at a time__
table What is allowed | Crates' worth | Each | Allowed
- @m1 Bamboo, __@m0 all at the start__ | 100 + 60 = __@m2 160__ | 3 pounds | __@m3 480 pounds__
- @l1 Labor, __@l0 along the way__ | 100 + 30 = __@l2 130__ | 0.5 hours | __@l3 65 hours__
--- @eu
# These are called __@ti3* equivalent units__
buckets h=200
- @x1 ![factory] Count only finished crates ;; Allows only __@x2=yellow 50 hours__
  - @x3 The crew looks slow, and __@x4 it isn't__
- @y1 ![same-plan-new-year] Started last week? ;; Leave out __@y2* last week's work__
```

So far, every crate was finished by the end of the week. [ti1] What if some aren't? Say that the next week, [h1] Panda starts [h1b] 160 crates. [h2] It finishes [h2b] 100, [h3] and the other [h3b] 60 are half done. [count] What is it allowed now? Take it [ti2] one input at a time. [m1] The bamboo goes in [m0] at the start. So all [m2] 160 crates have theirs, and that's [m3] 480 pounds. [l1] The labor is done [l0] along the way. 60 crates, half done, are worth 30 whole ones. So that's [l2] 130 crates, or [l3] 65 hours. [eu] You may know these as [ti3] equivalent units. [x1] If you count only the finished crates, you'd allow [x2] 50 hours. [x3] Then the crew looks slow [x4] when it isn't. [y1] And if some crates were started the week before, leave out [y2] the work that was done on them back then.

## The way to work it (recap)

```screen
# Draw it, __@ti1 then cut it__
recap
- @r1 :ruler: What was allowed? | @r1b __@r1c* Units made__ × standard quantity
- @r2 :scissors: The strip on the side | @r2b Extra quantity × __@r2c* standard price__
- @r3 :tag: The strip on top | @r3b Extra price × __@r3c* actual quantity__
- @r4 :package: Bought more than it used? | @r4b Read __@r4c* "at purchase" or "at use"__
- @r5 :trending-up: Favorable or not? | @r5b Did it __@r5c raise the cost__?
```

[ti1] Here's how to work any of these. [r1] First, find what was allowed. [r1b] It's the [r1c] units made, times the standard quantity. [r2] The strip on the side is the extra quantity, [r2b] always at the [r2c] standard price. [r3] The strip on top is the extra price, [r3b] on the whole [r3c] actual quantity. [r4] If a company bought more than it used, [r4b] read [r4c] which one the price variance goes by. [r5] And you don't need a formula for the sign. [r5b] If it [r5c] raised the cost, it's unfavorable.

## Where to go next (outro)

[links] So the next time somebody shows you a variance of zero, draw the rectangle before you go home. [next] In the next video, we'll do the same for overhead, and we'll meet a variance that has nothing to do with what anybody spent.
