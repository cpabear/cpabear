---
number: 12.11
title: A loss sold to family, // and what happens next
subtitle: Three resale zones under Section 267, plus Section 1239
bear: books
voice: Rob
spoken: shine
strip: Loss disallowed | Three resale zones | Two traps | Section 1239
links: Related Party Transactions: the chapter, practice questions, and a simulation
---

## Disallowed loss, and what happens next (hook)

```screen
# Section 267 blocks a related loss, __@ti1 even at fair value__
[left 38]
image family-papers 1:1 w=460
[right]
big @open Elena sells land to her brother Marcus
list plain
- @b1 Elena's cost basis: __@b1b $100,000__
- @b2 Sold to Marcus for fair value: __@b2b $70,000__
- @b3 Elena's $30,000 loss: __@b3b=yellow* disallowed__
--- @shield
# Marcus gets a __@ti2 gain shield__, not Elena's basis
[left 38]
image qsbs-exclusion-shield 2:3 w=330
[right]
big @what What happens when Marcus resells?
list plain
- @sh1 Marcus's basis is his cost: __@sh1b* $70,000__
- @sh2 Elena's $30,000 loss can __@sh2b* only reduce a gain__ // on resale to an outsider
- @sh3 It can __@sh3b=yellow* never create or increase a loss__
```

When you sell property at a loss to a family member or a controlled company, [ti1] Section 267 disallows the loss completely, even at fair market value. [open] Elena owns investment land [b1] with a [b1b] $100,000 basis. [b2] She sells it to her brother Marcus for its [b2b] $70,000 fair market value. [b3] Siblings are related under Section 267, so Elena's $30,000 loss is [b3b] disallowed, with zero deduction and no carryforward. [shield] What happens next when Marcus resells that property, whether land, a building, or stock? [what] [sh1] Marcus takes his [sh1b] $70,000 cost as his basis, not Elena's $100,000. [sh2] Yet he holds Elena's $30,000 loss like a [ti2] gain shield that can [sh2b] reduce a gain on resale to an outsider. [sh3] It can [sh3b] never create or increase a loss. [title] In this video, we'll trace Marcus's resale across [zones] three price zones and [summary] compare all three side by side, check [traps] holding periods and gifts, contrast [spouses] spouses and controlled groups, then turn to gains under [ordinary] Section 1239 and see [limits] where Section 1239 stops.

## The three resale price zones (zones)

```screen
strip done 1 @b100 $30,000 disallowed
# Mark __@ti1 two price boundaries__: $70,000 and $100,000
svg h=440
<line x1="80" y1="240" x2="1500" y2="240" stroke="var(--text)" stroke-width="4" />
<g data-at="z3"><rect x="80" y="152" width="440" height="72" fill="var(--tint)" /><text x="300" y="198" text-anchor="middle" font-weight="500">Zone 3: below $70,000</text><text class="ax" x="300" y="314" text-anchor="middle">Only Marcus's new loss</text><text class="ax" x="300" y="360" text-anchor="middle">$30,000 vanishes</text></g>
<g data-at="z2"><rect x="520" y="152" width="460" height="72" fill="var(--line)" /><text x="750" y="198" text-anchor="middle" font-weight="500">Zone 2: dead zone</text><text class="ax" x="750" y="314" text-anchor="middle">$0 gain, $0 loss</text><text class="ax" x="750" y="360" text-anchor="middle">Leftover loss vanishes</text></g>
<g data-at="z1"><rect x="980" y="152" width="520" height="72" fill="var(--green)" opacity="0.22" /><text x="1240" y="198" text-anchor="middle" font-weight="500">Zone 1: above $100,000</text><text class="ax" x="1240" y="314" text-anchor="middle">Gain minus $30,000</text><text class="ax" x="1240" y="360" text-anchor="middle">Full shield used</text></g>
<line x1="520" y1="126" x2="520" y2="265" stroke="var(--text)" stroke-width="4" />
<g data-at="b70"><text x="520" y="66" text-anchor="middle" font-weight="500">$70,000</text><text class="ax" x="520" y="110" text-anchor="middle">Marcus's cost</text></g>
<line x1="980" y1="126" x2="980" y2="265" stroke="var(--text)" stroke-width="4" />
<g data-at="b100"><text x="980" y="66" text-anchor="middle" font-weight="500">$100,000</text><text class="ax" x="980" y="110" text-anchor="middle">Elena's cost</text></g>
--- @s1
strip 2
# Zone 1: resale __@ti2 above Elena's $100,000 cost__
[left 38]
image scale 1:1 w=450
[right]
table Marcus sells for $120,000 | Amount
- @a1 Amount realized | $120,000
- @a2 Marcus's cost basis | (70,000)
- @a3 Realized gain | ((@rg50 $50,000))
- @a4 Less Elena's disallowed loss | ((@dl30 (30,000)))
- @a5 (total) __@a5b=arrow Recognized gain__ | ((@g20 $20,000))
text @fam Family paid $100,000, sold for $120,000: __@f20 $20,000 true gain__
--- @s2
strip 2
# Zone 2: __@ti3 the dead zone__ between $70,000 and $100,000
[left 38]
image wall 1:1 w=450
[right]
table Marcus sells for $90,000 | Amount
- @c1 Amount realized | $90,000
- @c2 Marcus's cost basis | (70,000)
- @c3 Realized gain | ((@cg20 $20,000))
- @c4 Disallowed loss used | ((@cu20 (20,000)))
- @c5 (total) __@c5b=arrow Recognized gain or loss__ | ((@c0 $0))
text @van Unused __@van2=yellow* $10,000__ of Elena's loss vanishes forever
--- @s3
strip done 2 @l10 Three zones
# Zone 3: resale __@ti4 below Marcus's $70,000 cost__
[left 38]
image share-drop 1:1 w=450
[right]
table Marcus sells for $60,000 | Amount
- @e1 Amount realized | $60,000
- @e2 Marcus's cost basis | (70,000)
- @e3 (total) __@e3b=arrow Marcus's recognized loss__ | ((@l10 ($10,000)))
note @e4 Elena's __@e4b=yellow* $30,000__ loss vanishes forever ;; Neither Elena nor Marcus can ever deduct it.
```

