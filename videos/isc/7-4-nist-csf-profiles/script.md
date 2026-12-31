---
number: 7.4
title: Where you are and where // you want to be: the NIST CSF
subtitle: A better answer to "are we secure?"
bear: chart
question: MCQ-ISC-00384
years: as recorded
---

## A question with two bad answers (hook)

```screen
# "Are we secure?"
[left 40]
note @h1 Yes ;; Until the morning it isn't true
note @h2 No ;; Then what has she been doing?
note @h3 It depends ;; On what?
[right]
image @img board 1:1 w=430
```

Bear Co.'s board has twenty minutes for cybersecurity. [img] So one of the directors looks at the chief information security officer, and asks, are we secure? [h1] If she says yes, she's one bad morning away from being wrong. [h2] If she says no, they'll want to know what she's been doing all year. [h3] And "it depends" is true, but nobody can vote on it. [title] In this video, we'll give her an answer that a board can use. It says where Bear is, where it wants to be, and what's missing in between. That's what the NIST Cybersecurity Framework is for.

## One bad night (night)

```screen
# One bad night uses five functions
svg h=410
<trail y="130" stops="n1 150, n2 495, n3 840, n4 1185, n5 1530" /><g data-at="n1" data-fx="fade"><icon name="clipboard-list" x="150" y="16" size="80" /><text x="150" y="204" text-anchor="middle" font-weight="500">Weeks before</text><text x="150" y="252" text-anchor="middle" class="sm">List everything</text><text x="150" y="294" text-anchor="middle" class="sm">the store runs on</text></g><g data-at="f1!" data-fx="fade"><text x="150" y="392" text-anchor="middle" font-weight="500" style="font-size:48px" fill="var(--green-text)">Identify</text></g><g data-at="n2" data-fx="fade"><icon name="key-round" x="495" y="16" size="80" /><text x="495" y="204" text-anchor="middle" font-weight="500">Weeks before</text><text x="495" y="252" text-anchor="middle" class="sm">Only 3 people can</text><text x="495" y="294" text-anchor="middle" class="sm">change an order</text></g><g data-at="f2!" data-fx="fade"><text x="495" y="392" text-anchor="middle" font-weight="500" style="font-size:48px" fill="var(--green-text)">Protect</text></g><g data-at="n3" data-fx="fade"><icon name="bell-ring" x="840" y="16" size="80" /><text x="840" y="204" text-anchor="middle" font-weight="500">1:10 a.m.</text><text x="840" y="252" text-anchor="middle" class="sm">An alert</text><text x="840" y="294" text-anchor="middle" class="sm">goes off</text></g><g data-at="f3!" data-fx="fade"><text x="840" y="392" text-anchor="middle" font-weight="500" style="font-size:48px" fill="var(--green-text)">Detect</text></g><g data-at="n4" data-fx="fade"><icon name="user-x" x="1185" y="16" size="80" /><text x="1185" y="204" text-anchor="middle" font-weight="500">1:25 a.m.</text><text x="1185" y="252" text-anchor="middle" class="sm">Shut off</text><text x="1185" y="294" text-anchor="middle" class="sm">the account</text></g><g data-at="f4!" data-fx="fade"><text x="1185" y="392" text-anchor="middle" font-weight="500" style="font-size:48px" fill="var(--green-text)">Respond</text></g><g data-at="n5" data-fx="fade"><icon name="rotate-ccw" x="1530" y="16" size="80" /><text x="1530" y="204" text-anchor="middle" font-weight="500">6:00 a.m.</text><text x="1530" y="252" text-anchor="middle" class="sm">Orders fixed,</text><text x="1530" y="294" text-anchor="middle" class="sm">customers told</text></g><g data-at="f5!" data-fx="fade"><text x="1530" y="392" text-anchor="middle" font-weight="500" style="font-size:48px" fill="var(--green-text)">Recover</text></g>
```

It's easier if something goes wrong, so let's break something. Bear has an online store. [n1] Weeks ago, somebody listed every system that it runs on, and what could happen to each one. [n2] They made sure that only three people can change an order. [n3] Then, one night, somebody gets into one of those three accounts, and starts changing where the orders go. At ten past one, an alert goes off. [n4] By 1:25, the account's shut off. [n5] And by six, the orders are right again, and the customers have been told. Now look at what you just saw. [f1] They knew what they had. That's Identify. [f2] They limited who could touch it. Protect. [f3] They noticed. Detect. [f4] They did something about it. Respond. [f5] And they got back to normal. Recover. Those are five of the six functions in the framework.

