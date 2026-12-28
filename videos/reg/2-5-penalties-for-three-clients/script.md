---
number: 2.5
title: Simulation: // penalties for three clients
subtitle: Seven numbers, one at a time
bear: laptop
voice: Rob
spoken: shine
links: This simulation, more like it, and the chapter
---

## Three clients, seven numbers (hook)

```screen
# Three clients __@ti1 owe penalties__ for 2026
cards h=250
- @c1 ![holt] Brennan Holt ;; __@c1b=yellow* Late__ with the return, // and with the money
- @c2 ![nadia] Nadia Ferro ;; Asked for __@c2b* more time__
- @c3 ![orrin] Orrin Vance ;; On time, but __@c3b=yellow* wrong__
--- @rt
# You need __@ti2 three rates__
columns h=360
- @r1 gray Paying late, // for each month | ((@r1b=black 0.5%))
- @r2 Filing late, // for each month | ((@r2b 5%))
- @r3 A mistake that is too big, // once | ((@r3b 20%))
--- @hrd
# The hard part is __@ti3 the facts__
[left 38]
image three-folders 1:1 w=480
[right]
list plain
- @h1 A percentage __@h1b of what__?
- @h2 For __@h2b how many months__?
- @h3 Which facts __@h3b=yellow do not matter__?
```

Three people [ti1] owe penalties on their tax returns for 2026, and an exam simulation asks you to work out how much. [c1] Brennan Holt was [c1b] late with everything. [c2] Nadia Ferro asked for [c2b] more time. [c3] And Orrin Vance filed on time, but his return [c3b] was wrong. [rt] For all of it, you need only [ti2] three rates. [r1] Paying late costs [r1b] half a percent a month. [r2] Filing late costs [r2b] 5% a month. [r3] And if you're too far off, it's [r3b] 20%, once. [hrd] The rates are easy. What's hard is [ti3] finding the right facts. [h1] It's a percentage [h1b] of what? [h2] For [h2b] how many months? [h3] And which facts [h3b] don't matter at all? [title] In this video, we'll look at [view] the screen, and then do Brennan, with [base] his unpaid tax, [pay] the penalty for paying late, and [file] the one for filing late. Then it's [extend unpaid] Nadia, and what more time did for her. Then we'll do Orrin, with [count line] his mistake, and [amount] his penalty. And at the end, we'll [change] change some facts, and see what happens to the answers.

## What is on the screen (view)

```screen
# There are __@ti1 two exhibits__ and one column to fill in
[left 68]
shot exam-view.png
- @exh (until@open) box 38,400,1912,156 ;; 1
- @open (until@cla) box 2008,228,940,1404 ;; 1
- @cla (until@colc) box 199,954,380,671 ;; 2
- @colc box 1339,954,490,671 ;; 3
[right]
list numbers
- @exh Exhibits ;; Each opens beside the task
- @cla The clients
- @colc Your answers ;; Whole numbers, and // __@zero 0__ is an answer
[full]
small Practice exam view. Not affiliated with or endorsed by the AICPA, NASBA, or Prometric.
--- @ex
# What is __@ti2 in the exhibits__?
cards h=230
- @e1 ![calendar] __@e1b* Filing and payment records__ ;; The dates and the payments // for Brennan and Nadia
- @e2 ![magnifier] __@e2b* Examination report__ ;; What the IRS changed // on Orrin's return
--- @no
# Some of it is __@ti3 there to distract you__
table You will see | Do you need it?
- @n1 Adjusted gross income | __@n1b=yellow No__
- @n2 The $535 minimum | __@n2b=yellow No__, his penalty is higher
- @n3 The date of every payment | __@n3b* Yes__
```

