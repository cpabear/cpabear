---
number: 11.7
title: Inside the line, or outside it?
subtitle: The boundaries of Bear's payroll system
bear: laptop
question: MCQ-ISC-00691
links: The System Description: the chapter, its practice questions, and a simulation
---

## The file that went to the wrong bakery (hook)

```screen
# The report was clean, and the file still got out
[left 50]
image soc-trust-boundary 1:1 w=430
[right]
note @b1 What got out ;; 30 people's bank accounts
note @b2 Bear's SOC 2 report ;; Security: a clean opinion
note @b3 So did the auditors miss it? ;; @b4 They never looked there
```

A bakery signs up with Bear. To get it started, a team at Bear loads the records of its 30 employees, [b1] and the file, with everybody's bank account in it, goes to a different bakery. The owner's furious. [b2] Bear has a {SOC 2|sock two} report about security, with a clean opinion. [b3] So how did the auditors miss this? [b4] They never looked there, because that team's work wasn't part of the system that the report was about. And nobody had told the bakery that. [title] In this video, we'll draw the line round Bear's payroll system, and put ten things on one side of it or the other.

## Follow one pay run (follow)

```screen
# Before you draw a line, follow one pay run
svg h=606
<g data-at="w1"><icon name="clock" x="142" y="80" size="72" /><text x="142" y="192" text-anchor="middle" font-weight="500">Time clocks</text><text x="142" y="234" class="ax" text-anchor="middle">Employers'</text></g>
<g data-at="w2" data-fx="fade"><road y="116" from="205" to="445" data-at="w2" /></g>
<g data-at="w2"><icon name="monitor" x="500" y="80" size="72" /><text x="500" y="192" text-anchor="middle" font-weight="500">Portal</text></g>
<g data-at="w3" data-fx="fade"><road y="116" from="565" to="775" data-at="w3" /></g>
<g data-at="w3"><icon name="calculator" x="840" y="80" size="72" /><text x="840" y="192" text-anchor="middle" font-weight="500">Payroll program</text></g>
<g data-at="w4"><icon name="database" x="500" y="320" size="72" /><text x="500" y="432" text-anchor="middle" font-weight="500">Database</text></g>
<g data-at="w5"><icon name="server" x="840" y="320" size="72" /><text x="840" y="432" text-anchor="middle" font-weight="500">Servers</text><text x="840" y="474" class="ax" text-anchor="middle">At Kingfisher</text></g>
<g data-at="w6" data-fx="fade"><road y="116" from="905" to="1115" data-at="w6" /></g>
<g data-at="w6"><icon name="file-text" x="1180" y="80" size="72" /><text x="1180" y="192" text-anchor="middle" font-weight="500">Bank file</text></g>
<g data-at="w7" data-fx="fade"><road y="116" from="1245" to="1490" data-at="w7" /></g>
<g data-at="w7"><icon name="landmark" x="1550" y="80" size="72" /><text x="1550" y="192" text-anchor="middle" font-weight="500">The bank</text></g>
```

Management draws this line, and you check it. So before you look at theirs, follow one pay run from the beginning to the end. [w1] An employer's time clocks count the hours. [w2] Somebody at the employer uploads them to Bear's portal. [w3] The payroll program works out what everybody's owed, [w4] with the pay rates in Bear's database. [w5] All of that runs on servers in Kingfisher's data center. [w6] Then the program makes a file, [w7] and sends it to the bank, and the bank pays people. That's one walkthrough. Now you know what it takes to pay somebody.

## One question draws the line (line)

