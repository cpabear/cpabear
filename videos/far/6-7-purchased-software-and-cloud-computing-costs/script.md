---
number: 6.7
title: Purchased software // and cloud computing costs
subtitle: Buy it or rent it, and what goes on the books
bear: rocket
question: MCQ-FAR-00310
links: Intangible Assets: the chapter, practice questions, and a simulation
---

## Buy or rent? (hook)

```screen
# Two ways to get the same software
stack max=60000 Vendor A sells it: $60,000, once
- @buy green 60000
stack max=60000 Vendor B rents it: $20,000 a year
- @r1 gray 20000 Year 1
- @r1 gray 20000 Year 2
- @r1 gray 20000 Year 3
text @asset Only one of them puts software on the books.
text @setup But both need $30,000 of setup, and it is an asset either way.
```

Black Bear Sports needs a new ordering system, and it's found two vendors. [buy] The first one sells the software for $60,000. [r1] The second one rents it, over the internet, for $20,000 a year, for three years. It's the same money, and the same screens for the people who use it. [asset] But if Black Bear buys it, it has an asset called software. If it rents, it doesn't. Now here's the strange part. Either way, it has to pay a consultant $30,000 to set the system up. [setup] And that $30,000 is an asset both times, even when there's no software on the books. [title] In this video, you'll see why. We'll follow one project from start to finish, and you'll learn which costs are assets, and how long they last.

## Is it really yours? (own)

```screen
# Is it software, or a service?
flow
- @q1 Can Black Bear take the software? ;; At any time, without a big penalty | @n1 No > A service contract
- @q2 Could it run on other computers? ;; Its own, or another company's | @n2 No > A service contract
- @yes (end) A software license, just like buying it
```

First, did Black Bear really get software, or is it a service? When software runs in the cloud, there are two questions. [q1] Does the contract let Black Bear take the software, at any time, without a big penalty? [q2] And if it took it, could it really run it, on its own computers, or on another company's? [n1] If the answer to either one is no, it's a service contract. [n2] It's like streaming a movie. You can watch it all you want, but it isn't yours, and when you stop paying, it's gone. [yes] If both answers are yes, Black Bear has a license, and you treat it just like software that it bought. Vendor B's contract doesn't let it take anything, so that one is a service.

## The project (stages)

```screen
# Only the middle of the project is an asset
timeline 0..12 pad=40
- @s1 span gray 0..3 Choose
- @s2 span green 3..9 Build
- @s3 span gray 9..12 Use
- @s2 3 Vendor chosen
- @ready 9 Ready to use
table
- @s1 Compare the vendors | $5,000 | @s1b Expense
- @s2 Configure, connect, and test it | $30,000 | @s2b **Asset**
- @s3 Train the staff | $4,000 | @s3b Expense
text @new This is the rule on the exam through December 31, 2027.
```

Now the project itself. It has three stages, and they work the same way for both vendors. [s1] First, Black Bear shops around. It pays $5,000 to compare vendors. [s1b] That's an expense, because it doesn't have a system yet. It's only deciding. [s2] Then it picks one, and the consultant configures the system, connects it, and tests it. That's $30,000, [s2b] and it's an asset. Why? This work turns a box of software into something that Black Bear can use for years. [ready] Then it's ready. [s3] After that, Black Bear spends $4,000 to train the staff. Training gets the people ready, not the software, [s3b] so it's an expense. Moving over the old data is an expense too, because it gets the records ready. [new] A new standard will drop these stages, but the exam doesn't test it until 2028.

## If Black Bear buys (buy)

```screen
# Buying: the setup is part of the software
stack Software: $90,000
- @lic green 60000 $60,000 ;; The license
- @set dark 30000 $30,000 ;; Setup
journal The whole project
- @j1 Dr Software | 90,000
- @j2 Dr Evaluation and training expense | 9,000
- @j3 Cr Cash | 99,000
--- @clock
# The clock starts when it is ready to use
timeline 0..68 pad=60
- @clock 0 Paid for
- @t1 8 Ready
- @t2 68 End
- @t2 span green 8..68 Useful life: five years
eq @e1 $90,000 | @e1 ÷ 5 years | @e2 **= $18,000 a year**
text @imp If something goes wrong, test it for impairment, like a machine.
```

Say that Black Bear buys it, and runs it on its own computers. [lic] The license is $60,000, [set] and the setup gets it ready to use, so it's part of the software too. That makes $90,000. [j1] Debit software. [j2] The $5,000 of shopping and the $4,000 of training are expenses. [j3] Credit cash for all of it. [clock] It's an intangible asset, and it won't last forever, so you amortize it. But not from the day it's paid for. [t1] You start when it's ready to use, [t2] and you spread it over its useful life. For Black Bear, that's five years. [e1] $90,000 over five years [e2] is $18,000 a year. [imp] And if something goes wrong, you test it for impairment, the same way as a machine.

## If it comes as a package (package)

```screen
# A package price has to be split
stack @sep max=75000 Sold separately: $75,000
- @p1 green 50000 $50,000 ;; License
- @p2 gray 15000 $15,000 ;; Maintenance
- @p3 dark 10000 $10,000 ;; Training
eq @pc $60,000 | @pc ÷ $75,000 | @pc2 **= 80%**
stack max=75000 The package: $60,000
- @k1 green 40000 $40,000 ;; An asset: software
- @k2 gray 12000 $12,000 ;; Prepaid
- @k3 dark 8000 $8,000 ;; Expense
```

