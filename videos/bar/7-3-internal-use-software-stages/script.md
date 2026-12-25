---
number: 7.3
title: Software for your own use: // three stages
subtitle: Two invoices for $12,000, and only one is an asset
bear: laptop
question: MCQ-BAR-01480
---

## Two invoices (hook)

```screen
# Same programmer, same price
[left 50]
doc Invoice ;; March 10
- @a Comparing ways to build it | 
- @a 100 hours | $12,000
[right]
doc Invoice ;; June 10
- @b Building it | 
- @b 100 hours | $12,000
[full]
text @q One is an expense, and one is an asset. **Which is which?**
```

Panda Industries wants a system to plan its deliveries, and it can't find one that it likes. So it's going to build one. Here are two invoices from the programmer that it hired. [a] In March, she spent 100 hours comparing ways to build it. $12,000. [b] In June, she spent 100 hours building it. It's the same person, for the same $12,000. [q] But one of these goes straight to expense, and the other one becomes an asset. [title] In this video, we'll take the whole stack of invoices, and drop each one where it belongs.

## Who is it for? (who)

```screen
# Panda is building it for itself
[left 50]
image dispatch 4:3 ;; A dispatcher at a large screen of delivery routes, a programmer beside them typing on a laptop, delivery vans in the yard outside the window
[right]
note @own Internal-use software ;; @plan No plan to sell it
note @when When was it? ;; @what What was it for?
```

One thing before we start. Panda is building this for its own drivers. [own] That's called internal-use software, and it means that the company will use it to run its own business. [plan] It has no plan to sell it to anybody. If it did, a different set of rules would apply, and that's the next video. So for software like Panda's, you'll ask two questions about every cost. [when] When was it, [what] and what was it for? Let's start with when.

## Three stages (stages)

```screen
# The stage comes first
svg h=430
<trail y="170" stops="s1 280, s2 840, s3 1400" />
<g data-at="s1"><icon name="lightbulb" x="280" y="80" size="60" /><text x="280" y="244" text-anchor="middle" font-weight="500">Preliminary project</text><text x="280" y="292" text-anchor="middle" class="ax">Should we? How?</text></g>
<g data-at="s2"><icon name="hammer" x="840" y="80" size="60" /><text x="840" y="244" text-anchor="middle" font-weight="500">Application development</text><text x="840" y="292" text-anchor="middle" class="ax">Design, code, and test</text></g>
<g data-at="s3"><icon name="truck" x="1400" y="80" size="60" /><text x="1400" y="244" text-anchor="middle" font-weight="500">Post-implementation</text><text x="1400" y="292" text-anchor="middle" class="ax">Train, run, and fix</text></g>
<g data-at="e1" data-hide="1"><text x="280" y="396" text-anchor="middle" style="font-size:48px">Expense</text></g>
<g data-at="e2" data-hide="1"><rect x="745" y="350" width="190" height="64" style="fill:var(--tint)" /><text x="840" y="396" text-anchor="middle" style="font-size:48px">Asset</text></g>
<g data-at="e3" data-hide="1"><text x="1400" y="396" text-anchor="middle" style="font-size:48px">Expense</text></g>
text @new The exam tests these stages through December 31, 2027
```

In FAR, you saw these three stages for software that somebody else wrote. They work the same way when you build it yourself. [s1] First comes the preliminary project stage. Panda is still asking questions. Should we do this? How? With whom? [s2] Then it's the application development stage. Now somebody is really building the thing. They design it, write the code, and test it. [s3] And after that, it's running. You train people, and you fix what breaks. [e1] While it's only an idea, there's nothing to put on the books, so the costs are an expense. [e2] While it's being built, the costs are making an asset. [e3] And once it runs, you're just keeping it running, so that's an expense again. [new] There's a new standard that will drop these stages. But the exam won't ask about it until 2028.

## When the asset starts (start)

```screen
# The asset starts with a decision
timeline 0..12 pad=70 w=300
- @t1 3 March 31 ;; Study is done
- @t2 5 June 1 ;; Money is approved
- @t3 9 October 1 ;; Testing is done
- @t4 12 January 1 ;; Drivers use it
- @cap span green 5..9 Capitalize
[left 50]
note @c1 To start ;; @commit Planning is done, and the money is committed
[right]
note @c2 To stop ;; It is ready to use
```

So when does Panda move from the first stage to the second? [t1] The programmer finished her study on March 31. That's not enough. [t2] On June 1, the board approved the money. [c1] You need both. The planning has to be finished, [commit] and somebody with the power to do it has to commit the money. And they have to believe that the project will probably be finished, and used the way that they planned. [cap] So Panda starts to capitalize on June 1. If the programmer had sent an invoice in April or May, it would've been an expense. [t3] By October 1, all of the real testing was done, so the software was ready. [c2] That's where it stops. [t4] The drivers didn't start to use it until January 1, but that date doesn't matter. Watch for this on the exam. You'll often get both dates, and the one that counts is when it's ready.

