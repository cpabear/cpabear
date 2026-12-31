---
number: 8.16
title: When management says no // to a confirmation
subtitle: Refusals, side agreements, and electronic confirmations
bear: scale
voice: Rob
spoken: shine
strip: Refusal | Outcomes | Side deals | Electronic
links: External Confirmations: the chapter, practice questions, and simulations
---

## When the client steps in the way (hook)

```screen
# What happens when management __@ti1=yellow says no__?
[left 38]
image confirmation-refusal-stop 1:1 w=480
[right]
big Management refusal
list plain
- @val Confirmations are strong because // they come from __@val2* outside the client__
- @stp Sometimes management asks you // __@stp2=yellow not to contact__ a customer
- @qst Never skip the account, and // never __@qst2=yellow* back down blindly__
--- @thr
# Three high-stakes traps in __@ti2 confirmation testing__
cards h=190
- @c1 ![confirmation-refusal-stop] __@c1b* Refusals__ ;; Check the reason // and scope impact
- @c2 ![customer-lunch] __@c2b* Side deals__ ;; A matching balance // can hide bad terms
- @c3 ![servers] __@c3b* Electronic__ ;; Check controls and // override risk
--- @rls
# Both U.S. rulebooks watch __@ti3 client interference__ closely
[left 38]
image pcaob-board 1:1 w=460
[right]
list
- (v@ai) @ai __@ai2* AICPA GAAS__ (nonissuers): // evaluate refusal and fraud risk
- (v@pc) @pc __@pc2* PCAOB__ (issuers): // strict cash, receivables, and __@pc3* direct access__
small @ai AICPA GAAS: American Institute of CPAs // Generally Accepted Auditing Standards. // PCAOB: Public Company Accounting Oversight Board
--- @ctrl
# Control never means __@ti4=yellow ignoring management__
[left 38]
image postbox 1:1 w=460
[right]
list
- (v@ct1) @ct1 Control means __@ct1b you select, mail, // and receive__ every request
- (x@ct2) @ct2 Never mail a letter anyway // __@ct2b=yellow before evaluating__ a refusal
```

External confirmations are persuasive because [val] the evidence comes directly from [val2] outside the client, without management touching it. So what happens when management steps in and [ti1] says no? [stp] Sometimes a controller or executive asks you [stp2] not to contact a customer. [qst] You cannot skip the balance, and you cannot [qst2] back down blindly. [thr] Three high-stakes scenarios in [ti2] confirmation testing show up constantly on the CPA exam. [c1] First, [c1b] management refusals, where you weigh reasonableness, fraud risk, and scope impact. [c2] Second, [c2b] undisclosed side deals, where a matching balance hides premature revenue. [c3] Third, [c3b] electronic confirmation platforms, where speed never replaces auditor skepticism. [rls] Both U.S. rulebooks guard against [ti3] client interference. [ai] Both [ai2] AICPA Generally Accepted Auditing Standards, or GAAS, for nonissuers [pc] and [pc2] Public Company Accounting Oversight Board, or PCAOB, standards for issuers require a structured response and protect [pc3] direct access. [ctrl] And keep one rule clear: [ti4] control never means ignoring management. [ct1] Control means [ct1b] you select, send, and receive every request yourself, [ct2] not mailing a letter anyway [ct2b] before evaluating why management objected. [title] In this video, we will [meet] meet one wholesale client's receivables, [refuse] test a valid refusal against an unreasonable one, [outcome] follow the scope outcomes when other evidence works or fails, [side] uncover side agreements and pick the right recipient, [elec] evaluate electronic intermediaries and override risk, and [compare] compare both U.S. rulebooks.

## Meet Polar Wholesalers Corp. (meet)

```screen
# One Year 2 audit at __@ti1 Polar Wholesalers Corp.__
[left 38]
image warehouse 1:1 w=480
[right]
big Polar Wholesalers Corp.
list plain
- @biz Sells commercial kitchen gear // audited by __@firm Bear Partners LLP__
- @non Private nonissuer audited under // __@gaas* AICPA GAAS__
- @bal December 31, Year 2 receivables: // __@bal2 $5,400,000__
--- @brk
# Management wants to block __@ti3=yellow over one-third__ of receivables
stack max=5400000 Polar Wholesalers Corp. Year 2 receivables
- @bk1 gray 3250000 $3,250,000 ;; Open to confirm
- @bk2 (hatch) 2150000 __@bk2b=yellow $2,150,000__ ;; Blocked: __@bk2c $350,000__ + __@bk2d=yellow $1,800,000__
text @tm Tolerable misstatement is __@tm2* $150,000__: // both blocked pieces are material
--- @two
# Two very different reasons behind __@ti2 the two requests__
table tight Refusal request | Amount | Management's reason
- @r1 Summit Retail | $350,000 | Active __@r1b lawsuit__ over invoices
- @r2 Five largest customers | __@r2b=yellow $1,800,000__ | Letters might __@r2c=yellow upset them__
```

