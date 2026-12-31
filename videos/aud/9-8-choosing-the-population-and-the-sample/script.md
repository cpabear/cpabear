---
number: 9.8
title: Choosing the population // and the sample
subtitle: The right list, the right unit, and random, systematic, or haphazard
bear: chart
voice: Rob
spoken: shine
strip: Direction | Complete | Units | Selection
links: Audit Sampling Concepts: the chapter, practice questions, and a simulation
---

## Why the list matters before you pick item one (hook)

```screen
# A sample can only speak for __@ti1 the list it came from__
[left 38]
image sample-selection-jar 1:1 w=480
[right]
big Setting up a valid sample
list plain
- @rep Every item in the population // needs a __@rep2* chance to be picked__
- @lst Pick from the wrong list and // the __@lst2=yellow* best math cannot save you__
- @bia Pick with bias and the sample // stops __@bia2=yellow representing the whole__
--- @def
# What actually counts as __@ti4 audit sampling__?
[left 38]
image checklist 1:1 w=460
[right]
list
- (v@df1) @df1 Test __@df1b* less than 100%__ // of the population
- (v@df2) @df2 Pick items expected to be // __@df2b* representative__
- (v@df3) @df3 Project results to reach a // conclusion on __@df3b* the whole list__
--- @four
# Four decisions before you __@ti2 test a single item__
cards h=175
- @f1 ![customer-cards] __@f1b* Direction__ ;; Match list to // the assertion
- @f2 ![calculator-tape] __@f2b* Completeness__ ;; Prove the list // ties to the ledger
- @f3 ![invoice] __@f3b* Sampling unit__ ;; Define each item // and each error
- @f4 ![sample-selection-jar] __@f4b* Selection__ ;; Random, systematic, // or haphazard
--- @both
# Both U.S. rulebooks share __@ti3 these foundations__
[left 38]
image pcaob-board 1:1 w=460
[right]
list
- (v@ai) @ai __@ai2* AICPA GAAS__ (nonissuers) and // __@pc* PCAOB__ (issuers) allow statistical or nonstatistical
- (v@ev) @ev Both require a population that is // __@ev2* complete and appropriate__
small @ai AICPA GAAS: American Institute of CPAs // Generally Accepted Auditing Standards. // PCAOB: Public Company Accounting Oversight Board
```

A sample can only speak for [ti1] the list it came from, long before you calculate a sample size or open one invoice. [rep] Every item in the population needs a [rep2] chance to be picked. [lst] Draw from the wrong list and the [lst2] best math cannot save you. [bia] Pick with bias and the sample stops [bia2] representing the account. [def] Remember what actually counts as [ti4] audit sampling: [df1] testing [df1b] less than 100% of a population, [df2] choosing items expected to be [df2b] representative, [df3] and projecting results to conclude on [df3b] the whole population. [four] That starts with [ti2] four setup decisions. [f1] First, [f1b] direction: match the list to the assertion. [f2] Second, [f2b] completeness: tie the list to the ledger. [f3] Third, [f3b] the sampling unit and error rules. [f4] Fourth, [f4b] the selection method. [both] Both U.S. rulebooks rest on [ti3] these same foundations. [ai] Both [ai2] AICPA Generally Accepted Auditing Standards, or GAAS, and [pc] Public Company Accounting Oversight Board, or PCAOB, standards accept statistical or nonstatistical sampling. [ev] Both require a population that is [ev2] complete and appropriate. [title] In this video, we will [meet] meet one client's three populations, [dir] point each list the right way, [comp] prove a client listing is complete, [units] define units, large items, and missing papers, [methods] compare all five selection methods, and [stat] separate statistical from nonstatistical sampling.

## Meet Panda Hardware Inc. (meet)

