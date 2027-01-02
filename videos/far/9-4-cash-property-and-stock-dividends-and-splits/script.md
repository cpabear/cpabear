---
number: 9.4
title: Cash, property, // and stock dividends, and splits
subtitle: What leaves equity, and what only moves
bear: birthday-cake
voice: Tegan
spoken: shine
links: Stockholders' Equity: the chapter, practice questions, and simulations
---

## Did anything leave the company? (hook)

```screen
# What does a company __@ti1 give its owners__?
cards h=230
- @h1 ![cash] __@h1b Cash__ ;; Money leaves
- @h2 ![shares-box] __@h2b Property__ ;; Something else leaves
- @h3 ![shares] __@h3b=yellow More shares__ ;; Nothing leaves
--- @tr
# Tootsie Roll paid __@ti2 two kinds of dividend__ in 2025
logo tootsie-roll
[left 38]
image candy-jar 1:1 w=480
[right]
table Out of retained earnings |
- @t1 Cash dividends | ((@t1b=black $26.0 million))
- @t2 Stock dividends | ((@t2b=black $66.4 million))
text @t3 The larger one paid out // __@t3b=yellow* shares, not cash__
small Tootsie Roll Industries' Form 10-K for 2025
```

A dividend is something that a company [ti1] gives to its owners. [h1] Most of the time, it's [h1b] cash. [h2] Once in a while, it's [h2b] property. [h3] And sometimes, it's just [h3b] more shares, and nothing leaves the company at all. [tr] Tootsie Roll, the candy company, paid [ti2] two kinds of dividend in 2025. [t1] Cash dividends took [t1b] $26 million out of its retained earnings. [t2] A stock dividend took out [t2b] $66.4 million. [t3] But that larger one paid out [t3b] shares, not cash. So where did the $66 million go? [title] In this video, we'll look at [dates] a cash dividend and its three dates, and [capital] a dividend that's bigger than retained earnings. Then we'll give out [goods] property, a [small] small and a [large] large stock dividend, and [split] a stock split, with [stay] a kind of split that needs an entry. We'll see what it means to [hold] set earnings aside, and [compare] put them all side by side.

## Cash, and three dates (dates)

```screen
# Panda Industries makes furniture, and __@ti1 it pays a dividend__
[left 38]
image chair-factory 1:1 w=500
[right]
table A cash dividend |
- @a1 Shares outstanding | 100,000
- @a2 Dividend for each one | ((@a2b=black $3))
- (total) @a3 Dividend | ((@a3b $300,000))
text @a4 Treasury shares __@a4b=yellow* get nothing__
--- @three
# A cash dividend has __@ti2 three dates__
timeline 0..45 pad=200
- @b1 0 w=440 __@b1b March 1__ ;; The board declares it
- @b2 19 w=440 __@b2b March 20__ ;; The record date
- @b3 45 w=440 __@b3b April 15__ ;; It pays the cash
list plain
- @b1c March 1: now it __@b1d owes the money__
- @b2c March 20: it checks __@b2d who owns the shares__
- @b6 Buy them later, and __@b6b=yellow* somebody else is paid__
--- @ent
# But only two of them __@ti4 need an entry__
journal March 1, declared
- @b4 Dr __@b4b Retained earnings__ | 300,000
- @b4 Cr __@b4c Dividends payable__ | 300,000
note @b7 March 20, record date ;; __@b7b=yellow* No entry__
journal April 15, paid
- @b5 Dr __@b5b Dividends payable__ | 300,000
- @b5 Cr __@b5c Cash__ | 300,000
--- @mar
# What if the year ends __@ti3 on March 31__?
statement Panda Industries ;; Part of the balance sheet, March 31 | Before | After
- @c1 __@c1b Dividends payable__ | - | ((@c1c=black $300,000))
- (label) Stockholders' equity | |
- > Common stock, $5 par | $500,000 | $500,000
- > Additional paid-in capital (APIC) | 500,000 | 500,000
- @c2 > __@c2b Retained earnings__ | 1,000,000 | ((@c2c=black 700,000))
- (total) @c3 Total equity | $2,000,000 | ((@c3b $1,700,000))
```

