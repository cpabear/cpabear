---
number: 12.14
title: After the report // is out
subtitle: Omitted procedures, issuer deficiencies, and 1933 Act stock offerings
bear: star
voice: Rob
spoken: shine
strip: Omitted test | Issuer rules | 1933 Act | Consent & comfort
links: Subsequent Events: the chapter, practice questions, and simulations
---

## Two reasons an auditor goes back (hook)

```screen
# The report is out. __@ti1 Are you really done__?
[left 38]
image report 1:1 w=480
[right]
big Usually, the search stops
list plain
- @st After the report date, we have // __@st2 no duty to search__ for new facts
- @tw Two situations pull the auditor // __@tw2* back into the file__
- @ex Tested under both __@ai AICPA__ // and __@pc PCAOB__ standards
--- @two
# __@ti2 Two very different__ reasons to return
cards h=200
- @c1 ![workpaper-review-notes] __@c1b* A test nobody did__ ;; Inspection spots an // __@c1c omitted procedure__
- @c2 ![shareholders] __@c2b* A stock offering__ ;; Report reused in a // __@c2c 1933 Act__ registration
--- @dif
# Notice how __@ti3 the first one__ differs
buckets h=180
- @d1 ![report] Subsequently discovered fact
  - @d1 Problem in the __@d1b financial statements__
  - @d1 New facts about the company
- @d2 ![workpaper-review-notes] Omitted procedure
  - @d2 Problem in the __@d2b* auditor's own work__
  - @d2 Nothing yet suggests an error
```

Once your audit report is signed and released, [ti1] are you really done? [st] Normally, yes: after the report date, you have [st2] no duty to search for new events. [tw] Yet two high-stakes situations pull an auditor [tw2] back into the file, [ex] tested under [ai] American Institute of Certified Public Accountants, or AICPA, and [pc] Public Company Accounting Oversight Board, or PCAOB, standards. [two] Here are [ti2] the two triggers. [c1] First, [c1b] a test nobody did: a peer review or inspection spots an [c1c] omitted procedure. [c2] Second, [c2b] a stock offering: your client reuses your report in a [c2c] Securities Act of 1933 registration statement. [dif] Notice how [ti3] an omitted procedure differs from a subsequently discovered fact. [d1] A subsequently discovered fact is a problem in the [d1b] financial statements. [d2] An omitted procedure is a gap in the [d2b] auditor's own work, when nothing yet suggests an error. [title] Today we'll [omit] handle two missed tests for a private client, compare [issuer] public-company rules, extend [reg] our search for a stock offering, check [pred] the predecessor's narrow role, and unpack [consent] consents, awareness letters, and comfort letters.

## A test nobody did at Polar Apparel Co. (omit)

