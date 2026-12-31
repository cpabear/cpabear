---
number: 5.9
title: Read a company, // name its risks
subtitle: From memos, minutes, and numbers to an account and an assertion
bear: rocket
voice: Rob
spoken: shine
strip: Fact | Level | Account | Assertion
links: Risk Assessment Procedures: the chapter, practice questions, and a simulation
---

## From raw clues to named risks (hook)

```screen
# Every client file starts as __@ti1 raw clues__
[left 38]
image exhibits 1:1 w=480
[right]
big Memos, minutes, and numbers
list plain
- @rd You read memos, board minutes, // and __@rd2 trial balance trends__
- @job Your job: name each // __@rmm* risk of material misstatement (RMM)__
- @not Not every bad fact // __@not2=yellow reaches the statements__
--- @two
# Every RMM sits at __@ti2 one of two levels__
buckets h=190
- @fs ![no-review] __@fsb* Financial statement level__
  - @fs1 __@fs1b Pervasive__: touches many accounts
  - @fs2 Calls for __@fs2b* overall responses__
- @as ![magnifier] __@asb* Assertion level__
  - @as1 One specific account or note
  - @as2 Calls for __@as2b* targeted procedures__
--- @path
# Follow __@ti3 four steps__ on every clue
svg h=380
<trail y="150" stops="s1 190, s2 610, s3 1020, s4 1430" />
<g data-at="s1"><icon name="file-text" x="190" y="34" size="76" /><text x="190" y="232" text-anchor="middle" font-weight="500" hl="s1b">The fact</text><text class="ax" x="190" y="288" text-anchor="middle">Business risk</text><text class="ax" x="190" y="336" text-anchor="middle">or RMM?</text></g>
<g data-at="s2"><icon name="layers" x="610" y="34" size="76" /><text x="610" y="232" text-anchor="middle" font-weight="500" hl="s2b">The level</text><text class="ax" x="610" y="288" text-anchor="middle">Whole statements</text><text class="ax" x="610" y="336" text-anchor="middle">or one assertion?</text></g>
<g data-at="s3"><icon name="folder-open" x="1020" y="34" size="76" /><text x="1020" y="232" text-anchor="middle" font-weight="500" hl="s3b">The account</text><text class="ax" x="1020" y="288" text-anchor="middle">Significant</text><text class="ax" x="1020" y="336" text-anchor="middle">or not?</text></g>
<g data-at="s4"><icon name="target" x="1430" y="34" size="76" /><text x="1430" y="232" text-anchor="middle" font-weight="500" hl="s4b*">The assertion</text><text class="ax" x="1430" y="288" text-anchor="middle">Relevant</text><text class="ax" x="1430" y="336" text-anchor="middle">assertion</text></g>
```

When an audit opens, nobody hands you a tidy list of risks. [rd] You open memos, board minutes, and [rd2] trial balance trends full of [ti1] raw clues. [job] Your job is to turn those clues into each named [rmm] risk of material misstatement, or RMM. [not] Not every piece of bad news [not2] reaches the financial statements. [two] And the risks that do sit at [ti2] one of two levels. [fs] [fsb] Financial statement level risks are [fs1] [fs1b] pervasive across many accounts, so they call for [fs2] [fs2b] overall responses. [as] [asb] Assertion-level risks hit [as1] one account or disclosure, so they call for [as2] [as2b] targeted further procedures. [path] Work any client file in [ti3] four steps: [s1] filter [s1b] the fact, [s2] name [s2b] the level, [s3] check [s3b] the account, and [s4] pin down [s4b] the assertion. [title] In this video, we'll [filter] separate business risks from RMM, [levels] sort financial statement risks from assertion risks, [overall] respond to a weak control environment, [relevant] define relevant assertions and significant accounts, [file] map a client's memos and numbers, and [auditable] spot when a company can't be audited at all.

## Business risk or misstatement risk? (filter)