Panda Industries makes furniture, and [ti1] it pays a cash dividend. [a1] It has 100,000 shares outstanding, [a2] and it pays [a2b] $3 on each one. [a3] That's [a3b] $300,000. [a4] If it had treasury shares, those would [a4b] get nothing. [three] A cash dividend has [ti2] three dates. [b1] On [b1b] March 1, the board declares it, [b1c] and from that moment, Panda [b1d] owes the money. [b2] [b2b] March 20 is the record date. [b2c] On that day, Panda checks [b2d] who owns the shares, because those owners get the dividend. [b6] If you buy the shares after that, [b6b] somebody else gets paid. [b3] And on [b3b] April 15, the cash goes out. [ent] But only two of those dates [ti4] need an entry. [b4] When it's declared, debit [b4b] retained earnings, and credit [b4c] dividends payable, a liability. [b7] On the record date, there's [b7b] nothing to record. [b5] When it's paid, debit [b5b] the payable, and credit [b5c] cash. [mar] What if the year ends [ti3] on March 31? [c1] The cash hasn't left yet, but [c1b] dividends payable is already [c1c] $300,000, [c2] and [c2b] retained earnings is down [c2c] to $700,000. [c3] So equity falls [c3b] on the day that it's declared, not on the day that it's paid.

## More than it has earned (capital)

```screen
# What if the board declares __@ti1 $1,200,000__?
stack max=1200000 Where the dividend comes from
- @d1 gray 1000000 __@d1b $1,000,000__ ;; All of retained earnings
- @d2 dark 200000 __@d2b=yellow $200,000__ ;; APIC
note @d3 __@d3a* A liquidating dividend__ ;; The part that gives owners back __@d3b* their own investment__
--- @lq
# So the entry has __@ti2 two debits__
journal Declares $1,200,000 in cash
- @e1 Dr __@e1b Retained earnings__ | 1,000,000
- @e2 Dr __@e2b=yellow APIC__ | 200,000
- @e3 Cr Dividends payable | __@e3b 1,200,000__
text @e4 Total equity falls by __@e4b* all of it__, either way
--- @oil
# Some companies do it __@ti3 on purpose__
[left 38]
image oil-pump 1:1 w=480
[right]
list plain
- @f1 An oil company's wells // __@f1b slowly run out__
- @f2 It may pay out more than it earns, // __@f2b based on depletion__
- @f3 It tells owners __@f3b* how much is liquidating__
```

Now go back to the start, with $1,000,000 of retained earnings. What if the board declares [ti1] $1,200,000 instead? [d1] The first [d1b] $1,000,000 comes out of retained earnings. [d2] The other [d2b] $200,000 comes out of additional paid-in capital, or APIC. [d3] That part is called [d3a] a liquidating dividend, because it gives the owners back [d3b] their own investment. [lq] So there are [ti2] two debits. [e1] [e1b] Retained earnings, down to zero, [e2] and [e2b] APIC for the rest. [e3] And Panda owes [e3b] all $1,200,000. [e4] Total equity falls by [e4b] the whole amount, and only the lines are different. [oil] Some companies do this [ti3] on purpose. [f1] An oil company's wells [f1b] slowly run out, [f2] so it might pay out more than it earns, [f2b] based on its depletion. [f3] It has to tell the owners [f3b] how much is liquidating, so that they don't take it for profit.

## Property instead of cash (goods)

```screen
# Panda Industries gives out __@ti1 stock that it owns__
[left 38]
image shares-box 1:1 w=500
[right]
table Shares of another company |
- @g1 On the books at | ((@g1b=black $120,000))
- @g2 Fair value, the day it is declared | ((@g2b=black $150,000))
- (total) @g3 Difference | ((@g3b $30,000))
--- @gj
# First bring it __@ti2 up to fair value__
journal The day it is declared
- @i1 Dr __@i1b Investments__ | 30,000
- @i2 Cr __@i2b Gain, in net income__ | 30,000
- @i3 Dr __@i3b Retained earnings__ | 150,000
- @i4 Cr __@i4b Property dividends payable__ | 150,000
--- @out
# Then the stock __@ti4 leaves the company__
journal The day it is paid
- @i5 Dr __@i5b Property dividends payable__ | 150,000
- @i6 Cr __@i6b Investments__ | 150,000
eq @i7 $120,000 | + $30,000 = __@i7b* $150,000__
text @i8 It is at fair value now, so there is __@i8b=yellow* no second gain__
--- @miss
# What if somebody __@ti3 skips the gain__?
table | Right | Wrong
- @j1 Gain in income, before tax | $30,000 | ((@j1b=black $0))
- @j2 Dividend | (150,000) | ((@j2b=black (120,000)))
- (total) @j3 Change in retained earnings | ($120,000) | @j3 ($120,000)
text @j4 Retained earnings __@j4b=yellow* hides the mistake__
```

