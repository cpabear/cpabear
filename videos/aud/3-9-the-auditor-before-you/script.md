---
number: 3.9
title: The auditor before you
subtitle: What to ask, who has to agree, and how to test opening balances
bear: coins
voice: Rob
spoken: shine
links: Engagement Acceptance and Terms: the chapter, practice questions, and a simulation
---

## Stepping into another firm's audit (hook)

```screen
# Replacing an auditor starts __@ti1* before you accept__
[left 38]
image predecessor-auditor-handover 1:1 w=480
[right]
big @tw Two auditors, two strict phases
list plain
- @p1 __@p1b* Predecessor__: the firm // that audited last year
- @p2 __@p2b* Successor__: your firm // taking over this year
--- @tl
# What comes __@ti2* before__ vs. __@ti2b* after__ acceptance
timeline 0..12 pad=0
- @t1 1.5 w=260 __@t1b Client agrees__ ;; Authorizes // full answers
- @t2 4.5 ^ w=280 __@t2b Successor asks__ ;; Six required // topics
- @t3 7.5 w=240 __@t3b Firm decides__ ;; Accept or // decline
- @t4 10.5 ^ w=280 __@t4b Workpapers__ ;; Optional review // for opening balances
- @t5 span green 0..7.5 __@t5b* Required before acceptance__
- @t6 span gray row=2 7.5..12 __@t6b* Optional after__
--- @op
# And last year's ending is __@ti3* this year's start__
[left 38]
image two-auditors-two-years 1:1 w=480
[right]
list plain
- @o1 Year 1 ending balances become // Year 2 __@o1b* opening balances__
- @o2 You need your own evidence // before signing an __@o2b opinion__
```

When a company switches auditors, the handover runs in two strict phases, starting [ti1] before you accept the audit. [tw] Auditing standards name two firms: [p1] the [p1b] predecessor audited last year's statements, [p2] and your firm is the [p2b] successor stepping in this year. [tl] Keep what comes [ti2] before acceptance separate from what comes [ti2b] after. [t5] [t5b] Before acceptance, three steps are mandatory: [t1] [t1b] the client authorizes full answers, [t2] [t2b] you ask six required questions, [t3] and [t3b] your firm decides whether to accept or decline. [t6] [t6b] After acceptance comes an optional step: [t4] reviewing the predecessor's [t4b] workpapers for opening balances. [op] Why do last year's files matter? Because last year's closing numbers become [ti3] this year's start. [o1] Every Year 1 ending balance rolls into Year 2 as an [o1b] opening balance, [o2] and you need your own sufficient evidence before signing an [o2b] opinion. [title] In this video, we meet [panda] Panda Logistics, cover [ask] the six required inquiries and issuer notice rule, handle [limits] restricted answers, review [papers] prior workpapers, test [opening] opening balances with numbers, and see [reports] how opening problems affect your report.

## Panda Logistics switches auditors (panda)

```screen
# Meet __@ti1 Panda Logistics Inc.__
[left 38]
image warehouse 1:1 w=480
[right]
big @pn Panda Logistics Inc.
list plain
- @p1 A __@p1b private__ equipment distributor (nonissuer)
- @p2 Audited by another firm in __@p2b Year 1__
- @p3 Asks __@p3b Bear Partners LLP__ // to audit __@p3c Year 2__
--- @ar
# Who __@ti2 initiates__, and who __@ti2b must agree__?
svg h=540
<g data-at="a1"><picture name="audit" x="180" y="300" width="250" height="220" /><text x="180" y="352" text-anchor="middle">Successor (us)</text></g>
<g data-at="a1"><picture name="boss" x="790" y="300" width="250" height="220" /><text x="790" y="352" text-anchor="middle">Management</text></g>
<g data-at="a1"><picture name="lawyer" x="1400" y="300" width="250" height="220" /><text x="1400" y="352" text-anchor="middle">Predecessor</text></g>
<arrow x="335" y="130" width="300" class="green" data-at="a2" text="1. Asks consent" />
<arrow x="945" y="130" width="300" class="green" data-at="a3" text="2. Authorizes" />
<text class="ax" x="790" y="422" text-anchor="middle" data-at="a3b">Confidentiality unlocks only after client consent</text>
<arrow x="180" y="446" width="1220" class="gray" way="back" data-at="a4" text="3. Predecessor responds promptly and fully" />
--- @mx
# Two roles candidates __@ti3=yellow mix up__
buckets h=190
- @m1 ![phonecall] Who starts the call?
  - @m1a The __@m1b* successor__ initiates
  - @m1c Never __@m1d=yellow wait__ for the predecessor
- @m2 ![handshake] Whose permission counts?
  - @m2a The __@m2b* client__ authorizes answers
  - @m2c Predecessor has __@m2d=yellow no veto__ over switching
```