```screen
# Is it needed for payroll, or for Bear's promises?
svg h=606
<path data-at="ln!" data-fx="draw" data-d="2" d="M330 170V530Q330 570 370 570H1310Q1350 570 1350 530V170M1350 62V44Q1350 4 1310 4H524M372 4H370Q330 4 330 44V62" pathLength="1000" stroke-dasharray="1000" fill="none" stroke="var(--green)" stroke-width="5" />
<g data-at="ln!+1.4" data-fx="fade"><circle cx="330" cy="62" r="7" fill="var(--green)" /><circle cx="330" cy="170" r="7" fill="var(--green)" /><circle cx="1350" cy="62" r="7" fill="var(--green)" /><circle cx="1350" cy="170" r="7" fill="var(--green)" /><text x="448" y="17" text-anchor="middle" font-weight="500" style="fill:var(--green-text)">Inside</text></g>
<icon name="clock" x="142" y="80" size="72" /><text x="142" y="192" text-anchor="middle" font-weight="500">Time clocks</text><text x="142" y="234" class="ax" text-anchor="middle">Employers'</text>
<road y="116" from="205" to="445" data-at="start" />
<icon name="monitor" x="500" y="80" size="72" /><text x="500" y="192" text-anchor="middle" font-weight="500">Portal</text>
<road y="116" from="565" to="775" data-at="start" />
<icon name="calculator" x="840" y="80" size="72" /><text x="840" y="192" text-anchor="middle" font-weight="500">Payroll program</text>
<road y="116" from="905" to="1115" data-at="start" />
<icon name="file-text" x="1180" y="80" size="72" /><text x="1180" y="192" text-anchor="middle" font-weight="500">Bank file</text>
<icon name="database" x="500" y="320" size="72" /><text x="500" y="432" text-anchor="middle" font-weight="500">Database</text>
<icon name="server" x="840" y="320" size="72" /><text x="840" y="432" text-anchor="middle" font-weight="500">Servers</text><text x="840" y="474" class="ax" text-anchor="middle">At Kingfisher</text>
<road y="116" from="1245" to="1490" data-at="start" />
<icon name="landmark" x="1550" y="80" size="72" /><text x="1550" y="192" text-anchor="middle" font-weight="500">The bank</text>
<g data-at="ln!+1.4" data-fx="fade"><g style="--road:var(--text);--quiet:var(--text)"><road y="116" from="205" to="445" data-at="ln+1.4" /><road y="116" from="1245" to="1490" data-at="ln+1.4" /></g></g>
<g data-at="kf!"><icon name="server" x="840" y="320" size="72" class="green" /></g>
<g data-at="kfs!"><text x="840" y="516" class="ax" text-anchor="middle">Say who runs them</text></g>
<g data-at="ck!" data-fx="fade"><text x="142" y="17" class="ax" text-anchor="middle" font-weight="500">Outside</text><text x="1550" y="17" class="ax" text-anchor="middle" font-weight="500">Outside</text></g>
```

So where does the line go? There's one question to ask about each thing. Is it needed to provide the service, or to keep the promises that Bear makes about it? [ln] The portal, the program, and the database are easy. Without them, nobody gets paid. [kf] Now, what about Kingfisher's servers? Bear carved Kingfisher out, so you might want to put them outside. Don't. Carving out decides whose controls you test. It doesn't decide what the system is. [kfs] The payroll runs on those servers, so they're inside, and the description has to say who runs them. [ck] And the time clocks belong to the employers. Bear can't pay anybody without the hours, but they show up ready to use. So the clocks are outside, and so is the bank.

## What crosses the line (cross)

