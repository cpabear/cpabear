---
number: 12.10
title: Clear the messages // on a disposition schedule
subtitle: Reviewing Panda Industries Inc., message by message
bear: checklist
voice: Rob
spoken: shine
strip: Completeness | Basis & price | Form 4797 & §291 | Capital loss cap
links: Review Exercise: Asset Disposition Schedules: the chapter, practice questions, and a simulation
---

## Reviewing a corporate disposition schedule (hook)

```screen
# Tax software raises __@ti1 two kinds of messages__
[left 38]
image marked-return 1:1 w=460
[right]
big @open Never override a number to clear a warning
list plain
- @val __@val2* Validation checks__: tie forms to // Form 1099s and the __@val3 tax ledger__
- @dia __@dia2* Diagnostics__: flag suspect inputs // like a building in __@dia3 Part I__
- @sil Silent errors: software __@sil2=yellow* never reads__ // the purchase agreement
--- @panda
# Today's review: __@ti2 Panda Industries Inc.__
[left 38]
image chair-factory 1:1 w=460
[right]
big @who C corporation, outdoor furniture maker
list plain
- @own Kai owns __@own2 80%__; outsiders own 20%
- @co Has a __@co2* $500,000__ capital loss carryover // from 2024; no prior Section 1231 losses
- @dr Draft puts all lines in Part I: // __@dr2 $550,000__ gain, __@dr3 $50,000__ taxable
```

Tax software does arithmetic cleanly, yet [ti1] it still raises two kinds of messages on a draft return. [open] Trace every message to a source document, fix the input, and never override a computed line just to clear a warning. [val] [val2] Validation checks tie the return to Forms 1099 and [val3] the tax fixed-asset ledger. [dia] [dia2] Diagnostics spot suspect inputs, like a depreciated building sitting in [dia3] Part I of Form 4797. [sil] And the worst mistake has no message at all, because software [sil2] never reads a purchase agreement. [panda] We will review [ti2] Panda Industries Inc., a calendar-year C corporation that makes outdoor furniture. [who] [own] Kai owns [own2] 80%, outsiders own 20%. [co] Panda has no prior-five-year Section 1231 losses and carries a [co2] $500,000 capital loss carryover from 2024. [dr] A preparer built the 2026 draft from the book disposal report, putting every item in Part I for [dr2] $550,000 of net gain and only [dr3] $50,000 taxable after the carryover. [title] In this video, we'll inspect [draft] the draft and four messages, check [complete] trade-ins and casualties, fix [basis] tax basis and [price] amount realized, correct [routing] Form 4797 routing and Section 291, catch [silent] the silent related-party sale, and measure [cascade] the corporate capital loss impact.

## The draft schedule and four messages (draft)

```screen
# All four draft lines sit in __@ti1 Form 4797, Part I__
table Panda Industries Inc. draft | Price | Basis | Deprec. | Gain (loss)
- @d1 CNC router | $330,000 | $400,000 | $60,000 | ((@d1b=black ($10,000)))
- @d2 Warehouse building | 900,000 | 825,000 | 360,000 | 435,000
- @d3 Warehouse land | 300,000 | 215,000 | 0 | 85,000
- @d4 Headquarters, combined | 600,000 | 750,000 | 190,000 | 40,000
- @d5 (total) Part I total, Part II blank | | | | ((@d5b $550,000))
--- @msgs
# The software raised __@ti2 four messages__ to clear
[left 38]
image checklist 1:1 w=450
[right]
list numbers
- @m1 CNC router: __@m1b tax ledger__ shows // $400,000 depreciation, not $60,000
- @m2 Buildings in Part I: __@m2b Section 291__ // was not computed
- @m3 Forklift retired as __@m3b* casualty__: // missing from Form 4684 and Form 4797
- @m4 Warehouse price $1,200,000 exceeds // __@m4b $640,000__ cash at closing
```

Look at the draft first: [ti1] every line sits in Form 4797, Part I, and {Part II|Part two} is blank. [d1] The {CNC|C N C} router shows $60,000 of book depreciation and [d1b] a $10,000 loss. [d2] Warehouse building shows a $435,000 gain, selling costs already in basis. [d3] Warehouse land shows $85,000. [d4] Headquarters building and land sit combined for $40,000. [d5] The [d5b] $550,000 total wipes out the $500,000 carryover, leaving $50,000 taxable. [msgs] Now read [ti2] the four messages. [m1] Message 1 flags that the {CNC|C N C} router disagrees with [m1b] the tax ledger. [m2] Message 2 flags two corporate buildings missing [m2b] Section 291. [m3] Message 3 flags an omitted forklift retired as a [m3b] casualty. [m4] Message 4 flags warehouse proceeds above [m4b] $640,000 cash at closing. Work the review in three passes: completeness, accuracy, and character.

