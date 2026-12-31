---
number: 6.12
title: Capitalize or deduct?
subtitle: Repairs, improvements, safe harbors, and loan costs
bear: watering-can
voice: Rob
spoken: shine
links: Determination of Basis: the chapter, practice questions, and a simulation
---

## Why the line matters (hook)

```screen
# Every business bill faces __@ti1 one choice__
[left 46]
image repair-vs-roof-upgrade 4:3 w=560
[right]
big @a1 __@a1b* Deduct it now__
list plain
- @a2 Lowers this year's tax __@a2b right away__
big @a3 __@a3b* Capitalize it__
list plain
- @a4 Added to basis, recovered __@a4b over years__
--- @tm
# Timing is __@ti2 the whole fight__
buckets h=210
- @t1 ![broken-pipe] Expense it
  - @t1 __@t1b Keeps it running__
  - @t2 Basis __@t2b stays put__
- @t3 ![new-roof] Capitalize it
  - @t3 __@t3b Creates or improves__ an asset
  - @t4 Recovered through __@t4b* depreciation or amortization__
```

When a business pays a bill for a building, a machine, or a loan, it faces [ti1] one choice. [a1] Can it [a1b] deduct the cost now, [a2] lowering this year's tax [a2b] right away? [a3] Or must it [a3b] capitalize the cost, [a4] add it to basis, and recover it [a4b] over years? [tm] Timing is [ti2] the whole fight. [t1] An expense [t1b] keeps property running, [t2] so basis [t2b] stays put. [t3] A capital cost [t3b] creates or improves an asset, [t4] recovered through [t4b] depreciation or amortization. [title] We'll sort [line] improvements from repairs, check [basis] what enters cost basis, use [supplies] supplies and [safe] the de minimis safe harbor, track [loans] loan costs, and map [together] where every dollar lands.

## Improvements versus repairs (line)

```screen
# Three tests say __@ti1* capitalize it__
stairs
- @s1 Does the work // __@s1b better__ the property? | @s1+1.5 Yes > Capitalize
- @s2 Does it __@s2b restore__ // a major part? | @s2+1.6 Yes > Capitalize
- @s3 Does it __@s3b adapt__ it // to a new use? | @s3+1.5 Yes > Capitalize
- @s4 (end) Keeps it working: // __@s4b* deduct as a repair__
--- @wh
# Polar Inc. works on __@ti2 its warehouse__
[left 38]
image warehouse 1:1 w=480
[right]
list plain
- @w1 A new roof, and a new // __@w1b heating and cooling__ system
- @w2 A new __@w2b loading bay__ addition
- @w3 Repainting walls, __@w3b patching__, // cleaning, and a cracked pipe
--- @cd
# Four jobs on __@ti3 the same building__
cards h=190
- @c1 ![new-roof] __@c1b New roof__ ;; $48,000
- @c2 ![builder] __@c2b Loading bay__ ;; $30,000
- @c3 ![wall-paint] __@c3b Repainting__ ;; $6,200
- @c4 ![broken-pipe] __@c4b Cracked pipe__ ;; $600
--- @tb
# Three improvements add __@ti4 $100,000 to basis__
table Polar Inc., 2026 | Why it is capital | Add to basis
- @b1 New roof | Restores a major part | ((@b1b $48,000))
- @b2 New HVAC system | Restores a major system | ((@b2b 22,000))
- @b3 Loading bay addition | Structural addition | ((@b3b 30,000))
- (total) @b4 Total added to basis | | ((@b4b $100,000))
--- @rp
# Routine repairs deduct __@ti4b $9,000 now__
table Polar Inc., 2026 | Keeps it working | Deduct now
- @d1 Repainting interior walls | Ordinary upkeep | ((@d1b=black $6,200))
- @d2 Fixing a cracked pipe | Restores normal flow | ((@d2b=black 600))
- @d3 Wall patching and cleaning | Routine maintenance | ((@d3b=black 2,200))
- (total) @d4 Total deducted now | | ((@d4b $9,000))
--- @pt
# Change one fact on __@ti5 the same roof__
[left 38]
image new-roof 1:1 w=460
[right]
table The warehouse roof | Treatment
- @p1 Replace the entire roof, $48,000 | __@p1b* Capitalize__
- @p2 Patch one leak, $1,500 | __@p2b* Deduct now__
text @p3 Do not ask what you touched. // Ask __@p3b* what the work did__
```

