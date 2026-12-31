---
number: 3.6
title: A loss that meets // every limit
subtitle: One loss, four hurdles, and an NOL carryforward
bear: chart
voice: Rob
spoken: shine
strip: Basis | At-risk | Passive | Excess loss
links: Passive Activity and At-Risk Loss Limitations: the chapter, practice questions, and a simulation
---

## Four hurdles, always in order (hook)

```screen
# A pass-through loss must clear __@ti1 four hurdles__
[left 40]
image loss-four-hurdles 1:1 w=480
[right]
big @ord Strict statutory order
list numbers
- @h1 __@h1+0.2 Basis__ ;; Enough investment in the entity?
- @h2 __@h2+0.2 At-risk__ (Section 465) ;; Could you really lose it?
- @h3 __@h3+0.2 Passive__ (Section 469) ;; Did you materially participate?
- @h4 __@h4+0.2 Excess loss__ (Section 461(l)) ;; Too large for one year?
--- @maya
# Follow __@ti2 one $440,000 loss__ from start to finish
[left 38]
image gear-shop 1:1 w=470
[right]
big @mm Maya, single, in 2026
list plain
- @k1 Schedule K-1 loss from // Timberline Outfitters LLC: __@l44 $440,000__
- @w2 W-2 wages: __@wg4 $400,000__
- @div Stock dividends: __@dv3 $30,000__
```

A loss on a Schedule K-1 is not a tax deduction yet. Congress stacked [ti1] four hurdles in [ord] strict statutory order so investors cannot shelter high salaries with borrowed money or paper losses. [h1] First is basis: do you have enough investment in the partnership or S corporation? [h2] Second is the at-risk limit under Section 465: could you actually lose that money out of your own pocket? [h3] Third is the passive activity rule under Section 469: did you materially participate in running the business? [h4] Fourth is the excess business loss limit under Section 461(l): is your total net business loss simply too large for one year? Only the dollars that clear one hurdle move on to the next. [maya] Let's send [ti2] one $440,000 loss through all four. [mm] Maya is single in 2026. [k1] Her partnership, Timberline Outfitters LLC, allocates her a [l44] $440,000 ordinary loss. [w2] Outside the business, she earns [wg4] $400,000 in W-2 wages [div] and [dv3] $30,000 in stock dividends. [title] In this video, we'll trace Maya's loss through [basis] basis, [atrisk] at-risk, [passive] passive activity, and [ebl] the excess business loss ceiling, then follow [carry] her carryforwards into 2027.

## Hurdle 1: outside basis (basis)

```screen
strip 1
# Outside basis includes __@ti1 cash, property basis, and debt__
[left 36]
image basis-two-way-tanks 1:1 w=430
[right]
table Timberline Outfitters LLC | Basis
- @b1 Cash contributed | $160,000
- @b2 Equipment (__@b2b=yellow* adjusted basis__) | 100,000
- @b3 Recourse bank debt | 80,000
- @b4 Nonrecourse equipment debt | 60,000
- @btot (total) Outside basis | ((@bs4 $400,000))
--- @bcut
strip done 1 @bstop $40,000 waits
# Basis lets __@ti2 $400,000 through__ and stops $40,000
stack max=440000 Maya's $440,000 loss against $400,000 of outside basis
- @bpass green 400000 __@p400 $400,000__ ;; Clears Hurdle 1 (moves to at-risk)
- @bstop (hatch) 40000 __@s40=yellow* $40,000__ ;; Suspended for basis
text @bzero Ending outside basis drops to __@bz0* $0__ (increases and distributions apply before losses)
--- @scorp
# Compare __@ti3 an S corporation__: debt works differently
[left 38]
image scorp-basis-waterfall 1:1 w=460
[right]
big @sc Basis in an S corporation
list plain
- @sc1 Only stock basis plus __@sc1b* direct shareholder loans__
- @sc2 Bank loans to the company add __@sc2b=yellow* $0 to basis__
- @sc3 Even a __@sc3b personal guarantee__ adds nothing // until you pay
```

