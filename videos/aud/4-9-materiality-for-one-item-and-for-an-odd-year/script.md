---
number: 4.9
title: Materiality for one item, // and for an odd year
subtitle: Related parties, normalized benchmarks, and small errors that matter
bear: crystal-ball
voice: Rob
spoken: shine
links: Materiality: the chapter, practice questions, and a simulation
---

## Beyond one overall number (hook)

```screen
# One overall number __@ti1 is not always enough__
[left 38]
image related-party-hidden-string 1:1 w=480
[right]
big Beyond overall materiality
list plain
- @ov Overall materiality covers __@ovb* statements as a whole__
- @od An odd year can __@odb=yellow bend that benchmark__
- @sm One sensitive item or small error // can still __@smb* change decisions__
--- @thr
# Three materiality puzzles __@ti2 the exam loves__
cards h=220
- @c1 ![calendar] __@c1b* Odd years__ ;; Normalize, then annualize
- @c2 ![related-party-hidden-string] __@c2b* Particular items__ ;; Lower bar for related parties
- @c3 ![misstatement-three-buckets] __@c3b* Small errors__ ;; Qualitative materiality
--- @usr
# Judge materiality from __@ti3 users as a group__
[left 38]
image shareholders 1:1 w=480
[right]
list
- (v@u1) @u1 Reasonable investors and lenders // __@u1b* as a group__
- (v@u2) @u2 Both __@u2b* size__ and __@u2c* nature__ matter
- (x@u3) @u3 Not one lender with an __@u3b=yellow unusual $5,000 rule__
```

Setting materiality sounds easy until real life gets messy. [ov] Overall materiality covers the [ovb] statements as a whole, yet [ti1] one number isn't always enough. [od] An odd year with a big gain or a lawsuit can [odb] bend the benchmark you use. [sm] And one key note or a tiny error can still [smb] change what a reader does. [thr] That is why the exam loves [ti2] three puzzles: [c1] [c1b] odd years that need normalizing and annualizing, [c2] [c2b] particular items that need a lower bar, [c3] and [c3b] small errors that still matter. [usr] In all three, judge materiality from [ti3] users as a group. [u1] Think of reasonable investors and lenders [u1b] as a group who read with care, [u2] weighing [u2b] size and [u2c] nature. [u3] One banker with an [u3b] unusual $5,000 worry does not set the bar for the whole audit. [title] In this video, we'll meet [grizzly] a hotel firm in an odd year, [odd] normalize and annualize in order, and [other] handle lawsuits, seasons, and weak years. Then we'll set [item] a lower bar for related parties, [qual] test four small errors, and [doc] end with clear workpapers.

## Grizzly Hospitality Inc.'s odd year (grizzly)

```screen
# Meet __@ti1 Grizzly Hospitality Inc.__
[left 38]
image calm-terrace 1:1 w=480
[right]
big Grizzly Hospitality Inc.
list plain
- @ht Runs 14 year-round business hotels
- @pr Private company: __@prb* AICPA standards__
- @bp Audited by __@bpb Bear Partners LLP__
small @pc0 __@pc1 PCAOB standards__ apply the same core materiality rules to public issuers
--- @st
# October planning: __@ti2 nine months of results__
statement Grizzly Hospitality Inc. ;; Nine months ended September 30 | Year 2
- @s1 Hotel revenue | $36,000,000
- @s2 Operating expenses | (32,400,000)
- @s3 __@s3b=yellow One-time gain on hotel sale__ | 900,000
- (total) @s4 Pretax income | ((@s4b=black $4,500,000))
--- @trp
# Two wrinkles inside __@ti3 one benchmark__
buckets h=200
- @w1 ![calendar] Partial year
  - @w1b Nine months reported so far
  - @w1c Annual statements cover __@w1d* twelve months__
- @w2 ![sale-leaseback-building] One-time gain
  - @w2b Sold one old hotel building
  - @w2c __@w2d=yellow Will not repeat__ in quarter four
```