Start with existing property. Ask three questions to see if you must [ti1] capitalize a cost. [s1] Does the work [s1b] better the property? [s2] Does it [s2b] restore a major part? [s3] Or does it [s3b] adapt it to a new use? Structural changes and additions are capital, too. [s4] If the answer is no all the way down, and the work only keeps property running normally, [s4b] deduct it as a repair. [wh] Polar spends money on [ti2] its warehouse in 2026: [w1] a new roof and [w1b] heating and cooling system, [w2] a [w2b] loading bay addition, [w3] plus repainting walls, [w3b] patching, cleaning, and a cracked pipe. [cd] Four of [ti3] those jobs sit side by side: [c1] a [c1b] new roof for $48,000, [c2] a [c2b] loading bay for $30,000, [c3] [c3b] repainting for $6,200, [c4] and a [c4b] cracked pipe for $600. [tb] First, total the improvements. [b1] Replacing the whole roof restores a major part, adding [b1b] $48,000 to basis. [b2] The new {HVAC|H V A C} system restores a major system, adding [b2b] $22,000, [b3] and the loading bay adds [b3b] $30,000, [b4] putting [b4b] $100,000 into basis, so [ti4] three improvements add $100,000. [rp] Next, total the repairs. [d1] Repainting walls keeps them in ordinary shape and deducts [d1b] $6,200. [d2] Fixing the cracked pipe adds [d2b] $600, [d3] and patching and cleaning add [d3b] $2,200, [d4] giving [d4b] $9,000 [ti4b] deducted now. [pt] Change one fact on [ti5] the same roof. [p1] Replace the whole roof, and you [p1b] capitalize it. [p2] Patch one leak for $1,500, and you [p2b] deduct it now. [p3] Never ask which part you touched. Ask [p3b] what the work did.

## What goes into cost basis (basis)

```screen
# Buying a machine adds __@ti1 more than its price__
[left 38]
image factory-machine 1:1 w=480
[right]
doc Invoice ;; Packaging machine
- @m1 Purchase price | ((@m1b=black $52,000))
- @m2 __@m2b Sales tax__ | 3,600
- @m3 __@m3b Freight__ | 1,400
- @m4 __@m4b Installation__ | 3,000
- (total) @m5 Cost basis | ((@m5b $60,000))
--- @tl
# Ready to use __@ti2 draws the line__
timeline 0..10 pad=40
- @tl 0 Polar Inc. buys // the machine
- @tl+0.5 5 __@rd Ready for use__
- @g1 span green 0..5 Price, tax, freight, installation
- @g2 span gray 5..10 Routine __@ol upkeep and service__
text @g3 Paid to __@g3b* get it ready__: capitalize
text @g4 Paid to __@g4b=yellow* keep it running__: deduct now
--- @re
# Polar Inc. buys __@ti5 land and a building__
[left 38]
image brick-shop 1:1 w=460
[right]
list plain
- @r1 Cash paid to seller: __@r1b $180,000__
- @r2 Seller's mortgage assumed: __@r2b $100,000__
- @r3 Legal, recording, and transfer fees: __@r3b $20,000__
text @r4 Ignore __@r4b=yellow the seller's old basis__
--- @lb
# Total cost counts __@ti3 debt and fees__
stack @c0 max=300000 Total cost of land and building: $300,000
- @c1 gray 180000 __@c1b=black $180,000__ ;; Cash paid
- @c2 green 100000 __@c2b $100,000__ ;; Mortgage
- @c3 dark 20000 __@c3b $20,000__ ;; Fees
text @c4 Debt assumed and closing fees are __@c4b* part of cost basis__
--- @al
# Split one price __@ti4 by fair market value__
stack @v0 max=400000 Appraised value: $400,000
- @v1 gray 80000 __@v1b 20%__ ;; Land, $80,000
- @v2 gray 320000 __@v2b 80%__ ;; Building, $320,000
stack @p0 max=300000 Total cost: $300,000
- @p1 dark 60000 __@p1b=black $60,000__ ;; Land
- @p2 green 240000 __@p2b $240,000__ ;; Building
text @p3 Land is __@p3b=yellow* never depreciated__; only the building depreciates
```

