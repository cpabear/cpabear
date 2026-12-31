---
number: 11.12
title: Testing what // the notes say
subtitle: Presentation and disclosure, account by account
bear: books
voice: Rob
spoken: shine
strip: Assertions | Receivables | Inventory | Debt
links: Auditing Receivables and Revenue: the chapter, practice questions, and simulations
---

## Why the notes matter just as much (hook)

```screen
# Right numbers can __@ti1=yellow still mislead__
[left 38]
image notes-check 1:1 w=480
[right]
big Presentation and disclosure
list plain
- @bal The balance sheet shows __@b1* the totals__
- @nts Notes explain __@b2* what lies behind them__
- @mis A missing note can change // __@b3* the audit opinion__
--- @who
# Meet __@ti2 Grizzly Gear Inc.__
[left 38]
image warehouse 5:4 w=480
[right]
big Grizzly Gear Inc.
list plain
- @biz Makes __@biz2 camping gear__ // for retail chains
- @non Private nonissuer under // __@gaas* AICPA GAAS__
- @mat Year 2 audit, Dec 31 // Materiality: __@mat2* $250,000__
--- @why
# Test notes __@ti3 account by account__
cards h=190
- @c1 ![invoice] __@c1b* Receivables__ ;; Factored, pledged, // related parties
- @c2 ![warehouse] __@c2b* Inventory__ ;; Method, categories, // pledged stock
- @c3 ![loan] __@c3b* Debt__ ;; Maturities, covenants, // waivers
```

A balance sheet can get every dollar right, and the statements can [ti1] still mislead readers. [bal] The face shows [b1] the totals. [nts] The notes tell lenders [b2] what lies behind them: which assets secure loans, who owes the receivables, and when debt comes due. [mis] A material missing note is a GAAP departure that can change [b3] the audit opinion. [who] We'll audit [ti2] Grizzly Gear Inc. [biz] It makes [biz2] camping gear for retail chains. [non] As a private nonissuer, Bear and Partners audits it under [gaas] AICPA Generally Accepted Auditing Standards, or GAAS. [mat] Year-end is December 31, Year 2, with materiality of [mat2] $250,000. [why] We test disclosures [ti3] account by account: [c1] [c1b] receivables, [c2] [c2b] inventory, [c3] and [c3b] debt. [title] In this video, we'll [assertions] map the four disclosure assertions, [receivables] audit Grizzly's receivables notes, [credits] reclassify customer credit balances, [inventory] check inventory notes and pledges, [debt] test debt maturities and waivers, and [opinion] see how an omitted note changes the report.

## Four disclosure assertions (assertions)

```screen
strip 1
# __@ti1 Four assertions__ apply to every note
tree
- @top Every note
  - @a1 __@a1b* Occurrence // and rights__ ;; Happened // and ours
  - @a2 __@a2b* Completeness__ ;; Nothing // left out
  - @a3 __@a3b* Accuracy // and valuation__ ;; Numbers // are right
  - @a4 __@a4b* Classification // and clarity__ ;; Clear to // readers
--- @ex
# How each assertion __@ti5 fails in practice__
table Assertion | Example of a disclosure failure
- @x1 Occurrence and rights | Disclosing a credit line that __@x1b already expired__
- @x2 __@x2b* Completeness__ | Leaving a __@x2c pledged asset__ out of the notes
- @x3 Accuracy and valuation | Five-year debt maturities __@x3b do not foot__
- @x4 Classification and clarity | Covenant jargon __@x4b hides a breach__
--- @std
# How __@ti2 AICPA and PCAOB__ group them
table Focus | AICPA GAAS | PCAOB standards
- @s1 Real and owned | Occurrence; rights | Existence or occurrence; // rights and obligations
- @s2 Nothing omitted | __@s2b* Completeness__ | Completeness
- @s3 Right amounts | Accuracy, valuation | Valuation or allocation
- @s4 Clear grouping | Classification; // __@s4b* presentation__ | __@s4c* Presentation // and disclosure__
small AICPA = American Institute of Certified Public Accountants; PCAOB = Public Company Accounting Oversight Board
--- @comp
# Why __@ti3=yellow completeness__ is the hardest
[left 38]
image magnifier 1:1 w=460
[right]
big An omitted note leaves nothing to vouch
list plain
- @vch Draft notes only show what // management __@vch2 chose to write__
- @out To find omissions, start // __@out2* outside the draft notes__
- @chk Read __@chk2* minutes, contracts, // confirmations, and legal replies__
--- @src
# Three places __@ti4 hidden disclosures__ surface
cards h=195
- @m1 ![board] __@m1b* Board minutes__ ;; Guarantees, // commitments
- @m2 ![contract] __@m2b* Loan contracts__ ;; Pledges, covenants, // factoring
- @m3 ![bank] __@m3b* Confirmations__ ;; Collateral, // credit lines
```

