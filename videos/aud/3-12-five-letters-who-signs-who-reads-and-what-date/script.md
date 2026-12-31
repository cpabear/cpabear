---
number: 3.12
title: Five letters: who signs, // who reads, and what date
subtitle: Engagement, confirmation, attorney, representation, and deficiency letters side by side
bear: flag
voice: Rob
spoken: shine
links: Sample Audit Letters: the chapter, practice questions, and simulations
---

## Five letters run the audit (hook)

```screen
# Five letters carry an audit __@ti1 from start to finish__
[left 38]
image five-audit-letters 1:1 w=480
[right]
big Sample audit letters
list plain
- @f1 Every audit relies on // __@f1b five key letters__
- @f2 Simulations test who __@f2b* writes__, // who __@f2c* signs__, and what __@f2d* date__
- @f3 One wrong date or letterhead // is often __@f3b=yellow the whole question__
--- @tl
# Polar Supply Co.'s five letters __@ti2 along one timeline__
timeline 0..10.5 pad=0
- @y1 year gray 0..2.2 Year 1
- @y2 year gray 2.2..10.5 Year 2
- @l1 1.0 w=290 __@l1b Sept 15__ ;; Engagement letter
- @l2 3.3 ^ w=290 __@l2b Jan 9__ ;; Confirmations
- @l3 5.2 w=290 __@l3b Feb 13__ ;; Legal letter
- @l4 7.1 ^ w=300 __@l4b* March 6__ ;; Rep letter // (report date)
- @l5 9.2 w=310 __@l5b March 20__ ;; Control letter
text @y3 Report date: __@y3b March 6__. Report release date: __@y3c March 13__.
--- @why
# Three traps that __@ti3 decide exam questions__
cards h=200
- @w1 ![five-audit-letters] Wrong letterhead ;; Who actually // __@w1b writes and signs__?
- @w2 ![mailbox] Lost control ;; Did the __@w2b auditor__ // send and receive it?
- @w3 ![calendar] Wrong date ;; Report date vs. // __@w3b release date__
```

An audit runs on letters as much as on reports. [f1] [f1b] Five key letters carry the job [ti1] from start to finish. [f2] Simulations test who [f2b] writes each one, who [f2c] signs it, and what [f2d] date belongs at the top. [f3] One wrong letterhead or date is often [f3b] the whole question. [tl] Follow private Polar Supply Co. [ti2] along one timeline. [y1] In Year 1, [l1] [l1b] September 15 brings the engagement letter. [y2] In Year 2, [l2] [l2b] January 9 brings confirmations, [l3] [l3b] February 13 the legal letter, [l4] [l4b] March 6 the representation letter, [l5] and [l5b] March 20 the internal control letter. [y3] Keep two anchor dates: report date [y3b] March 6, and release date [y3c] March 13. [why] Watch [ti3] three traps: [w1] who [w1b] writes and signs, [w2] whether the [w2b] auditor kept control, [w3] and report date versus [w3b] release date. [title] In this video, we'll check [head] the letterhead split, walk through [engage] engagement, [confirm] confirmation, [legal] attorney, [replet] representation, and [control] control letters, then compare [compare] all five side by side.

## Read the letterhead first (head)

