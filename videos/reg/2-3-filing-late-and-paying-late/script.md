---
number: 2.3
title: Filing late // and paying late
subtitle: Two penalties, and why one of them is ten times as fast
bear: hourglass
voice: Reece
spoken: shine
links: Federal Tax Procedures: the chapter, practice questions, and a simulation
---

## Two ways to be late (hook)

```screen
# One deadline, __@ti1 two penalties__
cards h=250
- @fil ![mailbox] __@fil2* Filing late__ ;; The return // comes in __@fil3 after it is due__
- @mon ![cash] __@mon2* Paying late__ ;; The money // comes in __@mon3 after it is due__
--- @irs
# What the IRS charged __@ti2 in one year__
table | Penalties | In all
- @a1 Paying late | ((@a2=black 24.3 million)) | __@a3 $12.1 billion__
- @b1 Filing late | ((@b2=black 4.0 million)) | __@b3 $6.5 billion__
small Income tax, fiscal year 2025. IRS Data Book (Table 4-2)
--- @avg
# __@ti3 Filing late__ costs far more each time
columns h=360
- (legend) gray The average penalty, rounded
- @c1 Paying late | ((@c2=black $500))
- @c3 Filing late | ((@c4 $1,600))
small Our arithmetic, from the IRS Data Book, 2025 (Table 4-2)
```

You can miss a tax deadline in two ways, and there are [ti1] two penalties. [fil] One is for [fil2] filing late, when the return comes in [fil3] after it's due. [mon] The other is for [mon2] paying late, when the money comes in [mon3] after it's due. Which one is worse? [irs] In [ti2] fiscal year 2025, [a1] the IRS charged people [a2] 24.3 million penalties for paying late. They came to [a3] $12.1 billion. [b1] For filing late, there were only [b2] 4 million, and those came to [b3] $6.5 billion. [avg] So divide. [c1] Paying late cost about [c2] $500 on average, [c3] and [ti3] filing late cost about [c4] $1,600. That's more than three times as much. [title] In this video, we'll find [base] the unpaid tax, and [months] count the months. We'll work out the penalty for [pay] paying late, and for [file] filing late, and see [time] where they go over a year. Then we'll try [small] a small debt, [extend] an extension, and [excuse] an excuse, and put it all together for [whole] a company.

## Start with the unpaid tax (base)

```screen
# Lucy and Theo each owe __@ti1 $10,000__
cards h=290
- @no ![postbox] Lucy ;; Files __@no2* on April 15__ // Pays __@no3 on June 25__
- @th ![theo] Theo ;; Files __@th2=yellow* on June 25__ // Pays __@th3 on June 25__
--- @tx
# Both penalties use __@ti2 the unpaid tax__
stack max=30000 The tax for the year: __@tx2 $30,000__
- @wh gray 20000 __@wh2 $20,000__ ;; Taken from pay: paid on time
- @un green 10000 ((@un2 $10,000)) ;; Not paid on April 15
text @wr __@wr2=yellow* Not the whole $30,000__
--- @rf
# What if he __@ti3 had a refund coming__?
[left 38]
image check 1:1 w=460
[right]
big @rf1 $31,000 came out of his pay
list plain
- @rf2 Unpaid tax on April 15: __@rf3 $0__
- @rf4 Two late penalties on zero: __@rf5* zero__
```

[no] This is Lucy. [no2] She files her return on April 15, on time, but she doesn't have the money, so she pays it on [no3] June 25. [th] Theo doesn't have the money, either. But he thinks that he should wait until he does, so [th2] he files on June 25, [th3] and he pays the same day. Each of them owes [ti1] $10,000. [tx] And that's where both penalties start, with [ti2] the unpaid tax. Each of them had [tx2] $30,000 of tax for the year. [wh] [wh2] $20,000 was already taken out of their pay, and that counts as paid on time. [un] So on April 15, [un2] $10,000 wasn't paid. [wr] Don't use [wr2] the whole $30,000. It's an easy mistake, because that's the tax on the return. [rf] And what if Theo [ti3] had a refund coming? [rf1] Say that $31,000 came out of his pay, so more than his tax. [rf2] Then on April 15, his unpaid tax is [rf3] zero, [rf4] and both penalties are [rf5] zero, too, even with a late return.

