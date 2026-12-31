---
number: 11.8
title: Related parties // that nobody mentioned
subtitle: Where to look, and what to do after finding one
bear: calculator
voice: Rob
spoken: shine
strip: Hunt | Dominance | Respond | Report
links: Auditing Related Parties: the chapter, practice questions, and simulations
---

## The deals management leaves out (hook)

```screen
# The deals management __@ti1 does not list__
[left 38]
image related-party-hidden-string 1:1 w=480
[right]
big Undisclosed related parties
list plain
- @def Someone who can __@d1* influence the company__
- @asc Accounting Standards Codification // __@a1* Topic 850 (ASC 850)__: __@arm not arm's length__
- @risk Main risk: management __@r1=yellow* leaves one out__
--- @why
# Why asking management __@ti2=yellow is never enough__
cards h=195
- @s1 ![audit-team-brainstorm] __@s1b* Team discussion__ ;; Brainstorm how // fraud could hide
- @s2 ![boss] __@s2b* Ask management__ ;; List every party // and its controls
- @s3 ![magnifier] __@s3b* Stay alert__ ;; Keep watching // all audit long
--- @meet
# Meet __@ti3 Kodiak Properties Inc.__
[left 38]
image office 1:1 w=460
[right]
big Kodiak Properties Inc.
list plain
- @biz Manages __@b1 commercial offices__ in Year 2
- @non Private client under __@g1* AICPA GAAS__
- @rev Revenue: __@r2 $18 million__ // Materiality: __@m1 $300,000__
- @ceo CEO Nora Chen owns __@c1 65%__
```

An undisclosed related party is someone who can [def] [d1] influence an audit client, yet never appears on management's list. [asc] [a1] Accounting Standards Codification Topic 850, or ASC 850, requires disclosing material deals [arm] not at arm's length. [risk] The audit danger is simple: management knows its ties better than we do, and may [ti1] [r1] leave one out. [why] That is why inquiry alone [ti2] is never enough. [s1] We start with the [s1b] engagement team discussion on how related parties could hide fraud. [s2] Next, we [s2b] ask management for its list of related parties and approval controls. [s3] Then we [s3b] stay alert throughout the whole audit. [meet] We will follow [ti3] Kodiak Properties Inc., [biz] a private [b1] office manager in Year 2. [non] Bear and Partners audits it under American Institute of Certified Public Accountants Generally Accepted Auditing Standards, or [g1] AICPA GAAS. [rev] Revenue is [r2] $18 million, and materiality is [m1] $300,000. [ceo] CEO Nora Chen owns [c1] 65%, and her list names just one sister warehouse firm. [title] In this video, we will [hunt] hunt through seven records past management's list, [unusual] spot red flags in an unusual fee, [dominance] test for dominant influence, [respond] follow the five required steps after finding a hidden party, [opinion] handle arm's-length claims and the opinion, and [issuer] see what public company rules add.

## Seven places to hunt (hunt)

```screen
strip 1
# Look __@ti1 past management's list__
cards h=180
- @p1 ![board] __@p1b* Board minutes__ ;; Officer and // affiliate deals
- @p2 ![contract] __@p2b* Contracts__ ;; Loans, leases, // and guarantees
- @p3 ![five-audit-letters] __@p3b* Confirmations__ ;; Bank and // legal replies
- @p4 ![filing-cabinet] __@p4b* Prior files__ ;; Past audits and // predecessor
--- @more
# __@ti2 Three more records__ that expose ties
table tight Independent source | What it reveals
- @q1 __@q1b* Conflict questionnaires__ | Officers' outside interests
- @q2 __@q2b* Tax and ownership files__ | Affiliates and true owners
- @q3 __@q3b* SEC proxy filings (issuers)__ | Major owners and officers
--- @bank
# A bank confirmation __@ti3 breaks the silence__
[left 59]
doc Bank confirmation ;; First Valley Bank, Year 2
- @bk1 Checking account | $840,000
- @bk2 Term loan | $2,200,000
- @bk3 (hl@bk3b) Guarantee | __@bk3c* $900,000 (Cedar Crest LLC)__
[right]
image letter 1:1 w=360
text @miss Cedar Crest LLC is // __@ms2=yellow* not on the list__
--- @link
# State filings expose __@ti4=yellow the hidden tie__
[left 40]
image related-party-hidden-string 1:1 w=470
[right]
doc Ownership check ;; State and tax records
- @lk1 Company | __@lk1b Cedar Crest LLC__
- @lk2 Owner | __@lk2b* David Chen (CEO's spouse)__
- @lk3 Address | __@lk3b Same as Nora's trust__
```

