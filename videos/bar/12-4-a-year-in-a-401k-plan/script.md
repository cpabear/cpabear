---
number: 12.4
title: A year in a 401(k) plan
subtitle: Twelve months of money in, and money out
bear: piggy
links: Financial Statements of Employee Benefit Plans: the chapter, its practice questions, and a simulation
---

## Two loans (hook)

```screen
# Two loans, and only one of them matters
[left 42]
image retired 1:1 w=440
[right]
table Koala Inc. 401(k) Plan
- @a A new loan | $20,000
- @b A loan nobody is repaying | $10,000
```

[a] In April, somebody at Koala borrows $20,000 from their own 401(k), to buy a car. The money leaves the plan's investments, and it ends up at a car dealer. [b] In June, somebody else quits, and stops paying back a loan of $10,000. No money moves at all. Now, which one of those makes the plan smaller? It may not be the one you'd pick. [title] In this video, we'll follow Koala's 401(k) for a whole year, and build the statement that shows everything that went in and everything that went out.

## Where the year starts (start)

```screen
# On January 1, the plan has $5,000,000
[left 66]
stack max=5000000 Net assets available for benefits
- @i gray 4800000 $4,800,000 ;; Investments
- @n green 200000 $200,000 ;; Loans
list plain
- @q1 Additions ;; Money that is new to the plan
- @q2 Deductions ;; Money that is gone for good
[right]
image working-capital-pipes 1:1 w=380
```

The last video had the big picture. A 401(k) presents its net assets, and what changed them. Now we'll do the second one, line by line. Koala's plan starts Year 2 with $5,000,000. [i] $4,800,000 of it is invested. [n] And $200,000 is out on loan to the people in the plan. Those are called notes receivable from participants. For everything that happens this year, ask one question. Did the plan, as a whole, get bigger or smaller? [q1] If it got bigger, it's an addition. [q2] If it got smaller, it's a deduction. And if money only moved around inside, it's neither.

## Money from paychecks, and from Koala (contrib)

```screen
# December's promise counts in December
timeline 0..13 pad=130
- @p span gray 0..12 $600,000 from paychecks
- @p 0 January 1
- @r 3 ^ March ;; $50,000 rolled over
- @v 11.5 ^ December 15 ;; Board approves $25,000
- @j 13 January ;; Koala pays it
table Year 2 additions | Amount
- @p2 Employees | $600,000
- @r2 Rollovers | 50,000
- (hl@k2+0.6) @k Koala | @k2 300,000
```

[p] All year long, employees put in part of their pay, $600,000 in all. [p2] That's an addition. [r] In March, a new employee moves $50,000 over from an old employer's plan. [r2] That's called a rollover. It's new to this plan, so it's an addition, too. [k] Then there's Koala's share. It paid $275,000 during the year. [v] And on December 15, the board approved another $25,000. [j] Koala doesn't send it until January. So does it count? Yes. The board made a formal commitment before the year ended, so the plan has a receivable. [k2] Koala's contributions are $300,000.

## When somebody leaves too soon (forfeit)

```screen
# Forfeited money never leaves the plan
[left 68]
stack max=30000 One account: $30,000
- @a gray 20000 $20,000 ;; Vested, and paid out
- @b green 10000 $10,000 ;; Not vested, and stays
table Koala's share for the year | Amount
- @f1 What the plan's formula says | $310,000
- @f2 Paid with forfeited money | (10,000)
- (total) @f3 What Koala puts in | $300,000
[right]
image cash 1:1 w=380
```

Why $300,000? The plan's formula said $310,000. Here's what happened to the rest. Somebody left Koala with $30,000 in their account. [a] $20,000 of that was vested, so it was theirs, and the plan paid it out. [b] The other $10,000 had come from Koala, and it wasn't vested yet. So they gave it up. But look at where it went. Nowhere. It's still in the plan. So giving it up isn't an addition, and it isn't a deduction. [f1] Koala's plan uses that money to cover part of Koala's share, [f2] [f3] so Koala puts in $10,000 less. And you report only what Koala puts in. If you reported $310,000, you'd be counting that $10,000 twice.

## What the investments did (earn)

