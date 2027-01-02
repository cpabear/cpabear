---
number: 8.2
title: Notes payable // at present value
subtitle: Where the interest hides, and how it comes out
bear: piggy
voice: Brendon
spoken: shine
links: Long-Term Liabilities and Bonds Payable: the chapter, practice questions, and simulations
---

## What a note payable is (hook)

```screen
# A note payable is __@ti1 a written promise__ to pay
[left 38]
image signing 1:1 w=500
[right]
big A company signs one when it
list plain
- @bor __@bor+0.2 Borrows__ from a bank
- @buy Buys now, and // __@buy+0.8 pays later__
text @int A long note usually // __@int2* has interest in it__
--- @tm
# Interest, even when __@none=yellow nobody states a rate__
logo t-mobile
[left 38]
image phone-buyer 1:1 w=480
[right]
text A phone, paid for // __@tm2 in monthly installments__
text @tq "there is __@tq2=line no stated rate of interest__ // on the receivables"
small T-Mobile's Form 10-K for 2025
--- @owe
# T-Mobile __@ti2* takes the interest out__
logo t-mobile
table Phone plans, at the end of 2025 |
- @owe What the customers owe | ((@o863 $8.63 billion))
- @dis Less interest not earned yet | ((@d057 (0.57 billion)))
- @net (total) Receivables | ((@n806 $8.06 billion))
small T-Mobile's Form 10-K for 2025, before its allowance for credit losses
```

A note payable is [ti1] a written promise to pay somebody later. A company signs one when it [bor] borrows from a bank, [buy] or when it buys something now, and pays for it later. [int] And a note that runs for years usually [int2] has interest in it, even when it says that it doesn't. [tm] T-Mobile's customers sign something like that. They pay for a phone [tm2] in monthly installments, and T-Mobile says, quote, [tq] "there is [tq2] no stated rate of interest on the receivables." [none] So is there no interest? [owe] At the end of 2025, its customers owed [o863] $8.63 billion on those plans. [dis] T-Mobile took out [d057] $0.57 billion of that as interest that it hadn't earned yet, [net] and that left [n806] $8.06 billion. So the lender [ti2] takes the interest out, and a company that signs a note like that does the same thing. [title] In this video, we'll record [truck] a note that seems to have no interest, watch [grow] the interest build up, and find it [sheet] on the statements. We'll see what to do when [which] there's no cash price, or [low] the rate is too low. Then we'll pay a loan back [equal] in equal payments, [current] split it on the balance sheet, and see [error] what a mistake does to income.

## A truck with no interest (truck)

```screen
# __@ti1 Polar Co.__ makes ice cream
[left 38]
image ice-cream 1:1 w=500
[right]
big @frz It needs // __@frz+0.5 a freezer truck__
text @two The dealer gives it two ways to pay
--- @cash
# What does Polar Co. __@q owe on day one__?
[left 50]
image truck-deal 4:3 w=640
[right]
list plain
- @cash Cash today: __@c100 $100,000__
- @later A note due in two years: // __@c121 $121,000__
- @zero Interest: __@zero+0.4=yellow 0%__
--- @free
# The other $21,000 __@ti2* is interest__
stack max=121000 The note
- @worth green 100000 __@worth2 $100,000__ ;; What the truck costs today
- @extra gray 21000 __@extra2 $21,000__ ;; The price of paying later
--- @hid
# It is __@hid2 inside the note__
[left 38]
image under-the-note 1:1 w=500
[right]
big @hid The dealer calls it 0%
list plain
- @hid2 The interest is // __@hid3 in the $121,000__
--- @j0
# The truck goes in __@ti3 at its cash price__
journal Polar Co. signs the note
- @j1 Dr __@j1+0.3 Truck__ | 100,000
- @j2 Dr __@j2+0.3* Discount on notes payable__ | 21,000
- @j3 Cr __@j3+0.3 Notes payable__ | 121,000
--- @con
# The discount is __@con2* a contra-liability__
statement Polar Co. ;; Balance sheet | Day one
- @con3 __@con3+0.2 Notes payable__ | $121,000
- @con4 __@con4+0.2 Less unamortized discount__ | (21,000)
- @con5 (double) __@con5+0.2 Notes payable, net__ | $100,000
```

