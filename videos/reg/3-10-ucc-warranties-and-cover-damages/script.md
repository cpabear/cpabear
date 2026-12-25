---
number: 3.10
title: Warranties and remedies: // covering the loss
subtitle: What the seller promised, and what the buyer gets
bear: lantern
links: Sales Article of the UCC: the chapter, its practice questions, and a simulation
---

## Windy on the hill (hook)

```screen
[left 48]
image windy-terrace 4:3 ;; Two bears in scarves on a windy hilltop terrace at night, beside a tall outdoor heater that has just blown out
[right]
# What did Kodiak promise?
table
- @a Bought | 30 heaters
- @b Price | $24,000
- @c Warranty in the contract | Not a word
```

Grizzly has a hotel on top of a hill, and this month, it's opening the terrace. [a] A truck brings 30 brand new heaters. Somebody sets them up, and turns them on. Then the wind comes up, and they all go out. [b] Kodiak sold them to Grizzly for $24,000. So Grizzly calls Kodiak, and Kodiak says, "Look at your contract. [c] It doesn't say anything about a warranty." And that's true. [title] In this video, you'll find three promises that Kodiak may have made anyway, and then you'll work out what it owes.

## What the brochure said (express)

```screen
# Is it a fact, or is it sales talk?
[left 46]
doc Kodiak Heaters ;; Brochure
- (hl@y1) Heats | A 10-foot circle
- (hl@y2) Runs | 8 hours on one tank
- @s0 And it's | The best there is
[right]
table | A warranty?
- @y1 A 10-foot circle | @y1a! Yes
- @y2 8 hours a tank | @y2a! Yes
- @y3 The best there is | @y3a! No
```

Start with what Kodiak said. Here's the brochure that Grizzly was looking at when it ordered. It says that the heater warms a 10-foot circle, that it runs for 8 hours on one tank, [s0] and that it's simply the best there is. Which of those can Grizzly hold it to? [pause 2] [y1] The first two. [y1a] They're facts about the heater, [y2] and you can go out with a watch and a tape measure, [y2a] and check them. If a fact, or a description, or a sample is part of the deal, that's an express warranty. Nobody has to use the word "warranty," and Grizzly doesn't have to prove that it relied on it. [y3] "The best there is" is only an opinion. [y3a] It's called puffery, and it doesn't promise anything.

## What nobody said (implied)

```screen
# Two promises that come with the sale
table | Merchantability | Fitness for a purpose
- @w Who makes it? | @w1 A merchant in those goods | @f1 Any seller
- @p What's the promise? | @p1 It does the usual job | @f2 It does your job
- @n What does it take? | @n1 Nothing: it's automatic | @f3 You told them, and relied
text @as Two words can wipe out both of these: =="as is"==
```

Now for the ones that nobody said out loud. The first is the implied warranty of merchantability. [w] It comes from a merchant [w1] who deals in that kind of goods, and Kodiak sells heaters all day. [p] It promises that the goods are fit for their ordinary purpose, [p1] and that they're of fair average quality. They don't have to be great. [n] And it's automatic. [n1] It's just there, unless the seller takes it out. So if a heater won't light on a calm night, Kodiak broke that promise. But these do light on a calm night. They only go out in the wind. So look at the second one, fitness for a particular purpose. [f1] Any seller can make this promise, even one who isn't a merchant. [f2] It says that the goods will do your job, and not just the usual one. [f3] But you have to tell them what you need, or they have to have some reason to know, and you have to be relying on them to pick. Before it ordered, Grizzly had told Kodiak, "We're on a hilltop, and it's always windy. Which one do we need?" Kodiak picked this one. So that's the promise that it broke. [as] One warning. If the contract says "as is," both of the implied ones are gone. But the brochure still counts.

## Send them back? (reject)

```screen
# One wrong heater is enough to reject them all
cards
- @k1 :undo-2: Reject them all
- @k2 :flame: Keep them all
- @k3 :split: Keep some ;; And reject the rest
note @u1 Perfect tender ;; @u2 For services, almost perfect was enough
--- @cure
# But Kodiak may get a second chance
timeline 0..10 pad=90
- @d1 1 w=400 May 1 ;; Wrong heaters come
- @d2 4 w=340 May 3 ;; Grizzly rejects them
- @d3 9 w=340 May 20 ;; Delivery is due
- @d4 span green 4..9 Kodiak can send the right ones
note @late What if Grizzly already accepted them? ;; @late2 Then it takes a serious defect to give them back
```

So what can Grizzly do? In video 3.6, [u2] a painter who did almost everything right still got paid. Goods are different. [u1] This is called perfect tender, and it means that if anything's wrong, even with one heater, the buyer has a choice. [k1] It can reject them all. [k2] It can keep them all. [k3] Or it can keep some, and send back the rest. That's tough on a seller, [cure] so there's a rule to soften it. [d3] Say that the heaters weren't due until May 20, [d1] and they came on May 1. [d2] Grizzly rejects them on May 3. [d4] Kodiak still has until the 20th to fix it, if it tells Grizzly that it's going to. That's the right to cure. [late] It's harder if Grizzly has already accepted them. [late2] Then the defect has to be serious, and either it was hard to find, or Kodiak promised to fix it and didn't.

