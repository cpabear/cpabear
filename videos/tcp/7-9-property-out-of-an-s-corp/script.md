---
number: 7.9
title: Property out of // an S corporation
subtitle: Deemed sales, basis ordering, and when a loss counts
bear: calculator
voice: Rob
spoken: shine
strip: Appreciated | Depreciated | Liquidation | Liabilities
links: S Corporations: the chapter, practice questions, and a simulation
---

## One way in, another way out (hook)

```screen
# Property leaving an S corp follows __@ti1 two rules__
buckets h=210
- @non ![handover] __@non2* Nonliquidating__ distribution
  - @n1 Appreciated: __@n1b* gain recognized__
  - @n2 Depreciated: __@n2b=yellow* loss disallowed__
- @liq ![closed-office] __@liq2* Complete liquidation__
  - @l1 Appreciated: __@l1b* gain recognized__
  - @l2 Depreciated: __@l2b* loss allowed__ (with limits)
--- @water
# Basis moves in __@ti2 strict order__
[left 38]
image scorp-basis-waterfall 1:1 w=460
[right]
big @ord Gain raises stock basis // __@ord2* before__ the distribution lowers it
list plain
- @w1 Deemed sale gain passes through // on __@w1b Schedule K-1__ first
- @w2 Stock basis drops by // __@w2b* fair market value__
- @w3 Shareholder takes property // at __@w3b* fair market value__
--- @diff
# Going out is the opposite of __@ti3 going in__
[left 38]
image keys 1:1 w=460
[right]
list plain
- @d1 Putting property in (Section 351): // __@d1b carryover basis__, usually no gain
- @d2 Taking property out of an S corp: // __@d2b* deemed sale__ and __@d2c* fresh basis__
```

Putting noncash property into an S corporation is usually tax-free under Section 351. Taking property out works under [ti1] two very different rules, because the law treats the S corporation as if it sold the asset at fair market value. [non] In a [non2] nonliquidating distribution, [n1] appreciated property triggers corporate [n1b] gain, [n2] while depreciated property gets [n2b] no loss. [liq] In a [liq2] complete liquidation, [l1] [l1b] gain [l2] and generally [l2b] loss are both recognized. [water] Across every distribution, [ti2] strict basis ordering keeps an S corporation at a single level of tax, unlike a C corporation. [ord] Corporate gain increases stock basis [ord2] before the distribution reduces it. [w1] First, the deemed-sale gain passes through on [w1b] Schedule K-1. [w2] Next, the payout reduces stock basis by [w2b] fair market value. [w3] And the shareholder takes a fresh [w3b] fair market value basis in the property received. [diff] Keep [ti3] the contrast sharp: [d1] contributions use [d1b] carryover basis, [d2] while distributions trigger a [d2b] deemed sale and give the owner a [d2c] fresh basis. [title] In this video, we'll trace [apprec] appreciated property, [char] Section 1245 character, and [deprec] the vanishing loss on depreciated assets. Then we'll work through [liqgain] liquidating gains, [liqloss] liquidating losses and 5-year guardrails, [debt] mortgages in a liquidation, and [compare] S corporations versus partnerships.

## Appreciated property: the deemed sale (apprec)

```screen
strip 1
# Kodiak Corp. distributes __@ti1 appreciated land__
[left 38]
image farmland 1:1 w=460
[right]
big @ex Tessa owns 100% of Kodiak Corp.
list plain
- @a1 Always an S corp (__@a1b no old C-corp E&P__)
- @a2 Starting stock basis: __@b50 $50,000__
- @a3 Land value __@v90 $90,000__, basis __@c40 $40,000__
- @a4 Deemed gain: __@g50* $50,000__ long-term capital gain
--- @bridge
# The gain raises basis __@ti2 before__ the land lowers it
bridge h=360 $
- @p0 (start) Starting stock basis | 50000
- @p1 Step 1: K-1 gain passes through | ((@p1v +50,000))
- @p2 Step 2: Land distributed at value | ((@p2v=black -90,000))
- @p3 (total) Ending stock basis | ((@p3v 10,000))
text @lb Tessa's basis in the land: __@lb90* $90,000__ (fair market value)
--- @trap
# Never skip __@ti3=yellow Step 1__ on the exam
[left 38]
image scorp-basis-waterfall 1:1 w=460
[right]
table Tessa's stock basis | Right | Wrong
- @t1 Start | $50,000 | $50,000
- @t2 K-1 gain | __@t2r* +50,000__ | __@t2w=yellow Skipped__
- @t3 Land at value | (90,000) | (90,000)
- (total) @t4 Ending basis | ((@t4r $10,000)) | ((@t4w=black $0))
text @err Skipping Step 1 invents a __@err40=yellow* $40,000 fake gain__
```

