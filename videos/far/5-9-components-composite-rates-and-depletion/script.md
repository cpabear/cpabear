---
number: 5.9
title: Components, composite rates, // and depletion
subtitle: A roof, a fleet of trucks, and a mine
bear: bicycle
voice: Rob
spoken: shine
strip: Components | Composite | Retirement | Depletion | Ore sold
links: Property, Plant, and Equipment: the chapter, practice questions, and simulations
---

## Three special ways to allocate cost (hook)

```screen
# Not every asset is depreciated __@ti1 one piece at a time__
[left 42]
image depletion-mine-fleet 4:3 w=540
[right]
big @op Under __@asc ASC 360__, three methods:
list plain
- @p1 __@p1b* Split__ one asset into parts
- @p2 __@p2b* Group__ assets under one rate
- @p3 __@p3b* Deplete__ a resource per ton
--- @three
# Kodiak Mining Co. uses __@ti2 all three__
cards h=220
- @c1 ![warehouse] __@c1b A warehouse roof__ ;; Wears out before // the walls do
- @c2 ![three-trucks] __@c2b A truck fleet__ ;; One rate for // the whole pool
- @c3 ![earth-layers] __@c3b A copper mine__ ;; Used up one ton // at a time
```

Most fixed assets go through depreciation as one whole unit from start to finish. [op] Under [asc] ASC 360, though, three special rules do not work [ti1] one piece at a time. [p1] You can [p1b] split a single big asset into parts, [p2] [p2b] group many assets into one pool under a single rate, [p3] or [p3b] deplete a natural resource per ton as you dig it up. [three] Kodiak Mining Co. uses [ti2] all three on its books: [c1] [c1b] a warehouse roof that wears out fast, [c2] [c2b] a fleet of haul trucks and loaders, [c3] and [c3b] a copper mine. [title] In this video, we'll split [comp] that warehouse into parts and [replace] swap its roof early. Then we'll work out [fleet] a composite rate and life, [retire] retire one truck with no gain or loss, build [mine] a mine's depletion base, split [ore] the ore between inventory and cost of goods sold, and [revise] update reserves in Year 2.

## Splitting one asset into components (comp)

```screen
strip 1
# __@ti1 Component depreciation__ splits major parts
buckets h=180
- @pl ![plane] An aircraft
  - @pl1 __@pl1b Engines__: shorter life
  - @pl2 __@pl2b Airframe__: longer life
- @wh ![warehouse] A warehouse
  - @wh1 __@wh1b Roof__: 10 years
  - @wh2 __@wh2b Structure__: 40 years
text @gaap Under U.S. GAAP: __@gaap2* permitted, not required__
--- @buy
# Kodiak Mining Co. buys a __@ti2 $1,000,000 warehouse__
stack max=1000000 January 1, Year 1, zero salvage value
- @st gray 800000 __@st2 $800,000__ ;; Structure: 40-year life
- @rf green 200000 __@rf2 $200,000__ ;; Roof: 10-year life
text @same One building, __@same2* two depreciation schedules__
--- @calc
# Splitting the roof __@ti3 raises annual expense__
table Warehouse, Year 1 | Cost | Life | A year
- @t1 Structure | $800,000 | 40 years | ((@t1b=black $20,000))
- @t2 Roof | 200,000 | 10 years | ((@t2b $20,000))
- @t3 (total) Component total | $1,000,000 | | ((@t3b $40,000))
- @t4 Whole building | $1,000,000 | 40 years | ((@t4b=black $25,000))
--- @bars
# Same building, __@ti4 $15,000 more expense__ each year
columns h=280 max=48 $
- (legend) gray Whole building (40 yrs, $ thousands)
- (legend) green Component method ($ thousands)
- @b1 Year 1 depreciation | ((@b1a=black 25)) | ((@b1b 40))
text @b2 That extra __@b2b* $15,000 a year__ matches faster roof wear
```

