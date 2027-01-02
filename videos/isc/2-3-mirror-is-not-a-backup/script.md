---
number: 2.3
title: A mirror // is not a backup
subtitle: What a live copy can save you from, and what it can't
bear: painting
spoken: shine
---

## Three hundred gigabytes (hook)

```screen
# A copy of __@ti1 now__, or a copy of __@ti2 then__?
buckets h=230
- @m1 ![own-mirror] __@c1 A mirror__ ;; A live copy. It changes // whenever __@c1b the data does__
- @m2 ![photo-camera] __@c2 A backup__ ;; A copy from before. // It stays __@c2b as it was__
text @both A company needs __@both2* both__
--- @gl
# GitLab, January 31, 2017
buckets h=230
- @sec ![servers] The spare copy ;; __@sec2 Cleared__, to start it again
- @real ![eraser] The real database ;; About __@gb=yellow 300 GB__ deleted, by mistake
small Source: GitLab's own account, February 10, 2017
--- @bak
# The team went to look for __@bak2 the backups__
[left 38]
image why-did-it-fail 1:1 w=440
[right]
big @img __@img2=yellow They were not there__
text @hand What saved them was __@hand2 a copy made by hand__, // about __@six six hours__ before
small Source: GitLab's own account, February 10, 2017
```

A mirror shows you [ti1] as you are right now. A photo shows you [ti2] as you were. Copies of data come in the same two kinds. [m1] [c1] A mirror is a live copy, and it changes [c1b] whenever the data does. [m2] [c2] A backup is a copy from before, and it stays [c2b] as it was. [both] A company needs [both2] both, and one company found out why. [pause 0.8] [gl] In January 2017, GitLab was having trouble with the spare copy of its database. [sec] So the team [sec2] cleared it, to copy everything over again. Then an engineer went to clear it once more, and by mistake, [real] they cleared the real one. They saw it and stopped a second or two later, but about [gb] 300 gigabytes were already gone. [bak] The team went to look for [bak2] the backups, [img] [img2] and they weren't there. [hand] What saved them was [hand2] a copy that somebody happened to make by hand, about [six] six hours before. [title] So what can a second copy save you from, and when do you need a real backup? We'll work that out with a smaller company, and then come back to see why nobody at GitLab knew.

## What a mirror does well (mirror)

```screen
# A mirror is an exact copy of __@now* right now__
svg h=480
<g data-at="main"><picture name="hard-drive" x="300" y="150" width="160" height="150" /><text x="300" y="206" text-anchor="middle" font-weight="500">Main disk</text></g>
<text x="300" y="330" text-anchor="middle" data-at="main">Customers</text>
<text x="300" y="392" text-anchor="middle" data-at="main">Invoices</text>
<text x="300" y="454" text-anchor="middle" data-at="main">Payments</text>
<g data-at="mir"><picture name="hard-drive" x="1180" y="150" width="160" height="150" /><text x="1180" y="206" text-anchor="middle" font-weight="500">Mirror</text></g>
<text x="1180" y="330" text-anchor="middle" data-at="mir">Customers</text>
<text x="1180" y="392" text-anchor="middle" data-at="mir">Invoices</text>
<text x="1180" y="454" text-anchor="middle" data-at="mir">Payments</text>
<road y="75" from="420" to="1060" data-at="write" />
<text x="740" y="150" text-anchor="middle" class="ax" data-at="write" hl="both">Every change, to both at once</text>
<text x="740" y="212" text-anchor="middle" data-at="raid1!" hl="raid1+0.4*">In one server: RAID 1</text>
--- @die
# When the first disk dies, __@ti3* the mirror takes over__
svg h=480
<g style="filter:grayscale(1) opacity(0.45)"><picture name="hard-drive" x="300" y="150" width="160" height="150" /></g><circle cx="378" cy="26" r="30" fill="var(--quiet)" /><path d="M366 14l24 24m0 -24l-24 24" stroke="#ffffff" stroke-width="6" stroke-linecap="round" />
<text x="300" y="206" text-anchor="middle" font-weight="500">Main disk</text><text x="300" y="256" text-anchor="middle" class="ax">Dead</text>
<g data-at="die"><picture name="hard-drive" x="1180" y="150" width="160" height="150" /><text x="1180" y="206" text-anchor="middle" font-weight="500">Mirror</text><text x="1180" y="256" text-anchor="middle" class="ax" hl="take*">Takes over</text></g>
<text x="1180" y="330" text-anchor="middle" data-at="die">Customers</text>
<text x="1180" y="392" text-anchor="middle" data-at="die">Invoices</text>
<text x="1180" y="454" text-anchor="middle" data-at="die">Payments</text>
--- @two
# A mirror is __@ti4 very good at both clocks__
table After a disk dies | How a mirror does
- @cd __@cd1 Downtime__ | @cd2 __@cd3 Back almost at once__
- @cl __@cl1 Lost data__ | @cl2 __@cl3 Almost none__
text @fair So why still pay __@fair2=yellow* for backups__?
```

