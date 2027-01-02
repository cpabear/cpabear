---
number: 9.9
title: Is 95 percent of the staff trained?
subtitle: The report is right, and the answer is still no
bear: calculator
spoken: shine
links: Security Testing: the chapter, its practice questions, and simulations
---

## Rosa isn't on the list (hook)

```screen
# Teach people __@t0 to spot a fake__
[left 38]
image security-training-room 1:1 w=460
[right]
text @z One person clicks __@z1=yellow on the wrong thing__
big @a1 It is called __@a1b* security awareness training__
list plain
- @a2 Did __@a2b everybody__ get it?
- @a3 Does it __@a3b work__?
--- @tu
# A fake email, sent __@tu1 on purpose__
[left 38]
image typing 1:1 w=440
[right]
big @ph __@phb Phishing__ is a trick
text @ph2 The email pretends to be __@ph2b somebody you trust__
list plain
- @nm __@nm+0.2 Rosa__ helps with __@rsb the new customer system__
- @pw She typed in __@pwb=yellow her password__
text @hq What training __@hq1 did she have__?
--- @op
# What does __@op1 the report__ say?
[left 54]
doc The training system ;; This year's security course
- @d1 Enrolled | ((@d1b 300))
- @d2 Finished | ((@d2b 285))
- (total) @d3 Completion rate | ((@d3b 95%))
- @d4! Rosa Ramos | __@d4b=yellow Not found__
[right]
list plain
- @f1 She __@f1b didn't fail__ the course
- @f2 She __@f2b isn't late__
- @f3 She is __@f3b=yellow* not on the list__
```

A lot of attacks start with [z] one person who clicks [z1] on the wrong thing. So companies teach their people [t0] how to spot a fake, [a1] and that's called [a1b] security awareness training. If you're the auditor, you ask two questions. [a2] Did [a2b] everybody get it? [a3] And does it [a3b] work? [pause 0.8] [tu] On Tuesday morning, Polar Inc. sent everybody [tu1] [ph] a fake [phb] phishing email, [ph2] to see [ph2b] who'd fall for it. [nm] Rosa, who's helping with [rsb] the new customer system, [pw] typed in [pwb] her password in less than a minute. So you're the auditor, and you want to know [hq] what kind of training [hq1] she had. [op] You open [op1] the report from the training system. [d1] It has [d1b] 300 people in it, [d2] and [d2b] 285 of them finished the course. [d3] That's [d3b] 95%, and it looks great. You type in her name. [d4] [d4b] She isn't there. [f1] She [f1b] didn't fail the course, and [f2] she [f2b] isn't late. [f3] As far as this report knows, [f3b] there's no Rosa. [title] In this video, we'll find out [lists] how many others it doesn't know about, and then ask if [trend] the training's doing any good.

## Ninety-five percent of what? (what)

```screen
# The report counts __@t1 the people it knows about__
stack max=330 The training system's own list: ((@a0 300)) people
- @a1 gray 285 __@a1b 285__ ;; Finished
- @a2 dark 15 __@a2b 15__ ;; Not yet
list plain
- @a4 285 of 300 is ((@a4b 95%))
- @a5 But that is 95% of __@a5b=yellow* the people who were enrolled__
--- @po
# What does __@po1 the policy__ say?
[left 38]
image missing-names-in-list 1:1 w=460
[right]
big @a3 "__@a3b Every employee__, and __@a3c every contractor__, every year"
list plain
- @a6 So the bottom number has to be __@a6b* everybody the policy covers__
- @a7 The system knows only the people // __@a7b=yellow somebody told it about__
```

The report [t1] isn't wrong. There are [a0] 300 people in that system. [a1] [a1b] 285 finished, [a2] and [a2b] 15 haven't yet. [a4] Divide, and you get [a4b] 95%. [a5] But 95% of what? [a5b] Of the people who were enrolled. And that isn't what you were asked. [po] [po1] [a3] Polar's policy says that [a3b] every employee, and [a3c] every contractor, takes the course every year. [a6] So the number at the bottom has to be [a6b] everybody that the policy covers, and the training system can't tell you that. [a7] It only knows the people [a7b] somebody told it about.

