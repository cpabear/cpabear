---
number: 8.4
title: The stages of an attack: // Target, 2013
subtitle: Six stages, and what could have ended each one
bear: camera
question: MCQ-ISC-00445
strip: Reconnaissance | Gaining access | Escalation | Maintaining | Exploitation | Covering tracks
links: Threats and Attacks: the chapter, its practice questions, and a simulation
years: as recorded
---

## The alarm was right (hook)

```screen
# The alarm rang, and it was right
svg h=280
<g data-at="d1" data-fx="fade"><icon name="bell-ring" x="230" y="0" size="140" /><text x="230" y="208" text-anchor="middle" font-weight="500" style="font-size:44px">November 30</text><text x="230" y="262" text-anchor="middle" class="ax">An alarm goes off</text></g>
<road y="70" from="370" to="700" data-at="d2" />
<g data-at="d2" data-fx="fade"><icon name="credit-card" x="840" y="0" size="140" /><text x="840" y="208" text-anchor="middle" font-weight="500" style="font-size:44px">December 2</text><text x="840" y="262" text-anchor="middle" class="ax">Card data reportedly leaves</text></g>
<road y="70" from="980" to="1290" data-at="d3" />
<g data-at="d3" data-fx="fade"><icon name="landmark" x="1430" y="0" size="140" /><text x="1430" y="208" text-anchor="middle" font-weight="500" style="font-size:44px">December 12</text><text x="1430" y="262" text-anchor="middle" class="ax">Target finds out</text></g>
```

It's the Saturday after Thanksgiving in 2013, in the middle of the holiday shopping. [d1] At Target, an alarm goes off. The security software has found something on a server that shouldn't be there. That's according to Bloomberg Businessweek, and it says that the security team didn't react. [d2] Two days later, customers' card numbers reportedly start to leave, and it goes on for about two weeks. [d3] And on December 12, the Justice Department gets in touch. Target's own people told Congress that they didn't know until then. [title] In this video, we'll follow that attack through its six stages, and at each one, we'll ask what could've ended it.

## Who says so (source)

```screen
# Most of this is "reportedly"
[left 54]
doc @p1 The 2013 Target data breach ;; Senate staff report, March 2014
- @p2 Card accounts | 40 million
- @p3 Other details | Up to 70 million
[right]
note @p4 What it was built from ;; News reports and experts
note @p5 What it wants to show ;; The chances that were missed
image firewall-shield-wall 1:1 w=280
```

First, how do we know any of this? [p1] In March 2014, the majority staff of a Senate committee wrote a report on it. [p2] About 40 million card accounts were exposed, [p3] and names, addresses, and phone numbers for up to 70 million customers. [p4] The staff worked from news stories, and from what security experts had found. They say themselves that the whole story might not be known yet. So you're going to hear "appears" and "reportedly" a lot, and you should. [p5] What they wanted to know is where somebody could've stopped it. That's our question, too.

## Before anybody touched anything (recon)

