---
number: 6.6
title: Netting capital gains and losses
subtitle: Two groups, one number, and what happens if it's a loss
bear: calculator
---

## Four sales, one number (hook)

```screen
# How much of this can Finn deduct?
table tight What Finn sold in 2026 | Gain or loss
- @a Panda stock | $5,000
- @b Kodiak stock | (2,000)
- @c Polar stock | 4,000
- @d Grizzly stock | (15,000)
- (total) @t Together | ($8,000)
text @n! He can deduct **$3,000**
```

Here's everything that Finn sold in 2026. It's four stocks. [a] He made $5,000 on the first one, [b] and he lost $2,000 on the second. [c] He made $4,000 on the third. [d] And then there's Grizzly, and we won't ask him about Grizzly. [t] All together, he's down $8,000. So does he take $8,000 off his wages this year? [n] No. He gets $3,000 now, and the rest has to wait. [title] In this video, we'll put his sales into two groups, cancel them out until one number is left, and then see where that number goes.

## More than one year (hold)

```screen
# Long-term means more than a year
timeline 0..14 pad=110
- @buy 0 March 10, 2025 ;; Finn buys
- @one 12 March 10, 2026 ;; Exactly one year
- @st span gray 0..12 Sell by here: short-term
- @lt span green 12..14 Long-term
table If it ends in a gain | Taxed at
- @s Short-term | @s1 The same rates as wages
- @l Long-term | @l1 0%, 15%, or 20%, for most things
```

Stock is a capital asset, and so is nearly anything you own for yourself, or as an investment. What a store sells isn't, and neither is its equipment. So Finn's gains and losses are all capital, and they go into two groups, short-term and long-term. It's about how long you had it. [buy] Say that Finn buys a stock on March 10, 2025. You start counting the next day. [one] So if he sells on March 10, 2026, he's had it for exactly one year. [st] And that's still short-term. [lt] It has to be more than a year, so one more day would do it. Why does anybody care? Because of the rate. [s] A short-term gain [s1] is taxed like his wages. [l] A long-term gain [l1] gets lower rates, 0%, 15%, or 20% for most things. So the law keeps the two groups apart as long as it can.

## First, inside each group (inside)

```screen
# Net each group by itself first
table Finn's sales | Held | Short-term | Long-term
- @a Panda stock | 5 months | $5,000 | 
- @b Kodiak stock | 8 months | (2,000) | 
- @c Polar stock | 3 years | | $4,000
- @d Grizzly stock | 2 years | | (15,000)
- (total) @t Net | | @t1 $3,000 | @t2 ($11,000)
```

Now sort the four sales. [a] He had Panda for 5 months, [b] and Kodiak for 8. Those are short-term. [c] He had Polar for 3 years, [d] and Grizzly for 2, so those are long-term. [t] Then you net each column, all by itself. [t1] Short-term, he's up $3,000. [t2] Long-term, he's down $11,000.

## Then, one against the other (across)

```screen
# A gain on one side cancels a loss on the other
stack @s max=11000 Short-term gain: $3,000
- @s1 green 3000 $3,000 ;; Canceled
stack @l max=11000 Long-term loss: $11,000
- @s1 (hatch) 3000 $3,000 ;; Canceled
- @left dark 8000 $8,000 ;; Net loss, and all of it is long-term
```

One column has a gain, and the other one has a loss. So now, and only now, they meet. [s] The $3,000 gain goes up against [l] the $11,000 loss. [s1] They cancel, $3,000 on each side. [left] What's left is a loss of $8,000. And ask which side it came from, because you'll need that later. It all came from the long-term side, so it's a long-term loss. What if both columns had ended in a gain? Then there'd be nothing to cancel. Each gain would just be taxed at its own rates.

## Three thousand a year (limit)

```screen
# He deducts it $3,000 at a time
columns h=440 $
- @a green 2026 | 3000
- @b gray 2027 | 3000
- @c gray 2028 | 2000
text @keep What carries forward is **still long-term**
```

So Finn has a net loss of $8,000. A capital loss can wipe out any amount of capital gain. But against other income, like his wages, it's limited to $3,000 a year. [a] That's his deduction for 2026. For somebody who's married and files separately, it's $1,500. The other $5,000 carries forward, and it never expires. [b] If he didn't sell anything else, he'd take $3,000 in 2027, [c] and the last $2,000 in 2028. [keep] And it keeps its label. A long-term loss goes into next year's long-term column.

## When both sides lose (both)

```screen
# Short-term losses get used up first
table Both groups lose | Short-term | Long-term
- @a Net loss | ($5,000) | ($6,000)
- @b Deduct $3,000 | 3,000 | 0
- (total) @c Carry forward | @c1 ($2,000) | @c2 ($6,000)
```

That one was easy, because only one side had a loss left. What if they both do? [a] Say that somebody has a short-term loss of $5,000, and a long-term loss of $6,000. There's nothing to cancel, and the limit is still $3,000 in all, not $3,000 each. [b] It comes out of the short-term loss first. [c] So they carry forward [c1] $2,000 of short-term loss, [c2] and all $6,000 of the long-term. If the short-term loss is less than $3,000, the long-term loss covers the rest.

## You try 2027 (try)

