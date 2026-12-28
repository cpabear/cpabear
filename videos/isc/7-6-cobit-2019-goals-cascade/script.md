---
number: 7.6
title: COBIT 2019: the board // at the top of the page
subtitle: How one goal gets from the boardroom to somebody's desk
bear: flag
question: MCQ-ISC-00414
years: as recorded
---

## Everything is urgent (hook)

```screen
# Which one comes first?
svg h=370
<g data-at="a1" data-fx="fade"><g transform="rotate(-2 190 160)"><rect x="0" y="30" width="380" height="270" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" /><g style="font-family:'Source Serif 4',serif"><text x="34" y="96" font-weight="500">Sales</text><text x="34" y="160">A faster checkout</text><text x="34" y="254" class="ax">Urgent</text></g></g></g><g data-at="a2" data-fx="fade"><g transform="rotate(1.5 620 190)"><rect x="430" y="60" width="380" height="270" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" /><g style="font-family:'Source Serif 4',serif"><text x="464" y="126" font-weight="500">Marketing</text><text x="464" y="190">A chatbot</text><text x="464" y="284" class="ax">Urgent</text></g></g></g><g data-at="a3" data-fx="fade"><g transform="rotate(-1 1050 150)"><rect x="860" y="20" width="380" height="270" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" /><g style="font-family:'Source Serif 4',serif"><text x="894" y="86" font-weight="500">Legal</text><text x="894" y="150">A list of new rules</text><text x="894" y="244" class="ax">Urgent</text></g></g></g><g data-at="a4" data-fx="fade"><g transform="rotate(2 1480 185)"><rect x="1290" y="55" width="380" height="270" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" /><g style="font-family:'Source Serif 4',serif"><text x="1324" y="121" font-weight="500">Everybody</text><text x="1324" y="185">New laptops</text><text x="1324" y="279" class="ax">Urgent</text></g></g></g>
note @a5 Bear's IT department ;; Has time for one
```

It's Monday, and there's a pile on the IT manager's desk at Bear Co. [a1] Sales wants a faster checkout. [a2] Marketing wants a chatbot. [a3] Legal needs a list of all the new rules that Bear has to follow. [a4] And everybody wants a new laptop. They all say urgent. [a5] There's time for one of them this month. So which one? She could pick the easiest. She could pick whoever shouts the loudest, and that's how a lot of companies do it. [title] In this video, we'll look at a framework where the answer doesn't start in IT at all. It starts with the board of directors, and we'll follow one goal from there, all the way down to one desk.

## Two different jobs (two)

```screen
# The board steers, and management drives
svg h=550
<g data-at="b0" data-fx="fade"><text x="0" y="56" font-weight="500">The board</text><text x="0" y="102" class="ax">Governs</text></g><g data-at="b1" data-fx="fade"><icon name="scale" x="620" y="0" size="80" /><text x="620" y="134" text-anchor="middle">Evaluate</text></g><g data-at="b2" data-fx="fade"><icon name="compass" x="980" y="0" size="80" /><text x="980" y="134" text-anchor="middle">Direct</text></g><g data-at="b3" data-fx="fade"><icon name="eye" x="1340" y="0" size="80" /><text x="1340" y="134" text-anchor="middle">Monitor</text></g><g data-at="b4" data-fx="fade"><text x="980" y="182" text-anchor="middle" class="ax">All three: EDM</text></g><wave y="268" data-at="m0" /><g data-at="m0" data-fx="fade"><text x="0" y="416" font-weight="500">Management</text><text x="0" y="462" class="ax">Manages</text></g><g data-at="m1" data-fx="fade"><icon name="map" x="530" y="360" size="80" /><text x="530" y="494" text-anchor="middle">Plan</text></g><g data-at="m5" data-fx="fade"><text x="530" y="542" text-anchor="middle" class="ax">APO</text></g><g data-at="m2" data-fx="fade"><icon name="hammer" x="850" y="360" size="80" /><text x="850" y="494" text-anchor="middle">Build</text></g><g data-at="m5" data-fx="fade"><text x="850" y="542" text-anchor="middle" class="ax">BAI</text></g><g data-at="m3" data-fx="fade"><icon name="settings" x="1170" y="360" size="80" /><text x="1170" y="494" text-anchor="middle">Run</text></g><g data-at="m5" data-fx="fade"><text x="1170" y="542" text-anchor="middle" class="ax">DSS</text></g><g data-at="m4" data-fx="fade"><icon name="eye" x="1490" y="360" size="80" /><text x="1490" y="494" text-anchor="middle">Monitor</text></g><g data-at="m5" data-fx="fade"><text x="1490" y="542" text-anchor="middle" class="ax">MEA</text></g>
```

