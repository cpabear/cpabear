---
number: 10.3
title: What a data loss tool // can and cannot see
subtitle: One customer file, and every way out of the office
bear: camera
question: MCQ-ISC-00549
---

## Hugo's last day (hook)

```screen
# Is this a good report?
[left 52]
image @img dark-office 1:1 w=430
[right]
note @h1 On Friday ;; 500 customers on Hugo's laptop
note @h2 On Monday ;; The report says, blocked: 3
```

It's Friday afternoon, and it's Hugo's last day at Larch Insurance. [img] On Monday, he starts at another agency, across town. [h1] And on his laptop, there's a file with 500 customers in it, and their Social Security numbers. Larch has bought a tool that's supposed to keep files like that in the building. [h2] On Monday morning, somebody opens the report. It says, blocked, 3. So is that a good report? [title] It tells you what the tool stopped. It can't tell you what the tool didn't see. In this video, we'll follow that file to every way out of the office, and see where it got through.

## A guard has to stand somewhere (doors)

```screen
# Five ways out, and three places to stand
svg h=560
<path d="M520 80V14H1160V80" fill="none" stroke="var(--quiet)" stroke-width="6" stroke-linecap="round" /><path d="M520 180V274" fill="none" stroke="var(--quiet)" stroke-width="6" stroke-linecap="round" /><path d="M1160 180V274" fill="none" stroke="var(--quiet)" stroke-width="6" stroke-linecap="round" /><path d="M520 374V440H770" fill="none" stroke="var(--quiet)" stroke-width="6" stroke-linecap="round" /><path d="M910 440H1160V374" fill="none" stroke="var(--quiet)" stroke-width="6" stroke-linecap="round" />
<g data-at="start" data-fx="fade"><icon name="file-text" x="840" y="120" size="96" /><text x="840" y="268" text-anchor="middle" font-weight="500">500 customers</text><text x="840" y="314" text-anchor="middle" class="ax">On Hugo's laptop</text></g>
<g data-at="d1" data-fx="fade"><text x="400" y="128.0" text-anchor="end" font-weight="500">Email</text></g><g data-at="n1" data-fx="fade"><text x="400" y="176.0" text-anchor="end" class="ax">Network DLP</text></g>
<g data-at="d2" data-fx="fade"><text x="400" y="322.0" text-anchor="end" font-weight="500">Web upload</text></g><g data-at="n1" data-fx="fade"><text x="400" y="370.0" text-anchor="end" class="ax">Network DLP</text></g>
<g data-at="d3" data-fx="fade"><text x="1280" y="128.0" font-weight="500">USB stick</text></g><g data-at="n2" data-fx="fade"><text x="1280" y="176.0" class="ax">Endpoint DLP</text></g>
<g data-at="d4" data-fx="fade"><text x="1280" y="322.0" font-weight="500">Printer</text></g><g data-at="n2" data-fx="fade"><text x="1280" y="370.0" class="ax">Endpoint DLP</text></g>
<g data-at="d5" data-fx="fade"><text x="840" y="500" text-anchor="middle" font-weight="500">Shared link</text></g>
<g data-at="n3" data-fx="fade"><text x="840" y="546" text-anchor="middle" class="ax">Cloud DLP, which Larch doesn't have</text></g>
```

The tool's called data loss prevention, or DLP. Think of it as a guard. A guard can only watch the door that he's standing at, so let's look at the doors. [d1] There's email. [d2] There's a website that you can upload a file to. Both of those leave through the office network, so one guard can stand there and watch. [n1] That's network DLP. [d3] Then there's a USB stick, [d4] and there's the printer. Those don't go through the network's front door. Somebody has to watch on the laptop itself. [n2] That's endpoint DLP. An endpoint's just a device that somebody uses. [d5] And Larch keeps its files in the cloud, where you can make a link and send it to anybody. A file that goes that way never comes through the office at all. [n3] You'd need a guard in the cloud, and Larch hasn't got one.

## What the guard does (rule)

```screen
# It looks inside, and then it follows a rule
[left 66]
doc Outgoing email ;; Friday, 4:05 p.m.
- @q1 Attached | customers.xlsx
- @q2 Social Security numbers found | 500
- @q3 Most that one email can have | 10
- @q4 Going to | Hugo, at home
- @q5 (hl@q5) What the tool did | Blocked it, and told security
[right]
image keys 1:1 w=360
```

At 4:05, Hugo tries the first door. [q1] He attaches the file to an email. What does the guard do? First, it looks inside. [q2] It finds 500 numbers that are written like Social Security numbers. [q3] And Larch has a rule. More than 10 in one email is too many. [q4] Then it looks at who's sending it, and where it's going. It's going to Hugo's own address, at home. [q5] So the tool blocks it, and it sends security an alert. It could also hold the email, or encrypt it. But all of that depends on the rule. Somebody had to say what the number looks like, and how many is too many. Say that next year Larch starts to keep passport numbers, too. If nobody writes a rule for those, the guard will hold the door open for them.

