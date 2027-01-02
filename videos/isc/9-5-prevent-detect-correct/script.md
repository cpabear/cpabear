---
number: 9.5
title: Prevent, detect, correct: // one ransomware night
subtitle: Which control saved Bear Co., and which ones only tried?
bear: trophy
spoken: shine
links: Security Mitigation: the chapter, its practice questions, and simulations
---

## The morning after (hook)

```screen
# Every security control __@ti1 has one of three jobs__
cards h=270
- @j1 ![closed-door] __@j1b* Preventive__ ;; Keeps it from happening
- @j2 ![bell] __@j2b* Detective__ ;; Finds out about it
- @j3 ![restore-test] __@j3b* Corrective__ ;; Limits it, and repairs it
--- @wed
# On Wednesday, Bear Co. __@ti2 is open as usual__
[left 42]
image locked-files 1:1 w=460
[right]
list plain
- @we1 11:38 the night before ;; A program starts __@we2=yellow to lock every file__
- @we3 By morning, __@we4 everybody gets to work__
--- @img
# So __@ti3 what saved Bear Co.__?
[left 42]
image night-watch 1:1 w=480
[right]
list ticks
- (x@h1b) @h1 The training ;; @h1c __@h1d=yellow Somebody opened the email__
- (x@h2b) @h2 The email filter ;; @h2c It __@h2d=yellow let that email in__
- (x@h3b) @h3 The firewall ;; @h3c It __@h3d=yellow saw nothing__
```

[ti1] A security control has one of three jobs. [j1] A [j1b] preventive control keeps something from happening. [j2] A [j2b] detective control finds out about it. [j3] And a [j3b] corrective control limits the damage, and repairs it. [wed] On Wednesday morning, everybody at Bear Co. comes in, sits down, and [ti2] gets to work. That's strange, because at [we1] 11:38 the night before, a program started [we2] locking every file it could find. [we3] [we4] By morning, there's nothing to see. [img] So [ti3] what saved Bear? [h1] It wasn't the training. [h1b] [h1c] Somebody [h1d] opened the email. [h2] It wasn't the filter, [h2b] [h2c] because the filter [h2d] let that email in. [h3] And the firewall [h3b] [h3c] didn't [h3d] see a thing. [title] In this video, we'll go through that one night from the first click to the last file, and sort every control by the job it did. The exam likes to ask you which job is which.

## One night, five moments (night)

```screen
# One night, __@ti1 in five moments__
svg h=470
<trail y="270" stops="e1 130, e2 460, e3 790, e4 1120, e5 1450" />
<g data-at="e1"><picture name="phishing" x="130" y="230" width="200" height="200" /><text x="130" y="346" text-anchor="middle" font-weight="500" hl="e1b">4:50 p.m.</text><text x="130" y="396" text-anchor="middle" class="sm ax">A bad email</text><text x="130" y="440" text-anchor="middle" class="sm ax">is opened</text></g>
<g data-at="e2"><picture name="locked-files" x="460" y="230" width="200" height="200" /><text x="460" y="346" text-anchor="middle" font-weight="500" hl="e2b">11:38 p.m.</text><text x="460" y="396" text-anchor="middle" class="sm ax">Files start</text><text x="460" y="440" text-anchor="middle" class="sm ax">to lock</text></g>
<g data-at="e3"><picture name="bell" x="790" y="230" width="200" height="200" /><text x="790" y="346" text-anchor="middle" font-weight="500" hl="e3b">11:41 p.m.</text><text x="790" y="396" text-anchor="middle" class="sm ax">An alert</text><text x="790" y="440" text-anchor="middle" class="sm ax">goes out</text></g>
<g data-at="e4"><picture name="unplugged" x="1120" y="230" width="200" height="200" /><text x="1120" y="346" text-anchor="middle" font-weight="500" hl="e4b">11:44 p.m.</text><text x="1120" y="396" text-anchor="middle" class="sm ax">The laptop</text><text x="1120" y="440" text-anchor="middle" class="sm ax">is cut off</text></g>
<g data-at="e5"><picture name="restore-test" x="1450" y="230" width="200" height="200" /><text x="1450" y="346" text-anchor="middle" font-weight="500" hl="e5b">5:40 a.m.</text><text x="1450" y="396" text-anchor="middle" class="sm ax">The files</text><text x="1450" y="440" text-anchor="middle" class="sm ax">are back</text></g>
text @ran Ransomware __@ran2=yellow locks your files__, and asks for money
--- @where
# The job depends on __@ti2 when it acts__
table Kind | <When it acts | <That night
- @k1 __@k1b* Preventive__ | __@k1c Before__ the event | The email, at 4:50
- @k2 __@k2b* Detective__ | __@k2c During, or after__ | The alert, at 11:41
- @k3 __@k3b* Corrective__ | __@k3c After__, to limit or repair | The laptop, and the files
```

