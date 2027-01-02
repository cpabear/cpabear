---
number: 8.4
title: The stages of an attack: // Target, 2013
subtitle: Six stages, and what could have ended each one
bear: camera
spoken: shine
strip: Reconnaissance | Gaining access | Escalation | Maintaining | Exploitation | Covering tracks
---

## The alarm was right (hook)

```screen
# A big attack goes __@ti1 in stages__
[left 42]
image map-and-footprints 1:1 w=470
[right]
big @i1 The exam has __@i1b six of them__
text @i2 We'll follow __@i2b one real attack // through all six__
--- @d0
# The alarm rang, and __@ti2 it was right__
logo target
svg h=370
<picture name="siren" x="190" y="230" width="230" height="230" /><text x="190" y="300" text-anchor="middle" font-weight="500" hl="d1b">November 30</text><text data-at="d1" x="190" y="352" text-anchor="middle" class="ax">An alarm goes off</text>
<road y="120" from="340" to="620" data-at="d2" /><picture name="card" x="780" y="230" width="240" height="230" /><text data-at="d2" x="780" y="300" text-anchor="middle" font-weight="500">December 2</text><text data-at="d2" x="780" y="352" text-anchor="middle" class="ax">Card numbers start to leave</text>
<road y="120" from="930" to="1200" data-at="d3" /><picture name="government" x="1370" y="230" width="260" height="230" /><text data-at="d3" x="1370" y="300" text-anchor="middle" font-weight="500">December 12</text><text data-at="d3" x="1370" y="352" text-anchor="middle" class="ax">The Justice Department</text>
text @d4 Target says that it didn't know __@d4b=yellow until then__
```

An attack on a big company doesn't happen all at once. It goes [ti1] in stages, and [i1] the exam has [i1b] six of them. [i2] We're going to follow [i2b] one real attack through all six. [pause 0.8] [d0] It's the Saturday after Thanksgiving in 2013, in the middle of the holiday shopping. At Target, [d1] an alarm goes off. [d1b] The security software has found something on a server that shouldn't be there. [ti2] And it's right. But according to Bloomberg Businessweek, the security team doesn't react. [d2] Two days later, customers' card numbers reportedly start to leave, and it goes on for about two weeks. [d3] And on December 12, the Justice Department gets in touch. [d4] Target's own people told Congress that they didn't know [d4b] until then. [title] In this video, we'll go through the six stages, and at each one, we'll ask what could've ended it.

## Who says so (source)

```screen
# A Senate committee's staff __@ti1 wrote a report__
logo target
[left 38]
image government 1:1 w=450
[right]
big @p2 __@p2b 40 million__ card accounts
text @p3 And names, addresses, and phone numbers // for __@p3b up to 70 million__ customers
small @p1 Senate staff report, March 2014
--- @p4
# Listen for __@ti2=yellow "reportedly"__
[left 38]
image newspaper 1:1 w=450
[right]
list plain
- @p4b It was built from __@p4c news stories__ // and security experts
- @p4d The whole story // __@p4e might not be known__
- @p5 The staff asked __@p5b where somebody // could've stopped it__
```

First, how do we know any of this? [p1] In March 2014, the staff of a Senate committee [ti1] wrote a report on it. [p2] About [p2b] 40 million card accounts were exposed, [p3] and names, addresses, and phone numbers for [p3b] up to 70 million customers. [p4] [p4b] The staff worked from [p4c] news stories, and from what security experts had found. [p4d] They say themselves that the whole story [p4e] might not be known yet. So you're going to hear "appears" and [ti2] "reportedly" a lot, and you should. [p5] What they wanted to know is [p5b] where somebody could've stopped it. That's our question, too.

## Before anybody touched anything (recon)

