---
number: 11.10
title: The corporation's tax, // credits, and payments
subtitle: From taxable income to what is still owed
bear: calculator
voice: Rob
spoken: shine
strip: Tax | Foreign credit | Business credits | Payments
links: C Corporation: the chapter, its practice questions, and a simulation
---

## Three steps from income to a check (hook)

```screen
# From taxable income __@ti1 to a check__
cards h=230
- @a ![tax-return] __@a+0.2 The tax__ ;; 21% of taxable income
- @b ![coins] __@b+0.2 The credits__ ;; They come off the tax
- @c ![calendar] __@c+0.2 The payments__ ;; Sent during the year
--- @n0
# What is 21% of __@ti2 NVIDIA's income__?
logo nvidia
[left 38]
image graphics-card 1:1 w=500
[right]
table Fiscal 2026 | Amount
- @n1 Income before tax | ((@n1b=black $141.5 billion))
- @n2 21% of it | ((@n2b $29.7 billion))
--- @d0
# Its tax was only __@ti3 $21.4 billion__
logo nvidia
cap In billions
bridge h=370 min=0 $
- @d0 (start) 21% of income | 29.7
- @d1 Tax credits | ((@d1b+0.3 -1.9))
- @d2 Foreign customers | ((@d2b+0.3=black -4.2))
- @d3 Other items | -2.2
- @d4 (total) Tax expense | 21.4
small Tax expense on its books, not its tax return. NVIDIA, Form 10-K for fiscal 2026
```

You have a corporation's taxable income. This video goes from there [ti1] to the check that it writes, in three steps. [a] First the tax, at one flat rate. [b] Then the credits, which come off the tax. [c] And then the payments, because most of the money was already sent during the year. [n0] Take {NVIDIA|en-VID-ee-uh}, the chip company. [n1] In its fiscal year 2026, [ti2] its income was [n1b] $141.5 billion before tax. [n2] A corporation pays 21%, and 21% of that is [n2b] $29.7 billion. [d0] But the tax expense on its books was less than that. [d1] Tax credits took off [d1b] $1.9 billion. [d2] A lower rate on income from foreign customers took off [d2b] $4.2 billion, and that rule is outside this video. [d3] With some other items, [d4] the tax was [ti3] $21.4 billion. [title] In this video, we'll figure [tax] one company's tax, and take off [foreign] its credit for foreign tax, and [research limit] its credit for research. We'll see [pay] what it pays during the year, [due] and what's still owed. Then come [large] large corporations, [special] and three special taxes.

## One rate, and what a credit does (tax)

```screen
strip 1
strip done 1 @t2 $210,000
# Moon Bear Inc. builds __@ti1 robots__
[left 38]
image berry-robot 1:1 w=500
[right]
big @t1 They pick __@t1b strawberries__
table For 2026 | Amount
- @t3 Taxable income | $1,000,000
- @t2 Tax, at 21% | ((@t2b $210,000))
list plain
- @t4 One __@t4b* flat rate__, with no brackets
--- @c0
# A credit is worth more __@ti2 than a deduction__
strip 1
cap @c0 What $10,000 takes off the tax
columns h=320 $
- @c1 gray As a deduction | ((@c1b=black 2100))
- @c2 green As a credit | ((@c2b 10000))
text @c3 A credit comes off __@c3b* the tax itself__
```

This is Moon Bear Inc. [ti1] It builds robots, and [t1] these robots pick [t1b] strawberries. [t3] In 2026, its taxable income is exactly $1 million. [t2] So its tax is 21% of that, [t2b] $210,000. [t4] That's one [t4b] flat rate for every corporation, with no brackets. [c0] Now the credits. Why does everybody want a credit [ti2] more than a deduction? [c1] Well, a $10,000 deduction comes off the income, so it saves 21% of that, [c1b] $2,100. [c2] A $10,000 credit saves [c2b] all $10,000, [c3] because it comes off [c3b] the tax itself, dollar for dollar.

## Tax it already paid abroad (foreign)

