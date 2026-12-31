---
number: 1.10
title: Productivity, benchmarks, // and the measures in MD&A
subtitle: Partial vs. total factor productivity, weighted averages, and EBITDAR
bear: calculator
voice: Rob
spoken: shine
---

## Measuring efficiency beyond GAAP (hook)

```screen
# GAAP tells you profit, not __@ti1 how efficiently you made it__
[left 40]
image factory-machine 1:1 w=480
[right]
big @one Non-financial and peer measures // fill what __@one2* GAAP leaves out__
list plain
- @a1 __@a1a* Productivity:__ output per input
- @a2 __@a2a* Benchmarks:__ internal, rival, and functional
- @a3 __@a3a* MD&A KPIs:__ operational drivers // reported alongside GAAP
--- @far
# Where FAR stops, and __@ti2 BAR goes further__
buckets h=190
- @f1 ![bookkeeper] FAR
  - @f2 Computes GAAP income // and standard financial ratios
- @b1 ![dashboard-inspector] BAR
  - @b2 Tests __@b3* productivity__, normalizes // peers, and checks __@b4* MD&A metrics__
```

An income statement tells you how much profit a factory earned, [ti1] not how efficiently it turned labor and materials into finished goods. [one] Non-financial metrics and peer benchmarks fill what [one2] GAAP leaves out. [a1] Productivity measures track [a1a] output against inputs. [a2] Benchmarks test performance against your own plants, direct rivals, or [a2a] best-in-class processes. [a3] And public companies share many of those operational drivers as [a3a] KPIs inside MD&A. [far] In FAR, [f1] [f2] you measure GAAP earnings and standard financial ratios. [b1] In [ti2] BAR, [b2] you judge whether a [b3] productivity jump is real, normalize competitors onto one footing, and read [b4] MD&A measures without falling for bad averages. [title] In this video, we'll compare [partial tfp] partial productivity with total factor productivity, work through [weighted] weighted ticket response times and annualized turnover, see [bench gaps] how to pick the right benchmark and trace connected gaps, normalize leased and owned stores with [ebitdar] EBITDAR, and wrap up with [mda] the SEC's guardrails on MD&A measures.

## When partial productivity fools you (partial)

```screen
# Grizzly Industries' labor output __@ti1 jumped 25%__
[left 44]
image warehouse 1:1 w=440
[right]
table Grizzly Industries | Q1 | Q2
- @q1 Units produced | 50,000 | 50,000
- @q2 Direct labor hours | 25,000 | 20,000
- (total) @q3 Units per hour | ((@r1=black 2.0)) | ((@r2 2.5))
note @q4 Partial productivity = Output ÷ __@q4a* one input__ ;; Easy to compute, but blind to every other input
--- @sub
# The catch: another input __@ti2=yellow* took its place__
[left 44]
image factory-machine 1:1 w=440
[right]
big @s1 What changed in Q2?
list plain
- @s2 New cutting machine cut // labor by __@s2a 5,000 hours__
- @s3 But wasted __@s3a=yellow 10,000 extra pounds__ // of raw material
- @s4 Or like Panda Industries buying // doors instead of __@s4a* building them__
```

Start with partial productivity, which divides output by a single input, usually labor hours. Look at Grizzly Industries. [q1] It made 50,000 units in Q1 and 50,000 units in Q2. [q2] Direct labor hours fell from 25,000 down to 20,000. [q3] Output per labor hour climbed from [r1] 2.0 to [r2] 2.5 units an hour, [ti1] a 25% jump! [q4] That's [q4a] partial productivity: output divided by one input. It's quick to calculate and easy to post on a plant board. [sub] Now look at the trap: [ti2] another input took labor's place. [s1] Why did Grizzly need fewer hours in Q2? [s2] It installed a faster cutting machine that saved [s2a] 5,000 labor hours, [s3] but the machine wasted [s3a] 10,000 extra pounds of material. [s4] The same illusion hits Panda Industries when it buys finished cabinet doors from a supplier instead of [s4a] building them in-house. Labor hours drop and labor productivity jumps 25%, yet the plant now pays a supplier for doors. Partial productivity ignores every substitute input.

## Total factor productivity at constant prices (tfp)

