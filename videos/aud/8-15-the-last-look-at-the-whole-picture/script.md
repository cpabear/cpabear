---
number: 8.15
title: The last look // at the whole picture
subtitle: Analytics near the end of the audit, and an explanation that does not hold up
bear: chapters
voice: Rob
spoken: shine
strip: Step back | Inquire | Corroborate | Revise
links: Analytical Procedures: the chapter, practice questions, and simulations
---

## Why every audit ends with a step back (hook)

```screen
# Detailed tests alone __@ti0=yellow can miss the whole story__
[left 38]
image ledger 1:1 w=480
[right]
big Single-account testing
list plain
- @dt1 You can verify cash, inventory, // and payables __@dt1b in detail__
- @dt2 Yet miss a problem // __@dt2b=yellow hiding in plain sight__
--- @ovr0
# Even after every test, __@ti1 step back and look__
[left 38]
image telescope 1:1 w=480
[right]
big Overall review near the end
list plain
- @fin Read the __@fin2* audited statements__ // as one complete story
- @fit Ask if every amount matches // what you __@fit2 learned about the business__
- @odd Catch any risk that // earlier tests __@odd2=yellow* never noticed__
--- @when
# Analytical procedures are required __@ti2 twice__
timeline 0..10 pad=180
- @pl 1 w=300 __@pl2* Planning__ ;; Required: spot risks
- @sub span gray 2.4..7.6 Substantive testing: __@sub2=yellow optional__
- @ovr 9 w=300 __@ovr2* Overall review__ ;; Required: judge the whole
--- @cmp
# Planning analytics versus __@ti4 the final review__
table Stage | Data used | Main purpose
- @cp1 Planning | __@cp1b Unaudited__ totals | Spot where __@cp1c risks__ hide
- @cp2 Overall review | __@cp2b* Audited__ figures | Judge if __@cp2c* statements make sense__
--- @trp
# Testing details __@ti3=yellow never lets you skip this step__
[left 38]
image checklist 1:1 w=460
[right]
list
- (x@no) @no Skip final analytics because // you tested details: __@no2=yellow wrong__
- (v@ai) @ai Required under __@ai2* AICPA GAAS__ // and __@pc* PCAOB__ standards
small @ai AICPA GAAS: American Institute of CPAs // Generally Accepted Auditing Standards. // PCAOB: Public Company Accounting Oversight Board
```

Detailed tests alone [ti0] can miss the whole story. [dt1] You can verify every major account [dt1b] in detail [dt2] and still miss a problem [dt2b] hiding in plain sight. [ovr0] That is why every audit ends with a step back to [ti1] look at the whole picture. [fin] Near the end of the audit, you read the [fin2] audited financial statements together as one complete story. [fit] You check whether every amount and ratio makes sense given everything you [fit2] learned about the company, its industry, and the broader economy. [odd] That final look catches any risk your detailed tests [odd2] never noticed. [when] Remember the exam's timing rule: analytical procedures are required [ti2] twice in every audit. [pl] They are required in [pl2] planning to spot risks, [sub] strictly [sub2] optional as substantive tests, [ovr] and required again in the [ovr2] overall review near the end. [cmp] Notice how planning differs from [ti4] the final review. [cp1] Planning uses [cp1b] unaudited high-level totals to find [cp1c] risks. [cp2] The overall review runs those same kinds of comparisons on [cp2b] audited figures to judge whether [cp2c] the statements make sense as a whole. [trp] Watch this classic trap: [no] choosing tests of details for every account [ti3] never lets you skip final analytics; that answer is [no2] wrong. [ai] Both [ai2] AICPA Generally Accepted Auditing Standards, or GAAS, and [pc] Public Company Accounting Oversight Board, or PCAOB, standards require it. [title] In this video, we will [meet] meet one client near the finish line, [flags] spot two red flags in its final review, [explain] test four management explanations against a threshold, [prove] watch corroboration fall short, [revise] revise the audit plan before signing, and [docs] check AICPA and PCAOB documentation rules.

## Meet Grizzly Supply Co. (meet)

