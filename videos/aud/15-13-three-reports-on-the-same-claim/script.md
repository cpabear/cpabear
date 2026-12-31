---
number: 15.13
title: Three reports // on the same claim
subtitle: An examination, a review, and agreed-upon procedures, sentence by sentence
bear: painting
voice: Rob
spoken: shine
links: Sample Accountant's Reports: the chapter and practice questions
---

## One claim, three levels of assurance (hook)

```screen
# Same claim, __@ti1 three different lenses__
[left 40]
image attestation-three-lenses 4:3 w=540
[right]
big Attestation under AICPA SSAEs
list plain
- @ex __@ex2* Examination__ // reasonable assurance
- @rv __@rv2* Review__ // limited assurance
- @au __@au2* Agreed-upon procedures (AUP)__ // no assurance
small @std SSAEs: Statements on Standards for Attestation Engagements
--- @key
# One sentence gives __@ti2 every report away__
fork
- @q1 Says __@q1a=line "in our opinion"__? | @y1 Yes > __@y1a* Examination__ ;; Reasonable assurance
- @q2 Says __@q2a=line "not aware of any"__ // material modifications? | @y2 Yes > __@y2a* Review__ ;; Limited assurance
- @q3 (end) __@q3a* Agreed-upon procedures__ // Procedures and findings, no assurance
--- @grz
# Meet Grizzly Energy Co. and __@ti3 one claim__
[left 38]
image windmills 1:1 w=480
[right]
big Grizzly Energy Co.
list plain
- @cl Year 2 emissions schedule: ((@cl2 42,000 tons))
- @cr Measured against published // criteria in __@cr2 Note 1__
- @cp Independent Certified Public Accountant // (CPA): __@cp2 Birch & Burrow CPAs__
```

When a client makes a claim outside its financial statements, a CPA can report on that exact same claim through [ti1] three lenses. [std] Under the AICPA's Statements on Standards for Attestation Engagements, or SSAEs, [ex] an [ex2] examination gives reasonable assurance, [rv] a [rv2] review gives limited assurance, [au] and [au2] agreed-upon procedures, or AUP, give no assurance. [key] [ti2] One sentence gives each report away. [q1] [q1a] "In our opinion" [y1] means an [y1a] examination. [q2] [q2a] "Not aware of any" material modifications [y2] means a [y2a] review. [q3] A list of procedures and findings means [q3a] agreed-upon procedures. [grz] We will write all three reports on [ti3] one claim. [cl] Grizzly Energy Co. publishes a Year 2 greenhouse gas emissions schedule of [cl2] 42,000 metric tons, [cr] measured against published criteria in [cr2] Note 1. [cp] Our Certified Public Accountant, or CPA, firm is [cp2] Birch & Burrow CPAs. [title] In this video, we'll inspect [blocks] the shared foundation, read [exam] an examination report and [exvar] its key variations, compare [rvw] an attestation review, draft [aup] an agreed-upon procedures report, check [auprules] its limits and users, and line up [compare] all three side by side.

## The shared foundation of all three (blocks)

```screen
# Every SSAE report names __@ti1 three building blocks__
cards h=220
- @b1 ![power-plant] __@b1a* Subject matter__ ;; Year 2 emissions // schedule
- @b2 ![checklist] __@b2a* Criteria__ ;; Published rules // in Note 1
- @b3 ![boss] __@b3a* Responsible party__ ;; Grizzly Energy Co.'s // management
--- @sui
# Criteria must be __@ti2 suitable__ and available
list numbers
- @s1 __@s1a Relevant__ ;; Fits the emissions schedule
- @s2 __@s2a Objective__ ;; Free from bias
- @s3 __@s3a Measurable__ ;; Consistent results across measurers
- @s4 __@s4a Complete__ ;; Leaves out no relevant factor
- @s5 __@s5a* Available__ ;; Intended users can see them
--- @fal
# Missing a key factor fails __@ti4 completeness__
[left 38]
image tilted-scale 1:1 w=460
[right]
big What if Note 1 ignores natural gas?
list plain
- @f1 Gas makes up __@f1a 40% of energy used__
- @f2 Criteria fail __@f2a=yellow* completeness__
- @f3 CPA must __@f3a=yellow decline__ until Note 1 // includes gas or narrows the claim
--- @shr
# What all three SSAE reports __@ti3 share__
table tight Element | Exam | Review | AUP
- @t1 Report title | "Independent // __@t1a* Accountant's Report"__ | Same | Same
- @t2 Independence | __@t2a Required__ | __@t2b Required__ | __@t2c* Responsible party__
- @t3 Ethical line | __@t3a Required__ | Required | Required
- @t4 Assertion | Assertion-based | __@t4a Always__ | __@t4b=yellow Not required__
```

