---
number: 2.1
title: RTO, RPO, and MTD: // two clocks from one outage
subtitle: How much you can lose, and how long you can wait
bear: hourglass
spoken: shine
links: Availability: the chapter, its practice questions, and a simulation
---

## Two phone calls (hook)

```screen
# Two limits to set __@ti1 before a system fails__
buckets h=210
- @o1 ![lost-records] How much data can it lose? ;; @o3 The __@o3b* recovery point // objective__ (RPO)
- @o2 ![clock] How long can it wait? ;; @o4 The __@o4b* recovery time // objective__ (RTO)
--- @ko
# One outage, and __@ti2 two different questions__
svg h=560
<g data-at="fail"><picture name="servers" x="840" y="300" width="250" height="250" /><text x="840" y="376" text-anchor="middle" font-weight="500">The order system</text><text x="840" y="428" text-anchor="middle" class="ax">Koala Inc., Tuesday, 2 p.m.</text></g>
<arrow x="1030" y="154" width="550" class="green" data-at="fwd" text="When will it be back?" />
<g data-at="fwd"><text x="1305" y="376" text-anchor="middle" hl="fwd2">The sales manager</text></g>
<arrow x="100" y="154" width="550" class="gray" way="back" data-at="back" text="What did we lose?" />
<g data-at="back"><text x="375" y="376" text-anchor="middle" hl="back2">The accountant</text></g>
```

Before a system ever fails, [ti1] a company has to settle two things. [o1] How much data can it stand to lose? [o2] And how long can it wait to get going again? [o3] The first limit is called [o3b] the recovery point objective, or {RPO|R P O}. [o4] The second is [o4b] the recovery time objective, or {RTO|R T O}. Here's what they look like on a bad day. [pause 0.8] [ko] It's 2 o'clock on a Tuesday afternoon, [fail] and the order system at Koala Inc. just went down. Koala sells tea online, day and night, so the phone starts to ring. [fwd] [fwd2] The sales manager wants to know when it'll be back. [back] [back2] The accountant wants to know what got lost. [ti2] They sound alike, but one of them looks ahead, and the other one looks behind. [title] In this video, you'll measure [clocks] both, and see how they decide [luck] how often a company copies its data, and where it goes [sites] when the building floods.

## One line, two clocks (clocks)

```screen
# Koala Inc. copies its orders __@ti1 every 6 hours__
svg h=420
<text x="275" y="40" text-anchor="middle" font-weight="500" data-at="lost">Orders lost</text>
<text x="1000" y="40" text-anchor="middle" font-weight="500" data-at="down">Time down</text>
<arrow x="130" y="76" width="272" class="green" way="back" data-at="lost" text="2 hours" />
<arrow x="438" y="76" width="1022" class="gray" data-at="down" text="8 hours" />
<path d="M0 240H1580" fill="none" stroke="var(--ahead)" stroke-width="4" />
<g data-at="copy"><path d="M130 226V254" stroke="var(--text)" stroke-width="4" /><text x="130" y="312" text-anchor="middle" font-weight="500" hl="copy2">Noon</text><text x="130" y="368" text-anchor="middle" class="ax">Last copy</text></g>
<g data-at="up"><path d="M1460 226V254" stroke="var(--text)" stroke-width="4" /><text x="1460" y="312" text-anchor="middle" font-weight="500" hl="up2">10 p.m.</text><text x="1460" y="368" text-anchor="middle" class="ax">It runs again</text></g>
<g data-at="fail"><text x="420" y="312" text-anchor="middle" font-weight="500" hl="fail2">2 p.m.</text><text x="420" y="368" text-anchor="middle" class="ax">It fails</text></g>
<path d="M420 58V262" pathLength="1000" data-at="fail" data-fx="draw" data-d="0.6" style="stroke-dasharray:1000;stroke:var(--text);stroke-width:6;fill:none" />
--- @two
# One outage, and __@ti2 two clocks__
buckets h=200
- @b1 ![lost-records] __@b1b Backward__ ;; From the failure to the __@b1c last good copy__
- @b2 ![clock] __@b2b Forward__ ;; From the failure until __@b2c it all works again__
text @b3 A system can be back __@b3b in 5 minutes__, and still be __@b3c=yellow* missing a whole day__
```

