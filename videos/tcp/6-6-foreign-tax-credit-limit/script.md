---
number: 6.6
title: The foreign tax credit limit
subtitle: Two baskets of foreign tax, and a lid on each one
bear: camera
voice: Boyd
spoken: shine
links: C Corporations: the chapter, its practice questions, and a simulation
---

## Taxed in both places (hook)

```screen
# Two countries __@a0=yellow tax the same income__
[left 38]
image twice-sliced-pie 1:1 w=440
[right]
big @a1 The U.S. gives you // __@a1b* a credit__ for the foreign tax
list plain
- @a2 But there is __@a2b* a limit__ on it
--- @job
# Koala Inc. made __@b0 $300,000 on a job in Japan__
stack max=300 $300,000, after the costs of the job
- @b1 gray 90 __@b1b $90,000__ ;; Japan's tax
- @b2 green 63 __@b2b* $63,000__ ;; U.S. tax at 21%
- @b3 (hatch) 147 $147,000 ;; What's left
--- @full
# What if the U.S. gave __@c0=yellow a credit for all of it__?
table The job in Japan | Amount
- @c1 U.S. tax on the job | $63,000
- @c2 Credit for all of Japan's tax | (90,000)
- (total) @c3 What the U.S. would get | ((@c3+0.3=black ($27,000)))
```

Sometimes [a0] two countries tax the same income. [a1] When that happens, the U.S. gives you [a1b] a credit for the foreign tax. [a2] But there's [a2b] a limit on it, and that's what this video is about. [job] Take Koala. Before it opened any shops in Japan, it sent Ana there to train some customers. [b0] After its costs, Koala made $300,000 on that job. [b1] Japan takes [b1b] $90,000 of it. [b2] But the U.S. taxes its own companies on what they make anywhere, so it wants 21%, too. [b2b] That's $63,000. [b3] So more than half of the money is gone. [full] That's why there's a credit. [c0] But how much should it be? [c1] The U.S. was only going to get $63,000 from this job. [c2] If the credit were the whole $90,000, [c3] the U.S. would lose another $27,000. It'd be paying part of Japan's tax. [title] In this video, we'll find [lid] the limit, get [income] the income that goes into it, and sort that into [baskets] two baskets. We'll see [apart] why they're kept apart, [after] what Koala pays, and what to do with [carry] the part that doesn't fit. Then we'll look at [taxes] which taxes count, and [pick] whether to take the credit at all.

## The lid (lid)

```screen
# The credit stops at __@d0* the U.S. tax on that income__
[left 38]
image height-bar 1:1 w=450
[right]
list plain
- @d1 The credit can't be more than // __@d1b the U.S. tax on the same income__
- @d2 And it can't be more than // __@d2b the foreign tax you paid__
- @d3 So take __@d3b* the smaller one__
--- @frac
# How to find __@e0* the lid__
eq @e1 U.S. tax | @e2 × foreign taxable income | @e3 ÷ all taxable income
list plain
- @e4 At a 21% rate, that's __@e4b* 21% of the foreign part__
- @e5 The job in Japan: 21% of $300,000 is __@e5b* $63,000__
--- @tryit
# Try it on __@f0 $100,000 of foreign income__
table Foreign rate | Foreign tax | U.S. tax | Credit
- @f1 30% | @f1b $30,000 | @f1c $21,000 | ((@f1d+0.2 $21,000))
- @f2 15% | @f2b 15,000 | @f2c 21,000 | ((@f2d+0.2 15,000))
```

The idea is simple. [d0] [d1] The credit can't be more than [d1b] the U.S. tax on the same income. [d2] And it can't be more than [d2b] what you paid. [d3] So you take [d3b] the smaller one. [frac] So how do you find that limit? [e0] Think of it as a lid. [e1] Take the whole U.S. tax bill, before any credits. [e2] Multiply it by the foreign part of your taxable income, [e3] and divide by all of your taxable income. [e4] If your rate is 21%, that comes out to [e4b] 21% of the foreign part. [e5] For the job in Japan, it was 21% of $300,000, [e5b] and that's the $63,000. [tryit] [f0] Try it on $100,000. [f1] Say that the other country charges 30%. [f1b] It gets $30,000, [f1c] but the U.S. tax is only $21,000. [f1d] So that's the credit, because that's the lid. [f2] Now say that it charges 15%. [f2b] It gets $15,000, [f2c] and the U.S. tax is the same. [f2d] So the credit is $15,000, because you never get more than you paid.

