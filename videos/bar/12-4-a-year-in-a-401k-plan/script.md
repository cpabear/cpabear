---
number: 12.4
title: A year in a 401(k) plan
subtitle: Twelve months of money in, and money out
bear: piggy
voice: Gillian
spoken: shine
links: Financial Statements of Employee Benefit Plans: the chapter, its practice questions, and a simulation
---

## Two loans (hook)

```screen
# A 401(k) plan reports __@h0* its whole year__
cards h=280
- @h1 ![jar-pour] Additions ;; __@h1b* What went in__
- @h2 ![check] Deductions ;; __@h2b* What went out__
text @h3 The statement of __@h3b changes in net assets available for benefits__
--- @tl
# Two loans, and only one __@t0 shrinks the plan__
buckets h=250
- @a ![car] April: a new loan
  - @a1 ((@a1b $20,000)) to buy a car
  - @a2 The money leaves for a car dealer
- @b ![leaving] June: a loan goes bad
  - @b1 ((@b1b $10,000)) that nobody will repay
  - @b2 No money moves at all
```

Once a year, a 401(k) plan reports on [h0] its whole year. [h1] The statement shows [h1b] everything that went in, [h2] and [h2b] everything that went out. [h3] It has a long name, the statement of [h3b] changes in net assets available for benefits, but that's all it is. And it can surprise you. [tl] Here are two loans at Koala Inc. [a] In April, somebody borrows [a1] [a1b] $20,000 from their own 401(k), to buy a car. [a2] The money leaves the plan, and ends up at a car dealer. [b] In June, somebody else quits, and stops paying back a loan of [b1] [b1b] $10,000. [b2] No money moves at all. Now, which one of those [t0] makes the plan smaller? It may not be the one you'd pick. [title] In this video, we'll build Koala's statement, line by line. We'll see [january] where the year starts, [contrib] what people and Koala put in, and [forfeit] what happens when somebody leaves too soon. Then come [earn] the investments, [loans] those loans, and [out] the money that's gone. We'll put [whole] the statement together, [tie] check it, and ask [value] what the investments are worth.

## Where the year starts (january)

```screen
# On January 1, the plan has __@s0* $5,000,000__
stack max=5000000 Koala Inc. 401(k) Plan, net assets available for benefits
- @i gray 4800000 $4,800,000 ;; Investments
- @n green 200000 $200,000 ;; Loans
text @n1 Loans to members are called __@n1b* notes receivable from participants__
--- @qq
# Did __@qq1* the whole plan__ get bigger or smaller?
cards h=230
- @q1 ![jar-pour] Bigger ;; __@q1b* An addition__
- @q2 ![check] Smaller ;; __@q2b* A deduction__
- @q3 ![two-jars] The money only moved ;; __@q3b* Neither one__
```

Koala's plan starts Year 2 with [s0] $5,000,000. [i] $4,800,000 of it is invested. [n] And $200,000 is out on loan to the people in the plan. [n1] The people in a plan are its participants, so the loans are called [n1b] notes receivable from participants. [qq] Now the year begins. For everything that happens, ask one question. Did [qq1] the whole plan get bigger or smaller? [q1] If it got bigger, [q1b] it's an addition. [q2] If it got smaller, [q2b] it's a deduction. [q3] And if money only moved around inside the plan, [q3b] it's neither.

## What people put in (contrib)

