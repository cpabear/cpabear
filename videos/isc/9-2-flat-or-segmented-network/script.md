---
number: 9.2
title: How far does one infected laptop get?
subtitle: The same network, drawn two ways
bear: jumping-for-joy
question: MCQ-ISC-00496
links: Security Mitigation: the chapter, its practice questions, and simulations
---

## The factory stops at noon (hook)

```screen
# Can a laptop in sales stop a factory?
[left 50]
note @h1 9:05 a.m. ;; Nora in sales opens an attachment
note @h2 Noon ;; The machines in the factory stop
note @h3 What Nora can open ;; Price lists and customer orders
[right]
image @img firewall-shield-wall 1:1 w=430
```

It's a Thursday morning at Kingfisher Industries. [h1] At 9:05, Nora in sales opens an invoice that isn't an invoice. [img] Nothing much happens. She closes it, and goes back to work. [h2] By noon, the machines in the factory have stopped. Now, Nora sells valves. [h3] She can open price lists and orders. She can't open anything in the factory, and she's never tried. So how did a laptop in sales stop a factory? [title] In this video, we'll draw Kingfisher's network two ways, count what one bad laptop can reach in each, and see what proof an auditor should ask for.

## One big room (flat)

```screen
# On a flat network, everything can reach everything
svg h=620
<rect x="0" y="0" width="1680" height="540" rx="6" style="fill:var(--building)" />
<rect x="0" y="0" width="1680" height="540" rx="6" style="fill:var(--tint)" data-at="all" data-fx="fade" data-hide="1" />
<g data-at="n0" data-fx="fade"><text x="30" y="54" font-weight="500">Sales</text><icon name="laptop" x="110" y="84" size="60" /><icon name="laptop" x="270" y="84" size="60" /><icon name="laptop" x="430" y="84" size="60" /><icon name="laptop" x="110" y="176" size="60" /><icon name="laptop" x="270" y="176" size="60" /><icon name="laptop" x="430" y="176" size="60" /></g>
<g data-at="n1" data-fx="fade"><text x="1174" y="54" font-weight="500">Finance</text><icon name="laptop" x="1253" y="84" size="60" /><icon name="laptop" x="1412" y="84" size="60" /><icon name="laptop" x="1571" y="84" size="60" /><icon name="laptop" x="1253" y="176" size="60" /><icon name="banknote" x="1412" y="176" size="60" /></g>
<g data-at="n2" data-fx="fade"><text x="602" y="54" font-weight="500">Servers</text><icon name="shopping-cart" x="662" y="110" size="60" /><icon name="mail" x="782" y="110" size="60" /><icon name="archive" x="902" y="110" size="60" /><icon name="folder" x="1022" y="110" size="60" /></g>
<g data-at="n3" data-fx="fade"><text x="30" y="356" font-weight="500">Factory</text><icon name="factory" x="107" y="412" size="60" /><icon name="factory" x="260" y="412" size="60" /><icon name="factory" x="413" y="412" size="60" /><icon name="factory" x="566" y="412" size="60" /><icon name="factory" x="719" y="412" size="60" /></g>
<g data-at="n4" data-fx="fade"><text x="888" y="356" font-weight="500">Guest Wi-Fi</text><icon name="smartphone" x="983" y="412" size="60" /><icon name="smartphone" x="1174" y="412" size="60" /><icon name="smartphone" x="1364" y="412" size="60" /><icon name="smartphone" x="1555" y="412" size="60" /></g>
<g data-at="inf" data-fx="fade" data-hide="1"><circle cx="304" cy="86" r="24" fill="var(--text)" /><path d="M304 75V89M304 97V97.5" fill="none" aria-hidden="true" stroke="#ffffff" stroke-width="5" stroke-linecap="round" /></g>
<text x="0" y="608" font-weight="500" data-at="all+0.5" data-fx="fade" data-hide="1">In reach: 23 of the other 23</text>
```

Here's Kingfisher's network, with 24 things on it. [n0] There are the laptops in sales, [n1] and in finance, with the payroll system. [n2] The servers have the orders, the files, the email, and the backups. [n3] There are the machines in the factory. [n4] And there are the visitors' phones, on the guest Wi-Fi. They're all on one network, with nothing in between. That's called a flat network. [inf] Now this one laptop is infected. The program on it doesn't care what Nora's job is. It looks around for anything that answers. [all] So how many of the other 23 can it reach? All of them. It only needs one with an old password, or a missing update. From there, it looks around again. Going from machine to machine like that is called lateral movement, and that's how it got to the factory.

## The same office, with walls (zones)