A dividend can also be property. Panda owns some stock of another company, and [ti1] it gives that to its owners. [g1] It's on the books at [g1b] $120,000. [g2] But on the day the dividend is declared, it's worth [g2b] $150,000. [g3] What do you do with the [g3b] $30,000 in between? [gj] First, bring the asset [ti2] up to fair value. [i1] Debit [i1b] investments, [i2] and credit [i2b] a gain, which goes in net income. [i3] Then record the dividend at that fair value. Debit [i3b] retained earnings for $150,000, [i4] and credit [i4b] property dividends payable. [out] Later, the stock [ti4] leaves the company. [i5] Debit [i5b] the payable, because Panda doesn't owe it anymore, [i6] and credit [i6b] investments. [i7] The stock was on the books at $120,000, and you added $30,000, so it's [i7b] at $150,000 now. [i8] That's why there's [i8b] no second gain. [miss] What if somebody [ti3] skips the gain, and uses the $120,000? [j1] Then income is [j1b] $30,000 too low, [j2] and the dividend is [j2b] too low by the same amount. [j3] Retained earnings ends up in the same place, [j4] so it [j4b] hides the mistake.

## A small stock dividend (small)

```screen
# Now it __@k0 gives out shares__, __@ti1 10% more__
[left 38]
image extra-share 1:1 w=500
[right]
table | Before | After
- @k1 One owner's shares | 10,000 | ((@k1b=black 11,000))
- @k2 All the shares | 100,000 | ((@k2b=black 110,000))
- (total) @k3 The owner's part | 10% | ((@k3b 10%))
--- @fv
# A small one moves __@ti2 the fair value__
stack max=300000 10,000 new shares at $30: $300,000
- @l1 gray 50000 __@l1b $50,000__ ;; Par, at $5
- @l2 green 250000 __@l2b $250,000__ ;; APIC
text @l3 It leaves retained earnings, and __@l3b=yellow* it stays in equity__
--- @sj
# Between the two dates, __@ti3 the par waits__
journal The day it is declared
- @m1 Dr Retained earnings | __@m1b 300,000__
- @m2 Cr __@m2b Common stock dividend distributable__ | 50,000
- @m3 Cr APIC | __@m3b 250,000__
note @m4 Is "distributable" a liability? ;; No. Panda Industries will never pay it in cash, so it is __@m4b* part of equity__.
--- @go
# When the shares go out, the par __@ti5 stops waiting__
table Panda Industries' equity | Before | Declared | Shares go out
- @p4 Common stock | $500,000 | $500,000 | ((@p4b=black $550,000))
- @p5 Dividend distributable | - | ((@p5b=black 50,000)) | -
- @p6 APIC | 500,000 | 750,000 | 750,000
- @p7 Retained earnings | 1,000,000 | 700,000 | 700,000
- (total) @p8 Total equity | $2,000,000 | $2,000,000 | ((@p8b $2,000,000))
--- @roll
# So where did Tootsie Roll's __@ti4 $66.4 million__ go?
logo tootsie-roll
[left 38]
image candy-jar 1:1 w=480
[right]
list plain
- @n1 It gives 3 new shares __@n1b for every 100__
- @n2 That was about __@n2b 2.1 million__ shares, // or about $31 for each one
- @n3 Nearly all of the $66.4 million // went into __@n3b* paid-in capital // and common stock__
small Our math, from Tootsie Roll Industries' Form 10-K for 2025
```

