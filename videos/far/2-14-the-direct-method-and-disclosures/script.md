---
number: 2.14
title: Cash flows 4: the direct // method and disclosures
subtitle: From each line of the income statement to cash
bear: lantern
voice: Wren
spoken: shine
strip: Customers | Suppliers | Expenses | Interest | Taxes
links: Statement of Cash Flows: the chapter, practice questions, and simulations
---

## Cash in, and cash out (hook)

```screen
# The direct method shows __@ti1 the cash itself__
[left 40]
image register 1:1 w=480
[right]
list plain
- @a1 In: __@a1b from customers__
- @a2 Out: __@a2b to suppliers, workers, lenders,__ // __@a2c and the government__
- @a3 It never starts with __@a3b=yellow* net income__
--- @cv
# CVS Health starts with __@ti2 its customers__
logo cvs-health
bridge h=420 max=420 $
- @c1 (start) From // customers | ((@c1b=black 389.1))
- @c2 Inventory and // prescriptions | ((@c2b -216.5))
- @c3 Insurance // benefits | ((@c3b -121.2))
- @c4 Everything // else, net | ((@c4b -40.8))
- @c5 (total) From // operations | ((@c5b 10.6))
small In billions, rounded, from CVS Health's Form 10-K for 2025. "Everything else" is our sum.
--- @sec
# But __@ti3 hardly anybody__ does it this way
[left 40]
image government 1:1 w=480
[right]
big @q1 "__@q1+0.4=line* nearly all issuers continue__ // __@q1+1.6=line* to use the indirect method__"
small SEC Chief Accountant's statement, December 4, 2023. Issuers are companies whose stock or bonds the public can buy.
--- @lrn
# So __@ti4 why learn it__?
buckets h=230
- @b1 ![answer-sheet] __@b1+0.3 The exam__
  - @b1a It can ask for __@b1b any one line__
- @b2 ![notes] __@b2+0.3 The disclosures__
  - @b2a Two of the lines are __@b2b* always disclosed__: // interest paid, and income taxes paid
```

The direct method shows operating cash as [ti1] the cash itself. [a1] What came in [a1b] from customers, [a2] and what went out [a2b] to suppliers, workers, lenders, [a2c] and the government. [a3] It never starts with [a3b] net income. [cv] {CVS|C V S} Health does it this way. [c1] In 2025, [ti2] its customers paid it [c1b] $389.1 billion. [c2] It paid [c2b] $216.5 billion for inventory, prescriptions, and health services, [c3] and [c3b] $121.2 billion of insurance benefits. [c4] Everything else took [c4b] $40.8 billion. [c5] And that left [c5b] $10.6 billion. [sec] But [ti3] hardly anybody does this. In 2023, the SEC's Chief Accountant wrote that [q1] "nearly all issuers continue to use the indirect method". [lrn] So [ti4] why learn it? [b1] One reason is the exam. [b1a] It can ask you for [b1b] any one of these lines. [b2] The other is that two of them, [b2a] interest paid, and income taxes paid, [b2b] have to be disclosed under the indirect method, too. [title] In this video, we'll see [idea] how one line turns into cash. Then we'll do [cust] customers, [supp] suppliers, [opex] expenses, [inte] interest, and [taxs] taxes. [same] We'll check the total, [nonc] see what else has to be disclosed, and then [back] work one problem backwards.

## From an accrual line to cash (idea)