Meet our case study. [pn] [ti1] Panda Logistics Inc. is [p1] a [p1b] private equipment distributor, a nonissuer following private-company standards. [p2] Another CPA firm audited [p2b] Year 1, [p3] and now management asks [p3b] Bear Partners LLP to audit [p3c] Year 2. [ar] Before saying yes, keep straight who [ti2] initiates the call and who [ti2b] must agree. [a1] Three parties sit in this loop: us as successor, management, and the predecessor. [a2] First, we initiate by asking management for permission to talk. [a3] Second, management authorizes the predecessor to answer in full. [a3b] Without client consent, client confidentiality locks the predecessor's lips. [a4] Third, once authorized, the predecessor responds promptly and fully. [mx] Watch two exam roles candidates routinely [ti3] mix up. [m1] First, [m1a] the [m1b] successor initiates the inquiry; [m1c] never [m1d] wait for the predecessor to call. [m2] Second, [m2a] only the [m2b] client's permission unlocks answers; [m2c] the predecessor has [m2d] no veto over switching auditors.

## Six things you must ask first (ask)

```screen
# First three __@ti1* required inquiries__
[left 38]
image phonecall 1:1 w=480
[right]
list numbers
- @q1 Information bearing on // management's __@q1b* integrity__
- @q2 __@q2b* Disagreements__ on accounting // policies or audit procedures
- @q3 Reports to governance on // __@q3b* fraud__ and __@q3c* NOCLAR__
small @q3 NOCLAR: noncompliance with laws and regulations
--- @q40
# Next three __@ti2* required inquiries__
[left 38]
image checklist 1:1 w=480
[right]
list numbers
- @q4 __@q4b* Control deficiencies__: // significant deficiencies & material weaknesses
- @q5 __@q5b* Related parties__ and // significant unusual transactions
- @q6 Why the client is // __@q6b* changing auditors__
--- @dc
# Then __@ti3* document__ both sides
[left 38]
image notes 1:1 w=480
[right]
list
- (v@d1) @d1 AICPA requires documenting // __@d1b* inquiries and responses__
- (v@d2) @d2 PCAOB issuer audits also put // these inquiries __@d2b* before acceptance__
--- @nt
# Leaving an issuer? __@ti4* PCAOB AS 1310__
[left 38]
image envelope 1:1 w=480
[right]
big @n0 Termination notice rule
list numbers
- @n1 Issuer reports departure on // __@n1b Form 8-K__ (or 20-F / 40-F)
- @n2 If the issuer does __@n2b=yellow not__ file timely, // former auditor notifies __@n2c* SEC Chief Accountant__
- @n3 Written notice due within // __@n3b* 5 business days__ (copy to board)
```

Once Panda Logistics authorizes the call, you must ask six required topics before accepting. [ti1] First three: [q1] any information bearing on management's [q1b] integrity, since an audit relies on honest representations; [q2] [q2b] disagreements with management on accounting policies, audit procedures, or significant matters; [q3] and reports to governance on identified or suspected [q3b] fraud and [q3c] NOCLAR, noncompliance with laws and regulations. [q40] [ti2] Next three: [q4] [q4b] significant deficiencies and material weaknesses in internal control communicated to governance; [q5] the predecessor's understanding of [q5b] related parties and significant unusual transactions; [q6] and why the predecessor believes the client is [q6b] changing auditors. [dc] Do not stop at a phone call: [ti3] document both sides. [d1] AICPA standards require documenting [d1b] both your inquiries and the predecessor's responses. [d2] For public issuers, PCAOB standards also put these inquiries [d2b] before acceptance. [nt] One issuer rule belongs here: [ti4] PCAOB AS 1310. [n0] When an auditor-issuer relationship ends, [n1] the issuer reports the change on [n1b] Form 8-K, or the matching annual form for a foreign issuer. [n2] If it does [n2b] not file on time, the former auditor writes the [n2c] SEC Chief Accountant [n3] within [n3b] 5 business days, copying the board or management.

