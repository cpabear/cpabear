---
number: 14.6
title: State tax: one business, // several companies
subtitle: Combined reporting, gains on business property, and state adjustments
bear: bicycle
voice: Rob
spoken: shine
links: State and Local Taxation: the chapter, its practice questions, and a simulation
---

## One business split across companies (hook)

```screen
# One business can span __@ti1 several companies__
[left 38]
image shops 1:1 w=500
[right]
big @h1 Separate corporations, // __@h1b one integrated business__
list plain
- @h2 Separate returns can park profit // in __@h2b=yellow a no-tax state__
- @h3 Many states require __@h3b* combined reporting__ // for a __@h3c* unitary business__
--- @bnd
# Bendix sold __@ti2 ASARCO shares__ for a $211.5 million gain
[left 38]
image shares 1:1 w=480
[right]
big @b1 Michigan company buys // __@b1b 20.6%__ of a __@b1c mining company__
list plain
- @b2 The two companies had // __@b2b nothing to do__ with each other
- @b3 New Jersey taxed a share of the // __@b3b $211.5 million gain__
--- @sup
# 1992: the Supreme Court said __@ti3=yellow* New Jersey could not__
[left 38]
image gavel 1:1 w=480
[right]
big @s1 Not part of Bendix's // __@s1b unitary business__
list plain
- @s2 Pure investment property is // __@s2b* not business income__
- @s3 So other states cannot // __@s3b apportion__ that gain
small Allied-Signal v. Director, Division of Taxation, U.S. Supreme Court, 1992
```

Many corporate groups run [ti1] one business through several separate corporations. [h1] One company makes the goods, and a sister sells them, forming [h1b] one integrated business. [h2] Under separate returns, intercompany pricing can park profit in [h2b] a no-tax state. [h3] So many states require [h3b] combined reporting whenever commonly owned companies run as [h3c] a unitary business. [bnd] One Supreme Court case marks the boundary. [b1] Bendix, in Michigan, bought [b1b] 20.6% of [ti2] {ASARCO|uh-SAR-koh}, a [b1c] mining company, in 1977 and 1978, and sold in 1981 for a [b3b] $211.5 million gain. [b2] The two businesses had [b2b] nothing to do with each other. [b3] Still, New Jersey taxed a share of that gain. [sup] In 1992, the Supreme Court ruled [ti3] New Jersey couldn't tax it. [s1] Because mining wasn't part of Bendix's [s1b] unitary business, [s2] the shares were pure investment property, [s2b] not business income, [s3] so New Jersey couldn't [s3b] apportion the gain. [title] In this video, we'll test [unitary] unitary groups, compare [combined] separate and combined reporting, and check [border] online Public Law {86-272|eighty-six, two seventy-two}. Then we'll sort [gains] property gains, walk [compute] five steps to state taxable income, and finish with [ptet] pass-through entity taxes.

## What makes a unitary group (unitary)

```screen
# Two tests make __@ti1* a unitary business__
stairs
- @u1 Are the companies // __@u1b commonly owned__? | @u1n No > Separate companies, // no combined report
- @u2 Are their operations // __@u2b* integrated__? | @u2n No > Separate businesses, // no combined report
- @u3 (end) __@u3b* Unitary group__: // combine and apportion
--- @four
# Test four pairs __@ti2 side by side__
table Pair of corporations | Unitary group?
- @f1 Furniture maker + wholly owned sales subsidiary | __@f1b* Yes__
- @f2 Furniture maker + unrelated retailer buying output | __@f2b=yellow No__ (unrelated)
- @f3 Furniture maker + 10%-owned lumber supplier | __@f3b=yellow No__ (only 10%)
- @f4 Parent's hotel chain + unrelated farm run apart | __@f4b=yellow No__ (not integrated)
--- @why
# Both tests must be __@ti3 met together__
buckets h=210
- @w1 ![factory] __@w1b* Common ownership__
  - @w2 Related corporations under // one parent or group
  - @w3 Trading together alone is not enough
- @w4 ![delivery-truck] __@w4b* Interdependence__
  - @w5 Operations contribute // to one another
  - @w6 Unrelated sister divisions stay apart
```

