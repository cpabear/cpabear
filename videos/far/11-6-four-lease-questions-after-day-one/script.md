---
number: 11.6
title: Four lease questions // after day one
subtitle: Year-end, the current portion, free rent, and the shelves
bear: camera
voice: Brendon
spoken: shine
strip: Year-end | Current portion | The office | The shelves
links: Lease Accounting: the chapter, practice questions, and simulations
---

## A lease keeps moving after day one (hook)

```screen
# After day one, __@h1 the numbers start to move__
[left 38]
image calendar 1:1 w=480
[right]
big @h2 What a company owes // changes __@h2b all the time__
list plain
- @h3 Interest makes it __@h3b bigger__
- @h4 Payments make it __@h4b smaller__
- @h5 So look for // __@h5b* the date__ in the question
--- @c0
# Bear Co. has __@c1 four questions__
cards h=200
- @c2 ![conveyor] __@c2b Year-end__ ;; What does // it owe now?
- @c3 ![forklift] __@c3b Current portion__ ;; How much // of the debt?
- @c4 ![office] __@c4b Free rent__ ;; What does // Year 1 cost?
- @c5 ![shelves-bolt] __@c5b* The shelves__ ;; Over how // many years?
```

On the day a lease begins, you measure what the company owes. [h1] After that, the numbers start to move, [h2] and the amount changes [h2b] all the time. [h3] Interest makes it [h3b] bigger, [h4] and payments make it [h4b] smaller. [h5] So when a question isn't about day one, look for [h5b] the date that it gives you. [c0] Bear Co. makes canoes, and it leases almost everything in its warehouse. It has [c1] four questions. [c2] What does it owe on the conveyor [c2b] at year-end? [c3] How much of the forklift debt is [c3b] current? [c4] What does an office cost when it comes with [c4b] free rent? [c5] And how long can it use [c5b] the shelves that it built? [title] In this video, we'll answer each one. We'll start [yearend] with year-end, [current] and then the current portion. We'll spread [free] the free rent, [allowance] and see what happens when the landlord pays for the walls. Then we'll look at [shelves] the shelves, [control] and at a landlord with the same owner. At the end, we'll see [lands] where every answer lands.

## The conveyor at year-end (yearend)

```screen
strip 1
# What does it owe __@a1* at the end of Year 1__?
[left 38]
image conveyor 1:1 w=500
[right]
big @a2 On day one: __@a2b $58,213__
list plain
- @a3 The rate is __@a3b 6%__
- @a4 $20,000 is due // every __@a4b January 1__
--- @b0
# The next payment is __@b1* one day too late__ to count
timeline -0.35..1.35 pad=0
- @b2 span green 0..1 __@b2b A year of interest__
- @b2 0 w=420 January 1, Year 1 ;; The first $20,000 // __@b2a is paid__
- @b3 1 w=420 December 31, Year 1 ;; The balance sheet
- @b4 1 ^ w=420 __@b4b January 1, Year 2__ ;; The next $20,000
--- @t0
# So the liability __@t1* only went up__
tacct Lease liability
- @t2 right January 1, Year 1 | 58,213
- @t3 right __@t3b Interest__ at 6% | 3,493
- @t4 right (total) December 31, Year 1 | ((@t4+0.4* 61,706))
strip done 1 @t4 $61,706
--- @j0
# One entry, __@j1 and no cash__
journal December 31, Year 1
- @j2 Dr __@j2+0.3 Interest expense__ | 3,493
- @j3 Cr __@j3+0.3 Lease liability__ | 3,493
text @j4 $41,706 takes off __@j5=yellow* tomorrow's payment__
--- @x0
# Year 1 has __@x1 two costs__
bridge h=430 $
- @x2 (start) Interest | 3493
- @x3 Amortization, // over __@x3b 10 years__ | +7821
- @x4 (total) The cost // of Year 1 | ((@x4+0.6* 11314))
--- @s0
# It climbs all year, and __@s1* drops on January 1__
chart h=560 x=0..4 y=0..80000:20000 $ xt="0 Year 1, 1 Year 2, 2 Year 3, 3 Year 4, 4 The end"
- @s2 line green 0,58213 1,61706 1,41706 2,44208 2,24208 3,25660 3,5660 4,6000 at=1.15,56000 ;; What it owes
- @s3 note 3.2,17000 ;; $6,000 to buy it
- @s4 ring 4,6000
```

