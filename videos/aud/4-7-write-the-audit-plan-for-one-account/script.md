---
number: 4.7
title: Write the audit plan // for one account
subtitle: From last year's file to hours, staff, and supervision
bear: bicycle
voice: Gillian
spoken: shine
links: Planning the Audit: the chapter, practice questions, and a simulation
---

## One line that says nothing (hook)

```screen
# An audit plan is __@pl a list of steps__
[left 38]
image checklist 1:1 w=480
[right]
big Each step says
list plain
- @s1 __@s1+0.2 What__ to do
- @s2 __@s2+0.2 When__ to do it
- @s3 __@s3+0.2 How much__ of it to do
--- @bad
# Here is __@bd=yellow a bad step__
[left 38]
image no-review 1:1 w=480
[right]
big @b1 "Check receivables."
list plain
- @b2 Check them __@b2b=yellow for what__?
- @b3 __@b3b=yellow How many__ of them?
- @b4 And __@b4b=yellow when__?
--- @good
# Here is __@gd a better one__
big @g0 "On December 31, write to 35 customers, // and ask what they owe."
table The exam's word | What it means | In this step
- @g1 __@g1+0.2 Nature__ | What kind of test | Write to customers
- @g2 __@g2+0.2 Timing__ | When | December 31
- @g3 __@g3+0.2 Extent__ | How much | 35 customers
- @g4 __@g4b* Assertion__ | @g4 Why we do it | @g5 __@g5b To see if the debts are real__
```

Before auditors test an account, they write an audit plan. It's [pl] a list of steps. Each step says [s1] what to do, [s2] when to do it, [s3] and how much of it to do. [bad] Say that [bd] one step says, [b1] "Check receivables." Could you do that? [b2] Check them [b2b] for what? [b3] [b3b] How many of them? [b4] And [b4b] when? [good] Here's [gd] a better one. [g0] "On December 31, write to 35 customers, and ask what they owe." Now you know [g1] the nature of the test, which means what kind it is. You know [g2] the timing, [g3] and the extent, which means how much. [g4] And a good step says one more thing. [g4b] The assertion is the reason for the test. [g5] Here, we want to see if [g5b] the debts are real. [title] In this video, we'll plan [panda] one account. We'll look at [changed] what's new this year, and ask four questions: [real] are the debts real, [pay] will they be paid, [when] are they in the right year, and are they free to use? Then we'll [gap] look for holes, and plan [hours] the hours and the people. And at the end, two things go wrong: [ask] a question that nobody can answer, [over] and 40 hours too many.

## One account at one company (panda)

```screen
# Panda Apparel Inc. __@a1 makes winter coats__
[left 38]
image sale-coat 1:1 w=480
[right]
list plain
- @a2 Shops get the coats now, and __@a2b pay later__
- @a3 What they owe is its __@a3b* accounts receivable__
- @a4 At year-end, that is about __@a4b $6 million__
- @a5 It is not a public company: __@a5b AICPA standards__
--- @old
# Last year's plan is __@o0 in the file__
doc Audit plan: accounts receivable ;; Panda Apparel Inc., Year 1
- @o1 Write to customers | __@o1b 15__, about October 31
- @o2 Check shipments near year-end | __@o2b 10__
- @o3 Will they pay? | Look at __@o3b who did not pay in the past__
- @o4 Rely on one control | __@o4b A clerk matches each bill // to a shipping paper__
- @o5 Time that it took | ((@o5b=black 60 hours))
```

Our client, Panda Apparel Inc., [a1] makes winter coats, and sells them to shops. [a2] The shops get the coats now, and [a2b] pay later. [a3] So they owe Panda money, and that's its [a3b] accounts receivable. [a4] At the end of this year, Year 2, it's [a4b] about $6 million. [a5] Panda isn't a public company, so we follow [a5b] the AICPA's standards. [old] We were its auditors last year, too, so [o0] there's already a plan in the file. [o1] We wrote to [o1b] 15 customers about what they owed on October 31. [o2] We checked [o2b] 10 shipments near year-end. [o3] To see if the shops would pay, we looked at [o3b] who hadn't paid in the past. [o4] And we relied on one control. Before a bill goes out, [o4b] a clerk matches it to a shipping paper, to see that the coats really left. [o5] All of that took [o5b] 60 hours.

