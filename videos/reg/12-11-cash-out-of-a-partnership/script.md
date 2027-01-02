---
number: 12.11
title: Cash out of // a partnership
subtitle: When a partner takes something out, and when it is taxed
bear: coffee
voice: Boyd
spoken: shine
links: General Partnership: the chapter, its practice questions, and a simulation
---

## Cash out is usually not taxed (hook)

```screen
# A partner __@a0 takes cash out__ of the partnership
[left 38]
image pay-window 1:1 w=500
[right]
big @a1 Is that cash taxed? // __@a1b* Usually not__
list plain
- @a2 What a partner takes out // is called __@a2b a distribution__
--- @lm
# But there is __@lm0 a limit__
[left 38]
image jar-plain 1:1 w=480
[right]
big @l1 The limit is the partner's __@l1b* outside basis__
list plain
- @l2 What the partner __@l2b put in__, // and has __@l2c already been taxed on__
- @l3 And a __@l3b share of the debt__
- @l4 Cash above the limit __@l4b=yellow is taxed__
```

When a partner [a0] takes cash out of a partnership, [a1] is that cash taxed? [a1b] Usually, it's not. [a2] What a partner takes out is called [a2b] a distribution, and most of them are tax-free. [lm] But there's [lm0] a limit. [l1] It's the partner's [l1b] outside basis, which means the partner's tax basis in the partnership itself. [l2] You can think of it as what the partner [l2b] put in, and has [l2c] already been taxed on. [l3] It also counts the partner's [l3b] share of the partnership's debt. [l4] Cash up to that limit is tax-free. Cash [l4b] above it is taxed. [title] In this video, we'll see [why] why most cash isn't taxed, and what happens when it goes [past] past the limit. Then a partner takes out [things] a truck instead, and another one gets [small] some land that his basis can't cover. We'll see what cash does [loss] in a year with a loss. And at the end, a partner [leave] leaves for good.

## Why most cash is not taxed (why)

```screen
# Honey Partners __@m0 roasts coffee__
[left 42]
image roastery 1:1 w=540
[right]
big @m1 A __@m1b general partnership__
list plain
- @m2 Ruby owns __@m2b half__
- @m3 Hugo owns __@m3b the other half__
--- @pr
# In 2026, it makes __@pr0 $80,000__
buckets h=210
- @p1 ![tax-return] The profit
  - @p2 Ruby is taxed on __@p2b $40,000__
  - @p3 Even if she __@p3b takes out nothing__
- @p4 ![cash] The cash
  - @p5 She takes out __@p5b $25,000__
  - @p6 It is __@p6b* not taxed again__
--- @br
# Her outside basis __@br0 keeps count__
bridge h=400 $
- @b1 (start) January 1 | ((@b1b=black 30000))
- @b2 Her half // of the profit | ((@b2b +40000))
- @b3 The cash // she took | ((@b3b=black -25000))
- @b4 (total) December 31 | ((@b4b 45000))
--- @gp
# A partner's pay __@g0=yellow is not a distribution__
[left 38]
image salary-or-draw 1:1 w=480
[right]
big @g1 Pay for work, whatever the profit, // is __@g1b a guaranteed payment__
list plain
- @g2 It is taxed __@g2b as income__
- @g3 It does __@g3b* not use up basis__
```

Honey Partners [m0] roasts coffee. [m1] It's [m1b] a general partnership. [m2] Ruby owns [m2b] half, [m3] and Hugo owns [m3b] the other half. [pr] In 2026, it makes [pr0] $80,000. [p1] A partnership doesn't pay income tax on its profit. Its partners do. [p2] So Ruby is taxed on her half, [p2b] $40,000, [p3] even if she [p3b] takes out nothing. [p4] Now, the cash. [p5] During the year, she takes out [p5b] $25,000. If that were taxed, too, she'd pay twice on the same money. [p6] So it's [p6b] not taxed again. [br] Her outside basis [br0] keeps count. [b1] She starts the year at [b1b] $30,000. [b2] Her half of the profit adds [b2b] $40,000, because she's been taxed on it. [b3] The cash takes away [b3b] $25,000. [b4] So she ends at [b4b] $45,000. And that's how much more she could take out with no tax. [gp] Just don't mix this up with a partner's pay, which [g0] isn't a distribution. [g1] When a partner is paid for work, whatever the profit is, that's [g1b] a guaranteed payment. [g2] It's taxed [g2b] as income, [g3] and it doesn't [g3b] use up any basis.

## When cash goes past the limit (past)

