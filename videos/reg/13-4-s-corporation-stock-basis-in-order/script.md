---
number: 13.4
title: Stock basis, in order
subtitle: Income goes in first, and losses come out last
bear: watering-can
---

## Cash and a loss (hook)

```screen
[left 44]
image two-envelopes 4:3 ;; A bear at a kitchen table, looking from an envelope of cash to an envelope with a tax form
[right]
# Which one comes off first?
table Ruby, in 2027
- @bas Basis in her stock | $30,000
- @loss Her share of the loss | $25,000
- @cash Cash that she took out | $20,000
list plain
- @g Loss first: a $15,000 gain
- @n Cash first: no gain at all
```

Ruby is an owner of Koala Inc., an S corporation with a climbing gym. [bas] Her basis in the stock is $30,000. Then two things happen in the same year. [loss] Koala loses money, and her share of the loss is $25,000. [cash] And she takes out $20,000 in cash. There isn't enough basis for both. So which one do you subtract first? [g] If it's the loss, she'll have to report a gain of $15,000. [n] If it's the cash, she won't have a gain at all. [title] The order changes the tax, so the law sets the order. In this video, you'll learn it, and you'll see why each step is where it is.

## What basis is (what)

```screen
# Basis is money that has been taxed already
stack @all max=40000 Ruby's basis on January 1, 2026: $40,000
- @paid gray 25000 $25,000 ;; What she paid for the stock
- @left green 15000 $15,000 ;; Taxed to her, and left in Koala
list
- @free She can take this much out, tax free
- @ded She can deduct losses up to this much
```

First, what is basis? Think of it as the money that Ruby has put into Koala, and paid tax on already. [all] At the start of 2026, that's $40,000. [paid] She paid $25,000 for her stock. [left] And over the years, Koala made another $15,000 that she paid tax on, and it stayed in the company. Remember, an S corporation's income is taxed to the owners, even when they don't get any cash. [free] So when she does take cash out, it isn't taxed again, up to her basis. [ded] And if Koala loses money, her basis is the most that she can deduct.

## The four steps (steps)

```screen
# Every year, it goes in this order
svg h=400
<trail y="190" stops="s1 170, s2 615, s3 1065, s4 1510" />
<g data-at="s1"><icon name="trending-up" x="170" y="78" size="72" class="green" /><text x="170" y="262" text-anchor="middle" font-weight="500">All income</text><text class="ax" x="170" y="308" text-anchor="middle">Adds</text></g>
<g data-at="s2"><icon name="banknote" x="615" y="78" size="72" /><text x="615" y="262" text-anchor="middle" font-weight="500">Distributions</text><text class="ax" x="615" y="308" text-anchor="middle">Subtract</text></g>
<g data-at="s3"><icon name="ban" x="1065" y="78" size="72" /><text x="1065" y="262" text-anchor="middle" font-weight="500">Nondeductible</text><text class="ax" x="1065" y="308" text-anchor="middle">Subtract</text></g>
<g data-at="s4"><icon name="trending-down" x="1510" y="78" size="72" /><text x="1510" y="262" text-anchor="middle" font-weight="500">Losses, deductions</text><text class="ax" x="1510" y="308" text-anchor="middle">Subtract</text></g>
text @zero It ==@zero+1 never goes below zero==
```

Every year, you go through the same four steps. [s1] First, everything that adds. That's all of the income, and any money that she put in. Even tax-exempt interest goes in. If it didn't, she'd be taxed on it later, when she sold the stock. [s2] Next, the distributions. [s3] Then the expenses that nobody can deduct, such as fines. They come out for the same reason, turned around. If they didn't, she'd get the benefit of them when she sold. [s4] And last, the losses and deductions. [zero] At every step, basis stops at zero. It never goes below that.

## One year for Ruby (try)

```screen
# How does Ruby get to $30,000?
[left 62]
table tight Ruby's share, 2026
- @t0 Basis on January 1 | $40,000
- @t1 Gifts to charity | $12,000
- @t2 Ordinary business income | $50,000
- @t3 Cash paid out to her | $50,000
- @t4 Tax-exempt interest | $4,000
- @t5 Fines | $2,000
- @t6 Her salary | $70,000
[right]
countdown
```

You saw at the start that Ruby goes into 2027 with a basis of $30,000. So let's do 2026, and see if you can get there. All of these are Ruby's share. [t0] She starts at $40,000. [t1] Koala gave to charity, [t2] and it had a good year. [t3] It paid her $50,000 in cash, as an owner. [t4] It earned some interest on a city bond, [t5] and it paid some fines. [t6] And it paid her a salary. They aren't in order, and one of them doesn't belong. [stop] Stop the video here, and work it out. [pause 8]

## The year, step by step (bridge)

```screen
# Ruby ends 2026 with $30,000
bridge h=470 $
- @b0 (start) Jan 1 | 40000
- @b1 1. Business income | +50000
- @b2 1. Exempt interest | +4000
- @b3 2. Cash paid out | -50000
- @b4 3. Fines | -2000
- @b5 4. Gifts to charity | -12000
- @b6 (total) Dec 31 | 30000
--- @wrong
# Four ways to miss it
table If you got | You probably
- @x1 $26,000 | Left out the tax-exempt interest
- @x2 $32,000 | Left out the fines
- @x3 $80,000 | Left out the cash
- (hl@why) @x4 $100,000 | Added her salary
```

