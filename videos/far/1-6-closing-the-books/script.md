---
number: 1.6
title: Closing the books
subtitle: Contra accounts, normal balances, and resetting for a new year
bear: journal
voice: Rob
spoken: shine
strip: Normal balances | Contra accounts | Closing entries | Post-closing
links: Types of Accounts: the chapter and its practice questions
---

## Resetting the scorecard at year-end (hook)

```screen
# Closing resets __@ti1 one year's accounts__
[left 42]
image closing-books-funnel 4:3 w=540
[right]
list plain
- @h1 Revenues, expenses, gains, and losses // go __@h1b* back to zero__
- @h2 Their net result flows into // __@h2b* retained earnings__
- @h3 Balance sheet accounts __@h3b carry forward__ // into the next year
--- @why
# First, know __@ti2 which side each account sits on__
[left 38]
image scale 1:1 w=460
[right]
list plain
- @w1 Every account has a __@w1b normal balance__: // debit or credit
- @w2 A __@w2b* contra account__ sits on // the opposite side from its partner
- @w3 Put one in the wrong column, // and __@w3b=yellow the close breaks__
```

At year-end, a company closes its books. [ti1] Closing resets [h1] one year's performance accounts [h1b] back to zero so next year starts clean. [h2] Everything inside them funnels into one permanent home: [h2b] retained earnings. [h3] Every balance sheet account keeps its balance and [h3b] carries forward into the new year. [why] Before you close a single account, though, you must know [ti2] which side each account sits on. [w1] Every account has a [w1b] normal balance, either debit or credit. [w2] And [w2b] contra accounts sit on the opposite side from their partner. [w3] Put even one in the wrong column, or close a permanent account by mistake, and [w3b] retained earnings come out wrong. [title] In this video, we'll walk through a full year-end close for one company. We'll start with [normal] normal balances and the trial balance, then work through [contra] all four contra account types. Next, we'll [sort] separate temporary from permanent accounts, [close1] close through Income Summary, [close2] update retained earnings, [traps] avoid three exam traps, and [post] verify the post-closing trial balance.

## Normal balances and the trial balance (normal)

```screen
strip 1
# Grizzly Bakery Co. on __@ti1 December 31, Year 2__
[left 38]
image bakery 1:1 w=460
[right]
list plain
- @g1 Sells bread and pastries // to __@g1b local cafes__
- @g2 All Year 2 adjusting entries // are __@g2b already posted__
- @g3 Now it is ready for // __@g3b* closing entries__
--- @dlr
# Use __@ti2 DEALER__ for normal balances
buckets h=160
- @d0 ![scale] __@d0b* Normal debit: DEA__
  - @d1 **D**ividends and drawings
  - @d2 **E**xpenses and losses
  - @d3 **A**ssets
- @c0 ![ledger] __@c0b* Normal credit: LER__
  - @c1 **L**iabilities
  - @c2 **E**quity
  - @c3 **R**evenues and gains
--- @eqs
# The __@ti5 accounting equation__ explains DEALER
stack max=100 __@q1 Assets = Liabilities + Equity__
- @q2 green 50 __@q2b Left side: Debit up__ ;; Assets
- @q3 gray 50 __@q3b Right side: Credit up__ ;; Liabilities and equity
text @q4 Revenues raise equity (credit); __@q4b expenses lower it (debit)__
--- @tb1
# Adjusted trial balance: __@ti3 debit column__
table Grizzly Bakery Co., Debit Balances | Amount
- @a1 Cash ($85k), receivables ($95k), inv. ($70k), equip. ($240k) | $490,000
- @a2 __@a2b Note discount ($5k)__ and __@a2c treasury stock ($20k)__ | 25,000
- @a3 Dividends ($30k) and __@a3b contra-revenues ($20k)__ | 50,000
- @a4 Cost of goods sold ($260k) and __@a4b operating exp. ($150k)__ | 410,000
- @a5 (double) __@a5b=arrow Total debits__ | ((@a5c $975,000))
--- @tb2
strip done 1 @b5c $975,000
# Adjusted trial balance: __@ti4 credit column__
table Grizzly Bakery Co., Credit Balances | Amount
- @b1 __@b1b Allowance ($5k)__ and __@b1c accum. depr. ($65k)__ | $70,000
- @b2 Payables ($55k), note ($60k), bonds ($100k), __@b2b prem. ($6k)__ | 221,000
- @b3 Common stock ($80k), __@b3b Jan 1 RE ($110k)__, __@b3c AOCI ($9k)__ | 199,000
- @b4 Sales revenue ($470k) and __@b4b gain on oven ($15k)__ | 485,000
- @b5 (double) __@b5b=arrow Total credits__ | ((@b5c $975,000))
```

