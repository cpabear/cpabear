---
number: 9.4
title: Equifax, 2017: one missed patch, and every layer behind it
subtitle: A real case of defense in depth
bear: lantern
question: MCQ-ISC-00477
years: as recorded
---

## It was not only the patch (hook)

```screen
# One known weakness, and five chances to stop it
[left 48]
note @n 145.5 million people ;; At least that many
note @p A weakness that was already public ;; And there was a patch for it
[right]
image @img five-doors 4:3 ;; A long office corridor with five doors in a row, each left standing open a little, and a room full of filing cabinets at the far end
[full]
small Source: U.S. Government Accountability Office, GAO-18-559, August 2018
```

In 2017, attackers got into Equifax, one of the companies that keep your credit history. [n] They reached the personal information of at least 145.5 million people. [p] They came in through a weakness that was already public, and there was a patch for it. So it's easy to say that somebody forgot a patch, and leave it there. [img] But there were more controls behind that one, and every one of them had a chance to stop this, or at least to notice. [title] In this video, we'll go through them one at a time, using the government's own report, and see which control would have caught each problem.

## Layers (layers)

```screen
# Defense in depth: different layers, one behind another
svg h=520
<g data-at="net" data-fx="fade"><icon name="globe" x="90" y="154" size="72" /><text x="90" y="430" text-anchor="middle">Internet</text></g>
<g data-at="dat" data-fx="fade"><icon name="database" x="1610" y="154" size="72" /><text x="1610" y="430" text-anchor="middle">Data</text></g>
<g data-at="l1" data-fx="fade"><bar x="300" y="10" width="60" height="360" lines="4" class="gray" /><text x="330" y="430" text-anchor="middle">Patching</text><text x="330" y="476" text-anchor="middle" class="ax">Fixes</text></g>
<g data-at="l2" data-fx="fade"><bar x="570" y="10" width="60" height="360" lines="4" class="gray" /><text x="600" y="430" text-anchor="middle">Scanning</text><text x="600" y="476" text-anchor="middle" class="ax">Looks</text></g>
<g data-at="l3" data-fx="fade"><bar x="840" y="10" width="60" height="360" lines="4" class="gray" /><text x="870" y="430" text-anchor="middle">Inspection</text><text x="870" y="476" text-anchor="middle" class="ax">Watches</text></g>
<g data-at="l4" data-fx="fade"><bar x="1110" y="10" width="60" height="360" lines="4" class="gray" /><text x="1140" y="430" text-anchor="middle">Segmentation</text><text x="1140" y="476" text-anchor="middle" class="ax">Separates</text></g>
<g data-at="l5" data-fx="fade"><bar x="1380" y="10" width="60" height="360" lines="4" class="gray" /><text x="1410" y="430" text-anchor="middle">Encryption</text><text x="1410" y="476" text-anchor="middle" class="ax">Hides</text></g>
note @dif Each one fails in a different way ;; @two Two of the same would fail together
```

First, the idea. You never trust one control to do the whole job. You put several of them between the internet [net] and your data, [dat] so when one fails, the next one's still there. That's called defense in depth. [l1] Patching fixes the weaknesses that you know about. [l2] Scanning goes looking for the ones that you missed. [l3] Inspection watches what goes in and out. [l4] Segmentation divides the network into parts, so that getting into one doesn't get you into the rest. [l5] And encryption makes the data useless to anybody without the key. [dif] Notice that they're all different. [two] Two copies of the same firewall would fail in the same way, on the same day. Now let's see how each of these did, from what Equifax's own officials told the Government Accountability Office.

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
note @scan Scanning ;; @miss It missed the dispute site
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

[mar] On March 8, a government team warned the public about a weakness in a common piece of web software. Equifax got the notice, and passed it on to its system administrators. [list] But Equifax officials said that the list of people to send it to was out of date. The people who should have installed the patch never got the notice. [scan] About a week later, the company scanned its network. That's the second layer, and it's a good one. [miss] But the scan didn't find the weakness on the website where people dispute their credit reports. [may] On May 13, attackers began to take data through that site. [jul] Nobody found them until July 29. [days] That's about 76 days. [fix] So what would have caught this? Not a better email. [x1] You need a list of every system, [x2] with an owner for each one, [x3] and a deadline that depends on how serious the weakness is. [x4] And then somebody has to check that the patch is really on. If one owner never answers, that's your warning. Nobody has to wait for the scan.

## The device that could not see (inspect)