Step one: hunt [ti1] past management's list. [p1] Read [p1b] board and committee minutes for officer or affiliate approvals. [p2] Read [p2b] contracts, loans, and guarantees for insider leases or personal debt guarantees. [p3] Check [p3b] bank and legal confirmations for pledged assets or guarantees. [p4] And review [p4b] prior-year audit files and talk to any predecessor auditor. [more] [ti2] Three more records expose hidden ties. [q1] [q1b] Conflict-of-interest questionnaires show officers' outside businesses. [q2] [q2b] Tax returns and ownership records trace affiliates and true owners. [q3] For public companies, [q3b] SEC proxy statements list beneficial owners and executive deals. [bank] At Kodiak Properties Inc., a bank confirmation [ti3] breaks the silence. [bk1] Cash and [bk2] the term loan agree. [bk3] At the bottom, [bk3b] First Valley Bank reports a [bk3c] $900,000 loan guarantee for Cedar Crest LLC. [miss] Cedar Crest is [ms2] missing from management's list. [link] State filings and tax records reveal [ti4] the hidden tie. [lk1] [lk1b] Cedar Crest LLC is [lk2] owned 100% by [lk2b] David Chen, Nora's spouse, [lk3] sharing [lk3b] the exact address of Nora's personal trust.

## Warning signs in an unusual deal (unusual)

```screen
# Then we spot __@ti1 a December 28 fee__
[left 58]
doc Advisory contract ;; Kodiak Properties Inc.
- @u1 Date | __@u1b December 28, Year 2__
- @u2 Payee | __@u2b Cedar Crest LLC__
- @u3 Fee billed | __@u3b* $480,000__
- @u4 Signed by | __@u4b=yellow Nora Chen alone__
[right]
image magnifier 1:1 w=370
text @sut A __@sut2* significant unusual // transaction__
--- @bal
# Most was paid fast, __@ti5 with $120,000 left__
stack max=480000 Advisory fee billed by Cedar Crest LLC
- @ba1 gray 360000 $360,000 ;; Paid before year-end
- @ba2 green 120000 __@ba2b* $120,000__ ;; Still owed Dec 31
text @ba3 Both the fee and year-end balance // must be __@ba3b* tested and disclosed__
--- @mkt
# __@ti2=yellow Twice the going rate__, no clear purpose
stack max=480000 Advisory fee versus market quotes
- @mk1 gray 240000 $240,000 ;; Typical market rate
- @mk2 green 240000 __@mk2b $240,000__ ;; Unexplained excess
eq @mk3 $480,000 | @mk4 ÷ $240,000 | @mk5 = [g:**2× market**]
text @pur Always evaluate the __@pur2* business purpose__
--- @flags
# __@ti3 Four classic red flags__ to watch for
table tight Red flag | Example
- @f1 __@f1b* Unusual timing or size__ | Big deal in the last week
- @f2 __@f2b* Off-market terms__ | No-interest loan or 2× price
- @f3 __@f3b* Little substance__ | Newly formed shell company
- @f4 __@f4b* Shared details__ | Same address or officer
--- @who
# Importance alone __@ti4=yellow is not a related party__
cards h=190
- @nr1 ![supermarket] __@nr1b 40% customer__ ;; Ordinary terms // __@nr1c=yellow* Concentration__
- @nr2 ![bank] __@nr2b Major lender__ ;; Market-rate loan // __@nr2c=yellow* Not related__
- @nr3 ![shares] __@nr3b 8% investor__ ;; No board seat // __@nr3c=yellow* Not related__
--- @rl
# Who counts under __@ti6 ASC 850__?
cards h=190
- @rl1 ![shareholders] __@rl1b* Principal owners__ ;; Over 10% of // voting stock
- @rl2 ![family] __@rl2b* Officers & family__ ;; Management and // immediate family
- @rl3 ![office] __@rl3b* Affiliates__ ;; Investees and // controlled firms
```

