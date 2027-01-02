---
number: 15.4
title: A mistake // the client will not fix
subtitle: One broken machine, and what each reader is told about it
bear: books
voice: Wren
spoken: shine
links: Accounting and Review Services: the chapter, practice questions, and simulations
---

## The machine that isn't worth anything (hook)

```screen
# What if the client __@ti1=yellow says no__?
[left 40]
image shows-owner 4:3 w=560
[right]
big We find a mistake in the statements
list
- (x@h1) @h1 They are the client's, so // __@h1a we can't change them__
- (x@h2) @h2 But we can't __@h2a say nothing__
text @h3 So what do we __@h3a* tell the reader__?
--- @mb
# It isn't worth __@ti2 anything__ now
[left 40]
image broken-melter 1:1 w=500
[right]
big Moon Bear Candles
list plain
- @m1 This machine __@m1a melts wax__
- @m2 In October, __@m2a it cracked__
- @m3 In the books: ((@m3a $90,000))
--- @pf
# The profit is __@ti3=yellow $90,000 too high__
stack max=150 Net income of Moon Bear Candles, Year 2
- @p1 gray 150 __@p1a $150,000__ ;; In the books
stack max=150
- @p2 green 60 __@p2a $60,000__ ;; Without the machine
note @p3 The owner says no ;; "The bank __@p3a* is going to see that."__
```

A client's financial statements have a mistake. We tell the client, and [ti1] the client says no. Now what? [h1] They aren't our statements, so [h1a] we can't change them. [h2] But we can't put our name next to them and [h2a] say nothing. [h3] So we have to decide what to [h3a] tell the reader. [mb] Take Moon Bear Candles. [m1] It has a machine that [m1a] melts wax, [m2] and in October, [m2a] it cracked. Nobody can fix it, and nobody would buy it, so it isn't worth [ti2] anything. [m3] But in the books, it's still worth [m3a] $90,000. [pf] [p1] The books show a profit of [p1a] $150,000. [p2] Take the machine out, and it's [p2a] $60,000. So it's [ti3] $90,000 too high. [p3] And the owner says no, because [p3a] the bank is going to see it. [title] In this video, we'll [fix] ask for the correction. Then we'll put the same mistake in [comp] a compilation, [rev] and in a review. We'll see what to do when [amt] nobody knows the amount, [notes gone] or when a note is missing. We'll see [adv] if we can say that the statements are wrong, [quit] when we have to leave, [later] and what to do if we find out too late.

## First, ask for the correction (fix)

```screen
# Show the owner __@ti1 what it does__
table Moon Bear Candles | In the books | Corrected
- @a1 Equipment | $250,000 | ((@a1a $160,000))
- @a2 Equity | 240,000 | ((@a2a 150,000))
- @a3 Net income | 150,000 | ((@a3a 60,000))
text @a4 Three numbers, and __@a4a* each is $90,000 too high__
--- @en
# This entry __@ti2 would fix it__
journal
- @e1 Dr Loss on equipment | ((@e1a 90,000))
- @e2 Cr Equipment, net | ((@e2a 90,000))
text @e3 If the owner records it, __@e3a* we're done__
--- @hb
# How bad is it?
fork
- @f1 Is it __@f1a material__? ;; It changes __@f1b more than half__ of the profit | @f1n No > The report stays the same
- @f2 (no) Is it __@f2a pervasive__? ;; It is __@f2b one machine__ | @f2n No > __@f2c* Bad, but in one place__
- @f3 (end) The statements are wrong __@f3a as a whole__
--- @wh
# Where we say it __@ti3 depends on the job__
cards h=220
- @w1 ![laptop-page] __@w1a Preparation__ ;; In the statements themselves, __@w1b with no report__
- @w2 ![stamp] __@w2a Compilation__ ;; __@w2b One more paragraph__ in the report
- @w3 ![report] __@w3a Review__ ;; __@w3b* Another conclusion__
```

