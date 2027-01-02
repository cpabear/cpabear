---
number: 8.5
title: Set the expectation // before you look
subtitle: Build it in pieces, and decide what's close enough
bear: biplane
voice: Reece
spoken: shine
links: Analytical Procedures: the chapter, practice questions, and simulations
---

## Guess before you open it (hook)

```screen
# An expectation is __@ti1 a number of your own__
logo netflix
[left 38]
image projector 1:1 w=460
[right]
big @nf What did Netflix owe on its notes in 2025?
list plain
- @av On average, about __@av+1.0 $15.1 billion__
- @rt At a fixed rate of about __@rt+0.6 4.75%__
- @ex So we expect about __@ex+0.8* $717 million__ // of interest
small @av Our own estimate, from Netflix, // Form 10-K for 2025, January 2026
--- @bk
# The books say __@ti2=yellow more__
logo netflix
columns h=350 $ lines=1
- @bk+0.1 gray Our expectation | 717
- @bk+0.6 green Netflix's interest expense | ((@bk1 777))
text @g60 __@g60+0.4 $60 million more__
text @gp Is something wrong, or __@gp2* did we miss something__?
small In millions of dollars. Netflix, Form 10-K for 2025
```

This video is about expectations. [ti1] That's a number of your own, that you work out before you look at the books. [nf] Take Netflix. It borrows money by selling notes. [av] In 2025, it owed about $15.1 billion on them, on average, [rt] and the rates came to about 4.75%. [ex] So you could expect about $717 million of interest. [bk] Now you look. The books say [ti2] [bk1] $777 million. [g60] That's $60 million more. [gp] Is something wrong, or [gp2] did we miss something? By the end, you'll know how to find out. [title] In this video, we work out a few numbers like that. [first] First, where does a good expectation come from? [loans] We build one for interest, [limit] decide what's close enough, [pay] and build one for payroll. [reason] Then we test a reason, [rent] and find two mistakes in the rent. [back debt] And we go back to Netflix, and to the national debt.

## Where a good number comes from (first)

```screen
# Write it down __@ti1 before you look__
[left 38]
image sealed-number 1:1 w=480
[right]
list
- (v@wr) @wr __@wr+0.4 First our number__, then the books
- (x@dr) @dr First the books: // our number __@dr2=yellow* moves toward them__
--- @src
# It can come from __@ti2 five places__
table The source | For example
- @s1 The year before | Last year's cost, plus __@s1+1.4 what changed__
- @s2 A budget | If it is a forecast, and __@s2+1.2=yellow not a goal__
- @s3 Another number this year | Interest, from __@s3+1.4 the debt__
- @s4 The industry | If the company __@s4+0.8 is like the others__
- @s5 Something that is not money | Pay, from __@s5+1.6 the number of employees__
--- @who
# Ask who made __@ti3 the data__
cards h=250
- @w1 ![loan] Interest ;; Loan agreements, __@w1+1.0 and the lenders__
- @w2 ![team] Payroll ;; Personnel records, and __@w2+1.0 approved pay__
- @w3 ![keys] Rent ;; __@w3+0.4 Signed leases__
text @w4 Not from __@w4+0.6=yellow* the people who record the expense__
--- @xa
# How exact __@ti4 must it be__?
cards h=250
- @x1 ![magnifier] It is our only test ;; __@x1+1.4* More exact__
- @x2 ![bills] We test some bills, too ;; It can be __@x2+1.2 less exact__
small @xa AICPA: American Institute of CPAs
```

