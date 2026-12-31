---
number: 11.11
title: Before the SOC work starts
subtitle: Preconditions, readiness, materiality, and the final letter
bear: coffee
voice: Rob
spoken: shine
strip: Preconditions | Assertion | Readiness | Materiality & reps
links: Planning and Performing SOC Engagements: the chapter, practice questions, and a simulation
---

## Before you test a single control (hook)

```screen
# A SOC engagement is won or lost __@ti1 before testing__
[left 40]
image handshake 4:3 w=480
[right]
big What wraps around SOC fieldwork
list plain
- @b1 Before fieldwork: __@b1a* preconditions__, // independence, and __@b1b written assertions__
- @b2 Before a first exam: __@b2a* readiness assessments__ // without crossing the independence line
- @b3 Planning & close: __@b3a* qualitative materiality__ // and __@b3b written representations__
--- @firm
# Follow __@ti2 one CPA firm__ at Polar Inc.
[left 38]
image audit 1:1 w=460
[right]
big Polar Inc.'s cloud platform
list plain
- @c1 Cloud accounting for __@c1a 1,850 customers__
- @c2 Security and confidentiality // for __@c2a SOC 2 Type 2__
- @c3 Hosting at __@c3a Kingfisher Industries__ // (carved out)
```

In a SOC examination, testing controls sits in the middle. [ti1] [b1] Before fieldwork begins, the service auditor confirms [b1a] engagement preconditions, independence, and [b1b] management's written assertion. [b2] Before a first SOC 2 examination, a firm is often hired for a [b2a] readiness assessment that can break independence if handled poorly. [b3] Then [b3a] qualitative materiality guides planning, and [b3b] written representations must arrive before the partner signs. [firm] Follow [ti2] one CPA firm, Honeycomb and Hollow, working with Polar Inc. [c1] Polar runs a cloud accounting platform serving [c1a] 1,850 customers. [c2] Polar wants a [c2a] SOC 2 Type 2 report on security and confidentiality, [c3] hosted at carved-out [c3a] Kingfisher Industries. [title] In this video, we'll cover [precond] engagement preconditions, [indep] independence boundaries, [assert] written assertions across five SOC reports, [readiness] readiness assessments, [mat] qualitative materiality, and [reps] written representations.

## Five preconditions before saying yes (precond)

```screen
strip 1
# __@ti1 Five preconditions__ before accepting a SOC job
[left 38]
image checklist 1:1 w=460
[right]
list numbers
- @p1 __@p1a Competence__ ;; Including IT skills the system requires
- @p2 __@p2a* Suitable, available criteria__ ;; Relevant, objective, measurable, complete
- @p3 __@p3a Sufficient evidence__ ;; Expected access to records and staff
- @p4 __@p4a* Useful scope__ ;; Not too narrow to help users
- @p5 __@p5a Management responsibilities__ ;; Description, assertion, controls, access, reps
--- @refuse
# Two requests that force you to __@ti2 decline__
cards h=205
- @r1 ![signing-no] __@r1a* Scope too narrow__ ;; SOC 1 covering only // __@r1b=yellow visitor sign-in__ ;; __@r1c Decline unless broadened__
- @r2 ![zero-trust-keycard] __@r2a* No access to staff__ ;; "Inspect logs, __@r2b=yellow do not // question system admins__" ;; __@r2c Decline unless access granted__
```

Before Honeycomb and Hollow signs an engagement letter, [ti1] five preconditions must hold for SOC 1 or SOC 2. [p1] First, [p1a] competence, including IT skills Polar's system needs. [p2] Second, [p2a] suitable and available criteria that are relevant, objective, measurable, and complete. [p3] Third, expected access to [p3a] sufficient appropriate evidence. [p4] Fourth, [p4a] scope wide enough that the report will actually be useful to readers. [p5] Fifth, management accepts [p5a] its responsibilities: preparing the description and written assertion, designing controls, granting unrestricted access to records and staff, and signing representations at the end. [refuse] If a condition fails, explain what is missing and [ti2] decline unless management fixes it. [r1] Suppose a provider asks for a SOC 1 report covering only [r1b] visitor sign-in or paper paychecks, omitting core processing. [r1a] Even though management selects SOC 1 objectives, a useless scope fails acceptance, so [r1c] decline unless broadened. [r2] Or Polar's CEO allows log inspection [r2b] but bars questioning system administrators. [r2a] Inquiry and observation are essential evidence, so [r2c] decline unless Polar grants access; never accept planning to qualify later.

