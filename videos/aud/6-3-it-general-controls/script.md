---
number: 6.3
title: IT general controls: // who can change the program?
subtitle: How one extra zero got into a payment program
bear: isc
question: MCQ-AUD-00342
---

## One extra zero (hook)

```screen
# Which line has the extra zero?
[left 50]
code January
- if payment > 5000:
- > wait_for_manager()
- else:
- > pay_now()
[right]
code October
- (hl@zero) if payment > 50000:
- > wait_for_manager()
- else:
- > pay_now()
```

This is a small piece of the program that pays the bills at Ursa Security. If a payment is over $5,000, it waits for a manager. At least, that's what it said in January. By October, [zero] it said $50,000. Somebody added a zero. Nothing broke, and nobody got an error message. But for months, payments of $12,000 and $30,000 went out, and no manager ever saw them. How does a zero get into a program without anybody noticing? [title] In this video, we'll follow one change, from the day somebody asks for it to the day it goes live, and find the places where that zero should've been stopped.

## What the control stands on (base)

```screen
# The approval stood on something else
svg h=470
<g data-at="i1"><icon name="stamp" x="210" y="0" size="56" /><text x="210" y="116" text-anchor="middle">Approval<tspan x="210" dy="46">over $5,000</tspan></text><path d="M210 192V244" stroke="var(--line)" stroke-width="4" /></g>
<g data-at="i2"><icon name="files" x="630" y="0" size="56" /><text x="630" y="116" text-anchor="middle">Three-way<tspan x="630" dy="46">match</tspan></text><path d="M630 192V244" stroke="var(--line)" stroke-width="4" /></g>
<g data-at="i3"><icon name="receipt-text" x="1050" y="0" size="56" /><text x="1050" y="116" text-anchor="middle">Duplicate<tspan x="1050" dy="46">bill check</tspan></text><path d="M1050 192V244" stroke="var(--line)" stroke-width="4" /></g>
<g data-at="i4"><icon name="table" x="1470" y="0" size="56" /><text x="1470" y="116" text-anchor="middle">Payments<tspan x="1470" dy="46">report</tspan></text><path d="M1470 192V244" stroke="var(--line)" stroke-width="4" /></g>
<g data-at="b" data-fx="fade"><bar x="0" y="260" width="1680" class="green" lines="120" /></g>
<g data-at="b" data-fx="fade"><text x="0" y="396" font-weight="500">General IT controls</text></g>
<g data-at="b" data-fx="fade"><text x="0" y="446" class="ax">Who can get in, who can change it, and whether it ran last night</text></g>
```

There was nothing wrong with the approval itself. [i1] It lives inside one program, and it works on every payment, so we call it an application control. The same program has others. [i2] It matches the bill to the order. [i3] It looks for the same bill twice. [i4] And it prints a report that the controller reads every month. But all four of them are just lines of code. If somebody can change the code, they can change any of them. [b] So underneath, you need general IT controls. The exam's blueprint calls them IT general controls. It's the same thing. They don't look at any one payment. They look after the program itself.

## Five stops (path)

```screen
# Every change should make five stops
svg h=470
<trail y="190" stops="c1 150, c2 495, c3 840, c4 1185, c5 1530" />
<g data-at="c1"><icon name="file-text" x="150" y="102" size="50" /><text class="sm" x="150" y="256" text-anchor="middle">Somebody<tspan x="150" dy="42">asks</tspan></text></g>
<g data-at="c2"><icon name="terminal" x="495" y="102" size="50" /><text class="sm" x="495" y="256" text-anchor="middle">A programmer<tspan x="495" dy="42">writes it</tspan></text></g>
<g data-at="c3"><icon name="search-check" x="840" y="102" size="50" /><text class="sm" x="840" y="256" text-anchor="middle">It gets<tspan x="840" dy="42">tested</tspan></text></g>
<g data-at="c4"><icon name="stamp" x="1185" y="102" size="50" /><text class="sm" x="1185" y="256" text-anchor="middle">Two people<tspan x="1185" dy="42">approve it</tspan></text></g>
<g data-at="c5"><icon name="server" x="1530" y="102" size="50" /><text class="sm" x="1530" y="256" text-anchor="middle">Somebody else<tspan x="1530" dy="42">moves it live</tspan></text></g>
<g data-at="c3+1.5" data-fx="fade"><text x="840" y="380" class="ax" text-anchor="middle">In a copy</text></g>
<g data-at="c4+1.5" data-fx="fade"><text x="1185" y="380" class="ax" text-anchor="middle">IT and business</text></g>
```

So how should a change get into a program? There are five stops. [c1] First, somebody who needs the change asks for it, in writing. [c2] A programmer writes it. [c3] Then it gets tested, and not on the real thing. The company keeps a separate copy of the system, so that a mistake can't touch a real payment. [c4] Next, it gets approved, and by two sides. IT says that it works. And the business owner, who might be the controller, says that it's what they asked for. [c5] And at the end, somebody moves it into the live system. They call that production. The person who does that can't be the person who wrote it. If you remember one thing from this video, make it that one.

## How the zero got in (skip)

