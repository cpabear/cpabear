---
number: 7.2
title: Section 179, // then bonus, then MACRS
subtitle: Three rules that share one cost
bear: rocket
---

## One harvester, three answers (hook)

```screen
[left 44]
image harvester 4:3 ;; A grizzly in a straw hat at the edge of a corn field, standing beside a shiny new harvester and holding a clipboard
[right]
# How much can Grizzly deduct in 2026?
table The harvester | $400,000
- @a With MACRS alone | $80,000
- @b With a choice of its own | $160,000
- @c If it says nothing | $400,000
text @q All three are allowed
```

Grizzly Inc. has a corn farm. In June 2026, it buys a new harvester for $400,000. So how much of that can it deduct in 2026? [a] It could be $80,000. [b] It could be $160,000. [c] Or it could be the whole $400,000. It's the same harvester, in the same year, [q] and the law allows every one of them. [title] In this video, you'll see which one Grizzly gets if it does nothing at all, and how three rules take turns on one cost.

## MACRS alone (macrs)

```screen
# On its own, MACRS is slow
stack max=400000 The harvester: $400,000
- @y green 80000 $80,000 ;; 2026: 20%
- @l gray 320000 $320,000 ;; Later years
list plain
- @k New farm machinery is 5-year property
- @h Bought in June, so the half-year convention
```

Start with MACRS alone, from the last video. [k] New farm machinery is 5-year property. [h] This is the only thing that Grizzly buys all year, and it came in June, so it's the half-year convention, and the first-year rate is 20%. [y] That's $80,000. [l] The other $320,000 has to wait for later years. But there are two rules that let a business deduct much more, much sooner.

## Ask for it, or just get it (two)

```screen
# One you ask for, and one you just get
table | You get it by | It applies to
- @s Section 179 | Electing it | One asset, up to its cost
- @b Bonus depreciation | Doing nothing | Everything that qualifies
- @o No bonus depreciation | Electing out | A whole class
stack @bar max=400000 If Grizzly says nothing
- @n green 400000 $400,000 of bonus depreciation
```

[s] The first one is Section 179, and you have to ask for it. You elect it, one asset at a time, and you decide how much of the cost to expense. [b] The other one is bonus depreciation. Nobody asks for that. It's automatic, and for something Grizzly buys today, it's 100% of the cost. [bar] So if Grizzly files its return and never says a word about it, [n] it deducts all $400,000. [o] And if it doesn't want that? Then it has to elect out. But it can't do that for the harvester alone. It elects out for a whole class, like all the 5-year property that it bought this year.

## What the first rule leaves (order)

```screen
# Each rule works on what is left
stack max=400000 Grizzly elects out of bonus depreciation
- @s gray 100000 $100,000 ;; Section 179
- @m gray 60000 $60,000 ;; MACRS
- @l (hatch) 240000 $240,000 ;; Later years
eq @e 20% × ==@left $300,000== | @e2 = $60,000
eq @t $100,000 + $60,000 | @t2 **= $160,000 in 2026**
```

Why would anybody turn that down? Maybe the farm won't make $400,000 this year, and Grizzly would rather keep some of the deduction for later. So it elects out of bonus depreciation, [s] and it elects Section 179 for just $100,000. Section 179 always goes first, so take that off the top. [m] Then MACRS gets its turn. And here's where people slip. The rate doesn't go on $400,000 anymore. [e] It goes on what's left, [left] $300,000. 20% of that [e2] is $60,000. [l] The rest waits. [t] Together, [t2] it's $160,000. That was the second answer.

## The day you signed (date)

```screen
# An old contract keeps the old rate
timeline 0..10 pad=60
- @c 1.6 December 2024 ;; Signs a binding contract
- @j 4.4 January 19, 2025
- @i 8.4 June 2026 ;; In service
- @old span gray 0..4.4 Old schedule
- @new span green 4.4..10 100%
table tight Old schedule: in service in | Bonus rate
- @r1 2025 | 40%
- (hl@r2) @r2 2026 | 20%
- @r3 After 2026 | 0%
```