Meet [ti1] Grizzly Hospitality Inc. [ht] It runs 14 year-round business hotels with steady room sales all year. [pr] It's private, so [prb] AICPA rules apply, [bp] and [bpb] Bear Partners LLP is planning the Year 2 audit in October. [pc0] Issuers under [pc1] PCAOB rules use the same core framework. [st] Because we plan before year-end, we start with [ti2] nine months of results through September 30. [s1] Revenue is $36 million, [s2] costs are $32.4 million, [s3] and the firm booked a [s3b] $900,000 one-time gain from selling an old hotel. [s4] Reported pretax income is [s4b] $4.5 million. [trp] Before we apply our firm's 5% rate, spot [ti3] two wrinkles inside that benchmark. [w1] First, [w1b] nine months are not [w1c] [w1d] a full year. [w2] Second, [w2b] that hotel gain [w2c] [w2d] will not repeat in quarter four.

## Normalize first, then annualize (odd)

```screen
# Step one: __@ti1 strip out the one-time gain__
bridge h=430 $
- @b1 (start) Reported // 9 months | ((@b1b=black 4500000))
- @b2 One-time // hotel gain | -900000
- @b3 (total) Recurring // 9 months | ((@b3b 3600000))
text @b4 Always remove nonrecurring items __@b4b* before annualizing__
--- @ann
# Step two: __@ti2 annualize the recurring earnings__
blocks 12 ;; January to September | October to December
- @m1 gray 9
- @m2 green 3
eq @e1 __@e1b $3,600,000__ | @e2 ÷ 9 × 12 | @e3 = ((@e3b **$4,800,000**))
text @e4 Business hotels earn steadily all year, so __@e4b* annualizing fits__
--- @pct
# Step three: apply __@ti3 the firm's percentage__
eq @p1 $4,800,000 | @p2 × 5% | @p3 = ((@p3b **$240,000**))
stack max=4800000 Annualized recurring pretax income: $4,800,000
- @p3 green 240000 __@p3c* $240,000__ ;; Overall materiality
- @p2 gray 4560000
note @p4 Firm policy, not a rule ;; Auditing standards __@p4b=yellow prescribe no percentages__
--- @err
# Watch what happens if you __@ti4=yellow skip a step__
table tight Calculation | Benchmark | At 5% | Result
- @t1 __@t1b* Normalize, then annualize__ | $4,800,000 | ((@t1c $240,000)) | __@t1d* Right__
- @t2 Annualize __@t2a with gain__ | $6,000,000 | $300,000 | @t2b __@t2c=yellow Repeats gain__
- @t3 Normalize, __@t3a skip annualizing__ | $3,600,000 | $180,000 | @t3b __@t3c=yellow Only 9 months__
- @t4 Raw __@t4a 9-month income__ | $4,500,000 | $225,000 | @t4b __@t4c=yellow Both errors__
--- @chk
# Cross-check against __@ti5 recent history__
columns h=410 $ lines=1
- (legend) green Grizzly Hospitality Inc. pretax income
- @h1 gray Two years ago | ((@h1b=black 4500000))
- @h2 gray Last year | ((@h2b=black 5100000))
- @h3 green Year 2 annualized | ((@h3b 4800000))
text @inv Lower materiality means __@invb* more audit evidence__: an inverse relationship
```