```screen
# Put all inputs together at __@ti1 the same prices__
table Grizzly Industries (at Q2 prices) | Q1 | Q2
- @t1 Labor hours × $20 | $500,000 | $400,000
- @t2 Material lbs × $4 | 400,000 | 440,000
- (total) @t3 Total input cost | ((@c1=black $900,000)) | ((@c2 $840,000))
- @t4 Output (units) | 50,000 | 50,000
- (total) @t5 __@t5a=arrow TFP__ (units per $1,000) | ((@f1=black 55.6)) | ((@f2 59.5))
--- @compare
# Labor productivity rose 25%, __@ti2 TFP rose only 7%__
columns h=440 %
- (legend) gray Partial (labor)
- (legend) green Total factor (TFP)
- @b1 Grizzly Industries | 25 | 7
- @b2 Moon Bear Outdoors | 25 | 6.4
--- @price
# Why use __@ti3* current-period prices__ for both years?
[left 40]
image scale 1:1 w=460
[right]
big @p1 Moon Bear Outdoors: Year 1 vs. Year 2
list plain
- @p2 At __@p2a* Year 2 prices__ for both: // TFP rises __@p2b* +6.4%__
- @p3 At __@p3a=yellow each year's own prices__: // TFP looks __@p3b=yellow -2.8%__
- @p4 Holding prices constant isolates // __@p4a* physical efficiency__
```

To see whether the whole plant actually got more efficient, use total factor productivity, or TFP. Because you can't add hours to pounds directly, you price every input and add the dollars together, dividing output by the cost of all inputs at [ti1] the same prices. Take Grizzly Industries at Q2 prices: $20 an hour and $4 a pound. [t1] Q1 labor costs $500,000 and Q2 labor costs $400,000. [t2] Q1 material, 100,000 pounds, costs $400,000, while Q2's 110,000 pounds cost $440,000. [t3] Total inputs drop from [c1] $900,000 to [c2] $840,000. [t4] Divide 50,000 units by those totals, [t5] [t5a] and TFP moves from [f1] 55.6 to [f2] 59.5 units per $1,000 of input. [compare] Look at the gap side by side. [b1] Grizzly's labor productivity jumped 25%, [ti2] yet TFP climbed only 7% because extra material ate most of the gain, and a full measure would count the new machine's cost too. [b2] Moon Bear Outdoors shows the same pattern on camp stoves: labor output up 25%, TFP up 6.4%. [price] And notice the exam's favorite twist: always use [ti3] current-period prices for both years. [p1] At Moon Bear, wages rose from $28 to $30 and steel from $4.50 to $5. [p2] Price both years at [p2a] Year 2 prices, and efficiency rose [p2b] 6.4%. [p3] Price Year 1 at [p3a] Year 1's cheaper rates, and inflation makes TFP look [p3b] minus 2.8%. [p4] Constant prices separate [p4a] physical efficiency from price changes.

## Weighted averages and turnover (weighted)

```screen
# Weight each region by its __@ti1 number of tickets__
table Sloth Security | Agents | Tickets | Avg. hours | Total hours
- @r1 East | 30 | 2,400 | 2.5 | @h1 6,000
- @r2 Central | 10 | 1,200 | 4.0 | @h2 4,800
- @r3 West | 10 | 400 | 7.0 | @h3 2,800
- (total) @r4 Total / weighted avg. | 50 | ((@tk 4,000)) | ((@wa 3.4)) | ((@th 13,600))
--- @wrong
# Two traps that __@ti2=yellow* give the wrong average__
[left 38]
image headphones 1:1 w=450
[right]
list ticks
- (v@ok) __@ok2* Weighted by tickets:__ // 13,600 ÷ 4,000 = __@ok3* 3.4 hours__
- (x@no1) Simple average of regions: // (2.5 + 4.0 + 7.0) ÷ 3 = __@no1a=yellow 4.5 hours__
- (x@no2) Weighted by agents: // treats small West like Central = __@no2a=yellow 3.7 hours__
note @in Internal benchmark alert ;; West takes nearly __@in2* three times__ as long as East
--- @turn
# Match the time period before __@ti3 comparing to a target__
[left 40]
image team 1:1 w=460
[right]
big @u1 Panda Industries: Q1 turnover
eq @u2 12 left ÷ ((@u2a 160 avg. staff)) | @u3 = ((@u3a 7.5%)) per quarter
eq @u4 7.5% × 4 quarters | @u5 = ((@u5a=yellow 30%)) annual pace
text @u6 Target is __@u6a 15% a year__, so Panda Industries is __@u6b=yellow* twice the limit__
```

