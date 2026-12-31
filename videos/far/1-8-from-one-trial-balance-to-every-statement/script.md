---
number: 1.8
title: From one trial balance // to every statement
subtitle: Adjust the balances, build the set, and make every page tie
bear: chapters
voice: Rob
spoken: shine
strip: Adjustments | Income & OCI | Equity & balance sheet | Cash flows & ties
links: Sample Financial Statements: the chapter and its practice questions
---

## One trial balance, five connected statements (hook)

```screen
# Build the five statements __@ti1 in one strict order__
[left 42]
image trial-balance-sorter 4:3 w=540
[right]
list plain
- @h1 Start with one __@h1b adjusted trial balance__
- @h2 Each statement hands a __@h2b* key total__ // to the next page
- @h3 Finish by proving __@h3b* every cross-statement tie__
--- @ord
# Follow __@ti2 the build chain__ from left to right
svg h=230
<trail y="110" stops="o1 140, o2 420, o3 700, o4 980, o5 1260, o6 1500" />
<icon name="table-2" x="140" y="34" size="46" />
<icon name="trending-up" x="420" y="34" size="46" />
<icon name="layers" x="700" y="34" size="46" />
<icon name="users" x="980" y="34" size="46" />
<icon name="scale" x="1260" y="34" size="46" />
<icon name="banknote" x="1500" y="34" size="46" />
<text class="sm" x="140" y="162" text-anchor="middle">Adjusted<tspan x="140" dy="40">TB</tspan></text>
<text class="sm" x="420" y="162" text-anchor="middle">Income<tspan x="420" dy="40">statement</tspan></text>
<text class="sm" x="700" y="162" text-anchor="middle">Comp.<tspan x="700" dy="40">income</tspan></text>
<text class="sm" x="980" y="162" text-anchor="middle">Changes<tspan x="980" dy="40">in equity</tspan></text>
<text class="sm" x="1260" y="162" text-anchor="middle">Balance<tspan x="1260" dy="40">sheet</tspan></text>
<text class="sm" x="1500" y="162" text-anchor="middle">Cash<tspan x="1500" dy="40">flows</tspan></text>
```

You never build a company's five financial statements on their own. [ti1] You build them in one strict order, [h1] starting from one [h1b] adjusted trial balance. [h2] Each page hands a [h2b] key total to the next page, [h3] and at the end you prove that [h3b] every cross-statement tie agrees. [ord] Follow [ti2] the build chain from left to right. [o1] Start with the adjusted trial balance. [o2] Build the income statement first to get net income. [o3] Next, comprehensive income adds gains that skip net income. [o4] Both flow into changes in equity, [o5] which gives you the equity section of the balance sheet. [o6] Last, cash flows show how cash moved across the year. [title] In this video, we'll build a full set for Polar Roasters Inc. We'll inspect [unadj] the unadjusted trial balance, post [adjust] four year-end entries, build [is_ci] income and comprehensive income, roll forward [equity] equity, build [bs] the balance sheet, derive [cf] cash flows, and check [tieout] the ties that catch errors fast.

## The unadjusted trial balance (unadj)

```screen
strip 1
# Polar Roasters Inc. on __@ti1 December 31, Year 2__
[left 42]
image roastery 4:3 w=540
[right]
list plain
- @p1 Roasts and sells coffee beans // to __@p1b regional cafes__
- @p2 Income tax rate is __@p2b 25%__
- @p3 Four year-end adjustments // are __@p3b* not yet posted__
--- @utb1
# Unadjusted trial balance: __@ti2 debits__
table Polar Roasters Inc., Unadjusted Debits | Debit
- @u1 Cash ($120k), AR ($140k), inventory ($150k) | $410,000
- @u2 AFS debt ($66k) and __@u2b roasting equipment ($360k)__ | 426,000
- @u3 __@u3b Treasury stock ($30k)__ and __@u3c dividends ($40k)__ | 70,000
- @u4 COGS ($320k), operating ($80k), interest ($10k) | 410,000
- @u5 (double) __@u5b=arrow Total debits__ | ((@u5c $1,316,000))
--- @utb2
# Unadjusted trial balance: __@ti3 credits__
table Polar Roasters Inc., Unadjusted Credits | Credit
- @v1 Accum. depr. ($80k) and accounts payable ($90k) | $170,000
- @v2 Long-term debt ($160k) and __@v2b deferred taxes ($14k)__ | 174,000
- @v3 Common stock & __@v3b APIC ($180k)__, RE ($180k), __@v3c AOCI ($12k)__ | 372,000
- @v4 Sales revenue | 600,000
- @v5 (double) __@v5b=arrow Total credits__ | ((@v5c $1,316,000))
```

