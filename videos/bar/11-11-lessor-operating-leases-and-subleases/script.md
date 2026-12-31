---
number: 11.11
title: The lessor's operating lease, // and a sublease
subtitle: Straight-line income, variable lease payments, and sublease classification under ASC 842
bear: journal
voice: Rob
spoken: shine
---

## Beyond sales-type and direct financing leases (hook)

```screen
# Two lessor rules BAR loves to test __@ti1 beyond sales-type leases__
[left 40]
image sublease 1:1 w=480
[right]
big @one Operating leases and subleases // have __@one2* sneaky exam traps__
list plain
- @a1 __@a1a* Rent-free periods__ still smooth // straight-line over the term
- @a2 __@a2a* Sales-based rent__ stays out // of the straight-line schedule
- @a3 __@a3a* Subleases__ test against the // __@a3b=yellow underlying asset__, NOT the ROU asset
--- @far
# Where FAR stops, and __@ti2 BAR tests the lessor side__
buckets h=190
- @f1 ![bookkeeper] FAR
  - @f2 Focuses mainly on the lessee // recording ROU assets and liabilities
- @b1 ![office] BAR
  - @b2 Tests __@b3* lessor operating leases__, // variable rent, and __@b4* intermediate subleases__
```

When candidates study ASC 842 for BAR, they usually pour all their energy into sales-type and direct financing leases, then get blindsided by two quieter topics. [ti1] First, the lessor's operating lease, complete with rent-free months, leasing commissions, and percentage-of-sales rent. Second, subleases, where a tenant turns around and leases its space or machine to someone else. [one] Both hide [one2] classic exam traps: [a1] [a1a] rent-free periods never mean zero Year 1 revenue, [a2] [a2a] sales-based variable rent stays out of straight-line lease income, [a3] and [a3a] subleases are classified by comparing against the [a3b] underlying physical asset, never against the tenant's {ROU|R O U} asset! [far] In FAR, [f1] [f2] you mostly sit in the lessee's chair. [b1] In [ti2] BAR, [b2] you handle [b3] lessor operating income, collectibility limits, and [b4] intermediate lessor subleases. [title] In this video, we'll work [oper] Polar Inc.'s operating lease with a rent-free year, check [collect] collectibility limits and security deposits, separate [var] index-based from sales-based variable rent, walk [sub] the sublease classification rule, and contrast [two] an operating sublease against a sales-type sublease.

## Lessor operating leases (oper)

```screen
# Polar Inc. leases an office for __@ti1 5 years__ with __@ti2 Year 1 rent-free__
[left 44]
doc Lease terms ;; Polar Inc. (lessor)
- @d1 Years 2 to 5 rent | $50,000 / year ($200k total)
- @d2 Year 1 rent | $0 (rent-free incentive)
- @d3 Building dep. | $16,000 / year
- @d4 Initial direct cost | $5,000 broker fee
[right]
table Polar Inc. Year 1 income | Amount
- @r1 Lease income ($200,000 ÷ 5) | ((@v1 +$40,000))
- @r2 Depreciation expense | ($16,000)
- @r3 Amort. of broker fee ($5k ÷ 5) | ($1,000)
- (total) @r4 __@r4a=arrow Net Year 1 pre-tax income__ | ((@net +$23,000))
--- @entry
# Keep the building on the books; __@ti3 defer initial direct costs__
[left 64]
journal Polar Inc. Year 1 operating lease
- @j1 Dr Lease receivable (accrued rent) | 40,000
- @j2 Cr Lease income | 40,000
- @j3 Dr Deferred initial direct costs | 5,000
- @j4 Cr Cash (paid broker) | 5,000
- @j5 Dr Amortization expense | 1,000
- @j6 Cr Deferred initial direct costs | 1,000
[right]
image sublease 1:1 w=420
```

Start with the lessor's operating lease under ASC 842. The lessor keeps the asset right on its balance sheet, continues depreciating it normally, and recognizes total fixed lease payments straight-line over the lease term, even when cash payments are uneven. [ti1] Polar Inc. leases office space for five years: [d2] [ti2] Year 1 is rent-free, [d1] and Years 2 through 5 pay $50,000 a year, totaling $200,000. [d3] Building depreciation runs $16,000 a year, [d4] and Polar pays a $5,000 broker commission to close the lease. Watch Year 1 income: [r1] divide total fixed rent of $200,000 by five years, giving [v1] $40,000 of straight-line lease income even though Polar collects zero cash in Year 1! [r2] Subtract $16,000 depreciation [r3] and $1,000 amortization of the $5,000 initial direct cost spread over five years. [r4] [r4a] Net Year 1 pre-tax impact is [net] $23,000. [entry] Look at the Year 1 entries: [j1] [j2] accrue $40,000 Lease receivable and Lease income, [j3] [j4] [ti3] defer the $5,000 broker commission as an asset instead of expensing it on day one, [j5] [j6] and amortize $1,000 a year over the lease term.