We immediately search disbursements for Cedar Crest and spot [ti1] a [u1] [u1b] December 28, Year 2 advisory contract [u2] with [u2b] Cedar Crest LLC. [u3] The fee is [u3b] $480,000, [u4] and Nora signed it [u4b] alone with no board vote. [sut] That is a [sut2] significant unusual transaction: outside normal operations in timing, size, and terms. [bal] [ba1] Kodiak Properties Inc. already wired $360,000 before December 31, [ba2] leaving [ba2b] $120,000 unpaid at year-end, [ti5] so [ba3] both numbers must be [ba3b] tested and disclosed. [mkt] Market quotes for similar advisory work run [mk1] $240,000. [mk2] Cedar Crest billed an extra [mk2b] $240,000: [mk3] $480,000 [mk4] divided by $240,000 [mk5] equals [ti2] twice the going rate. [pur] Whenever a deal looks strange, evaluate its [pur2] business purpose, because weak rationale often hides a related party or fraud. [flags] Remember [ti3] four exam red flags. [f1] [f1b] Unusual timing or size, like a last-week deal. [f2] [f2b] Off-market terms, like zero-interest officer loans or double pricing. [f3] [f3b] Entities with little economic substance. [f4] And [f4b] shared addresses, owners, or officers. [who] Do not fall for the classic trap: [ti4] importance alone never makes a party related. [nr1] A [nr1b] 40% customer on normal terms is a [nr1c] concentration, not a related party. [nr2] A [nr2b] major bank at market rates is [nr2c] not related, [nr3] and an [nr3b] 8% investor with no board seat is [nr3c] not related either. [rl] Under [ti6] ASC 850, related ties require influence: [rl1] [rl1b] principal owners holding over 10% of voting stock, [rl2] [rl2b] management and their immediate families, [rl3] plus [rl3b] affiliates, equity investees, and firms they control.

## Dominant influence and fraud risk (dominance)

```screen
strip 2
# __@ti1* Behavior__, not ownership, shows dominance
[left 38]
image boss 1:1 w=470
[right]
big Dominant influence
list plain
- @own Nora owns __@ow2 65%__ of // Kodiak Properties Inc.
- @not Ownership alone makes her // a __@nt2 principal owner__
- @beh Dominance shows in __@bh2* how // decisions get made__
--- @signs
# __@ti2 Four signs__ of dominant influence
list numbers
- @d1 __@d1b* Vetoes decisions__ ;; Overrules officers or board
- @d2 __@d2b* Final approval__ ;; Big deals go to them last
- @d3 __@d3b* No board debate__ ;; Proposals pass unchallenged
- @d4 __@d4b* Skips review__ ;; Family deals avoid checks
--- @check
# Testing Nora Chen at __@ti3 Kodiak Properties Inc.__
fork
- @c1 Did she __@c1b veto__ a CFO refinancing? ;; Yes, in June | @c1+0.5 No > Normal governance
- @c2 Did the board pass it with __@c2b no debate__? ;; Five-minute sign-off | @c2+0.5 No > Controls operate
- @c3 (end) __@c3b* Fraud risk factor__ under AICPA GAAS
--- @mean
# Dominant influence is __@ti4=yellow not guilt__, it is risk
buckets h=190
- @ho ![board] Not wrongdoing alone
  - @ho1 Many owner-run firms // are __@ho1b run honestly__
  - @ho2 Independent audit committee // is a __@ho2b check, not dominance__
- @rs ![open-gate] Weakens controls
  - @rs1 Weigh in assessing // __@rs1b* fraud risk__ under GAAS
  - @rs2 Test __@rs2b* deals they started__ // and read minutes closely
```

