---
number: 5.12
title: How employees steal
subtitle: Three classic employee theft schemes and the test that catches each
bear: coffee
voice: Rob
spoken: shine
strip: Skimming | Ghosts | False vendors | Inventory
links: Fraud Risk: the chapter, practice questions, and simulations
---

## Theft behind the numbers (hook)

```screen
# Employee theft leaves __@ti1 tracks in the books__
[left 38]
image kept-money 1:1 w=480
[right]
big @ma __@ma+0.3* Misappropriation of assets__
list plain
- @st Stealing or misusing // __@st2 the company's assets__
- @any By employees __@any2 at any level__
- @cov Almost always hidden // with __@cov2* false records__
--- @why
# Why __@ti2 an auditor__ cares about theft
cards h=200
- @c1 ![hardware-shop] The asset ;; Cash or goods // __@c1b go missing__
- @c2 ![fake-receipt] The cover-up ;; Fake entries // __@c2b* distort statements__
- @c3 ![audit] Our job ;; Match __@c3b* the test__ // to the scheme
--- @rule
# One rule guides __@ti3 every fraud test__
[left 38]
image magnifier 1:1 w=460
[right]
big @fl Follow __@fl2* where the money goes__
list plain
- @gn Generic tests __@gn2=yellow miss hidden theft__
- @mt Design procedures aimed at // __@mt2* the asset and cover-up__
```

When an employee steals from an employer, auditing standards call it [ma] misappropriation of assets. [st] That means stealing or misusing [st2] what the company owns, [any] and employees [any2] at any level can do it. [cov] Because thieves rarely leave an obvious hole in the ledger, theft almost always comes with [cov2] false records to hide the loss, [ti1] leaving tracks in the books. [why] That is why [ti2] an auditor cares. [c1] Cash or inventory [c1b] goes missing. [c2] The cover-up entries [c2b] distort the financial statements. [c3] And our job is to match [c3b] the right test to the scheme. [rule] One rule guides [ti3] every fraud test. [fl] Follow [fl2] where the money goes. [gn] Generic audit work [gn2] misses hidden theft, [mt] so you aim each test straight at [mt2] the asset at risk and the record hiding it. [title] In this video, we'll audit one company to see [invite] what invites theft, then walk through [skimming] skimming cash and fake credits, [ghosts] ghost employees on payroll, [vendors] false vendors and expense abuse, and [inventory] stolen inventory. Then we'll see [respond] what an auditor must do when theft turns up.

## What invites theft (invite)

```screen
# Meet __@ti1 Kodiak Hardware Co.__
[left 38]
image hardware-shop 1:1 w=480
[right]
big Kodiak Hardware Co.
list plain
- @sz __@sz2 $12,000,000__ in annual sales
- @emp __@emp2 120 employees__, main yard // and a remote branch
- @mat Overall materiality: __@mat2 $200,000__
- @aud Audited by __@aud2 Bear Partners LLP__
--- @as1
# Opportunity one: __@ti2* the assets themselves__
[left 38]
image chip 1:1 w=460
[right]
list plain
- @i1 Large amounts of __@i1b* cash__
- @i2 __@i2b* Small, high-value__ inventory
- @i3 __@i3b Easily convertible__ items // like computer chips
- @i4 __@i4b Unmarked__ movable equipment
--- @as2
# Opportunity two: __@ti3* weak controls__
[left 38]
image no-review 1:1 w=460
[right]
list plain
- @w1 Poor __@w1b* segregation of duties__
- @w2 __@w2b Unreviewed__ senior expenses
- @w3 Weak oversight at __@w3b remote sites__
- @w4 Poor screening, late reconciliations, // and __@w4b no mandatory vacations__
--- @beh
# Warning signs in __@ti4 employee behavior__
[left 38]
image hammock 1:1 w=460
[right]
list plain
- @b1 __@b1b Living beyond__ their means
- @b2 __@b2b=yellow* Refusing to take vacation__
- @b3 __@b3b Guarding duties__ from others
- @b4 Missing records, __@b4b excessive credits__
text @prf Risk factors __@prf2=yellow do not prove theft__: // they tell you __@prf3* where to look__
```