## Start from the people (lists)

```screen
# Take a list __@t1 from somebody else__, and go name by name
svg h=480
<rect x="0" y="4" width="700" height="450" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" />
<g style="font-family:'Source Serif 4',serif"><text x="44" y="70" font-weight="500" hl="l1">HR roster</text><text x="660" y="70" text-anchor="end" style="font-size:38px" hl="l1c">310 people</text></g>
<rect x="880" y="4" width="700" height="450" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" />
<g style="font-family:'Source Serif 4',serif"><text x="924" y="70" font-weight="500" hl="l2">Training system</text><text x="1540" y="70" text-anchor="end" style="font-size:38px" hl="l2">300 enrolled</text></g>
<g data-at="l1" data-fx="fade" style="font-family:'Source Serif 4',serif"><text x="44" y="154" style="font-size:40px" hl="n1">Adams</text><text x="660" y="154" text-anchor="end" class="ax" style="font-size:38px">accounting</text></g>
<g data-at="n1" data-fx="fade" style="font-family:'Source Serif 4',serif"><text x="924" y="154" style="font-size:40px">Adams</text><text x="1540" y="154" text-anchor="end" class="ax" style="font-size:38px">Done</text></g>
<road y="141" from="735" to="845" data-at="n1" />
<g data-at="l1" data-fx="fade" style="font-family:'Source Serif 4',serif"><text x="44" y="218" style="font-size:40px" hl="n2=yellow">Baker</text><text x="660" y="218" text-anchor="end" class="ax" style="font-size:38px">hired in May</text></g>
<road y="205" from="735" to="800" data-at="n2" /><g data-at="n2" data-fx="fade" data-hide="1"><circle cx="836" cy="205" r="20" fill="var(--quiet)" /><path d="M828.4 197.4L843.6 212.6M843.6 197.4L828.4 212.6" fill="none" stroke="#ffffff" stroke-width="4" stroke-linecap="round" /></g>
<g data-at="l1" data-fx="fade" style="font-family:'Source Serif 4',serif"><text x="44" y="282" style="font-size:40px" hl="n3">Cole</text><text x="660" y="282" text-anchor="end" class="ax" style="font-size:38px">sales</text></g>
<g data-at="n3" data-fx="fade" style="font-family:'Source Serif 4',serif"><text x="924" y="282" style="font-size:40px">Cole</text><text x="1540" y="282" text-anchor="end" class="ax" style="font-size:38px">Done</text></g>
<road y="269" from="735" to="845" data-at="n3" />
<g data-at="l1" data-fx="fade" style="font-family:'Source Serif 4',serif"><text x="44" y="346" style="font-size:40px" hl="n3b">Diaz</text><text x="660" y="346" text-anchor="end" class="ax" style="font-size:38px">warehouse</text></g>
<g data-at="n3b" data-fx="fade" style="font-family:'Source Serif 4',serif"><text x="924" y="346" style="font-size:40px">Diaz</text><text x="1540" y="346" text-anchor="end" class="ax" style="font-size:38px">Not finished</text></g>
<road y="333" from="735" to="845" data-at="n3b" />
<g data-at="l1" data-fx="fade" style="font-family:'Source Serif 4',serif"><text x="44" y="410" style="font-size:40px" hl="n4=yellow">Evans</text><text x="660" y="410" text-anchor="end" class="ax" style="font-size:38px">hired in June</text></g>
<road y="397" from="735" to="800" data-at="n4" /><g data-at="n4" data-fx="fade" data-hide="1"><circle cx="836" cy="397" r="20" fill="var(--quiet)" /><path d="M828.4 389.4L843.6 404.6M843.6 389.4L828.4 404.6" fill="none" stroke="#ffffff" stroke-width="4" stroke-linecap="round" /></g>
text @te Missing so far: __@te1* 10 employees__
--- @pr
# Who pays __@pr1 the contractors__?
svg h=350
<rect x="0" y="4" width="700" height="320" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" />
<g style="font-family:'Source Serif 4',serif"><text x="44" y="70" font-weight="500" hl="p1+0.2">Procurement's contractors</text><text x="660" y="70" text-anchor="end" style="font-size:38px" hl="p2">20 people</text></g>
<rect x="880" y="4" width="700" height="320" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" />
<g style="font-family:'Source Serif 4',serif"><text x="924" y="70" font-weight="500" hl="q0">Training system</text><text x="1540" y="70" text-anchor="end" style="font-size:38px" hl="q0">300 enrolled</text></g>
<g data-at="p1" data-fx="fade" style="font-family:'Source Serif 4',serif"><text x="44" y="154" style="font-size:40px" hl="q2=yellow">Ramos, Rosa</text><text x="660" y="154" text-anchor="end" class="ax" style="font-size:38px">contractor</text></g>
<road y="141" from="735" to="800" data-at="q1" /><g data-at="q1" data-fx="fade" data-hide="1"><circle cx="836" cy="141" r="20" fill="var(--quiet)" /><path d="M828.4 133.4L843.6 148.6M843.6 133.4L828.4 148.6" fill="none" stroke="#ffffff" stroke-width="4" stroke-linecap="round" /></g>
<g data-at="p1" data-fx="fade" style="font-family:'Source Serif 4',serif"><text x="44" y="218" style="font-size:40px">Shaw</text><text x="660" y="218" text-anchor="end" class="ax" style="font-size:38px">contractor</text></g>
<road y="205" from="735" to="800" data-at="q1+0.3" /><g data-at="q1+0.3" data-fx="fade" data-hide="1"><circle cx="836" cy="205" r="20" fill="var(--quiet)" /><path d="M828.4 197.4L843.6 212.6M843.6 197.4L828.4 212.6" fill="none" stroke="#ffffff" stroke-width="4" stroke-linecap="round" /></g>
<g data-at="p1" data-fx="fade" style="font-family:'Source Serif 4',serif"><text x="44" y="282" style="font-size:40px">18 more</text><text x="660" y="282" text-anchor="end" class="ax" style="font-size:38px"></text></g>
<road y="269" from="735" to="800" data-at="q1+0.6" /><g data-at="q1+0.6" data-fx="fade" data-hide="1"><circle cx="836" cy="269" r="20" fill="var(--quiet)" /><path d="M828.4 261.4L843.6 276.6M843.6 261.4L828.4 276.6" fill="none" stroke="#ffffff" stroke-width="4" stroke-linecap="round" /></g>
<g data-at="q1+0.9" data-fx="fade" style="font-family:'Source Serif 4',serif"><text x="924" y="218" style="font-size:40px" hl="q1+1.1=yellow">None of them</text><text x="1540" y="218" text-anchor="end" class="ax" style="font-size:38px"></text></g>
--- @ow
# Start from the training system, and __@ow0=yellow you miss them__
[left 38]
image empty-chairs 1:1 w=460
[right]
text @o1 Look up the names in __@o1b the training system__
big @o2 __@o2b All 300 match__
text @o3 And nothing tells you about __@o3b=yellow* the others__
```

