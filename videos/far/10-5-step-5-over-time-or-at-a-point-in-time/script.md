---
number: 10.5
title: Step 5: over time or at a point in time
subtitle: How far along are you, and what do you know today?
bear: hourglass
voice: Gillian
spoken: shine
links: Revenue Recognition: the chapter, practice questions, and simulations
---

## Two ways to keep a promise (hook)

```screen
# Revenue comes when __@ti1* the customer gets control__
cards h=290
- @h2 ![plane-keys] __@h2b* At a point in time__ ;; All on one day
- @h3 ![plane-ribs] __@h3b* Over time__ ;; A little as the work goes on
--- @boe
# __@ti2 Boeing__ does both
logo boeing
stack max=41.5 Commercial airplanes, 2025: __@b1b $41.5 billion__
- @b1 gray 41.5 __@b1c 100%__ at a point in time ;; When the buyer accepts the finished plane
stack max=41.5 Defense, 2025: __@b2b $27.2 billion__
- @b2 green 27.2 __@b2c 99%__ over time ;; As the work is done
small Boeing's Form 10-K for 2025
--- @why
# It is not __@ti3=yellow how long the job takes__
logo boeing
buckets h=210
- @w1 ![plane-ribs] A government
  - @w1 Gets control __@w1b as the work goes on__
- @w2 ![plane-keys] An airline
  - @w2 Gets control __@w2b all on one day__
```

A company records revenue when [ti1] the customer gets control of what it promised. That's step five, the last of the five steps, and it can happen in two ways. [h2] The customer gets control [h2b] all on one day, at a point in time. [h3] Or a little as the work goes on, [h3b] over time. [boe] [ti2] Boeing does both. [b1] In 2025, its commercial airplanes brought in [b1b] $41.5 billion, and [b1c] all of it was recorded at a point in time, when the buyer accepted a finished plane. [b2] Its defense business brought in [b2b] $27.2 billion, and [b2c] 99% of that was recorded over time. [why] So what decides it isn't [ti3] how long the job takes. It's when control passes. [w1] With a military plane, the government gets control [w1b] as the work goes on. [w2] With a passenger plane, the airline gets it [w2b] all on one day. [title] In this video, we'll see [tests] how to tell which one you have. Then we'll build a clinic, to find [progress second] each year's revenue, and [balance] what goes on the balance sheet. We'll see what happens when the job [loss] loses money, or [cannot] can't be measured. And we'll end with [point accept] sales that happen on one day.

## Three ways to be over time (tests)

```screen
# __@ti1* Pass any one__ of these, and it is over time
cards h=230
- @t1 ![night-cleaning] The customer // __@t1b uses it up__
- @t2 ![clinic-third] The customer // already __@t2b controls it__
- @t3 ![bamboo-saw] __@t3b No other use__, and // __@t3c a right to be paid__
text @else None of the three? Then it is __@else2* a point in time__.
--- @fed
# Test 1: FedEx earns revenue __@ti2 on the road__
logo fedex
[left 38]
image delivery-truck 1:1 w=480
[right]
big @fd1 While the package is __@fd1b on its way__
list plain
- @fd2 Not on __@fd2b=yellow the day it arrives__
- @fdq "Our customers __@fdl=line receive the benefit__ of our // services as the goods are transported"
- @fdr If somebody else took over, they would // not have to __@fdr2* start the trip again__
small FedEx's Form 10-K for fiscal 2026
--- @kod
# Test 2: Kodiak Partners builds __@ti3 a clinic__
[left 38]
image clinic-third 1:1 w=480
[right]
big @kp The price is __@kp2 $1,000,000__
list plain
- @kl It stands on __@klb the hospital's own land__
- @kw So each wall is __@kwb* the hospital's__ // on the day it goes up
--- @thr
# Test 3 has __@ti4 two halves__, and you need both
table A saw, built in your plant | Could somebody // else use it? | A right to be // paid so far? | Revenue
- @s1 A standard one, // with a deposit paid | __@s1b=yellow Yes__ | | One day
- @s2 A custom one, // nothing owed until delivery | No | @s2b __@s2c=yellow No__ | @s2b One day
- @s3 A custom one, // paid for the work so far | No | @s3b __@s3c Yes__ | @s3d __@s3d+0.2* Over time__
```

