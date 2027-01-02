---
number: 5.8
title: A net operating loss // after the company is sold
subtitle: The old losses come out a little at a time
bear: piggy
voice: Boyd
spoken: shine
links: C Corporations: the chapter, its practice questions, and a simulation
---

## For sale, with losses (hook)

```screen
# A company is sold. What about __@a1 its old losses__?
[left 38]
image loss-inside 1:1 w=450
[right]
table Panda Industries | It lost
- @l1 In 2023 | ((@l1b=black $500,000))
- @l2 In 2024 | ((@l2b=black 700,000))
- (total) @l Old losses | ((@lb $1,200,000))
--- @t
# Are they __@ti2 worth $252,000__ to Wren?
stack max=252 What Otis says: 21% of $1,200,000
- @t1 gray 252 __@t1b $252,000__
stack @w max=252 What they can save her in a normal year
- @w green 16.8 __@w1=yellow $16,800__
text @gt The old losses are __@gt1* behind a gate__
```

When a company is sold, what happens to [a1] its old losses? Otis is selling Panda Industries, and Wren is buying all of it. The company had two bad years. [l1] It lost [l1b] $500,000 in 2023, [l2] and [l2b] $700,000 in 2024. [l] That's [lb] $1,200,000, and it never got to use any of it. [t] "Those losses are worth a lot to you," Otis says. "Panda's going to make money again, and at 21%, [t1] they'll save you [t1b] [ti2] $252,000 in tax. So I want that added to the price." Should she pay it? [w] She shouldn't. Once she owns the company, those losses can save only about [w1] $16,800 in a normal year. [gt] That's because they go [gt1] behind a kind of gate. [title] In this video, we'll see [nol] what one of these losses is, [change] what closes the gate, [gate] how much gets through, [worth] and what the losses are really worth.

## What is an old loss? (nol)

```screen
# What is __@ti1 a net operating loss__?
[left 36]
image coins-down 1:1 w=430
[right]
list plain
- @n1 One year's deductions are __@n1b more than its income__
- @n2 For most companies, it __@n2b can't go back__ // to an earlier year
- @n3 It goes forward, __@n3b* with no end date__
small @n4 This is for losses from __@n4b after 2017__
--- @in
# How did it __@ti2 lose $700,000__ in 2024?
table Panda Industries | 2024
- @m1 From sales | $865,000
- @m2 Dividends from a company it partly owns | ((@m2b=black 100,000))
- @m3 What it cost to run | ((@m3b=black (1,600,000)))
- @m4 The deduction for dividends, 65% | ((@m4b (65,000)))
- (total) @m5 The loss | ((@m5b* ($700,000)))
--- @out
# These two __@ti3=yellow don't make it bigger__
cards h=270
- @g1 ![donation-jar] Gifts to charity ;; They go forward alone, // for __@g1b five years__
- @g2 ![share-drop] A loss on stock it sold ;; A capital loss, // with __@g2b its own rules__
```

First, what is an old loss? It's called [ti1] a net operating loss. [n1] It's what you have when one year's deductions [n1b] are more than its income. [n2] For most companies, it [n2b] can't go back to an earlier year. [n3] It goes forward, [n3b] and there's no end date. [n4] That's for losses [n4b] from after 2017, and both of Panda's are. [in] So how did it [ti2] lose $700,000 in 2024? [m1] It had $865,000 from sales, [m2] and [m2b] $100,000 of dividends from a company that it owns a part of. [m3] And it cost [m3b] $1,600,000 to run the business. [m4] There's a deduction for those dividends, too. It's 65% here, [m4b] so that's $65,000. In most years there's a limit on it, but when it makes a loss bigger, you take all of it. [m5] That's how you get [m5b] $700,000. [out] And two things [ti3] don't make the loss bigger. [g1] Gifts to charity go forward by themselves, [g1b] for five years. [g2] And if Panda sold some stock for less than it paid, that's a capital loss, [g2b] and it has its own rules.

## What closes the gate? (change)

