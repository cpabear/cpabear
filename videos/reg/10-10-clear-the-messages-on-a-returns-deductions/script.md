---
number: 10.10
title: Clear the messages // on a return's deductions
subtitle: Six questions from the software, and how to answer each one
bear: questions
voice: Boyd
spoken: shine
links: Review Exercise: Form 1040: two drafts to work on your own, and practice questions
---

## Where to look, but not what to do (hook)

```screen
# The software __@ti1 has questions__ about your draft
[left 38]
image marked-return 1:1 w=480
[right]
big @h1 A message says // __@h1b where to look__
list plain
- @h2 It doesn't say __@h2b=yellow* what to do__
- @h3 That part is __@h3b* your job__
--- @kd
# There are __@ti2 two kinds__ of message
buckets h=230
- @k1 ![checklist] __@k1b* A validation check__
  - @k1c Does the return // __@k1d agree with its forms__?
- @k2 ![magnifier] __@k2b* A diagnostic__
  - @k2c Does this number // __@k2d make sense__?
```

When you draft a tax return, the software reads it, and then it [ti1] has questions. Each one is called a message. [h1] A message tells you [h1b] where to look. [h2] But it doesn't tell you [h2b] what to do, [h3] so that part is [h3b] your job. [kd] There are [ti2] two kinds. [k1] A [k1b] validation check asks whether the return [k1c] [k1d] agrees with itself, and with the forms behind it. [k2] A [k2b] diagnostic asks whether a number [k2c] [k2d] makes sense. [title] In this video, we'll clear six messages about one couple's deductions. We'll start with [steps] four steps that work for any message, and [draft] the couple's draft. Then we'll look at [hsa] money that was deducted twice, [ira] a deduction that they earn too much for, [salt] a number that somebody typed in, and [loan] a very big loan. After that come [gift] a gift with no letter, and [zero] a zero that looks wrong. Then [total] we'll see what it all adds up to.

## Four steps for any message (steps)

```screen
# Work every message __@ti1* the same way__
[left 38]
image magnifier 1:1 w=480
[right]
list numbers
- @s1 Read it, and __@s1b find the line__
- @s2 Trace the number back // to __@s2b its paper__
- @s3 Decide what it is // __@s3b under the tax rules__
- @s4 Fix the cause, // or __@s4b write a note__
--- @nv
# Never just __@ti2=yellow make a message go away__
list plain
- @n1 Don't __@n1b=yellow type over__ a number that the software worked out
- @n2 Don't __@n2b=yellow delete a form__ that somebody sent
- @n3 Don't __@n3b=yellow switch the message off__
text @n4 The mistake would still be there, and __@n4b* the IRS has the forms, too__
```

You can work every message [ti1] the same way. [s1] First, read it, and [s1b] find the line that it's about. [s2] Second, trace the number back to [s2b] the paper that it came from. [s3] Third, decide what it really is [s3b] under the tax rules. [s4] Fourth, fix the cause. Or, if the return was right all along, leave it alone and [s4b] write a note. [nv] What you never do is [ti2] just make the message go away. [n1] Don't [n1b] type over a number that the software worked out. [n2] Don't [n2b] delete a form that somebody sent. [n3] And don't [n3b] switch the message off. [n4] The mistake would still be there, [n4b] and the IRS has a copy of those forms, too.

## Ingrid and Tobias's draft (draft)

```screen
# The draft is for __@ti1 Ingrid and Tobias__
cards h=300
- @c1 ![doctor] __@c1b Ingrid__ ;; A doctor
- @c2 ![engineer] __@c2b Tobias__ ;; An engineer at // Panda Industries
text @c3 They are both 41, and __@c3b they file together__
--- @dr
# Here is __@ti2 the draft__ that somebody prepared
doc Form 1040, draft ;; Ingrid and Tobias, 2026
- @d1 Total income | ((@d1b=black $567,000))
- @d2 Adjustments to income | ((@d2b=black (15,000)))
- @d3 Adjusted gross income (AGI) | ((@d3b $552,000))
- @d4 Itemized deductions | ((@d4b=black (106,465)))
- (total) @d5 Taxable income | ((@d5b $445,535))
--- @od
# AGI __@ti3* comes first__
buckets h=210
- @o1 ![calculator-tape] Before AGI
  - @o1b __@o1c Messages 1 and 2__
- @o2 ![receipts] After AGI
  - @o2b __@o2c Messages 3 to 6__
text @o3 Many of the limits below it __@o3b* are measured from AGI__
```