```screen
strip done 1 @s3 Less in public
# __@ti1* Reconnaissance__ is gathering information
[left 38]
image magnifier 1:1 w=440
[right]
list plain
- @s1 Brian Krebs, a reporter, looked into it
- @s2 They may have started with // __@s2b a simple internet search__
- @s2c There were pages for suppliers, // and for managing the buildings
- @s2d __@s2e=yellow Anybody__ could open them
- @s3 So __@s3b put less out there__
--- @a0
strip 2
# __@ti2* Gaining access__: they came in through a contractor
svg h=370
<picture name="phishing" x="150" y="230" width="220" height="220" /><text data-at="a1b" x="150" y="300" text-anchor="middle" font-weight="500">An email</text><text data-at="a1b" x="150" y="352" text-anchor="middle" class="ax">With malware in it</text>
<road y="120" from="270" to="420" data-at="a1c" /><picture name="office" x="560" y="230" width="220" height="230" /><text data-at="a1" x="560" y="300" text-anchor="middle" font-weight="500">A contractor</text><text data-at="a1" x="560" y="352" text-anchor="middle" class="ax">Heating and cooling</text>
<road y="120" from="690" to="840" data-at="a2" /><picture name="green-key" x="980" y="230" width="200" height="220" /><text data-at="a2" x="980" y="300" text-anchor="middle" font-weight="500" hl="a2b">A stolen sign-in</text><text data-at="a2" x="980" y="352" text-anchor="middle" class="ax">For sending its bills</text>
<road y="120" from="1100" to="1250" data-at="a2c" /><picture name="store" x="1400" y="230" width="250" height="230" /><text data-at="a2c" x="1400" y="300" text-anchor="middle" font-weight="500">Target's network</text>
--- @a25
strip done 2 @a4 A second factor
# What would have made that sign-in __@ti3 useless__?
[left 38]
image smartphone 1:1 w=440
[right]
big @a3 __@a3b A second factor__
list plain
- @a4 Like __@a4b a code sent to a phone__
- @a5 Target __@a5b=yellow rarely asked__ // its low-level contractors for one
```

The first stage is [ti1] reconnaissance, which is just gathering information. [s1] A security reporter named Brian Krebs looked into this. [s2] According to Krebs, the attacker may have found out about Target's contractors with [s2b] a simple internet search. [s2c] When Krebs wrote about it, there were pages for suppliers, and pages about managing the buildings, and [s2d] [s2e] anybody could open them. It's hard to catch somebody who's only reading. [s3] So the best you can do is [s3b] put less out there. [a0] Stage two is [ti2] gaining access, and they reportedly didn't start with Target at all. [a1] They started with a small heating and cooling company in Pennsylvania. [a1b] Reports say that somebody there got an email with malware in it. [a1c] [a2] That company had [a2b] a sign-in to Target's network, for things like sending its bills, [a2c] and the attackers reportedly stole it. [a25] Now, what would've made that sign-in [ti3] useless? [pause 1.5] [a3] Target could've asked for [a3b] a second factor, [a4] like [a4b] a code sent to a phone. [a5] According to somebody who used to manage vendors at Target, it [a5b] rarely asked its low-level contractors for one.

## From the edge to the inside (escalate)

```screen
strip 3
# That sign-in only gets them __@ti1 to the edge__
svg h=370
<picture name="bills" x="230" y="230" width="280" height="230" /><text x="230" y="300" text-anchor="middle" font-weight="500" hl="e0b">Where the bills go</text>
<road y="120" from="430" to="1130" data-at="e0c" /><picture name="card" x="1330" y="230" width="260" height="230" /><text data-at="e0c" x="1330" y="300" text-anchor="middle" font-weight="500">Where the cards are</text><text data-at="e0c!" data-fx="fade" x="780" y="60" text-anchor="middle" font-weight="500">A long way</text>
--- @e1
# __@ti2* Escalation of privileges__: getting more power
[left 38]
image crown 1:1 w=450
[right]
list plain
- @e1b Start with __@e1c an ordinary account__
- @e1d End with one that __@e1e can do more__
- @e2 How they did it is __@e2b=yellow unclear__
--- @e2c
strip done 3 @e4 No defaults
# It may have been __@ti3=yellow a default account__
[left 38]
image software-box 1:1 w=450
[right]
list plain
- @e2d It comes with the software // when you buy it
- @e4 __@e4b Change it__, // or get rid of it
- @e5 The card industry's rules // __@e5b already say so__
```

So now they can probably sign in [ti1] [e0b] where the bills go. [e0c] That's a long way from the cards. [e1] Stage three is [ti2] escalation of privileges. [e1b] You start with [e1c] an ordinary account, [e1d] and you end up with one that [e1e] can do more. [e2] And the report says that it's [e2b] unclear exactly how they did it. [e2c] They may have used [ti3] a default account, [e2d] one that comes with a piece of software when you buy it. If that's right, then there was a simple answer. [e4] [e4b] Change the default accounts, or get rid of the ones that you don't need. [e5] You might remember that one from [e5b] the card industry's own list of requirements.

## They stayed for more than a month (stay)

