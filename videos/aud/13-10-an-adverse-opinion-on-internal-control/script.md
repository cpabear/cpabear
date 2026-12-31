---
number: 13.10
title: An adverse opinion // on internal control
subtitle: Clean statements, bad controls, and one report or two
bear: textbook
voice: Rob
spoken: shine
strip: Inside the report | One weakness | Two opinions | One or two reports
links: Reporting on Internal Control: the chapter, practice questions, and a simulation
---

## Clean numbers, broken controls (hook)

```screen
# Can a company get __@ti1 a yes and a no__?
cards h=230
- @h1 ![report] Financial statements ;; __@h1b* Unqualified opinion__: // numbers present fairly
- @h2 ![locked-files] Internal control (ICFR) ;; __@h2b=yellow* Adverse opinion__: // controls are not effective
text @h3 In an integrated audit, this pairing is __@h3b* completely allowed__
--- @who
# Where an __@ti2 integrated audit__ comes from
[left 38]
image pcaob-board 1:1 w=440
[right]
big @sox Sarbanes-Oxley (SOX) Section 404
list plain
- @s4a __@s4ab 404(a)__: every issuer's management // assesses internal control over financial reporting (__@icfr ICFR__)
- @s4b __@s4bb* 404(b)__: auditor opines on ICFR // for __@acc accelerated and large accelerated filers__
- @as2 Governed by __@as2b* PCAOB AS 2201__
--- @qtwo
# Two opinions answer __@ti3 two different questions__
buckets h=190
- @q1 ![audit] Financial statements
  - @q1a Covers __@q1b* the full year__
  - @q1c Did a material error // __@q1d stay in the numbers__?
- @q2 ![top-down-control-funnel] Internal control (ICFR)
  - @q2a Speaks __@q2b* as of year-end__
  - @q2c Could a material error // __@q2d get through controls__?
```

Can the same auditor give a company [ti1] a yes and a no on the exact same day? [h1] Yes. An [h1b] unqualified opinion on the financial statements [h2] paired with an [h2b] adverse opinion on internal control over financial reporting, or ICFR, [h3] is not only [h3b] allowed, it happens all the time. [who] In public companies, this comes from an [ti2] integrated audit under [sox] Sarbanes-Oxley, or SOX, Section 404. [s4a] Under Section [s4ab] 404(a), management of every public company assesses [icfr] ICFR each year. [s4b] Under Section [s4bb] 404(b), the auditor also opines on ICFR for [acc] accelerated and large accelerated filers, [as2] following the Public Company Accounting Oversight Board's integrated audit standard, [as2b] PCAOB AS 2201. [qtwo] The two opinions can split because they answer [ti3] two different questions. [q1] The financial statement opinion [q1a] covers [q1b] the full year and asks [q1c] whether a material error [q1d] stayed in the numbers. [q2] The ICFR opinion [q2a] speaks [q2b] as of fiscal year-end and asks [q2c] whether a material error [q2d] could get through controls. [title] In this video, we'll inspect [inside] every section inside an ICFR report, see [adverse] what an adverse report must add, explore [other] four other ICFR modifications, trace [relate] how the two opinions relate, and compare [format] one combined report against two separate ones.

## What the ICFR report contains (inside)

