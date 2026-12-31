---
number: 14.1
title: A budget in the ledger
subtitle: How a city stops a purchase before it happens
bear: piggy
question: MCQ-BAR-01229
links: Budgetary Accounting and Encumbrances: the chapter, practice questions, and a simulation
---

## Can the city buy a playground? (hook)

```screen
# Can the parks department order it?
[left 50]
image sunny-park 1:1 w=440
[right]
table Bear City parks, this year | Amount
- @may It may spend | $100,000
- @sp It has spent | 30,000
- (total) @left Left? | $70,000
text @play The playground costs **$50,000**
```

The parks director in Bear City wants to order a playground. [play] It costs $50,000. [may] The department may spend $100,000 this year, [sp] and so far, it's spent $30,000. [left] That leaves $70,000, so the answer looks easy. But the finance office says no, and it's right. There's $40,000 that the director forgot about, and it won't be in the spending. [title] In this video, you'll see how a city puts its budget right in the ledger, and how that stops a purchase before it happens.

## In a city, the budget is law (plan)

```screen
# The plan gets an entry of its own
[left 66]
text @apd An **appropriation** is the most that a department may spend
journal The General Fund budget
- @er Dr Estimated revenues | 3,000,000
- @ap Cr Appropriations | 2,900,000
- @fb Cr Budgetary fund balance | 100,000
note @def A planned surplus is a credit ;; @def2 A planned deficit is a debit
[right]
image budget-blueprint-desk 1:1 w=380
```

In FAR, you recorded what happened. Now we'll record what's supposed to happen. For a business, a budget is a plan. For a city, it's the law. When the council adopts it, [apd] an appropriation is the most that a department may spend, and going over it can be illegal. So the city puts the budget in its ledger. [er] Debit estimated revenues for the $3 million that it expects to take in. [ap] Credit appropriations for the $2.9 million that it's allowed to spend. [fb] The difference goes to budgetary fund balance. If that feels backward, good. Real revenue is a credit, so the plan for it is a debit. [def] Bear City plans a surplus, so budgetary fund balance is a credit. [def2] If it planned a deficit, that would be a debit. And remember, nothing has happened yet. Nobody has paid a tax, and nobody has spent a dollar.

## The council changes the budget (change)

```screen
# Record only what changed
[left 56]
journal The council amends the budget
- @c1 Dr Estimated revenues | 50,000
- @c2 Dr Budgetary fund balance | 30,000
- @c3 Cr Appropriations | 80,000
[right]
table Final budget | Amount
- @f1 Estimated revenues | $3,050,000
- @f2 Appropriations | 2,980,000
- (total) @f3 Planned surplus | $70,000
[full]
note @ask Read what the question wants ;; @ask2 The change alone, or one entry for the whole final budget
```

In June, the council amends the budget. You leave the first entry alone, and record only the change. [c1] It expects $50,000 more revenue. [c3] It lets the departments spend $80,000 more. [c2] So the planned surplus shrinks by $30,000, and that's a debit. [f1] Add the two entries together, [f2] and you have the final budget, [f3] with a planned surplus of $70,000. [ask] On the exam, a question may ask for the entry to record the final budget. [ask2] See if it wants the change alone, or one entry for all of it. By the way, $10,000 of that increase went to the parks department. That's how it got to $100,000.

## An order comes out of the jar (jar)

