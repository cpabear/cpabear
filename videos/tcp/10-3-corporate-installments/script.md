---
number: 10.3
title: A corporation's estimated tax // in an uneven year
subtitle: Pay when the income arrives
bear: calculator
voice: Tegan
spoken: shine
links: Tax Planning for C Corporations: the chapter, its practice questions, and a simulation
---

## A ski company in April (hook)

```screen
# A corporation pays tax __@a0 during the year__
[left 38]
image four-envelopes 1:1 w=480
[right]
big @a1 It pays __@a1b estimated tax__ in four installments
list plain
- @a2 They are due __@a2b April 15, June 15, // September 15, and December 15__
- @a3 For a year that ends __@a3b on December 31__
- @a4 But what if the income comes __@a4b* late in the year__?
--- @gr
# Nobody buys skis __@b0 in the spring__
[left 62]
doc First payment of 2026 ;; Grizzly Inc.
- (hl@b1b) @b1 Due | April 15
- (hl@b2b) @b2 A quarter of the year's tax | $40,000
- (hl@b3b) @b3 Income so far this year | $50,000
text @b4 Does he have to __@b4b=yellow* send that much__?
[right]
image ski-factory 1:1 w=420
--- @an
# Hank can send __@c0 a lot less__
[left 38]
image piggybank 1:1 w=460
[right]
eq @c1 The usual payment: | @c1b $40,000
eq @c2 What he can send: | @c3 ((@c3b $10,500))
text @c4 And there is __@c4b* no penalty__
```

A corporation doesn't wait for its tax return to pay its income tax. It pays [a0] during the year. [a1] That's called [a1b] estimated tax, and it comes in four installments. [a2] They're due in [a2b] April, June, September, and December, [a3] if the year ends [a3b] in December. [a4] But what if most of the income comes [a4b] late in the year? [gr] Hank keeps the books at Grizzly, which makes skis. [b1] It's 2026, and the first payment is due [b1b] on April 15. [b2] A quarter of the year's tax is [b2b] $40,000. But nobody buys skis [b0] in the spring. [b3] So far this year, Grizzly has made only [b3b] $50,000. If Hank sends the whole quarter, there's almost nothing left. [b4] So does he have to [b4b] send that much? [an] [c1] No. The usual payment is [c1b] $40,000. [c2] He can send [c0] a lot less. [c3] It's [c3b] $10,500, [c4] and there's [c4b] no penalty. [title] In this video, we'll start with [level] four equal payments. Then we'll look at [income] when the income comes in, and work out [spring] April and June, and [fall] September and December. We'll find out when he has to [smaller] catch up, [penalty] what it costs to be late, [large] what changes for a large corporation, and [months] which months a company can use.

## Four equal payments (level)

```screen
# The regular way is __@d0 four equal payments__
columns h=380 $
- @d1 gray April 15 | 40000
- @d2 gray June 15 | 40000
- @d3 gray September 15 | 40000
- @d4 gray December 15 | 40000
text @d5 In all, __@d5b $160,000__
--- @qu
# Use the smaller __@e0 of two years' tax__
table Grizzly Inc. | Tax for the year | A quarter of it
- @e1 This year, expected | @e1b $189,000 | @e1c $47,250
- @e2 Last year | @e2b $160,000 | @e2c ((@e2d $40,000))
list plain
- @e4 Last year's tax is __@e4b already known__
- @e3 If this year is better than expected, __@e3b* the payments don't change__
--- @ok
# Last year's tax works __@f0 only if__
[left 38]
image tax-return 1:1 w=440
[right]
list plain
- @f1 Last year was __@f1b a full 12 months__
- @f2 It had __@f2b* some tax__
- @f5 After a loss year, __@f5b=yellow a quarter of zero__ does not count
- @f3 The corporation __@f3b is not large__
small @f4 Large: taxable income of $1,000,000 or more in __@f4b any of the last 3 years__
```

