---
number: 10.6
title: Simulation: // review a draft Form 1040
subtitle: Trace each line back to its paper
bear: textbook
voice: Rob
spoken: shine
links: This simulation, more like it, and the chapter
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

To review a tax return, you [ti1] trace every number on it back to a paper. [h1] Which [h1b] paper did it come from? [h2] Is it from [h2b] the right box? [h3] And is there something that [h3b] the paper doesn't say? The IRS looks for mistakes, too. [irs] In fiscal year 2025, [ntc] it sent about [ntc2] 952,000 notices about [ti2] math errors on 2024 returns. That's its name for mistakes that it can fix without an audit. [i1] The largest group, [i1b] 26%, was in income. [i2] Then came figuring the tax, at [i2b] 24%, [i3] [i3b] the child tax credit, [i4] [i4b] and the standard or itemized deduction. [mat] But today's draft starts with [ti3] a different kind of mistake. The math is fine, [m1] [m1b] but the wages are from [m1c] the wrong box. [m2] [m2b] The IRS has its own copy of each form, with [m2c] the right box, [m3] and it finds those by [m3b] matching. You want to find them first. [title] In this video, we'll work a whole simulation. We'll see [view] what's on the screen, and [plan] which line to start with. Then we'll check [wages interest dividends gain] the income, one paper at a time, and work out [agi deductions] the totals. At the end, we'll see [mismatch] what to do when the paper itself is wrong.

## What is on the screen (view)

```screen
# __@ti1 Ferelith Tideswell__ needs a review
[left 40]
image ferelith 1:1 w=520 | @fe Ferelith
[right]
list plain
- @f1 Single, with __@f1b no dependents__
- @f2 A seasonal preparer drafted // her __@f2b 2026 return__
- @f3 __@f3b* You review it__ before it is filed
--- @shot
# There are __@ti2 three exhibits__ and two parts
[left 68]
shot exam-view.png
- @exh (until@open) box 38,400,1912,208 ;; 1
- @open (until@colb) box 2008,230,940,1400 ;; 1
- @colb (until@colc) box 693,1092,339,497 ;; 2
- @colc box 1032,1092,801,497 ;; 3
[right]
list numbers
- @exh Exhibits ;; Each opens beside the task
- @colb Column B ;; The amount that belongs there
- @colc Column C ;; The problem, __@zero if there is one__
[full]
small Practice exam view. Not affiliated with or endorsed by the AICPA, NASBA, or Prometric.
--- @ex
# What is __@ti3 in the exhibits__?
cards h=230
- @e1 ![tax-return] __@e1b The draft__ ;; Form 1040 // and Schedule A
- @e2 ![w2] __@e2b The documents__ ;; A Form W-2, and three // kinds of Form 1099
- @e3 ![notes] __@e3b* The client notes__ ;; What the forms // __@e3c do not know__
```