Now Panda [k0] gives out its own shares. Start again from the same balance sheet. It declares [ti1] a 10% stock dividend, so every owner gets one new share for every 10. [k1] An owner with 10,000 shares ends up with [k1b] 11,000. [k2] But there are [k2b] 110,000 in all, [k3] so that's still [k3b] 10%. It's the same part of the same company. [fv] It still needs an entry, and a small stock dividend moves [ti2] the fair value. That's 10,000 new shares, at $30, or $300,000. [l1] [l1b] $50,000 of it is par, [l2] and [l2b] $250,000 is APIC. [l3] It leaves retained earnings, but [l3b] it stays in equity. [sj] So debit [m1] retained earnings [m1b] for $300,000. [m2] The shares aren't out yet, so [ti3] the par waits in [m2b] common stock dividend distributable. [m3] The rest is [m3b] APIC. [m4] Distributable sounds like a liability, but Panda will never pay it in cash, so it's [m4b] part of equity. [go] Here's all of that equity on three dates. [p5] While the shares are waiting, [p5b] $50,000 sits on the distributable line. [p4] When they go out, [ti5] it moves up [p4b] to common stock. [p6] APIC [p7] and retained earnings changed on the day that it was declared. [p8] And the total was [p8b] $2,000,000 the whole time. [roll] That's what happened at Tootsie Roll. [n1] Every year, it gives 3 new shares [n1b] for every 100. [n2] In 2025, that was about [n2b] 2.1 million shares, which comes to about $31 each. [n3] So nearly all of [ti4] that $66.4 million just moved, into [n3b] paid-in capital and common stock.

## A large stock dividend (large)

```screen
# Over 20 to 25%, use __@ti1 par value__
buckets h=200
- @o1 ![stake] Small
  - @o1 Too few shares // to __@o1b move the price__ much
  - @o2 So use __@o2b* fair value__
- @o3 ![shares] Large
  - @o3 So many shares that // __@o3b the price is likely to fall__
  - @o4 So use __@o4b* par value__
--- @lj
# A 50% dividend moves __@ti2 only the par__
journal Declares 50,000 new shares
- @p1 Dr __@p1b Retained earnings__ | 250,000
- @p2 Cr __@p2b Common stock dividend distributable__ | 250,000
text @p3 50,000 × $5, and __@p3b=yellow* no APIC__
--- @big
# __@ti3 At fair value__, it would be $1,500,000
stack max=1500000 At fair value, not used: 50,000 shares at $30
- @q1 (hatch) 1500000 __@q1b=yellow $1,500,000__
stack max=1500000 All of Panda Industries' retained earnings
- @q2 gray 1000000 __@q2b $1,000,000__
stack max=1500000 What it moves: 50,000 shares at $5
- @q3 green 250000 __@q3b* $250,000__
```

How big is small? The line is somewhere [ti1] around 20 to 25% of the shares outstanding. [o1] Below that, there are too few new shares to [o1b] move the price much, [o2] so you use [o2b] fair value. [o3] Above it, there are so many that [o3b] the price is likely to fall, [o4] so you use only [o4b] par. [lj] Say Panda declares a 50% dividend, or 50,000 new shares. [p1] Debit [p1b] retained earnings for $250,000. [p2] Credit [p2b] the distributable account for the same amount. [p3] That's $5 a share, so [ti2] it's only the par, and there's [p3b] no APIC. [big] What if you used [ti3] fair value by mistake? [q1] Then you'd move [q1b] $1,500,000. [q2] That's more than [q2b] all of Panda's retained earnings. [q3] With par, it moves [q3b] $250,000.

## A stock split (split)

```screen
# A split cuts __@ti1 the par value, too__
[left 38]
image split-share 1:1 w=500
[right]
table Two for one | Before | After
- @r1 Shares | 100,000 | ((@r1b=black 200,000))
- @r2 Par value | $5.00 | ((@r2b=black $2.50))
- (total) @r3 Common stock | $500,000 | ((@r3b $500,000))
text @r4 Nothing moves, so it takes __@r4b=yellow* only a memo__
--- @twin
# What about a 100% stock dividend, __@ti3 not a split__?
table Afterward | __@i6c=yellow 2-for-1 split__ | __@i6b 100% stock dividend__
- @i1 Shares | 200,000 | @i1 200,000
- @i2 Par value | $2.50 | ((@i2b=black $5.00))
- @i3 Common stock | $500,000 | ((@i3b=black $1,000,000))
- @i4 Retained earnings | $1,000,000 | ((@i4b=black $500,000))
- (total) @i5 Total equity | $2,000,000 | ((@i5b $2,000,000))
--- @sw
# Sherwin-Williams split its stock __@ti2 3 for 1__
logo sherwin-williams
[left 38]
image paint-cans 1:1 w=480
[right]
table For each old share | Before | After
- @s4 Shares | 1 | ((@s4b=black 3))
- @s1 Par value | $1.00 | ((@s1b=black $0.33 1/3))
- (total) @s3 Total par | $1.00 | ((@s3b $1.00))
text @s2 Common stock: __@s2b* about $90 million__, both times
small Its Forms 8-K and 10-Q for the first quarter of 2021
```