```screen
# In 2027, __@n0 Hugo takes out cash__, too
[left 34]
image polar-portrait 1:1 w=420
[right]
table Hugo in 2027 | Amount
- @n1 Outside basis, January 1 | ((@n1b=black $18,000))
- @n2 His half of the profit | ((@n2b=black 10,000))
- @n3 The cash he takes, in June | ((@n3b=black 24,000))
--- @dt
# Then the partnership __@d0 pays off a loan__
[left 36]
image loan 1:1 w=440
[right]
eq @d1 $16,000 | @d2 × 50% | @d3 = ((@d3+0.3=black $8,000))
list plain
- @d4 Hugo's half of the debt // was __@d4b part of his basis__
- @d5 Now it is gone, so it counts // as __@d5b* cash that he took out__
--- @ic
# First, add __@i0 the whole year's profit__
[left 36]
image calendar 1:1 w=440
[right]
eq @i1 $18,000 | @i2 + $10,000 | @i3 = ((@i3+0.3=black $28,000))
text @i4 He took the cash in June, // but __@i4b* the full year's profit__ still goes first
--- @cm
# Then take away __@c0 everything that counts as cash__
stack max=32000 What his basis can cover
- @c1 gray 28000 __@c1b $28,000__ ;; With the year's profit
stack max=32000 What he took out
- @c2 dark 24000 __@c2b $24,000__ ;; Cash
- @c3 green 8000 __@c3b $8,000__ ;; Debt that is gone
eq @c4 $32,000 | @c5 - $28,000 | @c6 = ((@c6+0.3 $4,000)) of gain
--- @kd
# What kind of __@k0 gain__ is it?
[left 36]
image jar-over 1:1 w=440
[right]
list plain
- @k1 It is taxed as if he had __@k1b sold his interest__ // in the partnership
- @k2 So it is usually __@k2b* a capital gain__
- @k3 His outside basis stops at __@k3b $0__
--- @er
# It is easy to __@e0=yellow leave something out__
table If you forget | Hugo's gain would be
- @e1 This year's profit | __@e1b=yellow $14,000, too much__
- @e2 The loan | __@e2b=yellow $0, too little__
- @e3 (total) Nothing | ((@e3b $4,000))
```

In 2027, [n0] Hugo takes out cash, too. [n1] His outside basis starts the year at [n1b] $18,000. [n2] His half of the profit is [n2b] $10,000. [n3] And in June, he takes out [n3b] $24,000. [dt] Later that year, the partnership [d0] pays off a loan. [d1] It was $16,000, [d2] and Hugo's half [d3] was $8,000. [d4] That half was [d4b] part of his basis, as if he'd put the money in himself. [d5] Now the debt is gone, so the law treats it [d5b] as cash that he took out. [ic] So is any of this taxed? First, you add [i0] the whole year's profit. [i1] He had $18,000. [i2] The profit adds $10,000, [i3] and that's $28,000. [i4] He took the cash in June, but [i4b] the full year's profit still goes first. [cm] Then you take away [c0] everything that counts as cash. [c1] His basis can cover [c1b] $28,000. [c2] He took [c2b] $24,000 in cash, [c3] and [c3b] $8,000 of debt is gone. [c4] That's $32,000. [c5] Take away the $28,000, [c6] and $4,000 is above the limit. That's his gain. [kd] What kind of [k0] gain is it? [k1] It's taxed as if he'd [k1b] sold his interest in the partnership. [k2] So it's usually [k2b] a capital gain. [k3] And his outside basis stops at [k3b] zero. It never goes below. [er] It's easy to [e0] leave something out here. [e1] If you forget the year's profit, [e1b] you get $14,000 of gain, which is too much. [e2] If you forget the loan, [e2b] you get no gain at all. [e3] With everything in, [e3b] it's $4,000.

## A truck instead of cash (things)

```screen
# What if Ruby gets __@t0 the coffee truck__?
[left 38]
image coffeetruck 1:1 w=500
[right]
big @t1 She also gets __@t1b $10,000 of cash__
list plain
- @t2 The truck is worth __@t2b=yellow $30,000__
- @t3 Its tax basis is __@t3b $20,000__
- @t4 Ruby's outside basis is __@t4b $45,000__
--- @st
# The cash goes first, __@s0 and then the truck__
stack max=45000 Ruby's outside basis: $45,000
- @s1 dark 10000 __@s1b $10,000__ ;; Cash
- @s2 green 20000 __@s2b $20,000__ ;; The truck
- @s3 gray 15000 __@s3b $15,000__ ;; Still there
list plain
- @s4 The truck goes at __@s4b* its tax basis__, not its value
- @s5 There is __@s5b no gain__
--- @la
# The extra value is taxed __@l0 later__
[left 38]
image truck-sale 1:1 w=480
[right]
eq @l1 $30,000 | @l2 - $20,000 | @l3 = ((@l3+0.3=black $10,000))
list plain
- @l4 The truck's tax basis __@l4b came along with it__
- @l5 So if Ruby sells it for $30,000, // she has __@l5b* $10,000 of gain__
```

