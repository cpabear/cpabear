---
number: 9.2
title: How far does one infected laptop get?
subtitle: The same network, drawn two ways
bear: jumping-for-joy
spoken: shine
links: Security Mitigation: the chapter, its practice questions, and simulations
---

## The factory stops at noon (hook)

```screen
# __@ti1* Network segmentation__: cut the network into parts
buckets h=260
- @s1 ![network] One network
  - @s1b Trouble __@s1c=yellow can spread everywhere__
- @s2 ![three-gates] The same network, in parts
  - @s2b Trouble __@s2c stays in one part__
--- @nora
# One bad attachment at __@ti2 Kingfisher Industries__
[left 42]
image phishing 1:1 w=480
[right]
list plain
- @h1 __@h1b 9:05 a.m.__ ;; Nora in sales opens an attachment
- @img __@img2 Nothing__ much happens
- @h2 __@h2b=yellow Noon__ ;; The machines in the factory stop
--- @can
# Can a laptop in sales __@ti3 stop a factory__?
[left 42]
image factory 1:1 w=500
[right]
big @sv Nora sells valves
list ticks
- @h3 (v@h3) She can open __@h3b price lists and orders__
- @h4 (x@h4) She can't open __@h4b=yellow anything in the factory__
```

[ti1] Network segmentation means cutting a company's network into parts, with walls in between. [s1] When everything is on one network, [s1b] trouble in one place [s1c] can spread everywhere. [s2] When it's cut into parts, [s2b] the trouble [s2c] stays in one of them. Let's see what that's worth. [nora] It's a Thursday morning at [ti2] Kingfisher Industries. [h1] At [h1b] 9:05, Nora in sales opens an invoice that isn't an invoice. [img] [img2] Nothing much happens. She closes it, and goes back to work. [h2] By [h2b] noon, the machines in the factory have stopped. [can] [sv] Now, Nora sells valves. [h3] She can open [h3b] price lists and orders. [h4] She can't open [h4b] anything in the factory, and she's never tried. So how did a laptop in sales [ti3] stop a factory? [title] In this video, we'll draw Kingfisher's network [flat zones] two ways, count what one bad laptop can reach in each, and see [test] what proof an auditor should ask for.

## One big room (flat)

