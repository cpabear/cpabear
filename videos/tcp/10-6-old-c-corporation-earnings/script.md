---
number: 10.6
title: Old earnings in an S corporation: // two orders for one distribution
subtitle: Why you might pick the bigger tax bill
bear: coins
voice: Boyd
spoken: shine
links: Tax Planning for S Corporations: the chapter, its practice questions, and a simulation
---

## The bigger bill (hook)

```screen
# An S corporation can still have __@h0 old earnings__
[left 38]
image old-chest 1:1 w=460
[right]
big @h1 Koala Inc., in 2030
list plain
- @h2 It has been an S corporation __@h2b since 2027__
- @h3 Before that, it was __@h3b a C corporation__
- @h4 Its earnings from back then are __@h4b* still in there__
--- @wa
# Why pick __@w0=yellow the bigger tax?__
[left 38]
image signpost 1:1 w=440
[right]
table Opal takes out cash | One order | The other
- @w1 Cash | @w1b $200,000 | @w1c $200,000
- @w2 Her tax | @w2b $8,000 | @w2c ((@w2d=black $18,000))
text @w3 Her accountant says to __@w3b* pick the $18,000__
```

Some S corporations used to be C corporations, and they can still have [h0] old earnings from those years. That changes what happens when the owner takes cash out. [h1] It's 2030, and Opal owns all of Koala. [h2] It's been an S corporation [h2b] since 2027. [h3] Before that, it was [h3b] a C corporation, [h4] and some of its earnings from back then are [h4b] still in there. [wa] Now Opal wants to take out [w1] [w1b] $200,000. There are two orders to do it in, [w1c] with the same cash on the same day. [w2] One way, she owes [w2b] $8,000 of tax. The other way, she owes [w2c] [w2d] $18,000. [w3] And her accountant is telling her to [w3b] pick the $18,000. [w0] Why? [title] In this video, we'll see [paths] where those two numbers come from, [passive] and what the old earnings can cost the company. We'll see [three] what happens after three years, [ways] and if there's another way out. [paper] Then we'll pay a dividend without any cash, [loss] and we'll see what a loss year does.

## The same cash, two orders (paths)

```screen
# The company has __@a0 two piles of earnings__
stack max=250000 Koala Inc., before any cash goes out
- @a1 gray 160000 $160,000 ;; @a1 AAA
- @a2 green 90000 $90,000 ;; @a2 Old earnings
table The pile | Where it's from | When it comes out
- @a3 AAA | @a3b S corporation years | @a3c __@a3d* No tax__
- @a4 Old earnings | @a4b C corporation years | @a4c __@a4d=yellow* A dividend__
--- @us
# The usual order: __@b0 AAA first__
stack max=200000 Opal's $200,000
- @b1 gray 160000 $160,000 ;; @b1 From AAA, no tax
- @b2 green 40000 $40,000 ;; @b2 A dividend
eq @b3 $40,000 | @b3b × 20% | @b4 = ((@b4b $8,000))
text @b5 And __@b5b=yellow* $50,000__ of old earnings is still there
--- @el
# The other order: __@c0 old earnings first__
stack max=200000 Opal's $200,000
- @c1 green 90000 $90,000 ;; @c1 A dividend
- @c2 gray 110000 $110,000 ;; @c2 From AAA, no tax
eq @c3 $90,000 | @c3b × 20% | @c4 = ((@c4b=black $18,000))
text @c5 And __@c5b* no old earnings__ are left
--- @lf
# She pays more now, and __@d0 owes less later__
table After the $200,000 goes out | The usual order | The other order
- @d1 Opal's tax in 2030 | @d1b $8,000 | @d1c $18,000
- @d2 Old earnings still to be taxed | @d2b $50,000 | @d2c __@d2d* $0__
- @d3 AAA, to take out with no tax | @d3b $0 | @d3c __@d3d* $50,000__
text @d4 The company has to choose this, and __@d4b everybody who got paid has to agree__
```