Meet Grizzly Bakery Co., which sells fresh bread and pastries to [g1] [g1b] local cafes. It's [ti1] December 31, Year 2. [g2] All adjusting entries are [g2b] already in the ledger, [g3] so the company is ready for [g3b] closing entries. [dlr] Anchor every normal balance with [ti2] {DEALER|dealer}. [d0] [d0b] {DEA|D E A} means normal debit: [d1] dividends, [d2] expenses and losses, [d3] and assets. [c0] [c0b] {LER|L E R} means normal credit: [c1] liabilities, [c2] equity, [c3] and revenues and gains. [eqs] You never have to memorize that table: [ti5] the accounting equation explains {DEALER|dealer}. [q1] Assets equal liabilities plus equity. [q2] Assets sit on the left, so [q2b] debits raise them. [q3] Liabilities and equity sit on the right, so [q3b] credits raise them. [q4] Revenues raise equity with credits; [q4b] expenses lower equity with debits. [tb1] Scan the [ti3] debit column of the adjusted trial balance. [a1] Cash, receivables, inventory, and equipment total $490,000. [a2] Notice two non-assets sitting here with debit balances: [a2b] a note discount and [a2c] treasury stock. [a3] Below them sit dividends and [a3b] contra-revenues, [a4] plus cost of goods sold and [a4b] operating expenses. [a5] [a5b] Total debits reach [a5c] $975,000. [tb2] Now scan the [ti4] credit column. [b1] Two credit accounts reduce assets: [b1b] an allowance for credit losses and [b1c] accumulated depreciation. [b2] Next come payables, a note, bonds, and [b2b] a bond premium. [b3] Equity holds common stock, [b3b] January 1 retained earnings, and [b3c] accumulated other comprehensive income, or AOCI. [b4] Last are sales revenue and [b4b] a gain on selling an oven. [b5] [b5b] Total credits match at [b5c] $975,000.

## Four kinds of contra accounts (contra)