## Who you must be independent of (indep)

```screen
# Independence follows __@ti1 who sits inside the report__
svg h=490
<text x="10" y="34" class="ax sm">AICPA Code of Professional Conduct (SOC 1 &amp; SOC 2)</text>
<icon name="user-check" x="210" y="185" size="74" /><text x="210" y="308" text-anchor="middle" font-weight="500">CPA Firm</text><text x="210" y="348" class="ax sm" text-anchor="middle">Service auditor</text>
<icon name="building-2" x="780" y="185" size="74" class="green" /><text x="780" y="308" text-anchor="middle" font-weight="500">Polar Inc.</text><text x="780" y="348" class="ax sm" text-anchor="middle">Service org</text>
<icon name="server" x="1350" y="64" size="70" /><text x="1350" y="180" text-anchor="middle" font-weight="500">Kingfisher Industries</text><text x="1350" y="218" class="ax sm" text-anchor="middle">Subservice org</text>
<icon name="users" x="1350" y="310" size="70" /><text x="1350" y="426" text-anchor="middle" font-weight="500">1,850 Customers</text><text x="1350" y="464" class="ax sm" text-anchor="middle">User entities</text>
<path data-at="i1!" data-fx="draw" d="M295 222H695" pathLength="1000" stroke-dasharray="1000" stroke="var(--green)" stroke-width="6" /><g data-at="i1!"><text x="495" y="198" text-anchor="middle" font-weight="500" style="fill:var(--green-text)">Always required</text></g>
<path data-at="i2!" data-fx="draw" d="M865 185L1265 104" pathLength="1000" stroke-dasharray="1000" fill="none" stroke="var(--green)" stroke-width="6" /><g data-at="i2!"><text x="1045" y="72" text-anchor="middle" font-weight="500">Inclusive ONLY</text><text x="1045" y="108" class="ax sm" text-anchor="middle">Not carve-out</text></g>
<g data-at="i3!"><text x="1055" y="378" class="ax sm" text-anchor="middle">Not required</text></g>
--- @thr
# __@ti2 Four threats__ to independence in SOC work
[left 38]
image board 1:1 w=460
[right]
list plain
- @t1 __@t1a* Self-review__: testing controls // the firm designed or set up
- @t2 __@t2a* Management participation__: operating // or monitoring Polar Inc.'s alerts
- @t3 __@t3a* Advocacy__: joining Polar Inc.'s sales calls // to vouch for its platform
- @t4 __@t4a* Familiarity__: long, close ties // with Polar Inc.'s management
```

Independence under the AICPA Code [ti1] follows who sits inside the SOC report. [i1] Always independent of Polar Inc., the service organization. [i2] For Kingfisher Industries, the subservice organization, independence is required only under the inclusive method, where its controls are tested; carving Kingfisher out means independence from it is not required. [i3] Independence from Polar's 1,850 user entities is never required: auditing a customer or owning its shares does not impair independence for Polar's SOC report. [thr] Inside Polar Inc., watch for [ti2] four independence threats. [t1] [t1a] Self-review: testing controls the firm designed. [t2] [t2a] Management participation: operating or monitoring Polar's security alerts; assuming a management responsibility impairs independence regardless of safeguards. [t3] [t3a] Advocacy: joining sales calls to vouch for Polar's platform. [t4] And [t4a] familiarity from close, long ties with executives. Answering technical questions while Polar decides does not impair independence.

## Management's written assertion (assert)