```screen
strip 2
# Some of its robots work __@ti1 in another country__
[left 38]
image berry-field 1:1 w=500
[right]
table From the other country | 2026
- @f1 Taxable income | ((@f1b=black $300,000))
- @f2 Income tax paid there | ((@f2b $75,000))
--- @tw
# The same $300,000 is __@ti5=yellow taxed twice__
strip 2
buckets h=220
- @f4 ![globe] The other country
  - @f4+0.4 Tax there: __@f4b $75,000__
- @f3 ![government] The United States
  - @f3+0.4 21% of $300,000: __@f3b $63,000__
text @f5 The __@f5b* foreign tax credit__ is there to stop that
--- @g0
# The credit stops at __@ti2 the U.S. tax on that income__
strip 2
stack max=210000 U.S. tax before credits: __@g1 $210,000__
- @g2 green 63000 __@g2b $63,000__ ;; On its foreign // income: 30%
- @g3 gray 147000 $147,000 ;; On its income from the U.S.: 70%
eq @g4 $210,000 | @g4 × $300,000 | @g4+0.6 ÷ $1,000,000 | @g5 **= $63,000**
--- @h0
# So $12,000 of it __@ti3=yellow does not fit__ this year
strip 2
strip done 2 @h2 -$63,000
stack max=75000 Foreign tax that it paid: __@h1 $75,000__
- @h2 green 63000 __@h2b $63,000__ ;; The credit for 2026
- @h3 (hatch) 12000 __@h3b $12,000__ ;; Extra
--- @h4
# The extra goes __@h4b back__, and then __@h4c forward__
strip 2
timeline 2025..2037 pad=0
- @h4 year gray 2025..2026 2025
- @h4 year gray 2026..2027 2026
- @h4 year gray 2027..2037 2027 to 2036
- @h4b span gray 2025..2026 1 year
- @h4c span green 2027..2037 Up to 10 years
text @h6 It can be used in a year __@h6b* with room under the limit__
--- @h5
# Each __@h5b kind of income__ has its own limit
strip 2
buckets h=220
- @h7 ![coins] Passive income
  - @h7+0.4 Such as interest
- @h8 ![berry-robot] Business income
  - @h8+0.4 What the robots earn
text @h9 Extra tax on one kind __@h9b=yellow* cannot use the other's limit__
--- @i0
# It could __@ti4 deduct the foreign tax__ instead
strip 2
table $75,000 of foreign tax | Takes off
- @i1 As a deduction: 21% of it | ((@i1b=black $15,750))
- @i2 As a credit, up to the limit | ((@i2b $63,000))
text @i3 A corporation can choose, and the credit __@i3b* usually wins__
```

[f1] Some of those robots work [ti1] on strawberry farms in another country, and they earn [f1b] $300,000 of the million. [f2] Moon Bear paid income tax there, too, [f2b] $75,000. [tw] But now look at that $300,000. [f4] The other country [f4b] taxes it, [f3] and so does the United States, at [f3b] 21%. So the same income is [ti5] taxed twice. [f5] The [f5b] foreign tax credit is there to stop that. [g0] But it has a limit. It can't be more than [ti2] the U.S. tax on that foreign income. [g1] Moon Bear's U.S. tax is $210,000. [g4] Multiply it by the foreign part, $300,000 over a million. [g2] [g5] That's [g2b] $63,000. [g3] The rest of the tax is on its income from the U.S. [h0] [h1] So Moon Bear paid $75,000 abroad, [h2] and it gets a credit of [h2b] $63,000. [h3] The other [h3b] $12,000 [ti3] doesn't fit. [h4] But that isn't lost. It can go [h4b] back one year, to 2025, and then [h4c] forward, for up to 10 years. [h6] It's used in a year that has [h6b] room for it. [h5] And there's a limit for each [h5b] kind of income: [h7] passive income, such as interest, [h8] and business income, like Moon Bear's. [h9] So extra tax on one kind [h9b] can't use the other's limit. [i0] Could Moon Bear just [ti4] deduct the foreign tax instead? It could. [i1] But a deduction would save only [i1b] $15,750, [i2] and the credit saves [i2b] $63,000. [i3] So the credit [i3b] usually wins.

## A credit for research (research)