Meet Polar Roasters Inc., roasting coffee beans for [p1] [p1b] regional cafes. It's [ti1] December 31, Year 2. [p2] Its tax rate is [p2b] 25%, [p3] and four year-end entries are [p3b] still missing from the ledger. [utb1] Scan the unadjusted [ti2] debits. [u1] Current assets hold cash, receivables, and inventory. [u2] Long-term assets hold available-for-sale bonds and [u2b] roasting equipment. [u3] Below sit [u3b] treasury stock and [u3c] cash dividends, [u4] plus cost of goods sold, operating costs, and interest. [u5] [u5b] Debits total [u5c] $1,316,000. [utb2] Now scan [ti3] credits. [v1] Accumulated depreciation and accounts payable come first, [v2] then debt and [v2b] deferred income taxes. [v3] Equity holds common stock and additional paid-in capital, or [v3b] APIC, beginning retained earnings, and beginning accumulated other comprehensive income, or [v3c] AOCI. [v4] Sales revenue sits at the bottom, [v5] so [v5b] credits match at [v5c] $1,316,000.

## Four year-end adjustments (adjust)

```screen
# Adjustment 1: record __@ti1 equipment depreciation__
[left 38]
image factory-machine 1:1 w=440
[right]
journal December 31, Year 2
- @a1 Dr __@a1b Depreciation expense__ | ((@a1c 20,000))
- @a2 Cr __@a2b Accum. depreciation__ | ((@a2c 20,000))
--- @wag
# Adjustment 2: accrue __@ti2 December wages__
[left 38]
image pay-stubs 1:1 w=440
[right]
journal December 31, Year 2
- @w1 Dr __@w1b Wages expense__ | ((@w1c 10,000))
- @w2 Cr __@w2b Wages payable__ | ((@w2c 10,000))
[full]
text @w3 Both entries cut pretax income by __@w3b $30,000__
--- @oci
# Adjustment 3: __@ti3 unrealized gain__ on debt securities
[left 38]
image bond 1:1 w=440
[right]
list plain
- @o1 Fair value rose __@o1b $8,000__ // from $66,000 to $74,000
- @o2 Tax at 25% is __@o2b $2,000__: // goes to __@o2c* OCI__, not tax expense
- @o3 Net unrealized gain in OCI: // __@o3b* $6,000__
--- @ocj
# Entry 3 splits the gain between __@ti4 tax__ and __@ti5 OCI__
journal December 31, Year 2
- @j1 Dr __@j1b Available-for-sale debt securities__ | ((@j1c 8,000))
- @j2 Cr __@j2b Deferred income taxes__ | ((@j2c=black 2,000))
- @j3 Cr __@j3b* Unrealized gain, OCI__ | ((@j3c 6,000))
text @j4 This gain __@j4b=yellow skips the income statement__
--- @tax
# Adjustment 4: __@ti6 income tax__ on $160,000 pretax
journal December 31, Year 2
- @t1 Dr __@t1b Income tax expense__ | ((@t1c 40,000))
- @t2 Cr __@t2b Income taxes payable__ | 36,000
- @t3 Cr __@t3b* Deferred income taxes__ | 4,000
--- @dtl
# Watch how __@ti8 deferred income taxes__ grew $6,000
stack max=6 Total Year 2 rise in deferred tax liability: __@d0 $6,000__
- @d1 green 4 __@d1b* $4,000__ ;; Operating deferred tax expense
- @d2 gray 2 __@d2b $2,000__ ;; Tax on OCI unrealized gain
text @d3 Only __@d3b $4,000__ enters income tax expense and cash flows
--- @atb
strip done 1 @x3b $1,394,000
# After four entries, the __@ti7 adjusted trial balance__ ties
[left 38]
image calculator-tape 1:1 w=440
[right]
list plain
- @x1 Unadjusted totals: __@x1b $1,316,000__
- @x2 Four entries add __@x2b $78,000__ // to both columns
- @x3 Adjusted totals balance at // __@x3b* $1,394,000__
```

