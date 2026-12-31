---
number: 6.19
title: Spreadsheets, the cloud, // AI, and cyberattacks
subtitle: What each adds to the risk, and what an auditor asks
bear: fishing
voice: Rob
spoken: shine
strip: Spreadsheets | Cloud | AI | Cyberattacks
links: Information Technology Controls: the chapter, practice questions, and simulations
---

## Four risks outside the core ledger (hook)

```screen
# Accounting no longer lives inside __@ti1 one locked box__
[left 38]
image laptops 1:1 w=490
[right]
big @er Beyond the core ERP
list plain
- @sp __@sp2* Spreadsheets__ hold key estimates
- @cl __@cl2* The cloud__ runs core billing
- @aia __@aia2* AI models__ code routine bills
- @cy __@cy2* Cyberattacks__ threaten networks
--- @ask
# For every new tool, ask __@ti2 three questions__
cards h=200
- @q1 ![exhibits] __@q1b* Role__ ;; What it does // in reporting
- @q2 ![siem-log-radar] __@q2b* Risk__ ;; What could // go wrong
- @q3 ![zero-trust-keycard] __@q3b* Control__ ;; What stops // or finds it
--- @who
# Meet __@ti3 Kodiak Cloud Inc.__ in Year 2
[left 38]
image cloud-desk 1:1 w=480
[right]
big Bear Partners LLP audits Kodiak Cloud Inc.
list plain
- @w1 Credit loss reserve in // a __@w1b shared spreadsheet__
- @w2 Billing on a __@w2b SaaS__ cloud app
- @w3 Invoices coded by // __@w3b an AI tool__
- @w4 A November __@w4b=yellow ransomware attack__
```

Modern accounting rarely stays inside [ti1] one locked box. [er] Even with a strong enterprise resource planning, or ERP, system, critical accounting spills outside it. [sp] [sp2] Spreadsheets hold key estimates. [cl] [cl2] The cloud runs core billing. [aia] [aia2] Artificial intelligence, or AI, codes routine bills. [cy] And [cy2] cyberattacks threaten networks. [ask] None of those changes the auditor's basic job. For every new tool, we ask [ti2] three questions: [q1] its [q1b] role in financial reporting, [q2] the [q2b] risk of what could go wrong, [q3] and the [q3b] controls that stop or catch it. [who] We will answer all three at [ti3] Kodiak Cloud Inc. in Year 2, where Bear Partners LLP faces all four risks at once: [w1] a credit loss reserve in a [w1b] shared spreadsheet, [w2] billing on a [w2b] {SaaS|sass} cloud app, [w3] invoices coded by [w3b] an AI tool, [w4] and a November [w4b] ransomware attack. [title] In this video, we inspect [euc formula] spreadsheets and end-user tools, [cloud] cloud responsibility lines, [ai] AI retraining risk, [cyber] ransomware and outage completeness, [audit] and how all four shape our audit approach.

## Spreadsheets and end-user computing (euc)

```screen
strip 1
strip done 1 @eu0 EUC
# Spreadsheets sit outside __@ti1 formal IT controls__
[left 38]
image calculator-tape 1:1 w=490
[right]
big @eu0 End-user computing (EUC)
list plain
- @eu1 Spreadsheets, small databases, // and scripts built by __@eu1b business users__
- @eu2 Used for high-judgment figures: // __@eu2b* reserves, allocations, fair values__
- @eu3 Usually outside IT's // __@eu3b=yellow* access and change controls__
--- @rsk
# Three risks in __@ti2 open spreadsheets__
table What goes wrong | Why auditors care
- @r1 __@r1b Formula changed__ without review | Wrong numbers look clean on screen
- @r2 Open access on __@r2b a shared drive__ | Anyone can overwrite logic or inputs
- @r3 __@r3b Several versions__ in circulation | Close entry pulls from an old copy
--- @rsk2
# Two more risks: __@ti3 untested logic, no trail__
[left 38]
image exhibits 1:1 w=470
[right]
list
- (x@r4) @r4 __@r4b Logic never tested__ ;; Hidden bugs repeat every quarter
- (x@r5) @r5 __@r5b=yellow* No change log__ ;; Unlike an ERP, nobody knows who edited what
```

