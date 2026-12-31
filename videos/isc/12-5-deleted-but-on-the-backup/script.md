---
number: 12.5
title: Deleted on the screen, // alive on the backup
subtitle: Two promises to forget a customer
bear: member
question: MCQ-ISC-01206
links: SOC 2 Control Cases: the chapter, a simulation on confidentiality and privacy, and practice questions
---

## The customer who came back (hook)

```screen
# Cub Bakery has found somebody else
[left 46]
doc Panda ;; To Cub Bakery
- @g0 Your contract has ended
- @g1 Data deleted | Within 90 days
[right]
image @g2 privacy-shredder-vault 1:1 w=430
--- @l0
# Nobody added Cub Bakery
svg h=430
<rect x="0" y="10" width="790" height="400" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" /><text x="48" y="76" font-weight="500" style="font-size:40px;font-family:'Source Serif 4',serif">Panda's customers</text><text x="742" y="76" class="ax" text-anchor="end" style="font-size:40px;font-family:'Source Serif 4',serif">Day 91</text><text data-at="l1" data-fx="fade" x="48" y="152" style="font-size:40px;font-family:'Source Serif 4',serif">Aspen Dental</text><text data-at="l1" data-fx="fade" x="48" y="222" style="font-size:40px;font-family:'Source Serif 4',serif">Birch Cafe</text><text data-at="l1" data-fx="fade" x="48" y="292" style="font-size:40px;font-family:'Source Serif 4',serif">Dune Travel</text><rect x="890" y="10" width="790" height="400" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" /><text x="938" y="76" font-weight="500" style="font-size:40px;font-family:'Source Serif 4',serif">Panda's customers</text><text x="1632" y="76" class="ax" text-anchor="end" style="font-size:40px;font-family:'Source Serif 4',serif">Day 100</text><text data-at="l2" data-fx="fade" x="938" y="152" style="font-size:40px;font-family:'Source Serif 4',serif">Aspen Dental</text><text data-at="l2" data-fx="fade" x="938" y="222" style="font-size:40px;font-family:'Source Serif 4',serif">Birch Cafe</text><rect data-at="cb" data-fx="sweep" data-hide="1" x="933.0" y="278.0" width="225.8" height="16.4" fill="var(--marker)" /><text data-at="l2" data-fx="fade" x="938" y="292" style="font-size:40px;font-family:'Source Serif 4',serif">Cub Bakery</text><text data-at="l2" data-fx="fade" x="938" y="362" style="font-size:40px;font-family:'Source Serif 4',serif">Dune Travel</text>
note @wh Where did it come from?
```

Cub Bakery used to be a customer of Panda's. [g2] Then [g0] it left, and Panda promised [g1] to delete everything within 90 days. [l0] [l1] On day 91, you look at the list of customers, and it's gone. [l2] On day 100, you look again, [cb] and it's back. Its orders are there, and its prices, and the names of the people who worked there. Nobody typed that in. [wh] So where did it come from? [pause 1.2] Keep that in mind. First, we'll start with something easier. [title] In this video, we'll go looking for 25 customers that Polar says it deleted, decide which of the ones that we find are a problem, and then work out how Cub Bakery came back.

## A ticket for every goodbye (ticket)

```screen
# Polar opens a ticket when a contract ends
[left 46]
doc Deletion ticket ;; Polar
- @t1 Contract ended | March 1
- @t2 Delete by | May 30
- @t3 Script log | Attached
- @t4 Status | Closed
[right]
note @c1 C1.2: confidential information ;; @c2 Is it gone when you said it would be?
note @c3 P4.3: personal information ;; @c4 Polar runs payroll now, so it has some
note @s1 Don't stop at the ticket ;; @s2 Search the system for the customer
image cicd-release-gate 1:1 w=280
```

Polar makes the same promise, 90 days. [t1] When a contract ends, the billing system opens a ticket, [t2] with a date on it. An engineer runs a script that deletes the customer's data, [t3] attaches the log to show that it ran, [t4] and closes the ticket. That one control answers for two criteria. [c1] {C1.2|C one point two} is about getting rid of confidential information, such as a customer's prices. [c2] Is it gone when you said it would be? [c3] {P4.3|P four point three} is about getting rid of personal information. By now, Polar runs payroll for its customers, too. [c4] So it holds things about their employees, and its report covers privacy as well. You pick 25 of the 180 customers whose date came up that year, and you look at their tickets. Is that enough? [s1] No. A ticket only says that somebody closed it. [s2] So you type each customer's name into the live system, and see what comes up.

