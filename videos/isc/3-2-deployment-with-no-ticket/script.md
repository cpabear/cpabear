---
number: 3.2
title: The deployment // with no ticket
subtitle: How an auditor finds a change that nobody asked for
bear: knitting
question: MCQ-ISC-00085
links: Change Management: the chapter, its practice questions, and a simulation
---

## A perfect folder (hook)

```screen
# Is anything wrong here?
[left 48]
image @img open-gate 1:1 w=430
[right]
list ticks
- @a Five changes, five tickets
- @b All five were tested
- @c All five were approved
```

You're the auditor at Panda Industries, and you want to know how changes get into the general ledger system. The IT manager hands you a folder. [a] It has five tickets in it, for the five changes in October. [b] Every one of them was tested. [c] Every one of them was approved. You could read this folder all afternoon, and it would look perfect. [img] But two more changes went into that system in October, and they aren't in the folder. [title] In this video, we'll find those two. It takes one simple idea, and it's mostly about where you start.

## Two lists of the same month (records)

```screen
# Two records of the same month
svg h=276
<g data-at="tk" data-fx="fade"><icon name="ticket" x="300" y="10" size="120" /><text x="300" y="206" text-anchor="middle" font-weight="500">Tickets</text><text x="300" y="258" class="ax" text-anchor="middle">What people asked for</text></g>
<g data-at="lg" data-fx="fade"><icon name="server" x="1240" y="10" size="120" /><text x="1240" y="206" text-anchor="middle" font-weight="500">The deployment log</text><text x="1240" y="258" class="ax" text-anchor="middle">What really changed in production</text></g>
[left 56]
note @who1 A person opens a ticket ;; @who2 If nobody does, there is no ticket
[right]
note @sys1 The system writes the log ;; @sys2 Every time, by itself
image three-gates 1:1 w=200
```

In AUD, we followed one change from start to finish. That shows you how a change should travel, but not whether another one went around the side. For that, you need two records of the same month. [tk] The first one is the tickets, and that's what people asked for. [who1] A person has to open a ticket. [who2] So if somebody doesn't bother, it's just not there, and nothing in the folder looks strange. [lg] The second is the deployment log. That's the list of what really changed in production. [sys1] The system writes that one, [sys2] and it writes it whether or not anybody asked first.

## Start with the tickets (forward)

```screen
# Start from the tickets, and it all looks fine
[left 60]
table Ticket | <Approved | <In log?
- @t1 Cost center report | <Yes | <@f1 Yes
- @t2 Sales tax rates | <Yes | <@f2 Yes
- @t3 Bank file format | <Yes | <@f3 Yes
- @t4 Faster posting | <Yes | <@f4 Yes
- @t5 Asset screen fix | <Yes | <@f5 Yes
[right]
note @shows What this shows ;; @shows2 All five were approved
note @miss What it cannot show ;; @miss2 A change with no ticket
image cicd-release-gate 1:1 w=280
```

So let's do what most people would do first. Take the folder, and go through it. [t1] The cost center report was approved. Is it in the log? [f1] It is. [t2] [f2] The sales tax rates, yes. [t3] [f3] The bank file, yes. [t4] [f4] [t5] [f5] And the last two are there, too. That's five out of five. [shows] So what have you learned? [shows2] That these five changes were approved, and that they went live. That's worth knowing. [miss] But think about the change that you're looking for, the one with no ticket. How would it ever get into your sample? [pause 1.5] It can't. [miss2] You're picking from the folder, and it isn't in the folder. You could test every ticket for ten years, and never see it.

## Start with the log (back)