```screen
strip done 1 @s3 Less in public
# It may have started with pages open to anyone
[left 50]
svg h=430
<g data-at="s1" data-fx="fade"><rect x="0" y="90" width="400" height="330" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" /><g style="font-family:'Source Serif 4',serif"><text x="36" y="156" font-weight="500">Supplier portal</text><path class="gr" d="M36 184H364" /></g><path d="M36 232H360" stroke="var(--ahead)" stroke-width="7" stroke-linecap="round" fill="none" /><path d="M36 276H300" stroke="var(--ahead)" stroke-width="7" stroke-linecap="round" fill="none" /><path d="M36 320H340" stroke="var(--ahead)" stroke-width="7" stroke-linecap="round" fill="none" /><path d="M36 364H250" stroke="var(--ahead)" stroke-width="7" stroke-linecap="round" fill="none" /><rect x="300" y="0" width="440" height="330" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" /><g style="font-family:'Source Serif 4',serif"><text x="336" y="66" font-weight="500">Facilities pages</text><path class="gr" d="M336 94H704" /></g><path d="M336 142H690" stroke="var(--ahead)" stroke-width="7" stroke-linecap="round" fill="none" /><path d="M336 186H610" stroke="var(--ahead)" stroke-width="7" stroke-linecap="round" fill="none" /><path d="M336 230H660" stroke="var(--ahead)" stroke-width="7" stroke-linecap="round" fill="none" /><path d="M336 274H570" stroke="var(--ahead)" stroke-width="7" stroke-linecap="round" fill="none" /></g><g data-at="s1+0.5" data-fx="fade" data-hide="1"><icon name="search" x="690" y="260" size="150" /></g>
[right]
note @s2 What the report says ;; The attacker may have just searched
note @s3 What could help ;; Put less in public
image broken-pipe 1:1 w=280
--- @a0
strip done 2 @a4 A second factor
# They reportedly came in through a contractor
[left 48]
image @a1 dark-office 1:1 w=430
[right]
note @a2 What was stolen ;; A contractor's sign-in
note @a3! What could have ended it ;; ==@a4 A second factor== at sign-in
```

[s1] The first stage is reconnaissance, which is just gathering information. A security reporter named Brian Krebs looked into this. [s2] According to Krebs, the attacker may have found out about Target's contractors with a simple internet search. When Krebs wrote about it, there were pages for suppliers, and pages about managing the buildings, and anybody could open them. It's hard to catch somebody who's only reading. [s3] So the best you can do is put less out there. [a0] Stage two is gaining access, and they reportedly didn't start with Target at all. [a1] They started with a small heating and cooling company in Pennsylvania. Reports say that somebody there got an email with malware in it. [a2] That company had a sign-in to Target's network, for things like sending its bills, and the attackers reportedly stole it. Now, what would've made that sign-in useless? [pause 1.5] [a3] Target could've asked for a second factor, [a4] like a code sent to a phone. According to somebody who used to manage vendors at Target, it rarely asked its low-level contractors for one.

## From the edge to the inside (escalate)

```screen
strip done 3 @e4 No defaults
# How did a contractor's sign-in get so far?
svg h=270
<g data-at="e1" data-fx="fade"><icon name="key-round" x="230" y="0" size="140" /><text x="230" y="208" text-anchor="middle" font-weight="500" style="font-size:44px">One vendor's sign-in</text><text x="230" y="262" text-anchor="middle" class="ax">At the edge of the network</text></g>
<road y="70" from="370" to="700" data-at="e2" />
<g data-at="e2" data-fx="fade"><icon name="circle-question-mark" x="840" y="0" size="140" /><text x="840" y="208" text-anchor="middle" font-weight="500" style="font-size:44px">Unclear exactly how</text><text x="840" y="262" text-anchor="middle" class="ax">Maybe a default account</text></g>
<road y="70" from="980" to="1310" data-at="e2+0.8" />
<g data-at="e2+0.8" data-fx="fade"><icon name="server" x="1450" y="0" size="140" /><text x="1450" y="208" text-anchor="middle" font-weight="500" style="font-size:44px">Deeper systems</text><text x="1450" y="262" text-anchor="middle" class="ax">Inside the network</text></g>
note @e3 What could have ended it ;; ==@e4 Get rid of the default accounts== that nobody needs
```

So now they can probably sign in where the bills go. That's a long way from the cards. [e1] Stage three is escalation of privileges. You start with an ordinary account, and you end up with one that can do more. [e2] And the report says that it's unclear exactly how they did it. They may have used a default account, one that comes with a piece of software when you buy it. [e3] If that's right, then there was a simple answer. [e4] Change the default accounts, or get rid of the ones that you don't need. You might remember that one from the card industry's own list of requirements.

## They stayed for more than a month (stay)