```screen
# A __@ti1* flat network__ has nothing in between
svg h=620
<rect x="0" y="0" width="1580" height="540" rx="6" style="fill:var(--building)" />
<rect x="0" y="0" width="1580" height="540" rx="6" style="fill:var(--tint)" data-at="all" data-fx="fade" data-hide="1" />
<g data-at="n0" data-fx="fade"><text x="28" y="54" font-weight="500" hl="n0b">Sales</text><icon name="laptop" x="103" y="84" size="60" /><icon name="laptop" x="254" y="84" size="60" /><icon name="laptop" x="404" y="84" size="60" /><icon name="laptop" x="103" y="176" size="60" /><icon name="laptop" x="254" y="176" size="60" /><icon name="laptop" x="404" y="176" size="60" /></g>
<g data-at="n1" data-fx="fade"><text x="1104" y="54" font-weight="500" hl="n1b">Finance</text><icon name="laptop" x="1178" y="84" size="60" /><icon name="laptop" x="1328" y="84" size="60" /><icon name="laptop" x="1477" y="84" size="60" /><icon name="laptop" x="1178" y="176" size="60" /><icon name="banknote" x="1328" y="176" size="60" /></g>
<g data-at="n2" data-fx="fade"><text x="566" y="54" font-weight="500" hl="n2b">Servers</text><icon name="shopping-cart" x="623" y="110" size="60" /><icon name="mail" x="735" y="110" size="60" /><icon name="archive" x="848" y="110" size="60" /><icon name="folder" x="961" y="110" size="60" /></g>
<g data-at="n3" data-fx="fade"><text x="28" y="356" font-weight="500" hl="n3b">Factory</text><icon name="factory" x="101" y="412" size="60" /><icon name="factory" x="245" y="412" size="60" /><icon name="factory" x="388" y="412" size="60" /><icon name="factory" x="532" y="412" size="60" /><icon name="factory" x="676" y="412" size="60" /></g>
<g data-at="n4" data-fx="fade"><text x="835" y="356" font-weight="500" hl="n4b">Guest Wi-Fi</text><icon name="smartphone" x="924" y="412" size="60" /><icon name="smartphone" x="1104" y="412" size="60" /><icon name="smartphone" x="1283" y="412" size="60" /><icon name="smartphone" x="1462" y="412" size="60" /></g>
<g data-at="inf" data-fx="fade" data-hide="1"><circle cx="286" cy="86" r="24" fill="var(--text)" /><path d="M286 75V89M286 97V97.5" fill="none" aria-hidden="true" stroke="#ffffff" stroke-width="5" stroke-linecap="round" /></g>
<text x="715" y="608" data-at="lk" data-fx="fade" data-hide="1" hl="lk2">It tries anything that answers</text>
<text x="0" y="608" font-weight="500" data-at="all2" data-fx="fade" data-hide="1">In reach:</text><text x="184" y="608" font-weight="500" data-at="all2" data-fx="fade" data-hide="1" hl="all3*">23 of the other 23</text>
--- @lat
# From machine to machine: __@ti2* lateral movement__
svg h=480
<trail y="310" stops="m1 260, m2 840, m3 1420" />
<g data-at="m1"><picture name="laptop" x="260" y="260" width="240" height="240" /><text x="260" y="390" text-anchor="middle" font-weight="500">Nora's laptop</text></g>
<g data-at="m2"><picture name="servers" x="840" y="260" width="240" height="240" /><text x="840" y="390" text-anchor="middle" font-weight="500">A server</text><text x="840" y="440" text-anchor="middle" class="sm ax" hl="m2b=yellow">An old password</text></g>
<g data-at="m3"><picture name="factory-machine" x="1420" y="260" width="240" height="240" /><text x="1420" y="390" text-anchor="middle" font-weight="500">The factory</text><text x="1420" y="440" text-anchor="middle" class="sm ax" hl="m3b=yellow">A missing update</text></g>
```

Here's Kingfisher's network, with 24 things on it. [n0] There are the laptops in [n0b] sales, [n1] and in [n1b] finance, with the payroll system. [n2] The [n2b] servers have the orders, the files, the email, and the backups. [n3] There are the machines in [n3b] the factory. [n4] And there are the visitors' phones, on [n4b] the guest Wi-Fi. They're all on one network, with nothing in between. That's called [ti1] a flat network. [inf] Now this one laptop is infected. The program on it doesn't care what Nora's job is. [lk] It looks around for [lk2] anything that answers. [all] So how many of the other 23 can it reach? [all2] [all3] All of them. [lat] [m1] It only needs one [m2] with [m2b] an old password, [m3] or [m3b] a missing update. From there, it looks around again. Going from machine to machine like that is called [ti2] lateral movement, and that's how it got to the factory.

## The same office, with walls (zones)

