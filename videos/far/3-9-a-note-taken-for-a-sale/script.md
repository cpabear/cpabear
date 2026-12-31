---
number: 3.9
title: A note taken // for a sale
subtitle: Zero-interest and below-market notes, plus nontrade receivables
bear: calculator
voice: Rob
spoken: shine
strip: Cash price | Present value | Credit balances | Nontrade items
links: Cash and Receivables: the chapter, practice questions, and simulations
---

## A sale, a loan, and messy receivables (hook)

```screen
# One note can hide __@ti1 a sale and a loan__
[left 38]
image signing 1:1 w=480
[right]
big @h1 Zero-interest and __@h1b low-rate notes__
list plain
- @h2 Face value bundles __@h2b* sale and loan__
- @h3 Split __@h3b* sales revenue__ from interest income
--- @over
# Booking face value __@ti4=yellow distorts two years__
[left 38]
image ledger 1:1 w=450
[right]
list plain
- @ov1 Year 1 sales are __@ov1b=yellow too high__
- @ov2 Later interest income is __@ov2b=yellow too low__
- @ov3 Total profit matches, yet __@ov3b* timing is wrong__
--- @nt
# Not every receivable __@ti2 comes from customers__
buckets h=190
- @b1 ![bills] Customer credit balances
  - @b1b Overpayments and prepayments
  - @b1c Report as a __@b1d* current liability__
- @b2 ![boss] Nontrade receivables
  - @b2b Officers, affiliates, tax refunds
  - @b2c Always report __@b2d* separately__
--- @four
# Four steps keep __@ti3 every receivable clean__
cards h=155
- @c1 ![price-list] __@c1b Cash price__ ;; First choice
- @c2 ![calculator-tape] __@c2b Present value__ ;; Market rate
- @c3 ![invoice] __@c3b Credit bills__ ;; Current debt
- @c4 ![report] __@c4b Nontrade__ ;; Sort by date
```

When a seller takes a multi-year note with no interest, or a rate far below the market, [ti1] one note hides both a sale and a loan. [h1] On [h1b] zero-interest and low-rate notes, [h2] the face amount bundles [h2b] the selling price and the financing charge together. [h3] GAAP splits them apart so [h3b] sales revenue equals today's value and the rest becomes interest income over time. [over] Skip that split, and you [ti4] distort two years of income. [ov1] Year 1 sales come out [ov1b] too high, [ov2] while later interest income comes out [ov2b] too low. [ov3] Total income adds up in the end, yet [ov3b] the timing is wrong. [nt] There is a second trap on the same line: [ti2] not every balance sitting in receivables comes from customers. [b1] [b1b] Customer overpayments belong in [b1c] [b1d] current liabilities. [b2] And [b2b] officer loans, affiliate loans, and tax refunds are nontrade items that belong [b2c] [b2d] on separate lines. [four] Four steps keep [ti3] every receivable clean: [c1] [c1b] check cash price, [c2] [c2b] discount to present value, [c3] [c3b] reclassify credit bills, and [c4] [c4b] sort nontrade items. [title] In this video, we'll walk through [gate] the valuation fork, measure [cashprice] a note with a cash price, discount [zeronote] a zero-interest note and [lowrate] a low-rate note, clean up [creditbal] credit balances, sort [nontrade] nontrade items, and finish with [installment] installments on Grizzly Mills Inc.'s balance sheet.

## Which amount measures the sale? (gate)