```screen
strip 1
# Meet __@ti1 Panda Equipment Co.__
[left 38]
image factory 1:1 w=440
[right]
big @co Panda Equipment Co.
list plain
- @pub Large accelerated filer: // builds __@pub2 warehouse lifts__
- @int Integrated audit under __@as2 PCAOB AS 2201__ // by Clover LLP
--- @direct
# What the auditor __@ti1b actually opines on__
cards h=220
- @dr1 ![locked-files] Effectiveness of ICFR ;; Auditor opines on // __@dr1b* ICFR directly__
- @dr2 ![boss] Management's assessment ;; Evaluated by auditor, // __@dr2b=yellow* not the opinion subject__
text @dr3 Under PCAOB rules, the opinion speaks directly to __@dr3b* ICFR itself__
--- @sec1
# Section 1: __@ti2 Opinion on ICFR__
[left 58]
doc Opinion on ICFR
- @o1 Audited Panda Equipment Co.'s __@o1b=line ICFR__
- @o1 as of __@o1c=line December 31, Year 2__...
- @o2 Based on __@o2b=line the COSO framework__...
- @o3 Maintained effective ICFR in all material respects...
[right]
note @o1 Point in time ;; Always as of __@o1d* year-end__
note @o2 Criteria named ;; Almost always // __@o2c* COSO framework__
--- @sec2
# Section 2: __@ti3 Basis for Opinion__
[left 58]
doc Basis for Opinion
- @b1 Identifies __@b1b=line management's report__...
- @b2 Management maintains and assesses ICFR...
- @b3 Firm is __@b3b=line PCAOB registered__ and independent...
- @b4 Assesses risk and __@b4b=line tests controls__...
[right]
note @b1 Same PCAOB pattern ;; Mirrors statement // __@b1c Basis section__
note @b4 Risk-based testing ;; Tests design and // __@b4c* operating effectiveness__
--- @sec3
# Section 3: __@ti4 Definition and Limitations__
strip done 1 @l4 Three core sections
[left 58]
doc Definition and Limitations
- @l1 Defines ICFR over reporting...
- @l2 Due to __@l2b=line inherent limitations__,
- @l2 ICFR may miss misstatements...
- @l3 May __@l3b=line fail__ as __@l3c=line conditions change__.
[right]
note @l2 No guarantee ;; Even strong controls // __@l2c* have limits__
note @l4 Future risk ;; Effective today does not // __@l4b=yellow* promise tomorrow__
```

Let's follow one public company: [co] [ti1] Panda Equipment Co., which builds [pub2] warehouse lifts. [pub] As a large accelerated filer, Panda gets an [int] integrated audit under [as2] PCAOB AS 2201 from our firm, Clover. [direct] Catch one rule right away: what does the auditor [ti1b] actually opine on? [dr1] Under PCAOB standards, we opine on [dr1b] ICFR directly, [dr2] not on management's assessment, though we evaluate management's report [dr2b] alongside ours. [dr3] The opinion speaks directly to [dr3b] ICFR itself. [sec1] Inspect [ti2] Section 1, Opinion on ICFR. [o1] It states whether Panda maintained effective [o1b] ICFR as of [o1c] December 31, Year 2, [o1d] a single point in time. [o2] It names management's criteria, almost always [o2b] [o2c] the COSO framework, from the Committee of Sponsoring Organizations. [o3] With no material weakness, the opinion is unqualified. [sec2] Section 2 is [ti3] Basis for Opinion. [b1] It follows the [b1c] same PCAOB blueprint: it identifies [b1b] management's report on ICFR, [b2] states management's duty to maintain and assess controls, [b3] states the firm is [b3b] registered with the PCAOB and independent, [b4] and explains that we assessed weakness risk and [b4b] tested design and [b4c] operating effectiveness. [sec3] Section 3 is unique to controls: [ti4] Definition and Limitations. [l1] It defines ICFR, [l2] warns that due to [l2b] inherent limitations controls [l2c] may miss misstatements, [l3] and warns controls may become inadequate and [l3b] fail as [l3c] conditions change, [l4] so working today [l4b] doesn't promise tomorrow.

## One material weakness makes it adverse (adverse)

