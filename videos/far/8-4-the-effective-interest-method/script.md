---
number: 8.4
title: Bonds 2: the effective interest method
subtitle: Interest expense, line by line
bear: chart
voice: Boyd
spoken: shine
links: Long-Term Liabilities and Bonds Payable: the chapter, practice questions, and simulations
---

## Expense is not the same as cash (hook)

```screen
# The cash paid is __@ti1=yellow not always the expense__
[left 52]
image pay-and-write 4:3 w=660
[right]
list plain
- @csh The interest a company __@csh2+0.4 pays__
- @exp The interest a company __@exp2+0.4 records__
- @eim The effective interest method // __@eim2* finds the second one__
--- @ap
# Apple gives __@ap2 two rates for each bond__
logo apple
table Its bonds due in 2043 | Rate | What it sets
- @st43 __@st43+0.2 Stated rate__ | ((@s43 3.85%)) | @cs __@cs+0.2 The cash paid__
- @ef43 __@ef43+0.2 Effective rate__ | ((@e43 3.91%)) | @ex __@ex+0.2* The expense__
text @hi It is higher because they __@hi2* sold for less than face value__
small From Apple's Form 10-K for fiscal 2013
```

When a company sells bonds, the interest that it [csh] [csh2] pays, and the interest that it [exp] [exp2] records as an expense, are [ti1] not always the same number. The effective interest method [eim] is how you [eim2] find the second one. [ap] Look at Apple's annual report for 2013. It gives [ap2] two rates for each of its bonds. For the ones due in 2043, [st43] the stated rate is [s43] 3.85%, and that sets [cs] the cash that Apple pays. [ef43] The effective rate is [e43] 3.91%, and that sets [ex] its interest expense. [hi] Why is the second one higher? Because those bonds [hi2] sold for a little less than their face value. [title] In this video, we'll see [rates] what each rate does, [steps] take one period in four steps, and [entry] record it. Then we'll go [schedule] down the whole schedule, and [year] look at the statements. After that, we'll turn it around with [premium] a premium, compare it with [straight] straight-line, and see what to do when [yearend] the year ends between two payments.

## What each rate is for (rates)

```screen
# Grizzly Inc. sells bonds __@ti1 to open new stores__
[left 38]
image second-store 1:1 w=500
[right]
table | Amount
- @fv __@fv+0.2 Face value__, due in five years | $500,000
- @got __@got+0.2 Cash it receives__ | ((@gotn $461,391))
- @st __@st+0.2 Stated rate__ | 8%
- @mk __@mk+0.2 Market rate__ | 10%
- @dis __@dis+0.2 The discount__ | ((@disn $38,609))
--- @jobs
# Two rates, and __@ti2 two jobs__
buckets h=190
- @j1 ![cash] __@j1+0.2 The stated rate__, 8%
  - @j1b Goes with the __@j1c* face value__
  - @j1d Gives you __@j1e the cash__
- @j2 ![ledger] __@j2+0.2 The market rate__, 10%
  - @j2b Goes with the __@j2c* carrying value__
  - @j2d Gives you __@j2e the expense__
text @day Use the market rate __@day2* from the day of the sale__, for all five years
```

Grizzly Inc. sells camping gear, and it sells some bonds [ti1] to open new stores. [fv] The face value is $500,000, due in five years. [got] Grizzly receives only [gotn] $461,391, [st] because the bonds pay 8%, [mk] and investors wanted 10%. [dis] So there's a discount of [disn] $38,609. [jobs] Now there are two rates, and each one has [ti2] its own job. [j1] The stated rate [j1b] goes with [j1c] the face value, [j1d] and it gives you [j1e] the cash. [j2] The market rate [j2b] goes with [j2c] the carrying value. That's what Grizzly owes on its books, after the discount. [j2d] And it gives you [j2e] the expense. [day] Use the market rate from [day2] the day the bonds were sold. It stays the same for all five years, even if the market moves.

## One period, in four steps (steps)