## The one in the middle (ring)

```screen
# Govern sits in the middle of the other five
svg h=600
<circle cx="840" cy="340" r="214" fill="none" stroke="var(--ahead)" stroke-width="5" /><g data-at="gv" data-fx="fade"><circle cx="840" cy="340" r="124" fill="var(--tint)" /><text x="840" y="340" text-anchor="middle" font-weight="500" style="font-size:46px">Govern</text><text x="840" y="386" text-anchor="middle" class="sm">Who decides?</text></g><circle cx="840" cy="126" r="62" fill="#ffffff" /><g data-at="r1" data-fx="fade"><icon name="clipboard-list" x="840" y="90" size="72" /></g><g data-at="r1" data-fx="fade"><text x="926" y="60" font-weight="500">Identify</text><text x="926" y="108" class="ax">What could go wrong?</text></g><circle cx="1044" cy="274" r="62" fill="#ffffff" /><g data-at="r2" data-fx="fade"><icon name="key-round" x="1044" y="238" size="72" /></g><g data-at="r2" data-fx="fade"><text x="1130" y="268" font-weight="500">Protect</text><text x="1130" y="316" class="ax">What holds it back?</text></g><circle cx="966" cy="513" r="62" fill="#ffffff" /><g data-at="r3" data-fx="fade"><icon name="bell-ring" x="966" y="477" size="72" /></g><g data-at="r3" data-fx="fade"><text x="1052" y="507" font-weight="500">Detect</text><text x="1052" y="555" class="ax">How would you know?</text></g><circle cx="714" cy="513" r="62" fill="#ffffff" /><g data-at="r4" data-fx="fade"><icon name="user-x" x="714" y="477" size="72" /></g><g data-at="r4" data-fx="fade"><text x="628" y="507" text-anchor="end" font-weight="500">Respond</text><text x="628" y="555" text-anchor="end" class="ax">What do you do?</text></g><circle cx="636" cy="274" r="62" fill="#ffffff" /><g data-at="r5" data-fx="fade"><icon name="rotate-ccw" x="636" y="238" size="72" /></g><g data-at="r5" data-fx="fade"><text x="550" y="268" text-anchor="end" font-weight="500">Recover</text><text x="550" y="316" text-anchor="end" class="ax">How do you get back?</text></g>
```

And who decided that only three people could change an order? [gv] That's the sixth one, Govern. It covers the strategy, the policies, and who's responsible for what. It's new in version 2.0, which came out in 2024, and it sits in the middle, because it steers all of the others. [r1] And they aren't steps. In the story, they came one after another. But Bear doesn't stop identifying [r2] when it starts to protect. [r3] Somebody's watching tonight, [r4] and the plans for responding [r5] and recovering have to be ready before anybody needs them. All six run at the same time, all the time.

## What moved to Govern (moved)

```screen
# Version 2.0 moved the decisions to Govern
svg h=440
<g data-at="s1" data-fx="fade"><text x="0" y="44" font-weight="500" style="font-size:48px">Identify</text><icon name="server" x="36" y="100" size="72" /><text x="104" y="150">What the store runs on</text><icon name="triangle-alert" x="36" y="215" size="72" /><text x="104" y="265">What could happen to it</text></g><g data-at="s3!" data-fx="fade"><icon name="scale" x="36" y="330" size="72" /><text x="104" y="358">How much risk to take</text><text x="104" y="406" class="ax">In version 1.1</text></g><arrow x="640" y="330" width="420" class="green" data-at="s4!" text="Version 2.0" /><g data-at="s2" data-fx="fade"><text x="1140" y="44" font-weight="500" style="font-size:48px">Govern</text><icon name="scale" x="1176" y="330" size="72" /><text x="1244" y="358">How much risk to take</text><text x="1244" y="406" class="ax">The strategy</text></g>
```

Some of the work moved when Govern arrived. [s1] Under Identify, Bear finds things out, like what the store runs on, and what could happen to it. [s2] But somebody has to decide how much of that risk Bear can live with. The directors say that the store can be down for an afternoon, but the customer list can't get out. That's part of the risk management strategy. [s3] In version 1.1, the strategy was under Identify, too. [s4] In 2.0, it's in Govern, and it isn't the only thing that moved. So think of Govern as the place where Bear sets the rules, for its own people, and for anybody else it depends on.

## Where Bear is (profile)

