---
number: 2.3
title: A mirror // is not a backup
subtitle: What a live copy can save you from, and what it can't
bear: painting
question: MCQ-ISC-00850
years: as recorded
---

## Three hundred gigabytes (hook)

```screen
# GitLab, January 31, 2017
[left 50]
note @sec The spare copy ;; Cleared, to start it again
note @gb The real database ;; About 300 GB deleted by mistake
note @bak The backups ;; Not there
[right]
image @img no-backups 4:3 ;; Late at night, an engineer opens a cabinet with a sign that says backups, and every shelf in it is empty
[full]
small Source: GitLab's own account, February 10, 2017
```

In January 2017, GitLab was having trouble with the spare copy of its database. [sec] So the team cleared it, to copy everything over again. Then an engineer went to clear it once more, and by mistake, they cleared the real one. [gb] They saw it and stopped a second or two later, but about 300 gigabytes were already gone. [bak] The team went to look for the backups, [img] and they weren't there. What saved them was a copy that somebody happened to make by hand, about six hours before. [title] So what can a second copy save you from, and when do you need a real backup? We'll work that out with a smaller company, and then come back to see why nobody at GitLab knew.

## What a mirror does well (mirror)

```screen
# A mirror is a second copy that is always up to date
svg h=470
<g data-at="main" data-fx="fade"><icon name="hard-drive" x="300" y="0" size="110" /><text x="300" y="168" text-anchor="middle" font-weight="500">Main disk</text></g><g data-at="main" data-fx="fade"><text x="300" y="300" text-anchor="middle">Customers</text><text x="300" y="370" text-anchor="middle">Invoices</text><text x="300" y="440" text-anchor="middle">Payments</text></g>
<g data-at="mir" data-fx="fade"><icon name="hard-drive" x="1380" y="0" size="110" /><text x="1380" y="168" text-anchor="middle" font-weight="500">Mirror</text></g><g data-at="write+1" data-fx="fade"><text x="1380" y="300" text-anchor="middle">Customers</text><text x="1380" y="370" text-anchor="middle">Invoices</text><text x="1380" y="440" text-anchor="middle">Payments</text></g>
<road y="55" from="430" to="1250" data-at="write" />
<g data-at="write" data-fx="fade"><text x="840" y="128" text-anchor="middle" class="ax">Every change, to both at once</text></g>
<g data-at="die" data-hide="1" data-fx="fade"><circle cx="362" cy="8" r="30" fill="var(--quiet)" /><path d="M350.6 -3.4L373.4 19.4M373.4 -3.4L350.6 19.4" stroke="#ffffff" stroke-width="6" stroke-linecap="round" /></g>
<g data-at="die" data-hide="1" data-fx="fade"><rect x="180" y="240" width="240" height="230" fill="#ffffff" fill-opacity="0.65" /><text x="300" y="218" text-anchor="middle" class="ax">Failed</text></g>
<g data-at="take" data-hide="1" data-fx="fade"><text x="1380" y="218" text-anchor="middle" style="fill:var(--green-text)" font-weight="500">Takes over</text></g>
note @done Back almost at once, with almost nothing lost ;; @fair So why still pay for backups?
```

This is Polar Inc. [main] It keeps its accounting records on one disk, [mir] with a mirror of them on another. [write] When somebody enters an invoice, it's written to both at the same time. So the mirror isn't last night's copy. It's an exact copy of right now. If the two disks are inside one server, you'll see it called RAID 1. [die] So what happens when the first disk dies? [take] The mirror takes over. [done] Polar's back almost at once, and it's lost almost nothing. Remember the two clocks, for downtime and for lost data? A mirror's very good at both. So somebody in finance asks a fair question. [fair] If we have this, why are we still paying for backups?

## The mistake is a change, too (delete)

