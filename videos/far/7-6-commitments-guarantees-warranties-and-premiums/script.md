---
number: 7.6
title: Commitments, guarantees, // warranties, and premiums
subtitle: Four promises, and which ones are liabilities
bear: star
voice: Rob
spoken: shine
links: Commitments and Warranties: the chapter, practice questions, and a simulation
---

## Promises that cost money later (hook)

```screen
# Some promises __@ti1 cost money later__
cards h=200
- @a1 ![contract] Commitment ;; To __@a1b buy something__
- @a2 ![stand-ready] Guarantee ;; To __@a2b pay another // company's loan__
- @a3 ![kettle-repair] Warranty ;; To __@a3b fix what it sold__
- @a4 ![free-mug] Premium ;; To __@a4b send a gift__
--- @q1
# Which are __@q1b* liabilities today__, and __@q2* for how much__?
buckets h=200
- @fo ![smallcar] {ford}
  - @f1 Repairs and recalls to come: // __@f2 $17 billion__
  - @f3 __@f3b* On the balance sheet__
- @so ![plane] {southwest-airlines}
  - @s1 Boeing planes to come: // __@s2 $15 billion__
  - @s3 __@s3b=yellow* In a note__
small At December 31, 2025, rounded, from each company's Form 10-K for 2025
--- @why
# Ask what has __@ti3* already happened__
table | Already happened | Still to come
- @h1 {ford} | __@h1b The cars are sold__ | The repairs
- @h2 {southwest-airlines} | An order is signed | __@h2b The planes, and the bill for them__
text @rul A liability needs __@rul2* a past event__, and not only a plan to pay
```

Companies make promises that will [ti1] cost them money later. [a1] A commitment is a promise to [a1b] buy something. [a2] A guarantee is a promise to [a2b] pay another company's loan if it doesn't. [a3] A warranty is a promise to [a3b] fix what it sold. [a4] And a premium is a promise to [a4b] send a gift. [q1] For each one, is it [q1b] a liability today, and [q2] for how much? Here are two big ones, from the end of 2025. [fo] [f1] Ford expected to spend about [f2] $17 billion on warranty repairs and recalls. [f3] That was [f3b] on its balance sheet. [so] [s1] Southwest had firm orders for about [s2] $15 billion of Boeing planes. [s3] That was [s3b] in a note. [why] To see why, ask what has [ti3] already happened. [h1] Ford has [h1b] sold the cars, so it owes the repairs. [h2] Southwest's planes [h2b] haven't come yet, so it doesn't owe the money for them yet. [rul] A liability needs [rul2] a past event. [title] In this video, we'll see [commit] a promise to buy, [drop] what happens when the price falls, [gas] and a contract that you pay for either way. Then come [guarantee maximum] guarantees, [warranty change] warranties, [gifts] and gifts and rebates. Last, we'll see [all] where each one lands.

## A promise to buy (commit)

```screen
# Polar Co. __@ti1 orders a machine__
[left 40]
image kettle-line 1:1 w=500
[right]
big @po It makes __@po2 kettles__, and it sells __@po3 tea__
list plain
- @p1 The machine: __@p1b $800,000__
- @p2 Paid at signing: __@p2b $100,000__
- @p3 Delivery: __@p3b June, Year 2__
--- @tim
# On December 31, the machine __@ti2 has not come__
timeline pad=0 0..9
- @tim year green 0..3 Year 1
- @tim year gray 3..9 Year 2
- @tim 1.4 w=320 December 1 ;; The contract is signed
- @d3 3 ^ __@d3b December 31__
- @jun 7.5 w=360 June ;; The machine comes
buckets
- @no Liability for the rest
  - @no __@no2=yellow* None__
- @nt The note: what is __@nt1 still to be paid__
  - @nt2 ((@nt2b $700,000))
- @dep The $100,000 already paid
  - @dep __@dep2 An asset__
--- @sw
# A note says __@ti3 how much, and when__
logo southwest-airlines
columns h=360 bare lines=2
- @y1 2026 // $4.2 billion | 4.2
- @y2 2027 // $2.7 billion | 2.7
- @y3 2028 // $2.7 billion | 2.7
- @y4 2029 // $2.5 billion | 2.5
- @y5 2030 // $1.5 billion | 1.5
- @y6 2031 // $1.2 billion | 1.2
small Firm orders with Boeing at December 31, 2025, from Southwest Airlines's Form 10-K for 2025
```