A stock split looks like a stock dividend, but it does one thing more. It cuts [ti1] the par value. Say Panda splits its stock two for one. [r1] Now there are [r1b] 200,000 shares, [r2] and the par is [r2b] $2.50. [r3] Multiply them, and common stock is [r3b] still $500,000. [r4] Nothing moves, so it takes [r4b] only a memo. [twin] Now what if Panda declared a 100% stock dividend, and [ti3] not a split? [i1] The owners would have just as many shares. [i2] But the par stays [i2b] at $5, [i3] so common stock goes up [i3b] to $1,000,000, [i4] and retained earnings falls [i4b] by half. [i5] The total is [i5b] the same. But [i6b] a stock dividend needs an entry, and [i6c] a split doesn't, so watch for the word in the question. [sw] Sherwin-Williams, the paint company, split its stock [ti2] three for one in 2021. [s4] Every share became [s4b] three. [s1] The par value went from $1 [s1b] to 33 and a third cents, [s3] so the total par [s3b] didn't change. [s2] And on the balance sheet, common stock was [s2b] about $90 million, before and after.

## A split with an entry (stay)

```screen
# But Walmart __@ti1 kept its par value__
logo walmart
[left 38]
image supermarket 1:1 w=460
[right]
big @u1 In 2024, it split // its stock __@u1b 3 for 1__
list plain
- @u2 "The shares of common stock // __@u2b=line retain a par value__ of $0.10 per share."
- @u3 Three times the shares, at the same par, // is __@u3b=yellow* three times the common stock__
small Walmart's Form 10-K for fiscal 2024
--- @wt
# So one line __@ti2 moved into another__
logo walmart
table __@v0 January 31, 2023__, in millions | Before | After
- @v1 Common stock | ((@v1a=black $269)) | ((@v1b=black $808))
- @v2 Capital in excess of par value (APIC) | 4,969 | ((@v2b=black 4,430))
- (total) @v3 Together | $5,238 | ((@v3b $5,238))
small Walmart's Forms 10-K for fiscal 2023 and fiscal 2024
--- @src
# Par not cut? Treat it __@ti3 like a large stock dividend__
logo walmart
table | Into common stock | Out of
- @v4 A large stock dividend | __@v4b* The par of the new shares__ | @v5 __@v5b Retained earnings__
- @v6 Walmart's split | The same | __@v6b APIC__
```

That's the rule: a split cuts the par, and needs no entry. [u1] But in 2024, Walmart split its stock [u1b] three for one, and [ti1] it kept its par value. [u2] Its report says that the shares [u2b] "retain a par value" of 10 cents. [u3] Three times the shares, at the same par, is [u3b] three times the common stock. [wt] Look at [v0] the same date in two annual reports, before and after. [v1] Common stock went from [v1a] $269 million [v1b] to $808 million. [v2] Capital in excess of par, its name for APIC, went down [v2b] by the same amount, [v3] and together, they [v3b] didn't change. So [ti2] one line moved into the other. [src] If a question says that the par isn't cut, treat it [ti3] like a large stock dividend. [v4] Only [v4b] the par of the new shares moves into common stock. [v5] The dividend takes it out of [v5b] retained earnings, [v6] and Walmart took it out of [v6b] APIC.

## Earnings set aside (hold)

```screen
# The board sets aside $400,000 for __@ti1 a new factory__
[left 38]
image ski-build 1:1 w=480
[right]
table Retained earnings |
- @w1 Appropriated for the factory | ((@w1b=black $400,000))
- @w2 Not appropriated | 600,000
- (total) @w3 Total | ((@w3b $1,000,000))
text @w4 It is a label: __@w4b=yellow* no cash was set aside__
```