[ti1] Polar Co. makes ice cream, and it needs [frz] a freezer truck. [two] The dealer gives it two ways to pay. [cash] It can pay [c100] $100,000 in cash today. [later] Or it can sign a note, and pay [c121] $121,000 in two years, [zero] at 0% interest. Polar signs the note. So what does it [q] owe on day one? [free] Anybody with cash could buy this truck for $100,000, [worth] so [worth2] that's what it costs. [extra] Polar will pay [extra2] $21,000 more, only because it pays later. That's [ti2] interest. [hid] The dealer calls it 0%, but it's [hid2] inside the note. It's in [hid3] the $121,000. [j0] Here's the entry. [j1] Debit the truck [ti3] at its cash price. [j3] Credit notes payable for $121,000, because that's the amount on the note. [j2] And the $21,000 in between is a debit, to discount on notes payable. [con] That's [con2] a contra-liability, so it's subtracted from the debt. [con3] The note says $121,000. [con4] Take off the discount, [con5] and Polar owes $100,000.

## How the interest comes out (grow)

```screen
# The rule: __@ti1* what you owe at the start, times the rate__
bridge h=330 max=122000 min=90000 $
- @b1 (start) Day one | 100000
- @b2 Year 1 | ((@k1 +10000))
- @b3 Year 2 | ((@k2 +11000))
- @b4 (total) When it is due | ((@k3 121000))
list plain tight
- @m1 Year 1: __@m1+0.3 10% of $100,000__
- @m2 Year 2: 10% of __@m2b $110,000__
small @b1 The columns start at $90,000
--- @j0
# An expense, but __@nc=yellow no cash yet__
journal December 31, Year 1
- @e1 Dr __@e1+0.3 Interest expense__ | 10,000
- @e2 Cr __@e2+0.3 Discount on notes payable__ | 10,000
--- @back
# In Year 2, 10% of __@m3* a larger amount__
bridge h=330 max=122000 min=90000 $
- @b1 (start) Day one | 100000
- @b2 Year 1 | ((@k1 +10000))
- @b3 Year 2 | ((@k2 +11000))
- @b4 (total) When it is due | ((@k3 121000))
list plain tight
- @m1 Year 1: __@m1+0.3 10% of $100,000__
- @m2 Year 2: 10% of __@m2b $110,000__
small @b1 The columns start at $90,000
--- @ta
# The discount __@ti2 goes down__, so the debt goes up
[left 56]
tacct Discount on notes payable
- @t2 left Day one | 21,000
- @t3 right Year 1 | ((@t3+0.3 10,000))
- @t4 right Year 2 | ((@t4+0.3 11,000))
- @t5 left (total) Left | ((@t5+0.2 0))
[right]
list plain
- @t1 The note itself // __@t1b stays at $121,000__
- @t6 The debt, net: // from $100,000 __@t7* to $121,000__
--- @pay
# Then Polar Co. __@pay2 pays the note__
journal December 31, Year 2
- @p1 Dr __@p1+0.3 Notes payable__ | 121,000
- @p2 Cr __@p2+0.3 Cash__ | 121,000
text @p3 The only time that __@p4* cash moves__
```

Now watch the interest come out. The rule is simple. [ti1] Take what you owe at the start of the year, and multiply it by the rate. The rate here is 10%. [b1] Polar starts at $100,000, [m1] so Year 1's interest is [b2] [k1] $10,000. [j0] Debit [e1] interest expense. But Polar [nc] doesn't pay anything yet, [e2] so the credit goes to the discount, and not to cash. [back] Now Polar [m3] owes more, so Year 2's interest is higher. [m2] It's 10% of [m2b] $110,000, [b3] and that's [k2] $11,000. [b4] That brings the note to [k3] $121,000, exactly what Polar has to pay. [ta] Look at the discount account. [t2] It starts at $21,000. [t3] Year 1 takes out $10,000, [t4] Year 2 takes out $11,000, [t5] and there's nothing left. [t1] The note itself [t1b] stays at $121,000 the whole time. So when the discount [ti2] goes down, [t6] what Polar owes [t7] goes up. [pay] On the last day, Polar [pay2] pays the note. [p1] Debit notes payable for the whole $121,000, [p2] and credit cash. [p3] In two years, that's the only time that [p4] cash moves.

## Where it lands on the statements (sheet)

```screen
# The end of Year 1: __@ti1 what Polar Co. owes__
statement Polar Co. ;; Balance sheet, December 31 | Year 1
- @s1 __@s1+0.2 Notes payable__ | $121,000
- @s2 __@s2+0.2 Less unamortized discount__ | (11,000)
- @s3 (double) __@s3+0.2 Notes payable, net__ | $110,000
text @cur Due within a year now, so it is __@cur2* a current liability__
--- @is
# The interest goes __@is3* below operating income__
statement Polar Co. ;; Income statement | Year 1
- @is Operating income | $60,000
- @is2 __@is2+0.2 Interest expense__ | (10,000)
- @is4 (double) Income before taxes | $50,000
--- @cf
# On the statement of cash flows, __@cf2=yellow no cash moved__
buckets h=200
- @tr ![cheap-truck] The new truck
  - @tr2 __@tr2+0.2=yellow Not__ in investing
  - @cf3 __@cf3b* Disclosed__ as a noncash activity
- @add ![coin-jar] The $10,000 of interest
  - @add It lowered __@add1 net income__
  - @add2 The indirect method // __@add2b* adds it back__
```