First, spreadsheets. [eu0] Auditors group spreadsheets, small databases, and user scripts under [eu1] end-user computing, or {EUC|E U C}, because [eu1b] business users build and maintain them outside IT. [eu2] They show up right where judgment matters most: [eu2b] reserves, allocations, and fair values. [eu3] Yet they usually sit outside [ti1] [eu3b] formal IT access and change controls. [rsk] That puts familiar risks inside [ti2] open spreadsheets. [r1] Someone can change a [r1b] formula without review. [r2] A file on [r2b] an open shared drive lets anyone edit inputs or logic. [r3] Staff email copies around, leaving [r3b] several versions in circulation. [rsk2] Two more problems make errors stick: [ti3] [r4] complex formulas run with [r4b] logic nobody ever tested, [r5] and unlike a formal ERP system, there is [r5b] no change log showing who edited what or when.

## One broken formula at Kodiak Cloud Inc. (formula)

```screen
# Row 5 was added, and __@ti1=yellow the sum stopped at row 4__
[left 52]
svg h=540 w=760
<path class="gr" d="M86 58H740M86 128H740M86 198H740M86 268H740M86 338H740M86 408H740M86 478H740M86 58V478M456 58V478M740 58V478" />
<text class="ax" x="271" y="38" text-anchor="middle">A</text><text class="ax" x="598" y="38" text-anchor="middle">B</text>
<text class="ax" x="48" y="106" text-anchor="middle">1</text><text class="ax" x="48" y="176" text-anchor="middle">2</text><text class="ax" x="48" y="246" text-anchor="middle">3</text><text class="ax" x="48" y="316" text-anchor="middle">4</text><text class="ax" x="48" y="386" text-anchor="middle">5</text><text class="ax" x="48" y="456" text-anchor="middle">6</text>
<text x="110" y="106" font-weight="500">Customer</text><text x="716" y="106" text-anchor="end" font-weight="500">Expected loss</text>
<g data-at="s1"><text x="110" y="176">Account 1</text><text x="716" y="176" text-anchor="end">$30,000</text><text x="110" y="246">Account 2</text><text x="716" y="246" text-anchor="end">10,000</text><text x="110" y="316">Account 3</text><text x="716" y="316" text-anchor="end">20,000</text></g>
<g data-at="s2"><text x="110" y="386" hl="s2b=yellow*">Account 4</text><text x="716" y="386" text-anchor="end" ring="s2c=black">$25,000</text></g>
<g data-at="s3"><text x="110" y="456" font-weight="500">Total</text><text x="716" y="456" text-anchor="end" font-weight="500" hl="s3b=yellow">$60,000</text></g>
<text data-at="s4" class="ax" x="86" y="528" hl="s4b=yellow*">Cell B6: =SUM(B2:B4)</text>
[right]
list plain
- @s1b Data exported from // the __@s1c ERP__
- @s5 Formula stops at // __@s5b row 4__
- @s6 True total: __@s6b $85,000__
- @s7 Reserve is __@s7b=yellow* $25,000 too low__
--- @gap
# One skipped row cuts the reserve by __@ti4=yellow $25,000__
stack max=85000 Kodiak Cloud Inc., credit loss reserve
- @g1 gray 60000 $60,000 ;; In the spreadsheet total
- @g2 green 25000 __@g2b=yellow* $25,000__ ;; Left out of SUM(B2:B4)
text @g3 Anyone reading only the total // __@g3b=yellow never notices__
--- @ect
# Four controls bring __@ti2 IT discipline__ to EUC
[left 38]
image checklist 1:1 w=480
[right]
list numbers
- @c1 __@c1b* Restrict access__ to the folder
- @c2 __@c2b* Lock and protect__ formula cells
- @c3 __@c3b* Second-person review__ of formula edits
- @c4 Reconcile ERP exports for // __@c4b* completeness__
--- @trap
# What does __@ti3=yellow NOT__ fix EUC risk?
buckets h=210
- @t1 ![locked-files] Weak substitutes
  - @t1a Saving monthly copies // in a backup folder
  - @t1b Preparer rechecking // __@t1c=yellow* her own formulas__
- @t2 ![audit] Auditor's response
  - @t2a Treat as higher risk; // validate ERP export
  - @t2b __@t2c* Recalculate independently__
```