```screen
strip done 1 @as1 Preconditions met
strip 2
# No __@ti1 written assertion__, no SOC examination
[left 38]
image signing 1:1 w=460
[right]
big @as1 A required precondition
list plain
- @a1 Management puts its claim // __@a1a* in writing__ about description & controls
- @a2 Refusal to assert: __@a2a=yellow* withdraw__ // where law or regulation permits
- @a3 Never __@a3a=yellow qualify instead__, write it // for Polar Inc., or take __@a3b=yellow oral assurances__
--- @five
# How __@ti2 the wording changes__ across five SOC reports
table Report type | Description claim | Controls claim
- @w1 __@w1a SOC 1 Type 1__ | __@w1b* Fairly presents__ (as of date) | Suitably designed
- @w2 __@w2a SOC 1 Type 2__ | Fairly presents (period) | Design + __@w2b* operating__
- @w3 __@w3a SOC 2 Type 1__ | __@w3b* In accordance with DC 200__ (date) | Suitably designed
- @w4 __@w4a SOC 2 Type 2__ | In accordance with DC 200 (period) | Design + __@w4b* operating__
- @w5 __@w5a SOC 3__ | __@w5b=yellow None__ (no detailed description) | __@w5c* Effective__ over period
--- @clue
strip done 2 @c3b Clues matched
# Spot the report from __@ti3 two wording clues__
[left 38]
image exhibits 1:1 w=460
[right]
big Exam assertion test
list plain
- @c1a "As of June 30, __@c1b in accordance__ // with DC 200, suitably designed": // __@c1c* SOC 2 Type 1__
- @c2a "Controls were __@c2b effective throughout__ // the period" (no description): // __@c2c* SOC 3__
- @c3a Watch __@c3b* report type__ + __@c3c* date vs. period__
```

[as1] One precondition deserves special care: [ti1] management's written assertion. [a1] Polar's management must state [a1a] in writing that its description meets the criteria and its controls meet the objectives, because the auditor's opinion mirrors it. [a2] If Polar hands over a description yet refuses a written assertion, Honeycomb and Hollow must [a2a] withdraw where law or regulation permits. [a3] Never [a3a] qualify instead, never draft it for Polar, and never take [a3b] oral assurances. [five] Two clues separate [ti2] the wording across five SOC reports. [w1] [w1a] SOC 1 Type 1 asserts the description [w1b] fairly presents the system as of a date, with suitable design. [w2] [w2a] SOC 1 Type 2 covers a period and adds [w2b] operating effectiveness. [w3] [w3a] SOC 2 Type 1 asserts presentation [w3b] in accordance with DC 200 as of a date, with suitable design against the Trust Services Criteria. [w4] [w4a] SOC 2 Type 2 covers a period and adds [w4b] operating effectiveness. [w5] And [w5a] SOC 3 has [w5b] no detailed description, asserting only that controls were [w5c] effective throughout the period. [clue] On the exam, spot the report fast using [ti3] those two clues. [c1a] "As of June 30, [c1b] in accordance with DC 200, suitably designed" is [c1c] SOC 2 Type 1. [c2a] A single claim that controls were [c2b] effective throughout the period with no description is [c2c] SOC 3, meant for a public website. [c3a] Match [c3b] description wording plus [c3c] date versus period every time.

## Readiness assessments and the bright line (readiness)

```screen
strip 3
# __@ti1 A readiness assessment__ is advisory, not an audit
[left 38]
image consultant 1:1 w=460
[right]
big Before Polar Inc.'s first SOC 2 exam
list plain
- @rd1 Compares controls to the // __@rd1a Trust Services Criteria__
- @rd2 Spots gaps and __@rd2a recommends fixes__ // for Polar Inc.'s management
- @rd3 __@rd3a* Nonattest service__: findings for // management, __@rd3b=yellow* no opinion for users__
--- @rules
# Can __@ti2 the same CPA firm__ run both SOC 2 jobs?
[left 38]
image policy-office 1:1 w=460
[right]
big AICPA nonattest rules: management must
list numbers
- @n1 __@n1a* Assume all management responsibilities__
- @n2 Assign a __@n2a* qualified overseer__ // (skill, knowledge, or experience)
- @n3 __@n3a Evaluate__ adequacy and results
- @n4 __@n4a Accept responsibility__ for results
text @doc Firm __@doc2 documents this understanding__ in writing
--- @line
strip done 3 @bad2 Bright line set
# Polar Inc.'s __@ti3 CC6.2 onboarding gap__: allowed vs. impaired
buckets h=185
- @ok ![plan] __@ok1* Allowed (stays independent)__
  - Firm spots missing approval (CC6.2) // and __@ok2 recommends a fix__
  - Polar Inc.'s security director // __@ok3 picks ticket approval__
  - Polar Inc.'s engineers build it
- @bad ![tilted-scale] __@bad1=yellow* Impaired (cannot examine)__
  - Firm configures the workflow // or __@bad2=yellow writes the control__
  - Even if __@bad3=yellow consulting staff__ build it
  - Disclosing it __@bad4=yellow* never cures it__
```

