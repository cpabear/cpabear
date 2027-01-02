---
number: 2.6
title: The statement of changes in equity
subtitle: One grid, filled in a row at a time
bear: knitting
voice: Gillian
spoken: shine
links: Statement of Changes in Stockholders' Equity: the chapter, practice questions, and a simulation
---

## What the statement is for (hook)

```screen
# It explains how __@ti1 equity changed__
[left 38]
image pigeonholes 1:1 w=500
[right]
big @st The statement of changes in equity
list plain
- @co Each column is __@co1 a part of equity__
- @ro Each row is __@ro1 something that happened__
- @al Together, they explain __@al1* the whole year__
--- @rl
# One year at __@ti2 a clothing company__
logo ralph-lauren
[left 38]
image shirts 1:1 w=480
[right]
big @n1 It earned __@n1b $941 million__
list plain
- @n2 But its equity went up // by __@n2b=yellow only $253 million__
- @n3 So where did __@n3b* the rest of it__ go?
small From Ralph Lauren's Form 10-K for fiscal 2026
```

The statement of changes in equity [ti1] shows how a company's equity [st] got from the start of the year to the end. It's a grid. [co] Each column is [co1] a part of equity, like common stock or retained earnings. [ro] Each row is [ro1] something that happened, like a dividend. [al] And together, they explain [al1] the whole year. [rl] Why would you need that? Look at Ralph Lauren, [ti2] the clothing company. In fiscal 2026, [n1] it earned [n1b] $941 million. [n2] But its equity went up by only [n2b] $253 million. [n3] So where did [n3b] the rest of it go? The income statement can't tell you. This statement can. [title] In this video, we'll build one for [grid] a small company, a row at a time. We'll start with [fix] an old mistake, then add [earned] what it earned, and [owners dividends] what went to and from its owners. Then we'll [foot] add it all up, [shares] count the shares, see what [swaps] a conversion does, and come back to [real] Ralph Lauren.

## The grid: parts and events (grid)

```screen
# Grizzly Inc. makes __@ti1 jigsaw puzzles__
[left 38]
image puzzle-maker 1:1 w=480
[right]
table January 1, Year 2 |
- @p1 __@p1b Common stock__, $1 par | $90,000
- @p2 __@p2b Paid-in capital__ (APIC) | 490,000
- @p3 __@p3b Retained earnings__ | 400,000
- @p4 __@p4b Accumulated OCI__ (AOCI) | 20,000
- (total) @p5 Total | ((@p5b $1,000,000))
--- @bs
# It connects __@ti2 two balance sheets__
timeline 0..12 pad=260
- @y1 0 w=460 __@y1b January 1__ ;; $1,000,000 of equity
- @y2 12 w=460 __@y2b December 31__ ;; How much now?
- @y3 span green 0..12 __@y3b The statement of changes in equity__
--- @cols
# In the statement, each part __@ti4 becomes a column__
table In thousands | Common | APIC | Retained | AOCI | Treasury | Total
- @c1 __@c1b January 1__ | $90 | $490 | $400 | $20 | @c2 __@c2b $0__ | $1,000
- (quiet) What it earned | | | | | |
- (quiet) From owners | | | | | |
- (quiet) To owners | | | | | |
- (total) @c3 __@c3b December 31__ | | | | | |
--- @rule
# What GAAP __@ti3 asks for__
[left 38]
image checklist 1:1 w=460
[right]
list
- (v@r1) @r1 The changes in __@r1b each part__ of equity
- (v@r2) @r2 The change in the number of // __@r2b shares outstanding__
- (x@r3) @r3 Retained earnings alone // is __@r3b=yellow* not enough__
```

Our company is Grizzly Inc., and it makes [ti1] jigsaw puzzles. On January 1, Year 2, its equity has four parts. [p1] There's [p1b] common stock, [p2] additional [p2b] paid-in capital, or APIC, [p3] [p3b] retained earnings, [p4] and [p4b] accumulated other comprehensive income. [p5] Together, that's [p5b] $1,000,000. [bs] That comes from [ti2] a balance sheet. [y1] One shows equity on [y1b] January 1, [y2] and the next one shows it on [y2b] December 31. [y3] This statement explains [y3b] everything in between. [cols] So turn those four parts sideways, and each one [ti4] becomes a column. From here on, everything is in thousands. [c1] The top row is [c1b] January 1. [c2] There's also a column for treasury stock, which [c2b] starts at zero. [c3] Our job is to get down to [c3b] December 31. [rule] What does GAAP [ti3] ask for? A company that presents a balance sheet and an income statement has to show [r1] the changes in [r1b] each part of equity, [r2] and in [r2b] the number of shares outstanding. It can do that in a statement or in the notes. [r3] But showing only retained earnings [r3b] isn't enough.