```screen
strip 2
# Four contra families take __@ti0 the opposite side__
cards h=180
- @f0 ![oven] __@f0b Assets__ ;; Credit contra
- @f1 ![bond] __@f1b Liabilities__ ;; Debit contra
- @f2 ![buy-back] __@f2b Equity__ ;; Debit contra
- @f3 ![register] __@f3b Revenue__ ;; Debit contra
--- @ca
# Contra-assets carry __@ti1 a credit balance__
[left 38]
image oven 1:1 w=440
[right]
list plain
- @ca0 They reduce __@ca0b a related asset__
- @ca1 Receivables: $95,000 less // __@ca1b $5,000 allowance__ = __@ca1c $90,000__
- @ca2 Equipment: $240,000 less // __@ca2b $65,000 accum. depr.__ = __@ca2c $175,000__
--- @cat
# Total assets are __@ti5 net of contra-assets__
statement Grizzly Bakery Co. ;; Assets check, December 31, Year 2 | Amount
- @ct1 Cash ($85,000) and inventory ($70,000) | $155,000
- @ct2 Accounts receivable, net | 90,000
- @ct3 Equipment, net | 175,000
- @ct4 (double) __@ct4b=arrow Total assets__ | ((@ct4c $420,000))
--- @cl
# Contra-liability vs. __@ti2 adjunct account__
[left 38]
image bond 1:1 w=440
[right]
list plain
- @cl1 Note discount ($5,000): // __@cl1b* contra-liability__ (debit, subtracts)
- @cl2 Bond premium ($6,000): // __@cl2b* adjunct account__ (credit, adds)
- @cl3 Never subtract __@cl3b=yellow a bond premium__
--- @clt
# Total liabilities after __@ti6 discount and premium__
statement Grizzly Bakery Co. ;; Liabilities check, Year 2 | Amount
- @lt1 Accounts ($45k) and dividends payable ($10k) | $55,000
- @lt2 Note payable ($60,000 __@lt2b - $5,000 discount__) | 55,000
- @lt3 Bonds payable ($100,000 __@lt3b + $6,000 premium__) | 106,000
- @lt4 (double) __@lt4b=arrow Total liabilities__ | ((@lt4c $216,000))
--- @ce
# Contra-equity reduces __@ti3 total equity__
[left 38]
image buy-back 1:1 w=460
[right]
list plain
- @ce1 Treasury stock is the company's // __@ce1b own reacquired shares__
- @ce2 It carries a __@ce2b* normal debit balance__
- @ce3 It is __@ce3b=yellow never an asset__ and // __@ce3c=yellow never an expense__
--- @cr
# Contra-revenue lowers __@ti4 gross sales to net sales__
[left 38]
image register 1:1 w=440
[right]
list plain
- @cr1 Gross sales revenue: __@cr1b $470,000__
- @cr2 Less returns and allowances: __@cr2b ($12,000)__
- @cr3 Less early-payment discounts: __@cr3b ($8,000)__
--- @crt
strip done 2 @rt4c $450,000
# Freight-out is __@ti7=yellow not contra-revenue__
statement Grizzly Bakery Co. ;; Net sales, Year 2 | Amount
- @rt1 Gross sales revenue | $470,000
- @rt2 Less returns ($12,000) and discounts ($8,000) | (20,000)
- @rt3 (double) __@rt3b=arrow Net sales__ | ((@rt4c $450,000))
text @rt5 Freight-out ($10,000) is __@rt5b=yellow* a selling expense__
```

Every contra account sits on [ti0] the opposite side of its partner, so statements show both cost and reduction. [f0] [f0b] Contra-assets take credits, [f1] [f1b] contra-liabilities take debits, [f2] [f2b] contra-equity takes debits, [f3] and [f3b] contra-revenues take debits too. [ca] [ca0] Start with contra-assets, which carry [ti1] credit balances to reduce [ca0b] an asset. [ca1] Receivables of $95,000 minus [ca1b] the $5,000 allowance leave [ca1c] $90,000. [ca2] Equipment of $240,000 minus [ca2b] $65,000 of accumulated depreciation leaves [ca2c] $175,000. [cat] Put all assets together [ti5] net of contra-assets: [ct1] cash and inventory, [ct2] net receivables, [ct3] and net equipment [ct4] give [ct4b] total assets of [ct4c] $420,000. [cl] Second, contrast a contra-liability with [ti2] an adjunct account. [cl1] The $5,000 note discount is a [cl1b] contra-liability with a debit balance that lowers the note. [cl2] The $6,000 bond premium is an [cl2b] adjunct account with a credit balance that adds to the bonds. [cl3] Never subtract [cl3b] a bond premium. [clt] Check total liabilities after [ti6] discount and premium: [lt1] payables are $55,000, [lt2] the note is $55,000 [lt2b] net of discount, [lt3] and the bonds are $106,000 [lt3b] with the premium, [lt4] giving [lt4b] [lt4c] $216,000 total. [ce] Third, contra-equity reduces [ti3] total equity. [ce1] Treasury stock is the bakery's [ce1b] own reacquired shares. [ce2] It carries a [ce2b] normal debit balance, [ce3] and because a company cannot own itself, it is [ce3b] never an asset and [ce3c] never an expense. [cr] Fourth, contra-revenues have debit balances that lower [ti4] gross sales to net sales. [cr1] Start with [cr1b] $470,000 of gross sales, [cr2] subtract [cr2b] $12,000 of returns and allowances, [cr3] and subtract [cr3b] $8,000 of sales discounts. [crt] [rt1] Gross sales [rt2] minus both contra-revenues [rt3] give [rt4c] $450,000 of [rt3b] net sales. [rt5] Watch the exam trap: $10,000 of freight-out to deliver bread is [ti7] not contra-revenue; it's [rt5b] a selling expense, because it does not cut the price customers pay.