All three SSAE reports rest on [ti1] three building blocks. [b1] The [b1a] subject matter is the emissions schedule. [b2] The [b2a] criteria are in Note 1. [b3] The [b3a] responsible party is Grizzly Energy Co.'s management. [sui] A CPA accepts an examination or review only when criteria are [ti2] suitable and available: [s1] [s1a] relevant, [s2] [s2a] objective, [s3] [s3a] measurable, [s4] [s4a] complete, [s5] and [s5a] available to intended users. [fal] Test that rule. Suppose Note 1 measures electricity but ignores natural gas, [f1] [f1a] 40% of energy used. [f2] The criteria fail [ti4] [f2a] completeness, [f3] so the CPA must [f3a] decline until Note 1 covers gas or narrows the claim. [shr] Now look at what all three reports [ti3] share. [t1] Every one uses the title "Independent [t1a] Accountant's Report." [t2] Independence is [t2a] required in an exam, [t2b] required in a review, and required in AUP for the [t2c] responsible party, Grizzly Energy Co. [t3] Every report states we are [t3a] required to be independent. [t4] Where they split is the written assertion: a review [t4a] always needs one, while AUP [t4b] does not.

## Report 1: the examination, line by line (exam)

```screen
# Opening paragraph names __@ti1 all three blocks__
[left 60]
doc Independent Accountant's Report ;; Opening
- @e1 We have __@e1a=line examined__ the // Year 2 emissions schedule // of Grizzly Energy Co.
- @e2 Management is responsible under __@e2a=line Note 1__.
- @e3 Our job is to __@e3a=line express an opinion__.
[right]
note @e4 First lines ;; Subject, party, // criteria, and // __@e4a our role__
--- @scp
# Scope paragraph: __@ti2 reasonable assurance__
[left 60]
doc Independent Accountant's Report ;; Scope
- @p1 Conducted under __@p1a=line AICPA attestation standards__ // for __@p1b=line* reasonable assurance__.
- @p2 We assess __@p2a=line risks of material misstatement__.
- @p3 We obtain __@p3a=line sufficient appropriate evidence__.
[right]
note @p4 Highest level ;; Audit-grade work // under the __@p4a SSAEs__
--- @opi
# Closing sentence: __@ti3 a positive opinion__
[left 60]
doc Independent Accountant's Report ;; Opinion
- @o1 __@o1a=line* In our opinion__, the Year 2 schedule
- @o2 is presented __@o2a=line in accordance with Note 1__,
- @o2+0.1 __@o2b=line* in all material respects__.
[right]
note @o3 Compare to audit ;; __@o3a Note 1__ replaces // GAAP (Generally Accepted // Accounting Principles)
--- @two
# Report on the schedule, or __@ti4 the assertion__
buckets h=190
- @a1 ![report] On the __@a1a* subject matter__
  - @a2 "the schedule ... is // __@a2a presented in accordance__ // with the criteria"
- @a3 ![stamp] On management's __@a3a* assertion__
  - @a4 "management's assertion ... // is __@a4a* fairly stated__, // in all material respects"
text @dir In a __@di2* direct examination__, the CPA measures it: __@di3 no assertion needed__
--- @mod
# When something breaks in __@ti5 an examination__
table Problem found | Opinion | Reported on
- @m1 Material, not pervasive | __@m1a=yellow Qualified__ | __@m1b* Subject matter directly__
- @m2 Material and pervasive | __@m2a=yellow Adverse__ | __@m2b* Subject matter directly__
- @m3 Scope limitation | __@m3a=yellow Qualified or // disclaimer__ | Depends on pervasiveness
```

