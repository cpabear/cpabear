---
number: 9.3
title: Standard or itemized: // medical costs and state taxes
subtitle: A stack of bills has to beat one number
bear: scale
---

## A very expensive fall (hook)

```screen
[left 44]
image stair-lift 4:3 ;; A bear with one leg in a cast, riding a stair lift up the stairs of a house with a stack of bills in its lap, while its partner watches from below
[right]
# What are these bills worth on a tax return?
table Mina and Jon's 2026 | Paid
- @a Medical costs | $29,200
- @b State and property taxes | 12,300
- (total) @c Total | $41,500
text @zero So far, they save ==@zero+1 nothing==
```

In March, Jon fell off a ladder. By December, he and Mina had [a] $29,200 of medical costs. They'd also paid [b] $12,300 of state and property taxes, [c] and that's $41,500 altogether. So how much do these bills take off their taxable income? [zero] So far, nothing. Not a dollar more than if Jon had stayed off the ladder. [title] In this video, you'll see how that can happen. We'll fill in the first lines of Schedule A, one at a time, and see how much of each bill survives. Then you'll work the cap on state taxes, for a couple, and for two people who file separately.

## The number to beat (standard)

```screen
# The standard deduction needs no receipts
table For 2026 | Standard deduction
- @s Single, or married filing separately | $16,100
- @h Head of household | $24,150
- (hl@j2) @j Married filing jointly | $32,200
--- @more
# It can be larger, smaller, or zero
table Who | 2026 standard deduction
- @o Jon's mother, 70, single ;; $16,100 + $2,050 | @o2 $18,150
- @d Their son Abe, a dependent who earned $4,000 ;; $4,000 + $450 | @d2 $4,450
- @m Married, filing separately ;; And the other one itemizes | @m2 $0
```

You get a standard deduction without any receipts, and you take that, or your itemized deductions, whichever is larger. [s] For 2026, it's $16,100 for a single person, [h] $24,150 for a head of household, [j] and $32,200 for a couple who file together. [j2] So that's the number that Mina and Jon have to beat. [more] It isn't the same for everybody. [o] Jon's mother is 70 and single. At 65, you add $2,050 if you're single, or $1,650 each if you're married, and you add it again if you're blind. [o2] She gets $18,150. Through 2028, she may also get a separate deduction of up to $6,000 for people 65 and older. That one shrinks as income rises, and you'll find it in the chapter. [d] Their son Abe is 17, and they claim him as a dependent. He gets what he earned, plus $450. [d2] He made $4,000 last summer, so it's $4,450. And with no job at all, it would be $1,350. [m] And if a couple files separately, and one of them itemizes, [m2] the other one gets nothing, and has to itemize, too.

## What counts as medical (medical)

```screen
# How much of this counts?
[left 60]
table tight Not paid by insurance | Paid
- @f1 Hospital and doctors | $15,400
- @f2 Prescriptions | 900
- @f3 A stair lift ;; The house is worth $3,000 more | 11,000
- @f4 A hotel near the hospital ;; 6 nights, for both of them | 1,200
- @f5 A gym, and pain pills from the store | 700
[right]
countdown
--- @work
# $24,900 of the $29,200 counts
table tight | Paid | Counts
- @w1 Hospital and doctors | $15,400 | $15,400
- @w2 Prescriptions | 900 | 900
- @w3 A stair lift | 11,000 | @w3b 8,000
- @w4 A hotel near the hospital | 1,200 | @w4b 600
- @w5 A gym, and pain pills from the store | 700 | @w5b 0
- (total) @w6 Total | $29,200 | $24,900
```

