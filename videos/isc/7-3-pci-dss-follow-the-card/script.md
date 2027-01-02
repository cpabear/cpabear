---
number: 7.3
title: Follow the card: // PCI DSS
subtitle: One card number, and everything it can touch
bear: coffee
spoken: shine
---

## Why is she looking at the music? (hook)

```screen
# __@z0* PCI DSS__ is the rulebook for card payments
[left 40]
image card 1:1 w=450
[right]
list plain
- @z1 It covers everybody who __@z1b takes a card__
- @z2 And everybody who __@z2b handles the number__
- @z3 It says how to __@z3b keep it safe__
small Payment Card Industry Data Security Standard
--- @tap
# You __@tap1 tap your card__, and you get your coffee
[left 46]
image shopkeeper 1:1 w=520
[right]
list plain
- @tap2 You don't __@tap3 think about it again__
- @tap4 __@tap5 Somebody else does__
--- @img
# Somebody is __@im0 checking Koala Coffee__
[left 46]
image it-auditor-at-rack 1:1 w=520
[right]
list plain
- @im1 She is __@im1b an assessor__
- @im3 How does the shop look after // __@im2* your card number__?
--- @ck
# What does __@ck2=yellow the music__ have to do with it?
cards h=250
- @h1 ![card] The card terminal ;; @h1b Reads 600 cards a day
- @h2 ![headphones] The music tablet ;; @h2b Has __@h2c=yellow never seen a card__
text @h3! On her list today: __@h3b* both of them__
```

[z0] PCI DSS is the rulebook for card payments. [z1] It covers everybody who [z1b] takes a card, [z2] and everybody who [z2b] handles the number after that. [z3] And it says how to [z3b] keep it safe. [pause 0.8] [tap] You [tap1] tap your card, you get your coffee, and [tap2] you don't [tap3] think about it again. [tap4] Somebody [tap5] else does. [img] This morning, there's [im1] [im1b] an assessor behind the counter at [im0] Koala Coffee, and she's here to check [im3] how the shop looks after [im2] your card number. [ck] [h1] So you'd expect her to go [h1b] to the card terminal. [h2] But first, she's looking at the tablet that plays [ck2] the music. [h2b] It's [h2c] never seen a card in its life, [h3] and it's on her list [h3b] all the same. Why? [title] In this video, we'll follow one card number [path] out of the shop, see what each stop has to do [four rest] to keep it safe, and find out [scope] what's wrong with the music.

## Where the number goes (path)

```screen
# One tap, and __@s0 four stops__
svg h=500
<g data-at="s1" data-fx="fade"><picture name="card" x="150" y="230" width="230" height="230" /><text x="150" y="380" text-anchor="middle" font-weight="500">Card terminal</text></g><text data-at="s1" x="150" y="428" text-anchor="middle" hl="s1b">Reads it</text>
<g data-at="s2" data-fx="fade"><picture name="servers" x="570" y="230" width="230" height="230" /><text x="570" y="380" text-anchor="middle" font-weight="500">The shop's server</text></g><text data-at="s2" x="570" y="428" text-anchor="middle" hl="s2b">Keeps it</text>
<g data-at="s3" data-fx="fade"><picture name="network" x="990" y="230" width="230" height="230" /><text x="990" y="380" text-anchor="middle" font-weight="500">The internet</text></g><text data-at="s3" x="990" y="428" text-anchor="middle" hl="s3b">Carries it</text>
<g data-at="s4" data-fx="fade"><picture name="bank" x="1410" y="230" width="230" height="230" /><text x="1410" y="380" text-anchor="middle" font-weight="500">Payment processor</text></g><text data-at="s4" x="1410" y="428" text-anchor="middle" hl="s4b">Gets it approved</text>
<trail y="290" stops="s1 150, s2 570, s3 990, s4 1410" />
--- @n1
# Who has to __@n9 follow the rules__?
[left 42]
image cafe 1:1 w=460
[right]
big Anybody who does one of these
list plain
- @n2 __@n2b Stores__ the number
- @n3 __@n3b Processes__ it
- @n4 Or __@n4b sends__ it
text @n5 So that is __@n5b Koala Coffee__, // and __@n6 the payment processor__, too
--- @nm
# What is it __@nm called__?
[left 42]
image card 1:1 w=430
[right]
big @nm0 __@nm0b* Payment Card Industry // Data Security Standard__
text @nm1 Or __@nm1b PCI DSS__, for short
```