```screen
# Three things cross the line
svg h=606
<path d="M330 170V530Q330 570 370 570H1310Q1350 570 1350 530V170M1350 62V44Q1350 4 1310 4H524M372 4H370Q330 4 330 44V62" fill="none" stroke="var(--green)" stroke-width="5" /><circle cx="330" cy="62" r="7" fill="var(--green)" /><circle cx="330" cy="170" r="7" fill="var(--green)" /><circle cx="1350" cy="62" r="7" fill="var(--green)" /><circle cx="1350" cy="170" r="7" fill="var(--green)" /><text x="448" y="17" text-anchor="middle" font-weight="500" style="fill:var(--green-text)">Inside</text>
<text x="142" y="17" class="ax" text-anchor="middle" font-weight="500">Outside</text><text x="1550" y="17" class="ax" text-anchor="middle" font-weight="500">Outside</text>
<g style="color:var(--quiet)"><icon name="clock" x="142" y="80" size="72" /></g><text x="142" y="192" class="ax" text-anchor="middle" font-weight="500">Time clocks</text><text x="142" y="234" class="ax" text-anchor="middle">Employers'</text>
<g style="--road:var(--text);--quiet:var(--text)"><road y="116" from="205" to="445" data-at="start" /></g>
<icon name="monitor" x="500" y="80" size="72" /><text x="500" y="192" text-anchor="middle" font-weight="500">Portal</text>
<road y="116" from="565" to="775" data-at="start" />
<icon name="calculator" x="840" y="80" size="72" /><text x="840" y="192" text-anchor="middle" font-weight="500">Payroll program</text>
<road y="116" from="905" to="1115" data-at="start" />
<icon name="file-text" x="1180" y="80" size="72" /><text x="1180" y="192" text-anchor="middle" font-weight="500">Bank file</text>
<icon name="database" x="500" y="320" size="72" /><text x="500" y="432" text-anchor="middle" font-weight="500">Database</text>
<icon name="server" x="840" y="320" size="72" /><text x="840" y="432" text-anchor="middle" font-weight="500">Servers</text><text x="840" y="474" class="ax" text-anchor="middle">At Kingfisher</text>
<g style="--road:var(--text);--quiet:var(--text)"><road y="116" from="1245" to="1490" data-at="start" /></g>
<g style="color:var(--quiet)"><icon name="landmark" x="1550" y="80" size="72" /></g><text x="1550" y="192" class="ax" text-anchor="middle" font-weight="500">The bank</text>
<road y="116" from="205" to="445" data-at="x1" class="green" />
<road y="116" from="1245" to="1490" data-at="x2" class="green" />
<g data-at="x3!"><g style="color:var(--quiet)"><icon name="users" x="1550" y="320" size="72" /></g><text x="1550" y="432" class="ax" text-anchor="middle" font-weight="500">HR system</text></g>
<g data-at="x4!" data-fx="fade"><rect x="1340" y="302" width="20" height="108" fill="#ffffff" /><circle cx="1350" cy="302" r="7" fill="var(--green)" /><circle cx="1350" cy="410" r="7" fill="var(--green)" /></g>
<road y="356" from="1490" to="1245" data-at="x4+0.3" class="green" />
<rect data-at="x5" data-fx="sweep" x="1122" y="419" width="116" height="15" fill="var(--marker)" />
<g data-at="x4!"><icon name="user-x" x="1180" y="320" size="72" /><text x="1180" y="432" text-anchor="middle" font-weight="500">Notice</text><text x="1180" y="474" class="ax" text-anchor="middle">Somebody left</text></g>
```

The hard part is what goes across. [x1] The hours come in. Once they're in the portal, they're Bear's to look after. [x2] The bank file goes out. Making it and sending it are inside. What the bank does with it is outside. And here's one that people get wrong. [x3] Bear has an {HR|H R} system, for its own staff. It has nothing to do with paying the bakery's people, so it's outside. But say that somebody leaves Bear. [x4] The {HR|H R} system sends a notice to IT, and that's what tells IT to shut off the login. If that notice stops, a person who doesn't work there any more can still open the payroll. [x5] So the system's outside, and the notice is inside.

## What the draft left out (draft)

```screen
# Two things that Bear left out of its draft
[left 47]
doc Bear's draft ;; What is inside
- Portal, program, database
- Servers at Kingfisher
[right]
doc Your notes ;; What you saw at Bear
- All of those, and two more
- @g1 (hl@g1b) A tool that watches for break-ins
- @g2 (hl@g2b) A phone line for clients' problems
[full]
note @g3 Neither one pays anybody ;; @g4 But Bear promises security, and it needs them both for that
```

Now look at the line that Bear drew. This is its draft, and these are your notes, from the network diagram and from walking around. What's missing? [g1] There's a tool that watches for break-ins, and looks for weak spots. [g2] And there's a phone line that clients call when something's wrong. Bear says that those aren't payroll. [g3] And it's true, neither one pays anybody. But remember the second half of the question. Bear promises security. [g1b] The tool is how it keeps that promise, [g2b] and the phone line is how it hears that something's gone wrong. [g4] So both of them are inside. You tell Bear what you found, and Bear changes the draft. You don't write it. If you did, you'd be checking your own work.

## Three more for you (guess)

