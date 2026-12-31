---
number: 11.11
title: Schedule M-3, // column by column
subtitle: Four columns from the income statement to the return
bear: textbook
voice: Rob
spoken: shine
links: Book-Tax Differences: the chapter, its practice questions, and a simulation
---

## Four columns from books to tax (hook)

```screen
# Schedule M-3 reconciles __@ti1 line by line__
[left 46]
image schedule-m3-three-columns 3:2 w=660
[right]
big @h1 For corporations with // __@h1b* $10 million or more__ in assets
list plain
- @h2 Splits every difference into // __@h2b* temporary__ and __@h2c* permanent__
- @h3 Helps the IRS __@h3b spot audit issues__
--- @cl
# Every line uses __@ti2 four columns__
svg h=380
<icon name="book-open" x="150" y="90" size="64" class="gray" />
<icon name="clock" x="560" y="90" size="64" class="green" />
<icon name="ban" x="970" y="90" size="64" class="dark" />
<icon name="file-text" x="1380" y="90" size="64" class="green" />
<trail y="200" stops="c1 150, c2 560, c3 970, c4 1380" />
<g data-at="c1"><text class="sm" x="150" y="262" text-anchor="middle" font-weight="500">Column (a)</text><text class="sm" x="150" y="308" text-anchor="middle">Income</text><text class="sm" x="150" y="350" text-anchor="middle">statement</text></g>
<g data-at="c2"><text class="sm" x="560" y="262" text-anchor="middle" font-weight="500">Column (b)</text><text class="sm" x="560" y="308" text-anchor="middle">Temporary</text><text class="sm" x="560" y="350" text-anchor="middle">difference</text></g>
<g data-at="c3"><text class="sm" x="970" y="262" text-anchor="middle" font-weight="500">Column (c)</text><text class="sm" x="970" y="308" text-anchor="middle">Permanent</text><text class="sm" x="970" y="350" text-anchor="middle">difference</text></g>
<g data-at="c4"><text class="sm" x="1380" y="262" text-anchor="middle" font-weight="500">Column (d)</text><text class="sm" x="1380" y="308" text-anchor="middle">Tax</text><text class="sm" x="1380" y="350" text-anchor="middle">return</text></g>
eq @eq1 Column (a) | @eq2 + (b) | @eq3 + (c) | @eq4 **= Column (d)**
--- @cm
# Schedule M-1 __@ti3 or Schedule M-3__?
buckets h=190
- @m1 ![ledger] __@m1+0.2 Schedule M-1__
  - @m1a Under $10 million in assets
  - @m1b One list of __@m1c adds and subtracts__
- @m2 ![tax-return] __@m2+0.2 Schedule M-3__
  - @m2a $10 million or more in assets
  - @m2b Every line __@m2c* split by kind__
```

Schedule M-3 bridges book income to taxable income, [ti1] line by line. [h1] A C corporation files it at [h1b] $10 million or more in year-end assets. [h2] Unlike Schedule M-1, it splits every difference into [h2b] temporary and [h2c] permanent columns, [h3] helping the IRS [h3b] spot audit issues fast. [cl] Every line uses [ti2] four columns. [c1] Column A is the income statement. [c2] Column B is temporary. [c3] Column C is permanent. [c4] Column D is the tax return. [eq1] On every line, A [eq2] plus B [eq3] plus C [eq4] equals D. [cm] When do you file M-1 [ti3] or M-3? [m1] Under $10 million, M-1 [m1a] [m1b] uses one list of [m1c] adds and subtracts. [m2] At $10 million or more, M-3 [m2a] [m2b] [m2c] splits every line by kind. [title] Next, we'll test [who] who files Schedule M-3, learn [signs] the expense sign rule, work [income] income and [temp perm] expense lines, see [both] items in both columns, and [totals] tie out the totals and Schedule {M-2|M two}.

## Who must file Schedule M-3 (who)

