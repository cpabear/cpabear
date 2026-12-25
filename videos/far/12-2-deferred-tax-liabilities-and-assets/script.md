---
number: 12.2
title: Deferred tax // liabilities and assets
subtitle: Tax that moves from one year to another
bear: watering-can
links: Accounting for Income Taxes: the chapter, practice questions, and simulations
question: MCQ-FAR-00591
---

## A debt with no bill (hook)

```screen
# One machine, two amounts of depreciation
stack max=40000 In the books, Year 1
- @b gray 20000 $20,000 ;; Expense
stack max=40000 On the tax return, Year 1
- @t gray 20000 $20,000 ;; The same deduction
- @x green 20000 $20,000 ;; An extra one
eq @s $20,000 × 21% | @s **= $4,200 less tax this year**
```

Kodiak Corp. buys a machine for $100,000. [b] In the first year, its books show $20,000 of depreciation. [t] But the tax law is more generous. [x] It lets Kodiak deduct $40,000, right away. [s] So Kodiak pays $4,200 less in tax than you'd expect from its books. Nobody sends a bill for that $4,200. It has no due date. And still, Kodiak has to report it as a liability. [title] In this video, we'll follow this one machine for five years. You'll see where that liability comes from, how to work out its balance, and when it finally gets paid.

## Two values for one machine (curves)

```screen
# The gap between the lines is the difference
[left 64]
chart h=640 x=0..5 y=0..100000:25000 $ xt="1 Year 1, 3 Year 3, 5 Year 5"
- @gap area green 0,100000 1,80000 2,60000 3,40000 4,20000 5,0 4,0 3,10000 2,30000 1,60000
- @book line dark 0,100000 1,80000 2,60000 3,40000 4,20000 5,0 at=2.35,64000 dur=2 ;; Books
- @tax line green 0,100000 1,60000 2,30000 3,10000 4,0 5,0 at=0.2,13000 dur=2 ;; Tax return
[right]
table End of year | Gap
- @g1 1 | $20,000
- @g2 2 | 30,000
- @g3 3 | 30,000
- @g4 4 | 20,000
- @g5 5 | 0
```

From the first day on, this machine has two values. [book] The dark line is its value in the books. It loses $20,000 a year, until there's nothing left. [tax] The green line is its value for the tax return. It drops faster, because the big deductions come first. Each of these is called a basis. Think of it as the cost that's still left to deduct. [gap] The gap between them is the temporary difference. [g1] It's $20,000 at the end of Year 1, [g2] and it grows to $30,000. [g3] In Year 3, both sides take the same amount, so the gap stays where it is. [g4] Then it starts to close. [g5] And by the end, both lines are at zero. That's what makes it temporary.

## The first year (first)

```screen
# The books have more left to deduct
table End of Year 1 | Books | Tax return
- @c Cost | $100,000 | $100,000
- @d Depreciation | (20,000) | (40,000)
- @k (total) Basis | $80,000 | $60,000
eq @e1 $80,000 - $60,000 = $20,000
eq @e2 $20,000 × 21% | @e2 **= $4,200**
--- @j1
# Record tax expense now, and a liability for later
journal December 31, Year 1
- @j1 Dr Income tax expense | 4,200
- @j2 Cr Deferred tax liability | 4,200
note @why Why a liability? ;; @more The deductions that are left are smaller, so later taxes will be higher
```

Let's put a number on it. [c] The cost is the same on both sides. [d] Take off the first year's depreciation. [k] The books have $80,000 left, and the tax return only has $60,000. [e1] The difference is $20,000. [e2] Multiply it by the tax rate, 21%, and you have $4,200. [j1] So the books record another $4,200 of tax expense, [j2] and a deferred tax liability. Why is it a liability? [why] Because Kodiak has already used up some of the deductions that it would've had later. [more] Sooner or later, its tax return will show more income than its books do. And the tax on that is coming, bill or no bill.

## Year by year (years)

```screen
# Find the balance first, and then the change
table tight End of year | Books | Tax return | Gap | Liability | Change
- @y1 1 | $80,000 | $60,000 | $20,000 | $4,200 | @y1c +$4,200
- @y2 2 | 60,000 | 30,000 | 30,000 | 6,300 | @y2c +2,100
- @y3 3 | 40,000 | 10,000 | 30,000 | 6,300 | @y3c 0
- @y4 4 | 20,000 | 0 | 20,000 | 4,200 | @y4c -2,100
- @y5 5 | 0 | 0 | 0 | 0 | @y5c -4,200
note @def The change is the deferred tax expense ;; When the liability goes down, it is a benefit
```

Now do the same thing every year. Find both values, take the gap, and multiply by the rate. That gives you the balance, for the balance sheet. [y1] In Year 1, it's $4,200. [y1c] It started at zero, so all of that is new. [y2] In Year 2, the gap is $30,000, and the liability is $6,300. [y2c] But $4,200 was already there. So this year adds only $2,100. [def] That change is what goes in the income statement, as deferred tax expense. [y3] In Year 3, nothing changes. [y3c] No deferred tax at all. [y4] In Year 4, the gap gets smaller, [y4c] and the liability comes down by $2,100. That's a deferred tax benefit. [y5] And in Year 5, [y5c] the rest of it goes away. So always work in that order: the balance first, and then the change.

## Paying it back (payback)

```screen
# Year 4 is when the tax comes due
[left 50]
tacct Deferred tax liability
- @l1 right Year 1 | 4,200
- @l2 right Year 2 | 2,100
- @l4 left Year 4 | 2,100
- @l5 left Year 5 | 4,200
[right]
table Year 4 |
- @p1 Expense in the books | $20,000
- @p2 Tax deduction | 10,000
- @p3 (total) Extra taxable income | $10,000
- @p4 Extra tax, at 21% | $2,100
```