So get a list that [t1] the training system had nothing to do with. [l1] HR has one, because HR knows who gets paid. It has [l1c] 310 active employees. Put it next to the training system, [l2] and go name by name. [n1] Adams is on both. [n2] Baker was hired in May, and nobody enrolled Baker. [n3] Cole, yes. [n3b] Diaz is there, and just hasn't finished. [n4] And Evans started in June, and isn't there. [te] When you get to the end, [te1] ten employees are missing. Is that everybody? [pause 1] [pr] [pr1] HR doesn't pay the contractors. [p1] Procurement does, so ask them, too. They have [p2] 20. [q0] [q1] And not one of them is in the training system. [q2] There's Rosa. [ow] If you went the other way, and [o1] started with [o1b] the training system, [o2] you'd [o2b] match all 300 names, and [ow0] [o3] never see [o3b] any of this.

## The same 285 people (math)

```screen
# The same people, and __@t1 a different percentage__
svg h=560
<text x="0" y="36" data-at="m1" data-fx="fade">Of the people enrolled</text><bar x="0" y="62" width="1311" height="76" class="gray" data-at="m1" data-fx="grow" /><bar x="1325" y="62" width="69" height="76" lines="5" class="dark" data-at="m1" data-fx="grow" /><g data-at="m1+0.6" data-fx="fade" data-hide="1"><text x="0" y="190" font-weight="500" hl="m1b">285 of 300</text><text x="230" y="190" hl="m1b">95%</text></g><text x="1359" y="190" text-anchor="middle" font-weight="500" data-at="m1" data-fx="fade">15</text><text x="1359" y="242" text-anchor="middle" class="ax" data-at="m1" data-fx="fade">Late</text>
<text x="0" y="298" data-at="m2" data-fx="fade">Of the people the policy covers</text><bar x="0" y="324" width="1311" height="76" class="gray" data-at="m2" data-fx="grow" /><bar x="1325" y="324" width="69" height="76" lines="5" class="dark" data-at="m2" data-fx="grow" /><g data-at="m2+0.6" data-fx="fade" data-hide="1"><text x="0" y="452" font-weight="500" hl="m2">285</text></g><g data-at="m2c" data-fx="fade" data-hide="1"><text x="76" y="452" font-weight="500" hl="m2c">of 330</text></g><g data-at="m2d" data-fx="fade" data-hide="1"><text x="230" y="452" hl="m2d*">86%</text></g><text x="1359" y="452" text-anchor="middle" font-weight="500" data-at="m2" data-fx="fade">15</text><bar x="1408" y="324" width="138" height="76" class="green" data-at="m3" data-fx="grow" /><g data-at="m3" data-fx="fade"><text x="1477" y="452" text-anchor="middle" font-weight="500" hl="m3+0.5">30</text><text x="1477" y="504" text-anchor="middle" class="ax">Never</text><text x="1477" y="552" text-anchor="middle" class="ax">enrolled</text></g><text x="1359" y="504" text-anchor="middle" class="ax" data-at="m2" data-fx="fade">Late</text>
<text x="330" y="452" class="ax" data-at="m2b!" data-fx="fade">310 employees and 20 contractors</text>
--- @who
# How many __@who1 still need the course__?
svg h=300
<g data-at="e1" data-fx="fade"><text x="0" y="120" font-weight="500" style="font-size:96px" hl="e1+0.3">15</text><text x="0" y="200" class="ax">Late</text></g>
<text x="230" y="115" style="font-size:72px" data-at="e2" data-fx="fade">+</text>
<g data-at="e2" data-fx="fade"><text x="360" y="120" font-weight="500" style="font-size:96px" hl="e2+0.3">30</text><text x="360" y="200" class="ax">Never asked</text></g>
<text x="650" y="115" style="font-size:72px" data-at="m4" data-fx="fade">=</text>
<g data-at="m4" data-fx="fade"><text x="780" y="120" font-weight="500" style="font-size:96px" hl="m4+0.5*">45</text><text x="780" y="200" class="ax">People with no training this year</text></g>
--- @lv
# Somebody finished, and then __@lv1 left the company__
[left 38]
image leaving 1:1 w=440
[right]
big @v0 Take them __@v0b* out__
list plain
- @v1 Not __@v1b on the top__ (finished)
- @v2 Not __@v2b on the bottom__ (should finish)
```