[po] Let's follow one company. Polar Co. makes [po2] kettles, and it sells [po3] tea. In December of Year 1, [ti1] it orders a machine [p1] for [p1b] $800,000. [p2] It pays [p2b] $100,000 when it signs, [p3] and the machine will come [p3b] in June. [tim] Now look at [d3] [d3b] December 31. The machine [ti2] hasn't come, so Polar doesn't owe the rest of the price yet. [no] That means [no2] no liability. [jun] But a lot of money goes out next year, [nt] so a note tells readers about it. It gives what's [nt1] still to be paid, [nt2] [nt2b] $700,000. [dep] The $100,000 is on the books already, as [dep2] an asset. [sw] Southwest's note shows [ti3] how much, and when: [y1] about $4 billion in 2026, [y2] then less than $3 billion a year [y3] [y4] for three years, [y5] and even less [y6] after that.

## When the price falls first (drop)

```screen
# This order is firm, and __@ti1 the price has dropped__
[left 40]
image copper-rolls 1:1 w=480
[right]
table @c0 Copper for the kettles | Amount
- @c1 The price to pay in March | ((@c1b=black $60,000))
- @c2 Its worth on December 31 | ((@c2b $52,000))
text @c3 Polar Co. __@c3b=yellow cannot cancel__, and __@c3d no firm sale__ // will make up the difference
--- @los
# The $8,000 loss __@ti2* has already happened__
journal December 31, Year 1
- @dr Dr __@dr2 Estimated loss on purchase commitment__ | 8,000
- @cr Cr __@cr2 Estimated liability on purchase commitment__ | 8,000
text @bef Before __@bef2 any copper arrives__
--- @mar
# In March, the copper __@ti4 comes in at $52,000__
journal March, Year 2
- @in Dr __@in2 Inventory__ | 52,000
- @cl Dr __@cl2 Estimated liability on purchase commitment__ | 8,000
- @ca Cr Cash | __@ca2 60,000__
--- @wha
# Change one fact, __@ti3 and ask again__
table What if | Loss in Year 1
- @w1 The price __@w1b goes up__ to $66,000 | @w1c __@w1d=yellow* No gain__, and no entry
- @w2 Firm sales __@w2b cover half__ of the copper | @w2c ((@w2d $4,000))
- @w3 Polar Co. __@w3b can cancel__ for free | @w3c __@w3d=yellow None__
```

[c0] There's one exception, a promise to buy that does go on the books. Polar also orders copper, [c1] and it has to pay [c1b] $60,000 for it in March. [c2] By December 31, [ti1] the price has dropped, and that copper is worth only [c2b] $52,000. [c3] Polar [c3b] can't cancel, and it has [c3d] no firm sales that would make up the difference. [los] So the past event is here: [ti2] the price fell, and Polar can't get out. [dr] Debit [dr2] a loss of $8,000 now, [cr] and credit [cr2] a liability, [bef] before [bef2] any copper arrives. [mar] [in] In March, it goes into [in2] inventory at [ti4] $52,000, not $60,000. [cl] The other $8,000 [cl2] clears the liability, [ca] and the [ca2] $60,000 of cash goes out. [wha] Now change one fact, [ti3] and ask again. [w1] What if the price [w1b] goes up? [w1c] Then there's [w1d] no gain. Only losses are recorded early. [w2] What if firm sales contracts [w2b] cover half of the copper? [w2c] That half is protected, so the loss is [w2d] $4,000. [w3] And if Polar [w3b] can cancel for free, [w3c] there's [w3d] no loss at all.

## Pay for it either way (gas)

```screen
# Polar Co. pays __@ti1 for gas it may not use__
[left 40]
image pipeline 1:1 w=480
[right]
big @g0 A __@g0b* take-or-pay__ contract for gas
list plain
- @g1 A supplier builds a pipeline to the factory
- @g2 Polar Co. pays __@g2b $50,000 a year__, for 10 years
- @g3 Even if it uses __@g3b no gas at all__
--- @thr
# An __@ti2* unconditional purchase obligation__
cards h=200
- @t1 ![locked-files] __@t1b Noncancelable__ ;; Or very costly to cancel
- @t2 ![bank] __@t2b Helped the supplier // finance the pipeline__
- @t3 ![calendar] __@t3b More than // one year left__
--- @nog
# The note counts __@ti3 only what is fixed__
doc Note: gas supply contract ;; December 31, Year 1, with 9 years left
- @n1 Fixed payments left: __@n1c 9 × $50,000__ | ((@n1b $450,000))
- @n2 In __@n2b each of the next five years__ | $50,000
- @n3 Gas __@n3b bought in Year 1__ | __@n3c $64,000__
text @n4 The company expects to buy more, but it __@n4b=yellow* does not have to__
```