```screen
# Three questions pick __@ti1 the initial measurement__
fork
- @f1 Is the stated rate __@f1b below the market rate__? | @f1+1.1 No > Face amount
- @f2 Is it due __@f2b* more than one year__ away? | @f2+1.2 No > Face amount allowed
- @f3 Is the regular __@f3b* cash price unknown__? | @f3+1.1 No > Use cash price
- @f4 (end) __@f4b* Present value__ at market rate
--- @yr1
# Notes due within one year __@ti2 skip discounting__
[left 38]
image calendar 1:1 w=450
[right]
big @e1 ASC 606 practical expedient
list plain
- @e2 Payment due within __@e2b* one year__ of sale
- @e3 Seller may keep __@e3b the face amount__
--- @cecl
# Long-term notes still fall under __@ti3 ASC 326 (CECL)__
[left 38]
image loan 1:1 w=450
[right]
big @q1 Current expected credit losses (CECL)
list plain
- @q2 Long-term notes sit at __@q2b amortized cost__
- @q3 __@q3b=yellow* Ineligible__ for the short-term // trade receivable shortcut
```

Start with [ti1] three questions before you touch a present value factor. [f1] First, is the stated rate [f1b] below the market rate? If the rate is fair, record the face amount. [f2] Second, is payment due [f2b] more than one year away? If not, face amount is allowed. [f3] Third, is the regular [f3b] cash selling price unknown? If cash buyers regularly pay a set price, use that price directly. [f4] Only with three yeses do you use [f4b] present value at the market rate. [yr1] Notice [e1] the ASC 606 shortcut: [e2] when cash is due within [e2b] one year of the sale, [e3] sellers may [ti2] skip discounting and keep [e3b] the face amount. [cecl] Also remember [ti3] ASC 326, [q1] current expected credit losses, or CECL. [q2] Long-term notes are carried at [q2b] amortized cost under CECL, [q3] and they are [q3b] ineligible for the short-term trade receivable shortcut.

## Using the cash price (cashprice)

```screen
strip 1
# __@ti1 Grizzly Mills Inc.__ sells a commercial mill
[left 38]
image factory-machine 1:1 w=450
[right]
table Commercial mill, Jan 1, Year 1 | Amount
- @p1 Inventory cost | $85,000
- @p2 Catalog list price | __@p2b=yellow $135,000__
- @p3 Regular cash selling price | ((@p3b $120,000))
- @p4 Two-year zero-interest note | ((@p4b=black $145,200))
text @p5 List price is __@p5b=yellow not what cash buyers pay__
--- @cs
# The cash price splits __@ti2 revenue from interest__
stack max=145200 The $145,200 zero-interest note
- @s1 green 120000 __@s1b* $120,000__ ;; Sales revenue (cash price)
- @s2 gray 25200 __@s2b $25,200__ ;; Interest over two years
eq @s3 $120,000 × 1.10 × 1.10 | @s4 = ((@s4b $145,200))
text @s5 Implicit rate: __@s5b* 10%__ per year
--- @cje
strip done 1 @j2 $120,000
# Opening entry: revenue, discount, __@ti3 and cost__
journal January 1, Year 1
- @j1 Dr __@j1b Notes receivable__ | 145,200
- @j2 Cr __@j2b Sales revenue__ | 120,000
- @j3 Cr __@j3b* Discount on notes receivable__ | 25,200
- @j4 Dr Cost of goods sold | 85,000
- @j5 Cr Inventory | 85,000
--- @cam
# Effective interest grows the note __@ti4 to $145,200__
bridge h=340 max=148000 min=110000 $
- @a1 (start) Jan 1, // Year 1 | 120,000
- @a2 Year 1 // (10%) | ((@a2b +12,000))
- @a3 Year 2 // (10%) | ((@a3b +13,200))
- @a4 (total) Maturity | 145,200
small @a1 The columns start at $110,000
--- @y1je
# December 31, Year 1: __@ti7 amortize $12,000__
journal December 31, Year 1 (10% × $120,000)
- @d1 Dr __@d1b Discount on notes receivable__ | 12,000
- @d2 Cr __@d2b Interest income__ | 12,000
text @d3 Remaining unamortized discount: $25,200 - $12,000 = __@d3b $13,200__
--- @cbs
# Deduct the discount __@ti5* right under the note__
statement Grizzly Mills Inc. ;; Balance sheet, Dec 31, Year 1 |
- @b1 __@b1b Notes receivable__ | $145,200
- @b2 Less: unamortized discount | ((@b2b=black (13,200)))
- @b3 (double) __@b3b=arrow Notes receivable, net__ | ((@b3c $132,000))
note @b4 Contra-asset, never a liability ;; Never show unamortized discount as a __@b4b=yellow* deferred credit__.
--- @mid
# What if the sale closed on __@ti6 July 1__?
[left 38]
image calendar 1:1 w=440
[right]
big @m1 Half a year of Year 1 interest
eq @m2 $120,000 × 10% × 6/12 | @m3 = ((@m3b $6,000))
list plain
- @m4 Year 1 sales revenue: still __@m4b* $120,000__
- @m5 Year 1 interest income: __@m5b $6,000__ // (__@m5c=yellow never in sales__)
```

