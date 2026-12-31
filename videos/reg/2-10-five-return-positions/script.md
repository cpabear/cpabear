---
number: 2.10
title: Five return positions
subtitle: Take it, disclose it, or drop it, and who pays a penalty
bear: checklist
voice: Rob
spoken: shine
links: Federal Tax Procedures: the chapter, practice questions, and a simulation
---

## Five calls on one return (hook)

```screen
# Five uncertain positions land on __@ti1 one CPA's desk__
[left 46]
image client-visit 16:9 w=620 | @ow Owen | @cl Clara
[right]
big @one For each one, Clara has __@one2* two questions__
list plain
- @q1 __@q1b* Take it__, __@q1c* disclose it__, or __@q1d* drop it__?
- @q2 If the IRS says no, __@q2b* who pays a penalty__?
--- @set
# The return on the table: __@ti2 Grizzly Inc.__
[left 38]
image checklist 1:1 w=460
[right]
table Grizzly Inc. (2026 C corp) | Amount
- @s1 Correct tax (baseline) | __@s1b $200,000__
- @s2 Substantial understatement line | __@s2b* $20,000__ (10%)
- @s3 Clara's return fee | __@s3b $6,000__
--- @five
# __@ti3 Five positions__ to sort out loud
cards h=165
- @f1 ![repair-vs-roof-upgrade] __@f1b 1. Roof patch__ ;; About 45%
- @f2 ![law-books] __@f2b 2. Tax credit__ ;; Fights a reg, 25%
- @f3 ![lost-records] __@f3b 3. Travel__ ;; No records
- @f4 ![fake-receipt] __@f4b 4. Yacht trip__ ;; Below 10%
- @f5 ![tax-shelter] __@f5b 5. Tax shelter__ ;; Listed, 45%
```

Every tax season, gray-area items land on [ti1] one CPA's desk. [ow] Owen owns Grizzly, a C corporation, and [cl] Clara is his CPA. [one] For every uncertain item on the return, Clara has to answer [one2] two key questions: [q1] should they [q1b] take it quietly, [q1c] disclose it, or [q1d] drop it? [q2] And if the IRS disagrees later, [q2b] who pays a penalty, and how much? [set] Lock in the setup numbers for [ti2] Grizzly's 2026 return. [s1] Assume Grizzly's correct tax is [s1b] $200,000. [s2] At 10%, its substantial understatement line is [s2b] $20,000. [s3] Clara's fee for preparing the return is [s3b] $6,000. [five] Owen brings [ti3] five positions to her desk: [f1] [f1b] a roof patch, [f2] [f2b] a credit that fights a regulation, [f3] [f3b] travel with no receipts, [f4] [f4b] a personal yacht trip, [f5] and [f5b] a listed tax shelter. [title] In this video, we'll review [rules] the rules for both sides, work through [pos1 pos2 pos3 pos4 pos5] all five positions, and close with [cause] reasonable cause and the final tally.

## The rules for taxpayer and preparer (rules)