```screen
strip 4
# __@ti1* Maintaining access__: they can come back tomorrow
[left 38]
image open-door 1:1 w=450
[right]
list plain
- @k3 They leave __@k3b a hidden program__ behind
- @k3c Or make __@k3d a new account__ // with a boring name
- @k4 You change the stolen password, // and __@k4b=yellow they're still in__
--- @k1
strip done 4 @k5 A strong firewall
# At Target, __@ti2=yellow a line was open__
svg h=320
<picture name="globe" x="200" y="230" width="230" height="230" /><text x="200" y="300" text-anchor="middle" font-weight="500">The internet</text>
<road y="120" from="360" to="1160" data-at="k1b" /><picture name="servers" x="1340" y="230" width="240" height="230" /><text x="1340" y="300" text-anchor="middle" font-weight="500">The card data</text><text data-at="k1" x="760" y="66" text-anchor="middle" font-weight="500" hl="k1+0.9=yellow">Open for more than a month</text>
text @k5 __@k5b A strong firewall__ doesn't let an inside server talk to just anybody
```

Stage four is [ti1] maintaining access. It means that they can come back tomorrow. [k3] Usually, somebody leaves [k3b] a hidden program behind, [k3c] or makes [k3d] a new account with a boring name. [k4] So when you find the stolen password and change it, you feel better, and [k4b] they're still in. We don't know exactly how it was done at Target. [k1] But the report says that they had access for over a month, and that [ti2] there was a line open, [k1b] from the internet to the part of the network that held the card data. [k5] So this is where [k5b] a strong firewall could've helped, one that doesn't let an inside server talk to just anybody.

## Across to the registers (move)

```screen
strip 5
# __@ti1* Network exploitation__: go to the data, and take it
svg h=320
<picture name="bills" x="230" y="230" width="280" height="230" /><text data-at="n1" x="230" y="300" text-anchor="middle" font-weight="500">In, with the bills</text>
<road y="120" from="430" to="1130" data-at="n2" /><picture name="card" x="1330" y="230" width="260" height="230" /><text data-at="n2" x="1330" y="300" text-anchor="middle" font-weight="500">Out, with the cards</text>
<g data-at="n4!" data-fx="fade"><rect x="768" y="0" width="24" height="240" rx="6" fill="var(--green)" /><text x="780" y="300" text-anchor="middle" font-weight="500" hl="n4+0.4">A wall here</text></g>
text @n3 Its most sensitive systems // __@n3b=yellow weren't kept apart__, it appears
--- @c0
# Now put it __@ti2 on a calendar__
table Date | <The attack | <The warnings
- @c1 Nov 12 | <They get into the network | <
- @c2 Nov 15 | <They're on a few registers | <
- @c3 Nov 28 | < | <__@c3b* Antivirus alert__
- @c4 Nov 30 | <They're on most of the registers | <__@c4b* Another alert__
- @c5 Dec 2 | <The data starts to leave | <__@c5b* And more alerts__
- @c6 Dec 12 | < | <The Justice Department
--- @c65
strip done 5 @c8 Answer the alarm
# The alarms rang, and __@ti3=yellow nobody answered__
[left 38]
image siren 1:1 w=440
[right]
list plain
- @c7 The software could've deleted it, // but the team __@c7b hadn't allowed that__
- @c7c It's possible that they took it // for __@c7d=yellow a false alarm__
- @c8 The missing control is __@c8b a person // who has to answer it__
```

Stage five is [ti1] network exploitation. They move through the network to what they came for, and they take it. [n1] Think about where they came in, with the bills, [n2] and where they ended up, with the cards. [n3] The report says they appear to have moved from one to the other. It says this suggests that Target didn't properly [n3b] keep its most sensitive systems apart. So a wall [n4] right here might've ended it. [c0] Now put it [ti2] on a calendar. [c1] The New York Times says that they got into the network on November 12. [c2] Three days later, they were reportedly on a few of the registers. [c3] Around the 28th, [c3b] the antivirus software noticed something. [c4] On the 30th, there was [c4b] another alert, and by then, they were on most of the registers. [c5] And there was [c5b] more on December 2, the day that the data started to leave. [pause 1] [c6] And here's the day that the Justice Department got in touch. [c65] So how many times did [ti3] somebody have a chance? [c7] According to Bloomberg, the software could've deleted it by itself, but the team [c7b] hadn't allowed that. [c7c] The report says it's possible that the team took it for [c7d] a false alarm, if the system went off all the time. That happens. [c8] But then the control you're missing isn't another alarm. It's [c8b] a person who has to answer it.

## The stage that nobody wrote about (tracks)

