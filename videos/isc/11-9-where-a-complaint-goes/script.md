---
number: 11.9
title: Where does a complaint go?
subtitle: Three reports, and one that has to go round the boss
bear: reg
question: MCQ-ISC-01138
links: Planning and Performing SOC Engagements: the chapter and its practice questions
---

## Ten past two in the morning (hook)

```screen
# "See a problem? Tell your shift supervisor."
[left 54]
image night-shift 4:3 ;; A nearly empty office at night: a clerk looks up from a screen at a poster on the wall, while a supervisor signs papers at the next desk
[right]
note @h1 What the clerk sees ;; A signature for a review that nobody did
note @h2 What the poster says ;; Tell your shift supervisor
note @h3 Who signed it? ;; @h4 The shift supervisor
```

It's ten past two in the morning, and the night shift's working at Bear. Before a pay run goes out, the supervisor is supposed to review it, and sign. [h1] Tonight, a clerk sees the signature go on, and nobody's reviewed anything. It isn't the first time, either. [h2] There's a poster on the wall. See a problem? Tell your shift supervisor. [h3] And who just signed? [h4] The shift supervisor. So who would you tell? [title] In this video, we'll follow three people who report a problem at Bear, and find out if anybody's there to hear them.

## Three people speak up (three)

```screen
# Two of these three get somewhere
svg h=590
<g data-at="a1!"><icon name="store" x="190" y="6" size="72" /><text x="190" y="118" text-anchor="middle" font-weight="500">A client</text><text x="190" y="160" class="ax" text-anchor="middle">The portal is down</text></g>
<path data-at="a2!" data-fx="draw" pathLength="1000" stroke-dasharray="1000" d="M260 42H630" fill="none" stroke="var(--green)" stroke-width="6" />
<g data-at="a2!"><icon name="headset" x="700" y="6" size="72" /><text x="700" y="118" text-anchor="middle" font-weight="500">Service line</text></g>
<path data-at="a3!" data-fx="draw" pathLength="1000" stroke-dasharray="1000" d="M770 42H1060" fill="none" stroke="var(--green)" stroke-width="6" />
<g data-at="a3!"><icon name="wrench" x="1130" y="6" size="72" /><text x="1130" y="118" text-anchor="middle" font-weight="500">Operations</text></g>
<path data-at="a4!" data-fx="draw" pathLength="1000" stroke-dasharray="1000" d="M1200 42H1460" fill="none" stroke="var(--green)" stroke-width="6" />
<g data-at="a4!"><icon name="circle-check" x="1530" y="6" size="72" /><text x="1530" y="118" text-anchor="middle" font-weight="500">Fixed</text></g>
<g data-at="b1!"><icon name="user" x="190" y="216" size="72" /><text x="190" y="328" text-anchor="middle" font-weight="500">A day clerk</text><text x="190" y="370" class="ax" text-anchor="middle">Someone who left signed in</text></g>
<path data-at="b2!" data-fx="draw" pathLength="1000" stroke-dasharray="1000" d="M260 252H630" fill="none" stroke="var(--green)" stroke-width="6" />
<g data-at="b2!"><icon name="user-cog" x="700" y="216" size="72" /><text x="700" y="328" text-anchor="middle" font-weight="500">Shift supervisor</text></g>
<path data-at="b3!" data-fx="draw" pathLength="1000" stroke-dasharray="1000" d="M770 252H1060" fill="none" stroke="var(--green)" stroke-width="6" />
<g data-at="b3!"><icon name="shield" x="1130" y="216" size="72" /><text x="1130" y="328" text-anchor="middle" font-weight="500">Security team</text></g>
<path data-at="b4!" data-fx="draw" pathLength="1000" stroke-dasharray="1000" d="M1200 252H1460" fill="none" stroke="var(--green)" stroke-width="6" />
<g data-at="b4!"><icon name="circle-check" x="1530" y="216" size="72" /><text x="1530" y="328" text-anchor="middle" font-weight="500">Login shut off</text></g>
<g data-at="c1!"><icon name="user" x="190" y="426" size="72" /><text x="190" y="538" text-anchor="middle" font-weight="500">The night clerk</text><text x="190" y="580" class="ax" text-anchor="middle">My supervisor is faking it</text></g>
<path data-at="c2!" data-fx="draw" pathLength="1000" stroke-dasharray="1000" d="M260 462H630" fill="none" stroke="var(--green)" stroke-width="6" />
<g data-at="c2!"><icon name="user-cog" x="700" y="426" size="72" /><text x="700" y="538" text-anchor="middle" font-weight="500">Shift supervisor</text></g>
<g data-at="c3!"><text x="800" y="474" class="ax">It stops here</text></g>
```