## Three of them are still there (three)

```screen
# 25 customers, and how long each one's data stayed
svg h=420
<column x="8" y="264" width="40" height="136" class="gray" data-at="co+0.00" data-fx="up" /><column x="74" y="290" width="40" height="110" class="gray" data-at="co+0.04" data-fx="up" /><column x="140" y="260" width="40" height="140" class="gray" data-at="co+0.08" data-fx="up" /><column x="206" y="301" width="40" height="99" class="gray" data-at="co+0.12" data-fx="up" /><column x="272" y="271" width="40" height="129" class="gray" data-at="co+0.16" data-fx="up" /><column x="338" y="260" width="40" height="140" class="gray" data-at="co+0.20" data-fx="up" /><column x="404" y="281" width="40" height="119" class="gray" data-at="co+0.24" data-fx="up" /><column x="470" y="34" width="40" height="366" class="green" data-at="ov" data-fx="up" /><column x="536" y="267" width="40" height="133" class="gray" data-at="co+0.32" data-fx="up" /><column x="602" y="260" width="40" height="140" class="gray" data-at="co+0.36" data-fx="up" /><column x="668" y="293" width="40" height="107" class="gray" data-at="co+0.40" data-fx="up" /><column x="734" y="274" width="40" height="126" class="gray" data-at="co+0.44" data-fx="up" /><column x="800" y="85" width="40" height="315" class="green" data-at="ov" data-fx="up" /><column x="866" y="260" width="40" height="140" class="gray" data-at="co+0.52" data-fx="up" /><column x="932" y="285" width="40" height="115" class="gray" data-at="co+0.56" data-fx="up" /><column x="998" y="264" width="40" height="136" class="gray" data-at="co+0.60" data-fx="up" /><column x="1064" y="305" width="40" height="95" class="gray" data-at="co+0.64" data-fx="up" /><column x="1130" y="260" width="40" height="140" class="gray" data-at="co+0.68" data-fx="up" /><column x="1196" y="268" width="40" height="132" class="gray" data-at="co+0.72" data-fx="up" /><column x="1262" y="171" width="40" height="229" class="green" data-at="ov" data-fx="up" /><column x="1328" y="278" width="40" height="122" class="gray" data-at="co+0.80" data-fx="up" /><column x="1394" y="260" width="40" height="140" class="gray" data-at="co+0.84" data-fx="up" /><column x="1460" y="288" width="40" height="112" class="gray" data-at="co+0.88" data-fx="up" /><column x="1526" y="265" width="40" height="135" class="gray" data-at="co+0.92" data-fx="up" /><column x="1592" y="298" width="40" height="102" class="gray" data-at="co+0.96" data-fx="up" /><path d="M0 400H1680" stroke="var(--text)" stroke-width="4" fill="none" aria-hidden="true" /><g data-at="ln" data-fx="fade"><path d="M0 260H1680" stroke="var(--text)" stroke-width="4" stroke-dasharray="10 9" fill="none" aria-hidden="true" /><text x="1680" y="242.5" text-anchor="end" font-weight="500">Day 90</text></g><text data-at="ov" data-fx="fade" data-hide="1" x="490" y="18.19999999999999" text-anchor="middle" font-weight="500">?</text><text data-at="ov" data-fx="fade" data-hide="1" x="820" y="69.34999999999997" text-anchor="middle" font-weight="500">?</text><text data-at="ov" data-fx="fade" data-hide="1" x="1282" y="154.6" text-anchor="middle" font-weight="500">?</text>
note @w0 3 went past the line ;; @w1 Before you count them, find out why
```

[co] Here are all 25. Each bar is one customer, and its height is how long the data stayed after the contract ended. [ln] The line's the promise, 90 days. 22 of them are gone in time. [ov] And three are still there. So is that three failures in 25? [pause 1] [w0] Not yet. [w1] You don't know why they're there. Maybe somebody forgot. Or maybe somebody was told not to delete them.

## Two with a reason (hold)

```screen
# "Two of those are on legal hold"
[left 52]
doc Legal hold ;; For one of the two customers
- @hx What it says | Keep the data
- @d1 Why | A subpoena
- (hl@d2h) @d2 Approved by | General counsel
- (hl@d3h) @d3 Date | Before the deletion date
- (hl@d4h) @d4 In the hold register | Yes
[right]
note @m1 The manager says so ;; @m2 That's a start, and not evidence
note @m3 The control did its job ;; @m4 Not a deviation, and not bad design
image filing-cabinet 1:1 w=280
```

