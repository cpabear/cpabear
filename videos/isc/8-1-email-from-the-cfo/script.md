---
number: 8.1
title: The email from // the chief financial officer
subtitle: How to check a message that looks right
bear: fishing
spoken: shine
---

## Friday, 4:40 p.m. (hook)

```screen
# __@ti1* Social engineering__ is a trick on a person
cards h=250
- @a ![phishing] A message ;; "Please pay this today"
- @b ![phonecall] A phone call ;; "This is the help desk"
- @c ![open-door] A visitor at the door ;; "I forgot my badge"
--- @fri
# It is __@ti2 4:40 on a Friday__
[left 42]
image typing 1:1 w=460
[right]
big @fe Fern pays the bills // at Kodiak Corp.
text @img __@im2 An email__ comes in
--- @e1
# Would you __@ti3 send the money__?
[left 54]
doc New message ;; Friday, 4:40 p.m.
- @e1 From | __@e1b Dana Brook, CFO__
- @e2 For | __@e2b The building in Ohio__
- @e3 Amount | __@e3b $86,000__
- @e4 By | __@e4b 5 p.m. today__
text @oh Fern has heard // __@oh2 about Ohio__, too
[right]
image boss 1:1 w=390
text @dep "It depends on the email" // __@dep2=yellow is the trap__
```

Some attacks don't break into a computer at all. They trick a person. That's called [ti1] social engineering. It can be [a] a message, [b] a phone call, [c] or somebody at the front door who forgot their badge. Here's one. [pause 0.8] [fri] It's [ti2] 4:40 on a Friday, and Fern already has one arm in her coat. [fe] She pays the bills at Kodiak Corp. [img] Then [im2] an email comes in. [e1] It's from [e1b] Dana Brook, the chief financial officer. [e2] Kodiak's buying [e2b] a building in Ohio, [e3] the deposit's [e3b] $86,000, [e4] and it has to go out [e4b] before 5. [oh] Fern's heard people talking [oh2] about Ohio. So would you [ti3] send the money? [pause 1.5] [dep] If you're thinking that it depends on the email, [dep2] that's the trap. [title] In this video, we'll find [signs] everything that's wrong with this one. Then we'll [real] take all of those clues away, and find [control] the control that still works. [pause 0.8] After that, [doors] we'll get to the tricks that don't need a message.

## Read it the way Fern would (signs)

```screen
# __@ti1 Two things are wrong__, and __@ti0=yellow three are strange__
svg h=610
<rect x="0" y="0" width="900" height="600" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" />
<rect data-at="a1" data-fx="sweep" data-hide="1" x="43" y="119.4" width="639.8" height="14.8" fill="var(--marker)" />
<rect data-at="a2" data-fx="sweep" data-hide="1" x="43" y="293.4" width="682.8" height="14.8" fill="var(--marker)" />
<rect data-at="a3" data-fx="sweep" data-hide="1" x="43" y="361.4" width="504.3" height="14.8" fill="var(--marker)" />
<rect data-at="a4" data-fx="sweep" data-hide="1" x="43" y="429.4" width="604.3" height="14.8" fill="var(--marker)" />
<rect data-at="a5" data-fx="sweep" data-hide="1" x="43" y="497.4" width="494.9" height="14.8" fill="var(--marker)" />
<g style="font-family:'Source Serif 4',serif"><text x="48" y="78" font-weight="500">Dana Brook, chief financial officer</text><path class="gr" d="M48 168H852" /><text x="48" y="238">Fern, we're buying the building in Ohio.</text><text x="48" y="132" class="ax"><tspan data-at="a1" data-fx="ink" data-hide="1">dana.brook&#64;kodiak-finance.example</tspan></text><text x="48" y="306">The deposit is $86,000, to a new account.</text><text x="48" y="374">Please send it today, before 5.</text><text x="48" y="442">It isn't public, so keep it to yourself.</text><text x="48" y="510">I'm in meetings, so don't call.</text></g>
<g data-at="a1b!" data-fx="fade"><text x="980" y="106" font-weight="500">The real ones end in</text><text x="980" y="158">&#64;kodiak.example</text></g>
<g data-at="a2b!" data-fx="fade"><text x="980" y="306" font-weight="500">An account it has never paid</text></g>
<g data-at="a3!+0.3" data-fx="fade"><text x="980" y="374" font-weight="500">Hurry</text></g>
<g data-at="a4!+0.3" data-fx="fade"><text x="980" y="442" font-weight="500">Keep it a secret</text></g>
<g data-at="a5!+0.3" data-fx="fade"><text x="980" y="510" font-weight="500">And don't call</text></g>
--- @st
# Three things would stop this, and __@ti2=yellow it rules out all three__
cards h=250
- @b3 ![calendar] __@b3b Wait until Monday__ ;; But it has to be today
- @b4 ![team] __@b4b Ask somebody__ ;; But it's a secret
- @b5 ![phonecall] __@b5b Pick up the phone__ ;; But Dana's in meetings
```