## Pass 1: trade-ins and casualties (complete)

```screen
strip 1
# Completeness: find __@ti1 every missing disposition__
cards h=220
- @c1 ![like-kind-bridge] __@c1b Real estate swaps__ ;; Section 1031 covers // __@c1c* only real property__ // on Form 8824
- @c2 ![truck-sale] __@c2b Vehicle trade-ins__ ;; Since 2018, __@c2c=yellow* taxable sales__, // never like-kind
- @c3 ![burned] __@c3b Casualties and thefts__ ;; Insurance over basis // is __@c3c* taxable gain__
--- @fork
strip done 1 @f28 +$28,000 recapture
# Message 3: __@ti2 the omitted forklift casualty__
[left 38]
image burned 1:1 w=450
[right]
table Asset 11, forklift in fire | Amount
- @f1 Cost, 2022, 100% bonus | $40,000
- @f2 Tax basis at fire, May 2026 | $0
- @f3 Insurance paid, June 2026 | ((@fi $28,000))
- @f4 (total) __@f4b=arrow Part III recapture__ | ((@f28 $28,000))
text @no1033 No replacement: __@n10=yellow* no Section 1033 deferral__; Form 4684 to Part II
```

Pass 1 checks [ti1] completeness from source documents and fixed-asset retirements. Watch three common omissions. [c1] First, [c1b] real estate swaps: [c1c] Section 1031 covers only real property, and even a zero-gain exchange belongs on Form 8824. [c2] Second, [c2b] vehicle and machine trade-ins: since 2018, they are [c2c] taxable sales at the dealer's allowance, not swaps, so inspect purchase invoices. [c3] Third, [c3b] casualties and thefts: insurance above basis is [c3c] taxable gain unless deferred. [fork] That explains Message 3: [ti2] Panda's missing forklift, retired after a May 2026 fire. [f1] Bought in 2022 for $40,000 with 100% bonus depreciation, [f2] its tax basis is zero. [f3] Insurance paid [fi] $28,000, [f4] [f4b] producing [f28] $28,000 of Section 1245 ordinary recapture in {Part III|Part three}. [no1033] Because Panda closed that line and will not replace the forklift, there is [n10] no Section 1033 deferral: it runs from Form 4684 through {Part III|Part three} to {Part II|Part two}. Message 3 is cleared.

## Pass 2: tax basis and allowed or allowable (basis)

```screen
strip 2
# Message 1: __@ti1 the CNC router used book basis__
[left 38]
image factory-machine 1:1 w=450
[right]
table CNC router, March 2025 | Draft | Corrected
- @r1 Sales price | $330,000 | $330,000
- @r2 Cost | 400,000 | 400,000
- @r3 Depreciation | (60,000) | ((@rd (400,000)))
- @r4 Adjusted basis | $340,000 | ((@rb $0))
- @r5 (total) __@r5b=arrow Part III gain__ | ((@rl=black ($10,000))) | ((@rg $330,000))
--- @allow
strip 2
# Always verify depreciation __@ti2 allowed or allowable__
[left 38]
image ledger 1:1 w=460
[right]
big @al Basis drops even if deductions were missed
list plain
- @al1 Tax basis reflects __@al1b* bonus, Section 179, and MACRS__
- @al2 Skipped valid depreciation? Basis // __@al2b=yellow* still falls__ by what was allowable
- @al3 Missed on two or more returns? // Catch up via __@al3b Form 3115__
```

Pass 2 verifies tax basis. [ti1] Message 1 catches the biggest dollar error: the {CNC|C N C} router used book basis. [r1] Sold in September 2026 for $330,000, [r2] it was bought and placed in service in March 2025, after January 19, 2025, for $400,000. [r3] The draft copied $60,000 of book depreciation, but the tax ledger shows [rd] $400,000 of 100% bonus depreciation, [r4] leaving a [rb] zero tax basis. [r5] [r5b] Instead of [rl] a $10,000 loss, Panda has a [rg] $330,000 gain, a $340,000 swing, all Section 1245 ordinary recapture in {Part III|Part three}. Message 1 is cleared. [allow] Always remember Form 4797's broader rule: [ti2] depreciation allowed or allowable. [al] [al1] Tax basis comes from the tax ledger after [al1b] bonus, Section 179, and MACRS. [al2] Even if a client forgot to deduct valid depreciation on a vacant rental, basis [al2b] still falls by the allowable amount. [al3] Missed on two or more consecutive returns, the client can usually catch up on [al3b] Form 3115 in the year of sale.

