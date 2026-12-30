---
number: 11.7
title: Simulation: index-based rent // and a renewal
subtitle: One warehouse, two years, and a change of plans
bear: globe
voice: Rob
spoken: shine
links: This simulation, more like it, and the chapter
---

## When a lease changes after day one (hook)

```screen
# What if __@ti1 the rent can change__?
[left 38]
image price-basket 1:1 w=500
[right]
big @h1 A price index follows // what everyday things cost
list plain
- @h2 The index goes up, and __@h2+1 the rent goes up__
- @h3 Nobody knows how far, __@h3+1.2=yellow on day one__
--- @fr
# What if __@ti2 the plan changes__?
[left 38]
image blast-freezer 1:1 w=500
[right]
big @f1 Halden Cold Chain // installs $1,400,000 of freezers
list plain
- @f2 They __@f2+0.6=yellow can't be moved__ without a big cost
- @f3 So now it __@f3+0.6* expects to renew__
--- @tw
# The debt nearly __@ti3 doubles in a day__
columns h=400 $
- @w1 gray Before the new plan | ((@w1+0.8=black 850018))
- @w2 green After it | ((@w2+0.5 1621863))
text @w3 The lease itself __@w3+0.6=yellow hasn't changed__
```

This video is about two things that can happen after a lease begins: [ti1] the rent can change, and so can the plan. [h1] Some rents follow a price index, which measures what everyday things cost. [h2] When the index goes up, the rent goes up, too, [h3] and nobody knows how far on day one. [fr] And what if [ti2] the plan changes? [f1] Halden Cold Chain put $1,400,000 of freezers in a warehouse that it rents. [f2] They can't be moved without a big cost. [f3] So now it expects to renew its lease. [tw] On that day, its debt nearly [ti3] doubles, [w1] from about $850,000 [w2] to more than $1,600,000, [w3] and nobody has changed a word of the lease. [title] In this video, we'll work through a simulation about that warehouse. We'll see [view] what's on the screen, and put [plan] each fact on its date. We'll measure [dayone] the lease on day one, [cost] the cost of Year 2, and the liability [before after] before and after the new plan. Then we'll write [entry] the entry, and sort [small] three small leases. At the end, [ifs] we'll ask what if.

## What is on the screen (view)

```screen
# __@ti1 Halden Cold Chain__ rents a warehouse
[left 38]
image cold-warehouse 1:1 w=500
[right]
list plain
- @a1 5 years, from __@a1+0.8 January 1, Year 1__
- @a2 Rent: $300,000 × __@a2+1.6 the index ÷ 120__
- @a3 Paid __@a3+0.4* at the start__ of each year
- @a4 May renew for __@a4+0.8 3 more years__
--- @shot
# There are __@ti2 four exhibits__ and three parts
[left 68]
shot exam-view.png
- @exh (until@open) box 38,400,1912,208 ;; 1
- @open (until@cells) box 2008,228,940,1400 ;; 2
- @cells box 1314,1116,520,430 ;; 3
[right]
list numbers
- @exh Exhibits ;; Lease, memo, // factors, equipment
- @open The lease ;; __@op2 Read it slowly__
- @cells Part 1 ;; Five amounts for // the warehouse
[full]
small Practice exam view. Not affiliated with or endorsed by the AICPA, NASBA, or Prometric.
--- @parts
# What do __@ti3 the other parts__ ask?
buckets h=190
- @p2 ![ledger] Part 2
  - @p2b __@p2b+0.3 The entry__ for the new plan
- @p3 ![forklift] Part 3
  - @p3b Three __@p3b+0.4 small leases__
  - @p3c The cost of the forklifts
```

[ti1] Halden Cold Chain runs warehouses for frozen food, and it rents this one. [a1] The lease is for five years, from January 1, Year 1. [a2] The rent is $300,000, times the price index, divided by 120, which was the index on day one. [a3] Halden pays at the start of each year. [a4] And it may renew for three more years. [shot] This is the simulation, in our practice exam view. It's linked below the video. [exh] There are [ti2] four exhibits: the lease, a memo, a table of factors, and some equipment leases. [open] Start with the lease, [op2] and read it slowly. [cells] Part 1 asks for five amounts for the warehouse. [parts] What do [ti3] the other parts ask? [p2] Part 2 [p2b] is the entry for the new plan. [p3] Part 3 [p3b] is about three small leases, [p3c] and the cost of one of them.

