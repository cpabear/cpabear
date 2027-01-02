---
number: 10.3
title: What a data loss tool // can and cannot see
subtitle: One customer file, and every way out of the office
bear: camera
spoken: shine
---

## Hugo's last day (hook)

```screen
# __@ti1* Data loss prevention__ keeps secrets in the building
[left 42]
image lastday 1:1 w=480
[right]
big @h1! Friday, Hugo's last day
list plain
- @h2 On Monday, he starts // __@h2b at another agency__
- @h3 On his laptop: // ((@h3b 500 customers)), // and their Social Security numbers
--- @rep
# On Monday, __@rep1 the tool's report__ comes out
[left 42]
image letter 1:1 w=480
[right]
big @bl! Blocked: ((@bl2 3))
list plain
- @st It tells you __@st2 what the tool stopped__
- @ns It can't tell you // __@ns2=yellow what the tool didn't see__
```

A company's secrets can walk out of the door with anybody who works there. [ti1] Data loss prevention is a tool that tries to stop them. Let's see how good one is. [h1] It's Friday afternoon, and it's Hugo's last day at Larch Insurance. [h2] On Monday, he starts at [h2b] another agency, across town. [h3] And on his laptop, there's a file with [h3b] 500 customers in it, and their Social Security numbers. [rep] On Monday morning, somebody at Larch opens [rep1] the tool's report. It says, [bl] [bl2] blocked, 3. So is that a good report? [st] It tells you [st2] what the tool stopped. [ns] It can't tell you [ns2] what the tool didn't see. [title] In this video, [doors] we'll find every way out of the office, [rule] and see what the tool does at each one. [tune] We'll set its limit. [tries] Then Hugo tries six times, [saw] and we'll see what got through, [fix] how to close each gap, [report] and what you'd ask about that report. [around] And we'll see what Larch could've done before Friday.

## A guard has to stand somewhere (doors)

```screen
# Think of it as __@ti1 a guard__
[left 38]
image spending-line-guard 1:1 w=440
[right]
list plain
- @dl Data loss prevention, or __@dl2* DLP__
- @on A guard can only watch // __@on2 the door he's standing at__
--- @ds
# Five ways out, and __@ti2 three places to stand__
svg h=500
<g data-at="d1" data-fx="fade"><picture name="envelope" x="140" y="190" width="185" height="185" /></g>
<text data-at="d1" data-fx="fade" x="140" y="252" text-anchor="middle" font-weight="500">Email</text>
<g data-at="d2" data-fx="fade"><picture name="laptop" x="465" y="190" width="185" height="185" /></g>
<text data-at="d2" data-fx="fade" x="465" y="252" text-anchor="middle" font-weight="500">Web upload</text>
<g data-at="d3" data-fx="fade"><icon name="usb" x="790" y="50" size="120" /></g>
<text data-at="d3" data-fx="fade" x="790" y="252" text-anchor="middle" font-weight="500">USB stick</text>
<g data-at="d4" data-fx="fade"><picture name="big-copier" x="1115" y="190" width="185" height="185" /></g>
<text data-at="d4" data-fx="fade" x="1115" y="252" text-anchor="middle" font-weight="500">Printer</text>
<g data-at="d5" data-fx="fade"><picture name="office-in-the-cloud" x="1440" y="190" width="185" height="185" /></g>
<text data-at="d5" data-fx="fade" x="1440" y="252" text-anchor="middle" font-weight="500" hl="d5b">Shared link</text>
<path d="M50 300H555" fill="none" stroke="var(--road)" stroke-width="4" stroke-linecap="round" data-at="n1" data-fx="fade" />
<text data-at="n1" data-fx="fade" x="302.5" y="360" text-anchor="middle" font-weight="500" hl="n1b*">Network DLP</text>
<text class="ax" data-at="n1" data-fx="fade" x="302.5" y="410" text-anchor="middle">Watches what leaves</text>
<text class="ax" data-at="n1" data-fx="fade" x="302.5" y="456" text-anchor="middle">the office network</text>
<path d="M700 300H1205" fill="none" stroke="var(--road)" stroke-width="4" stroke-linecap="round" data-at="n2" data-fx="fade" />
<text data-at="n2" data-fx="fade" x="952.5" y="360" text-anchor="middle" font-weight="500" hl="n2b*">Endpoint DLP</text>
<text class="ax" data-at="n2" data-fx="fade" x="952.5" y="410" text-anchor="middle">Watches on</text>
<text class="ax" data-at="n2" data-fx="fade" x="952.5" y="456" text-anchor="middle">the laptop itself</text>
<path d="M1350 300H1530" fill="none" stroke="var(--road)" stroke-width="4" stroke-linecap="round" data-at="d5c" data-fx="fade" />
<text data-at="n3" data-fx="fade" x="1440" y="360" text-anchor="middle" font-weight="500" hl="n3b*">Cloud DLP</text>
<text class="ax" data-at="n4" data-fx="fade" x="1440" y="410" text-anchor="middle" hl="n4b=yellow*">Larch doesn't</text>
<text class="ax" data-at="n4" data-fx="fade" x="1440" y="456" text-anchor="middle" hl="n4b=yellow*">have it</text>
```