```screen
# Two come from __@ti1 the auditor__, three from __@ti2 the client__
buckets h=190
- @a1 ![report] Auditor's letterhead
  - @a1a __@a1b Engagement letter__
  - @a1c __@a1d Internal control letter__
- @c1 ![five-audit-letters] Client's letterhead
  - @c1a __@c1b Confirmation request__
  - @c1c __@c1d Legal inquiry letter__
  - @c1e __@c1f Representation letter__
text @c2 Polar Supply Co. holds the __@c2b relationship__ with customers and counsel
--- @ctl
# Client letterhead, __@ti3 auditor control__
svg h=260
<road y="90" from="190" to="1390" around="790" data-at="r1" />
<g data-at="r1"><icon name="pen-line" x="190" y="54" size="64" /><text class="sm" x="190" y="168" text-anchor="middle" hl="r1b">Client signs<tspan x="190" dy="40">on its letterhead</tspan></text></g>
<g data-at="r2"><icon name="send" x="790" y="54" size="64" class="green" /><text class="sm" x="790" y="168" text-anchor="middle" hl="r2b">Auditor mails<tspan x="790" dy="40">and controls it</tspan></text></g>
<g data-at="r3"><icon name="mail-open" x="1390" y="54" size="64" class="green" /><text class="sm" x="1390" y="168" text-anchor="middle" hl="r3b">Reply goes straight<tspan x="1390" dy="40">to the auditor</tspan></text></g>
text @r4 Applies to both __@r4b* confirmations__ and __@r4c* legal letters__
```

Rule one: read the letterhead first. [a1] Two letters come from [ti1] the auditor, Bear Partners: [a1a] the [a1b] engagement letter [a1c] and the [a1d] internal control letter. [c1] Three come from [ti2] the client, on Polar Supply's letterhead: [c1a] the [c1b] confirmation request, [c1c] the [c1d] legal inquiry letter, [c1e] and the [c1f] representation letter. [c2] Polar Supply holds the [c2b] relationship with customers and counsel, and makes the representations. [ctl] Yet client letterhead never means client control. Watch [ti3] auditor control. [r1] Polar Supply [r1b] signs on its letterhead. [r2] Bear Partners [r2b] mails the request itself. [r3] And the reply returns [r3b] straight to the auditor. [r4] That holds for both [r4b] confirmations and [r4c] legal letters.

## Letter 1: the engagement letter (engage)

```screen
# Letter 1: agreed __@ti1 before the audit begins__
doc Engagement Letter ;; Sept 15, Year 1
- @e1 Parties | Bear Partners LLP to __@e1b management or governance__
- @e2 Signed by | Auditor, __@e2b acknowledged by client__
- @e3 Dated | __@e3b* Before__ audit work begins
- @e4 Optional | Fees, fieldwork dates, specialists
small AICPA (American Institute of CPAs) GAAS (generally accepted auditing standards)
--- @six
# Six required terms under __@ti2 GAAS__
[left 38]
image contract 1:1 w=460
[right]
list numbers tight
- @s1 __@s1b Objective and scope__
- @s2 __@s2b Auditor's__ responsibilities
- @s3 __@s3b Management's__ responsibilities
- @s4 __@s4b* Inherent limitations__ (no fraud guarantee)
- @s5 __@s5b Financial reporting framework__
- @s6 __@s6b Expected report__ (may differ)
--- @ep
# Nonissuer vs. issuer __@ti3 engagement letters__
buckets h=190
- @p1 ![clear] Nonissuer (AICPA GAAS)
  - @p1a Report __@p1b may differ__ from expected
  - @p1c Remind yearly if terms unchanged
- @p2 ![board] Issuer (PCAOB)
  - @p2a Agreed with // __@p2b* the audit committee__
  - @p2c Provided __@p2d* every year__
small Public Company Accounting Oversight Board (PCAOB)
```

Letter 1 is the engagement letter, agreed [ti1] before the audit begins under AICPA GAAS. [e1] Bear Partners writes to Polar Supply's [e1b] management or governance. [e2] The auditor signs, and the CEO [e2b] acknowledges and agrees. [e3] It is dated [e3b] before work begins, September 15 here. [e4] Fees, fieldwork dates, and specialists are optional. [six] Six elements are required under [ti2] GAAS: [s1] [s1b] objective and scope, [s2] [s2b] auditor's duties, [s3] [s3b] management's duties, [s4] [s4b] inherent limitations so you never guarantee fraud detection, [s5] the [s5b] reporting framework, [s6] and the [s6b] expected report. [ep] Compare [ti3] nonissuer and issuer rules. [p1] Under AICPA GAAS, [p1a] the report [p1b] may differ, [p1c] and returning clients need only a documented reminder when unchanged. [p2] Under PCAOB rules for issuers, [p2a] terms go through [p2b] the audit committee, [p2c] with a letter [p2d] every year.