```screen
# Put up walls, and most of it is out of reach
svg h=620
<rect x="0" y="0" width="540" height="270" rx="6" style="fill:var(--building)" />
<rect x="1144" y="0" width="536" height="270" rx="6" style="fill:var(--building)" />
<rect x="572" y="0" width="540" height="270" rx="6" style="fill:var(--building)" />
<rect x="0" y="302" width="826" height="238" rx="6" style="fill:var(--building)" />
<rect x="858" y="302" width="822" height="238" rx="6" style="fill:var(--building)" />
<rect x="0" y="0" width="540" height="270" rx="6" style="fill:var(--tint)" data-at="five" data-fx="fade" data-hide="1" />
<text x="30" y="54" font-weight="500">Sales</text><icon name="laptop" x="110" y="84" size="60" /><icon name="laptop" x="270" y="84" size="60" /><icon name="laptop" x="430" y="84" size="60" /><icon name="laptop" x="110" y="176" size="60" /><icon name="laptop" x="270" y="176" size="60" /><icon name="laptop" x="430" y="176" size="60" />
<text x="1174" y="54" font-weight="500">Finance</text><icon name="laptop" x="1253" y="84" size="60" /><icon name="laptop" x="1412" y="84" size="60" /><icon name="laptop" x="1571" y="84" size="60" /><icon name="laptop" x="1253" y="176" size="60" /><icon name="banknote" x="1412" y="176" size="60" />
<text x="602" y="54" font-weight="500">Servers</text><icon name="shopping-cart" x="662" y="110" size="60" /><icon name="mail" x="782" y="110" size="60" /><icon name="archive" x="902" y="110" size="60" /><icon name="folder" x="1022" y="110" size="60" />
<text x="30" y="356" font-weight="500">Factory</text><icon name="factory" x="107" y="412" size="60" /><icon name="factory" x="260" y="412" size="60" /><icon name="factory" x="413" y="412" size="60" /><icon name="factory" x="566" y="412" size="60" /><icon name="factory" x="719" y="412" size="60" />
<text x="888" y="356" font-weight="500">Guest Wi-Fi</text><icon name="smartphone" x="983" y="412" size="60" /><icon name="smartphone" x="1174" y="412" size="60" /><icon name="smartphone" x="1364" y="412" size="60" /><icon name="smartphone" x="1555" y="412" size="60" />
<g data-at="z0" data-fx="fade"><circle cx="304" cy="86" r="24" fill="var(--text)" /><path d="M304 75V89M304 97V97.5" fill="none" aria-hidden="true" stroke="#ffffff" stroke-width="5" stroke-linecap="round" /></g>
<text x="0" y="608" font-weight="500" data-at="five+0.5" data-fx="fade" data-hide="1">In reach: 5 of the other 23</text>
```

Now let's draw the same office again. It has the same 24 things, and the same laptop. But this time, the network's cut into zones, and each zone has its own rules about what can come in. That's segmentation. [z0] Nora opens the same attachment, at 9:05. What can her laptop reach now? [pause 1.5] [five] The other five laptops in sales. That's bad, and somebody has to clean them up. But the factory doesn't stop, and payroll still runs on Friday. Notice what segmentation didn't do. It didn't stop the attachment, and it didn't stop the infection. It decided how big the problem could get.

## Every wall needs a door (doors)