```screen
# The first six months, __@ti1 in four steps__
table | How | Amount
- @a1 1. __@a1+0.2 Interest expense__ | @a1h $461,391 × 5% | @a1h ((@a1n $23,070))
- @a2 2. __@a2+0.2 Cash paid__ | @a2h $500,000 × 4% | @a2h ((@a2n $20,000))
- @a3 3. __@a3+0.2 Discount amortized__ | @a3h The difference | @a3h ((@a3n $3,070))
- @a4 (double) 4. __@a4+0.2 New carrying value__ | @a4h $461,391 + $3,070 | @a4h ((@a4n $464,461))
small @half Paid twice a year: half of 10% is 5%, and half of 8% is 4%
--- @br
# What it owes goes up __@ti2* by the part it did not pay__
bridge h=400 min=450000 max=490000 $
- @b1 (start) On day one | 461391
- @b2 Interest | ((@b2n +23070))
- @b3 Cash paid | ((@b3n -20000))
- @b4 (total) Six months later | ((@b4n 464461))
small @br The columns start at $450,000
--- @wt
# Part of the interest __@ti3* waits until the end__
[left 38]
image interest-waits 1:1 w=500
[right]
list plain
- @w1 Interest for six months: __@w1n $23,070__
- @w2 Paid now: __@w2n $20,000__
- @w3 Paid later: __@w3n $3,070__
text @w4 It got __@w4b $461,391__, // and pays back __@w4c* $500,000__
--- @mis
# Two wrong answers that __@ti4=yellow look right__
table What went wrong | Interest expense
- @r1 5% of __@r1f=yellow the face value__ | ((@r1n $25,000))
- @r2 5% of what it owes __@r2f=yellow after the payment__ | ((@r2n $23,223))
- @r3 (total) 5% of what it owed __@r3f at the start__ | $23,070
```

Let's take the first six months, [ti1] in four steps. Interest is paid twice a year, [half] so use half of each rate. [a1] Step one is the expense. [a1h] $461,391, times 5%, is [a1n] $23,070. [a2] Step two is the cash. [a2h] $500,000, times 4%, is [a2n] $20,000. [a3] Step three is [a3h] the difference, [a3n] $3,070. That much of the discount is now amortized. [a4] Step four adds it to the carrying value, [a4h] and that makes [a4n] $464,461. [br] Why does the debt go up? Think of it as any other loan. [b1] Grizzly owes $461,391. [b2] The interest adds [b2n] $23,070. [b3] Then Grizzly pays [b3n] $20,000, which isn't enough to cover the interest. [ti2] So the part that it didn't pay is added to the debt, [b4] and now it owes [b4n] $464,461. [wt] In other words, part of the interest [ti3] waits. [w1] Out of [w1n] $23,070, [w2] Grizzly pays [w2n] $20,000 now. [w3] The other [w3n] $3,070 is paid later. [w4] Remember, Grizzly got only [w4b] $461,391, but it pays back [w4c] $500,000. [mis] Two mistakes give answers that [ti4] look right. [r1] If you take 5% of [r1f] the face value, you get [r1n] $25,000. But Grizzly didn't borrow that much. [r2] And if you take 5% of what it owes [r2f] after the payment, you get [r2n] $23,223. That's the expense for the next six months. [r3] So use what Grizzly owed [r3f] at the start.

## The entry for six months (entry)

```screen
# Debit __@ti1* the whole expense__, and not only the cash
journal June 30, Year 1
- @e1 Dr __@e1+0.3 Interest expense__ | 23,070
- @e2 Cr __@e2+0.3 Discount on bonds payable__ | 3,070
- @e3 Cr __@e3+0.3 Cash__ | 20,000
--- @ta
# The discount goes down, so __@ti2* the carrying value goes up__
[left 56]
tacct Discount on bonds payable
- @t1 left Day one | 38,609
- @t2 right June 30 | ((@t2+0.3 3,070))
- @t3 left (total) Left | ((@t3+0.3 35,539))
[right]
list plain
- @t4 Bonds payable // __@t4b stays at $500,000__
- @t5 Carrying value // $500,000 - $35,539 // __@t5b* = $464,461__
```

Here's the entry. [e1] Debit interest expense for [ti1] the whole $23,070, and not only the cash. [e2] Credit the discount for $3,070, [e3] and credit cash for $20,000. [ta] Now look at the discount account. [t1] It had a debit balance of $38,609. [t2] The entry takes out $3,070, [t3] and that leaves $35,539. [t4] Bonds payable [t4b] stays at $500,000. [t5] Take off what's left of the discount, and you're at [t5b] $464,461 again. When the discount goes down, [ti2] the carrying value goes up.

