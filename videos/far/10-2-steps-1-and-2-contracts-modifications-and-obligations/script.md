---
number: 10.2
title: Steps 1 and 2: contracts, // modifications, and obligations
subtitle: One word decides most of it: distinct
bear: checklist
links: Revenue Recognition: the chapter, practice questions, and simulations
question: MCQ-FAR-00509
---

## The hotel wants a better price (hook)

```screen
# Halfway through, the hotel wants 20 more
stack max=120 Kodiak Corp.'s order for coffee makers
- @done dark 60 60 ;; Delivered, at $100 each
- @left gray 40 40 ;; Still to deliver, at $100
- @more green 20 20 ;; New, at $70
eq @q Revenue on the next one? | @ans! [g:**$90**]
list tight
- (x@none) @opt1 $100, the old price
- (x@none+0.1) @opt2 $70, the new one
```

Kodiak Corp. supplies hotels, and one of them orders 100 coffee makers at $100 each. [done] Kodiak has delivered 60 of them when the hotel calls. [left] It still wants the other 40. [more] It also wants 20 more, but only if they're $70 each. Kodiak says yes. [q] So how much revenue does it record on the next coffee maker? [opt1] $100, the old price? [opt2] $70, the new one? [none] Neither. [ans] It's $90. [title] In this video, you'll see where that comes from, and you'll learn to take a bundle apart. That's the hard part of steps one and two, and most of it comes down to one word.

## How many promises? (bundle)

```screen
# One price, but how many promises?
stack max=3 Kodiak's laundry deal for the hotel
- @a1 gray 1 Laundry machine
- @a2 gray 1 Installation
- @a3 gray 1 Two years of maintenance
text @test A promise is **distinct** when it passes both tests:
buckets
- @own Useful on its own ;; Or with things that are easy to get
- @apart Separate in this contract ;; Not an input to something bigger
--- @routine
# The same invoice, but a different count
stack @routine max=3 Kodiak plugs the machine in ;; @n3 3 obligations
- gray 1 Laundry machine
- gray 1 Installation
- gray 1 Two years of maintenance
stack @custom max=3 Kodiak rebuilds the machine to fit the room ;; @n2 2 obligations
- @b1 green 2 Machine and installation ;; One combined item
- @b2 gray 1 Two years of maintenance
note @rule Look at what the work does ;; Do not count the lines on the invoice.
```

We'll start with step two, because step one needs the same idea. The hotel also buys a laundry deal from Kodiak, for one price. [a1] There's a machine, [a2] the installation, [a3] and two years of maintenance. How many promises is that? You saw the two tests in the last video. [test] A promise is distinct [own] when the customer can benefit from it on its own, or with things that are easy to get, [apart] and when it's separate from the other promises in the contract. Now, the facts matter. [routine] Say that the installation is routine. Kodiak plugs the machine in, and other companies could do that just as well. [n3] Then all three are distinct, so Kodiak has three performance obligations. [custom] Change one fact. The laundry room is an odd shape, so Kodiak has to rebuild the machine to fit. The hotel isn't buying a machine and some labor anymore. It's buying [b1] one machine that works in that room, and the installation is an ingredient. So those two become one obligation. [b2] The maintenance is still separate, [n2] and that makes two. [rule] The invoice looks exactly the same. So don't count its lines. Ask what the work does.

## Is shipping a promise? (shipping)

```screen
# Shipping: whose machine is on the truck?
[left 50]
cap @f1 FOB destination
timeline 0..10 pad=90
- @f1 span gray 0..10 Kodiak's machine
- 0 Dock
- 10 Hotel
text @f1b Shipping is a **cost**, not a promise
[right]
cap @f2 FOB shipping point
timeline 0..10 pad=90
- @f2 span green 0..10 The hotel's machine
- 0 Dock
- 10 Hotel
text @f2b Shipping is a **service** for the hotel
small @elect Kodiak may elect to treat it as a cost instead
```