The regular way is [d0] four equal payments. [d1] [d2] [d3] [d4] For Grizzly, each one is $40,000, [d5] and that's [d5b] $160,000 in all. [qu] Where does that come from? A corporation can use this year's tax or last year's, [e0] whichever is less. [e1] Grizzly expects to owe [e1b] $189,000 this year, [e1c] and a quarter of that is $47,250. [e2] Last year, it owed [e2b] $160,000, [e2c] and a quarter of that is [e2d] $40,000. So last year's is smaller. It's also safer, [e4] because it's [e4b] already known. This year's tax is a guess until December. [e3] If the year goes better than expected, [e3b] the payments don't change. [ok] You can use last year's tax [f0] only if three things are true. [f1] It was [f1b] a full year. [f2] It had [f2b] some tax. [f5] After a loss year, a company can't say that [f5b] a quarter of zero is zero, and pay nothing. [f3] And the corporation [f3b] isn't large. [f4] Large means $1 million of taxable income or more, in [f4b] any of the last three years. For now, let's say that Grizzly isn't.

## When the income comes in (income)

```screen
# Most of it comes __@g0 after June__
chart h=440 x=0..12 y=0..900000:300000 $ xt="0 January, 3 March, 6 June, 9 September, 12 December" right=230
- @g1 line green 0,0 3,50000 6,150000 9,600000 12,900000
- @g2 dot dark 3,50000 at=2.35,185000 ;; $50,000
- @g3 dot dark 6,150000 at=6.45,95000 ;; $150,000
- @g4 dot dark 9,600000 at=6.95,700000 ;; $600,000
- @g5 dot dark 12,900000 at=12.3,900000 ;; $900,000
text @g6 Equal payments would tax money __@g6b=yellow* that is not here yet__
--- @me
# So pay as the income __@h0 comes in__
[left 34]
image skis 1:1 w=420
[right]
big @h1 The annualized income // installment method
list numbers
- @h2 Take the income __@h2b so far__
- @h3 Turn it into __@h3b a whole year's income__
- @h4 Find __@h4b the tax__ on that
- @h5 Take __@h5b the share that is due by now__
- @h6 Subtract __@h6b what was already paid__
```

Now look at when the income comes in. [g1] This line adds up Grizzly's taxable income, month by month. [g2] By the end of March, it's $50,000. [g3] By the end of June, it's $150,000. Then the stores start to order for the winter. [g4] By the end of September, it's $600,000, [g5] and for the whole year, $900,000. So most of it comes [g0] after June. [g6] With equal payments, Grizzly would pay tax in April on money that [g6b] it won't see until the fall. [me] So the law lets a company pay as the income [h0] comes in. [h1] It's called the annualized income installment method, and it has five small steps. [h2] Take the income [h2b] so far. [h3] Turn it into [h3b] a whole year's income, as if every month were like these. [h4] Find [h4b] the tax on that. [h5] Take [h5b] the share that's due by now. [h6] And subtract [h6b] what was already paid.

## April and June (spring)

```screen
# April uses __@i0 the first 3 months__
table April 15 | How | Amount
- @i1 Income so far | 3 months | $50,000
- @i2 For a whole year | × 12 ÷ 3 | @i2b $200,000
- @i3 Tax on that | × 21% | @i3b $42,000
- @i4 Due by now | × 25% | @i4b $10,500
- @i5 Already paid | | 0
- (total) @i6 Pay | | ((@i6b $10,500))
--- @ju
# June uses __@j0=yellow* the same 3 months__
[left 38]
image calendar 1:1 w=460
[right]
big @j1 On June 15, the second quarter __@j1b is not over yet__
list plain
- @j2 So June uses __@j2b January to March__ again
- @j3 But by now, __@j3b* half__ of the tax is due
--- @jt
# June's payment is __@k0 $10,500, too__
table June 15 | How | Amount
- @k1 Income so far | 3 months | $50,000
- @k2 For a whole year | × 12 ÷ 3 | $200,000
- @k3 Tax on that | × 21% | $42,000
- @k4 Due by now | __@k4b* × 50%__ | @k4c $21,000
- @k5 Already paid | | @k5b (10,500)
- (total) @k6 Pay | | ((@k6b $10,500))
```

