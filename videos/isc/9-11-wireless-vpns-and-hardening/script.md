---
number: 9.11
title: Wireless networks, VPNs, // and hardened machines
subtitle: Three ways in that the front door doesn't cover
bear: laptop
voice: Brendon
spoken: shine
links: Security Mitigation: the chapter, its practice questions, and simulations
---

## A chair in the waiting room (hook)

```screen
# A network has __@ti1 more ways in__ than the front door
buckets h=230
- @w1 ![router] __@w1+0.3 The wireless network__
- @w2 ![tunnel-through-crowd] __@w2+0.3 The connection from home__
- @w3 ![servers] __@w3+0.3 The machines themselves__
--- @sit
# You sit down, and __@ti2 you sign in to the Wi-Fi__
[left 38]
image who-got-my-file 1:1 w=450
[right]
list plain
- @s1 The password is __@s1b on a card__ on the front desk
- @s1c So now you are __@s1d on the clinic's network__
--- @xr
# What else is __@s2=yellow on the same network__?
[left 38]
image servers 1:1 w=440
[right]
list plain
- @s2b The server with __@s2c every patient's X-rays__
- @s3 It still takes __@s3b=yellow the factory password__
big @s4 You didn't __@s4b break anything__
```

A company's network has [ti1] more ways in than the front door. [w1] There's the wireless network, [w2] there's the connection from home, and [w3] there are the machines themselves. So let's try one of them, sitting down. [sit] You're in a dentist's waiting room, [ti2] and you'd like to check your email. [s1] The Wi-Fi password's [s1b] on a little card on the front desk, so you sign in, [s1c] and [s1d] you're on. [xr] But there's something else [s2] on the same network. It's [s2b] the server with [s2c] every patient's X-rays. [s3] It asks for a password, and it still takes [s3b] the one that it came with, from the factory. [s4] You didn't [s4b] break anything. You just sat down. Luckily for Panda Dental, you're the one that they hired to look. [title] So we'll close all three. First, [air] the Wi-Fi. Then [vpn] the connection from home, which is called a VPN. And then we'll make [hard] the machines harder to get into. That's called hardening.

## Wi-Fi goes through the wall (air)

```screen
# A wireless signal __@ti1 doesn't stop at the wall__
[left 38]
image router 1:1 w=450
[right]
list plain
- @a1 A cable __@a1b ends at the wall__
- @a2 A signal reaches __@a2b=yellow the parking lot__
big @a3 So it has to be __@a3b* encrypted__
text @a4 Scrambled, so it is no use __@a4b without the key__
--- @enc
# Which kind of __@ti2 encryption__ does the Wi-Fi use?
table Name | <Where it stands
- @e1 WEP | <@e1a __@e1b=yellow Broken__
- @e2 WPA2 | <@e2a __@e2b Still common__
- @e3 WPA3 | <@e3a __@e3b* The newest, and the strongest__
--- @pw
# But everybody has __@ti3 the same key__
list plain
- @p1 ((@p1b 18)) people, and one password
- @p2 It hasn't changed __@p2b=yellow in three years__
- @p3 Since then, ((@p3b=black 6)) people have left
text @p5 How many can still get on, __@p5b from the parking lot__?
big @p6 __@p6b* All six__
```

[a1] A cable [a1b] ends at the wall. [a2] A wireless signal [ti1] doesn't. It goes on through, and out to [a2b] the parking lot, and anybody out there can listen. [a3] So it has to be [a3b] encrypted. [a4] That means it's scrambled, and it's no use to you [a4b] without the key. [enc] On Wi-Fi, [ti2] there are three names to know. [e1] The oldest is {WEP|wep}, [e1a] and it's [e1b] broken. Somebody can get past it in minutes. [e2] Then came {WPA2|W P A two}, [e2a] and [e2b] you'll still see it everywhere. [e3] And {WPA3|W P A three} is [e3a] [e3b] the newest one, and the strongest, so that's the one you hope to find. [pw] But look at how the clinic uses it. [p1] There are [p1b] 18 people, and [ti3] they all share one password. [p2] And it hasn't changed [p2b] in three years. [p3] In that time, [p3b] six people have left. [p5] So how many of them can still get on, [p5b] from the parking lot? [pause 1.5] [p6] [p6b] All six. The lock's fine. It's just that everybody's got the key.