```screen
# __@ti1 Spectacled Frame Co.__ sells eyeglasses
[left 38]
image glasses-shop 1:1 w=470
[right]
statement Its income statement
- @l1 __@l1b Sales__ | $500,000
- @l2 __@l2b Cost of goods sold__ | (300,000)
- @l2c Operating expenses | (90,000)
- @l2c+0.3 Depreciation | (40,000)
- @l3 Interest expense | (12,000)
- @l3 Gain on equipment | 2,000
- @l3 Income tax expense | (15,000)
- @l4 (double) __@l4b* Net income__ | $45,000
text @l5 It does not say __@l5b=yellow when anybody paid__
--- @one
# Follow __@ti2 one sale__ to its cash
svg h=440
<trail y="288" stops="t1 270, t2 790, t3 1310" />
<g data-at="t1"><picture name="glasses-pickup" x="270" y="240" width="230" height="230" /><text x="270" y="356" text-anchor="middle" hl="t1w">The sale</text><text class="ax" x="270" y="402" text-anchor="middle">December</text></g>
<g data-at="t2"><picture name="waiting-bill" x="790" y="240" width="230" height="230" /><text x="790" y="356" text-anchor="middle" hl="t2w">A receivable</text><text class="ax" x="790" y="402" text-anchor="middle">December 31</text></g>
<g data-at="t3"><picture name="cash" x="1310" y="240" width="230" height="230" /><text x="1310" y="356" text-anchor="middle" hl="t3w">The cash</text><text class="ax" x="1310" y="402" text-anchor="middle">January</text></g>
--- @btw
# Each line has __@ti3 accounts in between__
table The line | What sits between it and the cash
- @m1 __@m1a Sales__ | @m1b Receivables, customers' deposits
- @m2 __@m2a Cost of goods sold__ | @m2b Inventory, accounts payable
- @m3 __@m3a Operating expenses__ | @m3b Prepaid and accrued expenses
- @m4 __@m4a Interest expense__ | @m4b Interest payable
- @m5 __@m5a Income tax expense__ | @m5b Taxes payable, deferred taxes
--- @rul
# __@ti4 One rule__ works for all of them
buckets h=190
- @u1 ![frame-boxes] If __@u1b an asset__ went up
  - @u1c Not collected yet, or paid early
  - @u1d There is __@u1e=yellow* less cash__
- @u2 ![bills] If __@u2b a liability__ went up
  - @u2c Collected early, or not paid yet
  - @u2d There is __@u2e* more cash__
text @u3 If it went down, __@u3b turn it around__
```

Our company is [ti1] Spectacled Frame Co., which sells eyeglasses. [l1] Its income statement has [l1b] sales of $500,000, [l2] then [l2b] cost of goods sold, [l2c] expenses, [l3] interest, a small gain, and taxes, [l4] and [l4b] net income of $45,000. [l5] These are accrual numbers, so they don't say [l5b] when anybody paid. [one] So [ti2] follow one sale. [t1] In December, a customer picks up [t1w] new glasses. That's a sale. [t3] In January, [t3w] the customer pays. [t2] In between, on December 31, it's [t2w] a receivable. So the balance sheet holds the difference between the line and the cash. [btw] For every line, ask what's [ti3] in between. [m1] For [m1a] sales, [m1b] it's receivables, and customers' deposits. [m2] For [m2a] cost of goods sold, [m2b] it's inventory, and accounts payable. [m3] [m3a] Operating expenses can be [m3b] prepaid, which means paid early, or accrued, which means not paid yet. [m4] For [m4a] interest expense, [m4b] it's interest payable. [m5] And for [m5a] income tax, [m5b] it's taxes payable, and deferred taxes. [rul] Then [ti4] one rule works for all of them. [u1] If [u1b] an asset went up, [u1c] something hasn't been collected yet, or was paid early, [u1d] so there's [u1e] less cash. [u2] If [u2b] a liability went up, [u2c] something was collected early, or hasn't been paid yet, [u2d] so there's [u2e] more cash. [u3] And if the account went down, [u3b] turn it around.

## Cash from customers (cust)

```screen
strip 1
# Sales were __@ti1 $500,000__, but what came in?
cards h=290
- @r1 ![glasses-pickup] __@r1+0.3 Receivables, up $20,000__ ;; @r1b Sold, and not paid for yet, // so __@r1c=yellow subtract it__
- @r2 ![glasses-order] __@r2+0.3 Deposits, up $5,000__ ;; @r2b Paid, and not sold yet, // so __@r2c add it__
--- @br
strip 1
strip done 1 @tot $485,000
# Spectacled Frame Co. collected __@ti2 $485,000__
bridge h=430 min=440000 max=505000 $
- @s (start) Sales | ((@s1=black 500,000))
- @ar Receivables | ((@ar1 -20,000))
- @un Deposits | ((@un1 +5,000))
- @tot (total) From customers | ((@tot1 485,000))
small The columns start at $440,000.
--- @wof
strip done 1
# If a customer __@ti3=yellow never pays__
[left 40]
image erase-one-customer 1:1 w=450
[right]
list plain
- @wa The company writes the debt off
- @wb Receivables __@wb2 go down__
- @wc But __@wc2=yellow no cash__ came in
- @wd So __@wd2* subtract the write-off__, too
```