Start with an ongoing distribution of [ti1] appreciated land. [ex] Tessa owns all of Kodiak Corp., [a1] an S corporation from day one, so it has [a1b] no accumulated E&P from C corporation years. [a2] Her starting stock basis is [b50] $50,000. [a3] Kodiak distributes investment land worth [v90] $90,000 with an adjusted basis of [c40] $40,000. [a4] Kodiak recognizes a deemed-sale gain of [g50] $50,000, which passes through on K-1 as long-term capital gain. [bridge] Watch [ti2] the basis order. [p0] Start at $50,000. [p1] Step one adds the [p1v] $50,000 K-1 gain first, lifting stock basis to $100,000. [p2] Step two subtracts the land's [p2v] $90,000 fair market value, [p3] leaving [p3v] $10,000 of stock basis and zero extra distribution gain. [lb] Because Tessa just paid tax on the $50,000 appreciation, her fresh basis in the land is [lb90] $90,000. [trap] Never [ti3] skip Step one. [t1] [t2] Leave out [t2w] the gain [t3] before subtracting $90,000, [t4] and you hit [t4w] zero [err] and invent a [err40] fake $40,000 capital gain on top of the K-1 gain. Putting [t2r] the gain in first keeps Tessa at [t4r] $10,000 and one layer of tax.

## Character flows through: Section 1245 (char)

```screen
strip done 1 @ord Ordinary recapture
# The __@ti1 asset's character__ passes through
[left 38]
image depreciation-recapture-bars 1:1 w=460
[right]
big @sw Swap land for __@sw2 depreciated equipment__
list plain
- @e1 Cost $100,000; depreciation taken $60,000
- @e2 Basis __@ab40 $40,000__, value __@fv90 $90,000__
- @e3 Gain: __@g50 $50,000__ __@ord=yellow* Section 1245 ordinary__
- @e4 Stock basis still ends at __@sb10 $10,000__
--- @two
# Same numbers, __@ti2 two different tax rates__
buckets h=200
- @la ![farmland] Investment land (held > 1 year)
  - @l1 $50,000 passes through as // __@l1b* long-term capital gain__
  - @l2 Land basis: $90,000
- @eq ![factory-machine] Depreciated equipment
  - @q1 $50,000 passes through as // __@q1b=yellow* ordinary income__ (Section 1245)
  - @q2 Equipment basis: $90,000
```

Now change one fact. [sw] Swap the land for a [sw2] depreciated factory machine with identical dollar numbers. [e1] Kodiak bought the machine for $100,000 and deducted $60,000 of depreciation, [e2] leaving a [ab40] $40,000 basis and [fv90] $90,000 value. [e3] Kodiak still recognizes [g50] $50,000 of deemed-sale gain, [e4] and Tessa's stock basis still ends at [sb10] $10,000. What changes is [ti1] character: because depreciation drove basis down, all $50,000 is [ord] Section 1245 ordinary recapture on Tessa's K-1. [two] Compare [ti2] the two outcomes. [la] Investment land held over a year gives [l1] [l1b] long-term capital gain [l2] and a $90,000 basis. [eq] Depreciated equipment gives [q1] [q1b] ordinary income [q2] and the same $90,000 basis.

## Depreciated property: the vanishing loss (deprec)

