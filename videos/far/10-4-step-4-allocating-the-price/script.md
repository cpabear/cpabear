---
number: 10.4
title: Step 4: allocating the price
subtitle: One price, split by what Bear Co. can prove
bear: pie
links: Revenue Recognition: the chapter, practice questions, and simulations
---

## How much is the robot? (hook)

```screen
# How much of the $80,000 is for the robot?
stack max=100 Sold separately: $100,000
- @p1 gray 50 $50,000 ;; Robot
- @p2 gray 30 $30,000 ;; Software
- @p3 gray 20 $20,000 ;; Training
stack @deal max=100 This customer: $80,000 for everything
- @deal dark 80 $80,000
- @deal+0.4 (hatch) 20
buckets
- @usual $40,000 ;; The usual answer
- @other $50,000 ;; If Bear can prove one more thing
```

Bear Co. sells robots to factories. [p1] On its own, the robot is $50,000. [p2] The software that plans its work is $30,000, [p3] and training for the workers is $20,000. That's $100,000. [deal] But one customer gets all three for $80,000. The robot ships today, so Bear needs a number today. How much of that $80,000 is for the robot? [usual] The usual answer is $40,000. [other] But if Bear can prove one more thing, it's $50,000, and that's $10,000 more revenue on the day it ships. [title] In this video, you'll learn what Bear has to prove, what to do when something has no price of its own, and what happens when the price changes later.

## Where the prices come from (prices)

```screen
# What would each one sell for on its own?
table | What Bear knows | How it gets a price
- @a1 Robot | It sells the robot alone, for $50,000 | **Observable price** ;; @best The best evidence
- @a2 Software | Similar software sells for $30,000 | **Adjusted market assessment**
- @a3 Training | It costs $16,000, plus a $4,000 margin | **Expected cost plus margin**
note @listp A list price is not proof ;; What matters is what customers really pay.
```

Step four splits the price in proportion to standalone selling prices, so the first job is to find them. Bear has a different kind of evidence for each one. [a1] It sells the robot by itself all the time, for $50,000. [best] That's an observable price, and it's the best evidence you can have. [a2] It never sells the software alone, so it looks at the market. Customers pay about $30,000 for similar software. That's the adjusted market assessment. [a3] Nobody else offers this training, so Bear starts with what it costs, $16,000, and adds its normal margin, $4,000. That's $20,000, by expected cost plus margin. [listp] Watch out for a list price on the exam. The number in a catalog may be what customers really pay, but don't assume that it is. There's a third way to make an estimate, and we'll get to it in a minute.

## The usual split (split)

```screen
# Without evidence, everyone shares the discount
table | On its own | Share of the total | Gets
- @s1 Robot | $50,000 | 50% | @g1 $40,000
- @s2 Software | 30,000 | 30% | @g2 24,000
- @s3 Training | 20,000 | 20% | @g3 16,000
- (double) @s4 Total | $100,000 | 100% | @g4 $80,000
```

Now split it. You did this in 10.1, so we'll go quickly. [s1] The robot is half of the total, [s2] the software is 30%, [s3] and the training is 20%. [s4] Take those shares of the $80,000 that the customer is really paying. [g1] The robot gets $40,000, [g2] the software gets $24,000, [g3] and the training gets $16,000. [g4] They add back up to $80,000. So everybody gave up 20%. That's what you do when you don't know whose discount it is. But what if Bear does know?

## Whose discount is it? (evidence)

