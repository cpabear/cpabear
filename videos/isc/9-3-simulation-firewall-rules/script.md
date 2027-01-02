---
number: 9.3
title: Eight firewall rules: which ones fail?
subtitle: Reading the list the way an auditor does
bear: isc
spoken: shine
links: Security Mitigation: the chapter, its practice questions, and a simulation
---

## Nobody has read the list (hook)

```screen
# A __@ti1* firewall rule review__ compares two things
buckets h=260
- @a1 ![checklist] What should be true
  - @a1b The company's own __@a1c standard__
- @a2 ![guest-list-rope] What is true today
  - @a2b The firewall's __@a2c rules__
--- @pan
# Nobody has read the list __@ti2=yellow in a year__
[left 42]
image bamboo-truck 1:1 w=500
[right]
big @b1 Panda Industries sells bamboo online
list plain
- @b2 Its firewall has __@b2b eight rules__
- @b3 Each one lets something in, // or keeps something out
- @b4 Which ones __@b4b should not be there__?
```

In [ti1] a firewall rule review, you compare two things. [a1] One is what should be true, [a1b] and that's in the company's own [a1c] security standard. [a2] The other is what's true today, [a2b] and that's the list of [a2c] rules on the firewall. [pan] [b1] Panda Industries sells bamboo online, by the truckload. [b2] Its firewall has [b2b] eight rules. [b3] Each one lets something in, or keeps something out. The people who wrote them have moved on, and nobody's read the list [ti2] in a year. [b4] Now you're the auditor, and you want to know [b4b] which ones shouldn't be there. [title] In this video, we'll put [map] the names on a map, read [standard] the company's standard, and take the rules [pass] one at a time. Then we'll read them [order] the way a firewall does, in order. And at the end, we'll decide [report] what to fix first.

## Read a line, and draw a map (map)

```screen
# Every rule __@r0 has six parts__
[left 34]
image firewall 1:1 w=420
[right]
table Part | <What rule 1 says
- @r1 From | __@r1b The internet__
- @r2 To | __@r2b The web store__
- @r3 Service | __@r3a Port 443:__ __@r3b secure web pages__
- @r4 Action | __@r4b Permit__
- @r5 Log | __@r5b On__
- @r6 Uses last month | __@r6b 640,000__
--- @dr
# Put the names __@m0 on a map__
svg h=590
<g data-at="m1"><picture name="globe" x="140" y="200" width="200" height="200" /><text x="140" y="250" text-anchor="middle" font-weight="500" hl="m1b">The internet</text></g>
<g data-at="m2"><picture name="store" x="640" y="200" width="200" height="200" /><text x="640" y="250" text-anchor="middle" font-weight="500" hl="m2b">The web store</text><text x="640" y="296" text-anchor="middle" class="sm ax">In the DMZ</text></g>
<g data-at="m3"><picture name="servers" x="1200" y="200" width="200" height="200" /><text x="1200" y="250" text-anchor="middle" font-weight="500" hl="m3b">The servers inside</text><text x="1200" y="296" text-anchor="middle" class="sm ax">Orders, accounting, payroll, files</text></g>
<g data-at="m4"><picture name="laptops" x="640" y="530" width="210" height="200" /><text x="640" y="578" text-anchor="middle" font-weight="500" hl="m4b">Sales and the warehouse</text></g>
<g data-at="m5"><picture name="zero-trust-keycard" x="1200" y="530" width="210" height="200" /><text x="1200" y="578" text-anchor="middle" font-weight="500" hl="m5b">The jump host</text></g>
<text x="1340" y="470" class="sm ax" data-at="m6" data-fx="fade" hl="m6b">Sign in here first</text>
```

