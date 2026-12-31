---
number: 10.4
title: One customer record, // from sign-up to shredder
subtitle: What each stage of its life needs
bear: bicycle
question: MCQ-ISC-00882
years: as recorded
---

## The disks in the auction (hook)

```screen
# The movers sold the disks, the SEC said
[left 52]
image @img privacy-shredder-vault 1:1 w=430
[right]
note @h0 Thousands of devices ;; Sold by a moving company
note @h1 About 15 million customers ;; In the whole case
note @h2 A $35 million penalty ;; Morgan Stanley Smith Barney, 2022
```

[img] In 2022, the SEC brought a case against Morgan Stanley Smith Barney. The company had thousands of old hard drives and servers to get rid of. The SEC said that it hired a moving and storage company, with no experience or expertise in destroying data. [h0] It said that the movers sold thousands of the devices to somebody else, and some of them ended up on an internet auction site, with customers' personal information still on them. [h1] The whole case was about the data of around 15 million customers. [h2] The company consented to a $35 million penalty, without admitting or denying the findings. [title] It's easy to look after a record while you're using it. This is about the rest of its life. In this video, we'll follow one customer record from the day it's made to the day it's destroyed.

## Nora rents some skis (collect)

```screen
# The safest record is the one you never take
[left 66]
doc Snow Cub Ski Rental ;; New customer, December, Year 1
- @q1 Name and phone | Nora Lind, 555-0142
- @q2 Boot size and weight | 8, and 140 pounds
- @q3 Date of birth, for a coupon | ==@q4 Leave it out==
- @q5 Label | Restricted
[right]
image staff-class 1:1 w=360
```

Nora's renting skis for the first time, and the shop gives her a form. [q1] It needs her name and her phone number, in case she forgets to bring them back. [q2] It needs her boot size, and it needs her weight, because that's how you set the bindings, so that the ski lets go when she falls. If somebody types 1,400 in place of 140, the computer should say no. [q3] And then it asks for her date of birth. Why? So that they can send her a coupon. [q4] Leave that out. Nobody can steal what you don't have. For the rest, tell her what it's for, and ask her when you have to. [q5] Then put a label on it. Is it public, internal, confidential, or restricted? Restricted is for what would hurt the most if it got out, and personal data goes there. Everything after this depends on that label.

## Five stages (stages)

```screen
# Her record has five stages in its life
svg h=400
<trail y="126" stops="p1 170, p2 505, p3 840, p4 1175, p5 1510" />
<g data-at="p1" data-fx="fade"><icon name="clipboard-pen" x="170" y="14" size="76" /><text x="170" y="198" text-anchor="middle" font-weight="500">Collect</text><text x="170" y="250" text-anchor="middle" class="ax">Only what</text><text x="170" y="296" text-anchor="middle" class="ax">you need</text></g>
<g data-at="p2" data-fx="fade"><icon name="server" x="505" y="14" size="76" /><text x="505" y="198" text-anchor="middle" font-weight="500">Store</text><text x="505" y="250" text-anchor="middle" class="ax">Encrypt it,</text><text x="505" y="296" text-anchor="middle" class="ax">and back it up</text></g>
<g data-at="p3" data-fx="fade"><icon name="mountain-snow" x="840" y="14" size="76" /><text x="840" y="198" text-anchor="middle" font-weight="500">Use</text><text x="840" y="250" text-anchor="middle" class="ax">Log it, and lock</text><text x="840" y="296" text-anchor="middle" class="ax">what you send</text></g>
<g data-at="p4" data-fx="fade"><icon name="archive" x="1175" y="14" size="76" /><text x="1175" y="198" text-anchor="middle" font-weight="500">Archive</text><text x="1175" y="250" text-anchor="middle" class="ax">So you can</text><text x="1175" y="296" text-anchor="middle" class="ax">still find it</text></g>
<g data-at="p5" data-fx="fade"><icon name="shredder" x="1510" y="14" size="76" /><text x="1510" y="198" text-anchor="middle" font-weight="500">Destroy</text><text x="1510" y="250" text-anchor="middle" class="ax">And write down</text><text x="1510" y="296" text-anchor="middle" class="ax">that you did</text></g>
```

