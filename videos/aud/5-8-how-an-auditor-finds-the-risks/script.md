---
number: 5.8
title: How an auditor // finds the risks
subtitle: Inquiry, analytics, observation, and the team's brainstorm
bear: lantern
voice: Rob
spoken: shine
strip: Inquiry | Analytics | Observe | Discuss
links: Risk Assessment Procedures: the chapter, practice questions, and a simulation
---

## How an audit finds where to look (hook)

```screen
# An audit starts by __@ti1 finding the risks__
[left 38]
image magnifier 1:1 w=480
[right]
big A __@mod* risk-based audit__
list plain
- @equ Never test every account // __@equ2 the same way__
- @con Put the most work where // a mistake is __@b2* most likely__
--- @goal
# Understand the business to __@ti4 spot RMM__
cards h=190
- @u1 ![office] __@u1b The entity__ ;; Operations // and environment
- @u2 ![notes] __@u2b The framework__ ;; How GAAP // applies here
- @u3 ![checklist] __@u3b Internal control__ ;; How numbers // are checked
text @rmm Goal: identify each __@rmm2* risk of material misstatement (RMM)__
--- @four
# __@ti2 Four ways__ an auditor finds them
cards h=175
- @f1 ![boss] __@f1b* Inquiry__ ;; Ask inside // the company
- @f2 ![ai-schedule-magnifier] __@f2b* Analytics__ ;; Scan high-level // data
- @f3 ![warehouse] __@f3b* Observe // and inspect__ ;; Watch floors, // read papers
- @f4 ![audit-team-brainstorm] __@f4b* Team // discussion__ ;; Pool what // we know
--- @lim
# Required in every audit, __@ti3=yellow never enough alone__
[left 38]
image checklist 1:1 w=460
[right]
list
- (v@req) @req Required under both __@ai AICPA__ // and __@pc PCAOB__ standards
- (v@whr) @whr They tell you __@whr2* where to look__
- (x@suf) @suf They __@suf2=yellow* never provide enough evidence__ // for the opinion by themselves
```

Before an auditor confirms a balance or counts a warehouse, the auditor has to [ti1] find the risks. [mod] A modern audit is risk-based. [equ] You don't test every account [equ2] the same way. [con] Instead, you put the most work where a material mistake is [b2] most likely. [goal] Risk assessment procedures give you the foundation to [ti4] spot RMM. You learn [u1] [u1b] the entity and its environment, [u2] [u2b] the financial reporting framework, and [u3] [u3b] its internal control, [rmm] so you can identify each [rmm2] risk of material misstatement, or RMM. [four] You use [ti2] four tools to find those risks. [f1] [f1b] Inquiry asks people across the company. [f2] [f2b] Analytical procedures scan high-level numbers for odd patterns. [f3] [f3b] Observation and inspection tour facilities and read real papers. [f4] And the [f4b] engagement team discussion pools what the auditors know. [lim] [req] Every audit under [ai] AICPA or [pc] PCAOB rules requires these steps. [whr] They tell you [whr2] where to look. [suf] But [ti3] they're never enough alone: they do [suf2] not give sufficient appropriate evidence for an opinion. [title] In this video, we'll [meet] meet one client, [ask] ask people beyond management, [analytics] scan a full year of daily sales, [look] walk the warehouse and read board minutes, [discuss] sit in on the team's brainstorm, and [contrast] tell risk assessment apart from further audit tests.

## Meet Grizzly Electronics Inc. (meet)

```screen
# One company, __@ti1 one Year 2 audit__
[left 38]
image office 1:1 w=480
[right]
big Grizzly Electronics Inc.
list plain
- @biz Sells __@biz2 home audio gear__ to // distributors and online
- @non A private nonissuer under // __@gaas* AICPA GAAS__
- @rev Year 2 revenue: __@rev2 $25 million__ // Materiality: __@mat $500,000__
--- @why
strip 1
# Why asking management __@ti2=yellow is not enough__
[left 38]
image boss 1:1 w=480
[right]
big Management prepares the statements
list plain
- @ind Its answers are __@ind2=yellow* not independent__ // of the numbers we audit
- @own Management may overlook or // __@own2 downplay__ its own errors
--- @oth
# Other people know what __@ti3 management skips__
[left 38]
image salesperson 1:1 w=480
[right]
list plain
- @hid Staff in sales, IT, and legal // see __@hid2 day-to-day reality__
- @so Standards direct inquiry // __@so2* across the whole entity__
```