First, a rule. [wr] Write your number down [ti1] before you look. [dr] If you've seen the books first, then every choice you make [dr2] moves your number a little toward them. [src] The rules name [ti2] five places that it can come from. [s1] It can be last year's number, plus what changed. [s2] It can be a budget, as long as that's a real forecast, and not just a goal. [s3] It can be another number from this year, like interest from the debt. [s4] It can be the industry, if the company is like the others. [s5] Or it can be something that isn't money, like pay from the number of employees. [who] Then ask [ti3] who made the data. [w1] For interest, we want the loan agreements, or a letter from the lender. [w2] For payroll, we want the personnel records, and the pay that was approved. [w3] For rent, we want the signed leases. [w4] The best data doesn't come from the people who record the expense. [xa] And [ti4] how exact does your number have to be? The AICPA's rules say that it depends. [x1] If this is your only test of the expense, you need a more exact number. [x2] If you also check some of the bills, it can be less exact.

## Interest, one loan at a time (loans)

```screen
# Cub Co. has __@ti1 two loans__
[left 34]
image oven 1:1 w=420
[right]
big @cu Cub Co., 10 bakeries
svg h=330 w=980
<text x="0" y="40" data-at="l1">$4,000,000 at 5%</text><bar x="0" y="62" width="980" height="56" class="gray" data-at="l1" />
<text x="980" y="182" text-anchor="end" data-at="l2">$1,000,000 at 8%</text><bar x="490" y="204" width="490" height="56" class="green" data-at="l2" />
<text x="0" y="318" class="sm">January</text><text x="490" y="318" class="sm" hl="l3">July 1</text><text x="980" y="318" class="sm" text-anchor="end">December</text>
--- @bd
# Each loan gets __@ti2 its own line__
table Interest | Balance | Rate | Full year | Months | Expected
- @b1 First loan | $4,000,000 | 5% | @b1x $200,000 | @b1y 12 ÷ 12 | @b1y ((@b1y+0.6 $200,000))
- @b2 Second loan | 1,000,000 | 8% | @b2f 80,000 | @b2h __@b2h+0.2 6 ÷ 12__ | @b2x ((@b2x 40,000))
- (total) @b3 We expect | | | | | __@b3+0.6* $240,000__
--- @sh
# One average for both is __@ti3=yellow far too high__
[left 38]
image two-loans 1:1 w=450
[right]
list plain
- @a1 Average balance: $4,500,000
- @a2 Average of 5% and 8%: __@a2+1.4 6.5%__
- @a3 $4,500,000 × 6.5% = ((@a3x=black $292,500))
text @ti3 That's __@ti3+0.8=yellow $52,500 too high__
text @a4 It counts the small loan __@a4+0.8=yellow* as much as the big one__
```

Let's build one. [cu] Cub Co. is a private company that runs 10 bakeries. [ti1] It has two loans. [l1] It owed $4,000,000 at 5%, all year. [l2] And it borrowed $1,000,000 more at 8%, [l3] on July 1. [bd] Give each loan [ti2] its own line. [b1] $4,000,000 at 5% is [b1x] $200,000, [b1y] and that's for all of the year. [b2] $1,000,000 at 8% is [b2f] $80,000 for a whole year, [b2h] but it's only half a year, [b2x] so $40,000. [b3] Together, we expect $240,000. [sh] What if you're in a hurry, and you use averages? [a1] The average balance is $4,500,000. [a2] The average of the two rates is 6.5%. [a3] Multiply them, and you get [a3x] $292,500. That's [ti3] $52,500 too high. [a4] It counts the small loan as much as the big one.

## What is close enough (limit)