```screen
# Two sides fill __@c0 each account__
[left 40]
image employer-contribution-only 1:1 w=500
[right]
list plain
- @p The employee: ((@p1 $600,000)) from paychecks
- @p2 The company: it adds __@p3 a share of its own__
--- @r
# __@r0* A rollover__ is new to this plan
[left 38]
image retirement-rollover-pipe 3:2 w=520
[right]
list plain
- @r1 ((@r1b $50,000)) from an old employer's plan
- @r2 It was never here before
- @r3 So it is __@r3b* an addition__
--- @dd
# December's promise counts __@v4* in December__
timeline 0..13 pad=160
- @y span gray 0..12 Koala Inc. pays in __@y1 $275,000__ during Year 2
- @y 0 January 1
- @v 11.5 ^ w=420 December 15 ;; The board approves __@v1 $25,000__
- @j 13 w=300 January ;; Koala Inc. // pays it
--- @wh
# Why does a promise __@wh1 count already__?
[left 38]
image board 1:1 w=480
[right]
list plain
- @wh2 The board made __@wh2b* a formal commitment__
- @wh3 Or a law or a contract requires it
- @wh4 Before __@wh4b* the year ended__
- @wh5 So the plan has __@wh5b* a receivable__
--- @pa
# December's paychecks __@pa1 work the same way__
[left 38]
image withheld-not-yet-sent 1:1 w=480
[right]
list plain
- @pa2 Money __@pa2b taken out of pay__ in December
- @pa3 But not sent to the plan until January
- @pa4 That is __@pa4b* a receivable__, too
--- @ks
# Koala Inc. contributes __@ks1* $300,000__
[left 38]
image jar-pour 1:1 w=440
[right]
table Koala Inc.'s share | Year 2
- @k Paid during the year | ((@k+0.5=black $275,000))
- @k1 Promised in December | ((@k1+0.4=black 25,000))
- (total) @k2 Employer contributions | ((@k2+0.3 $300,000))
```

All year long, two sides fill [c0] each account. [p] The first is the employee. Out of their paychecks, Koala's people put in [p1] $600,000. [p2] The second is the company, which [p3] adds a share of its own. We'll get to that. [r] In March, a new employee brings in [r0] a rollover. [r1] That's [r1b] $50,000 from an old employer's plan. [r2] It was never in this plan before, [r3] so it's [r3b] an addition, too. [dd] Now for Koala's share. [y] During the year, it pays in [y1] $275,000. [v] On December 15, its board approves [v1] another $25,000. [j] But Koala doesn't send that until January. Does it count this year? Yes, it counts [v4] in December. [wh] Why does a promise [wh1] count already? [wh2] Because the board made [wh2b] a formal commitment. [wh3] A law or a contract that requires the payment would work, too. [wh4] What matters is that it happened before [wh4b] the year ended. [wh5] So on December 31, the plan has [wh5b] a receivable. [pa] December's paychecks [pa1] work the same way. [pa2] Sometimes a company takes money [pa2b] out of people's pay in December, [pa3] and doesn't send it to the plan until January. [pa4] That would be [pa4b] a receivable, too. Koala sent all of its people's money on time. [ks] Now add up Koala's own share. [k] Koala paid $275,000 during the year, [k1] and it promised $25,000 more. [k2] So Koala's contributions are [ks1] $300,000.

## When somebody leaves too soon (forfeit)

```screen
# Somebody leaves with __@f0 $30,000__ in the account
[left 38]
image leaving 1:1 w=460
[right]
list plain
- @a ((@a1=black $20,000)) is __@a2 vested__, so it is paid out
- @b ((@b1 $10,000)) is __@b2=yellow* not vested__, so it is forfeited
- @b3 But it __@b4* never leaves the plan__
--- @fu
# So Koala Inc. __@fu0* puts in less__
[left 38]
image jar-plain 1:1 w=440
[right]
table Koala Inc.'s share | Year 2
- @f1 What the formula says | $310,000
- @f2 Paid with forfeited money | (10,000)
- (total) @f3 What Koala Inc. puts in | ((@f3+0.3 $300,000))
text @f4 Report $310,000, and you __@f4b=yellow count $10,000 twice__
```