Now, the medical costs. Here's what they paid themselves, after the insurance. [f1] There's the hospital, [f2] and prescriptions. [f3] They put in a stair lift for $11,000, and it made the house worth $3,000 more. [f4] Jon's surgery was in another city, so they stayed six nights in a hotel, for $1,200. [f5] And there's a gym, and pain pills from the drugstore. Two of these are limited, and one is zero. See if you can tell which. [stop] Stop the video here, and work it out. [pause 8] [work] [w1] The hospital [w2] and the prescriptions count in full. [w3] For the lift, you take off what it added to the house, [w3b] so $8,000 counts. If it had added nothing, like a ramp or grab bars, all of it would. [w4] A hotel counts up to $50 a night for each person who has to be there. That's two people for six nights, [w4b] $600. Their meals don't count. [w5] And the gym and the drugstore pills [w5b] are zero. So is most cosmetic surgery. [w6] That leaves $24,900.

## The first 7.5% is on you (floor)

```screen
# Only what is above 7.5% of AGI
stack max=24900 Medical costs that count: $24,900
- @fl (hatch) 9000 $9,000 ;; 7.5% of AGI
- @ov green 15900 $15,900 ;; Goes on Schedule A
eq @fl2 $120,000 × 7.5% | @fl3 **= $9,000**
```

But they can't deduct all of that. For medical costs, there's a floor. Their AGI is $120,000, [fl2] and 7.5% of it [fl3] is $9,000. [fl] That first $9,000 is on them. [ov] Only the part above it, $15,900, goes on Schedule A. This is why most people never deduct a medical bill at all. In an ordinary year, Mina and Jon spend about $3,000, and none of it gets over the floor.

## State and local taxes (taxes)

```screen
# Which taxes count?
table tight | Paid | Counts
- @t1 State income tax | $5,800 | $5,800
- @t2 State sales tax | 1,900 | @t2b 0
- @t3 Property tax on the house | 6,200 | 6,200
- @t4 A car fee, based on its value | 300 | 300
- @t5 Federal income tax | 11,000 | @t5b 0
- (total) @t6 On Schedule A | | $12,300
```

Next come taxes. You can deduct [t1] state income tax, [t2] or state sales tax, but not both. Take the larger one, and for them, [t2b] that's the income tax. [t3] Property tax on your home counts, [t4] and so does a car fee, if it's based on what the car is worth. [t5] Federal taxes never count, [t5b] and neither does a parking ticket. [t6] So they have $12,300. And watch the date. It's the year when you pay it that matters. If they send the state a payment in January 2027, it's a 2027 deduction, even if the tax is for 2026.

## Adding it up (schedule)

```screen
# Schedule A has to pass the line
[left 40]
doc Schedule A ;; Mina and Jon, 2026
- @l1 Medical | 15,900
- @l2 Taxes | 12,300
- (total) @l3 So far | 28,200
- @l4 Interest | 7,000
- (total) @l5 Total | 35,200
[right]
stack @l1 max=40000 Itemized deductions
- @l1 gray 15900 Medical
- @l2 gray 12300 Taxes
- @l4 green 7000 Interest
- (mark) @line 32200 $32,200 standard
table
- @l5 Itemized deductions | $35,200
- @gain The standard deduction | (32,200)
- (total) @gain2 What the bills add | $3,000
```

Let's fill in the form. [l1] $15,900 for medical, [l2] and $12,300 for taxes. [l3] That's $28,200. [line] And here's the line, at $32,200. They don't reach it, so they take the standard deduction, and every one of those bills is worth nothing. But that isn't the whole form. [l4] They also paid $7,000 of interest on their mortgage. That's the next video. [l5] It gets them to $35,200, so now they itemize. [gain] And here's a good way to look at it. Those bills don't save them $35,200. They were getting $32,200 anyway. [gain2] All of this paper is worth only the last $3,000.

## The cap on taxes (cap)

