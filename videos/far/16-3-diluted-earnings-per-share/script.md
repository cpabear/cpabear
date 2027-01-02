---
number: 16.3
title: Diluted earnings per share
subtitle: How small one slice could get
bear: idea
voice: Brendon
spoken: shine
links: Public Company Reporting: the chapter, practice questions, and a simulation
---

## What if everyone takes a slice? (hook)

```screen
# How small could __@ti1 one slice__ get?
[left 42]
image pizza-guests 1:1 w=560
[right]
big @h1 Diluted earnings per share (EPS)
list plain
- @h2 At the table: // __@h2b the shareholders of today__
- @h3 At the door: everyone who // __@h3b* could become a shareholder__
- @h4 The same pizza, // but __@h4b=yellow smaller slices__
--- @pl
# Palantir has __@ti2 two numbers__ for 2025
logo palantir
table Palantir, 2025 | Basic | Diluted
- @q3 Net income | $1.63 billion | @q3b $1.63 billion
- @q4 Shares, on average | ((@q4b=black 2.37 billion)) | @q4c ((@q4d=black 2.57 billion))
- (total) @q1 EPS | ((@q1b=black $0.69)) | @q2 ((@q2b $0.63))
text @q5 The extra shares come from __@q5b* stock awards // that its employees hold__
small Rounded, from Palantir's Form 10-K for 2025, note on earnings per share
```

Basic earnings per share counts the shares that a company has. [h1] Diluted earnings per share asks how small [ti1] one slice could get, if everybody who could become a shareholder did. [h2] Picture one pizza, with [h2b] today's shareholders at the table. [h3] At the door are some people who [h3b] have a right to join them. [h4] If they all sit down, it's the same pizza, but with [h4b] smaller slices. [pl] Take Palantir, the software company. For 2025, it reported [ti2] two numbers. [q1] Basic EPS was [q1b] $0.69. [q2] Diluted EPS was [q2b] $0.63. [q3] The profit on top [q3b] is the same. [q4] But the number of shares goes up, from [q4b] 2.37 billion [q4c] to [q4d] 2.57 billion. [q5] The extra ones come from [q5b] stock awards that employees hold. [title] In this video, we'll see [who] who's at the door, and we'll let them in, one kind at a time: [options] stock options, [bonds] convertible bonds, [preferred] and convertible preferred stock. We'll see [order] who goes first, and when to stop. Then we'll look at [loss] a loss, [year] at three dates that matter, and at [report] what investors get to see.

## Who is at the door? (who)

```screen
# Grizzly Inc. earned __@ti1 $4.00 a share__
[left 44]
image roastery 3:2 w=640
[right]
table Basic EPS |
- @b1 Net income | $1,040,000
- @b2 Preferred dividends | (140,000)
- (total) @b3 For common stock | $900,000
- @b4 Common shares | 225,000
- (total) @b5 EPS | ((@b5b $4.00))
--- @gu
# Who else __@ti2 could own common stock__?
cards h=240
- @g1 ![option-shares] __@g1b Options__ ;; Buy at a set price
- @g2 ![bond-swap] __@g2b Bonds__ ;; Convertible
- @g3 ![shares] __@g3b Preferred stock__ ;; Convertible, too
--- @two
# Ask each of them __@ti3 two questions__
[left 38]
image waiting-line 1:1 w=480
[right]
list numbers
- @w1 What do you __@w1b* bring to the top__?
- @w2 How many shares do you // __@w2b* add to the bottom__?
text @w3 Act as if it happened // __@w3b on January 1__, or on the day it was issued, // if that is __@w3c later__
```

Grizzly is a coffee roaster, and it's a public company. [b1] In Year 2, it earned $1,040,000. [b2] Take off $140,000 for the preferred dividends, [b3] and $900,000 is left [b4] for 225,000 common shares. [b5] So basic EPS is [ti1] [b5b] $4. [gu] Now, [ti2] who else could own common stock? [g1] Employees have [g1b] options, so they can buy shares at a set price. [g2] Grizzly also has [g2b] convertible bonds. The people who own them can trade them for common shares. [g3] And its [g3b] preferred stock is convertible, too. [two] We'll ask each of them the same [ti3] two questions. [w1] What do you bring [w1b] to the top? [w2] And how many shares do you add [w2b] to the bottom? [w3] For both answers, act as if it happened [w3b] on January 1. If the security was issued during the year, start on that day [w3c] instead.

## Options: what the money buys back (options)