[fe] This is [ti1] Ferelith Tideswell. [f1] She's single, with [f1b] no dependents. [f2] A seasonal preparer has drafted her [f2b] 2026 return, [f3] and [f3b] you review it before it's filed. [shot] Here's the simulation, in our practice exam view. It's linked below the video. [exh] There are [ti2] three exhibits along the top. [open] Click one, and it opens beside the task. In part 1, you check five lines. [colb] Column B is for the amount that belongs there. [colc] In column C, you pick the problem from a list, [zero] if there is one. If there isn't, you pick no error. Part 2 asks for four more amounts. [ex] So what will you find [ti3] in the exhibits? [e1] The [e1b] draft has Form 1040 and Schedule A. [e2] The [e2b] documents are a W-2, and three kinds of 1099. The task says that they're correct. [e3] And the [e3b] notes, from a meeting with Ferelith, have what the forms [e3c] don't know. Read those first.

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
text @p6 Some deductions __@p6b* depend on AGI__, adjusted gross income
--- @s0
# For each line, __@ti2 four steps__
list numbers
- @s1 __@s1b Find the amount__ on the draft
- @s2 __@s2b Trace it__ to a form and a box
- @s3 __@s3b Decide what it is__: income, an adjustment, a deduction, or none of these
- @s4 __@s4b* Correct it__, or write down why it was right
```

So which line do you start with? Start [ti1] at the top. [p1] Fix the [p1b] income first, [p2] and then the [p2b] adjustments. [p3] That gives you adjusted gross income, or [p3b] AGI. [p4] Leave the [p4b] deductions for later, [p6] because some of them [p6b] depend on AGI. If you did them first, you'd have to do them twice. [p5] And [p5b] taxable income comes last. [s0] Then, for each line, take [ti2] four steps. [s1] [s1b] Find the amount on the draft. [s2] [s2b] Trace it to a form, and to a box on that form. [s3] [s3b] Decide what it is. It could be income, an adjustment, a deduction, or none of these. [s4] Then [s4b] correct it. And if it was right, write down why.

## Which box has her wages? (wages)

```screen
# The draft has __@ti1 $91,500__ of wages
doc Form W-2 ;; Rushmere Instruments Inc.
- @w1 Box 1, wages | ((@w1b 84,300))
- @w1 Boxes 3 and 5, Social Security and Medicare wages | ((@w2b=black 91,500))
- @w1 Box 12, code D | ((@w3b=black 7,200))
- @w1 Box 12, code V | 5,200
- @w1 Box 12, code DD | 9,640
--- @d0
# Why is __@ti2 box 5 higher__?
stack @d0 max=91500 Box 5, her Medicare wages: $91,500
- @d1 green 84300 __@d1b $84,300__ ;; Box 1
- @d2 (hatch) 7200 __@d2b $7,200__ ;; 401(k)
text @d3 Money for a 401(k): Medicare tax now, __@d3b* but no income tax yet__
--- @v0
# What about __@ti3 the two other codes__?
[left 38]
image notes 1:1 w=460
[right]
list plain
- @v1 Code V: income from a stock option, // __@v1b* already in box 1__
- @v2 Code DD: the cost of her // health coverage, __@v2b not income__
--- @a0
# Line 1a: __@ti4 the wrong box__
[left 38]
image w2 1:1 w=460
[right]
table Your answer | Wages
- @a1 Column B, the amount | ((@a1b $84,300))
- @a2 Column C, the problem | __@a2b A box that includes // 401(k) deferrals__
```

Let's start with her wages. The draft has [ti1] $91,500. Open her W-2, and look for it. [w1] Box 1 says [w1b] $84,300. The $91,500 is in [w2b] boxes 3 and 5, for Social Security and Medicare. Now look at code D, [w3b] $7,200. That's what she put in her 401(k). [d0] And that's [ti2] why box 5 is higher. [d1] Box 1 is [d1b] $84,300. [d2] Add the [d2b] $7,200, and you have box 5. [d3] She pays Medicare tax on that money now, [d3b] but no income tax yet. [v0] What about [ti3] the two other codes? [v1] Code V is income from a stock option. It's [v1b] already in box 1, so don't add it again, but we'll need it later. [v2] And the last code is the cost of her health coverage, [v2b] which isn't income. [a0] So it's a real number from [ti4] the wrong box. [a1] Line 1a is [a1b] $84,300, [a2] and the problem is [a2b] the 401(k) deferrals.

## Two lines of interest (interest)

```screen
# One line is __@ti1* already right__
doc Form 1099-INT ;; Stanmoor Bank
- @n1 Box 1, interest | ((@n3b=black 1,780))
- @n1 Box 2, early withdrawal penalty | 310
- @n1 Box 8, tax-exempt interest | ((@n1b 640))
text @n2 Line 2a: $640, and __@n2b no error__
--- @c0
# The draft took __@ti2=yellow a penalty off__ her interest
[left 38]
image coin-jar 1:1 w=480
[right]
eq @c1 $1,780 | @c1b - $310 | @c2 = ((@c2b=black $1,470))
text @c3 She took savings out __@c3b too early__, // and the bank charged her for it
--- @o0
# It belongs __@ti3* on a line of its own__
buckets h=210
- @o1 ![bank] Line 2b, interest
  - @o1 All of it: ((@o1b $1,780))
- @o2 ![form] Schedule 1, adjustments
  - @o2 The penalty: ((@o2b $310))
  - @o9 __@o9+0.2* The problem__ in column C
