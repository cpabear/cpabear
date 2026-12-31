---
number: 6.6
title: The foreign tax credit limit
subtitle: Two baskets of foreign tax, and a lid on each one
bear: camera
---

## Taxed in both places (hook)

```screen
# Two countries want a piece of the same income
stack max=300 Koala's income from a job in Japan: $300,000
- @j gray 90 $90,000 ;; Japan's tax
- @u green 63 $63,000 ;; U.S. tax at 21%
- @r (hatch) 147 $147,000 ;; What's left
table tight If the U.S. gave a credit for everything | Amount
- @c1 U.S. tax on the job | $63,000
- @c2 Credit for all of Japan's tax | (90,000)
- (total) @c3 What the U.S. would get | ($27,000)
```

Before Koala opened any shops in Japan, it sent Ana there to train some customers. After its costs, Koala made $300,000 on that job. [j] Japan takes $90,000 of it. [u] But the U.S. taxes its own companies on what they make anywhere, so it wants 21%, too, and that's $63,000. [r] Now more than half of the money is gone. So the U.S. gives Koala a credit for the tax that it paid to Japan. How much should it be? [c1] The U.S. was only going to get $63,000 from this job. [c2] If the credit were the whole $90,000, [c3] the U.S. would lose another $27,000. It'd be helping Japan collect its tax. So there's a limit. [title] In this video, you'll work out that limit from the start, and see what happens to the part that doesn't fit.

## The lid (lid)

```screen
# The credit stops at the U.S. tax on that income
eq U.S. tax | @f1 × foreign taxable income | @f2 ÷ all taxable income
table A tax on $100,000 of income | Foreign tax | U.S. tax | Credit
- @h At a 30% rate | $30,000 | $21,000 | @h1! $21,000
- @l At a 15% rate | 15,000 | 21,000 | @l1! 15,000
```

The idea is simple. The credit can't be more than the U.S. tax on the same income. To find that, you take the whole U.S. tax bill before any credits, [f1] and multiply it by the foreign part of your taxable income, [f2] over all of it. Try it on $100,000. The U.S. tax is $21,000 either way. [h] If the other country charges 30%, how much is the credit? [h1] $21,000, because that's the lid. [l] And if it charges 15%? [l1] Then it's $15,000, because you never get more than you paid. So it's the smaller of the two.

## What goes in the fraction (income)

```screen
# The fraction uses income after costs
table tight Koala's year | Japan job | Peru bonds | U.S. | Total
- @g Gross income | $500,000 | @g2 $100,000 | @g3 $1,400,000 | @g3 $2,000,000
- @d Its own costs | (150,000) | 0 | (650,000) | (800,000)
- @o Share of overhead | @o1! (50,000) | @o2! (10,000) | @o2! (140,000) | (200,000)
- (total) @t Taxable income | @t1! $300,000 | @t1! $90,000 | @t1! $610,000 | $1,000,000
```

Here's the whole year for Koala. [g] It has $500,000 of gross income from the job in Japan, [g2] and $100,000 of interest on bonds from a company in Peru. [g3] The rest is from the U.S. The fraction doesn't use these numbers. It uses taxable income, so the costs have to come off first. [d] Some costs belong to one place, like Ana's plane tickets and her pay. [o] But $200,000 is overhead, and it helps with everything. So Koala shares it out by gross income. Japan has a quarter of that, [o1] so it takes $50,000. [o2] Peru takes $10,000, and the U.S. takes the rest. [t] [t1] That leaves $300,000 from Japan, and $90,000 from Peru, out of $1 million in all. If you skip the overhead, your lid comes out too high, and the exam has a choice waiting for you.

## Two baskets (baskets)

