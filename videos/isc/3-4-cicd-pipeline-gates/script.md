---
number: 3.4
title: Many small releases: // the gates in a CI/CD pipeline
subtitle: Where the approval goes when nobody presses a button
bear: rocket
spoken: shine
links: Change Management: the chapter, its practice questions, and a simulation
---

## Fourteen changes in a day (hook)

```screen
# Who sends a change out? __@mac A machine, by itself__
[left 38]
image robot 1:1 w=440
[right]
big @a Kingfisher Industries: ((@a2 14 changes)) in a day
text @a3 All to the system that pays its suppliers
--- @b
# So who said yes?
cards h=250
- @b ![signing] Forms signed ;; __@b+1.5=yellow None__
- @c ![power-button] Buttons pressed ;; __@c+1.5=yellow None__
--- @ooc
# Is this company __@ooc2=yellow out of control__?
[left 38]
image three-gates 1:1 w=500
[right]
big @ooc3 It could be
big @good Or it could be // __@good+1 one of the best controlled__ there are
text @out From the outside, you can't tell
```

Some companies change their software many times a day, and no person sends the changes out. [mac] A machine does it, by itself. [a] Yesterday, Kingfisher Industries did that [a2] 14 times, [a3] with the system that it uses to pay its suppliers. [b] Nobody signed a form for any of those changes. [c] And nobody pressed a button to send them out. [ooc] So is this company [ooc2] out of control? [ooc3] It could be. [good] Or it could be one of the best controlled systems that you'll ever look at. [out] From the outside, you can't tell which. [title] In this video, we'll find out where the approval went, and what to ask before you trust a system like this. And then we'll look at a real trading firm, with eight servers, and what happened when somebody missed one.

## One big box, or many small ones (small)

```screen
# One big release, or __@tiny many small ones__?
[left 38]
image packages 1:1 w=480
[right]
big @big Three months of changes, saved up
text @big2 ((@big2+0.5=black 900 changes)) go out in one night
text @mon Monday: something is broken. __@mon2=yellow Which one did it?__
--- @tiny
# Send them out __@tiny+1 one at a time__
[left 38]
image daily-small-deliveries 1:1 w=520
[right]
big @br Something breaks at ((@br+1=black 10:15))
text @lk Look first at __@lk+0.3 the change from 10:15__
text @tk Take that one back
--- @cc
# It's called __@cc+0.5* CI/CD__
cards h=250
- @ci ![puzzle-fit] __@ci+0.3* Continuous integration__ ;; One shared copy, // __@ci2 tested every time__
- @cd ![rocket-ship] __@cd+0.3* Continuous deployment__ ;; What passes // __@cd2 goes out by itself__
--- @dl
# Deployment, or __@dl2 delivery__?
table The last step | <Who sends it out?
- @dv __@dv* Continuous delivery__ | <@dv2 __@dv2+0.6 A person__ decides when
- @dp __@dp* Continuous deployment__ | <@dp2 __@dp2+0.3=yellow Nobody__: it goes by itself
text @wh So that's the one where you ask: __@wh2 where did the approval go?__
```

Why would a company want to work like this? Well, look at the other way. [big] For three months, everybody saves up their changes, [big2] and then 900 of them go out in one night. [mon] On Monday, something's broken. So [mon2] which one of the 900 did it? [pause 1] Good luck. [tiny] Now send them out one at a time. [br] If something breaks at 10:15, [lk] look at the one from 10:15 first, [tk] and take that one back. [cc] People call this {CI/CD|C I C D}. [ci] The first half is continuous integration. Everybody puts their work into one shared copy, many times a day, [ci2] and it's tested every time. [cd] The second half is continuous deployment. [cd2] If a change passes, it goes out by itself. [pause 0.8] [dl] Watch that last word. You may also hear [dl2] continuous delivery. [dv] There, the change is tested and ready, [dv2] but a person still decides when it goes out. [dp] With continuous deployment, [dp2] nobody does. [wh] So that's the one where you have to ask [wh2] where the approval went.

## The gates (gates)

