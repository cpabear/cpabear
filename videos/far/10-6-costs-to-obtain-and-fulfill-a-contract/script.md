---
number: 10.6
title: Costs to obtain and fulfill a contract
subtitle: Asset or expense, and for how many years?
bear: piggy
links: Revenue Recognition: the chapter, practice questions, and simulations
---

## A big check before the work begins (hook)

```screen
# $108,000 spent, before the first day of work
stack max=108 Where it went
- @k1 gray 36 $36,000 ;; Commission
- @k2 gray 60 $60,000 ;; Setup
- @k3 gray 12 $12,000 ;; The bid
stack @k4 max=108 Where it lands at the end of Year 1
- @k4 green 28 $28,000 ;; Expense
- @k5 gray 80 $80,000 ;; Still an asset
```

Bear Co. runs payroll for other companies, and it just signed a big customer for three years. To get there, it spent $108,000, before the first day of work. [k1] $36,000 was the salesperson's commission. [k2] $60,000 was for setting up the customer's account. [k3] And $12,000 went into making the bid. So how much of that is an expense in Year 1? [k4] Only $28,000. [k5] The other $80,000 is still on the balance sheet at the end of the year. [title] In this video, you'll learn which costs of a contract become an asset, how long they stay there, and what makes them leave early.

## What if Bear had lost? (obtain)

```screen
# Ask what Bear would have paid if it had lost
table Cost of winning the contract | If Bear had lost? | So it is
- @a1 Commission, $36,000 | @a2 Not paid | @a3! ==**An asset**==
- @b1 Lawyers who wrote the bid, $8,000 | @b2 Paid anyway | @b3! **An expense**
- @c1 Flights to present it, $4,000 | @c2 Paid anyway | @c3! **An expense**
note @inc Incremental costs of obtaining a contract ;; @rec Capitalize them only if you expect to get the money back.
```

Start with what it cost to win the contract. There's one question to ask, and it's a little strange. What if Bear had lost? [a1] Take the commission. [a2] If the customer had said no, the salesperson would have been paid nothing. Bear paid that $36,000 only because it won, [a3] so it's an asset. [b1] Now the lawyers. They charged $8,000 to write the bid. [b2] Bear owes them that, win or lose, [b3] so it's an expense. [c1] The $4,000 of flights to present the bid [c2] are the same story. The airline gets paid either way. [c3] That's an expense, too. [inc] Costs that you pay only because you won are called incremental costs of obtaining a contract. [rec] And there's one condition. You have to expect to recover them, which means the contract should bring in enough to cover them.

## Getting ready to do the work (fulfill)

```screen
# The cost of getting ready has a harder test
flow
- Does another standard cover it, // such as inventory or equipment? | @f1 Yes > Follow that one ;; @f1b $40,000 of new servers
- @f2 Does it pass all three tests? | @f2y Yes > ==@f3 An asset== ;; $60,000 of setup
- @f2n (end) An expense
--- @tests
# Three tests, and the setup passes them all
table The cost has to | Moving the customer's records
- @t1 Relate directly to the contract | It is this customer's data
- @t2 Create something for later work | Bear will use the records for years
- @t3 Be recoverable | The contract will more than cover it
text @all Miss even one, and it is **an expense**
```

Winning is one thing. Getting ready to do the work is another, and those are costs to fulfill a contract. [f1] First, check if another standard already covers the cost. [f1b] Say that Bear also bought $40,000 of new servers. Those are equipment, so they follow the rules for equipment, and they aren't a contract cost at all. That's why I left them out. [f2] If nothing else covers it, there are three tests. [f2y] A cost that passes all three is an asset. [f2n] Otherwise, it's an expense. [f3] Bear's setup cost is $60,000, and it passes. Let's see why. [tests] Bear had to move years of the customer's records into its own system. [t1] First, does the cost relate directly to this contract? Yes, it's this customer's data. [t2] Second, does it create something that Bear will use for work it still has to do? Yes, it'll run payroll from those records for years. [t3] Third, does Bear expect to recover it? Yes. [all] If it failed even one, the whole cost would be an expense.

## For how many years? (years)

```screen
# The asset lasts as long as the customer should
timeline 0..6 pad=130
- @y0 0 Signed
- @y3 3 Contract ends
- @y6 6 Renewal ends
- @y0+0.5 span gray 0..3 First contract
- @ren span green 3..6 Expected renewal, no commission
table | Cost | Years | Each year
- @m1 Commission | $36,000 | 6 | $6,000
- @m2 Setup | 60,000 | 6 | 10,000
- (total) @m3 Contract costs | $96,000 | | $16,000
--- @book
# The commission turns into expense a little at a time
journal Day one
- @j1 Dr. Contract acquisition costs | 36,000
- @j2 Cr. Cash | 36,000
journal End of each year
- @j3 Dr. Commission expense | 6,000
- @j4 Cr. Contract acquisition costs | 6,000
--- @e0
# Both assets wear away over six years
chart h=600 x=0..6 y=0..120000:40000 $ xt="0 Signed, 1 Year 1, 2 Year 2, 3 Year 3, 4 Year 4, 5 Year 5, 6 Year 6" right=60
- @e2 area gray 0,0 0,96000 6,0
- @e0 line dark 0,96000 6,0 dur=2.4 at=0.12,104000 ;; $96,000
- @e1 dot green 1,80000 at=1.12,88000 ;; $80,000 left after Year 1
- @e2 dot dark 6,0 at=4.35,50000 ;; $16,000 less each year
```