## Temporary or permanent? (sort)

```screen
strip 3
# Sort every account into __@ti1 two buckets__
buckets h=155
- @t0 ![receipts] __@t0b* Temporary (nominal)__
  - @t1 Revenues, contra-revenues, gains
  - @t2 Expenses and losses
  - @t3 Dividends (closed directly)
- @p0 ![moved-accounts] __@p0b* Permanent (real)__
  - @p1 Assets and contra-assets
  - @p2 Liabilities, discounts, premiums
  - @p3 Equity, AOCI, treasury stock
--- @dec
# Two questions sort __@ti2 any tricky account__
stairs
- @f1 Measures one year's // income or payouts? | @f1n No > Permanent
- @f2 Part of net income, // not a dividend? | @f2y No > Direct to RE
- @f3 (end) Close via // Income Summary
```

Now sort the trial balance into [ti1] two buckets. [t0] [t0b] Temporary, or nominal, accounts reset to zero on December 31: [t1] revenues, contra-revenues, and gains, [t2] expenses and losses, [t3] and dividends. [p0] [p0b] Permanent, or real, accounts stay on the balance sheet and carry into Year 3: [p1] assets and contra-assets, [p2] liabilities, discounts, and premiums, [p3] plus equity, AOCI, and treasury stock. [dec] Whenever you hesitate on [ti2] a tricky account, walk down two steps. [f1] First, does it measure one year's income or owner payouts? [f1n] If no, it's permanent and stays open. [f2] Second, is it part of net income rather than a dividend? [f2y] If no, close it straight to retained earnings. [f3] If yes, close it through Income Summary.

## Closing through Income Summary (close1)

```screen
# Step 1: close __@ti1 credit-balance__ temporary accounts
journal December 31, Year 2
- @j1 Dr __@j1b Sales revenue__ | ((@j1c 470,000))
- @j2 Dr __@j2b Gain on sale of oven__ | ((@j2c 15,000))
- @j3 Cr __@j3b* Income Summary__ | ((@j3c 485,000))
text @j4 Both accounts now sit at __@j4b zero__
--- @st2
# Step 2: close __@ti2 debit-balance__ temporary accounts
journal December 31, Year 2
- @k1 Dr __@k1b* Income Summary__ | ((@k1c 430,000))
- @k2 Cr __@k2b Sales returns ($12k) & discounts ($8k)__ | 20,000
- @k3 Cr __@k3b Cost of goods sold__ | 260,000
- @k4 Cr __@k4b Operating, freight-out, & depr. exp.__ | 150,000
--- @isum
# Income Summary holds __@ti3 exact net income__
tacct Income Summary
- @s1 left Contra-revenues & expenses | ((@s1b=black 430,000))
- @s2 right Revenues & gain | ((@s2b=black 485,000))
- @s3 right (total) __@s3b* Credit balance = net income__ | ((@s3c 55,000))
--- @dir
# You can also skip __@ti4 Income Summary__
[left 42]
image closing-books-funnel 4:3 w=520
[right]
list plain
- @x1 Many companies post __@x1b one compound entry__
- @x2 Debit every revenue and gain; // credit every __@x2b contra-revenue and expense__
- @x3 The difference lands in retained earnings: // the __@x3b* exact same $55,000__
```