There's a story behind that number. Somebody left Koala with [f0] $30,000 in their account. [a] [a1] $20,000 of that was [a2] vested, which means that it was theirs to keep, so the plan paid it out. [b] The other [b1] $10,000 had come from Koala, and it was [b2] not vested yet. They left too soon, so they gave it up. That's a forfeiture. [b3] But look at where that money went. Nowhere. It [b4] never left the plan, so giving it up isn't an addition, and it isn't a deduction. [fu] What it does is let Koala [fu0] put in less. [f1] The plan's formula said that Koala owed $310,000. [f2] The plan used the forfeited $10,000 to cover part of that, [f3] so Koala puts in $300,000. And that's what you report. [f4] If you reported $310,000, you'd [f4b] count that $10,000 twice.

## What the investments did (earn)

```screen
# The investments __@d0 paid out__, and went up
[left 38]
image plan-investments 1:1 w=460
[right]
table What the investments did | Year 2
- @d Interest and dividends | ((@d1 $120,000))
- @s Gain on what was sold | ((@s1=black 90,000))
- @h Gain on what is still held | ((@h1=black 310,000))
--- @ga
# Sold or not, the gain is __@g0* one line__
stack max=400000 Net appreciation in fair value: __@g1 $400,000__
- @g gray 90000 $90,000 ;; Sold
- @g gray 310000 $310,000 ;; Still held
text @g2 A company might split these up. __@g3* A plan doesn't__
```

Next come the investments. [d0] They paid [d] [d1] $120,000 of interest and dividends, and they also went up. [s] Some were sold, for a gain of [s1] $90,000. [h] And the ones that the plan still has went up by [h1] $310,000. [ga] [g] On a company's income statement, you might've had to split up those two gains. Here, they go together, on [g0] one line. [g1] It's called net appreciation in fair value, and it's $400,000. [g2] Why don't they split it up? The people in the plan want to know how their money did, [g3] and it did the same whether somebody sold or not.

## The loans (loans)

```screen
# A new loan __@a0* only moves the money__
svg h=440
<g data-at="st"><picture name="plan-investments" x="220" y="330" width="280" height="290" /><text x="220" y="400" text-anchor="middle" font-weight="500" hl="s1">Investments</text></g>
<g data-at="st"><picture name="loan" x="1320" y="330" width="260" height="260" /><text x="1320" y="400" text-anchor="middle" font-weight="500" hl="s2">Loans to participants</text></g>
<road y="120" from="440" to="1100" data-at="a1" /><text data-at="a1" x="770" y="74" text-anchor="middle" ring="a1b">$100,000 lent</text>
<road y="260" from="1100" to="440" data-at="a2" /><text data-at="a2" x="770" y="330" text-anchor="middle" ring="a2b">$60,000 repaid</text>
<text data-at="s3" x="770" y="400" text-anchor="middle" hl="s3+0.3">The same total</text>
--- @in
# The interest __@in0* is new money__
[left 38]
image wallet 1:1 w=440
[right]
list plain
- @in1 The participant pays ((@in2 $5,000)) of interest
- @in3 It comes from __@in3b their own pocket__
- @in4 So it is __@in4b* an addition__
--- @df
# The bad loan is __@df0* treated as a benefit__
[left 38]
image leaving 1:1 w=460
[right]
list plain
- @df1 Before: a loan of ((@df1b=black $10,000))
- @df2 After: __@df2b=yellow nothing left to collect__
- @df3 So it is __@df3b* a deduction__
--- @su
# So which ones __@su0 change the plan__?
table Loans in Year 2 | Amount | The plan
- @u1 New loans | $100,000 | @u1b The same
- @u2 Principal paid back | 60,000 | @u2b The same
- @u3 Interest paid | 5,000 | @u3b __@u3b* Bigger__
- @u4 A loan in default | 10,000 | @u4b __@u4b=yellow* Smaller__
--- @pz
# So that is __@pz0 the answer to the puzzle__
cards h=260
- @pz1 ![car] The money left for a car ;; __@pz1b* The plan is the same size__
- @pz2 ![leaving] No money moved at all ;; __@pz2b=yellow* The plan is smaller__
```