## Letter 2: the confirmation request (confirm)

```screen
# Letter 2: client signs, __@ti1 auditor controls__
doc Confirmation Request ;; Jan 9, Year 2
- @k1 Parties | Polar Supply Co. to __@k1b customer__ (reply to Bear Partners LLP)
- @k2 Signed by | Polar Supply Co.'s __@k2b CFO__
- @k3 Positive | Reply __@k3b* either way__ (blank form leaves balance empty)
- @k4 Negative | Reply __@k4b=yellow only if you disagree__
--- @ctl2
# Why __@ti2 client mailing__ ruins the evidence
[left 38]
image mailbox 1:1 w=460
[right]
list
- (v@h1) @h1 Client may __@h1b prepare and sign__ // on client letterhead
- (v@h2) @h2 Auditor selects, __@h2b* sends__, // and __@h2c* receives__ replies directly
- (x@h3) @h3 If client mails or opens replies, // evidence __@h3b=yellow loses reliability__
--- @pos
# Blank positive vs. __@ti3 nonresponses__
cards h=200
- @b1 ![clear] Blank positive ;; Customer fills in amount: // __@b1b* stronger evidence__, // fewer replies
- @b2 ![confirmation-refusal-stop] No reply ;; Silence proves nothing: // run __@b2b* alternative tests__ // (cash receipts, shipping)
--- @neg
# When __@ti4 negative requests__ may stand alone (GAAS)
list numbers
- @n1 Risk is __@n1b low__ and controls operate effectively
- @n2 __@n2b Large number__ of small, homogeneous balances
- @n3 __@n3b Very low__ expected exception rate
- @n4 No sign recipients will __@n4b disregard__ requests
note @np PCAOB (issuers) ;; Negative requests __@npb=yellow* never__ stand alone; they only supplement other tests.
--- @exc
# Reading a difference: __@ti5 three causes__
table What the reply shows | What it means
- @x1 Check mailed Dec 29, deposited Jan 4 | __@x1b Timing difference__ (no error)
- @x2 Goods returned Dec 22, not credited | __@x2b=yellow Overstatement__ of receivable
- @x3 Nov check credited Jan; one clerk | __@x3b=yellow* Lapping__ (fraud risk)
```

Letter 2 is the confirmation request, dated January 9, Year 2, for a December 31 balance. [k1] Polar Supply writes to a [k1b] customer, with replies going straight to Bear Partners so the [ti1] auditor controls the loop. [k2] Polar Supply's [k2b] CFO signs it. [k3] A positive request asks for a reply [k3b] either way; [k4] a negative request asks for a reply [k4b] only if the customer disagrees. [ctl2] Remember why [ti2] client mailing breaks reliability. [h1] Polar Supply may [h1b] type and sign on its letterhead. [h2] Bear Partners selects accounts, [h2b] sends the letters, and [h2c] receives replies directly. [h3] If a letter passes through client hands, it [h3b] loses reliability. [pos] Watch [ti3] two positive-request rules. [b1] A blank form asks the customer to fill in the balance, giving [b1b] stronger evidence but fewer replies. [b2] And no reply proves nothing, requiring [b2b] alternative tests like subsequent cash receipts and shipping docs. [neg] Under GAAS, [ti4] negative requests stand alone only when all four hold: [n1] [n1b] low risk with effective controls, [n2] a [n2b] large number of small homogeneous balances, [n3] a [n3b] very low exception rate, [n4] and no sign customers will [n4b] disregard them. [np] Under PCAOB rules, negative requests [npb] never stand alone. [exc] Every difference has [ti5] three causes: [x1] a check in transit is a [x1b] timing difference, [x2] uncredited returns are an [x2b] overstatement, [x3] and a November check posted in January by one clerk signals [x3b] lapping.