```screen
strip 6
# __@ti1* Covering tracks__: wiping the evidence
[left 42]
image wiped-footprints 1:1 w=470
[right]
list plain
- @g0 Nobody reported it __@g0b at Target__
- @g0c So here's __@g0d a made-up company__, // Bear Co.
--- @g1
strip done 6 @g2 Logs elsewhere
# Whoever controls the server __@ti2=yellow controls its log__
svg h=350
<rect x="0" y="0" width="700" height="330" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" /><rect x="840" y="0" width="700" height="330" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" />
<text x="40" y="66" font-weight="500">Bear Co.'s server</text><text x="660" y="66" text-anchor="end" class="ax">Its own log</text><text x="880" y="66" font-weight="500">The log server</text><text x="1500" y="66" text-anchor="end" class="ax" hl="g2b">Run by other people</text>
<path d="M40 92H660M880 92H1500" stroke="var(--road)" stroke-width="3" />
<g data-at="g1" data-fx="fade" data-out="g3"><text x="40" y="156" style="font-family:'JetBrains Mono',monospace">2:07  Signed in</text><text x="40" y="220" style="font-family:'JetBrains Mono',monospace">2:12  Files copied</text></g><text data-at="g3!" data-fx="fade" x="40" y="284" class="ax" hl="g3+0.5=yellow">Wiped</text>
<road y="165" from="716" to="824" data-at="g2" />
<g data-at="g2+0.8" data-fx="fade"><text x="880" y="156" style="font-family:'JetBrains Mono',monospace">2:07  Signed in</text><text x="880" y="220" style="font-family:'JetBrains Mono',monospace">2:12  Files copied</text></g><text data-at="g4!" data-fx="fade" x="880" y="284" style="font-family:'JetBrains Mono',monospace" hl="g5">2:41  Log cleared</text>
--- @g6
# Two signs __@ti3 to set an alert for__
[left 42]
image siem-log-radar 1:1 w=470
[right]
list plain
- @g6b __@g6c A log that was cleared__
- @g7 A server that __@g7b suddenly goes quiet__
--- @g8
# Two more things keep a log __@ti4 honest__
list numbers
- @g9 Storage that __@g9b nobody can change__ // once it's been written
- @g10 Clocks that __@g10b all agree__, // so you can put several logs in order
```

The last stage is [ti1] covering tracks. [g0] The report doesn't say that anybody erased a log [g0b] at Target, so let's not pretend. [g0c] Here's [g0d] a different company, Bear Co., to show what it looks like. [g1] Bear's server keeps a log of what happens on it. [g3] But [ti2] somebody who controls that server can wipe it. [g2] So each line should also go somewhere else, the moment that it's written, to a log server that [g2b] other people run. And look at that one. [pause 1.5] [g4] It's got one more line than the other. [g5] It wrote down that the log was cleared. [g6] So [ti3] set an alert [g6b] for [g6c] that, [g7] and for any server that [g7b] suddenly stops sending anything. [pause 0.8] [g8] Two more things [ti4] help. [g9] Keep the logs in storage that [g9b] nobody can change, once it's been written. [g10] And make sure that the clocks [g10b] all agree, so that you can put the logs from several systems in order, and see one story.

## It had passed (passed)

```screen
strip off
# Two months earlier, Target __@ti1=yellow had passed__
logo target
[left 38]
image approval-seal 1:1 w=440
[right]
list plain
- @f1 September 2013: it's certified // under the card industry's __@f1b PCI DSS__ ;; Payment Card Industry // Data Security Standard
- @f2 It had firewalls, // malware detection, and more
- @f2b __@f2c=yellow It wasn't enough__
--- @f2d
# Don't ask only whether __@ti2 there's an alarm__
[left 38]
image analysis-review-list 1:1 w=440
[right]
list numbers
- @f3 Ask for __@f3b last month's alerts__
- @f4 __@f4b Pick a few__ of them
- @f5 Find out __@f5b who looked__, // when, and what they did
```

Now here's what should bother an auditor. [f1] In September 2013, Target [ti1] was certified as compliant with the card industry's standard, [f1b] PCI DSS. Its chief financial officer told the Senate that. [f2] The same testimony listed what they had in place: firewalls, malware detection, intrusion detection, and more. [f2b] [f2c] It wasn't enough. [f2d] So if you only ask whether [ti2] there's an alarm, the answer is yes. [f3] Ask for [f3b] last month's alerts instead. [f4] [f4b] Pick a few of them, [f5] and find out [f5b] who looked at each one, when, and what they did.

## Name the stage (recap)