```screen
# One Year 2 audit at __@ti1 Panda Hardware Inc.__
[left 38]
image hardware-shop 1:1 w=480
[right]
big Panda Hardware Inc.
list plain
- @biz Regional hardware chain audited // by __@firm Bear Partners LLP__
- @non Private nonissuer under // __@gaas* AICPA GAAS__
- @bal Year 2 receivables: __@bal2 3,200 accounts__ // totaling __@bal3 $4,800,000__
--- @tks
# Three tests to set up __@ti2 this week__
table tight Account or control | Assertion | Population size
- @t1 Receivables | __@t1b Existence__ | 3,200 accounts ($4,800,000)
- @t2 Accounts payable | __@t2b Completeness__ | 180 suppliers
- @t3 Daily cash review | __@t3b Operating effectiveness__ | 365 days in Year 2
```

Let's design samples for one Year 2 audit. [ti1] Panda Hardware Inc. is [biz] a regional hardware chain audited by [firm] Bear Partners. [non] It is a private nonissuer audited under [gaas] AICPA GAAS. [bal] Its Year 2 receivables total [bal2] 3,200 customer accounts worth [bal3] $4,800,000. [tks] Our team needs to set up [ti2] three tests this week. [t1] First, testing receivables for [t1b] existence across 3,200 balances. [t2] Second, testing payables for [t2b] completeness across 180 suppliers. [t3] Third, testing whether management reviewed daily cash receipts for [t3b] operating effectiveness across all 365 days of Year 2.

## Step 1: point the population the right way (dir)

```screen
strip 1
# Existence: start from __@ti1 the recorded list__
svg h=340
<text x="0" y="34" font-weight="500" hl="ex1*">Are Panda Hardware Inc.'s recorded receivables real?</text>
<picture name="customer-cards" x="340" y="275" width="240" height="200" data-at="ex2" />
<road y="180" from="500" to="1040" data-at="ex2" />
<picture name="shipping-log" x="1200" y="275" width="250" height="200" data-at="ex3" />
<text x="340" y="328" text-anchor="middle" data-at="ex2">Aged receivables list</text><text x="1200" y="328" text-anchor="middle" data-at="ex3">Shipping records / replies</text>
--- @cmpdir
strip 1
# Completeness: start __@ti4 outside the ledger__
svg h=340
<text x="0" y="34" font-weight="500" hl="cm1*">Was any Year 2 payable left out?</text>
<picture name="packages" x="340" y="275" width="240" height="200" data-at="cm2" />
<road y="180" from="500" to="1040" data-at="cm2" />
<picture name="ledger" x="1200" y="275" width="250" height="200" data-at="cm3" />
<text x="340" y="328" text-anchor="middle" data-at="cm2">Receiving / Jan Year 3 pay</text><text x="1200" y="328" text-anchor="middle" data-at="cm3">Year 2 payables ledger</text>
--- @paypop
strip 1
# Which list catches __@ti2=yellow unrecorded payables__?
table Candidate population | Tests Year 2 completeness?
- @p1 Year-end accounts payable listing | __@p1b=yellow No__: omitted bills are missing
- @p2 December Year 2 cash payments | __@p2b=yellow No__: already settled before year-end
- @p3 __@p3b* January and February Year 3 payments__ | __@p3c* Yes__: exposes unpaid Year 2 bills
--- @nsr
strip 1
# Doubling the wrong sample __@ti3=yellow fixes nothing__
[left 38]
image magnifier 1:1 w=470
[right]
big Nonsampling risk trap
list
- (x@n1) @n1 Vouching 80 recorded payables // instead of 40: __@n1b=yellow still misses omissions__
- (v@n2) @n2 Wrong list is __@n2b=yellow* nonsampling risk__
--- @snv
strip 1
# Sampling risk versus __@ti5 nonsampling risk__
table Risk type | Cause | How to reduce it
- @sv1 __@sv1b* Sampling risk__ | Testing less than 100% | __@sv1c* Larger sample__
- @sv2 __@sv2b=yellow* Nonsampling risk__ | Wrong list or missed error | __@sv2c* Planning and supervision__
```