Start with [ti1] component depreciation. Big assets often have major parts that wear out at very different speeds. [pl] On a plane, [pl1] the [pl1b] engines wear out long before [pl2] the [pl2b] airframe does. [wh] On Kodiak's warehouse, [wh1] the [wh1b] roof lasts 10 years while [wh2] the main [wh2b] structure lasts 40. [gaap] Under U.S. GAAP, component depreciation is [gaap2] permitted, not required, so a firm may choose to break out big parts on its books. [buy] On January 1, Year 1, Kodiak buys a [ti2] $1 million warehouse with zero salvage value. [st] [st2] $800,000 goes to the walls and frame, [rf] and [rf2] $200,000 goes to the roof. [same] It's one building, with [same2] two lives and two schedules. [calc] See how that [ti3] lifts yearly expense. [t1] The frame over 40 years is [t1b] $20,000 a year. [t2] The roof over 10 years is another [t2b] $20,000. [t3] Add them up and you get [t3b] $40,000 a year. [t4] As one whole 40-year asset, it would be just [t4b] $25,000. [bars] [b1] Look at [b1a] 25 against [b1b] 40: that's [ti4] $15,000 more expense each year. [b2] That extra [b2b] $15,000 reflects how fast the roof wears out in the first decade.

## Replacing a component early (replace)

```screen
strip done 1 @bv $40,000 loss
# Replacing the roof __@ti1 two years early__
timeline pad=0 0..10
- @tl year green 0..8 Years 1 to 8: used
- @tl year gray 8..10 Years 9 and 10: left
- @tl1 0 January 1, Year 1 ;; Roof cost: $200,000
- @tl2 8 w=420 __@tl2b January 1, Year 9__ ;; Storm forces replacement
- @tl3 span green 0..8 __@tl3b 8 years × $20,000 = $160,000__
--- @old
# The old roof has __@ti2 $40,000 of book value__ left
[left 38]
image new-roof 1:1 w=450
[right]
table Old roof, January 1, Year 9 |
- @o1 Original cost | $200,000
- @o2 Accumulated depreciation | (160,000)
- @o3 (total) Remaining book value | ((@bv $40,000))
text @o4 New roof: __@o4b $240,000__, 10-year life
--- @rem
# Remove the old roof and __@ti3 record the loss__
journal January 1, Year 9 (remove old roof)
- @j1 Dr __@j1b Accumulated depreciation (roof)__ | 160,000
- @j2 Dr __@j2b* Loss on disposal of roof__ | 40,000
- @j3 Cr __@j3b Building - roof__ | 200,000
text @j4 Separate tracking gives the __@j4b exact book value__ to write off
--- @add
# Capitalize the new roof and __@ti4 update the expense__
journal January 1, Year 9 (install new roof)
- @n1 Dr __@n1b Building - roof (new)__ | 240,000
- @n2 Cr Cash | 240,000
eq @n3 Year 9: $20,000 + $24,000 | @n4 = ((@n4b **$44,000**))
--- @nk
# What if components were __@ti5=yellow not tracked__?
[left 38]
image warehouse 1:1 w=440
[right]
list plain
- @nk1 Old roof's cost is __@nk1b=yellow unknown__
- @nk2 Capitalize the __@nk2b* $240,000 improvement__
- @nk3 Debit building or __@nk3b accumulated depreciation__
- @nk4 __@nk4b=yellow* No separate removal loss__ recorded
```

Now watch what happens if Kodiak has to swap the roof [ti1] two years early. [tl] [tl1] The roof began at $200,000 on day one. [tl3] Over eight full years, Kodiak booked [tl3b] $160,000 of wear on it. [tl2] Then on [tl2b] January 1, Year 9, a storm forces a new roof. [old] Look at what's left. [o1] Cost is $200,000, [o2] less 160 booked so far, [o3] so [bv] [ti2] $40,000 of book value is left. [o4] The new roof costs [o4b] $240,000 and will last 10 years. [rem] First, clear the old roof off the books and [ti3] take the loss. [j1] Debit [j1b] accumulated depreciation for 160, [j3] credit [j3b] the old roof for its full cost, [j2] and debit [j2b] loss on disposal for the $40,000 left over. [j4] You know that [j4b] exact loss only because the roof had its own account. [add] Next, put the new roof on the books: [n1] debit [n1b] the new roof for $240,000 [n2] and credit cash. [n3] Now [ti4] update Year 9 expense: 20 for the frame plus 24 for the new roof [n4] gives [n4b] $44,000 a year. [nk] What if Kodiak had [ti5] not tracked parts at all? [nk1] Since the old roof's cost is [nk1b] unknown, [nk2] you capitalize the [nk2b] $240,000 improvement [nk3] to the building or to [nk3b] accumulated depreciation, [nk4] with [nk4b] no separate loss on the old roof.

## One composite rate for a fleet (fleet)