## Down the schedule (schedule)

```screen
# Each line starts __@ti1* where the last one ended__
table Period | Starts at | Expense, 5% | Cash | Amortized | Ends at
- @p1 1 | $461,391 | $23,070 | $20,000 | $3,070 | __@p1e $464,461__
- @p2 2 | __@p2b $464,461__ | @p2x __@p2x+0.2 $23,223__ | @p2c $20,000 | @p2a __@p2a+0.2 $3,223__ | @p2e __@p2e+0.2 $467,684__
- @p3 3 | $467,684 | @p3x __@p3x+0.2 $23,384__ | @p3c $20,000 | @p3a __@p3a+0.2 $3,384__ | @p3e __@p3e+0.2 $471,068__
--- @yrs
# Interest expense __@ti5 goes up every year__
columns h=380 $
- (legend) green Interest expense
- @y1 Year 1 | 46293
- @y1+0.5 Year 2 | 46937
- @y1+1 Year 3 | 47649
- @y1+1.5 Year 4 | 48433
- @y1+2 Year 5 | 49297
text @yt Total: __@yt2 $238,609__, or $200,000 of coupons + __@yt3* the $38,609 discount__
--- @end10
# Ten periods later, it owes __@ti2* the face value__
[left 38]
image to-the-top 1:1 w=500
[right]
table | Period 10
- @z1 __@z1+0.2 Starts at__ | $495,238
- @z2 __@z2+0.2 Expense__ | $24,762
- @z3 __@z3+0.2 Amortized__ | $4,762
- @z4 (double) __@z4+0.2 Ends at__ | ((@z4n $500,000))
--- @due
# Then Grizzly Inc. __@ti3 pays the bonds back__
journal At maturity
- @m1 Dr __@m1+0.3 Bonds payable__ | 500,000
- @m2 Cr __@m2+0.3 Cash__ | 500,000
text @m3 No discount is left, so __@m3b* no gain or loss__
```

From here, it's the same four steps again and again. [p1] The first line ended at [p1e] $464,461. [p2] So that's where the second one [p2b] starts. Each line starts [ti1] where the last one ended. [p2x] 5% of that is $23,223. [p2c] The cash is the same, [p2a] so $3,223 is amortized, [p2e] and it ends at $467,684. [p3] In period three, [p3x] the expense is $23,384, [p3c] [p3a] $3,384 is amortized, [p3e] and it ends at $471,068. [yrs] Now add up the two periods in each year. [y1] Interest expense [ti5] goes up every year, because Grizzly owes more every year. [yt] In all, it's [yt2] $238,609. That's the coupons, plus [yt3] the discount. [end10] Now go to the last line. [z1] Period ten starts at $495,238. [z2] The expense is $24,762, [z3] $4,762 is amortized, [z4] and it ends at [z4n] $500,000. That's [ti2] the face value, and it's what Grizzly has to pay. [due] So at maturity, the last entry is short. [ti3] [m1] Debit bonds payable, [m2] and credit cash, for $500,000. [m3] There's no discount left, so there's [m3b] no gain and no loss.

## Year 1 on the statements (year)

```screen
# Year 1 has __@ti1* two periods of interest__
statement Grizzly Inc. ;; Income statement | Year 1
- @i1 __@i1+0.2 Operating income__ | $200,000
- @i2 __@i2+0.2 Interest expense__ | (46,293)
- @i3 (double) __@i3+0.2 Income before taxes__ | $153,707
text @sum The expense: __@sum2 $23,070 + $23,223__
--- @bs
# The debt at the end of Year 1: __@ti6 $467,684__
statement Grizzly Inc. ;; Balance sheet, December 31 | Year 1
- @s1 __@s1+0.2 Bonds payable__ | $500,000
- @s2 __@s2+0.2 Less unamortized discount__ | (32,316)
- @s3 (double) __@s3+0.2* Bonds payable, net__ | $467,684
text @s4 The same as __@s4b the end of period 2__ on the schedule
--- @cf
# On the statement of cash flows, __@ti2 only cash counts__
buckets h=190
- @c1 ![cash] __@c1+0.2 Interest paid__: $40,000
  - @c1b In __@c1c operating activities__
- @c2 ![calculator-tape] __@c2+0.2 Discount amortized__: $6,293
  - @c2b An expense, __@c2c=yellow but no cash__
  - @c2d The indirect method __@c2e* adds it back__
```