```screen
strip 2
# On depreciated property, the loss is __@ti1=yellow disallowed__
[left 38]
image warehouse 1:1 w=460
[right]
big @ex Kodiak Corp. distributes a __@ex2 loss parcel__
list plain
- @d1 Starting stock basis: __@sb80 $80,000__
- @d2 Land basis __@ab60 $60,000__; value __@fv35 $35,000__
- @d3 Decline of $25,000: recognized loss __@l0 $0__
- @d4 Stock basis drops by value to __@sb45* $45,000__
--- @fix
# Distribute the land, or __@ti2 sell it first__?
stack max=60000 Kodiak Corp.'s $60,000 basis in the land
- @s1 gray 35000 __@s35 $35,000__ ;; Fair market value (Tessa's new basis)
- @s2 (hatch) 25000 __@s25=yellow* $25,000__ ;; Vanished loss if distributed directly
table Compare the two choices | Distribute land | Sell, give cash
- @r1 Loss passed through | __@r1a=yellow* $0__ | ((@r1b ($25,000)))
- @r2 Ending stock basis (from $80k) | $45,000 | ((@r2b=black $20,000))
- @r3 Tax benefit of $25,000 loss | __@r3a=yellow* Gone forever__ | __@r3b* Deductible__
--- @plan
strip done 2 @sell Sell first
# Always __@ti3 sell depreciated property__ first
[left 38]
image sale 1:1 w=460
[right]
big @sell Do not distribute a loser // out of an ongoing S corp
list plain
- @p1 Distribute it: basis drops to value, // so __@p1b=yellow* the loss vanishes__
- @p2 Sell to an unrelated buyer: // __@p2b* loss passes through on K-1__
```

What if an ongoing S corporation distributes property that lost value? [ex] Tessa's stock basis is [d1] [sb80] $80,000, and Kodiak distributes a [ex2] separate land parcel [d2] with a [ab60] $60,000 basis now worth only [fv35] $35,000. [d3] A nonliquidating corporate distribution [ti1] disallows losses completely, so Kodiak recognizes [l0] zero loss and nothing passes through on K-1. [d4] Stock basis still drops by fair market value to [sb45] $45,000, and Tessa's basis in the land resets to $35,000. [fix] Look at the cost compared to [ti2] selling it first. [s1] Distributing resets land basis to [s35] $35,000, [s2] so the [s25] $25,000 built-in loss disappears permanently. [r1] Distribute directly, and loss is [r1a] zero; sell to an unrelated buyer for $35,000 cash, and the [r1b] $25,000 loss passes through. [r2] After the loss and cash payout, stock basis ends at [r2b] $20,000. [r3] Distribute directly, and the deduction is [r3a] gone forever; sell first, and it is [r3b] deductible. [plan] The rule is clear: [sell] [ti3] sell depreciated property to an unrelated buyer and distribute the cash, because selling to Tessa herself would trigger related-party loss disallowance. [p1] Handing out the asset [p1b] destroys the loss, [p2] while an outside sale [p2b] preserves the K-1 deduction.

## Complete liquidation: appreciated assets (liqgain)

```screen
strip 3
# In a complete liquidation, __@ti1 two events__ fire
[left 38]
image closed-office 1:1 w=460
[right]
big @ex Kodiak Corp. liquidates completely
list plain
- @a1 Tessa's stock basis before: __@b180 $180,000__
- @a2 Distributes __@c20 $20,000 cash__ + land // worth __@f240 $240,000__ (basis __@ab140 $140,000__)
- @a3 Step 1: deemed sale __@s1b raises stock basis__
- @a4 Step 2: Tessa __@s2b* sells her stock__
--- @work
# Step 1: corporate deemed sale __@ti2 raises stock basis__
bridge h=380 $
- @b0 (start) Original stock basis | 180000
- @b1 Step 1: Deemed land gain | ((@b1v +100,000))
- @b2 (total) Adjusted stock basis | ((@b2v 280,000))
text @k1 Kodiak Corp.'s $100,000 gain passes through on __@k1b* Schedule K-1__ first
--- @stock
# Step 2: Tessa surrenders stock for __@ti3 cash and land__
table Step 2: Tessa's stock calculation | Amount
- @s1 Cash received | $20,000
- @s2 Land received, at fair market value | 240,000
- (total) @s3 Total amount realized | $260,000
- @s4 Less adjusted stock basis | (280,000)
- (total) @s5 __@s5a=arrow Capital loss on stock__ | ((@l20 ($20,000)))
--- @proof
# One level of tax, __@ti4 not two__
[left 38]
image scale 1:1 w=460
[right]
table tight Tessa's combined net income | Amount
- @p1 Pass-through gain (K-1) | $100,000
- @p2 Capital loss on stock | (20,000)
- (total) @p3 Net taxable gain | ((@n80 $80,000))
text @chk $260k received - $180k basis = __@c80* $80,000__
text @lb Land basis: __@lb240* $240,000__ (fair value)
```