Let's follow one Year 2 audit from start to finish. [ti1] Polar Wholesalers Corp. [biz] sells commercial kitchen gear and is audited by [firm] Bear Partners. [non] It is a private nonissuer audited under [gaas] AICPA GAAS. [bal] On December 31, Year 2, recorded accounts receivable total [bal2] $5,400,000. [brk] As we prepare our positive confirmation requests, management tries to block [ti3] over one-third of the entire balance. [bk1] That leaves $3,250,000 open to confirm, [bk2] while blocking [bk2b] $2,150,000 in total: [bk2c] $350,000 owed by Summit Retail and [bk2d] $1,800,000 owed by Polar's five largest customers. [tm] With tolerable misstatement at [tm2] $150,000, both blocked balances are clearly material. [two] Look at the very different reasons behind [ti2] the two requests. [r1] For Summit Retail, Polar is in an active [r1b] lawsuit over those unpaid invoices. [r2] For the five largest customers owing [r2b] $1,800,000, management claims routine audit letters might [r2c] upset them and send their business to rivals.

## Step 1: test management's refusal (refuse)

```screen
strip 1
# Every refusal triggers __@ti1 three mandatory steps__
svg h=330
<trail y="150" stops="s1 220, s2 790, s3 1360" />
<g data-at="s1"><icon name="message-square" x="220" y="44" size="56" /><text x="220" y="226" text-anchor="middle">1. Ask why</text><text x="220" y="276" text-anchor="middle" class="sm" hl="s1b*">Corroborate the reason</text></g>
<g data-at="s2"><icon name="shield-alert" x="790" y="44" size="56" /><text x="790" y="226" text-anchor="middle">2. Weigh risk</text><text x="790" y="276" text-anchor="middle" class="sm" hl="s2b=yellow*">Including fraud risk</text></g>
<g data-at="s3"><icon name="file-search" x="1360" y="44" size="56" /><text x="1360" y="226" text-anchor="middle">3. Test another way</text><text x="1360" y="276" text-anchor="middle" class="sm" hl="s3b*">Alternative procedures</text></g>
--- @law
strip 1
# Request 1: an active lawsuit is __@ti2 a valid reason__
[left 38]
image courthouse 1:1 w=470
[right]
big Summit Retail ($350,000)
list
- (v@l1) @l1 Counsel requested all contact // go through __@l1b attorneys__
- (v@l2) @l2 Corroborate with __@l2b* court filings__ // and legal correspondence
--- @law2
strip 1
# A dispute also raises __@ti4 a valuation question__
[left 38]
image lawyer 1:1 w=460
[right]
list
- (v@l3) @l3 Test __@l3b* collectibility__ and the // credit-loss allowance via legal inquiry
- (v@l4) @l4 Run __@l4b* alternative procedures__: // contracts and shipping records
- (x@l5) @l5 Do not withdraw or qualify // __@l5b=yellow before testing alternatives__
--- @bad
strip 1
# Request 2: "they will leave us" is __@ti3=yellow unreasonable__
[left 38]
image confirmation-refusal-stop 1:1 w=470
[right]
big Five largest customers ($1,800,000)
list
- (x@b1) @b1 Audit confirmations are // __@b1b routine business practice__
- (!@b2) @b2 Unreasonable refusal raises // __@b2b=yellow* fraud risk__ right away
--- @bad2
strip 1
# Still check if __@ti5 other evidence__ can support it
[left 38]
image magnifier 1:1 w=460
[right]
list
- (v@b3) @b3 Reassess __@b3b* management integrity__ // and other planned audit tests
- (v@b4) @b4 Perform __@b4b* alternative procedures__ // before deciding on the opinion
```

