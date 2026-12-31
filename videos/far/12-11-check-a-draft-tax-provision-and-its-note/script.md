---
number: 12.11
title: Check a draft tax // provision and its note
subtitle: Rate reconciliation, taxes paid, and balance sheet netting
bear: checklist
voice: Rob
spoken: shine
strip: Rate table | Taxes paid | Netting | Fixed note
links: Accounting for Income Taxes: the chapter, practice questions, and simulations
---

## Reviewing a draft tax footnote (hook)

```screen
# A draft tax note can __@ti1 balance and still fail GAAP__
[left 40]
image checklist 1:1 w=460
[right]
big Three areas every reviewer checks under ASC 740
list plain
- @h1 __@h1a* Rate reconciliation:__ // statutory to effective rate
- @h2 __@h2a* Income taxes paid:__ // net of refunds, by jurisdiction
- @h3 __@h3a* Balance sheet netting:__ // noncurrent, same jurisdiction
--- @tier1
# Tier 1: disclosures required for __@ti2 all entities__
[left 40]
image notes 1:1 w=440
[right]
big Both public and private entities
list plain
- @t1 Income taxes paid, __@t1a* net of refunds__ // (federal, state, foreign, and 5% rules)
- @t2 Pretax income split between // __@t2a domestic and foreign__
- @t3 Income tax expense split among // __@t3a federal, state, and foreign__
--- @tier2
# Tier 2: what __@ti2b public business entities__ add
[left 40]
image report 1:1 w=440
[right]
big Extra ASC 740 rate table rules
list plain
- @t4 Tabular rate reconciliation in // __@t4a* both dollars and percentages__
- @t5 Organized into __@t5a* eight required categories__
- @t6 Detailed breakdown above a // __@t6a* 5% threshold__
--- @priv
# Private companies and __@ti3 two removed disclosures__
[left 40]
image filing-cabinet 1:1 w=440
[right]
list plain
- @p1 Private entities give a // __@p1a* qualitative rate description__
- @p2 __@p2a=yellow* Removed:__ 12-month forecast of // unrecognized tax benefits
- @p3 __@p3a=yellow* Removed:__ unrecorded subsidiary // deferred tax liabilities (DTLs)
```

Computing tax expense is only half the work. [ti1] A draft tax note can tie to the penny and still fail GAAP. Under ASC 740, every reviewer checks three areas: [h1] [h1a] the rate reconciliation, [h2] [h2a] disaggregated income taxes paid, [h3] and [h3a] balance sheet netting. [tier1] Updated tax disclosure rules work in two tiers, starting with [ti2] rules for all entities. [t1] Every company, public or private, discloses income taxes paid, [t1a] net of refunds, split among federal, state, and foreign, plus any 5% jurisdiction. [t2] Every company splits pretax income between [t2a] domestic and foreign, [t3] and splits tax expense across [t3a] federal, state, and foreign. [tier2] Next, look at what [ti2b] public business entities must add. [t4] Public entities present a tabular rate table in [t4a] both dollars and percentages, [t5] using [t5a] eight required categories [t6] and a [t6a] 5% disaggregation threshold. [priv] Catch two quick points before opening a draft. [p1] A private entity like Koala Inc. skips the table and gives a [p1a] qualitative description of significant items instead. [p2] And current rules [ti3] removed two old notes for everyone: [p2a] the 12-month unrecognized benefit estimate, [p3] and cumulative temporary differences on [p3a] unrecorded subsidiary deferred tax liabilities. [title] In this video, we will inspect [draft] Panda Industries' draft rate table, apply [rules] the eight categories and 5% cutoff, check [paid] disaggregated taxes paid, fix [netting] balance sheet netting and unrecognized benefits, and verify [final] the corrected statements.

## Checking the draft rate reconciliation (draft)