What does a reader of the statements see? Year 1 has [ti1] two periods of interest. [i1] Start with operating income, [i2] and subtract interest expense of $46,293. [sum] That's [sum2] the first two lines of the schedule. [i3] And you have income before taxes. [bs] On the balance sheet, [s1] the bonds are still $500,000. [s2] The discount is down to $32,316, [s3] so the net amount is [ti6] $467,684. [s4] That's [s4b] where the second line of the schedule ended. [cf] On the statement of cash flows, [ti2] only cash counts. [c1] Grizzly paid $40,000 of interest, [c1b] and that's in [c1c] operating activities. [c2] The other $6,293 is the discount that it amortized. [c2b] It lowered net income, but [c2c] no cash went out. [c2d] So the indirect method [c2e] adds it back.

## Turn it around: a premium (premium)

```screen
# The same bonds, when __@ti0 the market rate is 6%__
[left 38]
image coins 1:1 w=460
[right]
table | Amount
- @q1 __@q1+0.2 Cash it receives__ | ((@q1n $542,651))
- @q2 __@q2+0.2 The premium__ | ((@q2n $42,651))
- @q3 __@q3+0.2 Market rate for six months__ | ((@q3n 3%))
--- @tb
# With a premium, the expense is __@ti1* less than the cash__
table The market rate is 6% | How | Amount
- @a1 1. __@a1+0.2 Interest expense__ | $542,651 × 3% | ((@a1n $16,280))
- @a2 2. __@a2+0.2 Cash paid__ | $500,000 × 4% | ((@a2n $20,000))
- @a3 3. __@a3+0.2 Premium amortized__ | The difference | ((@a3n $3,720))
- @a4 (double) 4. __@a4+0.2 New carrying value__ | $542,651 - $3,720 | ((@a4n $538,931))
--- @j0
# The premium __@ti2 goes down with a debit__
journal June 30, Year 1
- @e1 Dr __@e1+0.3 Interest expense__ | 16,280
- @e2 Dr __@e2+0.3* Premium on bonds payable__ | 3,720
- @e3 Cr __@e3+0.3 Cash__ | 20,000
text @e4 The premium is a credit, so __@e5* a debit makes it smaller__
--- @ch
# Either way, __@ti3* the amortization gets bigger__
chart h=560 x=1..10 y=14..26:2 $ xt="1 Period 1, 10 Period 10" right=190
- @cl line gray 1,20 10,20 at=2.6,21.1 ;; Cash paid, $20,000
- @dl line green 1,23.07 2,23.22 3,23.38 4,23.55 5,23.73 6,23.92 7,24.11 8,24.32 9,24.54 10,24.76 at=5.5,25.3 ;; Expense, with a discount
- @pl line dark 1,16.28 2,16.17 3,16.05 4,15.94 5,15.81 6,15.69 7,15.56 8,15.42 9,15.29 10,15.15 at=5.5,17.5 ;; Expense, with a premium
- @sp line green 10,20 10,24.76
- @sp line dark 10,15.15 10,20
- @sp note 8.6,22.2 ;; Amortized
- @sp note 8.6,18.9 ;; Amortized
small @ch Interest expense and cash for each period, in thousands of dollars
--- @cmp
# The amount amortized __@ti4 goes up both ways__
table As time goes by | Discount | Premium
- @g1 __@g1+0.2 Carrying value__ | Goes up | @g1p Goes down
- @g2 __@g2+0.2 Interest expense__ | Goes up | @g2p Goes down
- @g3 __@g3+0.2 Cash paid__ | Stays the same | @g3p Stays the same
- @g4 __@g4+0.2 Amount amortized__ | __@g4d Goes up__ | @g4p __@g4q* Goes up__
```