Now record the closing entries by posting to each account's opposite side. [j1] Step 1 closes [ti1] credit-balance temporary accounts. Debit [j1b] sales revenue for [j1c] $470,000, [j2] and debit [j2b] the oven gain for [j2c] $15,000. [j3] Credit [j3b] Income Summary for [j3c] $485,000. [j4] Both accounts are now [j4b] zero. [st2] Step 2 closes [ti2] debit-balance income statement accounts. [k2] Credit [k2b] both contra-revenues for $20,000, [k3] credit [k3b] cost of goods sold for $260,000, [k4] and credit [k4b] operating expenses, freight-out, and depreciation for $150,000. [k1] Debit [k1b] Income Summary for [k1c] $430,000. [isum] Check the Income Summary T-account. [s2] Credits are [s2b] $485,000; [s1] debits are [s1b] $430,000. [s3] The [s3b] credit balance of [s3c] $55,000 equals [ti3] exact net income. [dir] Notice you can also skip [ti4] Income Summary entirely. [x1] Many companies close with [x1b] one compound entry: [x2] debit every revenue and gain, credit every [x2b] contra-revenue and expense, [x3] and plug the net income straight into retained earnings for [x3b] the exact same $55,000.

## Into retained earnings (close2)

```screen
# Step 3: move __@ti1 net income__ to retained earnings
journal December 31, Year 2
- @m1 Dr __@m1b Income Summary__ | ((@m1c 55,000))
- @m2 Cr __@m2b* Retained earnings__ | ((@m2c 55,000))
--- @loss
# What if the bakery had __@ti4 a net loss__?
[left 38]
image worried 1:1 w=440
[right]
list plain
- @l1 Expenses exceed revenues, leaving // Income Summary with a __@l1b=yellow debit balance__
- @l2 Step 3 flips: debit __@l2b* retained earnings__, // credit Income Summary
- @l3 A net loss __@l3b shrinks__ retained earnings
--- @div
# Step 4: close __@ti2 dividends__ directly
[left 38]
image shareholders 4:3 w=500
[right]
journal December 31, Year 2
- @n1 Dr __@n1b* Retained earnings__ | ((@n1c 30,000))
- @n2 Cr __@n2b Dividends__ | ((@n2c 30,000))
[full]
text @n3 Dividends __@n3b=yellow* never__ pass through Income Summary
--- @re
strip done 3 @r3 $135,000
# Retained earnings roll to __@ti3 $135,000__
bridge h=380 $
- @r0 (start) Retained earnings, // Jan 1, Year 2 | 110,000
- @r1 (green) Net income | +55,000
- @r2 Dividends | -30,000
- @r3 (total) Retained earnings, // Dec 31, Year 2 | 135,000
```

Next, empty Income Summary and dividends into retained earnings. [m1] Step 3 debits [m1b] Income Summary for [m1c] $55,000 [m2] and credits [m2b] retained earnings for [m2c] $55,000, moving [ti1] net income into equity. [loss] What if the year had ended in [ti4] a net loss? [l1] When expenses exceed revenues, Income Summary holds a [l1b] debit balance. [l2] So Step 3 flips: debit [l2b] retained earnings and credit Income Summary, [l3] which [l3b] shrinks equity instead of growing it. [div] Step 4 closes [ti2] dividends. [n1] Debit [n1b] retained earnings for [n1c] $30,000, [n2] and credit [n2b] dividends for [n2c] $30,000. [n3] Because dividends are owner payouts, not expenses, they [n3b] never pass through Income Summary. [re] Follow the rollforward. [r0] Retained earnings started Year 2 at $110,000. [r1] Closing adds $55,000 of net income, [r2] and subtracts $30,000 of dividends. [r3] Retained earnings end December 31, Year 2 at [ti3] $135,000.

