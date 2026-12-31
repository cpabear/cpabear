---
number: 12.5
title: Segment notes // and MD&A
subtitle: Expanded ASC 280 segment expenses, major customers, SEC Item 303 MD&A, and XBRL
bear: chart
voice: Rob
spoken: shine
---

## Beyond the 10% segment thresholds (hook)

```screen
# Public reporting goes past __@ti1 10% segment tests__
[left 40]
image report 1:1 w=480
[right]
big @one Three public-company rules // are heavily tested in BAR
list plain
- @a1 __@a1a* Expanded ASC 280:__ significant // segment expenses shown to the CODM
- @a2 __@a2a* Major customers:__ the 10% revenue // grouping rules (common control & gov.)
- @a3 __@a3a* SEC Item 303 MD&A__ + Inline XBRL // tagging requirements
--- @far
# Where FAR stops, and __@ti2 BAR tests SEC & footnote depth__
buckets h=190
- @f1 ![bookkeeper] FAR
  - @f2 Basic 10% revenue, profit, // and asset segment thresholds
- @b1 ![dashboard-inspector] BAR
  - @b2 Tests __@b3* CODM expense disclosures__, // single-segment filers, and __@b4* Item 303 MD&A__
```

You already know how to run the three 10% tests and the 75% revenue check to pick reportable segments. [ti1] On BAR, the exam moves straight past those thresholds into what public companies actually disclose in their footnotes and annual 10-K filings. [one] Three rules stand out: [a1] [a1a] expanded ASC 280 segment expense disclosures reviewed by the chief operating decision maker, or {CODM|C O D M}; [a2] [a2a] enterprise-wide major-customer grouping rules; [a3] and [a3a] SEC Regulation S-K Item 303 MD&A alongside Inline {XBRL|X B R L}. [far] In FAR, [f1] [f2] you mostly count which segments hit 10%. [b1] In [ti2] BAR, [b2] you build the [b3] segment expense footnote, reconcile to consolidated income, and distinguish [b4] modern SEC MD&A from outdated tables. [title] In this video, we'll unpack [seg] significant segment expenses and other segment items, run [cust] the 10% major-customer test, walk [mda] the three pillars of SEC Item 303 MD&A, and verify [xbrl] how Inline XBRL works.

## Significant segment expenses (seg)

```screen
# Disclose __@ti1 significant expenses__ given to the CODM
[left 48]
doc Polar Cloud segment note ;; Given to CODM
- @s1 Segment revenue | $3,000,000
- @s2 Significant expenses (COGS, hosting) | ($1,900,000)
- @s3 (hl@s3a) Other segment items (plugged) | ($300,000)
- @s4 Segment operating profit | $800,000
[right]
eq @e1 $3.0M - $1.9M - $0.8M | @e2 = ((@oth $300k))
cap @c1 Other segment items + qualitative description
note @corp Corporate overhead ($150,000) ;; NOT sent to CODM by segment: stays in __@corp2* consolidated reconciliation__
--- @rules
# Four expanded ASC 280 rules you need cold
list ticks
- (v@r1) __@r1a* Interim AND annual:__ required in both 10-Q and 10-K filings
- (v@r2) __@r2a* CODM identity:__ disclose the CODM's __@r2b* title and position__
- (v@r3) __@r3a* Multiple profit measures:__ allowed, if at least one is __@r3b* most consistent with GAAP__
- (v@r4) __@r4a* Single-segment filers:__ Grizzly (1 segment) is __@r4b=yellow* NOT exempt__!
```

Start with expanded segment disclosures under ASC 280. Investors used to see segment revenue and segment profit, with a black box in between. Now a public entity must disclose every [ti1] significant segment expense category that is regularly provided to the {CODM|C O D M} and included in segment profit or loss. Look at Polar Inc.'s Cloud segment: [s1] revenue is $3,000,000, [s2] significant expenses given to the {CODM|C O D M} total $1,900,000, [s4] and segment profit is $800,000. [e1] Subtract significant expenses and segment profit from revenue: [e2] [oth] $300,000 is the remaining gap. [s3] [s3a] Polar must disclose that $300,000 as [c1] "other segment items" and write a qualitative description of what's inside it, like depreciation or small marketing costs. [corp] What about $150,000 of unallocated corporate overhead? Since it's not included in segment profit, it stays out of Cloud's table and appears in the [corp2] consolidated reconciliation. [rules] Memorize four quick rules around this expansion: [r1] [r1a] these disclosures apply in both annual 10-Ks and interim 10-Qs; [r2] [r2a] disclose the {CODM|C O D M}'s [r2b] title and position and how they use the profit measure; [r3] [r3a] if the {CODM|C O D M} reviews multiple profit measures, the company may report more than one as long as at least one is [r3b] most consistent with GAAP; [r4] and [r4a] single-segment public companies like Grizzly Industries are [r4b] not exempt, they must provide all of these disclosures too!

