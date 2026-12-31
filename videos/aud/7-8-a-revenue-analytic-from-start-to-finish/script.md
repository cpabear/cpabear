---
number: 7.8
title: A revenue analytic // from start to finish
subtitle: Plan it, get the data, run it, and follow up what stands out
bear: idea
voice: Rob
spoken: shine
strip: Plan | Prepare | Validate | Perform | Evaluate
links: Audit Data Analytics: the chapter, practice questions, and simulations
---

## One analytic across every single sale (hook)

```screen
# An ADA tests __@ti1 the entire population__
[left 38]
image dashboard-inspector 1:1 w=490
[right]
big @ad Audit data analytics (ADAs)
list plain
- @a1 Analyze __@a1b* 100% of transactions__ // instead of a small sample
- @a2 Spot __@a2b patterns and anomalies__ // across every invoice
- @a3 Focus audit effort on // __@a3b* what stands out__
--- @five
# The AICPA ADA process has __@ti2 five steps__
table Step | What the team decides
- @s1 1. __@s1b Plan__ | Objective, population, technique, notable items
- @s2 2. __@s2b Access and prepare__ | Extract, clean, and format the data
- @s3 3. __@s3b* Relevance and reliability__ | Prove data complete and accurate first
- @s4 4. __@s4b Perform__ | Run the analytic on the full file
- @s5 5. __@s5b Evaluate and conclude__ | Investigate flags and judge the population
--- @grz
# Meet __@ti3 Grizzly Manufacturing Inc.__ in Year 2
[left 38]
image factory 1:1 w=480
[right]
big Year 2 revenue: __@g1 $48 million__
list plain
- @g2 __@g2b 32,000__ sales transactions // across the year
- @g3 Tolerable misstatement: // __@g3b* $500,000__
- @g4 High risk: year-end // __@g4b* occurrence and cutoff__
```

For decades, auditors tested small samples because checking every sale was impossible. [ad] [ti1] Audit data analytics, or {ADAs|A D As}, change that: [a1] we analyze [a1b] 100% of transactions, [a2] spot [a2b] patterns and anomalies, [a3] and aim testing straight at [a3b] what stands out. [five] Still, an {ADA|A D A} only becomes audit evidence when you follow the American Institute of CPAs, or AICPA, [ti2] five-step process in order: [s1] [s1b] plan it, [s2] [s2b] access and prepare, [s3] test [s3b] relevance and reliability first, [s4] [s4b] perform it, [s5] and [s5b] evaluate and conclude. [grz] We will run all five steps on [ti3] Grizzly Manufacturing Inc. in Year 2: [g1] $48 million of revenue [g2] across [g2b] 32,000 sales, [g3] [g3b] $500,000 tolerable misstatement, [g4] and high year-end [g4b] occurrence and cutoff risk. [title] Next, we walk through [plan] planning, [prep] preparing the data, [rel] validating reliability, [run] full-population matching, [follow] notable items versus the rest, [finish] and closing the file.

## Step 1: plan, describe, and diagnose (plan)