```screen
# Why does the law care __@ti1 who owns the stock__?
[left 36]
image buying-the-empty-shell 1:1 w=430
[right]
list plain
- @s1 Somebody could buy a company // __@s1b=yellow just for its losses__
- @s2 So there is a rule: __@s2b Section 382__
- @s3 It looks for __@s3b* an ownership change__
--- @how
# What is __@ti2 an ownership change__?
[left 36]
image stake 1:1 w=420
[right]
list numbers
- @h1 Go back __@h1b three years__
- @h2 Take the owners with __@h2b at least 5%__
- @h3 Add up how much they went up
- @h4 Is it __@h4b* more than 50 points__?
--- @tb
# How much does it __@ti3 go up__ if Wren buys in?
table What she buys | New part | Ownership change?
- @a All of it at once | @a0 __@a0b 100 points__ | @a1 __@a1b Yes__
- @b 35% in 2025, and 20% in 2026 | @b0 __@b0b 55 points__ | @b1 __@b1b Yes__
- @r 30%, and Reed buys 25% | @r0 __@r0b 55 points__ | @r1 __@r1b Yes__
- @d Exactly 50% | @d0 __@d0b 50 points__ | @d1 __@d1b=yellow No__
--- @old
# What if the first piece is __@ti4 older than that__?
timeline 0..6 pad=130 w=420
- @w3 span green 3..6 The last three years
- @p1 1.5 __@p1b 35%__ ;; June 30, 2022
- @p2 6 __@p2b 20%__ ;; December 31, 2026
text @cc Only __@cc1 20 points__ count, so there is __@cc2* no change__
```

Why would the law care [ti1] who owns the stock? [s1] Well, somebody could buy a company that has nothing left but its losses, [s1b] just to use them. [s2] So there's a rule about it, in [s2b] Section 382. [s3] It looks for [s3b] an ownership change. [how] How do you [ti2] find one? [h1] Go back [h1b] three years. [h2] Take everybody who owns [h2b] at least 5%. [h3] And add up how much their part has gone up. [h4] If that comes to [h4b] more than 50 percentage points, it's an ownership change. [tb] So how much does it [ti3] go up with Wren? [a] She's buying all of it, [a0] so that's [a0b] 100 points, [a1] and there's [a1b] no question. [b] What if she buys 35% one year, and 20% the next? [b0] That's [b0b] 55 points, [b1] so it's still [b1b] a change. It doesn't help to do it in pieces. [r] And it doesn't have to be one person. If Wren buys 30%, and Reed buys 25%, [r0] that's [r0b] 55 points again, [r1] and [r1b] a change. [d] And what about exactly 50%? [d0] [d0b] 50 points [d1] [d1b] isn't enough. It has to be more. [old] But say that the first piece is [ti4] older. [w3] Here are the last three years. [p1] She bought [p1b] the 35% back in 2022, [p2] and [p2b] the 20% now. The first piece is outside of the three years. [cc] So she's gone up by only [cc1] 20 points, and [cc2] there's no change.

## How big is the gate? (gate)