```screen
# Bear's own sales show whose discount it is
table tight | On its own | Sold as a pair
- @e1 Robot | $50,000 | 
- @e3 Software | $30,000 | 
- @e3+1.2 Training | $20,000 | 
- (total) @e4 Software and training | $50,000 | @e2 $30,000
note @e5 The pair always comes with ==@e6 $20,000 off== ;; This customer saves the same $20,000.
--- @two
# So the robot keeps its full price
stack @two max=100 No evidence: all three share it
- gray 40 $40,000 ;; Robot
- gray 24 $24,000 ;; Software
- gray 16 $16,000 ;; Training
- (hatch) 20
stack @proof max=100 With evidence: only two share it ;; @obs It is observable, and it explains it all
- @n1 green 50 $50,000 ;; Robot
- @n2 gray 18 $18,000 ;; Software
- @n3 gray 12 $12,000 ;; Training
- @n3 (hatch) 20
eq @prop $30,000 ÷ $50,000 | **= 60% of each price**
```

Look at what Bear regularly sells. [e1] The robot, alone, is always $50,000. [e3] On their own, the software would be $30,000 and the training $20,000, [e4] so separately, those two are $50,000. [e2] But Bear regularly sells them together, as a pair, for $30,000. [e5] So the pair always comes with $20,000 off. [e6] And that's exactly what this customer saves. So Bear can show, from its own sales, that the whole discount belongs to the pair. It has nothing to do with the robot. [two] Here's the split that we made before. [proof] And here's the new one. [n1] The robot keeps its full $50,000. [prop] The other $30,000 is 60% of what the pair sells for separately. [n2] So the software gets 60% of its price, $18,000, [n3] and the training gets $12,000. That's the one more thing that Bear had to prove. [obs] The evidence has to be observable, and it has to explain the whole discount. A sales manager's opinion isn't enough.

## When there is no price (residual)

```screen
# No reliable price? Take what is left
text @wide One customer paid **$5,000** for the software, and another paid **$60,000**
stack max=80 The $80,000 price
- @r1 gray 50 $50,000 ;; Robot, observable
- @r2 gray 20 $20,000 ;; Training, observable
- @r3 green 10 $10,000 ;; Software
text @only The **residual approach** is allowed only if
list tight
- @c1 The price is ==@c1+1 highly variable or uncertain==
- @c2 You can observe the prices of the others
```

Now for that third estimate. This time, say that Bear sells both the robot and the training on their own, but the software's price is all over the place. [wide] One customer paid $5,000 for it, and another paid $60,000. There's no good way to say what it sells for. So work backward. [r1] Take the $80,000 price, and subtract $50,000 for the robot, [r2] and $20,000 for the training. [r3] What's left, $10,000, goes to the software. That's the residual approach. It's quick, and that makes it tempting. [only] But you can't use it just because it's easy. [c1] It's allowed only when the price is highly variable or uncertain, [c2] and you need observable prices for everything else. On the exam, look for words like "widely varying amounts."

## Can one promise take it all? (variable)

```screen
# Two bonuses, two different homes
buckets
- @v1 The factory hits its target ;; $10,000 bonus
  - @v1a Depends on all three
  - @v1b **Split it across all three**
- @v2 Every worker passes a test ;; $2,000 bonus
  - @v2a Depends only on the training
  - @v2b **Give it all to the training** ;; @fair If each promise still gets a fair share
```

Sometimes, part of the price is a bonus. Who gets that? Ask what the bonus depends on. [v1] Say that Bear earns $10,000 if the factory hits its output target. [v1a] That takes the robot, the software, and the workers, [v1b] so split it across all three. [v2] Now say that Bear earns $2,000 if every worker passes a safety test. [v2a] That's only about the training. [v2b] So the training can take the whole $2,000. [fair] There's one more condition. The result still has to fit the goal of step four, which is that each promise ends up with a fair share of the price. If it does, the bonus goes to that one promise.

## The price changes later (change)