```screen
strip 2
# __@ti1 Group and composite__ pool assets together
buckets h=175
- @gr ![three-trucks] Group depreciation
  - @gr1 __@gr1b Similar__ assets (identical trucks)
- @cp ![loader] Composite depreciation
  - @cp1 __@cp1b Dissimilar__ assets (mixed fleet)
text @one Both use __@one2* one rate__ and __@one3* one accumulated depreciation account__
--- @sched
# Schedule for __@ti2 Kodiak Mining Co.'s fleet__
table Asset class | Cost | Salvage | Base | Life | Annual
- @s1 Trucks | $200,000 | $20,000 | $180,000 | 5 yrs | __@s1b $36,000__
- @s2 Loaders | 160,000 | 16,000 | 144,000 | 8 yrs | __@s2b 18,000__
- @s3 Trailers | 40,000 | 4,000 | 36,000 | 6 yrs | __@s3b 6,000__
- @s4 (total) Fleet total | ((@s4a=black $400,000)) | $40,000 | ((@s4b=black $360,000)) | | ((@s4c $60,000))
--- @rate
# The composite rate divides by __@ti3 total cost__
eq @r1 Composite rate = $60,000 ÷ $400,000 | @r2 = ((@r2b **15%**))
note @rtrap Watch the denominator ;; Dividing by the $360,000 base gives __@rtrap2=yellow* 16.7%, which is wrong__.
text @r3 Multiply the rate by __@r3b* total cost__, not the base
--- @life
# Composite life uses the __@ti4 depreciable base__
eq @l1 Composite life = $360,000 ÷ $60,000 | @l2 = ((@l2b **6 years**))
text @l3 Rate uses __@l3b* total cost__; life uses __@l3c* depreciable base__
--- @fent
strip done 2 @l5b 15% / 6 yrs
# One journal entry covers __@ti5 the whole fleet__
journal December 31, Year 1 (fleet depreciation)
- @l4 Dr __@l4b Depreciation expense__ | 60,000
- @l5 Cr __@l5b Accumulated depreciation (fleet)__ | 60,000
eq @l6 $400,000 total cost × 15% = ((@l6b **$60,000**))
```

Now go the other way. Instead of splitting one asset up, [ti1] group and composite methods pool many assets together. [gr] Group pools [gr1] [gr1b] similar assets, like matching trucks. [cp] Composite pools [cp1] [cp1b] mixed assets, like trucks, loaders, and trailers. [one] Both follow the same math: [one2] one average rate and [one3] one shared accumulated depreciation pool. [sched] Look at [ti2] Kodiak's fleet on day one. [s1] The trucks have a 180 base over five years, so [s1b] $36,000 a year. [s2] The loaders spread 144 over eight years, or [s2b] $18,000. [s3] The trailers spread 36 over six years, or [s3b] $6,000. [s4] Sum each column: [s4a] $400,000 of cost, [s4b] $360,000 of base, and [s4c] $60,000 a year in total. [rate] Now find the composite rate. [r1] Take the 60 a year and divide by [ti3] $400,000 of total cost, [r2] and you get [r2b] 15%. [rtrap] Watch the trap: if you divide by the 360 base, you get [rtrap2] 16.7%, which is wrong. [r3] You always divide by and multiply by [r3b] total cost. [life] Composite life uses the base instead: [l1] divide the [ti4] $360,000 base by 60 a year, [l2] and the pool lasts [l2b] 6 years. [l3] Keep them straight: rate uses [l3b] total cost, while life uses [l3c] the base. [fent] At year-end, [ti5] one entry books the whole fleet: [l4] debit [l4b] expense [l5] and credit [l5b] the fleet pool for $60,000. [l6] Check it: 400 times 15% equals [l6b] $60,000.

## Retiring one truck from the group (retire)