This is Polar Inc. [main] It keeps its accounting records on one disk, [mir] with a mirror of them on another. [write] When somebody enters an invoice, it's written to [both] both at the same time. So the mirror isn't last night's copy. It's an exact copy of [now] right now. If the two disks are inside one server, you'll see it called [raid1] RAID 1. [die] So what happens when the first disk dies? [take] The mirror [ti3] takes over. Polar's back almost at once, and it's lost almost nothing. [two] Remember the two clocks, for [cd] [cd1] downtime and for [cl] [cl1] lost data? A mirror's [ti4] very good [cd2] [cd3] at [cl2] [cl3] both. So somebody in finance asks a fair question. [fair] If we have this, why are we still [fair2] paying for backups?

## The mistake is a change, too (delete)

```screen
# The mirror __@ti1=yellow* copies the mistake__ as well
svg h=480
<g data-at="main"><picture name="hard-drive" x="300" y="150" width="160" height="150" /><text x="300" y="206" text-anchor="middle" font-weight="500">Main disk</text><text x="300" y="256" text-anchor="middle" class="ax" hl="three">3 p.m.</text></g>
<text x="300" y="330" text-anchor="middle" data-at="main">Customers</text>
<text x="300" y="392" text-anchor="middle" data-at="main">Invoices</text>
<g data-at="del" data-hide="1" data-fx="fade"><rect x="195" y="354" width="210" height="52" fill="#ffffff" fill-opacity="0.55" /><path d="M208 380H392" stroke="var(--quiet)" stroke-width="5" /></g>
<text x="300" y="454" text-anchor="middle" data-at="main">Payments</text>
<g data-at="main"><picture name="hard-drive" x="1180" y="150" width="160" height="150" /><text x="1180" y="206" text-anchor="middle" font-weight="500">Mirror</text><text x="1180" y="256" text-anchor="middle" class="ax">3 p.m.</text></g>
<text x="1180" y="330" text-anchor="middle" data-at="main">Customers</text>
<text x="1180" y="392" text-anchor="middle" data-at="main">Invoices</text>
<g data-at="cross+1" data-hide="1" data-fx="fade"><rect x="1075" y="354" width="210" height="52" fill="#ffffff" fill-opacity="0.55" /><path d="M1088 380H1272" stroke="var(--quiet)" stroke-width="5" /></g>
<text x="1180" y="454" text-anchor="middle" data-at="main">Payments</text>
<road y="75" from="420" to="1060" data-at="job" />
<text x="740" y="150" text-anchor="middle" class="ax" data-at="cross" hl="cross">A deletion</text>
<text x="740" y="206" text-anchor="middle" class="ax" data-at="prog" hl="prog">A wrong amount</text>
<text x="740" y="262" text-anchor="middle" class="ax" data-at="lock" hl="lock">A locked file</text>
--- @old
# Here, __@why2* out of date__ is the point
svg h=480
<g data-at="old"><picture name="hard-drive" x="300" y="150" width="160" height="150" /><text x="300" y="206" text-anchor="middle" font-weight="500">Disk and mirror</text><text x="300" y="256" text-anchor="middle" class="ax">3 p.m.</text></g>
<text x="300" y="330" text-anchor="middle" data-at="old">Customers</text>
<text x="300" y="392" text-anchor="middle" data-at="old">Invoices</text>
<g data-at="old" data-hide="1" data-fx="fade"><rect x="195" y="354" width="210" height="52" fill="#ffffff" fill-opacity="0.55" /><path d="M208 380H392" stroke="var(--quiet)" stroke-width="5" /></g>
<text x="300" y="454" text-anchor="middle" data-at="old">Payments</text>
<g data-at="old"><picture name="photo-camera" x="1180" y="150" width="160" height="150" /><text x="1180" y="206" text-anchor="middle" font-weight="500">Backup</text><text x="1180" y="256" text-anchor="middle" class="ax" hl="old2">Last night</text></g>
<text x="1180" y="330" text-anchor="middle" data-at="old">Customers</text>
<text x="1180" y="392" text-anchor="middle" data-at="old" hl="has*">Invoices</text>
<text x="1180" y="454" text-anchor="middle" data-at="old">Payments</text>
<road y="75" from="1060" to="420" data-at="rest" />
<text x="740" y="150" text-anchor="middle" class="ax" data-at="rest!" hl="rest+0.4">Restore it</text>
<text x="740" y="206" text-anchor="middle" class="ax" data-at="redo!" hl="redo+0.4">Then redo today's work</text>
--- @fin0
# Two copies, for __@ti3 two kinds of trouble__
buckets h=230
- @fin ![own-mirror] The mirror ;; For when __@fin1 the equipment fails__
- @fin2 ![photo-camera] The backup ;; For when __@fin3 the data is wrong__
```

