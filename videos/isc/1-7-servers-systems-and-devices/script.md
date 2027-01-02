---
number: 1.7
title: Servers, systems, // and devices
subtitle: What each piece does, and what goes wrong when nobody looks after it
bear: laptop
voice: Reece
spoken: shine
links: IT Infrastructure: the chapter, its practice questions, and a simulation
---

## A bicycle, bought on a phone (hook)

```screen
# __@ti1 IT infrastructure:__ __@ti0 the machines under the books__
svg h=480
<g data-at="n1" data-fx="fade"><picture name="network" x="190" y="250" width="250" height="240" /></g><text x="190" y="318" text-anchor="middle" font-weight="500" data-at="n1" hl="n1n">Network</text>
<g data-at="n2" data-fx="fade"><picture name="servers" x="590" y="250" width="250" height="240" /></g><text x="590" y="318" text-anchor="middle" font-weight="500" data-at="n2" hl="n2n">Servers</text>
<g data-at="n3" data-fx="fade"><picture name="conductor-of-the-computer" x="990" y="250" width="250" height="240" /></g><text x="990" y="318" text-anchor="middle" font-weight="500" data-at="n3" hl="n3n">Operating systems</text>
<g data-at="n4" data-fx="fade"><picture name="laptops" x="1390" y="250" width="250" height="240" /></g><text x="1390" y="318" text-anchor="middle" font-weight="500" data-at="n4" hl="n4n">Devices</text>
<text x="790" y="430" text-anchor="middle" class="ax" data-at="it">Information technology, or IT</text>
--- @two
# Two questions __@ti2 about each one__
[left 40]
image it-auditor-at-rack 1:1 w=520
[right]
list numbers
- @q1 What __@q1b does it do?__
- @q2 What __@q2b=yellow goes wrong__ when // nobody looks after it?
--- @kod
# Kodiak Corp. __@k0 sells bicycles online__
svg h=440
<g data-at="k1" data-fx="fade"><picture name="smartphone" x="240" y="230" width="230" height="220" /></g><text x="240" y="298" text-anchor="middle" font-weight="500" data-at="k1" hl="k1n">An order</text>
<g data-at="k2" data-fx="fade"><picture name="bike-website" x="790" y="230" width="230" height="220" /></g><text x="790" y="298" text-anchor="middle" font-weight="500" data-at="k2" hl="k2n">The website</text>
<g data-at="k3" data-fx="fade"><picture name="ledger" x="1340" y="230" width="230" height="220" /></g><text x="1340" y="298" text-anchor="middle" font-weight="500" data-at="k3" hl="k4b">The general ledger</text>
<road y="120" from="400" to="630" class="green" data-at="k2" /><road y="120" from="950" to="1180" class="green" data-at="k3" />
<text x="790" y="390" text-anchor="middle" class="ax" data-at="k4" hl="k5b">One second later, it is in the books</text>
```

Every number in a company's books got there [ti0] through some machines. The machines, and the software that runs them, are called [it] [ti1] {IT|I T} infrastructure. There are four kinds to know. [n1] [n1n] The network, [n2] [n2n] the servers, [n3] [n3n] the operating systems, [n4] [n4n] and the devices that people use. [two] And there are [ti2] two things to know about each one. [q1] What [q1b] does it do? [q2] And what [q2b] goes wrong when nobody looks after it? [pause 0.8] [kod] Kodiak Corp. [k0] sells bicycles on its website. [k1] Somebody on a bus [k1n] orders one, on a phone. [k2] The order goes to [k2n] the website, and [k3] [k4] [k5b] one second later, it's in [k4b] the general ledger. [title] In this video, we'll follow that order through [door] the network, and [servers] the servers behind it. We'll look at [os] the operating system under each of them, and at [cont] containers. And we'll finish with [devices] the laptops and [byod] phones that people carry around.

## Three machines at the door (door)

