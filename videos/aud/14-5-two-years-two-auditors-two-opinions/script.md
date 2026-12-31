---
number: 14.5
title: Two years, two auditors, // two opinions
subtitle: Predecessor reports, reissuing, and changing last year's opinion
bear: watering-can
voice: Rob
spoken: shine
strip: Not reissued | Reissuing | Changing opinion | Different years
links: Comparative Statements and Consistency: the chapter, practice questions, and a simulation
---

## One set of statements, two years (hook)

```screen
# Two years side by side, __@ti1 three tricky questions__
[left 38]
image two-auditors-two-years 1:1 w=480
[right]
big @comp Comparative statements
list plain
- @q1 Another firm audited Year 1: // __@q1b* reissue or explain__?
- @q2 Same firm audited both, and // __@q2b* changes its mind__ about Year 1
- @q3 __@q3b* Two different opinions__ // in one comparative report
--- @meet
# Meet __@ti2 Kodiak Marine Co.__
[left 38]
image boat 1:1 w=440
[right]
big @co Kodiak Marine Co.
list plain
- @non Private boat builder: // __@aicpa AICPA__ standards (__@gaas GAAS__)
- @y1 Year 1 audited by // __@pred Cedar & Pine LLP__ (predecessor)
- @y2 Year 2 audited by // __@succ Clover LLP__ (successor)
--- @map
# First decision: __@ti3 will the predecessor reissue__?
buckets h=190
- @b1 ![report] Report is not reissued
  - @b1a Successor adds an // __@b1b* other-matter paragraph__
  - @b1c __@b1d=yellow* Never name__ the predecessor
- @b2 ![predecessor-auditor-handover] Report is reissued
  - @b2a Both reports appear together
  - @b2b Predecessor checks Year 2 and // gets __@b2c* two letters__
```

When [comp] comparative financial statements show Year 1 and Year 2 side by side, the exam loves [ti1] three reporting twists. First, [q1] another firm audited Year 1: do they [q1b] reissue their report, or do we explain it? Second, [q2] the same firm audited both years and [q2b] changes its opinion on Year 1. Third, can one report express [q3] [q3b] two different opinions for two different years? [meet] Let's follow [co] [ti2] Kodiak Marine Co., a private boat builder. [non] As a nonissuer, Kodiak follows [aicpa] AICPA auditing standards, or [gaas] GAAS. [y1] [pred] Cedar & Pine audited Year 1 as the predecessor auditor, [y2] and our firm, [succ] Clover, audits Year 2 as the successor. [map] Everything starts with [ti3] one question: will Cedar & Pine reissue its Year 1 report? [b1] If not, [b1a] we add an [b1b] other-matter paragraph and [b1c] [b1d] never name Cedar & Pine. [b2] If yes, [b2a] both reports appear, and [b2b] Cedar & Pine checks Year 2 and gets [b2c] two letters. [title] In this video, we'll write [notreissued] the other-matter paragraph when a predecessor doesn't reissue, trace [reissue] the reissuance and restatement rules, update [update] a continuing auditor's changed opinion, and express [diff] two different opinions on two different years.

## Predecessor report not reissued (notreissued)