Step one: point each population in the right direction. [ex1] To test whether Panda's receivables exist, start from [ti1] the recorded list. [ex2] Sample from the aged receivables listing [ex3] and vouch backward to shipping records or customer confirmations. [cmpdir] To test whether Year 2 payables are complete, flip it and start [ti4] outside the ledger. [cm1] Ask whether any Year 2 bill was left out. [cm2] Sample from receiving reports or payments made after year-end [cm3] and trace forward into the Year 2 payables ledger. [paypop] Check which candidate list catches [ti2] unrecorded payables. [p1] The year-end payables listing fails because [p1b] omitted bills are not on it. [p2] December Year 2 cash payments fail because [p2b] those obligations were settled before December 31. [p3] The right list is [p3b] January and February Year 3 payments, [p3c] because paying a vendor in January reveals a Year 2 bill never recorded. [nsr] Watch this classic trap: [ti3] doubling the wrong sample fixes nothing. [n1] Vouching 80 recorded payables instead of 40 [n1b] still misses every omission. [n2] Choosing a population that cannot detect the problem is [n2b] nonsampling risk. [snv] Keep sampling risk separate from [ti5] nonsampling risk. [sv1] [sv1b] Sampling risk comes from testing less than 100%, lowered by a [sv1c] larger sample. [sv2] [sv2b] Nonsampling risk comes from picking the wrong list or missing an error, lowered only by [sv2c] planning and supervision.

## Step 2: prove the population is complete (comp)

```screen
strip 2
# Before picking item one, __@ti1 verify the client's list__
[left 38]
image calculator-tape 1:1 w=470
[right]
big Entity-produced listing
list plain
- @c1 Panda Hardware Inc.'s staff // prepared the __@c1b 3,200-account list__
- @c2 Standards require evidence the list // is __@c2b* complete__ before sampling
- @c3 Missing one branch office leaves // that branch __@c3b=yellow* untested__
--- @goodc
strip 2
# How you prove completeness __@ti2 before selecting items__
[left 52]
doc Aged receivables summary ;; Panda Hardware Inc.
- @g1 Foot all 3,200 balances | __@g1b $4,800,000__
- @g2 General ledger control total | __@g2b $4,800,000__
- (hl@g3) Difference | __@g3b* $0__
[right]
big Required first step
text @g4 Footing and agreeing to the // __@g4b* general ledger__ proves the list is complete
--- @badc
strip 2
# Three tempting steps that __@ti3=yellow do not prove it__
table Action before selecting sample | Why it fails
- @h2 Written management representation | __@h2b=yellow Inquiry is not evidence__
- @h3 Remove balances under $500 | __@h3b=yellow Makes the population incomplete__
- @h4 Stratify the listing by size | __@h4b=yellow Aids efficiency__, not completeness
```

Step two: before selecting item one, [ti1] verify the client's list. [c1] Panda's accounting staff prepared the [c1b] 3,200-account receivables listing. [c2] Whenever you sample from information the entity produced, standards require evidence it is [c2b] complete before sampling. [c3] If the file dropped one branch office, that whole branch stays [c3b] untested. [goodc] Here is how you prove completeness [ti2] before selecting items. [g1] Foot all 3,200 balances to [g1b] $4,800,000, [g2] and agree that total to the [g2b] $4,800,000 general ledger control account, [g3] confirming [g3b] zero difference. [g4] Tying the schedule to the [g4b] general ledger gives the required evidence. [badc] Watch three traps that [ti3] do not prove completeness. [h2] A written representation from management? [h2b] Inquiry never replaces audit evidence. [h3] Dropping balances under $500? [h3b] Removing items makes the population incomplete. [h4] Stratifying by dollar size? [h4b] Stratification improves efficiency, not completeness.

## Step 3: units, large items, and voids (units)