```screen
# One change, and __@g3+1 three gates__ on its way
svg h=470
<trail y="220" stops="s1 130, s2 570, s3 1010, s4 1450" />
<g data-at="s1" data-fx="fade"><picture name="code-screen" x="130" y="160" width="160" height="160" /><text x="130" y="300" text-anchor="middle" style="font-size:44px">Written</text></g>
<g data-at="s2" data-fx="fade"><picture name="puzzle-fit" x="570" y="160" width="160" height="160" /><text x="570" y="300" text-anchor="middle" style="font-size:44px">Merged</text></g>
<g data-at="s3" data-fx="fade"><picture name="jenga-system" x="1010" y="160" width="160" height="160" /><text x="1010" y="300" text-anchor="middle" style="font-size:44px">Put together</text></g>
<g data-at="s4" data-fx="fade"><picture name="rocket-ship" x="1450" y="160" width="160" height="160" /><text x="1450" y="300" text-anchor="middle" style="font-size:44px">Live</text></g>
<g data-at="g1" data-fx="fade"><path d="M350 110V345" fill="none" stroke="var(--green)" stroke-width="6" /><text x="350" y="400" text-anchor="middle" style="font-size:40px" hl="g1+1.5">Someone else<tspan x="350" dy="48">reviews it</tspan></text></g>
<g data-at="g2" data-fx="fade"><path d="M790 110V345" fill="none" stroke="var(--green)" stroke-width="6" /><text x="790" y="400" text-anchor="middle" style="font-size:40px" hl="g2+1.5">New tests<tspan x="790" dy="48">pass</tspan></text></g>
<g data-at="g3" data-fx="fade"><path d="M1230 110V345" fill="none" stroke="var(--green)" stroke-width="6" /><text x="1230" y="400" text-anchor="middle" style="font-size:40px" hl="g3+0.6">Old tests<tspan x="1230" dy="48">pass, too</tspan></text></g>
text @st If one test fails, the change __@st+1.5=yellow stops right there__
--- @min
# The whole trip: ((@min=black 20 minutes))
[left 38]
image clock 1:1 w=420
[right]
big @log The pipeline __@log+0.6 records every step__
text @tra A better trail than most paper ones
big @back If something breaks
text @back2 __@back2+0.2 Go back one version__
--- @dis
# Did a control __@dis+0.8=yellow disappear__? __@no No__
table Each change is still | <But now
- @ap+0.5 Approved | <@ap2 __@ap2+0.2 Before__ the merge
- @ap+1 Tested | <@ap2+0.4 By a machine
- @ap+1.5 Written down | <@ap2+0.8 In the log
text @sk You can't skip it, __@sk2=yellow if the gates work__
--- @rep
# How can you go back one version?
[left 38]
image master-copy 1:1 w=480
[right]
big @rep The shared copy: __@rep2* the repository__
big @ver __@ver+1.5* Version control__ keeps every version
text @ver2 Who changed what, and when
```

So let's follow one change. [s1] Somebody writes it. [g1] The first gate is a person. Somebody who didn't write it has to read it, and approve it. [s2] Only then can it be merged, which means that it goes into the shared copy. [g2] The second gate is a machine. It tests the new piece, and how it works with the others. [st] If one test fails, the change stops right there. [s3] Then the whole thing gets put together, [g3] and all the old tests run again. [s4] And if they pass, it's live. [min] That whole trip might take 20 minutes. [log] And the pipeline records every step, [tra] so the trail is better than most paper ones. [back] And if something breaks, [back2] you go back one version. [dis] So did a control disappear? [no] No. [ap] A change still gets approved, tested, and written down. [ap2] It just happens earlier, [sk] and the pipeline won't let you skip it. [sk2] That is, if the gates work. [pause 0.8] [rep] There are two names to know here. That shared copy of the code is called [rep2] the repository. [ver] And the tool that keeps every version of it is called version control. [ver2] It knows who changed what, and when, and that's how you can go back one version.

## Read the trail (sample)

