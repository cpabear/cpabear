---
number: 16.12
title: What a transaction does // to a ratio
subtitle: Pay a bill, buy back stock, switch to LIFO, or sign a lease: up, down, or no change
bear: pie
voice: Rob
spoken: shine
strip: Pay a bill | Buy back stock | LIFO vs. FIFO | Sign a lease
links: Financial Ratio Analysis: the chapter and its practice questions
---

## Up, down, or no change? (hook)

```screen
# Every ratio is just __@ti1 one fraction__
[left 38]
image scale 1:1 w=480
[right]
big Stop memorizing __@mem giant tables__
list plain
- @f1 Write the __@f1b* journal entry__ first
- @f2 Check what moves on __@f2b top and bottom__
- @f3 Test with __@f3b* simple round numbers__
--- @fv
# Four transactions the exam __@ti2 tests over and over__
cards h=190
- @t1 ![check] __@t1b Pay a bill__ ;; Above vs. below 1.0
- @t2 ![shares] __@t2b Buy back stock__ ;; Equity shrinks
- @t3 ![tagged-tents] __@t3b Switch to LIFO__ ;; Rising prices
- @t4 ![warehouse] __@t4b Sign a lease__ ;; __@t4c Debt and rent__
small @t5 LIFO: last-in, first-out
--- @pt
# Never guess when __@ti3 both sides move__
[left 38]
image calculator-tape 1:1 w=460
[right]
list plain
- @pt1 Equal changes on top and bottom // __@pt1b still move a ratio__
- @pt2 Direction depends on whether you // start __@pt2b* above or below 1.0__
```

CPA exam ratio questions love asking whether a single transaction makes a ratio go up, go down, or stay unchanged. [mem] Do not try to memorize a giant chart of answers. [ti1] Every ratio is just one fraction. [f1] Write the [f1b] journal entry first, [f2] see which accounts move on the [f2b] top and bottom, [f3] and plug in [f3b] simple round numbers if you ever feel unsure. [fv] Four classic transactions show up [ti2] over and over again: [t1] [t1b] paying a supplier bill, [t2] [t2b] buying back stock for cash, [t3] comparing [t5] last-in, first-out, or [t3b] LIFO, when prices rise, [t4] and [t4b] signing a long-term lease, including its effect on [t4c] debt, liquidity, and operating earnings. [pt] Above all, never guess when [ti3] both sides of a fraction move together. [pt1] Adding or subtracting the exact same dollar amount [pt1b] still moves a ratio, [pt2] and the direction flips depending on whether the fraction starts [pt2b] above or below one. [title] In this video, we'll run all four moves through Polar Outfitters Incorporated. We'll inspect [baseline] its starting balance sheet and ratios, then test [bill] paying a bill and swapping current assets, [buyback] buying back stock, [lifo] inventory methods when prices rise, and [lease] signing a warehouse lease.

## Polar Outfitters Inc.'s starting snapshot (baseline)

```screen
# Meet __@ti1 Polar Outfitters Inc.__
[left 38]
image gear-shop 1:1 w=480
[right]
big Sells tents, boots, // and outdoor gear
list plain
- @po1 Current assets: __@po1b $600,000__ // (quick assets: __@po1c $300,000__)
- @po2 Fixed assets: __@po2b $600,000__ // (total assets: $1,200,000)
- @po3 Year 2 net income: __@po3b $120,000__
--- @bs
# Half debt, half equity __@ti3 before any move__
stack max=1200 Assets: $1,200,000
- @bs1 green 600 $600k ;; Current
- @bs2 gray 600 $600k ;; Fixed
stack max=1200 Liabilities and equity: $1,200,000
- @bs3 dark 400 $400k ;; Current
- @bs4 gray 200 $200k ;; Long-term
- @bs5 green 600 __@bs5b $600k__ ;; Equity
--- @sb
# Baseline ratios __@ti2 before any transaction__
table Polar Outfitters Inc. | Starting figure
- @b1 Working capital ($600k - $400k) | $200,000
- @b2 Current ratio ($600k ÷ $400k) | __@b2b* 1.50__ (above 1.0)
- @b3 Quick ratio ($300k ÷ $400k) | __@b3b=yellow* 0.75__ (below 1.0)
- @b4 Debt-to-assets and debt-to-equity | __@b4b 0.50__ and __@b4c 1.00__
- @b5 ROA and ROE (on $120k net income) | __@b5b 10.0%__ and __@b5c 20.0%__
small @b6 ROA: return on assets; ROE: return on equity
```

