---
number: 1.2
title: IaaS, PaaS, or SaaS: // where the line moves
subtitle: What the cloud provider looks after, and what is still yours
bear: balloons
question: MCQ-ISC-00017
links: IT Infrastructure: the chapter, its practice questions, and a simulation
---

## Whose patch was it? (hook)

```screen
# Nobody installed the patch
svg h=600
<building x="0" y="0" width="300" height="400" /><text x="150" y="462" text-anchor="middle" font-weight="500">Polar Inc.</text>
<building x="1380" y="0" width="300" height="400" /><text x="1530" y="462" text-anchor="middle" font-weight="500">The cloud provider</text>
<g data-at="in" data-fx="fade"><icon name="server" x="840" y="130" size="150" /><text x="840" y="350" text-anchor="middle">A patch, two months old</text></g><g data-at="in+0.8" data-fx="fade" data-hide="1"><circle cx="930" cy="140" r="34" fill="var(--quiet)" /><path d="M917.1 127.1L942.9 152.9M942.9 127.1L917.1 152.9" stroke="#ffffff" stroke-width="6.8" stroke-linecap="round" /></g>
<g data-at="q1" data-fx="fade"><text x="0" y="540" class="ax">It's in the cloud, so you patch it</text></g>
<g data-at="who" data-fx="fade"><text x="840" y="540" text-anchor="middle" font-weight="500">Whose job was it?</text></g>
<g data-at="q2" data-fx="fade"><text x="1680" y="540" text-anchor="end" class="ax">It's your system, so you patch it</text></g>
```

[in] Somebody breaks into a server that Polar Inc. uses. They got in through a weakness in the operating system, and there'd been a patch for it for two months. Nobody had installed it. [q1] Polar says that the server is in the cloud, so that was the provider's job. [q2] The provider says that it only rents out the servers, and what runs on them is up to Polar. They've got a signed contract, and each of them thought that the other one was doing it. [who] So who's right? [title] In this video, we'll draw the line between a company and its cloud provider, and see how it moves with what the company buys.

## The line climbs (stairs)

```screen
# The more you buy, the higher the line
svg h=624
<text x="0" y="122">Data</text><text x="0" y="214">Application</text><text x="0" y="306">Middleware</text><text x="0" y="398">Operating system</text><text x="0" y="490">Virtualization</text><text x="0" y="582">Hardware and facilities</text>
<g data-at="own" data-fx="fade"><text x="611" y="36" text-anchor="middle" font-weight="500">On premises</text><rect x="470" y="66" width="282" height="86" fill="var(--building)" /><rect x="470" y="158" width="282" height="86" fill="var(--building)" /><rect x="470" y="250" width="282" height="86" fill="var(--building)" /><rect x="470" y="342" width="282" height="86" fill="var(--building)" /><rect x="470" y="434" width="282" height="86" fill="var(--building)" /><rect x="470" y="526" width="282" height="86" fill="var(--building)" /><text x="611" y="122" text-anchor="middle">Polar</text></g>
<g data-at="iaas" data-fx="fade"><text x="920" y="36" text-anchor="middle" font-weight="500">IaaS</text><rect x="779" y="66" width="282" height="86" fill="var(--building)" /><rect x="779" y="158" width="282" height="86" fill="var(--building)" /><rect x="779" y="250" width="282" height="86" fill="var(--building)" /><rect x="779" y="342" width="282" height="86" fill="var(--building)" /><text x="920" y="122" text-anchor="middle">Polar</text></g><g data-at="iaas2" data-fx="fade"><rect x="779" y="434" width="282" height="86" fill="var(--tint)" /><rect x="779" y="526" width="282" height="86" fill="var(--tint)" /><text x="920" y="582" text-anchor="middle">Provider</text></g>
<g data-at="paas" data-fx="fade"><text x="1229" y="36" text-anchor="middle" font-weight="500">PaaS</text><rect x="1088" y="66" width="282" height="86" fill="var(--building)" /><rect x="1088" y="158" width="282" height="86" fill="var(--building)" /><text x="1229" y="122" text-anchor="middle">Polar</text><rect x="1088" y="250" width="282" height="86" fill="var(--tint)" /><rect x="1088" y="342" width="282" height="86" fill="var(--tint)" /><rect x="1088" y="434" width="282" height="86" fill="var(--tint)" /><rect x="1088" y="526" width="282" height="86" fill="var(--tint)" /><text x="1229" y="582" text-anchor="middle">Provider</text></g>
<g data-at="saas" data-fx="fade"><text x="1538" y="36" text-anchor="middle" font-weight="500">SaaS</text><rect x="1397" y="66" width="282" height="86" fill="var(--building)" /><text x="1538" y="122" text-anchor="middle">Polar</text><rect x="1397" y="158" width="282" height="86" fill="var(--tint)" /><rect x="1397" y="250" width="282" height="86" fill="var(--tint)" /><rect x="1397" y="342" width="282" height="86" fill="var(--tint)" /><rect x="1397" y="434" width="282" height="86" fill="var(--tint)" /><rect x="1397" y="526" width="282" height="86" fill="var(--tint)" /><text x="1538" y="582" text-anchor="middle">Provider</text></g>
<path data-at="climb" data-fx="draw" data-hide="1" pathLength="1000" stroke-dasharray="1000 1000" d="M470 615L765.5 615L765.5 431L1074.5 431L1074.5 247L1383.5 247L1383.5 155L1679 155" fill="none" stroke="var(--green)" stroke-width="8" stroke-linejoin="round" stroke-linecap="round" />
```