```screen
strip 1
# Meet Panda Industries' __@ti1 Year 2 tax draft__
[left 40]
image marked-return 1:1 w=440
[right]
big Panda Industries (public entity)
list plain
- @m1 Pretax income: __@m1a $1,000,000__
- @m2 U.S. statutory rate: __@m2a 21%__
- @m3 Expected tax at statutory rate: // __@m3v* $210,000__
--- @doc1
# This __@ti1b draft rate table__ has four classic errors
doc Staff draft: starts at 21.00% U.S. statutory rate
- @d2 State tax, net of federal | 3.00%
- @d3 Foreign tax effects | (1.60%)
- @d4 Excess tax depreciation | (0.84%)
- @d5 Tax credits and other | (0.20%)
- @d6 (total) Effective rate | 21.36%
--- @err1a
# Error 1: __@ti2 percentages alone__ are not enough
[left 40]
image calculator-tape 1:1 w=440
[right]
big Missing reporting-currency dollars
list plain
- @e1 Draft showed __@e1a=yellow* percentages only__
- @e2 Public entities must show // __@e2a* both dollars and percentages__
- @e3 Every line ties back to // __@e3a $210,000__ statutory tax
--- @err1b
# Error 2: __@ti2b temporary differences__ do not belong here
[left 40]
image calendar 1:1 w=440
[right]
big Excess tax depreciation is timing only
list plain
- @e4 Depreciation shifts tax across years // with __@e4a* zero total tax effect__
- @e5 It does not move the // __@e5a* effective tax rate__
- @e6 Remove that __@e6a=yellow (0.84%)__ line
--- @err2
# Errors 3 and 4: __@ti3 lumped lines__ and __@ti3b missing detail__
[left 40]
image magnifier 1:1 w=440
[right]
list plain
- @f1 Foreign (-$16,000) hides // __@f1a=yellow Country A's -$12,000__
- @f2 Research credits and valuation // allowance __@f2a=yellow buried in "other"__
- @f3 State line gave __@f3a=yellow no qualitative list__ // of states over 50%
```

Open the Year 2 draft for Panda Industries, a public business entity. [ti1] [m1] Pretax income from continuing operations is [m1a] $1,000,000. [m2] At the [m2a] 21% U.S. statutory rate, [m3] expected tax is [m3v] $210,000. [doc1] Inspect the staff accountant's [ti1b] draft rate table, which starts at 21% and carries four errors. [d2] It adds 3% for state tax, [d3] lumps all foreign effects together, [d4] drops in excess tax depreciation, [d5] buries credits and allowances in "other", [d6] and lands on 21.36%. [err1a] Fix Error 1 right away: [ti2] percentages alone fail GAAP. [e1] The draft gave [e1a] percentages only, [e2] yet public entities must display [e2a] both dollars and percentages, [e3] anchored to [e3a] $210,000. [err1b] Next fix Error 2: [ti2b] temporary differences stay out of this table. [e4] Excess tax depreciation shifts timing with [e4a] zero change to total tax expense, [e5] so it never moves [e5a] the effective rate. [e6] Delete that [e6a] negative 0.84% line. [err2] Now catch Errors 3 and 4. [f1] The single foreign line hides [f1a] Country A's $12,000 rate benefit. [f2] Research credits and a valuation allowance were [f2a] [ti3] buried in "other". [f3] And the state line skipped the [f3a] [ti3b] qualitative description of top states.

## The eight categories and the 5% threshold (rules)

