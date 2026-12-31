---
number: 15.11
title: The schedule of // federal awards
subtitle: Whose spending counts, clusters, and a program-specific audit
bear: high-five
voice: Rob
spoken: shine
strip: Threshold | Subrecipient | SEFA | Clusters
links: Uniform Guidance for Single Audits: the full chapter, practice questions, and a simulation
---

## One schedule drives the whole audit (hook)

```screen
# Every single audit starts with __@ti1 one schedule__
[left 38]
image government 1:1 w=480
[right]
big @sf Schedule of Expenditures // of Federal Awards (SEFA)
list plain
- @tr Decides if a __@tr2* single audit__ // starts at $1,000,000
- @gr Groups grants into __@gr2* clusters__ // to pick major programs
--- @qs
# Three traps the exam tests __@ti2 most__
cards h=200
- @q1 ![assets] __@q1b* What counts__ ;; Loans, food, unspent // grants, vendor fees
- @q2 ![handshake] __@q2b* Whose spending__ ;; Subrecipient vs. // contractor rules
- @q3 ![class-supplies] __@q3b* One program__ ;; When one program // skips a single audit
--- @who
# Who follows the __@ti3 Uniform Guidance__?
[left 38]
image yellow-book-four-pillars 1:1 w=460
[right]
big @ug Non-federal entities
list
- (v@w1) @w1 __@w1b* Governments, tribes, // universities, nonprofits__
- (x@w2) @w2 __@w2b=yellow* For-profit companies__ // __@w2c=yellow are never covered__
--- @below
# Below $1,000,000? __@ti4 Keep records__
[left 38]
image filing-cabinet 1:1 w=460
[right]
big @rc Exempt from single audit
list ticks
- @rc1 No single audit required // for that fiscal year
- @rc2 Keep records available for // __@rc3* GAO__ and federal agencies
```

Every single audit under the Office of Management and Budget's Uniform Guidance starts with [ti1] one schedule: [sf] the Schedule of Expenditures of Federal Awards, or SEFA. [tr] Its total decides whether an entity needs a [tr2] single audit at $1,000,000. [gr] And how it [gr2] groups grants into clusters controls which programs get audited. [qs] Three questions trip candidates up [ti2] most often. [q1] First, [q1b] which items count toward $1,000,000, including donated food and loans? [q2] Second, [q2b] whose spending counts when money goes to a subrecipient or a contractor? [q3] Third, when can an auditee with [q3b] one program pick a program-specific audit? [who] First, check who follows [ti3] the Uniform Guidance. [ug] [w1] It covers [w1b] governments, tribes, universities, and nonprofits. [w2] [w2b] For-profit companies [w2c] are never covered, even on $5,000,000 federal contracts. [below] Below $1,000,000? [ti4] Keep records. [rc] You are exempt for that year, [rc1] with no single audit required, [rc2] yet must keep records open for federal agencies and the Government Accountability Office, or [rc3] GAO. [title] In this video, we'll compute [thresh] Bruin Community Foundation's threshold total, split [subcon] Panda County's subrecipient and contractor payments, build [sefa] the federal awards schedule and its opinion, test [clust] Bruin University's clusters, and run the gates for [progspec] a program-specific audit.

## What counts toward $1,000,000? (thresh)