A board can also do something that isn't a dividend. Say it appropriates [w1] [w1b] $400,000 of retained earnings, for [ti1] a new factory. [w2] That leaves $600,000 for dividends, [w3] and the total is [w3b] still $1,000,000. [w4] It's only a label that tells readers what the earnings are for. [w4b] No cash gets set aside.

## All of them, side by side (compare)

```screen
# Which ones make __@ti1 the total smaller__?
text Panda Industries' total equity
columns h=300 $ max=2000000
- @x1 Before | 2000000
- @x2 Cash | ((@x2c=black 1700000))
- @x3 Property | ((@x3c=black 1880000))
- @x4 10% in stock | ((@x4b=black 2000000))
- @x5 50% in stock | ((@x5b=black 2000000))
- @x6 Split | ((@x6b=black 2000000))
--- @lines
# The other three move __@ti3 only the lines__
table | Before | 10% stock | 50% stock | Split
- @x7 Common stock | $500,000 | $550,000 | ((@x7b=black $750,000)) | $500,000
- @x8 APIC | 500,000 | ((@x8b=black 750,000)) | 500,000 | 500,000
- @x9 Retained earnings | 1,000,000 | __@x9b 700,000__ | __@x9c 750,000__ | __@x9d 1,000,000__
- (total) @xa Total equity | $2,000,000 | __@xab* $2,000,000__ | __@xac* $2,000,000__ | __@xad* $2,000,000__
--- @eps
# More shares also change __@ti2 last year's numbers__
[left 32]
image calendar 1:1 w=400
[right]
table Year 1 | Reported | Restated
- @y1 Net income | $400,000 | $400,000
- @y2 Shares | 100,000 | ((@y2b=black 200,000))
- (total) @y3 Per share | $4.00 | ((@y3b $2.00))
text @y4 Go back to __@y4b* the earliest year shown__, // for a split or a stock dividend
```

Now put them side by side, and look at [ti1] the total. [x1] Before anything, Panda's equity is $2,000,000. [x2] The cash dividend takes it down [x2c] to $1,700,000. [x3] The property dividend takes it down, too, [x3c] to $1,880,000. [x4] The small stock dividend [x4b] doesn't, [x5] and the large one [x5b] doesn't, [x6] and the split [x6b] doesn't. [lines] Those three move [ti3] only the lines. [x7] The 50% dividend puts the most [x7b] in common stock. [x8] The 10% one puts the most [x8b] in APIC. [x9] In retained earnings, the 10% one leaves [x9b] $700,000, the 50% one leaves [x9c] $750,000, and the split [x9d] leaves all of it. [xa] And the total [xab] [xac] [xad] never changes. [eps] There's one more thing that new shares change, and that's [ti2] last year's numbers. [y1] Say Panda earned $400,000 in Year 1, or $4 a share. [y2] After the split, there are [y2b] twice as many shares, [y3] so its Year 1 earnings per share become [y3b] $2. [y4] You restate them back to [y4b] the earliest year shown, or the years couldn't be compared.

## Dividends on one screen (recap)

```screen
# Dividends and splits, in short
recap
- @za :banknote: Cash | A liability on __@ya* the day it is declared__
- @zb :history: More than retained earnings | The extra comes out of __@yb* APIC__
- @zc :package: Property | __@yc* Fair value__, with a gain or a loss
- @zd :copy: Small stock dividend | Move __@yd* fair value__
- @ze :copy-plus: Large stock dividend | Move only __@ye* par__
- @zf :scissors: Split | __@yf=yellow* Only a memo__, if par is cut
```

Here's all of it on one screen. [za] A cash dividend is a liability on [ya] the day it's declared. [zb] If it's more than retained earnings, the extra comes out of [yb] APIC. [zc] For property, use [yc] fair value, and record the gain or loss. [zd] A small stock dividend moves [yd] fair value, [ze] and a large one moves [ye] only par. [zf] And a split takes [yf] only a memo, as long as the par is cut.

## Where to go next (outro)

[links] When a question gives you a dividend, ask what left the company. [next] In the next video, the owners aren't stockholders, they're partners, and we'll see how they share the income.