Draw [ti1] two boundaries on a single line. [b70] At $70,000 sits Marcus's purchase price. [b100] At $100,000 sits Elena's original cost. Those divide Marcus's future sale into three zones: [z1] above $100,000, [z2] the dead zone in the middle, [z3] and below $70,000. Test a resale price in each zone. [s1] Zone 1: Marcus sells to an outsider for $120,000, [ti2] above Elena's original cost. [a1] [a2] Subtracting his $70,000 basis leaves [a3] a [rg50] $50,000 realized gain. [a4] Elena's [dl30] $30,000 disallowed loss cuts it down [a5] [a5b] to [g20] $20,000 recognized gain. [fam] Together, the family paid $100,000 and sold for $120,000, so the IRS taxes [f20] $20,000. [s2] Zone 2: [ti3] the dead zone, selling for $90,000. [c1] [c2] [c3] Marcus realizes [cg20] $20,000 of gain, [c4] wiped out by [cu20] $20,000 of Elena's loss, [c5] [c5b] leaving [c0] zero gain and zero loss. [van] The unused [van2] $10,000 vanishes forever. [s3] Zone 3: selling for $60,000, [ti4] below Marcus's cost. [e1] [e2] [e3] [e3b] Marcus deducts only his own [l10] $10,000 loss. [e4] Elena's entire [e4b] $30,000 loss expires worthless.

## Three resale zones, side by side (summary)

```screen
strip 2
# Compare __@ti1 all three resale prices__ at once
table Resale price | $120,000 | $90,000 | $60,000
- @u1 Marcus's realized gain or (loss) | $50,000 | $20,000 | ($10,000)
- @u2 Disallowed loss used | (30,000) | (20,000) | 0
- @u3 (total) __@u3b=arrow Marcus recognizes__ | ((@m20 $20,000)) | ((@m0 $0)) | ((@m10 ($10,000)))
- @u4 Disallowed loss permanently lost | $0 | ((@v10=black $10,000)) | ((@v30=black $30,000))
text @any Covers __@any2* any property__: land, stock, equipment, and cryptocurrency
--- @who267
strip 2
# Quick check: who is __@ti2 related under Section 267__?
[left 38]
image shareholders 4:3 w=480
[right]
list plain
- @f1 __@f1b* Family__: siblings, spouse, ancestors, // and lineal descendants
- @f2 __@f2b=yellow* Not family__: aunts, uncles, nieces, // nephews, cousins, and in-laws
- @f3 __@f3b* Entities__: more than 50% ownership, // direct plus constructive
```