Step one: know the assertions. [ti1] Four disclosure assertions apply to [top] every note. [a1] [a1b] Occurrence and rights: the disclosed event happened and belongs to the company. [a2] [a2b] Completeness: every required GAAP disclosure is included. [a3] [a3b] Accuracy and valuation: disclosed amounts and schedules are right. [a4] [a4b] Classification and clarity: items are grouped well and easy to read. [ex] Watch how each one [ti5] fails in practice: [x1] disclosing a credit line that [x1b] already expired fails occurrence; [x2] leaving a [x2c] pledged asset out fails [x2b] completeness; [x3] debt maturities that [x3b] don't foot fail accuracy; [x4] and legal jargon that [x4b] hides a breach fails clarity. [std] Look at how [ti2] the AICPA and PCAOB group them. [s1] Both test real events and ownership. [s2] Both test [s2b] completeness. [s3] Both test amounts. [s4] AICPA GAAS splits classification and [s4b] presentation, while PCAOB standards for issuers combine them into [s4c] presentation and disclosure. [comp] Of the four, [ti3] completeness is the hardest. [vch] Reading draft notes only tests what management [vch2] already wrote. [out] Catching omissions means starting [out2] outside the notes: [chk] read [chk2] board minutes, contracts, bank confirmations, and legal replies. [src] That's where [ti4] hidden disclosures appear: [m1] [m1b] minutes reveal guarantees, [m2] [m2b] contracts expose factoring and covenants, [m3] and [m3b] confirmations report collateral straight from the bank.

## Receivables: factored, pledged, and related (receivables)

```screen
strip 2
strip done 1 @r0 Four disclosure tests
# Start with __@ti1 Grizzly Gear Inc.'s receivables__
[left 38]
image ledger 4:3 w=480
[right]
big Gross receivables reported: $2,800,000
list plain
- @f1 __@f1b $400,000__ sold to a factor // __@f1c* without recourse__
- @f2 __@f2b $1,800,000__ pledged as collateral // for a bank credit line
- @f3 __@f3b $300,000__ owed by a store // owned by the CEO's sister
--- @fac
# __@ti2 Factored vs. pledged__: two different rules
buckets h=190
- @b1 ![contract] Sold without recourse ;; $400,000
  - @b1a Fails __@b1b* rights and obligations__
  - @b1c __@b1d* Remove__ from balance sheet
- @b2 ![bank] Pledged as collateral ;; $1,800,000
  - @b2a Grizzly Gear Inc. __@b2b still owns them__
  - @b2c __@b2d* Keep on balance sheet__, // and __@b2e* disclose the pledge__
--- @rel
# Related parties __@ti3 cannot hide__ in trade accounts
[left 38]
image related-party-hidden-string 1:1 w=480
[right]
big Pine Ridge Supply Co.
list plain
- @p1 Owes Grizzly Gear Inc. __@p1b $300,000__ // at December 31, Year 2
- @p2 Owned by the CEO's sister: // __@p2b* a related party__
- @p3 Must be __@p3b* disclosed separately__, // not buried in trade accounts
--- @con
# One customer owes __@ti4 60% of receivables__
stack max=2500000 __@k0 Grizzly Gear Inc. owned gross receivables__: $2,500,000
- @k1 green 1500000 ((@k1b $1,500,000)) ;; Alpine Trail Corp. (60%)
- @k2 gray 1000000 $1,000,000 ;; All other customers (40%)
list plain
- @k3 Confirmed and __@k3b paid in January, Year 3__
- @k4 Still disclose __@k4b* concentration of credit risk__
--- @maj
# Major customer is __@ti6=yellow NOT a related party__
table | Pine Ridge Supply Co. | Alpine Trail Corp.
- @j1 Relationship | Owned by CEO's sister | Unrelated retail chain
- @j2 Size | $300,000 | $1,500,000 (60%)
- @j3 Required note | __@j3b* Related-party__ // receivable | __@j3c* Concentration of // credit risk__
--- @rev
# Check __@ti5 ASC 606 revenue disclosures__ too
[left 38]
image notes 1:1 w=450
[right]
big ASC 606 revenue note checklist
list ticks
- @v1 __@v1b* Revenue policies__: when control transfers
- @v2 __@v2b* Disaggregation__: retail vs. online sales
- @v3 __@v3b* Contract balances__: receivables and // contract liabilities
small ASC 606 = Accounting Standards Codification Topic 606 (Revenue)
```