## Everybody signs in as themselves (own)

```screen
# __@ti1 802.1X__: each person has a sign-in of their own
svg h=430
<g data-at="f1" data-fx="fade"><picture name="laptop" x="210" y="270" width="260" height="260" /><text x="210" y="350" text-anchor="middle" font-weight="500">The laptop</text><text x="210" y="402" text-anchor="middle" class="sm ax" hl="f1b">Says who it is</text></g>
<road y="160" from="370" to="620" data-at="f2" />
<g data-at="f2" data-fx="fade"><picture name="router" x="790" y="270" width="260" height="260" /><text x="790" y="350" text-anchor="middle" font-weight="500">The access point</text><text x="790" y="402" text-anchor="middle" class="sm ax" hl="f2b">Passes it on</text></g>
<road y="160" from="960" to="1200" data-at="f3" />
<g data-at="f3" data-fx="fade"><picture name="servers" x="1370" y="270" width="260" height="260" /><text x="1370" y="350" text-anchor="middle" font-weight="500">A server</text><text x="1370" y="402" text-anchor="middle" class="sm ax" hl="f3b*">Says yes or no</text></g>
text @o3 Somebody leaves? __@o3b Take one name off the list__
--- @gu
# And the patients get __@ti2 a guest network__
svg h=430
<g><picture name="joan" x="190" y="180" width="190" height="190" /><text x="330" y="106" font-weight="500">Staff Wi-Fi</text></g>
<road y="92" from="590" to="1100" class="green" data-at="g1" />
<g data-at="g1" data-fx="fade"><picture name="servers" x="1240" y="180" width="190" height="190" /><text x="1370" y="106">X-rays</text></g>
<g data-at="g0" data-fx="fade"><picture name="who-got-my-file" x="190" y="400" width="190" height="190" /></g>
<g data-at="g2" data-fx="fade"><text x="330" y="336" font-weight="500" hl="g2+0.3">Guest Wi-Fi</text></g>
<road y="322" from="590" to="1100" data-at="g3" />
<g data-at="g3" data-fx="fade"><picture name="globe" x="1240" y="400" width="190" height="190" /><text x="1370" y="336" hl="g3b*">Internet</text></g>
```

So give each person a sign-in of their own. The standard for that is called [ti1] {802.1X|eight oh two dot one X}. [f1] When a laptop wants to join, [f1b] it has to say who it is. [f2] The Wi-Fi box, which is called an access point, doesn't decide. It [f2b] passes that on [f3] to a server, and the server [f3b] says yes or no. [o3] Now when somebody leaves, you [o3b] take one name off the list, and nobody else has to change a thing. [gu] And what about the patients? [g1] The staff need the X-rays. [g0] The patients only want the internet. [g2] So give them [ti2] a guest network, all to themselves. [g3] It goes out to [g3b] the internet, and nowhere else. If you sit in the waiting room now, you can read your email, and the X-rays aren't there.

## A curtain is not a lock (hide)

```screen
# __@ti1 Two cheap ideas__ that don't help much
[left 36]
image privacy-curtain 1:1 w=430
[right]
big @h1 Hide __@h1b the network's name__
text @h2 Laptops __@h2b=yellow say it out loud__ when they look for it
big @m1 Only let in __@m1b devices on a list__
text @m2 An address can be __@m2b=yellow seen, and copied__
--- @cur
# What are these two __@ti2 called__?
table Idea | <On the exam | <What it is
- @x1 Hide the name | <@x1a __@x1b Hidden SSID__ | <@x1c A curtain
- @x2 List the devices | <@x2a __@x2b MAC address filtering__ | <@x2c A curtain
text @x3 Fine to have, __@x3b* behind a real lock__
--- @rog
# Who plugged in __@ti3 that box__?
[left 38]
image router 1:1 w=440
[right]
big @r1 __@r1b A rogue access point__
list plain
- @r2 Nobody approved it, and __@r2b=yellow nobody locked it__
- @r3 Walk around, and __@r3b list every network__
- @r4 Make the wall sockets __@r4b* ask for a sign-in__
```