Partners can take out other things, too. What if Ruby gets [t0] the partnership's coffee truck? [t1] She also gets [t1b] $10,000 of cash. [t2] The truck is worth [t2b] $30,000. [t3] But its tax basis, in the partnership's hands, is [t3b] $20,000. [t4] And Ruby's outside basis is the [t4b] $45,000 that we worked out. [st] The cash goes first, [s0] and then the truck. [s1] The cash uses up [s1b] $10,000 of her basis. [s2] The truck uses up [s2b] $20,000. [s3] And [s3b] $15,000 is still there. [s4] Notice that the truck goes at [s4b] its tax basis, not its value. [s5] And there's [s5b] no gain, even though the truck is worth more. [la] So is that extra value never taxed? It is, but [l0] later. [l1] The truck is worth $30,000, [l2] and its basis is $20,000, [l3] so $10,000 hasn't been taxed yet. [l4] That basis [l4b] came along with the truck. [l5] So if Ruby sells it for $30,000, [l5b] she has $10,000 of gain then.

## When basis is too small (small)

```screen
# Hugo gets cash, __@h0 and a piece of land__
[left 38]
image empty-lot 1:1 w=480
[right]
big @h1 It is a later year, // and his outside basis is __@h1b $16,000__
list plain
- @h2 He gets __@h2b $6,000 of cash__
- @h3 The land's tax basis is __@h3b $25,000__
--- @ft
# The land __@f0 does not fit__
stack max=25000 Hugo's outside basis: $16,000
- @f1 dark 6000 __@f1b $6,000__ ;; Cash
- @f2 green 10000 __@f2b $10,000__ ;; Left for the land
stack max=25000 The land's tax basis: $25,000
- @f3 green 10000 __@f3b* $10,000__ ;; Hugo's basis in it
- @f4 (hatch) 15000 $15,000 ;; __@f4b=yellow Does not fit__
text @f5 There is still __@f5b no gain__
--- @al
# What if __@g0 the cash alone__ is too much?
table Hugo's basis is $16,000 | $6,000 of cash | $21,000 of cash
- @g1 His gain | $0 | @g1b ((@g1b+0.3 $5,000))
- @g2 His basis in the land | 10,000 | @g2b ((@g2b+0.3=black 0))
- @g3 His outside basis | 0 | @g3b 0
text @g4 Generally, only __@g4b* cash__ can make a gain. Property can't
```

But what if a partner's basis is too small? In a later year, Hugo gets some cash, [h0] and a piece of land. [h1] By then, his outside basis is [h1b] $16,000. [h2] He gets [h2b] $6,000 of cash, [h3] and the land's tax basis is [h3b] $25,000. [ft] You can see that the land [f0] doesn't fit. [f1] The cash goes first, and uses up [f1b] $6,000. [f2] That leaves [f2b] $10,000 for the land. [f3] So Hugo's basis in the land is just [f3b] $10,000. [f4] The other $15,000 [f4b] doesn't fit. [f5] But that [f5b] isn't a gain. It means that he'll have more gain on the day he sells the land. [al] And what if [g0] the cash alone is too much? Say that he gets $21,000 of cash with the land. [g1] His basis is $16,000, so [g1b] he has $5,000 of gain. [g2] Then nothing is left for the land, [g2b] so his basis in it is zero. [g3] And his outside basis is zero, [g3b] both ways. [g4] So generally, only [g4b] cash can make a gain, and that includes debt that goes away. Property doesn't.

## Cash in a year with a loss (loss)