Meet [ti1] Polar Outfitters Incorporated, an outdoor gear retailer. [po1] It starts with [po1b] $600,000 in current assets: half is quick assets like cash and receivables, [po1c] $300,000, and half is inventory. [po2] Net fixed assets are another [po2b] $600,000, making $1,200,000 in total assets, [po3] and Year 2 net income is [po3b] $120,000. [bs] Look at its capital structure [ti3] before any transaction. [bs1] [bs2] Total assets of $1,200,000 are financed by [bs3] $400,000 of current liabilities, [bs4] $200,000 of long-term debt, [bs5] and [bs5b] $600,000 of stockholders' equity: half debt and half equity. [sb] That gives clean [ti2] baseline ratios. [b1] Working capital is $200,000. [b2] The current ratio starts at [b2b] 1.50, above one. [b3] The quick ratio starts at [b3b] 0.75, below one. [b4] Debt-to-assets is [b4b] 0.50 and debt-to-equity is [b4c] 1.00. [b5] And [b6] return on assets, or ROA, is [b5b] 10.0%, while return on equity, or ROE, is [b5c] 20.0%. Let's run each move separately from this clean starting point.

## Paying a bill and liquidity swaps (bill)

```screen
strip 1
# Move 1: pay __@ti1 $100,000__ of accounts payable
journal Polar Outfitters Inc.
- @j1 Dr __@j1b Accounts payable__ | 100,000
- @j2 Cr __@j2b Cash__ | 100,000
text @j3 Current assets and current liabilities __@j3b fall by the same amount__
--- @wc
# Working capital does __@ti2=yellow* not change__
stack max=600 Before: $600k - $400k = $200k
- @w1 green 400 $400k ;; Bills
- @w2 dark 200 __@w2b $200k__ ;; Working capital
stack max=600 After: $500k - $300k = $200k
- @w3 green 300 $300k ;; Bills
- @w4 dark 200 __@w4b* $200k__ ;; Still $200k
--- @c1s
# Current ratio started above 1.0, so it goes __@ti3* up__
columns h=370 lines=1
- (legend) green Current ratio (current assets ÷ current liabilities)
- @ca1 Before ($600k ÷ $400k) | ((@ca1b=black 1.50))
- @ca2 After ($500k ÷ $300k) | ((@ca2b 1.67))
text @ca3 Taking $100k off takes a __@ca3b bigger share__ of the smaller bottom
--- @c2s
# Quick ratio started below 1.0, so it goes __@ti4=yellow* down__
columns h=370 lines=1
- (legend) green Quick ratio (quick assets ÷ current liabilities)
- @qa1 Before ($300k ÷ $400k) | ((@qa1b=black 0.75))
- @qa2 After ($200k ÷ $300k) | ((@qa2b 0.67))
text @qa3 Now the same $100k takes a __@qa3b=yellow bigger share__ of the smaller top
--- @rl
# One memory rule for __@ti7 equal changes__
table Same dollar amount on top and bottom | Above 1.0 | Below 1.0
- @rl1 Subtract equally (pay a bill) | __@rl1b* Goes up__ | __@rl1c=yellow Goes down__
- @rl2 Add equally (borrow short-term) | __@rl2b=yellow Goes down__ | __@rl2c* Goes up__
text @rl3 Subtracting pushes a ratio __@rl3b* away from 1.0__; adding pulls it __@rl3c* toward 1.0__
--- @br
# Short-term borrowing __@ti5 flips both directions__
[left 38]
image bills 1:1 w=440
[right]
table Borrow $100k short-term | Before | After
- @r1 Working capital | $200k | __@r1b No change__
- @r2 Current ratio (> 1.0) | 1.50 | __@r2b=yellow 1.40__
- @r3 Quick ratio (< 1.0) | 0.75 | __@r3b* 0.80__
--- @sw
strip done 1 @s2c Quick up
# Swapping one current asset __@ti6 for another__
[left 38]
image cash 1:1 w=440
[right]
buckets
- @s1 Collect A/R in cash
  - @s1a Current ratio: __@s1b no change__
  - @s1c Quick ratio: __@s1d no change__
- @s2 Sell inventory at cost
  - @s2a Current ratio: __@s2b no change__
  - @s2c Quick ratio: __@s2d* goes up__
```

