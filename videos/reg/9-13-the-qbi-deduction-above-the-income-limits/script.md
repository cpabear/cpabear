---
number: 9.13
title: The QBI deduction // above the income limits
subtitle: Wages, property, service businesses, and the phase-in
bear: pie
voice: Rob
spoken: shine
links: Adjustments and Deductions: the chapter, practice questions, and a simulation
---

## Two guardrails at higher income (hook)

```screen
# Above the threshold, QBI hits __@ti1* two guardrails__
[left 38]
image qbi-wage-guardrail 1:1 w=480
[right]
big @h1 Up to __@h1b 20%__ of qualified business income
list plain
- @h2 Guardrail 1: __@h2b* W-2 wages and property__
- @h3 Guardrail 2: __@h3b=yellow* service businesses__ drop to zero
small QBI: qualified business income
--- @zn
# Three zones decide __@ti2 which rule applies__
table Taxable income before QBI (2026) | Single | Joint return
- @z1 Limits begin above | ((@z1b=black $201,750)) | ((@z1c $403,500))
- @z2 Phase-in width | __@z2b $75,000__ | __@z2c $150,000__
- @z3 Limits apply in full above | ((@z3b=black $276,750)) | ((@z3c $553,500))
--- @wd
# Starting in 2026, __@ti3 the QBI phase-in__ is wider
columns h=320 $
- (legend) gray Joint phase-in width
- @w1 Through 2025 | ((@w1b=black 100000))
- @w2 From 2026 on | ((@w2b 150000))
text @w3 For 2027, thresholds rise to __@w3b $208,300__ single and __@w3c $416,600__ joint
```

[h1] Below the thresholds, the QBI deduction is simply [h1b] 20% of qualified business income. Above them, it hits [ti1] two guardrails. [h2] For a regular business, [h2b] W-2 wages and qualified property cap what you claim. [h3] For a [h3b] specified service business, the deduction drops to zero. [zn] Three zones of taxable income before QBI decide [ti2] which rule applies. [z1] For 2026, the limits start above [z1b] $201,750 single and [z1c] $403,500 joint. [z2] From there, a phase-in band stretches [z2b] $75,000 single and [z2c] $150,000 on a joint return. [z3] Past the top of each band, [z3b] single or [z3c] joint, both limits apply in full. [wd] Starting in 2026, [ti3] the QBI phase-in is wider: [w1] up from [w1b] $100,000 joint [w2] to [w2b] $150,000. [w3] In 2027, inflation lifts those starting lines again for both [w3b] single and [w3c] joint filers. [title] In this video, we'll [schedc] turn Schedule C profit into QBI, then work [guardrail] the wage and property guardrail above the range. Next we'll test [property] when property beats wages, draw [sstb] the service business cliff, and walk through [phasein] the joint phase-in. Then we'll see [sstbmid] how a service business shrinks twice, and finish with [cap] the final taxable income cap.

## From Schedule C profit to QBI (schedc)

```screen
# Meet Milo and Tessa, __@ti1 filing jointly in 2026__
[left 40]
image couple 1:1 w=500 | @mi Milo | @te Tessa
[right]
list plain
- @c1 Milo owns __@c1b Grizzly Millwork Co.__, // a sole proprietorship
- @c2 Schedule C net profit: __@c2b $340,000__
- @c3 Tessa earns __@c3b $160,000__ of W-2 wages // at Polar Inc.
--- @br
# Schedule C net profit is __@ti2=yellow not QBI yet__
bridge h=390 $
- @b1 (start) Schedule C profit | ((@b1b=black 340000))
- @b2 Half of SE tax | ((@b2b=black -15992))
- @b3 Health insurance | ((@b3b=black -12008))
- @b4 SEP plan | ((@b4b=black -12000))
- @b5 (total) QBI | ((@b5b 300000))
small SE tax: self-employment tax. SEP: simplified employee pension.
--- @out
# Only the business's __@ti3 net ordinary income__ counts
buckets h=210
- @o1 ![workshop] Counts as QBI
  - @o1 __@o1b* Adjusted Schedule C profit__ // from a U.S. business
- @o2 ![coins] Never QBI
  - @o2 Tessa's __@o2b=yellow W-2 wages__ from Polar Inc.
  - @o3 Personal __@o3b=yellow interest and capital gains__
  - @o4 A partner's __@o4b=yellow guaranteed payments__
text @o5 The QBI deduction __@o5b=yellow* does not lower__ self-employment tax
```