Let's start with customers. Sales were [ti1] $500,000. [r1] Receivables went up by $20,000. [r1b] Those glasses were sold, but nobody has paid for them yet, so [r1c] subtract. [r2] Customers' deposits went up by $5,000. That's unearned revenue. [r2b] People have paid for glasses that aren't ready, so [r2c] add. [br] So start with [s] [s1] $500,000 of sales. [ar] Take away [ar1] $20,000, [un] add [un1] $5,000, [tot] and Spectacled [ti2] collected [tot1] $485,000 from its customers. [wof] One thing would change that. Sometimes a customer [ti3] never pays, [wa] and the company writes the debt off. [wb] Then receivables [wb2] go down, [wc] but [wc2] no cash came in. [wd] So you'd [wd2] subtract the write-off, too.

## Cash to suppliers (supp)

```screen
strip 2
# Cost of goods sold takes __@ti1 two questions__
[left 40]
image frame-boxes 1:1 w=470
[right]
list numbers
- @k1 How much did it __@k1b* buy__?
- @k2 How much of that did it __@k2b* pay for__?
text @k3 Some of what it sold, // it __@k3b bought last year__
--- @inv
strip 2
# First, __@ti2 what did it buy__?
[left 56]
tacct Inventory
- @i1 left Start | 60,000
- @i4 left Bought | @i5! ((@i5+0.3 330,000))
- @i3 right Sold | 300,000
- @i2 left (total) End | 90,000
[right]
list plain
- @i3 It sold __@i3b $300,000__
- @i6 It has __@i6b $30,000__ more
- @i4 So it bought __@i5+1.2* $330,000__
--- @pay
strip 2
strip done 2 @p5 $320,000
# Then, __@ti3 what did it pay for__?
[left 56]
tacct Accounts payable
- @p1 right Start | 40,000
- @p2 right Bought | 330,000
- @p4 left Paid | @p5! ((@p5+0.3 320,000))
- @p3 right (total) End | 50,000
[right]
list plain
- @p2 It owed __@p2b $370,000__
- @p3 It still owes __@p3b $50,000__
- @p4 So it paid __@p5+1.2* $320,000__
--- @sho
strip done 2
# The same two steps, __@ti4 in one line__
table Cash paid to suppliers | Amount
- @f1 Cost of goods sold | $300,000
- @f2 Inventory __@f2b=yellow went up__: add | 30,000
- @f3 Accounts payable __@f3b went up__: subtract | (10,000)
- @f4 (double) __@f4b* Paid to suppliers__ | $320,000
```

Suppliers take [ti1] two questions. [k1] How much did Spectacled [k1b] buy this year? [k2] And how much of that did it [k2b] pay for? [k3] Cost of goods sold answers neither one, because some of what it sold, it [k3b] bought last year. [inv] So [ti2] what did it buy? [i1] Inventory started at $60,000, [i2] and ended at $90,000. [i3] It sold [i3b] $300,000 of glasses, [i6] and it still has [i6b] $30,000 more than before. [i4] So it bought [i5] $330,000. [pay] And [ti3] what did it pay for? [p1] It owed $40,000 at the start. [p2] With this year's purchases, that makes [p2b] $370,000. [p3] At the end, it still owes [p3b] $50,000. [p4] So it paid its suppliers [p5] $320,000. [sho] Once you've seen why, you can do it [ti4] in one line. [f1] Start with cost of goods sold. [f2] Inventory [f2b] went up, so more was bought: add. That makes the payment bigger, so it's still less cash. [f3] Accounts payable [f3b] went up, so less was paid: subtract. [f4] You get [f4b] the same $320,000.

## Cash for operating expenses (opex)

```screen
strip 3
# Leave out what __@ti1 nobody was paid__
cards h=280
- @d1 ![lens-machine] __@d1+0.3 Depreciation__ ;; @d1b $40,000: // __@d1c=yellow* no line at all__
- @d2 ![cash] __@d2+0.3 The gain on equipment__ ;; @d2b That cash __@d2c=yellow* is in investing__
--- @ins
strip 3
# Is depreciation __@ti3 inside the number__?
stack max=130000 Operating expenses, including depreciation: __@g1 $130,000__
- @g2 green 90000 __@g2b $90,000__ ;; Wages, rent, and so on
- @g3 (hatch) 40000 __@g3b=yellow $40,000__ ;; Depreciation
text @g4 Then __@g4b* take it out first__
--- @exp
strip 3
strip done 3 @x4 $85,000
# Then adjust __@ti2 what is left__
[left 62]
table Spectacled Frame Co. | Amount
- @x1 Operating expenses | $90,000
- @x2 Prepaid expenses __@x2b=yellow went down__ | (2,000)
- @x3 Accrued expenses __@x3b went up__ | (3,000)
- @x4 (double) __@x4b* Cash paid__ | $85,000
[right]
image pay-stubs 1:1 w=380
```

