---
number: 11.7
title: Simulation: index-based rent // and a renewal
subtitle: One warehouse, two years, and a change of plans
bear: globe
strip: The warehouse | The entry | Three small leases
links: This simulation, more like it, and the chapter
---

## A freezer that can't move (hook)

```screen
[left 46]
image freezers 4:3 ;; Workers bolting a giant blast freezer to the floor of a cold warehouse
[right]
# Halden plans to stay, and the debt nearly doubles
table Lease liability | End of Year 2
- @old Before the new plan | About $850,000
- @new After it | Over $1,600,000
text @why Not one word of the lease has changed
```

Halden runs refrigerated warehouses. It leases one of them for five years, and it has a choice to stay for three more. At first, it didn't expect to. Then it spent $1,400,000 on giant freezers, and bolted them to the floor. You don't leave freezers like that behind. So now Halden is reasonably certain to stay. [old] And its lease liability goes from $850,000 [new] to more than $1,600,000, on the same day. [why] The contract is exactly the same. [title] In this simulation, you'll work out both of those numbers, and the entry between them.

## What is on the screen (view)

```screen
# One warehouse, and three small leases
[left 68]
shot exam-view.png
- @exh (until@open) box 38,400,1912,208 ;; 1
- @open (until@cells) box 2008,228,940,1400
- @cells box 1314,1116,520,430
[right]
list numbers
- @exh Four exhibits ;; The lease, a memo, factors, equipment
- @open The warehouse lease ;; Rent that follows an index
- @cells Answer cells ;; Five in part 1
[full]
small Practice exam view. Not affiliated with or endorsed by the AICPA, NASBA, or Prometric.
```

Here it is, in our practice exam view. The link is below the video. [exh] There are four exhibits: the warehouse lease, a memo from the assistant controller, a table of present value factors, and a schedule of equipment leases. [open] The lease is the one to read slowly. The rent is paid in advance, every January 1, and it moves with a price index. [cells] The answer cells for part 1 are down here, and two more parts follow.

## Sort the facts by date (plan)

```screen
# Put every fact on its date first
timeline 0..8 pad=170 up=1
- @first span gray 0..5 The first plan: 5 years
- @full span green row=2 2..8 The new plan: 6 more years
- @d0 0 Day one ;; Index 120.0
- @d2 2 End of Year 2 ;; Index 127.2
- @d5 5 Year 5 ;; Could leave
- @d8 8 Year 8
text @two Two dates, so **two rates**: 6% on day one, and 7% at the end of Year 2
```

Before you calculate anything, put the facts on a line. [d0] On day one, the index is 120, [first] and Halden plans on five years. [d2] At the end of Year 2, the index is at 127.2, and the freezers go in. [full] That's when the plan changes to six more years, [d5] past Year 5, [d8] all the way to the end of Year 8. [two] Each of those dates has its own borrowing rate. It's 6% on day one, and 7% at the end of Year 2. Most of the mistakes in this simulation come from putting a fact on the wrong date.

## Your turn first (try)

```screen
# Try it before we work it
[left 58]
list numbers
- @go Open the simulation linked below the video
- @time Give yourself about 18 minutes
- @no Finish all three parts before you open **Show Correct Answer**
[right]
countdown Come back when you're done
```

Try it yourself first. [go] Open the simulation from the link below. [time] Give it about 18 minutes, [no] and finish all three parts before you look at the answers. [stop] Stop the video here, and come back when you're done. [pause 8]

## Day one, before and after the payment (dayone)

```screen
strip 1
# Day one: five payments, then four
table | Payments | Factor at 6% | Amount
- @a1 The asset | @a2 5, in advance | @a3 4.465106 | @a4 $1,339,532
- @l1 Liability after paying | @l2 4, a year apart | @l3 3.465106 | @l4 $1,039,532
text @idx Each payment is **$300,000**, at the index on day one
text @chk Check it: the two are $300,000 apart, the payment just made
```

Part 1 starts on day one. [a1] The first cell is the right-of-use asset. [a2] Halden will make five payments, and each one comes at the start of the year. [idx] How big are they? The index will move, but nobody knows how far. So on day one, you use the index as it stands, and every payment is $300,000. [a3] The factor for five payments in advance, at 6%, is 4.465106. [a4] So the asset is $1,339,532. [l1] Next, the liability right after the first payment. [l2] Four payments are left, and the next one is a whole year away. So this time it's an ordinary annuity. [l3] The factor is 3.465106, [l4] and the liability is $1,039,532. [chk] Now check it. The two amounts are $300,000 apart, and that's the payment that Halden just made.

## Year 2's cost (cost)

```screen
strip 1
# When the index moves, the extra is an expense
stack max=309000 Rent for Year 2: $309,000
- @fix gray 300000 $300,000 ;; The flat cost
- @var green 9000 $9,000
eq @f $300,000 × 123.6 ÷ 120.0 | @r **= $309,000**
note @no The liability doesn't move for this ;; A new index, by itself, never remeasures a lease
```

Then the lease cost for Year 2. The rent for Year 2 depends on the index from December of Year 1. [f] That's 123.6, so take $300,000, times 123.6, over 120. [r] Halden pays $309,000. [fix] The first $300,000 is the flat cost that it planned on. [var] The other $9,000 is a variable payment, and it goes straight to expense. So the cost for Year 2 is $309,000. [no] And here's the rule that part 1 is really testing. When only the index moves, you leave the liability alone. Remember that for the next cell.

## The liability before the new plan (before)

