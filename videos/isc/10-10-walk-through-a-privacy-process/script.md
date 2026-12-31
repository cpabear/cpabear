---
number: 10.10
title: Walk through // a privacy process
subtitle: From privacy notice to vendor erasure, one record at a time
bear: textbook
voice: Rob
spoken: shine
strip: Collect & consent | Use & keep | Access & share | Check & fix
links: Confidentiality and Privacy: the chapter, practice questions, and a simulation
---

## What a privacy walkthrough checks (hook)

```screen
# __@ti1 Encryption__ does not make a company private
[left 38]
image two-key-encryption 4:3 w=480
[right]
big Confidentiality vs. privacy
list plain
- @conf __@c1* Confidentiality (C1)__: // who is allowed to see sensitive data
- @priv __@p1* AICPA Privacy (P1 to P8)__: // how personal data is __@p2 collected, used, and shared__
- @law Guided by __@pn privacy notices__, // __@gdpr GDPR__, and __@hipaa HIPAA__
--- @bear
# Bear Co. __@ti2 kept emails safe__, and still failed
[left 38]
image policy-office 1:1 w=460
[right]
big @bco Bear Co.'s checkout page
list plain
- @said Notice promised: __@ord "order confirmations only"__
- @enc Database stayed __@enc2 encrypted__, // open only to __@enc3 authorized staff__
- @mkt Marketing sent __@prom=yellow* partner promotions__ anyway
- @ver __@ver2=yellow* Privacy failure__, not confidentiality
```

A privacy walkthrough checks whether an organization actually keeps the promises it makes to the people its data describes. [conf] [ti1] Encryption and access controls answer [c1] confidentiality, the C1 criteria: who is allowed to see sensitive business or personal information. [priv] [p1] Privacy, the AICPA Trust Services Criteria P1 through P8, governs how personal information about customers, employees, or patients is [p2] collected, used, kept, shared, and destroyed, [law] under the company's [pn] privacy notice and laws like [gdpr] GDPR and [hipaa] HIPAA. [bear] Look how easy it is to confuse the two. [bco] On Bear Co.'s checkout page, [said] the privacy notice tells customers their email addresses will be used for [ord] order confirmations only. [enc] Bear Co. [ti2] kept those emails safe in an [enc2] encrypted database open only to [enc3] authorized staff. [mkt] Later, Bear's marketing team pulls those emails to send [prom] partner promotions. Nobody broke in, and no data leaked. [ver] Yet Bear still failed: it committed a [ver2] privacy failure, because it used personal data for an unstated purpose without consent. Reading a clean policy online would never catch that. [title] In this video, we'll map [map] all eight privacy criteria, then walk one customer record through Bear Co., checking [consent] consent logs and opt-outs, [lifecycle] retention and legal holds, [access] erasure tickets, [vendors] third-party contracts, [quality] quality and monitoring, and [findings] how to classify every gap you find.

## The eight privacy criteria (map)

```screen
# __@ti1 Eight groups__ follow a record across its life
table AICPA privacy group | What the company must do
- @g1 __@g1a P1 Notice & P2 Consent__ | Tell people the rules; __@g1b get choices first__
- @g2 __@g2a P3 Collection & P4 Use__ | Collect only what is needed; __@g2b dispose on schedule__
- @g3 __@g3a P5 Access & P6 Disclosure__ | Let people see or fix data; __@g3b guard sharing & breaches__
- @g4 __@g4a P7 Quality & P8 Monitoring__ | Keep records accurate; __@g4b audit & handle complaints__
--- @how
# How an auditor runs __@ti2 a privacy walkthrough__
cards h=200
- @s1 ![law-books] __@s1a Read the policy__ ;; Notice, schedule, // and contracts
- @s2 ![audit] __@s2a Trace one record__ ;; Through real staff // and live systems
- @s3 ![checklist] __@s3a Compare evidence__ ;; Observed steps // against the rule
text @lim Checks __@lim2* design and implementation__, // not __@lim3=yellow operating effectiveness all year__
```