Our firm is [aud] [aud2] Bear Partners, auditing [ti1] Kodiak Hardware Co. for Year 2. [sz] Kodiak has [sz2] $12 million in sales, [emp] [emp2] 120 employees across a main yard and a remote branch, [mat] and materiality of [mat2] $200,000. [as1] Auditing standards split misappropriation opportunities into two groups. First is [ti2] the assets themselves. [i1] Large amounts of [i1b] cash on hand. [i2] [i2b] Small, valuable, high-demand inventory. [i3] [i3b] Easily convertible items like computer chips or copper fittings. [i4] And [i4b] unmarked movable tools. [as2] Second is [ti3] weak controls over those assets. [w1] Poor [w1b] segregation of duties. [w2] [w2b] Unreviewed senior travel and expense reimbursements. [w3] Light supervision at [w3b] remote locations. [w4] Inadequate applicant screening, late reconciliations, and [w4b] no mandatory vacations. [beh] We also watch for [ti4] behavioral warning signs. [b1] Someone [b1b] living beyond their pay. [b2] A clerk [b2b] refusing to take vacation, [b3] and [b3b] guarding duties from coworkers. [b4] Plus missing papers or [b4b] excessive credits and voids. [prf] Risk factors [prf2] do not prove theft, [prf3] they show where to look.

## Skimming cash and fake credits (skimming)

```screen
strip 1
# __@ti1 Skimming__ takes cash before it hits the books
[left 38]
image register 1:1 w=460
[right]
big @sk __@sk2* Skimming__
list plain
- @bf Counter cash stolen __@bf2 before recording__
- @lap Or customer checks kept and hidden // with __@lap2* lapping__ or __@cr2* fake credits__
- @shf One clerk holds __@shf2 custody and records__
--- @cr
# Kodiak Hardware Co.'s credits __@ti2=yellow more than tripled__
[left 52]
columns h=420 $
- (legend) gray Sales credit memos
- @y1 Year 1 | ((@y1b=black $18,000))
- @y2 Year 2 | ((@y2b $64,000))
[right]
big @up Up __@up2 $46,000__
list plain
- @cm Same customers, // __@cm2 same return policy__
- @cl One clerk opens checks // and __@cl2 posts credit memos__
--- @skt
# The tests that __@ti3 catch cash theft__
strip done 1 @skt $46,000
table If a clerk may be | The test that finds it
- @t1 Taking counter cash | __@t1b* Count cash__ near year-end
- @t2 Hiding stolen checks // with false credits | __@t2b* Confirm account activity__ // and __@t2c* credit memos__
- @t3 Pocketing checks on // written-off accounts | __@t3b* Analyze recoveries__ // of write-offs
--- @sktrp
# Why __@ti4=yellow generic tests__ miss stolen checks
[left 38]
image invoice 1:1 w=460
[right]
list
- (x@gn1) @gn1 Footing sales or counting stock // __@gn1b=yellow never finds__ unrecorded checks
- (v@gn2) @gn2 Asking the customer directly // exposes __@gn2b* fake credits__ immediately
```

Scheme one is [sk] [sk2] skimming and cash diversion. [bf] In classic [ti1] skimming, a cashier pockets walk-in cash [bf2] before it enters the register. [lap] At the receivables desk, a clerk keeps incoming customer checks and hides the gap through [lap2] lapping, crediting a later customer's check to an earlier account, or by posting [cr2] fake credit memos. [shf] Both thrive when one clerk holds both [shf2] custody of cash and customer recordkeeping. [cr] Look at Kodiak's credit memos. [y1] Year 1 totaled [y1b] $18,000. [y2] Year 2 jumped to [y2b] $64,000, [ti2] more than triple last year. [up] That is [up2] $46,000 higher, [cm] with the [cm2] same customers and return policy. [cl] One clerk both opens incoming checks and [cl2] posts customer credit memos. [skt] Here are [ti3] the tests that catch cash theft. [t1] For counter cash, [t1b] count cash on hand near year-end. [t2] For stolen checks hidden by fake credits, [t2b] confirm account activity and [t2c] credit memos directly with customers. [t3] For checks stolen on written-off accounts, [t3b] analyze recoveries of written-off accounts. [sktrp] Notice why [ti4] generic tests fail. [gn1] Footing sales journals or counting boxes [gn1b] never spots missing checks, [gn2] whereas a customer quickly tells you those [gn2b] credits were fake.