Step one: every management refusal triggers [ti1] three mandatory steps under auditing standards. [s1] First, ask why and [s1b] seek evidence that the reason is valid and reasonable. [s2] Second, weigh the implications for assessed risks, [s2b] including the risk of fraud, and for your other planned procedures. [s3] Third, perform [s3b] alternative procedures to obtain relevant, reliable evidence. [law] Apply those steps to Summit Retail's $350,000 balance. [l1] Pending litigation where legal counsel directs all contact through [l1b] attorneys is [ti2] a valid, plausible reason, [l2] once we corroborate it by inspecting [l2b] court filings and legal correspondence. [law2] Notice that an active dispute also raises [ti4] a valuation question. [l3] We evaluate [l3b] collectibility and the allowance for credit losses through our legal inquiry letter, [l4] and run [l4b] alternative procedures on signed contracts and shipping records. [l5] We never withdraw or issue a qualified opinion [l5b] before running those alternative tests. [bad] Now test request two on the five largest customers owing $1,800,000. [b1] Claiming customers will leave if confirmed is [ti3] unreasonable, because audit confirmations are [b1b] routine business practice. [b2] That refusal immediately raises [b2b] fraud risk. [bad2] Even so, do not jump straight to the audit report: [b3] reassess [b3b] management integrity and other planned work, [b4] and test whether [ti5] [b4b] alternative procedures can verify the balance.

## Step 2: when other evidence works or fails (outcome)

```screen
strip 2
# Follow what happens after __@ti1 an unreasonable refusal__
fork
- @fk1 Was management's refusal // unreasonable? | @fk1+1.0 No > Evaluate alt. evidence
- @fk2 Do alternative procedures give // sufficient evidence? | @fk2+1.2 No > __@fk2b=yellow* Scope limitation__
- @fk3 (end) __@fk3b* Tell governance__, no scope limit
--- @ok
strip 2
# Branch A: alternative evidence __@ti2 succeeds__
[left 38]
image cash 1:1 w=470
[right]
big All five paid in January Year 3
list
- (v@o1) @o1 Match January cash receipts // to __@o1b remittance advices__
- (v@o2) @o2 Refusal alone causes // __@o2b* no scope limitation__
- (!@o3) @o3 Still __@o3b=yellow* tell those charged with governance__ // and reassess fraud risk
--- @fail
strip 2
# Branch B: alternative evidence __@ti3=yellow fails__
[left 38]
image scope-limitation-locked-door 1:1 w=470
[right]
big Customers have not paid yet
list
- (x@fl1) @fl1 Internal invoices alone cannot // prove __@fl1b=yellow $1,800,000__
- (!@fl2) @fl2 Communicate to __@fl2b* those charged // with governance__
- (!@fl3) @fl3 Unresolved __@fl3b=yellow* scope limitation__
--- @opn
strip 2
# How a scope limitation shapes __@ti5 the audit opinion__
buckets h=190
- @op1 ![report] Material, not pervasive
  - @op1a Issue a __@op1b* qualified opinion__
  - @op1c Explain the unconfirmed // receivables in the report
- @op2 ![torn-report] Material and pervasive
  - @op2a Issue a __@op2b=yellow* disclaimer of opinion__
  - @op2c Or withdraw where // law permits
--- @gov
strip 2
# Lock in __@ti4 both rules__ side by side
[left 38]
image board 1:1 w=460
[right]
table Scenario | Tell governance? | Scope limit?
- @g1 Unreasonable, alt. works | __@g1b* Yes__ | __@g1c No__
- @g2 Unreasonable, alt. fails | __@g2b* Yes__ | __@g2c=yellow* Yes__
- @g3 Reasonable, alt. works | No | No
```

Step two is where exam questions get sharp. Follow what happens after [ti1] an unreasonable refusal. [fk1] Was management's refusal unreasonable? Yes. [fk2] Next, do alternative procedures provide sufficient, reliable evidence? If no, you face a [fk2b] scope limitation. [fk3] If yes, you still [fk3b] tell governance, though there is no scope limitation from the refusal alone. [ok] Look closely at branch A, where alternative evidence [ti2] succeeds. [o1] Say all five customers paid in full in January Year 3, matched to [o1b] remittance advices. [o2] Because you got sufficient evidence, the refusal causes [o2b] no scope limitation. [o3] Yet you still [o3b] tell those charged with governance and weigh fraud risk. [fail] Now look at branch B, where alternative evidence [ti3] fails. [fl1] None of the five paid yet, and internal invoices alone cannot support [fl1b] $1,800,000. [fl2] Tell [fl2b] those charged with governance [fl3] and evaluate the [fl3b] scope limitation. [opn] See how that shapes [ti5] the audit opinion. [op1] If the missing evidence is material but not pervasive, [op1a] issue a [op1b] qualified opinion [op1c] explaining the unconfirmed balance. [op2] If it is material and pervasive, [op2a] issue a [op2b] disclaimer of opinion [op2c] or withdraw if permitted. [gov] Lock in [ti4] this summary table. [g1] Unreasonable refusal, alternatives succeed: tell governance [g1b] yes, scope limit [g1c] no. [g2] Unreasonable refusal, alternatives fail: tell governance [g2b] yes, scope limit [g2c] yes. [g3] Reasonable refusal, alternatives succeed: neither.