Start with one line of the list, so that you know how to read it. [r1] First, where does the traffic come from? In rule 1, that's [r1b] the internet. [r2] Where's it going? [r2b] To the web store. [r3] Next is the service, and that's a port number. A port is like a numbered door on a computer, and [r3a] {443|four forty-three} is the one for [r3b] secure web pages. [r4] The action is [r4b] permit, so the firewall lets it in. [r5] The log is [r5b] on, so there's a record. [r6] And the last column counts how often the rule was used. [r6b] Last month, it was 640,000 times. So every rule has [r0] six parts, and you'll need all six. [dr] But a name on a list doesn't tell you where a thing is, so put the names [m0] on a map. [m1] Out here is [m1b] the internet, with the customers, and everybody else. [m2] Next comes [m2b] the web store. It's in the {DMZ|D M Z}, a zone for the servers that outsiders are supposed to reach. [m3] Behind that are [m3b] the servers inside, with the orders, the accounting, the payroll, and the files. [m4] Down here are the people who work at Panda, [m4b] in sales, and in the warehouse. [m5] And this is [m5b] the jump host. It's one guarded computer. [m6] Administrators have to sign in to it [m6b] first, with a second factor, before they get to any server.

## What the standard says (standard)

```screen
# The standard at Panda Industries __@s0 has six lines__
list numbers
- @s1 The internet reaches __@s1b only the web store__ ;; On port 443, and no other
- @s2 Administrators go __@s2b through the jump host__
- @s3 Nothing travels __@s3b unencrypted__
--- @s4
# Two lines are about __@s40 how a rule is written__
[left 42]
image law-and-lock 1:1 w=460
[right]
list plain
- @s4a Line 4: it __@s4b names its parts__ ;; @s4c "Any" __@s4d is for the last rule alone__
- @s5 Line 5: it __@s5b keeps a log__
--- @dd
# Line six: __@dd3* default deny__
[left 42]
image closed-door 1:1 w=460
[right]
big @dd1 What if no rule fits?
list plain
- @dd2 The last rule __@dd2b says no__
- @dd4 You list __@dd4b what is allowed__
- @dd5 Whatever you forgot __@dd5b stays out__
```

You can't call a rule wrong just because you don't like it. You have to hold it against something, and that's [s0] the company's own standard. [s1] Line one. The internet can reach [s1b] the web store, on port {443|four forty-three}, and that's all. [s2] Line two. Administrators go [s2b] through the jump host. [s3] Three. Nothing travels [s3b] unencrypted, because then anybody along the way can read it. [s4] The next two are about how [s40] a rule is written. [s4a] Line four says that every rule [s4b] names where from, where to, and which service. [s4c] The word Any means everything there is, so it belongs [s4d] in the last rule, and nowhere else. [s5] Line five says that every rule [s5b] keeps a log. [dd] And line six is about that last rule. [dd1] What happens when no other rule fits? [dd2] Then the last one [dd2b] says no. That's called [dd3] default deny. [dd4] You write down [dd4b] what's allowed, [dd5] and whatever you forgot [dd5b] stays out.

## Three rules that pass (pass)

```screen
# Two rules that __@k0 do just what they should__
table Rule | <From | <To | <Port | <Verdict
- @k1 1 | __@k1a The internet__ | __@k1b The web store__ | 443 | @k1c __@k1d* Passes__
- @k2 2 | __@k2a The web store__ | __@k2b The order database__ | __@k2c 1433__ | @k2d __@k2e* Passes__
--- @k3
# Rule 3 looks risky, but __@k30 which line does it break__?
[left 38]
image security-key-touch 1:1 w=440
[right]
big @k3a It opens __@k3b every server__, on port 22
list ticks
- (v@k4) @k4 It comes __@k4b from the jump host__
- (v@k5) @k5 Port 22 __@k5b is encrypted__
- (v@k6) @k6 The log __@k6b is on__
text @k7 No line broken, so __@k7b* it passes__
```

