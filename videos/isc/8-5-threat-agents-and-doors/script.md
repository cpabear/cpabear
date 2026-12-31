---
number: 8.5
title: Who attacks Grizzly, // and through which door?
subtitle: Five doors, seven kinds of attacker, and a plan
bear: questions
question: MCQ-ISC-00427
links: Threats and Attacks: the chapter, its practice questions, and a simulation
---

## Not past the guard (hook)

```screen
# Which one of these three let somebody in?
svg h=280
<g data-at="h1" data-fx="fade"><icon name="shield-user" x="230" y="0" size="140" /><text x="230" y="208" text-anchor="middle" font-weight="500" style="font-size:44px">A guard</text><text x="230" y="262" text-anchor="middle" class="ax">At the desk all day</text></g>
<g data-at="h2" data-fx="fade"><icon name="lock-keyhole" x="840" y="0" size="140" /><text x="840" y="208" text-anchor="middle" font-weight="500" style="font-size:44px">A good lock</text><text x="840" y="262" text-anchor="middle" class="ax">Nobody has a spare key</text></g>
<g data-at="h3" data-fx="fade"><icon name="cctv" x="1450" y="0" size="140" /><text x="1450" y="208" text-anchor="middle" font-weight="500" style="font-size:44px">A camera</text><text x="1450" y="262" text-anchor="middle" class="ax">It sees everybody</text></g>
note @h4! The camera was on the network ;; ==@h5 It still had its factory password==
```

Grizzly Inc. makes tents. Its office has a guard at the front door, [h1] and the guard's very good. [h2] There's a strong lock. [h3] And there's a camera that sees everybody who walks in. Last month, somebody got in anyway. So which one of these let them in? [pause 2] [h4] It was the camera. It's connected to the company's network, [h5] and it still had the password that it came with from the factory. [title] In this video, we'll find the other doors that nobody's guarding, and we'll put a different kind of attacker at each one.

## What connects to Grizzly (map)

```screen
# Grizzly has five more doors
svg h=290
<rect x="0" y="0" width="1680" height="210" fill="var(--building)" /><text x="48" y="62" font-weight="500" style="font-size:44px">Grizzly Inc.</text>
<g data-at="m1" data-fx="fade"><icon name="door-closed" x="168" y="88" size="122" /><text x="168" y="276" text-anchor="middle" font-weight="500" style="font-size:44px">Vendors</text></g>
<g data-at="m2" data-fx="fade"><icon name="door-closed" x="504" y="88" size="122" /><text x="504" y="276" text-anchor="middle" font-weight="500" style="font-size:44px">Customers</text></g>
<g data-at="m3" data-fx="fade"><icon name="door-closed" x="840" y="88" size="122" /><text x="840" y="276" text-anchor="middle" font-weight="500" style="font-size:44px">The cloud</text></g>
<g data-at="m4" data-fx="fade"><icon name="door-closed" x="1176" y="88" size="122" /><text x="1176" y="276" text-anchor="middle" font-weight="500" style="font-size:44px">Phones</text></g>
<g data-at="m5" data-fx="fade"><icon name="door-closed" x="1512" y="88" size="122" /><text x="1512" y="276" text-anchor="middle" font-weight="500" style="font-size:44px">Devices</text></g>
note @m6 The attack surface ;; ==@m7 Every place where somebody could try to get in==
```

So forget the front door for a minute. What else is connected to Grizzly? [m1] There are vendors, whose software runs in Grizzly's warehouse. [m2] There are customers, who order on the web site. [m3] The customer list is in the cloud, so it's on somebody else's computers. [m4] The sales people have phones, with the company's email on them. [m5] And then there are devices, like that camera, and the thermostat. [m6] All of that together is called the attack surface. [m7] It's every place where somebody could try to get in, and it gets bigger each time that you plug something in.

## Two questions about a person (who)

```screen
# Did Grizzly ever let this person in?
[left 68]
table Who | <Internal or external? | <For a government?
- @w1 Left in June, and can still sign in | @w5! Internal | @w5! No
- @w2 Sent the price list to the wrong person | @w6! Internal | @w6! No
- @w3 Stole a sales rep's password | @w7! External | @w7! No
- @w4 Is paid by another country | @w8! External | @w8! Yes
[right]
image sql-table-join 1:1 w=340
```

Now, who's coming? The exam wants you to ask two things about anybody. Are they internal or external, and are they working for a government? Try these four. [w1] Somebody left Grizzly in June, and they can still sign in. [w2] Somebody works there, and emails the price list to the wrong person. [w3] Somebody steals a sales rep's password. [w4] And somebody's paid by another country to get the design of a new fabric. [pause 2] [w5] The first one's internal, even though they've left, because Grizzly gave them that access. [w6] The second one is, too. An insider doesn't have to mean any harm. [w7] The third one's using a real employee's account, but Grizzly never let that person in, so they're external. [w8] And the last one is external, and backed by a nation-state.

