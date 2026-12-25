---
number: 3.2
title: Materials and labor // variances as rectangles
subtitle: One strip for the price, and one for the quantity
bear: scale
question: MCQ-BAR-00139
---

## The labor cost exactly $900 (hook)

```screen
# The variance is zero, so is everything fine?
[left 50]
image workshop 4:3 ;; Two workers building bamboo crates at a long bench, one quick and one studying the instructions, a stack of finished crates behind them
[right]
table Labor for 100 crates | Cost
- @std It should have cost | $900
- @act It did cost | $900
- (total) @zero Variance | $0
```

Panda Industries makes bamboo crates. Last week, it made 100 of them. [std] The labor should have cost $900. [act] And it cost $900, to the dollar. [zero] So the variance is zero, and everybody can go home. Right? Not yet. Inside that zero, there's a problem that cost Panda $180, and a saving of $180 that's hiding it. [title] In this video, we'll draw a cost as a rectangle, and then we'll cut strips off it until you can see both.

## What is allowed? (card)

```screen
# The standard is set for what was made
table One crate should take | Amount | At | 100 crates allow
- @mat Bamboo | 3 pounds | $5 a pound | @al1 300 pounds
- @lab Labor | 0.5 hours | $18 an hour | @al2 50 hours
note @plan Ignore the number of crates that it planned to make ;; The exam often gives you both
```

In FAR, you compared a cost with its budget, and you got one number. In the last video, we adjusted that budget for what was really made. Now we'll split the number in two. Here's Panda's standard cost card for one crate. [mat] It should take 3 pounds of bamboo, at $5 a pound. [lab] And it should take half an hour of labor, at $18 an hour. Panda made 100 crates. So what is it allowed to use? [al1] 300 pounds, [al2] and 50 hours. [plan] Now, a question may also tell you how many crates Panda planned to make. You don't need it. What you're allowed depends on what you made, not on what you meant to make.

## A cost is a rectangle (rect)

```screen
# The area is the cost
svg h=640
<g data-at="r" data-fx="fade"><rect x="100.0" y="196" width="960.0" height="370" fill="var(--track)" /><rect x="100.0" y="196" width="960.0" height="5" fill="var(--quiet)" /></g>
<path d="M86 568H1394.0" stroke="var(--text)" stroke-width="3" />
<text data-at="p" data-fx="fade" x="70" y="209" text-anchor="end">$5</text>
<text data-at="q" data-fx="fade" x="1066.0" y="620" text-anchor="end">300 pounds</text>
<g data-at="r+0.5" data-fx="fade"><text x="1100.0" y="344" text-anchor="start" font-weight="600">What it should cost</text><text x="1100.0" y="390" text-anchor="start" class="ax">300 × $5 = $1,500</text></g>
--- @over
# Panda spent $660 too much, in two strips
svg h=580
<g><rect x="100.0" y="180" width="960.0" height="330" fill="var(--track)" /><rect x="100.0" y="180" width="960.0" height="5" fill="var(--quiet)" /></g>
<g data-at="qs" data-fx="fade"><rect x="1063.0" y="180" width="189.0" height="330" fill="var(--line)" /><rect x="1063.0" y="180" width="189.0" height="5" fill="var(--text)" /></g>
<g data-at="ps" data-fx="fade"><rect x="100.0" y="114" width="1152.0" height="63" fill="var(--tint)" /><rect x="100.0" y="114" width="1152.0" height="5" fill="var(--green)" /></g>
<path d="M86 512H1394.0" stroke="var(--text)" stroke-width="3" />
<text x="70" y="193" text-anchor="end">$5</text>
<text data-at="up" data-fx="fade" x="70" y="127" text-anchor="end">$6</text>
<text data-at="over" data-fx="fade" x="1066.0" y="564" text-anchor="end">300</text>
<text data-at="over" data-fx="fade" x="1252.0" y="564" text-anchor="middle">360</text>
<g data-at="q1" data-fx="fade"><text x="1292.0" y="312" text-anchor="start" font-weight="600">Quantity variance</text><text x="1292.0" y="358" text-anchor="start" class="ax">60 × $5 = $300 U</text></g>
<text data-at="p1" data-fx="fade" x="100" y="82"><tspan font-weight="600">Price variance</tspan><tspan dx="14" class="ax">360 × $1 = $360 U</tspan></text>
text @sum $300 + $360 = $660, with **nothing left over**
```