## Three closing traps on the exam (traps)

```screen
# Trap 1: __@ti1=yellow do not close__ treasury stock
tacct Retained earnings (correct)
- @t1 left Dividends | 30,000
- @t2 right Jan 1 balance | 110,000
- @t3 right Net income | 55,000
- @t4 right (total) Dec 31 balance | ((@t4b $135,000))
text @t5 Close treasury stock ($20k) by mistake, and RE drops to __@t5b=yellow $115,000__
--- @tr1b
# Treasury stock stays open in __@ti5 total equity__
[left 38]
image buy-back 1:1 w=440
[right]
list plain
- @u1 Treasury stock ($20,000) is // __@u1b* permanent contra-equity__
- @u2 It carries forward into Year 3 // __@u2b untouched by closing__
- @u3 It reduces total equity, // __@u3b=yellow not retained earnings__
--- @tr2
# Trap 2: __@ti2 dividends__ vs. __@ti3 dividends payable__
cards h=230
- @d1 ![shareholders] __@d1b* Dividends ($30,000)__ ;; Temporary debit: // __@d1c closed to zero__
- @d2 ![bills] __@d2b* Dividends payable ($10,000)__ ;; Permanent liability: // __@d2c stays open until paid__
--- @tr3
# Trap 3: __@ti4 AOCI__ stays apart from retained earnings
[left 38]
image bond 1:1 w=440
[right]
list plain
- @o1 Other comprehensive income (__@o1b OCI__) // skips net income
- @o2 It closes to __@o2b* AOCI__, // never to retained earnings
- @o3 The $9,000 AOCI balance // __@o3b carries into Year 3__
```

Watch three classic exam traps. [t1] First, [ti1] never close treasury stock. [t2] Retained earnings start at $110,000, [t3] add $55,000 of net income, subtract $30,000 of dividends, [t4] and end at [t4b] $135,000. [t5] Close the $20,000 of treasury stock by mistake, and you wrongly drop to [t5b] $115,000. [tr1b] Why does treasury stock stay open in [ti5] total equity? [u1] Because it is [u1b] permanent contra-equity. [u2] Closing leaves it [u2b] completely untouched, [u3] and it deducts from total equity, [u3b] never retained earnings. [tr2] Second, separate [ti2] dividends from [ti3] dividends payable. [d1] [d1b] Dividends are temporary and [d1c] close to zero. [d2] [d2b] Dividends payable are cash still owed to shareholders, a permanent liability that [d2c] stays open until paid. [tr3] Third, keep [ti4] AOCI apart from retained earnings. [o1] Other comprehensive income, or [o1b] OCI, skips net income. [o2] It closes into [o2b] AOCI, never retained earnings, [o3] and the $9,000 AOCI balance [o3b] carries straight into Year 3.

## The post-closing trial balance (post)