Step two is receivables. [r0] We inspect the contracts behind [ti1] Grizzly's $2,800,000 receivables balance. [f1] A factoring contract shows [f1b] $400,000 sold [f1c] without recourse. [f2] The bank confirmation shows [f2b] $1,800,000 pledged as collateral. [f3] And customer files reveal [f3b] $300,000 owed by Pine Ridge Supply, owned by the CEO's sister. [fac] Compare [ti2] factored versus pledged receivables. [b1] Accounts sold without recourse belong to the factor. Keeping them fails [b1a] [b1b] rights and obligations, so [b1c] [b1d] remove $400,000. [b2] Pledged accounts are different: [b2a] Grizzly [b2b] still owns them, [b2c] so [b2d] keep them on the balance sheet and [b2e] disclose the pledge. [rel] Next, Pine Ridge Supply [p1] owes [p1b] $300,000. [p2] Because the CEO's sister owns it, it's [p2b] a related party. [p3] Related-party receivables [ti3] cannot hide inside trade accounts; disclose them [p3b] separately. [con] Now check [k0] owned gross receivables of $2,500,000: unrelated distributor Alpine Trail Corp. owes [k1] [k1b] $1,500,000, or [ti4] 60%, [k2] while all others owe $1,000,000. [k3] Alpine Trail confirmed and [k3b] paid in January, Year 3. Payment proves collectibility, yet [k4] Grizzly still must disclose the [k4b] concentration of credit risk. [maj] Watch the exam distinction: a [ti6] major customer is not a related party. [j1] Pine Ridge is owned by family; Alpine Trail is an unrelated chain. [j2] Size alone never makes a buyer related. [j3] Disclose Pine Ridge as a [j3b] related party and Alpine Trail as a [j3c] concentration of credit risk. [rev] Finally, check [ti5] Accounting Standards Codification Topic 606, or ASC 606, revenue notes: [v1] [v1b] revenue recognition policies, [v2] [v2b] disaggregation of revenue, [v3] and [v3b] contract balances.

## Customer credit balances (credits)