[b0] Start with $40,000. [b1] Step one, the income. Add $50,000, [b2] and the $4,000 of interest, even though she doesn't pay tax on it. She's at $94,000. [b3] Step two, the cash. $50,000 comes out, and it's all covered by her basis, so none of it is taxed. [b4] Step three, the $2,000 of fines. [b5] And step four, the $12,000 of gifts, because a gift is a deduction. [b6] That leaves $30,000. [wrong] If you got something else, look here. [x1] $26,000 leaves out the interest. [x2] $32,000 leaves out the fines. [x3] $80,000 leaves out the cash. [x4] And $100,000 adds her salary. [why] Her salary has nothing to do with her basis. She's paid for her work, she's taxed on it, and Koala has already deducted it from the business income.

## Two orders, two results (orders)

```screen
# Her $30,000 covers the cash first
stack @law max=45000 The law's order: the cash, then the loss
- @l1 gray 20000 $20,000 ;; Cash, tax free
- @l2 gray 10000 $10,000 ;; Loss, deducted
- @l3 (hatch) 15000 $15,000 ;; Loss that has to wait
- (mark) @law 30000 Her basis
stack @oth max=45000 The other way around
- @o1 gray 25000 $25,000 ;; Loss, deducted
- @o2 gray 5000 $5,000 ;; Tax free
- @o3 green 15000 $15,000 ;; Taxed as a gain
- (mark) @oth 30000 Her basis
```

Now we can go back to 2027. Ruby starts the year with that $30,000. There's a loss of $25,000, and $20,000 of cash. [law] The cash is step two, and the loss is step four. So the cash goes first. [l1] $20,000 comes out, and it's tax free. [l2] That leaves $10,000 of basis, so she can deduct $10,000 of the loss. [l3] The other $15,000 isn't gone. It's suspended, and it waits for a year when she has basis again. [oth] Suppose that you did it the other way around. [o1] The loss would use up $25,000. [o2] Only $5,000 of the cash would be covered, [o3] and she'd have a gain of $15,000. That's the answer the exam is hoping you'll pick. So the order protects her cash, and what gets squeezed is the loss.

## More cash than basis (over)

```screen
# Past zero, the cash is a capital gain
stack @c max=18000 Cash in 2028: $18,000
- @c1 gray 10000 $10,000 ;; Tax free
- @c2 green 8000 $8,000 ;; Capital gain
- (mark) @c 10000 Her basis
note @noep Only when there are no old C corporation earnings ;; If there are, some of the cash can be a dividend
```

Can she ever have a gain? Sure. After 2027, her basis is zero. In 2028, her share of the income is $10,000, so that's her basis. [c] Then she takes out $18,000. [c1] The first $10,000 is tax free. [c2] The other $8,000 is more than her basis, and it's a capital gain. Notice that you add the year's income before you look at the cash. And the loss from 2027? It's still waiting, because the cash took everything. [noep] One warning. All of this assumes that Koala has no earnings left from years as a C corporation. If it does, there's another layer, and that's a video of its own.

## All of it on one screen (recap)

```screen
# Stock basis, one year at a time
recap
- @r1 Add all income | @r1b Even tax-exempt interest
- @r2 Subtract distributions | @r2b Past zero, a capital gain
- @r3 Subtract nondeductible expenses | @r3b Fines, half of meals
- @r4 Subtract losses and deductions | @r4b Past zero, they wait
```

Here it is on one screen. [r1] Add all of the income, [r1b] even the part that isn't taxed. [r2] Subtract the distributions. [r2b] If they go past zero, the rest is a capital gain. [r3] Subtract what nobody can deduct, [r3b] such as fines, and the part of business meals that you can't deduct. [r4] And last, the losses and deductions. [r4b] If they go past zero, the rest has to wait.

## Your turn (question)

Now you try one from the book. Nora owns all of Kodiak, and it's always been an S corporation. There's income, a loss, and a big distribution on the last day of the year. Put them in order. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# Nora's basis covers $50,000 of the cash
[left 52]
table Nora in 2026
- @a Basis on January 1 | $20,000
- @b Business income | 30,000
- (total) @c Basis before the cash | $50,000
- @d Distribution | 65,000
- (total) @e Capital gain | $15,000
[right]
answers
- @ok $15,000
- @x1 $20,000 ;; Takes the loss off first
- @x2 $35,000 ;; Uses only this year's income
- @x3 $45,000 ;; Leaves out this year's income
```

[a] Nora starts at $20,000. [b] Step one, add the $30,000 of income. [c] That's $50,000. [d] Step two, the distribution. She got $65,000, [e] and only $50,000 of it is covered, [ok] so she has a capital gain of $15,000. The $5,000 loss is step four, and there's nothing left for it, so it waits. [x1] $20,000 is what you get if the loss comes off before the cash. That's the wrong order again. [x2] $35,000 counts only this year's income, and forgets the $20,000 that she started with. [x3] And $45,000 does the opposite. It looks at her basis on January 1, and forgets to add the income.

## Where to go next (outro)

So income first, then cash, then fines, then losses. [links] The full chapter is free on cpabear.com, along with practice questions on all of this. [next] Ruby couldn't use all of her loss, because her stock basis ran out. In the next video, she lends Koala some money, and that gives her a second kind of basis. [date] See you there.