## Letter 3: the attorney inquiry letter (legal)

```screen
# Letter 3: the __@ti1 attorney inquiry letter__
doc Audit Inquiry Letter ;; Feb 13, Year 2
- @g1 Parties | Polar Supply Co. to __@g1b outside lawyer__ (reply to Bear Partners LLP)
- @g2 Signed by | Polar Supply Co.'s __@g2b CEO and CFO__
- @g3 Normal limits | __@g3b Substantive attention__ and materiality threshold
--- @dt3
# Timing the __@ti2 lawyer's response__
[left 38]
image lawyer-reply-scales 1:1 w=460
[right]
big Effective date near the report date
list plain
- @t0 Ask for an effective date __@t0b* close to__ // the March 6 report date (e.g., Feb 20)
- @t1 If the reply is dated __@t1b=yellow too early__, // obtain a written __@t1c* update__
--- @un
# Pending lawsuits vs. __@ti3 unasserted claims__
buckets h=190
- @u1 ![lawyer-reply-scales] Pending or threatened
  - @u1a Management lists and evaluates
  - @u1b Lawyer comments and says if // list is __@u1c* complete__
- @u2 ![signing-no] Unasserted claims (ASC 450)
  - @u2a Management lists only if // __@u2b probable of assertion__
  - @u2c Lawyer __@u2d=yellow* never lists__ others; // confirms duty to advise
small Accounting Standards Codification Topic 450 (ASC 450), Contingencies
--- @ref
# What if someone __@ti4=yellow refuses__ the legal letter?
table Who responds or refuses | Auditor's response
- @j1 Lawyer limits to substantive // attention or materiality | __@j1b Normal limit__ (not a scope limit)
- @j2 __@j2b Lawyer__ refuses to respond | __@j2c Qualified or disclaimer__
- @j3 __@j3b Management__ refuses to send | __@j3c=yellow* Disclaimer or withdrawal__
```

Letter 3 is the [ti1] attorney inquiry letter, our primary corroboration for litigation, claims, and assessments. [g1] Bear Partners mails it on Polar Supply's letterhead on February 13 to [g1b] outside counsel, Cedar and Pine, with replies returning directly to us. [g2] The [g2b] CEO and CFO sign it. [g3] Limiting the reply to [g3b] substantive attention and a materiality threshold is normal. [dt3] Watch the [ti2] lawyer's response date. [t0] Ask for an effective date [t0b] close to the March 6 report date, like February 20. [t1] If it is [t1b] too early, obtain an [t1c] update. [un] Catch the split between pending suits and [ti3] unasserted claims under ASC 450. [u1] For pending suits, [u1a] management lists and evaluates each case, [u1b] and the lawyer notes differences and confirms if the list is [u1c] complete. [u2] For unasserted claims, [u2a] management lists those [u2b] probable of assertion with at least a reasonable possibility of loss. [u2c] To protect confidentiality, the lawyer [u2d] never lists others, only confirming its duty to advise management. [ref] If someone [ti4] refuses? [j1] Substantive attention and threshold caps are [j1b] normal limits. [j2] A [j2b] lawyer refusing means [j2c] qualified or disclaimer. [j3] [j3b] Management refusing points to [j3c] disclaimer or withdrawal.

## Letter 4: management representations (replet)