```screen
strip 1
strip done 1 @p1 Plan
# Never start with data: __@ti1 plan first__
[left 38]
image exhibits 1:1 w=480
[right]
list numbers
- @p1 __@p1b* Objective__ ;; Test occurrence and cutoff of Year 2 revenue
- @p2 __@p2b Population__ ;; All 32,000 Year 2 sales invoices ($48 million)
text @p0 Pulling tables before setting an objective // yields __@p0b=yellow noise, not evidence__
--- @p3
# Choose the __@ti2 technique and notable items__ up front
[left 38]
image checklist 1:1 w=480
[right]
list plain
- @p3a __@p3b Technique__ ;; Monthly trend plus invoice-to-shipment match
- @p4a __@p4b* Notable items__ ;; Missing ship dates or Year 3 shipments
- @p5a __@p5b Discipline__ ;; Set clear rules before looking at results
--- @typ
# Four types of ADAs, and __@ti6 where we start__
table ADA type | Question it answers
- @ty1 __@ty1b Descriptive__ | What happened? (Monthly revenue totals)
- @ty2 __@ty2b Diagnostic__ | Why did it happen? (Drill into December)
- @ty3 Predictive | What might happen next? (Forecasts)
- @ty4 Prescriptive | What action should we take?
text @ty5 Risk assessment starts with __@ty5b* descriptive and diagnostic__ views
--- @mon
# Descriptive view: December is __@ti3=yellow 35% above average__
columns h=340 $M
- @m1 gray Jan | 3.8
- @m2 gray Feb | 3.7
- @m3 gray Mar | 3.9
- @m4 gray Apr | 3.8
- @m5 gray May | 4.0
- @m6 gray Jun | 3.9
- @m7 gray Jul | 3.8
- @m8 gray Aug | 3.9
- @m9 gray Sep | 4.0
- @m10 gray Oct | 3.9
- @m11 gray Nov | 3.9
- @m12 green Dec | 5.4
text @ma Monthly average: __@mab $4.0 million__ // December: __@mac=yellow* $5.4 million__ (+$1.4 million)
--- @d1
# Diagnostic drill-down: __@ti4 the December spike__
[left 38]
image channel-stuffing-crates 1:1 w=480
[right]
big @d1a +$1.4 million above average
list plain
- @d1b 60% (__@d1c $840,000__) came from // 5 large last-week orders
- @d1d Points straight to year-end // __@d1e* cutoff risk__
- @d1f Could be real demand, or // __@d1g=yellow early Year 3 sales__
--- @d2
# Diagnostic drill-down: __@ti5 customer concentration__
[left 38]
image invoice 1:1 w=480
[right]
big @d2a Kodiak Builders Inc.: 22% of sales
list plain
- @d2b __@d2c $10.56 million__ of revenue // comes from a single customer
- @d2d Raises __@d2e* valuation (collectibility)__ // risk on year-end receivables
- @d2f Diagnostic views ask __@d2g why__, // guiding deeper audit tests
```

Step 1 is where analytics fail most often: [ti1] plan before pulling a single table. [p1] State the [p1b] objective: testing occurrence and cutoff of Year 2 revenue. [p2] Define the [p2b] population: all 32,000 Year 2 sales invoices totaling $48 million. [p0] Exploring raw tables without an objective produces [p0b] noise, not evidence. [p3] Next, lock in the [ti2] technique and notable items. [p3a] Our [p3b] technique pairs monthly trends with full-population invoice-to-shipment matching. [p4a] We define [p4b] notable items up front: Year 2 invoices with no shipment, or shipped in Year 3, [p5a] enforcing [p5b] audit discipline before viewing results. [typ] Notice the four types of {ADAs|A D As} and [ti6] where auditors usually start. [ty1] [ty1b] Descriptive analytics ask what happened. [ty2] [ty2b] Diagnostic analytics ask why. [ty3] Predictive analytics forecast outcomes, [ty4] and prescriptive analytics recommend actions. [ty5] Risk assessment starts with [ty5b] descriptive and diagnostic views. [mon] First, a descriptive analytic shows what happened across all 12 months. [m1] [m2] [m3] [m4] [m5] [m6] [m7] [m8] [m9] [m10] [m11] January through November hug [ma] [mab] the $4 million monthly average. [m12] Then December jumps to [mac] $5.4 million, [ti3] 35% above average, up $1.4 million. [d1] A diagnostic drill-down asks why [ti4] December spiked [d1a] $1.4 million above average. [d1b] Sixty percent, or [d1c] $840,000, came from five huge last-week orders, [d1d] pointing straight to [d1e] cutoff risk: [d1f] real holiday demand or [d1g] early Year 3 sales. [d2] Another drill-down spots [ti5] customer concentration: [d2a] Kodiak Builders Inc. represents 22% of sales, [d2b] or [d2c] $10.56 million from one buyer, [d2d] raising [d2e] collectibility and valuation risk on year-end receivables. [d2f] Diagnostic views ask [d2g] why and guide deeper tests.

## Step 2: request, extract, and clean the data (prep)

