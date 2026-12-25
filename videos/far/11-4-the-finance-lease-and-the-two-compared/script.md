---
number: 11.4
title: The finance lease, // and the two compared
subtitle: The same truck, treated as a purchase
bear: scale
links: Lease Accounting: the chapter, practice questions, and simulations
---

## Two trucks, one price (hook)

```screen
# Two trucks in Year 1: same rent, different numbers
columns h=560 $
- (legend) gray Truck 7
- (legend) green Truck 8
- @p Paid to Kodiak | 20000 | 20000
- @e Expense | 20000 | @e2 21904
- @c Operating cash outflow | 20000 | @c2 5055
```

Panda Industries leases two trucks from Kodiak, and they're identical. Both leases run for five years, [p] and in Year 1, Panda sends Kodiak $20,000 for each one. Now look at how they show up. [e] On the income statement, truck 7 costs $20,000, [e2] and truck 8 costs $21,904. [c] In the cash flow statement, truck 7 takes $20,000 out of operating activities. [c2] Truck 8 takes only $5,055. [title] In this video, you'll see what a finance lease does differently, and then we'll put the two kinds side by side, because that's how the exam likes to ask about them.

## As if Panda bought it (bought)

```screen
# A finance lease works like a loan and a purchase
buckets
- @t7 Truck 7: operating lease ;; Panda is renting
  - @t7 One lease cost
- @t8 Truck 8: finance lease ;; @bt Panda has, in effect, bought it
  - @int Interest on the loan
  - @am Amortization of the asset
--- @je1
# The payment: interest first, then the liability
journal December 31, Year 1
- @je1 Dr Interest expense | 5,055
- @je2 Dr Lease liability | 14,945
- @je3 Cr Cash | 20,000
eq @calc $84,247 × 6% **= $5,055**
```

There's one difference between the two contracts. For truck 8, Panda guarantees part of its value at the end. [t7] Truck 7 has no guarantee, so it's an operating lease, like in the last video. [t8] But the guarantee pushes truck 8 over the 90% line, so it's a finance lease. Panda doesn't expect to owe anything on the guarantee, so both leases start at the same $84,247. [bt] The accounting treats it as if Panda had borrowed money, and bought the truck. [int] So there are two expenses: the interest on the loan, [am] and the cost of using up what you bought. So here's Year 1. [je1] The interest is the same $5,055 as before, [calc] 6% of the opening liability. But this time, it gets its own line. [je2] The rest of the payment comes off the liability, [je3] and the cash goes out.

## Its own amortization (amort)

```screen
# The asset gets its own amortization
eq @a1 $84,247 | @a2 ÷ 5 years | @a2 **= $16,849 a year**
journal December 31, Year 1
- @a3 Dr Amortization expense | 16,849
- @a4 Cr Right-of-use asset | 16,849
note @a5 Not a plug this time ;; It is the same every year, whatever the interest does
--- @long
# How long to amortize depends on who keeps the truck
flow
- @own Will Panda end up with the truck? ;; Title passes, or it is reasonably certain to buy | @yes Yes > Useful life of the truck: // 10 years
- @no (end) The lease term: 5 years ;; Or the useful life, if that is shorter
```

Now the asset. In an operating lease, its amortization was a plug. Here, it stands on its own feet. [a1] Take the $84,247, [a2] and spread it evenly over five years. That's $16,849. [a3] Debit amortization expense, [a4] and credit the asset. [a5] It'll be the same amount every year, no matter what the interest is doing. [long] The exam has a trap here, and it's the five years. [own] Ask who has the truck when the lease is over. [yes] If the title passes to Panda, or Panda is reasonably certain to buy it, then it will use the truck for its whole life. So amortize over the 10 years. [no] If the truck goes back to Kodiak, like this one, use the lease term, unless the truck will wear out sooner.

## Both on one chart (chart)

```screen
# The finance lease costs more early, and less later
[left 62]
chart h=620 x=1..5 y=16000..23000:2000 $ xt="1 Year 1, 3 Year 3, 5 Year 5"
- @op line dark 1,20000 5,20000 at=3.7,20450 dur=1.4 ;; Operating
- @fin line green 1,21904 2,21007 3,20057 4,19049 5,17983 at=2.1,21500 dur=2 ;; Finance
[right]
table Year | Finance
- @r1 1 | $21,904
- @fin 2 | 21,007
- @r3 3 | 20,057
- @r4 4 | 19,049
- @r4 5 | 17,983
- @tot (total) Total | $100,000
text @same The same as operating
```

Add the two pieces together. $5,055 of interest, and $16,849 of amortization. [r1] That's $21,904 for truck 8 in Year 1. Here's the picture over all five years. [op] The operating lease is the flat line, $20,000 a year. [fin] The finance lease starts above it, and comes down. The amortization never moves, but the interest shrinks as Panda pays off the liability. [r3] By the third year, they're nearly the same. [r4] After that, the finance lease is the cheaper one. That's what front-loaded means: more of the expense comes early. [tot] Now add up the column. It's $100,000, exactly what Panda pays in rent. [same] And so is five years of the flat line. The kind of lease changes when the expense shows up, and never how much there is.