```screen
# Four confidence levels, __@ti1 from weak to strong__
svg h=420
<trail y="255" stops="l1 170, l2 570, l3 980, l4 1400" />
<g data-at="l1"><picture name="shrug" x="170" y="205" width="210" height="190" /><text x="170" y="335" text-anchor="middle" hl="l1w">Not frivolous</text><text class="ax" x="170" y="385" text-anchor="middle">Over 5-10%</text></g>
<g data-at="l2"><picture name="form" x="570" y="205" width="210" height="190" /><text x="570" y="335" text-anchor="middle" hl="l2w">Reasonable basis</text><text class="ax" x="570" y="385" text-anchor="middle">About 20%</text></g>
<g data-at="l3"><picture name="law-scale" x="980" y="205" width="210" height="190" /><text x="980" y="335" text-anchor="middle" hl="l3w">Substantial authority</text><text class="ax" x="980" y="385" text-anchor="middle">About 40%</text></g>
<g data-at="l4"><picture name="shield" x="1400" y="205" width="210" height="190" /><text x="1400" y="335" text-anchor="middle" hl="l4w">More likely than not</text><text class="ax" x="1400" y="385" text-anchor="middle">Over 50%</text></g>
small Percentages are rules of thumb to compare standards; they do not appear in the regulations.
--- @both
# Who is protected at __@ti2 each standard__?
table Standard | Taxpayer (20% accuracy) | Preparer (unreasonable)
- @b1 __@b1b Reasonable basis__ | Safe if __@b1c* disclosed__ | Safe if __@b1d* disclosed__
- @b2 __@b2b Substantial authority__ | Safe __@b2c* without form__ | Safe __@b2d* without form__
- @b3 __@b3b More likely than not__ | Corp shelter __@b3c* defense__ | __@b3d* Required__ for shelters
--- @sub
# Two ways Grizzly Inc. triggers the __@ti3 20% accuracy penalty__
buckets h=190
- @u1 ![magnifier] __@u1b Negligence__
  - @u2 Careless error or __@u2b* missing records__
  - @u3 Applies with __@u3b=yellow* no dollar floor__
- @u4 ![shield] __@u4b Substantial understatement__
  - @u5 C corp: lesser of $10M, or // greater of $10,000 or __@u5b 10%__
  - @u6 Here: __@u6b* $20,000__ threshold
--- @ind
# Watch the __@ti4 individual vs C corp__ line
table Taxpayer | Substantial understatement line
- @i1 C corporation | Lesser of $10M, or greater of __@i1b $10,000 or 10%__
- @i2 Individual (standard) | Greater of __@i2b $5,000 or 10%__ of correct tax
- @i3 Individual with __@i3b QBI__ | Greater of __@i3c* $5,000 or 5%__ of correct tax
--- @fee
# What Clara risks on a __@ti5 $6,000 fee__
columns h=340 $
- @p1 gray Unreasonable // (50% vs $1,000) | ((@p1b 3000))
- @p2 green Willful or reckless // (75% vs $5,000) | ((@p2b 5000))
list plain
- @p3 Unreasonable: greater of $1,000 or 50%, so __@p3b $3,000__
- @p4 Willful or reckless: greater of $5,000 or 75% ($4,500), so __@p4b* $5,000 floor wins__
```

First, map out [ti1] the four confidence levels. [l1] [l1w] Not frivolous, over 5% to 10%, is just the floor. [l2] [l2w] Reasonable basis sits around 20%. [l3] [l3w] Substantial authority sits around 40%. [l4] And [l4w] more likely than not means better than 50%. [both] See who is protected at [ti2] each rung. [b1] [b1b] Reasonable basis protects [b1c] the taxpayer and [b1d] the preparer if disclosed on an ordinary item. [b2] [b2b] Substantial authority protects [b2c] both [b2d] without disclosure. [b3] [b3b] More likely than not is [b3d] required for a preparer on tax shelters, and enters a corporation's shelter [b3c] reasonable cause defense. [sub] Watch both paths to Grizzly's [ti3] 20% accuracy penalty. [u1] [u1b] Negligence covers careless mistakes or [u2] [u2b] missing records, [u3] with [u3b] no dollar floor. [u4] [u4b] Substantial understatement uses a threshold: [u5] for a C corp, the lesser of $10 million or the greater of $10,000 or [u5b] 10%, [u6] which is [u6b] $20,000 here. [ind] Know the [ti4] individual line on the exam, too. [i1] While a C corp uses [i1b] $10,000 or 10%, [i2] an individual uses the greater of [i2b] $5,000 or 10%, [i3] and an individual claiming the [i3b] QBI deduction drops to [i3c] $5,000 or 5%. [fee] Keep Clara's penalties handy on her [ti5] $6,000 fee. [p1] For an unreasonable position, [p3] she pays the greater of $1,000 or 50%, [p1b] [p3b] $3,000. [p2] For willful or reckless conduct, [p4] 75% is $4,500, so the [p2b] [p4b] $5,000 floor wins.

## Position 1: strong support, no form (pos1)

