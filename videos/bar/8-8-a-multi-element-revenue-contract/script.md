---
number: 8.8
title: A contract with // everything in it
subtitle: Multi-element allocation, contract modifications, and IP licenses under ASC 606
bear: checklist
voice: Rob
spoken: shine
---

## Putting every ASC 606 twist into one deal (hook)

```screen
# BAR combines __@ti1 five ASC 606 twists__ in one contract
[left 40]
image contract 1:1 w=480
[right]
big @one Real exam simulations stack // __@one2* multiple rules together__
list plain
- @a1 __@a1a* Variable bonuses__ and the constraint
- @a2 __@a2a* Allocation__ by standalone selling price
- @a3 __@a3a* Contract modifications__ mid-stream
- @a4 __@a4a* IP licenses__ and sales-based royalties
--- @far
# Where FAR stops, and __@ti2 BAR tests judgment__
buckets h=190
- @f1 ![bookkeeper] FAR
  - @f2 Walks through the five steps // one clean contract at a time
- @b1 ![checklist] BAR
  - @b2 Bundles bonuses, __@b3* mid-contract changes__, // and __@b4* IP licenses__ in one case
```

You already know the five steps of revenue recognition under ASC 606 from FAR. [ti1] On BAR, the exam stops testing those steps in isolation and stacks them inside one messy contract. [one] A single simulation can combine [one2] four or five rules at once: [a1] a [a1a] performance bonus that may or may not be constrained, [a2] [a2a] multiple promises with different standalone selling prices, [a3] a [a3a] mid-contract change order, [a4] and an [a4a] intellectual property license earning sales-based royalties. [far] In FAR, [f1] [f2] you learn the five steps one at a time. [b1] In [ti2] BAR, [b2] you combine them cleanly across [b3] contract changes and [b4] IP licensing rules without losing track of a dollar. [title] In this video, we'll walk through [bundle] Bear Co.'s full multi-element contract with Polar Inc., check [asset] how timing creates a contract asset and quarterly revenue, navigate [mods] the three contract modification outcomes, work [catchup] prospective versus cumulative catch-up math, and separate [ip] functional from symbolic IP licenses.

## Bear Co.'s multi-element contract (bundle)

```screen
# Step 1 to 4: __@ti1 three promises__, __@ti2 $660,000__ total price
[left 46]
doc Supply agreement ;; Bear Co. to Polar Inc.
- @d1 Fixed price | $620,000
- @d2 On-time bonus | +$40,000 (probable)
- @d3 (hl@d3a) Transaction price | $660,000
[right]
table Promise | SSP | Share | Allocated
- @p1 Equipment | $450,000 | 60% | ((@v1 $412,000))
- @p2 Installation | 75,000 | 10% | ((@v2=black 62,000))
- @p3 2-yr maint. | 225,000 | 30% | ((@v3=black 186,000))
- (total) @p4 Total | $750,000 | 100% | $660,000
--- @why
# Why the __@ti3 $40,000 bonus__ goes straight to equipment
stack max=660000 Final allocation ($620k fixed by SSP + $40k bonus to equipment)
- @s1 green 412000 $412,000 ;; __@s2a* Equipment__ ($372k + $40k bonus)
- @s3 gray 186000 $186,000 ;; Maintenance (30%)
- @s4 dark 62000 $62k ;; Install
note @k1 Watch the constraint ;; Kodiak's $60,000 bonus with high risk of reversal is __@k1a=yellow* excluded__ ($0 until resolved)
```

