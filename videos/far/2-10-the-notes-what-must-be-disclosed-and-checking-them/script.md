---
number: 2.10
title: The notes: what must be // disclosed, and checking them
subtitle: Read each note beside the line it explains
bear: books
---

## Two numbers (hook)

```screen
# Same company, same date, same inventory
svg h=400
<g><text x="0" y="40" style="font-size:44px" font-weight="600">Balance sheet</text><line x1="0" y1="66" x2="680" y2="66" style="stroke:var(--text);stroke-width:3" /></g>
<g><text x="860" y="40" style="font-size:44px" font-weight="600">Note 3: Inventories</text><line x1="860" y1="66" x2="1540" y2="66" style="stroke:var(--text);stroke-width:3" /></g>
<g data-at="bs"><text x="0" y="128" style="font-size:44px">Inventory</text><text x="680" y="128" style="font-size:44px" text-anchor="end">$400,000</text></g>
<g data-at="n1"><text x="860" y="128" style="font-size:44px">Raw materials</text><text x="1540" y="128" style="font-size:44px" text-anchor="end">$90,000</text></g>
<g data-at="n2"><text x="860" y="194" style="font-size:44px">Work in process</text><text x="1540" y="194" style="font-size:44px" text-anchor="end">110,000</text></g>
<g data-at="n3"><text x="860" y="260" style="font-size:44px">Finished goods</text><text x="1540" y="260" style="font-size:44px" text-anchor="end">180,000</text></g>
<g data-at="n4"><line x1="1310" y1="282" x2="1540" y2="282" style="stroke:var(--text);stroke-width:3" /><text x="860" y="348" style="font-size:44px" font-weight="600">Total</text><text x="1540" y="348" style="font-size:44px" text-anchor="end" font-weight="600">$380,000</text></g>
<g data-at="circ" data-hide="1"><ellipse cx="594" cy="114" rx="140" ry="40" fill="none" style="stroke:var(--text);stroke-width:5" /></g>
<g data-at="circ" data-hide="1"><ellipse cx="1446" cy="333" rx="140" ry="40" fill="none" style="stroke:var(--text);stroke-width:5" /></g>
```

Bruin Co. makes rocking chairs, and this is a draft of its financial statements. [bs] The balance sheet says it has $400,000 of inventory. Now turn to the note about inventory. [n1] Raw materials, $90,000. [n2] Work in process, $110,000. [n3] Finished goods, $180,000. [n4] The total is $380,000. [circ] It's the same company, the same date, and the same inventory. So one of these is wrong. [title] In this video, you'll learn what the main notes have to say, and how to check them against the statements. And we'll find out where that $20,000 went.

## What notes are for (why)

```screen
# The notes are part of the financial statements
list
- @j1 **How** a number was measured
- @j2 **What** is inside it
- @j3 The **risks and events** that no number can show
note @rule A note cannot stand in for a number ;; If GAAP says to record it, ==@rulehl describing it is not enough==.
```

The notes aren't an appendix. They're part of the financial statements, and the auditor's opinion covers them, too. They do three jobs. [j1] They tell you how a number was measured. [j2] They tell you what's inside it. [j3] And they tell you about risks and events that a number can't show. [rule] But there's one thing a note can't do. It can't stand in for a number. If GAAP says that something has to be recorded, [rulehl] then writing about it in a note doesn't fix the statements. Keep that in mind, because it matters for Bruin.

## The order (order)

```screen
# They usually come in this order
doc Bruin Co. ;; Notes to financial statements
- @o1 Significant accounting policies | Note 1
- @o2 The accounts, in statement order | Notes 2 to 7
- @o3 Commitments and contingencies | Note 8
- @o4 Related party transactions | Note 9
- @o5 Subsequent events | Note 10
--- @pol
# Note 1 is about methods, not amounts
buckets
- @pol Note 1 ;; Methods
  - @p1a Inventory is on FIFO
  - @p1b Straight-line depreciation
  - @p1c What counts as // a cash equivalent
- @p2 A later note ;; Amounts
  - @p2a Finished goods, $180,000
  - @p2b The cost of the machines
```

Most companies put their notes in about the same order. [o1] The accounting policies come first. [o2] Then the accounts, roughly in the order you see them on the statements. [o3] Then commitments and contingencies, [o4] related parties, [o5] and subsequent events, the things that happened after year-end. [pol] Let's start with Note 1. Its main job is to tell you which method the company picked when GAAP allowed a choice. [p1a] Bruin uses FIFO. [p1b] It depreciates its machines straight-line. [p1c] It says which investments it counts as cash equivalents. [p2] What Note 1 doesn't do is repeat amounts. [p2a] What's in inventory, [p2b] and what the machines cost, go in their own notes.

## Notes for the accounts (accts)