```screen
strip 2
# A __@ti0=yellow material weakness__ at Panda Equipment Co.
[left 38]
image forklift 1:1 w=440
[right]
note @mw1 December 31, Year 2 ;; Inventory valuation controls // __@mw1b=yellow* broke down__
note @mw2 No compensating control ;; Reasonable possibility of an // __@mw2b* uncaught material error__
text @mw3 Even __@mw3b=yellow* one weakness__ turns ICFR adverse
--- @ops
# Only __@ti1 three ICFR opinions__ exist
table tight What we find at December 31 | Opinion on ICFR
- @p1 No material weakness | __@p1b* Unqualified__
- @p2 Significant deficiencies only | __@p2b* Unqualified__ (letter to committee)
- @p3 One or more material weaknesses | __@p3b=yellow* Adverse__ (mandatory)
- @p4 Scope restriction on ICFR | __@p4b=yellow* Disclaimer__ or withdraw
--- @noq
# Why there is __@ti2=yellow no qualified opinion__ on ICFR
[left 38]
image compensating-control-bridge 1:1 w=440
[right]
big @nq All or nothing
list plain
- @nq1 A __@nq1b material weakness__ means a reasonable // possibility of an uncaught material error
- @nq2 Even __@nq2b* one weakness__ makes ICFR ineffective
- @nq3 Never "__@nq3b=yellow* effective, except for__..."
--- @add
# What an __@ti3 adverse ICFR report__ adds
[left 58]
doc Adverse Opinion on ICFR
- @a1 __@a1c=line Has not maintained__ effective ICFR.
- @a2 __@a1b=line Defines__ a material weakness...
- @a3 States __@a2b=line material weaknesses__ were found...
- @a4 __@a3b=line Identifies__ each one in management's report.
[right]
note @a1 Mandatory under PCAOB AS 2201 ;; Even __@a1d* one weakness__ // triggers this wording
note @a4 Points to management ;; Cites __@a3c management's report__
--- @mgmt
# What management's report __@ti3b must say__
[left 38]
image boss 1:1 w=440
[right]
list numbers
- @mg1 Management is __@mg1b responsible__ for ICFR
- @mg2 Identifies the __@mg2b framework__ (COSO)
- @mg3 Concludes ICFR is __@mg3b=yellow* not effective__ // and discloses every material weakness
- @mg4 Notes the auditor's __@mg4b attestation report__
--- @omit
# What if management __@ti4=yellow leaves the weakness out__?
[left 38]
image tilted-scale 1:1 w=440
[right]
note @m1 SEC rules for management ;; Management may __@m1b=yellow* never__ conclude // "effective, except for..."
note @m2 Draft omits the weakness ;; Suppose Panda Equipment Co. // refuses to disclose it
text @m3 Auditor's adverse report __@m3b* says so__ // and __@m3c* describes the weakness itself__
--- @comm
# Written communications under __@ti5 PCAOB AS 2201__
table tight Deficiency severity | Who gets written notice
- @w1 Material weaknesses | Management + audit committee // __@w1b* before ICFR report issues__
- @w2 Significant deficiencies | __@w2b* Audit committee__
- @w3 All deficiencies (any size) | __@w3b* Management__ (inform committee)
- @w4 Ineffective audit committee | __@w4b=yellow* Board of directors__
--- @nolet
# Never sign a __@ti5b=yellow "no lesser deficiencies"__ letter
strip done 2 @nl3 Adverse ICFR
[left 38]
image signing-no 1:1 w=440
[right]
note @nl1 Committee asks for extra comfort ;; "Write that no other lesser // deficiencies were noted"
note @nl2 PCAOB rule ;; __@nl2b=yellow* Strictly prohibited__
text @nl3 An ICFR audit does not assure __@nl3b* every lesser deficiency__ was found
```

Now suppose our tests find a [ti0] material weakness at Panda. [mw1] On December 31, Year 2, inventory valuation controls [mw1b] broke down [mw2] with no compensating control, leaving a reasonable possibility of an [mw2b] uncaught material error. [mw3] Even [mw3b] one weakness turns ICFR adverse. [ops] Look at the table: only [ti1] three ICFR opinions exist. [p1] No material weakness gives an [p1b] unqualified opinion. [p2] Significant deficiencies alone stay [p2b] unqualified, going in writing to the audit committee. [p3] One or more material weaknesses force an [p3b] adverse opinion. [p4] And a scope restriction brings a [p4b] disclaimer or withdrawal. [noq] Why is there [ti2] no qualified opinion on ICFR? [nq] Because internal control is all or nothing. [nq1] A [nq1b] material weakness means a reasonable possibility, more than remote, of an uncaught material error. [nq2] Even [nq2b] one weakness makes ICFR ineffective, [nq3] so nobody may ever say [nq3b] "effective, except for." [add] When the opinion turns adverse, PCAOB AS 2201 adds key items to the [ti3] adverse ICFR report. [a1] Even [a1d] one weakness makes the opinion say Panda [a1c] "has not maintained" effective ICFR. [a2] It [a1b] defines a material weakness, [a3] states [a2b] material weaknesses were found, [a4] and [a3b] identifies them as described in [a3c] management's report. [mgmt] Beside ours sits management's report, which [ti3b] must cover four items under SEC rules: [mg1] management is [mg1b] responsible for ICFR, [mg2] names [mg2b] COSO, [mg3] concludes ICFR is [mg3b] not effective while disclosing the weakness, [mg4] and notes our [mg4b] attestation report. [omit] What if management [ti4] leaves the weakness out? [m1] SEC rules forbid management from [m1b] ever writing "effective, except for." [m2] If management omits the weakness, [m3] our adverse report [m3b] says so and [m3c] describes the weakness ourselves. [comm] Also know who gets written notices under [ti5] PCAOB AS 2201. [w1] Material weaknesses go to management and the audit committee [w1b] before our ICFR report issues. [w2] Significant deficiencies go to the [w2b] audit committee. [w3] Every deficiency goes to [w3b] management, and we inform the committee. [w4] If the audit committee's own oversight is ineffective, tell the [w4b] board of directors in writing. [nolet] And never sign a [ti5b] "no lesser deficiencies" letter. [nl1] If the committee asks for one, [nl2] PCAOB says [nl2b] no, [nl3] because an ICFR audit doesn't assure [nl3b] every lesser deficiency was found.

