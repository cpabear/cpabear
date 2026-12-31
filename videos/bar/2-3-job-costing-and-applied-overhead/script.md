---
number: 2.3
title: Job costing: an overhead rate // set before the year begins
subtitle: What a boat costs when the bills aren't in yet
bear: fishing
question: MCQ-BAR-00102
---

## A price by Friday (hook)

```screen
# What did this boat cost?
[left 46]
image boat 1:1 w=440
[right]
doc Job 12 ;; One rowboat, finished March 6
- @m Direct materials | $1,500
- @l Direct labor | 1,000
- (hl@o) @o Overhead | ?
```

It's March, and Cub Co. has just finished a boat. The customer wants a price by Friday. [m] Cub knows what the wood cost, because it's on the invoices. [l] It knows what the labor cost, because the builder wrote down the hours. [o] But what about the rent, and the heat, and the varnish? The boat used some of all that, too. And nobody knows what those will come to until December. So what did this boat cost? [title] In this video, we'll put a cost on it in March, and then we'll see what happens in December, when the real bills are in.

## Traced or applied (flow)

```screen
# Two costs follow the boat, and one cannot
[left 68]
table A cost of making it | How it gets to the job
- @a Direct materials | @a2 Traced, from requisitions
- @b Direct labor | @b2 Traced, from time tickets
- @c Overhead | @c2 ==@c3 Applied==, at a rate
note @n This mix is called normal costing ;; Actual materials and labor, but applied overhead
[right]
image factory 1:1 w=380
```

Cub builds every boat to order, so it uses job order costing. Each boat is a job, and each job has its own cost sheet. [a] The materials are easy. Somebody signs them out of the storeroom [a2] with a requisition that has the job number on it. [b] Labor is easy, too. [b2] The time tickets say who worked on which boat. We can trace both of those. [c] But overhead is every other cost of running the workshop. The rent, the heat, the supervisor, the glue. You can't walk up to a boat and point at its share of the rent. [c2] So we don't trace it. [c3] We apply it, at a rate. [n] Actual materials, actual labor, and applied overhead. That's called normal costing.

## Why not wait for the real bills? (why)

```screen
# With each month's real bills, twin boats differ
[left 68]
columns h=470 $
- @j gray January's boat: $35 an hour × 40 | 1400
- @u gray June's boat: $15 an hour × 40 | 600
note @w Same boat, same 40 hours ;; Only the month changed
[right]
image factory-machine 1:1 w=380
```

Why not use the real overhead? Well, you'd have to wait for it. Cub could do it month by month, but look at what that does. [j] In January, the heat is on all day, and there aren't many orders. The overhead comes to $35 for every hour of work, so a boat that takes 40 hours gets $1,400. [u] In June, there's no heating bill, and the workshop is full. Now it's $15 an hour, and the boat gets $600. [w] But it's the same boat. The only difference is the month. You can't set prices like that. So Cub uses one rate for the whole year, and it sets that rate before the year begins.

## The rate (rate)

```screen
# Estimate over estimate, on January 1
eq @e1 $120,000 of overhead | @e2 ÷ 6,000 hours | @e3 **= $20 an hour**
[left 50]
note @base The base should drive the cost ;; Labor hours here, machine hours in an automated plant
[right]
note @pct A base can be in dollars ;; $120,000 ÷ $150,000 of labor = 80% of labor cost
image workshop 1:1 w=310
```

On January 1, Cub makes two guesses. [e1] It'll spend about $120,000 on overhead this year, [e2] and its builders will work about 6,000 hours. [e3] So the rate is $20 an hour. It's called the predetermined overhead rate, and both of the numbers in it are estimates. Why hours? [base] Because in this workshop, it's people working that uses up the overhead. In a plant full of robots, you'd use machine hours. [pct] And some companies use the cost of the labor in place of the hours. Then the rate is a percentage. Whatever you pick, stay with it. A rate per labor hour goes with labor hours, and nothing else.

## Now price the boat (sheet)

```screen
# Now the cost sheet can be finished in March
[left 56]
doc Job 12 ;; One rowboat, finished March 6
- @m Direct materials | $1,500
- @l Direct labor, 40 hours × $25 | 1,000
- (hl@o) @o Overhead, 40 hours × $20 | 800
- (total) @t Job cost | $3,300
[right]
note @act Actual hours ;; Not the hours it planned
note @est Not what the boat really used ;; Nobody can know that
image conveyor 1:1 w=310
```

Back to the boat. [m] $1,500 of materials, [l] and 40 hours of labor, at $25. [o] For the overhead, take the same 40 hours and multiply by the rate. That's $800. [t] So this boat cost $3,300, and Cub knows it on March 6. [act] Notice which hours we used. The rate was built on estimates, but you apply it to the actual hours on the job. [est] And be honest about what the $800 is. It isn't what this boat really used. It's a fair share, and it's one that we could work out in time.

## December (ledger)

```screen
# Two sides of overhead that rarely agree
[left 68]
tacct Manufacturing overhead
- @g left Glue, varnish | 9,000
- @s left Supervisor | 40,000
- @r left Rent, heat | 80,000
- @ap right Applied | 124,000
- @bal left (total) Left over | 5,000
[right]
note @ap2 6,200 hours × $20 ;; $124,000 applied
note @un A debit is left ;; Underapplied
note @ov A credit would be ;; Overapplied
image old-bike-factory 1:1 w=310
```