## An old mistake comes first (fix)

```screen
# In Year 1, Grizzly Inc. __@ti1 forgot some depreciation__
stack max=40000 Depreciation left out: $40,000
- @m1 green 30000 __@m1b $30,000__ ;; Comes out of retained earnings
- @m2 (hatch) 10000 __@m2b $10,000__ ;; Tax saved, at 25%
text @m3 It is Year 1's expense, so it is __@m3b=yellow* not in Year 2's net income__
--- @row
# So Year 2 opens with __@ti2 a corrected balance__
table In thousands | Common | APIC | Retained | AOCI | Treasury | Total
- @o1 As __@o1b reported__ | $90 | $490 | $400 | $20 | $0 | $1,000
- @o2 __@o2b Correction__, net of tax | | | ((@o2c=black (30))) | | | (30)
- (total) @o3 As __@o3b restated__ | $90 | $490 | ((@o3c $370)) | $20 | $0 | ((@o3d $970))
--- @two
# What if the statement shows __@ti3 both years__?
timeline 0..24 pad=60
- @t1 year gray 0..12 Year 1
- @t2 year gray 12..24 Year 2
- @t3 6 w=520 __@t3b The mistake happened here__ ;; So Year 1's net income is corrected
- @t4 18 w=520 __@t4b=yellow No correction__ in the opening balance ;; It comes from Year 1, already fixed
note @t5 The rule ;; An old mistake adjusts the opening balance of __@t5b* the earliest year shown__.
--- @est
# Not every change __@ti4 goes back in time__
buckets h=190
- @a1 ![dusty-files] The opening balance changes
  - @a1 __@a1b A mistake__ in an earlier year
  - @a2 __@a2b A new accounting principle__
- @a3 ![calendar] __@a4 Only this year and later__
  - @a3 __@a3b=yellow* A new estimate__, such as how long a machine will last
```

Before anything new, there's an old mistake to fix. In Year 1, Grizzly [ti1] forgot $40,000 of depreciation. [m2] At a 25% tax rate, it would've saved [m2b] $10,000 of tax, [m1] so retained earnings is too high by [m1b] $30,000. [m3] That expense belongs to Year 1, so it [m3b] doesn't go in Year 2's net income. [row] It goes in the opening balance, and there are [ti2] three rows for it. [o1] First, the balance [o1b] as it was reported. [o2] Then [o2b] the correction, [o2c] minus 30, net of tax. [o3] Then the balance [o3b] as restated. Retained earnings is now [o3c] 370, and the total is [o3d] 970. [two] What if Grizzly shows [ti3] both years in its statement? [t1] Then the mistake is inside a year that's on the page. [t3] So [t3b] Year 1's net income gets corrected, [t2] and Year 2 [t4] starts from the right number. It needs [t4b] no correction of its own. [t5] An old mistake only adjusts the opening balance of [t5b] the earliest year shown. [est] And not every change [ti4] goes back like that. [a1] [a1b] A mistake does, [a2] and so does [a2b] a new accounting principle, in most cases, like a new method for the cost of inventory. [a3] But [a3b] a new estimate never does. If a machine will last longer than you thought, that changes [a4] only this year and the years after.

## What the company earned (earned)

```screen
# Two kinds of income go to __@ti1 two columns__
cards h=250
- @e1 ![register] __@e1b Net income__: __@e1d $200,000__ ;; Goes to __@e1c* retained earnings__
- @e2 ![bond] __@e2b OCI__: __@e2d $15,000__ ;; Goes to __@e2c* AOCI__
--- @egrid
# Each one gets __@ti2 its own row__
table In thousands | Common | APIC | Retained | AOCI | Treasury | Total
- As restated | $90 | $490 | $370 | $20 | $0 | $970
- @g1 __@g1b Net income__ | | | ((@g1c 200)) | | | 200
- @g2 __@g2b OCI__ | | | @g3 __@g3b=yellow Not here__ | @g2 ((@g2c 15)) | | 15
```