Before you repair an asset, set its starting cost basis. [m1] Polar buys a packaging machine for [m1b] $52,000, [m2] plus [m2b] $3,600 of sales tax, [m3] [m3b] $1,400 for freight, [m4] and [m4b] $3,000 for installation. [ti1] Every cost to acquire the machine and get it ready enters basis, [m5] giving [m5b] $60,000. [tl] The day it is [rd] ready for use [ti2] draws the line. [g1] Earlier costs enter basis. [g2] Later [ol] upkeep and service are repairs. [g3] Paid to [g3b] get it ready, capitalize. [g4] Paid to [g4b] keep it running, deduct now. [re] Real estate works the same way when Polar buys [ti5] land and a building. [r1] It pays [r1b] $180,000 cash, [r2] assumes the seller's [r2b] $100,000 mortgage, [r3] and pays [r3b] $20,000 in legal, recording, and transfer fees. [r4] Ignore [r4b] the seller's old basis; a buyer starts with its own cost. [lb] Put all three pieces on one bar: [ti3] total cost counts debt and fees. [c0] [c1] [c1b] $180,000 cash, [c2] [c2b] $100,000 mortgage, [c3] and [c3b] $20,000 fees make $300,000. [c4] Debt assumed and closing fees are [c4b] part of cost basis. [al] One price bought two assets, so split it [ti4] by fair market value. [v0] Of $400,000 appraised value, [v1] land is [v1b] 20% [v2] and the building is [v2b] 80%. [p0] On the $300,000 cost, [p1] land takes [p1b] $60,000 [p2] and the building starts at [p2b] $240,000. [p3] That split matters because land is [p3b] never depreciated.

## Materials and supplies (supplies)

```screen
# Small supplies have __@ti1 their own shortcut__
cards h=230
- @u1 ![paper-clips] __@u1b* $200 or less__ ;; Cost per item
- @u2 ![calendar] __@u2b* 12 months or less__ ;; Useful life
text @u3 Meet __@u3b either test__, and deduct it now
--- @ex
# Test three items at __@ti2 Polar Inc.__
table Item | Cost | Life | Result
- @e1 Hand tools | $180 | 3 years | __@e1b* Deduct now__
- @e2 Conveyor belts | 450 | 8 months | __@e2b* Deduct now__
- @e3 Diagnostic meter | 600 | 5 years | __@e3b=yellow Fails both__
--- @nx
# What if an item __@ti3 fails both tests__?
[left 38]
image tool-cabinet 1:1 w=480
[right]
list plain
- @n1 Costs __@n1b more than $200__
- @n2 Lasts __@n2b more than 12 months__
- @n3 Check __@n3b* the de minimis safe harbor__ next
```

Capitalizing every small tool or part would bury a business in depreciation lines. So supplies have [ti1] their own shortcut. [u1] Deduct an item right away if it costs [u1b] $200 or less, [u2] or lasts [u2b] 12 months or less. [u3] Passing [u3b] either test is enough; you don't need both. [ex] Test three items at [ti2] Polar. [e1] Hand tools at $180 lasting 3 years pass the $200 test, so [e1b] deduct now. [e2] Conveyor belts at $450 wearing out in 8 months pass the 12-month test, so [e2b] deduct now. [e3] A $600 diagnostic meter lasting 5 years [e3b] fails both tests. [nx] When an item [ti3] fails both tests, [n1] costing [n1b] more than $200 [n2] and lasting [n2b] longer than 12 months, don't automatically depreciate it. [n3] First, check [n3b] the de minimis safe harbor.

## The de minimis safe harbor (safe)