To require combined reporting, a state looks for [ti1] a unitary business using two tests. [u1] First, are the corporations [u1b] commonly owned? [u1n] Independent companies trading together never form a unitary group. [u2] Second, are their operations [u2b] integrated, interdependent, or contributing to one another? [u2n] Separate unrelated businesses aren't unitary either. [u3] Pass both tests for a [u3b] unitary group. [four] Run four exam pairs [ti2] side by side. [f1] A furniture maker and its wholly owned sales subsidiary? [f1b] Yes. [f2] A furniture maker and an unrelated retailer? [f2b] No, unrelated. [f3] A furniture maker and a 10%-owned lumber supplier? [f3b] No, only 10%. [f4] One parent owning a hotel chain and a farm run completely apart? [f4b] No, not integrated. [why] Both tests must be [ti3] met together: [w1] [w1b] common ownership [w2] under one parent, [w3] not just trading, [w4] plus [w4b] interdependence where [w5] operations feed each other, [w6] keeping unrelated sister divisions apart.

## Separate vs. combined reporting (combined)

```screen
# Grizzly Corp.'s two subsidiaries work __@ti1 as one__
svg h=500
<g data-at="g1"><picture name="factory" x="210" y="310" width="320" height="290" /><text x="210" y="384" text-anchor="middle" font-weight="500">Grizzly Manufacturing Inc.</text><text class="ax" x="210" y="434" text-anchor="middle" hl="g1b">State M: $250,000</text></g>
<road y="170" from="410" to="1110" class="green" data-at="g2" /><text x="760" y="128" text-anchor="middle" data-at="g2" hl="g2b">Sells all output to sister</text>
<g data-at="g2"><picture name="warehouse" x="1310" y="310" width="320" height="290" /><text x="1310" y="384" text-anchor="middle" font-weight="500">Grizzly Sales Inc.</text><text class="ax" x="1310" y="434" text-anchor="middle" hl="g2c=yellow">State N (no tax): $1,750,000</text></g>
--- @elim
# Eliminating internal sales leaves __@ti1b* $2,000,000__
stack max=2000000 Combined operating profit: $2,000,000
- @e1 green 250000 __@e1b $250,000__ ;; State M
- @e2 dark 1750000 __@e2b=yellow $1,750,000__ ;; State N (no tax)
text @e3 Internal transfer pricing __@e3b* disappears__ when both companies combine
--- @steps
# Combined reporting works in __@ti2 four steps__
svg h=380
<trail y="180" stops="t1 160, t2 580, t3 1000, t4 1420" />
<g data-at="t1"><icon name="users" x="160" y="50" size="78" /><text x="160" y="250" text-anchor="middle" font-weight="500" hl="t1b">1. Identify</text><text class="ax" x="160" y="298" text-anchor="middle">The unitary</text><text class="ax" x="160" y="342" text-anchor="middle">group</text></g>
<g data-at="t2"><icon name="layers" x="580" y="50" size="78" /><text x="580" y="250" text-anchor="middle" font-weight="500" hl="t2b">2. Combine</text><text class="ax" x="580" y="298" text-anchor="middle">Eliminate</text><text class="ax" x="580" y="342" text-anchor="middle">internal sales</text></g>
<g data-at="t3"><icon name="pie-chart" x="1000" y="50" size="78" /><text x="1000" y="250" text-anchor="middle" font-weight="500" hl="t3b">3. Apportion</text><text class="ax" x="1000" y="298" text-anchor="middle">Use factors</text><text class="ax" x="1000" y="342" text-anchor="middle">of every member</text></g>
<g data-at="t4"><icon name="file-text" x="1420" y="50" size="78" /><text x="1420" y="250" text-anchor="middle" font-weight="500" hl="t4b">4. Report</text><text class="ax" x="1420" y="298" text-anchor="middle">Nexus members</text><text class="ax" x="1420" y="342" text-anchor="middle">report share</text></g>
--- @fac
# Combine __@ti3 both companies' factors__ in State M
table State M combined factors | State M | Everywhere | Ratio
- @p1 Property | $6,000,000 | $10,000,000 | __@p1b 60%__
- @p2 Payroll | 2,000,000 | 5,000,000 | __@p2b 40%__
- @p3 Sales | 6,000,000 | 20,000,000 | __@p3b 30%__
--- @wt
# State M __@ti3b double-weights sales__
eq @p4 (60% + 40% + 30% + 30%) ÷ 4 | @p5 = ((@p5b* 40%))
list plain
- @p6 Sales counts __@p6b twice__ in the numerator
- @p7 Total weight in the denominator is __@p7b four__
- @p8 Combined State M factor: __@p8b* 40%__
--- @cmp
# Separate vs. combined: __@ti4 $250,000 or $800,000__
columns h=370 $
- (legend) green Operating profit taxed by State M
- @c1 Separate // reporting | ((@c1b=black 250000))
- @c2 Combined // reporting | ((@c2b* 800000))
text @c3 Combined: 40% × $2,000,000 = __@c3b* $800,000__
```

