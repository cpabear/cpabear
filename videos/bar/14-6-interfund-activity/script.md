---
number: 14.6
title: Money between funds: // loaned, charged, // given, or repaid
subtitle: What the funds record, and what the whole city leaves out
bear: high-five
question: MCQ-BAR-01170
links: Interfund Activity and Transfers: the chapter, practice questions, and a simulation
---

## $305,000, and it never left the building (hook)

```screen
# How much of this did the city spend?
[left 50]
image city-hall-desks 4:3 ;; Three desks side by side in a city office, with a clerk at the first one passing an envelope to the clerk at the next
[right]
table Panda Falls, one day in June | Amount
- @a A loan to the water utility | $60,000
- @b The water bill | 40,000
- @c Money for the bond payments | 200,000
- @d Paid back for a pump | 5,000
- (total) @e Moved | $305,000
```

One day in June, there's a lot of money moving around in Panda Falls. [a] The General Fund lends some to the city's water utility. [b] It pays its own water bill. [c] It sends $200,000 to the fund that pays the bondholders. [d] And the water utility pays it back for fixing a pump. [e] That's $305,000 in one day, and all of it is still inside the city. So did the city really spend anything? [title] In this video, you'll see what each fund writes down, and then what's left when you put the whole city together.

## What comes back? (map)

```screen
# Four ways to move money
svg h=590
<icon name="landmark" x="200" y="70" size="110" /><text x="200" y="228" class="sm" text-anchor="middle" font-weight="500">General Fund</text><icon name="droplets" x="1440" y="70" size="110" /><text x="1440" y="228" class="sm" text-anchor="middle" font-weight="500">Water utility</text><icon name="banknote" x="200" y="410" size="110" /><text x="200" y="568" class="sm" text-anchor="middle" font-weight="500">Debt service fund</text>
<path d="M380 62L1260 62" fill="none" stroke="var(--text)" stroke-width="4" data-at="a" data-fx="draw" pathLength="1000" style="stroke-dasharray:1000" /><path d="M1240.0 74.4L1260 62L1240.0 49.6" fill="none" stroke="var(--text)" stroke-width="4" data-at="a+0.5" data-fx="fade" data-hide="1" /><g data-at="a" data-fx="fade"><text x="820" y="42" text-anchor="middle"><tspan font-weight="500">Loaned</tspan> <tspan fill="var(--quiet)">$60,000</tspan></text></g>
<path d="M380 172L1260 172" fill="none" stroke="var(--text)" stroke-width="4" data-at="b" data-fx="draw" pathLength="1000" style="stroke-dasharray:1000" /><path d="M1240.0 184.4L1260 172L1240.0 159.6" fill="none" stroke="var(--text)" stroke-width="4" data-at="b+0.5" data-fx="fade" data-hide="1" /><g data-at="b" data-fx="fade"><text x="820" y="152" text-anchor="middle"><tspan font-weight="500">Charged</tspan> <tspan fill="var(--quiet)">$40,000 for water</tspan></text></g>
<path d="M1260 282L380 282" fill="none" stroke="var(--text)" stroke-width="4" data-at="d" data-fx="draw" pathLength="1000" style="stroke-dasharray:1000" /><path d="M400.0 269.6L380 282L400.0 294.4" fill="none" stroke="var(--text)" stroke-width="4" data-at="d+0.5" data-fx="fade" data-hide="1" /><g data-at="d" data-fx="fade"><text x="820" y="262" text-anchor="middle"><tspan font-weight="500">Repaid</tspan> <tspan fill="var(--quiet)">$5,000 for a pump</tspan></text></g>
<path d="M200 254L200 390" fill="none" stroke="var(--text)" stroke-width="4" data-at="c" data-fx="draw" pathLength="1000" style="stroke-dasharray:1000" /><path d="M187.6 370.0L200 390L212.4 370.0" fill="none" stroke="var(--text)" stroke-width="4" data-at="c+0.5" data-fx="fade" data-hide="1" /><g data-at="c" data-fx="fade"><text x="250" y="346" text-anchor="start"><tspan font-weight="500">Given</tspan> <tspan fill="var(--quiet)">$200,000 for the bonds</tspan></text></g>
```

Every fund keeps its own books, so when money moves, both sides have to record it. To know how, ask what the first fund gets back. [a] For the loan, it gets the money back. [b] For the water bill, it gets water, at the same price that everybody else in town pays. The standards call that an interfund service. [c] For the bond money, it gets nothing. The debt service fund needs the cash to pay the bondholders, and it's never sending it back. That's a transfer. [d] The pump is a little different. The General Fund paid a repair bill that belonged to the water utility, and now the utility is making it right. That's a reimbursement. So there's a loan, a sale, a gift, and a correction.

## The loan, and the water bill (entries)

```screen
# A loan isn't revenue or spending
journal General Fund
- @l1 Dr Due from water utility | 60,000
- @l2 Cr Cash | 60,000
journal Water utility
- @l3 Dr Cash | 60,000
- @l4 Cr Due to General Fund | 60,000
--- @bill
# A bill is revenue on one side
journal Water utility
- @s1 Dr Due from General Fund | 40,000
- @s2 Cr Charges for services | 40,000
journal General Fund
- @s3 Dr Expenditures | 40,000
- @s4 Cr Due to water utility | 40,000
```

