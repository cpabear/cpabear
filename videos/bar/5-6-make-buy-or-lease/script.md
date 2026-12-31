---
number: 5.6
title: Make, buy, or lease: // only what differs
subtitle: Some costs stay, no matter what you choose
bear: bicycle
question: MCQ-BAR-00316
---

## Three dollars cheaper (hook)

```screen
# Save $3 on every seat?
[left 50]
image canoe-rack 1:1 w=440
[right]
table One kayak seat | Cost
- @m Make it ourselves | $17
- @b Buy it from a supplier | $14
- (total) @s Saved on each one | $3
eq @t $3 × 20,000 seats | @t2 **= $60,000?**
```

Moon Bear Outdoors builds kayaks, and it makes its own seats. [m] Each seat costs $17. [b] Then a supplier calls. It'll sell the same seat for $14. [s] That's $3 cheaper, [t] and Moon Bear needs 20,000 of them a year. [t2] So it could save $60,000. Easy, right? Moon Bear signs the deal, and at the end of the year, its profit is $40,000 lower. Nobody lied about the price, and nobody added wrong. [title] In this video, we'll find out where that $100,000 went. Then we'll use the same idea to choose between leasing a truck and buying one.

## What's inside the $17 (inside)

```screen
# Five of the $17 will not go away
table left Cost of making one seat | Amount | If Moon Bear stops
- @a Fabric and foam | $4 | @a2 Goes away
- @b Labor | $5 | @b2 Goes away
- @c Variable overhead | $2 | @c2 Goes away
- @d The seat supervisor | $1 | @d2 Goes away
- (hl@h) @e Rent and insurance on the factory | $5 | @e2 Stays
```

In FAR, a product's cost included all of the factory's overhead, because the balance sheet needs it. That's the $17. But a decision needs something else. It needs to know which costs would go away. So let's open it up. [a] There's $4 of fabric and foam. If Moon Bear stops making seats, [a2] it stops buying fabric. [b] Labor is 5, [b2] and that goes away, too. [c] So does $2 of variable overhead, [c2] like the power for the sewing machines. [d] There's one supervisor who only looks after seats. That's a fixed cost, [d2] but the job ends if the seats do. [e] And then there's $5 for rent and insurance. [e2] The landlord doesn't care who makes the seats. [h] Moon Bear pays that either way, and on 20,000 seats, it's $100,000 a year. There's our missing money. So don't sort them into fixed and variable. Sort them into goes away, and stays.

## Two columns, side by side (side)

```screen
# Without the part that stays, making is cheaper
svg h=570
<g data-at="same" data-fx="fade"><rect x="330" y="390" width="300" height="108" fill="var(--track)" opacity="0.5" /><rect x="1050" y="390" width="300" height="108" fill="var(--track)" opacity="0.5" /></g>
<g data-at="mk"><column x="330" y="122" width="300" height="264" class="green" /></g>
<g data-at="by"><column x="1050" y="78" width="300" height="308" class="gray" /></g>
<path d="M200 500H1480" stroke="var(--text)" stroke-width="3" />
<g data-at="same" data-fx="fade"><text x="480" y="458" text-anchor="middle" class="ax">$5</text><text x="1200" y="458" text-anchor="middle" class="ax">$5</text><text x="840" y="458" text-anchor="middle" class="ax">The same in both</text><text x="480" y="552" text-anchor="middle">Make</text><text x="1200" y="552" text-anchor="middle">Buy</text></g>
<g data-at="mk" data-fx="fade"><text x="480" y="103" text-anchor="middle">$12</text></g>
<g data-at="by" data-fx="fade"><text x="1200" y="59" text-anchor="middle">$14</text></g>
```

So let's put the two choices next to each other. [same] Down at the bottom, there's the $5 of rent and insurance. It's under both of them, so it can't help you choose. Leave it out. [mk] On top of that, making a seat costs 4, plus 5, plus 2, plus 1. That's $12. [by] And buying one costs $14. So buying isn't $3 cheaper. It's $2 more. Times 20,000 seats, and there's the $40,000. The $17 was a real number. It just answered a different question.

## What else could that room do? (rent)

```screen
# Unless the empty room can earn something
[left 66]
stack max=15 Make the seat: $15
- @m gray 12 $12 ;; Costs that go away
- @r gray 3 $3 ;; Rent given up
stack max=15 Buy the seat: $14
- @b green 14 $14 ;; The supplier's price
note @hi The most that Moon Bear should pay ;; @hi2 $15 a seat, where the two are equal
[right]
image working-capital-pipes 1:1 w=380
```

Now let's change one thing. [m] Making a seat still costs $12. But if Moon Bear stops, there's a big empty room, and say that the shop next door would rent it for $60,000 a year. Does that belong here? Ask what changes. If Moon Bear keeps making seats, it never gets that rent. So making seats costs $60,000 more than we thought. Spread it over 20,000 seats, [r] and that's $3 each. It's called an opportunity cost. Nobody sends you a bill for it, but it counts. So making is really $15, [b] and buying is 14. Now buying wins. [hi] And that gives you the most that Moon Bear should ever pay a supplier. [hi2] At $15, the two are the same. The exam likes to ask for that number. Before you sign, though, ask a few things that aren't in dollars. Are the seats any good? Will they come on time? And who do you call if they don't?

## Lease a truck, or buy it? (lease)

```screen
# Two ways to get the same truck
table left | Lease | Buy
- @p What it pays | @p1 $32,000 a year, for 3 years | @p2 $90,000 today
- @t What it deducts | @t1 The payments | @t2 $30,000 of depreciation a year
- @e At the end | @e1 The truck goes back | @e2 The truck is worn out
note @rate Bring both to today at 6% ;; @rate2 The loan costs 8%, less the tax that it saves
```