We'll follow [ti1] one Year 2 audit from planning to the team meeting. Grizzly Electronics Inc. [biz] sells [biz2] home audio gear to distributors and online shoppers. [non] It's a private company, so our firm, Bear and Partners, follows [gaas] AICPA Generally Accepted Auditing Standards, or GAAS. [rev] Year 2 revenue is [rev2] $25 million, and overall materiality is [mat] $500,000. [why] Step one is inquiry. We always ask the CFO how the year went, but stopping with management [ti2] is not enough. [ind] Management prepares the financial statements, so its answers are [ind2] not independent of the numbers we're testing. [own] Even honest officers can overlook or [own2] downplay their own mistakes. [oth] Meanwhile, other people inside the company know what [ti3] management skips. [hid] Staff in sales, IT, and legal see [hid2] day-to-day reality up close. [so] So auditing standards direct us to ask others [so2] across the whole entity whenever they can help us spot a risk.

## Ask beyond management (ask)

```screen
# Two people, __@ti1 two different stories__
buckets h=200
- @cfo ![boss] The CFO
  - @c1 "Sales terms __@c1b did not change__ // in Year 2"
- @sal ![salesperson] The sales director
  - @s1 Distributors got a __@s1b* right of return__ // through March of Year 3
--- @ret
# Why one side answer creates a __@ti5 revenue RMM__
timeline 9..16 pad=0
- @y2 year gray 9..12 Year 2
- @y3 year green 12..16 Year 3
- @dec 12 w=300 December 31 ;; Year 2 sales recorded
- @mar 15 w=300 __@mar2 March 31__ ;; Return right ends
- @win span green 12..15 __@win2* Unsold speakers can come back__
text @rmr Right of return changes how much revenue // Grizzly Electronics Inc. can __@rmr2* recognize in Year 2__
--- @six1
# AICPA rules: ask __@ti2 governance and accounting__
table tight Who you ask | What they can tell you
- @g1 __@g1b* Those charged // with governance__ | The environment where the // statements are prepared
- @g2 __@g2b* Internal audit__ | Control work, and whether // management __@g2c fixed findings__
- @g3 __@g3b* Complex-transaction // staff__ | Whether accounting policies fit // __@g3c unusual deals__
--- @six2
# And three groups __@ti3 outside accounting__
cards h=190
- @p1 ![lawyer] __@p1b* Legal counsel__ ;; Lawsuits, permits, // joint ventures, // __@p1c contract terms__
- @p2 ![salesperson] __@p2b* Sales and // marketing__ ;; Strategies, trends, // __@p2c customer deals__
- @p3 ![system-setup] __@p3b* IT staff__ ;; System changes, // failures, and // __@p3c* IT risks__
--- @itf
# Look what __@ti4 three quick calls__ uncovered
doc Planning inquiry notes ;; Grizzly Electronics Inc., Year 2
- @n1 Sales director | Right of return through March of Year 3
- @n2 __@n2b IT director__ | New billing system __@n2c=yellow went live November 1__
- @n3 __@n3b In-house counsel__ | Warranty dispute and __@n3c joint venture terms__
--- @lgl
# Exam trap: __@ti6 who knows legal terms__?
[left 38]
image lawyer 1:1 w=480
[right]
big Lawsuits, permits, and joint ventures
list
- (v@l1) @l1 __@l1b* In-house legal counsel__
- (x@l2) @l2 Not internal audit __@l2b (controls only)__
- (x@l3) @l3 Not sales staff __@l3b (customer deals only)__
```