Here's the whole night. [e1] At [e1b] 4:50 on Tuesday afternoon, somebody in purchasing opens a bad email. [e2] It waits until [e2b] 11:38, and then it starts locking files, one after another. [ran] That's ransomware. [ran2] It locks your files, and then somebody asks for money to unlock them. [e3] At [e3b] 11:41, an alert goes out. [e4] At [e4b] 11:44, the laptop's cut off from the network. [e5] And by [e5b] 5:40 in the morning, [ti1] the files are back. [where] Now look at [ti2] where a control could have acted. [k1] If it works [k1c] before the event, to keep it from happening, it's [k1b] preventive. [k2] If it finds out that something's [k2c] going on, or already happened, it's [k2b] detective. [k3] And if it [k3c] limits the damage, or puts things back, it's [k3b] corrective.

## The ones that came before (prevent)

```screen
# Three preventive controls, and __@ti1=yellow one click__
[left 34]
image security-training-room 1:1 w=420
[right]
table Control | <That night
- @p1 Email filter | @p1b __@p1c=yellow Missed one__ email
- @p2 Training | @p2b __@p2c=yellow One person clicked__
- @p3 Firewall | @p3b __@p3c=yellow Nobody came in__ that way
--- @bad
# Were they __@ti2 bad controls__?
[left 42]
image calendar 1:1 w=460
[right]
big @bad1 No. Think of __@bad2 all the other nights__
text @bad3 Nothing happened, // so __@bad4 nobody tells that story__
--- @p4
# One of them __@ti3 did hold__
[left 42]
image role-uniforms 1:1 w=480
[right]
big @p5 This account opens only __@p5b purchasing's files__
list ticks
- (x@p6) @p6 Purchasing: __@p6b=yellow locked__
- (v@p7) @p7 Payroll: __@p7b* out of reach__
- (v@p8) @p8 The ledger: __@p8b* out of reach__
text @p9 So it made the attack __@p9b* smaller__
```

Start on the left, with the preventive ones. [p1] The filter stops thousands of bad emails a day at Bear, [p1b] and it [p1c] missed one. [p2] People get trained. [p2b] One of them was tired, and [ti1] [p2c] clicked. [p3] The firewall keeps strangers out, [p3b] but [p3c] nobody broke in. An employee opened the door from the inside. [bad] Does that make them [ti2] bad controls? [pause 1] [bad1] No. Think of [bad2] all the nights when nothing happened. [bad3] You just don't [bad4] get a story about those. [p4] And one of them [ti3] did work. [p5] This person can only open [p5b] purchasing's files, [p6] so [p6b] that's all the program could lock. It couldn't open [p7] [p7b] payroll, [p8] or [p8b] the ledger. [p9] A preventive control can fail at stopping the attack, and still [p9b] make it smaller.

## Find the odd line (detect)