```screen
# Employees hold __@ti1 25,000 options__
[left 38]
image option-shares 1:1 w=480
[right]
list plain
- @o1 Each one buys a share for __@o1b $20__
- @o2 On average this year, // a share sells for __@o2b $50__
- @o3 So assume that // __@o3b* they all use their options__
--- @tm
# Pretend that the money __@ti2* buys shares back__
eq @t1 25,000 × $20 = __@t1b $500,000__
eq @t2 $500,000 ÷ $50 | @t3 = __@t3b 10,000 shares__
stack max=25000 25,000 shares go out
- @t4 gray 10000 10,000 ;; __@t4b Bought back__
- @t5 green 15000 15,000 ;; __@t5b* New shares__
text @t6 This is __@t6b the treasury stock method__
--- @tr
# Do these options __@ti3 count__?
table Price to buy a share | Average price | Count them?
- @r1 $20 | $50 | __@r1b Yes__
- @r2 $55 | $50 | __@r2b=yellow* No__, the market is cheaper
text @r4 __@r4b Warrants__ work the same way
text @r3 Use __@r3b* the average price__ for the year, // not __@r3c=yellow the price on December 31__
--- @oe
# The options bring __@ti4=yellow nothing to the top__
table | Before | With the options
- @e1 The top | $900,000 | __@e1b $900,000__
- @e2 The bottom | 225,000 | @e2a + 15,000 = __@e2b 240,000__
- (total) @e3 EPS | $4.00 | ((@e3b $3.75))
```

First, the options. Employees hold [ti1] 25,000 of them, [o1] and each one buys a share for [o1b] $20. [o2] This year, a share sold for [o2b] $50, on average. Would you pay $20 for something that sells for 50? [o3] Of course you would. So assume that [o3b] they all do it. [tm] Now Grizzly has money that it didn't have before. [t1] 25,000 times $20 [t1b] is $500,000. And the rule says to pretend that [ti2] it buys back its own stock, [t2] at $50 a share. [t3] That's [t3b] 10,000 shares. So 25,000 go out, [t4] [t4b] 10,000 come back, [t5] and only [t5b] 15,000 are new. [t6] That's called [t6b] the treasury stock method. [tr] Which options [ti3] count? [r1] At $20, [r1b] yes. [r2] But some options let you buy at $55. [r2b] Nobody would use those, because the market is cheaper, so leave them out. [r4] Some investors hold [r4b] warrants, which also let them buy shares at a set price, so they work the same way. [r3] And always use [r3b] the average price for the year, [r3c] not the price on December 31. [oe] So what do the options bring to the top? [ti4] Nothing at all. [e1] The profit is [e1b] still $900,000, [e2] and the bottom [e2a] gets 15,000 more shares, so now it's [e2b] 240,000. [e3] EPS drops to [e3b] $3.75.

## Convertible bonds: no more interest (bonds)

```screen
# These bonds can become __@ti1 60,000 shares__
[left 38]
image bond-swap 1:1 w=500
[right]
list plain
- @c1 Grizzly Inc. owes __@c1b $1,500,000__
- @c2 It pays 8%: __@c2b $120,000 a year__
- @c3 As if converted on January 1: // __@c3b* no bond, so no interest__
--- @ic
# Without the interest, __@ti2 there is more profit__
stack max=120000 The interest: $120,000
- @i2 gray 30000 $30,000 ;; __@i2b=yellow More tax__, at 25%
- @i3 green 90000 $90,000 ;; __@i3b* Add back to the top__
eq @i4 $90,000 ÷ 60,000 shares | @i5 = __@i5b $1.50__ a share
text @i6 This is __@i6b the if-converted method__
--- @dc
# What if they were sold __@ti3 at a discount__?
table One year | Amount
- @k1 Cash interest | ((@k1b=black $120,000))
- @k2 Discount amortized | ((@k2b=black 12,000))
- (total) @k3 Interest expense | ((@k3b $132,000))
--- @k4
# Put back __@k6* the expense__, not the cash
stack max=132000 The interest expense: $132,000
- @k4 gray 33000 $33,000 ;; More tax, at 25%
- @k5 green 99000 __@k5b $99,000__ ;; Add back to the top
text @k7 The cash would give you __@k7b=yellow $90,000__, which is too low
```

