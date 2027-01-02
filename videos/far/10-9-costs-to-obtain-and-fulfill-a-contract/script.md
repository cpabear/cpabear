---
number: 10.9
title: Costs to obtain and fulfill a contract
subtitle: Which costs of a new contract wait on the balance sheet
bear: piggy
voice: Tegan
spoken: shine
links: Revenue Recognition: the chapter, practice questions, and simulations
---

## Money out before the money comes in (hook)

```screen
# A new contract __@ti1 costs money__ on day one
cards h=290
- @h1 ![commission-win] __@h1b A commission__ ;; For the salesperson
- @h2 ![load-client] __@h2b Getting ready__ ;; So the work can start
text @q An expense today, or __@q2* an asset__ that you spread over the years?
--- @sf
# __@ti2 Salesforce__ keeps its commissions as an asset
logo salesforce
bridge h=430 max=7.5 $
- @s0 (start) Start of the year | ((@s0b=black 4.45))
- @s1 New commissions | ((@s1b +2.81))
- @s2 Became an expense | ((@s2b=black -2.20))
- @s3 (total) End of the year | ((@s3b 5.06))
small In billions. Salesforce's Form 10-K for fiscal 2026
```

When a company wins a new contract, it often has [ti1] to spend money before it earns any. [h1] It pays the salesperson [h1b] a commission. [h2] And it spends money [h2b] getting ready to do the work. [q] So is that an expense today, or is it [q2] an asset that you spread over the years ahead? The answer can move a lot of profit from one year to another. Look at [sf] [ti2] Salesforce, which sells software by subscription. [s0] It started its 2026 fiscal year with [s0b] $4.45 billion of sales commissions on its balance sheet. [s1] During the year, it added [s1b] $2.81 billion, [s2] and [s2b] $2.2 billion became an expense. [s3] So at the end, about [s3b] $5.06 billion was still waiting to be one. [title] In this video, we'll see what happens to [obtain] the cost of winning a contract, and [fulfill] the cost of getting ready for it. Then we'll work out [years] how many years to use, and [books] put it all in the books. We'll look at [wrong] three mistakes, [shortcut] one shortcut, and [impair] what happens when a customer is in trouble.

## What if you had lost? (obtain)

```screen
# Bear Co. wins a customer for __@ti1 three years__
[left 38]
image commission-win 1:1 w=460
[right]
table What it spent |
- @a1 A commission | ((@a1b $36,000))
- @a2 Setting the customer up | ((@a2b 60,000))
- @a3 The bid: lawyers and flights | ((@a3b 12,000))
- @a4 (double) Total | ((@a4b=black $108,000))
--- @ask
# Ask one question: __@ti2* what if you had lost?__
[left 60]
image lost-bid 16:9 w=900
[right]
big @ask2 Would Bear Co. have __@ask3 spent the money anyway__?
--- @c1
# __@ti3 Win or lose__, or only if you win?
buckets h=200
- @c1 ![bid-papers] The bid
  - @c1 The lawyers __@c1b had to be paid__
  - @c2 And __@c2b so did the airline__
  - @c3 __@c3b=yellow An expense__ right away
- @c6 ![commission-win] The commission
  - @c6 No contract, __@c6b no commission__
  - @c7 __@c7b* An asset__
--- @sal
# What about the salesperson's __@ti4 salary__?
[left 38]
image salesperson 1:1 w=480
[right]
big @sal2 Bear Co. pays it __@sal2b every month__
text @sal3 Win or lose, so it is __@sal3b=yellow an expense__
--- @inc
# The rule has __@ti5 two parts__
[left 38]
image handshake 1:1 w=480
[right]
big @inc1 An __@inc1b incremental__ cost of // obtaining a contract
list numbers
- @inc2 You have it __@inc2b only because you won__
- @inc3 You __@inc3b expect to recover it__ // from the customer
```

Bear Company runs payroll for other companies. Early in Year 1, it wins a big customer for [ti1] three years. [a1] It pays its salesperson [a1b] a $36,000 commission. [a2] It spends [a2b] $60,000 on setting the customer up. [a3] And the bid itself had cost [a3b] $12,000, for lawyers and flights. [a4] That's [a4b] $108,000. We'll come back to the setup. For the costs of winning, [ask] there's one question to ask. [ti2] What if you had lost? [ask2] Would Bear have [ask3] spent the money anyway? [c1] The lawyers who wrote the bid [c1b] had to be paid, [ti3] win or lose. [c2] And [c2b] so did the airline. [c3] So the bid is [c3b] an expense right away. [c6] But if there's no contract, there's [c6b] no commission. [c7] So the commission is [c7b] an asset. [sal] That salesperson also gets [ti4] a salary. Is that an asset, too? No. [sal2] Bear pays the salary [sal2b] every month, whether they win anything or not, [sal3] so it's [sal3b] an expense. [inc] The rule has a name, and [ti5] two parts. [inc1] The commission is [inc1b] an incremental cost of obtaining the contract. [inc2] That means Bear has it [inc2b] only because it won. [inc3] And it's an asset as long as Bear [inc3b] expects to recover it from what the customer will pay.

