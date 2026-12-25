---
number: 5.6
title: Simulation: reconcile // the fixed asset register
subtitle: Two records of the same machines, $56,000 apart
bear: checklist
strip: Cost | Balances | Entries | Proof
links: This simulation, another on a draft balance sheet, and the chapter
---

## Can we write it off? (hook)

```screen
table Machinery and equipment | Ledger | Register | Difference
- @cost Cost | 2,683,000 | 2,580,000 | @costd 103,000
- @ad Accumulated depreciation | (1,090,500) | (1,043,500) | @add (47,000)
- (total) @net Net | 1,592,500 | 1,536,500 | @netd 56,000
note @plan The staff accountant's plan ;; Charge the $56,000 to miscellaneous expense.
```

Farrowgate Packaging keeps two records of its machines. The general ledger has the totals. The fixed asset register lists every machine, and works out its depreciation. [net] They should agree. [netd] They're $56,000 apart. [plan] The staff accountant can't explain it, and wants to charge it to miscellaneous expense. That sounds easy, until you look at what's underneath. [cost] Cost alone [costd] is off by $103,000. [ad] Accumulated depreciation [add] is off by $47,000. The $56,000 is only what's left after one hides part of the other. [title] In this simulation, we'll find out what happened to each machine, and which of the two records got it wrong.

## What is on the screen (view)

```screen
# Two records, and the documents behind them
[left 68]
shot exam-view.png
- @exh (until@open) box 36,400,1916,206
- @open (until@task) box 2008,228,940,1404
- @task (until@cells) box 160,640,1640,520
- @cells box 834,1334,1000,344
[right]
list numbers
- @exh Four exhibits ;; Two records, the documents, an email
- @task Three parts ;; Scroll down for the others
- @cells Answer cells ;; Two for each machine
[full]
small Practice exam view. Not affiliated with or endorsed by the AICPA, NASBA, or Prometric.
--- @close
# Each machine gets two answers
shot part-1.png w=1440
- @colb (until@colc) box 716,8,500,494
- @colc box 1216,8,500,494
text @zero If a record is already right, enter a **zero**.
```

Here's the simulation, in our practice exam view. It's linked below the video. [exh] There are four exhibits: the ledger, the register, the source documents, and the staff accountant's email. [open] Each one opens beside the task. [task] The task has three parts, so scroll down. [cells] And here are the answer cells. [close] This is part 1. There are four machines, and two answers for each. [colb] Column B corrects the ledger, [colc] and column C corrects the register. [zero] If a record is already right, enter a zero.

## Start from the documents (plan)

```screen
# Read all three parts before you open an exhibit
table Part | What it asks for | Watch for
- @p1 1 | Corrections to **cost**, in each record | Which record is wrong
- @p2 2 | Three corrected balances | An error that spreads
- @p3 3 | Entries, if any, for three machines | "If any"
--- @how
# The document decides which record is wrong
flow
- @q1 What does the document say?
- @q2 Does the ledger match it? | @q2n No > Fix it with an entry | Then
- @q3 Does the register match it? | @q3n No > Fix the register itself
```

Read all three parts before you open an exhibit. [p1] Part 1 is only about cost, but for both records. [p2] Part 2 wants three balances after the corrections. [p3] And part 3 wants journal entries, if any. Those two words are a warning. One of them may not need an entry at all. [how] Then go one machine at a time, [q1] and start with its document. Don't start with the ledger, and don't start with the register. Either one could be wrong. [q2] Check the ledger against the document. If it's wrong, [q2n] fix it with an entry. [q3] Then check the register. If that's wrong, [q3n] fix the register itself. Every machine in part 1 goes through those same three questions.

## Your turn first (try)