Next are the bonds. [c1] Grizzly owes [c1b] $1,500,000, [c2] and at 8%, it pays [c2b] $120,000 of interest a year. The holders can trade the bonds for [ti1] 60,000 shares. [c3] Act as if they did that on January 1. Then [c3b] there's no bond this year, and no interest. [ic] And without the interest, [ti2] there's more profit. How much more? [i2] The interest saved Grizzly some tax, and now [i2b] that's gone. At 25%, it's $30,000. [i3] So add back [i3b] the other $90,000. [i4] Spread that over 60,000 shares, [i5] and these guests bring [i5b] $1.50 each. [i6] It's called [i6b] the if-converted method. [dc] Now a harder case. What if the bonds were sold [ti3] at a discount? [k1] Grizzly still pays [k1b] $120,000 in cash. [k2] But it also amortizes the discount, say [k2b] $12,000 this year. [k3] So the interest expense is [k3b] $132,000. [k4] Take off the tax, [k5] and you add back [k5b] $99,000. The profit went down by [k6] the expense, so that's what you put back. [k7] If you use the cash, you get [k7b] $90,000, and that's too low.

## Convertible preferred: is there tax? (preferred)

```screen
# If the preferred stock is converted, __@ti1 its dividend is gone__
stack max=1040 Net income: __@p0 $1,040,000__
- @p1 green 140 __@p1c $140,000__ ;; __@p1b* Add back__
- @p2 gray 900 $900,000 ;; Basic
text @p5 The top is __@p5b all of net income__ again
--- @p3
# It becomes __@ti4 40,000 common shares__
[left 38]
image shares 1:1 w=460
[right]
eq @p6 $140,000 ÷ 40,000 shares
eq @p4 = __@p4b* $3.50__ a share
--- @cp
# Bonds and preferred stock, __@ti2 side by side__
buckets h=200
- @x1 ![bond] Convertible bonds
  - @x1 Add back __@x1b the interest__
  - @x2 __@x2b* After tax__
- @x3 ![shares] Convertible preferred
  - @x3 Add back __@x3b the dividends__
  - @x4 __@x4b=yellow* No tax__: they were // __@x5 never a deduction__
```

Then there's the preferred stock. Out of a net income of [p0] $1,040,000, [p1] [p1c] $140,000 was for its dividends. But once it's common stock, [ti1] that dividend is gone. So [p1b] add it back. [p2] With the $900,000 that was already there, [p5] the top is [p5b] all of net income again. [p3] These holders would get [ti4] 40,000 common shares. [p6] Spread the $140,000 over those, [p4] and they bring [p4b] $3.50 each. [cp] Put the two [ti2] side by side. [x1] For bonds, you add back [x1b] the interest, [x2] [x2b] after tax. [x3] For preferred stock, you add back [x3b] the dividends, [x4] and you [x4b] ignore tax. A company [x5] can't deduct dividends, so they never saved it any tax.

## Who goes first, and when to stop (order)

