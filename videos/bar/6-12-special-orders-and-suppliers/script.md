---
number: 6.12
title: What you give up: // special orders and suppliers
subtitle: Opportunity cost at idle vs. full capacity, sourcing, and Five Forces
bear: idea
voice: Rob
spoken: shine
---

## Opportunity cost decides the price floor (hook)

```screen
# Capacity changes what a __@ti1 special order__ truly costs
[left 40]
image factory 1:1 w=480
[right]
big @one A one-time order below list price // turns on __@one2* idle vs. full capacity__
list plain
- @a1 __@a1a* Idle capacity:__ count incremental costs only
- @a2 __@a2a* Full capacity:__ add __@a2b* lost regular margin__ // (the opportunity cost)
- @a3 Same lens guides __@a3a* suppliers__ // and __@a3b* competitive strategy__
--- @far
# Where FAR stops, and __@ti2 BAR prices the decision__
buckets h=190
- @f1 ![bookkeeper] FAR
  - @f2 Packs fixed overhead into // inventory under absorption
- @b1 ![scale] BAR
  - @b2 Strips out __@b3* unavoidable fixed costs__ // and adds __@b4* opportunity cost__
```

A customer offers to buy twenty thousand notebooks in a single special order, well below your regular price. Should you say yes or walk away? [ti1] The answer turns completely on capacity, because capacity decides whether the order carries an opportunity cost. [one] [one2] Idle capacity versus full capacity flips the exact same offer from a clear profit to a steep loss. [a1] With [a1a] idle capacity, you count only the incremental costs the order adds. [a2] At [a2a] full capacity, every special unit pushes out a regular customer, so you must also cover the [a2b] contribution margin you give up. [a3] That same economic thinking guides long-term calls on [a3a] suppliers, diversification, and [a3b] competitive strategy. [far] In FAR, [f1] [f2] absorption costing spreads fixed overhead into every unit on the balance sheet. [b1] In [ti2] BAR, [b2] decision analysis strips out [b3] unavoidable fixed overhead and prices [b4] what you give up. [title] In this video, we'll price [bear] Bear Co.'s special order at idle and full capacity, work [var] setup fees and avoided commissions at Polar Inc. and Grizzly Industries, weigh [market] four strategic responses to market forces, and apply [porter] Porter's Five Forces to see where profit gets squeezed.

## Bear Co.'s special order: idle vs. full capacity (bear)

```screen
# Bear Co. gets a __@ti1 $7.50 offer__ for 20,000 notebooks
[left 40]
image warehouse 1:1 w=450
[right]
big @o1 Retailer asks for 20,000 notebooks at $7.50
list plain
- @o2 Regular selling price: $10.00
- @o3 Variable cost: $6.00
- @o4 Fixed overhead allocated: $2.00 per unit
--- @card
# Separate __@ti2 relevant__ costs from __@ti3 irrelevant__ ones
table Bear Co. notebook | Per unit | Relevant?
- @r1 Regular selling price | $10.00 | Only if full
- @r2 Variable cost | 6.00 | __@v1* Yes__ (incremental)
- (total) @r3 Regular contribution margin | ((@cm $4.00)) | Opportunity cost if full
- @r4 Fixed overhead | $2.00 | __@fx=yellow* No__ (paid either way)
--- @two
# Exact same $7.50 offer, __@ti4 opposite answers__
buckets h=190
- @i1 ![factory-machine] __@i1a* Idle capacity__
  - @i2 Displaces __@i2a* zero__ regular sales
  - @i3 Floor: __@i3a* $6.00__ variable cost
  - @i4 Gain: 20,000 × ($7.50 - $6.00) // = __@i4a* +$30,000__ (Accept)
- @f1 ![truck] __@f1a* Full capacity__
  - @f2 Displaces 20,000 regular sales // (loses __@f2a=yellow* $4.00__ each)
  - @f3 Floor: $6.00 + $4.00 = __@f3a* $10.00__
  - @f4 Loss: 20,000 × ($7.50 - $10.00) // = __@f4a=yellow* -$50,000__ (Reject)
--- @walk
# Full capacity swings income by __@ti5 -$80,000__
bridge h=440 $k
- @b1 (start) Idle-capacity gain | 30
- @b2 green Lost regular CM (20k × -$4) | -80
- @b3 (total) Full-capacity impact | -50
```