Watch what happens when we ask outside the CFO's office. [cfo] Grizzly's CFO tells us that [c1] customer sales terms [c1b] didn't change in Year 2. [sal] Then we talk with the sales director. [s1] She mentions that to hit a sales target, the team gave large distributors a [s1b] right of return through March of Year 3. That's [ti1] two people, two different stories. [ret] Follow why that one comment creates a [ti5] revenue RMM. [y2] [dec] Sales are booked by December 31 of Year 2, [y3] [mar] but distributors can return unsold speakers until [mar2] March 31 of Year 3. [win] Because [win2] those goods can come back, [rmr] rights of return directly affect how much revenue Grizzly can [rmr2] recognize in Year 2. [six1] AICPA standards lay out six groups beyond management, starting with [ti2] governance and accounting. [g1] [g1b] Those charged with governance describe the environment where the statements are prepared. [g2] [g2b] Internal audit covers its control work and whether management [g2c] fixed its findings. [g3] And [g3b] staff who record complex transactions know if accounting policies fit [g3c] unusual deals. [six2] Next are three groups [ti3] outside accounting. [p1] [p1b] In-house legal counsel knows lawsuits, legal compliance, suspected fraud, warranties, joint ventures, and [p1c] contract terms. [p2] [p2b] Sales and marketing staff know strategies, trends, and [p2c] customer deals. [p3] And [p3b] IT staff know system changes, control failures, and [p3c] IT risks. [itf] At Grizzly, [ti4] three calls pay off fast. [n1] Sales flagged return rights. [n2] The [n2b] IT director tells us a new billing system [n2c] went live November 1. [n3] And [n3b] in-house counsel explains a warranty dispute and [n3c] joint venture terms. [lgl] Watch the classic exam trap on [ti6] who knows legal terms. [l1] Pending lawsuits, environmental permits, and joint venture agreements go to [l1b] in-house legal counsel. [l2] Internal audit covers [l2b] controls, [l3] and sales covers [l3b] customer deals.

## Scan the whole year with analytics (analytics)

```screen
strip 2
strip done 1 @an0 Return rights + new billing
# __@ti1 Analytical procedures__ scan high-level data
[left 38]
image ai-schedule-magnifier 4:3 w=480
[right]
big Planning analytics
list plain
- @hi Compare high-level amounts to // spot __@hi2* unusual relationships__
- @vis Flag accounts where a mistake // is __@vis2 more likely__
--- @ada
# Today, __@ti5 audit data analytics__ scan it all
stack max=100 Traditional sample
- @trd gray 10 10% ;; A slice of the year
stack max=100 Audit data analytics
- @pop green 100 __@pop2* 100% of daily sales__ ;; Whole population
text @flx Charts point straight to __@flx2 higher-risk transactions__
--- @day
# Daily sales __@ti2=yellow triple in the last week__
chart h=580 x=1..12 y=0..240000:60000 $ xt="1 Jan, 4 Apr, 7 Jul, 10 Oct, 12 Dec"
- @ln line dark 1,68000 3,66000 6,65000 9,68000 11,72000 11.7,78000 dur=2.2
- @sp line green 11.7,78000 12,210000 dur=1.0
- @norm! note 4.5,108000 ;; Normal: ~$68,000 a day
- @pk! (ring@pk2) dot green 12,210000 at=8.7,210000 ;; $210,000 a day
- @wk! arrow 8.7,156000 11.85,145000 ;; Last week of December
--- @qtr
# Quarter four jumps __@ti3 $2.4 million__
columns h=420 max=10 $ lines=1
- (legend) gray Year 1 sales, in millions
- (legend) green Year 2 sales, in millions
- @q1 Q1 | 5.4 | 5.6
- @q2 Q2 | 5.5 | 5.5
- @q3 Q3 | 5.6 | 5.7
- @q4 Q4 | 5.8 | ((@q4b 8.2))
--- @what
# What the spike __@ti4 does and does not prove__
fork
- @k1 Does the spike point to __@k1b* higher RMM__? ;; Late-December revenue cutoff and returns | @k1+0.8 No > No risk found
- @k2 (no) Does it __@k2b=yellow prove fraud__ or support // the opinion by itself? | @k3 No > __@k3b=yellow* Must test further__
- (end) Opinion supported
```

Step two is [ti1] analytical procedures. [an0] Inquiry gave us return rights and a November billing switch. [hi] Now we scan high-level numbers to catch [hi2] unusual relationships and [vis] flag accounts where mistakes are [vis2] more likely. [ada] More and more, auditors run [ti5] audit data analytics. [trd] Instead of checking only a small slice, [pop] they scan [pop2] whole populations of transactions, [flx] and visualizations point straight to [flx2] higher-risk transactions. [day] Here's Grizzly's daily sales chart across Year 2. [ln] From January through November, sales stay steady [norm] near $68,000 a day. [sp] Then in the [wk] last week of December, [pk] sales [ti2] triple to [pk2] $210,000 a day. [qtr] Compare the four quarters with Year 1. [q1] Quarter one is $5.6 million. [q2] Quarter two is $5.5 million. [q3] Quarter three is $5.7 million. [q4] Then quarter four leaps from $5.8 million to [q4b] $8.2 million, a [ti3] $2.4 million jump, taking Year 2 to $25 million. [what] Watch what that spike [ti4] does and doesn't prove. [k1] Does it flag [k1b] higher RMM in late-December cutoff and returns? Yes. [k2] Does it [k2b] prove fraud or support an opinion by itself? [k3] No. Planning analytics show where to look, so we still [k3b] must perform further audit procedures.

