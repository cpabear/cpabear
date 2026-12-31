---
number: 5.13
title: Who has to be told // about an illegal act?
subtitle: Management, the board, and the SEC, and what it does to the report
bear: biplane
voice: Rob
spoken: shine
strip: Inside | Outside | Section 10A | Report
links: Compliance with Laws and Regulations: the chapter, practice questions, and simulations
---

## Two questions when a law is broken (hook)

```screen
# Noncompliance raises __@ti1 two urgent questions__
[left 38]
image law-books 1:1 w=480
[right]
big @nc __@nc2* Noncompliance__
list plain
- @q1 __@q1b* Who has to be told__, inside or outside?
- @q2 What does it do to __@q2b* the auditor's report__?
small @pca AICPA calls it noncompliance; PCAOB calls it illegal acts
--- @def
# What counts as __@ti2 the company's__ noncompliance?
cards h=240
- @c1 ![dump-drums] __@c1b* On the company's behalf__ ;; Intentional __@c1c or by mistake__
- @c2 ![wallet] __@c2b=yellow Personal misconduct__ ;; Unrelated to business: // __@c2c=yellow does not count__
--- @law
# You are __@ti3=yellow an auditor, not a lawyer__
[left 38]
image lawyer 1:1 w=460
[right]
list
- (x@lg) @lg The auditor does __@lg2=yellow not decide legal guilt__
- (v@ev) @ev Focus on __@ev2* statement effects__ // and required notices
- (v@cs) @cs You may suggest that the client // __@cs2 consult legal counsel__
```

When a client breaks a law, [nc] [nc2] noncompliance is the AICPA term, [pca] while PCAOB standards call it illegal acts. Either way, finding one raises [ti1] two urgent questions. [q1] [q1b] Who has to be told, inside or outside? [q2] And what does it do to [q2b] the auditor's report? [def] First, know what counts as [ti2] the company's noncompliance. [c1] It covers acts by the entity or [c1b] on its behalf, whether intentional [c1c] or by mistake. [c2] It excludes [c2b] personal misconduct unrelated to business, like a director's own taxes. [c2c] That does not count. [law] Second, you are [ti3] an auditor, not a lawyer. [lg] You do [lg2] not make legal determinations. [ev] You evaluate [ev2] statement effects and required communications, [cs] and you may suggest that management [cs2] consult legal counsel. [title] In this video, we'll follow one public company through [case] a suspected bribe, then trace [inside] who hears inside, [noclar] ethics and confidentiality, [outside] four outside exceptions, [sec10a] Section 10A's exact clocks, [fines] penalty accounting, and [report] every report ending.

## What turned up at Grizzly Logistics Inc. (case)

```screen
# Meet __@ti1 Grizzly Logistics Inc.__
[left 38]
image office 1:1 w=460
[right]
big Grizzly Logistics Inc.
list plain
- @iss A public freight company: an __@iss2* SEC issuer__
- @mat Year 2 overall materiality: __@mat2 $200,000__
- @aud Audited by __@aud2 Bear Partners LLP__
--- @fee
# A customs fee __@ti2=yellow nearly four times normal__
[left 38]
image consultant 1:1 w=450
[right]
columns h=320 %
- (legend) gray Foreign agent commission rate
- @u4 Usual rate | ((@u4b=black 4%))
- @u15 This agent | ((@u15b 15%))
text @amt __@amt2 $180,000__ paid, __@nsv=yellow no services listed__: // possible __@fcp* FCPA__ violation
--- @stp
# Four immediate steps __@ti3 when you spot a clue__
svg h=420
<trail y="250" stops="s1 190, s2 590, s3 990, s4 1390" />
<g data-at="s1"><icon name="search" x="190" y="130" size="64" /><text x="190" y="324" text-anchor="middle" hl="s1b">Understand</text><text class="ax" x="190" y="374" text-anchor="middle">What happened</text></g>
<g data-at="s2"><icon name="coins" x="590" y="130" size="64" /><text x="590" y="324" text-anchor="middle" hl="s2b">Evaluate</text><text class="ax" x="590" y="374" text-anchor="middle">Fines and notes</text></g>
<g data-at="s3"><icon name="messages-square" x="990" y="130" size="64" /><text x="990" y="324" text-anchor="middle" hl="s3b">Discuss</text><text class="ax" x="990" y="374" text-anchor="middle">Leaders and board</text></g>
<g data-at="s4"><icon name="clipboard-list" x="1390" y="130" size="64" /><text x="1390" y="324" text-anchor="middle" hl="s4b">Reassess</text><text class="ax" x="1390" y="374" text-anchor="middle">Audit risk and reps</text></g>
```