## Vendors and customers (one)

```screen
# The update came from the right company
[left 52]
doc @v1 Software update ;; For the warehouse system
- @v1 From | Grizzly's vendor
- @v1 Signature | Valid
- @v2 Added later | ==@v2 A hidden program==
[right]
note @v3 Who does this ;; An ==@v4 advanced persistent threat==
note @v5 What helps ;; Limit what that software can reach
image dark-office 1:1 w=280
--- @u0
# What happened at 11 o'clock?
[left 56]
svg h=440 w=900
<text x="0" y="30" class="ax">Visits a minute</text>
<column x="190" y="292" width="90" height="18" class="gray" data-at="u1" /><g data-at="u1" data-fx="fade"><text x="235" y="362" text-anchor="middle" class="ax">8:00</text></g><g data-at="u3" data-fx="fade"><text x="235" y="424" text-anchor="middle" font-weight="500">52</text></g>
<column x="340" y="290" width="90" height="20" class="gray" data-at="u1" /><g data-at="u1" data-fx="fade"><text x="385" y="362" text-anchor="middle" class="ax">9:00</text></g><g data-at="u3" data-fx="fade"><text x="385" y="424" text-anchor="middle" font-weight="500">60</text></g>
<column x="490" y="291" width="90" height="19" class="gray" data-at="u1" /><g data-at="u1" data-fx="fade"><text x="535" y="362" text-anchor="middle" class="ax">10:00</text></g><g data-at="u3" data-fx="fade"><text x="535" y="424" text-anchor="middle" font-weight="500">58</text></g>
<column x="640" y="60" width="90" height="250" class="gray" data-at="u2" /><g data-at="u2" data-fx="fade"><text x="685" y="362" text-anchor="middle" class="ax">11:00</text></g><g data-at="u3" data-fx="fade"><text x="685" y="424" text-anchor="middle" font-weight="500">0</text></g>
<column x="790" y="48" width="90" height="262" class="gray" data-at="u2" /><g data-at="u2" data-fx="fade"><text x="835" y="362" text-anchor="middle" class="ax">12:00</text></g><g data-at="u3" data-fx="fade"><text x="835" y="424" text-anchor="middle" font-weight="500">0</text></g>
<g data-at="u3" data-fx="fade"><text x="0" y="424" font-weight="500">Orders</text></g>
<path d="M170 312H900" stroke="var(--ahead)" stroke-width="3" fill="none" />
[right]
note @u4! What it is ;; Distributed denial of service
note @u5! Who does this ;; ==@u6 Hacktivists==, for a cause
note @u7! What helps ;; Limits on each visitor
image broken-pipe 1:1 w=280
```

Let's go door by door. I'll put one kind of attacker at each, so that you can tell them apart. That's only our example, since any of them could try any door. [v1] At the vendors' door, there's an update for the warehouse software. It's from the right company, and the signature's fine. [v2] But somebody got into that company first, and added something. You'd never see it from here. [v3] Whoever did that is very good, and very patient. [v4] It's called an advanced persistent threat, or {APT|A P T}. They're often backed by a government, and they want to get in, and stay hidden for a long time. [v5] You can't check every line of an update. But you can decide what that software is allowed to reach. [u0] Next are the customers. [u1] It's the first day of the spring sale. [u2] At eleven, look at the visits. [u3] Now look at the orders. [pause 2] [u4] That's not a crowd. It's a flood of fake visits, so that real customers can't get in. It's distributed denial of service, or DDoS. [u5] And that morning, a group posts that Grizzly should stop buying its cotton from a certain supplier. They don't want money, or data. They want people to notice. [u6] They're hacktivists. [u7] It helps to limit how many requests you'll take from one visitor, though a big flood comes from thousands of them.

## The cloud and phones (two)

```screen
# Whose job was this setting?
[left 52]
doc @c1 Storage settings ;; In Grizzly's cloud account
- @c1 What's in it | Customer list
- @c2 Open to | ==@c3 Anyone online==
[right]
note @c4! Whose job it was ;; ==@c5 Grizzly's==, and not just once
note @c6 Who finds it ;; A ==@c7 script kiddie==
note @c8 If they only write to tell you ;; ==@c9 A gray hat==
image cloud-shared-layers 1:1 w=280
--- @f0
# The phone was still signed in
[left 48]
image @f1 phonecall 1:1 w=430
[right]
note @f2 Who finds it ;; A ==@f3 competitor==
note @f4 What helps ;; Encryption, and a way to wipe it
```