```screen
strip 3
# Define the __@ti1* sampling unit__ before testing
table Audit test | Sampling unit
- @u1 Receivables confirmation | __@u1b Customer balance__ or invoice
- @u2 Daily cash review control | __@u2b One day's reconciliation__
- @u3 Monetary unit (PPS) sampling | __@u3b* One single dollar__
small @u3 PPS: probability-proportional-to-size sampling
--- @spec
strip 3
# Testing big items first is __@ti2=yellow not audit sampling__
stack max=4800000 Panda Hardware Inc. receivables: $4,800,000
- @sp1 gray 1600000 __@sp1b $1,600,000__ ;; 10 big items (100% tested)
- @sp2 green 3200000 __@sp2b $3,200,000__ ;; 3,190 accounts (80 sampled)
text @sp3 Big 10 count __@sp3b* as found only__; // the 80 project __@sp4* only to $3,200,000__
--- @ada
strip 3
# Scanning all entries for weekend posts __@ti5 is not sampling__
[left 38]
image ai-schedule-magnifier 1:1 w=460
[right]
list
- (x@ad1) @ad1 Querying 100% of 40,000 entries // leaves __@ad1b zero sampling risk__
- (x@ad2) @ad2 Testing 120 weekend entries is // __@ad2b* selecting specific items__
- (v@ad3) @ad3 Results describe those 120 only: // __@ad3b=yellow* never project__ to the rest
--- @void
strip 3
# Untestable item 1: procedure __@ti3 does not apply__
[left 38]
image check 1:1 w=460
[right]
big Properly voided check
list
- (v@vd1) @vd1 Selected check in an approval test // was __@vd1b properly voided__
- (v@vd2) @vd2 Verify it was truly voided, // then pull a __@vd2b* replacement item__
--- @lost
strip 3
# Untestable item 2: __@ti6=yellow cannot perform the test__
[left 38]
image locked-files 1:1 w=460
[right]
big Lost shipping and cash records
list
- (x@ls1) @ls1 Flood destroyed support and // __@ls1b=yellow no alternative procedure works__
- (x@ls2) @ls2 Never replace or drop the item
- (!@ls3) @ls3 AICPA GAAS: count as a // __@ls3b=yellow* deviation or misstatement__ and check fraud risk
--- @mis
strip 3
# Objective decides whether a difference __@ti4 is a misstatement__
table Difference in receivables existence test | Misstatement?
- @m1 Payment mailed December 30, arrived January 3 | __@m1b No__ (timing)
- @m2 Payment posted to wrong customer | __@m2b No__ (total unchanged)
- @m3 Invoice billed for goods never shipped | __@m3b=yellow* Yes__ (overstates total)
--- @mpst
strip 3
# Even a non-misstatement __@ti7 still needs follow-up__
[left 38]
image moved-accounts 1:1 w=460
[right]
big Payment posted to wrong customer
list
- (v@mp1) @mp1 Total receivables stayed the same, // so __@mp1b not projected__ in existence test
- (!@mp2) @mp2 Still check for __@mp2b=yellow* lapping fraud__ // or control breakdown
- (v@mp3) @mp3 Check how misposting shifts // the __@mp3b* receivables aging__ and allowance
```

Step three: define your sampling unit, specific items, and error rules before testing starts. [ti1] The sampling unit is each individual item you select. [u1] For receivables, it is a [u1b] customer balance or single invoice. [u2] For daily cash controls, [u2b] one day's reconciliation. [u3] For probability-proportional-to-size, or PPS, sampling, [u3b] one single dollar. [spec] Next, separate specific items from sampling. [sp1] Testing all 10 balances over $100,000, totaling [sp1b] $1,600,000, is selecting specific items, [ti2] not sampling. [sp2] We then draw 80 balances from the remaining [sp2b] $3,200,000. [sp3] Errors in the big 10 count [sp3b] as found only; the 80 project [sp4] only to that $3,200,000 group. [ada] The same rule holds for data analytics: [ti5] scanning all entries for weekend posts is not sampling. [ad1] Querying 100% of 40,000 entries leaves [ad1b] zero sampling risk. [ad2] Testing the 120 weekend entries is [ad2b] selecting specific items, [ad3] so their results are [ad3b] never projected. [void] Now handle untestable items. First, when the procedure [ti3] does not apply: [vd1] you pick a [vd1b] properly voided check in an approval test. [vd2] Confirm it was validly voided and select a [vd2b] replacement item. [lost] Second, when you [ti6] cannot perform the test or any suitable alternative: [ls1] say a flood destroyed records and [ls1b] no alternative works. [ls2] Never drop or replace it. [ls3] Under AICPA GAAS, treat it as a [ls3b] deviation or misstatement, and consider fraud risk. [mis] Finally, the test's [ti4] objective defines a misstatement. [m1] Cash in transit is [m1b] timing. [m2] A payment posted to the wrong customer is [m2b] not an existence misstatement for total receivables. [m3] Billing goods never shipped is [m3b] a true misstatement. [mpst] Still, that misposting [ti7] needs follow-up. [mp1] Even though it is [mp1b] not projected in your existence test, [mp2] it can signal [mp2b] lapping fraud or weak cash controls, [mp3] and it distorts [mp3b] receivables aging used for the credit-loss allowance.