Next comes what the company earned. There are [ti1] two kinds, and they go to two columns. [e1] Grizzly has [e1b] net income of [e1d] $200,000, and that goes to [e1c] retained earnings. [e2] It also has [e2b] other comprehensive income, or OCI, a [e2d] $15,000 gain, after tax, on bonds that are available for sale. That goes to [e2c] AOCI. [egrid] So each one gets [ti2] its own row. [g1] [g1b] Net income puts [g1c] 200 in retained earnings. [g2] And [g2b] other comprehensive income puts [g2c] 15 in AOCI. [g3] A common mistake is to put it [g3b] in retained earnings.

## Selling shares, and buying them back (owners)

```screen
# Grizzly Inc. sells __@ti1 12,000 new shares__
eq @s1 12,000 shares × __@s1b $16__ | @s2 = ((@s2b $192,000))
stack max=192000
- @s4 green 180000 __@s4b $180,000__ ;; APIC
- @s3 gray 12000 __@s3b $12,000__ ;; Common stock
text @s5 Par value is $1 a share, and __@s5b* APIC takes everything above it__
--- @bb
# Later, it __@ti2 buys back 2,000 shares__
[left 38]
image buy-back 1:1 w=500
[right]
big @b1 2,000 shares × $20 = __@b1b $40,000__
list plain
- @b2 They go in __@b2b treasury stock__
- @b3 It is __@b3b a negative amount__ in equity
- @b4 There is __@b4b=yellow* no gain or loss__
- @b5 If it sells them again for more, // the extra goes in __@b5b* APIC__
--- @ogrid
# Money came in, and __@ti3 money went out__
table In thousands | Common | APIC | Retained | AOCI | Treasury | Total
- @h1 __@h1b Shares sold__ | ((@h1c=black 12)) | ((@h1d=black 180)) | | | | ((@h1e 192))
- @h2 __@h2b Shares bought__ | | | | | ((@h2c=black (40))) | ((@h2d (40)))
```

Now the owners. In June, Grizzly sells [ti1] 12,000 new shares [s1] for [s1b] $16 each. [s2] That brings in [s2b] $192,000. [s3] Par value is $1 a share, so [s3b] $12,000 goes in common stock. [s4] The other [s4b] $180,000 goes in [s5] APIC, [s5b] which takes everything above par. [bb] In September, it [ti2] buys back 2,000 shares [b1] for $20 each, and that's [b1b] $40,000. [b2] Those go in [b2b] treasury stock, [b3] which is [b3b] a negative amount in equity. [b4] And a company [b4b] never has a gain or a loss on its own stock. [b5] So if it sells those shares again someday, for more than it paid, the extra goes [b5b] in APIC, not in net income. [ogrid] Here are the two rows. [h1] [h1b] The sale puts [h1c] 12 in common stock and [h1d] 180 in APIC, so the total goes up by [h1e] 192. [h2] [h2b] The buyback puts [h2c] minus 40 in treasury stock, so [h2d] the total [ti3] goes down by 40.

## Two kinds of dividends (dividends)

```screen
# The board declares __@ti1 a $60,000 cash dividend__
timeline 0..60 pad=170
- @v1 8 w=460 __@v1b December 10__ ;; Declared: retained earnings falls
- @v2 29 ^ __@v2b December 31__ ;; Year-end
- @v3 44 w=460 __@v3b January 15__ ;; Paid: cash falls
buckets
- @v4 This statement, Year 2 ;; __@v4b* A $60,000 decrease__
- @v5 The cash flow statement, Year 2 ;; __@v5b=yellow* Nothing yet__
--- @sd
# Then it gives owners __@ti2 5% more shares__
[left 38]
image shares 1:1 w=460
[right]
list plain
- @d0 5% of 100,000 shares is __@d0b 5,000 new shares__
- @d1 5,000 × $20 = __@d2 $100,000__
table Where it goes |
- @d3 Out of __@d3b retained earnings__ | ($100,000)
- @d4 Into __@d4b common stock__ | ((@d4c=black 5,000))
- @d5 Into __@d5b APIC__ | ((@d5c=black 95,000))
- (total) @d6 Change in total equity | ((@d6b $0))
--- @size
# The price depends on __@ti3 the size__
svg h=420
<many name="file-text" count="21" across="7" x="0" y="0" size="50" step="66" green="1" data-at="z1" />
<g data-at="z1"><text x="0" y="280" font-weight="500">A small stock dividend</text><text class="ax" x="0" y="332" hl="z1a">Here, 1 new share for every 20</text><text x="0" y="392" hl="z1b">Uses fair value</text></g>
<many name="file-text" count="30" across="10" x="840" y="0" size="50" step="66" green="10" data-at="z2" />
<g data-at="z2"><text x="840" y="280" font-weight="500">A large one, over 20 to 25%</text><text class="ax" x="840" y="332" hl="z2a">Here, 10 new shares for every 20</text><text x="840" y="392" hl="z2b*">Uses par value</text></g>
text @z3 Either way, total equity __@z3b=yellow does not change__
```