```screen
strip 3
# Kodiak Mining Co. sells __@ti1 one truck__ in Year 3
[left 38]
image truck-sale 1:1 w=450
[right]
list plain
- @tr1 Sold on __@tr1b January 1, Year 3__
- @tr2 Original cost: __@tr2b $40,000__
- @tr3 Cash received: __@tr3b $12,000__
- @tr4 Truck's own 5-year life // and $4,000 salvage: __@tr4b=yellow* ignored__
--- @entry
strip done 3 @e2 $0 gain/loss
# No gain or loss: __@ti2 plug accumulated depreciation__
journal January 1, Year 3 (retire one truck)
- @e1 Dr __@e1b Cash__ | 12,000
- @e2 Dr __@e2b* Accumulated depreciation (fleet)__ | 28,000
- @e3 Cr __@e3b Fleet equipment__ | 40,000
note @e4 Why $0 gain or loss? ;; Early and late retirements __@e4b* average out__ inside the pool.
--- @pool
# Watch the __@ti3 shared accumulated depreciation__ pool
tacct Accumulated depreciation (fleet)
- @p1 right Year 1 depreciation | 60,000
- @p2 right Year 2 depreciation | 60,000
- @p3 left Year 3 truck retirement | 28,000
- @p4 right (total) Balance before Year 3 | ((@p4b $92,000))
text @p5 Fleet cost left in service: __@p5b* $360,000__
--- @nextyr
# Apply the same 15% rate to __@ti4 remaining fleet cost__
eq @y1 Remaining cost: $400,000 - $40,000 = __@y1b $360,000__
eq @y2 Year 3 expense: $360,000 × 15% | @y3 = ((@y3b **$54,000**))
note @ytrap Do not keep using $400,000 ;; Once a truck leaves, __@ytrap2=yellow* the rate applies only to remaining cost__.
```

Here's the exam's favorite composite trap. [tr1] On [tr1b] January 1, Year 3, Kodiak sells [ti1] one truck from the fleet. [tr2] That truck cost [tr2b] $40,000, [tr3] and the buyer pays [tr3b] $12,000 cash. [tr4] The prompt may list the truck's own 5-year life and $4,000 salvage to tempt you into booking a loss. [tr4b] Leave them out. [entry] In a group pool, retiring one asset brings zero gain or loss. [e1] Debit [e1b] cash for 12, [e3] credit [e3b] fleet equipment for the $40,000 cost, [e2] and [ti2] plug the $28,000 gap to [e2b] accumulated depreciation. [e4] Nobody tracks one truck's book value, because early and late sales [e4b] average out in the pool. [pool] Trace the [ti3] T account. [p1] Year 1 put 60 in, [p2] and Year 2 put another 60 in, making 120. [p3] The $28,000 debit [p4] trims the pool to [p4b] $92,000 before Year 3 starts, [p5] while [p5b] $360,000 of cost stays on the road. [nextyr] Now find Year 3 expense. [y1] Remaining cost is [y1b] $360,000. [y2] Apply the same 15% rate to [ti4] that lower cost, [y3] and Year 3 expense drops to [y3b] $54,000. [ytrap] Don't stick with $400,000: [ytrap2] once a truck leaves the asset account, the rate hits only what stays.

## Building a mine's depletion base (mine)

```screen
strip 4
# __@ti1 Depletion__ allocates cost per unit extracted
[left 40]
image depletion-mine-fleet 4:3 w=520
[right]
big @d1 Oil, gas, minerals, and timber
list plain
- @d2 Consumed as they are __@d2b* extracted__
- @d3 Uses __@d3b* units of production__
- @d4 Starts with the __@d4b depletion base__
--- @base
# Build Kodiak Mining Co.'s __@ti2 $5,500,000 depletion base__
bridge h=380 $
- @m1 (start) Mineral // rights | ((@m1b=black 4,800,000))
- @m2 Development // costs | ((@m2b +600,000))
- @m3 Restoration // (ARO PV) | ((@m3b +400,000))
- @m4 Residual // land value | ((@m4b -300,000))
- @m5 (total) Depletion // base | ((@m5b 5,500,000))
--- @traps
# Two rules candidates __@ti3=yellow often miss__
buckets h=200
- @tp1 ![earth-layers] Restoration (ARO)
  - @tp1a Undiscounted future cost: $900,000
  - @tp1b Use __@tp1c* present value__: $400,000
- @tp2 ![farmland] Residual land value
  - @tp2a Restored land worth $300,000
  - @tp2b __@tp2c* Subtract__ it from the base
--- @per
strip done 4 @u2 $2.20 / ton
# Divide by __@ti4 recoverable tons__ for the rate
eq @u1 $5,500,000 ÷ 2,500,000 tons | @u2 = ((@u2b **$2.20 per ton**))
text @u3 Every ton extracted pulls __@u3b* $2.20__ out of the mine
--- @mbs
# Residual value does __@ti5=yellow not reduce__ the asset's cost
statement Kodiak Mining Co. ;; Balance sheet, January 1, Year 1 |
- @bs1 Copper mine ($4.8M + $0.6M + $0.4M) | ((@bs1b=black $5,800,000))
text @bs2 Residual value reduces only the __@bs2b* depletion base__
```