Some commitments get a longer note. [g0] Polar signs what's called [g0b] a take-or-pay contract. [g1] A supplier builds a gas pipeline to Polar's factory, [g2] and Polar will pay at least [g2b] $50,000 a year for 10 years, [ti1] [g3] even if it uses [g3b] no gas at all. [thr] The rules call this [ti2] an unconditional purchase obligation, when three things are true. [t1] It's [t1b] noncancelable, or it would cost a lot to cancel. [t2] It was made to [t2b] help the supplier finance the pipeline. [t3] And it has [t3b] more than one year left. [nog] It still isn't a liability. But the note gives [n1] the fixed payments that are left. One year is over, so that's [n1c] nine times $50,000, or [n1b] $450,000. [n2] It gives [n2b] each of the next five years, [n3] and what Polar [n3b] bought this year. That was [n3c] $64,000, and Polar expects to buy that much again. [n4] But it [n4b] doesn't have to, so [ti3] only the fixed part counts.

## Standing ready to pay (guarantee)

```screen
# A guarantee is __@ti1* two promises__
[left 42]
image stand-ready 1:1 w=520
[right]
big @b1 Polar Co. __@b1c guarantees__ a supplier's // __@b1b $600,000__ bank loan, for 3 years
list numbers
- @b2 Stand ready to pay, __@b2b* from day one__
- @b3 Pay, __@b3b* only if the supplier does not__
--- @boo
# Standing ready __@ti2 goes on the books__
journal January 1, Year 1
- @e1 Dr Cash | 18,000
- @e2 Cr __@e2b Guarantee liability__ | 18,000
list plain
- @e3 Record it at __@e3b* fair value__: here, __@e3c the fee__
- @e4 The chance of having to pay is separate, // under __@e4b the credit loss rules__
--- @fad
# Each year, __@ti3 Polar Co. is released__ from some of the risk
columns h=380 $ bare
- @k0 Day one // $18,000 | 18000
- @k1 Year 1 // $12,000 | 12000
- @k2 Year 2 // $6,000 | 6000
- @k3 Year 3 // $0 | 0
text @k4 Income: __@k4b $6,000 a year__
```

Next, guarantees. [b1] A supplier borrows [b1b] $600,000 for three years, and Polar [b1c] tells the bank that it'll pay if the supplier doesn't. That's really [ti1] two promises. [b2] One is to stand ready to pay, and that starts [b2b] on day one. [b3] The other is to actually pay, [b3b] only if the supplier doesn't. [boo] The first one [ti2] goes on the books right away, even if nobody expects Polar to pay. [e3] Record it at [e3b] fair value. The supplier isn't related to Polar, and it paid a normal fee of $18,000, so [e3c] the fee is the fair value. [e1] Debit cash, [e2] and credit [e2b] a guarantee liability. [e4] The chance of having to pay is separate. This is a loan, so it goes under [e4b] the credit loss rules. [fad] [k0] Then time passes. [k1] Every year, [ti3] Polar is released from some of the risk, [k2] so the liability goes down, [k3] until it's gone. [k4] And [k4b] $6,000 a year goes to income.

## The number in the note (maximum)

```screen
# The note gives __@ti1* the most it could pay__
doc Note: guarantee of a supplier's loan ;; December 31, Year 1
- @m1 Maximum payment | ((@m1b $600,000))
- @m2 Collateral, __@m2c listed on its own line__ | __@m2b $150,000__
- @m3 Liability on the books | __@m3b $12,000__
- @m4 Chance of having to pay | __@m4b Remote__
text @m5 Disclose it __@m5b* even if the chance is remote__
--- @fg
# For Ford, the two numbers __@ti2 are far apart__
logo ford
stack max=5400
- @x1 gray 5400 __@x1b $5.4 billion__ ;; The most it could have to pay on its guarantees
stack max=5400
- @x2 green 92 __@x2b $92 million__ ;; On its books for guarantees and limited indemnities
small Ford's Form 10-K for 2025, amounts at December 31, 2025
--- @fee
# What if there is __@ti3 no fee__?
table A guarantee for | On the balance sheet | Note?
- @v1 An unrelated company, for a fee | The fee | Yes
- @v2 An unrelated company, __@v2b for nothing__ | @v2c __@v2d The fee it would charge__ | Yes
- @v3 Its __@v3b parent, subsidiary, or // common-control affiliate__ | @v3c __@v3d=yellow* Nothing__ ;; Standalone statements | @v3e __@v3f* Yes__
text @v4 For nothing: __@v4b debit an expense__, because no cash came in
```

