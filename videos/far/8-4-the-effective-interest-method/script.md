---
number: 8.4
title: Bonds 2: the effective interest method
subtitle: Interest expense, line by line
bear: chart
links: Long-Term Liabilities and Bonds Payable: the chapter, practice questions, and simulations
---

## The bond that costs more than its coupon (hook)

```screen
# Grizzly Inc. borrows with bonds
cards
- @borrow :hand-coins: It receives ;; $461,391
- @pays :calendar-days: It pays each half-year ;; $20,000
- @owes :landmark: It repays at the end ;; $500,000
eq @q How much is the interest expense in the first half-year?
list @opts x tight
- @no1 $20,000, the cash?
```

Grizzly Inc. issues some bonds. [borrow] It receives $461,391. [pays] Every six months, it pays the bondholders $20,000. [owes] And at the end of five years, it pays back $500,000. [q] So how much interest expense does it record for the first six months? [opts] The easy answer is $20,000, the cash it paid. [no1] That's wrong. The right answer is $23,070. [title] In this video, you'll learn where that number comes from, and how to carry it down a whole schedule, which is the way the exam likes to ask it.

## Three numbers on every bond (rates)

```screen
# Two rates, and two different jobs
buckets
- @stated Stated rate: 8% ;; Printed on the bond
  - @s1 Multiply by the **face value**
  - @s2 $500,000 × 8% ÷ 2 = **$20,000** ;; The cash paid each half-year
- @market Market rate: 10% ;; What investors demand
  - @m1 Multiply by the **carrying value**
  - @m2 $461,391 × 10% ÷ 2 = **$23,070** ;; The expense for the first half-year
note @half Semiannual interest ;; Cut both rates in half, and double the number of periods.
```

A bond has two interest rates, and each one has its own job. [stated] The stated rate is printed on the bond. Here, it's 8%. [s1] It goes with the face value, [s2] and it gives you the cash. $500,000, times 8%, for half a year, is $20,000. [market] The market rate is what investors wanted on the day the bonds were issued. Here, it's 10%. [m1] It goes with the carrying value, [m2] and it gives you the expense. $461,391, times 10%, for half a year, is $23,070. [half] These bonds pay twice a year, so each rate gets cut in half: 4% for the cash, and 5% for the expense.

## Why the expense is higher than the cash (why)

```screen
# Investors wanted 10%, and the bond pays 8%
stack max=500 What Grizzly owes at the end: $500,000
- @got gray 461.391 $461,391 ;; Received when the bonds were issued
- @disc green 38.609
note @disc The $38,609 discount ;; Extra interest that Grizzly pays at the end instead of along the way
eq @tot $200,000 of coupons | @tot2 + $38,609 discount | @tot3 **= $238,609 of interest over five years**
```

Why isn't the expense just the cash? Investors could earn 10% somewhere else, and this bond only pays 8%. So they paid less for it. [got] Grizzly received $461,391, but it will have to pay back $500,000. [disc] The difference, $38,609, is the discount. Think of it as extra interest that Grizzly pays all at once, at the end. [tot] Over five years, the ten coupons add up to $200,000. [tot2] Add the discount, [tot3] and the total interest is $238,609. The effective interest method spreads that total over the ten periods, so that each period's expense is the same percentage of what Grizzly owes.

## The four steps (steps)

```screen
# The first six months, in four steps
table tight Step | How | Amount
- @a1 1. Interest expense | Carrying value × market rate ;; $461,391 × 5% | @a1n $23,070
- @a2 2. Cash paid | Face value × stated rate ;; $500,000 × 4% | @a2n $20,000
- @a3 3. Discount amortized | Expense - cash ;; $23,070 - $20,000 | @a3n $3,070
- @a4 4. New carrying value | Old carrying value + amortization ;; $461,391 + $3,070 | @a4n $464,461
```