## Drop each invoice in its tray (trays)

```screen
# Only the middle tray becomes software
svg h=600
<g data-at="p1" data-fx="fade"><rect x="30" y="288" width="440" height="106" rx="6" fill="#ffffff" style="filter:drop-shadow(0 4px 12px rgb(28 30 33 / 14%))" /><text x="56" y="334">Comparing options</text><text x="56" y="376" class="ax">$12,000</text></g>
<g data-at="p2" data-fx="fade"><rect x="620" y="288" width="440" height="106" rx="6" fill="#ffffff" style="filter:drop-shadow(0 4px 12px rgb(28 30 33 / 14%))" /><text x="646" y="334">Outside programmers</text><text x="646" y="376" class="ax">$140,000</text></g>
<g data-at="p3" data-fx="fade"><rect x="620" y="168" width="440" height="106" rx="6" fill="#ffffff" style="filter:drop-shadow(0 4px 12px rgb(28 30 33 / 14%))" /><text x="646" y="214">Panda's programmers</text><text x="646" y="256" class="ax">$90,000</text></g>
<g data-at="p4" data-fx="fade"><rect x="620" y="48" width="440" height="106" rx="6" fill="#ffffff" style="filter:drop-shadow(0 4px 12px rgb(28 30 33 / 14%))" /><text x="646" y="94">Testing</text><text x="646" y="136" class="ax">$20,000</text></g>
<g data-at="p5" data-fx="fade"><rect x="1210" y="288" width="440" height="106" rx="6" fill="#ffffff" style="filter:drop-shadow(0 4px 12px rgb(28 30 33 / 14%))" /><text x="1236" y="334">Training the drivers</text><text x="1236" y="376" class="ax">$15,000</text></g>
<g data-at="p6" data-fx="fade"><rect x="1210" y="168" width="440" height="106" rx="6" fill="#ffffff" style="filter:drop-shadow(0 4px 12px rgb(28 30 33 / 14%))" /><text x="1236" y="214">Fixing small bugs</text><text x="1236" y="256" class="ax">$8,000</text></g>
<path d="M0 400H500L474 470H26Z" fill="var(--line)" />
<path d="M590 400H1090L1064 470H616Z" fill="var(--line)" />
<path d="M590 400H1090L1064 470H616Z" fill="var(--marker)" data-at="sum" data-fx="fade" />
<path d="M1180 400H1680L1654 470H1206Z" fill="var(--line)" />
<text x="250" y="530" text-anchor="middle" font-weight="500">Preliminary</text>
<g data-at="p1" data-fx="fade"><text x="250" y="578" text-anchor="middle" class="ax">Expense</text></g>
<text x="840" y="530" text-anchor="middle" font-weight="500">Development</text>
<g data-at="sum" data-fx="fade"><text x="840" y="578" text-anchor="middle" class="ax">Asset: $250,000</text></g>
<text x="1430" y="530" text-anchor="middle" font-weight="500">After it is ready</text>
<g data-at="p5" data-fx="fade"><text x="1430" y="578" text-anchor="middle" class="ax">Expense</text></g>
```

All right, here's the stack. [p1] The March invoice, $12,000, for comparing options. That goes in the first tray. [p2] From June on, the outside programmers cost $140,000. That's the middle. [p3] Panda's own programmers worked on it, too. Their pay for the time that they spent on this project is $90,000. That goes in the middle as well. [p4] So does the testing. It cost $20,000, and it's part of building something that works. [p5] Then it's ready, and Panda trains the drivers. [p6] And it fixes some small bugs. Those go in the last tray. [sum] Now empty the middle one. That's $250,000 of software. The other two trays are expenses.

## Not everything in the middle counts (kinds)

```screen
# Some costs never become software
table Paid while it was being built | Expense | Software
- @k1 A share of head office costs | @k1b $20,000 |
- @k2 A new way to schedule the drivers | @k2b 10,000 |
- @k3 Moving the old records over | @k3b 6,000 |
- @k4 Training that started early | @k4b 4,000 |
- (hl@k5b) @k5 A program that moves the records | | @k5b $10,000
--- @three
# Only three kinds of cost go in
cards
- @w1 :receipt-text: Outside costs ;; Programmers, materials, and services for the software
- @w2 :users: Your own people ;; Pay and benefits, for their time on the project
- @w3 :percent: Interest ;; While the software is being built
```

Now for the second question, and this is the one that catches people. What was it for? Here are some more bills. Panda paid all of these in the middle stage. [k1] Head office charged the project for a share of its costs. [k1b] No. That's overhead, and it would be there anyway. [k2] A consultant came up with a new way to schedule the drivers. [k2b] That changes how the company works, not the software. [k3] Somebody typed in the old customer records. [k3b] That's data, and it's an expense, too. [k4] And some of the training started early. [k4b] Still no. Training is never software, no matter when it happens. [k5] There's one exception. Panda wrote a small program that moves the old records by itself. [k5b] That one is software, so its $10,000 goes in. [three] So the timing only opens the door. Then three kinds of cost can go through it. [w1] What you pay outsiders to make the software. [w2] What you pay your own people, with their benefits, for the hours that they really spend on it. [w3] And the interest while you're building it.

