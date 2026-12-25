---
number: 6.2
title: Trading and available-for-sale // debt securities
subtitle: Same bond, same profit, different years
bear: balloons
question: MCQ-FAR-00009
links: Investments: the chapter, practice questions, and simulations
---

## One profit, two stories (hook)

```screen
# Panda buys a bond for $100,000
[left 52]
chart h=540 x=0..24 y=80000..110000:10000 $ xt="0 Bought, 12 Year 1 ends, 24 Sold"
- @buy line dark 0,100000 4,97500 8,93500 12,90000 16,93500 20,99500 24,104000 dur=3
- @y1 dot dark 12,90000 at=9.4,86500 ;; $90,000
- @y2 dot dark 24,104000 at=17.6,106600 ;; $104,000
[right]
cap In net income
table | Year 1 | Year 2
- @one One label | ($10,000) | $14,000
- @two The other | $0 | $4,000
```

[buy] Panda Industries buys a bond for $100,000. [y1] A year later, it's worth only $90,000. [y2] Then the price comes back, and at the end of Year 2, Panda sells it for $104,000. So, apart from the interest, Panda made $4,000. But when does it report that? [one] It might show a loss of $10,000 in the first year, and a gain of $14,000 in the second. [two] Or it might show nothing at first, and then a gain of $4,000. The bond is the same, and so are the prices. [title] Only the label is different: trading, or available for sale. In this video, we'll take the bond through both, one entry at a time.

## Trading (trading)

```screen
# Trading: every change is in net income
journal December 31, Year 1
- @dr Dr Unrealized holding loss (net income) | 10,000
- @cr Cr Investment in trading securities | 10,000
text @un **Unrealized** means that Panda has not sold the bond yet
text @int Interest income is recorded separately
--- @next
# Count from the last value, not from cost
timeline 0..2 pad=240
- @next 0 $100,000 ;; Bought
- @p1 1 $90,000 ;; Year 1 ends
- @p2 2 $104,000 ;; Sold
- @p1 span gray 0..1 $10,000 loss
- @gain span green 1..2 $14,000 gain
note @trap Not a $4,000 gain ;; Year 1 already reported the first $10,000.
```

Start with trading. Panda bought this bond to make money on its price, so the price is what net income should show. At the end of Year 1, the bond has dropped by $10,000. [dr] Debit an unrealized loss, and put it in net income. [cr] Credit the investment, which brings it down to $90,000. [un] It's called unrealized because Panda hasn't sold anything yet. For a trading security, that doesn't matter. The loss counts right away. [int] The bond pays interest too, but that's interest income, and it has an entry of its own. [next] Now Year 2. Where do you start counting? [p1] Not from the $100,000 that Panda paid. Start from the $90,000 on the books. [p2] It sells for $104,000, [gain] so the gain in Year 2 is $14,000. [trap] If you count from cost, you get $4,000, and that forgets the loss Panda has already reported. The exam often gives you three amounts, and wants the change between the last two.

## Available for sale (afs)

```screen
# Available for sale: the loss waits in equity
journal December 31, Year 1
- @dr Dr Unrealized loss on AFS (OCI) | 10,000
- @cr Cr Investment in AFS securities | 10,000
buckets
- @oci OCI ;; This year's change
  - It is not in net income
- @aoci AOCI ;; The running total
  - It is a line in equity
--- @sale
# On the sale, the gain counts from cost
timeline 0..2 pad=240
- @sale 0 $100,000 ;; Bought
- @sale+0.4 1 $90,000 ;; Year 1 ends
- @sale+0.8 2 $104,000 ;; Sold
- @g span green 0..2 $4,000 gain
text @c2 Proceeds minus **amortized cost**
--- @out
# The entry for the sale
journal Panda sells the bond for $104,000
- @j1 Dr Cash | 104,000
- @j2 Cr Investment in AFS securities | 90,000
- @j3 Cr Unrealized loss on AFS (OCI) | 10,000
- @j4 Cr Gain on sale of investments | 4,000
--- @room
# The loss leaves equity
[left 52]
tacct AOCI
- @t1 left Year 1 | 10,000
- @t2 right Sale | 10,000
- @t3 right (total) Balance | 0
[right]
text @t3 This is called a // **reclassification adjustment**
```