Every period takes the same four steps. [a1] Step one, the expense. Carrying value, times the market rate for the period. [a1n] That's $23,070. [a2] Step two, the cash. Face value, times the stated rate for the period. [a2n] That's $20,000, and it never changes. [a3] Step three, the difference. [a3n] $3,070 of the expense wasn't paid in cash. That's this period's piece of the discount. [a4] And step four, add that piece to the carrying value. [a4n] Grizzly now owes $464,461 on its books. That's where the next period starts.

## The entry (entry)

```screen
# The entry for the first six months
journal June 30, Year 1
- @dr Dr Interest expense | 23,070
- @cr1 Cr Discount on bonds payable | 3,070
- @cr2 Cr Cash | 20,000
--- @look
# The bonds stay at face value
[left 50]
tacct Bonds payable
- @bp right Face value | 500,000
[right]
tacct Discount on bonds payable
- @dp left Issued | 38,609
- @dp2 right Amortized | 3,070
- @dp3 left (total) Balance | 35,539
[full]
eq @net $500,000 - $35,539 | **= $464,461**
```

Here's the entry. [dr] Debit interest expense for the full $23,070. [cr1] Credit the discount for $3,070, [cr2] and credit cash for $20,000. [look] Now look at the balance sheet accounts. [bp] Bonds payable stays at the $500,000 face value the whole time. [dp] The discount started with a debit balance of $38,609, [dp2] and the entry took $3,070 out of it, [dp3] which leaves $35,539. [net] $500,000, minus $35,539, is the $464,461 we just found.

## Down the schedule (schedule)

```screen
# The same four steps, over and over
table Period | Beginning carrying value | Expense (5%) | Cash (4%) | Discount amortized | Ending carrying value
- @p1 1 | $461,391 | $23,070 | $20,000 | $3,070 | $464,461
- @p2 2 | @p2 $464,461 | @p2e $23,223 | @p2c $20,000 | @p2a $3,223 | @p2n $467,684
- @p3 3 | @p3 $467,684 | @p3e $23,384 | @p3c $20,000 | @p3a $3,384 | @p3n $471,068
- @dots (quiet) ... | | Goes up | Stays the same | Goes up | Goes up
- @last 10 | $495,238 | $24,762 | $20,000 | $4,762 | $500,000
```

Now let it run. [p1] That's the first line. [p2] For period two, begin with $464,461. [p2e] Times 5% is $23,223. [p2c] The cash is still $20,000, [p2a] so $3,223 of discount goes away, [p2n] and the carrying value climbs to $467,684. [p3] Period three. [p3e] $23,384 of expense, [p3c] the same cash, [p3a] $3,384 of amortization, [p3n] and $471,068. [dots] See the pattern? The cash never moves. Everything else creeps up a little each period, because Grizzly owes a little more each period. [last] By period ten, the carrying value reaches $500,000, exactly what Grizzly has to pay back.

## Premiums run the other way (premium)

```screen
# A premium runs the other way
chart h=620 x=0..10 y=460..540:20 $ xt="0 Issued, 5 Year 3, 10 Maturity"
- @facel hline gray 500 at=0.2,506 ;; Face value: $500
- @dline line green 0,461.4 1,464.5 2,467.7 3,471.1 4,474.6 5,478.4 6,482.3 7,486.4 8,490.7 9,495.2 10,500 at=4.4,467 ;; Discount: climbs to face
- @pline line dark 0,540.6 1,537.2 2,533.7 3,530.0 4,526.2 5,522.3 6,518.1 7,513.9 8,509.4 9,504.8 10,500 at=4.6,531 ;; Premium: falls to face
small @units Carrying value in thousands. The premium bond pays 10% when the market wants 8%.
--- @w1
# Only one line moves the same way
table | Discount | Premium
- Carrying value | @w1d Rises | @w1p Falls
- @w2 Interest expense | @w2d Rises | @w2p Falls
- @w3 Expense or cash? | @w3d Expense is higher | @w3p Cash is higher
- @w4 Amount amortized | @w4d ==@w4p Rises== | @w4p ==@w4p Rises==
```

