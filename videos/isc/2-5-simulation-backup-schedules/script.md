---
number: 2.5
title: One flooded server room, // worked from start to finish
subtitle: What is lost, when it is back, and which limits are kept
bear: coffee
spoken: shine
links: Availability: the chapter, its practice questions, and a simulation
---

## Thursday, 2:30 p.m. (hook)

```screen
# Are a company's backups __@q* good enough__?
[left 38]
image restore-test 1:1 w=480
[right]
big Take __@day one bad day__
text @num Then work it through, __@num2 with numbers__
--- @gb
# Gobi Bed Co. sells beds __@ho to hotels__
[left 38]
image hotel-beds 1:1 w=500
[right]
text Every order goes into __@one one system__
text @dn It takes orders __@dn2 day and night__
--- @th
# Thursday, __@th2=yellow 2:30 in the afternoon__
[left 38]
image night-repair-crew 1:1 w=480
[right]
big @pipe A pipe breaks __@pipe2 over the server room__
text @wt The water __@wt2=yellow takes everything in it__
```

Are a company's backups [q] good enough? You find out by taking [day] one bad day, [num] and working it through [num2] with numbers. So that's what we'll do. [gb] Here's Gobi Bed Co. It sells beds [ho] to hotels. Every order goes into [one] one system, and it takes orders [dn] [dn2] day and night. [th] On a Thursday, at [th2] 2:30 in the afternoon, [pipe] a pipe breaks [pipe2] over the server room, [wt] and the water [wt2] takes everything in it. [title] In this video, we'll work out what's lost, and when the system is back. Then we'll see which limits Gobi kept, and find the cheapest fix that works.

## What the company can live with (limits)

```screen
# Three limits, set __@bef long before the flood__
table What is limited | The name for it | The limit
- @l1 __@l1b Lost data__ | @l1n Recovery point objective, __@l1i RPO__ | @l1c __@l1c 4 hours__
- @l2 __@l2b The wait until it runs__ | @l2n Recovery time objective, __@l2i RTO__ | @l2c __@l2c 12 hours__
- @l3 __@l3b All of the trouble__ | @l3n Maximum tolerable downtime, __@l3i MTD__ | @l3c __@l3c 24 hours__
small @bia They come from a __@bia2 business impact analysis__
--- @pr
# And one promise, __@pr2 to the hotels__
[left 38]
image promise-to-customers 1:1 w=480
[right]
big @up The system is up __@up2 99.5%__ of the time
text @al In a month of __@al1 720 hours__, // that leaves ((@al2+0.2 3.6 hours))
text @four So there are __@four2 four tests__
```

Start with the limits. They were set [bef] long before the flood. [bia] They come from [bia2] a business impact analysis, and there are three. [l1] The first is about [l1b] lost data. [l1n] The recovery point objective, or [l1i] {RPO|R P O}, [l1c] is 4 hours. So Gobi can lose 4 hours of data, and no more. [l2] The second is about [l2b] the wait. [l2n] The recovery time objective, or [l2i] {RTO|R T O}, [l2c] is 12 hours. That's how soon the system has to run again. [l3] And the third is about [l3b] all of the trouble, until everything's right. [l3n] The maximum tolerable downtime, or [l3i] {MTD|M T D}, [l3c] is 24 hours. After that, the damage is severe. [pr] There's one more number, and it's a promise [pr2] to the hotels. [up] Gobi's contract says that the system will be up [up2] 99.5% of the time. [al] In a month of [al1] 720 hours, that leaves [al2] 3.6 hours. [four] So there are [four2] four tests, and we'll take them in order.

## Which copies are left? (copies)