Work our first note. [ti1] Grizzly Mills Inc. sells a flour mill on January 1, Year 1. [p1] It cost $85,000. [p2] The catalog list price says [p2b] $135,000, [p3] yet buyers regularly pay [p3b] $120,000 cash. [p4] This buyer signs a two-year zero-interest note for [p4b] $145,200. [p5] Skip list price; it is [p5b] not what cash buyers pay. [cs] Use the cash price to split [ti2] revenue from interest. [s1] Sales revenue is [s1b] that cash price, [s2] leaving [s2b] $25,200 as interest. [s3] Add 10% twice [s4] to reach [s4b] the face amount, [s5] so the implicit rate is [s5b] 10% a year. [cje] Book the opening entry: [j1] debit [j1b] Notes receivable at face, [j2] credit [j2b] Sales revenue at the cash price, [j3] credit [j3b] Discount for the rest, [j4] [j5] and record [ti3] cost of goods sold. [cam] Watch carrying value climb [ti4] to maturity: [a1] start at the cash price, [a2] earn [a2b] $12,000 in Year 1, [a3] then 10% of the new balance, [a3b] $13,200, in Year 2, [a4] landing at face value. [y1je] On December 31, Year 1, [ti7] amortize Year 1 interest: [d1] debit [d1b] Discount [d2] and credit [d2b] Interest income, [d3] leaving [d3b] $13,200 left to amortize. [cbs] On the balance sheet, [b1] list [b1b] face value [b2] [ti5] minus [b2b] the remaining discount, [b3] [b3b] netting [b3c] $132,000. [b4] That discount is a contra-asset, never a [b4b] deferred credit. [mid] One twist: if sold on [ti6] July 1, [m1] [m2] half a year earns [m3] [m3b] $6,000 of interest. [m4] Sales stay at [m4b] the cash price, [m5] and [m5b] that interest stays separate, [m5c] never in sales.

## Present value without a cash price (zeronote)

```screen
strip 2
# No cash price? Discount __@ti1 at the market rate__
[left 38]
image calculator-tape 1:1 w=450
[right]
big @z1 Custom mill: __@z1b $133,100__ note // due Dec 31, Year 3
list plain
- @z2 Zero interest; market rate: __@z2b 10%__
- @z3 PV of $1 (3 periods, 10%): __@z3b 0.751315__
eq @z4 $133,100 × 0.751315 | @z5 = ((@z5b $100,000))
--- @zje
# Opening entry: __@ti2 $100,000__ sale, __@ti3 $33,100__ discount
journal January 1, Year 1
- @j1 Dr __@j1b Notes receivable__ | 133,100
- @j2 Cr __@j2b Sales revenue__ | 100,000
- @j3 Cr __@j3b Discount on notes receivable__ | 33,100
text @j4 Each year earns __@j4b* 10% of beginning carrying amount__
--- @ztab
# Effective interest over __@ti4 all three years__
table tight 10% market rate | Beg. value | Interest (10%) | Unamort. disc. | End value
- @r1 Year 1 | $100,000 | @r1b $10,000 | $23,100 | $110,000
- @r2 Year 2 | ((@r2b=black 110,000)) | @r2c ((@r2d 11,000)) | 12,100 | 121,000
- @r3 Year 3 | 121,000 | @r3b 12,100 | 0 | ((@r3c 133,100))
--- @ztr
# Two wrong answers for __@ti5=yellow Year 2 interest__
table Method used | Year 2 interest
- @w1 Straight-line ($33,100 ÷ 3) | ((@w1b=black $11,033)) ;; __@w1c=yellow Not GAAP__
- @w2 10% of $133,100 face value | ((@w2b=black $13,310)) ;; __@w2c=yellow Wrong base__
- @w3 (total) __@w3b=arrow 10% of $110,000 carrying value__ | ((@w3c $11,000))
```

