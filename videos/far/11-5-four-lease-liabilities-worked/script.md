---
number: 11.5
title: Four lease liabilities, // worked
subtitle: The same three questions, and a catch in each
bear: chart
voice: Tegan
spoken: shine
strip: Forklifts | Warehouse | Conveyor | Truck
links: Lease Accounting: the chapter, practice questions, and simulations
---

## One method, four contracts (hook)

```screen
# A lease liability is __@h1 always built the same way__
[left 38]
image contract 1:1 w=480
[right]
big @h2 The payments still to come, // at __@h2b what they are worth today__
list plain
- @h3 One clause can change // __@h3b* which payments count__
--- @c0
# Bear Co. leases __@c1 four things for its warehouse__
cards h=200
- @c2 ![forklift] __@c2b Forklifts__ ;; Repairs are // in the rent
- @c3 ![canoe-rack] __@c3b A warehouse__ ;; It could // leave early
- @c4 ![conveyor] __@c4b A conveyor__ ;; It can buy it // for very little
- @c5 ![canoe-truck] __@c5b* A truck__ ;; It promises // a value
```

A lease liability is [h1] always built the same way. [h2] Take the payments that are still to come, and bring them back to [h2b] what they're worth today. But the contracts differ, [h3] and one clause can change [h3b] which payments count. [c0] So let's take one company with [c1] four leases. Bear Co. makes canoes, and it's opening a new warehouse. [c2] The rent on its [c2b] forklifts includes the repairs. [c3] It could leave [c3b] the warehouse early. [c4] It can buy [c4b] the conveyor for much less than it's worth. [c5] And it promises what [c5b] the truck will be worth at the end. [title] In this video, we'll start with [method] three questions that work for any lease. Then we'll measure [forklifts] the forklifts, [warehouse] the warehouse, [conveyor] the conveyor, [truck] and the truck. We'll look at [meta] a much bigger promise, put [sheet] all four on the balance sheet, and see [short] which leases can stay off it.

## The three questions (method)

```screen
# Ask __@m1* the same three questions__ every time
cards h=230
- @m2 ![calendar] __@m2b How many years?__ ;; While reasonably // certain to stay
- @m3 ![cash] __@m3b Which payments?__ ;; Rent, and what // it expects to owe
- @m4 ![hourglass] __@m4b When is it paid?__ ;; That picks // the factor
--- @g0
# Not every payment __@g1 goes in__
buckets h=200
- @g2 ![check] Goes in
  - @g2 __@g2b* Fixed rent__
  - @g3 What it __@g3b* expects to owe__
- @g4 ![coin-jar] Stays out
  - @g4 Rent based on __@g4b=yellow use or sales__
  - @g5 Rent that is __@g5b=yellow already paid__
--- @f0
# The date of a payment __@f1* picks the factor__
table What it pays | The factor | For 4 years, at 6%
- @f2 The same, at the __@f2b end__ of each year | Ordinary annuity | 3.465106
- @f3 The same, at the __@f3b start__ of each year | Annuity due | 3.673012
- @f4 __@f4b One amount__, on one date | Present value of $1 | 0.792094
```

For every lease, [m1] ask the same three questions. [m2] First, [m2b] how many years? Count the ones that Bear is reasonably certain to stay for. [m3] Second, [m3b] which payments? [m4] And third, [m4b] when is each one paid? [g0] Not every payment [g1] goes in. [g2] The [g2b] fixed rent does, [g3] and so does anything else that Bear [g3b] expects to owe. [g4] Rent that depends on [g4b] use or sales stays out, [g5] and so does rent that's [g5b] already paid. [f0] Then the date [f1] picks the factor. [f2] For the same amount at [f2b] the end of each year, it's an ordinary annuity. [f3] At [f3b] the start of each year, it's an annuity due. That one's a little higher, because the money is paid sooner. [f4] And for [f4b] one amount on one date, use the present value of $1.