Operational metrics in internal reports and MD&A carry two quick arithmetic traps. First, weighted averages. Sloth Security benchmarks customer ticket response time across three regions. [r1] East handled 2,400 tickets in 2.5 hours on average, [h1] or 6,000 total hours. [r2] Central handled 1,200 at 4.0 hours, [h2] 4,800 hours. [r3] West handled 400 at 7.0 hours, [h3] 2,800 hours. [r4] Add them up: [th] 13,600 hours across [tk] 4,000 tickets gives a company-wide average of [wa] 3.4 hours. You weight each region by its [ti1] number of tickets, because the measure is hours per ticket. [wrong] Avoid [ti2] the two classic exam traps. [ok] Ticket-weighted gives [ok2] [ok3] 3.4 hours. [no1] Taking a simple average of 2.5, 4.0, and 7.0 gives [no1a] 4.5 hours, giving West's 400 tickets the same vote as East's 2,400. [no2] Weighting by headcount gives [no2a] 3.7 hours, wrong denominator. [in] And even though 3.4 hours looks fine overall, internal benchmarking reveals West is nearly [in2] three times slower than East. [turn] Second trap: [ti3] match the time period. [u1] At Panda Industries, 12 employees left in Q1 as headcount grew from 150 to 170. [u2] Always divide by [u2a] average headcount, 160, [u3] giving [u3a] 7.5% for one quarter. [u4] Annualize it by four, [u5] and that's a [u5a] 30% annual pace. [u6] Against a [u6a] 15% annual target, 7.5% isn't on track; it's [u6b] double the limit.

## Three kinds of benchmarking (bench)

```screen
# Pick the reference point that __@ti1 fits the question__
cards h=200
- @b1 ![team] __@b1+0.2* Internal__ ;; Divisions, plants, or // periods inside the firm
- @b2 ![shops] __@b2+0.2* External (competitive)__ ;; Direct rivals or // industry medians
- @b3 ![headphones] __@b3+0.2* Functional__ ;; Best-in-class process // in __@b3a* any industry__
--- @steps
# Six steps of a __@ti2 peer comparison__
svg h=340
<trail y="170" stops="s1 110, s2 370, s3 640, s4 920, s5 1200, s6 1470" />
<g data-at="s1"><icon name="target" x="110" y="76" size="50" /><text x="110" y="240" text-anchor="middle" class="sm">Pick<tspan x="110" dy="42">KPIs</tspan></text></g>
<g data-at="s2"><icon name="database" x="370" y="76" size="50" /><text x="370" y="240" text-anchor="middle" class="sm">Gather<tspan x="370" dy="42">data</tspan></text></g>
<g data-at="s3"><icon name="sliders-horizontal" x="640" y="76" size="50" class="green" /><text x="640" y="240" text-anchor="middle" class="sm" font-weight="500">Normalize<tspan x="640" dy="42">methods</tspan></text></g>
<g data-at="s4"><icon name="search" x="920" y="76" size="50" /><text x="920" y="240" text-anchor="middle" class="sm">Identify<tspan x="920" dy="42">gaps</tspan></text></g>
<g data-at="s5"><icon name="wrench" x="1200" y="76" size="50" /><text x="1200" y="240" text-anchor="middle" class="sm">Build<tspan x="1200" dy="42">plans</tspan></text></g>
<g data-at="s6"><icon name="activity" x="1470" y="76" size="50" /><text x="1470" y="240" text-anchor="middle" class="sm">Monitor<tspan x="1470" dy="42">progress</tspan></text></g>
```

Benchmarking compares your numbers with a reference point, and the exam tests [ti1] three distinct types. [b1] Internal benchmarking compares divisions, regions, or prior periods inside the same company, just like Sloth Security comparing East, Central, and West. [b2] External, or competitive, benchmarking compares you with direct competitors or industry medians. [b3] Functional benchmarking compares one specific process with the very best performer in [b3a] any industry: say Bear Co. studying a top hotel chain's call center, or Polar Inc. studying a leading online retailer's warehouse fulfillment. They don't sell the same product, yet they run the same process. [steps] Whatever benchmark you choose, a [ti2] peer comparison runs in six steps. [s1] Pick the KPIs that match your strategy. [s2] Gather peer data. [s3] Normalize the data so accounting methods, business models, and geographic mix are comparable. That third step is where most exam traps live. [s4] Spot the performance gaps. [s5] Build action plans aimed at the root cause. [s6] And monitor progress over time.

## Reading connected gaps at Bear Co. (gaps)

