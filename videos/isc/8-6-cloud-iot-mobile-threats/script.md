---
number: 8.6
title: Cloud, IoT, and phones: // model the threats
subtitle: Three ways in, and a plan to close them
bear: globe
voice: Tegan
spoken: shine
strip: Cloud | IoT | Phones | The plan
---

## Three good ideas (hook)

```screen
# Threats __@ti0 outside your own building__
cards h=230
- @i1 ![cloud-desk] __@i1b The cloud__ ;; Somebody else's computers
- @i2 ![guard-dog-and-camera] __@i2b Connected devices__ ;; Cameras and sensors
- @i3 ![smartphone] __@i3b Phones__ ;; They go home with people
text @i4 Then we'll plan for them: __@i4b threat modeling__
--- @k0
# Kingfisher Industries had __@ti1 three good ideas__
[left 42]
image ice-cream 1:1 w=480
[right]
list plain
- @k1 It moved __@k1b its orders to the cloud__
- @k2 It hung __@k2b 600 sensors__ in its freezers
- @k3 It put __@k3b work email on personal phones__
- @k4 And each one was __@k5=yellow a new way in__
```

This video is about threats [ti0] outside your own building: [i1] in [i1b] the cloud, [i2] in [i2b] connected devices, [i3] and on [i3b] phones. [i4] Then we'll plan for them, and that's called [i4b] threat modeling. [pause 0.8] [k0] Kingfisher Industries makes ice cream. Last year, it had [ti1] three good ideas. [k1] It moved [k1b] its orders to the cloud. [k2] It hung [k2b] 600 little sensors in its freezers, to watch the temperature. [k3] And it let its sales people read [k3b] work email on their own phones. [k4] And each one [k5] gave somebody a new way in. [title] In this video, we'll close all three. Then we'll do it the better way, before there's any damage, with four plain questions.

## Somebody else's computers (cloud)

```screen
strip 1
# In the cloud, __@ti1 who looks after what__?
buckets h=230
- @a1 ![cloud-hosts-duties] The provider
  - @a1b The building
  - @a1c The machines
- @a2 ![laptops] The customer
  - @a2b Its own data
  - @a2c Who can sign in
  - @a2d The settings
text @a3 This split is called __@a3b shared responsibility__
--- @g0
# Somebody deletes __@g0b=yellow the order database__
[left 38]
image database 1:1 w=440
[right]
list plain
- @g1 So they ask for __@g1b the backup__
- @g1c __@g1d=yellow There isn't one__
--- @g2
# The backup that __@ti2=yellow nobody made__
buckets h=230
- @g2 ![ice-cream] Kingfisher Industries
  - @g2b "The provider makes the backups"
- @g3 ![cloud-hosts-duties] The provider
  - @g3b "The customer makes the backups"
text @g4 The contract: it was __@g4b Kingfisher Industries' job__
--- @g5
# A __@ti3* shared responsibility gap__
[left 38]
image half-a-key 1:1 w=440
[right]
list plain
- @g5b Each side thinks that // __@g5c=yellow the other one has it__
- @g6 Before you move, write down // __@g6b who does each job__
--- @m0
strip done 1 @m4 Write down who does what
# __@ti4* A misconfiguration__ is a wrong setting
[left 38]
image open-door 1:1 w=440
[right]
list plain
- @m1 Anyone online can read // __@m1b=yellow the customer list__
- @m2 It's the customer's setting, // so it's __@m2b the customer's mistake__
- @m3 Check the settings __@m3b all the time__
```