## Four other report modifications (other)

```screen
# Four __@ti1 other PCAOB reasons__ to modify
cards h=180
- @x1 ![notes-check] Report issue ;; Incomplete or // __@x1b* misstated__
- @x2 ![scope-limitation-locked-door] Scope limit ;; __@x2b=yellow* Disclaimer__ // or withdraw
- @x3 ![two-books] Divided duty ;; Cites __@x3b* another // firm's__ ICFR report
- @x4 ![calendar] Extra info ;; Fixes made // __@x4b* after year-end__
--- @incomp
# When __@ti1a management's report__ is incomplete
[left 38]
image notes-check 1:1 w=440
[right]
note @ic1 Missing required element ;; Say Panda Equipment Co. leaves out // the __@ic1b framework name__
note @ic2 Auditor's PCAOB response ;; Add an __@ic2b* explanatory paragraph__ // describing the reasons
text @ic3 Does not automatically change the __@ic3b ICFR opinion__ itself
--- @scop
# Zoom in on __@ti1b scope restrictions__ on ICFR
[left 38]
image scope-limitation-locked-door 1:1 w=440
[right]
note @sc1 Blocked from testing a big unit ;; Suppose management bars access // to a __@sc1b 40% subsidiary__
note @sc2 No qualified ICFR opinion ;; Never "effective, except for // the subsidiary"
text @sc3 Auditor must __@sc3b=yellow* disclaim on ICFR__ or __@sc3c* withdraw__
--- @div
# Dividing responsibility __@ti1c on ICFR__
[left 38]
image split-share 1:1 w=440
[right]
note @dv1 Component auditor ;; Another firm audited a // __@dv1b* subsidiary's ICFR__
note @dv2 Lead auditor's report ;; Names the firm and states // __@dv2b* the portion__ it audited
text @dv3 Still __@dv3b* unqualified__ if both ICFR reports are clean
--- @jan
# Fixing controls in __@ti2=yellow January__ comes too late
timeline 8..16 pad=0
- @t0 year gray 8..12 Year 2
- @t0 year gray 12..16 Year 3
- @t1 12 w=360 December 31 ;; __@t1b=yellow Weakness exists__
- @t2 13.4 ^ w=360 January ;; Management __@t2b fixes it__
- @t3 15.2 w=360 February ;; Report issued
note @t4 Opinion on Year 2 ICFR ;; Still __@t4b=yellow* adverse__, because it speaks as of December 31
--- @disc
# What our report says about __@ti3 January's fix__
[left 38]
image calendar 1:1 w=440
[right]
note @j1 Management's ICFR report ;; May describe __@j1b corrective actions__ // taken in January, Year 3
note @j2 Did we audit those January fixes? ;; __@j2b=yellow* No__: they came after year-end
text @j3 Auditor's ICFR report must __@j3b* disclaim an opinion__ // on that additional information
```