```screen
# Decide __@ti1 how far off__ is too far
[left 38]
image plan 1:1 w=440
[right]
big @no What the rules say
list plain
- @no1 No percentage, from __@no1+0.4=yellow the AICPA or the PCAOB__
- @no2 It depends on __@no2+0.4 materiality__
- @no3 And on __@no3+0.4 how much this test has to prove__
small @no PCAOB: Public Company Accounting Oversight Board
--- @gv
# Federal auditors __@ti3 have a guide__
table The federal guide | How far off is fine
- @gv1 This is your only test | __@gv1+1.4* 20%__ or less of __@gvp performance materiality__
- @gv2 You test details, too | __@gv2+0.8* 30%__ or less
text @gv3 More to prove, so __@gv3+0.6 a smaller limit__
small @gv Government Accountability Office and the federal inspectors general, // Financial Audit Manual, June 2026
--- @cb
# For Cub Co., it's __@ti2 $30,000__
svg h=370
<path d="M0 180H1580" stroke="var(--line)" stroke-width="4" />
<g data-at="band"><rect x="320" y="130" width="940" height="100" fill="var(--tint)" /><rect x="320" y="130" width="4" height="100" fill="var(--green)" /><rect x="1256" y="130" width="4" height="100" fill="var(--green)" /><text x="322" y="290" text-anchor="middle">$210,000</text><text x="1258" y="290" text-anchor="middle">$270,000</text></g>
<path d="M790 114V246" stroke="var(--green)" stroke-width="6" /><text x="790" y="42" text-anchor="middle">We expect</text><text x="790" y="88" text-anchor="middle">$240,000</text>
<g data-at="dot" data-hide="1"><circle cx="884" cy="180" r="14" fill="var(--text)" /><text x="884" y="290" text-anchor="middle">The books</text><text x="884" y="336" text-anchor="middle" hl="dot+0.6">$246,000</text></g>
text @pm 20% of performance materiality, $150,000, is __@pm2 $30,000__
text @six __@six+0.4 $6,000 off__, and inside the limit, so __@in* we accept it__. __@od* The limit came first.__
```

Now, before we look, [ti1] how far off is too far? [no] [no1] The rules of the AICPA and the PCAOB don't give a percentage. [no2] They say that it depends on materiality, [no3] and on how much this one test has to prove. [gv] But the people who audit the federal government [ti3] have a guide. [gv1] If this is your only test, stay at 20% or less of performance materiality. [gvp] That's a number below materiality, which leaves room for mistakes that nobody finds. [gv2] If you test the details, too, you can go up to 30%. [gv3] So the more this test has to prove, the smaller the limit. [cb] For Cub, [pm] performance materiality is $150,000, and we take 20% of it. [pm2] So our limit is [ti2] $30,000, [band] up or down. [dot] Now we can look. The books say $246,000. [six] That's $6,000 off, [in] so we accept it. And notice the order. [od] We chose the limit first, because once you know the gap, it's easy to choose a limit that fits.

## Payroll, a piece at a time (pay)

```screen
# A new piece starts __@ti1 when something changes__
timeline 0..12
- @p1 span gray 0..6 60 people, $4,000 a month
- @p2 span green 6..9 Raise: $4,200
- @p3 span green 9..12 70 people
- @p1 0 w=220 January
- @p2 6 w=200 July
- @p3 9 w=240 October
text @p4 A raise, and then 10 more people: __@p5* the year has 3 pieces__
--- @tb
# Three pieces make __@ti2 the year__
table Payroll | Employees | Monthly pay | Months | Expected
- @t1 January to June | 60 | $4,000 | 6 | ((@t1x $1,440,000))
- @t2 July to September | 60 | 4,200 | 3 | ((@t2x 756,000))
- @t3 October to December | 70 | 4,200 | 3 | ((@t3x 882,000))
- (total) @t4 We expect | | | | __@t4+0.6* $3,078,000__
--- @ro
# One month times 12 is __@ti4=yellow $198,000 too low__
columns h=380 $ lines=2
- @ro1 gray January's pay, // times 12 | ((@ro1x=black 2880000))
- @ro2 green Our three // pieces | ((@ro2+0.6 3078000))
text @ro3 It misses the raise, and __@ro3+0.8=yellow the 10 new people__
--- @lk
# The books are __@ti3=yellow $112,000 higher__
svg h=350
<path d="M0 160H1580" stroke="var(--line)" stroke-width="4" />
<rect x="180" y="110" width="330" height="100" fill="var(--tint)" /><rect x="180" y="110" width="4" height="100" fill="var(--green)" /><rect x="506" y="110" width="4" height="100" fill="var(--green)" />
<path d="M345 94V226" stroke="var(--green)" stroke-width="6" /><text x="345" y="26" text-anchor="middle">We expect</text><text x="345" y="72" text-anchor="middle">$3,078,000</text><text x="345" y="270" text-anchor="middle">$30,000 either way</text>
<g data-at="lk+0.6" data-hide="1"><circle cx="961" cy="160" r="14" fill="var(--text)" /><text x="961" y="270" text-anchor="middle">The books</text><text x="961" y="316" text-anchor="middle">$3,190,000</text></g>
text @pc Only 3.6% apart, but __@pc2=yellow* almost four times the limit__
--- @sp
# 12 months do not mean __@ti5=yellow 12 limits__
blocks 12 ;; January | December
- @sp1 gray 12
eq @sp2 $25,000 | × 12 months | @sp3 = ((@sp3x=black $300,000))
text @sp4 Each month is under $30,000. __@sp4+1.0=yellow* The year is not.__
```