Order matters here. Step one: [ti1] strip out the one-time gain first. [b1] Start with [b1b] $4.5 million for nine months, [b2] take out the $900,000 sale, [b3] and you get [b3b] $3.6 million of ongoing profit. [b4] Always normalize [b4b] before you annualize, or you carry a one-time gain into quarter four. [ann] Step two: [ti2] annualize those [m1] nine months into [m2] twelve. [e1] Take [e1b] $3.6 million, [e2] divide by 9 and times by 12, [e3] to get [e3b] $4.8 million. [e4] Since business hotels earn steadily all year, [e4b] annualizing fits well. [pct] Step three: apply [ti3] the firm's rate. [p1] Take $4.8 million [p2] times 5%, [p3] giving [p3b] [p3c] $240,000. [p4] Keep in mind that 5% comes from firm policy and judgment, because standards [p4b] set no fixed rates. [err] Exam traps come from [ti4] skipping a step. [t1] [t1b] Normalize then annualize to get [t1c] $240,000, [t1d] the right answer. [t2] Annualize [t2a] with the gain and you hit $300,000, [t2b] wrongly [t2c] repeating the gain. [t3] Strip the gain while [t3a] skipping the rest of the year and you get $180,000, [t3b] [t3c] just nine months. [t4] Raw [t4a] nine-month income gives $225,000 with [t4b] [t4c] both errors. [chk] Now check [ti5] recent history. [h1] Profit was [h1b] $4.5 million two years ago [h2] and [h2b] $5.1 million last year, [h3] so [h3b] $4.8 million fits right in. [inv] Remember: lower materiality always means you need [invb] more audit evidence.

## Lawsuits, seasons, and weak years (other)

```screen
# What if a __@ti1 one-time lawsuit__ crushes earnings?
[left 38]
image gavel 1:1 w=480
[right]
big Rare event in Year 2
list plain
- @ls1 Normal recurring profit is still // __@ls1b $4,800,000__
- @ls2 One-time lawsuit settlement: // __@ls2b=yellow $4,200,000__
- @ls3 Reported pretax income drops // to __@ls3b=yellow $600,000__
--- @lwt
# Normalizing prevents __@ti2 pointless over-auditing__
table Full-year pretax income | With lawsuit | Normalized
- @lw1 Recurring operations | $4,800,000 | $4,800,000
- @lw2 One-time settlement | __@lw2b=yellow (4,200,000)__ | Excluded
- @lw3 Pretax income | ((@lw3a=black $600,000)) | $4,800,000
- (total) @lw4 At 5% materiality | @lw4a __@lw4b=yellow $30,000__ | @lw4c ((@lw4d $240,000))
--- @avg
# Averaging smooths __@ti3 a bumpy stretch__
eq @av1 ($4.5M + $5.1M + $4.8M) | @av2 ÷ 3 | @av3 = ((@av3b **$4.8M**))
stack max=240000 Normalized materiality: $240,000
- @av4 green 240000 __@av4b* $240,000__ ;; Reflects ongoing operations
stack max=240000 Unadjusted with lawsuit: $30,000
- @av5 gray 30000 __@av5b=yellow $30,000__ ;; Only an eighth of normal
--- @sea
# Annualizing fails on __@ti4=yellow seasonal businesses__
columns h=400 $ lines=1
- (legend) green Ski resort pretax income by quarter
- @q1 green Q1 winter | ((@q1b 600000))
- @q2 gray Q2 spring | 200000
- @q3 gray Q3 summer | 200000
- @q4 green Q4 holiday | ((@q4b 1000000))
text @sb 80% arrives in winter; use __@sbb* the full-year budget__ or prior-year results
--- @sw
# When to __@ti5 switch benchmarks__ completely
buckets h=200
- @sw1 ![scale] One-time shock
  - @sw1b Normally profitable company
  - @sw1c __@sw1d* Normalize income__ or average years
- @sw2 ![bank] Persistently near break-even
  - @sw2b Income stays volatile or tiny
  - @sw2c Switch to __@sw2d* total revenue__: 0.5% to 1%
```