The tool's called [dl] data loss prevention, or [dl2] DLP. [ti1] Think of it as a guard. [on] A guard can only watch [on2] the door that he's standing at, [ds] so let's look at the doors. [d1] There's email. [d2] There's a website that you can upload a file to. Both of those leave through the office network, [ti2] so one guard can stand there and watch. [n1] That's [n1b] network DLP. [d3] Then there's a USB stick, [d4] and there's the printer. Those don't go through the network's front door. [n2] Somebody has to watch on the laptop itself. That's [n2b] endpoint DLP. An endpoint's just a device that somebody uses. [d5] And Larch keeps its files in the cloud, where you can [d5b] make a link and send it to anybody. [d5c] A file that goes that way never comes through the office at all. [n3] You'd need [n3b] a guard in the cloud, [n4] and [n4b] Larch hasn't got one.

## What the guard does (rule)

```screen
# It looks inside, and then __@ti1 it follows a rule__
doc Outgoing email ;; Friday, 4:05 p.m.
- @q1 Attached | customers.xlsx
- @q2 Social Security numbers found | ((@q2b 500))
- @q3 Most that one email can have | ((@q3b=black 10))
- @q4 Going to | __@q4b=yellow Hugo, at home__
- @q5 What the tool did | __@q5b* Blocked it, and told security__
--- @op
# It can do __@op1 more than block__
cards h=270
- @o1 ![siren] Tell security ;; __@o1b An alert__
- @o2 ![closed-door] Hold it ;; Until __@o2b somebody looks__
- @o3 ![padlock] Encrypt it ;; For __@o3b the right person__
--- @dp
# But it all __@dp1 depends on the rule__
[left 38]
image passport 1:1 w=440
[right]
list plain
- @r1 What does the number __@r1b look like__?
- @r2 How many is __@r2b too many__?
- @r3 Next year, Larch starts to keep // __@r3b passport numbers__
- @r4 No rule for them? // The guard __@r4b=yellow holds the door open__
--- @st
# The exam's names for __@st1 the three steps__
svg h=520
<trail y="250" stops="p1 200, p2 730, p3 1260" />
<picture name="magnifier" x="200" y="215" width="190" height="190" />
<text data-at="p1" data-fx="fade" x="200" y="330" text-anchor="middle" font-weight="500" hl="p1b">Inspect the content</text>
<text class="ax" data-at="p1" data-fx="fade" x="200" y="382" text-anchor="middle">What is in it?</text>
<picture name="envelope" x="730" y="215" width="190" height="190" />
<text data-at="p2" data-fx="fade" x="730" y="330" text-anchor="middle" font-weight="500" hl="p2b">Consider the context</text>
<text class="ax" data-at="p2" data-fx="fade" x="730" y="382" text-anchor="middle">Who is sending it, and where?</text>
<picture name="siren" x="1260" y="215" width="190" height="190" />
<text data-at="p3" data-fx="fade" x="1260" y="330" text-anchor="middle" font-weight="500" hl="p3b">Enforce the policy</text>
<text class="ax" data-at="p3c" data-fx="fade" x="1260" y="382" text-anchor="middle">Block, quarantine,</text>
<text class="ax" data-at="p3c" data-fx="fade" x="1260" y="430" text-anchor="middle">encrypt, or alert</text>
<text data-at="p3d" data-fx="fade" x="1260" y="495" text-anchor="middle" hl="p3e">Quarantine: hold it</text>
```

