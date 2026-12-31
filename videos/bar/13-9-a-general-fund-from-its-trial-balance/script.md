---
number: 13.9
title: A general fund // from its trial balance
subtitle: Building the operating statement, closing entry, and balance sheet under modified accrual
bear: books
voice: Rob
spoken: shine
---

## Turning a county trial balance into two fund statements (hook)

```screen
# Build the __@ti1 operating statement__, then __@ti2 balance sheet__
[left 40]
image courthouse 1:1 w=480
[right]
big @one Modified accrual flips // three habits from __@one2* corporate GAAP__
list plain
- @a1 __@a1a* No capital assets__ or long-term // bonds on the fund balance sheet
- @a2 __@a2a* Transfers out__ sit below // expenditures as other financing uses
- @a3 __@a3a* Unavailable taxes__ sit as // deferred inflows, not liabilities
--- @far
# Where FAR stops, and __@ti3 BAR builds the statements__
buckets h=190
- @f1 ![bookkeeper] FAR
  - @f2 Introduces measurement focus // and the five governmental funds
- @b1 ![ledger] BAR
  - @b2 Works a full __@b3* trial balance__ // into both statements and __@b4* five fund layers__
```

Every governmental fund on BAR uses the current financial resources measurement focus and modified accrual accounting. [ti1] When a simulation hands you a city or county's adjusted trial balance and asks for both fund statements, always build the operating statement first, [ti2] then the balance sheet, because ending fund balance feeds straight into the bottom of the balance sheet. [one] Modified accrual flips three reflexes from [one2] corporate GAAP: [a1] [a1a] no buildings or bonds payable appear on the fund balance sheet; [a2] [a2a] interfund transfers sit in their own section below expenditures; [a3] and [a3a] property taxes collected past the 60-day window sit as deferred inflows of resources, never as liabilities. [far] In FAR, [f1] [f2] you learn the five fund names and modified accrual basics. [b1] In [ti3] BAR, [b2] you turn a full [b3] adjusted trial balance into both statements and classify [b4] every dollar of ending fund balance. [title] In this video, we'll scan [tb] Grizzly County's General Fund trial balance, build [op] the operating statement and closing entry, assemble [bs] the balance sheet with nonspendable and unassigned fund balance, check [layers] all five GASB 54 layers, and catch [road] two special-revenue traps on encumbrances and asset sales.

## Scanning Grizzly County's trial balance (tb)

```screen
# Grizzly County: __@ti1 sort every account__ first
table tight Trial balance ($14,410,000 total) | Debit | Credit | Statement
- @t1 Cash, taxes rec., due from, inv. | $4,210,000 | | __@s1* Balance Sheet__
- @t2 AP, due to, unearned revenue | | $610,000 | __@s2* Balance Sheet__
- @t3 Deferred inflows (unavail. tax) | | 180,000 | __@s3* Balance Sheet__
- @t4 Fund balance, beginning | | 2,700,000 | __@s4* Operating to BS__
- @t5 Revenues (prop., sales, fees) | | 10,920,000 | __@s5* Operating__
- @t6 Expenditures + transfers out | 10,200,000 | | __@s6* Operating__
```

Start by sorting Grizzly County's September 30 adjusted trial balance, which totals $14,410,000 on both sides. [ti1] Before touching a calculator, tag every account by which statement it belongs on. [t1] Cash of $3,200,000, property taxes receivable of $800,000, due from special revenue fund of $150,000, and inventories of $60,000 total $4,210,000 of current financial assets for the [s1] balance sheet. [t2] Accounts payable ($420,000), due to capital projects fund ($100,000), and unearned revenue ($90,000) total $610,000 of liabilities for the [s2] balance sheet. [t3] Deferred inflows for unavailable property taxes, $180,000, sit in their own section on the [s3] balance sheet, separate from liabilities. [t4] Beginning fund balance is $2,700,000, [s4] bridging both statements. [t5] Revenues total $10,920,000, [s5] and [t6] expenditures of $8,850,000 plus transfers out of $1,350,000 belong on the [s6] operating statement. Notice what is completely absent: zero buildings, zero depreciation, and zero general obligation bonds!

## Step 1: operating statement (op)

```screen
# Operating statement: revenues, expenditures, transfers
statement Grizzly County General Fund ;; Operating Statement | Year Ended Sep 30
- @r1 Property taxes ($7.5M), sales ($2.8M), charges ($620k) | $10,920,000
- @e1 Current expenditures (gen. gov., safety, works, rec.) | (8,500,000)
- @e2 Capital outlay expenditures | (350,000)
- (total) @ex Excess of revenues over expenditures | $2,070,000
- @o1 Other financing uses: transfers out ($800k + $550k) | (1,350,000)
- (total) @nc __@nc2=arrow Net change in fund balance__ | ((@net +$720,000))
- @bg Beginning fund balance | 2,700,000
- (double) @ef __@ef2=arrow Ending fund balance__ | ((@endfb $3,420,000))
--- @close
# Closing entry moves __@ti2 +$720,000__ into Fund Balance
[left 64]
journal Sep 30 closing entry (summarized)
- @j1 Dr Revenues (property, sales, charges) | 10,920,000
- @j2 Cr Expenditures (current + capital outlay) | 8,850,000
- @j3 Cr Transfers out (debt service + capital projects) | 1,350,000
- @j4 Cr Fund balance (net increase) | 720,000
[right]
image books-close 1:1 w=420
```

