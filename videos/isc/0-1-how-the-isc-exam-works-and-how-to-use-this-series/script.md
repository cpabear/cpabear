---
number: 0.1
title: How the ISC exam works // and how to use this series
subtitle: One letter can change the answer
bear: isc
spoken: shine
links: The free ISC textbook, practice questions, simulations, and flashcards
---

## The alarm worked (hook)

```screen
# ISC is __@ti1 information systems and controls__
[left 38]
image it-auditor-at-rack 1:1 w=480
[right]
list plain
- @prt It is one part of __@prt2 the CPA exam__
- @koa Koala Inc.'s system // __@koa2 watches for break-ins__
--- @saw
# Saturday, 2:10 a.m.: __@ti2 a break-in__
cards h=250
- @saw ![guard-dog-and-camera] It __@saw2 saw the attack__
- @sent ![envelope] It sent an alert ;; __@sent2 Right away__
- @in ![servers] The attacker got in ;; To __@in2=yellow the payroll server__
--- @wro
# So __@ti3 what went wrong__?
[left 38]
image magnifier 1:1 w=440
[right]
list plain
- @blt It did what it was // __@blt2 built to do__
- @one The answer is __@one2* one letter__
```

ISC is the part of the CPA exam on [ti1] information systems and controls. [prt] [prt2] Here's the kind of problem that it asks about. [pause 0.8] [koa] Koala Inc. bought a system that [koa2] watches its network for break-ins. [saw] At 2:10 on a Saturday morning, [ti2] it [saw2] spotted one. [sent] It sent out an alert, [sent2] right away. [in] And the attacker got into [in2] the payroll server anyway. [wro] [blt] The system did exactly what it was [blt2] built to do. So [ti3] what went wrong? [one] The answer is [one2] one letter, and this exam is full of questions like that. [title] In this video, you'll see [areas] what's on the ISC exam, [hours sims score] how it's scored, and [order use] how to use this series. And [letter] we'll find that letter.

## The other side of the report (fits)

```screen
# You __@ti1 choose one__ Discipline
[left 38]
image discipline-choice 1:1 w=460
[right]
list plain
- @nam __@nam2 Information Systems // and Controls__
- @evr Everybody takes __@evr2 FAR, AUD, and REG__
- @one Then you choose one: __@one2 BAR, ISC, or TCP__
- @img ISC fits __@img2* IT audit, advisory__, // and reports on controls (SOC)
--- @aud
# The same report, __@ti2 on two exams__
buckets h=200
- @aud ![report] __@aud2 AUD__
  - @use You __@use2 use the report__
  - @oth __@oth2 Another auditor__ // tested the controls
- @isc ![interview-the-teams] __@isc2 ISC__
  - @you You are __@you2* that other auditor__
--- @judge
# What if you have __@ti3 never worked in IT__?
buckets h=200
- @new ![student] New to IT
  - @qry You __@qry2 read a query__
  - @bld You __@bld2=yellow do not build__ a system
- @old ![servers] From IT
  - @tec The technology is // __@tec2=yellow not enough__
text @dec Is the control any good, __@judge2* and how do you know__?
```

[nam] ISC stands for [nam2] Information Systems and Controls. [evr] Everybody takes [evr2] FAR, AUD, and REG, [one] and then you [ti1] choose one of three Disciplines: [one2] BAR, ISC, or TCP. [img] ISC fits you if you're headed for [img2] IT audit, advisory, or SOC work. [aud] [aud2] AUD taught you what a control is, and [ti2] [use] how to [use2] use a SOC 1 report, [oth] where [oth2] another auditor has tested somebody's controls for you. [isc] In [isc2] ISC, [you] you're [you2] that other auditor. [judge] [new] So if you've [ti3] never worked in IT, don't worry. [qry] You'll [qry2] read a database query, [bld] but you [bld2] won't build a system. [old] And if you have worked in IT, [tec] knowing the technology [tec2] isn't enough. [dec] You have to decide if a control is any good, [judge2] and say how you know.