How do you tell? There are three tests, and you only have to [ti1] pass one. [t1] First, does the customer [t1b] use up the benefit as you work? Cleaning an office is like that. [t2] Second, are you building on something that the customer already [t2b] controls? [t3] And third, is it something you [t3b] have no other use for, with [t3c] a right to be paid for the work so far? [else] If none of them fits, it's [else2] a point in time. [fed] FedEx passes the first test. [fd1] It records revenue while a package is still [fd1b] on [ti2] its way, [fd2] and not on [fd2b] the day it arrives. [fdq] It says that its customers [fdl] receive the benefit as the goods are transported. [fdr] And here's a good check. If another company took over halfway, it wouldn't have to [fdr2] start the trip again. [kod] The second test is for builders. Kodiak Partners is building [ti3] a clinic, [kp] for [kp2] $1 million. [kl] It's going up on [klb] the hospital's own land, [kw] so each wall is [kwb] the hospital's on the day it goes up. [thr] The third test [ti4] has two halves. Say that you build saws in your own plant. [s1] A standard saw [s1b] could go to anybody, so it's a point in time, even if this customer paid a deposit. [s2] Nobody else wants a custom saw, so that's the first half. [s2b] But if the customer owes you nothing until delivery, you [s2c] still fail. [s3] You also need [s3b] a right to be paid [s3c] for the work so far, even if they cancel. [s3d] With both, it's over time.

## How far along is the clinic? (progress)

```screen
# Two ways to __@ti1 measure progress__
buckets h=190
- @out ![packages] __@out+0.3* Output method__ ;; What the customer has received
  - @o1 __@o1b Units delivered__
  - @o2 __@o2b Milestones reached__
- @inp ![calculator-tape] __@inp+0.3* Input method__ ;; What you have put in
  - @i1 Most often, __@i1b cost__
--- @yr1
# Cost shows __@ti2 how far along you are__
[left 40]
svg h=420 w=620
<clipPath id="cl3"><path d="M10 78L293.5 10L577 78V361H10Z" /></clipPath><building x="10" y="10" width="567" height="351" /><g data-at="c3"><rect clip-path="url(#cl3)" x="10" y="256" width="567" height="105" style="fill:var(--tint)" /></g><path d="M293.5 90V142M267.5 116H319.5" fill="none" style="stroke:#ffffff;stroke-width:11;stroke-linecap:round" />
<g data-at="c3"><text x="293.5" y="412" text-anchor="middle">30% built</text></g>
[right]
table Year 1 |
- @c1 Costs so far | ((@c1b $240,000))
- @c2 Total expected cost | ((@c2b=black 800,000))
- @c3 (total) Progress | ((@c3b 30%))
- @rev Revenue, 30% of $1,000,000 | ((@rev2 $300,000))
- @gp Costs so far | (240,000)
- @gp1 (double) Gross profit | ((@gp2 $60,000))
--- @ent
# Earned, but __@ti3 not billed yet__
journal Year 1
- @e1 Dr __@e1b* Contract asset__ | 300,000
- @e2 Cr __@e2b Revenue__ | 300,000
--- @cos
# The costs go in __@ti4 on their own__
journal Year 1
- @x1 Dr __@x1b Construction expense__ | 240,000
- @x2 Cr __@x2b Cash, materials, or payables__ | 240,000
```

The clinic is over time, so Kodiak records revenue as it builds. But how do you [ti1] measure progress? [out] An output method looks at what the customer has received, such as [o1] [o1b] units delivered [o2] or [o2b] milestones reached. [inp] An input method looks at what you've put in, [i1] and most often, that's [i1b] cost. [yr1] Kodiak uses [ti2] cost. [c1] In Year 1, it spent [c1b] $240,000, [c2] and it expects the whole job to cost [c2b] $800,000. [c3] So the clinic is [c3b] 30% done. [rev] 30% of the $1 million price is [rev2] $300,000 of revenue. [gp] Take away the costs, [gp1] and Year 1 shows [gp2] $60,000 of gross profit. [ent] In the books, [e1] debit [e1b] a contract asset, because Kodiak has done the work but [ti3] hasn't billed for it yet. [e2] And credit [e2b] revenue. [cos] The costs get [ti4] an entry of their own. [x1] Debit [x1b] construction expense, [x2] and credit [x2b] whatever paid for the work: cash, materials, or payables.

## Then the estimate changes (second)