## Collectibility and deposits (collect)

```screen
# What if collecting from the tenant is __@ti1 NOT probable__?
[left 40]
image waiting-bill 1:1 w=450
[right]
big @c1 Cap lease income at __@c1a* cash collected__
table Polar Inc. shaky tenant | Amount
- @p1 Straight-line rent accrued | $45,000
- @p2 Cash actually received | ((@cash $30,000))
- (total) @p3 __@p3a=arrow Lease income allowed__ | ((@allow $30,000))
note @dep Refundable security deposit ($10,000) ;; Always a __@dep2=yellow* liability__ (never lease income, even if held in cash!)
```

Now watch two quick operating-lease traps. First, what if collecting lease payments from a struggling tenant is [ti1] not probable? [c1] ASC 842 puts an immediate ceiling on revenue: cumulative lease income is capped at the lesser of straight-line rent or [c1a] actual cash collected! [p1] If Polar Inc. would normally recognize $45,000 straight-line [p2] yet receives only [cash] $30,000 from a distressed tenant, [p3] [p3a] Polar recognizes only [allow] $30,000 of lease income and stops building a doubtful receivable. [dep] Second, if a tenant hands over a $10,000 refundable security deposit at lease signing, record Debit Cash and Credit Security deposit [dep2] liability: refundable deposits are never lease income and never enter the straight-line calculation.

## Lessor variable lease payments (var)

```screen
# Split variable rent by __@ti1 what drives the payment__
buckets h=190
- @i1 ![trend] __@i1a* Index or rate (CPI, SOFR)__
  - @i2 Include at __@i2a* commencement__ // using the starting index rate
  - @i3 Later rate changes hit // earnings as they occur
- @s1 ![store] __@s1a* Sales or usage (% of revenue)__
  - @s2 __@s2a=yellow Exclude__ from straight-line // lease schedule upfront
  - @s3 Recognize __@s3a* only in the period__ // the sales or usage occur
--- @two_var
# Worked checks: __@ti2 retail sales rent__ and __@ti3 usage fees__
table Lessor variable rent | Fixed straight-line | Variable earned | Total Year 1
- @v1 Polar retail space (4 yrs) | $105,000 ($420k ÷ 4) | $12,000 (2% × $600k) | ((@t1 $117,000))
- @v2 Grizzly machine (usage) | $75,000 | $30,000 (1,500 hrs × $20) | ((@t2 $105,000))
```

Next, check [ti1] variable lease payments from the lessor's side, because BAR loves combining fixed escalating rent with variable charges. [i1] [i1a] Variable payments tied to an index or rate, like CPI or SOFR, [i2] are baked in at [i2a] commencement using the starting index rate, [i3] with later changes hitting income as they happen. [s1] [s1a] Variable payments tied to the lessee's sales or machine usage are different: [s2] [s2a] exclude them from the straight-line schedule completely, [s3] and recognize them [s3a] only in the period the sales or usage actually occur! [two_var] Watch two crisp examples. [v1] Polar Inc. signs a four-year retail lease with $420,000 of total fixed rent plus [ti2] 2% of tenant sales. In Year 1, the tenant sells $600,000. Straight-line fixed rent is $420,000 divided by 4, or $105,000; add 2% of $600,000, or $12,000, for [t1] $117,000 total Year 1 lease income. [v2] Grizzly Industries leases a machine for $75,000 fixed rent plus [ti3] $20 per machine hour. At 1,500 hours, add $30,000 of usage fees for [t2] $105,000 total income. Never guess next year's sales or hours and average them in!

## Sublease classification rule (sub)

```screen
# The #1 sublease rule: test against the __@ti1* underlying asset__
flow
- @q1 You are the intermediate lessor // (head lessee who subleases to a third party) | Next > Test the 5 classification criteria
- @q2 Measure lease term & fair value against // the __@q2a* underlying physical asset__ (NOT your ROU asset!) | No > __@n1* Operating sublease__ (keep head ROU & liability)
- (end) @q3 __@q3a* Sales-type / direct financing sublease__ (derecognize ROU; KEEP head liability!)
--- @trap
# Grizzly's machine: __@ti2 96% of ROU__, yet only __@ti3 40% of asset life__!
[left 64]
stack max=10 Underlying machine life: 10 years
- @a1 gray 6 6 yrs ;; Remaining life outside sublease
- @a2 green 4 4 yrs ;; __@a2a* Sublease term (40%)__
stack max=10 Grizzly's head ROU term: 4.17 years
- @b1 dark 4.17 4.17 yrs ;; Head lease ROU (96% covered)
text @w1 Under ASC 842, test 4 ÷ 10 = __@w1a* 40%__ (NOT 96%!), giving an __@w1b* Operating sublease__
[right]
image factory-machine 1:1 w=420
```