## Count the months (months)

```screen
# Part of a month __@ti1 counts as a month__
timeline 0..4 pad=70
- @mo1 0 __@mo1b April 15__ ;; Due
- @mo2 1 May 15
- @mo2+0.6 2 June 15
- @mo3 2.33 ^ __@mo3b June 25__ ;; They pay
- @mo4+0.4 3 July 15
- @mo4 span green 0..3 __@mo4b* 3 months__
text @mo5 Two months and 10 days __@mo5b become three months__
--- @tr
# Try __@ti2 some other dates__
table If the day is | How long after April 15? | Months
- @e1 April 16 | One day | @e1b __@e1b+0.2 1__
- @e2 May 15 | Exactly one month | @e2b __@e2b+0.2 1__
- @e3 May 16 | __@e3c=yellow One month and a day__ | @e3b __@e3b+0.2* 2__
```

Next, count the months. [mo1] The clock starts on [mo1b] April 15, when the return and the money were due. [mo2] One month ends on May 15, and the next one on June 15. [mo3] They paid on [mo3b] June 25. That's 10 days into another month, and [ti1] part of a month counts as a whole month. [mo4] So it's [mo4b] three. [mo5] Two months and 10 days [mo5b] become three months. [tr] Try [ti2] some other dates. [e1] What if it's April 16, one day late? [e1b] That's one month. [e2] May 15 is exactly a month, [e2b] so it's still one. [e3] But May 16 is [e3c] a day more, [e3b] so it's two. One day can cost a whole month.

## The slow penalty: paying late (pay)

```screen
# Paying late is __@ti1 the slow one__
[left 38]
image snail 1:1 w=480
[right]
big @p1 __@p1b* 0.5% a month__
eq @p2 0.5% × 3 × $10,000 | @p3 = ((@p3+0.3 $150))
list plain
- @p4 That is all that __@p4b Lucy pays__
- @p5 Interest __@p5b is extra__
--- @rt
# __@ti2 Two things__ can change the rate
columns h=300
- (legend) gray The penalty for each month
- @q1 With a payment plan | ((@q1b=black 0.25%))
- @q2 Usually | ((@q2b=black 0.5%))
- @q3 After a notice // of intent to levy | ((@q3b=black 1%))
small For the 0.25%, a person has to have filed on time
--- @q4
# The penalty __@ti3 stops growing at 25%__
blocks 50 ;; Month 1 | Month 50
- @q5 green 50
text @q6 At 0.5% a month, that takes __@q6b* 50 months__
```

Paying late is [ti1] the slow one. [p1] It's [p1b] half a percent for each month. [p2] So for Lucy, take 0.5%, times three months, times $10,000, [p3] and it's $150. [p4] She filed on time, so that's all that [p4b] she pays. [p5] Interest [p5b] is extra. [rt] [ti2] Two things can change that rate. [q2] Usually, it's [q2b] 0.5%. [q1] But if a person files on time, and then sets up a payment plan with the IRS, it goes down to [q1b] 0.25%. [q3] And if the IRS sends a notice that it's going to levy, so it's about to take your property, it goes up to [q3b] 1%. [q4] Whatever the rate, it [ti3] stops growing at 25% of the unpaid tax. [q5] At 0.5% a month, [q6] that takes [q6b] 50 months, so more than four years.

## The fast penalty: filing late (file)