```screen
strip 2
strip done 2 @r1 ETL
# A clean analytic starts with __@ti1 a specific request__
doc Data extraction request ;; Grizzly Manufacturing Inc., ERP
- @r1 Tables | Sales orders, invoices, and __@r1b shipments__
- @r2 Join key | __@r2b Order number__ across all three tables
- @r5 Dictionary | Field names, __@r5b data types__, and format
--- @per
# Two details that __@ti5 protect the test__
[left 38]
image sorter 1:1 w=470
[right]
list numbers
- @r3 __@r3b* Period overlap__ ;; Year 2 invoices, plus shipments // through __@r3c January, Year 3__
- @r4 __@r4b* Control totals__ ;; ERP record counts and // dollar totals for reconciliation
--- @etl
# Extract, transform, and __@ti2 reconcile to the ERP__
table ETL check | Rows | Dollars
- @e1 Raw invoice extract | __@e1b 32,014__ | $48,021,000
- @e2 Remove export script copies | __@e2b=yellow -14__ | -$21,000
- @e3 (total) Clean invoice file | __@e3b 32,000__ | ((@e3c $48,000,000))
- @e4 ERP control total | 32,000 | $48,000,000
small @e1 ETL: extract, transform, and load; ERP: enterprise resource planning
--- @fmt
# Format dates before __@ti3 comparing timelines__
[left 38]
image calendar 1:1 w=470
[right]
big @fm0 Text strings break date math
list plain
- @fm1 ERP exports often store dates // as __@fm1b=yellow plain text__
- @fm2 Convert invoice and ship dates into // __@fm2b* real date fields__
- @fm3 Required before software can test // __@fm3b cutoff against Dec 31__
--- @key
# Why cleaning must __@ti4=yellow never drop rows silently__
[left 38]
image logbook 1:1 w=470
[right]
list
- (x@k1) @k1 Dropping 14 rows without checking // hides __@k1b=yellow real duplicate billings__
- (v@k2) @k2 Verify against ERP: copies came // only from __@k2b the export script__
- (v@k3) @k3 Document every step and prove // __@k3b* totals still reconcile__
```

Step 2 accesses and prepares the data. [r1] We send Grizzly Manufacturing Inc. [ti1] a specific request for three enterprise resource planning, or ERP, tables: sales orders, invoices, and [r1b] shipments. [r2] All three join on [r2b] order number, [r5] backed by a data dictionary listing [r5b] data types. [per] Two extra details [ti5] protect the test. [r3] First, [r3b] period overlap: request Year 2 invoices, plus shipments into [r3c] January, Year 3 so late shipments appear. [r4] Second, require ERP [r4b] control totals for counts and dollars. [etl] Next comes extract, transform, and load, or ETL, to [ti2] reconcile to the ERP. [e1] The raw extract arrives with [e1b] 32,014 rows totaling $48,021,000, versus [e4] ERP totals of 32,000 rows and $48 million. [e2] Removing [e2b] 14 duplicate export copies worth $21,000 [e3] reconciles our clean file: [e3b] 32,000 rows and [e3c] $48,000,000. [fmt] We also [ti3] format dates cleanly. [fm0] Text strings break date math: [fm1] ERP exports often store dates as [fm1b] plain text, [fm2] so we convert them to [fm2b] real date fields [fm3] before testing [fm3b] December 31 cutoff. [key] Never [ti4] drop rows silently: [k1] deleting rows blindly can erase [k1b] real duplicate billings. [k2] We verified against the ERP that these 14 came from [k2b] the export script, [k3] documented every step, and proved [k3b] totals still reconcile.

## Step 3: validate reliability before running (rel)

