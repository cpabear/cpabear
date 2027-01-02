---
number: 2.2
title: Full, incremental, or differential: restore Thursday morning
subtitle: Which backups you need, and in what order
bear: laptop
spoken: shine
---

## Four backups and one bad morning (hook)

```screen
# A backup is __@ti1 a copy to go back to__
[left 38]
image hard-drive 1:1 w=440
[right]
big Three types
list plain
- @k1 __@k1b Full__
- @k2 __@k2b Incremental__
- @k3 __@k3b Differential__
text @k4 The type decides what you need // __@k5 when something breaks__
--- @gone
# The database is gone, but there are __@ti2 four backups__
cards h=200
- @s ![hard-drive] Sunday night
- @m ![hard-drive] Monday night
- @t ![hard-drive] Tuesday night
- @w ![hard-drive] __@w2 Wednesday night__ ;; The newest one
--- @ask
# The newest one __@ti3=yellow is not enough__
svg h=500
<text x="0" y="96" font-weight="500" data-at="pa">One plan</text><text x="0" y="150" class="ax" data-at="pa" hl="pa2">All four, in order</text>
<g data-at="pa"><picture name="hard-drive" x="620" y="180" width="170" height="170" /></g>
<g data-at="pa"><picture name="hard-drive" x="850" y="180" width="170" height="170" /></g>
<g data-at="pa"><picture name="hard-drive" x="1080" y="180" width="170" height="170" /></g>
<g data-at="pa"><picture name="hard-drive" x="1310" y="180" width="170" height="170" /></g>
<text x="0" y="356" font-weight="500" data-at="pb">Another plan</text><text x="0" y="410" class="ax" data-at="pb" hl="pb2">Only two</text>
<g data-at="pb"><picture name="hard-drive" x="620" y="440" width="170" height="170" /></g>
<g style="filter:grayscale(1) opacity(0.3)"><picture name="hard-drive" x="850" y="440" width="170" height="170" /></g>
<g style="filter:grayscale(1) opacity(0.3)"><picture name="hard-drive" x="1080" y="440" width="170" height="170" /></g>
<g data-at="pb"><picture name="hard-drive" x="1310" y="440" width="170" height="170" /></g>
```

[ti1] A backup is a copy of your data that you can go back to. There are three types: [k1] [k1b] full, [k2] [k2b] incremental, [k3] and [k3b] differential. [k4] The type decides how long a backup takes at night, and what you need [k5] on the day that something breaks. [pause 0.8] [gone] It's Thursday morning at Polar Inc., and the accounting database is gone. But Polar has [ti2] a backup from every night this week. [s] There's one from Sunday, [m] one from Monday, [t] one from Tuesday, [w] and one from last night. So which do you restore? [w2] The newest one, right? [ask] Well, last night's backup [ti3] won't be enough. [pa] Under one plan you'd need [pa2] all four, in the right order. [pb] Under another, you'd need [pb2] only two. [title] In this video, you'll learn [kinds] the three kinds of backup, and how to work out [rinc rdiff] what to restore on any morning of the week.

## Changed since when? (kinds)

```screen
# What changed, and __@ti1 since when__?
table The backup | What it copies
- @f __@f2 Full__ | @f __@f3* Everything__
- @i __@i2 Incremental__ | @i What changed since the // __@i1* last backup of any type__
- @d __@d2 Differential__ | @d What changed since the // __@d1* last full backup__
--- @mix
# The names __@ti2 tell you how they work__
buckets h=200
- @inc ![ladder] Incremental ;; One small __@inc2 increment__ at a time
- @dif ![box] Differential ;; The whole __@dif2 difference__ // from the last full backup
```

There are three kinds, and the difference between them comes down to one question. What changed, and [ti1] since when? [f] A [f2] full backup doesn't ask. It copies [f3] everything. [i] An [i2] incremental backup copies what changed since the last backup, [i1] and any type of backup counts. [d] A [d2] differential backup copies what changed since the last full backup. [d1] Only a full one counts. [mix] If you mix up the names, [ti2] think of it like this. [inc] An incremental adds one small [inc2] increment at a time. [dif] A differential gives you the whole [dif2] difference from the last full backup.

## A week of incrementals (inc)