So where does all of this show up? Go to the end of Year 1, and start with [ti1] what Polar owes. [s1] The note is still $121,000. [s2] The discount is down to $11,000, [s3] so the balance sheet shows $110,000. [cur] And it's due within a year now, so it's [cur2] a current liability. [is] On the income statement, the $10,000 is [is2] interest expense. It's a cost of borrowing, and not of making ice cream, so it goes [is3] below operating income. [is4] That brings Polar's $60,000 down to $50,000. [cf] On the statement of cash flows, [cf2] no cash moved in Year 1. [tr] So the new truck [tr2] isn't in investing. [cf3] Polar [cf3b] discloses it, as a noncash investing and financing activity. [add] And the $10,000 of interest lowered [add1] net income, but it used no cash, [add2] so the indirect method [add2b] adds it back.

## When there is no cash price (which)

```screen
# Look for __@val a value__ first, and a rate last
stairs
- @q1 Is the rate zero, // or far too low? | @n1 No > Face amount
- @q2 Is the value // hard to find? | @n2 No > Use that value
- @imp (end) Impute a rate
--- @lp
# Which value can you use?
[left 38]
image price-list 1:1 w=480
[right]
list ticks
- (v@ca) What it sells for __@ca+0.3 in cash__
- (v@mv) What the note // __@mv+0.3 itself would sell for__
- (x@lp2) The seller's __@lp2+0.3=yellow list price__
--- @only
# Look for a value first, and __@last* a rate last__
stairs
- @q1 Is the rate zero, // or far too low? | @n1 No > Face amount
- @q2 Is the value // hard to find? | @n2 No > Use that value
- @imp (end) Impute a rate
--- @ind
# Impute: use the rate __@ind2* a lender would charge__
[left 38]
image banker 1:1 w=480
[right]
big @pv __@pv+0.3 10%__, for two years
eq @pv2 $121,000 × __@pv2+0.3 0.826446__
eq @pv3 = __@pv3+0.3 $100,000__
text @gs Goods and services, too: __@gs+0.4* the same steps__
```

The cash price made that easy, but a note doesn't always come with one. [q1] First, is the rate zero, or far too low? If it isn't, the note pays about what the market charges, [n1] and the face amount is right. [q2] If it is, look for [val] a value. Is that hard to find? [n2] If it's not, use that value. [lp] What counts as a value? [ca] What the truck sells for in cash, [mv] or what the note itself would sell for, whichever is clearer. [lp2] A list price doesn't count. That's what the seller asks, and buyers may pay less. [only] Only when you can't find either one [imp] do you impute a rate. That means you choose a fair rate yourself, and work out the value from it. So the rate comes [last] last. [ind] Which rate? One that's close to what [ind2] an independent lender would charge this borrower. [pv] Say that's 10%. [pv2] The factor for two years is about 0.83, [pv3] and there's the $100,000 again. The same steps work when a company pays for [gs] goods or services with a note.

## When the rate is far too low (low)

```screen
# This note pays __@three=yellow 3%__, and a bank would want __@ten 10%__
[left 36]
image ice-cream-machine 1:1 w=440
[right]
big @mac Machines, for a __@hun $100,000__ note
list plain
- @due Due in __@due+0.3 three years__
- @int It pays __@int2 $3,000 a year__
- @nov No cash price, and no market value
--- @tb
# Discount both parts __@mk* at 10%__
table What Polar Co. will pay | Factor at 10% | Worth today
- @p1 __@p1+0.2 $100,000 at the end__ | 0.751315 | ((@v1 $75,131))
- @p2 __@p2+0.2 $3,000 a year__ | 2.486852 | ((@v2 7,461))
- @p3 (double) __@p3+0.2=arrow The machines, and the debt__ | | ((@v3 $82,592))
--- @j0
# Two rates, and __@ti2* two jobs__
journal December 31, Year 1
- @e1 Dr __@e1+0.3 Interest expense__ | 8,259
- @e2 Cr __@e2+0.3 Cash__ | 3,000
- @e3 Cr __@e3+0.3 Discount on notes payable__ | 5,259
list plain tight
- @x1 The expense: __@x1b 10%__ of $82,592
- @x2 The cash: __@x2b 3%__ of $100,000
```

