---
number: 7.3
title: Asset retirement obligations
subtitle: Paying to take something down, years before it happens
bear: watering-can
voice: Boyd
spoken: shine
links: Current Liabilities: the chapter, practice questions, and simulations
---

## A cost that is years away (hook)

```screen
# Some things __@ti1 have to come down again__
[left 40]
image nuclear-plant 1:1 w=520
[right]
big @aro __@aro2 Asset retirement obligation__
list plain
- @d1 The work is __@d1b years away__
- @d2 The liability is __@d2b* on the books now__
--- @du
# Duke Energy __@ti2 owed $9.6 billion__ like this
logo duke-energy
stack max=9625 December 31, 2025
- @n1 gray 4668 __@n1b $4.67 billion__ ;; Taking apart nuclear plants
- @n2 green 4607 __@n2b $4.61 billion__ ;; Closing basins of coal ash
- @n3 gray 350 $0.35 billion ;; Other
small Rounded, from Duke Energy's Form 10-K for 2025
--- @ash
# Why is it a liability __@ti3 before the work is done__?
[left 40]
image ash-basin 1:1 w=520
[right]
big Coal ash is what is left // when __@ash2 coal burns__
list plain
- @w1 Closing the basins __@w1b takes years__
- @w2 What makes it __@w2b a debt__?
- @w3 And __@w3b how much__ is it?
```

Some things that a company builds [ti1] have to come down again. Somebody has to pay for that, and it's called an [aro] [aro2] asset retirement obligation. [d1] The work can be [d1b] years away, but [d2] the liability goes [d2b] on the books now. [du] Look at Duke Energy, which makes electricity. At the end of 2025, it [ti2] owed $9.6 billion like this. [n1] Nearly half was for [n1b] taking apart nuclear plants. [n2] And nearly half was for [n2b] closing basins of coal ash. [n3] The rest was small. [ash] Coal ash is what's left when [ash2] coal burns. It sits in those basins, [w1] and closing them [w1b] takes years. So this is the cost of work that [ti3] isn't done yet. [w2] What makes it [w2b] a debt already? [w3] And [w3b] how much is it? [title] In this video, we'll see [why] which duties count, and [dayone] put one on the books. Then we'll follow it [years statements settle] to the day the work is done. After that, we'll see what happens [change] when the estimate changes, [chevron] a whole year at Chevron, and [when] what to do if nobody knows the date.

## It has to be a legal duty (why)

```screen
# Grizzly Inc. builds a dock, and __@ti1 it has to come out__
[left 40]
image lake-dock 1:1 w=520
[right]
big @gz Grizzly Inc. __@gz2 runs a ferry__
list plain
- @pm The lake belongs to __@pm2 the state__
- @pm3 The permit: remove the dock // __@pm4* after 5 years__
--- @df
# An ARO is __@df2* a legal duty__ to remove an asset
cards h=230
- @c1 ![law-books] __@c1b A law__ ;; Close the ash basin
- @c2 ![government] __@c2b A permit__ ;; Remove the dock
- @c3 ![contract] __@c3b A contract__ ;; Take out machines // when the lease ends
small ARO: asset retirement obligation
--- @ts
# Two questions __@ti2 find an ARO__
stairs
- @s1 Is the duty // __@s1b legal__? | @s1a No > __@s1m=yellow Not an ARO__ ;; An old shed
- @s2 Does it come from // __@s2b normal use__? | @s2n No > __@s2m=yellow Not an ARO__ ;; An environmental cost
- @s3 (end) __@s3b* An ARO__
--- @lk
# A leak is __@ti3=yellow something going wrong__
[left 40]
image tank-leak 1:1 w=500
[right]
big @lk1 The cleanup is __@lk2=yellow* not an ARO__
list plain
- @lk3 It is an expense, and a liability
- @lk4 When it is __@lk5 probable__, // and __@lk6 can be estimated__
```

Grizzly Inc. [gz] [gz2] runs a small ferry. It builds a dock on a lake [pm] that belongs to [pm2] the state. [pm3] And its permit says that after [pm4] five years, the dock [ti1] has to come out. That's why it owes something from the first day. [df] An asset retirement obligation, or {ARO|A R O}, is a [df2] legal duty to take apart, remove, or clean up an asset when it's retired. [c1] The duty can come from [c1b] a law, [c2] from [c2b] a permit, [c3] or from [c3b] a contract, like a lease that says to take your machine out at the end. [ts] So [ti2] ask two questions. [s1] First, is the duty [s1b] legal? Say Grizzly wants to pull down [s1a] an old shed. Nobody can make it do that, so it's [s1m] not an ARO. [s2] Second, does it come from [s2b] using the asset normally? [s2n] If not, it's [s2m] something else. [s3] The dock passes both, [s3b] so it's an ARO. [lk] But take a fuel tank that leaks. A leak is [ti3] something going wrong, [lk1] so cleaning it up is [lk2] not an ARO. [lk3] It's an environmental cost, [lk4] recorded when it's [lk5] probable and [lk6] can be estimated.