Now suppose Grizzly builds a custom mill with no regular cash price. [z1] The buyer signs a [z1b] $133,100 three-year zero-interest note on January 1, Year 1. [z2] Similar notes pay a [z2b] 10% market rate. [z3] Multiply the face amount by [z3b] this present value factor, [z4] discounting [ti1] at the market rate [z5] to [z5b] $100,000 today. [zje] [j1] Debit [j1b] Notes receivable at face, [j2] credit [j2b] Sales revenue for [ti2] $100,000, [j3] and credit [j3b] Discount for [ti3] the rest. [j4] Each year earns [j4b] 10% of the starting balance. [ztab] Trace [ti4] all three years. [r1] Year 1 earns [r1b] $10,000, lifting carrying value to $110,000. [r2] Year 2 starts at [r2b] that balance [r2c] and earns [r2d] $11,000, reaching $121,000. [r3] Year 3 earns [r3b] $12,100, reaching [r3c] full maturity value. [ztr] Catch two wrong choices for [ti5] Year 2 interest. [w1] Splitting the discount evenly gives [w1b] a flat figure that is [w1c] not effective interest. [w2] Taking 10% of face value gives [w2b] too much on the [w2c] wrong base. [w3] [w3b] Use Year 2's starting balance to get [w3c] $11,000.

## A note with a below-market rate (lowrate)

```screen
# A 2% note when the market __@ti1 wants 10%__
timeline pad=0 0..2.5 w=330
- @t0 0.25 __@t0b Jan 1, Year 1__ ;; $100,000 note, // stated rate 2%
- @t1 1.25 ^ __@t1b Dec 31, Year 1__ ;; $2,000 cash // interest
- @t2 2.25 __@t2b Dec 31, Year 2__ ;; $2,000 interest // + $100,000 principal
text @t3 Discount __@t3b* every cash flow__ at 10%
--- @lcalc
strip done 2 @p3b $86,116
# Discount principal and interest __@ti2 separately__
table Cash flows at 10% (2 periods) | Factor | Value
- @p1 $100,000 principal at Year 2 | 0.826446 | ((@p1b $82,645))
- @p2 $2,000 interest each Dec 31 | __@p2c 1.735537__ | ((@p2b 3,471))
- @p3 (double) __@p3c=arrow Sales revenue__ | | ((@p3b $86,116))
note @p4 Ordinary annuity, not annuity due ;; Year-end interest uses 1.735537, __@p4b=yellow* never 1.909091__.
--- @lje
# Opening entry for __@ti3 the 2% note__
journal January 1, Year 1
- @j1 Dr __@j1b Notes receivable__ | 100,000
- @j2 Cr __@j2b Sales revenue__ | 86,116
- @j3 Cr __@j3b Discount on notes receivable__ | 13,884
--- @ly1
# Year 1 interest combines __@ti4 cash and discount__
eq @e0 10% × $86,116 = ((@e0b $8,612))
journal December 31, Year 1
- @e1 Dr __@e1b Cash__ | 2,000
- @e2 Dr __@e2b* Discount on notes receivable__ | 6,612
- @e3 Cr __@e3b Interest income__ | 8,612
--- @lbr
# Discount amortization lifts the note __@ti5 to $100,000__
bridge h=340 max=102000 min=80000 $
- @u1 (start) Jan 1, // Year 1 | 86,116
- @u2 Year 1 // amort. | ((@u2b +6,612))
- @u3 Year 2 // amort. | ((@u3b +7,272))
- @u4 (total) Maturity | 100,000
small @u1 Year 1 ending balance: $92,728. Columns start at $80,000.
```

