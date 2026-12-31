---
number: 10.9
title: Simulation: // did they follow // their own response plan?
subtitle: Cobalt Ridge Manufacturing, and 38 gigabytes of drawings
bear: far
strip: How bad it was | The first day | The days after
links: This simulation, more like it, and the chapter
---

## Four hours, 35 minutes (hook)

```screen
# "Within the plan's 8-hour containment target"
svg h=390
<path d="M40 250H1600" fill="none" stroke="var(--text)" stroke-width="4" stroke-linecap="round" /><path d="M40 238V262" fill="none" stroke="var(--text)" stroke-width="4" stroke-linecap="round" /><text x="40" y="312" text-anchor="middle" class="ax">0</text><path d="M430 238V262" fill="none" stroke="var(--text)" stroke-width="4" stroke-linecap="round" /><text x="430" y="312" text-anchor="middle" class="ax">2</text><path d="M820 238V262" fill="none" stroke="var(--text)" stroke-width="4" stroke-linecap="round" /><text x="820" y="312" text-anchor="middle" class="ax">4</text><path d="M1210 238V262" fill="none" stroke="var(--text)" stroke-width="4" stroke-linecap="round" /><text x="1210" y="312" text-anchor="middle" class="ax">6</text><path d="M1600 238V262" fill="none" stroke="var(--text)" stroke-width="4" stroke-linecap="round" /><text x="1600" y="312" text-anchor="middle" class="ax">8</text><text x="40" y="376" class="ax">Hours after it was declared</text>
<rect data-at="b1" data-fx="grow" x="40" y="110" width="894" height="96" fill="var(--ahead)" /><g data-at="b1" data-fx="fade"><text x="64" y="171" font-weight="500">4 hours, 35 minutes</text></g>
<g data-at="b2" data-fx="fade"><path d="M1600 76V250" fill="none" stroke="var(--quiet)" stroke-width="6" stroke-linecap="round" /><text x="1600" y="48" text-anchor="end" class="ax">The target: 8 hours</text></g>
```

Cobalt Ridge had a break-in in April, and the security manager's written a report on how well the company followed its own plan. Here's one sentence. [b1] The server was cut off after 4 hours and 35 minutes, [b2] and the target was 8. So they made it, with time to spare. The time's right. You can check it. And the sentence is still wrong. What the attacker took was drawings that belong to Cobalt Ridge's customers, and the audit committee wants this report checked before anybody presents it. [title] You're the internal auditor. Let's work the whole simulation.

## What is on the screen (view)

```screen
# Each underlined part is a decision
[left 68]
shot exam-view.png
- @exh (until@open) box 38,400,1912,208 ;; 1
- @open (until@und) box 2010,230,936,1400 ;; 1
- @und box 188,1356,1552,100 ;; 2
[right]
list numbers
- @exh Exhibits ;; The plan, the ticket, and an evidence log
- @und The draft ;; Eight underlined parts
[full]
small Practice exam view. Not affiliated with or endorsed by the AICPA, NASBA, or Prometric.
```

Here it is, in our practice exam view. The link's below the video. [exh] There are three exhibits, [open] and each one opens beside the task. [und] The draft has eight underlined parts. Click one, and you get a list. You can keep it as it is, you can swap it for another version, or you can delete it. So you're looking for what's wrong, and you also have to leave alone what's right.

## What each exhibit is for (plan)

```screen
# A rule, a time, and an order
[left 68]
table Exhibit | <What to take from it
- @x1 Incident response plan | <How fast, and counted from when
- @x2 Ticket timeline | <When each thing really happened
- @x3 Evidence log | <What was saved, and in what order
note @d Declared and classified ;; April 7, 8:55 a.m.
[right]
image cicd-release-gate 1:1 w=370
```

[x1] The plan gives you the rules. For each one, write down two things: how long they've got, and what it's counted from. [x2] The ticket has the real times, on a 24-hour clock. [x3] And the evidence log shows what they saved from the server, and when. [d] One time matters more than all the others. At 8:55 on April 7, the incident was declared, and somebody gave it a level. Nearly every clock in the plan starts there.

## Your turn first (try)

```screen
# Try it before we work it
[left 58]
list numbers
- @go Open the simulation linked below the video
- @time Give yourself about 18 minutes
- @no Decide all eight before you open **Show Correct Answer**
[right]
countdown Come back when you're done
image two-key-encryption 1:1 w=280
```

