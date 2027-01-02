---
number: 2.13
title: Find a missing cash flow
subtitle: Four steps, and a T account with a gap
bear: crystal-ball
voice: Boyd
spoken: shine
strip: Equipment | Taxes | Dividends | Debt
links: Statement of Cash Flows: the chapter, practice questions, and simulations
---

## The number that is not given (hook)

```screen
# The number you need is __@ti1 the one that is missing__
[left 42]
image jam-gap 1:1 w=500
[right]
big One account
list
- (v@a1) @a1 The balance __@a1b at the start__
- (v@a2) @a2 The balance __@a2b at the end__
- (x@a3) @a3 The __@a3b=yellow* cash__ in between
--- @ub
# What did Ulta Beauty pay for __@ti2 stores and equipment__?
logo ulta-beauty
table Fiscal 2024 | Amount
- @u1 On its balance sheet at the start | ((@u1b=black $1,182 million))
- @u2 At the end | ((@u2b=black $1,239 million))
- @u3 (total) The change | ((@u3b=black $57 million))
- @u4 __@u4b What it paid__ | ?
small Ulta Beauty, Inc.'s Form 10-K for fiscal 2024. Property and equipment, net.
```

Many cash flow questions give you everything except the cash. [a1] You get an account's balance [a1b] at the start of the year, [a2] and its balance [a2b] at the end. [a3] And the [a3b] cash that you need is [ti1] the one number that's missing. But you can work it out. [ub] Take Ulta Beauty, and [ti2] what it spent on its stores and equipment in fiscal 2024. [u1] Its books had them at [u1b] $1,182 million, [u2] and a year later, at [u2b] $1,239 million. [u3] That's just [u3b] $57 million more. [u4] But [u4b] what it paid was a lot more, and by the end, we'll know it to the thousand. [title] In this video, we'll learn [steps] four steps, and use them on [equip] equipment, [tax] income taxes, [divs] dividends, and [debt] debt. Then we'll [around] turn the question around, and check the method on [ulta] Ulta Beauty and [coke] Coca-Cola.

## The same four steps (steps)

```screen
# A T account __@ti1 has to balance__
[left 38]
image scale 1:1 w=460
[right]
big @e1 The start + __@e1b what came in__
big @e2 = __@e2b what went out__ + the end
text @e3 Four amounts, so three of them // __@e3b* give you the fourth__
--- @how
# Every time, __@ti2 the same four steps__
list numbers
- @s1 __@s1b Draw it__ ;; The start, and the end
- @s2 __@s2b Fill it in__ ;; What the facts give you
- @s3 __@s3b Solve it__ ;; Find the gap
- @s4 __@s4b* Ask what was paid__ ;; Check the payable, too
--- @last
# Why __@ti4 the last step__ matters
cards h=220
- @l1 ![waiting-bill] Bought is // __@l1b=yellow not yet paid for__
- @l2 ![envelope] Declared is // __@l2b=yellow not yet paid out__
- @l3 ![cash] The statement // wants __@l3b* the cash__
--- @griz
# Grizzly Inc. makes jam, and __@ti3 four numbers are missing__
cards h=210
- @g1 ![factory-machine] Paid for // __@g1b equipment__
- @g2 ![tax-return] Paid in // __@g2b income taxes__
- @g3 ![shareholders] Paid in // __@g3b dividends__
- @g4 ![bank] Repaid on // __@g4b its bank loan__
```

Here's why it works. A T account [ti1] has to balance. [e1] The balance at the start, plus [e1b] what came in, [e2] equals [e2b] what went out, plus the balance at the end. [e3] So if you know three of those four, they [e3b] give you the fourth. [how] That gives us [ti2] the same four steps every time. [s1] First, [s1b] draw the account, with its balance at the start and at the end. [s2] Second, [s2b] fill in everything that the facts give you. [s3] Third, [s3b] solve for the gap, which is the number that makes it balance. [s4] And fourth, [s4b] ask what was paid, because the gap isn't always cash. [last] Why does [ti4] the last step matter? [l1] A machine can be bought, and [l1b] not paid for yet. [l2] A dividend can be declared, and [l2b] not paid out yet. [l3] The statement wants [l3b] the cash. [griz] We'll use them on Grizzly Inc., which [ti3] makes jam. For its statement of cash flows, we need [g1] what it paid for [g1b] equipment, [g2] what it paid in [g2b] income taxes, [g3] what it paid in [g3b] dividends, [g4] and how much it repaid on [g4b] its bank loan.