```screen
# Where Bear is, and where it wants to be
svg h=490
<text x="0" y="44">Govern</text><g data-at="p1" data-fx="fade"><rect x="230" y="0" width="60" height="60" fill="var(--building)" /><rect x="306" y="0" width="60" height="60" fill="var(--building)" /><rect x="382" y="0" width="60" height="60" fill="var(--building)" /><rect x="458" y="0" width="60" height="60" fill="var(--building)" /><rect x="534" y="0" width="60" height="60" fill="var(--building)" /></g><g data-at="p2!" data-fx="fade"><rect x="610" y="0" width="60" height="60" fill="var(--track)" /><rect x="686" y="0" width="60" height="60" fill="var(--track)" /><rect x="762" y="0" width="60" height="60" fill="var(--track)" /></g><g data-at="p3!" data-fx="fade"><rect x="610" y="0" width="60" height="60" fill="var(--green)" /><rect x="686" y="0" width="60" height="60" fill="var(--green)" /><rect x="762" y="0" width="60" height="60" fill="var(--green)" /></g><text x="0" y="128">Identify</text><g data-at="p1" data-fx="fade"><rect x="230" y="84" width="60" height="60" fill="var(--building)" /><rect x="306" y="84" width="60" height="60" fill="var(--building)" /><rect x="382" y="84" width="60" height="60" fill="var(--building)" /><rect x="458" y="84" width="60" height="60" fill="var(--building)" /><rect x="534" y="84" width="60" height="60" fill="var(--building)" /><rect x="610" y="84" width="60" height="60" fill="var(--building)" /></g><g data-at="p2!" data-fx="fade"><rect x="686" y="84" width="60" height="60" fill="var(--track)" /></g><g data-at="p3!" data-fx="fade"><rect x="686" y="84" width="60" height="60" fill="var(--green)" /></g><text x="0" y="212">Protect</text><g data-at="p1" data-fx="fade"><rect x="230" y="168" width="60" height="60" fill="var(--building)" /><rect x="306" y="168" width="60" height="60" fill="var(--building)" /><rect x="382" y="168" width="60" height="60" fill="var(--building)" /><rect x="458" y="168" width="60" height="60" fill="var(--building)" /><rect x="534" y="168" width="60" height="60" fill="var(--building)" /><rect x="610" y="168" width="60" height="60" fill="var(--building)" /><rect x="686" y="168" width="60" height="60" fill="var(--building)" /></g><g data-at="p2!" data-fx="fade"><rect x="762" y="168" width="60" height="60" fill="var(--track)" /><rect x="838" y="168" width="60" height="60" fill="var(--track)" /></g><g data-at="p3!" data-fx="fade"><rect x="762" y="168" width="60" height="60" fill="var(--green)" /><rect x="838" y="168" width="60" height="60" fill="var(--green)" /></g><text x="0" y="296">Detect</text><g data-at="p1" data-fx="fade"><rect x="230" y="252" width="60" height="60" fill="var(--building)" /><rect x="306" y="252" width="60" height="60" fill="var(--building)" /><rect x="382" y="252" width="60" height="60" fill="var(--building)" /><rect x="458" y="252" width="60" height="60" fill="var(--building)" /></g><g data-at="p2!" data-fx="fade"><rect x="534" y="252" width="60" height="60" fill="var(--track)" /><rect x="610" y="252" width="60" height="60" fill="var(--track)" /></g><g data-at="p3!" data-fx="fade"><rect x="534" y="252" width="60" height="60" fill="var(--green)" /><rect x="610" y="252" width="60" height="60" fill="var(--green)" /></g><text x="0" y="380">Respond</text><g data-at="p1" data-fx="fade"><rect x="230" y="336" width="60" height="60" fill="var(--building)" /><rect x="306" y="336" width="60" height="60" fill="var(--building)" /><rect x="382" y="336" width="60" height="60" fill="var(--building)" /><rect x="458" y="336" width="60" height="60" fill="var(--building)" /></g><g data-at="p2!" data-fx="fade"><rect x="534" y="336" width="60" height="60" fill="var(--track)" /></g><g data-at="p3!" data-fx="fade"><rect x="534" y="336" width="60" height="60" fill="var(--green)" /></g><text x="0" y="464">Recover</text><g data-at="p1" data-fx="fade"><rect x="230" y="420" width="60" height="60" fill="var(--building)" /><rect x="306" y="420" width="60" height="60" fill="var(--building)" /></g><g data-at="p2!" data-fx="fade"><rect x="382" y="420" width="60" height="60" fill="var(--track)" /><rect x="458" y="420" width="60" height="60" fill="var(--track)" /><rect x="534" y="420" width="60" height="60" fill="var(--track)" /></g><g data-at="p3!" data-fx="fade"><rect x="382" y="420" width="60" height="60" fill="var(--green)" /><rect x="458" y="420" width="60" height="60" fill="var(--green)" /><rect x="534" y="420" width="60" height="60" fill="var(--green)" /></g><g data-at="p1" data-fx="fade"><text x="1100" y="96" font-weight="500" style="font-size:84px">28</text><text x="1230" y="76">Current Profile</text><text x="1230" y="124" class="ax">True today</text></g><g data-at="p2" data-fx="fade"><text x="1100" y="266" font-weight="500" style="font-size:84px">40</text><text x="1230" y="246">Target Profile</text><text x="1230" y="294" class="ax">Bear's own list</text></g><g data-at="p3" data-fx="fade"><text x="1100" y="436" font-weight="500" style="font-size:84px">12</text><text x="1230" y="416">The gap</text><text x="1230" y="464" class="ax">What's missing</text></g>
```