```screen
# Incremental: __@ti1* each night copies one day__
svg h=620
<g data-at="sun"><column x="10" y="76" width="200" height="360" class="gray" /><path d="M0 260l18.3 -20l18.3 20l18.3 -20l18.3 20l18.3 -20l18.3 20l18.3 -20l18.3 20l18.3 -20l18.3 20l18.3 -20l18.3 20" fill="none" stroke="#ffffff" stroke-width="12" stroke-linejoin="round" /><text x="110" y="54" text-anchor="middle" font-weight="500" ring="sun2">400 GB</text><text x="110" y="556" text-anchor="middle" class="sm">Sunday night</text><text x="110" y="600" text-anchor="middle" class="ax sm">Everything</text></g>
<g data-at="mon"><column x="380" y="316" width="200" height="120" class="green" /><text x="480" y="296" text-anchor="middle" font-weight="500" ring="mon2">10 GB</text><text x="480" y="556" text-anchor="middle" class="sm">Monday night</text><text x="480" y="600" text-anchor="middle" class="ax sm">Since Sunday</text></g>
<g data-at="tue"><column x="750" y="364" width="200" height="72" class="green" /><text x="850" y="344" text-anchor="middle" font-weight="500" ring="tue2">6 GB</text><text x="850" y="556" text-anchor="middle" class="sm">Tuesday night</text><text x="850" y="600" text-anchor="middle" class="ax sm" hl="tue3">Since Monday</text></g>
<g data-at="wed"><column x="1120" y="340" width="200" height="96" class="green" /><text x="1220" y="320" text-anchor="middle" font-weight="500" ring="wed2">8 GB</text><text x="1220" y="556" text-anchor="middle" class="sm">Wednesday night</text><text x="1220" y="600" text-anchor="middle" class="ax sm">Since Tuesday</text></g>
<trail y="484" stops="sun 110, mon 480, tue 850, wed 1220" />
```

Let's see what that does to Polar's week. The database holds 400 gigabytes. [sun] On Sunday night, Polar takes a full backup, so it copies [sun2] all 400. That column should be a lot taller, but I've cut it short to fit. [mon] On Monday, people change 10 gigabytes of it. So Monday night's incremental copies [mon2] 10. [tue] On Tuesday they change 6 more, in other records, and it copies [tue2] 6. It leaves Monday's changes alone, [tue3] because Monday night already has them. [wed] And on Wednesday, it copies [wed2] 8. So every night's backup is [ti1] small and quick. No other plan takes less time or less room.

## Put it back together (rinc)