```screen
strip off
# Six stages, and six chances to stop it
recap
- @r1 :search: Looks around | @r1 __@r1b* Reconnaissance__
- @r2 :door-open: Gets in | @r2 __@r2b* Gaining access__
- @r3 :crown: Gets more power | @r3 __@r3b* Escalation of privileges__
- @r4 :repeat: Makes sure to come back | @r4 __@r4b* Maintaining access__
- @r5 :database: Goes to the data, and takes it | @r5 __@r5b* Network exploitation__
- @r6 :eraser: Cleans up | @r6 __@r6b Covering tracks__
--- @y0
# Two lists, and __@ti1 it's the same story__
buckets h=230
- @y1 ![map-and-footprints] The Cyber Kill Chain
  - @y1 Seven steps. Two of them: // building the malware, // and sending it
- @y2 ![three-gates] The six stages
  - @y3 Either way, there's a lot to do // __@y3b before anything's stolen__
--- @y4
# The attacker has to finish __@ti2 every step__
[left 42]
image hurdles 1:1 w=480
[right]
big @y5 You only have to // __@y5b stop one__
```

So here are the six. [r1] They [r1b] look around, [r2] they [r2b] get in, [r3] they [r3b] get more power, [r4] and they [r4b] make sure they can come back. [r5] They go [r5b] and get what they came for, [r6] and [r6b] they clean up. [y0] On the exam, you might also see the Cyber Kill Chain, from Lockheed Martin. That's the one that this report used. [y1] It has seven steps, and building the malware is one of them, and so is sending it. [y2] But [ti1] it's the same story, [y3] and either way, there are a lot of steps [y3b] before anything's stolen. The best line in the report is about that. [y4] The attacker has to finish [ti2] every step. [y5] You only have to [y5b] stop one.

## The seven steps, one by one (chain)

```screen
strip off
# The Cyber Kill Chain: __@ti1 getting in__
list numbers
- @h1 Reconnaissance ;; They look around
- @h2 Weaponization ;; They build the malware
- @h3 Delivery ;; They send it
- @h4 Exploitation ;; It runs
--- @h5a
# The Cyber Kill Chain: __@ti3 then what__?
list numbers from=5
- @h5 Installation ;; It settles in, so it can stay
- @h6 Command and control ;; It calls them, // and asks what to do next
- @h7 Actions on objectives ;; They take what they came for
--- @x0
# One word, __@ti2=yellow two meanings__
buckets h=230
- @x1 ![bug] Kill Chain: exploitation
  - @x1 The moment when // __@x1b the malware runs__
- @x2 ![network] Six stages: network exploitation
  - @x2 They cross the network, // and __@x2b take the data__
--- @w0
# One thing could have __@w0b ended each one__
table Stage | <What could have ended it
- @w1 Reconnaissance | <__@w1b Less in public__
- @w2 Gaining access | <__@w2b A second factor__
- @w3 Escalation of privileges | <__@w3b No default accounts__
- @w4 Maintaining access | <__@w4b A strong firewall__
- @w5 Network exploitation | <__@w5b Network segmentation__, and a person for every alert
- @w6 Covering tracks | <__@w6b Logs that other people keep__
```

Let's go through those seven quickly. The first four are about [ti1] getting in. [h1] Reconnaissance, they look around. [h2] Weaponization, they build the malware. [h3] Delivery, they send it. [h4] Exploitation, it runs. [h5a] [ti3] Then what? [h5] Installation, it settles in, so it can stay. [h6] Command and control, it calls them, and asks what to do next. [h7] And actions on objectives, they take what they came for. [pause 0.8] [x0] Be careful with one word here, because it has [ti2] two meanings. [x1] In the Kill Chain, exploitation is the moment when [x1b] the malware runs. [x2] In the six stages, network exploitation comes much later. That's when they cross the network, and [x2b] take the data. [pause 0.8] [w0] So back to our six, and what could've [w0b] stopped each one. [w1] [w1b] Put less in public. [w2] Ask for [w2b] a second factor. [w3] Get rid of [w3b] the default accounts. [w4] Have [w4b] a strong firewall. [w5] Put a wall between the vendors and the card data, which is called [w5b] network segmentation, and give every alert to a person. [w6] And keep the logs [w6b] where somebody else controls them.

## Where to go next (outro)

[links] So if you ever test an alarm, don't only ask whether it rings. Ask who's supposed to come. [next] In the next video, we'll draw a map of one company, and every way into it. Then we'll put a different kind of attacker at each door.
