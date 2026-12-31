---
number: 8.1
title: The email from // the chief financial officer
subtitle: How to check a message that looks right
bear: fishing
question: MCQ-ISC-00459
---

## Friday, 4:40 p.m. (hook)

```screen
# Would you send the money?
[left 50]
doc New message ;; Friday, 4:40 p.m.
- @e1 From | Dana Brook, CFO
- @e2 For | The building in Ohio
- @e3 Amount | $86,000
- @e4 By | 5 p.m. today
[right]
image @img mailbox 1:1 w=430
```

It's 4:40 on a Friday, and Fern already has one arm in her coat. [img] She pays the bills at Kodiak Corp. Then an email comes in. [e1] It's from Dana Brook, the chief financial officer. [e2] Kodiak's buying a building in Ohio, [e3] the deposit's $86,000, [e4] and it has to go out before 5. Fern's heard people talking about Ohio. So would you send the money? [pause 1.5] If you're thinking that it depends on the email, that's the trap. [title] In this video, we'll find everything that's wrong with this one. Then we'll take all of those clues away, and find the control that still works.

## Read it the way Fern would (signs)

```screen
# What bothers you about this one?
svg h=610
<rect x="0" y="0" width="900" height="600" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" />
<rect data-at="a1" data-fx="sweep" data-hide="1" x="43" y="119.4" width="639.8" height="14.8" fill="var(--marker)" />
<rect data-at="a2" data-fx="sweep" data-hide="1" x="43" y="293.4" width="682.8" height="14.8" fill="var(--marker)" />
<rect data-at="a3" data-fx="sweep" data-hide="1" x="43" y="361.4" width="504.3" height="14.8" fill="var(--marker)" />
<rect data-at="a4" data-fx="sweep" data-hide="1" x="43" y="429.4" width="604.3" height="14.8" fill="var(--marker)" />
<rect data-at="a5" data-fx="sweep" data-hide="1" x="43" y="497.4" width="494.9" height="14.8" fill="var(--marker)" />
<g style="font-family:'Source Serif 4',serif"><text x="48" y="78" font-weight="500">Dana Brook, chief financial officer</text><path class="gr" d="M48 168H852" /><text x="48" y="238">Fern, we're buying the building in Ohio.</text><text x="48" y="132" class="ax"><tspan data-at="a1" data-fx="ink" data-hide="1">dana.brook&#64;kodiak-finance.example</tspan></text><text x="48" y="306">The deposit is $86,000, to a new account.</text><text x="48" y="374">Please send it today, before 5.</text><text x="48" y="442">It isn't public, so keep it to yourself.</text><text x="48" y="510">I'm in meetings, so don't call.</text></g>
<g data-at="a1!+0.3" data-fx="fade"><text x="980" y="132" font-weight="500">Not a Kodiak address</text></g>
<g data-at="a2!+0.3" data-fx="fade"><text x="980" y="306" font-weight="500">A bank account it has never paid</text></g>
<g data-at="b3!" data-fx="fade"><text x="980" y="374" font-weight="500">So she can't wait</text></g>
<g data-at="b4!" data-fx="fade"><text x="980" y="442" font-weight="500">So she can't ask</text></g>
<g data-at="b5!" data-fx="fade"><text x="980" y="510" font-weight="500">So she can't call</text></g>
```

Here's the whole thing. Before I say anything, read it, and see what bothers you. [pause 6] Start with the address. [a1] The name's right. But everybody at Kodiak has an address that ends in {kodiak.example|kodiak dot example}, and this one ends in something else. [a2] Then there's the bank account. Kodiak has never paid it before. Now look at the last three lines. [a3] It has to be today. [a4] Don't tell anybody. [a5] And don't call me. None of those is strange by itself. Bosses are busy, and some deals are secret. But think about what would stop this. Fern could [b3] wait until Monday, [b4] or ask somebody, [b5] or pick up the phone, and it'd be over in two minutes. Those are the three things that the email asks her not to do.

## Who is it aimed at? (names)