Next are the operating expenses. [d1] A machine that cuts lenses had [d1b] $40,000 of depreciation. With the indirect method, you add that back. Here, it has [d1c] no line at all, because [ti1] nobody was paid. [d2] The gain on equipment is left out, too. [d2b] The cash from that sale [d2c] is in investing. [ins] But watch how the number is given. [g1] A company may say that its operating expenses were $130,000, including depreciation. Then depreciation is [ti3] inside the number, [g4] so [g4b] take it out first. [g3] Without [g3b] the $40,000, [g2] you're left with [g2b] $90,000 for wages, rent, and so on. [exp] Then adjust [ti2] what's left. [x1] Start with the $90,000. [x2] Prepaid expenses [x2b] went down by $2,000. Some of this year's expense was paid for last year, so subtract. [x3] Accrued expenses [x3b] went up by $3,000. That part hasn't been paid yet, so subtract it, too. [x4] The [x4b] cash paid was $85,000.

## Cash paid for interest (inte)

```screen
strip 4
# Some interest expense __@ti1 was never cash__
stack max=12000 __@n0 $12,000__ of interest expense
- @n1 (hatch) 2000 __@n1b=yellow $2,000__ ;; Amortization of // a bond discount
- @n2 green 10000 __@n2b $10,000__ ;; The interest that it owes in cash
text @n3 __@n3b* Take out the noncash part__ before you look at the payable
--- @prem
strip 4
# A bond premium works __@ti4 the other way__
table Amortization of a bond's | Interest expense is | To find the cash
- @m1 Discount | __@m1b More__ than the cash | __@m1c=yellow Subtract__ it
- @m2 Premium | __@m2b Less__ than the cash | __@m2c* Add__ it
--- @ip
strip 4
strip done 4 @v5 $11,000
# It paid __@ti2 more than it owed__ for the year
[left 56]
tacct Interest payable
- @v1 right Start | 4,000
- @v2 right This year | 10,000
- @v4 left Paid | @v5! ((@v5+0.3 11,000))
- @v3 right (total) End | 3,000
[right]
list plain
- @v6 The payable went down // by __@v6b $1,000__
- @v7 So it paid all of this year's, // and __@v7b* some of last year's__
--- @cap
strip done 4
# Interest can also be part of __@ti3 a building's cost__
[left 40]
image builder 1:1 w=460
[right]
big @g1 Interest that is capitalized
list
- (x@g2) @g2 __@g2b=yellow Not in__ interest paid
- (v@g3) @g3 An __@g3b* investing__ outflow, // with the rest of the building
```

Interest needs one extra step, because [ti1] some of the expense was never cash. [n0] Of the $12,000, [n1] [n1b] $2,000 is the amortization of a bond discount. Nobody gets a check for that. [n2] So only [n2b] $10,000 was owed in cash. [n3] [n3b] Take out the noncash part first, and then look at the payable. [prem] What if the bond had a premium? That works [ti4] the other way. [m1] With a discount, interest expense is [m1b] more than the cash interest, so you [m1c] subtract the amortization. [m2] With a premium, the expense is [m2b] less than the cash interest, so you'd [m2c] add the amortization. [ip] [v1] Interest payable started at $4,000. [v2] This year added $10,000, [v3] and it ended at $3,000. [v4] So Spectacled paid [v5] $11,000. [ti2] That's more than this year's interest. [v6] The payable went down by [v6b] $1,000, [v7] so it paid all of this year's, and [v7b] some of last year's. [cap] There's one more trap. When a company builds something for itself, some of the interest can become part of [ti3] the building's cost. [g1] That interest is capitalized. [g2] It's [g2b] not in the interest paid that you disclose. [g3] It's an [g3b] investing outflow, like the rest of the building.

## Cash paid for income taxes (taxs)

```screen
strip 5
strip done 5 @y4 $10,000
# Taxes work __@ti1 the same way__
bridge h=420 max=16500 $
- @y1 (start) Tax // expense | ((@y1b=black 15,000))
- @y2 Deferred tax // liability | ((@y2b -4,000))
- @y3 Taxes // payable | ((@y3b -1,000))
- @y4 (total) Taxes // paid | ((@y4b 10,000))
--- @sgn
strip done 5
# Four accounts, and __@ti2 the same rule__
table When this goes up | Taxes paid | Because
- @w1 Income taxes payable | __@w1b Subtract__ | Not paid yet
- @w2 Deferred tax liability | __@w2b Subtract__ | Not due yet
- @w3 Deferred tax asset | __@w3b=yellow Add__ | It cut the expense, not the cash
- @w4 Prepaid income taxes | __@w4b=yellow Add__ | Paid early
--- @cvs
strip off
# The expense and the cash can be __@ti3 far apart__
logo cvs-health
columns h=400 $
- @o1 Income tax expense | ((@o1b=black 408))
- @o2 Income taxes paid | ((@o2b 2,166))
small In millions of dollars, from CVS Health's Form 10-K for 2025
```