Let's start with the cloud, where you rent space on somebody else's computers. So [ti1] who looks after what? [a1] The provider looks after [a1b] the building [a1c] and the machines. [a2] You look after [a2b] your own data, [a2c] who can sign in, [a2d] and the settings. [a3] That split is called [a3b] shared responsibility, and the contract says where the line is. [g0] Here's how it goes wrong. One afternoon, somebody at Kingfisher deletes [g0b] the order database by mistake. [g1] They call the provider, and ask for [g1b] the backup. [g1c] [g1d] There isn't one. [g2] Kingfisher thought that [g2b] the provider made [ti2] backups. [g3] The provider thought that [g3b] Kingfisher did. [g4] And in the contract, it was [g4b] Kingfisher's job. [g5] That's called [ti3] a shared responsibility gap. [g5b] Each side thinks that [g5c] the other one has it. [g6] So before you move, write down [g6b] who does each job. [m0] The second problem is simpler. [m1] One wrong setting, and anyone online can read [m1b] the customer list. It's called [ti4] a misconfiguration. [m2] And it's the customer's setting, so it's [m2b] the customer's mistake, not the provider's. [m3] So use a tool that checks the settings [m3b] all the time. [m4]

## Five more cloud risks (risks)

```screen
# __@ti1* Multi-tenancy__: many customers, one building
[left 42]
image apartments 1:1 w=480
[right]
list plain
- @n1 You __@n1b share the machines__
- @n2 If the wall fails, a neighbor // could __@n2b=yellow see your data__
- @n3 You can't check the wall, // so read the provider's __@n3b SOC 2 report__
--- @t0
# __@ti2 Three more__, and what helps
table Cloud risk | <What goes wrong | <What helps
- @t1 __@t1b Account hijacking__ | <An administrator's sign-in is stolen | @t1c! __@t1d A second factor__
- @t2 __@t2b Insecure API__ | <A door for other programs is weak | @t2c! __@t2d Programs sign in, too__
- @t3 __@t3b Shadow IT__ | <A team signs up, and never tells IT | @t3c! __@t3d Look at expense reports__
--- @u0
# __@ti3 Where is the file__, and who can open it?
buckets h=230
- @u1 ![it-auditor-at-rack] The provider's own people
  - @u1b Some may __@u1c=yellow see your files__
  - @u1d So __@u1e encrypt them__
- @u2 ![passport] Another country
  - @u2b Your files may be __@u2c under its laws__
  - @u2d So __@u2e put the place in the contract__
```

There are five more cloud risks to know. [n1] You [n1b] share the provider's machines with other customers, like tenants in one building. That's [ti1] multi-tenancy. [n2] If the wall between you fails, a neighbor could [n2b] see your data. [n3] You can't check that wall yourself. So read the provider's [n3b] SOC 2 report, where an independent CPA has examined its controls. [t0] Here are [ti2] three more. [t1] [t1b] Account hijacking. Somebody steals one cloud administrator's sign-in, and now they control everything. [t1c] [t1d] A second factor helps. [t2] Next, [t2b] an insecure {API|A P I}. That's an application programming interface, a door for other programs. [t2c] So make [t2d] every program prove who it is. [t3] And then there's [t3b] shadow IT. A team signs up for an app, and never tells the IT department. [t3c] One place to find it is [t3d] the expense reports. [u0] And last, [ti3] where are your files, and who can open them? [u1] Some of the provider's own people [u1b] may be able to [u1c] see them. [u1d] So [u1e] encrypt them. [u2] And if they're kept in another country, [u2b] they may be [u2c] under its laws. [u2d] So [u2e] put the place in the contract.

## Six hundred sensors (iot)

