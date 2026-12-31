---
number: 2.18
title: From a trial balance // to a balance sheet
subtitle: Sort every account, split what is due soon, and balance both sides
bear: scale
voice: Rob
spoken: shine
strip: Assets | Liabilities | Equity | Liquidity
links: Balance Sheet: the chapter, practice questions, and a simulation
---

## Sorting a flat list into a classified snapshot (hook)

```screen
# A classified balance sheet __@ti1 sorts by time__
[left 42]
image trial-balance-sorter 4:3 w=540
[right]
list plain
- @h1 Put every permanent account // into __@h1b* its right section__
- @h2 Net each contra account // against __@h2b its partner__
- @h3 Move anything due within a year // into __@h3b* current__
--- @why
# Why trial balance totals __@ti2=yellow never equal__ total assets
[left 38]
image scale 1:1 w=440
[right]
list plain
- @w1 A trial balance lists __@w1b debits and credits__ // in two flat columns
- @w2 Contra-assets sit in credits; // discounts and treasury stock sit __@w2b in debits__
- @w3 Only after netting do __@w3b* both sides agree__ // at true total assets
```

A trial balance is just a flat list of debits and credits. Turning it into a classified balance sheet means [ti1] sorting every permanent account by time. [h1] Each balance goes into [h1b] its right section, [h2] every contra account nets against [h2b] its partner, [h3] and anything coming due within one year moves up to [h3b] current. [why] Watch one quick surprise before we start: a trial balance total [ti2] almost never equals total assets. [w1] A trial balance separates [w1b] debits from credits, [w2] so contra-assets sit on the credit side, while bond discounts and treasury stock sit [w2b] on the debit side. [w3] Only after you sort and net every item do [w3b] both sides agree at true total assets. [title] In this video, we'll build a classified balance sheet from scratch for Panda Hardware Co. We'll inspect [tb] the post-closing trial balance, sort [ca] current assets by liquidity, group [nca] noncurrent assets, pull [cl] current liabilities and short-term debt, build [ncl] noncurrent liabilities, assemble [eq] stockholders' equity, and test [wc] how one maturing bond swings working capital.

## Panda Hardware Co.'s trial balance (tb)

```screen
# Panda Hardware Co. on __@ti1 December 31, Year 2__
[left 38]
image hardware-shop 1:1 w=460
[right]
list plain
- @p1 Wholesaler of tools and fasteners; // __@p1b operating cycle under one year__
- @p2 Closing entries are __@p2b already posted__ // into retained earnings
- @p3 Every balance left belongs // on __@p3b* the balance sheet__
--- @tb1
# Post-closing trial balance: __@ti2 debits__
table Panda Hardware Co., Debit Balances | Amount
- @d1 Cash ($100k), restricted cash ($40k), AR ($160k) | $300,000
- @d2 Inventory ($210k), prepaid ($24k), equity inv. ($70k) | 304,000
- @d3 Land ($150k), building ($480k), equipment ($200k) | 830,000
- @d4 Patent ($48k), goodwill ($90k), deferred tax asset ($18k) | 156,000
- @d5 __@d5b Bond discount ($15k)__ and __@d5c treasury stock ($50k)__ | 65,000
- @d6 (double) __@d6b=arrow Total debits__ | ((@d6c $1,655,000))
--- @tb2
# Post-closing trial balance: __@ti3 credits__
table Panda Hardware Co., Credit Balances | Amount
- @c1 __@c1b Allowance ($10k)__ and __@c1c accum. depr. ($170k)__ | $180,000
- @c2 AP ($95k), wages ($25k), unearned ($18k), cash div. ($22k) | 160,000
- @c3 Demand note ($40k), installment note ($200k), bonds ($300k) | 540,000
- @c4 Deferred tax liability | 25,000
- @c5 Common stock, __@c5b APIC__, stock div., RE, __@c5c AOCI__ | 750,000
- @c6 (double) __@c6b=arrow Total credits__ | ((@c6c $1,655,000))
--- @fcts
# Six details behind __@ti4 the trial balance__
cards h=165
- @f1 ![locked-fund] __@f1b $40k cash__ // for warehouse
- @f2 ![insurance] __@f2b 2-year__ // insurance policy
- @f3 ![debt-covenant-calendar] __@f3b $40k note__ // due on demand
- @f4 ![calendar] __@f4b $50k/yr__ // installment note
- @f5 ![bond] __@f5b Year 7__ // bonds payable
- @f6 ![buy-back] __@f6b Stock div.__ // vs. cash div.
```