Start with one complete multi-element deal. Bear Co. signs a contract with Polar Inc. promising [ti1] three distinct performance obligations: specialized equipment, installation, and two years of preventive maintenance. [d1] The fixed fee is $620,000. [d2] Bear also earns a $40,000 bonus if it delivers the equipment on time, and management concludes a significant reversal is not probable. [d3] [d3a] So the transaction price includes the bonus: [ti2] $660,000. Now check standalone selling prices, or {SSP|S S P}, which total $750,000: [p1] equipment $450,000, or 60%, landing at [v1] $412,000; [p2] installation $75,000, or 10%, at [v2] $62,000; [p3] and maintenance $225,000, or 30%, at [v3] $186,000. [p4] Watch why: [why] don't spread the [ti3] $40,000 bonus across all three promises! Because the bonus relates solely to delivering the equipment on time, allocate the $620,000 fixed price by SSP first: 60% is $372,000 for equipment, [s3] 30% is $186,000 for maintenance, and [s4] 10% is $62,000 for installation. [s1] Then add the full $40,000 bonus straight onto [s2a] equipment, bringing it to $412,000. [k1] Contrast that with Kodiak Partners' $60,000 bonus where weather delays make reversal likely: the constraint [k1a] excludes it completely until the uncertainty clears.

## Revenue timing and contract assets (asset)

```screen
# Step 5: __@ti1 different timing__ for each promise
cards h=190
- @t1 ![delivery-truck] __@t1+0.2* Equipment ($412k)__ ;; Point in time // per unit delivered
- @t2 ![factory-machine] __@t2+0.2* Installation ($62k)__ ;; Point in time // when complete
- @t3 ![calendar] __@t3+0.2* Maintenance ($186k)__ ;; Over time // __@t3a* $23,250 / quarter__
--- @entry
# Half the equipment ships, yet Polar pays __@ti2 only after install__
[left 64]
journal Delivery of 50% of equipment
- @dr Dr Contract asset | 206,000
- @cr Cr Revenue | 206,000
note @n1 Contract asset vs. receivable ;; Use __@n1a* Contract asset__ when billing still waits on another promise (not just time)
[right]
image delivery-truck 1:1 w=420
```

Now recognize revenue as each obligation is satisfied, because [ti1] each promise follows its own clock. [t1] Equipment recognizes at a point in time as units deliver. [t2] Installation recognizes when installation is complete. [t3] Two years of maintenance, eight quarters, recognizes straight-line over time at [t3a] $23,250 per quarter. [entry] Suppose Bear delivers half the equipment on March 31, earning half of $412,000, or $206,000, [ti2] but Polar does not owe cash until Bear finishes installing the equipment. [dr] Bear debits Contract asset for $206,000, [cr] and credits Revenue for $206,000. [n1] Keep that distinction razor sharp: an unconditional right to cash waiting only for the passage of time is an accounts receivable, while a right to cash that still depends on completing another obligation is a [n1a] contract asset.

## Three contract modification paths (mods)

```screen
# A mid-stream change takes __@ti1 one of three paths__
flow
- @q1 Does the change add __@q1a* distinct__ goods // at their standalone selling price? | Yes > __@p1* Separate contract__ (leave old deal alone)
- @q2 Are the remaining goods __@q2a* distinct__ // from what was already delivered? | Yes > __@p2* Prospective__ (blend remaining price & units)
- (end) @q3 __@q3a* Cumulative catch-up__ (single over-time obligation: adjust revenue today)
--- @bear
# Bear Co. adds 40 units at $42 after __@ti2 60 of 100 delivered__
buckets h=190
- @s1 ![coins] __@s1a* Case A: SSP is $42__
  - @s2 Distinct goods __@s2a* at SSP__
  - @s3 Separate contract: old 40 stay // at $50, new 40 at $42
- @s4 ![tilted-scale] __@s4a* Case B: SSP is $50__
  - @s5 Distinct, __@s5a=yellow below SSP__ ($42 vs. $50)
  - @s6 Prospective blend: 40 × $50 + 40 × $42 // ÷ 80 = __@s6a* $46 per unit__
```