Now turn it around. Say that [ti0] the market rate is 6%. [q1] The same bonds sell for [q1n] $542,651, [q2] and that's a premium of [q2n] $42,651. [q3] Half of 6% is [q3n] 3%. [tb] The four steps don't change. [a1] The expense is 3% of what Grizzly owes, [a1n] $16,280. [a2] The cash is still [a2n] $20,000. So this time, the expense is [ti1] less than the cash. [a3] The difference, [a3n] $3,720, is premium that's amortized. [a4] Subtract it, and the carrying value [a4n] goes down to $538,931. [j0] In the entry, [e1] debit interest expense for $16,280. [e2] Then [ti2] debit the premium for $3,720, [e3] and credit cash for $20,000. [e4] The premium has a credit balance, so [e5] a debit makes it smaller. [ch] Here are all ten periods. [cl] The cash is a flat line, at $20,000. [dl] With a discount, the expense starts above it, and goes up. [pl] With a premium, it starts below, and goes down. [sp] The space between each line and the cash is the amount amortized. And look: [ti3] it gets bigger either way. [cmp] So as time goes by, [g1] the carrying value goes up with a discount, [g1p] and down with a premium. [g2] Interest expense [g2p] does the same. [g3] The cash [g3p] stays the same. [g4] But the amount amortized [g4d] goes up for a discount, [g4p] and it [g4q] goes up for a premium, too. [ti4] That's the one people miss.

## What about straight-line? (straight)

```screen
# Straight-line: __@ti1 the same amount__ each period
[left 38]
image calculator-tape 1:1 w=460
[right]
list plain
- @l1 The discount: __@l1b $38,609 ÷ 10 = $3,861__
- @l2 The cash: __@l2b $20,000__
- @l3 The expense: __@l3b* $23,861, every period__
--- @cm
# Straight-line is __@ti2=yellow wrong at both ends__
table Interest expense | Effective interest | Straight-line | The error
- @x1 __@x1+0.2 First period__ | $23,070 | $23,861 | __@x1n=yellow $791 too high__
- @x2 __@x2+0.2 Last period__ | $24,762 | $23,861 | __@x2n=yellow $901 too low__
- @x3 (double) __@x3+0.2 All ten periods__ | $238,609 | $238,609 | None
text @x4 At first, net income is __@x4b=yellow too low__. Later, it is __@x4c=yellow too high__
--- @ok
# So can a company use it?
[left 38]
image scale 1:1 w=460
[right]
list ticks
- (v@y1) When the difference // __@y1b* is not material__
- (x@y2) Because it is __@y2b=yellow easier__
text @ex On the exam: __@ex2 effective interest__, // unless the question says straight-line
```

You'll also see the straight-line method. [ti1] It amortizes the same amount each period. [l1] $38,609, divided by ten periods, is [l1b] $3,861. [l2] Add the cash, [l2b] [l3] and the expense is [l3b] $23,861, every period. [cm] Compare the two. [x1] In the first period, straight-line's expense is [x1n] $791 too high. [x2] In the last one, it's [x2n] $901 too low. So it's [ti2] wrong at both ends. [x3] Over all ten periods, the total is the same. [x4] But at first, net income is [x4b] too low, and later, it's [x4c] too high. [ok] So can a company use it? [y1] Yes, but only when the difference from the effective interest method [y1b] isn't material. [y2] Being [y2b] easier isn't a reason. [ex] On the exam, use [ex2] effective interest, unless the question tells you to use straight-line.

## When the year ends between payments (yearend)