Meet Panda Hardware Co. on [ti1] December 31, Year 2. [p1] It sells tools wholesale with an [p1b] operating cycle shorter than one year, so one year is our cutoff. [p2] Closing entries are [p2b] already posted, [p3] so every balance left belongs on [p3b] the balance sheet. [tb1] Scan the [ti2] debit column. [d1] Up top sit cash, restricted cash, and gross receivables. [d2] Next come inventory, prepaid insurance, and an equity-method investment. [d3] Then land, the building, and equipment. [d4] Below sit a net patent, goodwill, and a deferred tax asset. [d5] At the foot sit two non-assets: [d5b] a bond discount and [d5c] treasury stock. [d6] [d6b] Debits equal [d6c] $1,655,000. [tb2] Now scan [ti3] credits. [c1] First come two contra-assets: [c1b] the allowance and [c1c] accumulated depreciation. [c2] Next come operating payables, unearned revenue, and cash dividends payable. [c3] Then a demand note, an installment note, and bonds payable, [c4] plus a deferred tax liability. [c5] Last are equity credits, including additional paid-in capital, or [c5b] APIC, and accumulated other comprehensive income, or [c5c] AOCI. [c6] [c6b] Credits match at [c6c] $1,655,000. [fcts] Numbers alone aren't enough; read the details behind [ti4] the trial balance: [f1] [f1b] restricted cash for a warehouse, [f2] a [f2b] two-year insurance policy, [f3] a [f3b] demand note, [f4] a [f4b] four-year installment note, [f5] [f5b] Year 7 bonds, [f6] and both [f6b] stock and cash dividends.

## Sorting current assets by liquidity (ca)

```screen
strip 1
# What counts as __@ti1 cash and cash equivalents__?
[left 38]
image cash 1:1 w=440
[right]
list plain
- @k1 Unrestricted checking account: // __@k1b $80,000__
- @k2 Three-month Treasury bill // bought December 1: __@k2b $20,000__
- @k3 Total cash and equivalents: // __@k3b* $100,000__
--- @rcash
# Cash __@ti4=yellow locked for a building__ is noncurrent
[left 38]
image locked-fund 1:1 w=440
[right]
list plain
- @r1 Panda Hardware Co. holds __@r1b $40,000__ // set aside for a warehouse addition
- @r2 Even if spent next spring, it cannot pay // __@r2b operating bills__
- @r3 So it moves to __@r3b=yellow* noncurrent assets__
--- @arinv
# Net receivables and __@ti5 inventory__ stay current
[left 38]
image invoice 1:1 w=440
[right]
list plain
- @v1 Gross receivables ($160,000) less // __@v1b $10,000 allowance__ = __@v1c* $150,000 net__
- @v2 Trade installment receivables on normal terms // stay __@v2b current in full__
- @v3 Inventory ($210,000) is expected to sell // within __@v3b one operating cycle__
--- @ins
# Split __@ti2 two-year prepaid insurance__ across the line
[left 38]
image insurance 1:1 w=440
[right]
cap $24,000 covering Year 3 and Year 4
blocks 24 ;; Jan, Year 3 | Dec, Year 4
- @i1 green 12
eq @i2 **$12,000** current | @i3 [q:**$12,000** noncurrent]
--- @catab
# Current assets, in __@ti3 order of liquidity__
statement Panda Hardware Co. ;; Current Assets, Dec 31, Year 2 | Amount
- @a1 Cash and cash equivalents | $100,000
- @a2 Accounts receivable, __@a2b net of $10,000 allowance__ | 150,000
- @a3 Inventory | 210,000
- @a4 Prepaid insurance (__@a4b Year 3 portion__) | 12,000
- @a5 (double) __@a5b=arrow Total current assets__ | ((@a5c $472,000))
```