Here's the whole thing. Let's go through it line by line. [pause 1.5] Start with the address. [a1] The name's right. But everybody at Kodiak has an address [a1b] that ends in {kodiak.example|kodiak dot example}, and this one ends in something else. [a2] Then there's the bank account. Kodiak has [a2b] never paid it before. [ti1] Now look at the last three lines. [a3] It has to be today. [a4] Don't tell anybody. [a5] And don't call me. [ti0] None of those is strange by itself. Bosses are busy, and some deals are secret. [st] But think about what would stop this. Fern could [b3] [b3b] wait until Monday, [b4] or [b4b] ask somebody, [b5] or [b5b] pick up the phone, and it'd be over in two minutes. Those are the three things that [ti2] the email asks her not to do.

## Who is it aimed at? (names)

```screen
# __@ti1 Who does it go to?__ That decides the name
svg h=366
<g data-at="p1" data-fx="fade"><icon name="user" x="224" y="0" size="52" /><icon name="user" x="128" y="80" size="52" /><icon name="user" x="192" y="80" size="52" /><icon name="user" x="256" y="80" size="52" /><icon name="user" x="320" y="80" size="52" /><icon name="user" x="32" y="160" size="52" /><icon name="user" x="96" y="160" size="52" /><icon name="user" x="160" y="160" size="52" /><icon name="user" x="224" y="160" size="52" /><icon name="user" x="288" y="160" size="52" /><icon name="user" x="352" y="160" size="52" /><icon name="user" x="416" y="160" size="52" /><text x="224" y="300" text-anchor="middle" font-weight="500" style="font-size:44px" hl="p1*">Phishing</text><text x="224" y="356" text-anchor="middle" class="ax" data-at="p1b">To everybody</text></g>
<g data-at="p2" data-fx="fade"><icon name="user" x="810" y="0" size="52" class="gray" /><icon name="user" x="714" y="80" size="52" class="gray" /><icon name="user" x="778" y="80" size="52" class="gray" /><icon name="user" x="842" y="80" size="52" class="gray" /><icon name="user" x="906" y="80" size="52" class="gray" /><icon name="user" x="618" y="160" size="52" class="gray" /><icon name="user" x="682" y="160" size="52" /><icon name="user" x="746" y="160" size="52" class="gray" /><icon name="user" x="810" y="160" size="52" class="gray" /><icon name="user" x="874" y="160" size="52" class="gray" /><icon name="user" x="938" y="160" size="52" class="gray" /><icon name="user" x="1002" y="160" size="52" class="gray" /><text x="810" y="300" text-anchor="middle" font-weight="500" style="font-size:44px" hl="p2*">Spear phishing</text><text x="810" y="356" text-anchor="middle" class="ax" data-at="p2b">To one person, with details</text></g>
<g data-at="p3" data-fx="fade"><icon name="user" x="1366" y="0" size="52" /><icon name="user" x="1270" y="80" size="52" class="gray" /><icon name="user" x="1334" y="80" size="52" class="gray" /><icon name="user" x="1398" y="80" size="52" class="gray" /><icon name="user" x="1462" y="80" size="52" class="gray" /><icon name="user" x="1174" y="160" size="52" class="gray" /><icon name="user" x="1238" y="160" size="52" class="gray" /><icon name="user" x="1302" y="160" size="52" class="gray" /><icon name="user" x="1366" y="160" size="52" class="gray" /><icon name="user" x="1430" y="160" size="52" class="gray" /><icon name="user" x="1494" y="160" size="52" class="gray" /><icon name="user" x="1558" y="160" size="52" class="gray" /><text x="1366" y="300" text-anchor="middle" font-weight="500" style="font-size:44px" hl="p3*">Whaling</text><text x="1366" y="356" text-anchor="middle" class="ax" data-at="p3b">To somebody at the top</text></g>
--- @wh
# The trap: __@ti2=yellow to the boss__, or from the boss?
buckets h=250
- @w1 ![boss] Whaling
  - @w1 It __@w1b goes to the boss__
- @w2 ![typing] Fern's email
  - @w2 It __@w2b says it's from the boss__
--- @b1
# Then ask __@ti3 what it wants__
[left 38]
image bills 1:1 w=440
[right]
list plain
- @b3 It pretends to be // __@b3b a boss or a supplier__
- @b2 It wants __@b2b money sent__, // or bank details changed
big @b4 __@b4b* Business email compromise__
```