```screen
# Near the end of Year 2 at __@ti1 Grizzly Supply Co.__
[left 38]
image office 1:1 w=480
[right]
big Grizzly Supply Co.
list plain
- @biz Industrial equipment distributor // audited by __@firm Bear Partners LLP__
- @non Private nonissuer following // __@gaas* AICPA GAAS__
- @mat Overall materiality: __@mat2 $200,000__ // Performance materiality: __@pm $150,000__
--- @done
# Planned fieldwork is wrapped up, __@ti2 until the final scan__
[left 38]
image dashboard-inspector 1:1 w=480
[right]
list plain
- @w1 Tests of details on cash, // inventory, and payables are __@w1b complete__
- @w2 Now the engagement partner runs // the __@w2b* required overall review__
--- @snap
# The audited Year 2 numbers __@ti3 side by side__
table tight Grizzly Supply Co. | Year 1 | Year 2 (audited)
- @sn1 Annual revenue | $8,000,000 | __@sn1b $10,000,000__
- @sn2 Year-end receivables | 900,000 | __@sn2b=yellow $1,800,000__
- @sn3 Sales commissions | 400,000 | __@sn3b=yellow $404,000__
```

Let's follow one client near the finish line of its audit. [ti1] Grizzly Supply Co. is [biz] an industrial equipment distributor audited by [firm] Bear Partners. [non] It is a private nonissuer audited under [gaas] AICPA GAAS. [mat] Overall materiality is [mat2] $200,000, and performance materiality is [pm] $150,000. [done] Planned fieldwork looks finished. [w1] Tests of details on cash, inventory, and payables are [w1b] complete. [w2] Before drafting the audit report, the engagement partner steps back for [ti2] the [w2b] required overall review. [snap] Put Year 1 and audited Year 2 [ti3] side by side. [sn1] Annual revenue climbed from $8,000,000 to [sn1b] $10,000,000. [sn2] Year-end accounts receivable doubled to [sn2b] $1,800,000. [sn3] Yet sales commissions barely budged, sitting at [sn3b] $404,000. Two red flags jump straight off the page.

## Two red flags in the overall review (flags)

```screen
strip 1
# Flag 1: December's share of sales __@ti1=yellow tripled__
columns h=340 % lines=1
- @y1 gray Year 1 December share | ((@y1b=black 10%))
- @y2 green Year 2 December share | ((@y2b 30%))
text @sh Normally December brings in // __@sh2 10% of annual sales__
--- @dol
strip 1
# Look at the __@ti5 dollar surge__ in one month
table Grizzly Supply Co. | Year 1 | Year 2
- @rv Annual revenue | $8,000,000 | $10,000,000
- @jn Jan to Nov (11 months) | 7,200,000 | $7,000,000
- @dc December revenue | 800,000 | __@dc2=yellow* $3,000,000__
--- @ar
strip 1
# Receivables doubled while __@ti2=yellow January cash stayed flat__
[left 38]
image channel-stuffing-crates 1:1 w=470
[right]
list plain
- @ar1 Year-end receivables jumped // from $900,000 to __@ar1b=yellow $1,800,000__
- @ar2 Earlier tests never targeted // __@ar2b December distributor orders__
- @ar3 Classic warning sign of // __@ar3b=yellow* revenue fraud risk__
--- @com
strip 1
# Flag 2: commissions __@ti3=yellow barely moved__ when sales jumped
table Grizzly Supply Co. | Year 1 | Year 2
- @c1 Annual revenue | $8,000,000 | $10,000,000
- @c2 Commission rate (5% of sales) | 5% | 5%
- @c3 Expected commissions | $400,000 | ((@c3b $500,000))
- @c4 Recorded commissions | $400,000 | __@c4b=yellow $404,000__
--- @trnd
strip 1
# Passing a trend check __@ti6=yellow is not enough__
[left 38]
image worried 1:1 w=470
[right]
list
- (x@tr1) @tr1 Year-over-year change is only $4,000, // inside a $30,000 trend limit: __@tr1b=yellow ignore?__
- (v@tr2) @tr2 Gap versus expected 5% is // __@tr2b=yellow* $96,000__: conflicts with sales
--- @abs
strip 1
# The absence of an expected change __@ti4* triggers follow-up__
[left 38]
image magnifier 1:1 w=460
[right]
big AICPA GAAS rule
list plain
- @ab1 Investigate differences above // your __@ab1b threshold__
- @ab2 Also investigate relationships // __@ab2b* inconsistent with other information__
- @ab3 Flat commissions beside higher sales // are a __@ab3b=yellow* clear warning sign__
```