Now a note that does pay interest, but not enough. [mac] Polar buys some machines with a [hun] $100,000 note. [due] It's due in three years, [int] and it pays [three] 3%, which is [int2] $3,000 a year. A bank would want [ten] 10%, [nov] and nobody can tell you the cash price. So find the present value. [tb] There are two parts, and you discount both of them [mk] at 10%. [p1] The $100,000 comes at the end, and it's worth [v1] $75,131 today. [p2] The interest is an annuity, and it's worth [v2] $7,461. [p3] Together, that's [v3] $82,592, for the machines, and for the debt. [j0] At the end of the year, each rate has [ti2] its own job. [x1] The expense is [x1b] 10% of $82,592, [e1] so debit $8,259. [x2] The cash is [x2b] 3% of the face amount, [e2] $3,000. [e3] And the rest, $5,259, comes out of the discount.

## Paying it back in equal payments (equal)

```screen
# __@ti1* An installment note__: a little at a time
[left 52]
image payment-parts 4:3 w=660
[right]
list plain
- @bo Borrow __@b331 $331,000__ // at 10%
- @pay Pay __@p133 $133,100__ // each year, for three years
- @in What is inside each one // __@in2* changes__
--- @tb
# Interest first, and __@ti2* the rest is principal__
table tight Year | Balance at start | Interest at 10% | Principal | Balance at end
- @r1 1 | ((@r1+0.3 $331,000)) | @i1 ((@i1+0.3 $33,100)) | @b1 ((@b1+0.3 $100,000)) | @e1 ((@e1+0.3 $231,000))
- @r2 2 | 231,000 | @i2 ((@i2+0.3 23,100)) | @b2 ((@b2+0.3 110,000)) | @b2+1 121,000
- @r3 3 | 121,000 | @i3 ((@i3+0.3 12,100)) | @b3 ((@b3+0.3 121,000)) | @e3 0
small @r1 Each payment is $133,100
--- @bars
# The payment is the same, and __@ti3 the interest gets smaller__
svg h=500
<g data-at="bars"><text x="0" y="52" font-weight="500">Year 1</text><bar x="190" y="0" width="340" class="green" /><text x="190" y="122" hl="g1">$33,100 interest</text><bar x="554" y="0" width="1026" class="gray" /><text x="554" y="122">$100,000 principal</text></g>
<g data-at="g2"><text x="0" y="232" font-weight="500">Year 2</text><bar x="190" y="180" width="237" class="green" /><text x="190" y="302" hl="g2+0.2">$23,100</text><bar x="451" y="180" width="1129" class="gray" /><text x="451" y="302">$110,000</text></g>
<g data-at="g3"><text x="0" y="412" font-weight="500">Year 3</text><bar x="190" y="360" width="124" class="green" /><text x="190" y="482" hl="g3+0.2">$12,100</text><bar x="338" y="360" width="1242" class="gray" /><text x="338" y="482">$121,000</text></g>
--- @j0
# The entry has __@ti4 both parts__
journal December 31, Year 1
- @j1 Dr __@j1+0.3 Interest expense__ | 33,100
- @j2 Dr __@j2+0.3 Notes payable__ | 100,000
- @j3 Cr __@j3+0.3 Cash__ | 133,100
```

Most loans get paid back a little at a time, like a car loan. That's [ti1] an installment note. [bo] Polar borrows [b331] $331,000 from its bank, at 10%. [pay] It'll pay [p133] $133,100 at the end of each year, for three years. The payments are equal, [in] but what's inside them [in2] changes. [tb] In Year 1, [r1] Polar starts with $331,000, [i1] and 10% of that is $33,100 of interest. That comes out of the payment first, [b1] and the rest, $100,000, [ti2] is principal. [e1] So now it owes $231,000. [r2] In Year 2, [i2] the interest is $23,100, [b2] and $110,000 pays down the debt. [r3] In Year 3, [i3] it's $12,100, [b3] and the last $121,000 [e3] brings it to zero. [bars] You can see what happens. [g1] The interest starts at $33,100. [g2] Then Polar owes less, so the interest is $23,100, [g3] and then only $12,100. The payment stays the same, but [ti3] the interest gets smaller, so more of each payment goes to principal. [j0] The Year 1 entry has [ti4] both parts. [j1] Debit interest expense for $33,100, [j2] debit notes payable for the $100,000 of principal, [j3] and credit cash for the whole payment.

## How much of it is current? (current)