```screen
# Line them up: __@ti1* the least per share goes first__
table | Shares | Each one brings
- @n1 1. Options | 15,000 | ((@n1b=black $0.00))
- @n2 2. Bonds | 60,000 | ((@n2b=black $1.50))
- @n3 3. Preferred stock | 40,000 | ((@n3b=black $3.50))
text @n4 The first ones __@n4b shrink the slices the most__
--- @go
# Add the new shares, and __@ti2 watch EPS__
svg h=606
<rect x="230" y="400" width="1160" height="3" style="fill:var(--text)" />
<text x="0" y="514">The top</text><text x="0" y="580">EPS</text>
<g data-at="s0"><column x="270" y="135.3" width="230" height="264.7" class="gray" /><text x="385" y="456" text-anchor="middle" font-weight="500">Basic</text></g><g data-at="s0n"><text x="385" y="113.3" text-anchor="middle">225,000 shares</text></g><g data-at="s0t"><text x="385" y="514" text-anchor="middle">$900,000</text></g><g data-at="s0b"><text x="385" y="580" text-anchor="middle" font-weight="500" ring="s0b=black">$4.00</text></g>
<g data-at="s1"><column x="695" y="135.3" width="230" height="264.7" class="gray" /><text x="810" y="456" text-anchor="middle" font-weight="500">With options</text></g><g data-at="s1+0.5"><column x="695" y="114.7" width="230" height="17.6" class="green" /></g><g data-at="s1n"><text x="810" y="92.7" text-anchor="middle">240,000 shares</text></g><g data-at="s1t"><text x="810" y="514" text-anchor="middle">$900,000</text></g><g data-at="s1b"><text x="810" y="580" text-anchor="middle" font-weight="500" ring="s1b=black">$3.75</text></g>
<g data-at="s2"><column x="1120" y="117.7" width="230" height="282.3" class="gray" /><text x="1235" y="456" text-anchor="middle" font-weight="500">With bonds, too</text></g><g data-at="s2+0.5"><column x="1120" y="44.1" width="230" height="70.6" class="green" /></g><g data-at="s2n"><text x="1235" y="22.1" text-anchor="middle">300,000 shares</text></g><g data-at="s2t"><text x="1235" y="514" text-anchor="middle">$990,000</text></g><g data-at="s2b"><text x="1235" y="580" text-anchor="middle" font-weight="500" ring="s2b">$3.30</text></g>
--- @s3
# Now add __@ti6 the preferred stock__
eq @s3t $990,000 + $140,000 | = __@s3a $1,130,000__
eq @s3n 300,000 + 40,000 shares | = __@s3c 340,000__
eq @s3e $1,130,000 ÷ 340,000 shares | = __@s3b $3.32__
text @s3u EPS was $3.30, so it __@s3v=yellow* went up__
--- @bk
# So stop, and __@ti5 go back one step__
table Diluted EPS | Basic | Options | Bonds | Total
- @q6 The top | $900,000 | $0 | $90,000 | ((@q6b=black $990,000))
- @q7 The bottom | 225,000 | 15,000 | 60,000 | ((@q7b=black 300,000))
- (total) @q8 EPS | | | | ((@q8b $3.30))
--- @wy
# Why did the slices __@ti3=yellow get bigger__?
[left 40]
image guest-pizza 1:1 w=520
[right]
list plain
- @y1 After the bonds, a slice is __@y1b $3.30__
- @y2 Each preferred guest // brings __@y2b $3.50__
- @y3 So everyone gets // __@y3b=yellow* a bigger slice__
- @y4 That is __@y4b antidilutive__: leave it out
--- @tp
# The trap: compare $3.50 with __@ti4* the last step__
table Is $3.50 less than... | EPS | Answer
- @z1 Basic EPS? | $4.00 | @z2 __@z2b=yellow Yes__, so it looks dilutive
- @z3 EPS after the last step? | $3.30 | @z4 __@z4b* No__, so leave it out
```

Now we know what everyone brings. So who goes first? [ti1] The ones who bring the least for each share. [n1] The options bring [n1b] nothing. [n2] The bonds bring [n2b] $1.50. [n3] And the preferred stock brings [n3b] $3.50. [n4] In that order, the first ones [n4b] shrink the slices the most. [go] Let's add the shares, one kind at a time, and [ti2] watch EPS. [s0] Basic is [s0t] $900,000, over [s0n] 225,000 shares, so [s0b] $4. [s1] Add the options. The top [s1t] stays the same, over [s1n] 240,000 shares. That's [s1b] $3.75. [s2] Add the bonds, and the interest that they bring back. The top is now [s2t] $990,000, over [s2n] 300,000 shares. EPS falls again, to [s2b] $3.30. [s3] Now add [ti6] the preferred stock. [s3t] Its $140,000 takes the top to [s3a] $1,130,000, [s3n] and its shares take the bottom to [s3c] 340,000. [s3e] So EPS is [s3b] $3.32. [s3u] It [s3v] went up! [bk] So stop, and [ti5] go back one step. [q6] The top is [q6b] $990,000, [q7] the bottom is [q7b] 300,000 shares, [q8] and Grizzly's diluted EPS is [q8b] $3.30. [wy] Why did it [ti3] go up? [y1] After the bonds, one slice is worth [y1b] $3.30. [y2] Each of these guests brings [y2b] $3.50. That's more than they eat, [y3] so [y3b] everyone's slice gets bigger. [y4] The word for that is [y4b] antidilutive, and you leave it out. [tp] Here's the trap. [z1] If you compare $3.50 with basic EPS, [z2] [z2b] it's less than $4, so it looks dilutive. [z3] But it doesn't join at $4. It joins [ti4] after the last step, [z4] and there, [z4b] it's too much.

## What if there is a loss? (loss)