## Put each fact on its date (plan)

```screen
# Every fact __@ti1 has a date__
timeline 0..8 pad=170 up=1
- @s1 span gray 0..5 The first plan: 5 years
- @s2 span green row=2 2..8 The new plan: 6 more years
- @d0 0 Day one ;; Index 120.0
- @d2 2 End of Year 2 ;; Index 127.2
- @d8 8 End of Year 8
--- @rt
# Which rate __@ti2 goes with which date__?
table Date | The plan | Borrowing rate
- @t1 Day one | __@t1+1 5 years__ | ((@t1b=black 6%))
- @t2 End of Year 2 | __@t2+1 6 more years__ | ((@t2b 7%))
text @t3 Never mix __@t3+0.8=yellow two dates__ in one amount
```

Before you calculate, remember that every fact [ti1] has a date. [d0] On day one, the index is 120, [s1] and Halden plans to stay for five years. [d2] At the end of Year 2, the index is 127.2, and the freezers are in. [s2] Now it plans on six more years, [d8] to the end of Year 8. [rt] Which rate [ti2] goes with which date? The memo gives two. [t1] On day one, for five years, Halden could borrow [t1b] at 6%. [t2] At the end of Year 2, for six years, it's [t2b] 7%. [t3] Don't mix facts from two dates in one amount. Most mistakes in this simulation come from that.

## Day one (dayone)

```screen
# Which rent do you use __@ti1 on day one__?
[left 38]
image pay-first 1:1 w=500
[right]
big @b1 $300,000 for every year
list plain
- @b2 Use the index __@b2+0.5* on day one__
- @b3 Don't __@b3+0.3=yellow guess what it will be__
- @b4 Leave out __@b4+0.4=yellow the renewal__
--- @as
# The asset is __@ti2 five payments__
timeline 0..5 pad=60
- @q1 0 $300,000 ;; Today
- @q1+0.3 1 $300,000
- @q1+0.6 2 $300,000
- @q1+0.9 3 $300,000
- @q1+1.2 4 $300,000
eq @q2 $300,000 × __@q2+1 4.465106__ = ((@q3 $1,339,532))
small Annuity due, 5 periods at 6%
--- @li
# Then the first payment __@ti3 goes out__
table The liability on day one | Amount
- @l1 Five payments | $1,339,532
- @l2 Paid today | (300,000)
- (total) @l3 Four are left | ((@l3+0.5 $1,039,532))
eq @l4 $300,000 × __@l4b 3.465106__ = __@l5 $1,039,532__
small Ordinary annuity, 4 periods at 6%
```

Part 1 begins on day one. Which rent do you use [ti1] on day one? [b1] Use $300,000 for every year. [b2] That's the rent with the index on day one. [b3] Don't guess what it will be later. [b4] And leave out the renewal, because Halden didn't expect to use it then. [as] So the right-of-use asset is [ti2] five payments. [q1] The first one is due today, so it's an annuity due. [q2] Multiply $300,000 by 4.465106, [q3] and the asset is $1,339,532. [li] Then the first payment [ti3] goes out. [l1] Take the five payments, [l2] less the $300,000 paid today, [l3] and the liability is $1,039,532. [l4] The factors give you the same answer. Four payments are left, and the next one is a year away, so use the ordinary annuity, [l4b] 3.465106. [l5] It's the same $1,039,532.

## The cost of Year 2 (cost)

```screen
# The rent for Year 2 __@ti1 went up__
eq @c1 $300,000 × __@c1b 123.6__ ÷ 120.0 = ((@c2 $309,000))
stack max=309000 Lease cost for Year 2: __@c5 $309,000__
- @c3 gray 300000 __@c3+0.3 $300,000__ ;; The planned cost
- @c4 (hatch) 9000 __@c4+0.3 $9,000__ ;; Extra
--- @dc
# Use __@ti3 the December before__
table Index on | Amount | Sets the rent for
- @dc1 December 1, Year 1 | 123.6 | __@dc1b Year 2__
- @dc2 December 1, Year 2 | 127.2 | __@dc2b=black Year 3__
text @dc3 An answer of $318,000 __@dc3+1.4=yellow uses it too soon__
--- @no
# Does the liability __@ti2=yellow go up, too__?
buckets h=190
- @o1 ![price-basket] Only the index moves
  - @o2 Expense the extra
  - @o2b __@o2b+0.3* Leave the liability alone__
- @o3 ![keys] The plan to renew changes
  - @o3b Measure the lease __@o3b+0.6 again__
```