Now build Step 1: the Statement of Revenues, Expenditures, and Changes in Fund Balance, following GASB's fixed section order. [r1] Start with revenues by source: $7,500,000 property taxes, $2,800,000 sales taxes, and $620,000 charges for services, totaling $10,920,000. [e1] Next come expenditures by function: $2,100,000 general government, $4,200,000 public safety, $1,500,000 public works, and $700,000 culture and recreation, totaling $8,500,000, [e2] plus $350,000 of capital outlay, giving $8,850,000 total expenditures. [ex] Revenues minus expenditures leave a $2,070,000 excess. [o1] Now drop to Other Financing Uses for the two transfers out: $800,000 to the debt service fund and $550,000 to the capital projects fund, totaling $1,350,000. Never mix transfers into expenditures! [nc] [nc2] Net change in fund balance is [net] plus $720,000. [bg] Add $2,700,000 beginning fund balance, [ef] [ef2] and ending fund balance is [endfb] $3,420,000. [close] The closing entry locks it in: [j1] debit all revenues for $10,920,000, [j2] credit all expenditures for $8,850,000, [j3] credit transfers out for $1,350,000, [j4] and credit Fund Balance for [ti2] $720,000, lifting it from $2,700,000 to $3,420,000.

## Step 2: fund balance sheet (bs)

```screen
# Balance sheet: $4.21M assets tie to ending fund balance
statement Grizzly County General Fund ;; Balance Sheet | Sep 30
- @a1 Cash ($3.2M), taxes rec. ($800k), due from ($150k), inv. ($60k) | $4,210,000
- (double) @a2 Total assets | $4,210,000
- @l1 Total liabilities (AP $420k, due to $100k, unearned $90k) | $610,000
- @d1 Deferred inflows: unavailable property taxes | 180,000
- @f1 Fund balance: Nonspendable (inventories) | 60,000
- @f2 Fund balance: Unassigned (remainder) | 3,360,000
- (total) @f3 __@f3a=arrow Total fund balance (ties to Step 1!)__ | ((@fb $3,420,000))
- (double) @tot Total liabilities, deferred inflows, and fund balance | $4,210,000
--- @check
# Why __@ti1 $60,000__ becomes Nonspendable fund balance
[left 64]
stack max=3420 Grizzly County ending fund balance: $3,420,000 ($k)
- @s1 green 3360 $3,360k ;; Unassigned (available for any purpose)
- @s2 dark 60 $60k ;; Nonspendable
note @inv Inventory rule ;; Inventories and prepaids are __@inv2* not in spendable form__, so carve out __@inv3* $60,000 Nonspendable__ first!
[right]
image warehouse 1:1 w=420
```

Now build Step 2: the Balance Sheet. [a1] [a2] Total assets sit at $4,210,000. [l1] Liabilities total $610,000. [d1] Deferred inflows of resources sit on their own line right below liabilities at $180,000: those are property taxes expected to be collected more than 60 days after year-end, so they aren't available yet. [f3] [f3a] Total fund balance drops straight in from Step 1 at [fb] $3,420,000. Check the equation: $610,000 plus $180,000 plus $3,420,000 equals [tot] $4,210,000 on the nose! Now split that $3,420,000 into its GASB 54 categories. [check] [s1] [s2] Because Grizzly holds [ti1] $60,000 of physical inventories on the asset side, [inv] inventories and prepaid items are [inv2] not in spendable form. [f1] Carve out [inv3] $60,000 as Nonspendable fund balance, [f2] leaving $3,360,000 as Unassigned in the General Fund.

## Five GASB 54 fund balance layers (layers)

```screen
# GASB 54 ranks fund balance from __@ti1 tightest__ to __@ti2 loosest__
table GASB 54 layer | Who sets the constraint? | Which funds can show positive?
- @g1 1. Nonspendable | Form (inventory, prepaids) or permanent principal | Any governmental fund
- @g2 2. Restricted | __@c2* External__ (law, creditors, grantors) | Any governmental fund
- @g3 3. Committed | __@c3* Highest governing body__ (formal ordinance) | Any governmental fund
- @g4 4. Assigned | Management intent (or encumbrances) | Any governmental fund
- @g5 5. Unassigned | Residual balance (no constraints) | __@c5=yellow* General Fund ONLY__ (+ deficits)
```