A company like this has [a0] two piles of earnings. [a1] One is called the accumulated adjustments account, or {AAA|triple A}. Here, it's $160,000. [a3] It comes from [a3b] the S corporation years, so Opal's already paid tax on it. When it comes out, [a3c] there's [a3d] no tax, as long as she has enough basis in her stock. And she has plenty. [a2] The other pile is $90,000 of old earnings. The exam calls them accumulated earnings and profits. [a4] They're from [a4b] the C corporation years, and she hasn't paid tax on them. When they come out, [a4c] it's [a4d] a dividend. [us] In the usual order, {AAA|triple A} [b0] goes first. [b1] So she gets $160,000 with no tax. [b2] The last $40,000 comes from the old earnings, so it's a dividend. [b3] Say that her rate [b3b] is 20%. [b4] That's [b4b] the $8,000. [b5] And [b5b] $50,000 of the old earnings is still there. [el] But Koala can elect to pay out [c0] the old earnings first. [c1] Now the first $90,000 is a dividend, [c2] and then $110,000 comes from {AAA|triple A}. [c3] The tax is on [c3b] $90,000, [c4] so it's [c4b] $18,000. [c5] But now, [c5b] no old earnings are left. [lf] So put them side by side. [d1] She pays [d1b] $8,000, [d1c] or $18,000. [d2] The usual order leaves [d2b] $50,000 that will be taxed someday. [d2c] The other one leaves [d2d] nothing. [d3] And look at {AAA|triple A}. The usual order [d3b] uses it up. The other one [d3c] saves [d3d] $50,000 of it, and she can take that out later with no tax. So [d0] the extra $10,000 is really the same tax, paid early. [d4] To do this, the company makes an election, [d4b] and every owner who got paid that year has to agree. Here, that's just Opal.

## What old earnings can cost (passive)

```screen
# Some of its income __@e0 is passive__
[left 38]
image warehouse 1:1 w=460
[right]
table Koala Inc. in 2030 | Money in | Passive
- @e1 Selling tents | @e1b $260,000 | @e1b $0
- @e2 Rent on an old warehouse | @e2b 100,000 | @e2c $100,000
- @e3 Interest and dividends | @e3b 40,000 | @e3c 40,000
- (total) @e4 All of it | @e4b $400,000 | @e4c ((@e4d=black $140,000))
--- @li
# The limit is a quarter __@f0 of all the money in__
stack max=400000 A quarter of $400,000
- @f1 gray 100000 $100,000 ;; @f1 The limit
- (hatch) @f1 300000 ;;
cap @f2 Koala Inc.'s passive income: $140,000
stack max=400000
- @f2 gray 100000 $100,000
- @f3 green 40000 $40,000 ;; @f3 Over the limit
--- @wo
# With old earnings, __@g0=yellow the company pays__
table Old earnings left at the end of the year? | The company's own tax
- @g1 None | @g1b __@g1c* No tax__
- @g2 Any at all | @g2b __@g2c=yellow* 21% of the extra__
eq @g3 $40,000 | @g3b × 21% | @g4 = ((@g4b=black $8,400)) for 2030
--- @ex
# Expenses __@i0 make it smaller__
table Say the passive income has expenses | Amount
- @i1 Passive income | @i1b $140,000
- @i2 Its expenses | @i2b (28,000)
- (total) @i3 What is left | @i3b $112,000
eq @i4 $112,000 | @i4b × 40,000 ÷ 140,000 | @i5 = $32,000
eq @i6 $32,000 | @i6b × 21% | @i7 = ((@i7b $6,720))
```