```screen
strip 1
# Our opinion covers __@ti1 Year 2 only__
timeline 0..24 pad=0
- @t0 year gray 0..12 Year 1
- @t0 year green 12..24 Year 2
- @t1 14.2 w=360 March 10, Year 2 ;; Cedar & Pine LLP // __@t1b unmodified__
- @t2 span gray 0..12 Audited by other auditors
- @t3 span green 12..24 Audited by Clover LLP
text @t4 Clover LLP expresses __@t4b* no opinion on Year 1__
--- @om
# What our __@ti2 Other Matter__ paragraph says
[left 58]
doc Other Matter
- @o1 Year 1: __@o1b=line audited by other auditors__
- @o2 Report dated __@o2b=line March 10, Year 2__
- @o3 Expressed an __@o3b=line unmodified opinion__
- @o3 on those financial statements.
[right]
note @o4 Required under GAAS ;; Other auditors, // __@o4b* date, and opinion__
note @o5 What stays out ;; __@o5b=yellow* Never name__ // Cedar & Pine LLP
--- @modom
# What if the predecessor's report __@ti2b had extras__?
[left 38]
image checklist 1:1 w=440
[right]
list numbers
- @mo1 If Year 1 opinion was __@mo1b modified__ ;; State the __@mo1c* reasons__ for modification
- @mo2 If Year 1 had an __@mo2b extra paragraph__ ;; Describe the nature of any // __@mo2c* emphasis or other matter__
- @mo3 Never say you __@mo3b=yellow* reviewed their files__ ;; Successor may not rely on // predecessor's report
--- @name
# The __@ti3=yellow naming rule__ on the exam
[left 38]
image signing-no 1:1 w=440
[right]
big @nm Do not name the predecessor
list plain
- @nm1 Standard wording: // __@nm1b* "audited by other auditors"__
- @nm2 Naming them might imply // __@nm2b shared responsibility__
- @nm3 Sole exception: predecessor's practice // was __@nm3b* acquired by or merged with__ yours
--- @carry
# What if the predecessor __@ti4 modified Year 1__?
[left 38]
image farmland 1:1 w=440
[right]
note @cr1 Year 1 qualification ;; Kodiak Marine Co. carried boatyard land // __@cr1b $400,000 above cost__
note @cr2 Still unfixed in Year 2 ;; Departure remains __@cr2b* relevant and material__
text @cr3 Clover LLP must __@cr3b=yellow* qualify Year 2__ as well
--- @fixed
# And if Kodiak Marine Co. __@ti5 fixes it__ in Year 2?
table Year 2 status of land | Year 2 opinion | Extra paragraphs
- @fx1 Still at appraised value | __@fx1b=yellow* Qualified__ | Other matter on Year 1
- @fx2 Restated back to cost | __@fx2b* Unmodified__ | Other matter + __@fx2c* emphasis of matter__
--- @noaud
# What if __@ti6 nobody audited__ Year 1?
strip done 1 @na3 No name
table tight Year 1 service | Other-matter paragraph wording
- @na1 Reviewed | Date + __@na1b* substantially less in scope__ than an audit
- @na2 Compiled | Date + accountant gave __@na2b* no assurance__
- @na3 No CPA service | Marked "unaudited"; __@na3b* no responsibility__ assumed
```

Start with the common private-company setup: Cedar & Pine's Year 1 report is not reissued. [t0] Look at the timeline. [t2] Cedar & Pine audited Year 1 and issued an [t1] [t1b] unmodified report on March 10, Year 2. [t3] Clover audited Year 2, [t4] so Clover's opinion covers [ti1] Year 2 only, with [t4b] no opinion on Year 1. [om] Under GAAS, Clover adds an [ti2] Other Matter section. [o1] State Year 1 was [o1b] "audited by other auditors." [o2] Give the report date, [o2b] March 10, Year 2. [o3] State the type of opinion, [o3b] "an unmodified opinion." [o4] Every time, that's other auditors, [o4b] date, and opinion, [o5] while [o5b] never naming Cedar & Pine. [modom] What if the predecessor's report [ti2b] had extras? [mo1] If Year 1 was [mo1b] modified, give the [mo1c] reasons. [mo2] If it carried an [mo2b] extra paragraph, describe the nature of any [mo2c] emphasis-of-matter or other-matter paragraph. [mo3] Never state that you [mo3b] reviewed their workpapers, since you can't base your opinion on their report. [name] Lock in this [ti3] naming rule. [nm] Unless the predecessor's report is presented, do not name them. [nm1] Always write [nm1b] "audited by other auditors," [nm2] so readers don't think you [nm2b] share responsibility. [nm3] The sole exception is when the predecessor's practice was [nm3b] acquired by or merged with yours. [carry] What if Cedar & Pine [ti4] modified Year 1? [cr1] Say Cedar & Pine qualified Year 1 because Kodiak carried boatyard land [cr1b] $400,000 above cost. [cr2] Clover evaluates whether that matter stays [cr2b] relevant and material in Year 2. [cr3] If the land stays above cost, Clover must [cr3b] qualify Year 2 too. [fixed] Compare both outcomes if Kodiak [ti5] fixes it or doesn't. [fx1] Still above cost: Year 2 is [fx1b] qualified, plus the other-matter paragraph. [fx2] Restated to cost: Year 2 is [fx2b] unmodified, with the other-matter paragraph plus an [fx2c] emphasis-of-matter paragraph. [noaud] And what if [ti6] nobody audited Year 1? Our opinion still covers Year 2 only, and an other-matter paragraph names the service: [na1] reviewed means [na1b] substantially less in scope; [na2] compiled means [na2b] no assurance; [na3] no service means Year 1 is marked unaudited and we assume [na3b] no responsibility.