```screen
# August inspection at __@ti1 Polar Apparel Co.__
strip 1
[left 38]
image warehouse 1:1 w=460
[right]
big Polar Apparel Co. (AICPA / GAAS)
list plain
- @p1 Bear Partners LLP dated Year 1 // report __@p1b March 5__ (released March 12)
- @p2 Polar Apparel Co.'s __@p2b bank relies__ // on that report
- @p3 No duty to search old files, // but inspection flags __@p3b* two skipped tests__
--- @step
# Under AICPA (GAAS): __@ti2 two gates decide__
stairs
- @q1 Does the omission impair // __@q1b* present support__? | @q1n No > __@q1x Other tests cover it__
- @q2 Are users __@q2b* relying__ // (or likely to rely)? | @q2n No > __@q2x Stop here__
- @q3 (end) __@q3b* Perform now__ // or alternative
- @q4 (note) Do not wait for // next year's audit
--- @ca
# Skipped test A: __@ti3 other work compensated__
[left 38]
image cash 1:1 w=460
[right]
big Unsent receivable confirmations
list plain
- @a1 Team never sent planned // __@a1b customer confirmations__
- @a2 Team traced __@a2b* subsequent cash receipts__ // to every large balance (zero exceptions)
- @a3 Opinion is __@a3b* still supported__: // __@a3c no further action__ needed
--- @cb
# Skipped test B: __@ti4 support is impaired__
[left 38]
image audit 1:1 w=460
[right]
big Missing inventory valuation tests
list plain
- @b1 No test on __@b1b inventory valuation__, // and no other procedure covered it
- @b2 Bank still relies on Bear Partners LLP: // __@b2b* promptly perform__ test or alternatives
- @b3 Never __@b3b=yellow pull the report__ first // without checking the facts
--- @alt
# What __@ti7 alternative procedures__ look like
[left 38]
image invoice 1:1 w=460
[right]
big Testing Year 1 inventory in August
list plain
- @al1 Inspect Year 1 __@al1b vendor invoices__ // to verify original cost
- @al2 Check Year 2 __@al2b selling prices__ // for lower of cost and net realizable value
- @al3 If current counts are used, // __@al3b roll back__ transactions to Year 1
--- @out1
# If the added test __@ti5 finds a year-end error__
svg h=340
<trail y="106" stops="f1 150, f2 550, f3 950, f4 1390" />
<icon name="search" x="150" y="16" size="60" /><text x="150" y="182" text-anchor="middle" font-weight="500" hl="f1b">Test done</text><text x="150" y="236" text-anchor="middle" class="ax">Finds error true<tspan x="150" dy="44">at report date</tspan></text>
<icon name="message-circle" x="550" y="16" size="60" /><text x="550" y="182" text-anchor="middle" font-weight="500" hl="f2b">Discuss</text><text x="550" y="236" text-anchor="middle" class="ax">Management and<tspan x="550" dy="44">governance first</tspan></text>
<icon name="file-pen" x="950" y="16" size="60" /><text x="950" y="182" text-anchor="middle" font-weight="500" hl="f3b">Revise</text><text x="950" y="236" text-anchor="middle" class="ax">New report with<tspan x="950" dy="44">emphasis paragraph</tspan></text>
<icon name="shield-alert" x="1390" y="16" size="60" /><text x="1390" y="182" text-anchor="middle" font-weight="500" hl="f4b">If refused</text><text x="1390" y="236" text-anchor="middle" class="ax">Act to prevent<tspan x="1390" dy="44">future reliance</tspan></text>
--- @out2
# Two other outcomes __@ti6 after the test__
buckets h=180
- @o1 ![checklist] Test finds no error
  - @o1 Opinion stays __@o1b supported__
  - @o1 __@o1c Document__ the added work
- @o2 ![lawyer] __@o2b=yellow Cannot perform__ test
  - @o2 Neither omitted nor alternative // procedures are possible
  - @o2 __@o2c* Consult legal counsel__ on duties
```

Start with [ti1] Polar Apparel Co., a nonissuer under AICPA Generally Accepted Auditing Standards, or GAAS. [p1] Bear Partners LLP dated its Year 1 report [p1b] March 5, Year 2, and released it March 12. [p2] Polar's [p2b] bank relies on that report. [p3] You have no duty to hunt through old files, yet an August inspection flags [p3b] two skipped tests. [step] Under GAAS, [ti2] two gates decide if you go back. [q1] First, does the omission impair [q1b] present support for the opinion? [q1n] If other work covers it, [q1x] stop. [q2] Second, are users [q2b] relying or likely to rely? [q2n] If nobody relies, [q2x] stop. [q3] Pass both gates, and [q3b] perform the omitted or alternative procedure promptly. [q4] Never wait for next year's audit. [ca] Skipped test A: [ti3] unsent receivable confirmations. [a1] The team never mailed [a1b] confirmations. [a2] Yet it traced [a2b] subsequent cash receipts to every large account with zero exceptions. [a3] The opinion is [a3b] still supported, so [a3c] no further action is needed. [cb] Skipped test B: [ti4] missing inventory valuation testing. [b1] Nothing tested [b1b] valuation. [b2] Because the bank relies on Bear Partners LLP, we [b2b] promptly perform the test or alternatives. [b3] Never [b3b] pull the report first before checking facts. [alt] Here is what [ti7] alternative procedures look like in August. [al1] Inspect Year 1 [al1b] vendor invoices for cost, [al2] check Year 2 [al2b] selling prices for net realizable value, [al3] or count current stock and [al3b] roll back transactions to December 31. [out1] What if that work [ti5] finds a year-end error? [f1] Once you [f1b] uncover an error true at March 5, switch to subsequently discovered facts rules. [f2] [f2b] Discuss it with management and governance. [f3] If Polar [f3b] revises, issue a new report with an emphasis-of-matter paragraph. [f4] [f4b] If management refuses, notify governance and prevent reliance. [out2] Look at the [ti6] two other outcomes. [o1] No error means the opinion stays [o1b] supported; [o1c] document the work. [o2] If you [o2b] cannot perform any procedure, [o2c] consult legal counsel.