Step two: dominant influence. [own] Nora owns [ow2] 65% of Kodiak Properties Inc. [not] Watch the trap: ownership alone makes her a [nt2] principal owner, not automatically dominant. [beh] [ti1] [bh2] Behavior in how decisions get made proves dominance. [signs] Look for [ti2] four behavioral signs. [d1] First, [d1b] vetoing major management or board decisions. [d2] Second, routing major deals to them for [d2b] final approval. [d3] Third, [d3b] little or no board debate over their proposals. [d4] Fourth, family deals that [d4b] skip independent review. [check] Apply those checks at [ti3] Kodiak Properties Inc. [c1] Did Nora [c1b] veto a CFO-backed refinancing? Yes. [c2] Did the board pass Cedar Crest with [c2b] no debate or independent review? Yes. [c3] Under AICPA GAAS, dominant influence is a [c3b] fraud risk factor we weigh when assessing fraud risk. [mean] Still, dominance is [ti4] not guilt by itself. [ho] [ho1] Many owner-run firms are [ho1b] completely honest, [ho2] and independent audit committee directors act as a [ho2b] check, not a sign of dominance. [rs] Dominance simply weakens controls, [rs1] so we factor it into [rs1b] fraud risk under GAAS, [rs2] test [rs2b] deals the dominant party initiated in more detail, and scrutinize board minutes.

## After finding a hidden party (respond)

```screen
strip 3
# Finding a hidden party triggers __@ti1 five steps__
svg h=350
<trail y="150" stops="e1 140, e2 450, e3 760, e4 1070, e5 1380" />
<g data-at="e1"><icon name="users" x="140" y="64" size="48" /><text x="140" y="216" text-anchor="middle" hl="e1b">Tell team</text><text x="140" y="264" text-anchor="middle" class="ax">Promptly</text></g>
<g data-at="e2"><icon name="files" x="450" y="64" size="48" /><text x="450" y="216" text-anchor="middle" hl="e2b">Get all deals</text><text x="450" y="264" text-anchor="middle" class="ax">Every one</text></g>
<g data-at="e3"><icon name="shield-alert" x="760" y="64" size="48" /><text x="760" y="216" text-anchor="middle" hl="e3b">Why missed?</text><text x="760" y="264" text-anchor="middle" class="ax">Control gap</text></g>
<g data-at="e4"><icon name="clipboard-check" x="1070" y="64" size="48" /><text x="1070" y="216" text-anchor="middle" hl="e4b*">Test deals</text><text x="1070" y="264" text-anchor="middle" class="ax">Substantively</text></g>
<g data-at="e5"><icon name="search" x="1380" y="64" size="48" /><text x="1380" y="216" text-anchor="middle" hl="e5b*">More hidden?</text><text x="1380" y="264" text-anchor="middle" class="ax">Reconsider</text></g>
--- @sub
# Substantive tests on __@ti2 agreements and notes__
cards h=190
- @t1 ![contract] __@t1b* Agreements__ ;; Business purpose, // approval, matching terms
- @t2 ![notes] __@t2b* Accounting & notes__ ;; Complete amounts // and year-end balances
--- @ext
# Confirm externally and check __@ti5 ability to pay__
cards h=190
- @t3 ![five-audit-letters] __@t3b* External confirmations__ ;; Confirm terms with // banks or guarantors
- @t4 ![safe] __@t4b* Ability to pay__ ;; Inspect financials // when party owes client
--- @intent
# What if the omission was __@ti3=yellow intentional__?
[left 38]
image audit-team-brainstorm 1:1 w=470
[right]
list numbers
- @in1 Evaluate the risk of __@in1b=yellow* fraud__
- @in2 Reassess __@in2b* every other // representation__ management gave
- @in3 Do __@in3b=yellow* not withdraw or qualify__ // before investigating
--- @rep
# Put management's word __@ti4 in writing__
[left 57]
doc Written representations ;; Management confirms
- @rp1 Identity of __@rp1b* all related parties__ known
- @rp2 All relationships and __@rp2b transactions__
- @rp3 Proper accounting and __@rp3b disclosure__
[right]
image signs-report 1:1 w=390
text @no Never includes a claim // that terms were __@no2=yellow* arm's length__
```