```screen
# A door is a rule, and each one gives some reach back
svg h=620
<rect x="0" y="0" width="540" height="270" rx="6" style="fill:var(--building)" />
<rect x="1144" y="0" width="536" height="270" rx="6" style="fill:var(--building)" />
<rect x="572" y="0" width="540" height="270" rx="6" style="fill:var(--building)" />
<rect x="0" y="302" width="826" height="238" rx="6" style="fill:var(--building)" />
<rect x="858" y="302" width="822" height="238" rx="6" style="fill:var(--building)" />
<rect x="0" y="0" width="540" height="270" rx="6" style="fill:var(--tint)" data-at="z9" data-fx="fade" data-hide="1" />
<rect x="616.0" y="86" width="92" height="108" rx="6" style="fill:var(--tint)" data-at="d6" data-fx="fade" data-hide="1" />
<text x="30" y="54" font-weight="500">Sales</text><icon name="laptop" x="110" y="84" size="60" /><icon name="laptop" x="270" y="84" size="60" /><icon name="laptop" x="430" y="84" size="60" /><icon name="laptop" x="110" y="176" size="60" /><icon name="laptop" x="270" y="176" size="60" /><icon name="laptop" x="430" y="176" size="60" />
<text x="1174" y="54" font-weight="500">Finance</text><icon name="laptop" x="1253" y="84" size="60" /><icon name="laptop" x="1412" y="84" size="60" /><icon name="laptop" x="1571" y="84" size="60" /><icon name="laptop" x="1253" y="176" size="60" /><icon name="banknote" x="1412" y="176" size="60" />
<text x="602" y="54" font-weight="500">Servers</text><icon name="shopping-cart" x="662" y="110" size="60" /><icon name="mail" x="782" y="110" size="60" /><icon name="archive" x="902" y="110" size="60" /><icon name="folder" x="1022" y="110" size="60" />
<text x="30" y="356" font-weight="500">Factory</text><icon name="factory" x="107" y="412" size="60" /><icon name="factory" x="260" y="412" size="60" /><icon name="factory" x="413" y="412" size="60" /><icon name="factory" x="566" y="412" size="60" /><icon name="factory" x="719" y="412" size="60" />
<text x="888" y="356" font-weight="500">Guest Wi-Fi</text><icon name="smartphone" x="983" y="412" size="60" /><icon name="smartphone" x="1174" y="412" size="60" /><icon name="smartphone" x="1364" y="412" size="60" /><icon name="smartphone" x="1555" y="412" size="60" />
<g data-at="z9" data-fx="fade"><circle cx="304" cy="86" r="24" fill="var(--text)" /><path d="M304 75V89M304 97V97.5" fill="none" aria-hidden="true" stroke="#ffffff" stroke-width="5" stroke-linecap="round" /></g>
<mask id="doors-run-1" maskUnits="userSpaceOnUse" x="462" y="120" width="158" height="40"><path data-at="d1a" data-fx="draw" data-d="0.6" data-hide="1" d="M470.0 140.0L612.0 140.0" stroke="#fff" stroke-width="24" pathLength="1000" stroke-dasharray="1000" /></mask><g mask="url(#doors-run-1)"><path d="M478.2 147.0L485.8 140.0L478.2 133.0M501.8 147.0L509.4 140.0L501.8 133.0M525.4 147.0L533.0 140.0L525.4 133.0M549.0 147.0L556.6 140.0L549.0 133.0M572.6 147.0L580.2 140.0L572.6 133.0M596.2 147.0L603.8 140.0L596.2 133.0" fill="none" stroke="var(--text)" stroke-width="2.5" /></g>
<mask id="doors-run-2" maskUnits="userSpaceOnUse" x="1050" y="120" width="174" height="40"><path data-at="d2a" data-fx="draw" data-d="0.6" data-hide="1" d="M1216.0 140.0L1058.0 140.0" stroke="#fff" stroke-width="24" pathLength="1000" stroke-dasharray="1000" /></mask><g mask="url(#doors-run-2)"><path d="M1207.8 133.0L1200.2 140.0L1207.8 147.0M1181.0 133.0L1173.4 140.0L1181.0 147.0M1154.2 133.0L1146.6 140.0L1154.2 147.0M1127.4 133.0L1119.8 140.0L1127.4 147.0M1100.6 133.0L1093.0 140.0L1100.6 147.0M1073.8 133.0L1066.2 140.0L1073.8 147.0" fill="none" stroke="var(--text)" stroke-width="2.5" /></g>
<g data-at="d3a" data-fx="fade" data-hide="1"><circle cx="270" cy="286" r="26" fill="var(--quiet)" /><path d="M260.1 276.1L279.9 295.9M279.9 276.1L260.1 295.9" fill="none" aria-hidden="true" stroke="#ffffff" stroke-width="5.2" stroke-linecap="round" /></g>
<g data-at="d4a" data-fx="fade" data-hide="1"><circle cx="1268" cy="286" r="26" fill="var(--quiet)" /><path d="M1258.1 276.1L1277.9 295.9M1277.9 276.1L1258.1 295.9" fill="none" aria-hidden="true" stroke="#ffffff" stroke-width="5.2" stroke-linecap="round" /></g>
<text x="0" y="608" font-weight="500" data-at="d6" data-fx="fade" data-hide="1">Nora's laptop reaches 5 laptops and 1 server</text>
```

[z9] Of course, people still have to work. Nora needs the order system, and that's in another zone. So there has to be a door. [d1a] Between two zones, there's a firewall, and each door is a rule on it. This one says that sales can reach the order system, and nothing else in there. [d2a] Finance gets a door to the files. Does sales need the factory? [d3a] No. So there's no door. And the guests can reach the internet, [d4a] and nothing inside. So let's count again. Nora's infected laptop [d6] can reach five laptops, and one server. Every door you open gives back some of what the wall took away. So you want few of them, and you want a reason for each.

## Four ways to build a wall (ways)