Start with April. It uses [i0] the first three months. [i1] Grizzly made $50,000 in that time. [i2] If every three months were like that, the year would be four times as much, [i2b] $200,000. [i3] The tax on that, at 21%, is [i3b] $42,000. [i4] By April, a quarter of it is due, [i4b] and that's $10,500. [i5] Hank hasn't paid anything yet, [i6] so he sends [i6b] $10,500. That's the number from the start. [ju] Now do June, and this is where people slip. They use the income up to June. But [j1] on June 15, the second quarter [j1b] isn't over yet. Nobody knows what it will be. [j2] So June uses [j2b] January to March again, [j0] the same three months. [j3] What's different is the share. By June, [j3b] half of the tax is due. [jt] [k1] So the income is the same, [k2] the whole year is the same, [k3] and the tax is the same $42,000. [k4] Take [k4b] half of it, [k4c] and that's $21,000. [k5] Hank already paid [k5b] $10,500, [k6] so he pays [k6b] another $10,500. That makes June's payment [k0] the same as April's.

## September and December (fall)

```screen
# September uses __@l0 the first 6 months__
table September 15 | How | Amount
- @l1 Income so far | 6 months | $150,000
- @l2 For a whole year | × 12 ÷ 6 | @l2b $300,000
- @l3 Tax on that | × 21% | @l3b $63,000
- @l4 Due by now | × 75% | @l4b $47,250
- @l5 Already paid | $10,500 twice | @l5b (21,000)
- (total) @l6 Pay | | ((@l6b $26,250))
--- @de
# December uses __@m0 the first 9 months__
table December 15 | How | Amount
- @m1 Income so far | 9 months | $600,000
- @m2 For a whole year | × 12 ÷ 9 | @m2b $800,000
- @m3 Tax on that | × 21% | @m3b $168,000
- @m4 Due by now | × 100% | @m4b $168,000
- @m5 Already paid | $21,000 + $26,250 | @m5b (47,250)
- (total) @m6 This way, pay | | ((@m6b=black $120,750))
text @m7 Does he have to __@m7b=yellow* pay that much__?
```

September uses [l0] the first six months. [l1] That's $150,000 of income, [l2] and for a whole year, it would be twice that, [l2b] $300,000. [l3] The tax is [l3b] $63,000. [l4] By September, three quarters of it is due, [l4b] and that's $47,250. [l5] Take off [l5b] the two payments from the spring, [l6] and Hank sends [l6b] $26,250. [de] Then the stores place their orders, and everything changes. December uses [m0] the first nine months. [m1] Now there's $600,000 of income. [m2] For a whole year, that's [m2b] $800,000, [m3] and the tax on that is [m3b] $168,000. [m4] By December, [m4b] all of it is due. [m5] Hank has paid [m5b] $47,250 so far, [m6] so this method says [m6b] $120,750. But hold on. [m7] That's three times a regular payment. Does he really have to [m7b] pay that much?

## Catching up (smaller)

```screen
# He only has to __@n0 catch up__
[left 38]
image catch-up-payment 1:1 w=480
[right]
table Catching up with the regular way | Amount
- @n1 Four payments of $40,000 | $160,000
- @n2 Already paid | (47,250)
- (total) @n3 Left to pay | ((@n3b $112,750))
text @n4 That is less than $120,750, so he pays __@n4b* $112,750__
--- @ye
# Either way, it is __@o0 $160,000 by December__
columns h=400 $
- (legend) gray The regular way
- (legend) green Following the income
- @o1 April | 40000 | 10500
- @o2 June | 40000 | 10500
- @o3 September | 40000 | 26250
- @o4 December | 40000 | 112750
--- @ca
# The tax was __@p0 only put off__
text @p1 How much less Hank has paid, __@p1b after each payment__
columns h=300 $
- @p2 green April | 29500
- @p3 green June | 59000
- @p4 green September | 72750
- @p5 green December | 0
text @p7 In September, it needed __@p7b* the cash to make skis__
text @p6 The last $29,000 of this year's tax __@p6b* goes in with the return__
```