Start with move one: Polar pays [ti1] $100,000 of accounts payable in cash. [j1] Debit [j1b] accounts payable [j2] and credit [j2b] cash. [j3] Both current assets and current liabilities [j3b] fall by $100,000. [wc] First check working capital. [w1] Before, current assets beat current bills by [w2] [w2b] $200,000. [w3] After the check clears, $500,000 minus $300,000 is [w4] [w4b] still $200,000. Equal drops leave working capital [ti2] unchanged. [c1s] Now watch the current ratio. [ca1] It started above one at [ca1b] 1.50. [ca2] After paying the bill, it jumps to [ca2b] 1.67, [ti3] up, [ca3] because cutting $100,000 takes a [ca3b] bigger slice out of the smaller denominator. [c2s] Look at the quick ratio from the exact same check. [qa1] It started below one at [qa1b] 0.75. [qa2] Now it slips to [qa2b] 0.67, [ti4] down, [qa3] because here the numerator is smaller, so it takes the [qa3b] bigger hit. [rl] Remember one fast rule for [ti7] equal changes. [rl1] Subtracting equally pushes a ratio above one [rl1b] up and one below one [rl1c] down. [rl2] Adding equally does the opposite: above one goes [rl2b] down and below one goes [rl2c] up. [rl3] In short, subtracting pushes a ratio [rl3b] away from one, while adding pulls it [rl3c] toward one. [br] Test that with [ti5] short-term borrowing. Borrow $100,000 cash: [r1] working capital shows [r1b] no change, [r2] the current ratio drops toward one at [r2b] 1.40, [r3] and the quick ratio climbs toward one at [r3b] 0.80. [sw] Finally, check [ti6] current-asset swaps. [s1] Collecting a receivable trades one quick asset for another, leaving [s1a] current [s1b] and [s1c] quick ratios [s1d] flat. [s2] Selling inventory at cost for cash [s2a] leaves the current ratio [s2b] flat, [s2c] yet pushes the quick ratio [s2d] up because cash counts as quick while inventory does not.

## Buying back stock for cash (buyback)