[main] Now both disks are fine. Nothing's broken. But at [three] 3 in the afternoon, somebody runs the wrong script, [del] and it deletes the invoices. What does the mirror do? It does its job. [job] It copies every change, [ti1] and this is a change. [cross] So the invoices are gone from there as well, at the same moment. It's the same [prog] when a program posts the wrong amounts all week, [lock] and when ransomware locks the files. The mirror can't tell a good change from a bad one. [old] So what you need is a copy from before. Here's [old2] last night's backup. [has] It still has the invoices, because it never heard about 3 o'clock. It's [why2] out of date, and today, that's exactly what you want. [rest] You restore it, [redo] and you redo the work since last night. [fin0] So that's [ti3] the answer for finance. [fin] The mirror's there for when [fin1] the equipment fails, [fin2] and the backup's there for when [fin3] the data's wrong.

## Four disks, four ways (raid)

```screen
# __@ra RAID__: several disks that __@nm work as one__
svg h=330
<g data-at="four"><picture name="hard-drive" x="150" y="200" width="220" height="200" /></g><text x="150" y="262" text-anchor="middle" data-at="tb" hl="tb+0.00">2 TB</text>
<g data-at="four"><picture name="hard-drive" x="450" y="200" width="220" height="200" /></g><text x="450" y="262" text-anchor="middle" data-at="tb" hl="tb+0.15">2 TB</text>
<g data-at="four"><picture name="hard-drive" x="750" y="200" width="220" height="200" /></g><text x="750" y="262" text-anchor="middle" data-at="tb" hl="tb+0.30">2 TB</text>
<g data-at="four"><picture name="hard-drive" x="1050" y="200" width="220" height="200" /></g><text x="1050" y="262" text-anchor="middle" data-at="tb" hl="tb+0.45">2 TB</text>
<text x="0" y="330" class="ax" hl="mw">One way: a mirror</text><text x="1290" y="120" class="ax" data-at="tot">In all</text><text x="1290" y="190" style="font-size:76px" font-weight="500" data-at="tot" hl="tot+0.3*">8 TB</text>
--- @r0
# What you can use, and __@ti2 what can fail__
table With four disks of 2 TB | You can use | Disks that can fail
- @r0 __@r0a RAID 0__ ;; Spread over all of them | @r0c __@r0d 8 TB__ | @r0f __@r0g=yellow* None__
- @r1 __@r1a RAID 10__ ;; Mirrored in pairs | @r1c __@r1d 4 TB__ | @r1f __@r1g One in each pair__
- @r5 __@r5a RAID 5__ ;; Spread, __@par with parity__ | @r5c __@r5d 6 TB__ | @r5f __@r5g Any one__
- @r6 __@r6a RAID 6__ ;; With __@r6p twice the parity__ | @r6c __@r6d 4 TB__ | @r6f __@r6g* Any two__
--- @weak
# RAID saves you from __@wk1 a dead disk__, and that is all
[left 38]
image hard-drive 1:1 w=440
[right]
text @swap A disk dies: __@swap2 put in a new one__, // and the others fill it again
text @wdel Somebody deletes the invoices: // they are gone __@wdel2=yellow* from every disk__
```