```screen
# The trial balance agrees, yet __@ti1=yellow hides a liability__
[left 38]
image invoice 4:3 w=480
[right]
big __@t0 Aged trial balance__ // (__@t0b after factoring removal__)
table | Amount
- @t1 Customer debit balances | ((@t1b $2,500,000))
- @t2 Customer credit balances | ((@t2b=black -$100,000))
- (total) @t3 Net total (agrees to ledger) | $2,400,000
--- @why
# Why credit balances are __@ti2 real liabilities__
cards h=190
- @w1 ![bills] __@w1b Overpayments__ ;; Customer paid // twice by mistake
- @w2 ![contract] __@w2b Prepayments__ ;; Paid ahead for // Year 3 gear
- @w3 ![receipts] __@w3b Excess credits__ ;; Return memo // beat the invoice
text @w4 Netting __@w4b=yellow* understates both assets and liabilities__
--- @je
# Reclassify __@ti3 $100,000 to a liability__
journal December 31, Year 2
- @dr Dr Accounts Receivable | 100,000
- @cr Cr Amounts Due to Customers | 100,000
note @asc ASC 606 rule ;; Customer prepayments are __@asc2* contract liabilities__, // never added to the credit-loss allowance
--- @imp
# How the entry fixes __@ti4 both balance sheet lines__
table Grizzly Gear Inc. ($90,000 allowance) | Before | After
- @im1 Gross accounts receivable | $2,400,000 | ((@im1b $2,500,000))
- @im2 Net accounts receivable | $2,310,000 | ((@im2b $2,410,000))
- @im3 Amounts due to customers (liability) | $0 | ((@im3b $100,000))
--- @post
# One more clue from __@ti5 credit balances__
[left 38]
image audit 1:1 w=440
[right]
big Always ask why a credit arose
list plain
- @u1 Sort the trial balance with // __@u1b* data analytics__ to list all credits
- @u2 An unexplained credit may mean a // __@u2b* misposted payment__ to the wrong customer
- @u3 Reclassify material credits; // never leave them netted
```

Now see how owned gross receivables reached $2,500,000. [t0b] After removing the $400,000 factored accounts, Grizzly's [t0] aged trial balance totals $2,400,000 and agrees with the ledger, yet [ti1] hides a liability. [t1] Sorting it reveals [t1b] $2,500,000 of debit balances [t2] minus [t2b] $100,000 of customer credit balances. [t3] Agreeing the net $2,400,000 to the ledger never flags them. [why] Credit balances are [ti2] real liabilities from [w1] [w1b] overpayments, [w2] [w2b] advance prepayments, [w3] or [w3b] excess credit memos. [w4] Netting them [w4b] understates both receivables and liabilities. [je] Because $100,000 is material, we [ti3] reclassify it: [dr] debit Accounts Receivable $100,000, [cr] credit Amounts Due to Customers $100,000. [asc] Under ASC 606, prepayments are [asc2] contract liabilities, never additions to the credit-loss allowance. [imp] That fixes [ti4] both lines: [im1] gross receivables rise to [im1b] $2,500,000, [im2] net receivables after the $90,000 allowance rise from $2,310,000 to [im2b] $2,410,000, [im3] and liabilities show [im3b] $100,000. [post] Watch [ti5] one more clue: [u1] sort customer accounts with [u1b] data analytics [u2] because an unexplained credit balance can also reveal a [u2b] payment posted to the wrong customer, [u3] before reclassifying material credits.

## Inventory notes and pledges (inventory)