Next is the lease cost for Year 2. The rent [ti1] went up. [c1] Take $300,000, times [c1b] 123.6, divided by 120, [c2] and Halden pays $309,000. [c3] It's an operating lease, so the planned cost is the same $300,000 every year. [c4] The other $9,000 is a variable payment, and it's an expense of Year 2. [c5] So the lease cost is the whole $309,000. [dc] Which index do you use? [ti3] The one from the December before. [dc1] December of Year 1 [dc1b] sets the rent for Year 2. [dc2] December of Year 2 [dc2b] sets the rent for Year 3. [dc3] If you got $318,000, you used the index a year too soon. [no] So does the liability [ti2] go up, too? No. [o1] If only the index moves, [o2] expense the extra, [o2b] and leave the liability alone. [o3] If the plan to renew changes, [o3b] then you measure the lease again. That hasn't happened yet.

## The liability before the new plan (before)

```screen
# Three payments __@ti1 are left__
timeline 0..5 pad=60
- @e0 span gray 0..2 Years 1 and 2: paid
- @e1 2 $300,000 ;; Due tomorrow
- @e1+0.3 3 $300,000
- @e1+0.6 4 $300,000
eq @e2 $300,000 × __@e2+1.2 2.833393__ = ((@e3 $850,018))
small Annuity due, 3 periods at 6%
--- @ro
# You can also __@ti2 get there year by year__
table | Year 1 | Year 2
- @r1 After the payment | $1,039,532 | @r4 $801,904
- @r2 Interest at 6% | 62,372 | @r5 48,114
- (total) @r3 December 31 | __@r3+0.4=black $1,101,904__ | ((@r6 $850,018))
text @r3b $309,000 paid January 1; __@r3c $300,000__ reduces liability
--- @tr
# What are __@ti3=yellow the traps__ here?
[left 38]
image covered-eyes 1:1 w=500
[right]
list plain
- @x1 $318,000 is __@x1+1.2=yellow the new rent__, // and it's too early for it
- @x2 7% is __@x2+0.6=yellow the new rate__, // and it's too early for that, too
```

Now go to the last day of Year 2, just before the plan changes. Three payments [ti1] are left. [e0] Years 1 and 2 are paid, [e1] and the next payment is due tomorrow. So it's an annuity due again. [e2] Multiply $300,000 by 2.833393, [e3] and the liability is $850,018. [ro] You can also [ti2] get there year by year. [r1] Start with $1,039,532, [r2] and add a year of interest at 6%. [r3] That's $1,101,904. [r3b] On January 1, Halden pays $309,000, but only the [r3c] $300,000 base rent reduces the liability, and the $9,000 increase is expensed. [r4] That leaves $801,904. [r5] Add another year of interest, [r6] and it's $850,018. [tr] What are [ti3] the traps here? [x1] $318,000 is the new rent, and it's too early for that. [x2] 7% is the new rate, and it's too early for that, too.

## The liability after the new plan (after)

```screen
# Why is a renewal __@ti1 likely now__?
[left 38]
image keys 1:1 w=480
[right]
big @y1 "Reasonably certain" to renew
list plain
- @y2 The freezers last __@y2+0.6 10 years__
- @y3 The lease has only __@y3+0.8=yellow 3 years left__
- @y4 So the company won't __@y4+0.4* leave them__
--- @mv
# So __@ti2 three things__ change
table tight | Before | After
- @m1 Payments left | 3 | __@m1+0.5 6__
- @m2 Each payment | $300,000 | __@m2b $318,000__
- @m3 Rate | 6% | __@m3+0.8 7%__
- @m4 Factor | 2.833393 | __@m4+1.2 5.100197__
- (total) @m5 Liability | $850,018 | ((@m5+0.5 $1,621,863))
small $300,000 × 127.2 ÷ 120.0 = $318,000
--- @br
# How much did __@ti3 each change__ add?
bridge h=420 $
- @g1 (start) Before | 850018
- @g2 3 more years | +713691
- @g3 Higher index | +93823
- @g4 Higher rate | -35669
- @g5 (total) After | ((@g5+0.5 1621863))
```