[mi] Meet Milo [te] and Tessa, [ti1] filing jointly in 2026. [c1] Milo runs [c1b] Grizzly Millwork, a custom woodworking shop, as a sole proprietorship. [c2] His Schedule C net profit is [c2b] $340,000. [c3] Tessa earns [c3b] $160,000 of W-2 wages at Polar, and they have investment income too. [br] Before touching any guardrail, compute QBI, because Schedule C profit is [ti2] not QBI yet. [b1] Start with [b1b] $340,000, then subtract business deductions taken on Schedule 1. [b2] First, half of Milo's self-employment tax, [b2b] $15,992. [b3] Next, his self-employed health insurance, [b3b] $12,008. [b4] Last, his [b4b] $12,000 {SEP|S E P} contribution. [b5] That leaves exact QBI of [b5b] $300,000. [out] Remember what stays out, because only [ti3] net ordinary business income counts. [o1] [o1b] Milo's adjusted profit counts. [o2] Tessa's [o2b] W-2 wages stay out. [o3] Personal [o3b] interest, dividends, and capital gains stay out, [o4] and for partnerships, [o4b] guaranteed payments stay out too. [o5] Also, QBI cuts income tax only; it [o5b] never lowers self-employment tax.

## The wage and property guardrail (guardrail)

```screen
# Above the ceiling, __@ti1 the guardrail applies in full__
[left 38]
image qbi-wage-guardrail 1:1 w=460
[right]
big @g0 Taxable income before QBI: __@g0b $600,000__
list plain
- @g1 Well above the __@g1b $553,500__ joint ceiling
- @g2 Tentative deduction: // 20% × $300,000 = __@g2b $60,000__
--- @in
# Two shop numbers __@ti5 set the guardrail__
buckets h=220
- @i1 ![pay-stubs] W-2 wages paid
  - @i1 Grizzly Millwork Co. paid // __@i1b $80,000__ to employees
- @i2 ![workshop] Qualified property (UBIA)
  - @i2 Shop equipment cost: // __@i2b $400,000__
small UBIA: unadjusted basis immediately after acquisition
--- @tw
# Compare two formulas, and take __@ti2* the greater one__
table Grizzly Millwork Co. | Computation | Limit
- @t1 Formula 1: __@t1a* 50% of wages__ | 50% × $80,000 | ((@t1b $40,000))
- @t2 Formula 2: __@t2a 25% of wages__ | 25% × $80,000 | $20,000
- @t3 Plus __@t3a 2.5% of UBIA__ | 2.5% × $400,000 | 10,000
- (total) @t4 Formula 2 total | | ((@t4b=black $30,000))
text @t5 Greater guardrail: __@t5b* $40,000__
--- @ls
# Then take __@ti3* the lesser__ of tentative and guardrail
columns h=340 $
- @l1 gray Tentative: // 20% of QBI | ((@l1b=black 60000))
- @l2 green Greater // guardrail | ((@l2b 40000))
text @l3 Milo deducts __@l3b* $40,000__, losing $20,000 to the limit
--- @hi
# What if Milo paid __@ti4 $150,000__ in W-2 wages?
columns h=340 $
- @w1 green Tentative: // 20% of QBI | ((@w1b 60000))
- @w2 gray 50% of // $150,000 wages | ((@w2b=black 75000))
text @w3 The guardrail __@w3b=yellow* never raises__ the deduction above 20%
```

