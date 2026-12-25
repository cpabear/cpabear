---
number: 7.3
title: A car used for // work and for home
subtitle: The 50% line, and what happens when you cross it
bear: biplane
---

## A car or an SUV (hook)

```screen
[left 44]
image florist 4:3 ;; A bear in a florist's apron, loading buckets of flowers into the back of a big SUV outside a flower shop, with a small car parked beside it
[right]
# Same price, same use, different deductions
table Each costs $50,000 | First year
- @c The car | $16,000
- @s The SUV | $40,000
text @l Two years later: **$29,000** of extra income
```

Rosa has a flower shop, and she needs something to drive. A car and a big {SUV|S U V} each cost $50,000, and she'd use either one 80% for the shop, and 20% for herself. [c] If she buys the car, she can deduct $16,000 in the first year. [s] If she buys the {SUV|S U V}, it's $40,000. So she buys the {SUV|S U V}. And two years later, [l] she has to put $29,000 back into her income. [title] In this video, we'll follow Rosa and her {SUV|S U V} for three years, and you'll see where all of those numbers come from.

## What the log says (log)

```screen
# Business use comes from the mileage log
[left 56]
doc Rosa's mileage log ;; 2025
- @a Deliveries and suppliers | 8,000
- (hl@no) @b Home to the shop, and back | 1,500
- @p Her own errands | 500
- (total) @d Total miles | 10,000
[right]
eq @e 8,000 ÷ 10,000 | @e2 **= 80%**
note @no! Commuting is personal ;; With it, you would get 95%
```

Start with that 80%, because everything else hangs on it. It has to come from written evidence, like a mileage log. [a] Rosa drove 8,000 miles to deliver flowers and to see her suppliers. That's business. [p] She drove 500 miles on errands of her own. That's personal. [b] And then there are 1,500 miles between her home and her shop. She was on her way to work. So is that business? [pause 1] [no] No. That's commuting, and commuting is personal. [d] So out of 10,000 miles, [e] 8,000 were for business, [e2] and that's 80%. If you count the drive to work, you get 95%, and every number after that is wrong.

## The 50% line (line)

```screen
# More than half, or not?
timeline 0..100 pad=60
- @low span gray 0..50 ADS: straight-line only
- @high span green 50..100 MACRS, bonus, Section 179
- @fifty 50 50%
- @r 80 80% ;; Rosa
eq @e The business part: $50,000 × 80% | @e2 **= $40,000**
```

A car or an {SUV|S U V} is called listed property. It's something that people also like to use for themselves, so the tax law keeps a closer eye on it. And it draws a line at 50%. [high] If you use it more than 50% for business, you can have everything from the last two videos. MACRS, bonus depreciation, and Section 179. [low] At 50% or less, you can't have any of that. You get {ADS|A D S}, the alternative depreciation system. For a car or an {SUV|S U V}, that's plain straight-line, over 5 years. [fifty] And look at which side 50% is on. Exactly half isn't enough. [r] Rosa is at 80%, so she can use the fast rules. [e] But only on the business part. 80% of $50,000 [e2] is $40,000, and that's true for the car and for the {SUV|S U V}.

## Why the car gets less (cap)

```screen
# The car has a cap, and personal use shrinks it
stack max=40000 The business part of the car: $40,000
- @c green 16000 $16,000 ;; First year
- @l (hatch) 24000 $24,000 ;; Later years, each with its own cap
eq @e A made-up cap: $20,000 | @e1 × 80% | @e2 **= $16,000**
--- @suv
# The SUV is too heavy for the cap
table | The car | The SUV
- @w Weight rating | 3,500 pounds | 7,000 pounds
- @y Yearly cap | Yes | No
- (total) @f First year | $16,000 | $40,000
note @s Over 6,000 pounds, the cap is gone ;; @s2 But Section 179 still has a limit for an SUV
```