A cost is a quantity times a price. So let's draw it that way. [q] The pounds go along the bottom, [p] and the price goes up the side. [r] Then the area is the cost. 300 pounds at $5 is $1,500, and that's what the bamboo should have cost. [over] But Panda used 360 pounds, [up] and it paid $6 for each one. That's $2,160, or $660 too much. Now you can see where the $660 is. [qs] There's a strip on the side. That's the extra bamboo, 60 pounds more than 100 crates should need, [q1] at the standard price of $5. $300. It's called the quantity variance. [ps] And there's a strip on top. That's the extra price. Panda paid $1 too much, [p1] on all 360 pounds. $360. It's the price variance. [sum] 300 and 360 is 660, so there's nothing left over. And both of them are unfavorable, because both of them made the cost go up.

## Who gets the corner? (corner)

```screen
# The corner belongs to the price variance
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
<g data-at="c+0.4" data-fx="fade"><text x="1292.0" y="155.0" text-anchor="start" font-weight="600">The corner</text><text x="1292.0" y="201.0" text-anchor="start" class="ax">60 × $1 = $60</text></g>
<g data-at="shop" data-fx="fade"><text x="1292.0" y="373.6" text-anchor="start" font-weight="600">The workshop</text><text x="1292.0" y="419.6" text-anchor="start" class="ax">Decides the pounds</text></g>
<text data-at="buyer" data-fx="fade" x="100" y="90"><tspan font-weight="600">The buyer</tspan><tspan dx="14" class="ax">Agrees to the price</tspan></text>
--- @trap
# So the quantity variance uses the standard price
table For the quantity variance | Total
- @t1 60 pounds × $5 standard | $300
- (hl@t3) @t2 60 pounds × $6 actual | $360
note @t4 The corner is counted twice ;; $360 + $360 = $720, not $660
```

There's one more piece to talk about. [c] It's this corner. The 60 extra pounds, times the extra dollar, is $60. So is that a quantity problem, or a price problem? It could be either one. But we have to put it somewhere, and it goes with the price. Here's why that makes sense. [shop] The people in the workshop decide how much bamboo gets used. [buyer] Somebody else agrees to the price. So if the market price jumps, that shouldn't change the workshop's number. [trap] So the quantity variance always uses the standard price. [t1] 60 pounds at $5. [t2] If you use the $6 that Panda paid, you get $360. [t3] That's the wrong answer that the exam likes to put in front of you. [t4] Add it to the price variance, and you're at $720. Panda was only $660 over. You counted the corner twice.

## Bought, or used? (buy)

```screen
# The top strip gets longer at purchase
svg h=500
<g><rect x="100.0" y="140" width="960.0" height="290" fill="var(--track)" /><rect x="100.0" y="140" width="960.0" height="5" fill="var(--quiet)" /></g>
<g><rect x="1063.0" y="140" width="189.0" height="290" fill="var(--line)" /><rect x="1063.0" y="140" width="189.0" height="5" fill="var(--text)" /></g>
<g><rect x="100.0" y="82" width="1152.0" height="55" fill="var(--tint)" /><rect x="100.0" y="82" width="1152.0" height="5" fill="var(--green)" /></g>
<g data-at="pur" data-fx="fade"><rect x="1255.0" y="82" width="125.0" height="55" fill="var(--tint)" /><rect x="1255.0" y="82" width="125.0" height="5" fill="var(--green)" /></g>
<bar x="1255.0" y="140" width="125.0" height="290" class="hatch" data-at="buy" data-fx="fade" />
<path d="M86 432H1394.0" stroke="var(--text)" stroke-width="3" />
<text x="70" y="153" text-anchor="end">$5</text>
<text x="70" y="95" text-anchor="end">$6</text>
<text x="1258.0" y="484" text-anchor="end">360 used</text>
<text data-at="buy" data-fx="fade" x="1350.0" y="484" text-anchor="start">400 bought</text>
<g data-at="buy+0.4" data-fx="fade"><text x="1410.0" y="279.2" text-anchor="start" font-weight="600">40 pounds</text><text x="1410.0" y="325.2" text-anchor="start" class="ax">In the storeroom</text></g>
[left 50]
note @use At use ;; 360 × $1 = $360
[right]
note @pur At purchase, ==@best the better control== ;; 400 × $1 = $400
```

