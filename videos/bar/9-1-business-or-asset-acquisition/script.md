---
number: 9.1
title: A business, or just // a group of assets?
subtitle: The same price on the same street, and two different answers
bear: scale
question: MCQ-BAR-00597
---

## Two bakeries (hook)

```screen
# Same street, same price, same day
[left 48]
image bakery 1:1 w=440
[right]
table | Empty | Busy
- @a1 Price | $2,100,000 | $2,100,000
- @a2 Lawyers | $60,000 | $60,000
- (hl@a3+0.8) @a3 Goodwill | None | $100,000
```

Here are two bakeries on the same street. One's been closed for a year. The other one has a line at the door. Panda Industries bought them both on the same day, [a1] and it paid $2,100,000 for each one, [a2] plus $60,000 for the lawyers. It's the same price, and the same buyer. [a3] But when Panda records them, only one has goodwill. For one of them, the lawyers are an expense, and for the other, they're part of an asset. [title] In this video, you'll see the two questions that decide it. You have to ask them in the right order, because the first one can end it.

## What came with the price (parts)

```screen
# Where is the value?
[left 66]
stack max=2300 The empty bakery: $2,000,000 of assets
- @b1 green 1900 95% ;; Building
- @b2 gray 100 5% ;; Ovens
stack @c max=2300 The busy bakery: $2,000,000 of assets
- @c1 gray 1100 55% ;; Building
- @c2 gray 400 20% ;; Ovens
- @c3 gray 500 25% ;; Trade name
text @d Is almost all of it in **one asset**?
[right]
image handover 1:1 w=380
```

First, look at what Panda got, at fair value. The assets in each bakery are worth $2 million. [b1] In the empty one, the building is $1,900,000 of that. That's 95%. [b2] The rest is a few old ovens. [c] Now the busy one. [c1] The building is 55%. [c2] The ovens are 20%, [c3] and the name over the door is 25%. People know that name. [d] So here's the first question. Is almost all of the value in one asset? In the empty bakery, it is. Panda paid for a building, and some ovens came with it. In the busy one, no single thing has almost all of the value.

## The screen comes first (screen)

```screen
# The first question can end it
flow
- @q1 Is almost all of the value in one asset? ;; Or in one group that is alike | @y1 Yes > @y1 Not a business | No
- @q2 Did it come with a process that matters? | @n2 No > @n2 Not a business | Yes
- @e (end) A business
```

That question is called the screen test, and you have to do it first. [q1] If substantially all of the fair value is in one asset, stop there. [y1] It's not a business. The same goes for a group of assets that are alike. If you buy ten houses that are almost the same, that counts as one. So for the empty bakery, we're done. We don't even look at anything else that came with it, and that's where people go wrong. They see that some employees came along, and they think that it has to be a business. But the screen comes first. [q2] The busy bakery gets past the screen, so it needs the second question. [n2] If it didn't come with a real process, it still isn't a business. [e] If it did, it is.

## What makes it a business (process)

```screen
# Things, and people who know what to do with them
svg h=330
<trail y="150" stops="i1 280, i2 840, i3 1400" />
<g data-at="i1"><icon name="cooking-pot" x="280" y="50" size="70" /><text x="280" y="232" text-anchor="middle" font-weight="500">Inputs</text><text x="280" y="282" text-anchor="middle" class="ax">Building, ovens, name</text></g>
<g data-at="i2"><icon name="users" x="840" y="50" size="70" /><text x="840" y="232" text-anchor="middle" font-weight="500">A process that matters</text><text x="840" y="282" text-anchor="middle" class="ax">Bakers who know how</text></g>
<g data-at="i3"><icon name="croissant" x="1400" y="50" size="70" /><text x="1400" y="232" text-anchor="middle" font-weight="500">Outputs</text><text x="1400" y="282" text-anchor="middle" class="ax">Bread, and customers</text></g>
note @p1 It takes both ;; @p2 Flour and an oven are not enough by themselves
```