With 100% bonus depreciation, Rosa should be able to deduct all $40,000, for either one. So what's wrong with the car? A passenger automobile has a cap on its depreciation, every single year. The real amounts change every year, so a question will give them to you. [e] We'll use one that we made up, a round $20,000 for the first year. But that cap is for a car that's used 100% for business. Rosa is at 80%, [e1] so she gets 80% of the cap. [e2] [c] That's $16,000. [l] The other $24,000 isn't lost. It goes to later years, and each one has its own cap. [suv] Now the {SUV|S U V}. [w] Its weight rating is 7,000 pounds. [s] Over 6,000 pounds, it isn't a passenger automobile, [y] so there's no cap. [f] Rosa takes the bonus on the whole business part, $40,000. [s2] Just be careful if somebody uses Section 179 instead. That one has a separate limit for heavy {SUVs|S U Vs}. Bonus depreciation doesn't.

## Three years of driving (use)

```screen
# In 2027, Rosa falls under the line
svg h=570
<column x="150" y="170" width="230" height="320" class="gray" data-at="y1" data-fx="fade" />
<text data-at="y1" x="265" y="150" text-anchor="middle">80%</text>
<column x="620" y="210" width="230" height="280" class="gray" data-at="y2" data-fx="fade" />
<text data-at="y2" x="735" y="190" text-anchor="middle">70%</text>
<column x="1090" y="330" width="230" height="160" class="green" data-at="y3" data-fx="fade" />
<text data-at="y3" x="1350" y="410">40%</text>
<path d="M40 490H1440" stroke="var(--text)" stroke-width="4" />
<path data-at="line" d="M40 290H1440" stroke="var(--text)" stroke-width="4" stroke-dasharray="14 10" />
<text data-at="line" x="1468" y="302">50%</text>
<text data-at="y1" x="265" y="548" text-anchor="middle">2025</text>
<text data-at="y2" x="735" y="548" text-anchor="middle">2026</text>
<text data-at="y3" x="1205" y="548" text-anchor="middle">2027</text>
```

So Rosa buys the {SUV|S U V} in May 2025, and she deducts all $40,000. [y1] In 2025, her business use is 80%. [line] And here's the line again, at 50%. [y2] In 2026, she's down to 70%. That's lower, but it's still over the line, so nothing happens. Then in 2027, she hires somebody who delivers the flowers in his own van. Now the {SUV|S U V} is mostly for family trips, [y3] and her business use is 40%. She's under the line. You don't pass this test once, and then forget about it. You have to pass it every year. And when you don't, two things happen.

## First, the recapture (recapture)

```screen
# First: she gives back the head start
table | She took | ADS rate | Under ADS
- @a 2025 | 40,000 | @a1 10% × 40,000 | @a2 4,000
- @b 2026 | 0 | @b1 20% × 35,000 | @b2 7,000
- (total) @t Before 2027 | $40,000 | | @t2 $11,000
stack @x max=40000 What Rosa took: $40,000
- @k gray 11000 $11,000 ;; She keeps this
- @r green 29000 $29,000 ;; Ordinary income in 2027
```

The first one is called recapture. Rosa got a big head start, and she has to give it back. So go through the earlier years, and ask what straight-line would have been. [a] In 2025, the business part was $40,000. Over 5 years, that's 20% a year, but the first year is only half a year, so it's [a1] 10%. [a2] $4,000. [b] 2026 is a full year, so it's 20%. But she was at 70% that year, and 70% of $50,000 is [b1] $35,000. [b2] So that's $7,000. [t] Rosa took $40,000 in those two years, [t2] and {ADS|A D S} would have given her $11,000. [x] [k] So she keeps $11,000, [r] and the other $29,000 goes into her income for 2027. It's ordinary income. She didn't sell the {SUV|S U V}, and nobody paid her anything. But she took those deductions early because it was a business car, and now it isn't.

## Then, straight-line (ads)

```screen
# Second: straight-line from here on
columns h=300 bare lines=2 max=20
- @c gray 2025 // 10% | 10
- @c+0.15 gray 2026 // 20% | 20
- @y green 2027 // 20% | 20
- @c+0.45 gray 2028 // 20% | 20
- @c+0.6 gray 2029 // 20% | 20
- @c+0.75 gray 2030 // 10% | 10
eq @e $50,000 × 40% × 20% | @e2 **= $4,000 for 2027**
text @more She stays on ADS, even if her business use goes back up
```