```screen
# Filing late is __@ti1 ten times as fast__
[left 38]
image hare 1:1 w=480
[right]
big @f1 __@f1b* 5% a month__
list plain
- @f2 Theo filed late __@f2b and paid late__
- @f3 Is that __@f3b=yellow 5.5%__?
- @f4 No: the 0.5% __@f4b* comes out of the 5%__
--- @sl
# What one month costs, with __@ti4 both of them__
stack max=5.5 Right: __@sl2* 5%__
- @sl3 gray 4.5 __@sl3b 4.5%__ ;; Filing late
- @sl4 green 0.5 __@sl4b 0.5%__ ;; Paying late
stack @sl5 max=5.5 Wrong: __@sl6=yellow* 5.5%__
- @sl5 (hatch) 5 5% ;; Filing late
- @sl5+0.4 (hatch) 0.5 0.5% ;; Paying late
--- @sm
# So each month costs Theo __@ti2 $500__
columns h=380 stacked
- (legend) green Paying late
- (legend) gray Filing late
- @s1 Month 1 | ((@s1b $50)) | ((@s1c=black $450))
- @s2 Month 2 | $50 | $450
- @s3 Month 3 | $50 | $450
text @s4 5% × $10,000 = __@s4b* $500__ a month, for both
--- @cm
# Same debt, same day, __@ti3 ten times the penalty__
table | Lucy | Theo
- @g1 Filing late | @g1 $0 | @g1b __@g1b+0.3 $1,350__
- @g2 Paying late | @g2 150 | @g2b 150
- (total) @g3 In all | ((@g3+0.3=black $150)) | @g3b ((@g3b+0.3 $1,500))
```

Now Theo. [f1] Filing late costs [f1b] 5% a month, so it's [ti1] ten times as fast. [f2] But Theo filed late [f2b] and paid late. [f3] So is it [f3b] 5.5%? [f4] No. The paying part [f4b] comes out of the filing part. [sl] So in a month with [ti4] both of them, he pays [sl2] 5%. [sl3] That's [sl3b] 4.5% for filing late, [sl4] and [sl4b] 0.5% for paying late. [sl5] The wrong answer adds them up, and gets [sl6] 5.5%. [sm] Now put in the money. [s4] 5% of $10,000 is [s4b] $500. [s1] Of that, [s1b] $50 is for paying late, [s1c] and the other $450 is for filing late. [s2] The second month [ti2] costs the same, [s3] and so does the third. [cm] Now add it up. [g1] For filing late, Lucy has nothing, [g1b] and Theo has $1,350. [g2] For paying late, she has $150, [g2b] and so does he. [g3] So she pays $150, [g3b] and he pays $1,500. [ti3] It's ten times the penalty, for the same debt, paid on the same day.

## What happens over a year (time)

```screen
# If nobody pays, __@ti1 Theo's penalty__ climbs fast
chart h=500 x=0..12 y=0..30:10 % right=110 xt="0 Due, 5 Month 5, 12 Month 12"
- @h1 line gray 0,0 12,6 at=6.8,7.4 ;; Lucy
- @h2 line green 0,0 5,25 at=1.4,17 ;; Theo
- @h3 line green 5,25 12,28.5
- @h1b (ring@h1c) dot dark 12,6 at=11.6,10 ;; 6%
- @h2b (ring@h2c) dot green 5,25 at=4.6,28.5 ;; 25%
- @h3b (ring@h3c) dot green 12,28.5 at=11.5,24 ;; 28.5%
small Both penalties, as a part of the unpaid tax, if Theo does not file either
--- @fr
# If it is fraud, it __@ti4 is three times as fast__
table Filing late | Each month | It stops at
- @fr1 Usually | 5% | 25%
- @fr2 To cheat on the tax | __@fr3 15%__ | __@fr4=yellow* 75%__
--- @fa
# No money? __@ti2 File anyway__
[left 38]
image mailbox 1:1 w=480
[right]
big @fa1 It __@fa2* stops the fast penalty__
list plain
- @fa3 Filing the return __@fa4 costs nothing__
- @fa5 Then only __@fa6 0.5% a month__ is left
--- @wd
# What if Theo __@ti3 had filed on May 1__?
table Theo files on | Filing late | Paying late | In all
- @i1 April 15, on time | $0 | $150 | __@i1b $150__
- @i2 __@i2b May 1__ | @i2c __@i2c+0.2 450__ | 150 | @i2d ((@i2d+0.2 600))
- @i3 June 25, with the money | 1,350 | 150 | __@i3b=yellow* 1,500__
text @i4 He pays on June 25 __@i4b every time__
```