## Buy them somewhere else (cover)

```screen
# Cover: buy them elsewhere, and send the bill
stack @c1 max=29000 What Kodiak charged
- @c2 gray 24000 $24,000 ;; Contract price
stack @c3 max=29000 What it costs now: $29,000
- @c4 gray 24000 $24,000 ;; What Grizzly would have paid
- @c5 green 5000 $5,000 ;; Kodiak owes
--- @sum
# Kodiak owes $7,600
bridge h=440 $
- @b1 (start) Extra price | 5,000
- @b2 Shipping | +600
- @b3 Lost profit | +2,000
- @b4 (total) Damages | 7,600
```

May 20 comes, and Kodiak hasn't sent anything better. Grizzly hasn't paid yet, so it cancels, and it buys 30 heaters from somebody else. That's called cover. You have to do it in good faith, and you can't wait around. [c1] Kodiak's price was [c2] $24,000. [c3] The new ones cost $29,000. [c4] Grizzly was always going to pay the first 24. [c5] So Kodiak owes the difference, and that's $5,000. [sum] But that isn't everything. [b1] Start with the $5,000. [b2] Grizzly paid $600 for fast shipping, and that's an incidental cost, so add it. [b3] And it had to close the terrace for two nights, and lost $2,000 of profit. Kodiak knew why Grizzly wanted those heaters, and Grizzly couldn't have avoided it, so that counts, too. [b4] That's $7,600.

## If you don't cover (choices)

```screen
# The damages depend on what the buyer does
table If the buyer | It gets
- @q1 Buys them elsewhere | New price, less the contract price
- @q2 Doesn't buy any | Market price, less the contract price
- @q3 Keeps the bad ones | What they'd be worth, less what they are
text @q4 Add incidental costs, and losses that ==@q5 the seller had reason to know about==
```

Grizzly doesn't have to cover. [q1] If it does, you use the price that it really paid. [q2] If it doesn't, you use the market price on the day that it found out about the breach. [q3] And if it keeps the bad ones, it gets the difference between what they'd be worth if they were right, and what they're worth now. [q4] Then add the same extras each time, [q5] if the seller had reason to know about them.

## Try one (try)

```screen
[left 58]
# What does Cub owe Koala?
table
- 100 chairs, from Cub | $9,000
- Cub never sends them |
- The same chairs, the next week | $10,500
- Extra shipping | $200
[right]
countdown
--- @a0
# It owes $1,700
bridge h=440 $
- @a1 (start) Extra price | 1,500
- @a2 Shipping | +200
- @a3 (total) Damages | 1,700
```

Here's a short one. Koala orders 100 chairs from Cub for $9,000, and it hasn't paid anything yet. Cub never sends them. The next week, Koala buys the same chairs somewhere else for $10,500, and it pays an extra $200 for shipping. What does Cub owe? [stop] Stop the video, and work it out. [pause 8] [a0] The new price is $10,500, and the old one was 9,000. [a1] So that's $1,500. [a2] Add the $200, [a3] and it's $1,700. If you said $10,500, remember that Koala always had to pay for its chairs.

## Two steps (recap)

```screen
# First the promise, and then the money
recap
- @r1 Did they say it? | Express: a fact, not an opinion
- @r2 Do they sell these all the time? | Merchantability: the usual job
- @r3 Did you ask them to pick? | Fitness: your job
- @r4 Did you buy elsewhere? | The extra cost, and the extras
```

So first, find the promise. [r1] Did the seller state a fact? That's express. [r2] Does the seller deal in these goods? Then they have to do the usual job. [r3] Did you tell them what you needed, and let them pick? Then they have to do your job. [r4] After that, it's just the extra cost of getting what you were promised.

## Your turn (question)

Now one from the book. Four buyers aren't happy with what they bought, and you're looking for the one with a claim for merchantability. Ask who sold it, and what it was used for. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# The right seller, and the usual job
answers
- @ok Grizzly, whose new dishwasher...
- @x1 Kodiak, whose used van... ;; The seller doesn't deal in vans
- @x2 Panda, whose interior paint... ;; Not the usual job for that paint
- @x3 Ava, whose drill... ;; Average is good enough
```

Check two things for each one. [ok] The dishwasher came from an appliance dealer, so that's a merchant. And it leaks when you wash dishes, which is the only thing it's for. So Grizzly has a claim. [x1] The van broke down, but a furniture dealer sold it, and that's not a merchant in vans. [x2] The paint is for indoors, and Panda put it on a fence. That isn't its ordinary purpose, and nothing says that Panda asked the store which paint to use. [x3] And Ava's drill is average, and average is all that this warranty promises. It doesn't have to be the best.

## Where to go next (outro)

So find the promise first, and then work out what it costs to get it somewhere else. [links] The full chapter is free on cpabear.com, along with practice questions, and a simulation. [next] In the next video, somebody can't pay a debt, and three companies promised to cover it. How much does each of them owe? [date] See you there.