```screen
# To restore, you need __@ti1 every link in the chain__
svg h=690
<g data-at="r1"><column x="10" y="266" width="200" height="130" class="gray" /><path d="M0 346l18.3 -20l18.3 20l18.3 -20l18.3 20l18.3 -20l18.3 20l18.3 -20l18.3 20l18.3 -20l18.3 20l18.3 -20l18.3 20" fill="none" stroke="#ffffff" stroke-width="12" stroke-linejoin="round" /><text x="110" y="516" text-anchor="middle" class="sm" hl="r1b">Sunday's full</text></g>
<g data-at="r2"><column x="380" y="266" width="200" height="130" class="gray" /><path d="M370 346l18.3 -20l18.3 20l18.3 -20l18.3 20l18.3 -20l18.3 20l18.3 -20l18.3 20l18.3 -20l18.3 20l18.3 -20l18.3 20" fill="none" stroke="#ffffff" stroke-width="12" stroke-linejoin="round" /><column x="380" y="166" width="200" height="100" class="green" /><text x="480" y="516" text-anchor="middle" class="sm" hl="rec1">Then Monday's</text></g>
<g data-at="r3"><column x="750" y="166" width="200" height="230" class="gray" /><path d="M740 346l18.3 -20l18.3 20l18.3 -20l18.3 20l18.3 -20l18.3 20l18.3 -20l18.3 20l18.3 -20l18.3 20l18.3 -20l18.3 20" fill="none" stroke="#ffffff" stroke-width="12" stroke-linejoin="round" /><column x="750" y="106" width="200" height="60" class="green" /><text x="850" y="516" text-anchor="middle" class="sm" hl="r3b">Then Tuesday's</text></g>
<g data-at="r4"><column x="1120" y="106" width="200" height="290" class="gray" /><path d="M1110 346l18.3 -20l18.3 20l18.3 -20l18.3 20l18.3 -20l18.3 20l18.3 -20l18.3 20l18.3 -20l18.3 20l18.3 -20l18.3 20" fill="none" stroke="#ffffff" stroke-width="12" stroke-linejoin="round" /><column x="1120" y="26" width="200" height="80" class="green" /><text x="1220" y="516" text-anchor="middle" class="sm" hl="rec2">Then Wednesday's</text></g>
<trail y="444" stops="r1 110, r2 480, r3 850, r4 1220" />
<arrow x="10" y="584" width="1330" class="green" data-at="go" text="All four, in this order" />
--- @if
# One bad link, and __@ti2=yellow the chain stops there__
svg h=580
<g><column x="10" y="266" width="200" height="130" class="gray" /><path d="M0 346l18.3 -20l18.3 20l18.3 -20l18.3 20l18.3 -20l18.3 20l18.3 -20l18.3 20l18.3 -20l18.3 20l18.3 -20l18.3 20" fill="none" stroke="#ffffff" stroke-width="12" stroke-linejoin="round" /><text x="110" y="516" text-anchor="middle" class="sm">Sunday</text></g>
<g><column x="380" y="266" width="200" height="130" class="gray" /><path d="M370 346l18.3 -20l18.3 20l18.3 -20l18.3 20l18.3 -20l18.3 20l18.3 -20l18.3 20l18.3 -20l18.3 20l18.3 -20l18.3 20" fill="none" stroke="#ffffff" stroke-width="12" stroke-linejoin="round" /><column x="380" y="166" width="200" height="100" class="green" /><text x="480" y="516" text-anchor="middle" class="sm">Monday</text></g>
<path d="M132 437l7.6 7l-7.6 7M157 437l7.6 7l-7.6 7M182 437l7.6 7l-7.6 7M207 437l7.6 7l-7.6 7M232 437l7.6 7l-7.6 7M257 437l7.6 7l-7.6 7M282 437l7.6 7l-7.6 7M307 437l7.6 7l-7.6 7M332 437l7.6 7l-7.6 7M357 437l7.6 7l-7.6 7M382 437l7.6 7l-7.6 7M407 437l7.6 7l-7.6 7M432 437l7.6 7l-7.6 7M457 437l7.6 7l-7.6 7" fill="none" stroke="var(--text)" stroke-width="2.5" /><path d="M502 437l7.6 7l-7.6 7M527 437l7.6 7l-7.6 7M552 437l7.6 7l-7.6 7M577 437l7.6 7l-7.6 7M602 437l7.6 7l-7.6 7M627 437l7.6 7l-7.6 7M652 437l7.6 7l-7.6 7M677 437l7.6 7l-7.6 7M702 437l7.6 7l-7.6 7M727 437l7.6 7l-7.6 7M752 437l7.6 7l-7.6 7M777 437l7.6 7l-7.6 7M802 437l7.6 7l-7.6 7M827 437l7.6 7l-7.6 7M872 437l7.6 7l-7.6 7M897 437l7.6 7l-7.6 7M922 437l7.6 7l-7.6 7M947 437l7.6 7l-7.6 7M972 437l7.6 7l-7.6 7M997 437l7.6 7l-7.6 7M1022 437l7.6 7l-7.6 7M1047 437l7.6 7l-7.6 7M1072 437l7.6 7l-7.6 7M1097 437l7.6 7l-7.6 7M1122 437l7.6 7l-7.6 7M1147 437l7.6 7l-7.6 7M1172 437l7.6 7l-7.6 7M1197 437l7.6 7l-7.6 7" fill="none" stroke="var(--ahead)" stroke-width="2.5" /><circle cx="110" cy="444" r="8" fill="var(--text)" /><circle cx="480" cy="444" r="8" fill="var(--text)" />
<g data-at="bad"><circle cx="850" cy="340" r="34" fill="var(--quiet)" /><path d="M837 327l26 26m0 -26l-26 26" stroke="#ffffff" stroke-width="7" stroke-linecap="round" /><text x="850" y="516" text-anchor="middle" class="sm">Tuesday</text><text x="850" y="560" text-anchor="middle" class="ax sm" hl="bad2=yellow*">Will not open</text></g>
<g data-at="nouse"><column x="1120" y="316" width="200" height="80" class="gray" /><text x="1220" y="296" text-anchor="middle" class="ax">8 GB</text><text x="1220" y="516" text-anchor="middle" class="sm">Wednesday</text><text x="1220" y="560" text-anchor="middle" class="ax sm" hl="nouse2=yellow">No use without Tuesday</text></g>
<text x="480" y="560" text-anchor="middle" class="ax sm" data-at="far" hl="far">As far as it gets</text>
```

Now it's Thursday, and you want the data as it was on Wednesday night. [r1] You start with [r1b] Sunday's full backup, because everything else sits on top of it. [r2] Then you add Monday's changes, [r3] then [r3b] Tuesday's, [r4] then Wednesday's. [go] So you need [ti1] all four, and you need them in order. If the same record changed [rec1] on Monday and again on Wednesday, [rec2] Wednesday's version has to go on last. [if] And what happens if one of them is damaged? [bad] Say that Tuesday's [bad2] won't open. [far] Then Polar gets as far as Monday night, [ti2] and it's stuck. [nouse] Wednesday's backup is perfectly fine, but it holds only Wednesday's changes. You can't put it on top of [nouse2] a day that isn't there.