```screen
# The mirror copies the mistake as well
svg h=470
<rect data-at="has" data-fx="sweep" x="1394" y="332" width="172" height="52" fill="var(--marker)" />
<g data-at="main" data-fx="fade"><icon name="hard-drive" x="200" y="0" size="110" /><text x="200" y="168" text-anchor="middle" font-weight="500">Main disk</text><text x="200" y="218" text-anchor="middle" class="ax">Now</text></g><g data-at="main" data-fx="fade"><text x="200" y="300" text-anchor="middle">Customers</text><text x="200" y="370" text-anchor="middle">Invoices</text><text x="200" y="440" text-anchor="middle">Payments</text></g>
<g data-at="main" data-fx="fade"><icon name="hard-drive" x="840" y="0" size="110" /><text x="840" y="168" text-anchor="middle" font-weight="500">Mirror</text><text x="840" y="218" text-anchor="middle" class="ax">Now</text></g><g data-at="main" data-fx="fade"><text x="840" y="300" text-anchor="middle">Customers</text><text x="840" y="370" text-anchor="middle">Invoices</text><text x="840" y="440" text-anchor="middle">Payments</text></g>
<g data-at="old" data-fx="fade"><icon name="archive" x="1480" y="0" size="110" /><text x="1480" y="168" text-anchor="middle" font-weight="500">Backup</text><text x="1480" y="218" text-anchor="middle" class="ax">Last night</text></g><g data-at="old" data-fx="fade"><text x="1480" y="300" text-anchor="middle">Customers</text><text x="1480" y="370" text-anchor="middle">Invoices</text><text x="1480" y="440" text-anchor="middle">Payments</text></g>
<road y="55" from="310" to="730" data-at="cross" />
<g data-at="cross" data-fx="fade"><text x="520" y="124" text-anchor="middle" class="ax">A deletion</text></g>
<g data-at="prog" data-fx="fade"><text x="520" y="178" text-anchor="middle" class="ax">A wrong amount</text></g>
<g data-at="lock" data-fx="fade"><text x="520" y="232" text-anchor="middle" class="ax">A locked file</text></g>
<g data-at="del" data-hide="1" data-fx="fade"><rect x="100" y="332" width="200" height="52" fill="#ffffff" fill-opacity="0.5" /><path d="M116 358H284" stroke="var(--quiet)" stroke-width="4" /></g>
<g data-at="cross+1" data-hide="1" data-fx="fade"><rect x="740" y="332" width="200" height="52" fill="#ffffff" fill-opacity="0.5" /><path d="M756 358H924" stroke="var(--quiet)" stroke-width="4" /></g>
note @why A backup is ==@why2 out of date==, and here that is the point ;; @fin The mirror covers broken equipment, and the backup covers bad data
```

[main] Now both disks are fine. Nothing's broken. But at 3 in the afternoon, somebody runs the wrong script, [del] and it deletes the invoices. What does the mirror do? It does its job. It copies every change, and this is a change. [cross] So the invoices are gone from there as well, at the same moment. It's the same [prog] when a program posts the wrong amounts all week, [lock] and when ransomware locks the files. The mirror can't tell a good change from a bad one. [old] So what you need is a copy from before. Here's last night's backup. [has] It still has the invoices, because it never heard about 3 o'clock. [why] It's out of date, [why2] and today, that's exactly what you want. You restore it, and you redo the work since last night. So that's the answer for finance. [fin] The mirror's there for when the equipment fails, and the backup's there for when the data's wrong.

## Farther away (away)