## Into the books (entry)

```screen
# One project, in two places
journal The whole project
- @j1 Dr Software (internal use) | 260,000
- @j2 Dr Software development expense | 75,000
- @j3 Cr Cash and payables | 335,000
[left 50]
note @a1 Software ;; $250,000 + $10,000
[right]
note @a2 Expense ;; $35,000 + $40,000
```

So here's the whole project in one entry. [j1] Software gets $260,000. [a1] That's the middle tray, plus the little program that moves the records. [j2] Everything else is $75,000 of expense. [a2] That's $35,000 from the first and last trays, and $40,000 of bills that came in the middle but were for the wrong thing. [j3] And the credit is for what Panda paid, or still owes. Think about what you'd get if you only looked at the dates. You'd put $300,000 on the books, and $40,000 of it would be training, overhead, and typing.

## When does it start to wear out? (try)

```screen
# What is the expense for Year 1?
[left 58]
table tight Panda's system
- @f1 Capitalized cost | $260,000
- @f2 Useful life | 5 years
- @f3 Ready to use | October 1, Year 1
- @f4 Drivers start to use it | January 1, Year 2
[right]
countdown
--- @done
# Three months, even if nobody used it
timeline 0..60 pad=60 w=320
- @l1 0 October 1 ;; Ready
- @l2 3 ^ January 1 ;; In use
- @l3 60 Five years later
- @l1+0.4 span green 0..3
- @l3 span gray 3..60 $52,000 a year
eq @m1 $260,000 ÷ 5 | @m2 = $52,000 a year
eq @m3 $52,000 × 3/12 | @m4 **= $13,000**
```

Now you amortize that $260,000. For software that a company uses itself, that's normally a straight line. Try it. [f1] The cost is $260,000, [f2] and it should last five years. [f3] It was ready on October 1, [f4] and the drivers started to use it on January 1. What's the expense for Year 1? [stop] Stop the video here, and work it out. [pause 8] [done] If you said zero, you waited for the drivers. [l1] The clock starts when the software is ready. [l2] It doesn't matter that nobody used it until January. [l3] [m1] $260,000 over five years [m2] is $52,000 a year. [m3] And Year 1 gets three months of that, [m4] so it's $13,000. If a system comes in parts, each part starts when that part is ready. But if one can't work without another, it waits until both of them are.

## Before you answer (recap)

```screen
# Ask when, and then ask what for
recap
- @r1 Still deciding | @r1b Expense
- @r2 Money committed, and being built | @r2b Asset, if it is the right kind of cost
- @r3 Overhead, new processes, old data | @r3b Expense, even then
- @r4 Training | @r4b Always an expense
- @r5 Ready to use | @r5b Stop, and start to amortize
```

So ask two questions about every invoice. When, and what for? [r1] If the company's still deciding, [r1b] it's an expense. [r2] Once the money's committed and somebody's building it, [r2b] it can be an asset. [r3] But overhead, new ways of working, and moving old data [r3b] are expenses, even then. [r4] And training [r4b] is always one. [r5] When it's ready, [r5b] stop adding, and start to amortize.

## One from the practice set (question)

Here's one from the practice set. Polar is building a billing system for itself, and it's in the middle stage. So the timing is fine for all four of these. Look at what each one is for. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# The stage is right, so check the kind
[left 42]
table | What it is
- @a1 Headquarters | Overhead
- @a2 Consultants | A new process
- @a3 Converting data | Data, not software
- @a4 Benefits | Pay for the coders
[right]
answers
- @x1 Overhead allocated to the project ... ;; It would be there anyway
- @x2 Consultants' fees for reengineering ... ;; It changes Polar, not the software
- @x3 Wages of staff converting old data by hand ;; Only a program would count
- @ok Employee benefits of programmers coding the system
```

[a1] The overhead from headquarters [x1] is an expense. Sending a piece of it to the project doesn't turn it into software. [a2] The consultants are outsiders, and that might have fooled you. [x2] But they're changing how Polar does its billing. They aren't writing the system. [a3] The staff are converting data by hand, [x3] and that's an expense, too. If they'd built a program to do it, that would be different. [a4] And the last one is benefits, for the programmers who are writing the code. Benefits are part of what it costs to pay them. [ok] So that's the one that Polar capitalizes.

## Where to go next (outro)

So when an invoice says "software project," don't stop there. Ask when, and ask what for. [links] The full chapter is free on cpabear.com, along with practice questions and a simulation. [next] In the next video, the company isn't going to use the software. It's going to sell it. And then the asset starts a lot later than you'd think. [date] See you there.
