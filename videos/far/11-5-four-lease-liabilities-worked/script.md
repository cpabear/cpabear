---
number: 11.5
title: Four lease liabilities, // worked
subtitle: Same steps each time, and one catch in each
bear: chart
strip: Forklifts | Warehouse | Truck | Conveyor
links: Lease Accounting: the chapter, practice questions, and simulations
---

## Four leases, four catches (hook)

```screen
[left 46]
image warehouse 4:3 ;; A new warehouse, half full, with forklifts, a truck, and a conveyor belt
[right]
# Bear leases everything in its warehouse
table The lease | The catch
- @a Forklifts | The rent includes repairs
- @b Warehouse | Bear can leave early
- @c Truck | Bear guarantees its value
- @d Conveyor | Bear can buy it cheaply
```

Bear Co. is opening a warehouse, and it leases almost everything in it. That's four leases, and every one of them has a catch. [a] The rent on the forklifts includes repairs. [b] Bear can walk away from the warehouse early. [c] It promises what the truck will be worth at the end. [d] And it can buy the conveyor for much less than it's worth. On the exam, the catch is what the question is really about. [title] In this video, you'll measure all four lease liabilities. The steps never change, so each one should get easier.

## Three questions, in order (method)

```screen
# Ask the same three questions every time
list numbers
- @y How many years? ;; Only what is reasonably certain
- @p Which payments? ;; Fixed rent, and what Bear expects to owe, but nothing based on use
- @w When is each one paid? ;; That picks the factor
text @last Then multiply, and add. Leave out anything **already paid**.
```

Here's the plan for all four. [y] First, how many years? Count the ones that Bear is reasonably certain to stay for. [p] Second, which payments? The fixed rent goes in, and so does anything else that Bear expects to owe under the lease, except rent that depends on use or sales. [w] And third, when is each payment made? That tells you which factor to use. [last] Then you multiply, and add. And a liability is what's still owed, so leave out anything that Bear has already paid.

## Problem 1: the forklifts (forklifts)

```screen
strip 1
# What is the lease liability on the forklifts?
[left 58]
table
- @r Paid each December 31 | $30,000
- @f Forklifts, on their own | $27,000
- @m Repairs, on their own | $9,000
- @t Term | 4 years
- @t+1.5 Factor for 4 payments, at 6% | 3.465106
[right]
countdown
```

Start with the forklifts. [r] Bear pays $30,000 at the end of every year, and that covers the forklifts and the repairs. [f] On their own, the forklifts would cost $27,000, [m] and the repairs would cost $9,000. Bear hasn't chosen to combine them. [t] The lease runs for four years, and the rate is 6%. What's the liability on day one? [stop] Stop the video here, and work it out. [pause 8]

## The forklifts, worked (forkliftstwo)

```screen
strip 1
# Only the rent goes into the liability
stack @one max=30000 One payment: $30,000
- @rent green 22500 $22,500 ;; Forklifts, 75%
- @fix gray 7500 $7,500 ;; Repairs, 25%
eq @pv $22,500 × 3.465106 | @tot **= $77,965**
strip done 1 @tot $77,965
--- @wrong
# Three ways to miss it
table If you got | You probably
- @x1 $103,953 | Discounted the whole $30,000
- @x2 $93,558 | Used the forklifts' own price, $27,000
- @x3 $72,767 | Took off the repairs' own price, $9,000
note @fair The discount belongs to both ;; $30,000 for two things that cost $36,000 on their own
```

Only the forklifts are a lease. The repairs are a service. So split the payment, using the prices on their own. $27,000 and $9,000 come to $36,000, and the forklifts are 75% of that. [one] So take 75% of the $30,000. [rent] That's $22,500 of rent. [fix] The other $7,500 is an expense, as the repairs get done. [pv] Now multiply the rent by the factor, [tot] and the liability is $77,965. [wrong] Did you get something else? [x1] $103,953 leaves the repairs in. That's allowed only if Bear chooses to combine the two. [x2] $93,558 uses the $27,000. But Bear doesn't pay that. It pays $30,000 for both, so it gets a discount, [fair] and the discount belongs to both of them. [x3] And $72,767 gives the whole discount to the forklifts.

## Problem 2: the warehouse (warehouse)

```screen
strip 2
# What is the lease liability on the warehouse?
[left 58]
table tight
- @r Rent each December 31 | $50,000
- @t Term | 8 years
- @q Price to leave after Year 5 | $30,000
- @s Reasonably certain to stay? | Yes
- @f1 Factor for 5 payments, at 6% | 4.212364
- @f2 Factor for 8 payments, at 6% | 6.209794
[right]
countdown
```