[c1] The third door is the cloud. Here's where Grizzly keeps its customer list. [c2] See if you can find the problem. [pause 2] [c3] Anybody can read it. That's called a misconfiguration, and nobody had to break in. [c4] And whose fault is that? The provider looks after the building and the machines. [c5] But who can read your files is your setting, so this one's on Grizzly, and something should keep checking it. [c6] It doesn't take an expert to find it, either. [c7] A script kiddie doesn't have much skill. They've got a tool that somebody else made, and they try every door on the internet to see what opens. [c8] And what if somebody finds it, takes nothing, and writes to tell you? That's kind of them. But they didn't have permission, [c9] so on the exam, that's a gray hat. A white hat has permission, and a black hat is in it for gain, or to do harm. [f0] Door four. [f1] A sales rep leaves a phone on a table at a trade show. [f2] And who's at the next booth? [f3] Another tent company. They'd love to see next year's prices. [f4] So the phone should be encrypted, and Grizzly should be able to erase it from the office.

## The cameras, and the people inside (three)

```screen
# What did they want with a camera?
svg h=300
<g data-at="b1+0.00" data-fx="fade"><icon name="cctv" x="60" y="16" size="100" /></g>
<g data-at="b1+0.12" data-fx="fade"><icon name="cctv" x="200" y="16" size="100" /></g>
<g data-at="b1+0.24" data-fx="fade"><icon name="cctv" x="340" y="16" size="100" /></g>
<g data-at="b1+0.36" data-fx="fade"><icon name="cctv" x="480" y="16" size="100" /></g>
<g data-at="b1+0.48" data-fx="fade"><icon name="cctv" x="60" y="156" size="100" /></g>
<g data-at="b1+0.60" data-fx="fade"><icon name="cctv" x="200" y="156" size="100" /></g>
<g data-at="b1+0.72" data-fx="fade"><icon name="cctv" x="340" y="156" size="100" /></g>
<g data-at="b1+0.84" data-fx="fade"><icon name="cctv" x="480" y="156" size="100" /></g>
<road y="136" from="600" to="1090" data-at="b2" />
<g data-at="b2" data-fx="fade"><icon name="store" x="1330" y="40" size="170" /><text x="1330" y="268" text-anchor="middle" font-weight="500" style="font-size:44px">Somebody else's store</text></g>
note @b3 Who does this ;; ==@b4 Organized crime==, for money
note @b5 What helps ;; A new password, and a network of its own
--- @i0
# This one doesn't need a door
svg h=300
<rect x="0" y="0" width="1680" height="210" fill="var(--building)" /><text x="48" y="62" font-weight="500" style="font-size:44px">Grizzly Inc.</text>
<g data-at="i1" data-fx="fade"><icon name="banknote" x="420" y="84" size="108" /><text x="420" y="276" text-anchor="middle" font-weight="500" style="font-size:44px">For money</text></g>
<g data-at="i2" data-fx="fade"><icon name="flame" x="840" y="84" size="108" /><text x="840" y="276" text-anchor="middle" font-weight="500" style="font-size:44px">For revenge</text></g>
<g data-at="i3" data-fx="fade"><icon name="mail-x" x="1260" y="84" size="108" /><text x="1260" y="276" text-anchor="middle" font-weight="500" style="font-size:44px">By mistake</text></g>

note @i4 What helps ;; ==@i5 Only the access that the job needs==, until the day it ends
```

And now we're back at the camera. What would anybody want with it? They weren't watching the lobby. [b1] They'd collected thousands of cameras, all with factory passwords. That's called a botnet. [b2] And they pointed all of them at one store's web site. You've seen what that looks like from the other end. [b3] Some people do it for money. They'll stop when the store pays. [b4] That's organized crime. [b5] So change the factory password before you plug a camera in, and give the cameras a network of their own, away from everything else. [i0] That's five doors. But there's one kind of attacker who doesn't need any of them. The insider's already in. [i1] It might be for money, [i2] or because they didn't get the promotion. [i3] Or it's just a mistake. [i4] [i5] So people should only get the access that their job needs, and lose it on the day that they leave.

## This has a name (model)

```screen
# You just built a threat model
[left 64]
list numbers
- @t1 What are we working on?
- @t2 What can go wrong?
- @t3 What are we going to do about it?
- @t4 Did we do a good enough job?
[right]
image firewall-shield-wall 1:1 w=390
--- @s0
# STRIDE is six ways for it to go wrong
table What happens | <STRIDE calls it | <It breaks
- @s1 Somebody signs in as you | Spoofing | Authentication
- @s2 A price gets changed | Tampering | Integrity
- @s3 "I never approved that" | Repudiation | Non-repudiation
- @s4 The customer list gets out | Information disclosure | Confidentiality
- @s5 Nobody can order | Denial of service | Availability
- @s6 A clerk becomes an administrator | Elevation of privilege | Authorization
```