Now make it available for sale instead. Panda might hold this bond for years, so today's price may never be the price it gets. The balance sheet still shows what the bond is worth, $90,000. [dr] But the loss goes to other comprehensive income, or OCI, [cr] and net income shows nothing. [oci] OCI is this year's change. [aoci] And it adds up in a line in equity called accumulated other comprehensive income, or AOCI. Think of that as a waiting room. The loss sits there until Panda sells. [sale] And in Year 2, it does, for $104,000. This time, the gain in net income does count from cost. Year 1's loss was never in net income, so nothing has been counted yet. [c2] The gain is the proceeds, minus amortized cost. Panda paid the full face amount, so its amortized cost is just the $100,000, [g] and the gain is $4,000. [out] Here's the entry. [j1] Debit cash. [j2] Take the bond off the books, at the $90,000 where it's been sitting. [j3] Then take the $10,000 loss out of the waiting room. [j4] And the $4,000 gain goes in net income. [room] Look at what that did to AOCI. [t1] The loss went in at the end of Year 1, [t2] and now it comes back out, [t3] so nothing's left. That's called a reclassification adjustment.

## The same total (total)

```screen
# Two labels, one total
table | Year 1 | Year 2 | Total
- @tr Trading: net income | ($10,000) | $14,000 | $4,000
- @af Available for sale: net income | $0 | $4,000 | $4,000
- @oc Available for sale: OCI | (10,000) | @back 10,000 | 0
- @ci (total) Comprehensive income, either way | ($10,000) | $14,000 | $4,000
```

Let's put the two side by side. [tr] Trading shows a loss of $10,000, then a gain of $14,000. That's $4,000. [af] Available for sale shows nothing, then $4,000. That's the same total in net income, but it all comes in the year of the sale. [oc] So why do we need that adjustment in OCI? Suppose Panda skipped it. OCI would keep a loss of $10,000 for good, on a bond that made money. [back] The adjustment takes it back out. [ci] Now add net income and OCI. That's comprehensive income, and it matches trading in both years. So the label never changes how much Panda makes. It changes when net income shows it.

## The part that cannot wait (credit)

```screen
# A credit loss cannot wait in equity
stack max=10000 Why the bond fell by $10,000
- @rate gray 4000 $4,000 ;; Interest rates
- @cl green 6000 $6,000 ;; Credit loss
table The cause | Will waiting help? | It goes in
- @rate Interest rates | @rw Yes, the price can recover | @rw OCI
- @cl Credit loss | @cw No, the money may never come | @cw **Net income**
--- @entry
# So the entry splits the loss
journal December 31, Year 1
- @j1 Dr Credit loss expense | 6,000
- @j2 Dr Unrealized loss on AFS (OCI) | 4,000
- @j3 Cr Allowance for credit losses (AFS) | 6,000
- @j4 Cr Investment in AFS securities | 4,000
--- @bs
# The bond is still at fair value
statement Panda Industries ;; December 31, Year 1
- @bs Amortized cost | $100,000
- @b2 Allowance for credit losses | (6,000)
- @b3 Unrealized loss, in OCI | (4,000)
- @b4 (double) Investment in AFS securities, at fair value | $90,000
text @better If the outlook improves, the allowance comes down, and net income goes up
```

There's one part of a loss that isn't allowed to wait. Go back to the end of Year 1, and ask why the bond fell. [rate] Say $4,000 of it came from interest rates. [rw] Panda can wait that out, because it still expects to be paid in full. [cl] But the other $6,000 is a credit loss. The company that owes the money is in trouble, and Panda doesn't expect to collect it all. [cw] Waiting won't bring that back, so it goes in net income now. A trading security doesn't need this split, because its whole loss is in net income already. [entry] Here's the entry. [j1] Debit credit loss expense for $6,000. [j2] The other $4,000 goes to OCI, just like before. [j3] The credit loss is credited to an allowance, [j4] and the rest comes off the investment. [bs] On the balance sheet, start from the $100,000, [b2] take off the allowance, [b3] and take off the part in OCI. [b4] You're back at fair value, $90,000. The split changes where the loss goes. It doesn't change what the bond is worth. [better] And if the borrower's outlook improves later, the allowance comes back down, and the recovery goes in net income.

## Two limits (limits)

