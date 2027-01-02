---
number: 8.5
title: Who attacks Grizzly Inc., // and through which door?
subtitle: Five doors, seven kinds of attacker, and a plan
bear: questions
spoken: shine
---

## Not past the guard (hook)

```screen
# __@ti1 Threat agents__: who attacks, and how they get in
[left 42]
image side-door-supplier 1:1 w=480
[right]
big @i1 A threat agent is // __@i1b anyone who could do harm__
text @i2 We'll find the doors, // and __@i2b who's at each one__
--- @h0
# __@ti2 Which one__ of these three let somebody in?
cards h=230
- @h1 ![night-watch] A guard ;; At the front door
- @h2 ![closed-door] A strong lock ;; On that door
- @h3 ![guard-dog-and-camera] A camera ;; It sees everybody
text @h4 __@h4b The camera__ is on the network, // and it had __@h5=yellow its factory password__
```

This video is about [ti1] threat agents. [i1] That's the exam's name for [i1b] anyone who could do a company harm. [i2] We'll find the doors into one company, and see [i2b] who's at each one. [pause 0.8] [h0] Grizzly Inc. makes tents. Its office has a guard at the front door, [h1] and the guard's very good. [h2] There's a strong lock. [h3] And there's a camera that sees everybody who walks in. Last month, somebody got in anyway. So [ti2] which one of these let them in? [pause 0.8] [h4] It was [h4b] the camera. It's connected to the company's network, [h5] and it still had the password that it came with from the factory. [title] In this video, we'll find the other doors that nobody's guarding, and we'll put a different kind of attacker at each one.

## What connects to Grizzly Inc. (map)

```screen
# Grizzly Inc. has __@ti1 five more doors__
svg h=370
<g data-at="m1" data-fx="fade"><picture name="truck" x="140" y="230" width="250" height="220" /></g><text data-at="m1" x="140" y="300" text-anchor="middle" font-weight="500">Vendors</text><text data-at="m1" x="140" y="352" text-anchor="middle" class="ax">The warehouse</text>
<g data-at="m2" data-fx="fade"><picture name="store" x="460" y="230" width="230" height="220" /></g><text data-at="m2" x="460" y="300" text-anchor="middle" font-weight="500">Customers</text><text data-at="m2" x="460" y="352" text-anchor="middle" class="ax">The website</text>
<g data-at="m3" data-fx="fade"><picture name="cloud-desk" x="780" y="230" width="200" height="220" /></g><text data-at="m3" x="780" y="300" text-anchor="middle" font-weight="500">The cloud</text><text data-at="m3" x="780" y="352" text-anchor="middle" class="ax">Customer list</text>
<g data-at="m4" data-fx="fade"><picture name="smartphone" x="1100" y="230" width="180" height="220" /></g><text data-at="m4" x="1100" y="300" text-anchor="middle" font-weight="500">Phones</text><text data-at="m4" x="1100" y="352" text-anchor="middle" class="ax">Company email</text>
<g data-at="m5" data-fx="fade"><picture name="guard-dog-and-camera" x="1420" y="230" width="230" height="220" /></g><text data-at="m5" x="1420" y="300" text-anchor="middle" font-weight="500">Devices</text><text data-at="m5" x="1420" y="352" text-anchor="middle" class="ax">Cameras</text>
--- @m6
# __@ti2* The attack surface__ is all of it together
[left 42]
image connected-shop-plugs 1:1 w=480
[right]
list plain
- @m7 __@m7b Every place__ where somebody // could try to get in
- @m8 It gets bigger each time // that you __@m8b plug something in__
```

So forget the front door for a minute. What else is [ti1] connected to Grizzly? [m1] There are vendors, whose software runs in Grizzly's warehouse. [m2] There are customers, who order on the web site. [m3] The customer list is in the cloud, so it's on somebody else's computers. [m4] The sales people have phones, with the company's email on them. [m5] And then there are devices, like that camera, and the thermostat. [m6] All of that together is called [ti2] the attack surface. [m7] It's [m7b] every place where somebody could try to get in, and [m8] it gets bigger each time that you [m8b] plug something in.

## Two questions about a person (who)