```screen
strip 1
# Meet __@ti1 Kodiak Retail Co.__
[left 38]
image supermarket 1:1 w=480
[right]
big Kodiak Retail Co.
list plain
- @st Six regional __@st2 home-goods stores__ // and six warehouses
- @ga Private nonissuer under // __@ga2* AICPA GAAS__
- @ma Year 2 audit; materiality // is __@ma2 $400,000__
--- @clues
# __@ti2 Four clues__ from memos and minutes
doc Planning file ;; Kodiak Retail Co., Year 2
- @c1 Memo 1 | Chief buyer plans to __@c1b retire in Year 6__
- @c2 Memo 2 | A rival may open nearby __@c2b in Year 4__
- @c3 Minutes | Customer owing __@c3b* $750,000__ filed bankruptcy
- @c4 Minutes | CEO __@c4b* dominates board__ and overrides checks
--- @venn
# Business risk is __@ti3 broader than RMM__
svg h=500
<circle cx="290" cy="245" r="235" fill="var(--track)" data-at="br" data-fx="fade" />
<g data-at="in" data-fx="fade"><circle cx="335" cy="302" r="115" fill="var(--tint)" stroke="var(--green)" stroke-width="5" /></g>
<path data-at="br" d="M492 115H665" stroke="var(--quiet)" stroke-width="3" /><circle data-at="br" cx="492" cy="115" r="7" fill="var(--quiet)" />
<text data-at="br" x="690" y="111" font-weight="500" hl="br2">Business risks</text><text data-at="br" class="ax" x="690" y="156">Could keep the company from its goals</text>
<path data-at="in" d="M420 265H665" stroke="var(--quiet)" stroke-width="3" /><circle data-at="in" cx="420" cy="265" r="7" fill="var(--quiet)" />
<text data-at="in" x="690" y="261" font-weight="500" hl="in2*">Risks of material misstatement</text><text data-at="in" class="ax" x="690" y="306">Could make Year 2 statements wrong</text>
<g data-at="y1" data-fx="fade"><circle cx="335" cy="348" r="11" fill="var(--green)" /><path d="M335 348L385 378H665" fill="none" stroke="var(--quiet)" stroke-width="3" /><text x="690" y="390">Inside: bankrupt customer, CEO override</text></g>
<g data-at="n1" data-fx="fade"><circle cx="235" cy="448" r="11" fill="var(--text)" /><path d="M235 448H665" fill="none" stroke="var(--quiet)" stroke-width="3" /><text x="690" y="460">Outside: Year 6 retirement, Year 4 rival</text></g>
--- @time
# Some business risks hit __@ti4 now, some later__
buckets h=180
- @t1 ![worried] __@t1b* Immediate RMM__
  - @t1c Bankrupt customer owes $750,000
  - @t1d Allowance may be __@t1e understated__
- @t2 ![retired] __@t2b* No Year 2 RMM__
  - @t2c Retiring buyer and future rival
  - @t2d Strategy risks, __@t2e=yellow not Year 2 numbers__
--- @long
# One business risk can __@ti5 grow over time__
timeline 0..12
- @l1 2 w=340 __@l1b Today__ ;; Shrinking customers // hurt receivables
- @l2 10 w=340 __@l2b Later__ ;; Weak economy plus // losses raise __@l2c* going concern__
- @l3 span green 2..10 __@l3b* Short-term allowance__ grows into __@l3c* long-term survival__
```