## Getting ready to do the work (fulfill)

```screen
# The setup is __@ti1 a different kind of cost__
[left 38]
image load-client 1:1 w=480
[right]
big @su Setup: __@sub $60,000__
list plain
- @su1 Loads the records of __@su1b every employee__
- @su2 Tests the first payroll
- @su3 The customer __@su3b=yellow gets nothing from it yet__
- @su4 So it is __@su4b* a cost to fulfill__ the contract
--- @srv
# First, does __@ti2 another standard__ cover it?
cards h=300
- @sv1 ![servers] New servers: __@sv1b $40,000__ ;; Yes: __@sv2 they are equipment__
- @sv3 ![load-client] The setup: __@sv3b $60,000__ ;; No: __@sv4* go on to three tests__
--- @tst
# Then it has to pass __@ti3* all three tests__
list numbers
- @t1 It __@t1b relates directly__ to a contract ;; This customer's own records
- @t2 It creates something you will __@t2b use to do the work__ ;; Every payroll will run on it
- @t3 You expect to __@t3b recover it__ ;; The customer's fees will cover it
text @t4 The setup passes, so it is __@t4b an asset, too__
--- @fl
# Now try it on __@ti5=yellow the January payroll__
[left 38]
image typing 1:1 w=480
[right]
list plain
- @fl1 (v@fl1b) Relates directly to the contract
- @fl2 (x@fl2b) Will help with __@fl2c=yellow future work__
text @fl3 That work __@fl3b is already done__, so its cost // is __@fl4=yellow an expense__ in January
--- @adp
# ADP has __@ti4 both kinds__ on its balance sheet
logo adp
stack max=3.2 June 30, 2026: about __@d3b $3.2 billion__
- @d1 gray 1.5 __@d1b $1.5 billion__ ;; To obtain contracts
- @d2 green 1.7 __@d2b $1.7 billion__ ;; To fulfill them
text @d4 In one year, about __@d4b $1.2 billion__ of them became an expense
small ADP's Form 10-K for fiscal 2026
```

Now [ti1] the setup. [su] What does Bear do for that [sub] $60,000? [su1] It loads the records of [su1b] every one of the customer's employees, [su2] and it tests the first payroll. [su3] Nobody has been paid yet, so the customer [su3b] hasn't gotten anything. [su4] This is [su4b] a cost to fulfill the contract, and it has rules of its own. [srv] First, ask if [ti2] another standard already covers it. [sv1] Say that Bear also buys [sv1b] $40,000 of servers for this work. [sv2] Those are equipment, so you'd depreciate them like any other equipment. [sv3] But nothing else covers [sv3b] the setup, [sv4] so it goes on to three tests. [tst] And it has to pass [ti3] all three. [t1] One, it [t1b] relates directly to a contract. These are this customer's own records. [t2] Two, it creates something that you'll [t2b] use later, to do the work. Every payroll will run on those records. [t3] And three, you expect to [t3b] recover it. The customer's fees will cover it. [t4] The setup passes all three, so it's [t4b] an asset, too. [fl] Now try it with the cost of running [ti5] the January payroll. [fl1] It [fl1b] relates directly to the contract. [fl2] But does it help with [fl2c] the work that's still to come? [fl2b] No. [fl3] January's work [fl3b] is already done, so its cost is [fl4] an expense in January. [adp] {ADP|A D P} runs payroll for real companies, and it has [ti4] both kinds of assets. [d1] In June 2026, it had [d1b] $1.5 billion of costs to obtain contracts, [d2] and [d2b] $1.7 billion of costs to fulfill them, [d3b] about $3.2 billion in all. [d4] And in one year, about [d4b] $1.2 billion of them became an expense.

## How many years? (years)