Now let's change one fact. [new] The 100% rate is for property that you acquired after [j] January 19, 2025. So when did Grizzly acquire the harvester? [i] It got it in June 2026. [c] But suppose that it signed a written contract in December 2024, and it couldn't back out. Then that's the day it was acquired. The day you signed is what counts, not the day it showed up. [old] So this harvester is on the old schedule. [r1] That was 40% for something placed in service in 2025. [r2] It's 20% in 2026, [r3] and after that, there's nothing. In a question, look for the date of the contract. It's easy to read right past it.

## All three at once (three)

```screen
# With a 20% bonus, all three get a turn
stack max=400000 The harvester, under the old contract
- @s gray 100000 $100,000 ;; Section 179
- @b gray 60000 $60,000 ;; Bonus
- @m gray 48000 $48,000 ;; MACRS
- @l (hatch) 192000 $192,000 ;; Later years
eq @b2 Bonus: 20% × ==@b3 $300,000== | @b = $60,000
eq @m2 MACRS: 20% × ==@m3 $240,000== | @m = $48,000
eq @tot $100,000 + $60,000 + $48,000 | **= $208,000**
```

This is where all three rules get a turn. Grizzly still elects $100,000 under Section 179, and this time, it lets the bonus happen. [s] Section 179 is first. $100,000. [b2] Bonus is second, and it works on [b3] the $300,000 that's left. [b] 20% of that is $60,000. [m2] MACRS is last. Now there's only [m3] $240,000 left to work on, [m] so the 20% rate gives you $48,000. [tot] Grizzly deducts $208,000 in 2026, [l] and $192,000 waits. Both rates happen to be 20% here, but they're on two different numbers. No dollar ever gets deducted twice.

## What each one covers (covers)

```screen
# They do not cover the same things
table What Grizzly buys | Section 179 | Bonus
- @h The harvester, new or used | @h1 Yes | @h1 Yes
- @f A parking lot for its store | @f1! No | @f1! Yes
- @r A new roof on its store | @r1! Yes | @r1! No
- @q New walls inside the store | @q1! Yes | @q1! Yes
- @b The store building | @b1! No | @b1! No
```

The two fast rules don't cover the same things. [h] The harvester is equipment, [h1] so it qualifies for both. A used one would, too, if Grizzly never used it before, and didn't buy it from a related party. Grizzly has a store, too. What about [f] a parking lot for it? Bonus covers anything with a recovery period of 20 years or less. A parking lot is 15-year property, [f1] so it gets the bonus. But Section 179 doesn't take land improvements. [r] A new roof is just the opposite. It's part of a 39-year building, so there's no bonus. But Section 179 has a list of work on business buildings that it will take, [r1] and roofs are on it. So are heating and air conditioning, fire protection, alarms, and security systems. [q] New walls inside the store are qualified improvement property, [q1] and both rules take that. [b] And the store building itself [b1] gets neither one.

## Only one can make a loss (income)

```screen
# Section 179 stops at business income
stack max=400000 All $400,000 under Section 179
- @d gray 250000 $250,000 ;; Deducted
- @cf (hatch) 150000 $150,000 ;; Carried forward
- (mark) @inc 250000 Income
stack @two max=400000 All $400,000 as bonus depreciation
- @d2 gray 250000 $250,000 ;; Down to zero
- @loss green 150000 $150,000 ;; A loss
text @w For a sole proprietor, **wages count** as business income
```

Section 179 also has limits, and bonus doesn't. Say that Grizzly's business made $250,000 before the harvester. [inc] Section 179 can't be more than the income from the business. [d] So it takes $250,000, and it stops at zero. [cf] The other $150,000 carries forward, for as long as it takes. [two] Bonus doesn't care. [d2] It goes right through zero, [loss] and leaves Grizzly with a loss of $150,000. [w] One more thing, for a business with one owner. If that person also has a job, the wages count as business income, too. Interest and dividends don't.