```screen
# Sold or not, the gain is one line
[left 68]
stack max=400000 Net appreciation: $400,000
- @s gray 90000 $90,000 ;; Sold
- @h gray 310000 $310,000 ;; Still held
table Year 2 additions | Amount
- @d Interest and dividends | $120,000
- (hl@g+0.6) @g Net appreciation in fair value | $400,000
[right]
image city-bond 1:1 w=380
```

Next, the investments. [d] They paid $120,000 of interest and dividends. They also went up. [s] Some were sold, for a gain of $90,000. [h] The ones that the plan still has went up by $310,000. On a company's income statement, you might've had to split those up. Here, you don't. [g] They go together, on one line, called net appreciation in fair value. The people in this plan want to know how their money did, and it did the same whether somebody sold or not.

## Your turn: four things about loans (loans)

```screen
# Which of these changes the plan's net assets?
[left 62]
table Loans in Year 2 | Amount
- @q1 New loans | $100,000
- @q2 Principal paid back | 60,000
- @q3 Interest paid | 5,000
- @q4 A loan in default | 10,000
[right]
countdown
image loan 1:1 w=290
--- @done
# Only the interest and the default do
svg h=520
<text data-at="done" x="0" y="50" class="ax">Inside the plan</text><text data-at="done" x="1240" y="50" class="ax">Outside</text>
<path data-at="done" d="M1140 20V500" class="gr" />
<text data-at="done" x="0" y="285" font-weight="500">Investments</text><text data-at="done" x="760" y="285" font-weight="500">Loans</text>
<road y="215" from="290" to="710" data-at="a1" /><text data-at="a1" x="500" y="170" text-anchor="middle">$100,000 lent</text>
<road y="335" from="710" to="290" data-at="a2" /><text data-at="a2" x="500" y="405" text-anchor="middle">$60,000 repaid</text>
<road y="335" from="1310" to="1172" class="green" data-at="a3" /><road y="335" from="1108" to="970" class="green" data-at="a3+0.4" /><text data-at="a3" x="1340" y="348">$5,000 of interest</text>
<road y="215" from="970" to="1108" class="green" data-at="a4" /><road y="215" from="1172" to="1310" class="green" data-at="a4+0.4" /><text data-at="a4" x="1340" y="228">$10,000 default</text>
```

Now the loans, and this part's yours. During the year, [q1] people borrowed $100,000 from their accounts. [q2] They paid back $60,000 of principal, [q3] and $5,000 of interest. [q4] And one loan of $10,000 went into default. Which of those change the plan's net assets? [stop] Stop the video here, and work it out. [pause 8] [done] [a1] When somebody borrows, the plan has fewer investments, and a bigger note receivable. It's the same total. [a2] When they pay back principal, it goes the other way. Same total. [a3] The interest is new money, so it's an addition, on a line of its own. [a4] And the default? Before, somebody owed the plan $10,000. Now nobody does. The plan treats it as if it had paid that person a benefit. So it's a deduction.

## Money that is gone (out)

```screen
# The default goes in with the benefits
[left 68]
table Year 2 deductions | Amount
- @b1 Paid to people who left or retired | $480,000
- (hl@b2+0.6) @b2 The loan in default | 10,000
- (total) @b3 Benefits paid | $490,000
- @e Administrative expenses | 30,000
- (total) @t All deductions | $520,000
[right]
image bond 1:1 w=380
```

That gives us the other half. [b1] The plan paid $480,000 to people who left or retired. [b2] Add the $10,000 loan, [b3] and benefits paid are $490,000. [e] It cost $30,000 to run the plan. The recordkeeper, the trustee, and the audit all have to be paid. [t] So $520,000 is gone for good.

## The whole statement (whole)

```screen
# First, everything that was new
statement Koala Inc. 401(k) Plan ;; Changes in net assets available for benefits | Year 2
- @w1 Interest and dividends | $120,000
- @w1 Net appreciation in fair value | 400,000
- @w2 Interest on notes from participants | 5,000
- @w3 Employer contributions | 300,000
- @w3 Participant contributions | 600,000
- @w3 Rollovers | 50,000
- (total) @w4 Total additions | $1,475,000
--- @w5
# The plan grew by $955,000
statement Koala Inc. 401(k) Plan ;; Changes in net assets available for benefits | Year 2
- Total additions | $1,475,000
- @w5 Benefits paid | (490,000)
- @w5 Administrative expenses | (30,000)
- (total) @w6 Net increase | 955,000
- @w7 Beginning of year | 5,000,000
- (double) @w8 End of year | $5,955,000
```