```screen
# Three machines __@ti1 meet the order first__
svg h=440
<g data-at="d0" data-fx="fade"><picture name="smartphone" x="150" y="220" width="180" height="170" /></g><text x="150" y="288" text-anchor="middle" font-weight="500" data-at="d0" hl="d0b">The order</text>
<g data-at="d1" data-fx="fade"><picture name="router" x="560" y="220" width="210" height="200" /></g><text x="560" y="288" text-anchor="middle" font-weight="500" data-at="d1" hl="d1n">Router</text><text x="560" y="344" text-anchor="middle" class="ax" data-at="d1b" hl="d1c">Between two networks</text>
<g data-at="d2" data-fx="fade"><picture name="firewall" x="980" y="220" width="210" height="200" /></g><text x="980" y="288" text-anchor="middle" font-weight="500" data-at="d2" hl="d2n">Firewall</text><text x="980" y="344" text-anchor="middle" class="ax" data-at="d2b" hl="d2c">Lets in, or blocks</text>
<g data-at="d3" data-fx="fade"><picture name="waiting-line" x="1400" y="220" width="210" height="200" /></g><text x="1400" y="288" text-anchor="middle" font-weight="500" data-at="d3" hl="d3n">Load balancer</text><text x="1400" y="344" text-anchor="middle" class="ax" data-at="d3b" hl="d3c">Shares out the work</text>
<road y="110" from="270" to="430" class="green" data-at="d1" /><road y="110" from="690" to="850" class="green" data-at="d2" /><road y="110" from="1110" to="1270" class="green" data-at="d3" />
--- @rules
# A firewall works from __@ti2 a list of rules__
[left 62]
table Firewall rule | Result
- @r1 Visitors to the website | __@r1b Let in__
- @r2 Email coming in | __@r2b Let in__
- @r3 Anything else | __@r3b=yellow Blocked__
text @r4 It stops trouble early: __@r4b a preventive control__
[right]
image firewall 1:1 w=440
--- @lb
# A load balancer __@ti3 shares out the visitors__
svg h=400
<g data-at="l1" data-fx="fade"><icon name="server" x="640" y="0" size="120" /></g>
<text x="640" y="214" text-anchor="middle" font-weight="500" data-at="l2">300</text>
<text x="640" y="324" text-anchor="middle" font-weight="500" data-at="l4!" hl="l4n">450</text>
<g data-at="l1" data-fx="fade"><icon name="server" x="1000" y="0" size="120" /></g>
<text x="1000" y="214" text-anchor="middle" font-weight="500" data-at="l2" hl="l2n">300</text>
<text x="1000" y="324" text-anchor="middle" font-weight="500" data-at="l4!">450</text>
<g data-at="l1" data-fx="fade"><icon name="server" x="1360" y="0" size="120" /></g>
<text x="1360" y="214" text-anchor="middle" font-weight="500" data-at="l2">300</text>
<text x="1360" y="324" text-anchor="middle" font-weight="500" data-at="l4!">0</text>
<g data-at="l3" data-fx="fade" data-hide="1"><circle cx="1430" cy="16" r="30" fill="var(--quiet)" /><path d="M1418.6 4.6L1441.4 27.4M1441.4 4.6L1418.6 27.4" stroke="#ffffff" stroke-width="6.0" stroke-linecap="round" /></g>
<text x="0" y="214" data-at="l2">All three work</text><text x="0" y="324" data-at="l3!" hl="l3n=yellow">One stops</text><text x="0" y="76" data-at="l1" hl="l1n">900 visitors a minute</text>
--- @office
# Inside the office, __@ti4 there are two more__
buckets h=250
- @o1 ![network] Switch ;; Joins the computers // __@o1b inside one network__
- @o2 ![laptops] Wireless access point ;; Lets devices on // __@o2b without a cable__
text @o3 A switch works __@o3b inside one__ network. A router goes __@o3c between two__
```

[d0] [d0b] The order comes in from the internet, and [ti1] three machines meet it first. [d1] The first one's [d1n] a router. [d1b] It passes traffic [d1c] from one network to another. Here, that's from the internet to Kodiak's own. [d2] Then there's [d2n] a firewall, [d2b] which decides [d2c] what may come in. [d3] And then [d3n] a load balancer, [d3b] which [d3c] shares out the work. [rules] The firewall's got [ti2] a list of rules. [r1] Visitors to the website [r1b] can come in. [r2] So can [r2b] email. [r3] And anything that isn't on the list [r3b] gets blocked. [r4] So it's a control, and it's [r4b] a preventive one, because it stops trouble before it starts. [lb] And the load balancer? [l1] Say the store gets [l1n] 900 visitors a minute. Kodiak has three web servers, all the same, and [ti3] each one gets [l2] [l2n] 300. [l3] And if [l3n] one of them stops, [l4] the other two take [l4n] 450 each, and the store stays open. [office] There are [ti4] two more in the office. [o1] A switch joins the computers [o1b] inside one network. [o2] And a wireless access point lets laptops and phones on [o2b] without a cable. [o3] So a switch works [o3b] inside one network, and a router goes [o3c] between two.

## The rule that nobody took out (open)

```screen
# One rule too many, __@ti1=yellow left in by mistake__
[left 62]
table Firewall rule | Result
- Visitors to the website | Let in
- Email coming in | Let in
- @x1 Anyone, to __@x1b=yellow* the payroll files__ | __@x1c=yellow* Let in__
- Anything else | Blocked
text @x2 The firewall does __@x2b what it was told__
[right]
image misconfigured-gate 1:1 w=440
--- @ask
# So an auditor __@ti2 reads the rules__
[left 40]
image magnifier 1:1 w=480
[right]
list numbers
- @a1 What is __@a1b on the list?__
- @a2 Who __@a2b asked for__ each rule?
- @a3 When did somebody // __@a3b last go through it?__
--- @wifi
# Wi-Fi __@ti3=yellow goes through walls__
[left 40]
image router 1:1 w=480
[right]
list ticks
- @w1 __@w1c Strong encryption:__ WPA3, or // __@w1b Wi-Fi Protected Access 3__
- @w2 People sign in __@w2b one by one__
- @w3 Visitors get __@w3b a network of their own__
```