## Cash paid for equipment (equip)

```screen
strip 1
# Equipment: __@ti1 what the facts give you__
table On the balance sheet | Jan. 1 | Dec. 31
- @f1 Equipment, net of depreciation | ((@f1b=black $500,000)) | ((@f1c=black $620,000))
- @f2 Owed to the equipment's seller | ((@f2b=black 15,000)) | ((@f2c=black 45,000))
--- @yr
strip 1
# And __@ti6 three facts__ about the year
cards h=230
- @f3 ![factory-machine] Depreciation ;; __@f3b $80,000__
- @f4 ![jar-filler] An old jar filler, // sold for cash ;; __@f4b $36,000__
- @f5 ![coins] The gain // on that sale ;; __@f5b $6,000__
--- @out
strip 1
# The books lose __@ti2 the carrying amount__
[left 40]
image jar-filler 1:1 w=470
[right]
table The old jar filler | Amount
- @o1 Cash from the buyer | __@o1b $36,000__
- @o2 Less the gain | __@o2b (6,000)__
- @o3 (total) What the books carried it at | ((@o3b $30,000))
small @o4 With a loss, __@o4b add it instead__.
--- @acc
strip 1
# What was __@ti3 bought__?
[left 64]
tacct Equipment, net
- @b1 left Start | 500,000
- @b2 right Depreciation | 80,000
- @b3 right Sold | 30,000
- @b6 left Bought | @b7! ((@b7+0.3 230,000))
- @b5 left (total) End | 620,000
[right]
list plain
- @b4 Nothing bought: __@b4b $390,000__
- @b5 But it is at __@b5b $620,000__
- @b6 So it bought __@b7+1.2* $230,000__
--- @pay
strip 1
strip done 1 @p5 $200,000
# What was __@ti4 paid__?
[left 56]
tacct Owed for equipment
- @p1 right Start | 15,000
- @p2 right Bought | 230,000
- @p4 left Paid | @p5! ((@p5+0.3 200,000))
- @p3 right (total) End | 45,000
[right]
list plain
- @p2b It owed __@p2c $245,000__
- @p3 It still owes __@p3b $45,000__
- @p4 So it paid __@p5+1.2* $200,000__
- @p6 The sale is __@p6b its own line__
--- @trap
strip done 1
# Put in the $36,000, and you are __@ti5=yellow off by the $6,000 gain__
table Grizzly Inc. | Right | The common mistake
- @t1 Taken out for the sale | $30,000 | ((@t1b=black $36,000))
- @t2 Bought | 230,000 | ((@t2b=black 236,000))
- @t3 (total) Paid for equipment | $200,000 | ((@t3b=black $206,000))
```

Start with equipment, and [ti1] what the facts give you. [f1] Net of depreciation, it went from [f1b] $500,000 to [f1c] $620,000. [f2] What Grizzly owed the seller went from [f2b] $15,000 to [f2c] $45,000. [yr] Then there are [ti6] three facts about the year. [f3] Depreciation was [f3b] $80,000. [f4] Grizzly sold an old jar filler for [f4b] $36,000, [f5] at a gain of [f5b] $6,000. [out] The sale needs work first. It takes [ti2] the carrying amount off the books, and not what the buyer paid. [o1] The buyer paid [o1b] $36,000. [o2] [o2b] $6,000 of that was gain. [o3] So the books had carried the machine at [o3b] $30,000. [o4] If it had been a loss, you'd [o4b] add it instead. [acc] Now draw the account, and find what was [ti3] bought. [b1] It starts at $500,000. [b2] Depreciation takes out $80,000, [b3] and the sale takes out $30,000. [b4] With nothing bought, it would end at [b4b] $390,000. [b5] But it's at [b5b] $620,000. [b6] So Grizzly bought [b7] $230,000 of equipment. [pay] Is that what it [ti4] paid? Go to what it owes. [p1] It owed $15,000, [p2] and bought $230,000 more. [p2b] That's [p2c] $245,000. [p3] It still owes [p3b] $45,000. [p4] So it paid [p5] $200,000, and that goes in investing. [p6] The sale gets [p6b] a line of its own. [trap] What if you take out the buyer's [t1] [t1b] $36,000, and not the $30,000? [t2] Then the account needs more to balance: [t2b] $236,000 bought. [t3] And the payment comes to [t3b] $206,000. That's too much, [ti5] by the $6,000 gain.