## The forklifts: repairs in the rent (forklifts)

```screen
strip 1
# One payment covers __@a1* the forklifts and their repairs__
[left 38]
image forklift-repair 1:1 w=500
[right]
big @a2 __@a2b $30,000__ every December 31
list plain
- @a3 For __@a3b four years__
- @a4 The rate is __@a4b 6%__
--- @b0
# Only the forklifts are __@b1 a lease__
table One year | Price alone | Share | Of the $30,000
- @b2 The forklifts | $27,000 | @b4 75% | @b5 ((@b5+0.4* $22,500))
- @b3 The repairs | 9,000 | @b4 25% | @b6 7,500
- @b4 (total) Total | $36,000 | @b4 100% | @b6 $30,000
text @b7 The $7,500 is __@b8 an expense as the repairs are done__
--- @c0
# So discount __@c1 only the $22,500__
eq @c2 $22,500 × 3.465106 = | @c3 ((@c3+0.4* $77,965))
stack max=90000 Four payments of $22,500: $90,000
- @c4 green 77965 $77,965 ;; The liability
- @c5 (hatch) 12035 $12,035 ;; __@c5b Interest__
strip done 1 @c3 $77,965
--- @d0
# Bear Co. could __@d1 combine the two__, and owe more
columns h=320 $
- (legend) green The lease liability on day one
- @d2 Split | 77965
- @d3 Combined: // __@d3b* all $30,000__ | ((@d3+0.6 103953))
text @d4 The practical expedient: one choice __@d5* for a whole class__
--- @e0
# Two mistakes __@e1=yellow to watch for__
table If you got | You used | The mistake
- @e2 $93,558 | $27,000, the price alone | __@e2b=yellow* The company pays less than that__
- @e3 $72,767 | $30,000 - __@e3a=yellow $9,000__ | __@e3b=yellow* The discount belongs to both__
```

Start with the forklifts. [a2] Bear pays [a2b] $30,000 at the end of each year, [a3] for [a3b] four years, [a4] and the rate is [a4b] 6%. The catch is in the payment. It covers [a1] two things: the forklifts, and a mechanic who keeps them running. [b0] Only the forklifts are [b1] a lease. The repairs are a service. So split the payment by what each would cost alone. [b2] The forklifts would cost $27,000 a year, [b3] and the repairs, $9,000. [b4] Together, that's $36,000, and the forklifts are 75% of it. [b5] Take 75% of what Bear really pays, and that's $22,500. [b6] The other $7,500 [b7] isn't in the liability. It's [b8] an expense as the repairs are done. [c0] So discount [c1] only the $22,500. [c2] Use the ordinary annuity for four payments, [c3] and the liability is $77,965. [c4] Bear will pay $90,000 in all. [c5] The difference is [c5b] interest that hasn't built up yet. [d0] Bear could also choose to [d1] combine the two. [d2] Then, in place of $77,965, [d3] the liability is $103,953, because [d3b] the whole $30,000 counts. [d4] It's called the practical expedient, and it's one choice [d5] for a whole class of assets. If a question doesn't mention it, split the payment. [e0] There are [e1] two mistakes to watch for. [e2] $93,558 uses the price of the forklifts alone. But Bear [e2b] pays less than that, because it gets a discount for taking both. [e3] And $72,767 takes off [e3a] the full $9,000 for repairs. That gives the whole discount to the forklifts, and [e3b] it belongs to both.

## The warehouse: a way to leave (warehouse)