```screen
strip done 4 @k5 A strong firewall
# Changing one password does not end it
svg h=290
<icon name="globe" x="200" y="30" size="170" /><text x="200" y="262" text-anchor="middle" font-weight="500" style="font-size:44px">The internet</text>
<building x="1180" y="0" width="500" height="196" data-at="k0" />
<icon name="server" x="1430" y="74" size="100" /><text x="1430" y="262" text-anchor="middle" font-weight="500" style="font-size:44px">The card data</text>
<road y="116" from="350" to="1120" data-at="k1" />
<g data-at="k1" data-fx="fade" data-hide="1"><text x="735" y="66" text-anchor="middle" font-weight="500">More than a month</text></g>
[left 54]
note @k3 What it usually looks like ;; ==@k4 A new account, or a hidden program==
[right]
note @k5 What could have ended it ;; A strong firewall in between
```

[k0] Stage four is maintaining access. It means that they can come back tomorrow. [k3] Usually, somebody leaves a hidden program behind, or makes a new account with a boring name. [k4] So when you find the stolen password and change it, you feel better, and they're still in. We don't know exactly how it was done at Target. [k1] But the report says that they had access for over a month, and that there was a line open, from the internet to the part of the network that held the card data. [k5] So this is where a strong firewall could've helped, one that doesn't let an inside server talk to just anybody.

## Across to the registers (move)

```screen
strip 5
# A wall between these two might have ended it
svg h=300
<g data-at="n1" data-fx="fade"><rect x="0" y="0" width="720" height="230" fill="var(--building)" /><icon name="file-text" x="360" y="45" size="140" /><text x="360" y="292" text-anchor="middle" font-weight="500" style="font-size:44px">Vendors send their bills</text></g>
<g data-at="n2" data-fx="fade"><rect x="960" y="0" width="720" height="230" fill="var(--building)" /><icon name="credit-card" x="1320" y="45" size="140" /><text x="1320" y="292" text-anchor="middle" font-weight="500" style="font-size:44px">Customers' card data</text></g>
<road y="116" from="740" to="940" data-at="n2+0.5" />
<path data-at="n4" data-fx="draw" data-d="0.6" d="M840 0V230" fill="none" stroke="var(--green)" stroke-width="10" pathLength="1000" style="stroke-dasharray:1000 1000" />
note @n3 What the report says ;; Target appears not to have ==@n5 kept its most sensitive systems apart==
--- @c0
strip done 5 @c8 Answer the alarm
# Count the chances to stop it
svg h=285
<path d="M60 150H1621" stroke="var(--text)" stroke-width="4" fill="none" />
<g data-at="c1" data-fx="fade"><circle cx="60" cy="150" r="11" fill="var(--text)" /><text x="46" y="218" text-anchor="start" font-weight="500">Nov 12</text><text x="46" y="268" text-anchor="start" class="ax">Inside</text></g>
<g data-at="c2" data-fx="fade"><circle cx="202" cy="150" r="11" fill="var(--text)" /><text x="211.9" y="218" text-anchor="start" font-weight="500">Nov 15</text><text x="211.9" y="268" text-anchor="start" class="ax">A few registers</text></g>
<g data-at="c3" data-fx="fade"><circle cx="817" cy="150" r="11" fill="var(--text)" /><icon name="bell-ring" x="816.8" y="34" size="84" /></g>
<g data-at="c4" data-fx="fade"><circle cx="911" cy="150" r="11" fill="var(--text)" /><icon name="bell-ring" x="911.4" y="34" size="84" /><text x="931.4" y="218" text-anchor="end" font-weight="500">Nov 28 and 30</text><text x="931.4" y="268" text-anchor="end" class="ax">Most registers</text></g>
<g data-at="c5" data-fx="fade"><circle cx="1006" cy="150" r="11" fill="var(--text)" /><icon name="bell-ring" x="1006" y="34" size="84" /><text x="994" y="218" text-anchor="start" font-weight="500">Dec 2</text><text x="994" y="268" text-anchor="start" class="ax">Data leaves</text></g>
<g data-at="c6" data-fx="fade"><circle cx="1479" cy="150" r="11" fill="var(--text)" /><icon name="landmark" x="1479" y="34" size="84" /><text x="1479" y="218" text-anchor="middle" font-weight="500">Dec 12</text><text x="1479" y="268" text-anchor="middle" class="ax">Target finds out</text></g>
note @c7 Target appears not to have responded ;; ==@c8 Every alert needs a person==, and a deadline
small Dates as reported by news and security firms, in the Senate staff report
```

