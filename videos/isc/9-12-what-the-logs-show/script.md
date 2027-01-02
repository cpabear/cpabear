---
number: 9.12
title: What the logs show
subtitle: Six lines from one night
bear: isc
voice: Gillian
spoken: shine
links: Security Mitigation: the chapter, its practice questions, and simulations
---

## One line in a list (hook)

```screen
# __@ti1 A log__: a list of what happened on a computer
[left 38]
image log-lumber-reader 1:1 w=460
[right]
list plain
- @w1 Who __@w1b signed in__
- @w2 What they __@w2b opened__
- @w3 And what they __@w3b changed__
--- @one
# Is anything wrong with __@ti2 this line__?
[left 36]
image moon 1:1 w=430
[right]
code Grizzly Inc., Sunday
- (hl@o1) @o1 2:13 a.m.  ivy  signed in
text @o2 Ivy runs __@o2b the payroll system__
text @o3 The password __@o3b was right__
big @o4 __@o4b=yellow You can't tell__ from one line
--- @six
# Put __@ti3 six lines__ side by side
[left 38]
image siem-log-radar 1:1 w=460
[right]
big @x1 Then you know __@x1b* what happened__
text @x2 But a log that nobody reads __@x2b=yellow doesn't catch anyone__
```

[ti1] A log is a list of what's happened on a computer. [w1] It says who [w1b] signed in, [w2] what they [w2b] opened, [w3] and what they [w3b] changed. In this video, we'll read one, and find out what happened one night at Grizzly. [one] [ti2] Here's a line from it. [o1] On Sunday, at 2:13 in the morning, Ivy signed in. [o2] Ivy runs [o2b] the payroll system, and [o3] the password [o3b] was right. So is anything wrong? [pause 1.5] [o4] [o4b] You can't tell. Maybe Ivy couldn't sleep. [six] But if you put [ti3] six of those lines side by side, [x1] you'll know [x1b] exactly what happened. Somebody has to do that, though. [x2] A log that nobody reads [x2b] doesn't catch anyone. [title] So first, we'll read [line] three logs that all look fine. Then [siem] we'll put them together, and [story] go through the night. We'll see [watch] why nothing stopped it, [trust] how you know that a log's telling the truth, and [check] what you'd look at as the auditor.

## Three good excuses (line)

```screen
# Three people read __@ti1 three logs__
table Log | <What it says | <The excuse
- @l1 The way in from home | <@l1b __@l1b+0.3 Six wrong passwords__, and then a right one | <@l1c __@l1c+0.3 People mistype__
- @l2 The payroll system's accounts | <@l2b A new one: __@l2b+0.5 backup2__ | <@l2c __@l2c+0.3 IT does that__
- @l3 The payroll system's files | <@l3b __@l3b+0.3 4.2 gigabytes__ copied | <@l3c __@l3c+0.3 The nightly backup__
text @v1 Each of them saw __@v1b=yellow* only one piece__
```

Grizzly has a log on every system, and [ti1] three people read them. [l1] The first one reads the log of the VPN, which is the way in from home. [l1b] It says that Ivy's password was wrong six times, and then it was right. [l1c] Well, people mistype. [l2] The second one reads the list of accounts on the payroll system. [l2b] There's a new one on it, called backup2. [l2c] The {IT|I T} people do that all the time. [l3] And the third one looks at the payroll files. [l3b] Somebody's copied 4.2 gigabytes of them. [l3c] That could be the nightly backup. So three people looked, and they all found a good excuse for it. [v1] They weren't lazy. It's just that each of them [v1b] only saw one piece.

## Put them side by side (siem)