## The 10% major-customer test (cust)

```screen
# The __@ti1 10% major-customer__ test (Polar Inc.)
svg h=420
<path class="gr" d="M260 320H1500" />
<path d="M260 155H1500" stroke="var(--green)" stroke-width="2" stroke-dasharray="10 8" fill="none" />
<text x="0" y="164" class="ax" fill="var(--green)" font-weight="500">10% ($5M)</text>
<g data-at="c1"><column x="340" y="138" width="220" height="182" class="green" /><text x="450" y="122" text-anchor="middle" font-weight="500">$5.5M</text><text x="450" y="362" text-anchor="middle" class="sm">Kodiak + Sloth<tspan x="450" dy="38">(common control)</tspan></text></g>
<g data-at="c2"><column x="750" y="122" width="220" height="198" class="green" /><text x="860" y="106" text-anchor="middle" font-weight="500">$6.0M</text><text x="860" y="362" text-anchor="middle" class="sm">Federal gov.<tspan x="860" dy="38">(all agencies)</tspan></text></g>
<g data-at="c3"><column x="1160" y="172" width="220" height="148" class="gray" /><text x="1270" y="232" text-anchor="middle" font-weight="500">$4.5M</text><text x="1270" y="362" text-anchor="middle" class="sm">State gov.<tspan x="1270" dy="38">(9% of sales)</tspan></text></g>
text @tot Disclose __@tot2* $11.5M total__ from two major customers; __@tot3* no need to disclose names__!
--- @agg
# Two grouping rules that flip the __@ti2 10% cutoff__
buckets h=190
- @g1 ![puzzles] __@g1a* Common control = 1 customer__
  - @g2 Kodiak ($3.2M) + Sloth ($2.3M) // share one parent company
  - @g3 Combined __@g3a* $5.5M (11%)__ // crosses 10% threshold!
- @g4 ![statehouse] __@g4a* Each gov. level = 1 customer__
  - @g5 All federal agencies combine // ($6.0M = __@g5a* 12%__, disclose)
  - @g6 State government is separate // ($4.5M = 9%, exclude)
```

Next, remember that ASC 280 requires enterprise-wide disclosures even for single-segment companies: revenue by product or service, geographic revenue and long-lived assets, and [ti1] major customers representing 10% or more of consolidated revenue. Watch Polar Inc., with $50,000,000 of consolidated revenue, so the 10% cutoff is $5,000,000. [c1] First, Kodiak and Sloth combined bring in $5.5 million, clearing 10%. [c2] Second, all federal agencies together total $6.0 million, also clearing 10%. [c3] Third, state government sales of $4.5 million stay below 10%. [tot] Polar discloses [tot2] $11.5 million across two major customers plus which segment earned the revenue. [tot3] And remember the exam trap: ASC 280 never requires naming the customer! [agg] Now check [ti2] the two grouping rules behind those bars. [g1] [g1a] Entities known to be under common control count as one customer: [g2] neither Kodiak at $3.2 million nor Sloth at $2.3 million hits 10% alone, [g3] yet together their [g3a] $5.5 million clears 10%. [g4] [g4a] Likewise, each level of government counts as one customer: [g5] federal agencies combine to [g5a] 12%, [g6] while state government stands separately at 9% and stays out.

## SEC MD&A under Regulation S-K Item 303 (mda)

```screen
# Modern SEC __@ti1 Item 303 MD&A__ rests on three pillars
cards h=190
- @p1 ![coins] __@p1+0.2* Liquidity & capital__ ;; Cash needs, debt capacity, // and __@p1a* off-balance-sheet items__
- @p2 ![trend] __@p2+0.2* Results of operations__ ;; Unusual events, known // trends, price vs. volume
- @p3 ![scale] __@p3+0.2* Critical estimates__ ;; High uncertainty where // changes __@p3a* materially move results__
--- @gone
# What modern Item 303 __@ti2 REMOVED__ (favorite exam trap!)
[left 40]
image checklist 1:1 w=450
[right]
list ticks
- (x@x1) __@x1a=yellow Separate off-balance-sheet section:__ // eliminated (fold Grizzly's loan guarantees // into __@x1b* liquidity & capital resources__)
- (x@x2) __@x2a=yellow Contractual obligations table:__ // eliminated as a standalone table
- (x@x3) __@x3a=yellow Item 301 five-year selected table:__ // eliminated from Form 10-K
note @gasb Contrast with GASB MD&A ;; SEC MD&A is __@gasb2* non-financial Reg S-K__; GASB MD&A is __@gasb3* Required Supplementary Info (RSI)__
```