[facel] Whichever way a bond is issued, its carrying value ends at the face value. [dline] A discount bond starts below face and climbs. [pline] A premium bond starts above face and comes down. [units] This one pays 10% in a market that only wants 8%, so investors pay extra for it. [w1] So for a discount, [w1d] the carrying value rises, and for a premium, [w1p] it falls. [w2] Interest expense follows the carrying value. [w2d] Up for a discount, [w2p] down for a premium. [w3] With a discount, [w3d] the expense is more than the cash. With a premium, [w3p] the cash is more than the expense. [w4] And here's the one that surprises people. The amount amortized [w4d] gets bigger every period [w4p] in both cases. The four steps are the same. For a premium, you subtract the amortization in step four instead of adding it.

## What about straight-line? (straight)

```screen
# Straight-line is only a shortcut
[left 50]
table Each half-year |
- @l1 Discount | $38,609
- Divided by 10 periods | $3,861
- @l2 Cash interest | $20,000
- (total) @l3 Interest expense, every period | $23,861
[right]
list
- @k1 (v) **Allowed** when the result is not materially different
- @k2 (x) **Not** a free choice
- @k3 (!) Use it only when the question says to
```

You may also see the straight-line method. [l1] Take the $38,609 discount, and divide it by ten periods. That's $3,861. [l2] Add the cash, [l3] and the expense is $23,861 every period. It's simple, but it isn't what GAAP asks for. [k1] A company can use it only when the result isn't materially different from the effective interest method. [k2] So it isn't a free choice, [k3] and on the exam, use effective interest unless the question tells you otherwise.

## The whole thing on one screen (recap)

```screen
# Every period, the same four steps
recap
- @r1 Expense | @r1 Carrying value × market rate
- @r2 Cash | @r2 Face value × stated rate
- @r3 Amortization | @r3 The difference between the two
- @r4 New carrying value | @r4b Add it for a discount, subtract it for a premium
```

Here it is on one screen. [r1] Expense is the carrying value times the market rate. [r2] Cash is the face value times the stated rate. [r3] Amortization is the difference. [r4] And the new carrying value takes that difference in: [r4b] add it for a discount, subtract it for a premium. If interest is paid twice a year, use half of each rate.

## Your turn (question)

Now you try one from the book. Polar Co. issues $1,000,000 of 8% bonds at a price that yields 10%. This time, interest is paid once a year. Read the last sentence carefully. It asks about Year 2. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# Year 2 starts where Year 1 ends
[left 52]
table | Year 1 | Year 2
- @y1 Beginning carrying value | $924,184 | @y2 $936,602
- @e1 Interest expense, 10% | $92,418 | @e2 **$93,660**
- @c1 Cash, 8% of face | $80,000 |
- @a1 Discount amortized | $12,418 |
- (total) @n1 Ending carrying value | $936,602 |
[right]
answers
- @ok $93,660 ;; Year 2's beginning carrying value × 10%
- @x1 $95,026 ;; Uses the carrying value at the end of Year 2
- @x2 $95,163 ;; Straight-line amortization
- @x3 $100,000 ;; 10% of the face value
```

You can't jump straight to Year 2. You have to get through Year 1 first. [y1] Start with $924,184. [e1] Times 10% is $92,418 of expense. [c1] The cash is 8% of the face value, $80,000. [a1] So $12,418 is amortized, [n1] and the carrying value at the end of Year 1 is $936,602. [y2] That's where Year 2 begins. [e2] Times 10% is [ok] $93,660. Now the wrong answers. [x1] $95,026 uses the carrying value at the end of Year 2. Interest builds on what was owed during the year, so use the beginning. [x2] $95,163 is straight-line. [x3] And $100,000 puts the market rate on the face value. The market rate always goes with the carrying value.

## Where to go next (outro)

That's the effective interest method. [links] The full chapter is free on cpabear.com, along with practice questions and a simulation where you redo a straight-line schedule by this method. [next] In the next video, bonds get a little messier: sold between interest dates, sold with warrants, and converted into stock. [date] See you there.