Now close the company down. [ex] In a complete liquidation, [ti1] two tax events fire back to back. [a1] Tessa's stock basis is [b180] $180,000, [a2] and Kodiak distributes [c20] $20,000 cash plus land worth [f240] $240,000 with a [ab140] $140,000 basis. [a3] Step one: the corporate deemed sale passes through and [s1b] raises stock basis first. [a4] Step two: Tessa treats the payout as payment for [s2b] selling her stock. [work] Run Step one: [b0] start at $180,000. [b1] Kodiak's deemed sale creates a [b1v] $100,000 gain, [k1] passing through on [k1b] Schedule K-1 [b2] and [ti2] raising Tessa's stock basis to [b2v] $280,000. [stock] Run Step two for [ti3] her stock. [s1] She receives $20,000 cash [s2] and $240,000 of land, [s3] $260,000 realized. [s4] Subtract her $280,000 adjusted basis, [s5] [s5a] giving a [l20] $20,000 capital loss on her stock. [proof] That proves [ti4] one level of tax, not two: [p1] $100,000 K-1 gain [p2] minus $20,000 stock loss [p3] nets to [n80] $80,000, [chk] matching $260,000 received minus her $180,000 original basis [c80] to the dollar. [lb] And her land basis is [lb240] $240,000.

## Liquidation losses and 5-year guardrails (liqloss)

```screen
# In a liquidation, __@ti1 depreciated property__ produces a loss
[left 38]
image deed 1:1 w=460
[right]
big @ex Kodiak Corp. liquidates with a __@ex2 loss parcel__
list plain
- @a1 Tessa's starting stock basis: __@b90 $90,000__
- @a2 Distributes __@c45 $45,000 cash__ + land worth // __@f35 $35,000__ (basis __@ab60 $60,000__, bought 6 years ago)
- @a3 Complete liquidation: the __@l25 $25,000__ // loss __@alw* IS recognized__
--- @calc
# The loss lowers basis __@ti2 before__ the stock calculation
table Tessa's liquidation with depreciated land | Amount
- @r1 Original stock basis | $90,000
- @r2 Step 1: K-1 loss passes through | ((@r25=black (25,000)))
- (total) @r3 Adjusted stock basis | $65,000
- @r4 Step 2: Value received ($45k + $35k) | $80,000
- (total) @r5 __@r5a=arrow Capital gain on stock__ | ((@g15 $15,000))
text @net Net: -$25,000 + $15,000 = __@n10* -$10,000__ ($80k - $90k); land basis __@lb35 $35,000__
--- @guard
strip done 3 @lim Watch two 5-year rules
# Two __@ti3 5-year guardrails__ can change the result
buckets h=190
- @s50 ![section-351-control] __@lim* Loss limits (>50% owner)__
  - @l1 No loss if payout is // __@l1b=yellow* not pro rata__
  - @l2 No loss if contributed under // __@l2b=yellow* Section 351 within 5 years__
- @big ![hourglass] __@big2* Built-in gains tax__
  - @b1 Converted from a C corp // within the __@b1b=yellow* last 5 years__?
  - @b2 Entity-level __@b2b 21% tax__ hits // built-in C-corp gain
```