## A week of differentials (diff)

```screen
# Differential: __@ti1* each night goes back to Sunday__
svg h=620
<g data-at="sun"><column x="10" y="76" width="200" height="360" class="gray" /><path d="M0 260l18.3 -20l18.3 20l18.3 -20l18.3 20l18.3 -20l18.3 20l18.3 -20l18.3 20l18.3 -20l18.3 20l18.3 -20l18.3 20" fill="none" stroke="#ffffff" stroke-width="12" stroke-linejoin="round" /><text x="110" y="54" text-anchor="middle" font-weight="500" ring="sun">400 GB</text><text x="110" y="556" text-anchor="middle" class="sm">Sunday night</text><text x="110" y="600" text-anchor="middle" class="ax sm">Everything</text></g>
<g data-at="mon"><column x="380" y="316" width="200" height="120" class="green" /><text x="480" y="296" text-anchor="middle" font-weight="500" ring="mon2">10 GB</text><text x="480" y="556" text-anchor="middle" class="sm">Monday night</text><text x="480" y="600" text-anchor="middle" class="ax sm">Since Sunday</text></g>
<g data-at="tue"><column x="750" y="316" width="200" height="120" class="gray" /><column x="750" y="244" width="200" height="72" class="green" /><text x="850" y="224" text-anchor="middle" font-weight="500" ring="tue16">16 GB</text><text x="850" y="556" text-anchor="middle" class="sm">Tuesday night</text><text x="850" y="600" text-anchor="middle" class="ax sm" hl="ti1">Since Sunday</text></g>
<g data-at="wed"><text x="1220" y="556" text-anchor="middle" class="sm">Wednesday night</text><text x="1220" y="600" text-anchor="middle" class="ax sm">Since Sunday</text></g>
<g data-at="tue10!" data-fx="fade"><text x="964" y="388" class="ax" hl="tue10+0.4">10 again</text></g>
<g data-at="tue6!" data-fx="fade"><text x="964" y="292" class="ax" hl="tue6+0.4">6 new</text></g>
<g data-at="w10!" data-fx="fade"><column x="1120" y="316" width="200" height="120" class="gray" /><text x="1334" y="388" class="ax">10 again</text></g>
<g data-at="w6!" data-fx="fade"><column x="1120" y="244" width="200" height="72" class="gray" /><text x="1334" y="292" class="ax">6 again</text></g>
<g data-at="w8!" data-fx="fade"><column x="1120" y="148" width="200" height="96" class="green" /><text x="1334" y="208" class="ax">8 new</text></g>
<g data-at="w24!" data-fx="fade"><text x="1220" y="128" text-anchor="middle" font-weight="500" ring="w24+0.3">24 GB</text></g>
<text x="330" y="52" font-weight="500" data-at="grow!" data-fx="fade" hl="grow+0.4=yellow">It grows until the next full backup</text>
<trail y="484" stops="sun 110, mon 480, tue 850, wed 1220" />
```

Now give Polar the same week, with differentials. [sun] Sunday's still a full backup, [mon] and Monday night copies [mon2] 10, the same as before. [tue] But look at Tuesday. A differential goes [ti1] all the way back to Sunday. So it copies [tue10] Monday's 10 again, along with [tue6] Tuesday's 6, and that makes [tue16] 16. [wed] So how much does it copy on Wednesday? [pause 1.5] It copies [w10] 10, [w6] and 6, [w8] and 8, [w24] so 24. By now, Monday's changes have been copied three times. And it'll [grow] keep growing every night, until the next full backup.

## Two steps on Thursday (rdiff)