There's a name for this, and there are a few more that sound just like it. [ti1] [p1] Phishing is the big net. The same message goes out [p1b] to a huge number of people, and only a few of them have to believe it. [p2] Spear phishing goes to [p2b] one person, or one company, and it uses real details. This one knew Fern's name, and it knew about Ohio. [p3] And whaling is spear phishing that's aimed at [p3b] somebody at the top. [wh] That's the one that [ti2] catches people on the exam. [w1] A whaling email goes [w1b] to the boss. [w2] Fern's email only says that it's [w2b] from the boss. [b1] So look at [ti3] what it wants. [b3] If a message pretends to be [b3b] an executive or a supplier, [b2] and it wants [b2b] money sent, or bank details changed, [b4] that's [b4b] business email compromise. That's Fern's.

## Take the clues away (real)

```screen
# Now it comes from __@ti1=yellow Dana's real mailbox__
svg h=520
<g data-at="k0" data-fx="fade"><rect x="0" y="0" width="900" height="504" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" /><g style="font-family:'Source Serif 4',serif"><text x="48" y="78" font-weight="500">Dana Brook, chief financial officer</text><text x="48" y="132" class="ax">dana.brook&#64;kodiak.example</text><path class="gr" d="M48 168H852" /><text x="48" y="238" class="ax">For</text><text x="300" y="238">The building in Ohio</text><text x="48" y="306" class="ax">Amount</text><text x="300" y="306">$86,000</text><text x="48" y="374" class="ax">By</text><text x="300" y="374">The end of the month</text><text x="48" y="442" class="ax">Questions</text><text x="300" y="442" hl="k4">Call me</text></g></g>
<g data-at="k1!" data-fx="fade"><text x="980" y="132" font-weight="500" hl="k1+0.3">The right address</text></g><g data-at="k1b!" data-fx="fade"><text x="980" y="238" font-weight="500" hl="k1b+0.3">It sounds like Dana</text></g><g data-at="k2!" data-fx="fade"><text x="980" y="374" font-weight="500" hl="k2+0.3">No rush</text></g><g data-at="k3!" data-fx="fade"><text x="980" y="442" font-weight="500" hl="k3+0.3">No secret</text></g><g data-at="k5!" data-fx="fade"><text x="980" y="306" font-weight="500" hl="k5+0.3=yellow">Nothing to mark</text></g>
--- @r0
# She writes back, and __@ti2=yellow the attacker answers__
svg h=340
<g data-at="r1" data-fx="fade"><picture name="typing" x="190" y="230" width="230" height="230" /><text x="190" y="284" text-anchor="middle" font-weight="500">Fern</text><text x="190" y="328" text-anchor="middle" class="ax">"Is this really you?"</text></g>
<road y="120" from="340" to="660" data-at="r1b" /><g data-at="r1b" data-fx="fade"><picture name="envelope" x="810" y="230" width="210" height="210" /><text x="810" y="284" text-anchor="middle" font-weight="500">Dana's mailbox</text></g>
<road y="120" from="950" to="1270" data-at="r2" /><g data-at="r3!" data-fx="fade"><picture name="laptop-thief" x="1430" y="230" width="240" height="230" /><text x="1430" y="284" text-anchor="middle" font-weight="500">The attacker</text><text x="1430" y="328" text-anchor="middle" class="ax">"Yes, it's me"</text></g>
--- @c1
# She calls __@ti3* the number already on file__
svg h=340
<g data-at="c1" data-fx="fade"><picture name="phonecall" x="190" y="230" width="230" height="230" /><text x="190" y="284" text-anchor="middle" font-weight="500">Fern calls</text></g>
<text data-at="c1b!" data-fx="fade" x="810" y="80" text-anchor="middle" class="ax">A number Kodiak Corp. already had</text>
<road y="130" from="340" to="1270" class="green" data-at="c2" /><g data-at="c2" data-fx="fade"><picture name="boss" x="1430" y="230" width="240" height="230" /><text x="1430" y="284" text-anchor="middle" font-weight="500">The real Dana</text></g><text data-at="c3!" data-fx="fade" x="1430" y="328" text-anchor="middle" class="ax">"What deposit?"</text>
```