Now it's December, and we can see how good the guesses were. Overhead has an account of its own. What Cub really spent goes on the left. [g] $9,000 for glue and varnish, [s] $40,000 for the supervisor and the helpers, who don't work on any one boat, [r] and $80,000 for the building, the heat, and the machines. [ap] On the right is what it applied to the jobs. The builders worked 6,200 hours in the end, [ap2] so that's $124,000. Cub spent $129,000, and it charged its boats with only $124,000. [bal] So $5,000 is left on the left side. [un] That's called underapplied. The boats didn't get enough overhead, so they look cheaper than they were. [ov] If the balance was on the right, it would be overapplied, and the boats would look too expensive.

## Why $5,000? (cause)

```screen
# Two guesses were wrong, and they pulled apart
[left 66]
stack max=130 Applied: more hours than planned
- @h1 gray 120 $120,000 ;; 6,000 hours × $20
- @h2 green 4 $4,000 ;; 200 more
stack max=130 Actual: more spending than planned
- @a1 gray 120 $120,000 ;; The estimate
- @a2 dark 9 $9,000 ;; Over it
text @d $9,000 - $4,000 = **$5,000 underapplied**
[right]
image warehouse 1:1 w=380
```

Where did that $5,000 come from? Both of the guesses were off. [h1] Cub planned on 6,000 hours, [h2] and it worked 200 more. Every extra hour applied another $20, so the boats got $4,000 more than planned. By itself, that would leave overhead overapplied. [a1] But Cub also planned to spend $120,000, [a2] and it spent $9,000 more. By itself, that would leave it underapplied. [d] Put them together, and it's $5,000 short. This is the part that the exam likes. Extra hours push you toward overapplied. Extra spending pushes you toward underapplied. And always compare actual with applied, never with the estimate. If you'd said $9,000 here, you compared with the estimate.

## Closing it (close)

```screen
# Small balance: straight to cost of goods sold
[left 66]
journal December 31, Year 1
- @c1 Dr Cost of goods sold | 5,000
- @c2 Cr Manufacturing overhead | 5,000
[right]
image mixers 1:1 w=380
--- @big
# Big balance: wherever the overhead went
[left 66]
journal December 31, Year 1
- @p1 Dr Work in process, 10% | 500
- @p2 Dr Finished goods, 20% | 1,000
- @p3 Dr Cost of goods sold, 70% | 3,500
- @p4 Cr Manufacturing overhead | 5,000
note @s Why 10, 20, and 70? ;; That is where the $124,000 of applied overhead sits
[right]
image tagged-bikes 1:1 w=380
```

The account has to end the year at zero. If the balance is immaterial, and it usually is, [c1] you add it to cost of goods sold, because most of those boats have been sold already. [c2] The credit clears out the overhead account. So underapplied overhead raises cost of goods sold, and it lowers income. Overapplied does the opposite. [big] If the balance is material, that isn't fair enough. Some of those boats are still in the workshop, and they were undercosted, too. So you share it out. [s] Look at where the applied overhead is sitting. For Cub, it's 10% in work in process, 20% in finished goods, and 70% in cost of goods sold. [p1] So $500 goes to the first, [p2] $1,000 to the second, [p3] and $3,500 to the third. [p4] And the account is back at zero.

## The whole year (recap)

```screen
# What is estimated, and what is actual?
recap
- @r1 The rate | @r1b Estimated cost ÷ estimated base
- @r2 Applied | @r2b The rate × actual hours
- @r3 Actual above applied | @r3b Underapplied: raises cost
- @r4 Applied above actual | @r4b Overapplied: lowers cost
```

Most mistakes here come from mixing up what's estimated and what's actual. [r1] The rate [r1b] is estimate over estimate. [r2] What you apply [r2b] is that rate, times the actual hours. [r3] If you spent more than you applied, [r3b] it's underapplied, and cost of goods sold goes up. [r4] If you applied more than you spent, [r4b] it's overapplied, and it goes down.

## One from the book (question)

Here's one from the book, and there isn't a number in it. Panda Industries set its rate at the start of the year. Which one thing, all by itself, would leave its overhead overapplied? Think about what each choice does to the applied side, and to the actual side. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# Which side does each one move?
[left 40]
table tight  | Applied | Actual
- @a More hours | Up | Same
- @b More spending | Same | Up
- @c Fewer hours | Down | Same
- @d Both as planned | Same | Same
[right]
answers
- @ok Actual hours above the estimate...
- @x1 Actual overhead above the estimate... ;; Underapplied
- @x2 Actual hours below the estimate... ;; Underapplied
- @x3 Actual overhead and actual hours both equal... ;; Nothing left over
```

Overapplied means that the applied side is bigger. So what makes it grow? Hours do. [a] If Panda works more hours than it planned, every one of them applies more overhead. [ok] And the spending stayed where it was, so applied is above actual. That's the one. [b] More spending raises the other side, [x1] so it leaves overhead underapplied. [c] With fewer hours, Panda applies less, [x2] and that's underapplied, too. [d] And if both guesses are perfect, [x3] there's nothing left over at all. That almost never happens.

## Where to go next (outro)

So a cost that you know in March beats a perfect one in December, as long as you clean up the difference. [links] The full chapter is free on cpabear.com, along with practice questions and a simulation. [next] In the next video, there's no single boat to follow. It's paint, by the gallon, and some of it is only half finished. [date] See you there.