So back to the board. Under those six functions, the framework has a long list of outcomes. That list is called the Core. An outcome says what should be true, like, "backups are tested." It doesn't say how. Bear goes through the list for its online store, and picks 40 that matter. That's Bear's own number, and not the framework's. [p1] Today, 28 of them are true. That's its Current Profile. [p2] It wants all 40. That's its Target Profile. [p3] And the 12 in green are the gap. Now she's got something to say. Not yes, and not no. We're here, we want to be there, and these 12 are what's missing. But 28 out of 40 isn't a grade. The framework doesn't give any. It's voluntary, so nobody's checking up on Bear.

## Closing one gap (steps)

```screen
# One green square, and what happens to it
[left 45]
list numbers
- @e1 Scope the Profile
- @e2 Gather the information
- @e3 Create the Profile
- @e4 Analyze the gaps, and plan
- @e5 Implement, and update
image firewall-shield-wall 1:1 w=260
[right]
doc @d1! Action plan ;; Bear Co., online store
- @d1 Today | Backed up, never restored
- @d2 Target | Restores are tested
- @d3 Who | The IT manager
- @d4 (hl@d4+0.6) How often | Every quarter
```

Let's take one green square, and close it. The framework has five steps for this. [e1] First, scope the Profile, which means deciding what it covers. It doesn't have to be the whole company. Bear's covers only its online store. [e2] Second, gather the information, like the policies, and the analysis of what the business can't do without. [e3] Third, create the Profile, both what's true now and what you want. [e4] Fourth, analyze the gaps between them, and make a plan. [d1] Bear backs up its customer data every night, but nobody has ever tried to restore it. [d2] It wants to know that a restore works. [e5] And fifth, implement the plan, and update the Profile. [d3] The IT manager will test one [d4] every quarter, starting by a set date. Once that's running, Bear updates its Current Profile. That square isn't green anymore, and it starts again with the next one.

## The third part (parts)

```screen
# The framework has three parts
buckets h=180
- @t1 ![law-books] The Core
  - What should be true
- @t2 ![law-scale] Profiles
  - What's true here, now and later
- @t3 ![courthouse] Tiers
  - @t4 How rigorous you are
  - @t5 Not a grade
```

So you've seen two of the framework's three parts. [t1] The Core is the long list of what should be true. [t2] The Organizational Profiles say which of it is true for Bear, now and later. [t3] And the third part is the Tiers. [t4] A Tier says how rigorous you are about managing the risk. [t5] It isn't a grade, either. You pick the Tier that fits your risks, and what you can spend. The chapter has a table with all four.

## When nothing was hacked (privacy)

```screen
# Privacy can go wrong when security doesn't
svg h=620
<g data-at="c0" data-fx="fade"><circle cx="690" cy="310" r="300" fill="var(--building)" fill-opacity="0.75" /></g><g data-at="c1" data-fx="fade"><circle cx="990" cy="310" r="300" fill="var(--tint)" fill-opacity="0.75" /></g><g data-at="c0" data-fx="fade"><text x="470" y="60" text-anchor="end" font-weight="500">Cybersecurity risk</text></g><g data-at="c1" data-fx="fade"><text x="1210" y="60" font-weight="500">Privacy risk</text></g><g data-at="z1" data-fx="fade" data-hide="1"><icon name="server-off" x="535" y="196" size="72" /><text x="535" y="322" text-anchor="middle">The store</text><text x="535" y="368" text-anchor="middle">goes down</text></g><g data-at="z2" data-fx="fade" data-hide="1"><icon name="users" x="840" y="196" size="72" /><text x="840" y="322" text-anchor="middle">The customer</text><text x="840" y="368" text-anchor="middle">list is stolen</text></g><g data-at="z3" data-fx="fade" data-hide="1"><icon name="map-pin" x="1145" y="196" size="72" /><text x="1145" y="322" text-anchor="middle">The app tracks</text><text x="1145" y="368" text-anchor="middle">where you go</text></g>
```