## Income taxes paid (tax)

```screen
strip 2
# Tax expense is __@ti1 not all paid__ this year
[left 38]
image tax-return 1:1 w=460
[right]
big @x1 Expense: __@x1b $90,000__
table | Jan. 1 | Dec. 31
- @x2 Taxes payable | $10,000 | $15,000
- @x3 Deferred tax liability | 40,000 | 60,000
- @x4 (total) Tax not paid yet | ((@x4b=black $50,000)) | ((@x4c=black $75,000))
--- @tac
strip 2
strip done 2 @y4 $65,000
# Put both of them __@ti2 in one T account__
[left 56]
tacct Tax not paid yet
- @y1 right Start | 50,000
- @y2 right Expense | 90,000
- @y3 left Paid | @y4! ((@y4+0.3 65,000))
- @y5 right (total) End | 75,000
[right]
list plain
- @y2b In all: __@y2c $140,000__
- @y5 Not paid yet: __@y5b $75,000__
- @y3 So it paid __@y4+1.2* $65,000__
--- @chk
strip done 2
# The entry __@ti3 checks it__
journal Income taxes for the year
- @j1 Dr __@j1b Income tax expense__ | 90,000
- @j2 Cr __@j2b* Cash__ | 65,000
- @j3 Cr __@j3b Income taxes payable__ | 5,000
- @j4 Cr __@j4b Deferred tax liability__ | 20,000
text @j5 A deferred tax asset goes __@j5b=yellow* on the other side__ of the account.
--- @ross
strip done 2
# On a real balance sheet, it __@ti4 comes very close__
logo ross-stores
table Ross Stores, fiscal 2025 | In millions
- @o1 Income tax expense | $697.1
- @o2 Rise in deferred taxes and taxes payable | (92.5)
- @o3 (total) Paid, from the T account | ((@o3b $604.6))
- @o4 Paid, as Ross Stores reports it | ((@o4b $605.6))
small Rounded, from Ross Stores, Inc.'s Form 10-K for fiscal 2025
```

Next, income taxes. [x1] Grizzly's tax expense is [x1b] $90,000, but [ti1] not all of that was paid this year. [x2] Some of it is still owed, in income taxes payable. [x3] And some is put off for years, in a deferred tax liability. [x4] Together, tax that isn't paid yet went from [x4b] $50,000 to [x4c] $75,000. [tac] So don't draw two accounts. [ti2] Put both in one. [y1] It starts at $50,000. [y2] The year's expense adds $90,000, [y2b] so that's [y2c] $140,000 in all. [y5] At the end, [y5b] $75,000 isn't paid yet. [y3] So Grizzly paid [y4] $65,000. [chk] The entry for the year [ti3] checks it. [j1] Debit [j1b] tax expense for $90,000. [j2] Credit [j2b] cash for $65,000, [j3] [j3b] taxes payable for $5,000, [j4] and [j4b] the deferred tax liability for $20,000. It balances. [j5] And if there's a deferred tax asset, put it [j5b] on the other side of the account. [ross] Does it work for a real company? Here's Ross Stores, in fiscal 2025. [o1] Its tax expense was $697.1 million. [o2] The two tax liabilities rose by $92.5 million. [o3] So our answer is [o3b] $604.6 million. [o4] It reports [o4b] $605.6 million, so we [ti4] came within $1 million.

## Dividends paid (divs)