```screen
# Three levels by __@ti1 year-end assets__
fork
- @f1 Are receipts or year-end assets // __@f1b $250,000 or more__? | @f1n No > Skip M-1 and M-3
- @f2 Are year-end total assets // __@f2b* $10 million or more__? | @f2n No > Schedule M-1
- @f3 (end) __@f3b* Schedule M-3__ // required
--- @ko
# Meet __@ti2 Kodiak Inc.__
[left 38]
image factory 1:1 w=480
[right]
big @k1 Builds industrial fans
list plain
- @k2 Schedule L assets on // December 31, 2026: __@k2b* $14 million__
- @k3 Kodiak Inc. __@k3b must file Schedule M-3__
--- @tr
# Two exam traps on __@ti3=yellow the $10 million test__
table Fact on a 2026 return | Forces M-3?
- @t1 Jan. 1 assets $10.8M; Dec. 31 assets __@t1b $9.2M__ | @t1c __@t1c+0.1=yellow* No__: Dec. 31 only
- @t2 Total receipts __@t2b $15M__; Dec. 31 assets $9.2M | @t2c __@t2c+0.1=yellow* No__: assets only
--- @vl
# Filing once __@ti4 never locks you in__
[left 38]
image calendar 1:1 w=460
[right]
list plain
- @v1 Filed Schedule M-3 in __@v1b 2025__, // assets fall to $9.2M in 2026
- @v2 Tested __@v2b* fresh each year__: // M-1 is enough
- @v3 A smaller company may still file // __@v3b Schedule M-3 voluntarily__
```

Start with who files. The test uses [ti1] year-end total assets from Schedule L. [f1] First, are receipts or year-end assets [f1b] $250,000 or more? [f1n] Under both, skip M-1 and M-3. [f2] Next, are year-end assets [f2b] $10 million or more? [f2n] Under $10 million, file M-1. [f3] At $10 million or more, [f3b] M-3 is required. [ko] Meet [ti2] Kodiak. [k1] It builds industrial fans. [k2] December 31 Schedule L assets are [k2b] $14 million, [k3] so it [k3b] must file M-3. [tr] Watch [ti3] two exam traps. [t1] Assets of $10.8 million on January 1 that fall to [t1b] $9.2 million on December 31: [t1c] M-1 is enough, since only December 31 counts. [t2] Receipts of [t2b] $15 million with $9.2 million of assets: [t2c] still no M-3, since only assets count. [vl] And [ti4] filing once never locks you in. [v1] Filing M-3 in [v1b] 2025 doesn't bind 2026 if assets drop to $9.2 million. [v2] The test resets [v2b] each year. [v3] Smaller firms may still file [v3b] M-3 voluntarily.

## The sign rule on expenses (signs)

```screen
# Part III enters expenses as __@ti1* positive numbers__
[left 38]
image two-books 1:1 w=480
[right]
big @s1 Every line: // __@s1b* (a) + (b) + (c) = (d)__
list plain
- @s2 __@s2b Part II__ holds income items
- @s3 __@s3b Part III__ holds expenses, // entered positive
- @s4 Expense signs __@s4b=yellow* flip from M-1__
--- @fl
# Compare the sign on __@ti2 Schedule M-1 and M-3__
table Expense difference | Schedule M-1 | M-3, Part III
- @p1 Tax deduction is __@p1b larger__ // (extra tax depreciation) | Subtract from // book income | __@p1c* Positive (+)__
- @p2 Tax deduction is __@p2b smaller__ // (nondeductible fine) | Add back to // book income | __@p2c=yellow* Negative (-)__
--- @dm
# Kodiak Inc.'s __@ti3 depreciation__ in 2026
[left 38]
image factory-machine 1:1 w=460
[right]
list plain
- @m1 Book depreciation (straight-line): __@m1b $60,000__
- @m2 Tax depreciation (MACRS): __@m2b $135,000__
- @m3 Tax deduction is __@m3b* $75,000 larger__
--- @dp
# Proof on one line: __@ti4 positive__ in column (b)
doc Schedule M-3, Part III ;; Depreciation, Kodiak Inc.
- @d1 Col. (a) Book depreciation | $60,000
- @d2 Col. (b) Temporary difference | ((@d2b +75,000))
- @d3 Col. (c) Permanent difference | 0
- (total) @d4 Col. (d) Tax depreciation | ((@d4b $135,000))
text @d5 $60,000 + $75,000 = $135,000: column (b) is __@d5b* positive__
```

