---
number: 5.10
title: Significant risks, // and the step back
subtitle: What a significant risk requires, and the check on what was left out
bear: hub
voice: Rob
spoken: shine
strip: Identify | Controls | Substantive | Stand back
links: Risk Assessment Procedures: the chapter, practice questions, and a simulation
---

## Two checks at opposite ends of the audit (hook)

```screen
# Some risks cross __@ti1 a stricter line__
[left 38]
image clear 1:1 w=480
[right]
big Significant risks
list plain
- @top Risks near the __@top2* top of the scale__ // trigger extra audit rules
- @sp They need __@sp2* specific responses__, // not routine procedures
- @st And before testing starts, you // __@st2* stand back__ on what was left out
--- @two
# __@ti2 Two halves__ of one safety net
buckets h=190
- @h1 ![clear] __@h1b* Significant risks__
  - @h1c What puts a risk at the top
  - @h1d Three mandatory extra rules
- @h2 ![telescope] __@h2b* The stand-back__
  - @h2c Re-check material items left // off the significant list
--- @terms
# Do not mix up __@ti3=yellow three terms__
table tight Term | What it means
- @t1 __@t1b* Significant account__ | Has at least one __@t1c relevant assertion__
- @t2 __@t2b* Significant risk__ | Near the upper end of __@t2c inherent risk__, // or required by rule
- @t3 __@t3b* Stand-back item__ | __@t3c Material__, yet left off the significant list
```

Not every risk in an audit gets the same treatment. [top] Some risks sit so [ti1] high on the scale that they cross into [top2] significant risks, triggering strict extra rules. [sp] They demand [sp2] specific audit responses, never generic work. [st] And right after you build your list of significant accounts, you take a [st2] step back to inspect every material balance you left off it. [two] Those are [ti2] the two halves of one safety net: [h1] [h1b] significant risks [h1c] at the top [h1d] with three extra rules, [h2] and [h2b] the stand-back [h2c] guarding against anything overlooked. [terms] Before we start, keep [ti3] three look-alike terms straight. [t1] A [t1b] significant account has at least one [t1c] relevant assertion. [t2] A [t2b] significant risk is a narrower group near the upper end of [t2c] inherent risk, or named by rule. [t3] And a [t3b] stand-back item is [t3c] material, yet left off your significant account list. [title] In this video, we'll [qualify] see what makes a risk significant, [trap] avoid the size and controls traps, [controls] cover the control rules for significant risks, [substantive] compare nonissuer and issuer substantive rules, and [standback] work a full stand-back check from start to finish.

## What makes a risk significant? (qualify)