Watch Grizzly Corp., whose two subsidiaries work [ti1] as one unitary business. [g1] Grizzly Manufacturing Inc. operates in State M and shows [g1b] $250,000 of profit on its books. [g2] It [g2b] sells all its output to Grizzly Sales Inc. in no-tax State N, which shows [g2c] $1,750,000. [elim] Eliminating those internal sales leaves [ti1b] $2,000,000 of combined operating profit: [e1] [e1b] $250,000 on State M's books [e2] plus [e2b] $1,750,000 on State N's books. [e3] The internal transfer price [e3b] disappears once they combine. [steps] State M applies combined reporting in [ti2] four steps: [t1] [t1b] identify the unitary group, [t2] [t2b] combine income and eliminate internal sales, [t3] [t3b] apportion using every member's factors, [t4] and [t4b] nexus members report their share. [fac] Combine [ti3] both companies' factors in State M. [p1] Property is $6 million over $10 million: [p1b] 60%. [p2] Payroll is $2 million over $5 million: [p2b] 40%. [p3] Sales are $6 million over $20 million: [p3b] 30%. [wt] State M [ti3b] double-weights sales. [p4] Add 60%, 40%, 30%, and 30% again, and divide by four, [p5] giving [p5b] 40%. [p6] Sales counts [p6b] twice, [p7] making total weight [p7b] four, [p8] yielding [p8b] 40%. [cmp] Compare the result: [ti4] $250,000 or $800,000. [c1] Separate reporting taxes just [c1b] $250,000. [c2] Combined reporting takes [c3] 40% of $2,000,000, taxing [c2b] [c3b] $800,000.

## Crossing the border online: P.L. 86-272 (border)

```screen
# Public Law 86-272 protects __@ti1 soliciting orders__
[left 44]
image pl86272-border 3:2 w=600
[right]
big @o1 Written in 1959, // long before __@o1b online sales__
list plain
- @o2 Protects only __@o2b* soliciting orders__ // for tangible personal property
- @o3 Orders approved and shipped // __@o3b from outside the state__
--- @notax
# What Public Law 86-272 __@ti1b=yellow* never__ blocks
[left 38]
image bills 1:1 w=480
[right]
list ticks
- (x@x1) @x1 __@x1b=yellow* Sales taxes__
- (x@x2) @x2 __@x2b=yellow* Gross receipts taxes__
- (x@x3) @x3 __@x3b=yellow* Services__ or __@x3c=yellow* digital goods__
--- @safe
# Online actions still __@ti2* protected__
[left 38]
image laptop 1:1 w=480
[right]
big @w1 Passive solicitation only
list plain
- @w2 Static __@w2b product catalogs__ and order forms
- @w3 Static frequently asked questions
- @w4 Shopping-cart cookies strictly // for __@w4b solicitation__
--- @brk
# Online actions that __@ti2b=yellow* break protection__
[left 38]
image headphones 1:1 w=480
[right]
list ticks
- (x@b1) @b1 Interactive __@b1b=yellow* post-sale support chat__
- (x@b2) @b2 Cookies for __@b2b=yellow market research__
- (x@b3) @b3 Online __@b3b=yellow non-sales job applications__
- (x@b4) @b4 Selling __@b4b=yellow* digital goods__ or streaming
--- @note
# Follow __@ti3 the facts in the question__
[left 38]
image region 1:1 w=480
[right]
big @n1 Modern multistate guidance
list plain
- @n2 Several states treat interactive // web contact as __@n2b in-state activity__
- @n3 Not every state has adopted // that guidance yet
- @n4 Always flag __@n4b=yellow* services or digital goods__
```