Post all four missing entries before building a single page. [a1] Entry 1 records [ti1] equipment depreciation: debit [a1b] depreciation expense [a1c] $20,000, [a2] credit [a2b] accumulated depreciation [a2c] the same amount. [wag] Entry 2 accrues [ti2] December wages earned but unpaid: [w1] debit [w1b] wages expense [w1c] $10,000, [w2] credit [w2b] wages payable [w2c] the same. [w3] Together they trim pretax income by [w3b] $30,000. [oci] Entry 3 updates the available-for-sale bonds for their [ti3] unrealized gain. [o1] Fair value rose [o1b] $8,000. [o2] At 25%, deferred tax is [o2b] $2,000, charged to [o2c] other comprehensive income, or OCI, never tax expense, [o3] leaving [o3b] $6,000 net. [ocj] So Entry 3 splits the gain between [ti4] tax and [ti5] OCI: [j1] debit [j1b] the debt securities [j1c] $8,000, [j2] credit [j2b] deferred income taxes [j2c] $2,000, [j3] and credit [j3b] unrealized gain, OCI, [j3c] $6,000. [j4] It [j4b] skips net income entirely. [tax] Entry 4 records [ti6] income tax on $160,000 pretax income. [t1] Debit [t1b] income tax expense [t1c] $40,000, [t2] credit [t2b] taxes payable $36,000, [t3] and credit [t3b] deferred income taxes $4,000. [dtl] Pause on that hidden tie inside [ti8] deferred income taxes: [d0] the liability grew $6,000 total. [d1] [d1b] $4,000 came from operations, [d2] and [d2b] $2,000 came from OCI. [d3] Only [d3b] $4,000 enters tax expense and operating cash flows. [atb] [x1] Starting at [x1b] $1,316,000, [x2] four entries add [x2b] $78,000 to each column, [x3] so the [ti7] adjusted trial balance ties at [x3b] $1,394,000.

## Income and comprehensive income (is_ci)

```screen
strip 2
# Step 1: from sales to __@ti1 operating income__
statement Polar Roasters Inc. ;; Top of Income Statement, Year 2 | Year 2
- @i1 Net sales | $600,000
- @i2 Cost of goods sold | (320,000)
- @i3 (total) __@i3b Gross profit__ | 280,000
- @i4 Operating exp. ($80k + $20k depr. + $10k wages) | (110,000)
- @i5 (double) __@i5b=arrow Operating income__ | ((@i5c $170,000))
--- @is2
# Subtract interest and tax for __@ti3 net income__
statement Polar Roasters Inc. ;; Bottom of Income Statement, Year 2 | Year 2
- @n1 Operating income | $170,000
- @n2 Interest expense | (10,000)
- @n3 (total) Income before income taxes | 160,000
- @n4 Income tax expense (25%) | (40,000)
- @n5 (double) __@n5b=arrow Net income__ | ((@n5c $120,000))
--- @ci
strip done 2 @c3c $126,000
# Step 2: add OCI for __@ti2 comprehensive income__
statement Polar Roasters Inc. ;; Statement of Comprehensive Income | Year 2
- @c1 Net income (from income statement) | $120,000
- @c2 Unrealized gain, __@c2b net of $2,000 tax__ | 6,000
- @c3 (double) __@c3b=arrow Comprehensive income__ | ((@c3c $126,000))
text @c4 Under __@c4b ASC 220__, show one continuous statement // or __@c4c two consecutive statements__
```