```screen
# To the boss, or from the boss?
svg h=366
<g data-at="p1" data-fx="fade"><icon name="user" x="224" y="0" size="52" /><icon name="user" x="128" y="80" size="52" /><icon name="user" x="192" y="80" size="52" /><icon name="user" x="256" y="80" size="52" /><icon name="user" x="320" y="80" size="52" /><icon name="user" x="32" y="160" size="52" /><icon name="user" x="96" y="160" size="52" /><icon name="user" x="160" y="160" size="52" /><icon name="user" x="224" y="160" size="52" /><icon name="user" x="288" y="160" size="52" /><icon name="user" x="352" y="160" size="52" /><icon name="user" x="416" y="160" size="52" /><text x="224" y="300" text-anchor="middle" font-weight="500" style="font-size:44px">Phishing</text><text x="224" y="356" text-anchor="middle" class="ax">To everybody</text></g>
<g data-at="p2" data-fx="fade"><icon name="user" x="840" y="0" size="52" class="gray" /><icon name="user" x="744" y="80" size="52" class="gray" /><icon name="user" x="808" y="80" size="52" class="gray" /><icon name="user" x="872" y="80" size="52" class="gray" /><icon name="user" x="936" y="80" size="52" class="gray" /><icon name="user" x="648" y="160" size="52" class="gray" /><icon name="user" x="712" y="160" size="52" /><icon name="user" x="776" y="160" size="52" class="gray" /><icon name="user" x="840" y="160" size="52" class="gray" /><icon name="user" x="904" y="160" size="52" class="gray" /><icon name="user" x="968" y="160" size="52" class="gray" /><icon name="user" x="1032" y="160" size="52" class="gray" /><text x="840" y="300" text-anchor="middle" font-weight="500" style="font-size:44px">Spear phishing</text><text x="840" y="356" text-anchor="middle" class="ax">To one person, by name</text></g>
<g data-at="p3" data-fx="fade"><icon name="user" x="1456" y="0" size="52" /><icon name="user" x="1360" y="80" size="52" class="gray" /><icon name="user" x="1424" y="80" size="52" class="gray" /><icon name="user" x="1488" y="80" size="52" class="gray" /><icon name="user" x="1552" y="80" size="52" class="gray" /><icon name="user" x="1264" y="160" size="52" class="gray" /><icon name="user" x="1328" y="160" size="52" class="gray" /><icon name="user" x="1392" y="160" size="52" class="gray" /><icon name="user" x="1456" y="160" size="52" class="gray" /><icon name="user" x="1520" y="160" size="52" class="gray" /><icon name="user" x="1584" y="160" size="52" class="gray" /><icon name="user" x="1648" y="160" size="52" class="gray" /><text x="1456" y="300" text-anchor="middle" font-weight="500" style="font-size:44px">Whaling</text><text x="1456" y="356" text-anchor="middle" class="ax">To the person at the top</text></g>
note @b1 Business email compromise ;; @b2 It pretends to be ==@b3 a boss or a supplier==, to get money moved
```

There's a name for this, and there are a few more that sound just like it. [p1] Phishing is the big net. The same message goes out to a huge number of people, and only a few of them have to believe it. [p2] Spear phishing goes to one person, or one company, and it uses real details. This one knew Fern's name, and it knew about Ohio. [p3] And whaling is spear phishing that's aimed at somebody at the top. That's the one that catches people on the exam. A whaling email goes to the boss. Fern's email only says that it's from the boss. [b1] So look at what it wants. [b3] If a message pretends to be an executive or a supplier, [b2] and it wants money sent, or bank details changed, that's business email compromise. That's Fern's.

## Take the clues away (real)

```screen
# What would you mark now?
svg h=520
<g data-at="k0" data-fx="fade"><rect x="0" y="0" width="900" height="504" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" /><g style="font-family:'Source Serif 4',serif"><text x="48" y="78" font-weight="500">Dana Brook, chief financial officer</text><text x="48" y="132" class="ax">dana.brook&#64;kodiak.example</text><path class="gr" d="M48 168H852" /><text x="48" y="238" class="ax">For</text><text x="300" y="238">The building in Ohio</text><text x="48" y="306" class="ax">Amount</text><text x="300" y="306">$86,000</text><text x="48" y="374" class="ax">By</text><text x="300" y="374">The end of the month</text><text x="48" y="442" class="ax">Questions</text><text x="300" y="442">Call me</text></g></g>
<g data-at="k1!" data-fx="fade"><text x="980" y="132" font-weight="500">The right address</text></g><g data-at="k2!" data-fx="fade"><text x="980" y="374" font-weight="500">No rush</text></g><g data-at="k3!" data-fx="fade"><text x="980" y="442" font-weight="500">No secret</text></g>
--- @r0
# The real mailbox, and two ways to check
svg h=410
<g data-at="r1" data-fx="fade"><text x="0" y="56" font-weight="500" style="font-size:44px">She writes back</text><text x="0" y="108" class="ax">Is this really you?</text></g>
<road y="64" from="640" to="1010" data-at="r2" /><g data-at="r2" data-fx="fade"><icon name="mail" x="1110" y="20" size="88" /></g><g data-at="r3!" data-fx="fade"><text x="1220" y="56" font-weight="500" style="font-size:44px">The attacker</text><text x="1220" y="108" class="ax">"Yes, it's me"</text></g>
<wave y="206" data-at="c1" />
<g data-at="c1" data-fx="fade"><text x="0" y="348" font-weight="500" style="font-size:44px">She calls</text><text x="0" y="400" class="ax">The number that was already on file</text></g>
<road y="356" from="640" to="1010" class="green" data-at="c2" /><g data-at="c2" data-fx="fade"><icon name="phone" x="1110" y="312" size="88" /></g><g data-at="c3!" data-fx="fade"><text x="1220" y="348" font-weight="500" style="font-size:44px">Dana</text><text x="1220" y="400" class="ax">"What deposit?"</text></g>
```