Let's open the file for [ti1] Kodiak Retail Co. [st] It runs six regional [st2] home-goods stores and six warehouses. [ga] It's a private company audited by Bear and Partners under [ga2] AICPA Generally Accepted Auditing Standards, or GAAS. [ma] Overall materiality for Year 2 is [ma2] $400,000. [clues] Our planning memos and board minutes drop [ti2] four clues on the desk. [c1] First, Kodiak's chief buyer plans to [c1b] retire in Year 6. [c2] Second, a rival chain may open next door [c2b] in Year 4. [c3] Third, a wholesale customer owing [c3b] $750,000 filed for bankruptcy in November of Year 2. [c4] Fourth, the CEO [c4b] dominates the board and has overridden purchasing checks. [venn] Filter them first. [br] [br2] Business risks are events that could keep a company from its goals, and business risk is [ti3] broader than RMM. [in] We don't have to identify every business risk. We focus on the inner circle: [in2] risks of material misstatement that could make Year 2 numbers wrong. [y1] The bankrupt customer and dominating CEO sit inside. [n1] The Year 6 retirement and Year 4 rival stay outside. [time] Timing explains [ti4] why. [t1] The bankrupt customer is an [t1b] immediate RMM: [t1c] $750,000 may not be collected, so [t1d] the allowance for credit losses may be [t1e] understated. [t2] The retiring buyer and possible rival carry [t2b] no Year 2 RMM. [t2c] They matter to long-term strategy, [t2d] [t2e] not to this year's numbers. [long] Keep an eye on how one business risk can [ti5] grow over time: [l1] [l1b] today a shrinking customer base understates receivables allowances, [l2] while [l2b] later, paired with a weak economy, it can raise [l2c] going concern doubt. [l3] That's [l3b] short-term valuation turning into [l3c] long-term survival.

## Financial statement or assertion level? (levels)

```screen
strip 2
strip done 1 @lv0 Filtered to RMM
# __@ti1 Financial statement level__ risks are pervasive
[left 38]
image boss 1:1 w=480
[right]
big Kodiak Retail Co.'s board
list plain
- @p1 CEO dominates the board and // __@p1b* overrides controls__
- @p2 Creates a __@p2b* weak control environment__
- @p4 One account test __@p4b=yellow cannot fix it__
--- @perv
# __@ti5 Three classic__ pervasive risks
cards h=190
- @v1 ![no-review] __@v1b* Weak controls__ ;; Tone at the top // ignores reviews
- @v2 ![covered-eyes] __@v2b* Integrity doubts__ ;; Management may // skew numbers
- @v3 ![worried] __@v3b* Going concern__ ;; Survival doubt // touches all lines
--- @as1
# __@ti2 Assertion-level__ risks hit specific items
table tight Risk at Kodiak Retail Co. | Account and assertion
- @a1 Bankrupt customer ($750,000) | Receivables: __@a1b* valuation__
- @a2 Shipments in last week of Year 2 | Sales: __@a2b* cutoff__
--- @as2
# Two more __@ti4 assertion-level__ risks
table tight Risk at Kodiak Retail Co. | Account and assertion
- @a3 New appliance warranty line | Warranty liability: // __@a3b* completeness, valuation__
- @a4 Complex Level 3 investment model | Investments: __@a4b* valuation__
--- @trap
# Watch out for __@ti3=yellow the complexity trap__
buckets h=190
- @k1 ![boss] __@k1b* Financial statement level__
  - @k1c CEO dominates board and // overrides controls
  - @k1d __@k1e Pervasive__ across accounts
- @k2 ![exhibits] __@k2b* Assertion level__
  - @k2c Complex Level 3 valuation model
  - @k2d High inherent risk, __@k2e=yellow* one // account, one assertion__
```

Step two: name the level. [lv0] Once a clue is an RMM, ask how wide its reach is. [p1] A [ti1] financial statement level risk is pervasive: it can distort many accounts at once. At Kodiak, the CEO dominates the board and [p1b] overrides controls, [p2] creating a [p2b] weak control environment. [p4] Testing just one account [p4b] cannot fix a company-wide risk. [perv] Watch for [ti5] three classic pervasive risks on the exam: [v1] a [v1b] weak control environment, [v2] doubts about [v2b] management's integrity, [v3] and [v3b] going concern problems. [as1] [ti2] Assertion-level risks tie to a specific transaction class, balance, or disclosure. [a1] The bankrupt customer owing $750,000 hits receivables [a1b] valuation. [a2] Last-week shipments hit revenue [a2b] cutoff. [as2] Look at [ti4] two more assertion-level risks at Kodiak. [a3] A warranty reserve on a new appliance line hits warranty liability [a3b] completeness and valuation. [a4] And a complex model valuing Level 3 private investments hits investment [a4b] valuation. [trap] Pause on that last one to avoid [ti3] the complexity trap. [k1] A [k1b] financial statement level risk like [k1c] a dominating CEO is [k1d] [k1e] pervasive across every cycle. [k2] Complex Level 3 valuation sits at the [k2b] assertion level. [k2c] Complexity raises inherent risk, [k2d] yet it still affects only [k2e] one account and one assertion.

