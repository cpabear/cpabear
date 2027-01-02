---
number: 15.3
title: The review report: // not aware of any changes
subtitle: What a CPA does to earn that odd sentence
bear: aud
voice: Boyd
spoken: shine
links: Accounting and Review Services: the chapter, practice questions, and simulations
---

## The job in the middle (hook)

```screen
# More than a compilation, __@ti1 less than an audit__
[left 38]
image middle-step 1:1 w=500
[right]
big A review
list plain
- @asks The CPA __@as2 asks questions__
- @cmp The CPA __@cm2 compares numbers__
- @lmt The reader gets __@lm2* limited assurance__
--- @scl
# The sentence __@ti2 in the middle__ is an odd one
svg h=560
<text class="ax" x="0" y="262">Assurance</text>
<path class="gr" d="M0 290H1580" />
<text x="520" y="262" text-anchor="middle" font-weight="500" data-at="non">None</text>
<column x="835" y="180" width="250" height="110" class="green" data-at="lim" />
<text x="960" y="152" text-anchor="middle" font-weight="500" data-at="lim">Limited</text>
<column x="1275" y="60" width="250" height="230" class="gray" data-at="rea" />
<text x="1400" y="32" text-anchor="middle" font-weight="500" data-at="rea">Reasonable</text>
<text class="ax" x="0" y="366">On financial</text>
<text class="ax" x="0" y="420">statements</text>
<text x="520" y="366" text-anchor="middle" data-at="non">Preparation</text>
<text x="520" y="420" text-anchor="middle" data-at="non">Compilation</text>
<text x="960" y="366" text-anchor="middle" data-at="lim">Review</text>
<text x="1400" y="366" text-anchor="middle" data-at="rea">Audit</text>
<text class="ax" x="0" y="516">The report says</text>
<text x="520" y="516" text-anchor="middle" data-at="non" hl="n2">"No assurance"</text>
<text x="960" y="516" text-anchor="middle" data-at="na" hl="na+0.2*">"Not aware of..."</text>
<text x="1400" y="516" text-anchor="middle" data-at="rea" hl="r2">"In our opinion"</text>
--- @did
# So are __@did+0.3 the numbers right__?
[left 38]
image puzzled-banker 1:1 w=500
[right]
text @did "...not aware of any material // modifications that should be made..."
big @nq __@nq+0.2=yellow Not quite__
text @nq It says what the CPA __@noti* did not notice__
--- @sec
# Who asks for __@who1 a review__?
[left 38]
image laptop 1:1 w=480
[right]
big A startup sells shares online
list plain
- @pub To __@pb2 the public__, on a crowdfunding website
- @secd The SEC decides __@sc2 who checks its numbers__
--- @amt
# The more people put in, __@ti3 the more assurance__
buckets h=190
- @s1 ![owner] __@s1+0.3 Up to $124,000__
  - @c1 __@c1+0.2 Its top officer__ // certifies the numbers
- @s2 ![checklist] __@s2+0.3 Up to $618,000__
  - @c2 An independent // accountant __@c2+0.5 reviews them__
- @s3 ![audit] __@s3+0.3 Over $618,000__
  - @c3 __@c3+0.2 They are audited__
small @firs First sale? A review is enough __@fi2 up to $1,235,000__. SEC, Regulation Crowdfunding, // 17 CFR 227.201(t). The amounts are adjusted every few years.
```

A review is the job in the middle. It's more than a compilation, and [ti1] much less than an audit. [asks] A CPA [as2] asks management questions, [cmp] and [cm2] compares the numbers, [lmt] and the reader gets [lm2] limited assurance. [scl] Here's where it sits. [non] At one end, a compilation says that there's [n2] no assurance. [rea] At the other end, an audit report says, [r2] "in our opinion." [lim] And [ti2] in the middle, there's an odd sentence: [na] "we are not aware of any material modifications." [did] So, did somebody just say that the numbers are right? [nq] Not quite. It's about what the CPA [noti] didn't notice. [sec] And who asks for [who1] a review? Banks do. So does the SEC. Say that a startup sells its shares [pub] to [pb2] the public, on a crowdfunding website. [secd] The SEC decides [sc2] who has to check its numbers first. [amt] [s1] To raise up to $124,000, [c1] its top officer certifies the numbers. [s2] For more than that, up to $618,000, [c2] an independent accountant reviews them. [s3] And past that, [c3] they're audited. [firs] A company that has never done this before can go [fi2] up to $1,235,000 with a review. So the more money that people put in, [ti3] the more assurance the SEC wants for them. [title] In this video, we'll do a review for one company. We'll see [indep] who's allowed to do it, [work] what the work is, [gap] and what happens when a number doesn't fit. Then we'll get [letter] a letter, read [report] the report, and see what changes when [tents] something's wrong, or [doubt] the company's in trouble.

