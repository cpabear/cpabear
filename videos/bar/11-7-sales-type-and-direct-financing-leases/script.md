---
number: 11.7
title: Sales-type or direct financing: // profit now, or profit later
subtitle: One machine, two leases, and the same $28,500
bear: coins
links: Leases: the chapter, its practice questions, and a simulation
---

## Two leases, and two first days (hook)

```screen
# The same machine, and two first days
[left 44]
image server-room 4:3 ;; Two workers rolling one of two identical server racks off a loading dock, the other rack still wrapped beside them
[right]
table Leased to | Profit on day one
- @p Panda | @p1 $12,500
- @k Koala | @k1 $0
```

Grizzly builds server racks. This morning, two of them left the building, and they're identical. They cost the same to make, and they're leased for the same rent, for the same two years. [p] The one that went to Panda [p1] shows a profit of $12,500, before anybody has even plugged it in. [k] The one that went to Koala [k1] shows nothing. Did Grizzly make a bad deal with Koala? It didn't. It'll make exactly as much on both. [title] In this video, we'll do the entries for both leases, year by year, and you'll see where the second profit has been hiding.

## The deal (facts)

```screen
# One deal, signed twice
[left 56]
table Each rack
- @f1 What it cost to make | $87,500
- @f2 What it is worth | $100,000
- @f3 Rent, at each year-end | $50,000
- @f4 Term | 2 of 4 years
- @f5 Guaranteed at the end | $16,000
[right]
table The lease with | Who guarantees
- @g1 Panda | Panda
- @g2 Koala | An insurer
```

Here's the deal. [f1] Each rack cost Grizzly $87,500 to make, [f2] and it's worth $100,000. [f3] The customer pays $50,000 at the end of each year, [f4] for 2 years, and the rack would last 4. Then it goes back to Grizzly. [f5] And somebody guarantees that it'll be worth $16,000 on that day. There's only one difference. [g1] Panda makes that guarantee itself. [g2] Koala wouldn't, so an insurance company that isn't related to Grizzly does it.

## Which kind is each one? (kind)

```screen
# At 10%, the two pieces add up to fair value
stack max=100000 Present value: $100,000
- @r gray 86777 $86,777 ;; Two payments of $50,000
- @g green 13223 $13,223 ;; The $16,000 guarantee
- (mark) @r+1.5 90000 90%
table | The guarantee counts | So the lease is
- @pa Panda | At gate 1 | @pa2 Sales-type
- @ko Koala | At gate 2 | @ko2 Direct financing
```

First, what kind of lease is each one? The rate in this lease is 10%. [r] At that rate, the two payments are worth $86,777 today, a little under 87% of the rack. That isn't 90. [g] The guarantee is worth another $13,223, and together, they come to exactly $100,000. [pa] So with Panda, the customer's own guarantee counts right away. It's at 100%, [pa2] and it's a sales-type lease. [ko] With Koala, an outsider's guarantee doesn't count at the first gate. It does at the second, and Grizzly expects to be paid. [ko2] So that's direct financing.

## Panda: it is a sale (day1p)

```screen
# With Panda, Grizzly has made a sale
journal January 1, Year 1
- @a Dr Net investment in lease | 100,000
- @b Cr Inventory | 87,500
- (hl@c+0.8) @c Cr Selling profit | 12,500
```

So start with Panda, on January 1. If this is a sale, treat it like one. [b] The rack leaves inventory, at what it cost. [a] In its place, Grizzly has a net investment in the lease. That's the present value of everything it's going to get, $100,000. [c] And the difference is its profit, $12,500, right there on the first day. That's just what you'd have if Panda had bought the rack, and borrowed the money from Grizzly.

## Panda: then it earns interest (yearsp)

```screen
# After that, it is a loan at 10%
table Panda | Interest, 10% | Payment | Net investment
- @s January 1, Year 1 | | | $100,000
- @y1 Year 1 | @i1 $10,000 | @p1 $50,000 | @b1 60,000
- @y2 Year 2 | @i2 6,000 | @p2 50,000 | @b2 16,000
note @back It ends at $16,000 ;; The guaranteed value, and the rack comes back
```

From then on, it's like any loan. [s] Grizzly has $100,000 out, [y1] and at 10%, [i1] it earns $10,000 in Year 1. [p1] Panda pays $50,000. So $10,000 of that is interest, and the other $40,000 brings the balance down, [b1] to $60,000. [y2] In Year 2, 10% of that [i2] is $6,000, [p2] and another $50,000 comes in. [b2] What's left is $16,000. [back] That's not a mistake. It's exactly what Panda guaranteed. The rack comes back, and Grizzly moves the $16,000 from the net investment to equipment. So the interest was $16,000, and with the $12,500 on the first day, Grizzly made $28,500.