Now look at [ti1] depreciated property in a complete liquidation. [ex] Kodiak Corp. liquidates with [ex2] that loss parcel: [a2] [c45] $45,000 cash plus land worth [f35] $35,000 bought six years ago for [ab60] $60,000, [a1] while Tessa's stock basis is [b90] $90,000. [a3] In a complete liquidation, Kodiak [alw] does recognize the [l25] $25,000 loss. [calc] Again, [ti2] basis adjusts first. [r1] Start at $90,000. [r2] Step one passes through the [r25] $25,000 K-1 loss, [r3] dropping stock basis to $65,000. [r4] Step two gives Tessa $80,000 for stock with a $65,000 basis, [r5] [r5a] creating a [g15] $15,000 capital gain. [net] Net result: minus $25,000 plus $15,000 equals [n10] a $10,000 net loss, matching $80,000 minus $90,000, with a [lb35] $35,000 land basis. [guard] Check [ti3] two five-year guardrails first. [s50] [lim] Anti-stuffing rules block liquidation losses on property distributed to a more-than-50% owner if [l1] it is [l1b] not pro rata, [l2] or came in via [l2b] Section 351 within five years. [big] And if the S corporation [b1] converted from C status within [b1b] five years, [big2] the built-in gains tax [b2] can trigger a [b2b] 21% entity-level tax.

## Mortgages and liabilities in a liquidation (debt)

```screen
strip 4
# A mortgage enters __@ti1 both sides__ of a liquidation
[left 38]
image bank 1:1 w=460
[right]
big @ex Kodiak Corp. distributes a __@ex2 mortgaged building__
list plain
- @m1 Starting stock basis: __@b150 $150,000__
- @m2 Building worth __@f400 $400,000__ (basis __@ab220 $220,000__) // subject to __@d120 $120,000 mortgage__
- @m3 Plus __@c20 $20,000 cash__
--- @calc
# Subtract debt from __@ti2 amount realized__
table Liquidation with $120,000 mortgage | Amount
- @r1 Step 1: Deemed gain ($400k - $220k) | ((@g180 +$180,000))
- @r2 Adjusted stock basis ($150k + $180k) | $330,000
- @r3 Step 2: Amount realized ($400k + $20k - $120k) | ((@ar300=black $300,000))
- (total) @r4 __@r4a=arrow Capital loss on stock__ | ((@l30 ($30,000)))
text @pb Building basis stays __@pb400* full $400,000__ fair market value
--- @under
strip done 4 @uw Mortgage floor applies
# What if debt __@ti3=yellow exceeds fair market value__?
[left 38]
image contract 1:1 w=460
[right]
big @uw Deemed sale price is the // __@uw2* greater__ of value or debt
list plain
- @u1 Building worth $100,000, basis $90,000, // nonrecourse mortgage __@u120 $120,000__
- @u2 Treated as sold for __@s120 $120,000__, not $100,000
- @u3 Corporate gain: $120,000 - $90,000 // = __@g30* $30,000__
```

Mortgaged property enters [ti1] both sides of a liquidation. [ex] Kodiak Corp. liquidates with [m2] a [ex2] building worth [f400] $400,000 and basis [ab220] $220,000, subject to a [d120] $120,000 mortgage, [m3] plus [c20] $20,000 cash. [m1] Tessa's stock basis is [b150] $150,000. [calc] [r1] Step one: value beats debt, so Kodiak recognizes [g180] $180,000 gain, [r2] raising stock basis to $330,000. [r3] Step two: subtract the $120,000 mortgage from her [ti2] amount realized: $400,000 plus $20,000 minus $120,000 equals [ar300] $300,000. [r4] [r4a] That leaves a [l30] $30,000 capital loss on her stock. Notice her net gain is $180,000 minus $30,000, or $150,000, matching $300,000 of net value minus her $150,000 original stock basis. [pb] Yet her building basis stays [pb400] full $400,000 fair market value, because she will pay that debt. [under] What if debt [ti3] exceeds fair market value? [uw] The deemed sale price is [uw2] never less than the liability. [u1] On a building worth $100,000 with a $90,000 basis and a [u120] $120,000 nonrecourse mortgage, [u2] Kodiak treats the price as [s120] $120,000, [u3] creating a [g30] $30,000 gain.

