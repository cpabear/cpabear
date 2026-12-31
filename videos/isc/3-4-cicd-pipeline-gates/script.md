---
number: 3.4
title: Many small releases: // the gates in a CI/CD pipeline
subtitle: Where the approval goes when nobody presses a button
bear: rocket
question: MCQ-ISC-00113
links: Change Management: the chapter, its practice questions, and a simulation
years: as recorded
---

## Fourteen changes in a day (hook)

```screen
# Fourteen changes went live yesterday
svg h=250
<path d="M0 150H1680" fill="none" stroke="var(--text)" stroke-width="4" />
<path d="M60 138V162" fill="none" stroke="var(--text)" stroke-width="4" /><text x="60" y="214" class="ax" text-anchor="middle">9 a.m.</text>
<path d="M577 138V162" fill="none" stroke="var(--text)" stroke-width="4" /><text x="577" y="214" class="ax" text-anchor="middle">Noon</text>
<path d="M1093 138V162" fill="none" stroke="var(--text)" stroke-width="4" /><text x="1093" y="214" class="ax" text-anchor="middle">3 p.m.</text>
<path d="M1610 138V162" fill="none" stroke="var(--text)" stroke-width="4" /><text x="1610" y="214" class="ax" text-anchor="middle">6 p.m.</text>
<g data-at="a+0.00" data-fx="fade" data-hide="1"><icon name="package" x="94" y="56" size="56" class="green" /></g>
<g data-at="a+0.12" data-fx="fade" data-hide="1"><icon name="package" x="172" y="56" size="56" class="green" /></g>
<g data-at="a+0.24" data-fx="fade" data-hide="1"><icon name="package" x="275" y="56" size="56" class="green" /></g>
<g data-at="a+0.36" data-fx="fade" data-hide="1"><icon name="package" x="370" y="56" size="56" class="green" /></g>
<g data-at="a+0.48" data-fx="fade" data-hide="1"><icon name="package" x="448" y="56" size="56" class="green" /></g>
<g data-at="a+0.60" data-fx="fade" data-hide="1"><icon name="package" x="534" y="56" size="56" class="green" /></g>
<g data-at="a+0.72" data-fx="fade" data-hide="1"><icon name="package" x="697" y="56" size="56" class="green" /></g>
<g data-at="a+0.84" data-fx="fade" data-hide="1"><icon name="package" x="775" y="56" size="56" class="green" /></g>
<g data-at="a+0.96" data-fx="fade" data-hide="1"><icon name="package" x="856" y="56" size="56" class="green" /></g>
<g data-at="a+1.08" data-fx="fade" data-hide="1"><icon name="package" x="935" y="56" size="56" class="green" /></g>
<g data-at="a+1.20" data-fx="fade" data-hide="1"><icon name="package" x="1076" y="56" size="56" class="green" /></g>
<g data-at="a+1.32" data-fx="fade" data-hide="1"><icon name="package" x="1197" y="56" size="56" class="green" /></g>
<g data-at="a+1.44" data-fx="fade" data-hide="1"><icon name="package" x="1300" y="56" size="56" class="green" /></g>
<g data-at="a+1.56" data-fx="fade" data-hide="1"><icon name="package" x="1507" y="56" size="56" class="green" /></g>
[left 50]
note @b Forms signed ;; None
[right]
note @c Buttons pressed ;; None
image pipeline 1:1 w=280
```

Yesterday, Kingfisher Industries changed its payment system [a] 14 times. If you learned change management the old way, you're probably nervous already. [b] Nobody signed a form for any of them. [c] Nobody pressed a button to send them out, either. So is this company out of control? It could be. Or it could be one of the best controlled systems that you'll ever look at. From the outside, you can't tell which. [title] In this video, we'll find out where the approval went, and what you should ask before you believe in it. And then we'll look at eight servers, and what happened when somebody missed one.

## One big box, or many small ones (small)

