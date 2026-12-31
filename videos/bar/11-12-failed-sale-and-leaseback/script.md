---
number: 11.12
title: A sale and leaseback // that fails
subtitle: Failed sale-leaseback financing and off-market pricing under ASC 842 and ASC 606
bear: piggy
voice: Rob
spoken: shine
---

## When selling a building is really just borrowing money (hook)

```screen
# Not every sale and leaseback qualifies as a __@ti1 real sale__
[left 40]
image sale-leaseback-building 1:1 w=480
[right]
big @one Two tests decide whether // you sold a building or __@one2* took a loan__
list plain
- @a1 __@a1a* Control passes (ASC 606)__ // and leaseback is operating = real sale
- @a2 __@a2a* Finance leaseback__ or repurchase // option = __@a2b=yellow failed sale (loan!)__
- @a3 __@a3a* Off-market price__ on a real sale // splits gain from financing or prepaid rent
--- @far
# Where FAR stops, and __@ti2 BAR tests the failure & pricing__
buckets h=190
- @f1 ![bookkeeper] FAR
  - @f2 Basic lessee accounting for // operating and finance leases
- @b1 ![bank] BAR
  - @b2 Tests __@b3* failed sale-leasebacks__ on both // sides and __@b4* off-market price adjustments__
```

Companies sell their headquarters and lease them right back to unlock cash. [ti1] Under ASC 842, the first question is whether the buyer actually obtained control of the building under ASC 606. [one] Two outcomes split the entire accounting down the middle: [one2] real sale versus disguised loan. [a1] If control passes and the leaseback is an operating lease, you have a [a1a] qualifying sale: derecognize the building and book the gain. [a2] If the leaseback is a [a2a] finance lease for the seller-lessee, or includes a disqualifying repurchase option, control never transferred: it's a [a2b] failed sale, accounted for purely as a secured loan! [a3] And even when a sale succeeds, an [a3a] off-market sale price hides either extra borrowing or prepaid rent. [far] In FAR, [f1] [f2] you focus on standard lessee accounting. [b1] In [ti2] BAR, [b2] you master [b3] failed sale-leasebacks for both seller and buyer, plus [b4] off-market adjustments above and below fair value. [title] In this video, we'll check [test] when a sale-leaseback fails, work [seller] the seller-lessee's financing entries at Grizzly and Panda, mirror [buyer] the buyer-lessor's receivable at Kodiak, and adjust [offmkt] off-market sale prices above and below fair value.

## When does a sale and leaseback fail? (test)

```screen
# Check __@ti1 two red flags__ before derecognizing the building
flow
- @q1 Would the leaseback be a __@q1a* finance lease__ // for the seller-lessee (or sales-type for buyer)? | Yes > __@f1=yellow* FAILED SALE__ (financing transaction)
- @q2 Does the seller keep a __@q2a* substantive repurchase option__ // (unless non-specialized & at future FV)? | Yes > __@f2=yellow* FAILED SALE__ (financing transaction)
- (end) @q3 __@q3a* QUALIFYING SALE__ (derecognize asset; measure gain from FV)
--- @why
# Why a __@ti2 finance leaseback__ kills the sale automatically
[left 40]
image locked-files 1:1 w=450
[right]
big @w1 You cannot sell control and keep control at the same time
list plain
- @w2 A finance leaseback means the seller // still controls __@w2a* almost all the asset's value__
- @w3 Example: Grizzly leases back a 30-yr // building for __@w3a=yellow 25 years (83%)__
- @w4 Result: __@w4a* zero gain__, building stays // on Grizzly's books as collateral
```

Before you write a single journal entry, run the two-question gate. [ti1] [q1] First, would the leaseback classify as a [q1a] finance lease for the seller-lessee, or a sales-type lease for the buyer-lessor? If yes, [f1] the sale fails automatically. [q2] Second, does the seller hold a [q2a] repurchase option? Almost any call option blocks control, unless the asset is readily available in the market and the buyback price equals future fair value on exercise day. Otherwise, [f2] the sale fails. [q3] Clear both gates, and you have a [q3a] qualifying sale. [why] The logic behind [ti2] a finance leaseback failing is crystal clear: [w1] you cannot transfer control to a buyer while keeping control yourself! [w2] A finance lease transfers [w2a] substantially all the asset's remaining utility back to the seller. [w3] When Grizzly Industries "sells" a 30-year building and leases it back for [w3a] 25 years, 83% of its remaining life, [w4] it's a finance leaseback: [w4a] zero gain is recognized, and the building never leaves Grizzly's balance sheet.

## Seller-lessee accounting for a failed sale (seller)