## Step 3: confirm terms and side agreements (side)

```screen
strip 3
# A matching balance can hide __@ti1=yellow a bad deal__
[left 38]
image customer-lunch 1:1 w=470
[right]
big Late-December sales at Polar Wholesalers Corp.
list plain
- @sd1 Last week of December: __@sd1b $1,200,000__ // sold to two new distributors
- @sd2 Sales director earns a // __@sd2b=yellow year-end revenue bonus__
- @sd3 Both distributors confirmed // the __@sd3b $1,200,000 balance__
--- @trm
strip 3
# Why a balance reply __@ti2=yellow is not enough__
[left 38]
image contract 1:1 w=470
[right]
list
- (x@tr1) @tr1 A quiet __@tr1b=yellow* side agreement__ lets // buyers return unsold goods
- (x@tr2) @tr2 Or lets them __@tr2b=yellow delay payment__ // until they resell the gear
- (v@tr3) @tr3 Makes Year 2 revenue // __@tr3b=yellow* premature__ under GAAP
--- @req
strip 3
# What a __@ti4 terms confirmation__ asks directly
[left 54]
doc Terms confirmation ;; To distributor
- @rq1 Contract price and delivery terms | __@rq1b Confirmed__
- @rq2 Any right to return unsold goods? | __@rq2b Yes / No__
- @rq3 Any payment delay or bill-and-hold? | __@rq3b Yes / No__
- (hl@rq4) Any oral or written side agreements? | __@rq4b* None__
[right]
big Confirm the absence
text @rq5 Address the presumed // __@rq5b* fraud risk in revenue__ directly
--- @badw
strip 3
# Three recipients who __@ti5=yellow cannot answer__ about terms
table Recipient | Why this fails
- @wh1 Accounts payable clerk | __@wh1b=yellow Sees only invoice amounts__, not side deals
- @wh2 Receiving supervisor | __@wh2b=yellow Sees only boxes__, not bill-and-hold terms
- @wh3 Client's sales director | __@wh3b=yellow Internal and conflicted__ (revenue bonus)
--- @goodw
strip 3
# Send it to someone __@ti3* knowledgeable__ about the deal
[left 38]
image business-card 1:1 w=470
[right]
big Right confirming party
list
- (v@wh4) @wh4 __@wh4b* Purchasing or operations director__ // who negotiated the contract
- (v@wh5) @wh5 Knows both the written terms // and __@wh5b* any side promises__
```

Step three looks past dollar balances. Even when management allows confirmations, [ti1] a matching balance can hide a bad deal. [sd1] In late December, Polar booked [sd1b] $1,200,000 of sales to two new distributors, double normal orders. [sd2] Polar's sales director earns a [sd2b] revenue bonus. [sd3] Both distributors confirmed owing [sd3b] $1,200,000. [trm] Why is that reply [ti2] not enough? [tr1] An undisclosed [tr1b] side agreement might let buyers return unsold goods, [tr2] or [tr2b] delay payment until they resell the gear, [tr3] making Year 2 revenue [tr3b] premature. [req] So you send [ti4] a terms confirmation. [rq1] State the [rq1b] price and delivery terms, [rq2] ask about [rq2b] return rights, [rq3] ask about [rq3b] delayed payment or bill-and-hold rules, [rq4] and ask the buyer to confirm [rq4b] no side agreements exist. [rq5] That hits the presumed [rq5b] fraud risk in revenue head-on. [badw] Watch who gets the letter: three recipients [ti5] cannot answer about terms. [wh1] An accounts payable clerk [wh1b] knows billed amounts, not negotiated side deals. [wh2] A receiving supervisor [wh2b] sees delivered boxes, not bill-and-hold promises. [wh3] Polar's sales director is [wh3b] internal and conflicted. [goodw] Send the request to someone [ti3] knowledgeable at the customer: [wh4] the [wh4b] purchasing or operations director who negotiated the deal [wh5] and knows [wh5b] every promise made.

