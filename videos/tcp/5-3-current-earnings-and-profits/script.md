---
number: 5.3
title: Earnings and profits, // starting from taxable income
subtitle: What could the company really pay out?
bear: journal
---

## Twice what it made (hook)

```screen
[left 44]
image tax-return 1:1 w=430
[right]
# What could Grizzly really pay out?
doc Grizzly's tax return ;; 2026
- @t Taxable income | $20,000
- @x Tax at 21% | $4,200
- @l What's left | $15,800
text @e! Earnings and profits: ==@e+0.8 $40,000==
```

This is the bottom of Grizzly's tax return for 2026. [t] It says that the company made $20,000, [x] and that it owes $4,200 of tax. Morgan owns all of the stock, and she wants to know how much of this year's profit Grizzly could pay her. From these two lines, [l] you'd say a little under $16,000. [e] The tax law says $40,000. How can a company pay out twice what it made? [title] It can because the tax return wasn't built to answer that question. In this video, we'll start with taxable income, and turn it into the number that was. It's called earnings and profits.

## Four differences (idea)

```screen
# Two numbers answer two different questions
[left 68]
table The number | What it tells you
- @n1 Taxable income | @n1b What the company is taxed on
- @n2 Earnings and profits (E&P) | @n2b What it could pay its owners
note @n3 A payment to an owner is a dividend ;; @n3b Only when there is E&P behind it
[right]
image milk-dividend 1:1 w=360
--- @w
# The tax return doesn't follow the money
[left 68]
table What the return does | So you
- @a Leaves out money that came in | @a1 Add it
- @b Deducts what nobody paid | @b1 Add it back
- @c Deducts a cost too fast | @c1 Add back the extra
- @d Won't deduct what was paid | @d1 Subtract it
[right]
image section-351-control 1:1 w=360
```

First, why does anybody need another number? [n1] Well, taxable income [n1b] tells you what the company is taxed on. [n2] Earnings and profits, or E&P, [n2b] is a rough measure of what it could afford to pay its owners. [n3] In REG, you saw that a corporation's profits are taxed twice, and the second time is as a dividend. But a payment to an owner is a dividend [n3b] only when there's E&P behind it. [w] And you can't use taxable income for that, because it doesn't follow the money. There are four differences. [a] It leaves out some money that really came in. [a1] So you add it. [b] It takes some deductions that nobody ever paid. [b1] Add those back. [c] It takes some costs much faster than they're used up. [c1] Add back the extra. [d] And it won't deduct some things that the company really did pay. [d1] Those, you subtract.

## The three that go up (up)

```screen
# Three things push it up to $47,000
bridge h=330 $
- @s (start) Taxable income | 20000
- @d Dividends-received deduction | +4000
- @p Extra depreciation | +18000
- @i Tax-exempt interest | +5000
- @t (total) So far | 47000
table tight Why it comes back | The return | The money
- @d1 Dividends of $8,000 | @d2 Deducted $4,000 | @d3 Paid nobody
- @e1 Equipment for $20,000 | @e2 Deducted $20,000 | @e3 $2,000 this year
```

So let's do Grizzly's. [s] Start with $20,000. [d] Grizzly got $8,000 of dividends [d1] from another company, and the return let it deduct half of them. [d2] That's a $4,000 deduction. But did Grizzly pay $4,000 to anybody? [d3] No. It still has the money, so add it back. Next, depreciation. [e1] Grizzly bought $20,000 of equipment, and with bonus depreciation, [e2] it deducted the whole cost this year. E&P won't go that fast. It allows only straight-line depreciation, usually over a longer life, called {ADS|A D S}. [e3] This year, that's $2,000. [p] So the other $18,000 comes back. If Grizzly had used Section 179, it would be the same idea. E&P spreads that over five years. [i] And there's $5,000 of tax-exempt interest. It isn't taxed, but it's in the bank. [t] That's $47,000 so far.

## The three that go down (down)

```screen
# Three payments bring it down to $40,000
[left 68]
bridge h=360 min=30000 max=50000 $
- @s (start) So far | 47000
- @x Income tax | -4200
- @f A fine | -1000
- @m The other half of meals | -1800
- @t (total) green Current E&P | 40000
small The bars start at $30,000
eq @m1 $3,600 of meals | @m2 - $1,800 deducted | @m3 **= $1,800**
[right]
image buy-back 1:1 w=370
```

Now look for money that went out, with no deduction for it. [s] We're at $47,000. [x] The big one is the tax itself. A corporation can't deduct its federal income tax. But it can't hand that $4,200 to Morgan, either, so take it off. [f] Grizzly also paid a $1,000 fine. That isn't deductible, and the money's gone. [m1] And it spent $3,600 on business meals. Be careful with this one. [m2] The return already deducted half, so that half is inside the $20,000. [m3] [m] You only take off the other half. If you subtract all $3,600, you've counted some of it twice. [t] That leaves $40,000. It's called current E&P, and it means this year's.

## Before this year (roll)

```screen
# What is left after a $50,000 payment?
[left 68]
bridge h=400 $
- @a (start) January 1, 2024 | 10000
- @b E&P for 2024 | +30000
- @c! Dividend in 2024 | -40000
- @d! E&P for 2025 | +20000
- @e! (total) green January 1, 2026 | 20000
note @n! Grizzly paid $50,000, but only $40,000 comes out ;; @n2! The other $10,000 wasn't a dividend
[right]
image lastday 1:1 w=370
```