Now take the rules one at a time. [k1] Rule 1, you've seen. It goes from [k1a] the internet to [k1b] the web store, on port {443|four forty-three}. The standard allows exactly that, [k0] and the log is on, [k1c] so [k1d] it passes. [k2] Rule 2 goes from [k2a] the web store to [k2b] the order database. The store can't take an order without it. It names both ends, [k2c] and one port, [k2d] so [k2e] it passes, too. [k3] Rule 3 might make you nervous. [k3a] It opens [k3b] every server, on port 22, and that's the one administrators use to take control of a machine. So look for [k30] the line that it breaks. [k4] It comes [k4b] from the jump host, which is where administrators should come from. [k5] Port 22 [k5b] is encrypted. [k6] And the log [k6b] is on. So there's no line that it breaks. [k7] [k7b] It passes. A rule fails because of a requirement, and not because of a feeling.

## A way in from anywhere (inside)

```screen
# Rule 4 breaks __@w0=yellow two lines at once__
[left 38]
image misconfigured-gate 1:1 w=460
[right]
table Part | <What rule 4 says
- @w1 From | __@w1b=yellow The internet__
- @w2 To | __@w2b=yellow The accounting server__
- @w3 Service | Port 3389: __@w3b=yellow remote desktop__
- @w4 Action | Permit
text @w5 An administrator's way in, __@w5b=yellow past the jump host__
--- @wh
# It was for one repair, __@q0=yellow and it stayed__
[left 42]
image phonecall 1:1 w=440
[right]
list plain
- @q1 __@q1b May__ ;; The accounting software breaks, // and its maker has to get in
- @q2 __@q2b One day later__ ;; The repair is done
- @q3 __@q3b=yellow September__ ;; The rule was used ((@q3c=black 4,310)) times
text @q4 So __@q4b=yellow who was that__?
```

Now read rule 4. [w1] It comes from [w1b] the internet, [w2] and it goes to [w2b] the accounting server. Stop there, and look at the map. That server is inside. [w3] And then there's the service. Port {3389|thirty-three eighty-nine} is [w3b] remote desktop. It puts that server's screen in front of you, wherever you are. [w4] And it's permitted. [w5] So here's an administrator's way in, and it goes right [w5b] past the jump host. That breaks [w0] two lines of the standard at once. [wh] Who'd write a rule like that? Somebody in a hurry. [q1] Back in [q1b] May, the accounting software broke, and the company that makes it had to get in from outside. [q2] [q2b] One day later, the repair was done. [q0] The rule stayed. [q3] Now look at the last column. In [q3b] September, this rule was used [q3c] 4,310 times. [q4] So [q4b] who was that? You don't save that question for the report. You ask it today.

## Two lines with a bad detail (detail)

```screen
# Rule 5: __@e0 look at the port__
[left 40]
image letter 1:1 w=460
[right]
big @e1 The warehouse, to the file server
list plain
- @e2 Port 21 is __@e2b* file transfer protocol (FTP)__
- @e3 It sends the files __@e3b=yellow unencrypted__
- @e4 And __@e4b=yellow the password__ too
text @e5 Use one that encrypts, __@e5b such as SFTP__
--- @g0
# Rule 6: __@g5=yellow the word "Any"__, twice
[left 40]
image one-key-many-doors 1:1 w=460
[right]
table Part | <What rule 6 says
- @g1 From | __@g1b Sales laptops__
- @g2 To | __@g2b=yellow Any__
- @g3 Service | __@g3b=yellow Any__
text @g4 Sales needs only __@g4b orders__ and __@g4c email__
```

The next two start in the right place, so you have to read on. [e1] Rule 5 goes from the warehouse computers to the file server. Both are inside, and both have a name. But look at [e0] the port. [e2] Port 21 is {FTP|F T P}, [e2b] file transfer protocol, and it's an old way to move files. [e3] It sends them [e3b] unencrypted. [e4] And it sends [e4b] the password that way, too, so anybody who's listening can read it. That breaks line three. [e5] The fix is a way that encrypts, [e5b] such as {SFTP|S F T P}. [g0] Then there's rule 6. [g1] It comes from [g1b] the sales laptops. [g2] Where does it go? [g2b] Any. [g3] On which service? [g3b] Any. So a laptop in sales can try every door in the whole company. [g5] And the standard only allows that word in the last rule. [g4] What do people in sales really need? [g4b] The order system, [g4c] and their email. So name those two, and stop.

