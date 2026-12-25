---
number: 6.1
title: What it cost: cost basis // and adjusted basis
subtitle: One building, from the day she buys it to the day she sells it
bear: bicycle
---

## A gain that shrinks (hook)

```screen
[left 44]
image bike-shop 4:3 ;; A bear in overalls unlocking the door of a small brick shop, with a bicycle leaning against the wall
[right]
# How much did Tess make?
table
- @cash Paid in cash | $170,000
- @sold Sold for, six years later | $300,000
list plain
- @g A gain of $130,000?
- @n! **Only $46,000**
```

Tess wants to open a bike shop, so she buys a small building. [cash] She hands over $170,000 in cash. [sold] Six years later, she sells the place for $300,000. [g] So did she make $130,000? It sounds like it. [n] But the gain on her tax return is only $46,000. [title] In this video, we'll follow that building from the day she buys it to the day she sells it, and you'll see where the other $84,000 goes.

## More than the cash (cost)

```screen
# Basis starts with everything it cost her
stack @start+0.4 max=260000 What Tess paid
- @c gray 170000 $170,000 ;; Cash
- @m green 80000 $80,000 ;; Seller's mortgage
- @f gray 10000 $10,000 ;; Fees
eq @t $170,000 + $80,000 + $10,000 | **= $260,000**
--- @more
# If she has to pay it to get it, it counts
table If you buy | The cost takes in
- @land A building | Legal fees, recording fees, transfer taxes
- @mach A machine | Sales tax, freight, installation
text @sel What the **seller** paid, years ago, does not matter to Tess
```

Start with the day she buys it. When you buy something, your basis is what it cost you, [c] and that's more than the cash. The seller still owed $80,000 on the building, [m] and Tess took over that mortgage. So the seller walked away with $170,000, and without an $80,000 debt. Tess is the one who has to pay it now, so it's part of the price. [f] And then there are the fees. [t] So her basis is $260,000. [more] Why do the fees count? [land] Because Tess had to pay the lawyers, the recording fees, and the transfer taxes, or the building wouldn't be hers. [mach] For a machine, it would be the sales tax, the freight, and the installation. If you pay it to get the thing and make it ready to use, it's part of the cost. [sel] And one more thing. A question may tell you what the seller paid, years ago. That's the seller's basis. Tess doesn't need it.

## Land and a building (split)

```screen
# One price, but two assets
stack @val max=260000 What they are worth: $250,000
- @vl gray 100000 $100,000 ;; Land: 40%
- @vb gray 150000 $150,000 ;; Building: 60%
stack @paid max=260000 What Tess paid: $260,000
- @l gray 104000 $104,000 ;; Land
- @b green 156000 $156,000 ;; Building
```

Now, she really bought two things, the land and the building. And they can't share one number, because a building can be depreciated, and land can't. So you split the cost, and you split it by what each one is worth. [val] An appraiser says that [vl] the land is worth $100,000, [vb] and the building is worth $150,000. That's 40%, and 60%. But don't stop there, and use those values. [paid] They add up to $250,000, and she paid $260,000. So take the percentages, and use them on what she paid. [l] The land gets 40% of $260,000. That's $104,000. [b] The building gets the other 60%, $156,000.

## Fix it, or make it better? (sort)

```screen
# After that, what goes into basis?
table  | An improvement | A repair
- @what What it does | @i Betters, restores, or adapts it | @r Keeps it working as usual
- @tax What you do | @i2 Add it to basis | @r2 Deduct it now
--- @ask
# Which of these go into basis?
[left 60]
table tight Over the six years | Paid
- @s1 A new roof | $20,000
- @s2 Painting the walls | 3,000
- @s3 Building a repair room | 4,000
- @s4 Fixing a broken window | 500
[right]
countdown
--- @done
# Only the improvements go into basis
table Over the six years | Improvement | Repair
- @a1 A new roof | $20,000 |
- @a2 Painting the walls | | $3,000
- @a3 Building a repair room | 4,000 |
- @a4 Fixing a broken window | | 500
- (total) @a5 Total | $24,000 | $3,500
```

So Tess owns it, and over the next six years, she keeps spending money on it. [what] Every one of those costs is one of two kinds. [i] An improvement makes the building better, or it restores it, or it gets it ready for a new use. [r] A repair just keeps things working the way that they always did. [tax] And that decides what she does with it. [i2] An improvement goes into basis. [r2] A repair is an expense, and she deducts it right away. [ask] So here's what she did. [s1] She put on a new roof. [s2] She painted the walls. [s3] She built a separate room for repairs, [s4] and she fixed a broken window. Which ones go into basis, and how much is that? [stop] Stop the video here, and work it out. [pause 8] [done] [a1] The new roof is an improvement. It restores a big part of the building. [a2] Paint keeps it looking the way it should, so that's a repair. [a3] The new room is an addition, so it goes in. [a4] And the window is a repair. [a5] So $24,000 goes into basis, and she deducts the other $3,500.

## The shortcut for small things (small)

```screen
# The shortcut is for small items only
text @lim The limit is ==@lim2 $2,500 an item==, or $5,000 with audited statements
table Tess buys | Price | Deduct now | Capitalize
- @a A tool cabinet | $2,400 | @a2 $2,400 | @a2 $0
- @b A bike lift | 3,200 | @b2! 0 | @b2! 3,200
```