```screen
# Start from the log, and look for a ticket
svg h=640
<rect x="0" y="0" width="620" height="618" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" />
<rect x="930" y="0" width="750" height="618" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" />
<g style="font-family:'Source Serif 4',serif"><text x="40" y="60" font-weight="500">Tickets</text><text x="580" y="60" class="ax" text-anchor="end">October</text><path class="gr" d="M40 96H580" /><text x="40" y="168" class="ax">301</text><text x="140" y="168">Cost center report</text><text x="40" y="236" class="ax">302</text><text x="140" y="236">Sales tax rates</text><text x="40" y="372" class="ax">303</text><text x="140" y="372">Bank file format</text><text x="40" y="440" class="ax">304</text><text x="140" y="440">Faster posting</text><text x="40" y="508" class="ax">305</text><text x="140" y="508">Asset screen fix</text></g>
<g style="font-family:'Source Serif 4',serif"><text x="970" y="60" font-weight="500">Deployment log</text><text x="1640" y="60" class="ax" text-anchor="end">From the system</text><path class="gr" d="M970 96H1640" /></g>
<g style="font-family:'Source Serif 4',serif"><g data-at="l1" data-fx="fade"><text x="970" y="168" class="ax">Oct 3</text><text x="1098" y="168">Cost center report</text></g></g>
<g data-at="l1+0.4" data-fx="fade"><path d="M904 156C814 156 760 156 654 156M670 142L650 156L670 170" fill="none" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /></g>
<g style="font-family:'Source Serif 4',serif"><g data-at="l2" data-fx="fade"><text x="970" y="236" class="ax">Oct 7</text><text x="1098" y="236">Sales tax rates</text></g></g>
<g data-at="l2+0.4" data-fx="fade"><path d="M904 224C814 224 760 224 654 224M670 210L650 224L670 238" fill="none" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /></g>
<rect data-at="l3+0.5" data-fx="sweep" x="1094" y="292" width="266" height="16" fill="var(--marker)" />
<g style="font-family:'Source Serif 4',serif"><g data-at="l3" data-fx="fade"><text x="970" y="304" class="ax">Oct 12</text><text x="1098" y="304">Interest accrual</text></g></g>
<g data-at="l3+0.4" data-fx="fade"><path d="M904 292H712" fill="none" stroke="var(--quiet)" stroke-width="4" stroke-dasharray="14 10" /><circle cx="674" cy="292" r="24" fill="var(--quiet)" /><path d="M664.9 282.9L683.1 301.1M683.1 282.9L664.9 301.1" stroke="#ffffff" stroke-width="4.8" stroke-linecap="round" /></g>
<g style="font-family:'Source Serif 4',serif"><g data-at="l4" data-fx="fade"><text x="970" y="372" class="ax">Oct 14</text><text x="1098" y="372">Bank file format</text></g></g>
<g data-at="l4+0.4" data-fx="fade"><path d="M904 360C814 360 760 360 654 360M670 346L650 360L670 374" fill="none" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /></g>
<g style="font-family:'Source Serif 4',serif"><g data-at="l5" data-fx="fade"><text x="970" y="440" class="ax">Oct 20</text><text x="1098" y="440">Faster posting</text></g></g>
<g data-at="l5+0.4" data-fx="fade"><path d="M904 428C814 428 760 428 654 428M670 414L650 428L670 442" fill="none" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /></g>
<g style="font-family:'Source Serif 4',serif"><g data-at="l6" data-fx="fade"><text x="970" y="508" class="ax">Oct 24</text><text x="1098" y="508">Asset screen fix</text></g></g>
<g data-at="l6+0.4" data-fx="fade"><path d="M904 496C814 496 760 496 654 496M670 482L650 496L670 510" fill="none" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /></g>
<rect data-at="l7+0.5" data-fx="sweep" x="1094" y="564" width="252" height="16" fill="var(--marker)" />
<g style="font-family:'Source Serif 4',serif"><g data-at="l7" data-fx="fade"><text x="970" y="576" class="ax">Oct 31</text><text x="1098" y="576">Month-end job</text></g></g>
<g data-at="l7+0.4" data-fx="fade"><path d="M904 564H712" fill="none" stroke="var(--quiet)" stroke-width="4" stroke-dasharray="14 10" /><circle cx="674" cy="564" r="24" fill="var(--quiet)" /><path d="M664.9 554.9L683.1 573.1M683.1 554.9L664.9 573.1" stroke="#ffffff" stroke-width="4.8" stroke-linecap="round" /></g>
<g data-at="cnt!" data-fx="fade"><text x="775" y="62" text-anchor="middle" font-weight="500" style="font-size:44px">5 of 7</text></g>
```

So turn it around. Get the log out of the system, and for every change that really happened, go and look for its ticket. [l1] October 3, a cost center report. There's a ticket for that. [l2] October 7, the sales tax rates. Yes. [l3] October 12, something about the interest accrual. And there isn't a ticket. [pause 1] Keep going. [l4] The bank file, yes. [l5] Faster posting, yes. [l6] The asset screen, yes. [l7] And October 31, the month-end job. Nothing. So there they are. Seven changes went into production, [cnt] and only five of them have a ticket. It's the same idea as vouching and tracing. The place where you start decides what you can find.