Normalizing also saves a weak year. Say a [ti1] one-time lawsuit hits Grizzly Hospitality. [ls1] Its hotels still earn [ls1b] $4.8 million, [ls2] yet a [ls2b] $4.2 million payout [ls3] drops reported profit to [ls3b] $600,000. [lwt] Look at both sides. [lw1] Ongoing profit is still $4.8 million, [lw2] while the [lw2b] payout [lw3] drags profit down to [lw3a] $600,000. [lw4] Five percent gives [lw4a] [lw4b] $30,000, while normalizing keeps [lw4c] [lw4d] $240,000, saving you from [ti2] pointless over-auditing. [avg] You can also average recent years to smooth [ti3] a bumpy stretch. [av1] Take the three years [av2] divided by three [av3] and you land back at [av3b] $4.8 million. [av4] That holds the bar at [av4b] $240,000, [av5] instead of [av5b] $30,000, an eighth of normal. [sea] Watch one more trap: annualizing breaks on [ti4] seasonal businesses. Think of a ski resort making [q1] [q1b] $600,000 in winter, [q2] $200,000 in spring, [q3] $200,000 in summer, [q4] and [q4b] $1 million in Q4. [sb] Since 80% comes in winter, nine-month math fails, so use [sbb] the full-year budget or last year's full numbers. [sw] Know when to [ti5] switch benchmarks too. [sw1] For [sw1b] one rare shock, [sw1c] [sw1d] normalize profit or average years. [sw2] If profit stays [sw2b] near break-even year after year, [sw2c] switch to [sw2d] total revenue at half a percent to 1%.

## A lower bar for particular items (item)

```screen
# One hidden deal below __@ti1 $240,000__
[left 38]
image related-party-hidden-string 1:1 w=480
[right]
big Laundry contract: $45,000
list plain
- @rp1 Paid to a firm owned by // __@rp1b* the CFO's sister__
- @rp2 Left out of the __@rp2b=yellow related party note__
- @rp3 Less than one-fifth of __@rp3b $240,000__
--- @bar
# Above its own bar, __@ti2 far below overall__
svg h=380
<g data-at="o1" data-fx="sweep"><bar x="0" y="190" width="263" class="green" /></g>
<g data-at="o1"><text x="0" y="316" hl="o1b">$45,000</text><text class="ax" x="0" y="362">Undisclosed related party laundry fee</text></g>
<g data-at="o2" data-fx="fade"><path d="M175 100V272" fill="none" stroke="var(--text)" stroke-width="4" stroke-dasharray="4 10" stroke-linecap="round" /></g>
<g data-at="o2"><text x="175" y="28" hl="o2b">$30,000</text><text class="ax" x="175" y="74">Related party materiality</text></g>
<g data-at="o3" data-fx="fade"><path d="M1400 100V272" fill="none" stroke="var(--text)" stroke-width="4" stroke-dasharray="4 10" stroke-linecap="round" /></g>
<g data-at="o3"><text x="1400" y="28" text-anchor="middle">$240,000</text><text class="ax" x="1400" y="74" text-anchor="middle">Overall materiality</text></g>
text @o4 __@o4b* Material to the disclosure__ even at under one-fifth of overall
--- @pm
# Give it a __@ti3 lower performance materiality__ too
table Grizzly Hospitality Inc. | Overall | Related parties
- @pm1 Materiality | $240,000 | ((@pm1b $30,000))
- @pm2 Performance materiality (70%) | $168,000 | @pm2a ((@pm2b $21,000))
small @pm3 Under __@pm3b PCAOB standards__ for issuers: lower materiality and __@pm3c lower tolerable misstatement__ too
--- @who
# Which items get __@ti4 their own lower level__?
cards h=200
- @wh1 ![related-party-hidden-string] __@wh1b* Related parties__ ;; Officer and family deals
- @wh2 ![boss] __@wh2b* Executive pay__ ;; Officer compensation
- @wh3 ![law-books] __@wh3b* Key disclosures__ ;; Regulated industries
--- @not
# Three things that are __@ti5=yellow NOT reasons__
table tight Situation | Separate lower level? | Right response
- @nt1 Small prepaid balance ($50,000) | __@nt1b=yellow No__ | Lower risk of error
- @nt2 Past errors in accruals | __@nt2b=yellow No__ | __@nt2c* Lower performance materiality__
- @nt3 Sampling receivables | __@nt3b=yellow No__ | __@nt3c* Set tolerable misstatement__
```