## Step 4: electronic confirmations (elec)

```screen
strip 4
# Electronic platforms are fast, __@ti1 not a free pass__
[left 38]
image servers 1:1 w=470
[right]
big Third-party confirmation intermediaries
list plain
- @el1 Fast turnaround and a // __@el1b complete audit trail__
- @el2 Reduces risk of paper // __@el2b interception__
- @el3 Never shifts __@el3b=yellow* auditor responsibility__ // onto the platform
--- @chk
strip 4
# Evaluate __@ti2 four things__ about the intermediary
list numbers
- @ck1 Platform __@ck1b* controls__ ;; Often reviewed through its __@ck1c* SOC report__
- @ck2 Respondent __@ck2b* authentication__ ;; How it verifies who replies
- @ck3 __@ck3b* Independence__ ;; Any tie to the client's management?
- @ck4 __@ck4b=yellow* Override risk__ ;; Can anyone reroute or swap contacts?
small @ck1 SOC: System and Organization Controls
--- @trp1
strip 4
# Electronic trap 1: __@ti3=yellow hidden client ties__
[left 38]
image board 1:1 w=470
[right]
big Conflict of interest
list
- (x@tp1a) @tp1a Client's CFO owns a stake or // sits on the __@tp1b=yellow platform's board__
- (v@tp1c) @tp1c Platform is __@tp1d=yellow* not independent__ // of client management
- (v@tp1e) @tp1e Confirm balances __@tp1f* another way__
--- @trp2
strip 4
# Electronic trap 2: __@ti4=yellow intermediary override risk__
[left 38]
image laptop 1:1 w=470
[right]
big Channel manipulation
list
- (x@tp2a) @tp2a Management substitutes an // __@tp2b=yellow unauthorized contact__ on the platform
- (x@tp2c) @tp2c Or someone bypasses // platform __@tp2d=yellow controls__
- (v@tp2e) @tp2e Verify __@tp2f* respondent identity__ // and platform safeguards
```

Step four covers electronic confirmations run through third-party intermediaries. [el1] Electronic platforms are fast and keep a [el1b] complete audit trail. [el2] They reduce paper [el2b] interception. [el3] Yet they are [ti1] not a free pass: they never remove [el3b] auditor responsibility. [chk] Evaluate [ti2] four things before relying on replies. [ck1] First, platform [ck1b] controls, often using its System and Organization Controls, or [ck1c] SOC report. [ck2] Second, how the platform [ck2b] authenticates respondents. [ck3] Third, [ck3b] independence from your client. [ck4] Fourth, [ck4b] intermediary override risk: whether anyone can reroute or manipulate requests through the channel. [trp1] Watch electronic [ti3] trap one: hidden client ties. [tp1a] If Polar's CFO owns a stake or sits on the [tp1b] platform operator's board, [tp1c] the intermediary is [tp1d] not independent of management, [tp1e] so you confirm [tp1f] another way. [trp2] Watch [ti4] trap two: intermediary override risk. [tp2a] If management can substitute an [tp2b] unauthorized respondent contact, [tp2c] or bypass platform [tp2d] controls, [tp2e] replies lose reliability unless you verify [tp2f] respondent identity and safeguards.

## AICPA versus PCAOB confirmation rules (compare)

```screen
strip off
# Compare __@ti1 AICPA and PCAOB__ side by side
table tight Rule | AICPA GAAS (nonissuers) | PCAOB (issuers)
- @cp1 Cash at banks | Not explicitly required | __@cp1b* Confirm or direct access__
- @cp2 Receivables | __@cp2b* Presumed__; 3 exceptions | __@cp2c* Confirm or direct access__
- @cp3 Negative alone | Allowed if __@cp3b all 4 met__ | __@cp3c=yellow* Never alone__
- @cp4 Direct access | Not explicitly addressed | __@cp4b* Accepted alternative__
--- @exc
# AICPA GAAS: three __@ti4 receivables exceptions__
cards h=190
- @ex1 ![scale] __@ex1b* Immaterial__ ;; Overall receivables // are not material
- @ex2 ![unread] __@ex2b* Ineffective__ ;; Customers are known // not to respond
- @ex3 ![checklist] __@ex3b* Low risk__ ;; Plus other tests // address the risk
text @ex4 Document why; management's request is // __@ex4b=yellow* not an exception__
--- @dir
# What PCAOB means by __@ti2 direct access__
[left 38]
image laptop 1:1 w=470
[right]
list
- (v@dr1) @dr1 Auditor retrieves records directly // from __@dr1b* the bank or external source__
- (x@dr2) @dr2 Treasurer downloads a statement // and emails it: __@dr2b=yellow not direct access__
- (x@dr3) @dr3 PCAOB has __@dr3b=yellow* no low-risk exception__ // for third-party cash
--- @inf
# If issuer receivables __@ti5 cannot be confirmed__
[left 38]
image cash 1:1 w=460
[right]
big When neither confirmation nor direct access works
list
- (v@in1) @in1 Perform other __@in1b* tests of details__ // obtaining indirect external evidence
- (v@in2) @in2 Match __@in2b* subsequent cash receipts__ // to remittance and shipping docs
--- @sig
# One extra PCAOB alert for __@ti3 significant risks__
[left 38]
image pcaob-board 1:1 w=460
[right]
list
- (v@sg1) @sg1 Significant risk in __@sg1b cash // or accounts receivable__
- (v@sg2) @sg2 Auditor responds without confirming // or __@sg2b direct access__
- (!@sg3) @sg3 Must communicate that response // to the __@sg3b* audit committee__
```