```screen
# With __@ti5=yellow a loss__, more shares __@ti1=yellow make it look better__
table Loss for common stock | Shares | Per share
- @l1 ($450,000) | __@l1a 225,000__ | ((@l1b=black ($2.00)))
- @l2 ($450,000) | 240,000, with the options | ((@l2b=black ($1.88)))
text @l3 A smaller loss is antidilutive, // so __@l3b* diluted is the same as basic__
--- @sn
# Snap __@ti2 left them all out__
logo snapchat
[left 34]
image phone-photo 1:1 w=420
[right]
table Snap Inc. | 2025
- @m1 Net loss | $460 million
- @m2 Basic loss a share | ((@m2b=black ($0.27)))
- @m3 Diluted loss a share | ((@m3b ($0.27)))
text @m4 Left out: __@m4b* over 200 million shares__
small Rounded, from Snap Inc.'s Form 10-K for 2025, Note 3
--- @cn
# Which profit __@ti3 decides__?
statement Grizzly Inc., another year ;; For the common shareholders | Amount
- @u1 Continuing operations | ((@u1b=black ($450,000)))
- @u2 Discontinued operations | 1,000,000
- (total) @u3 Net income | $550,000
text @u4 A loss from continuing operations: // __@u4b* leave them out on every line__
```

What if Grizzly [ti5] loses money? [l1] Say that the loss for the common shareholders is $450,000. With [l1a] 225,000 shares, that's [l1b] $2 each. [l2] Put in the options, and it's [l2b] $1.88. So more shares [ti1] make a loss look better. That's antidilutive, too. [l3] So leave them all out, and [l3b] diluted is the same as basic. [sn] Snap, the company behind Snapchat, did that in 2025. [m1] It lost $460 million. [m2] Its basic loss was [m2b] $0.27 a share, [m3] and its diluted loss was [m3b] $0.27, too. [m4] It had [m4b] more than 200 million possible shares, and it [ti2] left them all out. [cn] But which profit [ti3] decides? [u1] It's income from [u1b] continuing operations, after the preferred dividends. [u2] Discontinued operations might turn the year [u3] into a profit. That doesn't matter. [u4] If continuing operations lost money, [u4b] leave the extra shares out on every line.

## Three dates to watch (year)

```screen
# What if the bonds were sold __@ti1 on July 1__?
[left 40]
image bond-sale 1:1 w=500
[right]
list plain
- @j1 Start on __@j1b July 1__, not January 1
- @j2 Six months of interest, after tax: // __@j2b $45,000__
- @j3 Six months of shares: // __@j3b 30,000__
--- @cv
# What if they were converted __@ti2 on October 1__?
svg h=450
<g data-at="cv"><path class="gr" d="M0 56H960M0 44V68M80 50V62M160 50V62M240 50V62M320 50V62M400 50V62M480 50V62M560 50V62M640 50V62M720 44V68M800 50V62M880 50V62M960 44V68" /><text class="ax" x="0" y="26">January 1</text><text class="ax" x="720" y="26">October 1</text><text class="ax" x="1150" y="26" text-anchor="middle">Months</text><text class="ax" x="1500" y="26" text-anchor="end">Counts as</text></g>
<g data-at="v1"><text x="960" y="130" text-anchor="end" hl="v1a">Real shares: basic EPS</text></g><g data-at="v1" data-fx="sweep"><bar x="720" y="150" width="240" height="52" class="gray" /></g>
<g data-at="v1"><text x="1150" y="192" text-anchor="middle">3 of 12</text></g><g data-at="v1b"><text x="1500" y="192" text-anchor="end" ring="v1b=black">15,000</text></g>
<g data-at="v2"><text x="0" y="272" hl="v2a">Still bonds: diluted EPS adds them</text></g><g data-at="v2" data-fx="sweep"><bar x="0" y="292" width="720" height="52" class="green" /></g>
<g data-at="v2"><text x="1150" y="334" text-anchor="middle">9 of 12</text></g><g data-at="v2b"><text x="1500" y="334" text-anchor="end" ring="v2b=black">45,000</text></g>
<g data-at="v4"><path class="gr" d="M1060 374H1510" /><text x="960" y="430" text-anchor="end" font-weight="500" hl="v4a">Basic and diluted together</text><text x="1500" y="430" text-anchor="end" font-weight="500" ring="v4b">60,000</text></g>
text @v3 With nine months of interest, after tax: __@v3b $67,500__
--- @pr
# What if shares are __@ti3 only a promise__?
[left 40]
image cafe-promise 1:1 w=500
[right]
big @a5 5,000 shares, // __@a5b if ten new cafes open__
list plain
- @a6 Ten are open on December 31: // __@a6b* count them in diluted EPS__
- @a8 Basic EPS: only from __@a8b* the day // the tenth one opens__
- @a7 Only eight are open: // __@a7b=yellow* leave them out of both__
```