```screen
# The safe harbor asks for __@ti1 three things__
[left 38]
image receipts 1:1 w=460
[right]
big @h0 __@h0b* De minimis safe harbor__
list numbers
- @h1 Elect it __@h1b each year__ on the return
- @h2 Expense the items __@h2b* on your books__, too
- @h3 Stay at or under __@h3b the per-item limit__
--- @af
# Two ceilings depend on __@ti2 audited statements__
buckets h=210
- @f1 ![tax-return] Without an AFS
  - @f2 Up to __@f2b* $2,500__ per item or invoice
  - @f3 Book expensing procedures
- @f4 ![report] With an AFS
  - @f5 Up to __@f5b* $5,000__ per item or invoice
  - @f6 __@f6b* Written policy__ at start of year
small @f4 AFS: applicable financial statement, such as audited financial statements
--- @pn
# Panda Industries has __@ti3 no AFS__
[left 38]
image laptops 1:1 w=460
[right]
table Limit: $2,500 per item | Deduct | Capitalize
- @p1 10 printers at $2,300 | ((@p1b $23,000)) | $0
- @p2 4 laptops at $3,200 | ((@p2b=black 0)) | ((@p2c $12,800))
- (total) @p3 Total | ((@p3b=black $23,000)) | ((@p3c $12,800))
--- @cl
# The limit is __@ti4=yellow a ceiling, not an allowance__
stack @k0 max=3200 One laptop at Panda Industries: $3,200
- @k1 (hatch) 2500 $2,500 ;; __@k1b=yellow Cannot deduct__ the first $2,500
- @k2 dark 700 $700 ;; Over the limit
stack @k3 max=3200 Right answer: capitalize all of it
- @k4 green 3200 __@k4b* $3,200__ ;; Capitalize and depreciate
--- @cm
# Audited statements __@ti5 flip the laptops__
columns h=370 $ bare lines=2
- @m1 gray Panda Industries // No AFS ($2,500) // __@m1b=black $23,000__ | 23000
- @m2 green Polar Inc. // With AFS ($5,000) // __@m2b $35,800__ | 35800
text @m3 Same 10 printers and 4 laptops, counted __@m3b* item by item__
```

[h0] [h0b] The de minimis safe harbor lets a business deduct bigger purchases under [ti1] three rules. [h1] [h1b] Elect it each year on the return. [h2] Expense those items [h2b] on your books, too. [h3] Stay at or under [h3b] the per-item limit. [af] Which ceiling applies depends on [ti2] audited statements. [f1] Without an applicable financial statement, or AFS, [f2] the limit is [f2b] $2,500 per item or invoice, [f3] with book expensing procedures. [f4] With an AFS, such as audited financial statements, [f5] the limit rises to [f5b] $5,000, [f6] with a [f6b] written policy at the start of the year. [pn] Panda Industries has [ti3] no AFS, so its cap is $2,500. [p1] Ten printers at $2,300 each, priced separately on the invoice, deduct all [p1b] $23,000. [p2] Four laptops at $3,200 exceed $2,500, deducting [p2b] zero and capitalizing [p2c] $12,800. [p3] In total, [p3b] $23,000 is deducted and [p3c] $12,800 is capitalized. [cl] Never miss this trap: [ti4] the limit is a ceiling, not an allowance. [k0] On a $3,200 laptop, [k1] Panda [k1b] cannot deduct $2,500 [k2] and capitalize just $700. [k3] Once an item tops the cap, none of it qualifies, [k4] so all [k4b] $3,200 is capitalized. [cm] Give that same order to Polar, which has audited statements and a written policy. [m1] Panda deducts [m1b] $23,000. [m2] Polar's $5,000 cap covers the laptops too, deducting [m2b] $35,800 and [ti5] flipping the laptops. [m3] Always test [m3b] item by item, never against the $35,800 total.

## Loan costs and early payoffs (loans)

```screen
# Polar Inc. pays fees for __@ti1 a five-year loan__
[left 38]
image loan 1:1 w=480
[right]
doc Business loan ;; April 1, 2026 (5 years)
- @l1 Points | $6,000
- @l2 Commitment fee | 2,500
- @l3 Legal fees for loan papers | 3,500
- (total) @l4 Total loan costs | ((@l4b $12,000))
--- @rl
# Loan fees belong to __@ti1b the loan__
cards h=210
- @l5 ![calendar] Not deducted // __@l5b in year one__
- @l6 ![warehouse] Not added // __@l6b to the building__
- @l7 ![bank] Amortized over // __@l7b* the loan term__
--- @mo
# Spread them __@ti2 month by month__
blocks 12 ;; January 2026 | December 2026
- @o1 gray 3
- @o2 green 9
eq @o3 $12,000 ÷ 60 months | @o3+0.6 = ((@o3b $200 a month))
eq @o4 $200 × 9 months | @o4+0.6 = ((@o4b $1,800 in 2026))
text @o5 A full year in 2027 would deduct __@o5b $2,400__
--- @ep
# Polar Inc. pays off the loan __@ti3 early__
timeline pad=0 0..24
- @e0 year gray 0..12 2026
- @e0 year gray 12..24 2027
- @e1 span gray 3..12 2026: 9 months ($1,800)
- @e2 span dark 12..21 2027: 9 months ($1,800)
- @e3 21 ^ w=380 __@e3b September 30, 2027__ ;; Loan paid off
text @e4 Pay it off early, and deduct __@e4b* the unamortized balance__
--- @st
# All of what is left comes off __@ti4 in 2027__
stack @s0 max=12000 Total loan costs: $12,000
- @s1 gray 1800 __@s1b=black $1,800__ ;; 2026
- @s2 dark 1800 __@s2b $1,800__ ;; 2027
- @s3 green 8400 __@s3b $8,400__ ;; Unamortized balance on Sept 30
eq @s4 2027 deduction: $1,800 + $8,400 | @s4+0.6 = ((@s4b $10,200))
--- @lg
# Watch __@ti5=yellow which legal fee__ it is
buckets h=210
- @g1 ![brick-shop] Buying the building
  - @g1 Added to __@g1b* property basis__
  - @g2 Split between land and building
- @g3 ![bank] Getting the loan
  - @g3 Amortized over __@g3b* the loan term__
  - @g4 Never enters the building's basis
```