```screen
strip 2
# Move 2: buy back __@ti1 $100,000__ of common stock
[left 38]
image shares 1:1 w=440
[right]
journal Polar Outfitters Inc.
- @k1 Dr __@k1b Treasury stock__ | 100,000
- @k2 Cr __@k2b Cash__ | 100,000
text @k3 Assets and equity fall; __@k3b liabilities stay flat__
--- @bl
# Liquidity drops because __@ti5 cash leaves__
columns h=370 lines=1
- (legend) green Current ratio after $100k stock buyback
- @bl1 Before ($600k ÷ $400k) | ((@bl1b=black 1.50))
- @bl2 After ($500k ÷ $400k) | ((@bl2b 1.25))
text @bl3 Current assets fell by $100k, while __@bl3b=yellow current bills stayed at $400k__
--- @bk
# Leverage climbs as __@ti2 equity shrinks__
table After $100k stock buyback | Before | After | Effect
- @bk2 Debt-to-equity ($600k ÷ $500k) | 1.00 | ((@bk2b 1.20)) | __@bk2c* Goes up__
- @bk3 Debt-to-assets ($600k ÷ $1,100k) | 0.50 | ((@bk3b 0.55)) | __@bk3c* Goes up__
text @bk4 Same $600k debt now sits on a __@bk4b smaller equity cushion__
--- @re
# ROE jumps without __@ti3 one extra dollar of profit__
[left 42]
image shareholders 4:3 w=500
[right]
columns h=340 % lines=1
- (legend) green Return on equity (ROE)
- @re1 Before ($600k equity) | ((@re1b=black 20.0))
- @re2 After ($500k equity) | ((@re2b 24.0))
--- @ra
# ROA ticks up for __@ti6 the exact same reason__
columns h=360 % lines=1
- (legend) green Return on assets (ROA)
- @ra1 Before ($1,200k assets) | ((@ra1b=black 10.0))
- @ra2 After ($1,100k assets) | ((@ra2b 10.9))
text @ra3 Higher returns came from __@ra3b* smaller denominators__, not higher earnings
--- @ng
strip done 2 @ng3 ROE breaks
# Exam trap: __@ti4=yellow* negative stockholders' equity__
[left 38]
image tilted-scale 1:1 w=460
[right]
list plain
- @ng1 Heavy buybacks can push // equity __@ng1b=yellow below zero__
- @ng2 Then ROE and debt-to-equity // turn negative and __@ng2b=yellow* meaningless__
- @ng3 Rely on __@ng3b* debt-to-assets__ // and __@ng3c* ROA__ instead
```

Move two: Polar buys back [ti1] $100,000 of common stock for cash. [k1] Debit [k1b] treasury stock, a contra-equity account, [k2] and credit [k2b] cash. [k3] Total assets and equity both fall by $100,000, while [k3b] liabilities do not budge. [bl] Check liquidity first. [bl1] Before the buyback, the current ratio was [bl1b] 1.50. [bl2] After [ti5] cash leaves, it falls to [bl2b] 1.25, [bl3] because current assets dropped while [bl3b] current bills stayed at $400,000. [bk] Next check solvency as [ti2] equity shrinks. [bk2] Debt-to-equity climbs from 1.00 to [bk2b] 1.20, [bk2c] up. [bk3] Debt-to-assets rises from 0.50 to [bk3b] 0.55, [bk3c] up, [bk4] because the same debt now rests on a [bk4b] thinner equity cushion. [re] Now look at profitability. Net income didn't grow by [ti3] one single penny. [re1] Yet on the smaller equity base, ROE jumps from [re1b] 20.0% [re2] to [re2b] 24.0%. [ra] And ROA ticks up for [ti6] the exact same reason: [ra1] from [ra1b] 10.0% [ra2] to [ra2b] 10.9%, [ra3] because both returns rose from [ra3b] smaller denominators, not stronger sales. [ng] Watch [ti4] the negative equity trap. [ng1] Years of heavy buybacks or dividends can drive equity [ng1b] below zero. [ng2] When equity is negative, ROE and debt-to-equity flip signs and become [ng2b] meaningless, [ng3] so rely on [ng3b] debt-to-assets and [ng3c] ROA instead.

## Comparing LIFO and FIFO in rising prices (lifo)