This is the simulation, in our practice exam view. It's linked below the video. [exh] There are [ti1] two exhibits along the top. [open] Click one, and it opens beside the task. [cla] Down the left are the three clients. [colc] And here's where your seven answers go. They're whole numbers, and [zero] zero is an answer, too. [ex] What's in [ti2] the exhibits? [e1] The first one has [e1b] the dates and the payments, for Brennan and Nadia. [e2] The second one is about Orrin. It's [e2b] a short report on what the IRS changed. [no] And some of it is [ti3] only there to distract you. [n1] You get their adjusted gross income, and you [n1b] don't need it. [n2] There's a minimum penalty of $535, when a return is over 60 days late. You [n2b] don't need that, either, because Brennan's penalty will be much higher. [n3] But look at the date of [n3b] every payment.

## What had Brennan not paid? (base)

```screen
# Start with __@ti1 what he had paid by April 15__
[left 38]
image holt 1:1 w=500 | @ho Brennan Holt
[right]
table tight Brennan, on April 15, 2027 | Amount
- @a1 Tax on the return | $62,000
- @a2 Taken from his pay | (24,000)
- @a3 Estimated payments, on time | (8,000)
- (total) @a4 Not paid | ((@a4b $30,000))
--- @lt
# What he paid later __@ti2 does not change that__
stack max=62000 Brennan's tax: $62,000
- @l1 gray 32000 $32,000 ;; On time
- @l2 green 10000 __@l2b $10,000__ ;; August 3
- @l3 green 20000 __@l3b $20,000__ ;; October 20
text @l4 On April 15, both of those were late: __@l4b* $30,000__
```

[ho] We'll start with Brennan. Both of his penalties start from the same number, the tax that he [ti1] hadn't paid by the due date. [a1] The tax on his return is $62,000. [a2] $24,000 of it was taken out of his pay, [a3] and he made $8,000 of estimated payments, on time. [a4] So on April 15, [a4b] $30,000 wasn't paid. [lt] He did pay it, just late. [l1] The first $32,000 was on time. [l2] He sent [l2b] $10,000 with his return, on August 3, [l3] and the last [l3b] $20,000 on October 20. [ti2] That doesn't change what was missing in April. [l4] So keep [l4b] $30,000 in mind.

## The penalty for paying late (pay)

```screen
# Count the months, __@ti1 from the 15th to the 15th__
timeline 0..7 pad=90 h=430
- @t0 0 __@t0b April 15__ ;; Due
- @t2 6.16 w=300 __@t2b October 20__ ;; All of it is paid
- @t5 span green 0..7 __@t5b* 7 months__
text @t2+0.6 Six months and five days __@t5c become seven months__
--- @am
# But not all of them are __@ti4 on $30,000__
timeline 0..7 pad=90 h=430
- @am 0 April 15 ;; $30,000 is late
- @t1 3.61 w=300 __@t1b August 3__ ;; Pays $10,000
- @am+0.4 6.16 w=300 October 20 ;; Pays $20,000
- @t3 span gray 0..4 __@t3b 4 months__ on $30,000
- @t4 span green 4..7 __@t4b* 3 months__ on $20,000
--- @mo
# After he pays, __@ti2 each month costs less__
svg h=500
<path d="M0 421.5H1440" stroke="var(--text)" stroke-width="3" />
<g data-at="m1"><column x="0" y="90" width="180" height="330" class="gray" /><text x="90" y="70" text-anchor="middle" ring="m1b">$150</text><text x="90" y="474" text-anchor="middle">Month 1</text></g>
<g data-at="m1+0.2"><column x="210" y="90" width="180" height="330" class="gray" /><text x="300" y="70" text-anchor="middle">$150</text><text x="300" y="474" text-anchor="middle">Month 2</text></g>
<g data-at="m1+0.4"><column x="420" y="90" width="180" height="330" class="gray" /><text x="510" y="70" text-anchor="middle">$150</text><text x="510" y="474" text-anchor="middle">Month 3</text></g>
<g data-at="m1+0.6"><column x="630" y="90" width="180" height="330" class="gray" /><text x="720" y="70" text-anchor="middle">$150</text><text x="720" y="474" text-anchor="middle">Month 4</text></g>
<g data-at="m2"><column x="840" y="200" width="180" height="220" class="green" /><text x="930" y="180" text-anchor="middle" ring="m2b">$100</text><text x="930" y="474" text-anchor="middle">Month 5</text></g>
<g data-at="m2+0.2"><column x="1050" y="200" width="180" height="220" class="green" /><text x="1140" y="180" text-anchor="middle">$100</text><text x="1140" y="474" text-anchor="middle">Month 6</text></g>
<g data-at="m2+0.4"><column x="1260" y="200" width="180" height="220" class="green" /><text x="1350" y="180" text-anchor="middle">$100</text><text x="1350" y="474" text-anchor="middle">Month 7</text></g>
small Half a percent of what is still unpaid
--- @s0
# Brennan's penalty __@ti3 for paying late__
table Months | Each month | Penalty
- @s1 4, on $30,000 | $150 | __@s1b $600__
- @s2 3, on $20,000 | 100 | __@s2b 300__
- (total) @s3 Answer 1 | | ((@s3b $900))
text @s4 With $30,000 for all seven months, // you would get __@s4b=yellow $1,050__
```