```screen
# In Year 2, __@ti6=yellow steel costs more__
[left 38]
image ski-build 1:1 w=480
[right]
big @sp Kodiak Partners spends another __@spb $300,000__
text @sp2 The rest of the job __@sp2b=yellow will cost more__, too
--- @agn
# In Year 2, __@ti1* start again from the beginning__
stack max=900 Year 1's estimate: $800,000
- @old gray 240 $240,000 ;; Costs so far
- @old2 (hatch) 560 $560,000 ;; Still to come
stack @t max=900 Year 2's estimate: __@tb $900,000__
- @c green 540 __@cb $540,000__ ;; Costs so far
- @d (hatch) 360 __@db $360,000__ ;; __@d2=yellow Still to come__
text @ex The exam often gives you __@ex2 the cost still to come__, not the total
--- @p
# So what does __@ti5 Year 2__ get?
table Year 2 |
- @p Progress, $540,000 ÷ $900,000 | ((@pb 60%))
- @r Revenue so far, 60% of $1,000,000 | ((@rb $600,000))
- @l Recorded in earlier years | ((@lb=black (300,000)))
- @y (double) Revenue for the year | ((@yb $300,000))
--- @two
# Twice as much clinic, and __@ti2=yellow no new profit__
svg h=640
<clipPath id="cl1"><path d="M4 78L287.5 10L571 78V361H4Z" /></clipPath><building x="4" y="10" width="567" height="351" /><g data-at="two"><rect clip-path="url(#cl1)" x="4" y="256" width="567" height="105" style="fill:var(--tint)" /></g><path d="M287.5 80V132M261.5 106H313.5" fill="none" style="stroke:#ffffff;stroke-width:11;stroke-linecap:round" />
<clipPath id="cl2"><path d="M990 78L1273.5 10L1557 78V361H990Z" /></clipPath><building x="990" y="10" width="567" height="351" /><g data-at="two+0.6"><rect clip-path="url(#cl2)" x="990" y="150" width="567" height="211" style="fill:var(--tint)" /></g><path d="M1273.5 80V132M1247.5 106H1299.5" fill="none" style="stroke:#ffffff;stroke-width:11;stroke-linecap:round" />
<g data-at="two"><text x="4" y="428" font-weight="500">Year 1: 30% built</text><text x="4" y="494">Revenue</text><text x="571" y="494" text-anchor="end">$300,000</text><text x="4" y="554">Costs</text><text x="571" y="554" text-anchor="end">$240,000</text><text x="4" y="614">Gross profit</text><text x="571" y="614" text-anchor="end">$60,000</text></g>
<g data-at="two+0.6"><text x="990" y="428" font-weight="500">Year 2: 60% built</text></g>
<g data-at="two2"><text x="990" y="494">Revenue</text><text x="1557" y="494" text-anchor="end">$300,000</text></g>
<g data-at="two3"><text x="990" y="554">Costs</text><text x="1557" y="554" text-anchor="end">$300,000</text></g>
<g data-at="zero"><text x="990" y="614">Gross profit</text><text x="1557" y="614" text-anchor="end" hl="zero2=yellow">$0</text></g>
--- @why
# Kodiak Partners __@ti3 already has its share__
stack @v1 max=200 Year 1: the job should make $200,000
- @v1a gray 60 __@v1b $60,000__ ;; 30% earned
- @v1 (hatch) 140
stack @v2 max=200 Year 2: the job should make only $100,000
- @v2a green 60 __@v2b $60,000__ ;; 60% earned
- @v2 (hatch) 40
note @est A change in estimate: __@e2 a cumulative catch-up__ ;; The whole effect lands __@e3* in the current year__. Year 1 __@e4 stays as it was__.
--- @wrn
# Two ways to get Year 2 __@ti4=yellow wrong__
table The mistake | The math | Year 2's revenue
- @m1 Measure __@m1b=yellow Year 2 alone__ | 33.3% of the price | $333,333
- @m2 Divide by __@m2b=yellow the old $800,000__ | 67.5% of the price, // less $300,000 | $375,000
```