So why pay it early? Because old earnings can cost the company, too. Koala's tents aren't selling like they used to. [e1] In 2030, it sells [e1b] $260,000 of them. [e2] It also rents out [e2b] an old warehouse, [e3] and it gets [e3b] some interest and dividends. [e2c] [e3c] [e0] Those are called passive investment income. [e4] So out of [e4b] $400,000, [e4c] $140,000 [e4d] is passive. [li] There's a limit, and it's a quarter [f0] of all the money that comes in. The exam calls that gross receipts. [f1] So here, the limit is $100,000. [f2] Koala has $140,000, [f3] so it's over by $40,000. [wo] Does that matter? [g1] If there are no old earnings at the end of the year, [g1b] [g1c] it doesn't. [g2] But if there are any at all, [g0] the company pays a tax of its own, [g2b] and it's [g2c] 21% of the extra part. [g3] So that's $40,000, [g3b] times 21%, [g4] or [g4b] $8,400. [ex] What if that income [i0] has expenses? Say that the warehouse costs Koala $28,000 a year. [i1] Start with [i1b] the $140,000, [i2] and take off [i2b] the $28,000. [i3] That leaves [i3b] $112,000. [i4] You don't tax all of that. You take [i4b] the same share that was over the limit: 40 out of 140. [i5] That's $32,000. [i6] [i6b] And at 21%, [i7] the tax is [i7b] $6,720.

## Three years in a row (three)

```screen
# After three years, __@j0=yellow the election ends__
timeline 2030..2034 pad=130 w=300
- @j1 2030.5 2030 ;; Over the limit
- @j2 2031.5 2031 ;; Over the limit
- @j3 2032.5 2032 ;; Over the limit
- @j4 2033.5 2033 ;; __@j4b=yellow* A C corporation__
- @j5 span gray 2030..2033 $8,400 of tax each year
text @j6 It usually has to wait __@j6b five years__ to come back
--- @co
# So compare __@k0 three years__ of tax
table If every year is like 2030 | Keep them | Clear them out
- @k1 Opal's tax on the dividend | @k1b $8,000 | @m1 $18,000
- @k2 The company's tax, three years | @k2b 25,200 | @m2 __@m2b* 0__
- (total) @k3 All of the tax | @k3b ((@k3c=black $33,200)) | @m3 ((@m3b $18,000))
small @k5 Opal can take the company's tax off her own income, so that helps a little.
--- @en
# And look where __@k6 each one ends up__
table On January 1, 2033 | Keep them | Clear them out
- @k4 Old earnings still to be taxed | @k4b __@k4c=yellow* $50,000__ | @m5 $0
- @k7 Is it an S corporation? | @k7b __@k7c=yellow* No__ | @m6 __@m6b* Yes__
text @m7 So the bigger tax in 2030 __@m7b* was the better deal__
```

It gets worse. Go back to the $8,400, with no expenses. [j1] Say that 2030 is over the limit, [j2] and 2031, [j3] and 2032. That's three years in a row, with old earnings left at the end of each one. [j4] So on January 1, 2033, [j0] the election ends, and Koala is [j4b] a C corporation again. [j5] It also paid that $8,400 three times. [j6] And it usually has to wait [j6b] five years to become an S corporation again. [co] So let's compare [k0] all three years. First, say that Koala keeps the old earnings. [k1] Opal pays [k1b] $8,000 on her dividend. [k2] The company pays [k2b] $25,200. [k3] That's [k3b] [k3c] $33,200. [k5] Opal can take the company's tax off her own income, so that helps a little. Now say that it clears them out in 2030. [m1] She pays $18,000. [m2] No old earnings are left at the end of the year, so the company pays [m2b] nothing. [m3] So [m3b] $18,000 is all of it. [en] And look where [k6] each one ends up. [k4] If it keeps them, there's still [k4b] [k4c] $50,000 that nobody has paid tax on. [m5] If it clears them out, there's nothing left. [k7] And is Koala still an S corporation? [k7b] [k7c] No, if it kept them. [m6] And [m6b] yes, if it didn't. [m7] So the bigger tax in 2030 [m7b] was the better deal.

## Is there another way? (ways)