```screen
# Each basket gets a lid of its own
eq $210,000 | @m1 × $300,000 ÷ $1,000,000 | @m2! **= $63,000**
table tight Kind of income | Foreign tax | Lid
- @k1 General: business, like the job | $90,000 | @m2! $63,000
- @k2 Passive: interest, and dividends | @k3 15,000 | @p2! 18,900
--- @draw
# One basket is too full, and one has room
svg h=510
<path d="M90 420H1680" stroke="var(--text)" stroke-width="3" />
<g data-at="b1"><column x="120" y="168" width="240" height="252" class="green" /><text x="430" y="312" font-weight="500">$63,000 credited</text></g>
<g data-at="b1o"><column x="120" y="44" width="240" height="108" class="gray" /><text class="ax" x="430" y="106">$27,000 doesn't fit</text></g>
<g data-at="b1"><path d="M90 160H390" fill="none" stroke="var(--text)" stroke-width="4" /><text x="430" y="173">Lid: $63,000</text><text x="240" y="484" text-anchor="middle" font-weight="500">General, Japan</text></g>
<g data-at="b2"><column x="1020" y="360" width="240" height="60" class="green" /><text x="1330" y="394" font-weight="500">$15,000 credited</text></g>
<g data-at="b2o"><path d="M990 344H1290" fill="none" stroke="var(--text)" stroke-width="4" /><text x="1330" y="330">Lid: $18,900</text></g>
<g data-at="b2"><text x="1140" y="484" text-anchor="middle" font-weight="500">Passive, Peru</text></g>
```

Now for the part that gets missed. You don't do this once. Foreign income goes into baskets, and each basket gets a lid of its own. [k1] The general basket holds business income, like the job in Japan. [k2] The passive basket holds things like interest and dividends, so Peru goes in there. [k3] Peru held back $15,000 of tax. Koala's U.S. tax before credits is 21% of $1 million, or $210,000. So what's the lid on Japan? [m1] It has $300,000 of the $1 million. [pause 3] [m2] It's $63,000. [p2] And with $90,000 of income, the lid on Peru is $18,900. [draw] So look at the two of them. [b1] Japan's basket is full. Koala can credit $63,000, [b1o] and $27,000 doesn't fit. [b2] Peru's isn't. Koala credits all $15,000, [b2o] and there's still room under the lid.

## You can't pour it over (apart)

```screen
# Spare room in one basket can't help the other
[left 70]
table Koala's credit | One lid for both | Two baskets
- @s1 Foreign tax | $105,000 | $105,000
- @s2 The lid | $81,900 | $63,000, and $18,900
- @s3 Credit | $81,900 | @s4! ==@s4+0.5 $78,000==
text @s5 The low tax in Peru can't make room for Japan's
[right]
image globe 1:1 w=340
```

Peru's basket has $3,900 of room. Can Koala pour some of Japan's tax in there? No, and that's the reason for the baskets. [s1] It paid $105,000 of foreign tax in all. [s2] If there were one lid for everything, it'd be $81,900, [s3] and Koala would get all of that. [s4] But with two baskets, it's $63,000 and $15,000, so the credit is $78,000. [s5] Without that rule, a company could buy some bonds in a country with low taxes, just to make room for the high ones.

## What Koala pays (after)

```screen
# Both credits come off the U.S. tax
[left 68]
table Koala's U.S. return | Amount
- @w1 Tax before credits | $210,000
- @w2 Credit, general | (63,000)
- @w3 Credit, passive | (15,000)
- (total) @w4 U.S. tax | $132,000
[right]
image loss-four-hurdles 1:1 w=360
--- @chk
# The U.S. still taxes everything made at home
[left 68]
table Where the $132,000 comes from | Amount
- @v1 21% of $610,000 made in the U.S. | $128,100
- @v2 The room in Peru's basket | 3,900
- (total) @v3 U.S. tax | $132,000
[right]
image passport 1:1 w=360
```

So here's the return. [w1] Start with $210,000, [w2] take off $63,000 for Japan, [w3] and $15,000 for Peru. [w4] Koala pays $132,000. [chk] You can check that. [v1] Koala made $610,000 in the U.S., and 21% of that is $128,100. [v2] Peru charged less than the U.S. does, so Koala pays the difference here, $3,900. [v3] It's the same $132,000. The credit wiped out the U.S. tax on Japan, and it didn't touch the tax on anything Koala made at home.

## The part that didn't fit (carry)

```screen
# The extra $27,000 goes back one year, then forward ten
svg h=250
<arrow x="0" y="30" width="470" class="gray" way="back" data-at="n1" text="1 year back" />
<g data-at="n0"><text x="640" y="80" text-anchor="middle" font-weight="500">This year</text><text class="ax" x="640" y="134" text-anchor="middle">$27,000 over</text></g>
<arrow x="810" y="30" width="870" class="green" data-at="n2" text="Up to 10 years forward" />
<text class="ax" data-at="n3!" x="1680" y="180" text-anchor="end">After that, it's gone</text>
list plain
- @q1 It stays in the general basket
- @q2 Tax on a CFC's tested income can't be carried at all
```