Now do it again. [m1] It was [m1b] 285 out of 300. [m2] The 285 don't change. Those people did finish. But [t1] the bottom number's [m2b] 310 employees, and 20 contractors, so [m2c] it's 330. [m2d] That's about 86%. [m3] And here are the 30 that nobody could see. [who] So [who1] how many people at Polar haven't had the training? It isn't 15. [e1] It's 15 who are late, and [e2] 30 who were never asked. [m4] That makes 45. [lv] One more thing to watch for. If somebody finished the course and then [lv1] left the company, [v0] take them [v0b] out. [v1] They don't count [v1b] on top, or [v2] [v2b] on the bottom.

## Walk one person through it (walk)

```screen
# A walkthrough: __@t1 follow one person__
[left 38]
image follow-one-case 1:1 w=460
[right]
text @k0 How did __@k0b 30 people__ fall through?
list numbers
- @k1 __@k1b Read__ what is supposed to happen
- @k2 __@k2b Watch__ it happen
- @k3 __@k3b Ask__ the people who do it
--- @gr
# Everybody gets email. __@gr1=yellow Not everybody gets the course__
svg h=530
<text x="410" y="40" text-anchor="middle" font-weight="500" style="font-size:38px" data-at="w1" data-fx="fade" hl="w1b">Email account</text><text x="410" y="88" text-anchor="middle" class="ax" style="font-size:36px" data-at="w1" data-fx="fade">first day</text>
<text x="750" y="40" text-anchor="middle" font-weight="500" style="font-size:38px" data-at="w2" data-fx="fade" hl="w2b">HR roster</text><text x="750" y="88" text-anchor="middle" class="ax" style="font-size:36px" data-at="w2" data-fx="fade">hired by HR</text>
<text x="1090" y="40" text-anchor="middle" font-weight="500" style="font-size:38px" data-at="w3" data-fx="fade" hl="w3b">Enrolled</text><text x="1090" y="88" text-anchor="middle" class="ax" style="font-size:36px" data-at="w3" data-fx="fade">every spring</text>
<text x="1430" y="40" text-anchor="middle" font-weight="500" style="font-size:38px" data-at="w4" data-fx="fade" hl="w4b">In the report</text><text x="1430" y="88" text-anchor="middle" class="ax" style="font-size:36px" data-at="w4" data-fx="fade">95% done</text>
<text x="0" y="192" font-weight="500" hl="w5">Adams</text><text x="0" y="238" class="ax" style="font-size:36px">joined last year</text>
<circle data-at="w1" data-fx="pop" cx="410" cy="190" r="11" fill="var(--text)" />
<circle data-at="w2" data-fx="pop" cx="750" cy="190" r="11" fill="var(--text)" />
<road y="190" from="434" to="726" data-at="w2" />
<circle data-at="w3" data-fx="pop" cx="1090" cy="190" r="11" fill="var(--text)" />
<road y="190" from="774" to="1066" data-at="w3" />
<circle data-at="w4" data-fx="pop" cx="1430" cy="190" r="11" fill="var(--text)" />
<road y="190" from="1114" to="1406" data-at="w4" />
<text x="0" y="332" font-weight="500" hl="b0">Baker</text><text x="0" y="378" class="ax" style="font-size:36px">hired in May</text>
<circle data-at="w1" data-fx="pop" cx="410" cy="330" r="11" fill="var(--text)" />
<circle data-at="w2" data-fx="pop" cx="750" cy="330" r="11" fill="var(--text)" />
<road y="330" from="434" to="726" data-at="w2" />
<road y="330" from="774" to="1046" data-at="b1" /><g data-at="b1" data-fx="fade" data-hide="1"><circle cx="1090" cy="330" r="20" fill="var(--quiet)" /><path d="M1082.4 322.4L1097.6 337.6M1097.6 322.4L1082.4 337.6" fill="none" stroke="#ffffff" stroke-width="4" stroke-linecap="round" /></g>
<text x="0" y="472" font-weight="500" hl="r0">Rosa</text><text x="0" y="518" class="ax" style="font-size:36px">contractor</text>
<circle data-at="w1" data-fx="pop" cx="410" cy="470" r="11" fill="var(--text)" />
<road y="470" from="434" to="706" data-at="r1" /><g data-at="r1" data-fx="fade" data-hide="1"><circle cx="750" cy="470" r="20" fill="var(--quiet)" /><path d="M742.4 462.4L757.6 477.6M757.6 462.4L742.4 477.6" fill="none" stroke="#ffffff" stroke-width="4" stroke-linecap="round" /></g>
--- @nb
# Nobody broke a rule. __@nb1=yellow* The process has two holes__
list numbers
- @h1 Baker: hired __@h1b after the spring__
- @h2 Rosa: hired __@h2b by procurement__
text @h3 All of them had email __@h3b on the first day__
--- @pb
# An auditor sees __@pb1 two different problems__
buckets h=190
- @i1 ![hourglass] __@i1+0.2 15 are late__
  - @i2 They were asked, and __@i2b didn't do it__
  - @i3 It is called __@i3b* a deviation__
- @j1 ![file-that-never-came] __@j1+0.2 30 were never asked__
  - @j2 The process __@j2b=yellow leaves them out__
  - @j3 It is called __@j3b* a design deficiency__
--- @fx
# So how do you __@fx1 fix the design__?
[left 38]
image id-badge 1:1 w=440
[right]
list plain
- @x1 Enroll people on __@x1b their first day__
- @x2 The same day they get __@x2b an email account__
- @x3 Take the names from __@x3b HR, and from procurement__
text @x4 __@x4b=yellow A reminder__ would not have helped Rosa
```