What if they still hadn't paid after a year? [h1] Lucy's line hardly moves. After 12 months, [h1b] she's at [h1c] 6% of the unpaid tax. [h2] If Theo doesn't file, either, [ti1] his line shoots up. [h2b] After five months, it's at [h2c] 25%. That's where the filing penalty stops growing. [h3] After that, only the slow one goes on, [h3b] and at 12 months, he's at [h3c] 28.5%. [fr] And all of this is for somebody who's just late. [fr1] They pay 5% a month, and it stops at 25%. [fr2] But if Theo didn't file because he wanted to cheat, that's fraud, and it [ti4] triples. It's [fr3] 15% a month, and it stops at [fr4] 75%. [fa] So what do you tell a client who has the return, but not the money? [ti2] File it anyway. [fa3] It [fa4] costs nothing, [fa1] and it [fa2] stops the fast penalty. [fa5] Then there's only [fa6] 0.5% a month. [wd] Go back to Theo, who paid on June 25. [i1] If he'd filed on time, he'd owe [i1b] $150, like Lucy. [i2] What if he'd [ti3] filed on [i2b] May 1? That's one month late, so [i2c] $450 for filing. [i4] He still pays on [i4b] June 25, so there's $150 for paying, [i2d] and it's $600 in all. [i3] Waiting for the money made it [i3b] $1,500.

## A small debt, very late (small)

```screen
# Uma owes $300, and __@ti1 files three months late__
[left 38]
image uma 1:1 w=500 | @um Uma
[right]
big @u1 5% × 3 × $300 = __@u2 $45__
list plain
- @u5 That is not much of // __@u5b* a reason to hurry__
--- @u3
# After 60 days, there is __@ti3 a minimum__
[left 38]
image hourglass 1:1 w=460
[right]
big @u4 __@u4b $535__, or __@u4a all of the unpaid tax__, // whichever is __@u4c* less__
list plain
- @u6 Uma owes less than $535
- @u7 So her minimum is __@u7b all of it, $300__
- @u8 Paying late still applies __@u8b separately__
small @u9 $535 is for returns due in 2027. In 2028, __@u9b it is $555__
--- @mt
# When does __@ti2 the minimum__ matter?
table Unpaid tax | 5% for 3 months | The minimum | Which one counts?
- @v1 $300 | $45 | __@v1b $300__ | @v1c __@v1c+0.2* The minimum__
- @v2 $2,000 | $300 | __@v2b $535__ | @v2c __@v2c+0.2* The minimum__
- @v3 $10,000 | $1,500 | $535 | @v3c __@v3c+0.2=yellow* The 5% a month__
```

[um] Uma's debt is small. She owes only $300, and [ti1] she files three months late. [u1] 5% for three months is [u2] $45. [u5] That's not much of [u5b] a reason to hurry. [u3] So when a return is more than 60 days late, there's [ti3] a minimum. [u4] For returns due in 2027, it's [u4b] $535, or [u4a] all of the unpaid tax, whichever is [u4c] less. [u6] Uma's whole debt is less than $535, [u7] so her minimum filing penalty is [u7b] all of it, $300, [u8] and the paying-late penalty still applies [u8b] separately. [u9] The $535 moves with inflation, so in 2028, [u9b] it's $555. [mt] So when does [ti2] the minimum matter? [v1] For Uma, [v1b] $300 is more than $45. [v1c] So the minimum counts, and the penalty is as big as the tax. [v2] Say she'd owed $2,000. Then 5% for three months is $300. [v2b] The minimum is $535, [v2c] so that one counts again. [v3] With a debt like Theo's, $1,500 is already more, [v3c] so the minimum doesn't change anything.

## More time to file, not to pay (extend)

```screen
# Form 4868 gives you __@ti1 six more months__
timeline 0..8 pad=120
- @x1 1 __@x1b* April 15__ ;; Pay
- @x2 7 __@x2b October 15__ ;; File
- @x3 span green 1..7 More time __@x3b to file__
text @x4 Pay after April 15, and there is __@x4b interest__, // and usually __@x4c the penalty for paying late__
--- @nx
# The way out: __@ti2 90% by April 15__
stack max=30000 Lucy had paid $20,000, or __@n2 67%__
- @n1 gray 20000 $20,000 ;; Paid by April 15
- (hatch) @n1+0.4 10000 $10,000 ;; Not paid
- (mark) @n3 27000 90%
text @n4 So an extension __@n4b=yellow would not save her the $150__
--- @ny
# Now say she had paid __@ti3 $27,000__
[left 38]
image calendar 1:1 w=460
[right]
big @y1 $27,000 of $30,000 = __@y1b* 90%__
list plain
- @y2 She files __@y2b on August 1__, // and pays the last $3,000
- @y3 Penalty for paying late: __@y3b* $0__
- @y4 Interest __@y4b=yellow still runs__ from April 15
--- @co
# A corporation has __@ti4 almost the same way out__
table With an extension | By the first due date | The rest of the tax
- @o1 A person | __@o1b 90% paid__ | __@o1c With the return__, on time
- @o2 A corporation | __@o2b 90% paid__ | __@o2c By the extended due date__
```

