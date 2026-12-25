---
number: 10.7
title: Property and equipment: // work the rollforward
subtitle: Test what moved, and then look for what did not
bear: bicycle
question: MCQ-AUD-00719
links: Auditing Property, Plant, and Equipment: the chapter, practice questions, and a simulation
---

## It adds up (hook)

```screen
# The math is perfect, and two things are wrong
[left 58]
table Sloth's schedule |
- @h1 Last year's balance | $2,400,000
- @h2 Bought | + 450,000
- @h3 Sold | - 120,000
- (total) @h4 This year's balance | $2,730,000
[right]
note @h5 The math ;; Right
note @h6 The balance ;; Wrong twice
```

Here's all of the property and equipment at Sloth Security. [h1] They had $2,400,000 last year. [h2] They bought $450,000, [h3] they sold $120,000, [h4] and that leaves $2,730,000. [h5] It adds up. Every number on here has a paper behind it, too. [h6] And it's still wrong, in two places. You won't find either one by looking at this schedule, because neither one is on it. [title] In this video, we'll test what's on the schedule first, and that won't take long. Then we'll go looking for the two things that nobody wrote down.

## Test what moved (rollforward)

```screen
# Hang one test on each step
svg h=580
<path d="M20 381.5H1660" stroke="var(--text)" stroke-width="3" />
<g data-at="b1"><column x="85" y="119" width="250" height="261" class="gray" /><text x="210" y="101" text-anchor="middle">$2,400,000</text><text x="210" y="440" text-anchor="middle" font-weight="500">Last year's balance</text></g>
<text data-at="w1" class="ax" x="210" y="496" text-anchor="middle">Agree it to last<tspan x="210" dy="44">year's audit</tspan></text>
<g data-at="b2"><column x="505" y="70" width="250" height="49" class="green" /><text x="630" y="52" text-anchor="middle">+$450,000</text><text x="630" y="440" text-anchor="middle" font-weight="500">Bought</text></g>
<text data-at="w2" class="ax" x="630" y="496" text-anchor="middle">Vouch it to<tspan x="630" dy="44">the papers</tspan></text>
<g data-at="b3"><column x="925" y="70" width="250" height="13" class="gray" /><text x="1050" y="52" text-anchor="middle">-$120,000</text><text x="1050" y="440" text-anchor="middle" font-weight="500">Sold</text></g>
<text data-at="w3" class="ax" x="1050" y="496" text-anchor="middle">Check the entry,<tspan x="1050" dy="44">and the gain</tspan></text>
<g data-at="b4"><column x="1345" y="83" width="250" height="297" class="gray" /><text x="1470" y="65" text-anchor="middle">$2,730,000</text><text x="1470" y="440" text-anchor="middle" font-weight="500">This year's balance</text></g>
<text data-at="w4" class="ax" x="1470" y="496" text-anchor="middle">Agree it to<tspan x="1470" dy="44">the ledger</tspan></text>
```

Why not test all $2,730,000? Because most of it was here last year, and it's already been audited. So you test what changed. This is called a rollforward. [b1] Start with last year's balance. [w1] Agree it to last year's audited statements. [b2] Then there's what they bought. [w2] Vouch it to the papers. [b3] Take off what they sold. [w3] Check how it was recorded, and whether the gain or the loss is right. [b4] And that's this year's balance. [w4] Agree it to the general ledger. You do the same thing for accumulated depreciation. It goes up by the year's depreciation, and down when something gets sold.

## What they bought (additions)

```screen
# Does $450,000 belong in there?
[left 52]
doc Vendor invoice ;; Security cameras and screens
- @a1 Equipment | $425,000
- @a2 Freight | 10,000
- @a3 Installation | 15,000
- (total) @a4 Total | $450,000
[right]
list
- @k1 Was it approved?
- @k2 Was it paid for?
- @k3 Is it really there?
- @k4 Does Sloth own it?
```