So now there's a record. It goes through five stages, and each one needs something else. [p1] You collect it, and you take only what you need. [p2] You store it. So you encrypt it, you back it up, and you decide who can open it. [p3] You use it. The shop looks her up, and it changes her weight. It also sends her name to the ski school down the road. That's still use. So keep a log of who did what, and if it goes over the internet, encrypt it on the way. [p4] When nobody's using it anymore, but you still have to keep it, you archive it. And you should be able to find it again. A backup won't do that for you, because it gets written over. [p5] And in the end, you destroy it, and you write down that you did. People forget the last one, because nobody's asking for it.

## How long is long enough? (keep)

```screen
# The rule was written before she came in
timeline 1..8 pad=150
- @k1 1.9 Dec, Year 1 ;; First rental
- @k2 3.1 Feb, Year 3 ;; Last rental
- @k4 6.1 Feb, Year 6 ;; Destroy it
- @k1 span 1.9..3.1 In use
- @k3 span green 3.1..6.1 Archive, 3 years
note @k5 Retention schedule ;; Long enough for the law and the business, and no longer
```

When does it end? [k1] Nora rents skis for two winters. [k2] The last time is in February, Year 3. She falls, she hurts her knee, and she doesn't come back. Now what? The shop has a rule for that. [k3] Keep each record for 3 years after the last rental, [k4] and then destroy it. So hers goes in February, Year 6. [k5] A list of rules like that is called a retention schedule. Why not just keep it all? Because every record that you keep is one more that can be stolen, and you're not getting anything for it. And why not throw it out sooner? Because the law, or a contract, may say how long you have to keep it.

## January, Year 6 (hold)

```screen
# One month before the end, she sues
[left 58]
list plain
- @t1 The shop's lawyer says, keep Nora's file
- @t2 In February, the deletion job runs
- @t3 300 customers from that winter are due
[right]
countdown What should the job do?
image two-key-encryption 1:1 w=280
--- @done
# A legal hold beats the schedule
timeline 1..8 pad=150
- 1.9 Dec, Year 1 ;; First rental
- 3.1 Feb, Year 3 ;; Last rental
- @a1 6 ^ Jan, Year 6 ;; She sues
- @a4 7.7 Sept, Year 7 ;; Case ends, destroy it
- span 3.1..6 Archive
- @a2 span green 6..7.7 Legal hold
note @a5 The other 299 ;; Destroyed in February, on schedule
```

And then, in January, Year 6, one month before her file's due, Nora sues. She says the bindings were set wrong. And what did the shop use to set them? The weight on that form. [t1] So the shop's lawyer says, keep Nora's file. [t2] In February, the deletion job runs, as it does every year. [t3] 300 customers from that winter are due, and she's one of them. What should the job do? [stop] Stop the video, and decide. [pause 8] [done] [a1] The lawyer's order is called a legal hold. [a2] It beats the schedule. So Nora's file stays, until the lawyer says it can go. If the shop destroyed it now, it'd be destroying evidence, even though its own rule said to. [a5] And the other 299? They go, in February, just like the schedule says. The hold is for what the case needs. It isn't a reason to keep everybody's. [a4] In September, Year 7, the case ends, the hold's lifted, and Nora's file is destroyed.

## The other copy (disk)

```screen
# One copy left the building in Year 5
timeline 1..8 pad=150
- 1.9 Dec, Year 1 ;; First rental
- 3.1 Feb, Year 3 ;; Last rental
- @o1 5 ^ Year 5 ;; Old server leaves
- 7.7 Sept, Year 7 ;; Her file is destroyed
- span 3.1..5 Archive
- @o2 span green 5..8 Her record, on an old disk
--- @o3
# Deleted is not the same as gone
table What you do | <How | <Who it stops
- @d1 Clear | <@d1b Write over it | <@d1c Somebody with ordinary tools
- @d2 Purge | <@d2b Such as with a strong magnet | <@d2c Somebody with a laboratory
- @d3 Destroy | <@d3b Shred the disk | <@d3c Everybody
note @d4 A magnet does nothing to a solid-state drive ;; @d5 And writing over one can miss a spot
```