```screen
strip 1
# Before the new plan, nothing has been reset
table End of Year 2, before
- @n Payments left | 3, starting tomorrow
- @p Each payment | $300,000
- @r Rate | 6%
- @fac Factor, in advance | 2.833393
- @t (total) Lease liability | $850,018
text @trap Not $309,000 or $318,000: the index stays out until a remeasurement
```

Now go to the last day of Year 2, just before the plan changes. [n] Three payments are left, for Years 3, 4, and 5. And the next one is due tomorrow, so they're in advance again. [p] How much is each one? Still $300,000, because nothing has remeasured this lease yet. [r] The rate is still 6%, too. [fac] The factor for three payments in advance is 2.833393, [t] so the liability is $850,018. [trap] If you put in $309,000 or $318,000, you let the index into the liability too early.

## The liability after the new plan (after)

```screen
strip 1
# A new term resets everything
table | Before | After
- @y Payments left | 3 | 6
- @i Each payment | $300,000 | $318,000
- @r Rate | 6% | 7%
- @f Factor, in advance | 2.833393 | 5.100197
- @t (total) Lease liability | $850,018 | $1,621,863
eq @ix $300,000 × 127.2 ÷ 120.0 | @ix2 **= $318,000**
```

And now Halden is reasonably certain to renew. A change in the lease term is a real remeasurement, so you start over, with today's facts. [y] There are six payments left now, for Years 3 through 8. [i] This is the moment when the payments catch up with the index. [ix] Take $300,000, times 127.2, over 120, [ix2] and each payment is $318,000. [r] The rate is today's rate for a six-year loan, 7%. [f] Six payments in advance, at 7%, is 5.100197. [t] And that comes to $1,621,863. So three things changed at the same time: the years, the payments, and the rate. If you're close, but not quite there, check which one you left behind.

## The entry (entry)

```screen
strip done 1 @p1 $1,621,863
strip 2
# The asset goes up by the same amount
table
- @af After | $1,621,863
- @be Before | (850,018)
- @di (total) Remeasurement | $771,845
--- @p2
# Both sides grow together
journal December 31, Year 2
- @dr Dr Right-of-use asset | 771,845
- @cr Cr Lease liability | 771,845
strip done 2 @cr $771,845
note @ng No gain or loss ;; Halden owes more, but it gets three more years in the building
```

[p1] Part 2 is the entry, and you've already done the hard work. [af] The liability should be $1,621,863. [be] It's on the books at $850,018. [di] So it has to go up by $771,845. [p2] Now write the entry. [dr] Debit the right-of-use asset, [cr] and credit the lease liability. [ng] There's no gain, and no loss. Halden owes more money, but it also gets the building for three more years, so both sides grow together. And the lease cost for Year 2 stays where it was.

## Three small leases (small)

```screen
strip 3
# Is it short-term? Count the months, then check the election
table | Months | Elected? | Short-term?
- @f Forklifts | @f1 11 | @f2 Yes | @f3 Yes
- @t Trailers | @t1 9 + 6 = 15 | @t2 Yes | @t3 No
- @c Copiers | @c1 12 | @c2 No | @c3 No
note @both It takes both ;; 12 months or less, and an election for that class of asset
--- @cost
# The forklifts: spread 10 payments over 11 months
eq @p 10 × $4,000 | @p2 = $40,000
eq @p3 $40,000 ÷ 11 months | @p4 = $3,636.36
eq @q $3,636.36 × 3 months | @q2 **= $10,909**
note @miss If you got $8,000, you used the cash ;; October was free, but Halden used the forklifts in October
strip done 3 @q2 $10,909
```

Part 3 is about three small leases. Which ones can stay off the balance sheet? [both] It takes two things. The lease has to be 12 months or less, and Halden has to have elected the exception for that kind of asset. [f] The forklifts [f1] run for 11 months, and Halden probably won't extend. [f2] It made the election, [f3] so they're short-term. [t] The trailers look even shorter, at nine months. [t1] But Halden is reasonably certain to renew for six more, so it's really 15. [t2] The election doesn't help, [t3] and they go on the balance sheet. [c] The copiers [c1] are exactly 12 months, which is fine. [c2] But Halden never made the election for office equipment, [c3] so they go on, too. [cost] The last cell is the cost of the forklifts for Year 1. [p] The first month is free, so there are 10 payments of $4,000. [p2] That's $40,000, [p3] spread over all 11 months, [p4] or about $3,636 a month. [q] In Year 1, Halden has them for three months, October through December. [q2] The cost is $10,909. [miss] If you put $8,000, that's the cash for November and December, and it leaves October with no cost at all.

## Four places to lose points (recap)

```screen
# Before you leave a lease simulation
recap
- @r1 The index moves | Expense the extra
- @r2 The term changes | Reset years, payments, and rate
- @r3 Next payment due tomorrow | Annuity due
- @r4 A short lease | Count the renewal, check the election
```

So here's what to take with you. [r1] When only the index moves, expense the extra, and leave the liability alone. [r2] When the term changes, reset everything: the years, the payments, and the rate. [r3] Look at when the next payment is due. If it's tomorrow, you need an annuity due. [r4] And for a short lease, add any renewal that's reasonably certain, and then check whether the company made the election.

## Where to go next (outro)

That's the end of leases. [links] This simulation is free on cpabear.com, along with more like it and the full chapter. [next] Next, we start on income taxes, with the difference between what you tell your shareholders and what you tell the tax office. [date] See you there.