Now let's make it harder. [k0] Say that somebody's broken into [ti1] Dana's real mailbox. [k1] So the address is right. [k1b] It even sounds like Dana, because they can read everything that Dana ever sent. [k2] There's no rush, [k3] and there's no secret. [k4] It even says that she can call. What would you mark now? [pause 0.8] [k5] There's nothing to mark. [r0] But say that Fern has a funny feeling about it. [r1] She writes back, and asks, is this really you? [r1b] And who gets that? [r2] [r3] The person who's sitting in Dana's mailbox. [ti2] They say, yes, it's me. [c1] Or she picks up the phone. [c1b] She doesn't use a number from the email. She uses [ti3] the one that Kodiak already had. [c2] That one rings on Dana's desk, [c3] and Dana says, what deposit?

## A call, a text, or a video (ways)

```screen
# The same request can come __@ti1 any way it likes__
cards h=250
- @w1 ![phishing] An email ;; __@w1b Phishing__
- @w2 ![phonecall] A phone call ;; __@w2b* Vishing__
- @w3 ![smartphone] A text message ;; __@w3b* Smishing__
--- @pre
# The story itself is called __@ti2* pretexting__
[left 38]
image office 1:1 w=440
[right]
big @pr1 A building in Ohio
list plain
- @pr2 It's there to __@pr2b win your trust__
- @pr3 Somebody __@pr3b made it up__
--- @w4
# Three people on a video call __@ti3 say go ahead__
[left 56]
svg h=424 w=880
<g data-at="vid" data-fx="fade"><rect x="0" y="0" width="880" height="420" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" /><text x="40" y="68" font-weight="500">Ohio, the deposit</text></g>
<g data-at="vd" data-fx="fade"><rect x="40" y="104" width="250" height="210" rx="8" fill="var(--building)" /><icon name="user-round" x="165" y="146" size="124" /><text x="165" y="370" text-anchor="middle">Dana</text></g>
<g data-at="f1!+0" data-fx="fade"><circle cx="262" cy="132" r="28" fill="var(--quiet)" /><path d="M251.4 121.4L272.6 142.6M272.6 121.4L251.4 142.6" stroke="#ffffff" stroke-width="5.6" stroke-linecap="round" /></g>
<g data-at="vl" data-fx="fade"><rect x="315" y="104" width="250" height="210" rx="8" fill="var(--building)" /><icon name="user-round" x="440" y="146" size="124" /><text x="440" y="370" text-anchor="middle">Legal</text></g>
<g data-at="f1!+0.35" data-fx="fade"><circle cx="537" cy="132" r="28" fill="var(--quiet)" /><path d="M526.4 121.4L547.6 142.6M547.6 121.4L526.4 142.6" stroke="#ffffff" stroke-width="5.6" stroke-linecap="round" /></g>
<g data-at="vl" data-fx="fade"><rect x="590" y="104" width="250" height="210" rx="8" fill="var(--building)" /><icon name="user-round" x="715" y="146" size="124" /><text x="715" y="370" text-anchor="middle">Legal</text></g>
<g data-at="f1!+0.7" data-fx="fade"><circle cx="812" cy="132" r="28" fill="var(--quiet)" /><path d="M801.4 121.4L822.6 142.6M822.6 121.4L801.4 142.6" stroke="#ffffff" stroke-width="5.6" stroke-linecap="round" /></g>
[right]
big @vid Tuesday: a video call
text @f1 __@f1b=yellow None of them is real__
--- @df
# AI made them: that is __@ti4* a deepfake__
[left 42]
image deepfake-call 1:1 w=500
[right]
list plain
- @g1 Could you train Fern // to spot it? __@g1b Maybe__
- @g2 A good one can __@g2b=yellow get past anybody__
- @f2 So don't ask her // to look harder
- @f3 __@f3b* The number on file__ // still reaches the real Dana
--- @ar
# It happened to __@ti5 a real company__
[left 38]
big @ar4 ((@ar4b=black $25 million))
text @ar4 About what the firm lost
[right]
list plain
- @ar1 __@ar1b Arup__, an engineering firm ;; It went to the Hong Kong police in January 2024
- @ar2 A video call with __@ar2b a fake CFO__ ;; The other faces were made by AI, too
- @ar3 The money went to __@ar3b five bank accounts__
small Source: CFO Dive, May 2024
```