## On the first day (dayone)

```screen
# The removal __@ti0 will cost $161,051__
[left 38]
image engineer 1:1 w=480
[right]
big @t5 That is __@t5c at the end of Year 5__
list plain
- @fv The liability is recorded // at __@fv2* fair value__
- @fv3 That is usually __@fv4* a present value__
--- @tl
# What is the removal __@ti1 worth today__?
timeline 0..6
- @t0 0 w=420 Today ;; __@t0b* Record $100,000__
- @tl 5 w=420 End of Year 5 ;; __@tb=line Pay $161,051__
- @tb span green 0..5 5 years at __@tr 10%__
eq @e1 $161,051 × __@e2 0.620921__ | @e3 = ((@e3b $100,000))
small @e4 10% is Grizzly Inc.'s credit-adjusted risk-free rate
--- @db
# The debit goes to __@ti2* the dock__
stack max=600 The dock on the books: __@s6 $600,000__
- @s5 gray 500 $500,000 ;; Cost to build it
- @s1 green 100 __@s1b $100,000__ ;; __@s1c* Asset retirement cost__
text @s7 The dock and the duty to remove it __@s8 come together__
--- @jj
# Both sides __@ti3 go up by $100,000__
journal The day the dock opens
- @j1 Dr __@j1b Dock__ | 100,000
- @j2 Cr __@j2b Asset retirement obligation__ | 100,000
text @j3 No cash is paid, and __@j4* no expense__ is recorded yet
```

So how much goes on the books? Grizzly's engineers think that taking the dock out [ti0] will cost $161,051, [t5] [t5c] at the end of Year 5. It's an odd number, but it keeps the math simple. [fv] The liability is recorded at [fv2] fair value, [fv3] and that's usually [fv4] a present value. [tl] So what's that payment [ti1] worth today? [tb] Discount it for five years. [e4] The rate is a risk-free rate, adjusted for Grizzly's own credit. Here it's [tr] 10%. [e1] Multiply by the present value of $1, [e2] 0.620921, [e3] and you get [e3b] $100,000. [t0] That's [t0b] the liability on the first day. [db] And what do you debit? It isn't an expense. [s7] Grizzly can't have the dock without the duty to remove it, so they [s8] come together. [ti2] The debit goes to the dock. [s5] It cost $500,000 to build. [s1] Now add [s1b] $100,000, called the [s1c] asset retirement cost, [s6] and the dock is on the books at $600,000. [jj] Here's the entry. [j1] Debit [j1b] the dock, [j2] and credit [j2b] the asset retirement obligation. [ti3] Both go up by $100,000. [j3] No cash has moved, and there's [j4] no expense yet.

## Every year after that (years)

```screen
# First, __@ti1 the liability grows__
eq @a1 $100,000 × __@a2 10%__ | @a3 = ((@a3b $10,000))
journal December 31, Year 1
- @j1 Dr __@j1b* Accretion expense__ | 10,000
- @j2 Cr __@j2b Asset retirement obligation__ | 10,000
text @a5 Next year, 10% of $110,000: __@a6 $11,000__
--- @dp
# Second, __@ti2 the added cost is depreciated__
eq @p1 $100,000 ÷ __@p2 5 years__ | @p3 = ((@p3b $20,000))
journal December 31, Year 1
- @p4 Dr __@p4b Depreciation expense__ | 20,000
- @p5 Cr Accumulated depreciation | 20,000
--- @ch
# One goes up __@ti3 while the other goes down__
chart h=560 x=0..5 y=0..200000:50000 $ xt="0 Day one, 1 Year 1, 2 Year 2, 3 Year 3, 4 Year 4, 5 Year 5"
- @l1 line green 0,100000 1,110000 2,121000 3,133100 4,146410 5,161051 at=1.1,152000 ;; Liability: up to $161,051
- @l2 line dark 0,100000 1,80000 2,60000 3,40000 4,20000 5,0 at=2.9,62000 ;; Asset retirement cost: down to $0
--- @tr
# Accretion __@ti4=yellow* is not interest__
[left 38]
image hourglass 1:1 w=440
[right]
big @tr1 It is an __@tr2* operating expense__
list plain
- @tr3 It is __@tr4=yellow not interest expense__
- @tr5 It is __@tr6=yellow never capitalized__ // as interest
--- @al
# Five years __@ti5 use up the whole cost__
bridge h=390 $
- @b1 Year 1 | ((@b1b +30000))
- @b2 Year 2 | +31000
- @b3 Year 3 | +32100
- @b4 Year 4 | +33310
- @b5 Year 5 | +34641
- @b6 (total) Total | ((@b6b 161051))
text @b7 Accretion of $61,051, and depreciation of $100,000
```