So is it gone? Not yet. [o1] In Year 5, the shop bought a new server. The old one had 12 disks in it, [o2] and Nora's record was on one of them. Somebody deleted the files first, but that's like taking a name out of the index. The page is still in the book. [o3] So what do you do with an old disk? There are three levels. [d1] You can clear it, [d1b] which means that you write over it. [d1c] That stops somebody with ordinary tools. [d2] You can purge it. [d2b] For an old kind of disk, a strong magnet will do that, [d2c] and even a laboratory can't get it back. [d3] Or you can destroy it. [d3b] [d3c] Shred it, and there's nothing to read. [d4] But a solid-state drive isn't magnetic, so a magnet doesn't do anything to it. [d5] And if you write over one, you can miss some of what's there.

## Show me 12 (proof)

```screen
# 12 disks left, and 11 came with proof
[left 68]
table Old disks | <The list says | Count
- @c1 Taken out of the server | <Serial number of each one | 12
- @c2 Shredded | <A certificate for each one | 11
- @c3 Nobody knows | <@c4 Where is it? | ==@c4 1==
note @e1 If it's in the cloud, there's no disk to shred ;; @e2 So destroy every copy of the key
[right]
image cloud-shared-layers 1:1 w=340
```

Now you're the auditor. The shop says that it had all the old disks shredded. What do you ask for? [c1] Ask for the list of disks that came out, by serial number. There are 12. [c2] Then ask for proof that each one was destroyed. There are 11 certificates. [c3] [c4] So where's the other one? It might be in a drawer, and it might be on an auction site. And if you only ask whether they shred their disks, they'll say yes. [e1] And what if her record's in the cloud? You can't shred a disk that belongs to somebody else. [e2] But if the data was always encrypted, and you kept the key somewhere else, you can destroy the key, and every copy of the key. Then nobody can read the data, wherever it is. That's called crypto-shredding.

## From start to end (recap)

```screen
# Every stage has a job
[left 66]
recap
- @r1 Collect | Take less, check it, and label it
- @r2 Store and use | Limit who can open it, and encrypt it
- @r3 Archive | For as long as the schedule says
- @r4 A legal hold | Beats the schedule, for that case only
- @r5 Destroy | Every copy, with proof
[right]
image keys 1:1 w=360
```

So here's one record's life. [r1] When you collect it, take less, check it, and label it. [r2] While you store it and use it, limit who can open it, and encrypt it. [r3] When you're done with it, archive it for as long as the schedule says. [r4] A legal hold beats the schedule, but only for what that case needs. [r5] And at the end, destroy every copy, and keep the proof.

## One from the book (question)

Here's one from the practice set. Polar's payday file is going to another company. The answer has two parts, so do the first one before you look at the second. Which stage is it in? [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# Sending it is still using it
[left 38]
note @w1 What's happening to it? ;; It's being sent out, to be used
note @w2 What could go wrong? ;; Somebody reads it on the way
image disaster-hot-site 1:1 w=260
[right]
answers
- @ok Active use; encryption in transit
- @x1 Storage; backup and recovery ;; That's the copy that stays at Polar
- @x2 Archival; retrieval procedures ;; That's for data nobody uses now
- @x3 Creation or collection; input validation ;; Polar already has it
```

[w1] The file's going to the payroll company, so that people get paid this week. It's being shared, and that's active use. It's like the shop sending Nora's name to the ski school. [w2] It's on the internet, and there are bank account numbers in it. So what you need is encryption in transit. [ok] That's the first choice. [x1] There's another copy that stays in Polar's own system, and that one does need backups. But a backup doesn't protect the one that's moving. [x2] Archival is for when nobody needs it day to day, and payday's coming. [x3] And input validation was for when the data first came in.

## Where to go next (outro)

So the next time somebody says that the old disks were shredded, ask how many. [links] The full chapter is free on cpabear.com, along with practice questions and a simulation on all of this. [next] In the next video, the customer doesn't wait for the schedule. She writes in, and says, delete my data. We'll follow that one request, day by day, for three weeks. [date] See you there.