What if a note pays some interest, yet far below market? [t0] On [t0b] January 1, Year 1, Grizzly takes a $100,000 two-year note at 2% when the market [ti1] wants 10%. [t1] Cash interest of $2,000 arrives [t1b] each year-end, [t2] with the $100,000 principal at [t2b] the end of Year 2. [t3] Discount [t3b] every cash flow at 10%, not 2%. [lcalc] Measure both pieces [ti2] separately. [p1] Discounting principal at 10% gives [p1b] $82,645. [p2] Discounting the $2,000 annual payments with [p2c] the ordinary annuity factor gives [p2b] $3,471. [p3] [p3c] Add them together for [p3b] $86,116 of sales revenue. [p4] Because interest arrives at year-end, [p4b] never pick the annuity due factor. [lje] Book [ti3] the opening entry: [j1] debit [j1b] Notes receivable at face, [j2] credit [j2b] Sales revenue at present value, [j3] and credit [j3b] Discount for the gap. [ly1] At December 31, Year 1, [e0] 10% of the carrying amount gives [e0b] $8,612 of interest income. [e1] Collect [e1b] $2,000 cash, [e2] amortize [e2b] $6,612 of discount, [e3] and credit [e3b] Interest income, [ti4] blending both parts. [lbr] Watch the carrying amount climb [ti5] to $100,000: [u1] start at present value, [u2] add [u2b] Year 1 amortization to pass $92,000, [u3] then add [u3b] Year 2 amortization [u4] to hit maturity.

## Customer credit balances (creditbal)

```screen
strip 3
# Grizzly Mills Inc.'s ledger __@ti1 mixes four items__
[left 36]
image bills 1:1 w=420
[right]
table Control account, Dec 31 | Amount
- @c1 Customer debits | $260,000
- @c2 Customer credits | __@c2b=yellow (14,000)__
- @c3 President advance | 12,000
- @c4 Tax refund | 8,000
- @c5 (total) Control total | ((@c5b=black $266,000))
--- @cb2
# Credit balances are __@ti2* a current liability__
[left 38]
image coin-sprout 1:1 w=440
[right]
big @k1 Why a customer shows a credit
list plain
- @k2 __@k2b Overpaid__ or paid ahead
- @k3 Returned goods __@k3b after paying__
- @k4 __@k4b=yellow* Never net__ against other buyers
- @k5 Grizzly Mills Inc. owes them cash: // __@k5b* current liability__
--- @cbje
# Reclassify the $14,000 __@ti4 to liabilities__
journal December 31, Year 2
- @x1 Dr __@x1b Accounts receivable__ | 14,000
- @x2 Cr __@x2b* Customer credit balances__ | 14,000
text @x3 Restores gross customer receivables to __@x3b $260,000__
--- @cb3
strip done 3 @t3b $14,000 liab.
# Clean up __@ti3 trade receivables, net__
table Allowance on customer accounts: $10,000 | Amount | Section
- @t1 Customer debit balances | $260,000 | Trade AR, gross
- @t2 Less: allowance for credit losses | (10,000) | Contra-asset
- @t3 (total) __@t3c=arrow Trade accounts receivable, net__ | ((@t3d $250,000)) | Current asset
- @t4 Customer credit balances | ((@t3b=black $14,000)) | __@t4b* Current liability__
```

