---
number: 2.6
title: Test the availability controls
subtitle: How an auditor checks that a system will stay up
bear: flag
voice: Brendon
spoken: shine
links: Availability: the chapter, its practice questions, and a simulation
---

## A promise you can't check yourself (hook)

```screen
# Will the system __@up* stay up__?
[left 38]
image promise-to-customers 1:1 w=480
[right]
big Panda Industries
text @bil It runs __@bil2 the billing system__ // for other companies
text @prm It promises that the system __@prm2 will be there__
--- @see
# The customers __@see2=yellow can't look for themselves__
[left 38]
image it-auditor-at-rack 1:1 w=480
[right]
big @aud A service auditor looks for them
list plain
- @soc The report is called __@soc2 a SOC 2 report__
- @ava This part of it is __@ava2 availability__
--- @cr
# Availability comes down to __@cr2 three things__
cards h=230
- @a1 ![tank-almost-full] __@a1b Room__ ;; Is there enough, // and is more on the way?
- @a2 ![server-room-cooling] __@a2b Protection__ ;; Power, copies, and // a second place to run
- @a3 ![restore-test] __@a3b Proof__ ;; Has anybody tried // the recovery?
text @std In the standards: __@s11 A1.1__, __@s12 A1.2__, and __@s13* A1.3__
```

How do you know that a system will [up] stay up? Panda Industries runs [bil] [bil2] the billing system for a lot of other companies. And it promises them that the system [prm] [prm2] will be there when they need it. But those customers [see] [see2] can't walk in and look for themselves. So [aud] a service auditor looks for them, and writes [soc] [soc2] a SOC 2 report. The part that we want today is called [ava] [ava2] availability. [cr] It comes down to [cr2] three things. [a1] First, [a1b] room. Does the system have enough of it, and is more on the way? [a2] Second, [a2b] protection. That's the power, the copies, and a second place to run. [a3] And third, [a3b] proof. Has anybody tried the recovery? [std] In the standards, those three are [s11] {A1.1|A one point one}, [s12] {A1.2|A one point two}, and [s13] {A1.3|A one point three}. [title] In this video, you're the auditor. We'll test Panda's controls one at a time, and for each one that fails, we'll say what kind of failure it is.

## Two questions for every control (two)

```screen
# Say that you promise __@hr a check every hour__
[left 38]
image night-watch 1:1 w=500
[right]
big @g1 The plan: the guard walks by once a night
text @g2 The guard never misses, // and __@g2b=yellow it still isn't enough__
big @g3 The plan: the guard walks by every hour
text @g4 On Tuesday, __@g4b=yellow the guard fell asleep__
--- @q0
# So ask __@q00 two questions, in this order__
table The question | If the answer is no
- @q1 Would it be enough, __@q1b if it ran as planned__? | @q1c __@q1c* A design deficiency__
- @q2 Did it run, __@q2b every time__? | @q2c __@q2c* An operating deviation__
text @ty A Type 1 report only asks the first. __@ty2 A Type 2 report__ asks both
```

Before we test anything, think of a night guard. You've promised somebody that the building gets [hr] a check every hour. [g1] Now say that the plan is for the guard to walk by once a night. The guard never misses a night, [g2] and [g2b] it still isn't enough. The plan is wrong. [g3] Or say that the plan is right, and the guard walks by every hour. [g4] But on Tuesday, [g4b] the guard fell asleep. That's a good plan that didn't run. [q0] So for every control, you ask [q00] two questions, in this order. [q1] First, would it be enough, [q1b] if it ran as planned? If not, that's [q1c] a design deficiency. [q2] Second, did it run, [q2b] every time? If not, that's [q2c] an operating deviation. [ty] A Type 1 report only asks the first question, for one date. [ty2] A Type 2 report asks both, and it covers a period, such as a year.

## Is there enough room? (cap)