```screen
# __@ti1 A SIEM__ puts the logs together
[left 38]
image siem-log-radar 1:1 w=450
[right]
text @n1 __@n1b Security information and event management__
list numbers
- @c1 It __@c1b collects__ them
- @c2 It puts them __@c2b in one format__
- @c3 It __@c3b* links__ them
--- @fo
# Why do they need __@ti2 one format__?
table Log | <The same moment
- @f1 One writes | <@f1b __@f1b+0.3 2:13 a.m.__
- @f2 Another one | <@f2b __@f2b+0.3 02:13:22__
- @f3 And one in London | <@f3b __@f3b+0.3 09:13__
text @f4 You can't line them up __@f4b until they match__
--- @ru
# It links them __@ti3 with a rule__
code One of Grizzly Inc.'s rules
- (hl@r1) @r1 IF    5 wrong passwords
- (hl@r2) @r2 THEN  a right one, from a new country
- (hl@r3) @r3 THEN  a big copy, within an hour
- (hl@r4) @r4 RAISE AN ALARM
text @r5 On the exam, that is __@r5b* correlation__
```

So you need something that sees all of it. That's called [ti1] a {SIEM|sim}, which stands for [n1] [n1b] security information and event management. It does three things. [c1] It [c1b] collects the logs, from the firewall, the servers, and the laptops. [c2] It puts them all [c2b] in one format. [c3] And it [c3b] links them together. [fo] Why [ti2] one format? Well, [f1] one log writes [f1b] 2:13 a.m. [f2] Another one writes [f2b] 02:13, and 22 seconds. [f3] And one's in London, [f3b] where it's already 9:13. [f4] You can't line those up [f4b] until they all say it the same way. [ru] Then it links them, and it does that [ti3] with rules. Somebody has to write those. Here's one. [r1] If there are five wrong passwords, [r2] and then a right one, from a new country, [r3] and then a big copy, all within an hour, [r4] raise an alarm. [r5] On the exam, that linking's called [r5b] correlation.

## The whole night (story)

```screen
# The whole night, __@ti1 in six lines__
code Grizzly Inc., Sunday
- (hl@e1) @e1 2:05  VPN      ivy      wrong password x6
- (hl@e2) @e2 2:13  VPN      ivy      in, new country
- (hl@e3) @e3 2:18  PAYROLL  ivy      made backup2
- (hl@e4) @e4 2:24  PAYROLL  backup2  copied 4.2 GB
- (hl@e5) @e5 2:27  PAYROLL  backup2  cleared the log
- (hl@e6) @e6 2:28  SIEM              ALARM
--- @wh
# What was __@ti2 each step for__?
timeline 0..10 pad=190
- @k1 0.4 2:05 to 2:13 ;; __@k1b Getting in__
- @k2 3.5 ^ 2:18 ;; __@k2b Staying in__
- @k3 6.6 2:24 ;; __@k3b Taking the files__
- @k4 9.7 ^ 2:27 ;; __@k4b Hiding it__
text @k5 Change Ivy's password, and they come back __@k5b=yellow as backup2__
big @k6 So lock __@k6b* both accounts__
```

So here's [ti1] the whole night at Grizzly. [e1] At 2:05, Ivy's password is wrong, six times. [e2] At 2:13, it's right, and the sign-in comes from a country where Grizzly has nobody. [e3] At 2:18, Ivy's account makes a second one. That's backup2. [e4] At 2:24, backup2 copies 4.2 gigabytes of payroll files. [e5] At 2:27, it clears the log on the payroll system. [e6] And a minute later, the {SIEM|sim} raises the alarm. [wh] Now ask yourself [ti2] what each step was for. [k1] The first one's [k1b] getting in. Somebody else was trying passwords for Ivy's account, until one worked. [k2] The new account is for [k2b] staying in. [k3] Then they took [k3b] what they came for. [k4] And at the end, they tried [k4b] to hide it. That tells you what to do next. [k5] If you only change Ivy's password, they come back [k5b] as backup2. [k6] So you lock [k6b] both of them, and right away.

## Why didn't anything stop it? (watch)