```screen
strip 3
# Grizzly Inc. gave its owners __@ti2 two dividends__
[left 42]
image paper-dividend 1:1 w=480
[right]
list plain
- @k0 In cash: __@k0b not given__
- @k1 In stock: __@k1b $20,000__
- @k2 A stock dividend __@k2b=yellow pays no cash__
- @k3 But it still __@k3b* lowers retained earnings__
--- @re
strip 3
# First, what was __@ti1 declared__?
[left 66]
tacct Retained earnings
- @r1 right Start | 400,000
- @r2 right Net income | 270,000
- @r3 left In stock | 20,000
- @r5 left In cash | @r6! ((@r6+0.3 60,000))
- @r4 right (total) End | 590,000
[right]
list plain
- @r3b Before cash: __@r3c $650,000__
- @r4 The end: __@r4b $590,000__
- @r5 Declared: __@r6+1.2* $60,000__
--- @dpay
strip 3
strip done 3 @d4 $75,000
# Then, what was __@ti3 paid__?
[left 56]
tacct Dividends payable
- @d1 right Start | 20,000
- @d2 right Declared | 60,000
- @d3 left Paid | @d4! ((@d4+0.3 75,000))
- @d5 right (total) End | 5,000
[right]
list plain
- @d2b It owed __@d2c $80,000__
- @d5 It still owes __@d5b $5,000__
- @d3 So it paid __@d4+1.2* $75,000__
```

Next, dividends. Grizzly gave its owners [ti2] two of them this year. [k0] One was in cash, and [k0b] that's the amount we need. [k1] The other was in stock, worth [k1b] $20,000. [k2] A stock dividend [k2b] pays no cash. [k3] But it still [k3b] lowers retained earnings, so it belongs in the account. [re] So what was [ti1] declared in cash? [r1] Retained earnings starts at $400,000, [r2] and net income adds $270,000. [r3] The stock dividend takes out $20,000, [r3b] and that leaves [r3c] $650,000. [r4] But the account ended at [r4b] $590,000. [r5] So Grizzly declared [r6] $60,000 in cash. [dpay] Now, what was [ti3] paid? [d1] Grizzly already owed $20,000 from last year, [d2] and it declared $60,000 more. [d2b] That's [d2c] $80,000. [d5] At the end, it owes only [d5b] $5,000. [d3] So it paid [d4] $75,000, more than it declared. That goes in financing.

## Debt repaid (debt)

```screen
strip 4
# One loan, on __@ti1 two lines__
[left 38]
image cut-loan 1:1 w=450
[right]
table Bank loan | Jan. 1 | Dec. 31
- @n1 Current portion | $50,000 | $60,000
- @n2 Long-term portion | 150,000 | 240,000
- @n3 (total) The whole loan | ((@n3b=black $200,000)) | ((@n3c=black $300,000))
--- @lon
strip 4
strip done 4 @m4 $50,000
# How much was __@ti2 repaid__?
[left 56]
tacct Bank loan, both lines
- @m1 right Start | 200,000
- @m2 right Borrowed | 150,000
- @m3 left Repaid | @m4! ((@m4+0.3 50,000))
- @m5 right (total) End | 300,000
[right]
list plain
- @m2b In all: __@m2c $350,000__
- @m5 But it owes __@m5b $300,000__
- @m3 So it repaid __@m4+1.2* $50,000__
--- @one
strip done 4
# The long-term line alone __@ti3=yellow gives $60,000__
tacct Long-term portion
- @q1 right Start | 150,000
- @q1b right Borrowed | 150,000
- @q2 left Gone | ((@q2b=black 60,000))
- @q3 right (total) End | 240,000
text @q4 It only __@q4b=yellow* moved to the current line__. Nobody paid it.
--- @four
strip done 4
# Where __@ti4 the four answers__ go
[left 54]
statement Investing activities
- @w1 __@w1b Equipment bought__ | ($200,000)
- Equipment sold | 36,000
statement Financing activities
- Borrowed from the bank | $150,000
- @w2 __@w2b Repaid to the bank__ | (50,000)
- @w3 __@w3b Dividends paid__ | (75,000)
[right]
statement Disclosed
- @w4 __@w4b* Income taxes paid__ | $65,000
text @w5 The cash is __@w5b inside operating__
```