Mirroring is [mw] one way to live through a dead disk. There are others, and together they're called [ra] RAID. It means that several disks [nm] work as one. Say that Polar has [four] four disks, and each one holds [tb] 2 terabytes. That's [tot] 8 in all. [r0] [r0a] RAID 0 spreads the data over all four. [r0c] You can use [r0d] the whole 8. [r0f] But if [ti2] any disk fails, [r0g] everything's gone. [r1] [r1a] RAID 10 mirrors the disks in pairs. [r1c] So you can use half, [r1d] which is 4, [r1f] and [r1g] one disk in each pair can fail. [r5] [r5a] RAID 5 spreads the data, and adds something called [par] parity. That's extra data that can rebuild whatever was on a missing disk. It takes up one disk's worth of room. [r5c] So you can use [r5d] 6, [r5f] and [r5g] any one disk can fail. [r6] And [r6a] RAID 6 keeps [r6p] twice as much parity. [r6c] So you can use [r6d] 4, [r6f] and [r6g] any two can fail. [pause 0.8] [weak] But every one of these has the mirror's weakness. They save you from [wk1] a dead disk. [swap] You [swap2] put in a new one, and the others fill it again. [wdel] They don't save you from a bad change. If somebody deletes the invoices, they're gone [wdel2] from every disk.

## Farther away (away)

```screen
# One fire __@ti1=yellow can take both disks__
[left 38]
image twin-data-centers 4:3 w=560
[right]
big @room Keep a live copy __@room2 in another building__
list plain
- @mr A mirror, or
- @rp __@rp2 Replication__ ;; One system sends its changes to the other
text @dif Two ways: __@dif2 do you wait__, or not?
--- @s1
# Synchronous: __@syn wait for the answer__
svg h=470
<g data-at="s1"><picture name="data-center" x="170" y="190" width="330" height="190" /><text x="170" y="250" text-anchor="middle" font-weight="500">Polar Inc.</text></g>
<g data-at="s1"><picture name="data-center" x="1380" y="190" width="330" height="190" /><text x="1380" y="250" text-anchor="middle" font-weight="500">The second system</text></g>
<text x="775" y="60" text-anchor="middle" class="ax" data-at="s1" hl="send">The change</text>
<road y="100" from="380" to="1170" data-at="send" />
<road y="160" from="1170" to="380" class="green" data-at="s2" />
<text x="775" y="216" text-anchor="middle" class="ax" data-at="s2" hl="got">Got it</text>
<text x="0" y="376" font-weight="500" data-at="s3" hl="s3*">Nothing is lost</text>
<text x="0" y="440" class="ax" data-at="wait2" hl="wait2=yellow*">But every change has to wait, so it suits a short distance</text>
--- @a1
# Asynchronous: __@asy* move on, and send it later__
svg h=470
<g data-at="a1"><picture name="data-center" x="170" y="190" width="330" height="190" /><text x="170" y="250" text-anchor="middle" font-weight="500">Polar Inc.</text></g>
<g data-at="a1"><picture name="data-center" x="1380" y="190" width="330" height="190" /><text x="1380" y="250" text-anchor="middle" font-weight="500">The second system</text></g>
<text x="775" y="60" text-anchor="middle" class="ax" data-at="a1" hl="later">The change, a moment later</text>
<road y="100" from="380" to="1170" data-at="later" />
<text x="0" y="376" font-weight="500" data-at="a2" hl="a2*">Fast, even a long way off</text>
<text x="0" y="440" class="ax" data-at="a3" hl="a3=yellow*">But the last few changes can be lost</text>
--- @same
# Both of them __@same2=yellow* copy your mistakes__
[left 38]
image copy-shop 1:1 w=440
[right]
big A bad change goes along, // __@same3=yellow with or without the wait__
--- @lag
# How much is __@lag2 a few seconds__?
eq @lag3 5 seconds ;; behind | @lag4 × 2 orders ;; a second | @lag5 = __@lag5+0.3=arrow 10 orders__ ;; can be lost
text @lag6 Can't lose even one? Then pay for __@lag7* synchronous__
```