There's a shortcut for small things, and it's called the de minimis safe harbor. If Tess elects it for the year, and she expenses these items on her own books, too, [lim] she can deduct anything that costs up to a certain limit. A business with audited financial statements gets $5,000 an item. [lim2] Tess doesn't have those, so she gets $2,500. [a] She buys a tool cabinet for $2,400. [a2] She deducts it all. [b] Then she buys a bike lift for $3,200. How much of that can she deduct this way? [pause 1.2] [b2] Nothing. You can't take the first $2,500, and capitalize the rest. If an item is over the limit, all of it gets capitalized.

## Down as well as up (adjusted)

```screen
# Basis is the cost she has not deducted yet
bridge h=430 $
- @s (start) Building | 156000
- @i Improvements | +24000
- @d Depreciation | -30000
- @t (total) Adjusted basis | 150000
--- @sale
# So here is where the $300,000 goes
stack @sale+0.3 max=300000 Sold for $300,000
- @l gray 104000 $104,000 ;; Land
- @b gray 150000 $150,000 ;; Building
- @g green 46000 $46,000 ;; Gain
text @one The $80,000 mortgage was **part of her cost** all along
```

Now let's bring it all together. [s] The building started at $156,000. [i] The improvements took it up by $24,000. [d] And over the six years, Tess claimed $30,000 of depreciation, so that takes it down. Why down? Because she's already deducted that part of the cost. She can't use it again when she sells. A Section 179 deduction takes basis down the same way, and we'll get to that one in the next unit. [t] What's left is $150,000, and it's called the adjusted basis. It's the part of her cost that she hasn't deducted yet. [sale] So now she sells, for $300,000. [l] The land comes off first. Nobody depreciates land, so it's still $104,000. [b] The building is at $150,000. [g] And what's left is her gain, $46,000. [one] If you only looked at the cash, you'd have missed the mortgage, the fees, the new roof, and all of that depreciation.

## Free shares that are not free (stock)

```screen
# More shares, but the same basis
stack @old max=4500 100 shares: $45 each
- gray 4500 $4,500
stack @new max=4500 150 shares: $30 each
- @o gray 3000 $3,000 ;; The 100 old shares
- @n green 1500 $1,500 ;; The 50 new ones
text @pref If the new shares are **preferred**, split it by fair market value
```

There's one more way that the exam tests this, and it's with stock. [old] Tess paid $4,500 for 100 shares of Koala Inc. That's $45 a share. Then Koala gives her one new share for every two that she has, [new] so she gets 50 more. You may see it called a stock split, or a stock dividend. As long as she couldn't choose cash instead, it isn't income. She didn't pay anything, either, so there's no new basis. The same $4,500 just gets spread over 150 shares. That's $30 a share. [o] The old shares keep $3,000 of it, [n] and the new ones take $1,500. If she sells the new ones next week for $2,000, her gain is $500. And it's long-term if she's had the old shares for more than a year, because the new ones get the same holding period. [pref] What if Koala gave her preferred stock instead? Then you split the $4,500 by what each kind is worth, the way that we split the land and the building.

## All of it on one screen (recap)

```screen
# Follow the cost from start to finish
recap
- @r1 What did it cost? | @r1b Cash + debt + costs to buy it
- @r2 Two assets for one price? | @r2b Split by fair market value
- @r3 An improvement? | @r3b Basis goes up
- @r4 Depreciation? | @r4b Basis goes down
- @r5 A stock split? | @r5b The same basis, over more shares
```

Here it is on one screen. [r1] Start with the cost. [r1b] That's the cash, the debt that you take over, and whatever you had to pay to buy it. [r2] If one price buys two things, [r2b] split it by fair market value. [r3] Improvements [r3b] take the basis up, and repairs don't touch it. [r4] Depreciation [r4b] takes it down. [r5] And a stock split [r5b] gives you more shares, but no more basis.

## Your turn (question)

Now you try one from the book. Bear Co. buys an office building, and the land comes with it. You want the basis of the building alone. And watch out, there's a number in there that you don't need. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# The building gets 80% of the whole cost
[left 52]
table What Bear paid | Amount
- @c Cash | $500,000
- @m Seller's mortgage | 300,000
- @f Fees and taxes | 20,000
- (total) @t Cost of both | $820,000
- @b Building's share: 80% | $656,000
[right]
answers
- @x1 $400,000 ;; Splits only the cash
- @x2 $416,000 ;; Leaves out the mortgage
- @x3 $640,000 ;; Leaves out the fees
- @ok $656,000
```

First, what did it all cost? [c] $500,000 in cash, [m] plus the $300,000 mortgage that Bear took over, [f] plus $20,000 to buy it. [t] That's $820,000. Then split it. The appraisal comes to $1 million, and the building is $800,000 of that, so it gets 80%. [b] 80% of $820,000 [ok] is $656,000. Now the wrong answers. [x1] $400,000 splits only the cash. [x2] $416,000 adds the fees, but it forgets the mortgage. [x3] And $640,000 has the mortgage, but it forgets the fees. The number that you didn't need was the seller's basis, $350,000. Bear doesn't care what the seller paid.

## Where to go next (outro)

So before you ask what something sold for, work out what it really cost. [links] The full chapter is free on cpabear.com, along with practice questions, and a simulation with stock splits and stock dividends. [next] In the next video, somebody gets stock without paying for it at all, and it comes with two numbers for basis. [date] See you there.