## What goes in the fraction (income)

```screen
# Koala Inc. makes money __@ga0 in three places__
cards h=250
- @ga1 ![staff-class] The job in Japan ;; $500,000
- @ga2 ![bond] Peru, interest on bonds ;; $100,000
- @ga3 ![bakery] The U.S. ;; $1,400,000
--- @costs
# The fraction uses __@g0* income after costs__
table Koala Inc.'s year | Japan job | Peru bonds | U.S.
- @g1 Gross income | @g1b $500,000 | @g2 $100,000 | @g3 $1,400,000
- @g4 Its own costs | @g4b (150,000) | @g4c 0 | @g4d (650,000)
--- @over
# Share the __@h0 $200,000 of overhead__, too
table Share of gross income | Japan job | Peru bonds | U.S.
- @h1 Out of $2,000,000 | @h1b 25% | @h1c 5% | @h1d 70%
- (total) @h2 Share of the overhead | @h2b $50,000 | @h2c $10,000 | @h2d $140,000
--- @taxable
# So __@i0* $390,000__ is foreign, out of $1,000,000
table Koala Inc.'s year | Japan job | Peru bonds | U.S.
- Gross income | $500,000 | $100,000 | $1,400,000
- Its own costs | (150,000) | 0 | (650,000)
- @i1 Share of the overhead | (50,000) | (10,000) | (140,000)
- (total) @i2 Taxable income | @i2 $300,000 | @i3 $90,000 | @i4 $610,000
text @i5 Skip the overhead, and __@i5b=yellow the lid comes out too high__
```

Here's the whole year for Koala. [ga0] It makes money in three places. [ga1] It has $500,000 of gross income from the job in Japan. [ga2] It has $100,000 of interest, on bonds from a company in Peru. [ga3] And it makes $1,400,000 at home. [costs] [g1] [g1b] [g2] [g3] But the fraction doesn't use these numbers. It uses taxable income, [g0] so the costs have to come off first. [g4] Some costs belong to one place. [g4b] Japan has $150,000, like Ana's plane tickets, and her pay. [g4c] Peru has none, [g4d] and the U.S. has $650,000. [over] [h0] But $200,000 is overhead, and it helps with everything. So Koala shares it out by gross income. [h1] The total is $2 million. [h1b] Japan is a quarter of that, [h1c] Peru is 5%, [h1d] and the U.S. is the rest. [h2] [h2b] So Japan takes $50,000 of the overhead, [h2c] Peru takes $10,000, [h2d] and the U.S. takes $140,000. [taxable] [i1] Take those off, too. [i2] That leaves $300,000 from Japan, [i3] $90,000 from Peru, [i4] and $610,000 from the U.S. [i0] So $390,000 is foreign, out of $1 million. [i5] It's easy to forget the overhead. And if you do, [i5b] your lid comes out too high.

## Two baskets (baskets)