Let's put the whole day on one line. [fail] It failed here, [fail2] at 2. Koala copies its orders [ti1] every six hours, [copy] and the last copy was at [copy2] noon. [lost] So whatever customers ordered between noon and 2 is gone. That's two hours of orders. [up] The system's running again at [up2] 10 that night, [down] so it was down for eight hours. [two] One outage, [ti2] and two clocks. [b1] The first runs [b1b] backward, to the [b1c] last good copy. [b2] The second runs [b2b] forward, until [b2c] everything works again. [b3] You need both, because a system can come back [b3b] in five minutes and still be [b3c] missing a whole day.

## What you decide beforehand (names)

```screen
# An objective is settled __@ti1 before it fails__
[left 38]
image plan-on-the-table 1:1 w=480
[right]
big @h0 What happened
text @h0 2 hours of orders lost, and 8 hours down
big @h1 An objective
text @h2 The most that Koala Inc. __@h3* could live with__
--- @r0
# Koala Inc.'s __@ti2 two objectives__
table  | It can accept | The name for it
- @r1 Orders lost | ((@n1 4 hours)) | @n3 __@n3b* Recovery point objective (RPO)__ ;; The most data you can accept losing, // measured in time
- @r2 Time down | ((@n2 12 hours)) | @n4 __@n4b* Recovery time objective (RTO)__ ;; The longest acceptable time // to get the system back
--- @m0
# To tell them apart, look at __@ti3 the word in the middle__
buckets h=200
- @m1 ![calendar] Recovery __@m1b* point__ objective ;; The __@m1c point in time__ // that you go back to
- @m2 ![hourglass] Recovery __@m2b* time__ objective ;; How long __@m2c it takes__
```

[h0] Two hours and eight hours are what happened. [h1] An objective is what the company settled on, [ti1] before anything went wrong, [h2] as the most that it [h3] could live with. [r0] [ti2] Koala decided that [r1] it could lose [n1] four hours of orders. [n3] That's its [n3b] recovery point objective, or {RPO|R P O}: the most data you can accept losing, measured in time. [r2] And it decided that it could be down [n2] for 12 hours. [n4] That's its [n4b] recovery time objective, or {RTO|R T O}: the longest acceptable time to get the system back. [m0] If you mix those up, listen to [ti3] the word in the middle. [m1] The [m1b] point is the [m1c] point in time that you go back to. [m2] And the [m2b] time is [m2c] how long it takes.

## A lucky afternoon (luck)

```screen
# Koala Inc. was lucky that __@ti1 it failed at 2__
timeline 0..6 pad=170
- @copy 0 __@copy2 Noon__ ;; Last copy
- @two 2 __@two2 2 p.m.__ ;; It failed here
- @s1 span gray 0..2 2 hours lost
- @next 6 __@next2 6 p.m.__ ;; Next copy
- @s2 span green row=2 0..5.92 Almost 6 hours lost, if it fails at 5:55
- @four 4 __@four2=yellow* 4 p.m.__ ;; The limit: RPO of 4 hours
--- @worst
# Judge a schedule by __@ti2* the worst moment__
[left 38]
image hourglass 1:1 w=460
[right]
list plain
- @w1 The worst moment to fail is // __@w1b right before the next copy__
- @rule RPO of 4 hours: copy at least __@rule1 every 4 hours__
- @rule2 Koala Inc. copies __@rule3=yellow every 6__
- @dd So it is __@dd2=yellow* a design deficiency__, // even if every copy runs on time
--- @how
# The smaller the RPO, __@ti3 the more the copies cost__
table Most you can lose | How the copies are made
- @k1 __@k1b A day__ | @k2 A backup __@k2b every night__
- @k3 __@k3b An hour__ | @k4 A copy __@k4b every hour__, // or each change a little after it happens
- @k5 __@k5b Nothing__ | @k6 Each change in two places // __@k6b before it counts as done__
```