Now turn to the copper mine. [d1] Natural resources like oil, gas, minerals, and timber [d2] get physically [d2b] used up as you extract them. [d3] So [ti1] depletion follows [d3b] units of production, [d4] starting with the [d4b] depletion base. [base] On day one, Kodiak pays [m1] [m1b] $4.8 million for mineral rights, [m2] spends [m2b] $600,000 on shafts and tunnels to open the site, [m3] and adds an asset retirement obligation, or ARO, at its [m3b] $400,000 present value. [m4] Then take off the [m4b] $300,000 value of the restored land. [m5] That gives a [ti2] $5.5 million [m5b] base. [traps] Pause on two traps people [ti3] often miss. [tp1] Even if the future cleanup bill will be [tp1a] $900,000 undiscounted, [tp1b] only the [tp1c] $400,000 present value goes into the mine. [tp2] And [tp2a] just like salvage value, [tp2b] [tp2c] subtract the land value Kodiak gets to keep at the end. [per] Kodiak expects 2.5 million [ti4] recoverable tons. [u1] Divide $5.5 million by 2.5 million tons, [u2] and the rate is [u2b] $2.20 a ton. [u3] Every ton dug up pulls [u3b] $2.20 out of the mine. [mbs] Check the balance sheet on day one: [bs1] the mine sits at [bs1b] $5.8 million, its full cost. [bs2] Residual value cuts the [bs2b] base, [ti5] not the asset's recorded cost.

## Inventory first, then cost of goods sold (ore)

```screen
strip 5
# In Year 1, Kodiak Mining Co. extracts __@ti1 300,000 tons__
[left 38]
image loader 1:1 w=450
[right]
list plain
- @ex1 Extracted in Year 1: __@ex1b 300,000 tons__
- @ex2 Sold in Year 1: __@ex2b 240,000 tons__
- @ex3 Unsold on December 31: __@ex3b 60,000 tons__
eq @ex4 300,000 × $2.20 = ((@ex4b **$660,000**))
--- @ent
# Depletion is a __@ti2 product cost__, not an expense yet
journal Year 1 (extraction of 300,000 tons)
- @k1 Dr __@k1b* Inventory (ore)__ | 660,000
- @k2 Cr __@k2b Accumulated depletion__ | 660,000
note @k3 Common mistake ;; Do not debit __@k3b=yellow* depletion expense__ for unsold ore.
--- @split
strip done 5 @sp1b $528,000 COGS
# Only the __@ti3 sold tons__ reach cost of goods sold
stack max=660000 Year 1 depletion on 300,000 extracted tons: $660,000
- @sp1 green 528000 __@sp1b $528,000__ ;; Sold: 240,000 tons, COGS
- @sp2 gray 132000 __@sp2b $132,000__ ;; Unsold: 60,000 tons, Inventory
eq @sp3 Sold: 240,000 × $2.20 = $528,000
eq @sp4 Unsold: 60,000 × $2.20 = $132,000
--- @fsbs
# On the Year 1 __@ti4 balance sheet__
[left 36]
image packages 1:1 w=420
[right]
statement Kodiak Mining Co. ;; Balance sheet, Dec 31, Year 1 |
- @f2 Copper mine, at cost | $5,800,000
- @f3 Accumulated depletion | (660,000)
- @f4 (total) __@f4b Copper mine, net__ | ((@f4c=black $5,140,000))
- @f5 __@f5b Inventory (ore)__ | ((@f5c $132,000))
--- @fsis
# On the Year 1 __@ti5 income statement__
statement Kodiak Mining Co. ;; Income statement, Year 1 |
- @f7 __@f7b Cost of goods sold (COGS)__ | ((@f7c $528,000))
text @f8 The other $132,000 waits in __@f8b* inventory__ until Year 2
```

Now trace the ore onto the statements. [ex1] In Year 1, Kodiak digs up [ex1b] [ti1] 300,000 tons, [ex2] sells [ex2b] 240,000 tons, [ex3] and still holds [ex3b] 60,000 tons on December 31. [ex4] Multiply all 300,000 tons by $2.20, and total depletion is [ex4b] $660,000. [ent] When the ore comes out, [k1] debit [k1b] inventory because depletion is a [ti2] product cost of creating ore for sale, [k2] and credit [k2b] accumulated depletion. [k3] Never book unsold ore straight to [k3b] depletion expense. [split] Now split that total between what sold and what stayed. [sp1] For the [ti3] sold tons, [sp3] 240,000 times $2.20 moves [sp1b] $528,000 into cost of goods sold, or COGS. [sp2] For the 60,000 tons left in the yard, [sp4] 60,000 times $2.20 keeps [sp2b] $132,000 in inventory. [fsbs] Look at the [ti4] balance sheet at year-end: [f2] the mine at $5.8 million [f3] less $660,000 depleted [f4] leaves [f4b] [f4c] $5.14 million net, [f5] plus [f5b] [f5c] $132,000 of ore on hand. [fsis] On the [ti5] income statement, [f7] [f7b] COGS holds [f7c] $528,000, [f8] while the rest waits in [f8b] inventory for Year 2.

