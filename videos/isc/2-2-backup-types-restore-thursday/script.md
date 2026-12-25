---
number: 2.2
title: Full, incremental, or differential: restore Thursday morning
subtitle: Which backups you need, and in what order
bear: laptop
question: MCQ-ISC-00071
---

## Four backups and one bad morning (hook)

```screen
# The database is gone, and there are four backups
[left 54]
image four-backups 4:3 ;; An IT worker on the phone looks at a shelf with four labeled backup cartridges, while a dark, dead server stands open behind them
[right]
list plain
- @s Sunday night
- @m Monday night
- @t Tuesday night
- @w Wednesday night
text @ask Which ones do you restore?
```

It's Thursday morning at Polar Inc., and the accounting database is gone. But Polar has a backup from every night this week. [s] There's one from Sunday, [m] one from Monday, [t] one from Tuesday, [w] and one from last night. So which do you restore? The newest one, right? [ask] Well, last night's backup won't be enough. Under one plan you'd need all four, in the right order. Under another, you'd need only two. [title] In this video, you'll learn the three kinds of backup, and how to work out what to restore on any morning of the week.

## Changed since when? (kinds)

```screen
# Every backup asks: what changed, and since when?
table The backup | <What it copies
- @f Full | <Everything
- @i Incremental ;; @inc One increment at a time | <What changed since the ==@i1 last backup of any type==
- @d Differential ;; @dif The whole difference | <What changed since the ==@d1 last full backup==
```

There are three kinds, and the difference between them comes down to one question. What changed, and since when? [f] A full backup doesn't ask. It copies everything. [i] An incremental backup copies what changed since the last backup, [i1] and any type of backup counts. [d] A differential backup copies what changed since the last full backup. [d1] Only a full one counts. If you mix up the names, think of it like this. [inc] An incremental adds one small increment at a time. [dif] A differential gives you the whole difference from the last full backup.

## A week of incrementals (inc)

```screen
# Incremental: each night copies one day
svg h=594
<trail y="464" stops="sun 140, mon 560, tue 980, wed 1400" />
<g data-at="sun" data-fx="fade"><column x="30" y="76" width="220" height="360" class="gray" /><path d="M20 260l20 -20l20 20l20 -20l20 20l20 -20l20 20l20 -20l20 20l20 -20l20 20l20 -20l20 20" fill="none" stroke="#ffffff" stroke-width="12" stroke-linejoin="round" /><text x="140" y="56" text-anchor="middle" font-weight="500">400 GB</text><text x="140" y="536" text-anchor="middle" class="sm">Sunday night</text><text x="140" y="578" text-anchor="middle" class="ax sm">Everything</text></g>
<g data-at="mon" data-fx="fade"><column x="450" y="316" width="220" height="120" class="green" /><text x="560" y="296" text-anchor="middle" font-weight="500">10 GB</text><text x="560" y="536" text-anchor="middle" class="sm">Monday night</text><text x="560" y="578" text-anchor="middle" class="ax sm">Since Sunday</text></g>
<g data-at="tue" data-fx="fade"><column x="870" y="364" width="220" height="72" class="green" /><text x="980" y="344" text-anchor="middle" font-weight="500">6 GB</text><text x="980" y="536" text-anchor="middle" class="sm">Tuesday night</text><text x="980" y="578" text-anchor="middle" class="ax sm">Since Monday</text></g>
<g data-at="wed" data-fx="fade"><column x="1290" y="340" width="220" height="96" class="green" /><text x="1400" y="320" text-anchor="middle" font-weight="500">8 GB</text><text x="1400" y="536" text-anchor="middle" class="sm">Wednesday night</text><text x="1400" y="578" text-anchor="middle" class="ax sm">Since Tuesday</text></g>
```

Let's see what that does to Polar's week. The database holds 400 gigabytes. [sun] On Sunday night, Polar takes a full backup, so it copies all 400. That column should be a lot taller, but I've cut it short to fit. [mon] On Monday, people change 10 gigabytes of it. So Monday night's incremental copies 10. [tue] On Tuesday they change 6 more, in other records, and it copies 6. It leaves Monday's changes alone, because Monday night already has them. [wed] And on Wednesday, it copies 8. So every night's backup is small and quick. No other plan takes less time or less room.

## Put it back together (rinc)