These are the six layers from the last video. [own] When Polar runs a system in its own building, that's called on premises, and all six of them are Polar's to look after. [iaas] Now it rents servers in the cloud instead. That's infrastructure as a service. [iaas2] The provider has the building, the hardware, and the virtualization. Polar still has the operating system, and everything on top of it. [paas] Next is platform as a service. Here the provider also runs the operating system and the middleware, with the database in it. So Polar brings its own application, and its data. [saas] And then there's software as a service. The application is the provider's too. You sign in, and you use it. [climb] So look at the line between them. The further to the right you go, the higher it climbs, and the less there is for Polar to do. But it never gets all the way to the top.

## Three systems to move (three)

```screen
# What does each system need?
svg h=640
<g data-at="c" data-fx="fade"><icon name="calculator" x="270" y="0" size="88" /><text x="270" y="140" text-anchor="middle">Cost accounting</text><text x="270" y="184" text-anchor="middle" class="ax sm">Needs an old database</text></g><g data-at="c2" data-fx="fade" data-hide="1"><rect x="155" y="300" width="230" height="34" fill="var(--building)" /><rect x="155" y="339" width="230" height="34" fill="var(--building)" /><rect x="155" y="378" width="230" height="34" fill="var(--building)" /><rect x="155" y="417" width="230" height="34" fill="var(--building)" /><rect x="155" y="456" width="230" height="34" fill="var(--tint)" /><rect x="155" y="495" width="230" height="34" fill="var(--tint)" /><path d="M155 453.5h230" stroke="var(--green)" stroke-width="7" /><text x="270" y="600" text-anchor="middle" font-weight="500">IaaS</text></g>
<g data-at="p" data-fx="fade"><icon name="tags" x="840" y="0" size="88" /><text x="840" y="140" text-anchor="middle">Pricing tool</text><text x="840" y="184" text-anchor="middle" class="ax sm">Polar writes the code</text></g><g data-at="p2" data-fx="fade" data-hide="1"><rect x="725" y="300" width="230" height="34" fill="var(--building)" /><rect x="725" y="339" width="230" height="34" fill="var(--building)" /><rect x="725" y="378" width="230" height="34" fill="var(--tint)" /><rect x="725" y="417" width="230" height="34" fill="var(--tint)" /><rect x="725" y="456" width="230" height="34" fill="var(--tint)" /><rect x="725" y="495" width="230" height="34" fill="var(--tint)" /><path d="M725 375.5h230" stroke="var(--green)" stroke-width="7" /><text x="840" y="600" text-anchor="middle" font-weight="500">PaaS</text></g>
<g data-at="e" data-fx="fade"><icon name="mail" x="1410" y="0" size="88" /><text x="1410" y="140" text-anchor="middle">Email</text><text x="1410" y="184" text-anchor="middle" class="ax sm">Nothing special</text></g><g data-at="e2" data-fx="fade" data-hide="1"><rect x="1295" y="300" width="230" height="34" fill="var(--building)" /><rect x="1295" y="339" width="230" height="34" fill="var(--tint)" /><rect x="1295" y="378" width="230" height="34" fill="var(--tint)" /><rect x="1295" y="417" width="230" height="34" fill="var(--tint)" /><rect x="1295" y="456" width="230" height="34" fill="var(--tint)" /><rect x="1295" y="495" width="230" height="34" fill="var(--tint)" /><path d="M1295 336.5h230" stroke="var(--green)" stroke-width="7" /><text x="1410" y="600" text-anchor="middle" font-weight="500">SaaS</text></g>
```

Let's use it. Polar has three systems to move. For each one, ask how much of it Polar really has to control. [c] The first is cost accounting. It's old, and it only works with an old version of one database program. [p] The second is a pricing tool. Polar's own developers wrote it, and they change it every month. They'd be happy never to see a server again. [e] And the third is email. Polar needs what everybody needs. So which one goes where? [pause 2.5] [c2] Cost accounting needs infrastructure as a service. Polar has to install that old database itself, so it needs a server that it controls. [p2] The pricing tool fits a platform. The developers bring their code, and the provider runs what's under it. [e2] And email is software as a service. Why run any of that yourself? You could put all three on rented servers, and it'd work. You'd just be doing a lot more of the work.