Then there are dividends. On [v1] [v1b] December 10, the board declares [ti1] a cash dividend of $60,000. Retained earnings goes down that day, because now Grizzly owes the money. [v2] [v2b] Year-end comes and goes, [v3] and the cash goes out on [v3b] January 15. [v4] So this year's statement shows [v4b] a $60,000 decrease. [v5] The cash flow statement shows [v5b] nothing yet, because nothing's been paid. [sd] The board also declares a stock dividend. Every owner gets [ti2] 5% more shares. [d0] There are 100,000 outstanding, so that's [d0b] 5,000 new ones, [d1] and at $20 each, they're worth [d2] $100,000. [d3] That comes out of [d3b] retained earnings. [d4] Of that, [d4c] $5,000 goes into [d4b] common stock, [d5] and [d5c] $95,000 goes into [d5b] APIC. [d6] So the total changes by [d6b] nothing. The owners just have more pieces of the same company. [size] One warning about [ti3] the size. [z1] This one is small, with [z1a] 1 new share for every 20. A small stock dividend uses [z1b] fair value. [z2] A large one is more than about 20 to 25% of the shares. Say, [z2a] 10 new shares for every 20. That one uses [z2b] par value. [z3] Either way, total equity [z3b] stays the same.

## Add it up both ways (foot)

```screen
# Every column __@ti1 adds down__, and the total __@ti2 adds across__
table tight In thousands | Common | APIC | Retained | AOCI | Treasury | __@f7 Total__
- @f1 As restated | $90 | $490 | __@f1b $370__ | $20 | $0 | $970
- Net income | | | __@f2 200__ | | | 200
- OCI | | | | 15 | | 15
- Shares sold | 12 | 180 | | | | 192
- Shares bought | | | | | (40) | (40)
- Cash dividend | | | __@f3 (60)__ | | | (60)
- Stock dividend | 5 | 95 | __@f4 (100)__ | | | 0
- (total) @f5 __@f5a December 31__ | @f5 __@g5 $107__ | __@g6 $765__ | ((@f5b $410)) | __@g7 $35__ | __@g8 ($40)__ | @f6 ((@f6b* $1,277))
--- @err
# If they __@ti3 do not agree__, look here
[left 38]
image magnifier 1:1 w=460
[right]
list plain
- @m1 Dividends go in __@m1b* when declared__
- @m2 Treasury stock is __@m2b=yellow* subtracted__
- @m3 A stock dividend __@m3b* moves between columns__
--- @ties
# Each number has __@ti4 a match somewhere else__
cards h=190
- @k1 ![report] __@k1b Net income__ ;; The income statement
- @k2 ![bond] __@k2b OCI__ ;; The statement of comprehensive income
- @k3 ![assets] __@k3b December 31__ ;; The balance sheet
- @k4 ![cash] __@k4b Cash with owners__ ;; The financing section of cash flows
```

Now we have every row, so let's add it up. [ti1] Every column adds down. [f1] Take retained earnings. It opens at [f1b] 370, [f2] plus 200 of net income, [f3] minus 60, [f4] and minus 100, [f5] and by [f5a] December 31, that's [f5b] 410. Then [ti2] add across the bottom row. [g5] 107 of common stock, [g6] 765 of APIC, the 410, [g7] and 35 of AOCI, [g8] less 40 of treasury stock. [f6] That comes to [f6b] 1,277, and [f7] the total column has to add down to the same number. [err] What if they [ti3] don't agree? Look for one of these. [m1] Dividends go in [m1b] when they're declared, not when they're paid. [m2] Treasury stock [m2b] gets subtracted, not added. [m3] And a stock dividend [m3b] has to come out of one column and go into two others. [ties] Every number here also has [ti4] a match somewhere else. [k1] [k1b] Net income matches the income statement. [k2] [k2b] OCI matches the statement of comprehensive income. [k3] [k3b] The December 31 row matches the balance sheet. [k4] And [k4b] cash from and to the owners matches the financing section of the cash flow statement.