```screen
# The gate comes from __@ti1 two numbers__
[left 36]
image open-gate 1:1 w=430
[right]
table The gate | Amount
- @v What all of the stock is worth | ((@v1=black $2,000,000))
- @r The long-term tax-exempt rate | ((@r1=black 4%))
- (total) @e What gets through in a year | ((@e1 $80,000))
text @sz The size of the losses __@sz1* doesn't matter__
text @ad Cash added to raise the value __@ad1=yellow doesn't count__
--- @yr
# The same __@ti2 $80,000__ gets through every year
svg h=500
<text x="0" y="34" font-weight="500">Old losses</text>
<bar x="0" y="60" width="300" height="380" class="gray" />
<text class="ax" x="0" y="492">$1,200,000</text>
<path d="M352 60V400" stroke="var(--text)" stroke-width="6" stroke-linecap="round" /><text x="404" y="92" font-weight="500">The gate</text>
<g data-at="y15"><text x="404" y="160" hl="y15b">15 years, at $80,000 a year</text></g>
<bar x="404" y="413" width="62" height="27" class="green" lines="5" data-at="y+0.00" />
<bar x="483" y="413" width="62" height="27" class="green" lines="5" data-at="y28+0.00" />
<bar x="562" y="413" width="62" height="27" class="green" lines="5" data-at="y28+0.60" />
<bar x="641" y="413" width="62" height="27" class="green" lines="5" data-at="y28+0.72" />
<bar x="720" y="413" width="62" height="27" class="green" lines="5" data-at="y28+0.84" />
<bar x="799" y="413" width="62" height="27" class="green" lines="5" data-at="y28+0.96" />
<bar x="878" y="413" width="62" height="27" class="green" lines="5" data-at="y28+1.08" />
<bar x="957" y="413" width="62" height="27" class="green" lines="5" data-at="y28+1.20" />
<bar x="1036" y="413" width="62" height="27" class="green" lines="5" data-at="y28+1.32" />
<bar x="1115" y="413" width="62" height="27" class="green" lines="5" data-at="y28+1.44" />
<bar x="1194" y="413" width="62" height="27" class="green" lines="5" data-at="y28+1.56" />
<bar x="1273" y="413" width="62" height="27" class="green" lines="5" data-at="y28+1.68" />
<bar x="1352" y="413" width="62" height="27" class="green" lines="5" data-at="y28+1.80" />
<bar x="1431" y="413" width="62" height="27" class="green" lines="5" data-at="y28+1.92" />
<bar x="1510" y="413" width="62" height="27" class="green" lines="5" data-at="y28+2.04" />
<g data-at="y"><text class="ax" x="404" y="492">2027</text></g>
<g data-at="y28+2.1"><text class="ax" x="1572" y="492" text-anchor="end">2041</text></g>
```

So the losses are still there, but now there's a gate in front of them. How much gets through? You only need [ti1] two numbers. [v] The first is what all of Panda's stock was worth, just before the change. Here, that's [v1] $2,000,000. [r] The second is called the long-term tax-exempt rate. The IRS puts it out every month, and the exam will give it to you. Say that it's [r1] 4%. [e] Multiply them, and you get [e1] $80,000 a year. [sz] It [sz1] doesn't matter how big the losses are. [ad] And Otis can't put in some cash right before the sale, just to make the stock worth more. [ad1] That part doesn't count. [yr] It's [ti2] $80,000 [y] in 2027, [y28] and $80,000 in 2028, and so on. [y15] So $1,200,000 will take [y15b] 15 years.

## Two limits (two)

```screen
# There is __@ti1 another limit__, and it still counts
text @l0 An old loss can erase __@l0b only 80%__ of a year's income
stack @i0 max=60 Panda Industries in 2027: an income of __@i1 $60,000__
- @p0 green 48 __@p1 $48,000__ ;; What it can erase
- @p2 gray 12 __@p3 $12,000__ ;; Taxed // anyway
--- @cmp
# So use __@ti2* the smaller one__
table Panda Industries in 2027 | Amount
- @c1 80% of its income | ((@c1b $48,000))
- @c2 The gate | ((@c2b=black 80,000))
- (total) @u Old losses used | @ua ((@ub $48,000))
--- @rm
# The unused room __@ti3 isn't lost__
stack max=80 The gate in 2027: $80,000
- @x1 gray 48 __@x1b $48,000__ ;; Used
- @x2 green 32 __@x2b $32,000__ ;; Goes on to 2028
```

And the gate isn't the only limit. You may remember [ti1] the other one. [l0] An old loss can only erase [l0b] 80% of a year's income. That rule still counts, and the two work together. [i0] Say that 2027 is a slow year, and Panda makes [i1] $60,000 before the old losses. [p0] 80% of that is [p1] $48,000, [p2] and the other [p3] $12,000 is taxed anyway. [cmp] So [c1] one limit says [c1b] $48,000. [c2] The gate would let [c2b] $80,000 through. Which one do you use? [ti2] The smaller one. [u] [ua] So Panda uses [ub] $48,000. [rm] Then some of the room at the gate wasn't used. [x1] It let [x1b] $48,000 through, [x2] so there's [x2b] $32,000 left. [ti3] Is it lost? No. It carries over, and it makes the gate bigger the next year.