Our client is [ti1] Grizzly Logistics Inc. [iss] It is a public freight company registered with the Securities and Exchange Commission, an [iss2] SEC issuer. [mat] Year 2 materiality is [mat2] $200,000, [aud] and our firm is [aud2] Bear Partners. [fee] Testing selling expenses, we hit a red flag. [u4] Grizzly normally pays foreign customs agents [u4b] 4%. [u15] One agent received [u15b] 15%, [ti2] nearly four times normal. [amt] The company paid [amt2] $180,000 on invoices with [nsv] no services listed, pointing to possible bribery under the Foreign Corrupt Practices Act, or [fcp] FCPA. [stp] When a clue surfaces, take [ti3] four steps right away. [s1] [s1b] Understand the act and circumstances. [s2] Gather information to [s2b] evaluate fines and disclosures. [s3] [s3b] Discuss it with management and governance, and suggest counsel. [s4] And [s4b] reassess audit risk and written representations, documenting everything.

## Who hears inside the company (inside)

```screen
strip 1
# Start inside with __@ti1 those charged with governance__
fork
- @f1 More than __@f1b clearly inconsequential__? ;; Not trivial | @f1n No > No duty to report
- @f2 Are leaders __@f2b clear of it__? ;; Not involved | @f2n No > __@f2c* Go one level higher__
- @f3 (end) Tell __@f3b* those charged with governance (TCWG)__
--- @urg
# Intentional and material? __@ti2* Do not wait__
[left 38]
image board 1:1 w=460
[right]
list plain
- @im Believed __@im2* intentional and material__
- @as Communicate __@as2* as soon as practicable__
- (x@hd) @hd Do __@hd2=yellow not hold it__ for routine // end-of-audit letters
--- @vp
# Never send it back to __@ti3=yellow someone involved__
[left 38]
image boss 1:1 w=460
[right]
list plain
- @inv Grizzly Logistics Inc.'s operations chief // __@inv2 approved the $180,000__
- (x@no) @no Do __@no2=yellow not ask that officer__ to look into it
- (v@ac) @ac Escalate straight to the // independent __@ac2* audit committee__
--- @top
# What if __@ti4=yellow nobody sits higher__?
[left 38]
image lawyer-reply-scales 1:1 w=460
[right]
big Founder-owned private company
list plain
- @fd Founder is both __@fd2 management and board__
- @lg No higher authority? // Consider __@lg2* obtaining legal advice__
- @wd Also weigh __@wd2* withdrawing__ from the audit
--- @intg
# Question __@ti5 management's integrity__
strip done 1 @intg Audit committee
[left 38]
image locked-files 1:1 w=450
[right]
list plain
- @rp Management represents it disclosed all // __@rp2 known or suspected noncompliance__
- @tr If leaders took part, can we trust // __@tr2=yellow any representation__?
- @co Reassess whether to __@co2 continue the audit__
```

First, who hears inside the company? [f1] Ask if it is more than [f1b] clearly inconsequential. [f1n] If trivial, no report is required. [f2] Next, ask if leaders are [f2b] clear of it. [f3] If they are, tell [ti1] [f3b] those charged with governance, or {TCWG|T C W G}. [f2n] If management or governance may be involved, [f2c] go one level higher. [urg] Timing counts too. [im] When an act looks [im2] intentional and material, [as] tell them [as2] as soon as practicable. [hd] [ti2] Do not wait and [hd2] do not save it for routine closing letters. [vp] At Grizzly, [inv] the head of operations [inv2] approved the $180,000. [no] Because that officer is involved, [ti3] never send it back and [no2] do not ask them to investigate. [ac] Bear Partners goes straight to the independent [ac2] audit committee. [top] Change one fact. In a private firm where [fd] one founder is both [fd2] management and the entire board, [ti4] nobody sits higher. [lg] Then consider [lg2] obtaining legal advice [wd] and [wd2] withdrawing. [intg] Anytime management is involved, [ti5] question their integrity. [rp] Management signs that it disclosed all [rp2] known or suspected noncompliance. [tr] Can we trust [tr2] any representation now? [co] We weigh whether we can [co2] continue the audit.