## What has changed since then (changed)

```screen
# A lot has happened __@t0 since that plan__
timeline -0.4..12.4 pad=0
- year gray 0..12 Year 2
- @t1 1.4 w=290 __@t1+0.2 February__ ;; Some bills were // __@t1b=yellow never matched__
- @t2 4.3 w=290 __@t2+0.2 April__ ;; 120 new shops, // with __@t2b 90 days to pay__
- @t3 7.3 w=320 July ;; A bank loan, __@t3b backed // by the receivables__
- @t4 10.2 w=290 __@t4+0.2 September__ ;; __@t4b A bonus__ on sales // by December 31
--- @wor
# Turn each change into __@w0 a question__
table What changed | What we ask | The assertion
- @w1 Bills were not matched | @w1b Is every debt real? | @w1c __@w1c+0.2* Existence__
- @w2 New shops | @w2b Will they pay? | @w2c __@w2c+0.2* Valuation__
- @w3 A bonus on sales | @w3b Was it sold this year? | @w3c __@w3c+0.2* Cutoff__
- @w4 A bank loan | @w4b Are the debts free and clear? | @w4c __@w4c+0.2* Rights__
--- @rsk
# The first steps __@r0 look for the risks__
[left 38]
image explains-books 1:1 w=480
[right]
big @r1 Risk assessment procedures
list plain
- @r2 Ask the credit manager __@r2b who is late__
- @r3 Follow __@r3b one sale__, from order to payment
- @r4 Compare how old the debts are // __@r4b with last year__
text @r5 The steps after these __@r5b* test the number__
```

So what's [t0] different in Year 2? [t1] In February, near the end of last year's audit, we found bills that the clerk had [t1b] never matched. [t2] In April, Panda started to sell to 120 new shops, and gave them [t2b] 90 days to pay. [t3] In July, it got a bank loan. If Panda can't pay it back, [t3b] the bank can take the receivables. [t4] And in September, the sales team was promised [t4b] a bonus on everything sold by December 31. [wor] Each of those gives us [w0] a question. [w1] If bills weren't matched, [w1b] is every debt real? [w1c] That's existence. [w2] The new shops. [w2b] Will they pay? [w2c] That's valuation. [w3] The bonus. [w3b] Was each coat really sold this year? [w3c] That's cutoff. [w4] And the loan. [w4b] Does Panda own the debts, free and clear? [w4c] That's rights. [rsk] So the plan starts with steps that [r0] look for the risks. [r1] They're called risk assessment procedures. [r2] We ask the credit manager [r2b] who's late. [r3] We follow [r3b] one sale through the system, from the order to the payment. [r4] And we compare how old the debts are [r4b] with last year. [r5] Those tell us where to look. The steps after them [r5b] test the number itself.

## Are the debts real? (real)

```screen
# Last year, we wrote to customers __@e0 early__
[left 38]
image postbox 1:1 w=480
[right]
list plain
- @e1 We asked about October 31, __@e1b two months early__
- @e2 Why was that all right?
- @e3 We __@e3b trusted the clerk__ for November and December
- @e4 This year, __@e4b=yellow we can't__
--- @chg
# So two things change, and __@c0 one stays__
table Writing to customers | Year 1 | Year 2
- @c1 Timing | @c1 October 31 | @c1b ((@c1b+0.3 December 31))
- @c2 Extent | @c2 15 customers | @c2b ((@c2b+0.3 35 customers))
- @c3 Nature | @c3 A letter | @c3b A letter
text @c4 An answer __@c4b* from outside the company__ is already strong evidence
--- @drop
# And one step __@d0=yellow comes out__
[left 38]
image invoice-keying-clerk 1:1 w=460
[right]
big Do we test the clerk's work?
list plain
- @d1 We test a control __@d1b* if we plan to rely on it__
- @d2 This year, we don't
- @d3 So the work goes into __@d3b testing the balance__
```