Work Bear Co.'s notebooks step by step. [o1] A retailer offers [ti1] $7.50 each for 20,000 notebooks. [o2] Bear normally sells them for $10.00, [o3] with $6.00 of variable cost [o4] and $2.00 of allocated fixed overhead at normal volume. [card] Before doing any math, separate [ti2] relevant costs from [ti3] irrelevant ones. [r1] The $10.00 list price matters only if the order displaces regular customers. [r2] The $6.00 variable cost is [v1] always relevant because Bear incurs it to build the extra notebooks. [r3] That leaves a regular contribution margin of [cm] $4.00 per unit. [r4] Fixed overhead of $2.00 is [fx] irrelevant, because Bear pays the factory rent either way. [two] Now watch capacity flip the exact same offer into [ti4] opposite decisions. [i1] With [i1a] idle capacity, [i2] Bear displaces [i2a] zero regular sales. [i3] Any price above [i3a] $6.00 adds profit, [i4] so $7.50 earns $1.50 per notebook, [i4a] plus $30,000 total: accept. [f1] At [f1a] full capacity, [f2] every notebook replaces a regular sale worth [f2a] $4.00 of margin. [f3] The price floor jumps to $6.00 plus $4.00, [f3a] $10.00. [f4] Accepting $7.50 leaves Bear [f4a] $50,000 worse off: reject. [walk] Look at [ti5] the bridge between the two worlds: [b1] plus $30,000 when idle, [b2] minus $80,000 of lost regular contribution margin at full capacity, [b3] landing at minus $50,000.

## Setup fees and avoided commissions (var)

```screen
# Twist 1: idle capacity + __@ti1 logo setup__ (Polar Inc.)
table Polar Inc. ski club order (5,000 jackets) | Per jacket | Include?
- @p1 Variable manufacturing cost | $34.00 | __@p1a* Yes__
- @p2 Sales commission (not paid here) | $6.00 | __@p2a=yellow No__ (avoided)
- @p3 Fixed manufacturing overhead | $15.00 | __@p3a=yellow No__ (irrelevant)
- @p4 Logo setup ($10,000 ÷ 5,000) | $2.00 | __@p4a* Yes__ (order-specific)
- (total) @p5 __@p5a=arrow Minimum acceptable price__ | ((@pm $36.00)) |
--- @griz
# Twist 2: full capacity at __@ti2 Grizzly Industries__
stack max=40 Grizzly Industries' minimum price per unit: $36
- @g1 gray 20 $20.00 ;; Order variable ($24 - $4 commission)
- @g2 green 16 $16.00 ;; __@g2a* Lost regular CM__ ($40 - $24)
text @g3 Regular sales earn $16 CM; special order pays no $4 commission, so __@g3a* $20 + $16 = $36__
note @g4 Trap alert ;; Do not pick $40: __@g4a=yellow* saved commission lowers the floor__ even at full capacity
```

The exam loves adding two sharp twists to special orders: a one-time setup fee and a skipped sales commission. First, look at Polar Inc., which sells jackets for $80 and has idle capacity for a ski club's 5,000-jacket order needing [ti1] $10,000 of logo setup, with no sales commission. [p1] Include the $34 variable manufacturing cost, [p1a] yes. [p2] Exclude the $6 sales commission: [p2a] no, because Polar won't pay a commission on this direct order. [p3] Exclude the $15 fixed overhead: [p3a] no, paid either way. [p4] Include the order-specific logo setup: $10,000 divided by 5,000 jackets is [p4a] $2.00 per jacket. [p5] [p5a] Polar's floor is [pm] $36.00. [griz] Now work the full-capacity version at [ti2] Grizzly Industries, operating at full capacity of 50,000 units sold at $40, with $24 variable cost including a $4 commission, plus $8 fixed overhead. A distributor wants 8,000 units with no commission. [g1] Because no commission is paid on the order, its own incremental cost is $24 minus $4, or $20. [g2] Each displaced regular sale gave up $40 minus its full $24 variable cost, [g2a] $16 of contribution margin. [g3] Add them: [g3a] $20 plus $16 equals $36. [g4] Watch the trap: even at full capacity, [g4a] avoiding the $4 commission lowers the break-even floor to $36, four dollars below the $40 list price.