```screen
# The contract is for three years, but __@ti1 count the renewal__
timeline 0..6 pad=0
- @y1 year gray 0..3 The contract, three years
- @y2 year green 3..6 The renewal it expects, three more
[left 50]
big @y3 On the renewal, __@y3b no new commission__
text @y4 So this one pays for __@y4b* all six years__
[right]
table |
- @cal Commission and setup | ((@calb $96,000))
- @cal2 Years | ((@cal2b=black ÷ 6))
- @cal3 (double) Expense a year | ((@cal3b $16,000))
--- @ev
# The expense __@ti4* follows the service__
svg h=500
<g data-at="ev"><column x="0" y="150" width="86" height="190" class="gray" /><column x="104" y="150" width="86" height="190" class="gray" /><column x="208" y="150" width="86" height="190" class="gray" /><column x="312" y="150" width="86" height="190" class="gray" /><column x="416" y="150" width="86" height="190" class="gray" /><column x="520" y="150" width="86" height="190" class="gray" /><text x="0" y="412" hl="ev2">The same service every year</text><text class="ax" x="0" y="470">Bear Co.: the same expense every year</text></g>
<g data-at="dc"><column x="860" y="10" width="86" height="330" class="green" /><column x="964" y="70" width="86" height="270" class="green" /><column x="1068" y="120" width="86" height="220" class="green" /><column x="1172" y="180" width="86" height="160" class="green" /><column x="1276" y="235" width="86" height="105" class="green" /><column x="1380" y="285" width="86" height="55" class="green" /><text x="860" y="412" hl="dc2">More service in the early years</text><text class="ax" x="860" y="470">Then more expense in the early years</text></g>
--- @alt
# What if there is __@ti3 a second commission__?
timeline 0..6 pad=0
- @g1 year gray 0..3 First commission
- @g2 year green 3..6 Second commission
big @g1 The first one covers only __@g1b three years__
text @g3 $36,000 ÷ 3 is __@g3b $12,000 a year__, and not $6,000
--- @sfy
# How long do __@ti2 real companies__ use?
logo salesforce | @ay adp
table The cost | Years
- @sfa Salesforce: the commission for a new customer | __@sfb Four__
- @sfc Salesforce: the commission for a renewal | __@sfd Two__
- @ay ADP: winning a client, and bringing it on | __@ayb* Three to eight__
text @ay2 That is how long ADP __@ay3 expects a client to stay__
small Their Form 10-Ks for fiscal 2026
```

So [cal] the commission and the setup are [calb] $96,000 of assets. How many years does it take to turn them into an expense? [y1] The contract is for three. [y2] But Bear expects the customer to [ti1] renew for three more. [y3] When it does, Bear will pay [y3b] no new commission, and it won't need a new setup. [y4] So what it spent this year helps for [y4b] all six years. [cal2] Divide the $96,000 by [cal2b] six, [cal3] and the expense is [cal3b] $16,000 a year. [ev] Why the same amount every year? Because [ti4] the expense follows the service, and this customer gets [ev2] the same service every year. [dc] If it got [dc2] more in the early years, more of the expense would go there, too. [alt] The exam can also change one fact. What if Bear pays [ti3] the same commission again on the renewal? [g1] Then the first one covers only [g1b] the first three years, [g2] and the second one covers the next three. [g3] So the commission alone would cost [g3b] $12,000 a year, and not $6,000. [sfy] What do [ti2] real companies use? [sfa] Salesforce spreads the commission for a new customer over [sfb] four years, [sfc] and one for a renewal over [sfd] two. [ay] {ADP|A D P} uses [ayb] three to eight years, for winning a client and for bringing it on, [ay2] because that's how long it [ay3] expects a client to stay.

## Year 1 in the books (books)