```screen
# Why would anybody do this?
svg h=376
<g data-at="big" data-fx="fade"><icon name="package" x="1560" y="0" size="200" /><text x="0" y="92" font-weight="500" style="font-size:44px">One release a quarter</text></g>
<g data-at="big2" data-fx="fade"><text x="0" y="148" style="font-size:44px">900 changes in the box</text></g>
<g data-at="tiny" data-fx="fade"><icon name="package" x="800" y="276" size="56" /><icon name="package" x="885" y="276" size="56" /><icon name="package" x="970" y="276" size="56" /><icon name="package" x="1055" y="276" size="56" /><icon name="package" x="1140" y="276" size="56" /><icon name="package" x="1225" y="276" size="56" /><icon name="package" x="1310" y="276" size="56" class="green" /><icon name="package" x="1395" y="276" size="56" /><icon name="package" x="1480" y="276" size="56" /><icon name="package" x="1565" y="276" size="56" /><text x="0" y="294" font-weight="500" style="font-size:44px">One change at a time</text><text x="0" y="350" style="font-size:44px">Many times a day</text></g>
[left 50]
note @ci Continuous integration ;; @ci2 One shared copy, always tested
[right]
note @cd Continuous deployment ;; @cd2 What passes goes live by itself
```

Why would a company want to work like this? Well, look at the other way. [big] For three months, everybody saves up their changes, [big2] and then 900 of them go out in one night. On Monday, something's broken. So which one of the 900 did it? [pause 1] Good luck. [tiny] Now send them out one at a time. If something breaks at 10:15, look at the one from 10:15 first, and take that one back. People call this {CI/CD|C I C D}. [ci] The first half is continuous integration. Everybody puts their work into one shared copy, many times a day, [ci2] and it's tested every time. [cd] The second half is continuous deployment. [cd2] If a change passes, it goes out by itself.

## The gates (gates)

```screen
# The controls are still there, as gates
svg h=386
<g data-at="s1" data-fx="fade"><icon name="terminal" x="110" y="60" size="110" /><text x="110" y="244" text-anchor="middle" font-weight="500">Write</text></g>
<g data-at="s2" data-fx="fade"><icon name="git-merge" x="600" y="60" size="110" /><text x="600" y="244" text-anchor="middle" font-weight="500">Merge</text></g>
<g data-at="s3" data-fx="fade"><icon name="flask-conical" x="1090" y="60" size="110" /><text x="1090" y="244" text-anchor="middle" font-weight="500">Test it all</text></g>
<g data-at="s4" data-fx="fade"><icon name="server" x="1580" y="60" size="110" /><text x="1580" y="244" text-anchor="middle" font-weight="500">Live</text></g>
<g data-at="g1" data-fx="fade"><bar x="333" y="0" width="44" height="230" lines="3" class="green" /><text x="355" y="330" text-anchor="middle">Somebody else<tspan x="355" dy="48">reviews it</tspan></text></g>
<g data-at="g2" data-fx="fade"><bar x="823" y="0" width="44" height="230" lines="3" class="green" /><text x="845" y="330" text-anchor="middle">The tests<tspan x="845" dy="48">have to pass</tspan></text></g>
<g data-at="g3" data-fx="fade"><bar x="1313" y="0" width="44" height="230" lines="3" class="green" /><text x="1335" y="330" text-anchor="middle">The old tests<tspan x="1335" dy="48">pass, too</tspan></text></g>
<road y="115" from="194" to="307" data-at="g1" />
<road y="115" from="403" to="516" data-at="s2" />
<road y="115" from="684" to="797" data-at="g2" />
<road y="115" from="893" to="1006" data-at="s3" />
<road y="115" from="1174" to="1287" data-at="g3" />
<road y="115" from="1383" to="1496" data-at="s4" />
[left 56]
note @log The pipeline writes it all down ;; Every review, test, and release
[right]
note @back If something breaks ;; @back2 Go back one version
```

So let's follow one change. [s1] Somebody writes it. [g1] The first gate is a person. Somebody who didn't write it has to read it, and approve it. [s2] Only then can it be merged, which means that it goes into the shared copy. [g2] The second gate is a machine. It tests the new piece, and how it works with the others. If one test fails, the change stops right there. [s3] Then the whole thing gets put together, [g3] and all the old tests run again. [s4] And if they pass, it's live. That whole trip might take 20 minutes. [log] And the pipeline records every step, so the trail is better than most paper ones. [back] And if something breaks, [back2] you go back one version. So did a control disappear? No. A change still gets approved, tested, and written down. It just happens earlier, and the pipeline won't let you skip it. That is, if the gates work.