```screen
# The farther away it is, the more the wait matters
svg h=690
<g data-at="s1" data-fx="fade"><text x="0" y="34" font-weight="500">Synchronous</text></g>
<g data-at="room" data-fx="fade"><icon name="server" x="60" y="120" size="84" /><icon name="server" x="900" y="120" size="84" /><text x="900" y="250" text-anchor="middle" class="ax">Another building</text></g>
<road y="140" from="160" to="800" data-at="s1" />
<g data-at="s2" data-fx="fade"><text x="480" y="112" text-anchor="middle" class="ax">The change</text></g>
<road y="186" from="800" to="160" class="green" data-at="s2" />
<g data-at="s2" data-fx="fade"><text x="480" y="244" text-anchor="middle" class="ax">Got it</text></g>
<g data-at="s3" data-fx="fade"><text x="1080" y="150" font-weight="500">Nothing is lost</text><text x="1080" y="200" class="ax">But every change has to wait</text></g>
<wave y="332" data-at="s1" />
<g data-at="a1" data-fx="fade"><text x="0" y="454" font-weight="500">Asynchronous</text><icon name="server" x="60" y="540" size="84" /><icon name="server" x="900" y="540" size="84" /></g>
<road y="582" from="160" to="800" data-at="a1" />
<g data-at="a1" data-fx="fade"><text x="480" y="550" text-anchor="middle" class="ax">The change, a moment later</text></g>
<g data-at="a2" data-fx="fade"><text x="1080" y="570" font-weight="500">Fast, even a long way off</text></g><g data-at="a3" data-fx="fade"><text x="1080" y="620" class="ax">But the last few can be lost</text></g>
```

There's another problem. If both disks are in one room, one fire gets them both. So companies also keep a live copy [room] in another building. That can be a mirror, too, or it can be replication, where one system sends its changes to the other. There are two ways to do that, and the difference is whether you wait. [s1] In synchronous replication, Polar sends each change to the second system, [s2] and it doesn't finish until the second system says, got it. [s3] So nothing's lost. But every change waits for that answer, and that suits a short distance. [a1] In asynchronous replication, Polar saves the change, moves on, and sends the copy a moment later. [a2] That's fast, even if the other building's across the country. [a3] But if the first system dies in that moment, the last few changes never got there. And notice what's the same. Both of them copy your mistakes.

## Three, two, one (rule)

```screen
# The 3-2-1 rule: each number covers a different failure
svg h=590
<building x="0" y="0" width="1000" height="404" /><building x="1160" y="33" width="520" height="371" />
<g data-at="live" data-fx="fade"><icon name="database" x="270" y="146" size="116" /><text x="270" y="318" text-anchor="middle">The live data</text><text x="270" y="366" text-anchor="middle" class="ax">On disk</text></g>
<g data-at="b1" data-fx="fade"><icon name="archive" x="730" y="146" size="116" /><text x="730" y="318" text-anchor="middle">A backup</text><text x="730" y="366" text-anchor="middle" class="ax">On disk</text></g>
<g data-at="b2" data-fx="fade"><icon name="cassette-tape" x="1420" y="146" size="116" /><text x="1420" y="318" text-anchor="middle">Another backup</text><text x="1420" y="366" text-anchor="middle" class="ax">On tape</text></g>
<g data-at="three" data-fx="fade"><text x="0" y="528" style="font-size:76px" font-weight="500">3</text><text x="70" y="502" font-weight="500">Copies</text><text x="70" y="550" class="ax">Any one can turn out bad</text></g>
<g data-at="two" data-fx="fade"><text x="590" y="528" style="font-size:76px" font-weight="500">2</text><text x="660" y="502" font-weight="500">Types of storage</text><text x="660" y="550" class="ax">One type can fail everywhere</text></g>
<g data-at="one" data-fx="fade"><text x="1230" y="528" style="font-size:76px" font-weight="500">1</text><text x="1290" y="502" font-weight="500">Somewhere else</text><text x="1290" y="550" class="ax">A building can burn</text></g>
text @safe Many companies keep one that nobody can change
```

So how many copies do you need? There's a rule of thumb for that, called 3-2-1. [three] Keep three copies of anything important. [live] The live data is one, [b1] and then two backups, [b2] in case one of them turns out to be bad. [two] Use two types of storage, such as disk and tape, because one type can fail the same way everywhere. [one] And keep one copy somewhere else, because a building can burn down. The mirror isn't one of those backups, for the reason we just saw. [safe] And many companies keep one offline, or make it immutable, which means that nobody can change it for a set time. That's because ransomware goes looking for the backups, too.