And the second thing is that she's on {ADS|A D S} now. [c] Here are the straight-line rates, over 5 years, with half a year at each end. [y] 2027 is the third year, so it's 20%. [e] And you use this year's business part. 40% of $50,000 is $20,000, [e2] and 20% of that is $4,000. So in 2027, Rosa has $29,000 of extra income, and a deduction of $4,000. [more] And there's no way back. If she's at 90% next year, it's still straight-line.

## Your turn with Theo (try)

```screen
# What goes into Theo's income for 2027?
[left 60]
table tight A heavy SUV, bought in 2026 | $40,000
- @a Business use in 2026 | 60%
- @b Bonus depreciation for 2026 | $24,000
- @c Business use in 2027 | 50%
- @d First-year rate under ADS | 10%
[right]
countdown
--- @done
# Exactly 50% is not enough
table Theo's SUV | Amount
- @t1 Deducted for 2026 | $24,000
- @t2 ADS: 10% of $24,000 | (2,400)
- (total) @t3 Income in 2027 | $21,600
text @t4 And his 2027 deduction: 20% × $20,000 = **$4,000**
```

Now you do one. In 2026, Theo buys an {SUV|S U V} for $40,000, and it's heavy enough that there's no cap. [a] He uses it 60% for business, [b] so he takes bonus depreciation on 60% of the cost, $24,000. [c] In 2027, his business use is exactly 50%. [d] The {ADS|A D S} rate for the first year is 10%. How much goes into his income for 2027? [stop] Stop the video here, and work it out. [pause 8] [done] If you said zero, look at the line again. He needs more than 50%, and he doesn't have it. [t1] He deducted $24,000. [t2] {ADS|A D S} would have given him 10% of that, $2,400. [t3] So $21,600 goes into his income. [t4] And for 2027, he gets straight-line. It's the second year, so that's 20%, on half of the cost. $4,000.

## Before you use a rate (recap)

```screen
# Find the business use first
recap
- @r1 What is the business use? | @r1b Business miles ÷ all miles
- @r2 More than 50%? | @r2b Fast rules, on the business part
- @r3 A passenger car? | @r3b The cap × business use
- @r4 50% or less? | @r4b ADS, straight-line
- @r5 Down to 50% or less later? | @r5b Recapture, and then ADS
```

Let's put it on one screen. [r1] Find the business use, [r1b] and leave out the commute. [r2] If it's more than 50%, [r2b] you can use the fast rules, on the business part of the cost. [r3] If it's a passenger car, [r3b] shrink the cap by the same percentage, and take the smaller number. [r4] At 50% or less, [r4b] it's {ADS|A D S}, from the first day. [r5] And if it drops to 50% or less in a later year, [r5b] take back the extra deductions, and then use {ADS|A D S}.

## Your turn (question)

Here's one from the book. Marcus buys an {SUV|S U V}, and the question gives you two rates. Before you use either of them, find out which side of the line he's on. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# Marcus starts out under the line
[left 52]
table Marcus's SUV | Amount
- @a Cost | $60,000
- @b Business part: 40% | $24,000
- (hl@d+0.5) @d ADS: 10% | $2,400
[right]
answers
- @ok $2,400
- @x1 $4,800 ;; Uses the MACRS rate
- @x2 $6,000 ;; Uses the whole cost
- @x3 $24,000 ;; Takes the bonus
```

Marcus uses his {SUV|S U V} 40% for business. So he's under the line from the very first year, and he has to use {ADS|A D S}. [a] The cost is $60,000, [b] and 40% of that is $24,000. [d] The first-year rate under {ADS|A D S} is 10%, [ok] so he deducts $2,400. What about the 7,000 pounds? That only means there's no cap. It's still listed property, so it still has to pass the 50% test. [x1] $4,800 uses the regular MACRS rate, and Marcus can't. [x2] $6,000 takes 10% of the whole cost, and leaves in the personal part. [x3] And $24,000 is bonus depreciation, which is only for people over the line.

## Where to go next (outro)

So whenever you see a car in a question, look for the miles before you look at the rates. [links] The full chapter is free on cpabear.com, along with practice questions, and a simulation with three vehicles and their mileage logs. [next] In the next video, somebody else has filled in a whole depreciation schedule, and it's your job to find what's wrong with it. [date] See you there.