Let's start with the loan. [l1] The General Fund has a receivable, called due from, [l2] and less cash. [l3] The utility has cash, [l4] and a payable, called due to. Nobody has any revenue, and nobody has spent anything. But suppose everybody knows that the utility will never pay it back. Then it isn't a loan, whatever the paperwork says. The part that won't come back is a transfer. [bill] The water bill looks like any other sale. [s1] The utility sends the bill, [s2] and records revenue. [s3] The General Fund records an expenditure, [s4] and a payable until it pays. The price has to be what an outside customer would pay, or close to it.

## The gift, and the correction (transfers)

```screen
# One is a choice, and one fixes a mistake
table | General Fund | The other fund
- @t1 Given, $200,000 | Other financing use | Other financing source
- @t2 Given to a utility | Other financing use | Noncapital subsidy
- @t3 Repaid, $5,000 | Takes back its expenditure | Records the expense
note @n Did the cost belong to it? ;; @n2 If not, getting paid back isn't revenue
```

Now the money for the bond payments. [t1] It's a transfer, so in the General Fund, it's an other financing use. The debt service fund has an other financing source. It isn't revenue, because nobody earned it. [t2] If the General Fund gives money to a utility instead, the utility usually calls it a noncapital subsidy. [t3] And then there's the pump. When the General Fund paid for it, it recorded an expenditure of $5,000. That was never its cost. So when it gets the money back, it takes the expenditure off its books, and the utility records the expense. [n] People mix these two up. So ask whose cost it was in the first place. [n2] If it wasn't the General Fund's cost, getting paid back isn't revenue, and it isn't a transfer. You're just putting the cost where it belongs.

## Now look at the whole city (whole)

```screen
# If both ends are in one column, it's gone
svg h=600
<rect x="0" y="0" width="860" height="540" fill="var(--track)" /><rect x="1240" y="0" width="400" height="540" fill="var(--track)" />
<icon name="landmark" x="170" y="40" size="100" /><text x="170" y="188" class="sm" text-anchor="middle" font-weight="500">General Fund</text><icon name="droplets" x="1440" y="60" size="100" /><text x="1440" y="208" class="sm" text-anchor="middle" font-weight="500">Water utility</text><icon name="banknote" x="170" y="366" size="100" /><text x="170" y="514" class="sm" text-anchor="middle" font-weight="500">Debt service</text><icon name="car" x="640" y="366" size="100" /><text x="640" y="514" class="sm" text-anchor="middle" font-weight="500">Motor pool</text>
<path d="M170 206L170 346" fill="none" stroke="var(--text)" stroke-width="4" data-at="z1" data-fx="draw" pathLength="1000" style="stroke-dasharray:1000" /><path d="M157.6 326.0L170 346L182.4 326.0" fill="none" stroke="var(--text)" stroke-width="4" data-at="z1+0.5" data-fx="fade" data-hide="1" /><g data-at="z1" data-fx="fade"><text x="200" y="296" text-anchor="start"><tspan font-weight="500">Given</tspan> <tspan fill="var(--quiet)"></tspan></text></g>
<path d="M590 356L350 216" fill="none" stroke="var(--text)" stroke-width="4" data-at="z2" data-fx="draw" pathLength="1000" style="stroke-dasharray:1000" /><path d="M373.5 215.4L350 216L361.0 236.8" fill="none" stroke="var(--text)" stroke-width="4" data-at="z2+0.5" data-fx="fade" data-hide="1" /><g data-at="z2" data-fx="fade"><text x="500" y="270" text-anchor="start"><tspan font-weight="500">Charged</tspan> <tspan fill="var(--quiet)"></tspan></text></g>
<path d="M320 80L1320 80" fill="none" stroke="var(--green)" stroke-width="4" data-at="z3" data-fx="draw" pathLength="1000" style="stroke-dasharray:1000" /><path d="M1300.0 92.4L1320 80L1300.0 67.6" fill="none" stroke="var(--green)" stroke-width="4" data-at="z3+0.5" data-fx="fade" data-hide="1" /><g data-at="z3" data-fx="fade"><text x="1050" y="62" text-anchor="middle"><tspan font-weight="500">Loaned</tspan> <tspan fill="var(--quiet)"></tspan></text></g>
<path d="M320 150L1320 150" fill="none" stroke="var(--green)" stroke-width="4" data-at="z4" data-fx="draw" pathLength="1000" style="stroke-dasharray:1000" /><path d="M1300.0 162.4L1320 150L1300.0 137.6" fill="none" stroke="var(--green)" stroke-width="4" data-at="z4+0.5" data-fx="fade" data-hide="1" /><g data-at="z4" data-fx="fade"><text x="1050" y="132" text-anchor="middle"><tspan font-weight="500">Charged</tspan> <tspan fill="var(--quiet)"></tspan></text></g>
<rect x="130" y="202" width="190" height="156" style="fill:var(--track);fill-opacity:.82" data-at="o1!" data-fx="fade" /><rect x="330" y="200" width="420" height="160" style="fill:var(--track);fill-opacity:.82" data-at="o2!" data-fx="fade" />
<text x="0" y="586" class="sm" font-weight="500">Governmental activities</text><text x="1240" y="586" class="sm" font-weight="500">Business-type</text>
```