## When the predecessor reissues (reissue)

```screen
strip 2
# Who asks the predecessor __@ti1 to reissue__?
[left 38]
image boss 1:1 w=440
[right]
note @re1 Management initiates ;; __@re1b* Management__ asks the predecessor, // never the successor
note @re2 Both reports appear ;; Predecessor covers Year 1; // Clover LLP covers Year 2
text @re3 Reissuing keeps the predecessor's __@re3b* original report date__
--- @pubre
# Private vs. __@ti1b public company__ reissuance
cards h=220
- @pr1 ![report] Nonissuer (GAAS) ;; Reissuing is __@pr1b* optional__; if not // reissued, successor adds Other Matter
- @pr2 ![pcaob-board] Issuer (PCAOB) ;; SEC filings generally __@pr2b* include // the reissued report__
text @pr3 Either way, reissuing requires __@pr3b* three verification steps__ first
--- @steps
# Three steps __@ti2 before reissuing__
svg h=380
<trail y="135" stops="s1 200, s2 760, s3 1320" />
<g data-at="s1"><icon name="book-open" x="200" y="50" size="56" /><text x="200" y="210" text-anchor="middle" font-weight="500" hl="s1b*">Read Year 2</text><text x="200" y="264" text-anchor="middle" class="ax">Read current-period<tspan x="200" dy="44">financial statements</tspan></text></g>
<g data-at="s2"><icon name="columns-2" x="760" y="50" size="56" /><text x="760" y="210" text-anchor="middle" font-weight="500" hl="s2b*">Compare Year 1</text><text x="760" y="264" text-anchor="middle" class="ax">Match prior figures<tspan x="760" dy="44">to ones now shown</tspan></text></g>
<g data-at="s3"><icon name="mail-check" x="1320" y="50" size="56" /><text x="1320" y="210" text-anchor="middle" font-weight="500" hl="s3b*">Get two letters</text><text x="1320" y="264" text-anchor="middle" class="ax">From management<tspan x="1320" dy="44">and successor</tspan></text></g>
--- @twolet
# What the __@ti3 two representation letters__ say
buckets h=190
- @l1 ![letter] From management
  - @l1a Any facts found that could // __@l1b* materially affect Year 1__?
- @l2 ![pass-file] From Clover LLP (successor)
  - @l2a Did the Year 2 audit reveal anything // that could __@l2b* affect Year 1__?
text @l3 Predecessor does __@l3b=yellow* not audit Year 2__ or review Year 2 workpapers
--- @date
# What date goes on a __@ti3b reissued report__?
[left 38]
image stamp 1:1 w=440
[right]
note @dt1 Standard reissuance ;; Keeps its __@dt1b* original date__ // (March 10, Year 2)
note @dt2 Never redate to Year 2's date ;; That would stretch // __@dt2b=yellow subsequent events duty__
text @dt3 Only __@dt3b* dual-date__ if a later event revises Year 1
--- @rev
# What if Clover LLP thinks __@ti4=yellow Year 1 is wrong__?
fork
- @rv1 Ask management to __@rv1b tell the predecessor__ ;; Arrange a three-way meeting | @rv2 No > Evaluate impact and __@rv2b=yellow* consider withdrawing__
- @rv3 Do __@rv3b all three parties__ resolve it? ;; Management, predecessor, successor | @rv4 No > Consider withdrawing (consult counsel)
- @rv5 (end) Year 1 is __@rv5b* restated__ if needed
--- @rest
# Restated Year 1, and __@ti5 no reissued report__
[left 38]
image old-folder 1:1 w=440
[right]
list numbers
- @rs1 Other-matter says predecessor reported // __@rs1b* before the restatement__
- @rs2 Add __@rs2b* emphasis-of-matter__ paragraph // for the material error correction
--- @adj
# Auditing only the __@ti5b restatement adjustments__
strip done 2 @aj3 Two letters
[left 58]
doc Restatement Adjustments
- @aj1 Audited adjustments in __@aj1b=line Note 4__.
- @aj2 They are __@aj2b=line appropriate__ and
- @aj2 __@aj2c=line properly applied__ to Year 1.
- @aj3 __@aj3b=line No opinion__ on Year 1 as a whole.
[right]
note @aj2 Narrow scope ;; Covers only the // __@aj2d* restatement entries__
note @aj3 Clear disclaimer ;; __@aj3c=yellow* No assurance__ on // whole Year 1 statements
```