```screen
# Position 1: __@ti1 $100,000 roof patch__ ($21,000 tax)
[left 44]
image repair-vs-roof-upgrade 16:9 w=600
[right]
big @a1 Deduct now as a repair, // or __@a1b capitalize__?
list plain
- @a2 Saves __@a2b $21,000__ of corporate tax (21%)
- @a3 Over Grizzly Inc.'s __@a3b $20,000__ threshold
--- @w1
# Clara weighs __@ti2 primary authorities only__
buckets h=190
- @b1 ![law-scale] __@b1b Counts as authority__
  - @b2 Favorable __@b2b revenue ruling__ // and two court cases
  - @b3 One unfavorable Tax Court // __@b3b memorandum opinion__
- @b4 ![notes] __@b4b=yellow Does not count__
  - @b5 Tax __@b5b treatise__
  - @b6 Tax counsel's __@b6b opinion letter__
--- @bar
# Under 50%, yet __@ti3* still strong enough__
columns h=300 max=60
- @m1 gray Substantial // authority | ((@m1b 40%))
- @m2 green Roof patch // (primary law) | ((@m2b 45%))
- @m3 gray More likely // than not | ((@m3b 50%))
text @m4 Ordinary items clear the bar at __@m4b* ~40%__, not over 50%
--- @v1
# Verdict 1: __@ti4* take it quietly__
table If the IRS later disallows the $21,000 | Penalty
- @c1 Decision on return | __@c1b* Take it; no Form 8275 needed__
- @c2 Grizzly Inc.'s accuracy penalty | __@c2b* $0__ (removed by substantial authority)
- @c3 Clara's preparer penalty | __@c3b* $0__ (met undisclosed standard)
text @c4 Grizzly Inc. still owes the $21,000 tax and __@c4b interest__ if it loses
```

Position 1: Grizzly spent [ti1] $100,000 patching its warehouse roof and wants to deduct it now. [a1] Repair, or [a1b] capitalize it? [a2] At 21%, deducting it saves [a2b] $21,000 of tax, [a3] over Grizzly's [a3b] $20,000 understatement line. [w1] Substantial authority is an objective test weighing [ti2] primary authorities only. [b1] [b1b] On the scale: [b2] a favorable [b2b] revenue ruling and two court cases against [b3] one unfavorable Tax Court [b3b] memorandum opinion. [b4] [b4b] Left off the scale: [b5] a [b5b] treatise [b6] and an outside lawyer's [b6b] opinion letter, since secondary sources and opinions never count. [bar] Clara pegs the primary law at 45%. Under 50%, that's [ti3] still strong enough. [m1] Substantial authority sits around [m1b] 40%. [m2] At [m2b] 45%, the roof patch clears it [m3] without needing [m3b] 50%: [m4] ordinary items clear the undisclosed bar at [m4b] ~40%. [v1] Verdict 1: [ti4] take it quietly. [c1] [c1b] No Form 8275 is needed. [c2] Even if disallowed, substantial authority wipes out the understatement penalty, leaving Grizzly at [c2b] zero [c3] and Clara at [c3b] zero. [c4] Grizzly only risks the $21,000 tax and [c4b] interest.

## Position 2: fighting a regulation (pos2)

```screen
# Position 2: a __@ti1 $25,000 tax credit__ against a regulation
[left 38]
image law-books 1:1 w=480
[right]
big @a1 A final Treasury regulation // __@a1b=yellow disallows__ the credit
list plain
- @a2 Reading of the Code gives about __@a2b 25% odds__
- @a3 __@a3b* Reasonable basis__, but below substantial authority
--- @f2
# Going against a regulation takes __@ti2* Form 8275-R__
[left 46]
doc Form 8275-R ;; Regulation Disclosure
- @d1 Taxpayer | Grizzly Inc.
- @d2 Credit | $25,000
- @d3 Against | __@d3b* A regulation__
[right]
big @d4 Plain Form 8275 // __@d4b=yellow is not enough__
list plain
- @d5 A position contrary to a regulation // requires __@d5b* Form 8275-R__
--- @pick
# Pick the right __@ti3 disclosure form__
buckets h=190
- @k1 ![form] __@k1b Form 8275__
  - @k2 Unclear statute or __@k2b case law__
  - @k3 Not contrary to a regulation
- @k4 ![law-books] __@k4b* Form 8275-R__
  - @k5 Directly challenges a // __@k5b* Treasury regulation__
  - @k6 Needed here for Grizzly Inc.'s credit
--- @v2
# Verdict 2: __@ti4* disclose on Form 8275-R__
table If the IRS disallows the $25,000 credit | Grizzly Inc. | Clara
- @t1 With Form 8275-R | __@t1a* $0__ | __@t1b* $0__
- @t2 Without disclosure | __@t2a=yellow $5,000__ (20%) | __@t2b=yellow $3,000__ (50%)
text @t3 Proper disclosure lowers both sides to __@t3b* reasonable basis__
```