Let's start with what they bought. It's a new set of security cameras. [a1] The equipment was $425,000. [a2] Freight was $10,000, [a3] and it cost $15,000 to install. Do those belong in the asset? Yes. You include what it takes to get it ready to use. [a4] So $450,000 is right. [k1] Then see if somebody approved it, in the capital budget. [k2] Match the invoice with the payment. [k3] Go and look at it. [k4] And ask who owns it, because seeing it doesn't tell you that. It could be leased. For equipment, a paid invoice in Sloth's name will do. For a building, you'd want the deed.

## What they sold (disposals)

```screen
# Bring depreciation up to the day it was sold
table tight Sloth's old vans |
- @d1 Cost | $120,000
- @d2 Depreciation to January 1 | - 80,000
- @d3 Depreciation this year | - 10,000
- (total) @d4 Carrying amount | $30,000
- @d5 Sold for | $34,000
- (total) @d6 Gain | [g:$4,000]
--- @entry
# Everything about the vans comes off the books
journal The day they were sold
- @j1 Dr Cash | 34,000
- @j2 Dr Accumulated depreciation | 90,000
- @j3 Cr Vans | 120,000
- @j4 Cr Gain on disposal | 4,000
```

Next, they sold some old vans. [d1] The vans cost $120,000. [d2] By January 1, they'd taken $80,000 of depreciation. [d3] But they didn't sell the vans until later in the year, so there's another $10,000 to take first. [d4] That leaves $30,000. [d5] They sold for $34,000, [d6] so there's a gain of $4,000. What if somebody forgot that last $10,000? The vans would still be on the books at $40,000, and you'd get a loss instead of a gain. So always check that one. [entry] Then look at the entry. [j1] The cash comes in, [j2] the depreciation comes off, [j3] and so does the cost. [j4] And the gain is what's left.

## The one nobody recorded (scrapped)

```screen
# The old cameras are gone, but not from the books
[left 38]
image scrap 4:3 ;; Old security cameras in a scrap bin, under a shiny new camera on the wall
[right]
table Where to look | What you find
- @s1 Miscellaneous income | $1,500 for scrap
- @s2 The staff | "We tossed those"
- @s3 The register | $60,000, still listed
```

So everything on the schedule checks out. Now for what isn't on it. Sloth put in new cameras. What happened to the old ones? Nobody recorded a disposal. So look somewhere else. [s1] In miscellaneous income, which is just the odds and ends, there's $1,500 from a scrap dealer. What did they scrap? [s2] So you ask the people who work there, and they say, oh, we tossed those in May. [s3] Then you check the asset register, which lists all of Sloth's equipment, and there they are, $60,000 of old cameras. You could also start with the register, and try to find each thing on it. That tests existence. But if you start with what's on the wall, you'll never find something that's already gone.

## Hidden in repairs (repairs)

```screen
# One of these is not a repair
[left 52]
doc Repairs and maintenance ;; Sloth Security, this year
- @r1 Oil and filters | $2,100
- @r2 New door lock | 640
- (hl@r5) @r3 New heating and cooling system | 75,000
- @r4 Paint | 3,800
[right]
note @t1 Does it last longer? ;; Can it do more? Does it run better?
note @t2 Then it is an asset ;; A repair only keeps it going
--- @fix
# Move it from expense to assets
journal The fix
- @f1 Dr Building improvements | 75,000
- @f2 Cr Repairs and maintenance expense | 75,000
note @low Before the fix ;; Assets and income were both too low
```

The other one isn't in property and equipment at all. It's in repairs expense. So print out the account, and look for anything big, or odd. [r1] [r2] Oil and filters, fine. A door lock, fine. [r3] A new heating and cooling system, for $75,000? [r4] And some paint. [r5] The new system isn't a repair. [t1] Ask if it makes the building last longer, or lets it do more, or makes it run better. [t2] If so, it's an asset. A repair just keeps things the way they were. [fix] So you'd ask Sloth to fix it. [f1] It goes into building improvements, [f2] and it comes out of expense. [low] When somebody expenses an asset, the assets are too low, and so is the income. And now that it's an asset, Sloth has to depreciate it, starting on the day that it went into use.

## Fix the schedule (fixed)

