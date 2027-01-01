---
number: 11.5
title: Auditing the allowance // for credit losses
subtitle: One allowance, from the aging schedule to the misstatement
bear: coins
voice: Brendon
spoken: shine
links: Auditing Receivables and Revenue: the chapter, practice questions, and simulations
---

## The money that never comes in (hook)

```screen
# Some customers __@ti1=yellow will never pay__
[left 38]
image closed-office 1:1 w=460
[right]
big @al Allowance for credit losses
list plain
- @a1 What a company __@a1b expects to lose__
- @a2 So it is always __@a2b an estimate__
--- @mk
# McKesson __@ti2 delivers medicines__ to drugstores
logo mckesson
stack max=725 Its allowance for every customer, March 31, 2023
- @m1 gray 114 ((@m1b $114 million))
stack max=725 Its charge for one customer, Rite Aid
- @m3 green 725 ((@m3b $725 million))
text @m2 In October 2023, Rite Aid __@m2b filed for bankruptcy__
small McKesson, Forms 10-K for fiscal 2024 and fiscal 2026
```

A company that sells on credit has a problem. Some customers [ti1] will never pay. [al] The allowance for credit losses is [a1] what it [a1b] expects to lose. [a2] Nobody knows who those customers are yet, so it's always [a2b] an estimate. [mk] And that estimate can change fast. McKesson [ti2] delivers medicines to drugstores. [m1] In March 2023, its allowance was [m1b] $114 million, for every customer it had. [m2] That October, one of them, Rite Aid, [m2b] filed for bankruptcy. [m3] And McKesson took a charge of [m3b] $725 million, just for that one. [title] In this video, we'll audit one company's allowance from start to finish. We'll test [aging] the ages of its invoices, [rates hertz] its loss rates, [forecast] and its forecast. Then we'll look at [chain] one customer on its own, [later] see what happened after year-end, and [adds] add up what we found.

## Meet Grizzly Inc. (grizzly)

```screen
# Grizzly Inc. __@ti1 sells coffee machines__
[left 38]
image coffee-machines 1:1 w=480
[right]
list plain
- @g1 Its customers are __@g1b cafes__
- @g2 It is __@g2b not a public company__
- @g3 At the end of Year 2, // they owe it __@g3b $2,200,000__
--- @sch
# Its aging schedule sorts the money __@ti2 by age__
table Days late | Owed | __@lr Loss rate__ | Allowance
- @s1 __@s1b Not due yet__ | $1,500,000 | 1% | $15,000
- @s2 1 to 30 | 400,000 | 4% | 16,000
- @s3 31 to 90 | 200,000 | 15% | 30,000
- @s4 __@s4b More than 90__ | 100,000 | @s5 ((@s5b 40%)) | 40,000
- @s6 (total) Total | $2,200,000 | | ((@s6b $101,000))
--- @new
# Why does __@ti3 a new invoice__ have a loss rate?
[left 38]
image invoice 1:1 w=440
[right]
big @ce CECL ;; The current expected credit loss model
list plain
- @c1 The company records what it expects // to lose __@c1b* from the first day__
- @c2 It does not wait // for an invoice __@c2b to be late__
```

Meet Grizzly Inc. [ti1] It sells coffee machines, and [g1] its customers are [g1b] cafes. [g2] It's [g2b] not a public company. [g3] At the end of Year 2, the cafes owe it [g3b] $2.2 million. [sch] This is its aging schedule, and it sorts that money [ti2] by age. [s1] Most of it [s1b] isn't due yet. [s2] Some is up to 30 days late, [s3] some is up to 90, [s4] and some is [s4b] later than that. Each group has its own [lr] loss rate. The longer you wait for money, the less of it you get, so the rates go up from 1% to [s5] [s5b] 40%. [s6] Put it all together, and Grizzly's allowance is [s6b] $101,000. [new] Now, why does [ti3] a new invoice have a loss rate? [ce] That's CECL, the current expected credit loss model. [c1] A company records what it expects to lose [c1b] from the first day. [c2] It doesn't wait for an invoice [c2b] to be late.

## Are the ages right? (aging)