Next, payroll. In January, [p1] Cub had 60 employees, at $4,000 a month. [p2] In July, everybody got a raise, to $4,200. [p3] And in October, 10 more people started, so that's 70. [p4] Each time [ti1] something changes, we start a new piece, [p5] so this year has three. [tb] [t1] For the first six months, that's 60 people, times $4,000, times 6. [t1x] $1,440,000. [t2] The next three months [t2x] add $756,000. [t3] And the last three, with 70 people, [t3x] add $882,000. [t4] So for [ti2] the year, we expect $3,078,000. [ro] What if we took January, and just multiplied it by 12? [ro1] That's [ro1x] $2,880,000, and it's [ti4] $198,000 too low. [ro2] Our three pieces are better, [ro3] because January knows nothing about the raise, or about the 10 new people. [lk] Now we look. The books say $3,190,000. That's [ti3] $112,000 more. [pc] It's only 3.6%, and that sounds small. [pc2] But it's almost four times our limit. That's why the limit is an amount, and not a percentage. [sp] Could we look at each month, with $30,000 for each one? Looking at each month is good, but [ti5] we don't get 12 limits. [sp1] Say that every month is off by $25,000, in the same direction. [sp2] Over the year, [sp3] that's [sp3x] $300,000. [sp4] So look at each month, and then at the sum.

## A reason needs an amount (reason)

```screen
# "We were busy" is __@ti1=yellow not an amount__
[left 42]
image review-talk 1:1 w=520
[right]
list
- (x@ot) @ot "There was a lot of overtime." // __@ot+2.0=yellow How much?__
- (v@am) @am 2,500 hours × $36 is __@amx* $90,000__
--- @ck
# Then we __@ti2 check it__
[left 38]
image time-cards 1:1 w=460
[right]
list
- (v@k1) @k1 The hours, against // __@k1+0.8 approved time sheets__
- (v@k2) @k2 The rates, against // __@k2+0.6 approved pay__
--- @ad
# Now, how much is __@ti3 still unexplained__?
stack max=112000 The gap in payroll
- @g0 gray 112000 $112,000
stack max=112000 After the overtime
- @g1 green 90000 __@g1+0.6 $90,000__ ;; Overtime
- @g2 gray 22000 ((@g2+0.4=black $22,000)) ;; Left over
text @g3 Under $30,000, so __@g3+0.6* we can stop__
--- @no9
# If nobody can explain it, __@ti4 there are two ways on__
cards h=250
- @z1 ![calculator-tape] A better number ;; __@z1+0.6 More exact__, // and compare again
- @z2 ![pay-stubs] The details ;; Test __@z2+0.6 the payroll itself__
```

