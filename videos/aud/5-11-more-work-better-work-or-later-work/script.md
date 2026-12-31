---
number: 5.11
title: More work, better work, // or later work
subtitle: Change the nature, timing, and extent of a test when the risk goes up
bear: star
voice: Rob
spoken: shine
strip: Nature | Timing | Extent | Revise
links: Risk Assessment Procedures: the chapter, practice questions, and a simulation
---

## When risk rises, detection risk drops (hook)

```screen
# Detection risk moves __@ti1 opposite to RMM__
[left 38]
image tilted-scale 1:1 w=480
[right]
big Audit risk = RMM × Detection risk
list plain
- @up When assessed __@up2* risk of material // misstatement (RMM)__ goes up
- @dn Acceptable __@dn2* detection risk (DR)__ // must come down
- @per Evidence must become // __@per2* more persuasive__
--- @lev
# __@ti2 Three levers__ the auditor controls
cards h=190
- @l1 ![postbox] __@l1b* Better work__ ;; __@l1c Nature__ (type of test)
- @l2 ![calendar] __@l2b* Later work__ ;; __@l2c Timing__ (when tested)
- @l3 ![sample-selection-jar] __@l3b* More work__ ;; __@l3c Extent__ (how much)
text @nte Together: __@nte2* nature, timing, and extent (NTE)__
--- @zero
# Why detection risk __@ti3=yellow never reaches zero__
buckets h=190
- @s1 ![sample-selection-jar] __@s1b* Sampling risk__
  - @s1c Sample differs from whole population
  - @s1d Lowered by __@s1e larger samples__
- @s2 ![careless] __@s2b* Nonsampling risk__
  - @s2c Wrong test or human mistake
  - @s2d Controlled by __@s2e planning and review__
```

In the audit risk model, the company brings inherent risk and control risk, and you bring detection risk. [up] Detection risk moves [ti1] opposite to the [up2] risk of material misstatement, or RMM. [dn] The higher the assessed RMM, the lower the [dn2] detection risk you can accept, [per] and the [per2] more persuasive your substantive evidence must be. [lev] You lower detection risk by adjusting [ti2] three levers: [l1] [l1b] better work, which is [l1c] nature; [l2] [l2b] later work, which is [l2c] timing; [l3] and [l3b] more work, which is [l3c] extent. [nte] Together, auditors call those [nte2] nature, timing, and extent, or {NTE|N T E}. [zero] Can pulling those levers ever drive detection risk [ti3] to zero? Never, because two pieces always remain. [s1] [s1b] Sampling risk is the chance a sample misleads you about the full population; [s1c] you shrink it with [s1d] [s1e] larger samples and proper selection. [s2] [s2b] Nonsampling risk is picking the wrong test or misreading evidence; [s2c] you control it with [s2d] [s2e] planning, training, supervision, and quality review. [title] In this video, we'll [model] watch detection risk drop in real numbers, [nature] see why better work matters most, [timing] decide between interim and year-end testing, [extent] test what larger samples can and can't fix, and [revise] handle surprises that force you to revise your plan.

## Watch detection risk drop in real numbers (model)

```screen
# Meet __@ti1 Panda Manufacturing Co.__
[left 38]
image factory 1:1 w=480
[right]
big Panda Manufacturing Co.
list plain
- @biz Makes __@biz2 kitchen appliances__ // (December 31 year-end)
- @non Nonissuer audited under // __@gaas* AICPA GAAS__
- @pm Year 2 performance materiality: // __@pm2 $200,000__
--- @who
# The auditor __@ti4 sets only detection risk__
buckets h=190
- @w1 ![factory] __@w1b Panda Manufacturing Co.'s risks__
  - @w1c __@w1d Inherent risk (IR)__ and __@w1e Control risk (CR)__
  - @w1f The auditor __@w1g* assesses__ them
- @w2 ![postbox] __@w2b The auditor's risk__
  - @w2c __@w2d Detection risk (DR)__
  - @w2e The auditor __@w2f* sets__ it via NTE
--- @plan
# Planned risks for __@ti2 accounts receivable__
table tight Risk component | Planned level
- @p1 Audit risk | 5%
- @p2 Inherent risk | 80%
- @p3 Control risk (invoice matching) | 25%
- @p4 RMM (80% × 25%) | ((@p4b 20%))
- @p5 (total) Planned detection risk (5% ÷ 20%) | ((@p5b 25%))
--- @fail
# Controls fail in Q3: __@ti3 detection risk collapses__
columns h=370 max=100 lines=1
- (legend) gray Planned
- (legend) green After control test fails
- @f1 Control risk | 25% | ((@f1b 100%))
- @f2 RMM | 20% | ((@f2b 80%))
- @f3 Detection risk | 25% | ((@f3b 6.25%))
text @cut Detection risk drops to __@cut2* one-fourth__ of the original room for error
```