So how did Koala do? [copy] It copied at [copy2] noon, [two] it failed [two2] at 2, [s1] and it lost two hours, when it could accept four. [ti1] That looks like a pass. But when's the next copy? [next] Not until [next2] 6. So say that it had failed at five minutes to 6. [s2] Then almost six hours of orders would be gone, [four] and that's [four2] past the limit. [worst] So judge a schedule by [ti2] the worst moment to fail, [w1] which is [w1b] right before the next copy. [rule] With an {RPO|R P O} of four hours, you copy at least [rule1] every four hours. [rule2] Koala [rule3] doesn't. [dd] So an auditor would call that [dd2] a design deficiency, even if every copy runs on time. [pause 0.8] [how] The {RPO|R P O} also decides how the copies are made. [k1] If you can lose [k1b] a day, [k2] then a backup [k2b] every night is enough. [k3] If you can lose only [k3b] an hour, [k4] you need a copy [k4b] every hour, or you send each change to a second system a little after it happens. [k5] And if you can't lose [k5b] anything at all, [k6] each change has to be in two places [k6b] before it even counts as done. [ti3] Every step down costs more, so a company doesn't ask for zero unless it really needs it.

## Where the numbers come from (mtd)

```screen
# Who came up with __@ti0 12 hours__?
[left 38]
image domino-of-downtime 1:1 w=500
[right]
big @i1 A __@i1b* business impact analysis__ (BIA)
list plain
- @i2 What can't we __@i2b do without__?
- @i3 What would an outage cost, // __@i3b as the hours go by__?
--- @ch
# Koala Inc.'s loss, __@ti1 hour by hour__
chart h=600 x=0..30 y=0..150000:50000 $ xt="0 It fails, 6 6 hours, 12 12 hours, 18 18 hours, 24 24 hours, 30 30 hours"
- @cost line dark dur=2 0,0 6,3000 12,12000 18,36000 24,72000 29,147000
- @c1! note 2.9,26000 ;; Most try again later
- @c2! arrow 12.5,76000 17.7,39000 ;; They buy from somebody else
- @c3! arrow 15.5,126000 23.6,77000 ;; Some will not be back
--- @md
# After a day, the damage is __@ti2=yellow severe__
[left 38]
image closed-office 1:1 w=460
[right]
big @mtd The __@mtd2* maximum tolerable downtime__ (MTD)
text @mt3 The total time that it can be down // before the damage is severe, // or __@mt4 can't be undone__
text @mt5 For Koala Inc., it is __@mt6 24 hours__
--- @ln
# The RTO __@ti3* can't be longer than the MTD__
timeline 0..24 pad=170
- @t0 0 It fails
- @rto 12 __@rto1b 12 hours__ ;; RTO
- @rto2 span green 0..12 Time to recover
- @rto3 24 __@rto3b=yellow 24 hours__ ;; MTD
- @rto4 span gray 12..24 Room, if something goes wrong
--- @st
# A business impact analysis, __@ti4 in five steps__
list numbers
- @st1 List __@st1b what is critical__ ;; Each function, and the systems it needs
- @st2 __@st2b Assess the impact__ ;; __@st2c Money__, operations, the law, and __@st2d its good name__
- @st3 __@st3b Set the objectives__ ;; The RTO and the RPO
- @st4 __@st4b Find what it takes__ ;; People, equipment, and places
- @st5 __@st5b Put them in order__ ;; The most important one comes back first
--- @od
# On the exam, __@ti5 watch the order__
cards join=| h=210
- @od1 ![domino-of-downtime] First, the cost ;; What would __@od1b an outage do__?
- @od2 ![hourglass] Then, the limits ;; The RTO and the RPO
- @od3 ![disaster-hot-site] Last, the tools ;; Backups, and __@od3b a place to recover__
```

So who came up with [ti0] 12 hours? [i1] Koala did [i1b] a business impact analysis. [i2] It listed what it [i2b] can't do without, [i3] and for each one, it asked what an outage would cost [i3b] as the hours go by. [ch] [cost] At first, [ti1] it isn't much. [c1] Most people try again later. [c2] By the next morning, they're buying their tea from somebody else. [c3] And after about a day, some of them won't be back. [md] [mtd] That's the [mtd2] maximum tolerable downtime, or {MTD|M T D}. [mt3] It's the total time you can be down before the damage is [ti2] severe, or [mt4] can't be undone. [mt5] For Koala, that's [mt6] 24 hours. [ln] [t0] Now look where the {RTO|R T O} is. [rto] [rto2] [rto1b] It [ti3] can't be longer than the [rto3] {MTD|M T D}, and it's usually shorter, [rto4] because you want to be back well before [rto3b] that line. [pause 0.8] [st] The whole analysis has [ti4] five steps. [st1] First, list [st1b] what's critical: each function, and the systems that it needs. [st2] Second, [st2b] assess the impact of an outage on each one. Count [st2c] the money, but also the operations, the law, and [st2d] the company's good name. [st3] Third, [st3b] set the objectives. [st4] Fourth, [st4b] find out what it takes to meet them, in people, equipment, and places. [st5] And fifth, [st5b] put the functions in order, so the most important one comes back first. [od] On the exam, [ti5] watch that order. [od1] You ask [od1b] what an outage would do, [od2] and you set the limits. [od3] Only then do you choose the backups, and [od3b] a place to recover.