Step one: examine both red flags closely. [sh] Normally, December brings in [sh2] 10% of Grizzly's annual revenue. [y1] That was [y1b] 10% in Year 1. [y2] In Year 2, December jumped to [y2b] 30%, so December's share [ti1] tripled. [dol] Look at [ti5] the dollar surge behind that ratio. [rv] Total revenue rose to $10,000,000, [jn] yet January through November actually dipped to $7,000,000. [dc] December alone exploded from $800,000 to [dc2] $3,000,000. [ar] Now look beside revenue. [ar1] Receivables doubled from $900,000 to [ar1b] $1,800,000 while [ti2] January cash collections stayed flat. [ar2] Worse, none of our earlier sampling targeted [ar2b] December distributor orders. [ar3] A final-month sales spike with stagnant cash collections screams [ar3b] revenue fraud risk. [com] Now look at flag two, which traps many candidates on the CPA exam. [c1] Grizzly pays sales staff [c2] 5% of total sales. [c3] On $10,000,000 of Year 2 revenue, expected commissions are [c3b] $500,000. [c4] Yet recorded commissions went from $400,000 to [c4b] $404,000, so they [ti3] barely moved. [trnd] Watch why [ti6] a simple trend check misleads you. [tr1] That $4,000 increase sits well inside a $30,000 trend limit, so should you [tr1b] ignore it? [tr2] Never: compared with higher sales, commissions are [tr2b] $96,000 short. [abs] Under AICPA GAAS, [ti4] the absence of an expected change triggers follow-up. [ab1] You investigate gaps past your [ab1b] threshold, [ab2] and you also investigate relationships [ab2b] inconsistent with other relevant information. [ab3] Flat commissions beside rising sales are a [ab3b] clear warning sign.

## Step 5: test management's explanation (explain)

```screen
strip 2
# How you investigate __@ti1 any significant difference__
svg h=330
<trail y="150" stops="s1 220, s2 790, s3 1360" />
<g data-at="s1"><icon name="message-circle" x="220" y="44" size="56" /><text x="220" y="226" text-anchor="middle">1. Inquire</text><text x="220" y="276" text-anchor="middle" class="sm">Ask management why</text></g>
<g data-at="s2"><icon name="file-check" x="790" y="44" size="56" /><text x="790" y="226" text-anchor="middle">2. Corroborate</text><text x="790" y="276" text-anchor="middle" class="sm" hl="s2b*">Prove with evidence</text></g>
<g data-at="s3"><icon name="search" x="1360" y="44" size="56" /><text x="1360" y="226" text-anchor="middle">3. Other tests</text><text x="1360" y="276" text-anchor="middle" class="sm" hl="s3b=yellow*">If proof falls short</text></g>
--- @frt
strip 2
# Test four answers on __@ti2 a $90,000 freight gap__
[left 38]
image delivery-truck 1:1 w=470
[right]
table tight Grizzly Supply Co. freight | Amount
- @f1 Independent expectation | $400,000
- @f2 Recorded Year 2 freight | $490,000
- @f3 Difference to explain | ((@f3b $90,000))
- @f4 Investigation threshold | ((@f4b=black $25,000))
--- @bad1
strip 2
# Answers 1 and 2 fail: __@ti3=yellow missing or too small__
[left 38]
image shrug 1:1 w=460
[right]
list
- (x@b1) @b1 "Fuel prices and miles rose": // __@b1b=yellow* direction without an amount__
- (x@b2) @b2 "A new route added $20,000": // leaves __@b2b=yellow $70,000 unexplained__
text @b2c Still far past our __@b2d $25,000 threshold__
--- @bad3
strip 2
# Answer 3 moves in the __@ti5=yellow wrong direction__
columns h=300 $ lines=1
- @w0 gray Gap before refund | ((@w0b=black 90,000))
- @w1 green Gap after $75,000 refund | ((@w1b 165,000))
text @w2 A carrier refund cuts freight expense, // so it __@w2b=yellow* widens the gap__ instead of closing it
--- @good
strip 2
# Answer 4 has __@ti4 direction, amount, and math__
eq @g1 $400,000 + $75,000 | @g2 __@g2b = $475,000__
eq @g3 $490,000 - $475,000 | @g4 = ((@g4b $15,000))
text @g5 Fuel surcharge: __@g5b 1,500 shipments × $50 = $75,000__
--- @band
strip 2
# Once proven, $15,000 sits __@ti6 inside the threshold__
stack max=90000 Original $90,000 freight gap
- @bn1 green 75000 __@bn1b $75,000__ ;; Explained by fuel surcharge
- @bn2 gray 15000 __@bn2b $15,000__ ;; Remaining (under $25,000)
text @bn4 Unexplained $15,000 is inside // our __@bn5* $25,000 threshold__ once proven
```