Dates matter, too. So far, the bonds were there all year. But [ti1] what if Grizzly sold them on July 1? [j1] Then [j1b] that's when you start. [j2] Add back six months of interest, or [j2b] $45,000 after tax, [j3] and count the shares for six months, too. That's [j3b] 30,000. [cv] And what if the holders really did convert them, [ti2] on October 1? [v1] From that day, they're [v1a] real shares, so basic EPS counts them, for three months. That's [v1b] 15,000. [v2] For the nine months before that, they were [v2a] still bonds, so diluted EPS adds the rest, [v2b] 45,000, [v3] with [v3b] nine months of interest. [v4] Put them [v4a] together, and it's [v4b] 60,000 shares. None of them counts twice. [pr] The last date is for shares that are [ti3] only a promise. [a5] Say that on January 1, Grizzly promised a manager 5,000 shares [a5b] if ten new cafes open. Look at the last day of the year. [a6] If all ten are open, [a6b] count those shares in diluted EPS, for the whole year. [a8] Basic EPS waits longer. It counts them only from [a8b] the day the tenth one opens. [a7] And if only eight are open, [a7b] leave them out of both.

## What investors get to see (report)

```screen
# Does every company need __@ti3 both numbers__?
buckets h=220
- @o1 ![shares] Simple capital structure
  - @o2 Nobody is __@o2b at the door__
  - @o3 Show __@o3b* basic EPS alone__
- @o4 ![waiting-line] Complex capital structure
  - @o5 Options, warrants, or // __@o5b anything convertible__
  - @o6 Show __@o6b* basic and diluted__
--- @bt
# Both EPS numbers go __@ti1 on the income statement__
statement Grizzly Inc. ;; Earnings per common share | Year 2
- @f1 Basic | ((@f1b=black $4.00))
- @f2 Diluted | ((@f2b $3.30))
text @f3 And they get __@f3b* equal prominence__
--- @nt
# A note __@ti2 explains the difference__
[left 38]
image notes 1:1 w=440
[right]
list ticks
- @a1 From the basic top and bottom // __@a1b to the diluted ones__
- @a2 The securities that were // __@a2b* left out__, as antidilutive
- @a3 They could still __@a3b=yellow shrink // the slices later__
```

Does every public company need [ti3] both numbers? [o1] Some have a simple capital structure. [o2] That means nobody [o2b] is waiting at the door, [o3] so they show [o3b] basic EPS alone. [o4] Others have a complex one. [o5] They have options, warrants, or [o5b] anything that can become common stock, [o6] so they show [o6b] both. [bt] That's Grizzly. It has to put both numbers [ti1] on the income statement, [f1] [f1b] basic [f2] and [f2b] diluted. [f3] It can't hide the lower one in small print. [f3b] They get equal prominence. [nt] And [ti2] a note explains the difference. [a1] It goes from the basic top and bottom [a1b] to the diluted ones. [a2] It also lists what was [a2b] left out, like that preferred stock. It's antidilutive this year, [a3] but in another year, it could [a3b] make the slices smaller.

## The whole thing on one screen (recap)

```screen
# Two questions, in the right order
recap
- @k01 :key-round: Options | Only __@k01b* the shares it can't buy back__
- @k02 :scroll-text: Convertible bonds | Add back interest, __@k02b* after tax__
- @k03 :badge-check: Convertible preferred | Add back dividends, __@k03b* no tax__
- @k04 :list-ordered: The order | __@k04b* Least per share__ goes first
- @k05 :octagon-x: When to stop | When EPS __@k05b=yellow* would go up__
- @k06 :trending-down: A loss | Diluted __@k06b* is the same as basic__
```

Here's the whole thing. [k01] For options, count only [k01b] the shares that the money can't buy back. [k02] For convertible bonds, add back the interest, [k02b] after tax. [k03] For convertible preferred, add back the dividends, with [k03b] no tax. [k04] Start with the ones that bring [k04b] the least per share. [k05] Stop when EPS [k05b] would go up. [k06] And with a loss from continuing operations, diluted [k06b] is the same as basic.

## Where to go next (outro)

[links] So treat every security like a guest at the door. Ask what they bring, and how much they'll eat. [next] In the next video, we'll go from big companies to small ones. We'll take a small business that keeps its books in cash, and turn its numbers into accrual numbers.