Before inspecting a single screen, see the whole map. [ti1] The AICPA Privacy Criteria form eight groups, P1 through P8, following a customer record across its whole life. [g1] First, [g1a] P1 is notice and P2 is choice and consent: state your practices up front and [g1b] get choices before optional uses. [g2] Next, [g2a] P3 is collection and P4 is use, retention, and disposal: collect only what you stated, use it that way, and [g2b] dispose of it on schedule. [g3] Then, [g3a] P5 is access and P6 is disclosure and notification: let people inspect and correct data, and [g3b] guard third-party sharing and breach notices. [g4] Finally, [g4a] P7 is quality and P8 is monitoring and enforcement: keep personal records accurate, [g4b] audit compliance, and answer complaints. [how] How do you run [ti2] a privacy walkthrough? [s1] First, [s1a] read the written policy, notice, retention schedule, and vendor contracts. [s2] Second, [s2a] pick one real customer record and trace it through live systems and staff. [s3] Third, [s3a] compare the observed evidence against the written rule. [lim] Remember one exam limit: a walkthrough confirms [lim2] design and implementation, [lim3] not operating effectiveness all year.

## Notice, choice, and opt-outs (consent)

```screen
strip 1
# __@ti1 P1 and P2__: prove the choice was recorded
[left 38]
image form 1:1 w=460
[right]
big Bear Co.'s sign-up screen
list plain
- @p1 __@p1a* P1 Notice__: linked right beside // the submit button
- @p2 __@p2a* P2 Choice and consent__: // unchecked box for marketing
- @ask Walkthrough check: // __@ask2 where is the proof__ Maya agreed?
--- @log
# Check __@ti2 the consent log__, not the policy
code Bear Co. consent_log (customer Maya)
- @l1 user_id: 40812  | notice_ver: v3.2
- @l2 (hl@l2b) order_updates: true  | marketing_opt_in: false
- @l3 (hl@l3b) recorded_at: Year 2-01-14 09:12 UTC
- @l4 (hl@l4b) opt_out_sync: FAILED (marketing_app)
note @sync Opt-out propagation ;; __@sync2* Trace the flag__ into every downstream marketing tool
--- @prop
strip done 1 @brk Opt-out missed
# When __@ti3 an opt-out__ stops at the first database
[left 38]
image siem-log-radar 1:1 w=460
[right]
big @brk What Bear Co.'s walkthrough found
list plain
- @f1 Portal saved __@f1a marketing_opt_in: false__
- @f2 Nightly sync to email vendor // __@f2a=yellow* skipped unchecked updates__
- @f3 Maya still got __@f3a=yellow partner promos__ // in February
- @f4 Result: __@f4a* P2 and P4 gap__ // even with a clean notice
```

Let's start the walkthrough at Bear Co. with one customer, Maya. [ti1] [p1] Under [p1a] P1, Bear's sign-up screen links clearly to its privacy notice right beside the submit button. [p2] Under [p2a] P2, choice and consent, the marketing box starts unchecked so Maya chooses freely. [ask] Now ask the auditor's question: [ask2] where is the proof that Maya's choice was captured and obeyed? [log] You open [ti2] the consent log. [l1] Line one logs her user ID and notice version 3.2, proving which promise applied when she signed up. [l2] Line two shows order updates true, and [l2b] marketing opt-in false. [l3] Line three records the [l3b] exact timestamp. [l4] Then line four jumps out: [l4b] opt-out sync to the marketing app failed. [sync] That is why [sync2] opt-out propagation is a classic walkthrough test. You never stop at the portal screen. [prop] [brk] Tracing Maya downstream shows where the promise broke. [f1] The portal saved [f1a] false, [f2] but the nightly export to the email vendor [f2a] skipped records where the box was unchecked or turned off later. [f3] So Maya still received [f3a] partner promotions in February because [ti3] her opt-out stopped at the first database. [f4] P1 passed, yet Bear failed [f4a] P2 and P4.

## Collect, retain, hold, and dispose (lifecycle)

