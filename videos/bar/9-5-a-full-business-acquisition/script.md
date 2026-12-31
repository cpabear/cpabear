---
number: 9.5
title: An acquisition with // everything in it
subtitle: Full ASC 805 goodwill calculation, deferred taxes, measurement period, and joint ventures
bear: books
voice: Rob
spoken: shine
---

## Putting every ASC 805 piece into one deal (hook)

```screen
# One acquisition can test __@ti1 six ASC 805 rules__ at once
[left 40]
image handover 1:1 w=480
[right]
big @one Goodwill sits at the end of // a __@one2* strict five-part checklist__
list plain
- @a1 __@a1a* Consideration:__ cash, stock, and earn-out FV
- @a2 __@a2a* Advisory fees:__ expensed, never capitalized
- @a3 __@a3a* NCI at fair value__ + unrecorded intangibles
- @a4 __@a4a* Deferred taxes__ on fair-value step-ups
--- @far
# Where FAR stops, and __@ti2 BAR tests the full bridge__
buckets h=190
- @f1 ![bookkeeper] FAR
  - @f2 Basic equity method // and simple 100% acquisitions
- @b1 ![puzzles] BAR
  - @b2 Combines __@b3* partial ownership__, earn-outs, // __@b4* deferred tax liabilities__, and JVs
```

Most candidates know the goodwill formula by heart: what you pay minus the fair value of net assets acquired. [ti1] On BAR, a single simulation hands you six ASC 805 moving parts at once: [a1] cash, newly issued shares, and a [a1a] contingent earn-out; [a2] [a2a] advisory fees trying to sneak into purchase price; [a3] a [a3a] noncontrolling interest alongside an unrecorded customer list; [a4] and a [a4a] deferred tax liability on the fair value step-up that pushes goodwill higher. [one] [one2] Follow a strict five-part checklist and every piece falls into place. [far] In FAR, [f1] [f2] you handle basic investments and clean 100% buyouts. [b1] In [ti2] BAR, [b2] you integrate [b3] partial acquisitions, earn-out remeasurements, [b4] acquisition-date deferred taxes, and joint venture formations. [title] In this video, we'll compute [price] Bear Co.'s consideration for 75% of Polar Inc., calculate [gw] acquisition-date goodwill with NCI, separate [after] measurement-period adjustments from earn-out losses, wire in [dtl] deferred income taxes under ASC 805 and ASC 740, and check [jv] joint venture formations.

## Step 1: consideration transferred (price)

```screen
# Bear Co. acquires 75% of Polar Inc.: __@ti1 $810,000__ consideration
[left 66]
table Component | Valuation | In purchase price?
- @c1 Cash paid | $450,000 | ((@a1 $450,000))
- @c2 15,000 Bear shares (@ $20 FV) | 15,000 × $20 | ((@a2 $300,000))
- @c3 Contingent earn-out (liability) | Acquisition-date FV | ((@a3 $60,000))
- @c4 Legal & advisory fees | $30,000 paid | __@a4=yellow* No (expense)__
- (total) @c5 __@c5a=arrow Consideration transferred__ | | ((@tot $810,000))
[right]
image handover 1:1 w=400
--- @fees
# Three costs that __@ti2 never enter goodwill__
cards h=190
- @f1 ![gavel] __@f1+0.2* Advisory & legal ($30k)__ ;; __@f1a=yellow Expense__ immediately // on income statement
- @f2 ![shares] __@f2+0.2* Stock issue costs__ ;; __@f2a* Reduce APIC__ // (net against equity)
- @f3 ![bond] __@f3+0.2* Debt issue costs__ ;; __@f3a* Contra-liability__ // amortized to interest
```

Walk through one complete acquisition: Bear Co. buys 75% of Polar Inc. on January 1. [ti1] First, measure consideration transferred at acquisition-date fair value. [c1] Bear pays [a1] $450,000 cash. [c2] Bear issues 15,000 of its own shares trading at $20 on closing day, adding [a2] $300,000. [c3] Bear also promises a cash earn-out if Polar hits Year 1 revenue targets; its acquisition-date fair value is [a3] $60,000, recorded as a liability. [c4] Bear pays $30,000 in investment banking and legal fees: [a4] keep those out of consideration! [c5] [c5a] Consideration transferred totals [tot] $810,000. [fees] Keep all [ti2] three transaction costs straight on exam day: [f1] acquisition-related advisory, legal, and valuation fees are [f1a] expensed immediately; [f2] direct costs of registering and issuing stock [f2a] reduce APIC; [f3] and debt issuance costs sit as a [f3a] contra-liability reducing the carrying amount of the debt. None of the three ever touches goodwill.

## Step 2: net assets, NCI, and goodwill (gw)