```screen
# In Year 2, the price goes up by $10,000
timeline 0..10 pad=190
- @t1 0 Contract signed ;; $80,000
- @t2 3.4 Year 1 ;; Robot and software delivered
- @t3 6.8 w=330 Early Year 2 ;; Target hit, $10,000 bonus
- @t4 10 Later ;; Training
table | Share on day one | Bonus | Revenue
- @u1 Robot and software | 80% | $8,000 | @u1r **Today**
- @u2 Training | 20% | $2,000 | @u2r As it is delivered
--- @prices
# Use the prices from day one
table | When they signed | When the target is hit
- @prices Robot | $50,000 | @new $70,000
- Software | 30,000 | @new 30,000
- Training | 20,000 | @new 20,000
- (label) Split with these? | @yes! **Yes** | @no! **No**
note @never The split never starts over ;; A price that moves later has no effect.
```

Let's follow that first bonus, because this is where the exam gets tricky. [t1] When the contract is signed, Bear isn't sure about the bonus, so the constraint keeps it out of the price. We'll use the plain split, 50, 30, and 20. [t2] In Year 1, Bear delivers the robot and the software. [t3] Early in Year 2, the factory hits its target, and the price goes up by $10,000. [t4] The training hasn't happened yet. How much of the $10,000 is revenue now? [u1] The robot and the software were 80% on day one, so they get $8,000. They're already delivered, [u1r] so all of that is revenue today, in Year 2. You don't go back and change Year 1. [u2] The training gets the other $2,000, [u2r] and that waits until the training is delivered. [prices] Here's the trap. [new] By the time the factory hits its target, the robot sells for $70,000. [no] That doesn't matter. [yes] You always split with the prices from day one. [never] A change in the price isn't a reason to start over.

## The whole thing on one screen (recap)

```screen
# Split by what you can prove
recap
- @r1 It is sold alone | @r1b Use that price
- @r2 It is never sold alone | @r2b Market price, or cost plus margin
- @r3 The price is all over the place | @r3b Residual: what is left
- @r4 There is a discount | @r4b Share it, unless evidence says no
- @r5 The price changes later | @r5b The same split as day one
```

Here it is on one screen. [r1] If you sell it alone, [r1b] use that price. [r2] If you don't, [r2b] estimate it from the market, or from cost plus a margin. [r3] If the price is all over the place, [r3b] take what's left. [r4] Everybody shares a discount, [r4b] unless there's evidence that it belongs to only some of them. [r5] And when the price changes later, [r5b] use the same split as day one.

## Your turn (question)

Now you try one from the book. Grizzly Inc. sells three products together at a discount. Read what it regularly sells, and at what price, before you split anything. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# Grizzly: $44,000 for product B
[left 54]
table tight | Alone | Gets
- @a1 A | $40,000 | @a1g $40,000
- @a2 B | 55,000 | @ok 44,000
- C | 45,000 | @a4 36,000
- (double) Total | $140,000 | @a5 $120,000
text @a2b B and C together sell for **$80,000**
eq @a3 $80,000 ÷ $100,000 | **= 80%**
[right]
answers
- @w1 $35,000 ;; Takes the whole discount off B
- @ok $44,000
- @w2 $47,143 ;; Shares the discount with A
- @w3 $55,000 ;; Ignores the discount
```

[a1] Grizzly regularly sells A alone for $40,000. [a2] It also sells B and C together [a2b] for $80,000, when they're $100,000 separately. That's $20,000 off, and it's the whole discount in this contract. So the evidence says that A isn't part of it. [a1g] A gets its full $40,000. [a3] B and C share the other $80,000, so each one gets 80% of its own price. [ok] For B, that's 80% of $55,000, or $44,000. [a4] C gets $36,000, [a5] and the total is $120,000. Now the wrong answers. [w1] $35,000 takes all $20,000 off B, but the evidence points to B and C together. [w2] $47,143 is the plain split across all three. That's right only when there's no evidence. [w3] And $55,000 ignores the discount completely.

## Where to go next (outro)

That's step four. [links] The full chapter is free on cpabear.com, along with practice questions and simulations. [next] In the next video, we'll get to step five, with a building that takes three years to finish, and a year where a good contract shows no profit at all. [date] See you there.