## Step 4: five ways to pick the sample (methods)

```screen
strip 4
# Five selection methods: __@ti1 which ones are statistical__?
table tight Method | Statistical?
- @mt1 __@mt1b* Random selection__ | Yes or nonstatistical
- @mt2 __@mt2b* Systematic__ (random start) | Yes, if no pattern
- @mt3 __@mt3b* Monetary unit (PPS)__ | Yes (every nth dollar)
- @mt4 __@mt4b* Haphazard selection__ | __@mt4c=yellow Nonstatistical only__
- @mt5 __@mt5b=yellow Block selection__ | __@mt5c=yellow Rarely valid alone__
--- @vis
strip 4
# Four methods picking from __@ti5 the same 40 invoices__
svg h=500
<text x="0" y="34"><tspan font-weight="500">Random</tspan><tspan dx="22" class="ax">Equal chance for every item</tspan></text>
<many name="file-text" count="40" across="40" x="0" y="54" size="30" step="38" green="6 13 16 34" data-at="v1" />
<text x="0" y="160"><tspan font-weight="500">Systematic</tspan><tspan dx="22" class="ax">Every 10th after random start at 4</tspan></text>
<many name="file-text" count="40" across="40" x="0" y="180" size="30" step="38" green="4 14 24 34" data-at="v2" />
<text x="0" y="286"><tspan font-weight="500">Haphazard</tspan><tspan dx="22" class="ax">No formula, avoid conscious bias</tspan></text>
<many name="file-text" count="40" across="40" x="0" y="306" size="30" step="38" green="9 15 27 38" data-at="v3" />
<text x="0" y="412"><tspan font-weight="500">Block</tspan><tspan dx="22" class="ax">One contiguous run (37 to 40)</tspan></text>
<many name="file-text" count="40" across="40" x="0" y="432" size="30" step="38" green="37 38 39 40" data-at="v4" />
--- @sys
strip 4
# How __@ti2 systematic selection__ sets its interval
eq @sy1 3,200 accounts ÷ 80 | @sy2 __@sy2b = interval of 40__
svg h=220
<text x="0" y="34" hl="sy3*">Random start between 1 and 40: pick 17</text>
<trail y="118" stops="st1 200, st2 590, st3 980, st4 1370" />
<text x="200" y="188" text-anchor="middle" data-at="st1">Item 17</text>
<text x="590" y="188" text-anchor="middle" data-at="st2">Item 57</text>
<text x="980" y="188" text-anchor="middle" data-at="st3">Item 97</text>
<text x="1370" y="188" text-anchor="middle" data-at="st4">Item 137...</text>
--- @cyc
strip 4
# The systematic trap: __@ti3=yellow a cyclical pattern__
[left 38]
image calendar 1:1 w=470
[right]
big Daily cash receipts at Panda Hardware Inc.
list
- @cy1 Cash arrives 7 days a week; // __@cy1b=yellow Mondays are biggest and riskiest__
- (x@cy2) @cy2 Interval of __@cy2b=yellow every 7th day__ // hits one weekday all year
- (v@cy3) @cy3 Fix: change the interval or // use __@cy3b* random selection__
--- @pps
strip 4
# Monetary unit (PPS) selection picks __@ti6 every nth dollar__
[left 38]
image cash 1:1 w=460
[right]
list
- (v@ps1) @ps1 Larger balances hold more dollars // and have a __@ps1b* higher chance__
- (v@ps2) @ps2 Any item at or above the interval // is __@ps2b* automatically selected__
- (x@ps3) @ps3 Zero or unrecorded items have // __@ps3b=yellow zero chance__ of selection
--- @hap
strip 4
# Haphazard selection: __@ti4 no formula, no favorites__
[left 38]
image three-folders 1:1 w=460
[right]
list
- (v@hp1) @hp1 Pick without a formula while // avoiding __@hp1b* conscious bias__
- (x@hp2) @hp2 Never dodge thick folders or // always pick the __@hp2b=yellow top line__
- (!@hp3) @hp3 Allowed for __@hp3b=yellow* nonstatistical__ // sampling only
--- @blk
strip 4
# Why block selection __@ti7=yellow fails on its own__
[left 38]
image dusty-files 1:1 w=460
[right]
big All 400 December bills out of 4,500
list
- (x@bl1) @bl1 Other 11 months had different // __@bl1b=yellow staff, volume, or procedures__
- (x@bl2) @bl2 One block __@bl2b=yellow* seldom represents__ // a full twelve months
- (x@bl3) @bl3 Not random-based: __@bl3b=yellow never statistical__
```