```screen
# __@ti1* Segmentation__: each zone has its own rules
svg h=620
<rect x="0" y="0" width="508" height="270" rx="6" style="fill:var(--building)" />
<rect x="538" y="0" width="508" height="270" rx="6" style="fill:var(--building)" />
<rect x="1076" y="0" width="504" height="270" rx="6" style="fill:var(--building)" />
<rect x="0" y="302" width="777" height="238" rx="6" style="fill:var(--building)" />
<rect x="807" y="302" width="773" height="238" rx="6" style="fill:var(--building)" />
<rect x="0" y="0" width="508" height="270" rx="6" style="fill:var(--tint)" data-at="five" data-fx="fade" data-hide="1" />
<g data-at="cut" data-fx="fade" data-hide="1"><path d="M523 0V286M1061 0V286M0 286H1580M792 286V540" fill="none" stroke="var(--text)" stroke-width="9" stroke-linecap="round" /></g>
<g><text x="28" y="54" font-weight="500" hl="five2">Sales</text><icon name="laptop" x="103" y="84" size="60" /><icon name="laptop" x="254" y="84" size="60" /><icon name="laptop" x="404" y="84" size="60" /><icon name="laptop" x="103" y="176" size="60" /><icon name="laptop" x="254" y="176" size="60" /><icon name="laptop" x="404" y="176" size="60" /></g>
<g><text x="1104" y="54" font-weight="500" hl="pay">Finance</text><icon name="laptop" x="1178" y="84" size="60" /><icon name="laptop" x="1328" y="84" size="60" /><icon name="laptop" x="1477" y="84" size="60" /><icon name="laptop" x="1178" y="176" size="60" /><icon name="banknote" x="1328" y="176" size="60" /></g>
<g><text x="566" y="54" font-weight="500">Servers</text><icon name="shopping-cart" x="623" y="110" size="60" /><icon name="mail" x="735" y="110" size="60" /><icon name="archive" x="848" y="110" size="60" /><icon name="folder" x="961" y="110" size="60" /></g>
<g><text x="28" y="356" font-weight="500" hl="fac">Factory</text><icon name="factory" x="101" y="412" size="60" /><icon name="factory" x="245" y="412" size="60" /><icon name="factory" x="388" y="412" size="60" /><icon name="factory" x="532" y="412" size="60" /><icon name="factory" x="676" y="412" size="60" /></g>
<g><text x="835" y="356" font-weight="500">Guest Wi-Fi</text><icon name="smartphone" x="924" y="412" size="60" /><icon name="smartphone" x="1104" y="412" size="60" /><icon name="smartphone" x="1283" y="412" size="60" /><icon name="smartphone" x="1462" y="412" size="60" /></g>
<g data-at="z0" data-fx="fade" data-hide="1"><circle cx="286" cy="86" r="24" fill="var(--text)" /><path d="M286 75V89M286 97V97.5" fill="none" aria-hidden="true" stroke="#ffffff" stroke-width="5" stroke-linecap="round" /></g>
<text x="715" y="608" data-at="z0" data-fx="fade" data-hide="1">9:05 a.m., <tspan>the same attachment</tspan></text>
<text x="0" y="608" font-weight="500" data-at="five3" data-fx="fade" data-hide="1">In reach:</text><text x="184" y="608" font-weight="500" data-at="five3" data-fx="fade" data-hide="1" hl="five4*">5 of the other 23</text>
--- @not
# The walls decide __@ti2 how big the problem gets__
[left 42]
image bug 1:1 w=460
[right]
big @not0 Did segmentation stop...
list ticks
- (x@x1) @x1 The attachment? __@x1b=yellow No__
- (x@x2) @x2 The infection? __@x2b=yellow No__
- (v@x3) @x3 The spread? __@x3b* Yes__
--- @old
# Some machines __@ti3=yellow cannot be updated__
[left 42]
image factory-machine 1:1 w=480
[right]
list plain
- @o1 Its maker has __@o1b stopped updating it__
- @o2 So give it __@o2b a zone of its own__
- @o3 This is a __@o3b* compensating control__ ;; @o4 It makes up for one that you can't have
```

Now let's draw the same office again. It has the same 24 things, and the same laptop. But this time, [cut] the network's cut into zones, and each zone has its own rules about what can come in. That's [ti1] segmentation. [z0] Nora opens the same attachment, at 9:05. What can her laptop reach now? [pause 1.5] [five] The other [five3] [five4] five laptops in [five2] sales. That's bad, and somebody has to clean them up. But [fac] the factory doesn't stop, and [pay] payroll still runs on Friday. [not] Notice what segmentation didn't do. [not0] [x1] It didn't stop [x1b] the attachment, [x2] and it didn't stop [x2b] the infection. [x3] [x3b] It decided [ti2] how big the problem could get. [pause 0.8] [old] Walls help in another case, too. Some machines in a factory run software that's so old, [o1] its maker has [o1b] stopped updating it. The company knows about the weakness, and it [ti3] can't fix it. [o2] So it puts the machine in [o2b] a zone of its own, where almost nothing can reach it. [o3] That's called [o3b] a compensating control. [o4] It makes up for one that you can't have.

## Every wall needs a door (doors)