Let's work the numbers at [ti1] Panda Manufacturing Co. [biz] It makes [biz2] kitchen appliances with a December 31 year-end. [non] Bear and Partners audits it under [gaas] AICPA Generally Accepted Auditing Standards, or GAAS, [pm] with Year 2 performance materiality of [pm2] $200,000. [who] Keep the ownership of each risk straight: the auditor [ti4] sets only detection risk. [w1] [w1b] Inherent risk and control risk belong to Panda; [w1c] [w1d] [w1e] [w1f] the auditor only [w1g] assesses them. [w2] [w2b] [w2c] [w2d] Detection risk belongs to the auditor, [w2e] and we [w2f] set it through {NTE|N T E}. [plan] Now check our planned risks for [ti2] accounts receivable existence. [p1] Audit risk is 5%. [p2] Inherent risk is 80%. [p3] We plan to rely on Panda's billing match control, putting control risk at 25%. [p4] Multiply 80% by 25%, and RMM is [p4b] 20%. [p5] Divide 5% by 20%, and planned detection risk is [p5b] 25%. [fail] Then tests of controls show billing clerks stopped matching invoices to shipping documents in quarter three. [f1] Control risk jumps to [f1b] 100%. [f2] RMM jumps to [f2b] 80%. [f3] Detection risk [ti3] collapses to 5% divided by 80%, or [f3b] 6.25%. [cut] We now have [cut2] one-fourth the room for error, so every lever tightens.

## Better work: nature matters most (nature)

```screen
strip 1
# __@ti1 Nature__ is the type of procedure
[left 38]
image postbox 1:1 w=480
[right]
big Nature matters most
list plain
- @n1 High RMM calls for __@n1b* more reliable__, // more direct evidence
- @n2 External confirmations and // __@n2b* tests of details__ beat analytics
- @n3 Low RMM may let __@n3b analytical // procedures__ suffice
--- @lad
# The __@ti2 persuasiveness ladder__
list numbers
- @d1 __@d1b* External confirmations & inspection__ ;; Outside, direct evidence
- @d2 __@d2b Tests of details on records__ ;; Vouching invoices, shipping docs
- @d3 __@d3b Substantive analytics__ ;; Best for stable, predictable lines
- @d4 __@d4b=yellow Inquiry of client staff__ ;; Weakest evidence on its own
--- @trp
# High RMM: asking more staff __@ti3=yellow never fixes a weak test__
buckets h=190
- @t1 ![phonecall] __@t1b Five credit clerks say yes__
  - @t1c All five work for Panda Manufacturing Co.
  - @t1d More inquiry adds __@t1e=yellow* quantity, not quality__
- @t2 ![postbox] __@t2b Customers confirm directly__
  - @t2c Evidence comes from outside the company
  - @t2d Sent __@t2e* straight to the auditor__
--- @fit
# When __@ti5 analytics__ fit vs __@ti6 tests of details__
buckets h=190
- @ft1 ![calendar] __@ft1b Substantive analytics fit__
  - @ft1c Fixed monthly lease rent
  - @ft1d __@ft1e Predictable__ relationship, low RMM
- @ft2 ![invoice] __@ft2b Tests of details fit__
  - @ft2c Variable-price license contracts
  - @ft2d __@ft2e High RMM__, judgmental terms
--- @ass
# Match nature to __@ti4 the exact assertion__
cards h=180
- @a1 ![postbox] __@a1b Existence__ ;; Confirm balances // with customers
- @a2 ![watched-count] __@a2b Existence__ ;; Observe physical // inventory count
- @a3 ![invoice] __@a3b Completeness__ ;; Search for // unrecorded liabilities
- @a4 ![calendar] __@a4b Valuation__ ;; Test aging and // later cash
```