Now, the loans. [st] The plan holds investments, and it holds loans. [a1] During the year, people borrowed [a1b] $100,000 from their accounts. So the plan has [s1] fewer investments, [s2] and more loans. The total's the same, because the money [a0] only moved. [a2] Then people paid back [a2b] $60,000 of what they'd borrowed. That just goes the other way, [s3] so the total's still the same. [in] The interest is different. [in1] People paid [in2] $5,000 of it, [in3] and it came from [in3b] their own pocket. [in0] That's new money, [in4] so it's [in4b] an addition, on a line of its own. [df] And then there's the loan that went bad, or into default. [df1] Before, the plan had a loan of [df1b] $10,000. [df2] Now there's [df2b] nothing left to collect. [df0] The plan treats it as if it had paid that person a benefit, [df3] so it's [df3b] a deduction. [su] So which ones [su0] change the plan? [u1] The new loans, $100,000, [u1b] leave it the same. [u2] So does the $60,000 that was [u2b] paid back. [u3] The $5,000 of interest [u3b] makes it bigger, [u4] and the $10,000 default [u4b] makes it smaller. [pz] So now we have [pz0] the answer to the puzzle. [pz1] When somebody borrowed for a car, the money left, but [pz1b] the plan stayed the same size. [pz2] And when somebody stopped paying, no money moved at all, but [pz2b] the plan got smaller.

## Money that is gone (out)

```screen
# The default goes in __@b0* with the benefits__
[left 62]
table Year 2 deductions | Amount
- @b1 Paid to people who left or retired | $480,000
- @b2 The loan in default | 10,000
- (total) @b3 Benefits paid | ((@b3+0.3 $490,000))
- @e Administrative expenses | 30,000
- (total) @t All deductions | ((@t+0.3 $520,000))
[right]
image check 1:1 w=400
```

That gives us the other half, the money that's gone. [b1] The plan paid $480,000 to people who left or retired. [b2] Add the $10,000 loan, because it goes in [b0] with the benefits. [b3] So benefits paid are $490,000. [e] And it cost $30,000 to run the plan, for things like the recordkeeper, the trustee, and the audit. [t] So $520,000 is gone for good.

## The whole statement (whole)

```screen
# First, everything that was __@w0* new__
statement Koala Inc. 401(k) Plan ;; Changes in net assets available for benefits | Year 2
- @w1 __@w1b Interest and dividends__ | $120,000
- @w1c __@w1d Net appreciation in fair value__ | 400,000
- @w2 __@w2b Interest on notes from participants__ | 5,000
- @w3 __@w3b Employer contributions__ | 300,000
- @w3c __@w3d Participant contributions__ | 600,000
- @w3e __@w3f Rollovers__ | 50,000
- (total) @w4 __@w4+0.4* Total additions__ | $1,475,000
--- @w5
# The plan grew by __@w60 $955,000__
statement Koala Inc. 401(k) Plan ;; Changes in net assets available for benefits | Year 2
- Total additions | $1,475,000
- @w5b __@w5b+0.3 Benefits paid__ | (490,000)
- @w5c __@w5c+0.3 Administrative expenses__ | (30,000)
- (total) @w6 __@w6+0.3 Net increase__ | 955,000
- @w7 __@w7+0.3 Beginning of year__ | 5,000,000
- (double) @w8 __@w8+0.3* End of year__ | $5,955,000
```

Now let's put the statement together. First comes [w0] everything that was new. [w1] The investments go at the top: [w1b] $120,000 of interest and dividends, [w1c] and [w1d] $400,000 of appreciation. [w2] The interest on the loans, [w2b] $5,000, has its own line, because the loans aren't investments. [w3] Then there's what Koala put in, [w3b] $300,000, [w3c] what its people put in, [w3d] $600,000, [w3e] and the rollover of [w3f] $50,000. [w4] That's $1,475,000 of additions. [w5] Next, take off what's gone: [w5b] the benefits, [w5c] and the expenses. [w6] So the plan grew by [w60] $955,000. [w7] It started with $5,000,000, [w8] and it ends with $5,955,000.