[k0] How did [k0b] 30 people fall through? You could guess, or you could do [t1] a walkthrough. Take one person, and follow them through the whole process. [k1] [k1b] Read what's supposed to happen, [k2] [k2b] watch it, [k3] and [k3b] ask the people who do it. [gr] [w1] On your first day at Polar, you get [w1b] an email account. That's true for everybody. [w2] [w2b] HR puts you on the roster, because HR hired you. [w3] Once a year, in the spring, [w3b] the training system copies the names from HR. [w4] And then you show up [w4b] in the report. [w5] It works for Adams. [b0] [b1] It doesn't work for Baker, who came in May, after the names were copied. Baker would've waited until next spring. [r0] [r1] And Rosa never gets as far as HR, because procurement signed her contract. [gr1] She'd wait forever. [nb] So nobody broke a rule here. [h1] The process was [h1b] built with [nb1] two [h2] holes [h2b] in it. [h3] And every one of these people [h3b] had email on the first day. [pause 0.8] [pb] So the auditor writes down [pb1] two different problems. [i1] 15 people are late. [i2] They were asked, and they [i2b] didn't do it. The rule's fine, and they didn't follow it. [i3] That's called [i3b] a deviation. [j1] The other 30 were never asked. [j2] The process itself [j2b] leaves them out. [j3] That's called [j3b] a design deficiency, and [fx] you fix it [fx1] in a different way. [x1] Enroll people on [x1b] their first day, [x2] when they get [x2b] their email account. [x3] And take the names from [x3b] HR, and from procurement. [x4] You could send [x4b] reminders all year, and Rosa would never have seen one.