Position 2: Owen wants to claim [ti1] a $25,000 tax credit on the return. [a1] A final Treasury regulation [a1b] disallows it, [a2] yet a plausible reading of the Code gives about [a2b] 25% odds in court. [a3] That clears [a3b] reasonable basis, around 20%, but sits well below substantial authority. [f2] Can Clara attach plain Form 8275? [d4] [d4b] No. [d1] [d2] Because the credit goes straight against [d3] [d3b] a Treasury regulation, [d5] Clara must attach [ti2] [d5b] Form 8275-R. [pick] Keep the two [ti3] disclosure forms separate. [k1] [k1b] Form 8275 handles unclear statutes or [k2] [k2b] case law, [k3] where no regulation says no. [k4] [k4b] Form 8275-R is exclusively for challenging [k5] [k5b] a Treasury regulation, [k6] just like Owen's credit. [v2] Verdict 2: take it and [ti4] disclose on Form 8275-R. [t1] Disclosed properly, even if the IRS wins later, Grizzly owes [t1a] zero penalty and Clara owes [t1b] zero. [t2] Skip the form, and $25,000 crosses $20,000: Grizzly pays 20%, [t2a] $5,000, and Clara pays [t2b] $3,000. [t3] Proper disclosure drops both sides to [t3b] reasonable basis.

## Position 3: no records, no shield (pos3)

```screen
# Position 3: __@ti1 $50,000 of executive travel__
[left 38]
image lost-records 1:1 w=480 | @ow Owen
[right]
big @a1 Tax savings: __@a1b $10,500__ (21%)
list plain
- @a2 Zero receipts, and __@a2b=yellow no log of business purpose__
- @a3 Owen asks: "Can we just __@a3b attach Form 8275__?"
--- @sh3
# Two shields that __@ti2=yellow* fail without records__
buckets h=190
- @s1 ![receipts] __@s1b Form 8275 fails__
  - @s2 Travel needs __@s2b amount, time, place, purpose__
  - @s3 Disclosure __@s3b=yellow* never cures__ missing records
- @s4 ![gavel] __@s4b Cohan rule fails__
  - @s5 Normally lets courts estimate expenses
  - @s6 __@s6b=yellow Barred__ for travel, gifts, and listed property
--- @neg
# Below $20,000, yet __@ti3=yellow still penalized__
[left 38]
image magnifier 1:1 w=460
[right]
big @n1 $10,500 is under the __@n1b $20,000__ // substantial understatement line
list plain
- @n2 Missing records trigger __@n2b=yellow* negligence__ directly
- @n3 The 20% negligence penalty has __@n3b=yellow* no dollar floor__
--- @v3
# Verdict 3: __@ti4=yellow* drop it__
table If claimed anyway and disallowed | Penalty
- @c1 Decision on return | __@c1b=yellow* Drop it__ (cannot substantiate)
- @c2 Grizzly Inc. (20% negligence) | __@c2b=yellow $2,100__ (20% × $10,500)
- @c3 Clara (unreasonable position) | __@c3b=yellow $3,000__ (50% of $6,000 fee)
```

Position 3: [ow] Owen wants to deduct [ti1] $50,000 of executive travel expenses, [a1] cutting tax by [a1b] $10,500. [a2] The catch: Grizzly kept [a2b] zero lodging receipts and no log of who met whom or why. [a3] Owen asks Clara to simply [a3b] attach Form 8275. [sh3] Both shields [ti2] fail without records. [s1] [s1b] Form 8275 fails because [s2] travel carries strict substantiation for [s2b] amount, time, place, and business purpose, [s3] and disclosure [s3b] never cures missing records. [s4] [s4b] The Cohan rule fails, too: [s5] courts sometimes allow reasonable estimates, [s6] yet Congress [s6b] barred estimates for travel, gifts, and listed property. [neg] Don't fall for the threshold trap here, because Grizzly is [ti3] still penalized. [n1] Even though $10,500 sits below the [n1b] $20,000 understatement line, [n2] failing to keep adequate records triggers [n2b] negligence directly, [n3] with [n3b] no minimum dollar floor. [v3] Verdict 3: [ti4] drop it. [c1] [c1b] Keep unsubstantiated travel off the return. [c2] If claimed and disallowed, Grizzly owes 20% of $10,500, [c2b] $2,100, [c3] and Clara owes [c3b] $3,000.