```screen
# To restore, you need __@ti1* the full one and the latest one__
svg h=690
<g data-at="r1"><column x="10" y="266" width="200" height="130" class="gray" /><path d="M0 346l18.3 -20l18.3 20l18.3 -20l18.3 20l18.3 -20l18.3 20l18.3 -20l18.3 20l18.3 -20l18.3 20l18.3 -20l18.3 20" fill="none" stroke="#ffffff" stroke-width="12" stroke-linejoin="round" /><text x="110" y="516" text-anchor="middle" class="sm" hl="r1b">Sunday's full</text></g>
<g data-at="r4"><column x="1120" y="266" width="200" height="130" class="gray" /><path d="M1110 346l18.3 -20l18.3 20l18.3 -20l18.3 20l18.3 -20l18.3 20l18.3 -20l18.3 20l18.3 -20l18.3 20l18.3 -20l18.3 20" fill="none" stroke="#ffffff" stroke-width="12" stroke-linejoin="round" /><column x="1120" y="26" width="200" height="240" class="green" /><text x="1220" y="516" text-anchor="middle" class="sm" hl="r4b">Then Wednesday's</text></g>
<g data-at="skip"><text x="480" y="516" text-anchor="middle" class="ax sm">Not needed</text><text x="850" y="516" text-anchor="middle" class="ax sm">Not needed</text></g>
<trail y="444" stops="r1 110, r4 1220" />
<arrow x="10" y="584" width="1330" class="green" data-at="go" text="Two, and done" />
```

So what does Polar get for all that copying? It gets an easy Thursday. [r1] You restore [r1b] Sunday's full backup. [r4] Then you go straight to [r4b] Wednesday's, because it holds everything that changed since Sunday. [skip] You don't need Monday's or Tuesday's at all. If one of those won't open, it doesn't matter. [go] That's [ti1] two backups in place of four.

## What each plan costs (trade)

```screen
# Copied __@ti1 from Monday to Wednesday__
stack max=1200 A full backup every night
- @n gray 1200 __@nn 1,200 GB__
stack max=1200 Incremental
- @n2 green 24 __@n2b 24 GB__
stack max=1200 Differential
- @n3 dark 50 __@n3b 50 GB__
--- @t
# You pay at night, or you pay __@ti3 in the morning__
table  | Full every night | Incremental | Differential
- @t Backups to restore | @t1 __@t1b 1__ | @t2 __@t2b 4__ | @t3 __@t3b 2__
- @k Time to back up | @k0 __@k0b=yellow Longest__ | @k2 __@k2b Shortest__ | @k3 __@k3b In between__
- @v Time to restore | @v0 __@v0b Fastest__ | @v2 __@v2b=yellow Slowest__ | @v3 __@v3b In between__
```

So which plan is best? That depends on when you'd rather pay. [n] Polar could take a full backup every single night. [ti1] From Monday to Wednesday, that's [nn] 1,200 gigabytes. [n2] The incremental plan copies [n2b] 24, [n3] and the differential plan copies [n3b] 50. [t] Now look at [ti3] Thursday morning. [t1] With a full backup every night, you'd restore [t1b] only last night's. [t2] Incremental takes [t2b] four, [t3] and differential takes [t3b] two. [k] So a full backup takes [k0] [k0b] the longest to make, [v] and it's [v0] [v0b] the fastest to restore. [k2] An incremental is the other way around. It's [k2b] the fastest to make, [v2] and [v2b] the slowest to restore. [k3] And a differential is [k3b] in between [v3] [v3b] on both.

## Back before the limit (clock)

```screen
# Polar Inc. can wait __@ti1* for 6 hours__
[left 38]
image clock 1:1 w=400
[right]
big __@rto Recovery time objective__ (RTO)
text @rto The longest time that a restore may take
list plain
- @half __@half2 Half an hour__ to load each backup
- @spd __@spd2 100 GB an hour__ to copy the data back
--- @h1
# Only the incrementals __@ti2=yellow come back too late__
svg h=560
<text x="0" y="116" font-weight="500" data-at="h1" hl="h1">Full</text>
<bar x="300" y="70" width="82" class="dark" data-at="l1" />
<bar x="392" y="70" width="740" class="green" data-at="c1" />
<text x="300" y="182" class="ax sm" data-at="l1" hl="l1">Load 1</text>
<text x="492" y="182" class="ax sm" data-at="c1" hl="c1">Copy 400 GB</text>
<text x="1112" y="182" text-anchor="end" font-weight="500" data-at="t1" hl="t1+0.3">4.5 hours</text>
<text x="0" y="306" font-weight="500" data-at="h2" hl="h2">Differential</text>
<bar x="300" y="260" width="175" class="dark" data-at="l2" />
<bar x="485" y="260" width="784" class="green" data-at="c2" />
<text x="300" y="372" class="ax sm" data-at="l2" hl="l2">Load 2</text>
<text x="485" y="372" class="ax sm" data-at="c2" hl="c2">Copy 424 GB</text>
<text x="1112" y="372" text-anchor="end" font-weight="500" data-at="t2" hl="t2+0.3">5.2 hours</text>
<text x="0" y="496" font-weight="500" data-at="h3" hl="h3">Incremental</text>
<bar x="300" y="450" width="360" class="dark" data-at="l3" />
<bar x="670" y="450" width="784" class="green" data-at="h3" />
<text x="300" y="562" class="ax sm" data-at="l3" hl="l3">Load 4</text>
<text x="670" y="562" class="ax sm" data-at="h3" hl="h3+0.6">Copy 424 GB</text>
<text x="1112" y="562" text-anchor="end" font-weight="500" data-at="t3" hl="t3+0.3=yellow*">6.2 hours</text>
<path d="M1410 46V520" stroke="var(--text)" stroke-width="4" stroke-dasharray="12 10" fill="none" /><text x="1410" y="26" text-anchor="middle" class="sm">RTO: 6 hours</text>
--- @two
# One choice for __@ti3 each limit__
table What you choose | What it changes
- @tp __@tp1 The type__ of backup | @tp2 How long the restore takes: the __@tp3* RTO__
- @oft __@oft1 How often__ you back up | @oft2 How much you can lose: the __@oft3* RPO__
--- @fit
# So __@ti4 which one fits__?
table What matters most | The type to choose
- @x1 __@x1b Short nights__, and little room | @x1c __@x1d* Incremental__
- @x2 __@x2b The fastest way back__ | @x2c __@x2d* Full, every night__
- @x3 __@x3b A bit of both__ | @x3c __@x3d* Differential__
```