```screen
strip 1
# Categories 1 to 4 of the __@ti1 public rate table__
table # | Category | Breakdown rule
- @c1 1 | State and local tax, net of federal | __@c1a* Qualitative >50%__
- @c2 2 | Foreign tax effects | __@c2a* Country and nature__
- @c3 3 | Enacted tax law or rate changes | Current-period effect
- @c4 4 | Cross-border tax laws | __@c4a By nature__
--- @cats2
# Categories 5 to 8 complete the __@ti1b required list__
table # | Category | Breakdown rule
- @c5 5 | Tax credits | __@c5a By nature__
- @c6 6 | Changes in valuation allowances | Separate category
- @c7 7 | Nontaxable or nondeductible items | __@c7a By nature__
- @c8 8 | Changes in unrecognized benefits | __@c8a* Aggregated allowed__
--- @thresh
# Compute Panda Industries' __@ti2 5% disaggregation cutoff__
[left 40]
image calculator-tape 1:1 w=440
[right]
eq @th1 $1,000,000 × 21% | @th2 = $210,000
eq @th3 5% × $210,000 | @th4 = ((@th4v **$10,500**))
text @th5 As a share of pretax income: __@th5a* 1.05%__
note @th6 The cutoff ;; Break out applicable items at or above __@th6a* $10,500 (1.05%)__.
--- @catrules
# Three categories have __@ti3 special breakdown rules__
cards h=190
- @cr1 ![foreign-tax-baskets] __@cr1a* Foreign tax__ ;; By __@cr1b* country and nature__
- @cr2 ![statehouse] __@cr2a* State and local__ ;; List states __@cr2b* over 50%__
- @cr3 ![audit] __@cr3a* Unrecognized__ ;; __@cr3b* Aggregated__ allowed
--- @fixed1
# Corrected table, part 1: __@ti4 statutory, state, and foreign__
table Panda Industries, Year 2 (part 1) | Dollars | Percent
- @rt1 Tax at U.S. statutory rate | $210,000 | 21.00%
- @rt2 State and local, net of federal | 30,000 | 3.00%
- @rt3 Foreign: __@rt3a* Country A rate diff.__ | (12,000) | (1.20%)
- @rt4 Foreign: other jurisdictions | (4,000) | (0.40%)
- @rt4s (total) Subtotal | $224,000 | 22.40%
--- @fixed2
strip done 1 @rt9 22.20%
# Corrected table, part 2: __@ti5 credits through effective rate__
table From $224,000 (22.40%) subtotal | Dollars | Percent
- @rt5 Tax credits: __@rt5a* research credit__ | (14,000) | (1.40%)
- @rt6 Nontaxable / nondeductible | (4,200) | (0.42%)
- @rt7 Valuation allowance change | 12,000 | 1.20%
- @rt8 Unrecognized tax benefit change | 4,200 | 0.42%
- @rt9 (double) __@rt9a=arrow Income tax expense__ | ((@rt9d $222,000)) | ((@rt9p 22.20%))
```

Public entities must sort reconciling items into [ti1] eight fixed categories. [c1] One: state and local tax, net of federal benefit, with a [c1a] qualitative list over 50%. [c2] Two: foreign tax effects, broken out by [c2a] country and nature. [c3] Three: enacted tax law or rate changes. [c4] Four: cross-border tax laws [c4a] by nature. [cats2] Finish the [ti1b] required list. [c5] Five: tax credits [c5a] by nature. [c6] Six: valuation allowance changes. [c7] Seven: nontaxable or nondeductible items [c7a] by nature. [c8] Eight: changes in unrecognized tax benefits, which may stay [c8a] aggregated. [thresh] Next compute the [ti2] 5% disaggregation cutoff. [th1] [th2] Statutory tax is $210,000. [th3] Multiply by 5%: [th4] the cutoff is [th4v] $10,500, [th5] or [th5a] 1.05% of pretax income. [th6] Break out applicable items at or above [th6a] $10,500. [catrules] Keep the [ti3] three special rules handy. [cr1] [cr1a] Foreign items split by [cr1b] country and nature. [cr2] [cr2a] State taxes name the states making up [cr2b] over 50% in words. [cr3] [cr3a] Unrecognized benefits may stay [cr3b] aggregated. [fixed1] Rebuild the table with both dollars and percentages, starting with [ti4] statutory, state, and foreign. [rt1] Start at $210,000, or 21%. [rt2] Add $30,000 for state tax, plus the qualitative state list. [rt3] Break out [rt3a] Country A at negative $12,000 since it exceeds $10,500, [rt4] leaving Country B's negative $4,000 in other foreign, [rt4s] subtotaling $224,000. [fixed2] Now finish [ti5] credits through effective rate from that $224,000 subtotal. [rt5] Break out the [rt5a] $14,000 research credit. [rt6] Group municipal interest and fines at negative $4,200 since each is below $10,500. [rt7] Add the $12,000 valuation allowance [rt8] and $4,200 unrecognized benefit. [rt9] [rt9a] Total income tax expense is [rt9d] $222,000, an effective rate of [rt9p] 22.20%.