```screen
# Letter 4: dated as of __@ti1* the report date__
doc Management Representation Letter ;; March 6, Year 2
- @m1 Parties | Polar Supply Co. to __@m1b Bear Partners LLP__
- @m2 Signed by | __@m2b* CEO and CFO__ (covers all periods in report)
- @m3 Date | __@m3b* March 6, Year 2__ (auditor's report date)
- @m4 Refusal | __@m4b=yellow* Disclaimer or withdrawal__
--- @why4
# Why March 6, and what if they __@ti2=yellow sign late__?
[left 38]
image signing 1:1 w=460
[right]
list plain
- @w1 Covers subsequent events through // __@w1b the report date__ (not Dec 31 or release)
- @w2 If officers sign __@w2b=yellow March 11__, // report date moves to __@w2c* March 11__
- @w3 Extend subsequent events tests; // __@w3b=yellow never dual date__ for this letter
--- @req4
# What goes inside, and what is __@ti3 optional__?
buckets h=190
- @o1 ![clear] Always required (GAAS)
  - @o1a Management duties, fraud, // __@o1b estimates__, related parties
  - @o1c Subsequent events, litigation, // __@o1d uncorrected misstatements__
- @o2 ![notes] Optional and issuer add-ons
  - @o2a Materiality floor ($20,000) // is __@o2b optional__
  - @o2c PCAOB integrated audit adds // __@o2d* internal control__ reps
text @o4 Remember: representations __@o4b=yellow* never replace__ other audit evidence
--- @sup
# Extra reps for __@ti4 supplementary information__
[left 38]
image notes 1:1 w=460
[right]
list numbers
- @v1 Management's __@v1b responsibility__ // under applicable criteria
- @v2 Belief the schedule is // __@v2b* fairly presented__
- @v3 Any __@v3b method changes__ // from prior year, and why
- @v4 Significant __@v4b assumptions__ // behind the schedule
```

Letter 4 is the management representation letter, always dated as of [ti1] the report date. [m1] Drafted by Bear Partners, it prints on Polar Supply's letterhead to [m1b] Bear Partners. [m2] The [m2b] CEO and CFO sign for every period in the report. [m3] Its date is [m3b] March 6, Year 2. [m4] Refusing required representations on management's duties triggers a [m4b] disclaimer or withdrawal. [why4] Why March 6, and what if they [ti2] sign late? [w1] Representations must match subsequent events through [w1b] the report date, not December 31 or the March 13 release date. [w2] If officers sign [w2b] March 11, the report date moves to [w2c] March 11. [w3] Extend subsequent events tests, and [w3b] never dual date for a late rep letter. [req4] Check required versus [ti3] optional items. [o1] Under GAAS, [o1a] duties, fraud, [o1b] estimates, related parties, [o1c] subsequent events, litigation, and an attached list of [o1d] uncorrected misstatements are required. [o2] [o2a] A $20,000 floor is [o2b] optional, [o2c] while PCAOB integrated audits add [o2d] internal control reps. [o4] And representations [o4b] never replace other audit evidence. [sup] Reporting on [ti4] supplementary information adds four items: [v1] [v1b] responsibility for criteria, [v2] [v2b] fair presentation belief, [v3] [v3b] method changes and reasons, [v4] and significant [v4b] assumptions.

## Letter 5: internal control letter (control)

```screen
# Letter 5: __@ti1 internal control deficiencies__
doc Internal Control Letter ;; March 20, Year 2
- @d1 Parties | Bear Partners LLP to __@d1b management and governance__ (in writing)
- @d2 Purpose | Limited to planning; __@d2b=yellow no opinion__ on internal control
- @d3 Must list | Definitions, categories, and __@d3b* potential effects__
- @d4 Alert | __@d4b* Restricted use__ to specified internal parties and regulators
--- @eff
# Explaining __@ti2 potential effects__ without dollars
[left 38]
image board 1:1 w=460
[right]
list plain
- @f1 Describe what misstatements the // weakness __@f1b could let happen__
- @f2 Example: staff who add vendors and // pay them could __@f2b create fake vendors__
- @f3 GAAS __@f3b=yellow* never requires quantifying__ // dollars, even if $0 error occurred
--- @none
# Can you write that __@ti3=yellow none were found__?
buckets h=190
- @q1 ![clear] Allowed (with limited-purpose text)
  - @q1a "No __@q1b* material weaknesses__ // were identified"
- @q2 ![signing-no] Strictly prohibited by GAAS
  - @q2a "No __@q2b=yellow* significant deficiencies__ // were identified"
  - @q2c Could be misread as // __@q2d=yellow assurance__ on controls
--- @due
# Watch the deadline: __@ti4 nonissuer vs. issuer__
table Framework | Written letter deadline
- @t1 AICPA (nonissuer) | No later than __@t1b* 60 days after release__ // (May 12, Year 2 for March 13 release)
- @t2 PCAOB (issuer) | __@t2b* Before the auditor's report is issued__
--- @resp
# Management's response and __@ti5 lesser deficiencies__
[left 38]
image report 1:1 w=460
[right]
list plain
- @p1 If management attaches its response, // auditor __@p1b* disclaims an opinion__ on it
- @p2 Lesser control deficiencies go to // __@p2b management__ (written or oral)
```