He doesn't. He can follow the income while it helps, and stop when it doesn't. But then he has to [n0] catch up. [n1] The regular way is four payments, so $160,000 by now. [n2] Take off the $47,250 that he's paid, [n3] and he's [n3b] $112,750 behind. [n4] That's less than $120,750, so that's what [n4b] he pays. [ye] Here's the whole year. [o1] In April, [o2] in June, [o3] and in September, he paid a lot less than $40,000. [o4] In December, he paid all of that back. [o0] It's $160,000 either way. [ca] So what did he gain? Time. The tax was [p0] only put off. [p1] Here's how much less he had paid [p1b] after each payment. [p2] After April, it was $29,500. [p3] After June, $59,000. [p4] And after September, it was $72,750. [p7] That's just when Grizzly needed [p7b] the cash to make all those skis. [p5] By December, he was even. [p6] And this year's tax is $189,000, so the last $29,000 [p6b] goes in with the return.

## What it costs to be late (penalty)

```screen
# The penalty works __@q0 like interest__
timeline 8..13 pad=120 w=380
- @q1 9 September 15 ;; $20,000 short
- @q2 12 December 15 ;; Pays the $20,000
- @q3 span green 9..12 __@q3b 91 days__
list plain
- @q4 The rate is the federal short-term rate, __@q4b plus 3 points__
- @q5 So if that rate is 4%, use __@q5b* 7%__
eq @q6 $20,000 | @q6b × 7% | @q6c × 91 ÷ 365 | @q7 = ((@q7b $349))
--- @st
# It starts and stops __@r0 on set dates__
[left 38]
image missed-date 1:1 w=460
[right]
list plain
- @r1 It starts when __@r1b that payment was due__
- @r2 It stops when it's paid, or when __@r2b the return is due__
- @r3 No penalty if the year's tax is __@r3b* under $500__
```

What if Hank gets one wrong? [q1] Say that in September, he pays $20,000 too little. [q2] He finds the mistake in December, and pays it on the 15th. [q3] So it was late for [q3b] 91 days. The penalty works [q0] like interest. [q4] The rate is the federal short-term rate, [q4b] plus 3 points. [q5] So if that rate is 4%, you use [q5b] 7%. [q6] Take the $20,000 that was missing, [q6b] times 7%, [q6c] for 91 days out of 365. [q7] It's about [q7b] $349. [st] The clock runs between two [r0] set dates. [r1] It starts when [r1b] that payment was due. [r2] It stops when he pays, or when [r2b] the return is due, whichever comes first. So the sooner he catches up, the less it costs. [r3] And if the whole year's tax is [r3b] under $500, there's no penalty at all.

## If the corporation is large (large)

```screen
# A large corporation gets __@s0 one low payment__
[left 38]
image head-office-not-included 1:1 w=460
[right]
big @s1 Say that Grizzly Inc. made __@s1b $1,200,000__ in 2024
list plain
- @s2 That's $1,000,000 or more, in __@s2b the last 3 years__
- @s3 So it can use last year's tax __@s3b* only for April__
--- @lt
# June makes up __@u0 for April__
table A large corporation | How | Payment
- @u1 April | A quarter of last year's tax | @u1b $40,000
- @u2 June | $47,250 + __@u2b* $7,250__ | @u2c $54,500
- @u3 September | A quarter of this year's tax | $47,250
- @u4 December | A quarter of this year's tax | $47,250
- (total) @u5 All of this year's tax | | ((@u5b=black $189,000))
--- @lf
# It can still __@u6b follow its income__
[left 38]
image trend 1:1 w=440
[right]
list plain
- @u6 On each date, it pays __@u6c the smaller amount__
- @u7 But it catches up with __@u7b* these bigger payments__
```

