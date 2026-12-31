---
number: 1.9
title: Read a dashboard // without being fooled
subtitle: Trends, outliers, correlations, and the data underneath
bear: chart
voice: Rob
spoken: shine
---

## What a dashboard can and cannot tell you (hook)

```screen
# A clean chart can still __@ti1 mislead you__
[left 40]
image dashboard-inspector 1:1 w=480
[right]
big @one Analytics supports __@one2* judgment__
list plain
- @not It does __@not2=yellow not replace__ it
- @slip Two places analysts slip: // __@r1 misreading the chart__, or // __@r2 trusting bad data__
--- @far
# Where FAR stops, and __@ti2 BAR begins__
buckets h=190
- @f1 ![bookkeeper] FAR
  - @f2 Computes the ratios // and builds the statements
- @b1 ![magnifier] BAR
  - @b2 Interprets __@b3* analytical outputs__ // and tests the __@b4* data extract__ first
```

A sharp dashboard makes a business look easy to read. One glance, one trend line, one conclusion. [ti1] Yet a clean chart can still mislead you, and the CPA exam loves testing how. [one] Analytics supports [one2] judgment. [not] It does [not2] not replace it. [slip] Analysts slip in two places: [r1] reading too much into a pattern on the chart, [r2] or skipping the check on the data underneath it. [far] In FAR, [f1] [f2] you learn to build the statements and compute standard ratios. [b1] In [ti2] BAR, you step into the analyst's chair. [b2] You read [b3] analytical outputs, [b4] and you verify the data extract before you trust a single chart. [title] In this video, we'll look at [outputs] the three kinds of analytical outputs, read [trend] a seasonal spike and [scatter] a scatter plot without jumping to false causes, spot [outliers] misleading scales and outliers, and walk through [two control tests] how Bear Co. checks an invoice extract for completeness and accuracy before the analysis even starts.

## Three kinds of analytical outputs (outputs)

```screen
# Analytic tools produce __@ti1 three broad outputs__
cards h=210
- @c1 ![report] __@c1+0.2* Reports__ ;; Variance reports // and aging schedules
- @c2 ![trend] __@c2+0.2* Visualizations__ ;; Trend lines // and scatter plots
- @c3 ![calculator-tape] __@c3+0.2* Statistical models__ ;; Regression and // anomaly detection
--- @jobs
# Each output answers a __@ti2 different question__
table Output | What it shows | What it cannot do alone
- @r1 Reports | Where actuals departed from plan // or which receivables are overdue | @r1a Explain __@r1b why__ the gap happened
- @r2 Visualizations | Trends over time and // links between two variables | @r2a Prove __@r2b=yellow cause and effect__
- @r3 Statistical models | How a cost responds to a driver // or which items look unusual | @r3a Guarantee __@r3b=yellow clean inputs__
```

Start with what analytic tools actually hand you. They produce [ti1] three broad kinds of output. [c1] First, reports, like variance reports and receivables aging schedules. [c2] Second, visualizations, like trend line charts and scatter plots. [c3] Third, statistical models, like regression analysis and anomaly detection. [jobs] Each one does a [ti2] different job, and each one has a blind spot. [r1] A report tells you where actuals missed the plan or which customers are ninety days past due, [r1a] but it can't tell you [r1b] why. [r2] A visualization shows trends over time and whether two variables move together, [r2a] but it can't prove [r2b] cause and effect. [r3] A statistical model estimates how a cost moves with a driver and flags unusual transactions, [r3a] but if the underlying records are missing or wrong, the model gives you [r3b] polished nonsense. Knowing which blind spot sits in front of you is half the battle.

## Reading a trend without jumping to a guess (trend)