```screen
strip 4
# Post-closing debits: __@ti1 only permanent accounts__
table Post-Closing Trial Balance, Debits | Debit
- @p1 Cash ($85k), AR ($95k), inventory ($70k) | $250,000
- @p2 Equipment | 240,000
- @p3 __@p3b Note discount ($5k)__ and __@p3c treasury stock ($20k)__ | 25,000
- @p4 (double) __@p4b=arrow Total debits__ | ((@p4c $515,000))
--- @pcr
# Post-closing credits: __@ti4 updated retained earnings__
table Post-Closing Trial Balance, Credits | Credit
- @q1 __@q1b Allowance ($5k)__ and __@q1c accum. depr. ($65k)__ | $70,000
- @q2 Payables ($55k), note ($60k), bonds ($100k), prem. ($6k) | 221,000
- @q3 Common stock ($80k), __@q3b* RE ($135k)__, __@q3c AOCI ($9k)__ | 224,000
- @q4 (double) __@q4b=arrow Total credits__ | ((@q4c $515,000))
--- @chk
# The equation balances __@ti2 net of contra accounts__
stack max=420000 Assets, net of contra-assets: __@e1b $420,000__
- @e1 gray 155000 $155,000 ;; Cash & inv.
- @e1c gray 90000 $90,000 ;; Net AR
- @e1d gray 175000 $175,000 ;; Net equip.
stack max=420000 Liabilities and equity, net of contra accounts: __@e3c $420,000__
- @e2 gray 216000 $216,000 ;; Net liabilities
- @e3 green 204000 __@e3b $204,000__ ;; Equity (with AOCI, less treasury)
--- @gap
strip done 4 @f3b $420,000
# Why does the trial balance total __@ti3 $515,000__?
[left 38]
image ledger 1:1 w=440
[right]
list plain
- @f1 Post-closing debits and credits: // __@f1b $515,000__
- @f2 Permanent contra accounts add // __@f2b $95,000__ to both columns
- @f3 Subtracting them gives true assets: // __@f3b* $420,000__
```

After closing, run the post-closing trial balance. Every temporary account is gone, leaving [ti1] only permanent accounts. [p1] On the debit side sit cash, receivables, and inventory, [p2] equipment, [p3] plus [p3b] the note discount and [p3c] treasury stock. [p4] [p4b] Debits total [p4c] $515,000. [pcr] Check credits, now carrying [ti4] updated retained earnings. [q1] Here sit [q1b] the allowance and [q1c] accumulated depreciation, [q2] payables, debt, and bond premium, [q3] plus common stock, new [q3b] retained earnings of $135,000, and [q3c] AOCI. [q4] [q4b] Credits tie at [q4c] $515,000. [chk] Now verify the equation [ti2] net of contra accounts. [e1] Cash and inventory, [e1c] net receivables, [e1d] and net equipment total [e1b] $420,000. [e2] Net liabilities are $216,000. [e3] Equity with AOCI minus treasury stock equals [e3b] $204,000, so both bars match at [e3c] $420,000. [gap] Why does the trial balance total [ti3] $515,000 instead? [f1] Because debits and credits both sit at [f1b] $515,000, [f2] while permanent contra accounts put [f2b] $95,000 on the opposite side of their partners. [f3] Net them out, and you land on [f3b] $420,000 of true assets.

## The whole thing on one screen (recap)

```screen
# Closing the books, on one screen
recap
- @z1 :scale: Normal balances | @z1 __@zz1* DEALER__: debits DEA, credits LER
- @z2 :arrow-left-right: Contra accounts | @z2 __@zz2* Opposite side__ from partner; premiums add
- @z3 :funnel: Temporary accounts | @z3 Income accounts __@zz3* reset to zero__
- @z4 :calculator: Income Summary | @z4 Holds __@zz4* net income__, closes to RE
- @z5 :hand-coins: Dividends | @z5 Close __@zz5* straight to retained earnings__
- @z6 :shield-check: Permanent accounts | @z6 Contra, treasury, AOCI __@zz6* stay open__
```

Here's the whole close on one screen. [z1] Use [zz1] {DEALER|dealer}: debits for {DEA|D E A}, credits for {LER|L E R}. [z2] Contra accounts sit on the [zz2] opposite side from their partner, while premiums add. [z3] Temporary income accounts, including contra-revenues, [zz3] reset to zero. [z4] Income Summary collects [zz4] net income and closes to retained earnings. [z5] Dividends close [zz5] straight to retained earnings, never through Income Summary. [z6] And every permanent account, including contra accounts, treasury stock, and AOCI, [zz6] stays open for Year 3.

## Where to go next (outro)

That's closing the books. [links] The full Types of Accounts chapter and its practice questions are free on cpabear.com. [next] In the next video, we'll look at fixing a wrong entry: how to move from the entry that was made to the one that repairs it, and which errors cancel out a year later. [date] See you there.