## When someone limits the answer (limits)

```screen
# What if management __@ti1=yellow limits__ the call?
[left 38]
image confirmation-refusal-stop 1:1 w=480
[right]
big @l0 "Do not ask about the suspected fraud"
list
- (x@l1) @l1 Do __@l1b=yellow not__ bypass management // (confidentiality still binds)
- (x@l2) @l2 Do __@l2b=yellow not__ accept and check files later
- (v@l3) @l3 __@l3b* Ask why__, and weigh the refusal // __@l3c* heavily__ before accepting
--- @lt
# What if the __@ti2 predecessor__ limits its answer?
[left 38]
image gavel 1:1 w=480
[right]
big @p0 Unusual circumstances, like pending litigation
list plain
- @p1 Predecessor may limit replies // when __@p1b legal disputes__ exist
- @p2 Must explicitly __@p2b* state that its // response is limited__
- @p3 Successor weighs the __@p3b implications__ // before deciding to accept
--- @fk
# Decide how to respond to __@ti3 restricted answers__
fork
- @f1 Does management authorize // __@f1b full responses__? | @f1n No > __@f1c=yellow* Ask why & weigh heavily__
- @f2 Does predecessor give // an __@f2b unlimited reply__? | @f2n No > __@f2c Weigh the stated limit__
- @f3 (end) Evaluate answers and __@f3b* decide acceptance__
```

What if the required call hits a wall? Suppose management [ti1] limits the call: [l0] "Do not ask about the suspected fraud." [l1] Do [l1b] not bypass management and call anyway, because client confidentiality still binds the predecessor. [l2] And do [l2b] not accept the audit hoping to check workpapers later, since inquiries belong before acceptance. [l3] Instead, [l3b] ask why management restricted the call and weigh that refusal [l3c] heavily, often toward declining. [lt] Other times, [ti2] the predecessor limits its own reply. [p0] Under unusual circumstances like pending litigation or disciplinary action, [p1] [p1b] legal disputes can restrict what it shares. [p2] It must explicitly [p2b] state that its response is limited, [p3] so you can weigh the [p3b] implications before accepting. [fk] Put both [ti3] restricted answers on one decision path. [f1] Does management authorize [f1b] full responses? [f1n] If not, [f1c] ask why and weigh that red flag heavily. [f2] Does the predecessor give an [f2b] unlimited reply? [f2n] If not, [f2c] weigh the stated limit carefully. [f3] Only then do you [f3b] decide acceptance.

## Reviewing the prior workpapers (papers)

```screen
# After accepting: reviewing __@ti1* prior workpapers__
[left 38]
image predecessor-auditor-handover 1:1 w=480
[right]
big @w0 Optional, and usually after acceptance
list plain
- @w1 Ask management to __@w1b authorize__ // the workpaper review too
- @w2 Helps with __@w2b* opening balances__, // __@w2c* consistency__, and planning
--- @lt2
# Predecessor may request __@ti2* two letters__ first
[left 38]
image five-audit-letters 1:1 w=480
[right]
list numbers
- @c1 From the __@c1b client__: // __@c1c* consent and acknowledgment__ letter
- @c2 From the __@c2b successor__: // letter on __@c2c* how files will be used__
text @c3 Both conditions are __@c3b* ordinary and acceptable__
--- @ct
# The predecessor __@ti3* controls access__
[left 38]
image filing-cabinet 1:1 w=480
[right]
list plain
- @ct1 Decides __@ct1b which workpapers__ to share // and which may be __@ct1c copied__
- @ct2 Usually shares matters of // __@ct2b* continuing significance__
- @ct3 Balance sheet analyses: // __@ct3b inventory, fixed assets, contingencies__
--- @sr
# Your conclusions remain __@ti4* yours alone__
[left 38]
image report 1:1 w=480
[right]
list
- (v@s1) @s1 Review __@s1b* may reduce__ the extent // of your opening-balance tests
- (x@s2) @s2 Report may __@s2b=yellow* never refer__ to // predecessor's work as a basis
- (v@s3) @s3 Procedures and opinion remain // __@s3b* solely the successor's__
```