So start with [s0] the tap. [s1] The terminal [s1b] reads your card. [s2] It passes the number to a server in the back room, and Koala [s2b] keeps it there, because you've got the app and you like to reorder. [s3] Then it goes out over [s3b] the internet, [s4] to the company that processes the payment, which [s4b] gets it approved. [n1] And every place that [n2] [n2b] stores the number, [n3] [n3b] processes it, [n4] or [n4b] sends it has to [n9] follow the same rules. [n5] That's [n5b] Koala, and it's [n6] the payment processor, too. [nm] The rules are called the [nm0] [nm0b] Payment Card Industry Data Security Standard, [nm1] or [nm1b] PCI DSS.

## Who says so (contract)

```screen
# PCI DSS __@l0=yellow* isn't a law__
buckets h=230
- @l1 ![government] __@l1b Laws__
  - @l2 HIPAA
  - @l3 The GDPR
- @l4 ![contract] __@l4b A standard__
  - @l5 From __@l5b the PCI Security Standards Council__
  - @l6 Started by __@l6b the card brands__
--- @m1
# __@m3* The contract__ makes you follow it
doc Merchant agreement ;; Koala Coffee and its bank
- @m1b (hl@m1b) The shop may | Take cards
- @m2 (hl@m2+0.8) If it meets | PCI DSS
text @m4 It isn't __@m4b the government__, but __@m5b=yellow you can't say no__
--- @v
# The version in force is __@v1* 4.0.1__
[left 42]
image calendar 1:1 w=430
[right]
list plain
- @v2 The exam's references say __@v2b v4.x__
- @v3 Some of its rules were __@v3b only advice__ at first
- @v4 Since __@v4b March 31, 2025__, __@v5 all are required__
```

Now, [l1] [l2] HIPAA is [l1b] a law, [l3] and so is the GDPR. [l4] This one [l0] isn't. [l5] [l4b] It's published by [l5b] the PCI Security Standards Council, [l6] which [l6b] the big card brands started. [m1] [m1b] To take cards, you sign a contract with a bank. [m2] And it says that you'll meet PCI DSS. [m4] So [m4b] nobody from the government is coming. But if you want to take cards, [m3] you don't get to [m5b] say no. [v] The version in force is [v1] {4.0.1|four point oh point one}. [v2] The exam's references call it [v2b] version {4.x|four point x}. [pause 0.8] [v3] Version 4 came with some new rules, and at first, they were [v3b] only advice. [v4] That ended on [v4b] March 31, 2025. [v5] Now they're all required.

## What you can keep (card)

```screen
# Some of it you can keep: __@keep* cardholder data__
svg h=470
<g data-at="front" data-fx="fade"><rect x="0" y="0" width="740" height="420" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" /><text x="48" y="76" font-weight="500">Den Bank</text><icon name="cpu" x="86" y="124" size="76" /></g><rect data-at="k1" data-fx="sweep" x="42" y="274" width="606" height="22" fill="var(--marker)" /><rect data-at="k2" data-fx="sweep" x="44" y="344" width="190" height="22" fill="var(--marker)" /><rect data-at="k3" data-fx="sweep" x="462" y="344" width="234" height="22" fill="var(--marker)" /><g data-at="front" data-fx="fade"><text x="48" y="290" style="font-size:52px;font-family:'JetBrains Mono',monospace">4000 1234 5678 9010</text><text x="48" y="360">Kim Parker</text><text x="692" y="360" text-anchor="end">Expires 08/31</text></g>
<text data-at="k1" x="850" y="60" font-weight="500">The number</text><text data-at="k2" x="850" y="130" font-weight="500">The name</text><text data-at="k3" x="850" y="200" font-weight="500">The expiration date</text><text data-at="k4" x="850" y="270" font-weight="500">The service code</text><text data-at="k4" x="850" y="314" class="ax">Not printed on the card</text>
<text data-at="kp" x="850" y="400" hl="kp2">Keep it for a reason, and protect it</text>
--- @back
# Some of it you can __@never=yellow* never keep__
svg h=470
<g><rect x="0" y="0" width="740" height="420" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" /><rect data-at="x2" data-fx="sweep" x="0" y="46" width="740" height="100" fill="var(--marker)" /><rect x="0" y="54" width="740" height="84" fill="var(--text)" /><rect x="48" y="206" width="470" height="70" fill="var(--track)" /></g><text x="560" y="254" hl="x3">123</text>
<text data-at="x1" x="850" y="60" font-weight="500">What is in the chip</text><text data-at="x2" x="850" y="130" font-weight="500">What is on the stripe</text><text data-at="x3" x="850" y="200" font-weight="500">The three-digit code</text><text data-at="x4" x="850" y="270" font-weight="500">The PIN</text>
<text data-at="sad" x="850" y="400" hl="sad2">Sensitive authentication data</text>
--- @enc
# What if __@enc2 it's encrypted__?
[left 42]
image locked-files 1:1 w=450
[right]
big @no __@no2=yellow* Still no__
list plain
- @no3 Once the sale is authorized, __@no4 it has to go__
```