```screen
# When Bear Co. __@ti1 spends the money__
journal Early in Year 1
- @e1 Dr __@e1b Contract acquisition costs__ | 36,000
- @e2 Dr __@e2b Contract fulfillment costs__ | 60,000
- @e3 Dr __@e3b Selling expense__ | 12,000
- @e4 Cr __@e4b Cash__ | 108,000
--- @am
# At the end of the year, __@ti2* one sixth__
journal December 31, Year 1
- @m1 Dr __@m1b Commission expense__ | 6,000
- @m2 Dr __@m2b Setup expense__ | 10,000
- @m3 Cr __@m3b Contract acquisition costs__ | 6,000
- @m4 Cr __@m4b Contract fulfillment costs__ | 10,000
--- @wh
# Where did __@ti3 the $108,000__ go?
stack max=108 After Year 1
- @w1 green 28 __@w1b $28,000__ ;; Income statement
- @w2 (hatch) 80 __@w2b $80,000__ ;; Balance sheet
note @w3 The $28,000 ;; The bid, $12,000, and __@w4 one year of the assets__, $16,000.
--- @dn
# The asset goes down __@ti4 by $16,000 a year__
columns h=430 $
- @dn Start | 96000
- @dn1 Year 1 | ((@dn1b 80000))
- @dn2 Year 2 | ((@dn2b 64000))
- @dn3 Year 3 | 48000
- @dn3+0.4 Year 4 | 32000
- @dn3+0.8 Year 5 | 16000
- @dn4 Year 6 | ((@dn4b=black 0))
--- @vs
# These costs are not __@ti5=yellow a contract asset__
buckets h=200
- @v1 ![builder] A contract asset
  - @v1b Work done, and __@v1c not billed yet__
  - @v1d It turns __@v1e* into cash__
- @v2 ![receipts] The costs of a contract
  - @v2b Money that is __@v2c already spent__
  - @v2d It turns __@v2e=yellow into an expense__
```

Let's put Year 1 in the books. First, [ti1] Bear spends the money. [e1] Debit [e1b] contract acquisition costs for the commission. [e2] Debit [e2b] contract fulfillment costs for the setup. Those are both assets. [e3] The bid goes straight to [e3b] an expense, [e4] and [e4b] the cash goes out. [am] The customer gets the same service all six years, so at the end of the year, [ti2] one sixth of each asset becomes an expense. [m1] That's [m1b] $6,000 of the commission, [m2] and [m2b] $10,000 of the setup. The credits go straight to [m3] [m3b] the two [m4] [m4b] assets. [wh] So after one year, where did [ti3] the $108,000 go? [w1] [w1b] $28,000 is on the income statement. [w3] That's the $12,000 bid, and [w4] one year of the assets. [w2] The other [w2b] $80,000 is still on the balance sheet. [dn] And from there, the asset goes down [ti4] by $16,000 a year. [dn1] It's [dn1b] $80,000 after Year 1, [dn2] [dn2b] $64,000 after Year 2, [dn3] and at the end of Year 6, there's [dn4] [dn4b] nothing left. [vs] And don't mix up the names. These costs aren't [ti5] a contract asset. [v1] That's [v1b] work you've done, [v1c] but can't bill for yet, [v1d] so it turns [v1e] into cash. [v2] These costs are [v2b] money that you've [v2c] already spent, [v2d] so they turn [v2e] into an expense.

## Three ways to get it wrong (wrong)

```screen
# Year 1's expense, and __@ti1 three mistakes__
columns h=430 $
- @r1 As it should be | ((@r1b 28000))
- @r2 Expense it all | ((@r2b=black 108000))
- @r3 Use three years | ((@r3b=black 44000))
- @r4 Keep the bid | ((@r4b=black 18000))
--- @fx
# What each one does to __@ti2 Year 1's profit__
table The mistake | Expense | Profit is
- @f1 Expense all $108,000 | $108,000 | __@f1b=yellow $80,000 too low__
- @f2 Forget the renewal, $32,000 + $12,000 | 44,000 | __@f2b=yellow $16,000 too low__
- @f3 Make the bid an asset, $108,000 ÷ 6 | 18,000 | __@f3b=yellow $10,000 too high__
text @f4 And each one makes __@f4b=yellow the later years wrong__, too
```

There are [ti1] three easy ways to get this wrong. [r1] Year 1's expense should be [r1b] $28,000. [r2] Say that somebody expenses the whole [r2b] $108,000. [r3] Somebody else remembers the assets, but uses three years. That's $32,000, and with the bid, [r3b] $44,000. [r4] And a third person makes the bid an asset, too, and gets [r4b] $18,000. [fx] So what happens to [ti2] the profit? [f1] The first one makes it [f1b] $80,000 too low. [f2] The second makes it [f2b] $16,000 too low. [f3] And the third makes it [f3b] $10,000 too high. [f4] And each one makes [f4b] the later years wrong, too.

## One shortcut (shortcut)

```screen
# If it lasts __@ti1* a year or less__, you may expense it
[left 38]
image calendar 1:1 w=440
[right]
big @k0 Only for __@k0b the cost of winning__ a contract
list plain
- @k1 A small customer signs for __@k1b 12 months__
- @k2 The commission is __@k2b $900__
- @k3 No renewal expected: __@k3b* expense all $900 now__
--- @j1
# Now the customer will __@ti2 probably renew__
timeline 0..5 pad=0
- @j2 year gray 0..1 12 months
- @j3 year green 1..5 Four renewals, no new commission
big @j4 The $900 covers __@j4b five years__
text @j5 So the shortcut __@j5b=yellow does not work__, and $900 is an asset
text @j6 Look at how long __@j6b* the asset__ lasts, not the contract
```