## Koala: the profit waits (day1k)

```screen
# With Koala, the profit stays in the net investment
stack max=100000 The rack is worth $100,000
- @n gray 87500 $87,500 ;; Net investment
- @d green 12500 $12,500 ;; Deferred profit
[left 60]
journal January 1, Year 1
- @a Dr Net investment in lease | 87,500
- @b Cr Inventory | 87,500
```

Now Koala. The rack is gone here, too, so it leaves inventory. But this time, Grizzly acts like a lender, and a lender doesn't get a profit for handing over the money. [d] So the $12,500 gets deferred. It doesn't get an account of its own that you'd see on the balance sheet. [n] It just makes the net investment smaller, $87,500 instead of $100,000. [a] So that's what you debit, [b] and that's what the rack cost. There's no profit anywhere in this entry.

## The rate has to go up (rate)

```screen
# A smaller balance, and the same cash
table Koala's lease | Cash | Worth at 10% | Worth at 20%
- @c Year 1, the rent | $50,000 | @t1 $45,455 | @r $41,667
- @e Year 2, the rent and the rack | 66,000 | @t1 54,545 | @r 45,833
- (total) (hl@r+1.5) @s Together | $116,000 | @t1 $100,000 | @r $87,500
```

So where does the profit go? The cash hasn't changed. [c] It's still $50,000 in Year 1, [e] and in Year 2, another $50,000, and a rack that's good for $16,000. [s] [t1] At 10%, all of that is worth $100,000 today. But on Koala's lease, Grizzly has only $87,500 on the books. If you put in less, and you get back the same, you're earning a higher rate. So you need the rate that makes this cash worth $87,500. On the exam, you'd expect to be given that. [r] Here, it's an even 20%. So the profit is hiding in the rate.

## Your turn: Koala's two years (try)

```screen
# Now do Koala's two years
table Koala | Interest, 20% | Payment | Net investment
- @s January 1, Year 1 | | | $87,500
- @y1 Year 1 | | $50,000 |
- @y2 Year 2 | | 50,000 |
countdown
--- @done
# The balance ends in the same place
table Koala | Interest, 20% | Payment | Net investment
- @done January 1, Year 1 | | | $87,500
- @a1 Year 1 | $17,500 | @a1p $50,000 | @a1b 55,000
- @a2 Year 2 | 11,000 | @a2p 50,000 | @a2b 16,000
note @tot Total interest: $28,500 ;; Panda's lease made $12,500 + $16,000, which is the same
```

You do this one. [s] Start with $87,500, and use 20%. [y1] What's the interest in Year 1, and what's left after the payment? [y2] Then do the same for Year 2. You already know where it has to end. [stop] Stop the video here, and work it out. [pause 8] [done] [a1] 20% of $87,500 is $17,500. [a1p] The payment is $50,000, so the other $32,500 comes off the balance, [a1b] and that leaves $55,000. [a2] 20% of that is $11,000. [a2p] [a2b] And it ends at $16,000, where it should. [tot] Now add up the interest. $17,500 and $11,000 is $28,500. That's the same as Panda's lease, to the dollar.

## Now, or later (compare)

```screen
# The same $28,500, at different times
svg h=600
<rect x="0" y="4" width="30" height="30" fill="var(--tint)" /><rect x="0" y="4" width="30" height="5" fill="var(--green)" /><text x="46" y="32">Profit</text><rect x="210" y="4" width="30" height="30" fill="var(--track)" /><rect x="210" y="4" width="30" height="5" fill="var(--quiet)" /><text x="256" y="32">Interest, at 10%</text>
<column x="0" y="199" width="200" height="221" class="green" data-at="d1" /><text data-at="d1" x="100" y="325" text-anchor="middle" font-weight="500">$12,500</text>
<text x="100" y="476" text-anchor="middle" class="ax">Day one</text>
<column x="240" y="243" width="200" height="177" class="gray" data-at="p1" /><text data-at="p1" x="340" y="347" text-anchor="middle">$10,000</text>
<text x="340" y="476" text-anchor="middle" class="ax">Year 1</text>
<column x="480" y="314" width="200" height="106" class="gray" data-at="p2" /><text data-at="p2" x="580" y="383" text-anchor="middle">$6,000</text>
<text x="580" y="476" text-anchor="middle" class="ax">Year 2</text>
<text data-at="d2" x="1100" y="400" text-anchor="middle">$0</text>
<text x="1100" y="476" text-anchor="middle" class="ax">Day one</text>
<column x="1240" y="243" width="200" height="177" class="gray" data-at="k1" /><text data-at="k1" x="1340" y="347" text-anchor="middle">$10,000</text>
<column x="1240" y="110" width="200" height="133" class="green" data-at="k1p" /><text data-at="k1p" x="1340" y="192" text-anchor="middle" font-weight="500">$7,500</text>
<text x="1340" y="476" text-anchor="middle" class="ax">Year 1</text>
<column x="1480" y="314" width="200" height="106" class="gray" data-at="k2" /><text data-at="k2" x="1580" y="383" text-anchor="middle">$6,000</text>
<column x="1480" y="225" width="200" height="89" class="green" data-at="k2" /><text data-at="k2" x="1580" y="285" text-anchor="middle" font-weight="500">$5,000</text>
<text x="1580" y="476" text-anchor="middle" class="ax">Year 2</text>
<path d="M0 421H680M1000 421H1680" stroke="var(--text)" stroke-width="3" />
<text x="340" y="546" text-anchor="middle" font-weight="500">Panda</text><text x="1340" y="546" text-anchor="middle" font-weight="500">Koala</text>
```