Then the years go by, and each year has two entries. First, [ti1] the liability grows, because the payment is getting closer. [a1] In Year 1, it grows by [a2] 10% of $100,000, [a3] which is [a3b] $10,000. [j1] Debit [j1b] accretion expense, [j2] and credit [j2b] the obligation. Now it's $110,000. [a5] So next year, the 10% is more: [a6] $11,000. [dp] Second, the $100,000 that you added to the dock [ti2] gets depreciated, like the rest of it. [p1] Over [p2] five years, [p3] that's [p3b] $20,000 a year. [p4] Debit [p4b] depreciation expense, [p5] and credit accumulated depreciation. [ch] Look at the two together. Both start at $100,000 on the first day. [l1] The liability goes up a little faster each year, until it's the full $161,051. [l2] [ti3] And the added cost goes down by the same $20,000 each year, to zero. [tr] Now be careful with accretion. You work it out just like interest, but it [ti4] isn't interest. [tr1] It's an [tr2] operating expense, [tr3] [tr4] not interest expense, [tr5] and it's [tr6] never capitalized as interest. [al] So what does the removal cost each year? [b1] In Year 1, accretion and depreciation come to [b1b] $30,000. [b2] In Year 2, it's $31,000, [b3] and then $32,100. [b4] It goes up a little every year, [b5] to $34,641 in the last one. [b6] In all, it's [b6b] $161,051. [b7] That's [ti5] the whole removal, spread over the years that used the dock.

## On the statements (statements)

```screen
# The dock is an asset, and __@ti1 its removal is a debt__
statement Grizzly Inc. ;; From its balance sheet, December 31, Year 1
- @s1 (label) Asset
- @s1 > __@s1b Dock__ | $600,000
- @s2 > Less __@s2b accumulated depreciation__ | (120,000)
- @s3 (total) > Dock, net | ((@s3b=black $480,000))
- @s4 (label) Liability
- @s4 > __@s4b* Asset retirement obligation__ | ((@s4c $110,000))
--- @is
# Both expenses are __@ti2* operating expenses__
statement Grizzly Inc. ;; From its income statement, Year 1
- @i0 (label) Operating expenses
- @i1 > __@i1b Depreciation expense__ | $120,000
- @i2 > __@i2b Accretion expense__ | 10,000
text @i3 Without the removal: __@i4 $100,000__ of depreciation, // and __@i5 no accretion__
```

Now find it on the statements, at the end of Year 1. [s1] The [s1b] dock is $600,000, [s2] less $120,000 of [s2b] depreciation, [s3] so it's at [s3b] $480,000. [s4] And [ti1] its removal is [s4b] a liability, now at [s4c] $110,000. [is] On the income statement, [i0] both costs are [ti2] operating expenses. [i1] There's [i1b] depreciation of $120,000, [i2] and [i2b] accretion of $10,000. [i3] Without the duty to remove the dock, it would be [i4] $100,000 of depreciation, and [i5] no accretion at all.

## The day the dock comes out (settle)

```screen
# __@ti1 A crew takes the dock out__ for $160,000
[left 40]
image dock-crew 1:1 w=520
[right]
big @k1 On the books: __@k1b $161,051__
list plain
- @k2 Paid to the crew: __@k2b $160,000__
- @k3 A __@k3b gain__ on settlement: __@k3c* $1,051__
--- @je
# The liability __@ti2 comes off the books__
journal December 31, Year 5
- @j1 Dr __@j1b Asset retirement obligation__ | 161,051
- @j2 Cr __@j2b Cash__ | 160,000
- @j3 Cr __@j3b Gain on settlement__ | 1,051
text @j4 If the crew charges $165,000: __@j5=yellow a loss of $3,949__
```