At 4:05, Hugo tries the first door. [q1] He attaches the file to an email. What does the guard do? First, [ti1] it looks inside. [q2] It finds [q2b] 500 numbers that are written like Social Security numbers. [q3] And Larch has a rule. More than [q3b] 10 in one email is too many. [q4] Then it looks at who's sending it, and where it's going. It's going to [q4b] Hugo's own address, at home. [q5] So the tool [q5b] blocks it, [op] [op1] [o1] and it sends security [o1b] an alert. [o2] It could also [o2b] hold the email, [o3] or [o3b] encrypt it. [dp] But all of that [dp1] depends on the rule. [r1] Somebody had to say what the number [r1b] looks like, [r2] and how many is [r2b] too many. [r3] Say that next year Larch starts to keep [r3b] passport numbers, too. [r4] If nobody writes a rule for those, the guard will [r4b] hold the door open for them. [pause 0.8] [st] The exam has names for [st1] the three steps. [p1] The tool [p1b] inspects the content. [p2] It [p2b] considers the context. [p3] And it [p3b] enforces the policy. [p3c] That means block, quarantine, encrypt, or alert. Quarantine's [p3d] just the exam's word for [p3e] holding it.

## Why 10, and not 1? (tune)

```screen
# Larch's limit is ((@ti0=black 10)). __@ti1 Where do you set it__?
cards h=270
- @l1 ![postbox] Too low: 1 ;; A customer asks about his own policy. __@l1b=yellow Blocked__
- @l2 ![open-gate] Too high: 1,000 ;; Hugo's 500 __@l2b=yellow go out__
--- @nm
# Both mistakes have __@ti2 a name__
table | What happened | So
- @f1 __@f1b* False positive__ | @f1c It stopped an honest email | @f1d People get __@f1e angry, and go around it__
- @f2 __@f2b* False negative__ | @f2c It missed a real leak | @f2d __@f2e Nobody knows__
--- @cl
# The limit comes from __@ti3 the company's own list__
[left 42]
image each-thing-one-drawer 1:1 w=480
[right]
list plain
- @c1 __@c1b* Data classification__ ;; What is secret, and how secret?
- @c2 The list changes? ;; __@c2b Change the rules, too__
```

Why is the limit [ti0] 10? [l1] Say that it's 1. A customer writes in about his own policy, and when Larch answers, [l1b] the tool blocks the email. [l2] Now [ti1] say that it's 1,000. Then Hugo's 500 [l2b] go right out. [nm] Both mistakes have [ti2] a name. [f1] A [f1b] false positive [f1c] stops an honest email. [f1d] Too many of those, and [f1e] people find a way around the tool. [f2] A [f2b] false negative [f2c] misses a real leak, [f2d] and [f2e] nobody knows. [cl] So the limit can't be a guess. [c1] Larch has to sort its data first, by [ti3] how secret it is. That's called [c1b] data classification. The more secret the data, the stricter the rule. [c2] And when the list changes, [c2b] the rules have to change with it.

## Three more tries (tries)