```screen
strip 3
strip done 3 @v1 Validated
# Exam order trap: __@ti1 validate before you run__
[left 38]
image shipping-log 1:1 w=480
[right]
big @v1 Step 3 before Step 4
list plain
- @v1a Test __@v1b* relevance and reliability__ // before running the ADA
- @v1c Never run the query first // and check the data later
- @v1d Untested data produces // __@v1e=yellow unusable audit evidence__
--- @chk
# Three checks that __@ti2 prove data reliability__
[left 38]
image ledger 1:1 w=470
[right]
list numbers
- @v2 Agree invoice totals directly // to the __@v2b* general ledger__
- @v3 Test __@v3b* warehouse controls__ // and ITGCs over shipping data
- @v4 Confirm files could not be // __@v4b=yellow altered__ after extraction
small @v3 ITGCs: IT general controls
--- @vch
# Why shipping records give __@ti3 strong evidence__
[left 38]
image delivery-truck 1:1 w=480
[right]
big @w1 Independent of billing
list plain
- @w1a Created on the __@w1b loading dock__ // when goods leave the warehouse
- @w1c Vouch a sample to signed // __@w1d* carrier bills of lading__
- @w1e Harder to manipulate than // internal accounting entries
--- @fail
# What happens when a team __@ti4=yellow skips Step 3__
[left 38]
image open-dock 1:1 w=480
[right]
big @w2 Bad inputs ruin the ADA
list
- (x@w2a) @w2a Running a query on untested exports // wastes audit effort
- (x@w2b) @w2b Missing rows or weak ITGCs // __@w2c=yellow undermine every flag__
- (v@w2d) @w2d Proven reliability turns an ADA into // __@w2e* persuasive evidence__
```

Watch this exam order trap: [v1] Step 3 comes before Step 4. [ti1] Validate before you run. [v1a] Prove [v1b] relevance and reliability before running the {ADA|A D A}, [v1c] never after. [v1d] Untested files yield [v1e] unusable evidence. [chk] So we run [ti2] three reliability checks. [v2] First, tie prepared invoices directly to the [v2b] general ledger so no sales are missing. [v3] Second, test [v3b] warehouse controls and IT general controls, or {ITGCs|I T G Cs}, over shipping records. [v4] Third, confirm extracted files could not be [v4b] altered in transit. [vch] Why are shipping records [ti3] strong evidence? [w1] They are independent of billing, [w1a] created on the [w1b] loading dock when goods ship. [w1c] Vouching a sample to signed [w1d] carrier bills of lading [w1e] makes fabrication far harder than altering billing records. [fail] What if a team [ti4] skips Step 3? [w2] Bad inputs ruin the {ADA|A D A}: [w2a] running queries on untested exports wastes time, [w2b] and missing records or weak {ITGCs|I T G Cs} [w2c] undermine every flag. [w2d] Proven reliability makes an {ADA|A D A} [w2e] persuasive evidence.

## Step 4: perform the full-population analytic (run)

```screen
strip 4
strip done 4 @q1 32,000 matched
# Matching order numbers alone __@ti1=yellow misses cutoff__
code Full-population ADA logic
- @q1 JOIN Year 2 invoices TO shipments ON order_number
- @q2 CHECK 1: shipment missing? (Occurrence risk)
- @q3 (hl@q3b) CHECK 2: ship_date > Dec 31, Year 2? (Cutoff risk)
text @q4 Without Check 2, a December invoice shipped in January // __@q4b=yellow* still matches__
--- @res
# Results across all __@ti2 32,000 Year 2 sales__
table ADA match result | Invoices | Revenue | Status
- @rs1 Shipped by Dec 31, Year 2 | __@rs1a 31,888__ | __@rs1b $46,700,000__ | Not flagged
- @rs2 Shipped Jan 2 to 5, Year 3 | __@rs2b=yellow* 112__ | __@rs2c=yellow* $1,300,000__ | Cutoff flag
- @rs3 (total) Total Year 2 invoices | 32,000 | $48,000,000 | 100% tested
text @rs4 Every invoice matched a shipment, yet // __@rs4b=yellow* 112 crossed year-end__
--- @two
# What happened to the __@ti3 five large orders__?
timeline -2..9.4 pad=0
- @t0 year gray -2..4.5 Dec, Year 2
- @t1 year gray 4.5..9.4 Jan, Year 3
- @t2 2.2 w=350 __@t2b Dec 28 to 30__ ;; 5 large orders ($840K) shipped
- @t3 4.5 ^ w=220 Year-end
- @t4 7.0 w=360 __@t4b=yellow Jan 2 to 5__ ;; 112 sales ($1.3M) shipped
text @t5 The 5 large orders were __@t5b* real Year 2 sales__; // the 112 orders were __@t5c=yellow* early__
--- @vfy
# Confirm every flag with __@ti4 external evidence__
[left 38]
image packages 1:1 w=480
[right]
big @vf0 An ADA flag is a starting point
list plain
- @vf1 Trace both groups to signed // __@vf1b* carrier bills of lading__
- @vf2 5 large orders: picked up // __@vf2b Dec 28 to 30, Year 2__
- @vf3 112 flagged orders: picked up // __@vf3b=yellow Jan 2 to 5, Year 3__
```