So what goes wrong here? Mostly, it's the settings. In March, somebody at Kodiak was testing a new tool, and [x1] added a rule. It lets anyone on the internet get to [x1b] the payroll files. It was for [x1c] one afternoon, and [ti1] nobody took it out. [x2] The firewall isn't broken. It's doing [x2b] what it was told. [ask] So an auditor doesn't only ask whether there's a firewall. [ti2] You read the rules. [a1] What's [a1b] on the list? [a2] Who [a2b] asked for each one? [a3] And when did somebody [a3b] last go through it? [wifi] Wi-Fi has a problem of its own. [ti3] The signal goes through walls, so somebody outside can pick it up. [w1] So it needs [w1c] strong encryption, which scrambles everything that's sent. The one to look for is {WPA3|W P A three}, which is short for [w1b] Wi-Fi Protected Access 3. [w2] People sign in [w2b] one by one, instead of sharing a password. [w3] And visitors get [w3b] a network of their own.

## Five kinds of servers (servers)

```screen
# Three servers __@ti1 handle the order__
svg h=440
<g data-at="s1" data-fx="fade"><picture name="monitor" x="240" y="220" width="230" height="220" /></g><text x="240" y="288" text-anchor="middle" font-weight="500" data-at="s1" hl="s1n">Web server</text><text x="240" y="344" text-anchor="middle" class="ax" data-at="s1b" hl="s1c">Shows the store's pages</text>
<g data-at="s2" data-fx="fade"><picture name="calculator-tape" x="790" y="220" width="230" height="220" /></g><text x="790" y="288" text-anchor="middle" font-weight="500" data-at="s2" hl="s2n">Application server</text><text x="790" y="344" text-anchor="middle" class="ax" data-at="s2b" hl="s2c">Runs the business program</text>
<g data-at="s3" data-fx="fade"><picture name="database" x="1340" y="220" width="230" height="220" /></g><text x="1340" y="288" text-anchor="middle" font-weight="500" data-at="s3" hl="s3n">Database server</text><text x="1340" y="344" text-anchor="middle" class="ax" data-at="s3b" hl="s3c">Keeps the ledger's data</text>
<road y="110" from="400" to="630" class="green" data-at="s2" /><road y="110" from="950" to="1180" class="green" data-at="s3" />
--- @more
# Two more, __@ti2 for the staff__
buckets h=250
- @f1 ![filing-cabinet] File server ;; Keeps __@f1b reports and workpapers__
- @f2 ![mailbox] Mail server ;; Handles __@f2b the email__
--- @talk
# Who should __@ti3 each one talk to?__
svg h=560
<rect x="0" y="0" width="420" height="440" rx="14" fill="var(--track)" data-at="z1" data-fx="fade" /><text x="210.0" y="56" text-anchor="middle" font-weight="500" data-at="z1" hl="z1n">The internet</text>
<rect x="500" y="0" width="420" height="440" rx="14" fill="var(--tint)" data-at="z5" data-fx="fade" /><text x="710.0" y="56" text-anchor="middle" font-weight="500" data-at="z5" hl="z5n">DMZ</text>
<rect x="1000" y="0" width="580" height="440" rx="14" fill="var(--track)" data-at="z3" data-fx="fade" /><text x="1290.0" y="56" text-anchor="middle" font-weight="500" data-at="z3" hl="z3n">Inside</text>
<g data-at="z1" data-fx="fade"><picture name="smartphone" x="210" y="290" width="180" height="180" /></g><text x="210" y="370" text-anchor="middle" class="ax" data-at="z1" hl="z1b">Anybody</text>
<g data-at="z2" data-fx="fade"><picture name="monitor" x="710" y="290" width="180" height="180" /></g><text x="710" y="370" text-anchor="middle" data-at="z2" hl="z2n">Web server</text><text x="710" y="418" text-anchor="middle" class="ax" data-at="z5" hl="z5b">Demilitarized zone</text>
<g data-at="z4" data-fx="fade"><picture name="calculator-tape" x="1140" y="290" width="170" height="170" /></g><text x="1140" y="370" text-anchor="middle" data-at="z4" hl="z4n">Application</text>
<g data-at="z3" data-fx="fade"><picture name="database" x="1430" y="290" width="170" height="170" /></g><text x="1430" y="370" text-anchor="middle" data-at="z3" hl="z3b">Database</text>
<g data-at="z6" data-fx="fade" data-hide="1"><rect x="446" y="100" width="28" height="240" rx="4" fill="var(--green)" /><rect x="946" y="100" width="28" height="240" rx="4" fill="var(--green)" /><text x="460" y="510" text-anchor="middle" hl="z6a*">Firewall</text><text x="960" y="510" text-anchor="middle" hl="z6b*">Firewall</text></g>
```