## Two plans for the same day (plans)

```screen
# __@ti1 Two plans__ that are easy to mix up
buckets h=200
- @bcp ![business-goes-on] __@bcp1* Business continuity plan__ ;; Covers __@bcp2 the whole company__
  - @bcp3 Keeps the important work going
  - @bcp4 __@bcp5 Phones__, and orders __@bcp6 on paper__
- @drp ![servers] __@drp1* Disaster recovery plan__ ;; Covers __@drp2 the technology__
  - @drp3 Servers, networks, and data
  - @drp4 Usually __@drp5 one part__ of the bigger plan
--- @wh
# Which plan says where?
table | The plan
- @x1 Where the staff will sit | @x1b __@x1c Business continuity plan__
- @x2 Where the servers will run | @x2b __@x2c Disaster recovery plan__
```

What does everybody do in the meantime? There are [ti1] two plans for that, and they're easy to mix up. [bcp] The [bcp1] business continuity plan covers [bcp2] the whole company, [bcp3] and it keeps the important work going. [bcp4] At Koala, people [bcp5] answer the phone, and write the orders [bcp6] on paper. [drp] The [drp1] disaster recovery plan covers [drp2] the technology, [drp3] [drp4] and it's usually [drp5] one part of the bigger plan. [wh] So [x1] where the staff will sit is [x1b] [x1c] in the first one, [x2] and where the servers will run is [x2b] [x2c] in the second.

## Somewhere else to run it (sites)

```screen
# If the building is flooded, __@ti1 where does it run__?
[left 38]
image flooded-school 1:1 w=480
[right]
big @na The plan has to __@na2 name a place__
text @na3 __@na4 What is already there__ decides // how soon you can start
--- @hot
# How soon could you start somewhere else?
svg h=700
<g data-at="hot"><text x="0" y="88" font-weight="500" hl="hot2">Hot site</text><text x="0" y="138" class="ax" hl="hot3">Everything, up to date</text><bar x="700" y="70" width="290" height="56" class="gray" /></g>
<g data-at="cloud"><text x="0" y="228" font-weight="500" hl="cloud2">Cloud-based recovery</text><text x="0" y="278" class="ax" hl="cloud3">Copies, started when needed</text><bar x="700" y="210" width="290" height="56" class="gray" /></g>
<g data-at="warm"><text x="0" y="368" font-weight="500" hl="warm2">Warm site</text><text x="0" y="418" class="ax" hl="warm3">Hardware, but not the data</text><bar x="1000" y="350" width="280" height="56" class="gray" /></g>
<g data-at="cold"><text x="0" y="508" font-weight="500" hl="cold2">Cold site</text><text x="0" y="558" class="ax" hl="cold3">Space, power, and cooling</text><bar x="1290" y="490" width="280" height="56" class="gray" /></g>
<g data-at="in" data-hide="1" data-fx="fade"><rect x="692" y="66" width="306" height="64" fill="#ffffff" /><bar x="700" y="70" width="290" height="56" class="green" /><rect x="692" y="206" width="306" height="64" fill="#ffffff" /><bar x="700" y="210" width="290" height="56" class="green" /></g>
<path d="M680 620H1580" fill="none" stroke="var(--text)" stroke-width="4" />
<text x="700" y="680" text-anchor="start" hl="hot4">Minutes</text><text x="996" y="680" text-anchor="middle" hl="cloud4">Hours</text><text x="1284" y="680" text-anchor="middle" hl="warm4">Days</text><text x="1570" y="680" text-anchor="end" hl="cold4">Weeks</text>
<g data-at="rto" data-hide="1" data-fx="fade"><path d="M1200 30V620" fill="none" stroke="var(--text)" stroke-width="5" stroke-dasharray="16 12" /><text x="1226" y="52" font-weight="500">RTO: 12 hours</text></g>
<text x="1310" y="390" data-at="may!" data-fx="fade" hl="may2=yellow">Not certain</text>
--- @pay
# You pay for a hot site __@ti3=yellow every day__
[left 38]
image disaster-hot-site 1:1 w=480
[right]
table The site | What you pay all year
- @p1 Hot | __@p1b The most__
- @p2 Warm | __@p2b In the middle__
- @p3 Cold | __@p3b The least__
- @p4 Cloud | __@p4b Mainly storage__, // until __@p5 you turn it on__
--- @cho
# Choose by __@ti4* the RTO first, and then the cost__
table What it runs | Its RTO | The cheapest that is fast enough
- @u1 Orders | __@u2 12 hours__ | @u3 __@u3b Cloud-based recovery__
- @u4 Old records | __@u5 2 months__ | @u6 __@u6b A cold site__
```

