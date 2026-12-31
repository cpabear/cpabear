---
number: 12.9
title: One building, // every layer of gain
subtitle: Individual vs. C corporation, from recapture to lookback
bear: chart
voice: Rob
spoken: shine
strip: Excess §1250 | Corp. §291 / 25% | §1231 netting | 5-year lookback
links: Gains and Losses on Asset Disposition: the chapter, practice questions, and a simulation
---

## One building, every layer of gain (hook)

```screen
# A commercial building splits gain into __@ti1 distinct layers__
[left 38]
image depreciation-recapture-bars 1:1 w=460
[right]
big @open Same gain, taxed very differently
list plain
- @l1 Ordinary recapture, if any, // comes __@l1b* off the bottom__
- @l2 Straight-line depreciation triggers // __@l2b* Section 291__ or the __@l2c* 25% layer__
- @l3 True growth above cost lands at // __@l3b regular capital gain rates__
--- @who
# The exact same building, __@ti2 two different sellers__
[left 38]
image warehouse 1:1 w=460
[right]
table Commercial warehouse, no land | Amount
- @p1 Original cost | $800,000
- @p2 Straight-line depreciation | (250,000)
- @p3 Adjusted basis | $550,000
- @p4 Sold for, held over 1 year | $900,000
- @p5 (total) __@p5b=arrow Total gain__ | ((@g350 $350,000))
```

When a business sells a commercial building at a gain, [ti1] the gain splits into distinct layers, [open] and the order of operations depends on who owns the building. [l1] Any ordinary recapture comes [l1b] off the bottom first. [l2] Next, gain from straight-line depreciation hits [l2b] Section 291 for a C corporation, or [l2c] the 25% layer for an individual. [l3] Only true growth above original cost reaches [l3b] regular capital gain rates. [who] We will trace one commercial warehouse for [ti2] two different sellers: Avery, a sole proprietor, and Grizzly Inc., a C corporation. [p1] Excluding land, the warehouse cost $800,000. [p2] Straight-line depreciation was $250,000, [p3] leaving a $550,000 adjusted basis. [p4] Held over one year, it sells for $900,000, [p5] [p5b] producing a [g350] $350,000 gain. [title] In this video, we'll compare [sellers] both sellers, check [excess] excess Section 1250 recapture, split [corp] corporate Section 291 from [indiv] the individual 25% layer, apply [netting] Section 1231 netting and [lookback] the five-year lookback, and review [final] the final scorecard.

## Same building, two sellers (sellers)

```screen
# Start with __@ti1 who owns the warehouse__
cards h=250
- @av ![owner] __@av2 Avery, individual__ ;; Sole proprietor: gets __@av3* lower capital rates__
- @gr ![factory] __@gr2 Grizzly Inc., C corporation__ ;; Flat 21% rate: __@gr3 no lower capital rate__
text @why Because rates differ, the Code applies __@w2 two different rules__ to depreciation
--- @line
# Draw __@ti2 the gain line__ from basis to sale price
svg h=540
<path d="M520 30V515" stroke="var(--text)" stroke-width="4" />
<g data-at="s1"><path d="M500 55H540" stroke="var(--text)" stroke-width="4" /><text x="470" y="57" text-anchor="end" font-weight="500">$900,000</text><text class="ax" x="470" y="99" text-anchor="end">Sale price</text></g>
<g data-at="s2"><path d="M500 185H540" stroke="var(--text)" stroke-width="4" /><text x="470" y="187" text-anchor="end" font-weight="500">$800,000</text><text class="ax" x="470" y="229" text-anchor="end">Original cost</text></g>
<g data-at="s3"><path d="M500 475H540" stroke="var(--text)" stroke-width="4" /><text x="470" y="477" text-anchor="end" font-weight="500">$550,000</text><text class="ax" x="470" y="519" text-anchor="end">Adjusted basis</text></g>
<column x="565" y="185" width="230" height="290" class="green" data-at="d1" />
<g data-at="d1+0.4"><text x="830" y="316" font-weight="500">$250,000 depreciation band</text><text class="ax" x="830" y="362">Where Section 291 and the 25% rate live</text></g>
<column x="565" y="55" width="230" height="124" class="gray" data-at="d2" />
<g data-at="d2+0.4"><text x="830" y="108" font-weight="500">$100,000 growth above cost</text><text class="ax" x="830" y="154">Section 1231 capital gain for both</text></g>
```