## Position 4: below reasonable basis (pos4)

```screen
# Position 4: __@ti1 $40,000 yacht trip__ as "office rent"
[left 38]
image fake-receipt 1:1 w=460
[right]
big @a1 Tax savings: __@a1b $8,400__ (21%)
list plain
- @a2 Personal family trip labeled __@a2b "office rent"__
- @a3 Under 5% chance: __@a3b=yellow* no reasonable basis__
--- @c230
# Circular 230 stops __@ti2 Clara at the door__
[left 38]
image signing-no 1:1 w=460 | @cl Clara
[right]
big @r1 A practitioner may __@r1b=yellow* not sign or advise__ // a position lacking reasonable basis
list plain
- @r2 Applies if done willfully, recklessly, // or through __@r2b gross incompetence__
- @r3 Clara must say __@r3b=yellow no__, even with disclosure
--- @friv
# Below reasonable basis, __@ti3=yellow* disclosure stops working__
buckets h=190
- @f1 ![form] __@f1b Form 8275 gives zero help__
  - @f2 Disclosure requires at least // __@f2b reasonable basis (~20%)__
  - @f3 Cannot rescue a baseless claim
- @f4 ![gavel] __@f4b Frivolous return penalty__
  - @f5 Separate __@f5b=yellow* $5,000__ taxpayer penalty
  - @f6 Applies when a return takes a // __@f6b frivolous position__
--- @v4
# Verdict 4: __@ti4=yellow* drop it__, or pay the big penalties
stack @s1 max=6680 If filed and disallowed (negligence + willful preparer)
- @s1 gray 1680 __@s1b $1,680__ ;; Grizzly Inc.
- @s2 green 5000 __@s2b* $5,000__ ;; Clara (willful floor)
list plain
- @s3 Grizzly Inc.: 20% negligence on $8,400 = __@s3b $1,680__ (+ $5,000 if frivolous)
- @s4 Clara: willful or reckless; 75% of $6,000 is $4,500, so __@s4b* $5,000 floor wins__
```

Position 4: Owen slips in [ti1] a $40,000 yacht trip, [a1] cutting corporate tax by [a1b] $8,400. [a2] Labeling a personal family trip as [a2b] office rent [a3] has [a3b] no reasonable basis at all. [c230] [cl] Circular 230 stops [ti2] Clara right at the door. [r1] A practitioner may [r1b] not sign or advise a position lacking reasonable basis [r2] willfully, recklessly, or through [r2b] gross incompetence. [r3] Clara has to say [r3b] no even if Owen offers to disclose it. [friv] Below reasonable basis, [ti3] disclosure stops working. [f1] [f1b] Form 8275 only protects positions at or above [f2] [f2b] reasonable basis; [f3] it never rescues a fabricated deduction. [f4] [f4b] On top of accuracy penalties, [f5] a separate [f5b] $5,000 penalty hits a taxpayer [f6] who files a truly [f6b] frivolous return. [v4] Verdict 4: [ti4] drop it immediately. [s1] Filed anyway, [s3] Grizzly faces 20% negligence of [s1b] [s3b] $1,680, plus $5,000 if frivolous. [s2] And if Clara knowingly signs that deduction, that's willful disregard: [s4] 75% of $6,000 is $4,500, so the [s2b] [s4b] $5,000 floor hits her instead.

## Position 5: the corporate tax shelter (pos5)

