---
number: 2.1
title: RTO, RPO, and MTD: // two clocks from one outage
subtitle: How much you can lose, and how long you can wait
bear: hourglass
question: MCQ-ISC-00060
links: Availability: the chapter, its practice questions, and a simulation
---

## Two phone calls (hook)

```screen
# One outage, and two different questions
svg h=520
<g data-at="fail" data-fx="fade"><icon name="server-off" x="840" y="160" size="150" /><text x="840" y="382" text-anchor="middle" font-weight="500">The order system</text><text x="840" y="434" text-anchor="middle" class="ax">Tuesday, 2 p.m.</text></g>
<arrow x="1020" y="194" width="640" class="gray" data-at="fwd" text="When will it be back?" />
<g data-at="fwd" data-fx="fade"><text x="1340" y="382" text-anchor="middle" class="ax">The sales manager</text></g>
<arrow x="20" y="194" width="640" class="gray" way="back" data-at="back" text="What did we lose?" />
<g data-at="back" data-fx="fade"><text x="340" y="382" text-anchor="middle" class="ax">The accountant</text></g>
```

It's 2 o'clock on a Tuesday afternoon, [fail] and the order system at Koala Inc. just went down. Koala sells tea online, day and night, so the phone starts to ring. [fwd] The sales manager wants to know when it'll be back. [back] The accountant wants to know what got lost. They sound alike, but one of them looks ahead, and the other one looks behind. [title] In this video, you'll measure both, and see how they decide how often a company copies its data, and where it goes when the building floods.

## One line, two clocks (clocks)

```screen
# One clock runs back, and the other runs forward
svg h=420
<g data-at="lost" data-fx="fade"><text x="275" y="40" text-anchor="middle" font-weight="500">Orders lost</text></g>
<g data-at="down" data-fx="fade"><text x="1000" y="40" text-anchor="middle" font-weight="500">Time down</text></g>
<arrow x="130" y="76" width="282" class="gray" way="back" data-at="lost" text="2 hours" />
<arrow x="428" y="76" width="1152" class="gray" data-at="down" text="8 hours" />
<path d="M0 240H1680" fill="none" stroke="var(--ahead)" stroke-width="4" />
<g data-at="copy" data-fx="fade"><path d="M130 226V254" stroke="var(--text)" stroke-width="4" /><text x="130" y="312" text-anchor="middle" font-weight="500">Noon</text><text x="130" y="362" text-anchor="middle" class="ax">Last copy</text></g>
<g data-at="up" data-fx="fade"><path d="M1580 226V254" stroke="var(--text)" stroke-width="4" /><text x="1580" y="312" text-anchor="middle" font-weight="500">10 p.m.</text><text x="1580" y="362" text-anchor="middle" class="ax">Running</text></g>
<g data-at="fail" data-fx="fade"><text x="420" y="312" text-anchor="middle" font-weight="500">2 p.m.</text><text x="420" y="362" text-anchor="middle" class="ax">It fails</text></g>
<path d="M420 58V262" pathLength="1000" data-at="fail" data-fx="draw" data-d="0.6" style="stroke-dasharray:1000;stroke:var(--green);stroke-width:6;fill:none" />
[left]
note @b1 Backward ;; From the failure to the last good copy
[right]
note @b2 Forward ;; From the failure until it works again
```

Let's put the whole day on one line. [fail] It failed here, at 2. Koala copies its orders every six hours, [copy] and the last copy was at noon. [lost] So whatever customers ordered between noon and 2 is gone. That's two hours of orders. [up] The system's running again at 10 that night, [down] so it was down for eight hours. One outage, and two clocks. [b1] The first runs backward, to the last good copy. [b2] The second runs forward, until everything works again. You need both, because a system can come back in five minutes and still be missing a whole day.

## What you decide beforehand (names)

```screen
# An objective is what you settled on before it failed
table  | <What happened | <What Koala can accept
- @r1 Orders lost | <2 hours | <@n1 4 hours ;; Recovery point objective (RPO)
- @r2 Time down | <8 hours | <@n2 12 hours ;; Recovery time objective (RTO)
[left]
note @m1 Point ;; The point in time you go back to
[right]
note @m2 Time ;; The time it takes
```