Now look at one key item under [ti1] $240,000. [rp1] Grizzly Hospitality paid $45,000 for laundry to a firm owned by [rp1b] the CFO's sister, [rp2] and left it out of the [rp2b] related party note. [rp3] That fee is under one-fifth of [rp3b] $240,000, so it looks small at first glance. [bar] [o2] Yet readers want to know when officers pay family, so Bear Partners set a lower bar of [o2b] $30,000 for related party deals, [o3] keeping $240,000 for the rest. [o1] At [o1b] $45,000, the deal sits over its own bar and [ti2] far below overall, [o4] making it [o4b] material to that note. [pm] Never stop at one line: pair it with [ti3] lower performance materiality too. [pm1] Beside [pm1b] $30,000 for related parties, [pm2] Bear Partners sets [pm2a] [pm2b] $21,000 to plan tests so small misses can't add up. [pm3] Under [pm3b] PCAOB rules for issuers, set lower materiality and [pm3c] lower tolerable misstatement too. [who] Three areas often earn [ti4] a lower bar of their own: [wh1] [wh1b] related party deals, [wh2] [wh2b] executive pay, [wh3] and [wh3b] key disclosures in regulated fields. [not] Watch [ti5] three fake reasons the exam tests. [nt1] A small $50,000 prepaid balance? [nt1b] No, it just has less chance of being materially wrong. [nt2] Past accrual errors? [nt2b] No, lower [nt2c] performance materiality instead. [nt3] Sampling receivables? [nt3b] No, that sets [nt3c] tolerable misstatement for the sample.

## Small amounts that still matter (qual)

```screen
# Five ways a small error __@ti1 becomes material__
buckets h=190
- @qg1 ![loan] Profit and debt triggers
  - @qg1b Turns a __@qg1c* loss into a profit__
  - @qg2 Hides a __@qg2b* debt covenant breach__
  - @qg3 Hides an __@qg3b* earnings trend change__
- @qg4 ![boss] Pay and misconduct
  - @qg4b Increases __@qg4c* management's bonus__
  - @qg5 Involves __@qg5b=yellow* fraud or illegal acts__
--- @cr
# Sitting right on the __@ti2 1.50 bank covenant__
[left 36]
image loan 1:1 w=450
[right]
big Grizzly Hospitality Inc. current ratio
eq @cr1 __@cr1b $4,500,000__ | @cr2 ÷ __@cr2b $3,000,000__ | @cr3 = ((@cr3b **1.50**))
text @cr4 Loan requires __@cr4b* at least 1.50__; clearly trivial cutoff is __@cr4c $12,000__ (5%)
--- @four
# Four uncorrected errors, all under __@ti3 $240,000__
table tight Misstatement found | Size | Under $240,000?
- @q1 Equipment overstated | ((@q1b=black $15,000)) | Yes
- @q2 Selling coded as admin expense | ((@q2b=black $180,000)) | Yes
- @q3 Hotel supplies overstated | ((@q3b=black $30,000)) | Yes
- @q4 Unsupported late revenue | ((@q4b=black $35,000)) | Yes
--- @cov
# Why $30,000 __@ti4=yellow breaks the loan covenant__
table Current ratio test | Draft | Fix $30,000 supplies
- @cv1 Current assets | $4,500,000 | @cv1b __@cv1c $4,470,000__
- @cv2 Current liabilities | $3,000,000 | $3,000,000
- (total) @cv3 Current ratio | ((@cv3a=black 1.50)) | @cv3b __@cv3c=yellow* 1.49 (breach)__
text @cv4 __@cv4b* Qualitatively material__: hides a covenant violation
--- @flip
# Why $35,000 __@ti5=yellow flips a loss to profit__
bridge h=410 $
- @fl1 (start) Reported // profit | ((@fl1b=black 25000))
- @fl2 Remove fake // revenue | -35000
- @fl3 (total) green Corrected // loss | ((@fl3b -10000))
text @fl4 Turns a loss into profit, __@fl4b* raises a bonus__, and suggests __@fl4c* fraud__
--- @ver
# Verdict on __@ti6 all four small errors__
table tight Misstatement | Material? | Reason
- @v1 $15,000 equipment | __@v1b No__ | Noncurrent; ratio stays 1.50
- @v2 $180,000 expense reclass | __@v2b No__ | Total expense and ratio unchanged
- @v3 $30,000 hotel supplies | __@v3b=yellow* Yes__ | Hides 1.49 covenant breach
- @v4 $35,000 fake revenue | __@v4b=yellow* Yes__ | Flips loss to profit; fraud
```