Step three: uncovering a related party management hid triggers [ti1] five mandatory steps. [e1] First, [e1b] tell the engagement team promptly so nobody overlooks the same name elsewhere. [e2] Second, ask management to [e2b] identify every deal with Cedar Crest, not just the loan guarantee. [e3] Third, ask [e3b] why controls failed to identify the party. [e4] Fourth, [e4b] perform substantive tests on every deal. [e5] Fifth, [e5b] reconsider whether other undisclosed parties exist. [sub] Start substantive testing on [ti2] agreements and notes. [t1] Read the [t1b] contracts for business purpose, authorization, and matching terms. [t2] Check [t2b] accounting and note disclosures for completeness. [ext] When internal records are not enough, look outside and check [ti5] ability to pay. [t3] Send [t3b] confirmations to banks, guarantors, or counterparties. [t4] And for any large balance owed by a related party, inspect its financial statements to check [t4b] ability to pay. [intent] What if Nora hid Cedar Crest [ti3] on purpose? [in1] Intentional omission raises serious [in1b] fraud implications. [in2] We reassess the reliability of [in2b] all other management representations. [in3] Watch the trap: do [in3b] not withdraw or qualify prematurely before investigating the facts. [rep] At completion, management puts its word [ti4] in the representation letter, [rp1] confirming it disclosed [rp1b] every known related party, [rp2] all [rp2b] relationships and deals, [rp3] and proper accounting and [rp3b] disclosure. [no] That letter never claims terms were [no2] arm's length, because arm's-length terms take evidence, not management's promise.

## Arm's-length claims and the opinion (opinion)

```screen
strip 4
# Note 12 covers __@ti1 the required facts__
[left 59]
doc Draft Note 12 ;; Kodiak Properties Inc.
- @n1 Relationship | __@n1b Owned by CEO's spouse__
- @n2 Deals | __@n2b $480,000 fee; $900,000 loan__
- @n3 Owed Dec 31 | __@n3b* $120,000__
[right]
image notes 1:1 w=360
text @n4 Under __@n4b ASC 850__, all four // facts must appear
--- @arm
# Then Note 12 adds __@ti5=yellow one forbidden line__
[left 55]
doc Extra line ;; Draft Note 12
- @a1 ~~@cut Terms equivalent to arm's length~~
[right]
big @a2 __@a2b* Arm's-length claim__
list plain
- @a3 Allowed under __@a3b ASC 850__ // only if __@a3c* substantiated__
- @a4 Paying 2× market rate // __@a4b=yellow* cannot be proven__
--- @dep
# Unsupported claim versus __@ti2 missing records__
buckets h=185
- @ga ![notes] Unsupported arm's-length claim
  - @ga1 Breaks GAAP: // __@ga1b=yellow* misstatement__
  - @ga2 __@ga2b* Qualified or adverse__
  - @ga3 Emphasis paragraph // __@ga3b=yellow* cannot cure__ it
- @sc ![scope-limitation-locked-door] Refuses contracts
  - @sc1 Missing evidence: // __@sc1b=yellow* scope limitation__
  - @sc2 __@sc2b* Qualified or disclaimer__
  - @sc3 Tell governance, weigh // __@sc3b integrity__
--- @st
# Two questions decide __@ti3 the audit opinion__
stairs
- @st1 Do we have enough // __@st1b evidence__? | @st1+0.5 No > Qualified, or disclaimer
- @st2 Are accounting and // __@st2b ASC 850 notes right__? | @st2+0.5 No > Qualified, or adverse
- @st3 (end) __@st3b* Unmodified__ // opinion
--- @em
# What if huge deals are __@ti6 properly disclosed__?
[left 38]
image report 1:1 w=450
[right]
list
- (v@em1) @em1 The opinion stays __@em1b* unmodified__, // however large the transactions
- (v@em2) @em2 Optional __@em2b* emphasis-of-matter__ // paragraph pointing to the note
--- @edge
# Watch the __@ti4 two disclosure edges__
table tight Situation | Note under ASC 850?
- @ed1 Consolidated sale eliminated | @ed1b __@ed1c=yellow* No__
- @ed2 Ordinary officer salaries | @ed2b __@ed2c=yellow* No__
- @ed3 Common control, __@ed3b zero deals__ | @ed3c __@ed3d* Yes__
text @ed4 Disclose __@ed4b* control__ if it could significantly alter results
```