The last one is the bank loan. On the balance sheet, it's [ti1] on two lines. [n1] There's the current portion, due within a year, [n2] and the long-term portion. [n3] Add them up first. The whole loan went from [n3b] $200,000 to [n3c] $300,000. [lon] So how much was [ti2] repaid? [m1] Start at $200,000, [m2] and add the $150,000 that Grizzly borrowed. [m2b] With nothing repaid, it would owe [m2c] $350,000. [m5] It owes [m5b] $300,000. [m3] So it repaid [m4] $50,000. [one] What if you'd used only the long-term line? [q1] Start with $150,000, [q1b] add the $150,000 borrowed, [q3] and end at $240,000. [q2] Then [q2b] $60,000 is gone, [ti3] and it looks like a payment. [q4] But that part is due next year, so it [q4b] moved to the current line. [four] So here's where [ti4] the four answers go. [w1] What was paid for [w1b] equipment is investing. [w2] What was repaid on [w2b] the loan is financing, [w3] and so are [w3b] the dividends. [w4] And [w4b] income taxes paid are disclosed, because with the indirect method, [w5] the cash is [w5b] inside operating.

## Turn the question around (around)

```screen
strip off
# Any number can be __@ti1 the missing one__
[left 64]
tacct Equipment, net
- @v1 left Start | 500,000
- @v2 left Bought | 230,000
- @v3 right Depreciation | 80,000
- @v5 right Sold | @v6! ((@v6+0.3 30,000))
- @v4 left (total) End | 620,000
[right]
list plain
- @v5 It was carried at __@v6+1.2 $30,000__
- @v7 It sold for __@v7b $36,000__
- @v8 The gain: __@v8b* $6,000__
--- @ovn
# What if a seller __@ti3 took a note__?
[left 38]
image oven 1:1 w=450
[right]
table Grizzly Inc. | Amount
- @n1 Bought, from the T account | $230,000
- @n2 The oven, for a long-term note | __@n2b=yellow (25,000)__
- @n3 Owed on January 1 | 15,000
- @n5 Still owed on December 31 | (45,000)
- @n4 (total) Paid in cash | ((@n4b $175,000))
--- @noc
# What went through __@ti2 without any cash__?
buckets h=190
- @c1 ![seller-note] Equipment
  - @c1b A note to the seller
  - @c1c Impairment
- @c2 ![shares] Retained earnings
  - @c2b Stock dividends
  - @c2c Corrections of errors
- @c3 ![bond] Debt
  - @c3b Amortized discount
  - @c3c __@c3d Bonds turned into stock__
```

Now turn it around, because [ti1] any number can be missing. Say you know what was bought, and need the gain. [v1] Start at $500,000, [v2] add $230,000, [v3] and take out $80,000. [v4] To end at $620,000, [v5] the sale must have taken out [v6] $30,000. [v7] The jar filler sold for [v7b] $36,000, [v8] so the gain is [v8b] $6,000. [ovn] What if part of that was an oven, and its seller [ti3] took a long-term note? [n1] Grizzly bought $230,000, [n2] but [n2b] $25,000 of that needs no cash. [n3] Add the $15,000 that it owed before, [n5] and take out the $45,000 that it still owes. [n4] So it paid [n4b] $175,000, and the note is disclosed. [noc] The hard questions hide something that went through the account [ti2] without any cash. [c1] For equipment, look for [c1b] a note to the seller, [c1c] or an impairment. [c2] For retained earnings, look for [c2b] stock dividends, [c2c] and corrections of errors. [c3] And for debt, look for [c3b] discount that was amortized, [c3c] or [c3d] bonds that were turned into stock.

## The test: Ulta Beauty (ulta)

```screen
# Ulta Beauty: __@ti1 fill in the account__
logo ulta-beauty
[left 38]
image beauty-shop 1:1 w=450
[right]
table Fiscal 2024, in millions | Amount
- @a1 Start | $1,182.3
- @a2 Depreciation | 266.7
- @a3 __@a3b Lost on what it scrapped__ | 11.6
- @a4 End | 1,239.3
small Rounded, from Ulta Beauty, Inc.'s Form 10-K for fiscal 2024
--- @sol
# What did Ulta Beauty __@ti2 buy__?
logo ulta-beauty
tacct Property and equipment, net
- @b1 left Start | 1,182.3
- @b2 right Depreciation | 266.7
- @b3 right Scrapped | 11.6
- @b5 left Bought | @b6! ((@b6+0.3 335.3))
- @b4 left (total) End | 1,239.3
small In millions, rounded. "Bought" is our own figure.
--- @upay
# And what did it __@ti3 pay__?
logo ulta-beauty
tacct Bought, and not paid for yet
- @p1 right Start | 61.8
- @p2 right Bought | 335.3
- @p4 left Paid | @p5! ((@p5+0.3 374.5))
- @p3 right (total) End | 22.6
small In millions, rounded. "Paid" is our own figure.
--- @same
# Its statement of cash flows __@ti4 says the same__
logo ulta-beauty
table Fiscal 2024, with nothing rounded | Amount
- @s1 Our T accounts | ((@s1b $374,458,000))
- @s2 Capital expenditures, as reported | ((@s2b $374,458,000))
text @s3 The balance sheet __@s3b* never shows that number__
```