Stage five is network exploitation. They move through the network to what they came for, and they take it. [n1] Think about where they came in, with the bills, [n2] and where they ended up, with the cards. [n3] The report says they appear to have moved from one to the other. It says this suggests that Target didn't properly keep its most sensitive systems apart. [n5] So a wall [n4] right here might've ended it. [c0] Now put it on a calendar. [c1] The New York Times says that they got into the network on November 12. [c2] Three days later, they were reportedly on a few of the registers. [c3] Around the 28th, the antivirus software noticed something. [c4] On the 30th, there was another alert, and by then, they were on most of the registers. [c5] And there was more on December 2, the day that the data started to leave. [pause 1] [c6] And here's the day that the Justice Department got in touch. So how many times did somebody have a chance? [c7] According to Bloomberg, the software could've deleted it by itself, but the team hadn't allowed that. The report says it's possible that the team took it for a false alarm, if the system went off all the time. That happens. [c8] But then the control you're missing isn't another alarm. It's a person who has to answer it.

## The stage that nobody wrote about (tracks)

```screen
strip done 6 @g2 Logs elsewhere
# Whoever controls the server controls its log
small An example from Bear Co., not from Target
svg h=310
<g data-at="g1" data-fx="fade"><rect x="0" y="0" width="760" height="306" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" /><g style="font-family:'Source Serif 4',serif"><text x="40" y="66" font-weight="500">Bear Co.'s server</text><text x="720" y="66" text-anchor="end" class="ax">Its own log</text><path class="gr" d="M40 96H720" /></g></g>
<g data-at="g2" data-fx="fade"><rect x="920" y="0" width="760" height="306" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" /><g style="font-family:'Source Serif 4',serif"><text x="960" y="66" font-weight="500">The log server</text><text x="1640" y="66" text-anchor="end" class="ax">Run by other people</text><path class="gr" d="M960 96H1640" /></g></g>
<rect data-at="g5" data-fx="sweep" data-hide="1" x="955" y="259.4" width="348" height="14.8" fill="var(--marker)" />
<g data-at="g1" data-fx="fade"><text x="40" y="152" style="font-family:'JetBrains Mono',monospace">2:07  Signed in</text></g>
<g data-at="g2" data-fx="fade"><text x="960" y="152" style="font-family:'JetBrains Mono',monospace">2:07  Signed in</text></g>
<g data-at="g1" data-fx="fade"><text x="40" y="212" style="font-family:'JetBrains Mono',monospace">2:12  Files copied</text></g>
<g data-at="g2" data-fx="fade"><text x="960" y="212" style="font-family:'JetBrains Mono',monospace">2:12  Files copied</text></g>
<g data-at="g4" data-fx="fade" data-hide="1"><text x="960" y="272" style="font-family:'JetBrains Mono',monospace">2:41  Log cleared</text></g>
<g data-at="g3" data-fx="fade" data-hide="1"><rect x="30" y="112" width="700" height="118" fill="#ffffff" /><text x="40" y="272" class="ax">Wiped</text></g>
<road y="153" from="784" to="896" data-at="g2" />
note @g6! What to look for ;; A log that was cleared, or ==@g7 one that went quiet==
```