```screen
# Panda Industries __@ti1 watches its servers__
[left 38]
image tank-almost-full 1:1 w=460
[right]
list plain
- @c1 The alert comes when they are __@c1b 75% full__
- @c2 In busy weeks, they fill by __@c2b 5 points a day__
- @c3 New servers take __@c3b 7 days__
text @c4 The alert __@c4b came on time, every time__
--- @al
# The alert leaves __@ti2=yellow five days__, and it takes seven
svg h=450
<path d="M0 70H1560" stroke="var(--text)" stroke-width="3" stroke-dasharray="12 10" fill="none" /><text x="0" y="46" class="ax">Full: 100%</text>
<g data-at="al" data-fx="fade"><rect x="32.9333" y="140" width="107.467" height="210" fill="var(--ahead)" /></g>
<text x="86.6667" y="124" text-anchor="middle" font-weight="500" data-at="al">75%</text>
<text x="86.6667" y="390" text-anchor="middle" class="ax">Day 0</text>
<g data-at="gr" data-fx="fade"><rect x="206.267" y="126" width="107.467" height="224" fill="var(--ahead)" /></g>
<text x="260" y="390" text-anchor="middle" class="ax">Day 1</text>
<g data-at="gr+0.3" data-fx="fade"><rect x="379.6" y="112" width="107.467" height="238" fill="var(--ahead)" /></g>
<text x="433.333" y="390" text-anchor="middle" class="ax">Day 2</text>
<g data-at="gr+0.6" data-fx="fade"><rect x="552.933" y="98" width="107.467" height="252" fill="var(--ahead)" /></g>
<text x="606.667" y="390" text-anchor="middle" class="ax">Day 3</text>
<g data-at="gr+0.9" data-fx="fade"><rect x="726.267" y="84" width="107.467" height="266" fill="var(--ahead)" /></g>
<text x="780" y="390" text-anchor="middle" class="ax">Day 4</text>
<g data-at="d5" data-fx="fade"><rect x="899.6" y="70" width="107.467" height="280" fill="var(--text)" /></g>
<text x="953.333" y="390" text-anchor="middle" class="ax">Day 5</text>
<g data-at="d7" data-fx="fade"><rect x="1072.93" y="70" width="107.467" height="280" fill="var(--text)" /></g>
<text x="1126.67" y="390" text-anchor="middle" class="ax">Day 6</text>
<g data-at="d7" data-fx="fade"><rect x="1246.27" y="70" width="107.467" height="280" fill="var(--text)" /></g>
<text x="1300" y="390" text-anchor="middle" class="ax">Day 7</text>
<g data-at="d7" data-fx="fade"><rect x="1419.6" y="70" width="107.467" height="280" fill="var(--text)" /></g>
<text x="1473.33" y="390" text-anchor="middle" class="ax">Day 8</text>
<text x="1300" y="438" text-anchor="middle" font-weight="500" data-at="d7!" hl="d7+0.3=yellow">New servers</text>
<text x="953.333" y="438" text-anchor="middle" font-weight="500" data-at="d5!" hl="d5+0.3=yellow">Full</text>
<text x="86.6667" y="438" text-anchor="middle" font-weight="500" data-at="al">Alert</text>
text @dd It came on time, and it came too late: __@dd2* a design deficiency__
--- @low
# Move the alert __@low2* to 60%__
svg h=450
<path d="M0 70H1560" stroke="var(--text)" stroke-width="3" stroke-dasharray="12 10" fill="none" /><text x="0" y="46" class="ax">Full: 100%</text>
<g data-at="n1" data-fx="fade"><rect x="32.9333" y="182" width="107.467" height="168" fill="var(--ahead)" /></g>
<text x="86.6667" y="166" text-anchor="middle" font-weight="500" data-at="n1">60%</text>
<text x="86.6667" y="390" text-anchor="middle" class="ax">Day 0</text>
<g data-at="n1+0.2" data-fx="fade"><rect x="206.267" y="168" width="107.467" height="182" fill="var(--ahead)" /></g>
<text x="260" y="390" text-anchor="middle" class="ax">Day 1</text>
<g data-at="n1+0.4" data-fx="fade"><rect x="379.6" y="154" width="107.467" height="196" fill="var(--ahead)" /></g>
<text x="433.333" y="390" text-anchor="middle" class="ax">Day 2</text>
<g data-at="n1+0.6" data-fx="fade"><rect x="552.933" y="140" width="107.467" height="210" fill="var(--ahead)" /></g>
<text x="606.667" y="390" text-anchor="middle" class="ax">Day 3</text>
<g data-at="n1+0.8" data-fx="fade"><rect x="726.267" y="126" width="107.467" height="224" fill="var(--ahead)" /></g>
<text x="780" y="390" text-anchor="middle" class="ax">Day 4</text>
<g data-at="n1+1" data-fx="fade"><rect x="899.6" y="112" width="107.467" height="238" fill="var(--ahead)" /></g>
<text x="953.333" y="390" text-anchor="middle" class="ax">Day 5</text>
<g data-at="n1+1.2" data-fx="fade"><rect x="1072.93" y="98" width="107.467" height="252" fill="var(--ahead)" /></g>
<text x="1126.67" y="390" text-anchor="middle" class="ax">Day 6</text>
<g data-at="n3" data-fx="fade"><rect x="1246.27" y="84" width="107.467" height="266" fill="var(--ahead)" /></g>
<text x="1300" y="390" text-anchor="middle" class="ax">Day 7</text>
<g data-at="n2" data-fx="fade"><rect x="1419.6" y="70" width="107.467" height="280" fill="var(--text)" /></g>
<text x="1473.33" y="390" text-anchor="middle" class="ax">Day 8</text>
<text x="1300" y="438" text-anchor="middle" font-weight="500" data-at="n3!" hl="n3+0.3*">New servers</text>
<text x="1473.33" y="438" text-anchor="middle" font-weight="500" data-at="n2!" hl="n2+0.3=yellow">Full</text>
<text x="86.6667" y="438" text-anchor="middle" font-weight="500" data-at="n1">Alert</text>
text @n2 __@n2a 40 points__ ÷ 5 a day = __@n2b 8 days__
```