## Ghost employees on payroll (ghosts)

```screen
strip 2
# Two workers on payroll __@ti1=yellow do not exist__
[left 38]
image ghost-employee-payroll 1:1 w=460
[right]
big @gh __@gh2* Ghost employees__
list plain
- @hr Clerk adds workers without // __@hr2* Human Resources (HR)__ approval
- @pay Two fake workers, $3,500 a month // for six months: __@pay2 $42,000__
- @dd Direct deposits route to // __@dd2 the clerk's bank account__
--- @ghid
# __@ti2 $42,000 hides__ inside $6,000,000 of payroll
stack max=6000000 Kodiak Hardware Co.'s Year 2 payroll
- @tot gray 5958000 $5,958,000 ;; Real payroll
- @ghs green 42000 __@ghs2 $42,000__ ;; 0.7% ghosts
text @sml Only __@sml2 0.7% of total payroll__: // high-level totals __@sml3=yellow barely move__
--- @gtrap
# Why __@ti3=yellow three tempting tests__ miss ghosts
table Tempting procedure | Why it fails
- @f1 Recompute gross pay | __@f1b=yellow Math is right__ on fake hours
- @f2 Confirm accrued pay // with payroll processor | __@f2b=yellow Processor pays__ whoever // is in the payroll file
- @f3 Compare total payroll // to Year 1 and budget | __@f3b=yellow 0.7% disappears__ inside // a $6,000,000 total
--- @gtest
# Run a __@ti4* computer search__ on payroll
strip done 2 @gtest $42,000
[left 52]
doc Payroll master file ;; Duplicate check
- @d1 E. Park | Acct 8841, 19 Pine
- @d2 (hl@d2b) J. Vance | Acct 8841, 19 Pine
- @d3 (hl@d3b) R. Cole | Acct 8841, 19 Pine
[right]
list
- (v@s1) @s1 Search for __@s1b* duplicate bank accounts__
- (v@s2) @s2 Search for duplicate // __@s2b addresses or tax IDs__
--- @ghr
# Cross-check against __@ti5 independent HR files__
[left 38]
image pay-stubs 1:1 w=460
[right]
list
- (v@h1) @h1 Match payroll master file to // __@h1b* HR personnel records__
- (v@h2) @h2 Observe __@h2b paycheck distribution__ // or badge checks without notice
- (v@h3) @h3 Fix the control: __@h3b* HR approves__ // every new hire
```

Scheme two is [gh] [gh2] ghost employees. [hr] At Kodiak, the payroll clerk can add names to the payroll file with no [hr2] Human Resources, or HR, approval. [pay] Two names [ti1] do not exist, paid $3,500 a month each for six months, totaling [pay2] $42,000, [dd] sent straight to [dd2] the clerk's bank account. [ghid] Watch why [ti2] $42,000 hides so easily. [tot] Kodiak's real payroll is almost $6 million, [ghs] so [ghs2] $42,000 is just seven-tenths of one percent. [sml] At [sml2] seven-tenths of a percent, top-line payroll [sml3] barely moves. [gtrap] That explains why [ti3] three exam traps miss ghosts. [f1] Recomputing gross pay tests arithmetic, and [f1b] the math on fake hours checks out. [f2] Confirming with an outside payroll processor agrees with the books, because [f2b] the processor pays whoever is in Kodiak's file. [f3] And comparing total payroll to budget fails because [f3b] $42,000 disappears inside $6 million. [gtest] Instead, run a [ti4] computer search on payroll records. [s1] Look for [s1b] duplicate bank accounts [s2] and duplicate [s2b] addresses or tax identification numbers. [d1] On Kodiak's file, E. Park shares account 8841 and 19 Pine [d2] with [d2b] J. Vance [d3] and [d3b] R. Cole. [ghr] You also check [ti5] independent HR files. [h1] Compare payroll against [h1b] HR personnel records, [h2] observe [h2b] paycheck distribution or badge checks without notice, [h3] and to prevent it, require [h3b] HR approval for every new hire.