The framework's called COBIT 2019. It comes from an organization called {ISACA|eye-sacka}, and it's about how a company governs and manages its information and technology. [b0] It starts by pulling those two words apart. Governing is one job, and it's usually the board's. [b1] The board evaluates. What do the owners, the customers, and the regulators need from us? [b2] It directs. This matters most, and this can wait. [b3] And it monitors. Did it happen? [m0] Managing is a different job. [m1] Management plans the work, [m2] builds things, [m3] runs them, [m4] and monitors them. COBIT sorts its objectives into five domains. [b4] The board has one, called {EDM|E D M}, for Evaluate, Direct and Monitor. [m5] And management has the other four, one for each of these. The chapter has their full names.

## Who should decide this? (who)

```screen
# Ask whether it sets the direction
[left 56]
table The decision | Whose is it?
- @q1 How much risk to take | @w1! The board
- @q2 Which backup software | @w2! Management
- @q3 Did we meet our goals? | @w3! The board
- @q4 Did the backup finish? | @w4! Management
[right]
image @img two-tables 4:3 ;; Directors study a map behind a glass wall, while a crew outside builds the bridge that's drawn on it
```

[img] Let's see if you can tell them apart. [q1] How much risk is Bear willing to take with its customers' data? [pause 1.5] [w1] That's the board. It sets the direction. [q2] Which backup software do we buy? [pause 1.5] [w2] That's management. If the board's picking software, something's gone wrong. [q3] Did we meet the goals we set for the year? [pause 1.5] [w3] The board. [q4] And did last night's backup finish? [pause 1.5] [w4] Management. Did you see that the last two are both about checking? That's the trap. The word monitor is on both sides. The board checks whether the company went where it was told to go. Management checks whether the work's getting done.

## Four steps down (cascade)

```screen
# Each step gets closer to the work
svg h=530
<g data-at="c1" data-fx="fade"><icon name="users" x="32" y="0" size="64" /><text x="100" y="22" font-weight="500">What people need from Bear</text><text x="100" y="68" class="ax">Stakeholder drivers and needs</text></g><g data-at="c2" data-fx="fade"><icon name="corner-down-right" x="36" y="144" size="56" class="green" /></g><g data-at="c2" data-fx="fade"><icon name="building-2" x="152" y="150" size="64" /><text x="220" y="172" font-weight="500">A goal for the business</text><text x="220" y="218" class="ax">Enterprise goals, 13 to choose from</text></g><g data-at="c3" data-fx="fade"><icon name="corner-down-right" x="156" y="294" size="56" class="green" /></g><g data-at="c3" data-fx="fade"><icon name="monitor" x="272" y="300" size="64" /><text x="340" y="322" font-weight="500">A goal for information and technology</text><text x="340" y="368" class="ax">Alignment goals, 13 to choose from</text></g><g data-at="c4" data-fx="fade"><icon name="corner-down-right" x="276" y="444" size="56" class="green" /></g><g data-at="c4" data-fx="fade"><icon name="list-checks" x="392" y="450" size="64" /><text x="460" y="472" font-weight="500">What to work on</text><text x="460" y="518" class="ax">Governance and management objectives, 40 in all</text></g>
```

So the board directs. But what does it actually say? Boards say things like, "grow, and don't break the law." That's fine, but you can't hand it to somebody in IT. COBIT has a way of turning it into work, called the goals cascade. [c1] It starts with what people need from the company, and what's changing around it, like a new law. [c2] That becomes a goal for the whole business. COBIT has 13 of these to choose from. [c3] Then that becomes a goal for information and technology. It's called an alignment goal, because it lines up with the one above it. There are 13 of those, too. [c4] And that tells you which of COBIT's 40 objectives to work on first. Don't skip the third step. People like to go from a business goal straight to a project.

## From the board to one desk (bear)