Compare [ti1] all three resale prices at once. [u1] Realized gain or loss always starts from Marcus's $70,000 cost basis. [u2] Elena's $30,000 shield offsets gain dollar for dollar down to zero, then stops. [u3] [u3b] At $120,000, Marcus reports [m20] $20,000 of gain. At $90,000, he reports [m0] zero gain and zero loss. At $60,000, he reports only his own [m10] $10,000 loss. [u4] Look at the bottom row: [v10] $10,000 vanishes in the dead zone, and [v30] all $30,000 vanishes below $70,000. [any] Remember Section 267 reaches [any2] any property, including land, equipment, stock, and cryptocurrency. By contrast, the wash sale rule under Section 1091 reaches only stock and securities, not digital assets like bitcoin. Selling bitcoin at a loss on an exchange and buying it back four days later is allowed today, yet selling bitcoin at a loss directly to your brother is still disallowed under Section 267. [who267] Always verify first whether the buyer is actually [ti2] related under Section 267. [f1] [f1b] Family covers brothers and sisters, spouses, parents and grandparents, and children and grandchildren. [f2] The exam loves the ones who are [f2b] not family: aunts, uncles, nieces, nephews, cousins, and in-laws. A loss on a sale to a brother-in-law or an uncle is allowed. [f3] For [f3b] corporations and partnerships, related means owning more than 50% directly and constructively.

## Two traps: holding period and later gifts (traps)

```screen
strip 3
# Trap 1: Marcus's __@ti1 holding period starts fresh__
[left 38]
image calendar 1:1 w=450
[right]
big @hp Elena's 6 years do __@hp2=yellow* not carry over__
list plain
- @h1 Marcus's basis is his __@h1b cost__, // not Elena's basis
- @h2 Resold 8 months later for $120,000: // $20,000 is __@h2b=yellow* short-term capital gain__
- @h3 Unlike a wash sale under Section 1091, // where basis adds and __@h3b holding period tacks__
--- @gift
strip done 3 @g50 Shield stays with Marcus
# Trap 2: __@ti2 a later gift destroys the shield__
[left 38]
image gift 1:1 w=450
[right]
big @only Only __@on2* the original buyer__ can use Elena's loss
list plain
- @g1 Marcus gifts the land to his daughter // instead of selling it
- @g2 She takes his __@g2b $70,000__ carryover basis
- @g3 Sold for $120,000: she pays tax // on the full __@g3b=yellow* $50,000__ gain
```

Now watch two favorite exam traps after the related sale. [ti1] Trap 1 is the buyer's holding period. [hp] Even though Elena owned the land for six years, her holding period does [hp2] not carry over to Marcus. [h1] Why? Because Marcus took a [h1b] cost basis of $70,000, not a carryover basis, so his holding clock starts fresh on the day he buys from Elena. [h2] If he resells eight months later for $120,000, his $20,000 recognized gain is [h2b] short-term capital gain, taxed at ordinary rates instead of lower long-term rates. [h3] Don't confuse this with a Section 1091 wash sale, where the disallowed loss is added directly into the new shares' basis and [h3b] the old holding period tacks on. [gift] Trap 2 is what happens if Marcus [ti2] gives the land away instead of selling it. [only] The law allows [on2] only the original related buyer to use the seller's disallowed loss, and only in a taxable sale or exchange. [g1] Suppose Marcus gifts the land to his daughter. [g2] Under the gift rules, she takes his [g2b] $70,000 carryover basis, with no gain shield attached. [g3] When she later sells for $120,000, she owes tax on [g50] [g3b] the full $50,000 gain, and Elena's $30,000 loss is gone forever.

## Spouses and controlled groups differ (spouses)

```screen
strip 3
# Sales between __@ti1 spouses__ follow Section 1041
[left 38]
image couple 1:1 w=450
[right]
table Sold at $60,000 | Brother (§267) | Spouse (§1041)
- @sp1 Elena recognizes | $0 | $0
- @sp2 Buyer's basis | $70,000 | ((@spb $100,000))
- @sp3 Holding period | Fresh | __@spt* Tacks Elena's__
- @sp4 (total) Loss at $60,000 | ((@sl10=black ($10,000))) | ((@sl40 ($40,000)))
--- @cg
strip 3
# Two corporations in a __@ti2 controlled group__ defer losses
[left 38]
image factory 1:1 w=450
[right]
big @def Not permanently disallowed: __@def2* deferred__
list plain
- @cg1 Polar Inc. owns 80% of Grizzly Inc. // and sells land at an $80,000 loss
- @cg2 Polar Inc. deducts the __@cg2b* $80,000 loss__ // when Grizzly Inc. sells to an outsider
- @cg3 Grizzly Inc. still reports // its own gain or loss
```

