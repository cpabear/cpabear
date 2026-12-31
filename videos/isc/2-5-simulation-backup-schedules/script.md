---
number: 2.5
title: Simulation: // three backup schedules // against the RPO and RTO
subtitle: Tansyfield Fresh, an online grocer
bear: coffee
strip: Saturday night | Any night | Ransomware
links: This simulation, more like it, and the chapter
---

## One a day, or twelve (hook)

```screen
# Twelve backups a day instead of one
svg h=420
<g data-at="now" data-fx="fade"><text x="0" y="76" font-weight="500">Today</text><circle cx="288" cy="64" r="16" fill="var(--text)" /></g>
<g data-at="new" data-fx="fade"><text x="0" y="206" font-weight="500">Proposed</text><circle cx="288" cy="194" r="16" fill="var(--text)" /><circle cx="404" cy="194" r="16" fill="var(--text)" /><circle cx="520" cy="194" r="16" fill="var(--text)" /><circle cx="636" cy="194" r="16" fill="var(--text)" /><circle cx="752" cy="194" r="16" fill="var(--text)" /><circle cx="868" cy="194" r="16" fill="var(--text)" /><circle cx="984" cy="194" r="16" fill="var(--text)" /><circle cx="1100" cy="194" r="16" fill="var(--text)" /><circle cx="1216" cy="194" r="16" fill="var(--text)" /><circle cx="1332" cy="194" r="16" fill="var(--text)" /><circle cx="1448" cy="194" r="16" fill="var(--text)" /><circle cx="1564" cy="194" r="16" fill="var(--text)" /></g>
<path d="M230 310H1622" fill="none" stroke="var(--text)" stroke-width="4" /><path d="M288 298V322" stroke="var(--text)" stroke-width="4" /><text x="288" y="368" text-anchor="middle" class="ax">1 a.m.</text><path d="M636 298V322" stroke="var(--text)" stroke-width="4" /><text x="636" y="368" text-anchor="middle" class="ax">7 a.m.</text><path d="M984 298V322" stroke="var(--text)" stroke-width="4" /><text x="984" y="368" text-anchor="middle" class="ax">1 p.m.</text><path d="M1332 298V322" stroke="var(--text)" stroke-width="4" /><text x="1332" y="368" text-anchor="middle" class="ax">7 p.m.</text>
```

Tansyfield Fresh sells groceries online, day and night, and every order goes into one database, called OrderHub. [now] Today, it gets one backup a day. [new] The {IT|I T} manager wants twelve. That has to be better, right? The audit committee isn't sure, so it's asked you. You're the {IT|I T} auditor, and there's a third schedule on the table, too. [title] Let's work the whole simulation. We'll lose the database on a Saturday night, see which schedule is safe on any night, and then let ransomware into the server room.

## What is on the screen (view)

```screen
# Open an exhibit, and keep it beside the task
[left 68]
shot exam-view.png
- @exh (until@open) box 38,400,1912,208 ;; 1
- @open (until@cells) box 2010,230,936,1400 ;; 1
- @cells box 138,1112,1694,392 ;; 2
[right]
list numbers
- @exh Exhibits ;; Three, and you need all of them
- @cells Part 1 ;; Six numbers to type in
[full]
small Practice exam view. Not affiliated with or endorsed by the AICPA, NASBA, or Prometric.
```

Here it is in our practice exam view, and the link's below the video. [exh] There are three exhibits. [open] Click one, and it opens beside the task, so you can read and type at the same time. [cells] Part 1 wants six numbers, three for today's schedule and three for the proposed one. Parts 2 and 3 are below that, and you pick those answers from lists.

## What each exhibit is for (plan)

```screen
# What it can accept, what it has, and how fast it reads
[left 68]
table Exhibit | <What to take from it
- @x1 Recovery Objectives | <RPO 2 hours, RTO 6 hours
- @x2 Backup Schedules | <Which backups there are when it fails
- @x3 Restore Test Results | <4 GB a minute, and 10 minutes a set
note @min In minutes: 120 to lose, 360 to restore ;; @cl Every night at 2 a.m., copies go to the cloud
[right]
image cloud-shared-layers 1:1 w=370
```