## Can we take the job? (indep)

```screen
# Grizzly Inc. wants __@ti1 a bigger loan__
[left 38]
image gear-shop 1:1 w=500
[right]
big Grizzly Inc.
list plain
- @gear It sells __@ge2 camping gear__
- @priv It is __@pr2 not a public company__
- @ask Its bank asks for __@as2 reviewed statements__
--- @ind
# First, are we __@ti2 independent__?
[left 38]
image brothers 1:1 w=520 | @bro Our partner | @cfo Its CFO
[right]
list plain
- @cw A compilation // __@cw2 can go on without it__
- @rw A review __@rw2=yellow* cannot__
--- @fk
# __@fk+0.3 A close relative__ in a key job
fork
- @q1 Are we independent? ;; Not if a brother is the CFO | @no1 No > __@no2=yellow* We cannot do the review__
- @go (end) __@go2 We can do the review__
text @cmpl With no independence, we can still __@cm2 compile, and say so__
--- @plan
# Then we set up the job
buckets h=190
- @eng ![contract] __@eng+0.2 The engagement letter__
  - @eg1 __@eg2 We sign it__, and so does // the company
- @mat ![scale] __@mat+0.2 Materiality__
  - @mt1 How big a mistake // __@mt2 would matter to a reader__?
```

Our company is Grizzly Inc. [gear] It sells [ge2] camping gear, [priv] and it [pr2] isn't public. It wants [ti1] a bigger loan, [ask] and its bank asks for [as2] reviewed financial statements. We're its CPA firm. [ind] So the first question is about us: are we [ti2] independent? [cw] In a compilation, we could [cw2] go ahead without it, as long as we said so. [rw] In a review, we [rw2] can't. Say that [bro] the partner on this job has a brother, [cfo] and he's Grizzly's CFO. [fk] That's a close relative in a key job, [q1] so we aren't independent. [no1] And we have to [no2] turn the review down. [cmpl] We could still [cm2] compile the statements, with a line that says we're not independent. [go] But our partner has no brother there, so [go2] we can go on. [plan] Two more things before we start. [eng] We need an engagement letter, [eg1] and [eg2] both sides sign it. [mat] And we set materiality, the same idea as in an audit: [mt1] how big would a mistake have to be, before it [mt2] matters to somebody who reads these statements?

## Ask, and compare (work)

```screen
# Most of a review is __@ti1 two things__
cards h=260
- @inq ![review-talk] __@inq+0.3* Inquiry__ ;; We __@in2 ask management__
- @ana ![trend] __@ana+0.3* Analytical procedures__ ;; We compare the numbers // with __@an2 what we expected__
--- @list
# What we ask __@ti2 management__ about
cards h=165
- @i1 ![ledger] __@i1+0.2 Accounting // policies__
- @i2 ![invoice] __@i2+0.2 Recording // of sales__
- @i3 ![handshake] __@i3+0.2 Related // parties__
- @i4 ![calendar] __@i4+0.4 After // year-end__
- @i5 ![covered-eyes] __@i5+0.4 Known // fraud__
--- @less
# It is __@ti3 much less work__ than an audit
table | Review | Audit
- @a1 __@a1+0.2 Ask, and compare__ | Yes | Yes
- @a2 Write to customers | __@n2=yellow Not required__ | Yes
- @a3 Watch the inventory count | __@n3=yellow Not required__ | Yes
- @a4 Understand internal control | __@n4=yellow Not required__ | Yes
- @a5 Assess the risk of fraud | __@n5=yellow Not required__ | Yes
--- @wrong
# On the exam, watch for __@ti4 a step that does not belong__
[left 38]
image envelope 1:1 w=440
[right]
big "In a review, the CPA..."
list
- (v@ok1) @ok1 asks why __@ok2 sales went up__
- (x@bad) @bad __@bad2=yellow* confirms receivables__, // as a normal step
```

So what do we do in a review? Mostly [ti1] two things. [inq] We make inquiries, which means that we [in2] ask management. [ana] And we do analytical procedures: we compare the numbers with [an2] what we expected. [list] What do we ask [ti2] Grizzly's management about? [i1] Its accounting policies. [i2] How it records its sales, and its other transactions. [i3] Its deals with related parties, and anything unusual. [i4] What's happened since the end of the year. [i5] And if it knows of any fraud. [less] Now look at what we don't have to do, because it's [ti3] much less work than an audit. [a1] An auditor asks and compares, too. [a2] But in a review, we [n2] don't have to write to Grizzly's customers to confirm what they owe. [a3] We [n3] don't have to watch anyone count the tents. [a4] We [n4] don't study internal control, [a5] and we [n5] don't assess the risk of fraud. We only ask if management knows of any. [wrong] So on the exam, watch for [ti4] a step that doesn't belong. [ok1] A CPA who asks why [ok2] sales went up? That's a review. [bad] A CPA who [bad2] confirms receivables with the customers, as a normal step? That belongs in an audit.