```screen
# Not all rent __@n0 is passive__
buckets h=250
- @n1 ![landlord-keeps-building] The tenant runs it
  - @n2 The tenant cleans it, // fixes it, and runs it
  - @n3 The rent __@n3b=yellow is passive__
- @n4 ![hands-on-landlord] The company runs it
  - @n5 Its own people give // tenants real services
  - @n6 The rent is __@n6b not passive__
--- @la
# Could it sell __@la0 something big?__
[left 38]
image empty-lot 1:1 w=460
[right]
list plain
- @la1 Say that it sells extra land __@la1b for $300,000__
- @la2 The land cost __@la2b $260,000__
- @la3 For an investment, __@la3b* only the gain counts__
- @la4 So that adds just __@la4b $40,000__
--- @ld
# Selling land only helps __@o0=yellow a little__
table Koala Inc. in 2030 | Without the sale | With the sale
- @o2 All the money in | $400,000 | @o2b $440,000
- (total) @o3 The limit, a quarter | $100,000 | @o3b $110,000
- @o4 Passive income | $140,000 | @o4b $140,000
text @o5 It is __@o5b=yellow* still over__
--- @sx
# So what __@p0 really works?__
list plain
- @p1 Expenses __@p1b=yellow* don't change the limit__
- @p2 More tents would help, __@p2b but only this year__
- @p3 With no old earnings, __@p3b* there is no limit to worry about__
```

But is there another way to get under the limit? Maybe. [n0] Not all rent is passive. [n1] At this warehouse, the tenant runs everything. [n2] It cleans the place, and it fixes it. [n3] So the rent [n3b] is passive. [n4] But say that Koala ran it, [n5] and its own people gave the tenants real services. [n6] Then the rent [n6b] isn't passive anymore. [la] Could it sell [la0] something big, just to bring in more money? [la1] Say that it sells some extra land [la1b] for $300,000. [la2] It cost [la2b] $260,000. You'd think that the whole price counts. [la3] But for an investment like that, [la3b] only the gain does. [la4] So that adds [la4b] just $40,000. [ld] [o2] The total goes from $400,000 to [o2b] $440,000. [o3] The limit goes up to [o3b] $110,000. [o4] And with [o4b] $140,000 of passive income, [o5] Koala is [o5b] still over. So it only helps [o0] a little. [sx] So what [p0] really works? [p1] Expenses make the tax smaller, but they [p1b] don't change the limit. That test looks at income before any expenses. [p2] Selling more tents would help, [p2b] but only for that one year. [p3] If the old earnings are gone, though, [p3b] there's no limit to worry about, this year or any year.

## A dividend on paper (paper)

```screen
# What if the company __@q0 needs its cash?__
[left 38]
image paper-money 1:1 w=440
[right]
big @q1 This is called __@q1b a deemed dividend__
list plain
- @q2 It __@q2b acts as if__ it paid the old earnings to Opal
- @q3 She __@q3b acts as if__ she put it all back in
- @q4 __@q4b* No money moves__
--- @wd
# It changes __@r0 two things__
table On the last day of the year | What it does
- @r1 The dividend | @r1b __@r1c=yellow* She pays tax__
- @r2 The money put back | @r2b __@r2c* Her basis goes up__
- @r3 AAA | @r3b The same
--- @mx
# It can use __@s0 some cash, and some paper__
table Opal in 2030 | Dividend | Stock basis
- @s1 Before | @s1b $0 | @s1c $300,000
- @s2 Real cash | @s2b 30,000 | @s2c __@s2d=yellow* 0__
- @s3 On paper | @s3b 60,000 | @s3c __@s3d* 60,000__
- (total) @s4 After | @s4b $90,000 | @s4c ((@s4d $360,000))
--- @wt
# She still __@t0=yellow owes the tax__
list plain
- @t1 The cash that she got: __@t1b $30,000__
- @t2 The tax that she owes: __@t2b=yellow* $18,000__
- @t3 With no cash at all, she pays it __@t3b=yellow* from her own pocket__
```