```screen
# Bear's goal, all the way down
svg h=620
<g data-at="d1" data-fx="fade"><icon name="users" x="32" y="0" size="64" /><text x="100" y="22" font-weight="500">Follow the new privacy and reporting rules</text><text x="100" y="68" class="ax">Need</text></g><g data-at="d2" data-fx="fade"><icon name="corner-down-right" x="36" y="128" size="56" class="green" /></g><g data-at="d2" data-fx="fade"><icon name="building-2" x="152" y="134" size="64" /><text x="220" y="156" font-weight="500">Compliance with external laws and regulations</text><text x="220" y="202" class="ax">Enterprise goal</text></g><g data-at="d3" data-fx="fade"><icon name="corner-down-right" x="156" y="262" size="56" class="green" /></g><g data-at="d3" data-fx="fade"><icon name="monitor" x="272" y="268" size="64" /><text x="340" y="290" font-weight="500">I&amp;T compliance and support for business compliance</text><text x="340" y="336" class="ax">Alignment goal</text></g><g data-at="d4" data-fx="fade"><icon name="corner-down-right" x="276" y="396" size="56" class="green" /></g><g data-at="d4" data-fx="fade"><icon name="list-checks" x="392" y="402" size="64" /><text x="460" y="424" font-weight="500">MEA03, Managed Compliance With External Requirements</text><text x="460" y="470" class="ax">Objective</text></g><g data-at="d5" data-fx="fade"><icon name="corner-down-right" x="396" y="530" size="56" class="green" /></g><g data-at="d5" data-fx="fade"><icon name="user" x="512" y="536" size="64" /><text x="580" y="558" font-weight="500">Marco lists every rule, and checks it every month</text><text x="580" y="604" class="ax">One desk</text></g>
```

Here's Bear's. [d1] Its owners and its regulators need it to follow a growing pile of rules, on privacy and on financial reporting. [d2] So the board picks one goal as the top one. Compliance with external laws and regulations. Notice that there's nothing about computers in it. [d3] Now for information and technology. Its own systems have to comply, and they have to help the rest of the business comply. [d4] And that points to an objective with a very long name, Managed Compliance With External Requirements. COBIT gives each one a code, and this is {MEA03|M E A oh three}. [d5] So on Monday morning, somebody named Marco starts a list of every rule that applies to Bear's systems, and checks it once a month. COBIT doesn't know about Marco. That last step is up to Bear.

## Now go back up (up)

```screen
# Follow a project back up, and see if it gets there
svg h=580
<road y="150" from="230" to="1450" around="590 1070" data-at="u1" class="green" /><g data-at="u0" data-fx="fade"><icon name="list" x="110" y="110" size="80" /><text x="110" y="248" text-anchor="middle" font-weight="500">Legal's list</text></g><g data-at="u1+0.6" data-fx="fade"><icon name="list-checks" x="590" y="110" size="80" /><text x="590" y="248" text-anchor="middle">Compliance work</text></g><g data-at="u1+1.4" data-fx="fade"><icon name="monitor" x="1070" y="110" size="80" /><text x="1070" y="248" text-anchor="middle">A goal for I&amp;T</text></g><g data-at="u1+2.4" data-fx="fade"><icon name="building-2" x="1550" y="110" size="80" /><text x="1550" y="248" text-anchor="middle">A top goal</text></g><g data-at="u2" data-fx="fade"><icon name="message-circle" x="110" y="430" size="80" /><text x="110" y="568" text-anchor="middle" font-weight="500">The chatbot</text></g><road y="470" from="230" to="510" data-at="u3" /><g data-at="u3" data-fx="fade" data-hide="1"><circle cx="590" cy="470" r="34" fill="var(--quiet)" /><path d="M577.1 457.1L602.9 482.9M602.9 457.1L577.1 482.9" stroke="#ffffff" stroke-width="6.8" stroke-linecap="round" /></g><g data-at="u4" data-fx="fade"><text x="690" y="456" font-weight="500">No goal at the top asks for it</text><text x="690" y="504" class="ax">So it can wait</text></g>
```

And now you can go back to that pile, and read it from the bottom. [u0] Take the list that Legal asked for. [u1] It's compliance work, it serves the goal for technology, and that serves what the board said matters most. It goes all the way to the top. So that one's first. [u2] Now Marketing's chatbot. [u3] Which goal is it for? [u4] Nobody can say, so it can wait. It might be a good idea. If the board thinks so, it can make growth a top goal, and then the chatbot has somewhere to go. And if Marketing asks why it's waiting, the IT manager has a reason that isn't "because I said so."

## Five frameworks, one building (floors)

```screen
# They're on different floors
svg h=640
<building x="0" y="0" width="860" height="640" /><path d="M0 276H860" stroke="#ffffff" stroke-width="10" /><path d="M0 456H860" stroke="#ffffff" stroke-width="10" /><g data-at="f1" data-fx="fade"><icon name="scale" x="78" y="152" size="72" /><text x="142" y="200" font-weight="500">COBIT 2019</text><text x="960" y="180" font-weight="500">Governance</text><text x="960" y="228" class="ax">How should we run all of this?</text></g><g data-at="f2" data-fx="fade"><icon name="target" x="78" y="328" size="72" /><text x="142" y="376" font-weight="500">The CSF and the Privacy Framework</text><text x="960" y="356" font-weight="500">Outcomes</text><text x="960" y="404" class="ax">What should be true?</text></g><g data-at="f3" data-fx="fade"><icon name="lock" x="78" y="508" size="72" /><text x="142" y="556" font-weight="500">SP 800-53 and the CIS Controls</text><text x="960" y="536" font-weight="500">Controls</text><text x="960" y="584" class="ax">What do we put in place?</text></g>
```