## A number that doesn't fit (gap)

```screen
# One of these __@ti1 does not fit__
table Grizzly Inc. | Year 1 | Year 2 | Change
- @sal Sales | $2,000,000 | $2,100,000 | ((@s5=black 5%))
- @rec Receivables | 200,000 | 280,000 | ((@r40 40%))
text @tenth In Year 1, customers owed __@tn2 10% of sales__
--- @exp
# We expected receivables of __@ti2 $210,000__
[left 38]
image aging-piles 1:1 w=480
[right]
stack max=280000 Receivables, Year 2
- @ex1 gray 210000 __@ex2 $210,000__ ;; 10% of sales of __@ex0 $2,100,000__
- @ex3 green 70000 __@ex4 $70,000__ ;; More than we expected
--- @why
# So we __@ti3 ask why__
[left 38]
image waiting-bill 1:1 w=480
[right]
note @w1 Why did it go up __@w1b so much__? ;; @w2 One big store __@w2b is paying late__
note @w3 Is the allowance __@w3b big enough__? ;; @w4 __@w4b=yellow No__, so Grizzly Inc. raises it
text @fnd We found a real problem // __@fn2* by asking__
```

Let's see how that finds a problem. [sal] Grizzly's sales went up by [s5] 5%. [rec] But what its customers owe went up by [r40] 40%, and those two [ti1] don't fit. [tenth] Last year, customers owed [tn2] 10% of sales. [exp] So this year, we expected [ex1] 10% of [ex0] $2,100,000, which is [ti2] [ex2] $210,000. That's our expectation. [ex3] And Grizzly has [ex4] $70,000 more than that. [why] In an audit, we might write to the customers. In a review, we [ti3] ask management. [w1] Why did it go up [w1b] so much? [w2] Because one big store [w2b] is paying late. And one answer leads to the next question. [w3] If that store might not pay, is the allowance [w3b] big enough? [w4] It [w4b] isn't, and Grizzly raises it before the statements go out. [fnd] So a review can find a real problem. It just finds it [fn2] by asking.

## Then management signs (letter)

```screen
# Management puts it __@ti1 in writing__
[left 57]
doc Grizzly Inc. ;; To our accountants, March 3
- @l1 We __@l1a are responsible__ for // the financial statements.
- @l2 We recorded __@l2a every transaction__.
- @l3 We told you of __@l3a any known fraud__.
- @l4 We __@l4a answered you truthfully__.
[right]
note @l5 Who signs? ;; __@l5+0.4 The CEO and the CFO__
note @who For what? ;; __@yrs Every year__ // in our report
--- @date
# The letter and the report have __@ti2 the same date__
timeline -0.4..3.2 pad=0
- @ye year gray -0.4..0 Year 2
- @ye year gray 0..3.2 Year 3
- @ye 0 w=260 December 31 ;; Year-end
- @pr 1 w=260 __@pr2 February 24__ ;; One question is still open
- @an 2 w=260 __@an2* March 3__ ;; The signed letter, // and our report
- @bk 3 w=260 __@bk2 March 10__ ;; The bank gets it
--- @ref
# What if management __@ti3 won't sign__?
[left 38]
image torn-report 1:1 w=440
[right]
big The review is __@inc not complete__
list
- (x@dis) @dis A review has __@di2=yellow* no disclaimer__
- (x@nor) @nor So there is __@nr2=yellow* no report at all__
```

All of those answers were just talk, so management puts them [ti1] in writing. It's a representation letter, just like in an audit, and a compilation doesn't need one. [l1] Management says that it's [l1a] responsible for the statements, [l2] that it's recorded [l2a] every transaction, [l3] that it's told us about [l3a] any fraud it knows of, [l4] and that it [l4a] answered us truthfully. [l5] The top officers sign it, [who] and it covers [yrs] every year in our report. [date] And look at the dates. [ye] Grizzly's year ended on December 31. [pr] By [pr2] February 24, we've finished most of our work, and we're still waiting to hear about that store. [an] On [an2] March 3, we get the answer, and the signed letter. So that's the date of our report, and the two always [ti2] match. [bk] The bank gets it on [bk2] March 10, and that changes nothing. [ref] What if management [ti3] won't sign, or won't answer us? Then the review is [inc] not complete. In an audit, that could lead to a disclaimer. [dis] But a review has [di2] no disclaimer. [nor] If we can't finish, we don't issue [nr2] any report at all.