## Watch the floor, read the papers (look)

```screen
strip 3
strip done 2 @ob0 Late-December spike
# __@ti1 Observation__: tour the facility yourself
[left 38]
image warehouse 1:1 w=480
[right]
big Grizzly Electronics Inc. warehouse
list plain
- @w1 We tour the __@w1b shipping floor__ // on December 31
- @w2 __@w2b $900,000__ of distributor pallets // still sit by the dock
- @w3 Almost __@w3b=yellow* twice materiality__ // ($500,000)
--- @ins
# __@ti2 Inspection__: start with the board minutes
[left 57]
doc Board minutes ;; Grizzly Electronics Inc., October of Year 2
- @m1 Agenda item 4 | Year 2 __@m1b* sales volume bonus__ approved
- @m1c Bonus trigger | Hit __@m1d $25 million__ in Year 2 sales
[right]
note @m1e Why it matters ;; Gives managers __@m1f=yellow strong pressure__ // to push December sales
--- @man
# Read __@ti4 business plans and manuals__, too
[left 36]
image notes 1:1 w=440
[right]
table tight What else we read | What we found
- @m2 __@m2b Business plans__ | Push into new distributors
- @m3 __@m3b Policy manuals__ | Still describe old billing
--- @link
# Three clues, __@ti3 one clear picture__
svg h=380
<trail y="150" stops="t1 190, t2 610, t3 1020, t4 1430" />
<g data-at="t1"><icon name="message-circle" x="190" y="34" size="76" /><text x="190" y="232" text-anchor="middle" font-weight="500" hl="t1b">Inquiry</text><text class="ax" x="190" y="288" text-anchor="middle">Return rights</text><text class="ax" x="190" y="336" text-anchor="middle">and new billing</text></g>
<g data-at="t2"><icon name="chart-line" x="610" y="34" size="76" /><text x="610" y="232" text-anchor="middle" font-weight="500" hl="t2b">Analytics</text><text class="ax" x="610" y="288" text-anchor="middle">Last-week</text><text class="ax" x="610" y="336" text-anchor="middle">sales spike</text></g>
<g data-at="t3"><icon name="eye" x="1020" y="34" size="76" /><text x="1020" y="232" text-anchor="middle" font-weight="500" hl="t3b">Observe</text><text class="ax" x="1020" y="288" text-anchor="middle">Pallets still</text><text class="ax" x="1020" y="336" text-anchor="middle">on the dock</text></g>
<g data-at="t4"><icon name="target" x="1430" y="34" size="76" /><text x="1430" y="232" text-anchor="middle" font-weight="500" hl="t4b*">The RMM</text><text class="ax" x="1430" y="288" text-anchor="middle">Revenue cutoff</text><text class="ax" x="1430" y="336" text-anchor="middle">and returns</text></g>
```

Step three is [ti1] observation and inspection. [ob0] Analytics flagged that late-December spike. [w1] So we walk Grizzly's [w1b] shipping floor on December 31. [w2] Beside the loading dock sit [w2b] $900,000 of distributor speaker pallets still waiting for trucks. [w3] That's almost [w3b] twice our $500,000 materiality. [ins] Next comes [ti2] inspection: reading real company papers. [m1] The October board minutes approve a [m1b] sales volume bonus [m1c] that kicks in at [m1d] $25 million, [m1e] creating [m1f] strong pressure to book late December sales. [man] We also read [ti4] business plans and policy manuals. [m2] The [m2b] business plan pushes into new distributors, [m3] and the [m3b] policy manuals still describe the old billing software from before November 1. [link] Look how [ti3] three clues lock into one picture. [t1] [t1b] Inquiry gave us return rights and a billing switch. [t2] [t2b] Analytics exposed a last-week sales surge. [t3] [t3b] Observation and inspection turned up unshipped pallets and a volume bonus. [t4] Together, they pin down [t4b] our RMM: revenue cutoff and sales returns.

## The engagement team's brainstorm (discuss)