## How issuer rules go further (issuer)

```screen
# For an issuer: __@ti1 PCAOB AS 2901__ goes wider
strip 2
strip done 1 @is0 Assess, then act promptly
[left 38]
image pcaob-board 1:1 w=460
[right]
big Broader scope: engagement deficiencies
list plain
- @i1 Covers __@i1b omitted procedures__
- @i2 Also covers __@i2b* insufficient evidence__ // or any __@i2c PCAOB standard failure__
- @i3 Firm takes __@i3b* prompt remedial action__ // after report issuance
--- @exi
# Beyond skipped tests: __@ti4 an example__
[left 38]
image workpaper-review-notes 1:1 w=460
[right]
big PCAOB AS 2901 applies even when a test ran
list plain
- @e1 Team tested revenue, so // __@e1b no procedure was skipped__
- @e2 Inspection finds sample size // gave __@e2b=yellow insufficient evidence__
- @e3 Still an __@e3b* engagement deficiency__: // firm must remediate and document
--- @ist
# What PCAOB AS 2901 __@ti3 requires next__
svg h=340
<trail y="106" stops="s1 220, s2 790, s3 1360" />
<icon name="clipboard-check" x="220" y="16" size="60" /><text x="220" y="182" text-anchor="middle" font-weight="500" hl="s1b">Assess &amp; test</text><text x="220" y="236" text-anchor="middle" class="ax">Check opinion support;<tspan x="220" dy="44">run added procedures</tspan></text>
<icon name="file-text" x="790" y="16" size="60" /><text x="790" y="182" text-anchor="middle" font-weight="500" hl="s2b">Document</text><text x="790" y="236" text-anchor="middle" class="ax">Record evaluation<tspan x="790" dy="44">and remediation</tspan></text>
<icon name="megaphone" x="1360" y="16" size="60" /><text x="1360" y="182" text-anchor="middle" font-weight="500" hl="s3b">If unsupported</text><text x="1360" y="236" text-anchor="middle" class="ax">Notify leadership &amp; SEC;<tspan x="1360" dy="44">prevent reliance</tspan></text>
--- @cmp
# Nonissuer vs. issuer __@ti2 after release__
table Feature | Nonissuer (AICPA / GAAS) | Issuer (PCAOB AS 2901)
- @c1 Trigger | Omitted procedure // considered necessary | Any __@c1b* engagement deficiency__
- @c2 Follow-up | Perform if impaired // and __@c2b users rely__ | __@c2c* Prompt remediation__ // and documentation
- @c3 If unsupported | Post-issuance fact rules // or legal counsel | Notify management, audit // committee, and __@c3b* SEC__
```

[is0] What if the client were an issuer? [ti1] PCAOB AS 2901 goes much wider than omitted procedures. [i1] It covers [i1b] omitted procedures, [i2] plus [i2b] insufficient appropriate evidence or any [i2c] failure to follow PCAOB standards. [i3] Once spotted after issuance, the firm takes [i3b] prompt remedial action. [exi] Look at [ti4] an example beyond skipped tests. [e1] Suppose a team tested revenue, so [e1b] no procedure was skipped, [e2] yet a PCAOB inspection finds the sample provided [e2b] insufficient evidence. [e3] That is still an [e3b] engagement deficiency requiring remediation. [ist] Follow what AS 2901 [ti3] requires next. [s1] First, [s1b] assess opinion support and run added tests as needed. [s2] Second, [s2b] document both the evaluation and the remediation. [s3] Third, if the opinion cannot be supported or statements are misstated, [s3b] notify management, the audit committee, and the SEC, and prevent reliance. [cmp] Compare both rulebooks [ti2] side by side. [c1] AICPA GAAS covers omitted procedures; PCAOB AS 2901 covers any [c1b] engagement deficiency. [c2] GAAS checks support and [c2b] user reliance; AS 2901 mandates [c2c] prompt remediation and documentation. [c3] When unsupported, issuer firms notify leadership and the [c3b] SEC.

## Reusing a report in a stock offering (reg)