Start at Hurdle 1: basis. For a partner, Section 704(d) blocks any loss above outside basis. Let's add up [ti1] Maya's outside basis in Timberline Outfitters. [b1] She contributed $160,000 in cash. [b2] She also contributed equipment worth $150,000, with an [b2b] adjusted basis of $100,000; always use adjusted basis, never fair market value. [b3] Her share of the partnership's recourse bank loan is $80,000, [b4] and her share of a nonrecourse equipment loan is $60,000, because partnership outside basis counts every partnership liability. [btot] Together, her outside basis is [bs4] $400,000. [bcut] Now lay her $440,000 loss against that $400,000. [bpass] [ti2] [p400] $400,000 clears Hurdle 1 and moves on to at-risk. [bstop] The last [s40] $40,000 stops here and carries forward indefinitely until Maya restores basis through future income, contributions, or additional debt. [bzero] Her outside basis drops to [bz0] zero, and remember that income increases and distributions always adjust basis before losses do. [scorp] Before moving on, compare [ti3] how an S corporation works under Section 1366(d). [sc] S corporation shareholders build basis only from [sc1] stock and [sc1b] loans made directly by the shareholder to the company. [sc2] Entity-level bank loans add [sc2b] zero basis, [sc3] and even [sc3b] personally guaranteeing that bank loan adds nothing until the shareholder actually pays the bank.

## Hurdle 2: amount at risk (atrisk)

```screen
strip 2
# Only the __@ti1 $400,000__ that cleared basis reaches at-risk
[left 36]
image hurdles 1:1 w=430
[right]
table Section 465 amount at risk | Amount
- @a1 Cash contributed | $160,000
- @a2 Equipment (adjusted basis) | 100,000
- @a3 Recourse bank debt | 80,000
- @a4 Nonrecourse equipment debt | __@a4b=yellow* $0__
- @atot (total) Amount at risk | ((@ar3 $340,000))
--- @acut
strip done 2 @astop $60,000 waits
# At-risk stops another __@ti2 $60,000__
stack max=400000 The $400,000 that cleared basis
- @apass green 340000 __@p340 $340,000__ ;; Clears Hurdle 2 (moves to passive)
- @astop (hatch) 60000 __@s60=yellow* $60,000__ ;; Suspended under Section 465
text @arule Basis and at-risk __@ar2* both fall to $0__ even if later hurdles suspend the loss
small @recap Distribution pushing at-risk below $0? __@rec2 Section 465 recaptures it__ as income, then carries it forward
--- @qnf
# Real estate exception: __@ti3 who lent the money?__
cards h=240
- @bnk ![banker] __@bnk+0.2 Unrelated bank mortgage__ ;; Real property only: // __@bnk2* qualified nonrecourse counts__
- @slr ![seller-loan] __@slr+0.2 Nonrecourse seller note__ ;; Loan from the seller: // __@slr2=yellow* never at risk__
```

Now send only the [ti1] $400,000 that cleared basis to Hurdle 2: Section 465 at-risk. The $40,000 stopped by basis never reaches this step. At-risk measures what Maya could truly lose out of her own pocket at year-end, reduced by any stop-loss protection or guarantees covering her losses. [a1] Her $160,000 of cash counts. [a2] Her equipment's $100,000 adjusted basis counts. [a3] Her $80,000 recourse bank loan counts, because she is personally liable if the partnership defaults. [a4] The $60,000 nonrecourse equipment loan adds [a4b] zero, since the lender can only take the equipment. [atot] That leaves [ar3] $340,000 at risk. [acut] Against the $400,000 arriving from Hurdle 1, [apass] [p340] $340,000 clears Section 465, [astop] and [ti2] [s60] $60,000 stops here until her amount at risk rises again. [arule] Keep one rule straight: both outside basis and amount at risk [ar2] drop to zero now, because each falls by the loss that cleared it, even when a later hurdle suspends part of that loss. [recap] And if a cash distribution later pushes at-risk below zero while nonrecourse debt leaves basis positive, [rec2] Section 465 recaptures that negative balance as gross income and turns it into a carryforward. [qnf] Watch the real estate exception too: ask [ti3] who lent the money. [bnk] A nonrecourse bank or government mortgage on real estate is [bnk2] qualified nonrecourse financing, so it counts as at risk. [slr] A nonrecourse loan from the seller [slr2] never counts.