```screen
# Full-goodwill bridge: __@ti1 $810k + $260k NCI - $780k = $290k__
[left 66]
bridge h=440 $k
- @b1 (start) Consideration (75%) | 810
- @b2 dark NCI at fair value (25%) | +260
- @b3 gray Identifiable net assets | -780
- @b4 (total) Goodwill (Jan 1) | 290
[right]
image shareholders 1:1 w=400
--- @na
# Inside Polar Inc.'s __@ti2 $780,000__ net assets
[left 46]
table Polar Inc. net assets (Jan 1) | Amount
- @n1 Book value of net assets | $560,000
- @n2 Fair value write-ups (PP&E, inv.) | +145,000
- @n3 Unrecorded customer list (FV) | +75,000
- (total) @n4 __@n4a=arrow Identifiable net assets__ | ((@nv $780,000))
[right]
big @u1 Recognize intangibles Polar never booked
list plain
- @u2 Customer relationships meet the // __@u2a* separable or contractual__ test
- @u3 US GAAP measures __@u3a* NCI at full FV__ // ($260k, not 25% of $780k!)
```

Now plug consideration into the US GAAP full-goodwill formula under ASC 805. [b1] Start with Bear's $810,000 consideration for 75%. [b2] Add the 25% noncontrolling interest, or {NCI|N C I}, at its full acquisition-date fair value of $260,000, giving $1,070,000 of implied total enterprise value. [b3] Subtract identifiable net assets at fair value, $780,000, [b4] and acquisition-date goodwill is [ti1] $290,000. [na] Check where that [ti2] $780,000 came from. [n1] Polar's book value of net assets was $560,000. [n2] Fair value write-ups on equipment and inventory add $145,000. [n3] And Polar had valuable customer relationships it built internally and never recorded on its own books, worth $75,000. [u1] [u2] Because customer relationships meet the [u2a] contractual-legal or separability criterion, Bear recognizes them separately at $75,000, [n4] [n4a] bringing identifiable net assets to [nv] $780,000. [u3] And remember: US GAAP measures [u3a] NCI at full fair value ($260,000), never at its 25% share of net assets.

## Measurement period vs. earn-outs (after)

```screen
# Two post-closing changes, __@ti1 two opposite homes__
buckets h=190
- @m1 ![calendar] __@m1a* Aug 15: PP&E appraisal (+$40k)__
  - @m2 Facts existed on __@m2a* Jan 1__ // (within 1-year measurement period)
  - @m3 Raise PP&E $40k; // __@m3a* cut goodwill $40k__ (to $250k)
- @e1 ![trend] __@e1a* Dec 31: earn-out rises ($60k to $72k)__
  - @e2 Driven by __@e2a=yellow post-closing__ // sales performance
  - @e3 Book __@e3a=yellow $12k loss in earnings__; // goodwill stays at $250k
--- @entry
# Journal entries for both Year 1 events
[left 50]
journal Aug 15 (measurement period)
- @j1 Dr Property, plant & equipment | 40,000
- @j2 Cr Goodwill | 40,000
[right]
journal Dec 31 (earn-out liability)
- @j3 Dr Loss on contingent consideration | 12,000
- @j4 Cr Contingent consideration liability | 12,000
```