```screen
strip 3
# Move 3: __@ti1 LIFO vs. FIFO__ when prices rise
[left 38]
image tagged-tents 1:1 w=460
[right]
big Under ASC 330, cost flow // __@lf0 reshapes the ratios__
list plain
- @lf1 LIFO puts newest, __@lf1b highest costs__ // into COGS
- @lf2 Oldest, __@lf2b lowest costs__ stay // in ending inventory
small @lf3 FIFO: first-in, first-out; COGS: cost of goods sold
--- @lr
# Restate LIFO to FIFO using the __@ti2 LIFO reserve__
table Polar Outfitters Inc., Year 2 | LIFO | Reserve | FIFO
- @lr1 Beginning inventory | $180k | +$80k | $260k
- @lr2 Ending inventory | $220k | +$120k | __@lr2b $340k__
- @lr3 Average inventory | $200k | +$100k | __@lr3b $300k__
- @lr4 COGS (subtract +$40k rise) | $1,000k | -$40k | __@lr4b $960k__
--- @lm
# LIFO lowers __@ti5 current ratio and gross margin__
table Rising prices (higher COGS, lower inventory) | LIFO | FIFO | LIFO effect
- @lm1 Ending inventory | $220k | $340k | __@lm1b=yellow Lower__
- @lm2 Current ratio ($400k bills) | 1.30 | 1.60 | __@lm2b=yellow Lower__
- @lm3 Gross margin ($1.6M sales) | 37.5% | 40.0% | __@lm3b=yellow Lower__
--- @lt
# Yet LIFO makes turnover look __@ti3* much faster__
columns h=370 lines=1
- (legend) green Inventory turnover (COGS ÷ average inventory)
- @lt1 LIFO ($1,000k ÷ $200k) | ((@lt1b 5.00))
- @lt2 FIFO ($960k ÷ $300k) | ((@lt2b=black 3.20))
text @lt3 Days in inventory: __@lt3b 73.0 days__ on LIFO vs. __@lt3c 114.1 days__ on FIFO
--- @lc
strip done 3 @lc2c Turnover up
# Rising prices: __@ti4 LIFO compared with FIFO__
buckets h=190
- @lc1 ![bills] Lower under LIFO
  - @lc1a Ending inventory and __@lc1b=yellow current ratio__
  - @lc1c Gross and net __@lc1d=yellow profit margins__
- @lc2 ![tagged-tents] Higher under LIFO
  - @lc2a Cost of goods sold (COGS)
  - @lc2b __@lc2c* Inventory turnover__ (fewer days)
```

Move three: comparing [ti1] LIFO against [lf3] first-in, first-out, or FIFO, under ASC 330 when tent prices rise and unit counts hold steady. [lf0] The exact same warehouse produces very different ratios. [lf1] LIFO sends the newest, [lf1b] highest costs into cost of goods sold, or COGS, [lf2] leaving the oldest, [lf2b] lowest costs in ending inventory. [lr] Analysts convert a LIFO firm to FIFO with the [ti2] LIFO reserve. [lr1] Add the beginning reserve to beginning LIFO inventory, [lr2] and add the ending reserve to find [lr2b] $340,000 FIFO ending inventory. [lr3] Average inventory climbs to [lr3b] $300,000. [lr4] Because the reserve grew by $40,000 during Year 2, subtract $40,000 from LIFO COGS to get [lr4b] $960,000 FIFO COGS. [lm] Look at how LIFO lowers [ti5] liquidity and margin, ignoring income taxes. [lm1] Lower [lm1b] ending inventory means smaller current assets, [lm2] pulling the current ratio [lm2b] down from 1.60 to 1.30. [lm3] Higher COGS pulls gross margin [lm3b] down from 40.0% to 37.5%. [lt] Now look at turnover. [lt1] Under LIFO, larger COGS over smaller inventory yields [lt1b] 5.00 turns. [lt2] Restated to FIFO, Polar turns only [lt2b] 3.20 times. [lt3] Days in inventory jump from [lt3b] 73.0 to [lt3c] 114.1, showing why LIFO looks [ti3] much faster even though physical shelves moved at the exact same speed. [lc] Keep [ti4] both halves straight: [lc1] LIFO lowers [lc1a] inventory and the [lc1b] current ratio, [lc1c] plus [lc1d] profit margins, [lc2] while pushing [lc2a] COGS and [lc2b] [lc2c] inventory turnover higher.

## Signing a 5-year warehouse lease (lease)