A material weakness isn't the only reason to modify an ICFR report. PCAOB lists [ti1] four other reasons. [x1] Management's report is incomplete or [x1b] misstated. [x2] Scope is restricted, bringing a [x2b] disclaimer or withdrawal. [x3] The auditor divides responsibility, citing [x3b] another firm's ICFR report. [x4] Or management adds extra info, like fixes made [x4b] after year-end. [incomp] Check [ti1a] an incomplete report first. [ic1] If Panda omits a required item like the [ic1b] framework name, [ic2] we add an [ic2b] explanatory paragraph explaining why, [ic3] without changing the [ic3b] ICFR opinion itself. [scop] Next, watch [ti1b] scope restrictions. [sc1] If management bars testing at a [sc1b] 40% subsidiary, [sc2] there's no qualified ICFR opinion: [sc3] you must [sc3b] disclaim on ICFR or [sc3c] withdraw. [div] When [ti1c] dividing responsibility on ICFR, [dv1] another firm audited a [dv1b] subsidiary's ICFR. [dv2] We name that firm, state [dv2b] the portion it audited, [dv3] and stay [dv3b] unqualified if both reports are clean. [jan] Now check [ti2] a January fix. [t0] Panda's year ends December 31, Year 2. [t1] On December 31, the [t1b] weakness exists. [t2] Management [t2b] fixes it in January [t3] before our February report. [t4] Because the opinion speaks as of December 31, Year 2 ICFR stays [t4b] adverse. [disc] And what about [ti3] January's fix in management's report? [j1] Management may describe its [j1b] corrective actions. [j2] Did we audit them? [j2b] No. [j3] So our ICFR report must [j3b] disclaim an opinion on that additional information.

## How the two opinions relate (relate)

```screen
strip 3
# Step 1: expand __@ti1 substantive testing__
[left 52]
columns h=430
- @c1 Planned tests | ((@c1b=black 35))
- @c2 After weakness | ((@c2b 190))
[right]
cap Inventory tested after ICFR weakness
list plain
- @p1 Revisit __@p1b* nature, timing, and extent__
- @p2 Shift testing __@p2b closer to year-end__
- @p3 Verify every valuation // write-down __@p3b directly__
--- @three
# Three possible __@ti2 opinion pairings__
table tight Opinion on ICFR | Opinion on statements | Possible?
- @r1 Unqualified | Unqualified | __@r1b Yes__ (most common)
- @r2 __@r2a=yellow Adverse__ | __@r2b* Unqualified__ | __@r2c* Yes__ (expanded tests)
- @r3 __@r3a=yellow Adverse__ | __@r3b=yellow Qualified or adverse__ | __@r3c Yes__ (uncorrected error)
--- @caseb
# Case A: errors fixed, __@ti3 statements stay clean__
[left 38]
image warehouse 1:1 w=440
[right]
note @cb1 Expanded tests find $1.2M error ;; Panda Equipment Co. __@cb1b corrects it__ // before year-end statements issue
note @cb2 Financial statement opinion ;; __@cb2b* Unqualified__ (numbers are now fair)
note @cb3 ICFR opinion ;; Still __@cb3b=yellow* adverse__ (controls missed it!)
--- @casec
# Case B: management refuses to fix __@ti4 $1.2 million__
fork
- @cc1 Did a material weakness exist at year-end? ;; Unreviewed valuation controls | No > Unqualified ICFR
- @cc2 Are the statements fairly presented? ;; $1.2M error stays uncorrected (not pervasive) | @cc3 No > __@cc3b=yellow* Qualified statements__ + __@cc3c=yellow* Adverse ICFR__
- (end) Unqualified statements + Adverse ICFR
--- @ind
# Why fixing the error __@ti4b does not fix ICFR__
cards h=220
- @in1 ![report] Correcting the numbers ;; Fixes the __@in1b* financial statements__ // (unqualified opinion)
- @in2 ![open-dock] The control still failed ;; Auditor-caught material error is // an __@in2b=yellow* indicator of material weakness__
text @in3 Recording an audit adjustment never erases __@in3b* a year-end control failure__
--- @sdmw
# Contrast: __@ti5 significant deficiency__ vs. material weakness
strip done 3 @sm3 Separate answers
buckets h=190
- @sm1 ![review-talk] Significant deficiency only
  - @sm1a ICFR opinion stays __@sm1b* unqualified__
  - @sm1c Written notice to __@sm1d audit committee__
- @sm2 ![locked-files] Material weakness
  - @sm2a ICFR opinion turns __@sm2b=yellow* adverse__
  - @sm2c Disclosed publicly + __@sm3* expanded tests__
```