```screen
# Try it before we work it
[left 58]
list numbers
- @go Open the simulation linked below the video
- @time Give yourself about 20 minutes
- @no Fill in every cell before you open **Show Correct Answer**
[right]
svg h=420 w=620
<g data-at="stop" data-fx="fade" data-hide="">
<circle cx="310" cy="170" r="130" fill="none" stroke="var(--track)" stroke-width="16" />
<circle cx="310" cy="170" r="130" fill="none" stroke="var(--green)" stroke-width="16" stroke-linecap="round" pathLength="1000" transform="rotate(-90 310 170)" style="stroke-dasharray:1000 1000" data-at="pause" data-fx="undraw" data-d="8" data-hide="" />
<path d="M284 124V216M336 124V216" stroke="var(--text)" stroke-width="22" stroke-linecap="round" />
<text x="310" y="376" text-anchor="middle" font-size="44" font-weight="600" fill="var(--text)">Stop the video</text>
</g>
```

Now it's your turn. [go] Open the simulation from the link below, [time] and give yourself about 20 minutes. [no] Fill in every cell before you look at the correct answers. [stop] Stop the video here, and come back when you're done. [pause 8]

## What belongs in the cost? (belongs)

```screen
strip 1
# The press: what it took to get it ready
[left 48]
doc Laminating press
- @inv Invoice | $300,000
- @fre Freight | $12,000
- @ins Installation | $24,000
- ~~@svcx Service contract~~ | ~~@svcx $15,000~~
[right]
table Press | Ledger | Register
- Cost now | @l0 336,000 | @g0 300,000
- @r1 Correction | @l1! 0 | @g1! **36,000**
--- @con
# The conveyors: what it took to keep them running
doc Work order, June
- @srv Yearly servicing | $18,000
- @nor Back to normal working order, ==@cap no capacity added==
table Conveyors | Ledger | Register
- @r2 Correction | @l2! **(18,000)** | @g2! 0
```

Welcome back. The first two machines ask the same question: what belongs in the cost? Start with the press. [inv] The invoice is $300,000. [fre] Freight is $12,000, [ins] and installation is $24,000. Farrowgate had to pay all three before it could use the press, so all three are part of the cost. [svcx] The service contract isn't. It's in prepaid expenses already, so skip it. [l0] The cost is $336,000, and the ledger has that. [g0] The register has only the invoice. [r1] So in part 1, [l1] a zero for the ledger, [g1] and plus $36,000 for the register. [con] Now the conveyors. [srv] Somebody serviced them in June, for $18,000. [nor] The work order says that it put them back in normal working order, [cap] and it added no capacity. That's a repair, so it's an expense. [r2] The ledger put it in machinery, [l2] so take out $18,000. [g2] The register never had it, so that's a zero.

## A sale recorded for the wrong amount (cutter)

```screen
# A sale takes out the whole cost, not the cash
stack max=120 The die cutter's cost: $120,000
- @took gray 26 $26,000 ;; Taken out
- @left green 94 $94,000 ;; Still in the ledger
table Die cutter | Ledger | Register
- @r3 Correction | @l3! **(94,000)** | @g3! 0
--- @wrap
# The wrapper is gone, but the register still has it
table In the register at year-end | Cost | Accumulated depreciation | Net
- @w1 Shrink wrapper | @w1 45,000 | @w1 (45,000) | @w0 0
table Shrink wrapper | Ledger | Register
- @r4 Correction | @l4! 0 | @g4! **(45,000)**
```

The die cutter was sold on August 31, for $26,000 in cash. The August entry debited cash, and credited machinery for the same amount, [took] $26,000. But the machine cost $120,000, and the whole machine is gone. [left] So $94,000 of it is still in the ledger. [r3] Take that out, [l3] minus $94,000. [g3] The register removed the full $120,000, so it needs a zero. [wrap] The shrink wrapper is the other way around. It was scrapped in November. The ledger took it out, and nobody told the register. [w1] So the register still has $45,000 of cost, and $45,000 of accumulated depreciation. [w0] Look at the net. It's zero. That's why you'd never find this one by comparing net amounts. [r4] The ledger is right, [l4] so a zero there, [g4] and minus $45,000 in the register.

## Do they agree now? (agree)

```screen
strip done 1 @e1 Both at $2,571,000
# Part 1 is right only if the two records agree
table tight Cost | Ledger | Register
- @s1 As recorded | 2,683,000 | 2,580,000
- @a1 Laminating press | 0 | 36,000
- @a2 Conveyors | (18,000) | 0
- @a3 Die cutter | (94,000) | 0
- @a4 Shrink wrapper | 0 | (45,000)
- (total) (hl@e1+0.5) @e1 Corrected | 2,571,000 | 2,571,000
```