```screen
# Part 2: __@ti1 Panda Foods Inc.__ goes public
strip 3
strip done 2 @rg0 AS 2901 wider scope
[left 38]
image shareholders 1:1 w=460
[right]
big Securities Act of 1933 (Form S-1)
list plain
- @r1 Panda Foods Inc. files a __@r1b Form S-1__ // for an initial public offering (IPO)
- @r2 Includes Bear Partners LLP's // __@r2b March 5__ audit report on Year 1
- @r3 Filing speaks as of its // __@r3b* effective date__, not report date
--- @cpy
# Bank copy vs. __@ti7 1933 Act filing__
buckets h=180
- @cp1 ![report] Copy for a bank lender
  - @cp1 Unchanged statements keep // __@cp1b original March 5__ date
  - @cp1 __@cp1c No new search__ required
- @cp2 ![shareholders] Reused in a Form S-1
  - @cp2 Search __@cp2b* extends__ to effective date
  - @cp2 Requires __@cp2c* written consent__
--- @tl
# Watch the search extend to __@ti2 May 20__
timeline 0..165 pad=0
- @t1 0 w=270 Dec 31 ;; Balance sheet
- @t2 55 w=260 __@t2b March 5__ ;; Report date
- @t3 92 ^ w=240 __@t3b April 10__ ;; Filing date
- @t4 130 w=260 __@t4b* May 20__ ;; Effective date
- @t5 155 ^ w=230 __@t5b June 3__ ;; Closing
- @s1 span green 0..55 Normal search
- @s2 span gray 55..130 Added for __@s2b* 1933 Act__ (S-1 review)
--- @liab
# Why __@ti3 May 20__ is the deadline
[left 38]
image law-scale 1:1 w=460
[right]
big Section 11 liability
list plain
- @l1 Auditor can be liable if statements // are misleading on the __@l1b* effective date__
- @l2 Defense requires a // __@l2b* reasonable investigation__ to May 20
- @l3 Filing date (April 10) and closing // (June 3) are __@l3b=yellow exam distractors__
--- @proc
# What the __@ti4 S-1 review__ includes (part 1)
[left 38]
image magnifier 1:1 w=460
[right]
list ticks
- @pr1 Usual subsequent events steps: // inquire of management, read minutes
- @pr2 Read the latest __@pr2b interim statements__
- @pr3 Read the __@pr3b* entire prospectus__ // and pertinent filing sections
--- @exp
# S-1 review (part 2): __@ti6 experts and officer letter__
[left 58]
doc Officer Representation Letter ;; Near May 20
- @e1 No events since March 5 have a // __@e1b=line material effect__ on the audited statements
- @e2 Any required subsequent event // is already __@e2b=line reflected or disclosed__
[right]
list plain
- @e3 Also read the __@e3b* "experts" section__ // to verify auditor wording
- @e4 Statements remain // __@e4b management's__, not ours
--- @not
# What an S-1 review does __@ti5=yellow not__ require
list
- (x@nt1) @nt1 __@nt1b=yellow Do not audit__ the first-quarter interim statements
- (x@nt2) @nt2 __@nt2b=yellow Do not audit__ transactions between March 5 and May 20
- (x@nt3) @nt3 __@nt3b=yellow Do not re-confirm__ Year 1 year-end receivable balances
```

[rg0] Now Part 2: reusing an audit report in a stock offering. [r1] [ti1] Panda Foods Inc. files a [r1b] {Form S-1|Form S one} under the Securities Act of 1933 for an initial public offering, or IPO. [r2] It includes Bear Partners LLP's [r2b] March 5 report on Year 1. [r3] A 1933 Act registration statement speaks as of its [r3b] effective date, not the report date. [cpy] Contrast a bank copy with a [ti7] 1933 Act filing. [cp1] Reissuing an unchanged report for a lender keeps the [cp1b] original March 5 date with [cp1c] no new search. [cp2] Dropping that same report into an {S-1|S one} [cp2b] extends your search and requires [cp2c] written consent. [tl] Track the dates. [t1] Year 1 ends December 31, [t2] normal search stops [t2b] March 5, [t3] Panda files [t3b] April 10, [t4] the filing turns effective [t4b] May 20, [t5] and the offering closes [t5b] June 3. [s1] Normally we stop at March 5. [s2] Under the [s2b] 1933 Act, we extend subsequent events procedures to [ti2] May 20. [liab] Why [ti3] May 20? [l1] Under Section 11, an auditor can be liable if statements are misleading on the [l1b] effective date. [l2] Your defense needs a [l2b] reasonable investigation through May 20. [l3] Filing and closing dates are [l3b] exam distractors. [proc] Part one of the [ti4] {S-1|S one} review: [pr1] inquire of management and read board minutes, [pr2] read latest [pr2b] interim statements, [pr3] and read the [pr3b] entire prospectus and pertinent filing sections. [exp] Part two covers [ti6] experts and an officer letter. [e1] Get written representations near May 20 confirming no unreflected events have a [e1b] material effect [e2] and required items are [e2b] reflected or disclosed. [e3] Also read the [e3b] "experts" section [e4] so statements clearly stay [e4b] management's. [not] Watch what it does [ti5] not require: [nt1] [nt1b] do not audit first-quarter statements, [nt2] [nt2b] do not audit later transactions, [nt3] and [nt3b] do not re-confirm Year 1 receivables.