[x1] The first exhibit has the objectives. There are three systems in it, and you only want OrderHub: two hours for the {RPO|R P O}, and six for the {RTO|R T O}. [min] The answers are in minutes, so make that 120, and 360. [x2] The second one has the schedules. [cl] Read the paragraph under the table as well, because it says that the backups are copied to the cloud once a night. You'll want that in part 3. [x3] The third is a restore test, and that's where the speeds are.

## Your turn first (try)

```screen
# Try it before we work it
[left 58]
list numbers
- @go Open the simulation linked below the video
- @time Give yourself about 18 minutes
- @no Finish all three parts before you open **Show Correct Answer**
[right]
countdown Come back when you're done
image data-center 1:1 w=280
```

Now try it yourself. [go] Open it from the link below. [time] Give it about 18 minutes, [no] and finish all three parts before you look at the answers. [stop] Stop the video here, and come back when you're done. [pause 8]

## How many pieces (sets)

```screen
strip 1
# Each piece is as wide as the data in it
svg h=500
<g data-at="now" data-fx="fade"><text x="0" y="30" font-weight="500">Today</text></g>
<rect data-at="now" data-fx="fade" x="0.0" y="50" width="930.0" height="96" fill="var(--ahead)" />
<rect data-at="inc+0.00" data-fx="fade" x="940.0" y="50" width="74.4" height="96" fill="var(--ahead)" />
<rect data-at="inc+0.25" data-fx="fade" x="1024.4" y="50" width="74.4" height="96" fill="var(--ahead)" />
<rect data-at="inc+0.50" data-fx="fade" x="1108.8" y="50" width="74.4" height="96" fill="var(--ahead)" />
<rect data-at="inc+0.75" data-fx="fade" x="1193.2" y="50" width="74.4" height="96" fill="var(--ahead)" />
<rect data-at="inc+1.00" data-fx="fade" x="1277.6" y="50" width="74.4" height="96" fill="var(--ahead)" />
<rect data-at="inc+1.25" data-fx="fade" x="1362.0" y="50" width="74.4" height="96" fill="var(--ahead)" />
<g data-at="now" data-fx="fade"><text x="0" y="192" class="ax">Sunday's full backup</text></g><g data-at="inc" data-fx="fade"><text x="940" y="192" class="ax">6 incrementals</text></g>
<g data-at="seven" data-hide="1" data-fx="fade"><text x="1680" y="30" text-anchor="end" font-weight="500">7 sets</text></g>
<g data-at="new" data-fx="fade"><text x="0" y="290" font-weight="500">Proposed</text></g>
<rect data-at="new" data-fx="fade" x="0.0" y="310" width="930.0" height="96" fill="var(--ahead)" />
<rect data-at="dif" data-fx="fade" x="940.0" y="310" width="446.4" height="96" fill="var(--ahead)" />
<rect data-at="el+0.00" data-fx="fade" x="1396.4" y="310" width="6.2" height="96" fill="var(--ahead)" />
<rect data-at="el+0.15" data-fx="fade" x="1412.6" y="310" width="6.2" height="96" fill="var(--ahead)" />
<rect data-at="el+0.30" data-fx="fade" x="1428.8" y="310" width="6.2" height="96" fill="var(--ahead)" />
<rect data-at="el+0.45" data-fx="fade" x="1445.0" y="310" width="6.2" height="96" fill="var(--ahead)" />
<rect data-at="el+0.60" data-fx="fade" x="1461.2" y="310" width="6.2" height="96" fill="var(--ahead)" />
<rect data-at="el+0.75" data-fx="fade" x="1477.4" y="310" width="6.2" height="96" fill="var(--ahead)" />
<rect data-at="el+0.90" data-fx="fade" x="1493.6" y="310" width="6.2" height="96" fill="var(--ahead)" />
<rect data-at="el+1.05" data-fx="fade" x="1509.8" y="310" width="6.2" height="96" fill="var(--ahead)" />
<rect data-at="el+1.20" data-fx="fade" x="1526.0" y="310" width="6.2" height="96" fill="var(--ahead)" />
<rect data-at="el+1.35" data-fx="fade" x="1542.2" y="310" width="6.2" height="96" fill="var(--ahead)" />
<rect data-at="el+1.50" data-fx="fade" x="1558.4" y="310" width="6.2" height="96" fill="var(--ahead)" />
<g data-at="new" data-fx="fade"><text x="0" y="452" class="ax">Sunday's full backup</text></g><g data-at="dif" data-fx="fade"><text x="940" y="452" class="ax">Saturday's differential</text></g><g data-at="el" data-fx="fade"><text x="1396" y="452" class="ax">11 incrementals</text></g>
<g data-at="thir" data-hide="1" data-fx="fade"><text x="1680" y="290" text-anchor="end" font-weight="500">13 sets</text></g>
```