So Bear has two assets, $96,000 in all. Now they have to turn into expense, in step with the service. The question is, over how long? [y0] The contract runs [y3] for three years. But Bear expects the customer to renew [y6] for three more, [ren] and it doesn't pay a commission on renewals. So that one commission is really buying six years of business. That's how long the asset lasts. Stopping at three years is the mistake that the exam wants you to make. [m1] $36,000 over six years is $6,000 a year. [m2] The records will still be there after the renewal, too, so the setup is $10,000 a year. [m3] Together, that's $16,000. [book] Here's what it looks like for the commission. [j1] On day one, debit contract acquisition costs, [j2] and credit cash. [j3] Then every year, debit commission expense, [j4] and credit the asset. [e0] Between them, the two assets start at $96,000. [e1] After one year, they're down to $80,000, which is the number from the beginning. [e2] Then it's $16,000 less each year, until there's nothing left.

## The shortcut (shortcut)

```screen
# One year or less? You may skip the asset
buckets
- @s1 A 12-month contract, with no renewal expected ;; $900 commission
  - @s1a **Expense it on day one, if you like**
- @s2 A 12-month contract, with four renewals expected ;; $900 commission, and none on renewals
  - @s2a **It has to be an asset** ;; It lasts five years, not one
```

There's a shortcut, too. If the asset would last one year or less, you're allowed to expense the cost of winning the contract right away. It's a practical expedient, and it saves a lot of work for small, short contracts. [s1] So a {$900|nine hundred dollar} commission on a 12-month contract, with no renewal expected, [s1a] can go straight to expense. But be careful with what you measure. [s2] Take the same contract, where the customer should renew four times, with no commission on the renewals. The contract is still 12 months, but the asset would last for five years, [s2a] so you can't use the shortcut. It's the life of the asset that counts, not the length of the contract.

## When the asset is too big (impair)

```screen
# What if the customer is worth less than that?
[left 50]
table End of Year 2 |
- @i1 Still to collect | $200,000
- @i2 Work still to do | (160,000)
- (total) @i3 Most it can be | $40,000
[right]
stack max=64 On the books, after two years
- @i0 gray 64 $64,000
stack @i4 max=64 How much of it Bear can recover
- @i4 gray 40 $40,000 ;; Stays
- @i5 green 24 $24,000 ;; Impairment
[full]
note @i6 It never comes back ;; U.S. GAAP does not let you reverse this loss.
```

One last thing can happen. After two years, [i0] Bear still has $64,000 on the books for this customer. Then the customer sells half of its business, and it needs a much smaller service. Can the asset stay at $64,000? [i1] Bear now expects to collect $200,000 more from this customer. [i2] It'll cost $160,000 to do the rest of the work. [i3] That leaves $40,000, and that's the most the asset can be. [i4] So $40,000 stays, [i5] and the other $24,000 is an impairment loss. [i6] If the customer bounces back next year, the loss stays. Under U.S. GAAP, you never reverse an impairment of contract costs.

## The whole thing on one screen (recap)

```screen
# Asset or expense, and for how long
recap
- @r1 You paid it only because you won | @r1b Asset
- @r2 You would have paid it anyway | @r2b Expense
- @r3 Getting ready for the work | @r3b Asset, if it passes three tests
- @r4 How long it lasts | @r4b The contract, plus renewals it covers
- @r5 More than you can recover | @r5b Impairment, for good
```

Here it is on one screen. [r1] If you paid it only because you won, [r1b] it's an asset. [r2] If you would've paid it anyway, [r2b] it's an expense. [r3] The cost of getting ready [r3b] is an asset only if it passes all three tests. [r4] The asset lasts [r4b] for the contract, plus any renewals that the cost also covers. [r5] And if it's more than you can recover, [r5b] write it down, for good.

## Your turn (question)

Now you try one from the book. Panda Industries won a two-year contract, and it had three kinds of cost along the way. The question asks for the asset at the end of Year 1, not the expense. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# Panda: $18,000
[left 55]
table
- @a1 (quiet) Legal fees and travel ;; Spent either way | Expense
- @a2 Commission ;; Paid only because it won | $24,000
- @a3 Year 1 ;; @a3b $24,000 ÷ 4 years | (6,000)
- (double) @ok Asset at the end of Year 1 | $18,000
[right]
answers
- @w1 $0 ;; Uses the one-year shortcut
- @w2 $6,000 ;; The expense, not the asset
- @w3 $12,000 ;; Leaves out the renewal
- @ok $18,000
```

[a1] Panda would have paid for the lawyers and the travel even if it had lost, so those are expenses. [a2] The {$24,000|twenty-four thousand dollar} commission was paid only because it won, so it's an asset. [a3] The contract is for two years, but Panda expects two more, and it pays nothing on the renewal. [a3b] So the asset lasts four years, at $6,000 a year. [ok] After one year, $18,000 is left. Now the wrong answers. [w1] $0 expenses the commission right away, but you can do that only when the asset would last a year or less. [w2] $6,000 is the expense for the year, and the question asked for the asset. [w3] And $12,000 spreads the commission over the first two years, and forgets about the renewal.

## Where to go next (outro)

That's contract costs. [links] The full chapter is free on cpabear.com, along with practice questions and simulations. [next] In the next video, we'll look at goods that sit in one place and belong to someone else, and work out who gets to record the sale. [date] See you there.