## Does it tie? (tie)

```screen
# What people __@l0 still owe__ on their loans
bridge h=420 $
- @l (start) January 1 | 200000
- @l1 Lent | +100000
- @l2 Repaid | -60000
- @l3 Default | -10000
- @l4 (total) December 31 | 230000
--- @ne
# The two statements __@ne0* have to agree__
statement Koala Inc. 401(k) Plan ;; Net assets available for benefits | Year 2
- @i __@i+0.4 Investments__ | $5,700,000
- @i2 __@i2+0.4 Notes receivable from participants__ | 230,000
- @i3 __@i3+0.4 Owed by Koala Inc.__ | 25,000
- (double) @i4 __@i4+0.4* Net assets__ | $5,955,000
```

Is that right? You can check it against the other statement, the one with the net assets. Start with what people [l0] still owe on their loans. [l] It was $200,000 in January. [l1] The plan lent $100,000 more, [l2] people paid back $60,000, [l3] and $10,000 went into default. [l4] That leaves $230,000. [ne] Now line up everything that the plan has on December 31. [i] The investments are worth $5,700,000. [i2] The loans are the $230,000 that we just worked out. [i3] And Koala still owes the $25,000 that it's sending in January. [i4] Together, that's $5,955,000. [ne0] The two statements agree.

## What are the investments worth? (value)

```screen
# Which __@v0 value__ does the plan use?
fork
- @f1 Is it a loan to a participant? | @f1b Yes > What is owed, // with unpaid interest | No
- @f2 Is it a contract that always pays // a set amount? | @f2b Yes > Contract value | No
- @f3 (end) Fair value
--- @co
# What is __@c0* a fully benefit-responsive contract__?
[left 38]
image safe 1:1 w=440
[right]
list plain
- @c1 An insurance company __@c1b makes a promise__
- @c2 People can take out a set amount, // __@c2b whatever the market does__
- @c3 So the plan shows __@c3b* that amount__
```

One last thing. Which [v0] value does the plan use for what it holds? [f1] If it's a loan to a participant, [f1b] use what's still owed, with any unpaid interest. [f2] If it's a contract that always pays a set amount, [f2b] use that amount, which is called contract value. [f3] Everything else is at fair value, even if it has no quoted price. [co] The one in the middle has a hard name, [c0] a fully benefit-responsive contract, so let me explain. [c1] An insurance company, say, [c1b] makes a promise. [c2] People in the plan can take out a set amount, [c2b] whatever the market does. [c3] So the plan shows [c3b] that amount, because that's what people would really get.

## New, gone, or only moved? (recap)

```screen
# Is it __@k0 new, gone, or only moved__?
recap
- @k1 :banknote: Contributions and rollovers | @k1b __@k1c* New__
- @k2 :trending-up: Earnings, sold or not | @k2b __@k2c* New__
- @k3 :log-out: Benefits, expenses, and defaults | @k3b __@k3c* Gone__
- @k4 :arrow-left-right: Loans made and repaid | @k4b __@k4c* Only moved__
- @k5 :user-minus: Forfeited money | @k5b __@k5c* Still there__
```

So for each thing that happens, ask if the money's [k0] new, gone, or only moved. [k1] Contributions and rollovers [k1b] [k1c] are new, even if a receivable is all you have so far. [k2] What the investments earn [k2b] [k2c] is new, whether they were sold or not. [k3] Benefits, expenses, and loans in default [k3b] [k3c] are gone. [k4] Loans that people take out and pay back [k4b] [k4c] have only moved. [k5] And forfeited money [k5b] [k5c] never left.

## Where to go next (outro)

[links] So if somebody at Koala borrows from their 401(k), the plan is fine. If they never pay it back, that's when it shrinks. [next] In the next video, we'll go back to public companies. We'll see what a segment note says about each business, and how management explains the numbers in its own words.