```screen
# What the main notes have to show
table The note | What it has to show
- @n1 Inventory | Its parts, the method, and any write-down
- @n2 Property and equipment | Classes, depreciation, and useful lives
- @n3 Debt | Rates, maturities, collateral, and covenants
- @n4 Income taxes | Taxes paid: federal, state, and foreign
- @n5 Related parties | The relationship, the deals, the amounts
--- @debt
# The debt note looks five years ahead
blocks 5 ;; Year 3 | Year 7
- @pay green 1
list
- @total Bruin owes $250,000, in five payments of $50,000
- @cur Due next year: $50,000, so the **current portion** is $50,000
```

After that, each big account gets a note of its own. [n1] For inventory, show the raw materials, work in process, and finished goods, the method, and any write-down. [n2] For property and equipment, show each class, its depreciation, and its useful life. [n3] For debt, show the rates, when it's due, the collateral, and the covenants. [n4] For income taxes, show how much was paid, split into federal, state, and foreign. [n5] And for related parties, say who they are, what the company did with them, and for how much. [debt] The debt note has one more piece. It lists what's due in each of the next five years. [total] Bruin owes $250,000, and pays $50,000 of it every year. [pay] So its note shows $50,000 due next year. [cur] And the current portion of debt on the balance sheet should be the same $50,000. You can always check one against the other.

## Losses and gains that might happen (cont)

```screen
# Losses and gains do not get the same treatment
table If it is | A loss | A gain
- @c1 Probable | @c1b **Record** and disclose | @g1 Disclose, with care
- @c2 Reasonably possible | @c2b **Disclose** | @g1 Disclose, with care
- @c3 Remote | @c3b Usually nothing | @g3 Nothing
small @c1b Record a probable loss if it can be reasonably estimated. The gain disclosures are optional.
```

Say Bruin is being sued. What goes in the notes? It depends on how likely the loss is. [c1] If it's probable, [c1b] and Bruin can reasonably estimate it, it has to be recorded and disclosed. [c2] If it's reasonably possible, [c2b] it's only disclosed. [c3] If it's remote, [c3b] it usually isn't mentioned at all, unless it's a guarantee. Now flip it around, and say Bruin is the one suing. [g1] A gain isn't recorded, even when it's probable. The company may disclose it, as long as it doesn't sound like money in the bank. [g3] And a remote gain isn't disclosed.

## Risks (risk)

```screen
# One customer buys 40% of the chairs
stack max=100 Bruin's sales
- @one green 40 40% ;; One hotel chain
- @one gray 60 60% ;; Everyone else
list
- @r1 **Always**: what the company does, and that it uses estimates
- @r2 An estimate that could change **materially within a year**
- @r3 A **concentration** that could hurt badly, and soon
- @r4 Losing a customer is **always** at least reasonably possible
```

Then there are the risks. [one] 40% of Bruin's sales go to one hotel chain. The income statement doesn't tell you that. It just says sales. [r1] Two disclosures are in every set of financial statements: what the company does, and that the numbers depend on estimates. [r2] If there's an estimate that could reasonably change within a year, and the change would be material, the notes have to say so. [r3] And if the company leans on one customer, one supplier, or one place, so that losing it would hurt badly, that's a concentration, and it's disclosed, too. [r4] You don't get to say that the hotel chain would never leave. GAAP always treats losing a customer as at least reasonably possible.

## Check the numbers (check)

```screen
# First, tie every number
svg h=470
<g><text x="0" y="40" style="font-size:44px" font-weight="600">The statements</text><line x1="0" y1="66" x2="680" y2="66" style="stroke:var(--text);stroke-width:3" /></g>
<g><text x="860" y="40" style="font-size:44px" font-weight="600">The notes</text><line x1="860" y1="66" x2="1540" y2="66" style="stroke:var(--text);stroke-width:3" /></g>
<g data-at="a"><text x="0" y="134" style="font-size:44px">Property, net</text><text x="680" y="134" style="font-size:44px" text-anchor="end">$800,000</text><text x="860" y="134" style="font-size:44px">Total, by class</text><text x="1540" y="134" style="font-size:44px" text-anchor="end">$800,000</text></g>
<g data-at="aok"><line x1="710" y1="119" x2="830" y2="119" style="stroke:var(--quiet);stroke-width:3" /></g>
<g data-at="b"><text x="0" y="226" style="font-size:44px">Depreciation expense</text><text x="680" y="226" style="font-size:44px" text-anchor="end">60,000</text><text x="860" y="226" style="font-size:44px">Expense for the year</text><text x="1540" y="226" style="font-size:44px" text-anchor="end">60,000</text></g>
<g data-at="bok"><line x1="710" y1="211" x2="830" y2="211" style="stroke:var(--quiet);stroke-width:3" /></g>
<g data-at="c"><text x="0" y="318" style="font-size:44px">Current portion of debt</text><text x="680" y="318" style="font-size:44px" text-anchor="end">50,000</text><text x="860" y="318" style="font-size:44px">Due next year</text><text x="1540" y="318" style="font-size:44px" text-anchor="end">50,000</text></g>
<g data-at="cok"><line x1="710" y1="303" x2="830" y2="303" style="stroke:var(--quiet);stroke-width:3" /></g>
<g data-at="d"><text x="0" y="410" style="font-size:44px">Inventory</text><text x="680" y="410" style="font-size:44px" text-anchor="end">400,000</text><text x="860" y="410" style="font-size:44px">Total</text><text x="1540" y="410" style="font-size:44px" text-anchor="end">380,000</text></g>
<g data-at="circ" data-hide="1"><ellipse cx="594" cy="394" rx="140" ry="46" fill="none" style="stroke:var(--text);stroke-width:5" /></g>
<g data-at="circ" data-hide="1"><ellipse cx="1454" cy="394" rx="140" ry="46" fill="none" style="stroke:var(--text);stroke-width:5" /></g>
--- @fix
# The write-down was described, but never recorded
[left 46]
doc Note 3 ;; Inventories
- @fix Finished goods | $180,000
- @doc2 (hl@dhl) After a write-down of | $20,000
[right]
journal Never recorded
- @e1 Dr Cost of goods sold | 20,000
- @e2 Cr Inventory | 20,000
[full]
eq @w3 Balance sheet: $400,000 - $20,000 | @w3 = [g:**$380,000**]
```