## Three more tries (tries)

```screen
# He has half an hour left, and three ideas
[left 60]
list numbers
- @t1 4:30 ;; He uploads it to a website of his own
- @t2 4:40 ;; He puts a password on it, and emails it
- @t3 4:50 ;; He makes a shared link in the cloud
[right]
countdown What does the guard see?
image cloud-shared-layers 1:1 w=280
```

So the email's stopped. He tries a USB stick, and he tries the printer, and the tool on the laptop stops both. That's 3, just like the report says. But it isn't five o'clock yet. [t1] At 4:30, he uploads the file to a website of his own. [t2] At 4:40, he puts a password on the file, and he emails it again. [t3] And at 4:50, he makes a link to the copy that's in the cloud. The report doesn't have any of these. Why not? [stop] Stop the video, and for each one, ask what the guard could see. [pause 8]

## What the guard saw (saw)

```screen
# Three stopped, and three got out
svg h=560
<path d="M520 80V14H1160V80" fill="none" stroke="var(--quiet)" stroke-width="6" stroke-linecap="round" /><path d="M520 180V274" fill="none" stroke="var(--quiet)" stroke-width="6" stroke-linecap="round" /><path d="M1160 180V274" fill="none" stroke="var(--quiet)" stroke-width="6" stroke-linecap="round" /><path d="M520 374V440H770" fill="none" stroke="var(--quiet)" stroke-width="6" stroke-linecap="round" /><path d="M910 440H1160V374" fill="none" stroke="var(--quiet)" stroke-width="6" stroke-linecap="round" />
<g data-at="start" data-fx="fade"><icon name="file-text" x="840" y="120" size="96" /><text x="840" y="268" text-anchor="middle" font-weight="500">500 customers</text><text x="840" y="314" text-anchor="middle" class="ax">And three more tries</text></g>
<g data-at="start" data-fx="fade"><text x="400" y="128.0" text-anchor="end" font-weight="500">Email</text></g><g data-at="m0" data-fx="fade"><text x="400" y="176.0" text-anchor="end" class="ax">Stopped</text></g>
<g data-at="m0" data-fx="fade" data-hide="1"><path d="M520 80V180" fill="none" stroke="var(--green)" stroke-width="14" stroke-linecap="round" /></g>
<g data-at="start" data-fx="fade"><text x="1280" y="128.0" font-weight="500">USB stick</text></g><g data-at="m1" data-fx="fade"><text x="1280" y="176.0" class="ax">Stopped</text></g>
<g data-at="m1" data-fx="fade" data-hide="1"><path d="M1160 80V180" fill="none" stroke="var(--green)" stroke-width="14" stroke-linecap="round" /></g>
<g data-at="start" data-fx="fade"><text x="1280" y="322.0" font-weight="500">Printer</text></g><g data-at="m2" data-fx="fade"><text x="1280" y="370.0" class="ax">Stopped</text></g>
<g data-at="m2" data-fx="fade" data-hide="1"><path d="M1160 274V374" fill="none" stroke="var(--green)" stroke-width="14" stroke-linecap="round" /></g>
<g data-at="start" data-fx="fade"><text x="400" y="322.0" text-anchor="end" font-weight="500">Web upload</text></g><g data-at="g1" data-fx="fade"><text x="400" y="370.0" text-anchor="end" class="ax">It got out</text></g>
<g data-at="g1" data-fx="fade" data-hide="1"><icon name="file-text" x="456" y="288" size="72" /></g>
<g data-at="g2" data-fx="fade" data-hide="1"><text x="400" y="28" text-anchor="end" font-weight="500">Email, with a password</text></g>
<g data-at="g2" data-fx="fade" data-hide="1"><icon name="file-text" x="456" y="-12" size="72" /></g>
<g data-at="start" data-fx="fade"><text x="840" y="500" text-anchor="middle" font-weight="500">Shared link</text></g>
<g data-at="g3" data-fx="fade"><text x="840" y="546" text-anchor="middle" class="ax">It got out</text></g>
<g data-at="g3" data-fx="fade" data-hide="1"><icon name="file-text" x="680" y="458" size="72" /></g>
```