First, are the debts real? Last year, we wrote to customers [e0] early. [e1] We asked what they owed on October 31, [e1b] two months before year-end. [e2] Why was that all right? [e3] Because we [e3b] trusted the clerk. If every bill is matched, November and December are probably fine, too. [e4] This year, [e4b] we can't count on that. [chg] So two things change, and [c0] one stays the same. [c1] The timing was October 31, [c1b] and now it's December 31, so that no months are left out. [c2] The extent was 15 customers, [c2b] and now it's 35. [c3] But the nature, a letter, [c3b] stays. [c4] An answer [c4b] from outside the company is already strong evidence. [drop] And one of last year's steps [d0] comes out. Do we still test what the clerk does? [d1] You test a control [d1b] when you plan to rely on it. [d2] This year, we don't. [d3] So that time goes into [d3b] the balance itself.

## Will the new shops pay? (pay)

```screen
# The new shops __@p0=yellow have no past__
[left 38]
image too-new-for-history 1:1 w=440
[right]
text Last year, we asked __@p1 who had not paid before__. // The 120 new shops have __@p2=yellow never had to__.
stack max=6000000 h=90 What the shops owe: $6,000,000
- @p3 green 1500000 __@p3b $1,500,000__ ;; New shops
- @p4 gray 4500000 $4,500,000 ;; Old ones
--- @aft
# So look at __@f0 what happens next__
[left 38]
image january-payment 1:1 w=480
[right]
big @f1 Cash that comes in after year-end
list plain
- @f2 A shop that pays in January // __@f2b* was able to pay__
- @f3 That's a better test than a guess // __@f3b from the past__
--- @nd
# But some of it __@n0=yellow comes too late__
timeline -24..100 pad=0
- year gray -24..12 Year 2
- year green 12..100 Year 3
- @n1 1 w=300 __@n1+0.2 December 20__ ;; A bill, due in 90 days
- @n2 71 w=300 __@n2+0.2 February 28__ ;; Our report is due
- @n3 91 w=300 __@n3+0.2=yellow March 20__ ;; The bill is due
text @n4 A bill that is not due yet __@n4b=yellow tells us nothing__
text @n5 So read __@n5b* the credit files__: what did Panda Apparel Inc. know // before it said yes to this shop?
```

Second, will they pay? [p0] Here, last year's step doesn't work. It asked [p1] who hadn't paid before. But our 120 new shops have [p2] never had to pay Panda before. [p3] And they owe [p3b] $1,500,000. [p4] That's a quarter of the whole account. [aft] So we change the nature of the test. We look at [f0] what happens next. [f1] How much cash comes in after year-end? [f2] If a shop pays in January, then [f2b] it was able to pay. [f3] And that's much better than a guess [f3b] from the past. [nd] But there's [n0] a catch. [n1] Say that a shop gets its bill on December 20, with 90 days to pay. [n2] Our report is due on February 28. [n3] But the bill isn't due until March 20. [n4] So if that shop hasn't paid when we finish, it [n4b] tells us nothing. [n5] For bills like that, we read [n5b] the credit files. What did Panda know about this shop, before it said yes?

## Right year, and free to use? (when)

```screen
# A bonus makes people __@q0=yellow hurry__
timeline 25.4..37.4 pad=0
- year gray 25.4..32 Year 2
- year green 32..37.4 Year 3
- @q1 28 w=300 __@q1+0.2 December 28__ ;; A shop orders coats
- @q2 31 w=300 __@q2+0.2=yellow December 31__ ;; The sale is recorded
- @q3 35.5 w=300 __@q3+0.2 January 4__ ;; The coats leave
text @q4 The bonus is for Year 2, but __@q4b* the sale belongs to Year 3__
--- @sh
# The step: compare __@h0 two dates__
[left 50]
columns h=360 lines=1
- @h1 gray Year 1 | ((@h1b=black 10))
- @h2 green Year 2 | ((@h2b 30))
[right]
big Shipments that we check
list plain
- @h3 __@h3b When__ did the coats leave?
- @h4 __@h4b When__ was the sale recorded?
- @h5 From __@h5b* both sides__ of December 31
--- @ln
# The bank has __@l0 a claim on the receivables__
[left 38]
image loan 1:1 w=460
[right]
list plain
- @l1 The step: __@l1b* read the loan agreement__
- @l2 Panda Apparel Inc. __@l2b still owns__ the debts
- @l3 But they are __@l3b promised to the bank__
- @l4 So the notes have to __@l4b* tell the reader__
```

