---
number: 13.10
title: The government-wide statements // from trial balances
subtitle: Full-accrual conversion worksheet entries, Statement of Activities, and internal service funds
bear: journal
voice: Rob
spoken: shine
---

## Converting modified accrual to full accrual on one worksheet (hook)

```screen
# Convert __@ti1 fund trial balances__ on a worksheet
[left 40]
image statehouse 1:1 w=480
[right]
big @one Five core worksheet entries // flip __@one2* modified accrual to full accrual__
list plain
- @a1 __@a1a* Capitalize__ capital outlay & book depreciation
- @a2 __@a2a* Reclassify__ bond proceeds & principal payments
- @a3 __@a3a* Accrue__ interest, leave, and unavailable taxes
- @a4 __@a4a* Eliminate__ internal service fund profits
--- @far
# Where FAR stops, and __@ti2 BAR runs the conversion__
buckets h=190
- @f1 ![bookkeeper] FAR
  - @f2 Contrasts fund focus against // government-wide economic resources
- @b1 ![ledger] BAR
  - @b2 Posts __@b3* worksheet entries__, builds the // Statement of Activities, and __@b4* folds in ISFs__
```

Governments keep their day-to-day governmental fund ledgers on modified accrual, yet GASB 34 requires government-wide financial statements on the full-accrual economic resources basis. [ti1] Rather than keeping a second set of books all year, accountants run a year-end conversion worksheet straight off the combined governmental fund trial balance! [one] [one2] Five core adjustments power almost every conversion simulation on BAR: [a1] [a1a] capitalizing capital outlays and adding depreciation, [a2] [a2a] turning bond proceeds into liabilities and principal payments into debt reductions, [a3] [a3a] accruing interest, compensated absences, and unavailable revenues, [a4] and [a4a] folding in internal service funds while eliminating internal profits. [far] In FAR, [f1] [f2] you learn why the two bases differ. [b1] In [ti2] BAR, [b2] you post the [b3] worksheet conversion entries, assemble the Statement of Activities and Statement of Net Position, and compute the [b4] internal service fund look-back. [title] In this video, we'll post [five] Bear County's five core conversion entries, build [act] the Statement of Activities and Statement of Net Position, check [extra] four extra worksheet accruals at Grizzly County, and work [isf] the internal service fund look-back elimination.

## Step 1: five conversion entries (five)

```screen
# Bear County: __@ti1 capital asset__ worksheet entries (1 & 2)
[left 64]
journal Entries 1 & 2 (capital outlay and depreciation)
- @j1 Dr Capital assets | 8,000,000
- @j2 Cr Expenditures: capital outlay | 8,000,000
- @j3 Dr Depreciation expense | 3,200,000
- @j4 Cr Accumulated depreciation | 3,200,000
[right]
image new-bridge 1:1 w=420
--- @debt
# Bear County: __@ti3 debt and interest__ entries (3 to 5)
[left 64]
journal Entries 3 to 5 (bonds and accrued interest)
- @j5 Dr OFS: bond proceeds | 5,000,000
- @j6 Cr Bonds payable | 5,000,000
- @j7 Dr Bonds payable | 2,000,000
- @j8 Cr Expenditures: principal | 2,000,000
- @j9 Dr Interest expense | 150,000
- @j10 Cr Accrued interest payable | 150,000
[right]
image city-bond 1:1 w=420
--- @check
# What __@ti2 vanishes__ from expenses ($10M removed)
bridge h=440 $k
- @b1 (start) Total fund expenditures | 19,400
- @b2 green Capitalize capital outlay | -8,000
- @b3 green Remove bond principal | -2,000
- @b4 dark Add depreciation ($1.2M + $2M) | +3,200
- @b5 dark Accrue year-end interest | +150
- @b6 (total) Government-wide expenses | 12,750
```

Walk through Bear County's combined governmental funds trial balance of $27,800,000. On the fund books, Bear spent $3,500,000 on general government, $5,000,000 on public safety, $8,000,000 on capital outlay, $2,000,000 on bond principal, and $900,000 on bond interest, and issued $5,000,000 of new bonds as an other financing source. Now post the [ti1] five worksheet entries (remember, these never touch the fund ledgers!). [j1] [j2] Entry 1: debit Capital assets and credit Expenditures: capital outlay for $8,000,000. [j3] [j4] Entry 2: debit Depreciation expense ($1,200,000 general government, $2,000,000 public safety) and credit Accumulated depreciation for $3,200,000. [debt] Next, post [ti3] the three debt and interest entries. [j5] [j6] Entry 3: remove $5,000,000 of bond proceeds from OFS and credit Bonds payable. [j7] [j8] Entry 4: debit Bonds payable and credit Expenditures: principal for $2,000,000. [j9] [j10] Entry 5: debit Interest expense and credit Accrued interest payable for $150,000. [check] Watch the expense bridge: [b1] total fund expenditures of $19,400,000 drop by [ti2] $10,000,000 as [b2] $8,000,000 capital outlay and [b3] $2,000,000 principal vanish, then add [b4] $3,200,000 depreciation and [b5] $150,000 accrued interest, [b6] landing squarely on $12,750,000 of full-accrual expenses!

