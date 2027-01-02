---
number: 10.6
title: Review a draft // Form 1040
subtitle: Trace each line back to its paper
bear: textbook
voice: Reece
spoken: shine
links: How to Review Form 1040: the chapter, its practice questions, and a simulation
---

## Trace every number back to a paper (hook)

```screen
# To review a return, __@ti1 trace every number__
[left 38]
image magnifier 1:1 w=480
[right]
list plain
- @h1 Which __@h1b* paper__ did it come from?
- @h2 Is it from __@h2b* the right box__?
- @h3 Is there something // that __@h3b* the paper does not say__?
--- @irs
# Where does the IRS find __@ti2 math errors__?
text @ntc About __@ntc2 952,000 notices__ in fiscal year 2025
columns h=270 %
- (legend) gray Share of about 1.2 million errors on 2024 returns
- @i1 Income and // taxable income | ((@i1b=black 26%))
- @i2 Figuring // the tax | ((@i2b=black 24%))
- @i3 Child // tax credit | ((@i3b=black 10%))
- @i4 Standard or // itemized deduction | ((@i4b=black 9%))
small IRS Data Book, 2025, Table 3-9
--- @mat
# A wrong box is __@ti3 a different kind of mistake__
buckets h=220
- @m1 ![tax-return] The return
  - @m1b Wages, from __@m1c=yellow the wrong box__
- @m2 ![w2] The IRS's copy of the form
  - @m2b Wages, from __@m2c the right box__
text @m3 The IRS __@m3b* matches__ one with the other
```

To review a tax return, you [ti1] trace every number on it back to a paper. [h1] Which [h1b] paper did it come from? [h2] Is it from [h2b] the right box? [h3] And is there something that [h3b] the paper doesn't say? The IRS looks for mistakes, too. [irs] In fiscal year 2025, [ntc] it sent about [ntc2] 952,000 notices about [ti2] math errors on 2024 returns. That's its name for mistakes that it can fix without an audit. [i1] The largest group, [i1b] 26%, was in income. [i2] Then came figuring the tax, at [i2b] 24%, [i3] [i3b] the child tax credit, [i4] [i4b] and the standard or itemized deduction. [mat] But today's draft starts with [ti3] a different kind of mistake. The math is fine, [m1] [m1b] but the wages are from [m1c] the wrong box. [m2] [m2b] The IRS has its own copy of each form, with [m2c] the right box, [m3] and it finds those by [m3b] matching. You want to find them first. [title] In this video, we'll review one draft from top to bottom. We'll see [papers] the return and its papers, and [plan] which line to start with. Then we'll check [wages interest dividends gain] the income, one paper at a time, and work out [agi deductions] the totals. At the end, we'll see [mismatch] what to do when the paper itself is wrong.

## A draft, and a folder of papers (papers)

```screen
# __@ti1 Freya__ needs her return checked
[left 40]
image ferelith 1:1 w=520 | @fe Freya
[right]
list plain
- @f1 Single, with __@f1b no dependents__
- @f2 She works for __@f2b Grizzly Inc.__
- @f3 Her 2026 return is drafted, // and __@f3b* you review it__
--- @dr
# Here is __@ti2 the income on the draft__
doc Form 1040, draft ;; Freya, 2026
- @d1 Line 1a, wages | ((@d1b=black $100,000))
- @d2 Line 2b, taxable interest | ((@d2b=black 1,500))
- @d3 Line 3b, ordinary dividends | ((@d3b=black 3,400))
- @d4 Line 7a, capital gain | ((@d4b=black 11,500))
- (total) @d5 Adjusted gross income (AGI) | ((@d5b $116,400))
text @d6 It adds up, but the four amounts __@d6b=yellow are all wrong__
--- @ex
# What do you __@ti3 check it against__?
cards h=250
- @e2 ![w2] __@e2b The forms__ ;; A Form W-2, and three // kinds of Form 1099
- @e3 ![notes] __@e3b* Your notes__ ;; What Freya told you, // and __@e3c no form says__
```