Remember nexus and Public Law {86-272|eighty-six, two seventy-two}, which protects [ti1] soliciting orders. [o1] Written in 1959 before [o1b] online sales, [o2] it shields net income tax only when in-state activity is strictly [o2b] soliciting orders for tangible personal property, [o3] approved and shipped [o3b] from outside the state. [notax] Know what it [ti1b] never blocks: [x1] [x1b] sales taxes, [x2] [x2b] gross receipts taxes, [x3] or sellers of [x3b] services or [x3c] digital goods. [safe] Under modern Multistate Tax Commission guidance, some online actions stay [ti2] protected [w1] as passive solicitation: [w2] static [w2b] product catalogs and order forms, [w3] static FAQs, [w4] and shopping-cart cookies strictly for [w4b] solicitation. [brk] Other actions [ti2b] break protection: [b1] interactive [b1b] post-sale support chat, [b2] cookies for [b2b] market research, [b3] online [b3b] non-sales job applications, [b4] and selling [b4b] digital goods or streaming. [note] On the exam, follow [ti3] the facts in the question. [n1] [n2] Where a state adopts this guidance, interactive web contact creates [n2b] in-state activity. [n3] Not every state has adopted it yet, [n4] though [n4b] services and digital goods are never protected anywhere.

## Gains on business property vs. investments (gains)

```screen
# Grizzly Manufacturing Inc. sells __@ti1 two properties__
cards h=200
- @a1 ![warehouse] __@a1b* Warehouse__ ;; Used 10 years. // Gain: __@a1c $600,000__
- @a2 ![farmland] __@a2b* Empty land__ ;; Pure investment. // Gain: __@a2c $200,000__
- @a3 ![shares] __@a3b* Stock portfolio__ ;; Unrelated shares. // Divs: __@a3c $100,000__
--- @two
# Two tests define __@ti1b business income__
buckets h=210
- @k1 ![register] __@k1b* Transactional test__
  - @k2 Regular sales in normal operations
  - @k3 Like selling inventory to customers
- @k4 ![warehouse] __@k4b* Functional test__
  - @k5 Property used as an __@k5b integral part__ // of the business
  - @k6 Catches the __@k6b* $600,000 warehouse gain__
--- @test
# The __@ti2 functional test__ sorts property gains
buckets h=210
- @t1 ![warehouse] __@t1b* Business income__
  - @t2 Property used in the business
  - @t3 Warehouse ($600k): __@t3b* apportioned 40%__
- @t4 ![farmland] __@t4b=yellow* Nonbusiness income__
  - @t5 Pure investment property
  - @t6 Land ($200k): __@t6b* allocated 100%__ to State M
--- @dom
# Nonbusiness dividends go to __@ti2b commercial domicile__
[left 38]
image office 1:1 w=480
[right]
big @d1 Commercial domicile is // __@d1b headquarters__
list plain
- @d2 Grizzly Corp.'s headquarters is // in __@d2b State H__
- @d3 All $100,000 of dividends allocate // to __@d3b State H__
- @d4 State M taxes __@d4b $0__ of those dividends
--- @bar
# Compare what __@ti3 State M__ taxes from each sale
stack max=600000 $600,000 warehouse gain (used in business: apportioned)
- @s1 green 240000 __@s1b $240,000__ ;; State M's 40% share
- @s2 gray 360000 $360,000 ;; Other states' 60%
stack max=600000 $200,000 investment land gain (never used: allocated)
- @s3 green 200000 __@s3b* $200,000__ ;; 100% to State M, where land sits
```