Next are loan costs, fees paid to obtain a loan. [l1] On April 1, 2026, Polar takes out [ti1] a 5-year business loan, paying $6,000 in points, [l2] a $2,500 commitment fee, [l3] and $3,500 in loan legal fees, [l4] totaling [l4b] $12,000. [rl] Those fees belong to [ti1b] the loan: [l5] they are not deducted [l5b] in year one, [l6] and not added [l6b] to the building. [l7] Polar capitalizes and amortizes them over [l7b] the loan term. [mo] Spread them [ti2] month by month. [o3] Over 60 months, $12,000 is [o3b] $200 a month. [o1] Polar had no loan for January through March, [o2] leaving 9 months in 2026, [o4] deducting [o4b] $1,800. [o5] A full year in 2027 would deduct [o5b] $2,400. [ep] Now Polar pays off the loan [ti3] early. [e0] [e1] After 9 months in 2026 [e2] and 9 months in 2027, [e3] it pays it off on [e3b] September 30, 2027. [e4] Once a loan ends early, deduct any [e4b] unamortized balance right then. [st] Watch what comes off [ti4] in 2027. [s0] Of the $12,000, [s1] [s1b] $1,800 came off in 2026, [s2] [s2b] $1,800 covers nine months of 2027, [s3] and [s3b] $8,400 is the unamortized balance at payoff. [s4] Both 2027 pieces total [s4b] $10,200. [lg] With two legal bills, watch [ti5] which legal fee it is. [g1] Purchase legal fees enter [g1b] property basis, [g2] split between land and building. [g3] Loan legal fees amortize over [g3b] the loan term [g4] and never touch building basis.

## Where every dollar lands (together)

```screen
# Every cost follows __@ti1 one of three tracks__
svg h=480
<icon name="wrench" x="80" y="96" size="56" class="green" data-at="p1" />
<arrow x="150" y="64" width="1360" size="34" class="green" data-at="p1" text="Deduct now ;; Repairs, supplies, and safe harbor" />
<icon name="building-2" x="80" y="246" size="56" data-at="p2" />
<arrow x="150" y="214" width="1360" size="34" class="gray" data-at="p2" text="Property basis ;; Purchase costs and improvements" />
<icon name="landmark" x="80" y="396" size="56" data-at="p3" />
<arrow x="150" y="364" width="1360" size="34" class="gray" data-at="p3" text="Loan term ;; Points, commitment, and loan legal fees" />
--- @sm
# Polar Inc.'s 2026 bills, __@ti5 sorted by track__
table Polar Inc. in 2026 | Track | Amount
- @y1 Repairs, supplies, printers, laptops | __@y1b* Deduct now__ | $45,430
- @y2 Roof, HVAC, loading bay, machine | __@y2b Property basis__ | 160,000
- @y3 Points, commitment, loan legal fees | __@y3b Loan term__ | 12,000
small @y1 Deduct now: $9,000 repairs + $630 supplies ($180 + $450) + $35,800 safe harbor. Loan costs deduct $1,800 in 2026.
--- @br
# Only improvements enter __@ti2 adjusted basis__
bridge h=440 $
- @b0 (start) Building // start | ((@b0b=black 240000))
- @b1 Roof, HVAC, // loading bay | ((@b1b +100000))
- @b2 2026 // depreciation | ((@b2b=black -10000))
- @b3 (total) Adjusted // basis | ((@b3b 330000))
text @b4 Repairs, safe-harbor gear, and loan fees __@b4b=yellow* never enter this bar__
--- @rc
# Remember what __@ti3 lowers basis__ too
[left 38]
image assets 1:1 w=460
[right]
table Moves adjusted basis | Direction
- @r1 Capital improvements | __@r1b Goes up__
- @r2 Depreciation and amortization | __@r2b Goes down__
- @r3 Section 179 expensing | __@r3b Goes down__
- @r4 Casualty losses | __@r4b Goes down__
--- @tr
# Three mistakes the exam __@ti4=yellow tests most__
table The mistake | Why it is wrong
- @t1 Deducting the first $2,500 // of a $3,200 laptop | Safe harbor is __@t1b=yellow* a ceiling__, // not an allowance
- @t2 Adding repairs to // adjusted basis | Routine upkeep __@t2b* never changes basis__
- @t3 Adding loan fees to // the building's basis | Loan fees follow __@t3b* the loan term__, // not 39 years
```