```screen
# Why did Bear Co.'s sales __@ti1 spike in December__?
chart h=540 x=1..12 y=0..160:40 $k xt="1 Jan, 4 Apr, 7 Jul, 10 Oct, 12 Dec"
- @l1 line green 1,80 2,82 3,85 4,88 5,86 6,90 7,92 8,91 9,94 10,96 11,98 12,148 at=6.5,142 to=11.3 ;; Year 2 monthly sales
- @d1 dot green 12,148
- @l2 line gray 1,75 2,76 3,78 4,80 5,79 6,82 7,84 8,85 9,86 10,88 11,90 12,138 at=5,26 ;; Year 1 monthly sales
--- @causes
# One spike can mean __@ti2 three very different things__
cards h=200
- @s1 ![calendar] __@s1+0.2* Normal seasonality__ ;; Holiday demand repeats // every December
- @s2 ![shipping-log] __@s2+0.2=yellow* Channel stuffing__ ;; Pushing extra goods to // distributors before year-end
- @s3 ![newspaper] __@s3+0.2 One-time event__ ;; A single large order // that will not repeat
--- @check
# How an analyst __@ti3 tells them apart__
[left 64]
list numbers
- @k1 Compare prior years ;; Does December spike every year, or only this year?
- @k2 Check __@k2a* January returns__ ;; Channel stuffing shows up as heavy returns next month
- @k3 Read __@k3a* credit terms and notes__ ;; Extended payment terms or side letters signal early pushing
[right]
image notes-check 1:1 w=400
```

Look at a trend line first. Suppose Bear Co.'s dashboard plots [l1] monthly sales for Year 2, [d1] and December jumps from about $98,000 to $148,000. [ti1] Why did sales spike in December? A rushed reader looks at one year and guesses. [l2] Put Year 1 on the same chart, and December jumped then too. [causes] Still, one spike can point to [ti2] three very different stories. [s1] First, normal seasonality: holiday shoppers buy more every December, so the jump is healthy and expected. [s2] Second, channel stuffing: management pushed extra shipments onto distributors in late December to hit a year-end target, borrowing sales from next year. [s3] Third, a one-time event, like a single bulk government contract that won't repeat. [check] The chart raises the question; your follow-up [ti3] tells them apart. [k1] Look back across multiple years to test seasonality. [k2] Check [k2a] January sales returns and credit memos, because stuffed goods come flooding back right after year-end. [k3] And inspect [k3a] shipping dates and credit terms for unusually generous discounts or delayed payment dates.

## Correlation is not causation (scatter)

```screen
# Advertising and sales __@ti1 move together__
chart h=540 x=10..50 y=100..500:100 $k xt="10 $10k, 20 $20k, 30 $30k, 40 $40k, 50 $50k"
- @p1 line green 12,180 48,460 at=18,440 ;; Upward relationship
- @d1 dot gray 14,190
- @d2 dot gray 18,225
- @d3 dot gray 22,250
- @d4 dot gray 26,295
- @d5 dot gray 30,315
- @d6 dot gray 35,365
- @d7 dot gray 40,400
- @d8 dot gray 45,445
--- @claim
# What Polar Inc.'s plot __@ti2 does and does not prove__
[left 38]
image trend 1:1 w=460
[right]
list ticks
- (v@ok) __@ok2* Supported:__ the two variables // tend to move together
- (x@no1) __@no1a=yellow Not proven:__ advertising // causes higher sales
- (x@no2) __@no2a=yellow Not proven:__ cutting ads // will reduce sales
- (x@no3) __@no3a=yellow Not proven:__ higher sales // cause more advertising
--- @why
# Why two numbers can climb __@ti3 side by side__
buckets h=190
- @w1 ![calendar] A third factor
  - @w1a Busy holiday season lifts // __@w1b* demand and ad budgets__ together
- @w2 ![coins] Reverse direction
  - @w2a Polar Inc. sets ad spend // as a __@w2b* percent of sales__
```