```screen
strip 2
# __@ti1* The Internet of Things__, or IoT
[left 38]
image chip 1:1 w=440
[right]
list plain
- @s1 Has a __@s1b=yellow factory password__
- @s2 __@s2b Firmware__, the program inside, // may never get an update
- @s3 Too small to run __@s3b security software__
- @s4 Hangs where __@s4b anybody can touch it__
--- @r0
# Mirai, 2016: __@ti2=yellow 62 passwords__ were enough
[left 42]
image army-of-cameras 1:1 w=480
[right]
list plain
- @r1 It tried __@r1b 62 common factory // names and passwords__
- @r2 It took over __@r2b cameras, recorders, // and home routers__
- @r3 It aimed them __@r3b at one target__
- @r4 So __@r4b change the password__ first
--- @f0
# On __@ti3=yellow* a flat network__, one sensor opens everything
svg h=380
<picture name="chip" x="150" y="220" width="190" height="200" /><text x="150" y="292" text-anchor="middle" font-weight="500" style="font-size:42px">One sensor</text>
<road y="130" from="290" to="640" data-at="f2b" />

<g data-at="f2c" data-fx="fade"><picture name="servers" x="790" y="220" width="220" height="200" /></g><text data-at="f2c" x="790" y="292" text-anchor="middle" font-weight="500" style="font-size:42px">The same network</text>
<road y="130" from="940" to="1270" data-at="f3" />
<g data-at="f3" data-fx="fade"><picture name="bills" x="1410" y="220" width="210" height="200" /></g><text data-at="f3" x="1410" y="292" text-anchor="middle" font-weight="500" style="font-size:42px" hl="f3b=yellow">Accounting</text>
--- @v0
strip done 2 @v4 A network of their own
# Put the control __@ti4 around the sensors__
svg h=380
<rect x="0" y="0" width="920" height="372" rx="18" fill="none" stroke="var(--green)" stroke-width="5" data-at="v1" data-fx="draw" />
<picture name="chip" x="190" y="226" width="180" height="200" /><text x="190" y="298" text-anchor="middle" font-weight="500" style="font-size:42px">600 sensors</text>
<road y="130" from="320" to="580" data-at="v2" />
<g data-at="v2" data-fx="fade"><picture name="servers" x="730" y="226" width="210" height="200" /></g><text data-at="v2" x="730" y="298" text-anchor="middle" font-weight="500" style="font-size:42px">Freezer monitor</text>
<g data-at="v3" data-fx="fade"><picture name="closed-door" x="1075" y="226" width="150" height="200" /></g><text data-at="v3" x="1075" y="298" text-anchor="middle" font-weight="500" style="font-size:42px" hl="v3b">Blocked</text>
<picture name="bills" x="1410" y="226" width="210" height="200" /><text x="1410" y="298" text-anchor="middle" font-weight="500" style="font-size:42px">Accounting</text>
text @v1b A virtual local area network, or __@v1c VLAN__
```

Now, those sensors. Ordinary things that connect to a network are called [ti1] the Internet of Things, or {IoT|I oh T}. And they're hard to protect. [s1] Each one came with [s1b] a factory password, and nobody changed it. [s2] The program inside it is called [s2b] firmware, and some makers never update it. [s3] It's too small to run [s3b] security software. [s4] And it may hang where [s4b] anybody can touch it. [r0] In 2016, malware called Mirai went looking for devices like these. [r1] It tried a list of [ti2] just [r1b] 62 common factory names and passwords. [r2] That was enough to take over [r2b] cameras, video recorders, and home routers, by the thousands. [r3] Then it aimed them all [r3b] at one target, in some of the biggest floods of traffic that anybody had seen. [r4] So first of all, [r4b] change the password. [f0] Now, back to Kingfisher. Somebody gets into one freezer sensor. [f2b] It's [f2c] on the same network as everything else, [f3] so they go on from there, [f3b] into the accounting system. That's called [ti3] a flat network. [v0] You can't make a sensor any smarter. So put the control [ti4] around it. [v1] Give the sensors a network of their own. [v1b] It's called a virtual local area network, or [v1c] VLAN. [v2] They can talk to the computer that watches the freezers, [v3] and [v3b] to nothing else. So if somebody gets into a sensor now, that's as far as they go. [v4]

## The office in a pocket (mobile)