Read Report 1, the examination, paragraph by paragraph. [e1] Opening: we [e1a] examined Grizzly Energy Co.'s schedule, [e2] management is responsible under [e2a] Note 1, [e3] and our job is to [e3a] express an opinion. [e4] That names [ti1] all three blocks and [e4a] our role. [scp] Next, the scope paragraph. [p1] We followed [p1a] AICPA attestation standards to obtain [p1b] [ti2] reasonable assurance, [p2] assessing [p2a] risks of material misstatement [p3] to gather [p3a] sufficient appropriate evidence. [p4] It is the highest level under the [p4a] SSAEs. [opi] After the independence line comes [ti3] a positive opinion. [o1] [o1a] "In our opinion," the schedule is [o2] presented [o2a] in accordance with Note 1, [o2b] in all material respects. [o3] [o3a] Note 1 sits right where GAAP, or Generally Accepted Accounting Principles, sits in an audit. [two] With no misstatements, an assertion-based exam gives a choice: [a1] report on the [a1a] subject matter, saying [a2] it is [a2a] presented in accordance with criteria, [a3] or report on [ti4] [a3a] management's assertion, saying [a4] it is [a4a] fairly stated. [dir] In a [di2] direct examination, our firm does the measuring, so [di3] no written assertion is needed, though management still owns the subject matter. [mod] What if something breaks in [ti5] an examination? [m1] A material, non-pervasive misstatement gives a [m1a] qualified opinion, [m2] and a pervasive one gives an [m2a] adverse opinion, both stated [m1b] [m2b] directly on the subject matter, never on the assertion. [m3] A scope limitation brings a [m3a] qualified opinion or disclaimer.

## Criteria, limits, and who may read it (exvar)

```screen
# Measurement uncertainty gets __@ti1 its own paragraph__
[left 38]
image power-plant 1:1 w=460
[right]
big Significant inherent limitations
list plain
- @u1 Emissions factors rely on // __@u1a incomplete scientific data__
- @u2 Other acceptable methods give // __@u2a materially different amounts__
- @u3 Add an explanatory paragraph; // opinion stays __@u3a* unmodified__
--- @who
# Criteria availability decides __@ti2 who may use it__
buckets h=190
- @c1 ![windmills] Criteria are __@c1a* public__
  - @c2 Published in Note 1
  - @c3 __@c3a* General-use__ report
- @c4 ![locked-files] Criteria are __@c4a* confidential__
  - @c5 Private contract between // Grizzly Energy Co. and Kodiak Bank
  - @c6 Alert __@c6a=yellow* restricting use__ // to those specified parties
--- @oth
# When a second firm helps: __@ti3 two terms__
[left 38]
image handover 4:3 w=500
[right]
big SSAEs replaced "other practitioner"
list plain
- @h1 __@h1a* Participating practitioner__ // works __@h1b on the engagement team__ // under the partner's direction
- @h2 __@h2a* Referred-to practitioner__ // __@h2b outside the team__; separate // report you may refer to
```

Watch three details in an examination report. [u1] Emissions factors rely on [u1a] incomplete scientific estimates, [u2] so other acceptable methods could yield [u2a] materially different totals. [u3] Note 2 discloses that inherent limitation, so our report describes it in [ti1] its own paragraph while keeping the opinion [u3a] unmodified. [who] Second, criteria availability decides [ti2] who may read the report. [c1] Because Note 1 is [c1a] publicly available, [c2] any reader can inspect the rules, [c3] giving a [c3a] general-use report. [c4] If the criteria sit in a [c4a] confidential contract [c5] held only by Grizzly Energy Co. and Kodiak Bank, [c6] we add an alert [c6a] restricting use to those two parties. [oth] Third, when another firm assists on a subsidiary, know [ti3] two terms under current SSAEs. [h1] A [h1a] participating practitioner works [h1b] on your engagement team under the engagement partner's direction. [h2] A [h2a] referred-to practitioner works [h2b] outside your team and issues its own separate report that your report may refer to.

## Report 2: the review, line by line (rvw)