Next, the warehouse itself. [r] The rent is $50,000 at the end of each year, [t] and the lease runs for eight years. [q] But after Year 5, Bear may leave, if it pays a $30,000 penalty. [s] Bear just spent a lot of money getting the place ready, so it's reasonably certain that it'll stay. [f1] You have a factor for five payments, [f2] and one for eight. What's the liability? [stop] Stop the video here, and work it out. [pause 8]

## The warehouse, worked (warehousetwo)

```screen
strip 2
# Bear will stay, so count all eight years
timeline 0..8 pad=170
- @stay span green 0..8 Reasonably certain to stay
- @stay 0 Day one
- @five 5 Year 5 ;; Could leave
- @stay+0.4 8 Year 8
eq @pv $50,000 × 6.209794 | @tot **= $310,490**
strip done 2 @tot $310,490
--- @leave
# What if Bear plans to leave after Year 5?
table At 6% | Worth today
- @p1 Five payments of $50,000, × 4.212364 | $210,618
- @p2 The $30,000 penalty, × 0.747258 | 22,418
- @p3 (total) Lease liability | $233,036
note @never Never count the penalty and the years after it ;; Bear will do one or the other
```

This one is about the first question. How many years? [five] Bear could leave after Year 5. [stay] But it's reasonably certain that it won't, so all eight years count. And if it isn't leaving, it isn't paying the penalty, so forget about the $30,000. [pv] $50,000, times the factor for eight payments, [tot] is $310,490. [leave] Now change one fact. Suppose that Bear plans to leave after Year 5. [p1] Then you count only five payments, [p2] but Bear will owe the penalty, so that goes in, too, at its present value. That one uses the factor for a single amount, five years away. [p3] The liability would be $233,036. [never] So the penalty and the last three years never go in together. Bear will pay for one, or the other.

## Problem 3: the truck (truck)

```screen
strip 3
# What is the lease liability on the truck?
[left 58]
table tight
- @r Rent each December 31 | $15,000
- @t Term | 5 years
- @g Bear guarantees a value of | $12,000
- @e Bear expects a value of | $8,000
- @f1 Factor for 5 payments, at 5% | 4.329477
- @f2 Factor for 1 payment in 5 years | 0.783526
[right]
countdown
```

Now, the truck. [r] The rent is $15,000 at the end of each year, [t] for five years. [g] Bear guarantees that the truck will be worth $12,000 when it goes back. [e] But it's going to work that truck hard, so it expects it to be worth only $8,000. [f1] This time, the rate is 5%. You have a factor for the five payments, [f2] and one for a single amount, five years from now. What's the liability? [stop] Stop the video here, and work it out. [pause 8]

## The truck, worked (trucktwo)

```screen
strip 3
# Count what Bear expects to make up
stack @g max=12000 Bear's guarantee: $12,000
- @worth gray 8000 $8,000 ;; The truck
- @short green 4000 $4,000 ;; Bear makes it up
table At 5% | Worth today
- @p1 Five payments of $15,000, × 4.329477 | $64,942
- @p2 The $4,000 shortfall, × 0.783526 | 3,134
- @p3 (total) Lease liability | $68,076
strip done 3 @p3 $68,076
--- @wrong
# Three ways to miss it
table tight If you got | You probably
- @x1 $64,942 | Left out the guarantee
- @x2 $68,942 | Added the $4,000, but didn't discount it
- @x3 $74,344 | Counted all $12,000
note @where Where do you use the whole $12,000? ;; In the 90% test, when you classify the lease
```

The rent is easy, so look at the guarantee. [g] Bear promised $12,000. [worth] The truck will cover $8,000 of that. [short] So Bear expects to write a check for the other $4,000, and that's what goes into the liability. [p1] Five payments of $15,000 are worth $64,942. [p2] The $4,000 is one payment, five years away, so it's worth $3,134 today. [p3] Together, that's $68,076. [wrong] Here's how people miss it. [x1] $64,942 forgets the guarantee. [x2] $68,942 adds the $4,000 as it stands, without discounting it. [x3] And $74,344 counts the full $12,000. Is there ever a time to use the full amount? [where] Yes. It goes into the 90% test, when you decide what kind of lease it is. But for the liability, use only what Bear expects to owe.