```screen
strip 3
# __@ti1* Bring your own device__, or BYOD
[left 38]
image smartphone 1:1 w=440
[right]
list plain
- @p1 The company __@p1b didn't set it up__
- @p2 __@p2j Jailbreaking__ an iPhone, // or __@p2r rooting__ an Android phone
- @p2b It takes away __@p2c=yellow the phone's protection__
- @p3 Phones __@p3b get lost__
- @p4 Data leakage: work files end up // in __@p4b personal apps__
--- @d0
# __@ti2* Mobile device management__, or MDM
[left 38]
image control-panel 1:1 w=440
[right]
list numbers
- @d1 It requires __@d1b a passcode, // encryption, and updates__
- @d2 It turns away __@d2b a jailbroken phone__
- @d3 A selective wipe erases // __@d3b the work__, and not the photos
--- @e0
# __@ti3=yellow* An evil twin__ has the same name
svg h=380
<picture name="smartphone" x="150" y="226" width="170" height="200" /><text x="150" y="298" text-anchor="middle" font-weight="500" style="font-size:42px">The phone</text>
<road y="130" from="270" to="590" data-at="e1" />
<g data-at="e2" data-fx="fade"><picture name="laptop-thief" x="740" y="226" width="230" height="200" /></g><text data-at="e2" x="740" y="298" text-anchor="middle" font-weight="500" style="font-size:42px" hl="e2b=yellow">The evil twin</text><text data-at="e2" x="740" y="348" text-anchor="middle" class="ax">Same name as the cafe</text>
<road y="130" from="890" to="1210" data-at="e3" />
<picture name="globe" x="1370" y="226" width="190" height="200" /><text x="1370" y="298" text-anchor="middle" font-weight="500" style="font-size:42px">The internet</text>
text @e4 A virtual private network, or VPN: // __@e4b they only get scrambled data__
--- @o0
strip done 3 @o4 MDM, VPN, certificates
# Your own Wi-Fi can __@ti4=yellow have a twin__, too
[left 38]
image left-but-still-has-keys 1:1 w=440
[right]
list plain
- @o1 Everybody shares one password, // and __@o1b=yellow somebody left in May__
- @o2 They can make a twin // with __@o2b that same password__
- @o3 __@o3b A certificate__ proves which one is real ;; The standard is called 802.1X
```

Next, the phones. Kingfisher lets people use their own, and that's called [ti1] bring your own device, or {BYOD|B Y O D}. [p1] The company [p1b] didn't set that phone up, so it doesn't know what's on it. [p2] The owner might have removed the maker's limits. [p2j] On an iPhone, that's jailbreaking. [p2r] On Android, it's rooting. [p2b] It takes away [p2c] the phone's own protection. [p3] Phones [p3b] get lost. [p4] And work files end up [p4b] in personal apps, which is called data leakage. [d0] So before a phone gets any work email, it goes into [ti2] mobile device management, or {MDM|M D M}. [d1] That requires [d1b] a passcode, encryption, and updates. [d2] It turns away [d2b] a jailbroken phone. [d3] And if the phone's lost, the company can erase [d3b] the work, and leave the family photos alone. That's a selective wipe. [e0] Now, the Wi-Fi. A sales rep sits down in a cafe, [e1] and the phone joins the cafe's network. Or at least, one with [ti3] the same name. [e2] Somebody at the next table [e2b] set it up. It's an evil twin, [e3] and everything that the phone sends goes through them. [e4] The answer is a virtual private network, or VPN. It encrypts everything before it leaves the phone, [e4b] so all they get is scrambled. [o0] Could that happen [ti4] at your own office? [o1] If everybody shares one Wi-Fi password, then [o1b] somebody who left in May still has it. [o2] They can make a twin with the same name, and [o2b] the same password. [o3] So what proves that a network's real? [o3b] A certificate. With a standard called {802.1X|eight oh two dot one X}, each phone checks it before it joins, and the twin hasn't got one. [o4]

## Before it's built (model)

```screen
strip 4
# __@ti1* Threat modeling__: think before you build
[left 42]
image plan 1:1 w=480
[right]
list plain
- @q0 Look for the threats // while it's __@q0b still a design__
- @q0c The new app: shops order // __@q0d ice cream from a phone__
--- @q1
# __@ti2 Four questions__ about the new app
table The question | <The answer
- @q1 __@q1b What are we working on?__ | @q1c! Orders and __@q1d bank details__
- @q2 __@q2b What can go wrong?__ | @q2c! Stolen passwords, or __@q2d a way in through a vendor__
- @q3 __@q3b What will we do about it?__ | @q3c! A second factor, and __@q3d less access for the vendor__
- @q4 __@q4b Did we do a good enough job?__ | @q4c! Test it, and __@q4d ask again after a change__
```