The note gives a different number: [ti1] the most that Polar could ever have to pay. [m1] That's the whole [m1b] $600,000. [m2] Say that the supplier pledged [m2b] $150,000 of equipment to Polar. Don't subtract it. It gets [m2c] its own line. [m3] The note also gives [m3b] the liability on the books. [m4] And the chance of paying is [m4b] remote. [m5] Most remote losses need no note, but a guarantee gets one [m5b] anyway. [fg] For Ford, the two numbers [ti2] are far apart. [x1] The most it could have to pay was [x1b] $5.4 billion. [x2] On its books, it had [x2b] $92 million, which covers guarantees and limited indemnities. [fee] What if there's [ti3] no fee? [v1] We've seen a guarantee with one. [v2] If Polar guarantees an unrelated company's loan [v2b] for nothing, [v2c] it estimates [v2d] the fee it would've charged. [v4] Then it [v4b] debits an expense, because no cash came in. [v3] And if the loan is its [v3b] parent's, its subsidiary's, or a company under common control, [v3c] it records [v3d] nothing in standalone statements, and intercompany guarantees are eliminated in consolidation. [v3e] In standalone statements, it [v3f] still writes the note.

## The kettles that will break (warranty)

```screen
# __@ti1 Assurance or service__ warranty?
buckets h=200
- @k1 ![kettle-repair] It comes with the kettle
  - @k2 __@k2b* Assurance-type__
  - @k3 An expense, __@k3b* when the kettle is sold__
- @k4 ![card] Bought separately, or adds service
  - @k5 __@k5b* Service-type__
  - @k6 Revenue, __@k6b* over the years it covers__
--- @cnt
# Count the repairs __@ti2 before they happen__
eq @w1 10,000 kettles sold | @w2 × 4% will break | @w3 **= 400 repairs**
eq @w4 400 × $25 each | @w5 = ((@w5b **$10,000**))
journal Year 1
- @w6 Dr __@w6b Warranty expense__ | 10,000
- @w7 Cr __@w7b Warranty liability__ | 10,000
--- @tac
# A repair __@ti3=yellow* is not a new expense__
tacct Warranty liability
- @l1 right Year 1 sales | 10,000
- @l2 left Year 1 repairs | __@l2b 3,000__
- @l3 right (total) End of Year 1 | ((@l3b=black 7,000))
- @l4 right Year 2 sales | __@l4b 12,000__
- @l5 left Year 2 repairs | __@l5b 9,000__
- @l6 right (total) End of Year 2 | ((@l6b 10,000))
text @l7 Year 2's expense: __@l7b* $12,000__, not the $9,000 it spent
```

Third, warranties, and there are two kinds: [ti1] assurance or service. [k1] If it comes with the kettle, and only promises that the kettle works, [k2] it's [k2b] an assurance-type warranty. [k3] The cost is an expense [k3b] when the kettle is sold. [k4] If the customer buys it separately, or it adds an extra service, [k5] it's [k5b] a service-type warranty. [k6] That's revenue, and Polar earns it [k6b] over the years it covers. [cnt] Polar's comes with the kettle, so it counts the repairs [ti2] before they happen. [w1] In Year 1, it sells 10,000 kettles. [w2] About 4% will break, [w3] so that's 400 repairs, [w4] at $25 each, [w5] or [w5b] $10,000. [w6] Debit [w6b] warranty expense, [w7] and credit [w7b] a liability. [tac] [l1] That opens the account. [l2] In Year 1, Polar spends [l2b] $3,000 on repairs. That [ti3] isn't a new expense. It comes out of the liability, [l3] and leaves [l3b] $7,000. [l4] In Year 2, it sells 12,000 kettles, and the same math adds [l4b] $12,000. [l5] Repairs take out [l5b] $9,000, on old kettles and new ones, [l6] and that leaves [l6b] $10,000. [l7] So Year 2's expense is [l7b] $12,000, whatever it spent.

## When the estimate was wrong (change)