There's another problem. If both disks are in one room, [ti1] one fire gets them both. [room] So companies also keep a live copy [room2] in another building. [mr] That can be a mirror, too, [rp] or it can be [rp2] replication, where one system sends its changes to the other. [dif] There are two ways to do that, and the difference is [dif2] whether you wait. [s1] In [syn] synchronous replication, [send] Polar sends each change to the second system, [s2] and it doesn't finish until the second system says, [got] got it. [s3] So nothing's lost. [wait2] But every change waits for that answer, and that suits a short distance. [a1] In [asy] asynchronous replication, Polar saves the change, moves on, and [later] sends the copy a moment later. [a2] That's fast, even if the other building's across the country. [a3] But if the first system dies in that moment, the last few changes never got there. [same] And notice what's the same. Both of them [same3] [same2] copy your mistakes. [pause 0.8] [lag] So how much is [lag2] a few seconds? Say that the far copy runs [lag3] 5 seconds behind, and Polar takes [lag4] 2 orders every second. Then [lag5] 10 orders can be lost. [lag6] If it can't lose even one, it has to pay for [lag7] the synchronous kind.

## Three, two, one (rule)

```screen
# The 3-2-1 rule: __@ti1* how many copies do you need__?
svg h=590
<building x="0" y="0" width="920" height="404" /><building x="1060" y="33" width="520" height="371" />
<g data-at="live"><picture name="database" x="240" y="262" width="200" height="170" /><text x="240" y="318" text-anchor="middle">The live data</text><text x="240" y="366" text-anchor="middle" class="ax" hl="disk">On disk</text></g>
<g data-at="b1"><picture name="hard-drive" x="670" y="262" width="200" height="170" /><text x="670" y="318" text-anchor="middle">A backup</text><text x="670" y="366" text-anchor="middle" class="ax" hl="disk">On disk</text></g>
<g data-at="b2"><icon name="cassette-tape" x="1320" y="125" size="116" /><text x="1320" y="318" text-anchor="middle">Another backup</text><text x="1320" y="366" text-anchor="middle" class="ax" hl="tape">On tape</text></g>
<g data-at="three"><text x="0" y="528" style="font-size:76px" font-weight="500" hl="three">3</text><text x="70" y="502" font-weight="500">Copies</text><text x="70" y="550" class="ax" hl="bad3">One may turn out bad</text></g>
<g data-at="two"><text x="550" y="528" style="font-size:76px" font-weight="500" hl="two">2</text><text x="620" y="502" font-weight="500">Types of storage</text><text x="620" y="550" class="ax" hl="bad2">One type can fail</text></g>
<g data-at="one"><text x="1100" y="528" style="font-size:76px" font-weight="500" hl="one">1</text><text x="1160" y="502" font-weight="500">Somewhere else</text><text x="1160" y="550" class="ax" hl="bad1">A building can burn</text></g>
--- @safe
# And one that __@safe2* nobody can change__
[left 38]
image padlock 1:1 w=420
[right]
list plain
- @off __@off2 Offline__ ;; Not connected to anything
- @imm __@imm2 Immutable__ ;; Nobody can change it for a set time
text @ran Ransomware __@ran2=yellow looks for the backups__, too
```

So [ti1] how many copies do you need? There's a rule of thumb for that, called 3-2-1. [three] Keep three copies of anything important. [live] The live data is one, [b1] and then two backups, [b2] in case one of them [bad3] turns out to be bad. [two] Use two types of storage, such as [disk] disk and [tape] tape, because [bad2] one type can fail the same way everywhere. [one] And keep one copy somewhere else, because [bad1] a building can burn down. The mirror isn't one of those backups, for the reason we just saw. [safe] And many companies keep one [off] [off2] offline, or make it [imm] [imm2] immutable, which means that [safe2] nobody can change it for a set time. [ran] That's because ransomware [ran2] goes looking for the backups, too.

## How far back can you go? (days)