Whether a difference arises in a substantive analytical test or the final review, Step 5 follows [ti1] one strict three-part rule. [s1] First, inquire of management for an explanation. [s2] Second, [s2b] corroborate that explanation with evidence, because an explanation alone is never audit evidence. [s3] Third, if proof [s3b] falls short, perform other procedures. [frt] Test four possible answers on [ti2] a $90,000 freight gap at Grizzly. [f1] Expected freight is $400,000, [f2] recorded freight is $490,000, [f3] leaving a [f3b] $90,000 difference [f4] well past our [f4b] $25,000 threshold. [bad1] Watch answers one and two [ti3] fail right away. [b1] "Fuel prices and miles rose" may be true, yet it gives [b1b] direction without an amount, so it cannot tell whether fuel explains $90,000 or $10,000. [b2] "A new delivery route added $20,000" leaves [b2b] $70,000 open, [b2c] still way past our [b2d] $25,000 threshold. [bad3] Answer three moves in the [ti5] wrong direction. [w0] Books are already [w0b] $90,000 above our expectation. [w2] A $75,000 carrier refund lowers expense, so counting it [w2b] widens the gap [w1] to [w1b] $165,000. [good] Now look at answer four, with [ti4] direction, amount, and math. [g5] Management cites a fuel surcharge on [g5b] 1,500 shipments at $50 each, adding $75,000. [g1] Adding $75,000 [g2] lifts our expectation to [g2b] $475,000. [g3] Comparing $490,000 [g4] leaves [g4b] $15,000. [band] Look at the bar: [bn1] [bn1b] $75,000 explained, [bn2] [bn2b] $15,000 left, [ti6] well inside the threshold. [bn4] You can stop at our [bn5] $25,000 threshold only after corroborating the surcharge.

## When corroboration falls short (prove)

```screen
strip 3
# Three checks that __@ti1=yellow do not corroborate__
[left 38]
image calculator-tape 1:1 w=460
[right]
list
- (x@p1) @p1 Multiply 1,500 × $50 again: // only checks __@p1b=yellow arithmetic__
- (x@p2) @p2 Ask the logistics manager: // another __@p2b=yellow internal inquiry__
- (x@p2c) @p2c Compare with last year's freight: // does not prove __@p2d=yellow Year 2 shipments__
--- @real
strip 3
# How you actually corroborate __@ti4 both parts__
[left 38]
image invoice 1:1 w=470
[right]
list
- (v@p3) @p3 Inspect external __@p3b* carrier rate notices__ // to verify the $50 surcharge
- (v@p4) @p4 Agree the 1,500 count to // __@p4b* actual freight invoices__
--- @fail
strip 3
# What if invoices prove __@ti2=yellow only 900 shipments__?
stack max=90000 $90,000 freight gap
- @sf1 green 45000 __@sf1b $45,000__ ;; Proven: 900 × $50
- @sf2 (hatch) 45000 __@sf2b=yellow $45,000__ ;; Still unexplained
text @sf4 Remaining $45,000 still exceeds // our __@sf5=yellow* $25,000 threshold__
--- @act
strip 3
# An unexplained gap is __@ti3=yellow not a journal entry yet__
[left 38]
image signing-no 1:1 w=460
[right]
list
- (x@a1) @a1 Accept management's story anyway: // __@a1b=yellow no audit evidence__
- (x@a2) @a2 Book a $45,000 adjustment now: // __@a2b=yellow not proven misstated yet__
--- @det
strip 3
# Instead, treat it as a potential error and __@ti5* test details__
[left 38]
image review-talk 1:1 w=460
[right]
big When the analytic fails
list plain
- @d1 The analytical test did not // deliver __@d1b planned assurance__
- @d2 Run __@d2b* tests of details__ on freight // to find out if books are wrong
```