Step four: reporting. Nora drafts Note 12 with [ti1] the required facts: [n1] [n1b] the spousal tie, [n2] [n2b] the $480,000 fee and $900,000 loan guarantee, [n3] and the [n3b] $120,000 owed at year-end. [n4] Under [n4b] ASC 850, those four facts belong in the note. [arm] Then Nora adds [ti5] one extra line [a1] claiming [cut] terms equivalent to arm's length. [a2] That is an [a2b] arm's-length claim. [a3] [a3b] ASC 850 permits it only when management can [a3c] substantiate it. [a4] Paying double the market rate [a4b] cannot be proven, so the line must come out. [dep] Watch how management's refusal changes the opinion. [ga] Leaving an unsupported arm's-length claim in Note 12 breaks GAAP, creating [ga1] a [ga1b] misstatement, not a scope limitation. [ga2] Issue a [ga2b] qualified or adverse opinion, [ga3] because an emphasis-of-matter paragraph [ga3b] cannot fix a misstated note. [sc] By contrast, refusing contracts gives [ti2] missing records: [sc1] a [sc1b] scope limitation. [sc2] Issue a [sc2b] qualified opinion or disclaimer, [sc3] tell governance, and weigh management's [sc3b] integrity and possible withdrawal. [st] Put [ti3] both questions together. [st1] Enough [st1b] evidence? If not, qualified or disclaimer. [st2] Accounting and [st2b] ASC 850 notes right? If not, qualified or adverse. [st3] Pass both for an [st3b] unmodified opinion. [em] And if huge related party deals are [ti6] properly disclosed? [em1] The opinion stays [em1b] unmodified, [em2] and we may add an optional [em2b] emphasis-of-matter paragraph pointing readers to the note. [edge] Finally, know [ti4] two ASC 850 edges. [ed1] Consolidated sales eliminated in consolidation get [ed1b] [ed1c] no note. [ed2] Ordinary officer salaries get [ed2b] [ed2c] no note either. [ed3] Yet two companies under common control with [ed3b] zero deals still get [ed3c] [ed3d] a yes: [ed4] disclose the [ed4b] control relationship if it could significantly alter results.

## What PCAOB adds for issuers (issuer)