```screen
# Foreign income goes __@j0 into baskets__
[left 38]
image foreign-tax-baskets 1:1 w=450
[right]
list plain
- @j1 __@j1b* General__: business income, // like the job in Japan
- @j2 __@j2b* Passive__: interest and dividends, // like the bonds in Peru
- @j3 A branch has its own, // and so does __@j3b a CFC's tested income__
--- @lids
# Each basket gets __@k0* a lid of its own__
text @ka U.S. tax before credits: 21% of $1,000,000 is __@kb $210,000__
table Basket | The fraction | Lid
- @k1 General: Japan | @k1b $300,000 of $1,000,000 | ((@k1c+0.2 $63,000))
- @k2 Passive: Peru | @k2b $90,000 of $1,000,000 | ((@k2c+0.2 $18,900))
--- @draw
# One basket is __@l0=yellow too full__, and one __@l1 has room__
svg h=510
<path d="M90 420H1560" stroke="var(--text)" stroke-width="3" />
<g data-at="b1"><column x="120" y="168" width="240" height="252" class="green" /><text x="430" y="312" font-weight="500">$63,000 credited</text></g>
<g data-at="b1o"><column x="120" y="44" width="240" height="108" class="gray" /><text class="ax" x="430" y="106">$27,000 doesn't fit</text></g>
<g data-at="b0"><path d="M90 160H390" fill="none" stroke="var(--text)" stroke-width="4" /><text x="430" y="173">Lid: $63,000</text><text x="240" y="484" text-anchor="middle" font-weight="500">Japan: $90,000</text></g>
<g data-at="b2"><column x="940" y="360" width="240" height="60" class="green" /><text x="1250" y="394" font-weight="500">$15,000 credited</text></g>
<g data-at="b2o"><path d="M910 344H1210" fill="none" stroke="var(--text)" stroke-width="4" /><text x="1250" y="330">Lid: $18,900</text></g>
<g data-at="b3"><text x="1060" y="484" text-anchor="middle" font-weight="500">Peru: $15,000</text></g>
```

Here's the part that people miss. You don't do this once. [j0] Foreign income goes into baskets. [j1] [j1b] The general basket holds business income, like the job in Japan. [j2] [j2b] The passive basket holds things like interest and dividends, so Peru goes in there. [j3] There are others. A branch in another country has its own basket, and so does [j3b] a controlled foreign corporation's tested income. [lids] [k0] And each basket gets a lid of its own. [ka] Koala's U.S. tax before credits is 21% of $1 million, [kb] or $210,000. [k1] Japan has [k1b] $300,000 of that million, [k1c] so its lid is $63,000. [k2] Peru has [k2b] $90,000, [k2c] so its lid is $18,900. [draw] Now put the foreign taxes in. [b0] Japan took $90,000. [b1] Koala can credit $63,000 of it, [b1o] and $27,000 doesn't fit. [l0] So that one's too full. [b3] Peru held back $15,000, [b2] and Koala can credit all of it. [b2o] [l1] There's still room under the lid.

## You can't pour it over (apart)

```screen
# Spare room in one basket __@m0=yellow can't help the other__
[left 38]
image jar-pour 1:1 w=430
[right]
big @m1 Peru's basket has $3,900 of room
list plain
- @m2 Can Japan's tax go in there? __@m2b=yellow No__
--- @why
# With __@n0 one lid for both__, more would fit
table One lid for everything | Amount
- @n1 Foreign tax, Japan and Peru | $105,000
- @n2 The lid: 21% of $390,000 | @n2b $81,900
- (total) @n4 The credit | ((@n4b $81,900))
--- @two
# With two baskets, __@n6* less fits__
table A lid for each basket | Foreign tax | Lid | Credit
- @n7 Japan | $90,000 | $63,000 | @n7b $63,000
- @n8 Peru | 15,000 | 18,900 | @n8b 15,000
- (total) @n9 The credit | | | ((@n9b $78,000))
text @n5 Low taxes in Peru __@n5b can't make room__ for Japan's
```

[m1] Peru's basket has $3,900 of room. [m2] Can Koala pour some of Japan's tax in there? [m2b] No. [m0] Spare room in one basket can't help the other. So what are the baskets for? [why] Say that [n0] there were one lid for everything. [n1] Koala paid $105,000 of foreign tax in all. [n2] It had $390,000 of foreign income, and 21% of that [n2b] is $81,900. [n4] So [n4b] that would be the credit. [two] Now keep the baskets apart. [n7] Japan's tax is $90,000, [n7b] but only $63,000 fits. [n8] Peru's is $15,000, [n8b] and all of it fits. [n9] [n9b] So the credit is $78,000, [n6] and that's less. [n5] Without the baskets, a company could buy some bonds in a country with low taxes, [n5b] just to make room for the high ones.