Now suppose Cedar & Pine agrees [ti1] to reissue its Year 1 report. [re1] Notice who asks: [re1b] management asks the predecessor to reissue, never Clover. [re2] Both reports then appear side by side, [re3] and reissuing keeps the [re3b] original report date. [pubre] Compare private and [ti1b] public company rules. [pr1] For a nonissuer under GAAS, reissuing is [pr1b] optional. [pr2] For a public company under PCAOB rules, SEC filings generally [pr2b] include the reissued report. [pr3] Either way, Cedar & Pine must complete [pr3b] three verification steps first. [steps] Look at [ti2] those three steps. [s1] [s1b] Read the Year 2 statements. [s2] [s2b] Compare Year 1 audited statements against the Year 1 columns shown today. [s3] And [s3b] get two representation letters. [twolet] Check what [ti3] those two letters say. [l1] Management's letter [l1a] states whether new facts could [l1b] materially affect Year 1. [l2] Clover's letter [l2a] states whether the Year 2 audit revealed anything that might [l2b] affect Year 1. [l3] Watch the trap: Cedar & Pine does [l3b] not audit Year 2 or review Clover's workpapers. [date] Watch the date on a [ti3b] reissued report. [dt1] It keeps its [dt1b] original date, March 10, Year 2. [dt2] Never redate it to Year 2's date, which extends [dt2b] subsequent-events duty. [dt3] Only [dt3b] dual-date if a later event revises Year 1. [rev] What if Clover thinks [ti4] Year 1 is wrong? [rv1] Never phone the predecessor behind management's back. Ask management to [rv1b] tell the predecessor for a three-way meeting. [rv2] If management refuses, [rv2b] consider withdrawing. [rv3] If [rv3b] all three can't resolve it, [rv4] consider withdrawing and consult counsel. [rv5] Otherwise, Year 1 is [rv5b] restated. [rest] If Year 1 is restated and the predecessor does [ti5] not reissue: [rs1] Clover's other-matter paragraph says the predecessor reported [rs1b] before the restatement, [rs2] and Clover adds an [rs2b] emphasis-of-matter paragraph. [adj] If engaged to audit [ti5b] only the restatement adjustments, Clover adds a paragraph stating [aj1] we audited the adjustments in [aj1b] Note 4, [aj2] opines they are [aj2b] appropriate and [aj2c] properly applied for [aj2d] those entries alone, [aj3] and gives [aj3b] [aj3c] no opinion or assurance on Year 1 as a whole.

## Changing last year's opinion (update)