The clinic has [ti1] two cheaper ideas. [h1] One is to hide [h1b] the network's name, so your phone doesn't show it. [h2] But the staff's own laptops [h2b] say that name out loud, every time they look for it. [m1] The other idea is to only let in [m1b] devices that are on a list. Every device has an address, so they'd write down the ones they know. [m2] But those addresses go through the air, too, and they aren't scrambled. So somebody can [m2b] see one that works, and copy it. [cur] On the exam, [ti2] the first one's called [x1] [x1a] [x1b] a hidden {SSID|S S I D}, and [x2] the second is [x2a] [x2b] {MAC|mack} address filtering. [x1c] They're both a curtain. [x2c] Neither one's a lock. [x3] You can have them, as long as [x3b] there's a real lock behind them. [rog] And then one day, the signal's weak in the back room. So somebody buys a box like this, and plugs it into the wall. It works! [r1] [ti3] It's also called [r1b] a rogue access point. [r2] Nobody approved it, and [r2b] nobody locked it, and now it's a way in. [r3] So every so often, you walk around with a laptop, and [r3b] list every network that you can see. [r4] And the sockets in the wall can [r4b] ask for a sign-in, too, before they let any box on.

## A tunnel from the kitchen table (vpn)

```screen
# The X-rays have to __@i0 cross the internet__
svg h=380
<g data-at="i1" data-fx="fade"><picture name="servers" x="200" y="260" width="250" height="250" /><text x="200" y="345" text-anchor="middle" font-weight="500">The clinic</text></g>
<road y="150" from="360" to="630" data-at="i2" />
<g data-at="i2" data-fx="fade"><picture name="globe" x="790" y="260" width="250" height="250" /><text x="790" y="345" text-anchor="middle" font-weight="500" hl="i2+0.5=yellow">Anybody can listen</text></g>
<road y="150" from="950" to="1220" data-at="i2+0.6" />
<g data-at="i3" data-fx="fade"><picture name="joan" x="1380" y="260" width="250" height="250" /><text x="1380" y="345" text-anchor="middle" font-weight="500">Dana, at home</text></g>
--- @tu
# __@ti1 A VPN__ is an encrypted tunnel
[left 42]
image tunnel-through-crowd 1:1 w=500
[right]
big @v1 Virtual private network
list plain
- @v2 People on the way see __@v2b that something goes past__
- @v3 They __@v3b* can't read it__
- @v4 Encryption to look for: __@v4b IPsec__ or __@v4c TLS__
--- @two
# One laptop, or __@ti2 a whole office__?
buckets h=230
- @k1 ![joan] __@k1+0.3 One person, at home__
  - @k1b __@k1c* Remote access VPN__
- @k2 ![twin-data-centers] __@k2+0.3 Two offices, all day__
  - @k2b __@k2c* Site-to-site VPN__
--- @who
# Who is allowed __@ti3 into the tunnel__?
[left 38]
image left-but-still-has-keys 1:1 w=440
[right]
list plain
- @t1 Ask for __@t1b a second factor__, every time
- @t2 A stolen password __@t2b is not enough__
- @t3 Somebody leaves? Take them off __@t3b* the same day__
```

On Fridays, [i3] Dana, the dentist, works at the kitchen table. So the X-rays have to get from [i1] the clinic to the house, and in between, [i0] [i2] there's the whole internet. [tu] [ti1] That's what a VPN is for. [v1] It stands for virtual private network, and it makes an encrypted tunnel. [v2] People on the way can see [v2b] that something's going past, [v3] but they [v3b] can't read it. [v4] The encryption's usually [v4b] {IPsec|I P sec} or [v4c] {TLS|T L S}, so those are the names to look for. [two] There are two kinds. [k1] When it's one person with one laptop, [k1b] that's [k1c] a remote access VPN. [k2] But the clinic has a second office, across town, and everybody there uses the same server, all day long. [ti2] You don't want each of them starting a tunnel every morning, so there's one between the two buildings, and it's always on. [k2b] That's called [k2c] a site-to-site VPN. [who] And a tunnel's only as good as [ti3] who you let into it. [t1] So ask for [t1b] a second factor at every sign-in. [t2] Then a stolen password [t2b] isn't enough. [t3] And when somebody leaves, take them off [t3b] the same day.