## Did it work all year? (year)

```screen
# The new rule: __@t1 finish in 30 days__
[left 38]
image calendar 1:1 w=440
[right]
text @a1 One new person, followed through: __@a1b it works__
big @a2 Did it work __@a2b all year__?
list plain
- @a3 A walkthrough shows __@a3b how the process works__
- @a4 It can't tell you about __@a4b=yellow the other 11 months__
--- @sa
# For the whole year, __@sa1 take a sample__
text @b0 25 people, from __@b0b everybody who joined this year__
table New person | <First day | <Finished | Days
- @b1 Number 1 | March 1 | __@b1b March 12__ | ((@b1c 11))
- @b2 Number 2 | June 3 | __@b2b July 1__ | ((@b2c 28))
- @b3 Number 3 | September 6 | __@b3b October 17__ | ((@b3c=black 41))
text @b4 The system says __@b4b "Completed"__ for all three. One was __@b5=yellow* late__.
```

Say Polar fixes it. The new rule is that you [t1] finish the course within 30 days of your first day. A year later, you come back. [a1] You follow one new person through, and [a1b] it works. [a2] Can you say that it worked [a2b] all year? Not yet. [a3] A walkthrough shows you [a3b] how the process works, and that somebody's using it. [a4] It can't tell you about [a4b] the other 11 months. [sa] For that, you [sa1] take a sample. [b0] HR and procurement list [b0b] everybody who joined this year, and you pick 25 of them. For each one, you put two dates side by side. [b1] The first one started on March 1, and finished on [b1b] March 12. That's [b1c] 11 days. [b2] The second took from June 3 to [b2b] July 1. [b2c] 28 days, so that's fine. [b3] The third started on September 6, and finished on [b3b] October 17. That's [b3c] 41 days. [b4] The system says [b4b] completed, for all three of them. But the third one was [b5] late, so that's another deviation.