## Disaggregated income taxes paid (paid)

```screen
strip 2
# All entities disclose __@ti1 taxes paid, net of refunds__
[left 40]
image refund-check 1:1 w=440
[right]
big Catch the refund first
list plain
- @p1 Gross federal tax paid: $140,000
- @p2 Less federal refund: __@p2a* -$10,000__
- @p3 Net federal tax paid: __@p3a $130,000__
--- @paidbar
# Split __@ti1b $200,000 net taxes paid__ three ways
stack max=200000 Total net income taxes paid: __@p4v* $200,000__
- @pb1 gray 130000 $130,000 ;; Federal (net)
- @pb2 dark 40000 $40,000 ;; State
- @pb3 green 30000 $30,000 ;; Foreign
text @pb4 Next, check every single jurisdiction at __@pb4a* 5% or more__ ($10,000)
--- @p5state
# Check individual states against the __@ti2 $10,000 cutoff__
[left 38]
image four-envelopes 1:1 w=420
[right]
big 5% × $200,000 = ((@ptv **$10,000**))
table State | Net paid | Share | Disclose?
- @j1 State X | $26,000 | 13.0% | __@j1a* Yes__
- @j2 State Y | 9,000 | 4.5% | @j2a No
- @j3 State Z | 5,000 | 2.5% | @j3a No
--- @p5for
# Check foreign countries against the __@ti2b same cutoff__
table Foreign country | Net paid | Share | Disclose?
- @j4 Country A | $22,000 | 11.0% | __@j4a* Yes__
- @j5 Country B | 8,000 | 4.0% | @j5a No
text @j6 Disclose every single jurisdiction at __@j6a* 5% or more__ of total net taxes paid
--- @splitinc
# Split __@ti3 pretax income__ between domestic and foreign
[left 38]
image globe 1:1 w=440
[right]
stack max=1000000 Pretax income: $1,000,000
- @sp1 gray 800000 __@sp1a $800,000__ ;; Domestic
- @sp2 green 200000 __@sp2a $200,000__ ;; Foreign
text @sp0 Required for __@sp0a* both public and private__ entities
--- @splittax
strip done 2 @sp5 $200,000
# Split __@ti3b tax expense__ among federal, state, and foreign
columns h=380 max=200000 $
- (legend) green Income tax expense: $222,000
- @sp3 Federal | ((@sp3v=black 168000))
- @sp4 State | ((@sp4v 30000))
- @sp5 Foreign | ((@sp5v 24000))
text @sp6 All three pieces tie back to __@sp6a* $222,000__ on the income statement
```

Move to the second footnote check, required for every entity. [ti1] Disclose income taxes paid, net of refunds, split among federal, state, and foreign. [p1] Panda Industries paid $140,000 in federal tax, [p2] then received a [p2a] $10,000 federal refund. [p3] That nets to [p3a] $130,000 federal; the staff draft forgot the refund. [paidbar] Now show [ti1b] $200,000 net taxes paid across the three buckets: [pb1] $130,000 federal, [pb2] $40,000 state, [pb3] and $30,000 foreign, totaling [p4v] $200,000. [pb4] Next check every individual jurisdiction hitting [pb4a] 5%, or $10,000. [p5state] Test the states against that [ti2] [ptv] $10,000 cutoff. [j1] State X at $26,000 is 13%, so [j1a] disclose State X separately. [j2] State Y at 4.5% [j2a] and [j3] State Z at 2.5% [j3a] stay below 5%. [p5for] Apply the [ti2b] same cutoff abroad. [j4] Country A at $22,000 is 11%, so [j4a] disclose Country A separately, [j5] while Country B at 4% [j5a] stays below 5%. [j6] Every jurisdiction at [j6a] 5% or more gets its own line. [splitinc] Check two companion splits required for [sp0] [sp0a] public and private companies alike. [ti3] Split pretax income between [sp1] domestic at [sp1a] $800,000 [sp2] and foreign at [sp2a] $200,000. [splittax] Then split [ti3b] tax expense three ways: [sp3] federal at [sp3v] $168,000, [sp4] state at [sp4v] $30,000, [sp5] and foreign at [sp5v] $24,000, [sp6] tying right back to [sp6a] $222,000.