## Amount realized: clearing a false alarm (price)

```screen
strip 2
# Message 4: __@ti1 cash at closing is not the price__
bridge h=310 max=1300000 $
- @p1 (start) Net cash | ((@p1b 640,000))
- @p2 Selling costs | ((@p2b +60,000))
- @p3 Assumed mortgage | ((@p3b +500,000))
- @p4 (total) __@p4b=arrow Gross price__ | ((@ok2 1,200,000))
text @ok Assumed or paid-off debt belongs in __@ok3* gross amount realized__
--- @note
strip done 2 @cl Clear with a note
# Not every message means __@ti2 an input is wrong__
[left 38]
image review-talk 1:1 w=460
[right]
big @cl Clear Message 4 with a workpaper note
list plain
- @n1 Closing statement confirms // __@n1b $1,200,000__ contract price
- @n2 Selling costs sit in basis: __@n2b $45,000__ // building and __@n2c $15,000__ land
- @n3 __@n3b* Change nothing__ on the price; // document the source
```

Now check Message 4: the software flagged the warehouse's $1,200,000 gross price against $640,000 of closing cash. [ti1] Cash at closing is not the sales price. Check the closing statement. [p1] Panda took home [p1b] $640,000 net cash. [p2] Add [p2b] $60,000 of commissions and closing costs. [p3] Add the unrelated buyer's assumption of Panda's [p3b] $500,000 mortgage. [p4] [p4b] Gross sales price is [ok2] $1,200,000. [ok] Whether assumed by the buyer or paid off at closing, the seller's mortgage belongs in [ok3] gross amount realized. [note] Here is a classic exam point: [ti2] not every message means an input is wrong. [cl] Clear Message 4 with a workpaper note. [n1] Cite the closing statement confirming the [n1b] $1,200,000 price, split $900,000 building and $300,000 land. [n2] Confirm the $60,000 selling costs are already in Form 4797 basis, [n2b] $45,000 building and [n2c] $15,000 land. [n3] [n3b] Change nothing on the price, document why, and Message 4 is cleared.

## Pass 3: Form 4797 routing and Section 291 (routing)

```screen
strip 3
# Route every asset to __@ti1 the right part of Form 4797__
[left 38]
image tax-return 1:1 w=450
[right]
list plain
- @pt3 __@pt3b* Part III__: depreciable property held // over 1 year and __@pt3c sold at a gain__
- @pt1 __@pt1b* Part I__: land held over 1 year, // depreciable losses, and __@pt1c gain after recapture__
- @pt2 __@pt2b* Part II__: property held 1 year or less, // Section 1239 gain, and __@pt2c recapture totals__
--- @s291
strip done 3 @w363 $72,000 ordinary
# Message 2: compute __@ti2 Section 291__ on the warehouse
[left 38]
image warehouse 1:1 w=440
[right]
table Warehouse building, Part III | Amount
- @w1 Gross sales price | $900,000
- @w4 Adjusted basis ($825k - $360k) | (465,000)
- @w5 Realized gain | ((@wg $435,000))
- @w6 Section 291 ordinary, 20% | ((@w72 $72,000))
- @w7 (total) __@w7b=arrow Section 1231 gain__ | ((@w363 $363,000))
text @land Land stays in Part I: __@l85 $85,000__ Section 1231 gain
```

Pass 3 checks character and [ti1] Form 4797 routing. [pt3] [pt3b] {Part III|Part three} takes depreciable property held over one year and [pt3c] sold at a gain, computing Section 1245, Section 1250, and corporate Section 291 recapture. [pt1] [pt1b] Part I takes business land over one year, depreciable losses, and [pt1c] remaining Section 1231 gain from {Part III|Part three}. [pt2] [pt2b] {Part II|Part two} takes property held one year or less, direct Section 1239 gains, and [pt2c] all recapture totals from {Part III|Part three}. [s291] Apply that to Message 2 on the warehouse. Move the building into {Part III|Part three}. [w1] Gross price is $900,000. [w4] Cost of $780,000 plus $45,000 selling costs minus $360,000 straight-line depreciation leaves a $465,000 basis, [w5] for a [wg] $435,000 gain. Straight-line leaves zero excess Section 1250 recapture, [ti2] so corporate Section 291 takes [w6] 20% of the lesser $360,000 depreciation, or [w72] $72,000 ordinary income. [w7] [w7b] The other [w363] $363,000 moves to Part I as Section 1231 gain. [land] Warehouse land stays in Part I at [l85] $85,000. What about the headquarters?