```screen
strip 1
# Only federal awards __@ti1 expended__ count
[left 38]
image foundation-grant 1:1 w=460
[right]
big @br Bruin Community Foundation
list plain
- @aw Awarded but unspent: // __@aw2=yellow does not count__
- @th Current Uniform Guidance // threshold: __@th2* $1,000,000__
text @old Old guides show $750,000; // __@old2* use $1,000,000__
--- @items
# Four items that __@ti2 clearly count__
table Year 1 federal activity | Amount | Counts?
- @i1 Direct federal grants expended | $380,000 | @i1b __@i1b Yes__
- @i2 State pass-through grant expended | 270,000 | @i2b __@i2b Yes__
- @i3 Donated food (fair market value) | 140,000 | @i3b __@i3b Yes__
- @i4 New federal loans made in Year 1 | 110,000 | @i4b __@i4b Yes__
--- @loan0
# Tricky item one: __@ti5 earlier federal loans__
[left 38]
image assets 1:1 w=460
[right]
big @j1 Beginning loan balance: ((@j1a $250,000))
list plain
- @j1b Earlier loans that still carry // __@j1c* continuing compliance__ rules
- @j1d Counts toward threshold: __@j1e* Yes__
--- @no0
# Two items that __@ti3=yellow do not count__
table Excluded Year 1 item | Amount | Why excluded
- @j2 Unspent grant awarded late | $600,000 | __@j2b=yellow* Not expended__ yet
- @j3 Vendor fees under county grant | 190,000 | __@j3b=yellow* Contractor sale__, not award
--- @sum
# The prior loan balance __@ti4 crosses $1,000,000__
bridge h=340 $
- @s1 (start) Grants, food, // and new loans | 900000
- @s2 Prior loans with // compliance rules | +250000
- @s3 (total) Total expended | 1150000
--- @req0
strip done 1 @d1 $1,150,000 expended
# Result for __@ti6 Bruin Community Foundation__
[left 38]
image report 1:1 w=460
[right]
big @d1 Single audit required
list ticks
- @d1a Expended: ((@d1c $1,150,000)) // (over $1,000,000)
- @d1b Prior compliance loans pushed // the total __@d1d* past the line__
```

Start with [br] Bruin Community Foundation, a nonprofit in Year 1. [ti1] The trigger is federal awards expended during the fiscal year, never amounts awarded or received. [aw] Unspent grant awards [aw2] do not count. [th] Under the current Uniform Guidance, the threshold is [th2] $1,000,000. [old] Older guides show $750,000, so [old2] use $1,000,000. [items] First, check [ti2] four items that count. [i1] Direct federal grants expended of $380,000: [i1b] yes. [i2] A state pass-through grant expended for $270,000: [i2b] yes. [i3] Federal food commodities at fair market value when received, $140,000: [i3b] yes. [i4] New federal loans made in Year 1 of $110,000: [i4b] yes. [loan0] Now watch [ti5] earlier federal loans. [j1] Bruin has a [j1a] $250,000 beginning balance of prior loans [j1b] that still carry [j1c] continuing compliance requirements. [j1d] Do they count? [j1e] Yes! [no0] Now check [ti3] two items that do not count. [j2] An unspent $600,000 grant awarded late in Year 1 is [j2b] not expended. [j3] Fees of $190,000 earned as a training vendor under a county grant are a [j3b] contractor sale, not a federal award. [sum] Watch the bridge [ti4] cross $1,000,000. [s1] Grants, food, and new loans total $900,000, still under the line. [s2] Adding $250,000 of prior compliance loans [s3] brings total expenditures to $1,150,000. [req0] So the result for [ti6] Bruin is clear: [d1] a single audit is required, [d1a] at [d1c] $1,150,000 expended, [d1b] because prior compliance loans pushed it [d1d] past the line.

## Subrecipients and contractors (subcon)

```screen
strip 2
# Substance decides: __@ti1 subrecipient or contractor__?
[left 38]
image handshake 1:1 w=460
[right]
big @sb Pass-through entity decides
list plain
- @f1 __@f1b* Substance__ over agreement label
- @f2 __@f2b No single clue__ settles it
- @f3 One entity can be a __@f3b subrecipient__ // here and a __@f3c contractor__ elsewhere
--- @tbl1
# First two clues that __@ti2 separate them__
table Subrecipient | Contractor
- @t1 Decides __@t1b* eligibility__ | Sells in __@t1c normal business__
- @t2 Measured by __@t2b program goals__ | Sells to __@t2c many buyers__
--- @tbl2
# Next two clues that __@ti6 separate them__
table Subrecipient | Contractor
- @t3 Makes __@t3b* program decisions__ | Works in __@t3c competitive market__
- @t4 Follows __@t4b program rules__ | Ancillary; __@t4c no program rules__
--- @sub1
# Follow __@ti3 Panda County's__ grant: Bruin
[left 38]
image workshop 1:1 w=460
[right]
big @b1 Bruin Community Foundation
list ticks
- @b1a Receives __@b1b $520,000__ to pick // trainees and design courses
- @b1c Verdict: __@b1d* Subrecipient__ // (counts __@b1e* $520,000__)
--- @sub2
# Next payment under __@ti7 the same grant__
[left 38]
image software-box 1:1 w=460
[right]
big @b2 Polar Tech Inc.
list plain
- @b2a Receives __@b2b $160,000__ for software // sold to many counties
- @b2c Verdict: __@b2d* Contractor__ // (counts __@b2e=yellow* $0__)
--- @both
# Now check __@ti4 Panda County's own__ total
table Panda County Year 1 grant | Amount | Counts?
- @c1 County staff running program | $420,000 | @c1b Yes
- @c2 To subrecipient (Bruin) | 520,000 | @c2b __@c2b* Yes__
- @c3 To contractor (Polar Tech Inc.) | 160,000 | @c3b __@c3b* Yes__
- @c4 Unspent grant cash | 500,000 | @c4b __@c4b=yellow No__
--- @side
strip done 2 @d2 Pass-through counts both
# Who counts __@ti5 how much__?
cards h=190
- @sd1 ![government] Panda County ;; __@sd1b* Pass-through__ counts // __@sd1c* both: $1,100,000__
- @sd2 ![workshop] __@sd2b Bruin Foundation__ ;; Subrecipient counts // __@sd2c* $520,000__
- @sd3 ![software-box] __@sd3b Polar Tech Inc.__ ;; Contractor counts // __@sd3c=yellow* $0__
```