Now turn to a scatter plot. Polar Inc.'s analyst plots thirty-six months of advertising spending along the bottom against monthly sales up the side. [d1] [d2] [d3] [d4] [d5] [d6] [d7] [d8] Month after month, higher ad spend lines up with higher sales, [p1] sloping cleanly upward. They clearly [ti1] move together. [claim] On the exam, a question will show you this exact pattern and offer four conclusions. Know what the plot [ti2] proves and what it doesn't. [ok] The only conclusion the plot supports is [ok2] correlation: advertising and sales tend to move together. [no1] It does [no1a] not prove that advertising causes higher sales. [no2] It does [no2a] not prove that cutting ads would drop sales, because that predicts a causal effect. [no3] And it does [no3a] not prove the reverse, that higher sales cause more advertising. [why] Why do two numbers climb [ti3] side by side without one causing the other? [w1] Often a third factor drives both: [w1a] during peak season, Polar runs bigger campaigns right when customers are already ready to buy, lifting [w1b] demand and ad budgets together. [w2] Or the arrow runs backward: [w2a] Polar might budget marketing [w2b] as a fixed percentage of sales. A scatter plot shows association; proving cause takes a controlled test or deeper evidence.

## Outliers and charts that stretch the truth (outliers)

```screen
# Watch the __@ti1 vertical axis__ before you react
svg h=560
<g data-at="a1"><text x="0" y="34" font-weight="500">Truncated axis (94% to 100%)</text></g>
<g data-at="a1"><column x="40" y="90" width="140" height="390" class="gray" /><text x="110" y="72" text-anchor="middle" class="sm">99%</text><text x="110" y="522" text-anchor="middle" class="sm">Q1</text></g>
<g data-at="a1"><column x="240" y="220" width="140" height="260" class="gray" /><text x="310" y="202" text-anchor="middle" class="sm">97%</text><text x="310" y="522" text-anchor="middle" class="sm">Q2</text></g>
<g data-at="a2"><column x="440" y="350" width="140" height="130" class="green" /><text x="510" y="332" text-anchor="middle" class="sm">95%</text><text x="510" y="522" text-anchor="middle" class="sm">Q3</text></g>
<path d="M10 480H620" stroke="var(--text)" stroke-width="3" />
<g data-at="b1"><text x="860" y="34" font-weight="500">Zero-based axis (0% to 100%)</text></g>
<g data-at="b1"><column x="900" y="90" width="140" height="390" class="gray" /><text x="970" y="72" text-anchor="middle" class="sm">99%</text><text x="970" y="522" text-anchor="middle" class="sm">Q1</text></g>
<g data-at="b1"><column x="1100" y="98" width="140" height="382" class="gray" /><text x="1170" y="80" text-anchor="middle" class="sm">97%</text><text x="1170" y="522" text-anchor="middle" class="sm">Q2</text></g>
<g data-at="b2"><column x="1300" y="106" width="140" height="374" class="green" /><text x="1370" y="88" text-anchor="middle" class="sm">95%</text><text x="1370" y="522" text-anchor="middle" class="sm">Q3</text></g>
<path d="M870 480H1480" stroke="var(--text)" stroke-width="3" />
--- @out
# Never delete an __@ti2 outlier__ without checking it
[left 38]
image magnifier 1:1 w=460
[right]
big @o1 One odd dot can be either:
list plain
- @o2 A __@o2a* data error__ (duplicate entry, // wrong decimal, wrong period)
- @o3 A __@o3a* real anomaly__ (fraud, stockout, // or a major operational failure)
note @o4 Investigate first ;; Dropping a real outlier hides the exact risk you needed to find
```

Two more dashboard traps show up all the time. First, [ti1] check the vertical axis before you panic. [a1] Look at the left chart of on-time delivery: ninety-nine percent in Q1, ninety-seven in Q2, [a2] ninety-five in Q3. Because the axis starts at ninety-four instead of zero, the bar looks like it fell off a cliff. [b1] Plot the exact same numbers from zero on the right, [b2] and you see a four-point drift, worth checking, not a collapse. [out] Second, look out for [ti2] outliers: a single data point sitting far away from the rest. [o1] Never hit delete automatically. An odd point is one of two things. [o2] It might be a [o2a] data error, like a duplicate invoice, a misplaced decimal, or a date from another year. Once confirmed, you fix or remove it so it doesn't skew averages and regressions. [o3] Or it might be a [o3a] real anomaly, like a rogue journal entry, a warehouse outage, or a customer surge. [o4] If you blindly throw away a real outlier to make your chart look smooth, you bury the exact signal the dashboard existed to catch.