text @o3 She can deduct it __@o3b even if she does not itemize__
```

Next, the interest. [n1] Box 8 has [n1b] $640 of tax-exempt interest. The draft shows it on line 2a, and doesn't add it to her income. [n2] That's [ti1] already right, so enter $640, and pick [n2b] no error. A review can also find that. The other line is taxable interest, from [n3b] box 1. [c0] The bank says [c1] $1,780. The draft took off [ti2] a penalty, [c1b] $310, [c2] and has [c2b] $1,470. [c3] Ferelith took money out of a certificate of deposit [c3b] too early, and the bank charged her for it. [o0] She can deduct that, but it goes [ti3] on a line of its own. [o1] Line 2b gets all of the interest, [o1b] $1,780, so it agrees with the bank's form. [o2] And the [o2b] $310 is an adjustment on Schedule 1, [o3] so she gets it [o3b] even if she doesn't itemize. So in column C, the problem is an amount that belongs on [o9] Schedule 1.

## A dividend that isn't one (dividends)

```screen
# The draft added __@ti1=yellow box 3__ to her dividends
doc Form 1099-DIV ;; Lindale Brokerage
- @b1 Box 1a, ordinary dividends | ((@b1b 2,750))
- @b1 Box 1b, the qualified part of them | ((@b2b=black 2,100))
- @b1 Box 2a, capital gain distributions | 480
- @b1 Box 3, nondividend distributions | ((@b3b=black 360))
eq @b4 $2,750 + $360 = __@b4b=yellow $3,110__
--- @r0
# Box 3 is __@ti2* her own money__, coming back
[left 38]
image money-back 1:1 w=480
[right]
table Her basis in the fund |
- @r1 She paid, in 2022 | ((@r1b=black $6,000))
- @r2 Given back | ((@r2b=black (360)))
- (total) @r3 Basis now | ((@r3b $5,640))
text @r4 It is not income __@r4b until the basis is gone__
text @r4c Line 3b: __@r4c+0.7 $2,750__
```

Now the dividends. [b1] Box 1a is [b1b] $2,750. Box 1b is [b2b] the qualified part of that, so it's never added. But the draft added [ti1] box 3, [b3b] $360, a nondividend distribution. [b4] So it has [b4b] $3,110. [r0] That $360 is [ti2] her own money, coming back. It's called a return of capital. [r1] The notes say that she paid [r1b] $6,000 for the fund. [r2] It gave [r2b] $360 back, [r3] so now her basis is [r3b] $5,640. [r4] It isn't income [r4b] until the basis is all gone. [r4c] So line 3b is $2,750, and the problem is a return of capital.

## Taxed as pay, and again as a gain (gain)

```screen
# In November, she __@ti1 sold her shares__
doc Form 1099-B ;; 400 shares of Rushmere Instruments Inc.
- @g1 Proceeds | ((@g1b=black 14,600))
- @g1 Cost or other basis | ((@g2b=black 8,000))
eq @g3 $14,600 - $8,000 = __@g3b=yellow $6,600__ of gain?
--- @k0
# She bought them __@ti2 with a stock option__
[left 38]
image option-shares 1:1 w=480
[right]
table 400 shares, in February |
- @k1 Worth $33 each | ((@k1b=black $13,200))
- @k2 She paid $20 each | ((@k2b=black (8,000)))
- (total) @k3 Taxed as pay: code V | ((@k3b $5,200))
--- @j0
# Her basis is __@ti3* what she paid, plus that pay__
stack @j0 max=13200 Her basis: $13,200
- @j1 gray 8000 __@j1b $8,000__ ;; She paid
- @j2 green 5200 __@j2b $5,200__ ;; Already taxed as pay
text @j3 The broker reports __@j3b=yellow only what she paid__
--- @q0
# So the gain is __@ti4 much smaller__
table Line 7a | Draft | Correct
- @q1 Proceeds | $14,600 | $14,600
- @q1 Basis | (8,000) | ((@q2b (13,200)))
- @q3 Capital gain distributions | 480 | ((@q3b 480))
- (total) @q4 Capital gain | $7,080 | ((@q4b $1,880))
text @q5 The draft's basis left out __@q5b=yellow pay already taxed__
```

The last line in part 1 is her capital gain. [ti1] In November, she sold shares of Rushmere, where she works, [g1] for [g1b] $14,600. The broker shows a basis of [g2b] $8,000. [g3] So is that a gain of [g3b] $6,600? The notes tell you more. [k0] She got the shares [ti2] with a stock option. [k1] In February, they were worth [k1b] $13,200, [k2] and she paid [k2b] $8,000. [k3] The difference was [k3b] $5,200 of pay. That's code V, and it's in her wages. [j0] So her basis is [ti3] what she paid, plus the pay. [j1] That's [j1b] $8,000, [j2] and [j2b] $5,200. [j3] The broker's form has [j3b] only what she paid. If you copy it, she's taxed twice on the same $5,200. [q0] The real gain is [ti4] much smaller. [q1] Take off the right basis, [q2b] $13,200, and it's $1,400. [q3] Then add the [q3b] $480 of capital gain distributions, from box 2a. [q4] Line 7a is [q4b] $1,880, [q5] and the problem is a basis that leaves out [q5b] pay already taxed.

## Add the lines up again (agi)

```screen
# Part 2: line 10, and __@ti1 her AGI__
table After your corrections | Amount
- @t1 Wages | ((@t1b=black 84,300))
- @t1 Taxable interest | ((@t2b=black 1,780))
- @t1 Ordinary dividends | ((@t3b=black 2,750))
- @t1 Capital gain | ((@t4b=black 1,880))
- @t6 Line 10, adjustments | ((@t6b (310)))
- (total) @t7 AGI, line 11a | ((@t7b $90,400))
--- @u0
# The draft was __@ti2=yellow $12,760 too high__
bridge h=390 $
- @u1 (start) Draft | ((@u1b=black 103160))
- @u2 Wages | ((@u2b=black -7200))
- @u3 Capital gain | ((@u3b=black -5200))
- @u4 Dividends | ((@u4b=black -360))
- @u5 (total) Correct | ((@u5b 90400))
--- @x0
# Two mistakes __@ti3* hid each other__
table | Draft | Correct
- @x1 Taxable interest | $1,470 | ((@x1b=black $1,780))
- @x2 Adjustments | 0 | ((@x2b=black (310)))
- (total) @x3 In her AGI | ((@x3b $1,470)) | ((@x3c $1,470))
```

Part 2 asks for four amounts. The first two are line 10, for adjustments, and [ti1] her AGI. [t1] Add up the right amounts: [t1b] wages, [t2b] interest, [t3b] dividends, [t4b] and the gain. [t6] Then take off line 10. That's [t6b] the $310 penalty, and nothing else. [t7] So her AGI is [t7b] $90,400. [u0] The draft was [ti2] $12,760 too high. [u1] It started at [u1b] $103,160. [u2] Take off [u2b] $7,200 for the wages, [u3] [u3b] $5,200 for the gain, [u4] and [u4b] $360 for the dividends. [u5] And that's [u5b] all of it. But wasn't the interest wrong, too? [x0] It was, but those two mistakes [ti3] hid each other. [x1] The interest was [x1b] too low by $310, [x2] and the adjustments left out [x2b] the same $310. [x3] So AGI was right about [x3b] [x3c] that part, and two of its lines were still wrong.

## Now the deductions (deductions)

```screen
# The draft used __@ti1=yellow an old limit__
stack @y0 max=11900 State and local taxes: $11,900
- @y1 gray 4900 __@y1b $4,900__ ;; From her pay
- @y2 dark 1200 __@y2b $1,200__ ;; In April
- @y3 green 5800 __@y3b $5,800__ ;; Tax on her home
text @y4 The draft stopped at $10,000. The limit here is __@y4b* $40,400__
--- @z0
# Two of them __@ti2* need her AGI__
table | She paid | Only above | She can deduct
- @z1 Gifts to charity | ((@z1b=black $2,300)) | @z2 0.5% of AGI: ((@z2b=black $452)) | ((@z3b $1,848))
- @z4 Medical bills | ((@z4b=black 1,900)) | @z5 7.5% of AGI: ((@z5b=black $6,780)) | ((@z6b=black 0))
--- @l0
# So __@ti3 itemize__, and finish
[left 50]
doc Schedule A ;; Line 12e
- @l1 State and local taxes | 11,900
- @l1 Home mortgage interest | ((@l2b=black 9,420))
- @l1 Gifts to charity | 1,848
- (total) @l3 Total | ((@l3b $23,168))
[right]
image receipts 1:1 w=330
text @l4 The standard deduction // would be __@l4b=black $16,100__
--- @m0
# Line 15: her taxable income is __@ti4 $67,232__
eq @m0+0.3 AGI of __@m0b $90,400__ | @m0c - $23,168 | @ti4 = ((@ti4+0.6 $67,232))
columns h=290 $
- @m1 gray Draft | ((@m1b=black 81440))
- @m2 green Correct | ((@m2b 67232))
text @m3 The draft was too high by __@m3b* $14,208__
```

Now you can do the deductions. Start with state and local taxes. [y0] [y1] Her W-2 shows [y1b] $4,900, [y2] and the notes add [y2b] $1,200 that she paid in April, [y3] and [y3b] $5,800 on her home. [y4] The draft stopped at $10,000, which is [ti1] an old limit. The simulation gives you the new one, [y4b] $40,400, so she can deduct it all. [z0] The next two [ti2] need her AGI. [z1] She gave [z1b] $2,300 to charity, but only the part above 0.5% of AGI counts. [z2] That's [z2b] $452, so she can deduct [z3b] $1,848. [z4] Her medical bills are [z4b] $1,900, [z5] and 7.5% of AGI is [z5b] $6,780. So she gets [z6b] nothing for those. [l0] Now finish the deductions. [l1] Add her [l2b] mortgage interest, [l3] and Schedule A comes to [l3b] $23,168. [l4] The standard deduction is [l4b] $16,100, so she should [ti3] itemize. [m0] Start with her AGI, [m0b] $90,400. Take off [m0c] the $23,168, and her taxable income is [ti4] $67,232. [m1] The draft had [m1b] $81,440. [m2] [m2b] [m3] So it was too high by [m3b] $14,208.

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
text @f0s Our own example: // they __@f0t share an account__
table Schedule B |
- @f4 __@f4c Interest on the form__ | ((@f4b=black $1,000))
- @f5 Nominee Distribution | ((@f5b=black (600)))
- (total) @f6 Taxed to Ferelith | ((@f6b $400))
--- @o9
# Never __@ti3=yellow leave a form off__ the return
[left 38]
image filing-cabinet 1:1 w=460
[right]
list plain
- @o4 The IRS __@o4b has a copy__
- @o5 Report the right amount, // and __@o5b* keep the proof__
```