Before a first SOC 2 examination, many companies hire a firm for [ti1] a readiness assessment. [rd1] Honeycomb and Hollow compares Polar's controls to the [rd1a] Trust Services Criteria, [rd2] flags gaps, and [rd2a] recommends fixes. [rd3] It is an advisory, [rd3a] nonattest service delivering findings to management, [rd3b] never an opinion for users. [rules] Can [ti2] the same CPA firm run both the readiness work and the SOC 2 examination? Yes, only if the readiness work meets AICPA nonattest rules. The firm never assumes a management responsibility, and Polar's management must: [n1] [n1a] assume all management responsibilities, [n2] assign a [n2a] qualified overseer, preferably in senior management, with suitable skill, knowledge, or experience, [n3] [n3a] evaluate adequacy and results, and [n4] [n4a] accept responsibility for them. [doc] And the firm [doc2] documents this understanding in writing. [line] See the bright line on [ti3] Polar's CC6.2 onboarding gap. [ok] Honeycomb and Hollow finds new hires get access without approval and [ok2] recommends an approval step; Polar's security director [ok3] picks ticket approval and Polar's engineers build it. [ok1] Independence holds. [bad] If the firm configures that workflow or [bad2] writes the control itself, [bad1] independence is impaired. That binds the whole firm, [bad3] even separate consulting staff, and [bad4] disclosing it never cures it.

## Qualitative materiality in SOC work (mat)

```screen
strip 4
# Materiality rests on __@ti1 the description and controls__
[left 38]
image soc-trust-boundary 1:1 w=460
[right]
big Never one client's financial statements
list plain
- @m1 Subject matter: __@m1a* description & controls__, // not a $90 million client's books
- @m2 Quantitative: __@m2a tolerable deviation rates__ // (plus volume & dollars in __@m2b SOC 1__)
- @m3 __@m3a* Qualitative weight__: criterion, data sensitivity, // user impact, __@m3b intent__, or misleading omission
--- @s1s2
# __@ti2 SOC 1 vs. SOC 2__ materiality factors
[left 38]
image scale 1:1 w=460
[right]
big What drives the judgment
list plain
- @q1 __@q1a* SOC 1 quantitative__: tolerable rates // plus __@q1b transaction volume & dollars__
- @q2 __@q2a* SOC 2 quantitative__: __@q2b tolerable // deviation rates__ only
- @q3 __@q3a* Both qualitative__: intent, data // sensitivity, and __@q3b misleading omissions__
--- @dba
# When __@ti3 one deviation out of 40__ is still material
stack max=40 Terminations tested at Polar Inc.: 40
- @s1 green 39 39 ;; Removed within 24 hours
- @s2 (hatch) 1 __@s2a=yellow 1__ ;; __@s2b* Departed DBA__ active 5 weeks
table Materiality check | Result
- @t1 Quantitative count | 1 deviation (within __@t1a 2 tolerable__)
- @t2 Qualitative nature | __@t2a=yellow* Full access__ to 1,850 clients' data
- @t3 Reporting rule | __@t3a* Every deviation is reported__ in results
```

Next comes materiality. [ti1] [m1] In a SOC engagement, materiality relates strictly to the subject matter, [m1a] the system description and controls, never to any user entity's financial statements, even a payroll client paying $90 million in wages, and never to Polar's own books. [m2] Quantitatively, both SOC 1 and SOC 2 use [m2a] tolerable rates of deviation, while [m2b] SOC 1 also considers transaction volume and dollars. [m3] Because SOC controls rarely reduce to dollars, [m3a] qualitative factors carry huge weight: the criterion, data sensitivity, user impact, whether a deviation was [m3b] intentional, and whether an omission would mislead. [s1s2] Keep [ti2] SOC 1 and SOC 2 materiality straight on multiple-choice questions. [q1] [q1a] SOC 1 looks at tolerable rates plus [q1b] the volume and dollar value of financial transactions affected. [q2] [q2a] SOC 2 has no financial transactions in scope, so [q2b] tolerable deviation rates are its quantitative factor. [q3] [q3a] Both rely heavily on qualitative factors like intent, sensitive data, and [q3b] omitted system incidents. [dba] Look at [ti3] one classic trap at Polar Inc. [s1] Testing 40 terminations, 39 were cut within 24 hours [s2] and only [s2a] one deviated, [t1] inside the [t1a] two tolerable deviations. [s2b] Yet that one miss is a departed database administrator holding [t2] [t2a] full access to all 1,850 customers' confidential data for five weeks. Qualitative weight can make that single miss material even without proved misuse. [t3] And whatever the conclusion, [t3a] every deviation goes into the test results.