So we ask why. [ot] Management says, "We were busy, so there was a lot of overtime." That may be true, but [ti1] it isn't an amount. How much overtime? [am] The records show 2,500 hours, at about $36 an hour. [amx] That's $90,000. [ck] And we don't just believe it. [ti2] We check it. [k1] We take some of the hours, and agree them to time sheets that a manager approved. [k2] And we agree the rates to the pay that was approved. [ad] Then we compare again. [g0] The gap was $112,000. [g1] The overtime explains $90,000 of it. [g2] That [ti3] leaves $22,000, [g3] and it's inside our limit. [no9] What if nobody can explain a gap? Then [ti4] there are two ways to go on. [z1] We can build a more exact number, and compare again. [z2] Or we can stop guessing, and test the payroll itself, starting with some of the paychecks.

## Two mistakes in the rent (rent)

```screen
# In total, the rent __@ti1 looks right__
svg h=330
<many picture="bakery" count="10" across="10" x="0" y="10" size="140" step="157" green="10" data-at="r0" />
<text x="0" y="240" data-at="r1">10 bakeries × $6,000 × 12 months</text><text x="1580" y="240" text-anchor="end" data-at="r1x">$720,000</text>
<text x="0" y="306" data-at="r2">The books</text><text x="1580" y="306" text-anchor="end" data-at="r2">$718,000</text>
text @r3 Only __@r3+0.4 $2,000 apart__
--- @by
# One bakery at a time, __@ti2=yellow two are wrong__
table Rent | We expect | The books | Gap
- @y1 Eight bakeries | $576,000 | $576,000 | $0
- @y2 Oak Street | 72,000 | 36,000 | ((@y2x -36,000))
- @y3 Main Street | 72,000 | 106,000 | ((@y3x +34,000))
- (total) @y4 Total | $720,000 | $718,000 | __@y4+0.8=yellow* -$2,000__
--- @wy
# Each one has __@ti3 its own story__
cards h=290
- @o1 ![bakery-renovation] Oak Street ;; Closed for repairs in July, // but __@o2=yellow still owed the rent__
- @m1 ![empty-bakery] Main Street ;; A deposit for a new place // __@m2=yellow is not rent__
text @hd One total can hide them, so __@hd+1.0* split it up__
```

Now the rent. [r0] Cub has 10 bakeries, [r1] and each one costs $6,000 a month. [r1x] So we expect $720,000. [r2] The books say $718,000. [r3] That's $2,000 apart, so it [ti1] looks right. [by] But let's take one bakery at a time. [y1] Eight of them are fine. [y2] On Oak Street, the books are [y2x] $36,000 too low. [y3] And on Main Street, they're [y3x] $34,000 too high. [ti2] Both of those are over our limit, [y4] and in the total, they almost cancel out. [wy] What [ti3] happened? [o1] In July, Oak Street closed for repairs, and Cub stopped recording its rent. [o2] But it still owed it. [m1] On Main Street, Cub paid a deposit for next year's bakery. [m2] It gets that money back one day, so it isn't rent. [hd] A big total can hide mistakes like these. So split it up, by place or by month.

## Back to Netflix (back)

```screen
# Netflix's reason has __@ti1 an amount__
logo netflix
[left 38]
image bridge 1:1 w=450
[right]
list
- (x@n1) @n1 "We borrowed more." // __@n1b=yellow Its notes went down__: // $15.7 billion to $14.5 billion
- (v@n2) @n2 It arranged a $59 billion loan, // and __@n2b borrowed none of it__ that year
- (v@n3) @n3 Arranging it added // __@n3+1.4* about $60 million__ of interest expense
small @n2 Netflix, Form 10-K for 2025, January 2026
--- @cl
# With that, the gap is __@ti2 almost gone__
logo netflix
stack max=777 In the books, in millions of dollars
- @c0 gray 777 $777
stack max=777 What we can explain
- @c1 green 717 $717 ;; Interest on the notes
- @c2 green 60 __@c2+0.4* $60__ ;; The new loan
text @c3 An auditor would still __@c3+0.8 read the loan agreement__
```