Watch how one tiny edit breaks an estimate at Kodiak Cloud Inc. [s1] An accountant [s1b] exports overdue accounts from the [s1c] ERP into a shared sheet: $30,000, $10,000, and $20,000. [s2] In December, she adds [s2b] Account 4 in row 5 for [s2c] $25,000. [s3] Look at cell B6: the total prints [s3b] $60,000. [s4] The formula says [s4b] {SUM|sum} of B2 through B4. [s5] [ti1] It stopped at [s5b] row 4, leaving the true total of [s6] [s6b] $85,000 short by [s7] [s7b] $25,000. [gap] Look at that bar: [g1] $60,000 makes the total, [g2] and [ti4] [g2b] $25,000 disappears outside the formula. [g3] Anyone checking only the bottom line [g3b] never notices. [ect] Four controls bring [ti2] IT discipline to {EUC|E U C}: [c1] [c1b] restrict folder access, [c2] [c2b] lock and protect formula cells, [c3] require an independent [c3b] second-person review of every formula change, [c4] and reconcile exported ERP data for [c4b] completeness. [trap] Watch the exam traps that [ti3] do not fix {EUC|E U C} risk. [t1] [t1a] Saving monthly copies preserves old files without blocking bad edits. [t1b] And a preparer rechecking [t1c] her own formulas is never independent. [t2] Without real {EUC|E U C} controls, [t2a] we treat the sheet as higher risk, validate the ERP export, [t2b] and [t2c] recalculate independently.

## Cloud computing: IaaS, PaaS, and SaaS (cloud)

```screen
strip 2
strip done 2 @cl0 Cloud
# Moving to the cloud shifts __@ti1 some controls, never all__
[left 38]
image cloud-shared-layers 16:9 w=540
[right]
big @cl0 Three cloud models
list plain
- @cl1 Provider owns and runs // part of the __@cl1b IT stack__
- @cl2 The model sets where // __@cl2b* the boundary sits__
- @cl3 Kodiak Cloud Inc. keeps // __@cl3b* key ITGCs__ in every model
small @cl3 ITGCs: IT general controls
--- @mod
# IaaS and PaaS: Kodiak Cloud Inc. still runs __@ti2 its own apps__
table Model | Provider manages | Kodiak Cloud Inc. manages
- @m1 __@m1b IaaS__ ;; Infrastructure | __@m1c Data centers, servers,__ // storage, and networks | Operating systems, databases, // apps, user access, and data
- @m2 __@m2b PaaS__ ;; Platform | Infrastructure plus // __@m2c operating systems__ | Apps it builds or installs, // user access, and data
--- @mod2
# SaaS: the provider runs the app, __@ti6 not everything__
table Model | Provider manages | Kodiak Cloud Inc. manages
- @m3 __@m3b* SaaS__ ;; Software | Infrastructure, platform, // and the application | __@m3c* User access, settings,__ // and its own data
text @m3d Even in SaaS, the customer __@m3e* never hands off__ user access or settings
--- @prv
# What the provider's __@ti4 SOC 1 report__ covers
[left 38]
image data-center 1:1 w=480
[right]
big @p1 SaaS billing provider
list plain
- @p1a __@p1e Physical security__ // at its data centers
- @p1b Database __@p1f backups__ // and recovery tests
- @p1c Changes to the // __@p1d* application code__
small @p1 SOC: System and Organization Controls
--- @usr
# What Kodiak Cloud Inc. __@ti3 still controls__ under SaaS
[left 38]
image zero-trust-keycard 1:1 w=480
[right]
big @u1 Tested at Kodiak Cloud Inc.
list numbers
- @u1a __@u1b* User access__ ;; Approve, change, and remove logins
- @u1c __@u1d* Configuration__ ;; Billing rules and approval limits
- @u1e __@u1f* Its own data__ ;; Inputs entered and reports used
--- @pkg
# Packaged vs. custom software shifts __@ti5 our IT focus__
buckets h=210
- @k1 ![cloud-desk] Packaged or SaaS app
  - @k1a Client cannot change // the source code
  - @k1b Focus on __@k1c* access__ // and __@k1d* configuration__
- @k2 ![software-code-sprint] Custom or modified app
  - @k2a Client programmers edit // the code directly
  - @k2b Focus heavily on // __@k2c* program change controls__
```