The last stage is covering tracks. The report doesn't say that anybody erased a log at Target, so let's not pretend. Here's a different company, Bear Co., to show what it looks like. [g1] Bear's server keeps a log of what happens on it. [g3] But somebody who controls that server can wipe it. [g2] So each line should also go somewhere else, the moment that it's written, to a log server that other people run. And look at that one. [pause 1.5] [g4] It's got one more line than the other. [g5] It wrote down that the log was cleared. [g6] So set an alert for that, [g7] and for any server that suddenly stops sending anything.

## It had passed (passed)

```screen
# Two months earlier, it was certified
[left 52]
note @f1 September 2013 ;; Target is certified under PCI DSS
note @f2 What it had ;; Firewalls, alarms, and more
[right]
note @f3 What to ask for ;; Last month's alerts
note @f4 And for each one ;; ==@f5 Who looked, and what they did==
image card 1:1 w=280
```

Now here's what should bother an auditor. [f1] In September 2013, Target was certified as compliant with the card industry's standard, PCI DSS. Its chief financial officer told the Senate that. [f2] The same testimony listed what they had in place: firewalls, malware detection, intrusion detection, and more. It wasn't enough. So if you only ask whether there's an alarm, the answer is yes. [f3] Ask for last month's alerts instead. [f4] Pick a few of them, [f5] and find out who looked at each one, when, and what they did.

## Name the stage (recap)

```screen
# Six stages, and each one is a chance to stop it
[left 68]
recap
- @r1 Reconnaissance | Looks around
- @r2 Gaining access | Gets in
- @r3 Escalation of privileges | Gets more power
- @r4 Maintaining access | Makes sure to come back
- @r5 Network exploitation | Goes to the data, and takes it
- @r6 Covering tracks | Cleans up
[right]
image three-gates 1:1 w=340
--- @y0
# The Cyber Kill Chain has seven steps
[left 50]
list numbers
- @y1 Reconnaissance
- @y1 Weaponization
- @y1 Delivery
- @y1 Exploitation
[right]
list numbers from=5
- @y1 Installation
- @y1 Command and control
- @y1 Actions on objectives
[full]
note @y2 It's the same story, cut in different places ;; Most of it happens ==@y3 before anything is stolen==
```

So here are the six. [r1] They look around, [r2] they get in, [r3] they get more power, [r4] and they make sure they can come back. [r5] They go and get what they came for, [r6] and they clean up. [y0] On the exam, you might also see the Cyber Kill Chain, from Lockheed Martin. That's the one that this report used. [y1] It has seven steps, and building the malware is one of them, and so is sending it. [y2] But it's the same story, [y3] and either way, there are a lot of steps before anything's stolen. The best line in the report is about that. The attacker has to finish every step. You only have to stop one.

## One from the book (question)

Here's one from the chapter. It walks through a few stages, and then it asks about just one part. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# The password was changed, and they still got in
[left 44]
note @q1 What the new account does ;; Survives a password reset
note @q2 What it reaches ;; Nothing new
image phone-tower 1:1 w=260
[right]
answers
- @ok Maintaining access
- @x1 Gaining access ;; That was the stolen password
- @x2 Escalation of privileges ;; That was the unpatched flaw
- @x3 Network exploitation ;; It doesn't reach anything new
```

[q1] Look at what the new account and the hidden program do. The help desk changes the password, and it doesn't matter. [ok] That's maintaining access. [x1] They'd already gained access, with the password from the phishing. [x2] And they'd already escalated, when they used the flaw to get administrator rights. [q2] The new account doesn't get them anywhere that they couldn't already go. [x3] So it isn't network exploitation, either. It's there so that they can come back.

## Where to go next (outro)

So if you ever test an alarm, don't only ask whether it rings. Ask who's supposed to come. [links] The full chapter is free on cpabear.com, along with practice questions, and a simulation on these stages. [next] In the next video, we'll draw a map of one company, and every way into it. Then we'll put a different kind of attacker at each door. [date] See you there.