The first step is always the same. We go back to the owner, and show [ti1] what this mistake does. [a1] Equipment should be [a1a] $160,000. [a2] Equity should be [a2a] $150,000, [a3] and profit, [a3a] $60,000. [a4] So [a4a] each one is $90,000 too high. [en] And here's the entry that [ti2] would fix it. [e1] Debit a loss of [e1a] $90,000, [e2] and credit [e2a] the equipment. [e3] If the owner says yes, [e3a] we're done. [hb] The owner says no. So how bad is it? [f1] Is it [f1a] material? It changes [f1b] more than half of the profit, so yes. [f1n] If it weren't, our report could stay the same. [f2] Is it [f2a] pervasive? That means that it's all through the statements. [f2n] No, it's [f2b] one machine. So it's [f2c] bad, but in one place. [f3] If it were all over, the statements would be wrong [f3a] as a whole. [wh] Now the reader has to find out from us. Where we say it [ti3] depends on the job. [w1] In a [w1a] preparation, there's [w1b] no report, so it goes in the statements, right on the page or in a note. [w2] In a [w2a] compilation, the report gets [w2b] one more paragraph. [w3] And in a [w3a] review, we give [w3b] another conclusion.

## In a compilation: one more paragraph (comp)

```screen
# The report __@ti1 gets longer__
doc The new paragraph
- @c1 GAAP requires that a machine that can no longer // be used be __@c1a written off__.
- @c2 Management has informed us that Moon Bear Candles // __@c2a has not done this__.
- @c3 If it had, equipment, equity, and net income // would have been __@c3a* $90,000 lower__.
--- @bk
# The bank can __@ti3 do the rest__
[left 38]
image banker 1:1 w=460
[right]
table What the bank reads |
- @k1 Net income in the statements | ((@k1a=black $150,000))
- @k2 The paragraph in the report | ((@k2a=black (90,000)))
- (total) @k3 What it really earned | ((@k3a $60,000))
--- @rs
# The rest __@ti2 stays the same__
[left 38]
image stamp 1:1 w=460
[right]
list
- (v@r1) @r1 We still give __@r1a no assurance__
- (x@r2) @r2 There is __@r2a no conclusion__, // so there is nothing to qualify
note @r3 A common trap ;; "Qualified" is __@r3a=yellow* never the answer__ in a compilation
```

Let's start with the compilation. The report [ti1] gets one more paragraph. [c1] It says what GAAP requires, which is that the machine has to be [c1a] written off. [c2] It says that the company [c2a] hasn't done it. [c3] And it says what that changes: three numbers would be [c3a] $90,000 lower. [bk] That's all the bank needs to [ti3] do the rest. [k1] The statements say [k1a] $150,000, [k2] the paragraph says [k2a] $90,000 less, [k3] and that leaves [k3a] $60,000. So the owner didn't change the number, but the reader still gets it. [rs] The rest of the report [ti2] stays the same. [r1] We gave [r1a] no assurance before, and we don't give any now. [r2] And in a compilation, there's [r2a] no conclusion, so there's nothing to change. [r3] The exam likes this one. If it's a compilation, "qualified" is [r3a] never the answer.

## In a review: "except for" (rev)

```screen
# Two sections of the report __@ti1 change__
doc A review of Moon Bear Candles
- @v1 (hl@v1) Basis for Qualified Conclusion
- @v2 GAAP requires ... would have been __@v2a $90,000 lower__.
- @v3 (hl@v3) Qualified Conclusion
- @v4 Based on our review, __@v4a=line* except for__ the effects of // the matter described ... we are __@v4b=line not aware of any__ // material modifications ...
--- @nt
# Does __@ti2 a note__ make it right?
[left 38]
image notes 1:1 w=460
[right]
big @n0 "What if I explain it in a note?"
list
- (x@n1) @n1 The number __@n1a=yellow is still wrong__
- (v@n2) @n2 So it is __@n2a* still "except for"__
--- @pv
# What if __@ti3=yellow everything__ were wrong?
[left 38]
image dusty-files 1:1 w=460
[right]
list
- (x@p1) @p1 The candles were __@p1a never counted__
- (x@p2) @p2 There is __@p2a no depreciation__
- (x@p3) @p3 A loan __@p3a isn't in the books__
--- @ad
# Then the review report says it __@ti4 straight__
doc Adverse Conclusion
- @q1 Based on our review, due to the significance of // the matters described in the Basis for // Adverse Conclusion paragraph,
- @q2 the financial statements are __@q2a=line* not in accordance__ // with accounting principles generally accepted // in the United States of America.
text @q4 There is __@q4a=yellow no "except for"__ here
```