Next, the cloud. [cl0] In a cloud arrangement, an outside provider owns and runs [cl1] part of the [cl1b] IT stack. [cl2] Which model the company picks sets [cl2b] where the boundary sits. [cl3] Here is the exam rule: moving to the cloud shifts [ti1] some IT general controls, or {ITGCs|I T G Cs}, to the provider, never all of them, so Kodiak Cloud Inc. keeps [cl3b] key controls in every model. [mod] First look at the two models where Kodiak runs [ti2] its own apps. [m1] Under [m1b] {IaaS|I A A S}, Infrastructure as a Service, the provider manages [m1c] data centers, servers, storage, and networks, while Kodiak runs operating systems, databases, apps, user access, and data. [m2] Under [m2b] {PaaS|pass}, Platform as a Service, the provider adds [m2c] operating systems, while Kodiak manages its apps, access, and data. [mod2] Now compare [m3] [m3b] {SaaS|sass}, Software as a Service: the provider runs the application itself, [ti6] not everything, because Kodiak still manages [m3c] user access, settings, and its own data. [m3d] Even in SaaS, the customer [m3e] never hands off access or settings. [prv] For Kodiak's SaaS billing app, [p1] we look to the provider's [ti4] SOC 1, or System and Organization Controls, report for [p1a] [p1e] physical security, [p1b] database [p1f] backups, [p1c] and changes to [p1d] application code. [usr] But [u1] Kodiak keeps [ti3] three jobs we test at Kodiak itself: [u1a] [u1b] user access, [u1c] [u1d] configuration settings like billing rules and approval limits, [u1e] and [u1f] its own data and reports. [pkg] The same logic explains how software type shifts [ti5] our IT focus: [k1] [k1a] with packaged or SaaS software where the client cannot change source code, [k1b] focus on [k1c] access and [k1d] configuration; [k2] [k2a] with custom software that client programmers modify, [k2b] focus heavily on [k2c] program change controls.

## Artificial intelligence in accounting (ai)

```screen
strip 3
strip done 3 @a1 AI models
# To an auditor, an AI tool is __@ti1 another IT application__
[left 38]
image ai-schedule-magnifier 1:1 w=490
[right]
big @a1 How companies use AI
list plain
- @a2 Code vendor invoices to // __@a2b general ledger accounts__
- @a3 Match customer payments to // __@a3b open invoices__
- @a4 Flag unusual entries or // help build __@a4b estimates__
--- @air
# Four distinctive risks of __@ti2 AI tools__
table Risk | What can go wrong at Kodiak Cloud Inc.
- @k1 __@k1b Data quality__ | Missing or dirty input data corrupts outputs
- @k2 __@k2b=yellow* Model retraining__ | Updated model goes live without change control
- @k3 __@k3b Hard to explain__ | Output looks authoritative, yet is __@k3c=yellow wrong__
- @k4 __@k4b Learned bias__ | Model repeats historical mistakes or skew
--- @ret
# Retraining is __@ti3* a program change__
[left 38]
image software-code-sprint 1:1 w=490
[right]
big Kodiak Cloud Inc.'s invoice model
list
- (x@rt1) @rt1 Data scientists retrain monthly // and deploy __@rt1b=yellow the same day__
- (x@rt2) @rt2 Skips formal __@rt2b=yellow change management__
- (!) @rt3 Miscoded invoices distort // __@rt3b=yellow* expense vs. asset classification__
--- @aic
# Controls over AI follow __@ti4 the ITGC pattern__
cards h=220
- @ac1 ![keys] __@ac1b* Access__ ;; Lock down models // and training data
- @ac2 ![checklist] __@ac2b* Change control__ ;; Test and approve // each new version
- @ac3 ![siem-log-radar] __@ac3b* Monitoring__ ;; Track accuracy // over time
- @ac4 ![audit] __@ac4b* Output review__ ;; Management checks // before recording
--- @ain
# What does __@ti5=yellow NOT__ stop bad retraining?
buckets h=210
- @n1 ![two-key-encryption] Encryption and backups
  - @n1a Protect confidentiality // and recovery
  - @n1b Do __@n1c=yellow* not__ check // invoice coding accuracy
- @n2 ![checklist] Change management
  - @n2a Separate development // from production
  - @n2b __@n2c* Test and approve__ // every retrained model
```