```screen
# Bear Co. trails the industry on __@ti1 all four metrics__
table Metric | Bear Co. | Industry median | Gap
- @m1 EBITDA margin | 19.5% | 22.0% | @g1 -2.5 pp
- @m2 Customer retention | 88% | 91% | @g2 -3.0 pp
- @m3 Defect rate | 2.1% | 1.4% | @g3 +0.7 pp
- (hl@root) @m4 Employee turnover | ((@b4 14%)) | ((@i4=black 10%)) | @g4 __@g4a=yellow* +4.0 pp__
--- @chain
# Fix the __@ti2 root cause__ before chasing the margin
svg h=320
<trail y="160" stops="c1 170, c2 580, c3 990, c4 1400" />
<g data-at="c1"><icon name="users" x="170" y="70" size="50" class="green" /><text x="170" y="230" text-anchor="middle" class="sm" font-weight="500">High turnover<tspan x="170" dy="42">(14% vs. 10%)</tspan></text></g>
<g data-at="c2"><icon name="alert-triangle" x="580" y="70" size="50" /><text x="580" y="230" text-anchor="middle" class="sm">More defects<tspan x="580" dy="42">(2.1% vs. 1.4%)</tspan></text></g>
<g data-at="c3"><icon name="user-minus" x="990" y="70" size="50" /><text x="990" y="230" text-anchor="middle" class="sm">Lower retention<tspan x="990" dy="42">(88% vs. 91%)</tspan></text></g>
<g data-at="c4"><icon name="trending-down" x="1400" y="70" size="50" /><text x="1400" y="230" text-anchor="middle" class="sm">Thinner EBITDA<tspan x="1400" dy="42">(19.5% vs. 22%)</tspan></text></g>
```

Once you see the gaps, read them together instead of one line at a time. Look at Bear Co. compared with its industry median. [m1] EBITDA margin is 19.5% against 22%, [g1] down 2.5 percentage points. [m2] Customer retention is 88% against 91%, [g2] three points behind. [m3] The defect rate is 2.1% against 1.4%, [g3] worse by 0.7 points. [m4] And employee turnover is [b4] 14% against [i4] 10%, [g4] [g4a] four full points higher. Bear trails on [ti1] all four lines. [root] Where should management start? [chain] Follow the cause-and-effect chain to the [ti2] root cause. [c1] High employee turnover leaves Bear with a less experienced crew. [c2] Newer staff make more mistakes, pushing defects up to 2.1%. [c3] Defective shipments drive frustrated customers away, cutting retention to 88%. [c4] Rework and lost accounts squeeze EBITDA margin below peers. Fixing workforce stability comes first; trying to boost EBITDA margin directly without fixing turnover won't stick.

## Normalizing EBITDA for leases: EBITDAR (ebitdar)

```screen
# Lease accounting under __@ti1 ASC 842__ splits EBITDA
buckets h=190
- @l1 ![shops] Owns stores, or __@l1a* finance lease__
  - @l2 Depreciation and interest // sit __@l2a* outside EBITDA__
- @l3 ![report] Rents under __@l3a* operating lease__
  - @l4 Single lease cost sits // __@l4a=yellow* inside operating expense__
--- @pair
# Same stores, same cash cost, __@ti2 6-point EBITDA gap__
table $2,000,000 revenue | Bear Co. (owns) | Polar Inc. (rents)
- @p1 EBITDA | ((@e1=black $500,000)) | ((@e2 $380,000))
- @p2 EBITDA margin | 25.0% | @p2a __@p2b=yellow 19.0%__
- @p3 + Operating lease cost (rent) | 0 | @p3a __@p3b* +120,000__
- (total) @p4 __@p4a=arrow EBITDAR__ | ((@r1=black $500,000)) | ((@r2 $500,000))
- @p5 EBITDAR margin | 25.0% | @p5a __@p5b* 25.0%__
--- @trap
# Do not add back __@ti3=yellow* finance leases__ twice
[left 40]
image calculator-tape 1:1 w=460
[right]
big @s1 Sun Bear Co.: $4,000,000 revenue
list plain
- @s2 Net income $200k + Int. $60k // + Tax $80k + D&A $160k = __@s2a* $500k EBITDA__
- @s3 Finance lease interest ($20k) and // amort. ($40k) are __@s3a=yellow* already inside__
- @s4 Add only __@s4a* operating lease cost__ ($300k) // for __@s4b* $800k EBITDAR__ (20.0%)
```