Step three: prove the story. First, spot three shortcuts that [ti1] do not corroborate. [p1] Recomputing 1,500 times $50 only checks [p1b] arithmetic. [p2] Asking the logistics manager is just another [p2b] internal inquiry. [p2c] Comparing with last year never proves [p2d] Year 2 shipments occurred. [real] Real corroboration verifies [ti4] both parts from outside the explanation. [p3] Inspect external [p3b] carrier rate notices for the $50 surcharge, [p4] and agree a sample of shipments to [p4b] actual freight invoices. [fail] Now watch what happens when evidence falls short. Say invoices confirm $50, [ti2] but only 900 shipments carried it. [sf1] That proves [sf1b] $45,000, [sf2] leaving [sf2b] $45,000 unexplained. [sf4] Against our [sf5] $25,000 threshold, that remaining $45,000 still fails. [act] Watch the exam trap: an unexplained gap is [ti3] not an automatic journal entry yet. [a1] Accepting an unproven story gives you [a1b] no audit evidence. [a2] Booking a $45,000 adjustment immediately is also wrong because the balance is [a2b] not proven misstated yet; your expectation may simply miss a real cost. [det] Instead, [ti5] switch to tests of details. [d1] The analytic failed to deliver [d1b] planned assurance, [d2] so run [d2b] tests of details on freight to prove whether the recorded balance is actually wrong.

## Back to Grizzly Supply Co.'s final review (revise)

```screen
strip 4
# Management's story on December sales __@ti1=yellow falls apart__
doc Overall review inquiry ;; Grizzly Supply Co.
- @m1 "Customers rushed orders before a Year 3 price hike" | @m1b __@m1c=yellow No price notice__
- @m2 "Sales reps waived commissions on rush deals" | @m2b __@m2c=yellow No signed waiver__
text @m3 Neither claim has __@m3b=yellow* independent support__
--- @ret
strip 4
# January credit memos expose __@ti4=yellow a new fraud risk__
[left 38]
image channel-stuffing-crates 1:1 w=460
[right]
list plain
- @rt1 January Year 3 shows // __@rt1b=yellow* heavy returns__ of December goods
- @rt2 Sales jumped in December while // __@rt2b=yellow cash did not come in__
- @rt3 Overall review uncovered a // __@rt3b=yellow* previously unrecognized fraud risk__
--- @path
strip 4
# What you must do __@ti2 before signing the report__
fork
- @fk1 Does final review reveal // a new risk? | @fk1+1.0 No > Finish report review
- @fk2 Could December sales // signal fraud? | @fk2+1.0 No > Test ordinary cutoff
- @fk3 (end) __@fk3b* Revise risk__ and test more now
--- @stop
strip 4
# Avoid two __@ti3=yellow wrong exam choices__
[left 38]
image board 1:1 w=470
[right]
list
- (x@st1) @st1 Issue the report and test // December next year: __@st1b=yellow wrong__
- (x@st2) @st2 Report the spike as a control // deficiency without testing: __@st2b=yellow wrong__
--- @more
strip 4
# Perform __@ti5 targeted tests__ before anyone signs
cards h=190
- @mo1 ![delivery-truck] __@mo1b* December cutoff__ ;; Inspect shipping // records for Year 2
- @mo2 ![invoice] __@mo2b* January returns__ ;; Check credit memos // for side agreements
- @mo3 ![pay-stubs] __@mo3b* Commissions__ ;; Recalculate accrued // 5% sales pay
```

Take that same discipline back to Grizzly's overall review. [m1] Management says customers rushed orders ahead of a Year 3 price hike, [m1b] yet we find [m1c] no price notice. [m2] Management says sales reps waived commissions on those deals, [m2b] yet there is [m2c] no signed waiver. Management's story [ti1] falls apart. [m3] Neither claim has [m3b] independent support. [ret] Then we check January credit memos and spot [ti4] a new fraud risk. [rt1] January Year 3 shows [rt1b] heavy returns of December shipments, [rt2] while [rt2b] cash stayed flat. [rt3] The overall review just exposed a [rt3b] previously unrecognized fraud risk. [path] Follow the required path [ti2] before signing. [fk1] Did the overall review reveal a new risk of misstatement? Yes. [fk2] Could a December surge with returns and unpaid receivables signal fraud? Yes. [fk3] So you must [fk3b] revise your risk assessment and run more tests now. [stop] Avoid [ti3] two wrong exam choices. [st1] Never sign today and defer December to Year 3: [st1b] that is wrong, because Year 2 may be misstated now. [st2] Never call a sales spike a control deficiency before testing the dollars: [st2b] wrong again. [more] Instead, run [ti5] targeted tests before signing. [mo1] Test [mo1b] December shipping records for occurrence and cutoff. [mo2] Examine [mo2b] January credit memos for side deals. [mo3] And test [mo3b] accrued commissions for completeness.