```screen
# To restore, you need every link in the chain
svg h=670
<trail y="424" stops="r1 140, r2 560, r3 980, r4 1400" />
<g data-at="r1" data-fx="fade"><column x="30" y="266" width="220" height="130" class="gray" /><path d="M20 346l20 -20l20 20l20 -20l20 20l20 -20l20 20l20 -20l20 20l20 -20l20 20l20 -20l20 20" fill="none" stroke="#ffffff" stroke-width="12" stroke-linejoin="round" /><text x="140" y="496" text-anchor="middle" class="sm">Sunday's full</text></g>
<g data-at="r2" data-fx="fade"><column x="450" y="266" width="220" height="130" class="gray" /><path d="M440 346l20 -20l20 20l20 -20l20 20l20 -20l20 20l20 -20l20 20l20 -20l20 20l20 -20l20 20" fill="none" stroke="#ffffff" stroke-width="12" stroke-linejoin="round" /><column x="450" y="166" width="220" height="100" class="green" /><text x="560" y="496" text-anchor="middle" class="sm">Then Monday's</text></g>
<g data-at="r3" data-fx="fade"><column x="870" y="166" width="220" height="230" class="gray" /><path d="M860 346l20 -20l20 20l20 -20l20 20l20 -20l20 20l20 -20l20 20l20 -20l20 20l20 -20l20 20" fill="none" stroke="#ffffff" stroke-width="12" stroke-linejoin="round" /><column x="870" y="106" width="220" height="60" class="green" /><text x="980" y="496" text-anchor="middle" class="sm">Then Tuesday's</text></g>
<g data-at="r4" data-fx="fade"><column x="1290" y="106" width="220" height="290" class="gray" /><path d="M1280 346l20 -20l20 20l20 -20l20 20l20 -20l20 20l20 -20l20 20l20 -20l20 20l20 -20l20 20" fill="none" stroke="#ffffff" stroke-width="12" stroke-linejoin="round" /><column x="1290" y="26" width="220" height="80" class="green" /><text x="1400" y="496" text-anchor="middle" class="sm">Then Wednesday's</text></g>
<arrow x="30" y="564" width="1526" class="gray" data-at="go" text="All four, in this order" />
--- @if
# One bad link, and the chain stops there
svg h=554
<g transform="translate(0 24)"><path d="M160.9 393L168.5 400L160.9 407M185.6 393L193.2 400L185.6 407M210.3 393L217.9 400L210.3 407M235.0 393L242.6 400L235.0 407M259.7 393L267.3 400L259.7 407M284.4 393L292.0 400L284.4 407M309.1 393L316.7 400L309.1 407M333.8 393L341.4 400L333.8 407M358.6 393L366.2 400L358.6 407M383.3 393L390.9 400L383.3 407M408.0 393L415.6 400L408.0 407M432.7 393L440.3 400L432.7 407M457.4 393L465.0 400L457.4 407M482.1 393L489.7 400L482.1 407M506.8 393L514.4 400L506.8 407M531.5 393L539.1 400L531.5 407" fill="none" stroke="var(--text)" stroke-width="2.5" /><path d="M580.9 393L588.5 400L580.9 407M605.6 393L613.2 400L605.6 407M630.3 393L637.9 400L630.3 407M655.0 393L662.6 400L655.0 407M679.7 393L687.3 400L679.7 407M704.4 393L712.0 400L704.4 407M729.1 393L736.7 400L729.1 407M753.8 393L761.4 400L753.8 407M778.6 393L786.2 400L778.6 407M803.3 393L810.9 400L803.3 407M828.0 393L835.6 400L828.0 407M852.7 393L860.3 400L852.7 407M877.4 393L885.0 400L877.4 407M902.1 393L909.7 400L902.1 407M926.8 393L934.4 400L926.8 407M951.5 393L959.1 400L951.5 407" fill="none" stroke="var(--ahead)" stroke-width="2.5" /><path d="M1000.9 393L1008.5 400L1000.9 407M1025.6 393L1033.2 400L1025.6 407M1050.3 393L1057.9 400L1050.3 407M1075.0 393L1082.6 400L1075.0 407M1099.7 393L1107.3 400L1099.7 407M1124.4 393L1132.0 400L1124.4 407M1149.1 393L1156.7 400L1149.1 407M1173.8 393L1181.4 400L1173.8 407M1198.6 393L1206.2 400L1198.6 407M1223.3 393L1230.9 400L1223.3 407M1248.0 393L1255.6 400L1248.0 407M1272.7 393L1280.3 400L1272.7 407M1297.4 393L1305.0 400L1297.4 407M1322.1 393L1329.7 400L1322.1 407M1346.8 393L1354.4 400L1346.8 407M1371.5 393L1379.1 400L1371.5 407" fill="none" stroke="var(--ahead)" stroke-width="2.5" /><circle cx="140" cy="400" r="8" fill="var(--text)" /><circle cx="560" cy="400" r="8" fill="var(--text)" /><circle cx="980" cy="400" r="8" fill="var(--ahead)" /><circle cx="1400" cy="400" r="8" fill="var(--ahead)" /></g>
<g><column x="30" y="266" width="220" height="130" class="gray" /><path d="M20 346l20 -20l20 20l20 -20l20 20l20 -20l20 20l20 -20l20 20l20 -20l20 20l20 -20l20 20" fill="none" stroke="#ffffff" stroke-width="12" stroke-linejoin="round" /><text x="140" y="496" text-anchor="middle" class="sm">Sunday</text></g>
<g><column x="450" y="266" width="220" height="130" class="gray" /><path d="M440 346l20 -20l20 20l20 -20l20 20l20 -20l20 20l20 -20l20 20l20 -20l20 20l20 -20l20 20" fill="none" stroke="#ffffff" stroke-width="12" stroke-linejoin="round" /><column x="450" y="166" width="220" height="100" class="green" /><text x="560" y="496" text-anchor="middle" class="sm">Monday</text></g>
<g data-at="bad" data-fx="fade"><circle cx="980" cy="290" r="34" fill="var(--quiet)" /><path d="M967 277L993 303M993 277L967 303" stroke="#ffffff" stroke-width="7" stroke-linecap="round" /><text x="980" y="496" text-anchor="middle" class="sm">Tuesday</text><text x="980" y="538" text-anchor="middle" class="ax sm">Will not open</text></g>
<g data-at="nouse" data-fx="fade"><column x="1290" y="316" width="220" height="80" class="gray" /><text x="1400" y="296" text-anchor="middle" class="ax">8 GB</text><text x="1400" y="496" text-anchor="middle" class="sm">Wednesday</text><text x="1400" y="538" text-anchor="middle" class="ax sm">No use without Tuesday</text></g>
<g data-at="far" data-fx="fade"><text x="560" y="538" text-anchor="middle" class="ax sm">As far as Polar gets</text></g>
```