```screen
# The allowance stops at the drop in value
stack max=12000 Credit loss that Panda estimates
- @est gray 12000 $12,000
stack @cap max=12000 What it records
- @cap green 10000 $10,000 ;; Allowance
- @cap+0.8 (hatch) 2000 $2,000
note @why Panda could always sell the bond today ;; Then it would lose $10,000, and no more.
--- @plan
# If Panda will sell, nothing waits
flow
- @q1 Does Panda intend to sell, or will it // more likely than not have to? ;; Before the bond recovers its cost | @y1 Yes > All $10,000 // in net income
- @no (end) Split it: net income and OCI
note @noall When the answer is yes ;; No allowance. Amortized cost is written down to $90,000.
```

Two more rules, and the exam likes both of them. First, there's a cap. [est] Say Panda studies the cash flows, and estimates a credit loss of $12,000. But the bond has only dropped by $10,000. [cap] So it records $10,000, and stops. [why] Why? Because Panda could always sell the bond today, and then it would lose $10,000, and no more. [plan] The second rule is about the plan. Leaving part of a loss in OCI only makes sense if Panda can wait for the price to come back. [q1] So ask whether it intends to sell the bond. Or will it, more likely than not, have to sell before it recovers its cost? [y1] If either one is true, the waiting is over. The whole $10,000 goes in net income, even the part from interest rates. [no] If neither is, split the loss, like we just did. [noall] And when Panda is going to sell, there's no allowance. The amortized cost itself is written down to $90,000.

## The whole thing on one screen (recap)

```screen
# Where each change goes
recap
- @r1 Trading | @r1b Net income, every time
- @r2 Available for sale | @r2b OCI, until the sale
- @r3 Its credit loss | @r3b Net income, up to the drop in value
- @r4 If the company will sell | @r4b The whole drop, in net income
- @r5 On the sale | @r5b Proceeds minus amortized cost
```

Here it is on one screen. Both kinds of bonds are at fair value. [r1] For trading, [r1b] every change goes in net income, counted from the last value. [r2] For available for sale, [r2b] changes wait in OCI until the sale. [r3] A credit loss doesn't wait. [r3b] It goes in net income, up to the drop in value. [r4] If the company is going to sell, or will probably have to, [r4b] the whole drop goes in net income. [r5] And on the sale, [r5b] the gain is what you got, minus amortized cost.

## Your turn (question)

Here's one from the book. Panda's bonds are available for sale, and you'll get two amounts for the drop in their value. Check which one the question asks about, because each one has its own place. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# The year's loss, or the whole loss?
stack max=20000 The drop since Panda bought the bonds, after tax: $20,000
- @a1 gray 12000 $12,000 ;; Year 1
- @a2 green 8000 $8,000 ;; Year 2
table Statement | What it covers | Loss
- @b1 Comprehensive income: OCI | Year 2 only | $8,000
- @c1 Balance sheet: AOCI | Everything so far | $20,000
--- @ans
# Panda: in AOCI, on the balance sheet
answers
- @x1 Income statement... ;; Not until Panda sells the bonds
- @ok Balance sheet... ;; The running total, in equity
- @x2 Statement of comprehensive income... ;; Shows only the $8,000 from Year 2
- @x3 Statement of cash flows... ;; No cash has moved
```

After tax, the bonds have dropped by $20,000 since Panda bought them. [a1] $12,000 of that happened in Year 1, [a2] and $8,000 in Year 2. Interest rates did it, so there's no credit loss, and none of it goes in net income. It all goes through OCI. [b1] But OCI is only this year's change, so Year 2 shows the $8,000. [c1] The running total is AOCI, the waiting room. That's a line in equity, on the balance sheet, and it has the whole $20,000. [ans] Now look at the choices. [x1] The income statement is where the loss would go for a trading security. For these bonds, it waits until Panda sells. [ok] The balance sheet is the answer. [x2] The statement of comprehensive income is the tempting one, because it does show a loss on these bonds. But it's just the $8,000 from this year. [x3] And the statement of cash flows shows cash. The price dropped, but no money went in or out.

## Where to go next (outro)

That's two of the three plans for a bond. [links] The full chapter is free on cpabear.com, along with practice questions, and a simulation with the entries for a company's available-for-sale bonds. [next] In the next video, the third plan: hold the bond to maturity, and ignore its price altogether. [date] See you there.