Step four: choose how you pick items from the population. [ti1] Compare all five selection methods. [mt1] [mt1b] Random selection uses a random number generator so every item has an equal chance. [mt2] [mt2b] Systematic selection picks every nth item after a random start. [mt3] [mt3b] Monetary unit, or PPS, selection picks every nth dollar. [mt4] [mt4b] Haphazard uses no formula and is [mt4c] nonstatistical only. [mt5] [mt5b] Block selection takes one run and is [mt5c] rarely valid alone. [vis] See four of them work on [ti5] the same 40 invoices. [v1] Random picks scattered numbers with equal odds. [v2] Systematic starts randomly at 4 and takes every tenth: 4, 14, 24, 34. [v3] Haphazard picks without a formula or favorites. [v4] Block grabs the last four in a row. [sys] Watch [ti2] systematic selection on Panda's 3,200 receivables. [sy1] Divide 3,200 by 80 [sy2] for an [sy2b] interval of 40. [sy3] Pick a random start between 1 and 40, say 17. [st1] Pull 17, [st2] 57, [st3] 97, [st4] and 137 down the list. [cyc] Now catch [ti3] the cyclical pattern trap. [cy1] Panda receives cash seven days a week, and [cy1b] Mondays are the largest, riskiest days. [cy2] Picking [cy2b] every seventh day after a random start lands on one single weekday all year: either all Mondays or zero Mondays! [cy3] Change the interval or use [cy3b] random selection. [pps] Notice how monetary unit selection picks [ti6] every nth dollar. [ps1] Bigger balances carry more dollars and a [ps1b] higher chance of selection. [ps2] Any balance at or above the interval is [ps2b] automatically selected, [ps3] while zero balances have [ps3b] zero chance. [hap] Keep [ti4] haphazard clean. [hp1] Avoid [hp1b] conscious bias: [hp2] never skip thick folders or stick to the [hp2b] top line. [hp3] Remember it works for [hp3b] nonstatistical sampling only. [blk] And know why block selection [ti7] fails on its own. Testing all 400 December bills out of 4,500 ignores [bl1] eleven months with different [bl1b] staff and controls. [bl2] One chunk [bl2b] seldom represents the year, [bl3] and it is [bl3b] never statistical.

## Statistical versus nonstatistical sampling (stat)