## Respond to a weak control environment (overall)

```screen
# A pervasive risk calls for __@ti1 overall responses__
cards h=175
- @o1 ![magnifier] __@o1b* Skepticism__ ;; Emphasize // across team
- @o2 ![team] __@o2b* Staff__ ;; Assign more // experienced people
- @o3 ![workpaper-review-notes] __@o3b* Supervision__ ;; Review work // more closely
- @o4 ![signpost] __@o4b* Unpredictable__ ;; Add surprise // procedures
--- @env
# How a weak control environment __@ti2 shifts timing and evidence__
table tight Area of the audit | Planned before | Weak control environment
- @e1 __@e1b Timing__ | Interim (October 31) | __@e1c* Year-end (December 31)__
- @e2 __@e2b Evidence mix__ | Rely on controls | __@e2c* More substantive evidence__
--- @loc
# Extend work to __@ti4 more locations__
stack max=6 Planned warehouse visits
- @lo1 gray 2 2 largest ;; Out of 6 warehouses
stack max=6 Weak control environment
- @lo2 green 5 __@lo2b* 5 of 6 warehouses__ ;; Wider coverage
--- @no
# What __@ti3=yellow NOT to do__ when controls are weak
[left 38]
image warehouse 1:1 w=480
[right]
big Kodiak Retail Co.'s six warehouses
list
- (x@x1) @x1 Do __@x1b=yellow not__ shift tests to interim
- (x@x2) @x2 Do __@x2b=yellow not__ rely on process controls // to cut substantive work
- (x@x3) @x3 Do __@x3b=yellow not__ keep warehouse visits // limited to two sites
```

So how does Bear and Partners answer Kodiak's weak control environment? [o1] Pervasive risks call for [ti1] overall responses to how we run the audit. First, heighten [o1b] professional skepticism across the team. [o2] Second, assign more [o2b] experienced staff or specialists. [o3] Third, increase [o3b] supervision and workpaper review. [o4] Fourth, build [o4b] unpredictability into our testing so management can't anticipate our moves. [env] Even more specifically, a weak control environment [ti2] shifts timing and evidence because we can't trust the company's controls. [e1] For [e1b] timing, move procedures out of October interim and work at [e1c] December 31 year-end. [e2] For the [e2b] evidence mix, gather more evidence from [e2c] substantive procedures. [loc] It also pushes us to [ti4] more locations. [lo1] Originally we planned to visit only the two largest warehouses. [lo2] Now we expand to [lo2b] five of Kodiak's six warehouses. [no] Spot the exam distractors on what [ti3] not to do. [x1] [x1b] Never push substantive work earlier to interim, because weak controls won't guard the gap to year-end. [x2] [x2b] Never lean on process controls when tone at the top is weak. [x3] And [x3b] never keep warehouse visits limited to two sites.

## Relevant assertions and significant accounts (relevant)