[g0] Suppose Milo and Tessa's taxable income before QBI is [g0b] $600,000, all ordinary income. [g1] That sits past the [g1b] joint ceiling, so [ti1] the guardrail applies in full. [g2] Milo's tentative deduction is 20% of QBI, or [g2b] $60,000. [in] Two shop numbers [ti5] set the guardrail. [i1] His shop paid [i1b] $80,000 of W-2 wages to employees, [i2] and owns equipment with an original cost, called {UBIA|U B I A}, of [i2b] $400,000. [tw] Compute both formulas and pick [ti2] the greater one. [t1] [t1a] Formula 1 is 50% of wages: [t1b] $40,000. [t2] Formula 2 takes [t2a] 25% of wages, $20,000, [t3] plus [t3a] 2.5% of {UBIA|U B I A}, $10,000. [t4] Formula 2 totals [t4b] $30,000. [t5] The greater guardrail is [t5b] $40,000. [ls] Now flip direction and take [ti3] the lesser of tentative and guardrail. [l1] Tentative is [l1b] $60,000, [l2] and the guardrail is [l2b] $40,000, [l3] so Milo deducts [l3b] $40,000. [hi] What if Milo paid [ti4] $150,000 of wages instead? [w2] Half of wages jumps to [w2b] $75,000, above [w1] [w1b] $60,000. [w3] He still stops at $60,000, because the guardrail [w3b] never raises the deduction above 20% of QBI.

## When property beats wages (property)

```screen
# Now Milo buys __@ti1 a shop building and machines__
[left 38]
image factory-machine 1:1 w=480
[right]
list plain
- @p1 QBI stays __@p1b $300,000__
- @p2 W-2 wages stay __@p2b $80,000__
- @p3 Qualified property (UBIA) // rises to __@p3b $1,400,000__
--- @pw
# Now __@ti2 Formula 2 wins__ the guardrail
columns h=340 $
- @q1 gray 50% of // W-2 wages | ((@q1b=black 40000))
- @q2 green 25% wages + // 2.5% UBIA | ((@q2b 55000))
eq @q3 __@q3a $20,000__ + __@q3b $35,000__ | @q4 = ((@q4b $55,000))
--- @ub
# What counts in __@ti3 unadjusted basis__?
[left 38]
image warehouse 1:1 w=460
[right]
list plain
- @u1 UBIA is the __@u1b* original cost__ of // depreciable property
- @u2 Years of depreciation // __@u2b* do not lower it__
--- @zr
# No wages and no property means __@ti4=yellow $0 above the range__
[left 38]
image desk 1:1 w=460
[right]
list plain
- @z1 Solo owner using __@z1b contractors only__
- @z2 W-2 wages: $0. UBIA: $0.
- @z3 Guardrail is __@z3b=yellow* $0__, even for a non-SSTB
small SSTB: specified service trade or business
```

Now change one fact. Suppose Grizzly Millwork [ti1] buys its own shop building and heavier machines. [p1] QBI stays [p1b] $300,000, [p2] and wages stay [p2b] $80,000. [p3] Qualified property, {UBIA|U B I A}, jumps to [p3b] $1,400,000. [pw] Run both formulas again, and now [ti2] Formula 2 wins. [q1] Half of wages is still [q1b] $40,000. [q2] Under Formula 2, [q3] 25% of wages is [q3a] $20,000, plus 2.5% of the property is [q3b] $35,000. [q4] Together, that's [q2b] [q4b] $55,000, lifting Milo's deduction to $55,000. [ub] Watch what [ti3] {UBIA|U B I A} means: unadjusted basis immediately after acquisition. [u1] It's generally the [u1b] original cost of depreciable property used in the business, [u2] and depreciation [u2b] never lowers it. [zr] Now check the flip side. [z1] If a solo owner hires only [z1b] independent contractors and owns no depreciable property, [z2] both wages and {UBIA|U B I A} are zero. [z3] Both formulas give [z3b] zero, so above the range, even a non-SSTB gets [ti4] nothing.

## The service business cliff (sstb)