```screen
strip 1
# Meet __@ti1 Polar Software Corp.__
[left 38]
image servers 1:1 w=480
[right]
big Polar Software Corp.
list plain
- @biz Sells __@biz2 enterprise software__ // and multi-element contracts
- @non Nonissuer audited under // __@gaas* AICPA GAAS__
- @mat Year 2 materiality: __@mat2 $1,000,000__ // (plus __@pc1 PCAOB__ comparison)
--- @spec
# Way 1: an RMM near the top of __@ti2 inherent risk__
svg h=380
<bar x="0" y="196" width="960" height="44" class="gray" /><bar x="978" y="196" width="602" height="44" class="green" data-at="up" data-fx="sweep" />
<text class="ax" x="0" y="366">Lower inherent risk (IR)</text><text class="ax" x="1580" y="366" text-anchor="end">Higher inherent risk (IR)</text>
<g data-at="lo"><picture name="insurance" x="160" y="182" width="190" height="172" /><text x="160" y="298" text-anchor="middle">Routine payables</text></g>
<g data-at="hi1"><picture name="ai-schedule-magnifier" x="1115" y="182" width="190" height="172" /><text x="1115" y="298" text-anchor="middle" hl="hi1b">AI credit model</text></g>
<g data-at="hi2"><picture name="vague" x="1445" y="182" width="190" height="172" /><text x="1445" y="298" text-anchor="middle" hl="hi2b">Level 3 valuation</text></g>
--- @ai
# How __@ti5 IT and AI__ push inherent risk up
[left 38]
image ai-schedule-magnifier 4:3 w=480
[right]
big Polar Software Corp.'s automated models
list plain
- @a1 Automated revenue engine and // __@a1b AI credit-loss model__
- @a2 Flawed data or opaque logic raises // __@a2b* complexity, subjectivity, bias__
- @a3 One bad rule creates __@a3b* systematic error__ // across thousands of deals
--- @frd
# Way 2: __@ti3 fraud risks__ are always significant
buckets h=190
- @r1 ![covered-eyes] __@r1b* Management override__
  - @r1c Present in __@r1d every audit__
- @r2 ![register] __@r2b* Revenue recognition__
  - @r2c The __@r2d presumed fraud risk__
text @fbo Always significant under both __@fbo1 AICPA__ and __@fbo2 PCAOB__ rules
--- @relp
# And __@ti6 unusual related party deals__
[left 38]
image related-party-hidden-string 1:1 w=480
[right]
big Significant related party transactions
list plain
- @rp1 Deals __@rp1b* outside the normal // course of business__
- @rp2 Always treated as a __@rp2b* significant risk__ // under AICPA standards
--- @both
# __@ti4 AICPA vs PCAOB__ definitions
buckets h=190
- @b1 ![plan] __@b1b* AICPA (nonissuer)__
  - @b1c Close to upper end of the // inherent risk spectrum
  - @b1d Plus fraud and unusual related parties
- @b2 ![clear] __@b2b* PCAOB (issuer)__
  - @b2c Any RMM needing __@b2d* special // audit consideration__
  - @b2e Every __@b2f* fraud risk__ is significant
```

Step one: identify which risks are significant. Meet [ti1] Polar Software Corp. [biz] It sells [biz2] enterprise software under multi-element contracts. [non] Bear and Partners audits it as a nonissuer under [gaas] AICPA Generally Accepted Auditing Standards, or GAAS, [mat] with Year 2 materiality of [mat2] $1,000,000. We'll also compare [pc1] PCAOB issuer rules at every key turn. [spec] There are two ways a risk of material misstatement, or RMM, becomes a significant risk. First, on the [ti2] inherent risk spectrum, [lo] routine payables sit low, [up] while risks close to the upper end are significant, [hi1] like Polar's [hi1b] AI credit-loss model [hi2] and [hi2b] Level 3 investment valuation. [ai] Notice how [ti5] IT and AI can push several inherent risk factors up at once. [a1] Polar relies on an automated revenue engine and an [a1b] AI credit-loss model. [a2] Flawed training data, opaque assumptions, or misconfigured pricing rules elevate [a2b] complexity, subjectivity, and management bias, [a3] driving [a3b] systematic error across thousands of transactions at once. [frd] Second, [ti3] fraud risks are always significant by rule, wherever they fall on the spectrum. [r1] [r1b] Management override of controls is [r1c] present in [r1d] every audit. [r2] [r2b] Revenue recognition carries [r2c] a [r2d] presumed fraud risk. [fbo] Both are always significant under [fbo1] AICPA and [fbo2] PCAOB rules. [relp] Under AICPA rules, add [ti6] unusual related party deals: [rp1] significant transactions [rp1b] outside the normal course of business [rp2] are always treated as a [rp2b] significant risk. [both] Compare the [ti4] AICPA and PCAOB definitions. [b1] [b1b] The AICPA uses [b1c] the upper end of the inherent risk spectrum, [b1d] plus fraud and unusual related parties. [b2] [b2b] The PCAOB defines it more briefly as an RMM needing [b2c] [b2d] special audit consideration, [b2e] and treats every [b2f] fraud risk as significant too.

## Size and controls do not decide it (trap)