```screen
strip 4
strip done 3 @ds0 Pallets + bonus plan
# The one procedure __@ti1 among the team itself__
[left 42]
image audit-team-brainstorm 5:4 w=520
[right]
big Engagement team discussion
list plain
- @one Performed __@one2* among team members__ // themselves
- @who Led by the __@who2* engagement partner__ // with key members
- @iss Required under __@ai2 AICPA__, and // similarly under __@pc2 PCAOB__
--- @two
# __@ti2 Two topics__ AICPA rules require
buckets h=200
- @tp1 ![notes] __@tp1b* The framework__
  - @tp1c How U.S. GAAP applies // to Grizzly Electronics Inc.
- @tp2 ![audit-team-brainstorm] __@tp2b* Susceptibility to RMM__
  - @tp2c Material misstatement from // __@tp2d* error OR fraud__
--- @err
# Never __@ti6=yellow fraud only__
table tight What belongs in the discussion? | Required?
- @er1 How U.S. GAAP applies to return rights | ((@er1b Yes))
- @er2 How __@er2b* honest errors__ could misstate revenue | ((@er2c Yes))
- @er3 How __@er3b* fraud__ could misstate revenue | ((@er3c Yes))
- @er4 Wait until risks are already assessed | __@er4b=yellow* No__: it comes early
--- @pool
# Pool what __@ti3 each person knows__
table tight Team member | What they add to the room
- @r1 Engagement partner | Prior-year history and __@r1b pressure points__
- @r2 __@r2b* IT specialist__ | November 1 billing switch // needs __@r2c conversion testing__
- @r3 Audit senior | Plans cutoff around __@r3b Nov 1 and Dec 31__
- @r4 Audit manager | Links pallets to __@r4b return reserves__
--- @att
# Does __@ti4 everyone__ have to attend?
stairs
- @q1 Did the partner and key // members hold the discussion? | @q1+1.0 No > Required early
- @q2 Did two staff join later // for cash and payables? | @q2+1.0 No > Everyone attended
- @q3 (end) __@q3b* Partner decides__ what // to communicate to them
--- @when
# Early to start, __@ti5 ongoing all audit__
timeline 0..12
- @e1 1.5 w=320 __@e1b* Planning__ ;; Meet early to // identify risks
- @e2 5.5 w=320 Interim ;; Share new // __@e2b system findings__
- @e3 9.5 w=320 Year-end ;; Update on // __@e3b dock pallets__
- @e4 span green 1.5..11.5 __@e4b* Keep sharing risk findings__ as the audit unfolds
```

Step four is the engagement team discussion. [ds0] We bring our notes, our spike, and our pallets to the table. [one] This is the one risk assessment procedure the audit team performs [ti1] [one2] among its own members. [who] The [who2] engagement partner and other key team members sit down together. [iss] [ai2] AICPA standards require it for nonissuers, and [pc2] PCAOB standards require a similar discussion for issuers. [two] Under AICPA rules, the team must discuss [ti2] two things. [tp1] First, [tp1b] how the financial reporting framework applies [tp1c] to Grizzly's facts and contract terms. [tp2] Second, [tp2b] how susceptible the statements are to [tp2c] material misstatement, whether from [tp2d] error or fraud. [err] Watch two exam traps here: the discussion is [ti6] never fraud only. [er1] You cover how GAAP applies to return rights, [er1b] yes, [er2] [er2b] honest errors [er2c] that could hit revenue, [er3] and [er3b] fraud risks [er3c] right beside them. [er4] And you don't wait until risks are documented; [er4b] it comes early because it helps you find them. [pool] The point is to pool what [ti3] each person knows so one person's clue helps another. [r1] The partner shares prior-year history and [r1b] pressure points. [r2] The firm's [r2b] IT specialist flags the November 1 billing launch and [r2c] conversion risks. [r3] Hearing that, the revenue senior plans cutoff around [r3b] November 1 and December 31. [r4] And the manager links those dock pallets to [r4b] return reserves. [att] Next question: does [ti4] everyone have to attend? [q1] No. Once the partner and key members hold the discussion, [q2] suppose two staff auditors join Bear and Partners next week to audit cash and payables. They don't need a separate brainstorm. [q3] The [q3b] engagement partner decides which matters to communicate to them. [when] Finally, remember it's [ti5] ongoing. [e1] The team meets [e1b] early in planning, [e2] shares [e2b] interim system discoveries, [e3] updates for [e3b] year-end dock pallets, [e4] and [e4b] keeps sharing risk findings throughout the audit.

## Risk assessment or further test? (contrast)