## A better year (better)

```screen
# Now __@ti1 2028__ is a much better year
table Panda Industries in 2028 | Amount
- @b1 Its income before the old losses | ((@b1b=black $500,000))
- @b2 80% of that | ((@b2b=black 400,000))
- @b3 The gate: $80,000, and $32,000 from 2027 | ((@b3b $112,000))
text @b4 Use the smaller one: __@b4b* $112,000__
--- @sv
# How much __@ti2 tax does it save__?
stack max=400 Without the gate
- @q1 gray 400 __@q1b $400,000__ of old losses ;; Saves __@q1c $84,000__
stack @q2 max=400 With the gate
- @q2 green 112 __@q2b $112,000__ ;; Saves __@q2c $23,520__
text @q3 A great year __@q3b* doesn't open the gate__ any wider
--- @lf
# And the rest is __@ti3 still behind the gate__
bridge h=400 $
- @f0 (start) Old // losses | 1200000
- @f1 Used // in 2027 | ((@f1b=black -48000))
- @f2 Used // in 2028 | ((@f2b=black -112000))
- @f3 (total) Still // waiting | ((@f3b 1040000))
```

Now take [ti1] 2028. [b1] It's a much better year, and Panda makes [b1b] $500,000 before the old losses. [b2] 80% of that is [b2b] $400,000. [b3] The gate is $80,000, as always, plus the $32,000 of room from last year. That's [b3b] $112,000. [b4] It's the smaller one, so [b4b] that's what Panda can use. [sv] How much [ti2] tax does that save? [q1] Without the gate, Panda could use [q1b] $400,000 this year, and that saves [q1c] $84,000, at 21%. [q2] With the gate, it's [q2b] $112,000, [q2c] and that saves $23,520. That's the part that surprises people. [q3] A great year [q3b] doesn't open the gate any wider. [lf] So how much is [ti3] still waiting? [f0] Start with the $1,200,000. [f1] Take off [f1b] the $48,000, [f2] and then [f2b] the $112,000. [f3] That leaves [f3b] $1,040,000.

## What should she pay? (worth)

```screen
# The savings come in __@ti1 slowly__
[left 36]
image narrow-loss-pipe 1:1 w=430
[right]
table What the old losses save | Amount
- @c1 In a year: 21% of $80,000 | ((@c1b=black $16,800))
- @c2 For how many years | ((@c2b=black 15))
- (total) @c3 In all | ((@c3b $252,000))
--- @pv
# So what are they __@ti2 worth today__?
svg h=370
<g data-at="a"><text x="0" y="36" font-weight="500">What Otis wants</text><text class="ax" x="380" y="36" hl="a1">$252,000</text></g>
<bar x="0" y="66" width="1580" class="gray" data-at="a" />
<g data-at="b"><text x="0" y="246" font-weight="500">Worth today</text><text class="ax" x="380" y="246" hl="b1">About $144,000, at 8%</text></g>
<bar x="0" y="276" width="902" class="green" data-at="b" />
text @n Only if Panda Industries __@n1 makes enough every year__
text @pa Pay for __@pa1* what gets through__
```

So what are the losses worth? [c1] $80,000 a year, at 21%, saves [c1b] $16,800 a year. [c2] That goes on for [c2b] 15 years, [c3] and it does come to [c3b] $252,000. So Otis isn't wrong about the total. [ti1] But that money comes in slowly, and most of it is years away. [pv] What's it [ti2] worth today? [a] Otis wants [a1] the whole $252,000. [b] But if Wren wants to earn 8% on her money, all of those savings together are worth [b1] about $144,000 today. [n] And that's only if Panda [n1] makes enough every single year. [pa] So she should pay for [pa1] what gets through the gate, and not for what's behind it.

## Can the gate move? (move)