## Read the trail (sample)

```screen
# Two of these should not have gone live
table Change | <Written by | <Approved by | <Tests | <Live?
- @a1 4101 | <Marsh | <Ortiz | <Pass | <Yes
- @a2 (hl@bad2) 4102 | <Lin | <Lin | <Pass | <Yes
- @a3 4103 | <Ortiz | <Marsh | <Fail | <No
- @a4 (hl@bad4) 4104 | <Marsh | <Lin | <Fail | <Yes
```

So you do what we did two videos ago, when we were looking for changes with no ticket. You start from the system's own log. Here are four of yesterday's changes. [a1] [a2] [a3] [a4] Two of them shouldn't be live. Which two? [pause 3] The first one's fine. Marsh wrote it, and Ortiz approved it. The second one isn't. Lin wrote it, [bad2] and Lin approved it. It passed every test, but a test can't tell you that anybody wanted it, or that there isn't something extra in there. The third one failed a test, and it isn't live, so that gate did its job. [bad4] And the fourth one failed a test, too, and it went live anyway. How could that happen?

## Who can move a gate? (guard)

```screen
# The gates are only settings in a file
[left 50]
code Pipeline settings
- @s_a review before merge:  required
- @s_b (hl@off) stop if a test fails:  no
[right]
image @img cicd-release-gate 1:1 w=350
--- @tl
# The gate was off for 28 minutes
timeline 0..60 pad=170
- @t1 12 1:52 p.m. ;; Gate off
- @t2 25 2:05 p.m. ;; 4104 goes live
- @t3 40 2:20 p.m. ;; Gate on
- @sp span green 12..40 No tests needed
[left 50]
note @who Who can edit the settings? ;; @who2 All 30 developers
[right]
note @rev Who has to approve that? ;; @rev2 Nobody
image cicd-release-gate 1:1 w=200
```

Here's how. A gate isn't made of steel. It's a line in a settings file. [s_a] This line says that a review is required. [s_b] And this one says whether the pipeline stops when a test fails. [off] For a while yesterday, it said no. [img] Somebody was in a hurry, the test was in the way, and they turned it off. [tl] [t1] At 1:52, the gate goes off. [sp] [t2] At 2:05, change 4104 goes live. [t3] And at 2:20, the gate's back on. So if you'd looked at the settings last night, they would've been perfect. [who] Who can edit them? [who2] All 30 developers. [rev] And who has to approve that? [rev2] Nobody. Those three nice gates are only as good as that one file. So a change to the pipeline needs a second person, too, exactly like a change to the code.

## Eight servers (knight)

```screen
# Knight Capital, August 1, 2012
svg h=486
<g data-at="k1+0.00" data-fx="fade"><icon name="server" x="70" y="0" size="110" class="green" /></g>
<g data-at="k1+0.25" data-fx="fade"><icon name="server" x="290" y="0" size="110" class="green" /></g>
<g data-at="k1+0.50" data-fx="fade"><icon name="server" x="510" y="0" size="110" class="green" /></g>
<g data-at="k1+0.75" data-fx="fade"><icon name="server" x="730" y="0" size="110" class="green" /></g>
<g data-at="k1+1.00" data-fx="fade"><icon name="server" x="950" y="0" size="110" class="green" /></g>
<g data-at="k1+1.25" data-fx="fade"><icon name="server" x="1170" y="0" size="110" class="green" /></g>
<g data-at="k1+1.50" data-fx="fade"><icon name="server" x="1390" y="0" size="110" class="green" /></g>
<g data-at="k8" data-fx="fade"><icon name="server" x="1610" y="0" size="110" /></g>
<g data-at="k1" data-fx="fade"><text x="0" y="186" style="font-size:44px">New code on seven</text></g>
<g data-at="old" data-fx="fade"><text x="1665" y="186" text-anchor="end" style="font-size:44px">Old code on one</text></g>
<g data-at="n1" data-fx="fade"><text x="0" y="410" font-weight="500" style="font-size:44px">212 orders</text><text x="0" y="468" style="font-size:44px">From customers</text></g>
<g data-at="n2" data-fx="fade"><text x="560" y="410" font-weight="500" style="font-size:44px">Over 4 million</text><text x="560" y="468" style="font-size:44px">Orders sent out</text></g>
<g data-at="n3" data-fx="fade"><text x="1180" y="410" font-weight="500" style="font-size:44px">Over $460 million</text><text x="1180" y="468" style="font-size:44px">Lost by Knight</text></g>
```