Couldn't they just ask for more time? They could. Form 4868 gives a person [ti1] six more months. [x3] But that's more time [x3b] to file. [x1] The money is still due on [x1b] April 15, [x2] even if the return can wait until [x2b] October 15. [x4] Pay after April 15, and there's [x4b] interest, and usually [x4c] the penalty for paying late. [nx] There's one way out, and it needs [ti2] 90% of the tax by April 15. [n1] Lucy had paid $20,000 of $30,000. That's [n2] 67%, [n3] and 90% is $27,000. [n4] So an extension [n4b] wouldn't save her the $150. [ny] But say she'd had [ti3] $27,000 taken out of her pay. [y1] That's exactly [y1b] 90%. [y2] She files with an extension [y2b] on August 1, and pays the last $3,000 with it. [y3] Now the IRS presumes that she had a good reason, and her penalty is [y3b] zero. [y4] Only the interest [y4b] still runs from April 15. [co] A corporation with an extension has [ti4] almost the same way out. [o1] For a person, it's [o1b] 90% on time, and the rest [o1c] with the return. [o2] For a corporation, it's [o2b] 90% on time, and the rest [o2c] by the extended due date, even if the return goes in sooner.

## When somebody else forgot (excuse)

```screen
# __@ti4 Reasonable cause__ can take both away
cards h=230
- @ex1 ![house-storm] __@ex1b A storm or a fire__ ;; The records are gone
- @ex2 ![hospital] __@ex2b A serious illness__ ;; At the time of the deadline
text @ex3 The taxpayer was careful, __@ex3b* and still could not do it__
--- @ld
# A lawyer's office __@ti1 left out the date__
[left 38]
image missed-date 1:1 w=480
[right]
big @l0 A lawyer was going to file // __@l0b an estate tax return__
list plain
- @l1 It came in about __@l1b* three months late__
- @l2 The client said that it was // __@l2b the lawyer's fault__
small United States v. Boyle, Supreme Court, 1985
--- @l3
# In 1985, the Supreme Court __@ti3=yellow let the penalty stand__
[left 38]
image judge 1:1 w=460
[right]
big @w3 "In short, // __@w3b=line tax returns imply deadlines__."
list plain
- @l4 The same penalty applies // to __@l4b* an income tax return__
small United States v. Boyle, Supreme Court, 1985
--- @rc
# With a helper, what is __@ti2 reasonable cause__?
cards h=230
- @w1 ![calendar] __@w1b=yellow Somebody missed the date__ ;; Not a good reason
- @w2 ![law-books] __@w2b* Wrong advice about the law__ ;; It can be one, if you relied on it // __@w2c in good faith__
```

Both penalties can go away if there's a good reason. The law calls that [ti4] reasonable cause. [ex1] Maybe [ex1b] a storm destroyed the records. [ex2] Or maybe it was [ex2b] a serious illness. [ex3] The taxpayer was careful, [ex3b] and still couldn't do it on time. [ld] So what if it was somebody else's mistake? [l0] A client had hired a lawyer to file [l0b] an estate tax return. The lawyer's office [ti1] left the date off its calendar, [l1] and the return came in about [l1b] three months late. [l2] The client said that it was [l2b] the lawyer's fault. [l3] But in 1985, the Supreme Court [ti3] let the penalty stand. It said, quote, [w3] "In short, [w3b] tax returns imply deadlines." [l4] And it's the same for [l4b] an income tax return. [rc] So when somebody else is helping, what's [ti2] reasonable cause? [w1] It isn't that [w1b] somebody else missed the date. [w2] But [w2b] wrong advice about the law can be one, if you told your adviser everything, and relied on it [w2c] in good faith.

