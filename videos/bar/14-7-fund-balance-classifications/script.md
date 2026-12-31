---
number: 14.7
title: Fund balance in five layers
subtitle: How much of the money is really free?
bear: pie
question: MCQ-BAR-01784
links: Fund Balances and Components: the chapter, practice questions, and a simulation
---

## The city is sitting on $5 million (hook)

```screen
# Could the city give it all back?
[left 50]
image newspaper 1:1 w=440
[right]
doc Grizzly Falls General Fund ;; Balance sheet, December 31
- @a Fund balance | $5,000,000
text @q How much is really free?
```

The local paper in Grizzly Falls has a big story on the front page. It says that the city is sitting on $5 million, and it should give the money back to the taxpayers. The number is right. [a] It's on the balance sheet, and it's called fund balance. But the city couldn't give all of that back, even if it wanted to. Some of it belongs to a grant, and some of it isn't even cash. [q] So how much is really free? [title] In this video, you'll learn to sort a fund balance into five layers, and find the part that nobody has a claim on.

## Who could change the plan? (layers)

```screen
# Five layers, from one balance
svg h=612
<text x="0" y="34" class="sm" font-weight="500">Grizzly Falls General Fund: $5,000,000</text><text x="920" y="34" class="sm" font-weight="500">Who could change it?</text>
<g data-at="n" data-fx="fade"><rect x="0" y="60" width="860" height="104" style="fill:var(--line)" /><rect x="0" y="60" width="860" height="5" style="fill:var(--text)" /><text x="32" y="126" font-weight="500">Nonspendable</text><text x="828" y="126" text-anchor="end">$100,000</text><text x="920" y="126">It isn't money you can spend</text></g>
<g data-at="r" data-fx="fade"><rect x="0" y="170" width="860" height="104" style="fill:var(--track)" /><rect x="0" y="170" width="860" height="5" style="fill:var(--quiet)" /><text x="32" y="236" font-weight="500">Restricted</text><text x="828" y="236" text-anchor="end">$900,000</text><text x="920" y="236">An outsider, or the law</text></g>
<g data-at="c" data-fx="fade"><rect x="0" y="280" width="860" height="104" style="fill:var(--track)" /><rect x="0" y="280" width="860" height="5" style="fill:var(--quiet)" /><text x="32" y="346" font-weight="500">Committed</text><text x="828" y="346" text-anchor="end">$1,200,000</text><text x="920" y="346">The council, with another vote</text></g>
<g data-at="s" data-fx="fade"><rect x="0" y="390" width="860" height="104" style="fill:var(--track)" /><rect x="0" y="390" width="860" height="5" style="fill:var(--quiet)" /><text x="32" y="456" font-weight="500">Assigned</text><text x="828" y="456" text-anchor="end">$400,000</text><text x="920" y="456">Whoever made the plan</text></g>
<g data-at="u" data-fx="fade"><rect x="0" y="500" width="860" height="104" style="fill:var(--tint)" /><rect x="0" y="500" width="860" height="5" style="fill:var(--green)" /><text x="32" y="566" font-weight="500">Unassigned</text><text x="828" y="566" text-anchor="end">$2,400,000</text><text x="920" y="566">Nobody has to</text></g>
```

Here's that $5 million, sorted. [n] At the top, there's $100,000 of supplies and prepaid insurance. It's worth something, but you can't pay anybody with it. That's nonspendable. For the rest, ask who could change the plan. [r] There's $900,000 from the state for bus shelters. The city can't change that. The state would have to. That's restricted. [c] Next, the council passed an ordinance to set aside $1.2 million for a new pool. The council could undo it, but it would take another vote. That's committed. [s] The next $400,000 is somebody's plan. The finance director wants new software, and there are a few orders still open. That's assigned. [u] And at the bottom, there's what's left, $2.4 million, with no plan at all. That's unassigned.

## The top two layers (outside)

```screen
# The city can't change these by itself
buckets h=180
- @a ![gov-sbitas-cloud-bridge] Restricted
  - @a1 A lender or a donor
  - @a2 Another government's law
  - @a3 A constitution
  - @a4 The law that created the tax
- @b ![city-safety-hub] Nonspendable
  - @b1 Supplies and prepaid items
  - @b2 Long-term loans to be repaid
  - @b3 Money that has to stay whole
```