Let's put it all together. [w1] What the investments earned goes first. [w2] The interest on the loans has its own line, because the loans aren't investments. [w3] Then there's what Koala put in, what the employees put in, and the rollovers. [w4] That's $1,475,000 of additions. [w5] Take off the benefits and the expenses, [w6] and the plan grew by $955,000. [w7] It started with $5,000,000, [w8] so it ends with $5,955,000.

## Does it tie? (tie)

```screen
# The two statements have to agree
[left 68]
stack max=5955000 December 31, Year 2: $5,955,000
- @i gray 5700000 $5,700,000 ;; Investments
- @n green 255000 $255,000 ;; Receivables
table The receivables | Amount
- @l Loans: 200,000 + 100,000 - 60,000 - 10,000 | $230,000
- @k Owed by Koala | 25,000
[right]
image pension-nest-egg 1:1 w=380
```

Then check it against the other statement, the one with the net assets. [n] There are two receivables. [l] The loans started at $200,000. Add the new ones, and take off what was repaid, and the default. That's $230,000. If people still owed any interest, it'd go in here, too. [k] And there's the $25,000 that Koala hasn't sent yet. [i] The investments are $5,700,000. Together, that's $5,955,000. It ties.

## What are the investments worth? (value)

```screen
# Almost everything is at fair value
flow
- @f1 Is it a loan to a participant? | Yes > Unpaid balance, with interest | No
- @f2 Is it a fully benefit-responsive contract? | Yes > Contract value | No
- @f3 (end) Fair value
small @s Even if it has no quoted price
```

One last thing. What does the plan use for the value of what it holds? [f1] A loan is at the unpaid balance, with any interest that's owed. [f2] Then there's a special kind of contract. An insurance company, say, promises that people can take their money out at a set amount, whatever the market does. It's called fully benefit-responsive. The plan shows it at that set amount, its contract value, because that's what people would really get. [f3] Everything else is at fair value. [s] And that's true even for things with no quoted price. It's just harder to work out.

## New, gone, or only moved? (recap)

```screen
# Is it new, gone, or only moved?
recap
- @k1 Contributions and rollovers | @k1b New
- @k2 Earnings, sold or not | @k2b New
- @k3 Benefits, expenses, and defaults | @k3b Gone
- @k4 Loans made and repaid | @k4b Only moved
- @k5 Forfeited money | @k5b Still there
```

So for each thing that happens, ask whether the money's new, gone, or only moved. [k1] Contributions and rollovers [k1b] are new, even if a receivable is all you have so far. [k2] What the investments earn [k2b] is new, whether they were sold or not. [k3] Benefits, expenses, and loans in default [k3b] are gone. [k4] Loans that people take out and pay back [k4b] have only moved. [k5] And forfeited money [k5b] never left.

## One from the book (question)

Here's one from the book. Grizzly's 401(k) has four investments. Three of them are at fair value, even if it takes some work to find it. You want the other one. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# Which one isn't at fair value?
[left 42]
table What it uses
- @t1 Trust | Fair value
- @t2 Real estate | Fair value
- @t3 Stock | Fair value
- (hl@t4+0.8) @t4 Contract | Contract value
[right]
answers
- @x1 Units of a collective trust ... ;; A practical way to get fair value
- @ok A fully benefit-responsive investment contract
- @x2 An interest in a real estate ... ;; Level 3 is still fair value
- @x3 Shares of Grizzly Inc. ... ;; The easiest fair value there is
```

[t1] [x1] The trust uses net asset value, and that sounds like something else. But it's a practical way of measuring fair value, so it counts. [t2] [x2] The real estate has no market price to look up. Somebody has to estimate it. That makes it Level 3, and Level 3 is still fair value. [t3] [x3] The stock has a price on an exchange, so that's easy. [t4] That leaves the contract. [ok] People can take out a set amount, so the plan reports that amount, its contract value.

## Where to go next (outro)

So if somebody at Koala borrows from their 401(k), the plan is fine. If they never pay it back, that's when it shrinks. [links] The full chapter is free on cpabear.com, along with practice questions, and a simulation about a plan like this one. [next] In the next video, we'll leave companies behind, and find out what each service of a city really costs its taxpayers. [date] See you there.