```screen
strip 3
strip done 2 @i0 $400k out, $100k reclassed
# Four things __@ti1 the inventory note__ must cover
[left 38]
image notes 1:1 w=440
[right]
list numbers
- @n1 __@n1b* Costing method__ ;; FIFO (first-in, first-out)
- @n2 __@n2b* Major categories__ ;; Agreed to final listing
- @n3 __@n3b* Significant write-downs__ ;; $180,000 on old tents
- @n4 __@n4b* Pledged collateral__ ;; $1,200,000 finished goods
--- @cat
# Agree categories __@ti2 to the final listing__
stack max=4200000 Grizzly Gear Inc. Year 2 inventory: $4,200,000 (FIFO)
- @c1 gray 1200000 $1,200,000 ;; Raw materials
- @c2 gray 900000 $900,000 ;; Work in // process
- @c3 green 2100000 ((@c3b $2,100,000)) ;; Finished goods // ($1,200,000 pledged)
text @c4 Also disclose the __@c4b $180,000 write-down__ on discontinued tents
--- @bc
# What the __@ti3 bank confirmation__ revealed
[left 58]
doc Bank confirmation ;; First Bear Bank, Dec 31, Year 2
- @b1 Revolving credit line | $2,000,000 limit
- @b2 (hl@b2b) Collateral | $1,200,000 finished goods
- @b3 (hl@b3b) Pledged receipts | $500,000 in public warehouse
[right]
note @b4 Extra step ;; Confirm pledged __@b4b* warehouse receipts__ // directly with the bank
--- @plg
# Pledged inventory stays __@ti4 current and on the books__
[left 38]
image warehouse 5:4 w=460
[right]
big How to treat $1,200,000 pledged stock
list
- (x@x1) @x1 __@x1b=yellow Do not remove__ from inventory
- (x@x2) @x2 __@x2b=yellow Do not move__ to noncurrent
- (v@v1) @v1 __@v1b* Keep in current inventory__
- (v@v2) @v2 __@v2b* Disclose the pledge__ in the notes
--- @con2
# Ownership vs. pledge: __@ti6 three inventory traps__
table Inventory situation | On balance sheet? | Disclose pledge?
- @q1 Held on consignment for a supplier | __@q1b=yellow* Exclude__ | No
- @q2 Shipped out on consignment | __@q2b* Include__ | No
- @q3 Pledged to a bank as collateral | __@q3b* Include (current)__ | __@q3c* Yes__
--- @ev
# A bank confirmation is __@ti5=yellow not a disclosure__
[left 38]
image bank 1:1 w=460
[right]
big Readers never see our audit file
list plain
- @e1 Bank confirmation = __@e1b* audit evidence__ // for our workpapers
- @e2 Financial statement users // __@e2b* never see__ the confirmation
- @e3 Pledge __@e3b* must be in the notes__ // for completeness
```

Step three is inventory. [i0] We check [ti1] four required items in Grizzly's inventory note. [n1] First, the [n1b] costing method: FIFO, or first-in, first-out. [n2] Second, [n2b] major categories. [n3] Third, [n3b] significant write-downs. [n4] Fourth, [n4b] pledged collateral. [cat] We test accuracy by agreeing each category [ti2] to the final count listing: [c1] $1,200,000 raw materials, [c2] $900,000 work in process, [c3] and [c3b] $2,100,000 finished goods, totaling $4,200,000. [c4] The note also discloses the [c4b] $180,000 write-down on discontinued tents. [bc] Now look at what [ti3] the bank confirmation uncovered. [b1] Grizzly holds a $2,000,000 credit line. [b2] The bank confirms [b2b] $1,200,000 of finished goods pledged as collateral, [b3] plus [b3b] pledged warehouse receipts for $500,000 in a public warehouse, [b4] which we confirm directly with [b4b] the lender. [plg] Grizzly's draft note omitted the pledge. What do we propose? [x1] [x1b] Never remove pledged goods. [x2] [x2b] Never move them to noncurrent. [v1] [v1b] Keep them [ti4] current on the books, [v2] and [v2b] disclose the pledge. [con2] Keep [ti6] three inventory ownership rules straight: [q1] goods held on consignment for a supplier are [q1b] excluded; [q2] goods shipped out on consignment stay [q2b] included; [q3] and pledged goods stay [q3b] included as current with a [q3c] pledge note. [ev] Remember: a confirmation is [e1] [e1b] audit evidence, [ti5] not a disclosure. [e2] Users [e2b] never see our file, [e3] so the pledge [e3b] must appear in the notes.

## Debt maturities and waivers (debt)