Let's put some hours on that. Say that Polar can be without the database [ti1] for 6 hours. That's its [rto] recovery time objective, or {RTO|R T O}. Each backup takes [half] [half2] half an hour to find and load. And then the data copies back at [spd] [spd2] 100 gigabytes an hour. [h1] With a full backup every night, there's [l1] one to load, and [c1] 400 gigabytes to copy. That's [t1] 4 and a half hours. [h2] With differentials, there are [l2] two to load, and [c2] 424 gigabytes to copy. So it's [t2] a little over 5 hours. [h3] With incrementals, it's the same 424 gigabytes, but there are [l3] four to load. That takes [t3] more than 6 hours, [ti2] so Polar misses its limit. [pause 0.8] [two] So you have one choice for [ti3] each limit. [tp] [tp1] The type of backup changes how long the restore takes, [tp2] and that's [tp3] the {RTO|R T O}. [oft] [oft1] How often you back up changes how much you can lose, [oft2] and that's the recovery point objective, [oft3] the {RPO|R P O}. [pause 0.8] [fit] So which one [ti4] fits? Ask what matters most. [x1] If [x1b] the nights are short, and there isn't much room for copies, [x1c] [x1d] incremental fits. [x2] If you need [x2b] the fastest way back, [x2c] take [x2d] a full backup every night, and pay for it. [x3] And if you want [x3b] a bit of both, [x3c] [x3d] differential is the one in the middle.

## Now Saturday (try)