Two hours and eight hours are what happened. An objective is what the company settled on, before anything went wrong, as the most that it could live with. [r1] Koala decided that it could lose [n1] four hours of orders. That's its recovery point objective, or {RPO|R P O}: the most data you can accept losing, measured in time. [r2] And it decided that it could be down [n2] for 12 hours. That's its recovery time objective, or {RTO|R T O}: the longest acceptable time to get the system back. If you mix those up, listen to the word in the middle. [m1] The point is the point in time that you go back to. [m2] And the time is how long it takes.

## A lucky afternoon (luck)

```screen
# Koala was lucky that it failed at 2
timeline 0..6 pad=170
- @copy 0 Noon ;; Last copy
- @two 2 2 p.m. ;; It failed here
- @s1 span gray 0..2 2 hours lost
- @next 6 6 p.m. ;; Next copy
- @s2 span green row=2 0..5.92 Almost 6 hours lost, if it fails just before 6
- @four 4 4 p.m. ;; RPO: 4 hours
note @rule Copy at least as often as the RPO ;; @rule2 Every 4 hours here, and Koala does it every 6
```

So how did Koala do? [copy] It copied at noon, [two] it failed at 2, [s1] and it lost two hours, when it could accept four. That looks like a pass. But when's the next copy? [next] Not until 6. So say that it had failed at five minutes to 6. [s2] Then almost six hours of orders would be gone, [four] and that's past the limit. So judge a schedule by the worst moment to fail, which is right before the next copy. [rule] With an {RPO|R P O} of four hours, you copy at least every four hours. [rule2] Koala doesn't. So an auditor would call that a design deficiency, even if every copy runs on time.

## Where the numbers come from (mtd)

```screen
# A business impact analysis asks what each hour costs
chart h=600 x=0..30 y=0..150000:50000 $ xt="0 It fails, 6 6 hours, 12 12 hours, 18 18 hours, 24 24 hours, 30 30 hours"
- @cost line dark dur=2 at=0.9,128000 0,0 6,3000 12,12000 18,36000 24,72000 29,147000 ;; Estimated loss
- @mtd vline green 24 ;; MTD
- @rto vline gray 12 ;; RTO
```

So who came up with 12 hours? Koala did a business impact analysis. It listed what it can't do without, and for each one, it asked what an outage would cost [cost] as the hours go by. At first, it isn't much. Most people try again later. By the next morning, they're buying their tea from somebody else. And after about a day, some of them won't be back. [mtd] That's the maximum tolerable downtime, or {MTD|M T D}. It's the total time you can be down before the damage is severe, or can't be undone. For Koala, that's 24 hours. [rto] Now look where the {RTO|R T O} is. It can't be longer than the {MTD|M T D}, and it's usually shorter, because you want to be back well before that line.

## Two plans for the same day (plans)

```screen
# Two plans: one for the business, one for the systems
[left 50]
image phonecall 1:1 w=430
[right]
note @bcp Business continuity plan ;; Keep the business going // People, processes, places
note @drp Disaster recovery plan ;; Bring the technology back // Servers, networks, data
```

What does everybody do in the meantime? There are two plans for that, and they're easy to mix up. [bcp] The business continuity plan covers the whole company, and it keeps the important work going. At Koala, people answer the phone, and write the orders on paper. [drp] The disaster recovery plan covers the technology, and it's usually one part of the bigger plan. So where the staff will sit is in the first one, and where the servers will run is in the second.

## Somewhere else to run it (sites)