```screen
strip 3
# The next robot will be __@ti1 gentler__
[left 38]
image robot-test 1:1 w=500
[right]
big @r0 The research credit is // for __@r0b* work done in the U.S.__
list plain
- @r1 The __@r1b wages__ of the people who do it
- @r2 The supplies that they use up
- @r3 Part of __@r3b what contractors charge__
--- @s0
# How does 2026 __@ti2 compare with before__?
strip 3
cap Research spending, for the __@s0b alternative simplified credit__
columns h=350 $
- @s1 gray 2023 | 180000
- @s1+0.3 gray 2024 | 200000
- @s1+0.6 gray 2025 | 220000
- @s2 green 2026 | ((@s2b 400000))
--- @av
# Half of the average is __@ti4 the base__
strip 3
stack max=200000 The average of 2023, 2024, and 2025: __@s3 $200,000__
- @s4 green 100000 __@s4b $100,000__ ;; The base
- @s4+0.4 (hatch) 100000 $100,000 ;; Left out
text @s5 Only spending __@s5b* above the base__ earns a credit
--- @u0
# The credit is __@ti3 14% of the part above the base__
strip 3
stack max=400000 Research in 2026: __@u1 $400,000__
- @u2 gray 100000 $100,000 ;; The base
- @u3 green 300000 __@u3b $300,000__ ;; Above the base
eq @u4 $300,000 | @u4+0.4 × 14% | @u5 **= $42,000**
--- @u6
# No research in __@u6b=yellow one of the three years__?
strip 3
cap Research spending, if 2023 had none
columns h=290 $
- @u7 gray 2023 | 0
- @u7 gray 2024 | 200000
- @u7 gray 2025 | 220000
- @u8 green 2026 | 400000
eq @u8 $400,000 | @u9 × 6% | @u10 **= $24,000**
```

The next credit is for research. Strawberries are soft, so Moon Bear is working on [ti1] a gentler hand. [r0] The credit is for research that's [r0b] done in the United States, [r1] and it's mainly for [r1b] wages, [r2] supplies, [r3] and [r3b] part of what contractors charge. [s0] Most corporations use [s0b] the alternative simplified credit. It compares this year [ti2] with the three years before. [s1] Moon Bear spent $180,000, then $200,000, then $220,000. [s2] And in 2026, it spent [s2b] $400,000. [av] Take the average of the three earlier years, [s3] $200,000, [s4] and cut it in half. [s4b] That's $100,000, and it's called [ti4] the base. [s5] Only spending [s5b] above the base earns a credit. [u0] [u1] So take this year's $400,000. [u2] [u3] The part above the base is [u3b] $300,000, [u4] and the credit is [ti3] 14% of that. [u5] That's $42,000. [u6] And what if [u6b] one of those three years [u7] had no research at all? [u8] Then there's no base. The credit is [u9] 6% of all of this year's spending, [u10] $24,000.

## One limit for all business credits (limit)

```screen
strip 3
# Five credits, and more, __@ti1 share one limit__
cards h=165
- @k1 ![lab] Research
- @k2 ![contract] Work opportunity ;; For some new hires
- @k3 ![apartments] Low-income housing
- @k4 ![childcare] Child care ;; For its employees
- @k5 ![family] Paid family leave
--- @l0
# How much business credit __@ti2 fits this year__?
strip 3
table Moon Bear Inc., 2026 | Amount
- @l1 Tax after the foreign credit | ((@l1b=black $147,000))
- @l2 The part above $25,000 | $122,000
- @l3 25% __@l3b=yellow of that part__ | (30,500)
- (total) @l4! The most it can use | $116,500
--- @kp
# So __@ti4=yellow $30,500 of tax__ has to stay
strip 3
stack max=147000 Tax after the foreign credit: $147,000
- @l6 green 116500 __@l6b $116,500__ ;; Business credits can take this off
- @l7 (hatch) 30500 $30,500 ;; This has to stay
text @l5 Moon Bear Inc. has __@l5b* $42,000__, so all of it fits
--- @m0
# What if the credits __@ti3 were $130,000__?
strip 3
strip done 3 @l5 -$42,000
stack max=130000 Business credits, in that case: $130,000
- @m2 green 116500 __@m2b $116,500__ ;; Used in 2026
- @m3 (hatch) 13500 __@m3b $13,500__ ;; Extra
--- @m4
# Two credits, __@m6 two different times__
strip 3
table What does not fit | Back | Forward
- @m4 Business credits | @m4 1 year | @m4b __@m4b+0.2* 20 years__
- @m5 Foreign tax credit | @m5 1 year | @m5b __@m5b+0.2 10 years__
```