```screen
# A copy __@ti1 every 3 hours__ looks like plenty
[left 62]
table The copy | When it is made
- @f __@f2 Full__ | @f Sunday, 1 a.m.
- @d __@d2 Differential__ ;; Everything since Sunday | @d Every other night, 1 a.m.
- @i __@i2 Incremental__ ;; Only the last 3 hours | @i3 __@i3 Every 3 hours__ in between
[right]
image backup-ages-out 4:3 w=480
--- @wh
# But where __@wh2=yellow are the copies__?
buckets h=230
- @rm ![servers] First, __@rm2=yellow in the server room__
- @away ![warehouse] Then __@away2 in another building__ ;; The van comes __@once once a day__
--- @fl
# On Thursday, __@ti2* only the early copies__ had left
svg h=470
<path d="M0 250H1568.8" stroke="var(--text)" stroke-width="4" fill="none" />
<circle cx="138" cy="250" r="26" fill="var(--text)" /><text x="138" y="326" text-anchor="middle">1 a.m.</text>
<g data-at="s2" data-hide="1" data-fx="fade"><circle cx="138" cy="250" r="30" fill="var(--green)" /></g><text x="138" y="382" text-anchor="middle" class="ax" data-at="s2!" hl="s2+0.3">Safe</text>
<circle cx="432" cy="250" r="16" fill="var(--text)" /><text x="432" y="326" text-anchor="middle">4 a.m.</text>
<g data-at="s3" data-hide="1" data-fx="fade"><circle cx="432" cy="250" r="20" fill="var(--green)" /></g><text x="432" y="382" text-anchor="middle" class="ax" data-at="s3!" hl="s3+0.3">Safe</text>
<circle cx="726" cy="250" r="16" fill="var(--text)" /><text x="726" y="326" text-anchor="middle">7</text>
<g data-at="g1" data-hide="1" data-fx="fade"><circle cx="726" cy="250" r="19" fill="#ffffff" /><circle cx="726" cy="250" r="16" fill="var(--ahead)" /></g><text x="726" y="382" text-anchor="middle" class="ax" data-at="und!" hl="und+0.3=yellow">Lost</text>
<circle cx="1020" cy="250" r="16" fill="var(--text)" /><text x="1020" y="326" text-anchor="middle">10</text>
<g data-at="g2" data-hide="1" data-fx="fade"><circle cx="1020" cy="250" r="19" fill="#ffffff" /><circle cx="1020" cy="250" r="16" fill="var(--ahead)" /></g><text x="1020" y="382" text-anchor="middle" class="ax" data-at="und!" hl="und+0.3=yellow">Lost</text>
<circle cx="1314" cy="250" r="16" fill="var(--text)" /><text x="1314" y="326" text-anchor="middle">1 p.m.</text>
<g data-at="g3" data-hide="1" data-fx="fade"><circle cx="1314" cy="250" r="19" fill="#ffffff" /><circle cx="1314" cy="250" r="16" fill="var(--ahead)" /></g><text x="1314" y="382" text-anchor="middle" class="ax" data-at="und!" hl="und+0.3=yellow">Lost</text>
<g data-at="van"><picture name="delivery-truck" x="628" y="200" width="190" height="130" /></g><text x="628" y="48" text-anchor="middle" class="ax" data-at="van" hl="van2">6 a.m.: the van</text>
<path d="M1461 190V300" stroke="var(--text)" stroke-width="5" /><text x="1461" y="110" text-anchor="middle" font-weight="500" hl="fl2=yellow">2:30 p.m.</text><text x="1461" y="160" text-anchor="middle" class="ax">Water</text>
```

Now look at the backups. [f] On Sunday, at 1 in the morning, Gobi makes [f2] a full backup. [d] Every other night at 1, it makes [d2] a differential, so that has everything since Sunday. [i] And in between, it makes a small [i2] incremental [i3] every 3 hours. That looks like plenty. With a copy [ti1] every 3 hours, it should never lose more than about 3. [wh] But where [wh2] are the copies? [rm] They wait [rm2] in the server room. [away] Then a van takes them [away2] to another building, [once] once a day, at 6 in the morning. [fl] So at [fl2] 2:30 on Thursday, what's safe? Sunday's full backup is, because it left days ago. [s2] So is Thursday's differential, from 1 a.m., [s3] and the small copy from 4. [van] [van2] They left [ti2] with the van. [g1] But the ones from 7, [g2] 10, [g3] and 1 o'clock were still in the room, and they're [und] under water.