## Fixing balance sheet netting (netting)

```screen
strip 3
# Panda Industries' __@ti1 federal DTL and DTAs__
table Gross federal deferred taxes | Type | Amount
- @n1 Depreciation (DTL) | Liability | $150,000
- @n2 Warranty reversing Year 3 (DTA) | Asset | 25,000
- @n3 Federal NOL carryforward (DTA) | Asset | 35,000
- @n3s (total) Gross federal DTA | Asset | $60,000
--- @fedadj
# Two __@ti1c federal reductions__ adjust that $60,000 DTA
table Federal adjustments, Dec 31, Year 2 | Effect | Amount
- @n4 Valuation allowance | Contra-DTA | ($15,000)
- @n5 Unrecognized tax benefit (Year 5) | Federal | 10,000
text @n5b Both reduce the federal DTA __@n5c* before netting__ against the $150,000 DTL
--- @otherbs
# Two more balances stay __@ti1b outside federal netting__
cards h=200
- @n6 ![statehouse] __@n6a* State NOL DTA__ ;; $18,000 // Separate jurisdiction
- @n7 ![bills] __@n7a* Income taxes payable__ ;; $22,000 // Current liability
--- @draftbs
# Three mistakes in the __@ti2 draft balance sheet__
[left 40]
image assets 1:1 w=440
[right]
list plain
- @b1 Put the $25,000 warranty DTA in // __@b1a=yellow* current assets__
- @b2 Netted the $18,000 state DTA // against __@b2a=yellow* federal DTL__
- @b3 Left the $10,000 unrecognized // benefit as a __@b3a=yellow* separate liability__
--- @netrule
# Four rules control __@ti3 every deferred tax line__
list numbers
- @nr1 __@nr1a* All DTAs and DTLs are noncurrent__ ;; Even Year 3 reversals
- @nr2 Deduct __@nr2a* valuation allowance__ first ;; Only net DTA offsets DTL
- @nr3 Net within __@nr3a* one jurisdiction__ ;; Never mix federal and state
- @nr4 Keep __@nr4a* taxes payable__ separate ;; Current liability
--- @utbrule
# When an __@ti4 unrecognized benefit__ reduces a DTA
fork
- @u1 Is an NOL or credit carryforward available in the same jurisdiction? | @u1b No > Report as a liability // (noncurrent unless paid in 1 yr)
- @u2 (end) Reduce that DTA instead // of showing a separate liability
--- @utbapp
# Panda Industries has a __@ti4b $35,000 federal NOL DTA__
[left 40]
image tax-return 1:1 w=440
[right]
big Same jurisdiction, available to settle
list plain
- @ua1 Federal NOL carryforward DTA: // __@ua1a $35,000__
- @ua2 Federal unrecognized benefit: // __@ua2a $10,000__
- @ua3 Net effect: __@ua3a* reduces federal DTA__ // by $10,000 (no separate liability)
--- @bridgebs
strip done 3 @br5 $115,000
# Compute Panda Industries' __@ti5 net federal DTL__
bridge h=420 $
- @br1 (start) Gross federal // DTL | 150000
- @br2 Gross federal // DTA | -60000
- @br3 Valuation // allowance | +15000
- @br4 NOL offset // (unrecognized) | +10000
- @br5 (total) Net noncurrent // federal DTL | ((@br5v 115000))
```