Now clean up a messy receivables account. [c5] On December 31, Year 2, Grizzly's control account shows [c5b] $266,000, [ti1] mixing four items. [c1] Customers owe $260,000 of debits. [c2] Other customers hold [c2b] $14,000 of credits. [c3] Also inside sit a $12,000 president advance due Year 4 [c4] and an $8,000 tax refund due in four months. [cb2] Fix credit balances first. [k1] A buyer gets a credit when it [k2] [k2b] overpays, pays ahead, [k3] or returns goods [k3b] after paying. [k4] You [k4b] never net them against other buyers, because one overpayment does not pay another buyer's bill. [k5] Grizzly owes that cash, so it is [ti2] [k5b] a current liability. [cbje] Reclassify it [ti4] at year-end: [x1] debit [x1b] Accounts receivable [x2] and credit [x2b] Customer credit balances for $14,000, [x3] restoring gross customer debits to [x3b] $260,000. [cb3] With a $10,000 allowance, compute [ti3] net trade receivables: [t1] customer debits [t2] less the allowance [t3] [t3c] equal [t3d] $250,000 net, [t4] while [t3b] the credit balances move to [t4b] current liabilities.

## Nontrade receivables (nontrade)

```screen
strip 4
# Nontrade receivables stay __@ti1 apart from customers__
cards h=175
- @n1 ![boss] __@n1b* Officers and staff__ ;; Advances and loans
- @n2 ![tax-return] __@n2b* Tax refunds__ ;; Government claims
- @n3 ![warehouse] __@n3b* Property sales__ ;; Notes for PP&E
text @n4 Never bury nontrade items inside __@n4b=yellow general accounts receivable__
--- @nt2
# Due date sets __@ti2 current or noncurrent__
table tight Grizzly Mills Inc.'s nontrade items | Amount | Due | Section
- @m1 Income tax refund | $8,000 | 4 months | @m1b __@m1c Current__
- @m2 Loan to affiliate | 25,000 | June 30, Year 3 | @m2b __@m2c* Current (separate)__
- @m3 Advance to president | 12,000 | Year 4 | @m3b __@m3c* Noncurrent (separate)__
- @m4 Warehouse sale note | 50,000 | Dec 31, Year 5 | @m4b __@m4c Noncurrent__
--- @nt3
# Related parties are __@ti3* always shown separately__
[left 38]
image office 1:1 w=450
[right]
big @o1 Two claims get their own lines
list plain
- @o2 __@o2b* President advance ($12,000)__: // separate noncurrent line
- @o3 __@o3b* Affiliate loan ($25,000)__: // separate current line
- @o4 Readers need to see __@o4b related-party claims__ // apart from outside buyers
```

Next, sort the nontrade receivables. [n1] [n1b] Loans to officers and staff, [n2] [n2b] tax refunds, [n3] and [n3b] notes from selling PP&E do not come from customer sales. [n4] Keep them [ti1] apart from [n4b] general accounts receivable. [nt2] Classify each one [ti2] by when cash arrives. [m1] The $8,000 tax refund arrives in four months, [m1b] so it is [m1c] current. [m2] Suppose Grizzly also lent $25,000 to an affiliate due June 30, Year 3: [m2b] due within a year, so it is [m2c] current and separate. [m3] The president advance is due Year 4, [m3b] making it [m3c] noncurrent and separate. [m4] And a $50,000 note from selling a warehouse, due Year 5, [m4b] is [m4c] noncurrent. [nt3] Remember the rule: claims from officers, staff, and affiliates are [ti3] always shown separately. [o1] Even with [o3] [o3b] the affiliate loan current and [o2] [o2b] the officer advance noncurrent, [o4] readers must see [o4b] related-party claims clearly apart from outside customers.

## Installments and the balance sheet (installment)