## When reserve estimates change (revise)

```screen
strip off
# In Year 2, surveys find __@ti1 more recoverable ore__
[left 38]
image earth-layers 1:1 w=440
[right]
list plain
- @v1 Start of Year 2: __@v1b new survey__
- @v2 Remaining ore: __@v2b 2,420,000 tons__
- @v3 Change in estimate is __@v3b* prospective__
- @v4 Year 1 is __@v4b=yellow* never restated__
--- @newr
# Divide __@ti2 remaining base__ by __@ti3 remaining tons__
table Year 2 depletion rate | Amount
- @w1 Original depletion base | $5,500,000
- @w2 Less: Year 1 depletion | (660,000)
- @w3 (total) Remaining base | ((@w3b=black $4,840,000))
eq @w4 $4,840,000 ÷ 2,420,000 tons | @w5 = ((@w5b **$2.00 per ton**))
--- @comp3
# Three methods, __@ti4 three disposal rules__
table Method | Asset unit | On retirement or sale
- @z1 Component | One part of an asset | __@z1b* Recognize__ gain or loss
- @z2 Composite / group | Whole asset pool | __@z2b=yellow* Zero__ gain or loss
- @z3 Depletion | Each extracted unit | __@z3b* Inventory first__, then COGS
```

One last twist: what if the mine's reserve count changes? [v1] At the start of Year 2, [v1b] a new survey finds [ti1] more copper under the site than Kodiak first planned on, [v2] lifting remaining reserves to [v2b] 2.42 million tons. [v3] Just like updating useful life, this is a [v3b] prospective change in estimate. [v4] Year 1's rate and statements are [v4b] never restated. [newr] You just set a fresh rate for what's left. [w1] Start with the $5.5 million base, [w2] take off the $660,000 used in Year 1, [w3] and the [ti2] remaining base is [w3b] $4.84 million. [w4] Divide by [ti3] 2.42 million tons left, [w5] and the Year 2 rate falls to [w5b] $2.00 a ton. [comp3] Step back and compare all three methods side by side, since each has [ti4] its own exit rule. [z1] Component splits one asset and [z1b] books a gain or loss when a part is swapped. [z2] Composite pools assets with [z2b] zero gain or loss when one leaves. [z3] And depletion sends each ton to [z3b] inventory first, then COGS when sold.

## The whole thing on one screen (recap)

```screen
# Components, composite rates, and depletion
recap
- @r1 :layers: Components | Permitted under GAAP; __@r1b* separate lives__
- @r2 :hammer: Early replacement | Remove old part; __@r2b* record gain or loss__
- @r3 :percent: Composite rate | Annual depreciation ÷ __@r3b* total cost__
- @r4 :clock: Composite life | __@r4b* Depreciable base__ ÷ annual depreciation
- @r5 :truck: Group retirement | __@r5b=yellow* Zero gain or loss__; plug accum. dep.
- @r6 :pickaxe: Depletion | Add __@r6b* ARO PV__, less residual; __@r6c* inventory first__
```

Here it is on one screen. [r1] Component depreciation is allowed under GAAP and gives big parts [r1b] their own lives. [r2] Early replacement clears the old part off the books and [r2b] takes a gain or loss. [r3] The composite rate divides yearly wear by [r3b] total cost. [r4] Composite life divides the [r4b] depreciable base by yearly wear. [r5] Retiring one asset from a pool gives [r5b] zero gain or loss; plug the pool and keep applying the rate to what stays. [r6] And depletion adds [r6b] the ARO at present value, takes off residual value, and hits [r6c] inventory first before cost of goods sold.

## Where to go next (outro)

Every one of these methods still spreads historical cost, whether by part, by pool, or by ton. [links] The full chapter is free on cpabear.com, along with practice questions and fixed-asset simulations. [next] Next, we leave fixed assets behind and map out how to pick the right accounting method for debt and equity investments. [date] See you there.