Now build the statements in strict order, one page feeding the next. [i1] Step 1 starts at the top of the income statement with net sales, [i2] less cost of goods sold, [i3] leaving [i3b] $280,000 of gross profit to cover the rest of the business. [i4] Add depreciation and accrued wages to operating costs, [i5] and [i5b] [ti1] operating income equals [i5c] $170,000. [is2] Move down the page for [ti3] net income. [n1] Start with operating income, [n2] subtract interest expense from the loan, [n3] and pretax income is $160,000. [n4] Take off 25% income tax expense, [n5] and [n5b] net income lands at [n5c] $120,000. [ci] Step 2 immediately builds [ti2] comprehensive income right beside it. [c1] Start with that exact net income from the bottom line above. [c2] Add the $6,000 unrealized gain on the bonds, [c2b] net of its $2,000 deferred tax. [c3] [c3b] Comprehensive income equals [c3c] $126,000. [c4] Under [c4b] ASC 220, a company can present one continuous statement or [c4c] two consecutive statements like we did here.

## Changes in equity and the balance sheet (equity)

```screen
strip 3
# Step 3: roll forward __@ti1 retained earnings__
bridge h=360 $
- @r0 (start) Retained earnings, // Dec 31, Year 1 | 180,000
- @r1 (green) Net income | +120,000
- @r2 Cash dividends | -40,000
- @r3 (total) Retained earnings, // Dec 31, Year 2 | 260,000
--- @eqall
# Roll every __@ti4 equity component__ to Year 2
table Equity Rollforward | Year 1 | Year 2 Change | Year 2
- @e1 Common stock & APIC | $130,000 | @e1b +$50,000 stock | $180,000
- @e2 Retained earnings | 180,000 | @e2b +$120k NI, -$40k div. | 260,000
- @e3 __@e3b AOCI__ | 12,000 | @e3c +$6,000 OCI | 18,000
- @e4 __@e4b Treasury stock__ | 0 | @e4c -$30,000 buyback | (30,000)
- @e5 (double) __@e5b* Total equity__ | $322,000 | +$106,000 | ((@e5c $428,000))
--- @eqnote
# Watch where __@ti2 treasury stock__ and __@ti3 OCI__ land
[left 38]
image buy-back 1:1 w=440
[right]
list plain
- @q1 Buying back shares ($30,000) // does __@q1b=yellow not cut retained earnings__
- @q2 OCI ($6,000) goes to __@q2b* AOCI__, // never retained earnings
- @q3 Ending equity column becomes // __@q3b the balance sheet equity section__
```

Step 3 builds the statement of changes in equity, explaining how each owner claim moved during the year. [r0] First roll [ti1] retained earnings forward from last year's ending balance. [r1] Add Year 2 net income, [r2] subtract cash dividends declared to shareholders, [r3] and end cleanly at $260,000. [eqall] Now trace every [ti4] equity component from Year 1 to Year 2. [e1] Common stock and APIC grew [e1b] when Polar issued new shares for cash. [e2] Retained earnings stepped [e2b] up to $260,000. [e3] [e3b] AOCI added [e3c] this year's OCI to reach $18,000. [e4] [e4b] Treasury stock absorbed [e4c] the cash spent buying back shares. [e5] [e5b] Total equity climbs from $322,000 to [e5c] $428,000. [eqnote] Keep two exam rules sharp on [ti2] treasury stock and [ti3] OCI: [q1] under the cost method, buying back shares [q1b] never cuts retained earnings; [q2] OCI flows straight into [q2b] AOCI; [q3] and that ending equity column drops right into [q3b] the balance sheet without changing a single number.

## Building the classified balance sheet (bs)