## Ethics and confidentiality (noclar)

```screen
# What the AICPA's __@ti1* NOCLAR__ rule asks for
[left 38]
image audit 1:1 w=460
[right]
big @no __@no2* NOCLAR__
small Noncompliance With Laws and Regulations
list plain
- @io Under the AICPA __@io2 Integrity and Objectivity__ Rule
- @st Understand it and __@st2 discuss it internally__
- @fa Consider further action, // including __@fa2* withdrawal__
--- @conf
# Confidentiality __@ti2=yellow still comes first__
buckets h=190
- @us ![locked-files] __@usb* AICPA Code (U.S.)__
  - @u1 Does __@u1b=yellow* not override__ // client confidentiality
  - @u2 Need __@u2b consent or legal duty__ // to go outside
- @in ![globe] __@inb International ethics__
  - @i1 Allows outside reporting // __@i1b in the public interest__
  - @i2 __@i2b=yellow Exam trap__: keep these // two rules apart
--- @noout
# Who you __@ti3=yellow cannot__ call on your own
cards h=190
- @p1 ![newspaper] The press ;; __@p1b=yellow Breaches__ // confidentiality
- @p2 ![phonecall] Donors or banks ;; __@p2b=yellow No exception__ // for inquiries
- @p3 ![government] A regulator ;; __@p3b=yellow Only if law__ // requires it
```

Before going outside, check the ethics rule. [no] Under the AICPA Code, [no2] [ti1] NOCLAR means Noncompliance With Laws and Regulations. [io] It sits in the [io2] Integrity and Objectivity Rule. [st] Understand the act and [st2] discuss it internally with management and governance, [fa] then weigh further action including [fa2] withdrawal. [conf] Now spot the exam trap. [in] [inb] International ethics rules allow reporting severe acts outside [i1] [i1b] in the public interest. [us] The [usb] U.S. AICPA Code does [u1] [u1b] not override client confidentiality. [ti2] Confidentiality still comes first. [u2] Without [u2b] consent or a legal duty, you stay silent outside. [i2] [i2b] Never confuse the U.S. rule with the international rule. [noout] So who can you [ti3] not call on your own? [p1] Not the press, which [p1b] breaches confidentiality. [p2] Not a donor or lender asking questions, because there is [p2b] no exception for outside inquiries. [p3] And not a regulator, [p3b] unless law or audit rules require it.

## Four exceptions outside the company (outside)

```screen
strip 2
# Only __@ti1 four paths__ open the door outside
list numbers
- @e1 __@e1b* Successor auditor__ ;; With client permission
- @e2 __@e2b* Subpoena__ ;; Compelled by a court
- @e3 __@e3b* Government audits__ ;; Yellow Book and single audits
- @e4 __@e4b* Section 10A__ ;; Public companies to the SEC
--- @suc
# Exception one: __@ti2 the next auditor__
[left 38]
image predecessor-auditor-handover 1:1 w=460
[right]
list plain
- @bf AICPA rule: successor asks __@bf2* before accepting__ // about fraud and NOCLAR
- @dc Must __@dc2 document__ the inquiries
- @pm Predecessor answers only // with __@pm2* client permission__
--- @sub
# Exceptions two and three: __@ti3 courts and grants__
strip done 2 @sub 4 exceptions
cards h=240
- @k1 ![gavel] __@k1b* Subpoena__ ;; A court compels // the auditor to answer
- @k2 ![yellow-book-four-pillars] __@k2b* Government audits__ ;; Yellow Book and single audits may // require reporting to __@k2c the agency__
```