[fe] This is [ti1] Freya. [f1] She's single, with [f1b] no dependents, [f2] and she works for [f2b] Grizzly Inc., which makes measuring tools. [f3] Somebody in your office drafted her 2026 return, and [f3b] you review it before it's filed. [dr] Here is [ti2] the income. [d1] The draft has [d1b] $100,000 of wages, [d2] [d2b] $1,500 of interest, [d3] [d3b] $3,400 of dividends, [d4] and a capital gain of [d4b] $11,500. [d5] So her adjusted gross income, or AGI, is [d5b] $116,400. [d6] It adds up. But the four amounts above it [d6b] are all wrong, and you can't see that on the draft. [ex] You have to check it [ti3] against something. [e2] So you take out [e2b] the forms: a W-2 from her employer, and three kinds of 1099 from her bank and her broker. [e3] And you take out [e3b] your notes. Freya told you things that [e3c] no form says, so read those first.

## Which line do you start with? (plan)

```screen
# Start __@ti1* at the top__, with income
svg h=400
<trail y="258" stops="p1 150, p2 470, p3 790, p4 1110, p5 1430" />
<g data-at="p1"><picture name="w2" x="150" y="210" width="200" height="180" /><text x="150" y="340" text-anchor="middle" hl="p1b">Income</text></g>
<g data-at="p2"><picture name="form" x="470" y="210" width="200" height="180" /><text x="470" y="340" text-anchor="middle" hl="p2b">Adjustments</text></g>
<g data-at="p3"><picture name="scale" x="790" y="210" width="200" height="180" /><text x="790" y="340" text-anchor="middle" hl="p3b">AGI</text></g>
<g data-at="p4"><picture name="receipts" x="1110" y="210" width="200" height="180" /><text x="1110" y="340" text-anchor="middle" hl="p4b">Deductions</text></g>
<g data-at="p5"><picture name="tax-return" x="1430" y="210" width="200" height="180" /><text x="1430" y="340" text-anchor="middle" hl="p5b">Taxable income</text></g>
text @p6 Some deductions __@p6b* depend on AGI__
--- @s0
# For each line, __@ti2 four steps__
list numbers
- @s1 __@s1b Find the amount__ on the draft
- @s2 __@s2b Trace it__ to a form and a box
- @s3 __@s3b Decide what it is__: income, an adjustment, a deduction, or none of these
- @s4 __@s4b* Correct it__, or write down why it was right
```

So which line do you start with? Start [ti1] at the top. [p1] Fix the [p1b] income first, [p2] and then the [p2b] adjustments. [p3] That gives you [p3b] AGI. [p4] Leave the [p4b] deductions for later, [p6] because some of them [p6b] depend on AGI. If you did them first, you'd have to do them twice. [p5] And [p5b] taxable income comes last. [s0] Then, for each line, take [ti2] four steps. [s1] [s1b] Find the amount on the draft. [s2] [s2b] Trace it to a form, and to a box on that form. [s3] [s3b] Decide what it is. It could be income, an adjustment, a deduction, or none of these. [s4] Then [s4b] correct it. And if it was right, write down why.

## Which box has her wages? (wages)

```screen
# The draft has __@ti1 $100,000__ of wages
doc Form W-2 ;; Grizzly Inc.
- @w1 Box 1, wages | ((@w1b 90,000))
- @w1 Boxes 3 and 5, Social Security and Medicare wages | ((@w2b=black 100,000))
- @w1 Box 12, code D | ((@w3b=black 10,000))
- @w1 Box 12, code V | 6,000
- @w1 Box 12, code DD | 8,000
--- @d0
# Why is __@ti2 box 5 higher__?
stack @d0 max=100000 Box 5, her Medicare wages: $100,000
- @d1 green 90000 __@d1b $90,000__ ;; Box 1
- @d2 (hatch) 10000 __@d2b $10,000__ ;; 401(k)
text @d3 Money for a 401(k): Medicare tax now, __@d3b* but no income tax yet__
--- @v0
# What about __@ti3 the two other codes__?
[left 38]
image notes 1:1 w=460
[right]
list plain
- @v1 Code V: pay from a stock option, // __@v1b* already in box 1__
- @v2 Code DD: the cost of her // health coverage, __@v2b not income__
--- @a0
# The draft used __@ti4=yellow the wrong box__
[left 38]
image w2 1:1 w=460
[right]
table Line 1a, wages | Amount
- @a1 The draft, from box 5 | ((@a1b=black $100,000))
- @a2 Correct, from box 1 | ((@a2b $90,000))
```