Here is the biggest trap on Schedule M-3. [ti1] Part three enters expenses as positive numbers. [s1] Remember: [s1b] column A plus B plus C equals D. [s2] [s2b] Part two holds income. [s3] [s3b] Part three holds expenses, entered positive. [s4] So expense signs [s4b] flip from Schedule M-1. [fl] Compare them [ti2] side by side. [p1] When the tax deduction is [p1b] larger, like extra depreciation, M-1 subtracts it. Part three makes column B [p1c] positive, climbing from book to tax expense. [p2] When the tax deduction is [p2b] smaller, like a fine, M-1 adds it back. Part three makes column C [p2c] negative, dropping from book expense to zero. [dm] Test Kodiak's [ti3] depreciation. [m1] Book depreciation is [m1b] $60,000. [m2] Tax depreciation under MACRS is [m2b] $135,000, [m3] [m3b] $75,000 larger. [dp] On Part three, [d1] column A is $60,000. [d2] To reach [d4] [d4b] $135,000, column B is [d2b] plus $75,000. [d3] Column C is zero, since depreciation reverses later. [d5] Because 60,000 plus 75,000 equals 135,000, column B is [ti4] [d5b] positive.

## Income lines in Part II (income)

```screen
# Three income items in __@ti1 Part II__
cards h=200
- @i1 ![city-bond] Municipal bonds ;; Book __@i1b $30,000__ // Tax __@i1c $0__
- @i2 ![farmland] Installment sale ;; Book __@i2b $80,000__ // Tax __@i2c $20,000__
- @i3 ![rental] Advance rent ;; Book __@i3b $10,000__ // Tax __@i3c $40,000__
--- @p2
# Two lines that __@ti2 drop for tax__
table tight Part II, Kodiak Inc. | (a) Book | (b) Temp | (c) Perm | (d) Tax
- @r1 Municipal interest | $30,000 | $0 | ((@r1c=black ($30,000))) | $0
- @r2 Installment gain | 80,000 | ((@r2b=black (60,000))) | 0 | 20,000
text @r5 Interest is __@r5b* never taxed__ (c); // installment gain waits for __@r5c cash__ (b)
--- @ad
# Advance rent __@ti3 rises for tax__
table tight Part II, Kodiak Inc. | (a) Book | (b) Temp | (c) Perm | (d) Tax
- @r3 Advance rent | $10,000 | ((@r3b +$30,000)) | $0 | $40,000
text @r4 In Part II, __@r4b* negative__ lowers taxable income, // and __@r4c* positive__ raises it
--- @bc
# Why two go to (b) and __@ti4 one goes to (c)__
buckets h=190
- @b1 ![city-bond] __@b1+0.2 Permanent: column (c)__
  - @b1a Municipal bond interest
  - @b1b Taxed __@b1c=yellow* never__
- @b2 ![farmland] __@b2+0.2 Temporary: column (b)__
  - @b2a Installment gain: taxed as __@b2b cash arrives__
  - @b2c Advance rent: taxed now, __@b2d earned later__
```