```screen
# Position 5: a listed __@ti1 tax shelter__ ($25,200 tax)
[left 38]
image tax-shelter 1:1 w=480
[right]
big @a1 Promoter pitches a __@a1b $120,000 paper loss__
list plain
- @a2 Saves __@a2b $25,200__ of tax (above $20,000 line)
- @a3 Clara estimates __@a3b 45% odds__: // substantial authority, __@a3c=yellow not over 50%__
--- @cl5
# For Clara, shelters raise the bar to __@ti2* over 50%__
[left 38]
image preparer 1:1 w=460
[right]
big @b1 Tax shelter or reportable deal: // __@b1b* more likely than not (>50%)__
list plain
- @b2 Disclosure __@b2b=yellow does not lower__ this standard
- @b3 At 45%, signing costs Clara __@b3b=yellow* $3,000__
--- @gr5
# For Grizzly Inc., __@ti3=yellow* Form 8275 stops working__
[left 38]
image audit 1:1 w=460
[right]
big @g1 Neither __@g1b=yellow 45%__ nor __@g1c=yellow Form 8275__ // reduces a tax shelter understatement
list plain
- @g2 Disallowed: 20% × $25,200 = __@g2b=yellow* $5,040__
- @g3 Listed transaction also requires __@g3b* Form 8886__
--- @rep
# What makes a deal a __@ti4 reportable transaction__?
[left 38]
image tax-return 1:1 w=460
[right]
big @w1 The IRS flags __@w1b specific categories__ // for mandatory disclosure
list plain
- @w2 __@w2b* Listed transactions__: identified tax avoidance
- @w3 Confidential deals, large losses, // and __@w3b transactions of interest__
--- @diff
# Two disclosure forms with __@ti5 opposite jobs__
buckets h=190
- @m1 ![form] __@m1b Form 8275__
  - @m2 __@m2b Optional__ accuracy-penalty shield
  - @m3 __@m3b=yellow Fails__ on tax shelters
- @m4 ![checklist] __@m4b* Form 8886__
  - @m5 __@m5b* Mandatory__ for reportable or listed deals
  - @m6 Required __@m6b whatever the odds__, or extra penalty
```

Position 5 is the favorite exam trap: [ti1] a listed tax shelter. [a1] A promoter pitches a [a1b] $120,000 paper loss, [a2] cutting tax by [a2b] $25,200. [a3] Clara puts its odds at [a3b] 45%: substantial authority normally, [a3c] yet not over 50%. Owen suggests Form 8275. [cl5] Tax shelters break the rules: for Clara, they raise the bar to [ti2] over 50%. [b1] A preparer needs a reasonable belief that a shelter or reportable deal is [b1b] more likely than not to win. [b2] Disclosure [b2b] doesn't help. [b3] At 45%, signing exposes Clara to [b3b] $3,000. [gr5] For Grizzly, [ti3] Form 8275 stops working, too. [g1] Neither [g1b] substantial authority nor [g1c] Form 8275 removes a shelter from the understatement. [g2] Disallowed, Grizzly owes 20%, [g2b] $5,040, [g3] and a listed deal mandates [g3b] Form 8886. [rep] What counts as a [ti4] reportable transaction? [w1] The IRS flags [w1b] specific categories for mandatory reporting: [w2] [w2b] listed transactions identified as tax avoidance, [w3] plus confidential deals, large losses, and [w3b] transactions of interest. [diff] Keep these two forms straight because they do [ti5] opposite jobs. [m1] [m1b] Form 8275 is an [m2] [m2b] optional penalty shield [m3] that [m3b] fails on tax shelters. [m4] [m4b] Form 8886 is [m5] [m5b] mandatory for every reportable transaction, [m6] [m6b] whatever the odds, or a separate penalty applies.

## Reasonable cause and the final tally (cause)

```screen
# When __@ti1 reasonable cause and good faith__ works
buckets h=190
- @r1 ![client-visit] __@r1b Strong defense__
  - @r2 Relied on a __@r2b* competent CPA__
  - @r3 Gave __@r3b all relevant facts__ in good faith
- @r4 ![shrug] __@r4b=yellow Defense fails__
  - @r5 Asked an __@r5b untrained coworker__, or hid facts
  - @r6 Relied on a promoter's __@r6b flawed opinion__
--- @frd
# One penalty reasonable cause __@ti2=yellow* never excuses__
[left 38]
image locked-files 1:1 w=460
[right]
big @z1 __@z1b=yellow Civil fraud__ carries a __@z1c=yellow* 75% penalty__
list plain
- @z2 Fraud is the __@z2b opposite of good faith__
- @z3 Reasonable cause __@z3b=yellow* never applies__ to civil fraud
--- @shc
# Reasonable cause for a __@ti3 corporate tax shelter__
stairs
- @q1 Does it have __@q1b substantial authority__? | @q1+1.2 No > Defense fails
- @q2 Reasonable belief it is // __@q2b* more likely than not__? | @q2+1.2 No > __@q2c=yellow Defense fails__
- @q3 (end) Reportable deal? // Must also file __@q3b* Form 8886__
--- @tal
# All five positions, __@ti4 side by side__
table Position | Call | Grizzly Inc. | Clara
- @x1 1. Roof (45%) | __@x1a* Take quietly__ | __@x1b $0__ | $0
- @x2 2. Credit (25%) | __@x2a* Form 8275-R__ | __@x2b=yellow $5,000__ | $3,000
- @x3 3. Travel (none) | __@x3a=yellow Drop it__ | __@x3b=yellow $2,100__ | $3,000
- @x4 4. Yacht (<5%) | __@x4a=yellow Drop it__ | __@x4b=yellow $1,680__ (+$5k) | __@x4c=yellow $5,000__
- @x5 5. Shelter (45%) | __@x5a=yellow Drop / 8886__ | __@x5b=yellow $5,040__ (+8886) | __@x5c=yellow $3,000__
```