Start with current assets, sorted in order of liquidity. [k1] First, what counts as [ti1] cash and cash equivalents? Checking holds [k1b] $80,000. [k2] A three-month Treasury bill bought December 1 qualifies because its original maturity is three months or less, adding [k2b] $20,000, [k3] for [k3b] $100,000 total. [rcash] Keep restricted cash out. [r1] Panda holds [r1b] $40,000 locked for a warehouse addition. [r2] Even if spent next spring, it cannot pay [r2b] operating bills, [r3] so cash [ti4] locked for a building moves to [r3b] noncurrent assets. [arinv] Next come receivables and [ti5] inventory. [v1] Subtract [v1b] the $10,000 allowance from gross receivables for [v1c] $150,000 net. [v2] Remember, trade receivables following normal company terms stay [v2b] current in full. [v3] Inventory sells within [v3b] one operating cycle, so all $210,000 is current. [ins] Next, split the [ti2] two-year prepaid insurance policy covering Year 3 and Year 4. [i1] Only the first 12 months expire next year, [i2] so $12,000 stays current, [i3] and the Year 4 half moves to noncurrent assets. [catab] List current assets in [ti3] order of liquidity: [a1] cash, [a2] receivables [a2b] net of allowance, [a3] inventory, [a4] and [a4b] Year 3 prepaid insurance. [a5] [a5b] Current assets total [a5c] $472,000.

## Grouping noncurrent assets (nca)

```screen
# Property, plant, and equipment: __@ti1 net of depreciation__
[left 38]
image warehouse 1:1 w=440
[right]
list plain
- @p0 Land ($150,000) is __@p0b* never depreciated__
- @p1 Building ($480,000) loses __@p1b $120,000__ // in accumulated depreciation
- @p2 Equipment ($200,000) loses __@p2b $50,000__ // in accumulated depreciation
--- @ppet
# Net property, plant, and equipment totals __@ti4 $660,000__
table Property, Plant, and Equipment | Cost | Accum. Depr. | Net
- @q1 Land | $150,000 | $0 | $150,000
- @q2 Building | 480,000 | (120,000) | 360,000
- @q3 Equipment | 200,000 | (50,000) | 150,000
- @q4 (double) __@q4b* Total PP&E, net__ | $830,000 | ($170,000) | ((@q4c $660,000))
--- @inv
# Investments and __@ti6 restricted funds__ stay noncurrent
[left 38]
image safe 1:1 w=440
[right]
list plain
- @i1 Restricted cash for warehouse: // __@i1b $40,000__
- @i2 Equity-method investment: // __@i2b $70,000__
- @i3 Together, investments and funds // total __@i3b* $110,000__
--- @oth
# Intangibles, goodwill, and __@ti2 deferred tax assets__
[left 38]
image tax-return 1:1 w=440
[right]
list plain
- @o1 Net patent ($48k) and // __@o1b* goodwill ($90k)__ shown separately
- @o2 __@o2b* Deferred tax asset ($18k)__: // always noncurrent by rule
- @o3 Year 4 prepaid insurance: // __@o3b $12,000__
--- @atotal
# Total assets reach __@ti3 $1,410,000__
statement Panda Hardware Co. ;; Assets Summary, Dec 31, Year 2 | Amount
- @t1 Total current assets | $472,000
- @t2 Property, plant, and equipment, net | 660,000
- @t3 Investments, restricted cash, intangibles, & other | 278,000
- @t4 (double) __@t4b=arrow Total assets__ | ((@t4c $1,410,000))
--- @tbgap
strip done 1 @g4b $1,410,000
# Why assets are __@ti5 $245,000 below__ the trial balance
bridge h=340 $
- @g0 (start) Trial balance // debit total | 1,655,000
- @g1 Contra-assets // (AR & PP&E) | -180,000
- @g2 Bond discount // (contra-liab.) | -15,000
- @g3 Treasury stock // (contra-equity) | -50,000
- @g4 (total) True total // assets | ((@g4b 1,410,000))
```