## The one from October 12 (dev)

```screen
# October 12: what did it change?
[left 48]
doc Your notes ;; The change on October 12
- @acct Account | Developer, 9:40 p.m.
- @tkt Ticket | None
- @tst Test results | None
note @seg Nobody approved it ;; @seg2 And nothing stopped it
[right]
code @vc How long is a year?
- @old before:  days = 365
- @new (hl@new+0.8) after:   days = 360
table Interest a day | Before | After
- @int $2 million at 6% | $328.77 | $333.33
```

Now we have to find out what they are. Start with October 12. [acct] The log says that a developer did it, from their own account, at 9:40 at night. [tkt] There's no ticket, [tst] so there's no record of a test, or of anybody saying yes. But what did they do? [vc] For that, there's version control. It keeps every version of the program, so you can put the old one next to the new one. [old] A year used to have 365 days in it. [new] Now it has 360. [int] So on a $2 million loan at 6%, that's more than $4 of extra interest, every day. Is it wrong? [pause 1] Maybe not. Some loans really do count that way. But nobody at Panda [seg] ever approved it for these. One person decided, late one night. And look at what else this tells you. [seg2] A developer could put code straight into production. That's a separate problem, and it'll still be there next month.

## The one from October 31 (emer)

```screen
# October 31: was it an emergency?
[left 68]
table What the policy asks for | <What happened
- @p1 A real emergency | <@p1b Yes, the month-end job failed
- @p2 Somebody says yes, even by phone | <Yes, the on-call manager
- @p3 A temporary account that logs everything | <Yes
- (hl@exc) @p4 Tested and approved by the next business day | <@p4b! No
[right]
image sql-table-join 1:1 w=350
```

The other one's different. [p1] On October 31, at 8 at night, the month-end job crashed. [p1b] That's a real emergency, and nobody expects you to wait for a meeting. So Panda's policy has a faster way in. [p2] The on-call manager can say yes on the phone. [p3] Somebody gets a temporary account, and the system records everything that they do with it. That's fine so far. [p4] But by the next business day, the change has to be written up, tested, and properly approved. [p4b] And here, everybody went home, and forgot. So this one isn't somebody sneaking around. [exc] It's still an exception. The policy lets you do the paperwork late. It doesn't let you skip it.

## The five that matched (dates)

```screen
# A line between them is not enough
[left 58]
table Ticket | <Approved | <Went live
- @d1 Cost center report | <Oct 2 | <Oct 3
- @d2 Sales tax rates | <Oct 6 | <Oct 7
- @d3 (hl@late) Bank file format | <Oct 16 | <Oct 14
- @d4 Faster posting | <Oct 19 | <Oct 20
- @d5 Asset screen fix | <Oct 23 | <Oct 24
[right]
note @late2! Two days too late ;; @late3 It was already running
note @total 3 exceptions ;; @total2 In 7 changes
image conveyor 1:1 w=280
```

Don't throw out the other five yet. They have tickets, but look at the dates. [d1] Approved on the 2nd, live on the 3rd. [d2] Fine. [d3] Now the bank file. Can you see it? [pause 1.5] [late] It went live on the 14th, and it was approved on the 16th. [late2] So for two days, Panda sent files to the bank in a format that nobody had said yes to. [late3] By the time it was approved, there was nothing left to decide. [d4] [d5] The other two are fine. You could've caught that one from either side. The two with no ticket, you can only see from the log. [total] So that's three exceptions, [total2] out of seven changes.

## A whole year (year)