[k1] Research is one of many credits for a business. [k2] There's one for some new hires, [k3] one for low-income housing, [k4] one for child care, [k5] and one for paid family leave. Together, they're the general business credit, and they [ti1] share one limit. [l0] So how much business credit [ti2] fits this year? [l1] Start with the tax after the foreign credit, [l1b] $147,000. [l2] The part above $25,000 is $122,000. [l3] Take 25% [l3b] of that part, not of the whole tax. That's $30,500. [l4] Subtract it, and that leaves $116,500. [kp] [l6] So business credits can take off up to [l6b] $116,500 of the tax, [l7] and [ti4] $30,500 has to stay. [l5] Moon Bear has only [l5b] $42,000, so all of it fits. [m0] But what if its business credits [ti3] were $130,000? [m2] It could use [m2b] $116,500, [m3] and [m3b] $13,500 would be extra. [m4] That goes back one year, and then forward [m4b] up to 20. [m5] The foreign credit goes back one year, too, but forward only [m5b] 10. [m6] So don't mix up the two.

## Four payments during the year (pay)

```screen
# The IRS does __@ti4=yellow not wait for the return__
strip 4
[left 38]
image hourglass 1:1 w=480
[right]
eq @o1 $210,000 | @o2 - $63,000 | @o3 - $42,000 | @o4 **= $105,000**
text @p5 A corporation that expects to owe // __@p5b* $500 or more__ pays during the year
--- @p0
# The four payments have __@ti1 four due dates__
strip 4
timeline -10..365 pad=60
- @p0 year gray 0..365 2026
- @p1 105 April 15 ;; Month 4
- @p2 166 June 15 ;; Month 6
- @p3 258 September 15 ;; Month 9
- @p4 349 December 15 ;; Month 12
text @p6 Month 4, 6, 9, and 12 of __@p6b* its own tax year__
--- @q0
# How big is __@ti2 each payment__?
strip 4
[left 38]
image four-envelopes 1:1 w=480
[right]
table Tax after credits | Amount
- @q1 For 2026 | $105,000
- @q2 For 2025 | ((@q2b $88,000))
text @q3 25% of __@q3b* the lower one__
eq @q4 $88,000 | @q4+0.4 ÷ 4 | @q5 **= $22,000**
--- @q6
# When does __@q7 last year's tax__ work?
strip 4
[left 38]
image tax-return 1:1 w=460
[right]
list plain
- @q8 The year was __@q8b* a full 12 months__
- @q9 There was __@q9b* some tax__
text @q10 If not, only __@q10b=yellow this year's tax__ counts
--- @w0
# A corporation is __@ti3=yellow not a person__
strip 4
table To have no penalty, pay | A corporation | A person
- @w1 Of this year's tax | @w1 ((@w1b 100%)) | @w2 ((@w2b=black 90%))
- @w3 Or of last year's tax | @w3 ((@w3b 100%)) | @w4 100% or 110%
- @w5 The last payment is due | @w5 __@w5b December 15__ | @w6 __@w6b=yellow January 15__
```

[o1] So Moon Bear's tax is $210,000, [o2] less $63,000, [o3] and less $42,000. [o4] That's $105,000. But the IRS doesn't [ti4] wait for the return. [p5] A corporation that expects to owe [p5b] $500 or more has to pay during the year. [p0] For a calendar year, there are [ti1] four due dates: [p1] April 15, [p2] June 15, [p3] September 15, [p4] and December 15. [p6] That's the fourth, sixth, ninth, and twelfth month of [p6b] its tax year. [q0] And how much does it send? [ti2] Each payment is 25% of the lower of two numbers. [q1] One is all of this year's tax, $105,000. [q2] The other is all of last year's, and in 2025 Moon Bear's tax was [q2b] $88,000. [q3] That's [q3b] lower. [q4] So divide it by four, [q5] and each payment is $22,000. [q6] But [q7] last year's tax works only [q8] if that year was [q8b] a full 12 months, [q9] and if there was [q9b] some tax. [q10] A new company, for example, has to use [q10b] this year's. [w0] Be careful here, because the rules for [ti3] a person are different. [w1] A corporation needs [w1b] 100% of this year's tax. [w2] A person needs only [w2b] 90%. [w3] Of last year's tax, a corporation needs [w3b] 100%. [w4] A person with a high income needs 110. [w5] And a corporation's last payment is in [w5b] December. [w6] A person's is in [w6b] January.