Now try it yourself. [go] Open it from the link below. [time] Give it about 18 minutes, [no] and decide all eight before you look at the answers. [stop] Stop the video here, and come back when you're done. [pause 8]

## The level comes first (level)

```screen
strip done 1 @y1b Severity 1
# The plan asks what was taken, not how many servers
flow
- @q1 Was Restricted data taken? ;; 38 GB of customer drawings, confirmed at 8:55 | @y1 Yes > ==@y1b Severity 1==
- @q2 Does an attacker control something? | @y2 Yes > Severity 2
- @q3 (end) Only suspicious so far: Severity 3
```

Good, you're back. The first one is the level. The draft says Severity 2 was correct, because the attacker only got to one server. Does the plan say anything about how many servers? It doesn't. [q1] It asks if Restricted data was taken, and if that's been confirmed. The plan says that customer drawings are Restricted. And at 8:55, the analyst had confirmed that 38 gigabytes of them were gone. [y1] So that's a yes, [y1b] and it's Severity 1. [q2] Severity 2 is for when an attacker has an account or a system, [y2] and you haven't confirmed that the data's gone. [q3] And Severity 3 is only suspicious. So change this one. And be careful with everything after it, because the level decides how much time they had.

## Twenty minutes, or 63? (lead)

```screen
strip 2
# Count from where the plan counts
timeline 0..66 pad=170
- @t0 0 8:12 a.m. ;; The alert
- @t1 43 ^ 8:55 a.m. ;; Classified
- @t2 63 9:15 a.m. ;; The lead tells the CIO
- @g span green 43..63 20 minutes
- @w span gray row=2 0..63 63 minutes
note @r The plan ;; Within 30 minutes after it's classified
```

Next, the team lead had to tell the incident commander, who's the {CIO|C I O}. [t0] The alert came in at 8:12. [t1] It was classified at 8:55. [t2] And the lead told the {CIO|C I O} at 9:15. Is that on time? [w] From the alert, it's 63 minutes, and one of the choices says that it's late. [r] But the plan gives you 30 minutes after it's classified. [g] That's 20. So the draft's right, and you leave it alone. And the level doesn't change this one, because the rule's the same for Severity 1 and 2.

## Who else is reading? (channel)

```screen
strip 2
# They planned it where the attacker could read it
svg h=470
<g data-at="t1" data-fx="fade"><icon name="users" x="210" y="20" size="96" /><text x="210" y="170" text-anchor="middle" font-weight="500">The team</text><text x="210" y="218" text-anchor="middle" class="ax">Writing until 5 p.m.</text></g>
<g data-at="t1" data-fx="fade"><icon name="mail" x="800" y="20" size="96" /><text x="800" y="170" text-anchor="middle" font-weight="500">Email and chat</text></g>
<road y="68" from="300" to="710" data-at="t1" />
<g data-at="t0" data-fx="fade"><icon name="venetian-mask" x="1420" y="20" size="96" /><text x="1420" y="170" text-anchor="middle" font-weight="500">The attacker</text><text x="1420" y="218" text-anchor="middle" class="ax">Found in the console at 9:40</text></g>
<road y="68" from="1330" to="890" data-at="t0" />
<g data-at="t2" data-fx="fade"><icon name="smartphone" x="800" y="300" size="96" /><text x="880" y="362" font-weight="500">Company phones, and an outside app</text></g>
<path data-at="t2" data-fx="draw" d="M210 250V348H730" fill="none" stroke="var(--green)" stroke-width="6" stroke-linecap="round" stroke-dasharray="2 16" />
```

Now the email. The draft says that the email system never went down, so it was right to use it. [t0] But look at 9:40. The analyst finds that the attacker has signed in to the console that runs the company's email. [t1] And from 10:05 until 5 in the afternoon, the team's writing emails and chat messages about how to get rid of them. The plan doesn't ask if email's working. It asks if there's any sign that an attacker can get to it. [t2] If there is, you move at once, to an outside messaging app on company phones. One of the choices says that it was only the console, and not anybody's mailbox. But any sign is enough. So this one changes, too.

## The same bar again (contain)