Now the order's inside, and [ti1] three servers handle it. A server is a computer that does work for other computers. [s1] [s1n] The web server [s1b] [s1c] shows the store's pages, and takes the order. [s2] It passes it to [s2n] the application server, [s2b] which [s2c] runs the business program. That one works out the price, and writes the entry. [s3] And the entry goes to [s3n] the database server, [s3b] which [s3c] keeps the ledger's data. [more] There are two more to know, and [ti2] they're for the staff. [f1] A file server keeps documents, like [f1b] reports and workpapers. [f2] And a mail server handles [f2b] the email. [talk] These shouldn't all [ti3] talk to the same people. [z1] [z1n] [z1b] Anybody in the world [z2] can talk to [z2n] the web server. That's what it's for. [z3] But nobody [z3n] outside should ever get to [z3b] the database. [z4] Only [z4n] the application needs it. [z5] So the web server sits in a zone of its own, called [z5n] a {DMZ|D M Z}. That's short for [z5b] demilitarized zone. [z6] There's a firewall [z6a] in front of it, and [z6b] another one behind it. So if somebody breaks into the store, they still haven't got to the ledger.

## The system under every program (os)

```screen
# Under every program, __@ti1 there is an operating system__
svg h=460
<rect x="240" y="0" width="1100" height="120" rx="10" fill="var(--tint)" data-at="u1" data-fx="fade" /><text x="790" y="74" text-anchor="middle" font-weight="500" data-at="u1" hl="u1b">Programs</text>
<rect x="240" y="136" width="1100" height="120" rx="10" fill="var(--building)" data-at="u2" data-fx="fade" /><text x="790" y="210" text-anchor="middle" font-weight="500" data-at="u2" hl="u2n*">Operating system</text>
<rect x="240" y="272" width="1100" height="120" rx="10" fill="var(--ahead)" data-at="u3" data-fx="fade" /><text x="790" y="346" text-anchor="middle" font-weight="500" data-at="u3" hl="u3n">The computer</text>
<text x="790" y="450" text-anchor="middle" class="ax" data-at="u4" hl="u4b">Windows, macOS, Linux. On phones, iOS and Android</text>
--- @jobs
# An auditor cares about __@ti2 three of its jobs__
buckets h=250
- @j1 ![id-badge] Who is __@j1b signing in?__
- @j2 ![badge-at-every-door] Which files __@j2b can they open?__
- @j3 ![logbook] What __@j3b did they do?__ ;; The log
--- @new
# A new server, __@ti3=yellow as it came__
[left 58]
doc New file server ;; Kodiak Corp.
- @g1 Guest account | __@g1b=yellow* Anybody can use it__
- @g2 Printing service | __@g2b=yellow* On, and nobody needs it__
- @g3 Patches | __@g3b=yellow* Four months behind__
- @g4 Log | __@g4b=yellow* Off__
[right]
image one-key-many-doors 1:1 w=500
--- @hard
# The fix is __@ti4* hardening__
[left 70]
table Setting | As it came | After hardening
- @h1 Guest account | On | __@h1b* Taken out__
- @h2 Printing service | On | __@h2b* Off__
- @h3 Patches | Old | __@h3b* Up to date__
- @h4 Log | Off | __@h4b* On__
text @h5 And change __@h5b any password__ that it came with
[right]
image boarded-extra-doors 1:1 w=400
--- @cis
# Somebody has __@ti5 already written the list__
[left 40]
image checklist 1:1 w=480
[right]
big @ci __@ci1* CIS Benchmarks__
text @ci2 From the __@ci2b Center for Internet Security__
text @ci3 Compare the server with it, // and ask about __@ci3b each difference__
```