First, the penalty for paying late. [t0] The clock starts on [t0b] April 15, and [ti1] a month goes from the 15th to the 15th. [t2] He's done paying on [t2b] October 20. That's six months and five days, and part of a month counts as a whole one, [t5] [t5b] so it's [t5c] seven. [am] But he doesn't owe the same thing for all seven. [t1] On [t1b] August 3, in the fourth month, he pays $10,000. [t3] So it's [t3b] four months [ti4] on $30,000, [t4] and then [t4b] three months on $20,000. [mo] Now put in the money. [m1] Half a percent of $30,000 is [m1b] $150, four times. [m2] After [ti2] he pays, it's half a percent of $20,000, [m2b] or $100, three times. [s0] So that's [ti3] [s1] [s1b] $600, [s2] plus [s2b] $300. [s3] The first answer is [s3b] $900. [s4] If you used $30,000 for all seven months, you'd get [s4b] $1,050. So a payment in the middle matters.

## The penalty for filing late (file)

```screen
# He was __@ti1 four months late__ with the return
table tight Brennan's return came in on August 3 | How long
- @f1 April 15 to August 3 | __@f1b 3 months and 19 days__
- @f2 So it counts as | __@f2b* 4 months__
eq @f3 5% × 4 | @f4 × $30,000 | @f5 = ((@f5b=black $6,000))
--- @ov
# Both penalties __@ti2 cover the same four months__
stack max=6000 Those four months, for both penalties: __@o1 $6,000__
- @o3 green 5400 ((@o3b $5,400)) ;; Filing late
- @o2 gray 600 __@o2b $600__ ;; Paying late
text @o4 Answer 2: __@o4b* $5,400__
--- @wr
# Take off $600, __@ti3 and not $900__
table What you do | You get
- @w1 Take off __@w1b=yellow nothing__ | [q:$6,000]
- @w2 Take off __@w2b=yellow all $900__ | [q:$5,100]
- @w3 Take off __@w3b* the same 4 months__ | **$5,400**
```

Now the bigger one, for filing late. [f1] From April 15 to August 3 is [f1b] three months and 19 days, [f2] so it counts as [f2b] [ti1] four. [f3] It's 5% a month, for four months, [f4] and this one always uses what was missing in April, so $30,000. [f5] That's [f5b] $6,000. [ov] But for [ti2] those same four months, he's already paying the other penalty. [o1] So $6,000 is the most that both of them can cost him. [o2] [o2b] $600 is for paying late, [o3] and that leaves [o3b] $5,400 for filing late. [o4] That's [o4b] the second answer. [wr] Which number do you take off? [w1] If you take off [w1b] nothing, you get $6,000. [w2] If you take off [w2b] his whole $900, you get $5,100. [w3] It's only [ti3] $600, because it has to be [w3b] the same four months. After August 3, he wasn't late with the return anymore.

## Did more time help Nadia? (extend)