```screen
# Three sentences change in __@ti1 an SSAE review__
[left 60]
doc Independent Accountant's Report ;; SSAE Review
- @r1 Adds an __@r1a=line* informative summary__ of work done.
- @r2 Less in extent than an __@r2a=line examination__; // __@r2b=line no opinion__ is expressed.
- @r3 __@r3a=line* Not aware of any material modifications__ // needed for the schedule.
[right]
note @r4 Procedures ;; Mainly __@r4a inquiry__ // and __@r4b analytical // procedures__
--- @rul
# Three strict rules for __@ti2 an SSAE review__
cards h=200
- @k1 ![magnifier] __@k1a* Assertion-based__ ;; No direct review
- @k2 ![report] __@k2a* Qual or adverse__ ;; Directly on schedule
- @k3 ![signing-no] __@k3a=yellow* Withdraw__ ;; No disclaimer
--- @ban
# Three subjects a CPA may __@ti3=yellow never review__
cards h=210
- @n1 ![telescope] __@n1a=yellow* Prospective info__ ;; Forecasts and projections
- @n2 ![shield] __@n2a=yellow* Internal control__ ;; Controls over reporting
- @n3 ![gavel] __@n3a=yellow* Compliance__ ;; Laws or loan covenants
text @ok Emissions schedules and delivery stats __@ok2* can__ be reviewed
--- @vs
# Spot the difference: __@ti4 SSAE vs SSARS review__
table Feature | SSAE review | SSARS review
- @v1 Subject | Emissions or stats | Historical __@v1a statements__
- @v2 Title | "Independent // Accountant's Report" | "Independent Accountant's // __@v2a* Review Report"__
- @v3 Compares to | __@v3a* An examination__ | __@v3b* An audit__
- @v4 Work note | __@v4a* Informative summary__ | Inquiry and analytics
small @sr SSARS: Statements on Standards for Accounting and Review Services
```

Now switch to Report 2: an SSAE review on that same emissions schedule. [r4] We rely mainly on [r4a] inquiry and [r4b] analytical procedures. Look at [ti1] the three sentences that change. [r1] First, an SSAE review adds an [r1a] informative summary of the work performed. [r2] Second, it states the work is substantially less in extent than an [r2a] examination and [r2b] no opinion is expressed. [r3] Third, it ends with negative assurance: [r3a] not aware of any material modifications. [rul] Remember [ti2] three strict review rules. [k1] Reviews are [k1a] assertion-based only: no direct review. [k2] Material uncorrected misstatements bring a [k2a] qualified or adverse conclusion directly on the schedule. [k3] A scope limitation requires you to [k3a] withdraw, never disclaim. [ban] And the SSAEs ban reviews of [ti3] three subjects: [n1] [n1a] prospective information, [n2] [n2a] internal control, [n3] and [n3a] compliance. [ok] Emissions are none of those, so a review [ok2] is allowed. [vs] Watch [ti4] SSAE versus SSARS on the exam. [sr] A SSARS review, under Statements on Standards for Accounting and Review Services, covers [v1] historical [v1a] statements, [v2] puts [v2a] "Review" in the title, [v3] and compares itself to [v3b] an audit. An SSAE review compares itself to [v3a] an examination and adds an [v4] [v4a] informative summary of work performed.

## Report 3: agreed-upon procedures (aup)

```screen
# Kodiak Bank wants __@ti1 facts, not assurance__
[left 38]
image bank 1:1 w=460
[right]
big Agreed-Upon Procedures (AUP)
list plain
- @p1 __@p1a Engaging party__: Kodiak Bank // agrees to specific steps
- @p2 __@p2a Responsible party__: Grizzly Energy Co. // CPA independent of it
- @p3 Written assertion: __@p3a=yellow not required__
--- @ind
# Modified independence in __@ti5 AUP__
[left 38]
image client-visit 4:3 w=500
[right]
big Independent of responsible party only
list
- (v@i1) @i1 CPA's spouse owns 5% of // Kodiak Bank: __@i1b allowed__
- (x@i2) @i2 CPA's spouse owns 5% of // Grizzly Energy Co.: __@i2b=yellow* impaired__
--- @ack
# Opening: __@ti2 users take responsibility__
[left 60]
doc Independent Accountant's Report ;; AUP
- @d1 Performed __@d1a=line procedures enumerated below__.
- @d2 Kodiak Bank __@d2a=line* agreed to and acknowledged__ // they suit its intended purpose.
- @d3 __@d3a=line May not be suitable__ for other uses; // users decide if steps fit their needs.
[right]
note @d4 Flexible ;; Steps added until // __@d4a before report issue__
--- @fnd
# Procedures, findings, and __@ti3 no conclusion__
[left 60]
doc Procedures and Findings ;; AUP
- @f1 1. Compared 20 meter logs to schedule.
- @f2 __@f2a=line Two exceptions__: Plant 3 off __@f2b 410 tons__, // Plant 5 off __@f2c 95 tons__.
- @f3 Express __@f3b=line* no opinion or conclusion__; // extra steps __@f4a=line might find more__.
[right]
note @f5 Users decide ;; Readers draw __@f5a their // own conclusions__
--- @bad
# Cross out __@ti4=yellow judgment__, keep only facts
table Bad draft wording | Proper AUP finding
- @w1 ~~"Nothing came to our attention"~~ // (__@w1a=yellow review language__) | __@w1b* "We found no exceptions"__
- @w2 ~~"Schedule appeared reasonable"~~ // (__@w2a=yellow vague judgment__) | __@w2b* Exact plant and ton // differences__
- @w3 ~~"In our opinion, fairly stated"~~ // (__@w3a=yellow exam opinion__) | __@w3b=yellow* Delete completely__
```