So far, we've gone by the bamboo that Panda used. But it didn't buy 360 pounds. [buy] It bought 400, and the other 40 are still in the storeroom. So how long should the top strip be? [use] Measure the price variance at use, and it's 360 pounds. That's the $360 that we had. [pur] Measure it at purchase, and it's all 400, so it's $400. Most companies do it at purchase, [best] and it's the better control. You hear about the price when somebody agrees to pay it, and not weeks later, when the bamboo gets used. The strip on the side doesn't change. It's still 60 pounds at $5. So when a question gives you two numbers, pounds bought and pounds used, look for the words "at purchase" or "at use."

## You try the labor (try)

```screen
# Now find what is inside the zero
[left 56]
table tight Labor for 100 crates | Hours | Rate
- @f1 Standard | 50 | $18
- @f2 Actual | 60 | $15
list
- @n1 The rate variance ;; The strip on top
- @n2 The efficiency variance ;; The strip on the side
[right]
countdown Draw the rectangle
```

Now let's go back to that zero, and you can do this one. [f1] Panda was allowed 50 hours, at $18 an hour. [f2] The crew took 60 hours, and it was paid $15. The two strips have other names when it's labor. [n1] The one on top is the rate variance, [n2] and the one on the side is the efficiency variance. The idea is the same. [stop] Stop the video here, and work it out. [pause 8]

## Inside the zero (labor)

```screen
# The two strips cancel out
svg h=570
<g><rect x="100.0" y="104" width="960.0" height="396" fill="var(--track)" /><rect x="100.0" y="104" width="960.0" height="5" fill="var(--quiet)" /></g>
<g data-at="e" data-fx="fade"><rect x="1063.0" y="104" width="189.0" height="396" fill="var(--tint)" /><rect x="1063.0" y="104" width="189.0" height="5" fill="var(--green)" /></g>
<rect data-at="rt" data-fx="fade" data-hide="1" x="94" y="101" width="1164.0" height="69" fill="#ffffff" />
<bar x="100.0" y="104" width="1152.0" height="63" class="hatch" data-at="rt+0.2" data-fx="fade" data-hide="1" />
<rect data-at="rt+0.2" data-fx="fade" data-hide="1" x="100" y="170" width="960.0" height="5" fill="var(--quiet)" /><rect data-at="rt+0.2" data-fx="fade" data-hide="1" x="1063.0" y="170" width="189.0" height="5" fill="var(--green)" />
<path d="M86 502H1381.2" stroke="var(--text)" stroke-width="3" />
<text x="70" y="117" text-anchor="end">$18</text>
<text data-at="rt" data-fx="fade" x="70" y="183" text-anchor="end">$15</text>
<text x="1066.0" y="554" text-anchor="end">50 hours</text>
<text data-at="e" data-fx="fade" x="1252.0" y="554" text-anchor="middle">60 hours</text>
<g data-at="e+0.5" data-fx="fade"><text x="1292.0" y="302" text-anchor="start" font-weight="600">Efficiency variance</text><text x="1292.0" y="348" text-anchor="start" class="ax">10 × $18 = $180 U</text></g>
<text data-at="rt+0.6" data-fx="fade" x="100" y="72"><tspan font-weight="600">Rate variance</tspan><tspan dx="14" class="ax">60 × $3 = $180 F</tspan></text>
[left 50]
text @net $180 U and $180 F come to **$0**
[right]
text @keep The rate goes by **hours worked**
```

