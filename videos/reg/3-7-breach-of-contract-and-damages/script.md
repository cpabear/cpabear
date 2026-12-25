---
number: 3.7
title: A builder walks away: // breach and damages
subtitle: What it costs to break a promise
bear: calculator
question: MCQ-REG-00136
links: Contracts: the chapter, its practice questions, and a simulation
---

## Nobody's there (hook)

```screen
[left 48]
image empty-lodge 4:3 ;; A panda in a hard hat standing in the snow, looking up at a half-built log lodge with no roof and nobody working on it
[right]
# What can Panda get?
table
- @a To finish the lodge | $260,000
- @b Lost bookings | $30,000
- @c A movie deal | $200,000
```

On a Monday morning in October, somebody from Panda Industries drives out to look at its new lodge, and nobody's there. There's no crew, and there are no trucks. The walls are up, and there's no roof. Grizzly Builders has quit. [a] It's going to take $260,000 to finish. [b] Panda will miss the holidays, and lose $30,000 of profit on its bookings. [c] And it had a deal with a movie studio, for $200,000, and that's gone, too. How much of this does Grizzly have to pay? [title] In this video, you'll work out the damages one step at a time, and see which losses don't count.

## Where Panda would have been (goal)

```screen
# Put Panda where the promise would have put it
stack @p1 max=350000 The deal
- @p2 gray 300000 $300,000 ;; For a finished lodge
stack @r1 max=350000 What it takes: $350,000
- @r2 gray 90000 $90,000 ;; Paid to Grizzly
- @r3 gray 260000 $260,000 ;; To the new builder
text @r4 Panda is out ==@r5 $50,000 more== than the deal
```

Here's the idea behind all of it. A court wants to put you where you'd have been if the other side had kept its promise. It isn't trying to punish anybody. So start with the promise. [p1] Grizzly was going to build the whole lodge [p2] for $300,000. [r1] Now look at what it takes instead. [r2] Panda had already paid Grizzly $90,000. [r3] And the new builder wants $260,000. That's $350,000 for the same lodge. [r4] So Panda is out [r5] an extra $50,000. That's called compensatory damages, because it compensates you for what you lost. Watch the trap here. The answer isn't $260,000, because Panda always had to pay most of that. It was never going to get a lodge for nothing.

## Did they see it coming? (foresee)

```screen
# Did Grizzly have reason to know?
table What Panda lost | What Grizzly knew | Counts?
- @b1 Holiday bookings, $30,000 | @b2 The contract said so | @b3! Yes
- @c1 Movie deal, $200,000 | @c2 Nobody told it | @c3! No
note @w When do you ask? ;; @w2 On the day that they signed, not the day that Grizzly quit
```

What about the things that Panda lost because the lodge was late? Those are consequential damages. You can get them, but only if they were reasonably foreseeable when the contract was made. Let's try both. [b1] Panda lost $30,000 on its holiday bookings. [b2] The contract said that the lodge had to be open for the holidays. So does that count? [pause 1] [b3] Yes. Any builder could see that coming. [c1] What about the $200,000 from the movie? [c2] Panda never said a word about it. [c3] So no. It's a real loss, and it's a big one, but Grizzly had no reason to know. [w] And look at when you ask. It's the day that they signed, [w2] because that's when Grizzly decided what kind of risk to take. If Panda had told it about the movie, it might have asked for more money.

## Don't make it worse (mitigate)

```screen
# You can't bill for what you could have avoided
table Two builders, just as good | Bid
- @m1 The one that Panda hired | $260,000
- @m2 The one that it turned down | $250,000
--- @sum
# Grizzly owes Panda $70,000
bridge h=440 $
- @s1 (start) Extra cost | 50,000
- @s2 Bookings | +30,000
- @s3 The better bid | -10,000
- @s4 (total) Damages | 70,000
```

There's one more thing to check. When somebody breaks a contract, you can't just sit there and let the bill grow. You have to take reasonable steps to keep it down, and that's called the duty to mitigate. [m1] Panda hired a builder for $260,000. [m2] But it had another bid, for $250,000, from a builder who was just as good, and could start on the same day. It just liked the first one's logo. That $10,000 is on Panda. [sum] So let's add it up. [s1] Start with $50,000 of extra cost. [s2] Add the $30,000 of bookings that Grizzly knew about. [s3] Take off the $10,000 that Panda could've avoided. [s4] Grizzly owes $70,000. And the movie isn't in there at all.

## Try one (try)

```screen
[left 58]
# What does Cub owe Koala?
table
- Cub's price to paint the shop | $8,000
- Cub quits before it starts |
- Anybody else would charge | $11,000
- Lost profit that Cub knew about | $2,000
[right]
countdown
--- @a0
# It owes $5,000
bridge h=440 $
- @a1 (start) Extra cost | 3,000
- @a2 Lost profit | +2,000
- @a3 (total) Damages | 5,000
```

