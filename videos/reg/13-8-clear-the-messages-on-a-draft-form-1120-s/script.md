---
number: 13.8
title: Clear the messages // on a draft Form 1120-S
subtitle: The software tells you where to look, not what to do
bear: idea
voice: Rob
spoken: shine
strip: Gain | Gift | Depreciation | Officer's pay | Schedule M-1 | Schedule L
links: The chapter on reviewing these forms, with exercises, and a simulation
---

## What the messages are for (hook)

```screen
# Tax software checks a draft, and __@ti1 sends messages__
[left 40]
image laptop 1:1 w=500
[right]
list plain
- @h1 A message tells you __@h1b* where to look__
- @h2 It does not tell you __@h2b=yellow* what to do__
- @h3 That is __@h3b the reviewer's job__
--- @gao
# Most of these returns __@ti2 had a mistake__
stack @g1 max=100 S corporation returns for __@g0 2003 and 2004__
- @g1 dark 68 __@g1b* About 68%__ ;; Misreported at least one item
- @g1 gray 32 The rest
text @g2 Even a small mistake __@g2b counts here__
small Government Accountability Office (GAO), report on S corporations, December 2009
--- @q0
# What went wrong __@ti3 most often__?
[left 38]
image receipts 1:1 w=480
[right]
text @q1 "The most frequent errors involved // __@q2=line deducting ineligible expenses__"
list plain
- @q3 A deduction for something // that __@q3b=yellow does not qualify__
- @q4 We will find one of those, too
small GAO, report on S corporations, December 2009
```

Before a tax return goes out, software checks the draft, and it [ti1] sends you messages. [h1] A message tells you [h1b] where to look. [h2] It doesn't tell you [h2b] what to do. [h3] That's [h3b] the reviewer's job, and it matters. [gao] In 2009, the Government Accountability Office, or GAO, reported on S corporation returns for [g0] tax years 2003 and 2004. It found that most of them [ti2] had a mistake. [g1] [g1b] About 68% misreported at least one item. [g2] A small mistake [g2b] counts here, too, but that's still about two out of three. [q0] And what went wrong [ti3] most often? [q1] It said that the most frequent errors involved [q2] "deducting ineligible expenses". [q3] That's a deduction for something that [q3b] doesn't qualify. [q4] We'll find one of those, too. [title] In this video, we'll see [steps] how to work a message, and [draft] what's in the draft. Then we'll [move] move a gain and a gift, [dep] split the depreciation, and [pay] look for an owner's pay. We'll [mone] make two totals agree, [sched] balance the balance sheet, [after] and see what changes for the owners.

## How to work a message (steps)

```screen
# There are __@ti1 two kinds__ of messages
buckets h=220
- @v ![scale] __@v+0.4* A validation check__
  - @v1 Does the return __@v1b agree with itself__?
  - @v2 Two totals do not match
- @d ![magnifier] __@d+0.4* A diagnostic__
  - @d1 Is something __@d1b in a strange place__?
  - @d2 A gift, with the business expenses
--- @tr
# Work each one in __@ti2 four steps__
svg h=330
<trail y="170" stops="s1 170, s2 600, s3 1030, s4 1440" />
<g data-at="s1"><icon name="scan-text" x="170" y="46" size="80" /><text x="170" y="242" text-anchor="middle" font-weight="500" hl="s1b">Read it</text><text class="ax" x="170" y="290" text-anchor="middle">Find the amount</text></g>
<g data-at="s2"><icon name="search" x="600" y="46" size="80" /><text x="600" y="242" text-anchor="middle" font-weight="500" hl="s2b">Trace it</text><text class="ax" x="600" y="290" text-anchor="middle">To a record</text></g>
<g data-at="s3"><icon name="split" x="1030" y="46" size="80" /><text x="1030" y="242" text-anchor="middle" font-weight="500" hl="s3b">Place it</text><text class="ax" x="1030" y="290" text-anchor="middle">Where the rule puts it</text></g>
<g data-at="s4"><icon name="wrench" x="1440" y="46" size="80" /><text x="1440" y="242" text-anchor="middle" font-weight="500" hl="s4b">Fix it</text><text class="ax" x="1440" y="290" text-anchor="middle">And run it again</text></g>
text @lv Was it already right? Leave it, and __@lv2* write a note__
```