Suppose the inquiries go well and Bear Partners accepts Panda Logistics for Year 2. Now comes [ti1] reviewing prior workpapers. [w0] Unlike the mandatory call, this step is optional and normally happens after acceptance. [w1] Once again, ask management to [w1b] authorize the predecessor to open its files. [w2] Prior files efficiently help with [w2b] opening balances, [w2c] consistency of policies, and Year 2 planning. [lt2] Before granting access, the predecessor may request [ti2] two protective letters. [c1] From [c1b] the client, a [c1c] consent and acknowledgment letter. [c2] From [c2b] the successor, a letter on [c2c] how the files will be used. [c3] Exam trap: both requests are [c3b] ordinary and acceptable, never a scope limit. [ct] Remember who [ti3] controls access: the predecessor owns its files. [ct1] As a matter of judgment, it decides [ct1b] which files you inspect and which may be [ct1c] copied. [ct2] It ordinarily shares matters of [ct2b] continuing significance, [ct3] like analyses of [ct3b] inventory, fixed assets, and contingencies. [sr] Still, your conclusions remain [ti4] yours alone. [s1] What you learn [s1b] may reduce the extent of your opening-balance tests. [s2] Yet your report may [s2b] never refer to the predecessor's work as a basis for your opinion. [s3] Procedures and conclusions remain [s3b] solely the successor's responsibility.

## Testing opening balances (opening)

```screen
# Two __@ti1* AICPA__ goals in an initial audit
cards h=240
- @g1 ![two-auditors-two-years] __@g1b* Opening balances__ ;; Free of misstatements that // materially affect Year 2
- @g2 ![scale] __@g2b* Consistent policies__ ;; Applied consistently, or changes // properly accounted & disclosed
--- @br
# Why __@ti2 opening inventory__ drives Year 2 income
bridge h=440 $
- @b1 (start) Opening // inventory | ((@b1b=black 300,000))
- @b2 Year 2 // purchases | +1,200,000
- @b3 Closing // inventory | -400,000
- @b4 (total) Cost of // goods sold | ((@b4b 1,100,000))
text @b5 If __@b5b=yellow $300,000__ is wrong, Year 2 income is wrong by the same amount
--- @au
# When Year 1 __@ti3 was audited__
[left 38]
image pass-file 1:1 w=480
[right]
list
- (v@h1) @h1 Reviewing predecessor __@h1b* workpapers__ // is the most efficient source
- (v@h2) @h2 Supplement with __@h2b current-year tests__ // as needed
--- @un
# When Year 1 was __@ti3b not audited__
[left 38]
image receipts 1:1 w=480
[right]
big @u0 Year 1 was compiled, reviewed, or unaudited
list
- (v@u1) @u1 Test Year 2 __@u1b* collections__ // of opening receivables
- (v@u2) @u2 Test Year 2 __@u2b payments__ // and use of opening inventory
--- @cs
# Goal 2: checking __@ti3c* consistent policies__
[left 38]
image two-books 1:1 w=480
[right]
list plain
- @cs1 Verify Year 2 uses the // __@cs1b* same GAAP policies__ as Year 1
- @cs2 If a policy changed, check // __@cs2b proper accounting & disclosure__
- @cs3 Unjustified or improper change: // __@cs3b=yellow* qualified or adverse__
--- @no
# What is __@ti4=yellow* never enough__ on its own?
table Item offered for opening balances | Sufficient evidence?
- @n1 Predecessor's __@n1b audit report__ alone | __@n1c=yellow* No__ (conclusion, not evidence)
- @n2 Management's __@n2b written representations__ | __@n2c=yellow* No__ (supports, never replaces)
- @n3 Year 2 __@n3b ending confirmations__ alone | __@n3c=yellow* No__ (tests Dec 31, not Jan 1)
```