```screen
strip 2
# __@ti1 P3 and P4__: take less, and delete on time
[left 38]
image locked-files 1:1 w=460
[right]
list plain
- @p3 __@p3a* P3 Collection__: match form fields // to stated purposes
- @p4 __@p4a* P4 Use and retention__: keep data // only as long as scheduled
- @sched Bear Co.'s rule: delete files // __@d90 90 days__ after account closure
--- @hold
# __@ti2 A legal hold__ pauses deletion without a deviation
timeline 0..12 pad=0
- @t0 year gray 0..12 Bear Co.
- @t0 2.8 w=220 __@t0a Day 0__ ;; Account closes
- @t1 5.6 w=290 __@t1a Day 45__ ;; Legal hold logged
- @t2 8.4 w=240 __@t2a=yellow Day 90__ ;; Skips held file
- @t3 11.2 w=220 __@t3a Day 150__ ;; Released; purged
buckets
- @hl1 __@hl1a* Hold scope__ ;; Only records relevant to the dispute, // __@hl1b never unrelated clients__
- @hl2 __@hl2a* SOC 2 & GDPR__ ;; Approved hold is __@ok not a C1.2 or P4 deviation__; // deleting it causes __@spol=yellow spoliation__
--- @disp
strip done 2 @ok2 Verified disposal
# __@ti3 Disposal evidence__ reaches every copy and key
[left 38]
image privacy-shredder-vault 1:1 w=460
[right]
big @ok2 What you inspect at disposal
list
- (v@ev1) @ev1 Automated __@ev1a purge job logs__ // for expired records
- (v@ev2) @ev2 __@ev2a* Crypto-shredding__: destroy // __@ev2b every copy__ of the cloud key
- (x@ev3) @ev3 Backup HSM still holds the key: // __@ev3a=yellow* data is still readable__
```

Next come [ti1] P3 and P4. [p3] For [p3a] P3, collection, compare every field on Bear's sign-up form against its notice: collecting a birth date never needed for orders breaks P3. [p4] For [p4a] P4, use, retention, and disposal, personal data must be used only as stated and deleted when retention ends. [sched] Bear deletes closed client files after [d90] 90 days. [hold] One rule overrides that schedule: [ti2] a legal hold. [t0] Suppose a client closes on [t0a] Day 0 [t1] and threatens to sue on [t1a] Day 45; general counsel enters a legal hold in the register. [t2] On [t2a] Day 90, the nightly deletion job skips that client's files while deleting every other expired account. [t3] On [t3a] Day 150, the dispute ends, counsel releases the hold, and deletion resumes. [hl1] Remember two rules: [hl1a] a hold covers only records relevant to the lawsuit, [hl1b] never unrelated clients. [hl2] And under [hl2a] SOC 2 and GDPR, an approved hold is [ok] not a C1.2 or P4 deviation, whereas destroying held files causes [spol] spoliation of evidence. Even GDPR's erasure right exempts data needed for legal claims. [disp] For expired files, check [ti3] disposal evidence: [ev1] inspect [ev1a] purge job logs, [ok2] and in the cloud verify [ev2] [ev2a] crypto-shredding destroyed [ev2b] every copy of the encryption key. [ev3] If a backup {HSM|H S M} still holds that key, [ev3a] the data stays readable.

## Walking through an erasure request (access)

```screen
strip 3
# __@ti1 P5 Access__: five checks on one request
[left 38]
image zero-trust-keycard 1:1 w=460
[right]
list numbers
- @a1 __@a1a Log on arrival__ ;; Starts the __@m1 one-month clock__
- @a2 __@a2a* Verify identity__ ;; Stop impostors causing a breach
- @a3 __@a3a Search all systems__ ;; Customer DB and email tool
- @a4 __@a4a* Notify recipients__ ;; Tell outside vendors too
- @a5 __@a5a Reply and close__ ;; Within one month under GDPR
--- @tick
# Trace __@ti2 Maya's erasure ticket__ step by step
[left 58]
doc Bear Co. Ticket #1048 ;; GDPR erasure
- @k1 Mar 3 | Request received & logged
- @k2 Mar 4 | Verified via account code
- @k3 Mar 15 | Deleted from DB & email tool
- @k4 (hl@k4b) Mar 18 | __@k4c* Catalog vendor notified__
- @k5 Mar 24 | Reply sent (__@d21 21 days__)
[right]
note @trap Classic exam miss ;; Deleting internally in 18 days // yet __@tr2=yellow* skipping the newsletter vendor__ // fails GDPR and P5
```

Now Maya asks Bear Co. to erase her personal data. [ti1] P5 covers access and correction, and under GDPR, erasure. A walkthrough traces one ticket through five checks. [a1] [a1a] Log arrival the same day to start [m1] the one-month deadline; complex requests allow two extra months only if Maya is told within month one. [a2] [a2a] Verify identity whenever there is reasonable doubt, because emailing Maya's file to an impostor is a breach itself. [a3] [a3a] Search every internal system, never just one database. [a4] [a4a] Notify every third-party recipient that received her data to erase or correct it too, unless impossible or disproportionate. [a5] [a5a] Reply and close on time. [tick] Inspect [ti2] Maya's actual ticket file. [k1] Logged March 3. [k2] Verified March 4 using an account code. [k3] Deleted March 15 from both the customer database and email tool. [k4] On March 18, [k4b] [k4c] Bear notified its catalog vendor and saved confirmation. [k5] Reply sent March 24, [d21] 21 days total. [trap] Watch the exam trap: erasing internally in 18 days [tr2] while skipping a newsletter vendor holding her email fails GDPR and P5.