You ask the manager. "Oh, two of those are on legal hold." You know what that is, from 10.4. When there's a lawsuit, the company's lawyer can order it [hx] to keep something past its date. And Polar's control has a place for that. If there's a hold, the script waits. [m1] But so far, you only have the manager's word. [m2] So you ask for the notices, and you read them. [d1] Each customer's in a lawsuit, and there's a subpoena. [d2] Who approved the hold? [d2h] The general counsel, the only one who can. [d3] And when? [d3h] Before the data was due to be deleted. That matters. If it was signed the week after you asked, it wouldn't explain why nobody deleted anything back then. [d4] [d4h] And both are in the register of holds. [m3] So the control did exactly what it should. [m4] Those two are neither one, not a bad day, and not bad design.

## One with no reason (third)

```screen
# The ticket says closed, and the customer is still there
[left 52]
doc Deletion ticket ;; The third customer
- @k1 Delete by | May 4
- (hl@k3) Script log | @k2 None
- @k4 Status | Closed, May 2
- @k5 Still there on | August 25
[right]
note @y1 113 days late ;; @y2 One engineer, two tickets, one script
note @y3 15 more customers: all gone ;; @y4 All 180 tickets: only this one has no log
[full]
text @y5 1 failure in 40, from a cause that happened once
```

And the third one? Nobody's suing anybody. [k1] It was due on May 4. [k4] The ticket was closed on May 2. [k2] And there's no log. [k3] That's your clue. [k5] On August 25, when you looked, the data was still there, [y1] 113 days late. [y2] It turns out that an engineer had two tickets that day, ran the script for one, and closed them both. So it's a deviation. Is it only this once? [y3] You test 15 more, and they're all gone. [y4] Then you do something better. You ask the system for every ticket that was closed with no log, out of all 180. There's one. [y5] So it's one failure in 40, with a cause that happened once. Both criteria are met, and the opinion doesn't change. And that one customer still goes in the results.

## The copies in the back room (panda)

```screen
# Panda deleted it on day 90, and a backup still had it
svg h=360
<text x="0" y="82">Live system</text><bar x="236" y="36" width="990" height="76" class="gray" data-at="li" data-fx="grow" /><text x="0" y="212">Backups</text><bar x="236" y="166" width="990" height="76" class="gray" data-at="li" data-fx="grow" /><bar x="1232" y="166" width="379" height="76" class="green" data-at="bk" data-fx="grow" /><g data-at="ld" data-fx="fade"><path d="M1226 14V262" stroke="var(--text)" stroke-width="4" stroke-dasharray="10 9" fill="none" aria-hidden="true" /></g><path d="M236 286H1680" stroke="var(--text)" stroke-width="4" fill="none" aria-hidden="true" /><path d="M236 286V300" stroke="var(--text)" stroke-width="4" fill="none" aria-hidden="true" /><text x="236" y="346">Contract ends</text><path d="M1226 286V300" stroke="var(--text)" stroke-width="4" fill="none" aria-hidden="true" /><text data-at="ld" data-fx="fade" x="1226" y="346" text-anchor="middle">Day 90</text><path d="M1611 286V300" stroke="var(--text)" stroke-width="4" fill="none" aria-hidden="true" /><text data-at="e5" data-fx="fade" x="1611" y="346" text-anchor="end" font-weight="500">Day 125</text><text data-at="bk" data-fx="fade" x="1418.5" y="154" text-anchor="middle" font-weight="500">35 more days</text>
[left 50]
note @p1 The promise covers the backups ;; @p2 Each one is kept for 35 days
[right]
note @p3 Day 100: it restores one from day 85 ;; @p4 And Cub Bakery comes back with it
```

So how did Cub Bakery come back? [p1] Panda's promise is a little bit bigger. "We'll delete your data from all our systems within 90 days, backups included." [li] On day 90, the script runs, and it runs perfectly. The live system's clean. [p2] But Panda makes a backup every night, and it keeps each one for 35 days. You can't open up a backup and take out one customer. So the last backup with Cub Bakery in it [bk] sits there for another 35 days, [e5] until day 125. [ld] And the promise ran out on day 90. [p3] Then, on day 100, something goes wrong, and Panda has to restore a backup from day 85. [p4] That backup has everything in it, and so Cub Bakery's back on the screen.

## Whose mistake was it? (design)