```screen
# __@ti1=yellow Size alone__ never makes a risk significant
table tight Large routine accounts | Significant risk?
- @s1 $8 million routine accounts payable | __@s1b=yellow No__: routine, low risk
- @s2 $10 million outsourced payroll | __@s2b=yellow No__: high volume, low risk
- @s3 $4 million straight-line depreciation | __@s3b=yellow No__: simple calculation
--- @ovr
# What __@ti5 DOES__ make a risk significant by rule
[left 38]
image covered-eyes 1:1 w=480
[right]
big Management override of controls
list plain
- @s4 Journal entries and estimates can // be __@s4b* overridden at the top__
- @s4c Always a __@s4d* significant risk__, // whatever its account size
--- @docb
# One big deal right before __@ti4 year-end__
[left 57]
doc Enterprise license ;; Polar Software Corp., December 30
- @db1 Deal type | Bill-and-hold software license
- @db2 Contract value | ((@db2b $5,000,000))
- @db3 Cutoff likelihood | Fairly unlikely, standard buyer
[right]
note @db4 Five times materiality ;; One error would be // __@db4b* very large__
--- @mag
# Low likelihood can still be __@ti2 near the top__
stack max=5 Single bill-and-hold license
- @m1 green 5 __@m1b* $5 million__
stack max=5 Overall materiality
- @m2 gray 1 $1 million
text @both Weigh __@bo1* likelihood__ and __@bo2* magnitude__ together
--- @ctr
# Strong controls __@ti3=yellow do not remove__ a significant risk
fork
- @c1 Is inherent risk near the // upper end before controls? ;; $5M bill-and-hold contract | @c1+0.9 No > Not significant by spectrum
- @c2 (no) Can a strong control review // pull inherent risk down? | @c3 No > __@c3b=yellow* Inherent risk ignores controls__
- (end) Reduced to low risk
```

Watch three classic exam traps when spotting significant risks. First, [ti1] size alone never makes a risk significant. [s1] Polar's $8 million routine accounts payable? [s1b] No, inherent risk is low. [s2] $10 million of payroll run by an outside service? [s2b] No, routine processing. [s3] $4 million of straight-line equipment depreciation? [s3b] No, simple math with little judgment. [ovr] Now contrast what [ti5] does qualify by rule: [s4] management override of controls, where journal entries or estimates can be [s4b] overridden at the top. [s4c] That is always a [s4d] significant risk, whatever the account size. [docb] Second, check a big deal right before [ti4] year-end. [db1] Polar signed one bill-and-hold software license on December 30 [db2] worth [db2b] $5 million. [db3] A cutoff mistake is fairly unlikely, [db4] yet it would be [db4b] very large. [mag] Compare that [m1] [m1b] $5 million deal against [m2] our $1 million materiality. [both] Because inherent risk weighs [bo1] likelihood and [bo2] magnitude together, a fairly unlikely mistake that would be huge can still sit [ti2] near the top as a significant risk. [ctr] Third, [ti3] strong controls never hide a significant risk. [c1] You place that $5 million license on the spectrum before considering controls. [c2] Can a sharp CFO review pull inherent risk down? [c3] No. [c3b] Inherent risk ignores controls, and nonissuer rules assess control risk separately.

## What a significant risk demands from controls (controls)

```screen
strip 2
strip done 1 @ct0 Spectrum + fraud rules
# Rule 1: check __@ti1 design AND implementation__
[left 38]
image plan 1:1 w=480
[right]
big Required for EVERY significant risk
list plain
- @d1 __@d1b* Design__: can the control // prevent or catch the error?
- @d2 __@d2b* Implementation__: is it // actually in place?
--- @subo
# Even without __@ti6 relying on controls__
[left 38]
image checklist 1:1 w=460
[right]
list
- (v@d3) @d3 Check design and implementation // for __@d3b* every significant risk__
- (v@d4) @d4 Even when taking a // __@d4b* substantive-only__ approach
- (x@d5) @d5 Never skip implementation and // check __@d5b=yellow design alone__
--- @op
# Separate __@ti2 three control questions__
table tight Question | Required for significant risk?
- @o1 Evaluate __@o1b design__ | ((@o1c Always))
- @o2 Evaluate __@o2b implementation__ | ((@o2c Always))
- @o3 Test __@o3b operating effectiveness__ | Only if __@o3c* relying on controls__
--- @itex
# One exception: __@ti5 highly automated IT__
[left 38]
image servers 1:1 w=480
[right]
big When paper trails disappear
list plain
- @it1 Routine billing runs __@it1b solely // in electronic form__
- @it2 Substantive procedures alone // are __@it2b=yellow* not sufficient__
- @it3 Must test __@it3b* automated controls__ // and IT general controls
--- @cur
# Rule 2: relying on controls? Test __@ti3* this year__
[left 36]
image calendar 1:1 w=440
[right]
timeline 0..12
- @y1 2 w=240 Year 1 ;; Tested then
- @y2 6 w=240 Year 2 ;; __@y2b* Must test now__
- @y3 10 w=240 Year 3 ;; Test again
text @rot Normal controls can rotate; // __@rot2=yellow* significant-risk controls cannot__
--- @dec
# Decide your __@ti4 control path__
stairs
- @q1 Did you check design // and implementation? | @q1+0.9 No > Required for every significant risk
- @q2 Do you plan to rely // on those controls? | @q2+0.9 No > Control risk stays at max
- @q3 (end) Test controls in the // __@q3b* current period__
```