```screen
# A door between two zones is __@ti1 a firewall rule__
svg h=620
<rect x="0" y="0" width="508" height="270" rx="6" style="fill:var(--building)" />
<rect x="538" y="0" width="508" height="270" rx="6" style="fill:var(--building)" />
<rect x="1076" y="0" width="504" height="270" rx="6" style="fill:var(--building)" />
<rect x="0" y="302" width="777" height="238" rx="6" style="fill:var(--building)" />
<rect x="807" y="302" width="773" height="238" rx="6" style="fill:var(--building)" />
<rect x="0" y="0" width="508" height="270" rx="6" style="fill:var(--tint)" data-at="z9" data-fx="fade" data-hide="1" />
<rect x="579" y="86" width="87" height="108" rx="6" style="fill:var(--tint)" data-at="d1b" data-fx="fade" data-hide="1" />
<g ><path d="M523 0V286M1061 0V286M0 286H1580M792 286V540" fill="none" stroke="var(--text)" stroke-width="9" stroke-linecap="round" /></g>
<g><text x="28" y="54" font-weight="500">Sales</text><icon name="laptop" x="103" y="84" size="60" /><icon name="laptop" x="254" y="84" size="60" /><icon name="laptop" x="404" y="84" size="60" /><icon name="laptop" x="103" y="176" size="60" /><icon name="laptop" x="254" y="176" size="60" /><icon name="laptop" x="404" y="176" size="60" /></g>
<g><text x="1104" y="54" font-weight="500" hl="d2b">Finance</text><icon name="laptop" x="1178" y="84" size="60" /><icon name="laptop" x="1328" y="84" size="60" /><icon name="laptop" x="1477" y="84" size="60" /><icon name="laptop" x="1178" y="176" size="60" /><icon name="banknote" x="1328" y="176" size="60" /></g>
<g><text x="566" y="54" font-weight="500" hl="nd">Servers</text><icon name="shopping-cart" x="623" y="110" size="60" /><icon name="mail" x="735" y="110" size="60" /><icon name="archive" x="848" y="110" size="60" /><icon name="folder" x="961" y="110" size="60" /></g>
<g><text x="28" y="356" font-weight="500" hl="d3b=yellow">Factory</text><icon name="factory" x="101" y="412" size="60" /><icon name="factory" x="245" y="412" size="60" /><icon name="factory" x="388" y="412" size="60" /><icon name="factory" x="532" y="412" size="60" /><icon name="factory" x="676" y="412" size="60" /></g>
<g><text x="835" y="356" font-weight="500" hl="d4b=yellow">Guest Wi-Fi</text><icon name="smartphone" x="924" y="412" size="60" /><icon name="smartphone" x="1104" y="412" size="60" /><icon name="smartphone" x="1283" y="412" size="60" /><icon name="smartphone" x="1462" y="412" size="60" /></g>
<g data-at="z9" data-fx="fade" data-hide="1"><circle cx="286" cy="86" r="24" fill="var(--text)" /><path d="M286 75V89M286 97V97.5" fill="none" aria-hidden="true" stroke="#ffffff" stroke-width="5" stroke-linecap="round" /></g>
<path data-at="d1a" data-fx="draw" data-d="0.6" data-hide="1" d="M450 140H570" fill="none" stroke="var(--green)" stroke-width="10" stroke-linecap="round" pathLength="1000" stroke-dasharray="1000" />
<path data-at="d2a" data-fx="draw" data-d="0.6" data-hide="1" d="M1144 140H1003" fill="none" stroke="var(--green)" stroke-width="10" stroke-linecap="round" pathLength="1000" stroke-dasharray="1000" />
<g data-at="d3a" data-fx="fade" data-hide="1"><circle cx="254" cy="286" r="26" fill="var(--quiet)" /><path d="M244.0 276.1L263.8 295.9M263.8 276.1L244.0 295.9" fill="none" aria-hidden="true" stroke="#ffffff" stroke-width="5.2" stroke-linecap="round" /></g>
<g data-at="d4a" data-fx="fade" data-hide="1"><circle cx="1193" cy="286" r="26" fill="var(--quiet)" /><path d="M1182.6 276.1L1202.4 295.9M1202.4 276.1L1182.6 295.9" fill="none" aria-hidden="true" stroke="#ffffff" stroke-width="5.2" stroke-linecap="round" /></g>
<text x="0" y="608" font-weight="500" data-at="d6" data-fx="fade" data-hide="1">In reach:</text><text x="184" y="608" font-weight="500" data-at="d6" data-fx="fade" data-hide="1" hl="d7*">5 laptops and 1 server</text>
--- @few
# Every door __@ti2=yellow gives some reach back__
[left 42]
image open-door 1:1 w=460
[right]
list plain
- @few1 Open __@few1b only a few__
- @few2 Have __@few2b a reason__ for each one
--- @cmp
# Count what __@ti3 one bad laptop__ can reach
stack max=23 One flat network
- @c23 dark 23 ((@c23b=black 23))
stack max=23 Zones, with no doors
- @c5 green 5 ((@c5b 5))
stack max=23 Zones, with __@c7b the doors that people need__
- @c6 green 6 ((@c6b 6))
```