```screen
strip 2
# Bear Co. could leave __@a1 after Year 5__
[left 38]
image canoe-rack 1:1 w=500
[right]
big @a2 __@a2b $50,000__ every December 31
list plain
- @a3 For __@a3b eight years__, at 6%
- @a4 The penalty to leave: __@a4b $30,000__
- @a5 It is __@a5b* reasonably certain to stay__
--- @b0
# It will stay, so __@b1* all eight years count__
timeline 0..8 pad=0
- @b2 span green 0..5 Five years it has to pay for
- @b3 span gray 5..8 Three more, if it stays
- @b2 5 w=300 Year 5 ;; It could leave
- @b3 8 w=300 Year 8 ;; The lease ends
eq @b5 $50,000 × 6.209794 = | @b6 ((@b6+0.4* $310,490))
strip done 2 @b6 $310,490
--- @c0
# What if Bear Co. __@c1 plans to leave__?
table If it leaves after Year 5 | Factor at 6% | Worth today
- @c2 __@c2b Five payments__ of $50,000 | 4.212364 | $210,618
- @c3 __@c3b The penalty__, $30,000 | 0.747258 | 22,418
- @c4 (total) Lease liability | | ((@c4+0.4* $233,036))
--- @d0
# The penalty or the last years, __@d1=yellow* never both__
columns h=430 $
- @d2 It stays | 310490
- @d3 It leaves | 233036
- @d4 Both, // __@d5=yellow by mistake__ | 332908
```

Next, the warehouse. [a2] The rent is [a2b] $50,000 at the end of each year, [a3] for [a3b] eight years, and the rate is still 6%. [a4] But Bear could leave [a1] after Year 5, if it pays [a4b] a $30,000 penalty. So the catch is in the first question: how many years? [a5] Moving would cost Bear far more than it would save, so it's [a5b] reasonably certain to stay. [b0] [b2] Bear has to pay for the first five years. [b3] The last three count as well, because it won't leave. So [b1] all eight are in. And if it won't leave, it won't owe the penalty. [b5] Take $50,000, times the factor for eight payments, [b6] and the liability is $310,490. [c0] Now change one fact. Say that Bear [c1] plans to leave after Year 5. [c2] Then only [c2b] five payments count. [c3] But at the end of Year 5, it will owe [c3b] the penalty, so that goes in. [c4] The liability is $233,036. [d0] What you [d1] never do is count both. [d2] If Bear stays, it pays for eight years. [d3] If it leaves, it pays for five, and the penalty. [d4] $332,908 has all eight years and the penalty, and [d5] that can't happen.

## The conveyor: cheap to buy (conveyor)

```screen
strip 3
# The conveyor has __@a1 two catches__
[left 38]
image conveyor 1:1 w=500
[right]
big @a2 $20,000 every __@a2b* January 1__
list plain
- @a3 For four years, at __@a3b 6%__
- @a4 Then it can buy it for __@a4b* $6,000__
--- @o0
# Bear Co. is __@o1* reasonably certain to buy__
columns h=430 $
- @o2 What it should // be worth | 35000
- @o3 The price // to buy it | ((@o3+0.6 6000))
--- @b0
# Put every payment __@b1 on its date__
timeline -0.5..4.5 pad=0
- @b0 year gray 0..1 Year 1
- @b0 year gray 1..2 Year 2
- @b0 year gray 2..3 Year 3
- @b0 year gray 3..4 Year 4
- @b2 0 w=300 __@b2b January 1__ ;; $20,000, // paid today
- @b3 1 w=300 January 1 ;; $20,000
- @b3+0.6 2 w=300 January 1 ;; $20,000
- @b3+1.2 3 w=300 January 1 ;; $20,000
- @b4 4 w=300 __@b4b December 31__ ;; $6,000, // to buy it
--- @c0
# Take out what is paid, and __@c1 put in the price__
bridge h=430 $
- @c2 (start) Four payments // of rent | 73460
- @c3 Paid // today | -20000
- @c4 The $6,000, // worth today | +4753
- @c5 (total) The // liability | ((@c5+0.6* 58213))
strip done 3 @c5 $58,213
--- @d0
# The asset __@d1* includes the first payment__
journal January 1, Year 1
- @d2 Dr __@d2+0.3 Right-of-use asset__ | __@d2b 78,213__
- @d3 Cr __@d3+0.3 Lease liability__ | 58,213
- @d4 Cr __@d4+0.3 Cash__ | 20,000
text @d5 $78,213 is the __@d6=yellow* asset, not the liability__
--- @e0
# Bear Co. will own it, so __@e1* use its whole life__
timeline 0..10 pad=0
- @e2 span gray row=1 0..4 The lease: 4 years
- @e3 span green row=2 0..10 The conveyor: 10 years
- @e2 4 w=300 Year 4 ;; Bear Co. buys it
- @e3 10 w=300 Year 10
eq @e4 $78,213 ÷ 10 years = | @e5 ((@e5+0.4* $7,821))
text @e6 Not $19,553, which __@e7=yellow stops after 4 years__
```