Now inspect the balance sheet, starting with [ti1] Panda Industries' federal DTL and DTAs. [n1] A $150,000 federal DTL from depreciation. [n2] A $25,000 federal deferred tax asset, or DTA, for Year 3 warranties, [n3] and a $35,000 federal net operating loss, or NOL, DTA, [n3s] totaling $60,000 gross. [fedadj] Next check [ti1c] two federal reductions against that DTA: [n4] a $15,000 valuation allowance, [n5] and a $10,000 federal unrecognized tax benefit expected to settle in Year 5. [n5b] Both cut the federal DTA [n5c] before netting. [otherbs] Keep two balances [ti1b] outside federal netting: [n6] an $18,000 [n6a] state NOL DTA [n7] and $22,000 of current [n7a] income taxes payable. [draftbs] The [ti2] draft balance sheet made three classic errors. [b1] It placed the warranty DTA in [b1a] current assets. [b2] It netted the state DTA against [b2a] federal DTL. [b3] And it reported the unrecognized benefit as a [b3a] separate liability. [netrule] Follow [ti3] four GAAP rules. [nr1] [nr1a] Every DTA and DTL is noncurrent, even Year 3 reversals. [nr2] Subtract the [nr2a] valuation allowance first, cutting federal DTA from $60,000 to $45,000. [nr3] Net only within [nr3a] one jurisdiction. [nr4] And keep [nr4a] income taxes payable in current liabilities. [utbrule] Check the [ti4] unrecognized benefit rule carefully. [u1] Ask whether an NOL or credit carryforward is available in the same jurisdiction to settle a disallowance. [u2] If yes, reduce that DTA instead of showing a liability. [u1b] If no, show a noncurrent liability, or current only if paid in cash within one year. [utbapp] Apply that rule to Panda Industries. [ua1] Panda holds a [ti4b] [ua1a] $35,000 federal NOL DTA, [ua2] which covers the [ua2a] $10,000 federal unrecognized benefit. [ua3] So the unrecognized benefit [ua3a] reduces the federal DTA with no separate liability. [bridgebs] Now build [ti5] Panda Industries' net federal DTL. [br1] Start at $150,000 gross DTL. [br2] Subtract $60,000 gross DTA. [br3] Add back $15,000 valuation allowance. [br4] Add back $10,000 for the NOL offset. [br5] Net noncurrent federal DTL is [br5v] $115,000.

## The corrected statements and note (final)

```screen
strip 4
# Panda Industries' __@ti1 corrected balance sheet lines__
statement Panda Industries ;; Balance sheet excerpt, Dec 31, Year 2 | Amount
- @f1 (label) Noncurrent assets |
- @f2 > __@f2a* Deferred tax asset (state)__ | ((@f2v $18,000))
- @f3 (label) Current liabilities |
- @f4 > __@f4a Income taxes payable__ | ((@f4v=black $22,000))
- @f5 (label) Noncurrent liabilities |
- @f6 > __@f6a* Deferred tax liability (federal, net)__ | ((@f6v $115,000))
--- @whatif
# What if Panda Industries had __@ti2 no federal NOL__?
[left 40]
image audit 1:1 w=440
[right]
big Same facts, no federal carryforward
list plain
- @wi1 Cannot offset an unrelated // __@wi1a=yellow* warranty DTA__
- @wi2 Net federal DTL becomes // $150,000 - $45,000 = __@wi2a $105,000__
- @wi3 Separate noncurrent liability // for unrecognized benefit: __@wi3a* $10,000__
--- @privchk
# What changes if the company is __@ti2b not public__?
[left 40]
image exhibits 1:1 w=440
[right]
big Example: Koala Inc. (private entity)
list plain
- @pk1 __@pk1a* Skips__ the tabular rate table // (gives a qualitative note instead)
- @pk2 __@pk2a* Still reports__ net taxes paid // and 5% jurisdictions
- @pk3 __@pk3a* Same__ noncurrent and // jurisdiction netting rules
--- @tieout
strip done 4 @to4 All clear
# Final __@ti3 reviewer sign-off checklist__
list ticks
- (v@to1) Rate table shows __@to1a* dollars and percentages__ // in eight categories
- (v@to2) Taxes paid are __@to2a* net of refunds__ // with 5% jurisdictions named
- (v@to3) All DTAs and DTLs are __@to3a* noncurrent__ // within one jurisdiction
- (v@to4) Unrecognized benefits offset only // __@to4a* same-jurisdiction NOL or credit DTAs__
```