Now add asset sales to Grizzly's year. Grizzly Manufacturing Inc. sells [ti1] two properties in State M, and the group earns dividends. [a1] A [a1b] warehouse used ten years for inventory sells at a [a1c] $600,000 gain. [a2] [a2b] Empty investment land in State M sells at a [a2c] $200,000 gain. [a3] And an unrelated [a3b] stock portfolio pays [a3c] $100,000 in dividends. [two] States use two tests to define [ti1b] business income. [k1] The [k1b] transactional test covers [k2] regular sales in daily operations, [k3] like selling inventory. [k4] The [k4b] functional test covers [k5] property used as an [k5b] integral part of operations, [k6] which catches the [k6b] $600,000 warehouse gain even though Grizzly rarely sells buildings. [test] So the [ti2] functional test sorts the two real estate gains. [t1] [t1b] Business income covers [t2] property used in operations, [t3] so the $600,000 warehouse gain is [t3b] apportioned at 40% to State M. [t4] [t4b] Nonbusiness income covers [t5] pure investments, [t6] so the $200,000 land gain is [t6b] allocated 100% to State M where it sits. [dom] What about the dividends? Nonbusiness dividends go to [ti2b] commercial domicile, [d1] meaning [d1b] headquarters. [d2] Grizzly's headquarters is in [d2b] State H, [d3] so all $100,000 allocates to [d3b] State H, [d4] giving State M [d4b] zero. [bar] Compare [ti3] State M's slice. [s1] From the $600,000 business warehouse gain, State M gets 40%, or [s1b] $240,000, [s2] while other states share the rest. [s3] From the $200,000 investment land gain, State M gets all [s3b] $200,000.

## Five steps to state taxable income (compute)

```screen
# Five steps to __@ti1 state taxable income__
svg h=380
<trail y="180" stops="s1 150, s2 455, s3 760, s4 1065, s5 1370" />
<g data-at="s1"><icon name="file-text" x="150" y="55" size="72" /><text x="150" y="250" text-anchor="middle" font-weight="500" hl="s1b">1. Federal</text><text class="ax" x="150" y="298" text-anchor="middle">Start with</text><text class="ax" x="150" y="340" text-anchor="middle">federal TI</text></g>
<g data-at="s2"><icon name="sliders-horizontal" x="455" y="55" size="72" /><text x="455" y="250" text-anchor="middle" font-weight="500" hl="s2b">2. Modify</text><text class="ax" x="455" y="298" text-anchor="middle">+ / - state</text><text class="ax" x="455" y="340" text-anchor="middle">adjustments</text></g>
<g data-at="s3"><icon name="minus-circle" x="760" y="55" size="72" /><text x="760" y="250" text-anchor="middle" font-weight="500" hl="s3b">3. Remove</text><text class="ax" x="760" y="298" text-anchor="middle">Pull out</text><text class="ax" x="760" y="340" text-anchor="middle">nonbusiness</text></g>
<g data-at="s4"><icon name="percent" x="1065" y="55" size="72" /><text x="1065" y="250" text-anchor="middle" font-weight="500" hl="s4b">4. Apportion</text><text class="ax" x="1065" y="298" text-anchor="middle">Multiply by</text><text class="ax" x="1065" y="340" text-anchor="middle">state factor</text></g>
<g data-at="s5"><icon name="plus-circle" x="1370" y="55" size="72" /><text x="1370" y="250" text-anchor="middle" font-weight="500" hl="s5b*">5. Allocate</text><text class="ax" x="1370" y="298" text-anchor="middle">Add state's</text><text class="ax" x="1370" y="340" text-anchor="middle">nonbusiness</text></g>
--- @facts
# Grizzly Corp.'s __@ti1b federal return and state facts__
doc Combined federal return and state facts ;; Grizzly Corp. group
- @d1 Combined federal taxable income | $2,900,000
- @d2 State income taxes deducted federally | 120,000
- (hl@d3b) @d3 Other states' bond interest (excluded federally) | 30,000
- @d4 U.S. Treasury interest (included federally) | 50,000
- @d5 Nonbusiness items inside federal income | 300,000
--- @mod
# Steps 1 and 2: __@ti2 state modifications__
bridge h=400 $
- @b1 (start) Federal // income | ((@b1b=black 2900000))
- @b2 + State // taxes | +120000
- @b3 + Other // bonds | +30000
- @b4 - U.S. // Treasuries | -50000
- @b5 (total) Modified // income | ((@b5b* 3000000))
text @b6 States tax __@b6b other states' bonds__, never __@b6c U.S. Treasuries__
--- @rem
# Step 3: remove __@ti2b nonbusiness income__
eq @r1 $3,000,000 - $300,000 | @r2 = ((@r2b* $2,700,000))
list plain
- @r3 Pull out $200,000 State M land gain
- @r4 Pull out $100,000 State H dividends
- @r5 Keep __@r5b* $600,000 warehouse gain__ in business income
--- @app
# Step 4: apportion __@ti3 business income__
eq @e1 $2,700,000 × 40% | @e2 = ((@e2b* $1,080,000))
list plain
- @e3 Includes $2,000,000 operating profit
- @e4 Includes $600,000 warehouse gain
- @e5 State M's apportioned share: __@e5b* $1,080,000__
--- @alloc
# Step 5: add __@ti3b State M allocations__
eq @a1 $1,080,000 + $200,000 | @a2 = ((@a2b* $1,280,000))
list plain
- @a3 Add State M's __@a3b* $200,000 land gain__
- @a4 Leave out State H's __@a4b $100,000 dividends__
--- @trp
# Three exam traps on __@ti4 the final number__
table State M taxable income | Amount
- @x1 __@x1b Correct five-step answer__ | ((@x1c* $1,280,000))
- @x2 Wrong: apportion all $3,000,000 (no allocation) | __@x2b=yellow $1,200,000__
- @x3 Wrong: skip state modifications | __@x3b=yellow $1,240,000__
- @x4 Wrong: allocate the $600k warehouse gain to State M | __@x4b=yellow $1,640,000__
```