The draft is for [ti1] a married couple. [c1] [c1b] Ingrid is a doctor, [c2] and [c2b] Tobias is an engineer at Panda Industries. [c3] They're both 41, [c3b] and they file together. [dr] Here's [ti2] the draft that somebody prepared for them. [d1] Their total income is [d1b] $567,000, and you've already checked that part. [d2] Next come [d2b] $15,000 of adjustments, the deductions that come off first. [d3] That leaves adjusted gross income, or AGI, of [d3b] $552,000. [d4] Then the draft takes off [d4b] $106,465 of itemized deductions, [d5] so taxable income is [d5b] $445,535. [od] Which message should you take first? [ti3] The ones that change AGI. [o1] [o1b] That's [o1c] messages 1 and 2. [o2] [o2b] The [o2c] other four come after it, [o3] because many of the limits down there [o3b] are measured from AGI. If AGI is wrong, they're wrong, too.

## Message 1: the same money twice (hsa)

```screen
# The draft deducts $8,000 for __@ti1 a health savings account__
[left 36]
image company-adds 1:1 w=460
[right]
doc Tobias's health savings account (HSA) ;; 2026
- @a1 Everything that went in | ((@a1b=black $8,000))
- @a2 Deducted on the draft | ((@a2b=yellow 8,000))
- @a3 Form W-2, box 12, code W | ((@a3b $6,000))
text @a4 Code W: what came __@a4b* through his employer__
--- @sp
# $6,000 of it __@ti2=yellow was never taxed__
stack max=8000 What went into the account: $8,000
- @b1 (hatch) 6000 __@b1b $6,000__ ;; From Panda Industries: not in his wages
- @b2 green 2000 __@b2b* $2,000__ ;; From Tobias: he can deduct it
list plain
- @b3 In 2026, a family's account can take __@b3c $8,750__ in all
- @b4 So the deduction goes down to __@b3b* $2,000__
```

Message 1 is about [ti1] a health savings account, or HSA. It's an account for medical costs, and the money that goes in isn't taxed. [a1] In 2026, [a1b] $8,000 went into Tobias's account, [a2] and the draft [a2b] deducts all of it. [a3] But his W-2 shows [a3b] $6,000 in box 12, with {code W|code double-you}. [a4] That's what came [a4b] through his employer. [sp] And that money was left out of his wages already, so [ti2] it was never taxed. [b1] If he deducts [b1b] the $6,000 as well, it counts twice. [b2] Only the [b2b] $2,000 that he put in himself is a deduction. [b3] In 2026, a family's account can take [b3c] $8,750 in all, so they're under that limit. [b4] The deduction goes down to [b3b] $2,000.

## Message 2: they earn too much (ira)

```screen
# The draft deducts $7,000 for __@ti1 an IRA__
[left 36]
image piggybank 1:1 w=460
[right]
list plain
- @i1 Tobias put __@i1b $7,000__ // in a traditional IRA
- @i2 His W-2 has a check in box 13: // he has __@i2b a retirement plan at work__
- @i3 So his deduction gets smaller // as __@i3b their income grows__
--- @ph
# At their income, __@ti2=yellow nothing is left__ in 2026
chart h=430 x=100000..180000 y=0..8000:4000 $
- @p0 line green 100000,7500 129000,7500 149000,0 180000,0 at=107000,4700 to=113000 ;; Up to $7,500
- @p1 dot dark 129000,7500 ;; Shrinks from $129,000
- @p2 dot dark 149000,0 at=160000,1600 ;; Gone at $149,000
small The most he can deduct, by the couple's income
text @p3 Ingrid and Tobias: __@p3b over $550,000__
--- @bs
# Is the __@ti3 $7,000 lost__?
list plain
- @q1 No. It goes on __@q1b* Form 8606__
- @q2 The form keeps track of IRA money that __@q2b was already taxed__
- @q3 So that $7,000 __@q3b* isn't taxed again__ when he takes it out
--- @ag
# Now the AGI __@ti4* is right__
bridge h=400 min=540000 max=570000 $
- @g1 (start) Draft AGI | ((@g1b=black 552000))
- @g2 HSA | ((@g2b=black +6000))
- @g3 IRA | ((@g3b=black +7000))
- @g4 (total) Correct AGI | ((@g4b 565000))
text @g5 Now the limits that come from it __@g5b* will be right, too__
```