Step 4 performs the full-population {ADA|A D A}. [q1] Watch the design trap: joining Year 2 invoices to shipments on order number alone [q2] tests missing shipments for occurrence, [q4] yet a December invoice shipped in January [q4b] still matches on order number, so [ti1] matching order numbers alone misses cutoff. [q3] Check 2 compares each ship date against [q3b] December 31, Year 2, flagging every late shipment. [res] Look at the {ADA|A D A} results across [ti2] all 32,000 Year 2 sales. [rs1] Exactly [rs1a] 31,888 invoices totaling [rs1b] $46.7 million shipped on or before December 31. [rs2] Another [rs2b] 112 December invoices worth [rs2c] $1.3 million did not ship until January 2 to 5, Year 3. [rs3] All 32,000 matched a shipment, [rs4] yet [rs4b] 112 crossed year-end. [two] What happened to [ti3] the five huge last-week orders worth $840,000? [t0] [t1] [t3] On the timeline, [t2] all five shipped [t2b] December 28 to 30, [t5] making them [t5b] legitimate Year 2 sales, [t4] while the 112 flagged orders left on [t4b] January 2 to 5, [t5c] booked too early. [vfy] Remember, [vf0] an {ADA|A D A} flag is only a starting point: confirm it with [ti4] external evidence. [vf1] Tracing both groups to signed [vf1b] carrier bills of lading proves [vf2] those five orders left [vf2b] December 28 to 30, [vf3] while 112 left in [vf3b] early January, Year 3.

## Notable items vs. the rest of the population (follow)

```screen
# Every flagged item is __@ti1 one of three things__
cards h=220
- @c1 ![channel-stuffing-crates] __@c1b=yellow* Misstatement__ ;; 112 sales ($1.3M) // shipped in Year 3
- @c2 ![delivery-truck] __@c2b Legitimate__ ;; 5 large orders ($840K) // shipped before Dec 31
- @c3 ![magnifier] __@c3b Data problem__ ;; Always check before // calling anything wrong
--- @nop
# Full-population ADA: __@ti2=yellow do not project__
[left 38]
image invoice 1:1 w=470
[right]
big @n0 112 flagged sales: $1.3 million
list
- (x@n1) @n1 Projection is for // __@n1b=yellow audit samples__
- (v@n2) @n2 We tested __@n2b* 100% of sales__, // so 112 is the full count
- (v@n3) @n3 Exact cutoff misstatement: // __@n3b* $1.3 million__
--- @oth
# Never ignore the __@ti3 31,888 non-flagged sales__
[left 38]
image magnifier 1:1 w=470
[right]
big @o0 PCAOB and GAAS discipline
list plain
- @o1 $46.7 million had no flag, // yet still needs __@o1b* audit judgment__
- @o2 Matched orders can still hide // __@o2b=yellow wrong prices or side letters__
- @o3 Forged shipping docs can slip // past an automated match
--- @rev
# What one match __@ti4=yellow cannot catch by itself__
buckets h=190
- @fk1 ![invoice] Invoices to shipments
  - @fk1a Tests __@fk1b occurrence and cutoff__
  - @fk1c Catches fake or early sales
- @fk2 ![warehouse] Shipments to invoices
  - @fk2a Tests __@fk2b completeness__
  - @fk2c Catches unbilled shipments
text @fk3 __@fk3b=yellow* Zero exceptions__ never proves zero misstatement by itself
```