Start with the conveyor. [a2] On day one, the liability was [a2b] $58,213, [a3] and the rate is [a3b] 6%. [a4] Rent of $20,000 is due every [a4b] January 1. So what does Bear owe [a1] at the end of Year 1? [b0] Look at the dates. [b2] The first payment [b2a] went out on day one, so the liability doesn't include it. Since then, there's been [b2b] a year of interest, and no payment. [b3] The balance sheet is dated December 31. [b4] The next $20,000 is due [b4b] the next morning, [b1] one day too late to count. [t0] So in Year 1, the liability [t1] only went up. [t2] Start with $58,213, [t3] and add [t3b] interest at 6%, which is $3,493. [t4] Bear owes $61,706. [j0] There's one entry, [j1] with no cash in it. [j2] Debit interest expense, because Bear has owed the money for a year. [j3] Credit the liability, because the interest hasn't been paid. [j4] If you got $41,706, you took off [j5] a payment that hasn't happened yet. [x0] That's not all that the conveyor costs, because a finance lease has [x1] two costs. [x2] There's the interest, [x3] and there's amortization. Bear's going to own the conveyor, so that's spread over [x3b] 10 years, at $7,821 each. [x4] Together, that's $11,314. [s0] And here's the liability for the whole lease. [s2] The liability climbs through each year, and [s1] drops every January 1. [s3] At the end, only [s4] $6,000 is left, and that's the price to buy the conveyor.

## The forklifts: how much is current? (current)

```screen
strip 2
# Bear Co. owes $60,143. __@a1* How much is current?__
[left 38]
image forklift 1:1 w=500
[right]
big @a2 $22,500 __@a2b every December 31__
list plain
- @a3 On day one, it owed __@a3b $77,965__
- @a4 After a year, it owes __@a4b $60,143__
--- @t0
# Read __@t1 next year's row__
table The year | Interest at 6% | Comes off | What is left
- @t2 Year 1 | $4,678 | $17,822 | $60,143
- @t3 Year 2 | __@t4 3,609__ | ((@t5+0.4* 18,891)) | @t6 __@t6+0.3 41,252__
text @t7 Each payment of $22,500 is __@t8 interest first__
--- @s0
# The current portion is __@s1* the principal for Year 2__
stack max=60143 What it owes at December 31, Year 1: $60,143
- @s2 green 18891 $18,891 ;; __@s2b Current__
- @s3 gray 41252 $41,252 ;; __@s3b Noncurrent__
strip done 2 @s2 $18,891
--- @w0
# Two mistakes __@w1=yellow come close__
table If you got | You used | The mistake
- @w2 $22,500 | The whole payment | __@w2b=yellow* $3,609 is not owed yet__
- @w3 $17,822 | The row for Year 1 | __@w3b=yellow* That part is already paid__
--- @m0
# Microsoft's note shows __@m1* the same kind of gap__
logo microsoft
[left 38]
image servers 1:1 w=500
[right]
columns h=300 max=9 $
- (legend) @m0a gray In billions, at June 30, 2026
- @m2 Payments due // in a year | ((@m2+0.6 7.1))
- @m3 Current // liability | ((@m3+0.6 4.3))
small @m0a Finance leases only. Rounded, // from Microsoft's Form 10-K for fiscal 2026
```

Next, the forklifts. [a2] Without the repairs, the rent is $22,500 [a2b] at the end of each year. [a3] On day one, Bear owed [a3b] $77,965. Add a year of interest, take off the first payment, [a4] and now it owes [a4b] $60,143. [a1] How much of that is current? [t0] To find out, look at [t1] next year. [t2] In Year 1, $17,822 came off the debt. [t3] In Year 2, the interest is lower, [t4] $3,609, because Bear owes less. [t7] Every payment covers [t8] the interest first, [t5] so $18,891 comes off. [t6] That leaves $41,252. [s0] So the current portion is [s1] the principal in the Year 2 payment. [s2] $18,891 is [s2b] current, [s3] and the other $41,252 is [s3b] noncurrent. [w0] Two mistakes [w1] come close. [w2] $22,500 is the whole payment. But [w2b] $3,609 of it is interest for a year that hasn't started, so Bear doesn't owe it yet. [w3] And $17,822 is from the wrong row. [w3b] That part was paid in Year 1. [m0] Microsoft leases data centers, so it shows this at a much larger scale. [m0a] At the end of June 2026, its finance leases called for [m2] $7.1 billion of payments in the next year. [m3] But only $4.3 billion of the liability was current. That's [m1] the same kind of gap, and most of it is interest.