```screen
strip 3
# Now suppose __@ti1 Clover LLP audited both years__
[left 38]
image two-books 1:1 w=440
[right]
big @ct Continuing auditor
list plain
- @ct1 One report covers __@ct1b* both Year 1 and Year 2__
- @ct2 Auditor __@ct2b* updates__ its Year 1 opinion // using what it learned in Year 2
- @ct3 What if the updated Year 1 opinion // __@ct3b=yellow* differs__ from last year's?
--- @chg
# Example: __@ti2 missing evidence__ finally arrives
table Kodiak Marine Co. Year 1 | Original report | Updated in Year 2
- @u1 30% affiliate records | __@u1a=yellow Denied access__ | __@u1b* Audited statements arrive__
- @u2 Opinion on Year 1 | __@u2a=yellow Qualified__ (scope) | __@u2b* Unmodified__
text @u3 Nothing in Year 1 was restated, yet __@u3b* the opinion changed__
--- @reasons
# Three ways a __@ti2b prior opinion__ can flip
cards h=190
- @tr1 ![audit] Scope limit resolved ;; Missing evidence arrives: // __@tr1b* qualified to clean__
- @tr2 ![refile] Prior error fixed ;; Year 1 restated to GAAP: // __@tr2b* qualified to clean__
- @tr3 ![torn-report] Unfixed error found ;; Prior error stays unfixed: // __@tr3b=yellow* clean to modified__
--- @four
# Required __@ti3 Other Matter__ paragraph: four items
[left 58]
doc Other Matter
- @f1 Prior report: __@f1b=line March 10, Year 2__.
- @f2 Prior opinion: __@f2b=line qualified opinion__.
- @f3 Affiliate records __@f3b=line now audited__.
- @f4 Updated opinion __@f4b=line now differs__.
[right]
note @f1 GAAS vs. PCAOB ;; Nonissuer: __@f1c* Other Matter__ // Issuer: __@f1d* explanatory__
note @f3 No emphasis paragraph ;; Year 1 numbers were // __@f3c=yellow* not restated__
--- @combo
# When do you need __@ti4 one paragraph or two__?
table tight What happened to Year 1 | Other Matter (opinion) | Emphasis (restatement)
- @cm1 Resolved scope limit, no restatement | __@cm1a* Yes__ | __@cm1b=yellow No__
- @cm2 Restated error, stayed unmodified | __@cm2a=yellow No__ | __@cm2b* Yes__
- @cm3 Restated error, qualified to clean | __@cm3a* Yes__ | __@cm3b* Yes__
--- @refuse
# What if Year 1 is wrong and __@ti4b=yellow management refuses__?
strip done 3 @rf3 Updated opinion
[left 38]
image tilted-scale 1:1 w=440
[right]
note @rf1 Previously issued Year 1 ;; Materially misstated, and // __@rf1b=yellow management will not fix it__
note @rf2 Auditor's duty ;; Take steps to __@rf2b* prevent future reliance__ // on the earlier report
text @rf3 Notify governance and, if needed, __@rf3b* users and regulators__
```

Now switch scenarios: suppose [ti1] Clover audited both Year 1 and Year 2 as the [ct] continuing auditor. [ct1] One report expresses an opinion on [ct1b] both years. [ct2] We don't blindly repeat last year's report; we [ct2b] update Year 1 using what we learned in Year 2. [ct3] What if our updated opinion [ct3b] differs from last year's? [chg] Look at [ti2] a clean example. [u1] Last year, Clover qualified Year 1 because a 30% affiliate [u1a] denied access. This year, [u1b] audited statements arrive. [u2] Year 1 flips from [u2a] qualified to [u2b] unmodified. [u3] Nothing was restated, yet [u3b] the opinion changed. [reasons] In all, [ti2b] a prior opinion can flip three ways: [tr1] resolved scope limit moves [tr1b] qualified to clean; [tr2] restating a GAAP error moves [tr2b] qualified to clean; [tr3] or discovering an unfixed error moves [tr3b] clean to modified. [four] Readers still hold last year's report, so GAAS requires an [ti3] Other Matter paragraph, or an [f1d] explanatory paragraph under PCAOB rules, with four items. [f1] Prior report date, [f1b] March 10, Year 2. [f2] Prior [f2b] qualified opinion. [f3] Substantive reasons, here affiliate records [f3b] now audited. [f4] And a statement that the updated opinion [f4b] now differs. [f1c] No emphasis paragraph here because Year 1 was [f3c] not restated. [combo] Lock in [ti4] one paragraph versus two. [cm1] Resolved scope limit, no restatement: [cm1a] Other Matter yes, [cm1b] Emphasis no. [cm2] Error restated, stayed unmodified: [cm2a] Other Matter no, [cm2b] Emphasis yes. [cm3] Error restated and flipped qualified to clean: [cm3a] Other Matter yes, [cm3b] Emphasis yes. [refuse] And if Year 1 is wrong and [ti4b] management refuses to fix it? [rf1] If management [rf1b] won't restate, [rf2] take steps to [rf2b] prevent future reliance, [rf3] notifying governance and, if needed, [rf3b] users and regulators.

## Different opinions for different years (diff)