```screen
# Inside, or outside?
[left 58]
list numbers
- @v1 The billing system ;; It sends clients their invoices
- @v2 The new-client team ;; It loads new records, with its own tools
- @v3 The company that cleans Bear's offices
[right]
countdown Where does each one go?
image tracker 1:1 w=280
--- @ans
# All ten are on the map
svg h=606
<path d="M330 156V564Q330 604 370 604H1310Q1350 604 1350 564V348M1350 240V156M1350 48V44Q1350 4 1310 4H524M372 4H370Q330 4 330 44V48" fill="none" stroke="var(--green)" stroke-width="5" /><circle cx="330" cy="48" r="7" fill="var(--green)" /><circle cx="330" cy="156" r="7" fill="var(--green)" /><circle cx="1350" cy="48" r="7" fill="var(--green)" /><circle cx="1350" cy="156" r="7" fill="var(--green)" /><circle cx="1350" cy="240" r="7" fill="var(--green)" /><circle cx="1350" cy="348" r="7" fill="var(--green)" /><text x="448" y="17" text-anchor="middle" font-weight="500" style="fill:var(--green-text)">Inside</text>
<text x="142" y="17" class="ax" text-anchor="middle" font-weight="500">Outside</text><text x="1550" y="17" class="ax" text-anchor="middle" font-weight="500">Outside</text>
<g style="color:var(--quiet)"><icon name="clock" x="142" y="70" size="64" /></g><text x="142" y="170" class="ax" text-anchor="middle" font-weight="500">Time clocks</text>
<g style="--road:var(--text);--quiet:var(--text)"><road y="102" from="205" to="445" data-at="ans" /></g>
<icon name="monitor" x="500" y="70" size="64" /><text x="500" y="170" text-anchor="middle" font-weight="500">Portal</text>
<road y="102" from="565" to="775" data-at="ans" />
<icon name="calculator" x="840" y="70" size="64" /><text x="840" y="170" text-anchor="middle" font-weight="500">Payroll program</text>
<road y="102" from="905" to="1115" data-at="ans" />
<icon name="file-text" x="1180" y="70" size="64" /><text x="1180" y="170" text-anchor="middle" font-weight="500">Bank file</text>
<icon name="database" x="500" y="262" size="64" /><text x="500" y="362" text-anchor="middle" font-weight="500">Database</text>
<icon name="server" x="840" y="262" size="64" /><text x="840" y="362" text-anchor="middle" font-weight="500">Servers</text><text x="840" y="402" class="ax" text-anchor="middle">At Kingfisher</text>
<g style="--road:var(--text);--quiet:var(--text)"><road y="102" from="1245" to="1490" data-at="ans" /></g>
<g style="color:var(--quiet)"><icon name="landmark" x="1550" y="70" size="64" /></g><text x="1550" y="170" class="ax" text-anchor="middle" font-weight="500">The bank</text>
<g style="color:var(--quiet)"><icon name="users" x="1550" y="262" size="64" /></g><text x="1550" y="362" class="ax" text-anchor="middle" font-weight="500">HR system</text>
<g style="--road:var(--text);--quiet:var(--text)"><road y="294" from="1490" to="1245" data-at="ans" /></g>
<icon name="user-x" x="1180" y="262" size="64" /><text x="1180" y="362" text-anchor="middle" font-weight="500">Notice</text><text x="1180" y="402" class="ax" text-anchor="middle">Somebody left</text>
<icon name="bell-ring" x="670" y="446" size="64" /><text x="670" y="546" text-anchor="middle" font-weight="500">Security tools</text>
<icon name="headset" x="1010" y="446" size="64" /><text x="1010" y="546" text-anchor="middle" font-weight="500">Service line</text>
<g data-at="a1!"><g style="color:var(--quiet)"><icon name="receipt" x="142" y="262" size="64" /></g><text x="142" y="362" class="ax" text-anchor="middle" font-weight="500">Billing</text><g data-at="s1!"><text x="142" y="402" class="ax" text-anchor="middle">Say so</text></g></g>
<g data-at="a2!"><g style="color:var(--quiet)"><icon name="user-plus" x="142" y="446" size="64" /></g><text x="142" y="546" class="ax" text-anchor="middle" font-weight="500">New-client team</text><g data-at="s2!"><text x="142" y="586" class="ax" text-anchor="middle">Say so</text></g></g>
<g data-at="a3!"><g style="color:var(--quiet)"><icon name="spray-can" x="1550" y="446" size="64" /></g><text x="1550" y="546" class="ax" text-anchor="middle" font-weight="500">Cleaners</text></g>
```