```screen
# There are four ways to keep two things apart
svg h=440
<g data-at="m1" data-fx="fade"><rect x="0" y="0" width="106" height="240" rx="6" style="fill:var(--building)" /><rect x="117" y="0" width="106" height="240" rx="6" style="fill:var(--building)" /><rect x="234" y="0" width="106" height="240" rx="6" style="fill:var(--building)" /><icon name="laptop" x="53" y="92" size="56" /><icon name="laptop" x="170" y="92" size="56" /><icon name="smartphone" x="287" y="92" size="56" /><text x="0" y="320" font-weight="500">VLAN</text><text x="0" y="374" class="ax" style="font-size:38px">Same wires,</text><text x="0" y="424" class="ax" style="font-size:38px">separate groups</text></g>
<g data-at="m2" data-fx="fade"><rect x="447" y="0" width="340" height="112" rx="6" style="fill:var(--building)" /><rect x="447" y="128" width="340" height="112" rx="6" style="fill:var(--building)" /><icon name="store" x="617" y="28" size="56" /><icon name="database" x="617" y="156" size="56" /><text x="447" y="320" font-weight="500">DMZ</text><text x="447" y="374" class="ax" style="font-size:38px">Outsiders reach</text><text x="447" y="424" class="ax" style="font-size:38px">this, and stop</text></g>
<g data-at="m3" data-fx="fade"><rect x="894" y="0" width="130" height="240" rx="6" style="fill:var(--building)" /><rect x="1104" y="0" width="130" height="240" rx="6" style="fill:var(--building)" /><icon name="building-2" x="959" y="92" size="56" /><icon name="factory" x="1169" y="92" size="56" /><text x="894" y="320" font-weight="500">Air gap</text><text x="894" y="374" class="ax" style="font-size:38px">No connection</text><text x="894" y="424" class="ax" style="font-size:38px">at all</text></g>
<g data-at="m4" data-fx="fade"><rect x="1340" y="0" width="76" height="76" rx="6" style="fill:var(--building)" /><rect x="1340" y="82" width="76" height="76" rx="6" style="fill:var(--building)" /><rect x="1340" y="164" width="76" height="76" rx="6" style="fill:var(--building)" /><rect x="1427" y="0" width="76" height="76" rx="6" style="fill:var(--building)" /><rect x="1427" y="82" width="76" height="76" rx="6" style="fill:var(--building)" /><rect x="1427" y="164" width="76" height="76" rx="6" style="fill:var(--building)" /><rect x="1514" y="0" width="76" height="76" rx="6" style="fill:var(--building)" /><rect x="1514" y="82" width="76" height="76" rx="6" style="fill:var(--building)" /><rect x="1514" y="164" width="76" height="76" rx="6" style="fill:var(--building)" /><rect x="1601" y="0" width="76" height="76" rx="6" style="fill:var(--building)" /><rect x="1601" y="82" width="76" height="76" rx="6" style="fill:var(--building)" /><rect x="1601" y="164" width="76" height="76" rx="6" style="fill:var(--building)" /><icon name="box" x="1378" y="20" size="36" /><icon name="box" x="1378" y="102" size="36" /><icon name="box" x="1378" y="184" size="36" /><icon name="box" x="1465" y="20" size="36" /><icon name="box" x="1465" y="102" size="36" /><icon name="box" x="1465" y="184" size="36" /><icon name="box" x="1552" y="20" size="36" /><icon name="box" x="1552" y="102" size="36" /><icon name="box" x="1552" y="184" size="36" /><icon name="box" x="1639" y="20" size="36" /><icon name="box" x="1639" y="102" size="36" /><icon name="box" x="1639" y="184" size="36" /><text x="1340" y="320" font-weight="500">Microsegmentation</text><text x="1340" y="374" class="ax" style="font-size:38px">A policy for each</text><text x="1340" y="424" class="ax" style="font-size:38px">workload</text></g>
```

How do you build the walls? You'll see four names on the exam. [m1] The usual one inside an office is the {VLAN|vee lan}, a virtual local area network. It's the same wires and the same equipment, but the traffic's kept in separate groups. Accounting's on one, and the guests are on another. [m2] For a server that outsiders have to reach, like the web store, there's the {DMZ|D M Z}. It sits between the internet and the inside. If somebody breaks into the web server, the database is still behind another wall. [m3] An air gap means that there's no connection at all. You'd use that for something like the controls of a power plant. [m4] And microsegmentation makes the zones as small as they can get. Every workload, which means one machine or one program doing one job, has a policy of its own.

## Inside the wall (trust)