## The dollar limit (try)

```screen
# What is the most it can deduct under Section 179?
[left 62]
table Grizzly's big year | 2026
- @f1 Equipment placed in service | $4,290,000
- @f2 Dollar limit | $2,560,000
- @f3 The limit shrinks above | $4,090,000
- @f4 Income, after other deductions | $2,000,000
[right]
countdown
--- @done
# The limit shrinks, and then income cuts it again
bridge h=420 min=1400000 max=2560000 $
- @b1 (start) Dollar limit | 2560000
- @b2 Over the line | -200000
- @b3 (total) What is left | 2360000
- @b4 Carried forward | -360000
- @b5 (total) green Deduction | 2000000
small @b1 The bars start at $1.4 million
```

The other limit is a dollar amount, and you can try that one. Suppose Grizzly has a big year. [f1] It places $4,290,000 of equipment in service. [f2] The most that Section 179 allows for 2026 is $2,560,000. [f3] And that limit comes down, a dollar for a dollar, once you buy more than $4,090,000. Those amounts change every year, so a question will give them to you. [f4] The business makes $2 million, after every other deduction. [stop] Stop the video here, and work it out. [pause 8] [done] [b1] Start with the limit. [b2] Grizzly went $200,000 over the line, so take $200,000 off. [b3] That leaves $2,360,000. [b4] But the business made only $2 million. So $360,000 carries forward, [b5] and Grizzly deducts $2 million. What about the cost that it didn't elect? Bonus takes that, because bonus comes second, and it has no limits.

## The order, on one screen (recap)

```screen
# Take the cost, and go down the list
recap
- @r1 When was it acquired? | @r1b The contract date sets the bonus rate
- @r2 Section 179 | @r2b What you elect, within two limits
- @r3 Bonus depreciation | @r3b On what is left, unless you elect out
- @r4 MACRS | @r4b On what is left after that
```

So here's how to work one of these. [r1] Find out when the property was acquired, [r1b] because that sets the bonus rate. [r2] Take off Section 179 first. [r2b] That's what the business elects, up to the dollar limit and its income. [r3] Then take the bonus [r3b] on what's left, unless the business elected out for the class. [r4] And MACRS [r4b] gets whatever is left after that.

## Your turn (question)

The question from the book doesn't have any numbers in it. Bear Co. is choosing between Section 179 and bonus depreciation, and you have to say how they're different. Watch for the answers that have the two of them backward. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# Three of these are backward
[left 48]
table tight | Section 179 | Bonus
- @a1 You get it | If elected | By default
- @a2 Dollar limit | Yes | No
- @a3 A loss | No | Yes
- @a4 Parking lots | No | Yes
[right]
answers
- @x1 Section 179 has no dollar limit... ;; It is the one with a limit
- @x2 Section 179 can create a loss... ;; It stops at business income
- @x3 Section 179 covers land improvements... ;; Bonus covers those
- @ok Section 179 must be elected...
```

Three of the four answers are true, if you just turn them around. [a1] Start with the one that's right as it is. Section 179 has to be elected, [ok] and bonus is automatic. [a2] [x1] The first answer says that Section 179 has no dollar limit. It does, and bonus is the one that doesn't. [a3] [x2] The next one says that Section 179 can create a loss. It can't, because it stops at business income. Bonus can. [a4] [x3] And the third one gives land improvements to Section 179. Those are fences, sidewalks, and parking lots, and bonus covers them.

## Where to go next (outro)

So before you reach for a rate, ask what's left to put it on. [links] The full chapter is free on cpabear.com, along with practice questions on all three rules. [next] In the next video, a florist buys an {SUV|S U V}, and she drives it for her shop and for herself. That changes everything you've just seen. [date] See you there.