When does the door open outside? Only on [ti1] four paths. [e1] A [e1b] successor auditor's inquiries. [e2] A court [e2b] subpoena. [e3] [e3b] Government audits under the Yellow Book or single audit rules. [e4] And [e4b] Section 10A for public companies. [suc] Look at exception one, [ti2] the next auditor. [bf] Under AICPA standards, a successor asks the predecessor about fraud and NOCLAR [bf2] before accepting, [dc] and must [dc2] document those inquiries. [pm] Because confidentiality still applies, the predecessor answers only with [pm2] client permission. [sub] Next come [ti3] courts and grants. [k1] A valid [k1b] subpoena compels disclosure in legal proceedings. [k2] And in [k2b] government audits under the Yellow Book or single audits, rules may require reporting material noncompliance directly to [k2c] the funding agency. Now let's trace exception four at Grizzly Logistics Inc.

## Section 10A's exact clocks (sec10a)

```screen
strip 3
# Three triggers escalate __@ti1 Section 10A__ to __@ti1b the board__
stairs
- @q1 Is the illegal act // __@q1b material__? | @q1n No > Stops
- @q2 Did leaders fail // to __@q2b fix it__? | @q2n No > __@q2c* Stops__
- @q3 Modified report // or __@q3b resignation__? | @q3n No > Stops
- @q4 (end) Report to // __@q4b* full board__
--- @act
# If the board fixes it, __@ti2 Section 10A stops__
[left 38]
image shield 1:1 w=460
[right]
list plain
- @st1 First step: inform management and // __@st1b the audit committee__
- @st2 If they take __@st2b* timely and appropriate // remedial action__
- @st3 No report to full board // and __@st3b* no report to the SEC__
--- @clk
# Two __@ti3* one-business-day__ clocks
svg h=560
<g data-at="clk"><picture name="audit" x="180" y="300" width="260" height="220" /><text x="180" y="350" text-anchor="middle">Bear Partners LLP</text></g>
<g data-at="mon"><picture name="board" x="790" y="300" width="260" height="220" /><text x="790" y="350" text-anchor="middle">Full board</text></g>
<g data-at="tue"><picture name="government" x="1400" y="300" width="260" height="220" /><text x="1400" y="350" text-anchor="middle">The SEC</text></g>
<text class="ax" x="485" y="92" text-anchor="middle" data-at="mon">Monday</text>
<arrow x="340" y="116" width="290" class="green" data-at="mon+0.3" text="Our report" />
<text class="ax" x="1095" y="92" text-anchor="middle" data-at="tue">By Tuesday</text>
<arrow x="950" y="116" width="290" class="green" data-at="tue+0.3" text="Board notice" />
<arrow x="340" y="216" width="290" class="gray" way="back" data-at="cpy" text="A copy" />
<text class="ax" x="180" y="424" data-at="noc">No copy by the end of Tuesday?</text>
<arrow x="180" y="446" width="1220" class="green" data-at="wed" text="By Wednesday: auditor furnishes report to the SEC" />
--- @trp
# Two Section 10A __@ti4=yellow exam traps__
strip done 3 @trp 1 + 1 days
buckets h=190
- @t1 ![government] __@t1b* Report goes to the SEC__
  - @r1 __@r1b=yellow Not the PCAOB__
  - @r2 PCAOB oversees audit firms, // not Section 10A notices
- @t2 ![leaving] __@t2b* Resigning does not end it__
  - @r3 Auditor __@r3b may resign__
  - @r4 Must still furnish report // __@r4b* within one business day__
```

Under the Securities Exchange Act, [ti1] Section 10A governs issuer escalation. Once management and the audit committee know, three triggers send it [ti1b] to the full board. [q1] Is the illegal act [q1b] material? [q1n] If not, it stops. [q2] Did senior management and the board fail to [q2b] fix it in time? [q2n] If they acted, it [q2c] stops. [q3] Will that failure cause a modified report or [q3b] resignation? [q3n] If not, it stops. [q4] When all three are yes, report directly to the [q4b] full board of directors. [act] Notice that variation. [st1] Once we inform management and [st1b] the audit committee, [st2] if they take [st2b] timely and appropriate remedial action, [ti2] Section 10A stops. [st3] No report goes to the full board and [st3b] nothing goes to the SEC. [clk] If Grizzly's board fails to act, Section 10A starts [ti3] two one-business-day clocks. [mon] On Monday, Bear Partners delivers its formal report to the full board. [tue] By Tuesday, one business day later, the board must notify the SEC [cpy] and send us a copy. [noc] No copy by Tuesday's close? [wed] By Wednesday, one business day later, Bear Partners furnishes its report to the SEC itself. [trp] Watch [ti4] two exam traps. [t1] The [t1b] report goes to the SEC, [r1] [r1b] never the PCAOB. [r2] The PCAOB inspects audit firms, not issuer Section 10A notices. [t2] Second, [t2b] resigning does not stop the clock. [r3] You [r3b] may resign, [r4] but if no copy arrived, you must still furnish your report to the SEC [r4b] within one business day.