## Written representations before signing (reps)

```screen
# __@ti1 Written representations__ close the examination
[left 38]
image signs-report 1:1 w=460
[right]
big Dated as of the report date
list
- (v@r1) @r1 Reaffirms __@r1a* assertion__ & full access
- (v@r2) @r2 Disclosed deviations, fraud, // and __@r2a* SOC 2 incidents__
- (v@r3) @r3 Inclusive: letter from __@r3a* both__ // Polar Inc. & subservice org
- (x@r4) @r4 Never __@r4a=yellow Year 2__, __@r4b=yellow CUECs__, // or test sufficiency
--- @cut
strip done 4 @end2 Ready to sign
# What if Polar Inc. __@ti2 strikes a line__ from the letter?
fork
- @f1 Management strikes "all known fraud" // even when tests found no fraud | @f1n Oral? > __@f1r=yellow Never enough__ ;; Must be written
- @f2 __@f2a* First step__: discuss & __@f2b reassess integrity__ // and reliability of other evidence | @f2n Fixed > __@end2 Sign report__
- @f3 (end) __@f3a=yellow* Scope limitation__: qualified, disclaimer, or withdrawal
```

Before signing, one last document must arrive: [ti1] management's written representations, required in every SOC 1 and SOC 2 examination and dated as of the report date. [r1] Polar confirms it [r1a] reaffirms its assertion, accepts responsibility, and gave full access to records and staff. [r2] It confirms disclosure of known deviations, deficiencies, fraud, noncompliance, subsequent events, and [r2a] SOC 2 system incidents. [r3] Under the inclusive method, obtain representations from [r3a] both Polar and the subservice organization, never from user entities. [r4] Management never represents [r4a] Year 2 controls, whether customers ran [r4b] {CUECs|C U E C's}, or whether the auditor's tests were sufficient. [cut] Now suppose Polar's management [ti2] strikes out "all known fraud," calling it confidential, even when testing found none. [f1] [f1n] [f1r] Oral promises never substitute, and clean tests never replace the letter. [f2] Your [f2a] first step is discussing the refusal and [f2b] reassessing management's integrity and all other evidence. [f2n] If Polar restores the line and trust holds, [end2] you can sign. [f3] If not, it is a [f3a] scope limitation that usually rules out an unmodified opinion, leading to a qualified opinion, disclaimer, or withdrawal.

## Before fieldwork and before sign-off (recap)

```screen
# Six gates around every SOC examination
recap
- @r1 :clipboard-check: Preconditions | Competence, criteria, & __@z1* full access__
- @r2 :scale: Independence | Service org always; vendor if __@z2* inclusive__
- @r3 :pen-tool: Assertion | Written precondition; refusal: __@z3* withdraw__
- @r4 :compass: Readiness | Advisory only; __@z4* client decides & builds__
- @r5 :activity: Materiality | __@z5* Description & controls__; qualitative focus
- @r6 :file-signature: Representations | Dated __@z6* report date__; refusal: __@z7 integrity review__
```

Here are all six gates on one screen. [r1] Confirm all five preconditions first, including useful scope and [z1] unrestricted access to records and staff. [r2] Stay independent of the service organization, never needed from user entities, and needed from a subservice organization only under the [z2] inclusive method. [r3] Require management's written assertion up front, noting SOC 1 fairly presents, SOC 2 follows DC 200, SOC 3 has no detailed description, and refusal means [z3] withdraw. [r4] Keep readiness assessments strictly advisory so [z4] management oversees, decides, and builds every fix. [r5] Apply materiality to the [z5] description and controls with heavy qualitative weight, reporting every deviation. [r6] And before signing, obtain written representations dated as of the [z6] report date; any refusal starts with discussion and an [z7] integrity review before choosing a modification, disclaimer, or withdrawal.

## Where to go next (outro)

Getting those six gates right protects both your independence and every user who relies on the report. [links] The full chapter is free on cpabear.com, along with practice questions and a simulation on this topic. [next] Next, we move into evaluating SOC 2 controls during fieldwork, starting with how to separate a design deficiency from an operating deviation. [date] See you there.