```screen
# One of these lines __@ti1=yellow is not like the others__
code The file server's log, Tuesday night
- @g0 11:12 p.m.  nightly job   copied   1 file
- @g0 11:20 p.m.  suppliers     sent     6 files
- @g0 11:31 p.m.  suppliers     sent     4 files
- (hl@odd) @g0 11:38 p.m.  purchasing    changed  412 files
- @g0 11:38 p.m.  suppliers     sent     2 files
--- @n1
# Why is that line __@ti2 so strange__?
[left 42]
image moon 1:1 w=440
[right]
list ticks
- (x@n2) @n2 The owner of the account ;; is at home, __@n3=yellow asleep__
- (x@n4) @n4 412 files in one minute ;; is __@n5=yellow more than anybody can do__
--- @si
# One system __@ti3 puts the clues together__
[left 42]
image siem-log-radar 1:1 w=480
[right]
big @si1 It collects __@si2 the logs from everywhere__
list plain
- @si3 __@si3b* Security information // and event management (SIEM)__
- @si4 The filter knew __@si4b about the email__
- @si5 The file server knew __@si5b about the files__
- @si6 11:41 p.m.: it __@si6b wakes somebody up__
--- @n6
# A detective control __@ti4 tells somebody__
[left 42]
image siren 1:1 w=440
[right]
list ticks
- (x@n7) @n7 It __@n7b=yellow did not stop__ anything
- (v@n8) @n8 It __@n8b told somebody__
text @n9 That only helps __@n9b if somebody is listening__
```

Now it's 11:38. [g0] This is from the log on the file server. [ti1] One of these lines should worry you. Can you see it? [pause 1.5] [odd] An account in purchasing changed 412 files, in one minute. [n1] [n2] The person who owns that account is at home, [n3] asleep. [n4] And [n5] nobody can change 412 files in a minute, [ti2] even wide awake. [si] Bear has a system that [si1] collects [si2] the logs from everywhere, and looks for things like this. [si3] It's called a {SIEM|sim}, for [si3b] security information and event management. [si4] The filter knew [si4b] about the email, [si5] and the file server knew [si5b] about the files. The {SIEM|sim} [ti3] puts the two side by side, and [si6] at 11:41, [si6b] it wakes somebody up. [n6] [n7] Notice that it [n7b] didn't stop anything. [n8] It [ti4] [n8b] told somebody. That's what detective means, and [n9] it's only worth something [n9b] if somebody's listening.

## Put it back (correct)

```screen
# From here on, __@ti1 everything is corrective__
[left 42]
image unplugged 1:1 w=480
[right]
list numbers
- @c1 Cut the laptop __@c1b off from the network__ ;; So it can't reach any more files
- @c2 __@c2b Restore the files__ from the backup
--- @los
# How much did Bear Co. __@ti2 really lose__?
timeline 0..60 pad=170
- @t0 0 __@t0b 11:00 p.m.__ ;; Last backup
- @t1 38 ^ __@t1b 11:38 p.m.__ ;; Files start to lock
- @t2 44 __@t2b 11:44 p.m.__ ;; Laptop cut off
- @t3 span green 0..44 __@t3b 44 minutes__
text @t4 The suppliers __@t4b can send those files again__
--- @c3
# Then close __@ti3 the way it came in__
[left 42]
image warranty-fix 1:1 w=480
[right]
big @c4 Install __@c4b the missing patch__
list plain
- @c5 On the exam, a patch is __@c5b* corrective__ ;; You fix something that you know is broken
- @c6 It also __@c6b stops the next attack__
--- @bk
# The backup was __@ti4 out of the laptop's reach__
[left 42]
image hard-drive 1:1 w=440
[right]
list ticks
- (x@b3) @b3 A backup on the same network ;; __@b3b=yellow can be locked, too__
- (v@b4) @b4 A backup that is offline ;; __@b4b cannot be reached__
text @b5 But it can't help with __@b5b=yellow files that were stolen__
```

The engineer gets the alert, and everything from here on is [ti1] corrective. [c1] First, stop it from spreading. The laptop comes [c1b] off the network, so the program can't reach any more files. [c2] Then [c2b] get the files back. [los] [t0] The last backup was at [t0b] 11 o'clock, [t1] and the locking started at [t1b] 11:38. [t2] By [t2b] 11:44, it was over. [t3] So [ti2] Bear needs whatever its suppliers sent to purchasing in [t3b] those 44 minutes. [t4] They can [t4b] send that again. [c3] And [ti3] at the end, [c4] somebody installs [c4b] the patch that was missing from that laptop. [c5] On the exam, a patch is on [c5b] the corrective list, since you're fixing something you know is broken. [c6] It also [c6b] stops the next attack. [pause 0.8] [bk] Why wasn't the backup locked, along with everything else? Because the laptop [ti4] couldn't reach it. [b3] If a backup sits on the same network, [b3b] ransomware can lock that, too. [b4] So a company keeps at least one copy offline, [b4b] where nothing on the network can get to it. [b5] And know what a backup can't do. Some of these gangs [b5b] steal the files before they lock them. You can restore a file. You can't make it secret again.