That's five frameworks in three videos. They aren't rivals. They work on different floors. [f1] At the top, COBIT is about governance, which is how the whole company runs its information and technology. [f2] Under that are the Cybersecurity Framework and the Privacy Framework. They're about outcomes, or what should be true. [f3] And at the bottom, you've got {SP 800-53|S P eight hundred, fifty-three} and the CIS Controls. Those are the controls you put in. So at Bear, the board says that following the privacy rules comes first. The security officer turns that into a Target Profile. And then somebody sets the lock to five tries.

## Which one would you open? (need)

```screen
# Start from what somebody needs
table What somebody needs | Open
- @n1 To decide who sets IT's priorities | @o1! COBIT 2019
- @n2 To list what the security program should achieve | @o2! The Cybersecurity Framework
- @n3 A small shop, wondering what to do first | @o3! The CIS Controls
- @n4 Controls for a federal agency's system | @o4! SP 800-53
note @o5! COBIT 7 came out in November 2026 ;; The 2027 blueprint still cites COBIT 2019
```

So which one do you open? [n1] The board wants to settle who sets the priorities for technology. [pause 1.5] [o1] COBIT. [n2] The security officer wants to write down what her program should achieve. [pause 1.5] [o2] The Cybersecurity Framework. [n3] A small shop has nothing yet, and wants to know what to do first. [pause 1.5] [o3] The CIS Controls. [n4] And a company runs a system for a federal agency, and needs its controls. [pause 1.5] [o4] That's {SP 800-53|S P eight hundred, fifty-three}. One warning. [o5] There's a newer COBIT, COBIT 7, but the 2027 blueprint still cites COBIT 2019, so study that one. The chapter has its principles, its components, and its design factors, in tables. They're worth a read.

## Down the page (recap)

```screen
# Down the page, one step at a time
recap
- @r1 The board | Evaluate, direct, monitor
- @r2 Management | Plan, build, run, monitor
- @r3 The goals cascade | Needs, enterprise goals, alignment goals, objectives
- @r4 The frameworks | Governance, outcomes, controls
```

So here's what to keep. [r1] The board evaluates, directs, and monitors. [r2] Management plans, builds, runs, and monitors. [r3] The cascade goes from needs, to enterprise goals, to alignment goals, to objectives. [r4] And COBIT is about governance, the two NIST frameworks are about outcomes, and the last two are about controls.

## One from the book (question)

Here's one from the chapter. Polar Inc.'s board has picked its top goal. Find the step that Polar is standing on, and then take one step down, and only one. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# One step down from an enterprise goal
[left 40]
list numbers
- @t1 Drivers and needs
- @t2 ==@t2+0.6 Enterprise goals==
- @t3 Alignment goals
- @t4 Objectives
[right]
answers
- @ok Alignment goals, such as managed I&T-related risk
- @x1 Stakeholder drivers and needs, such as new regulations ;; That's a step back up
- @x2 Focus areas, such as cybersecurity and cloud computing ;; Those are topics, and not a step
- @x3 Components, such as processes and organizational structures ;; Those are what you build with
```

Here are the four steps. [t1] Needs, [t2] enterprise goals, [t3] alignment goals, [t4] and objectives. The board ranked managed business risk first, and that's an enterprise goal, so Polar's on the second step. [ok] The next one down is alignment goals. Business risk becomes the risk from information and technology. [x1] Drivers and needs come before that, so it's already been there. [x2] Focus areas are topics that you can use COBIT for, like cloud computing. They aren't on the stairs at all. [x3] And components are what you need to meet an objective, like processes and people. They matter, but you don't know which ones you need yet.

## Where to go next (outro)

So when everything on your desk says urgent, follow it back up the page, and see if it gets to the top. [links] The full chapter is free on cpabear.com, along with practice questions on all of this. [next] That's the last of the frameworks. In the next video, we'll meet the people they're meant to keep out. An email comes in from the chief financial officer. It wants a payment sent this afternoon, and please don't call. The chief financial officer didn't write it. [date] See you there.