## Step 2: Activities and Net Position (act)

```screen
# Statement of Activities: __@ti1 net cost__, then taxes
statement Bear County Governmental Activities ;; Statement of Activities | Net (Exp.) / Rev.
- @a1 General gov. ($4.7M exp. vs. $1.8M charges) | ($2,900,000)
- @a2 Public safety ($7.0M exp. vs. $1.2M op. + $3.0M cap. grants) | (2,800,000)
- @a3 Interest on long-term debt ($900k paid + $150k accrued) | (1,050,000)
- (total) @a4 __@a4a=arrow Total net expense ($12.75M - $6.0M prog. rev.)__ | ((@ne -$6,750,000))
- @a5 General revenues: property taxes | 14,000,000
- (total) @a6 Change in net position | ((@chg +$7,250,000))
- @a7 Beginning net position ($2.8M FB + $40M cap. - $20M debt) | 22,800,000
- (double) @a8 __@a8a=arrow Ending net position__ | ((@np $30,050,000))
--- @snp
# Statement of Net Position ties right to __@ti2 $30,050,000__
[left 68]
statement Bear County Governmental Activities ;; Statement of Net Position | Year-End
- @s1 Cash ($6.0M) + taxes receivable ($2.4M) | $8,400,000
- @s2 Capital assets, net ($40M + $8M - $3.2M dep.) | 44,800,000
- (total) @s3 Total assets | $53,200,000
- @s4 Accrued interest ($150k) + bonds ($20M + $5M - $2M) | (23,150,000)
- @s5 Net investment in capital assets ($44.8M - $23.0M) | $21,800,000
- @s6 Unrestricted net position | 8,250,000
- (double) @s7 __@s7a=arrow Total net position (ties to Activities!)__ | ((@endnp $30,050,000))
[right]
image government 1:1 w=400
```

Now drop those converted figures straight into both government-wide statements. Start with the Statement of Activities, which puts [ti1] net expense by function on top and general taxes below. [a1] General government expenses ($3.5 million plus $1.2 million depreciation or $4.7 million) minus $1.8 million charges for services leave a $2,900,000 net expense. [a2] Public safety expenses ($5.0 million plus $2.0 million depreciation or $7.0 million) minus $1.2 million operating grants and $3.0 million capital grants leave a $2,800,000 net expense. [a3] Interest on long-term debt totals $1,050,000 ($900,000 paid plus $150,000 accrued). [a4] [a4a] Total net expense is [ne] minus $6,750,000. [a5] Below the line, general property taxes bring in $14,000,000, [a6] giving a [chg] plus $7,250,000 change in net position. [a7] Add beginning net position ($2.8 million fund balance plus $40 million beginning capital assets minus $20 million beginning bonds equals $22,800,000), [a8] [a8a] and ending net position hits [np] $30,050,000. [snp] Verify on the Statement of Net Position: [s1] $8,400,000 current assets [s2] plus $44,800,000 net capital assets [s3] equal $53,200,000 total assets, [s4] minus $23,150,000 liabilities (accrued interest plus $23 million ending bonds). [s5] Net investment in capital assets is $44.8 million minus $23 million, or $21,800,000, [s6] plus $8,250,000 unrestricted, [s7] [s7a] tying straight to [ti2] [endnp] $30,050,000!

## Four more worksheet accruals (extra)

```screen
# Four extra entries in a __@ti1 conversion worksheet__
table Conversion item | Worksheet debit & credit | Effect on Change in Net Position
- @x1 Unavailable property taxes | Dr Deferred inflows / Cr Tax revenue | __@e1* +Change in unavailable__ ($315k)
- @x2 Bond premium / discount | Amortize premium (Cr Int.) or discount (Dr Int.) | __@e2* Premium +, Discount -__
- @x3 Compensated absences | Dr Expense / Cr Long-term payable | __@e3* -Increase__ (or +decrease!)
- @x4 GASB 68 pensions | Add back fund contrib.; subtract GASB 68 exp. | __@e4* Contrib. minus expense__
--- @kodiak
# Two quick sign traps candidates miss on exam day
buckets h=190
- @k1 ![calendar] __@k1a* Unavailable revenue drops (-$120k)__
  - @k2 Older taxes finally became available // in the funds this year
  - @k3 Funds booked revenue now, yet // GW booked it earlier: __@k3a=yellow subtract $120k__!
- @p1 ![coins] __@p1a* Kodiak pension contrib. > expense__
  - @p2 Fund paid $900k contribution; // GASB 68 expense is only $650k
  - @p3 Funds charged $250k MORE: // __@p3a* add +$250k__ to net position change!
```