Let's start with room. Panda [ti1] watches how full its servers are. [c1] When they're [c1b] 75% full, somebody gets an alert. [c2] In the busy weeks, they fill up by [c2b] 5 points a day. [c3] And it takes [c3b] 7 days to add new servers. [c4] You look at the year, and the alert [c4b] came on time, every time. So is it a good control? Draw it. [al] On the day of the alert, it's at 75. [gr] Then it goes up 5 points a day, [d5] and on day 5, it's full. But [d7] the new servers don't come until day 7. So it gives [ti2] five days of warning for a job that takes seven. [dd] Nobody made a mistake, and the servers still fill up. That's [dd2] a design deficiency. [low] The fix is to [low2] move the alert to 60%. [n1] Now when somebody gets the alert, there are [n2] [n2a] 40 points left. At 5 points a day, that's [n2b] 8 days of warning. [n3] The servers come on day 7, just before it's full.

## Does anybody answer the alert? (late)

```screen
# With the new alert, there is __@ti1=yellow one day to spare__
[left 38]
image bell 1:1 w=420
[right]
list plain
- @s0 8 days of warning
- @s1 7 days to add servers
- @s2 So somebody has to answer __@s2b within 1 day__
--- @t0
# Take the whole list, and __@t00 pick from it__
table One year of alerts | How many
- @t1 All the alerts, __@t1b from the system itself__ | __@t1c 60__
- @t2 The ones that you test | __@t2b 25__
- @t3 Answered within a day | __@t3b 23__
- @t4 Nobody answered for 4 days | __@t4b=yellow* 2__
text @t5 The servers never filled up, and __@t5b=yellow it is still a deviation__
```

Say that Panda had that better alert all year. It only leaves [ti1] one day to spare. [s0] There are 8 days of warning, [s1] and the servers take 7, [s2] so somebody has to answer [s2b] within 1 day. So now you ask the second question. Did they? [t0] Here's how you'd [t00] test it. [t1] Get the list of all the alerts in the year, and get it [t1b] from the system itself, so that nobody can leave one out. There were [t1c] 60. [t2] You pick [t2b] 25 of them, and for each one, you compare the time of the alert with the time that somebody answered. [t3] In [t3b] 23 cases, it was within a day. [t4] But two times, nobody answered for 4 days. [t4b] That's an operating deviation. [t5] And it doesn't matter that the servers never filled up that week. [t5b] Panda got lucky, and luck isn't a control.

## Are the limits right? (bia)