[z9] Of course, people still have to work. Nora needs [nd] the order system, and that's in another zone. So there has to be a door. [d1a] Between two zones, there's a firewall, and each door is [ti1] a rule on it. This one says that sales can reach [d1b] the order system, and nothing else in there. [d2a] [d2b] Finance gets a door to the files. Does sales need the factory? [d3a] [d3b] No. So there's no door. And the guests can reach the internet, [d4a] and [d4b] nothing inside. So let's count again. Nora's infected laptop [d6] can reach [d7] five laptops, and one server. [few] Every door you open [ti2] gives back some of what the wall took away. [few1] So you want [few1b] few of them, [few2] and you want [few2b] a reason for each. [pause 0.8] [cmp] Put the three counts [ti3] side by side. [c23] On the flat network, it's [c23b] 23. [c5] With zones, and no doors at all, it's [c5b] 5, but nobody can work. [c6] With the doors that people need, it's [c6b] 6. So one door costs you [c7b] one more thing in reach. That's what you're deciding each time somebody asks for a new rule.

## Four ways to build a wall (ways)

```screen
# A __@ti1* VLAN__: the same wires, separate groups
buckets h=260
- @v1 ![laptops] Accounting
  - @v1b On __@v1c one VLAN__
- @v2 ![smartphone] Guests
  - @v2b On __@v2c another one__
text @m1 VLAN: __@m1b virtual local area network__
--- @m2
# A __@ti2* DMZ__ stands between two walls
svg h=440
<trail y="290" stops="g1 110, g2 450, g3 790, g4 1130, g5 1470" />
<g data-at="g1"><picture name="globe" x="110" y="250" width="180" height="180" /><text x="110" y="362" text-anchor="middle" class="sm">The internet</text></g>
<g data-at="g2"><picture name="firewall" x="450" y="250" width="200" height="180" /><text x="450" y="362" text-anchor="middle" class="sm ax">First wall</text></g>
<g data-at="g3"><picture name="store" x="790" y="250" width="190" height="190" /><text x="790" y="362" text-anchor="middle" class="sm" hl="g3b">The web store</text><text x="790" y="408" text-anchor="middle" class="sm ax">In the DMZ</text></g>
<g data-at="g4"><picture name="firewall" x="1130" y="250" width="200" height="180" /><text x="1130" y="362" text-anchor="middle" class="sm ax" hl="g4b">Another wall</text></g>
<g data-at="g5"><picture name="database" x="1470" y="250" width="180" height="180" /><text x="1470" y="362" text-anchor="middle" class="sm">The database</text><text x="1470" y="408" text-anchor="middle" class="sm ax">Inside</text></g>
text @g6 DMZ: demilitarized zone
--- @m3
# The other two: __@ti3 no door, or a door for each__
buckets h=250
- @m3a ![unplugged] __@m3b* Air gap__ ;; No connection at all
  - @m3c A power plant's __@m3d controls__
- @m4 ![badge-at-every-door] __@m4b* Microsegmentation__ ;; The smallest zones
  - @m4c A policy for __@m4d each workload__: // one machine, or one program doing one job
--- @mt
# Match the description __@ti4 to the wall__
table What you read | <What it is
- @p1 Payroll and guests use the same cables, in separate groups | @p1b __@p1c VLAN__
- @p2 A public web server stands apart from the inside network | @p2b __@p2c DMZ__
- @p3 The plant's controls are wired to nothing else | @p3b __@p3c Air gap__
- @p4 In the cloud, each virtual machine has its own rules | @p4b __@p4c Microsegmentation__
```