Now let's change one fact. [s1] Say that Grizzly made [s1b] $1.2 million back in 2024. [s2] That's $1 million or more in one of [s2b] the last three years, so now it's a large corporation. One good year is enough. [s3] It can use last year's tax [s3b] only for April. So it gets [s0] one low payment, and that's it. [lt] [u1] April is still [u1b] $40,000. [u2] June is a quarter of this year's tax, $47,250, and it also [u0] makes up for April. April was [u2b] $7,250 too low, [u2c] so June is $54,500. [u3] September is $47,250, [u4] and so is December. [u5] Add them up, and it's [u5b] $189,000. That's all of this year's tax, not last year's. [lf] A large corporation can still [u6b] follow its income, too. [u6] On each date, it pays [u6c] the smaller amount, just like Hank. [u7] But when it has to catch up, it catches up with [u7b] these bigger payments.

## Two other sets of months (months)

```screen
# A company may choose __@o9 other months__
table Months of income to use | April | June | September | December
- @w1 The standard set | 3 | 3 | 6 | 9
- @w2 The first choice | @w2b 2 | @w2b 4 | @w2b 7 | @w2b 10
- @w3 The second choice | @w3b 3 | @w3b 5 | @w3b __@w3c* 8__ | @w3b 11
list plain
- @w4 It chooses __@w4b before the first payment is due__
- @w5 And it keeps that set __@w5b* for the whole year__
--- @wh
# Pick the set that __@wh0 fits the business__
[left 38]
image wanda 1:1 w=460
[right]
big @v1 A tax firm earns most of its income __@v1b by April__
table For September | So far | A year
- @v2 6 months | $300,000 | @v2b $600,000
- @v3 8 months | $320,000 | @v3b ((@v3c $480,000))
text @v4 With 8 months, __@v4b* the quiet summer counts, too__
```

Grizzly used the standard months. But a company may choose [o9] other months. [w1] The standard set is 3, 3, 6, and 9. [w2] The first choice is [w2b] 2, 4, 7, and 10. [w3] And the second is [w3b] 3, 5, [w3c] 8, and 11. [w4] The company has to choose [w4b] before its first payment is due, [w5] and it keeps that set [w5b] for the whole year. Why would it want another one? [wh] So that the months [wh0] fit the business. [v1] Think of a firm that prepares tax returns. It earns most of its income [v1b] by April. [v2] After six months, it has made $300,000, and the method says that [v2b] a whole year would be $600,000. But the summer is quiet. [v3] After eight months, it has made only $320,000. [v3b] So now a whole year looks like [v3c] $480,000. [v4] Those eight months count [v4b] the quiet summer, too, so its payment in September is smaller.

## All of it on one screen (recap)

```screen
# The months, the multiplier, __@z0 and the share__
table Payment | Income to use | For a whole year | Share of the tax
- @x1 April | First 3 months | × 12 ÷ 3 | @x1b 25%
- @x2 June | __@x2c=yellow* First 3 months__ | × 12 ÷ 3 | @x2b 50%
- @x3 September | First 6 months | × 12 ÷ 6 | @x3b 75%
- @x4 December | First 9 months | × 12 ÷ 9 | @x4b 100%
--- @ru
# Three things to __@y0 remember__
recap
- @y1 :calendar: Each date | @y1b Subtract __@y1c* what was already paid__
- @y2 :scale: Then compare | @y2b Pay the smaller: this, or __@y2c* catching up with the regular way__
- @y3 :building: A large corporation | @y3b Last year's tax __@y3c* only for the first payment__
```

Here are the months, the multiplier, [z0] and the share. [x1] April uses three months, so times 12, divided by 3, [x1b] and then a quarter of the tax. [x2] June uses [x2c] the same three months, [x2b] but half of the tax. [x3] September uses six months, so you divide by 6, [x3b] and take three quarters. [x4] December uses nine months, so you divide by 9, [x4b] and take all of it. [ru] And three things to [y0] remember. [y1] On each date, subtract [y1b] [y1c] what was already paid. [y2] Then compare. [y2b] Pay this amount, or [y2c] catch up with the regular way, whichever is smaller. [y3] And a large corporation [y3b] gets to use last year's tax [y3c] only for the first payment.

## Where to go next (outro)

[links] So when a client's income comes late, ask how much there really was on each date. [next] In the next video, a father sells some of his shares back to the company. He thinks it's a sale. But his daughter owns shares, too, and that could turn the whole thing into a dividend. [date] See you in a minute, or see you tomorrow.