```screen
# Step 4: start with __@ti4 current assets__
statement Polar Roasters Inc. ;; Current Assets, Dec 31 | Year 2 | Year 1
- @c1 Cash | $120,000 | $100,000
- @c2 Accounts receivable | 140,000 | 110,000
- @c3 Inventory | 150,000 | 130,000
- @c4 (double) __@c4b=arrow Total current assets__ | ((@c4c $410,000)) | $340,000
--- @ast
# Add noncurrent assets for __@ti1 total assets__
statement Polar Roasters Inc. ;; Assets Summary, Dec 31 | Year 2 | Year 1
- @a1 Total current assets | $410,000 | $340,000
- @a2 Available-for-sale debt, __@a2b at fair value__ | ((@a2c=black 74,000)) | 66,000
- @a3 Equipment, __@a3b net of accum. depr.__ | ((@a3c=black 260,000)) | 220,000
- @a4 (double) __@a4b=arrow Total assets__ | ((@a4c $744,000)) | $626,000
--- @dbt
# Split __@ti2 long-term debt__ by its next due date
[left 38]
image loan 1:1 w=440
[right]
list plain
- @d1 Total debt owed on Dec 31, Year 2: // __@d1b $160,000__
- @d2 Installment due within one year: // __@d2b* $40,000 current__
- @d3 Remaining installments: // __@d3b $120,000 noncurrent__
--- @cli
# List every __@ti5 current liability__
statement Polar Roasters Inc. ;; Current Liabilities, Dec 31 | Year 2 | Year 1
- @k1 Accounts payable | $90,000 | $70,000
- @k2 Wages payable & income taxes payable | 46,000 | 20,000
- @k3 Current portion of long-term debt | 40,000 | 40,000
- @k4 (double) __@k4b=arrow Total current liabilities__ | ((@k4c $176,000)) | $130,000
--- @bs2
strip done 3 @l4c $744,000
# Liabilities and equity match __@ti3 total assets__
statement Polar Roasters Inc. ;; Liabilities & Equity, Dec 31 | Year 2 | Year 1
- @l1 Total current liabilities | $176,000 | $130,000
- @l2 Noncurrent liabilities (__@l2b debt & DTL__) | 140,000 | 174,000
- @l3 Stockholders' equity | 428,000 | 322,000
- @l4 (double) __@l4b=arrow Total liabilities & equity__ | ((@l4c $744,000)) | $626,000
```

Step 4 builds the comparative classified balance sheet. [c1] Start with [ti4] current assets: cash rose across the year, [c2] accounts receivable grew with sales, [c3] and inventory rose too. [c4] [c4b] Current assets total [c4c] $410,000. [ast] Now add noncurrent assets for [ti1] total assets. [a1] Bring down current assets. [a2] Available-for-sale debt sits [a2b] at fair value of [a2c] $74,000, [a3] and equipment sits [a3b] net of depreciation at [a3c] $260,000. [a4] [a4b] Total assets reach [a4c] $744,000. [dbt] Before posting liabilities, split [ti2] long-term debt. [d1] Total debt is [d1b] $160,000: [d2] [d2b] $40,000 due within one year moves to current, [d3] leaving [d3b] $120,000 noncurrent. [cli] Gather every [ti5] current liability: [k1] accounts payable, [k2] accrued wages plus income taxes payable, [k3] and next year's debt installment. [k4] [k4b] Current liabilities equal [k4c] $176,000. [bs2] Now verify the whole right side. [l1] Take current liabilities, [l2] add [l2b] long-term debt and deferred income taxes of $140,000, [l3] and bring in $428,000 of equity straight from the equity statement. [l4] [l4b] Liabilities plus equity equal [l4c] $744,000, matching [ti3] total assets to the dollar.

## Statement of cash flows (cf)