When a government passes grant money to another group, it is a federal award to that group only if it is a [ti1] subrecipient, not a contractor. [sb] The pass-through entity judges this: [f1] [f1b] substance beats contract labels, [f2] [f2b] no single clue settles it, [f3] and one group can be a [f3b] subrecipient on one grant and a [f3c] contractor on another. [tbl1] Check the first two clues that [ti2] separate them. [t1] A subrecipient decides [t1b] eligibility, while a contractor sells in [t1c] normal business. [t2] A subrecipient is measured by [t2b] program goals, while a contractor sells to [t2c] many buyers. [tbl2] Now check the next two clues that [ti6] separate them. [t3] A subrecipient makes [t3b] program decisions, while a contractor works in a [t3c] competitive market. [t4] A subrecipient follows [t4b] program compliance rules, while a contractor supplies ancillary goods with [t4c] no program rules. [sub1] Apply that to [ti3] Panda County's $1,600,000 job-training grant. [b1] Bruin Community Foundation [b1a] gets [b1b] $520,000 to pick trainees and design courses: [b1c] a [b1d] subrecipient counting [b1e] $520,000 toward its own threshold. [sub2] Next under [ti7] the same grant, [b2] Polar Tech Inc. [b2a] gets [b2b] $160,000 for off-the-shelf software sold to many counties: [b2c] a [b2d] contractor counting [b2e] zero. [both] Now check [ti4] Panda County's side. [c1] County staff salaries of $420,000: [c1b] yes. [c2] The $520,000 to Bruin: [c2b] yes. [c3] The $160,000 to Polar Tech Inc.: [c3b] yes! [c4] The $500,000 still unspent: [c4b] no. [side] Lock in [ti5] both sides. [sd1] Panda County is the [sd1b] pass-through and counts [sd1c] both payments, $1,100,000 total; [sd2] [sd2b] Bruin counts [sd2c] $520,000; [sd3] [sd3b] Polar Tech Inc. counts [sd3c] zero. [d2] Pass-through entities always count both.

## Building and auditing the SEFA (sefa)

```screen
strip 3
# __@ti1 The auditee__ prepares the SEFA
[left 38]
image typing 1:1 w=460
[right]
big @pr First three required items
list ticks
- @p1 Programs by federal agency with // __@p1b* Assistance Listing Number__ (old CFDA)
- @p2 Pass-through entity // __@p2b name and award number__
- @p3 Total federal awards // __@p3b expended__ per program
--- @p4b
# The other __@ti2 three SEFA items__
[left 64]
doc Schedule of Federal Awards ;; Panda County, Year 1
- @d1 Assistance Listing 17.258 | $1,100,000
- @d2 To subrecipients | __@d2b* $520,000__
- @d3 Loan balances | __@d3b* Year-end note__
- @d4 Indirect rate: __@d4b* 15% de minimis__
[right]
note @dm De minimis rate ;; __@dm2* 15%__ under current // rules (was 10%)
--- @lndf
# Watch the __@ti4 two loan balances__
buckets h=160
- @ln1 ![assets] __@ln1b* Threshold test ($1,000,000)__
  - New Year 1 loans
  - Plus __@ln1c* beginning balance__ // with continuing compliance
- @ln2 ![notes] __@ln2b* SEFA footnote disclosure__
  - Loan and guarantee balances // __@ln2c* outstanding at year-end__
--- @opn
# How the auditor reports on __@ti3 the SEFA__
[left 38]
image report 1:1 w=460
[right]
big @au Audited by Bruin Partners LLP
list ticks
- @a1 Express an // __@a1b* "in relation to" opinion__
- @a2 Fairly stated in relation to // __@a2b* financial statements as a whole__
- @a3 Same supplementary-information // approach under __@a3b AICPA GAAS__
--- @nop
strip done 3 @dn3 "In relation to" opinion
# Three wrong exam answers on __@ti5=yellow SEFA reporting__
list x
- @a4 Stand-alone opinion at __@a4b=yellow lower materiality__
- @a5 __@a5b=yellow Negative assurance__ (review wording)
- @a6 __@a6b=yellow No report__ because management prepared it
text @dn3 SEFA gets an __@dn3b* "in relation to" opinion__
```