What about shipping? Ask whose machine is on the truck. [f1] Under FOB destination, the hotel gets control when the machine arrives. So on the road, Kodiak is moving its own machine. [f1b] That's just part of keeping its promise, so shipping is a cost. [f2] Under FOB shipping point, the hotel gets control at Kodiak's dock. Now Kodiak is moving somebody else's machine. [f2b] That's a service for the customer, so it's a promise of its own. [elect] But there's a shortcut. Kodiak can elect to treat that shipping as a cost, too. So on the exam, find the moment that control passes, and look at whether the shipping comes before it or after.

## Two papers, one deal (combine)

```screen
# Two papers, but only one deal
[left 42]
doc Contract 1 ;; Monday
- @mon Laundry machine | $2,000
doc Contract 2 ;; Thursday
- @thu Maintenance | $18,000
[right]
text @same Same customer, at about the same time, and **any one** of these:
list numbers
- @c1 Negotiated as a package, with one goal
- @c2 ==@hit The price of one depends on the other==
- @c3 Together, they make a single obligation
eq @one! One contract, | @one! **$20,000**
```

Now step one. You already know the five tests for a contract. The next question is how many contracts there are. [mon] Say that on Monday, Kodiak sells the hotel that laundry machine for $2,000, when anyone else would pay $15,000. [thu] On Thursday, it sells the maintenance for $18,000, when it's normally $5,000. Neither price makes sense alone. [same] So look at them together. If they're with the same customer, at about the same time, combine them when any one of three things is true. [c1] They were negotiated as a package, with one goal. [c2] The price of one depends on the other. [c3] Or the promises in them make up a single performance obligation. [hit] Here, the price of the machine clearly depends on the maintenance. [one] So it's one contract, for $20,000, and in step four, that price gets split fairly.

## When the contract changes (change)

```screen
# When the order changes, ask two questions
flow
- @q1 Are the added goods distinct, // at their standalone selling price? | @y1 Yes > **Separate contract** ;; The old one stays as it was
- @q2 Is what is left to deliver distinct // from what was delivered? | @y2 Yes > **Prospective** ;; A new contract for what is left
- @catch (end) Cumulative catch-up ;; Adjust the revenue on the old contract
```

Now let's go back to the coffee makers. The hotel changed the order halfway through, and that's called a contract modification. Two questions tell you what to do. [q1] First, is the customer adding something distinct, and paying its full price? By that, I mean what it sells for on its own. [y1] If so, the extra order is a separate contract, and the old one stays as it was. [q2] If not, look at everything that's left to deliver. Is it distinct from what's already been delivered? [y2] If it is, act as if the old contract ended, and a new one starts now, for all that's left. That's the prospective method. [catch] And if it isn't distinct, there's no clean place to start over. So you stay in the old contract, and adjust its revenue with a catch-up.

## Two prices, two answers (prices)

```screen
# At $95, the new ones stand alone
stack max=120 What if the hotel had paid the standalone price?
- dark 60 60 ;; Delivered, at $100 each
- @f40 gray 40 40 ;; At $100 each
- @f20 green 20 20 ;; At $95
list
- (v@fair) @fair The 20 are distinct
- (v@full) @full They are at their standalone price
text @sep So they are a **separate contract**
--- @low
# At $70, pool everything that is left
stack @each max=120 Each one is distinct, so start over with what is left
- @past dark 60 60 ;; Delivered, still at $100 each
- @avg! green 60 60 ;; Left to deliver, at $90 each
table tight
- @l40 Old contract: 40 at $100 | $4,000
- @l20 New ones: 20 at $70 | 1,400
- (total) @pool 60 left to deliver | $5,400
eq @avg2 $5,400 ÷ 60 | **= $90 each**
```