So what about Netflix? Its books were $60 million higher than we expected. [n1] It can't say, "We borrowed more," because [n1b] its notes went down that year, from $15.7 billion to $14.5 billion. [n2] But its report has [ti1] a reason with an amount. In December, it arranged a loan of $59 billion, to buy another company. [n2b] By the end of the year, it hadn't borrowed any of it, [n3] but arranging the loan added about $60 million to its interest expense. [cl] [c0] So of the $777 million, [c1] $717 million is the interest that we expected, [c2] and $60 million is the new loan. That's [ti2] almost all of it. [c3] An auditor would still read the loan agreement, and check the fees.

## A small percentage of a big number (debt)

```screen
# The government owes __@ti3 trillions__
[left 38]
image government 1:1 w=450
[right]
big @o1 Federal debt held by the public
list plain
- @o2 End of fiscal 2025: __@o2+1.6 $30.3 trillion__
- @o3 End of fiscal 2026: __@o3+1.0* $32.4 trillion__
small @o1 Government Accountability Office, // report GAO-27-108795, November 2026
--- @d0
# For its interest, we are __@ti1 only 4% off__
columns h=380 $ lines=1
- @d1 gray Our expectation for 2026 | 1043
- @d2 green The recorded interest | ((@d2+0.6 1084))
text @d3 4% here is __@d3+0.8=yellow* about $40 billion__
small In billions of dollars. Our estimate, from GAO-27-108795, November 2026
--- @ms
# This time, __@ti2 we left something out__
[left 38]
image bond 1:1 w=430
[right]
list plain
- @i1 Some bonds __@i1+0.6 grow with prices__
- @i2 That added __@i2+1.2 $70 billion__ in fiscal 2026
- @i3 Our rates __@i3+0.5=yellow did not include it__
text @i4 A gap can mean the books are wrong, // or __@i4+1.8* our number is__
```

One more, and it's a big one. [o1] How much interest does the government pay? [o2] In 2025, it owed the public [ti3] $30.3 trillion, [o3] and a year later, $32.4 trillion. [d0] So we took each kind of bond, times its average rate. [d1] We expected about $1,043 billion of interest for 2026. [d2] The government recorded $1,084 billion. [d3] That's [ti1] only 4% apart, but here, 4% is about $40 billion. [ms] And this time, [ti2] we left something out. [i1] On some government bonds, the amount that's owed goes up when prices go up. [i2] In 2026, that added $70 billion, [i3] and our rates didn't include it. That's more than the whole gap, so our number was rough in other ways, too. [i4] So a gap can mean that the books are wrong, or that our own number is.

## Recap (recap)

```screen
# Expect first, __@ti1 and then look__
recap
- @r1 :pen-line: Your number | Written down __@r1b* before you look__
- @r2 :database: The data | Not from __@r2b* the people who record it__
- @r3 :puzzle: The pieces | A new one when __@r3b* something changes__
- @r4 :ruler: The limit | An amount, __@r4b* set in advance__
- @r5 :message-circle: A reason | With an amount, and __@r5b* checked__
- @r6 :split: A big total | Split it, because __@r6b* mistakes cancel out__
```

So here's how to build a good expectation. [r1] Write your number down [r1b] before you [ti1] look. [r2] Take the data from somewhere other than [r2b] the people who record the expense. [r3] Build it in pieces, and start a new one when [r3b] something changes. [r4] Decide [r4b] in advance how far off is too far, as an amount. [r5] When somebody gives you a reason, ask for the amount, [r5b] and check it. [r6] And split a big total, because mistakes can [r6b] cancel out.

## Send-off (outro)

[links] The next time you open a bill, try it: guess first. [next] Next time, we put two numbers from the books side by side, and see which ratios point to trouble. [date] Let this one sink in first.