## Back to the break-in (patch)

```screen
# On rented servers, the patch was Polar's
svg h=570
<text x="0" y="180" font-weight="500">Polar</text><text x="0" y="505" font-weight="500">The provider</text><path d="M0 387H1680" stroke="var(--green)" stroke-width="8" stroke-linecap="round" />
<g data-at="s3" data-fx="fade"><icon name="folder-lock" x="470" y="0" size="72" /><text x="470" y="120" text-anchor="middle" class="sm">The data</text></g>
<g data-at="s3" data-fx="fade"><icon name="key-round" x="830" y="0" size="72" /><text x="830" y="120" text-anchor="middle" class="sm">Who gets in</text></g>
<g data-at="s3" data-fx="fade"><icon name="calculator" x="1190" y="0" size="72" /><text x="1190" y="120" text-anchor="middle" class="sm">The program</text></g>
<g data-at="s1" data-fx="fade"><icon name="monitor-cog" x="470" y="215" size="72" /><text x="470" y="335" text-anchor="middle" class="sm">Windows patches</text></g>
<g data-at="s2" data-fx="fade"><icon name="database" x="830" y="215" size="72" /><text x="830" y="335" text-anchor="middle" class="sm">Database patches</text></g>
<g data-at="s4" data-fx="fade"><icon name="layers-2" x="470" y="430" size="72" /><text x="470" y="550" text-anchor="middle" class="sm">Virtualization</text></g>
<g data-at="s4" data-fx="fade"><icon name="server" x="830" y="430" size="72" /><text x="830" y="550" text-anchor="middle" class="sm">Servers</text></g>
<g data-at="s4" data-fx="fade"><icon name="network" x="1190" y="430" size="72" /><text x="1190" y="550" text-anchor="middle" class="sm">Network</text></g>
<g data-at="s4" data-fx="fade"><icon name="building-2" x="1550" y="430" size="72" /><text x="1550" y="550" text-anchor="middle" class="sm">The building</text></g>
<g data-at="s1+1.2" data-fx="fade" data-hide="1"><circle cx="514" cy="219" r="24" fill="var(--quiet)" /><path d="M504.9 209.9L523.1 228.1M523.1 209.9L504.9 228.1" stroke="#ffffff" stroke-width="4.8" stroke-linecap="round" /></g>
--- @move
# On a platform, it would have been the provider's
svg h=570
<text x="0" y="75" font-weight="500">Polar</text><text x="0" y="400" font-weight="500">The provider</text><path d="M0 172H1680" stroke="var(--green)" stroke-width="8" stroke-linecap="round" />
<g data-at="t3" data-fx="fade"><icon name="folder-lock" x="470" y="0" size="72" /><text x="470" y="120" text-anchor="middle" class="sm">The data</text></g>
<g data-at="t3" data-fx="fade"><icon name="key-round" x="830" y="0" size="72" /><text x="830" y="120" text-anchor="middle" class="sm">Who gets in</text></g>
<g data-at="t2" data-fx="fade"><icon name="code-xml" x="1190" y="0" size="72" /><text x="1190" y="120" text-anchor="middle" class="sm">The code</text></g>
<g data-at="t1" data-fx="fade"><icon name="monitor-cog" x="470" y="215" size="72" /><text x="470" y="335" text-anchor="middle" class="sm">Windows patches</text></g>
<g data-at="t1" data-fx="fade"><icon name="database" x="830" y="215" size="72" /><text x="830" y="335" text-anchor="middle" class="sm">Database patches</text></g>
<g data-at="t1" data-fx="fade"><icon name="layers-2" x="470" y="430" size="72" /><text x="470" y="550" text-anchor="middle" class="sm">Virtualization</text></g>
<g data-at="t1" data-fx="fade"><icon name="server" x="830" y="430" size="72" /><text x="830" y="550" text-anchor="middle" class="sm">Servers</text></g>
<g data-at="t1" data-fx="fade"><icon name="network" x="1190" y="430" size="72" /><text x="1190" y="550" text-anchor="middle" class="sm">Network</text></g>
<g data-at="t1" data-fx="fade"><icon name="building-2" x="1550" y="430" size="72" /><text x="1550" y="550" text-anchor="middle" class="sm">The building</text></g>
```