When the hotel calls, Kodiak sells that coffee maker to anyone for $95. Suppose the hotel had agreed to that. [fair] The new ones are distinct, [full] and they're at full price, [sep] so they'd be a separate contract. [f40] Kodiak would record $100 for each of the 40, [f20] and $95 for each of the 20. [low] But the hotel only paid $70. That isn't what 20 coffee makers sell for. It's a favor on the whole order, so the 20 can't stand alone. Go to the second question. [each] Each coffee maker is distinct from the ones before it, so Kodiak starts over with everything that's left. [l40] There's $4,000 still to come on the 40, [l20] plus $1,400 on the 20. [pool] That's $5,400. [avg2] Over 60 coffee makers, it's $90 each. [avg] There's the number from the beginning. [past] And the first 60? They stay at $100. Prospective means that you never go back.

## When you do go back (catchup)

```screen
# A half-built kitchen cannot start over
table A custom kitchen for the hotel | Before | After the change
- @p Price | $100,000 | @p2 $120,000
- @d Work done | 50% | @d2 45%
- (total) @r Revenue to date | $50,000 | @r2 $54,000
text @stuck The rest of the kitchen is **not distinct** from the part that is built
eq @adj $54,000 - $50,000 | **= $4,000 more revenue today**
```

So when do you go back? Kodiak is also building the hotel a custom kitchen. Every part goes into one finished kitchen, so it's one obligation. [p] The price is $100,000. [d] Half the work is done, [r] so Kodiak has recorded $50,000. Then the hotel asks for a bigger layout. [p2] The price goes up to $120,000. [d2] And measured against the bigger job, the work is only 45% done. [stuck] The rest of the kitchen isn't distinct from the part that's built, so Kodiak can't treat it as a new contract. It refigures the whole thing. [r2] 45% of $120,000 is $54,000. [adj] It already has $50,000, so it records the other $4,000 today. That's the cumulative catch-up.

## The whole thing on one screen (recap)

```screen
# Is it distinct? Follow the answer
recap
- @r1 A promise that is distinct | @r1b Its own obligation
- @r2 Promises that make one item | @r2b One obligation
- @r3 Added goods, at their full price | @r3b Separate contract
- @r4 Added goods, at any other price | @r4b New contract for all that is left
- @r5 More of the same project | @r5b Catch up today
```

Here it is on one screen. [r1] A promise that's distinct [r1b] is its own obligation. [r2] Promises that go into one item [r2b] are a single obligation. [r3] When a customer adds distinct goods at their full price, [r3b] that's a separate contract. [r4] At any other price, [r4b] pool everything that's left, and start over. [r5] And when the change is part of the same project, [r5b] catch up today. The exam gives you the standalone price for a reason, so compare it with the price of the added goods first.

## Your turn (question)

Now you try one from the book. Kodiak Corp. sells another machine, and it comes with a few extras. You're counting the performance obligations. So take them one at a time, and ask if each one is distinct. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# Kodiak has 3 performance obligations
[left 56]
table fit In the deal | Its own promise?
- @a1 Machine | Yes
- @a2 Installation | Yes
- @a3 Maintenance | Yes
- @a4 Warranty | No
- @a5 Shipping | No
- (double) @ok Obligations | 3
[right]
answers
- @w1 1 ;; Treats it all as one item
- @w2 2 ;; Joins the first two
- @ok 3
- @w3 4 ;; Adds the warranty or the shipping
```

[a1] The machine is a promise of its own. [a2] The installation is routine. It doesn't change the machine, and other companies could do it, so it's distinct, too. [a3] The same goes for the maintenance. [a4] The warranty only says that the machine will work, so Kodiak accrues its cost, as Polar did for the phone in 10.1. [a5] And under FOB destination, Kodiak is moving its own machine, so shipping is a cost. [ok] That leaves three. Now the wrong answers. [w1] One would be right only if everything went into a single combined item. [w2] Two joins the installation to the machine, and that works only when the installation changes the machine. [w3] And four counts the warranty, or the shipping, as one more promise.

## Where to go next (outro)

That's steps one and two. [links] The full chapter is free on cpabear.com, along with practice questions and simulations. [next] In the next video, we'll take one contract with bonuses, rebates, and a payment going the wrong way, and find its real price. [date] See you there.