Step two: once a risk is significant, three extra rules kick in. The first two govern controls. [ct0] [d1] Rule one: for every significant risk, you must evaluate both the [ti1] [d1b] design of related controls, meaning whether they can prevent or detect the mistake, [d2] and their [d2b] implementation, meaning whether Polar actually uses them. [subo] Notice that holds even without [ti6] relying on controls: [d3] check both design and implementation for [d3b] every significant risk, [d4] even on a [d4b] substantive-only audit, [d5] and never check [d5b] design alone. [op] Keep [ti2] three control questions separate on the exam. [o1] Evaluating [o1b] design? [o1c] Always required. [o2] Evaluating [o2b] implementation? [o2c] Always required. [o3] Testing [o3b] operating effectiveness throughout the year? Only if you plan to [o3c] rely on those controls. [itex] Remember one critical exception for [ti5] highly automated IT. [it1] When routine billing runs [it1b] solely in electronic form with no paper audit trail, [it2] substantive procedures alone are [it2b] not sufficient. [it3] You must test the [it3b] automated controls and supporting IT general controls. [cur] Now rule two: if you rely on controls over a significant risk, you must test them in [ti3] the current period. [y1] Last year's clean test in Year 1 doesn't carry over. [y2] You [y2b] must test in Year 2, [y3] and again in Year 3. [rot] Normal unchanged controls can rotate across audits, [rot2] significant-risk controls never can. [dec] Follow [ti4] the control path: [q1] always check design and implementation, [q2] then ask if you'll rely on those controls. If not, control risk stays at the maximum. [q3] If yes, test them in the [q3b] current period.

## Substantive rules: AICPA vs PCAOB (substantive)

```screen
strip 3
strip done 2 @sb0 D&I + current year
# Rule 3: substantive work __@ti1 aimed at that risk__
[left 38]
image magnifier 1:1 w=480
[right]
big Specific substantive responses
list plain
- @sp1 Must respond __@sp1b* specifically__ // to each significant risk
- @sp2 General account checks // are __@sp2b=yellow not enough__
- @sp3 Example: inspect written // __@sp3b bill-and-hold requests__
--- @mat1
# Substantive only: __@ti2 both require tests of details__
table Strategy: substantive procedures only | Tests of details required?
- @k1 __@k1b AICPA__ (nonissuer) | ((@a1 Yes))
- @k1c __@k1d PCAOB__ (issuer) | ((@p1 Yes))
text @ana Substantive analytical procedures alone // are __@ana2=yellow* never enough__
--- @mat2
# Relying on controls: __@ti5 AICPA vs PCAOB split__
table Strategy: controls tested & effective | Tests of details required?
- @k2 __@k2b AICPA__ (nonissuer) | __@a2=yellow* Not always__
- @k2c __@k2d PCAOB__ (issuer) | ((@p2 Yes))
text @key PCAOB requires __@key2* tests of details__ for every significant risk
--- @noni
# Nonissuer example: __@ti3 substantive only__
doc Level 3 valuation ;; Polar Software Corp. (nonissuer)
- @n1 Risk & strategy | Significant risk; no reliance on controls
- @n3 Analytical procedures alone | __@n3b=yellow* Fails AICPA rules__
- @n4 Tests of details | __@n4b* Required__ (alone or with analytics)
text @n5 Inspect contracts, test valuation inputs, and verify fair value directly
--- @issu
# Issuer example: __@ti4 controls work, details still required__
[left 38]
image warehouse 1:1 w=480
[right]
big Public issuer under PCAOB rules
list plain
- @i1 Significant risk: inventory held // at __@i1b third-party warehouses__
- @i2 Controls tested and __@i2b effective__
- @i3 PCAOB still requires __@i3b* tests of details__ // (confirmations or count observation)
```