## Three areas, one bad night (areas)

```screen
# ISC has __@ti1 three areas__
[left 38]
image cloud-desk 1:1 w=460
[right]
list plain
- @nig Let Koala Inc.'s bad night // __@nig2 go through all three__
- @pay The payroll server runs // at __@pay2* a cloud provider__
--- @a1
# The first two are __@ti2 systems and security__
buckets h=200
- @a1 ![cloud-shared-layers] __@a1b Systems and data__
  - @wha The cloud, backups, // __@wha2 changes, and databases__
  - @q1 Whose job was it // to __@q1b install the fixes__?
- @a2 ![padlock] __@a2b Security and privacy__
  - @big It is __@big2 just as big__
  - @q2 Which control would have // __@q2b* stopped the attack__?
--- @a3
# The third is __@ti3 SOC engagements__
[left 38]
image interview-the-teams 1:1 w=480
[right]
list plain
- @soc System and Organization __@soc2 Controls__
- @q3 An auditor __@q3b tests the provider__
- @rep Then the auditor __@rep2 writes a report__
- @sma It __@sma2* builds on the other two__
--- @wgt
# What is __@ti4 each one worth__?
stack max=100 The middle of each range
- @g1 green 40 __@g1b 35-45%__ ;; Systems and data
- @g2 green 40 __@g2b 35-45%__ ;; Security and privacy
- @g3 gray 20 __@g3b 15-25%__ ;; SOC engagements
text @sta So start with __@sta2* the first two__
small AICPA, CPA Exam Blueprints, 2027
```

The AICPA writes the exam, and its blueprint for 2027 has [ti1] three areas. [nig] Let's take Koala's bad night [nig2] through all three. [pay] That payroll server runs at [pay2] a cloud provider. [a1] The [ti2] first area is [a1b] systems and data: [wha] the cloud, backups, [wha2] changes to programs, and databases. [q1] It asks whose job it was to [q1b] keep that server patched. [a2] The second is [a2b] security, confidentiality, and privacy, [big] and it's [big2] just as big. [q2] It asks which control would have [q2b] stopped the attack. [a3] The third is [ti3] SOC engagements. [soc] That's short for System and Organization [soc2] Controls. [q3] An auditor [q3b] tests the provider's controls, [rep] and [rep2] writes a report on them. [sma] It's the smallest area, but it [sma2] builds on the other two. [pause 0.8] [wgt] So [ti4] what's each one worth? [g1] Systems and data is [g1b] 35 to 45% of the exam, [g2] and security and privacy is [g2b] the same. [g3] SOC engagements are [g3b] 15 to 25%. [sta] So start with [sta2] the first two.

## Four hours, not half and half (hours)