## What is still owed (due)

```screen
strip 4
strip done 4 @b4 -$88,000
# How much goes __@ti1 with the return__?
bridge h=370 min=0 max=210000 $
- @b1 (start) Tax | ((@b1+0.4=black 210000))
- @b2 Foreign credit | -63000
- @b3 Research credit | -42000
- @b4 Four payments | -88000
- @b5! (total) Still owed | ((@b5+0.5 17000))
text @b6 Due __@b6b* April 15, 2027__ with Form 1120, and there is __@b7b no penalty__
--- @f7
# Need more time __@ti3 to file__?
strip 4
[left 38]
image calendar 1:1 w=440
[right]
big @f7a __@f7b* Form 7004__: automatic // 6-month extension
list plain
- @f7c Extends the time __@f7d* to file__ Form 1120
- @f7e Does __@f7f=yellow* not__ extend the time to pay
--- @e0
# Pay more, and __@ti2 some comes back__
strip 4
[left 38]
image check 1:1 w=460
[right]
table If each payment was $30,000 | Amount
- @e1 Tax after credits | $105,000
- @e2 Four payments | ((@e2b=black (120,000)))
- (total) @e3 Refund | ($15,000)
text @e4 The credits __@e4b* do not change__, only the payments
```

Now put it all in one line. [b1] The tax is $210,000. [b2] The foreign credit takes off $63,000, [b3] and the research credit takes off $42,000. [b4] The four payments add up to $88,000. [b5] And $17,000 is still owed. [b6] It goes in [ti1] with the return, Form 1120, by [b6b] April 15, 2027. And there's [b7b] no penalty, because Moon Bear paid enough during the year. [f7] Need more time [ti3] to file? [f7a] [f7b] Form 7004 gives an automatic 6-month extension [f7c] [f7d] to file Form 1120, [f7e] but it does [f7f] not extend the time to pay. [e0] Now suppose that Moon Bear had paid $30,000 each time. [e1] The tax after credits is the same $105,000. [e2] But it already sent [e2b] $120,000, [e3] so $15,000 [ti2] comes back. [e4] The credits [e4b] don't change. It just paid too early.

## When a corporation counts as large (large)

```screen
strip off
# Teddy Inc. is __@ti1 a large corporation__
[left 38]
image chair-factory 1:1 w=500
[right]
big @y1 Teddy Inc. makes __@y1b garden chairs__
table Teddy Inc. | 2024
- @y2 Taxable income | ((@y2b=black $1,300,000))
text @y5 Large: __@y5b* $1 million or more__ of // taxable income in any of // the three years before
--- @y0
# What is __@y6 a quarter__ of each year's tax?
table Teddy Inc. | Its tax | A quarter of it
- @y3 2025 | $200,000 | @y3b ((@y3b+0.2=black $50,000))
- @y4 2026 | $280,000 | @y4b ((@y4b+0.2 $70,000))
text @y7 Teddy Inc. would like to pay __@y7b the lower one__
--- @x0
# Last year's tax works __@ti2=yellow only for the first payment__
cap What Teddy Inc. pays for 2026
columns h=340 $
- @x1 gray April | ((@x1b=black 50000))
- @x5! green June | ((@x5b+0.3 90000))
- @x4 gray September | 70000
- @x4 gray December | 70000
text @x3 June is $70,000, and __@x3b* the $20,000 it saved in April__
--- @pi
# Is Moon Bear Inc. __@ti3 a large corporation__?
[left 38]
image berry-robot 1:1 w=500
[right]
table It pays for | Large?
- @j1 2026 | @j1b! __@j1b+0.2 No__
- @j2 2027 | @j2b! __@j2b+0.2=yellow* Yes__
list plain
- @j3 Before 2026, it __@j3b never reached $1 million__
- @j4 In 2026, it has __@j4b exactly $1 million__
```