## Documenting substantive analytics (docs)

```screen
strip off
# Document __@ti1 three items__ for substantive analytics
[left 38]
image workpaper-review-notes 1:1 w=470
[right]
list numbers
- @dc1 The __@dc1b* expectation__ and // factors behind it
- @dc2 Results of __@dc2b* comparing__ // expected versus recorded
- @dc3 Any __@dc3b* follow-up procedures__ // and their results
--- @ins
# Even when the difference __@ti3 falls inside the limit__
[left 38]
image checklist 1:1 w=460
[right]
list
- (v@in1) @in1 Still document the __@in1b* expectation__ // and its supporting basis
- (v@in2) @in2 Still document the __@in2b* comparison result__
- (x@in3) @in3 Management does __@in3b=yellow not approve__ // the auditor's expectation
--- @ap
# One crisp difference: __@ti2 AICPA versus PCAOB__
[left 38]
image pcaob-board 1:1 w=460
[right]
table Rulebook | Substantive analytics docs
- @ap1 __@ap1b* AICPA GAAS__ // (nonissuers) | Required for __@ap1c* every__ substantive // analytical procedure
- @ap2 __@ap2b* PCAOB__ // (issuers) | Required when it is the __@ap2c* principal__ // procedure for a significant assertion
--- @ovr3
# Both rulebooks still require __@ti4* the overall review__
[left 38]
image second-partner-review 1:1 w=460
[right]
big Before the report is signed
list plain
- @ov1 Required near the end of // __@ov1b* every nonissuer and issuer audit__
- @ov2 Confirms the audited statements // match your __@ov2b* full audit knowledge__
```

Finally, check the documentation rule for [ti1] substantive analytical procedures. [dc1] Document your [dc1b] expectation and the factors used to build it. [dc2] Document the results of [dc2b] comparing expected to recorded amounts. [dc3] And document any [dc3b] follow-up procedures and results for significant differences. [ins] Watch a sneaky exam twist: what if the difference [ti3] falls inside your threshold? [in1] You still document the [in1b] expectation and its basis, [in2] and the [in2b] comparison result. [in3] And management [in3b] never approves your expectation: it is strictly the auditor's own. [ap] Notice [ti2] one crisp split between the rulebooks. [ap1] Under [ap1b] AICPA GAAS for nonissuers, document all three items for [ap1c] every substantive analytical procedure. [ap2] Under [ap2b] PCAOB standards for issuers, they apply when the analytic is the [ap2c] principal substantive procedure for a significant assertion. [ovr3] Regardless of which rulebook governs, both require [ti4] the overall review. [ov1] It happens near the end of [ov1b] every nonissuer and issuer audit [ov2] to confirm the final statements fit your [ov2b] full knowledge of the business before anyone signs.

## Six checkpoints for the final look (recap)

```screen
# Step back, prove the story, and __@ti1 revise if needed__
recap
- @r1 :telescope: Required twice | Planning and __@r1b* final review__
- @r2 :file-check: Audited figures | Overall review checks __@r2b* whole statements__
- @r3 :alert-triangle: Missing changes | Investigate __@r3b* inconsistent links__, too
- @r4 :calculator: Real answers | Need direction, __@r4b* amount__, and proof
- @r5 :search: Failed proof | Potential error; __@r5b* test details__
- @r6 :shield-alert: New final risk | __@r6b* Revise risk__ and test before signing
```

Keep these six checkpoints in mind so you step back, prove every story, and [ti1] revise if needed. [r1] Analytical procedures are required in planning and the [r1b] final overall review, even when details did all substantive testing. [r2] The final review uses audited figures to judge the [r2b] whole statements. [r3] Watch for missing expected changes and investigate [r3b] inconsistent relationships too. [r4] Every explanation needs direction, a dollar [r4b] amount, and independent proof. [r5] When corroboration falls short, treat the gap as a potential error and [r5b] test details. [r6] And if the final review exposes a new risk, including fraud, [r6b] revise risk and test more before signing.

## Where to go next (outro)

A strong final review catches the stories that single-account tests never see. [links] Explore the Analytical Procedures chapter, practice questions, and simulations free on cpabear.com. [next] Next, we see what happens when management says no to a confirmation, plus side agreements and electronic confirmation platforms. [date] See you there.