```screen
# You get __@ti1 four hours__, in five testlets
svg h=360
<g data-at="t1"><many name="circle-help" count="41" across="11" x="0" y="40" size="27" step="32" data-at="t1" /><text x="174" y="240" text-anchor="middle" hl="t1w">41 questions</text><text class="ax" x="174" y="292" text-anchor="middle">Multiple choice</text></g>
<g data-at="t1+1"><many name="circle-help" count="41" across="11" x="400" y="40" size="27" step="32" data-at="t1+1" /><text x="574" y="240" text-anchor="middle" hl="t1w+0.5">41 questions</text><text class="ax" x="574" y="292" text-anchor="middle">Multiple choice</text></g>
<g data-at="t3"><picture name="marked-return" x="880" y="176" width="110" height="130" /><text x="880" y="240" text-anchor="middle" hl="t3w">1 simulation</text></g>
<g data-at="t4"><picture name="marked-return" x="1055" y="176" width="110" height="130" /><picture name="marked-return" x="1140" y="176" width="110" height="130" /><picture name="marked-return" x="1225" y="176" width="110" height="130" /><text x="1140" y="240" text-anchor="middle" hl="t4w">3 simulations</text></g>
<g data-at="t5"><picture name="marked-return" x="1357" y="176" width="110" height="130" /><picture name="marked-return" x="1442" y="176" width="110" height="130" /><text x="1400" y="240" text-anchor="middle" hl="t5w">2 simulations</text></g>
text @tot It is __@tot2 82 questions__, the most of any section
text @six And it is __@six2* 6 simulations__, the fewest
--- @mcq
# In ISC, __@ti2 the questions count for more__
stack max=100 In every other section
- @hf1 gray 50 __@hf1w 50%__ ;; Questions
- @hf1 gray 50 __@hf1w 50%__ ;; Simulations
stack max=100 In ISC
- @sx green 60 __@sxb 60%__ ;; Questions
- @tbs gray 40 __@tbsb 40%__ ;; Simulations
--- @time
# Is four hours __@ti3 enough__?
stack max=240 Four hours is 240 minutes
- @m123 gray 123 __@m123w 123 minutes__ ;; 82 questions, at 90 seconds
- @m108 green 108 __@m108w 108 minutes__ ;; 6 simulations, at 18 minutes
- @left (hatch) 9
text @left That leaves only __@slow=yellow nine minutes__
--- @but
# You __@ti4 know it, or you do not__
stack max=240 At a faster pace
- @fast gray 102.5 __@fast2 75 seconds__ ;; For each question
- @fast green 108 18 minutes ;; For each simulation
- @spa (hatch) 29.5 __@spa2 About 30 minutes__ ;; To spare
text @mov Answer, and __@mov2* move on__
```

You get [ti1] four hours, and the questions come in five groups, called testlets. [t1] The first two are multiple choice, [t1w] 41 questions in each. [tot] That's [tot2] 82, and no other section has that many. [t3] Then come the simulations: [t3w] one, [t4] then [t4w] three, [t5] then [t5w] two. [six] That's [six2] six, and no other section has so few. [mcq] [hf1] And in every other section, the two kinds are [hf1w] half and half. In ISC, [ti2] [sx] multiple choice is [sxb] 60% of your score, [tbs] and the simulations are [tbsb] 40. [time] Now, the time. [ti3] Our own practice clock gives you 90 seconds for a question, [m123] and 82 of them take [m123w] 123 minutes. [m108] The simulations, at 18 minutes each, take [m108w] 108 more. [left] That leaves you [slow] only nine. [but] But a lot of ISC questions ask what something is, and you either [ti4] know it or you don't. [mov] So answer, and [mov2] move on. [fast] At [fast2] 75 seconds each, [spa] you'd have about [spa2] half an hour to spare.

## What a simulation looks like (sims)

```screen
# A simulation is __@ti1 a small job__
[left 38]
image desk 1:1 w=440
[right]
list plain
- @y1 You get __@y1b some papers__
- @y2 You get __@y2b a job__ to do with them
- @y3 In ISC, you often compare // the plan with __@y3b* what really happened__
--- @pic
# Say that it is about __@ti2 a break-in__
cards h=230
- @ex ![three-folders] The plan ;; What to do, // and __@ex2 how fast__
- @doc ![marked-return] A draft report ;; How well they // __@doc2 followed the plan__
- @do ![magnifier] The job ;; What did it get wrong? // __@do2* Fix it__
--- @scr
# You can __@ti3 practice__ on cpabear.com
[left 38]
image test-center 1:1 w=480
[right]
list plain
- @lik Our practice screen is // laid out like __@lik2 the exam's today__
- @cnn We have __@cnn2=yellow no connection__ // to the people who make the exam
- @smp They have sample tests, // so __@smp2* try one before your exam__
```