## False vendors and expense abuse (vendors)

```screen
strip 3
# Bills kept __@ti1=yellow just below__ the approval line
[left 38]
image pocket 1:1 w=460
[right]
big @fv __@fv2* Fictitious vendors__
eq @fv 12 bills | @amt × $4,500 | @v54 = ((@v54b $54,000))
list plain
- @lim Second approval starts at __@lim2 $5,000__
- @shl Every bill from Pinecrest Tools // stays at __@shl2 $4,500__
--- @vtest
# Join the __@ti2 vendor list__ to the __@ti2b employee list__
[left 42]
image sql-table-join 1:1 w=440
[right]
doc Cross-file match ;; Kodiak Hardware Co.
- @m1 Pinecrest Tools | __@m1b 44 Cedar Rd__
- @m2 Payables clerk | __@m2b 44 Cedar Rd__
text @vn1 Match addresses, phones, // and __@vn1b* bank accounts__
--- @vvch
# Vouch bills to __@ti3 receiving reports__
strip done 3 @vvch $54,000
[left 38]
image fake-receipt 1:1 w=460
[right]
list
- (v@vc1) @vc1 Vouch shell invoices to // __@vc1b* independent receiving reports__
- (v@vc2) @vc2 Verify whether __@vc2b goods ever arrived__ // at the loading dock
- (v@vc3) @vc3 Separate vendor setup from // __@vc3b payment approval__
--- @exp
# Do not overlook __@ti4 senior management expenses__
[left 38]
image boss 1:1 w=460
[right]
list plain
- @ex1 Unreviewed travel and // __@ex1b* reimbursement claims__ invite theft
- @ex2 Review the __@ex2b level and propriety__ // of senior expense reports
- @ex3 Check authorization and value of // __@ex3b* loans to officers__ and related parties
```

Scheme three is [fv] [fv2] fictitious vendors and expense abuse. A payables clerk at Kodiak creates a shell supplier called Pinecrest Tools. [lim] Second approval starts at [lim2] $5,000, [shl] so every bogus bill stays at [shl2] $4,500, [ti1] just below the approval line. [amt] Twelve bills times $4,500 [v54] equals [v54b] $54,000 in Year 2. [vtest] How do you catch a false vendor? Join [ti2] the vendor master file against [ti2b] the employee master file. [vn1] Search for shared [vn1b] addresses, phone numbers, or bank accounts. [m1] Pinecrest Tools lists [m1b] 44 Cedar Road, [m2] the exact home address of Kodiak's [m2b] payables clerk. [vvch] Next, [vc1] vouch those invoices to [ti3] [vc1b] independent receiving reports. [vc2] Check whether [vc2b] any goods actually reached the loading dock. Here, zero tools arrived. [vc3] On the control side, separate vendor creation from [vc3b] payment approval. [exp] Remember that employee theft also includes [ti4] senior management expenses. [ex1] Unreviewed travel and [ex1b] reimbursement claims let executives bill personal spending to the company. [ex2] Auditing standards highlight reviewing the [ex2b] level and propriety of senior expense reports, [ex3] and checking the authorization and carrying value of [ex3b] loans to officers and related parties.

## Stolen goods and surprise counts (inventory)

```screen
strip 4
# Which asset __@ti1 walks out the door__?
cards h=240
- @h1 ![warehouse] Steel shelving racks ;; __@h1b 500 pounds each__, // at the main yard
- @h2 ![chip] Handheld laser levels ;; __@h2b=yellow* $1,200 each__, // unlocked remote branch
--- @hid
# How thieves __@ti2 hide missing stock__
[left 38]
image ledger 1:1 w=460
[right]
list plain
- @hd1 Alter __@hd1b* perpetual inventory records__ // to match the lower shelf count
- @hd2 Post __@hd2b bogus scrap or damage__ write-offs
- @hd3 Move stock before __@hd3b announced counts__
--- @invt
# Count where they __@ti3* do not expect you__
strip done 4 @invt $24,000
[left 38]
image watched-count 1:1 w=460
[right]
list plain
- @unp Build __@unp2* unpredictability__ into the audit
- @rem Observe counts __@rem2 without advance notice__ // at remote branches
- @anl Analyze __@anl2* inventory shortages__ // by location and product type
- @fnd Missing: 20 laser levels, __@fnd2 $24,000__
```