```screen
# Nadia __@ti1 asked for more time__
[left 38]
image nadia 1:1 w=500 | @na Nadia Ferro
[right]
big @g1 Form 4868, __@g1b on April 12__
list plain
- @g2 So she can file until __@g2b* October 15__
- @g3 She filed __@g3b on September 2__
--- @z0
# So her return __@ti2 was not late__
timeline 0..7 pad=90
- @z1 0 April 15 ;; Due at first
- @z2 4.58 w=320 __@z2b September 2__ ;; She files
- @z3 6 w=280 __@z3b October 15__ ;; Due now
- @z4 span green 0..6 __@z4b* More time to file__
text @z5 Answer 3: __@z5b* $0__ for filing late
```

[na] This is Nadia. She [ti1] asked for more time. [g1] She sent in Form 4868 [g1b] on April 12, before the return was due, [g2] so she could file until [g2b] October 15. [g3] And she filed [g3b] on September 2. [z0] [z1] Put that on a line. [z4] The form gives her [z4b] six more months to file, [z3] until [z3b] October 15. [z2] She filed [z2b] in the fifth month, so [ti2] her return wasn't late. [z5] The penalty for filing late is [z5b] zero. Don't leave that box empty. You have to enter the zero.

## But what about her money? (unpaid)

```screen
# The form was __@ti1=yellow only for the paper__
[left 38]
image paper-money 1:1 w=480
[right]
big @p1 The tax was still due __@p1b on April 15__
list plain
- @p2 The way out: __@p2b* 90% paid by then__, // and __@p3* the rest with the return__
--- @nt
# Nadia had paid __@ti2 87.5%__
stack max=80000 Her tax: $80,000
- @q1 gray 70000 __@q1b $70,000__ ;; $52,000 from her pay, $18,000 estimated
- @q2 green 10000 ((@q2b $10,000)) ;; Late
- (mark) @q3 72000 90%
text @q4 She was __@q4b=yellow $2,000 short__ of it
--- @y0
# So she pays for __@ti3 five months__
table tight Nadia's penalty for paying late | How long
- @y1 April 15 to September 2 | __@y1b 4 months and 18 days__
- @y2 So it counts as | __@y2b 5 months__
eq @y3 0.5% × 5 × $10,000 | @y4 = ((@y4b $250))
text @y5 Answer 4: __@y5b* $250__
```

So is her other answer zero, too? No. The form was [ti1] only for the paper. [p1] The money was still due [p1b] on April 15. [p2] There's one way out, and it needs [p2b] 90% of the tax by then, and [p3] the rest with the return. [nt] So check it. Her tax was $80,000. [q1] By April 15, she'd paid [q1b] $70,000. [q2] That leaves [q2b] $10,000. [ti2] She was at 87.5%, [q3] and 90% would be $72,000. [q4] She was [q4b] $2,000 short. [y0] So she owes the penalty, and now you [ti3] count again. [y1] From April 15 to September 2 is [y1b] four months and 18 days, [y2] so it's [y2b] five. [y3] Take half a percent, times five, times $10,000, [y4] and it's [y4b] $250. [y5] That's [y5b] the fourth answer.

## How big was Orrin's mistake? (count)

```screen
# The IRS found __@ti1 $11,000__ of missing tax
[left 38]
image orrin 1:1 w=500 | @or Orrin Vance
[right]
big @j1 He is a consultant, // with __@j1b his own business__
table tight His 2026 tax | Amount
- @j2 Correct | $104,000
- @j3 On the return | (93,000)
- (total) @j4 The __@j5* understatement__ | ((@j4b=black $11,000))
--- @tw
# It came from __@ti2 two deductions__
cards h=220
- @k1 ![home-office] A home office: __@k1b $8,400__ ;; No substantial authority, // and he __@k1c=yellow did not tell the IRS__
- @k2 ![gavel] A lawsuit: __@k2b $2,600__ ;; He had a reasonable basis, // and he __@k2c* told the IRS__
--- @ct
# Only one of them __@ti3 counts__
stack max=11000 Missing tax: $11,000
- @x1 green 8400 ((@x1b $8,400)) ;; It counts
- @x2 (hatch) 2600 __@x2b $2,600__ ;; Left out
text @x3 Answer 5: __@x3b* $8,400__
```

