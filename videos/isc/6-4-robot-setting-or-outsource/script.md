---
number: 6.4
title: A robot, a setting, // or somebody else?
subtitle: Three ways to fix it, compared over three years
bear: scale
question: MCQ-ISC-00048
---

## Three pitches (hook)

```screen
# 3,300 hours a year, and three ways to cut them
svg h=290
<g data-at="p1" data-fx="fade"><icon name="bot" x="55" y="20" size="110" /><text x="0" y="200" font-weight="500" style="font-size:44px">Buy a robot</text><text x="0" y="262" class="ax">Robotic process automation</text></g>
<g data-at="p2" data-fx="fade"><icon name="sliders-horizontal" x="635" y="20" size="110" /><text x="580" y="200" font-weight="500" style="font-size:44px">Change a setting</text><text x="580" y="262" class="ax">In the system you already own</text></g>
<g data-at="p3" data-fx="fade"><icon name="handshake" x="1215" y="20" size="110" /><text x="1160" y="200" font-weight="500" style="font-size:44px">Pay somebody else</text><text x="1160" y="262" class="ax">Outsourcing</text></g>
note @cost $132,000 a year ;; What it costs by hand
```

The robot always looks great in the demo. [p1] It's only a piece of software, but it opens the invoice, reads the screen, clicks the buttons, and never takes a day off. And Polar Inc. could use the help. [cost] Typing in 18,000 invoices a year, and matching each one by hand, takes 3,300 hours. That's $132,000. But two more people are waiting outside. [p2] One says that the system Polar already owns can do this, if somebody sets it up. [p3] The other says, just send your invoices to us. [title] In this video, we'll work out what each one saves over three years. And we'll look at which control each one changes, because every one of them changes something.

## First, throw something out (first)

```screen
# Could a robot fill in the spreadsheet?
[left 50]
image @img robot-test 1:1 w=430
[right]
list numbers
- @e1 Is it a control?
- @e2 Does anybody use it?
- @e3 Then automate what's left
```

Remember the spreadsheet from the last video? The clerk types every invoice into it, and nobody else ever looks. So could a robot fill that in? [img] Sure. It'd be fast, it'd be perfect, and still nobody would read it. If you automate a step that nobody needs, you just get it faster. So before you buy anything, look at each step. [e1] Is it a control? Then you keep it. [e2] If it isn't, and nobody uses it, throw it out. [e3] And then you automate what's left.

## What each one costs (year)

```screen
# What does each one cost in a year?
table  | Clerks | Fees | Total
- @a0 By hand | $132,000 |  | $132,000
- @a1 Robot | @a1b 70,800 | @a1c 12,000 | @a1d 82,800
- @a2 Setting | @a2b 22,800 | @a2c 18,000 | @a2d 40,800
- @a3 Somebody else | @a3b 9,600 | @a3c 72,000 | @a3d 81,600
```

[a0] So here's what's left. By hand, the way the manual says to do it, it's 5 minutes to type in an invoice, and 6 to match it. Now, the robot. The exam calls this robotic process automation, or RPA. [a1] It does the matching, and it gets 85 percent of them. But somebody still types in every invoice, and somebody still sorts out the ones that don't match. [a1b] That's $70,800 of clerk time. [a1c] The robot is $12,000 a year, [a1d] so it's $82,800.

[a2] The setting does more. It isn't free, because Polar has to pay for one more part of its system. But that part reads the invoice by itself, and then matches it. A clerk only checks it for a minute, and sorts out the same exceptions. [a2b] That's $22,800 of clerk time, [a2c] and $18,000 for the system, [a2d] or $40,800. [a3] And then there's outsourcing. The other company charges $4 an invoice. [a3c] That's $72,000. [a3b] But Polar still looks after the exceptions, the vendor file, and that company's control report, [a3d] so it's $81,600.

## Three years of it (years)