Now look at the single biggest normalization trap in peer benchmarking: leases. Under [ti1] {ASC 842|A S C eight forty-two}, how a company finances its stores changes EBITDA even when cash flows match. [l1] A company that owns its stores, or holds a [l1a] finance lease, records depreciation or amortization and interest, [l2] and EBITDA adds [l2a] both back. [l3] A rival that rents under an [l3a] operating lease records a single straight-line lease cost [l4] [l4a] inside operating expenses, which lowers EBITDA. [pair] Compare Bear Co. and Polar Inc., both with $2,000,000 of revenue and identical cash costs. [p1] Bear owns its stores and reports [e1] $500,000 of EBITDA, [p2] a 25% margin. Polar pays $120,000 in operating lease rent and reports [e2] $380,000, [p2a] [p2b] 19%: [ti2] a 6-point gap out of thin air. [p3] Fix it with EBITDAR, which adds [p3a] [p3b] operating lease rent back to EBITDA. [p4] [p4a] Now Bear is at [r1] $500,000 and Polar is at [r2] $500,000, [p5] [p5a] [p5b] both 25%. The gap was lease accounting, not operations. [trap] Watch the double-counting trap at Sun Bear Co. [s1] On $4,000,000 of revenue, [s2] adding interest, taxes, and depreciation and amortization to net income gives [s2a] $500,000 of EBITDA. [s3] Sun Bear's finance lease interest and amortization are [s3a] already inside those lines, so [ti3] never add them back again. [s4] Add only the $300,000 [s4a] operating lease cost to reach [s4b] $800,000 of EBITDAR, a 20% margin.

## KPIs and non-GAAP measures in MD&A (mda)

```screen
# Two different rulebooks in __@ti1 MD&A__
buckets h=190
- @k1 ![newspaper] Operational __@k1a* KPIs__
  - @k2 Same-store sales, retention, // response time, turnover
  - @k3 Not non-GAAP, so // __@k3a* Reg G does not apply__
  - @k4 Still define clearly, explain // why useful, keep __@k4a* consistent__
- @n1 ![report] __@n1a* Non-GAAP__ measures
  - @n2 EBITDA, adjusted EBITDA, // free cash flow, EBITDAR
  - @n3 __@n3a* Reg G__ (any public release): // comparable GAAP + reconciliation
  - @n4 __@n4a* Item 10(e)__ (10-K, 10-Q, 8-K): // GAAP gets __@n4b* equal prominence__
```

Finally, know how these metrics sit inside a public company's MD&A, because [ti1] two different rulebooks apply. [k1] Pure operational [k1a] KPIs, [k2] like same-store sales, retention rates, ticket response times, or employee turnover, [k3] are not non-GAAP financial measures, so [k3a] SEC Regulation G doesn't govern them. [k4] Even so, SEC guidance expects management in MD&A to define every KPI clearly, explain why it helps investors read the business, and apply it [k4a] consistently across periods, or disclose any change. [n1] By contrast, [n1a] non-GAAP financial measures, [n2] like EBITDA, adjusted EBITDA, free cash flow, and EBITDAR, trigger the SEC's strict non-GAAP rules. [n3] Under [n3a] Regulation G, any public disclosure, even investor-day slides on a website, needs the most directly comparable GAAP measure, a clear reconciliation, and no misleading labels. [n4] Inside a 10-K, a 10-Q, or an earnings release furnished on Form 8-K, Regulation S-K [n4a] Item 10(e) goes further: GAAP must appear with [n4b] equal or greater prominence.

## The whole thing on one screen (recap)

```screen
# Productivity, benchmarks, and MD&A measures
recap
- @r1 :gauge: Partial productivity | Output ÷ one input; __@r1a* misses substituted inputs__
- @r2 :layers: Total factor (TFP) | Output ÷ all inputs at __@r2a* constant current prices__
- @r3 :clock: Averages and rates | Weight by the __@r3a* denominator__, and match time periods
- @r4 :compass: Benchmarking | Internal, external, or __@r4a* functional__ across industries
- @r5 :building-2: EBITDAR | EBITDA + __@r5a* operating lease cost__ (never re-add finance leases)
- @r6 :file-text: MD&A guardrails | Define operational KPIs; follow __@r6a* Reg G and Item 10(e)__ for non-GAAP
```

Here's the whole thing. [r1] Partial productivity tracks one input, so it [r1a] misses when machines or purchased parts replace labor. [r2] Total factor productivity counts every input at [r2a] constant current-period prices so inflation doesn't disguise efficiency. [r3] Weight regional metrics by their [r3a] true denominator, like tickets, and annualize quarterly rates before comparing to yearly targets. [r4] Choose internal, external, or [r4a] functional benchmarks, and trace connected gaps back to the root cause. [r5] Normalize owned and leased peers with EBITDAR by adding back [r5a] operating lease cost alone, without double-counting finance leases. [r6] And in MD&A, define operational KPIs consistently while applying [r6a] Regulation G and Item 10(e) to every non-GAAP figure.

## Where to go next (outro)

Good analysis puts every number on the same footing first, whether you're comparing two quarters in one plant or two rivals across an industry. [links] The full chapter is free on cpabear.com, along with practice questions on productivity, benchmarking, and EBITDAR. [next] Next, we begin Unit 2 on product costs, starting with fixed, variable, and mixed costs and the high-low method. [date] See you there.