```screen
# An order takes the money before the bill does
svg h=510
<g data-at="a" data-fx="fade"><rect x="22" y="0" width="186" height="24" rx="6" style="fill:var(--road)" /><path d="M34 34H196Q230 34 230 72V400Q230 438 192 438H38Q0 438 0 400V72Q0 34 34 34Z" style="fill:var(--track)" /><path d="M12 174H218V398Q218 426 190 426H40Q12 426 12 398Z" style="fill:var(--ahead)" /><rect x="12" y="174" width="206" height="5" style="fill:var(--quiet)" /><text x="0" y="494" font-weight="500">Before the order</text></g>
<g data-at="a" data-fx="fade"><text x="262" y="294" font-weight="500">$70,000</text><text x="262" y="336" class="ax">free</text></g>
<g data-at="a" data-fx="fade"><text x="262" y="114" font-weight="500">$30,000</text><text x="262" y="156" class="ax">spent</text></g>
<g data-at="b" data-fx="fade"><rect x="612" y="0" width="186" height="24" rx="6" style="fill:var(--road)" /><path d="M624 34H786Q820 34 820 72V400Q820 438 782 438H628Q590 438 590 400V72Q590 34 624 34Z" style="fill:var(--track)" /><path d="M602 318H808V398Q808 426 780 426H630Q602 426 602 398Z" style="fill:var(--ahead)" /><rect x="602" y="318" width="206" height="5" style="fill:var(--quiet)" /><rect x="602" y="174" width="206" height="140" style="fill:var(--tint)" /><rect x="602" y="174" width="206" height="5" style="fill:var(--green)" /><text x="590" y="494" font-weight="500">Benches ordered</text></g>
<g data-at="free" data-fx="fade"><text x="852" y="366" font-weight="500">$30,000</text><text x="852" y="408" class="ax">free</text></g>
<g data-at="b" data-fx="fade"><text x="852" y="240" font-weight="500">$40,000</text><text x="852" y="282" class="ax">set aside</text></g>
<g data-at="b" data-fx="fade"><text x="852" y="114" font-weight="500">$30,000</text><text x="852" y="156" class="ax">spent</text></g>
<g data-at="c" data-fx="fade"><rect x="1202" y="0" width="186" height="24" rx="6" style="fill:var(--road)" /><path d="M1214 34H1376Q1410 34 1410 72V400Q1410 438 1372 438H1218Q1180 438 1180 400V72Q1180 34 1214 34Z" style="fill:var(--track)" /><path d="M1192 321.6H1398V398Q1398 426 1370 426H1220Q1192 426 1192 398Z" style="fill:var(--ahead)" /><rect x="1192" y="321.6" width="206" height="5" style="fill:var(--quiet)" /><text x="1180" y="494" font-weight="500">Benches delivered</text></g>
<g data-at="c" data-fx="fade"><text x="1442" y="367.8" font-weight="500">$29,000</text><text x="1442" y="409.8" class="ax">free</text></g>
<g data-at="c" data-fx="fade"><text x="1442" y="187.8" font-weight="500">$71,000</text><text x="1442" y="229.8" class="ax">spent</text></g>
text @for Free to spend = appropriation - spent - on order
```

So picture that $100,000 as a jar. [a] Parks has spent $30,000, so $70,000 is still in there. Then the department orders some benches. They should cost about $40,000. Nothing has come yet, and nobody has sent a bill. [b] But the city sets the $40,000 aside now, so that nobody can promise it twice. That's called an encumbrance. [free] And it leaves only $30,000 that's free. There's your answer about the playground. [c] Later, the benches arrive, and the bill is $41,000. The amount that was set aside is let go, the real cost comes out, and $29,000 is free. [for] So what a department can still spend is its appropriation, less what it's spent, and less what it's ordered.

## The entries (entries)

```screen
# The order: set aside the estimate
[left 66]
journal The city orders the benches
- @o1 Dr Encumbrances | 40,000
- @o2 Cr Reserve for encumbrances | 40,000
note @not Not an expenditure, and not a liability ;; @not2 Nothing has come, so nothing is owed
[right]
image eoq-order-cycle 1:1 w=380
--- @inv
# The delivery: undo one number, record another
[left 66]
journal Undo the estimate
- @u1 Dr Reserve for encumbrances | 40,000
- @u2 Cr Encumbrances | 40,000
journal Record the actual cost
- @r1 Dr Expenditures | 41,000
- @r2 Cr Vouchers payable | 41,000
[right]
image factory 1:1 w=380
```

In the ledger, here's the order. [o1] Debit encumbrances, [o2] and credit the reserve for encumbrances. Books have different names for that credit, but it's always a budgetary account. [not] And an encumbrance isn't an expenditure, and it isn't a liability. [not2] No benches have come, so the city doesn't owe anybody. [inv] When they come, there are two things to do. [u1] First, turn the order around, [u2] at the $40,000 that it went in at. [r1] Then record the expenditure, [r2] at the $41,000 on the bill. So the estimate comes out, and the actual cost goes in. What about the extra $1,000? You don't need an entry for it. It just uses up a little more of the appropriation.

## Only part of it arrives (part)

```screen
# Undo the estimate for what came
[left 68]
blocks 10 ;; Table 1 | Table 10
- @six gray 6
- @four green 4
table Ten picnic tables, at an estimated $900 each | Amount
- @s1 Ordered, 10 × $900 | $9,000
- @s2 Arrived, 6 × $900 | (5,400)
- (total) @s3 Still set aside, 4 × $900 | $3,600
[right]
image gov-sbitas-cloud-bridge 1:1 w=380
```