```screen
# Three years of each one
svg h=570
<g data-at="y0" data-fx="fade"><rect x="85" y="357.4" width="210" height="139.6" fill="var(--track)" /><rect x="85" y="214.9" width="210" height="139.6" fill="var(--track)" /><rect x="85" y="72.3" width="210" height="139.6" fill="var(--track)" /><text x="190" y="54.3" text-anchor="middle" font-weight="500">$396,000</text><text x="190" y="552" text-anchor="middle">By hand</text></g>
<g data-at="y0" data-fx="fade" data-hide="1"><path d="M311 72H1680" stroke="var(--ahead)" stroke-width="4" stroke-dasharray="14 12" fill="none" /></g>
<g data-at="y1" data-fx="fade"><rect x="505" y="478.4" width="210" height="18.6" fill="var(--text)" /><rect x="505" y="389.0" width="210" height="86.4" fill="var(--track)" /><rect x="505" y="299.6" width="210" height="86.4" fill="var(--track)" /><rect x="505" y="210.1" width="210" height="86.4" fill="var(--track)" /><text x="610" y="192.1" text-anchor="middle" font-weight="500">$268,400</text><text x="610" y="552" text-anchor="middle">Robot</text></g>
<g data-at="n1" data-fx="fade" data-hide="1"><path d="M459 80V204" stroke="var(--green)" stroke-width="8" /><text x="602" y="120.3" text-anchor="middle" class="sm">$127,600 ahead</text></g>
<g data-at="y2" data-fx="fade"><rect x="925" y="456.8" width="210" height="40.2" fill="var(--text)" /><rect x="925" y="412.7" width="210" height="41.1" fill="var(--track)" /><rect x="925" y="368.7" width="210" height="41.1" fill="var(--track)" /><rect x="925" y="324.6" width="210" height="41.1" fill="var(--track)" /><text x="1030" y="306.6" text-anchor="middle" font-weight="500">$162,400</text><text x="1030" y="552" text-anchor="middle">Setting</text></g>
<g data-at="n2" data-fx="fade" data-hide="1"><path d="M879 80V319" stroke="var(--green)" stroke-width="8" /><text x="1022" y="120.3" text-anchor="middle" class="sm">$233,600 ahead</text></g>
<g data-at="y3" data-fx="fade"><rect x="1345" y="483.8" width="210" height="13.2" fill="var(--text)" /><rect x="1345" y="395.7" width="210" height="85.1" fill="var(--track)" /><rect x="1345" y="307.5" width="210" height="85.1" fill="var(--track)" /><rect x="1345" y="219.4" width="210" height="85.1" fill="var(--track)" /><text x="1450" y="201.4" text-anchor="middle" font-weight="500">$259,800</text><text x="1450" y="552" text-anchor="middle">Somebody else</text></g>
<g data-at="n3" data-fx="fade" data-hide="1"><path d="M1299 80V213" stroke="var(--green)" stroke-width="8" /><text x="1442" y="120.3" text-anchor="middle" class="sm">$136,200 ahead</text></g>
```

But each one also costs something up front. That's the black part at the bottom of each bar. So let's add up three years. [y0] By hand, that's $396,000. [y1] The robot takes $20,000 to build, and then three years to run. [n1] Polar comes out $127,600 ahead. [y2] The setting costs the most to start, $40,000. [n2] But look at the gap. It's $233,600. [y3] And moving the work to somebody else takes $15,000, [n3] and leaves Polar $136,200 ahead. That number's called the three-year net benefit. It's three years of savings, less what you paid to start.

## Fast isn't the same as good (payback)

```screen
# The fastest one to pay back is not the best one here
table  | Up front | Saved a year | Paid back in | Ahead in 3 years
- @b1 Robot | $20,000 | $49,200 | 4.9 months | $127,600
- (hl@best) @b2 Setting | 40,000 | 91,200 | 5.3 months | 233,600
- @b3 Somebody else | 15,000 | 50,400 | 3.6 months | 136,200
note @cash Is it really cash? ;; Only if you stop paying for those hours
```

And how fast does each one pay you back? [b1] The robot takes about 5 months. [b2] The setting takes a little longer. [b3] And sending it out is the fastest, at under 4 months. So if you go by payback, you'd pick the outside company, and you'd be almost $100,000 worse off. [best] The slowest one to pay back is the best one here. They all pay back within six months, so payback doesn't decide it. [cash] One warning about all of these numbers, though. An hour saved isn't cash until you stop paying for it, or until that person does something else that you'd have paid for.

## Every one of them needs a control (controls)

```screen
# What does each one need?
svg h=440
<g data-at="win" data-fx="fade" data-hide="1"><path d="M592 185H930" stroke="var(--marker)" stroke-width="58" stroke-linecap="round" /></g>
<g><icon name="bot" x="55" y="20" size="110" /><text x="0" y="200" font-weight="500" style="font-size:44px">Buy a robot</text></g>
<g data-at="r1" data-fx="fade"><text x="0" y="290">Its own login</text></g>
<g data-at="r2" data-fx="fade"><text x="0" y="356">Tested rules</text></g>
<g data-at="r3" data-fx="fade"><text x="0" y="422">Somebody to watch it</text></g>
<g><icon name="sliders-horizontal" x="635" y="20" size="110" /><text x="580" y="200" font-weight="500" style="font-size:44px">Change a setting</text></g>
<g data-at="s1" data-fx="fade"><text x="580" y="290">Tested changes</text></g>
<g data-at="s2" data-fx="fade"><text x="580" y="356">Separate roles</text></g>
<g data-at="s3" data-fx="fade"><text x="580" y="422">A test of the match</text></g>
<g><icon name="handshake" x="1215" y="20" size="110" /><text x="1160" y="200" font-weight="500" style="font-size:44px">Pay somebody else</text></g>
<g data-at="o1" data-fx="fade"><text x="1160" y="290">Its SOC 1 Type 2 report</text></g>
<g data-at="o2" data-fx="fade"><text x="1160" y="356">Your own checks</text></g>
<g data-at="o3" data-fx="fade"><text x="1160" y="422">A service agreement</text></g>
```

Now, the controls. [r1] The robot logs in, just like a person. So it needs a login of its own, and it should only be able to match invoices, not pay them. Don't let it borrow the supervisor's. [r2] When somebody changes its rules, the change gets approved and tested. [r3] And somebody has to look at what it couldn't match, every day. If a screen moves, a robot doesn't ask. It just stops, or keeps clicking the wrong thing.