```screen
# Year 1's kettles __@ti1 break more than expected__
[left 40]
image kettle-pile 1:1 w=480
[right]
big @r1 They will need __@r1b $3,000 more__ // than Polar Co. has left for them
list plain
- @r5 __@r5b* A change in estimate__, not an error
- @r4 __@r4b=yellow* Do not restate__ Year 1
--- @adj
# The extra cost __@ti3 goes in Year 2__
journal December 31, Year 2
- @r2 Dr __@r2b Warranty expense__ | 3,000
- @r3 Cr __@r3b Warranty liability__ | 3,000
table | Before | After
- @r6 Year 2 expense | $12,000 | __@r6b* $15,000__
- @r7 Liability at year-end | $10,000 | __@r7b* $13,000__
--- @fb
# Ford's older cars __@ti2 cost more, too__
logo ford
bridge h=400 $
- @j1 (start) Start | 14.0
- @j2 Paid | -5.7
- @j3 New sales | +6.7
- @j4 Older cars | +2.3
- @j5 Other | -0.1
- @j6 (total) End | 17.2
text @j7 The older cars get __@j7b* a line of their own__
small Ford's warranty liability in 2025, in billions of dollars, from its Form 10-K for 2025
```

An estimate can be wrong. [r1] Say that at the end of Year 2, the kettles from Year 1 [ti1] are breaking more than expected, and they'll need [r1b] $3,000 more than Polar has left for them. [r5] That's [r5b] a change in estimate, not an error, [r4] so Polar [r4b] doesn't go back and change Year 1. [adj] The extra cost [ti3] goes in Year 2. [r2] Debit [r2b] warranty expense, [r3] and credit [r3b] the liability. [r6] Now the year's expense is [r6b] $15,000, [r7] and the liability is [r7b] $13,000. [fb] That's what Ford did in 2025. [j1] It started with $14 billion. [j2] It paid almost 6, [j3] and it added almost 7 for the cars it sold that year. [j4] Then it added more than 2 billion, because [ti2] older cars were costing more than it expected. [j5] [j6] It ended at about 17 billion. [j7] In the note, the older cars get [j7b] a line of their own, so you can see that the estimate changed.

## Gifts and cash back (gifts)

```screen
# Count the mugs, __@ti1=yellow* not the labels__
[left 36]
image free-mug 1:1 w=440
[right]
text @f1 One free mug for __@f1b 4 tea labels__
eq @f2 50,000 labels × __@f2b 40%__ | @f3 = 20,000
eq @f4 20,000 ÷ 4 labels | @f5 = 5,000 mugs
eq @f6 5,000 × $3 each | @f7 = ((@f7b **$15,000**))
--- @owe
# Some of the mugs are __@ti2 still owed__
stack max=15 Premium expense in Year 1: __@o0 $15,000__
- @o1 gray 9 __@o1b $9,000__ ;; 3,000 mugs, already sent
- @o2 green 6 __@o2b $6,000__ ;; 2,000 mugs, still owed
journal December 31, Year 1
- @o3 Dr __@o3b Premium expense__ | 6,000
- @o4 Cr __@o4b Estimated premium liability__ | 6,000
--- @mat
# Some questions __@ti3 defer revenue__ instead
[left 38]
image gift 1:1 w=440
[right]
list plain
- @z1 The mug can be __@z1b part of what // the customer paid for__
- @z2 Then some of the price waits // __@z2b until the mug is sent__
- @z3 Use __@z3b* the method in the question__
--- @reb
# Cash back __@ti4* lowers revenue__
statement Polar Co. ;; Kettle sales, Year 1 |
- @i1 10,000 kettles at $40 | $400,000
- @i2 __@i2b Rebates expected__: 3,000 × $10 | (30,000)
- @i3 (double) Sales revenue | __@i3b $370,000__
list plain
- @i4 Already paid: __@i4b 2,000 rebates__, or $20,000
- @i5 __@i5b* A refund liability__ for the last __@i5c $10,000__
```