```screen
# One thing __@ti1=yellow shuts it__
[left 36]
image closed-store 1:1 w=430
[right]
list plain
- @e1 Wren closes __@e1b the old business__
- @e2 It's in the __@e2b first two years__
- @e3 Then the gate lets through __@e3b=yellow $0__
--- @wd
# And one thing can __@ti2 open it wider__
[left 36]
image land-with-old-price 1:1 w=430
[right]
list plain
- @k0 Before the sale, its land was __@k0b up $400,000__
- @k1 It sells the land in __@k1b the first five years__
- @k5 That has to be a big gain for its size: // a small one __@k5b=yellow doesn't count__
--- @wd2
# So how much can get through __@ti5 in 2029__?
table Panda Industries in 2029 | Amount
- @k2 The gate | $80,000
- @k3 That old gain | ((@k3b 400,000))
- (total) @k4 What can get through | ((@k4b $480,000))
--- @ot
# What about __@ti3 losses after the sale__?
table Panda Industries | The gate
- @o1 Sells something that went down // before the sale | @o1a That loss __@o1b=yellow is limited, too__
- @o3 Has a new loss of its own | @o3a Only the __@o3b* 80% limit__
--- @hf
# What if Wren __@ti4 buys only half__?
[left 36]
image split-share 1:1 w=420
[right]
list plain
- @v0 50 points: __@v0b no change__, and no gate
- @v1 In 2028, it can use __@v1b $400,000__
- @v2 That saves __@v2b $84,000__, not __@v2c=yellow $23,520__
- @v3 But then Otis __@v3b* still owns the other half__
```

Can the gate move? [e1] Say that Wren buys Panda and closes [e1b] the old business, [e2] in the [e2b] first two years. [ti1] [e3] Then the limit goes to [e3b] zero. She can't buy a company only for its losses. [wd] But one thing can [ti2] open it wider. [k0] Say that Panda has some land that had already [k0b] gone up by $400,000 before Wren came along. [k1] If it sells the land in [k1b] the first five years, that gain can make the limit bigger. [k5] It has to be a big gain for a company of that size. A small one [k5b] doesn't count. [wd2] So say that it sells the land [ti5] in 2029. [k2] The limit is the usual $80,000, [k3] plus [k3b] the $400,000. [k4] That year, [k4b] $480,000 can get through. [ot] It works the other way, too. [ti3] [o1] If Panda sells something that had already gone down before Wren came, [o1a] that loss [o1b] may be limited just like the old ones. [o3] But if it has a new loss after she buys it, that one's hers, [o3a] and only [o3b] the 80% limit counts. [hf] And what if Wren [ti4] buys only half? [v0] That's 50 points, so [v0b] there's no ownership change, and no gate at all. [v1] In 2028, Panda could use [v1b] $400,000 of old losses. [v2] That saves it [v2b] $84,000 in one year, [v2c] and not $23,520. [v3] But then she has to share the company, because [v3b] Otis still owns the other half.

## The whole thing (recap)

```screen
# An old loss, __@ti1 after a sale__
recap
- @r1 :users: Test | @r1b __@r1c* More than 50 points__ in three years?
- @r2 :door-open: Gate | @r2b Value of the stock, __@r2c* times the rate__
- @r3 :scale: Compare | @r3b The gate, or 80% of income: __@r3c* the smaller__
- @r4 :calculator: Save | @r4b __@r4c* Times 21%__
- @r5 :arrow-right: Carry | @r5b The __@r5c* unused room__ goes to the next year
```

Here it is, [ti1] start to finish. [r1] First, was there an ownership change? [r1b] That's [r1c] more than 50 points in three years. [r2] If there was, find the gate. [r2b] It's the value of the stock just before, [r2c] times the rate. [r3] Then compare it with [r3b] 80% of this year's income, [r3c] and take the smaller one. [r4] If you need the tax, [r4b] multiply [r4c] by 21%. [r5] And if the gate [r5b] had [r5c] room left, carry it to the next year.

## Where to go next (outro)

[links] So when somebody tries to sell you a loss, ask how fast you can use it. [next] In the next video, one company has a loss this year, and its parent has a profit. We'll see when they can put both on one tax return.