So what's on the card? [front] On the front, there's [k1] the number, [k2] the name, [k3] and the expiration date. [k4] There's also a service code, which you don't see printed. [keep] That's cardholder data. [kp] A business can keep it if it has a reason to, [kp2] as long as it's protected. [back] Now there's the other kind. [x1] What's in the chip, [x2] what's on the magnetic stripe, [x3] and the card verification code, which is the three digits on the back. [x4] The PIN is one of these, too. [sad] That's [sad2] sensitive authentication data, and once the sale's authorized, [never] you can't keep any of it. [enc] What if [enc2] it's encrypted? [pause 1.5] [no] [no2] Still no. [no3] For these, [no4] encryption doesn't help.

## So why the tablet? (scope)

```screen
# What is __@d0 in the shop__?
svg h=520
<building x="0" y="0" width="1580" height="440" />
<g data-at="d1" data-fx="fade"><picture name="card" x="230" y="310" width="190" height="190" /><text x="230" y="376" text-anchor="middle">Card terminal</text></g><g data-at="d2" data-fx="fade"><picture name="servers" x="603" y="310" width="190" height="190" /><text x="603" y="376" text-anchor="middle">Server</text></g><g data-at="d3" data-fx="fade"><picture name="monitor" x="976" y="310" width="190" height="190" /><text x="976" y="376" text-anchor="middle">Office computer</text></g><g data-at="d4" data-fx="fade"><picture name="headphones" x="1350" y="310" width="190" height="190" /><text x="1350" y="376" text-anchor="middle">Music tablet</text></g>
<text data-at="tw" x="0" y="506">Two of them handle cards</text><text data-at="nn" x="1580" y="506" text-anchor="end" font-weight="500" hl="nn2">One network, with nothing between them</text>
--- @brk
# Somebody breaks into __@brk2=yellow the tablet__
[left 42]
image laptop-thief 1:1 w=480
[right]
list plain
- @brk3 Now they are __@brk4 one step away__ from the server
- @cde Systems that handle cards: // the __@cde2* cardholder data environment__
- @con The rules also cover __@con2 whatever is connected__ to it
big @all So here, __@all2* all four are in scope__
--- @w0
# What could __@wq the shop__ do?
svg h=520
<building x="0" y="0" width="700" height="440" green="w3" /><building x="880" y="0" width="700" height="440" /><picture name="card" x="200" y="310" width="190" height="190" /><text x="200" y="376" text-anchor="middle">Card terminal</text><picture name="servers" x="500" y="310" width="190" height="190" /><text x="500" y="376" text-anchor="middle">Server</text><picture name="monitor" x="1080" y="310" width="190" height="190" /><text x="1080" y="376" text-anchor="middle">Office computer</text><picture name="headphones" x="1390" y="310" width="190" height="190" /><text x="1390" y="376" text-anchor="middle">Music tablet</text><g data-at="w1" data-fx="fade" data-hide="1"><icon name="brick-wall" x="790" y="200" size="110" /></g><text data-at="w1" x="790" y="376" text-anchor="middle" font-weight="500">Firewall</text>
<text data-at="w3" x="0" y="506" font-weight="500" hl="w3b">In scope</text><text data-at="w4" x="880" y="506" font-weight="500" hl="w4b">Out of scope</text>
--- @sg
# It's called __@sg2* segmentation__
[left 46]
image it-auditor-at-rack 1:1 w=500
[right]
list plain
- @sg3 PCI DSS __@sg3b=yellow doesn't require it__
- @sg4 But somebody has to __@sg4b check everything in scope__
- @sg5 So a wall can __@sg5b pay for itself__
```