Step 5 sorts [ti1] every notable item into one of three buckets: [c1] a confirmed [c1b] misstatement, like our 112 early sales totaling $1.3 million; [c2] an unusual but [c2b] legitimate sale, like the five large orders for $840,000; [c3] or a [c3b] data problem, like an export glitch that needs fixing before you conclude. [nop] Watch two exam rules comparing flags with the rest of the population. [n0] First, [ti2] do not project the $1.3 million misstatement. [n1] Projection belongs to [n1b] audit samples. [n2] This {ADA|A D A} tested [n2b] 100% of invoices, [n3] so the exact cutoff misstatement is [n3b] $1.3 million. [oth] Second, [ti3] never ignore the 31,888 non-flagged sales worth $46.7 million. [o0] Under PCAOB standards and GAAS, [o1] they still require [o1b] audit judgment on whether material misstatement could hide inside them. [o2] Matched orders can still mask [o2b] wrong prices or undisclosed side letters, [o3] and forged shipping records can slip past automated checks. [rev] Think too about [ti4] what one match direction cannot catch. [fk1] Matching invoices to shipments [fk1a] tests [fk1b] occurrence and cutoff, [fk1c] catching fake or early sales. [fk2] Reversing from shipments to invoices [fk2a] tests [fk2b] completeness, [fk2c] catching unbilled goods. [fk3] Even [fk3b] zero exceptions never proves zero misstatement unless the design and data fit the risk.

## Step 5: adjust, escalate, and document (finish)

```screen
strip 5
strip done 5 @f1 $1.3M adjusted
# $1.3 million exceeds __@ti1 tolerable misstatement__
columns h=300 $K
- @f1 gray Tolerable misstatement | 500
- @f2 green Cutoff misstatement | 1300
text @f3 Exceeds our limit by __@f3b=yellow* $800,000__: // propose moving $1.3 million to Year 3
--- @adj
# Adjusting Year 2 revenue at __@ti2 Grizzly Manufacturing Inc.__
table Revenue summary | Amount
- @a1 Recorded Year 2 revenue | $48,000,000
- @a2 Less cutoff adjustment (112 sales) | __@a2b=yellow (1,300,000)__
- (total) @a3 Adjusted Year 2 revenue | ((@a3b $46,700,000))
text @a4 Related cost of sales and inventory // also move into __@a4b January, Year 3__
--- @je
# The proposed __@ti3 cutoff adjusting entry__
journal December 31, Year 2
- @j1 Dr Sales revenue | 1,300,000
- @j2 Cr Accounts receivable | 1,300,000
text @j3 Management books the entry, // deferring all __@j3b* 112 early sales__ to Year 3
--- @frd
# Follow-up 1: evaluate __@ti4=yellow fraud risk__
[left 38]
image fake-receipt 1:1 w=470
[right]
big @fr0 Why did 112 errors cluster at year-end?
list plain
- @fr1 Ask if early billing was accidental // or __@fr1b=yellow intentional__
- @fr2 Reassess __@fr2b* fraud risk__ if management // pushed sales to hit targets
- @fr3 Consider expanding testing to // other year-end accounts
--- @ctl
# Follow-up 2: evaluate __@ti5 control deficiencies__
[left 38]
image open-dock 1:1 w=470
[right]
big @ct0 Cutoff controls failed 112 times
list plain
- @ct1 Billing recorded December revenue // without __@ct1b verified ship dates__
- @ct2 Evaluate severity: __@ct2b* significant deficiency__ // or __@ct2c* material weakness__
- @ct3 Communicate findings to management // and those charged with governance
--- @val
# Follow-up 3: test __@ti6 customer collectibility__
[left 38]
image receipts 1:1 w=470
[right]
big @vl0 Kodiak Builders Inc.: 22% of revenue
list plain
- @vl1 __@vl1b $10.56 million__ concentrated in // one major buyer
- @vl2 Test year-end receivables for // __@vl2b* valuation and allowance__
- @vl3 Check subsequent cash receipts // collected in Year 3
--- @doc
# Close the file with __@ti7 complete workpapers__
[left 38]
image workpaper-review-notes 1:1 w=480
[right]
list numbers
- @d1 __@d1b Objective__ and assertions (occurrence, cutoff)
- @d2 __@d2b Data sources__, ETL steps, and reliability tests
- @d3 __@d3b Technique__, criteria, and notable-item results
- @d4 __@d4b* Conclusion__ on population and adjustment
```