```screen
strip 3
strip done 2 @rl0 FS + assertion levels
# When is an RMM __@ti1 identified__?
stairs
- @q1 Reasonable possibility a // misstatement will occur? | @q1+1.0 No > Remote: not identified
- @q2 Reasonable possibility it // would be material? | @q2+1.0 No > Immaterial: not identified
- @q3 (end) __@q3b* Identified RMM__
--- @def
# Two terms that __@ti2 build on each other__
buckets h=190
- @d1 ![magnifier] __@d1b* Relevant assertion__
  - @d1c Has an __@d1d identified RMM__
- @d2 ![exhibits] __@d2b* Significant account__
  - @d2c Has __@d2d* at least one__ // relevant assertion
--- @pat
# Check Kodiak Retail Co.'s __@ti3 $1.8 million__ patents
[left 57]
doc Patent schedule ;; Kodiak Retail Co., Year 2
- @pt1 Carrying amount | ((@pt1b $1,800,000))
- @pt2 Rival technology | Valuation: __@pt2b* reasonably possible__
- @pt3 Government filings | Existence & rights: __@pt3b remote__
[right]
note @ok Valuation ;; __@ok2* Relevant assertion__
note @no2 Existence and rights ;; __@no2b=yellow Not relevant__, even though // $1.8 million is material
--- @one
# __@ti4 One relevant assertion__ makes it significant
table tight Question about Kodiak Retail Co.'s patents | Answer
- @w1 Are patents a significant account? | ((@w1b Yes))
- @w2 Is one relevant assertion enough? | ((@w2b Yes))
- @w3 Must valuation be a "significant risk"? | __@w3b=yellow No__, only an identified RMM
```

Step three: pin down which assertions are relevant and which accounts are significant. [rl0] First, when is an RMM [ti1] identified? Two tests must both pass. [q1] Is there a reasonable possibility that a misstatement will occur? [q2] And if it occurs, is there a reasonable possibility that it will be material? [q3] When both answers are yes, you have an [q3b] identified RMM. [def] Two core terms [ti2] build right on top of that. [d1] A [d1b] relevant assertion [d1c] has an [d1d] identified RMM. [d2] And a [d2b] significant account, transaction class, or disclosure [d2c] has [d2d] at least one relevant assertion. [pat] Test that on Kodiak's [ti3] patents. [pt1] Kodiak carries design patents at [pt1b] $1.8 million, well above materiality. [pt2] Rival technology makes impairment [pt2b] reasonably possible. [ok] So valuation is a [ok2] relevant assertion. [pt3] Government filings keep existence and legal rights risk [pt3b] remote. [no2] So existence and rights are [no2b] not relevant assertions, even though $1.8 million is material. [one] Now settle three exam questions. [w1] Are patents a significant account? [w1b] Yes. [w2] Is [ti4] one relevant assertion enough? [w2b] Yes. [w3] Does valuation have to be a top-tier significant risk to be relevant? [w3b] No, any identified RMM makes an assertion relevant.

## Map memos, minutes, and numbers (file)

```screen
strip 4
strip done 3 @fl0 Relevant assertions
# Read __@ti1 the numbers beside the minutes__
columns h=330 max=6 $ lines=1
- (legend) gray Year 1, in millions
- (legend) green Year 2, in millions
- @n1 Receivables | 4.0 | ((@n1b 5.4))
- @n2 Inventory | 3.1 | ((@n2b 4.5))
text @sal Sales stayed flat at __@sal2 $20.0 million__ in both years
--- @alw
# Receivables jumped, yet the allowance __@ti6=yellow stayed frozen__
table tight Kodiak Retail Co. | Year 1 | Year 2
- @al1 Accounts receivable | $4.0 million | ((@al1b $5.4 million))
- @al2 Credit-loss allowance | $120,000 | __@al2b=yellow $120,000__
- @al3 Bankrupt customer | None | __@al3b* $750,000 owed__
--- @days
# Inventory sits __@ti2 twice as long__
[left 38]
image warranty-fix 1:1 w=480
[right]
big Two more Year 2 clues
table tight Clue | Year 1 | Year 2
- @d1 Inventory days | 45 days | ((@d1b 95 days))
- @d2 New lease | None | __@d2b=yellow Unrecorded__
--- @map1
# The risk map: __@ti3 first two clues__
table tight Clue from file | Level | Account and assertion
- @m1 CEO dominates board | __@m1b* FS level__ | Overall audit responses
- @m2 $750k bankrupt buyer, // flat $120k allowance | Assertion | Receivables: __@m2b* valuation__
--- @map2
# The risk map: __@ti5 next two clues__
table tight Clue from file | Level | Account and assertion
- @m3 Inventory up to 95 days | Assertion | Inventory: __@m3b* valuation__
- @m4 December lease renewal // missing from ledger | Assertion | Leases and notes: // __@m4b* completeness__
--- @dir
# Measure __@ti4 the $630,000 allowance gap__
stack max=750 Bankrupt customer balance
- @r1 green 750 __@r1b $750,000__ ;; Owed by bankrupt buyer
stack max=750 Recorded credit-loss allowance
- @r2 gray 120 $120,000 ;; Leaves __@r2b* $630,000 gap__
--- @dir2
# Direction tells the team __@ti7 where to aim__
buckets h=190
- @wh1 ![worried] __@wh1b* Understated reserve // or liability__
  - @wh1c Points to __@wh1d* completeness // or valuation__
- @wh2 ![supermarket] __@wh2b* Overstated asset__
  - @wh2c Points to __@wh2d* existence // or valuation__
```