So far, we've been repairing things. It's cheaper to think first. [ti1] Threat modeling means that you look for the threats to a system [q0] while it's [q0b] still a design. [q0c] Say that Kingfisher wants an app, so that shops can [q0d] order ice cream from a phone. [q1] Before anybody builds it, they ask [ti2] four questions. [q1b] What are we working on? [q1c] An app that holds orders, and the shops' [q1d] bank details. [q2] [q2b] What can go wrong? [q2c] Somebody could try stolen passwords, [q2d] or get in through the vendor that takes the payments. [q3] [q3b] What are we going to do about it? [q3c] Ask for a second factor, and [q3d] let that vendor reach the payments, and nothing else. [q4] And [q4b] did we do a good enough job? [q4c] Test it. And [q4d] ask all four again whenever something changes.

## Six letters for question two (stride)

```screen
# __@ti1* STRIDE__: what can go wrong, in six words
table The threat | <In the new app | <It breaks
- @a1 __@a1b Spoofing__ | @a1c! Somebody signs in as a shop | @a1d! __@a1e Authentication__
- @a2 __@a2b Tampering__ | @a2c! Somebody changes an order | @a2d! __@a2e Integrity__
- @a3 __@a3b Repudiation__ | @a3c! "I never approved that" | @a3d! __@a3e Non-repudiation__
--- @b1
# STRIDE: __@ti2 the other three__
table The threat | <In the new app | <It breaks
- @b1 __@b1b Information disclosure__ | @b1c! A stranger reads the bank details | @b1d! __@b1e Confidentiality__
- @b2 __@b2b Denial of service__ | @b2c! A flood, and nobody can order | @b2d! __@b2e Availability__
- @b3 __@b3b Elevation of privilege__ | @b3c! A shop can change the prices | @b3d! __@b3e Authorization__
--- @c0
# "I never approved that." __@ti3 Which one is it__?
[left 38]
image boss 1:1 w=440
[right]
list plain
- @c1 Their own sign-in: __@c1b=yellow not spoofing__
- @c2 No record was changed: __@c2b=yellow not tampering__
- @c3 Nobody can prove it: __@c3b repudiation__
- @c4 What helps is __@c4b a log__, or a digital signature
```

For the second question, there's a checklist, and it's called [ti1] {STRIDE|stride}. Each letter is a threat, and each threat breaks something that you want. [a1] S is for [a1b] spoofing. [a1c] Somebody signs in as a shop, and it isn't them. [a1d] That breaks [a1e] authentication, which is knowing who somebody is. [a2] T is for [a2b] tampering. [a2c] Somebody changes an order, [a2d] so it breaks [a2e] integrity. [a3] R is for [a3b] repudiation. [a3c] A manager approves a payment, and then says, I never approved that. [a3d] It breaks [a3e] non-repudiation, which is being able to prove who did it. [b1] Here are [ti2] the other three. [b1b] Information disclosure. [b1c] A stranger reads the bank details, [b1d] so that's [b1e] confidentiality. [b2] [b2b] Denial of service. [b2c] The app's flooded, and nobody can order. [b2d] That's [b2e] availability. [b3] And [b3b] elevation of privilege. [b3c] A shop's account can suddenly change the prices. [b3d] That breaks [b3e] authorization, which is what each person's allowed to do. [c0] Go back to that manager. [ti3] It's easy to mix these up. [c1] They used their own sign-in, so it's [c1b] not spoofing. [c2] They didn't change a record, so it's [c2b] not tampering. [c3] What's missing is the proof, so it's [c3b] repudiation. [c4] And what helps is [c4b] a log that nobody can edit, or a digital signature.

## Two more ways to plan (methods)

```screen
# __@ti1* PASTA__ ties each threat to the business
[left 38]
image cash 1:1 w=440
[right]
list plain
- @x1 Process for __@x1b Attack Simulation // and Threat Analysis__
- @x2 It has __@x2b seven stages__
- @x3 It asks what each threat // __@x3b would do to the business__
--- @y1
strip done 4 @y5 Four questions
# __@ti2* An attack tree__ starts from the goal
tree
- @y1 The shops' bank details ;; __@y1b What they want__
  - @y2 Steal a password
  - @y3 Get in through the vendor
  - @y4 Pay an employee
```