And if the building's flooded, [ti1] where is that? [na] The recovery plan has to [na2] name a place, [na3] and [na4] what's already there decides how soon you can start. [hot] A [hot2] hot site has [hot3] everything, up to date and ready to take over. That's [hot4] minutes to hours. [cloud] [cloud2] Cloud-based recovery keeps [cloud3] copies with a provider, and starts them up when you need them. That can be [cloud4] minutes to hours, too. [warm] A [warm2] warm site has [warm3] the hardware and the connections, but you still have to load the systems and the data, so it's [warm4] hours to days. [cold] And a [cold2] cold site is a room [cold3] with power and cooling. Everything else has to be delivered. That's [cold4] days to weeks. [rto] So which ones can Koala count on to be back in 12 hours? [pause 1] [in] Only the first two. [may] A warm site might make it, but [may2] you can't promise that. [pay] So why doesn't everybody have a hot site? Because you pay for it [ti3] on every day that nothing happens. [p1] Hot costs [p1b] the most, [p2] warm is [p2b] in the middle, [p3] and cold costs [p3b] the least. [p4] In the cloud, you pay [p4b] mainly for storage, until the day [p5] you turn it on. [pause 0.8] [cho] So choose in two steps. [ti4] First, cross out every site that's too slow for the {RTO|R T O}. Then take the cheapest one that's left. [u1] Koala's orders have to be back [u2] in 12 hours. That leaves the hot site and the cloud, [u3] and [u3b] the cloud costs less. [u4] Its old records can wait [u5] two months, [u6] so [u6b] a cold site is good enough, and anything faster is a waste.

## Has anybody tried it? (tests)

```screen
# A plan that nobody has __@ti1=yellow tested__ is a guess
svg h=590
<g data-at="t1"><picture name="tabletop-exercise" x="170" y="200" width="230" height="200" /><text x="170" y="320" text-anchor="middle" font-weight="500" hl="t1b">Tabletop exercise</text><text x="170" y="372" text-anchor="middle" class="ax">Talk it through</text></g>
<g data-at="t2"><picture name="laptop-on-fire-drill" x="600" y="200" width="230" height="200" /><text x="600" y="320" text-anchor="middle" font-weight="500" hl="t2b">Simulation</text><text x="600" y="372" text-anchor="middle" class="ax">Rehearse it</text></g>
<g data-at="t3"><picture name="twin-data-centers" x="1020" y="200" width="270" height="200" /><text x="1020" y="320" text-anchor="middle" font-weight="500" hl="t3b">Parallel test</text><text x="1020" y="372" text-anchor="middle" class="ax">Run both at once</text></g>
<g data-at="t4"><picture name="power-button" x="1430" y="200" width="230" height="200" /><text x="1430" y="320" text-anchor="middle" font-weight="500" hl="t4b">Full interruption</text><text x="1430" y="372" text-anchor="middle" class="ax" hl="t5=yellow">Really switch over</text></g>
<trail y="248" stops="t1 170, t2 600, t3 1020, t4 1430" />
<arrow x="20" y="460" width="1540" class="green" data-at="more" text="More realistic, and more risk" />
--- @ck
# Four more things __@ti2 to check in the plan__
[left 38]
image plan-against-log 1:1 w=480
[right]
list ticks
- (v@ck1) @ck1 It covers __@ck1b every critical system__
- (v@ck2) @ck2 It names __@ck2b a person__ for each job
- (v@ck3) @ck3 It says __@ck3b who tells__ employees, // customers, and regulators
- (v@ck4) @ck4 It was __@ck4b updated__ when something changed
```