Last, the gift. [f1] Polar sends a mug to anyone who mails in [f1b] four labels from its tea. [f2] In Year 1, it sells 50,000 packs, with a label on each, and it expects to get [f2b] 40% of them back. [f3] That's 20,000 labels, [ti1] but it isn't 20,000 mugs. [f4] It takes four labels to get one, [f5] so it's 5,000 mugs, [f6] at $3 each. [f7] The cost is [f7b] $15,000, [owe] and [o0] all of it belongs in Year 1, with the sales. [o1] By December 31, [o1b] $9,000 of mugs have gone out, and that's expensed already. [o2] The other [o2b] $6,000 is [ti2] still owed. [o3] So debit [o3b] premium expense, [o4] and credit [o4b] a liability. [mat] Some questions [ti3] defer revenue instead. [z1] The mug is [z1b] part of what the customer paid for, [z2] so some of the price waits [z2b] until it's sent. [z3] Use [z3b] the method in the question. [reb] And what if Polar gives back cash? [i1] Say that it sells its kettles for $40, with a $10 rebate by mail. [i2] It [i2b] expects 3,000 customers to ask for it. [ti4] That lowers revenue. It isn't an expense, because it's part of the price going back. [i3] So revenue is [i3b] $370,000. [i4] Polar has paid [i4b] 2,000 of them, [i5] and [i5b] a refund liability holds the last [i5c] $10,000.

## Where each one lands (all)

```screen
# Polar Co. at the end of Year 1, __@ti1 before the rebates__
table | Balance sheet: liability | Income statement
- @s1 Copper order | __@s1b $8,000__ | @s1c Loss of $8,000
- @s2 Guarantee | __@s2b $12,000__ | @s2c Income of $6,000
- @s3 Warranty | __@s3b $7,000__ | @s3c Expense of $10,000
- @s4 Mugs | __@s4b $6,000__ | @s4c Expense of $15,000
--- @lef
# The liability is only __@ti3* what is left__
stack max=15 Warranty expense: $10,000
- @g1 gray 3 __@g1b $3,000__ ;; Repaired
- @g2 green 7 __@g2b $7,000__ ;; Liability
stack max=15 Premium expense: $15,000
- @g3 gray 9 __@g3b $9,000__ ;; Sent
- @g4 green 6 __@g4b $6,000__ ;; Liability
--- @nts
# The biggest numbers are __@ti2 in the notes__
cards h=200
- @u1 ![factory-machine] The machine ;; __@u1b $700,000__ still to pay
- @u2 ![pipeline] The gas ;; __@u2b $450,000__ of fixed payments
- @u3 ![stand-ready] The guarantee ;; __@u3b $600,000__ at the most
```

Put it all together. [ti1] Leave out the rebates, and here's Polar at the end of Year 1. [s1] The copper is a liability of [s1b] $8,000, [s1c] and a loss. [s2] The guarantee is [s2b] $12,000, [s2c] with $6,000 earned. [s3] For the warranty, it's [s3b] $7,000 on the balance sheet, [s3c] but $10,000 of expense. [s4] And for the mugs, [s4b] $6,000, [s4c] but $15,000 of expense. [lef] Why are those two different? The expense is the whole year's cost. The liability is only [ti3] what's left, [g1] [g2] after [g1b] the repairs that Polar has [g2b] already made, [g3] [g4] and [g3b] the mugs that it has [g4b] already sent. [nts] The biggest numbers are [ti2] in the notes: [u1] [u1b] $700,000 for the machine, [u2] [u2b] $450,000 for the gas, [u3] and [u3b] $600,000 for the guarantee.

## The whole thing on one screen (recap)

```screen
# Has the event happened yet?
recap
- @r1 :file-signature: A promise to buy | __@r1b* A note__, for what is left to pay
- @r2 :trending-down: A firm order, and the price falls | __@r2b* A loss now__
- @r3 :handshake: A guarantee | __@r3b* Fair value__, and the maximum in a note
- @r4 :wrench: A warranty | __@r4b* An expense at the sale__
- @r5 :gift: A free gift | __@r5b* An expense__ for each mug, // not each label
- @r6 :banknote: Cash back | __@r6b* Less revenue__
```

Here it is on one screen. [r1] A promise to buy gets [r1b] a note, for what's left to pay. [r2] If the order is firm and the price falls, record [r2b] a loss now. [r3] A guarantee goes on the books at [r3b] fair value, with the maximum in a note. [r4] A warranty is [r4b] an expense at the sale, and repairs only lower the liability. [r5] A free gift is [r5b] an expense too, once you've divided by the labels. [r6] And cash back means [r6b] less revenue.

## Where to go next (outro)

So when a company makes a promise, ask what has already happened, and record that much. [links] The full chapter is free on cpabear.com, along with practice questions and a simulation. [next] In the next video, we'll read a stack of contracts and board minutes, and decide what goes on the balance sheet and what goes in the notes. [date] See you there.