[u1] Every one of these servers runs [u1b] programs. [u2] And under the programs, [ti1] there's [u2n] an operating system. It's the software that runs [u3] [u3n] the computer itself. [u4] Windows, {macOS|Mac O S}, and Linux run most laptops and servers, and {iOS|i O S} and Android [u4b] run most phones. [jobs] An auditor cares about [ti2] three of its jobs. [j1] It checks who's [j1b] signing in. [j2] It decides which files [j2b] they can open. [j3] And it keeps a log of [j3b] what they did. [pause 0.8] [new] But a new server usually comes set up [ti3] to be easy, not to be safe. Here's one that Kodiak just bought. [g1] It's got a guest account, and [g1b] anybody can use it. [g2] It's got a printing service [g2b] that nobody needs. [g3] A patch is a fix for a known weakness, and this server is [g3b] four months behind. [g4] And its log [g4b] is off. Every one of those is a way in, or a way for nobody to notice. [hard] So before it goes to work, somebody goes down a list. [h1] The guest account gets [h1b] taken out. [h2] The printing service goes [h2b] off. [h3] The patches [h3b] go in. [h4] The log [h4b] goes on. [h5] And [h5b] any password that it came with gets changed. That's called [ti4] hardening. [cis] And somebody has [ti5] already written the list. [ci] [ci1] The {CIS|C I S} Benchmarks [ci2] come from [ci2b] the Center for Internet Security, and there's one for most common systems. [ci3] An auditor compares the server with that, and asks about [ci3b] each difference.

## One computer, many programs (cont)

```screen
# One computer __@ti1 can do the work of many__
svg h=610
<text x="340" y="44" text-anchor="middle" font-weight="500" data-at="v1" hl="v1n">Virtual machines</text>
<rect x="0" y="520" width="680" height="76" rx="10" fill="var(--ahead)" data-at="v0" data-fx="fade" /><text x="340" y="570" text-anchor="middle" data-at="v0" hl="v0n">One real computer</text>
<rect x="0" y="430" width="680" height="76" rx="10" fill="var(--tint)" data-at="v2" data-fx="fade" /><text x="340" y="480" text-anchor="middle" data-at="v2" hl="v2n">Hypervisor</text>
<rect x="0" y="80" width="216" height="336" rx="10" fill="var(--track)" data-at="v3" data-fx="fade" /><rect x="14" y="306" width="188" height="96" rx="10" fill="var(--building)" data-at="v4" data-fx="fade" /><text x="108" y="366" text-anchor="middle" data-at="v4">System</text><rect x="14" y="96" width="188" height="196" rx="10" fill="var(--tint)" data-at="v3" data-fx="fade" /><text x="108" y="206" text-anchor="middle" data-at="v3" hl="v3n">Program</text>
<rect x="232" y="80" width="216" height="336" rx="10" fill="var(--track)" data-at="v3" data-fx="fade" /><rect x="246" y="306" width="188" height="96" rx="10" fill="var(--building)" data-at="v4" data-fx="fade" /><text x="340" y="366" text-anchor="middle" data-at="v4" hl="v4n">System</text><rect x="246" y="96" width="188" height="196" rx="10" fill="var(--tint)" data-at="v3" data-fx="fade" /><text x="340" y="206" text-anchor="middle" data-at="v3">Program</text>
<rect x="464" y="80" width="216" height="336" rx="10" fill="var(--track)" data-at="v3" data-fx="fade" /><rect x="478" y="306" width="188" height="96" rx="10" fill="var(--building)" data-at="v4" data-fx="fade" /><text x="572" y="366" text-anchor="middle" data-at="v4">System</text><rect x="478" y="96" width="188" height="196" rx="10" fill="var(--tint)" data-at="v3" data-fx="fade" /><text x="572" y="206" text-anchor="middle" data-at="v3">Program</text>
<text x="1240" y="44" text-anchor="middle" font-weight="500" data-at="c1" hl="c1n">Containers</text>
<rect x="900" y="520" width="680" height="76" rx="10" fill="var(--ahead)" data-at="c2" data-fx="fade" /><text x="1240" y="570" text-anchor="middle" data-at="c2">One real computer</text>
<rect x="900" y="430" width="680" height="76" rx="10" fill="var(--building)" data-at="c2" data-fx="fade" /><text x="1240" y="480" text-anchor="middle" data-at="c2" hl="c2n">One operating system</text>
<rect x="900" y="220" width="216" height="196" rx="10" fill="var(--tint)" data-at="c1b" data-fx="fade" /><text x="1008" y="306" text-anchor="middle" data-at="c1b" hl="c1bn">Program</text><text x="1008" y="362" text-anchor="middle" class="ax" data-at="c1c" hl="c1cn">Its pieces</text>
<rect x="1132" y="220" width="216" height="196" rx="10" fill="var(--tint)" data-at="c1b" data-fx="fade" /><text x="1240" y="306" text-anchor="middle" data-at="c1b">Program</text><text x="1240" y="362" text-anchor="middle" class="ax" data-at="c1c">Its pieces</text>
<rect x="1364" y="220" width="216" height="196" rx="10" fill="var(--tint)" data-at="c1b" data-fx="fade" /><text x="1472" y="306" text-anchor="middle" data-at="c1b">Program</text><text x="1472" y="362" text-anchor="middle" class="ax" data-at="c1c">Its pieces</text>
--- @like
# Your own pipes, __@ti2 or shared ones__
buckets h=270
- @e1 ![house] Virtual machine ;; A house has __@e1b its own pipes__ // and __@e1c its own repairs__
- @e2 ![apartments] Container ;; Apartments __@e2b=yellow share the pipes__
text @e3 One weakness in __@e3a the kernel__ __@e3b=yellow can reach every container__
--- @img
# You don't fix a container. __@ti3 You replace it__
svg h=440
<g data-at="i1" data-fx="fade"><picture name="recipe-yield" x="160" y="220" width="220" height="210" /></g><text x="160" y="288" text-anchor="middle" font-weight="500" data-at="i1" hl="i1n">Fix the image</text><text x="160" y="344" text-anchor="middle" class="ax" data-at="i1b" hl="i1c">It is the recipe</text>
<g data-at="i2" data-fx="fade"><picture name="magnifier" x="580" y="220" width="220" height="210" /></g><text x="580" y="288" text-anchor="middle" font-weight="500" data-at="i2" hl="i2n">Scan it</text><text x="580" y="344" text-anchor="middle" class="ax" data-at="i2b" hl="i2c">For known weaknesses</text>
<g data-at="i3" data-fx="fade"><picture name="box" x="1000" y="220" width="220" height="210" /></g><text x="1000" y="288" text-anchor="middle" font-weight="500" data-at="i3" hl="i3n">Make new ones</text><text x="1000" y="344" text-anchor="middle" class="ax" data-at="i3b" hl="i3c">From that image</text>
<g data-at="i4" data-fx="fade"><picture name="garbage-truck" x="1420" y="220" width="220" height="210" /></g><text x="1420" y="288" text-anchor="middle" font-weight="500" data-at="i4" hl="i4n">Drop the old ones</text>
<road y="110" from="300" to="440" class="green" data-at="i2" /><road y="110" from="720" to="860" class="green" data-at="i3" /><road y="110" from="1140" to="1280" class="green" data-at="i4" />
--- @look
# So that is __@ti4 where an auditor looks__
[left 40]
image it-auditor-at-rack 1:1 w=520
[right]
list numbers
- @m1 Where did the image __@m1b come from?__
- @m2 Who __@m2b scanned it?__
- @m3 How old are __@m3b the ones running now?__
```