First, check [ti1] who owns the warehouse. [av] [av2] Avery is an individual, getting [av3] preferential 0%, 15%, or 20% capital gain rates, plus a 25% cap on real estate depreciation. [gr] [gr2] Grizzly Inc. is a C corporation paying a flat 21% rate, with [gr3] no lower capital gain rate. [why] So the Code applies [w2] two different rules to that $250,000 of depreciation. [line] Picture the $350,000 gain on [ti2] one line. [s3] Basis sits at $550,000. [s2] Original cost sits at $800,000. [s1] Sale price hits $900,000. [d1] The bottom $250,000 band comes from depreciation deductions; that is where Section 291 and the 25% layer live. [d2] The top $100,000 band is true growth above cost, starting as Section 1231 gain for both sellers.

## Layer 1: Section 1250 excess recapture (excess)

```screen
strip 1
# Section 1250 recaptures only __@ti1 excess depreciation__
cards h=240
- @res ![apartments] __@r27 Residential rental__ ;; Straight-line over 27.5 years // after 1986
- @com ![warehouse] __@c39 Nonresidential building__ ;; Straight-line over 39 years // after 1986
text @zero Straight-line means __@z0* $0 Section 1250 recapture__
--- @qip
strip done 1 @q0 $0 on warehouse
# Two modern cases that __@ti2 still trigger ordinary recapture__
[left 38]
image office 1:1 w=450
[right]
list plain
- @qb __@qb2* Qualified improvement property (QIP)__ // with bonus: excess over straight-line // is __@qb3 Section 1250 ordinary__
- @qex $100,000 QIP bonus minus $20,000 // straight-line = __@q80 $80,000 ordinary__
- @rf __@rf2* Section 179 roof or heating system__: // treated as Section 1245, __@rf3=yellow* 100% recaptured__
```

Step 1 is Section 1250 recapture, which recaptures only [ti1] excess depreciation above straight-line. [res] Post-1986 [r27] residential rentals use 27.5-year straight-line. [com] Post-1986 [c39] commercial buildings use 39-year straight-line. [zero] With zero excess depreciation, both Avery and Grizzly have [z0] $0 of Section 1250 ordinary recapture on this warehouse. [qip] Watch [ti2] two modern exceptions, though. [qb] First, [qb2] qualified improvement property, or QIP, is 15-year interior work eligible for bonus depreciation. Bonus is faster than straight-line, so the excess is [qb3] Section 1250 ordinary income. [qex] On $100,000 of bonus QIP where straight-line would be $20,000, [q80] $80,000 is ordinary recapture and $20,000 moves to the 25% layer. [rf] Second, a commercial roof or heating system expensed under [rf2] Section 179 counts as Section 1245 property, so it is [rf3] 100% recaptured. [q0] On our straight-line warehouse, Layer 1 is zero.

## Layer 2 for a C corporation: Section 291 (corp)

```screen
strip 2
# Grizzly Inc. adds __@ti1 the Section 291 20% slice__
[left 38]
image factory 1:1 w=450
[right]
big @f291 20% of the __@fmin* lesser__ of:
list plain
- @n1 Total gain: __@n1b $350,000__
- @n2 Straight-line depreciation: __@n2b $250,000__
eq @calc 20% × $250,000 = | @c50 ((@o50 **$50,000**)) ordinary
text @rem Remaining __@r300 $300,000__ is Section 1231 gain
--- @lowp
strip 2
# Exam trap: __@ti2 check a lower sale price__
table Grizzly Inc.'s warehouse | Sold for $900,000 | Sold for $650,000
- @t1 Realized gain | $350,000 | ((@g100 $100,000))
- @t2 Straight-line depreciation | 250,000 | 250,000
- @t3 Lesser of the two | $250,000 | ((@m100 $100,000))
- @t4 Section 291 ordinary, 20% | ((@o50b $50,000)) | ((@o20 $20,000))
- @t5 (total) Section 1231 gain | $300,000 | $80,000
text @err Never take 20% of __@err2=yellow* the whole $350,000 gain__
--- @why291
strip 2
# Why Section 291 matters at a __@ti3 flat 21% rate__
[left 38]
image tilted-scale 1:1 w=460
[right]
big @cap C corporations deduct capital losses // __@cap2=yellow* only against capital gains__
list plain
- @ok Net Section 1231 gain __@ok2 can absorb__ // a capital loss carryover
- @no Section 291 ordinary income __@no2=yellow cannot__
- @cost Losing $50,000 of offset costs // __@cost2 $10,500__ more tax at 21%
```