Whichever one you pick, ask if anybody has [ti1] tried it. [t1] In a [t1b] tabletop exercise, people talk through what they'd do. [t2] In a [t2b] simulation, they rehearse it. [t3] In a [t3b] parallel test, the recovery site really runs, while the normal system keeps working. [t4] And in a [t4b] full interruption test, you switch over for real. [more] Each one tells you more than the one before it. But the last one can cause [t5] an outage of its own. [pause 0.8] [ck] There are [ti2] four more things to check in the plan itself. [ck1] Does it cover [ck1b] every critical system? [ck2] Does it name [ck2b] a person for each job? [ck3] Does it say [ck3b] who tells the employees, the customers, and the regulators? [ck4] And was it [ck4b] updated the last time that a system changed, or that somebody left?

## Three more systems (try)

```screen
# __@ti1 Three more systems__ at Koala Inc.
table Hours | __@lim RPO__ | __@lim RTO__ | __@lim MTD__ | __@cop Copied every__
- @y1 __@y1b Payroll__ | __@a1b 24__ | __@a1c 12__ | 72 | 24
- @y2 __@y2b Shipping__ | 1 | 8 | 24 | 4
- @y3 __@y3b Purchasing__ | 8 | 48 | 36 | 6
text @a1d RPO is about __@a1e* data__, and RTO is about __@a1f* time__
--- @a2
# Two of them __@ti2=yellow have a problem__
[left]
stack max=5 Shipping can lose
- @a2 green 1 __@a2a 1 hour__ ;; RPO
stack max=5 It is copied every
- @a2c dark 4 __@a2d=yellow 4 hours__ ;; Too seldom
[right]
stack max=50 Purchasing may take
- @a3 dark 48 __@a3b 48 hours__ ;; RTO
stack max=50 The damage is severe after
- @a3c green 36 __@a3d=yellow 36 hours__ ;; MTD: __@a3e=yellow* back too late__
```

Now let's check [ti1] three more systems at Koala: [y1] [y1b] payroll, [y2] [y2b] shipping, [y3] [y3b] and purchasing. You can see [lim] the three limits for each one, and [cop] how often it's copied. Two of them have a problem. [pause 1.5] Payroll looks odd, because it can lose [a1b] a day of data, but it has to be back [a1c] in half a day. That's fine. [a1d] One's about [a1e] data and the other's about [a1f] time, so neither one limits the other. [a2] Shipping can lose [a2a] only one hour, [a2c] and it's copied [a2d] every four. [ti2] So it isn't copied often enough. [a3] And purchasing gets [a3b] 48 hours to come back, [a3c] but the damage is severe [a3d] after 36. You could meet that objective, [a3e] and still be too late.

## Look both ways (recap)

```screen
# __@ti1 Three numbers__, and what each one decides
recap
- @r1 :database: RPO: how much you can lose | @r1b How often __@r1c* you copy__
- @r2 :alarm-clock: RTO: how long you can wait | @r2b __@r2c* Where you recover__
- @r3 :octagon-alert: MTD: when the damage is severe | @r3b __@r3c* The limit on the RTO__
- @r4 :list-ordered: Business impact analysis | @r4b __@r4c* Where all three come from__
- @r5 :clipboard-check: The plan | @r5b A guess, __@r5c=yellow* until it is tested__
```

So that's [ti1] three numbers. [r1] The {RPO|R P O} looks back at the data, and it decides [r1b] [r1c] how often you copy. [r2] The {RTO|R T O} looks ahead at the clock, and it decides [r2b] [r2c] what kind of place you need. [r3] The {MTD|M T D} is [r3b] [r3c] the limit that the {RTO|R T O} has to stay inside. [r4] And [r4b] all three come out of [r4c] the business impact analysis. [pause 0.8] [r5] And the plan that goes with them [r5b] is only a guess, [r5c] until somebody tests it.

## Where to go next (outro)

[links] So the next time something goes down, look both ways. How far back is the last good copy, and how far ahead is the moment it works again? [next] In the next video, we'll go back to those copies. A database is gone, there are four backups, and you have to work out which ones to restore.