## How much is lost? (lost)

```screen
# The last copy it can use is from __@ti1 4 in the morning__
timeline 0..16 pad=110
- @a 4 __@a2 4 a.m.__ ;; The last safe copy
- @b 14.5 __@b2 2:30 p.m.__ ;; The flood
- @c span green 4..14.5 __@c2 10.5 hours lost__
- @lim span gray row=2 4..8 The limit: __@lim2 4 hours__
text @e The RPO: __@e2=yellow* missed__
--- @o1
# What that means __@o1b in orders__
[left 38]
image packages 1:1 w=460
[right]
list plain
- @o2 __@o2b 10.5 hours__
- @o3 × __@o3b 60 orders__ an hour
- @o4 = ((@o4+0.3 630 orders))
text @o5 Somebody has to __@o5b enter them all again__
--- @tr
# The copy from 1 o'clock __@tr2 ran on time__
[left 38]
image checklist 1:1 w=440
[right]
big @log The log says __@log2 that it worked__
text @not A copy that you __@not1=yellow can't reach__ // __@not2=yellow* doesn't count__
```

So how much is lost? [a] The last copy that Gobi can use is from [a2] [ti1] 4 in the morning. [b] The system stopped at [b2] 2:30 in the afternoon. [c] That's [c2] 10 and a half hours. [lim] The limit was [lim2] 4, [e] so Gobi [e2] missed it. That's the first test. [o1] What does that mean [o1b] in orders? [o2] Ten and a half [o2b] hours, [o3] at [o3b] 60 orders an hour, [o4] is 630 orders. [o5] They're gone, and somebody has to [o5b] enter them all again. [tr] And be careful with the copy from 1 o'clock. It [tr2] ran on time, [log] and the log says [log2] that it worked. [not] But a copy that you [not1] can't reach [not2] doesn't count.

## When is it running again? (back)

```screen
# Gobi Bed Co. has __@wm a warm site__
[left 38]
image twin-data-centers 4:3 w=540
[right]
big In another building
list plain
- @wm1 It has __@wm1b the servers__
- @wm2 It doesn't have __@wm2b=yellow the data__
text @add So add up the hours, __@add2 one step at a time__
--- @st
# Every step __@ti1 takes its time__
svg h=560
<text x="0" y="92" data-at="t1" hl="t1n=yellow">Reach somebody</text>
<bar x="480" y="66" width="74" class="dark" data-at="t1b" />
<text x="0" y="133" class="ax" data-at="t1n!">An old name in the plan</text>
<text x="580" y="106" font-weight="500" data-at="t1b" ring="t1b+0.3">1 hour</text>
<text x="0" y="206" data-at="t2" hl="t2n">Start the servers</text>
<bar x="562" y="166" width="156" class="gray" data-at="t2b" />
<text x="744" y="206" font-weight="500" data-at="t2b" ring="t2b+0.3">2 hours</text>
<text x="0" y="292" data-at="t3" hl="t3n">Copy 600 GB back</text>
<bar x="726" y="266" width="320" class="green" data-at="t3b" />
<text x="0" y="333" class="ax" data-at="t3s!">500 + 96 + 3, at 150 an hour</text>
<text x="1072" y="306" font-weight="500" data-at="t3b" ring="t3b+0.3">4 hours</text>
<text x="0" y="392" data-at="t4" hl="t4n">Load 3 pieces</text>
<bar x="1054" y="366" width="74" class="dark" data-at="t4b" />
<text x="0" y="433" class="ax" data-at="t4s!">20 minutes each</text>
<text x="1154" y="406" font-weight="500" data-at="t4b" ring="t4b+0.3">1 hour</text>
<text x="0" y="506" data-at="t5" hl="t5n">Check that it works</text>
<bar x="1136" y="466" width="74" class="gray" data-at="t5b" />
<text x="1236" y="506" font-weight="500" data-at="t5b" ring="t5b+0.3">1 hour</text>
<path d="M1464 40V540" stroke="var(--text)" stroke-width="4" stroke-dasharray="12 10" fill="none" /><text x="1464" y="22" text-anchor="middle" class="sm">RTO: 12 hours</text>
--- @tot
# The system is back __@at* at 11:30 that night__
[left 38]
image longday 1:1 w=460
[right]
big @tot It took ((@tot+0.3=black 9 hours))
text @lm The limit was __@lm2 12 hours__
text @ok The RTO: __@ok2* kept__
```