```screen
# Ask __@ti1 two things__ about anybody
buckets h=230
- @w0 ![id-badge] Internal or external?
  - @w0 Did the company ever // __@w0b give them access__?
- @w0c ![government] Backed by a nation-state?
  - @w0c Are they working // for __@w0d a government__?
--- @w1
# Four people, and __@ti2 two answers each__
table Who | <Internal or external? | <Nation-state?
- @w1 Left in June, and can still sign in | @w5! __@w5b Internal__ | @w5! No
- @w2 Emailed a list to the wrong person | @w6! __@w6b Internal__ | @w6! No
- @w3 Stole a sales rep's password | @w7! __@w7b=yellow External__ | @w7! No
- @w4 Is paid by another country, for a fabric | @w8! External | @w8! __@w8b Yes__
```

Now, who's coming? The exam wants you to ask [ti1] two things about anybody. [w0] Are they internal [w0b] or external, [w0c] and are they working for [w0d] a government? Try these four. [w1] Somebody left Grizzly in June, and they can still sign in. [w2] Somebody works there, and emails the price list to the wrong person. [w3] Somebody steals a sales rep's password. [w4] And somebody's paid by another country to get the design of a new fabric. [pause 0.8] [w5] The first one's [w5b] internal, even though they've left, because Grizzly gave them that access. [w6] The second one [w6b] is, too. An insider doesn't have to mean any harm. [w7] The third one's using a real employee's account, [ti2] but Grizzly never let that person in, so they're [w7b] external. [w8] And the last one is external, and [w8b] backed by a nation-state.

## Vendors and customers (one)

```screen
# One kind of attacker __@ti0 at each door__
[left 42]
image @v00 three-gates 1:1 w=480
[right]
big Any of them could try // __@v0b any door__
text @v0 This is only our example
--- @v1
# The update came from __@ti1 the right company__
[left 54]
doc @v1 Software update ;; For the warehouse system
- @v1 From | The vendor
- @v1b Signature | Valid
- @v2 Added later | __@v2b=yellow A hidden program__
[right]
image truck 1:1 w=400
--- @v3
# __@ti2* An advanced persistent threat__, or APT
[left 38]
image watching-the-provider 1:1 w=440
[right]
list plain
- @v3b Very good, and __@v3c very patient__
- @v4 Often __@v4b backed by a government__
- @v4c Gets in, and __@v4d=yellow stays hidden__
- @v5 So limit __@v5b what that software can reach__
--- @u0
# What happened __@ti3 at 11 o'clock__?
svg h=440
<text x="0" y="290" class="ax">Visits</text><text data-at="u3" x="0" y="424" font-weight="500">Orders</text><column x="270" y="282" width="120" height="18" class="gray" data-at="u1" /><text x="330" y="350" text-anchor="middle" class="ax">8:00</text><text data-at="u3" x="330" y="424" text-anchor="middle" font-weight="500">52</text><column x="500" y="280" width="120" height="20" class="gray" data-at="u1" /><text x="560" y="350" text-anchor="middle" class="ax">9:00</text><text data-at="u3" x="560" y="424" text-anchor="middle" font-weight="500">60</text><column x="730" y="281" width="120" height="19" class="gray" data-at="u1" /><text x="790" y="350" text-anchor="middle" class="ax">10:00</text><text data-at="u3" x="790" y="424" text-anchor="middle" font-weight="500">58</text><column x="960" y="60" width="120" height="240" class="dark" data-at="u2" /><text x="1020" y="350" text-anchor="middle" class="ax">11:00</text><text data-at="u3b" x="1020" y="424" text-anchor="middle" font-weight="500" hl="u3b=yellow">0</text><column x="1190" y="50" width="120" height="250" class="dark" data-at="u2" /><text x="1250" y="350" text-anchor="middle" class="ax">12:00</text><text data-at="u3b" x="1250" y="424" text-anchor="middle" font-weight="500" hl="u3b=yellow">0</text>
--- @u4
# __@ti4* Distributed denial of service__, or DDoS
[left 42]
image waiting-line 1:1 w=480
[right]
list plain
- @u4b It's __@u4c a flood of fake visits__
- @u4d Real customers __@u4e=yellow can't get in__
--- @u5
# __@ti5* Hacktivists__ want to be noticed
[left 38]
image megaphone 1:1 w=440
[right]
list plain
- @u5b "Stop buying your cotton there"
- @u5c __@u5d=yellow Not money__, and not data
- @u6 They have __@u6b a cause__
- @u7 What helps a little: __@u7b limit the requests // from each visitor__
```