Then the freezers go in. Why is a renewal [ti1] likely now? [y1] The test is whether Halden is reasonably certain to renew. [y2] The freezers last 10 years, [y3] and the lease has only three years left. [y4] So Halden won't leave them behind. The lease has a new term, and you measure it again, with today's facts. [mv] That means [ti2] three things change. [m1] There are six payments left, for Years 3 to 8. [m2] Each one uses the latest index, 127.2, [m2b] so it's $318,000. [m3] The rate is the new one, 7%. [m4] The factor for six payments in advance is 5.100197, [m5] and the liability is $1,621,863. [br] How much did [ti3] each change add? [g1] Start with $850,018. [g2] Three more years add the most, about $714,000. [g3] The higher index adds about $94,000, [g4] and the higher rate takes away about $36,000. [g5] If your answer is wrong, check which of the three you left out.

## The entry for the new plan (entry)

```screen
# Both sides __@ti1 go up together__
eq @n1 __@n1c+0.5 $1,621,863__ - __@n1b+0.3 $850,018__ = ((@n2 $771,845))
journal December 31, Year 2
- @n3 Dr Right-of-use asset | 771,845
- @n4 Cr Lease liability | 771,845
--- @ga
# Is that __@ti2=yellow a loss__?
[left 38]
image scale 1:1 w=480
[right]
big @v1 No gain, and no loss
list plain
- @v2 It owes __@v2+0.3 more rent__
- @v3 It gets __@v3+0.3 3 more years__
- @v4 Year 2's cost __@v4+0.3* doesn't change__
--- @y3
# What does __@ti3 Year 3 cost__?
timeline 0..8 pad=60
- @k1 year gray 0..2 $300,000 a year
- @k2 year green 2..8 __@k2+0.7 $318,000__ a year, for 6 years
- @k2+0.4 2 The new plan
text @k3 Expense only __@k3+0.6 what the index adds__ above 127.2
```

Part 2 is the entry. Both sides [ti1] go up together. [n1] The liability has to go from [n1b] $850,018 to [n1c] $1,621,863, [n2] so it goes up by $771,845. [n3] Debit the right-of-use asset, [n4] and credit the lease liability. [ga] Is that [ti2] a loss? [v1] No, there's no gain and no loss. [v2] Halden owes more rent, [v3] but it gets the building for three more years. [v4] And the cost of Year 2 doesn't change. [y3] What does [ti3] Year 3 cost, then? [k1] The flat cost was $300,000 a year. [k2] From now on, it's $318,000 a year, for six years. [k3] A variable payment is now only what the index adds above 127.2.

## Three small leases (small)

```screen
# Can a small lease __@ti1 stay off__ the balance sheet?
stairs
- @i1 Is it 12 months // or less? | @i1b No > Record it
- @i2 Did the company // elect it? | @i2b No > Record it
- @i3 (end) Expense // the rent
text @i4 Count a renewal, if it's __@i4+1* reasonably certain__
--- @tl
# The trailers look __@ti4=yellow like 9 months__
[left 38]
image cold-trailer 1:1 w=500
[right]
list plain
- @tl1 A customer needs them longer
- @tl2 So a renewal is __@tl2+0.7 reasonably certain__
eq @tl3 9 months + 6 months = ((@tl3+0.9 15 months))
--- @th
# So __@ti2 which ones__ stay off?
cards h=230
- @j1 ![forklift] Forklifts ;; 11 months, // and elected // __@j1b They stay off__
- @j2 ![cold-trailer] Trailers ;; 15 months, // and elected // __@j2b=yellow Record them__
- @j3 ![big-copier] Copiers ;; 12 months, // not elected // __@j3b=yellow Record them__
--- @fk
# What did the forklifts cost __@ti3 in Year 1__?
timeline 0..11 pad=0
- @u1 year gray 0..1 Free
- @u2 year green 1..11 __@u2+1 10 payments__ of $4,000
- @u3 span gray 0..3 Year 1: 3 months
eq @u4 $40,000 ÷ 11 × 3 = ((@u5 $10,909))
text @u6 __@u6+0.8=yellow $8,000__ is only the cash paid in Year 1
```