Good, you're back. It's 11:50 on a Saturday night, and OrderHub's gone. How many backup sets do you need? [now] Today, there's a full backup on Sunday, [inc] and an incremental on each of the other six days. An incremental only has what changed since the backup before it, so you need every one. [seven] That's seven. [new] The proposed schedule starts from the same full backup. [dif] Then there's Saturday's differential, and that has everything since Sunday, all in one piece. [el] After that, there's an incremental every two hours, from 3 in the morning until 11 at night, and that's 11 of them. [thir] So it's 13.

## How much is lost (lost)

```screen
strip 1
# The last backup decides how much is lost
timeline 0..24 pad=130
- @a0 1 1 a.m. ;; Today's last backup
- @b0 23 11 p.m. ;; Proposed
- @a span gray 1..23.83 1,370 minutes lost
- @b span green row=2 23..23.83
note @a2 22 hours and 50 minutes: 22 × 60 + 50 = **1,370** ;; @b2 From 11:00 to 11:50: 50 minutes
```

Now, how many minutes of orders are gone? Go back from 11:50 to the last backup. [a0] Today, that ran at 1 in the morning. [a] So you've lost 22 hours and 50 minutes. [a2] Turn that into minutes, and it's 1,370. [b0] With the proposed schedule, the last one ran at 11, [b] [b2] so it's only 50 minutes. For the data, it isn't even close.

## How long it takes (time)

```screen
strip 1
# The data to read is almost the same
[left 70]
table Gigabytes | Today | Proposed
- @f1 Sunday's full backup | 600 | 600
- @f2 Six days of changes, 48 a day | 288 | 288
- @f3 11 incrementals, 4 each | - | @f3b 44
- @f4 (total) Data to read | 888 | @f4b 932
[right]
image disaster-hot-site 1:1 w=350
--- @r1
strip done 1 @tot 322 and 393 minutes
# More pieces take more time to put back
[left 70]
table Minutes | Today | Proposed
- @r1 Read the data, at 4 GB a minute | @r1a 222 | @r1b 233
- @r2 Add each set, at 10 minutes | @r2a 70 | @r2b 130
- @r3 Check it at the end | 30 | 30
- @tot (total) Minutes to restore | 322 | @totb 393
[right]
image servers 1:1 w=350
```

The last row is the time to put it all back, and the restore test gives you three pieces for that. Start with the data. [f1] The full backup is 600 gigabytes. [f2] OrderHub changes by 2 an hour, so that's 48 a day, and 288 for the six days, whether it's in six incrementals or in one differential. [f3] The proposed schedule also has 11 small ones, [f3b] with 4 gigabytes in each. [f4] So today, you'd read 888 gigabytes, [f4b] and with the proposed schedule, 932. [r1] At 4 a minute, [r1a] that's 222 minutes, [r1b] or 233. Almost the same. [r2] But every set takes another 10 minutes to load. [r2a] Seven sets take 70. [r2b] Thirteen take 130. [r3] Then there's a half-hour check, [tot] and today's schedule takes 322 minutes, [totb] while the new one takes 393. So the schedule with more backups is the slower one to restore.

## The worst night, not this one (any)

```screen
strip 2
# On the worst night, each of these misses one objective
[left 46]
stack max=400 Today
- @s1 gray 322 322 minutes to restore
- (mark) @rto 360 RTO
stack max=400 Proposed
- @s2 gray 393 393 minutes to restore
- (mark) @rto 360 RTO
[right]
table  | <Most lost | <Meets
- @m1 Today | <24 hours | <@m1b RTO only
- @m2 Proposed | <2 hours | <@m2b RPO only
```