Let's look closer at the top two, because the city can't change either one by itself. [a] Money is restricted when somebody with real power over the city says so. [a1] It could be a lender or a donor. [a2] It could be the state. [a3] It could be written into a constitution. [a4] Or it could be the law that created a tax in the first place, if that law says what the tax is for. [b] Nonspendable is about what the thing is. [b1] You can't spend a box of paper. [b2] You can't spend a loan that won't be paid back for years. [b3] And if somebody gives the city $1 million and says that only the earnings can be used, then the $1 million has to stay where it is.

## A vote, or just a plan? (inside)

```screen
# Committed takes a formal vote
[left 70]
table | Committed | Assigned
- @c1 Who decides | The top body | It, or someone it picks
- @c2 How | Ordinance or resolution | No formal vote needed
- @c3 By when | Before ==year-end== | No vote to take
- @c4 Examples | A new pool | Open orders, next year's gap
[right]
image software-code-sprint 1:1 w=360
```

The next two are easy to mix up, because the city chose both of them. [c1] For committed, look for the highest body that the city has, like the council. For assigned, it can be the council, or anybody that the council has given the job to. [c2] Committed takes a formal vote, like an ordinance. Assigned only takes a plan. [c3] And the vote has to happen before the year ends. They can work out the exact amount later. [c4] Two things usually go in assigned. One is ordinary money that's set aside for open orders. The other is money that next year's budget is already counting on to cover a gap. But there's a limit. You can't assign so much that unassigned drops below zero.

## The rainy day money (rainy)

```screen
# Rainy day money is never just assigned
[left 68]
table How it was set up | Layer
- @r1 A state law requires it | @r1 Restricted
- @r2 An ordinance, for a declared disaster | @r2 Committed
- @r3 An ordinance, for any budget shortfall | @r3 **Unassigned**
- @r4 An informal policy | @r4 **Unassigned**
[right]
image working-capital-pipes 1:1 w=380
```

Now for the one that people miss. Lots of cities keep some money for a rainy day. It sounds like a plan, so you'd think that it's assigned. It isn't. [r1] If the law requires it, it's restricted. [r2] If the council passes an ordinance, and it says that the money is only for something rare, like a declared disaster, it's committed. [r3] But what if it's for any year when money's a little short? That happens all the time, so it doesn't count, even with an ordinance. [r4] And if it's just an informal policy, it doesn't count either. Both of those stay in unassigned. Grizzly Falls has $500,000 like that, and it's part of the $2.4 million.

## Start with the total (calc)

```screen
# Take out four, and the rest is unassigned
[left 62]
table Grizzly Falls General Fund | Amount
- @k1 Total fund balance | $5,000,000
- @k2 Supplies and insurance | (100,000)
- @k3 The state's grant | (900,000)
- @k4 The pool | (1,200,000)
- @k5 Software and open orders | (400,000)
- (total) @k6 Unassigned | $2,400,000
[right]
note @o In any other fund ;; @o2 The leftover is ==assigned==
image software-box 1:1 w=310
```

If you have to calculate these, don't try to find unassigned. It's whatever is left. [k1] Start with the total. [k2] Take out what isn't spendable. [k3] Take out what's restricted, [k4] then committed, [k5] then assigned. [k6] And there's the $2.4 million. If you have a rainy day amount left over, leave it where it is. [o] This is just for the General Fund, though. It's the only one that can have a positive unassigned amount. [o2] In a road fund, say, the leftover is assigned to roads, because that's why the fund is there. If another fund has unassigned at all, it's a negative number. It means that the fund spent more than it had.

## Which layer pays the bill? (spend)