Then the conveyor, which has [a1] two catches: the date of the rent, and an option to buy. [a2] The rent is $20,000, and it's due every [a2b] January 1, starting today. [a3] That's for four years, at [a3b] 6% again. [a4] And at the end, Bear can buy it for [a4b] $6,000. [o0] [o2] By then, it should still be worth $35,000. [o3] Nobody gives up a price like that, so Bear is [o1] reasonably certain to buy, and the $6,000 is one of its payments. [b0] Now put each payment [b1] on its date. [b2] The first $20,000 is paid [b2b] today. [b3] Three more follow, at the start of Years 2, 3, and 4. [b4] And the $6,000 comes at [b4b] the end of Year 4. [c0] [c2] With the annuity due, all four payments of rent are worth $73,460. [c3] The first $20,000 is already paid, so take it out. [c4] Then [c1] put in the price to buy, which is worth $4,753 today. [c5] The liability is $58,213. [d0] In the entry, the asset [d1] includes the first payment. [d2] Debit the right-of-use asset, because Bear has the use of the conveyor. [d2b] It's $78,213. [d3] Credit the liability for what's still to pay, [d4] and credit cash for what was paid today. [d5] So if you get $78,213 for the liability, you've [d6] found the asset. [e0] [e2] The lease ends after four years, [e3] but the conveyor should last for 10, and Bear's going to own it. So [e1] amortize the asset over its whole life. [e4] That's [e5] $7,821 a year. [e6] Dividing by four gives $19,553, and [e7] that's only right for something you give back.

## The truck: a promised value (truck)

```screen
strip 4
# Bear Co. promises __@a1 what the truck will be worth__
[left 38]
image canoe-truck 1:1 w=500
[right]
big @a2 __@a2b $15,000__ every December 31
list plain
- @a3 For __@a3b five years__, at 5%
- @a4 It guarantees a value of __@a4b $12,000__
- @a5 It expects a value of __@a5b* $8,000__
--- @b0
# Count only __@b1* what it expects to owe__
stack max=12000 The guarantee: $12,000
- @b2 gray 8000 $8,000 ;; The truck itself
- @b3 green 4000 $4,000 ;; Bear Co. makes it up
text @b4 One payment, __@b5 at the end of Year 5__
--- @t0
# Add the two, __@t1 each with its own factor__
table At 5% | Factor | Worth today
- @t2 Five payments of $15,000 | 4.329477 | $64,942
- @t3 One payment of $4,000 | 0.783526 | 3,134
- @t4 (total) Lease liability | | ((@t4+0.4* $68,076))
strip done 4 @t4 $68,076
--- @d0
# The 90% test __@d1* counts the full $12,000__
stack max=80000 With the $4,000: __@d3 85%__ of the truck's __@d8 $80,000__
- @d2 gray 64942 $64,942 ;; The rent
- @d2 gray 3134 $3,134 ;; The guarantee
- (mark) @d2 72000 90%
stack @d4 max=80000 With the $12,000: __@d5 93%__
- @d4 green 64942 $64,942 ;; The rent
- @d4 green 9402 $9,402 ;; The guarantee
- (mark) @d4 72000 90%
text @d6 So the truck is __@d7* a finance lease__
```