Now it's Thursday, and you want the data as it was on Wednesday night. [r1] You start with Sunday's full backup, because everything else sits on top of it. [r2] Then you add Monday's changes, [r3] then Tuesday's, [r4] then Wednesday's. [go] So you need all four, and you need them in order. If the same record changed on Monday and again on Wednesday, Wednesday's version has to go on last. [if] And what happens if one of them is damaged? [bad] Say that Tuesday's won't open. [far] Then Polar gets as far as Monday night, and it's stuck. [nouse] Wednesday's backup is perfectly fine, but it holds only Wednesday's changes. You can't put it on top of a day that isn't there.

## A week of differentials (diff)

```screen
# Differential: each night goes back to Sunday
svg h=594
<trail y="464" stops="sun 140, mon 560, tue 980, wed 1400" />
<g data-at="sun" data-fx="fade"><column x="30" y="76" width="220" height="360" class="gray" /><path d="M20 260l20 -20l20 20l20 -20l20 20l20 -20l20 20l20 -20l20 20l20 -20l20 20l20 -20l20 20" fill="none" stroke="#ffffff" stroke-width="12" stroke-linejoin="round" /><text x="140" y="56" text-anchor="middle" font-weight="500">400 GB</text><text x="140" y="536" text-anchor="middle" class="sm">Sunday night</text><text x="140" y="578" text-anchor="middle" class="ax sm">Everything</text></g>
<g data-at="mon" data-fx="fade"><column x="450" y="316" width="220" height="120" class="green" /><text x="560" y="296" text-anchor="middle" font-weight="500">10 GB</text><text x="560" y="536" text-anchor="middle" class="sm">Monday night</text><text x="560" y="578" text-anchor="middle" class="ax sm">Since Sunday</text></g>
<g data-at="tue" data-fx="fade"><column x="870" y="316" width="220" height="120" class="gray" /><column x="870" y="244" width="220" height="72" class="green" /><text x="980" y="224" text-anchor="middle" font-weight="500">16 GB</text><text x="980" y="536" text-anchor="middle" class="sm">Tuesday night</text><text x="980" y="578" text-anchor="middle" class="ax sm">Since Sunday</text></g>
<g data-at="wed" data-fx="fade"><text x="1400" y="536" text-anchor="middle" class="sm">Wednesday night</text><text x="1400" y="578" text-anchor="middle" class="ax sm">Since Sunday</text></g>
<g data-at="w2" data-fx="fade" data-hide="1"><column x="1290" y="244" width="220" height="192" class="gray" /><column x="1290" y="148" width="220" height="96" class="green" /><text x="1400" y="128" text-anchor="middle" font-weight="500">24 GB</text><text x="1530" y="353.0" text-anchor="start" class="ax">Again</text><text x="1530" y="209.0" text-anchor="start" class="ax">New</text></g>
```