Step one: better work, which is [ti1] nature. Among nature, timing, and extent, nature matters most. [n1] High RMM calls for [n1b] more reliable, more direct evidence. [n2] External confirmations, physical inspection, and [n2b] tests of details usually beat analytical comparisons. [n3] When RMM is low, [n3b] substantive analytical procedures may suffice. [lad] Picture [ti2] a persuasiveness ladder. [d1] At the top sit [d1b] external confirmations and physical inspection. [d2] Next come [d2b] tests of details on internal records. [d3] Below them sit [d3b] substantive analytical procedures. [d4] At the bottom is [d4b] inquiry of client staff, weak on its own. [trp] Watch this exam trap: [ti3] asking more staff never fixes a weak test. [t1] If RMM for receivable existence jumps at Panda and you ask [t1b] five credit clerks instead of one, [t1c] all five work inside the company, so [t1d] you added [t1e] quantity, not quality. [t2] Switching nature to [t2b] customer confirmations [t2c] brings external evidence [t2d] sent [t2e] straight to the auditor. [fit] Notice when [ti5] analytics fit versus [ti6] tests of details. [ft1] [ft1b] Analytics work cleanly on [ft1c] fixed monthly rent under long-term leases, where relationships are [ft1d] [ft1e] predictable and RMM is low. [ft2] [ft2b] Tests of details are needed for [ft2c] variable-price contracts with [ft2d] [ft2e] high RMM, where you read and recalculate contract by contract. [ass] Always match nature to [ti4] the exact assertion: [a1] [a1b] confirmations or [a2] [a2b] observed counts prove existence; [a3] [a3b] searching later payments tests completeness; [a4] and [a4b] aging plus subsequent cash tests valuation.

## Later work: year-end vs interim (timing)

```screen
strip 2
strip done 1 @tm0 Confirmations + details
# __@ti1 Timing__ decides when you test
[left 38]
image weigh-dates 1:1 w=480
[right]
big Year-end gives the most direct evidence
list plain
- @y1 Testing at __@y1b* December 31__ speaks // directly to the year-end balance
- @y2 Testing at an __@y2b interim date__ leaves // a remaining period to cover
--- @when
# When is __@ti2 interim testing__ appropriate?
table tight Factor | Interim testing works | Test at or near year-end
- @w1 __@w1b Assessed risk__ | Lower | __@w1c* Higher__
- @w2 __@w2b Internal controls__ | Effective over gap | __@w2c* Weak or untested__
- @w3 __@w3b Account behavior__ | Stable, predictable | __@w3c* Volatile or judgmental__
--- @roll
# Clean interim tests still leave __@ti3 two months open__
timeline 9..13
- @o1 10 w=320 __@o1b October 31__ ;; Interim confirmations // find zero errors
- @o2 12 w=320 __@o2b December 31__ ;; Balance sheet date
- @o3 span green 10..12 __@o3b* Remaining period__ must be covered
--- @cov
# How to cover __@ti4 the remaining period__
fork
- @c1 Do substantive procedures // cover Nov 1 to Dec 31? ;; Alone, or paired with control tests | @c1+0.9 No > __@c1b=yellow* Fails standards__
- @c2 (no) Are tests of controls alone // enough for Nov and Dec? | @c3 No > __@c3b=yellow* Never controls alone__
- (end) Interim work extended to year-end
--- @howr
# What a __@ti6 rollforward__ actually checks
doc Extending October 31 to December 31 ;; Low-risk receivables
- @hr1 Compare balances | Check December 31 totals against __@hr1b October 31__
- @hr2 Scan intervening activity | Examine __@hr2b* unusual November and December__ entries
- @hr3 Optional pairing | Add __@hr3b tests of controls__ over the two-month gap
--- @earl
# Exam trap: __@ti5=yellow earlier__ is the wrong direction
[left 38]
image calendar 1:1 w=460
[right]
big When RMM rises for receivables
list
- (x@e1) @e1 Confirm at __@e1b=yellow September 30__ to have // extra time for exceptions
- (v@e2) @e2 Move confirmations to __@e2b* December 31__ // to shrink the uncovered gap
- (v@e3) @e3 Clean October work does __@e3b not__ // require reconfirming everything later
```