In any initial audit, [ti1] AICPA standards set two core goals. [g1] Confirm [g1b] opening balances hold no misstatements materially affecting Year 2, [g2] and verify accounting policies were applied [g2b] consistently, or properly disclosed. [br] A quick bridge shows why [ti2] opening inventory drives Year 2 income. [b1] Panda Logistics opens with [b1b] $300,000 of inventory. [b2] Add $1,200,000 of Year 2 purchases, [b3] subtract $400,000 of closing inventory, [b4] and cost of goods sold equals [b4b] $1,100,000. [b5] If [b5b] $300,000 is wrong, Year 2 income is wrong too. [au] How do you test opening balances? When Year 1 [ti3] was audited, [h1] reviewing predecessor [h1b] workpapers is far faster than reauditing every account, [h2] supplemented by [h2b] current-year tests where needed. [un] When Year 1 was [ti3b] not audited, [u0] say compiled, reviewed, or unaudited, no audit workpapers exist. [u1] Test Year 2 [u1b] collections of opening receivables [u2] and check Year 2 [u2b] payments and sales of opening inventory. [cs] Do not skip Goal 2: [ti3c] consistent policies. [cs1] Verify Panda Logistics applies the [cs1b] same GAAP policies as Year 1. [cs2] If a method changed, verify [cs2b] preferability, accounting, and disclosure. [cs3] An improper material change triggers a [cs3b] qualified or adverse opinion. [no] Finally, reject three items [ti4] never enough on their own. [n1] The predecessor's [n1b] audit report alone? [n1c] No, a conclusion, not audit evidence. [n2] Management's [n2b] written representations? [n2c] No, they support and never replace evidence. [n3] Year 2 [n3b] ending confirmations alone? [n3c] No, they test December 31, not January 1.

## When opening balances fail (reports)

```screen
# Missing evidence on __@ti1 opening inventory__
[left 38]
image watched-count 1:1 w=480
[right]
big @w1 We observed closing, not opening
list plain
- @w2 Closing count supports the // __@w2b* December 31 balance sheet__
- @w3 Missing opening $300,000 clouds // __@w3b=yellow cost of goods sold and income__
--- @sp0
# So you can __@ti1b* split the opinion__
[left 38]
image scope-limitation-locked-door 1:1 w=460
[right]
table Year 2 statement | Opinion
- @sp1 Ending __@sp1b balance sheet__ | __@sp1c* Unmodified__
- @sp2 __@sp2b Income & cash flows__ | __@sp2c=yellow* Qualified // or disclaimer__
--- @er
# Opening balance __@ti2=yellow misstated__ and unfixed
[left 38]
image adverse-vs-disclaimer-twin 1:1 w=480
[right]
big @er0 $300,000 Year 1 inventory overstatement
list
- (x@er1) @er1 Dumped into Year 2 // __@er1b=yellow cost of goods sold__
- (v@er2) @er2 Under __@er2b ASC 250__, adjust // __@er2c* opening retained earnings__
text @er3 Uncorrected material error: __@er3b=yellow* qualified or adverse__
--- @md
# What if Year 1 was __@ti3 modified__?
[left 38]
image farmland 1:1 w=480
[right]
big @md0 Predecessor qualified Year 1: // land carried $400,000 above cost
list plain
- @md1 Evaluate whether the departure // __@md1b still affects Year 2__
- @md2 If relevant and material, // __@md2b=yellow* modify Year 2 too__
--- @md3
# Carry forward __@ti3b only if still wrong__
table Panda Logistics Inc. land in Year 2 | Successor's Year 2 report
- @md4 Land __@md4b still__ at appraised value | __@md4c=yellow* Qualified__ (still material)
- @md5 Panda Logistics Inc. __@md5b restates__ to cost | __@md5c* Unmodified__ + emphasis-of-matter
--- @rv
# Found a __@ti4 Year 1 error__? Call a three-way meeting
[left 38]
image old-folder 1:1 w=480
[right]
list numbers
- @rv1 Ask management to __@rv1b* tell the predecessor__
- @rv2 Arrange a __@rv2b* three-way meeting__ // (management, predecessor, successor)
- @rv3 Refusal or unresolved? // Evaluate impact & consider __@rv3b=yellow withdrawing__
--- @sm
# Opening balances: __@ti5 all three report outcomes__
table Opening-balance finding | Effect on Year 2 report
- @sm1 Fully supported | __@sm1b* Unmodified__ (never cite predecessor work)
- @sm2 Insufficient evidence | __@sm2b=yellow* Qualified or disclaimer__ on operations // (__@sm2c* unmodified__ possible on balance sheet)
- @sm3 Material uncorrected error | __@sm3b=yellow* Qualified or adverse__ opinion
```