Now let's fill in Kodiak's [ti1] Part two income lines. [i1] Municipal bond interest: [i1b] $30,000 on the books, [i1c] zero on the return. [i2] Installment sale of land: [i2b] $80,000 gain on the books, [i2c] $20,000 taxed this year. [i3] Advance rent: [i3b] $10,000 earned on the books, all [i3c] $40,000 taxed when received. [p2] Start with the [ti2] two lines that drop for tax. [r1] Municipal interest drops from $30,000 to zero, so [r1c] negative $30,000 goes in column C. [r2] The installment gain drops from $80,000 to $20,000, so [r2b] negative $60,000 goes in column B. [r5] Interest is [r5b] never taxed, while the installment gain just waits for [r5c] cash. [ad] [ti3] Advance rent moves the other way. [r3] It climbs from $10,000 to $40,000, so [r3b] positive $30,000 goes in column B. [r4] In Part two, [r4b] negative lowers taxable income and [r4c] positive raises it. [bc] Keep the split clear: two in column B, [ti4] one in column C. [b1] Municipal interest is permanent, [b1a] [b1b] taxed [b1c] never. [b2] Both timing items are temporary: [b2a] the installment gain waits until [b2b] cash arrives, [b2c] and advance rent is taxed now and [b2d] earned later.

## Temporary expense lines in Part III (temp)

```screen
# Bad debts: __@ti1 allowance versus write-offs__
[left 38]
image aging-piles 1:1 w=480
[right]
big @a0 Two methods, __@a0b one timing gap__
list plain
- @a6 GAAP allowance expense: __@a6b $90,000__
- @a7 Specific tax write-offs: __@a7b $70,000__
- @a8 The $20,000 excess reverses // when accounts are __@a8b written off__
--- @bd
# On Part III, bad debts drop in __@ti4 column (b)__
doc Schedule M-3, Part III ;; Bad debt expense
- @a1 Col. (a) Book allowance expense | $90,000
- @a2 Col. (b) Temporary difference | ((@a2b=black (20,000)))
- @a3 Col. (c) Permanent difference | 0
- (total) @a4 Col. (d) Specific write-offs | ((@a4b $70,000))
text @a5 Smaller tax deduction means __@a5b=yellow* negative__ in column (b)
--- @wr
# Warranties can __@ti2 flip direction__
[left 38]
image warranty-fix 1:1 w=480
[right]
columns h=320 $
- @w1 gray Book accrual | ((@w1b=black 40000))
- @w2 green Claims paid | ((@w2b 55000))
text @w3 Paid __@w3b $15,000 more__ than accrued, // reversing an earlier year
--- @wt
# Three temporary lines in __@ti3 Part III__
table tight Part III, temporary items | (a) Book | (b) Temp | (c) Perm | (d) Tax
- @t1 Depreciation | $60,000 | ((@t1b +$75,000)) | $0 | $135,000
- @t2 Bad debts | 90,000 | ((@t2b=black (20,000))) | 0 | 70,000
- @t3 Warranty expense | 40,000 | ((@t3b +15,000)) | 0 | 55,000
text @t4 Every line still follows __@t4b* (a) + (b) + (c) = (d)__
```

Now look at Kodiak's temporary expenses in Part three. First, bad debts: [ti1] allowance versus write-offs. [a0] Two methods create [a0b] a timing gap. [a6] Book bad debt expense is [a6b] $90,000. [a7] Specific accounts written off for tax are [a7b] $70,000. [a8] The $20,000 gap reverses later when those accounts are [a8b] written off. [bd] Put that on Part three in [ti4] column B. [a1] Column A is $90,000. [a2] Column B is [a2b] negative $20,000, [a3] column C is zero, [a4] and column D is [a4b] $70,000. [a5] A smaller tax deduction is [a5b] negative in column B. [wr] Warranties show how a temporary line can [ti2] flip direction. [w1] Kodiak accrues [w1b] $40,000 of book warranty expense. [w2] It pays [w2b] $55,000 of claims, [w3] paying [w3b] $15,000 more than it accrued as earlier accruals reverse. [wt] Line up all [ti3] three temporary expenses. [t1] Depreciation is [t1b] plus $75,000 in column B. [t2] Bad debts are [t2b] negative $20,000. [t3] Warranty expense is [t3b] plus $15,000. [t4] Every row obeys [t4b] A plus B plus C equals D.

## Permanent expense lines in Part III (perm)