The government-wide statements have two columns. The General Fund and most other funds go in governmental activities. The water utility is a business, so it goes in business-type activities. Now look at where each arrow starts, and where it ends. [z1] The bond money goes from the General Fund to the debt service fund. They're both in the same column. [o1] So you take it out. The column can't give money to itself. [z2] The motor pool is an internal service fund that fixes the city's cars, and it bills the other departments. It's usually in this column, too, [o2] so its bills come out. [z3] The loan goes across to the other column, [z4] and so does the water bill. Those two are still there.

## What happens to the ones that cross? (across)

```screen
# They stay, but they add up to zero
table At year-end | Governmental | Business-type | Total
- @x1 Loan | $60,000 | ($60,000) | $0
- @x2 Unpaid water bill | (40,000) | 40,000 | 0
- (total) @x3 Internal balances | $20,000 | ($20,000) | $0
table During the year | Governmental | Business-type | Total
- @x4 Transfers | ($50,000) | $50,000 | $0
```

If a loan goes across, it's still there on December 31. [x1] The governmental column has $60,000 coming, and the business column owes it. [x2] Say that the General Fund hasn't paid the water bill yet. That's $40,000 going the other way. [x3] Put them together, and you have $20,000 of internal balances. One column has plus 20, and the other has minus 20. In the total, it's zero, because a city can't owe itself money. [x4] Transfers work the same way. Suppose that the General Fund also gave the water utility $50,000 to keep its rates down. That gets a line called transfers, and it's zero in the total, too.

## Why one bill stays and the other goes (bills)

```screen
# Don't count the same cost twice
[left 50]
table The water bill | Amount
- @w1 Police expense | $40,000
- @w2 Water revenue | 40,000
text @w3 Both are real: **leave them**
[right]
table The motor pool | Amount
- @p1 Mechanics and parts | $28,000
- @p2 Billed to departments | 30,000
text @p3 That's one cost, twice: **take out the bill**
```

So why does the water bill stay, when the motor pool's bill doesn't? Say that the water was for the police station. [w1] The police really did use $40,000 of water. [w2] And the water utility really did sell it. [w3] If you took that out, police would look cheaper than they are, and the utility would look like it gave water away. So you leave both sides in, as revenue and as an expense. The motor pool is different. [p1] It spent $28,000 on mechanics and parts, and that's already in the governmental column. [p2] Then it billed the departments $30,000. [p3] If you leave the bills in, you've counted the same repairs twice. So the bills come out, and the $2,000 of profit goes back to the departments that paid it.

## Two questions, in order (recap)

```screen
# Is it a real sale? Does it cross over?
flow
- @f1 Is it a sale, at an outside price? ;; Not from an internal service fund | Yes > Leave it in
- @f2 Does it cross between the columns? | Yes > Show it, and it nets to zero
- @f3 (end) Take it out
```

On the exam, you can get through almost all of these with two questions. [f1] First, is it a real sale between departments, at the price that an outsider would pay? If it is, leave it in. Just watch out for internal service funds, because their bills come out. [f2] If it's not a sale, does it cross from one column to the other? Then show it, as an internal balance or a transfer, and it'll net to zero in the total. [f3] And if it doesn't cross, take it out.

## Which one is still there? (question)

Here's a question from the book, with four payments inside one city. You're looking for the one that shows up as revenue, and as an expense, in the statement for the whole city. Go through them one at a time. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# Only one of the four is a sale that stays
[left 42]
list numbers
- @w1 Is it a real sale? ;; @w1b Water, and the motor pool
- @w2 An internal service fund? ;; @w2b Then its bills come out
[right]
answers
- @ok The water utility's bill to the police department for water
- @x1 The motor pool's bill to the police department ... ;; It comes out
- @x2 The General Fund's transfer to the debt service ... ;; Same column
- @x3 The General Fund's operating subsidy to the ... ;; On the transfers line
```

Start with the first question. [w1] Which of these is a real sale? [w1b] There are two bills here, one for water, and one from the motor pool. [w2] But the motor pool is an internal service fund, [w2b] so its bills come out. [ok] That leaves the water. The utility has revenue, the police have an expense, and both of them stay. [x1] With the motor pool, the costs are already in there once. [x2] The transfer to the debt service fund isn't a sale, and both funds are governmental, so it's gone. [x3] The subsidy to the utility isn't a sale either. It does cross over, so you'll find it on the transfers line, and it's zero in the total.

## Where to go next (outro)

So on that busy day in June, most of the money just changed pockets. [links] The full chapter is free on cpabear.com, along with practice questions, and a simulation about a city's payments between its funds. [next] In the next video, we'll open up the General Fund's fund balance, and find out how much of it the city is actually free to spend. [date] See you there.