```screen
# In 2028, the roastery __@x0 loses money__
table Ruby in 2028 | Amount
- @x1 Outside basis, January 1 | ((@x1b=black $36,000))
- @x2 Cash that she takes out | ((@x2b=black 14,000))
- @x3 Her half of a city fine | ((@x3b=black 2,000))
- @x4 Her half of the loss | ((@x4b=black 30,000))
--- @or
# The loss __@o0 goes last__
bridge h=400 $
- @o1 (start) January 1 | ((@o1b=black 36000))
- @o2 The cash | ((@o2b=black -14000))
- @o3 The fine | ((@o3b=black -2000))
- @o4 (total) Room for // the loss | ((@o4b 20000))
--- @wy
# Why does the cash __@w0 go before the loss__?
buckets h=200
- @w1 ![cash] __@w1+0.3 Cash first__
  - @w2 Her cash is __@w2b* not taxed__
  - @w3 Some of the loss __@w3b has to wait__
- @w4 ![torn-report] __@w4+0.3=yellow Not the loss first__
  - @w5 It would use up her basis
  - @w6 And then __@w6b=yellow her cash would be taxed__
--- @wt
# So part of the loss __@v0 has to wait__
stack max=30000 Ruby's half of the loss: $30,000
- @v1 green 20000 __@v1b $20,000__ ;; Deducted in 2028
- @v2 (hatch) 10000 __@v2b $10,000__ ;; Waits for more basis
list plain
- @v3 It can wait __@v3b for years__
- @v4 If she sells her interest first, __@v4b=yellow it is gone for good__
--- @jn
# What if she takes the cash __@j0 in January__?
table Ruby's $30,000 loss | Cash in December | Cash in January
- @j1 Room for the loss | $20,000 | @j1b ((@j1b+0.3=black $34,000))
- @j2 Deducted in 2028 | 20,000 | @j2b ((@j2b+0.3 30,000))
- @j3 Has to wait | 10,000 | @j3b 0
list plain
- @j4 But in 2029, __@j4b=yellow that cash needs basis, too__
- @j5 She has __@j5b $4,000__ left, plus what 2029 brings
--- @fo
# Basis is only __@q0 the first limit__
[left 38]
image loss-four-hurdles 1:1 w=480
[right]
list numbers
- @q1 __@q1b Outside basis__
- @q2 __@q2b The at-risk limit__
- @q3 __@q3b The passive activity limit__
- @q4 __@q4b The excess business loss limit__
```

Now for a harder year. In 2028, the roastery [x0] loses money. [x1] Ruby starts that year at [x1b] $36,000. [x2] She takes out [x2b] $14,000 of cash. [x3] Her half of a city fine, which nobody can deduct, is [x3b] $2,000. [x4] And her half of the loss is [x4b] $30,000. [or] The order matters here, because the loss [o0] goes last. [o1] Start with [o1b] $36,000. [o2] Take away the cash, [o2b] $14,000, [o3] and then the fine, [o3b] $2,000. [o4] That leaves [o4b] $20,000 of room for the loss. [wy] Why does the cash [w0] go before the loss? Well, it helps the partner. [w1] With the cash first, [w2] her cash [w2b] isn't taxed, [w3] and some of the loss just [w3b] has to wait. [w4] With the loss first, [w5] it would use up all of her basis, [w6] and [w6b] then her cash would be taxed. [wt] So part of the loss [v0] has to wait. [v1] She deducts [v1b] $20,000 in 2028. [v2] The other [v2b] $10,000 waits until she has more basis, from new profit, say, or more money that she puts in. [v3] It can wait [v3b] for years. [v4] But if she sells her interest first, [v4b] it's gone for good. [jn] What if she waits, and takes the cash [j0] in January? [j1] Then there's more room for the loss. [j1b] Only the fine comes off first, so it's $34,000. [j2] So she [j2b] deducts all $30,000 in 2028, [j3] and [j3b] nothing has to wait. [j4] But be careful. In 2029, [j4b] that cash needs basis, too. [j5] After the loss, she has just [j5b] $4,000 left, plus whatever 2029 brings. [fo] And basis is only [q0] the first limit on a loss. [q1] After [q1b] outside basis, [q2] it has to pass [q2b] the at-risk limit, [q3] then [q3b] the passive activity limit, [q4] and then [q4b] the excess business loss limit.

## When a partner leaves (leave)