## Third-party contracts and breach notices (vendors)

```screen
# __@ti1 P6 Disclosure__: guard every vendor handoff
[left 38]
image contract 1:1 w=460
[right]
big Data Processing Agreement (DPA)
list plain
- @d1 Share only for __@d1a* permitted purposes__ // stated in the notice
- @d2 Signed __@d2a DPA__ sets confidentiality, // __@d2b sub-vendor limits__, and disposal
- @d3 Walkthrough check: match __@d3a the vendor list__ // to active, signed DPAs
--- @p6trap
strip done 3 @p6r P6 covers breaches
# Separate __@ti2 P1 notice__ from __@ti3 P6 breaches__
buckets h=185
- @b1 ![law-books] __@b1a P1 Notice__
  - Privacy policy posted up front
  - States how data is used
  - @b1b Bear Co.'s notice was __@b1c clear__
- @b2 ![report] __@b2a* P6 Disclosure & notification__
  - Third-party sharing rules
  - __@b2b* Breach notices__ to affected people
  - @b2c Regulator told; __@b2d=yellow* 8,000 customers missed__
```

Whenever personal data leaves Bear Co. for a vendor, check [ti1] P6, disclosure and notification. First, third-party sharing. [d1] Share data only for [d1a] permitted purposes stated in the notice. [d2] Inspect the signed [d2a] {DPA|D P A}, or data processing agreement, locking in confidentiality, purpose limits, [d2b] sub-vendor restrictions, secure disposal, and breach reporting. [d3] Match [d3a] the full accounts payable vendor list against active signed {DPAs|D P A's} so no shadow vendor hides off the list. [p6trap] Second is breach notification, creating a famous exam trap between [ti2] P1 notice and [ti3] P6 breaches. [b1] [b1a] P1 is the privacy notice posted before collection. [b1b] Suppose Bear's notice is [b1c] clear and complete, [b2] [b2a] then an intrusion exposes 8,000 customer records. [b2c] Bear notifies its regulator on time, [b2d] yet never tells the 8,000 customers despite promising notice within 30 days. [p6r] That is a [b2b] P6 failure, not P1. P1 is the policy up front; P6 is telling people after a breach.

## Quality, monitoring, and five areas (quality)

```screen
strip 4
# __@ti1 P7 and P8__: keep data accurate and enforced
[left 38]
image exhibits 1:1 w=460
[right]
list plain
- @p7 __@p7a* P7 Quality__: personal data stays // accurate, complete, and relevant
- @p7b Check edit checks and whether // __@p7c corrections update every copy__
- @p8 __@p8a* P8 Monitoring and enforcement__: // compliance audits and complaint logs
- @p8b Trace one complaint from intake // to __@p8c documented resolution__
--- @areas
# __@ti2 Five company areas__ every walkthrough touches
table Area | Walkthrough evidence to inspect
- @ar1 __@ar1a IT risk management__ | Risk assessments include privacy risks
- @ar2 __@ar2a Human resources__ | Hiring NDAs; __@ar2b access cut in 24 hours__
- @ar3 __@ar3a Training__ | Privacy course for __@ar3b everyone with access__
- @ar4 __@ar4a Incident response__ | Breach notice workflows meet deadlines
- @ar5 __@ar5a Vendor management__ | Signed DPAs for every data vendor
```

Two criteria finish the map: [ti1] P7 and P8. [p7] [p7a] P7 is quality: personal information must stay accurate, complete, and relevant. [p7b] Test input edit checks and verify whether an address fix [p7c] updates billing, shipping, and support with no stale copies left behind. [p8] [p8a] P8 is monitoring and enforcement: audit policy compliance and run a real channel for privacy inquiries and complaints. [p8b] Pull the privacy complaint log and trace one customer issue from intake to [p8c] documented resolution. [areas] Privacy is never just an IT job: your walkthrough touches [ti2] five areas across Bear Co. [ar1] [ar1a] IT risk management includes confidentiality and privacy risks in its risk assessment. [ar2] [ar2a] Human resources collects confidentiality agreements, or {NDAs|N D A's}, at hiring and triggers [ar2b] access removal within 24 hours of termination. [ar3] [ar3a] Training assigns privacy courses on schedule to [ar3b] everyone with access. [ar4] [ar4a] Incident response tracks legal breach deadlines. [ar5] And [ar5a] vendor management maintains signed {DPAs|D P A's} for every vendor handling personal data.

## Design deficiency or operating deviation? (findings)

```screen
# __@ti1 Two walkthrough gaps__, two classifications
cards h=210
- @c1 ![no-review] __@c1a* Design deficiency__ ;; Training rule skips // __@c1b=yellow 35 finance & IT staff__ ;; Worked as built, // __@c1c built wrong__
- @c2 ![checklist] __@c2a* Operating deviation__ ;; Policy says __@c2b 24 hours__ at exit; // __@c2c=yellow 2 leavers kept access 15 days__ ;; Policy sound, // __@c2d not followed__
--- @fork
strip done 4 @cls Classified
# Classify __@ti2 any privacy walkthrough gap__
fork
- @q1 Does the control, as built, // __@q1a meet the policy and criterion__? | @q1b No > __@q1c=yellow* Design deficiency__ ;; Fix the rule or system first
- @q2 Did staff and systems __@q2a follow it__ // in the instance walked through? | @q2b No > __@q2c=yellow* Operating deviation__ ;; Investigate cause and sample
- @done (end) __@cls* Confirmed__ (Type 2 SOC 2 __@t2s still samples the period__)
```

Finally, classify what you find. [ti1] Compare two classic walkthrough gaps from the exam. [c1] First, company policy requires annual privacy training for every employee with access to customer personal data. Yet the training system assigns the course by department, reaching 140 service reps [c1b] while skipping 35 finance and IT employees who also have access. Everyone assigned completed it. Because the procedure ran exactly as built but [c1c] could never satisfy the policy, that is a [c1a] design deficiency. [c2] Second, policy requires removing access within [c2b] 24 hours of exit, and a sound revocation process exists, [c2c] yet two departed employees kept access for 15 days. The design is fine, just [c2d] not followed: an [c2a] operating deviation. [fork] Put [ti2] every walkthrough gap through two gates. [q1] First, as built, can the control [q1a] meet the policy and criterion? [q1b] No means [q1c] design deficiency. [q2] Second, did staff and systems [q2a] follow it? [q2b] No means [q2c] operating deviation. [done] Two yeses confirm [cls] design and implementation, while Type 2 SOC 2 testing [t2s] still samples across the whole period.

## The privacy walkthrough on one screen (recap)

```screen
# Walking through P1 to P8, in order
recap
- @r1 :eye: P1 & P2 | Notice up front; trace __@z1* consent logs & opt-outs__
- @r2 :trash-2: P3 & P4 | Minimize data; enforce __@z2* legal holds__ & disposal
- @r3 :user-check: P5 Access | Log, __@z3* verify identity__, erase systems & vendors
- @r4 :share-2: P6 Disclosure | Check __@z4* signed DPAs__ & timely __@z5* breach notices__
- @r5 :activity: P7 & P8 | Keep data accurate; resolve __@z6* privacy complaints__
- @r6 :clipboard-check: Verdict | Built wrong: __@z7* design deficiency__; skipped: __@z8 operating deviation__
```

Here is the privacy walkthrough on one screen. [r1] For P1 and P2, read the notice, then verify [z1] consent logs and downstream opt-out propagation. [r2] For P3 and P4, check collection minimization, retention schedules, approved [z2] legal holds, and secure disposal of every copy and key. [r3] For P5, log arrival, [z3] verify identity, clear every internal system and outside vendor, and reply within one month. [r4] For P6, match vendors to [z4] signed {DPAs|D P A's} and test [z5] breach notices without mixing P6 up with P1. [r5] For P7 and P8, verify accuracy and trace [z6] privacy complaints across all five company areas. [r6] And classify gaps cleanly: built wrong is a [z7] design deficiency; a sound rule skipped is an [z8] operating deviation.

## Where to go next (outro)

Encryption locks the vault, and a privacy walkthrough proves the company kept its word on every record inside it. [links] The full chapter is free on cpabear.com, along with practice questions and a simulation on this topic. [next] Next, we move into SOC engagements, starting with how to match each reader to the right SOC report. [date] See you there.