```screen
# The guard has stopped __@ti1 three__
svg h=400
<g data-at="e1" data-fx="fade"><picture name="envelope" x="170" y="220" width="210" height="210" /></g>
<text data-at="e1" data-fx="fade" x="170" y="290" text-anchor="middle" font-weight="500">The email</text>
<text class="ax" data-at="e1b" data-fx="fade" x="170" y="342" text-anchor="middle" hl="e1b*">Stopped</text>
<g data-at="e2" data-fx="fade"><icon name="usb" x="700" y="60" size="140" /></g>
<text data-at="e2" data-fx="fade" x="700" y="290" text-anchor="middle" font-weight="500">The USB stick</text>
<text class="ax" data-at="e2b" data-fx="fade" x="700" y="342" text-anchor="middle" hl="e2b*">Stopped</text>
<g data-at="e3" data-fx="fade"><picture name="big-copier" x="1230" y="220" width="210" height="210" /></g>
<text data-at="e3" data-fx="fade" x="1230" y="290" text-anchor="middle" font-weight="500">The printer</text>
<text class="ax" data-at="e3b" data-fx="fade" x="1230" y="342" text-anchor="middle" hl="e3b*">Stopped</text>
--- @cl
# But it __@ti2 isn't five o'clock yet__
[left 42]
image clock 1:1 w=440
[right]
list plain
- @t1 4:30 ;; He __@t1b uploads it__ to a website of his own
- @t2 4:40 ;; He __@t2b puts a password on it__, and emails it
- @t3 4:50 ;; He __@t3b makes a shared link__ in the cloud
- @no The report has __@no2=yellow none of these__
- @as So __@as2 what could the guard see__?
```

[e1] So the email's [e1b] stopped. [e2] He tries a USB stick, [e3] and he tries the printer, and the tool on the laptop [e2b] stops [e3b] both. That's [ti1] 3, just like the report says. [cl] But it [ti2] isn't five o'clock yet. [t1] At 4:30, he [t1b] uploads the file to a website of his own. [t2] At 4:40, he [t2b] puts a password on the file, and he emails it again. [t3] And at 4:50, he [t3b] makes a link to the copy that's in the cloud. [no] The report [no2] doesn't have any of these. Why not? Let's take them one at a time, [as] and ask [as2] what the guard could see. [pause 1.5]

## What the guard saw (saw)

```screen
# Three stopped, and __@ti1=yellow two doors were open__
svg h=400
<picture name="envelope" x="140" y="190" width="185" height="185" />
<text x="140" y="252" text-anchor="middle" font-weight="500">Email</text>
<picture name="laptop" x="465" y="190" width="185" height="185" />
<text x="465" y="252" text-anchor="middle" font-weight="500">Web upload</text>
<icon name="usb" x="790" y="50" size="120" />
<text x="790" y="252" text-anchor="middle" font-weight="500">USB stick</text>
<picture name="big-copier" x="1115" y="190" width="185" height="185" />
<text x="1115" y="252" text-anchor="middle" font-weight="500">Printer</text>
<picture name="office-in-the-cloud" x="1440" y="190" width="185" height="185" />
<text x="1440" y="252" text-anchor="middle" font-weight="500">Shared link</text>
<text class="ax" data-at="m0" data-fx="fade" x="140" y="330" text-anchor="middle" hl="m0b*">Stopped</text>
<text class="ax" data-at="m1" data-fx="fade" x="790" y="330" text-anchor="middle" hl="m1b*">Stopped</text>
<text class="ax" data-at="m2" data-fx="fade" x="1115" y="330" text-anchor="middle" hl="m2b*">Stopped</text>
<text class="ax" data-at="g1" data-fx="fade" x="465" y="330" text-anchor="middle" hl="g1b=yellow*">It got out</text>
<text class="ax" data-at="g3" data-fx="fade" x="1440" y="330" text-anchor="middle" hl="g3b=yellow*">It got out</text>
--- @w0
# The upload was __@ti2 locked__
[left 42]
image two-key-encryption 1:1 w=520
[right]
list plain
- @w1 A browser __@w1b locks what it sends__ ;; With encryption, by a rule called TLS
- @w2 Where is it going? ;; The guard __@w2b can see__ that
- @w3 What is in it? ;; The guard __@w3b=yellow can't__
- @w4 It looks like __@w4b anybody using a website__
--- @g2
# So was __@ti3 the file with a password__
[left 38]
image locked-files 1:1 w=440
[right]
list plain
- @x1 The guard knows __@x1b there is a file__
- @x2 But it __@x2b=yellow can't open it__
- @x3 So it finds no numbers, // and __@x3b no rule is broken__
--- @g4
# And the link __@ti4 never came near the office__
[left 42]
image office-in-the-cloud 1:1 w=480
[right]
list plain
- @y1 It went from the cloud // to __@y1b Hugo's kitchen__
- @y2 So __@y2b=yellow three got out__
- @y3 And the tool did // just __@y3b what it was told to do__
```