All of that took $200,000 of cash. [q0] What if Koala needs its cash? There's another election, [q1] and it's called [q1b] a deemed dividend. [q2] On the last day of the year, Koala [q2b] acts as if it paid its old earnings to Opal. [q3] Then she [q3b] acts as if she put it all right back in. [q4] But [q4b] no money moves. [wd] So what changes? There are [r0] two things. [r1] The dividend is on paper, but the tax is real, [r1b] so she [r1c] pays it. [r2] And the money that she put back counts as if she paid it in. [r2b] So [r2c] the basis in her stock goes up. [r3] What about {AAA|triple A}? [r3b] It stays the same. [mx] You can also [s0] mix them. Say that Koala can spare $30,000 of cash, and it does the rest on paper. [s1] Opal's basis starts [s1b] [s1c] at $300,000. [s2] The cash comes from the old earnings first, [s2b] so all $30,000 is a dividend. [s2c] A dividend [s2d] doesn't change her basis. [s3] There's $60,000 of old earnings left, [s3b] and that goes out on paper. It's a dividend, too. [s3c] But it comes back in, so it adds [s3d] $60,000 to her basis. [s4] In all, she has [s4b] a $90,000 dividend, [s4c] and her basis is [s4d] $360,000. [wt] But be careful with this one. [t0] She still owes the tax. [t1] She got [t1b] $30,000 of cash, [t2] and [t2b] $18,000 of it goes to the IRS. [t3] If it were all on paper, she'd have to pay that [t3b] from her own pocket.

## In a year with a loss (loss)

```screen
# A loss comes off __@u0 after the cash__
[left 38]
image torn-tent 1:1 w=460
[right]
table Say Koala Inc. has a bad year | Amount
- @u1 AAA on January 1 | @u1b $80,000
- @u2 Old earnings | @u2b $50,000
- @u3 Loss for the year | @u3b __@u3c=yellow* (90,000)__
- @u4 Cash paid to Opal | @u4b $80,000
text @u5 Loss first? Then she would have __@u5b=yellow a $50,000 dividend__
--- @rt
# The cash goes __@v0 first__
table AAA | Amount
- @v1 On January 1 | @v1b $80,000
- @v2 Cash paid to Opal | @v2b __@v2c* (80,000)__
- @v3 Loss for the year | @v3b (90,000)
- (total) @v4 At the end of the year | @v4b ((@v4c=black (90,000)))
text @v5 All $80,000 came from AAA, so there is __@v5b* no dividend__
```

One last thing. What if the company has a loss? Here's a different year. [u1] Koala starts it with [u1b] $80,000 in {AAA|triple A}, [u2] and [u2b] $50,000 of old earnings. [u3] It loses [u3b] [u3c] $90,000, [u4] and it pays Opal [u4b] $80,000. [u5] If you took off the loss first, {AAA|triple A} would be gone, and [u5b] $50,000 of her cash would be a dividend. But the law doesn't do that. [u0] The loss waits. [rt] [v1] Start with [v1b] the $80,000. [v2] The cash [v0] goes first, [v2b] so all [v2c] $80,000 comes from {AAA|triple A}. [v3] Then the loss [v3b] comes off, [v4] and {AAA|triple A} ends the year at [v4b] [v4c] minus $90,000. A loss can take it below zero. [v5] So Opal has [v5b] no dividend at all.

## Before the next distribution (recap)

```screen
# When there are __@z0 old earnings__
recap
- @x1 :list-ordered: The usual order | @x1b AAA, old earnings, __@x1c* basis, then gain__
- @x2 :arrow-up-down: The election | @x2b __@x2c* Old earnings__ go first
- @x3 :file-text: No cash | @x3b __@x3c* A dividend on paper__
- @x4 :shield: Why pay early? | @x4b No tax on passive income, __@x4c* and no lost election__
- @x5 :trending-down: A loss year | @x5b The cash goes __@x5c* before the loss__
```

So here's what to remember when a company has [z0] old earnings. [x1] The usual order is [x1b] {AAA|triple A}, then the old earnings, [x1c] then any basis that's left, and then gain. [x2] With the election, [x2b] the [x2c] old earnings go first. [x3] If there's no cash, [x3b] you can pay [x3c] a dividend on paper. [x4] Why pay the tax early? [x4b] So that passive income can't cost the company a tax, [x4c] or its election. [x5] And in a loss year, [x5b] the cash goes [x5c] before the loss.

## Where to go next (outro)

[links] So when a company used to be a C corporation, don't only ask what's cheapest this year. [next] In the next video, a partner puts land into a partnership. Its old gain comes with it, and there are three ways that the gain can come back. [date] We'll see you there.