There are three left. [v1] The billing system sends clients their invoices. [v2] The new-client team loads the records when somebody signs up, and it has its own tools for that. [v3] And a company cleans the offices. Inside, or outside? [stop] Stop the video here, and work it out. [pause 8] [ans] All three are outside. [a1] Bear can pay people without sending an invoice. [a2] The new-client team is a separate team with separate tools, and once it's finished, the payroll runs without it. [a3] And the cleaners have nothing to do with it. But look at the first two again. A client could easily think that they were covered. [s1] So for billing, [s2] and for new clients, the description has to say it in so many words: this is not part of the system.

## The sentence that was missing (say)

```screen
# One sentence would have told the bakery
[left 56]
doc Description of Bear's payroll system
- @p1 The system includes the client portal, the payroll program, and the servers at Kingfisher.
- @p2 (hl@p2+1) Loading a new client's records is done by a separate system, and is not covered here.
[right]
note @q1 Would it have stopped the mistake? ;; No
note @q2 What would it have done? ;; The bakery would have known to ask
note @q3 Who should have seen to it? ;; Bear's management, and its auditors
image cloud-shared-layers 1:1 w=280
```

And that's what went wrong for the bakery. Bear was allowed to leave that team out. [p1] The description said what was inside, [p2] and it never said this. [q1] Now, a sentence doesn't stop a file from going to the wrong place. [q2] But the owner would have read it, and asked, "Then who checks that part?" [q3] Bear should've written it, and its auditors should've asked for it. The opinion only covers what's inside the line, so the reader has to know where that line is.

## Five kinds of things (five)

```screen
# Look for five kinds of things inside
[left 68]
table Kind | <At Bear
- @k1 Infrastructure | Kingfisher's servers, and the network
- @k2 Software | The portal, and the payroll program
- @k3 People | Operators, security staff, and the service line
- @k4 Procedures | Shutting off a login when somebody leaves
- @k5 Data | Hours, pay rates, and the bank file
[right]
image sql-table-join 1:1 w=370
```

How do you know that you haven't forgotten something? For a {SOC 2|sock two}, there are five kinds of things to look for. We've got all of them already. [k1] Infrastructure is the servers and the network. [k2] Software is the portal and the program. [k3] People are the ones who run it, watch it, and answer the phone. [k4] Procedures are what they do, like shutting off a login when that notice comes. [k5] And data is the hours, the pay rates, and the bank file. If the draft only has the first two, it's described a pile of computers. It hasn't described a system.

## One from the book (question)

This time, it's Grizzly, which stores documents in the cloud and promises to keep them safe. Ask our one question, and don't forget the second half. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# Needed for the service, or for the promise?
[left 32]
note @w1 The service ;; Storing documents
note @w2 The promise ;; Keeping them safe
image data-center 1:1 w=260
[right]
answers
- @x1 The website Grizzly uses to market the service to prospects ;; It sells the service
- @x2 The billing system that invoices customers each month ;; Outside, and the description can say so
- @x3 The general ledger system Grizzly uses for its own books ;; It's about Grizzly itself
- @ok The key management service that encrypts stored documents
```

[w1] The service is storing documents. [w2] The promise is security. [x1] The website brings in new customers, but nobody's documents depend on it. [x2] The billing system's outside, the same as Bear's. Customers see those invoices, so the description should say that it isn't covered, if they might think it was. [x3] The general ledger is for Grizzly's own books. [ok] That leaves the keys. Every document is locked with one. If somebody gets the keys, they get the documents. It's a tool that makes a control work, so it's inside.

## Where to go next (outro)

So ask if the service needs it, then ask if the promise needs it, and if a reader could get it wrong, say so. [links] The full chapter is free on cpabear.com, with practice questions and a simulation. [next] In the next video, we'll read all of Polar's draft description, one line at a time, and mark up what has to change. [date] See you there.