Now the two sellers split. For Grizzly Inc., [ti1] Section 291 adds an ordinary slice. [f291] Take 20% of the [fmin] lesser of [n1] realized gain, [n1b] $350,000, [n2] or straight-line depreciation, [n2b] $250,000. [calc] Here, 20% times $250,000 equals [c50] [o50] $50,000 of ordinary income. [rem] The remaining [r300] $300,000 is Section 1231 gain. [lowp] Watch the exam trap on [ti2] a lower sale price. Sold for $650,000, [t1] gain is only [g100] $100,000 [t2] against $250,000 of depreciation. [t3] The lesser number is [m100] $100,000, [t4] so Section 291 is [o20] $20,000 ordinary [t5] and $80,000 Section 1231. [err] At $900,000, [o50b] $50,000 is right; never take 20% of [err2] the whole $350,000 gain. [why291] Why does that matter at a [ti3] flat 21% rate? [cap] Because corporations deduct capital losses [cap2] only against capital gains. [ok] Net Section 1231 gain [ok2] absorbs a capital loss carryover; [no] Section 291 ordinary income [no2] cannot. [cost] Losing $50,000 of offset costs [cost2] $10,500 in real tax.

## Layer 2 for an individual: the 25% layer (indiv)

```screen
strip 2
# Avery keeps all $350,000 in __@ti1 Section 1231__
[left 38]
image depreciation-recapture-bars 1:1 w=450
[right]
big @u0 No Section 291 for individuals
list plain
- @u1 Depreciation band: __@u1b* unrecaptured Section 1250__ // taxed up to __@u1c 25%__
- @u2 Growth above cost: taxed at // __@u2b 0%, 15%, or 20%__
- @still Both layers are __@st2* still Section 1231 gain__
--- @avstack
strip 2
# Split Avery's $350,000 at __@ti2 original cost__
stack max=350000 Avery's $350,000 Section 1231 gain
- @u25 green 250000 __@u25b* $250,000__ ;; Unrecaptured Section 1250, max 25%
- @u15 gray 100000 __@u15b $100,000__ ;; Regular capital gain, 0%, 15%, or 20%
eq @uf Formula: | @uf2 min(Gain, Depreciation) - §1250 recapture = __@uf3 $250,000__
--- @sxs
strip done 2 @gr291 Split by entity
# __@ti3 Side by side__, before netting and lookback
svg h=500
<g data-at="avh"><text x="240" y="34" text-anchor="middle" font-weight="500">Avery, individual</text></g>
<g data-at="grh"><text x="1020" y="34" text-anchor="middle" font-weight="500">Grizzly Inc., C corp.</text></g>
<column x="100" y="70" width="260" height="100" class="gray" data-at="avtop" />
<text x="390" y="128" data-at="avtop">$100,000 at 0/15/20%</text>
<column x="100" y="176" width="260" height="250" class="dark" data-at="avmid" />
<text x="390" y="308" data-at="avmid">$250,000 at max 25%</text>
<text x="230" y="476" text-anchor="middle" class="ax" data-at="av0">$0 ordinary</text>
<column x="880" y="70" width="260" height="300" class="gray" data-at="grtop" />
<text x="1170" y="226" data-at="grtop">$300,000 §1231</text>
<column x="880" y="376" width="260" height="50" class="green" data-at="gr291" />
<text x="1170" y="410" data-at="gr291" font-weight="500">$50,000 ordinary</text>
<text x="1010" y="476" text-anchor="middle" class="ax" data-at="gr291">Section 291</text>
```