Orders don't always come all at once. Parks orders ten picnic tables, and expects them to cost $900 each. [s1] So it sets aside $9,000. [six] Six of them come, and the bill is $5,700. How much do you undo? Not the $5,700. [s2] You undo what those six were supposed to cost, and that's $5,400. The bill goes to expenditures, as it always does. [four] The other four are still on order, [s3] so $3,600 is still set aside. And if the city cancels them, that $3,600 is free again. There's no expenditure for a table that never comes.

## What happens on December 31 (close)

```screen
# At year-end, the plan comes back out
[left 56]
journal Close the budget
- @k1 Dr Appropriations | 2,980,000
- @k2 Dr Budgetary fund balance | 70,000
- @k3 Cr Estimated revenues | 3,050,000
[right]
note @op The four tables on order ;; @op2 Not spent, and not owed
note @fbal In fund balance ;; @asg Usually ==assigned==
image warehouse 1:1 w=310
```

At year-end, the budget has done its job, so you take it out. [k1] Turn around the first entry and the amendment, [k2] all [k3] at once. The real revenues and expenditures get closed on their own. [op] Then there are the four tables that never came. In most places, the authority to spend runs out at year-end. If the city still wants them, it closes the encumbrance, and sets it up again next year, against next year's budget. [op2] In the financial statements, an open order is never an expenditure, and it's never a liability. [fbal] It just shows up inside fund balance. [asg] For ordinary General Fund money, it's usually called assigned.

## Did the city keep to its budget? (report)

```screen
# The report shows two differences
[left 62]
table Parks department | Amount
- @b1 Original budget | $90,000
- @b2 Final budget | 100,000
- (hl@v1) @v1 Original to final | 10,000
- @b3 Actual, on the budgetary basis | 80,300
- (hl@v2) @v2 Final to actual | 19,700
[right]
note @gaap Under GAAP: $76,700 ;; @gaap2 Without the $3,600 still on order
image packages 1:1 w=310
```

People want to know if the city kept to its budget. So the annual report sets the two side by side, as required supplementary information. [b1] It shows the original budget, [b2] the final one, [b3] and what was actually spent. And it has to show two differences. [v1] How much did the council change the budget? [v2] And how close did the department come? Older books say that you could leave those out. You can't anymore. Now look at the $80,300. Bear City's budget counts an open order as if it were spent, so the actual column does, too. [gaap] GAAP says $76,700, [gaap2] because the four tables never came. When the two don't match, the city has to reconcile one to the other.

## Which number goes where? (recap)

```screen
# Estimate for the order, actual for the bill
recap
- @r1 The budget is adopted | @r1b Debit estimated revenues, credit appropriations
- @r2 The budget is changed | @r2b Record only the change
- @r3 An order goes out | @r3b Set aside the estimate
- @r4 Something arrives | @r4b Undo its estimate, record the actual cost
- @r5 An order is open at year-end | @r5b Not an expenditure or a liability
```

Let's put it together. [r1] When the budget is adopted, [r1b] debit estimated revenues, and credit appropriations. [r2] When it's changed, [r2b] record only the change. [r3] When an order goes out, [r3b] set aside the estimate. [r4] When something arrives, [r4b] undo the estimate for that part, and record what it really cost. [r5] And if an order is still open at year-end, [r5b] it isn't an expenditure, and it isn't a liability.

## One order, partly filled (question)

Here's one from the book. A county has ordered some laptops, and only part of the order has come. You'll see two prices. Before you do anything, decide which one the order went in at. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# The open part stays at the estimate
[left 52]
table At the estimated $1,100 each | Amount
- @a1 Ordered, 200 | $220,000
- @a2 Arrived, 120 | (132,000)
- (total) @a3 Still on order, 80 | $88,000
[right]
answers
- @x1 $86,400 ;; Prices the last 80 at $1,080
- @ok $88,000
- @x2 $90,400 ;; Takes off the invoice
- @x3 $220,000 ;; Waits for the whole order
```

The county ordered 200 laptops, and expected them to cost $1,100 each. [a1] So $220,000 was set aside. [a2] Then 120 came, and their estimate was $132,000. Undo that, [a3] and 80 laptops are still on order, for $88,000. [ok] That's the answer. [x1] $86,400 uses what the first ones really cost, $1,080. But the open part stays at the estimate. [x2] $90,400 takes off the invoices, and not the estimate. [x3] And $220,000 waits until everything has come. Each part comes off when it arrives.

## Where to go next (outro)

So the finance office wasn't being difficult. It could see an order that the director had forgotten. [links] The full chapter is free on cpabear.com, along with practice questions, and a simulation about a city's budget and its orders. [next] In the next video, four checks arrive at city hall in the same week, and we'll find out which one is really revenue. [date] See you there.