## Four responses to market forces (market)

```screen
# Market responses: __@ti1 inputs__ and __@ti2 products__
cards h=200
- @m1 ![paper-mill] __@m1+0.2* Sourcing inputs__ ;; Spread across vendors or // __@m1a* buy a supplier__
- @m2 ![factory-machine] __@m2+0.2* Innovate & diversify__ ;; __@m2a* Related__ (adjacent) vs. // __@m2b* unrelated__ (new industry)
--- @m2b_slide
# Market responses: __@ti3 markets__ and __@ti4 costs__
cards h=200
- @m3 ![globe] __@m3+0.2* New markets__ ;; New regions add rule, // culture & currency risk
- @m4 ![scale] __@m4+0.2* Cut costs__ ;; Automation, lean waste cuts, // outsourcing, scale
--- @sourcing
# Fixing single-supplier risk: __@ti5 two choices__
buckets h=190
- @s1 ![three-trucks] __@s1a* Multi-sourcing__
  - @s2 Spread purchases across // suppliers and regions
  - @s3 Cuts disruption risk, // usually at __@s3a=yellow higher cost__
- @s4 ![paper-mill] __@s4a* Backward integration__
  - @s5 Buy a supplier outright // (Bear Co. buys a __@s5a* paper mill__)
  - @s6 Secures supply, but // __@s6a=yellow ties up capital__
```

Now zoom out from one order to the market forces that reshape a company's long-term strategy. Management has four main strategic levers. First, [ti1] inputs and [ti2] products. [m1] Sourcing production inputs tackles concentration risk by spreading purchases or choosing to [m1a] buy a supplier. [m2] Innovating and diversifying products spreads demand risk: [m2a] related diversification moves into adjacent lines, like Sloth Security adding cybersecurity consulting beside physical security, while [m2b] unrelated diversification enters a brand-new industry, like a food company buying a tech firm. [m2b_slide] Next, [ti3] markets and [ti4] costs. [m3] Seeking new geographic or customer markets drives top-line growth, while introducing new regulations, cultural differences, and foreign currency exposure. [m4] Productivity and cost-cutting initiatives protect squeezed margins through automation, lean manufacturing to eliminate waste, outsourcing non-core functions, and economies of scale. [sourcing] Look closely at [ti5] Bear Co.'s two options after a fire at its sole paper mill halts deliveries for two months. [s1] [s1a] Multi-sourcing [s2] spreads paper orders across several mills and regions, [s3] cutting disruption risk at a slightly [s3a] higher unit cost. [s4] [s4a] Backward vertical integration [s5] buys a [s5a] paper mill of its own, securing supply [s6] at the cost of [s6a] tying up capital in running a new business. Buying your own supplier is backward integration, never diversification.

## Porter's Five Forces (porter)