## Two data checks before the analysis begins (two)

```screen
# Every extract needs __@ti1 two tests__ first
cards h=220
- @k1 ![filing-pile] __@k1+0.2* Completeness__ ;; Every record that belongs // is in the extract, __@k1a* once__
- @k2 ![receipts] __@k2+0.2* Accuracy__ ;; Amounts, dates, customers, // and codes __@k2a* match reality__
--- @both
# What goes wrong when you skip either check
table Missing check | What slips into the dashboard | Effect on the decision
- @m1 Completeness | Dropped invoices or // duplicate rows | @m1a Totals are __@m1b=yellow too low or double-counted__
- @m2 Accuracy | Wrong amounts, wrong dates, // or wrong region codes | @m2a Trends and rankings point // to the __@m2b=yellow wrong region__
```

Even a well-drawn chart is useless if the data behind it is broken. Before running any report, chart, or model on a system extract, an analyst checks [ti1] two things. [k1] First, completeness: every record that should be in the extract is actually there, and it appears [k1a] once. No invoices dropped by a bad filter or an early cutoff, and no rows loaded twice. [k2] Second, accuracy: the values inside each record, its amounts, dates, customer names, and region codes, [k2a] match what actually happened. [both] Skip either test and the dashboard leads you straight into a bad call. [m1] Miss completeness, and dropped invoices or duplicate records leave your totals [m1a] [m1b] understated or double-counted. [m2] Miss accuracy, and a handful of miscoded regions or wrong invoice dates [m2a] make a strong division look weak and send management chasing the [m2b] wrong problem.

## Bear Co.'s missing December 31 invoices (control)

```screen
# Bear Co.'s extract is __@ti1 $60,000 short__
[left 48]
doc Billing extract ;; Year 3 sales by customer
- @e1 Records extracted | 14,820 invoices
- @e2 Extract total | ((@e2a=black $9,850,000))
- @e3 General ledger sales | ((@e3a $9,910,000))
- @e4 (hl@gap) Unexplained gap | ((@gap+0.2 $60,000))
[right]
cap @tr Tracing the gap
list plain
- @t1 Sequence check finds // __@t1a* missing invoice numbers__
- @t2 Filter stopped on // __@t2a=yellow December 30__
- @t3 Every customer billed on // __@t3a* December 31__ was left out
--- @stack
# Agree to an __@ti2 outside control total__ first
stack max=9910000 General ledger sales control total: $9,910,000
- @s1 gray 9850000 $9,850,000 ;; Extracted through Dec 30
- @s2 green 60000 $60,000 ;; __@s2a* Missing Dec 31 invoices__
text @s3 Without this check, __@s3a=yellow* every Dec 31 customer__ looked understated
```

See how that plays out at Bear Co. The analyst pulls all Year 3 sales invoices from the billing system to rank sales by customer. [e1] The file has 14,820 invoices, [e2] totaling [e2a] $9,850,000. That looks clean enough to chart right away. [e3] Instead, the analyst checks the general ledger sales account: [e3a] $9,910,000. [e4] [gap] The extract is [ti1] $60,000 short. [tr] Before touching a chart, the analyst tracks down that $60,000. [t1] A sequence check spots a block of [t1a] missing invoice numbers at the very end of the year. [t2] The query's date filter stopped a day early, on [t2a] December 30. [t3] Every invoice billed on [t3a] December 31 never made it into the file. [stack] Look how simple that check was. [s1] The extract held $9,850,000, [s2] and comparing it to [ti2] an outside control total caught the [s2a] missing $60,000 immediately. [s3] Without it, [s3a] every customer billed on December 31 would have shown lower sales on the dashboard, and nobody looking only at the chart would have known.