```screen
# The total __@ti1 agrees with the ledger__
eq @t1 $2,200,000 | @t2 = __@t2b $2,200,000__
list
- (v@t3) @t3 No money __@t3b is missing from it__
- (x@t4) @t4 It does not show if an invoice // is __@t4b=yellow* in the wrong column__
text @smp So we take a sample, and __@smpb count the days ourselves__
--- @inv
# Three invoices are __@ti2=yellow not new at all__
[left 38]
image new-due-date 1:1 w=480
[right]
list plain
- @i1 The schedule says __@i1b not due__
- @i2 They were first due __@i2b in August__
- @i3 The cafes asked for more time, // and the system __@i3b changed the dates__
--- @mv
# We list every __@ti3 changed date__
table tight Days late | Its schedule | After our test
- @v1 Not due yet | $1,500,000 | @v1 ((@v1b $1,450,000))
- 1 to 30 | 400,000 | 400,000
- 31 to 90 | 200,000 | 200,000
- @v2 More than 90 | 100,000 | @v2 ((@v2b 150,000))
- @v3 (total) __@v3b=arrow Total__ | $2,200,000 | $2,200,000
text @v4 At Grizzly Inc.'s own rates, // the allowance goes up by __@v4b* $19,500__
```

We start with the schedule itself. [t1] The total is $2.2 million, [t2] and it [ti1] agrees with [t2b] the ledger. [t3] So no money [t3b] is missing from it. [t4] But the total can't tell us if an invoice is [t4b] in the wrong column. [smp] For that, we take a sample. We find the first due date on each invoice, and [smpb] count the days ourselves. [inv] And three of them are [ti2] not new at all. [i1] The schedule says they're [i1b] not due yet, [i2] but they were first due [i2b] in August. [i3] The cafes had asked for more time, and Grizzly's system [i3b] changed the due dates. So what else did it change? [mv] We get a list of every [ti3] changed date, and it comes to $50,000. [v1] That money [v1b] leaves the first column, [v2] and it [v2b] joins the last. [v3] Look at [v3b] the total. It hasn't moved, so checking the total would never have found this. [v4] But the allowance goes up by [v4b] $19,500.

## Where do the rates come from? (rates)

```screen
# A loss rate __@ti1 starts with history__
[left 38]
image old-folder 1:1 w=460
[right]
list plain
- @h1 Of the money that got this late, // how much __@h1b never came in__?
- @h2 We pick write-offs from the ledger, // and __@h2b look for them__ in the history
- @h3 If one is missing, // the rate is __@h3b=yellow too low__
--- @tb
# One rate is __@ti2=yellow lower than its history__
table Days late | Lost, last three years | Grizzly Inc.'s rate
- @r1 Not due yet | 0.8% | __@r1b 1%__
- @r1 1 to 30 | 3.2% | 4%
- @r1 31 to 90 | 12% | 15%
- @r2 More than 90 | ((@r2b 48%)) | @r3 ((@r3b=black 40%))
text @r4 That rate is __@r4b=yellow* five years old__
```

Next, the rates. A loss rate [ti1] starts with history. [h1] Of all the money that got this late, how much [h1b] never came in? We don't just take Grizzly's word for it. [h2] We pick write-offs from the ledger, and [h2b] look for them in the calculation. [h3] If one is missing, the rate comes out [h3b] too low. [tb] Then we put the two side by side. [r1] The first three rates are [r1b] a little higher than history, and we'll see why in a minute. But one is [ti2] lower. [r2] Of the money that got more than 90 days late, Grizzly lost [r2b] 48%, [r3] and it's using [r3b] 40%. [r4] It turns out that somebody set that rate [r4b] five years ago, and nobody has looked at it since.

## Hertz and its oldest claims (hertz)

```screen
# Drivers damage cars, and Hertz __@ti1 sends the bill__
logo hertz
[left 38]
image dented-car 1:1 w=480
[right]
list plain
- @c1 Claims over 360 days old // had a __@c1b 100% allowance__
- @c2 In 2012, it gave them the average // for all its claims, __@c2b 11% to 16%__
- @c3 Its attorneys were collecting // only about __@c3b=yellow 2%, later 3%__
--- @gap
# An average __@ti2=yellow does not fit the oldest claims__
logo hertz
stack max=100 What it expected to lose
- @e1 gray 11 ((@e1b=black 11%))
stack max=100 What it was losing
- @e2 green 97 ((@e2b About 97%))
small We worked out the 97%, from the 3% collected
--- @sp
# A spreadsheet had __@ti3=yellow no allowance__ for them
logo hertz
table May 2013: what should the fix cost? |
- @f1 With an allowance of 100% | ((@f1b $7 million))
- @f2 With 11%, which Hertz used | __@f2b Less than $1 million__
text @f3 The SEC found that this __@f3b=yellow* did not follow GAAP__
small SEC order against Hertz, December 31, 2018 (Release No. 33-10601), // settled without admitting or denying. These years are before CECL.
```