Here are [ti1] Panda Industries' corrected balance sheet lines. [f1] [f2] Under noncurrent assets, [f2a] the state deferred tax asset stands alone at [f2v] $18,000. [f3] [f4] Under current liabilities, [f4a] income taxes payable is [f4v] $22,000. [f5] [f6] Under noncurrent liabilities, [f6a] the net federal deferred tax liability is [f6v] $115,000. [whatif] Test one variation: [ti2] what if Panda Industries had no federal NOL or credit carryforward? [wi1] Never net an unrecognized benefit against a [wi1a] warranty or bad-debt DTA. [wi2] Net federal DTL would drop to [wi2a] $105,000, [wi3] and the [wi3a] $10,000 unrecognized benefit would sit as a separate noncurrent liability. [privchk] Check one last twist: [ti2b] what if the company is private, like Koala Inc.? [pk1] Koala [pk1a] skips the tabular rate table and explains major rate drivers in words. [pk2] It [pk2a] still discloses net taxes paid and 5% jurisdictions, [pk3] and follows the [pk3a] exact same balance sheet netting rules. [tieout] Keep this [ti3] four-point sign-off checklist on exam day. [to1] Public rate table in [to1a] dollars and percentages, with temporary items out. [to2] Taxes paid [to2a] net of refunds, naming every 5% jurisdiction. [to3] Every DTA and DTL [to3a] noncurrent, netted strictly within one jurisdiction. [to4] And unrecognized benefits offset only [to4a] same-jurisdiction NOL or credit DTAs.

## The whole thing on one screen (recap)

```screen
strip off
# Checking a draft tax provision and its note
recap
- @r1 :table-2: Rate table | __@r1a* Dollars and percentages__ (8 categories)
- @r2 :percent: The 5% cutoff | Foreign by country; __@r2a* state >50% in words__
- @r3 :globe: Taxes paid | __@r3a* Net of refunds__, plus 5% jurisdictions
- @r4 :layers: Noncurrent only | Every DTA and DTL is __@r4a* noncurrent__
- @r5 :git-merge: Netting rule | Deduct allowance; __@r5a* same jurisdiction only__
- @r6 :shield-check: Unrecognized tax | Reduce only __@r6a* same-jurisdiction NOL/credit DTAs__
```

Here is the whole review map on one screen. [r1] Public rate tables show [r1a] dollars and percentages across eight categories, with temporary differences excluded. [r2] Above 5%, split foreign by country and nature, while describing [r2a] top states in words. [r3] Every entity shows taxes paid [r3a] net of refunds, naming every 5% jurisdiction. [r4] Every DTA and DTL is [r4a] noncurrent, separate from taxes payable. [r5] Deduct valuation allowances first and net within [r5a] one jurisdiction only. [r6] And net unrecognized benefits only against available [r6a] same-jurisdiction NOL or credit DTAs.

## Where to go next (outro)

Check those rules against the exhibits, and draft tax provision tasks become reliable points. [links] The full Accounting for Income Taxes chapter is free on cpabear.com, with practice questions and simulations. [next] In the next video, we open a new chapter on accounting changes: which changes go forward prospectively, and which reach back retrospectively. [date] See you there.