Five years are up, and [ti1] a crew takes the dock out. [k1] The liability is at [k1b] $161,051. [k2] The crew charges [k2b] $160,000. [k3] So the rest is [k3b] a gain, of [k3c] $1,051. [je] In the entry, [j1] debit [j1b] the obligation for all of it, and [ti2] it's gone. [j2] Credit [j2b] cash for what you paid, [j3] and the difference is [j3b] the gain on settlement. [j4] And if the crew had charged $165,000? Then it's [j5] a loss, of $3,949.

## A new estimate (change)

```screen
# After two years, __@ti1 the estimate changes__ by $20,000
table The change, with __@ch 3 years left__ | Rate | Factor | Today
- @u1 __@u1b $20,000 more__ | __@u2* Today's: 8%__ | 0.793832 | ((@u3 $15,877))
- @v1 __@v1b $20,000 less__ | __@v2* The original: 10%__ | 0.751315 | ((@v3 $15,026))
--- @wy
# Why are there __@ti2 two rates__?
buckets h=220
- @y1 ![coin-sprout] The estimate goes up
  - @y1a It is __@y1b* a new layer__ of debt
  - @y1c So it gets __@y1d the rate of today__
- @y2 ![scissors] The estimate goes down
  - @y2a It takes back part of __@y2b* the old layer__
  - @y2c So it keeps __@y2d the old rate__
text @y3 For exit costs: __@y4=yellow the first rate, both ways__
--- @bo
# The dock __@ti3* changes by the same amount__
journal December 31, Year 2: the increase
- @o1 Dr __@o1b Dock__ | 15,877
- @o2 Cr __@o2b Asset retirement obligation__ | 15,877
text @o3 Depreciate it over __@o4 the 3 years left__
--- @dk
# A new rule can __@ti4 change the estimate__
logo duke-energy
[left 38]
image power-plant 1:1 w=480
[right]
big @dk1 2024: __@dk2 about $1 billion__ more
list plain
- @dk3 Mainly after __@dk4 a new federal rule__ // on coal ash
small From Duke Energy's Form 10-K for 2025
```

[ti1] Estimates change, though. Go back to the end of Year 2, with [ch] three years left. Say Grizzly finds out that the removal will cost [u1] [u1b] $20,000 more. Discount the increase at [u2] today's rate, which is now 8%, and it adds [u3] $15,877. [v1] But if it'll cost [v1b] $20,000 less, use [v2] the original rate, 10%. That takes off [v3] $15,026. [wy] Why would one debt use [ti2] two rates? [y1] Think of it as layers. An increase is like [y1a] [y1b] a new layer of debt, added today, [y1c] so it gets [y1d] today's rate. [y2] A decrease [y2a] takes back part of [y2b] the old layer, [y2c] so it keeps [y2d] the old rate. [y3] That's different from the cost of closing a plant, where [y4] the first rate stays, up or down. [bo] And whichever way it goes, [ti3] the dock changes by the same amount. [o1] For the increase, debit [o1b] the dock, [o2] and credit [o2b] the obligation. [o3] Then depreciate the extra over [o4] the three years that are left. [dk] It happens to real companies, too. [dk1] In 2024, Duke Energy [ti4] raised its estimates by [dk2] about $1 billion. [dk3] That was mainly because of [dk4] a new federal rule on coal ash.

## One year at Chevron (chevron)

```screen
# Chevron has to __@ti1 close its wells__
logo chevron
[left 40]
image oil-pump 1:1 w=500
[right]
big @c1 Start of 2025: __@c1b $12.7 billion__
list plain
- @c2 To close __@c2b oil and gas wells__
- @c3 To take down __@c3b the equipment__
--- @br
# The same four things __@ti2 move Chevron's liability__
logo chevron
bridge h=360 $
- @b1 (start) Start // of 2025 | 12.7
- @b2 New | ((@b2b +1.9))
- @b3 Settled // or sold | ((@b3b -1.6))
- @b4 Accretion | ((@b4b +0.6))
- @b5 Higher // estimates | ((@b5b +1.4))
- @b6 (total) End // of 2025 | ((@b6b 15.0))
text @pc Accretion is about __@pc2 5% of what it owed at the start__
small In billions, rounded and grouped, from Chevron's Form 10-K for 2025
```