```screen
strip 4
# Step 5: reconcile net income to __@ti1 operating cash__ (ASC 230)
[left 42]
image cash-to-accrual-bridge 4:3 w=540
[right]
list plain
- @f1 Start with net income: __@f1b $120,000__
- @f2 Add noncash items: __@f2b $20k depr.__ // and __@f2c* $4k deferred tax__ (exclude OCI tax)
- @f3 Subtract operating asset rises; // add __@f3b liability rises__
--- @ocf
# Operating activities bring in __@ti2 $140,000__
statement Polar Roasters Inc. ;; Operating Cash Flows, Year 2 | Amount
- @c1 Net income | $120,000
- @c2 Depreciation ($20k) & __@c2b deferred tax ($4k)__ | 24,000
- @c3 Rise in receivables (-$30k) & inventory (-$20k) | (50,000)
- @c4 Rise in AP (+$20k), wages (+$10k), & tax (+$16k) | 46,000
- @c5 (double) __@c5b=arrow Cash from operating activities__ | ((@c5c $140,000))
--- @invf
# Investing and financing explain __@ti6 capital moves__
buckets h=160
- @n0 ![factory-machine] __@n0b Investing (-$60,000)__
  - @n1 Paid $60,000 cash // for roasting equipment
- @m0 ![buy-back] __@m0b Financing (-$60,000)__
  - @m1 Issued stock: +$50,000
  - @m2 Buyback (-$30k), div. (-$40k), debt (-$40k)
--- @brg
# All three sections explain __@ti3 the $20,000 cash rise__
bridge h=360 $
- @b0 (start) Cash, // Jan 1, Year 2 | 100,000
- @b1 (green) Operating | +140,000
- @b2 Investing | -60,000
- @b3 Financing | -60,000
- @b4 (total) Cash, // Dec 31, Year 2 | 120,000
--- @sup
# Disclose __@ti4 cash interest and taxes__ (ASC 230)
[left 38]
image notes-tieout-clipboard 1:1 w=420
[right]
list plain
- @s1 Indirect method does not show // __@s1b actual cash paid__ for interest or taxes
- @s2 Supplemental line: interest paid __@s2b $10,000__
- @s3 Supplemental line: taxes paid __@s3b $20,000__
--- @nonc
# Noncash deals __@ti5 skip the cash sections__
[left 38]
image contract 1:1 w=440
[right]
list plain
- @p1 Suppose Polar Roasters Inc. bought equipment // by signing a __@p1b note payable__
- @p2 No cash changed hands, so // __@p2b=yellow* leave it out of investing__
- @p3 Disclose it as a __@p3b* noncash investing // and financing activity__
```

Step 5 builds the statement of cash flows under ASC 230. [f1] For [ti1] operating cash, start with [f1b] net income. [f2] Add back noncash charges: [f2b] depreciation and [f2c] only the $4,000 operating deferred tax, leaving out the OCI tax. [f3] Subtract rising operating assets and add [f3b] rising operating liabilities. [ocf] Check each line: [c1] net income, [c2] plus depreciation and [c2b] deferred tax, [c3] minus higher receivables and inventory, [c4] plus higher payables, wages, and taxes. [c5] [c5b] Operating cash equals [c5c] [ti2] $140,000. [invf] Next trace [ti6] capital moves. [n0] [n0b] Investing used cash [n1] to buy new roasting equipment. [m0] [m0b] Financing netted to negative $60,000: [m1] new shares brought cash in, [m2] while buybacks, dividends, and debt repayments sent cash out. [brg] Put all three sections on one bridge for [ti3] the cash rise: [b0] beginning cash, [b1] plus operating, [b2] minus investing, [b3] minus financing [b4] lands right on $120,000 ending cash, matching the balance sheet. [sup] Under ASC 230, indirect cash flows also disclose [ti4] cash interest and taxes [s1] because the main lines hide [s1b] actual cash paid: [s2] [s2b] $10,000 of interest [s3] and [s3b] $20,000 of taxes. [nonc] Watch noncash deals too, which [ti5] skip the cash sections. [p1] If the company bought equipment with a [p1b] note payable, [p2] no cash moved, so [p2b] leave it out of investing [p3] and disclose it as a [p3b] noncash investing and financing activity.

## Checking the ties when a set won't balance (tieout)