## Is the course any good? (course)

```screen
# Open the course, and __@t1 read it__
[left 38]
image phishing 1:1 w=440
[right]
big @a1 "Look for __@a1b spelling mistakes__"
list plain
- @a2 AI can write a fake email // __@a2b=yellow without a single mistake__
- @a3 So the course has to __@a3b* keep up__
--- @ro
# Who needs __@ro1 something extra__?
buckets h=220
- @c1 ![bills] __@c1+0.3 People who send money__
  - @c1b They get __@c1c=yellow fake bills__
  - @c1d So they need __@c1e* a lesson of their own__
- @c2 ![bear-trio] __@c2+0.3 Everybody__
  - @c3 Don't just delete it
  - @c4 __@c4b* Tell IT__, so they can warn the others
--- @lo
# Then get up, and __@lo1 look around__
[left 38]
image coworking 1:1 w=440
[right]
list plain
- @e1 __@e1b Ask a few people__ what they would do
- @e2 Are the screens __@e2b locked__ // when nobody is at the desk?
text @e3 That tells you __@e3b* what they really learned__
```

So now people take the course on time. But is it any good? Open it, and [t1] read it. [a1] Polar's says to look for [a1b] spelling mistakes. That used to work. [a2] But now {AI|A I} can write a fake email [a2b] without a single mistake in it, [a3] so the course has to [a3b] keep up. [ro] Next, look for [ro1] something extra. [c1] The people who send money [c1b] get [c1c] fake bills, and [c1d] the warehouse doesn't. So they need [c1e] a lesson of their own. [c2] And does it tell everybody what to do with a fake? [c3] You don't just delete it. [c4] You [c4b] tell {IT|I T}, so they can warn the others. [lo] Then get up, and [lo1] look around. [e1] [e1b] Ask a few people what they'd do. [e2] See if the screens are [e2b] locked when nobody's at the desk. [e3] The report says who finished. This tells you [e3b] what they really learned.

## Finishing isn't learning (trend)