Now we can settle the argument. The server that got broken into was the one with cost accounting on it. So it's infrastructure as a service. [s1] The patch was for Windows, the operating system, and here, that's above the line. It was Polar's job. The provider was right. [s2] And Polar has to patch that old database too. [s3] Its own program, its data, and deciding who gets in are Polar's too. [s4] What's the provider's? The virtualization, and everything under it. [move] But say that it had been the pricing tool. That's on a platform. [t1] Now the operating system and the database are both below the line, so that same patch would've been the provider's job. [t2] And if the weakness had been in Polar's own code? Then it's Polar's again. A provider doesn't fix code that you wrote. So you can't just ask whether something's in the cloud. [t3] You ask what they bought, and which layer the problem is on.

## What never moves (yours)

```screen
# Three things are always yours
[left 48]
doc Who can read Polar's email ;; Accounts in August
- @n1 Juniper | Active
- @n1+0.3 Moss | Active
- @n1+0.6 (hl@n2) Birch, left in May | Active
[right]
list plain
- @y1 The data ;; What it is, and who should see it
- @y2 Who gets in ;; Every account, and every right
- @y3 The settings ;; What you turn on, and what you share
[full]
note @resp You can hand over the work, not the responsibility
```

Take the email, where the provider does nearly everything. It's August, [n1] and this is the list of people who can read Polar's mail. [n2] Birch left in May, and the account still works. Is that the provider's fault? It doesn't even know that somebody left. So there are three things that stay on your side, whatever you buy. [y1] The first is your data, and knowing which of it is sensitive. [y2] The second is who gets in. [y3] And the third is the settings. If somebody shares a folder of payroll files with the whole internet, the software did what it was told. [resp] You can hand over the work. You can't hand over being responsible for it.

## The provider's side (theirs)

```screen
# Get these five into the ==@deal contract==
[left 46]
image signing-the-cloud-contract 4:3 ;; Two managers sit across a table with a contract between them, and one of them points at a paragraph before signing
[right]
list
- @o1 Patch and protect its own layers
- @o2 Keep the service running
- @o3 Tell you quickly about incidents
- @o4 Give your data back, or delete it
- @o5 Prove it, with a SOC report
```

The provider's side has a list too, and it's about the same whatever you buy. [o1] It patches and protects its own layers. [o2] It keeps the service running, as much of the time as it promised in the service level agreement. [o3] If something happens that affects your data, it tells you, and quickly. You can't see inside its systems, so you might have no other way to know. [o4] When you leave, it gives your data back, or deletes it. [o5] And it proves that its controls work, usually with a {SOC|sock} report from an independent auditor. But none of that happens because it's nice. It happens because [deal] it's in the contract. So somebody at Polar reads the contract before they sign it, and keeps checking afterward.

## Find the line first (recap)

```screen
# Find the line, then the layer
recap
- @r1 IaaS | You patch the operating system
- @r2 PaaS | You bring the code
- @r3 SaaS | You sign in
- @r4 Always yours | Data, access, and settings
- @r5 Always theirs | The building and the hardware
```

So here's how to read one of these questions. First, what did they buy? [r1] With infrastructure, you still patch the operating system. [r2] With a platform, you bring the code. [r3] With software, you sign in and use it. [r4] Whatever you buy, the data, the access, and the settings are yours. [r5] And in any cloud, the building and the hardware are theirs. Then find the layer that the question's asking about, and see which side it's on.

## One from the book (question)

Here's one from the chapter. Bear Co. uses accounting software as a service, and its controller is listing who does what. Three of these are Bear's. You're looking for the provider's. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# Which one can Bear not do for itself?
[left 44]
table tight The duty | Whose
- @d1 Decide who is an administrator | Bear
- @d2 Label the sensitive data | Bear
- @d3 Do the customer's own controls | Bear
- @d4 (hl@d4+0.6) Report an incident | Provider
[right]
answers
- @x1 Deciding which Bear employees get administrator rights ;; Access is always Bear's
- @x2 Classifying Bear's data by its sensitivity ;; So is the data
- @ok Notifying Bear promptly of a security incident affecting its data
- @x3 Performing the complementary user entity controls in the provider's SOC report ;; User entity means Bear
```

It's software as a service, so the line is nearly at the top. What's left on Bear's side? [d1] Who gets administrator rights is about access. That's Bear's. [x1] It would be under any model. [d2] How sensitive the data is, only Bear knows. [x2] So that's Bear's too. [d3] The next one has a long name. Complementary user entity controls are the ones that the provider's report expects the customer to have. [x3] The user entity is Bear. [d4] And that leaves telling Bear about an incident. [ok] It happens inside the provider's systems, so the provider sees it first. Bear should make sure that the contract says how fast it has to hear.

## Where to go next (outro)

So the next time somebody says that it's in the cloud, ask which layers. The line's in a different place each time. [links] The full chapter is free on cpabear.com, along with practice questions and a simulation on all of this. [next] In the next video, we'll see whose cloud it is, who else is in it, and what a board should ask before anything moves. [date] See you there.