```screen
# Five forces shape __@ti1 industry profitability__
table Force | Key question
- @f1 __@f1a* Threat of new entrants__ | How low are barriers to enter?
- @f2 __@f2a* Bargaining power of suppliers__ | Can few vendors raise input prices?
- (hl@buy) @f3 __@f3a* Bargaining power of buyers__ | Can big customers force prices down?
- @f4 __@f4a* Threat of substitutes__ | Can another product type replace ours?
- @f5 __@f5a* Competitive rivalry__ | How fierce is fighting among rivals?
--- @kodiak
# Worked check: __@ti2 Kodiak Partners__
[left 40]
image shops 1:1 w=450
[right]
big @k1 Private-label cleaner maker
list plain
- @k2 Buys chemicals from __@k2a* dozens of vendors__ // (low supplier power)
- @k3 __@k3a=yellow* Three retail chains__ buy 85% // and can switch cheaply
- @k4 Dominant squeeze: __@k4a* buyer power__
--- @sub
# Buyer power vs. __@ti3 threat of substitutes__
buckets h=190
- @u1 ![shops] __@u1a* Buyer power__
  - @u2 Retailers switch to another // maker of the __@u2a* same product__
- @u3 ![factory] __@u3a* Substitutes__
  - @u4 Customers switch to a // __@u4a* different kind__ of product // (steam instead of spray)
```

Finally, tie sourcing and pricing together with Michael Porter's Five Forces, which explains why high-barrier industries like pharmaceuticals enjoy wide margins while general retail battles for pennies. [ti1] Five forces compete for industry profit. [f1] [f1a] Threat of new entrants asks how easily newcomers can enter the market. [f2] [f2a] Bargaining power of suppliers asks whether a few vendors can dictate input terms. [f3] [buy] [f3a] Bargaining power of buyers asks whether concentrated customers can push prices down. [f4] [f4a] Threat of substitutes asks whether an alternative type of product meets the same need. [f5] [f5a] Competitive rivalry tracks how intensely existing competitors fight. [kodiak] Test that on [ti2] [k1] Kodiak Partners, which manufactures store-brand cleaning products. [k2] Kodiak buys chemicals from [k2a] dozens of suppliers, so supplier power is weak. [k3] Meanwhile, [k3a] just three retail chains buy 85% of its output and can move to another manufacturer cheaply. [k4] The force limiting Kodiak's margins is [k4a] bargaining power of buyers. [sub] And keep buyer power separate from [ti3] threat of substitutes: [u1] [u1a] buyer power is when [u2] chains threaten to move to another maker of the [u2a] same cleaning spray. [u3] [u3a] A substitute is when [u4] shoppers switch to a [u4a] different kind of product altogether, like steam cleaners with no chemicals.

## The whole thing on one screen (recap)

```screen
# Special orders, suppliers, and Five Forces
recap
- @r1 :factory: Idle capacity | Floor = __@r1a* incremental variable + setup__
- @r2 :trending-up: Full capacity | Floor = incremental + __@r2a* lost regular CM__
- @r3 :ban: Fixed & commissions | Drop __@r3a* unavoidable fixed__ and unpaid commissions
- @r4 :truck: Supplier risk | Multi-sourcing vs. __@r4a* backward integration__
- @r5 :git-branch: Diversification | __@r5a* Related__ (adjacent) vs. unrelated
- @r6 :shield: Five Forces | Entrants, suppliers, __@r6a* buyers__, substitutes, rivalry
```

Here's the whole thing on one screen. [r1] At idle capacity, a special order's floor is its [r1a] incremental variable costs plus any order-specific setup. [r2] At full capacity, add the [r2a] contribution margin lost on displaced regular sales. [r3] Always strip out [r3a] unavoidable fixed overhead and any sales commission the special order doesn't pay. [r4] To manage supplier concentration, weigh multi-sourcing against [r4a] backward vertical integration, which secures inputs while tying up capital. [r5] Keep [r5a] related diversification in adjacent products distinct from unrelated moves into new industries. [r6] And use Porter's Five Forces, entrants, suppliers, [r6a] buyers, substitutes, and rivalry, to pinpoint what squeezes an industry's margins.

## Where to go next (outro)

Whether you're pricing a one-time order or choosing a supplier strategy, the right call always counts what changes and what you give up. [links] The full chapter on economic and market influences is free on cpabear.com, with practice questions on special orders, integration, and Five Forces. [next] That wraps up Area One. Next, we start Area Two on technical accounting and reporting, beginning with indefinite-lived intangible assets and goodwill impairment. [date] See you there.