```screen
# How soon could you start again somewhere else?
svg h=700
<g data-at="hot" data-fx="fade"><text x="0" y="88" font-weight="500">Hot site</text><text x="0" y="138" class="ax">Everything, up to date</text></g><g data-at="hot"><bar x="760" y="70" width="300" height="56" class="gray" /></g>
<g data-at="cloud" data-fx="fade"><text x="0" y="228" font-weight="500">Cloud-based recovery</text><text x="0" y="278" class="ax">Copies, started when you need them</text></g><g data-at="cloud"><bar x="760" y="210" width="300" height="56" class="gray" /></g>
<g data-at="warm" data-fx="fade"><text x="0" y="368" font-weight="500">Warm site</text><text x="0" y="418" class="ax">Hardware, but not the data</text></g><g data-at="warm"><bar x="1072" y="350" width="288" height="56" class="gray" /></g>
<g data-at="cold" data-fx="fade"><text x="0" y="508" font-weight="500">Cold site</text><text x="0" y="558" class="ax">Space, power, and cooling</text></g><g data-at="cold"><bar x="1372" y="490" width="288" height="56" class="gray" /></g>
<g data-at="in" data-hide="1" data-fx="fade"><rect x="752" y="66" width="316" height="64" fill="#ffffff" /><bar x="760" y="70" width="300" height="56" class="green" /><rect x="752" y="206" width="316" height="64" fill="#ffffff" /><bar x="760" y="210" width="300" height="56" class="green" /></g>
<path d="M740 620H1680" fill="none" stroke="var(--text)" stroke-width="4" />
<text x="760" y="680" text-anchor="middle">Minutes</text><text x="1066" y="680" text-anchor="middle">Hours</text><text x="1366" y="680" text-anchor="middle">Days</text><text x="1620" y="680" text-anchor="middle">Weeks</text>
<g data-at="rto" data-hide="1" data-fx="fade"><path d="M1294 30V620" fill="none" stroke="var(--text)" stroke-width="5" stroke-dasharray="16 12" /><text x="1320" y="52" font-weight="500">RTO, 12 hours</text></g>
--- @pay
# Being ready costs money all year
[left 68]
table Site | <What you pay for all year | <Cost
- @p1 Hot | <A second copy of everything | <Highest
- @p2 Warm | <The hardware and connections | <Moderate
- @p3 Cold | <The space | <Lowest
- @p4 Cloud | <==@p5 Mainly storage== | <The rest only when you use it
[right]
image cloud-shared-layers 1:1 w=340
```

And if the building's flooded, where is that? The recovery plan has to name a place, and what's already there decides how soon you can start. [hot] A hot site has everything, up to date and ready to take over. That's minutes to hours. [cloud] Cloud-based recovery keeps copies with a provider, and starts them up when you need them. That can be minutes to hours, too. [warm] A warm site has the hardware and the connections, but you still have to load the systems and the data, so it's hours to days. [cold] And a cold site is a room with power and cooling. Everything else has to be delivered. That's days to weeks. [rto] So which ones can Koala count on to be back in 12 hours? [pause 1] [in] Only the first two. A warm site might make it, but you can't promise that. [pay] So why doesn't everybody have a hot site? Because you pay for it on every day that nothing happens. [p1] Hot costs the most, [p2] warm is in the middle, [p3] and cold costs the least. [p4] In the cloud, you pay mainly for storage, [p5] until the day you turn it on.

## Has anybody tried it? (tests)

```screen
# A plan nobody has tested is a guess
svg h=560
<g data-at="t1" data-fx="fade"><icon name="messages-square" x="170" y="20" size="84" /><text x="170" y="256" text-anchor="middle" font-weight="500">Tabletop exercise</text><text x="170" y="306" text-anchor="middle" class="ax">Talk it through</text></g>
<g data-at="t2" data-fx="fade"><icon name="clipboard-list" x="620" y="20" size="84" /><text x="620" y="256" text-anchor="middle" font-weight="500">Simulation</text><text x="620" y="306" text-anchor="middle" class="ax">Rehearse it</text></g>
<g data-at="t3" data-fx="fade"><icon name="copy" x="1070" y="20" size="84" /><text x="1070" y="256" text-anchor="middle" font-weight="500">Parallel test</text><text x="1070" y="306" text-anchor="middle" class="ax">Run both at once</text></g>
<g data-at="t4" data-fx="fade"><icon name="power" x="1510" y="20" size="84" /><text x="1510" y="256" text-anchor="middle" font-weight="500">Full interruption</text><text x="1510" y="306" text-anchor="middle" class="ax">Really switch over</text></g>
<trail y="164" stops="t1 170, t2 620, t3 1070, t4 1510" />
<arrow x="20" y="430" width="1640" class="green" data-at="more" text="More realistic, and more risk" />
```