## What is left to pay (after)

```screen
# Both credits __@o0 come off the U.S. tax__
table Koala Inc.'s U.S. return | Amount
- @o1 Tax before credits | $210,000
- @o2 Credit for Japan, general | (63,000)
- @o3 Credit for Peru, passive | (15,000)
- (total) @o4 U.S. tax | ((@o4+0.3 $132,000))
--- @bar
# The foreign taxes __@oa cover part of it__
stack max=210 U.S. tax before credits: $210,000
- @ob gray 78 $78,000 ;; The two credits
- @od green 132 __@oe* $132,000__ ;; Koala Inc. pays the IRS
--- @chk
# The U.S. still taxes __@p0* everything made at home__
table Where the $132,000 comes from | Amount
- @p1 21% of $610,000 made in the U.S. | $128,100
- @p2 The room in Peru's basket | 3,900
- (total) @p3 U.S. tax | ((@p3+0.3 $132,000))
```

So here's the return. [o1] Start with $210,000. [o0] Both credits come off, [o2] $63,000 for Japan, [o3] and $15,000 for Peru. [o4] That leaves $132,000. [bar] So look at the whole $210,000. [oa] The taxes in Japan and Peru cover part of it. [ob] That's the two credits, $78,000 together, [od] and Koala pays the IRS [oe] the other $132,000. [chk] You can check that. Koala made $610,000 in the U.S., [p1] and 21% of that is $128,100. [p2] Then there's Peru. It charged less than the U.S. does, so Koala pays the difference here, and that's $3,900. [p3] It's the same $132,000. [p0] So the credit took care of the U.S. tax on Japan, and it didn't touch the tax on anything that Koala made at home.

## The part that didn't fit (carry)

```screen
# The extra __@q0 $27,000__ isn't lost yet
svg h=230
<arrow x="0" y="30" width="470" class="gray" way="back" data-at="q1" text="1 year back" />
<g data-at="q0"><text x="640" y="80" text-anchor="middle" font-weight="500">This year</text><text class="ax" x="640" y="134" text-anchor="middle">$27,000 over</text></g>
<arrow x="810" y="30" width="750" class="green" data-at="q2" text="Up to 10 years forward" />
<text class="ax" data-at="q3!" x="1560" y="180" text-anchor="end">After that, it's gone</text>
--- @same
# It stays __@q4* in the same basket__
[left 38]
image waiting-suitcase 1:1 w=440
[right]
list plain
- @q4b Japan's extra tax can only // help __@q4c general income__
- @q5 For a CFC's tested income, // there is __@q5b=yellow no carryover__
- @q6 If it doesn't fit this year, // __@q6b=yellow you lose it__
--- @nx
# Next year, __@r0* $12,000 of it__ finds room
table General basket, next year | Amount
- @r1 The lid: 21% of $200,000 from Canada | $42,000
- @r2 Canada's tax | (30,000)
- (total) @r3 Room for the old tax | ((@r3+0.2 $12,000))
text @r4 $27,000 - $12,000 = __@r4b $15,000__ still to carry
```

[q0] What about the $27,000 that didn't fit? It isn't lost yet. [q1] It goes back one year first, [q2] and whatever's left goes forward, for up to ten. [q3] After that, it's gone. [same] And [q4] it stays in the same basket the whole time. [q4b] The extra tax from Japan can only help [q4c] general income. [q5] There's one basket with [q5b] no carryover at all, and that's the one for a controlled foreign corporation's tested income. [q6] If that tax doesn't fit this year, [q6b] you lose it. [nx] So say that last year had no room, and next year, Koala makes $200,000 on a job in Canada. [r1] The lid on that is $42,000. [r2] Canada only takes $30,000, [r3] so there's $12,000 of room. [r0] Now $12,000 of the old tax from Japan gets used, [r4] and Koala carries [r4b] the other $15,000 to the year after.

## Which taxes count (taxes)