## What about the bicycle? (split)

```screen
# __@ti1 Full tunnel__: everything goes to the clinic first
svg h=360
<g data-at="d0" data-fx="fade"><picture name="bike-website" x="200" y="260" width="240" height="240" /><text x="200" y="330" text-anchor="middle" font-weight="500">Dana's laptop</text></g>
<road y="150" from="350" to="630" class="green" data-at="fa" />
<g data-at="fa" data-fx="fade"><picture name="firewall" x="790" y="260" width="240" height="240" /><text x="790" y="330" text-anchor="middle" font-weight="500" hl="fa2">The clinic's filters</text></g>
<road y="150" from="950" to="1220" data-at="fb" />
<g data-at="fb" data-fx="fade"><picture name="globe" x="1380" y="260" width="240" height="240" /><text x="1380" y="330" text-anchor="middle" font-weight="500">The bicycle</text></g>
text @fc __@fc+0.2* Safer__, but __@fd slower__
--- @sp
# __@ti2 Split tunnel__: only the clinic's work goes through
svg h=420
<g><picture name="bike-website" x="200" y="310" width="240" height="240" /><text x="200" y="380" text-anchor="middle" font-weight="500">Dana's laptop</text></g>
<road curve="330 170 500 170 500 90 700 90" class="green" data-at="sb" />
<road y="90" from="716" to="1110" class="green" data-at="sb+0.4" />
<g data-at="sb" data-fx="fade"><picture name="servers" x="1230" y="170" width="180" height="180" /><text x="1350" y="106" font-weight="500">X-rays</text></g>
<road curve="330 230 500 230 500 310 700 310" data-at="sa" />
<road y="310" from="716" to="1110" data-at="sa+0.4" />
<g data-at="sa" data-fx="fade"><picture name="globe" x="1230" y="395" width="180" height="180" /><text x="1350" y="326" font-weight="500">Bicycle</text></g>
<text x="880" y="56" text-anchor="middle" class="sm ax" data-at="sb" data-fx="fade" hl="sb+0.3">In the tunnel</text>
<text x="880" y="374" text-anchor="middle" class="sm ax" data-at="sa" data-fx="fade" hl="sa+0.3=yellow">Straight to the internet</text>
--- @risk
# So what is __@ti3 the risk__?
list ticks
- (v@y1) @y1 The X-rays? No, they are __@y1b still encrypted__
- (x@y2) @y2 The bicycle: __@y2b=yellow the filters never see that page__
text @y3 Something bad gets on the laptop, and the laptop __@y3b=yellow is connected to the clinic__
big @y4 If you allow it, the laptop has to __@y4b* protect itself__
```

Here's a choice that people get wrong. At noon, [d0] Dana goes shopping for a bicycle, on the same laptop. Does that go through the tunnel, too? It can. [fa] Then everything goes to the clinic first, [fa2] past the clinic's filters, [fb] and out to the internet from there. That's [ti1] a full tunnel. [fc] It's safer, [fd] but it's slower, because the clinic's connection has to carry all of it. [sp] Or, [sa] the bicycle can go straight out to the internet, [sb] and only the X-rays go through the tunnel. That's called [ti2] split tunneling. It's quicker. [risk] So what's [ti3] the risk? [y1] It isn't the X-rays. They're in the tunnel, and [y1b] they're still scrambled. [y2] It's the bicycle, because [y2b] the clinic's filters never see that page. [y3] If it puts something bad on the laptop, well, that laptop [y3b] is connected to the clinic. [y4] So if you allow it, the laptop has to [y4b] protect itself.

## The laptop on its own (laptop)