```screen
# Two kinds of meals in __@ti1 2026__
[left 38]
image receipts 1:1 w=460
[right]
list plain
- @m5 Business meals with customers: // __@m5b* 50% deductible__ ($40,000 spent)
- @m6 Employer on-premises convenience meals: // __@m6b=yellow* 0% deductible__ from 2026 ($10,000 spent)
--- @ml
# Meals on Part III go to __@ti4 column (c)__
table tight Part III, meals | (a) Book | (b) Temp | (c) Perm | (d) Tax
- @m1 Customer meals (50%) | $40,000 | $0 | ((@m1c=black ($20,000))) | $20,000
- @m2 On-premises meals (0%) | 10,000 | 0 | ((@m2c=black (10,000))) | 0
text @m4 Nondeductible meals never reverse: __@m4b* column (c) only__
--- @fn
# A government fine is __@ti2 never deductible__
[left 38]
image gavel 1:1 w=460
[right]
doc Schedule M-3, Part III ;; Fines and penalties
- @f1 Col. (a) Book fine | $20,000
- @f2 Col. (b) Temporary | 0
- @f3 Col. (c) Permanent | ((@f3b=black (20,000)))
- (total) @f4 Col. (d) Tax | ((@f4b $0))
--- @gt
# Federal tax is __@ti3 permanent__; state tax is not
[left 38]
image government 1:1 w=460
[right]
list plain
- @x3 Federal income tax ($210,000): // remove __@x3b* both__ current and deferred
- @x4 State income tax ($30,000): // deductible on both, __@x4b no adjustment__
--- @tx
# Income taxes on __@ti5 Part III__
table tight Part III, income taxes | (a) Book | (b) Temp | (c) Perm | (d) Tax
- @x1 Federal income tax | $210,000 | $0 | ((@x1c=black ($210,000))) | $0
- @x2 State income tax | 30,000 | 0 | ((@x2c 0)) | 30,000
```

Next come permanent expenses, all in column C. Start with [ti1] two kinds of meals in 2026. [m5] Customer business meals remain [m5b] 50% deductible; Kodiak spent $40,000. [m6] Employer on-premises convenience meals dropped to [m6b] zero percent deductible starting in 2026; Kodiak spent $10,000. [ml] Put both into [ti4] column C on Part three. [m1] Customer meals take [m1c] negative $20,000 in column C, leaving $20,000 in column D. [m2] On-premises meals take [m2c] negative $10,000, leaving zero. [m4] Disallowed meals never reverse, so they belong in [m4b] column C only. [fn] [ti2] A government fine works the same way. [f1] Kodiak paid a $20,000 government fine. [f2] Column B is zero, [f3] column C is [f3b] negative $20,000, [f4] and column D is [f4b] zero. [gt] Now compare income taxes: [ti3] federal tax is permanent, and state tax is not a difference. [x3] For federal tax of $210,000, remove [x3b] both current and deferred expense. [x4] State income tax of $30,000 is deducted on both, so [x4b] no adjustment. [tx] On [ti5] Part three, [x1] federal tax puts [x1c] negative $210,000 in column C, leaving zero. [x2] State tax puts [x2c] zero in columns B and C, keeping $30,000.

## Items that touch both columns (both)