```screen
# Failed sale: __@ti1 keep the $2M building__, book __@ti2 $3M loan__
[left 46]
journal Day 1: Grizzly receives $3,000,000
- @j1 Dr Cash | 3,000,000
- @j2 Cr Financial liability | 3,000,000
note @g1 Zero gain recognized ;; Building stays at __@g1a* $2,000,000__ and keeps depreciating!
[right]
table Panda's $2M failed sale (6% rate) | Year 1 expense
- @p1 Interest on financial liability ($2M × 6%) | $120,000
- @p2 Building depreciation (kept on books) | $75,000
- (total) @p3 __@p3a=arrow Total Year 1 expense__ | ((@tot $195,000))
--- @pay
# Where every "lease payment" goes in a __@ti3 failed sale__
buckets h=190
- @a1 ![bills] __@a1a* No rent expense__
  - @a2 Seller-lessee NEVER records // an ROU asset or lease liability
  - @a3 Lease payments split into // __@a3a* interest + debt principal__
- @b1 ![factory] __@b1a* Keep depreciating__
  - @b2 Asset stays at its old // __@b2a* carrying value__
  - @b3 Normal depreciation runs // right alongside interest expense
```

Watch the seller-lessee entries on a failed sale. Grizzly Industries transfers a building with a $2,000,000 carrying value for $3,000,000 cash, and leases it back for 25 of its 30 remaining years. [j1] [j2] On day one, Grizzly simply debits Cash $3,000,000 and credits [ti2] Financial liability $3,000,000. [g1] Do not derecognize the building, and do not book a $1,000,000 gain: [ti1] [g1a] the $2,000,000 building stays right on Grizzly's balance sheet and keeps depreciating! Look at Panda Industries' full Year 1 income statement on a $2,000,000 failed sale at a 6% borrowing rate with $75,000 annual depreciation: [p1] interest expense on the financial liability is $2,000,000 times 6%, or $120,000; [p2] building depreciation is $75,000; [p3] [p3a] total Year 1 expense is [tot] $195,000. [pay] Lock down [ti3] the mental model: [a1] [a1a] there is no ROU asset, no lease liability, and no lease expense. [a2] [a3] Every cash "rent" payment simply pays [a3a] interest and principal on the financial liability, [b1] [b1a] while the building [b2] [b2a] stays on the books and [b3] depreciates as usual.

## Mirror image: the buyer-lessor's side (buyer)

```screen
# Kodiak Partners: __@ti1 financial receivable__, not a building
[left 46]
journal Day 1: Kodiak pays $500,000
- @k1 Dr Financial receivable | 500,000
- @k2 Cr Cash | 500,000
[right]
table Kodiak Year 1 (6% rate, $80,518 pmt) | Amount
- @r1 Beginning receivable | $500,000
- @r2 Interest income (6% × $500k) | $30,000
- @r3 Principal repaid ($80,518 - $30k) | ($50,518)
- (total) @r4 __@r4a=arrow Ending receivable__ | ((@ebal $449,482))
--- @mirror
# Failed sale-leaseback: __@ti2 exact mirror__ on both balance sheets
[left 74]
table tight Account | Seller-lessee | Buyer-lessor
- @m1 Building on books? | __@s1* Yes (keeps & depreciates)__ | __@b1=yellow* No (never recognizes)__
- @m2 Cash transfer recorded as | __@s2* Financial liability__ | __@b2* Financial receivable__
- @m3 Annual payments split into | Interest expense + principal | Interest income + principal
[right]
image sale-leaseback-building 1:1 w=340
```

Now flip to the buyer-lessor's chair, because BAR tests the symmetry. When a sale-leaseback fails, the buyer-lessor never records the building and never records depreciation or rental income! Instead, the buyer acted like a lender. [k1] [k2] Suppose Kodiak Partners pays $500,000 in a failed sale-leaseback at a 6% implicit rate, collecting $80,518 at the end of Year 1. Day one: Debit [ti1] Financial receivable $500,000, Credit Cash $500,000. [r1] [r2] At year-end, interest income is 6% of $500,000, or $30,000. [r3] The remaining $50,518 of cash reduces principal, [r4] [r4a] bringing the ending financial receivable to [ebal] $449,482. [mirror] Put [ti2] both sides together on one table and it's impossible to mix up: [m1] the seller [s1] keeps the building while the buyer [b1] never books it; [m2] the cash creates a [s2] financial liability for the seller and a [b2] financial receivable for the buyer; [m3] and every payment splits cleanly into interest and principal.

## Qualifying sales with off-market terms (offmkt)