There are two more methods to know. [ti1] {PASTA|pasta} stands for the [x1] Process for [x1b] Attack Simulation and Threat Analysis. [x2] It has [x2b] seven stages, [x3] and it ties each threat to [x3b] what it would do to the business. [y1] And [ti2] an attack tree is a drawing. At the top is [y1b] what the attacker wants. Each branch is a way to get there. [y2] They could steal a password, [y3] get in through the vendor, [y4] or pay an employee. [y5]

## The list keeps changing (ai)

```screen
strip off
# __@ti1* The threat landscape__ is every threat you face now
cards h=230
- @l1 ![factory-machine] Your industry ;; __@l1b A factory__ isn't a bank
- @l2 ![government] The law ;; It __@l2b depends on the place__
- @l3 ![robot-test] New tools ;; __@l3b Artificial intelligence__
--- @w0
# __@ti2=yellow* A deepfake__ copies a face and a voice
[left 42]
image deepfake-call 1:1 w=480
[right]
list plain
- @w1 "Send __@w1b=yellow $2,000,000__ today"
- @w2 Have __@w2b a second person__ approve it
- @w3 Call back on a number // that you __@w3b already had__
--- @z0
# Your own AI can be __@ti3=yellow a target__, too
buckets h=230
- @z1 ![robot-matches-invoices] __@z1b* Prompt injection__
  - @z1c Hidden words in an email // __@z1d=yellow give it orders__
- @z2 ![dirty-water] __@z2b* Data poisoning__
  - @z2c Bad examples in the data // that __@z2d=yellow it learns from__
text @z3 Limit __@z3b what it can change by itself__
```

All the threats that a company faces right now are called its [ti1] threat landscape. [l1] It depends on your industry, since [l1b] a factory isn't a bank. [l2] It depends on [l2b] where you are, and the law there. [l3] And it changes when the tools do. The newest one is [l3b] artificial intelligence. [w0] It can copy a face and a voice, and that's called [ti2] a deepfake. [w1] So the chief financial officer's on a video call, and wants [w1b] $2 million sent today. [w2] So have a rule. [w2b] A second person approves it, [w3] and you call back on a number that you [w3b] already had. [z0] And if your company uses AI, that's [ti3] a target, too. Say that Kingfisher has an assistant that reads the vendors' emails. [z1] [z1c] One email has a hidden line in it. It says, change our bank account to this one. If the assistant [z1d] obeys, that's [z1b] prompt injection. [z2] [z2c] Or somebody puts bad examples into the data [z2d] that it learns from. That's [z2b] data poisoning. [z3] So check what it writes, and limit [z3b] what it can change by itself.

## Close all three (recap)

```screen
# Three ways in, and __@ti1 how to close them__
recap
- @r1 :cloud: The cloud | @r1b __@r1c* Write down who does what__
- @r2 :cpu: Connected devices | @r2b __@r2c* A new password, and their own network__
- @r3 :smartphone: Phones | @r3b __@r3c* MDM, a VPN, and a certificate__
- @r4 :list-checks: Whatever comes next | @r4b __@r4c* Four questions__
- @r5 :shield: What can go wrong? | @r5b __@r5c* STRIDE__
- @r6 :bot: An AI that acts for you | @r6b __@r6c* A person checks it__
```

So here's how to [ti1] close all three. [r1] In the cloud, [r1b] [r1c] write down who does what, and watch your settings. [r2] For the sensors, [r2b] [r2c] change the password, and give them a network of their own. [r3] For the phones, [r3b] [r3c] manage them, encrypt what they send, and make the Wi-Fi prove itself. [r4] For whatever comes next, [r4b] ask [r4c] the four questions, before it's built. [r5] When you ask what can go wrong, [r5b] use [r5c] {STRIDE|stride}. [r6] And when an AI does the work, [r6b] [r6c] a person checks it.

## Where to go next (outro)

[links] The next time that somebody at work wants to try a new app, ask them what could go wrong. [next] In the next video, we'll stand at the firewall, and watch three requests come in. It checks each one against a list of rules, and one of them gets through that shouldn't. [date] That's plenty for one sitting.