```screen
strip 2
# The time was right, and the target was wrong
svg h=390
<path d="M40 250H1600" fill="none" stroke="var(--text)" stroke-width="4" stroke-linecap="round" /><path d="M40 238V262" fill="none" stroke="var(--text)" stroke-width="4" stroke-linecap="round" /><text x="40" y="312" text-anchor="middle" class="ax">0</text><path d="M430 238V262" fill="none" stroke="var(--text)" stroke-width="4" stroke-linecap="round" /><text x="430" y="312" text-anchor="middle" class="ax">2</text><path d="M820 238V262" fill="none" stroke="var(--text)" stroke-width="4" stroke-linecap="round" /><text x="820" y="312" text-anchor="middle" class="ax">4</text><path d="M1210 238V262" fill="none" stroke="var(--text)" stroke-width="4" stroke-linecap="round" /><text x="1210" y="312" text-anchor="middle" class="ax">6</text><path d="M1600 238V262" fill="none" stroke="var(--text)" stroke-width="4" stroke-linecap="round" /><text x="1600" y="312" text-anchor="middle" class="ax">8</text><text x="40" y="376" class="ax">Hours after it was declared</text>
<rect data-at="b1" data-fx="grow" x="40" y="110" width="894" height="96" fill="var(--ahead)" /><g data-at="b1" data-fx="fade"><text x="64" y="171" font-weight="500">4 hours, 35 minutes</text></g>
<g data-at="b2" data-fx="fade"><path d="M1600 76V250" fill="none" stroke="var(--quiet)" stroke-width="6" stroke-linecap="round" /><text x="1600" y="48" text-anchor="end" class="ax">Severity 2: 8 hours</text></g>
<g data-at="b3" data-fx="fade" data-hide="1"><path d="M820 76V250" fill="none" stroke="var(--green)" stroke-width="6" stroke-linecap="round" /><text x="820" y="48" text-anchor="middle" font-weight="500">Severity 1: 4 hours</text></g>
```

Here's the sentence from the beginning. [b1] They declared it at 8:55, and they disconnected the server at 1:30 in the afternoon. That's 4 hours and 35 minutes, just like it says. [b2] The 8 hours is in the plan, too. It's for Severity 2. [b3] For Severity 1, it's 4. So they were 35 minutes late. That's what one wrong level does. It doesn't only make one sentence wrong. It hides a missed deadline somewhere else.

## Memory first (evidence)

```screen
strip done 2 @i Two stay, and two change
# They saved the evidence before they pulled the plug
svg h=270
<trail y="126" stops="m1 230, m2 800, m3 1400" />
<g data-at="m1" data-fx="fade"><icon name="cpu" x="230" y="14" size="76" /><text x="230" y="198" text-anchor="middle" font-weight="500">Memory</text><text x="230" y="250" text-anchor="middle" class="ax">12:10 p.m.</text></g>
<g data-at="m2" data-fx="fade"><icon name="hard-drive" x="800" y="14" size="76" /><text x="800" y="198" text-anchor="middle" font-weight="500">Disks</text><text x="800" y="250" text-anchor="middle" class="ax">12:45 p.m.</text></g>
<g data-at="m3" data-fx="fade"><icon name="unplug" x="1400" y="14" size="76" /><text x="1400" y="198" text-anchor="middle" font-weight="500">Disconnected</text><text x="1400" y="250" text-anchor="middle" class="ax">1:30 p.m.</text></g>
note @h Fingerprint and custody form ;; Both there, for both items
note @i First step at 12:10 ;; @i2 3 hours and 15 minutes after it was declared
```

The next one's about evidence. The plan says to save it before anybody disconnects the server. So check the order. [m1] They copied the memory at 12:10. That goes first, because it's gone the moment you switch the machine off. [m2] Then they copied the disks, starting at 12:45. [m3] And at 1:30, they disconnected it. [h] Each copy has its hash written down, which is its fingerprint, and a form that's signed every time it changes hands. So the draft's right again. You leave it. Now, this next part is mine. It isn't in the draft, or in the answers. Is that why they were late? [i] They didn't start until 12:10, [i2] and that's more than three hours in. The copying itself was done in 70 minutes. By those times, if they'd started an hour sooner, they could've had the evidence, and made the 4 hours, too.

## Three days for one phone call (insurer)