In this simulation, the documents are correct. But on the exam, [ti1] the paper can be the problem, too. There are three cases. [k4] First, [k4b] the form is wrong. Then your client asks the payer for a corrected one. [k5] Second, some of the income [k5b] isn't hers. [k6] And third, [k6b] there's no form at all, for cash, for example. It's still income, so [k6c] report it anyway. [f0] Let's look at the second one. [f0s] This isn't in the simulation, but say that Ferelith and her father [f0t] share a savings account, and the bank puts all of the interest [ti2] on her form. [f4] It's [f4b] $1,000, but $600 of it is his. She reports [f4c] the whole amount, [f5] and then takes off [f5b] his $600, as a nominee distribution. [f6] So she's taxed on [f6b] $400, and she gives him a Form 1099 for his part. [o9] What if the bank's form is wrong, and the new one doesn't come in time? You still never [ti3] leave a form off the return, [o4] because the IRS [o4b] has a copy. [o5] Report the right amount, and [o5b] keep the proof in the file.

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

Every number in that draft came from somewhere, and that's what made the mistakes hard to see. So always ask where it came from. [links] This simulation is free on cpabear.com, along with more like it, and the full chapter on reviewing a Form 1040. [next] That's the last of our videos on individuals. Next, we'll look at corporations, and at why their taxable income isn't the same as the income on their books. [date] See you there.