There are [ti1] two kinds of messages. [v] A validation check asks if the return [v1] [v1b] agrees with itself. [v2] Two totals that don't match, for example. [d] A diagnostic asks if [d1] something is [d1b] in a strange place, [d2] such as a gift to charity with the business expenses. Neither one gives you the answer. [tr] So work each message in [ti2] four steps. [s1] [s1b] Read it, and find the amount. [s2] [s2b] Trace that amount to a record, like a bill, or a payroll report. [s3] [s3b] Place it where the rule puts it. [s4] And [s4b] fix it, and run the checks again. [lv] If it was already right, leave it, and [lv2] write a note that says why.

## The draft, and six messages (draft)

```screen
# Grizzly Inc. __@ti1 makes violins__
[left 46]
image violin-shop 4:3 w=620 | @si Silas | @we Wendy
[right]
big @co An S corporation
list plain
- @si Silas runs it, // and __@si2 owns 60%__
- @we Wendy is a CPA: // __@we2* she reviews the draft__
--- @p0
# The draft says __@ti2 $200,000__
doc Draft Form 1120-S for 2026 ;; Grizzly Inc., page 1
- @p1 Sales | 800,000
- @p1 Cost of goods sold | (300,000)
- @p2 Line 5, other income | 14,000
- @p2 Line 7, compensation of officers | 0
- @p2 Line 8, salaries and wages | (210,000)
- @p2 Line 14, depreciation | (55,000)
- @p2 Line 20, other deductions | (49,000)
- (total) @p3 Ordinary business income | ((@p3b=black $200,000))
--- @m0
# And there are __@ti3 six messages__
list numbers
- @m1 A gain is in other income
- @m2 A gift is in other deductions
- @m3 Section 179 is in depreciation
- @m4 No officer has any pay
- @m5 Two totals are $3,000 apart
- @m6 The balance sheet does not balance
```

[co] Grizzly is an S corporation that [ti1] makes violins. [si] Silas runs it, and he [si2] owns 60% of the stock. [we] Wendy is a CPA, and [we2] she's reviewing the draft of its 2026 return. [p0] Here's page 1. [p1] It starts with $800,000 of sales. [p2] Then there's some other income, and the deductions. [p3] And it ends with ordinary business income, [p3b] [ti2] $200,000. [m0] The software has [ti3] six messages. [m1] A gain is in other income. [m2] A gift is in other deductions. [m3] Section 179 expense is in the depreciation. [m4] No officer has any pay. [m5] Two totals are $3,000 apart. [m6] And the balance sheet doesn't balance. Let's take them one at a time.

## A gain and a gift (move)

```screen
strip 1
# Message 1: __@ti1 a gain__ in other income
[left 38]
image shares 1:1 w=460
[right]
table A sale of stock |
- @a1 Sold for | $24,000
- @a2 It cost | (10,000)
- (total) @a3 Gain on line 5 | ((@a3b $14,000))
text @a4 Held four years, as an investment: // __@a4b* a long-term capital gain__
--- @b0
# It belongs __@ti2 on Schedule K__
strip 1
table | Draft | Correct
- @b1 Page 1, line 5: other income | $14,000 | ((@b1b=black 0))
- @b2 Schedule K, line 8a: long-term gain | 0 | ((@b2b $14,000))
- (total) @b3 Ordinary business income | $200,000 | ((@b3b $186,000))
text @b4 The owners __@b4b* use their own rates__, and their own gains and losses
strip done 1 @b3+1 -$14,000
--- @c0
# Message 2: __@ti3 a gift__ in other deductions
strip 2
[left 38]
image donation-jar 1:1 w=460
[right]
big @c1 $6,000 to a school's music program
list plain
- @c2 An S corporation takes __@c2b=yellow* no charitable deduction__
- @c3 Its owners do, // __@c3b* each with their own limits__
--- @d0
# Without that deduction, page 1 __@ti4 goes up__
strip 2
table | Draft | Correct
- @d1 Page 1, line 20: other deductions | $6,000 | ((@d1b=black 0))
- @d2 Schedule K, line 12a: cash gifts | 0 | ((@d2b $6,000))
- (total) @d3 Ordinary business income | $186,000 | ((@d3b $192,000))
text @d4 The gain made page 1 __@d4b=yellow* too high__, and the gift made it __@d4c=yellow* too low__
strip done 2 @d3+1 +$6,000
```