Before you go on, test part 1. [s1] Start with what each record says, [a1] and put in the corrections. [a2] The ledger loses the servicing [a3] and the rest of the die cutter. The register gains the freight and installation, [a4] and loses the wrapper. [e1] They both land on $2,571,000. That's your check, and it's also the first answer in part 2.

## The error that spreads (spread)

```screen
strip 2
# The ledger's cost is right. Is its depreciation?
svg h=150 w=1720
<g font-size="42" fill="var(--text)">
<g data-at="c1"><text x="0" y="44" font-weight="600">Cost, in the register</text><text x="0" y="104">$300,000</text></g>
<g data-at="c2"><path d="M452 44H560M546 32L562 44L546 56" stroke="var(--text)" stroke-width="3" fill="none" /><text x="600" y="44" font-weight="600">Its depreciation</text><text x="600" y="104">$22,500</text></g>
<path data-at="c4" d="M962 44H1070M1056 32L1072 44L1056 56" stroke="var(--text)" stroke-width="3" fill="none" /><g data-at="c3"><text x="1110" y="44" font-weight="600">The ledger's depreciation</text><text data-at="c3v" x="1110" y="104">$235,500 for all machines</text></g>
</g>
table tight Press, over 10 years | A full year | 9 months
- @d2 On the right cost, $336,000 | @d2 33,600 | @d2b 25,200
- @d1 On the register's $300,000 | @d1 30,000 | @d1b 22,500
- (total) @d3! Missing | | @d3 2,700
- (hl@d4v+0.4) @d4! The year's expense: 235,500 + 2,700 | | @d4v **238,200**
```

Next is depreciation expense. [c3] The ledger shows [c3v] $235,500 for the year, and the ledger has the right cost for the press. So is its depreciation right? [pause 1.5] No. [c1] The register has the wrong cost. [c2] The register is also what works out the depreciation. [c4] And the ledger just records what the register says. So the register's mistake got into the ledger, too. [d2] On the right cost, over 10 years, that's $33,600 a year. The press went into service on April 1, [d2b] so nine months is $25,200. [d1] On the register's cost, [d1b] it was only $22,500. [d3] So the year is short by $2,700. [d4] Add that to what was recorded, and the expense is [d4v] $238,200. The conveyors don't change it, because the register never had that servicing.

## Roll it forward (roll)

```screen
strip done 2 @fin Three balances
# Build the balance from what really happened
[left 62]
tacct Accumulated depreciation
- @beg right Beginning | 900,000
- @exp right Expense | 238,200
- @cut left Die cutter | 92,000
- @wra left Wrapper | 45,000
- @fin right (total) Ending | 1,001,200
[right]
table Die cutter | Amount
- @c1 January 1 | 84,000
- @c2 To August 31 | 8,000
- (total) @c3 Taken out | 92,000
```

The third balance is accumulated depreciation. Don't patch the old number. Roll it forward. [beg] It was $900,000 in January, and the two records agreed then. [exp] Add the year's expense, the corrected one, $238,200. [cut] Now take out what belonged to the machines that are gone. For the die cutter, [c1] that's $84,000 from January, [c2] plus eight months of this year, $8,000. [c3] So $92,000. People forget the eight months. [wra] And for the wrapper, $45,000. [fin] That leaves $1,001,200.

## Finish the sale (entries)

```screen
strip 3
# Record what is missing, not the whole sale again
table Die cutter | The whole sale | Recorded | Still to record
- @e1 Dr Cash | 26,000 | @k1 26,000 | @m1! 0
- @e2 Dr Accumulated depreciation | 92,000 | @k2 0 | @m2! 92,000
- @e3 Dr Loss on sale | 2,000 | @k2 0 | @m3! 2,000
- @e4 Cr Machinery and equipment | 120,000 | @k1 26,000 | @m4! 94,000
--- @two
strip done 3 @no Two entries, one "none"
# Only a wrong ledger gets an entry
[left 60]
journal Laminating press
- @p1 Dr Depreciation expense | 2,700
- @p2 Cr Accumulated depreciation | 2,700
[right]
cap @wr Shrink wrapper
list
- @no ==@no No entry required==
- @why Only the register was wrong
[full]
text @conv The conveyors need an entry too, but part 3 does not ask for it.
```