## The rule that never runs (order)

```screen
# Rule 7 is __@o0 a good idea__
[left 40]
image payslips-sealed 1:1 w=460
[right]
big @o1 Sales laptops cannot reach payroll
list ticks
- (v@o2) @o2 It names __@o2b both ends__
- (v@o3) @o3 It says __@o3b deny__
- (x@o4) @o4 But does it __@o4b=yellow ever run__?
--- @tr
# A sales laptop __@t0 asks for payroll__
table Rule | <Does it fit? | <What happens
- @t1 1 | __@t1b No__, that one is for the internet | Read on
- @t2 2 to 5 | __@t2b No__, they start somewhere else | Read on
- @t3 6 | __@t3b=yellow Yes__, from sales to any place | @t3c __@t3d=yellow* Permit__
- @t4 7 | @t4b __@t4c=yellow Never read__ |
--- @zz
# The last column __@z0 proves it__
[left 40]
image log-lumber-reader 1:1 w=460
[right]
table Rule | <What it does | Uses last month
- @z1 6 | Permits everything | ((@z1b=black 88,000))
- @z2 7 | Denies payroll | ((@z2b 0))
text @z3 A __@z3b* shadowed rule__ has a wider one // in front of it
--- @fx
# Two ways __@x0 to fix it__
buckets h=250
- @x1 ![sorter] Change the order
  - @x1b Put rule 7 __@x1c above rule 6__
- @x2 ![green-key] Change rule 6
  - @x2b Let it name only __@x2c orders and email__
```

Rule 7 is about payroll. [o1] It says that the sales laptops can't get there, and that's [o0] a good idea. [o2] It names [o2b] both ends. [o3] It says [o3b] deny. Read it by itself, and there's nothing wrong with it. [o4] But does it [o4b] ever run? A firewall starts at the top, and the first rule that fits decides. [tr] So follow one request down the list. [t0] A laptop in sales asks for payroll. [t1] Rule 1? [t1b] No. That one's for traffic from the internet. [t2] Rules 2 to 5? [t2b] No, they all start somewhere else. [t3] Rule 6? It's from a sales laptop, and it goes to any place at all. Payroll's a place, so [t3b] yes, it fits. [t3c] And rule 6 says [t3d] permit. [t4] That's where the firewall stops. [t4b] [t4c] It never reads rule 7. [zz] And you don't have to take my word for it. The list [z0] proves it. [z1] Last month, rule 6 was used [z1b] 88,000 times. [z2] And rule 7? [z2b] Zero. [z3] That's called [z3b] a shadowed rule, because a wider one stands in front of it. [fx] There are [x0] two ways to fix it. [x1] You can change the order, [x1b] and put rule 7 [x1c] above rule 6. [x2] Or you can change rule 6, [x2b] so that it names only [x2c] the orders and the email. Then payroll isn't on its list in the first place.

## The last line on the list (last)

```screen
# Rule 8 says the right thing, but __@l0=yellow quietly__
[left 38]
image night-watch 1:1 w=460
[right]
table Part | <What rule 8 says
- @l1 From, to, service | __@l1b Any, Any, Any__
- @l2 Action | __@l2b* Deny__
- @l3 Log | __@l3b=yellow Off__
text @l4 Nobody sees __@l4b=yellow who was turned away__
--- @wi
# What if the last rule __@wi0 said permit__?
buckets h=260
- @i1 ![closed-door] Deny
  - @i1b What you forgot __@i1c stays out__
  - @i1d Somebody calls, and __@i1e you add a rule__
- @i2 ![open-door] Permit
  - @i2b What you forgot __@i2c=yellow gets in__
  - @i2d And __@i2e=yellow nobody calls__
text @i3 Short of time? __@i3b Check the last rule anyway__
```