## The report, word by word (report)

```screen
# First, what a review is, and __@ti1 what it is not__
[left 60]
doc Independent Accountant's Review Report
- @h0 ...primarily applying __@h0a=line analytical__
- @h0+0.1 __@h0a+0.3=line procedures__ ... and __@h0b=line making inquiries__...
- @h1 A review is __@h1a=line substantially less in__
- @h1+0.1 __@h1b=line scope than an audit__... Accordingly,
- @h2 we __@h2a=line do not express such an opinion__.
[right]
note @t0 In the title ;; __@t1* "Independent"__
note @h2 No opinion ;; That takes an audit
--- @wj
# In the middle, __@wj1 whose job is what__
buckets h=190
- @mg ![owner] __@mg+0.2 Management's responsibility__
  - @mg1 __@mg2 The statements__, and the // internal control behind them
- @us ![review-talk] __@us+0.2 Accountant's responsibility__
  - @us1 __@us2 The review__, under the // AICPA's standards (SSARSs)
  - @us3 We have to be __@us4* independent__
--- @con
# And it ends with __@ti2 the conclusion__
[left 60]
doc Accountant's Conclusion
- @c1 Based on our review, we are
- @c1+0.1 __@c2=line not aware of any material__
- @c1+0.2 __@c3=line modifications__ that should be made
- @c1+0.3 to the accompanying financial
- @c1+0.4 statements in order for them to be
- @c1+0.5 __@c4=line in accordance with accounting__...
[right]
note @mod In plain words ;; __@md2* We noticed nothing big__ // that has to change
--- @two
# Two reports, and __@ti3 two kinds of answers__
table | Audit | Review
- @v1 The answer comes | __@v1a First__ | __@v1b* Last__
- @v2 It says | __@v2a "In our opinion"__ | __@v2b* "Not aware of"__
- @v3 It is about | __@v3a The statements__ | __@v3b What we noticed__
text @neg Another name for it is __@ng2* negative assurance__
--- @sup
# Grizzly Inc. __@ti4 adds a schedule__ of its expenses
buckets h=190
- @su1 ![magnifier] We __@su2 reviewed it, too__
  - @su1 __@su3* "Not aware of"__ // covers the schedule
- @su4 ![dusty-files] We __@su5=yellow did not__
  - @su4 __@su6=yellow* No assurance__ on it
```

Now the report. [t0] The title says [t1] "independent," because we have to be. [h0] At the top, it says what a review is: mostly [h0a] analytical procedures, [h0b] and inquiries. [h1] Then it says what a review [ti1] isn't. It's [h1a] "substantially less in [h1b] scope than an audit." [h2] So we [h2a] don't express an opinion. That takes an audit. [wj] In the middle, there are two sections about [wj1] whose job is what. [mg] [mg1] Management is responsible for [mg2] the statements, and for the internal control behind them. [us] [us1] We're responsible for [us2] the review, under the AICPA's standards. [us3] And we're required to be [us4] independent. [con] Then, at the very end, comes [ti2] the conclusion. [c1] Based on our review, we are [c2] "not aware of any material [c3] modifications that should be made," for the statements to be [c4] in accordance with GAAP. A modification is just a change. [mod] So in plain words, we [md2] noticed nothing big that has to change. [two] Put the two reports side by side, and they give [ti3] two kinds of answers. [v1] An audit report gives its answer [v1a] first. A review report gives it [v1b] last. [v2] The audit says, [v2a] "in our opinion." The review says, [v2b] "not aware of." [v3] The first is a statement about [v3a] the numbers. The second is about us, and [v3b] what we noticed. [neg] That's why some people call it [ng2] negative assurance. [sup] And what if Grizzly [ti4] adds something extra, like a schedule of its selling expenses? [su1] If we [su2] did our review work on that, too, our report says that we're [su3] not aware of anything there, either. [su4] If we [su5] didn't, it says that we give [su6] no assurance on it.

## The tents leave something out (tents)