```screen
# Do the gates work here? __@own Read the log__
[left 38]
image map-and-footprints 1:1 w=480
[right]
big @own The pipeline's own log, with every change
list numbers
- @x1 Who __@x1+0.3 wrote__ it?
- @x2 Who __@x2+0.3 approved__ it?
- @x3 Did it __@x3+0.5 pass__ before it went live?
--- @a1
# Four of yesterday's changes
table Change | <Written by | <Approved by | <Tests | <Live?
- @a1 4101 | <@wr Marsh | <@wr+1 Ortiz | <@wr+1.6 Pass | <@wr+1.9 Yes
- @a2 4102 | <@lw __@lw+0.3=yellow Lin__ | <@bad2 __@bad2+0.3=yellow Lin__ | <@pas Pass | <@pas+0.5 Yes
- @a3 4103 | <@a3+0.4 Ortiz | <@a3+0.6 Marsh | <@a3+0.8 __@a3+1.3 Fail__ | <@nl __@nl+0.3 No__
- @bad4 4104 | <@bad4+0.3 Marsh | <@bad4+0.5 Lin | <@bad4+0.8 __@bad4+1.3=yellow Fail__ | <@wl __@wl+0.3=yellow Yes__
text @want A test can't say that __@want+1 anybody wanted it__
```

So do the gates work here? Don't just ask a developer. [own] Open the pipeline's own log, which lists every change, and pick some. For each one, ask three things. [x1] Who wrote it? [x2] Who approved it? [x3] And did it pass its tests before it went live? [pause 1.5] [a1] The first one's fine. [wr] Marsh wrote it, and Ortiz approved it. [a2] The second one isn't. [lw] Lin wrote it, [bad2] and Lin approved it. [pas] It passed every test, [want] but a test can't tell you that anybody wanted it, or that there isn't something extra in there. [a3] The third one failed a test, [nl] and it isn't live, so that gate did its job. [bad4] And the fourth one failed a test, too, [wl] and it went live anyway. How could that happen?

## Who can move a gate? (guard)

```screen
# A gate is only __@set a line in a settings file__
[left 50]
code Pipeline settings
- @s_a review before merge:  required
- @s_b (hl@off) stop if a test fails:  no
text @hur In a hurry, __@hur2=yellow somebody turned it off__
[right]
image misconfigured-gate 1:1 w=430
--- @tl
# The gate was off for ((@off28=black 28 minutes))
timeline 0..60 pad=170
- @t1 12 1:52 p.m. ;; Gate off
- @t2 25 2:05 p.m. ;; 4104 goes live
- @t3 40 2:20 p.m. ;; Gate on
- @sp span green 12..40 No tests needed
big @ln Last night's settings: __@ln2 perfect__
--- @who
# Who can edit that file?
[left 38]
image team 1:1 w=500
[right]
big @who2 __@who2+0.3=yellow All 22 developers__
text @rev Who has to approve an edit?
big @rev2 __@rev2+0.2=yellow Nobody__
--- @sec
# The gates are __@sec+1 only as good as that file__
[left 38]
image second-partner-review 1:1 w=500
[right]
big @sec2 A change to the code needs __@sec2+0.5 a second person__
big @sec3 A change to the pipeline does, __@sec3+1 too__
```

Here's how. A gate isn't made of steel. [set] It's a line in a settings file. [s_a] This line says that a review is required. [s_b] And this one says whether the pipeline stops when a test fails. [off] For a while yesterday, it said no. [hur] Somebody was in a hurry, the test was in the way, [hur2] and they turned it off. [tl] [t1] At 1:52, the gate goes off. [sp] [t2] At 2:05, change 4104 goes live. [t3] And at 2:20, the gate's back on. [off28] It was off for 28 minutes. [ln] So if you'd looked at the settings last night, [ln2] they would've been perfect. [who] Who can edit that file? [who2] All 22 developers. [rev] And who has to approve an edit? [rev2] Nobody. [sec] The gates are only as good as that one file. [sec2] So if a change to the code needs a second person, [sec3] then a change to the pipeline needs one, too.

## How an auditor tests a gate (test)