Here are all three. [a1] A client says that the portal's down. [a2] That goes to the service line, [a3] the service line calls operations, [a4] and by lunchtime, it's back. [b1] Then there's a clerk on the day shift, who sees something odd. Somebody who left in May has just signed in. [b2] The clerk tells the supervisor, [b3] the supervisor tells the security team, [b4] and that login's gone in ten minutes. That's how it should work. [c1] And then there's our night clerk. [c2] Same poster, same rule: tell your supervisor. [c3] And it stops there. Nobody would write that report down, because it's about the person who writes them down.

## Round the boss (round)

```screen
# A second way, for when the first one is the problem
svg h=510
<icon name="user" x="170" y="300" size="72" /><text x="170" y="412" text-anchor="middle" font-weight="500">The night clerk</text>
<path d="M240 336H590" fill="none" stroke="var(--ahead)" stroke-width="5" />
<icon name="user-cog" x="660" y="300" size="72" /><text x="660" y="412" text-anchor="middle" font-weight="500">Shift supervisor</text>
<path d="M730 336H1020" fill="none" stroke="var(--ahead)" stroke-width="5" />
<icon name="briefcase" x="1090" y="300" size="72" /><text x="1090" y="412" text-anchor="middle" font-weight="500">The manager</text>
<text x="660" y="500" class="ax" text-anchor="middle">The normal way</text>
<path data-at="h1!" data-fx="draw" pathLength="1000" stroke-dasharray="1000" d="M190 280C240 120 480 60 780 56" fill="none" stroke="var(--green)" stroke-width="7" />
<g data-at="sk"><text x="875" y="256" class="ax" text-anchor="middle">Neither one hears about it first</text></g>
<g data-at="sep"><text x="850" y="176" class="ax" text-anchor="middle">A separate line</text></g>
<g data-at="h1!"><icon name="phone" x="850" y="20" size="72" /><text x="850" y="132" text-anchor="middle" font-weight="500">Outside hotline</text></g>
<path data-at="h2!" data-fx="draw" pathLength="1000" stroke-dasharray="1000" d="M920 56C1180 60 1400 120 1480 280" fill="none" stroke="var(--green)" stroke-width="7" />
<g data-at="h2!"><icon name="landmark" x="1500" y="300" size="72" /><text x="1500" y="412" text-anchor="middle" font-weight="500">Audit committee</text><text x="1500" y="454" class="ax" text-anchor="middle">The chair</text></g>
```

So Bear needs a second way. The points of focus in the trust services criteria call it a separate communication line, and you use it when the normal way doesn't work. [h1] Bear pays an outside company to run a hotline. The clerk can call it, and doesn't have to give a name. [h2] And the hotline sends every report straight to the chair of the audit committee. Look at who isn't on that path. [sk] The supervisor isn't, and neither is the supervisor's manager. That's the whole idea. [sep] If the report has to go through the person that it's about, or through somebody who reports to them, it isn't separate.

## Which one goes round? (try)

```screen
# Which of these would help the night clerk?
[left 60]
list numbers
- @v1 A new ticket category called "Concerns"
- @v2 Supervisors send every report to a vice president, each week
- @v3 A web form that goes to the chief compliance officer, with no name on it
[right]
countdown Which one goes round the supervisor?
--- @ans
# Only one of them skips the supervisor
table The idea | <Who gets it first | <Separate?
- @a1 New ticket category | The supervisor | No
- @a2 Weekly report | The supervisor | No
- @a3 Web form | The compliance officer | ==@a3+1 Yes==
```

Say that Bear didn't have a hotline yet, and three people had ideas. [v1] One wants a new category in the ticket system, called Concerns. [v2] One wants the supervisors to send every report up to a vice president, each week. [v3] And one wants a web form that goes to the chief compliance officer, with no name on it. Which one helps the night clerk? [stop] Stop the video here, and work it out. [pause 8] [ans] [a1] Who fills in the tickets? The supervisor does. [a2] And who decides what goes up to the vice president? The supervisor, again. [a3] The form is the only one that goes round. It doesn't have to be a phone. It has to reach somebody outside that chain.

## A line that nobody knows about (know)

```screen
# A hotline only works if people know it, and trust it
[left 50]
doc Employee handbook, page 14
- @p1 Tell your supervisor first
- @p2 (hl@p2) If you can't, call the hotline
- @p3 No name needed, and no punishment
[right]
doc Support page for clients
- @q1 Portal down? Call us
- @q2 Data got out? Write to security
- @q3 (hl@q3) No answer? Use this form
[full]
buckets
- @k1 CC2.2 ;; For people who work there
- @k2 CC2.3 ;; For people outside
```

Bear can have the best hotline in the world, and it's worth nothing if the clerk's never heard of it. So Bear has to tell people. [p1] For its own staff, it's in the handbook. Start with your supervisor. [p2] If you can't, here's the hotline. [p3] You don't have to give your name, and nobody may punish you for calling. [k1] That's {CC2.2|C C two point two}, internal communication. [q1] Clients never see that handbook. They need a page of their own, for when the portal's down, [q2] for when they think that their data got out, [q3] and for when nobody's listening. [k2] That's {CC2.3|C C two point three}, external communication. On the exam, look at who's being told.