[ti1] [w1] It doesn't have to be [w1b] an email. On Monday, they try again, [w2] and this time the phone rings. That's [w2b] vishing, which is short for voice phishing. [w3] If it's a text message, it's [w3b] smishing. [pre] And the story that goes with it, [pr1] about a building in Ohio, [pr2] is there to [pr2b] win your trust. [pr3] [pr3b] Making up a story like that is called [ti2] pretexting. [w4] Then there's the video call. [vid] On Tuesday, Fern joins one. [vd] Dana's there, [vl] with two people from the legal department, and all three of them [ti3] tell her to go ahead. [f1] [f1b] None of them is real. [df] They were made by AI, and that's called [ti4] a deepfake. [g1] Could you train Fern to spot it? [g1b] Maybe. [g2] But a good one can [g2b] get past anybody. [f2] So don't make her look harder. [f3] [f3b] The number on file still goes to the real Dana. [pause 0.8] [ar] And this has happened to [ti5] a real company. [ar1] In January 2024, an engineering firm called [ar1b] Arup told the Hong Kong police about a fraud. [ar2] Somebody on its staff had joined a video call with [ar2b] a fake chief financial officer. The other people on the call were made by AI, too. [ar3] So they sent money to [ar3b] five different bank accounts. [ar4] In all, it was about [ar4b] $25 million.

## Three checks before the money moves (control)

```screen
# Stop asking __@ti1=yellow whether it looks real__
buckets h=250
- @o1 ![magnifier] The old question
  - @o1 Does this message __@o1b look real__?
- @o2 ![cash] The better one
  - @o2 What does it __@o2b* want__?
--- @q1
# Three checks, __@ti2 whoever it is from__
fork
- @q1 __@q1b A new account__, or a rush? | @q1+0.6 No > Pay it the usual way
- @q2 Did somebody call __@q2b the number on file__? | @q2+0.6 No > Call it first
- @q3 Did __@q3b a second person__ approve it? | @q3+0.6 No > Wait for one
- @q4 (end) Now it can go
--- @tr
# Training helps, but __@ti3 it isn't enough__
[left 42]
image security-training-room 1:1 w=500
[right]
list plain
- @tr1 People learn to __@tr1b notice these__, // and to report them
- @tr2 But it only works if Fern is // __@tr2b=yellow right every time__
- @tr3 The call works // __@tr3b* on the day that she isn't__
```

So here's what Kodiak should do. [o1] It stops asking whether the message [ti1] [o1b] looks real, [o2] and it asks what the message [o2b] wants. [q1] If the money's going to [q1b] somebody new, or the bank account has changed, or it's a wire that can't wait, it goes down this path. It [ti2] doesn't matter who it's from. [q2] Somebody calls, at [q2b] a number that Kodiak had before the message came. [q3] [q3b] A second person has to approve it. [q4] And then it can go. That takes ten minutes. [tr] Training [ti3] still matters, [tr1] because it's how people learn to [tr1b] notice these, and to report them. [tr2] But training only works if Fern's [tr2b] right every time. [tr3] This works [tr3b] on the day that she isn't.

## Now check that they do it (evidence)