```screen
strip off
# Switch to an issuer: __@ti1 Polar Logistics Inc.__
[left 38]
image ticker 1:1 w=460
[right]
big Public Company Accounting // Oversight Board (PCAOB)
list plain
- @pc1 Applies to __@pc1b public issuers__
- @pc2 Understand __@pc2b* executive officers' // financial relationships__
- @pc3 Share __@pc3b* our evaluation__ // with the audit committee
--- @exec
# Understand incentives, __@ti2=yellow not pay fairness__
buckets h=190
- @ex1 ![audit] What the PCAOB requires
  - @ex1a Read __@ex1b* employment contracts__ // and the proxy statement
  - @ex1c Spot __@ex1d* earnings bonuses__, // loans, and special perks
- @ex2 ![gavel] What it does NOT require
  - @ex2a Do __@ex2b=yellow* not judge__ if pay // is reasonable
  - @ex2c Do __@ex2d=yellow* not audit__ personal // tax returns of officers
--- @ac
# What goes to __@ti3 the audit committee__
[left 57]
doc PCAOB committee report ;; Polar Logistics Inc.
- @ac1 Our __@ac1b* evaluation__ of identification, // accounting, and disclosure
- @ac2 Any __@ac2b* undisclosed parties__ found
- @ac3 __@ac3b* Significant unusual transactions__
[right]
image board 1:1 w=390
text @ac4 Not a deal list, and // __@ac4b=yellow* no arm's-length opinion__
```

Now switch to a public company, [ti1] Polar Logistics Inc., under [pc1] Public Company Accounting Oversight Board, or PCAOB, standards for [pc1b] public issuers. [pc2] First, we must understand [pc2b] executive officers' financial relationships. [pc3] Second, we report [pc3b] our evaluation to the audit committee. [exec] On executive pay, [ti2] understand incentives, not fairness. [ex1] [ex1a] Read [ex1b] employment contracts and the proxy statement [ex1c] to spot [ex1d] earnings-based bonuses, officer loans, or special perks that create pressure to misstate earnings. [ex2] [ex2a] We do [ex2b] not judge whether pay is reasonable, [ex2c] and we do [ex2d] not audit personal taxes. [ac] Finally, know what goes to [ti3] the audit committee. [ac1] Even with clean disclosures, PCAOB standards require our [ac1b] evaluation of how Polar Logistics Inc. identified, accounted for, and disclosed related parties, [ac2] plus any [ac2b] undisclosed parties found [ac3] and [ac3b] significant unusual transactions. [ac4] We do not list every deal, and we give [ac4b] no arm's-length opinion.

## The whole playbook on one screen (recap)

```screen
# Hunt, test dominance, respond, and protect the opinion
recap
- @r1 :search: Beyond inquiry | __@z1* Minutes, contracts, confirmations, tax files__
- @r2 :triangle-alert: Unusual deals | Check __@z2* business purpose__ on odd terms
- @r3 :crown: Dominance | Shown by __@z3* behavior__; weigh __@z4* fraud risk__
- @r4 :clipboard-check: Found hidden | Tell team, __@z5* get all deals__, test, check more
- @r5 :file-warning: Arm's length | Unsupported claim: __@z6* GAAP departure__
- @r6 :landmark: PCAOB issuers | __@z7* Executive ties__ and __@z8* committee evaluation__
```

Here is the playbook. [r1] Look past management's list into [z1] minutes, contracts, confirmations, and tax files. [r2] Question the [z2] business purpose of unusual or off-market deals. [r3] Dominant influence shows in [z3] behavior, raising [z4] fraud risk. [r4] Finding a hidden party means telling the team, [z5] getting all deals, asking why controls failed, testing substantively, and checking for others. [r5] An unsupported arm's-length claim is a [z6] GAAP departure, leading to a qualified or adverse opinion. [r6] And for public issuers under PCAOB rules, understand [z7] executive financial relationships and share your [z8] evaluation with the audit committee.

## Where to go next (outro)

Never trust a related party list from only one desk. [links] The full chapter is free on cpabear.com, along with practice questions and simulations. [next] In the next video, we audit payroll, from the hiring file to the year-end accrual, and hunt for ghosts on the payroll register. [date] See you there.