[v00] Let's go door by door. I'll put [ti0] one kind of attacker at each, so that you can tell them apart. [v0] That's only our example, since any of them [v0b] could try any door. [v1] At the vendors' door, there's an update for the warehouse software. It's from [ti1] the right company, [v1b] and the signature's fine. [v2] But somebody got into that company first, [v2b] and added something. You'd never see it from here. [v3] [v3b] Whoever did that is very good, [v3c] and very patient. It's called [ti2] an advanced persistent threat, or {APT|A P T}. [v4] They're often [v4b] backed by a government, [v4c] and they want to get in, and [v4d] stay hidden for a long time. [v5] You can't check every line of an update. But you can decide [v5b] what that software is allowed to reach. [u0] Next are the customers. [u1] It's the first day of the spring sale. [u2] At [ti3] eleven, look at the visits. [u3] Now look at [u3b] the orders. [pause 0.8] [u4] That's not a crowd. [u4b] It's [u4c] a flood of fake visits, [u4d] so that real customers [u4e] can't get in. It's [ti4] distributed denial of service, or DDoS. [u5] And that morning, [u5b] a group posts that Grizzly should stop buying its cotton from a certain supplier. [u5c] They don't want [u5d] money, or data. [u6] They want people [u6b] to notice. They're [ti5] hacktivists. [u7] It helps to [u7b] limit how many requests you'll take from one visitor, though a big flood comes from thousands of them.

## A real update: SolarWinds, 2020 (real)

```screen
# __@y0 In 2020__, they got into __@ti1 the vendor first__
[left 38]
image software-box 1:1 w=440
[right]
list plain
- @y1 __@y1b SolarWinds__ makes software // that watches over networks
- @y2 They hid a program // in __@y2b its own update__
- @y3 So it came from the right company, // with __@y3b=yellow a real signature__
--- @y4
# Nearly __@ti2 18,000 customers__ got that update
[left 38]
image government 1:1 w=440
[right]
list plain
- @y5 They went after a few, // like __@y5b federal agencies__
- @y6 For months, __@y6b=yellow nobody noticed__
- @y7 Nobody gave them access: __@y7a external__
- @y8 The United States says that they worked // for Russia: __@y7b backed by a nation-state__
small Sources: United States government reports
```

That update isn't made up. [y0] In 2020, it happened to customers of [y1] [y1b] SolarWinds, a company that makes software for watching over networks. Attackers got into [ti1] SolarWinds first. [y2] They hid a program inside [y2b] one of its updates. [y3] So it came from the right company, with [y3b] a real signature. [y4] Nearly [ti2] 18,000 customers got it, by the company's own estimate. [y5] Then the attackers went after a few that they cared about, like [y5b] federal agencies. [y6] And for months, [y6b] nobody noticed. [pause 0.8] [y7] So ask our two questions. Nobody ever gave them access, so they're [y7a] external. [y8] And the United States government says that they worked for Russia's foreign intelligence service, so they're [y7b] backed by a nation-state.

## The cloud and phones (two)

```screen
# In the cloud, __@ti1 who can read this__?
[left 54]
doc @c1 Storage settings ;; Grizzly Inc.'s cloud account
- @c1b What's in it | The customer list
- @c2 Open to | __@c3=yellow Anyone online__
[right]
image @c0 cloud-desk 1:1 w=400
--- @c3b
# __@ti2* A misconfiguration__: nobody had to break in
buckets h=230
- @c4 ![cloud-hosts-duties] The provider
  - @c4 Looks after the building // and the machines
- @c5 ![landlord-and-tenant-locks] The customer, Grizzly Inc.
  - @c5 Decides __@c5b who can read its files__
  - @c5c And keeps checking
--- @c6
# __@ti3* A script kiddie__ tries every door
[left 46]
image one-key-many-doors 1:1 w=540
[right]
list plain
- @c7 Doesn't have __@c7b much skill__
- @c7c Uses a tool // that __@c7d somebody else made__
--- @c8
# Did they __@ti4 have permission__?
table Kind of hacker | <Permission? | <Why they do it
- @c9 __@c9b* Gray hat__ | <No | <To tell you about it
- @c10 __@c10b* White hat__ | <Yes | <To test your security
- @c11 __@c11b=yellow* Black hat__ | <No | <For gain, or to do harm
--- @f0
# Door four: __@ti5 a phone__ on a table
[left 38]
image smartphone 1:1 w=440
[right]
list plain
- @f1 A sales rep leaves it // at a trade show
- @f2 __@f3 A competitor__ is at the next booth
- @f4 __@f4b Encrypt it__
- @f5 Be able to __@f5b erase it from the office__
```