Step four: pull memos, minutes, and [ti1] numbers into one risk map. [fl0] Look at Kodiak's Year 2 balance sheet beside flat sales. [sal] Sales stayed flat at [sal2] $20 million both years. [n1] Yet receivables jumped 35%, from $4.0 million to [n1b] $5.4 million, [n2] and inventory climbed from $3.1 million to [n2b] $4.5 million. [alw] Now line receivables up against the allowance, which [ti6] stayed frozen. [al1] Receivables rose to [al1b] $5.4 million, [al2] yet the allowance stayed stuck at [al2b] $120,000 [al3] even though a bankrupt customer owes [al3b] $750,000. [days] Check two more operational clues. [d1] Inventory [ti2] sits twice as long, jumping from 45 days to [d1b] 95 days. [d2] And December board minutes approve a warehouse lease renewal that went [d2b] unrecorded. [map1] Map [ti3] the first two clues. [m1] The dominating CEO is [m1b] financial statement level, driving overall responses. [m2] The bankrupt customer and frozen allowance hit receivables [m2b] valuation. [map2] Now [ti5] the next two. [m3] Slow inventory at 95 days hits inventory [m3b] valuation, because items may need write-downs. [m4] And the missing lease renewal hits lease liabilities and disclosures for [m4b] completeness. [dir] Finally, [ti4] measure the gap. [r1] Against [r1b] $750,000 owed by a bankrupt buyer, [r2] a $120,000 allowance leaves a [r2b] $630,000 gap, well above materiality. [dir2] Naming direction tells the team [ti7] where to aim: [wh1] an [wh1b] understated reserve or liability [wh1c] points to [wh1d] completeness or valuation, [wh2] while an [wh2b] overstated asset [wh2c] points to [wh2d] existence or valuation.

## When a company cannot be audited (auditable)

```screen
strip done 4 @au0 Full risk map
# AICPA rules: __@ti5 two severe risks__ question the whole audit
buckets h=190
- @ov1 ![covered-eyes] __@ov1b* Management's integrity__
  - @ov1c Risk of misrepresentation // too severe to audit
- @ov2 ![lost-records] __@ov2b* Condition of records__
  - @ov2c Reliable evidence // unlikely to exist
--- @int1
# Auditability doubt 1: __@ti1 management's integrity__
[left 38]
image covered-eyes 1:1 w=480
[right]
big Severe financial statement level risk
list plain
- @b1 Officers gave __@b1d=yellow* altered invoices__ // to fake expenses last year
- @b1e Same officers __@b1f still control the books__
- @b1g An audit __@b1h=yellow cannot be conducted__
--- @rec2
# Auditability doubt 2: __@ti4 condition of records__
[left 38]
image lost-records 1:1 w=480
[right]
big Severe financial statement level risk
list plain
- @b2 Server crash wiped __@b2d=yellow* 8 months__ // of invoices, shipping, and payroll
- @b2e __@b2f No backup__ exists; only bank totals
- @b2g Sufficient evidence is __@b2h=yellow unlikely // to be available__
--- @cant
# Why __@ti2=yellow more testing__ cannot cure either one
[left 38]
image scope-limitation-locked-door 4:3 w=480
[right]
list
- (x@c1) @c1 More substantive testing // __@c1b=yellow draws on the same bad records__
- (x@c2) @c2 Senior staff __@c2b=yellow cannot recreate__ // destroyed source papers
- (x@c3) @c3 Written representations from // dishonest officers are __@c3b=yellow unreliable__
--- @act
# What the auditor __@ti3 does instead__
cards h=200
- @f1 ![lost-records] __@f1b* Records missing__ ;; Qualified opinion or // __@f1c* disclaimer of opinion__
- @f2 ![covered-eyes] __@f2b* Integrity failure__ ;; Disclaimer, or // __@f2c* withdraw__ where possible
text @std Guided by the standards on __@std2* opinion modifications__
```