Here's Friday, one door at a time. [m0] The first email was [m0b] stopped, [m1] and so was [m1b] the USB stick, [m2] and so was [m2b] the printer. [g1] The upload [g1b] got out, [g3] [ti1] and so did [g3b] the link. [w0] Why didn't the guard see the upload? [w1] When you go to a website, your browser [w1b] locks everything that it sends. [ti2] That's encryption, and the rule it follows is called TLS. [w2] So the guard can see [w2b] where the file's going, [w3] and it [w3b] can't see what's in it. [w4] It looks like [w4b] anybody using a website. [g2] Now the email with [ti3] the password. [x1] The guard knows [x1b] there's a file, [x2] but it [x2b] can't open it. [x3] So it doesn't find any numbers, and [x3b] the rule's never broken. [g4] And the link? The guard didn't see anything. [y1] The file went from the cloud to [y1b] Hugo's kitchen, and [ti4] it never came near the office. [y2] So [y2b] three got out. [y3] And in each case, the tool did just [y3b] what it was told to do.

## A guard for each one (fix)

```screen
# For the upload: __@ti1 open the traffic__, or watch the laptop
[left 42]
image network 1:1 w=480
[right]
list numbers
- @f1 Open the web traffic // __@f1b at the edge of the network__
- @f2 __@f2b Check it__, and lock it again
- @f3 __@f3b Tell people__, and leave out // banks and doctors
text @f4 Or __@f4b watch on the laptop__, where it isn't locked yet
--- @k0
# For __@ti2 the other two__
cards h=270
- @k1 ![closed-door] The password ;; __@k1b Hold any file__ that the tool can't open
- @k2 ![office-in-the-cloud] The link ;; __@k2b Cloud DLP__, where the file was
--- @ph
# One more: __@ti3 a photo of the screen__
[left 38]
image photo-camera 1:1 w=440
[right]
list plain
- @i1 A photo of a list is __@i1b a picture__
- @i2 The tool won't find // __@i2b=yellow a number in it__
- @i3 Unless it can // __@i3b read words in pictures__
--- @who
# Ask __@ti4 where the file was__
[left 38]
image spending-line-guard 1:1 w=440
[right]
list plain
- @z1 You can't __@z1b buy one and be done__
- @z2 Where was the file // __@z2b when it got out__?
- @z3 And who was __@z3b standing there__?
--- @nn
# Two of the fixes have __@ti5 names__
table What it does | The exam's name
- @v1 Opens web traffic to check it | @v1b! __@v1c* TLS inspection__
- @v2 Reads words in a picture | @v2b! __@v2c* Optical character recognition (OCR)__
```

What would've caught them? [f1] For the upload, Larch can [ti1] open its own web traffic [f1b] at the edge of the network, [f2] [f2b] check it, and lock it again. [f3] [f3b] People should know that it's doing that, and it usually leaves banks and doctors alone. [f4] Or it can [f4b] watch on the laptop, where the file isn't locked yet. [k0] [k1] For [ti2] the password, don't try to read it. [k1b] Hold any file that the tool can't open, until a person has looked at it. [k2] And for the link, you need [k2b] cloud DLP, because that's where the file was. [ph] Here's [ti3] one more for the exam. [i1] A photo of a list is [i1b] a picture, [i2] and the tool [i2b] won't find a number in it, [i3] unless it can [i3b] read words in pictures. [who] [z1] So you can't [z1b] buy one of these and be done. [z2] You have to ask [ti4] where the file was [z2b] when it got out, [z3] and who was [z3b] standing there. [pause 0.8] [nn] Two of those fixes have [ti5] names. [v1] Opening web traffic to check it [v1b] is [v1c] {TLS|T L S} inspection. [v2] And reading the words in a picture [v2b] is [v2c] optical character recognition, or {OCR|O C R}.