Now the second test. Gobi has [wm] a warm site. That's another building with [wm1] [wm1b] servers in it, [wm2] but without [wm2b] the data. [add] So let's add up the hours, [add2] one step at a time. [st] [t1] The first hour goes by before anything starts. The plan says [t1n] who to call, and that person left the company last spring. [t1b] So that's 1 hour. [t2] Then somebody has to [t2n] start the servers, [t2b] and that takes 2. [t3] Next comes the data. [t3s] The full backup is 500 gigabytes, the differential is 96, and the small copy is 3. That's [t3n] about 600, and at 150 an hour, [t3b] it takes 4 hours. [t4] There are [t4n] three pieces, and each one takes [t4s] 20 minutes to load. [t4b] That's 1 more. [t5] And the last hour is for [t5n] checking [t5b] that it works. [ti1] Now add them. [tot] It took 9 hours, so the system is back [at] at 11:30 that night. [lm] The limit was [lm2] 12, [ok] so Gobi [ok2] kept that one.

## Two more tests (full)

```screen
# Everything is right again __@ti1 on Friday morning__
timeline 0..24 pad=130
- @m0 0 The flood ;; 2:30 p.m.
- @m1 9 __@m1b It runs__ ;; 11:30 p.m.
- @m2 16 __@m2b Orders entered__ ;; 6:30 a.m.
- @m4 24 __@m4b The limit__ ;; 24 hours
- @m3 span green 0..16 __@m3b 16 hours__ in all
text @en 630 orders ÷ __@en2 90 an hour__ = __@en3 7 hours__ of typing
text @m5 The MTD: __@m5b* kept__
--- @p1
# The last test is __@p0 the promise__
table Hours in the month | 
- @p1 All of them | __@p1b 720__
- @p2 Down | __@p2b=black (9)__
- @p3 (total) Up | __@p3b 711__
eq @p4 711 ÷ 720 | @p4b = ((@p4b+0.3 98.75%))
text @p5 It promised __@p5b 99.5%__, so it is __@p5c=yellow* missed__
```

[m0] The third test is about the whole day. [m1] The system [m1b] runs again at 11:30, but those 630 orders are still missing. [en] People can enter [en2] 90 an hour, so it takes them [en3] 7 hours. [m2] They finish [m2b] at 6:30 [ti1] on Friday morning. [m3] That's [m3b] 16 hours after the flood. [m4] The limit was [m4b] 24, [m5] so Gobi [m5b] kept that one, too. [pause 0.8] [p1] The last test is [p0] the promise to the hotels. Take all [p1b] 720 hours in the month, [p2] and subtract [p2b] the 9 that it was down. [p3] That leaves [p3b] 711. [p4] Divide by 720, [p4b] and it's 98.75%. [p5] The contract said [p5b] 99.5, so Gobi [p5c] missed it.

## It could have been worse (worst)

```screen
# Two kept, __@ti1=yellow and two missed__
table The test | The limit | Thursday | The result
- @r1 Lost data (RPO) | 4 hours | __@r1b=black 10.5 hours__ | @r1c __@r1c=yellow Missed__
- @r2 Running again (RTO) | 12 hours | __@r2b=black 9 hours__ | @r2c __@r2c Kept__
- @r3 All of the trouble (MTD) | 24 hours | __@r3b=black 16 hours__ | @r3c __@r3c Kept__
- @r4 The promise | 99.5% | __@r4b=black 98.75%__ | @r4c __@r4c=yellow Missed__
--- @wor
# Judge the schedule by __@wor2* its worst moment__
timeline 0..30 pad=150
- @w2 2 __@w2b Wednesday, 4 a.m.__ ;; The last copy that left
- @w1 28 __@w1b Thursday, 6 a.m.__ ;; Just before the van
- @w3 span green 2..28 __@w3b=yellow* Almost 26 hours__ that it could lose
```