Message 1 says that there's [ti1] a gain in other income. Wendy goes to the broker's statement. [a1] Grizzly sold some stock for $24,000, [a2] and it had cost $10,000. [a3] So that's the [a3b] $14,000. [a4] It held the stock for four years, as an investment, so it's [a4b] a long-term capital gain. [b0] And a capital gain belongs [ti2] on Schedule K, on a line of its own. [b4] Each owner may have [b4b] a different rate, and other gains and losses to put with it. [b1] So page 1 [b1b] loses the gain, [b2] and Schedule K [b2b] gets it. It goes on Schedule D, too. What else moves? [b3] Ordinary business income falls to [b3b] $186,000. [c0] Message 2 is [ti3] a gift. [c1] There's a receipt from a public school, for $6,000 to its music program. [c2] But an S corporation [c2b] never takes a charitable deduction. [c3] Its owners do, [c3b] and each of them has their own limits. [d0] So [d1] page 1 [d1b] loses the gift, [d2] and it goes on [d2b] line 12a of Schedule K. This time, page 1 [ti4] goes up, because it has one deduction less. [d3] It's [d3b] $192,000. [d4] So one mistake made the income [d4b] too high, and the other made it [d4c] too low.

## Two parts of the depreciation (dep)

```screen
strip 3
# Message 3: __@ti1 Section 179__ in depreciation
[left 40]
image wood-carver 1:1 w=500
[right]
list plain
- @e1 In 2026, Grizzly Inc. bought // __@e1b a machine that carves wood__
- @e2 On Form 4562, it deducted // the cost under __@e2b* Section 179__
--- @f0
# What is in __@ti2 the $55,000__?
strip 3
stack @f0 max=55000 Line 14, depreciation
- @f1 green 30000 __@f1b $30,000__ ;; Section 179: // the machine
- @f2 gray 20000 __@f2b $20,000__ ;; Bonus: // a wood dryer
- @f3 gray 5000 $5,000 ;; Regular
--- @g0
# Only one of them has __@ti3 a limit for each owner__
strip 3
buckets h=200
- @g1 ![wood-carver] Section 179
  - @g1b* Its limits apply __@g1c* to each owner, too__
  - @g2 So it moves to Schedule K, __@g2b line 11__
- @g3 ![factory-machine] Bonus depreciation
  - @g3b There is __@g3c=yellow* no limit for the owner__
  - @g4 So it __@g4b stays on page 1__
--- @i0
# And the bonus gets __@ti4 a note__, not a change
strip 3
doc Reviewer's note ;; Grizzly Inc., bonus depreciation on a wood dryer
- @i1 Traced to | The invoice
- @i2 Agrees with | Form 4562
- (total) @i3 Change | ((@i3b=black None))
eq @i4 $192,000 + $30,000 | @i5 = ((@i5b $222,000))
strip done 3 @i5+1 +$30,000
```

Message 3 is about [ti1] Section 179. [e1] In 2026, Grizzly bought [e1b] a machine that carves wood, [e2] and deducted its whole cost under [e2b] Section 179. Wendy opens Form 4562, and [f0] splits [ti2] the $55,000. [f1] Section 179 is [f1b] $30,000. [f2] Bonus depreciation on a wood dryer is [f2b] $20,000. [f3] And the rest is regular depreciation. [g0] Now, which of these has [ti3] a limit for each owner? [g1] Section 179 does. [g1b] Its limits apply to the company, and then [g1c] to each owner, too. [g2] So it moves to Schedule K, [g2b] line 11. [g3] What about the bonus depreciation? [g3b] There's [g3c] no limit like that for the owner, [g4] so it [g4b] stays on page 1. [i0] It only needs [ti4] a note. [i1] Wendy traces it to the invoice, [i2] sees that it agrees with the form, [i3] and writes that [i3b] nothing changes. [i4] So $30,000 leaves the deductions, [i5] and page 1 goes up to [i5b] $222,000.

## Where is the owner's pay? (pay)