```screen
# Kodiak Corp. says that it __@ti1 calls back every time__
[left 38]
image analysis-review-list 1:1 w=450
[right]
big @m0 How would you check?
list plain
- @ma A list of the calls ;; Shows only __@mab=yellow the calls that somebody made__
- @m3 A list of __@m3b* the changed bank accounts__ ;; Shows the one that nobody called about
--- @four
# Four suppliers got __@ti2 a new bank account__
table Supplier | <Who Kodiak Corp. called | <Where the number came from
- @four Evergreen Supply | <@t1 __@t1b Billing office__ | <@t1c __@t1d Supplier file__
- @four Maple Print | <@m2 __@m2a The owner__ | <@m2 The supplier's __@m2b=yellow email__
- @four Cub Motors Inc. | <@t3 __@t3b Billing office__ | <@t3c __@t3d Supplier file__
- @four Ridge Tools | <@m1 __@m1b=yellow Nobody__ | <
--- @why
# The callback __@ti3=yellow that checked nothing__
svg h=340
<g><picture name="phonecall" x="190" y="230" width="230" height="230" /><text x="190" y="284" text-anchor="middle" font-weight="500">Somebody calls</text></g>
<road y="120" from="340" to="1270" data-at="y1" />
<text data-at="y1" x="810" y="80" text-anchor="middle" class="ax">The number in the email</text>
<g data-at="y2!" data-fx="fade"><picture name="laptop-thief" x="1430" y="230" width="240" height="230" /><text x="1430" y="284" text-anchor="middle" font-weight="500">The attacker</text><text x="1430" y="328" text-anchor="middle" class="ax">"Yes, that's right"</text></g>
```

Now you're the auditor. Kodiak says that it [ti1] calls back every time. [m0] How do you check? [ma] If you ask for a list of the calls, you'll get [mab] the calls that somebody made. [m3] So start from the other end. Ask the system for [m3b] every bank account that was added or changed, and find out what happened with each one. [four] Here are [ti2] four. Two of them should bother you. Which two? [pause 0.8] Take them one at a time. [t1] For Evergreen Supply, Kodiak called [t1b] the billing office. [t1c] The number came from [t1d] the supplier file, so Kodiak had it before the message came. That one's fine. [t3] Cub Motors is [t3b] fine, too, [t3c] [t3d] for the same reason. [pause 0.8] [m1] Ridge Tools is the easy one. [m1b] Nobody called. [m2] And the other one is Maple Print. [m2a] Somebody did call, and somebody said yes. But the number [m2b] came out of the email. [why] [y1] So whoever wrote the email [y2] [ti3] might have picked up the phone, too.

## Tricks that need no message (doors)

```screen
# __@ti1* Tailgating__: in behind somebody with a badge
svg h=400
<g data-at="d1" data-fx="fade"><icon name="user-round" x="800" y="0" size="130" /><picture name="id-badge" x="800" y="316" width="170" height="170" /><text x="800" y="372" text-anchor="middle" font-weight="500">Has a badge</text></g>
<road y="64" from="910" to="1230" data-at="d1+0.5" />
<g data-at="d2" data-fx="fade"><icon name="user-round" x="280" y="0" size="130" class="gray" /><picture name="hot-coffee" x="280" y="316" width="190" height="170" /><text x="280" y="372" text-anchor="middle" font-weight="500" hl="d2b=yellow">Two coffees, and no badge</text></g>
<road y="64" from="390" to="690" data-at="d2b" />
<picture name="open-door" x="1400" y="320" width="310" height="320" /><text x="1400" y="372" text-anchor="middle" font-weight="500">The staff door</text>
--- @man
# __@ti2* A mantrap__ lets in one person at a time
svg h=400
<rect x="560" y="0" width="560" height="320" fill="var(--building)" />
<path d="M560 0V320" stroke="var(--green)" stroke-width="14" fill="none" /><path d="M1120 0V320" stroke="var(--green)" stroke-width="14" fill="none" />
<text x="560" y="372" text-anchor="middle" font-weight="500">First door</text><text x="1120" y="372" text-anchor="middle" font-weight="500">Second door</text>
<icon name="user-round" x="280" y="100" size="130" class="gray" data-at="mn2" />
<icon name="user-round" x="840" y="100" size="130" data-at="mn2" />
<text x="280" y="290" text-anchor="middle" class="ax" data-at="mn2">Waits outside</text><text x="840" y="290" text-anchor="middle" class="ax" data-at="mn2">One at a time</text><text x="1400" y="190" text-anchor="middle" font-weight="500">The office</text>
--- @ph
# Three more that __@ti3 need no password__
cards h=250
- @s1 ![watching-the-provider] __@s1b* Shoulder surfing__ ;; Watching while you type
- @s2 ![garbage-truck] __@s2b* Dumpster diving__ ;; Going through the trash
- @s3 ![laptop-thief] __@s3b* Device theft__ ;; Walking off with a laptop
--- @ct
# Match __@ti4 each trick to its control__
table The trick | What answers it
- @m0 Tailgating | @m0 __@m0b A mantrap, or a guard__
- @m1 Shoulder surfing | @m1 __@m1b A privacy screen, and a clean desk__
- @m2 Dumpster diving | @m2 __@m2b Shred the paper, and wipe old drives__
- @m3 Device theft | @m3 __@m3b Encrypt the laptop__
--- @us
# __@ti5* Baiting__: something left where you'll find it
[left 40]
svg h=400 w=640
<g><rect x="60" y="130" width="330" height="140" rx="22" fill="var(--green)" /><rect x="390" y="150" width="130" height="100" rx="4" fill="var(--quiet)" /><rect x="430" y="172" width="22" height="18" fill="#ffffff" /><rect x="430" y="210" width="22" height="18" fill="#ffffff" /><rect x="110" y="160" width="220" height="80" rx="6" fill="#ffffff" /><text data-at="u1" x="220" y="213" text-anchor="middle" font-weight="500">Payroll</text></g>
[right]
list plain
- @u0 A USB drive in the parking lot
- @u2 Somebody __@u2b gets curious__, // and plugs it in
- @u3 Now there is __@u3b=yellow malware__ // on their computer
```