In Year 2, Kodiak [sp] spends another [spb] $300,000. But steel [ti6] costs more now, [sp2] so the rest of the job [sp2b] will, too. [agn] [ti1] Start again from the beginning, with what you know today. A year ago, [old] Kodiak had spent $240,000, and it expected [old2] $560,000 more. [t] Now, [c] costs so far are [cb] $540,000. [d] Then there's [d2] the cost still to come, [db] $360,000. [ex] The exam often gives you [ex2] that number, and not the total. Add the two, and the whole job will cost [tb] $900,000. [p] So the clinic is [pb] 60% done, [r] and revenue so far should be [rb] $600,000. [l] Year 1 already recorded [lb] $300,000 of it, [y] so [ti5] Year 2 gets [yb] the other $300,000. [two] Kodiak built just as much as it did in Year 1, [two2] and it earned the same $300,000. [two3] But this time, the work cost $300,000, too. [zero] So Year 2 has [zero2] [ti2] no profit at all. [why] Where did it go? [v1] In Year 1, the whole job was going to make $200,000. [v1a] Kodiak was 30% done, so it recorded [v1b] $60,000. [v2] Now the job will make only $100,000. [v2a] It's 60% done, and that's [v2b] $60,000 again, which it [ti3] already has. [est] This is a change in estimate, and it gets [e2] a cumulative catch-up. The whole effect lands [e3] in the current year, and Year 1 [e4] isn't restated. [wrn] Two [ti4] mistakes to watch for. [m1] One is to measure [m1b] Year 2 on its own, as if the clinic had just been started. [m2] The other is to divide by [m2b] the old $800,000, which is out of date.

## What goes on the balance sheet (balance)

```screen
# The bills follow __@ti1 a schedule of their own__
chart h=540 x=0..3 y=0..1000000:500000 $ xt="0 Start, 1 Year 1, 2 Year 2, 3 Year 3" right=40
- @gapa area gray 0,0 1,300000 1.5,450000 1,200000
- @gapl area gray 1.5,450000 2,700000 3,1000000 2,600000
- @rev line green 0,0 1,300000 2,600000 3,1000000 at=0.12,330000 ;; Revenue so far
- @bill line dark 0,0 1,200000 2,700000 3,1000000 at=1.08,800000 ;; Billed so far
- @y1e dot green 1,300000 at=0.57,440000 ;; $300,000
- @y1b dot dark 1,200000 at=0.55,45000 ;; $200,000
- @y2b dot dark 2,700000 at=1.57,930000 ;; $700,000
- @y2e dot green 2,600000 at=2.06,520000 ;; $600,000
- @ca (hl@gapa+0.8) vline dark 1 at=1.3,235000 ;; Contract asset // $100,000
- @cl (hl@gapl+0.8) vline dark 2 at=2.2,300000 ;; Contract liability // $100,000
--- @rc
# Two gaps, and __@ti2 two different assets__
table December 31, Year 1 | |
- @r1 Revenue so far, less billed | $300,000 - $200,000 |
- @r1b (total) __@r1c* Contract asset__ | | ((@r1d $100,000))
- @r2 Billed, less collected | $200,000 - $150,000 |
- @r2b (total) __@r2c* Receivable__ | | ((@r2d $50,000))
--- @fx
# FedEx has __@ti3 contract assets__, too
logo fedex
[left 38]
image packages 1:1 w=460
[right]
big @f1 __@f1b $760 million__, on May 31, 2026
list plain
- @f2 For packages __@f2b still on the road__
- @f3 It has earned __@f3b part of the trip__
- @f4 But it __@f4b=yellow cannot bill__ for part of a trip
small From the notes in FedEx's Form 10-K for fiscal 2026
--- @net
# Two contracts: __@ti4=yellow* never net them__
table December 31, Year 1 | Clinic | School | It reports
- @n1 Revenue so far | $300,000 | $210,000 |
- @n1 Billed so far | 200,000 | 250,000 |
- @n2 (total) Contract asset | $100,000 | | ((@n2b $100,000))
- @n3 (total) Contract liability | | $40,000 | ((@n3b $40,000))
```

The hospital doesn't pay by the percentage. It pays on [ti1] a schedule in the contract. [rev] So here's what Kodiak has earned, [bill] and here's what it has billed. [ca] At the end of Year 1, it has earned [y1e] $300,000 and billed only [y1b] $200,000. [gapa] The $100,000 between them is a contract asset, work that it can't bill for yet. [cl] A year later, it has billed [y2b] $700,000 and earned [y2e] $600,000. [gapl] Now the bills are ahead of the work, and that's a contract liability. [rc] And what about the cash? Look at Year 1 again. There are [ti2] two gaps here. [r1] The first one, between revenue and bills, [r1b] is [r1c] the contract asset, [r1d] $100,000. [r2] But the hospital has paid only $150,000 of the bills. [r2b] That gap is [r2c] a receivable, [r2d] $50,000, because the hospital owes it now. [fx] FedEx has [ti3] contract assets, too, [f1] about [f1b] $760 million of them in May 2026. [f2] They're for packages [f2b] still on the road. [f3] FedEx has earned [f3b] part of each trip, [f4] but it [f4b] can't bill for part of a trip. [net] One more trap. [n1] Kodiak is building a school, too, and there, the bills are $40,000 ahead. [ti4] Don't net the two. [n2] Report [n2b] $100,000 as an asset, [n3] and [n3b] $40,000 as a liability.