```screen
# The laptop needs __@ti1 controls of its own__
buckets h=210
- @l1 ![stolen-but-scrambled] __@l1+0.3 It is stolen__
  - @l1b __@l1b+0.3* Device encryption__
  - @l1c The thief can't read it
- @l2 ![laptop] __@l2+0.3 A stranger tries to connect__
  - @l2b __@l2b+0.3* Host-based firewall__
  - @l2c The laptop says no
--- @mo
# And __@ti3 two more__, for a laptop on the road
buckets h=210
- @l3 ![siren] __@l3+0.3 It does something strange__
  - @l3b Something like 1,000 files changed in a minute
  - @l3c __@l3c+0.3* Endpoint detection and response__, EDR
- @l4 ![smartphone] __@l4+0.3 It has to be managed__
  - @l4b Set its rules, or erase it
  - @l4c __@l4c+0.3* Mobile device management__, MDM
--- @al
# __@ti2 Two lists__, and two answers to something new
table | <On the list | <Not on the list
- @z1 Denylist | <@z1b __@z1b+0.2 Blocked__ | <@z1c __@z1c+0.3=yellow* It runs__
- @z2 Allowlist | <@z2b __@z2b+0.2 It runs__ | <@z2c __@z2c+0.3* Blocked__
text @z3 Nobody has seen a brand-new virus, so it is __@z3b on neither list__
```

[ti1] So give it controls of its own, and each one has a job. [l1] If the laptop's stolen, [l1b] device encryption means that [l1c] the thief can't read the files. [l2] If a stranger on a hotel's Wi-Fi tries to connect to it, a firewall on the laptop itself [l2c] says no. That's [l2b] a host-based firewall. [mo] And there are [ti3] two more. [l3] If the laptop starts to do something strange, like [l3b] changing 1,000 files in a minute, a program notices, and cuts it off. That's [l3c] endpoint detection and response, or {EDR|E D R}. [l4] And if you want to [l4b] set its rules from the office, or erase it once it's lost, that's [l4c] mobile device management. [al] Then there's the program that nobody's ever heard of. [ti2] There are two ways to deal with that. [z1] A denylist is a list of bad programs. [z1b] Those get blocked, [z1c] and everything else runs. [z2] An allowlist is the other way around. [z2b] The good ones are on it, [z2c] and everything else gets blocked. [z3] So when a virus is brand-new, [z3b] it's on neither list. The denylist lets it run, and the allowlist doesn't.

## Take out what nobody uses (hard)

```screen
# A new server is set up __@ti1 to be easy, not safe__
[left 38]
image computer-box 1:1 w=440
[right]
list plain
- @n1 A password that is __@n1b=yellow printed in the manual__
- @n2 Sharing that __@n2b=yellow nobody asked for__
- @n3 Programs that __@n3b=yellow nobody uses__
text @n4 Each of them is a way in: __@n4b* the attack surface__
--- @ha
# __@ti2 Hardening__ makes it smaller
table On the new server | <Before it is connected
- @j1 Factory accounts and passwords | <@j1b __@j1b+0.2 Removed, or changed__
- @j2 Services and ports nobody uses | <@j2b __@j2b+0.2 Turned off__
- @j3 Programs nobody needs | <@j3b __@j3b+0.2 Taken out__
- @j4 Administrator rights | <@j4b __@j4b+0.2 Only for a few people__
- @j5 Updates and logging | <@j5b __@j5b+0.2 Installed, and switched on__
--- @ba
# Write it down once: __@ti3 a baseline__
[left 42]
image test-once-machine 1:1 w=490
[right]
list plain
- @b1 Use __@b1b the CIS Benchmarks__
- @b2 Set up __@b2b one machine__ that way
- @b3 Then copy it, for every new one
big @b4 That copy is __@b4b* a hardened image__
```