Let's start with her wages. The draft has [ti1] $100,000. Take her W-2, and look for it. [w1] Box 1 says [w1b] $90,000. The $100,000 is in [w2b] boxes 3 and 5, for Social Security and Medicare. Now look at code D, [w3b] $10,000. That's what she put in her 401(k), a retirement plan at work. [d0] And that's [ti2] why box 5 is higher. [d1] Box 1 is [d1b] $90,000. [d2] Add the [d2b] $10,000, and you have box 5. [d3] She pays Medicare tax on that money now, [d3b] but no income tax yet. [v0] What about [ti3] the two other codes? [v1] Code V is pay from a stock option. It's [v1b] already in box 1, so don't add it again. But remember it, because we'll need it later. [v2] And {code DD|code D D} is the cost of her health coverage, [v2b] which isn't income. [a0] So $100,000 was a real number, from [ti4] the wrong box. [a1] The draft took box 5, [a1b] $100,000. [a2] Line 1a takes box 1, [a2b] $90,000.

## Two lines of interest (interest)

```screen
# One line is __@ti1* already right__
doc Form 1099-INT ;; Kodiak Bank
- @n1 Box 1, interest | ((@n3b=black 2,000))
- @n1 Box 2, early withdrawal penalty | 500
- @n1 Box 8, tax-exempt interest | ((@n1b 600))
text @n4 Line 2a shows $600, __@n2b and it is right__
--- @c0
# The draft took __@ti2=yellow a penalty off__ her interest
[left 38]
image coin-jar 1:1 w=480
[right]
eq @c1 $2,000 | @c1b - $500 | @c2 = ((@c2b=black $1,500))
text @c3 She took savings out __@c3b too early__, // and the bank charged her for it
--- @o0
# It belongs __@ti3* on a line of its own__
buckets h=210
- @o1 ![bank] Line 2b, interest
  - @o1 All of it: ((@o1b $2,000))
- @o2 ![form] Schedule 1, adjustments
  - @o2 The penalty: ((@o2b $500))
text @o3 She can deduct it __@o3b even if she does not itemize__
```

Next, the interest. There are two lines for it. [n1] Box 8 has [n1b] $600 of tax-exempt interest, from a city's bonds. [n4] The draft shows it on line 2a, and doesn't add it to her income. That's [ti1] already right, [n2b] so leave it, and write down why. The other line is taxable interest, from [n3b] box 1. [c0] The bank says [c1] $2,000. The draft took off [ti2] a penalty, [c1b] $500, [c2] and has [c2b] $1,500. [c3] Freya took money out of a certificate of deposit [c3b] too early, and the bank charged her for it. [o0] She can deduct that, but it goes [ti3] on a line of its own. [o1] Line 2b gets all of the interest, [o1b] $2,000, so it agrees with the bank's form. [o2] And the [o2b] $500 is an adjustment on Schedule 1, [o3] so she gets it [o3b] even if she doesn't itemize.

## A dividend that isn't one (dividends)

```screen
# The draft added __@ti1=yellow box 3__ to her dividends
doc Form 1099-DIV ;; Her broker, for a fund
- @b1 Box 1a, ordinary dividends | ((@b1b 3,000))
- @b1 Box 1b, the qualified part of them | ((@b2b=black 2,500))
- @b1 Box 2a, capital gain distributions | 500
- @b1 Box 3, nondividend distributions | ((@b3b=black 400))
eq @b4 $3,000 + $400 = __@b4b=yellow $3,400__
--- @r0
# Box 3 is __@ti2* her own money__, coming back
[left 38]
image money-back 1:1 w=480
[right]
table Her basis in the fund |
- @r1 She paid | ((@r1b=black $5,000))
- @r2 Given back | ((@r2b=black (400)))
- (total) @r3 Basis now | ((@r3b $4,600))
text @r4 It is not income __@r4b until the basis is gone__
text @r5 Line 3b: __@r5b $3,000__
```