Now give Polar the same week, with differentials. [sun] Sunday's still a full backup, [mon] and Monday night copies 10, the same as before. [tue] But look at Tuesday. A differential goes all the way back to Sunday. So it copies Monday's 10 again, along with Tuesday's 6, and that makes 16. [wed] So how much does it copy on Wednesday? [pause 1.5] [w2] It copies 10, and 6, and 8, so 24. By now, Monday's changes have been copied three times. And it'll keep growing every night, until the next full backup.

## Two steps on Thursday (rdiff)

```screen
# To restore, you need the full one and the latest one
svg h=670
<trail y="424" stops="r1 140, r4 1400" />
<g data-at="r1" data-fx="fade"><column x="30" y="266" width="220" height="130" class="gray" /><path d="M20 346l20 -20l20 20l20 -20l20 20l20 -20l20 20l20 -20l20 20l20 -20l20 20l20 -20l20 20" fill="none" stroke="#ffffff" stroke-width="12" stroke-linejoin="round" /><text x="140" y="496" text-anchor="middle" class="sm">Sunday's full</text></g>
<g data-at="r4" data-fx="fade"><column x="1290" y="266" width="220" height="130" class="gray" /><path d="M1280 346l20 -20l20 20l20 -20l20 20l20 -20l20 20l20 -20l20 20l20 -20l20 20l20 -20l20 20" fill="none" stroke="#ffffff" stroke-width="12" stroke-linejoin="round" /><column x="1290" y="26" width="220" height="240" class="green" /><text x="1400" y="496" text-anchor="middle" class="sm">Then Wednesday's</text></g>
<g data-at="skip" data-fx="fade"><text x="560" y="496" text-anchor="middle" class="ax sm">Monday's: not needed</text></g>
<g data-at="skip" data-fx="fade"><text x="980" y="496" text-anchor="middle" class="ax sm">Tuesday's: not needed</text></g>
<arrow x="30" y="564" width="1526" class="gray" data-at="go" text="Two, and done" />
```

So what does Polar get for all that copying? It gets an easy Thursday. [r1] You restore Sunday's full backup. [r4] Then you go straight to Wednesday's, because it holds everything that changed since Sunday. [skip] You don't need Monday's or Tuesday's at all. If one of those won't open, it doesn't matter. [go] That's two backups in place of four.

## What each plan costs (trade)

```screen
# You pay at night, or you pay in the morning
table  | Full every night | Incremental | Differential
- @n Copied, Monday to Wednesday | 1,200 GB | @n2 24 GB | @n3 50 GB
- @t Backups to restore on Thursday | @t1 1 | @t2 4 | @t3 2
- @k Time to back up | Longest | @k2 Shortest | @k3 Between
- @v Time to restore | Fastest | @v2 Slowest | @v3 Between
```

So which plan is best? That depends on when you'd rather pay. [n] Polar could take a full backup every single night. From Monday to Wednesday, that's 1,200 gigabytes. [n2] The incremental plan copies 24, [n3] and the differential plan copies 50. [t] Now look at Thursday morning. [t1] With a full backup every night, you'd restore only last night's. [t2] Incremental takes four, [t3] and differential takes two. [k] So a full backup takes the longest to make, [v] and it's the fastest to restore. [k2] An incremental is the other way around. It's the fastest to make, [v2] and the slowest to restore. [k3] And a differential is in between [v3] on both.

## Now Saturday (try)

```screen
# The database fails on Saturday morning instead
[left 60]
list
- @p1 Full backup on Sunday night
- @p2 A smaller one every other night
- @p3 How many do you restore if they are incremental?
- @p4 How many if they are differential?
[right]
countdown Count the backups
--- @done
# Six backups, or two
table  | <Incremental | <Differential
- @a Start with | <Sunday's full | <Sunday's full
- @b Then add | <@b1 Monday to Friday, in order | <@b2 Friday's
- (total) @c1 To restore on Saturday | <6 | <@c2 2
- (quiet) @tu To restore on Tuesday | <2 | <2
```