A simulation is [ti1] a small job. [y1] You get [y1b] some papers, [y2] and [y2b] something to do with them. [y3] In ISC, you often compare two things: what was supposed to happen, and [y3b] what really happened. [pic] Say that it's about [ti2] a break-in. [ex] You'd get the company's plan for one: what to do, and [ex2] how fast. [doc] You'd get a draft report, too, on how well the company [doc2] followed that plan. [do] And the job is to find what the report got wrong, and [do2] fix it. [scr] You can [ti3] practice on some like that at cpabear.com. [lik] The screen there is laid out like [lik2] the exam's today, [cnn] but we have [cnn2] no connection to the people who make the exam. [smp] They have free sample tests, so [smp2] try one before your exam.

## Breaks, scores, and dates (score)

```screen
# Hand in a testlet, and __@ti1=yellow you cannot go back__
[left 38]
image locked-files 1:1 w=460
[right]
list plain
- @b1 So __@b1b* check your work__ before you hand it in
- @b2 After the third one, you can take // __@b2b a 15-minute break__, with the clock stopped
- @b3 Any other break // __@b3b=yellow comes out of your four hours__
--- @pas
# You pass __@ti2* at 75__
[left 38]
image graduate 1:1 w=460
[right]
list plain
- @z1 Scores run from __@z1b 0 to 99__, // on a scale of their own
- @z2 So a 75 is __@z2b=yellow not 75% right__
--- @win
# You can take ISC in __@ti3 four windows__ a year
timeline 0..12
- @v1 span green 0..1
- @v2 span green 3..4
- @v3 span green 6.37..7.37
- @v4 span green 9..10
- @v1 0.5 w=330 __@v1b January__ ;; 2027
- @v2 3.5 w=330 __@v2b April__
- @v3 6.87 w=360 __@v3b July 12__ // __@v3c to August 12__
- @v4 9.5 w=330 __@v4b October__
text @cor FAR, AUD, and REG are open __@cor2 nearly all year__
--- @jul
# The exam __@ti4 gets a new screen__ in 2027
[left 38]
image calendar 1:1 w=440
[right]
list plain
- @u1 __@u1b=yellow No exams__ from July 1 to 11
- @u2 New screen from __@u2b July 12__
- @sam It tests __@sam2* the same things__
--- @sco
# Everybody gets a score __@ti5 on the same day__
table If you take ISC in | The target date for scores, in 2027
- @d1 January | @d1 ((@d1b March 16))
- @d2 April | @d2 ((@d2b June 9))
- @d3 July 12 to August 12 | @d3 ((@d3b September 28))
- @d4 October | @d4 ((@d4b December 17))
text @dat These dates __@dat2 can move__, so check them before you book
text @pik Does a credit run out soon? __@pik2* Count that wait, too__
```

You hand in one testlet at a time, and after that, [ti1] you can't go back to it. [b1] So [b1b] check your work first. [b2] After the third testlet, you can take [b2b] a 15-minute break, and the clock stops. [b3] Any other break [b3b] comes out of your four hours. [pas] To pass, you need [ti2] a 75. [z1] Scores run from [z1b] zero to 99, on a scale of their own, [z2] so a 75 is [z2b] not 75% right. [win] Now, the calendar. [cor] The other three exams are open [cor2] nearly all year, but ISC has [ti3] four windows. In 2027, [v1] they're [v1b] January, [v2] [v2b] April, [v3] [v3b] July 12 [v3c] to August 12, [v4] and [v4b] October. [jul] The third one is late because the exam [ti4] gets a new screen. [u1] There are [u1b] no exams from July 1 to 11. [u2] They start again on [u2b] July 12. [sam] The screen will be new, but it'll test [sam2] the same things. [sco] Then you wait, because everybody in a window gets a score [ti5] on the same day. [d1] For January, the target date is [d1b] March 16. [d2] For April, it's [d2b] June 9. [d3] For the summer, it's [d3b] September 28, [d4] and for October, [d4b] December 17. [dat] Those dates [dat2] can move, so check them before you book. [pik] And if your credit for another section runs out soon, [pik2] count that wait, too.