```screen
# Only __@ti1* next year's principal__ is current
stack max=231000 Still owed at the end of Year 1: __@o231 $231,000__
- @cur green 110000 __@c110 $110,000__ ;; Current
- @non gray 121000 __@c121 $121,000__ ;; Noncurrent
stack max=231000 The next payment: __@p133 $133,100__
- @whole gray 110000 $110,000 ;; Principal
- @part (hatch) 23100 __@p23=yellow $23,100__ ;; __@y2=yellow Interest for Year 2__
--- @mkt
# What if __@mkt+0.3 market rates go down__ later?
[left 38]
image trend 1:1 w=460
[right]
big @mkt2 This note __@mkt3* does not change__
text @orig Polar Co. keeps using __@orig2 10%__, // the rate on the day it borrowed
```

At the end of Year 1, Polar owes [o231] $231,000. How much of that is current? It's what Polar will pay off in the next year. [whole] The next payment is [p133] $133,100. [part] But [p23] $23,100 of it is interest for Year 2, and [y2] Year 2 hasn't started. Polar can't owe interest that hasn't built up yet. [cur] So the current part is [ti1] next year's principal, [c110] $110,000. [non] The other [c121] $121,000 is noncurrent. [mkt] And what if market rates go down later? [mkt2] For this note, [mkt3] nothing changes. [orig] Polar keeps using [orig2] 10%, the market rate on the day that it borrowed.

## What the usual mistakes do (error)

```screen
# Mistake 1: the truck goes in __@ti1=yellow at $121,000__
table Polar Co., Year 1 | Right | Wrong
- @d1 __@d1+0.2 Depreciation__, over ten years | $10,000 | ((@d2 $12,100))
- @i1 __@i1+0.2 Interest expense__ | 10,000 | ((@i2 0))
- @t1 (total) __@t1+0.2=arrow Expenses__ | $20,000 | ((@t2 $12,100))
text @hi Year 1's income is __@hi2=yellow* $7,900 too high__
--- @wh
# Mistake 2: the whole payment comes __@ti2=yellow off the balance__
table The bank loan | Right | Wrong
- @w1 __@w1+0.2 What comes off__ in Year 1 | $100,000 | ((@w2 $133,100))
- @w3 __@w3+0.2 The balance__ after it | $231,000 | $197,900
- @w4 __@w4+0.2 Year 2's interest__ | $23,100 | ((@w5 $19,790))
text @w6 Year 2's expense is __@w7=yellow* $3,310 too low__
```

Two mistakes are common. In the first, somebody puts the truck on the books [ti1] at $121,000, and forgets the interest. Say that the truck lasts ten years. [d1] Depreciation should be $10,000 a year, [d2] and now it's $12,100. [i1] Interest should be $10,000, [i2] and it's zero. [t1] So the expenses should be $20,000, [t2] and they're only $12,100. [hi] That makes Year 1's income [hi2] $7,900 too high. [wh] The second mistake is with the bank loan. Somebody takes the whole payment [ti2] off the balance. [w1] Only $100,000 should come off, [w2] not $133,100. [w3] That leaves the balance too low, [w4] so Year 2's interest is too low, too. [w5] It's $19,790, [w6] and that's [w7] $3,310 less than it should be.

## The whole thing on one screen (recap)

```screen
# __@ti1 One rule__ for every note
recap
- @r1 :calendar-check: Day one | @r1b __@z1* Present value__, not always the face
- @r2 :percent: Each year | @r2b __@z2* What you owe at the start__, times the rate
- @r3 :sprout: Little or no interest | @r3b The debt __@z3* goes up__ to the face
- @r4 :wallet: Equal payments | @r4b The debt __@z4* goes down__ to zero
- @r5 :clock: Current part | @r5b __@z5* Next year's principal__
- @r6 :search: No cash price | @r6b __@z6 Impute a rate__, but only last
```

Here it is on one screen. [r1] On day one, a note goes in [r1b] at [z1] its present value, and that's not always its face. [r2] After that, there's [ti1] one rule for every note. Interest is [r2b] [z2] what you owe at the start, times the rate. [r3] With little or no interest to pay, [r3b] the debt [z3] goes up to the face. [r4] With equal payments, [r4b] it [z4] goes down to zero. [r5] The current part is [r5b] [z5] next year's principal. [r6] And if there's no cash price, and no market value for the note, [r6b] [z6] impute a rate.

## Where to go next (outro)

[links] So the next time you see 0% interest, ask what the price would be in cash. [next] In the next video, we'll move from notes to bonds, and find out why investors might pay less than the amount printed on them. [date] What's your guess?