## The silent error: selling to an 80% owner (silent)

```screen
strip 3
# No message flagged __@ti1 who bought the headquarters__
[left 38]
image search 1:1 w=460
[right]
big @kai Read the purchase agreement: __@k80* Kai owns 80%__
list plain
- @one Draft combined building and land // into one __@o40 $40,000__ net gain
- @two Related-party sales must be split // __@t2* asset by asset__
- @lease Kai leases it back and __@ls2 depreciates the building__
--- @hq
strip 3
# Two related-party rules hit __@ti2 the headquarters sale__
table Sold to 80% owner Kai | Building | Land
- @h1 Appraised price | $420,000 | $180,000
- @h4 Adjusted basis | (310,000) | (250,000)
- @h5 Realized gain or (loss) | ((@hg $110,000)) | ((@hl=black ($70,000)))
- @h6 (total) Tax result | __@h6a* Ordinary, §1239 (Part II)__ | __@h6b=yellow* $0, disallowed (§267)__
text @hqnote Building basis: $500,000 cost - $190,000 depreciation; __@hq2 no Section 291 needed__
```

All four messages are addressed, yet one huge error stays silent. [ti1] No diagnostic flagged who bought the headquarters. [kai] Open the purchase agreement: the buyer is Kai, who owns [k80] 80% of Panda Industries Inc. [one] The draft netted building and land together for [o40] $40,000 of Section 1231 gain. [two] Related-party sales must be computed [t2] asset by asset, so a disallowed loss never hides a gain. [lease] Kai leases the property back and [ls2] depreciates the building. [hq] Split the sale and apply [ti2] two related-party rules. [h1] By appraisal, $420,000 goes to the building and $180,000 to the land. [hqnote] [h4] Building basis is $500,000 minus $190,000 depreciation, or $310,000; land basis is $250,000. [h5] That leaves a [hg] $110,000 building gain and [hl] a $70,000 land loss. [h6] Because Panda is Kai's controlled entity and Kai depreciates the building, Section 1239 makes all $110,000 [h6a] ordinary income in {Part II|Part two}, [hq2] replacing Section 291 completely. Meanwhile, Section 267 [h6b] disallows the $70,000 land loss to zero.

## Corporate capital losses and final tax bill (cascade)

```screen
strip 4
# Panda Industries Inc.'s __@ti1 corrected disposition schedule__
table tight Corrected 2026 schedule | Gain | Ordinary | Section 1231
- @c1 CNC router, Part III | $330,000 | $330,000 |
- @c2 Warehouse building, Part III | 435,000 | 72,000 | $363,000
- @c3 Warehouse land, Part I | 85,000 | | 85,000
- @c4 HQ building, Part II (§1239) | 110,000 | 110,000 |
- @c5 HQ land, disallowed (§267) | 0 | |
- @c6 Forklift casualty, Part III | 28,000 | 28,000 |
- @c7 (total) __@c7b=arrow Corrected totals__ | $988,000 | ((@co $540,000)) | ((@cs $448,000))
--- @caprule
strip 4
# Why character still hurts __@ti2 a C corporation__
[left 38]
image tilted-scale 1:1 w=450
[right]
big @cc Corporate capital loss rule
list plain
- @cc1 Deductible __@cc1b=yellow* only against capital gains__ // and net Section 1231 gains
- @cc2 Can __@cc2b=yellow never offset__ ordinary income
- @cc3 Unused loss carries forward // up to __@cc3b 5 years__ (expires after 2029)
--- @cap
strip 4
# __@ti3 $52,000 of carryover__ is stranded to 2027
stack max=988000 Panda Industries Inc.'s $988,000 corrected gain
- @sord green 540000 __@sord2* $540,000__ ;; Ordinary, untouched by carryover
- @scap gray 448000 __@scap2 $448,000__ ;; Section 1231, absorbed by carryover
table tight Schedule D and Form 1120 | Draft | Corrected
- @k1 Net Section 1231 to Schedule D | $550,000 | ((@k1b $448,000))
- @k2 Capital loss carryover used | (500,000) | ((@k2b (448,000)))
- @k4 Ordinary gain, Form 4797 Part II | 0 | ((@k4b $540,000))
- @k5 (double) __@k5b=arrow Net taxable gain__ | $50,000 | ((@k5c $540,000))
--- @br
strip done 4 @t102 +$102,900 tax
# From draft to corrected: __@ti4 every dollar explained__
bridge h=310 max=580000 $
- @b0 (start) Draft net | ((@v0 50,000))
- @b1 Router | ((@v1 +340,000))
- @b2 Forklift | ((@v2 +28,000))
- @b3 HQ land | ((@v3 +70,000))
- @b4 Stranded loss | ((@v4 +52,000))
- @b5 (total) Corrected | ((@v5 540,000))
text @tax Up $490,000 taxable income: __@t102* $102,900__ extra tax at 21%
```