Finish by locking in [ti1] AICPA versus PCAOB confirmation rules. [cp1] For third-party cash, AICPA GAAS has no explicit requirement, while PCAOB requires [cp1b] confirmation or direct access. [cp2] For receivables, AICPA [cp2b] presumes confirmation with three exceptions, while PCAOB requires [cp2c] confirmation or direct access. [cp3] Negative confirmations stand alone under AICPA only if [cp3b] all four conditions hold, while PCAOB says [cp3c] never alone. [cp4] And PCAOB explicitly recognizes [cp4b] direct access. [exc] Under AICPA GAAS, only three [ti4] receivables exceptions let you skip confirming: [ex1] the balance is [ex1b] immaterial, [ex2] confirmations would be [ex2b] ineffective because customers never reply, [ex3] or risk is [ex3b] low and other planned procedures cover it. [ex4] Document your reason; a management request is [ex4b] never one of those exceptions. [dir] Know what PCAOB means by [ti2] direct access. [dr1] The auditor, not the client, retrieves records directly from [dr1b] a knowledgeable external source. [dr2] A statement the treasurer downloads and emails is [dr2b] not direct access. [dr3] And PCAOB allows [dr3b] no low-risk exception for third-party cash. [inf] What if issuer receivables [ti5] cannot be confirmed or accessed directly, say with government buyers? [in1] Run other [in1b] tests of details that pull indirect external evidence, [in2] like matching [in2b] subsequent cash receipts to remittance advices and shipping documents. [sig] One final PCAOB rule for [ti3] significant risks. [sg1] If a significant risk hits [sg1b] cash or receivables [sg2] and you respond without confirmation or [sg2b] direct access, [sg3] you must tell the [sg3b] audit committee.

## Six rules when confirmations get tough (recap)

```screen
# Control the channel, check terms, and __@ti1 weigh every refusal__
recap
- @r1 :hand: Refusal steps | __@r1b* Verify reason__, weigh fraud, run alternatives
- @r2 :lock: Scope limit | Happens only when __@r2b* alternatives fail__
- @r3 :users: Governance | Always inform after an __@r3b* unreasonable refusal__
- @r4 :file-text: Side deals | Confirm __@r4b* terms__ with a knowledgeable party
- @r5 :server: Electronic | Check __@r5b* SOC controls__, auth, ties, override
- @r6 :scale: PCAOB rules | __@r6b* Confirm or access__ cash and receivables
```

Remember these six rules so you control every channel, verify the terms, and [ti1] weigh every refusal. [r1] On any refusal, [r1b] verify the reason, weigh fraud risk, and run alternative procedures. [r2] A scope limitation arises only when [r2b] alternatives fail. [r3] Always inform governance after an [r3b] unreasonable refusal, even if alternatives work. [r4] Confirm [r4b] contract terms and the absence of side deals with someone knowledgeable. [r5] On electronic platforms, check [r5b] SOC controls, authentication, client ties, and override risk. [r6] And under PCAOB standards, [r6b] confirm or use direct access for cash and receivables.

## Where to go next (outro)

A confirmation is only as strong as the control behind it and the questions you dare to ask. [links] Read the External Confirmations chapter, try the practice questions, and work the simulations free on cpabear.com. [next] Next, we move into audit sampling and see the four ways a sample can mislead you. [date] See you there.