[v0] One real computer [ti1] [v0n] can do the work of many, in two ways. [v1] The first is [v1n] virtual machines. [v2] A program called [v2n] a hypervisor splits the computer up. [v3] Each piece [v3n] runs a program, and [v4] it's got [v4n] an operating system of its own. [c1] The second way is [c1n] containers. [c1b] A container holds [c1bn] one program, and [c1c] [c1cn] just the pieces that it needs. There's no operating system in it. [c2] All the containers on a computer [c2n] share one. So they're small, and they start in seconds. [like] Think of [e1] a house. It's got [ti2] [e1b] its own pipes, and [e1c] its own repairs. So every virtual machine needs its own patches, and so does the hypervisor. [e2] In an apartment building, everybody's got their own door, but they [e2b] share the pipes. So that's the risk. [e3] What they share is the core of the operating system, called [e3a] the kernel. One weakness in it [e3b] can reach every container. [pause 0.8] [img] But you don't usually patch a container while it's running. [ti3] You replace it. Every container is made from [i1] an image, and [i1b] that's like [i1c] a recipe. So you [i1n] fix the recipe. [i2] You [i2n] scan it [i2b] [i2c] for known weaknesses. [i3] You [i3n] make new containers [i3b] [i3c] from it. [i4] And you [i4n] drop the old ones. [look] So [ti4] that's where an auditor looks. [m1] Where did the image [m1b] come from? [m2] Who [m2b] scanned it? [m3] And how old are [m3b] the ones that are running now?

## Four bad days for a laptop (devices)

```screen
# A laptop is __@ti1=yellow a way in, and a way out__
buckets h=270
- @y1 ![phishing] The way in ;; Somebody opens __@y1b=yellow a bad email__
- @y2 ![laptop-thief] The way out ;; Somebody walks off // with __@y2b=yellow the customer list__
text @y0 They are __@y0b end-user devices__, or endpoints
--- @days
# Each control is for __@ti2 a different bad day__
buckets h=250
- @p1 ![hot-coffee] Gone for coffee ;; __@p1b* Automatic screen lock__
- @p2 ![phishing] A bad email ;; __@p2b* Endpoint detection // and response (EDR)__
- @p3 ![smartphone] Lost, and still on ;; __@p3b* Mobile device // management (MDM)__
--- @off
# Stolen, __@ti3=yellow and turned off__
[left 40]
image hard-drive 1:1 w=480
[right]
list plain
- @t1 The lock, the detection, and the wipe // __@t1b=yellow don't help now__
- @t2 The thief __@t2b=yellow takes out the drive__
- @t3 And reads it __@t3b=yellow in another computer__
--- @enc
# Encrypt __@ti4* the whole drive__
[left 40]
image stolen-but-scrambled 1:1 w=500
[right]
list plain
- @n5 Without the key, it is // __@n5b only scrambled data__
- @n6 It works __@n6b with the device off__
- @n7 It works __@n7b with no internet__
```