Now the same mistake, in a review. Here, we do give a conclusion, so [ti1] that's what changes. [v1] First, there's a section called the basis for the qualified conclusion. [v2] It has the same facts, and the same [v2a] $90,000. [v3] The conclusion comes right after it. [v4] [v4a] "Except for" that matter, we're [v4b] not aware of anything else. [nt] [n0] Then the owner says, "What if I explain it in [ti2] a note?" [n1] That's honest, but the number is [n1a] still wrong. [n2] So the report [n2a] still says "except for." [pv] Now make it worse. Say that [ti3] everything is wrong. [p1] Nobody [p1a] ever counted the candles. [p2] There's [p2a] no depreciation. [p3] And a big loan [p3a] isn't in the books. That's pervasive. [ad] So the review report says it [ti4] straight. [q1] It's called an adverse conclusion, and it starts with the reason: these matters are so significant. [q2] "The financial statements are [q2a] not in accordance" with GAAP. [q4] There's [q4a] no "except for" here, because the exception would be almost everything.

## When nobody knows the amount (amt)

```screen
# We don't have to __@ti1=yellow work it out__
[left 38]
image calculator-tape 1:1 w=460
[right]
big How much is it off by?
list
- (v@k1) @k1 The owner knows, or we do: // __@k1a we say how much__
- (x@k2) @k2 Nobody knows: __@k2a we don't have to find out__
- (v@k3) @k3 But the report says that // __@k3a* management hasn't__, either
--- @la
# Louisiana: __@ti2 the same thing__ left out twice
cards h=250
- @l1 ![water-company] __@l1a A water district__ ;; Its 2022 statements were __@l1b compiled__
- @l2 ![town-fair] __@l2a A village__ ;; Its statements for the year to June 2023 were __@l2b reviewed__
text @l3 Both left out __@l3a* what their pension plans still owe__
--- @lb
# So the two reports __@ti3 don't look alike__
table | The compilation | The review
- @b1 The amount | __@b1a "Management has not // determined"__ it | It is __@b1b "not reasonably // determinable"__
- @b2 The conclusion | __@b2a There is none__ | "... __@b2b* except for // the issue noted__ ..."
small Cameron Parish Waterworks District No. 7, report of May 11, 2023; // Village of McNary, statements for June 30, 2023 (Louisiana Legislative Auditor)
```

Change one fact. What if nobody knows how much it's off by? [k1] If the owner has worked it out, or we already know it, [k1a] we say how much. [k2] But if nobody knows, [k2a] we don't have to [ti1] work it out. [k3] The report just says that [k3a] management hasn't done it. [la] You can see that in Louisiana, because the state puts the reports of its small public bodies online. [l1] One is [l1a] a water district, and its statements were [l1b] compiled. [l2] The other is [l2a] a village, and its statements were [l2b] reviewed. [l3] And they left out [ti2] the same thing: their share of [l3a] what their workers' pension plans still owe. [lb] So look at [ti3] the two reports. [b1] What's the amount? The compilation says that [b1a] management has not determined it. [b1b] The review says that it couldn't reasonably be determined. So neither reader gets a number. [b2] And the conclusion? The compilation [b2a] has none. [b2b] The review says, "except for the issue noted."

## When the notes are missing (notes)

```screen
# In a compilation, __@ti1 no notes at all__ is allowed
[left 38]
image notes-empty 1:1 w=480
[right]
big One paragraph says three things
list numbers
- @s1 Management __@s1a chose to leave them out__
- @s2 They might __@s2a change what you think__
- @s3 If you don't know about this, // these statements __@s3a* are not for you__
--- @on
# One missing note __@ti2=yellow is worse__
[left 38]
image nine-notes 1:1 w=480
[right]
list plain
- @o1 With no notes, you __@o1a can see it__
- @o2 With nine out of ten, __@o2a=yellow you can't__
text @o3 So one missing note is a mistake, // __@o3a* just like the machine__
--- @rw
# In a review, __@ti3 we write it for them__
[left 40]
image own-note 1:1 w=480
[right]
list
- (x@u1) @u1 A missing note changes __@u1a the conclusion__
- (v@u2) @u2 We say __@u2a what was left out__
- (v@u3) @u3 If we can, we __@u3a* put it in the report__
```