```screen
strip off
# AICPA GAAS: two tests for __@ti1* statistical sampling__
fork
- @fk1 Were items selected with a // __@fk1b random-based method__? | @fk1+1.0 No > __@fk1c=yellow Nonstatistical__
- @fk2 (no) Did the auditor measure // __@fk2b sampling risk statistically__? | @fk2+1.2 No > __@fk2c=yellow* Nonstatistical__
- @fk3 (end) __@fk3b* Statistical sampling__
--- @trp
# Random selection alone __@ti3=yellow is not statistical__
[left 38]
image sample-selection-jar 1:1 w=480
[right]
big Classic CPA exam trap
list
- (v@tp1) @tp1 Auditor uses a __@tp1b random number generator__ // to pick 80 invoices
- (x@tp2) @tp2 Evaluates projected errors by // __@tp2b=yellow judgment__, without measuring sampling risk
- (!@tp3) @tp3 Result: __@tp3b=yellow* nonstatistical sampling__
--- @sz2
# Same objective means __@ti2 about the same sample size__
[left 38]
image scale 1:1 w=470
[right]
big Statistical versus nonstatistical
list
- (v@sn1) @sn1 Both are accepted under // __@sn1b* AICPA GAAS and PCAOB__
- (v@sn2) @sn2 Neither gives inherently // __@sn2b stronger audit evidence__
- (v@sn3) @sn3 Statistical needs 80 items? // Nonstatistical needs __@sn3b* about 80 too__
```

Finally, separate statistical from nonstatistical sampling. Under AICPA GAAS, a sample qualifies as [ti1] statistical sampling only if it passes two tests. [fk1] First, was a [fk1b] random-based selection method used? Without it, the sample is [fk1c] nonstatistical. [fk2] Second, did you use probability theory to [fk2b] measure sampling risk? Without that, it is still [fk2c] nonstatistical. [fk3] Only with both is it [fk3b] statistical sampling. [trp] Watch this classic trap: [ti3] random selection alone is not statistical. [tp1] Suppose you pick 80 invoices with a [tp1b] random number generator, [tp2] then project errors and judge them by [tp2b] judgment without computing an allowance for sampling risk. [tp3] That is [tp3b] nonstatistical sampling. [sz2] Keep both methods in perspective. [sn1] Both [sn1b] AICPA GAAS and PCAOB standards accept either approach. [sn2] Neither gives inherently [sn2b] stronger audit evidence, and both rely on judgment. [sn3] And if a statistical plan calls for 80 items, a nonstatistical sample for the same goal should also be [ti2] [sn3b] about 80 items.

## Six checks before you pull item one (recap)

```screen
# Build the right list, then __@ti1 pick without bias__
recap
- @r1 :compass: Direction | Match __@r1b* list direction__ to the assertion
- @r2 :calculator: Completeness | __@r2b* Foot and tie__ client lists to the ledger first
- @r3 :layers: Specific items | Never project __@r3b* 100%-tested large items__
- @r4 :file-x: Untestable | Replace __@r4b* voids__; count lost docs as errors
- @r5 :dices: Selection | Check systematic __@r5b* patterns__; avoid block alone
- @r6 :scale: Statistical | Needs __@r6b* random selection__ plus measured risk
```

Follow these six checks so you build the right list and [ti1] pick without bias. [r1] Point the population right: match [r1b] list direction to the assertion, recorded for existence and external for completeness. [r2] Always [r2b] foot and tie entity listings to the ledger first. [r3] Keep specific items separate: never project [r3b] 100%-tested large items. [r4] Replace [r4b] voided items where the test does not apply, and count lost, untestable items as errors. [r5] Watch for cyclical [r5b] patterns in systematic selection, keep haphazard unbiased, and avoid block selection alone. [r6] And remember statistical sampling needs both [r6b] random selection and measured sampling risk.

## Where to go next (outro)

Great audit sampling starts long before the first confirmation goes out. [links] Read the Audit Sampling Concepts chapter, try the practice questions, and work the simulation free on cpabear.com. [next] Next, we look at discovery sampling and what happens when one failure is too many. [date] See you there.
