---
number: 14.2
title: Can the state tax you: // nexus
subtitle: What crosses the state line, and what comes back
bear: camera
---

## The stale gum (hook)

```screen
[left 44]
image stale-gum 4:3 ;; A bear in a small store, taking old packs of gum off a shelf and putting fresh ones in their place
[right]
# Why would this matter to the state?
table Wrigley, in Wisconsin |
- @w1 Land or buildings there | None
- @w2 Where orders were approved | Chicago
- (hl@w3+0.5) @w3 Old gum on the shelf | Replaced
text @w4 1992: Wisconsin can tax its income
```

In the 1970s, Wrigley, the gum company, had salespeople in Wisconsin. They went from store to store, and asked for orders. [w1] The company didn't own or lease any land or buildings there. [w2] The orders went to Chicago to be approved, and the gum was shipped from outside the state. [w3] But while they were in a store, the salespeople did one more thing. If the gum on the shelf was stale, they replaced it, for free. Wisconsin wanted to tax the company's income, [w4] and in 1992, the Supreme Court said that it could. The gum was one of the reasons. [title] In this video, you'll see why a pack of old gum could do that, and how to tell when a state can tax a business from somewhere else.

## You need a connection (nexus)

```screen
# Nexus is a connection to the state
buckets
- @p Being there
  - @p1 An office, store, or warehouse
  - @p2 An employee, even at home
  - @p3 Property you own or rent
- @e Selling there
  - @e1 Sales over the state's line
  - @e2 Such as $500,000 a year
note @why Why it is fair ;; You use the state's roads, courts, and customers
```

A state can't tax everybody. There has to be a connection between the business and the state, and it's called nexus. [why] The idea is that if you use a state's roads, its courts, and its customers, you should help pay for them. If you don't, you shouldn't. [p] So how do you get a connection? The old way is to be there. [p1] An office will do it, or a store, or a warehouse. [p2] So will one employee, even if they work from home. [p3] So will property that you own or rent. [e] The newer way is just to sell enough there. [e1] A lot of states draw a line, [e2] such as $500,000 of sales a year. If you go over it, you have nexus, even if you've never been there.

## A law that protects you (shield)

```screen
# One law blocks the income tax, if all of this is true
list ticks
- @s1 All you do there is ask for orders
- @s2 They are orders for goods, not services
- @s3 They are approved outside the state
- @s4 They are shipped from outside the state
text @s5 It blocks ==@s5+0.7 only a net income tax==
```

But for income tax, there's a federal law that can get in the way. It's called Public Law {86-272|eighty-six, two seventy-two}. It says that a state can't tax your income if four things are true. [s1] The only thing that you do in the state is ask for orders. [s2] They're orders for goods, for things that you can touch. If you sell consulting, or the right to use a patent, or land, this law won't help you. [s3] The orders are approved outside the state, [s4] and they're filled from outside the state. [s5] And it only blocks a tax on net income. It has nothing to do with sales tax, or with a tax on your total receipts.

## Four trips across the line (map)

```screen
# Asking is safe, and working is not
svg h=600
<path d="M560 0c-22 40 22 80 0 120s22 80 0 120s22 80 0 120s22 80 0 120s22 80 0 110" fill="none" stroke="var(--text)" stroke-width="4" />
<text x="0" y="36" font-weight="500">State A</text><text x="620" y="36" font-weight="500">State B</text>
<g><icon name="factory" x="80" y="256" size="96" /><text x="80" y="404" text-anchor="middle" font-weight="500">Kodiak</text></g>
<road y="130" from="200" to="516" data-at="m1" /><road y="130" from="620" to="900" data-at="m1" />
<g data-at="m1"><icon name="user-round" x="980" y="94" size="72" /><text x="1050" y="144">Asks for orders</text></g>
<text data-at="m1b" x="1680" y="144" text-anchor="end" font-weight="500">No income tax</text>
<road y="265" from="200" to="516" data-at="m2" /><road y="265" from="620" to="900" data-at="m2" />
<g data-at="m2"><icon name="truck" x="980" y="229" size="72" /><text x="1050" y="279">Shipping company</text></g>
<text data-at="m2b" x="1680" y="279" text-anchor="end" font-weight="500">No income tax</text>
<road y="400" from="200" to="516" data-at="m3" class="green" /><road y="400" from="620" to="900" data-at="m3" class="green" />
<g data-at="m3"><icon name="wrench" x="980" y="364" size="72" /><text x="1050" y="414">Repairs a canoe</text></g>
<text data-at="m3b" x="1680" y="414" text-anchor="end" font-weight="500" style="fill:var(--green-text)">Income tax</text>
<road y="535" from="200" to="516" data-at="m4" class="green" /><road y="535" from="620" to="900" data-at="m4" class="green" />
<g data-at="m4"><icon name="warehouse" x="980" y="499" size="72" /><text x="1050" y="549">Stores canoes there</text></g>
<text data-at="m4b" x="1680" y="549" text-anchor="end" font-weight="500" style="fill:var(--green-text)">Income tax</text>
```

Let's try it out. Kodiak makes canoes in State A, and it sells a lot of them in State B. [m1] It sends a salesperson across the line, to ask stores for orders. [m1b] That's protected. [m2] The canoes go out from State A with a shipping company. [m2b] That's still protected. [m3] Now it sends somebody to repair a canoe. That isn't asking for an order. It's a service, [m3b] and State B can tax Kodiak's income. [m4] Or it rents a warehouse in State B, so that it can deliver faster. [m4b] It's the same answer. And be careful, because it isn't only the repairs that get taxed. Once you've lost the protection, the state can tax its share of all of your income.