```screen
strip 4
# Move 4: sign a __@ti1 5-year warehouse lease__
[left 34]
image warehouse 1:1 w=400
[right]
journal __@ls0 Under ASC 842__
- @ls1 Dr __@ls1b ROU asset__ | 300,000
- @ls2 Cr __@ls2b Lease liability__ | 300,000
small @ls3 ROU: right-of-use; $80k/yr rent (__@ls3b $50k due Year 1__)
--- @lb
# The lease adds debt __@ti2 without adding equity__
stack max=1500 Before lease: debt-to-assets = 0.50
- @lb1 green 600 $600k ;; Equity
- @lb2 gray 600 $600k ;; Liabilities
stack max=1500 After lease: debt-to-assets = __@lb5* 0.60__
- @lb3 green 600 $600k ;; Equity
- @lb4 gray 600 $600k ;; Prior debt
- @lb5 dark 300 $300k ;; Lease
--- @lr2
# Balance sheet shifts match for __@ti3 both lease types__
table After $300k lease | Before | After | Effect
- @le1 Debt-to-assets ($900k ÷ $1,500k) | 0.50 | ((@le1b 0.60)) | __@le1c* Goes up__
- @le2 Debt-to-equity ($900k ÷ $600k) | 1.00 | ((@le2b 1.50)) | __@le2c* Goes up__
- @le3 Current ratio ($600k ÷ $450k) | 1.50 | ((@le3b=black 1.33)) | __@le3c=yellow* Goes down__
--- @lc2
# Why the current ratio falls on a __@ti7 new lease__
[left 42]
image lease-buildout-toolbox 4:3 w=500
[right]
list plain
- @lc2a The $300k ROU asset is // __@lc2b noncurrent__ (no help to current assets)
- @lc2c The $50k due within a year is // __@lc2d=yellow* a current liability__
- @lc2e Current ratio drops from __@lc2f 1.50 to 1.33__
--- @eb
# Operating vs. finance lease splits __@ti4 EBITDA__
[left 36]
image contract 1:1 w=420
[right]
buckets
- @eb1 Operating lease
  - @eb1a One $80k operating expense
  - @eb1b __@eb1c=yellow* Reduces EBITDA__ by $80k
- @eb2 Finance lease
  - @eb2a $60k amort. + $30k interest
  - @eb2b Both excluded: __@eb2c* no EBITDA drop__
small @eb0 EBITDA: earnings before interest, taxes, depreciation, and amortization
--- @ec
strip done 4 @ec2 $80k gap
# Same $80,000 cash rent, __@ti5 different EBITDA__
columns h=370 $ lines=1
- (legend) green Year 1 EBITDA (before lease: $400,000)
- @ec1 Operating lease | ((@ec1b=black $320,000))
- @ec2 Finance lease | ((@ec2b $400,000))
text @ec3 Finance lease reports __@ec3b* $80,000 higher EBITDA__ on the same cash flow
--- @mg
# Four moves, __@ti6 side by side__
table Move | Current ratio | Debt/Equity | Return / EBITDA
- @mg1 Pay A/P (CR > 1.0) | __@mg1b* Rises__ | Falls | No change
- @mg2 Buy back stock | __@mg2b=yellow Falls__ | __@mg2c* Rises__ | ROE & ROA up
- @mg3 LIFO (rising prices) | __@mg3b=yellow Lower__ | Higher | Turnover higher
- @mg4 Sign a lease | __@mg4b=yellow Falls__ | __@mg4c* Rises__ | Op. EBITDA down
--- @st
strip off
# Three steps for __@ti8 any ratio question__
stairs
- @st1 Write the __@st1b journal entry__ // for the move | @st1+1.0 Skip > Easy to miss
- @st2 Check __@st2b top and bottom__ // of the fraction | @st2+1.0 Skip > Wrong sign
- @st3 Check __@st3b above or below 1.0__ // when both move | @st3+1.0 Skip > Flipped answer
- @st4 (end) Right direction // every time
```