Part 2 asks a different question. Which objectives does each schedule meet, whenever the failure comes? So don't use the 50 minutes. That was one night. Think of the worst one. [m1] Today, if it fails just before 1 in the morning, almost 24 hours are gone, and the limit's two. [rto] What about the time? The limit is 360 minutes. [s1] The end of the week is the slowest it gets, with 322, so that's inside. [m1b] It meets the {RTO|R T O} only. [m2] Now the proposed one. There's always a backup from the last two hours, so the data's fine. [s2] But late on Saturday, it takes 393 minutes, and that's over. [m2b] So it meets the {RPO|R P O} only. The {IT|I T} manager fixed one problem, and made another.

## The third schedule (revised)

```screen
strip done 2 @both The revised one meets both
# The revised schedule never needs more than 4 sets
svg h=330
<g data-at="d4" data-fx="fade"><text x="0" y="102">Saturday</text><circle cx="288" cy="90" r="26" fill="var(--ahead)" /><circle cx="636" cy="90" r="26" fill="var(--ahead)" /><circle cx="984" cy="90" r="26" fill="var(--ahead)" /><circle cx="1332" cy="90" r="26" fill="var(--ahead)" /></g>
<g data-at="i8" data-fx="fade"><circle cx="404" cy="90" r="12" fill="var(--ahead)" /><circle cx="520" cy="90" r="12" fill="var(--ahead)" /><circle cx="752" cy="90" r="12" fill="var(--ahead)" /><circle cx="868" cy="90" r="12" fill="var(--ahead)" /><circle cx="1100" cy="90" r="12" fill="var(--ahead)" /><circle cx="1216" cy="90" r="12" fill="var(--ahead)" /><circle cx="1448" cy="90" r="12" fill="var(--ahead)" /><circle cx="1564" cy="90" r="12" fill="var(--ahead)" /></g>
<g data-at="need" data-hide="1" data-fx="fade"><circle cx="1332" cy="90" r="26" fill="var(--green)" /><circle cx="1448" cy="90" r="12" fill="var(--green)" /><circle cx="1564" cy="90" r="12" fill="var(--green)" /></g>
<path d="M230 190H1622" fill="none" stroke="var(--text)" stroke-width="4" /><path d="M288 178V202" stroke="var(--text)" stroke-width="4" /><text x="288" y="248" text-anchor="middle" class="ax">1 a.m.</text><path d="M636 178V202" stroke="var(--text)" stroke-width="4" /><text x="636" y="248" text-anchor="middle" class="ax">7 a.m.</text><path d="M984 178V202" stroke="var(--text)" stroke-width="4" /><text x="984" y="248" text-anchor="middle" class="ax">1 p.m.</text><path d="M1332 178V202" stroke="var(--text)" stroke-width="4" /><text x="1332" y="248" text-anchor="middle" class="ax">7 p.m.</text>
<g data-at="d4" data-fx="fade"><circle cx="252" cy="306" r="20" fill="var(--ahead)" /><text x="290" y="319" class="ax">Differential</text></g><g data-at="i8" data-fx="fade"><circle cx="612" cy="306" r="12" fill="var(--ahead)" /><text x="640" y="319" class="ax">Incremental</text></g><g data-at="need" data-hide="1" data-fx="fade"><circle cx="982" cy="306" r="20" fill="var(--green)" /><text x="1020" y="319" class="ax">Needed at 11:50 p.m.</text></g>
eq @e1 932 ÷ 4 | @e2 + 40 | @e3 + 30 | @e4 = **303 minutes**
text @tw 12 backups a day, the same as the proposed one
```

That leaves the security manager's revision. [d4] It has four differentials a day, [i8] with incrementals between them. There's still a backup every two hours, so the {RPO|R P O}'s fine. And when it fails, what do you need? [need] Sunday's full backup, the last differential, and at most two incrementals after that. Four sets, and never more. [e1] The amount of data's the same as before, 932, so that's 233 minutes. [e2] But now it's four sets, for 40 minutes, [e3] and the check. [e4] That's 303, [both] and it's the only schedule that meets both. [tw] Notice that it doesn't have more backups than the proposed one. It's 12 a day either way. It just has fewer pieces to put together.