Can [ti1] reasonable cause and good faith clear the 20% accuracy penalty? [r1] [r1b] On an ordinary item, it works well [r2] when you rely on a [r2b] competent CPA [r3] and share [r3b] all relevant facts. [r4] [r4b] The defense fails [r5] if you lean on an [r5b] untrained coworker, hide facts, [r6] or trust a promoter's [r6b] flawed opinion. [frd] Remember one penalty reasonable cause [ti2] never excuses. [z1] [z1b] Civil fraud carries a [z1c] 75% penalty. [z2] Because fraud is the [z2b] opposite of good faith, [z3] reasonable cause [z3b] never applies. [shc] For [ti3] a corporate tax shelter, reasonable cause climbs strict stairs. [q1] First, [q1b] substantial authority. [q2] Second, a reasonable belief of [q2b] more likely than not, so Owen's 45% shelter [q2c] fails here. [q3] Third, reportable deals also require [q3b] Form 8886. [tal] Put all five calls [ti4] side by side. [x1] Roof patch: [x1a] take quietly, [x1b] zero penalties. [x2] Credit versus a reg: [x2a] Form 8275-R saves [x2b] $5,000 and $3,000. [x3] Travel without records: [x3a] drop it, avoiding [x3b] $2,100 and $3,000. [x4] Yacht: [x4a] drop it, avoiding [x4b] $1,680, frivolous charges, and Clara's [x4c] $5,000 floor. [x5] Shelter: [x5a] drop it, avoiding [x5b] $5,040 and [x5c] $3,000.

## Five rules on one screen (recap)

```screen
# Five return positions, __@ti1 six rules__
recap
- @r1 :scale: Substantial (~40%) | __@k1* Take quietly__; primary authority only
- @r2 :file-text: Reasonable (~20%) | Disclose on __@k2* Form 8275__ or __@k2b* 8275-R__
- @r3 :folder-x: Missing records | Form 8275 __@k3=yellow* never cures__ missing proof
- @r4 :ban: Below ~20% | __@k4=yellow* Drop it__; willful floor is $5,000
- @r5 :umbrella: Tax shelters | Need __@k5* >50%__; reportable deals use __@k5b* Form 8886__
- @r6 :shield-check: Reasonable cause | Good faith plus __@k6* competent advice__; no fraud
```

Here are the rules behind all five calls, in [ti1] six lines. [r1] Substantial authority lets you [k1] take a position quietly using primary authorities only. [r2] Reasonable basis protects you on [k2] Form 8275, or [k2b] Form 8275-R against a regulation. [r3] Disclosure [k3] never cures missing records. [r4] Below reasonable basis, [k4] drop it; willful signing hits the $5,000 or 75% floor. [r5] Tax shelters require [k5] over 50%, and reportable deals require [k5b] Form 8886. [r6] Reasonable cause needs good faith and [k6] competent advice, and never excuses fraud.

## Where to go next (outro)

Every uncertain return item comes down to three steps: weigh the primary law, check for records or shelter traps, and pick the right form before anyone signs. [links] The full chapter is free on cpabear.com, with practice questions and a simulation on return positions. [next] In the next video, we turn from return positions to client secrets in What a CPA may tell, and to whom: confidentiality exceptions, subpoenas, and working papers. [date] See you there.