```screen
# __@ti1 An IDS__ watches from the side
svg h=420
<picture name="router" x="160" y="250" width="230" height="230" />
<road y="140" from="310" to="1230" data-at="i1" />
<picture name="servers" x="1390" y="250" width="230" height="230" />
<g data-at="i2" data-fx="fade"><path d="M775 176V250" fill="none" stroke="var(--text)" stroke-width="4" stroke-dasharray="10 12" /><text x="815" y="226" class="sm ax" hl="i2+0.3">A copy</text></g>
<g data-at="i3" data-fx="fade"><picture name="siren" x="775" y="400" width="140" height="140" /><text x="875" y="350" font-weight="500" hl="i3b*">Raises an alarm</text></g>
small @i4 __@i4b Intrusion detection system__: a detective control
--- @ps
# __@ti2 An IPS__ stands in the way
svg h=420
<picture name="router" x="160" y="250" width="230" height="230" />
<road y="140" from="310" to="600" data-at="j1" />
<g data-at="j1" data-fx="fade"><picture name="firewall" x="775" y="250" width="230" height="230" /></g>
<road y="140" from="950" to="1230" data-at="j1+0.5" />
<picture name="servers" x="1390" y="250" width="230" height="230" />
<text x="775" y="330" text-anchor="middle" font-weight="500" data-at="j2" data-fx="fade" hl="j2+0.3*">Blocks the attack</text>
small @j3 __@j3b Intrusion prevention system__: a preventive control
--- @pr
# What can go wrong __@ti3 with each one__?
buckets h=210
- @p1 ![siren] __@p1+0.2 IDS__
  - @p1b The alarm rings, and __@p1c=yellow* nobody comes__
- @p2 ![firewall] __@p2+0.2 IPS__
  - @p2b It blocks __@p2c=yellow* a real customer__
```

Grizzly has two systems that watch the network. So what were they doing? The first one's [ti1] an {IDS|I D S}. [i1] The traffic goes past, and [i2] the {IDS|I D S} gets a copy of it. [i3] If it sees an attack, [i3b] it raises an alarm. It can't block anything, because nothing goes through it. [i4] That's [i4b] an intrusion detection system, and it's a detective control. [ps] The second one's [ti2] an {IPS|I P S}. [j1] This time, all of the traffic has to go through it. [j2] So if it sees an attack, it can stop it. [j3] That's [j3b] an intrusion prevention system, and it's a preventive control. [pr] And they go wrong [ti3] in different ways. [p1] With an {IDS|I D S}, [p1b] the alarm rings, and [p1c] nobody comes. [p2] With an {IPS|I P S}, [p2b] it can block [p2c] a real customer. But that Sunday, they both saw Ivy sign in, and neither of them did a thing.

## What does an attack look like? (normal)

```screen
# They were looking for __@ti1 attacks they know__
[left 38]
image checklist 1:1 w=440
[right]
text @s0 Each has a pattern, called __@s0b a signature__
big @s1 __@s1b Signature-based detection__
list ticks
- (v@s2) @s2 An attack that has __@s2b been seen before__
- (x@s3) @s3 A stolen password __@s3b=yellow that works__
- (x@s4) @s4 Something brand-new: __@s4b=yellow a zero-day__
--- @an
# Or you learn __@ti2 what is normal__
table | <Normal for Ivy | <That Sunday
- @a1 Day | <@a1b __@a1b+0.1 Weekdays__ | <@a2 __@a2+0.1=yellow Sunday__
- @a1c Time | <@a1d __@a1d+0.1 About 9 a.m.__ | <@a2b __@a2b+0.1=yellow 2:13 a.m.__
- @a1e Place | <@a1f __@a1f+0.1 Denver__ | <@a2c __@a2c+0.1=yellow Another country__
text @a3 __@a3b* Anomaly-based detection__ can catch something new
--- @er
# It can be wrong __@ti3 in two ways__
buckets h=210
- @f1 ![beach-hotel] __@f1+0.3 Ivy signs in on vacation__
  - @f1b An alarm, and __@f1c=yellow no attack__
  - @f1d __@f1e* A false positive__
- @f2 ![moon] __@f2+0.3 That Sunday night__
  - @f2b An attack, and __@f2c=yellow no alarm__
  - @f2d __@f2e* A false negative__
```