So what are you looking for? [i1] An input is something that you can use. The building, the ovens, the name. [i2] A process is what turns it into something. At the busy bakery, that's the bakers. They have recipes, they know the order of the work, and they do it every night. [i3] Together, they help to make something that people buy. [p1] You need at least one input, and one process that really matters. [p2] An oven and a pile of flour won't make bread by themselves. The busy bakery has both, so Panda bought a business.

## Record the busy one (business)

```screen
# The business: fair value, and goodwill for the rest
[left 62]
journal The busy bakery
- @j1 Dr Building | 1,100,000
- @j2 Dr Ovens | 400,000
- @j3 Dr Trade name | 500,000
- (hl@j4+0.6) @j4 Dr Goodwill | 100,000
- @j5 Dr Legal expense | 60,000
- @j6 Cr Cash | 2,160,000
[right]
note @g The extra ;; Paid $2,100,000 // for $2,000,000
image working-capital-pipes 1:1 w=310
```

Let's record that one. In a business combination, everything goes on the books at its fair value. [j1] The building, [j2] the ovens, [j3] and the trade name, even if the old owner never had it on the books. That's $2 million. [g] But Panda paid $2,100,000. [j4] The extra $100,000 is goodwill. It's for things like the bakers, and the line at the door. And the lawyers? They helped Panda to buy the bakery, but they aren't part of the bakery. [j5] So they're an expense. [j6] And the credit is $2,160,000 of cash.

## Record the empty one (try)

```screen
# What goes on the books for the building?
[left 60]
table tight The empty bakery | Amount
- @f1 Price | $2,100,000
- @f2 Lawyers | $60,000
- @f3 Building, fair value | $1,900,000
- @f4 Ovens, fair value | $100,000
[right]
countdown
image shareholders 1:1 w=290
--- @done
# The assets take all of the cost, and nothing is left
[left 66]
stack max=2300 The cost: $2,160,000
- @m1 green 2052 95% ;; Building, $2,052,000
- @m2 gray 108 5% ;; Ovens, $108,000
journal The empty bakery
- @k1 Dr Building | 2,052,000
- @k2 Dr Ovens | 108,000
- @k3 Cr Cash | 2,160,000
[right]
image cash 1:1 w=380
```

Now the empty one. It's not a business, so there's no goodwill, and the lawyers aren't an expense. They're part of what the assets cost. So all of the cost has to land on the building and the ovens. You share it out by fair value. [f1] The price is $2,100,000, [f2] plus $60,000. [f3] The building is worth $1,900,000, [f4] and the ovens are worth $100,000. What goes on the books for the building? [stop] Stop the video here, and work it out. [pause 8] [done] Panda spent $2,160,000. [m1] The building is 95% of the value, so it takes 95% of the cost. That's $2,052,000. [m2] The ovens take the other 5%, $108,000. [k1] So the building goes on the books for more than it's worth. [k2] That feels strange, but here, cost is the rule. [k3] And all of the cash has found a home, with no goodwill.

## The other differences (differences)

```screen
# Five things change with one answer
table | A business | Just assets
- @d1 You paid extra | Goodwill | Spread over the assets
- @d2 You paid too little | @d2b A gain | @d2c Spread over the assets
- @d3 Deal costs | An expense | Part of the cost
- @d4 You may owe more later | @d4b Fair value, today | @d4c When it is probable
- @d5 Unfinished research | @d5b An asset | @d5c Usually an expense
```

You've seen two of the differences. [d1] When you pay extra for a business, it's goodwill. For assets, you spread it. [d3] And the costs of the deal are an expense, or part of the cost. Here are the other three. [d2] What if Panda got a great price? [d2b] With a business, there's a gain. [d2c] With assets, there's no gain. They just go on the books for less. [d4] What if Panda might have to pay more later? [d4b] With a business, you measure that at fair value on the first day. [d4c] With assets, you usually wait until it's probable, and you can estimate it. [d5] And the last one is research that isn't finished. [d5b] With a business, it's an asset. [d5c] With assets, it's usually an expense. That one is worth a closer look.