## Problem 4: the conveyor (conveyor)

```screen
strip 4
# What is the lease liability on the conveyor?
[left 58]
table tight
- @r Rent each **January 1** | $20,000
- @t Term | 4 years
- @o Bear may buy it at the end for | $6,000
- @e It should be worth | $35,000
- @f1 Ordinary annuity, 4 at 6% | 3.465106
- @f2 Annuity due, 4 at 6% | 3.673012
- @f3 One payment in 4 years | 0.792094
[right]
countdown
```

The last one is the conveyor, and it has two catches in it. [r] The rent is $20,000, and Bear pays it every January 1, starting on the first day. [t] The lease runs for four years. [o] At the end, Bear can buy the conveyor for $6,000. [e] By then, it should still be worth $35,000. [f1] Here are three factors at 6%: an ordinary annuity, [f2] an annuity due, [f3] and a single payment, four years away. What's the liability, right after the first payment? [stop] Stop the video here, and work it out. [pause 8]

## The conveyor, worked (conveyortwo)

```screen
strip 4
# Take out what is paid, and put in the price
bridge h=430 $
- @b1 (start) Four payments of rent | 73460
- @b2 Paid on day one | -20000
- @b3 The $6,000 price, worth today | +4753
- @b4 (total) Lease liability | 58213
strip done 4 @b4 $58,213
--- @asset
# Bear will own it, so amortize it like an owner
table The conveyor | 
- @c1 Lease liability | $58,213
- @c2 Paid on day one | 20,000
- @c3 (total) Right-of-use asset | $78,213
eq @c4 $78,213 ÷ 10 years | @c5 **= $7,821 a year**
note @life Not over the 4 years of the lease ;; Bear expects to use it for all 10
```

Would Bear buy something worth $35,000 for $6,000? Of course it would. So it's reasonably certain to buy, and the $6,000 is one of its payments. [b1] Now the rent. It's paid at the start of each year, so use the annuity due factor. That's $73,460 for all four payments. [b2] But the first $20,000 is already gone, so take it out. [b3] The $6,000 is four years away, so it's worth $4,753 today. [b4] That makes the liability $58,213. If you got $78,213, you forgot that the first payment was already made. That number isn't useless, though. [asset] It's the right-of-use asset. [c1] Take the liability, [c2] and add what Bear paid on day one. [c3] $78,213. [c4] And here's one more thing that the option changes. The conveyor should last 10 years, and Bear is going to own it. [c5] So it amortizes the asset over all 10 years, [life] and not over the four years of the lease.

## The four catches (recap)

```screen
# What each catch does to the liability
recap
- @r1 Repairs in the rent | Split them out by price
- @r2 A way to leave early | The years, or the penalty
- @r3 A guarantee | What Bear expects to make up
- @r4 A price to buy it | In, if it is reasonably certain
- @r5 Rent on day one | Already paid, so it is out
```

So here are the catches. [r1] When the rent includes a service, split it out by price. [r2] When there's a way to leave early, count the years or the penalty, but never both. [r3] With a guarantee, count what Bear expects to make up. [r4] If there's a price to buy, it goes in when Bear is reasonably certain to use it. [r5] And rent that's paid on the first day isn't part of the liability at all.

## Your turn (question)

Here's a short one from the book to finish. It's about the leases that never get this far, because the company may leave them off its balance sheet. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# Kodiak: the 12-month lease
answers
- @x1 A 10-month lease with a purchase option... ;; Certain to buy, so it can't be short-term
- @x2 A 9-month lease... ;; Really 15 months, with the renewal
- @x3 A four-year lease... ;; It started out at four years
- @ok A 12-month lease with a 12-month renewal option... ;; Unlikely to renew, so it stays at 12 months
```

The exception is for a lease of 12 months or less, and you count the months the same way you did for the warehouse. [x1] The first one is only 10 months, but Kodiak is reasonably certain to buy, and that rules it out. [x2] The second one says nine months. But Kodiak is reasonably certain to renew for another six, so it's really 15. [x3] The third one has 10 months left. That doesn't matter, because you look at the term when the lease begins, and it began at four years. [ok] And the last one has an option to renew, but Kodiak probably won't use it. So the term is 12 months, and that's short enough.

## Where to go next (outro)

Four catches, and the same three questions every time. [links] The full chapter is free on cpabear.com, along with practice questions and simulations. [next] That was all on day one. In the next video, we'll take four problems from the years after that, when the numbers start to move. [date] See you there.