Hertz shows how much a rate can matter. When a driver damages a car, Hertz [ti1] sends a bill. [c1] Claims more than 360 days old used to have [c1b] a 100% allowance. [c2] In 2012, Hertz started sending old claims to attorneys, and gave those the average rate for all its claims, [c2b] 11% to 16%. [c3] But the attorneys were collecting only about [c3b] 2%, and later 3%. [gap] So [e1] Hertz expected to lose [e1b] 11%, [e2] and it was losing [e2b] about 97%. [ti2] An average doesn't fit the oldest claims. [sp] Then, in 2013, its internal auditors found a spreadsheet with [ti3] no allowance for them at all. [f1] At 100%, fixing that would've cost [f1b] $7 million. [f2] At 11%, it cost [f2b] less than $1 million. [f3] The SEC found that this [f3b] didn't follow GAAP. Hertz settled, without admitting or denying it.

## Do we believe the forecast? (forecast)

```screen
# History is not enough: __@ti1 what is coming__?
[left 38]
image empty-cafe 1:1 w=460
[right]
list plain
- @n1 Under CECL, a company adds a forecast // that is __@n1b reasonable, with support__
- @n2 Grizzly Inc. expects // __@n2b a quarter more cafes__ to close
- @n3 So it raised its rates __@n3b by a quarter__
--- @ck
# Does __@ti2 anything disagree__ with it?
cards h=220
- @k1 ![magnifier] __@k1b Figures from outside__ // the company
- @k2 ![ledger] __@k2b Its other estimates__
- @k3 ![salesperson] __@k3b Its sales budget__
text @k4 They have to __@k4b* tell one story__
--- @so
# One rate __@ti3=yellow never got its increase__
eq @e1 48% | @e2 + a quarter | @e3 = [g:**60%**]
table More than 90 days late: $150,000 | Allowance
- @l1 At the old rate, 40% | $60,000
- @l2 At 60% | $90,000
- @l3 (total) What this adds | ((@l3b $30,000))
```

History only tells you about the past, so [ti1] what's coming? [n1] Under CECL, a company also adds a forecast, as long as it's [n1b] reasonable, and it has support. [n2] Grizzly expects [n2b] a quarter more cafes to close next year. [n3] So it raised its rates [n3b] by a quarter. That's why the first three were higher. [ck] Do we believe it? We look for [ti2] anything that disagrees. [k1] We compare it with [k1b] figures from outside the company. [k2] We look at [k2b] its other estimates, [k3] and at [k3b] its sales budget. You can't say that cafes are in trouble here, and plan for a record year there. [k4] They have to [k4b] tell one story, and Grizzly's do. [so] But that old rate [ti3] never got its increase. [e1] Start with 48%, [e2] add a quarter, [e3] and it should be 60%. [l1] On the $150,000 that's really that late, 40% is $60,000. [l2] 60% is $90,000. [l3] So the old rate left out [l3b] $30,000.

## The customer that doesn't fit (chain)

```screen
# One customer is __@ti1=yellow not like the others__
[left 38]
image closed-chain 1:1 w=480
[right]
list plain
- @o1 A chain of cafes owes __@o1b $150,000__
- @o2 It is not due __@o2b until January__, // so its loss rate is 1%
- @o3 On December 20, the chain // __@o3b=yellow filed for bankruptcy__
--- @out
# So we look at it __@ti2 on its own__
[left 38]
image own-card 1:1 w=460
[right]
list plain
- @w0 We found the bankruptcy // in __@w0b the court's records__
- @w1 The chain comes __@w1b out of the group__
- @w5 If we left it in, we would // __@w5b=yellow count its loss twice__
--- @cents
# It may pay back __@ti4 20 cents on the dollar__
stack max=150000 The chain owes $150,000
- @w3 green 120000 ((@w3b $120,000)) ;; Its allowance
- @w2 gray 30000 __@w2b $30,000__ ;; Comes back
eq @w3 $120,000 | @w4 - $1,500 | @w6 = [g:**$118,500**]
text @w4 In the group, its allowance was // 1% of $150,000, or __@w4b $1,500__
--- @mc
# Most of it came from __@ti3=yellow brand-new sales__
logo mckesson
stack max=725 McKesson's charge for Rite Aid: $725 million
- @m1 gray 210 __@m1b $210 million__ ;; Unpaid from September
- @m2 green 515 __@m2b $515 million__ ;; Sold in October
list plain
- @m4 Our own point: __@m4b=yellow new sales are not late yet__
- @m3 So we check large customers __@m3b* one by one__
small McKesson, Form 10-K for fiscal 2024
```