[n0] What about the $27,000 that didn't fit? It isn't lost yet. [n1] It goes back one year first, [n2] and whatever's left goes forward, for up to ten. [n3] After that, it's gone. [q1] It stays in the same basket the whole time. So it only helps in a year when Koala's general income is taxed lightly somewhere. [q2] There's one basket with no carryover at all, and it's the one for a {CFC|C F C}'s tested income. If that tax doesn't fit this year, you lose it.

## Credit, or deduct (taxes)

```screen
# Only an income tax can be a credit
[left 70]
table A foreign tax | Credit it? | Deduct it?
- @x1 Income tax | Yes | ==@ch Instead, if you like==
- @x2 Tax held back on interest | Yes | Instead, if you like
- @x3 Sales tax or VAT | No | Yes
- @x4 Tax on a dividend with the 100% deduction | No | No
[right]
image ship 1:1 w=340
--- @cmp
# The credit saves far more than a deduction
[left 68]
table Japan's $90,000 | What it saves this year
- @y1 Deducted | @y1b! $18,900
- @y2 Credited | @y2b! $63,000, and $27,000 to carry
[right]
image bakery 1:1 w=360
```

Which foreign taxes can go in a basket? [x1] An income tax can, [x2] and so can a tax that's held back on interest, because it takes the place of one. [x3] A sales tax or a value-added tax can't. You deduct it, like any other cost. [x4] And with a dividend that gets the 100% deduction, you get nothing for the tax on it. The U.S. isn't taxing that dividend, so there's nothing to make up for. You may choose to deduct an income tax instead of taking the credit. [ch] But you choose once a year, and for all of them. [cmp] Is a deduction ever better? [y1] Take Japan's $90,000. If Koala deducts it, [y1b] it saves 21% of that, or $18,900. [y2] [y2b] With the credit, it saves $63,000, and it still has $27,000 to carry. So the credit is nearly always better.

## The whole thing (recap)

```screen
# Five steps to the credit
[left 66]
recap
- @r1 Keep the income taxes | @r1b Other foreign taxes are deducted
- @r2 Sort the income | @r2b General, passive, tested income
- @r3 Take off the costs | @r3b With a share of the overhead
- @r4 Find each lid | @r4b U.S. tax × basket ÷ everything
- @r5 Take the smaller one | @r5b Then add up, and carry the rest
[right]
image hurdles 1:1 w=360
```

So there are five steps. [r1] Keep the income taxes, [r1b] and deduct the others. [r2] Sort the income into baskets. [r2b] [r3] Take off the costs, [r3b] with a share of the overhead. [r4] Find the lid for each basket. [r4b] [r5] Then take the smaller number, the tax or the lid, [r5b] add them up, and carry the rest.

## One from the book (question)

Here's one from the book. Bear Co. has the same two baskets, and the taxable income has been worked out for you. So you can start with the lids. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# One basket is over, and one is under
[left 52]
table tight Bear Co. | General | Passive
- @a1 Share | 30% | 5%
- @a2 Lid | $126,000 | $21,000
- @a3 Tax paid | 180,000 | 10,000
- @a4 Credit | $126,000 | $10,000
[right]
answers
- @ok $136,000
- @x1 $126,000 ;; The general basket alone
- @x2 $147,000 ;; One lid for everything
- @x3 $190,000 ;; All of the foreign tax
```

[a1] General income is $600,000 of $2 million, or 30%, and passive income is 5%. [a2] So take 30% and 5% of the $420,000 of U.S. tax. The lids are $126,000 and $21,000. [a3] Now look at what it paid. General is way over, and passive is under. [a4] So it's $126,000, and $10,000. [ok] Together, that's $136,000. [x1] If you got $126,000, you forgot about the passive basket. [x2] With $147,000, you used one lid for everything. [x3] And $190,000 is all of the tax, with no lid at all. The other $54,000 goes back a year, and then forward.

## Where to go next (outro)

That's the end of groups and borders. A credit is there so that you don't pay twice, and it never pays you back more than the U.S. was going to take. [links] The full chapter is free on cpabear.com, along with practice questions and simulations. [next] In the next video, we'll start on S corporations and partnerships. An owner puts property into a company, and takes some out, and only one of those trips is taxed. [date] See you there.