Couldn't a careful person do this just as well? Here's what the {SEC|S E C} found at a trading firm called Knight Capital. In the summer of 2012, it was putting new code on eight servers. [k1] A technician copied it to seven of them, [k8] and missed the eighth. [old] That one still had old code on it. Nobody else checked, and nobody noticed. On August 1, the market opened, customers' orders reached that server, and they set off the old code. [n1] Knight was trying to fill 212 orders. [n2] In about 45 minutes, it sent more than 4 million into the market. [n3] And it lost more than $460 million. Knight settled with the {SEC|S E C} for $12 million, without admitting or denying the findings.

## What was missing (missing)

```screen
# How one server got through
[left 68]
table What happened | <What the SEC noted
- @m1 One server was missed | <@m1b No second person reviewed it
- @m2 Nobody noticed | <@m2b No written rule asked for a review
- @m3 97 emails before the open | <@m3b Nobody acted on them
- @m4 New code taken off the other seven | <@m4b It got worse
note @pipe What a pipeline adds ;; @pipe2 It copies to all eight, and checks all eight
[right]
image conveyor 1:1 w=370
```

None of this was exotic. [m1] One server was missed, [m1b] and no second person reviewed the work. [m2] Nobody noticed, [m2b] and Knight had no written procedure that required a review. [m3] Before the market opened, its own system sent out 97 emails about the error. [m3b] They weren't set up as alerts, and nobody acted on them. [m4] Then, while people were trying to fix it, they took the new code off the seven servers that were fine. [m4b] And that made it worse. That's what the {SEC|S E C} found. Now here's our own point. [pipe] This is the kind of job that a pipeline is good at. [pipe2] It copies to all eight, it checks all eight, and it does it the same way every time.

## Four things to ask (recap)

```screen
# Before you trust a pipeline
[left 66]
recap
- @r1 Approval | Somebody else, before the merge
- @r2 Tests | A failed test stops the change
- @r3 The pipeline itself | Edits need approval, too
- @r4 The trail | Every review, test, and release
[right]
image checklist 1:1 w=360
```

So when somebody shows you a pipeline, ask four things. [r1] Does somebody other than the author approve it, before it's merged? [r2] Does a failed test really stop it? [r3] Who can change the pipeline, and who approves that? [r4] And does it log everything? If all four are good, then nobody has to press a button. And that isn't a deficiency.

## One from the book (question)

Here's one from the chapter. It's Polar Inc. now, and its changes go live with no manual step. You're looking for the place where somebody else says yes. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# Find the person who can still say no
[left 34]
note @a1 A person ;; Not the author
note @a2 Before it is live ;; So, at the merge
image staff-class 1:1 w=260
[right]
answers
- @ok When the code is merged, by a reviewer other than its author
- @x1 In a weekly meeting that approves the changes already deployed ;; Too late
- @x2 At release, when operations staff press the deployment button ;; There is no button
- @x3 In the automated tests, which approve every change that passes ;; A test is not a person
```

Authorization needs two things. [a1] It has to be a person, and not the one who wrote it. [a2] And it has to happen while they can still say no. After the merge, it runs by itself, [ok] so the last chance is the merge. [x1] A weekly meeting is too late, because the changes are already running. [x2] At Polar, nobody presses a button, and that's in the question. [x3] And the tests can tell you that a change works. They can't tell you if anybody should've made it.

## Where to go next (outro)

So don't look for the button. Look for the last person who could've said no. [links] The full chapter is free on cpabear.com, along with practice questions and a simulation on all of this. [next] In the next video, nobody touches the code at all. Somebody changes one number on a settings screen, and for six months, a control is on, and it stops almost nothing. [date] See you there.