Two close cousins work completely differently from a sibling sale. [ti1] First, sales between spouses, or former spouses within one year after divorce, follow Section 1041 instead of Section 267. Had Elena sold that exact $100,000 land for $70,000 to her husband instead of her brother, [sp1] she still recognizes zero gain or loss. [sp2] Under Section 1041, though, her husband takes her full [spb] $100,000 carryover basis even though value is below basis, [sp3] and his holding period [spt] tacks onto Elena's six years. [sp4] So when he later sells to an outsider for $60,000, he deducts the full [sl40] $40,000 long-term capital loss, compared to Marcus's [sl10] $10,000. Between spouses, nothing vanishes. [cg] Second, losses between two corporations in the same [ti2] controlled group are [def] [def2] deferred, not permanently disallowed. [cg1] If Polar Inc. owns 80% of Grizzly Inc. and sells land to Grizzly at an $80,000 loss, [cg2] Polar keeps that [cg2b] $80,000 loss and deducts it later when Grizzly sells the land outside the group, [cg3] while Grizzly reports its own gain or loss from its purchase price.

## Section 1239: capital gain turned ordinary (ordinary)

```screen
strip 4
# Flip from losses to gains: __@ti1 Section 1239__
[left 38]
image tilted-scale 1:1 w=450
[right]
big @why Stopping the basis step-up game
list plain
- @w1 Without Section 1239: owner pays // __@w1b lower capital gain rates__ on a building
- @w2 Controlled company depreciates // the __@w2b stepped-up basis__ against ordinary income
- @w3 Section 1239 blocks it: __@w3b* entire gain is ordinary__
--- @bldg
strip 4
# Marcus sells a building to __@ti2 Kodiak Corp.__
[left 38]
image warehouse 1:1 w=450
[right]
big @own Marcus owns __@o60* 60%__ of Kodiak Corp.
list plain
- @own2 25% directly + 35% through his daughter // exceeds __@o50 50%__ control
- @m1 Building cost $300,000 - $80,000 // straight-line = __@m1b $220,000__ basis
- @m2 Sold for $400,000: __@mg* $180,000__ gain
--- @bldg2
strip 4
# Section 1239 turns __@ti3 all $180,000 ordinary__
stack max=180000 Sold to an unrelated buyer
- @m3 dark 80000 __@m3a $80,000__ ;; Unrecaptured §1250, max 25%
- @m3b gray 100000 __@m3c $100,000__ ;; Regular capital gain, 0/15/20%
stack max=180000 Sold to Kodiak Corp. under Section 1239
- @m4 green 180000 __@mo* $180,000__ ;; __@mob* All ordinary income__
--- @inst
strip 4
# Section 1239 also __@ti4 blocks installment deferral__
[left 38]
image contract 1:1 w=450
[right]
big @i1 All __@i1b* $180,000__ taxed in Year 1
list plain
- @i2 No installment method on depreciable // sales to a controlled entity
- @i3 Exception only if __@i3b=yellow tax avoidance__ // was not a principal purpose
```

Now flip the coin from losses to gains. [ti1] Section 1239 targets depreciable property sold at a gain to a controlled entity. [why] Think about why Congress wrote this rule. [w1] Without Section 1239, an owner could sell an appreciated building to his own corporation, pay [w1b] lower capital gain rates, [w2] and let the corporation depreciate [w2b] the higher stepped-up basis against ordinary income. [w3] Section 1239 stops that trade: [w3b] the entire gain becomes ordinary income. [bldg] Run the numbers for Marcus selling a commercial building, excluding land, to [ti2] Kodiak Corp., which will depreciate it in its business. [own] [own2] Marcus owns 25% directly and 35% constructively through his daughter, giving him [o60] 60%, well above [o50] 50%. [m1] The building cost $300,000 with $80,000 of straight-line depreciation, leaving a [m1b] $220,000 basis. [m2] Sold for $400,000, his gain is [mg] $180,000. [bldg2] Compare the two buyers side by side. Sold to an unrelated buyer, [m3] [m3a] $80,000 sits at the 25% cap [m3b] and [m3c] $100,000 gets regular 0%, 15%, or 20% capital gain rates. [m4] Sold to Kodiak Corp., Section 1239 turns [ti3] [mo] all $180,000 into [mob] ordinary income. [inst] Worse yet, a companion rule [ti4] blocks the installment method on depreciable sales to a controlled entity. [i1] All [i1b] $180,000 is treated as received in Year 1, [i2] [i3] unless Marcus proves [i3b] tax avoidance was not a principal purpose.

## Where Section 1239 stops (limits)