```screen
# Stock options can split across __@ti1* (b) and (c)__
[left 38]
image share-price 1:1 w=460
[right]
big @o1 Kodiak Inc. expenses __@o1b $90,000__ of options
list plain
- @o2 __@o2b $50,000__ nonqualified: deducted at exercise
- @o3 __@o3b $40,000__ incentive options: never deducted if held
- @o4 None exercised in 2026: // tax deduction is __@o4b=yellow $0__
--- @os
# One line on Part III holds __@ti2 both columns__
stack @s0 max=90000 Book stock option expense: $90,000
- @s1 green 50000 __@s1b ($50,000)__ ;; Column (b), temporary
- @s2 dark 40000 __@s2b ($40,000)__ ;; Column (c), permanent
table tight Part III | (a) Book | (b) Temp | (c) Perm | (d) Tax
- @s3 Stock options | $90,000 | __@s3b ($50,000)__ | __@s3c ($40,000)__ | ((@s3d $0))
--- @ch
# Charitable gifts from 2026: __@ti3 floor or cap__?
[left 38]
image donation-jar 1:1 w=460
[right]
big @c0 Modified taxable income: __@c0b $600,000__
list plain
- @c1 1% floor: __@c1b $6,000__
- @c2 10% cap: __@c2b $60,000__
- @c3 Under the cap: floor is __@c3b=yellow* permanent__
- @c4 Over the cap: all disallowed carries forward // as __@c4b* temporary__
--- @ct
# The gift size __@ti4 picks the column__
table tight Charitable gift | (a) Book | (b) Temp | (c) Perm | (d) Tax
- @g1 Gift of $40,000 | $40,000 | $0 | ((@g1c=black ($6,000))) | $34,000
- @g2 Gift of $70,000 | 70,000 | ((@g2b (16,000))) | 0 | 54,000
text @g3 Above the 10% cap, the $6,000 floor __@g3b* carries forward too__
```

Can one line touch both column B and column C? Yes, [ti1] stock options do. [o1] Kodiak expenses [o1b] $90,000 of options on its books: [o2] [o2b] $50,000 nonqualified, deductible at exercise, [o3] and [o3b] $40,000 incentive options, never deductible if employees hold the shares long enough. [o4] None are exercised this year, so the tax deduction is [o4b] zero. [os] That puts [ti2] both columns on one line. [s0] Start with $90,000 in column A. [s1] [s1b] Negative $50,000 goes to column B. [s2] [s2b] Negative $40,000 goes to column C. [s3] Across the row, $90,000 minus [s3b] $50,000 minus [s3c] $40,000 equals [s3d] zero in column D. [ch] From 2026, charitable gifts also switch columns by [ti3] the floor and the cap. Suppose modified taxable income is [c0] [c0b] $600,000: [c1] 1% floor [c1b] $6,000, [c2] 10% cap [c2b] $60,000. [c3] Under the cap, the floor is lost forever, so it's [c3b] permanent. [c4] Over the cap, every disallowed dollar carries forward five years, so it's [c4b] temporary. [ct] Watch how [ti4] the gift picks the column. [g1] A $40,000 gift deducts $34,000, putting [g1c] negative $6,000 in column C. [g2] A $70,000 gift deducts $54,000, putting [g2b] negative $16,000 in column B, [g3] because the $6,000 floor [g3b] carries forward too.

## Adding the columns, and Schedule M-2 (totals)

```screen
# Part II and Part III __@ti1 totals__
table tight Kodiak Inc., 2026 | (a) Book | (b) Temp | (c) Perm | (d) Tax
- @u1 Part II: all income | $1,320,000 | __@u1b ($30,000)__ | __@u1c ($30,000)__ | $1,260,000
- @u2 Part III: all expenses | 590,000 | __@u2b +20,000__ | __@u2c (300,000)__ | 310,000
text @u5 Part III expenses are positive, so __@u5b* subtract Part III from Part II__
--- @nt
# Subtracting Part III __@ti2 flips the signs back__
table tight Kodiak Inc. | (a) Book | (b) Temp | (c) Perm | (d) Tax
- @u3 Net total | ((@u3a=black $730,000)) | ((@u3b=black ($50,000))) | ((@u3c +$270,000)) | ((@u3d $950,000))
list plain
- @u4 Temp: -$30,000 - (+$20,000) = __@u4b -$50,000__
- @u6 Perm: -$30,000 - (-$300,000) = __@u6b +$270,000__
--- @br
# From book net income to __@ti3 taxable income__
bridge h=400 $
- @b1 (start) Book net income | ((@b1b=black 730000))
- @b2 Net temporary | ((@b2b=black -50000))
- @b3 Net permanent | ((@b3b +270000))
- @b4 (total) Taxable income | ((@b4b 950000))
text @b5 Schedule M-3 ends __@b5b=yellow* before__ the NOL deduction and the DRD
--- @m2
# Do not confuse M-3 with __@ti4 Schedule M-2__
[left 38]
image ledger 1:1 w=460
[right]
list plain
- @e6 Schedule M-3 bridges book income // to __@e6b taxable income__
- @e7 Schedule M-2 rolls forward // __@e7b* book retained earnings__
- @e5 Taxable income ($950,000) // __@e5b=yellow* plays no part__ on Schedule M-2
--- @re
# Kodiak Inc.'s __@ti5 Schedule M-2__
doc Schedule M-2 ;; Unappropriated retained earnings, 2026
- @e1 Beginning retained earnings | $2,400,000
- @e2 Plus: __@e2b* net income per books__ | 730,000
- @e3 Less: cash dividends | (130,000)
- (total) @e4 Ending retained earnings | ((@e4b $3,000,000))
```