Step two: later work, which is [ti1] timing. [tm0] Nature picked confirmations; now timing decides when we send them. [y1] Testing at [y1b] December 31 gives the most direct evidence about year-end balances. [y2] Testing at an [y2b] interim date leaves a remaining period you must still cover. [when] Three factors tell you when [ti2] interim testing fits. [w1] [w1b] Assessed risk: lower risk allows interim; [w1c] higher risk pushes work to year-end. [w2] [w2b] Controls: effective controls support interim; [w2c] weak or untested controls demand year-end. [w3] [w3b] Account behavior: stable, predictable balances suit interim; [w3c] volatile or judgmental lines belong at year-end. [roll] Suppose low-risk receivables are confirmed at [o1] [o1b] October 31 with zero exceptions. [o2] Our opinion covers [o2b] December 31, [o3] leaving [ti3] [o3b] two months open. [cov] How do you cover [ti4] that remaining period? [c1] You must perform substantive procedures for November and December, either alone or combined with tests of controls; skipping them [c1b] fails standards. [c2] Are tests of controls alone enough to bridge the gap? [c3] No, [c3b] never controls alone. [howr] Look at what that [ti6] rollforward actually checks: [hr1] compare December 31 totals back to [hr1b] October 31, [hr2] examine [hr2b] unusual November and December activity, [hr3] and optionally pair that with [hr3b] tests of controls over the two months. [earl] Spot two timing traps on the exam. [e1] When risk rises, moving confirmations [ti5] earlier to [e1b] September 30 is backwards because it widens the gap. [e2] Higher risk pulls work to [e2b] December 31. [e3] And when low-risk October work is clean, covering the gap does [e3b] not require reconfirming every customer again at year-end.

## More work: extent and sample size (extent)

```screen
strip 3
strip done 2 @ex0 Year-end + rollforward
# __@ti1 Extent__ is how much you test
[left 38]
image sample-selection-jar 4:3 w=480
[right]
big Quantity of testing
list plain
- @x1 Larger samples and __@x1b* more items__ // when assessed RMM rises
- @x2 Also more items when each // test is __@x2b less persuasive__
- @x3 Cuts __@x3b* sampling risk__, not bad nature
--- @cmp
# More accounts when __@ti2 risk climbs__
stack max=80 Low RMM, long-standing steady payers
- @lo gray 20 20 accounts ;; Smaller sample
stack max=80 High RMM, erratic customer payments
- @hi green 75 __@hi2* 75 accounts__ ;; Larger sample
text @but Larger extent __@but2=yellow* cannot turn a weak test into a strong one__
--- @stx
# Check nature __@ti4 before__ raising extent
stairs
- @sx1 Does the procedure test // the assertion at risk? | @sx1+0.9 No > Bigger sample still misses it
- @sx2 Did assessed RMM rise // or detection risk drop? | @sx2+0.9 No > Standard sample fits
- @sx3 (end) Expand extent to cut // __@sx3b* sampling risk__
--- @inv1
# Second check: __@ti3 Panda Manufacturing Co. inventory__
table tight Planned inventory risks (AR = 4%) | Planned
- @i1 Inherent risk | 50%
- @i2 Control risk | 40%
- @i3 RMM (50% × 40%) | ((@i3b 20%))
- @i4 (total) Planned detection risk (4% ÷ 20%) | ((@i4b 20%))
--- @inv2
# Controls fail: detection risk drops __@ti6 from 20% to 8%__
eq @j1 4% ÷ 50% | @j3 = [g:**8%**]
stack max=20 Planned detection risk
- @j4 gray 20 20%
stack @j2 max=20 Revised (CR = 100%, RMM = 50%)
- @j5 green 8 __@j5b* 8%__
--- @inv3
# Turn __@ti5 8% detection risk__ into action
[left 38]
image watched-count 1:1 w=480
[right]
big Panda Manufacturing Co. warehouse
list plain
- @v1 __@v1b Nature__: observe counts and // perform independent test counts
- @v2 __@v2b Timing__: perform counts at // __@v2c* December 31 year-end__
- @v3 __@v3b Extent__: count __@v3c* more items__ // across more aisles
```