Taxes work [ti1] the same way. [y1] The expense was [y1b] $15,000. [y2] The deferred tax liability went up by [y2b] $4,000. That's tax expense now, but no cash yet, so subtract. [y3] Income taxes payable went up by [y3b] $1,000, so subtract that, too. [y4] Spectacled paid [y4b] $10,000. [sgn] A tax question can use four accounts, and they all follow [ti2] the same rule. [w1] If taxes payable went up, [w1b] subtract. It isn't paid yet. [w2] If the deferred tax liability went up, [w2b] subtract. It isn't due yet. [w3] If a deferred tax asset went up, [w3b] add. It made the expense smaller, but it saved no cash. [w4] And if prepaid taxes went up, [w4b] add, because those were paid early. [cvs] So the expense and the cash can be [ti3] far apart. [o1] In 2025, {CVS|C V S} Health's income tax expense was [o1b] $408 million. [o2] The income taxes that it paid came to [o2b] $2,166 million.

## The same total, and what goes with it (same)

```screen
strip done 5
# Put the five lines __@ti1 together__
[left 60]
statement Operating activities, direct method
- @z1 __@z1b From customers__ | $485,000
- @z2 __@z2b To suppliers__ | (320,000)
- @z3 __@z3b For operating expenses__ | (85,000)
- @z4 __@z4b For interest__ | (11,000)
- @z5 __@z5b For income taxes__ | (10,000)
- @z6 (double) __@z6b* Net cash provided__ | $59,000
[right]
image register 1:1 w=380
--- @rec
strip off
# It has to bring __@ti2 a reconciliation__ with it
bridge h=370 max=100000 $
- @e1 (start) Net // income | ((@e1b=black 45,000))
- @e2 Noncash // expenses | ((@e2b +46,000))
- @e3 Gain | ((@e3b -2,000))
- @e4 Operating // accounts | ((@e4b -30,000))
- @e5 (total) From // operations | ((@e5b 59,000))
text @e6 It is __@e6b* the indirect method__ again
small Noncash: depreciation, amortization of the discount, and deferred taxes.
--- @must
# Each method has __@ti3 its own extra__
table If you use | You also show
- @j1 The direct method | A __@j1b* reconciliation__ from net income
- @j2 The indirect method | __@j2b* Interest paid__, and __@j2c income taxes paid__
- @j3 Either one | Noncash deals, and __@j3b your policy__ for cash equivalents
```

Now put the five lines [ti1] together. [z1] Take the cash [z1b] from customers. [z2] Subtract what went [z2b] to suppliers, [z3] [z3b] for expenses, [z4] [z4b] for interest, [z5] and [z5b] for taxes. [z6] Operations [z6b] provided $59,000. [rec] But you aren't finished. The direct method has to bring [ti2] a reconciliation with it, in a separate schedule. [e1] It starts with [e1b] net income. [e2] Add [e2b] the noncash expenses, [e3] take out [e3b] the gain, [e4] adjust for [e4b] the operating accounts, [e5] and you're at [e5b] $59,000 again. [e6] Do you recognize it? It's [e6b] the indirect method. So the direct method takes twice the work. [must] So each method has [ti3] its own extra. [j1] With the direct method, it's [j1b] that reconciliation. [j2] With the indirect method, it's [j2b] interest paid, and [j2c] income taxes paid, because you can't see them on the statement. [j3] And with either one, you disclose noncash deals, and [j3b] your policy for what counts as a cash equivalent.

## Deals that used no cash (nonc)