## Hurdle 3: passive activity rules (passive)

```screen
strip 3
# Section 469 asks whether Maya __@ti1 materially participates__
fork branch=820
- @fq1 Is it a trade or business, // not a rental activity? | @fq1b No > Passive (unless exception)
- @fq2 Did Maya work __@fq2b* over 500 hours__ // (or meet another test)? | @fq2c No > __@fq2d=yellow Passive loss__
- @fend (end) __@fend2 Nonpassive__: all $340,000 clears Hurdle 3
--- @patha
# Path A: if Maya is passive, __@ti2 only passive income counts__
cards h=240
- @rnt ![rental] __@rnt+0.2 Rental house__ ;; Net income: __@r25* $25,000__ // (passive income)
- @div ![shares] __@div+0.2 Stock dividends__ ;; __@d30=yellow* $30,000 portfolio__ // (never passive)
text @wgn Her $400,000 of W-2 wages is __@wgn2 active income__, never passive
--- @pacalc
# Path A suspends __@ti3 $315,000__ under Section 469
table Path A: 0 hours worked | Amount
- @pa1 Loss arriving from at-risk | ($340,000)
- @pa2 Allowed against passive rental income | 25,000
- @pa3 (total) Suspended under Section 469 | ((@s315 $315,000))
small @pa4 Hurdle 4 never touches Path A: $25,000 allowed loss matches $25,000 rental income
--- @rntex
# Rental real estate has __@ti4 two narrow exceptions__
[left 42]
image landlord 3:2 w=520
[right]
list plain
- @ex1 __@ex1b $25,000 active allowance__: at least 10% // ownership; phases out 50% of MAGI // from __@mg1 $100,000 to $150,000__
- @ex2 __@ex2b Real estate professional__: over __@h75* 750 hours__ // and over half of personal services, // plus material participation
- @ex3 Limited partners __@lp0=yellow* never qualify__ // for the $25,000 allowance
--- @pathb
strip done 3 @p340 Clears if active
# Path B: flip one fact, and __@ti5 all $340,000 clears__
[left 38]
image canoe-shop 1:1 w=460
[right]
big @hrs Maya works __@h600* 600 hours__ // running Timberline Outfitters LLC
list plain
- @mp Meets the __@mp5 500-hour test__ // for material participation
- @p340 Entire __@p34b $340,000__ is nonpassive
- @nxt Moves straight on to // __@nxt2 Hurdle 4__
```

Next, send the $340,000 to Hurdle 3: Section 469, the passive activity rules. [fq1] First, ask whether it is a trade or business rather than a rental, [fq1b] because rentals are passive by default unless an exception applies. Timberline is an operating business. [fq2] So ask whether Maya [ti1] materially participates, most commonly by working [fq2b] more than 500 hours during the year, or meeting another of the seven tests. [fq2c] If not, it is a [fq2d] passive loss. [fend] If yes, it is [fend2] nonpassive and all $340,000 clears. [patha] Test Path A first: Maya works zero hours and owns a separate rental house. [rnt] The rental earns [r25] $25,000 of passive income. [div] Her [d30] $30,000 of stock dividends is portfolio income, [ti2] never passive, [wgn] and her $400,000 salary is [wgn2] active income. [pacalc] Put that in a schedule. [pa1] Of the $340,000 arriving from at-risk, [pa2] only $25,000 clears against the rental income, [pa3] leaving [ti3] [s315] $315,000 suspended until future passive income or a complete taxable sale to an unrelated buyer. [pa4] And Hurdle 4 never bites in Path A. [rntex] While we are on rentals, remember [ti4] two rental exceptions. [ex1] An owner of at least 10% who actively participates in management decisions gets up to a [ex1b] $25,000 allowance, phased out by 50% of modified AGI from [mg1] $100,000 to $150,000. [ex2] A [ex2b] real estate professional spending over [h75] 750 hours and over half of all personal services in real property businesses can treat rentals as nonpassive if they materially participate. [ex3] Limited partners [lp0] never qualify for the $25,000 allowance. [pathb] Now flip one fact for Path B. [hrs] Maya works [h600] 600 hours running Timberline, with no rental. [mp] She clears the [mp5] 500-hour test. [p340] Now [ti5] [p34b] all $340,000 is nonpassive [nxt] and marches straight into [nxt2] Hurdle 4.