Message 2 is about [ti1] an IRA, an account that you open on your own to save for retirement. [i1] Tobias put [i1b] $7,000 into a traditional one, and the draft deducts it. [i2] But on his W-2, box 13 has a check in it. That means he also has [i2b] a retirement plan at work. [i3] And then the deduction gets smaller as [i3b] their income grows. [ph] Here's how that works for a couple in 2026. [p0] At his age, the most that he could ever deduct is $7,500. [p1] When the couple's income goes over $129,000, it starts to shrink, [p2] and at $149,000, it's gone. [p3] Ingrid and Tobias are [p3b] over $550,000, [ti2] so nothing is left. [bs] Is that [ti3] $7,000 lost? [q1] No. It goes on [q1b] Form 8606, [q2] which keeps track of IRA money that [q2b] was already taxed. [q3] So when he takes that $7,000 out, [q3b] it isn't taxed again. [ag] Now you can finish AGI. [g1] Start with [g1b] the draft. [g2] Put back [g2b] $6,000 for the HSA, [g3] and [g3b] $7,000 for the IRA. [g4] The [ti4] right AGI is [g4b] $565,000, [g5] and now the limits that come from it [g5b] will be right, too.

## Message 3: somebody typed it in (salt)

```screen
# The taxes on the draft were __@ti1=yellow typed in__
stack @t0 max=45000 State and local taxes that they paid: $45,000
- @t1 gray 21000 __@t1b $21,000__ ;; From their pay
- @t2 dark 13000 __@t2b $13,000__ ;; Estimated payments
- @t3 green 11000 __@t3b $11,000__ ;; Tax on their home
text @t4 Somebody typed in __@t4b=yellow $40,400__, __@t4c the highest limit__ for 2026
--- @lm
# For a high income, __@ti2 the limit shrinks__
table What is their limit? |
- @l1 Their AGI | ((@l1b=black $565,000))
- @l2 The part over $505,000 | ((@l2b=black 60,000))
- @l3 30% of that part | ((@l3b=black 18,000))
- (total) @l4 $40,400 - $18,000 | ((@l4b $22,400))
text @l5 However high the income, the limit __@l5b* never goes below $10,000__
--- @wy
# This is __@ti3 why AGI comes first__
columns h=340 $
- @w1 gray With the AGI // on the draft | ((@w1b=black 26300))
- @w2 green With the // right AGI | ((@w2b 22400))
```

Message 3 says that one number was [ti1] typed in by hand. [t0] It's the deduction for state and local taxes. [t1] The couple paid [t1b] $21,000 out of their pay, [t2] [t2b] $13,000 in estimated payments, [t3] and [t3b] $11,000 on their home. That's $45,000. [t4] Somebody typed in [t4b] $40,400, [t4c] which is the highest limit for 2026. [lm] But for people with a high income, [ti2] the limit shrinks. [l1] Take their AGI, [l1b] $565,000. [l2] The part over $505,000 is [l2b] $60,000. [l3] Now take 30% of that, [l3b] $18,000, off the limit. [l4] They can deduct [l4b] $22,400. [l5] And however high somebody's income is, the limit [l5b] never goes below $10,000. [wy] Here's [ti3] why AGI had to come first. [w1] With the draft's AGI, you'd have got [w1b] $26,300, [w2] instead of [w2b] $22,400.

## Message 4: a very big loan (loan)