```screen
# The database __@ti1 fails on Saturday morning__
svg h=560
<text x="0" y="90" font-weight="500" data-at="b">Incremental</text>
<text x="0" y="146" data-at="c1" hl="c1+0.3*">Restore 6</text>
<g data-at="a"><picture name="hard-drive" x="520" y="130" width="130" height="120" /><text x="520" y="178" text-anchor="middle" class="sm">Sun</text></g>
<g data-at="d1"><picture name="hard-drive" x="705" y="130" width="130" height="120" /><text x="705" y="178" text-anchor="middle" class="sm">Mon</text></g>
<g data-at="d2"><picture name="hard-drive" x="890" y="130" width="130" height="120" /><text x="890" y="178" text-anchor="middle" class="sm">Tue</text></g>
<g data-at="d3"><picture name="hard-drive" x="1075" y="130" width="130" height="120" /><text x="1075" y="178" text-anchor="middle" class="sm">Wed</text></g>
<g data-at="d4"><picture name="hard-drive" x="1260" y="130" width="130" height="120" /><text x="1260" y="178" text-anchor="middle" class="sm">Thu</text></g>
<g data-at="d5"><picture name="hard-drive" x="1445" y="130" width="130" height="120" /><text x="1445" y="178" text-anchor="middle" class="sm">Fri</text></g>
<text x="0" y="390" font-weight="500" data-at="b2">Differential</text>
<text x="0" y="446" data-at="c2" hl="c2+0.3*">Restore 2</text>
<g data-at="a"><picture name="hard-drive" x="520" y="430" width="130" height="120" /><text x="520" y="478" text-anchor="middle" class="sm">Sun</text></g>
<g style="filter:grayscale(1) opacity(0.3)"><picture name="hard-drive" x="705" y="430" width="130" height="120" /></g><text x="705" y="478" text-anchor="middle" class="sm ax">Mon</text>
<g style="filter:grayscale(1) opacity(0.3)"><picture name="hard-drive" x="890" y="430" width="130" height="120" /></g><text x="890" y="478" text-anchor="middle" class="sm ax">Tue</text>
<g style="filter:grayscale(1) opacity(0.3)"><picture name="hard-drive" x="1075" y="430" width="130" height="120" /></g><text x="1075" y="478" text-anchor="middle" class="sm ax">Wed</text>
<g style="filter:grayscale(1) opacity(0.3)"><picture name="hard-drive" x="1260" y="430" width="130" height="120" /></g><text x="1260" y="478" text-anchor="middle" class="sm ax">Thu</text>
<g data-at="b2"><picture name="hard-drive" x="1445" y="430" width="130" height="120" /><text x="1445" y="478" text-anchor="middle" class="sm">Fri</text></g>
<text x="520" y="222" text-anchor="middle" class="ax sm" hl="fu">Full</text><text x="705" y="222" class="ax sm" hl="sm">A smaller one each night</text>
--- @tu
# Incremental: __@ev* one more every day__
table The morning it fails | Incremental | Differential
- @tu __@tu1 Tuesday__ | @tu __@tu2 2__ | @tu __@tu2 2__
- @ev Wednesday | @ev 3 | @ev 2
- @ev+0.7 Thursday | @ev+0.7 4 | @ev+0.7 2
- @ev+1.4 Friday | @ev+1.4 5 | @ev+1.4 2
- @ev+2.1 Saturday | @ev+2.1 __@ev6 6__ | @ev+2.1 2
--- @mid
# What if there is __@ti3 a full backup on Wednesday__?
svg h=560
<text x="0" y="90" font-weight="500" data-at="mi">Incremental</text>
<text x="0" y="146" data-at="m3" hl="m3+0.3*">Restore 3</text>
<g style="filter:grayscale(1) opacity(0.3)"><picture name="hard-drive" x="520" y="130" width="130" height="120" /></g><text x="520" y="178" text-anchor="middle" class="sm ax">Sun</text>
<g style="filter:grayscale(1) opacity(0.3)"><picture name="hard-drive" x="705" y="130" width="130" height="120" /></g><text x="705" y="178" text-anchor="middle" class="sm ax">Mon</text>
<g style="filter:grayscale(1) opacity(0.3)"><picture name="hard-drive" x="890" y="130" width="130" height="120" /></g><text x="890" y="178" text-anchor="middle" class="sm ax">Tue</text>
<g data-at="fw"><picture name="hard-drive" x="1075" y="130" width="130" height="120" /><text x="1075" y="178" text-anchor="middle" class="sm">Wed</text></g>
<g data-at="mth"><picture name="hard-drive" x="1260" y="130" width="130" height="120" /><text x="1260" y="178" text-anchor="middle" class="sm">Thu</text></g>
<g data-at="mfr"><picture name="hard-drive" x="1445" y="130" width="130" height="120" /><text x="1445" y="178" text-anchor="middle" class="sm">Fri</text></g>
<text x="0" y="390" font-weight="500" data-at="md">Differential</text>
<text x="0" y="446" data-at="m2" hl="m2+0.3*">Restore 2</text>
<g style="filter:grayscale(1) opacity(0.3)"><picture name="hard-drive" x="520" y="430" width="130" height="120" /></g><text x="520" y="478" text-anchor="middle" class="sm ax">Sun</text>
<g style="filter:grayscale(1) opacity(0.3)"><picture name="hard-drive" x="705" y="430" width="130" height="120" /></g><text x="705" y="478" text-anchor="middle" class="sm ax">Mon</text>
<g style="filter:grayscale(1) opacity(0.3)"><picture name="hard-drive" x="890" y="430" width="130" height="120" /></g><text x="890" y="478" text-anchor="middle" class="sm ax">Tue</text>
<g data-at="fw"><picture name="hard-drive" x="1075" y="430" width="130" height="120" /><text x="1075" y="478" text-anchor="middle" class="sm">Wed</text></g>
<g style="filter:grayscale(1) opacity(0.3)"><picture name="hard-drive" x="1260" y="430" width="130" height="120" /></g><text x="1260" y="478" text-anchor="middle" class="sm ax">Thu</text>
<g data-at="mdf"><picture name="hard-drive" x="1445" y="430" width="130" height="120" /><text x="1445" y="478" text-anchor="middle" class="sm">Fri</text></g>
<text x="1075" y="222" text-anchor="middle" class="ax sm" hl="fw">Full</text><text x="705" y="222" text-anchor="middle" class="ax sm" data-at="old" hl="old">No longer needed</text>
```