```screen
# A year of changes at Panda
svg h=420
<g data-at="yr" data-fx="fade"><rect x="0" y="0" width="38" height="38" rx="5" fill="var(--ahead)" /><rect x="56" y="0" width="38" height="38" rx="5" fill="var(--ahead)" /><rect x="112" y="0" width="38" height="38" rx="5" fill="var(--ahead)" /><rect x="168" y="0" width="38" height="38" rx="5" fill="var(--ahead)" /><rect x="224" y="0" width="38" height="38" rx="5" fill="var(--ahead)" /><rect x="280" y="0" width="38" height="38" rx="5" fill="var(--ahead)" /><rect x="336" y="0" width="38" height="38" rx="5" fill="var(--ahead)" /><rect x="392" y="0" width="38" height="38" rx="5" fill="var(--ahead)" /><rect x="448" y="0" width="38" height="38" rx="5" fill="var(--ahead)" /><rect x="504" y="0" width="38" height="38" rx="5" fill="var(--ahead)" /><rect x="560" y="0" width="38" height="38" rx="5" fill="var(--ahead)" /><rect x="616" y="0" width="38" height="38" rx="5" fill="var(--ahead)" /><rect x="672" y="0" width="38" height="38" rx="5" fill="var(--ahead)" /><rect x="728" y="0" width="38" height="38" rx="5" fill="var(--ahead)" /><rect x="784" y="0" width="38" height="38" rx="5" fill="var(--ahead)" /><rect x="840" y="0" width="38" height="38" rx="5" fill="var(--ahead)" /><rect x="896" y="0" width="38" height="38" rx="5" fill="var(--ahead)" /><rect x="952" y="0" width="38" height="38" rx="5" fill="var(--ahead)" /><rect x="1008" y="0" width="38" height="38" rx="5" fill="var(--ahead)" /><rect x="1064" y="0" width="38" height="38" rx="5" fill="var(--ahead)" /><rect x="1120" y="0" width="38" height="38" rx="5" fill="var(--ahead)" /><rect x="1176" y="0" width="38" height="38" rx="5" fill="var(--ahead)" /><rect x="1232" y="0" width="38" height="38" rx="5" fill="var(--ahead)" /><rect x="1288" y="0" width="38" height="38" rx="5" fill="var(--ahead)" /><rect x="1344" y="0" width="38" height="38" rx="5" fill="var(--ahead)" /><rect x="1400" y="0" width="38" height="38" rx="5" fill="var(--ahead)" /><rect x="1456" y="0" width="38" height="38" rx="5" fill="var(--ahead)" /><rect x="1512" y="0" width="38" height="38" rx="5" fill="var(--ahead)" /><rect x="1568" y="0" width="38" height="38" rx="5" fill="var(--ahead)" /><rect x="1624" y="0" width="38" height="38" rx="5" fill="var(--ahead)" /><rect x="0" y="56" width="38" height="38" rx="5" fill="var(--ahead)" /><rect x="56" y="56" width="38" height="38" rx="5" fill="var(--ahead)" /><rect x="112" y="56" width="38" height="38" rx="5" fill="var(--ahead)" /><rect x="168" y="56" width="38" height="38" rx="5" fill="var(--ahead)" /><rect x="224" y="56" width="38" height="38" rx="5" fill="var(--ahead)" /><rect x="280" y="56" width="38" height="38" rx="5" fill="var(--ahead)" /><rect x="336" y="56" width="38" height="38" rx="5" fill="var(--ahead)" /><rect x="392" y="56" width="38" height="38" rx="5" fill="var(--ahead)" /><rect x="448" y="56" width="38" height="38" rx="5" fill="var(--ahead)" /><rect x="504" y="56" width="38" height="38" rx="5" fill="var(--ahead)" /><rect x="560" y="56" width="38" height="38" rx="5" fill="var(--ahead)" /><rect x="616" y="56" width="38" height="38" rx="5" fill="var(--ahead)" /><rect x="672" y="56" width="38" height="38" rx="5" fill="var(--ahead)" /><rect x="728" y="56" width="38" height="38" rx="5" fill="var(--ahead)" /><rect x="784" y="56" width="38" height="38" rx="5" fill="var(--ahead)" /><rect x="840" y="56" width="38" height="38" rx="5" fill="var(--ahead)" /><rect x="896" y="56" width="38" height="38" rx="5" fill="var(--ahead)" /><rect x="952" y="56" width="38" height="38" rx="5" fill="var(--ahead)" /><rect x="1008" y="56" width="38" height="38" rx="5" fill="var(--ahead)" /><rect x="1064" y="56" width="38" height="38" rx="5" fill="var(--ahead)" /><rect x="1120" y="56" width="38" height="38" rx="5" fill="var(--ahead)" /><rect x="1176" y="56" width="38" height="38" rx="5" fill="var(--ahead)" /><rect x="1232" y="56" width="38" height="38" rx="5" fill="var(--ahead)" /><rect x="1288" y="56" width="38" height="38" rx="5" fill="var(--ahead)" /><rect x="1344" y="56" width="38" height="38" rx="5" fill="var(--ahead)" /><rect x="1400" y="56" width="38" height="38" rx="5" fill="var(--ahead)" /><rect x="1456" y="56" width="38" height="38" rx="5" fill="var(--ahead)" /><rect x="1512" y="56" width="38" height="38" rx="5" fill="var(--ahead)" /><rect x="1568" y="56" width="38" height="38" rx="5" fill="var(--ahead)" /><rect x="1624" y="56" width="38" height="38" rx="5" fill="var(--ahead)" /><rect x="0" y="112" width="38" height="38" rx="5" fill="var(--ahead)" /><rect x="56" y="112" width="38" height="38" rx="5" fill="var(--ahead)" /><rect x="112" y="112" width="38" height="38" rx="5" fill="var(--ahead)" /><rect x="168" y="112" width="38" height="38" rx="5" fill="var(--ahead)" /><rect x="224" y="112" width="38" height="38" rx="5" fill="var(--ahead)" /><rect x="280" y="112" width="38" height="38" rx="5" fill="var(--ahead)" /><rect x="336" y="112" width="38" height="38" rx="5" fill="var(--ahead)" /><rect x="392" y="112" width="38" height="38" rx="5" fill="var(--ahead)" /><rect x="448" y="112" width="38" height="38" rx="5" fill="var(--ahead)" /><rect x="504" y="112" width="38" height="38" rx="5" fill="var(--ahead)" /><rect x="560" y="112" width="38" height="38" rx="5" fill="var(--ahead)" /><rect x="616" y="112" width="38" height="38" rx="5" fill="var(--ahead)" /><rect x="672" y="112" width="38" height="38" rx="5" fill="var(--ahead)" /><rect x="728" y="112" width="38" height="38" rx="5" fill="var(--ahead)" /><rect x="784" y="112" width="38" height="38" rx="5" fill="var(--ahead)" /><rect x="840" y="112" width="38" height="38" rx="5" fill="var(--ahead)" /><rect x="896" y="112" width="38" height="38" rx="5" fill="var(--ahead)" /><rect x="952" y="112" width="38" height="38" rx="5" fill="var(--ahead)" /><rect x="1008" y="112" width="38" height="38" rx="5" fill="var(--ahead)" /><rect x="1064" y="112" width="38" height="38" rx="5" fill="var(--ahead)" /><rect x="1120" y="112" width="38" height="38" rx="5" fill="var(--ahead)" /><rect x="1176" y="112" width="38" height="38" rx="5" fill="var(--ahead)" /><rect x="1232" y="112" width="38" height="38" rx="5" fill="var(--ahead)" /><rect x="1288" y="112" width="38" height="38" rx="5" fill="var(--ahead)" /><rect x="1344" y="112" width="38" height="38" rx="5" fill="var(--ahead)" /><rect x="1400" y="112" width="38" height="38" rx="5" fill="var(--ahead)" /><rect x="1456" y="112" width="38" height="38" rx="5" fill="var(--ahead)" /><rect x="1512" y="112" width="38" height="38" rx="5" fill="var(--ahead)" /><rect x="1568" y="112" width="38" height="38" rx="5" fill="var(--ahead)" /><rect x="1624" y="112" width="38" height="38" rx="5" fill="var(--ahead)" /><rect x="0" y="168" width="38" height="38" rx="5" fill="var(--ahead)" /><rect x="56" y="168" width="38" height="38" rx="5" fill="var(--ahead)" /><rect x="112" y="168" width="38" height="38" rx="5" fill="var(--ahead)" /><rect x="168" y="168" width="38" height="38" rx="5" fill="var(--ahead)" /><rect x="224" y="168" width="38" height="38" rx="5" fill="var(--ahead)" /><rect x="280" y="168" width="38" height="38" rx="5" fill="var(--ahead)" /><rect x="336" y="168" width="38" height="38" rx="5" fill="var(--ahead)" /><rect x="392" y="168" width="38" height="38" rx="5" fill="var(--ahead)" /><rect x="448" y="168" width="38" height="38" rx="5" fill="var(--ahead)" /><rect x="504" y="168" width="38" height="38" rx="5" fill="var(--ahead)" /><rect x="560" y="168" width="38" height="38" rx="5" fill="var(--ahead)" /><rect x="616" y="168" width="38" height="38" rx="5" fill="var(--ahead)" /><rect x="672" y="168" width="38" height="38" rx="5" fill="var(--ahead)" /><rect x="728" y="168" width="38" height="38" rx="5" fill="var(--ahead)" /><rect x="784" y="168" width="38" height="38" rx="5" fill="var(--ahead)" /><rect x="840" y="168" width="38" height="38" rx="5" fill="var(--ahead)" /><rect x="896" y="168" width="38" height="38" rx="5" fill="var(--ahead)" /><rect x="952" y="168" width="38" height="38" rx="5" fill="var(--ahead)" /><rect x="1008" y="168" width="38" height="38" rx="5" fill="var(--ahead)" /><rect x="1064" y="168" width="38" height="38" rx="5" fill="var(--ahead)" /><rect x="1120" y="168" width="38" height="38" rx="5" fill="var(--ahead)" /><rect x="1176" y="168" width="38" height="38" rx="5" fill="var(--ahead)" /><rect x="1232" y="168" width="38" height="38" rx="5" fill="var(--ahead)" /><rect x="1288" y="168" width="38" height="38" rx="5" fill="var(--ahead)" /><rect x="1344" y="168" width="38" height="38" rx="5" fill="var(--ahead)" /><rect x="1400" y="168" width="38" height="38" rx="5" fill="var(--ahead)" /><rect x="1456" y="168" width="38" height="38" rx="5" fill="var(--ahead)" /><rect x="1512" y="168" width="38" height="38" rx="5" fill="var(--ahead)" /><rect x="1568" y="168" width="38" height="38" rx="5" fill="var(--ahead)" /><rect x="1624" y="168" width="38" height="38" rx="5" fill="var(--ahead)" /></g>
<g data-at="em" data-fx="fade" data-hide="1"><rect x="0" y="0" width="38" height="38" rx="5" fill="var(--green)" /><rect x="56" y="0" width="38" height="38" rx="5" fill="var(--green)" /><rect x="112" y="0" width="38" height="38" rx="5" fill="var(--green)" /><rect x="168" y="0" width="38" height="38" rx="5" fill="var(--green)" /><rect x="224" y="0" width="38" height="38" rx="5" fill="var(--green)" /><rect x="280" y="0" width="38" height="38" rx="5" fill="var(--green)" /><rect x="336" y="0" width="38" height="38" rx="5" fill="var(--green)" /><rect x="392" y="0" width="38" height="38" rx="5" fill="var(--green)" /><rect x="448" y="0" width="38" height="38" rx="5" fill="var(--green)" /><rect x="504" y="0" width="38" height="38" rx="5" fill="var(--green)" /><rect x="560" y="0" width="38" height="38" rx="5" fill="var(--green)" /><rect x="616" y="0" width="38" height="38" rx="5" fill="var(--green)" /><rect x="672" y="0" width="38" height="38" rx="5" fill="var(--green)" /><rect x="728" y="0" width="38" height="38" rx="5" fill="var(--green)" /><rect x="784" y="0" width="38" height="38" rx="5" fill="var(--green)" /><rect x="840" y="0" width="38" height="38" rx="5" fill="var(--green)" /><rect x="896" y="0" width="38" height="38" rx="5" fill="var(--green)" /><rect x="952" y="0" width="38" height="38" rx="5" fill="var(--green)" /><rect x="1008" y="0" width="38" height="38" rx="5" fill="var(--green)" /><rect x="1064" y="0" width="38" height="38" rx="5" fill="var(--green)" /><rect x="1120" y="0" width="38" height="38" rx="5" fill="var(--green)" /><rect x="1176" y="0" width="38" height="38" rx="5" fill="var(--green)" /><rect x="1232" y="0" width="38" height="38" rx="5" fill="var(--green)" /><rect x="1288" y="0" width="38" height="38" rx="5" fill="var(--green)" /><rect x="1344" y="0" width="38" height="38" rx="5" fill="var(--green)" /><rect x="1400" y="0" width="38" height="38" rx="5" fill="var(--green)" /><rect x="1456" y="0" width="38" height="38" rx="5" fill="var(--green)" /><rect x="1512" y="0" width="38" height="38" rx="5" fill="var(--green)" /><rect x="1568" y="0" width="38" height="38" rx="5" fill="var(--green)" /><rect x="1624" y="0" width="38" height="38" rx="5" fill="var(--green)" /></g>
<g data-at="never" data-fx="fade" data-hide="1"><rect x="0" y="0" width="38" height="38" rx="5" fill="var(--green-text)" /><rect x="56" y="0" width="38" height="38" rx="5" fill="var(--green-text)" /><rect x="112" y="0" width="38" height="38" rx="5" fill="var(--green-text)" /><rect x="168" y="0" width="38" height="38" rx="5" fill="var(--green-text)" /><rect x="224" y="0" width="38" height="38" rx="5" fill="var(--green-text)" /><rect x="280" y="0" width="38" height="38" rx="5" fill="var(--green-text)" /><rect x="336" y="0" width="38" height="38" rx="5" fill="var(--green-text)" /><rect x="392" y="0" width="38" height="38" rx="5" fill="var(--green-text)" /></g>
<g data-at="yr2" data-fx="fade"><text x="0" y="346" font-weight="500" style="font-size:44px">120 changes</text><text x="0" y="404" style="font-size:44px">In the year</text></g>
<g data-at="em2" data-fx="fade"><text x="620" y="346" font-weight="500" style="font-size:44px">30 emergencies</text><text x="620" y="404" style="font-size:44px">One in four</text></g>
<g data-at="never2" data-fx="fade"><text x="1240" y="346" font-weight="500" style="font-size:44px">8 of the 30</text><text x="1240" y="404" style="font-size:44px">Never approved later</text></g>
```