Now see how opening-balance problems affect your audit report. First, suppose we cannot verify [ti1] opening inventory. [w1] Bear Partners observed the closing count, not January 1. [w2] That count supports the [w2b] December 31 balance sheet, [w3] while the unsupported $300,000 clouds [w3b] cost of goods sold and income. [sp0] So you can [ti1b] split the opinion. [sp1] The ending [sp1b] balance sheet still gets an [sp1c] unmodified opinion, [sp2] while [sp2b] income and cash flows get a [sp2c] qualified opinion or a disclaimer. [er] Second, suppose opening inventory was [ti2] overstated by $300,000. [er0] Instead of restating, management [er1] dumps the fix into Year 2 [er1b] cost of goods sold. [er2] Under [er2b] ASC 250, a prior error must restate Year 1 or adjust [er2c] opening retained earnings. [er3] Leaving Year 2 income understated calls for a [er3b] qualified or adverse opinion. [md] Third, what if the predecessor [ti3] modified Year 1? [md0] Say Panda Logistics carried land $400,000 above cost. [md1] Evaluate whether that GAAP departure [md1b] still affects Year 2. [md2] If still relevant and material, [md2b] modify Year 2 too. [md3] Carry it forward [ti3b] only if still wrong. [md4] Land [md4b] still above cost: [md4c] qualified again. [md5] [md5b] Restated to cost: [md5c] unmodified, plus an emphasis-of-matter paragraph for the restatement. [rv] Finally, if you uncover a [ti4] Year 1 misstatement, [rv1] ask management to [rv1b] tell the predecessor [rv2] and arrange a [rv2b] three-way meeting of all three parties. [rv3] If management refuses or it stays unresolved, evaluate the impact and consider [rv3b] withdrawing. [sm] Lock in [ti5] all three outcomes: [sm1] fully supported gives [sm1b] unmodified; [sm2] missing evidence gives [sm2b] qualified or disclaimer on operations, with an [sm2c] unmodified balance sheet possible; [sm3] uncorrected misstatement gives [sm3b] qualified or adverse.

## Six rules for taking over an audit (recap)

```screen
# The auditor before you
recap
- @r1 :phone: Required call | Successor calls __@z1* before accepting__, with consent
- @r2 :clipboard-check: Six topics | Integrity, disagreements, __@z2* fraud, NOCLAR__, why
- @r3 :hand: Limited answer | Ask why and __@z3=yellow* weigh heavily__; never bypass
- @r4 :folder-open: Workpapers | Optional after acceptance; __@z4* predecessor controls__
- @r5 :shield: Sole opinion | May reduce tests; __@z5=yellow* never cite__ predecessor
- @r6 :scale: Opening balances | Missing: __@z6* split opinion__; error: __@z6b=yellow* qualified/adverse__
```

Let's lock in all six rules. [r1] The successor initiates predecessor inquiries [z1] before accepting, after getting client permission. [r2] Ask all six required topics, including [z2] fraud and NOCLAR, and document both inquiries and responses. [r3] If management limits the call, ask why and [z3] weigh it heavily; never bypass management. [r4] Reviewing prior workpapers is optional after acceptance, and the [z4] predecessor controls access and protective letters. [r5] A review can reduce your tests, yet you [z5] never cite the predecessor's work in your report. [r6] Missing opening evidence can [z6] split the opinion, while an uncorrected opening misstatement leads to [z6b] qualified or adverse.

## Where to go next (outro)

Taking over an audit starts with asking hard questions before you sign and ends with owning every opening balance once you do. [links] The full chapter is free on cpabear.com, with practice questions and a simulation. [next] Next up, what happens when a client signs up for an audit and later asks to downgrade it to a review or a compilation? [date] See you there.