[s1] With the setting, the match itself is now part of the system. So what if somebody changes how far off a price can be, from 2 percent to 20? That's a change to a control, so it gets approved and tested too. [s2] The person who can change it shouldn't be the person who enters the invoices. [s3] And you test that it really stops a bad one.

[o1] And if somebody else does the work, is it their problem now? No. Polar's still responsible. So it reads the company's SOC 1 Type 2 report, which says whether its controls really worked, over the whole period. [o2] That report also lists the checks that it expects Polar to do, and Polar has to really do them. [o3] And the contract says how fast, and how well.

[win] So the setting wins on the money. And it's the only one that both gets rid of the typing and keeps the match in Polar's own system, where you can see it.

## When the robot is right (robot)

```screen
# So who should buy the robot?
[left 64]
list
- @w1 A lot of it
- @w2 The same way every time
- @w3 Rules, not judgment
- @w4 Screens that aren't about to change
note @w5 Two systems that can't be connected ;; Where a robot earns its money
[right]
image cicd-release-gate 1:1 w=390
```

So is the robot ever the right answer? Sure. [w1] It's good when there's a lot of work, [w2] when it's done the same way every time, [w3] and when it follows rules, so nobody has to use judgment. [w4] And the screens have to stay put. [w5] It's at its best between two systems that can't be connected any other way. Polar's match didn't need one, because the order, the receipt, and the invoice were all in one system.

## One for you (try)

```screen
# Koala Inc. checks expense reports by hand
[left 56]
table A robot for Koala |
- @k1 By hand, a year | $48,000
- @k2 Left for people to check | 20%
- @k3 The robot's fee, a year | $8,400
- @k4 To build it | $20,000
[right]
countdown How far ahead in three years?
image sql-table-join 1:1 w=280
--- @done
# $70,000 ahead in three years
[left 68]
bridge h=400 $
- @c1 (start) By hand | 48,000
- @c2 People, 20% | -9,600
- @c3 The robot's fee | -8,400
- (total) @c4 Saved a year | 30,000
eq @c5 3 × $30,000 | @c6 - $20,000 | @c7 **= $70,000**
[right]
image plan 1:1 w=370
```

Here's one for you. Koala Inc. checks its expense reports by hand, [k1] and that costs $48,000 a year. [k2] A robot could do all but 20 percent of them. [k3] It costs $8,400 a year, [k4] and $20,000 to build. How far ahead is Koala after three years? [stop] Stop the video here, and work it out. [pause 8] [done] [c1] Start with what it costs today. [c2] People still check 20 percent, so that's $9,600. [c3] Add the robot's fee, [c4] and Koala saves $30,000 a year. [c5] Three years of that is $90,000. [c6] Take off the $20,000, [c7] and it's $70,000 ahead.

## What to remember (recap)

```screen
# Before you buy a robot
[left 66]
recap
- @z1 First | Throw out what nobody needs
- @z2 Then | Try the system you already own
- @z3 Compare | Three years of savings, less the start
- @z4 And ask | What new control does it need?
[right]
image conveyor 1:1 w=360
```

So before you buy a robot, [z1] throw out the steps that nobody needs. [z2] Then see what your own system can already do. [z3] Compare three years of savings, less what it costs to start. [z4] And ask what new control each one needs, because there's always one.

## One from the book (question)

This one's from the chapter. Bear Co. wants a robot too, and it has four jobs in mind. Only one of them is a good fit. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# Fixed rules, and a system that stays put
[left 48]
table The job | <Fixed rules | <Stable
- @j1 Estimate losses | <No | <
- @j2 Negotiate terms | <No | <
- @j3 Read old bills | <Yes | <No
- (hl) @j4 Match invoices | <Yes | <Yes
[right]
answers
- @x1 Estimating the allowance for credit losses on overdue customer accounts ;; Judgment
- @x2 Negotiating payment terms with new suppliers by email ;; Judgment
- @x3 Pulling data from a legacy billing system scheduled for replacement next month ;; It's about to go
- @ok Matching 3,000 monthly vendor invoices to purchase orders and receipts
```

[j1] How much of what customers owe will never come in? That takes judgment, [x1] so it's not for a robot. [j2] Negotiating is different with every supplier, [x2] so there aren't any rules to follow. [j3] The old billing system has rules, but it's gone next month. [x3] The robot would break as soon as it was built. [j4] And matching 3,000 invoices? It's the same thing over and over, with fixed rules, in a system that isn't going anywhere. [ok] That's the one. Polar didn't need a robot for this, because its own system could do the match. But nobody's offering Bear that here, and the other three don't fit at all.

## Where to go next (outro)

So Polar changes the setting, and the robot goes home. [links] The full chapter is free on cpabear.com, along with practice questions, and a simulation on which jobs to give a robot. [next] That's the end of this unit. The next one's about the law. We'll start at a doctor's office, and find out where a patient's record can go, and where it can't. [date] See you there.