Now the things that people carry, like laptops and phones. They're called [y0] [y0b] end-user devices, or endpoints. And each one is [ti1] a way in, and a way out. [y1] In, when somebody opens [y1b] a bad email. [y2] And out, when somebody walks off with the laptop, and [y2b] the customer list is on it. [days] And each control is for [ti2] a different bad day. [p1] Maya goes to get coffee, and leaves the laptop open. [p1b] The screen locks itself. [p2] Maya opens a bad email. Software called [p2b] endpoint detection and response, or {EDR|E D R}, notices that the laptop's doing something strange, and can cut it off. [p3] Maya loses a phone, and it's still on. With [p3b] mobile device management, or {MDM|M D M}, Kodiak can wipe it from the office. [off] Now the worst day. Somebody steals the laptop, and [ti3] it's turned off. [t1] So [t1b] none of those three helps. [t2] The thief doesn't need a password. They can [t2b] take out the drive, and [t3] read it [t3b] in another computer. [enc] Unless [ti4] the whole drive is encrypted. [n5] Then, without the key, all they've got is [n5b] scrambled data. [n6] That's the one that works [n6b] when the device is off, [n7] and [n7b] when it never goes online again.

## When the phone isn't the company's (byod)

```screen
# Maya's own phone, __@ti1 with work on it__
[left 40]
svg h=620 w=500
<rect x="40" y="0" width="420" height="620" rx="44" fill="var(--quiet)" /><rect x="58" y="18" width="384" height="584" rx="28" fill="#ffffff" />
<g data-at="b3" data-fx="fade"><icon name="image" x="158" y="150" size="80" /></g><text x="158" y="272" text-anchor="middle" class="sm" data-at="b3" hl="b3n">Photos</text><g data-at="b3" data-fx="fade"><icon name="message-circle" x="342" y="150" size="80" /></g><text x="342" y="272" text-anchor="middle" class="sm" data-at="b3" hl="b3m">Messages</text><g data-at="b4" data-fx="fade"><icon name="mail" x="158" y="350" size="80" /></g><text x="158" y="472" text-anchor="middle" class="sm" data-at="b4" hl="b4n">Work email</text><g data-at="b4" data-fx="fade"><icon name="users" x="342" y="350" size="80" /></g><text x="342" y="472" text-anchor="middle" class="sm" data-at="b4" hl="b4m">Customers</text>
[right]
big @b1 __@b1b* Bring your own device__
text @b2 BYOD, for short
text @b5 The company __@b5b doesn't own__ it
--- @check
# Before any work email, __@ti2 three checks__
[left 40]
image smartphone 1:1 w=480
[right]
list ticks
- @h6 It has __@h6b a passcode__
- @h7 It is __@h7b encrypted__
- @h8 Its operating system is __@h8b recent enough__
--- @split
# Then the phone __@ti3 gets two sides__
[left 40]
svg h=620 w=500
<rect x="40" y="0" width="420" height="620" rx="44" fill="var(--quiet)" /><rect x="58" y="18" width="384" height="584" rx="28" fill="#ffffff" />
<text x="250" y="84" text-anchor="middle" font-weight="500" hl="w1h">Hers</text>
<g><icon name="image" x="158" y="116" size="80" /></g><text x="158" y="238" text-anchor="middle" class="sm">Photos</text><g><icon name="message-circle" x="342" y="116" size="80" /></g><text x="342" y="238" text-anchor="middle" class="sm">Messages</text>
<rect x="58" y="306" width="384" height="296" rx="28" fill="var(--tint)" data-at="w1" data-fx="fade" data-hide="1" />
<text x="250" y="372" text-anchor="middle" font-weight="500" data-at="w1!" hl="w1k*">Work</text><g data-at="w1" data-fx="fade"><icon name="mail" x="158" y="404" size="80" /></g><text x="158" y="526" text-anchor="middle" class="sm" data-at="w1">Email</text><g data-at="w1" data-fx="fade"><icon name="users" x="342" y="404" size="80" /></g><text x="342" y="526" text-anchor="middle" class="sm" data-at="w1">Customers</text>
[right]
big @w4 __@w4b* A work container__
list plain
- @w5 Work files open __@w5b only in approved apps__
- @w6 They __@w6b can't be copied__ to her side
--- @wipe
# The day that Maya leaves, __@ti4 one side goes__
[left 40]
svg h=620 w=500
<rect x="40" y="0" width="420" height="620" rx="44" fill="var(--quiet)" /><rect x="58" y="18" width="384" height="584" rx="28" fill="#ffffff" />
<text x="250" y="84" text-anchor="middle" font-weight="500" hl="x2h*">Hers</text>
<g><icon name="image" x="158" y="116" size="80" /></g><text x="158" y="238" text-anchor="middle" class="sm">Photos</text><g><icon name="message-circle" x="342" y="116" size="80" /></g><text x="342" y="238" text-anchor="middle" class="sm">Messages</text>

<rect x="58" y="306" width="384" height="296" rx="28" fill="var(--track)" /><text x="250" y="372" text-anchor="middle" font-weight="500">Work</text><g><icon name="mail" x="158" y="404" size="80" class=gray /></g><text x="158" y="526" text-anchor="middle" class="sm" style="fill:var(--quiet)">Email</text><g><icon name="users" x="342" y="404" size="80" class=gray /></g><text x="342" y="526" text-anchor="middle" class="sm" style="fill:var(--quiet)">Customers</text>
<g data-at="x1" data-fx="fade" data-hide="1"><circle cx="158" cy="444" r="46" fill="var(--quiet)" /><path d="M140.5 426.5L175.5 461.5M175.5 426.5L140.5 461.5" stroke="#ffffff" stroke-width="9.2" stroke-linecap="round" /><circle cx="342" cy="444" r="46" fill="var(--quiet)" /><path d="M324.5 426.5L359.5 461.5M359.5 426.5L324.5 461.5" stroke="#ffffff" stroke-width="9.2" stroke-linecap="round" /></g>
[right]
big @x3 __@x3b* Selective wipe__
list plain
- @x4 The work side __@x4b is erased__
- @x5 The photos __@x5b stay__
--- @pol
# And it is all __@ti5 written down__
[left 40]
image authorization-signed 1:1 w=500
[right]
big @o4 __@o4b* Acceptable use policy__
list plain
- @o5 What the company __@o5b can see__
- @o6 What it __@o6b can erase__
- @o7 Agreed to __@o7b before the first email__
```