## Where the cash goes (cash)

```screen
# The same $20,000, in different sections
stack max=20000 Truck 7: operating lease
- @c1 gray 20000 $20,000 ;; Operating activities
stack max=20000 Truck 8: finance lease
- @c2 gray 5055 $5,055 ;; Operating activities
- @c3 green 14945 $14,945 ;; Financing activities
```

Now the cash flow statement. Panda pays $20,000 for each truck. [c1] With the operating lease, all of it is an operating cash outflow. It's rent. [c2] With the finance lease, you split the payment. The interest, $5,055, is still operating. [c3] But the other $14,945 is paying down debt, so it goes in financing activities. That's why truck 8 looked so cheap at the beginning. The cash didn't go away. It just moved.

## On the balance sheet (sheet)

```screen
# Next year's rent is not all a current liability
stack @liab max=69302 Lease liability at the end of Year 1: $69,302
- @cur green 15842 $15,842 ;; Current
- @non gray 53460 $53,460 ;; Noncurrent
table
- @y1 Payment in Year 2 | $20,000
- @y2 Interest for Year 2: $69,302 × 6% | (4,158)
- @y3 (total) Current portion | $15,842
--- @apart
# The two kinds stay on separate lines
table End of Year 1 | Truck 7, operating | Truck 8, finance
- @z1 Lease liability | $69,302 | $69,302
- @z2 Right-of-use asset | $69,302 | $67,398
note @z3 Never put the two kinds in the same line ;; Show them separately, or say in the notes where each one is
```

What about the balance sheet? [liab] At the end of Year 1, it's $69,302. How much of that is current? [y1] It's tempting to say $20,000, because that's next year's payment. [y2] But $4,158 of that payment is interest for Year 2, and Year 2 hasn't happened yet. [y3] The current portion is $15,842. [cur] That's how much the liability will drop in the next year. [non] The rest, $53,460, is noncurrent. Operating leases are split the same way. [apart] Now compare the two trucks. [z1] The liabilities match, every year. [z2] The assets don't, because truck 8's amortization was bigger in Year 1. [z3] And Panda can't put the two kinds together in one line. It shows them separately, or it says in the notes where each one is.

## Side by side (recap)

```screen
# The two leases, side by side
table | Operating | Finance
- @r1 Balance sheet | Asset and liability | Asset and liability
- @r2 Expense | One flat cost | Interest and amortization
- @r3 Expense in the early years | Lower | @r3b Higher
- @r4 Operating cash outflow | Higher | @r4b Lower
- @r5 Total over the lease | The same | The same
```

Let's put them side by side. [r1] Both kinds put an asset and a liability on the balance sheet. [r2] The operating lease has one flat cost. The finance lease has interest and amortization, on separate lines. [r3] So in the early years, the operating lease has the lower expense, [r3b] and the finance lease has the higher one. [r4] For operating cash, it's the other way around. The operating lease takes out more, [r4b] because the finance lease moves the principal to financing. [r5] And over the whole lease, the total expense is the same.

## Your turn (question)

Now you try one from the book, and there are no numbers in it. Polar signs a five-year lease. The question asks what changes if it's an operating lease, instead of a finance lease. Watch the order of that comparison. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# Lower expense, and more operating cash out
[left 55]
table Year 1 | Operating | Finance
- @w1 Expense | Payment | @w1b More
- @w2 Operating cash | Payment | @w2b Interest
note @ok Compared with a finance lease ;; Lower expense, higher operating outflow
[right]
answers
- @ok Lower; higher
- @x1 Higher; higher ;; Expense backward
- @x2 Lower; no effect ;; Cash is split
- @x3 No effect; higher ;; Only the total matches
```

The question starts from the operating lease, so do that one first. [w1] Its expense in Year 1 is the same as the payment. [w1b] A finance lease adds interest and amortization, and in Year 1, that comes to more. So the operating lease's expense is lower. [w2] Now the cash. The operating lease puts the whole payment in operating activities. [w2b] The finance lease puts only the interest there. So the operating lease's outflow is higher. [ok] Lower, and higher. Now the others. [x1] Higher expense is backward. That's the finance lease. [x2] No effect on cash forgets that a finance lease splits the payment. [x3] And no effect on expense would be true for all five years added up, but not for Year 1.

## Where to go next (outro)

That's the last of the lease videos. Same truck, same cash, and two ways to tell the story. [links] The full chapter is free on cpabear.com, along with practice questions, and a simulation where you account for one lease of each kind. [next] In the next video, we'll start on income taxes, and find out why the income in the books and the income on the tax return are almost never the same number. [date] See you there.