Last, the truck. [a2] The rent is [a2b] $15,000 at the end of each year, [a3] for [a3b] five years, and this rate is 5%. [a4] Bear also guarantees [a1] what the truck will be worth when it goes back: [a4b] $12,000. That's a residual value guarantee. [a5] But this truck carries canoes down muddy roads, so Bear expects it to be worth only [a5b] $8,000. [b0] So how much of the $12,000 goes in? [b2] The truck itself should cover $8,000. [b3] Bear expects to make up the other $4,000, and [b1] that's the only part that counts. [b4] It's one payment, [b5] at the end of Year 5. [t0] So add two pieces, [t1] each with its own factor. [t2] The rent is worth $64,942 today, [t3] and the $4,000 is worth $3,134. [t4] The liability is $68,076. [d0] There's one place where [d1] the full $12,000 counts: the 90% test for a finance lease. The truck is worth [d8] $80,000. [d2] With the $4,000, the payments are worth [d3] 85% of that, and it looks like an operating lease. [d4] But the test uses the full guarantee, and with that, it's [d5] 93%. [d6] So the full amount makes this [d7] a finance lease, and its liability is still $68,076.

## A guarantee of $28 billion (meta)

```screen
strip off
# Meta made __@a1* the same kind of promise__
logo meta
[left 38]
image data-center 1:1 w=500
[right]
big @a2 A data center // __@a2b in Louisiana__
list plain
- @a5 If Meta leaves, it may owe money // when __@a5b the buildings are worth less__
small From Meta's Form 10-K for 2025
--- @s0
# At the end of 2025, the leases __@s1 had not begun__
logo meta
timeline 2024.9..2029.5 pad=0
- @s2 span gray 2025.8..2029 __@s2b* No lease liability yet__
- @s2 2025.8 w=360 October 2025 ;; Leases signed
- @s3 2029 w=300 __@s3b 2029__ ;; They begin
--- @b0
# A very large promise, __@b1* and no liability for it__
logo meta
stack max=28 What the buildings are promised to be worth
- @b2 (hatch) 28 __@b2b About $28 billion__
text @b3 "...RVG payments are __@b4=line* not probable__ and therefore, // __@b5=line* no liability has been recorded__."
small @b3 RVG: residual value guarantee. Meta's Form 10-K for 2025, at December 31, 2025
```

Meta has agreed to lease a giant [a2] data center project [a2b] in Louisiana, and it made [a1] the same kind of promise as Bear. [a5] If Meta leaves, and [a5b] the buildings are worth less than a set amount, it may have to make up the difference. [s0] [s2] The leases were signed in October 2025, [s3] but they don't begin until [s3b] 2029. So at the end of 2025, [s1] they hadn't begun, and there was [s2b] no lease liability for them yet. [b0] The set amount is [b2] very large: [b2b] about $28 billion. [b3] But at that date, Meta said that a payment was [b4] not probable, so [b5] no liability had been recorded. It's the same idea as Bear's truck. [b1] What counts isn't the size of the promise. It's what you expect to owe.

## All four on the balance sheet (sheet)

```screen
strip off
# Finance and operating leases are __@a1* kept apart__
table The lease | The five tests | So it is
- @a2 Forklifts | None is met | @a3 __@a3b Operating__
- @a3 Warehouse | None is met | __@a3b+0.7 Operating__
- @a4 Conveyor | It will buy the asset | __@a4b Finance__
- @a5 Truck | 93% in the 90% test | __@a5b Finance__
--- @b0
# On day one, there are __@b1 two pairs of lines__
statement Bear Co. ;; Part of the balance sheet, January 1, Year 1 | Year 1
- (label) Assets
- @b2 > __@b2+0.3 Operating lease right-of-use assets__ | $388,455
- @b3 > __@b3+0.3 Finance lease right-of-use assets__ | 146,289
- (label) Liabilities
- @b4 > __@b4+0.3 Operating lease liabilities__ | $388,455
- @b5 > __@b5+0.3 Finance lease liabilities__ | 126,289
--- @b6
# The gap of $20,000 is __@b7* rent already paid__
columns h=430 $
- @b6 Finance lease // assets | 146289
- @b6+0.8 Finance lease // liabilities | 126289
```

