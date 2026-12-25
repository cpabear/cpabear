---
number: 11.3
title: The operating lease, // year by year
subtitle: One flat expense, and what moves underneath it
bear: bicycle
links: Lease Accounting: the chapter, practice questions, and simulations
---

## Where is the interest? (hook)

```screen
# Panda's truck lease, in the income statement
table Expense | Year 1 | Year 2 | Year 3 | Year 4 | Year 5
- @y1 Lease | $20,000 | @y2 $20,000 | @y2+0.3 $20,000 | @y2+0.6 $20,000 | @y2+0.9 $20,000
- @int! Interest | ? | ? | ? | ? | ?
eq @owe $84,247 owed | @owe2 × 6% | @owe3 **= $5,055 of interest in Year 1**
```

Panda Industries still has truck 7. But this time there's no guarantee, so the lease is an operating lease. Here's all that the income statement says about it. [y1] $20,000 of lease expense in Year 1. [y2] $20,000 in Year 2, and the same in every year after that. Perfectly flat. [owe] But on day one, Panda owed $84,247, [owe2] at 6%. [owe3] That's more than $5,000 of interest in the first year alone. [int] So where is it? [title] In this video, you'll find out where the interest goes, and why it makes the right-of-use asset behave so strangely.

## Two entries a year (entries)

```screen
# Every year takes two entries
eq @tot $100,000 of rent | @yr ÷ 5 years | @yr **= $20,000 a year**
journal December 31, Year 1
- @e1 Dr Lease expense | 20,000
- @e2 Cr Cash | 20,000
--- @then
# The second entry moves the lease balances
journal December 31, Year 1
- @e3 Dr Lease liability | 14,945
- @e4 Cr Right-of-use asset | 14,945
note @trick The same amount comes off both sides ;; And it changes every year
```

The income statement is the easy part. An operating lease has a single lease cost, spread evenly over the term. [tot] Five payments of $20,000 come to $100,000. [yr] Over five years, that's $20,000 a year. [e1] So at the end of Year 1, Panda debits lease expense, [e2] and credits cash. But if it stopped there, the liability and the asset would never change. [then] So there's a second entry. [e3] It takes $14,945 off the liability, [e4] and the same amount off the asset. [trick] That number is the whole trick to an operating lease, so let's see where it comes from.

## The plug (plug)

```screen
# The asset takes whatever is left
stack @loan max=20000 What Panda pays in Year 1: $20,000
- @i1 gray 5055 $5,055 ;; Interest
- @p1 gray 14945 $14,945 ;; Comes off the liability
stack @exp max=20000 What Panda expenses in Year 1: $20,000
- @i2 gray 5055 $5,055 ;; Interest
- @p2 green 14945 $14,945 ;; Amortization of the asset
eq @plug $20,000 lease cost | @less - $5,055 interest | @less **= $14,945, a plug**
```

[loan] Behind the scenes, the liability works like any loan. [i1] In Year 1, 6% of $84,247 is $5,055 of interest. [p1] Panda pays $20,000, so the other $14,945 comes off what it owes. [exp] Now look at the expense. It has to be $20,000, because the cost is flat. [i2] The interest already uses up $5,055 of it. [p2] So the amortization of the asset is whatever is left. It has nothing to do with how the truck wears out. [plug] It's a plug: the lease cost, [less] minus the interest. And that's where the interest went. It's inside the $20,000, and the income statement never shows it by itself.

## All five years (years)

```screen
# The plug grows as the interest shrinks
table Year | Interest, 6% | Amortization | Lease cost | Liability | Asset
- @s0 Start | | | | $84,247 | $84,247
- @s1 1 | $5,055 | $14,945 | $20,000 | 69,302 | 69,302
- @s2 2 | 4,158 | @s2p 15,842 | @s2p 20,000 | @s2p 53,460 | @s2p 53,460
- @s3 3 | 3,208 | 16,792 | 20,000 | 36,668 | 36,668
- @s3+0.4 4 | 2,200 | 17,800 | 20,000 | 18,868 | 18,868
- @s5 5 | 1,132 | 18,868 | 20,000 | 0 | 0
--- @pic
# That is how the total stays flat
chart h=600 x=1..5 y=0..20000:5000 $ xt="1 Year 1, 2 Year 2, 3 Year 3, 4 Year 4, 5 Year 5"
- @am area green 1,20000 5,20000 5,1132 4,2200 3,3208 2,4158 1,5055 at=2.7,11000 ;; Amortization, the plug
- @in area gray 1,5055 2,4158 3,3208 4,2200 5,1132 5,0 1,0 at=1.15,1700 ;; Interest
- @flat line dark 1,20000 5,20000 at=2.7,17800 ;; Lease cost, $20,000
```