Now put all five steps together for [ti1] state taxable income. [s1] [s1b] Start with federal taxable income. [s2] [s2b] Apply state modifications. [s3] [s3b] Remove all nonbusiness income. [s4] [s4b] Apportion business income. [s5] And [s5b] add this state's allocated items. [facts] Check Grizzly's [ti1b] federal return and state facts. [d1] Combined federal taxable income is $2,900,000. [d2] It deducted $120,000 of state income taxes, [d3] excluded [d3b] $30,000 of other states' bond interest, [d4] and included $50,000 of U.S. Treasury interest. [d5] Nonbusiness items inside federal income total $300,000. [mod] Run Steps 1 and 2 for [ti2] state modifications. [b1] Start at [b1b] $2,900,000. [b2] Add back $120,000 of state taxes. [b3] Add back $30,000 of other states' bonds. [b4] Subtract $50,000 of U.S. Treasuries, [b5] reaching [b5b] $3,000,000. [b6] States tax [b6b] other states' bonds, never [b6c] U.S. Treasuries. [rem] In Step 3, remove [ti2b] nonbusiness income: [r1] $3,000,000 minus $300,000 equals [r2] [r2b] $2,700,000. [r3] Pull out the land gain [r4] and the dividends, [r5] keeping the [r5b] $600,000 warehouse gain inside business income. [app] Step 4: apportion [ti3] business income. [e1] $2,700,000 times 40% [e2] equals [e2b] $1,080,000, [e3] covering operating profit [e4] and the warehouse gain [e5] for [e5b] $1,080,000. [alloc] Step 5: add [ti3b] State M allocations. [a1] Add [a3] [a3b] State M's $200,000 land gain, [a2] giving [a2b] $1,280,000. [a4] State H's [a4b] $100,000 dividends stay out. [trp] Watch three traps on [ti4] the final number. [x1] [x1b] Done right: [x1c] $1,280,000. [x2] Apportioning all $3,000,000 gives [x2b] $1,200,000. [x3] Skipping modifications gives [x3b] $1,240,000. [x4] Allocating the warehouse gives [x4b] $1,640,000.

## Pass-through entity taxes (ptet)

```screen
# Individuals face __@ti1=yellow a SALT cap__ on Schedule A
[left 38]
image two-wallets 1:1 w=480
[right]
big @s1 State and local tax (__@s1b SALT__) cap
list plain
- @s2 Caps personal state tax deductions // on __@s2b Schedule A__
- @s3 Phases back down to __@s3b=yellow $10,000__ // for high-income owners
--- @how
# A pass-through can elect __@ti1b* PTET__ instead
[left 38]
image partners 1:1 w=480
[right]
big @p1 Pass-through entity tax (__@p1b PTET__)
list plain
- @p2 S corp or partnership __@p2b* pays and deducts__ // the state tax federally
- @p3 Deducted outside the owners' // __@p3b SALT cap__
- @p4 Owners get a __@p4b state credit or exclusion__
--- @ex
# Bear Co. elects __@ti2 PTET__ on $500,000 of income
table Maya owns 60% of Bear Co. (S corporation) | Without PTET | With PTET
- @m1 Bear Co. ordinary income before state tax | $500,000 | $500,000
- @m2 Entity-level state tax deducted | 0 | __@m2b (30,000)__
- @m3 Ordinary income passed through | $500,000 | $470,000
- (total) @m4 Maya's 60% K-1 income | $300,000 | ((@m4b* $282,000))
--- @cap
# Maya's __@ti3 Schedule A__ stays clean
[left 38]
image tax-return 1:1 w=480
[right]
list plain
- @c1 Her $18,000 share of PTET // lowered her __@c1b* K-1 income__
- @c2 It never hits her __@c2b individual SALT cap__
- @c3 Her Schedule A deducts only her // __@c3b $15,000__ home property tax
- @c4 Never deduct the $18,000 __@c4b=yellow* a second time__
--- @ptrap
# Who can elect __@ti4 PTET__?
[left 38]
image signing 1:1 w=480
[right]
big @q1 Made at the __@q1b entity level__
list plain
- @q2 Available to __@q2b* partnerships__ and __@q2c* S corporations__
- @q3 Not available to __@q3b=yellow sole proprietorships__ // or __@q3c=yellow C corporations__
```