Even without a lower bar, a small error [ti1] becomes material when its nature changes the story. [qg1] Watch for five signs: it turns a [qg1b] [qg1c] loss into a profit, [qg2] hides a [qg2b] debt covenant breach, [qg3] masks a [qg3b] trend change, [qg4] boosts [qg4b] [qg4c] a manager's bonus, [qg5] or involves [qg5b] fraud or illegal acts. [cr] Test those at Grizzly Hospitality. [cr1] Current assets are [cr1b] $4.5 million [cr2] over [cr2b] $3 million in current debt, [cr3] a ratio of [cr3b] 1.50, right on [ti2] the bank's 1.50 rule. [cr4] The loan needs [cr4b] at least 1.50, and our clearly trivial cutoff is [cr4c] $12,000. [four] Weigh [ti3] four small errors, all under $240,000: [q1] [q1b] $15,000 on equipment, [q2] [q2b] $180,000 of selling coded as admin, [q3] [q3b] $30,000 on hotel supplies, [q4] and [q4b] $35,000 of fake late revenue in one unit. [cov] Fix supplies first, since supplies sit in current assets. [cv1] Current assets drop to [cv1b] [cv1c] $4.47 million [cv2] over $3 million. [cv3] The ratio falls from [cv3a] 1.50 to [cv3b] [cv3c] 1.49, [ti4] breaking the loan rule. [cv4] That makes it [cv4b] qualitatively material. [flip] Now check the $35,000 revenue error. [fl1] The unit reported [fl1b] $25,000 of profit. [fl2] Take out the fake sale, [fl3] and it lost [fl3b] $10,000. [fl4] An error that [ti5] flips a loss to profit, [fl4b] lifts a bonus, and hints at [fl4c] fraud is always material. [ver] Here is the call on [ti6] all four: [v1] equipment? [v1b] No, noncurrent and tiny. [v2] The $180,000 swap? [v2b] No, net income and the ratio stay flat. [v3] Supplies? [v3b] Yes, covenant breach. [v4] Fake sales? [v4b] Yes, profit flip and fraud.

## Clearly trivial and documentation (doc)