Third, artificial intelligence, or AI. [a1] To an auditor, an AI tool is [ti1] another IT application inside financial reporting. [a2] Kodiak Cloud Inc. uses AI to code vendor invoices to [a2b] general ledger accounts. [a3] Companies also use AI to match payments to [a3b] open invoices, [a4] flag odd entries, or assist with [a4b] estimates. [air] Still, [ti2] AI brings four distinctive risks. [k1] [k1b] Data quality: outputs depend on complete, accurate inputs. [k2] [k2b] Model retraining: a model can be updated outside formal change controls. [k3] Outputs can be [k3b] hard to explain and look authoritative even when [k3c] wrong. [k4] And a model can carry [k4b] bias from past data. [ret] Watch the retraining trap at Kodiak. [rt1] Data scientists retrain the invoice model monthly and deploy it [rt1b] the same day. [rt2] Skipping [rt2b] change management means a flawed model can silently miscode capital equipment as expense, distorting [rt3] [rt3b] classification. [ti3] Retraining is a program change. [aic] So AI controls follow [ti4] the {ITGC|I T G C} pattern: [ac1] [ac1b] restrict access to models and data, [ac2] apply [ac2b] change control to test and approve each new version, [ac3] [ac3b] monitor performance, [ac4] and add management [ac4b] output review before posting. [ain] Watch the exam trap on what [ti5] does not fix retraining. [n1] [n1a] Encryption protects confidentiality, and backups help recovery, [n1b] but neither [n1c] checks whether a new model codes invoices right. [n2] Only [n2a] separating development from production and [n2b] [n2c] testing and approving each version does.

## Cyberattacks and ransomware outages (cyber)

```screen
strip 4
strip done 4 @cy0 Cyber
# A cyberattack hits __@ti1 the financial statements__
[left 38]
image firewall-shield-wall 1:1 w=490
[right]
big @cy0 Four financial-statement risks
list plain
- @c1 Financial data __@c1b lost or corrupted__
- @c2 __@c2b Unauthorized__ transactions processed
- @c3 Operations disrupted, threatening // __@c3b* completeness__
- @c4 Direct costs, __@c4b claims, and disclosures__
--- @ran
# Year 2 ransomware at __@ti2 Kodiak Cloud Inc.__
timeline 0..61 pad=0
- @t0 year gray 0..30 Nov
- @t0b year gray 30..61 Dec
- @t1 10 w=270 __@t1b Nov 10__ ;; Billing locked
- @t2 26 w=270 __@t2b Nov 24__ ;; Restored
- @t3 61 w=240 __@t3b Dec 31__ ;; Year-end
- @t4 span green 10..26 __@t4b=yellow* 2-week outage__
text @t5 Staff kept shipping goods and wrote sales on paper // to key in later: __@t5b=yellow* completeness__ is most at risk
--- @why
# Why __@ti3 completeness__, and not cutoff?
table Revenue assertion | Directly threatened by this outage?
- @w1 __@w1b* Completeness__ | __@w1c* Yes__: paper sales can be lost or never keyed in
- @w2 Cutoff | __@w2b No__: restored in November, well before December 31
- @w3 Occurrence | __@w3b No__: real goods actually shipped to customers
- @w4 Classification | __@w4b No__: entered invoices post to revenue accounts
--- @ask2
# What our audit team asks __@ti4 after an outage__
cards h=220
- @a1 ![locked-files] __@a1b* Data recovery__ ;; How backups were // restored cleanly
- @a2 ![servers] __@a2b* Outage records__ ;; Trace shipments // to billed invoices
- @a3 ![report] __@a3b* Costs and claims__ ;; Expense, contingencies, // insurance, disclosures
```

Fourth, cyberattacks. [cy0] Breaches and ransomware hit [ti1] the financial statements directly in four ways. [c1] Data can be [c1b] lost or corrupted. [c2] Attackers can push [c2b] unauthorized transactions. [c3] Outages disrupt operations, putting [c3b] completeness at risk. [c4] And the company faces cleanup costs, customer [c4b] claims, contingent liabilities, and disclosures. [ran] Follow what happened at [ti2] Kodiak Cloud Inc. [t0] [t1] On [t1b] November 10, Year 2, ransomware locked billing. [t4] During that [t4b] two-week outage, staff kept shipping and wrote sales on paper. [t2] IT restored billing on [t2b] November 24, [t0b] [t3] weeks before [t3b] December 31. [t5] Which revenue assertion is most at risk? [t5b] Completeness. [why] See [ti3] why completeness beats every other choice. [w1] [w1b] Completeness is [w1c] yes, because paper sales can be lost or skipped during re-entry. [w2] Cutoff is [w2b] no, because recovery finished before year-end. [w3] Occurrence is [w3b] no, because real orders shipped. [w4] Classification is [w4b] no, because entered sales still post to revenue. [ask2] So [ti4] after an outage, our audit team asks three things: [a1] how IT verified clean [a1b] data recovery, [a2] whether every shipment during the outage reached an invoice by testing [a2b] outage records, [a3] and whether [a3b] costs, claims, insurance recoveries, and disclosures follow GAAP.

## How these four shape the audit (audit)