```screen
# Being inside is not a reason to trust you
[left 48]
cap 9:20, a request for the orders
list
- (v@c1b) @c1 Who is it? ;; @c1c Nora, with a second factor
- (v@c2b) @c2 Is this part of the job? ;; @c2c Yes, she enters orders
- (x@c3b) @c3 Is the device healthy? ;; @c3c No, there is an alert on it
[right]
list numbers
- @z1 Verify explicitly ;; Every request, every time
- @z2 Least privilege ;; Only what the job needs
- @z3 Assume breach ;; Somebody may already be in
image zero-trust-keycard 1:1 w=280
```

There's one more hole. The infected laptop is allowed through that door to the order system. Should it be? The old idea was a castle with a moat. Once you're inside, everybody trusts you. The newer idea is called zero trust. Nobody gets in just because of where they are. So at 9:20, Nora's laptop asks for the order list. [c1] Who is it? [c1b] [c1c] It's Nora, and she used a second factor. [c2] Is it part of her job? [c2b] [c2c] It is. [c3] Is the device healthy? [c3b] [c3c] No. The security software on it has already sent an alert. So the answer's no, even though it's really Nora. It comes down to three ideas. [z1] Verify explicitly, which means that every request gets checked. [z2] Least privilege: give people only the access that the job needs. [z3] And assume breach, so you build it as if somebody's already in. You can't buy zero trust in a box. It's a way to design everything else.

## The diagram says five zones (test)

```screen
# Try the doors that should be shut
table From | <To | <Should it connect? | <Did it?
- @t1 Sales | <The factory | <No | <@t1a No
- @t2 Sales | <Payroll | <No | <@t2a No
- @t3 Guest Wi-Fi | <Payroll | <No | <@t3a No
- @t4 Guest Wi-Fi | <The files | <No | <==@t4a! Yes==
note @t5 A door from March ;; @t6 Opened for a visiting consultant, and never closed
```

So now you're the auditor. Kingfisher hands you a diagram with five neat zones on it. What does that prove? It shows what they meant to build. The rules on the firewall show what they set up. And if you want to know what really happens, have somebody try it, while you watch. [t1] From sales to the factory? [t1a] No answer. That's what you want. [t2] Sales to payroll. [t2a] Nothing. [t3] Then go and stand in the lobby, on the guest Wi-Fi. Payroll? [t3a] No. [t4] The file server? [pause 1] [t4a] It opens. [t5] Back in March, somebody opened that door [t6] for a consultant who was there for a week. So today, anybody in the lobby is one step away from the files. The diagram still shows a wall there.

## What to keep (recap)

```screen
# Ask how far it can get from here
[left 68]
recap
- @r1 Flat network | One bad laptop can reach everything
- @r2 Segments | Its own zone, and the open doors
- @r3 VLAN, DMZ, air gap | Groups, a front zone, no connection
- @r4 Microsegmentation | A policy for each workload
- @r5 Zero trust | Check every request, even from inside
- @r6 Evidence | Try the doors yourself
[right]
image shield 1:1 w=340
```

So for any network, ask how far you can get from here. [r1] If it's flat, everywhere. [r2] With segments, you get your own zone, and whatever doors are open. [r3] Know the three walls, and what each one's for. [r4] Microsegmentation goes down to a single workload. [r5] Zero trust checks every request, wherever it comes from. [r6] And for evidence, try the doors.

## One from the book (question)

Here's one from the chapter. Panda has 40 virtual machines and containers in the cloud, and it wants a wall around every one of them. Watch the last few words of what it wants. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# How small does the zone have to be?
[left 32]
note @a1 A group ;; Everything in it can still talk
note @a2 One workload ;; Nothing next to it can reach in
image cloud-shared-layers 1:1 w=260
[right]
answers
- @ok Microsegmentation
- @x1 VLANs ;; Two in the same VLAN can still reach each other
- @x2 DMZ (demilitarized zone) ;; It is for the services that outsiders reach
- @x3 Air gap ;; It is a full physical separation, and these run in a public cloud
```

[a1] Most walls go around a group, and inside the group, everybody can still talk. [a2] Panda wants each one on its own, even next to another on the same network. [ok] So it's microsegmentation. [x1] VLANs make the groups smaller, but two workloads in the same one can still reach each other. That's the one people pick. [x2] A {DMZ|D M Z} is for the servers that the public has to reach. [x3] And an air gap cuts something off completely, and these containers live in a public cloud.

## Where to go next (outro)

So the attachment still got opened. What changed is how far it went. [links] The full chapter is free on cpabear.com, along with practice questions on all of this. [next] In the next video, we'll check the doors themselves. It's a simulation with ten rules on one firewall, and you'll decide which ones shouldn't be there. [date] See you there.