Now, would all of that protect Bear's customers? [c0] Here's cybersecurity risk. That's a threat to your systems or your data. [c1] And here's privacy risk. That's when using people's data causes a problem for the people. They overlap, but they aren't the same. Where would you put these three? [z1] The store's down for an afternoon, and no personal data's involved. That's security only. [z2] Somebody steals the customer list. That's both. It's called a cybersecurity-related privacy event. [z3] And the last one. Bear's app records where its customers go, all day. Nobody broke in. It's working exactly the way it was designed. [pause 1.5] That's privacy only, and a firewall won't help.

## Its own framework (pf)

```screen
# The Privacy Framework has two of its own
[left 68]
table Cybersecurity Framework | Privacy Framework
- @v1 Govern, Identify, Protect | Govern-P, Identify-P, Protect-P
- @v2 (hl@v2+0.6) Not there | Control-P
- @v3 (hl@v3+0.6) Not there | Communicate-P
- @v4 Detect, Respond, Recover | Uses these same three
note @v5 Study version 1.0's names ;; Framework Core, Framework Profiles, Framework Implementation Tiers
[right]
image sql-table-join 1:1 w=370
```

So NIST has a second one, the Privacy Framework. It's built the same way, with five functions, and a P after each name. [v1] Three of them you've already met. [v2] The new ones are what the app was missing. Control-P is about managing the data closely enough that customers can say what they want, and see it, or have it deleted. [v3] Communicate-P is about telling people what you do with it. [v4] And for finding a breach, and getting over it, you go back to the first framework. [v5] Watch the names of the parts. Version 1.1 of this one came out in December 2026, and it changed two of them. The 2027 blueprint still uses the names from version 1.0, so learn those.

## What to tell the board (recap)

```screen
# "Here's where we are"
[left 66]
recap
- @r1 Six functions | All at once, with Govern in the middle
- @r2 The risk strategy | Govern, since version 2.0
- @r3 Current and Target Profile | The gap is the plan
- @r4 Three parts | Core, Profiles, Tiers
- @r5 Privacy risk | Even when nobody breaks in
[right]
image tracker 1:1 w=360
```

So here's what to keep. [r1] There are six functions, and they run together, with Govern in the middle. [r2] The strategy for risk has been in Govern since version 2.0. [r3] The Current Profile is where you are, the Target Profile is where you want to be, and the gap is your plan. [r4] The framework's three parts are the Core, the Profiles, and the Tiers. [r5] And privacy can go wrong when security doesn't.

## One from the book (question)

Here's one from the chapter. Polar Inc. checks its vendors before it signs with them, and it keeps checking afterward. Which function is that? We haven't sorted that one yet. And look at which version the question names. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# Version 2.0 puts suppliers under Govern
[left 42]
table Checking suppliers | Function
- @t1 Version 1.1 | Identify
- @t2 (hl@t2+0.6) Version 2.0 | Govern
[right]
answers
- @ok Govern
- @x1 Identify ;; It was, in version 1.1
- @x2 Protect ;; That's safeguards, like who can sign in
- @x3 Detect ;; That's finding an attack
```

Checking a vendor before you sign, and all the way through, is supply chain risk management. [t1] In version 1.1, that was in Identify, along with the strategy. [x1] So Identify is what you'd say if you learned it a few years ago. [t2] Version 2.0 moved them both. [ok] So it's Govern. Polar's setting the rules for the companies it depends on. [x2] Protect is the safeguards themselves, like who can sign in. [x3] And Detect is about finding an attack. An unsafe vendor isn't an attack.

## Where to go next (outro)

So the next time somebody asks whether you're secure, tell them where you are, and where you want to be. [links] The full chapter is free on cpabear.com, along with practice questions on all of this. [next] The framework told Bear what should be true, and it left out how. In the next video, we'll go and get the how. We'll open a catalog of controls, and find out why the most important number in one of them has been left blank. [date] See you there.