Now group noncurrent assets. [p0] For property, plant, and equipment, carry each class [ti1] net of depreciation, while land is [p0b] never depreciated. [p1] The building has [p1b] $120,000 of accumulated depreciation, [p2] and equipment has [p2b] $50,000. [ppet] Check the schedule: [q1] land stays at cost, [q2] the building nets to $360,000, [q3] and equipment nets to $150,000. [q4] [q4b] Net property, plant, and equipment reach [q4c] [ti4] $660,000. [inv] Next gather investments and [ti6] restricted funds: [i1] [i1b] $40,000 of warehouse cash [i2] and the [i2b] $70,000 equity-method investment [i3] total [i3b] $110,000. [oth] Then list intangibles and [ti2] deferred tax assets. [o1] The net patent is amortized, while [o1b] goodwill stands on its own line. [o2] A [o2b] deferred tax asset is always noncurrent, [o3] joined by [o3b] Year 4 prepaid insurance. [atotal] Sum the asset side: [t1] current assets, [t2] net property and equipment, [t3] and $278,000 of other long-term assets [t4] bring [t4b] total assets to [t4c] [ti3] $1,410,000. [tbgap] Notice why that sits [ti5] $245,000 below the trial balance: [g0] start from debits, [g1] net $180,000 of contra-assets, [g2] move the bond discount to liabilities, [g3] and move treasury stock to equity, [g4] leaving [g4b] $1,410,000 of true assets.

## Current liabilities and debt splits (cl)

```screen
strip 2
# Routine bills, deposits, and __@ti1 cash dividends__
[left 38]
image bills 1:1 w=440
[right]
list plain
- @b1 Accounts payable ($95k) and // __@b1b wages payable ($25k)__
- @b2 Unearned revenue ($18k): // __@b2b customer deposits__
- @b3 Declared __@b3b* cash dividends payable ($22k)__: // declaration creates the debt
--- @inst
# Split the __@ti4 installment note__ by due date
stack max=200 Installment note payable: $200,000 total
- @m1 green 50 __@m1b* $50,000__ ;; Due Year 3 // (current)
- @m2 gray 150 __@m2b $150,000__ ;; Due Years 4 to 6 // (noncurrent)
text @m3 Only the installment due __@m3b within one year__ moves up
--- @dem
# A __@ti2 demand note__ is always current
[left 38]
image debt-covenant-calendar 1:1 w=440
[right]
list plain
- @n1 Panda Hardware Co. owes __@n1b $40,000__ // on a bank note payable on demand
- @n2 The company hopes to pay in Year 4, // but __@n2b=yellow lender rights decide__
- @n3 Bank can call anytime, so // __@n3b=yellow* all $40,000 is current__
--- @cltab
# Current liabilities total __@ti3 $250,000__
statement Panda Hardware Co. ;; Current Liabilities, Dec 31, Year 2 | Amount
- @c1 Accounts payable ($95k) & wages payable ($25k) | $120,000
- @c2 Unearned revenue ($18k) & cash dividends ($22k) | 40,000
- @c3 Demand note payable | 40,000
- @c4 __@c4b Current portion of installment note__ | 50,000
- @c5 (double) __@c5b=arrow Total current liabilities__ | ((@c5c $250,000))
```