## When the job will lose money (loss)

```screen
# __@ti1 The whole job__ will lose $100,000
[left 38]
image worried 1:1 w=460
[right]
table Year 2's new estimate |
- @job The price | $1,000,000
- @job1 Total cost, up from $900,000 | ((@job2=black (1,100,000)))
- @ls (double) Expected loss | ((@ls2 ($100,000)))
--- @all
# __@ti2 A loss__ does not wait
buckets h=180
- @pf ![coins] A profit ;; __@pf2 A piece at a time__, as you earn it
- @lo ![coins-down] An expected loss ;; __@lo2* All of it, now__
text @con For __@con2 construction and production__ contracts, even one // that records its revenue at a point in time
--- @br
# Year 2 reports __@ti3 a $160,000 loss__
bridge h=410 $
- @l1 (start) Year 1 profit | 60,000
- @l2 Take it back | ((@l2b -60,000))
- @l3 The whole loss | ((@l3b -100,000))
- @l4 (total) Both years | ((@l4b=black -100,000))
note @mis The common mistake ;; To __@mis2=yellow stop at $100,000__, and leave Year 1's profit in the total.
```

Now change one number. At the end of Year 2, [job] the price is still $1 million, [job1] but Kodiak expects the job to cost [job2] $1.1 million, and not the $900,000 that we used before. [ls] So [ti1] the whole job will lose [ls2] $100,000. [all] [pf] You record a profit [pf2] a piece at a time, as you earn it. [lo] [ti2] A loss is different. As soon as you expect it, you record [lo2] all of it. [con] That's the rule for [con2] construction and production contracts, whichever way their revenue is recorded. [br] So after two years, the total has to be a $100,000 loss. [l1] But Year 1 already recorded a $60,000 profit. [l2] First, Year 2 [l2b] takes that back. [l3] Then it records [l3b] the whole loss. [l4] Now the total is [l4b] right, and Year 2 reports [ti3] a loss of $160,000. [mis] The common mistake is to [mis2] stop at $100,000.

## When you can't measure progress (cannot)

```screen
# A clinic that __@ti1 nobody has built before__
[left 38]
image vague 1:1 w=460
[right]
big @g0 No good estimate of the total cost
list plain
- @g1 A full profit would be __@g1b=yellow a guess__
- @g2 Recording nothing would // __@g2b=yellow hide a year of work__
- @g3 In between: __@g3b* revenue equal to the costs__, // if it expects to recover them
--- @n1
# Year 1 shows the work, but __@ti3 no profit yet__
statement Kodiak Partners ;; Income Statement | Year 1
- @n2 Revenue | ((@n2b $240,000))
- @n1 Construction expense | ((@n1b=black (240,000)))
- @n3 (total) Gross profit | ((@n3b $0))
--- @m0
# In Year 2, the profit __@ti2 catches up__
table Year 2 |
- @m0 Progress, $540,000 ÷ $900,000 | ((@m0b 60%))
- @m1 Revenue so far | ((@m1b $600,000))
- @m2 Recorded in Year 1 | ((@m2b=black (240,000)))
- @m3 (total) Revenue for the year | ((@m3b $360,000))
- @m4 Costs for the year | (300,000)
- @m5 (double) Gross profit | ((@m5b $60,000))
```

What if Kodiak can't measure its progress at all? Say that [ti1] nobody has ever built a clinic like this one, [g0] so in Year 1, there's no good estimate of the total cost. [g1] A full profit would be [g1b] a guess. [g2] But recording nothing would [g2b] hide a year of work. [g3] So the rule is in between. If Kodiak expects to recover its costs, it records [g3b] revenue equal to those costs. [n1] In Year 1, it spent [n1b] $240,000, [n2] so it records [n2b] $240,000 of revenue, [n3] and [n3b] [ti3] no profit. [m0] In Year 2, it can finally estimate the total cost, $900,000, so now it's [m0b] 60% done. [m1] Revenue so far is [m1b] $600,000. [m2] Take away [m2b] Year 1's $240,000, [m3] and Year 2 gets [m3b] $360,000. [m4] That cost $300,000, [m5] so the profit is [m5b] $60,000. The profit on both years of work [ti2] catches up in the first year that Kodiak can measure it.