Who prepares the SEFA? [ti1] Always the auditee, never the auditor. [pr] Learn its six required items, three at a time. [p1] First, each program grouped by federal agency with its [p1b] Assistance Listing Number, formerly the {CFDA|C F D A} number. [p2] Second, for pass-through awards, the pass-through entity's [p2b] name and award number. [p3] Third, total federal awards [p3b] expended per program. [p4b] Look at [ti2] the other three on Panda County's SEFA. [d1] Under Assistance Listing 17.258, [d2] fourth, show amounts [d2b] passed through to subrecipients, here $520,000. [d3] Fifth, disclose loan balances [d3b] outstanding at year-end. [d4] Sixth, note significant accounting policies and whether the auditee elected the [d4b] 15% de minimis indirect cost rate, [dm] for eligible entities without a negotiated rate, [dm2] raised from 10%. [lndf] Don't blur [ti4] the two loan figures. [ln1] [ln1b] The $1,000,000 threshold counts new loans plus the [ln1c] beginning balance of prior compliance loans. [ln2] [ln2b] The SEFA notes report loan balances [ln2c] outstanding at year-end. [opn] Next, how does [au] Bruin Partners {LLP|L L P} report on [ti3] the SEFA? [a1] We give an [a1b] "in relation to" opinion: [a2] fairly stated in relation to the [a2b] financial statements as a whole, [a3] following supplementary-information rules under [a3b] AICPA GAAS. [nop] Reject [ti5] three classic traps: [a4] it is not a stand-alone opinion at [a4b] lower materiality, [a5] not [a5b] negative assurance, [a6] and never [a6b] no report just because management prepared it. [dn3] Always an [dn3b] "in relation to" opinion.

## Clusters count as one program (clust)

```screen
strip 4
# Three kinds of __@ti1 program clusters__
cards h=190
- @k1 ![funded-research-lab] __@k1b* R&D cluster__ ;; Research grants // __@k1c across agencies__
- @k2 ![student] __@k2b* SFA cluster__ ;; Student financial aid // programs grouped
- @k3 ![government] __@k3b* Other clusters__ ;; Named by __@k3c OMB__ // or __@k3d state-designated__
--- @tier
# Find Bruin University's __@ti2 Type A line__
[left 38]
image university 1:1 w=460
[right]
big @bu Bruin University: $12,000,000
list plain
- @tr1 Total tier: // __@tr1b $1,000,000 to $34,000,000__
- @tr2 Type A threshold: // __@tr2b* $1,000,000__
--- @col
# Add up the cluster __@ti6 before__ the Type A test
columns h=300 $
- @c1 gray Aid 1 | 650000
- @c2 gray Aid 2 | 500000
- @c3 gray Aid 3 | 350000
- @c4 green SFA cluster | 1500000
text @cl Alone: __@cl2 Type B__ each. Together: __@cl3* one Type A program__
--- @uni
# Count __@ti3 Type A programs__ for Bruin University
table Type A programs ($1,000,000 line) | Expended | Class
- @u1 R&D cluster (15 grants, 4 agencies) | $5,400,000 | @u1b __@u1b* Type A (1)__
- @u2 SFA cluster (3 student aid grants) | 1,500,000 | @u2b __@u2b* Type A (2)__
- @u3 Teacher training grant | 1,800,000 | @u3b __@u3b* Type A (3)__
--- @unb
# Now check Bruin University's __@ti4 Type B programs__
table Type B programs ($1,000,000 line) | Expended | Class
- @u4 Library services grant | $900,000 | @u4b __@u4b=yellow* Type B__ (under $1M)
- @u5 Twelve small grants (under $300k) | 2,400,000 | @u5b Type B
--- @clsum
strip done 4 @d4 Cluster = one program
# One cluster equals __@ti5 one major program__
[left 38]
image funded-research-lab 1:1 w=460
[right]
big @d4 Total Type A programs: three
list ticks
- @d4a Add cluster grants before // testing the __@d4b* Type A line__
- @d4c If selected as major, audit the // cluster as __@d4d* one major program__
```