## What the attack leaves you (attack)

```screen
strip 3
# Which backups were somewhere else by then?
timeline 0..18 pad=130
- @t1 1 ^ 1 a.m. ;; Differential
- @t2 2 2 a.m. ;; Cloud copy
- @t3 span gray 3..15 On the appliance only
- @t4 16.5 4:30 p.m. ;; Ransomware
note @ans IT can restore to ==@ans2 Thursday, 1:00 a.m.== ;; @hrs About 15 and a half hours of orders are gone
```

Part 3 goes back to the proposed schedule, on a Thursday. [t4] At 4:30 in the afternoon, ransomware locks OrderHub, and the backup appliance in the same room, too. So what's left? Only what's in the cloud. [t2] The last copy went there at 2 in the morning, [t1] and it took the 1 o'clock differential with it. Sunday's full backup is up there, too. [t3] Everything from 3 in the morning on was only on the appliance, so it's gone. [ans] That means {IT|I T} can go back to [ans2] Thursday, at 1 in the morning. If you picked 3 in the afternoon, that backup did run, but it's locked, too. [hrs] And with a limit of two hours, they've lost more than 15.

## The change that helps (change)

```screen
strip done 3 @c4 Copy each one right away
# Move each copy out of the room sooner
[left 68]
table The change | <After the attack
- @c1 Another disk in the appliance | <Locked with the first
- @c2 A full backup every night | <Still up to a day behind
- @c3 Encrypt the backups | <Private, but not a second copy
- @c4 (hl@c4b) Copy each one to the cloud when it finishes | <About 2 hours behind
[right]
image cloud-desk 1:1 w=350
```

So which change would meet the {RPO|R P O}, even when the appliance is lost? [c1] A second disk in the same appliance gets locked with the first. [c2] A full backup every night still goes to the cloud once a night, so you could be a day behind. [c3] Encryption keeps people from reading a backup. It doesn't give you another one. [c4] But if each backup goes to the cloud as soon as it finishes, [c4b] you're never more than about two hours behind. The revised schedule needs this, too, since it uses the same nightly copy.

## What you would still ask (report)

```screen
# The restore test only put 2 sets together
[left 68]
table tight What the test showed | <What you would ask
- @p1 It restored 2 sets | <Would 7 go back together?
- @p2 Its server went to another team | <What will the next test run on?
- @p3 It ran on March 18 | <When is the next one?
[right]
image alarm-watch 1:1 w=350
```

That's every answer. But there's something in the last exhibit that nobody asked you about. [p1] The test restored two sets, a full backup and Monday's incremental. Today's schedule can need seven, and the test never tried that. [p2] And since then, the test server's gone to another team. So what will the next test run on? [p3] I'd put both of those in the report, and I'd ask for a new test, with the schedule that they choose.

## The habits to keep (recap)

```screen
# Four habits for any backup question
[left 66]
recap
- @r1 List the sets first | @r1b 7, 13, and 4
- @r2 Go back to the last backup | @r2b 1,370 minutes, or 50
- @r3 Add time for each set | @r3b 322, 393, and 303
- @r4 Ask where the copies are | @r4b Only the cloud was left
[right]
image hourglass 1:1 w=360
```

Here's what to keep for the next one. [r1] List the sets you need before you calculate anything. [r1b] It was seven, 13, and four. [r2] For the lost data, go back to the last backup you can still use, [r2b] and to judge a schedule, take the worst moment. [r3] For the time, add up the data, and then add the minutes for each set, [r3b] because that's what sank the proposed schedule. [r4] And ask where the copies are, [r4b] because a backup next to the server can go down with it.

## Where to go next (outro)

So 12 backups a day weren't better by themselves. What mattered was how many you need at once, and where they are. [links] This simulation's free on cpabear.com, along with others on availability, and the full chapter. [next] In the next video, we'll start on change management, with four kinds of tests, and the bug that each one catches. [date] See you there.