So when does Kodiak pay? [l1] It put off $4,200 in Year 1, [l2] and $2,100 more in Year 2. Now look at Year 4. [p1] The books still have $20,000 of depreciation, [p2] but the tax return is down to $10,000. [p3] So Kodiak is taxed on $10,000 more than its books show, [p4] and that costs $2,100. [l4] The tax goes out, and the liability comes down by the same $2,100. [l5] In Year 5, the last $4,200 goes the same way. In the end, the extra deduction saved no tax at all. Kodiak just paid it later.

## The other direction (asset)

```screen
# When the deduction comes later, it is an asset
[left 54]
tacct Allowance for credit losses
- @a1 right Year 1 | 40,000
- @a2 right Year 2 | 30,000
- @a3 left Write-offs | 20,000
- @a4 right (total) Balance | 50,000
[right]
table Deferred tax asset |
- @v0 Year 1: $40,000 × 21% | @v1 $8,400
- @v2 Year 2: $50,000 × 21% | $10,500
- @v3 (total) Benefit in Year 2 | $2,100
```

Now turn it around. Suppose that Kodiak sells on credit, and it expects some customers not to pay. [a1] In Year 1, it records $40,000 of credit loss expense, and an allowance. The tax return waits until Kodiak writes off a specific account, so there's [v0] a $40,000 deduction still to come. [v1] At 21%, that's worth $8,400, and it's a deferred tax asset. [a2] In Year 2, Kodiak adds another $30,000, [a3] and it writes off $20,000. Now watch the trap. The asset isn't based on this year's expense. [a4] It's based on what's left in the allowance, $50,000, [v2] so it's $10,500. [v3] And the change, $2,100, is this year's deferred tax benefit.

## Which side has more left? (inventory)

```screen
# For an asset, ask which side has more left
table Kodiak's inventory | Books | Tax return
- @i1 Cost in the books | $100,000 | $100,000
- @i2 Obsolescence reserve | (10,000) | not yet
- @i3 Extra costs added for tax | expensed | 5,000
- @i4 (total) Basis | $90,000 | $105,000
buckets
- @m1 More left in the books ;; Deferred tax liability
- @m2 More left for tax ;; @m3 Deferred tax asset
```

The same idea works for inventory. [i1] Say that Kodiak's cost $100,000. [i2] Some of it is obsolete, so the books take off a $10,000 reserve. The tax return doesn't, until the goods are sold or scrapped. [i3] And there are some costs, like warehousing, that the books expensed, but the tax law adds to inventory. That's another $5,000. [i4] So the books have $90,000, and the tax return has $105,000. Which way does that go? [m1] With the machine, the books had more left to deduct, and that was a liability. [m2] Here, the tax return has more left, so Kodiak will deduct more when it sells the goods. [m3] It's an asset: $15,000 times 21%, or $3,150.

## The steps (recap)

```screen
# The balance first, then the change
recap
- @s1 Find both values at year-end | @s1b Books and tax
- @s2 Take the whole gap | @s2b × enacted rate
- @s3 That is the balance | @s3b Balance sheet
- @s4 Compare it with last year's | @s4b Deferred tax expense
```

Here are the steps. [s1] Find what's left at year-end, [s1b] in the books and for tax. [s2] Take the whole gap, not just this year's part, [s2b] and multiply by the enacted rate. [s3] That's the balance, [s3b] and it goes on the balance sheet. [s4] Then compare it with last year's. [s4b] The change is your deferred tax expense, or your benefit.

## Your turn (question)

Now you try one from the book. There's nothing to calculate this time. Bear has four items in its books, and you need the one that creates a deferred tax liability. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# Bear's liability comes from the gain
answers
- @ok An unrealized gain on equity securities... ;; In the books now, and taxed later
- @x1 An accrued lawsuit loss... ;; Deducted later, so it is an asset
- @x2 Premiums on life insurance... ;; Never deducted, so it is neither
- @x3 Vacation pay accrued at year-end... ;; Deducted later, so it is an asset
--- @w0
# The books hold more than the tax return
table Say that Bear's shares | Books | Tax return
- @w1 Cost | $50,000 | $50,000
- @w2 Went up, but not sold | 10,000 | not yet
- @w3 (total) Basis | $60,000 | $50,000
eq @w4 $10,000 × 21% | @w4 **= $2,100 deferred tax liability**
```

A liability means more tax later, so look for income that hasn't been taxed yet. [ok] That's the gain. The books count it as soon as the shares go up, but the tax return waits until Bear sells them. [x1] The lawsuit loss goes the other way. It's in the books now, and the deduction comes when Bear pays the settlement, so that's an asset. [x2] The premiums are never deducted. That's permanent, so there's no deferred tax at all. [x3] And vacation pay is like the lawsuit: an expense now, and a deduction later. [w0] You can check the gain the way you checked the machine. [w1] Say that the shares cost $50,000, [w2] and they've gone up by $10,000. [w3] The books hold them at $60,000, and the tax return still has $50,000. There's more left in the books, so it's a liability. [w4] At 21%, that's $2,100.

## Where to go next (outro)

So that liability does get paid. It just arrives as a higher tax bill, a few years later. [links] The full chapter is free on cpabear.com, along with practice questions and simulations. [next] In the next video, we'll put everything together, and go from book income to the one entry that records a year's income taxes. [date] See you there.