That's because they were looking for [ti1] attacks that they know. [s0] Every known attack has a pattern, which is called [s0b] a signature, and they compare what they see with a list of those. [s1] So that's [s1b] signature-based detection. [s2] It's good at anything that's [s2b] been seen before. [s3] But a password [s3b] that works isn't on the list. [s4] And neither's an attack that's brand-new. That's called [s4b] a zero-day. [an] The other way is to learn [ti2] what's normal. Ivy signs in [a1] [a1b] on weekdays, [a1c] at [a1d] about nine, [a1e] from [a1f] Denver. So [a2] a Sunday, [a2b] at 2 in the morning, [a2c] from another country, sticks out. [a3] That's called [a3b] anomaly-based detection, and it can catch something that nobody's seen before. [er] But it's [ti3] wrong more often. [f1] One day, Ivy goes on vacation, and signs in from the hotel. [f1b] There's an alarm, and [f1c] no attack. [f1d] That's [f1e] a false positive. [f2] And on that Sunday, those two systems had the opposite. [f2b] There was an attack, and [f2c] no alarm. [f2d] That's [f2e] a false negative.

## Is the log telling the truth? (trust)

```screen
# They cleared it __@t0 at 2:27__. So __@ti1 how can we read it__?
[left 38]
image eraser 1:1 w=440
[right]
list plain
- @t1 Every line was __@t1b sent away at once__
- @t2 Whoever runs a server __@t2b=yellow can change its log__
big @t3 So keep a copy __@t3b* that they can't touch__
text @t4 That means attackers, and __@t4b the company's own administrators__
--- @ck
# What if one clock is __@ti2 14 minutes slow__?
timeline 0..10 pad=190
- @u1 7 2:24 ;; The files leave
- @u2 1 2:10 ;; __@u2b=yellow The log says they leave__
- @u3 2.9 ^ 2:13 ;; Ivy's account signs in
text @u4 The files leave __@u4b=yellow before anybody is in__
big @u5 Every clock needs __@u5b* the same time source__
--- @ke
# How long do you __@ti3 keep them__?
[left 38]
image calendar 1:1 w=440
[right]
list plain
- @y1 Some break-ins are found __@y1b months later__
- @y2 You keep logs __@y2b for 30 days__
big @y3 Then the night you need __@y3b=yellow* is gone__
```

Now look at [t0] 2:27 again. They cleared the log on the payroll system. So [ti1] how can we read it? [pause 1] [t1] Because every line had already been [t1b] sent somewhere else, as it was written. [t2] Whoever runs a server [t2b] can change the log that's on it. [t3] So there has to be a copy [t3b] that they can't touch. [t4] That goes for attackers, and [t4b] for Grizzly's own administrators, too. [ck] The clocks matter as well. [u1] The files left at 2:24. But say that the payroll system's clock is [ti2] 14 minutes slow. [u2] Then its log [u2b] says 2:10. [u3] And nobody signed in until 2:13. [u4] So the files are gone [u4b] before anybody's in, and your story falls apart. [u5] That's why every clock gets its time from [u5b] the same place. [ke] And you have to [ti3] keep the logs for long enough. [y1] Some break-ins are only found [y1b] months later. [y2] If you keep your logs [y2b] for 30 days, [y3] the night that you need [y3b] is gone.

## You're the auditor (check)