Scheme four is physical inventory theft. Ask which asset [ti1] walks out the door. [h1] Kodiak's main yard keeps [h1b] 500-pound steel shelving racks, bulky and hard to steal. [h2] Its remote branch keeps [h2b] $1,200 handheld laser levels in an unlocked back room, small and easy to resell. [hid] Once stock disappears, how do thieves [ti2] hide it? [hd1] They alter [hd1b] perpetual inventory records so the books match the shorter shelf, [hd2] post [hd2b] bogus scrap write-offs, [hd3] or shift items before [hd3b] announced count dates. [invt] If Bear Partners visits only the main warehouse every year with three weeks' notice, thieves stay one step ahead. Auditing standards require [unp] [unp2] unpredictability: count [ti3] where they do not expect you. [rem] Observe year-end counts [rem2] without advance notice at remote branches never visited before, [anl] and analyze [anl2] inventory shortages by location and product type. [fnd] Our surprise branch count finds 20 missing laser levels worth [fnd2] $24,000.

## When theft turns up (respond)

```screen
strip off
# Below materiality does __@ti1=yellow not mean ignore it__
stack max=200000 Kodiak Hardware Co.'s Year 2 findings
- @s1 green 46000 $46k ;; Credits
- @s2 green 42000 $42k ;; Ghosts
- @s3 green 54000 $54k ;; Vendor
- @s4 green 24000 $24k ;; Tools
stack max=200000 Overall materiality
- @mt gray 200000 __@mt2 $200,000__
text @im Total is __@im2 $166,000__: still evaluate __@im3* integrity and representations__
--- @who1
# First: tell __@ti2* management__ about any fraud
[left 38]
image boss 1:1 w=460
[right]
list plain
- @m1 Communicate __@m1b* any identified fraud__, // even when immaterial
- @m2 Deliver on a __@m2b timely basis__
- @m3 Go to an appropriate level, // usually __@m3b* at least one level above__
--- @who2
# Second: when __@ti3* TCWG__ must hear
[left 38]
image board 1:1 w=460
[right]
big @g0 Those charged with governance (__@g0b TCWG__)
list plain
- @g1 Fraud involving __@g1b* management__
- @g2 Employees with __@g2b* significant ICFR roles__
- @g3 Or any fraud causing // a __@g3b* material misstatement__
--- @wfk
# Does Kodiak Hardware Co.'s theft __@ti4 reach TCWG__?
fork
- @fk1 Are officers __@fk1b clear of it__? ;; Clerks stole $166,000, below $200,000 materiality | No > Tell TCWG right away
- @fk2 (no) Are their control roles __@fk2b minor__? ;; Payroll and payables hold significant ICFR roles | @fk3 No > __@fk3b* Tell TCWG anyway__
- (end) Management only is enough
--- @pub1
# Issuer rule one: __@ti5* PCAOB tests of details__
[left 38]
image pcaob-board 1:1 w=460
[right]
big PCAOB fraud risk standard
list
- (v@p1) @p1 __@p1b* Tests of details__ are always required // for every fraud risk
- (x@p1c) @p1c Substantive analytics alone are // __@p1d=yellow* never enough__
--- @pub2
# Issuer rule two: __@ti6* SOX Section 302__
[left 38]
image signs-report 1:1 w=460
[right]
big CEO and CFO certifications
list plain
- @p2 Must disclose __@p2b* any fraud__, // material or not
- @p2c Covering management or // significant __@p2d ICFR__ staff
- @p2e Disclosed to both the __@p2f auditors // and the audit committee__
--- @cnf
# Outside the company: __@ti7=yellow confidentiality holds__
[left 38]
image locked-files 1:1 w=460
[right]
list
- (x@c1) @c1 Do __@c1b=yellow not call police__ or regulators // on your own
- (v@c2) @c2 Exceptions only for __@c2b law, subpoena__, // __@c2c successor inquiry__, or government rules
- (v@c3) @c3 If management refuses to act, // consider __@c3b* withdrawing__
```