Ready? [m0] The first email was stopped, [m1] and so was the USB stick, [m2] and so was the printer. [g1] Now the upload. When you go to a website, your browser locks everything that it sends. That's the encryption that we met two videos ago. So the guard can see where the file's going, and it can't see what's in it. It looks like anybody using a website. [g2] Now the email with the password. The guard knows there's a file, but it can't open it. So it doesn't find any numbers, and the rule's never broken. [g3] And the link? The guard didn't see anything. The file went from the cloud to Hugo's kitchen, and it never came near the office. So three got out. And in each case, the tool did just what it was told to do.

## A guard for each one (fix)

```screen
# Each gap has a different fix
[left 68]
table What got out | <What would have caught it
- @f1 The web upload | <@f1b Look inside web traffic, or watch on the laptop
- @f2 The file with a password | <@f2b Hold whatever the tool can't open
- @f3 The shared link | <@f3b Cloud DLP
- @f4 A photo of the screen | <@f4b A tool that reads words in pictures
[right]
image cloud-desk 1:1 w=350
```

What would've caught them? [f1] For the upload, [f1b] Larch can open its own web traffic at the edge of the network, check it, and lock it again. People should know that it's doing that, and it usually leaves banks and doctors alone. Or it can watch on the laptop, where the file isn't locked yet. [f2] For the password, [f2b] don't try to read it. Hold any file that the tool can't open, until a person has looked at it. [f3] And for the link, [f3b] you need cloud DLP, because that's where the file was. [f4] Here's one more for the exam. A photo of a list is a picture, and the tool won't find a number in it, [f4b] unless it can read words in pictures. So you can't buy one of these and be done. You have to ask where the file was when it got out, and who was standing there.

## Reading the report (report)

```screen
# Blocked 3 means it saw 3
[left 64]
list numbers
- @a1 Which ways out does it watch? ;; Compare that with the ways there are
- @a2 Do the rules match the data? ;; Check them against what Larch calls confidential
- @a3 Does it work? ;; Send a made-up file out each way
- @a4 Who reads the alerts? ;; @a5 ==Nobody did, until Monday==
[right]
image privacy-shredder-vault 1:1 w=390
```

So you're the auditor, and they hand you that report. What do you do with it? [a1] Ask which ways out the tool watches, and compare that with the ways there are. [a2] Ask if the rules cover everything that Larch calls confidential. [a3] Then test it. Make up a file of fake numbers, send it out each way, and see what happens. [a4] And ask who reads the alerts. Because security got one at 4:05, about somebody on his last day, and then two more. The first thing to get out went at 4:30. [a5] If somebody had read those alerts, there was time to shut his account. Nobody did, until Monday.

## Where was the file? (recap)

```screen
# It can stop only what it can see
buckets h=180
- @b1 ![two-key-encryption] It can see
  - @b2 What passes by it
  - @b3 What it can open
  - @b4 What it has a rule for
- @c1 ![siem-log-radar] It can't see
  - @c2 A way out that nobody watches
  - @c3 Anything that's locked
  - @c4 New data with no rule
```

So here's the whole idea. [b1] A data loss tool can see [b2] what passes by it, [b3] if it can open it, [b4] and if it's got a rule for it. [c1] It can't see [c2] a way out that nobody's watching, [c3] or a file that's locked, [c4] or a kind of data that nobody told it about. So when something gets out, start with one question. Where was the file when it left?

## One from the book (question)

Here's one from the chapter. Kingfisher has a guard on its network, and files are still leaving. Find out where the file is when it goes. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# The file never crosses the network
[left 38]
note @w1 Where they copy it ;; On a laptop, at home
note @w2 Where the guard is ;; At the office network
image servers 1:1 w=260
[right]
answers
- @x1 Network DLP rules that cover more kinds of sensitive customer data ;; More rules at a door they don't use
- @ok Endpoint DLP on the laptops, with rules for removable media
- @x2 Cloud DLP inside the company's file-sharing service ;; The file never goes to the cloud
- @x3 Full-disk encryption on each laptop's internal drive ;; For a lost laptop, not for its user
```

[w1] They copy the list to a USB drive, from a laptop, at home. [w2] And the guard's on the office network, so it isn't even in the same building. [x1] More rules for that guard won't help. It's still at the wrong door. [ok] You need one on the laptop, and that's endpoint DLP, with a rule for USB drives. [x2] A guard in the cloud doesn't help either, because the file doesn't go there. [x3] And encrypting the laptop's drive is a good idea, if the laptop gets stolen. But the salesperson has signed in, so to them, nothing's locked.

## Where to go next (outro)

So when a report says, blocked, 3, ask what it couldn't see. [links] The full chapter is free on cpabear.com, along with practice questions and a simulation on all of this. [next] In the next video, one customer signs up, and we'll follow her record until the day it's destroyed. We'll start with a real company that got rid of its old servers and hard drives. The SEC said that some of them turned up on an auction site. [date] See you there.