There's one shortcut, and it's only for [k0] [k0b] the costs of winning a contract, not for the setup. If the asset would last [ti1] a year or less, you may record the whole expense right away. [k1] Say that a small customer signs up for [k1b] 12 months, [k2] and Bear pays a [k2b] $900 commission. [k3] If it doesn't expect a renewal, it may [k3b] expense all $900 now. [j1] But what if this customer will [ti2] probably renew? [j2] The contract is still for 12 months. [j3] But Bear expects four renewals, with no new commission. [j4] So the $900 covers [j4b] five years, [j5] and the shortcut [j5b] doesn't work. The $900 is an asset. [j6] Look at how long [j6b] the asset lasts, and not how long the contract is.

## When the customer is in trouble (impair)

```screen
# Two years later, the customer __@ti1=yellow cuts its staff__
[left 40]
image empty-desks 1:1 w=500
[right]
big @i0 Fewer people to pay
list plain
- @i01 So __@i01b less work__ for Bear Co.
- @i02 And __@i02b less money__ from the customer
- @i03 Can Bear Co. still __@i03b=yellow recover the asset__?
--- @i1
# What is left __@ti3 to cover the asset__?
table December 31, Year 2 |
- @i1 Bear Co. still expects to collect | ((@i1b $200,000))
- @i2 The cost to do that work | ((@i2b=black (160,000)))
- @i3 (total) Left to cover the asset | ((@i3b $40,000))
- @i4 The asset in the books | ((@i4b=black $64,000))
- @i5 (double) Impairment loss | ((@i5b $24,000))
--- @en
# Write it down, and __@ti2=yellow never back up__
journal December 31, Year 2
- @n1 Dr __@n1b Impairment loss__ | 24,000
- @n2 Cr __@n2b Contract costs__ | 24,000
text @n3 $40,000 is left for __@n3b four more years__: __@n4* $10,000 a year__
```

Now go to the end of Year 2. The big customer is in trouble, and it [ti1] cuts its staff. [i0] There are fewer people to pay, [i01] so there's [i01b] less work for Bear, [i02] and [i02b] less money coming in. [i03] Can Bear still [i03b] recover the asset? [i1] It expects to collect another [i1b] $200,000 from this customer. [i2] But doing that work will cost [i2b] $160,000. [i3] So only [i3b] $40,000 is left [ti3] to cover the asset. [i4] The books still say [i4b] $64,000. [i5] The difference is an impairment loss of [i5b] $24,000. [en] In the books, [n1] debit [n1b] the loss, [n2] and credit [n2b] the contract costs. And what if the customer hires everybody back next year? Under U.S. GAAP, you [ti2] never write the asset back up. [n3] The $40,000 that's left goes over [n3b] the last four years, [n4] $10,000 a year.

## The whole thing on one screen (recap)

```screen
# Costs of a contract
recap
- @r1 :file-x: You would have it even if you lost | @r1b __@z1=yellow* An expense now__
- @r2 :handshake: Only because you won | @r2b __@z2* An asset__
- @r3 :settings: Getting ready to do the work | @r3b __@z3* All three tests__
- @r4 :calendar-days: How many years | @r4b __@z4* Count expected renewals__
- @r5 :timer: A year or less | @r5b You __@z5* may__ expense it now
- @r6 :trending-down: More than you can recover | @r6b __@z6* A loss__, never reversed
```

Here's the whole thing. [r1] If you'd have the cost even if you lost, [r1b] it's [z1] an expense now. [r2] If you have it only because you won, [r2b] it's [z2] an asset. [r3] For the cost of getting ready, [r3b] check the other standards, and then [z3] all three tests. [r4] For the number of years, [r4b] [z4] count the renewals that you expect. [r5] If a cost of winning lasts a year or less, [r5b] you [z5] may expense it now. [r6] And if the asset is more than you can recover, [r6b] record [z6] a loss, and don't reverse it.

## Where to go next (outro)

[links] So the next time a salesperson celebrates a big win, you'll know that the commission may be on its way to the balance sheet. [next] In the next video, we'll walk into a warehouse full of bikes, and work out which ones have been sold, and who gets to record the sale. [date] Before you go, put today's rule in your own words.