Now tackle the single trickiest topic in BAR leases: subleases. Suppose you lease a warehouse or machine from a landlord (the head lease), and then sublease it to another company. You are now an **intermediate lessor**, wearing two hats at once: lessee on the head lease and lessor on the sublease. [q1] You account for the two leases separately. [q2] Here is the #1 exam rule under ASC 842: when you classify the sublease, test the five criteria against [ti1] [q2a] the **underlying physical asset**, never against your own {ROU|R O U} asset! If it fails the criteria, it's an [n1] operating sublease; if it passes, it's a [q3] [q3a] sales-type or direct financing sublease. [trap] Look how dramatic that distinction is at Grizzly Industries. Grizzly leases a machine with a 10-year remaining economic life under a 4.17-year head lease, then subleases it for 4 years at 30% of the machine's fair value. [b1] Compare the 4-year sublease to Grizzly's [ti2] ROU asset and it covers 96% of the ROU! [a1] [a2] Compare it to the underlying machine and it's only [ti3] [a2a] 4 out of 10 years, or 40%, and 30% of fair value. [w1] ASC 842 forces you to use [w1a] 40% of the underlying machine, making it an [w1b] operating sublease!

## Operating vs. sales-type sublease (two)

```screen
# Two sublease outcomes on the __@ti1 intermediate lessor's books__
buckets h=190
- @o1 ![warehouse] __@o1a* Operating sublease__ (Bear: 8 / 38 yrs = 21%)
  - @o2 __@o2a* Keep__ original head ROU asset // and head lease liability
  - @o3 Continue normal head lease // expense
  - @o4 Record __@o4a* straight-line__ // sublease income separately
- @s1 ![factory-machine] __@s1a* Sales-type sublease__ (Bear: 7 / 9 yrs = 78%)
  - @s2 __@s2a* Derecognize__ the head ROU asset
  - @s3 Record __@s3a* net investment in sublease__ // (and any gain/loss)
  - @s4 __@s4a=yellow* KEEP head lease liability__ // unless landlord releases you!
```

Compare [ti1] both sublease outcomes side by side at Bear Co. [o1] [o1a] First, Bear subleases a warehouse for 8 years out of a 38-year remaining building life, 21%: an operating sublease. [o2] Bear [o2a] keeps both its original head ROU asset and its original head lease liability right on its balance sheet. [o3] It keeps booking head lease expense as usual, [o4] and books [o4a] straight-line sublease income separately without netting them. [s1] [s1a] Second, Bear subleases equipment for 7 years out of a 9-year remaining useful life, 78%, clearing the major-part threshold: a sales-type sublease. [s2] Bear [s2a] derecognizes its head ROU asset, [s3] records a [s3a] net investment in the sublease receivable along with any gain or loss, [s4] and watch the favorite BAR trap: Bear [s4a] keeps the original head lease liability on its balance sheet! Subleasing does not erase your legal obligation to pay the landlord unless the landlord formally releases you.

## The whole thing on one screen (recap)

```screen
# Lessor operating leases, variable rent, and subleases
recap
- @r1 :building-2: Operating lease | Keep asset, depreciate normally, book fixed rent __@r1a* straight-line__
- @r2 :file-text: Initial direct costs | __@r2a* Defer and amortize__ over the lease term (never expense day one)
- @r3 :alert-triangle: Collectibility cap | When collection isn't probable, cap income at __@r3a* cash collected__
- @r4 :percent: Variable rent | Include __@r4a* index/rate__ at start; exclude sales/usage until incurred
- @r5 :git-branch: Sublease test | Classify against the __@r5a* underlying asset__, NEVER against your ROU asset
- @r6 :lock: Head lease liability | Even in a sales-type sublease, __@r6a* keep__ the head lease liability
```

Here's the entire lessor and sublease sheet. [r1] In a lessor operating lease, keep and depreciate the asset, and book total fixed rent [r1a] straight-line across rent-free periods. [r2] [r2a] Defer and amortize initial direct costs over the lease term, and book refundable deposits as liabilities. [r3] When collection isn't probable, cap cumulative lease income at [r3a] actual cash collected. [r4] Bake [r4a] index or rate payments into the start of the lease, and recognize sales or usage rent only when those sales or hours happen. [r5] Classify every sublease against the [r5a] underlying physical asset, never your ROU asset. [r6] And even when a sales-type sublease derecognizes your ROU asset, [r6a] keep your head lease liability on the books unless the landlord releases you.

## Where to go next (outro)

Knowing how operating leases and subleases fit beside sales-type leases closes one of the easiest point leaks in BAR leases. [links] The full Leases chapter is free on cpabear.com, with worked examples and practice questions on lessor leases and subleases. [next] Next, we stay in Unit 11 for sale and leaseback transactions that fail, plus off-market pricing adjustments. [date] See you there.