```screen
# Off-market sale: __@ti1 measure gain from fair value__
buckets h=190
- @a1 ![trend] __@a1a* Price ABOVE fair value__ (Panda)
  - @a2 Carries $700k; FV __@a2a* $1,000,000__ // Sold for __@a2b=yellow $1,100,000__
  - @a3 Real sale gain: $1M - $700k // = __@a3a* $300,000__ (NOT $400k!)
  - @a4 Extra $100,000 cash = // __@a4a* Financial liability__ (extra loan)
- @b1 ![coins-down] __@b1a* Price BELOW fair value__ (Grizzly)
  - @b2 Carries $500k; FV __@b2a* $800,000__ // Sold for __@b2b=yellow $700,000__
  - @b3 Real sale gain: $800k - $500k // = __@b3a* $300,000__ (NOT $200k!)
  - @b4 $100,000 discount = // __@b4a* Prepaid rent__ (added to ROU asset)
--- @rou
# Grizzly's below-market price lifts the __@ti2 ROU asset by $100,000__
[left 66]
bridge h=440 $
- @x1 (start) PV of lease payments | 252,742
- @x2 green Off-market prepaid rent | +100,000
- @x3 (total) Initial ROU asset | 352,742
text @x4 Always compare __@x4a* fair value minus carrying amount__ to lock in the true sale gain
[right]
image loan 1:1 w=400
```

Finally, what if the transfer does qualify as a real sale, yet the sale price does not match fair value? That happens all the time when a seller accepts a lower sale price in exchange for below-market rent, or takes extra cash upfront in exchange for higher rent later. [ti1] ASC 842 gives one golden rule: always compute the gain or loss on sale from **fair value minus carrying value**, then account for the off-market gap separately! [a1] [a1a] First, price above fair value at Panda Industries: [a2] Panda's building carries at $700,000 with a [a2a] $1,000,000 fair value, yet the buyer pays [a2b] $1,100,000. [a3] Panda's gain is $1,000,000 minus $700,000, or [a3a] $300,000, not $400,000! [a4] The extra $100,000 cash is additional financing, booked as a [a4a] financial liability separate from the lease liability. [b1] [b1a] Second, price below fair value at Grizzly Industries: [b2] Grizzly's building carries at $500,000 with an [b2a] $800,000 fair value, yet sells for only [b2b] $700,000 in exchange for lower lease payments. [b3] Gain is still fair value minus carrying value: $800,000 minus $500,000, or [b3a] $300,000, not $200,000! [b4] The $100,000 price cut is [b4a] prepaid rent. [rou] Watch what that does to Grizzly's initial [ti2] ROU asset: [x1] start from the $252,742 present value of lease payments, [x2] add the $100,000 prepaid rent, [x3] giving an initial ROU asset of $352,742, while the lease liability stays at $252,742. [x4] One formula anchors both sides: [x4a] fair value minus carrying value sets the gain!

## The whole thing on one screen (recap)

```screen
# Failed sale-leasebacks and off-market terms
recap
- @r1 :alert-triangle: Failure triggers | __@r1a* Finance leaseback__ or disqualifying repurchase option blocks sale
- @r2 :building-2: Seller (failed sale) | Keep & depreciate asset; credit __@r2a* financial liability__ (zero gain)
- @r3 :landmark: Buyer (failed sale) | Never book asset; debit __@r3a* financial receivable__ and earn interest
- @r4 :scale: Off-market gain rule | Real sale gain ALWAYS equals __@r4a* fair value minus carrying value__
- @r5 :arrow-up-circle: Price above FV | Excess cash above fair value is __@r5a* additional financing__ (liability)
- @r6 :arrow-down-circle: Price below FV | Discount below fair value is __@r6a* prepaid rent__ (added to ROU asset)
```

Here's the full sale-and-leaseback map. [r1] A sale-leaseback fails if the leaseback is a [r1a] finance lease for the seller or includes a disqualifying repurchase option. [r2] On a failed sale, the seller keeps and depreciates the building, books a [r2a] financial liability, and recognizes zero gain; [r3] the buyer never books the building and records a [r3a] financial receivable earning interest. [r4] On a qualifying sale with off-market terms, always compute the gain from [r4a] fair value minus carrying value. [r5] Cash received above fair value is [r5a] additional financing; [r6] a discount below fair value is [r6a] prepaid rent added straight onto the initial ROU asset.

## Where to go next (outro)

Check control first, then compare sale price to fair value, and every sale-and-leaseback question on BAR solves cleanly in seconds. [links] The full Leases chapter is free on cpabear.com, with practice questions on failed sales and off-market pricing. [next] Next, we move into Unit 12 on public company reporting and employee benefit plans, starting with segment notes, MD&A, and Inline XBRL. [date] See you there.