That leaves the last one, rule 8. [l1] It says [l1b] Any, Any, and Any. In the last rule, that's just right. [l2] And it says [l2b] deny. So there's your default deny. [l3] But go on to the log, [l3b] and it's off. [l0] The firewall turns people away all day, and it doesn't say a word about it. [l4] So nobody at Panda can see [l4b] who it was, or how often they came back. That breaks line five. [wi] Now, what if the last rule [wi0] said permit? Think about what it's for. It catches whatever you forgot. [i1] With deny, [i1b] what you forgot [i1c] stays out. [i1d] Somebody calls to complain, and [i1e] you add a rule. [i2] With permit, [i2b] what you forgot [i2c] gets in. [i2d] And [i2e] nobody calls you about that. [i3] So even when you're short of time, [i3b] always check the last rule.

## Walk a stranger down the list (trace)

```screen
# A stranger asks for __@v0 the payroll server__
table Rule | <Does it fit a stranger on the internet?
- @v1 1 | No, it goes to __@v1b the web store__
- @v2 2 and 3 | No, they __@v2b start somewhere else__
- @v4 4 | No, it goes to __@v4b accounting__
- @v5 5, 6, and 7 | No, they __@v5b start inside__
- @v8 (total) 8 | Yes, it fits everybody: __@v8b* deny__
--- @cw
# Now the stranger __@cw0=yellow asks for accounting__
[left 42]
image open-gate 1:1 w=480
[right]
list ticks
- (x@c1) @c1 Rules 1 to 3 __@c1b do not fit__
- (v@c2) @c2 Rule 4 __@c2b=yellow does__ ;; @c3 The internet, to accounting, on remote desktop
big @c4 The answer: __@c4b=yellow* permit__
text @c5 So test a list with a request // that __@c5b should fail__
```

Let's test the list from outside. A stranger on the internet wants remote desktop, [v0] on the payroll server. Walk down. [v1] Rule 1 goes to [v1b] the web store, so that's not it. [v2] Rules 2 and 3 [v2b] don't start on the internet. [v4] Rule 4 does, but it goes to [v4b] accounting. [v5] Rules 5, 6, and 7 [v5b] start inside. [v8] And rule 8 fits everybody. [v8b] Denied. Good. [cw] Now change one word. [cw0] The same stranger asks for accounting. [c1] Rules 1 to 3 [c1b] don't fit. [c2] Rule 4 [c2b] does. [c3] It's from the internet, to accounting, on remote desktop. [c4] So the answer is [c4b] permit. And rule 8 never gets a chance to say no. So when you review a list, don't only read it. [c5] Pick a request that [c5b] should fail, and walk it down.

## What to fix first (report)

```screen
# Put the worst one __@f0 at the top__
table Rule | <What is wrong | <What to do
- @f4 4 | __@f4a=yellow Anybody can reach the books__ | @f4b __@f4c Close it today__
- @f6 6 | __@f6a=yellow Any place, any service__ | @f6b __@f6c Name orders and email__
- @f7 7 | __@f7a=yellow It never runs__ | @f7b __@f7c Remove it__, once 6 is fixed
- @f5 5 | __@f5a=yellow Passwords are readable__ | @f5b __@f5c Use SFTP__
- @f8 8 | __@f8a=yellow No log__ | @f8b __@f8c Turn it on__
--- @rt
# Then test __@rt0 the new list__
[left 40]
image test-the-lock 1:1 w=460
[right]
big @rt1 Sales asks for payroll again
list plain
- @rt2 Rule 6 names __@rt2b orders and email__ ;; So it does not fit
- @rt3 The last rule __@rt3b fits everybody__
- @rt4 The answer: __@rt4b* deny__
```