## How far back can you go? (days)

```screen
# Polar notices today; which backup do you restore?
svg h=430
<g data-at="day" data-fx="fade"><text x="0" y="52">Daily</text><circle cx="1580" cy="40" r="13" fill="var(--text)" /><circle cx="1540" cy="40" r="13" fill="var(--text)" /><circle cx="1500" cy="40" r="13" fill="var(--text)" /><circle cx="1460" cy="40" r="13" fill="var(--text)" /><circle cx="1420" cy="40" r="13" fill="var(--text)" /><circle cx="1380" cy="40" r="13" fill="var(--text)" /><circle cx="1340" cy="40" r="13" fill="var(--text)" /><circle cx="1300" cy="40" r="13" fill="var(--text)" /><circle cx="1260" cy="40" r="13" fill="var(--text)" /><circle cx="1220" cy="40" r="13" fill="var(--text)" /><circle cx="1180" cy="40" r="13" fill="var(--text)" /><circle cx="1140" cy="40" r="13" fill="var(--text)" /><circle cx="1100" cy="40" r="13" fill="var(--text)" /><circle cx="1060" cy="40" r="13" fill="var(--text)" /></g>
<g data-at="week" data-fx="fade"><text x="0" y="142">Weekly</text><circle cx="1340" cy="130" r="13" fill="var(--text)" /><circle cx="1060" cy="130" r="13" fill="var(--text)" /><circle cx="780" cy="130" r="13" fill="var(--text)" /><circle cx="500" cy="130" r="13" fill="var(--text)" /><circle cx="220" cy="130" r="13" fill="var(--text)" /></g>
<arrow x="820" y="200" width="800" class="gray" data-at="bad" text="Invoice amounts go wrong" />
<path d="M0 340H1680" fill="none" stroke="var(--text)" stroke-width="4" />
<path d="M820 326V354M1620 326V354" stroke="var(--text)" stroke-width="4" /><text x="820" y="412" text-anchor="middle">20 days ago</text><text x="1620" y="412" text-anchor="middle">Today</text>
countdown Pick one dot
--- @done
# Every backup from the last 20 days has the mistake
svg h=430
<g data-at="w1" data-fx="fade"><text x="0" y="52">Daily</text><circle cx="1580" cy="40" r="13" fill="var(--text)" /><circle cx="1540" cy="40" r="13" fill="var(--text)" /><circle cx="1500" cy="40" r="13" fill="var(--text)" /><circle cx="1460" cy="40" r="13" fill="var(--text)" /><circle cx="1420" cy="40" r="13" fill="var(--text)" /><circle cx="1380" cy="40" r="13" fill="var(--text)" /><circle cx="1340" cy="40" r="13" fill="var(--text)" /><circle cx="1300" cy="40" r="13" fill="var(--text)" /><circle cx="1260" cy="40" r="13" fill="var(--text)" /><circle cx="1220" cy="40" r="13" fill="var(--text)" /><circle cx="1180" cy="40" r="13" fill="var(--text)" /><circle cx="1140" cy="40" r="13" fill="var(--text)" /><circle cx="1100" cy="40" r="13" fill="var(--text)" /><circle cx="1060" cy="40" r="13" fill="var(--text)" /></g>
<g data-at="w1" data-fx="fade"><text x="0" y="142">Weekly</text><circle cx="1340" cy="130" r="13" fill="var(--text)" /><circle cx="1060" cy="130" r="13" fill="var(--text)" /><circle cx="780" cy="130" r="13" fill="var(--text)" /><circle cx="500" cy="130" r="13" fill="var(--text)" /><circle cx="220" cy="130" r="13" fill="var(--text)" /></g>
<arrow x="820" y="200" width="800" class="gray" data-at="w1" text="Invoice amounts go wrong" />
<path d="M0 340H1680" fill="none" stroke="var(--text)" stroke-width="4" />
<path d="M820 326V354M1620 326V354" stroke="var(--text)" stroke-width="4" /><text x="820" y="412" text-anchor="middle">20 days ago</text><text x="1620" y="412" text-anchor="middle">Today</text>
<g data-at="w1" data-hide="1" data-fx="fade"><circle cx="1580" cy="40" r="15" fill="#ffffff" /><circle cx="1580" cy="40" r="13" fill="var(--ahead)" /><circle cx="1540" cy="40" r="15" fill="#ffffff" /><circle cx="1540" cy="40" r="13" fill="var(--ahead)" /><circle cx="1500" cy="40" r="15" fill="#ffffff" /><circle cx="1500" cy="40" r="13" fill="var(--ahead)" /><circle cx="1460" cy="40" r="15" fill="#ffffff" /><circle cx="1460" cy="40" r="13" fill="var(--ahead)" /><circle cx="1420" cy="40" r="15" fill="#ffffff" /><circle cx="1420" cy="40" r="13" fill="var(--ahead)" /><circle cx="1380" cy="40" r="15" fill="#ffffff" /><circle cx="1380" cy="40" r="13" fill="var(--ahead)" /><circle cx="1340" cy="40" r="15" fill="#ffffff" /><circle cx="1340" cy="40" r="13" fill="var(--ahead)" /><circle cx="1300" cy="40" r="15" fill="#ffffff" /><circle cx="1300" cy="40" r="13" fill="var(--ahead)" /><circle cx="1260" cy="40" r="15" fill="#ffffff" /><circle cx="1260" cy="40" r="13" fill="var(--ahead)" /><circle cx="1220" cy="40" r="15" fill="#ffffff" /><circle cx="1220" cy="40" r="13" fill="var(--ahead)" /><circle cx="1180" cy="40" r="15" fill="#ffffff" /><circle cx="1180" cy="40" r="13" fill="var(--ahead)" /><circle cx="1140" cy="40" r="15" fill="#ffffff" /><circle cx="1140" cy="40" r="13" fill="var(--ahead)" /><circle cx="1100" cy="40" r="15" fill="#ffffff" /><circle cx="1100" cy="40" r="13" fill="var(--ahead)" /><circle cx="1060" cy="40" r="15" fill="#ffffff" /><circle cx="1060" cy="40" r="13" fill="var(--ahead)" /></g>
<g data-at="w2" data-hide="1" data-fx="fade"><circle cx="1340" cy="130" r="15" fill="#ffffff" /><circle cx="1340" cy="130" r="13" fill="var(--ahead)" /><circle cx="1060" cy="130" r="15" fill="#ffffff" /><circle cx="1060" cy="130" r="13" fill="var(--ahead)" /></g>
<g data-at="pick" data-hide="1" data-fx="fade"><circle cx="780" cy="130" r="22" fill="var(--green)" /><path d="M780 164V354" stroke="var(--green)" stroke-width="5" /><text x="750" y="236" text-anchor="end" font-weight="500">21 days ago: clean</text></g>
note @keep Keep backups longer than it takes to notice ;; @gfs Grandfather-father-son: monthly, weekly, daily
```

