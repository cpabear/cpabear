---
number: 9.4
title: Equifax, 2017: one missed patch, // and every layer behind it
subtitle: A real case of defense in depth
bear: lantern
question: MCQ-ISC-00477
---

## It was not only the patch (hook)

```screen
# One known weakness, and five chances to stop it
[left 46]
big @n 145.5 million people ;; At least that many, at Equifax in 2017
text @p There was a patch for it
[right]
image five-doors 4:3 ;; A long office corridor with five doors in a row, each left standing open a little, and a room full of filing cabinets at the far end
[full]
small Source: U.S. Government Accountability Office, GAO-18-559, August 2018
```

In 2017, attackers got into Equifax, one of the companies that keep your credit history. [n] They reached the personal information of at least 145.5 million people. [p] They came in through a weakness that was already public, and there was a patch for it. So it's easy to say that somebody forgot a patch, and leave it there. But there were more controls behind that one, and every one of them had a chance to stop this, or at least to notice. [title] In this video, we'll go through them one at a time, using the government's own report, and see which control would have caught each problem.

## Layers (layers)

```screen
# Defense in depth: different layers, one behind another
svg h=520
<icon name="globe" x="90" y="154" size="72" /><text x="90" y="430" text-anchor="middle">Internet</text>
<icon name="database" x="1610" y="154" size="72" /><text x="1610" y="430" text-anchor="middle">Data</text>
<g data-at="l1" data-fx="fade"><bar x="300" y="10" width="60" height="360" lines="4" class="gray" /><text x="330" y="430" text-anchor="middle">Patching</text><text x="330" y="476" text-anchor="middle" class="ax">Fixes</text></g>
<g data-at="l2" data-fx="fade"><bar x="570" y="10" width="60" height="360" lines="4" class="gray" /><text x="600" y="430" text-anchor="middle">Scanning</text><text x="600" y="476" text-anchor="middle" class="ax">Looks</text></g>
<g data-at="l3" data-fx="fade"><bar x="840" y="10" width="60" height="360" lines="4" class="gray" /><text x="870" y="430" text-anchor="middle">Inspection</text><text x="870" y="476" text-anchor="middle" class="ax">Watches</text></g>
<g data-at="l4" data-fx="fade"><bar x="1110" y="10" width="60" height="360" lines="4" class="gray" /><text x="1140" y="430" text-anchor="middle">Segmentation</text><text x="1140" y="476" text-anchor="middle" class="ax">Separates</text></g>
<g data-at="l5" data-fx="fade"><bar x="1380" y="10" width="60" height="360" lines="4" class="gray" /><text x="1410" y="430" text-anchor="middle">Encryption</text><text x="1410" y="476" text-anchor="middle" class="ax">Hides</text></g>
```

First, the idea. You never trust one control to do the whole job. You put several of them between the internet and your data, so when one fails, the next one's still there. That's called defense in depth. [l1] Patching fixes the weaknesses that you know about. [l2] Scanning goes looking for the ones that you missed. [l3] Inspection watches what goes in and out. [l4] Segmentation divides the network into parts, so that getting into one doesn't get you into the rest. [l5] And encryption makes the data useless to anybody without the key. Notice that they're all different. Two copies of the same firewall would fail in the same way, on the same day. Now let's see how each of these did.

## The notice and the scan (patch)

```screen
# The warning did not reach the right people
timeline 0..143 pad=150
- @mar 0 March 8 ;; Weakness made public
- @may 66 May 13 ;; Data starts to leave
- @jul 143 July 29 ;; Found
- @days span green 66..143 About 76 days
[left 50]
note @list Patching ;; @list The notice went to an old list
[right]
note @scan Scanning ;; @scan It missed the dispute site
--- @fix
# A patch is not done until somebody checks
[left 50]
list numbers
- @x1 List every system
- @x2 Give each one an owner
- @x3 Set a deadline
- @x4 Check that the patch is on
[right]
image who-answered 4:3 ;; An IT manager at a whiteboard goes down a list of computers, each with a name beside it, and stops at the one row with no name
```

[mar] On March 8, a government team warned the public about a weakness in a common piece of web software. Equifax got the notice, and passed it on to its system administrators. [list] But Equifax officials told the {GAO|G A O} that the list of people to send it to was out of date. The people who should have installed the patch never got the notice. [scan] About a week later, the company scanned its network. That's the second layer, and it's a good one. But the scan didn't find the weakness on the website where people dispute their credit reports. [may] On May 13, attackers began to take data through that site. [jul] Nobody found them until July 29. [days] That's about 76 days. [fix] So what would have caught this? Not a better email. [x1] You need a list of every system, [x2] with an owner for each one, [x3] and a deadline that depends on how serious the weakness is. [x4] And then somebody has to check that the patch is really on. If one owner never answers, that's your warning. Nobody has to wait for the scan.