```screen
strip 4
# Message 4: officers have __@ti1 no pay__
[left 38]
image w2 1:1 w=460
[right]
list plain
- @ja The return shows __@jab distributions__, // but nothing on line 7
- @jb Silas is an officer, // and __@jbb he works there__
- @j0 His Form W-2 says __@j0b* $80,000__
--- @jt
# It was __@ti5 on the wrong line__
strip 4
table Page 1 | Draft | Correct
- @j1 Line 7, compensation of officers | 0 | ((@j1b $80,000))
- @j2 Line 8, salaries and wages | $210,000 | ((@j2b=black $130,000))
- (total) @j3 Both lines | $210,000 | ((@j3b=black $210,000))
--- @k0
# Income stays the same, but __@ti2 a form is missing__
strip 4
[left 38]
image form 1:1 w=460
[right]
big @k1 Form 1125-E, for officers' pay
list plain
- @k2 It is needed when total receipts are __@k2b* $500,000 or more__
- @k3 Grizzly Inc.'s sales alone are __@k3b $800,000__
--- @l0
# What if he had __@ti3=yellow no W-2 at all__?
strip 4
[left 38]
image phonecall 1:1 w=460
[right]
list plain
- @l1 You __@l1b=yellow* cannot add wages__ // that nobody paid
- @l2 The IRS can treat // __@l2b his distributions as wages__
- @l3 So Wendy would // __@l3b* call the client__
strip done 4 @l3+1 No change
```

Message 4 says that officers have [ti1] no pay. [ja] The return shows [jab] distributions to the owners, but nothing on line 7, which is for officers. The IRS would ask about that, too, [jb] because Silas is an officer, and [jbb] he works there. [j0] So Wendy checks the payroll, and he has a W-2 for [j0b] $80,000. [jt] It was only [ti5] on the wrong line. [j1] She puts [j1b] $80,000 on line 7, [j2] and leaves [j2b] $130,000 on line 8. [j3] Together, they're [j3b] still $210,000, so income doesn't change. [k0] But look for what comes with it. Now [ti2] a form is missing. [k1] It's Form {1125-E|eleven twenty-five E}, [k2] and it's needed when total receipts are [k2b] $500,000 or more. [k3] Grizzly's sales are [k3b] $800,000, so she adds it. [l0] Now change one fact. What if Silas had [ti3] no W-2 at all? [l1] You [l1b] can't add wages to a return if nobody paid them. [l2] And the IRS can treat [l2b] his distributions as wages. [l3] So that isn't something to fix in the software. Wendy would have to [l3b] call the client.

## Two totals, $3,000 apart (mone)

```screen
strip 5
# Message 5: two totals __@ti1 do not agree__
table They should be the same |
- @n1 Schedule K, line 18 | ((@n1b=black $200,000))
- @n2 Schedule M-1, line 8 | ((@n2b=black $203,000))
- (total) @n3 Difference | ((@n3b $3,000))
--- @o0
# Schedule M-1 __@ti2 starts from the books__
strip 5
doc Schedule M-1 ;; Grizzly Inc., 2026
- @o1 Net income on the books | 230,000
- (hl@o2b) @o2 Add: a fine that is never deductible | 3,000
- @o3 Less: more depreciation for tax than on the books | (30,000)
- (total) @o4 Line 8 | ((@o4b=black 203,000))
--- @r0
# So page 1 deducted __@ti3=yellow a fine__
strip 5
[left 38]
image fine-notice 1:1 w=460
[right]
list plain
- @r1 A fine to a government // is __@r1b=yellow* never deductible__
- @r2 Take it out of line 20
- @r3 Report it on Schedule K, __@r3b* line 16c__
eq @r4 $222,000 + $3,000 | @r5 = ((@r5b $225,000))
strip done 5 @r5+1 +$3,000
--- @cc
# Run the check again, and __@ti6 the totals agree__
strip 5
table Schedule K | Draft | Correct
- @cc1 Line 1, ordinary business income | $200,000 | ((@cc1b=black $225,000))
- @cc2 Line 8a, long-term gain | 0 | 14,000
- @cc3 Line 11, Section 179 | 0 | (30,000)
- @cc4 Line 12a, gifts | 0 | (6,000)
- (total) @cc5 Line 18 | $200,000 | ((@cc5b $203,000))
--- @t0
# What if she just typed __@ti4=yellow $3,000 as "other"__?
strip 5
[left 38]
image calculator-tape 1:1 w=460
[right]
list ticks
- @t1 (v@t1) The two totals agree
- @t2 (x@t2) The fine is __@t2b=yellow still deducted__
- @t3 (x@t3) And the message // that showed it __@t3b=yellow is gone__
--- @u0
# Why did it __@ti5 miss the other three__?
strip 5
svg h=360
<g data-at="u1"><icon name="file-text" x="365" y="10" size="90" /><text x="365" y="156" text-anchor="middle" font-weight="500" hl="u1b">Page 1</text></g>
<g data-at="u2"><icon name="list" x="1315" y="10" size="90" /><text x="1315" y="156" text-anchor="middle" font-weight="500" hl="u2b">Schedule K</text></g>
<road y="55" from="460" to="1220" data-at="u2" />
<g data-at="u2"><text class="ax" x="840" y="124" text-anchor="middle">Gain, gift, Section 179</text></g>
<path data-at="u3" d="M265 200v26h1150v-26" fill="none" stroke="var(--text)" stroke-width="3" />
<text data-at="u3" x="840" y="290" text-anchor="middle" font-weight="500" hl="u3b">Line 18 counts both places</text>
<text class="ax" data-at="u4" x="840" y="340" text-anchor="middle">So its total did not change</text>
text @u5 Two totals can agree, and an amount can still be __@u5b=yellow* in the wrong place__
```