## The letter (letter)

```screen
# Koala Inc. bought __@ti1 a detection system__
svg h=300
<g data-at="ids"><icon name="globe" x="110" y="148" size="84" /><text class="ax" x="110" y="292" text-anchor="middle">Internet</text></g>
<g data-at="ids"><picture name="servers" x="1460" y="240" width="200" height="200" /><text class="ax" x="1460" y="292" text-anchor="middle">Payroll server</text></g>
<road y="190" from="220" to="1320" data-at="ids" />
<g data-at="wat"><picture name="guard-dog-and-camera" x="770" y="150" width="200" height="160" /><text class="ax" x="770" y="262" text-anchor="middle" hl="wat2">It watches a copy</text></g>
text @wrn It sends an alert, and __@wrn2=yellow that is all it does__
text @act Somebody has to read it, __@act2* and act__
--- @ips
# The other one is __@ti2 a prevention system__
svg h=300
<g data-at="ips"><icon name="globe" x="110" y="148" size="84" /><text class="ax" x="110" y="292" text-anchor="middle">Internet</text></g>
<g data-at="ips"><picture name="servers" x="1460" y="240" width="200" height="200" /><text class="ax" x="1460" y="292" text-anchor="middle">Payroll server</text></g>
<road y="190" from="220" to="630" data-at="ips" />
<g data-at="sit"><picture name="shield" x="770" y="250" width="220" height="210" /><text class="ax" x="770" y="292" text-anchor="middle" hl="sit2">It sits in the path</text></g>
text @block When it sees an attack, __@blk2* it blocks it__
--- @let
# It is __@ti3 a D or a P__
buckets h=200
- @dd ![guard-dog-and-camera] __@dd2 IDS__
  - @dd Intrusion __@dd3 detection__ system
- @pp ![shield] __@pp2 IPS__
  - @pp Intrusion __@pp3* prevention__ system
text @whi Which one would have __@whi2* stopped the attack__?
```

Now, back to Koala, and that letter. [ids] What it bought was an IDS, [ti1] an intrusion detection system. [wat] It sits beside the traffic, and [wat2] watches a copy of it. [wrn] When it sees an attack, it sends an alert, and [wrn2] that's all it does. [act] Somebody has to read the alert, [act2] and act. [ips] The other one is an IPS, [ti2] an intrusion prevention system. [sit] This one sits [sit2] right in the path. [block] When it sees an attack, [blk2] it blocks it. [let] [dd] [dd2] [ti3] A D [dd3] [pp] [pp2] or a P. [pp3] When a question asks [whi] which system would have [whi2] stopped the attack, that one letter is the whole question.

## How it asks (skills)

```screen
# The questions push you __@ti1 in three ways__
buckets h=190
- @rem ![law-books] __@remb Know the rule__
  - @remp ((@remq 55-65%)) of ISC
  - @rem2 "An IDS // __@rem3=line only warns__"
- @app ![receipts] __@appb Use the rule__
  - @appp 20-30% of ISC
  - @app2 "Which one would // __@app3=line block it__?"
- @ana ![magnifier] __@anab* Find what is wrong__
  - @anap 10-20% of ISC
  - @ana2 "What is wrong with // __@ana3=line this control__?"
--- @back
# Why did __@ti2 nobody act__?
[left 38]
image alarm-watch 1:1 w=460
[right]
list plain
- @goal The goal: somebody on every alert // __@goal2 within an hour__
- @rule The rule: read the alerts // __@rule2* at 8:30 each weekday__
--- @sat
# The alert waited __@ti3=yellow 54 hours__
timeline 0..60 pad=170
- @sat 2.2 Saturday, __@sat2 2:10 a.m.__ ;; The alert came in
- @mon 56.5 Monday, __@mon2 8:30 a.m.__ ;; Somebody read it
- @gap span green 2.2..56.5 54 hours
text @did Did anybody break the rule? __@no* No__
--- @design
# Was __@ti4 the rule wrong, or the work__?
[left 38]
image weak-lock-or-left-open 1:1 w=460
[right]
list plain
- @slw Design deficiency: they followed it, // and __@des2=yellow it still fails__
- @oper Operating deviation: a good rule, // that __@ope2=yellow nobody followed__
- @fix The two need __@fix2* different fixes__
```