Here's the whole lease. [s0] Both numbers start at $84,247. [s1] Year 1, you've just done. [s2] In Year 2, Panda owes less, so the interest drops to $4,158. The lease cost doesn't change, so the plug [s2p] has to go up, to $15,842. [s3] It keeps going like that. Less interest, more plug. [s5] And after the fifth payment, both numbers land on zero. [pic] Here's the same thing as a picture. [in] The interest shrinks every year. [am] The plug grows by exactly as much. [flat] And so the total never moves. When the rent is level, like this, and there's nothing else to spread, the liability and the asset stay equal the whole way down.

## What goes into the flat number (cost)

```screen
# The flat number covers the whole fixed cost
table Suppose that Panda | Amount
- @c1 Makes five payments of $20,000 | $100,000
- @c2 Pays a $5,000 commission | 5,000
- @c3 (total) Fixed cost of the lease | $105,000
- @c4 Divided by 5 years | $21,000
- @c5 Pays 10 cents a mile, for 12,000 miles | 1,200
- @c6 (double) Lease cost for Year 1 | $22,200
```

That flat number isn't always the rent. It spreads the whole fixed cost of the lease. [c1] Say that the rent is still $100,000, [c2] but Panda also paid a $5,000 commission to get the lease. [c3] Now the total is $105,000, [c4] so the flat cost is $21,000 a year. An incentive from Kodiak would bring it down in the same way. [c5] Then add the rent that depends on use. Panda pays 10 cents a mile, and in Year 1 it drove 12,000 miles. You don't spread that part. It goes in the year it happens. [c6] So Year 1's lease cost is $22,200. One question can use all three.

## When the rent is not level (uneven)

```screen
# The rent can climb while the cost stays flat
svg h=560
<g data-at="u1"><path d="M58 476V354a8 8 0 0 1 8 -8H270a8 8 0 0 1 8 8V476Z" style="fill:var(--line)" /><text x="168" y="328" text-anchor="middle" font-weight="600">$10,000</text></g>
<text data-at="start+0.3" data-fx="fade" x="168" y="528" text-anchor="middle">Year 1</text>
<g data-at="u2"><path d="M394 476V289a8 8 0 0 1 8 -8H606a8 8 0 0 1 8 8V476Z" style="fill:var(--line)" /><text x="504" y="263" text-anchor="middle" font-weight="600">$15,000</text></g>
<text data-at="start+0.3" data-fx="fade" x="504" y="528" text-anchor="middle">Year 2</text>
<g data-at="u2+0.3"><path d="M730 476V224a8 8 0 0 1 8 -8H942a8 8 0 0 1 8 8V476Z" style="fill:var(--line)" /><text x="840" y="198" text-anchor="middle" font-weight="600">$20,000</text></g>
<text data-at="start+0.3" data-fx="fade" x="840" y="528" text-anchor="middle">Year 3</text>
<g data-at="u2+0.6"><path d="M1066 476V159a8 8 0 0 1 8 -8H1278a8 8 0 0 1 8 8V476Z" style="fill:var(--line)" /><text x="1176" y="133" text-anchor="middle" font-weight="600">$25,000</text></g>
<text data-at="start+0.3" data-fx="fade" x="1176" y="528" text-anchor="middle">Year 4</text>
<g data-at="u2+0.9"><path d="M1402 476V94a8 8 0 0 1 8 -8H1614a8 8 0 0 1 8 8V476Z" style="fill:var(--line)" /><text x="1512" y="68" text-anchor="middle" font-weight="600">$30,000</text></g>
<text data-at="start+0.3" data-fx="fade" x="1512" y="528" text-anchor="middle">Year 5</text>
<path data-at="start+0.2" data-fx="fade" d="M0 476H1680" fill="none" style="stroke:var(--text);stroke-width:3" />
<g data-at="flat"><path d="M0 216H1680" fill="none" style="stroke:var(--green);stroke-width:8" /><text x="0" y="192" font-weight="600">Lease cost, $20,000 every year</text></g>
--- @tab
# Now the two balances drift apart
table tight Year 1 | Liability | Asset
- @v0 Start | $81,796 | $81,796
- @v1 Interest, 6% | 4,908 | 
- @v2 Payment | (10,000) | 
- @v3 Amortization: $20,000 - $4,908 | | (15,092)
- @v4 (total) End of Year 1 | @v4 $76,704 | @v5 $66,704
eq @gap $76,704 - $66,704 | @gap **= $10,000 of accrued rent**
```

Now for a harder version. Same truck, same $100,000, but Kodiak lets Panda start low. [u1] $10,000 in Year 1, [u2] and $5,000 more each year after that. [flat] The cost is still flat, at $20,000 a year. So in Year 1, Panda has an expense of $20,000, but pays only $10,000. [tab] Watch what that does. [v0] At 6%, these payments are worth $81,796, so that's where both numbers start. [v1] The liability grows with interest, [v2] and the payment brings it down. [v3] For the asset, it's the same plug as always. $20,000, minus the interest. [v4] The liability ends at $76,704, [v5] and the asset ends at $66,704. [gap] They're $10,000 apart, which is exactly the rent that Panda has expensed and hasn't paid. It's called accrued rent.

## Which way the gap goes (gap)