Watch what happens during Year 1 after closing, because BAR loves contrasting these [ti1] two adjustments. [m1] On August 15, [m1a] an independent appraisal finishes and shows Polar's equipment was worth $40,000 more on closing day. [m2] Because that valuation reflects facts existing on [m2a] January 1 and arrives within the one-year measurement period, [m3] Bear increases PP&E by $40,000 and [m3a] reduces goodwill by $40,000, from $290,000 down to $250,000. [e1] Now jump to December 31: [e1a] Polar's strong post-closing sales push the contingent earn-out liability from $60,000 up to $72,000. [e2] That reflects [e2a] post-acquisition performance, not closing-day facts. [e3] Bear leaves goodwill untouched at $250,000 and recognizes a [e3a] $12,000 loss directly in earnings! [entry] Compare the two entries side by side: [j1] [j2] measurement-period facts adjust goodwill; [j3] [j4] post-closing changes to a liability earn-out hit the income statement. (And if an earn-out were classified in equity instead, it wouldn't be remeasured at all.)

## Acquisition-date deferred taxes (dtl)

```screen
# Fair value step-ups with carryover tax basis create a __@ti1 DTL__
[left 46]
table Bear Co. buys Panda (stock deal) | Amount
- @t1 Purchase price | $1,000,000
- @t2 Identifiable assets (FV) | $800,000
- @t3 Carryover tax basis | $600,000
- @t4 Taxable temp. difference | $200,000
- (total) @t5 __@t5a=arrow DTL at 25% tax rate__ | ((@dtl $50,000))
[right]
bridge h=420 $k
- @b1 (start) Purchase price | 1,000
- @b2 gray Identifiable assets (FV) | -800
- @b3 green Add back DTL (25% × $200k) | +50
- @b4 (total) Goodwill | 250
--- @trap
# Two ASC 740 / ASC 805 tax traps to catch fast
buckets h=190
- @k1 ![tax-return] __@k1a* Polar buys Kodiak ($800k step-up)__
  - @k2 25% × $800,000 = __@k2a* $200,000 DTL__
  - @k3 Cuts net assets by $200k and // __@k3a* adds $200k to goodwill__ (to $600k)
- @n1 ![shield] __@n1a* Nondeductible goodwill__
  - @n2 Never record a DTL on // __@n2a=yellow goodwill itself__
  - @n3 Avoids an infinite circular loop // of tax-on-tax goodwill
```

Now add the single most frequently missed line in BAR acquisition problems: [ti1] deferred income taxes under ASC 805 and ASC 740. In a stock acquisition, assets jump to fair value on the GAAP books, yet keep their old carryover basis for tax returns. [t1] Bear Co. pays $1,000,000 for Panda Industries. [t2] Panda's identifiable assets have a fair value of $800,000, [t3] yet a tax basis of only $600,000. [t4] That $200,000 step-up creates future taxable income because book depreciation will exceed tax depreciation. [t5] [t5a] At a 25% tax rate, Bear records a [dtl] $50,000 deferred tax liability, or {DTL|D T L}. Watch what that {DTL|D T L} does to goodwill: [b1] start at $1,000,000, [b2] subtract $800,000 of identifiable assets, [b3] and because the $50,000 {DTL|D T L} reduces identifiable net assets to $750,000, it adds $50,000 right back to goodwill, [b4] landing at $250,000! [trap] Check two quick rules: [k1] [k1a] at Polar Inc. buying Kodiak with an $800,000 step-up at 25%, [k2] the [k2a] $200,000 DTL [k3] [k3a] lifts goodwill by $200,000 to $600,000. [n1] [n1a] And never record a DTL on [n2] [n2a] nondeductible goodwill itself: [n3] ASC 740 explicitly forbids it so goodwill doesn't spiral in a circular loop.

## Joint venture formations (jv)

```screen
# A newly formed __@ti1 joint venture__ uses a new fair-value basis
[left 40]
image handshake 1:1 w=450
[right]
list ticks
- (v@j1) __@j1a* New basis of accounting:__ // JV measures net assets at __@j1b* fair value__
- (v@j2) __@j2a* Goodwill allowed:__ when total JV FV // exceeds identifiable net assets
- (x@j3) __@j3a=yellow No bargain purchase gain:__ // shortfall adjusts __@j3b* APIC / equity__, not income
note @s1 Scope reminder ;; Applies to the __@s1a* joint venture's own books__ at formation (not an ASC 805 business combo)
```

Before closing, catch one newer BAR blueprint rule: [ti1] joint venture formations. When two venturers contribute businesses or assets to form a brand-new joint venture, how does the joint venture record those assets on its own books? [j1] [j1a] Under current GAAP, the joint venture establishes a new basis of accounting and measures its contributed net assets at [j1b] fair value on the formation date, similar to ASC 805, even though no single venturer gained control. [j2] [j2a] If total joint venture fair value exceeds identifiable net assets, the joint venture recognizes goodwill. [j3] Here's the one key difference from a regular business combination: [j3a] there is no bargain purchase gain! If identifiable net assets exceed total fair value, record the difference as an adjustment to [j3b] equity, or APIC, never in net income. [s1] Remember, this governs [s1a] the joint venture's own financial statements at formation.

## The whole thing on one screen (recap)

```screen
# Full business acquisition under ASC 805
recap
- @r1 :coins: Consideration | Cash + stock FV + __@r1a* earn-out FV__; expense advisory fees immediately
- @r2 :scale: Full goodwill | Consideration + __@r2a* NCI at FV__ minus identifiable net assets at FV
- @r3 :calendar: Measurement period | Closing-day facts within 1 year adjust __@r3a* goodwill__
- @r4 :trending-up: Earn-out changes | Post-closing liability changes hit __@r4a* earnings__, never goodwill
- @r5 :receipt: Deferred taxes | Fair value step-up creates a __@r5a* DTL__ that increases goodwill; none on goodwill itself
- @r6 :users: Joint venture formation | New __@r6a* fair-value basis__ on JV books; any shortfall hits equity, not gain
```

Here's the complete acquisition map. [r1] Measure consideration at closing-day fair value including [r1a] earn-outs, and expense legal and advisory fees. [r2] Compute full goodwill as consideration plus [r2a] NCI at fair value minus identifiable net assets, including newly recognized intangibles like customer lists. [r3] Within one year, new evidence about closing-day facts adjusts [r3a] goodwill; [r4] post-closing changes to a liability earn-out hit [r4a] earnings. [r5] Step-ups above carryover tax basis create a [r5a] DTL that lowers net assets and raises goodwill, with no DTL on nondeductible goodwill itself. [r6] And a newly formed joint venture records a [r6a] fair-value basis on its own books, routing any shortfall to equity rather than a bargain gain.

## Where to go next (outro)

Every piece of an ASC 805 simulation snaps together once you track what belongs in purchase price, what belongs in net assets, and what changes after closing day. [links] The full Business Combinations chapter is free on cpabear.com, with practice questions on full goodwill, deferred taxes, and joint ventures. [next] Next, we jump to Unit 11 on derivatives and leases, starting with hedging a forecasted purchase that has not happened yet. [date] See you there.