A rate for a whole group only works if the customers in it are alike. And one of these is [ti1] not like the others. [o1] A chain of cafes owes Grizzly [o1b] $150,000, for machines it bought in December. [o2] Nothing is due [o2b] until January, so it's in the first column, at 1%. [o3] But on December 20, that chain [o3b] filed for bankruptcy. [out] An aging schedule can't tell you that. [w0] We found it in [w0b] the court's records. So we look at the chain [ti2] on its own. [w1] It comes [w1b] out of the group, [w5] because if we left it in, we'd [w5b] count its loss twice. [cents] From the court's records, Grizzly may get back [ti4] 20 cents on the dollar. [w2] That's [w2b] $30,000, [w3] so the chain needs an allowance of [w3b] $120,000. [w4] In the group, it only had [w4b] $1,500. [w6] So this one customer adds $118,500. [mc] It was like that with Rite Aid. [m1] Of the $725 million, [m1b] $210 million was still unpaid from September. [m2] But [m2b] $515 million came from [ti3] brand-new sales, in October, just before Rite Aid filed. [m4] This is our own point, and not McKesson's: goods that you sold last week [m4b] aren't late yet, so an aging schedule won't warn you. [m3] That's why we check the large customers [m3b] one by one, however new their invoices are.

## What happened after year-end (later)

```screen
# By February 28, __@ti1 cash has come in__
stack max=200000 31 to 90 days late at year-end: $200,000
- @p1 green 150000 __@p1b $150,000__ ;; Paid since then
- @p2 gray 50000 __@p2b $50,000__ ;; Still open
list plain
- @p3 Grizzly Inc. expects to lose $30,000 of that
- @p5 For money more than 90 days late, the rate // __@p5b should be 60%__, so the 15% looks fair
--- @p4
# Is it __@ti4 really cash__?
[left 38]
image receipts 1:1 w=460
[right]
list
- (v@m1) @m1 A payment, traced to // __@m1b the bank statement__
- (x@m2) @m2 A credit memo, which cancels // the invoice __@m2b=yellow* with no money__
--- @lb
# How did __@ti2 last year's estimate__ do?
stack max=130000 Its allowance, end of Year 1
- @y1 gray 90000 ((@y1b=black $90,000))
stack max=130000 Written off since then
- @y2 green 130000 ((@y2b $130,000))
list plain
- @y3 It does not prove __@y3b an error__ last year
- @y4 But Grizzly Inc.'s estimates __@y4b=yellow* run low__
--- @tk
# An estimate can miss __@ti3 the other way__, too
logo mckesson
[left 38]
image drugstore 1:1 w=460
[right]
list plain
- @z1 A year later, cash __@z1b had come in__
- @z2 McKesson took __@z2b $206 million__ back
- @z3 New facts __@z3b* are not a mistake__
small McKesson, Form 10-K for fiscal 2026
```

Now we use what's happened since year-end. By February 28, [ti1] some cash has come in. At year-end, $200,000 was 31 to 90 days late. [p1] The cafes have paid [p1b] $150,000 of it, [p2] and [p2b] $50,000 is still open. [p3] Grizzly expects to lose $30,000 of that. [p5] By now, that money is more than 90 days late, and we just saw that the rate for that [p5b] should be 60%. So the 15% looks fair. [p4] But is it [ti4] really cash? A paid invoice leaves the schedule. [m1] So we trace the payments to [m1b] the bank statement. [m2] An invoice also leaves when the company gives the customer a credit memo, and cancels it [m2b] with no money at all. [lb] Then we look back. How did [ti2] last year's estimate do? [y1] It was [y1b] $90,000. [y2] Since then, Grizzly has written off [y2b] $130,000 of those same accounts. [y3] That doesn't prove there was [y3b] an error last year. [y4] But it tells us that Grizzly's estimates [y4b] run low. [tk] They can miss [ti3] the other way, too. [z1] A year later, some of Rite Aid's cash [z1b] had come in, [z2] and McKesson took back [z2b] $206 million. [z3] New facts [z3b] aren't a mistake.

