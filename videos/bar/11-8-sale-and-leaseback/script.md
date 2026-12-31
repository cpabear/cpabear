---
number: 11.8
title: Sell the building and stay in it
subtitle: A sale, or a loan with a building in it?
bear: high-five
links: Leases: the chapter, its practice questions, and a simulation
---

## Sold on Monday (hook)

```screen
# Sold on Monday, and still there on Tuesday
[left 46]
image sale-leaseback-building 1:1 w=440
[right]
table Polar's headquarters
- @a Price, paid in cash | $500,000
- @b On the books | $300,000
- @c Gain | ?
```

On Monday, Polar Inc. sells its headquarters. [a] The buyer pays $500,000 in cash, and gets the title. [b] The building was on Polar's books for $300,000. And on Tuesday morning, everybody at Polar comes to work, in the same building, at the same desks. Nobody has packed a box. So what happened on Monday? Did Polar sell a building? [c] Then there's a gain of $200,000. Or did it borrow $500,000, and give the bank a building to hold? Then there's no gain at all. [title] In this video, we'll find out which one it is, and then we'll change the price, and see what the gain does.

## Two deals at once (deal)

```screen
# Two deals on the same day
svg h=560
<building x="60" y="40" width="340" height="360" /><text x="230" y="470" text-anchor="middle" font-weight="500">Polar</text><text x="230" y="522" text-anchor="middle" class="ax">Seller-lessee</text>
<building x="1280" y="40" width="340" height="360" /><text x="1450" y="470" text-anchor="middle" font-weight="500">Kodiak</text><text x="1450" y="522" text-anchor="middle" class="ax">Buyer-lessor</text>
<g data-at="t" data-fx="fade"><text x="840" y="46" text-anchor="middle">Title</text></g><road y="86" from="470" to="1210" data-at="t" />
<g data-at="m" data-fx="fade"><text x="840" y="196" text-anchor="middle" font-weight="500">$500,000 today</text></g><road y="236" from="1210" to="470" class="green" data-at="m" />
<g data-at="r" data-fx="fade"><text x="840" y="346" text-anchor="middle">$40,000 a year, for 5 years</text></g><road y="386" from="470" to="1210" data-at="r" />
```

There are really two deals here, on the same day. First, the sale. [t] The title goes to Kodiak Partners, [m] and $500,000 comes back. That's just what the building is worth. Then, the lease. [r] Polar rents the whole building back for 5 years, at $40,000 a year. This is called a sale and leaseback. Polar is the seller, and the lessee. Kodiak is the buyer, and the lessor. Why would anybody do this? Polar gets a lot of cash, and it never has to move.

## Did the buyer get control? (control)

```screen
# It is a sale only if Kodiak controls the building
flow
- @q1 Is the leaseback a finance lease? | Yes > Not a sale | No
- @q2 Can Polar buy it back? | Yes > Usually not a sale | No
- @q3 (end) It is a sale
```

So is the first deal a real sale? You know the test from revenue, in FAR. It's a sale if the buyer gets control. Two things can stop that. [q1] One is the leaseback itself. If it's a finance lease, then Polar has nearly bought the building back, so it never let go. [q2] The other is an option to buy the building back. If Polar can take it back whenever it likes, Kodiak doesn't really control it. There's one exception. The option's fine if the price is whatever the building is worth on that day, and there are plenty of similar assets on the market. A building's hard to replace, so don't count on that one. [q3] If neither of those stops it, it's a sale.

## Polar's leaseback (test)

```screen
# The leaseback is an operating lease
stack max=100 Life: 25 years
- @t1a green 20 5 years ;; 20%
- @t1a (hatch) 80
- (mark) @t1 75 75%
stack max=100 Value: $500,000
- @v green 34 $168,495 ;; 34%
- @v (hatch) 66
- (mark) @t2 90 90%
text @f $40,000 × 4.212364 = $168,495
```

So test the leaseback, the way you'd test any lease. [t1] The building has 25 years left, and Polar's staying for 5. [t1a] That's 20%, a long way from 75. [t2] Then the present value, and the benchmark there is 90%. Polar pays $40,000 at the end of each year, [f] and at 6%, the factor for 5 years is 4.212364. [v] So that's $168,495, or 34% of the building. And there's no transfer at the end, no option to buy, and nothing special about the building. So it's an operating lease. Polar can't buy it back. Kodiak has control, and this is a sale.

## The entries (entries)

```screen
# The building goes, and the full gain stays
[left 50]
journal The sale
- @a Dr Cash | 500,000
- @b Cr Building | 300,000
- (hl@c+0.6) @c Cr Gain | 200,000
[right]
journal The lease
- @d Dr Right-of-use asset | 168,495
- @e Cr Lease liability | 168,495
[full]
note @f Every year after that ;; Lease expense of $40,000
```

Now the entries. [a] Cash comes in for $500,000. [b] The building leaves, at $300,000. [c] And the difference is a gain of $200,000. Polar takes all of it, right now. You might remember an older rule that spread the gain over the lease. That one's gone. Then record the lease, like any other. [d] There's a right-of-use asset of $168,495, [e] and a lease liability for the same amount. [f] And because it's an operating lease with level payments, the lease expense is $40,000 a year. So the balance sheet had a building on it. Now it has cash, and a small right to use the building for 5 years.

## What if the price is too high? (high)

```screen
# The extra $60,000 is a loan
[left 66]
stack max=560000 Kodiak pays $560,000
- @b gray 300000 $300,000 ;; Book value
- @g green 200000 $200,000 ;; Gain
- @x dark 60000 $60,000 ;; Loan
[right]
image city-bond 1:1 w=380
--- @j1
# So the gain does not move
[left 66]
journal The sale, at $560,000
- @j1 Dr Cash | 560,000
- @j1 Cr Building | 300,000
- @j2 Cr Financial liability | 60,000
- (hl@j3+0.6) @j3 Cr Gain | 200,000
[right]
image working-capital-pipes 1:1 w=380
```