So does October look like the rest of the year? [yr] [yr2] Panda made 120 changes. [em] [em2] And 30 of those were marked as emergencies. That's one in four. Would you believe that? If every fourth change is an emergency, it looks as if "emergency" has turned into the easy way in. [never] [never2] And for 8 of those 30, nobody ever went back and approved it. The policy is fine. People just don't follow it. So take your sample from the whole year, and take it from the log.

## Before you trust the log (trust)

```screen
# Can you trust the log itself?
[left 50]
list plain
- @q1 It comes straight from the system
- @q2 It covers the whole period
- @q3 The people who make changes cannot edit it
image siem-log-radar 1:1 w=260
[right]
doc October changes ;; A spreadsheet from IT
- @no Cost center report | Approved
- @no+0.3 Sales tax rates | Approved
- @no+0.6 Bank file format | Approved
note @no2 Somebody typed this ;; @no3 It says whatever they typed
```

One more thing. All of this depends on the log. So before you use it, ask where it came from. [q1] You want it straight out of the system, and it's best if you watch somebody run it. [q2] It should cover the whole period. [q3] And the people who make the changes shouldn't be able to edit it. [no] So what if the IT administrator hands you a nice spreadsheet instead? [no2] A person typed that. [no3] If they left something out, you'd never know, and you're right back where you started, with a folder.