## Count the shares, too (shares)

```screen
# Grizzly Inc. ends with 105,000 __@ti1 shares outstanding__
bridge h=360 max=109000 min=80000
- @q1 (start) January 1 | ((@q1b=black 90,000))
- @q2 Sold | ((@q2b=black +12,000))
- @q3 Bought back | ((@q3b=black -2,000))
- @q4 Stock dividend | ((@q4b=black +5,000))
- @q5 (total) December 31 | ((@q5b 105,000))
--- @iss
# Issued shares __@ti2 include the treasury stock__
stack max=107000 Shares issued: __@i1 107,000__
- @i2 green 105000 __@i2b 105,000__ ;; Outstanding: owners have them
- @i3 (hatch) 2000 __@i3b 2,000__ ;; Treasury
text @i4 Treasury shares get __@i4b=yellow* no dividends__, // so the 5% was of __@i5 100,000 shares__
--- @spl
# A stock split changes __@ti3 only the shares__
[left 38]
image split-share 1:1 w=480
[right]
table Two for one | Before | After
- @x1 Shares issued | 107,000 | ((@x1b 214,000))
- @x2 Par value | $1.00 | ((@x2b $0.50))
- @x3 Common stock | $107,000 | @x3 __@x3b=yellow $107,000__
```

Next, count the shares. [q1] Grizzly opened the year with [q1b] 90,000. [q2] It sold [q2b] 12,000, [q3] bought back [q3b] 2,000, [q4] and gave out [q4b] 5,000 as a stock dividend. [q5] So it ends with [q5b] 105,000 [ti1] shares outstanding. [iss] Shares issued is a different number, because [ti2] it includes the treasury stock. [i1] Grizzly has issued 107,000. [i2] Of those, [i2b] 105,000 are outstanding, [i3] and [i3b] 2,000 are back with the company. [i4] Those get [i4b] no dividends, and that's why the 5% was of [i5] 100,000 shares. [spl] What about a stock split? It changes [ti3] only the shares. [x1] Two for one, and there are [x1b] twice as many, 214,000, [x2] each with [x2b] half the par value, 50 cents. [x3] The common stock is still [x3b] $107,000.

## Conversions: does the total move? (swaps)

```screen
# Preferred or bonds, __@ti1 turned into common stock__
cards h=240
- @y1 ![equal-shares] __@y1b Preferred stock__ becomes common ;; Equity becomes equity: __@y1c=yellow* no change__
- @y2 ![bond] __@y2b Bonds__ become common ;; A debt becomes equity: __@y2c* the total goes up__
--- @bo
# The total rises by what the bonds __@ti2 were carried at__
journal The bonds become 8,000 shares
- @w1 Dr __@w1b Bonds payable__ | 200,000
- @w2 Cr __@w2b Discount on bonds payable__ | 6,000
- @w3 Cr __@w3b Common stock__, $1 par | 8,000
- @w4 Cr __@w4b APIC__ | 186,000
text @w5 Total equity goes up by $8,000 + $186,000 = __@w5b* $194,000__
```

Sometimes one thing [ti1] turns into another. [y1] If [y1b] preferred stock is converted into common stock, that's equity becoming equity, so the total [y1c] doesn't change. [y2] If [y2b] bonds are converted into common stock, a debt becomes equity, and [y2c] the total goes up. [bo] By how much? Say Grizzly's [w1] [w1b] bonds have a face amount of $200,000, [w2] with [w2b] $6,000 of discount left. So [ti2] they were carried at $194,000. They turn into 8,000 shares at $1 par. [w3] So $8,000 goes in [w3b] common stock, [w4] the other $186,000 goes in [w4b] APIC, [w5] and equity goes up by [w5b] $194,000.

## Where Ralph Lauren's money went (real)