You can see all of this in one year at [c1] Chevron. At the start of 2025, it owed [c1b] $12.7 billion. [c2] That's to [ti1] close its [c2b] oil and gas wells, [c3] and take down [c3b] the equipment. [br] [b1] From there, [ti2] four things moved it. [b2] It bought and built more assets, and they came with [b2b] $1.9 billion of new obligations. [b3] It took off [b3b] $1.6 billion, because it did some of the work, or sold the asset. [b4] Accretion added [b4b] $0.6 billion, [pc] which is about [pc2] 5% of what it owed at the start. Nobody sent a bill for that. It's only time passing. [b5] And higher estimates added [b5b] $1.4 billion. [b6] So at the end of the year, it owed [b6b] $15 billion.

## When nobody knows the date (when)

```screen
# The duty is certain, and __@ti1* the date is not__
[left 40]
image asbestos 1:1 w=520
[right]
big @g1 An old boathouse // with __@g1b asbestos__ in it
list plain
- @g2 The law: __@g2b remove it safely__ // if the building comes down
- @g3 Cost: __@g3b $100,000__
text @g4 A __@g5* conditional__ asset retirement obligation
--- @od
# Put the doubt __@ti2* into the number__
table When | __@wd $100,000, discounted__ at 10% | Chance | Weighted
- @w1 In 10 years | $38,554 | __@w1b 60%__ | __@w1c $23,132__
- @w2 In 20 years | 14,864 | __@w2b 40%__ | __@w2c 5,946__
- @w3 (total) Record now | | | ((@w3b $29,078))
--- @no
# What if you __@ti3=yellow cannot estimate the dates__?
[left 38]
image vague 1:1 w=440
[right]
big @n1 __@n1b* No liability yet__
list plain
- @n2 __@n2b* Disclose__ the duty, // and why it has no number
- @n3 Record it __@n3b as soon as you can // estimate it__
--- @qu
# Chevron __@qu2 says it like this__
logo chevron
[left 38]
image calendar 1:1 w=460
[right]
text @q1 "...__@q2=line indeterminate settlement dates__ // for the asset retirements // __@q3=line prevent estimation of the fair value__ // of the associated ARO."
small Chevron's Form 10-K for 2025, about some assets
```

Sometimes the duty is certain, but [ti1] the date isn't. [g1] Grizzly has an old boathouse with [g1b] asbestos in it. [g2] The law says that if the building ever comes down, the asbestos has to be [g2b] removed safely. [g3] That would cost [g3b] $100,000, but nobody has set a date. Is there an obligation already? Yes. [g4] It's called a [g5] conditional one. The legal duty is there today, and only the timing is open. [od] So you put the doubt [ti2] into the number. [w1] Say there's [w1b] a 60% chance that it happens in 10 years, [w2] and [w2b] a 40% chance that it's 20. [wd] Discount the $100,000 for each date, and weight each result by its chance. [w1c] That's $23,132, [w2c] plus $5,946. [w3] Record [w3b] $29,078 now. [no] But what if you really [ti3] can't estimate the dates? [n1] Then there's [n1b] no liability yet. [n2] You [n2b] disclose the duty, and say why you can't put a number on it. [n3] Then record it [n3b] as soon as you can. [qu] Chevron [qu2] says so about some of its assets. [q1] For those, [q2] the settlement dates are unknown, [q3] so it can't estimate the fair value.

## The life of one ARO (recap)

```screen
# The life of one ARO
recap
- @r1 :scale: What counts | @r1b __@r1c* A legal duty__, from normal use
- @r2 :flag: The first day | @r2b __@r2c* Present value__, on both sides
- @r3 :trending-up: Every year | @r3b __@r3c* Accretion__ and depreciation
- @r4 :pencil: A new estimate | @r4b Up: __@r4c* today's rate__. // Down: __@r4d* the original__
- @r5 :hammer: The last day | @r5b __@r5c* A gain or a loss__
- @r6 :circle-help: No way to know the date | @r6b __@r6c* Disclose it__ for now
```

So here's the life of one ARO. [r1] It starts with [r1b] [r1c] a legal duty that comes from normal use. [r2] On the first day, [r2b] record [r2c] the present value. Debit the asset, and credit the liability. [r3] Every year, [r3b] there's [r3c] accretion on the liability, and depreciation on the asset. [r4] If the estimate goes up, [r4b] discount the change at [r4c] today's rate. If it goes down, use [r4d] the original one. [r5] On the last day, [r5b] compare the liability with what you paid. The difference is [r5c] a gain or a loss. [r6] And if there's no way to estimate the date, [r6b] [r6c] disclose it, until there is.

## Where to go next (outro)

[links] So the cost of taking something down belongs to the years that use it, and not to the day it's gone. [next] In the next video, a guest at an amusement park gets hurt and sues, and nobody knows how it will end.