```screen
strip 4
# Can one report hold __@ti1 two different opinions__?
[left 38]
image calendar 1:1 w=440
[right]
big @df Yes: test each year separately
list plain
- @df1 Allowed under __@df1b* both AICPA and PCAOB__
- @df2 One report can qualify, disclaim, or // give adverse on __@df2b one period__...
- @df3 ...while giving __@df3b* unmodified__ on the other
--- @war
# Example: a __@ti2 Year 2 warranty__ liability
[left 52]
svg h=520
<g style="font-family:'Source Serif 4',serif;font-size:30px">
<rect x="0" y="0" width="360" height="500" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" />
<text x="180" y="48" text-anchor="middle" font-weight="500">Year 1</text>
<path class="gr" d="M30 68H330" />
<text x="30" y="130" class="ax" data-at="w1">No new boat model</text>
<text x="30" y="180" class="ax" data-at="w1">No missing warranty</text>
<rect x="26" y="340" width="308" height="106" rx="8" fill="var(--tint)" data-at="w2" />
<text x="180" y="388" text-anchor="middle" font-weight="500" data-at="w2" hl="w2b*">Unmodified</text>
<text x="180" y="428" text-anchor="middle" class="ax" data-at="w2">Statements are fair</text>
<rect x="400" y="0" width="360" height="500" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" />
<text x="580" y="48" text-anchor="middle" font-weight="500">Year 2</text>
<path class="gr" d="M430 68H730" />
<text x="430" y="130" data-at="w3">New hull launched</text>
<text x="430" y="180" data-at="w3" hl="w3b=yellow*">$500,000 omitted</text>
<rect x="426" y="340" width="308" height="106" rx="8" fill="var(--track)" data-at="w4" />
<text x="580" y="388" text-anchor="middle" font-weight="500" data-at="w4" hl="w4b=yellow*">Qualified</text>
<text x="580" y="428" text-anchor="middle" class="ax" data-at="w4">Year 2 effects only</text>
</g>
[right]
note @w1 Test each period alone ;; Year 1 has __@w1b* no misstatement__
note @w4 Basis for Qualified Opinion ;; Describes and quantifies // __@w4c* Year 2 effects alone__
--- @diffdoc
# How the __@ti2b Opinion section__ splits the years
[left 58]
doc Opinion
- @dd1 Year 1 statements __@dd1b=line present fairly__
- @dd1 in all material respects.
- @dd2 Year 2, __@dd2b=line except for__ the warranty
- @dd2 in Basis below, presents fairly.
[right]
note @dd1 One Opinion section ;; Names __@dd1c* each year__ // and its own opinion
note @dd2 Targeted Basis section ;; Explains and quantifies // __@dd2c* Year 2 alone__
--- @both
# Contrast: when __@ti3 both years__ are misstated
table Kodiak Marine Co. scenario | Year 1 opinion | Year 2 opinion
- @bt1 Unrecorded Year 2 warranty | __@bt1a* Unmodified__ | __@bt1b=yellow* Qualified__
- @bt2 Overstated inventory // (Year 1: $400,000; Year 2: $600,000) | __@bt2a=yellow* Qualified__ | __@bt2b=yellow* Qualified__
text @bt3 Modify only each period whose numbers are __@bt3b* actually affected__
--- @yrfork
# Quick test: __@ti3a which years__ get modified?
fork
- @yf1 Did the GAAP error affect Year 1? ;; Check Year 1 balances | @yf2 No > __@yf2b* Modify Year 2 only__
- @yf3 Was Year 1 restated back to GAAP? ;; Error corrected in Year 1 | @yf4 Yes > __@yf4b* Clean Year 1__ (+ emphasis)
- @yf5 (end) __@yf5b=yellow* Modify both__ Year 1 and Year 2
--- @open
# Opening inventory can __@ti3b split Year 2 itself__
[left 58]
bridge h=400 $
- @op1 (start) Opening // inventory | ((@op1b=black 300000))
- @op2 Boats // built | +600000
- @op3 Closing // inventory | -350000
- @op4 (total) Cost of // sales | ((@op4b 550000))
[right]
note @op1 Missing opening evidence ;; Income and cash flows: // __@op1c=yellow* qualified or disclaimer__
note @op3 Observed closing count ;; Year 2 balance sheet // __@op3b* can still be clean__
--- @info
# Bonus trap: __@ti4 comparative information__ only
strip done 4 @in3 Year by year
[left 38]
image notes-check 1:1 w=440
[right]
note @in1 Complete comparative statements ;; Opinion covers __@in1b* each period presented__
note @in2 Comparative information only ;; Prior figures inside Year 2 // (not complete Year 1 statements)
text @in3 Opinion covers __@in3b* Year 2 only__, // after checking Year 1 agrees
```