## What the predecessor auditor does (pred)

```screen
# Earlier year audited by __@ti1 another firm__
[left 38]
image predecessor-auditor-handover 1:1 w=480
[right]
big Summit Audit LLP (predecessor)
list plain
- @pd1 Audited Panda Foods Inc.'s earlier // statements included in the Form S-1
- @pd2 Has a __@pd2b* narrower duty__ than // the current auditor
- @pd3 Does __@pd3b=yellow not__ run full subsequent // events tests or ask officers for a letter
--- @pdc
# Predecessor vs. current auditor __@ti2 in an S-1__
buckets h=180
- @p1 ![predecessor-auditor-handover] Predecessor (Summit Audit LLP)
  - @p1a Read __@p1b pertinent parts__ of prospectus
  - @p1d Get __@p1c* rep letter from successor__ // (Bear Partners LLP)
- @p2 ![audit] Current auditor (Bear Partners LLP)
  - @p2a Read __@p2b entire prospectus__
  - @p2d Full subsequent events search // plus __@p2c* officer rep letter__
```

What if the {Form S-1|Form S one} also includes an earlier year audited by [ti1] another firm, Summit Audit LLP? [pd1] Summit cannot do nothing once its report enters the filing. [pd2] Yet it has a [pd2b] narrower duty than Bear Partners LLP. [pd3] Summit does [pd3b] not run the full subsequent events search or ask Panda's officers for a letter. [pdc] Compare both firms [ti2] in an {S-1|S one}. [p1] Summit has two jobs: [p1a] read [p1b] pertinent parts of the prospectus, [p1d] and get a [p1c] representation letter from the successor, Bear Partners LLP, saying whether our audit found anything affecting the prior year. [p2] Bear Partners LLP does the full work: [p2a] read the [p2b] entire prospectus, [p2d] run full subsequent events tests to May 20, and get the [p2c] officer rep letter.

## Consents, awareness, and comfort letters (consent)

```screen
# Audit report needs __@ti1 written consent__
strip 4
strip done 3 @cn0 Extended to May 20
[left 58]
doc Exhibit 23 ;; Consent of Independent Auditor
- @c1 We __@c1b=line* consent to the use__ in this
- @c1 Registration Statement on Form S-1 of
- @c2 our report dated __@c2b=line March 5, Year 2__...
[right]
list plain
- @c3 Required under the __@c3b 1933 Act__ // (even if incorporated by reference)
- @c4 Triggers __@c4b Section 11__ liability // on the effective date
--- @awr
# Interim review gets an __@ti4 awareness letter__
[left 38]
image letter 1:1 w=460
[right]
big Exhibit 15 (not a consent)
list plain
- @a1 Review report on interim numbers is // __@a1b not part__ of filing for Section 11
- @a2 Needs __@a2b=yellow* no written consent__ // under the 1933 Act
- @a3 Firm sends an __@a3b* awareness letter__ // acknowledging use of its review report
--- @wth
# What if Panda Foods Inc. __@ti2 refuses to fix__ an error?
[left 38]
image signing-no 1:1 w=460
[right]
list numbers
- @w1 May 14: our S-1 review spots a // __@w1b material lawsuit__ filed in April
- @w2 Panda Foods Inc. __@w2b=yellow refuses__ to add // the required disclosure
- @w3 Consider __@w3b* withholding consent__ // (with legal counsel)
- @w4 Without consent, Panda Foods Inc. // __@w4b cannot use our report__
--- @com1
# The third letter: __@ti3 comfort letter__ to underwriters
[left 38]
image lawyer 1:1 w=460
[right]
big Not filed with the SEC
list plain
- @cm1 Addressed to the __@cm1b* underwriters__ // for their due-diligence defense
- @cm2 Never given to the // __@cm2b=yellow general public__
- @cm3 Covers independence, interim data, // and __@cm3b agreed financial figures__
--- @com2
# What a comfort letter __@ti5 can and cannot__ say
table Item in comfort letter | Assurance allowed
- @k1 Independence and SEC rule // compliance of audited statements | __@k1b* Positive assurance__
- @k2 Unaudited interim statements // or subsequent changes | __@k2b* Negative assurance__ // (only if reviewed or audited)
- @k3 Unaudited figures or // internal control effectiveness | __@k3b=yellow* Never positive assurance__
--- @sum3
# Three 1933 Act letters __@ti6 side by side__
table Letter | Goes to | Key purpose
- @s1 __@s1b Written consent__ | SEC (Exhibit 23) | Allows use of __@s1c audit report__
- @s2 __@s2b Awareness letter__ | SEC (Exhibit 15) | Acknowledges __@s2c interim review__
- @s3 __@s3b Comfort letter__ | Underwriters only | Supports __@s3c due-diligence__ defense
```