[or] Orrin is different. He was on time. [j1] He's a consultant, with [j1b] his own business, and the IRS looked at his return. [j2] The correct tax was $104,000. [j3] He'd reported $93,000, [j4] so he was [ti1] [j4b] $11,000 short. The exam calls that [j5] an understatement. [tw] That came from [ti2] two deductions. [k1] One was for a home office, and it saved him [k1b] $8,400 of tax. He had no substantial authority for it, and he [k1c] didn't tell the IRS about it. [k2] The other was for settling a lawsuit. That saved him [k2b] $2,600. He was wrong there, too. But he had a reasonable basis, and he [k2c] told the IRS, on Form 8275. [ct] And that makes a difference. When you ask how far off he was, only one of them [ti3] counts. [x2] You leave out [x2b] the one that he disclosed, [x1] so it's [x1b] $8,400. [x3] That's [x3b] the fifth answer.

## Is that too far off? (line)

```screen
# One line in the report __@ti1 changes the test__
[left 38]
image tax-return 1:1 w=480
[right]
big @u1 He claimed // __@u1b* the QBI deduction__
list plain
- @u2 So use __@u2b* 5%__, and __@u3=yellow not 10%__
small @u1 QBI: qualified business income
--- @li
# The line is __@ti2 the greater of two numbers__
table tight Orrin's line | Amount
- @v1 __@v1b 5%__ of the correct tax, $104,000 | $5,200
- @v2 Or __@v2b $5,000__ | 5,000
- (total) @v3 Answer 6 | ((@v3b $5,200))
--- @ab
# Is $8,400 __@ti3 over the line__?
stack max=11000 What counts
- @i1 green 8400 __@i1b $8,400__
- (mark) @i2 5200 5%
- (mark) @i3 10400 10%
text @i4 Over the line at 5%. At 10%, __@i4b=yellow it would not be__.
```

Is $8,400 too far off? For most people, the test uses 10% of the correct tax. But [ti1] one line in the report changes that. [u1] Orrin claimed [u1b] the QBI deduction, for qualified business income. [u2] So for him, it's [u2b] 5%, [u3] and not 10%. [li] [v1] Take [v1b] 5% of the correct tax, $104,000, and you get $5,200. [v2] Compare that with [v2b] $5,000, and use [ti2] the greater one. [v3] The sixth answer is [v3b] $5,200. [ab] Now compare. [i1] He's off by [i1b] $8,400. [i2] The line is at $5,200, so he's [ti3] over it. [i3] With 10%, the line would be at $10,400, [i4] and he [i4b] wouldn't be. That one fact decides if there's a penalty at all.

## Twenty percent of what? (amount)

```screen
# The 20% is on __@ti1 everything that counts__
stack max=8400 What counts: __@d1b $8,400__
- @d1 green 1680 ((@d1c $1,680)) ;; 20%
- (hatch) @d1 6720
text @d4 Answer 7: __@d4b* $1,680__
--- @wn
# Two __@ti3=yellow wrong answers__, and the right one
table If you multiply | You get
- @d2 Only the $3,200 __@d2b=yellow above the line__ | $640
- @d3 The whole $11,000, __@d3b=yellow with the lawsuit__ | $2,200
- @d5 The $8,400 __@d5b* that counts__ | $1,680
--- @al
# All __@ti2 seven answers__
table tight Client | Penalty | Amount
- @b1 Brennan | Failure to pay | $900
- @b1+0.3 | Failure to file | 5,400
- @b2 Nadia | Failure to file | __@b2b 0__
- @b2+0.5 | Failure to pay | 250
- @b3 Orrin | The understatement that counts | 8,400
- @b3+0.3 | The amount it must exceed | 5,200
- @b3+0.6 | Accuracy-related penalty | __@b3b 1,680__
```