```screen
# Who is ahead, the cost or the cash?
[left 58]
chart h=600 x=0..5 y=0..80000:20000 $ xt="0 Start, 5 Year 5"
- @l line dark 0,81796 1,76704 2,66306 3,50284 4,28301 5,0 at=2.3,69500 ;; Liability
- @a line green 0,81796 1,66704 2,51306 3,35284 4,18301 5,0 at=0.75,45000 ;; Asset
[right]
note @acc Cost is ahead of cash ;; Accrued rent: subtract it
note @pre Cash is ahead of cost ;; Prepaid rent: add it
note @close By the last payment ;; The gap is gone
text @adj Adjust for commissions // and incentives, too
```

That gives you a shortcut for any year. The asset is the liability, with one adjustment. To get the direction right, ask who's ahead. [l] Here, the cost is ahead of the cash, [a] so the asset sits below the liability. [acc] That's accrued rent, and you subtract it. [pre] Now flip it around. If the rent starts high and comes down, Panda has paid more than it has expensed. That's prepaid rent, and you add it. [close] Either way, the cash and the cost add up to the same $100,000, so the gap closes by the last payment. [adj] If there was a commission or an incentive, adjust for whatever hasn't been amortized yet.

## When the truck is impaired (impair)

```screen
# An impairment ends the flat cost
stack @two max=53460 The asset, after Year 2
- @fv gray 30000 $30,000 ;; Fair value
- @loss (hatch) 23460 $23,460 ;; Impairment loss
stack @two max=53460 The liability, after Year 2
- @li gray 53460 $53,460 ;; Does not change
--- @next
# Now the cost has two parts, and it falls
table Lease cost for Year 3 | Amount
- @m1 Amortization: $30,000 ÷ 3 years left | $10,000
- @m2 Interest: $53,460 × 6% | 3,208
- @m3 (total) Lease cost | $13,208
note @m4 Front-loaded from here on ;; Year 4's interest is lower, and so is Year 4's cost
```

One thing can break the pattern. Go back to the level rent. [two] After two years, both balances are $53,460. Then Panda parks the truck for good. Its lease is tested on its own, and it fails the impairment test. [fv] The asset is worth only $30,000, [loss] so Panda writes it down, and records a loss of $23,460. [li] But it still owes every payment, so the liability doesn't move. [next] From here on, there's no plug. [m1] The asset is amortized straight-line over the three years left. That's $10,000. [m2] Add the interest on the liability, $3,208, [m3] and the Year 3 cost is $13,208. [m4] In Year 4, Panda will owe less, so the interest is lower, and so is the cost. It isn't flat anymore.

## The whole thing on one screen (recap)

```screen
# Work each year in this order
recap
- @r1 Lease cost | Total fixed cost ÷ years
- @r2 Interest | Liability × rate
- @r3 Liability goes down by | Payment - interest
- @r4 Asset goes down by | Lease cost - interest
- @r5 If the two differ | Accrued or prepaid rent
```

So work each year in this order. [r1] First, the flat cost: everything fixed, divided by the years. [r2] Then the interest on the liability. [r3] The liability goes down by the payment, minus that interest. [r4] The asset goes down by the lease cost, minus the same interest. [r5] And if the two balances differ, check that the gap is the accrued or prepaid rent.

## Your turn (question)

Now you try one from the book. Bear leases a warehouse, and the rent gets cheaper every year. They give you the opening balance, so you don't need any present values. You want the right-of-use asset at the end of Year 1. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# Bear's right-of-use asset is $69,498
[left 56]
table
- @w1 Lease cost: $100,000 ÷ 4 | $25,000
- @w2 Interest: $89,149 × 6% | (5,349)
- @w3 (total) Amortization | $19,651
- @w4 $89,149 - $19,651 | $69,498
eq @li $54,498 liability | @pp + $15,000 prepaid | @pp **= $69,498**
[right]
answers
- @ok $69,498
- @x1 $39,498 ;; Subtracts the prepaid rent
- @x2 $54,498 ;; The liability
- @x3 $64,149 ;; No interest taken out
```

[w1] The rent adds up to $100,000, so the lease cost is $25,000 a year. [w2] Interest is 6% of $89,149, or $5,349. [w3] That leaves $19,651 for the asset. [w4] Subtract it, and you're at $69,498. [ok] That's the answer. Now check it with the shortcut. Bear paid $40,000 and expensed $25,000, so it has $15,000 of prepaid rent. [li] With the interest added and the payment taken off, the liability is $54,498, [pp] and adding $15,000 gets you to the same place. Now the wrong answers. [x1] $39,498 subtracts the $15,000, as if the cost were ahead. [x2] $54,498 is just the liability. [x3] And $64,149 takes the whole $25,000 off the asset, and forgets that the interest is part of it.

## Where to go next (outro)

So the interest was there all along. It's just hidden inside a flat number. [links] The full chapter is free on cpabear.com, along with practice questions and simulations. [next] In the next video, we'll take an identical truck, and make it a finance lease. The interest comes out into the open, and the expense stops being flat. [date] See you there.
