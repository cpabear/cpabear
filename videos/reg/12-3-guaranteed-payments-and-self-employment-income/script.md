---
number: 12.3
title: Guaranteed payments // and self-employment income
subtitle: Paid first, whatever the year looks like
bear: coffee
links: General Partnership: the chapter, its practice questions, and a simulation
---

## A loss, and a bigger tax bill (hook)

```screen
[left 44]
image wilted-shop 4:3 ;; A bear in a garden apron behind a shop counter, holding a pay envelope and looking at shelves of wilted plants
[right]
# Why does only one of them have income?
table Cub's bad year |
- @l Cub Partners | A loss
- @h Hazel | A loss
- @f Felix | Income
```

Picture a bad year at the garden center. Hazel and Felix are equal partners, [l] and Cub Partners loses money. [h] Hazel puts half of the loss on her tax return. That makes sense. [f] But Felix has income, and he pays tax on it. It's the same business, in the same year. So how can one half of a loss be income? [title] It's because Felix gets paid first. In this video, you'll see how that payment changes both of their returns, and which part of it all gets hit with the self-employment tax.

## The first slice (slice)

```screen
# Felix's pay comes off before the split
stack max=130000 A good year: $130,000 before Cub pays Felix
- @g green 50000 $50,000 ;; Felix's pay for running the shop
- @h1 gray 40000 $40,000 ;; Hazel's half
- @f1 gray 40000 $40,000 ;; Felix's half
table | Guaranteed payment | Half of $80,000 | Income
- @h Hazel | $0 | $40,000 | @ht $40,000
- @f Felix | $50,000 | $40,000 | @ft $90,000
```

Start with a good year. Cub makes $130,000, before it pays Felix anything. Now, Felix runs the shop, and the partners agreed to pay him $50,000 for that, no matter how the year goes. That's a guaranteed payment. It's for a partner's work, or for the use of a partner's money, and it's set without looking at the partnership's income. [g] So it comes off first. Cub deducts it, like any other cost, and that leaves $80,000 of ordinary business income. [h1] Then they split what's left. Half goes to Hazel, [f1] and half goes to Felix. [h] So Hazel has $40,000 of income. [ht] [f] And Felix has two pieces, [ft] his pay, and his half of the $80,000. That's $90,000.

## Now a bad year (try)

```screen
# What does Felix report this time?
[left 56]
table A bad year |
- @a Income before Cub pays Felix | $20,000
- @b His guaranteed payment | $50,000
- @c His share of what is left | Half
[right]
countdown
```

Now make it a bad year. [a] This time, Cub makes only $20,000 before it pays Felix. [b] He still gets his $50,000, because it's guaranteed. [c] And the two of them split whatever's left. Assume that Felix has plenty of basis, so nothing limits a loss. What's the net amount that Felix reports from Cub? [stop] Stop the video here, and work it out. [pause 8]

## His pay makes the loss (worked)

```screen
# Paying Felix $50,000 makes the loss
stack max=50000
- @cov gray 20000 $20,000 ;; What Cub made
- @los (hatch) 30000 $30,000 ;; Cub's loss
table | Guaranteed payment | Half of the loss | Net
- @h Hazel | $0 | ($15,000) | @hn ($15,000)
- @f Felix | $50,000 | ($15,000) | @fn ==$35,000==
text @w Got $10,000? That treats his pay as a **distribution**.
```

Cub owes Felix $50,000. [cov] It only made $20,000. [los] So paying him pushes it $30,000 into a loss, and that loss gets split like anything else. [h] Hazel takes $15,000 of it, [hn] and that's all she has. [f] Felix takes $15,000, too, but he also reports the whole $50,000 that he was paid. [fn] So he ends up with $35,000 of ordinary income. [w] If you got $10,000, you split the $20,000 in half, as if Felix were just taking out profits. But he isn't. This is pay, and it's income to him, even when the business has none.

## Pay, or taking money out (versus)

```screen
# The same check can be two different things
table | Guaranteed payment | Distribution
- @r1 What it is | Pay for work or capital | A partner's own money
- @r2 Cub deducts it | @r2a Yes | @r2b No
- @r3 It is income to the partner | @r3a Yes | @r3b Generally not
- @r4 The partner's outside basis | @r4a No direct change | @r4b Goes down
```

So when you see a partner getting cash, find out what it's for. [r1] A guaranteed payment is for the partner's work, or the use of the partner's capital. A distribution is just a partner taking out profits, or capital, that already belong to them. [r2] Cub [r2a] deducts the first one, [r2b] and never the second. [r3] The first one [r3a] is income to the partner. [r3b] The second one generally isn't, because the partner already paid tax on the profits. [r4] And basis works the other way around. [r4a] A guaranteed payment in cash doesn't touch it directly. [r4b] A distribution brings it down.

## His health insurance counts, too (health)