Now the dividends. Freya has shares in a fund, and her broker sends one form for it. [b1] Box 1a is [b1b] $3,000. Box 1b is [b2b] the qualified part of that, so you never add it. But the draft added [ti1] box 3, [b3b] $400, a nondividend distribution. [b4] So it has [b4b] $3,400. [r0] That $400 is [ti2] her own money, coming back. It's called a return of capital. [r1] From your notes, she paid [r1b] $5,000 for the fund. That's her basis, the amount that she won't be taxed on. [r2] It gave [r2b] $400 back, [r3] so now her basis is [r3b] $4,600. [r4] It isn't income [r4b] until the basis is all gone. [r5] So line 3b is [r5b] $3,000.

## Taxed as pay, and again as a gain (gain)

```screen
# In November, she __@ti1 sold her shares__
doc Form 1099-B ;; 300 shares of Grizzly Inc.
- @g1 Proceeds | ((@g1b=black 20,000))
- @g1 Cost or other basis | ((@g2b=black 9,000))
eq @g3 $20,000 - $9,000 = __@g3b=yellow $11,000__ of gain?
--- @k0
# She bought them __@ti2 with a stock option__
[left 38]
image option-shares 1:1 w=480
[right]
table 300 shares, in February |
- @k1 Worth $50 each | ((@k1b=black $15,000))
- @k2 She paid $30 each | ((@k2b=black (9,000)))
- (total) @k3 Taxed as pay: code V | ((@k3b $6,000))
--- @j0
# Her basis is __@ti3* what she paid, plus that pay__
stack @j0 max=15000 Her basis: $15,000
- @j1 gray 9000 __@j1b $9,000__ ;; She paid
- @j2 green 6000 __@j2b $6,000__ ;; Already taxed as pay
text @j3 The broker reports __@j3b=yellow only what she paid__
--- @q0
# So the gain is __@ti4 much smaller__
table Line 7a | Draft | Correct
- @q1 Proceeds | $20,000 | $20,000
- @q1 Basis | (9,000) | ((@q2b (15,000)))
- @q6 Gain on the shares | 11,000 | ((@q6b=black 5,000))
- @q3 Capital gain distributions, box 2a | 500 | ((@q3b 500))
- (total) @q4 Capital gain | $11,500 | ((@q4b $5,500))
--- @y9
# Is it __@ti5 short-term or long-term__?
table The $5,500 | How long? | Kind
- @y1 Her shares: $5,000 | @y1b February to November | __@y1c Short-term__
- @y2 From the fund: $500 | @y2b It does not matter | __@y2c* Always long-term__
```

The last income line is her capital gain. [ti1] In November, she sold shares of Grizzly Inc., where she works, [g1] for [g1b] $20,000. The broker shows a basis of [g2b] $9,000. [g3] So is that a gain of [g3b] $11,000? Your notes tell you more. [k0] She got the shares [ti2] with a stock option, a right to buy them at a set price. [k1] In February, they were worth [k1b] $15,000, [k2] and she paid [k2b] $9,000. [k3] The difference was [k3b] $6,000 of pay. That's code V, and it's in her wages. [j0] So her basis is [ti3] what she paid, plus the pay. [j1] That's [j1b] $9,000, [j2] and [j2b] $6,000. [j3] The broker's form has [j3b] only what she paid. If you copy it, she's taxed twice on the same $6,000. [q0] The real gain is [ti4] much smaller. [q1] Take off the right basis, [q2b] $15,000, [q6] and the gain is [q6b] $5,000. [q3] Then add the [q3b] $500 of capital gain distributions from the fund. [q4] Line 7a is [q4b] $5,500. [y9] One more check: is it [ti5] short-term or long-term? That decides which rates she pays. [y1] She had the shares [y1b] from February to November. That's less than a year, so the gain is [y1c] short-term. [y2] A capital gain distribution from a fund [y2b] has a rule of its own. It's [y2c] always long-term.

## Add the lines up again (agi)