## The office: six months free (free)

```screen
strip 3
# Bear Co. pays nothing __@a1 for six months__
[left 38]
image free-months 1:1 w=500
[right]
big @a2 An office for __@a2b three years__
list plain
- @a3 $6,000 __@a3b a month__
- @a4 The first six months // are __@a4b* free__
--- @b0
# Spread all the rent __@b1* over all three years__
timeline 0..36 pad=0
- @b0 year gray 0..12 Year 1
- @b0 year gray 12..24 Year 2
- @b0 year gray 24..36 Year 3
- @b2 span gray 0..6 Free
- @b3 span green 6..36 30 payments of $6,000: __@b4 $180,000__
eq @b5 $180,000 ÷ 3 years = | @b6 ((@b6+0.4* $60,000))
strip done 3 @b6 $60,000
--- @c0
# The cost is flat, __@c1 and the cash is not__
columns h=440 $
- (legend) gray Cash paid
- (legend) green Lease cost
- @c2 Year 1 | 36000 | 60000
- @c3 Year 2 | 72000 | 60000
- @c4 Year 3 | 72000 | 60000
--- @d0
# At the end of Year 1, the asset is __@d1 $24,000 lower__
bridge h=430 $
- @d2 (start) Lease // liability | 135377
- @d3 Accrued // rent | -24000
- @d4 (total) Right-of-use // asset | ((@d4+0.6* 111377))
--- @w0
# Most of WeWork's leases had __@w1* free rent__
logo wework
[left 38]
image coworking 1:1 w=500
[right]
big @w2 It rented offices, // and rented out desks
text @w3 "...a large majority of the // Company's lease agreements // contain provisions for // __@w4=line* free rent periods__"
small From WeWork's Form 10-K for 2021
--- @x0
# In 2019, its cost was __@x1* well above its rent__
logo wework
bridge h=410 $
- @x2 (start) Rent // owed | 1.87
- @x3 Spread // evenly | +0.92
- @x4 Paid by // landlords | -0.24
- @x5 (total) Lease // cost | ((@x5+0.6 2.55))
small @x2 In billions. Rounded, from WeWork's Form 10-K for 2021
```

Now the office. [a2] It's an operating lease for [a2b] three years, [a3] at $6,000 [a3b] a month. [a4] But the first six months are [a4b] free, so Bear pays nothing [a1] until July. What does Year 1 cost? [b0] [b2] Take the six free months out of the 36, [b3] and there are 30 payments. [b4] That's $180,000. Then [b1] spread it over all three years, the free months, too. [b5] [b6] The cost is $60,000 a year. [c0] The cost is flat, [c1] and the cash isn't. [c2] In Year 1, Bear pays $36,000, and records $60,000. [c3] In Year 2, it pays $72,000, and still records $60,000. [c4] And Year 3 is the same. [d0] So after Year 1, the cost is [d1] $24,000 ahead of the cash. That's accrued rent, and it comes off the asset. [d2] If the liability is $135,377, [d3] take away the $24,000, [d4] and the asset is $111,377. [w0] Free rent is common in real leases. [w2] WeWork rented offices, and rented out desks in them. [w3] It said that most of its leases had [w4] free rent periods, [w1] and that shows in its numbers. [x0] [x2] For 2019, it owed $1.87 billion of rent. [x3] Spreading free and rising rent evenly added $0.92 billion. [x4] A part of what landlords paid took off $0.24 billion. [x5] So the cost was $2.55 billion, [x1] well above the rent. So what do you do when the landlord pays you? That's next.

## When the landlord pays for the walls (allowance)

```screen
# The landlord pays __@a1 part of the cost__
[left 38]
image build-money 1:1 w=500
[right]
big @a2 Bear Co. builds walls: __@a2b $45,000__
list plain
- @a3 It __@a3b* owns__ them
- @a4 On day one, the landlord // gives it __@a4b $18,000__
--- @b0
# Two assets, __@b1* and two amounts__
buckets h=210
- @b2 ![inside-walls] The walls
  - @b3 At the full cost: __@b3+0.4* $45,000__
  - @b4 Not __@b4+0.4=yellow $27,000__
- @b5 ![office] The office lease
  - @b6 The asset is __@b6+0.4* $18,000 lower__
  - @b7 So the cost is lower, too
--- @j0
# The $18,000 is __@j1* a lease incentive__
journal January 1, Year 1
- @j2 Dr __@j2+0.3 Cash__ | 18,000
- @j3 Cr __@j3+0.3 Right-of-use asset__ | 18,000
eq @j4 ($180,000 - $18,000) ÷ 3 years = | @j5 ((@j5+0.4* $54,000))
text @j6 Without the $18,000, it was __@j6b $60,000__
```