```screen
# The control was there, and it was not working
timeline 0..12.5 pad=235
- @exp 0 w=465 About 10 months before ;; A certificate expires
- @in 10 ^ May 13 ;; Data starts to leave
- @fnd 12.5 w=420 July 29 ;; Certificate replaced
- @blind span green 0..12.5 Encrypted traffic is not inspected
[left 50]
note @dev The right control ;; @sign Once it worked, it saw the signs
[right]
note @watch What was missing ;; @al An alarm for when it stops
```

The next layer was watching the traffic. [dev] Equifax had a device that inspected its network traffic for signs of an attack. To look inside encrypted traffic, the device needed a digital certificate. [exp] And that certificate had expired, about 10 months before the breach. [blind] So all that time, encrypted traffic went through without being inspected. [in] That includes everything that left from May on. [fnd] Then, on July 29, somebody doing a routine check found the problem and replaced the certificate. [sign] The device started to work again, and the signs of an intrusion were right there. Think about that for a second. The company had the right control, and it was installed. It just wasn't working. [watch] So here's a question for any control that watches something. Who would notice if it stopped? You want a list of certificates with the dates that they expire, [al] and an alarm that goes off when the device goes quiet.

## Three databases, then 48 more (inside)

```screen
# Nothing kept one website away from the rest
svg h=336
<g data-at="d3" data-fx="fade"><circle cx="40" cy="60" r="16" fill="var(--text)" /><circle cx="104" cy="60" r="16" fill="var(--text)" /><circle cx="168" cy="60" r="16" fill="var(--text)" /><text x="22" y="140" font-weight="500">3 databases</text><text x="22" y="186" class="ax">For the dispute site</text></g>
<g data-at="d48" data-fx="fade"><circle cx="638" cy="60" r="16" fill="var(--green)" /><circle cx="702" cy="60" r="16" fill="var(--green)" /><circle cx="766" cy="60" r="16" fill="var(--green)" /><circle cx="830" cy="60" r="16" fill="var(--green)" /><circle cx="894" cy="60" r="16" fill="var(--green)" /><circle cx="958" cy="60" r="16" fill="var(--green)" /><circle cx="1022" cy="60" r="16" fill="var(--green)" /><circle cx="1086" cy="60" r="16" fill="var(--green)" /><circle cx="1150" cy="60" r="16" fill="var(--green)" /><circle cx="1214" cy="60" r="16" fill="var(--green)" /><circle cx="1278" cy="60" r="16" fill="var(--green)" /><circle cx="1342" cy="60" r="16" fill="var(--green)" /><circle cx="1406" cy="60" r="16" fill="var(--green)" /><circle cx="1470" cy="60" r="16" fill="var(--green)" /><circle cx="1534" cy="60" r="16" fill="var(--green)" /><circle cx="1598" cy="60" r="16" fill="var(--green)" /><circle cx="638" cy="124" r="16" fill="var(--green)" /><circle cx="702" cy="124" r="16" fill="var(--green)" /><circle cx="766" cy="124" r="16" fill="var(--green)" /><circle cx="830" cy="124" r="16" fill="var(--green)" /><circle cx="894" cy="124" r="16" fill="var(--green)" /><circle cx="958" cy="124" r="16" fill="var(--green)" /><circle cx="1022" cy="124" r="16" fill="var(--green)" /><circle cx="1086" cy="124" r="16" fill="var(--green)" /><circle cx="1150" cy="124" r="16" fill="var(--green)" /><circle cx="1214" cy="124" r="16" fill="var(--green)" /><circle cx="1278" cy="124" r="16" fill="var(--green)" /><circle cx="1342" cy="124" r="16" fill="var(--green)" /><circle cx="1406" cy="124" r="16" fill="var(--green)" /><circle cx="1470" cy="124" r="16" fill="var(--green)" /><circle cx="1534" cy="124" r="16" fill="var(--green)" /><circle cx="1598" cy="124" r="16" fill="var(--green)" /><circle cx="638" cy="188" r="16" fill="var(--green)" /><circle cx="702" cy="188" r="16" fill="var(--green)" /><circle cx="766" cy="188" r="16" fill="var(--green)" /><circle cx="830" cy="188" r="16" fill="var(--green)" /><circle cx="894" cy="188" r="16" fill="var(--green)" /><circle cx="958" cy="188" r="16" fill="var(--green)" /><circle cx="1022" cy="188" r="16" fill="var(--green)" /><circle cx="1086" cy="188" r="16" fill="var(--green)" /><circle cx="1150" cy="188" r="16" fill="var(--green)" /><circle cx="1214" cy="188" r="16" fill="var(--green)" /><circle cx="1278" cy="188" r="16" fill="var(--green)" /><circle cx="1342" cy="188" r="16" fill="var(--green)" /><circle cx="1406" cy="188" r="16" fill="var(--green)" /><circle cx="1470" cy="188" r="16" fill="var(--green)" /><circle cx="1534" cy="188" r="16" fill="var(--green)" /><circle cx="1598" cy="188" r="16" fill="var(--green)" /><text x="620" y="266" font-weight="500">48 more</text><text x="620" y="312" class="ax">Nothing to do with that site</text></g>
buckets
- @seg Segmentation
  - None between them
- @pw Encryption
  - None on the stored passwords
- @q Limits
  - None on queries
  - @ran About 9,000 were run
```