## One unfinished drug (drug)

```screen
# The same drug can be an expense or an asset
stack max=5400 Panda buys a tiny company: $5,000,000
- @g1 green 4800 96% ;; One unfinished drug
- @g2 gray 200 4% ;; Lab tools
text @g3 Not a business, so **$4,800,000 is an expense on day one**
timeline 0..12 pad=60 w=420 h=200
- @h1 0 Bought with a business ;; $4,800,000 asset
- @h2 5 The drug is finished
- @h2 span green 5..12 Amortize it
- @h1 span gray 0..5 Don't amortize, but test it
```

Say that Panda goes into medicine, and it pays $5 million for a tiny company. [g1] The company has one drug that isn't finished, and that's 96% of the value. [g2] The rest is some lab tools. The screen says that it's not a business. [g3] So if the drug project isn't good for anything else, Panda has an expense of $4,800,000 on the first day. Now say that the same drug comes with a whole company. Other products, a factory, and a team of scientists. That's a business. [h1] So the drug goes on the balance sheet at $4,800,000. Nobody knows how long it'll last, so you don't amortize it yet, but you test it for impairment at least once a year. [h2] If the drug is finished, you start to amortize it. And if Panda gives up on it, you write it off. It's the same drug, and the same money. What came with it decides.

## Before you answer (recap)

```screen
# Two questions, in this order
tree
- @t1 Almost all of the value in one asset?
  - @t2 Yes ;; Assets, no goodwill
  - @t3 No, so did a process come with it?
    - @t4 No ;; Assets, no goodwill
    - @t5 ==@t5 Yes== ;; A business, with goodwill
```

So here's the whole thing. [t1] Is almost all of the value in one asset, or in a group that's alike? [t2] If it is, stop. You bought assets, and there's no goodwill. [t3] If it isn't, ask if a process came with it, one that matters. [t4] If there wasn't one, you still bought assets. [t5] And if there was, it's a business.

## One from the book (question)

In this one, Kodiak buys an office building, and the furniture and the staff come with it. You need two things. What did Kodiak buy, and what happens to the legal costs? Go in the right order. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# The staff never get a vote
[left 44]
eq @w1 $19,400,000 ÷ $20,000,000 | @w2 **= 97%**
table Kodiak | Amount
- @w3 Price | $20,500,000
- @w4 Legal and closing | $300,000
- (total) @w5 Cost of the assets | $20,800,000
[right]
answers
- @x1 A business combination, with $500,000 of goodwill and the costs expensed ;; Skips the screen
- @ok An asset acquisition, with no goodwill and the costs capitalized
- @x2 An asset acquisition, with no goodwill and the costs expensed ;; The rule for a business
- @x3 An asset acquisition, with $500,000 of goodwill and the costs capitalized ;; Assets never have goodwill
```

[w1] The assets are worth $20 million, and the building is $19,400,000 of that. [w2] That's 97%, so it's just assets, and you stop. It doesn't matter that the staff came along with their processes. [x1] If you called it a business, the staff fooled you. You skipped the screen. Now the costs. [w3] Kodiak paid $20,500,000, [w4] and $300,000 for the lawyers and the closing. [w5] All of it goes to the building and the furniture. [ok] So there's no goodwill, and the costs are capitalized. [x2] If you made them an expense, you used the rule for a business. [x3] And if you had $500,000 of goodwill, remember that you can only get goodwill with a business.

## Where to go next (outro)

So before you look for goodwill, ask if there's a business. [links] The full chapter is free on cpabear.com, along with practice questions and a simulation. [next] In the next video, it's a business for sure. We'll line up the price against what the buyer really got, and once in a while, the buyer comes out ahead. [date] See you there.