On a full BAR simulation, four more accrual items routinely ride alongside capital assets and debt on [ti1] the conversion worksheet. [x1] First, unavailable property taxes: debit Deferred inflows and credit Property tax revenue, [e1] adding the year's increase in unavailable revenue (like Grizzly County's $315,000). [x2] Second, bond premiums and discounts: amortizing a premium reduces interest expense and [e2] raises net position; amortizing a discount increases interest expense and lowers net position (like Bear City's $900,000 interest plus $40,000 accrued plus $60,000 discount amortization equals $1,000,000 interest expense). [x3] Third, compensated absences: [e3] subtract an increase in the long-term accrual, or add back a decrease when employees used more leave than they earned. [x4] Fourth, GASB 68 pensions: [e4] add back the fund's contribution expenditure and subtract GASB 68 pension expense. [kodiak] Watch both sign traps carefully! [k1] [k1a] If unavailable taxes drop by $120,000 because old taxes were collected this year, [k2] [k3] [k3a] subtract $120,000, because government-wide statements already recognized that revenue in an earlier year! [p1] [p1a] And at Kodiak County, where the fund contributed $900,000 while GASB 68 pension expense was only $650,000, [p2] [p3] [p3a] add back the $250,000 difference!

## Internal service fund look-back (isf)

```screen
# Internal service funds join __@ti1 gov. activities__
[left 64]
list numbers
- @s1 Add ISF balance sheet ;; Fold ISF assets & liabilities into governmental activities
- @s2 Eliminate internal billings ;; Cancel ISF revenue against fund expenditures (no double counting)
- @s3 Allocate ISF profit or loss ;; Look-back adjusts each function's expense to __@s3a* actual cost__
[right]
image delivery-truck 1:1 w=420
--- @fleet
# Fleet fund: __@ti2 $100,000 profit__ cuts dept. costs
[left 44]
doc Fleet ISF results ;; Grizzly County
- @f1 Billed Public Safety | $600,000 (60%)
- @f2 Billed Public Works | $400,000 (40%)
- @f3 Actual fleet costs | ($900,000)
- @f4 (hl@f4a) Overcharge (ISF profit) | +$100,000
[right]
bridge h=400 $k
- @b1 (start) Public Works (w/ billing) | 5,000
- @b2 green 40% share of $100k profit | -40
- @b3 (total) GW Public Works expense | 4,960
```

Finish with the third pillar of the worksheet: internal service funds, or {ISF|I S F}s, like a city motor pool or IT shop. Because they mainly serve governmental departments, GASB 34 folds them into [ti1] governmental activities using three steps. [s1] First, add the {ISF|I S F}'s net position (assets and liabilities) into governmental activities. [s2] Second, eliminate internal billings so costs aren't counted twice, once in the department and again in the motor pool. [s3] Third, run the **look-back adjustment**: allocate the {ISF|I S F}'s profit or loss back to the functions it billed so expenses reflect [s3a] actual cost! [fleet] Watch Grizzly County's fleet fund: [f1] it billed Public Safety $600,000 (60%) [f2] and Public Works $400,000 (40%), [f3] while actual costs were $900,000, [f4] [f4a] leaving a [ti2] $100,000 profit, meaning departments were overcharged! [b1] Public Works starts at $5,000,000 including its $400,000 billing. [b2] Allocate 40% of the $100,000 overcharge, minus $40,000, back to Public Works (and minus $60,000 to Public Safety), [b3] bringing government-wide Public Works expense to $4,960,000. Had the fleet fund lost money instead, departments were undercharged, so you would add the loss to their expenses.

## The whole thing on one screen (recap)

```screen
# Converting trial balances to government-wide
recap
- @r1 :building-2: Capital assets | Capitalize __@r1a* capital outlay__ and record depreciation by function
- @r2 :landmark: Long-term debt | Move __@r2a* bond proceeds__ to liabilities; remove principal expenditures
- @r3 :percent: Interest & bonds | Accrue unpaid interest; amortize __@r3a* premiums (-) & discounts (+)__
- @r4 :clock: Unavailable & leave | Add net rise in __@r4a* unavailable taxes__; adjust leave & GASB 68 pensions
- @r5 :bar-chart-2: Activities format | Show __@r5a* net (expense) revenue__ by function first, general taxes below
- @r6 :truck: ISF look-back | Eliminate internal billings; return __@r6a* ISF profit (-exp) or loss (+exp)__
```

Here's the conversion worksheet on one screen. [r1] Capitalize [r1a] capital outlay and allocate depreciation to functions. [r2] Move [r2a] bond proceeds to liabilities and remove principal expenditures. [r3] Accrue interest and amortize [r3a] bond premiums and discounts into interest expense. [r4] Adjust for the net change in [r4a] unavailable revenues, compensated absences, and GASB 68 pensions versus contributions. [r5] Present [r5a] net expense by function first on the Statement of Activities, with general taxes below. [r6] And fold in internal service funds by eliminating billings and returning [r6a] ISF profit as a cost reduction or loss as a cost increase.

## Where to go next (outro)

Run those same worksheet entries in order every time, and any government-wide trial balance conversion locks right together. [links] The full Government-Wide Financial Statements and Conversion chapters are free on cpabear.com, with practice questions and conversion worksheets. [next] Next, we finish Area Three by comparing the exact same lease, cloud software subscription, and bond refunding on both fund and government-wide books. [date] See you there.