```screen
# Now work out __@ti1 her AGI__
table After your corrections | Amount
- @t1 Wages | ((@t1b=black $90,000))
- @t2 Taxable interest | ((@t2b=black 2,000))
- @t3 Ordinary dividends | ((@t3b=black 3,000))
- @t4 Capital gain | ((@t4b=black 5,500))
- @t6 Adjustments: the bank's penalty | ((@t6b (500)))
- (total) @t7 AGI, line 11a | ((@t7b $100,000))
--- @u0
# The draft was __@ti2=yellow $16,400 too high__
bridge h=390 $
- @u1 (start) Draft | ((@u1b=black 116400))
- @u2 Wages | ((@u2b=black -10000))
- @u3 Capital gain | ((@u3b=black -6000))
- @u4 Dividends | ((@u4b=black -400))
- @u5 (total) Correct | ((@u5b 100000))
--- @x0
# Two mistakes __@ti3* hid each other__
table | Draft | Correct
- @x1 Taxable interest | $1,500 | ((@x1b=black $2,000))
- @x2 Adjustments | 0 | ((@x2b=black (500)))
- (total) @x3 In her AGI | ((@x3b $1,500)) | ((@x3c $1,500))
```

Now that every line is right, work out [ti1] her AGI. Add up [t1] the wages, [t1b] $90,000, [t2] the interest, [t2b] $2,000, [t3] the dividends, [t3b] $3,000, [t4] and the gain, [t4b] $5,500. [t6] Then take off [t6b] the $500 penalty, her only adjustment. [t7] So her AGI is [t7b] $100,000. [u0] The draft was [ti2] $16,400 too high. [u1] It started at [u1b] $116,400. [u2] Take off [u2b] $10,000 for the wages, [u3] [u3b] $6,000 for the gain, [u4] and [u4b] $400 for the dividends. [u5] And you have [u5b] the right number. But wasn't the interest wrong, too? [x0] It was, but those two mistakes [ti3] hid each other. [x1] The interest was [x1b] too low by $500, [x2] and the adjustments left out [x2b] the same $500. [x3] So AGI was right about [x3b] [x3c] that part, and two of its lines were still wrong.

## Now the deductions (deductions)

```screen
# The draft used __@ti1=yellow an old limit__
stack @y0 max=14000 State and local taxes: $14,000
- @y3 gray 7000 __@y3b $7,000__ ;; From her pay
- @y4 dark 1500 __@y4b $1,500__ ;; In April
- @y5 green 5500 __@y5b $5,500__ ;; Tax on her home
text @y6 The draft stopped at __@y6b=yellow $10,000__
text @y7 The limit for 2026 is __@y7b* $40,400__, so she can __@y8 deduct it all__
--- @z0
# Two of them __@ti2* need her AGI__
table | She paid | Only above | She can deduct
- @z1 Gifts to charity | ((@z1b=black $3,000)) | @z2 0.5% of AGI: ((@z2b=black $500)) | ((@z3b $2,500))
- @z4 Medical bills | ((@z4b=black 5,000)) | @z5 7.5% of AGI: ((@z5b=black $7,500)) | ((@z6b=black 0))
--- @l0
# So __@ti3 itemize__, and finish
[left 50]
doc Schedule A ;; Line 12e
- @l1 State and local taxes | 14,000
- @l2 Home mortgage interest | ((@l2b=black 9,000))
- @l1 Gifts to charity | 2,500
- (total) @l3 Total | ((@l3b $25,500))
[right]
image receipts 1:1 w=330
text @l4 The standard deduction // would be __@l4b=black $16,100__
--- @m0
# Her taxable income is __@ti4 $74,500__
eq @m0+0.3 AGI of __@m0b $100,000__ | @m0c - $25,500 | @ti4 = ((@ti4+0.6 $74,500))
columns h=290 $
- @m1 gray Draft | ((@m1b=black 94400))
- @m2 green Correct | ((@m2b 74500))
text @m3 The draft was too high by __@m3b* $19,900__
```