```screen
strip 4
strip done 3 @d0 $1.2M pledge added
# Recompute the __@ti1 five-year maturity schedule__
columns h=370 $
- @y3 green Year 3 | ((@y3b 500000))
- @y4 Year 4 | 600000
- @y5 Year 5 | 600000
- @y6 Year 6 | 800000
- @y7 Year 7 | 1000000
text @tot Total principal: __@tot2 $3,500,000__, testing __@acc* accuracy__
small Green = current portion (Year 3); gray = noncurrent maturities (Years 4 to 7)
--- @cov
# After a covenant breach, __@ti2 the waiver date__ rules
timeline -2..15.5 pad=0
- @t1 year gray -2..0 Year 2
- @t1 year gray 0..12 Year 3
- @t2 year gray 12..15.5 Year 4
- @t1 0 w=270 __@br Dec 31, Year 2__ ;; Balance sheet
- @t2 12 w=270 Dec 31, Year 3 ;; One year later
- @s1 span gray 0..9 Waiver to Sept 30, Year 3: __@s1b=yellow* Current__
- @s2 span green row=2 0..15 Waiver to March 31, Year 4: __@s2b* Noncurrent__
--- @refi
# Short-term debt __@ti5 expected to be refinanced__
stack max=1000000 __@rf0 $1,000,000 note__ due March 1, Year 3 (noncancelable $800,000 5-year bank deal)
- @rf1 green 800000 ((@rf1b $800,000)) ;; Noncurrent (backed by agreement)
- @rf2 gray 200000 ((@rf2b=black $200,000)) ;; Current (cash needed)
text @rf3 Agreement must be signed __@rf3b* before statements are issued__ and cover > 1 year
--- @und
# Correct numbers can still fail __@ti3 understandability__
[left 38]
image loan 1:1 w=450
[right]
list plain
- @u1 __@u1b* Covenant language__ ;; Clear enough to see // whether Grizzly Gear Inc. complies
- @u2 __@u2b* Dividend limits__ ;; Disclose any loan clause // restricting retained earnings
- @u3 __@u3b* Rates and pledges__ ;; Trace every term straight // to signed loan contracts
--- @ch
# Check __@ti4 every note__ as an outsider would
[left 38]
image clear 4:5 w=410
[right]
big Three final presentation checks
list numbers
- @k1 Agree note amounts to __@k1b* audited schedules__
- @k2 Compare against a __@k2b* GAAP checklist__
- @k3 Read as an outsider for __@k3b* plain clarity__
```

Step four is debt. [d0] We trace Grizzly's debt note directly to the loan contracts. [y3] First, recompute [ti1] the five-year maturity schedule: [y3b] $500,000 due in Year 3 is current, [y4] then $600,000 in Year 4, [y5] $600,000 in Year 5, [y6] $800,000 in Year 6, [y7] and $1,000,000 in Year 7. [tot] Total principal is [tot2] $3,500,000, testing [acc] accuracy. [cov] Next, suppose Grizzly breached a covenant at [t1] [br] December 31, Year 2, with no grace period. Disclosing the breach never keeps it long-term; [ti2] the waiver date rules. [s1] A waiver to September 30, Year 3 ends inside a year, so it's [s1b] current. [s2] Only a waiver past [t2] December 31, Year 3, like March 31, Year 4, keeps it [s2b] noncurrent. [refi] Check [ti5] short-term debt expected to be refinanced too. On a [rf0] $1,000,000 note due in March, a noncancelable five-year $800,000 bank deal [rf1] makes [rf1b] $800,000 noncurrent [rf2] while [rf2b] $200,000 stays current. [rf3] Verify the agreement was signed [rf3b] before statements are issued and disclose the terms. [und] Now read for [ti3] understandability: [u1] [u1b] covenant terms must clearly show compliance, [u2] disclose [u2b] dividend limits on retained earnings, [u3] and trace [u3b] rates and pledges to contracts. [ch] Close with three [ti4] final checks: [k1] agree amounts to [k1b] audited schedules, [k2] run a [k2b] GAAP checklist, [k3] and read as an outsider for [k3b] plain clarity.

## When management refuses to add a note (opinion)