## Where you start (recap)

```screen
# Start where the problem would show up
[left 66]
recap
- @r1 From the tickets | Were the approved changes made?
- @r2 From the log | Was every change approved?
- @r3 A match | Approved before it went live?
- @r4 An emergency | Approved by the next business day?
[right]
image product-test 1:1 w=360
```

So let's put it together. [r1] If you start with the tickets, you find out what happened to the changes that people asked for. [r2] If you start with the log, you find out if anybody asked for the changes that happened. [r3] When you do get a match, compare the dates. [r4] And an emergency can go first and get its approval later, but it still has to get it.

## One from the book (question)

Here's one from the chapter. It's a different company, and the auditor suspects the same thing. Watch where each procedure starts. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# Look for the change where it left a mark
[left 32]
note @a1 Looking for ;; A change with no ticket
note @a2 It shows up in ;; Production's own log
image checklist 1:1 w=260
[right]
answers
- @ok Trace changes in the production change log back to approved tickets
- @x1 Trace a sample of approved tickets forward to changes in production ;; Starts from the tickets
- @x2 Inspect the rollback procedures documented for each ticketed change ;; Ticketed changes again
- @x3 Ask the developers whether any change has been deployed without a ticket ;; Only their word for it
```

[a1] We're looking for a change that never had a ticket. [a2] So where did it leave a mark? In production, where the server logged it. [ok] That means you start with the production log, and trace each change back to a ticket. [x1] If you went forward from the tickets, that's the folder again. It only has the changes that somebody wrote down. [x2] The rollback procedures belong to ticketed changes, too. [x3] And asking the developers is worth doing, but the ones who skipped the ticket would have to tell on themselves.

## Where to go next (outro)

So when you're looking for something that's missing from a list, don't start with the list. [links] The full chapter is free on cpabear.com, along with practice questions and a simulation on all of this. [next] In the next video, it isn't one change, it's the whole system. We'll look at four ways to switch to a new one, and at how you know that all of the data came along. [date] See you there.