```screen
# The mistake is __@ti1=yellow 20 days old__
svg h=430
<g data-at="day"><text x="0" y="52" hl="day2">14 daily</text><circle cx="1465" cy="40" r="12" fill="var(--text)" /><circle cx="1430" cy="40" r="12" fill="var(--text)" /><circle cx="1395" cy="40" r="12" fill="var(--text)" /><circle cx="1360" cy="40" r="12" fill="var(--text)" /><circle cx="1325" cy="40" r="12" fill="var(--text)" /><circle cx="1290" cy="40" r="12" fill="var(--text)" /><circle cx="1255" cy="40" r="12" fill="var(--text)" /><circle cx="1220" cy="40" r="12" fill="var(--text)" /><circle cx="1185" cy="40" r="12" fill="var(--text)" /><circle cx="1150" cy="40" r="12" fill="var(--text)" /><circle cx="1115" cy="40" r="12" fill="var(--text)" /><circle cx="1080" cy="40" r="12" fill="var(--text)" /><circle cx="1045" cy="40" r="12" fill="var(--text)" /><circle cx="1010" cy="40" r="12" fill="var(--text)" /></g>
<g data-at="week"><text x="0" y="142" hl="week2">5 weekly</text><circle cx="1255" cy="130" r="12" fill="var(--text)" /><circle cx="1010" cy="130" r="12" fill="var(--text)" /><circle cx="765" cy="130" r="12" fill="var(--text)" /><circle cx="520" cy="130" r="12" fill="var(--text)" /><circle cx="275" cy="130" r="12" fill="var(--text)" /></g>
<arrow x="800" y="200" width="700" class="gray" data-at="bad" text="Amounts go wrong" />
<path d="M0 340H1560" fill="none" stroke="var(--text)" stroke-width="4" />
<path d="M800 326V354M1500 326V354" stroke="var(--text)" stroke-width="4" /><text x="800" y="412" text-anchor="middle" hl="bad=yellow*">20 days ago</text><text x="1500" y="412" text-anchor="middle">Today</text>
text @cln What it wants: __@cln clean data__, and __@lit little to redo__
--- @st
# Every backup __@ti2=yellow from the last 20 days__ has the mistake
svg h=430
<g data-at="st"><text x="0" y="52" hl="w1">14 daily</text><circle cx="1465" cy="40" r="12" fill="var(--text)" /><circle cx="1430" cy="40" r="12" fill="var(--text)" /><circle cx="1395" cy="40" r="12" fill="var(--text)" /><circle cx="1360" cy="40" r="12" fill="var(--text)" /><circle cx="1325" cy="40" r="12" fill="var(--text)" /><circle cx="1290" cy="40" r="12" fill="var(--text)" /><circle cx="1255" cy="40" r="12" fill="var(--text)" /><circle cx="1220" cy="40" r="12" fill="var(--text)" /><circle cx="1185" cy="40" r="12" fill="var(--text)" /><circle cx="1150" cy="40" r="12" fill="var(--text)" /><circle cx="1115" cy="40" r="12" fill="var(--text)" /><circle cx="1080" cy="40" r="12" fill="var(--text)" /><circle cx="1045" cy="40" r="12" fill="var(--text)" /><circle cx="1010" cy="40" r="12" fill="var(--text)" /></g>
<g data-at="st"><text x="0" y="142" hl="w2">5 weekly</text><circle cx="1255" cy="130" r="12" fill="var(--text)" /><circle cx="1010" cy="130" r="12" fill="var(--text)" /><circle cx="765" cy="130" r="12" fill="var(--text)" /><circle cx="520" cy="130" r="12" fill="var(--text)" /><circle cx="275" cy="130" r="12" fill="var(--text)" /></g>
<arrow x="800" y="200" width="700" class="gray" data-at="st" text="Amounts go wrong" />
<path d="M0 340H1560" fill="none" stroke="var(--text)" stroke-width="4" />
<path d="M800 326V354M1500 326V354" stroke="var(--text)" stroke-width="4" /><text x="800" y="412" text-anchor="middle" hl="st">20 days ago</text><text x="1500" y="412" text-anchor="middle">Today</text>
<g data-at="w1" data-hide="1" data-fx="fade"><circle cx="1465" cy="40" r="14" fill="#ffffff" /><circle cx="1465" cy="40" r="12" fill="var(--ahead)" /><circle cx="1430" cy="40" r="14" fill="#ffffff" /><circle cx="1430" cy="40" r="12" fill="var(--ahead)" /><circle cx="1395" cy="40" r="14" fill="#ffffff" /><circle cx="1395" cy="40" r="12" fill="var(--ahead)" /><circle cx="1360" cy="40" r="14" fill="#ffffff" /><circle cx="1360" cy="40" r="12" fill="var(--ahead)" /><circle cx="1325" cy="40" r="14" fill="#ffffff" /><circle cx="1325" cy="40" r="12" fill="var(--ahead)" /><circle cx="1290" cy="40" r="14" fill="#ffffff" /><circle cx="1290" cy="40" r="12" fill="var(--ahead)" /><circle cx="1255" cy="40" r="14" fill="#ffffff" /><circle cx="1255" cy="40" r="12" fill="var(--ahead)" /><circle cx="1220" cy="40" r="14" fill="#ffffff" /><circle cx="1220" cy="40" r="12" fill="var(--ahead)" /><circle cx="1185" cy="40" r="14" fill="#ffffff" /><circle cx="1185" cy="40" r="12" fill="var(--ahead)" /><circle cx="1150" cy="40" r="14" fill="#ffffff" /><circle cx="1150" cy="40" r="12" fill="var(--ahead)" /><circle cx="1115" cy="40" r="14" fill="#ffffff" /><circle cx="1115" cy="40" r="12" fill="var(--ahead)" /><circle cx="1080" cy="40" r="14" fill="#ffffff" /><circle cx="1080" cy="40" r="12" fill="var(--ahead)" /><circle cx="1045" cy="40" r="14" fill="#ffffff" /><circle cx="1045" cy="40" r="12" fill="var(--ahead)" /><circle cx="1010" cy="40" r="14" fill="#ffffff" /><circle cx="1010" cy="40" r="12" fill="var(--ahead)" /></g>
<g data-at="w2" data-hide="1" data-fx="fade"><circle cx="1255" cy="130" r="14" fill="#ffffff" /><circle cx="1255" cy="130" r="12" fill="var(--ahead)" /><circle cx="1010" cy="130" r="14" fill="#ffffff" /><circle cx="1010" cy="130" r="12" fill="var(--ahead)" /></g>
<g data-at="pick" data-hide="1" data-fx="fade"><circle cx="765" cy="130" r="22" fill="var(--green)" /><path d="M765 164V354" stroke="var(--green)" stroke-width="5" /></g><text x="735" y="236" text-anchor="end" font-weight="500" data-at="pick!" hl="pick+0.4*">21 days ago: clean</text>
list plain
- @red __@red2* Three weeks of work__ to enter again
- @only With the daily ones alone: __@only2=yellow* no clean copy__
--- @keep0
# Keep some __@keep* longer than it takes to notice__
[left 66]
table @keep0 What is kept | How many | It reaches back
- @gd __@gd1 Daily__ ;; The son | @gd 14 | @gd Two weeks
- @gw __@gw1 Weekly__ ;; The father | @gw 5 | @gw Five weeks
- @gm __@gm1 Monthly__ ;; The grandfather | @gm __@gm3 12__ | @gm2 __@gm2* A year__
- (total) @sum In all | @sum __@sum* 31__ | @sum
[right]
image backup-ages-out 4:3 w=440
```