```screen
strip off
# An omitted material note is __@ti1=yellow a GAAP departure__
fork
- @q1 Is the omitted note material? ;; __@m12 $1,200,000 pledge__ vs. __@m25 $250,000 materiality__ | @q1n No > __@q1nb Unmodified__
- @q2 (no) Is the omission __@per* pervasive__? ;; One note or across the statements? | @q2n No > __@q2nb* Qualified__
- (end) Adverse
--- @act
# What the auditor puts in __@ti2 the qualified report__
[left 38]
image report 1:1 w=450
[right]
big Basis for Qualified Opinion
list plain
- @a1 State the __@a1b* nature__ of the omitted note
- @a2 Include the __@a2b* omitted information__ // when practicable
- @a3 Modify the opinion when management // __@a3b refuses to add it__
--- @eom
# Why __@ti3=yellow emphasis-of-matter__ never fixes it
[left 38]
image vague 4:5 w=410
[right]
big Common exam trap
list
- (x@e1) @e1 __@e1b=yellow* Emphasis-of-matter__ cannot // replace a missing disclosure
- (v@e2) @e2 Only highlights a matter already // __@e2b* properly disclosed__ in the notes
- (v@e3) @e3 Missing material note = // __@e3b* qualified or adverse opinion__
```

What if Grizzly refuses to add the pledged inventory note? [ti1] Leaving out a material required disclosure is a GAAP departure. [q1] First, test materiality: a [m12] $1,200,000 pledge easily tops [m25] $250,000 materiality, while an immaterial omission stays [q1n] [q1nb] unmodified. [q2] Next, ask if it's [per] pervasive. Confined to one note, [q2n] it's [q2nb] qualified; across the statements, it's adverse. [act] Know what goes in [ti2] the qualified report: [a1] state the [a1b] nature of the omission in Basis for Qualified Opinion, [a2] include the [a2b] omitted information when practicable, [a3] and modify the opinion whenever management [a3b] refuses to add it. [eom] And dodge the favorite exam trap: [ti3] emphasis-of-matter never fixes a missing note. [e1] [e1b] Emphasis-of-matter cannot replace omitted disclosures; [e2] it only highlights a matter already [e2b] properly disclosed. [e3] A missing material note demands a [e3b] qualified or adverse opinion.

## The whole thing on one screen (recap)

```screen
# Testing disclosures, account by account
recap
- @r1 :search: Completeness | Start outside notes: __@z1* minutes, contracts, banks__
- @r2 :arrow-left-right: Receivables | Remove __@z2* factored__; disclose __@z2b* pledged and related__
- @r3 :users: Credit balances | Reclassify as __@z3* liabilities__, never net
- @r4 :package: Inventory | Disclose method, categories, and __@z4* pledges__
- @r5 :calendar-clock: Debt | Recompute __@z5* maturities__; waiver tops __@z5b* one year__
- @r6 :file-warning: Omitted note | __@z6* Qualified or adverse__, never emphasis-of-matter
```

Put disclosure testing on one screen. [r1] Test completeness outside the draft notes in [z1] minutes, contracts, and bank confirmations. [r2] For receivables, remove accounts [z2] factored without recourse, keep and disclose [z2b] pledged, related-party, and concentrated balances. [r3] Reclassify material customer credit balances as [z3] liabilities instead of netting them. [r4] For inventory, agree method, categories, and write-downs, and disclose [z4] pledges while keeping them current. [r5] For debt, recompute [z5] five-year maturities and require covenant waivers past [z5b] one year. [r6] And treat any omitted material note as a GAAP departure needing a [z6] qualified or adverse opinion, never emphasis-of-matter.

## Where to go next (outro)

Getting the balance sheet totals right is only half the audit; making sure the notes tell the full story is the other half. [links] The full chapter is free on cpabear.com, along with practice questions and simulations. [next] In the next video, we open a lawyer's reply letter sentence by sentence, separate clear answers from careful phrases, and see what happens when counsel refuses to answer. [date] See you there.