Try a small one. Cub Painting agrees to paint an ice cream shop for Koala, for $8,000, and it quits before it starts. Anybody else would charge $11,000. Cub knew that the shop would be closed until the painting was done, and Koala loses $2,000 of profit while it finds a new painter as fast as it can. What does Cub owe? [stop] Stop the video, and work it out. [pause 8] [a0] The extra cost is 11 less 8, [a1] so that's $3,000. [a2] The lost profit was foreseeable, because Cub knew that the shop would be closed, and Koala did what it could to keep it down. Add $2,000, [a3] and it's $5,000.

## What else could a court do? (other)

```screen
# Other remedies are for special cases
table The remedy | When you get it
- @l1 Liquidated damages | Hard to estimate, and a fair number
- @p Specific performance | It's one of a kind, like land
- @r Rescission and restitution | You both give back what you got
- @u Punitive damages | Only with a tort, such as fraud
```

Sometimes the contract itself says what a breach will cost. [l1] Say that Grizzly has to pay $1,000 for every day it's late. Those are liquidated damages. If the loss is hard to estimate, and $1,000 is a reasonable guess, a court will go with it. But if it said $100,000 a day, that's a penalty, and it's void. [p] Could Panda make Grizzly come back, and finish? That's called specific performance, and no, because another builder can do the job, and money can pay for it. You get it for something that's one of a kind, like land, or a rare painting. And a court won't order a person to perform personal services, like a singer who won't sing. [r] You can also undo the deal, and each side gives back what it got. [u] And punitive damages? Not for a broken contract. You'd need a tort on top of it, such as fraud.

## What if they tell you early? (early)

```screen
# A clear no is a breach today
timeline 0..10 pad=90
- @d1 0.4 w=300 August 1 ;; They sign
- @d2 7.1 w=340 November 10 ;; "We won't be there"
- @d3 9.4 w=300 December 15 ;; The band is due
- @d4 span green 7.1..9.4 Polar can sue now
note @n It has to be a clear no ;; @n2 "We might be late" is not enough
```

What if they tell you that they're quitting before anything's even due? [d1] In August, Polar Co. hires a band [d3] to play at its holiday party on December 15. [d2] On November 10, the band writes, "We got a better offer, and we won't be there." Nothing's due for another month. Does Polar have to wait, and see if they show up? [pause 1] [d4] No. It can treat the contract as broken that day, and sue right away. That's called anticipatory repudiation. It just means that you broke it early. [n] But it has to be a clear statement that you won't perform. [n2] "We might be a little late" isn't that.

## Three checks (recap)

```screen
# Damages, one step at a time
recap
- @z1 Extra cost | What it takes now, less the price
- @z2 Other losses | Only if they saw it coming
- @z3 What you could avoid | Take it off
- @z4 A clear no, early | Sue now
```

So here's how you'd do it on the exam. [z1] Start with the extra cost to get what you were promised. [z2] Add any other loss that the other side had reason to know about on the day they signed. [z3] Take off whatever you could've avoided. [z4] And if they tell you early, and they're clear about it, you don't have to wait.

## Your turn (question)

Here's one from the book. This time, Panda needs a new roof on its warehouse, and it's Cub that backs out. You'll see two bids, and some rent that Panda lost. Go through the checks, one at a time. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# Two of Panda's losses don't count
[left 52]
bridge h=440 $
- @b1 (start) Extra cost | 15,000
- @b2 Better bid | -7,000
- @b3 (total) Damages | 8,000
[right]
answers
- @ok $8,000
- @x1 $15,000 ;; Panda could have paid less
- @x2 $18,000 ;; Cub didn't know about the tenant
- @x3 $25,000 ;; Makes both mistakes
```

[b1] Panda paid $75,000 for a roof that should've cost it 60, so the extra cost is $15,000. Next, there's the $10,000 of rent. Did Cub have any reason to know about that tenant when they signed? The question says that it didn't, so leave the rent out. [b2] And last, could Panda have kept the bill down? It could. It had a bid for $68,000, from a roofer who was just as good. Take off that $7,000, [b3] and $8,000 is left. [ok] That's what Cub owes. [x1] If you said $15,000, you let Panda pick the expensive roofer, and send Cub the bill. [x2] If you said $18,000, you used the better bid, but you added the rent. [x3] And $25,000 has both of those mistakes in it.

## Where to go next (outro)

So put them where the promise would have put them, and stop there. [links] The full chapter is free on cpabear.com, along with practice questions, and a simulation where you work out the damages. [next] So far, it's all been services and land. In the next video, somebody sells goods, and the rules change. [date] See you there.