So where does it all land? [a1] The two kinds of lease are kept apart, so sort them first. [a2] The forklifts [a3] and the warehouse meet none of the five tests, so [a3b] they're operating leases. [a4] Bear is reasonably certain to buy the conveyor, [a4b] so that's a finance lease. [a5] And so is the truck, [a5b] because of the 90% test. [b0] That gives [b1] two pairs of lines. [b2] The operating leases add up to $388,455, [b4] and it's the same on both sides. [b3] The finance leases have assets of $146,289, [b5] but liabilities of only $126,289. [b6] For these, the asset is $20,000 more than the liability. That's [b7] the conveyor's first payment. It's part of the asset, and Bear doesn't owe it anymore.

## Which leases can stay off? (short)

```screen
# A lease of __@a1* 12 months or less__ can stay off
[left 38]
image big-copier 1:1 w=500
[right]
big @a2 Bear Co. rents a copier
list plain
- @a3 __@a3b 10 months__, at $500 a month
- @a4 __@a4b No asset__, and no liability
- @a5 The rent is __@a5b an expense, evenly__
--- @b0
# Count the months __@b1* from the first day__
table The lease | Can it stay off?
- @b2 10 months, and sure to buy | @b2b __@b2b+0.3=yellow No__
- @b3 12 months, and not sure to renew | @b3b __@b3b+0.3 Yes__
- @b4 4 years, with 10 months left | @b4b __@b4b+0.3=yellow No__
```

Some leases don't need any of this. [a2] Bear rents a copier, too, [a3] for [a3b] 10 months. A lease of [a1] 12 months or less can stay off the balance sheet, if Bear makes that choice for its office equipment. [a4] Then there's [a4b] no asset and no liability, [a5] and the rent is [a5b] an expense, spread evenly. [b0] But count with care. [b2] What about 10 months, with an option to buy that Bear is reasonably certain to use? [b2b] That goes on. [b3] Twelve months, with a renewal that it probably won't use? [b3b] That can stay off. [b4] And a four-year lease with only 10 months left? [b4b] It stays on, because you count [b1] from the first day of the lease, not from today.

## The whole thing on one screen (recap)

```screen
# What each clause does __@z0 to the liability__
recap
- @r1 :wrench: Repairs in the rent | @r1b Split by __@z1* the price of each alone__
- @r2 :door-open: A way to leave | @r2b __@z2* The years, or the penalty__
- @r3 :tag: A low price to buy | @r3b It goes in, and __@z3* you use the whole life__
- @r4 :calendar-check: Rent paid today | @r4b In the asset, __@z4=yellow* not the liability__
- @r5 :shield-check: A guarantee | @r5b __@z5* What you expect to owe__
- @r6 :clock: A short lease | @r6b 12 months or less, __@z6* from the first day__
```

Here's what each clause does [z0] to the liability. [r1] If the rent includes repairs, [r1b] split it by [z1] the price of each alone. [r2] If there's a way to leave early, [r2b] count [z2] the years or the penalty, never both. [r3] A low price to buy [r3b] goes in, and [z3] you amortize over the whole life. [r4] Rent that's paid today [r4b] is in the asset, [z4] and not in the liability. [r5] For a guarantee, [r5b] put in [z5] what you expect to owe. [r6] And a short lease [r6b] has 12 months or less, [z6] counted from its first day.

## Where to go next (outro)

[links] So when a lease looks hard, find the clause that's different, and ask which of the three questions it changes. [next] In the next video, we'll come back to Bear's leases after the first day, when the numbers start to move. [date] Come back when you're ready.