Part 3 is the entries. For the die cutter, think of the whole sale first. [e1] Cash of $26,000. [e2] Take out the $92,000 of accumulated depreciation, [e4] and the $120,000 of cost. The machine was on the books at $28,000, and it sold for $26,000, [e3] so there's a loss of $2,000. [k1] In August, only the cash was recorded, with a credit to machinery. [k2] The rest was left out. So the entry is just the difference. [m1] No more cash. [m2] Debit accumulated depreciation, $92,000. [m3] Debit the loss, $2,000. [m4] And credit machinery, $94,000, the same $94,000 as in part 1. [two] Now the press. The ledger's cost is right, so it's easy to say that there's no entry. But its depreciation is short. [p1] Debit depreciation expense, [p2] and credit accumulated depreciation, for $2,700. [wr] And the wrapper? [no] No entry required. [why] The ledger was right all along. You fix the register, and a register doesn't take journal entries. [conv] The conveyors do need an entry, to move the $18,000 to repairs. Part 3 just doesn't ask for it.

## Prove it (check)

```screen
strip 4
strip done 4 @x3 Both at $1,569,800
# Two records, one answer
table tight Accumulated depreciation | Ledger | Register
- @x0 As recorded | 1,090,500 | 1,043,500
- @x1 Machines that are gone | (92,000) | (45,000)
- @x2 More depreciation on the press | 2,700 | 2,700
- (total) @x4 Corrected | 1,001,200 | 1,001,200
- (hl@x3+0.5) @x3 **Net, on cost of 2,571,000** | **1,569,800** | **1,569,800**
--- @what
# So what was the $56,000?
stack max=56 Difference in the net amounts: ==@bury $56,000==
- @y1 gray 36 $36,000 ;; Press
- @y2 gray 18 $18,000 ;; Conveyors
- @y3 green 2 $2,000 ;; Die cutter
list
- @z1 The wrapper was never in it: its net is zero
- @z2 The missing depreciation was not either: both records were short
- @z3 The right charge to income is **$22,700**
```

Now prove it. You've already matched the cost, so do the same with accumulated depreciation. [x0] Start with what each record says. [x1] The ledger still has to lose the die cutter, and the register still has to lose the wrapper. [x2] They both need the $2,700. [x4] And they both come to $1,001,200. [x3] So the machinery is $1,569,800, in either record. [what] Now you can answer the staff accountant. What was the $56,000? [y1] $36,000 that the register was missing on the press. [y2] $18,000 of servicing in the ledger. [y3] And $2,000 left over from the die cutter. [z1] The wrapper was never in it. [z2] Neither was the missing depreciation, because both records had the same mistake. [bury] So charging off the $56,000 would have buried three mistakes, and left two that nobody knew about. [z3] What really belongs in this year's income is $22,700: the repairs, the loss, and the extra depreciation.

## The habits to keep (recap)

```screen
# Five habits for any reconciliation
recap
- @r1 Read every part first | @r1 "If any" is a clue
- @r2 Compare the gross amounts | @r2 The net hid the wrapper
- @r3 Let the document decide | @r3 Then fix the record that is wrong
- @r4 Ask where an error goes next | @r4 Cost, then depreciation
- @r5 Prove the total | @land Both at $1,569,800
```

Here's what to take with you. [r1] Read every part first. "If any" was a clue. [r2] Compare the gross amounts, because a net amount can hide a whole machine. [r3] Let the document decide, and then fix the record that's wrong. [r4] When you find an error, ask where it goes next. A wrong cost turned into wrong depreciation. [r5] And prove the total. [land] Both records land on the same number, and there's a document behind every step. That's how you close a gap. Not with an entry to miscellaneous expense.

## Where to go next (outro)

That's the last of the videos on property, plant, and equipment. [links] The simulation is free on cpabear.com, with another one on a draft balance sheet, and the full chapter. [next] In the next video, we'll move on to investments, and start with a map: which method goes with which investment. [date] See you there.