```screen
# What if the bonds were sold __@ti1 on October 1__?
timeline 0..6 pad=140 w=300
- @o1 0 ^ October 1 ;; Sold
- @o2 3 ^ December 31 ;; __@o2b The year ends__
- @o3 6 ^ April 1 ;; __@o3b First payment__
text @thr Three of the six months __@thr2* belong to Year 1__
--- @hf
# Half of the period, so __@hf2* half of everything__
[left 36]
image calendar 1:1 w=440
[right]
table | 6 months | 3 months
- @h1 __@h1+0.2 Interest expense__ | $23,070 | ((@h1n $11,535))
- @h2 __@h2+0.2 Coupon__ | $20,000 | ((@h2n $10,000))
- @h3 __@h3+0.2 Discount amortized__ | $3,070 | ((@h3n $1,535))
--- @j1
# Year 1 needs __@ti2* both parts of its interest__
journal December 31, Year 1
- @e1 Dr __@e1+0.3 Interest expense__ | 11,535
- @e2 Cr __@e2+0.3 Interest payable__ | 10,000
- @e3 Cr __@e3+0.3* Discount on bonds payable__ | 1,535
--- @j2
# In April, __@ti3 the rest of it__
journal April 1, Year 2
- @f1 Dr __@f1+0.3 Interest expense__ | 11,535
- @f2 Dr __@f2+0.3 Interest payable__ | 10,000
- @f3 Cr __@f3+0.3 Discount on bonds payable__ | 1,535
- @f4 Cr __@f4+0.3 Cash__ | 20,000
--- @y2
# Year 2's expense comes from __@ti5* three lines__
table Interest expense in Year 2 | How | Amount
- @u1 __@u1+0.2 January to March__ | $23,070 ÷ 2 | ((@u1n $11,535))
- @u2 __@u2+0.2 April to September__ | All of period 2 | ((@u2n $23,223))
- @u3 __@u3+0.2 October to December__ | $23,384 ÷ 2 | ((@u3n $11,692))
- @u4 (double) __@u4+0.2 Year 2__ | | ((@u4n $46,450))
--- @fg
# What if Grizzly Inc. __@ti4=yellow forgets the entry__?
[left 38]
image books-close 1:1 w=500
[right]
list plain
- @k1 Year 1's expense: __@k1b $11,535 too low__
- @k2 Income before taxes: __@k2b=yellow $11,535 too high__
- @k3 Liabilities: __@k3b $11,535 too low__
```

One more thing. Payments don't always line up with the end of the year. [o1] Say that Grizzly sold the same bonds [ti1] on October 1. [o2] On December 31, [o2b] the year ends, [o3] but the first payment isn't [o3b] until April 1. [thr] So three of the six months [thr2] belong to Year 1. [hf] That's half of the period, so take [hf2] half of everything. [h1] Half of the expense is [h1n] $11,535. [h2] Half of the coupon is [h2n] $10,000. [h3] And half of the amortization is [h3n] $1,535. [j1] So on December 31, [e1] debit interest expense. [e2] Credit interest payable for the part that will be paid in April, [e3] and credit the discount for the rest. Year 1 needs [ti2] both parts. [j2] On April 1, [f1] record [ti3] the other three months of expense. [f2] Take off the interest payable, [f3] and amortize the other half. [f4] And credit cash for the full $20,000. [y2] So what's the expense for all of Year 2? It comes from [ti5] three lines of the schedule. [u1] January to March is the other half of period one, [u1n] $11,535. [u2] The next six months are all of period two, [u2n] $23,223. [u3] And the last three months are half of period three. Half of $23,384 is [u3n] $11,692. [u4] Add them up, and you get [u4n] $46,450. [fg] What if Grizzly [ti4] forgets the entry in December? [k1] Its expense is [k1b] too low, by $11,535. [k2] So income before taxes is [k2b] too high, [k3] and liabilities are [k3b] too low, by the same amount.

## The whole thing on one screen (recap)

```screen
# __@ti1 The same four steps__, every period
recap
- @r1 :percent: Interest expense | @r1b __@z1* Carrying value__ × market rate
- @r2 :banknote: Cash paid | @r2b __@z2* Face value__ × stated rate
- @r3 :minus: Amortization | @r3b __@z3* The difference__
- @r4 :trending-up: A discount | @r4b __@z4* Add it__ to the carrying value
- @r5 :trending-down: A premium | @r5b __@z5* Subtract it__
- @r6 :calendar: The year ends early | @r6b __@z6* Accrue__ the months that have passed
```

Here it is on one screen, [ti1] the same four steps, every period. [r1] Interest expense is [r1b] [z1] the carrying value, times the market rate. [r2] The cash is [r2b] [z2] the face value, times the stated rate. [r3] The amortization is [r3b] [z3] the difference. [r4] With a discount, [r4b] [z4] add it to the carrying value. [r5] With a premium, [r5b] [z5] subtract it. [r6] And if the year ends between two payments, [r6b] [z6] accrue the months that have passed.

## Where to go next (outro)

[links] Now you can fill in a bond schedule, one line at a time. [next] In the next video, we'll look at bonds that are sold between interest dates, sold with warrants, and converted into stock.