```screen
# An SSTB faces __@ti1 a complete cutoff__ above the range
text @s0 SSTB: __@s0b* specified service trade or business__
cards h=155
- @s1 ![doctor] Health
- @s2 ![lawyer] Law
- @s3 ![preparer] Accounting
- @s4 ![musician] Performing arts
- @s5 ![client-visit] Consulting
- @s6 ![share-price] Finance and // brokerage
--- @mr
# Three more fields __@ti4 on the service list__
cards h=220
- @s7 ![insurance] __@s7b Actuarial science__
- @s8 ![stadium-seats] __@s8b Athletics__
- @s9 ![signing] Principal asset of // __@s9b* reputation or skill__
--- @ex
# Two fields the exam loves: __@ti2* not SSTBs__
cards h=240
- @e1 ![engineer] __@e1b* Engineering__ ;; Uses the wage and // property guardrail
- @e2 ![model-tower] __@e2b* Architecture__ ;; Uses the wage and // property guardrail
--- @cl
# Above the range, __@ti3* wages cannot save an SSTB__
table Same $600,000 joint income | Grizzly Millwork Co. | Kodiak Advisory LLP
- @k1 Business type | Millwork (non-SSTB) | __@k1b=yellow Accounting (SSTB)__
- @k2 QBI | $300,000 | $300,000
- @k3 W-2 wages paid | $80,000 | __@k3b $500,000__
- (total) @k4 QBI deduction | ((@k4b $40,000)) | ((@k4c=black $0))
text @k5 Past the ceiling, an SSTB gets __@k5b=yellow* zero__, whatever it pays
```

Now look at the second guardrail. [s0] A [s0b] specified service trade or business, or SSTB, hits [ti1] a complete cutoff above the range. The list covers fields built on personal skill: [s1] health, [s2] law, [s3] accounting, [s4] performing arts, [s5] consulting, [s6] and financial, investing, or brokerage services. [mr] Three more sit [ti4] on the list: [s7] [s7b] actuarial science, [s8] [s8b] athletics, [s9] and any business whose main asset is the [s9b] reputation or skill of its owners or staff. [ex] Two fields look like professional services, yet Congress carved them out as [ti2] not SSTBs: [e1] [e1b] engineering [e2] and [e2b] architecture. Both follow the regular wage and property guardrail. [cl] Compare two firms at $600,000 of joint taxable income. [k1] Grizzly Millwork is a regular business; Kodiak Advisory is [k1b] an accounting firm, an SSTB. [k2] Both have $300,000 of QBI. [k3] Even if Kodiak pays [k3b] $500,000 in wages, [k4] Milo deducts [k4b] $40,000 while Kodiak gets [k4c] zero. [k5] Past the ceiling, [ti3] wages cannot save an SSTB; it gets [k5b] zero.

## Inside the joint phase-in: non-SSTB (phasein)

```screen
# Now bring their income __@ti5 inside the joint range__
[left 38]
image couple 1:1 w=460
[right]
big @j1 Taxable income before QBI: __@j1b $463,500__
list plain
- @j2 Joint range: __@j2b $403,500 to $553,500__
- @j3 Back to __@j3b $80,000__ wages and $400,000 equipment
--- @ph
# First, measure __@ti1 how far into the range__ they sit
stack @f0 max=150000 Joint range width: $150,000
- @f1 green 60000 __@f1b $60,000__ ;; Over $403,500
- @f2 (hatch) 90000 __@f2b $90,000__ ;; Left in range
eq @f3 $60,000 ÷ $150,000 | @f4 = ((@f4b 40%)) phase-in
--- @sh
# Find the __@ti2 shortfall__ below 20% of QBI
table Grizzly Millwork Co. (non-SSTB) | Amount
- @a1 Tentative: 20% of $300,000 QBI | ((@a1b=black $60,000))
- @a2 Greater guardrail: 50% of $80,000 wages | ((@a2b=black 40,000))
- (total) @a3 Shortfall (excess) | ((@a3b $20,000))
text @a4 Only __@a4b* 40% of the shortfall__ is taken away
--- @mb
# Milo deducts __@ti3 $52,000__ inside the range
bridge h=380 min=0 max=60000 $
- @m1 (start) 20% of QBI | ((@m1b=black 60000))
- @m2 40% of $20,000 | ((@m2b=black -8000))
- @m3 (total) green Deduction | ((@m3b 52000))
--- @nw
# What if the guardrail __@ti4 already beats__ 20% of QBI?
table Grizzly Millwork Co. with $150,000 wages | Amount
- @n1 Tentative: 20% of QBI | ((@n1b=black $60,000))
- @n2 Greater guardrail: 50% of wages | ((@n2b=black 75,000))
- @n3 Shortfall | __@n3b $0__
- (total) @n4 Deduction inside the range | ((@n4b $60,000))
```