How do you build the walls? You'll see four names on the exam. [m1] The usual one inside an office is the [ti1] {VLAN|vee lan}, a [m1b] virtual local area network. It's the same wires and the same equipment, but the traffic's kept in separate groups. [v1] Accounting's on [v1b] [v1c] one, [v2] and the guests are on [v2b] [v2c] another. [m2] For a server that outsiders have to reach, like the web store, there's the [ti2] [g6] {DMZ|D M Z}. [g3] [g3b] It sits between [g1] [g2] the internet and the inside. If somebody breaks into the web server, [g5] the database is still [g4] behind [g4b] another wall. [m3] [m3a] An [m3b] air gap means that there's [ti3] no connection at all. [m3c] You'd use that for something like [m3d] the controls of a power plant. [m4] And [m4b] microsegmentation makes the zones as small as they can get. [m4c] Every [m4d] workload, which means one machine or one program doing one job, has a policy of its own. [pause 0.8] [mt] The exam describes the wall, and [ti4] you name it. [p1] Payroll and the guests use the same cables, in separate groups. [p1b] That's [p1c] a {VLAN|vee lan}. [p2] A public web server stands apart from the inside network. [p2b] That's [p2c] the {DMZ|D M Z}, which is short for demilitarized zone. [p3] The plant's controls are wired to nothing else. [p3b] That's [p3c] an air gap. [p4] And in the cloud, each virtual machine has rules of its own. [p4b] That's [p4c] microsegmentation.

## Inside the wall (trust)

```screen
# Should being inside be __@ti1=yellow enough__?
buckets h=260
- @q1 ![castle-layers] The old idea: a castle
  - @q1b Inside? __@q1c=yellow Then you are trusted__
- @q2 ![badge-at-every-door] __@q2a* Zero trust__
  - @q2b __@q2c Where you are__ does not count
--- @nine
# At 9:20, Nora's laptop __@ti2 asks for the orders__
[left 38]
image laptop 1:1 w=440
[right]
list
- (v@c1b) @c1 Who is it? ;; __@c1c Nora__, with a second factor
- (v@c2b) @c2 Is this part of the job? ;; __@c2c Yes__, she enters orders
- (x@c3b) @c3 Is the device healthy? ;; __@c3c=yellow No__, there is an alert on it
text @c4 The answer is __@c4b=yellow no__, and it really is Nora
--- @zt
# Zero trust comes down to __@ti3 three ideas__
[left 38]
image zero-trust-keycard 1:1 w=440
[right]
list numbers
- @z1 __@z1b* Verify explicitly__ ;; Check every request
- @z2 __@z2b* Least privilege__ ;; Only what the job needs
- @z3 __@z3b* Assume breach__ ;; Somebody may already be in
text @z4 It is a way to design, __@z4b=yellow not a product__
--- @pr
# What it looks like __@ti4 on a normal day__
table A request | <Checked? | <Answer
- @r1 Omar, at his desk, asks for payroll | __@r1b Yes__ | @r1c Yes
- @r2 Omar, at home, asks for payroll | __@r2b Yes__ | @r2c Yes
- @r3 Ines in IT asks to manage a server | __@r3b Yes__ | @r3c Yes, __@r3d* for one hour__
```