Now read Report 3 on the same 42,000 tons. [p1] Kodiak Bank is the [p1a] engaging party wanting [ti1] facts for a credit line, so it hires Birch & Burrow CPAs for AUP. [p2] Grizzly Energy Co. is the [p2a] responsible party, [p3] and no written assertion is [p3a] required. [ind] Notice the modified independence rule in [ti5] AUP: you only need independence from the responsible party. [i1] If a CPA's spouse owns 5% of Kodiak Bank, the engaging party, that is [i1b] allowed. [i2] Owning 5% of Grizzly Energy Co. makes independence [i2b] impaired. [ack] Read the opening. [d1] We performed the [d1a] procedures enumerated below. [d2] Kodiak Bank [d2a] agreed to and acknowledged that the procedures suit its purpose. [d3] The report [d3a] may not be suitable for other purposes, and [ti2] users decide if the steps meet their needs. [d4] Steps can be added mid-job if acknowledged [d4a] before report issue. [fnd] Next come findings and the disclaimer. [f1] We compared 20 meter logs to the schedule. [f2] Finding: [f2a] two exceptions, [f2b] 410 tons at Plant 3 and [f2c] 95 tons at Plant 5. [f3] We did not perform an exam or review and express [f3b] [ti3] no opinion or conclusion; additional steps [f4a] might have found other matters. [f5] Readers draw [f5a] their own conclusions. [bad] Always [ti4] cross out judgment. [w1] Drop "nothing came to our attention," which is [w1a] review language; write [w1b] "we found no exceptions." [w2] Drop "appeared reasonable," a [w2a] vague judgment; give [w2b] exact differences. [w3] Drop "in our opinion," an [w3a] exam opinion; [w3b] delete it completely.

## AUP thresholds and who may read it (auprules)

```screen
# AUP procedures must be __@ti3 specific__, never vague
[left 38]
image strike-line 1:1 w=460
[right]
big Would another CPA get the exact same fact?
list
- (x@g1) @g1 "Review meters for // __@g1a=yellow reasonableness"__
- (v@g2) @g2 "Compare 20 meter logs // to __@g2a* schedule totals"__
--- @lim
# Report __@ti1 every finding__, unless a limit is agreed
stack max=450
- (mark) @thr 100 100-ton agreed limit
- @l1 green 410 __@l1a* 410 tons__ ;; Plant 3: reported (over limit)
stack max=450
- (mark) 100
- @l2 gray 95 __@l2a=yellow 95 tons__ ;; Plant 5: left out only if limit agreed
note @l3 Describe the limit ;; Only the __@l4a engaging party__ sets a limit, and the report __@l3a* must describe it__
--- @use
# Is an AUP report __@ti2 automatically restricted__?
fork
- @u1 Did the CPA decide a // restriction alert is needed? | @u2 No > __@u3* General use__: // another bank may read it
- @u4 (end) __@u5 Restricted__ to named parties
text @u6 Older rules restricted every AUP; __@u7* current SSAEs do not__
```

Three AUP rules trip up candidates constantly. First, every procedure must be [ti3] specific so another CPA would reach the exact same fact. [g1] "Review meters for [g1a] reasonableness" fails. [g2] "Compare 20 meter logs to [g2a] schedule totals" passes. [lim] Second, do we report a small 95-ton difference? Yes: by default, materiality does not apply, so we report [ti1] every exception. [thr] Only if Kodiak Bank agrees in advance to a 100-ton threshold [l1] do we report Plant 3's [l1a] 410 tons [l2] and leave out Plant 5's [l2a] 95 tons. [l3] Only the [l4a] engaging party can agree to a threshold, never the CPA alone, and the report [l3a] must describe that limit. [use] Third, is an AUP report [ti2] automatically restricted? [u1] Look at the fork. [u2] Without a CPA alert, [u3] it is general use, so another bank joining the loan may read it. [u4] Only when the CPA adds an alert is it [u5] restricted to named parties. [u6] Older rules restricted every AUP, [u7] but current SSAEs do not.