## Hurdle 4: excess business loss (ebl)

```screen
strip 4
# Section 461(l) caps net business losses at __@ti1 $256,000__
[left 36]
image w2 1:1 w=430
[right]
table Path B, single filer in 2026 | Amount
- @e1 Business loss clearing Hurdles 1 to 3 | ($340,000)
- @e2 Other business income | 0
- @e3 W-2 wages & dividends | __@nw=yellow* Not business income__
- @e4 2026 threshold (OBBBA, permanent) | 256,000
- @e5 (total) Excess business loss | ((@eb84 $84,000))
--- @brg
strip done 4 @eb84b $84,000 NOL
# Watch __@ti2 all four hurdles__ shrink the $440,000 loss
bridge h=360 $ max=460000
- @br0 (start) K-1 loss | 440000
- @br1 Basis | -40000
- @br2 At-risk | -60000
- @br3 Excess loss | ((@eb84b -84000))
- @br4 (total) green Deducted // in 2026 | ((@d256 256000))
small @br5 Path B (materially participates): $0 stopped at passive, so __@br6 $256,000__ offsets her W-2 wages
--- @var
# Change one fact: __@ti3 business income__ or a __@ti4 joint return__
[left 38]
image couple 1:1 w=460
[right]
list plain
- @v1 Add __@v1b $40,000__ of S corporation business income // Net loss drops to $300,000; excess is __@v1c* $44,000__
- @v2 File __@v2b married filing jointly__ in 2026 // Threshold doubles to __@v2c* $512,000__; all $340,000 clears
- @v3 For 2027, thresholds index to // __@v3b $264,000__ single and __@v3c $528,000__ joint
```

Even a nonpassive loss meets Hurdle 4: Section 461(l), the excess business loss limit. {OBBBA|O B B B A} made this cap permanent and reset its base threshold lower starting in 2026. For 2026, a single taxpayer's net business loss is capped at [ti1] $256,000. [e1] Maya brings $340,000 of allowed business loss [e2] and zero other business income. [e3] Her $400,000 of W-2 wages and $30,000 of dividends are [nw] not business income for Section 461(l), so they cannot shrink the excess loss. [e4] She deducts $256,000 against her wages in 2026, [e5] and the remaining [eb84] $84,000 is an excess business loss. [brg] Look at [ti2] the entire waterfall for Path B. [br0] Maya started with a $440,000 K-1 loss. [br1] Basis stopped $40,000. [br2] At-risk stopped $60,000. Passive stopped nothing because she worked 600 hours. [br3] Excess business loss stopped [eb84b] $84,000. [br4] That leaves [d256] $256,000 deductible, [br5] offsetting [br6] $256,000 of her W-2 wages. [var] Test two fast variations. [v1] Add [v1b] [ti3] $40,000 of active S corporation income: business income nets against business losses before the cap, cutting her net loss to $300,000 and her excess loss to [v1c] $44,000. [v2] Or file [v2b] [ti4] married filing jointly: the 2026 threshold doubles to [v2c] $512,000, so all $340,000 clears. [v3] In 2027, those thresholds index to [v3b] $264,000 single and [v3c] $528,000 joint.

## The 2027 NOL and four separate locks (carry)