Now move to current liabilities, obligations settled within one year using current assets. [b1] Start with accounts payable and [b1b] accrued wages. [b2] Add unearned revenue for [b2b] customer deposits. [b3] Add declared [ti1] [b3b] cash dividends payable, because declaration creates a legal debt right away. [inst] Next, split the [ti4] installment note. Panda owes $200,000 across four annual installments starting June 30, Year 3. [m1] Move [m1b] $50,000 into current liabilities as the current portion of long-term debt, [m2] leaving [m2b] $150,000 noncurrent. [m3] Only what comes due [m3b] within one year moves up. [dem] Watch the [ti2] demand note trap. [n1] Panda owes [n1b] $40,000 on a bank note due on demand. [n2] Even if management plans to pay in Year 4, [n2b] lender rights decide classification, not borrower hopes. [n3] Because the bank can call it anytime, [n3b] all $40,000 is current. [cltab] Add up current liabilities: [c1] trade payables and wages, [c2] unearned revenue and cash dividends, [c3] the demand note, [c4] and [c4b] next year's note installment. [c5] [c5b] Current liabilities total [c5c] [ti3] $250,000.

## Noncurrent liabilities and two exceptions (ncl)

```screen
# Bonds carry __@ti1 net of their discount__
[left 38]
image bond 1:1 w=440
[right]
list plain
- @b1 Bonds due in Year 7 have // __@b1b $300,000__ face value
- @b2 Unamortized discount ($15,000) // is a __@b2b* contra-liability__
- @b3 Report bonds net at __@b3b* $285,000__; // deferred tax liability is __@b3c always noncurrent__
--- @nclt
# Noncurrent liabilities total __@ti3 $460,000__
statement Panda Hardware Co. ;; Noncurrent Liabilities, Dec 31, Year 2 | Amount
- @n1 Installment note, less current portion | $150,000
- @n2 Bonds payable ($300,000 less $15,000 discount) | 285,000
- @n3 __@n3b* Deferred tax liability__ | 25,000
- @n4 (double) __@n4b=arrow Total noncurrent liabilities__ | ((@n4c $460,000))
--- @exc
strip done 2 @e3b $710,000
# Two exceptions keep maturing debt __@ti2 noncurrent__
cards h=200
- @e1 ![locked-fund] __@e1b* Bond sinking fund__ ;; Paid from a noncurrent fund, // not current cash
- @e2 ![loan] __@e2b* Refinancing__ ;; Intent plus ability shown // before statements issue
text @e3 Total liabilities = $250,000 + $460,000 = __@e3b* $710,000__
```

Next, build noncurrent liabilities. [b1] Panda's bonds due in Year 7 carry a [b1b] $300,000 face amount. [b2] The unamortized discount is a [b2b] contra-liability with a debit balance, [b3] so report the bonds [ti1] net of discount at [b3b] $285,000. Remember, a deferred tax liability is [b3c] always noncurrent. [nclt] Check the section: [n1] the remaining note, [n2] net bonds payable, [n3] and [n3b] deferred income taxes [n4] bring [n4b] noncurrent liabilities to [n4c] [ti3] $460,000. [exc] Keep two exam exceptions in mind that hold maturing debt [ti2] noncurrent. [e1] First, debt paid from a noncurrent [e1b] bond sinking fund will not drain current cash, so it stays noncurrent. [e2] Second, short-term debt stays noncurrent when management has both intent and demonstrated ability to [e2b] refinance long-term before statements issue. [e3] Neither applies here, so total liabilities reach [e3b] $710,000.

## Stockholders' equity and balancing both sides (eq)