## All three reports side by side (compare)

```screen
# Three SSAE reports on __@ti1 the same claim__
table tight Feature | Exam | Review | AUP
- @c1 Assurance | __@c1a Reasonable__ | __@c1b Limited__ | __@c1c None__
- @c2 Key phrase | __@c2a* "In our opinion"__ | __@c2b* "Not aware of"__ | __@c2c* Findings only__
- @c3 Work shown | Risk-based | __@c3a Work summary__ | __@c3b Steps listed__
- @c4 Scope limit | Qual / disclaim | __@c4a=yellow* Withdraw__ | N/A
- @c5 Restricted? | If criteria limited | If criteria limited | __@c5a* Optional__
--- @all
# Where all __@ti3 six non-audit services__ sit
table tight Service | Standards | Assurance | Independence
- @a1 Preparation | SSARSs | None | __@a1a Not required__
- @a2 Compilation | SSARSs | None | __@a2a Disclose if lacking__
- @a3 Review (statements) | SSARSs | Limited | Required
- @a4 Exam / Review / AUP | SSAEs | High / Lim / None | __@a4a* Always required__
--- @six
# Two quick checks on __@ti2 exam day__
[left 38]
image exam-desk 1:1 w=460
[right]
list numbers
- @x1 __@x1a* Match the assurance word__ ;; Opinion = exam or audit; // "not aware of" = review; // findings = AUP; // no assurance = compilation or prep
- @x2 __@x2a* Check independence__ ;; Required for exams, reviews, AUP; // __@x2b=yellow* only prep and compilation__ // allow lacking it
```

Line up all three reports on [ti1] Grizzly Energy Co.'s schedule. [c1] Assurance moves from [c1a] reasonable, to [c1b] limited, to [c1c] none. [c2] The key phrase moves from [c2a] "in our opinion," to [c2b] "not aware of," to [c2c] findings only. [c3] Review adds a [c3a] work summary; AUP [c3b] lists every step. [c4] On a scope limit, an exam qualifies or disclaims, while a review must [c4a] withdraw. [c5] Exam and review restrictions follow criteria availability; AUP restriction is [c5a] optional. [all] Zoom out across [ti3] all six non-audit services. [a1] Preparation under SSARSs gives no assurance and independence is [a1a] not required. [a2] Compilation gives no assurance and [a2a] discloses any lack of independence. [a3] A SSARS review gives limited assurance and requires independence. [a4] All three SSAE engagements [a4a] always require independence. [six] On [ti2] exam day, run two quick checks: [x1] [x1a] match the assurance word, [x2] and [x2a] check independence, remembering [x2b] only preparation and compilation allow a CPA who is not independent.

## Three reports on one screen (recap)

```screen
# Examination, review, and AUP
recap
- @r1 :layers: Shared base | Subject, criteria, __@z1* party, independence__
- @r2 :award: Examination | __@z2* "In our opinion"__ (assertion or direct)
- @r3 :search-check: SSAE review | __@z3* "Not aware of"__ + __@z3b* work summary__
- @r4 :ban: Never review | __@z4=yellow* Future, controls, or compliance__
- @r5 :list-checks: AUP findings | __@z5* Facts only__; state agreed limit
- @r6 :globe: Report use | Criteria rules exam; AUP __@z6* general by default__
```

Here are all three reports on one screen. [r1] Every SSAE job shares a subject, suitable criteria, a responsible [z1] party, and independence. [r2] An examination gives [z2] "in our opinion," assertion-based or direct. [r3] An SSAE review gives [z3] "not aware of" plus an informative [z3b] work summary. [r4] Never review [z4] prospective info, internal control, or compliance. [r5] AUP reports [z5] facts only and describes any agreed threshold. [r6] And exam use follows criteria availability, while AUP is [z6] general use by default.

## Where to go next (outro)

Read the assurance sentence first, and you will spot which report is on your screen right away. [links] The full chapter is free on cpabear.com, along with practice questions. [next] In the next video, we stay with sample reports and see what missing notes, no independence, and going concern doubt do to a compilation report and to a review report. [date] See you there.