Now for the real test: [ti1] Ulta Beauty again. [a1] Its account starts at $1,182.3 million. [a2] Depreciation was $266.7 million. [a3] It also scrapped some things, and shows no cash for them, so its loss of $11.6 million is [a3b] their whole carrying amount. [a4] And the account ends at $1,239.3 million. [sol] So what did it [ti2] buy? [b1] Begin with the start, [b2] take out the depreciation, [b3] and take out what was scrapped. [b4] To end where it did, [b5] Ulta must have bought [b6] $335.3 million of property and equipment. [upay] But what did it [ti3] pay? [p1] It started the year owing $61.8 million for earlier purchases. [p2] It bought $335.3 million more, [p3] and ended the year owing $22.6 million. [p4] So it paid [p5] $374.5 million. [same] And what does its statement of cash flows say? [s1] With nothing rounded, we get [s1b] $374,458,000. [s2] Ulta reports [s2b] the same number, [ti4] to the thousand. [s3] And the balance sheet [s3b] never shows that number.

## And Coca-Cola's dividends (coke)

```screen
# Coca-Cola's __@ti1 retained earnings__
logo coca-cola
[left 30]
image soda-crate 1:1 w=370
[right]
tacct Reinvested earnings, in billions
- @k1 right Start | 76.1
- @k2 right Net income | 13.1
- @k4 left Dividends | @k5! ((@k5+0.3 8.8))
- @k3 right (total) End | 80.4
small Rounded, from The Coca-Cola Company's Form 10-K for 2025
--- @two
# It works __@ti2 two years in a row__
logo coca-cola
table Dividends, in millions | 2024 | 2025
- @y1 From the T account | $8,359 | ((@y1b $8,779))
- @y2 Coca-Cola's statement of cash flows | ((@y2c $8,359)) | ((@y2b $8,779))
text @y3 What it declared, __@y3b* it paid in the same year__
```

And here's Coca-Cola, and its [ti1] retained earnings, which it calls reinvested earnings. [k1] It started 2025 with $76.1 billion. [k2] Net income for its own shareholders added $13.1 billion. [k3] And it ended with $80.4 billion. [k4] So the dividends must have been [k5] $8.8 billion. [two] [y1] In millions, our answer is [y1b] $8,779. [y2] And its statement of cash flows [y2b] says the same. It works for the year before, too, at [y2c] $8,359 million. That's [ti2] two years in a row. [y3] We didn't need a second account, because Coca-Cola [y3b] paid its dividends in the year that it declared them.

## The whole thing on one screen (recap)

```screen
# Four steps for any missing number
recap
- @r1 :pencil: Draw it | @r1b __@z1* The start and the end__
- @r2 :clipboard-list: Fill it in | @r2b A sale takes out __@z2* the carrying amount__
- @r3 :calculator: Solve it | @r3b The gap is __@z3* what makes it balance__
- @r4 :hand-coins: Ask what was paid | @r4b __@z4* The payable__ tells you
- @r5 :triangle-alert: Look for | @r5b Whatever moved __@z5=yellow* without cash__
```

Here it is on one screen. [r1] Draw the account, [r1b] with [z1] the start and the end. [r2] Fill in the facts, [r2b] and remember that a sale takes out [z2] the carrying amount. [r3] Solve for the gap, [r3b] which is [z3] what makes the account balance. [r4] Ask what was paid, [r4b] and let [z4] the payable tell you. [r5] And look for [r5b] whatever moved [z5] without cash.

## Where to go next (outro)

[links] So when a question leaves out the cash, draw the T account around it. [next] In the next video, we'll build the operating section again, this time by the direct method. [date] Until next time.