Here are the two leases, side by side. [d1] With Panda, the whole profit is there on day one. [p1] [p2] After that, there's only interest, $10,000 and then $6,000. [d2] With Koala, there's nothing on day one. But look at Year 1. Its interest is $17,500. [k1] $10,000 of that is what the lease would've earned anyway, [k1p] and $7,500 is profit coming in. [k2] In Year 2, it's $5,000 more. And $7,500 plus $5,000 is our $12,500. It was never lost. It was just late. And on the income statement, all of Koala's is called interest income.

## Three details (details)

```screen
# Three details that change the first entry
table | Sales-type | Direct financing
- @l A loss, not a profit | On day one | On day one
- @c Costs to get the lease | @c1 Expense, if there is a profit | @c2 In the net investment
- @u A residual with no guarantee | @u1 In the net investment | @u2 In the net investment
```

A few details can change that first entry. [l] What if the rack had cost more than it's worth? Then you have a loss, and a loss never waits. It goes to income on day one, in both kinds. [c] What if Grizzly pays a commission to get the lease? [c1] In a sales-type lease with a profit or loss, that's an expense, right away. [c2] In direct financing, it goes into the net investment. [u] And if you expect the rack to be worth something, but nobody guarantees it, [u1] [u2] its present value is still part of the net investment. You just haven't sold that piece, so you leave it out of the revenue and the cost.

## Both leases (recap)

```screen
# The same lease, except for the profit
recap
- @k1 The asset | @k1b Off the books, in both
- @k2 Sales-type | @k2b Profit on day one, then interest
- @k3 Direct financing | @k3b Profit deferred, so a higher rate
- @k4 Each year | @k4b Interest first, then the balance
- @k5 At the end | @k5b The balance is the residual
```

Let's put them together. [k1] The asset goes [k1b] off the books in both. [k2] In a sales-type lease, [k2b] the profit is there on day one, and you earn interest after that. [k3] In a direct financing lease, [k3b] the profit makes the net investment smaller, so the rate is higher. [k4] Every year, [k4b] take the interest first, and the rest of the payment brings the balance down. [k5] And when the lease is over, [k5b] what's left is the residual.

## One from the book (question)

Here's one from the book. Bear leases out equipment that's worth $15,000 more than its carrying amount, and an outsider guarantees the residual. The question tells you what kind of lease that makes it. So what happens to the $15,000? [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# The profit waits in the net investment
[left 44]
table Bear's equipment
- @f Fair value | $200,000
- @c Carrying amount | 185,000
- (total) @d Deferred profit | $15,000
[right]
answers
- @x1 Recognize it as selling profit ... ;; That is sales-type
- @x2 Recognize it as lease income evenly ... ;; That is operating
- @x3 Never recognize it, since the equipment ... ;; The equipment is off Bear's books
- @ok Defer it in the net investment ...
```

[f] The equipment's worth $200,000, [c] and it's on the books for $185,000. [d] So there's a profit of $15,000. In a direct financing lease, that profit is deferred. Bear's net investment starts at $185,000, and the $15,000 comes in over the term, as part of the interest. [ok] It's deferred, not lost. [x1] Taking it all at commencement is what you'd do for a sales-type lease. [x2] Taking it evenly, as lease income, is how an operating lease looks. [x3] And in an operating lease, the equipment would stay on Bear's books. Here, it's gone.

## Where to go next (outro)

So Grizzly didn't make a bad deal with Koala. It made the same deal, and it waits for its money. [links] The full chapter is free on cpabear.com, along with practice questions, and a simulation with a manufacturer's lease, start to finish. [next] In the next video, a company sells its own building on Monday, and on Tuesday, everybody's back at the same desk. [date] See you there.