```screen
# An excess business loss becomes __@ti1 an NOL carryforward__
[left 38]
image tax-return 1:1 w=450
[right]
big @nol $84,000 carried to 2027 as an __@nl2* NOL__
list plain
- @n1 __@n1b* No carryback__ (except farming losses)
- @n2 Carries forward __@n2b indefinitely__
- @n3 Can offset __@n3b wages and investment income__
- @n4 __@n4b Not tested__ under Section 461(l) again
--- @use27
# In 2027, the NOL caps at __@ti2 80% of taxable income__
stack max=90000 2027 taxable income before NOL: $90,000 (wages & interest, no QBI deduction)
- @u1 green 72000 __@v72 $72,000__ ;; Wiped out by NOL (80%)
- @u2 gray 18000 __@v18 $18,000__ ;; Still taxed in 2027
stack max=90000 The $84,000 NOL from 2026
- @u3 green 72000 __@v72b $72,000__ ;; Used in 2027
- @u4 (hatch) 12000 __@v12 $12,000__ ;; Carries forward to 2028
text @trap 80% of __@tr2* taxable income__, never 80% of the NOL
--- @locks
# Track each carryforward __@ti3 under its own limit__
[left 34]
image locked-files 1:1 w=400
[right]
table Path B carryforwards | Amount | Key to unlock
- @k1 Basis | $40,000 | More basis
- @k2 At-risk | 60,000 | More at risk
- @k3 Passive (Path A) | 0 | Passive income / sale
- @k4 NOL (after 2027) | 12,000 | __@k4b* 80% of income__
```

What happens to Maya's $84,000 excess business loss? It does not stay a business loss. [nol] Under Section 172, it becomes [ti1] [nl2] a net operating loss carryforward to 2027. [n1] Post-2020 NOLs allow [n1b] no carryback except for farming losses, [n2] and carry forward [n2b] indefinitely. [n3] Better yet, once it is an NOL, it can offset [n3b] wages and investment income, [n4] and it is [n4b] never counted under Section 461(l) again. [use27] Put it to work in 2027. Timberline breaks even, and Maya has $90,000 of taxable income from wages and interest before the NOL, with no QBI deduction. An NOL caps at [ti2] 80% of taxable income figured without the NOL or QBI deduction. [u1] 80% of $90,000 is [v72] $72,000, [u2] so she still owes tax on [v18] $18,000. [u3] That uses [v72b] $72,000 of her $84,000 NOL, [u4] and [v12] $12,000 carries forward to 2028. [trap] Watch the classic trap: take 80% of [tr2] taxable income, never 80% of the NOL. [locks] Finally, never lump carryforwards onto one line; track each bucket [ti3] under its own limit. [k1] Basis waits for more basis. [k2] At-risk waits for more amount at risk. [k3] Passive, like the $315,000 in Path A, waits for passive income or a complete unrelated sale. [k4] And the NOL waits for future taxable income, up to [k4b] 80% each year.

## The whole thing on one screen (recap)

```screen
strip off
# Four hurdles, __@ti1 one order__
recap
- @r1 :layers: Hurdle 1: Basis | @r1b Cash, property basis, __@z1* partnership debt__
- @r2 :shield: Hurdle 2: At-risk (§465) | @r2b Drops __@z2=yellow* nonrecourse debt__ (except bank RE)
- @r3 :activity: Hurdle 3: Passive (§469) | @r3b __@z3* Passive income only__ if not material
- @r4 :gauge: Hurdle 4: Excess loss (§461(l)) | @r4b Caps net loss at __@z4* $256,000__ ($512,000 joint)
- @r5 :repeat: NOL carryforward (§172) | @r5b Indefinite, __@z5* 80% of taxable income__
- @r6 :lock: Separate tracking | @r6b Basis & at-risk fall __@z6* when cleared__
```

Here are all six takeaways [ti1] on one screen. [r1] Hurdle 1 is basis, [r1b] built from cash, adjusted property basis, and [z1] partnership debt. [r2] Hurdle 2 is Section 465 at-risk, [r2b] dropping [z2] nonrecourse debt except qualified bank real estate loans. [r3] Hurdle 3 is Section 469 passive activity, [r3b] allowing [z3] passive income only without material participation, never dividends or wages. [r4] Hurdle 4 is Section 461(l), [r4b] capping net business losses at [z4] $256,000 single or $512,000 joint for 2026. [r5] Any excess becomes an NOL carryforward, [r5b] capped at [z5] 80% of taxable income indefinitely. [r6] And remember: [r6b] basis and at-risk fall [z6] when cleared, and every suspended bucket waits behind its own lock.

## Where to go next (outro)

Work the four limits in strict order, and you will know where every dollar of a pass-through loss belongs. [links] The full chapter is free on cpabear.com, along with practice questions and a simulation. [next] Next up, we move on to gift taxes, and see which family transfers actually count as taxable gifts. [date] See you there.