Now for the server. When a new one comes out of the box, it's been set up [ti1] to be easy, not safe. [n1] There's an account with a password that's [n1b] printed in the manual. [n2] It shares files, and [n2b] nobody asked it to. [n3] And it comes with a few programs that [n3b] nobody's going to use. [n4] Each of those is a way in, and all of them together are called [n4b] the attack surface. [ha] Hardening [ti2] makes that smaller, and you do it before the machine's connected to anything. [j1] Factory accounts and passwords [j1b] are removed, or changed. [j2] Services and ports that nobody uses [j2b] are turned off. [j3] Extra programs [j3b] come out. [j4] Administrator rights [j4b] go to only a few people. [j5] And you install the updates, [j5b] and switch on the log. [ba] That's a lot to remember, so write it down once. The list's called [ti3] a baseline. [b1] You don't have to invent it, either. The Center for Internet Security publishes some, and they're called [b1b] the {CIS|C I S} Benchmarks. [b2] Then you set up [b2b] one machine that way, [b3] and copy it for every new one. [b4] That copy's called [b4b] a hardened image.

## Go and look (check)

```screen
# How do you know that __@ti1 it all works__?
table Left the clinic | VPN account
- @c2 Ana | @c3 Off
- @c2+0.2 Ben | @c3+0.2 Off
- @c2+0.4 Carla | @c3+0.4 Off
- @c2+0.6 Hugo | @c4 __@c4+0.3=yellow* On__
- @c2+0.8 Ines | @c3+0.6 Off
- @c2+1 Walt | @c3+0.8 Off
--- @dr
# Machines __@ti2 change after you set them up__
[left 38]
image it-auditor-at-rack 1:1 w=450
[right]
list plain
- @d1 Somebody turns on sharing __@d1b for one afternoon__
- @d2 And __@d2b=yellow forgets__
big @d3 So compare the baseline with __@d3b* the server as it is today__
--- @last
# And then, __@ti3 sit down again__
[left 38]
image who-got-my-file 1:1 w=450
[right]
list plain
- @q1 Sign in __@q1b as a guest__
- @q2 Try to open __@q2b the X-rays__
big @q3 You __@q3b* shouldn't be able to__
```

So how do you know that [ti1] it works? You don't ask. You go and look. [c2] Take HR's list of the six people who left, and [c3] look for them on the VPN. They should all be off. [c4] But here's Hugo, and that account's still on. So that's a finding. [dr] Next, take the baseline, and a server. Machines [ti2] change after you set them up. [d1] Somebody turns on file sharing [d1b] for one afternoon, [d2] and [d2b] forgets about it. [d3] So you compare the baseline with [d3b] the server as it is today, and not as it was when it was new. [last] And then you go back to the waiting room, and [ti3] sit down. [q1] You sign in [q1b] as a guest, [q2] and you try to open [q2b] the X-rays. [q3] This time, you [q3b] shouldn't be able to.

## Three ways in, closed (recap)

```screen
# __@ti1 Three ways in__, and what closes them
recap
- @r1 :wifi: Wi-Fi | @r1b __@r1c* WPA3__, and __@r1d* 802.1X__ for each person
- @r2 :users: Visitors | @r2b A guest network __@r2c* of their own__
- @r3 :eye-off: Hidden name, MAC list | @r3b A curtain, __@r3c=yellow* not a lock__
- @r4 :lock: VPN | @r4b An encrypted tunnel, with __@r4c* a second factor__
- @r5 :git-branch: Split tunneling | @r5b Browsing __@r5c=yellow* skips the filters__
- @r6 :server: Hardening | @r6b Take out __@r6c* what nobody uses__
```

So here are [ti1] the three ways in again. [r1] For the Wi-Fi, [r1b] you want [r1c] {WPA3|W P A three}, and [r1d] {802.1X|eight oh two dot one X}, so that everybody signs in as themselves. [r2] Visitors [r2b] get a network [r2c] of their own. [r3] Hiding the name, or listing {MAC|mack} addresses, [r3b] is a curtain, [r3c] and not a lock. [r4] The VPN's [r4b] an encrypted tunnel, and you ask for [r4c] a second factor at the door. [r5] With split tunneling, [r5b] it's the browsing that [r5c] skips the filters. [r6] And hardening means you [r6b] take out [r6c] what nobody uses.

## Where to go next (outro)

[links] Next time you're in a waiting room, have a look at how many networks your phone can see. [next] In the next video, somebody signs in with a password that really works, so none of this stops them. But they leave a trail in the logs, and we'll follow it. [date] Bye for now.