Now turn from the footnotes to Management's Discussion and Analysis, or MD&A, in Form 10-K under [ti1] Regulation S-K Item 303. MD&A tells investors the story of the company "through the eyes of management," resting on three core pillars: [p1] liquidity and capital resources, covering cash sources, capital spending, and [p1a] material cash commitments; [p2] results of operations, explaining unusual items, known trends, and whether revenue moved from price or volume; [p3] and critical accounting estimates, explaining assumptions with high estimation uncertainty where a shift would [p3a] materially change financial results. [gone] Watch what modern SEC reforms [ti2] removed, because older study guides still trip candidates up! [x1] [x1a] There is no longer a separate off-balance-sheet arrangements section: Grizzly Industries now discusses its material loan guarantees right inside [x1b] liquidity and capital resources. [x2] [x2a] The standalone contractual obligations table is gone, [x3] and [x3a] Item 301's five-year selected financial data table is gone too. [gasb] Also keep SEC MD&A distinct from governmental accounting: SEC MD&A sits outside the audited statements under [gasb2] Regulation S-K, while governmental MD&A is [gasb3] Required Supplementary Information ahead of the basic statements.

## Inline XBRL tagging in SEC filings (xbrl)

```screen
# __@ti1 Inline XBRL (iXBRL)__ embeds machine tags inside HTML
buckets h=190
- @x1 ![laptop] __@x1a* One single document__
  - @x2 Human-readable HTML // and machine-readable tags
  - @x3 Uses the __@x3a* US GAAP (FASB) taxonomy__
  - @x4 Every tagged fact carries a // __@x4a* context__ (entity, period, units)
- @a1 ![audit] __@a1a* Audit scope trap__
  - @a2 Financial statements ARE audited
  - @a3 XBRL data tags are __@a3a=yellow* NOT covered__ // by the external audit opinion
  - @a4 Management remains responsible // for accurate tagging
```

Finish with [ti1] Inline XBRL, or {iXBRL|I X B R L}, which public companies use to file Form 10-K and Form 10-Q with the SEC. [x1] [x1a] Instead of filing separate human and computer files, Inline {XBRL|X B R L} embeds machine-readable data tags directly inside [x2] one HTML document that both investors and software can read. [x3] Filers map every number and footnote block to standard elements in the [x3a] US GAAP taxonomy maintained by FASB, creating a custom extension only when no standard tag fits. [x4] Every tagged fact carries a [x4a] context specifying the entity, reporting period or point-in-time date, and currency unit. [a1] [a1a] Watch the favorite exam question on assurance: [a2] while the underlying financial statements in Form 10-K are audited, [a3] the Inline XBRL tags themselves are [a3a] not covered by the independent auditor's opinion, [a4] though management is fully responsible for tagging accuracy.

## The whole thing on one screen (recap)

```screen
# Segment notes, major customers, MD&A, and XBRL
recap
- @r1 :list: Significant expenses | Disclose segment expenses regularly shown to __@r1a* CODM__
- @r2 :file-text: Other items | Residual segment items + __@r2a* qualitative description__
- @r3 :layers: Single-segment | Must report all expanded ASC 280 items (__@r3a* not exempt__)
- @r4 :users: Major customers | Group __@r4a* common control__ & gov. level; no names needed
- @r5 :book-open: Item 303 MD&A | Liquidity, operations, estimates (__@r5a* no standalone OBS table__)
- @r6 :code: Inline XBRL | FASB tags embedded in HTML; __@r6a* outside audit opinion__
```

Here's the public-company reporting checklist. [r1] Disclose significant segment expenses regularly reviewed by the [r1a] CODM in both interim and annual reports, along with the CODM's title and position. [r2] Report "other segment items" with a [r2a] qualitative description, and keep unallocated corporate overhead in the consolidated reconciliation. [r3] Single-segment public filers are [r3a] not exempt. [r4] For 10% major customers, combine entities under [r4a] common control and combine agencies within each government level, without needing to disclose names. [r5] Focus Item 303 MD&A on liquidity, operations, and critical estimates, remembering [r5a] standalone off-balance-sheet and contractual obligation tables are gone. [r6] And Inline XBRL embeds FASB taxonomy tags right inside HTML, [r6a] outside the auditor's opinion.

## Where to go next (outro)

Knowing how the SEC and ASC 280 turn internal management numbers into public filings makes Unit 12 questions fast and predictable. [links] The full Public Company Reporting Topics chapter is free on cpabear.com, with practice questions on segment expenses, major customers, MD&A, and XBRL. [next] Next, we finish Area Two with a complete worked walk through a defined benefit pension plan's own financial statements under ASC 960. [date] See you there.