So now the attackers were inside one website. How far should that get them? [d3] That site worked with three databases. [d48] But the databases weren't separated from one another, and the attackers reached 48 more, which had nothing to do with that site. [seg] Keeping them apart is the job of segmentation. It can't always keep somebody out, but it can decide how far they get. [pw] There was a data problem, too. Usernames and passwords for other databases were stored without encryption. A company should encrypt those, and let very few people and programs read them. [q] And there was no limit on how often anybody could ask a database for data. [ran] The attackers ran about 9,000 queries, which is many more than normal work would need. An alert on that number could have been one more layer.

## Straight through (through)

```screen
# Every layer had a hole, and the holes lined up
svg h=600
<g><icon name="globe" x="90" y="154" size="72" /><text x="90" y="430" text-anchor="middle">Internet</text></g>
<g><icon name="database" x="1610" y="154" size="72" /><text x="1610" y="430" text-anchor="middle">Data</text></g>
<text data-at="w1" data-fx="fade" x="90" y="560" text-anchor="middle" class="ax">If it worked</text>
<text data-at="w1" data-fx="fade" x="330" y="560" text-anchor="middle" font-weight="500">Closed</text>
<text data-at="w3" data-fx="fade" x="870" y="560" text-anchor="middle" font-weight="500">Seen sooner</text>
<text data-at="w4" data-fx="fade" x="1140" y="560" text-anchor="middle" font-weight="500">3, not 51</text>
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
<mask id="way-0" maskUnits="userSpaceOnUse" x="150" y="178" width="132" height="24"><path data-at="go" data-fx="draw" data-d="0.9" data-hide="1" d="M150 190H282" stroke="#fff" stroke-width="24" pathLength="1000" stroke-dasharray="1000" /></mask><g mask="url(#way-0)"><path d="M159.4 183L167.0 190L159.4 197M185.8 183L193.4 190L185.8 197M212.2 183L219.8 190L212.2 197M238.6 183L246.2 190L238.6 197M265.0 183L272.6 190L265.0 197" fill="none" stroke="var(--text)" stroke-width="2.5" /></g>
<mask id="way-1" maskUnits="userSpaceOnUse" x="282" y="178" width="270" height="24"><path data-at="h1+0.5" data-fx="draw" data-d="0.9" data-hide="1" d="M282 190H552" stroke="#fff" stroke-width="24" pathLength="1000" stroke-dasharray="1000" /></mask><g mask="url(#way-1)"><path d="M290.5 183L298.1 190L290.5 197M315.0 183L322.6 190L315.0 197M339.6 183L347.2 190L339.6 197M364.1 183L371.7 190L364.1 197M388.7 183L396.3 190L388.7 197M413.2 183L420.8 190L413.2 197M437.7 183L445.3 190L437.7 197M462.3 183L469.9 190L462.3 197M486.8 183L494.4 190L486.8 197M511.4 183L519.0 190L511.4 197M535.9 183L543.5 190L535.9 197" fill="none" stroke="var(--text)" stroke-width="2.5" /></g>
<mask id="way-2" maskUnits="userSpaceOnUse" x="552" y="178" width="270" height="24"><path data-at="h2+0.5" data-fx="draw" data-d="0.9" data-hide="1" d="M552 190H822" stroke="#fff" stroke-width="24" pathLength="1000" stroke-dasharray="1000" /></mask><g mask="url(#way-2)"><path d="M560.5 183L568.1 190L560.5 197M585.0 183L592.6 190L585.0 197M609.6 183L617.2 190L609.6 197M634.1 183L641.7 190L634.1 197M658.7 183L666.3 190L658.7 197M683.2 183L690.8 190L683.2 197M707.7 183L715.3 190L707.7 197M732.3 183L739.9 190L732.3 197M756.8 183L764.4 190L756.8 197M781.4 183L789.0 190L781.4 197M805.9 183L813.5 190L805.9 197" fill="none" stroke="var(--text)" stroke-width="2.5" /></g>
<mask id="way-3" maskUnits="userSpaceOnUse" x="822" y="178" width="270" height="24"><path data-at="h3+0.5" data-fx="draw" data-d="0.9" data-hide="1" d="M822 190H1092" stroke="#fff" stroke-width="24" pathLength="1000" stroke-dasharray="1000" /></mask><g mask="url(#way-3)"><path d="M830.5 183L838.1 190L830.5 197M855.0 183L862.6 190L855.0 197M879.6 183L887.2 190L879.6 197M904.1 183L911.7 190L904.1 197M928.7 183L936.3 190L928.7 197M953.2 183L960.8 190L953.2 197M977.7 183L985.3 190L977.7 197M1002.3 183L1009.9 190L1002.3 197M1026.8 183L1034.4 190L1026.8 197M1051.4 183L1059.0 190L1051.4 197M1075.9 183L1083.5 190L1075.9 197" fill="none" stroke="var(--text)" stroke-width="2.5" /></g>
<mask id="way-4" maskUnits="userSpaceOnUse" x="1092" y="178" width="270" height="24"><path data-at="h4+0.5" data-fx="draw" data-d="0.9" data-hide="1" d="M1092 190H1362" stroke="#fff" stroke-width="24" pathLength="1000" stroke-dasharray="1000" /></mask><g mask="url(#way-4)"><path d="M1100.5 183L1108.1 190L1100.5 197M1125.0 183L1132.6 190L1125.0 197M1149.6 183L1157.2 190L1149.6 197M1174.1 183L1181.7 190L1174.1 197M1198.7 183L1206.3 190L1198.7 197M1223.2 183L1230.8 190L1223.2 197M1247.7 183L1255.3 190L1247.7 197M1272.3 183L1279.9 190L1272.3 197M1296.8 183L1304.4 190L1296.8 197M1321.4 183L1329.0 190L1321.4 197M1345.9 183L1353.5 190L1345.9 197" fill="none" stroke="var(--text)" stroke-width="2.5" /></g>
<mask id="way-5" maskUnits="userSpaceOnUse" x="1362" y="178" width="184" height="24"><path data-at="h5+0.5" data-fx="draw" data-d="0.9" data-hide="1" d="M1362 190H1546" stroke="#fff" stroke-width="24" pathLength="1000" stroke-dasharray="1000" /></mask><g mask="url(#way-5)"><path d="M1371.3 183L1378.9 190L1371.3 197M1397.6 183L1405.2 190L1397.6 197M1423.9 183L1431.5 190L1423.9 197M1450.2 183L1457.8 190L1450.2 197M1476.5 183L1484.1 190L1476.5 197M1502.8 183L1510.4 190L1502.8 197M1529.1 183L1536.7 190L1529.1 197" fill="none" stroke="var(--text)" stroke-width="2.5" /></g>
```