## Take one away (missing)

```screen
# Without the alert, __@ti1=yellow it runs all night__
svg h=420
<g data-at="b1" data-fx="fade"><text x="0" y="36">With an alert at 11:41</text><bar x="0" y="62" width="14" lines="3" class="green" /><text x="50" y="114" font-weight="500" hl="b1b">6 minutes</text></g>
<text x="0" y="256" data-at="b2" data-fx="fade">Nobody knows until 8:00 a.m.</text>
<bar x="0" y="282" width="1150" class="gray" data-at="b2" data-fx="sweep" />
<text x="1180" y="334" font-weight="500" data-at="b2c" data-fx="fade" hl="b2b=yellow">8 hours, 22 minutes</text>
--- @m2
# Without the backup, __@ti2=yellow you can only watch__
[left 42]
image empty-bucket 1:1 w=460
[right]
list ticks
- (v@m3) @m3 11:41: __@m3b you know all about it__
- (x@m4) @m4 There is __@m4b=yellow nothing to restore__
--- @m5
# Each kind __@ti3 covers for the one before it__
buckets h=230
- @m6 ![closed-door] Preventive
  - @m6b It __@m6c=yellow fails sometimes__
- @m7 ![bell] Detective
  - @m7b __@m7c Somebody finds out__
- @m8 ![restore-test] Corrective
  - @m8b __@m8c It is put right__
text @m9 20 controls, all preventive? __@m9b* Ask about the night they fail__
```

So which one saved Bear? Take one away, and see. [b1] That night, the program ran for [b1b] six minutes. [b2] Now take away the alert. Nobody knows anything until the first person comes in at 8, and by then, [b2c] it's been running for [b2b] more than eight hours. It's the same attack, and the same backup. But now, it's [ti1] a whole night of locked files. [m2] Or keep the alert, and take away the backup. [m3] At 11:41, [m3b] you know all about it, [m4] and [ti2] there's [m4b] nothing to restore. [m5] You need all three kinds, because each one [ti3] covers for the one before it. [m6] [m6b] Prevention [m6c] fails sometimes. [m7] [m7b] Then you have to [m7c] find out, [m8] [m8b] and [m8c] put it right. [m9] So if a company shows you 20 controls, and all of them are preventive, [m9b] ask what happens on the night that they fail.

## Six more, one question (sort)

```screen
# Ask __@ti1* when it acts__
table The control | <When? | <So it is
- @s1 Reading the audit trail each morning | @s1b __@s1c After__ | @s1d __@s1e Detective__
- @s2 Encrypting the customer file | @s2b __@s2c Before__ | @s2d __@s2e Preventive__
- @s3 The incident response plan | @s3b __@s3c After__ | @s3d __@s3e Corrective__
--- @sec
# Three more, __@ti2 the same way__
table The control | <When? | <So it is
- @s4 An intrusion detection system | @s4b __@s4c During__ | @s4d __@s4e Detective__
- @s5 Removing software nobody uses | @s5b __@s5c Before__ | @s5d __@s5e Preventive__
- @s6 Restoring from a backup | @s6b __@s6c After__ | @s6d __@s6e Corrective__
--- @av
# One tool __@ti3 does all three__
[left 38]
image bug 1:1 w=440
[right]
big @av1 Anti-malware software
list plain
- @av2 Blocks a bad file: __@av2b* preventive__
- @av3 Finds one that is in: __@av3b* detective__
- @av4 Cleans up afterward: __@av4b* corrective__
text @av5 So go by __@av5b what it is doing__, // and not by the name of the tool
```