Not every mistake is a number. What if Moon Bear leaves out all of its notes? In a compilation, [ti1] that's allowed, and the report explains it in one paragraph. [s1] Management [s1a] chose to leave them out. [s2] If they were here, they might [s2a] change what you think. [s3] So if you don't already know about these things, the statements [s3a] aren't made for you. [on] Now say that it gives us nine notes, and leaves out just one. That's [ti2] worse. Why? [o1] When there are no notes, a reader [o1a] can see that. [o2] But if you get nine, [o2a] how would you know that there's a tenth? [o3] So we treat it [o3a] just like the machine, with its own paragraph. [rw] And in a review, [u1] a missing note changes [u1a] the conclusion. [u2] We say [u2a] what was left out. [u3] And if it's practical, we [ti3] write it ourselves, and [u3a] put it in the report.

## The warning that nobody wrote (gone)

```screen
# Moon Bear Candles __@ti1=yellow can't pay its loan__
timeline 0..8 pad=0
- @z0 year gray 0..5 Year 2
- @z0 year gray 5..8 Year 3
- @z1 3 w=280 __@z1a October__ ;; The machine cracks
- @z2 5 w=280 December 31 ;; Balance sheet
- @z3 7 w=320 __@z3a May 31__ ;; A $200,000 loan is due
text @z4 That is a going concern problem, and __@z4a* no note says so__
--- @kn
# We didn't look for it, but __@ti2 now we know__
[left 38]
image worried 1:1 w=460
[right]
list
- (x@o1) @o1 A compilation has // __@o1a no going concern steps__
- (v@o2) @o2 But silence could // make the statements __@o2a=yellow* misleading__
--- @ty
# What we do __@ti3 depends on the notes__
table What we have | What we do
- @t1 A compilation with notes | __@t1a* Ask for the note__, or write a paragraph
- @t2 A compilation without any | This one __@t2a isn't required__, either
- @t3 But would it mislead the reader? | __@t3a=yellow* No report__
- @t4 A review | A bad note: __@t4a* qualified or adverse__
```

One missing note can be bigger than all the others. [z0] [z1] The machine cracked in [z1a] October. [z2] After year-end, [z3] on [z3a] May 31, Moon Bear has to pay back $200,000, and it [ti1] can't. [z4] So it might not stay in business, and [z4a] no note says so. [kn] [o1] In a compilation, we [o1a] don't go looking for that. But [ti2] now we know. [o2] And statements that say nothing about it could [o2a] mislead the reader. [ty] So what do we do? That [ti3] depends on the notes. [t1] If the statements have notes, we [t1a] ask for this one, too. If the owner says no, it's a missing note, and it gets a paragraph. [t2] If there aren't any notes, this one [t2a] isn't required, either. [t3] But if we think that the reader would be misled, there's [t3a] no report. [t4] And in a review, we have to look at that note, so if it's bad or missing, the conclusion is [t4a] qualified or adverse.

## Can we just say it's wrong? (adv)

```screen
# "These statements are __@ti1=yellow wrong"__
[left 38]
image signing-no 1:1 w=460
[right]
big Can a compilation report say that?
list
- (v@d0) @d0 It can describe __@d0a each mistake__
- (x@d1) @d1 "All of it is wrong" is like // __@d1a an adverse opinion__
- (v@d2) @d2 An opinion __@d2a* takes an audit__
--- @sr
# In a review, __@ti2 now we can__
[full]
timeline 0..10 pad=0
- @g1 span gray 0..5 Before
- @g3 span green 5..10 Now
- @g2 5 w=560 __@g2a Periods ending December 15, 2021, or later__ ;; Revised AICPA review standards // (SSARSs)
list
- (x@g1) @g1 Before: we __@g1a weren't allowed to say it__
- (v@g3) @g3 Now: __@g3a* an adverse conclusion__
--- @wy
# If we just leave, __@ti3 who tells the bank__?
[left 38]
image bank 1:1 w=460
[right]
list plain
- @y1 The accountant __@y1a could withdraw__
- @y2 But then the reader // __@y2a=yellow may never know why__
- @y3 So the AICPA dropped the rule: // __@y3a* not in the public interest__
```

So when everything is wrong, can we just write, "These statements are [ti1] wrong"? In a compilation, no. [d0] We can describe [d0a] each mistake. [d1] But if we say it about the statements as a whole, that's like giving [d1a] an adverse opinion, [d2] and an opinion [d2a] takes an audit. [sr] [g1] In a review, for a long time, we [g1a] weren't allowed to say it either. [g2] That changed under the revised SSARSs, for periods ending on or after [g2a] December 15, 2021. [g3] [ti2] Now we can, and it's called [g3a] an adverse conclusion. It isn't an opinion, because it's still a review. [wy] Why did they change it? [y1] Before that, the accountant [y1a] could withdraw. [y2] But then the bank [y2a] might never find out what was wrong. So [ti3] who would tell it? [y3] The AICPA's committee decided that the old rule [y3a] wasn't in the public interest.