In message 5, two totals [ti1] don't agree. [n1] Line 18 of Schedule K adds up the draft's income and deductions, [n1b] $200,000. [n2] Schedule M-1 has [n2b] $203,000. [n3] So look for [n3b] $3,000. Schedule M-1 [o0] [ti2] starts from the books. [o1] The books have $230,000 of net income. [o2] Then somebody added back [o2b] $3,000 for a fine. [o3] They took off $30,000, because depreciation is higher for tax, [o4] and that's [o4b] how they got to $203,000. So Schedule M-1 was right. [r0] And page 1 still deducted [ti3] the fine. [r1] A fine that you pay to a government is [r1b] never deductible. This is our ineligible expense. [r2] So it comes out of the deductions, [r3] and goes on Schedule K, [r3b] line 16c. It lowers each owner's stock basis. [r4] Page 1 goes up by $3,000, [r5] to [r5b] $225,000. [cc] Now she runs the check again. [cc1] Schedule K starts with [cc1b] $225,000. [cc2] Add the gain, [cc3] take off Section 179, [cc4] and take off the gift. [cc5] Line 18 is [cc5b] $203,000, and [ti6] the totals agree. [t0] There's a line on Schedule M-1 for other amounts. What if Wendy just typed [ti4] $3,000 there? [t1] The totals would agree. [t2] But the fine would [t2b] still be deducted, [t3] and the message that showed it [t3b] would be gone. [u0] Now, why did this check [ti5] miss the other three? [u1] They were in the wrong place, on [u1b] page 1, [u2] and we moved them to [u2b] Schedule K. [u3] But line 18 [u3b] counts both places, [u4] so its total didn't change. [u5] So two totals can agree, and an amount can still be [u5b] in the wrong place. That's why Wendy reads every line, too.

## The balance sheet (sched)

```screen
strip 6
# Message 6: __@ti1 $180,000 is missing__
table Schedule L, at the end of 2026 |
- @w1 Total assets | $640,000
- @w2 Liabilities and equity | (460,000)
- (total) @w3 Missing | ((@w3b $180,000))
text @w4 Is it a number that __@w4b* you know__?
--- @x0
# It is __@ti2* this year's change__ in retained earnings
strip 6
stack @x1 max=230000 Net income on the books: __@x1b $230,000__
- @x3 green 180000 __@x3b $180,000__ ;; Kept in Grizzly Inc.
- @x2 gray 50000 __@x2b $50,000__ ;; Distributions
--- @y0
# The preparer used __@ti3 the wrong trial balance__
strip 6
cards h=240
- @y1 ![ledger] __@y1b=yellow Before closing__ ;; Retained earnings: // $250,000
- @y2 ![checklist] __@y2b* After closing__ ;; Retained earnings: // __@y3 $430,000__
strip done 6 @y3+1 No change
```