```screen
# First, __@try try the gate__
[left 38]
image test-the-lock 1:1 w=480
[right]
list numbers
- @f1 Send in a change that fails a test: __@f2 does it stop?__
- @f3 Let the author try to approve it: __@f4 does it stop?__
text @one A machine does it __@one2 the same way every time__
--- @his
# But that's only __@his2=yellow today__
[left 38]
image calendar 1:1 w=440
[right]
big @all Get __@all+1 the whole year's history__ of that file
text @tch Each time a gate was touched: // __@tch2 who did it, and who approved it?__
text @fnd That's how you'd find those 28 minutes
--- @rv
# Is the review __@rv2 a real one__?
[left 38]
image careless 1:1 w=480
[right]
big @ln4 A change of 400 lines
text @six Approved in ((@six+0.3=black six seconds))
text @rd __@rd+0.5=yellow Nobody read it__
--- @sd
# And look for __@sd+0.8 a side door__
[left 38]
image back-door-to-garden 1:1 w=480
[right]
big @cp Can anybody copy code straight to the live system?
text @cp2 Then __@cp2+0.8=yellow the gates don't matter__
big @onl __@onl+0.3* Only the pipeline__ should be able to
```

So how does an auditor test a gate? [try] First, you try it. [f1] You watch somebody send in a change that fails a test, [f2] and it should stop. [f3] Then the person who wrote a change tries to approve it, [f4] and that should stop, too. [one] A machine does the same thing [one2] every time, so a try or two tells you a lot. [his] But it only tells you about [his2] today. [all] So you also get the history of that settings file, for the whole year. [tch] Every time that somebody touched a gate, [tch2] who did it, and who approved it? [fnd] That's how you'd find those 28 minutes. [rv] Then look at a few of the reviews, and ask if they were [rv2] real ones. [ln4] Say that a change has 400 lines, [six] and somebody approved it in six seconds. [rd] Nobody read it. So that gate looked closed, and it was open the whole time. [sd] And last, you look for a side door. [cp] Can anybody copy code straight to the live system, and go around the pipeline? [cp2] If they can, the gates don't matter. [onl] Only the pipeline itself should be able to put code there.

## Eight servers (knight)

```screen
# Could a careful person do this __@care just as well__?
[left 38]
image stock-exchange-bell 1:1 w=500
[right]
big @kn Knight Capital, a trading firm
text @kn2 Summer 2012: new code for __@kn2+1.5 eight servers__
--- @k0
# One server __@k8+0.3=yellow was missed__
svg h=440
<many picture="servers" count="8" across="8" x="0" y="0" size="160" step="198" green="1 2 3 4 5 6 7" data-at="k1" />
<g data-at="k1" data-fx="fade"><path d="M0 200H1346" fill="none" stroke="var(--green)" stroke-width="6" /><text x="0" y="262" style="font-size:44px">New code on seven</text></g>
<g data-at="old" data-fx="fade"><text x="1546" y="262" text-anchor="end" style="font-size:44px" hl="old+0.3" class="t">Old code</text></g>
text @yrs Old code that the firm had __@yrs+0.5 stopped using years before__
text @nob Nobody else checked
--- @aug
# August 1, 2012: __@aug+1.5 the market opens__
[left 38]
image ticker 1:1 w=440
[right]
text @set1 Customers' orders __@set2=yellow set off the old code__
big @n1 Orders to fill: ((@n1+1.5 212))
big @n2 Orders sent in 45 minutes: // ((@n2+2.5=black more than 4 million))
--- @n3
# What did it cost?
[left 38]
image share-drop 1:1 w=460
[right]
big @n3 Lost: ((@n3+0.8=black more than $460 million))
text @stl Settled with the SEC for ((@stl+1=black $12 million))
text @adm Without admitting or denying the findings
```

Couldn't a careful person do this [care] just as well? Here's what the {SEC|S E C} found at [kn] a trading firm called Knight Capital. [kn2] In the summer of 2012, it was putting new code on eight servers. [k0] [k1] A technician copied it to seven of them, [k8] and missed the eighth. [old] That one still had old code on it, [yrs] which the firm had stopped using years before. [nob] Nobody else checked, and nobody noticed. [aug] On August 1, the market opened, [set1] customers' orders reached that server, [set2] and they set off the old code. [n1] Knight was trying to fill 212 orders. [n2] In about 45 minutes, it sent more than 4 million into the market. [n3] And it lost more than $460 million. [stl] Knight settled with the {SEC|S E C} for $12 million, [adm] without admitting or denying the findings.