Now switch to Avery, our sole proprietor. [u0] Section 291 does not touch individuals, partnerships, or S corporations, [ti1] so Avery's entire $350,000 enters Section 1231. [u1] Inside it, the depreciation band becomes [u1b] unrecaptured Section 1250 gain, taxed up to [u1c] 25%. [u2] Growth above cost gets [u2b] 0%, 15%, or 20% rates. [still] Crucially, both pieces are [st2] still Section 1231 gain, not ordinary income. [avstack] See the split at [ti2] original cost. [uf] The formula takes the [uf2] lesser of gain or total depreciation minus Section 1250 recapture, giving [uf3] $250,000. [u25] That [u25b] $250,000 sits in the 25% layer, [u15] and [u15b] $100,000 sits at regular capital rates. [sxs] Compare both sellers [ti3] side by side before netting. [avh] Avery has [av0] zero ordinary income, [avmid] $250,000 at up to 25%, [avtop] and $100,000 at regular capital rates. [grh] Grizzly has [gr291] $50,000 of Section 291 ordinary income [grtop] and $300,000 of Section 1231 gain.

## Section 1231 netting caps the 25% layer (netting)

```screen
strip 3
# What if Avery also sells __@ti1 business land at a loss__?
table Avery's Section 1231 netting | Case A | Case B
- @r1 Warehouse gain | $350,000 | $350,000
- @r2 Business land loss | ((@la=black (60,000))) | ((@lb=black (150,000)))
- @r3 (total) Net Section 1231 gain | ((@na $290,000)) | ((@nb $200,000))
- @r4 Max 25% layer | ((@c25a $250,000)) | ((@c25b $200,000))
- @r5 0%, 15%, or 20% layer | ((@c15a $40,000)) | ((@c15b $0))
--- @caprule
strip done 3 @net2 Cap at net gain
# The 25% layer cannot exceed __@ti2 net Section 1231 gain__
[left 38]
image farmland 1:1 w=450
[right]
list plain
- @net1 A smaller land loss trims // __@net1b the 0%, 15%, or 20% layer first__
- @net2 Net gain below $250,000 // __@net2b* caps the 25% layer__
- @net3 Net Section 1231 loss? __@net3b* All ordinary__, // and no 25% tax applies
```

Now see what happens in Section 1231 netting if Avery also sells [ti1] business land held more than one year at a loss. [r1] The warehouse brings $350,000 of Section 1231 gain, with $250,000 tagged as unrecaptured Section 1250 gain. [r2] In Case A, a [la] $60,000 land loss leaves [r3] [na] $290,000 of net Section 1231 gain. [r4] Does that $60,000 loss reduce the 25% layer? No! Because $290,000 still exceeds $250,000, Avery keeps [c25a] $250,000 in the 25% layer, [r5] and regular capital gain drops from $100,000 to [c15a] $40,000. Now look at Case B: a [lb] $150,000 land loss cuts net Section 1231 gain to [nb] $200,000, which is below $250,000, so the 25% layer is capped at [c25b] $200,000 and [c15b] zero sits at lower rates. [caprule] Keep that rule clear: [ti2] the 25% layer can never exceed net Section 1231 gain. [net1] A small Section 1231 loss trims [net1b] the lower-rate layer first. [net2] Only when net gain falls below depreciation does it [net2b] cap the 25% layer. [net3] And if business losses beat gains overall, the net Section 1231 loss is [net3b] completely ordinary, wiping out the 25% tax.

## The five-year Section 1231 lookback (lookback)