Add up Kodiak's Year 2 findings. [s1] $46,000 in fake credits, [s2] $42,000 in ghosts, [s3] $54,000 to a shell vendor, [s4] and $24,000 in missing tools. [im] That totals [im2] $166,000, [mt] below overall materiality of [mt2] $200,000. Can we ignore it? No. Below materiality [ti1] never means ignore fraud. Because fraud is rarely isolated, evaluate what it means for [im3] management's integrity, written representations, and control deficiencies. [who1] Now, who must hear? First, tell [ti2] management. [m1] Bring [m1b] any identified fraud, even a small immaterial theft, [m2] to management on a [m2b] timely basis, [m3] usually [m3b] at least one level above the people involved. [who2] Second, [g0] those charged with governance, or [g0b] [ti3] {TCWG|T C W G}, must hear whenever fraud involves [g1] [g1b] management, [g2] employees with [g2b] significant roles in internal control over financial reporting, called ICFR, [g3] or anyone else causing a [g3b] material misstatement. [wfk] Run Kodiak's theft through the tree to see if it [ti4] reaches {TCWG|T C W G}. [fk1] Are officers [fk1b] clear of it, and is it under materiality? Yes, clerks took $166,000, below $200,000. [fk2] Are their control roles [fk2b] minor? [fk3] No, our payroll and payables clerks hold significant ICFR roles, so Bear Partners must [fk3b] tell {TCWG|T C W G} anyway. [pub1] Remember two extra rules for public companies. First, [ti5] PCAOB rules: [p1] [p1b] tests of details are always required for every fraud risk, even when you also test controls. [p1c] Substantive analytics alone are [p1d] never enough. [pub2] Second, [ti6] Sarbanes-Oxley, or SOX, Section 302. [p2] The CEO and CFO certify disclosing [p2b] any fraud, material or not, [p2c] involving management or significant [p2d] ICFR staff [p2e] to both [p2f] the auditors and the audit committee. [cnf] Outside the company, [ti7] confidentiality holds. [c1] You do [c1b] not call law enforcement on your own. [c2] Outside reporting happens only under [c2b] a legal duty, a subpoena, [c2c] a successor inquiry with permission, or government audit rules. [c3] And if management will not act, consider [c3b] withdrawing.

## Match the scheme to the test (recap)

```screen
# How employees steal, and __@ti1 how you find it__
recap
- @r1 :gem: Opportunities | __@z1* Small, valuable assets__ and weak controls
- @r2 :receipt-text: Skimming and credits | __@z2* Count cash__ and __@z2b* confirm credits__
- @r3 :user-x: Ghost employees | __@z3* Search duplicates__ and match HR files
- @r4 :building-2: False vendors | __@z4* Match vendor to staff__ and vouch bills
- @r5 :eye: Stolen inventory | __@z5* Unannounced counts__ at remote sites
- @r6 :megaphone: Who hears | __@z6* Management__ for any; __@z6b* TCWG__ for big roles
```

Let's tie [ti1] every scheme to its test. [r1] Misappropriation thrives on [z1] small, valuable assets and weak controls. [r2] For skimming and fake credits, [z2] count cash near year-end and [z2b] confirm credit memos with customers. [r3] For ghost employees, [z3] search payroll for duplicate bank accounts or addresses and match against HR files. [r4] For false vendors, [z4] match the vendor list against employees and vouch bills to receiving reports. [r5] For stolen stock, run [z5] unannounced counts at remote branches. [r6] And whenever fraud turns up, tell [z6] management for any amount, and tell [z6b] {TCWG|T C W G} for management, significant control roles, or material misstatements.

## Where to go next (outro)

Knowing how thieves hide their tracks lets you pick the one test that breaks the cover-up open. [links] The full Fraud Risk chapter, practice questions, and simulations are free on cpabear.com. [next] In the next video, a company breaks the law, and we trace who has to be told, from management to the board to the SEC, and what that does to the auditor's report. [date] See you there.