```screen
# To keep the promise, the script has to run by day 55
svg h=360
<text x="0" y="82">Live system</text><bar x="236" y="36" width="605" height="76" class="gray" data-at="f1" data-fx="grow" /><text x="0" y="212">Backups</text><bar x="236" y="166" width="605" height="76" class="gray" data-at="f1" data-fx="grow" /><bar x="847" y="166" width="379" height="76" class="green" data-at="f2" data-fx="grow" /><g data-at="f3" data-fx="fade"><path d="M1226 14V262" stroke="var(--text)" stroke-width="4" stroke-dasharray="10 9" fill="none" aria-hidden="true" /></g><path d="M236 286H1680" stroke="var(--text)" stroke-width="4" fill="none" aria-hidden="true" /><path d="M236 286V300" stroke="var(--text)" stroke-width="4" fill="none" aria-hidden="true" /><text x="236" y="346">Contract ends</text><path d="M841 286V300" stroke="var(--text)" stroke-width="4" fill="none" aria-hidden="true" /><text data-at="f1" data-fx="fade" x="841" y="346" text-anchor="middle" font-weight="500">Day 55</text><path d="M1226 286V300" stroke="var(--text)" stroke-width="4" fill="none" aria-hidden="true" /><text data-at="f3" data-fx="fade" x="1226" y="346" text-anchor="middle">Day 90: the promise</text><text data-at="f2" data-fx="fade" x="1033.5" y="154" text-anchor="middle" font-weight="500">35 more days</text>
text @u2 Perfect on day 90, every time, and still not enough
cards
- @k1 Delete sooner ;; Or keep backups for less time
- @k2 Promise what you do ;; "From backups, when they expire"
- @k3 Destroy the key ;; The copies can't be read anymore
```

So was that a bad day? Ask the question from 12.1. If the script ran perfectly on day 90, every time, would it be enough? [u2] No. It'd miss the backups every time. So this one's bad design, even if nobody ever restores anything. How do you fix it? Count backwards. [f3] The promise is day 90. [f2] The last backup needs 35 days to run out. [f1] So the script has to run by day 55. [k1] That's one way, or you can keep the backups for a shorter time. [k2] Another way is to promise what you really do. Gone from the live system in 90 days, and from the backups when they expire. [k3] And you've seen the third one, in 10.4. Give every customer their own encryption key, and destroy that key. The copies are still there, and nobody can read them.

## Four customers (recap)

```screen
# Four customers whose data was still there
[left 70]
table  | <Why | <What it is
- @r1 Two at Polar | <A real legal hold | <Neither one
- @r2 One at Polar | <The script never ran | <A bad day
- @r3 Cub Bakery | <Nothing reached the backups | <Bad design
[right]
image tracker 1:1 w=350
```

So that's four customers whose data was still there, and three different answers. [r1] Two had a legal hold, and you saw the notices, so the control worked. [r2] One got skipped, once, and that's an operating deviation. [r3] And at Panda, the script was never going to reach the backups, so that's a design deficiency. It looks the same on the screen every time. You have to ask why it's there.

## One from the book (question)

Here's one from the book. It's Grizzly this time, with another promise, and other backups. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# Count back from the promise
[left 50]
table
- @a1 Everything gone by | Day 75
- @a2 Last backup kept for | 30 days
- (total) @a3 Run the script by | Day 45
small @a4 One key for all 1,400 customers, so nobody can destroy it for one of them.
[right]
answers
- @x1 30 days ;; How long a backup is kept
- @ok 45 days
- @x3 75 days ;; In time for the live system only
- @x4 105 days ;; Added the 30, instead of counting back
```

Start at the end. [a1] Everything has to be gone by day 75, and that includes the backups. [a2] The last backup that has the customer in it is kept for 30 days after the script runs. [a3] So count back 30 days, and you get [ok] day 45. [x1] What about 30? That's how long a backup is kept, and not a deadline. [x3] If you wait for day 75, the live system's clean in time, but the backups go on until day 105. [x4] And 105 adds the 30 days, when you have to take them off. [a4] Why can't Grizzly just destroy the key? Because there's one key for all 1,400 customers, and the other 1,399 still need it.

## Where to go next (outro)

So when somebody tells you that it's been deleted, ask where the copies are. [links] The full chapter is free on cpabear.com, along with practice questions, and a simulation on keeping information private. [next] In the next video, you've done the testing, and now you have to write it down. We'll take one bad line from a report, and fix it word by word. [date] See you there.