Now suppose a customer calls halfway through and changes the contract. [ti1] Under ASC 606, every contract modification follows a clean two-question fork into three possible treatments. [q1] First, does the change add [q1a] distinct goods or services priced at their standalone selling price? If yes, treat it as a [p1] separate new contract and leave the original contract untouched. [q2] If not, ask whether the remaining goods are [q2a] distinct from what you already delivered. If yes, account for it [p2] prospectively: terminate the old deal, fold the unrecognized revenue into the new price, and spread that blended price over all remaining units. [q3] If the remaining work is not distinct, such as modifying a single custom building already under construction, record a [q3a] cumulative catch-up adjustment right on the modification date. [bear] Watch Bear Co. supply 100 standard coolers at $50 each. [ti2] After delivering 60, Polar adds 40 more at $42. [s1] [s1a] If $42 reflects standalone selling price, [s2] [s2a] it's a separate contract: [s3] the remaining 40 original units still book at $50, and the 40 new ones at $42. [s4] [s4a] If standalone selling price is still $50, [s5] [s5a] the $42 price is a discount. [s6] Blend the 40 remaining original units at $50, $2,000, with the 40 new units at $42, $1,680, across 80 remaining units: [s6a] $46 per unit going forward, with zero change to the 60 units already sold.

## Cumulative catch-up math (catchup)

```screen
# Polar Inc. adds a __@ti1 $900,000 wing__ to a factory in progress
table Polar Inc. factory contract | Original | After change
- @r1 Contract price | $3,000,000 | $3,900,000
- @r2 Estimated total cost | $2,000,000 | $2,500,000
- @r3 Cost incurred to date | $800,000 | $800,000
- @r4 Percent complete | ((@p1=black 40%)) | ((@p2 32%))
- (total) @r5 __@r5a=arrow Cumulative revenue__ | $1,200,000 | ((@c2 $1,248,000))
--- @bridge
# Catch-up on modification day: __@ti2 +$48,000__, then Year 2
[left 72]
bridge h=440 $k
- @b1 (start) Recognized in Yr 1 (40%) | 1,200
- @b2 green Mod-day catch-up (32% new) | +48
- @b3 green Rest of Yr 2 (to 80% done) | +1,872
- @b4 (total) Cumul. revenue at end Yr 2 | 3,120
text @b5 Total Year 2 revenue = $48,000 catch-up + $1,872,000 = __@b5a* $1,920,000__
[right]
image calendar 1:1 w=360
```

Now watch the third path: cumulative catch-up. Polar Inc. is building a single custom factory for $3,000,000 with estimated costs of $2,000,000. [r1] [r2] [r3] At the end of Year 1, Polar has incurred $800,000 of cost, [r4] [p1] 40% complete, [r5] [r5a] recognizing $1,200,000 of revenue. At the start of Year 2, the customer adds [ti1] a $900,000 wing costing $500,000, part of the same single performance obligation. Price jumps to $3,900,000 and total estimated cost rises to $2,500,000. Divide the same $800,000 spent so far by the new $2,500,000 total: progress drops from 40% to [p2] 32%. Multiply 32% by $3,900,000, and cumulative revenue to date should be [c2] $1,248,000. [bridge] Watch the bridge: [b1] Polar already recorded $1,200,000 in Year 1. [b2] On modification day, Polar books a [ti2] +$48,000 cumulative catch-up adjustment immediately. [b3] By the end of Year 2, Polar reaches $2,000,000 of $2,500,000 total cost, 80% complete, [b4] putting cumulative revenue at $3,120,000. [b5] Subtract Year 1's $1,200,000, and Year 2 recognizes [b5a] $1,920,000 in total.

## Functional vs. symbolic IP (ip)