Now move [ti5] inside the joint phase-in range. [j1] Bring Milo and Tessa's taxable income before QBI down to [j1b] $463,500, [j2] right inside [j2b] the joint phase-in band. [j3] Keep Grizzly Millwork back at its original [j3b] $80,000 of wages and $400,000 of shop equipment. [ph] Step one is finding [ti1] how far into the range they sit. [f0] [f1] They're [f1b] $60,000 over the line, [f2] with [f2b] $90,000 still to go. [f3] Divide $60,000 by $150,000, [f4] and they're [f4b] 40% of the way in. [sh] Next, find the [ti2] shortfall. [a1] 20% of QBI is [a1b] $60,000. [a2] The greater guardrail is 50% of wages, [a2b] $40,000. [a3] The shortfall is [a3b] $20,000. [a4] At 40% into the range, only [a4b] 40% of that shortfall is lost. [mb] [m1] Start at [m1b] $60,000. [m2] Take off 40% of $20,000, or [m2b] $8,000. [m3] Milo deducts [ti3] [m3b] $52,000. [nw] What if Milo's guardrail [ti4] already beats 20% of QBI? [n1] With tentative at [n1b] $60,000 [n2] and 50% of wages at [n2b] $75,000, [n3] the shortfall is [n3b] zero, [n4] so he keeps all [n4b] $60,000.

## Inside the phase-in: an SSTB shrinks twice (sstbmid)

```screen
# An SSTB in the range goes through __@ti1* two steps__
svg h=380
<trail y="210" stops="r1 340, r2 1060" />
<g data-at="r1"><icon name="scissors" x="340" y="96" size="72" class="green" /><text x="340" y="285" text-anchor="middle" hl="r1b*">Step 1: Keep 60%</text><text class="ax" x="340" y="335" text-anchor="middle">Shrink QBI, wages, and UBIA</text></g>
<g data-at="r2"><icon name="sliders-horizontal" x="1060" y="96" size="72" class="green" /><text x="1060" y="285" text-anchor="middle" hl="r2b*">Step 2: Apply 40%</text><text class="ax" x="1060" y="335" text-anchor="middle">Phase in the wage shortfall</text></g>
--- @st1
# Step 1: keep only __@ti2* the remaining 60%__
table Kodiak Advisory LLP (SSTB) | Full | __@k0 60% kept__
- @k1 QBI | $300,000 | __@k1b $180,000__
- @k2 W-2 wages | 80,000 | __@k2b 48,000__
- @k3 UBIA | 400,000 | __@k3b 240,000__
- @k4 20% of reduced QBI | | ((@k4b=black $36,000))
- @k5 Greater reduced guardrail | | ((@k5b=black 24,000))
--- @st2
# Step 2: take off __@ti3 40% of the new shortfall__
bridge h=380 min=0 max=36000 $
- @n1 (start) 20% of reduced QBI | ((@n1b=black 36000))
- @n2 40% of $12,000 | ((@n2b=black -4800))
- @n3 (total) green SSTB deduction | ((@n3b 31200))
text @n4 New shortfall: $36,000 - $24,000 = __@n4b $12,000__
--- @ch
# Same profit, same income, __@ti4 two different curves__
chart h=470 x=360..600 y=0..70000:20000 $ xt="403.5 $403.5k, 463.5 $463.5k, 553.5 $553.5k"
- @ch vline gray 403.5
- @ch vline gray 553.5
- @ch line dark 360,60000 403.5,60000 dur=0.4
- @c1 line green 403.5,60000 553.5,40000 600,40000 at=562,48000 dur=1.2 ;; Non-SSTB
- @c2 line gray 403.5,60000 433.5,44800 463.5,31200 493.5,19200 523.5,8800 553.5,0 600,0 at=562,12000 dur=1.4 ;; SSTB
- @p1 (ring@p1b) dot green 463.5,52000 at=476,61000 ;; $52,000
- @p2 (ring@p2b) dot gray 463.5,31200 at=438,16000 ;; $31,200
small Joint taxable income before QBI, in thousands (2026)
```