A backup also has to be old enough. [day] Polar keeps one for each of the last 14 days, [week] and one for each of the last five weeks. Each dot is a backup. [bad] Now it finds out that a program has been changing the amounts on invoices, for 20 days. Which backup do you restore? You want clean data, and as little work to redo as you can get. [stop] Stop the video here, and pick a dot. [pause 8] [done] The program started 20 days ago. [w1] So all 14 of the daily ones already have the mistake in them. [w2] So do the last two weekly ones. [pick] The first clean one is 21 days old. Restore that, and enter three weeks of work again. If Polar kept only the daily ones, there'd be no clean copy at all. [keep] So keep some of them for longer than it takes you to notice a problem. [gfs] A common way to do that is to keep monthly ones as well, for a year or more. Monthly, weekly, and daily, and that's called grandfather-father-son.

## Why nobody knew (knew)

```screen
# At GitLab, the backups were failing, and nobody heard
table What it had | <What happened to it
- @g1 A second database | <Already cleared
- @g2 Regular backups | <Failing, and nothing was saved
- @g3 Emails about the failures | <==@g3b Rejected==
small Source: GitLab's own account, February 10, 2017
--- @g4
# What saved GitLab was made by hand, for something else
timeline 0..6 pad=300
- 0 About 6 hours before ;; A copy made by hand
- @s0 6 The deletion ;; Live database gone
- @s1 span gray 0..6 Database changes in here were lost
note @ask Who hears about it when a backup fails? ;; @last When did somebody last restore one?
```