Now, a different company. [y1] Teddy Inc. makes [y1b] garden chairs, [y2] and in 2024, it had [y2b] $1.3 million of taxable income. [y5] With [y5b] $1 million or more in any of the three years before, it's [ti1] a large corporation in 2026. [y0] Now take [y6] a quarter of each tax. [y3] For 2025, the tax was $200,000, so that's [y3b] $50,000. [y4] For 2026, it will be $280,000, so that's [y4b] $70,000. [y7] Teddy would like to pay [y7b] the lower one. [x0] But a large corporation can use last year's tax [ti2] only for the first payment. [x1] So in April, it pays [x1b] $50,000. [x4] After that, it's $70,000. [x3] But in June, it also pays [x3b] the $20,000 that it saved in April. [x5] So June is [x5b] $90,000. [pi] And is Moon Bear [ti3] a large corporation? [j1] In 2026, [j1b] no. [j3] Before that, it [j3b] never reached $1 million. [j4] But in 2026 it has [j4b] exactly $1 million, [j2] so in 2027, [j2b] it's a large one.

## Three taxes for special cases (special)

```screen
# One tax is only __@ti1 for the very largest__
[left 38]
image office 1:1 w=480
[right]
big @z1 The corporate alternative // minimum tax (AMT) is __@z1b 15%__
list plain
- @z1c Average income __@z1d* above $1 billion__ // on the financial statements
- @z4 An ordinary corporation __@z4b can forget it__
--- @pn
# Two more are __@ti3=yellow penalty taxes__
table The tax | Rate | On what
- @z2 Accumulated // earnings tax | @z2b ((@z2b+0.2 20%)) | @z2c Earnings kept __@z2d with no business need__
- @z3 Personal holding // company tax | @z3b ((@z3b+0.2 20%)) | @z3c __@z3d Passive income__ kept by a company // with a few owners
--- @v0
# Both are there __@ti2 to stop one plan__
[left 38]
image cash-chest 1:1 w=500
[right]
list plain
- @v1 A dividend is __@v1b taxed to the owners__
- @v2 So a few owners __@v2b=yellow leave the money inside__
- @v3 For the exam, __@v3b* know what each one is for__
```

Last, there are three taxes that most corporations never see. One is [ti1] for the very largest. [z1] The corporate alternative minimum tax is [z1b] 15%, [z1c] and it's only for companies with average income [z1d] above $1 billion on their financial statements. [z4] If a question has an ordinary corporation, [z4b] forget about it. [pn] The other two are more like [ti3] penalties. [z2] The accumulated earnings tax is [z2b] 20%, [z2c] on earnings that a corporation keeps [z2d] with no real business need. [z3] And the personal holding company tax is [z3b] 20%, [z3c] on [z3d] passive income, like interest, that a company with just a few owners doesn't pay out. [v0] Both are there [ti2] to stop one plan. [v1] If a corporation pays a dividend, [v1b] its owners pay tax on it. [v2] So some owners would rather [v2b] leave the money inside. [v3] You don't have to compute these two for the exam. Just [v3b] know what each one is for.

## From income to a check, on one screen (recap)

```screen
# The whole way __@ti1 from income to a check__
recap
- @k1 :percent: The tax | Taxable income __@k1b* times 21%__
- @k2 :globe: Foreign tax credit | Up to __@k2b* the U.S. tax on that income__
- @k3 :flask-conical: Research credit | __@k3b* 14%__ of the part above half the average
- @k4 :umbrella: All business credits | The tax, less __@k4b* 25% of the part above $25,000__
- @k5 :calendar-days: Payments | Four, each __@k5b* 25% of the lower tax__
- @k6 :building-2: A large corporation | Last year's tax __@k6b=yellow* only in April__
```

So here's [ti1] the whole way. [k1] Take taxable income [k1b] times 21%. [k2] Take off the foreign tax credit, up to [k2b] the U.S. tax on that foreign income. [k3] The research credit is [k3b] 14% of the part above the base, which is half of the three-year average. [k4] All the business credits together can't be more than the tax, less [k4b] 25% of the part above $25,000. [k5] Then come four payments, each [k5b] 25% of this year's tax or last year's, whichever is lower. [k6] And a large corporation can use last year's [k6b] only for the first one.

## Where to go next (outro)

And whatever is left goes in with the return, or comes back. [links] The full chapter is free on cpabear.com, along with practice questions, and a simulation that goes from taxable income to the balance due. [next] In the next video, we'll leave corporations for partnerships, and see what happens when a partner puts in property. [date] See you there.