Some federal programs share compliance rules so closely that the Uniform Guidance groups them into a [ti1] cluster of programs. There are three kinds. [k1] First, the [k1b] Research and Development, or R&D, cluster: all R&D grants form one cluster even [k1c] across federal agencies. [k2] Second, the [k2b] Student Financial Assistance, or {SFA|S F A}, cluster. [k3] Third, [k3b] other clusters named by the Office of Management and Budget, or [k3c] OMB, in the Compliance Supplement or [k3d] designated by a state. [tier] Before testing clusters, find [ti2] Bruin University's Type A line. [bu] It spends $12,000,000 total, [tr1] inside the [tr1b] $1,000,000 to $34,000,000 tier, [tr2] setting its Type A threshold at [tr2b] $1,000,000. [col] Now [ti6] add up the cluster before testing Type A. [c1] Its three student aid grants spend $650,000, [c2] $500,000, [c3] and $350,000. [cl] Alone, each is [cl2] Type B. [c4] Added together as the {SFA|S F A} cluster, they hit $1,500,000, creating [cl3] one Type A program. [uni] Count [ti3] Bruin University's Type A programs. [u1] The R&D cluster of 15 grants from 4 agencies totals $5,400,000: [u1b] Type A number one, even though no single grant exceeds $550,000. [u2] The {SFA|S F A} cluster totals $1,500,000: [u2b] Type A number two. [u3] The teacher training grant is $1,800,000: [u3b] Type A number three. [unb] Check the [ti4] Type B programs. [u4] The $900,000 library grant is [u4b] Type B under the $1,000,000 line, trapping anyone thinking of $750,000. [u5] And twelve small grants totaling $2,400,000 are [u5b] Type B. [clsum] So [d4] Bruin University has three Type A programs: [d4a] sum each cluster before checking the [d4b] Type A line, [d4c] and remember [ti5] a selected cluster is audited as [d4d] one major program.

## Program-specific audits (progspec)

```screen
strip off
# Can an auditee skip a __@ti0 full single audit__?
[left 38]
image three-gates 1:1 w=460
[right]
big @ps0 Program-specific audit
list plain
- @ps1 Narrower option at or // above __@ps1b $1,000,000__
- @ps2 Allowed only after passing // __@ps2b* three strict gates__
--- @gates
# When is a __@ti1 program-specific audit__ allowed?
fork
- @f1 Expended under __@f1b only one federal program__? | @f1n No > __@f1x=yellow Must do single audit__
- @f2 Rules leave out a __@f2b required FS audit__? | @f2n No > __@f2x=yellow Must do single audit__
- @f3 If R&D: __@f3a same agency__ + __@f3b* advance approval__? | @f3n No > __@f3x=yellow Must do single audit__
- @f4 (end) __@f4b* Eligible__ for a program-specific audit
--- @chk1
# Test two nonprofits spending __@ti2 $1,300,000__
buckets h=170
- @t1 ![class-supplies] __@t1b* Eligible (YES)__
  - Panda Health Foundation
  - 1 federal grant, // no FS audit required
- @t2 ![signing-no] __@t2b=yellow* Not eligible (NO)__
  - Adds $50,000 from a // __@t2c=yellow second federal program__
  - Must have a single audit
--- @chk2
# Two more requests that __@ti4=yellow fail__
table Entity ($1,300,000 expended) | Result
- @t3 One grant whose statute requires an FS audit | @t3b __@t3b=yellow* Single audit required__
- @t4 R&D grants from 3 agencies, no advance approval | @t4b __@t4b=yellow* Single audit required__
note @rdn R&D requires __@rdn2* same agency__ (and pass-through) // plus __@rdn3* advance approval__
--- @skip
# What a program-specific audit __@ti3 skips__
[left 38]
image class-supplies 1:1 w=460
[right]
list x
- @v1 Auditing the entity's // __@v1b complete financial statements__
- @v2 Running the four-step // __@v2b major program selection__
--- @cov
# What a program-specific audit __@ti5 reports on__
[left 38]
image report 1:1 w=460
[right]
big @v3 Strictly that one program
list ticks
- @v3a Program's financial statements // (__@v3b* at minimum, expenditure schedule__)
- @v3c __@v3d* Internal control__ over the program
- @v3e __@v3f* Compliance__ with program rules
```