```screen
strip 4
# Pull the __@ti1 prior five years' returns__
[left 38]
image marked-return 1:1 w=460
[right]
big @lb Nonrecaptured net Section 1231 losses
list plain
- @y2 Two years ago: __@l40 ($40,000)__ // deducted as an ordinary loss
- @y0 No net Section 1231 gains since
- @rule Current net gain turns __@r2* ordinary__ // up to __@r40 $40,000__
--- @avlb
strip 4
# For Avery, lookback cuts __@ti2 $40,000 from net gain__
bridge h=310 max=380000 $
- @b1 (start) Net Section 1231 gain | ((@v1 350,000))
- @b2 Lookback, ordinary | ((@v2 -40,000))
- @b3 (total) Long-term capital gain | ((@v3 310,000))
text @ord2 Lookback recapture always comes out of __@ord3* the 25% layer first__
--- @av25
strip 4
# Avery's __@ti3 25% layer drops__ from $250,000 to $210,000
[left 38]
image calendar 1:1 w=450
[right]
table Avery's $310,000 capital gain | Amount
- @t1 Unrecaptured Section 1250 ($250k - $40k) | ((@a210 $210,000))
- @t2 Regular capital gain, 0%, 15%, or 20% | ((@a100=black $100,000))
- @t3 (total) Total capital gain | $310,000
--- @grlb
strip done 4 @g260 $40,000 ordinary
# For Grizzly Inc., lookback __@ti4 stacks on Section 291__
table Grizzly Inc.'s $350,000 gain | Ordinary | Section 1231
- @g1 After Section 291 | $50,000 | $300,000
- @g2 Five-year lookback recapture | ((@gl +40,000)) | ((@gl2=black (40,000)))
- @g3 (total) __@g3b=arrow Final character__ | ((@g90 $90,000)) | ((@g260 $260,000))
text @gone The $40,000 prior loss is now __@gone2 fully recaptured__
```

Return to our clean $350,000 warehouse gain and apply the five-year lookback rule. [ti1] Always pull the prior five years' tax returns before calling any Section 1231 gain capital. [lb] Suppose both sellers deducted a [y2] [l40] $40,000 net Section 1231 loss as an ordinary loss two years ago, [y0] with no Section 1231 gains since. [rule] Under the lookback rule, the first [r40] $40,000 of this year's net Section 1231 gain turns into [r2] ordinary income, paying back that earlier ordinary deduction. [avlb] Watch how that flows for Avery. [b1] Starting at [v1] $350,000, [b2] [ti2] pull [v2] $40,000 as ordinary lookback, [b3] leaving [v3] $310,000 of long-term capital gain. [ord2] Here is the ordering rule the exam tests: lookback recapture always comes out of [ord3] the 25% layer first, not the lower-rate layer. [av25] So Avery's [ti3] 25% layer drops [t1] from $250,000 down to [a210] $210,000, [t2] while the regular capital gain layer stays untouched at [a100] $100,000, [t3] totaling $310,000. [grlb] Now do Grizzly Inc., where lookback [ti4] stacks right on top of Section 291. [g1] Starting with $50,000 ordinary and $300,000 Section 1231, [g2] lookback shifts [gl] $40,000 out of [gl2] Section 1231 into ordinary income. [g3] [g3b] Grizzly finishes with [g90] $90,000 ordinary and [g260] $260,000 long-term capital gain. [gone] For both sellers, the old $40,000 loss is now [gone2] fully recaptured and clears out of future lookbacks.

## Final scorecard and stock loss ordering (final)

```screen
strip off
# __@ti1 Complete scorecard__: Avery vs. Grizzly Inc.
table Same $350,000 gain, $40,000 lookback | Avery | Grizzly Inc.
- @f1 Excess Section 1250 recapture | $0 | $0
- @f2 Corporate Section 291, 20% | 0 | ((@c50 $50,000))
- @f3 Five-year Section 1231 lookback | ((@a40 $40,000)) | ((@c40 $40,000))
- @f4 Unrecaptured Section 1250, max 25% | ((@a210 $210,000)) | 0
- @f5 Regular Section 1231 capital gain | ((@a100 $100,000)) | ((@c260 $260,000))
- @f6 (double) __@f6b=arrow Total gain__ | $350,000 | $350,000
--- @k1
# Partnerships and S corporations pass __@ti4 layers to K-1__
[left 38]
image partners 4:3 w=480
[right]
big @pt Entity stops after recapture
list plain
- @pt1 Section 1231 gain and __@pt1b* unrecaptured §1250__ // pass through separately on Schedule K-1
- @pt2 Each owner nets with __@pt2b* their own sales__ // and their own 5-year lookback history
--- @stock
# One more Schedule D rule: __@ti2 stock losses__
[left 38]
image share-drop 1:1 w=450
[right]
big @st If Avery also has a stock loss
list plain
- @st1 __@st1b* Short-term loss__ or carryover: // cuts __@st1c the 25% layer first__
- @st2 __@st2b* Current long-term loss__: // cuts __@st2c=yellow the 0%, 15%, or 20% layer first__
--- @forms
# Where every layer lands on __@ti3 the tax return__
[left 38]
image tax-return 1:1 w=460
[right]
list plain
- @fm1 __@fm1b* Form 4797, Part III__: computes // Section 1250 and Section 291
- @fm2 __@fm2b* Form 4797, Part I__: nets Section 1231 // and applies the 5-year lookback
- @fm3 __@fm3b* Schedule D__: receives net capital gain // and reports the 25% layer
```