Now we can go back to the music. Here's [d0] what's in the shop. [d1] The card terminal. [d2] The server. [d3] The computer in the office. [d4] And the tablet. [tw] Two of them handle cards, and two of them don't. [nn] But they're all on the same network, [nn2] with nothing between them. [brk] So if somebody breaks into [brk2] the tablet, [brk3] they're [brk4] one step away from the server. [cde] The systems that handle cards are called the [cde2] cardholder data environment, [con] and the rules cover [con2] whatever's connected to it, too. [all] Here, that's everything. [all2] It's all in scope. [w0] What could [wq] Koala do? [w1] It can put a firewall in the middle, so that the music can't reach the cards. That's called segmentation. [w3] Now the terminal and the server are [w3b] in scope, [w4] and the other two are [w4b] out. [sg] [sg3] PCI DSS [sg3b] doesn't make you do [sg2] this. [sg4] But somebody has to [sg4b] check everything that's in scope, [sg5] so a wall can [sg5b] pay for itself.

## Four along the path (four)

```screen
# There are __@t1 12 requirements__, in __@t2 six goals__
[left 42]
image checklist 1:1 w=450
[right]
list plain
- @t3 You will see a problem
- @t4 And you will say __@t4b* which one is broken__
--- @t0
# Goal one: __@t0b* a secure network__
buckets h=230
- @q1 ![wall] __@q1b Requirement 1__
  - @q1c Network security controls, // like __@q1d that firewall__
- @q2 ![keys] __@q2b Requirement 2__
  - @q2c Secure settings: change __@q2d the password it came with__
--- @dt
# Goal two: __@dt2* the data itself__
buckets h=230
- @q3 ![safe] __@q3b* Requirement 3__
  - @q3c The number while it is __@q3d sitting still__
  - @q3e Stored? Make it __@q3f unreadable__
- @q4 ![van] __@q4b* Requirement 4__
  - @q4c The number while it is __@q4d moving__
  - @q4e Over the internet? __@q4f Encrypt it__
--- @ex
# Which one does __@ex0 Koala Coffee__ break?
[left 42]
image servers 1:1 w=430
[right]
list
- (v@ex1) It __@ex1b encrypts everything it sends__
- (x@ex2) It saves it on the server __@ex2b=yellow as plain text__
big @ex3 Requirement 4 is fine, and __@ex4=yellow* 3 isn't__
```

There are [t1] 12 requirements, in [t2] six goals. [t3] You'll have to know [t4] [t4b] which one's broken when you see it, so let's put them where they belong. [t0] The first goal is to build [t0b] a secure network. [q1] [q1b] Requirement 1 is [q1c] [q1d] that firewall. It controls what gets through. [q2] [q2b] Requirement 2 is about [q2c] settings. A new terminal comes with [q2d] a password that everybody knows, so change it. [dt] The second goal is to protect [dt2] the data itself, and there's a pair here that's easy to mix up. [q3] [q3b] Requirement 3 is about [q3c] the number while it's [q3d] sitting still. [q3e] If you store it, [q3f] make it unreadable. [q4] [q4b] Requirement 4 is about [q4c] the number while it's [q4d] moving. [q4e] If it goes over the internet, [q4f] encrypt it. [ex] Say that [ex0] Koala [ex1] [ex1b] encrypts everything it sends, [ex2] and then saves it on the server [ex2b] as plain text. [ex3] Requirement 4 is fine, [ex4] and requirement 3 isn't.

## Eight around it (rest)

```screen
# The other eight protect __@g0* everything around it__
buckets h=230
- @g1 ![bug] __@g5* 5__ Malware
  - @g5b __@g5c Protect against it__
- @g6 ![tool-cabinet] __@g6b* 6__ Software
  - @g6c Keep it __@g6d safe and up to date__
text @g1b Goal three: __@g1c weaknesses__
--- @g2
# Goal four: __@g2g* who gets in__
cards h=230
- @g2a ![role-uniforms] __@g2d* 7__ Need to know ;; @g2e If the job needs it
- @g2b ![id-badge] __@g2f* 8__ Own sign-in ;; @g2h One for each person
- @g2c ![badge-at-every-door] __@g2i* 9__ Locked doors ;; @g2j Around the server
--- @g3
# Goal five: __@g3b* keep watching__
buckets h=230
- @g10 ![logbook] __@g10b* 10__ Logs
  - @g10c Keep them, and __@g10d read them__
- @g11 ![test-the-lock] __@g11b* 11__ Tests
  - @g11c Test the whole thing __@g11d regularly__
--- @g4
# Goal six: __@g4b* the policy__
[left 42]
image security-training-room 1:1 w=470
[right]
big @g12 __@g12b* 12__ Security policy
text @g12c It tells everybody __@g12d what to do__
```