```screen
# So far, every partner __@y0 stayed__
[left 42]
image retiring-partner-farewell 1:1 w=500
[right]
big @y1 That is __@y1b a current distribution__
list plain
- @y3 Now Hugo __@y3b leaves for good__
- @y4 That is __@y4b* a liquidating distribution__
- @y5 His basis __@y5b has to be used up__
--- @bn
# He gets cash, and some __@bn0 coffee beans__
[left 34]
image beans 1:1 w=420
[right]
table Hugo leaves | Amount
- @z1 His outside basis | $40,000
- @z2 The cash | (12,000)
- @z3 The beans, at __@z3b* their tax basis__ | (8,000)
- @z4 (total) Basis that is left | ((@z4b $20,000))
text @z5 That is __@z5b a capital loss__
--- @on
# A loss is allowed __@u0 only with these three__
buckets h=220
- @u1 ![cash] __@u1+0.3 Cash__
  - @u1 Money in hand
- @u2 ![beans] __@u2+0.3 Inventory__
  - @u2b Things that it sells
- @u3 ![invoice] __@u3+0.3 Unrealized receivables__
  - @u3b Money that customers owe
  - @u4 __@u4 Not taxed yet__
--- @ro
# What if he also gets __@ro0 a delivery van__?
stack max=40000 Hugo's outside basis: $40,000
- @i5 dark 12000 __@i5b $12,000__ ;; Cash
- @i6 gray 8000 __@i6b $8,000__ ;; The beans
- @i7 green 20000 __@i7b $20,000__ ;; The van takes the rest
text @i8 So there is __@i8b=yellow no loss__
--- @sd
# Here are the two, __@sd0 side by side__
table | Current | Liquidating
- @r1 The partner | Stays | Leaves
- @r2 Cash above basis | __@r2b A gain__ | @r2c __@r2c+0.2 A gain__
- @r3 Basis that is left | Stays // outside basis | @r3b Goes to other // property he gets
- @r4 A loss | __@r4b=yellow Never__ | @r4c __@r4c+0.2* Only with those three__
```

So far, every partner [y0] stayed. [y1] When they stay, it's called [y1b] a current distribution. [y3] Now say that Hugo [y3b] leaves for good. [y4] What he gets on his way out is [y4b] a liquidating distribution. [y5] The big difference is that his basis [y5b] has to be used up, because there won't be any partnership interest left to hold it. [bn] Say that he gets cash, and some [bn0] coffee beans. [z1] His outside basis is $40,000. [z2] The cash takes away $12,000. [z3] The beans take away $8,000, because [z3b] that's their tax basis in the partnership, and they can't take more. [z4] So [z4b] $20,000 of basis is left, with nowhere to go. [z5] That's [z5b] a capital loss. [on] But a loss is allowed [u0] only when he gets nothing but these three things. [u1] One is cash. [u2] Another is inventory, [u2b] the things that the business sells. [u3] And the third is unrealized receivables, [u3b] which is money that customers owe, [u4] and nobody has been taxed on yet. [ro] So what if he also gets [ro0] a delivery van? [i5] The cash still takes [i5b] $12,000, [i6] and the beans still take [i6b] $8,000. [i7] But now the van takes all the rest, [i7b] $20,000. That's his basis in it, whatever it was before. [i8] And [i8b] there's no loss. [sd] Here are the two kinds, [sd0] side by side. [r1] In a current distribution, the partner stays, and in a liquidating one, the partner leaves. [r2] Cash above basis [r2b] is a gain [r2c] in both. [r3] When some basis is left, a partner who stays just keeps it. [r3b] For one who leaves, it goes to the other property. [r4] And a loss [r4b] never happens in a current distribution. [r4c] In a liquidating one, it takes those three things alone.

## Cash out on one screen (recap)

```screen
# When a partner takes something out
recap
- @re1 :wallet: Cash | @re1b Not taxed, __@re1c* up to outside basis__
- @re2 :landmark: Less debt | @re2b Counts __@re2c* as cash__
- @re3 :truck: Property | @re3b After the cash, __@re3c* at its tax basis__
- @re4 :list-ordered: A loss | @re4b Goes __@re4c* last__, and may have to wait
- @re5 :door-open: Leaving | @re5b A loss only with cash, inventory, // and __@re5c* unrealized receivables__
```

Here's the whole thing on one screen. [re1] Cash [re1b] isn't taxed, [re1c] up to the partner's outside basis. [re2] When a partner's share of debt goes down, [re2b] that counts [re2c] as cash. [re3] Property [re3b] comes after the cash, [re3c] at its tax basis, and never makes a gain of its own. [re4] A loss [re4b] goes [re4c] last, so some of it may have to wait. [re5] And a partner who leaves [re5b] can have a loss, but only with cash, inventory, [re5c] and unrealized receivables.

## Where to go next (outro)

[links] So before you look at the cash, work out the basis. It tells you how much can come out without tax. [next] In the next video, we'll follow an LLC that changes how it's taxed, and see when that change costs something.