So it's 20%, but of what? [d1] Once he's over the line, it's 20% of [ti1] everything that counts, [d1b] the whole $8,400. [d1c] That's $1,680, [d4] and it's [d4b] the last answer. [wn] There are [ti3] two easy ways to get this wrong. [d2] One is to use only the part [d2b] above the line, but the line just decides if there's a penalty at all. [d3] The other is to [d3b] put the lawsuit back in, after you left it out. [d5] So stay with the number [d5b] that counts. [al] Here are [ti2] all seven. [b1] Brennan pays two penalties, $6,300 in all. [b2] Nadia has [b2b] a zero, and then $250. [b3] And Orrin's two steps lead to [b3b] $1,680.

## Now change one fact (change)

```screen
# What if Brennan __@ti1 had asked for more time__?
stack @e1 max=6300 No extension: __@e0 $6,300__
- @e1 gray 5400 __@e1c $5,400__ ;; Filing late
- @e1 green 900 __@e1b $900__ ;; Paying late
stack @e2 max=6300 With an extension: __@e2b* $900__
- @e2 (hatch) 5400 __@e2c $0__ ;; Filing late
- @e2 green 900 $900 ;; Paying late
--- @fe
# And if Nadia __@ti2 had sent $2,000 more__?
stack max=80000 Her tax: $80,000
- @g4 gray 72000 $72,000 ;; By April 15
- @g4+0.4 green 8000 $8,000 ;; With the return
- (mark) @g5 72000 90%
text @g6 Penalty for paying late: __@g6b* $0__
--- @oc
# And if Orrin __@ti3 had no QBI deduction__?
[left 38]
image scale 1:1 w=460
[right]
table tight Orrin, with the 10% line | Amount
- @h4 What counts | $8,400
- @h5 The line | __@h5b $10,400__
- (total) @h6 Penalty | ((@h6b $0))
```

On the exam, you'd get the same rules with different facts. So [ti1] what if Brennan had sent in Form 4868 in April, like Nadia? [e1] Without it, he owes [e1c] $5,400 for filing late, and [e1b] $900 for paying late, [e0] so $6,300. [e2] With it, August 3 is on time, so there's [e2c] nothing for filing late. He'd owe [e2b] only the $900. One free form was worth $5,400. [fe] What if [ti2] Nadia had sent $2,000 more by April 15? [g4] That's $72,000, [g5] or exactly 90%. She pays the last $8,000 with her return, [g6] so her penalty is [g6b] zero. She'd only owe interest. [oc] And what if Orrin [ti3] hadn't claimed the QBI deduction? [h4] $8,400 still counts. [h5] But now the line is at [h5b] $10,400. [h6] He's under it, and the IRS didn't find that he was careless, so his penalty is [h6b] zero, too.

## Six habits for a penalty question (recap)

```screen
# __@ti1 Six habits__ for the next one
recap
- @r1 :calendar: Start on the due date | What was __@k1* not paid that day__?
- @r2 :hourglass: Count the months | Part of one is __@k2* a whole one__
- @r3 :coins: Look for payments | They lower __@k3* only the 0.5%__
- @r4 :minus: Both penalties | Take off __@k4* the same months__
- @r5 :calendar-plus: An extension | Check for __@k5* 90% by April__
- @r6 :ruler: A mistake | Reasonable basis and disclosed? // Leave it out, and look for __@k6* QBI__
```

So here are [ti1] six habits. [r1] Start on the due date, and ask what [k1] wasn't paid that day. [r2] Count the months, and part of a month is [k2] a whole one. [r3] Look for payments in the middle, but they only change [k3] the penalty for paying late. [r4] When there are two penalties, take one off the other, for [k4] the same months. [r5] If there's an extension, check if [k5] 90% was paid by April. [r6] And for a mistake, leave out what had a reasonable basis and was disclosed, and look for [k6] the QBI deduction.

## Where to go next (outro)

In a simulation like this, the math is short. Most of the work is reading the dates. [links] This one is free on cpabear.com, along with more like it, and the full chapter. [next] In the next video, a regulation says one thing, and the tax law says another. We'll see which one wins, and how much weight everything else has. [date] See you there.