```screen
# Now it adds up, and it is right
bridge h=420 $
- @x1 (start) On the books | 2730000
- @x2 The new system | +75000
- @x3 The old cameras | -60000
- @x4 (total) What it should be | 2745000
note @x5 The errors nearly cancel out ;; @x6 You still fix both of them
```

So let's fix it. [x1] The books say $2,730,000. [x2] Add the new system, [x3] and take off what the old cameras cost. Their depreciation comes off its own schedule. [x4] It should be $2,745,000. [x5] That's only $15,000 away from where we started. It'd be easy to say, that's close enough. But it only looks close because one mistake was too high, and the other one was too low. [x6] They're two different mistakes, and you want both of them fixed. The new system changes this year's income, too, by $75,000 before depreciation.

## Work out the gain (try)

```screen
# Gain or loss, and how much?
[left 62]
table Sloth's truck |
- @p1 Cost | $80,000
- @p2 Depreciation to January 1 | $50,000
- @p3 Depreciation each month | $1,000
- @p4 Sold on June 30 for | $18,000
[right]
countdown Gain or loss
--- @done
# It is a loss of $6,000
table tight
- @y1 Cost | $80,000
- @y2 Depreciation to January 1 | - $50,000
- @y3 Six more months | - $6,000
- (total) @y4 Carrying amount | $24,000
- @y5 Sold for | $18,000
- (total) @y6 Loss | [g:$6,000]
```

Your turn. Say that Sloth had also sold a truck. [p1] Here's what it cost, [p2] the depreciation up to January 1, [p3] and how much it takes each month. [p4] They sold it on June 30, for $18,000. Is it a gain or a loss, and how much? [stop] Stop the video here, and work it out. [pause 8] [done] [y1] [y2] Take $50,000 off the cost. [y3] Then there are six more months, so take off another $6,000. [y4] That leaves $24,000. [y5] It sold for $18,000, [y6] so it's a loss of $6,000. If you got $12,000, you forgot about those six months.

## On the schedule, and off it (recap)

```screen
# Test what is there, and then look for what is not
recap
- @c1 Last year's balance | Agree it to the audit
- @c2 What was bought | Papers, and then go and look
- @c3 What was sold | Depreciation up to that day
- @c4 What was scrapped | Miscellaneous income
- @c5 What was expensed | Repairs and maintenance
```

[c1] Start from last year's audited balance. [c2] Vouch what was bought, and go and see it. [c3] Recalculate what was sold, with depreciation up to that day. [c4] Then look in miscellaneous income for things that got scrapped. [c5] And look in repairs expense for things that should've been assets.

## One from the book (question)

Here's one from the book. Grizzly replaced some machines, and the auditor thinks that the old ones may still be on the books. Four procedures, and only one of them would find that. Ask where each one starts. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# Look where the old machine left a trace
[left 42]
table An old machine is | Yes or no
- @a On the floor | No
- @b In the register | Yes
- @c In scrap income | [g:Yes]
[right]
answers
- @ok Reviewing miscellaneous income... ;; The sale shows up here
- @x1 Vouching recorded equipment... ;; That tests the new machines
- @x2 Recalculating depreciation... ;; It works fine on paper
- @x3 Tracing equipment observed... ;; It is not there to observe
```

Think about where the old machine still shows up. [a] It isn't on the floor anymore. [b] It's still in the register, and that's the problem. [c] And if somebody sold it for scrap, the money went into miscellaneous income. [ok] So look there. A scrap sale with no disposal is a clue that something's still on the books. [x1] Vouching the additions tells you about the new machines, and nothing about the old ones. [x2] Recalculating depreciation doesn't help. The machine's in the register, so the math comes out right, even though it's gone. [x3] And the last one starts on the floor. You can't trace what isn't there. If it had started with the register, and gone to look for each machine, that would've worked, too.

## Where to go next (outro)

So when a schedule adds up, that's where you start, and not where you stop. [links] The full chapter is free on cpabear.com, along with practice questions, and a simulation with procedures, depreciation, and adjustments. [next] In the next video, we'll look for more things that nobody wrote down, and this time, they're bills. [date] See you there.