So here's the whole day. [r1] The lost data, [r1b] 10 and a half hours, [r1c] missed. [r2] Running again, [r2b] 9 hours, [r2c] kept. [r3] All of the trouble, [r3b] 16 hours, [r3c] kept. [r4] And the promise, [r4b] 98.75%, [r4c] missed. That's [ti1] two out of four. [pause 0.8] [wor] And it could've been worse. You judge a schedule by [wor2] its worst moment. [w1] Here, that's [w1b] just before 6 in the morning, when the van is on its way. [w2] The last copy that left is from [w2b] 4 a.m. the day before. [w3] So Gobi could lose [w3b] almost 26 hours.

## Which fix is enough? (fix)

```screen
# What should Gobi Bed Co. __@ti1 change__?
table The change | Cost a year | The most it can lose
- @x1 __@x1a More disks__ in the same room | @x1c __@x1c $2,000__ | @x1b __@x1b=yellow Still 26 hours__
- @x2 __@x2a Send each copy away__ at once | @x2c __@x2c $6,000__ | @x2b __@x2b About 3 hours__
- @x3 __@x3a A live copy__, somewhere else | @x3c __@x3c $60,000__ | @x3b __@x3b A few seconds__
--- @x4
# Take the cheapest one __@ti2 that meets the limit__
stack max=27 The limit
- @x4 gray 4 __@x4b 4 hours__
stack max=27 Send each copy away at once
- @x5 green 3 __@x5b* About 3 hours__
text @x6 A live copy costs __@x6b=yellow ten times as much__
```

What should Gobi [ti1] change? [x1] One idea is [x1a] more disks in the same server room, [x1c] for $2,000 a year. It's cheap. But they'd be under the same water, [x1b] so it could still lose 26 hours. [x2] Another idea is to [x2a] send each copy away over the network, as soon as it's made. [x2c] That's $6,000 a year, [x2b] and then it loses about 3 hours at the most. [x3] The third is [x3a] a live copy in another building, [x3c] for 60,000. [x3b] That would lose only a few seconds. [x4] So which one? The limit is [x4b] 4 hours. [x5] [x5b] The second idea meets it, so it's [ti2] enough. [x6] A live copy costs [x6b] ten times as much, and nobody here needs to get it down to a few seconds.

## Check the other limit, too (again)

```screen
# A fix for one limit __@ti1=yellow can break another__
svg h=430
<text x="0" y="64" font-weight="500" data-at="y1">Thursday <tspan class="ax" font-weight="400">3 pieces</tspan></text>
<bar x="0" y="86" width="346" class="gray" data-at="y1" />
<bar x="354" y="86" width="464" class="green" data-at="y1" />
<bar x="826" y="86" width="110" class="dark" data-at="y1" />
<bar x="944" y="86" width="110" class="gray" data-at="y1" />
<text x="0" y="198" font-weight="500" data-at="y1t" hl="y1t+0.3">9 hours</text>
<text x="0" y="268" font-weight="500" data-at="y2">The worst night, with every copy safe <tspan class="ax" font-weight="400">9 pieces</tspan></text>
<bar x="0" y="290" width="346" class="gray" data-at="y2" />
<bar x="354" y="290" width="514.74" class="green" data-at="y3d" />
<bar x="876.74" y="290" width="346" class="dark" data-at="y3" />
<bar x="1230.74" y="290" width="110" class="gray" data-at="y4" />
<text x="0" y="402" font-weight="500" data-at="y4" hl="y4+0.3=yellow*">About 11.5 hours</text>
<path d="M1416 40V420" stroke="var(--text)" stroke-width="4" stroke-dasharray="12 10" fill="none" /><text x="1416" y="22" text-anchor="middle" class="sm" hl="y5">RTO: 12 hours</text>
text @y2 __@p1 1 full__ + __@p2 1 differential__ + __@p3 7 small ones__ = __@y3 9 pieces__
text @hb With the right name in the plan: __@hb2 1 hour less__
--- @z1
# No backup schedule __@ti2 keeps the promise__
[left 38]
image disaster-hot-site 1:1 w=480
[right]
text @z1 The contract allows __@z1b 3.6 hours__
big @z2 So Gobi Bed Co. needs
list plain
- @z3 __@z3b A hot site__, already running, or
- @z4 A contract that __@z4b leaves disasters out__
```