Whichever one you pick, ask if anybody has tried it. [t1] In a tabletop exercise, people talk through what they'd do. [t2] In a simulation, they rehearse it. [t3] In a parallel test, the recovery site really runs, while the normal system keeps working. [t4] And in a full interruption test, you switch over for real. [more] Each one tells you more than the one before it. But the last one can cause an outage of its own.

## Three more systems (try)

```screen
# Two of these three have a problem
table tight System | RPO | RTO | MTD | Copied every
- @y1 Payroll | 24 hours | 12 hours | 72 hours | 24 hours
- @y2 Shipping | 1 hour | 8 hours | 24 hours | 4 hours
- @y3 Purchasing | 8 hours | 48 hours | 36 hours | 6 hours
countdown Find both of them
--- @done
# Check the copies, and then check the MTD
[left 68]
table  | <Compare | <And you find
- @a1 Payroll | <RPO 24, RTO 12 | <@a1b Fine: two different things
- @a2 Shipping | <RPO 1, copied every 4 | <@a2b ==@a2b Copied too seldom==
- @a3 Purchasing | <RTO 48, MTD 36 | <@a3b ==@a3b Back too late==
[right]
image hourglass 1:1 w=340
```

Now you try it, with three more systems at Koala. [y1] You've got the three numbers for each, [y2] and how often it's copied. [y3] Two of them have a problem. [stop] Stop the video here, and find both. [pause 8] [done] [a1] Payroll looks odd, because it can lose a day of data, but it has to be back in half a day. [a1b] That's fine. One's about data and the other's about time, so neither one limits the other. [a2] Shipping can lose only one hour, and it's copied every four. [a2b] So it isn't copied often enough. [a3] And purchasing gets 48 hours to come back, but the damage is severe after 36. [a3b] You could meet that objective, and still be too late.

## Look both ways (recap)

```screen
# Three numbers, and what each one decides
[left 66]
recap
- @r1 RPO: how much you can lose | How often you copy
- @r2 RTO: how long you can wait | Where you recover
- @r3 MTD: when the damage is severe | The longest the RTO can be
- @r4 Business impact analysis | Where all three come from
[right]
image alarm-watch 1:1 w=360
```

So that's three numbers. [r1] The {RPO|R P O} looks back at the data, and it decides how often you copy. [r2] The {RTO|R T O} looks ahead at the clock, and it decides what kind of place you need. [r3] The {MTD|M T D} is the limit that the {RTO|R T O} has to stay inside. [r4] And all three come out of the business impact analysis.

## One from the book (question)

Here's one from the chapter. Kodiak has a billing system, and it's choosing a way to recover it. Management wants two things, not one. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# Fast enough first, and then the cheapest
[left 45]
table  | <4 hours? | <Cost
- @h Hot | <Yes | <@hc Highest
- @w Warm | <Maybe
- @c Cold | <No
- @l Cloud | <Yes | <@lc Lower
[right]
answers
- @x1 A hot site leased for Kodiak's exclusive use
- @x2 A warm site with servers and connections in place
- @x3 A cold site with space, power, and cooling
- @ok Cloud-based recovery started on demand
```

It wants the lowest cost that still meets the objective. So check the time first, and then the price. Who can be back in four hours? [h] The hot site can. [w] The warm site takes hours to days, so you can't count on it. [c] The cold site can't. [l] And the cloud can, because these servers can be copied and started somewhere else. That leaves two. [hc] The hot site costs the most, [lc] and in the cloud, Kodiak pays mainly for storage until it needs the servers. [ok] So it's cloud-based recovery. [x1] If you picked the hot site, you had the time right, and you missed the words lowest cost. [x2] The warm site still has to load the data, [x3] and the cold site has nothing to load it on.

## Where to go next (outro)

So the next time something goes down, look both ways. How far back is the last good copy, and how far ahead is the moment it works again? [links] The full chapter is free on cpabear.com, along with practice questions and a simulation on these three numbers. [next] In the next video, we'll go back to those copies. A database is gone, there are four backups, and you have to work out which ones to restore. [date] See you there.