Watch out for one thing when you buy. What if that $60,000 covers the license, a year of maintenance, and training? Only the license is software, so you have to split the price. [sep] First, find what the vendor charges for each one by itself. [p1] $50,000 for the license, [p2] $15,000 for the maintenance, [p3] and $10,000 for the training. That's $75,000. [pc] Black Bear pays only $60,000, [pc2] which is 80%, so each piece gets 80% of its own price. [k1] The license gets $40,000, and that's the asset. [k2] Maintenance gets $12,000. It's prepaid, and it becomes an expense over the year. [k3] And training gets $8,000, which is an expense when it happens.

## If Black Bear rents (rent)

```screen
# Renting: the setup is a prepaid cost
journal The fees, each year
- @f1 Dr Hosting service expense | 20,000
- @f2 Cr Cash | 20,000
journal @su The setup
- @j1 Dr Prepaid hosting implementation costs | 30,000
- @j2 Cr Cash | 30,000
```

Now go back, and say that it rents instead. The fees are easy. It's a service, [f1] so they're an expense [f2] as Black Bear uses it. [su] The setup is what surprises people. It's still an asset, because that work helps for as long as the contract lasts. But there's no software to add it to, so it isn't an intangible asset. [j1] It's a prepaid. Black Bear is paying ahead for the service, so this goes on the same line as prepaid hosting fees. [j2] And the credit is to cash.

## How long does it last? (term)

```screen
# Spread the setup over the contract, not the software
timeline 0..48 pad=60 w=300
- @t0 0 January 1 ;; Starts
- @t1 8 September 1 ;; Ready
- @t2 36 Year 3 ;; Contract ends
- @t3 48 Year 4 ;; Renewal ends
- @t4 span green 8..48 40 months
eq @e1 $30,000 | @e1 ÷ 40 months | @e2 **= $750 a month**
journal Year 1, four months
- @j1 Dr Hosting service expense | 3,000
- @j2 Cr Prepaid hosting implementation costs | 3,000
```

So how long do you spread that $30,000? Not over the life of the software, because it isn't Black Bear's software. Use the contract. [t0] It starts on January 1 of Year 1, [t2] and it runs for three years. But don't divide by 36 months yet, because the exam changes two things. [t1] First, the start. The system wasn't ready until September 1, so you don't spread anything before that. [t3] Second, the end. Black Bear can renew for one more year. It just spent $30,000 on the setup, so it's reasonably certain that it will. Then you count that year too. [t4] From September of Year 1 to the end of Year 4 is 40 months. [e1] $30,000 over 40 months [e2] is $750 a month. In Year 1, that's four months, or $3,000. [j1] And look at the debit. It goes to hosting expense, the same line as the fees, not to amortization expense. [j2] The credit takes down the prepaid.

## Side by side (recap)

```screen
# The same project, both ways
table | Buy it | Rent it
- @a The $60,000 | Software | Expense, year by year
- @b The $30,000 setup | Part of the software | Prepaid
- @c Spread the setup over | Its useful life | The contract, with // likely renewals
- @d The yearly cost | Amortization | Hosting expense
- @e Cash flow | Investing, for the license | @e2 Operating, for all of it
```

Here's the same project, both ways. [a] Buy it, and the $60,000 is software. Rent it, and it's an expense, year by year. [b] The setup is an asset both times. It's part of the software, or it's a prepaid cost. [c] You spread it over the useful life if you own it, and over the contract if you don't. [d] The yearly cost goes to amortization, or to hosting expense. [e] And there's one more difference, on the statement of cash flows. Paying for a license is investing, like buying a machine. [e2] When you rent, everything is operating, even the setup that you capitalized, because it follows the fees.

## Your turn (question)

Now try one from the book. Grizzly Inc. pays by the year for software that runs on the vendor's computers. Is that a service, or did it get the software? Check what the contract says against the two questions from the start of this video. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# Grizzly gets a yes both times
flow
- @q1 Can Grizzly take the software? ;; At any time, with no big penalty | @y1 No > A service contract
- @q2 Could it run somewhere else? ;; Its own, or another company's | @y2 No > A service contract
- @yes (end) A software license
--- @ans
# Grizzly: a software license
answers
- @x1 As a service contract, with the fees expensed... ;; Only if either answer were no
- @ok As a software license... ;; Yes to both questions
- @x2 As a lease... ;; The lease rules leave out software like this
- @x3 As a service contract, with the fees capitalized... ;; Not a service, and only setup is capitalized
```

Ask the two questions. [q1] Can Grizzly take the software, at any time, without a big penalty? The contract says that it can. [q2] And could it really run the software somewhere else? Yes, on its own servers, or with another company. [y1] A no to the first one would make this a service, [y2] and so would a no to the second. [yes] But both answers are yes, so Grizzly has a software license. [ans] Now the choices. [x1] The first one is what you'd say about Vendor B, back at the start. The yearly fee makes this look like the same deal. But how you pay doesn't decide it. What you can take does. [ok] The second one is the answer. Grizzly treats the license just like software that it bought to use itself. It's an intangible asset. [x2] The lease is there to tempt you, because Grizzly pays every year to use something. But the lease rules don't cover a license like this one. [x3] And the last one is wrong twice. It isn't a service contract. And even if it were, the yearly fees would be an expense. Only the setup would be a prepaid.

## Where to go next (outro)

That's software, bought and rented, and it's the end of this unit. [links] The full chapter is free on cpabear.com, along with practice questions, and a simulation with a patent, a system that a company bought, and one that it rents. [next] In the next video, we'll cross to the other side of the balance sheet, and look at what a company owes before any bill arrives. [date] See you there.