The blueprint also says how hard the questions push. [rem] In ISC, [remp] [remq] 55 to 65% is [ti1] [remb] remembering and understanding. No other section leans on it this much. [rem2] You'd know that an IDS [rem3] only warns. [app] [appp] About a quarter is [appb] application. [app2] You'd pick the system that would have [app3] blocked the attack. [ana] [anap] And the rest is [anab] analysis. [ana2] Most of that is finding what's wrong with [ana3] a control, so let's try it. [back] The warning came, so why didn't [ti2] anybody act? [goal] Koala wants somebody on every alert [goal2] within an hour. [rule] And its rule says to read the alerts [rule2] at 8:30, every weekday morning. [sat] This one came in at [sat2] 2:10 on Saturday. [mon] Somebody read it on Monday, right at [mon2] 8:30. [gap] That's [ti3] 54 hours. [did] Did anybody break the rule? [no] No. [design] [ti4] The rule was the problem. [slw] It's too slow to meet the goal, [des2] even when everybody follows it. That's a design deficiency. [oper] Now say that the rule put somebody on call, who slept through the alert. The rule is fine, but [ope2] it wasn't followed, and that's an operating deviation. [fix] The two need [fix2] different fixes, so the exam wants to know which one it is.

## Words in pairs (pairs)

```screen
# Learn the words __@ti1 in pairs__
[left 38]
image two-lookalike-tools 1:1 w=460
[right]
list plain
- @twi Twice, __@twi2 one word__ decided the answer
- @tel Each pair has a question // that __@tel2* tells them apart__
--- @p1
# You __@ti2 have two already__
buckets h=200
- @p1 ![shield] Detection, // or prevention
  - @p1 Does it __@p1b block // anything__?
- @p2 ![clock] Design, // or operation
  - @p2 Could it __@p2b ever // have worked__?
- @p3 ![cloud-desk] Two more // pairs
  - @p3 One in __@p3b the cloud__
  - @p4 And one in // __@p4b* the SOC report__
--- @page
# Keep __@ti3 one page of pairs__
[left 38]
image study-table 1:1 w=480
[right]
list plain
- @page2 Write down __@pag3 each new pair__
- @que And __@que2* its question__
```

[twi] That's twice now that [twi2] one word decided the answer. So learn the words of ISC [ti1] in pairs, [tel] along with the question that [tel2] tells them apart. [p1] You [ti2] have two already: does it [p1b] block anything, [p2] and could it [p2b] ever have worked? [p3] There's another pair waiting for you [p3b] in the cloud, [p4] and one [p4b] in the SOC report. [page] Keep [ti3] one page for them, [page2] and when a video gives you [pag3] a new pair, write it down [que] with [que2] its question.

## The order of the lessons (order)

```screen
# The lessons __@ti1 start with systems__
svg h=400
<trail y="258" stops="p1 150, p2 470, p3 790, p4 1110, p5 1430" />
<g data-at="p1"><picture name="servers" x="150" y="210" width="200" height="180" /><text x="150" y="340" text-anchor="middle" hl="p1b">Systems</text></g>
<g data-at="p2"><picture name="filing-cabinet" x="470" y="210" width="200" height="180" /><text x="470" y="340" text-anchor="middle" hl="p2b">Data</text></g>
<g data-at="p3"><picture name="hired-burglar" x="790" y="210" width="200" height="180" /><text x="790" y="340" text-anchor="middle" hl="p3b">Attacks</text></g>
<g data-at="p4"><picture name="shield" x="1110" y="210" width="200" height="180" /><text x="1110" y="340" text-anchor="middle" hl="p4b">Defenses</text></g>
<g data-at="p5"><picture name="report" x="1430" y="210" width="200" height="180" /><text x="1430" y="340" text-anchor="middle" hl="p5b">SOC reports</text></g>
text @nwc New to controls? __@nwc2* Watch the AUD lessons on them first__
```