## What we found (adds)

```screen
# It is __@ti1=yellow $168,000 too low__
bridge h=440 $
- @u0 (start) What it // recorded | 101000
- @u1 The ages | +19500
- @u2 The old // rate | +30000
- @u3 The chain // of cafes | +118500
- @u4 (total) What it // should be | 269000
--- @en
# So we __@ti2 ask for a correction__
journal December 31, Year 2
- @dr Dr Credit loss expense | 168,000
- @cr Cr Allowance for credit losses | 168,000
text @mt Our materiality is __@mtb $100,000__
text @no If Grizzly Inc. says no, // we __@nob=yellow* cannot give a clean opinion__
--- @rf
# What the year __@ti3 really cost__
table tight The allowance in Year 2 | Recorded | Corrected
- @q1 Beginning | $90,000 | $90,000
- @q2 Written off | (130,000) | (130,000)
- @q3 Collected after a write-off | 5,000 | 5,000
- @q4 __@q4c=arrow Credit loss expense__ | ((@q4a=black 136,000)) | ((@q4b 304,000))
- @q5 (total) Ending | $101,000 | $269,000
--- @bi
# Three mistakes, all __@ti4=yellow in one direction__
[left 38]
image tilted-scale 1:1 w=480
[right]
list plain
- @b1 Each one made the expense __@b1b smaller__
- @b2 That makes profit __@b2b look better__
- @b3 So we ask if it is an accident, // or __@b3b=yellow* management bias__
```

So let's add it up. [u0] Grizzly recorded $101,000. [u1] The ages add $19,500. [u2] The old rate adds $30,000. [u3] And the chain of cafes adds $118,500. [u4] So the allowance should be $269,000. It's [ti1] $168,000 too low. [en] We [ti2] ask Grizzly to correct it. [dr] Debit credit loss expense, [cr] and credit the allowance. [mt] And this one matters. Our materiality is [mtb] $100,000, [no] so if Grizzly says no, we [nob] can't give a clean opinion. [rf] Last, here's what the year [ti3] really cost. [q1] The allowance began at $90,000. [q2] Grizzly wrote off $130,000, [q3] and it collected $5,000 on accounts that it had already written off. [q4] To end up where it should, [q4c] the expense isn't [q4a] $136,000. It's [q4b] $304,000. [q5] And that takes it to $269,000. [bi] And there's one more thing. These three mistakes all go [ti4] in one direction. [b1] Each one made the expense [b1b] smaller, [b2] and that makes profit [b2b] look better. [b3] So we ask if it was an accident, or [b3b] management bias, and we look at its other estimates, too.

## The whole audit, in six lines (recap)

```screen
# How to __@ti1 test an allowance__
recap
- @r1 :calendar-days: The ages | @r1 Go back to __@r1b* the first due dates__
- @r2 :percent: The rates | @r2 Compare each with __@r2b* its own history__
- @r3 :telescope: The forecast | @r3 Look for __@r3b* what disagrees__
- @r4 :store: Large customers | @r4 Check them __@r4b* one by one__
- @r5 :landmark: Cash since year-end | @r5 Trace it __@r5b* to the bank__
- @r6 :history: Last year's estimate | @r6 Compare it with __@r6b* the write-offs__
```

So here's how you [ti1] test an allowance. [r1] For the ages, go back to [r1b] the first due dates. [r2] For the rates, compare each group with [r2b] its own history. [r3] For the forecast, look for [r3b] anything that disagrees. [r4] Check the large customers [r4b] one by one. [r5] Trace the cash that came in later [r5b] to the bank. [r6] And compare last year's estimate with [r6b] the write-offs that followed.

## The end (outro)

An allowance for credit losses isn't just a math check: test the ages, the rates, the forecast, and the big customers, and watch if every mistake leans the same way. [links] The full chapter is free on cpabear.com, along with practice questions and simulations. [next] In the next video, we'll see what a lawyer's letter really says. [date] See you there.