Now put the layers back up, and look at them together. [go] Somebody on the internet finds the weakness. [h1] The patch isn't there, because the notice went to an old list. [h2] The scan missed it. [h3] The device that watches the traffic can't see, because a certificate expired. [h4] There's nothing between the databases, [h5] and the passwords aren't encrypted. So the line goes all the way through. But look at it the other way. They didn't need all five of these to work. [w1] With the patch on, that way in would have been closed. [w3] With the certificate renewed, somebody might have seen it in May, and not at the end of July. [w4] And with the databases separated, it might have been three, and not 51. One layer that works can turn a disaster into a bad week.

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
- @r5 Passwords were readable | Encryption and least privilege
```

Let's go through it once more. [r1] The notice went to an old list, so give every system an owner. [r2] The scan missed a site, so check each system for the patch. [r3] A certificate expired, so make sure that something tells you when a control stops. [r4] One website led to 48 more databases, and segmentation limits that. [r5] And passwords were stored where they could be read, so encrypt them, and give access only to people who need it. That's least privilege.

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

So the missed patch let them in. What made it so large was everything behind it that wasn't working. [links] The full chapter is free on cpabear.com, along with practice questions on all of this, and there's a link to the government's report below. [next] In the next video, we'll go through one night at Bear, and see which controls prevent an attack, which ones detect it, and which ones clean up after it. [date] See you there.