The other eight aren't about the number. They're about [g0] everything around it. [g1b] Goal three is about [g1c] weaknesses. [g1] [g5b] [g5c] Protect against malware, that's [g5] 5, [g6] and keep the software [g6c] [g6d] safe and up to date, that's [g6b] 6. [g2] Goal four is about [g2g] people. [g2a] [g2d] They see card data [g2e] only if their job needs it. [g2b] [g2f] Everybody has [g2h] their own sign-in. [g2c] [g2i] And the server's [g2j] behind a door that locks. [g3] Goal five is to [g3b] keep watching. [g10] [g10b] Keep logs, [g10c] [g10d] read them, [g11] [g11b] and test [g11c] the whole thing [g11d] regularly. [g4] And goal six is [g12] [g12b] number 12, [g4b] the policy that tells everybody [g12c] [g12d] what to do.

## Four things she found (find)

```screen
# The server has __@f1b=yellow the password it came with__
[left 42]
image keys 1:1 w=430
[right]
big @a1 __@a1b* Requirement 2__, secure settings
text @a1c Nobody __@a1d changed it__
--- @f2
# Three baristas share __@f2b=yellow one sign-in__
[left 42]
image shared-password-note 1:1 w=480
[right]
big @a2 __@a2b* Requirement 8__, identify every user
text @a2c Which of the three __@a2d did it__?
--- @f3
# The app saves __@f3b=yellow the three-digit code__
[left 42]
image customer-cards 1:1 w=440
[right]
text @f3c It is __@f3d encrypted__, so it sounds fine
big @a3 __@a3b* Requirement 3__, stored data
text @a3c You can't __@a3d=yellow keep that code at all__
--- @f4
# There are logs that __@f4b=yellow nobody reads__
[left 42]
image logbook 1:1 w=430
[right]
big @a4 __@a4b* Requirement 10__, log and monitor
```

By lunch, she's got four findings, and each one breaks a requirement. [f1b] The server still has the password that it came with. [a1c] That's a setting that nobody [a1d] changed, so it's [a1] [a1b] requirement 2. [f2] Three baristas share [f2b] one sign-in. [a2c] If something goes wrong, you can't tell which of the three [a2d] did it. [a2] That's [a2b] requirement 8. [f3] When somebody orders in the app, the server saves [f3b] the three-digit code. [f3c] It's [f3d] encrypted, so it sounds fine. [a3] But it's stored data, so look at [a3b] requirement 3. [a3c] You can't [a3d] keep that code at all. [f4] And there are logs, but [f4b] nobody ever looks at them. [a4] That's [a4b] number 10.

## What if you can't? (cant)

```screen
# An old server __@c1=yellow can't run malware protection__
[left 44]
image system-setup 1:1 w=480
[right]
list plain
- @c2 __@c2b Requirement 5__ says that it has to
- @c3 The shop can't do it, and can __@c3b show why__
--- @c4
# It can use __@c4b* a compensating control__
[left 46]
image compensating-control-bridge 1:1 w=520
[right]
list plain
- @c5 Only __@c5b approved programs__ run on it
- @c6 Somebody __@c6b checks it every day__
- @c7 It protects __@c7b about as well as the rule__
- @c8 It goes __@c8b beyond__ the other requirements
--- @c9
# There is __@c9b a second way__ to meet a requirement
buckets h=230
- @c10 ![two-ways-up-the-hill] __@c10b* Customized approach__
  - @c11 Your own control, for __@c11b the same goal__
  - @c12 Written down, with __@c12b a risk analysis__
- @c13 ![compensating-control-bridge] __@c13b* Compensating control__
  - @c14 For when you __@c14b=yellow can't__
text @c15 The customized approach: for when you __@c15b would rather do it your way__
```

She finds one more thing. The old server [c1] can't run the software that catches malware. [c2] [c2b] Requirement 5 says that it has to. [c3] The shop can't do it, and it can [c3b] show why. So what now? [c4] It can use [c4b] a compensating control, which is another control that does the same job. [c5] Say that only [c5b] approved programs can run on that server, [c6] and somebody [c6b] checks it every day. [c7] That has to protect the cards [c7b] about as well as the rule would. [c8] And it has to go [c8b] beyond what the other requirements ask for already. [c9] There's also [c9b] a second way to meet a requirement. [c10] It's called [c10b] the customized approach. [c11] You design your own control, and it has to reach [c11b] the same goal. [c12] You write it all down, with [c12b] an analysis of the risk. So how do you tell the two apart? [c13] [c13b] A compensating control is for [c14] when you [c14b] can't do what the rule says. [c15] The customized approach is for when you could, but you'd [c15b] rather do it your own way.