## Four ways to find out (check)

```screen
# Each procedure answers its own question
table What you do | <What it tells you
- @t1 Read the handbook and the support page | Are people told?
- @t2 Ask who gets the reports, and watch them | Is somebody there?
- @t3 Follow some reports to the end | Did they arrive, and did it get fixed?
- @t4 Read the hotline's log | What happened to each call?
--- @lg
# The night clerk did call
doc Hotline log ;; June 3 to June 28
- @g1 June 3, 2:40 a.m. | Pay run signed, but not reviewed
- @g2 June 3, 9:00 a.m. | Sent to the audit committee's chair
- @g3 June 11 | Internal audit finds 9 more nights
- @g4 June 28 | New supervisor, and a second signature
```

Now you're the service auditor. How do you test all this? [t1] You read what people were given. That shows that they were told. [t2] You ask who gets the reports, and you watch them take one. [t3] You pick some reports, and follow each one to the end. Did it get to the right person, and did the thing get fixed? [t4] And you read the hotline's log. [lg] Here's Bear's, for June. [g1] At 2:40 in the morning, somebody calls. [g2] By nine, the chair of the audit committee has it. [g3] A week later, internal audit finds nine more nights like that one. [g4] And by the end of June, there's a new supervisor, and it takes two signatures. So that time, at least, the line worked.

## The client's report went missing (missing)

```screen
# The portal got fixed, and nobody wrote it down
[left 47]
doc Incident log ;; This year
- @m1 (hl@m1b) Outages | None
[right]
doc Credits paid to clients ;; This year
- @m2 Outage, August 14 | 300 clients
[full]
buckets
- @m3 The draft was written from the log ;; So it says that nothing happened
- @m4 The complaints say something did ;; @m4b DC4 may need it in the description
```

But go back to the first one, the client who couldn't get into the portal. That looked fine, too. Operations fixed it. So you look for it in Bear's incident log. [m1] And there's nothing. Then you look at what Bear paid back to its clients this year. [m2] Three hundred of them got a credit for August 14. The service line heard about it, and operations fixed it, [m1b] and nobody told the person who keeps the log. [m3] That's a problem for the description, because management wrote its draft from that log, and from nothing else. [m4] If the outage was a significant failure to keep Bear's promise, [m4b] {DC4|D C four} says that it has to be in there. So a complaint has two places to go. Somebody has to fix it, and somebody has to write it down.

## Where a good draft gets its facts (process)

```screen
# Ask the people who know
table What the draft says | <Who knows
- @f1 Promises to clients | The contracts, and the lawyers
- @f2 Incidents | The log, the service line, and billing
- @f3 Changes | The change records
- @f5 Controls | The people who do them
buckets
- @f6 Before management signs ;; Somebody else reads it
- @f7 Copied from last year? ;; What's new is missing
```

So how should Bear have written that draft? It goes to the people who know. [f1] For the promises, that's the contracts, and the lawyers. [f2] For the incidents, it's the log and the security team, but this year has shown Bear that the service line and billing know some things, too. [f3] The changes are in the change records. [f5] And if you want to know how a control works, ask the person who does it. [f6] Then somebody who didn't write the draft reads it, before management signs. [f7] And be careful if a draft looks just like last year's, with new dates on it. Whatever's new this year is what's missing.

## One from the book (question)

We're back at Polar. All four choices are good things for an auditor to do. The question asks about customers, and what they're told. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# Who is being told?
[left 30]
note @w1 Who? ;; Customers, so CC2.3
note @w2 What about them? ;; How they learn where to report
[right]
answers
- @x1 Inspect the employee handbook and security training materials ;; That's for Polar's own staff
- @x2 Trace a sample of help desk tickets through to their resolution ;; What happens after they report
- @x3 Observe the security team as it triages an incident alert ;; Nobody's telling customers anything
- @ok Inspect customer contracts and Polar's support website
```

[w1] Who's being told? Customers, so it's external, and that's {CC2.3|C C two point three}. [w2] And what do you want to know about them? How they find out where to report. [x1] The handbook tells people how to report, but only the 240 who work there. [x2] Following tickets to the end is about what happens after somebody's reported. It's a good test, and it answers another question. [x3] Watching the security team shows you how Polar handles an alert. [ok] So where would a customer look? In the contract, and on the support website. That's what you read.

## Where to go next (outro)

So for every complaint, ask who hears it, who fixes it, who writes it down, and which way it goes if the boss is the problem. [links] The full chapter is free on cpabear.com, with practice questions. [next] That's the planning. In the next video, we'll start testing Polar's controls. Four things have gone wrong, and we'll sort the bad design from the bad days. [date] See you there.