```screen
# One person had both ends
svg h=560
<trail y="190" stops="z1 150, c2 495, z3 840, z4 1185, c5 1530" />
<g data-at="z1"><icon name="file-text" x="150" y="102" size="50" /><text class="sm" x="150" y="256" text-anchor="middle">No<tspan x="150" dy="42">request</tspan></text></g>
<g data-at="c2"><icon name="terminal" x="495" y="102" size="50" /><text class="sm" x="495" y="256" text-anchor="middle">Marlow<tspan x="495" dy="42">wrote it</tspan></text></g>
<g data-at="z3"><icon name="search-check" x="840" y="102" size="50" /><text class="sm" x="840" y="256" text-anchor="middle">No<tspan x="840" dy="42">test</tspan></text></g>
<g data-at="z4"><icon name="stamp" x="1185" y="102" size="50" /><text class="sm" x="1185" y="256" text-anchor="middle">No<tspan x="1185" dy="42">approval</tspan></text></g>
<g data-at="c5"><icon name="server" x="1530" y="102" size="50" /><text class="sm" x="1530" y="256" text-anchor="middle">Marlow moved<tspan x="1530" dy="42">it live</tspan></text></g>
<arrow x="457" y="400" width="1111" class="green" data-at="jump" text="Straight from the programmer to the live system" />
```

Now watch the zero. Marlow is a programmer at Ursa. [z1] Nobody asked for a new limit. [c2] But in June, Marlow opened the payment program, meaning to work on something else, and typed one zero too many. [z3] Nobody tested it, [z4] and nobody approved it. [c5] Then Marlow moved the program into production. That was allowed. Marlow had access to both ends. [jump] So the zero went straight through. In this story, it was an accident. But it didn't have to be. If one person can write the code and put it to work, that person can turn off any control in the program. It's the same problem as somebody who handles the cash and keeps the records.

## Pick a change (log)

```screen
# Which of these changes would worry you?
table Change | Written by | Tested | Approved by | Moved by
- 2201 | Marlow | Yes | IT and controller | Perry
- 2204 | Marlow | Yes | ==@a2 IT== | Perry
- 2207 | Marlow | ==@a3 No== | ==@a3 Nobody== | ==@a3 Marlow==
- 2210 | Perry | Yes | IT and controller | ==@a4 Perry==
countdown Three have a problem
```

So what does the auditor do? You get a list of every change that went live this year, and you get it from the system. If you asked for a stack of approved requests, the zero wouldn't be in it. Then you pick some, and check the stops. Here are four of them, and three have a problem. Can you find them? [stop] Stop the video here, and work it out. [pause 8] The first one's fine. [a2] On 2204, IT approved it, but nobody from the business did. Maybe it works perfectly, and it isn't what anybody wanted. [a3] 2207 is our zero, and it missed almost everything. [a4] And 2210 looks good, until you see that Perry wrote it, and Perry moved it. It had two approvals. But Perry could've changed it again on the way in.

## When it can't wait (emer)

```screen
# An emergency can skip the line, but it has to go back
timeline 0..10 pad=170
- @e1 0 Saturday, 11 p.m. ;; Payments stop
- @e2 2.5 Temporary access ;; Just for this
- @e3 5 It's fixed ;; And written down
- @e4 7.5 Access ends ;; The same night
- @e5 10 Monday ;; Tested and approved
```

What if it can't wait? [e1] It's Saturday night, and the payment program crashes. Nobody's going to call a meeting. So companies have an emergency path, and that's fine, if it's done right. [e2] The programmer gets access to the live system, just for this, and everything they do gets logged. [e3] They fix it, and write down what they changed. [e4] The access gets shut off. [e5] And on Monday, the change goes back through the stops that it skipped. Somebody tests it, and both sides approve it. Then watch how often this happens. If half of the changes at Ursa are emergencies, people have found a way around the rules.

## Who can get in (access)

```screen
# The other door: who can get in?
[left 42]
image badge 4:3 ;; An employee on their last day, handing a badge and a laptop to someone at a front desk
[right]
table tight Ask | At Ursa
- @p1 Does the job need it? | Only what the job needs
- @p2 Has the job ended? | Access ends, too
- @p3 Is the list still right? | Managers review it
- @p4 Can they do anything? | Someone else reads the log
```

Changes are one kind of general control. Access is another. Who can get into the system at all, and what can they do there? [p1] People should get what their job needs, and nothing more. That's called least privilege. [p2] When the job ends, so does the access, [p3] and every so often, managers go down the list, and ask if everybody on it still belongs there. [p4] Then there are the administrators, who can do nearly anything. You can't take that away, because somebody has to keep the system running. So you keep a log of what they do, one that they can't edit, and somebody else reads it. If they read their own log, that isn't a control.

## And did it run? (ops)

```screen
# The third kind: did it run last night?
[left 56]
doc Nightly posting job ;; Subledgers to the general ledger
- @n1 Monday | Finished, 2:10 a.m.
- (hl@n2) @n2 Tuesday | Failed, 1:52 a.m.
- @n3 Alert to IT | 1:53 a.m.
- @n4 Rerun in full | 6:40 a.m.
[right]
note @bk The backup ;; @bk2 When did anybody last try to restore it?
```