Now you can do the deductions. Start with state and local taxes. [y0] [y3] Her W-2 shows [y3b] $7,000 taken from her pay, [y4] and your notes add [y4b] $1,500 that she paid in April, [y5] and [y5b] $5,500 on her home. That's $14,000. [y6] The draft stopped at [y6b] $10,000, which is [ti1] an old limit. [y7] For 2026, the limit is [y7b] $40,400. It's lower for people with a very high income, but Freya can [y8] deduct it all. [z0] The next two [ti2] need her AGI. [z1] She gave [z1b] $3,000 to charity. Starting with 2026, [z2] only the part above 0.5% of AGI counts. That's [z2b] $500, so she can deduct [z3b] $2,500. [z4] Her medical bills are [z4b] $5,000, [z5] and 7.5% of AGI is [z5b] $7,500. So she gets [z6b] nothing for those. [l0] Now finish the deductions. [l1] Put in the taxes and the gifts, [l2] and add [l2b] $9,000 of mortgage interest. [l3] Schedule A comes to [l3b] $25,500. [l4] The standard deduction is [l4b] $16,100, so she should [ti3] itemize. [m0] Start with her AGI, [m0b] $100,000. Take off [m0c] the $25,500, and her taxable income is [ti4] $74,500. [m1] The draft had [m1b] $94,400. [m2] [m2b] [m3] So it was too high by [m3b] $19,900, and she would have paid tax on all of that.

## When the paper is the problem (mismatch)

```screen
# What if __@ti1 the paper is the problem__?
cards h=230
- @k4 ![marked-return] __@k4b The form is wrong__ ;; Ask for // a corrected one
- @k5 ![two-savers] __@k5b It is not all hers__ ;; Show it, // then take it off
- @k6 ![cash] __@k6b There is no form__ ;; __@k6c Report it anyway__
--- @f0
# Somebody else's interest, __@ti2 on her form__
[left 40]
image two-savers 1:1 w=500
[right]
text @f0s She and her father // __@f0t share a savings account__
table Schedule B |
- @f4 __@f4c Interest on the form__ | ((@f4b=black $1,000))
- @f5 Nominee Distribution | ((@f5b=black (600)))
- (total) @f6 Taxed to Freya | ((@f6b $400))
text @f7 She gives him __@f7b a Form 1099__
--- @o9
# Never __@ti3=yellow leave a form off__ the return
[left 38]
image filing-cabinet 1:1 w=460
[right]
list plain
- @o4 The IRS __@o4b has a copy__
- @o5 Report the right amount, // and __@o5b* keep the proof__
```

Freya's forms were all correct. But sometimes, [ti1] the paper is the problem. There are three cases. [k4] First, [k4b] the form is wrong. Then your client asks the payer for a corrected one. [k5] Second, some of the income [k5b] isn't hers. [k6] And third, [k6b] there's no form at all, for cash, for example. It's still income, so [k6c] report it anyway. [f0] Let's look at the second one. [f0s] Say that Freya and her father [f0t] share a savings account, and the bank puts all of the interest [ti2] on her form. [f4] It's [f4b] $1,000, but $600 of it is his. She reports [f4c] the whole amount, [f5] and then takes off [f5b] his $600, as a nominee distribution. [f6] So she's taxed on [f6b] $400, [f7] and she gives him [f7b] a Form 1099 for his part. [o9] What if the bank's form is wrong, and the new one doesn't come in time? You still never [ti3] leave a form off the return, [o4] because the IRS [o4b] has a copy. [o5] Report the right amount, and [o5b] keep the proof in the file.

## Six habits for a review (recap)

```screen
# __@ti1 Six habits__ for the next draft
recap
- @r5 :notebook-text: Read the notes | What the forms __@r5b* do not say__
- @r6 :list-ordered: Work from the top | __@r6b* AGI first__, then the deductions
- @r7 :square-check: Check the box | __@r7b* Box 1__ for wages, never box 5
- @r8 :split: Give each amount its own line | __@r8b* Nothing is netted__
- @r9 :chart-line: Rebuild the basis | __@r9b* Add the pay__ already taxed
- @r10 :search-check: Check every line | __@r10b* A total can hide__ mistakes
```

Here are [ti1] six habits to take with you. [r5] Read the notes, because they have [r5b] what the forms don't. [r6] Work from the top, [r6b] and get AGI right before the deductions. [r7] Check the box, too. Wages come from [r7b] box 1, and never box 5. [r8] Give each amount its own line, [r8b] with nothing netted. [r9] When somebody sells shares from an option, [r9b] add the pay that was already taxed to the basis. [r10] And check every line, [r10b] because a total can hide mistakes.

## Where to go next (outro)

[links] Every number in that draft came from somewhere, and that's what made the mistakes hard to see. So always ask where it came from. [next] In the next video, we'll take a stack of W-2s and 1099s, and match every box to its line on the return.