```screen
# The bank's form shows __@ti1 a $1,000,000 loan__
[left 36]
image house 1:1 w=460
[right]
doc Form 1098 ;; From the bank
- @m1 Mortgage interest | ((@m1b=black $56,000))
- @m2 What they owe | ((@m2b $1,000,000))
- @m3 The date of the loan | __@m3b 2021__
text @m4 The draft deducts __@m4b=yellow all $56,000__
--- @dt
# Why does __@ti3 the date__ matter?
table When they took out the loan | How much of it counts
- @dt1 By December 15, 2017 | ((@dt1b=black $1,000,000))
- @dt2 After that, like this one | ((@dt2b $750,000))
text @dt3 And it has to __@dt3b* buy, build, or improve__ the home
--- @pt
# Only __@ti2 three-quarters__ of the loan counts
stack max=1000000 The loan: $1,000,000
- @v1 green 750000 __@v1b $750,000__ ;; The limit
- @v2 (hatch) 250000 __@v2b $250,000__ ;; Over it
stack max=56000 The interest: $56,000
- @v3 green 42000 __@v3b* $42,000__ ;; They can deduct it
- @v4 (hatch) 14000 __@v4b $14,000__ ;; They can't
```

Message 4 asks about their mortgage interest. So trace it back to the bank's Form 1098. [m1] It shows [m1b] $56,000 of interest, [m2] on a loan of [ti1] [m2b] $1,000,000, [m3] which they took out in [m3b] 2021 to buy their home. [m4] And the draft deducts [m4b] all of the interest. [dt] Why does [ti3] the date matter? [dt1] Because older loans, from December 15, 2017, or before, have an older limit, [dt1b] $1,000,000. [dt2] For a loan after that, it's [dt2b] $750,000. [dt3] And either way, the money has to [dt3b] buy, build, or improve the home. [pt] So for Ingrid and Tobias, [v1] [v1b] $750,000 of the loan counts, [v2] and [v2b] $250,000 is over the limit. That makes [ti2] three-quarters. [v3] And three-quarters of the interest is [v3b] $42,000, [v4] so they lose [v4b] $14,000 of the deduction.

## Message 5: a missing letter (gift)

```screen
# One gift of $5,000 has __@ti1=yellow no letter__
[left 36]
image letter 1:1 w=460
[right]
big @e0 The number is fine, // __@e0b the paper is missing__
list plain
- @e1 For a gift of __@e1b $250 or more__, // they need a letter from the charity
- @e2 A bank statement __@e2b=yellow isn't enough__
- @e3 They need it // __@e3b* before they file__
- @e4 So __@e4b ask for it__
--- @kp
# They __@ti2* have the letter__, so the gift stays
table Their gifts to charity in 2026 |
- @y1 Gifts, with letters for all of them | ((@y1b=black $12,825))
- @y2 The first 0.5% of AGI doesn't count | ((@y2b=black (2,825)))
- (total) @y3 They can deduct | ((@y3b $10,000))
```

Message 5 isn't about a wrong number. [e0] It's about [e0b] a paper that's missing. They gave $5,000 to one charity, and there's [ti1] no letter for it in the file. [e1] For any gift of [e1b] $250 or more, they need a letter from the charity. [e2] A bank statement [e2b] isn't enough. [e3] And they need to have it [e3b] before they file, or the gift doesn't count. [e4] You can't clear this one on your own, [e4b] so you ask. And Ingrid finds the letter in her desk. [kp] [ti2] So the gift stays, and the letter goes in the file. [y1] All of their gifts come to [y1b] $12,825. [y2] Since 2026, the first 0.5% of AGI doesn't count, and that's [y2b] $2,825. [y3] They can deduct [y3b] $10,000.

## Message 6: a zero that looks wrong (zero)

```screen
# They paid $1,800, and the draft shows __@ti1=yellow zero__
[left 36]
image university 1:1 w=460
[right]
list plain
- @z1 __@z1b $1,800__ of interest // on Ingrid's student loans
- @z2 The deduction on the draft: __@z2b=yellow $0__
- @z3 For a couple in 2026, // it is __@z3b gone at $205,000__
- @z4 So the zero __@z4b* is right__
--- @nt
# Leave it, and __@ti2* write a note__
doc Note for the file ;; Student loan interest
- @n1 What the message asked | __@n1b Why is it zero?__
- @n2 What you checked | __@n2b The form, and AGI__
- @n3 Why it stays | __@n3b* AGI is over $205,000__
--- @oz
# Other zeros that are __@ti3 often right__
cards h=230
- @w1 ![medicine] __@w1b Medical bills__ ;; Nothing counts up to // __@w1c 7.5% of AGI__
- @w2 ![rental] __@w2b A loss on a rental__ ;; It may have to wait // for __@w2c a later year__
- @w3 ![hospital] __@w3b The 20% deduction__ ;; A doctor can // __@w3c earn too much__ for it
```