## S corporation versus partnership (compare)

```screen
# Keep __@ti1 S corporations__ and __@ti2 partnerships__ apart
table Property out to owner | S corp ongoing | S corp liq. | Partnership
- @c1 Appreciated: gain? | __@c1a* Yes__ | __@c1b* Yes__ | __@c1c=yellow No__
- @c2 Depreciated: loss? | __@c2a=yellow* No__ | __@c2b* Yes__ (limits) | __@c2c=yellow No__
- @c3 Owner's asset basis | __@c3a* Value__ | __@c3b* Value__ | Carryover / sub.
- @c4 Stock/outside basis | Drops by value | Ends at $0 | Inside basis
--- @warn
# The __@ti3 #1 trap__ on entity property questions
[left 40]
image handover 4:3 w=500
[right]
big @tr Check the __@tr2* entity type__ first
list plain
- @w1 Partnership: generally no gain or loss, // and __@w1b carryover basis__ on current payouts
- @w2 S corporation: __@w2b* corporate deemed-sale // rules__ govern every property exit
```

Candidates constantly mix up [ti1] S corporations and [ti2] partnerships because both pass through income. [c1] On appreciated property, ongoing and liquidating S corporations recognize [c1a] [c1b] gain, while partnerships generally recognize [c1c] no gain. [c2] On depreciated property, ongoing S corporations recognize [c2a] no loss, liquidating S corporations generally recognize [c2b] loss, and partnerships recognize [c2c] no loss. [c3] S corporation shareholders always take [c3a] [c3b] fair market value basis in distributed property, [c4] and ongoing distributions lower stock basis by fair market value, never inside basis. [warn] Make this [ti3] your first habit on every exam question: [tr] verify the [tr2] entity type before touching the numbers. [w1] Partnerships follow [w1b] carryover and substituted basis rules, [w2] while S corporations follow [w2b] corporate deemed-sale rules whenever property leaves the company.

## The whole thing on one screen (recap)

```screen
# Property out of an S corporation
recap
- @r1 :trending-up: Appreciated, ongoing | @r1b Deemed gain __@z1* raises basis BEFORE__ payout
- @r2 :tag: Character | @r2b Land = capital; equipment = __@z2=yellow* Section 1245__
- @r3 :trending-down: Depreciated, ongoing | @r3b __@z3=yellow* Loss disallowed__; sell to outsider first
- @r4 :door-open: Complete liquidation | @r4b __@z4* Gain and loss recognized__; stock sold
- @r5 :shield-alert: 5-year guardrails | @r5b __@z5=yellow* >50% owner__ loss limits; __@z5b* built-in gains__
- @r6 :landmark: Mortgages & basis | @r6b Debt cuts realized; property = __@z6* full value__
```

Here it is on one screen. [r1] Ongoing appreciated property triggers deemed gain that [r1b] [z1] raises stock basis before the fair market value payout lowers it. [r2] Character follows the asset: [r2b] capital gain on land, [z2] Section 1245 ordinary recapture on depreciated equipment. [r3] Ongoing depreciated property [r3b] [z3] disallows the loss forever, so sell it to an outside buyer first. [r4] In a complete liquidation, [r4b] [z4] both gain and loss adjust stock basis first, then the shareholder treats the stock as sold. [r5] Watch [r5b] [z5] the 50% anti-stuffing loss limits and the five-year [z5b] built-in gains tax. [r6] And in a mortgaged liquidation, debt reduces amount realized and floors deemed sale price, [r6b] while received property always takes [z6] full fair market value basis.

## Where to go next (outro)

Whenever property leaves an S corporation, run the deemed sale first, adjust stock basis next, and give the owner a fresh fair market value basis. [links] The full chapter is free on cpabear.com, along with practice questions and a simulation on S corporations. [next] Next, we move to trusts and tax-exempt organizations, starting with who is who in a trust and who pays the tax on its income. [date] See you there.