```screen
# What does Finn carry to 2028?
[left 60]
table tight Finn's 2027 | Held | Amount
- @a Carried from 2026 | Long-term | ($5,000)
- @b Koala stock | 4 months | (2,000)
- @c Bison stock | 3 years | 1,000
[right]
countdown
--- @done
# He has $3,000 left, and it's long-term
table tight Finn's 2027 | Short-term | Long-term
- @t1 Carried from 2026 | | ($5,000)
- @t2 This year's sales | ($2,000) | 1,000
- (total) @t3 Net loss | ($2,000) | ($4,000)
- @t4 Deduct $3,000 | @t4a 2,000 | @t4b 1,000
- (total) @t5 Carry to 2028 | $0 | ($3,000)
```

Now you do the next year. [a] Finn starts 2027 with the $5,000 long-term loss that he carried in. [b] He loses $2,000 on Koala stock, which he had for 4 months. [c] And he makes $1,000 on Bison stock, after 3 years. What does he deduct this year, and what does he carry to 2028? [stop] Stop the video here, and work it out. [pause 8] [done] [t1] Put the $5,000 in the long-term column first. People leave it out, and it belongs there just as much as this year's sales. [t2] Then add the two sales. [t3] He's down $2,000 short-term, and $4,000 long-term. Both sides lose, so nothing cancels. [t4] He deducts $3,000. [t4a] $2,000 of it comes from the short-term loss, [t4b] and $1,000 from the long-term. [t5] So he carries $3,000 to 2028, and all of it is long-term.

## Which gain gets canceled (rates)

```screen
[left 36]
image coin-box 4:3 ;; A bear at a kitchen table, opening a small wooden box of old coins
[right]
# A short-term loss cancels the 28% gain first
table Long-term gains | Taxed at
- @r1 Coins, art, collectibles | Up to 28%
- @r2 Depreciation on a building | Up to 25%
- @r3 Stock, and most things | 0%, 15%, 20%
--- @go
# What does a $10,000 loss cancel?
stack @gains max=15000 Long-term gains of $15,000
- @c (hatch) 6000 $6,000 ;; Coins: canceled
- @st (hatch) 4000 $4,000 ;; Stock: canceled
- @l green 5000 $5,000 ;; Stock: 0%, 15%, or 20%
```

There's one more layer. I said that long-term rates are 0%, 15%, or 20% for most things. [r1] But collectibles, like coins and art, are taxed at up to 28%. [r2] When you sell a building, the gain that comes from depreciation is taxed at up to 25%. [r3] And stock gets the regular rates. So if you have a short-term loss to use, which gain would you like it to cancel? The one with the highest rate, of course. And that's how it works. [go] Say that Finn has a net short-term loss of $10,000 one year. [gains] He also has a $6,000 gain on some old coins, and a $9,000 gain on stock that he'd held for years. [c] The loss goes to the coins first, and wipes them out. [st] Then the last $4,000 of it goes to the stock. [l] He's taxed on $5,000, and it's at the lower rates.

## All of it on one screen (recap)

```screen
# Work it in this order
recap
- @r1 Sort | @r1b More than a year is long-term
- @r2 Add what carried in | @r2b In its own column
- @r3 Net each column | @r3b Then one against the other
- @r4 A loss left over | @r4b $3,000 now, and carry the rest
- @r5 Two losses left over | @r5b Use the short-term one first
```

So work it in this order. [r1] Sort the sales. [r1b] More than a year is long-term. [r2] Add any loss that carried in, [r2b] in the column that it came from. [r3] Net each column, [r3b] and then, if one's a gain and one's a loss, net them against each other. [r4] If there's a loss left, [r4b] deduct up to $3,000, and carry the rest. [r5] And if both sides lost, [r5b] use up the short-term loss first.

## Your turn (question)

Here's one from the book. Ida has a loss from last year, and two sales this year. Set up your two columns before you do anything else. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# The old loss goes in with the new sales
[left 62]
table tight Ida's 2026 | Short-term | Long-term
- @a From 2025 | | ($12,000)
- @b Sales | $5,000 | (2,000)
- (total) @c Net | $5,000 | ($14,000)
eq @d $14,000 - $5,000 | = $9,000 net loss
eq @e $9,000 - $3,000 | **= $6,000**
[right]
answers
- @x1 $4,000 ;; Skips the new loss
- @ok $6,000
- @x2 $9,000 ;; Skips the deduction
- @x3 $11,000 ;; Skips the gain
```

[a] The $12,000 from last year goes in the long-term column. [b] This year's gain is short-term, and this year's loss is long-term. [c] So she's up $5,000 on one side, and down $14,000 on the other. [d] They cancel, and that leaves a net loss of $9,000. [e] She deducts $3,000 from her wages, [ok] and she carries $6,000 to 2027. [x1] You'd get $4,000 if you left out this year's loss. [x2] $9,000 forgets the deduction. [x3] And $11,000 never lets the short-term gain cancel anything.

## Where to go next (outro)

So two columns, then one number, and only then the $3,000. [links] The full chapter is free on cpabear.com, along with practice questions, and a simulation that nets a whole year, with collectibles and digital assets. [next] In the next video, somebody sells a home at a big gain, and most of it isn't taxed at all. [date] See you there.