Now let's make it harder. [k0] Say that somebody's broken into Dana's real mailbox. [k1] So the address is right. It even sounds like Dana, because they can read everything that Dana ever sent. [k2] There's no rush, [k3] and there's no secret. It even says that she can call. What would you mark now? [pause 2] There's nothing to mark. [r0] But say that Fern has a funny feeling about it. [r1] She writes back, and asks, is this really you? [r2] And who gets that? [r3] The person who's sitting in Dana's mailbox. They say, yes, it's me. [c1] Or she picks up the phone. She doesn't use a number from the email. She uses the one that Kodiak already had. [c2] That one rings on Dana's desk, [c3] and Dana says, what deposit?

## Monday and Tuesday (ways)

```screen
# The same request can come any way it likes
svg h=250
<g data-at="w1" data-fx="fade"><icon name="mail" x="170" y="0" size="104" /><text x="170" y="176" text-anchor="middle" class="ax">An email</text><text x="170" y="236" text-anchor="middle" font-weight="500" style="font-size:44px">Phishing</text></g>
<g data-at="w2" data-fx="fade"><icon name="phone" x="616" y="0" size="104" /><text x="616" y="176" text-anchor="middle" class="ax">A phone call</text><text x="616" y="236" text-anchor="middle" font-weight="500" style="font-size:44px">Vishing</text></g>
<g data-at="w3" data-fx="fade"><icon name="message-square-text" x="1062" y="0" size="104" /><text x="1062" y="176" text-anchor="middle" class="ax">A text</text><text x="1062" y="236" text-anchor="middle" font-weight="500" style="font-size:44px">Smishing</text></g>
<g data-at="w4" data-fx="fade"><icon name="video" x="1508" y="0" size="104" /><text x="1508" y="176" text-anchor="middle" class="ax">A video call</text><text x="1508" y="236" text-anchor="middle" font-weight="500" style="font-size:44px">Deepfake</text></g>
note @pre The story about Ohio ;; Making one up to win your trust is called pretexting
--- @vid
# Three people on the call tell her to go ahead
[left 56]
svg h=424 w=880
<g data-at="vid" data-fx="fade"><rect x="0" y="0" width="880" height="420" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" /><text x="40" y="68" font-weight="500">Ohio, the deposit</text></g>
<g data-at="vid" data-fx="fade"><rect x="40" y="104" width="250" height="210" rx="8" fill="var(--building)" /><icon name="user-round" x="165" y="146" size="124" /><text x="165" y="370" text-anchor="middle">Dana</text></g>
<g data-at="f1!+0" data-fx="fade"><circle cx="262" cy="132" r="28" fill="var(--quiet)" /><path d="M251.4 121.4L272.6 142.6M272.6 121.4L251.4 142.6" stroke="#ffffff" stroke-width="5.6" stroke-linecap="round" /></g>
<g data-at="vid" data-fx="fade"><rect x="315" y="104" width="250" height="210" rx="8" fill="var(--building)" /><icon name="user-round" x="440" y="146" size="124" /><text x="440" y="370" text-anchor="middle">Legal</text></g>
<g data-at="f1!+0.35" data-fx="fade"><circle cx="537" cy="132" r="28" fill="var(--quiet)" /><path d="M526.4 121.4L547.6 142.6M547.6 121.4L526.4 142.6" stroke="#ffffff" stroke-width="5.6" stroke-linecap="round" /></g>
<g data-at="vid" data-fx="fade"><rect x="590" y="104" width="250" height="210" rx="8" fill="var(--building)" /><icon name="user-round" x="715" y="146" size="124" /><text x="715" y="370" text-anchor="middle">Legal</text></g>
<g data-at="f1!+0.7" data-fx="fade"><circle cx="812" cy="132" r="28" fill="var(--quiet)" /><path d="M801.4 121.4L822.6 142.6M822.6 121.4L801.4 142.6" stroke="#ffffff" stroke-width="5.6" stroke-linecap="round" /></g>
[right]
note @f1 What Fern can see ;; Nothing wrong
note @f2 What still works ;; @f3 A call to the number on file
image firewall-shield-wall 1:1 w=280
```