```screen
# Where did the __@ti1 recovery limits__ come from?
list numbers
- @b1 What does the company do, and with __@b1b which systems__?
- @b2 How does the harm grow, __@b2b* hour by hour__?
- @b3 So how soon must __@b3b each system be back__?
- @b4 What would __@b4b that take__?
- @b5 Which one __@b5b comes first__?
text @bk Tools first, and limits afterward? __@bk2=yellow That is backward__
--- @tb
# One of these limits __@ti2=yellow can't be right__
table System | Back within (RTO) | Severe harm after (MTD)
- @m1 Payroll | __@m1b 24 hours__ | __@m1c 72 hours__
- @m2 Billing | __@m2b 8 hours__ | __@m2c 72 hours__
- @m3 General ledger | __@m3b=yellow 48 hours__ | __@m3c=yellow* 24 hours__
text @m4 The recovery time has to be __@m4b shorter than the maximum__
```

The second part is protection. But first, how much protection does Panda need? That comes from [ti1] its recovery limits, and you check where those came from. They should come from a business impact analysis, and it's done in this order. [b1] What does the company do, and with [b1b] which systems? [b2] How does the harm grow, [b2b] hour by hour, when one's down? [b3] So how soon must [b3b] each system be back? [b4] What would [b4b] that take, in people, copies, and places to run? [b5] And which one [b5b] comes first? [bk] If somebody buys the tools first and sets the limits afterward, [bk2] that's backward. [tb] Then read the limits themselves. [m1] Payroll has to be back in [m1b] 24 hours, and the harm gets severe after [m1c] 72. That works. [m2] Billing is [m2b] 8, against [m2c] 72. That works, too. [m3] But look at the general ledger. The plan brings it back in [m3b] 48 hours, and the harm is severe after [m3c] 24. [ti2] So even if the plan goes perfectly, it's a day late. [m4] The recovery time always has to be [m4b] shorter than the maximum.

## A second place to run (sites)

```screen
# The billing system has __@ti1 8 hours__
[left 38]
image twin-data-centers 4:3 w=540
[right]
big @v1 The second site is a warm one
list plain
- @v2 The __@v2b servers are there__
- @v3 The __@v3b=yellow data has to be loaded__
- @v4 In the last exercise, it took __@v4b=yellow 48 hours__
--- @sc
# It beats the wrong limit __@ti2=yellow and misses the right one__
timeline 0..80 pad=110
- @h1 8 __@h1b 8 hours__ ;; RTO
- @h3 72 __@h3b 72 hours__ ;; MTD
- @h2 span green 0..48 The warm site: __@h2b=yellow 48 hours__
text @h5 This is __@h5b* a design deficiency__
--- @op
# What __@op2 would be fast enough__?
table A place to run | Ready in | What it costs
- @o1 Hot site | __@o1b Minutes to hours__ | @o1c The most
- @o2 Cloud recovery | __@o2b Minutes to hours__ | @o2c __@o2c* Mostly storage__, until you need it
- @o3 Warm site | __@o3b=yellow Hours to days__ | @o3c Less
- @o4 Cold site | __@o4b=yellow Days to weeks__ | @o4c The least
```

So billing has to be back within [ti1] 8 hours. Where would it run? [v1] Panda pays for a warm site. [v2] The [v2b] servers are already there, [v3] but the [v3b] data has to be loaded first. You read the notes from the last exercise, [v4] and it took [v4b] 48 hours. [sc] Somebody at Panda tells you that's fine, because it's less than the maximum. [h3] And it's true that the maximum is [h3b] 72. [h1] But the limit for this system is [h1b] 8 hours, [h2] and [h2b] 48 [ti2] misses it by a long way. [h5] So that's [h5b] a design deficiency, however well the exercise went. [op] What [op2] would be fast enough? [o1] A hot site is ready in [o1b] minutes to hours, [o1c] and it costs the most. [o2] With cloud recovery, copies of your systems wait at a cloud provider, and they also start in [o2b] minutes to hours. [o2c] Until then, you mostly pay for storage. So that's probably Panda's answer. [o3] A warm site takes [o3b] hours to days, [o3c] for less, [o4] and a cold site is only a room with power, so it takes [o4b] days to weeks. [o4c] That's the cheapest one.

## Power, and the copies (prot)