## The device that could not see (inspect)

```screen
# The control was there, and it was not working
timeline 0..12.5 pad=170
- @exp 0 About 10 months before ;; A certificate expires
- @in 10 w=330 May 13 ;; Data starts to leave
- @fnd 12.5 w=330 July 29 ;; Certificate replaced
- @blind span green 0..12.5 Encrypted traffic is not inspected
[full]
text @watch Who would notice if a control stopped working?
```

The next layer was watching the traffic. Equifax had a device that inspected its network traffic for signs of an attack. To look inside encrypted traffic, the device needed a digital certificate. [exp] And that certificate had expired, about 10 months before the breach. [blind] So all that time, encrypted traffic went through without being inspected. [in] That includes everything that left from May on. [fnd] Then, on July 29, somebody doing a routine check found the problem and replaced the certificate. The device started to work again, and the signs of an intrusion were right there. Think about that for a second. The company had bought the right control, and installed it. It just wasn't on. [watch] So here's a question for any control that watches something. Who would notice if it stopped? You want a list of certificates with the dates that they expire, and an alarm that goes off when the device goes quiet.

## Three databases, then 48 more (inside)

```screen
# Nothing kept one website away from the rest
svg h=330
<g data-at="d3" data-fx="fade"><circle cx="40" cy="60" r="15" fill="var(--text)" /><circle cx="90" cy="60" r="15" fill="var(--text)" /><circle cx="140" cy="60" r="15" fill="var(--text)" /><text x="22" y="140" font-weight="600">3 databases</text><text x="22" y="186" class="ax">For the dispute site</text></g>
<g data-at="d48" data-fx="fade"><circle cx="578" cy="60" r="15" fill="var(--green)" /><circle cx="628" cy="60" r="15" fill="var(--green)" /><circle cx="678" cy="60" r="15" fill="var(--green)" /><circle cx="728" cy="60" r="15" fill="var(--green)" /><circle cx="778" cy="60" r="15" fill="var(--green)" /><circle cx="828" cy="60" r="15" fill="var(--green)" /><circle cx="878" cy="60" r="15" fill="var(--green)" /><circle cx="928" cy="60" r="15" fill="var(--green)" /><circle cx="978" cy="60" r="15" fill="var(--green)" /><circle cx="1028" cy="60" r="15" fill="var(--green)" /><circle cx="1078" cy="60" r="15" fill="var(--green)" /><circle cx="1128" cy="60" r="15" fill="var(--green)" /><circle cx="1178" cy="60" r="15" fill="var(--green)" /><circle cx="1228" cy="60" r="15" fill="var(--green)" /><circle cx="1278" cy="60" r="15" fill="var(--green)" /><circle cx="1328" cy="60" r="15" fill="var(--green)" /><circle cx="578" cy="110" r="15" fill="var(--green)" /><circle cx="628" cy="110" r="15" fill="var(--green)" /><circle cx="678" cy="110" r="15" fill="var(--green)" /><circle cx="728" cy="110" r="15" fill="var(--green)" /><circle cx="778" cy="110" r="15" fill="var(--green)" /><circle cx="828" cy="110" r="15" fill="var(--green)" /><circle cx="878" cy="110" r="15" fill="var(--green)" /><circle cx="928" cy="110" r="15" fill="var(--green)" /><circle cx="978" cy="110" r="15" fill="var(--green)" /><circle cx="1028" cy="110" r="15" fill="var(--green)" /><circle cx="1078" cy="110" r="15" fill="var(--green)" /><circle cx="1128" cy="110" r="15" fill="var(--green)" /><circle cx="1178" cy="110" r="15" fill="var(--green)" /><circle cx="1228" cy="110" r="15" fill="var(--green)" /><circle cx="1278" cy="110" r="15" fill="var(--green)" /><circle cx="1328" cy="110" r="15" fill="var(--green)" /><circle cx="578" cy="160" r="15" fill="var(--green)" /><circle cx="628" cy="160" r="15" fill="var(--green)" /><circle cx="678" cy="160" r="15" fill="var(--green)" /><circle cx="728" cy="160" r="15" fill="var(--green)" /><circle cx="778" cy="160" r="15" fill="var(--green)" /><circle cx="828" cy="160" r="15" fill="var(--green)" /><circle cx="878" cy="160" r="15" fill="var(--green)" /><circle cx="928" cy="160" r="15" fill="var(--green)" /><circle cx="978" cy="160" r="15" fill="var(--green)" /><circle cx="1028" cy="160" r="15" fill="var(--green)" /><circle cx="1078" cy="160" r="15" fill="var(--green)" /><circle cx="1128" cy="160" r="15" fill="var(--green)" /><circle cx="1178" cy="160" r="15" fill="var(--green)" /><circle cx="1228" cy="160" r="15" fill="var(--green)" /><circle cx="1278" cy="160" r="15" fill="var(--green)" /><circle cx="1328" cy="160" r="15" fill="var(--green)" /><text x="560" y="240" font-weight="600">48 more</text><text x="560" y="286" class="ax">Nothing to do with that site</text></g>
[left 50]
note @pw Encryption ;; @pw Stored passwords had none
[right]
note @q No limit on queries ;; @q They ran about 9,000
```