```screen
strip done 4 @cn0 Pooled risk plan
# __@ti1 Two jobs__, two kinds of procedures
buckets h=180
- @ra ![ai-schedule-magnifier] __@ra2* Risk assessment__
  - @ra3 Find __@ra3b where__ a mistake is likely
  - @ra4 Ask, analyze, observe, discuss
- @fp ![postbox] __@fp2* Further audit procedures__
  - @fp3 __@fp3b Respond__ and gather evidence
  - @fp4 Control tests, substantive tests
--- @sort1
# Sort __@ti2 the first two__ procedures
table tight Procedure | Which kind is it?
- @s1 Charting daily sales for the year | __@s1b* Risk assessment__ (analytics)
- @s2 Confirming year-end receivables | __@s2b* Further__: substantive test of details
--- @sort2
# Now sort __@ti4 the next two__
table tight Procedure | Which kind is it?
- @s3 Recalculating fixed-asset depreciation | __@s3b* Further__: substantive test of details
- @s4 Reperforming monthly bank reconciliations | __@s4b* Further__: test of controls
--- @why2
# Why the line __@ti3 matters so much__
list numbers
- @w1 __@w1b Risk assessment__ ;; Points to Grizzly Electronics Inc.'s // revenue cutoff and returns
- @w2 __@w2b Further procedures__ ;; Confirm distributor terms and // vouch December shipments
- @w3 __@w3b* Audit opinion__ ;; Needs __@w3c* further procedures__, // never risk assessment alone
```

The exam loves asking you to separate [ti1] risk assessment from further audit procedures. [cn0] Once our team finishes pooling its risk plan, we cross that line. [ra] [ra2] Risk assessment procedures [ra3] find [ra3b] where a mistake is likely: [ra4] inquiry, analytics, observation, inspection, and the team discussion. [fp] [fp2] Further audit procedures [fp3] [fp3b] respond to those risks and build evidence: [fp4] tests of controls and substantive procedures. [sort1] Let's sort [ti2] the first two procedures. [s1] Charting daily sales across the year to spot spikes? That's [s1b] risk assessment, a high-level analytical procedure. [s2] Confirming year-end receivables with customers? That's a [s2b] further audit procedure, a substantive test of details. [sort2] Now [ti4] the next two. [s3] Recalculating depreciation for a sample of fixed assets? Again, a [s3b] substantive test of details. [s4] Reperforming monthly bank reconciliations to see if the control worked? That's a [s4b] test of controls, also a further audit procedure. [why2] Keep [ti3] that boundary sharp. [w1] [w1b] Risk assessment points Bear and Partners straight to Grizzly's late-December revenue and return rights. [w2] [w2b] Further procedures test those numbers directly. [w3] And an [w3b] audit opinion always rests on [w3c] further procedures, never risk assessment alone.

## Four ways to find the risks (recap)

```screen
strip off
# How an auditor finds the risks
recap
- @r1 :message-circle-question: Inquiry | Ask __@z1* beyond management__: legal, sales, IT
- @r2 :chart-line: Analytics | Scan __@z2* whole populations__ for odd spikes
- @r3 :eye: Observe and inspect | Tour facilities; read __@z3* minutes and plans__
- @r4 :users: Team discussion | Cover __@z4* GAAP, error, and fraud__ early
- @r5 :user-check: Absent staff | The __@z5* partner decides__ what to share
- @r6 :shield-alert: Not enough alone | __@z6* Further procedures__ support the opinion
```

So here's how an auditor finds the risks before testing a single balance. [r1] Start with inquiry, and ask [z1] beyond management: legal counsel, sales, IT, internal audit, and governance. [r2] Run planning analytics, or audit data analytics across [z2] whole populations, to catch unusual spikes. [r3] Observe the floor and inspect [z3] minutes, plans, and manuals to verify what you heard. [r4] Hold the team discussion early to cover [z4] GAAP, error, and fraud, and keep sharing all audit long. [r5] Not everyone has to attend: the [z5] partner decides what to pass along to absent staff. [r6] And remember, risk assessment says where to look, while [z6] further procedures support your opinion.

## Where to go next (outro)

Finding the clues is half the battle; turning each clue into the right risk comes next. [links] The full chapter is free on cpabear.com, along with practice questions and a simulation. [next] In the next video, we open a company's memos, board minutes, and trial balance numbers, and turn every clue into the right level, account, and assertion. [date] See you there.