Now roll up Kodiak's [ti1] two subtotals. [u1] Part two, with other operating income, totals $1,320,000 book, [u1b] negative $30,000 temporary, [u1c] negative $30,000 permanent, and $1,260,000 tax. [u2] All nine Part three lines total $590,000 book, [u2b] positive $20,000 temporary, [u2c] negative $300,000 permanent, and $310,000 tax. [u5] Because expenses sit positive, [u5b] subtract Part three from Part two. [nt] That subtraction [ti2] flips the signs back. [u4] Temporary: negative $30,000 minus positive $20,000 is [u4b] negative $50,000. [u6] Permanent: negative $30,000 minus negative $300,000 is [u6b] positive $270,000. [u3] Book net income of [u3a] $730,000 minus [u3b] $50,000 plus [u3c] $270,000 equals [u3d] $950,000. [br] Look at the clean bridge to [ti3] taxable income. [b1] Start at [b1b] $730,000. [b2] Net temporary takes off [b2b] $50,000. [b3] Net permanent adds [b3b] $270,000. [b4] Taxable income is [b4b] $950,000. [b5] Like Schedule M-1, Schedule M-3 ends [b5b] before any NOL deduction and the DRD. [m2] Finally, keep [ti4] Schedule {M-2|M two} apart. [e6] M-3 reconciles book income to [e6b] taxable income. [e7] Schedule {M-2|M two} reconciles [e7b] book unappropriated retained earnings. [e5] Taxable income [e5b] plays no part there. [re] On Kodiak's [ti5] Schedule {M-2|M two}, [e1] start at $2,400,000, [e2] add [e2b] net income per books of $730,000, [e3] subtract $130,000 of dividends, [e4] and end at [e4b] $3,000,000.

## Schedule M-3 on one screen (recap)

```screen
# Four columns, __@ti1 one equation__
recap
- @r1 :building-2: Who files | Year-end assets of __@r1b* $10 million or more__
- @r2 :calculator: Every line | __@r2b* Column (a) + (b) + (c) = (d)__
- @r3 :arrow-left-right: Part III signs | Smaller tax deduction: __@r3b=yellow* negative__; larger: __@r3c* positive__
- @r4 :clock: Column (b) | __@r4b* Temporary__ items that reverse later
- @r5 :ban: Column (c) | __@r5b* Permanent__ items that never reverse
- @r6 :book-open: Schedule M-2 | Reconciles retained earnings with __@r6b* book net income__
```

Here is Schedule M-3 in [ti1] one equation. [r1] It's required at [r1b] $10 million or more of year-end assets, tested fresh each year. [r2] Every line follows [r2b] column A plus B plus C equals D. [r3] In Part three, a smaller tax deduction is [r3b] negative, and a larger one is [r3c] positive. [r4] Column B holds [r4b] temporary items; [r5] column C holds [r5b] permanent ones. [r6] And Schedule {M-2|M two} rolls retained earnings with [r6b] book net income.

## Where to go next (outro)

Check the column and check the sign, and every Schedule M-3 line solves itself. [links] The full chapter is free on cpabear.com, along with practice questions and a simulation. [next] In the next video, we put Form 1120 together from start to finish, from gross sales through every limit, the tax, and the payments. [date] See you there.