```screen
# Customer installments follow __@ti1 normal trade terms__
[left 38]
image tractor 1:1 w=450
[right]
big @i1 Grizzly Mills Inc. sells on // __@i1b 24-month installments__
list plain
- @i2 Total customer installment notes: __@i2b $300,000__
- @i3 Due after Dec 31, Year 3: __@i3b $110,000__
- @i4 Matches industry practice: // __@i4b* all $300,000 is current__
--- @in2
# Compare customer terms with __@ti2 nontrade notes__
buckets h=190
- @k1 ![handshake] Customer installment notes
  - @k1b Follow normal trade practice
  - @k1c __@k1d* All $300,000 is current__, // even past one year
- @k2 ![warehouse] Nontrade receivables
  - @k2b Follow the __@k2c* strict one-year test__
  - @k2d Noncurrent total: // __@k2e $12,000 + $50,000 = $62,000__
--- @bs1
# Current assets on __@ti3 Grizzly Mills Inc.'s balance sheet__
statement Grizzly Mills Inc. ;; Current receivables, Dec 31, Year 2 |
- @s1 __@s1b Trade accounts receivable, net__ | $250,000
- @s2 Installment trade receivables | ((@s2b $300,000))
- @s3 Tax refund ($8,000) and affiliate loan ($25,000) | ((@s3b=black 33,000))
- @s4 (total) Total current receivables | $583,000
--- @bs2
strip done 4 @s8 All sorted
# Noncurrent receivables and __@ti4 current liabilities__
statement Grizzly Mills Inc. ;; Dec 31, Year 2 |
- @s5 (label) __@s5b Noncurrent assets__ |
- @s6 > Officer advance ($12,000) and warehouse note ($50,000) | ((@s6b $62,000))
- @s7 (label) __@s7b Current liabilities__ |
- @s8 > Customer credit balances | ((@s8b=black $14,000))
```

Finish with one favorite exception: customer installment receivables. [i1] Suppose Grizzly also sells mills on [i1b] 24-month installments, which match [ti1] normal trade terms in its industry. [i2] Customers owe [i2b] $300,000, [i3] including [i3b] $110,000 due after Year 3. [i4] Do you split out that late part as noncurrent? No: because the terms fit normal trade practice, [i4b] the whole balance is current. [in2] Put both rules side by side. [k1] [k1b] Customer installments under normal terms stay [k1c] [k1d] 100% current, even past one year. [k2] [ti2] Nontrade notes follow [k2b] [k2c] the strict one-year test, [k2d] making noncurrent receivables [k2e] $62,000. [bs1] Look at [ti3] current receivables on the balance sheet: [s1] [s1b] net trade accounts, [s2] all [s2b] $300,000 of installments, [s3] and [s3b] $33,000 of separate current nontrade claims, [s4] totaling $583,000. [bs2] Below that, [s5] [s5b] noncurrent assets hold [s6] [s6b] $62,000, [s7] and [ti4] [s7b] current liabilities hold [s8] [s8b] $14,000 of customer credit balances.

## The whole thing on one screen (recap)

```screen
# Notes for sales, and __@ti1 receivables cleanup__
recap
- @r1 :tag: Cash price | Regular cash price and __@z1* implicit rate__
- @r2 :calculator: No cash price | Discount all payments at __@z2* market rate__
- @r3 :clock: One-year rule | ASC 606: __@z3* face amount__ within 1 year
- @r4 :percent: Note discount | Direct __@z4* contra-asset__ under note
- @r5 :receipt: Credit balances | Move to __@z5* current liabilities__, never net
- @r6 :users: Nontrade vs. trade | Nontrade: 1-year test; trade installments __@z6* current__
```

Here is [ti1] the whole map on one screen. [r1] When a low-rate note has a regular cash price, book revenue there and use the [z1] implicit rate. [r2] Without one, discount every payment at the [z2] market rate. [r3] Under ASC 606, notes due within one year may stay at [z3] face amount. [r4] Show unamortized discount as a [z4] contra-asset under the note. [r5] Reclassify customer credit balances to [z5] current liabilities. [r6] Sort nontrade claims by due date on separate lines, while normal customer installments stay [z6] current.

## Where to go next (outro)

Separate the sale from the loan, and keep customer debits apart from overpayments and nontrade claims, and every balance sheet line falls into place. [links] The full Cash and Receivables chapter is free on cpabear.com, with practice questions and simulations. [next] In the next video, we open inventory with shipping terms and consignment to decide whose goods belong on the balance sheet. [date] See you there.