A backup also has to be old enough. [day] Polar keeps one for each of [day2] the last 14 days, [week] and one for each of [week2] the last five weeks. Each dot is a backup. [bad] Now it finds out that a program has been changing the amounts on invoices, [ti1] for 20 days. Which backup does it restore? It wants [cln] clean data, and [lit] as little work to redo as it can get. [pause 1.5] [st] The program started 20 days ago. [w1] So all 14 of the daily ones [ti2] already have the mistake in them. [w2] So do the last two weekly ones. [pick] The first clean one is 21 days old. Restore that, and enter [red] [red2] three weeks of work again. If Polar kept [only] only the daily ones, there'd be [only2] no clean copy at all. [keep0] So keep some of them [keep] for longer than it takes you to notice a problem. A common way to do that is to keep [gm] monthly ones as well, for [gm2] a year or more. [gm1] Monthly, [gw] [gw1] weekly, [gd] and [gd1] daily, and that's called grandfather-father-son. [pause 0.8] With [gm3] 12 monthly ones, Polar would keep only [sum] 31 backups, and it could go back a whole year.

## Why nobody knew (knew)

```screen
# The backups were failing, and __@ti1=yellow nobody heard__
[left 64]
table What GitLab had | What happened to it
- @g1 A second database | @g1 __@g1b Already cleared__
- @g2 __@g2a Regular backups__ | @g2b __@g2c=yellow Stopping with an error__
- @g3 __@g3a Emails about the errors__ | @g3b __@g3c=yellow Rejected__
small Source: GitLab's own account, February 10, 2017
[right]
image mailbox 1:1 w=400
--- @g4
# What saved it was made __@ti2 by hand, to test something__
timeline 0..6 pad=300
- @s2 0 __@s2b About 6 hours before__ ;; A copy made by hand
- @s0 6 __@s0b The deletion__ ;; The real database is gone
- @s1 span gray 0..6 These changes were lost
--- @ask0
# Don't stop at __@ti3 the schedule__
[left 38]
image restore-test 1:1 w=460
[right]
list numbers
- @ask __@ask1 Who hears about it__ when one fails?
- @last When did somebody __@last1 last restore one__?
--- @ctl
# Three controls that __@ti4 go with every backup__
table The control | What somebody does
- @k1 __@k1a An alert__ | @k1b A message goes to a person, __@k1c who looks at it__
- @k2 __@k2a A second run__ | @k2b The backup that failed is __@k2c run again__
- @k3 __@k3a A test restore__ | @k3b The result is __@k3c compared with the original__
```