## Picking the right data check on the exam (tests)

```screen
# Start __@ti1 outside__ for completeness, __@ti2 inside__ for accuracy
buckets h=190
- @c1 ![audit] Test __@c1a* completeness__ (outside)
  - @c2 Agree total and count to // the __@c2a* general ledger__
  - @c3 Scan for __@c3a* sequence gaps__ // in invoice numbers
  - @c4 Search for __@c4a* duplicate__ records
- @a1 ![checklist] Test __@a1a* accuracy__ (inside)
  - @a2 Vouch a sample to // __@a2a* shipping documents__
  - @a3 Recompute __@a3a* quantity times price__
  - @a4 Run __@a4a* range and format__ checks
--- @trap
# Why inside checks __@ti3=yellow* cannot find missing rows__
fork
- @q1 Does the test start from // an independent source? ;; Control total or sequence check | @q1a No > Starts inside the extract
- (no) @q2 Can an inside check spot // a missing invoice? | @q2a No > __@q2b=yellow* Tests accuracy or validity only__
- (end) @q3 __@q3a* Tests completeness__ (catches missing rows)
```

Here's the exam trap that trips candidates up. A question asks which procedure best tests whether Polar Inc.'s sales extract is complete, and gives you four smart-sounding checks. Keep the direction straight: start [ti1] outside the extract for completeness, and [ti2] inside the extract for accuracy. [c1] To test [c1a] completeness, [c2] agree the extract's dollar total and record count to an independent control total like the [c2a] general ledger, [c3] scan prenumbered invoices for [c3a] sequence gaps, [c4] and scan for [c4a] duplicate records so nothing is counted twice. [a1] To test [a1a] accuracy, work record by record inside the file: [a2] compare a sample of invoices against [a2a] shipping records, [a3] recompute [a3a] quantity times price, [a4] and run [a4a] format and range checks for out-of-period dates or negative quantities. [trap] Watch the trap: [q1] if a procedure does not start from an independent outside source, [q1a] it starts inside the extract. [q2] And an inside check can [ti3] never find an invoice that never entered the file. [q2a] Vouching, recomputing, and date-range checks [q2b] test accuracy or validity only. [q3] Only tying out to an independent source [q3a] proves completeness.

## The whole thing on one screen (recap)

```screen
# Reading a dashboard without being fooled
recap
- @r1 :bar-chart-3: Three outputs | Reports, visualizations, and __@r1a* statistical models__
- @r2 :trending-up: Trend spikes | Separate __@r2a* seasonality__ from channel stuffing or one-time deals
- @r3 :git-compare: Scatter plots | Show __@r3a* correlation__, never proof of causation
- @r4 :search: Scales and outliers | Check the axis, and __@r4a* investigate__ odd points before dropping
- @r5 :check-square: Completeness | Tie totals and counts to an __@r5a* independent control total__
- @r6 :file-check-2: Accuracy | Vouch samples, recompute, and run __@r6a* range checks__ inside the extract
```

Here's the whole picture. [r1] Analytic tools give you reports, visualizations, and [r1a] statistical models, and all three guide judgment rather than replace it. [r2] When a trend line spikes, separate [r2a] normal seasonality from channel stuffing or a one-time order. [r3] When a scatter plot slopes up, it proves [r3a] correlation, never causation. [r4] Check the scale before reacting to a drop, and always [r4a] investigate an outlier before deleting it. [r5] Before trusting any extract, test completeness against an [r5a] independent control total, sequence check, and duplicate scan. [r6] And test accuracy inside the file by vouching to source documents, recomputing amounts, and running [r6a] range checks.

## Where to go next (outro)

So before you trust a polished chart, look past the pretty bars: ask what the pattern really proves, and prove the data underneath matches the ledger. [links] The full chapter is free on cpabear.com, with practice questions on analytical outputs and data checks. [next] In the next video, we'll move to productivity, peer benchmarking, and how to normalize EBITDA and operating measures in MD&A. [date] See you there.