Finally, can one comparative report express [ti1] two different opinions on two different years? [df] Yes. [df1] Both [df1b] AICPA and PCAOB standards allow it. [df2] One report can qualify, disclaim, or give adverse on [df2b] one period [df3] while giving [df3b] unmodified on the other. [war] Test each year alone with a [ti2] Year 2 warranty liability. Suppose Kodiak launches a new boat model in Year 2. [w1] In Year 1, that model didn't exist, so Year 1 has [w1b] no misstatement [w2] and earns an [w2b] unmodified opinion. [w3] In Year 2, Kodiak omits a material, non-pervasive [w3b] $500,000 warranty. [w4] Year 2 gets a [w4b] qualified opinion, and Basis for Qualified Opinion quantifies [w4c] Year 2 alone. [diffdoc] Look at how the [ti2b] Opinion section splits them. [dd1] One Opinion section names [dd1c] each year: Year 1 [dd1b] presents fairly. [dd2] Year 2, [dd2b] except for the warranty, presents fairly, while Basis explains [dd2c] Year 2 alone. [both] Contrast that when [ti3] both years are misstated. [bt1] Year 2 warranty: Year 1 is [bt1a] unmodified, Year 2 is [bt1b] qualified. [bt2] Overstated inventory in both years: both are [bt2a] [bt2b] qualified. [bt3] Modify only each period [bt3b] actually affected. [yrfork] Trace [ti3a] which years get modified. [yf1] Did the error hit Year 1? [yf2] If not, [yf2b] modify Year 2 only. [yf3] If it hit Year 1, was Year 1 restated? [yf4] If yes, [yf4b] Year 1 stays clean with emphasis; [yf5] if not, [yf5b] modify both years. [open] Missing opening inventory can even [ti3b] split Year 2 itself. [op1] Unverified opening inventory of [op1b] $300,000 flows into [op2] $600,000 of boats built minus [op3] closing inventory of $350,000 to drive [op4] [op4b] $550,000 of cost of sales. So income and cash flows are [op1c] qualified or disclaimed, yet observing closing inventory leaves the balance sheet [op3b] clean. [info] One bonus trap: [ti4] comparative information. [in1] Complete comparative statements cover [in1b] each period. [in2] Summarized comparative information inside Year 2 means [in3] the opinion covers [in3b] Year 2 only, after checking Year 1 agrees.

## Predecessors and comparatives on one screen (recap)

```screen
strip off
# __@ti1 Two years, two auditors__, six rules
recap
- @r1 :user-x: Not reissued | __@z1* Other matter__: date, opinion; __@z1b=yellow* no name__
- @r2 :mail-check: Reissuing | Management asks; __@z2* two letters__, __@z2b* original date__
- @r3 :triangle-alert: Year 1 wrong | __@z3* Three-way meeting__; opine on __@z3b* adjustments only__
- @r4 :refresh-cw: Changed opinion | __@z4* Other matter__: date, prior, reasons, differs
- @r5 :layers: Restated + flip | Add __@z5* both__: other matter + __@z5b* emphasis__
- @r6 :calendar-range: Different years | Test each year: __@z6* clean Year 1, qualified Year 2__
```

Here are [ti1] six rules for comparative reports and predecessors on one screen. [r1] If a predecessor's report isn't reissued, add an [z1] other-matter paragraph with date, opinion, and reasons, and [z1b] never name the predecessor unless you acquired its practice. [r2] For reissuing, management asks; the predecessor reads Year 2, compares Year 1, gets [z2] two letters, and keeps its [z2b] original date. [r3] If Year 1 looks wrong, ask management for a [z3] three-way meeting; if auditing a restatement alone, opine on [z3b] adjustments only. [r4] When a continuing auditor changes a prior opinion, add an [z4] other-matter paragraph with date, prior opinion, reasons, and that it differs. [r5] If Year 1 is both restated and changes opinion, add [z5] both other-matter and [z5b] emphasis-of-matter paragraphs. [r6] And test each year alone: one report can give [z6] unmodified on Year 1 and qualified on Year 2.

## Where to go next (outro)

Knowing who answers for which year keeps every predecessor and comparative-statement question clear on exam day. [links] Read the full chapter free on cpabear.com, along with practice questions and a simulation. [next] Next, we'll look at reporting on a single financial statement or a single account. [date] See you there.