```screen
# The power goes out __@ti1=yellow for six hours__
[left 38]
image backup-generator-truck 1:1 w=520
[right]
big @w1 Batteries (__@ups UPS__) take over at once
text @w2 They only last __@w2b=yellow 15 minutes__
big @w3 A generator runs for hours
text @w4 It needs __@w4b=yellow 30 seconds to start__
text @w5 Ask when it __@w5b* last carried the servers__
--- @en
# Heat, fire, and water __@en2 work the same way__
table Danger | The control | What you ask
- @i1 Heat | @i1b __@i1b A second cooling unit__ | @i4 Has it ever __@i4b taken over__?
- @i2 Fire | @i2b __@i2b Smoke alarms__, and gas that puts a fire out | @i4 When were they __@i5 last checked__?
- @i3 Water | @i3b __@i3b Leak sensors__ and a raised floor | @i4 Has anybody __@i6* set one off__?
--- @nc
# The backup runs every night, __@nc2 or it should__
svg h=200
<rect x="6" y="6" width="66" height="76" rx="6" fill="var(--building)" data-at="nt" />
<rect x="84" y="6" width="66" height="76" rx="6" fill="var(--building)" data-at="nt" />
<rect x="162" y="6" width="66" height="76" rx="6" fill="var(--building)" data-at="nt" />
<rect x="240" y="6" width="66" height="76" rx="6" fill="var(--building)" data-at="nt" />
<rect x="318" y="6" width="66" height="76" rx="6" fill="var(--building)" data-at="nt" />
<rect x="396" y="6" width="66" height="76" rx="6" fill="var(--building)" data-at="nt" />
<rect x="474" y="6" width="66" height="76" rx="6" fill="var(--building)" data-at="nt" />
<g data-at="nf+0" data-hide="1" data-fx="pop"><rect x="474" y="6" width="66" height="76" rx="6" fill="var(--text)" /></g>
<rect x="552" y="6" width="66" height="76" rx="6" fill="var(--building)" data-at="nt" />
<rect x="630" y="6" width="66" height="76" rx="6" fill="var(--building)" data-at="nt" />
<rect x="708" y="6" width="66" height="76" rx="6" fill="var(--building)" data-at="nt" />
<rect x="786" y="6" width="66" height="76" rx="6" fill="var(--building)" data-at="nt" />
<rect x="864" y="6" width="66" height="76" rx="6" fill="var(--building)" data-at="nt" />
<rect x="942" y="6" width="66" height="76" rx="6" fill="var(--building)" data-at="nt" />
<rect x="1020" y="6" width="66" height="76" rx="6" fill="var(--building)" data-at="nt" />
<rect x="1098" y="6" width="66" height="76" rx="6" fill="var(--building)" data-at="nt" />
<rect x="1176" y="6" width="66" height="76" rx="6" fill="var(--building)" data-at="nt" />
<rect x="1254" y="6" width="66" height="76" rx="6" fill="var(--building)" data-at="nt" />
<rect x="1332" y="6" width="66" height="76" rx="6" fill="var(--building)" data-at="nt" />
<rect x="1410" y="6" width="66" height="76" rx="6" fill="var(--building)" data-at="nt" />
<g data-at="nf+0.35" data-hide="1" data-fx="pop"><rect x="1410" y="6" width="66" height="76" rx="6" fill="var(--text)" /></g>
<rect x="1488" y="6" width="66" height="76" rx="6" fill="var(--building)" data-at="nt" />
<rect x="6" y="98" width="66" height="76" rx="6" fill="var(--building)" data-at="nt" />
<rect x="84" y="98" width="66" height="76" rx="6" fill="var(--building)" data-at="nt" />
<rect x="162" y="98" width="66" height="76" rx="6" fill="var(--building)" data-at="nt" />
<rect x="240" y="98" width="66" height="76" rx="6" fill="var(--building)" data-at="nt" />
<rect x="318" y="98" width="66" height="76" rx="6" fill="var(--building)" data-at="nt" />
<rect x="396" y="98" width="66" height="76" rx="6" fill="var(--building)" data-at="nt" />
<rect x="474" y="98" width="66" height="76" rx="6" fill="var(--building)" data-at="nt" />
<rect x="552" y="98" width="66" height="76" rx="6" fill="var(--building)" data-at="nt" />
<rect x="630" y="98" width="66" height="76" rx="6" fill="var(--building)" data-at="nt" />
<rect x="708" y="98" width="66" height="76" rx="6" fill="var(--building)" data-at="nt" />
<rect x="786" y="98" width="66" height="76" rx="6" fill="var(--building)" data-at="nt" />
<rect x="864" y="98" width="66" height="76" rx="6" fill="var(--building)" data-at="nt" />
<rect x="942" y="98" width="66" height="76" rx="6" fill="var(--building)" data-at="nt" />
<rect x="1020" y="98" width="66" height="76" rx="6" fill="var(--building)" data-at="nt" />
<g data-at="nf+0.7" data-hide="1" data-fx="pop"><rect x="1020" y="98" width="66" height="76" rx="6" fill="var(--text)" /></g>
<rect x="1098" y="98" width="66" height="76" rx="6" fill="var(--building)" data-at="nt" />
<rect x="1176" y="98" width="66" height="76" rx="6" fill="var(--building)" data-at="nt" />
<rect x="1254" y="98" width="66" height="76" rx="6" fill="var(--building)" data-at="nt" />
<rect x="1332" y="98" width="66" height="76" rx="6" fill="var(--building)" data-at="nt" />
<rect x="1410" y="98" width="66" height="76" rx="6" fill="var(--building)" data-at="nt" />
<rect x="1488" y="98" width="66" height="76" rx="6" fill="var(--building)" data-at="nt" />
text @nx It __@nx2=yellow failed on 3 nights of 40__, and nobody ran it again
text @nw The promise: lose no more than __@nw2 1 day__ of data
--- @tu
# One failed night puts __@tu2=yellow almost two days__ at risk
timeline 0..4 pad=130
- @u1 0.6 Monday night ;; The newest copy
- @u2 1.9 Tuesday night ;; __@u2b=yellow It failed__
- @u3 3.2 Wednesday night ;; The next copy
- @u4 span green 0.6..3.2 __@u4b Bills with no copy__
text @ny A good plan that did not run: __@ny2* an operating deviation__
```