[cn0] Before Panda's filing goes live, three offering letters appear on the exam. First: an audit report needs [ti1] written consent. [c1] Exhibit 23 states we [c1b] consent to the use of our report [c2] dated [c2b] March 5, Year 2. [c3] The [c3b] 1933 Act requires it even when incorporated by reference, [c4] and consenting brings [c4b] Section 11 liability. [awr] Second: an interim review gets an [ti4] awareness letter instead. [a1] Under SEC rules, a review report is [a1b] not part of the filing for Section 11. [a2] So it needs [a2b] no statutory consent, [a3] only an [a3b] awareness letter, Exhibit 15. [wth] Flip one fact: what if Panda [ti2] refuses to fix a late discovery? [w1] Suppose on May 14 we spot an April [w1b] material lawsuit, [w2] and management [w2b] refuses to disclose it. [w3] With legal counsel, we consider [w3b] withholding consent. [w4] Without it, Panda [w4b] cannot use our report. [com1] Third is [ti3] the comfort letter. [cm1] It goes straight to the [cm1b] underwriters for due diligence, never filed with the SEC [cm2] or given to the [cm2b] general public. [cm3] It covers independence, interim numbers, and [cm3b] agreed financial figures. [com2] Know what it [ti5] can and cannot say. [k1] Independence and audited SEC rule compliance get [k1b] positive assurance. [k2] Unaudited interim statements or recent balance changes get [k2b] negative assurance, only if reviewed or audited. [k3] Unaudited figures and internal controls [k3b] never get positive assurance. [sum3] Lock all three letters [ti6] side by side. [s1] [s1b] Written consent goes to the SEC for an [s1c] audit report. [s2] An [s2b] awareness letter goes to the SEC for an [s2c] interim review. [s3] And a [s3b] comfort letter goes only to underwriters for [s3c] due diligence.

## The whole thing on one screen (recap)

```screen
# After the report is out __@ti1 in six lines__
strip off
recap
- @r1 :search-check: Omitted test | Assess __@z1* present support__ under GAAS
- @r2 :clock: Support impaired | Users rely? __@z2* Perform promptly__ or call counsel
- @r3 :shield-alert: PCAOB AS 2901 | Remediate any __@z3* engagement deficiency__
- @r4 :calendar-range: Form S-1 | Extend to __@z4* effective date__; read prospectus
- @r5 :users: Predecessor | Read pertinent parts; get __@z5* successor letter__
- @r6 :file-signature: Offering letters | __@z6* Consent__ (audit), __@z6b awareness__, __@z6c comfort__
```

Here is everything after the report is out [ti1] in six lines. [r1] Under GAAS, an omitted test starts by assessing [z1] present support. [r2] If impaired and users rely, [z2] perform the test promptly or call counsel. [r3] Under PCAOB AS 2901, remediate and document any [z3] engagement deficiency. [r4] In a {Form S-1|Form S one}, extend your search to the [z4] effective date and read the entire prospectus. [r5] A predecessor reads pertinent parts and gets the [z5] successor's letter. [r6] And match the letters: [z6] consent for audits, [z6b] awareness for reviews, and [z6c] comfort for underwriters.

## Where to go next (outro)

After the report leaves your desk, your duty restarts only when a gap surfaces in your own work or when your report enters a public offering. [links] The full chapter is free on cpabear.com, along with practice questions and simulations. [next] In the next video, we start the reporting unit and build an auditor's report from scratch, section by section. [date] See you there.