[a2] Say that Bear builds new walls in that office, for [a2b] $45,000, [a3] and it [a3b] owns them. [a4] On day one, the landlord gives it [a4b] $18,000 to pay for [a1] part of the cost. The exam calls that a tenant improvement allowance. [b0] It's tempting to put the walls on the books at $27,000, but these are [b1] two assets, with two amounts. [b2] The walls belong to Bear, [b3] so they go on the books at the full $45,000, [b4] and not at $27,000. [b5] The $18,000 belongs to the lease. [b6] It makes the right-of-use asset lower, [b7] so the lease costs less every year. [j0] In other words, it's [j1] a lease incentive. [j2] Debit cash, for what the landlord paid, [j3] and credit the right-of-use asset. [j4] Then the cost of the office is $180,000, less $18,000, over three years. [j5] That's $54,000 a year. [j6] Without the allowance, it was [j6b] $60,000.

## The shelves: whose life counts? (shelves)

```screen
strip 4
# The shelves could __@a1* outlast the lease__
[left 38]
image shelves-bolt 1:1 w=500
[right]
big @a2 Shelves, for __@a2b $96,000__
list plain
- @a6 Bolted down, so they __@a6b stay there__: // __@a7* leasehold improvements__
- @a3 Ready on __@a3b January 1, Year 3__
- @a4 They would last __@a4b 10 years__
- @a5 The lease ends after __@a5b Year 8__
--- @b0
# Bear Co. can use them __@b1* for six years__
timeline 0..12 pad=0
- @b2 span gray row=3 0..8 The warehouse lease
- @b3 span gray row=2 2..12 The life of the shelves: 10 years
- @b4 span green row=1 2..8 __@b4b Both: 6 years__
- @b3 2 w=300 Year 3 begins
- @b2 8 w=300 Year 8 ends
eq @b5 $96,000 ÷ 6 years = | @b6 ((@b6+0.4* $16,000))
strip done 4 @b6 $16,000
--- @w0
# Use __@w1 the shorter one__, from the day they are ready
table If you got | You used | The mistake
- @w2 $9,600 | 10 years | __@w2b=yellow* The lease ends first__
- @w3 $12,000 | 8 years | __@w3b=yellow* Two of them are gone__
--- @j0
# Each year, __@j1 the shelves cost $16,000__
journal December 31, Year 3
- @j2 Dr __@j2+0.3 Amortization expense__ | 16,000
- @j3 Cr __@j3+0.3 Accumulated amortization__ | 16,000
text @j4 Left on the books after Year 3: __@j5* $80,000__
--- @r0
# A renewal counts only if it is __@r1* reasonably certain__
columns h=390 $
- @r2 Six years // left | 16000
- @r3 Nine years, // with a renewal | ((@r3+0.6 10667))
text @r4 The same test as for __@r4b the lease itself__
```

Last, the shelves. [a2] Bear spends [a2b] $96,000 on tall shelves in its rented warehouse. [a6] They're bolted down, so they [a6b] stay there when the lease ends. The exam calls shelves and walls like these [a7] leasehold improvements. [a3] They're ready on [a3b] January 1, Year 3, [a4] and they'd last [a4b] 10 years. [a5] But the lease ends [a5b] after Year 8, so the shelves could [a1] outlast it. How many years do you use? [b0] Put both on one line. [b2] The lease runs through Year 8. [b3] The shelves start in Year 3, and could go on through Year 12. [b4] Bear has both for only [b4b] six years, so [b1] that's how long it can use them. [b5] $96,000, over six years, [b6] is $16,000 a year. [w0] So use [w1] the shorter one: the life of the shelves, or what's left of the lease on the day they're ready. [w2] $9,600 uses all 10 years, but [w2b] the lease ends first. [w3] $12,000 uses all eight years of the lease, and [w3b] two of those are already gone. [j0] The entry is the same [j1] every year. [j2] Debit amortization expense, because Bear has used up a year of the shelves, [j3] and credit accumulated amortization. [j4] After Year 3, there's [j5] $80,000 left. [r0] What if Bear can renew the lease for three more years? [r2] The answer is still six years, unless the renewal is [r1] reasonably certain. [r3] If it is, there are nine years left, and the cost is $10,667 a year. [r4] It's the same test that you use for [r4b] the lease itself.