The lessons [ti1] start with systems, because you can't protect one until you know how it works. [p1] First, there's [p1b] the cloud, backups, and changes to programs. [p2] Then comes [p2b] data: databases, queries, and how a process moves from step to step. [p3] After that are the rules on security and privacy, and [p3b] the attacks. [p4] Next are [p4b] the defenses, and what a company does after a breach. [p5] And last are [p5b] SOC engagements, from taking the job to writing the report. [nwc] If controls are new to you, or it's been a while, [nwc2] watch the AUD lessons on them first.

## How to use a lesson (use)

```screen
# There are __@ti1 four steps__ for each lesson
cards h=230
- @w ![laptop] __@w2 1. Watch__ ;; Follow along // as we work the problems
- @r ![student] __@r2 2. Read__ ;; The same part // of the chapter
- @p ![answer-sheet] __@p2 3. Practice__ ;; Questions, // then a simulation
- @f ![flash-cards] __@f2 4. Come back__ ;; A few days later, with flashcards
text @nq The lessons have __@nq2=yellow no questions__: find them __@cpb* on cpabear.com__
--- @mis
# When you miss one, __@ti2* find the word__
[left 38]
image magnifier 1:1 w=440
[right]
list plain
- @h1 Go back to __@h1b the question__
- @h2 Find the word that you // __@h2b* read past__
--- @hon
# CPA Bear is __@ti3 probably not enough__ by itself
[left 38]
image two-books 1:1 w=480
[right]
list plain
- @yng It is __@yng2 a young project__
- @get Use it __@get2 to get started__
- @bes Or use it __@bes2* beside the prep materials__ // you already have
```

Here's how to use [ti1] each lesson. [w] [w2] Watch it first. Just follow along as we work the problems. [r] Then [r2] read the same part of the chapter, for the terms that we left out. [p] [p2] Practice next, while it's fresh. [nq] The lessons have [nq2] no questions at the end, so go to [cpb] cpabear.com: multiple choice first, and then a simulation. [f] And a few days later, [f2] come back with the flashcards. [mis] When you miss a question, [h1] go back to [h1b] it, [h2] and [ti2] find the word that you [h2b] read past. In ISC, there often is one. [hon] To be honest, CPA Bear is [ti3] probably not enough to pass by itself. [yng] It's still [yng2] a young project. [get] Use it [get2] to get started, [bes] or [bes2] beside the prep materials you already have.

## The whole thing on one screen (recap)

```screen
# What is ISC, and what is your plan?
recap
- @r1 :clock: Four hours | @r1 In __@rr1* four windows__ a year
- @r2 :files: The test | @r2 __@rr2* 82 questions__ and 6 simulations
- @r3 :percent: Your score | @r3 The __@rr3* questions count for more__
- @r4 :copy: The words | @r4 Learn them __@rr4* in pairs__
- @r5 :shield-check: A control | @r5 __@rr5* Could it work__, __@rr6* and did it__?
```

Here it is on one screen. [r1] You get four hours, and there are [rr1] four windows a year. [r2] There are [rr2] 82 multiple-choice questions and six simulations, [r3] and the [rr3] questions count for more. [r4] Learn the words [rr4] in pairs. [r5] And whenever you see a control, ask two things. [rr5] Could it work? [rr6] And did it?

## Where to go next (outro)

[links] That's the ISC exam. [next] In the next video, we'll take one journal entry, look at the six layers of technology under it, and ask who'd notice if somebody changed the number down there. [date] See you there.