```screen
# Some big deals __@ti1 use no cash__
cards h=250
- @h1 ![lens-machine] __@h1+0.3 A finance lease__ ;; @h1b A machine for a // lease liability
- @h2 ![bond] __@h2+0.3 Bonds converted__ ;; @h2b Debt becomes // common stock
- @h3 ![land-deal] __@h3+0.3 Stock for land__ ;; @h3b The seller becomes // an owner
text @h4 Off the statement, and __@h4b* in a schedule or a note__
text @h5 Part cash? __@h5b Only the cash__ goes on the statement
--- @tes
# Tesla had equipment that it __@ti2 had not paid for__
logo tesla
buckets h=210
- @i1 ![factory-machine] __@i1b $8.5 billion__
  - @i1c Purchases, __@i1d in investing__
- @i2 ![bills] __@i2b=yellow $1.9 billion__
  - @i2c Still in liabilities, // so __@i2d* only disclosed__
small Rounded, from Tesla's Form 10-K for 2025
```

Now, those noncash deals. Some big investing and financing deals [ti1] use no cash at all. [h1] With a finance lease, [h1b] a company gets a machine, and takes on a lease liability. [h2] When bonds are converted, [h2b] debt becomes common stock. [h3] And when stock is issued for land, [h3b] the seller becomes an owner. [h4] None of them goes on the statement. If they're significant, they go [h4b] in a schedule, or a note. [h5] And when a deal is part cash, [h5b] only the cash goes on the statement. [tes] Here's a real one, from Tesla in 2025. [i1] Its investing section shows [i1b] $8.5 billion [i1c] of [i1d] purchases of property and equipment. [i2] But at the foot of the statement, there's another [i2b] $1.9 billion. [i2c] That's equipment that it already had, and [ti2] hadn't paid for, [i2d] so it's only disclosed.

## Work one backwards (back)

```screen
# What if the cash is given, and __@ti1 the sales are missing__?
[left 40]
image glasses-shop 1:1 w=470
[right]
cap Spectacled Frame Co., next year
list plain
- @a1 Collected from customers: __@a1b $520,000__
- @a2 Receivables: from __@a2b $70,000__ to __@a2c $60,000__
- @a3 Customers' deposits: __@a3b no change__
--- @sol
# Use __@ti2 the same T account__
[left 56]
tacct Accounts receivable
- @b1 left Start | 70,000
- @b4 left Sales | @b5! ((@b5+0.3 510,000))
- @b2 right Collected | 520,000
- @b3 left (total) End | 60,000
[right]
list plain
- @b6 It collected more // than it __@b6b sold__
- @b7 So sales are __@b7b* below $520,000__
- @b8 Not __@b8b=yellow $530,000__: wrong way
```

Now try one backwards. Say it's the next year, and this time, you have the cash, and [ti1] the sales are missing. [a1] Spectacled collected [a1b] $520,000 from its customers. [a2] Receivables went from [a2b] $70,000 to [a2c] $60,000, [a3] and deposits [a3b] didn't change. What were its sales? [sol] Use [ti2] the same T account. [b1] Start with $70,000. [b2] The $520,000 comes off, [b3] and $60,000 is left. [b4] So sales must be [b5] $510,000. [b6] Does that make sense? Yes. Receivables went down, so it collected more than it [b6b] sold, [b7] and sales have to be [b7b] below $520,000. [b8] If you got [b8b] $530,000, you moved the change the wrong way.

## The whole thing on one screen (recap)

```screen
# From an accrual line to cash
recap
- @r1 :users: Customers | @r1b Sales, __@z1* less receivables__, plus deposits
- @r2 :package: Suppliers | @r2b Cost of goods sold, __@z2* plus inventory__, less payables
- @r3 :receipt: Expenses | @r3b __@z3* No depreciation__, and no gains
- @r4 :percent: Interest and taxes | @r4b __@z4* The noncash part__ comes out first
- @r5 :file-text: What goes with it | @r5b A __@z5* reconciliation__, or interest and taxes paid
- @r6 :handshake: Noncash deals | @r6b __@z6* Disclosed__, not on the statement
```

Here it is on one screen, for accounts that went up. [r1] For customers, [r1b] start with sales, [z1] subtract the increase in receivables, and add the increase in deposits. [r2] For suppliers, [r2b] start with cost of goods sold, [z2] add the increase in inventory, and subtract the increase in payables. [r3] Expenses have [r3b] [z3] no depreciation, and no gains. [r4] For interest and taxes, [r4b] take out [z4] the noncash part first. [r5] The direct method needs [r5b] a [z5] reconciliation, and the indirect one needs interest and taxes paid. [r6] And noncash deals [r6b] are [z6] disclosed.

## Where to go next (outro)

[links] So for any line, ask what sits between it and the cash. That account has your answer. [next] In the next video, we'll turn to the notes: what they have to say, and how to check them against the statements.