[b1] And what if the phone isn't Kodiak's? Maya reads her work email on [ti1] her own phone. That's called [b1b] bring your own device, [b2] or {BYOD|B Y O D}. [b3] It's got her [b3n] photos on it, and [b3m] her messages. [b4] But it's got [b4n] work email on it too, and [b4m] Kodiak's customers. [b5] And Kodiak [b5b] doesn't own the phone, so it can't just lock it or wipe it. [check] So before she gets any email, she signs the phone up for mobile device management. It makes [ti2] three checks. [h6] Has it got [h6b] a passcode? [h7] Is it [h7b] encrypted? [h8] And is its operating system [h8b] recent enough? [split] Then it gives the phone [ti3] two sides. [w1h] One side's hers. [w1] And [w1k] the other one's for work. [w4] That's called [w4b] a work container. [w5] Kodiak's files open [w5b] only in apps that it approved, and [w6] they [w6b] can't be copied over to her side. [wipe] So when Maya leaves the company, [x1] Kodiak erases [ti4] the work side, and nothing else. [x3] That's [x3b] a selective wipe. [x4] The work email [x4b] is gone, and [x2h] [x5] her photos [x5b] are still there. [pol] And all of it [ti5] is written down, [o4] in [o4b] an acceptable use policy. [o5] It says what the company [o5b] can see on her phone, and [o6] what it [o6b] can erase. [o7] And she agrees to it [o7b] before she gets the first email.

## What each piece does (recap)

```screen
# What it does, __@rt and what to check__
recap
- @r1 :network: __@r1b Network__ | Carries everything. __@r1c* Read the firewall's rules__
- @r2 :server: __@r2b Servers__ | Do the work. __@r2c* Keep the public one away from the ledger__
- @r3 :cpu: __@r3b Operating systems__ | Run the computer. __@r3c* Harden them__
- @r4 :box: __@r4b Containers__ | Share one system. __@r4c* Replace them, don't fix them__
- @r5 :laptop: __@r5b Devices__ | The way in, and the way out. __@r5c* Encrypt the drive__
```

So here's [rt] what to remember about each piece. [r1] [r1b] The network carries everything. So [r1c] read the firewall's rules. [r2] [r2b] Servers do the work. [r2c] So keep the public one away from the ledger. [r3] There's [r3b] an operating system under each one. [r3c] So harden it. [r4] [r4b] Containers share one operating system. [r4c] So replace them, don't fix them. [r5] And [r5b] devices are the way in, and the way out. [r5c] So encrypt the whole drive, and keep work on its own side of the phone.

## Where to go next (outro)

[links] None of these machines knows what a right answer looks like. They'll carry a wrong number just as fast as a right one. [next] In the next video, an auditor tests the controls that are supposed to catch it.