## Reading the report (report)

```screen
# "Blocked: 3" means that __@ti1 it saw 3__
[left 42]
image it-auditor-at-rack 1:1 w=480
[right]
list numbers
- @a1 Which ways out does it watch? // Compare them with __@a1b the ways there are__
- @a2 Do the rules cover __@a2b everything // that Larch calls confidential__?
- @a3 Does it work? Send __@a3b a made-up file__ // out each way
- @a4 Who __@a4b reads the alerts__?
--- @al
# Security had __@ti2=yellow 25 minutes__
timeline 0..60 pad=1 h=420
- @b1 5 4:05 ;; ((@b1b First alert))
- @b3 30 4:30 ;; __@b3b=yellow First one out__
- 60 5:00 ;; Friday ends
- @b5 span green 5..30 Time to shut his account
text @b6 Nobody __@b6b=yellow read the alerts until Monday__
```

So you're the auditor, and they hand you [ti1] that report. What do you do with it? [a1] Ask which ways out the tool watches, and compare that with [a1b] the ways there are. [a2] Ask if the rules cover [a2b] everything that Larch calls confidential. [a3] Then test it. Make up [a3b] a file of fake numbers, send it out each way, and see what happens. [a4] And ask who [a4b] reads the alerts. [al] [b1] Because security got one [b1b] at 4:05, about somebody on his last day, and then two more. [b3] The first thing to get out went [b3b] at 4:30. [b5] If somebody had read those alerts, [ti2] there was time to shut his account. [b6] Nobody did, [b6b] until Monday.

## Before Friday (around)

```screen
# The tool is __@ti1 the last guard__, not the only one
[left 42]
image left-but-still-has-keys 1:1 w=480
[right]
list plain
- @u1 Did one agent need // __@u1b all 500 customers__?
- @u2 Give people __@u2b only what the job needs__ ;; The exam's words: __@u2c* least privilege__
- @u3 __@u3b Cover the numbers__ that he doesn't need
- @u4 Somebody is leaving? // __@u4b Watch more closely__, // and close the account on time
```

And what could Larch have done before Friday? [u1] Hugo had a file of 500 customers on his laptop. Did one agent need [u1b] all of them? [u2] Give people [u2b] only what the job needs. The exam calls that [u2c] least privilege. [u3] If he needs the list, but not the Social Security numbers, [u3b] cover them. [u4] And when somebody says that they're leaving, [u4b] watch more closely, and close the account the minute they're gone. [ti1] So the tool is the last guard. It shouldn't be the only one.

## Where was the file? (recap)

```screen
# It can stop __@ti1 only what it can see__
recap
- @b2 :eye: It can see | @b2b What __@b2c* passes by it__
- @b3 :lock-open: It can see | @b3b What __@b3c* it can open__
- @b4 :list-checks: It can see | @b4b What __@b4c* it has a rule for__
- @c2 :eye-off: It can't see | @c2b A way out that __@c2c=yellow* nobody watches__
- @c3 :lock: It can't see | @c3b A file that is __@c3c=yellow* locked__
- @c4 :file-question-mark: It can't see | @c4b New data with __@c4c=yellow* no rule__
```

So here's the whole idea. [b2] A data loss tool can see [b2b] what [b2c] passes by it, [b3] [b3b] if [b3c] it can open it, [b4] [b4b] and if [b4c] it's got a rule for it. [c2] It can't see [c2b] a way out that [c2c] nobody's watching, [c3] [c3b] or a file that's [c3c] locked, [c4] [c4b] or a kind of data that [c4c] nobody told it about. So when something gets out, start with one question. [ti1] Where was the file when it left?

## Where to go next (outro)

[links] So when a report says, blocked, 3, ask what it couldn't see. [next] In the next video, one customer signs up, and we'll follow her record until the day it's destroyed. We'll start with a real company that got rid of its old servers and hard drives. The SEC said that some of them turned up on an auction site.