What we just did is called threat modeling, and it's four questions. [t1] What are we working on? That was the map. [t2] What can go wrong? That was who's at each door. [t3] What are we going to do about it? [t4] And did we do a good enough job? You ask that last one again every so often, because Grizzly keeps adding doors, and attackers keep getting new tools. [s0] For the second question, there's a checklist called {STRIDE|stride}. Each letter breaks one thing that you want. [s1] Somebody signs in as you: spoofing. [s2] A price gets changed: tampering. [s3] A manager says, I never approved that, and nobody can prove that they did. That's repudiation. [s4] The customer list gets out. That's information disclosure. [s5] The store's flooded, so that's denial of service. [s6] And a clerk ends up with an administrator's rights that nobody ever gave them, which is elevation of privilege.

## The whole map (recap)

```screen
# Know the doors, and know who wants in
svg h=520
<rect x="0" y="0" width="1680" height="210" fill="var(--building)" /><text x="48" y="62" font-weight="500" style="font-size:44px">Grizzly Inc.</text>
<icon name="door-closed" x="168" y="88" size="122" /><text x="168" y="276" text-anchor="middle" font-weight="500" style="font-size:44px">Vendors</text>
<icon name="door-closed" x="504" y="88" size="122" /><text x="504" y="276" text-anchor="middle" font-weight="500" style="font-size:44px">Customers</text>
<icon name="door-closed" x="840" y="88" size="122" /><text x="840" y="276" text-anchor="middle" font-weight="500" style="font-size:44px">The cloud</text>
<icon name="door-closed" x="1176" y="88" size="122" /><text x="1176" y="276" text-anchor="middle" font-weight="500" style="font-size:44px">Phones</text>
<icon name="door-closed" x="1512" y="88" size="122" /><text x="1512" y="276" text-anchor="middle" font-weight="500" style="font-size:44px">Devices</text>
<g data-at="z1" data-fx="fade"><icon name="hourglass" x="168" y="352" size="100" /><text x="168" y="510" text-anchor="middle" class="ax">An APT</text></g>
<g data-at="z2" data-fx="fade"><icon name="megaphone" x="504" y="352" size="100" /><text x="504" y="510" text-anchor="middle" class="ax">Hacktivists</text></g>
<g data-at="z3" data-fx="fade"><icon name="gamepad-2" x="840" y="352" size="100" /><text x="840" y="510" text-anchor="middle" class="ax">A script kiddie</text></g>
<g data-at="z4" data-fx="fade"><icon name="tent" x="1176" y="352" size="100" /><text x="1176" y="510" text-anchor="middle" class="ax">A competitor</text></g>
<g data-at="z5" data-fx="fade"><icon name="banknote" x="1512" y="352" size="100" /><text x="1512" y="510" text-anchor="middle" class="ax">Organized crime</text></g>
<g data-at="z6" data-fx="fade"><icon name="user-round" x="1350" y="24" size="48" /><text x="1632" y="62" text-anchor="end">And an insider</text></g>
```

So here's the whole thing, with everybody where we put them. [z1] At the vendors' door, an {APT|A P T}, who's patient, and maybe working for a government. [z2] At the customers' door, somebody with a cause. [z3] In the cloud, a beginner who's trying every handle. [z4] A competitor, with the phone. [z5] Criminals, collecting cameras. [z6] And one who's already inside. Your company's map won't look like this one. A hospital's won't look like a bank's. But you'd draw it in the same way.

## One from the book (question)

Here's one from the chapter. Remember the two questions, and ask them one at a time. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# Bear gave them that access
[left 42]
note @q1 Did Bear let them in? ;; Yes, through the contractor
note @q2 For a government? ;; No, for money
image zero-trust-keycard 1:1 w=260
[right]
answers
- @x1 External; nation-state sponsored ;; Wrong on both questions
- @x2 External; not nation-state sponsored ;; A contractor's access is still access
- @x3 Internal; nation-state sponsored ;; A criminal group isn't a government
- @ok Internal; not nation-state sponsored
```

[q1] First, did Bear let this person in? They don't work for Bear. But Bear gave their company the access, and that's how they got to the list. So they're internal. [x2] If you said external, you were probably thinking about who pays them. It's about who was let in. [q2] Second, are they working for a government? They want to sell the list to criminals. [x3] That's bad, but it isn't a government. [x1] So one choice misses both. [ok] So it's internal, and not nation-state sponsored.

## Where to go next (outro)

When you get to work tomorrow, look up. If there's a camera, ask whether anybody ever changed its password. [links] The full chapter is free on cpabear.com, along with practice questions, and a simulation about a company with doors like these. [next] In the next video, we'll stand at one door, and watch. Three requests get to a firewall, it checks each one against a list of rules, and one of them gets through that shouldn't. [date] See you there.