Part 3 has three small leases. Can a small lease [ti1] stay off the balance sheet? [i1] It has to be 12 months or less, [i1b] with no purchase option that you expect to use. [i2] And the company has to elect it, for that kind of asset. [i2b] If it didn't, you record the lease. [i3] If both are true, you just expense the rent. [i4] But count a renewal, if it's reasonably certain. [tl] The trailers look [ti4] like nine months. [tl1] But Halden has a customer who needs them longer, [tl2] so it's reasonably certain to renew. [tl3] That's six more months, or 15 in all. [th] So [ti2] which ones stay off? [j1] The forklifts run for 11 months, and Halden made the election, [j1b] so they stay off. [j2] The trailers are over 12 months, [j2b] so record them. [j3] The copiers run for 12 months, but Halden didn't elect it for office equipment, [j3b] so record them, too. [fk] The last amount is what the forklifts cost [ti3] in Year 1. [u1] The first month is free, [u2] and then there are 10 payments of $4,000. That's $40,000 for 11 months. [u3] Year 1 has three of those months, [u4] so divide by 11, and multiply by 3. [u5] The cost is $10,909. [u6] $8,000 is only the cash paid in Year 1.

## What if the facts were different? (ifs)

```screen
# What if there were __@ti1=yellow no freezers__?
stack max=318000 Rent for Year 3: $318,000
- @z1 gray 300000 $300,000 ;; The planned cost
- @z2 (hatch) 18000 __@z2+0.4 $18,000__ ;; Extra
text @z3 The liability __@z3+0.4* isn't measured again__
--- @cm
# What if it __@ti2 paid a commission__?
[left 38]
image realtor 1:1 w=480
[right]
table Day one | Amount
- @z4 Five payments, as before | $1,339,532
- @z5 Commission to sign the lease | 12,000
- (total) @z6 Right-of-use asset | ((@z6+0.8 $1,351,532))
--- @lg
# What if it paid for __@ti3=yellow legal advice__?
[left 38]
image law-scale 1:1 w=480
[right]
big @z7 An expense, not the asset
list plain
- @z8 A commission: only __@z8+0.8 if you sign__
- @z9 Advice: __@z9+0.6=yellow with or without__ a lease
--- @mo
# What if the forklifts __@ti4=yellow stayed longer__?
[left 38]
image forklift 1:1 w=480
[right]
eq @o5 11 months + 6 months = ((@o5b=black 17 months))
text @o6 Over 12, so __@o6+0.7=yellow record the lease__
```

Now, what if there were [ti1] no freezers? Then the plan to leave after Year 5 wouldn't change, and only the index would move. [z1] The planned cost would still be $300,000, [z2] and the other $18,000 would be an expense of Year 3. [z3] The liability isn't measured again. [cm] What if Halden [ti2] paid a commission of $12,000 to get the lease? [z4] The five payments would stay the same, [z5] and you'd add the $12,000 [z6] to the asset. It would be $1,351,532. [lg] And what if it paid for [ti3] legal advice before it signed? [z7] That's an expense. [z8] You pay a commission only if you sign, [z9] but you pay for advice with or without a lease. [mo] Last, what if the forklifts [ti4] stayed longer? If the extension were reasonably certain, [o5] it would be 11 months, plus six, [o5b] or 17. [o6] That's over 12, so Halden would record that lease, too.

## Six habits for a lease that changes (recap)

```screen
# __@ti9 Six habits__ for a lease that changes
recap
- @y5 :calendar-days: Put each fact on its date | @y5b __@y5b+0.4* Don't mix two dates__
- @y6 :shopping-basket: Day one | @y6b Use __@y6b+0.4* the index on that day__
- @y7 :trending-up: Only the index moves | @y7b __@y7b+0.3* Expense the extra__
- @y8 :refresh-cw: The term changes | @y8b New __@y8b+0.4* years, rent, and rate__
- @y9 :clock: Is rent due tomorrow? | @y9b __@y9b+0.4* Annuity due__
- @y10 :forklift: A short lease | @y10b __@y10b+0.2=yellow Count the renewal__
```

Here are [ti9] six habits for a lease that changes. [y5] Put each fact on its date, [y5b] and don't mix two dates. [y6] On day one, [y6b] use the index on that day. [y7] When only the index moves, [y7b] expense the extra. [y8] When the term changes, [y8b] use the new years, the new rent, and the new rate. [y9] If rent is due tomorrow, [y9b] it's an annuity due. [y10] And for a short lease, [y10b] count the renewal, and check the election.

## Where to go next (outro)

You measure a lease with what you know on that day, so when the plan changes, you measure it again. [links] This simulation is free on cpabear.com, along with more like it, and the full chapter on leases. [next] In the next video, we'll begin with income taxes, and why the profit on the books isn't the profit on the tax return. [date] See you there.