```screen
# The cap shrinks as income rises
chart h=560 x=200..700 y=0..50000:10000 $ xt="200 $200, 300 $300, 400 $400, 505 $505, 606 $606, 700 $700"
- @c1 line green 200,40400 505,40400 at=330,43500 ;; Single or joint: $40,400
- @c2 line green 505,40400 606.33,10000 dur=1.6
- @c3 line green 606.33,10000 700,10000 at=625,13000 ;; $10,000
- @kv dot dark 565,22400 at=576,23600 ;; $22,400
- @s1 line gray 200,20200 252.5,20200 at=212,23300 ;; Each, if separate
- @s2 line gray 252.5,20200 303.17,5000 dur=1.6
- @s3 line gray 303.17,5000 700,5000
- @sv dot dark 282.5,11200 at=294,12400 ;; $11,200
small Up: the most state and local tax you can deduct. Across: modified AGI, in thousands.
--- @half
# Separate returns cut every number in half
table 2026 | Joint | Each, if separate
- @h1 The cap | $40,400 | $20,200
- @h2 Shrinks once income passes | $505,000 | $252,500
- @h3 Less 30% of the rest | 30% × $60,000 | 30% × $30,000
- @h4 But never below | $10,000 | $5,000
- (total) @h5 Kent and Vivian | $22,400 | $11,200
```

There's one more limit on taxes, and it's a favorite on the exam. All of these taxes together have a cap. [c1] For 2026, it's $40,400, for a single person or a couple. Mina and Jon are far below it. But if your income is high enough, the cap gets smaller. [c2] Past $505,000, it loses 30% of every extra dollar, [c3] until it stops at $10,000. Take Kent and Vivian. They paid $52,000 of state taxes, and their income is $565,000. That's $60,000 over, and 30% of that is $18,000. [kv] So their cap is $22,400. Now change one fact. Suppose that they file separately, with half of the income and half of the taxes each. [s1] Then each of them gets this gray line. It starts lower, [s2] it falls sooner, [s3] and it stops at $5,000. [sv] And each of them can deduct $11,200. [half] It looks new, but it's the same rule, with every number cut in half. [h1] The cap is $20,200. [h2] It begins to shrink at $252,500. [h3] The percentage is still 30%, so each of them loses $9,000. [h4] The bottom is $5,000. [h5] So together, they're right where they were. The usual mistake is to cut the cap in half, and forget the other two.

## From a bill to a deduction (recap)

```screen
# How to fill in the first two lines
recap
- @r1 What do you have to beat? | @r1 The standard deduction
- @r2 Which medical costs count? | @r2 The ones you paid, with some limits
- @r3 How much of them? | @r3 Only above 7.5% of AGI
- @r4 Which taxes count? | @r4 State and local, in the year you pay
- @r5 Is there a cap? | @r5 $40,400, and it can shrink
- @r6 Are they filing separately? | @r6 Cut every number in half
```

So here's the order. [r1] Start with the number to beat. [r2] List the medical costs that count, [r3] and keep only what's above 7.5% of AGI. [r4] Add the state and local taxes that were paid this year. [r5] Check the cap, and check whether it shrinks. [r6] And if they file separately, cut every number in half.

## Your turn (question)

Here's one from the book. Dan is married, he files his own return, and he has a high income. The question gives you the numbers for the cap, but look carefully at who they're for. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# Halve it first, and then shrink it
[left 60]
table Dan files separately | For 2026
- @a The cap | $20,200
- @b Income over $252,500 | $47,500
- @c 30% of that | (14,250)
- (total) @d What is left | $5,950
- @e The lowest it goes | $5,000
[right]
answers
- @ok $5,950
- @x1 $10,000 ;; The joint floor
- @x2 $20,200 ;; Never shrank it
- @x3 $27,000 ;; No cap at all
```

Dan is married, and he files separately, so cut every number in half. [a] His cap starts at $20,200. [b] It shrinks once his income passes $252,500, and he's $47,500 over. [c] 30% of that is $14,250. [d] That leaves $5,950. [e] The lowest it can go is $5,000, and he's still above that. [ok] So he deducts $5,950. [x1] If you got $10,000, you used the floor for a joint return. [x2] $20,200 cuts the cap in half, but it never checks his income against $252,500. [x3] And $27,000 is everything that he paid, as if there were no cap.

## Where to go next (outro)

So before you add up a stack of bills, look at the number that they have to beat. [links] The full chapter is free on cpabear.com, along with practice questions, and a simulation where you fix two draft returns. [next] In the next video, we'll do the line that got Mina and Jon over the top, the interest on a mortgage, and see what happens when the loan is too big. [date] See you there.