Step three: the substantive response. [sb0] [sp1] Rule three requires substantive procedures that respond [ti1] [sp1b] specifically to each significant risk. [sp2] Broad, routine account checks [sp2b] are not enough. [sp3] For Polar's $5 million bill-and-hold sale, that means inspecting the customer's [sp3b] written request, checking the goods set aside, and confirming terms directly. [mat1] Now check when tests of details are required. If your response is substantive procedures only, with no control reliance, [ti2] both rulebooks require tests of details: [k1] [k1b] AICPA says [a1] yes, [k1c] and [k1d] PCAOB says [p1] yes. [ana] Substantive analytical procedures alone are [ana2] never enough. [mat2] Now watch the [ti5] AICPA versus PCAOB split when you test controls and find them effective. [k2] Under [k2b] AICPA rules for a nonissuer, tests of details are [a2] not always required, leaving room to pair strong analytics with effective controls. [k2c] Under [k2d] PCAOB rules for an issuer, the answer is still [p2] yes. [key] The PCAOB requires [key2] tests of details for every significant risk, even when controls work. [noni] Check both cases. [n1] At Polar, a nonissuer, [ti3] Level 3 valuation is a significant risk with substantive-only testing. [n3] Analytics alone [n3b] fail AICPA rules; [n4] tests of details are [n4b] required, [n5] like checking valuation inputs directly. [issu] Now suppose an [ti4] issuer under PCAOB rules has a significant risk in inventory at [i1] [i1b] third-party warehouses. [i2] Even if controls test [i2b] effective, [i3] PCAOB standards still mandate [i3b] tests of details, such as warehouse confirmations or observing counts.

## The stand-back check on what was left out (standback)

```screen
strip 4
strip done 3 @st0 Specific + details
# AICPA: which items get __@ti1 the stand-back check__?
stairs
- @q1 Is the account, class, or // disclosure material? | @q1+0.9 No > No second look
- @q2 Was it left off the // significant list? | @q2+0.9 No > Already gets substantive tests
- @q3 (end) __@q3b* Stand back__: is leaving // it off still right?
--- @why
# Why the stand-back __@ti2 has real teeth__
buckets h=190
- @w1 ![magnifier] __@w1b* On the significant list__
  - @w1c Substantive work __@w1d* required__ // for each relevant assertion
  - @w1e Even if assessed RMM is low
- @w2 ![telescope] __@w2b* Left off the list__
  - @w2c __@w2d=yellow No mandatory__ substantive work
  - @w2e So double-check that it belongs off
--- @case
# Stand back at __@ti3 Polar Software Corp.__
[left 57]
doc Material balances left off initial list ;; Materiality: $1,000,000
- @c1 Prepaid insurance (annual policy) | ((@c1b $1,200,000))
- @c2 Customer deposits (routine) | ((@c2b $1,300,000))
[right]
note @c3 Both exceed materiality ;; Both must be // __@c3b* evaluated again__ under // AICPA stand-back rules
--- @ins1
# Item 1: prepaid insurance __@ti4 stays off__
[left 38]
image insurance 1:1 w=480
[right]
big Prepaid insurance: $1,200,000
list plain
- @u1 One single annual policy; // __@u1b no new risk factors__
- @u1d Stand-back confirms it // __@u1e* stays off__ the significant list
--- @dep1
# Item 2: customer deposits __@ti6 move onto the list__
[left 38]
image system-setup 1:1 w=480
[right]
big Customer deposits: $1,300,000
list plain
- @u2c IT reports a __@u2d=yellow* new billing system__ // in October (the change factor)
- @u2e Reasonable chance of __@u2g completeness // or cutoff__ misstatement
- @u2f __@u2h* Added to significant list__: // substantive work required
--- @final
# Final trap: __@ti5 low-risk vs non-significant__
table tight Account at Polar Software Corp. | Skip substantive tests?
- @f1 Receivables (relevant assertion, // __@f1b low RMM__) | __@f1c=yellow* No__: it is a significant account
- @f2 Prepaid insurance (material, // __@f2b stand-back confirmed not significant__) | __@f2c* Not required__, though // auditor may still check it
```