Now change the day. Polar has the same plan, with [fu] a full backup on Sunday night, and [sm] a smaller one every other night. But this time, the database [ti1] fails on Saturday morning. How many backups does it need? [pause 1.5] Both of them start in the same place, [a] with Sunday's full backup. [b] With incrementals, you add [d1] Monday, [d2] Tuesday, [d3] Wednesday, [d4] Thursday, and [d5] Friday. [c1] That's six. [b2] With differentials, you add only Friday's, [c2] so it's two. It never takes more than two. [tu] And what if it failed [tu1] on Tuesday morning? Then it's [tu2] two either way, because only one small backup exists. [ev] Every day after that, the incremental plan needs [ev6] one more. [pause 0.8] [mid] Here's one more change. Say that Polar takes [ti3] [fw] a full backup on Wednesday night, too. Then Saturday's restore starts there, [old] and nothing before it matters anymore. [mi] With incrementals, you add [mth] Thursday and [mfr] Friday, [m3] so that's three. [md] With differentials, you add only [mdf] Friday's, [m2] and it's two. So always start from the last full backup, whatever day it was.

## What no plan can fix (limits)

```screen
# The type does not decide __@ti1* how much you lose__
timeline 0..10 pad=190
- @tl 0 __@tl2 Wednesday night__ ;; The last backup
- @fail 10 __@fail2 Thursday, 10 a.m.__ ;; The database fails
- @gap span green 0..10 Lost, whichever plan it is
text @more Too much to lose? // __@often2* Back up more often__
--- @aud
# Ask three questions about __@ti2 any backup__
[left 38]
image it-auditor-at-rack 1:1 w=480
[right]
list numbers
- @a1 Does it run __@a1b often enough__? // The limit is the recovery point objective
- @a2 Is there a copy __@a2b somewhere else__?
- @a3 Has anyone __@a3b* restored one__?
--- @two
# And two more __@ti3 that people forget__
cards h=230
- @a4 ![padlock] Are the backups __@a4b encrypted__? ;; They hold __@a4c the same private data__
- @a5 ![checklist] Is the restore __@a5b written down__? ;; The one who knows __@a5c may be away__
```

There's one problem that none of these plans can fix. [tl] Polar's last backup ran on [tl2] Wednesday night. [fail] Suppose that the database failed at [fail2] 10 o'clock on Thursday morning. [gap] Everything that people entered in between is gone, [ti1] and it doesn't matter which plan Polar picked. If that's [more] more than Polar can afford to lose, it doesn't need a different type of backup. It needs to [often2] back up more often. [aud] So if you're the one checking this, [ti2] don't stop at the type. [a1] Ask how much work the company can afford to lose. That's its recovery point objective, and the backups have to run [a1b] at least that often. [a2] Ask where the copies are, since a backup in the same building [a2b] burns down with the building. [a3] And ask when somebody last [a3b] restored one. A log can tell you that the backup ran. Only a test restore tells you that it works. [pause 0.8] [two] There are two more questions [ti3] that people forget. [a4] Are the backups [a4b] encrypted? They hold [a4c] the same private data as the database, so they need the same protection. [a5] And is the restore [a5b] written down, step by step? If only one person knows how to do it, that person [a5c] may be away on the bad day.

## Before the next bad morning (recap)

```screen
# Find __@ti1 the last full backup__, then ask what comes after
recap
- @r1 :database: Full | @r1b __@r1c* Restore it alone__
- @r2 :link: Incremental | @r2b The last full, then __@r2c* every one since__, in order
- @r3 :layers: Differential | @r3b The last full, then __@r3c* only the latest__
- @r4 :clock-alert: Work since the last backup | @r4b __@r4c=yellow* Lost__, with any type
```

So whenever you get one of these, find [ti1] the last full backup first. [r1] If that's the newest one, [r1b] [r1c] you're done. [r2] If the rest are incremental, [r2b] you add [r2c] every one since then, in order. [r3] If they're differential, [r3b] you add [r3c] only the latest one. [r4] And whatever happened after the last backup, [r4b] [r4c] you'll have to enter again.

## Where to go next (outro)

[links] So when you see a backup question, look for one word. If it's incremental, you need the whole chain. If it's differential, you need the full one and the latest one. [next] In the next video, we'll look at a copy that's up to date every second, and why it still isn't a backup. [date] See you there.