```screen
# Clearly trivial is __@ti1=yellow not immaterial__
[left 38]
image misstatement-three-buckets 1:1 w=480
[right]
list plain
- @ct1 Posting threshold: often __@ct1b 3% to 5%__ // of overall materiality ($12,000 here)
- @ct2 Accumulate errors above $12,000 // __@ct2b* in full__
- @ct3 Never subtract $12,000 like // __@ct3b=yellow a deductible__
--- @acc
# Which errors go __@ti2 on the accumulated list__?
table Misstatement found | Above $12,000? | Amount accumulated
- @ac1 $5,000 prepaid error | No | $0
- @ac2 $9,000 accrual error | No | $0
- @ac3 $15,000 equipment error | __@ac3b* Yes__ | $15,000
- @ac4 $30,000 supplies error | __@ac4b* Yes__ | $30,000
- (total) @ac5 Total accumulated | | ((@ac5b $45,000))
--- @int
# Integrated audits use __@ti3 one materiality yardstick__
buckets h=200
- @in1 ![report] Financial statements opinion
  - @in1b Overall materiality set for // __@in1c annual statements__
- @in2 ![safe] Internal control opinion
  - @in2b Uses __@in2c* the exact same materiality__ // under PCAOB standards
--- @wp
# Document all four amounts __@ti4 and their factors__
doc Materiality workpaper ;; Grizzly Hospitality Inc., Year 2
- @wp1 Overall materiality | $240,000 (5% normalized annualized)
- @wp2 Particular-item level | $30,000 (related party deals)
- @wp3 Performance materiality | $168,000 overall; $21,000 related
- @wp4 Revisions | __@wp4b* Keep original, revised, and why__
--- @jud
# Materiality is __@ti5 the auditor's judgment__
[left 38]
image audit 1:1 w=480
[right]
list
- (v@j1) @j1 Record every amount and __@j1b* the factors behind it__
- (v@j2) @j2 Keep planning numbers beside __@j2b* any revisions__
- (x@j3) @j3 Never need __@j3b=yellow* management's approval__
```

Wrap up with three final rules. First, clearly trivial is [ti1] not another word for immaterial. [ct1] It is a much smaller posting line, often [ct1b] 3% to 5% of materiality, or $12,000 here. [ct2] Errors over that line go on the list [ct2b] in full. [ct3] Never take $12,000 off like [ct3b] a deductible. [acc] Watch [ti2] the list add up: [ac1] $5,000 and [ac2] $9,000 stay off under $12,000. [ac3] $15,000 and [ac4] $30,000 sit [ac3b] [ac4b] over it, [ac5] so we add up [ac5b] $45,000 in full. [int] Second, in integrated audits for issuers, [ti3] one yardstick covers both opinions. [in1] The bar for the [in1b] [in1c] annual statements [in2] is [in2b] [in2c] the exact same bar used for the internal control audit under PCAOB rules. [wp] Third, record all four numbers [ti4] and why you picked each one: [wp1] overall materiality, [wp2] particular-item materiality, [wp3] performance materiality, [wp4] and any revisions, keeping [wp4b] the old and new side by side. [jud] Remember: materiality is [ti5] your call, not the client's. [j1] Record each number and [j1b] factor, [j2] keep planning bars beside [j2b] any revisions, [j3] and never ask for [j3b] management's sign-off.

## Materiality edge cases on one screen (recap)

```screen
# Materiality for one item and an odd year
recap
- @r1 :calendar-range: Odd year | Strip one-time items first, __@z1* then annualize__
- @r2 :sun: Shocks and seasons | Use __@z2* budgets, averages, or revenue__
- @r3 :link: Particular items | Lower bar for __@z3* related parties and officer pay__
- @r4 :layers: Lower cushion | Pair with __@z4* lower performance materiality__
- @r5 :triangle-alert: Qualitative | Small errors matter if they __@z5* flip profit or break covenants__
- @r6 :file-text: Documentation | Record amounts, __@z6* factors__, and revisions
```

Keep these six rules ready on exam day. [r1] In an odd partial year, take out one-time items first, [z1] then annualize. [r2] When shocks or seasons break profit, use [z2] budgets, averages, or revenue. [r3] Set a lower bar for [z3] related parties and officer pay. [r4] Pair it with [z4] lower performance materiality, or lower tolerable misstatement for public firms. [r5] Never ignore small errors if they [z5] flip profit, break covenants, lift bonuses, or hint at fraud. [r6] And record every amount, [z6] factor, and change.

## Where to go next (outro)

Materiality is never a blind rule: it follows what changes a reasonable user's decision. [links] The full chapter is free on cpabear.com, with practice questions and a simulation on materiality. [next] Next, we plug numbers into the audit risk model and see how inherent risk, control risk, and detection risk balance out. [date] See you there.