Now trace how an adverse ICFR opinion relates to the statement opinion. It doesn't force a modified statement opinion. [c1] Instead, we revisit the [p1] [p1b] nature, timing, and extent of substantive tests. We jump from [c1b] 35 planned items [c2] to [ti1] [c2b] 190 items, [p2] test [p2b] closer to year-end, [p3] and verify valuation write-downs [p3b] directly. [three] That gives [ti2] three valid pairings. [r1] Unqualified on both: [r1b] yes, most common. [r2] [r2a] Adverse on ICFR with [r2b] unqualified statements: [r2c] yes, when expanded tests confirm the numbers. [r3] [r3a] Adverse on ICFR with [r3b] qualified or adverse statements: [r3c] yes, when a material error stays uncorrected. [caseb] Look at [ti3] Case A. [cb1] Expanded tests uncover a $1.2 million error, and Panda [cb1b] corrects it before issuing the statements. [cb2] The statement opinion is [cb2b] unqualified. [cb3] Yet ICFR stays [cb3b] adverse! [casec] Flip to [ti4] Case B: management refuses to fix that $1.2 million error. [cc1] The material weakness makes ICFR adverse. [cc2] The uncorrected, non-pervasive error [cc3] yields [cc3b] qualified statements plus [cc3c] adverse ICFR. [ind] Remember [ti4b] why fixing the error didn't save ICFR in Case A. [in1] Booking the adjustment fixes the [in1b] financial statements. [in2] Yet a material error our audit caught that controls missed is an [in2b] indicator of a material weakness. [in3] Adjusting entries never erase [in3b] a year-end control failure. [sdmw] Keep [ti5] significant deficiencies separate from material weaknesses: [sm1] a significant deficiency leaves ICFR [sm1a] [sm1b] unqualified and goes [sm1c] privately to the [sm1d] audit committee, while [sm2] a material weakness turns ICFR [sm2a] [sm2b] adverse, goes [sm2c] public, and drives [sm3] expanded tests.

## Combined report or two separate reports (format)

```screen
strip 4
# PCAOB format: __@ti1 one report or two__
svg h=560
<g style="font-family:'Source Serif 4',serif;font-size:28px">
<rect x="0" y="0" width="660" height="540" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" />
<text x="330" y="44" text-anchor="middle" font-weight="500" hl="cb0*">Combined Report</text>
<path class="gr" d="M36 62H624" />
<rect x="36" y="88" width="588" height="150" rx="8" fill="var(--tint)" data-at="cb1" />
<text x="58" y="132" font-weight="500" data-at="cb1">Opinion on Financial Statements</text>
<text x="58" y="176" class="ax" data-at="cb1">Unqualified: "present fairly"</text>
<rect x="36" y="258" width="588" height="150" rx="8" fill="var(--track)" data-at="cb2" />
<text x="58" y="302" font-weight="500" data-at="cb2">Opinion on ICFR</text>
<text x="58" y="346" class="ax" data-at="cb2">Adverse: "has not maintained"</text>
<text x="330" y="484" text-anchor="middle" font-weight="500" data-at="cb3" hl="cb3b*">One date: February 25, Year 3</text>
<rect x="820" y="0" width="700" height="250" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" />
<text x="1170" y="44" text-anchor="middle" font-weight="500" hl="sp1*">Report 1: Financial Statements</text>
<path class="gr" d="M856 62H1484" />
<text x="856" y="112" data-at="sp1">Unqualified opinion on Year 2</text>
<text x="856" y="158" class="ax" data-at="sp2" hl="sp2b*">Refers to the separate ICFR report</text>
<text x="856" y="214" font-weight="500" data-at="sp4">February 25, Year 3</text>
<rect x="820" y="290" width="700" height="250" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" />
<text x="1170" y="334" text-anchor="middle" font-weight="500" hl="sp3*">Report 2: Internal Control (ICFR)</text>
<path class="gr" d="M856 352H1484" />
<text x="856" y="402" data-at="sp3">Adverse opinion on Year 2 ICFR</text>
<text x="856" y="448" class="ax" data-at="sp3b" hl="sp3c*">Refers to statement report + impact</text>
<text x="856" y="504" font-weight="500" data-at="sp4" hl="sp4b*">Same date: February 25, Year 3</text>
</g>
--- @xref
# What the __@ti2 separate adverse ICFR report__ adds
[left 58]
doc Separate Report on ICFR
- @x1 Refers to our __@x1b=line statement report__...
- @x2 Weakness was __@x2b=line considered in__
- @x2 __@x2b+0.3=line setting audit tests__...
- @x3 Does __@x3b=line not affect__ our opinion.
[right]
note @x1 Mutual reference ;; Each separate report // __@x1c* cites the other__
note @x3 Adverse extra line ;; States whether weakness // __@x3c* affected statements__
--- @same
# Why both reports __@ti3 share the exact same date__
[left 38]
image signs-report 1:1 w=440
[right]
big @sd February 25, Year 3
list plain
- @sd1 Integrated audit means both audits // are __@sd1b* planned and performed together__
- @sd2 Evidence in one audit __@sd2b informs the other__
- @sd3 Both audits finish together: // __@sd3b=yellow* never different dates__
--- @noni
# What about a __@ti4 private company__?
strip done 4 @ni3 Same date
[left 38]
image checklist 1:1 w=440
[right]
note @ni1 Not required by SOX ;; Private companies are outside // Section 404(b)
note @ni2 Optional under AICPA (GAAS) ;; Can engage an integrated audit // (common for __@ni2b regulated banks__)
text @ni3 Follows the __@ni3b* same integrated model__: // adverse ICFR can pair with clean statements
```