```screen
# Check __@ti1 four core ties__ across the set
table Link | From | To
- @t1 __@t1b* Net income ($120k)__ | Income statement | Comp. income, Equity, Cash flows
- @t2 __@t2b* OCI ($6k)__ | Comp. income | AOCI on Equity & Balance sheet
- @t3 __@t3b* Ending equity ($428k)__ | Changes in equity | Balance sheet equity section
- @t4 __@t4b* Ending cash ($120k)__ | Cash flows | Balance sheet cash line
--- @rf1
# Rollforwards prove __@ti3 cash collected from customers__
tacct Accounts receivable
- @r1 left Jan 1 balance | 110,000
- @r2 left Year 2 sales | 600,000
- @r3 right __@r3b* Cash collected__ | ((@r3c 570,000))
- @r4 left (total) Dec 31 balance | 140,000
text @r5 Notice how $600k sales minus $570k cash = __@r5b $30k AR rise__
--- @rf2
# Rollforwards also prove __@ti4 income taxes paid__
tacct Income taxes payable
- @k1 left __@k1b* Taxes paid in cash__ | ((@k1c 20,000))
- @k2 right Jan 1 balance | 20,000
- @k3 right Current tax expense | 36,000
- @k4 right (total) Dec 31 balance | 36,000
text @k5 Deferred tax expense ($4,000) __@k5b=yellow never enters taxes payable__
--- @dbg
strip done 4 @d3b All tied
# When a set will not tie, __@ti2 start here__
[left 38]
image magnifier 1:1 w=440
[right]
list numbers
- @d1 Roll forward __@d1b* retained earnings__ // and __@d1c* AOCI__ first
- @d2 Match each balance sheet change // to a line on __@d2b cash flows__
- @d3 Totals alone never catch // a __@d3b=yellow misclassification__
```

Before signing off, verify [ti1] four core ties. [t1] [t1b] Net income links the income statement to comprehensive income, equity, and cash flows. [t2] [t2b] OCI links comprehensive income to AOCI on equity and the balance sheet. [t3] [t3b] Ending equity copies straight into the balance sheet. [t4] And [t4b] ending cash matches balance sheet cash. [rf1] T-account rollforwards also let you verify [ti3] cash collected from customers. [r1] Receivables started at $110,000, [r2] added sales, [r4] and ended at $140,000, [r3] proving Polar collected [r3b] [r3c] $570,000 in cash. [r5] That $30,000 gap is the exact [r5b] receivables adjustment on the indirect cash flow statement. [rf2] Use the same check for [ti4] income taxes paid. [k2] Taxes payable started at $20,000, [k3] added current tax expense, [k4] and ended at $36,000, [k1] proving [k1b] [k1c] $20,000 was paid in cash. [k5] Deferred tax expense [k5b] never enters taxes payable because it sits in deferred income taxes instead. [dbg] Whenever a practice set will not tie, [ti2] start with three fast checks. [d1] First, roll forward [d1b] retained earnings and [d1c] AOCI, where most errors hide. [d2] Second, match every balance sheet change to a line on [d2b] cash flows so no move goes unexplained. [d3] Third, remember that balanced totals never catch [d3b] a misclassification between sections.

## The whole thing on one screen (recap)

```screen
# From one trial balance to every statement
recap
- @z1 :sliders-horizontal: Adjust first | @z1 Post accruals, deferrals, OCI, __@zz1* taxes__
- @z2 :trending-up: Income & OCI | @z2 Net income first, then __@zz2* OCI net of tax__
- @z3 :users: Changes in equity | @z3 Roll every column; __@zz3* treasury skips RE__
- @z4 :scale: Balance sheet | @z4 Split __@zz4* current debt__; pull ending equity
- @z5 :banknote: Cash flows | @z5 Tie to __@zz5* ending cash__; cut OCI tax
- @z6 :search: Tie-out check | @z6 Verify __@zz6* RE, AOCI, equity, and cash__
```

Here's the full build on one screen. [z1] Adjust the trial balance first for accruals, deferrals, OCI, and [zz1] taxes. [z2] Build the income statement first, then add [zz2] OCI net of tax. [z3] Roll every equity column forward, keeping [zz3] treasury stock out of retained earnings. [z4] Assemble the balance sheet, splitting [zz4] current debt and pulling ending equity verbatim. [z5] Reconcile cash flows to [zz5] ending cash, excluding OCI deferred tax. [z6] Finally, prove that [zz6] retained earnings, AOCI, equity, and cash tie across every page.

## Where to go next (outro)

That's building a complete set of financial statements from one trial balance. [links] The full Sample Financial Statements chapter and its practice questions are free on cpabear.com. [next] In the next video, we'll zoom in on the classified balance sheet and see exactly where the dividing line falls between current and noncurrent. [date] See you there.