Step four: take the stand-back check. [st0] Once you list your significant accounts, classes, and disclosures, [ti1] AICPA standards tell you to pause and look at what you left out. [q1] Is an item material? If not, no second look. [q2] Was it left off the significant list? If it's already on the list, it already gets substantive work. [q3] If it's material and left off, you [q3b] stand back and evaluate whether leaving it off is still appropriate. [why] Here is why that check [ti2] has real teeth. [w1] For every account [w1b] on the significant list, substantive procedures are [w1c] [w1d] required for every relevant assertion, [w1e] however low RMM looks. [w2] A material item [w2b] left off the list has [w2c] [w2d] no automatic substantive requirement, [w2e] so you must be sure you didn't miss a risk. [case] Run the stand-back at [ti3] Polar, where materiality is $1 million. Two material balances were left off the initial list: [c1] prepaid insurance at [c1b] $1.2 million for one annual policy, [c2] and customer deposits at [c2b] $1.3 million, historically routine. [c3] Because both exceed materiality, we [c3b] evaluate both again. [ins1] Check prepaid insurance first: it [ti4] stays off. [u1] It covers one annual policy with [u1b] no new risk factors, [u1d] so the stand-back confirms it [u1e] stays off the significant list. [dep1] Customer deposits are different: they [ti6] move onto the list. [u2c] Inquiries of IT staff reveal deposits moved to a [u2d] new billing system in October, raising the change factor. [u2e] That creates a reasonable possibility of a material [u2g] completeness or cutoff error, [u2f] so deposits are [u2h] added to the significant list and get substantive work. [final] Nail [ti5] this final exam trap. [f1] Can you skip substantive tests on receivables with [f1b] low RMM? [f1c] No, it has a relevant assertion, so it's a significant account. [f2] Can you skip mandatory substantive tests on prepaid insurance when [f2b] the stand-back confirms it isn't significant? [f2c] Yes, though you may still choose to do brief work.

## Significant risks and the step back (recap)

```screen
strip off
# Significant risks, and the step back
recap
- @r1 :triangle-alert: Significant risk | Near top of __@z1* inherent risk__, plus fraud
- @r2 :shield-check: Control D and I | Always check __@z2* design and implementation__
- @r3 :calendar-check: Control reliance | Test significant-risk controls __@z3* this period__
- @r4 :search-check: Substantive work | __@z4* Specific tests__; details always under __@z4b* PCAOB__
- @r5 :eye: Stand-back check | Re-check __@z5* material items__ left off the list
- @r6 :layers: Significant account | Always gets __@z6* substantive work__, even at low RMM
```

So keep these six rules locked in. [r1] A significant risk sits near the top of [z1] inherent risk before controls, and always includes fraud risks and unusual related party deals. [r2] Always evaluate [z2] design and implementation of controls over every significant risk. [r3] If you rely on those controls, test them in [z3] the current period. [r4] Perform [z4] specific substantive procedures, including tests of details when substantive-only for a nonissuer, and every time under [z4b] PCAOB rules. [r5] Stand back and re-check every [z5] material item left off your significant list. [r6] And remember: every significant account gets [z6] substantive work, even when RMM is low.

## Where to go next (outro)

Knowing which risks demand special care and double-checking what you left out keeps the audit focused on what matters most. [links] The full chapter is free on cpabear.com, along with practice questions and a simulation. [next] In the next video, we turn higher risk into lower detection risk, and see when to change the nature, timing, or extent of your tests. [date] See you there.