```screen
# Two kinds of __@ti1 intellectual property license__
buckets h=190
- @f1 ![software-box] __@f1a* Functional IP__ (point in time)
  - @f2 Standalone functionality // as delivered
  - @f3 Software, films, music, // drug formulas
  - @f4 Recognize __@f4a* upfront__ // when customer can use it
- @s1 ![scale] __@s1a* Symbolic IP__ (over time)
  - @s2 Value relies on licensor's // __@s2a* ongoing support__
  - @s3 Brand names, logos, // sports franchises
  - @s4 Recognize __@s4a* ratably__ // across the license term
--- @royalty
# Sales-based royalty exception: __@ti2 never estimate upfront__
[left 40]
image coins 1:1 w=450
[right]
table 4-yr symbolic brand license | Year 1 revenue
- @r1 Upfront fee ($400,000 ÷ 4 yrs) | $100,000
- @r2 3% royalty on $2,500,000 sales | $75,000
- (total) @r3 __@r3a=arrow Total Year 1 revenue__ | ((@v3 $175,000))
note @e1 Exception rule ;; Book royalties only when __@e1a* later of__ sales occurring or promise satisfied
```

Finish with one last ASC 606 staple on BAR: [ti1] licenses of intellectual property. Separate functional IP from symbolic IP. [f1] [f1a] Functional IP has standalone value the moment it ships, [f2] without ongoing updates from the licensor: [f3] completed software, films, music, or drug formulas. [f4] Recognize fixed license fees [f4a] at a point in time when the customer can use the license. [s1] [s1a] Symbolic IP derives its value from the licensor's [s2] [s2a] ongoing brand-building and support: [s3] brand names, trade logos, and sports franchises. [s4] Recognize fixed fees [s4a] over time across the license period. [royalty] Now add the [ti2] sales-based or usage-based royalty exception. Normally ASC 606 makes you estimate variable consideration upfront, yet for IP licenses it forbids estimating sales-based royalties early. Suppose a company grants a four-year symbolic brand license for a $400,000 upfront fee plus 3% of customer sales, and Year 1 sales hit $2,500,000. [r1] Amortize the $400,000 fixed fee straight-line: $100,000. [r2] Add 3% of actual Year 1 sales: $75,000. [r3] [r3a] Year 1 revenue is [v3] $175,000. [e1] Sales-based royalties wait until the [e1a] later of the customer's sales occurring or the performance obligation being satisfied.

## The whole thing on one screen (recap)

```screen
# Multi-element contracts, modifications, and IP
recap
- @r1 :coins: Variable bonuses | Include if reversal isn't probable; allocate directly if tied to __@r1a* one promise__
- @r2 :file-check: Contract asset | Earned revenue waiting on __@r2a* another promise__ (not just time)
- @r3 :git-branch: Separate contract | Modification adds __@r3a* distinct goods at SSP__
- @r4 :sliders-horizontal: Prospective blend | Remaining goods distinct, priced __@r4a* below SSP__
- @r5 :refresh-cw: Cumulative catch-up | Single over-time contract modified: adjust __@r5a* today__
- @r6 :award: IP licenses | Functional = __@r6a* point in time__; symbolic = over time; royalties when sold
```

Here's the full ASC 606 toolkit on one screen. [r1] Include probable variable bonuses, exclude constrained ones, and assign a bonus directly when it relates to [r1a] a single promise. [r2] Book a [r2a] contract asset when payment still waits on finishing another promise. [r3] For modifications, distinct goods at standalone selling price form a [r3a] separate contract; [r4] distinct goods below SSP trigger a [r4a] prospective blended price; [r5] and non-distinct changes to an over-time job require a [r5a] cumulative catch-up today. [r6] Finally, recognize functional IP [r6a] upfront, symbolic IP over time, and sales-based royalties only as sales actually occur.

## Where to go next (outro)

When a BAR simulation hands you a loaded contract, solve it one layer at a time: price and constraint, allocation, modification path, and timing. [links] The full Revenue Recognition chapter is free on cpabear.com, with practice questions on multi-element deals, modifications, and IP licenses. [next] Next, we stay in Unit 8 to tackle graded vesting, option repricings, tax effects, and profits interests in stock compensation. [date] See you there.