```screen
# The strictest money goes first
svg h=630
<path d="M0 549.5H1680" stroke="var(--text)" stroke-width="3" />
<column x="0" y="20" width="300" height="258" class="gray" data-at="a" /><column x="0" y="284" width="300" height="172" class="gray" data-at="a" /><column x="0" y="462" width="300" height="86" class="gray" data-at="a" />
<text x="330" y="64">$300,000 restricted</text><text x="330" y="328">$200,000 committed</text><text x="330" y="506">$100,000 assigned</text>
<column x="1000" y="63" width="300" height="258" class="green" data-at="p1" /><column x="1000" y="327" width="300" height="172" class="green" data-at="p2" /><column x="1000" y="505" width="300" height="43" class="green" data-at="p3" />
<g data-at="p1" data-fx="fade"><text x="1330" y="107">$300,000</text></g><g data-at="p2" data-fx="fade"><text x="1330" y="371">$200,000</text></g><g data-at="p3" data-fx="fade"><text x="1330" y="522">$50,000</text></g>
<text x="0" y="616" font-weight="500">Set aside for roads</text><text x="1000" y="616" font-weight="500">The $550,000 bill</text>
```

Suppose that a different city gets a road bill for $550,000. [a] It has money for roads in three layers. Which one pays? First, look for the city's own policy. If the question gives you one, use it. If it doesn't, the money with the most strings usually goes first. [p1] So the restricted $300,000 goes first. Most cities do it that way, but it's their choice. [p2] Then there's a rule for the rest, when a city hasn't picked its own. Committed goes next, and that's $200,000. [p3] And the last $50,000 comes from assigned. Unassigned comes after that, but this bill never gets there. So the free money stays free for as long as it can.

## Moving money between layers (entry)

```screen
# The total never changes
[left 66]
journal The council votes for the pool
- @j1 Dr Fund balance: unassigned | 1,200,000
- @j2 Cr Fund balance: committed | 1,200,000
text @j3 No revenue, no expenditure, and the same $5,000,000
[right]
image government 1:1 w=380
```

When the city changes its mind, you'll need an entry. The council votes to set aside money for the pool. [j1] Debit unassigned, [j2] and credit committed. If the council cancels the pool, turn that around. [j3] Nothing came in, and nothing went out. At year-end, each layer has to match what it should have. If supplies went from $45,000 to $60,000, you'd only move the $15,000.

## Look for who said so (recap)

```screen
# The source tells you the layer
recap
- @z1 It can't be spent | @z1b Nonspendable
- @z2 An outsider or a law said so | @z2b Restricted
- @z3 The top body voted | @z3b Committed
- @z4 Someone has a plan | @z4b Assigned
- @z5 Nobody has said anything | @z5b Unassigned
```

So don't look at what the money is for. Look at who said so. [z1] If it can't be spent, [z1b] it's nonspendable. [z2] If an outsider or a law said so, [z2b] it's restricted. [z3] If the council voted on it, [z3b] it's committed. [z4] If it's somebody's plan, [z4b] it's assigned. [z5] And if nobody has said anything, [z5b] it's unassigned.

## Four piles of road money (question)

This question is from the book. A county has four amounts, and every one of them is for road work. So the purpose won't help you. Find out who's behind each one, and pick the one that's restricted. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# Only one came from outside the county
[left 44]
table Who said so? | Layer
- @w1 The state | Restricted
- @w2 The board | Committed
- @w3 The director | Assigned
- @w4 No one, formally | Unassigned
[right]
answers
- @x1 Property taxes that the board set aside ... ;; The board can undo it
- @x2 Sales taxes that the finance director ... ;; It's a plan
- @x3 A road emergency amount kept under an ... ;; It's rainy day money
- @ok Fuel tax revenue that state law requires ...
```

Go through them by who said so. [w1] The fuel tax has a state law behind it. The county can't change a state law, so that money is restricted. [ok] That's the answer. [w2] The property taxes were set aside by the board, with an ordinance. [x1] The board could undo that with another one, so it's committed. [w3] The sales taxes are the finance director's plan. [x2] The board gave the director that job, so it's assigned. [w4] And the emergency money only has an informal policy. [x3] That's a rainy day fund, so it stays in unassigned. All four are for roads, and they're in four different layers.

## Where to go next (outro)

The paper had the right total. But only $2.4 million of it was free, and $500,000 of that was for a rainy day. [links] The full chapter is free on cpabear.com, along with practice questions, and a simulation about a city's fund balance. [next] In the next video, we'll do the same kind of sorting for the whole city, with its buildings and its debt. It's the last one in the series. [date] See you there.