## Now do a whole one (whole)

```screen
# Koala Inc. files and pays __@ti1 on August 1__
[left 54]
doc Koala Inc. ;; __@k0 Due April 15__, no extension
- @k1 Tax for the year | __@k1b $80,000__
- @k2 Paid by April 15 | __@k2b $60,000__
- @k3 Filed and paid | __@k3b August 1__
[right]
image office 1:1 w=380
--- @k4
# It is $20,000, for __@ti4 four months__
stack max=80000 The tax for the year: $80,000
- @k4+0.2 gray 60000 $60,000 ;; Paid on time
- @k4+0.6 green 20000 ((@k4b $20,000)) ;; Not paid on April 15
timeline 0..5 pad=70
- @k5 0 April 15
- @k7 3 July 15
- @k6 3.55 ^ __@k6+0.4 August 1__
- @k5b span green 0..4 __@k5b+0.4 4 months__
--- @d0
# Work out __@ti2 the slow one first__
table Koala Inc. | The math | Penalty
- @d1 Paying late | 0.5% × 4 × $20,000 | @d1b ((@d1b+0.2=black $400))
- @d2 Both together | 5% × 4 × $20,000 | @d2b __@d2b+0.2 4,000__
- @d3 Filing late | $4,000 - $400 | @d3b ((@d3b+0.2 $3,600))
--- @z0
# Now __@ti3 change the facts__
table What changes | Paid by April 15 | Filing late | Paying late
- @z1 It had an extension | $60,000, or __@z1d=yellow 75%__ | @z1b __@z1b+0.2 $0__ | @z1c __@z1c+0.2 $400__
- @z2 And it had paid more | $72,000, or __@z2d 90%__ | @z2b __@z2b+0.2 $0__ | @z2c __@z2c+0.2* $0__
```

Let's do a whole one, with a company this time. Koala Inc.'s return is [k0] due on April 15, and it has no extension. [k1] Its tax is [k1b] $80,000, [k2] and it paid [k2b] $60,000 during the year. [k3] It files, and pays the rest, [ti1] on [k3b] August 1. [k4] So the unpaid tax is [k4b] $20,000. [k5] Now count from April 15. [k7] July 15 is three months. [k6] August 1 is a little more than that, [k5b] so it's [ti4] four months. [d0] Work out [ti2] the slow one first. [d1] For paying late, take 0.5%, times four, times $20,000, [d1b] and it's $400. [d2] Both together are 5% a month, [d2b] so $4,000. [d3] And what's left is for filing late. [d3b] That's $3,600. [z0] Now [ti3] change the facts. [z1] With an extension, August 1 is on time, [z1b] so there's nothing for filing late. But it had paid only [z1d] 75%, [z1c] so it still owes the $400. [z2] And if it had also paid $72,000 by April 15, that's [z2d] 90%. [z2b] Then there's nothing for filing, [z2c] and nothing for paying, only interest.

## Both penalties on one screen (recap)

```screen
# Filing late, and paying late
recap
- @r1 :coins: Start with | __@k1* The unpaid tax__, not the whole tax
- @r2 :calendar-days: Count the months | Part of one is __@k2* a whole one__
- @r3 :snail: Paying late | __@k3* 0.5%__ a month
- @r4 :rabbit: Filing late | __@k4* 5%__ a month, with the 0.5% in it
- @r5 :clock: Over 60 days late | Check __@k5* the minimum__
- @r6 :calendar-plus: An extension | More time to file, __@k6=yellow* not to pay__
```

Here's the whole thing. [r1] Start with [k1] the unpaid tax, and not the whole tax. [r2] Count the months, and part of a month is [k2] a whole one. [r3] Paying late is [k3] 0.5% a month. [r4] Filing late is [k4] 5%, and the 0.5% is already in it. [r5] If the return is over 60 days late, check [k5] the minimum. [r6] And an extension is more time to file, [k6] but not to pay.

## Where to go next (outro)

[links] So if you remember one thing, file on time, even if you can't pay. [next] In the next video, the return is on time, but the tax on it is wrong. One person was careless, and one person lied, and we'll see what each of them pays.