Panda also has to protect the building where it runs today. Say that the power goes out [ti1] for six hours. [w1] Big batteries, called a [ups] {UPS|U P S}, take over at once, [w2] but they only last [w2b] 15 minutes. [w3] A generator runs for hours, [w4] but it needs [w4b] 30 seconds to start. So you need both of them. And don't just look at the generator. [w5] Ask when it [w5b] last carried the servers. [en] Heat, fire, and water [en2] work the same way. [i1] For heat, [i1b] there's a second cooling unit. [i2] For fire, [i2b] there are smoke alarms, and a gas that puts a fire out. [i3] For water, [i3b] there are leak sensors and a raised floor. [i4] And each time, you ask about the last test. Has the cooling ever [i4b] taken over? When were the alarms [i5] last checked? Has anybody [i6] set off a sensor? [nc] Now the copies. Panda makes a backup [nc2] every night, and it goes to another building. [nw] The promise is to lose no more than [nw2] 1 day of data, so a nightly backup is a good design. [nt] You pick 40 nights, and look at the log for each one. [nf] On three of them, the backup failed, [nx] [nx2] and nobody ran it again. [tu] Say that [u2] Tuesday's [u2b] failed. [u1] Then the newest copy is from Monday, [u3] until Wednesday's is done. [u4] So [u4b] almost two days of bills have no copy, [tu2] and Panda could lose them all. [ny] The plan was good, and it didn't run, so that's [ny2] an operating deviation.

## Has anybody tried it? (proof)

```screen
# What proves that __@ti1 a copy works__?
[left 38]
image tabletop-exercise 1:1 w=500
[right]
list
- (x@e1) @e1 The plan ;; It says what people __@e1b=yellow should do__
- (x@e2) @e2 Notes from a meeting ;; __@e2b=yellow Nobody started a server__
- (x@e3) @e3 "Backup completed" ;; It was written. __@e3b=yellow Can you read it?__
- (v@e4) @e4 The record of a real restore ;; __@e4b* Somebody did it__
--- @rr
# Read __@rr2 the restore record__ line by line
doc Payroll restore test, second quarter ;; Panda Industries
- @r1 Where it ran | __@r1b A separate server__
- @r2 How long it took | __@r2b 3 hours 15 minutes__
- @r3 Rows in the live system | __@r3b 142,800__
- @r4 Rows that came back | __@r4b=yellow 142,650__
--- @ms
# The test __@ms2=yellow found 150 rows missing__
[left 38]
image why-did-it-fail 1:1 w=480
[right]
big @ok Did the control fail?
list plain
- @ok1 No. __@ok1b* It did its job__
- @ok2 Did somebody __@ok2b find the cause__?
- @ok3 Did they fix it, and __@ok3b run it again__?
text @ok4 If they __@ok4b=yellow filed it and moved on__, it failed
```