Finally, how do we present both opinions? PCAOB allows [ti1] one combined report or two separate reports. [cb0] On the left is a combined report: [cb1] Opinion on Financial Statements, [cb2] Opinion on ICFR, [cb3] carrying [cb3b] one date, February 25, Year 3. [sp1] On the right are two separate reports. Report 1 covers the statements [sp2] and [sp2b] refers to the separate ICFR report. [sp3] Report 2 covers ICFR [sp3b] and [sp3c] refers back to the statement report. [sp4] Both carry the [sp4b] exact same date. [xref] Look at what the [ti2] separate adverse ICFR report adds. [x1] [x1c] Each separate report cites the other, pointing to [x1b] our financial statements report. [x2] Because ICFR is adverse, it also explains the weakness was [x2b] considered in determining the nature, timing, and extent of our audit tests, [x3] and states whether it affected that opinion, typically that it [x3b] does not affect [x3c] our report on the statements. [same] Why must both reports [ti3] share the exact same date? [sd] Say February 25, Year 3. [sd1] Both audits are [sd1b] planned and performed together, [sd2] evidence from one [sd2b] informs the other, [sd3] and they finish together, so they [sd3b] never carry different dates. [noni] One quick note on a [ti4] private company. [ni1] SOX doesn't require an ICFR audit for private firms, [ni2] yet a nonissuer may voluntarily engage one under AICPA standards, GAAS, common for [ni2b] regulated banks, [ni3] using the [ni3b] same integrated model.

## Adverse ICFR on one screen (recap)

```screen
strip off
# __@ti1 Adverse ICFR__, six rules to keep
recap
- @r1 :shield-alert: Three opinions | Unqualified, __@z1=yellow* adverse__, or disclaimer
- @r2 :file-warning: Adverse items | __@z2* Define__, state found, and __@z2b* identify__
- @r3 :calendar-x: January fix | Still __@z3=yellow* adverse__; __@z3b* disclaim__ on fixes
- @r4 :search-check: Split opinions | Adverse ICFR + __@z4* clean statements__
- @r5 :link: Two reports | Cross-reference + __@z5* statement impact__
- @r6 :calendar-check: Report dating | Combined or separate: __@z6* same date__
```

Here are the six rules for [ti1] an adverse ICFR report on one screen. [r1] Only three ICFR opinions exist: unqualified, [z1] adverse for any material weakness, or disclaimer for a scope limit, never qualified. [r2] An adverse ICFR report [z2] defines a material weakness, states one was found, and [z2b] identifies it, or describes it if management left it out. [r3] Fixing a weakness in January leaves December 31 [z3] adverse, and the auditor [z3b] disclaims an opinion on management's corrective actions. [r4] Adverse ICFR can pair with [z4] unqualified statements after expanded substantive tests. [r5] Separate reports refer to each other, and adverse ICFR states the [z5] impact on the statement opinion. [r6] And combined or separate, both opinions carry [z6] the exact same date.

## Where to go next (outro)

Separating whether controls could fail from whether the numbers actually failed unlocks every integrated-audit reporting question. [links] Read the full chapter free on cpabear.com, along with practice questions and a simulation. [next] Next, we'll compare two years of financial statements side by side and see what changes when accounting methods shift. [date] See you there.