Now run those same numbers for Kodiak Advisory, an SSTB. Inside the range, an SSTB goes through [ti1] two steps. [r1] [r1b] First, since 40% of the range is used up, keep only the remaining 60% of QBI, wages, and {UBIA|U B I A}. [r2] [r2b] Second, apply the 40% shortfall rule to those reduced numbers. [st1] Run Step 1 and keep [ti2] [k0] 60%. [k1] QBI falls to [k1b] $180,000, [k2] wages to [k2b] $48,000, [k3] and {UBIA|U B I A} to [k3b] $240,000. [k4] 20% of reduced QBI is [k4b] $36,000. [k5] 50% of reduced wages is [k5b] $24,000, beating Formula 2's $18,000. [st2] Now Step 2. [n4] The new shortfall is [n4b] $12,000. [n1] Start at [n1b] $36,000, [n2] and subtract [ti3] 40% of $12,000, or [n2b] $4,800. [n3] The SSTB deduction is [n3b] $31,200. [ch] Compare both businesses across the range. [c1] A regular business falls straight to $40,000. [c2] An SSTB curves sharply down to zero. At that same income, [ti4] identical profit gives Milo [p1] [p1b] $52,000 and an SSTB [p2] [p2b] $31,200.

## The final taxable income cap (cap)

```screen
# Every QBI problem ends with __@ti1* the overall cap__
[left 36]
image tax-return 1:1 w=440
[right]
big @v1 20% × (taxable income - __@v1b* net capital gain__)
list plain
- @v2 With no capital gain: // 20% × $463,500 = __@v2b $92,700__
- @v3 Milo's $52,000 __@v3b passes easily__
--- @cg
# Now add a __@ti2 $223,500 long-term capital gain__
table Taxable income is still $463,500 | Amount
- @x1 Taxable income before QBI | $463,500
- @x2 Less net capital gain | __@x2b=yellow (223,500)__
- (total) @x3 Ordinary base | ((@x3b=black $240,000))
- @x4 20% overall cap | ((@x4b $48,000))
--- @cp
# The overall cap pulls Milo down to __@ti5 $48,000__
columns h=340 $
- @p1 gray After phase-in | ((@p1b=black 52000))
- @p2 green 20% overall cap | ((@p2b 48000))
text @p3 Capital gains already get lower rates, so they __@p3b leave the base__
--- @fk
# One path for __@ti3 every QBI problem__
fork
- @y1 Above $403,500 joint ($201,750 single)? | @y1+1.3 No > Full 20% of QBI
- @y2 Is it an SSTB? | @y2+1.2 Yes > Cutoff or shrink twice
- @y3 Above $553,500 ($276,750 single)? | @y3+1.3 No > Phase in shortfall
- @y4 (end) Apply full guardrail, then __@y4b* 20% overall cap__
--- @ls2
# What if the business had __@ti4 a net QBI loss__?
[left 36]
image worthless 1:1 w=440
[right]
list plain
- @z1 Zero QBI deduction __@z1b this year__
- @z2 Net loss __@z2b* carries forward__ to reduce // next year's QBI
- @z3 Example: -$40,000 carryover cuts // $300,000 QBI to __@z3b $260,000__
--- @rt
# Qualified REIT dividends skip __@ti6* both guardrails__
[left 36]
image coins 1:1 w=440
[right]
list plain
- @q1 Ordinary dividends from a // __@q1b real estate investment trust__ (REIT)
- @q2 __@q2b* 20% deduction__ at any income
- @q3 Skips SSTB and wage limits; // still under __@q3b the overall 20% cap__
```