```screen
# The cost of a tent __@ti1 leaves something out__
[left 38]
image sewing-tent 1:1 w=480
[right]
big What Grizzly Inc. counts
list
- (v@m1) @m1 __@m1+0.2 Material__
- (v@m2) @m2 __@m2+0.2 Labor__
- (x@m3) @m3 __@m3+0.2=yellow* Overhead__, such as // the workshop's rent
text @gaap GAAP counts __@ga2 all three__
--- @how
# It __@ti2 won't fix them__, so how bad is it?
fork
- @f1 Is it __@f1a material__? ;; Most of the inventory __@f1b is tents__ | @f0 No > The conclusion stays as it is
- @f2 (no) Is it __@f2a pervasive__? ;; Only the inventory is wrong | @f3 No > __@f3a* A qualified conclusion__
- @f4 (end) __@f4a An adverse conclusion__
--- @exc
# A qualified one says __@ti3 "except for"__
[left 60]
doc Qualified Conclusion
- @e1 Based on our review, __@e1a=line except for the__
- @e1+0.1 __@e1b=line effect of the matter described__ in the
- @e1+0.2 Basis for Qualified Conclusion
- @e1+0.3 paragraph, we are __@e1c=line not aware of any__
- @e1+0.4 material __@e2=line modifications__...
[right]
note @bas One more section first ;; __@bs2 What is wrong__, and what GAAP requires
```

That was an easy one. Now change one fact. Grizzly makes its own tents. [m1] It counts the material [m2] and the labor in their cost, [m3] but it [ti1] leaves out the overhead, like the rent of the workshop. [gaap] GAAP wants [ga2] all three in the cost of inventory. [how] We ask Grizzly to fix it, and it [ti2] won't. So we ask two questions. [f1] Is it [f1a] material? Yes. Most of its inventory [f1b] is tents. [f0] If it weren't, our conclusion could stay as it is. [f2] Is it [f2a] pervasive, which means all through the statements? [f3] No, so it's [f3a] a qualified conclusion. [f4] If it were, we'd give [f4a] an adverse one: the statements are not in accordance with GAAP. [exc] The qualified report has one more section. [bas] It says [bs2] what's wrong, and what GAAP requires. Then comes the conclusion, with [ti3] two more words: [e1] [e1a] "except for the [e1b] effect of the matter described," we're [e1c] not aware of any other [e2] changes. So it tells the reader that the problem is in one place, and where to find it.

## When the company is in trouble (doubt)

```screen
# Will Grizzly Inc. __@ti1 last another year__?
[left 38]
image worried 1:1 w=480
[right]
big Substantial doubt
list plain
- @du A big loan __@du2 comes due in June__
- @cn It __@cn2=yellow cannot pay it__
- @chk We ask about its plans, // and __@ck2 read the note__
--- @out
# What our report __@ti2 does about it__
table What we find | Our report
- @o1 Doubt, and __@o1a the note says so__ | __@o1b* A section of its own__
- @o2 The plans __@o2a take the doubt away__ | No section needed
- @o3 Doubt, and __@o3a the note leaves it out__ | __@o3b=yellow* Qualified or adverse__
```

One more change. A review isn't designed to find out if a company [ti1] will last another year. But we do have to think about it. [du] Say that a big loan [du2] comes due in June, [cn] and Grizzly [cn2] can't pay it. [chk] We ask about its plans, and we [ck2] read what the note says. [out] And then our report [ti2] works like an auditor's. [o1] If there's substantial doubt, and [o1a] the note explains it, our conclusion doesn't change. The report just gets [o1b] a section of its own that says so. [o2] If the plans [o2a] take the doubt away, it doesn't need one. [o3] And if [o3a] the note leaves it out, that breaks GAAP, so the conclusion is [o3b] qualified or adverse.

## From the first question to the last line (recap)

```screen
# A review, from start to finish
recap
- @r1 :user-check: Who | We have to be __@z1* independent__
- @r2 :message-circle-question: The work | We __@z2* ask, and we compare__
- @r3 :pen-line: The letter | Signed, with __@z3* our report's date__
- @r4 :file-text: The conclusion | __@z4* "Not aware of,"__ at the very end
- @r5 :triangle-alert: Something is wrong | __@z5* Qualified__ or __@z6* adverse__
- @r6 :circle-off: We cannot finish | __@z7* No report__
```

So here's a review, from start to finish. [r1] We have to be [z1] independent. If we aren't, we say no. [r2] We [z2] ask, and we compare, and we keep asking until the answers fit. [r3] Management signs a letter with [z3] the same date as our report. [r4] The conclusion comes last, and it says that we're [z4] not aware of anything that has to change. [r5] If something is wrong, and management won't fix it, that's [z5] qualified, or [z6] adverse if it's pervasive. [r6] And if we can't finish, there's [z7] no report.

## Where to go next (outro)

[links] So the next time you read "not aware of," you'll know how much work is behind it, and how much isn't. [next] In the next video, the CPA finds a mistake, and the client won't fix it. [date] Before you go, write down the one thing you want to remember.