Letter 5 communicates [ti1] internal control deficiencies: significant deficiencies and material weaknesses. [d1] Bear Partners writes to [d1b] management and governance. [d2] It warns that controls were considered only to plan tests, with [d2b] no opinion on effectiveness, and other deficiencies may exist. [d3] It defines deficiency, material weakness, and significant deficiency, classifies each, and explains [d3b] potential effects. [d4] And it adds a [d4b] restricted-use alert. [eff] Watch [ti2] explaining potential effects. [f1] State in words what misstatements the weakness [f1b] could let happen. [f2] For example, staff who add vendors and pay them could [f2b] pay fictitious vendors. [f3] GAAS [f3b] never requires quantifying dollars, even when zero misstatement occurred. [none] Catch the [ti3] "none found" trap. [q1] Saying [q1a] "no [q1b] material weaknesses" is allowed with limited-purpose and restricted-use language. [q2] Saying [q2a] "no [q2b] significant deficiencies" is barred by GAAS, [q2c] as readers could see [q2d] assurance. [due] Check [ti4] the deadline: [t1] AICPA nonissuers get [t1b] 60 days after release, May 12 here; [t2] PCAOB issuers require it [t2b] before report issuance. [resp] Two final notes on [ti5] responses and lesser items: [p1] if management attaches its response, the auditor [p1b] disclaims an opinion on it, [p2] and lesser deficiencies go to [p2b] management in writing or orally.

## All five letters, side by side (compare)

```screen
# All five letters, __@ti1 side by side__
table tight Letter | From | Signed by | Dated
- @c1 Engagement | Auditor | Auditor, client ack. | __@c1b Before audit__
- @c2 Confirmation | Client (auditor ctrl) | Client (CFO) | __@c2b Fieldwork__
- @c3 Legal inquiry | Client (auditor ctrl) | Client (CEO, CFO) | __@c3b Close to report__
- @c4 Representation | Client | __@c4b* CEO and CFO__ | __@c4c* Report date__
- @c5 Control letter | Auditor | Auditor | __@c5b* Within 60 days__
--- @bug1
# Date drill 1: __@ti2 March 6 report, March 13 release__
table Proposed letter date | Appropriate?
- @b1 Engagement letter dated __@b1b=yellow March 1__ | @b1a! ((@b1r=black No))
- @b2 Lawyer's reply effective __@b2b Feb 20__ | @b2a! ((@b2r Yes))
--- @bug2
# Date drill 2: __@ti3 release date vs. 60-day clock__
table Proposed letter date | Appropriate?
- @b3 Rep letter dated __@b3b=yellow March 13__ | @b3a! ((@b3r=black No))
- @b4 Control letter dated __@b4b=yellow May 20__ | @b4a! ((@b4r=black No))
text @b5 60 days after March 13 ends __@b5b* May 12__, Year 2
--- @who5
# Quick check: __@ti4 who sends and signs__?
table Proposed setup | Accurate?
- @z1 Rep letter from auditor, signed by auditor | @z1a! ((@z1r=black No))
- @z2 Legal letter from auditor to lawyer | @z2a! ((@z2r=black No))
- @z3 Confirmation from client, signed by CFO | @z3a! ((@z3r Yes))
- @z4 Control letter from client, signed by CFO | @z4a! ((@z4r=black No))
--- @pca5
# Four ways __@ti5 PCAOB__ changes these letters
table Letter | What changes for an issuer
- @q1 Engagement | Provided __@q1b* every year__ to the audit committee
- @q2 Confirmation | Negative requests __@q2b=yellow* never__ stand alone
- @q3 Representation | Integrated audit adds __@q3b internal control__ reps
- @q4 Control letter | Sent __@q4b* before__ the auditor's report is issued
```