## When we have to leave (quit)

```screen
# Three reasons to leave __@ti1 a compilation__
[left 38]
image cpa-leaves 1:1 w=480
[right]
list numbers
- @j1 They won't __@j1a give us what we need__
- @j2 They won't say it, // and __@j2a we decide not to__
- @j3 A paragraph __@j3a* isn't enough__
text @j4 After number 3, __@j4a no more work__ // on those statements
--- @lv
# Three reasons to leave __@ti2 a review__
[left 38]
image locked-files 1:1 w=460
[right]
list numbers
- @i1 We __@i1a don't know enough__ to conclude
- @i2 __@i2a* No signed letter__, or we can't trust it
- @i3 It turns out that we're __@i3a not independent__
note @i4 And if the statements are wrong? ;; We __@i4a may leave__, but we don't have to
```

When do we have to walk away? In [ti1] a compilation, there are three reasons. [j1] They won't [j1a] give us the records or the answers we need. [j2] They won't fix it or say it, and [j2a] we decide not to say it, either. That one can't go out. [j3] Or so much is wrong that a paragraph [j3a] isn't enough to show it. We tell them why. [j4] And after that last one, we do [j4a] no more work on those statements. [lv] In [ti2] a review, there are three, too. [i1] We [i1a] don't know enough to reach a conclusion. [i2] Or [i2a] the managers won't sign their letter, or we can't believe what it says. [i3] Or one of us turns out to own part of the company, so we're [i3a] not independent. [i4] And if the statements are wrong as a whole? We [i4a] may leave, but we don't have to, because now we can say it.

## When we find out too late (later)

```screen
# What if we find out __@ti1=yellow too late__?
[left 38]
image mailbox 1:1 w=460
[right]
big We compiled the statements
list plain
- @x1 The report went out in __@x1a March__
- @x2 We hear about the crack in __@x2a June__
- @x3 But it was already true // __@x3a* on our report's date__
--- @st
# Then we go back __@ti2 to management__
list numbers
- @s1 __@s1a Talk to them__. Do the statements need to change?
- @s2 If so, management has to __@s2a tell the readers__
- @s3 If it won't, we tell management and the board that we will // try to __@s3a* stop people from using our report__
- @s4 And we may want __@s4a a lawyer__ first
```

One last "what if." What if we find out [ti1] too late? Say that we compiled the statements, and nobody told us about the machine. [x1] Our report went out in [x1a] March. [x2] In [x2a] June, somebody tells us that it cracked. [x3] We didn't know, but it was already true [x3a] on the date of our report. [st] So even though the job is over, we go back to [ti2] management, and it's the same after a review. [s1] First, we [s1a] talk to them. Do the statements need to change? Here, they do. [s2] So management has to [s2a] tell the people who are still relying on them, like the bank. [s3] And if it won't? Then we tell management and the board that we'll try to [s3a] stop people from using our report. [s4] That's a big step, so we may want to talk to [s4a] a lawyer first.

## One mistake, three jobs (recap)

```screen
# One mistake, and what the reader is told
recap
- @r1 :message-circle: First | __@z1* Ask for the correction__
- @r2 :file-pen: Preparation | In __@z2* the statements__
- @r3 :file-plus: Compilation | __@z3* One more paragraph__
- @r4 :file-check: Review | __@z4* "Except for,"__ or adverse
- @r5 :circle-help: No amount | Say that __@z5* management hasn't worked it out__
- @r6 :door-open: We leave | If the report __@z6* can't tell the reader enough__
```

So, one broken machine. [r1] First, we [z1] ask for the correction. [r2] If the answer is no, a preparation says it [z2] in the statements. [r3] A compilation gets [z3] one more paragraph, and it's never qualified. [r4] A review says [z4] "except for," or it's adverse if everything is wrong. [r5] If nobody knows the amount, we say that [z5] management hasn't worked it out. [r6] And if our report [z6] can't tell the reader enough, we leave.

## Where to go next (outro)

[links] The owner of Moon Bear Candles can say no to us. But the bank still finds out. [next] In the next video, we look at something that isn't a financial statement at all.