The last part is proof. What would [ti1] prove to you that a copy works? [e1] You ask, and Panda gives you its recovery plan. That says what people [e1b] should do. [e2] Then you get the notes from a meeting, where they talked through a bad day. That's useful, and [e2b] nobody started a server. [e3] Then there's an email that says "backup completed." So a copy was written. [e3b] Can anybody read it? [e4] What you want is the record of a real restore, where [e4b] somebody did it. [rr] Panda does one every quarter, so [rr2] read this one, for payroll, line by line. [r1] It ran on [r1b] a separate server, so it couldn't hurt the live one. [r2] It took [r2b] 3 hours and 15 minutes, and payroll has 24, so that's fine. [r3] The live system had [r3b] 142,800 rows at the time of that backup. [r4] And [r4b] 142,650 came back. [ms] So [ms2] 150 rows are missing. [ok] Did the control fail? [ok1] No. [ok1b] It did its job, because a restore test is there to find this. [ok2] What you need to know is what came next. Did somebody [ok2b] find the cause? [ok3] Did they fix it, and [ok3b] run it again until everything came back? If they did, and wrote it down, the control worked. [ok4] If they [ok4b] filed it and moved on, it didn't.

## What goes in the report (report)

```screen
# Sort each one __@ti1 by your two questions__
table What you found | Criterion | What it is
- @f1 The alert gave 5 days, for a 7-day job | __@f1b A1.1__ | __@f1c Design__
- @f2 2 of 25 alerts waited 4 days | __@f2b A1.1__ | __@f2c=black Operation__
- @f3 The second site takes 48 hours, not 8 | __@f3b A1.2__ | __@f3c Design__
- @f4 3 of 40 backups failed, with no second try | __@f4b A1.2__ | __@f4c=black Operation__
--- @wr
# Then __@ti2 write the facts__
[left 38]
image signs-report 1:1 w=480
[right]
list plain
- @x1 How many you tested, and __@x1b how many failed__
- @x2 What happened, __@x2b and why__
- @x3 Not that it was __@x3b=yellow "minor"__
text @x4 If Panda Industries fixed it in December, // it __@x4b=yellow still failed in March__
```

Now sort what you found, [ti1] with your two questions. [f1] The first alert gave five days for a job that takes seven. That's [f1b] {A1.1|A one point one}, [f1c] and it's the design. [f2] Two of 25 alerts waited for 4 days. [f2b] The same criterion, [f2c] but it's the operation. [f3] The second site takes 48 hours, and it has 8. [f3b] {A1.2|A one point two}, [f3c] design. [f4] And three of 40 backups failed, with no second try. [f4b] {A1.2|A one point two} again, [f4c] and operation. [wr] In the report, you [ti2] write the facts. [x1] How many you tested, and [x1b] how many failed. [x2] What happened, [x2b] and why. [x3] You don't call it [x3b] minor, because the reader decides that. [x4] And if Panda fixed it in December, that's good, but it [x4b] still failed in March, so it stays in.

## The whole test, once more (recap)

```screen
# Room, protection, __@ti1 and proof__
recap
- @k1 :gauge: A1.1, room | @k1b The warning is __@k1c* longer than the job__
- @k2 :building-2: A1.2, protection | @k2b It meets __@k2c* the limit for that system__
- @k3 :database-backup: A1.3, proof | @k3b Somebody __@k3c* brought the data back__
- @k4 :scale: If it fails | @k4b __@k4c* The plan__ was wrong, or __@k4d* it didn't run__
```

So that's how you test availability: room, protection, [ti1] and proof. [k1] For room, [k1b] the warning has to be [k1c] longer than the job. [k2] For protection, [k2b] the second site and the copies have to meet [k2c] the limit for that system, and not some other number. [k3] For proof, [k3b] somebody has to have [k3c] brought the data back. [k4] And when something fails, [k4b] either [k4c] the plan was wrong, or it was right, and [k4d] it didn't run.

## Where to go next (outro)

[links] When somebody tells you that a system is safe, ask when they last tried it. [next] In the next video, we'll leave the broken pipes behind and change a system on purpose. There are four kinds of test before a change goes live, and each one catches a different bug.