## Who checks? (prove)

```screen
# Why does __@p0 Koala Coffee__ get a visit?
buckets h=230
- @p1 ![shops] Koala Coffee
  - @p1b It has __@p1c 900 shops__
  - @p2 __@p2b* A Qualified Security Assessor__
  - @p3 __@p3b A Report on Compliance__, every year
- @p4 ![bakery] The bakery next door
  - @p5 Probably __@p5b checks itself__
  - @p6 __@p6b* A Self-Assessment Questionnaire__
text @p6c __@p6d The same rules__, and a different proof
--- @p7
# PCI DSS __@p7b=yellow doesn't decide__ who does which
[left 42]
image bank 1:1 w=440
[right]
big @p8 __@p8b* The card brands and the banks__ do
--- @o1
# You can pay somebody else to __@o1b handle the cards__
[left 46]
image outsourced-payment-page 1:1 w=520
[right]
list plain
- @o2 You are __@o2b=yellow still responsible__
- @o3 Get __@o3b a written agreement__
- @o4 Check on them __@o4b* every 12 months__
- @o5 Ask for the __@o5b Attestation of Compliance__
--- @sp
# One company, and __@sp0 three names__
cards h=230
- @sp1 ![card] PCI DSS ;; __@sp1b* A service provider__
- @sp2 ![hospital] HIPAA ;; __@sp2b* A business associate__
- @sp3 ![region] The GDPR ;; __@sp3b* A processor__
text @sp4 Each name needs its own __@sp4b written agreement__
```

Why does [p0] Koala get a visit? [p1] Because it's big. [p1b] It's got [p1c] 900 shops. [p2] In general, the largest merchants need an outside assessor, called a [p2b] Qualified Security Assessor, [p3] who writes a [p3b] Report on Compliance every year. [p4] There's a bakery next door that takes cards, too. [p5] It'll probably [p5b] check itself, [p6] and fill in a [p6b] Self-Assessment Questionnaire. [p6c] The rules are [p6d] the same for both. It's the proof that's different. [p7] And PCI DSS [p7b] doesn't decide who does which. [p8] [p8b] The card brands and the banks do. [o1] And if Koala pays another company to [o1b] handle its cards, [o2] it's [o2b] still responsible. [o3] It needs [o3b] a written agreement, [o4] and at least once [o4b] every 12 months, it has to check that the company still complies. [pause 0.8] [o5] The company can show that with its [o5b] Attestation of Compliance, which says how its own assessment came out. [sp] And look at [sp0] what we call that company. [sp1] Under PCI DSS, it's [sp1b] a service provider. [sp2] HIPAA called it [sp2b] a business associate, [sp3] and the GDPR called it [sp3b] a processor. One company can be all three, [sp4] and each one takes [sp4b] a written agreement.

## Back to the counter (recap)

```screen
# __@r0 Follow the number__, and then look around it
recap
- @r1 :file-signature: Whose rule is it? | @r1b __@r1c* The card brands'__, by contract
- @r2 :ban: What can't you keep? | @r2b __@r2c* Chip, stripe, code, and PIN__
- @r3 :network: What is in scope? | @r3b Card systems, and __@r3c* what is connected__
- @r4 :lock: Stored, or moving? | @r4b __@r4c* Requirement 3, or 4__
- @r5 :clipboard-check: Who proves it? | @r5b __@r5c* An assessor, or you__
```

So here's [r0] what to keep. [r1] It's [r1b] [r1c] a contract, and not a law. [r2] You can never keep [r2b] [r2c] what's in the chip or on the stripe, or the code, or the PIN. [r3] What's in scope is [r3b] the systems with card data, and [r3c] whatever's connected to them. [r4] [r4b] [r4c] Requirement 3 is for a number that's stored, and requirement 4 is for one that's moving. [r5] And whether you need [r5b] [r5c] an assessor is up to the card brands and your bank.

## Where to go next (outro)

[links] So the next time you tap a card, look for the tablet that's playing the music. [next] In the next video, there's no law and no contract. A board of directors asks its chief information security officer one short question, are we secure? Yes would be the wrong answer, and so would no. [date] See you there.