Fern's trick came by email. But some tricks just walk in. [d1] Say that it's morning, and somebody opens the staff door with a badge. [d2] Right behind them, there's a stranger [d2b] with two coffees and no badge. So they hold the door. That's called [ti1] tailgating, or piggybacking. [man] Some offices stop it with [ti2] a mantrap. That's a small space with two doors, [mn2] and only one person gets through at a time. [pause 0.8] [ph] Here are [ti3] three more. [s1] Somebody watches while Fern types her password. That's [s1b] shoulder surfing. [s2] Somebody goes through the trash behind the building, and finds a list of suppliers and their bank accounts. That's [s2b] dumpster diving. [s3] And somebody walks off with a laptop. That's [s3b] device theft. [ct] The exam likes to have you [ti4] match each trick to its control. [m0] For tailgating, it's [m0b] the mantrap, or a guard. [m1] For shoulder surfing, [m1b] a privacy screen, and a clean desk. [m2] For dumpster diving, [m2b] shred the paper, and wipe the old drives. [m3] And for a stolen laptop, it's [m3b] encryption. Then they have your laptop, but they can't read what's on it. [pause 0.8] [us] The last one is lying on the ground. [u0] There's a USB drive in the parking lot, [u1] and it says Payroll on it. [u2] Somebody [u2b] gets curious, and plugs it in. [u3] Now there's [u3b] malware on their computer. That's [ti5] baiting.

## When nobody falls for anything (trap)

```screen
# Right address, __@ti1=yellow wrong website__
[left 40]
image switched-road-sign 1:1 w=480
[right]
list plain
- @g1 Fern types // __@g1b the bank's real address__
- @g2 She lands on __@g2b=yellow a fake site__
- @g3 And it __@g3b takes her password__
--- @dn
# __@ti2* Pharming__ changes the lookup
svg h=356
<g data-at="dn1"><picture name="typing" x="190" y="240" width="240" height="240" /><text x="190" y="296" text-anchor="middle" font-weight="500">The name</text><text x="190" y="342" text-anchor="middle" class="ax">What Fern types</text></g>
<road y="120" from="350" to="650" data-at="dn2" />
<g data-at="dn2" data-fx="fade"><picture name="two-address-books" x="840" y="240" width="300" height="240" /><text x="840" y="296" text-anchor="middle" font-weight="500" hl="dn3">Domain name system</text><text x="840" y="342" text-anchor="middle" class="ax">DNS: a name becomes a number</text></g>
<road y="120" from="1020" to="1270" data-at="dn4" />
<g data-at="dn4" data-fx="fade"><picture name="servers" x="1430" y="240" width="240" height="240" /><text x="1430" y="296" text-anchor="middle" font-weight="500" hl="dn4b=yellow">The wrong number</text><text x="1430" y="342" text-anchor="middle" class="ax">So, the wrong server</text></g>
--- @df2
# There is __@ti3=yellow no bad link to notice__
list ticks
- @x1 Limit who can __@x1b change those records__
- @x2 Have the system __@x2b check that an answer is genuine__
- @x3 Stop when the browser __@x3b warns about the certificate__
--- @lk
# __@ti4* A watering hole__ is a real site that infects you
[left 40]
image lake 1:1 w=480
[right]
list plain
- @v1 The accountants visit // __@v1b the same website__ every week
- @v2 An attacker __@v2b=yellow breaks into it__, // and waits
- @v3 An __@v3b out-of-date browser__ gets infected
- @v4 So __@v4b* keep browsers up to date__
```