```screen
# Here is __@ti1 its statement__
logo ralph-lauren
table tight In billions | Paid in | Retained | Treasury | AOCI | Total
- @u1 __@u1b Start of the year__ | $3.03 | $7.59 | ($7.73) | ($0.30) | $2.59
- @u2 __@u2b Net income__ | | ((@u2c 0.94)) | | | 0.94
- @u3 OCI | | | | __@u3b 0.05__ | 0.05
- @u4 __@u4b Dividends__ | | ((@u4c=black (0.22))) | | | (0.22)
- @u5 __@u5b Shares bought back__ | | | ((@u5c=black (0.63))) | | (0.63)
- @u6 __@u6b Stock for employees__ | __@u6c 0.11__ | | | | 0.11
- (total) @u7 End of the year | $3.14 | $8.31 | ($8.36) | ($0.25) | @u7 ((@u7b $2.84))
small Rounded, from Ralph Lauren's Form 10-K for fiscal 2026
--- @back
# Most of it __@ti2 went back to shareholders__
logo ralph-lauren
stack max=941 Net income: __@b0 $941 million__
- @b1 green 627 __@b1b $627 million__ ;; Bought its own shares
- @b2 dark 221 __@b2b $221 million__ ;; Dividends
- @b3 (hatch) 93 __@b3b $93 million__ ;; Stayed
text @b4 About __@b4b* 90 cents of every dollar__ it earned went back to its owners
small Rounded, from Ralph Lauren's Form 10-K for fiscal 2026
--- @nci
# A group may need __@ti3 one more column__
[left 38]
image stake 1:1 w=440
[right]
table Noncontrolling interest (NCI) |
- @a1 January 1 | $45,000
- @a2 Their share of __@a2b net income__ | 12,000
- @a3 Their share of __@a3b OCI__ | 2,000
- @a4 __@a4b Dividends paid to them__ | (5,000)
- (total) @a5 December 31 | ((@a5b $54,000))
```

So let's go back to Ralph Lauren. Here's [ti1] its statement, in billions. [u1] It [u1b] started the year with $2.59 billion of equity. [u2] [u2b] Net income added [u2c] $0.94 billion, [u3] and OCI added [u3b] a little. [u4] But [u4b] dividends took out [u4c] $0.22 billion, [u5] and [u5b] buying back its own shares took out [u5c] $0.63 billion. [u6] [u6b] Paying employees in stock added [u6c] $0.11 billion to paid-in capital. [u7] So it ended the year with [u7b] $2.84 billion. [back] So where did [b0] the $941 million go? [b1] The company spent [b1b] $627 million on its own shares, [b2] and declared [b2b] $221 million of dividends. [b3] Only [b3b] $93 million stayed. [b4] That means about [b4b] 90 cents of every dollar [ti2] went back to its owners. [nci] One last thing. A parent that owns only part of a subsidiary has [ti3] one more column, for the noncontrolling interest, or NCI. Those are the outside owners. [a1] Say they start with $45,000. [a2] Add $12,000, their share of [a2b] net income, [a3] and $2,000, their share of [a3b] OCI. [a4] Take off $5,000 for [a4b] the dividends paid to them, [a5] and they end with [a5b] $54,000.

## The whole thing on one screen (recap)

```screen
# The statement of changes in equity, in short
recap
- @l1 :history: An old mistake | @l1b __@j1* Opening balance__, net of tax
- @l2 :chart-column: Net income and OCI | @l2b __@j2* Retained earnings__, and __@j3* AOCI__
- @l3 :refresh-cw: Its own shares | @l3b __@j4=yellow* No gain or loss__
- @l4 :calendar-days: Cash dividends | @l4b On the day __@j5* declared__
- @l5 :copy: Stock dividends and splits | @l5b Total equity __@j6=yellow* stays the same__
- @l6 :table-2: The check | @l6b __@j7* Down and across__
```

Here it is on one screen. [l1] An old mistake [l1b] goes in [j1] the opening balance, net of tax. [l2] Net income [l2b] goes to [j2] retained earnings, and OCI goes to [j3] AOCI. [l3] When a company sells or buys its own shares, [l3b] there's [j4] no gain or loss. [l4] Cash dividends count [l4b] on the day they're [j5] declared. [l5] Stock dividends and splits [l5b] leave total equity [j6] the same. [l6] And check it [l6b] [j7] down and across. If both ways agree, you've probably got it right.

## Where to go next (outro)

[links] That's the statement of changes in equity. [next] In the next video, a bookkeeper hands us a draft balance sheet with some mistakes in it, and we'll find them.