Now back to GitLab. [g1] Its second database was there to take over, [g1b] and in its own words, not for disaster recovery. [g2] For that, it had [g2a] regular backups, or it thought it did. [g2b] The job had been [g2c] stopping with an error. [g3] Each time, [g3a] it sent an email about it, [g3b] but those emails were being [g3c] rejected. The company wrote that it was [ti1] never aware of the backups failing, until it was too late. [g4] What it did have was a copy that an engineer had made [ti2] by hand, to test something, [s2] [s2b] about six hours before [s0] [s0b] the deletion. [s1] It restored that, and about six hours of changes to the database were lost. [ask0] So if you're looking at a company's backups, don't stop at [ti3] the schedule. [ask] Ask [ask1] who hears about it when one fails. [last] And ask to see the last time that somebody [last1] restored one. [pause 0.8] [ctl] So three controls [ti4] go with every backup. [k1] The first is [k1a] an alert. [k1b] When a backup fails, a message goes to a person, [k1c] who looks at it. [k2] Then there's [k2a] a second run. [k2b] The backup that failed [k2c] is run again, and somebody writes down why it failed. [k3] And the last one is [k3a] a test restore. Somebody brings a backup back, [k3b] and [k3c] compares it with the original.

## Which copy for which day (recap)

```screen
# Was it __@ti1 the equipment, or the data__?
recap
- @r1 :hard-drive: A disk or a building is lost | @r1b Go to __@r1c* the live copy__
- @r2 :file-x: The data is wrong, deleted, or locked | @r2b Go back to __@r2c* a backup from before__
- @r3 :copy: The 3-2-1 rule | @r3b __@r3c 3 copies__, __@r3d 2 types__, __@r3e* 1 elsewhere__
- @r4 :calendar-days: How long to keep them | @r4b __@r4c* Longer than it takes to notice__
```

So when something goes wrong, ask [ti1] what it was. [r1] If you lost the equipment, [r1b] [r1c] a live copy gets you running again. [r2] If the data's wrong, a live copy is wrong, too, [r2b] so you go back to [r2c] a backup from before. [r3] [r3b] Keep [r3c] three copies, [r3d] on two types of storage, [r3e] with one somewhere else. [r4] And keep them [r4b] [r4c] for longer than it takes to notice.

## Where to go next (outro)

[links] One day, somebody will tell you that they don't need backups, because everything's mirrored. Now you know what to ask. What happens when someone deletes the wrong thing? [next] In the next video, a provider promises that a system will be up 99.9% of the time, and we'll work out how long it can be down before it breaks that promise.