One last state-tax tool helps partnerships and S corporations. [s1] Individuals face [ti1] a state and local tax cap, or [s1b] SALT cap, [s2] on [s2b] Schedule A, [s3] which phases back down to [s3b] $10,000 for high earners. [how] So many states let a pass-through elect [ti1b] [p1] [p1b] PTET, a pass-through entity tax. [p2] The S corporation or partnership [p2b] pays and deducts the state tax on Form 1120-S or Form 1065, [p3] completely outside the owners' [p3b] SALT cap. [p4] Owners then get a [p4b] state credit or exclusion. [ex] Check Bear Co., an S corporation electing [ti2] PTET. [m1] Before state tax, Bear Co. earns $500,000, and Maya owns 60%. [m2] It deducts [m2b] $30,000 of PTET. [m3] Ordinary income drops to $470,000, [m4] so Maya's 60% K-1 falls from $300,000 to [m4b] $282,000. [cap] Check [ti3] Maya's Schedule A. [c1] Her $18,000 share lowered her [c1b] K-1 income, [c2] never touching her [c2b] SALT cap. [c3] On Schedule A, she deducts just her [c3b] $15,000 home property tax, [c4] and never deducts the $18,000 [c4b] a second time. [ptrap] Finally, remember who can elect [ti4] PTET: [q1] the annual election is made at the [q1b] entity level [q2] by [q2b] partnerships and [q2c] S corporations, [q3] never by [q3b] sole proprietorships or [q3c] C corporations.

## All of it on one screen (recap)

```screen
# Multistate corporate and pass-through tax
recap
- @r1 :users: Unitary group | __@r1b* Commonly owned__ and __@r1c* integrated__
- @r2 :layers: Combined reporting | Combine income, __@r2b* apportion__ together
- @r3 :globe: Online P.L. 86-272 | Static safe; __@r3b=yellow* chat__ and __@r3c=yellow* digital goods__ break it
- @r4 :warehouse: Property gains | Functional test: business __@r4b* apportioned__
- @r5 :calculator: Five-step income | Federal, __@r5b* mods__, apportion, __@r5c* + allocations__
- @r6 :shield-check: PTET election | Entity deducts state tax __@r6b* outside SALT cap__
```

Here's the toolkit. [r1] A unitary group needs [r1b] common ownership and [r1c] integrated operations. [r2] Combined reporting pools income, drops internal sales, and [r2b] apportions together. [r3] Online under Public Law {86-272|eighty-six, two seventy-two}, static pages stay safe, while [r3b] support chat and [r3c] digital goods break protection. [r4] Business property gains are [r4b] apportioned; pure investments are allocated. [r5] State income follows five steps: federal, [r5b] modifications, remove nonbusiness, apportion, and [r5c] add allocations. [r6] And PTET lets pass-throughs deduct state tax [r6b] outside the SALT cap.

## The end of the REG series (outro)

That wraps up our entire REG video series, from ethics and business law all the way through individuals, business entities, exempt groups, and multistate tax. [links] Every single REG chapter, with hundreds of free practice questions and full task-based simulations, is ready for you on cpabear.com. Revisit any topic that feels shaky, practice the rules until they feel automatic, and trust your preparation. [date] Thank you for studying with us, and best of luck on exam day.