## A landlord with the same owner (control)

```screen
strip off
# What if one company __@a1 owns both sides__?
tree
- @a2 Polar Inc.
  - @a3 Bear Co. ;; Rents the warehouse, // and built the shelves
  - @a4 The landlord ;; Owns the warehouse
text @a5 The exam calls this __@a6* common control__
text @a7 The owner can simply __@a7b let Bear Co. stay__
--- @b0
# Then the shelves get __@b1* their whole life__
columns h=430 $
- @b2 A separate // landlord: 6 years | 16000
- @b3 Common // control: 10 years | ((@b3+0.6* 9600))
text @b4 As long as Bear Co. __@b5 keeps using the warehouse__. // If it leaves, the rest is __@b6=yellow* a transfer, not a loss__
```

There's one exception. [a2] Say that Polar Incorporated owns [a3] Bear, [a4] and it owns the landlord, too. So [a1] one company is on both sides of the lease. [a5] The exam calls that [a6] common control. The end of this lease doesn't mean much, [a7] because the owner can simply [a7b] let Bear stay. [b0] So Bear doesn't stop at the end of the lease. [b2] In place of $16,000, over six years, [b3] it uses [b1] all 10 years, and the cost is $9,600 a year. [b4] That works for as long as Bear [b5] keeps using the warehouse. If it leaves, what's left on the books is [b6] a transfer between the two companies, through equity, and not a loss.

## Where every answer lands (lands)

```screen
# Each answer has __@a1 its own place__
table The question | The amount | Where it goes
- @a2 Year-end interest | $3,493 | __@a2b Interest expense__
- @a3 The principal for Year 2 | $18,891 | __@a3b Current liabilities__
- @a4 The office | $60,000 | __@a4b Lease expense__, one line
- @a5 The shelves | $16,000 | __@a5b Amortization expense__
--- @b0
# Two kinds of lease, __@b1* two separate lines__
statement Bear Co. ;; Balance sheet, the forklifts alone, December 31, Year 1 | Year 1
- (label) Current liabilities
- @b2 > __@b2+0.3 Operating lease liabilities__ | $18,891
- (label) Noncurrent liabilities
- @b3 > __@b3+0.3 Operating lease liabilities__ | 41,252
text @b4 The conveyor is a finance lease, so it is __@b5* not in these lines__
```

So where do these four answers land? [a1] Each has its own place. [a2] The interest on the conveyor is [a2b] interest expense. [a3] The $18,891 is in [a3b] current liabilities. [a4] The office is [a4b] lease expense, all in one line. [a5] And the shelves are [a5b] amortization expense. [b0] One more thing about the balance sheet. The forklifts are an operating lease, [b2] so $18,891 is in one line, [b3] and $41,252 is in another. [b4] But the conveyor is a finance lease, so [b5] it can't be added to either one. [b1] Each kind gets a line of its own, or the notes say where it is.

## The whole thing on one screen (recap)

```screen
# After day one, __@z0 check the date first__
recap
- @r1 :trending-up: Interest | @r1b It goes in __@z1* at every year-end__
- @r2 :calendar-clock: Rent due tomorrow | @r2b It is __@z2* still in the liability__
- @r3 :chart-pie: The current portion | @r3b __@z3* Only the principal__ for next year
- @r4 :gift: Free rent | @r4b Spread it over __@z4* the whole lease__
- @r5 :hand-coins: The landlord pays you | @r5b Off the lease, __@z5=yellow* not off the walls__
- @r6 :hammer: What you build | @r6b __@z6* The shorter__: its life, or the lease
```

Here's the whole thing. After day one, [z0] check the date first. [r1] Interest [r1b] goes into the liability [z1] at every year-end. [r2] Rent that's due tomorrow [r2b] is [z2] still in it. [r3] The current portion [r3b] is [z3] only the principal that you'll pay next year. [r4] When rent is free, [r4b] spread what you do pay over [z4] the whole lease. [r5] When the landlord pays you, [r5b] it comes off the lease, [z5] and not off the walls. [r6] And for what you build, [r6b] use [z6] the shorter one: its life, or what's left of the lease.

## Where to go next (outro)

[links] So when a question gives you a date, draw a short line, and mark what's happened by then. [next] In the next video, we'll follow one lease for three years. The rent follows an index, and then the company changes its plans. [date] That one's next.