[w1] It doesn't have to be an email. On Monday, they try again, [w2] and this time the phone rings. That's vishing, which is short for voice phishing. [w3] If it's a text message, it's smishing. [pre] And the story that goes with it, about a building in Ohio, is there to win your trust. Making up a story like that is called pretexting. [w4] Then there's the video call. [vid] On Tuesday, Fern joins one. Dana's there, with two people from the legal department, and all three of them tell her to go ahead. [f1] None of them is real. They were made by AI, and that's called a deepfake. Could you train Fern to spot it? Maybe. But a good one can get past anybody. [f2] So don't make her look harder. [f3] The number on file still goes to the real Dana.

## Three questions before the money moves (control)

```screen
# Check the request, not the message
[left 68]
flow
- @q1 A new account, or a rush? | No > Pay it the usual way
- @q2 Did somebody call the number on file? | No > Call it first
- @q3 Did a second person approve it? | No > Wait for one
- @q4 (end) Now it can go
[right]
image dark-office 1:1 w=320
```

So here's what Kodiak should do. It stops asking whether the message looks real, and it asks what the message wants. [q1] If the money's going to somebody new, or the bank account has changed, or it's a wire that can't wait, it goes down this path. It doesn't matter who it's from. [q2] Somebody calls, at a number that Kodiak had before the message came. [q3] A second person has to approve it. [q4] And then it can go. That takes ten minutes. Training still matters, because it's how people learn to notice these, and to report them. But training only works if Fern's right every time. This works on the day that she isn't.

## Now check that they do it (evidence)

```screen
# Four suppliers got a new bank account
[left 68]
table Supplier | <Who Kodiak called | <Where the number came from
- @t1 Evergreen Supply | <Billing office | <Supplier file
- @t2 Maple Print | <The owner | <The supplier's ==@m2 email==
- @t3 Cub Motors | <Billing office | <Supplier file
- @t4 Ridge Tools | <==@m1 Nobody== | <
note @m3 Start from the changes ;; A list of calls will not show the one that nobody made
[right]
image sql-table-join 1:1 w=340
```

Now you're the auditor. Kodiak says that it calls back every time. How do you check? If you ask for a list of the calls, you'll get the calls that somebody made. [m3] So start from the other end. Ask the system for every bank account that was added or changed, and find out what happened with each one. Here are four. [t1] [t2] [t3] [t4] Two of them should bother you. Which two? [pause 5] [m1] Ridge Tools is the easy one. Nobody called. [m2] And the other one is Maple Print. Somebody did call, and somebody said yes. But the number came out of the email. So whoever wrote the email might have picked up the phone, too.

## Put the names in order (recap)

```screen
# Who it goes to, who it pretends to be, and how
[left 68]
recap
- @r1 To everybody | Phishing
- @r2 To one person, by name | Spear phishing
- @r3 To somebody at the top | Whaling
- @r4 From a boss or a supplier, for money | Business email compromise
- @r5 By phone, by text, or on video | Vishing, smishing, or a deepfake
- @r6 What still works | A call to the number on file
[right]
image staff-class 1:1 w=340
```

So when you get one of these, sort it out in this order. Who does it go to? [r1] Everybody is phishing. [r2] One person, with real details, is spear phishing. [r3] And if that person's at the top, it's whaling. [r4] Then, who does it pretend to be, and what does it want? A boss or a supplier who wants money moved is business email compromise. [r5] Then look at how it came, because a call, a text, and a fake video each have a name of their own. [r6] And for all of them, somebody calls a number that you already had.

## One from the book (question)

Here's one from the chapter. It's a different company, and this time the email's from a supplier. Before you pick anything, work out who's sitting in that mailbox. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# The mailbox is real, and the wrong person is in it
[left 30]
note @k1 What it wants ;; Payments to // a new account
note @k2 Who reads a reply ;; The attacker
image cicd-release-gate 1:1 w=260
[right]
answers
- @ok Business email compromise; calling the supplier at a number on file
- @x1 Business email compromise; replying to the email to confirm the change ;; That asks the attacker
- @x2 Whaling; calling the supplier at a number on file ;; It went to a clerk, not to an executive
- @x3 Pharming; checking the browser for certificate warnings ;; That's a fake website
```

[k1] Somebody's pretending to be a supplier, and wants the payments to go to a new account. So the first half is business email compromise. [k2] And it's the supplier's real mailbox, but the attacker's the one who reads it. [ok] So you call, at a number that was already on file. [x1] If you reply, you're asking the attacker whether it's okay. [x2] The call's right in this one, but whaling is aimed at an executive, and this went to a clerk. [x3] And pharming sends you to a fake website, even though you typed the right address. Nobody went to a website here.

## Where to go next (outro)

So when somebody wants money moved, don't study the message. Pick up the phone. [links] The full chapter is free on cpabear.com, along with practice questions on all of this. [next] In the next video, nobody asks for anything. There's one office with six computers, and something on them that shouldn't be there. We'll see how it got in, four different ways, and how far it went each time. [date] See you there.