Now change one fact. The building's still worth $500,000, but Kodiak pays $560,000. Is the gain $260,000? Ask yourself why anybody would pay $60,000 too much. Kodiak isn't giving it away. It'll get that money back, in rent that's higher than it should be. So Polar has borrowed it. [b] The first $300,000 covers the building's carrying amount. [g] From there up to the fair value is the gain, $200,000, the same as before. [x] And the $60,000 on top is a loan. [j1] So here's the entry. The cash is $560,000, and the building goes out at $300,000. [j2] The $60,000 is a financial liability, [j3] and the gain doesn't move.

## You try the low price (low)

```screen
# What if Kodiak pays only $470,000?
[left 58]
table Polar's headquarters
- @a Price | $470,000
- @b Fair value | $500,000
- @c Carrying amount | $300,000
list numbers
- @g1 How much is the gain?
- @g2 What happens to the $30,000?
[right]
countdown
image forecast-hedge-shield 1:1 w=290
```

You try the other direction. [a] This time, Kodiak pays only $470,000. [b] The building is still worth $500,000, [c] and it's still on the books for $300,000. [g1] What's Polar's gain? [g2] And there's $30,000 that Polar didn't get. Where does that go? [stop] Stop the video here, and work it out. [pause 8]

## Rent, paid in advance (prepaid)

```screen
# Polar has paid $30,000 of rent early
[left 62]
journal The sale, at $470,000
- @a Dr Cash | 470,000
- @b Dr Right-of-use asset | 30,000
- @c Cr Building | 300,000
- (hl@d+0.6) @d Cr Gain | 200,000
[right]
note @w Why would you sell for less? ;; Because the rent will be lower
image cash 1:1 w=310
```

Why would Polar sell a building for $30,000 less than it's worth? [w] Because it's getting something for that. The rent will be lower. So it's really paid $30,000 of rent, before the lease even starts. [a] The cash is $470,000. [b] The $30,000 goes into the right-of-use asset, on top of what the lease puts there. [c] The building goes out at $300,000. [d] And the gain is $200,000. Again. So here's the thing to remember. The gain is always fair value, less carrying amount. The price only tells you if there's a loan on one side, or prepaid rent on the other.

## When it is not a sale (failed)

```screen
# If it is not a sale, it is a loan
[left 62]
journal Not a sale
- @a Dr Cash | 500,000
- @b Cr Financial liability | 500,000
[right]
list plain
- @c The building ;; Stays, and depreciates
- @d The rent ;; Interest, and paying back the loan
- @e The gain ;; There is none
image bond 1:1 w=310
```

And what if the first deal isn't a sale? Say that Polar could buy the building back for a fixed price. Then Kodiak never got control, and Polar's just borrowed $500,000. [a] Debit cash, [b] and credit a financial liability for all of it. [c] The building stays on Polar's books, and Polar keeps depreciating it. [d] What the contract calls rent is really a loan payment, so it's part interest, and part paying back the loan. [e] And there's no gain, because nothing was sold. Kodiak's books are the mirror image. It has a receivable, and no building.

## All four, side by side (recap)

```screen
# The price moves, but the gain does not
table The deal | Cash | Gain | And
- @r1 At fair value | $500,000 | $200,000 | Nothing else
- @r2 Above it | 560,000 | $200,000 | A $60,000 loan
- @r3 Below it | 470,000 | $200,000 | $30,000 of prepaid rent
- @r4 Not a sale | 500,000 | $0 | A $500,000 loan
```

Here are all four of Polar's Mondays. [r1] At fair value, the gain is $200,000. [r2] If the price is above fair value, it's the same gain, and the extra is a loan. [r3] If the price is below, it's the same gain, and the missing part is prepaid rent. [r4] And if it isn't a sale, there's no gain, and all of the cash is a loan. So always settle two things before you compute anything. Did the buyer get control? And what's the building worth?

## One from the book (question)

Here's one from the book. Panda sells a warehouse, and leases it back. The buyer gets the title, there's no option to buy it back, and it's an operating lease, so you know that it's a sale. But look at the price, and then look at the fair value. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# Start from the fair value, not the price
[left 50]
table The warehouse
- @w Fair value | $1,000,000
- @b Carrying amount | 700,000
- (total) (hl@g+0.6) @g Gain | $300,000
- (quiet) @x Extra, a loan | 100,000
[right]
answers
- @x1 $0 ;; Only if it were not a sale
- @x2 $80,000 ;; Spreads the gain over 5 years
- @ok $300,000
- @x3 $400,000 ;; Starts from the price
```

[w] The warehouse is worth $1,000,000, [b] and it's on the books for $700,000. [g] [ok] So the gain is $300,000. [x] The other $100,000 is what Kodiak paid on top of the fair value, and that's a loan. [x3] $400,000 is what you get if you start from the price, so the loan ends up in the gain. [x2] $80,000 takes that same $400,000, and spreads it over the 5 years of the lease. The old rules did something like that. [x1] And $0 would be right if this weren't a sale, but it is.

## Where to go next (outro)

So what happened on Monday? Look for control first, and then compare the price with what the building's worth. [links] The full chapter is free on cpabear.com, along with practice questions, and a simulation where you classify the leaseback and write the entries. [next] In the next video, we'll sit on the lessee's side again, with the whole contract in front of us, and we'll decide which clauses go into the liability. [date] See you there.