Third, is each sale in the right year? Remember the bonus. It makes people [q0] hurry. [q1] Say that on December 28, a shop orders some coats. [q2] The sale is recorded on December 31, just in time for the bonus. [q3] But the coats leave on January 4. [q4] So [q4b] that sale belongs to Year 3. [sh] To catch that, we compare [h0] two dates. [h1] Last year, we did it for [h1b] 10 shipments. [h2] This year, it's [h2b] 30. [h3] [h3b] When did the coats leave? [h4] And [h4b] when was the sale recorded? [h5] We take them from [h5b] both sides of December 31, because a sale can be too early, or too late. [ln] And fourth, are the debts free and clear? The bank has [l0] a claim on them now. [l1] So there's a new step. We [l1b] read the loan agreement. [l2] Panda [l2b] still owns the debts. [l3] But it has [l3b] promised them to the bank. [l4] So the notes to the statements have to [l4b] tell the reader.

## Every step gets its assertion (gap)

```screen
# Here is __@k0 the new plan__
doc Audit plan: accounts receivable ;; Panda Apparel Inc., Year 2
- @k1 Write to 35 customers, December 31 | __@k1b* Existence__
- @k2 Cash after year-end, and credit files | __@k2b* Valuation__
- @k3 Dates of 30 shipments | __@k3b* Cutoff__
- @k4 Read the loan agreement | __@k4b* Rights__
--- @hol
# The right-hand side __@v0 shows the holes__
table Assertion | Last year's plan | This year's plan
- @v1 Existence | @v1 Yes | @v1 Yes
- @v2 Valuation | @v2 Yes | @v2 Yes
- @v3 Cutoff | @v3 Yes | @v3 Yes
- @v4 Rights | @v4b __@v4b+0.2=yellow Nothing__ | @v4c __@v4c+0.2* Yes__
text @v5 If we had copied the old plan, __@v5b=yellow nobody would have read the loan__
--- @com
# And is anything __@m0 missing__?
[left 38]
image missing-names-in-list 1:1 w=480
[right]
big @m1 That's __@m1b* completeness__
list plain
- @m2 With receivables, we worry more // that the number is __@m2b too high__
- @m3 But check: start with __@m3b the shipping paper__, // and look for __@m3c the bill__
- @m4 The same 30 shipments __@m4b can do it__
```

Here's [k0] the new plan. Beside each step, we write its assertion. [k1] The letters are for [k1b] existence. [k2] The cash after year-end, and the credit files, are for [k2b] valuation. [k3] The 30 shipments are for [k3b] cutoff. [k4] And the loan agreement is for [k4b] rights. [hol] Why write that down? Because it [v0] shows you the holes. Try it on last year's plan. [v1] It tested existence, [v2] valuation, [v3] and cutoff. [v4] But what about rights? [v4b] There was nothing, because there was no loan. [v4c] This year, we need it. [v5] If we'd just copied the old plan, [v5b] nobody would have read that loan agreement. [com] And is anything [m0] missing? [m1] That's [m1b] completeness. [m2] With receivables, the bigger worry is usually that the number is [m2b] too high. [m3] But we can still check. Start with [m3b] a shipping paper, and look for [m3c] the bill. [m4] So the same 30 shipments [m4b] can do that, too.

## How many hours, and whose? (hours)