Finally, suppose an auditee asks to skip a [ti0] full single audit. [ps0] A program-specific audit is [ps1] a narrower option at or above [ps1b] $1,000,000, [ps2] allowed only after passing [ps2b] three strict gates. [gates] [ti1] Walk through those gates. [f1] First, does it expend federal awards under [f1b] only one federal program? [f1n] No means [f1x] single audit. [f2] Second, do program statutes and terms leave out a [f2b] required financial statement audit? [f2n] If required, [f2x] single audit. [f3] Third, R&D is stricter: awards must come from the [f3a] same agency, or same pass-through, with [f3b] advance approval. [f3n] Otherwise, [f3x] single audit. [f4] Pass all gates and it is [f4b] eligible. [chk1] Test two nonprofits spending [ti2] $1,300,000. [t1] Panda Health Foundation spends it all under one grant requiring no financial statement audit: [t1b] eligible! [t2] Add $50,000 from a [t2c] second federal program: [t2b] not eligible, single audit required. [chk2] Check two more that [ti4] fail. [t3] One grant whose statute requires a financial statement audit: [t3b] single audit required. [t4] R&D grants from three agencies with no advance approval: [t4b] single audit required. [rdn] R&D demands [rdn2] the same agency plus [rdn3] advance approval. [skip] Notice what a program-specific audit [ti3] skips: [v1] auditing the entity's [v1b] complete financial statements [v2] and [v2b] major program selection. [cov] Instead, it [ti5] reports strictly on [v3] that one program: [v3a] program financial statements, [v3b] at minimum an expenditure schedule, [v3c] [v3d] internal control, [v3e] and [v3f] compliance with program rules.

## The whole thing on one screen (recap)

```screen
strip off
# The schedule of federal awards
recap
- @r1 :gauge: $1,000,000 trigger | __@r1b* Expended__ grants, food, __@r1c new + prior loans__
- @r2 :ban: Excluded items | Unspent grants, __@r2b=yellow* vendor fees__, for-profits
- @r3 :split: Subrecipient | __@r3b* Subrecipient counts__; county counts __@r3c* both__
- @r4 :file-check: SEFA & opinion | __@r4b* Auditee prepares__ (__@r4d 15%__); __@r4c* "in relation to"__
- @r5 :boxes: Clusters | R&D, SFA, others: each is __@r5b* one program__
- @r6 :target: Program-specific | __@r6b* One program__, no FS audit; __@r6c R&D approval__
```

Lock in these six rules. [r1] The $1,000,000 trigger counts [r1b] expended grants and fair value food, [r1c] plus new loans and prior compliance loan balances. [r2] Unspent grants, [r2b] contractor vendor fees, and for-profit companies do not count. [r3] A [r3b] subrecipient counts its share, a contractor counts zero, and the pass-through entity counts [r3c] both. [r4] The [r4b] auditee prepares the SEFA with Assistance Listing Numbers, subrecipients, year-end loans, and the [r4d] 15% de minimis note, while the auditor gives an [r4c] "in relation to" opinion. [r5] R&D across agencies, {SFA|S F A}, and other clusters each count as [r5b] one program. [r6] And a program-specific audit requires [r6b] one program with no required financial statement audit, plus same agency and [r6c] advance approval for R&D.

## Where to go next (outro)

Getting the federal awards schedule total, subrecipients, and clusters right sets up every single audit calculation that follows. [links] The full chapter on Uniform Guidance for Single Audits is free on cpabear.com, along with practice questions and a simulation. [next] In the next video, we move to attestation reports and write the exact report on a forecast, a projection, or pro forma financial statements. [date] See you there.