```screen
strip off
# Strong vs. weak IT shifts __@ti1 the audit approach__
buckets h=210
- @h1 ![checklist] Effective ITGCs
  - @h1a Rely on automated controls
  - @h1b __@h1c* Combined approach__: // less substantive work
- @h2 ![locked-files] Weak ITGCs
  - @h2a Cannot rely on app controls // or system reports
  - @h2b Move toward // __@h2c* substantive work__
--- @two
# Spreadsheets and cyberattacks __@ti3 expand testing__
table What we find | Auditor's response
- @h3 Uncontrolled spreadsheets | Check ERP exports and __@h3b* reperform calculations__
- @h4 Recent cyber incident | Test data integrity and __@h4b* outage completeness__
--- @lim
# One big exception: __@ti2=yellow no paper trail__
fork
- @f1 Are IT controls // effective? | @f1y Yes > __@f1b Combined approach__
- @f2 Are substantive tests // enough on their own? ;; High-volume electronic data, __@f2c=yellow no paper trail__ | @f2y Yes > Substantive approach
- (end) @f3 __@f3b* Must test the controls__
--- @pap
# Why paperless volume __@ti4 forces control tests__
[left 38]
image servers 1:1 w=470
[right]
list plain
- @p1 Thousands of electronic orders // leave __@p1b=yellow no paper trail__
- @p2 Substantive tests alone cannot // supply __@p2b enough evidence__
- @p3 So the auditor __@p3b* must test controls__ // over that processing
```

Pull all four risks into our audit strategy. [h1] When {ITGCs|I T G Cs} and application controls work, [h1a] we can rely on automated controls [h1b] and use a [h1c] combined approach with less substantive work. [h2] When ITGCs fail, or a SaaS user skips access controls, [h2a] we cannot rely on dependent app controls or reports, [h2b] so we shift toward [ti1] [h2c] substantive work. [two] Spreadsheets and cyber incidents [ti3] expand testing too: [h3] for uncontrolled spreadsheets, check ERP exports and [h3b] reperform calculations; [h4] after a cyber incident, test data integrity and [h4b] outage completeness. [lim] Just remember one crucial exam exception: [ti2] no paper trail. [f1] Ask first if IT controls work. [f1y] If yes, use a [f1b] combined approach. [f2] If not, ask whether substantive tests alone give enough evidence. [f2y] If yes, go substantive. [f2c] If not, [f3] we [f3b] must test the controls. [pap] Why does paperless volume [ti4] force control tests? [p1] When thousands of transactions run electronically with [p1b] no paper trail, [p2] substantive procedures alone cannot give [p2b] sufficient appropriate evidence, [p3] so we [p3b] must test controls over that processing.

## All four risks on one screen (recap)

```screen
strip off
# Recap: __@ti1 four modern IT risks__
recap
- @z1 :table-2: Spreadsheets | EUC: __@z1b* lock formulas__, check ERP exports, review
- @z2 :cloud: Cloud | IaaS, PaaS, SaaS: user keeps __@z2b* access and settings__
- @z3 :cpu: AI tools | Retraining is a __@z3b* program change__; test and approve
- @z4 :shield-alert: Cyberattacks | Check recovery, __@z4b* outage completeness__, disclosures
- @z5 :git-branch: Audit plan | Weak ITGCs go substantive, unless __@z5b* no paper trail__
```

Let's tie [ti1] all four risks together. [z1] End-user spreadsheets, or {EUC|E U C}, sit outside IT, so [z1b] lock formulas, check ERP exports, and add independent review. [z2] Across {IaaS|I A A S}, {PaaS|pass}, and {SaaS|sass}, moving to the cloud shifts some controls, never all; the customer always keeps [z2b] user access, settings, and its data. [z3] Treat AI like any IT application: retraining is a [z3b] program change that needs testing, approval, and output review. [z4] After a cyberattack, test data recovery, [z4b] outage completeness, and related costs or disclosures. [z5] And while weak {ITGCs|I T G Cs} usually push substantive work, high-volume electronic processing with [z5b] no paper trail still forces us to test controls.

## Where to go next (outro)

Spreadsheets, the cloud, AI, and cyber incidents change how transactions move, never the questions an auditor asks. [links] The full Information Technology Controls chapter, practice questions, and simulations are free on cpabear.com. [next] In the next video, we open a cloud provider's SOC 1 report and work through four real holes: a gap period, an exception, customer controls, and a provider's provider. [date] See you there.