[c0] The third door is the cloud. [c1] Here's where Grizzly keeps [c1b] its customer list. [c2] See if you can find [ti1] the problem. [pause 0.8] [c3] Anybody can read it. [c3b] That's called [ti2] a misconfiguration, and nobody had to break in. And whose fault is that? [c4] The provider looks after the building and the machines. [c5] But [c5b] who can read your files is your setting, so this one's on Grizzly, [c5c] and something should keep checking it. [c6] It doesn't take an expert to find it, either. [ti3] A script kiddie [c7] doesn't have [c7b] much skill. [c7c] They've got a tool that [c7d] somebody else made, and they try every door on the internet to see what opens. [c8] And what if somebody finds it, takes nothing, and writes to tell you? That's kind of them. But they didn't [ti4] have permission, [c9] so on the exam, [c9b] that's a gray hat. [c10] [c10b] A white hat has permission, [c11] and [c11b] a black hat is in it for gain, or to do harm. [f0] Door four. [f1] A sales rep leaves [ti5] a phone on a table at a trade show. [f2] And who's at the next booth? [f3] Another tent company. They'd love to see next year's prices. [f4] So the phone [f4b] should be encrypted, [f5] and Grizzly should be able to [f5b] erase it from the office.

## The cameras, and the people inside (three)

```screen
# What did they __@ti1 want with a camera__?
[left 42]
image army-of-cameras 1:1 w=480
[right]
list plain
- @b1 Thousands of them, // all with __@b1b=yellow factory passwords__
- @b1c That's __@b1d a botnet__
- @b2 They point them all // at __@b2b one store's website__
--- @b3
# __@ti2* Organized crime__ does it for money
[left 38]
image cash 1:1 w=440
[right]
list plain
- @b4 They stop when __@b4b the store pays__
- @b5 So __@b5b change the factory password__
- @b6 And give the cameras // __@b6b a network of their own__
--- @i0
# __@ti3* An insider__ is already in
cards h=230
- @i1 ![cash] For money
- @i2 ![leaving] Or out of __@i2b anger__
- @i3 ![careless] Or __@i3b by mistake__
--- @i4
# What helps: __@ti4 only what the job needs__
[left 38]
image id-badge 1:1 w=440
[right]
list plain
- @i5 People get __@i5b the access that their job needs__
- @i6 They lose it on __@i6b the day that they leave__
--- @j0
# When an outsider __@ti5=yellow pays an insider__
buckets h=230
- @j1 ![clerk] The clerk who copies the file
  - @j1 __@j1b Internal__
- @j2 ![hired-burglar] The gang that pays for it
  - @j2 __@j2b External__
```

And now we're back at the camera. What would anybody [ti1] want with it? They weren't watching the lobby. [b1] They'd collected thousands of cameras, all with [b1b] factory passwords. [b1c] That's called [b1d] a botnet. [b2] And they pointed all of them at [b2b] one store's web site. You've seen what that looks like from the other end. [b3] Some people do it for money. [b4] They'll stop when [b4b] the store pays. That's [ti2] organized crime. [b5] So [b5b] change the factory password before you plug a camera in, [b6] and give the cameras [b6b] a network of their own, away from everything else. [i0] That's five doors. But there's one kind of attacker who doesn't need any of them. [ti3] The insider's already in. [i1] It might be for money, [i2] or because they [i2b] didn't get the promotion. [i3] Or it's just [i3b] a mistake. [i4] [i5] So people should only get [ti4] the access [i5b] that their job needs, [i6] and lose it on [i6b] the day that they leave. [pause 0.8] [j0] And sometimes an outsider [ti5] pays an insider. Say that a gang pays a clerk to copy a file. Now there are two threat agents. [j1] The clerk is [j1b] internal, [j2] and the gang is [j2b] external.