Now finish Step 5. [f1] Compare the $1.3 million error against [ti1] $500,000 tolerable misstatement. [f2] [f3] It exceeds our limit by [f3b] $800,000, so it is clearly material and must be corrected. [adj] Look at [ti2] the revenue summary: [a1] recorded Year 2 revenue of $48,000,000 [a2] drops by [a2b] $1,300,000 [a3] to [a3b] $46,700,000, [a4] while related cost of sales and inventory move into [a4b] January, Year 3. [je] Here is [ti3] the adjusting entry: [j1] debit sales revenue for $1,300,000 [j2] and credit accounts receivable for $1,300,000. [j3] Management books the entry, deferring all [j3b] 112 early sales to Year 3. [frd] Never stop at the journal entry. First, evaluate [ti4] fraud risk. [fr0] Because 112 errors clustered right at year-end, [fr1] ask whether early billing was accidental or [fr1b] intentional, [fr2] reassess [fr2b] fraud risk if anyone pushed sales to hit targets, [fr3] and consider expanding tests to other accounts. [ctl] Second, evaluate [ti5] control deficiencies. [ct0] Cutoff controls failed 112 times [ct1] because billing booked revenue without [ct1b] verified ship dates. [ct2] Judge whether that breakdown is a [ct2b] significant deficiency or a [ct2c] material weakness, [ct3] and communicate it to management and governance. [val] Third, follow through on [ti6] customer collectibility. [vl0] Kodiak Builders Inc. represents 22% of revenue, [vl1] or [vl1b] $10.56 million: [vl2] test year-end receivables for [vl2b] valuation and credit allowance, [vl3] and trace subsequent Year 3 cash receipts. [doc] Finally, close the file with [ti7] complete workpapers recording [d1] the [d1b] objective and assertions, [d2] the [d2b] data sources, ETL steps, and reliability tests, [d3] the [d3b] technique and flag results, [d4] and our [d4b] final conclusion.

## The whole process on one screen (recap)

```screen
strip off
# Recap: __@ti1 a revenue ADA from start to finish__
recap
- @z1 :compass: 1. Plan | Define __@z1b* objective, population,__ and flags first
- @z2 :database: 2. Prepare (ETL) | Match ERP __@z2b* control totals__ after cleaning
- @z3 :shield-check: 3. Validate | Prove __@z3b* reliability__ before running
- @z4 :git-compare: 4. Perform | Match orders and __@z4b* compare ship dates__
- @z5 :search-check: 5. Evaluate | Do __@z5b* not project__; assess non-flagged items
- @z6 :file-pen: Follow up | Adjust errors; check __@z6b* fraud and controls__
```

Let's review [ti1] the entire revenue {ADA|A D A} on one screen. [z1] First, plan: define the [z1b] objective, population, and notable-item flags before pulling data. [z2] Second, prepare through ETL: reconcile to ERP [z2b] control totals after every cleaning step. [z3] Third, validate: prove [z3b] reliability before running the query. [z4] Fourth, perform: match orders and [z4b] compare ship dates for cutoff. [z5] Fifth, evaluate: do [z5b] not project a full-population test, and still assess non-flagged items. [z6] Finally, adjust material errors, evaluate [z6b] fraud risk and control deficiencies, and document every step.

## Where to go next (outro)

When you plan the question, validate the data, and inspect both the flags and what was not flagged, a revenue analytic turns raw tables into persuasive audit evidence. [links] The full Audit Data Analytics chapter, practice questions, and simulations are free on cpabear.com. [next] In the next video, we ask a question every modern auditor has to answer: can an auditor rely on what AI wrote? [date] See you there.