Every QBI problem ends with [ti1] the overall cap: [v1] 20% of taxable income before QBI, minus [v1b] net capital gain. [v2] With no capital gain, 20% of taxable income is [v2b] $92,700, [v3] so Milo's $52,000 [v3b] passes easily. [cg] Now suppose that same income includes a [ti2] $223,500 long-term capital gain. [x1] Start with total taxable income [x2] and take out [x2b] the capital gain. [x3] That leaves [x3b] $240,000, [x4] and 20% of that is [x4b] $48,000. [cp] Compare the two numbers. [p1] Milo had [p1b] $52,000 after the phase-in, [p2] but the overall cap is [p2b] $48,000, pulling him down to [ti5] $48,000. [p3] Capital gains already get preferred rates, so they [p3b] leave the base. [fk] Follow one path on [ti3] every QBI problem. [y1] First, check if taxable income crosses the threshold. [y2] Next, check if it's an SSTB. [y3] For a regular business, check inside versus above the range, [y4] apply the guardrail, and finish with [y4b] the overall 20% cap. [ls2] Two quick rules round out the topic. First, what if a business has [ti4] a net QBI loss? [z1] You get no deduction [z1b] this year, [z2] and the loss [z2b] carries forward to reduce next year's QBI. [z3] For instance, a $40,000 loss carryover would trim $300,000 of next year's QBI to [z3b] $260,000. [rt] Second, qualified REIT dividends skip [ti6] both guardrails. [q1] These are ordinary dividends from a [q1b] real estate investment trust. [q2] Investors get a [q2b] 20% deduction at any income, [q3] with no service or wage limits, still subject to [q3b] the overall 20% cap.

## Above the limits on one screen (recap)

```screen
# Six rules __@ti1 above the QBI limits__
recap
- @r1 :calculator: Schedule C | Subtract __@r1b* half SE tax, health, SEP__
- @r2 :shield: Guardrail | Greater of __@r2b* 50% wages__ or __@r2c* 25% + 2.5% UBIA__
- @r3 :factory: Property | UBIA is __@r3b* original cost__
- @r4 :ban: SSTB | __@r4b=yellow* Zero above range__; engineering safe
- @r5 :percent: Phase-in | Non-SSTB __@r5b* shortfall__; SSTB shrinks twice
- @r6 :scale: Final cap | __@r6b* 20% of taxable income__ less gains
```

Here are six rules [ti1] above the QBI limits. [r1] Turn Schedule C profit into QBI by subtracting [r1b] half of self-employment tax, health insurance, and {SEP|S E P} contributions. [r2] Above the range, cap a regular business at the greater of [r2b] 50% of wages or [r2c] 25% of wages plus 2.5% of {UBIA|U B I A}. [r3] {UBIA|U B I A} stays at [r3b] original cost, unaffected by depreciation. [r4] An SSTB gets [r4b] zero above the range, while engineering and architecture are safe. [r5] Inside the range, phase in the [r5b] shortfall for a regular business, and shrink an SSTB twice. [r6] And always end with [r6b] 20% of taxable income minus net capital gain.

## Where to go next (outro)

Once you know which zone taxable income sits in, every QBI limit falls into place in order. [links] The full chapter is free on cpabear.com, along with practice questions and a simulation inside the joint phase-in range. [next] In the next video, we move from taxable income to the tax itself, and see how the tax is stacked through the brackets and long-term capital gains. [date] See you there.