Keep all five GASB 54 layers straight when you classify ending fund balance, ranked from [ti1] tightest constraint to [ti2] loosest. [g1] Nonspendable covers assets not in spendable form, like Grizzly's $60,000 inventory, or permanent fund principal that must stay intact. [g2] Restricted reflects [c2] external limits from state statutes, bond covenants, or grantors. [g3] Committed requires formal action by the government's [c3] highest decision-making body, such as a city council ordinance. [g4] Assigned captures management's intended use, or positive residual balances in special revenue, debt service, or capital projects funds. [g5] And watch the #1 exam trap on Unassigned: only the [c5] General Fund can report a positive Unassigned fund balance! Other governmental funds only use Unassigned if they have a negative deficit balance.

## Special revenue fund check (road)

```screen
# Road fund: __@ti1 open encumbrances__ never cut total FB
[left 68]
bridge h=440 $k
- @b1 (start) Beginning FB (Oct 1) | 500
- @b2 green Revenues (fuel tax + grant) | +3,000
- @b3 gray Expenditures (works + cap.) | -3,200
- @b4 green OFS (transfer + grader sale) | +340
- @b5 (total) Ending FB (Sep 30) | 640
[right]
image paving 1:1 w=420
--- @traps
# Two traps inside Grizzly's road fund trial balance
buckets h=190
- @k1 ![checklist] __@k1a* Open encumbrances ($150,000)__
  - @k2 Purchase orders outstanding // at year-end are __@k2a=yellow NOT expenditures__
  - @k3 Never subtract $150k from total FB // (only affects how FB is classified!)
- @m1 ![truck-sale] __@m1a* Grader sale proceeds ($40,000)__
  - @m2 Capital asset isn't on fund books, // so no book gain or loss
  - @m3 Full $40k proceeds enter as // __@m3a* other financing source__ (+$40k FB)
```

Close with one fast BAR trial-balance check on Grizzly County's special revenue road fund. [b1] Beginning fund balance is $500,000. [b2] Revenues total $3,000,000 ($2,400,000 motor fuel tax plus $600,000 state road grant). [b3] Expenditures total $3,200,000 ($2,300,000 public works plus $900,000 capital outlay), creating a $200,000 deficiency. [b4] Other financing sources add $340,000: a $300,000 transfer in from the general fund plus $40,000 cash proceeds from selling a used road grader. [b5] Ending total fund balance lands at $640,000. [traps] Watch the two traps built right into that trial balance! [k1] [k1a] First, the road fund has $150,000 of open purchase-order encumbrances at year-end. [k2] Encumbrances are budgetary commitments, [k2a] not expenditures or liabilities! [ti1] [k3] Never subtract that $150,000 from total fund balance; it stays inside the $640,000 total as restricted, committed, or assigned. [m1] [m1a] Second, selling a used road grader for $40,000 creates no book gain or loss on the fund books because the grader wasn't recorded there; [m2] [m3] the entire $40,000 increases fund balance as an [m3a] other financing source!

## The whole thing on one screen (recap)

```screen
# Building a governmental fund from its trial balance
recap
- @r1 :list-ordered: Statement order | Build the __@r1a* operating statement first__ to get ending fund balance
- @r2 :building-2: Modified accrual | Capital outlay is an __@r2a* expenditure__; no fixed assets or bonds on BS
- @r3 :arrow-right-left: Other financing | Keep __@r3a* transfers__ and asset sale proceeds below expenditures
- @r4 :clock: Deferred inflows | Property taxes past __@r4a* 60 days__ sit below liabilities, never inside them
- @r5 :layers: Five GASB 54 layers | Carve out __@r5a* Nonspendable__ (inventory); positive Unassigned is GF only
- @r6 :file-check: Open encumbrances | Commitments __@r6a* never reduce__ total ending fund balance
```

Here's the whole workflow. [r1] Always build the [r1a] operating statement first so ending fund balance flows straight onto the balance sheet. [r2] Under modified accrual, capital outlay is an [r2a] expenditure and long-term capital assets and bonds stay off the fund balance sheet. [r3] Report [r3a] transfers and capital asset sale proceeds in other financing sources and uses, below expenditures. [r4] Present unavailable property taxes past the [r4a] 60-day window as deferred inflows of resources, never liabilities. [r5] Carve out [r5a] Nonspendable fund balance for inventories and prepaids, and keep positive Unassigned fund balance exclusively in the General Fund. [r6] And open encumbrances [r6a] never reduce total ending fund balance.

## Where to go next (outro)

Build the operating statement first, close into fund balance, and sort the five layers, and any governmental fund trial balance ties out on the first pass. [links] The full Governmental Funds Financial Statements chapter is free on cpabear.com, with practice questions on fund trial balances and GASB 54 layers. [next] Next, we convert those same governmental fund trial balances all the way into full-accrual government-wide financial statements. [date] See you there.