## How fines hit the numbers (fines)

```screen
# A possible fine is __@ti1 a loss contingency__
table Likelihood of fine | Required U.S. GAAP accounting
- @pb __@pb2 Probable__, estimable | __@pb3* Accrue__ best estimate (or minimum)
- @pn Probable, __@pn2 no estimate__ | __@pn3* Disclose__ only
- @rp __@rp2 Reasonably possible__ | __@rp3* Disclose__ only, no accrual
- @rm __@rm2 Remote__ | __@rm3 Neither__ accrue nor disclose
--- @rng
# Grizzly Logistics Inc. has __@ti2* a best estimate__
stack max=1200000 FCPA penalty range: $500,000 to $1,200,000
- @ac green 750000 __@ac2* $750,000__ ;; Best estimate: accrue now
- @ex (hatch) 450000 __@ex2* Up to $450,000 more__ ;; Disclose in notes
text @min Use the __@min2 $500,000 minimum__ only if // __@min3=yellow no number in the range__ is better
--- @und
# Accruing only the low end __@ti3=yellow breaks GAAP__
eq @b1 $750,000 needed | @b2 - $500,000 booked | @b3 = ((@b3b $250,000 short))
stack max=250000 Understatement vs. materiality
- @b3 green 250000 $250,000 ;; Liability understated
stack max=250000
- @mt gray 200000 __@mt2 $200,000__ ;; Overall materiality
--- @omd
# Skipping a disclosure is __@ti4=yellow still a misstatement__
[left 38]
image fine-notice 1:1 w=460
[right]
list plain
- @om1 Fine is only __@om1b reasonably possible__
- @om2 Accrue __@om2b $0__, but __@om2c* disclose__ the range
- @om3 Leaving out that note is // __@om3b=yellow* a GAAP departure__
```

Before picking the audit opinion, check how a penalty hits the numbers under U.S. GAAP. [ti1] A possible fine is a loss contingency. [pb] If [pb2] probable and estimable, [pb3] accrue the best estimate inside the range, or the minimum only if no number is better, and disclose any excess. [pn] If probable with [pn2] no estimate, [pn3] disclose only. [rp] If [rp2] reasonably possible, [rp3] disclose without accruing. [rm] If [rm2] remote, [rm3] do neither. [rng] Counsel says Grizzly's FCPA fine is probable, from $500,000 to $1,200,000, with [ac] [ac2] $750,000 as [ti2] the best estimate. Grizzly accrues $750,000 [ex] and discloses up to [ex2] $450,000 more. [min] Accruing the [min2] $500,000 minimum applies only when [min3] no number in the range is better. [und] Suppose Grizzly books only $500,000. [b1] $750,000 needed [b2] minus $500,000 booked [b3] leaves liabilities [b3b] $250,000 short, [mt] above [mt2] $200,000 materiality. That [ti3] breaks GAAP materially. [omd] And watch the disclosure trap. [om1] Even if a fine is only [om1b] reasonably possible, [om2] you accrue [om2b] zero, but must [om2c] disclose it. [om3] [ti4] Skipping that disclosure is [om3b] still a GAAP departure.

## What it does to the audit report (report)