```screen
strip 3
# The insurer heard two days late
timeline 0..78 pad=190
- @a0 0 April 7, 8:55 a.m. ;; Declared
- @a1 24 ^ April 8, 8:55 a.m. ;; The deadline
- @a2 74 April 10, 11:00 a.m. ;; Insurer told
- @s span green 0..24 24 hours
- @s2 span gray row=2 0..74 74 hours
```

Now the days after. [a0] It was declared on April 7. [a1] The plan says to tell the insurance company within 24 hours, [s] so that's 8:55 the next morning. [a2] They told it on April 10, at 11. [s2] That's three days and two hours, or 74 hours. The draft says that's fine, as long as nobody's filed a claim. The plan doesn't say that, and a policy usually wants to hear from you promptly. If you're late, it may not pay. There's a choice with 72 hours in it, too. You know that number. It's the GDPR's, and it isn't in this plan.

## One that does not belong (tabletop)

```screen
strip 3
# Is this sentence a finding at all?
[left 54]
text "Because the response team handled this incident well, the tabletop exercise planned for this year will be dropped."
image privacy-shredder-vault 1:1 w=260
[right]
note @c1 What it is ;; A decision about the future
note @c2 What the section's for ;; Did they follow the plan?
note @c3 What to do ;; ==@c4 Delete it==
```

Read this one twice. [c1] It's a decision about next time. [c2] And this part of the report is only for one thing, and that's whether they followed the plan. There are two other versions in the list, a smaller exercise, and one every third year. They have the same problem. And they all start by saying that the team handled it well. You've just found three things that they missed, and a level that was wrong. [c3] So don't look for the best version. [c4] Take it out.

## Fourteen days (lessons)

```screen
strip done 3 @e3 Two change, and one goes
# July is too late to learn from April
[left 64]
eq @e1 April 14 | @e2 + 14 days | @e3 = **April 28**
note @j The draft ;; At the quarterly meeting in July
note @k The plan ;; Within 14 days after it's closed, and then to the audit committee
[right]
image conveyor 1:1 w=390
```

And the last one. [j] The draft says that they'll meet in July, and talk about what they learned. [k] The plan says within 14 days after the incident's closed. [e1] It was closed on April 14, [e2] so add 14, [e3] and it's April 28. One choice counts the 14 days from when the audit committee gets the report. It's the same trick as the 63 minutes, the right number from the wrong day.

## What you would still ask (report)

```screen
# The ticket raises questions that nobody asked you
[left 68]
table What the exhibits show | <What I would ask
- @p1 A stolen login, found April 7 | <Did it still work until April 9?
- @p2 The drawings were the customers' | <Who told the customers?
- @p3 The security manager wrote the report | <Who else checked it?
[right]
image three-gates 1:1 w=350
```

That's all eight. Two stay, five change, and one goes. The simulation stops there. But I'd still ask three things, and these are mine, so there's no answer key for them. [p1] They found the stolen login on the 7th, and the ticket says that access was removed on the 9th. What could the attacker still do for those two days? [p2] The drawings belonged to customers, and nothing here says that anybody's told them. [p3] And the person who wrote that it went well is the security manager. So somebody else has to check it, and that's you.

## The habits to keep (recap)

```screen
# Four habits for any response plan
[left 66]
recap
- @r1 Settle the level first | @r1b Some limits depend on it
- @r2 Find what starts the clock | @r2b Declared, classified, or closed
- @r3 Check the limit, not only the time | @r3b 4 hours, and not 8
- @r4 Ask if it belongs | @r4b Some answers are "delete"
[right]
image filing-cabinet 1:1 w=360
```

Here's what to keep for the next one. [r1] Settle the level first, [r1b] because some of the limits depend on it. [r2] For each deadline, find what starts the clock. [r2b] It might be when it's declared, or classified, or closed. [r3] Check the limit, and not only the time. [r3b] The 4 hours and 35 minutes was right all along. [r4] And ask if the sentence belongs there, [r4b] because sometimes the right answer is to take it out.

## Where to go next (outro)

So a report can have every time right, and still be wrong about what they mean. [links] This simulation's free on cpabear.com, along with others on protecting data, and the full chapter. [next] In the next video, a payroll company gets four messages on a Monday morning. All of them ask for a {SOC|sock} report, and each of them needs a different one. [date] See you there.