Step three: more work, which is [ti1] extent. [ex0] [x1] Extent is the quantity of testing: larger samples and [x1b] more items when risk rises. [x2] You also expand extent when each piece of evidence is [x2b] less persuasive. [x3] Bigger samples directly shrink [x3b] sampling risk. [cmp] See how extent shifts when [ti2] risk climbs. [lo] For a low-risk client with a few reliable customers who pay on time, confirming 20 accounts may be enough. [hi] For thousands of small accounts with erratic payment patterns and high risk, Bear and Partners confirms [hi2] 75 accounts. [but] Never forget: expanding extent [but2] cannot turn a weak test into a strong one. [stx] Always check nature [ti4] before raising extent. [sx1] First confirm the procedure actually tests the assertion at risk; otherwise a bigger sample still misses the error. [sx2] Then when RMM rises and detection risk drops, [sx3] expand extent to cut [sx3b] sampling risk. [inv1] Run a quick [ti3] second number check on Panda's inventory, where audit risk is 4%. [i1] Inherent risk is 50%, [i2] and planned control risk is 40%, making [i3] RMM [i3b] 20% and [i4] planned detection risk [i4b] 20%. [inv2] Then tests show the controls were ineffective. [j1] Control risk jumps to 100%, [j2] RMM equals inherent risk at 50%, [j3] and acceptable detection risk drops [ti6] from [j4] 20% to 4% divided by 50%, or [j5] [j5b] 8%. [inv3] Now turn [ti5] 8% detection risk into action at Panda's warehouse: [v1] [v1b] nature is observing counts and doing our own test counts, [v2] [v2b] timing moves to [v2c] December 31 year-end, [v3] and [v3b] extent expands to [v3c] more items across more aisles.

## Surprises that force a revision (revise)

```screen
strip 4
strip done 3 @rv0 Larger samples
# Planning is __@ti1 a starting point__, not final
[left 38]
image shipping-log 1:1 w=480
[right]
big Panda Manufacturing Co. receivables
list plain
- @s1 Q3 control test: clerks __@s1b=yellow stopped // matching__ invoices to shipments
- @s2 Revise CR to __@s2b 100%__, DR to __@s2c 6.25%__
- @s3 Confirm __@s3b* more accounts__ at year-end // and test __@s3c* cash received later__
--- @int
# Interim surprise: __@ti2 $120,000__ of unrecorded bills
timeline 9..13
- @a1 10 w=340 October 31 ;; Payables tested early; // __@a1b=yellow $120,000 unrecorded__
- @a2 12 w=340 December 31 ;; Year-end search for // __@a2b* unrecorded liabilities__
- @a3 span gray 10..12 Planned: analytical procedures only
--- @trp2
# Two wrong reactions __@ti3=yellow under materiality__
[left 38]
image invoice 1:1 w=480
[right]
big Performance materiality: $200,000
list
- (x@m1) @m1 Keep analytics only because // $120,000 is __@m1b=yellow under $200,000__
- (x@m2) @m2 Discard October results and // __@m2b=yellow start completely over__
--- @rgt2
# The right response to __@ti6 an interim surprise__
list numbers
- @m3 __@m3b* Reevaluate RMM__ ;; Unexpected errors signal // risk was set too low
- @m4 __@m4b* Modify Nov-Dec tests__ ;; Add year-end search for // unrecorded liabilities
- @m5 __@m5b* Keep and accumulate__ ;; Retain October evidence // and log the $120,000
--- @ow1
# Substantive error found: __@ti4 control may have failed__
[left 38]
image no-review 1:1 w=480
[right]
big Substantive results speak one way only
list plain
- @o1 Controller signed off on __@o1b two duplicate // $180,000 accruals__
- @o1c Even with clean approval signatures, // this is evidence the __@o1e=yellow* review failed__
--- @ow2
# Zero errors found: __@ti7 proves nothing about controls__
[left 38]
image watched-count 1:1 w=480
[right]
big Clean substantive tests are not control tests
list plain
- @o2 Extensive tests of inventory find // __@o2b zero misstatements__
- @o2c That __@o2e=yellow* says nothing__ about untested // controls; CR stays at maximum
--- @end2
# Before wrapping up, __@ti5 check every assessment__
list numbers
- @e1 __@e1b Compare evidence__ ;; Does late evidence clash // with planning assumptions?
- @e2 __@e2b Modify NTE__ ;; Change nature, timing, // or extent when needed
- @e3 __@e3b* Final evaluation__ ;; Before audit ends, confirm // assertion RMMs still fit
```