```screen
strip 4
# Breaking a law can still end __@ti1* unmodified__
[left 38]
image signs-report 1:1 w=460
[right]
big @cl __@cl2* Unmodified (unqualified) opinion__
list plain
- @ok Fine is __@ok2 properly accrued__ // and disclosed under GAAP
- @st Statements are __@st2 fairly presented__
- @sp Opinion covers __@sp2 the statements__, // not flawless operations
--- @mis
# Refusing to fix it: __@ti2* qualified or adverse__
[left 38]
image adverse-vs-disclaimer-twin 1:1 w=460
[right]
table Material GAAP departure | Opinion
- @q1 Material, __@q1b not pervasive__ | __@q1c* Qualified__
- @q2 Material __@q2b and pervasive__ | __@q2c* Adverse__
note @eom Never use __@eom2=yellow emphasis-of-matter__ // for an omitted disclosure
--- @scp
# Blocked from lawyers: __@ti3* scope limitation__
[left 38]
image scope-limitation-locked-door 1:1 w=460
[right]
list plain
- @bl Management __@bl2 blocks access__ // to outside legal counsel
- @ev Auditor __@ev2 lacks evidence__ // on the act or penalty
- @op Result: __@op2* qualified or disclaimer__, // __@op3=yellow not adverse__
--- @gc
# License revoked? Check __@ti4* going concern__
strip done 4 @gc Report matched
[left 38]
image going-concern-lifeline 1:1 w=460
[right]
list plain
- @rv Regulator moves to revoke // a __@rv2 vital operating license__
- @sd Raises __@sd2 substantial doubt__ // about staying in business
- @sc Adequate notes: __@sc2* unmodified__ // plus __@sc3* going concern__ (PCAOB paragraph)
```

Now match every ending to the audit report. [cl] Can a client break a law and still get [ti1] an [cl2] unmodified, or unqualified, opinion? Yes. [ok] If Grizzly [ok2] properly accrues the $750,000 and discloses the rest, [st] the statements are [st2] fairly presented. [sp] The opinion covers [sp2] the statements, not spotless operations. [mis] What if management refuses to fix a material misstatement or omitted disclosure? [q1] If material [q1b] and not pervasive, [q1c] [ti2] qualified. [q2] If material [q2b] and pervasive, [q2c] adverse. [eom] Never use an [eom2] emphasis-of-matter paragraph to paper over a missing disclosure. [scp] What if management [bl] [bl2] blocks Bear Partners from speaking with outside lawyers, [ev] leaving us [ev2] without evidence? [op] That is a [ti3] scope limitation: [op2] qualified or disclaimer, [op3] never adverse. [gc] Finally, what if a regulator moves to revoke [rv] a [rv2] vital operating license, [sd] raising [sd2] substantial doubt about [ti4] going concern? [sc] With adequate notes, the opinion stays [sc2] unmodified, plus a separate [sc3] going concern section, or explanatory paragraph under PCAOB rules.

## From discovery to the final report (recap)

```screen
strip off
# Who has to be told, and __@ti1 what the report says__
recap
- @r1 :building-2: Inside | Tell __@z1* TCWG__ above trivial; bypass anyone involved
- @r2 :lock: Confidentiality | AICPA NOCLAR __@z2=yellow* never overrides__ confidentiality
- @r3 :door-open: Four paths | __@z3* Successor__, subpoena, government rules, Section 10A
- @r4 :clock: Section 10A | Board gets __@z4* 1 business day__; then auditor gets __@z4b* 1 day__
- @r5 :coins: Fines | Accrue __@z5* best estimate__ (or minimum); notes count
- @r6 :file-check: Report | __@z6* Unmodified__ if fixed; __@z6b* qualified, adverse, or disclaimer__
```

Let's review [ti1] every path on one screen. [r1] Inside, tell [z1] {TCWG|T C W G} about anything above clearly inconsequential, promptly if intentional and material, bypassing anyone involved. [r2] Under AICPA NOCLAR, ethics [z2] never override confidentiality. [r3] Go outside only on four paths: [z3] successor inquiries with permission, a subpoena, government audit rules, or Section 10A. [r4] Under Section 10A, if remedial action fails, the board gets [z4] one business day to tell the SEC, and if no copy arrives, the auditor gets [z4b] one business day to report to the SEC, even after resigning. [r5] For fines, accrue the [z5] best estimate, or minimum when no guess is better, and never omit disclosures. [r6] And the report stays [z6] unmodified if fixed, or [z6b] qualified, adverse, or disclaimed when misstatements or scope limits remain.

## Where to go next (outro)

Knowing where the escalation ladder stops protects both investors and your client's confidentiality. [links] The full Compliance with Laws and Regulations chapter, practice questions, and simulations are free on cpabear.com. [next] That wraps up risk assessment, fraud, and compliance. In the next video, we open internal control by walking through the five parts of COSO inside one small company. [date] See you there.