What about the years before this one? They have a balance of their own, called accumulated E&P. So let's see how that one moves. [a] At the start of 2024, Grizzly has $10,000. [b] It earns another $30,000 of E&P that year. Then it pays Morgan $50,000. What's left? [pause 2] You might say that it's $10,000 in the hole. [c] It isn't. It's zero. [n] A payment uses up E&P only as far as there is any. [n2] The last $10,000 wasn't a dividend, so it didn't come out of here. Losses can take E&P below zero, but payments can't. [d] So the next year, when Grizzly earns $20,000 and pays out nothing, [e] all $20,000 is still there at the start of 2026. If you'd let it go below zero, you'd have only $10,000 now, and your next dividend would be wrong, too.

## Up or down? (try)

```screen
[left 60]
# For E&P, do you add or subtract?
table tight Also in the year | Amount
- @a An old loss, deducted this year | $9,000
- @b Life insurance that it collected | 50,000
- @c A capital loss that it can't deduct | 6,000
- @d The part of a gift above the limit | 2,000
[right]
countdown Add or subtract?
image gift-estate-vault 1:1 w=280
```

There are more of these on the exam, so here are four to try. They aren't Grizzly's, so take each one by itself. [a] A net operating loss from an earlier year, that the return deducts this year. [b] Life insurance that the company collected. [c] A capital loss that it can't deduct yet. [d] And the part of a charitable gift that went over the limit. For each one, ask what happened to the money this year. [stop] Stop the video here, and work it out. [pause 8]

## Follow the money (solved)

```screen
# Ask what happened to the money this year
table | The money | For E&P
- @a Old loss, deducted now | @a1 Lost in an earlier year | @a2 Add $9,000
- @b Life insurance | @b1 Came in, and isn't taxed | @b2 Add 50,000
- @c Capital loss, not deducted | @c1 Lost this year | @c2 Subtract 6,000
- @d Gift above the limit | @d1 Paid this year | @d2 Subtract 2,000
note @e When the return deducts that gift in a later year ;; @e2 Add it back
```

[a] The old loss. [a1] That money was lost years ago, and nobody paid it this year. [a2] So add it back. [b] The life insurance [b1] came in, and the return leaves it out. [b2] Add it. [c] The capital loss [c1] is real. The company's out $6,000, even if the return won't let it use the loss yet. [c2] Subtract it. [d] And the gift. [d1] The money's gone, whatever the limit says. [d2] Subtract it. [e] Then someday, the rest of that gift is carried into a later year, and the return deducts it. [e2] That year, you add it back, because it's already been taken off here. So some of these come around twice.

## The whole thing (recap)

```screen
# From taxable income to E&P
[left 64]
list numbers
- @r1 Start ;; Taxable income
- @r2 Add ;; Money that the return leaves out
- @r3 Add back ;; Deductions that nobody paid, or that came too fast
- @r4 Subtract ;; Payments that the return won't deduct
- @r5 The years before ;; Add this year, take off what was paid, stop at zero
[right]
image loss-inside 1:1 w=380
```

Here's the whole thing. [r1] Start with taxable income. [r2] Add the money that the return left out. [r3] Add back deductions that nobody paid this year, like the one for dividends, and the extra depreciation. [r4] Then subtract what the company paid and couldn't deduct, and don't forget the income tax. [r5] And when you roll it from year to year, payments can bring it down to zero, but never below that.

## One from the book (question)

Now one from the chapter. Bear Co. has a page full of adjustments, and you've seen all of them. Two of them come with a pair of numbers, so work out how much to use. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# Bear's E&P comes out at $407,000
[left 56]
table Bear Co., 2026 | Amount
- @a Taxable income | $400,000
- @b Deduction for dividends | 26,000
- @c Extra depreciation | 60,000
- @d Tax-exempt interest | 12,000
- @e The fine, and half of the meals | (7,000)
- @g Income tax | (84,000)
- (total) @h Current E&P | $407,000
[right]
answers
- @x1 $347,000 ;; No extra depreciation
- @x2 $381,000 ;; Skips the $26,000
- @x3 $403,000 ;; Takes off all the meals
- @ok $407,000
```

[a] Start with $400,000. [b] The deduction for dividends comes back, $26,000. [c] Bonus depreciation was $90,000, and {ADS|A D S} allows $30,000, so $60,000 comes back. [d] Add the $12,000 of tax-exempt interest. Then what went out. [e] The $3,000 fine, and the half of the meals that wasn't deducted, $4,000. That's $7,000. [g] And there's $84,000 of income tax. [h] That leaves [ok] $407,000. Now the wrong answers. [x1] $347,000 leaves out the extra depreciation. [x2] $381,000 doesn't add back the deduction for dividends. [x3] And $403,000 takes off all $8,000 of the meals, but half of that was already deducted.

## Where to go next (outro)

So taxable income is what a company is taxed on, and E&P is what it could pay out. [links] The full chapter is free on cpabear.com, along with practice questions on all of this. [next] In the next video, Grizzly sends Morgan a check for $100,000. It has only $60,000 of E&P, counting the years before, so we'll find out what happens to the rest. [date] See you there.