```screen
strip 3
# Cash dividend vs. __@ti5 stock dividend__
cards h=210
- @d1 ![bills] __@d1b* Cash dividend ($22,000)__ ;; Paid in cash: // __@d1c current liability__
- @d2 ![shares] __@d2b* Stock dividend ($15,000)__ ;; Paid in shares: // __@d2c* stays in equity__
--- @ts
# Watch __@ti1 AOCI__ and __@ti2 treasury stock__
[left 38]
image buy-back 1:1 w=440
[right]
list plain
- @q1 Common stock ($60k) and APIC ($320k) // show __@q1b paid-in capital__
- @q2 AOCI ($10k credit balance): // adds to equity __@q2b beside retained earnings__
- @q3 Treasury stock ($50k at cost): // __@q3b=yellow* subtracted__ at the bottom of equity
--- @eqtab
# Stockholders' equity totals __@ti3 $700,000__
statement Panda Hardware Co. ;; Stockholders' Equity, Dec 31, Year 2 | Amount
- @s1 Common stock, $1 par ($60k) & APIC ($320k) | $380,000
- @s2 Common stock dividend distributable | 15,000
- @s3 Retained earnings ($345k) & AOCI ($10k) | 355,000
- @s4 Less: __@s4b treasury stock, at cost__ | (50,000)
- @s5 (double) __@s5b=arrow Total stockholders' equity__ | ((@s5c $700,000))
--- @bal
strip done 3 @r3c $1,410,000
# Both sides agree at __@ti4 $1,410,000__
stack max=1410 Assets: __@r1b $1,410,000__
- @r1 green 472 $472,000 ;; Current assets
- @r1c gray 938 $938,000 ;; Noncurrent assets
stack max=1410 Liabilities and equity: __@r3c $1,410,000__
- @r2 green 250 $250,000 ;; Current liab.
- @r2c gray 460 $460,000 ;; Noncurrent liab.
- @r3 dark 700 __@r3b $700,000__ ;; Equity
```

Now assemble stockholders' equity. First, separate declared cash dividends from a declared [ti5] stock dividend. [d1] A [d1b] cash dividend will be paid in cash, making it a [d1c] current liability that lowers working capital. [d2] A [d2b] stock dividend distributable is settled in shares, not assets, so it [d2c] stays inside equity and never touches working capital. [ts] Check [ti1] AOCI and [ti2] treasury stock next. [q1] Common stock and APIC report [q1b] paid-in capital. [q2] The $10,000 credit balance in AOCI adds [q2b] right beside retained earnings. [q3] And $50,000 of treasury stock is contra-equity, [q3b] subtracted at cost at the bottom. [eqtab] Sum every line: [s1] common stock and APIC equal $380,000; [s2] add stock dividend distributable; [s3] add retained earnings and AOCI; [s4] and subtract [s4b] treasury stock. [s5] [s5b] Total equity equals [s5c] [ti3] $700,000. [bal] Now verify the equation. [r1] Current assets [r1c] plus noncurrent assets equal [r1b] $1,410,000. [r2] Current liabilities [r2c] plus noncurrent liabilities equal $710,000. [r3] Add [r3b] $700,000 of equity, and both sides match at [r3c] [ti4] $1,410,000.

## Working capital and the maturity shift (wc)

```screen
strip 4
# Measure __@ti1 working capital__ from current subtotals
[left 38]
image working-capital-pipes 1:1 w=440
[right]
eq @w1 $472,000 | @w1b - $250,000 | @w2 = ((@w2b **$222,000**))
small Working capital = current assets - current liabilities
text @w2c Positive cushion to pay __@w2d next year's bills__
--- @crat
# Divide them for __@ti4 the current ratio__
[left 38]
image scale 1:1 w=440
[right]
eq @w3 $472,000 | @w3b ÷ $250,000 | @w4 = ((@w4b **1.89**))
small Current ratio = current assets ÷ current liabilities
text @w4c Above 1.0 means __@w4d current assets exceed current debt__
--- @pay
# Paying a current bill __@ti5 leaves working capital flat__
[left 38]
image check 1:1 w=440
[right]
list plain
- @p1 Suppose Panda Hardware Co. pays // __@p1b $50,000__ of accounts payable
- @p2 Both sides fall equally: // __@p2b* working capital stays $222,000__
- @p3 Starting above 1.0, the ratio // __@p3b rises from 1.89 to 2.11__
--- @tw
# What if the bonds were due in __@ti2 eight months__?
columns h=260 $
- (legend) gray Bonds due in Year 7
- (legend) green Bonds due in 8 months
- @x1 Current assets | 472,000 | 472,000
- @x2 Current liabilities | 250,000 | ((@x2b 535,000))
text @x3 Moving $285,000 flips working capital to __@x3b=yellow* a $63,000 deficit__
--- @tw2
strip done 4 @y3b 0.88
# Total liabilities never moved, yet __@ti3 liquidity collapsed__
table Panda Hardware Co. | Bonds in Year 7 | Bonds in 8 months
- @y1 Total liabilities | $710,000 | @y1b $710,000
- @y2 Working capital | $222,000 | @y2b __@y2c=yellow* ($63,000)__
- @y3 Current ratio | 1.89 | @y3b __@y3c=yellow* 0.88__
text @y4 Classification drives __@y4b loan covenants__ even when totals stay flat
```