There's one more hole. The infected laptop is allowed through that door to the order system. [ti1] Should it be? [q1] The old idea was a castle with a moat. [q1b] Once you're inside, [q1c] everybody trusts you. [q2] The newer idea is called [q2a] zero trust. [q2b] Nobody gets in just because of [q2c] where they are. [nine] So at 9:20, Nora's laptop [ti2] asks for the order list. [c1] Who is it? [c1b] [c1c] It's Nora, and she used a second factor. [c2] Is it part of her job? [c2b] [c2c] It is. [c3] Is the device healthy? [c3b] [c3c] No. The security software on it has already sent an alert. [c4] So the answer's [c4b] no, even though it's really Nora. [zt] It comes down to [ti3] three ideas. [z1] [z1b] Verify explicitly, which means that every request gets checked. [z2] [z2b] Least privilege: give people only the access that the job needs. [z3] And [z3b] assume breach, so you build it as if somebody's already in. [z4] You can't buy zero trust in a box. It's [z4b] a way to design everything else. [pause 0.8] [pr] So what does it look like [ti4] on a normal day? [r1] Omar in finance asks for payroll from his desk. [r1b] The system checks him and his laptop, [r1c] and says yes. [r2] The next day, he asks from home. [r2b] It makes the very same checks, [r2c] and says yes again. His desk never earned him anything. [r3] Then Ines in {IT|I T} has to fix a server. [r3b] She's checked, too, [r3c] and she can manage that one server, [r3d] for one hour. After that, the access ends by itself.

## The diagram says five zones (test)

```screen
# What does each one __@ti1 really prove__?
[left 34]
image it-auditor-at-rack 1:1 w=420
[right]
table What you get | <What it shows
- @e1 The diagram | What they __@e1b meant to build__
- @e2 The firewall's rules | What they __@e2b set up__
- @e3 A test, while you watch | What __@e3b* really happens__
--- @try
# Try the doors __@ti2 that should be shut__
[left 34]
image test-the-lock 1:1 w=420
[right]
table From | <To | <Did it open?
- @t1 Sales | <The factory | @t1a __@t1b No__
- @t2 Sales | <Payroll | @t2a __@t2b No__
- @t3 Guest Wi-Fi | <Payroll | @t3a __@t3b No__
- @t4 Guest Wi-Fi | <The files | @t4a __@t4b=yellow* Yes__
--- @t5
# A door from March was __@ti3=yellow never closed__
[left 42]
image back-door-to-garden 1:1 w=480
[right]
list plain
- @t6 Opened for a consultant, ;; who was there for __@t6b a week__
- @t7 Now anybody in the lobby ;; is __@t7b=yellow one step from the files__
- @t8 The diagram ;; still __@t8b=yellow shows a wall__
```

So now you're the auditor. Kingfisher hands you a diagram with five neat zones on it. What does that [ti1] prove? [e1] It shows what they [e1b] meant to build. [e2] The rules on the firewall show what they [e2b] set up. [e3] And if you want to know what [e3b] really happens, have somebody try it, while you watch. [try] [ti2] [t1] From sales to the factory? [t1a] [t1b] No answer. That's what you want. [t2] Sales to payroll. [t2a] [t2b] Nothing. [t3] Then go and stand in the lobby, on the guest Wi-Fi. Payroll? [t3a] [t3b] No. [t4] The file server? [pause 1] [t4a] [t4b] It opens. [t5] Back in March, somebody [ti3] opened that door [t6] for a consultant who was there for [t6b] a week. [t7] So today, anybody in the lobby is [t7b] one step away from the files. [t8] The diagram still [t8b] shows a wall there.

## What to keep (recap)

```screen
# Ask __@ti1 how far you can get__ from here
[left 74]
recap
- @r1 :network: Flat network | __@r1b* Everywhere__
- @r2 :grid-2x2: Segments | Your zone, and __@r2b* the open doors__
- @r3 :brick-wall: VLAN, DMZ, air gap | __@r3b* Three walls__
- @r4 :boxes: Microsegmentation | One __@r4b* workload__ at a time
- @r5 :shield-check: Zero trust | Check __@r5b* every request__
- @r6 :door-open: Evidence | __@r6b* Try the doors__
[right]
image one-key-many-doors 1:1 w=360
```

So for any network, ask [ti1] how far you can get from here. [r1] If it's flat, [r1b] everywhere. [r2] With segments, you get your own zone, and [r2b] whatever doors are open. [r3] Know the [r3b] three walls, and what each one's for. [r4] Microsegmentation goes down to [r4b] a single workload. [r5] Zero trust checks [r5b] every request, wherever it comes from. [r6] And for evidence, [r6b] try the doors.

## Where to go next (outro)

[links] So the attachment still got opened. What changed is how far it went. [next] In the next video, we'll check the doors themselves. We'll read a firewall's rules one at a time, and find the ones that shouldn't be there.