Two attacks are harder to see, because the victim does nothing wrong. [g1] Fern types in [g1b] the address of Kodiak's bank. She types it correctly. [g2] And she still lands on [g2b] a fake site, [ti1] [g3] which [g3b] takes her password. How? [dn] [dn1] You type a name, [dn2] and your computer looks up the number that goes with it, like in a phone book. That's called the [dn3] domain name system, or {DNS|D N S}. [dn4] Somebody changed the entry, so the name now leads to [dn4b] the wrong number. That's [ti2] pharming, spelled with a P and an H. [df2] So don't tell Fern to look out for bad links, because [ti3] there wasn't one. Protect the lookup. [x1] Limit who can [x1b] change those records. [x2] Have the system [x2b] check that each answer is genuine. [x3] And if the browser [x3b] warns you about a site's certificate, stop there. [pause 0.8] [lk] In the other attack, the website is real. [v1] Say that all of Kodiak's accountants visit [v1b] the same website every week. [v2] An attacker [v2b] breaks into that website, and waits for them. [v3] Anybody who comes by with [v3b] an out-of-date browser gets infected. That's [ti4] a watering hole attack, like an animal that waits where the others come to drink. [v4] So [v4b] keep the browsers up to date.

## Put the names in order (recap)

```screen
# __@ti1 Who it goes to__, who it pretends to be, and how
recap
- @r1 :users: To everybody | @r1 __@r1b* Phishing__
- @r2 :user: To one person, with details | @r2 __@r2b* Spear phishing__
- @r3 :crown: To somebody at the top | @r3 __@r3b* Whaling__
- @r4 :banknote: From a boss or a supplier, for money | @r4 __@r4b* Business email compromise__
- @r5 :phone: By phone, by text, or on video | @r5 __@r5b* Vishing, smishing, or a deepfake__
- @r6 :phone-call: What still works | @r6 __@r6b A call to the number on file__
--- @z0
# And the ones with __@ti2 no message at all__
recap
- @z1 :door-open: In behind somebody | @z1 __@z1b* Tailgating__
- @z2 :eye: Over your shoulder | @z2 __@z2b* Shoulder surfing__
- @z3 :trash-2: Through the trash | @z3 __@z3b* Dumpster diving__
- @z4 :usb: Left where you'll find it | @z4 __@z4b* Baiting__
- @z5 :signpost: Right address, wrong site | @z5 __@z5b* Pharming__
- @z6 :globe: A real site that infects you | @z6 __@z6b A watering hole__
```

So when you get one of these, sort it out in this order. [ti1] Who does it go to? [r1] Everybody is [r1b] phishing. [r2] One person, with real details, is [r2b] spear phishing. [r3] And if that person's at the top, it's [r3b] whaling. [r4] Then, who does it pretend to be, and what does it want? A boss or a supplier who wants money moved is [r4b] business email compromise. [r5] Then look at how it came, because a call, a text, and a fake video [r5b] each have a name of their own. [r6] And for all of them, somebody calls [r6b] a number that you already had. [pause 0.8] [z0] Then there are the ones with [ti2] no message. [z1] In behind somebody is [z1b] tailgating. [z2] Over your shoulder is [z2b] shoulder surfing. [z3] Through the trash is [z3b] dumpster diving. [z4] Left on the ground is [z4b] baiting. [z5] The wrong site at the right address is [z5b] pharming. [z6] And a real site that infects you is [z6b] a watering hole.

## Where to go next (outro)

[links] So when somebody wants money moved, don't study the message. Pick up the phone. [next] In the next video, nobody asks for anything. There's one office with six computers, and something on them that shouldn't be there. We'll see how it got in, four different ways, and how far it went each time.