So three rules pass, and five don't. But that's only a list, and your client wants to know [f0] what matters most. [f4] Rule 4 comes first. [f4a] Anybody on the internet can get to the books. [f4b] [f4c] Close it today, and find out who's been using it. [f6] Next is rule 6, [f6a] because one bad laptop in sales could go anywhere. [f6b] [f6c] Make it name the orders and the email. [f7] What about rule 7, [f7a] the one that never runs? [f7b] Once rule 6 is fixed, [f7c] you can take it out, since the last rule says no anyway. [f5] For rule 5, [f5a] where the passwords are readable, [f5b] [f5c] switch to {SFTP|S F T P}. [f8] And for rule 8, [f8a] [f8b] [f8c] turn on the log. [rt] Then test [rt0] the new list, with the same request as before. [rt1] A sales laptop asks for payroll. [rt2] Rule 6 names [rt2b] the orders and the email now, so it doesn't fit. [rt3] The last rule [rt3b] fits everybody. [rt4] And this time, [rt4b] the answer is deny.

## How did rule 4 last so long? (why)

```screen
# From May to September, __@y0=yellow nobody noticed__
[left 40]
image calendar 1:1 w=460
[right]
list ticks
- (x@y1) @y1 Who approved it? ;; @y1b __@y1c=yellow No ticket__
- (x@y2) @y2 When does it end? ;; @y2b __@y2c=yellow No date__
- (x@y3) @y3 Who checked it later? ;; @y3b __@y3c=yellow Nobody__
--- @ch
# A firewall rule __@ch0 is a change like any other__
[left 40]
image access-list-review 1:1 w=460
[right]
list numbers
- @h1 Have it __@h1b approved__ ;; With the reason in the ticket
- @h2 Give a temporary rule __@h2b an end date__
- @h3 Read the whole list __@h3b* every six months__ ;; @h4 __@h5 For card payments__, it is a requirement
```

One question's left. Rule 4 was for one day in May, and it was still there in September. [y0] So how come nobody noticed? [y1] Who approved it? [y1b] There's [y1c] no ticket. [y2] When was it supposed to end? [y2b] Nobody [y2c] wrote down a date. [y3] And who checked it later? [y3b] [y3c] Nobody. If you close rule 4 and leave it at that, there'll be another one by spring. [ch] A firewall rule [ch0] is a change like any other. [h1] So somebody has [h1b] to approve it, and the ticket says why. [h2] A temporary rule gets [h2b] an end date. [h3] And somebody reads the whole list again, [h3b] every six months, say. [h4] And if a company takes [h5] card payments, the card industry's own standard requires it.

## Questions for any list (recap)

```screen
# Ask the same questions __@n0 of every list__
[left 74]
recap
- @n1 :map: Names | __@n1b* Where__ is it on the map?
- @n2 :list-checks: Standard | __@n2b* Which line__ does it break?
- @n3 :scan-eye: The whole rule | __@n3b* Port, Any, log__
- @n4 :arrow-down-wide-narrow: Order | Does it __@n4b* ever run__?
- @n5 :ban: Last rule | Does it __@n5b* deny__?
- @n6 :calendar-clock: Changes | __@n6b* Who approved it__, and until when?
[right]
image magnifier 1:1 w=340
```

You can ask [n0] the same questions about any list of rules. [n1] [n1b] Where on the map does it start, and where does it go? [n2] [n2b] Which line of the standard does it break? If there's none, it passes. [n3] Did you read the whole rule, [n3b] with the port, the word Any, and the log? [n4] Does it [n4b] ever run, or does a wider rule stand in front of it? [n5] Does the last one [n5b] deny everything else? [n6] And [n6b] who approved it, and until when?

## Where to go next (outro)

[links] So out of eight lines, one was a way in from anywhere, and it had been meant for a day. [next] In the next video, we'll look at a real breach, at Equifax. One patch was missed there, and then the layers behind it didn't work, either.