So now the attackers were inside one website. How far should that get them? [d3] That site worked with three databases. [d48] But the databases weren't separated from one another, and the attackers reached 48 more, which had nothing to do with that site. That's the job of segmentation. It can't always keep somebody out, but it can decide how far they get. [pw] There was a data problem, too. Usernames and passwords for other databases were stored without encryption. A company should encrypt those, and let very few people and programs read them. [q] And nothing limited how often a database could be asked for data. The attackers ran about 9,000 queries, which is many more than normal work would need. An alert on that number could have been one more layer.

## Straight through (through)

```screen
# Every layer had a hole, and the holes lined up
svg h=520
<icon name="globe" x="90" y="154" size="72" /><text x="90" y="430" text-anchor="middle">Internet</text>
<icon name="database" x="1610" y="154" size="72" /><text x="1610" y="430" text-anchor="middle">Data</text>
<bar x="300" y="10" width="60" height="360" lines="4" class="gray" /><text x="330" y="430" text-anchor="middle">Patching</text><text data-at="h1" data-fx="fade" x="330" y="476" text-anchor="middle" class="ax">Old list</text>
<rect data-at="h1" data-fx="fade" data-hide="1" x="294" y="146" width="72" height="88" fill="#ffffff" />
<bar x="570" y="10" width="60" height="360" lines="4" class="gray" /><text x="600" y="430" text-anchor="middle">Scanning</text><text data-at="h2" data-fx="fade" x="600" y="476" text-anchor="middle" class="ax">Missed it</text>
<rect data-at="h2" data-fx="fade" data-hide="1" x="564" y="146" width="72" height="88" fill="#ffffff" />
<bar x="840" y="10" width="60" height="360" lines="4" class="gray" /><text x="870" y="430" text-anchor="middle">Inspection</text><text data-at="h3" data-fx="fade" x="870" y="476" text-anchor="middle" class="ax">Expired</text>
<rect data-at="h3" data-fx="fade" data-hide="1" x="834" y="146" width="72" height="88" fill="#ffffff" />
<bar x="1110" y="10" width="60" height="360" lines="4" class="gray" /><text x="1140" y="430" text-anchor="middle">Segmentation</text><text data-at="h4" data-fx="fade" x="1140" y="476" text-anchor="middle" class="ax">Not there</text>
<rect data-at="h4" data-fx="fade" data-hide="1" x="1104" y="146" width="72" height="88" fill="#ffffff" />
<bar x="1380" y="10" width="60" height="360" lines="4" class="gray" /><text x="1410" y="430" text-anchor="middle">Encryption</text><text data-at="h5" data-fx="fade" x="1410" y="476" text-anchor="middle" class="ax">Not used</text>
<rect data-at="h5" data-fx="fade" data-hide="1" x="1374" y="146" width="72" height="88" fill="#ffffff" />
<path data-at="go" data-fx="draw" data-d="0.9" data-hide="1" d="M150 190H282" fill="none" stroke="var(--text)" stroke-width="4" pathLength="1000" style="stroke-dasharray:1000 1000" />
<path data-at="h1+0.5" data-fx="draw" data-d="0.9" data-hide="1" d="M282 190H552" fill="none" stroke="var(--text)" stroke-width="4" pathLength="1000" style="stroke-dasharray:1000 1000" />
<path data-at="h2+0.5" data-fx="draw" data-d="0.9" data-hide="1" d="M552 190H822" fill="none" stroke="var(--text)" stroke-width="4" pathLength="1000" style="stroke-dasharray:1000 1000" />
<path data-at="h3+0.5" data-fx="draw" data-d="0.9" data-hide="1" d="M822 190H1092" fill="none" stroke="var(--text)" stroke-width="4" pathLength="1000" style="stroke-dasharray:1000 1000" />
<path data-at="h4+0.5" data-fx="draw" data-d="0.9" data-hide="1" d="M1092 190H1362" fill="none" stroke="var(--text)" stroke-width="4" pathLength="1000" style="stroke-dasharray:1000 1000" />
<path data-at="h5+0.5" data-fx="draw" data-d="0.9" data-hide="1" d="M1362 190H1546" fill="none" stroke="var(--text)" stroke-width="4" pathLength="1000" style="stroke-dasharray:1000 1000" />
<path data-at="h5+1.3" data-fx="fade" data-hide="1" d="M1528 176L1548 190L1528 204" fill="none" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" />
```