## Back to the gum (gum)

```screen
# Would you do it even without a salesperson?
table What Wrigley's people did | Part of asking for orders?
- @g1 Drove a company car, with free samples | @g1b Yes
- @g2 Trained the salespeople | @g2b Yes
- (hl@g3b) @g3 Replaced stale gum | @g3b No
- @g4 Sold some gum from the car | @g4b No
- @g5 Stored gum for doing that | @g5b No
```

So what about Wrigley? The Court asked a question that you can use on the exam. Is this just a part of asking for orders? Or is it something that the company would do anyway, even if it had no salespeople? [g1] A company car and free samples [g1b] are only there to help get orders, so they're fine. [g2] So is training the salespeople. [g2b] [g3] But a gum company wants old gum off the shelf, no matter who does it. [g3b] That's its own business reason. [g4] The same goes for selling gum right out of the car, which they did once in a while, [g4b] [g5] and for storing gum to do those things. [g5b] The company said that it was a tiny amount. But the Court put it all together, and said that it was enough.

## Now it's Kodiak's turn (try)

```screen
# Which of these can State B do?
[left 62]
table Kodiak, this year | State B
- @k1 What it does there | Asks for orders
- @k2 Canoes sold there | $700,000
- @k3 The state's line, for either tax | $500,000
list plain
- @q1 Tax Kodiak's income?
- @q2 Make Kodiak collect sales tax?
[right]
countdown
```

Now put it all together. [k1] This year, Kodiak only asks for orders in State B. It has no warehouse, and it doesn't do repairs. [k2] But it sells $700,000 of canoes to people there, [k3] and the state's line is $500,000. There are two questions. [q1] Can State B tax Kodiak's income? [q2] And can it make Kodiak collect sales tax from its customers? [stop] Stop the video here, and work it out. [pause 8]

## One no, and one yes (both)

```screen
# The same sales, and two answers
table | Income tax | Sales tax
- @a1 Is there nexus? | Yes | Yes
- @a2 Does the law protect it? | @a2b Yes | @a2c No
- (total) @a3 State B can | @a3b Not tax it | @a3c Make Kodiak collect
note @way South Dakota v. Wayfair, 2018 ;; A seller does not have to be in the state
```

[a1] Does Kodiak have nexus? Yes, for both, because it's over the line. [a2] Then look for protection. For the income tax, [a2b] it has it. All it does is ask for orders, for goods. [a3] So State B can't tax its income, [a3b] no matter how much it sells. But the law doesn't cover sales tax, [a2c] so State B can make Kodiak collect it. [a3c] That second part used to be different. For decades, a state couldn't make you collect its sales tax unless you were physically there. [way] Then South Dakota passed a law about sellers who weren't. It covered anyone with more than $100,000 of sales into the state, or at least 200 of them, in a year. Wayfair, the furniture website, had no employees and no real estate there. In 2018, the Supreme Court threw out the old rule, so being there isn't required anymore.

## If nobody collects it (use)

```screen
# The buyer owes what the seller did not collect
flow
- @u1 Is it for resale? | Yes > @u1a No tax now
- @u2 Did the seller collect sales tax? | Yes > @u2a Nothing more to pay
- @u3 (end) The buyer owes use tax, at the same rate
```

One last piece. What if the seller is too small to have nexus, so nobody collects the tax? Say that a hotel in State B buys $10,000 of desks from a tiny shop in another state. [u1] They aren't for resale. If they were, there'd be no tax until they're sold. [u1a] [u2] And the shop didn't collect anything. [u2a] [u3] So now the hotel owes the tax itself. It's called use tax, and it's at the same rate. If that's 6%, it owes $600.

## All of it on one screen (recap)

```screen
# Can that state tax you?
recap
- @r1 Is there a connection? | @r1b Being there, or selling enough
- @r2 Income tax, only asking for orders | @r2b Protected, for goods
- @r3 Anything more than asking | @r3b Not protected
- @r4 Sales tax | @r4b No protection at all
```

Here's the whole thing. [r1] First, is there a connection? [r1b] You can be there, or you can sell enough there. [r2] For income tax, if all you do is ask for orders, [r2b] and it's for goods, you're protected. [r3] If you do anything more, [r3b] you aren't. [r4] And for sales tax, [r4b] that law doesn't help you at all.

## Your turn (question)

Now you try one from the book. It has a furniture company, and four things that it might do in the next state. Three of them are safe. For each one, ask if it's just a way to get orders. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# One of them is a job, not a sale
answers
- @ok Sending technicians to install and repair customers' furniture
- @x1 Sending salespeople to solicit orders that are approved in Illinois ;; Asking for orders
- @x2 Shipping orders from Illinois to customers by common carrier ;; Filled from outside the state
- @x3 Advertising its furniture in Indiana newspapers and on radio ;; Another way to ask
```

It's the technicians. [ok] Installing and repairing furniture is a service, and it happens after the sale is over. So Bear isn't just asking for orders anymore, and it loses the protection. [x1] Sending salespeople, with the orders approved back home, is exactly what the law was written for. [x2] Shipping from Illinois is fine, too, because the orders are filled from outside the state. [x3] And an ad is just one more way to ask for an order.

## Where to go next (outro)

So look at what they do in the state, and not only at how much they sell. [links] The full chapter is free on cpabear.com, along with practice questions. [next] In the next video, a company does business in a few states, and every one of them can tax it. So which state gets the rent, the interest, and the profit on a sale? [date] See you there.