Message 6 looks like the easiest to fix. [z1] Ingrid paid [z1b] $1,800 of interest on her student loans, [z2] and the draft shows a deduction of [ti1] [z2b] zero. Did somebody forget it? Check the rule first. [z3] For a couple in 2026, this deduction is [z3b] gone once their income is $205,000. [z4] So [z4b] the zero is right. [nt] You don't change anything, but you don't ignore the message, either. You [ti2] write a note: [n1] [n1b] what the message asked, [n2] [n2b] what you checked, [n3] and [n3b] why the number stays. Then the next person who looks won't have to ask again. [oz] Here are three more zeros that are [ti3] often right. [w1] One is [w1b] medical bills, because nothing counts up to [w1c] 7.5% of AGI. [w2] Another is [w2b] a loss on a rental, which may have to wait for [w2c] a later year. [w3] And the third is [w3b] the 20% deduction for a business. A doctor with a practice of her own can [w3c] earn too much to get it.

## What the six messages changed (total)

```screen
# Put the __@ti1 deductions__ together
table | Draft | Correct
- @x1 State and local taxes | $40,400 | ((@x1b=black $22,400))
- @x2 Mortgage interest | 56,000 | ((@x2b=black 42,000))
- @x3 Gifts to charity | 10,065 | ((@x3b=black 10,000))
- (total) @x4 Itemized deductions | ((@x4b=black $106,465)) | ((@x4c $74,400))
--- @tx
# Their taxable income __@ti2 is $45,065 higher__
columns h=350 $
- @u1 gray Draft | ((@u1b=black 445535))
- @u2 green The new AGI // less $74,400 | ((@u2b 490600))
text @u3 At a rate of 32%, that is __@u3b* about $14,400 more tax__
text @u4 If they had filed the draft, they'd owe it later, __@u4b=yellow with interest__
```

Now put the [ti1] deductions together. [x1] State and local taxes are [x1b] $22,400, [x2] mortgage interest is [x2b] $42,000, [x3] and gifts are [x3b] $10,000. [x4] The draft had [x4b] $106,465, and the right total is [x4c] $74,400. [tx] So what about taxable income? [u1] The draft said [u1b] $445,535. [u2] Take the new deductions off the new AGI, and it's [u2b] $490,600. [ti2] That's $45,065 more, [u3] and at their rate of 32%, it's [u3b] about $14,400 of tax. [u4] If they had filed the draft, they'd have owed all of that later, [u4b] with interest.

## Six messages, six reasons (recap)

```screen
# Ask what kind of __@ti1 mistake__ it is
recap
- @r1 :copy: Counted twice | Code W: __@r1b* it was never in his wages__
- @r2 :trending-up: Too much income | An IRA, with __@r2b* a plan at work__
- @r3 :keyboard: Typed over | __@r3b* Let the software__ work out the limit
- @r4 :house: Over a limit | Look at __@r4b* the size and the date__ of the loan
- @r5 :mail: A missing paper | __@r5b* Ask for it__ before the return is filed
- @r6 :pencil: Nothing wrong | Leave it, and __@r6b* write a note__
```

So for every message, ask what kind of [ti1] mistake it is. [r1] Something may be counted twice, like {code W|code double-you} money that [r1b] was never in his wages. [r2] They may earn too much for it, like an IRA for somebody with [r2b] a plan at work. [r3] Somebody may have typed over the answer, so [r3b] let the software work out the limit. [r4] It may be over a limit, so for a mortgage, look at [r4b] the size of the loan and its date. [r5] A paper may be missing, so [r5b] ask for it before the return is filed. [r6] Or nothing may be wrong, and then you leave it and [r6b] write a note.

## Where to go next (outro)

[links] A message is only a question, and the answer is always in the papers. [next] In the next video, we'll take one family's income and work out their tax, step by step, all the way to a refund. [date] We'll be here when you're ready.