```screen
# Only __@s0* an income tax__ can be a credit
table A foreign tax | Credit it? | Deduct it?
- @s1 Income tax | @s1b __@s1b+0.2* Yes__ | @s1c If you'd rather
- @s2 Tax held back on interest | @s2b __@s2b+0.2* Yes__ | @s2c If you'd rather
--- @nocr
# These get __@sb=yellow no credit__
table A foreign tax | Credit it? | Deduct it?
- @s3 Sales tax or VAT | @s3b __@s3b+0.2=yellow No__ | @s3c Yes
- @s4 Tax on a dividend with // the 100% deduction | @s4b __@s4b+0.2=yellow No__ | @s4c __@s4c+0.2=yellow No__
text @s5 The U.S. __@s5b isn't taxing that dividend__
```

Which foreign taxes can go in a basket at all? [s0] [s1] An income tax can. [s1b] That's Japan's. [s1c] You could also deduct it, if you'd rather. [s2] And so can a tax that's held back on interest, [s2b] [s2c] because it takes the place of an income tax. That's Peru's. [nocr] Now for the ones that can't. [sb] They get no credit. [s3] A sales tax is one, and so is a value-added tax, or {VAT|V A T}. [s3b] There's no income in them. [s3c] You deduct them, like any other cost. [s4] Then there's a dividend from a foreign company that gets the 100% deduction. [s5] The U.S. [s5b] isn't taxing that dividend, so there's nothing to make up for. [s4b] You get no credit for the tax on it, [s4c] and no deduction.

## Credit, or deduct (pick)

```screen
# You choose __@t0 once a year__, for all of them
[left 38]
image two-ways-up-the-hill 1:1 w=450
[right]
list plain
- @t1 __@t1b* Credit__ all of your foreign // income taxes this year
- @t2 Or __@t2b* deduct__ all of them
- @t3 __@t3b=yellow Not some of each__
--- @cmp
# The credit __@u0* saves far more__
stack max=90 Japan's $90,000, deducted at 21%
- @u1 gray 18.9 $18,900 ;; Saved
stack @u2 max=90 Japan's $90,000, credited
- @u2b green 63 __@u2c* $63,000__ ;; Saved this year
- @u3 (hatch) 27 $27,000 ;; To carry
```

You may choose to deduct your foreign income taxes, instead of taking the credit. [t0] But you choose once a year, and it's for all of them. [t1] You can [t1b] credit them, [t2] or you can [t2b] deduct them. [t3] [t3b] You can't do some of each. [cmp] So is a deduction ever better? Take Japan's $90,000. [u1] If Koala deducts it, it saves 21% of that, or $18,900. [u2] With the credit, [u2b] [u2c] it saves $63,000, [u3] and it still has $27,000 to carry. [u0] So the credit is nearly always better.

## The whole thing (recap)

```screen
# __@vq Five steps__ to the credit
recap
- @v1 :receipt: Keep the income taxes | @v1b __@v1c* Deduct__ the others
- @v2 :shopping-basket: Sort the income | @v2b Into __@v2c* baskets__
- @v3 :minus: Take off the costs | @v3b With a share of __@v3c* the overhead__
- @v4 :percent: Find each lid | @v4b U.S. tax × __@v4c* basket ÷ everything__
- @v5 :scale: Compare the tax and the lid | @v5b Take __@v5c* the smaller one__
```

So there are [vq] five steps. [v1] Keep the income taxes, [v1b] and [v1c] deduct the others. [v2] Sort the income [v2b] [v2c] into baskets. [v3] Take off the costs, [v3b] with a share of [v3c] the overhead. [v4] Find the lid for each basket. [v4b] That's the U.S. tax, times [v4c] the basket's income, over all of it. [v5] Then compare the foreign tax and the lid, [v5b] and take [v5c] the smaller one. Add those up, and carry the rest.

## Where to go next (outro)

[links] A credit is there so that you don't pay twice, and it never pays you back more than the U.S. was going to take. [next] In the next video, we'll go back to companies that are controlled from here. We'll see who counts as an owner, what gets taxed each year, and how the foreign tax comes off. [date] Try explaining today's idea to somebody before then.