Start with the rectangle that Panda was allowed. 50 hours at $18 is $900. [e] The crew took 10 hours too long. At the standard rate, that's $180, and it's unfavorable. [rt] But it was paid $3 an hour less than standard, on all 60 hours. So this time, a strip comes off the top. That's $180, too, and it's favorable. [net] Put them together, and you get zero. Is that just luck? Maybe not. A cheaper crew may have less experience, so it takes longer. One decision can make both strips. And one more thing. [keep] You can't keep labor in a storeroom. So there's no choice between purchase and use. The rate variance is always on the hours that people worked.

## Into the books (entry)

```screen
# Unfavorable is a debit, and favorable is a credit
journal Labor for 100 crates
- @wip Dr Work in process | 900
- @eff Dr Labor efficiency variance | 180
- @rate Cr Labor rate variance | 180
- @pay Cr Wages payable | 900
note @raw Materials work the same way ;; @raw2 Raw materials at purchase: 400 × $5 = $2,000
```

So how does this get into the books? [wip] Work in process gets what the crates should have cost, 50 hours at $18. [pay] Wages payable gets what Panda really owes, 60 hours at $15. They're both $900 here, but that's only because of the zero. [eff] The variances get accounts of their own. An unfavorable one is a debit, like an expense. [rate] A favorable one is a credit. [raw] Materials work the same way. [raw2] If the price variance is taken at purchase, raw materials goes on the books at the standard price. That's 400 pounds at $5, or $2,000, even though Panda paid $2,400 for them.

## The way to work it (recap)

```screen
# Draw it, then cut it
recap
- @r1 What was allowed? | @r1b Units made × standard quantity
- @r2 The strip on the side | @r2b Extra quantity × standard price
- @r3 The strip on top | @r3b Extra price × actual quantity
- @r4 Bought more than it used? | @r4b Read "at purchase" or "at use"
- @r5 Favorable or not? | @r5b Did it raise the cost?
```

Here's how to work any of these. [r1] First, find what was allowed. [r1b] It's the units made, times the standard quantity. [r2] The strip on the side is the extra quantity, [r2b] always at the standard price. [r3] The strip on top is the extra price, [r3b] on the whole actual quantity. [r4] If a company bought more than it used, [r4b] read which one the price variance goes by. [r5] And you don't need a formula for the sign. [r5b] If it raised the cost, it's unfavorable.

## One that runs backward (question)

Here's one from the book, and it runs backward. You get the two variances for Kodiak's labor, and you have to find what it paid. Start with what Kodiak was allowed, and watch the signs. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# From the standard back to the payroll
[left 56]
table Kodiak's labor | Cost
- @a 6,000 hours × $22 | $132,000
- @b Efficiency variance, favorable | (4,400)
- @c Actual hours × $22 | $127,600
- @d Rate variance, unfavorable | 2,900
- (total) @e Payroll | $130,500
[right]
answers
- @x1 $124,700 ;; Subtracts the $2,900
- @x2 $127,600 ;; Leaves out the rate variance
- @ok $130,500
- @x3 $132,000 ;; Leaves out both
```

Kodiak made 4,000 units, and each one is allowed an hour and a half. [a] So that's 6,000 hours, at $22, or $132,000. [b] The efficiency variance is favorable. The crew was faster than it had to be, so take $4,400 off. [c] That gets us to $127,600, and that's the actual hours at the standard rate. Then add the strip on top. [d] The rate variance is unfavorable, so Kodiak paid more than standard. Add $2,900, [e] and [ok] the payroll was $130,500. [x1] If you got $124,700, you took the rate variance off when you should have added it. [x2] $127,600 stops one step too early. [x3] And $132,000 is what the labor should have cost. It leaves out both strips.

## Where to go next (outro)

So the next time somebody shows you a variance of zero, draw the rectangle before you go home. [links] The full chapter is free on cpabear.com, along with practice questions and a simulation about a change of supplier. [next] In the next video, we'll do the same for overhead, and we'll meet a variance that has nothing to do with what anybody spent. [date] See you there.