Put all of Polar's bills together. Every cost follows [ti1] one of three tracks. [p1] Repairs, qualifying supplies, and safe-harbor items deduct now. [p2] Purchase costs and improvements enter property basis to be depreciated over time. [p3] Points, commitment fees, and loan legal fees amortize evenly over the loan's life. [sm] Look at Polar's 2026 bills [ti5] sorted by track. [y1] Repairs, supplies, and safe-harbor gear [y1b] deduct now, totaling $45,430. [y2] The roof, {HVAC|H V A C} system, loading bay, and machine enter [y2b] property basis at $160,000. [y3] And $12,000 of loan fees follow the [y3b] loan term, with $1,800 deducted in 2026. [br] Follow the warehouse's [ti2] adjusted basis. [b0] The building started at [b0b] $240,000. [b1] Improvements add [b1b] $100,000, [b2] and $10,000 of depreciation lowers it [b2b] to [b3] [b3b] $330,000. [b4] Repairs, safe-harbor items, and loan fees [b4b] never enter that bar. [rc] Remember what [ti3] lowers basis too: [r1] improvements push it [r1b] up, [r2] while depreciation and amortization, [r3] [r3b] Section 179 expensing, [r4] and [r4b] casualty losses pull it [r2b] down. [tr] Dodge the three mistakes the exam [ti4] tests most. [t1] Taking $2,500 off a $3,200 laptop fails because the safe harbor is [t1b] a ceiling, not an allowance. [t2] Adding painting or repairs to basis fails because upkeep [t2b] never changes basis. [t3] And burying loan fees in building basis stretches 5 years to 39, when loan fees follow [t3b] the loan term.

## Six things to keep (recap)

```screen
# Capitalize it, or __@ti1 deduct it now__?
recap
- @r1 :hammer: Improvements | Better, restore, adapt, or add: __@k1* capitalize__
- @r2 :wrench: Repairs | Ordinary upkeep: __@k2* deduct now__
- @r3 :tag: Cost basis | Price, debt assumed, tax, freight, __@k3* installation__
- @r4 :paperclip: Supplies | __@k4* $200 or less__, or 12 months or less
- @r5 :shield-check: Safe harbor | __@k5=yellow* $2,500 or $5,000 ceiling__, not an allowance
- @r6 :landmark: Loan costs | Amortize over loan; __@k6* balance at early payoff__
```

Keep six rules ready whenever you decide whether to capitalize or [ti1] deduct it now. [r1] Improvements that better, restore, adapt, or add to property must be [k1] capitalized. [r2] Routine repairs and ordinary upkeep are [k2] deducted now. [r3] Cost basis includes purchase price, assumed debt, sales tax, freight, closing fees, and [k3] installation. [r4] Materials and supplies deduct right away at [k4] $200 or less, or 12 months or less. [r5] The de minimis safe harbor is a [k5] $2,500 or $5,000 ceiling, never an allowance. [r6] And loan fees amortize over the loan, with any remaining [k6] balance deducted at early payoff.

## Where to go next (outro)

Ask what each dollar did: kept an asset running, made it better, or paid for a loan. [links] The full chapter is free on cpabear.com, along with practice questions, and a simulation. [next] In the next video, we'll look at MACRS and its conventions, to see how capitalized basis turns into depreciation year by year. [date] See you there.