Put [ti1] the corrected schedule together. [c1] Router adds $330,000 ordinary recapture. [c2] Warehouse building splits $72,000 ordinary and $363,000 Section 1231. [c3] Warehouse land adds $85,000. [c4] Headquarters building adds $110,000 Section 1239 ordinary income; [c5] land sits at zero. [c6] Forklift adds $28,000 recapture. [c7] [c7b] Totals hit [co] $540,000 ordinary and [cs] $448,000 Section 1231. [caprule] Now see why character hurts [ti2] a C corporation. [cc] Under the corporate capital loss rule, [cc1] capital losses offset [cc1b] only capital and net Section 1231 gains, [cc2] [cc2b] never ordinary income, [cc3] carrying forward [cc3b] five years. [cap] Look at the split. [sord] [sord2] $540,000 is ordinary and untouched; [scap] [scap2] $448,000 goes to Schedule D. [k1] Net Section 1231 falls to [k1b] $448,000, [k2] using only [k2b] $448,000 of Panda's $500,000 carryover, leaving [ti3] $52,000 stranded to 2027. [k4] All [k4b] $540,000 ordinary hits Form 1120. [k5] [k5b] Taxable gain leaps from $50,000 to [k5c] $540,000. [br] Bridge [ti4] every dollar: [b0] [v0] $50,000 draft, [b1] plus [v1] $340,000 router, [b2] [v2] $28,000 forklift, [b3] [v3] $70,000 disallowed land loss, [b4] and [v4] $52,000 stranded loss [b5] equals [v5] $540,000. [tax] At 21%, that $490,000 jump adds [t102] $102,900 tax.

## The whole thing on one screen (recap)

```screen
strip off
# Clearing a disposition schedule, __@ti1 in six steps__
recap
- @r1 :list-checks: Completeness first | @r1b Catch missing __@z1* trade-ins, casualties__, and retirements
- @r2 :calculator: Tax basis | @r2b Use tax ledger, __@z2* allowed or allowable__, not book
- @r3 :file-search: False alarms | @r3b Assumed debt stays in price; clear with __@z3* a note__
- @r4 :layers: Form 4797 routing | @r4b Depreciable gains go in __@z4* Part III__ for §1245 and §291
- @r5 :ban: Silent errors | @r5b Read buyer names for __@z5=yellow* §1239 ordinary__ and __@z6=yellow* §267__
- @r6 :scale: Corporate capital loss | @r6b Offsets __@z7* only capital or §1231 gain__, never ordinary
```

Review every schedule [ti1] in six steps. [r1] Check completeness first: [r1b] catch missing [z1] trade-ins, casualties, and retired tax-ledger assets. [r2] Verify tax basis: [r2b] use depreciation [z2] allowed or allowable, never book numbers. [r3] Expect false alarms: [r3b] assumed debt belongs in gross price, so clear valid items with [z3] a workpaper note. [r4] Fix Form 4797 routing: [r4b] depreciable gains belong in [z4] {Part III|Part three} for Section 1245 and Section 291. [r5] Hunt silent errors: [r5b] read buyer names for [z5] Section 1239 ordinary gains and [z6] Section 267 disallowed losses. [r6] And remember corporate capital losses [r6b] offset [z7] only capital and net Section 1231 gains, never ordinary income.

## Where to go next (outro)

Never trust a clean diagnostic screen until you have read the closing statements, the tax ledger, and every buyer's name. [links] The full chapter is free on cpabear.com, along with practice questions and a simulation on reviewing disposition schedules. [next] Next, we follow what happens after a related-party loss is disallowed under Section 267, and see how three resale prices decide whether that loss survives or disappears forever. [date] See you there.