Moon Bear also needs a truck, and it can lease one or buy one. It'll drive the same roads either way, so the only thing to compare is the cost. [p] [p1] The lease is $32,000 at the end of each year, for three years. That's $96,000 in all. [p2] The truck costs $90,000. So, buy it? Not yet. We haven't looked at the tax, or at the dates. [t] With a lease, [t1] the payments are deductible. [t2] If Moon Bear owns the truck, it deducts the depreciation. [e] At the end, [e1] a leased truck goes back, [e2] and this one would be worn out anyway. [rate] So we bring both of them to today, but at what rate? If Moon Bear doesn't lease, it borrows. So a lease takes the place of a loan, and we use the cost of that loan. [rate2] It's 8%, or 6% after tax.

## The lease wins, by a little (pv)

```screen
# The lease costs less in today's dollars
[left 50]
table Lease | Amount
- @a Payment | $32,000
- @b After tax, × 75% | $24,000
- (total) @c × 2.673012 | $64,152
[right]
table Buy | Amount
- @d Price | $90,000
- @e Tax saved each year | $7,500
- @f × 2.673012 | (20,048)
- (total) @g Cost today | $69,952
[full]
note @loan Where is the loan? ;; @loan2 At 6%, its payments after tax are worth exactly the $90,000 borrowed
```

Start with the lease. [a] $32,000 a year. [b] After the tax savings, that's $24,000. [c] Multiply by the factor for three years at 6%, and the lease costs $64,152 today. [d] The truck is $90,000. [e] Each year, $30,000 of depreciation saves 25%, so that's $7,500. [f] In today's dollars, the savings are about $20,000. [g] So buying costs $69,952. The lease wins, by almost $6,000, even though its payments add up to more. [loan] And if you're wondering what happened to the loan payments, they're already in there. [loan2] When you discount them at the rate of the loan itself, after tax, you just get the $90,000 back. So don't add interest on top.

## What if the truck is worth something? (try)

```screen
# Now the truck can be sold
[left 58]
table | Amount
- @f1 Sale price at the end of Year 3 | $12,000
- @f2 Tax on the sale | 25%
- @f3 One payment in 3 years, at 6% | 0.839619
- @f4 Cost of leasing | $64,152
- @f5 Cost of buying, before the sale | $69,952
[right]
countdown Lease or buy?
image sublease 1:1 w=290
--- @done
# Now buying wins
[left 68]
columns h=440 $ max=80000
- @l Lease | 64152
- @b0 Buy, with no sale | 69952
- @b1 green Buy, then sell | 62395
eq @s $12,000 × 75% × 0.839619 | @s2 **= $7,557 back**
[right]
image sale-leaseback-building 1:1 w=380
```

Let's see how close that was. [f1] Say that the truck isn't worn out after all. Moon Bear can sell it for $12,000 after three years, [f2] and the whole $12,000 is taxed. [f3] Here's the factor for one payment. [f4] [f5] Lease or buy? [stop] Stop the video here, and work it out. [pause 8] [done] [l] The lease doesn't change. It's still 64. [b0] Buying was almost 70. [s] Now take the $12,000, keep 75% of it, and bring it back three years. [s2] That's $7,557. [b1] Buying drops to $62,395, and it wins. Only the owner gets to sell the truck. So when a question gives you a value at the end, it belongs on the buying side.

## Ask what goes away (recap)

```screen
# Ask what goes away
recap
- @k1 The same in both choices | @k1b Leave it out
- @k2 Fixed, but it would go away | @k2b Count it
- @k3 Rent that you give up | @k3b Add it to the cost of making
- @k4 Lease or buy | @k4b Cash and rate, both after tax
- @k5 Value at the end | @k5b Only the buyer gets it
```

So, make, buy, or lease, it's the same habit. [k1] If a cost is the same in both choices, [k1b] leave it out. [k2] If it's fixed, but it would go away, [k2b] count it. [k3] If you'd be giving up rent, [k3b] add it to the cost of making. [k4] For a lease, use cash after tax, [k4b] and the rate on the loan after tax. [k5] And anything left at the end [k5b] belongs to whoever bought it.

## One from the book (question)

Here's one from the book. Sloth Security is leasing some vans, and you need only the cost of the lease. There are two factors in the question. The tax rate has to change two things, not one. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# The lease costs $129,941 today
[left 52]
table Sloth's vans | Amount
- @a Yearly payment | $50,000
- @b After tax, × 75% | $37,500
- @c Rate after tax, 8% × 75% | 6%
- @d Factor, 4 years at 6% | 3.465106
- (total) @e Cost today | $129,941
[right]
answers
- @x1 $124,205 ;; Uses the 8% factor
- @ok $129,941
- @x2 $165,606 ;; No tax at all
- @x3 $173,255 ;; Payment before tax
```

[a] The payment is $50,000. [b] After tax, it's $37,500. That's the first thing that the tax changes. [c] The second is the rate. 8% is really 6. [d] So use the 6% factor, [e] and [ok] you get $129,941. [x1] $124,205 has the right payment, with the wrong factor. [x2] $165,606 forgets the tax in both places. [x3] And $173,255 fixes the rate, but not the payment. If one of them is after tax, they both have to be.

## Where to go next (outro)

The next time you see a cheaper price, ask which costs would really go away. [links] The full chapter is free on cpabear.com, along with practice questions and a simulation on decisions like these. [next] In the next video, we'll open a full simulation. A company has been buying its tent poles, and it wants to know if it should make them. There are two machines that could do it, and each one wins on something. [date] See you there.