One extreme case closes this chapter, and exams test it sharply. [au0] Most financial statement level risks are answered by changing how we run the audit. But AICPA standards warn of [ti5] two severe risks that question whether an audit can run at all: [ov1] [ov1b] management's integrity, [ov1c] where misrepresentation risk is too high, [ov2] and the [ov2b] condition of records, [ov2c] where reliable evidence is unlikely to exist. [int1] Picture [ti1] management's integrity first. [b1] Suppose a client's CEO and CFO handed the auditor [b1d] altered vendor invoices last year to fake expenses, [b1e] and those same officers [b1f] still control the books. [b1g] An audit [b1h] cannot be conducted. [rec2] Now picture the [ti4] condition of the records. [b2] A server crash wiped [b2d] eight months of invoices, shipping logs, and payroll, [b2e] with [b2f] no backup and only rebuilt bank totals. [b2g] Sufficient evidence is [b2h] unlikely to be available. [cant] Why can't [ti2] more testing fix either one? [c1] Substantive tests still [c1b] draw on the same tainted people or broken records. [c2] Experienced staff [c2b] cannot recreate destroyed source documents. [c3] And written representations from officers who already falsified invoices are [c3b] unreliable. [act] Here is what the auditor [ti3] does instead, [std] following the standards on [std2] opinion modifications. [f1] When [f1b] records are destroyed, evaluate a qualified opinion or a [f1c] disclaimer of opinion. [f2] When [f2b] integrity concerns prevent an audit, evaluate a disclaimer or [f2c] withdrawing wherever withdrawal is possible.

## From raw clues to a risk map (recap)

```screen
strip off
# Read a company, name its risks
recap
- @r1 :filter: Business risk | Focus on facts that __@z1* misstate statements__
- @r2 :layers: Two levels | __@z2* FS level__ is pervasive; __@z2b* assertion__ is one item
- @r3 :shield-alert: Weak controls | __@z3* Year-end__, substantive tests, more sites
- @r4 :target: Relevant | Assertion with an __@z4* identified RMM__
- @r5 :folder-check: Significant | Account with __@z5* at least one__ relevant assertion
- @r6 :lock: Auditability | Severe gaps: __@z6* disclaim or withdraw__
```

So here's how you read a company and name its risks. [r1] Filter business risks first: focus on facts that could actually [z1] misstate the financial statements. [r2] Separate [z2] financial statement level risks, which are pervasive, from [z2b] assertion-level risks, which target one account and assertion. [r3] When the control environment is weak, respond overall: work at [z3] year-end, rely more on substantive tests, visit more locations, and assign experienced staff. [r4] An assertion is relevant when it has an [z4] identified RMM: reasonably possible and potentially material. [r5] An account is significant when it has [z5] at least one relevant assertion. [r6] And when severe integrity or record failures prevent a real audit, more testing won't cure it: evaluate a [z6] disclaimer or withdrawal.

## Where to go next (outro)

Naming the exact level, account, and assertion turns a thick stack of client memos into a sharp audit plan. [links] The full chapter is free on cpabear.com, along with practice questions and a simulation. [next] In the next video, we zoom in on the risks at the very top of the scale, what a significant risk forces you to do, and the stand-back check on every material item you left off the list. [date] See you there.