## This has a name (model)

```screen
# __@ti1* Threat modeling__ is four questions
[left 38]
image map-and-footprints 1:1 w=440
[right]
list numbers
- @t1 What are we __@t1b working on__?
- @t2 What can __@t2b go wrong__?
- @t3 What are we __@t3b going to do__ about it?
- @t4 Did we do __@t4b a good enough job__?
text @t5 Ask the last one again: // __@t5b new doors__, and __@t5c new tools__
--- @s0
# __@ti2* STRIDE__ is a checklist for question two
table What happens | <STRIDE calls it
- @s1 Somebody signs in as you | <__@s1b* Spoofing__
- @s2 A price gets changed | <__@s2b* Tampering__
- @s3 "I never approved that" | <__@s3b* Repudiation__
- @s4 The customer list gets out | <__@s4b* Information disclosure__
- @s5 The store is flooded | <__@s5b* Denial of service__
- @s6 A clerk gets an administrator's rights | <__@s6b* Elevation of privilege__
```

What we just did is called [ti1] threat modeling, and it's four questions. [t1] What are we [t1b] working on? That was the map. [t2] What can [t2b] go wrong? That was who's at each door. [t3] What are we [t3b] going to do about it? [t4] And did we do [t4b] a good enough job? [t5] You ask that last one again every so often, because Grizzly keeps [t5b] adding doors, and attackers keep getting [t5c] new tools. [s0] For the second question, there's a checklist called [ti2] {STRIDE|stride}. Each letter breaks one thing that you want. [s1] Somebody signs in as you: [s1b] spoofing. [s2] A price gets changed: [s2b] tampering. [s3] A manager says, I never approved that, and nobody can prove that they did. That's [s3b] repudiation. [s4] The customer list gets out. That's [s4b] information disclosure. [s5] The store's flooded, so that's [s5b] denial of service. [s6] And a clerk ends up with an administrator's rights that nobody ever gave them, which is [s6b] elevation of privilege.

## The whole map (recap)

```screen
# Know the doors, and know who wants in
recap
- @z1 :truck: The vendors: patient, and hidden | @z1 __@z1b* An APT__
- @z2 :megaphone: The customers: with a cause | @z2 __@z2b* Hacktivists__
- @z3 :cloud: The cloud: a beginner | @z3 __@z3b* A script kiddie__
- @z4 :smartphone: The phone: from the next booth | @z4 __@z4b* A competitor__
- @z5 :camera: The cameras: for money | @z5 __@z5b* Organized crime__
- @z6 :user: No door: already inside | @z6 __@z6b An insider__
--- @z7
# Your company's map __@ti2 won't look like this one__
cards h=230
- @z8 ![hospital] A hospital ;; Patient care __@z8b stops__
- @z9 ![bank] A bank ;; Money is __@z9b wired out__
- @z10 ![factory-machine] A factory ;; __@z10b Designs__ are stolen
```

So here's the whole thing, with everybody where we put them. [z1] At the vendors' door, [z1b] an {APT|A P T}, who's patient, and maybe working for a government. [z2] At the customers' door, [z2b] somebody with a cause. [z3] In the cloud, [z3b] a beginner who's trying every handle. [z4] [z4b] A competitor, with the phone. [z5] [z5b] Criminals, collecting cameras. [z6] And [z6b] one who's already inside. [z7] Your company's map [ti2] won't look like this one. A hospital's won't look like a bank's. But you'd draw it in the same way. [pause 0.8] [z8] At a hospital, the worst thing might be ransomware that [z8b] stops patient care. [z9] At a bank, it's money [z9b] wired to the wrong account. [z10] And at a factory, it's somebody who [z10b] steals the designs. So start with what that company can't afford to lose.

## Where to go next (outro)

[links] When you get to work tomorrow, look up. If there's a camera, ask whether anybody ever changed its password. [pause 0.8] [next] In the next video, we'll take a closer look at three of those doors: the cloud, the devices, and the phones. Then we'll make a plan for the threats at each one.