Your turn. It's the same Polar, [p1] with a full backup on Sunday night [p2] and a smaller one every other night. But this time, the database fails on Saturday morning. [p3] How many backups do you restore if the small ones are incremental? [p4] And how many if they're differential? [stop] Stop the video here, and count them. [pause 8] [done] Both of them start in the same place, [a] with Sunday's full backup. [b] With incrementals, [b1] you add Monday, Tuesday, Wednesday, Thursday, and Friday. [c1] That's six. [b2] With differentials, you add only Friday's, [c2] so it's two. It never takes more than two. [tu] And what if it failed on Tuesday morning? Then it's two either way, because only one small backup exists. Every day after that, the incremental plan needs one more.

## What no plan can fix (limits)

```screen
# The type does not decide how much you lose
timeline 0..10 pad=190
- @tl 0 Wednesday, midnight ;; Last backup
- @fail 10 Thursday, 10 a.m. ;; The database fails
- @gap span green 0..10 Lost, whichever plan it is
text @often To lose less, back up more often
--- @aud
# Ask three more questions about any backup
[left 54]
list numbers
- @a1 Does it run often enough? ;; The recovery point objective
- @a2 Is there a copy somewhere else?
- @a3 Has anyone restored one?
[right]
image test-restore 4:3 ;; An IT worker and an auditor watch a spare computer load a backup, and the auditor ticks a line on a clipboard
```

There's one problem that none of these plans can fix. [tl] Polar's last backup ran on Wednesday night. [fail] Suppose that the database failed at 10 o'clock on Thursday morning. [gap] Everything that people entered in between is gone, and it doesn't matter which plan Polar picked. If that's more than Polar can afford to lose, it doesn't need a different type of backup. [often] It needs to back up more often. [aud] So if you're the one checking this, don't stop at the type. [a1] Ask how much work the company can afford to lose. That's its recovery point objective, and the backups have to run at least that often. [a2] Ask where the copies are, since a backup in the same building burns down with the building. [a3] And ask when somebody last restored one. A log can tell you that the backup ran. Only a test restore tells you that it works.

## Before the next bad morning (recap)

```screen
# Find the last full backup, then ask what comes after
recap
- @r1 Full | Restore it alone
- @r2 Incremental | The last full, then every one since, in order
- @r3 Differential | The last full, then only the latest
- @r4 Work since the last backup | Lost with any type
```

So whenever you get one of these, find the last full backup first. [r1] If that's the newest one, you're done. [r2] If the rest are incremental, you add every one since then, in order. [r3] If they're differential, you add only the latest one. [r4] And whatever happened after the last backup, you'll have to enter again.

## One from the book (question)

Here's one from the chapter. This time it's Bear Co., and the full backup is on Saturday night, not Sunday. Read which type the other ones are, and which night Bear has to get back to. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# Incremental means every one since Saturday
[left 42]
list numbers
- @n1 Saturday's full backup
- @n2 Sunday's incremental
- @n3 Monday's incremental
- @n4 Tuesday's incremental
[right]
answers
- @ok Saturday's full backup and all three incrementals, in order
- @x1 Saturday's full backup and only Tuesday's incremental ;; That works for a differential
- @x2 The Sunday, Monday, and Tuesday incrementals, without Saturday's full backup ;; Only the changes
- @x3 Saturday's full backup alone ;; Loses Sunday, Monday, and Tuesday
```

The last full backup was on Saturday, [n1] so you start there. The rest are incremental, so you need every one since then. [n2] Sunday, [n3] Monday, [n4] and Tuesday. [ok] That's the full backup and all three incrementals, in order. [x1] If you picked only Tuesday's, you were thinking of a differential. An incremental from Tuesday has Tuesday's changes, and that's all. [x2] Without Saturday's, you'd have the changes, but nothing to put them on. [x3] And Saturday's alone would lose three days of work.

## Where to go next (outro)

So when you see a backup question, look for one word. If it's incremental, you need the whole chain. If it's differential, you need the full one and the latest one. [links] The full chapter is free on cpabear.com, along with practice questions on all of this. [next] In the next video, we'll look at a copy that's up to date every second, and why it still isn't a backup. [date] See you there.