The last message is Schedule L, the balance sheet, and [ti1] $180,000 is missing. [w1] Assets are $640,000. [w2] Liabilities and equity are only $460,000. [w3] Before you look anywhere, look at [w3b] the amount. [w4] Is it a number that [w4b] you know? [x0] [x1] The books have [x1b] $230,000 of net income. [x2] Take off [x2b] $50,000 of distributions, [x3] and what's left is [x3b] $180,000. So that's [ti2] this year's change in retained earnings, and it never got to the balance sheet. [y0] The preparer had used [ti3] the wrong trial balance. [y1] It was [y1b] the one from before the books were closed, with $250,000 of retained earnings. [y2] [y2b] After closing, it's [y3] $430,000. Then Schedule L balances, and income doesn't change.

## What changed for the owners? (after)

```screen
# Page 1 was __@ti1 $25,000 too low__
strip off
bridge h=400 $
- @z1 (start) Draft | ((@z1b=black 200000))
- @z2 Gain | -14000
- @z3 Gift | 6000
- @z4 Section 179 | 30000
- @z5 Fine | 3000
- @z6 (total) Correct | ((@z6b 225000))
--- @aa
# Silas's 60%: the total __@ti2 hardly moved__
table On his Schedule K-1 | Draft | Correct
- @ab Ordinary business income | $120,000 | $135,000
- @ac Long-term capital gain | 0 | 8,400
- @ad Section 179 | 0 | (18,000)
- @ae Gift to charity | 0 | (3,600)
- (total) @af Together | ((@af1=black $120,000)) | ((@af2 $121,800))
--- @ag
# But now each amount is __@ti3 where it works__
cards h=220
- @ag1 ![shares] __@ag1b* The gain__ ;; Taxed at his own // long-term rate
- @ag2 ![wood-carver] __@ag2b* Section 179__ ;; Has to pass // his own limits
- @ag3 ![donation-jar] __@ag3b* The gift__ ;; Goes with his other // gifts to charity
```

[z1] So page 1 started at [z1b] $200,000. [z2] The gain came off, [z3] the gift and [z4] Section 179 went back on, [z5] and so did the fine. [z6] Now it's [z6b] $225,000. So the draft was [ti1] $25,000 too low. [aa] What about Silas, with 60%? [ab] His share of the income is $135,000 now. [ac] But he has a gain on its own line, [ad] and his share of Section 179, [ae] and the gift. [af] Together, it was [af1] $120,000, and now it's [af2] $121,800. The total [ti2] hardly moved. The difference is his part of the fine. [ag] But now each amount is [ti3] where it works. [ag1] [ag1b] The gain gets his long-term rate. [ag2] [ag2b] Section 179 has to pass his own limits. [ag3] And [ag3b] the gift goes with his own gifts to charity.

## Six messages, six answers (recap)

```screen
# Six messages, and __@ti1 what each one taught us__
recap
- @ra :chart-line: The gain | Its own line, __@rab* on Schedule K__
- @rb :gift: The gift | The __@rbb* owners__ deduct it
- @rc :factory: Depreciation | __@rcb* Section 179 moves__, and bonus stays
- @rd :briefcase: Officer's pay | __@rdb* Line 7__, from the W-2
- @re :equal: Schedule M-1 | __@reb* Find the $3,000__, and never force it
- @rf :scale: Schedule L | Use the books __@rfb* after closing__
```

Here's [ti1] what each message taught us. [ra] A capital gain goes on its own line, [rab] on Schedule K. [rb] A gift is deducted by [rbb] the owners. [rc] [rcb] Section 179 moves, and bonus depreciation stays. [rd] An officer's pay goes on [rdb] line 7, and it comes from the W-2. [re] If two totals don't agree, [reb] find the difference, and never force it. [rf] And the balance sheet comes from the books [rfb] after closing.

## Where to go next (outro)

So when the software sends you a message, don't ask how to make it go away. Ask what it's found. [links] The chapter is free on cpabear.com. It has a whole return with seven messages for you to clear, and there's a simulation, too. [next] That's the last of our videos on S corporations. The next one is about organizations that usually don't pay income tax at all, and which gifts to them you can deduct. [date] See you there.