But don't stop there. A fix for one limit [ti1] can break another. [y1] On Thursday, there were three pieces to put back, and it took [y1t] 9 hours. [y2] If every copy is safe, there can be more. On the worst night, late on a Saturday, there are nine: [p1] the full backup, [p2] the differential, and [p3] seven small ones. [y3d] There's a bit more data to copy, [y3] and loading nine pieces takes 3 hours in place of 1. [y4] So it's about 11 and a half hours. [y5] The limit is 12, so it still fits, but only just. [hb] And with the right name in the plan, Gobi gets [hb2] an hour back. [pause 0.8] [z1] What about the promise to the hotels? It allows [z1b] 3.6 hours, and [ti2] no backup schedule is that fast. [z2] So Gobi needs one of two things. [z3] It can pay for [z3b] a hot site, which is already running. [z4] Or it can ask for a contract that [z4b] leaves disasters out.

## What the auditor writes down (report)

```screen
# Two findings, and __@ti1 two different kinds__
buckets h=230
- @e1 ![servers] The copies wait __@e1b in the same room__ ;; Every one ran as planned. // __@e1c The plan was wrong__
- @e3 ![diary-with-gaps] The plan had __@e3b an old name__ in it ;; There is a yearly update. // __@e3c Nobody did it__
--- @e5
# Each kind has __@ti2 its own fix__
table The finding | What it is called | What to do
- @e2 Copies in the same room | @e2 __@e2b* A design deficiency__ | @e6 __@e6b Change the control__
- @e4 An old name in the plan | @e4 __@e4b* A deviation__ | @e7 __@e7b Make sure that it gets done__
```

If you're the auditor, you write down two things, and they're [ti1] different kinds. [e1] First, the copies wait [e1b] in the same room for up to a day. Every copy ran just as it was planned. [e1c] The plan itself was wrong. [e3] Second, the recovery plan had [e3b] an old name in it. Gobi has a rule to update that plan every year, but last year, [e3c] nobody did it. [e5] So what do you call them? [e2] The first is [e2b] a design deficiency. Even when the control works as planned, it doesn't meet the limit. [e4] The second is [e4b] a deviation. The control is fine, and it didn't operate. [ti2] That matters for the fix. [e6] For the first, you [e6b] change the control. [e7] For the second, you [e7b] make sure that it gets done.

## Five questions for any bad day (recap)

```screen
# Ask these five, __@ti1 in this order__
recap
- @k1 :truck: Which copies can you reach? | @k1b __@k1c* Only the early ones__
- @k2 :history: How old is the newest one? | @k2b __@k2c* 10.5 hours__
- @k3 :timer: How long is each step? | @k3b __@k3c* 9 hours__ in all
- @k4 :file-text: What was promised? | @k4b __@k4c* 99.5%__ of 720 hours
- @k5 :calendar-clock: What is the worst moment? | @k5b __@k5c* Just before the van__
```

So for any bad day, ask five questions, [ti1] in this order. [k1] Which copies can you still reach? [k1b] Here, it was [k1c] only the early ones. [k2] How old is the newest one of those? [k2b] That's the data you lose, [k2c] 10 and a half hours. [k3] How long does each step of the recovery take? [k3b] Here, it came to [k3c] 9. [k4] What was promised, [k4b] and [k4c] over which hours? [k5] And what's the worst moment for it to happen? [k5b] For Gobi, it was [k5c] just before the van.

## Where to go next (outro)

[links] That was a hard day for Gobi, and all you needed was a clock and some adding. [next] In the next video, we'll be the auditor at a company that runs systems for its customers, and we'll test the controls that keep those systems up.