```screen
# Does __@ti1 every server__ send its log?
svg h=330
<many name="server" count="40" across="10" x="0" y="10" size="56" step="78" green="38 39 40" data-at="q1c" />
<text x="880" y="70" font-weight="500" data-at="q1" data-fx="fade" hl="q1+0.3">40 servers on the list</text>
<text x="880" y="150" data-at="q1b" data-fx="fade" hl="q1b+0.3">37 send their logs</text>
<text x="880" y="230" data-at="q1c" data-fx="fade" hl="q1c+0.3*">3 are silent</text>
text @q1d Somebody could be in there tonight, and __@q1e=yellow you wouldn't know__
--- @wl
# Is the log writing down __@ti4 the right things__?
table | <Worth keeping
- @g1 Sign-ins | <@g1b The wrong ones, __@g1c and the right ones__
- @g2 Accounts | <@g2b New ones, and __@g2c changes to anybody's rights__
- @g3 Administrators | <@g3b __@g3c Whatever they do__
- @g4 The firewall | <@g4b What it stopped, __@g4c and what it let in__
text @g5 With only the wrong passwords, you would have __@g5b=yellow* one line out of six__
--- @wc
# Who can __@ti2 change the central copy__?
[left 38]
image access-list-review 1:1 w=440
[right]
list plain
- @q2 Look at __@q2b who has the rights__
- @q3 The people who run the servers __@q3b* shouldn't be on that list__
- @q4 And check that __@q4b the clocks agree__
--- @al
# Did anybody __@ti3 do something__ about the alarms?
list plain
- @z1 Pick ((@z1b 25)) alarms
- @z2 Each one needs a note: __@z2b what somebody found__
- @z3 Ours rang on __@z3b Sunday, at 2:28 a.m.__
- @z4 The first person looked on __@z4b=yellow Monday, at 9 a.m.__
big @z5 That is __@z5b=yellow* more than 30 hours__
```

So say that you're the auditor. What do you check? First, does [ti1] every server send its log? [q1] You take the list of everything that Grizzly owns, and there are 40 servers on it. [q1b] 37 of them are sending. [q1c] Three are silent. [q1d] So somebody could be in there tonight, and [q1e] you wouldn't know. [wl] Second, is it writing down [ti4] the right things? [g1] For sign-ins, you want [g1b] the wrong passwords, [g1c] and the right ones, too. [g2] For accounts, you want [g2b] new ones, and [g2c] any change to what somebody's allowed to do. [g3] You want [g3b] [g3c] whatever the administrators do. [g4] And from the firewall, you want [g4b] what it stopped, [g4c] and what it let in. [g5] Say that Grizzly had only kept the wrong passwords. Then you'd have [g5b] one line out of six, and it's the one that looks like a typo. [wc] Third, who can [ti2] change the central copy? [q2] You look at [q2b] who's got the rights. [q3] If the people who run the servers can delete lines in there, [q3b] then it isn't much use as evidence. [q4] And while you're at it, you check that [q4b] the clocks agree. [al] And last, did anybody [ti3] do something? [z1] You pick [z1b] 25 alarms, [z2] and for each one, you ask to see [z2b] what somebody found. [z3] Ours rang on Sunday, [z3b] at 2:28 in the morning. [z4] And the first person to look at it came in [z4b] on Monday, at nine. [z5] That's [z5b] more than 30 hours. So the log did its job. The people didn't.

## Six lines to remember (recap)

```screen
# __@ti1 One line__ tells you little, and six tell a story
recap
- @r1 :list: SIEM | @r1b Collects, puts in one format, and __@r1c* links__
- @r2 :bell: IDS | @r2b Watches a copy, and __@r2c* raises an alarm__
- @r3 :shield: IPS | @r3b Stands in the way, and __@r3c* blocks__
- @r4 :search: Signature, or anomaly | @r4b What is __@r4c* known__, or what is __@r4d* not normal__
- @r5 :lock: A log you can trust | @r5b __@r5c* Out of reach__, on time, and kept
- @r6 :user: An alarm | @r6b Somebody __@r6c* has to come__
```

So [ti1] one line tells you very little. [r1] A {SIEM|sim} [r1b] collects the logs, puts them in one format, and [r1c] links them. [r2] An {IDS|I D S} [r2b] watches a copy, and [r2c] raises an alarm. [r3] An {IPS|I P S} [r3b] stands in the way, and [r3c] blocks it. [r4] Signatures find [r4b] [r4c] what's known, and anomalies are [r4d] what isn't normal. [r5] You can trust a log if [r5b] it's [r5c] out of everybody's reach, the clocks agree, and it's been kept. [r6] And when the alarm rings, [r6b] somebody [r6c] has to come.

## Where to go next (outro)

[links] So if you ever set up an alarm, decide first who gets out of bed for it. [next] In the next video, a company pays somebody to break in. It works, three days after a scan that found nothing serious. We'll see how that can happen, and then count the days until it's fixed.