Now let's check Bruin's draft. Put the statements on one side and the notes on the other. [a] Property and equipment is $800,000, [aok] and the classes in the note add up to $800,000. [b] Depreciation expense is $60,000 on the income statement, [bok] and $60,000 in the note. [c] The current portion of debt is $50,000, [cok] and that's what the debt note shows for next year. [d] And then there's inventory. [circ] $400,000, and $380,000. So let's read that note more closely. [fix] Under the table, [doc2] it says that finished goods were written down by $20,000, because they can't be sold for what they cost. [dhl] There's our $20,000. Somebody described the write-down, but nobody recorded it. [e1] So the balance sheet is the one that's wrong. Debit cost of goods sold, [e2] and credit inventory. [w3] Now both say $380,000. A note can't stand in for a number.

## Check the words (words)

```screen
# Then check the words
table Look for | What Bruin's draft does
- @x1 A policy that was not followed | Says FIFO, but uses average cost
- @x2 Something left out | Never mentions the hotel chain
- @x3 Words that do not match | Says a loan is callable, shows it as ==@x3b noncurrent==
```

The numbers are only the first check. Next, read the words. [x1] Did the company follow its own policies? Note 1 says FIFO, but Bruin's inventory schedule uses average cost. One of them has to change. [x2] Is anything missing? The draft doesn't say a word about the hotel chain, so add it. [x3] And do the words fit the balance sheet? Bruin broke a covenant, and the note says the bank can now demand its money. But the balance sheet still shows that loan as [x3b] noncurrent. Unless the bank gave a waiver that qualifies, those two can't both be right.

## The whole thing on one screen (recap)

```screen
# Reading the notes against the statements
recap
- @r1 Note 1 | @r1b Methods, not amounts
- @r2 Account notes | @r2b Totals tie to the statements
- @r3 Debt due next year | @r3b The current portion
- @r4 Probable loss | @r4b Record it, and disclose it
- @r5 Estimates, concentrations | @r5b Look for what is missing
- @r6 A note alone | @r6b Never fixes a missing entry
```

Here it is on one screen. [r1] Note 1 [r1b] gives methods, not amounts. [r2] The totals in the account notes [r2b] tie to the statements. [r3] The debt due next year [r3b] is the current portion. [r4] A probable loss that you can estimate [r4b] is recorded and disclosed. [r5] Estimates and concentrations [r5b] are easy to leave out, so go looking for them. [r6] And a note by itself [r6b] never fixes a missing entry.

## Your turn (question)

Now you try one. This question is from the book. You're reviewing Bear Co.'s draft notes against its statements. Three of these are fine, even if they look strange. One of them is a real inconsistency. Which one? [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# The debt note and the balance sheet disagree
[left 38]
table Due in Year 3
- @t1 Debt note | $150,000
- @t2 Current portion | 100,000
- @t3 (total) Difference | $50,000
[right]
answers
- @w1 A reasonably possible loss... ;; That is the rule for reasonably possible
- @w2 A probable award... ;; Gains wait until they are realized
- @w3 A remote loss... ;; Remote losses usually are not disclosed
- @ok The debt note shows $150,000... ;; They should be the same number
```

It's the last one. [t1] The debt note says $150,000 is due in Year 3. [t2] The balance sheet shows a current portion of $100,000. [t3] Those should be the same number, so $50,000 may be sitting in noncurrent debt when it shouldn't be. [ok] That has to be traced and corrected. The other three just follow the rules. [w1] A reasonably possible loss is disclosed, and not accrued. [w2] A probable gain isn't recorded until it's realized. [w3] And a remote loss usually doesn't need a note at all.

## Where to go next (outro)

That's what the main notes say, and how to check them. [links] The full chapter is free on cpabear.com, along with practice questions. It also covers what we left out, like going concern and fair value. [next] In the next video, we'll go back to cash flows and work through a whole simulation: a draft statement, with somebody else's mistakes in it. [date] See you there.