Step four: revise when evidence surprises you. [rv0] [ti1] Your planning assessment is only a starting point. [s1] When Bear and Partners learns billing clerks [s1b] stopped matching invoices in quarter three, [s2] we revise control risk to [s2b] 100% and detection risk to [s2c] 6.25%. [s3] We confirm [s3b] more balances at December 31 and test [s3c] cash collected after year-end. [int] Now watch an interim substantive surprise on Panda's payables. We assessed payables as low risk and tested at [a1] October 31, [a3] planning only analytical procedures for November and December. Instead, interim tests find [ti2] [a1b] $120,000 of unrecorded vendor invoices. [a2] Because that cause may persist through year-end, we add a December 31 search for [a2b] unrecorded liabilities. [trp2] Avoid [ti3] two wrong reactions even though $120,000 is below our $200,000 performance materiality. [m1] Never stick to analytics just because one interim error sits [m1b] under materiality: unexpected misstatements mean your low-risk call may be wrong. [m2] And never [m2b] throw away valid October results to start completely over. [rgt2] Instead, follow three steps for [ti6] an interim surprise: [m3] [m3b] reevaluate RMM, [m4] [m4b] strengthen November and December procedures with a year-end search, [m5] and [m5b] keep valid October evidence while accumulating the $120,000. [ow1] Also remember how substantive results speak to controls: it runs one way only. [o1] Suppose substantive tests catch [o1b] two duplicate $180,000 accruals both approved by the controller; [o1c] that's evidence the [ti4] [o1e] review failed, even if sign-offs looked clean. [ow2] Flip it around: finding [o2] [o2b] zero misstatements in extensive inventory testing [o2c] [ti7] [o2e] proves nothing about untested controls, because only tests of controls prove effectiveness. [end2] Finally, [ti5] before wrapping up, [e1] [e1b] compare all evidence to your assumptions, [e2] [e2b] modify {NTE|N T E} wherever needed, [e3] and confirm in a [e3b] final evaluation that every assertion-level RMM still holds.

## More work, better work, or later work (recap)

```screen
strip off
# Change NTE when the risk goes up
recap
- @r1 :scale: Inverse rule | Higher RMM forces __@z1* lower detection risk__
- @r2 :mail-check: Nature first | __@z2* Better tests__ beat larger weak samples
- @r3 :calendar-clock: Timing | High risk moves work to __@z3* year-end__
- @r4 :layers: Interim rollforward | Gap always needs __@z4* substantive work__
- @r5 :sliders-horizontal: Extent | Bigger samples cut __@z5* sampling risk__
- @r6 :refresh-cw: Surprises | Unexpected errors force __@z6* revising RMM and NTE__
```

So pull all three levers in the right order. [r1] Detection risk moves opposite to RMM: higher risk forces [z1] lower detection risk. [r2] Change nature first, because [z2] better tests beat larger samples of weak ones. [r3] Pull timing toward [z3] year-end whenever risk rises or controls fail. [r4] Whenever you test at interim, cover the remaining period with [z4] substantive procedures, never controls alone. [r5] Expand extent to cut [z5] sampling risk once the test fits the assertion. [r6] And whenever control failures or interim errors surprise you, [z6] revise both your risk assessment and your {NTE|N T E} before wrapping up.

## Where to go next (outro)

When risk rises, better work, later work, and more work keep audit risk right where it belongs. [links] The full chapter is free on cpabear.com, along with practice questions and a simulation. [next] Next, we shift from honest errors to theft inside the company: skimming, ghost employees, and false vendors, and the exact audit test that catches each one. [date] See you there.