## What was missing (missing)

```screen
# How did one server get through?
[left 38]
image missing-machine-on-floor 1:1 w=480
[right]
big @m1 One server was missed
text @m1b __@m1b+0.5=yellow No second person__ reviewed the work
big @m2 Nobody noticed
text @m2b __@m2b+0.5=yellow No written procedure__ required a review
--- @m3
# ((@m3+2=black 97 emails)) about the error
[left 38]
image mailbox 1:1 w=420
[right]
big @m3c Sent before the market opened
text @m3b Not set up as alerts
text @m3d __@m3d+0.3=yellow Nobody acted on them__
--- @m4
# They tried to fix it, and __@m4b=yellow made it worse__
svg h=340
<many picture="servers" count="8" across="8" x="0" y="0" size="160" step="198" gone="1 2 3 4 5 6 7 8" data-at="m4c" />
<g data-at="m4c" data-fx="fade"><path d="M0 200H1346" fill="none" stroke="var(--line)" stroke-width="6" /><text x="0" y="262" style="font-size:44px" hl="m4c+0.5" class="t">New code taken off the seven good ones</text></g>
--- @pipe
# This is the kind of job __@pipe2 a pipeline is good at__
[left 38]
image robot-test 1:1 w=480
[right]
list ticks
- @p8 Copies to __@p8+0.2 all eight__
- @p9 Checks __@p9+0.2 all eight__
- @p10 The same way, __@p10+0.5 every time__
--- @bo
# Plan __@bo2 the way back__ before you go
[left 38]
image safety-net-below 1:1 w=480
[right]
big @bo2 A __@bo2+0.3* back-out plan__: how to undo a release
text @bo3 Written down, and __@bo4 tried out before the release__
text @bo5 Not worked out while orders are pouring in
```

None of this was exotic. [m1] One server was missed, [m1b] and no second person reviewed the work. [m2] Nobody noticed, [m2b] and Knight had no written procedure that required a review. [m3c] Before the market opened, [m3] its own system sent out 97 emails about the error. [m3b] They weren't set up as alerts, [m3d] and nobody acted on them. [m4] Then, while people were trying to fix it, [m4c] they took the new code off the seven servers that were fine. [m4b] And that made it worse. That's what the {SEC|S E C} found. Now here's our own point. [pipe] This is the kind of job that [pipe2] a pipeline is good at. [p8] It copies to all eight, [p9] it checks all eight, [p10] and it does it the same way every time. [pause 0.8] [bo] There's one more lesson in there. Every release needs [bo2] a back-out plan, which says how you'd undo it. [bo3] You write it down, [bo4] and you try it out, before the release. [bo5] You don't want to work it out while the orders are pouring in.

## Four things to ask (recap)

```screen
# Before you __@tr trust a pipeline__, ask four things
recap
- @r1 :user-check: Approval | __@r1+2* Somebody else__, before the merge
- @r2 :flask-conical: Tests | A failed test __@r2+0.8* really stops__ the change
- @r3 :file-cog: The pipeline itself | __@r3+1.5* Edits need approval__, too
- @r4 :scroll-text: The trail | __@r4+0.8* Everything__ is logged
text @df No button? __@df2* That isn't a deficiency__
```

So when somebody [tr] shows you a pipeline, ask four things. [r1] Does somebody other than the author approve it, before it's merged? [r2] Does a failed test really stop it? [r3] Who can change the pipeline, and who approves that? [r4] And does it log everything? [df] If all four are good, then nobody has to press a button. [df2] And that isn't a deficiency.

## Where to go next (outro)

[links] So don't look for the button. Look for the last person who could've said no. [next] In the next video, nobody touches the code at all. Somebody changes one number on a settings screen, and for six months, a control is on, and it stops almost nothing.