Move four: Polar signs a [ti1] five-year warehouse lease at $80,000 a year. [ls0] Under ASC 842, every lease over twelve months goes on the balance sheet. [ls1] Debit a [ls1b] right-of-use, or ROU, asset for $300,000 [ls2] and credit a [ls2b] lease liability for $300,000, [ls3] with [ls3b] $50,000 due within one year. [lb] Watch the leverage bar. [lb1] [lb2] Before the lease, liabilities and equity were equal. [lb3] [lb4] [lb5] Adding the lease adds assets and debt [ti2] without adding equity, pushing debt-to-assets from 0.50 to 0.60. [lr2] Every balance sheet shift matches for [ti3] both lease types. [le1] Debt-to-assets climbs to [le1b] 0.60, [le1c] up. [le2] Debt-to-equity jumps to [le2b] 1.50, [le2c] up. [le3] And the current ratio slips to [le3b] 1.33, [le3c] down. [lc2] Why does a [ti7] new lease lower the current ratio when assets and liabilities grew equally? [lc2a] Because the entire ROU asset is [lc2b] noncurrent, [lc2c] while the first year's principal is [lc2d] a current liability, [lc2e] pulling the ratio from [lc2f] 1.50 to 1.33. [eb] Where lease classification splits is [eb0] earnings before interest, taxes, depreciation, and amortization, or [ti4] EBITDA. [eb1] An operating lease puts one $80,000 cost in operating expenses, [eb1a] [eb1b] which [eb1c] lowers EBITDA. [eb2] A finance lease splits Year 1 into [eb2a] amortization and interest; [eb2b] EBITDA adds both back, leaving [eb2c] no drop. [ec] Starting from $400,000 EBITDA, [ec1] operating gives [ec1b] $320,000 [ec2] while finance stays at [ec2b] $400,000, [ec3] [ec3b] $80,000 higher [ti5] EBITDA on identical cash rent. [mg] Put all four moves [ti6] side by side. [mg1] Paying bills lifts a current ratio [mg1b] above one. [mg2] Buybacks lower liquidity [mg2b] while lifting leverage and ROE [mg2c] up. [mg3] LIFO lowers margins and the [mg3b] current ratio while raising turnover. [mg4] And a lease lowers the current ratio [mg4b] while lifting leverage [mg4c] and lowering operating-lease EBITDA. [st] On exam day, use these three steps on [ti8] any ratio question: [st1] write the [st1b] journal entry, [st2] trace [st2b] top and bottom, [st3] and check [st3b] above or below one whenever both sides move, [st4] and you will land on the right direction every time.

## The four moves on one screen (recap)

```screen
strip off
# Ratio direction rules, __@ti1 on one screen__
recap
- @rc1 :check-circle-2: Pay a bill | @rc1b Working capital flat; ratio __@z1* > 1 rises, < 1 falls__
- @rc2 :refresh-cw: Current-asset swap | @rc2b Current flat; selling inventory __@z2* raises quick__
- @rc3 :trending-up: Stock buyback | @rc3b Current down; __@z3* leverage, ROE, and ROA up__
- @rc4 :alert-triangle: Negative equity | @rc4b ROE breaks; use __@z4* debt-to-assets and ROA__
- @rc5 :layers: LIFO in inflation | @rc5b Margin & current lower; __@z5* turnover higher__
- @rc6 :building-2: New lease (ASC 842) | @rc6b Leverage up, current down; __@z6* finance keeps EBITDA__
```

Here are the direction rules, [ti1] on one screen. [rc1] Paying a bill leaves working capital flat while [rc1b] pushing a ratio [z1] above one up and below one down. [rc2] Current-asset swaps leave the current ratio flat, while selling inventory [rc2b] [z2] raises the quick ratio. [rc3] Stock buybacks lower cash and push [rc3b] [z3] leverage, ROE, and ROA up. [rc4] If equity turns negative, ROE breaks, so switch to [rc4b] [z4] debt-to-assets and ROA. [rc5] In rising prices, LIFO lowers margin and current ratio while pushing [rc5b] [z5] inventory turnover higher. [rc6] And a new lease raises leverage and lowers the current ratio, while a [rc6b] [z6] finance lease keeps EBITDA higher than an operating lease.

## Where to go next (outro)

Write the entry, check top and bottom, and test with round numbers, and no ratio direction question can trip you up. [links] The full chapter is free on cpabear.com, along with practice questions across every ratio group. [next] Next, in the final video of the series, we'll compare a budget with actual results and test four management explanations against the numbers. [date] See you there.