Why do lenders care so much about classification? [w1] Measure [ti1] working capital right off current assets [w1b] minus current liabilities, [w2] giving [w2b] $222,000: [w2c] a healthy cushion for [w2d] next year's bills. [crat] Now divide them for [ti4] the current ratio: [w3] $472,000 [w3b] divided by $250,000 [w4] equals [w4b] 1.89. [w4c] Staying above one means [w4d] current assets comfortably cover short-term debt. [pay] Watch a quick exam favorite: paying a current bill [ti5] leaves working capital flat. [p1] If Panda pays [p1b] $50,000 of accounts payable in cash, [p2] both sides drop equally so [p2b] working capital stays $222,000, [p3] while a ratio above one [p3b] climbs to 2.11. [tw] Now flip one maturity fact: what if those $285,000 bonds came due in [ti2] eight months, with no sinking fund and no refinancing? [x1] Current assets stay unchanged. [x2] Current liabilities jump to [x2b] $535,000. [x3] Working capital flips to [x3b] a $63,000 deficit. [tw2] Compare both columns. [y1] Total liabilities stay flat [y1b] either way. [y2] Yet working capital drops to [y2b] [y2c] negative $63,000, [y3] and the current ratio plunges to [y3b] [y3c] 0.88, so [ti3] liquidity collapsed. [y4] Classification drives [y4b] loan covenants even when balance sheet totals never move.

## The whole thing on one screen (recap)

```screen
# From a trial balance to a balance sheet
recap
- @z1 :droplets: Current assets | @z1 Order of liquidity; __@zz1* cut restricted cash__
- @z2 :building-2: Noncurrent assets | @z2 Net PP&E, goodwill, __@zz2* always DTA__
- @z3 :clock: Current liabilities | @z3 Pull __@zz3* next installment__ and demand notes
- @z4 :file-text: Noncurrent liabilities | @z4 Bonds __@zz4* net of discount__; always DTL
- @z5 :users: Equity | @z5 Keep stock div. & AOCI; __@zz5* deduct treasury__
- @z6 :gauge: Liquidity check | @z6 Debt shifts __@zz6* swing working capital__
```

Here's the whole build on one screen. [z1] Sort current assets by liquidity, splitting multi-year prepaids and [zz1] leaving out cash restricted for buildings. [z2] Group noncurrent assets, with net property and equipment, separate goodwill, and [zz2] deferred tax assets always noncurrent. [z3] Pull [zz3] next year's debt installment, demand notes, and declared cash dividends into current liabilities. [z4] Carry long-term bonds [zz4] net of discount, with deferred tax liabilities always noncurrent. [z5] Build equity with stock dividends distributable and AOCI, and [zz5] deduct treasury stock at cost. [z6] Finally, check working capital and the current ratio, because reclassifying one bond can [zz6] swing liquidity overnight.

## Where to go next (outro)

That's turning a trial balance into a classified balance sheet. [links] The full Balance Sheet chapter, practice questions, and simulation are free on cpabear.com. [next] In the next video, we'll take a trial balance and build a multiple-step income statement from net sales all the way down to discontinued operations. [date] See you there.