```screen
# Start from the hours __@x0 it really took__
bridge h=430
- @x1 (start) Last // year | ((@x1b=black 60))
- @x2 Letters | +15
- @x3 New // shops | +12
- @x4 Shipments | +8
- @x5 Loan | +5
- @x6 (total) This year's // budget | ((@x6b 100))
--- @who
# Then share them out __@y0 by level__
columns h=400 lines=1
- @y1 gray Staff | ((@y1b=black 50))
- @y2 gray Senior | ((@y2b=black 30))
- @y3 gray Manager | ((@y3b=black 14))
- @y4 green Partner | ((@y4b 6))
text @y5 A budget is a plan, __@y5b=yellow not a limit__. Every test still gets finished.
--- @sen
# The senior __@z0 is new to this client__
[left 38]
image newcomer-midyear 1:1 w=500
[right]
big So the partner plans to
list ticks
- @z1 __@z1b* Direction__: go over the risks first
- @z2 __@z2b* Supervision__: meet every week
- @z3 __@z3b* Review__: read the work in detail
--- @cmp
# More risk, __@j0 closer supervision__
table | Cash | Receivables
- @j1 Risk | @j1 Low | @j1b __@j1b+0.2 High__
- @j2 The senior | @j2 4 years on this client | @j2b __@j2b+0.2 New__
- @j3 Supervision and review | @j3 The manager reviews it // at the end | @j3b __@j3b+0.2* The partner, every week__
text @j4 Either way, __@j4b* the engagement partner__ is responsible for the whole audit
```

Next is the time budget. You start from the hours that last year's work [x0] really took. [x1] That's [x1b] 60. [x2] More letters, all at year-end, add 15. [x3] The new shops add 12. [x4] The extra shipments add 8. [x5] And the loan adds 5. [x6] So this year's budget is [x6b] 100 hours. [who] Then you share them out [y0] by level. [y1] The staff get [y1b] 50 hours, [y2] the senior gets [y2b] 30, [y3] the manager [y3b] 14, [y4] and the partner [y4b] 6. [y5] And a budget is [y5b] not a limit. If a test takes longer, we still finish it. [sen] Our senior on receivables is good, but [z0] new to this client. So the partner plans three things. [z1] The first is [z1b] direction. They go over the risks together, before any test starts. [z2] Then [z2b] supervision. They meet every week. [z3] And [z3b] review. The partner reads the work in detail. [cmp] With cash, it's different, because [j0] the risk is different. [j1] Cash is a low risk, [j1b] and receivables are a high one. [j2] The senior on cash has been here for 4 years, [j2b] and ours is new. [j3] So for cash, the manager reviews the work at the end. [j3b] For receivables, it's the partner, every week. [j4] But either way, [j4b] the engagement partner is responsible for the whole audit.

## When nobody is sure (ask)

```screen
# In January, we find __@u0=yellow a surprise__
[left 38]
image banker 1:1 w=460
[right]
big Panda Apparel Inc. sold $500,000 // of its receivables
list plain
- @u1 A finance company __@u1b paid cash__ for them
- @u2 But if the shops don't pay, // Panda Apparel Inc. __@u2b=yellow has to give it back__
- @u3 So is that __@u3b a sale, or a loan__?
--- @con
# The partner asks for __@i0 a consultation__
[left 38]
image phonecall 1:1 w=480
[right]
list numbers
- @i1 Ask __@i1b the right people__ ;; @i1c Such as the firm's national office
- @i2 Agree on __@i2b the question and the answer__
- @i3 __@i3b Write both down__
- @i4 __@i4b* Do what was decided__
--- @dis
# What if two people __@aa0=yellow still disagree__?
fork
- @aa1 Is it settled, by the firm's own policy? | @aa2 No > __@aa2b=yellow* The report can't be dated__
- @aa3 (end) Write down the answer, and follow it
small @aa4 It could be two people on the team, or __@aa4b the engagement quality reviewer__
```