## All on one day (point)

```screen
# Look for the signs that __@ti1 control has passed__
cards h=165
- @s1 ![invoice] __@s1b A right // to be paid__
- @s2 ![deed] __@s2b Legal title__
- @s3 ![driver] __@s3b Possession__
- @s4 ![shield] __@s4b Risks and // rewards__
- @s5 ![stamp] __@s5b Acceptance__
--- @boq
# Boeing waits for __@ti2 the last sign__
logo boeing
[left 38]
image plane-keys 1:1 w=500
[right]
text @bq Its commercial revenue comes // "at the point in time when the aircraft is // completed and accepted __@bql=line by the customer."__
small Boeing's Form 10-K for 2025
```

What if a promise fails all three tests? Then all the revenue comes on the day that [ti1] control passes, and these are the signs of it. [s1] The seller has [s1b] a right to be paid. [s2] The customer has [s2b] legal title. [s3] The customer has [s3b] possession of the goods, [s4] and [s4b] the risks and rewards of owning them. [s5] And the customer has [s5b] accepted them. They're signs, so you may not see all five. [boq] [ti2] The last one matters to Boeing. It doesn't record a passenger plane a piece at a time, while it's being built. [bq] The whole price is revenue when the plane is finished, and [bql] accepted by the customer.

## When nobody has signed yet (accept)

```screen
# Does a sale __@ti2 wait for a signature__?
[left 38]
image signing 1:1 w=460
[right]
big @dep It depends on __@dep2* what they are accepting__
list plain
- @b1 Bear Co. sells __@b1b equipment for warehouses__
- @b2 Three deliveries __@b2b in December__
- @b3 At year-end, __@b3b=yellow nobody has signed__
--- @a1
# What is the customer __@ti1 accepting__?
buckets h=190
- @a1 ![measure-shelf] Shelves of a certain size
  - @a1b Bear Co. __@a1c measured them__ // before they shipped
  - @a1r __@a1s* Revenue on delivery__
- @a2 ![factory-machine] A machine for their plant
  - @a2b It has to work __@a2c in that plant__
  - @a2r __@a2s* When they accept it__
- @a3 ![robot-picker] A robot on a free trial
  - @a3b For __@a3c 45 days__
  - @a3r __@a3s* When they accept it__, // or the trial ends
```

So do you always have to [ti2] wait for a signature? No. [dep] It depends on [dep2] what the customer is accepting. [b1] Bear Company sells [b1b] equipment for warehouses. [b2] It makes three deliveries [b2b] in December, [b3] and at year-end, [b3b] nobody has signed for any of them. [a1] The first customer [ti1] ordered shelves. They had to be a certain size, [a1b] and Bear [a1c] measured every one before they shipped. [a1r] So the signature is a formality, and that's [a1s] revenue on delivery. [a2] The machine [a2b] has to work [a2c] in the customer's own plant. Bear can't know that in advance, [a2r] so it waits until they [a2s] accept it. [a3] And the robot is [a3b] on [a3c] a 45-day free trial. [a3r] There's no sale until they [a3s] accept it, or the trial runs out.

## The whole thing on one screen (recap)

```screen
# Over time or one day, and how much
recap
- @r1 :list-checks: One of the three tests | @r1b __@z1* Over time__
- @r2 :gauge: Progress | @r2b Costs so far, over __@z2* the latest total__
- @r3 :calendar-days: Revenue for the year | @r3b The total so far, __@z3* less earlier years__
- @r4 :receipt: Revenue ahead of the bills | @r4b __@z4* A contract asset__
- @r5 :trending-down: A loss is coming | @r5b __@z5* All of it, now__
- @r6 :key-round: None of the three tests | @r6b __@z6* The day control passes__
```

Here's the whole thing. [r1] Pass any one of the three tests, [r1b] and revenue is [z1] over time. [r2] Progress is [r2b] costs so far, divided by [z2] the latest total. [r3] Revenue for the year [r3b] is the total so far, [z3] less what you recorded in earlier years. [r4] If revenue is ahead of the bills, [r4b] you have [z4] a contract asset. [r5] If a loss is coming, [r5b] record [z5] all of it now. [r6] And if none of the tests fits, [r6b] wait for [z6] the day that control passes.

## Where to go next (outro)

[links] So the next time you watch a building go up, remember that somebody's revenue may be going up with it, one wall at a time. [next] In the next video, the price changes after the deal is signed, and we'll decide which year gets the change. [date] Before you go, say today's main idea out loud.