```screen
# Finished is not the same as __@t1 safer__
[left 38]
image staff-class 1:1 w=460
[right]
text @a1 People __@a1b=yellow click through a course__ over lunch
big @a2 So the company __@a2b* sends fake emails__
--- @ch
# Did they __@ch1 act differently__?
svg h=540
<path class="gr" d="M60 470.0H1180" />
<text x="120" y="526.0" text-anchor="middle" class="ax" style="font-size:38px">Quarter 1</text>
<text x="450" y="526.0" text-anchor="middle" class="ax" style="font-size:38px">Quarter 2</text>
<text x="780" y="526.0" text-anchor="middle" class="ax" style="font-size:38px">Quarter 3</text>
<text x="1110" y="526.0" text-anchor="middle" class="ax" style="font-size:38px">Quarter 4</text>
<path data-at="c1" data-fx="draw" data-d="1.4" d="M120 307L450 350L780 384L1110 401" fill="none" stroke="var(--text)" stroke-width="6" stroke-linejoin="round" stroke-linecap="round" pathLength="1000" stroke-dasharray="1000" />
<path data-at="c2" data-fx="draw" data-d="1.4" d="M120 367L450 289L780 178L1110 74" fill="none" stroke="var(--green)" stroke-width="6" stroke-linejoin="round" stroke-linecap="round" pathLength="1000" stroke-dasharray="1000" />
<text x="120" y="278.6" text-anchor="middle" style="font-size:40px" data-at="c1" data-fx="fade" hl="c1b">19%</text>
<text x="120" y="420.8" text-anchor="middle" style="font-size:40px" data-at="c2" data-fx="fade" hl="c2b">12%</text>
<g data-at="c1+1" data-fx="fade"><text x="1150" y="415.2" font-weight="500" hl="c1c">8%</text><text x="1260" y="415.2">Clicked</text></g>
<g data-at="c2+1" data-fx="fade"><text x="1150" y="88.4" font-weight="500" hl="c2c">46%</text><text x="1260" y="88.4" hl="c2a">Reported it</text></g>
--- @split
# An average can __@sp1 hide one group__
table The last fake email | <People | <Clicked | <Rate
- @s1 Employees | <310 | <((@s1b 16)) | <((@s1c 5%))
- @s2 Contractors | <20 | <((@s2b 9)) | <((@s3 45%))
text @s4 The people who __@s4b=yellow never got the training__ are still clicking
--- @ev
# What about somebody who __@ev1=yellow clicks every time__?
[left 38]
image tutoring 1:1 w=460
[right]
big @v1 __@v1b* Sit down with them__
text @v2 Not __@v2b=yellow the same course__ again
```

Now suppose that everybody takes the course. Is everybody [t1] safer? You don't know yet. [a1] People can [a1b] click through a course while they're eating lunch. [a2] That's why Polar [a2b] sends the fake emails. [ch] Say that this is how the last year went. [c1] In the first quarter, [c1b] 19% of people clicked on one. By the last quarter, [c1c] it was 8. [c2] And look at the other line. [c2a] That's how many people told {IT|I T} about it. It went from [c2b] 12% [c2c] to 46. The email's the same kind of trick, and [ch1] people are doing something different. [split] But split it up, and [sp1] look again. [s1] Of the 310 employees, [s1b] 16 clicked. That's [s1c] about 5%. [s2] Of the 20 contractors, [s2b] nine did, and that's [s3] 45%. [s4] The people who [s4b] never got the training are the ones who are still clicking. [ev] And look for anybody who [ev1] clicks every single time. [v1] They need somebody to [v1b] sit down with them, and [v2] not [v2b] the same course again.

## Each test answers one question (recap)

```screen
# What __@t1 do you want to find out__?
recap
- @r1 :book-open: Is the course any good? | @r1b __@r1c* Read the training materials__
- @r2 :users: Did everybody take it? | @r2b __@r2c* Compare it with HR and procurement__
- @r3 :route: Where does it break? | @r3b __@r3c* Walk one person through__
- @r4 :trending-down: Did it change what people do? | @r4b __@r4c* Follow the clicks and the reports__
```

So you have four tests, and [t1] each one tells you something different. [r1] If you want to know whether the course is any good, [r1b] [r1c] read it. Is this year's kind of fake email in there? [r2] If you want to know who took it, [r2b] compare it with [r2c] a list from HR, and one from procurement. [r3] To see where the process breaks, [r3b] [r3c] walk one person through it. [r4] And to see if it changed what people do, [r4b] [r4c] follow the clicks and the reports over time.

## Where to go next (outro)

[links] So when somebody gives you a percentage, ask what's on the bottom, and who counted it. [next] Now somebody has to tell Polar. In the next video, we'll write this up as one finding, in five parts, and decide how serious it is.