Now, the first thing that goes wrong. In January, we find [u0] a surprise. Panda sold $500,000 of its receivables. [u1] A finance company [u1b] paid cash for them. [u2] But if the shops don't pay, Panda [u2b] has to give that money back. [u3] So is that [u3b] a sale, or is it really a loan? Nobody on our team is sure. [con] When a question is that hard, the partner makes sure that we ask for help, with [i0] a consultation. [i1] You ask [i1b] the right people, [i1c] such as the experts at your firm's national office. [i2] You agree on [i2b] the question, and the answer. [i3] You [i3b] write them both down. [i4] And then you [i4b] do what was decided. [dis] But what if two people [aa0] still disagree? [aa4] They could both be on the team, or one could be [aa4b] the engagement quality reviewer, who isn't. [aa1] Then the firm's own policy says how to settle it. [aa2] And until it's settled, [aa2b] the report can't be dated. [aa3] Once it is, write down the answer, and follow it.

## Forty hours too many (over)

```screen
# By the middle of February, we are __@bb0=yellow over budget__
stack max=140 Hours spent on receivables: 140
- @bb1 gray 100 100 ;; The budget
- @bb2 green 40 __@bb2b=yellow 40__ ;; 40% over
text @bb3 6 of the 35 customers say: __@bb3b=yellow "We don't owe that."__
text @bb4 All 6 got coats in January that were __@bb4b=yellow billed in December__
--- @tmp
# Do we __@cc0=yellow cut a test__ to save time?
[left 38]
image hourjar 1:1 w=460
[right]
big @cc1 No. The extra hours __@cc1b* tell us something__
list plain
- @cc2 Cutoff is __@cc2b=yellow worse than we thought__
- @cc3 So first, find out __@cc3b why those 6 disagree__
--- @fix
# Then change __@dd0 the plan, and the budget__
table | In October | In February
- @dd1 Shipments that we check | @dd1 30 | @dd1b ((@dd1b+0.3 60))
- @dd2 Hours | @dd2 100 | @dd2b ((@dd2b+0.3 165))
text @dd3 Write down __@dd3b* what changed, and why__
```

And the second thing. By the middle of February, we're [bb0] over budget. [bb1] We planned 100 hours, [bb2] and we've spent [bb2b] 40 more. Why? [bb3] We wrote to 35 customers, and 6 of them answered, [bb3b] "We don't owe that." [bb4] All 6 got coats in January that Panda had [bb4b] billed in December. [tmp] So do we [cc0] skip a few shipments, and save some time? [cc1] That's backward. Those extra hours [cc1b] are telling us something. [cc2] Cutoff is [cc2b] worse than we thought. [cc3] So first, we find out [cc3b] why those 6 customers disagree. [fix] Then we change [dd0] the plan, and the budget. [dd1] We planned to check 30 shipments. [dd1b] Now it's 60. [dd2] The budget was 100 hours, [dd2b] and now it's 165. [dd3] And we write down [dd3b] what changed, and why. You keep planning until the audit is done.

## One account, one plan (recap)

```screen
# The plan for one account
recap
- @z11 :folder-open: Last year's plan | Ask __@re1* what has changed__
- @z12 :circle-help: Each change | Turn it into a question, and __@re2* an assertion__
- @z13 :list-checks: Each step | Give its __@re3* nature, timing, and extent__
- @z14 :search: Look for holes | Does every assertion __@re4* have a step__?
- @z15 :clock: Hours and people | More time and review __@re5* where the risk is__
- @z16 :refresh-cw: A surprise | Change the plan, and __@re6* write down why__
```

So, to plan one account, [z11] take last year's plan, and ask [re1] what has changed. [z12] Turn each change into a question, and [re2] an assertion. [z13] For each step, write down [re3] the nature, the timing, and the extent. [z14] Then look for holes. Does every assertion [re4] have a step? [z15] Put more hours, and more review, [re5] where the risk is. [z16] And when something surprises you, change the plan, and [re6] write down why.

## Where to go next (outro)

[links] Somebody else should be able to pick up your plan, and know exactly what to do, and why. [next] In the next video, we'll look at the numbers that a company watches, because those are the ones that it might fake. [date] Bring a warm coat.