Let's sort six more. For each one, you only have to ask [ti1] when it acts. [s1] Somebody reads the audit trail every morning. [s1b] Whatever's in there [s1c] has already happened, [s1d] and now you find out. That's [s1e] detective. [s2] The customer file's encrypted. [s2b] That's in place [s2c] before anybody gets to it, [s2d] so it's [s2e] preventive. [s3] Something's gone wrong, and people follow the incident response plan. [s3b] That comes [s3c] after the event, and it limits the damage. [s3d] So it's [s3e] corrective. [sec] Here are [ti2] the other three. [s4] An intrusion detection system [s4b] raises an alarm [s4c] while it's happening. [s4d] It's [s4e] detective. [s5] {IT|I T} removes software that nobody uses, which is called hardening. [s5b] That's one way in less, [s5c] before anybody tries it. [s5d] So it's [s5e] preventive. [s6] And somebody restores from a backup. [s6b] That's [s6c] after, and it's a repair, [s6d] so it's [s6e] corrective. [pause 0.8] [av] There's one that fits everywhere. [av1] Anti-malware software [av2] [av2b] blocks a bad file, [av3] [av3b] it finds one that's already in, [av4] [av4b] and it cleans up afterward. That's prevent, detect, and correct, so [ti3] it does all three. [av5] So don't classify the tool. Classify [av5b] what it's doing in the question.

## One letter apart (pairs)

```screen
# Detection or prevention? __@ti1 Look at one letter__
buckets h=250
- @i1 ![alarm-watch] IDS
  - @i1b Intrusion __@i1c detection__ system
  - @i1d It raises an alarm: __@i1e* detective__
- @i2 ![spending-line-guard] IPS
  - @i2b Intrusion __@i2c prevention__ system
  - @i2d It blocks the traffic: __@i2e* preventive__
--- @fw
# The same firewall __@ti2 can be part of both__
[left 42]
image firewall 1:1 w=460
[right]
list plain
- @fw1 The rules block traffic ;; @fw1b __@fw1c* Preventive__
- @fw2 Somebody reads the log ;; @fw2b __@fw2c* Detective__
--- @lk
# One event can __@ti3 set off two controls__
[left 42]
image keyboard 1:1 w=460
[right]
big @lk1 Five wrong passwords in a row
list plain
- @lk2 The account locks ;; @lk2b __@lk2c* Preventive__: there is no sixth try
- @lk3 An alert goes to IT ;; @lk3b __@lk3c* Detective__: somebody finds out
```

Some of them sound almost the same, so read slowly. [i1] An {IDS|I D S} is [i1b] an intrusion [i1c] detection system. It sees an attack, [i1d] and it raises an alarm. That's [i1e] detective. [i2] Change [ti1] one letter, and you have an {IPS|I P S}, [i2b] an intrusion [i2c] prevention system. It sees the same attack, [i2d] and it blocks the traffic. That's [i2e] preventive. [fw] The firewall can fool you, too. [fw1] Its rules block traffic, [fw1b] so that's [fw1c] preventive. [fw2] But when somebody reads the firewall's log the next morning, [fw2b] that's [fw2c] detective, and [ti2] it's the very same box. [lk] And sometimes, [ti3] one event sets off two controls. [lk1] Somebody types five wrong passwords in a row. [lk2] The account locks, so there's no sixth try. [lk2b] That's [lk2c] preventive. [lk3] And an alert goes to {IT|I T}, [lk3b] so that somebody finds out. That one's [lk3c] detective.

## The three jobs (recap)

```screen
# Three jobs, and __@ti1 what an auditor asks to see__
[left 74]
recap
- @r1 :shield-check: Preventive | @r1b __@r1c* The settings__, on every machine
- @r2 :bell-ring: Detective | @r2b __@r2c* Who got the alert__, and what they did
- @r3 :wrench: Corrective | @r3b __@r3c* A restore__ that somebody tested
[right]
image it-auditor-at-rack 1:1 w=360
```

Here's the short version, with [ti1] something for the auditor in each one. [r1] A preventive control keeps it from happening. [r1b] So look at [r1c] the settings, and look at every machine, not only one. [r2] A detective control finds out. [r2b] Ask [r2c] who got the alert, when, and what they did about it. [r3] And a corrective control limits the damage, and repairs it. [r3b] Ask to see [r3c] the last restore that somebody really tested.

## Where to go next (outro)

[links] So nothing stopped the attack, and Bear was still open on Wednesday. [next] In the next video, somebody takes over an account that belongs to the SEC. We'll see how passwords fail, and what you can add to one.