```screen
strip 4
# Boundary 1: __@ti1 land is never depreciable__
[left 38]
image farmland 1:1 w=450
[right]
big @lnd Suppose Marcus sells land with the building
list plain
- @l1 Land gain: $50,000 to Kodiak Corp.
- @l2 Land cannot be depreciated by the buyer
- @l3 Section 1239 __@l3b=yellow* does not apply__: // stays __@l3c* Section 1231 capital gain__
--- @part
strip 4
# Boundary 2: __@ti2 two big attribution differences__
[left 38]
image partners 4:3 w=480
[right]
list plain
- @pa1 Direct sales between siblings, parents, // or children: __@pa1b=yellow* no entity, no §1239__
- @pa2 Partner attribution applies to §267, // __@pa2b=yellow* not to Section 1239__
--- @who1239
strip done 4 @diff Compare both rules
# Side by side: __@ti3 Section 267 vs. Section 1239__
table tight Related-party rule | Section 267 | Section 1239
- @p1 Sibling to sibling directly | __@p1a Yes__ | __@p1b=yellow* No__
- @p2 Person and >50% entity | Yes | __@p2b* Yes__
- @p3 Two >50% entities, same owner | Yes | __@p3b* Yes__
- @p4 Partner attribution rule | __@p4a Yes__ | __@p4b=yellow* No__
- @p5 Property covered | Any property | __@p5b* Depreciable by buyer__
```

Section 1239 is harsh, so the exam loves testing where it stops. First, [ti1] land is never depreciable. [lnd] [l1] Suppose Marcus also sells the land under the building to Kodiak Corp. at a $50,000 gain. [l2] Because Kodiak cannot depreciate land, [l3] Section 1239 [l3b] does not apply, and that $50,000 stays [l3c] Section 1231 capital gain. [part] Second, watch [ti2] two big attribution differences between losses and gains. [pa1] Direct sales between siblings, parents, or children have [pa1b] no entity and no Section 1239. [pa2] And while Section 1239 uses family and entity attribution, it drops the partner attribution rule: a business partner's shares can push you past 50% for a Section 267 loss, [pa2b] not for a Section 1239 gain. [who1239] Put [ti3] Section 267 and Section 1239 side by side. [diff] [p1] Sibling to sibling directly: [p1a] yes for losses, [p1b] no for gains. [p2] A person and a more-than-50%-controlled corporation or partnership? [p2b] Yes for both. [p3] Two entities controlled by the same person? [p3b] Yes for both, and trusts or estates with beneficiaries count too. [p4] Partner attribution? [p4a] Yes for Section 267, [p4b] no for Section 1239. [p5] And Section 267 reaches any property, while Section 1239 reaches only property [p5b] depreciable in the buyer's hands.

## The whole thing on one screen (recap)

```screen
strip off
# Related-party sales, __@ti1 in six rules__
recap
- @r1 :ban: Section 267 loss | @r1b Disallowed at fair value; buyer takes __@z1* cost basis__
- @r2 :layers: Three resale zones | @r2b Above cost __@z2* cuts gain__; middle __@z3* $0__; below __@z4=yellow* vanishes__
- @r3 :calendar: Holding and gifts | @r3b Buyer's clock __@z5=yellow* starts fresh__; gift kills shield
- @r4 :users: Spouses under §1041 | @r4b Carryover basis and __@z6* tacked holding period__
- @r5 :building-2: Section 1239 gain | @r5b Depreciable sale to __@z7* >50% entity__: all ordinary
- @r6 :scale: §1239 boundaries | @r6b Skips land, direct relatives, and __@z8=yellow* partner rule__
```

Keep all six rules [ti1] on one screen. [r1] Section 267 disallows related losses even at fair value; [r1b] the buyer takes [z1] cost basis. [r2] On resale, [r2b] selling above the seller's cost [z2] cuts gain, the dead zone produces [z3] zero, and selling below cost means the disallowed loss [z4] vanishes forever. [r3] Remember [r3b] the buyer's holding period [z5] starts fresh, and a gift kills the shield. [r4] Spouses follow Section 1041 with carryover basis and [r4b] [z6] tacked holding periods. [r5] Section 1239 turns depreciable gains to [r5b] a [z7] more-than-50%-controlled entity completely ordinary, with no installment deferral. [r6] And Section 1239 skips [r6b] land, direct sales between relatives, and [z8] the partner attribution rule.

## Where to go next (outro)

Draw the two basis boundaries for every related-party loss, and check whether the buyer is a controlled entity before calling a building's gain capital. [links] The full chapter is free on cpabear.com, along with practice questions and a simulation on related party transactions. Keep practicing with the questions and simulations on cpabear.com so every TCP property rule feels second nature on exam day. [date] See you there.