Now back to GitLab. [g1] Its second database was there to take over, and in its own words, not for disaster recovery. [g2] For that, it had regular backups, or it thought it did. The job had been stopping with an error. [g3] Each time, it sent an email about it, [g3b] but those emails were being rejected. The company wrote that it was never aware of the backups failing, until it was too late. [g4] What it did have was a copy that an engineer had made by hand, to test something, [s0] about six hours before the deletion. [s1] It restored that, and about six hours of changes to the database were lost. So if you're looking at a company's backups, don't stop at the schedule. [ask] Ask who hears about it when one fails. [last] And ask to see the last time that somebody restored one.

## Which copy for which day (recap)

```screen
# Ask what went wrong, the equipment or the data
recap
- @r1 A disk or a building is lost | Go to the live copy
- @r2 The data is wrong, deleted, or locked | Go back to a backup
- @r3 The 3-2-1 rule | 3 copies, 2 types, 1 elsewhere
- @r4 How long to keep them | Longer than it takes to notice
```

So when something goes wrong, ask what it was. [r1] If you lost the equipment, a live copy gets you running again. [r2] If the data's wrong, a live copy is wrong, too, so you go back to a backup from before. [r3] Keep three copies, on two types of storage, with one somewhere else. [r4] And keep them for longer than it takes to notice.

## One from the book (question)

Here's one from the practice set. Kodiak has both, a mirror 30 miles away and a full backup every night. There are four bad days to choose from, and on one of them, the mirror's all it needs. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# Did the bad thing reach the mirror?
[left 40]
table What happened | <On the mirror?
- @n1 Deletion | <Yes
- @n2 Ransomware | <Yes
- @n3 Wrong entries | <Yes
- @n4 Fire | <==@n5 No==
[right]
answers
- @x1 A clerk deletes last month's vendor invoices by mistake
- @ok A fire destroys the servers in the primary data center
- @x2 Ransomware encrypts the database files on the primary server
- @x3 A faulty program change misposts entries for a week
```

Take them one at a time, and ask if the bad thing got to the mirror. [n1] A clerk deletes the invoices. [x1] That's a change, so it's copied. [n2] Ransomware scrambles the files. [x2] That's copied, too. [n3] A program posts the wrong entries for a week. [x3] The mirror has every one of them. For all three, Kodiak has to go back to a backup from before the trouble started. [n4] Now the fire. It burns the servers in one building, [n5] and the mirror's 30 miles away, with everything up to the last second. [ok] So that's the one. If you picked any of the others, you were trusting the mirror to know which changes were good.

## Where to go next (outro)

One day, somebody will tell you that they don't need backups, because everything's mirrored. Now you know what to ask. What happens when someone deletes the wrong thing? [links] The full chapter is free on cpabear.com, along with practice questions on all of this. [next] In the next video, a provider promises that a system will be up 99.9% of the time, and we'll work out how long it can be down before it breaks that promise. [date] See you there.