Now put the layers back up, and look at them together. [go] Somebody on the internet finds the weakness. [h1] The patch isn't there, because the notice went to an old list. [h2] The scan missed it. [h3] The device that watches the traffic can't see, because a certificate expired. [h4] There's nothing between the databases, [h5] and the passwords aren't encrypted. So the line goes all the way through. But look at it the other way. They didn't need all five of these to work. With the patch on, that way in would have been closed. With the certificate renewed, somebody might have seen it in May, and not at the end of July. And with the databases separated, it might have been three, and not 51. One layer that works can turn a disaster into a bad week.

## What you would ask for (evidence)

```screen
# Do not ask if a control exists; ask if it works
table  | <They show you | <You ask for
- @e1 Patching | <The email about the patch | <@f1 The version on each system
- @e2 Scanning | <A clean scan report | <@f2 The list of what was scanned
- @e3 Inspection | <The device in its rack | <@f3! An alert from this month
- @e4 Segmentation | <A network diagram | <@f4 A test from one part to another
```

Suppose that you're the one testing controls like these. What do you look at? [e1] For patching, they'll show you the email that went out. That's what Equifax had. [f1] You ask for the version that's running on each system. [e2] For scanning, they'll show you a clean report. [f2] You ask what it scanned, and you compare that with the full list of systems. [e3] For the inspection device, they'll walk you to the rack and point at it. What would you ask for? [pause 1.5] [f3] Ask for an alert that it raised this month, and who followed it up. [e4] And for segmentation, they'll give you a diagram. [f4] You ask for a test, where somebody tries to get from one part of the network to another, and can't.

## What each layer needed (recap)

```screen
# What failed, and what would have caught it
recap
- @r1 The notice went to an old list | An owner for every system
- @r2 The scan missed a site | A check that the patch is on
- @r3 The certificate expired | An alarm when a control stops
- @r4 48 more databases were in reach | Segmentation
- @r5 Passwords were readable | Encryption, and few who can read them
```

Let's go through it once more. [r1] The notice went to an old list, so give every system an owner. [r2] The scan missed a site, so check each system for the patch. [r3] A certificate expired, so make sure that something tells you when a control stops. [r4] One website led to 48 more databases, and segmentation limits that. [r5] And passwords were stored where they could be read, so encrypt them, and limit who can get to them.

## One from the book (question)

Here's one from the chapter, about a company with a single layer. Panda Industries has a firewall, and money for one more thing. Read each choice, and ask yourself what's left if the firewall fails. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# Which one still works when the firewall fails?
[left 40]
note @a1 The firewall ;; It guards the edge
note @a2 Behind it ;; Nothing, for now
[right]
answers
- @ok Encryption of the customer data in the database
- @x1 A second firewall from the same vendor, with the same rules ;; Fails in the same way
- @x2 Stricter rules on the existing perimeter firewall ;; Still one layer
- @x3 A standby firewall that takes over if the first one fails ;; The same layer, kept running
```

[a1] Panda's firewall guards the edge of its network. [a2] And there's nothing behind it. So you want something different, that works when the firewall doesn't. [ok] That's encryption. If somebody gets past the firewall, they find data that they can't read without the keys. [x1] A second firewall with the same rules lets the same things through. [x2] Stricter rules make the first layer better, but it's still only one layer. [x3] And a standby firewall helps if the first one breaks down. It keeps the network running, but it doesn't put anything new between the attacker and the data.

## Where to go next (outro)

So the missed patch let them in. What made it so large was everything behind it that wasn't working. [links] The full chapter is free on cpabear.com, along with practice questions on all of this, and there's a link to the {GAO|G A O}'s report below. [next] In the next video, we'll go through one night at Bear, and see which controls prevent an attack, which ones detect it, and which ones clean up after it. [date] See you there.