Put [ti1] all five side by side. [c1] Engagement: auditor sends, client acknowledges, dated [c1b] before the audit. [c2] Confirmation: client letterhead under auditor control, CFO signs, during [c2b] fieldwork. [c3] Legal letter: client letterhead under auditor control, CEO and CFO sign, reply [c3b] close to report date. [c4] Representation: management to auditor, [c4b] CEO and CFO sign, [c4c] report date. [c5] Control letter: auditor sends [c5b] within 60 days after release for nonissuers, or before issuance for issuers. [bug1] Test [ti2] two dates for our March 6 report released March 13. [b1] Engagement letter dated [b1b] March 1? [b1a] [b1r] No, agree before the audit. [b2] Lawyer's reply effective [b2b] February 20? [b2a] [b2r] Yes, close enough to March 6. [bug2] Test [ti3] two more. [b3] Rep letter dated [b3b] March 13? [b3a] [b3r] No, must match March 6 report date. [b4] Nonissuer control letter dated [b4b] May 20? [b4a] [b4r] No; [b5] 60 days ended [b5b] May 12. [who5] Quick check on [ti4] who sends and signs. [z1] Rep letter from auditor? [z1a] [z1r] No, client signs. [z2] Legal letter from auditor? [z2a] [z2r] No, client signs. [z3] Confirmation from client signed by CFO? [z3a] [z3r] Yes. [z4] Control letter from client? [z4a] [z4r] No, auditor signs. [pca5] Four [ti5] PCAOB issuer rules: [q1] engagement letter [q1b] yearly to audit committee, [q2] negative confirmations [q2b] never sole tests, [q3] integrated-audit [q3b] internal control reps, [q4] and control letter [q4b] before report issuance.

## Recap (recap)

```screen
# The five audit letters, __@ti1 in six lines__
recap
- @r1 :mail: Letterheads | Two from __@r1b* auditor__; three from __@r1c* client__
- @r2 :send: Control | Confirmations and legal replies go __@r2b* to auditor__
- @r3 :gavel: Legal letter | Lawyer __@r3b* confirms duty__, never lists unasserted claims
- @r4 :calendar: Rep letter | Always __@r4b* report date__; late sign moves it
- @r5 :shield-alert: Control effects | Explain in words; __@r5b* never must quantify__
- @r6 :ban: "None found" | __@r6b* No sig. deficiencies__ barred; __@r6c* no mat. weaknesses__ OK
```

Wrap up all five letters [ti1] in six lines. [r1] Engagement and control letters come from the [r1b] auditor; confirmation, legal, and rep letters come from the [r1c] client. [r2] Confirmations and legal letters stay under auditor control with replies going [r2b] straight to the auditor. [r3] For unasserted claims, the lawyer [r3b] confirms its duty to advise and never volunteers unlisted claims. [r4] The rep letter is signed by CEO and CFO as of the [r4b] report date, and signing late moves the date. [r5] Control letters explain potential effects in words, with [r5b] no need to quantify. [r6] And [r6b] no significant deficiencies is barred, while [r6c] no material weaknesses is allowed.

## Where to go next (outro)

Check the letterhead, the signer, and the date first, and almost every audit letter question unlocks right away. [links] Read all five complete sample letters and try practice questions and simulations for free at cpabear.com. [next] Next time, a second partner steps in to review the engagement before the report goes out, and we unpack what changed for firms under QC 1000. [date] See you there.