See [ti1] the complete scorecard side by side. [f1] Neither seller has excess Section 1250 recapture on a post-1986 straight-line building. [f2] Grizzly adds [c50] $50,000 under Section 291. [f3] Both convert [a40] [c40] $40,000 to ordinary income under the lookback. [f4] Avery's 25% layer lands at [a210] $210,000, [f5] with [a100] $100,000 at regular capital rates, while Grizzly holds [c260] $260,000 capital gain. [f6] [f6b] Both columns foot cleanly to $350,000. [k1] What if a partnership or S corporation sold the warehouse instead? [pt] Pass-through entities compute ordinary recapture at the entity level, then pass [ti4] [pt1] Section 1231 gain and [pt1b] unrecaptured Section 1250 gain through separately on Schedule K-1. [pt2] Each owner combines that K-1 gain with [pt2b] their own Section 1231 sales and checks their own five-year lookback history, even if the entity itself never had a loss. [stock] One last Schedule D rule for individuals with [ti2] stock losses: [st] [st1] a [st1b] short-term loss or any capital loss carryover offsets highest-rate gains first, trimming [st1c] the 25% layer before lower-rate gains. [st2] By contrast, a [st2b] current-year long-term stock loss belongs to the lower-rate group, so it cuts [st2c] the 0%, 15%, or 20% layer first. [forms] Finally, map every layer onto [ti3] the return. [fm1] Depreciated buildings sold at a gain start in [fm1b] Form 4797, {Part III|Part three}. [fm2] Remaining gain flows to [fm2b] Part I for netting and lookback. [fm3] Net capital gain lands on [fm3b] Schedule D, where individuals report the 25% layer separately.

## The whole thing on one screen (recap)

```screen
strip off
# Every layer on a building, __@ti1 in order__
recap
- @r1 :building-2: Excess Section 1250 | @r1b __@z1* $0 after 1986__; watch QIP bonus and §179
- @r2 :percent: Corporate Section 291 | @r2b __@z2* 20% of lesser__ of gain or straight-line
- @r3 :layers: Individual 25% layer | @r3b Unrecaptured §1250 is __@z3* still §1231 gain__
- @r4 :trending-up: Above original cost | @r4b Regular §1231 capital gain at __@z4* 0%, 15%, or 20%__
- @r5 :history: Five-year lookback | @r5b Cuts __@z5=yellow* the 25% layer first__ for individuals
- @r6 :table-2: Schedule D stock losses | @r6b Short-term cuts __@z6* 25% first__; long-term lower rates
```

Here is the full sequence [ti1] in order. [r1] Check excess Section 1250 first: [r1b] [z1] zero on post-1986 straight-line buildings unless QIP bonus or Section 179 applies. [r2] For C corporations, [r2b] Section 291 takes [z2] 20% of the lesser of gain or straight-line depreciation as ordinary. [r3] For individuals, [r3b] unrecaptured Section 1250 gain is taxed up to 25% and is [z3] still Section 1231 gain. [r4] Growth above cost [r4b] gets [z4] 0%, 15%, or 20% rates. [r5] The five-year lookback [r5b] pulls from [z5] the 25% layer first. [r6] And on Schedule D, [r6b] short-term losses and carryovers cut [z6] the 25% layer first.

## Where to go next (outro)

Check who owns the building, split the gain at original cost, and run the layers in order. [links] The full chapter is free on cpabear.com, along with practice questions and a simulation on asset dispositions. [next] Next, we step into the reviewer's seat and clear every diagnostic message on a C corporation's draft disposition schedule. [date] See you there.