And the third kind is about operations. Every night, Ursa's system posts the day's work to the general ledger. [n1] On Monday, it ran. [n2] On Tuesday, it didn't. What if nobody noticed? Then a day of payments isn't in the books. [n3] So the system sends an alert, [n4] and IT confirms that the whole job ran again before anybody starts work. [bk] Backups go here, too. A company can make one every night for years, [bk2] and find out that it doesn't work on the day that it needs it. So it tests them.

## What it does to the audit (audit)

```screen
# One test covers a year, if nobody changed the program
timeline 0..12 pad=170
- @t 2.5 March ;; Test one payment
- @z 5.5 June ;; The zero goes in
- @o 9.5 October ;; $30,000 goes out
- @g span green 0..12 With strong change controls, March covers the year
--- @bad
# Without them, everything above is in doubt
svg h=470
<g ><icon name="stamp" x="210" y="0" size="56" /><text x="210" y="116" text-anchor="middle">Approval<tspan x="210" dy="46">over $5,000</tspan></text><path d="M210 192V244" stroke="var(--line)" stroke-width="4" /></g>
<g ><icon name="files" x="630" y="0" size="56" /><text x="630" y="116" text-anchor="middle">Three-way<tspan x="630" dy="46">match</tspan></text><path d="M630 192V244" stroke="var(--line)" stroke-width="4" /></g>
<g ><icon name="receipt-text" x="1050" y="0" size="56" /><text x="1050" y="116" text-anchor="middle">Duplicate<tspan x="1050" dy="46">bill check</tspan></text><path d="M1050 192V244" stroke="var(--line)" stroke-width="4" /></g>
<g ><icon name="table" x="1470" y="0" size="56" /><text x="1470" y="116" text-anchor="middle">Payments<tspan x="1470" dy="46">report</tspan></text><path d="M1470 192V244" stroke="var(--line)" stroke-width="4" /></g>
<g data-at="bad" data-fx="fade"><bar x="0" y="260" width="1680" class="hatch" lines="120" /></g>
<text x="0" y="396" font-weight="500">Weak general IT controls</text>
<g data-at="more" data-fx="fade"><text x="0" y="446" class="ax">Test much more, or get the evidence some other way</text></g>
```

Why does an auditor care so much? Because of how you test a computer. [t] In March, you follow one payment of $6,000 through Ursa's system, and it waits for a manager. A computer does the same thing every time, so one test can be enough for the whole year. [g] But only if nobody changed the program. And you know that from the general controls. [z] At Ursa, somebody did change it. [o] So your test in March says nothing about October. [bad] And it isn't only the approval. If Marlow could change one line, Marlow could change any of them. So the match, the duplicate check, and the report are in doubt, too. The exam's word for that is pervasive. [more] Now you'll have to test a lot more, or find your evidence somewhere else.

## Before you answer (recap)

```screen
# Match the control to the hole
recap
- @r1 A bad change got in | Request, test, approve, and a different person moves it
- @r2 The wrong person got in | Give less, and take it back on time
- @r3 The job didn't run | Alerts, reruns, and tested backups
- @r4 The hole is in the base | Every control in that program is in doubt
```

When a question gives you a weakness, ask which hole it is. [r1] If a bad change got in, look at the five stops. [r2] If the wrong person got in, look at access. [r3] If something didn't run, it's operations. [r4] And if the hole is in any of these, everything that sits on top of it is in doubt.

## Your turn (question)

Here's one from the book. People have left Polar, and 14 of them can still sign in. All four choices are real controls, and good ones. You want the one that fixes this hole. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# Who knew that they had left?
[left 40]
table At Polar |
- @k1 HR | Knew
- @k2 The manager | Had to ask IT
- @k3 IT | Never heard
- @k4 14 accounts | Still open
[right]
answers
- @x1 Requiring all users to change their ERP passwords... ;; They can change theirs, too
- @ok Using HR's termination records...
- @x2 Restricting entry to the server room... ;; They can sign in from anywhere
- @x3 Requiring multi-factor authentication... ;; These were not administrators
```

How did those accounts stay open? [k2] At Polar, IT waits for the manager to ask. Managers get busy, and they forget. [k3] So IT never hears about it, [k4] and 14 accounts are still open. But somebody always knows when a person leaves. [k1] HR does, because it stops paying them. [ok] So let HR's records tell IT, every time, and nobody has to remember anything. [x1] New passwords every 90 days won't help. If your account still works, you can change the password, too. [x2] A locked server room keeps people away from the machines, but nobody has to touch the machine to sign in. [x3] And a stronger login for administrators does nothing about two clerks from accounts payable.

## Where to go next (outro)

So the zero didn't get in because the approval was bad. It got in because one person could reach both ends. [links] The full chapter is free on cpabear.com, along with practice questions on all three kinds. [next] In the next video, we'll go up a level, to the controls inside the program. We'll type in a batch of invoices with a mistake in it, and see which total catches it. [date] See you there.