```screen
# Cub also pays for Felix's health insurance
svg h=330
<trail y="176" stops="p1 200, p2 840, p3 1480" />
<g data-at="p1"><icon name="heart-pulse" x="200" y="62" size="84" /><text x="200" y="250" text-anchor="middle" font-weight="500">Cub pays $9,000</text><text x="200" y="300" text-anchor="middle" class="ax">For Felix's premiums</text></g>
<g data-at="p2"><icon name="badge-dollar-sign" x="840" y="62" size="84" /><text x="840" y="250" text-anchor="middle" font-weight="500">Guaranteed payment</text><text x="840" y="300" text-anchor="middle" class="ax">Income to Felix</text></g>
<g data-at="p3"><icon name="receipt-text" x="1480" y="62" size="84" /><text x="1480" y="250" text-anchor="middle" font-weight="500">His own deduction</text><text x="1480" y="300" text-anchor="middle" class="ax">In computing AGI</text></g>
text @not A partner is ==not an employee==, so this isn't a tax-free benefit
```

Here's one that hides. [p1] Say that Cub also pays $9,000 for Felix's health insurance, because he works there. For an employee, that's a tax-free benefit. [not] But a partner isn't an employee of the partnership. [p2] So the premiums are one more guaranteed payment. Cub deducts the $9,000, and Felix has $9,000 more of income. [p3] Then he can usually deduct it on his own return, as self-employed health insurance, unless he could have joined a subsidized plan through some other job, or through his spouse's.

## Who pays the self-employment tax (se)

```screen
# It depends on the partner, and on the income
table Is it self-employment income? | General partner | Limited partner
- @a Pay for work | @a1 Yes | @a2 Yes
- @b Share of business income | @b1 Yes | @b2 Generally not
- @c Share of gains and interest | @c1 No | @c2 No
--- @fel
# Felix's good year, for self-employment tax
stack max=96000 What Felix has from Cub
- @s1 green 50000 $50,000 ;; His pay
- @s2 green 40000 $40,000 ;; His share of the business income
- @s3 (hatch) 6000 $6,000 ;; Capital gain
eq @m $90,000 × 92.35% | @m2 = **$83,115**
```

Now for the other tax. A partner has no employer to withhold Social Security and Medicare tax, so the partner pays the self-employment tax. But on how much? [a] Pay for work counts, [a1] [a2] for any partner, and that includes those insurance premiums. [b] A share of the business income depends on who's getting it. [b1] For a general partner, it counts, because a general partner is in business. [b2] A limited partner is usually just an investor, so it generally doesn't. [c] And a share of capital gains, interest, or dividends doesn't count for anybody, [c1] [c2] and neither does rent from real estate. [fel] So take Felix, in the good year, before there was any insurance. He's a general partner. [s1] His pay counts, [s2] and so does his half of the business income. [s3] Cub also sold some stock that year, and his $6,000 of that gain stays out. That's $90,000 of self-employment income. [m] Then, just like for a sole proprietor, multiply by 92.35%, [m2] and he pays the tax on $83,115. A loss counts, too. In the bad year, he'd start from $35,000.

## The whole thing on one screen (recap)

```screen
# When a partner gets paid
recap
- @r1 The partnership deducts | @r1b Guaranteed payments
- @r2 Then the partners split | @r2b Whatever is left, even a loss
- @r3 The partner reports | @r3b The payment, plus a share
- @r4 A general partner's SE income | @r4b Pay for work, plus business income
- @r5 A limited partner's SE income | @r5b Pay for work
- @r6 Gains, interest, and rent | @r6b Taxed, but not SE income
```

So here's how it goes. [r1] The partnership deducts [r1b] a guaranteed payment, and never a distribution. [r2] Then the partners split [r2b] whatever's left, even if it's a loss. [r3] The partner who got paid reports [r3b] both of them, the payment, and a share of what's left. [r4] For self-employment tax, a general partner counts [r4b] pay for work, plus a share of the business income. [r5] A limited partner generally counts [r5b] only the pay for work. [r6] And gains, interest, and rent from real estate [r6b] are taxed, but they aren't self-employment income.

## Your turn (question)

Now you try one from the book. Ilsa is a 20% partner, and she gets a guaranteed payment and a distribution in the same year. Watch for one thing: is the partnership's income measured before her payment, or after it? [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# Ilsa has two pieces of income
[left 56]
table Ilsa's ordinary income |
- @a Guaranteed payment | $50,000
- @b 20% of $100,000 | 20,000
- @c Distribution | @c0 0
- (total) @d Ordinary income | $70,000
[right]
answers
- @x1 $20,000 ;; Leaves out her payment
- @ok $70,000
- @x2 $80,000 ;; Takes 20% of $150,000
- @x3 $95,000 ;; Adds the distribution
```

[a] Ilsa's guaranteed payment is $50,000, and she reports all of it. [b] The partnership's $100,000 is after guaranteed payments, so it's already been deducted. She takes 20% of that, which is $20,000. [c] The distribution is just money coming out, [c0] so it adds nothing. [d] That's $70,000. [ok] [x1] $20,000 is only her share, and leaves out what she was paid. [x2] $80,000 puts the payment back into the partnership's income, and takes 20% of $150,000. That taxes part of her payment twice. [x3] And $95,000 counts the distribution as income. It only brings down her basis.

## Where to go next (outro)

So a guaranteed payment comes off the top, and it's income to the partner who gets it, good year or bad. [links] The full chapter is free on cpabear.com, along with practice questions, and a simulation on guaranteed payments and self-employment income. [next] In the next video, we'll follow one partner's outside basis for three years. The second year has a loss that's bigger than her basis, and you'll see what happens to the part that doesn't fit. [date] See you there.
