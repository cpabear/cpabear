---
number: 9.2
title: Preferred stock and // splitting a dividend
subtitle: Who gets paid first, and how much
bear: pie
voice: Wren
spoken: shine
links: Stockholders' Equity: the chapter, practice questions, and simulations
---

## Stock that gets paid first (hook)

```screen
# Preferred stock usually __@ti1 gets paid first__
[left 38]
image first-slice 1:1 w=500
[right]
list plain
- @h1 Its dividend comes __@h1b before the common stock's__
- @h2 If the company closes, // it is __@h2b ahead of common__ there, too
- @h3 In exchange, it usually __@h3b=yellow* does not vote__
--- @bof
# Berkshire Hathaway __@ti2 bought $5 billion of it__
logo bank-of-america | berkshire-hathaway
[left 38]
image bank 1:1 w=480
[right]
big @b1 6% preferred stock // of __@b1b Bank of America__, in 2011
list plain
- @b2 6% × $5 billion = __@b2b* $300 million a year__
small Bank of America's Form 8-K, August 25, 2011
--- @chg
# Then __@ti3 the terms changed__
logo bank-of-america | berkshire-hathaway
timeline 2010.5..2014.8 pad=200
- @b4 2011 w=560 __@b4b 2011: cumulative__ ;; Skipped dividends add up
- @b3 2014 w=560 __@b3b=yellow 2014: noncumulative__ ;; They do not
big @b5 So what is that word __@b5b* worth__?
small Bank of America's Forms 8-K, August 25, 2011, and May 7, 2014
```

Preferred stock is stock that usually [ti1] gets paid first. [h1] When there's a dividend, the preferred holders get theirs [h1b] before the common holders get anything. [h2] If the company closes, they're [h2b] ahead of common there, too. [h3] In exchange, they usually [h3b] don't get to vote. [bof] The amounts can be very large. In 2011, Berkshire Hathaway [ti2] paid $5 billion [b1] for preferred stock of [b1b] Bank of America, with warrants to buy common stock. The dividend was 6%, [b2] and that's [b2b] $300 million a year. [chg] Then, three years later, [ti3] one word changed. [b4] The stock had been [b4b] cumulative, which means that skipped dividends add up. [b3] In 2014, it became [b3b] noncumulative. [b5] So what's that word [b5b] worth? [title] In this video, we'll see [rate] what a rate like 6% means, and what happens when a company [skip] skips a year, or [short] pays only a part. We'll ask if [owed] it owes what it skipped, and [word] go back to Bank of America. Then we'll look at stock that [share] comes back for more, stock that [convert] turns into common, and stock that [redeem] isn't even equity.

## What does 8% mean? (rate)

```screen
# Kodiak Corp. makes bicycles, and __@ti1 it sells preferred stock__
[left 38]
image bike-line 1:1 w=500
[right]
table 8% preferred stock |
- @r1 Shares | 10,000
- @r2 Par value of each one | ((@r2b=black $50))
- @r3 Total par | $500,000
- (total) @r4 Dividend for a year, at 8% | ((@r4b $40,000))
--- @par
# The 8% is __@ti2 a percentage of par__
table If buyers paid __@p0 $55 a share__ | Right | Wrong
- @p1 8% of what? | __@p1b* $50 of par__ | @p2 __@p2b=yellow The $55 price__
- @p1 A year's dividend for one share | $4.00 | @p2 $4.40
- (total) @p1 For all 10,000 | ((@p3 $40,000)) | @p2 $44,000
--- @sold
# __@ti4 The extra $5__ goes to paid-in capital
journal Sells 10,000 preferred shares at $55
- @i1 Dr __@i1b Cash__ | 550,000
- @i2 Cr __@i2b Preferred stock__, $50 par | 500,000
- @i3 Cr __@i3b Additional paid-in capital__ (APIC) | 50,000
--- @decl
# It isn't owed until __@ti3 the board declares it__
buckets h=190
- @c1 ![bond] Interest on a bond
  - @c1 __@c1b Owed every year__
  - @c2 __@c2b An expense__
- @c3 ![board] A preferred dividend
  - @c3 Owed only __@c3b=yellow* once it is declared__
  - @c4 Comes out of __@c4b* retained earnings__
```

Kodiak Corp. makes bicycles, and to raise money, [ti1] it sells 8% preferred stock. [r1] There are 10,000 shares, [r2] with a par value of [r2b] $50 each, [r3] so the total par is $500,000. [r4] 8% of that is [r4b] $40,000 a year. [par] It's [ti2] a percentage of par, and not of the price. [p1] Even if the buyers paid [p0] $55, the dividend is 8% of [p1b] the $50 of par, or $4 a share. [p2] If you use [p2b] the price, you get $4.40, and that's wrong. For all 10,000 shares, it's still [p3] $40,000. [sold] So where does [ti4] the extra $5 go? [i1] Debit [i1b] cash for all $550,000. [i2] Credit [i2b] preferred stock for the par, [i3] and the rest goes to [i3b] additional paid-in capital, or APIC, the same way as with common stock. [decl] That sounds a lot like interest, but there's a big difference. [c1] With a bond, the company owes interest [c1b] every year, [c2] and it's [c2b] an expense. [c3] It owes a preferred dividend only [c3b] once it's declared, so [ti3] the board can skip a year. [c4] And a dividend isn't an expense. It comes out of [c4b] retained earnings.

## Two years with no dividend (skip)

```screen
# Kodiak Corp. __@ti1 skips Year 1 and Year 2__
timeline 0..36 pad=40
- @t1 year gray 0..12 Year 1
- @t2 year gray 12..24 Year 2
- @t3 year gray 24..36 Year 3
- @t1 6 w=420 __@t1b=yellow Nothing__ ;; $40,000 behind
- @t2 18 w=420 __@t2b=yellow Nothing__ ;; $80,000 behind
- @t3 30 w=420 __@t3b $150,000 declared__ ;; Who gets it?
note @t4 __@t4a Cumulative__ ;; Skipped dividends add up. The $80,000 is called __@t4b* dividends in arrears__.
--- @pour
# So the $150,000 goes through __@ti2 three buckets__
svg h=590
<text data-at="u0" x="230" y="30" text-anchor="middle" font-weight="500">$150,000</text>
<path data-at="u0" data-fx="fade" d="M230 46V96" fill="none" style="stroke:var(--line);stroke-width:18" />
<path data-at="u1" data-fx="draw" data-d="1.2" pathLength="1000" stroke-dasharray="1000" d="M230 330V96" fill="none" style="stroke:var(--line);stroke-width:336" />
<path d="M60 90V332H400V90" fill="none" style="stroke:var(--text);stroke-width:4" />
<g data-at="u1"><text x="230" y="392" text-anchor="middle" font-weight="500" ring="u1b=black">$80,000</text><text class="ax" x="230" y="450" text-anchor="middle">Arrears, Years 1 and 2</text></g>
<path data-at="u2" data-fx="fade" d="M402 100C560 100 740 120 740 246" fill="none" style="stroke:var(--line);stroke-width:18" />
<path data-at="u2+0.4" data-fx="draw" data-d="1" pathLength="1000" stroke-dasharray="1000" d="M790 366V246" fill="none" style="stroke:var(--line);stroke-width:336" />
<path d="M620 240V368H960V240" fill="none" style="stroke:var(--text);stroke-width:4" />
<g data-at="u2+0.4"><text x="790" y="428" text-anchor="middle" font-weight="500" ring="u2b=black">$40,000</text><text class="ax" x="790" y="486" text-anchor="middle">Preferred, Year 3</text></g>
<path data-at="u3" data-fx="fade" d="M962 250C1120 250 1300 270 1300 372" fill="none" style="stroke:var(--line);stroke-width:18" />
<path data-at="u3+0.4" data-fx="draw" data-d="1" pathLength="1000" stroke-dasharray="1000" d="M1350 462V372" fill="none" style="stroke:var(--tint);stroke-width:336" />
<path d="M1180 330V464H1520V330" fill="none" style="stroke:var(--text);stroke-width:4" />
<g data-at="u3+0.4"><text x="1350" y="524" text-anchor="middle" font-weight="500" ring="u3b">$30,000</text><text class="ax" x="1350" y="582" text-anchor="middle">Common, whatever is left</text></g>
--- @dj
# Once it is declared, __@ti4 it is a liability__
journal The board declares $150,000
- @j1 Dr __@j1b Retained earnings__ | 150,000
- @j2 Cr __@j2b Dividends payable, preferred__ | 120,000
- @j3 Cr __@j3b Dividends payable, common__ | 30,000
--- @non
# If the stock is noncumulative, __@ti3 the $80,000 is lost__
table Who gets the $150,000 | Cumulative | Noncumulative
- @n1 Preferred, for Years 1 and 2 | $80,000 | ((@n1b=black $0))
- @n2 Preferred, for Year 3 | 40,000 | ((@n2b=black 40,000))
- @n3 Common | 30,000 | ((@n3b 110,000))
- (total) @n4 Total | $150,000 | $150,000
text @n5 One word moves __@n5b=yellow* $80,000__
--- @each
# What does __@ti5 one share__ get?
cards h=230
- @m1 ![unequal-shares] One preferred share ;; $120,000 ÷ 10,000 = __@m1b* $12.00__
- @m2 ![equal-shares] One common share ;; $30,000 ÷ 150,000 = __@m2b* $0.20__
text @m3 $12.00 is __@m3b three years__ at $4.00 a year
```

Now say that business is bad, and Kodiak [ti1] skips two dividends. In Year 1, the board declares [t1] [t1b] nothing, [t2] and in Year 2, [t2b] nothing again. [t3] In Year 3, it declares [t3b] $150,000, for preferred and common together. Who gets it? [t4] If the preferred stock is [t4a] cumulative, the years it missed add up. Those two years, or $80,000, are called [t4b] dividends in arrears. [pour] So think of [ti2] three buckets, and [u0] pour the money in from the left. [u1] The arrears fill up first, with [u1b] $80,000. [u2] Next comes this year's preferred dividend, [u2b] $40,000. [u3] Only then does common get anything, and it's the last [u3b] $30,000. [dj] So the board's decision [ti4] creates a liability. [j1] Debit [j1b] retained earnings. [j2] Credit dividends payable, [j2b] $120,000 to preferred, [j3] and [j3b] $30,000 to common. [non] What if the stock is [ti3] noncumulative? [n1] Then the two years that it missed [n1b] are gone. [n2] Preferred gets [n2b] $40,000 for this year, [n3] and common gets the other [n3b] $110,000. [n4] It's the same $150,000, [n5] and that one word moved [n5b] $80,000 of it. [each] You may also have to say what [ti5] one share gets. Go back to the cumulative stock. [m1] $120,000, over 10,000 preferred shares, is [m1b] $12 each. [m2] $30,000, over 150,000 common shares, is only [m2b] 20 cents. [m3] And $12 makes sense, because it's [m3b] three years at $4 a year.

## What if there isn't enough? (short)

```screen
# The board declares __@ti1 only $100,000__
svg h=590
<text data-at="v0" x="230" y="30" text-anchor="middle" font-weight="500">$100,000</text>
<path data-at="v0" data-fx="fade" d="M230 46V96" fill="none" style="stroke:var(--line);stroke-width:18" />
<path data-at="v1" data-fx="draw" data-d="1.2" pathLength="1000" stroke-dasharray="1000" d="M230 330V96" fill="none" style="stroke:var(--line);stroke-width:336" />
<path d="M60 90V332H400V90" fill="none" style="stroke:var(--text);stroke-width:4" />
<text data-at="v1" x="230" y="392" text-anchor="middle" font-weight="500" ring="v1b=black">$80,000</text>
<text class="ax" x="230" y="450" text-anchor="middle">Arrears, Years 1 and 2</text>
<path data-at="v2" data-fx="fade" d="M402 100C560 100 740 120 740 306" fill="none" style="stroke:var(--line);stroke-width:18" />
<path data-at="v2+0.4" data-fx="draw" data-d="1" pathLength="1000" stroke-dasharray="1000" d="M790 366V306" fill="none" style="stroke:var(--line);stroke-width:336" />
<path d="M620 240V368H960V240" fill="none" style="stroke:var(--text);stroke-width:4" />
<text data-at="v2+0.4" x="790" y="428" text-anchor="middle" font-weight="500" ring="v2b=black">$20,000</text>
<text class="ax" x="790" y="486" text-anchor="middle">Preferred, of its $40,000</text>
<path d="M1180 330V464H1520V330" fill="none" style="stroke:var(--text);stroke-width:4" />
<text data-at="v3" x="1350" y="524" text-anchor="middle" font-weight="500" hl="v3b=yellow">$0</text>
<text class="ax" x="1350" y="582" text-anchor="middle">Common, whatever is left</text>
--- @four
# So Year 4 starts __@ti2 $20,000 behind__
stack max=60000 The first $60,000 of Year 4 goes to preferred
- @w1 dark 20000 __@w1b $20,000__ ;; Arrears from Year 3
- @w2 gray 40000 __@w2b $40,000__ ;; Year 4's own dividend
text @w3 Only the dollars after that __@w3b* reach common__
```

What if the board declares [ti1] [v0] only $100,000? Pour it in the same way. [v1] The arrears still take [v1b] $80,000. [v2] That leaves [v2b] $20,000 for this year's preferred dividend, and it needed $40,000. [v3] So common gets [v3b] nothing. [four] And the $20,000 that's missing doesn't go away. It's the new arrears, so Year 4 [ti2] starts behind. [w1] First, Kodiak has to make up [w1b] that $20,000. [w2] Then it has to pay [w2b] Year 4's own $40,000. [w3] After the first $60,000, the rest can [w3b] go to common.

## Does Kodiak owe the arrears? (owed)

```screen
# Arrears are __@ti1 not a liability__
[left 38]
image notes 1:1 w=460
[right]
list plain
- @o0 At the end of Year 2, // Kodiak Corp. is __@o0b $80,000 behind__
- @o1 The board has __@o1b=yellow not declared it__
- @o2 So nobody can __@o2b demand the money__
- @o3 But arrears go __@o3b* in the notes__, // so that readers know
--- @look
# At the end of Year 2, __@ti2 look in two places__
[left 46]
table Balance sheet |
- @e1 Dividends payable | ((@e1b=black $0))
[right]
doc Notes to the financial statements ;; Kodiak Corp.
- @e2 Preferred dividends in arrears | __@e2b $80,000__
- @e3 For each preferred share | __@e3b $8.00__
--- @bv
# What is left for __@ti3 the common stock__?
table Kodiak Corp., end of Year 2 |
- @g1 Total equity | ((@g1b=black $2,680,000))
- @g2 The preferred stock, at par ;; Or at its call price, if it has one | ((@g2b=black (500,000)))
- @g3 Its arrears | ((@g3b=black (80,000)))
- (total) @g4 Belongs to common | ((@g4b=black $2,100,000))
- @g5 Book value per share, for 150,000 shares | ((@g5b $14.00))
```

So at the end of Year 2, [o0] does Kodiak owe that [o0b] $80,000? You'd think so, but arrears are [ti1] not a liability. [o1] The board [o1b] hasn't declared them, [o2] so the holders [o2b] can't demand the money yet. [o3] They do go [o3b] in the notes, because anybody who's thinking of buying the common stock would want to know. [look] So to find the whole story, [ti2] look in two places. [e1] The balance sheet has nothing about the two years, because dividends payable is [e1b] zero. [e2] The notes have the total, and that's [e2b] $80,000 of arrears. [e3] They also have the amount for one share, [e3b] $8. [bv] The arrears matter in one more place, and that's [ti3] book value per share. [g1] Start with [g1b] total equity, [g2] and take off the preferred stock. Here that's [g2b] par, but if the stock has a call price, use that. [g3] Then take off [g3b] its arrears, too. [g4] The [g4b] $2,100,000 that's left belongs to the common holders. [g5] Over 150,000 shares, that's [g5b] $14 each.

## What Berkshire's word was worth (word)

```screen
# In 2014, the stock became __@ti1 noncumulative__
logo bank-of-america | berkshire-hathaway
big @q1 2011: "6% __@q1b=line Cumulative__ Perpetual // Preferred Stock, Series T"
big @q2 2014: "dividends are __@q2b=line non-cumulative__ and will // be paid only when, as and __@q2c=line if declared__"
small Bank of America's Forms 8-K, August 25, 2011, and May 7, 2014
--- @if
# If the bank ever __@ti2 skipped a year__
logo bank-of-america | berkshire-hathaway
table One year is $300 million | Cumulative | Noncumulative
- @x1 The skipped dividend | __@x1b Made up later__ | @x2 __@x2b=yellow Lost__
- @x3 Common dividends | @x3 Wait until it is | @x4 Do not wait for it
small Our example, from Bank of America's Forms 8-K, 2011 and 2014
```

Now go back to Bank of America, and [ti1] that one word. [q1] In 2011, it was right there in the name of the stock, [q1b] "cumulative". [q2] In 2014, the two sides changed the terms. From then on, the dividends are [q2b] "non-cumulative", and the bank pays them only [q2c] if its board declares them. [if] Say that the bank ever [ti2] skipped a year. That's $300 million. [x1] With the old terms, it would have to [x1b] make that up, [x3] and common dividends would have to wait until it did. [x2] With the new terms, that year [x2b] would be lost, [x4] and common wouldn't have to wait for it.

## Stock that comes back for more (share)

```screen
# Some preferred stock __@ti1 participates__
[left 38]
image second-helping 1:1 w=500
[right]
table Kodiak Corp. declares __@s0 $240,000__ |
- @s1 Preferred gets its 8% | ((@s1b=black $40,000))
- @s2 Common gets 8% of its own par, // $1,500,000 | ((@s2b=black 120,000))
- (total) @s3 Still left | ((@s3b $80,000))
--- @split
# They share the $80,000 __@ti2 by total par__
stack max=2000000 Total par: $2,000,000
- @m1 dark 500000 __@m1b 25%__ ;; Preferred: $500,000
- @m2 gray 1500000 __@m2b 75%__ ;; Common: $1,500,000
stack max=80000 What is left: $80,000
- @m3 dark 20000 __@m3b $20,000__ ;; Preferred
- @m4 gray 60000 __@m4b $60,000__ ;; Common
--- @check
# Both of them end up with __@ti3 12% of par__
table | Preferred | Common
- @k1 8% of par | $40,000 | $120,000
- @k2 A share of the rest | 20,000 | 60,000
- (total) @k3 Total | ((@k3b=black $60,000)) | ((@k3c=black $180,000))
- @k4 Divided by its total par | __@k4b* 12%__ | __@k4c* 12%__
--- @plain
# Most preferred stock __@ti4 does not participate__
columns h=300 $ max=230000
- (legend) gray Preferred
- (legend) green Common
- @l1 Does not participate | ((@l1b=black 40000)) | ((@l1c 200000))
- @l2 Fully participates | ((@l2b=black 60000)) | 180000
- @l3 Participates up to 10% | ((@l3b=black 50000)) | 190000
```

Some preferred stock [ti1] participates. After its own dividend, it comes back for more. Say there are no arrears, and Kodiak declares [s0] $240,000. [s1] Preferred gets its 8% first, [s1b] $40,000. [s2] Then common gets the same 8%, on its own par of $1,500,000. That's [s2b] $120,000. [s3] There's still [s3b] $80,000 left, [split] and the two of them share it [ti2] by total par. [m1] Preferred has [m1b] 25% of the par, [m2] and common has [m2b] 75%. [m3] So preferred gets another [m3b] $20,000, [m4] and common gets [m4b] $60,000. [check] There's a quick way to check. [k1] Take the 8%, [k2] add the share of the rest, [k3] and you get [k3b] $60,000 and [k3c] $180,000. [k4] Divide each one by its total par, and [ti3] both come out at [k4b] [k4c] 12%. [plain] But most preferred stock [ti4] doesn't participate. [l1] Then it stops at [l1b] $40,000, and common gets [l1c] all of the other $200,000. [l2] With full participation, it was [l2b] $60,000, so look for that word. [l3] It can also participate up to a limit. If the limit is 10% of par, preferred stops at [l3b] $50,000.

## Stock that turns into common (convert)

```screen
# __@f0 1,000 preferred__ shares become __@ti1 4,000 common__
[left 38]
image preferred-to-common 1:1 w=500
[right]
table Sold for __@f2a $55 each__ |
- @f1 Par, at $50 | ((@f1b=black $50,000))
- @f2 APIC, at $5 | ((@f2b=black 5,000))
- (total) @f3 Carrying amount | ((@f3b $55,000))
--- @cj
# The $55,000 moves, and __@ti2 there is no gain or loss__
journal The holders convert
- @g1 Dr __@g1b Preferred stock__ | 50,000
- @g1c Dr __@g1d APIC, preferred__ | 5,000
- @g2 Cr __@g2b Common stock__, 4,000 × $10 | 40,000
- @g3 Cr __@g3b APIC, common__ | 15,000
--- @mkt
# What if __@ti3 the new shares__ are worth $72,000?
stack max=72000 4,000 common shares at $18
- @i1 (hatch) 72000 __@i1b=yellow $72,000__ ;; Market value: not used
stack max=72000 What Kodiak Corp. records
- @i2 green 55000 __@i2b $55,000__ ;; Carrying amount
text @i3 Equity becomes equity, so __@i3b* the total does not change__
```

Convertible preferred stock can turn into common. Say that holders turn in [f0] 1,000 preferred shares, and each one [ti1] becomes four common shares. [f1] Those 1,000 have [f1b] $50,000 of par, and because they sold for [f2a] $55 each, [f2] they also have [f2b] $5,000 of APIC. [f3] So they're carried at [f3b] $55,000. [cj] First, take the old stock off the books. [g1] Debit [g1b] preferred stock for $50,000, [g1c] and debit [g1d] its APIC for $5,000. [g2] Then put the new stock on. Credit [g2b] common stock for its par, which is 4,000 shares at $10. [g3] The rest, $15,000, goes to [g3b] APIC. So [ti2] there's no gain or loss. [mkt] But what if the common is trading at $18? [i1] Then [ti3] the new shares are worth [i1b] $72,000. Kodiak doesn't use that. [i2] It records [i2b] $55,000, what the old shares were carried at. [i3] Equity turned into equity, so [i3b] the total stays the same.

## Is it really equity? (redeem)

```screen
# Some preferred stock __@ti1 is not equity__
[left 38]
image buy-back-date 1:1 w=500
[right]
list plain
- @y1 It must be redeemed // __@y1b on a set date__
- @y2 So Kodiak Corp. __@y2b cannot avoid paying__
- @y3 That makes it __@y3b=yellow* a liability__
--- @inc
# Then __@ti2 the $40,000 a year__ is interest
buckets h=200
- @z4 ![unequal-shares] When the stock is equity
  - @z4 The $40,000 is __@z4b a dividend__
  - @z5 Income __@z5b does not change__
- @z1 ![bond] When it is a liability
  - @z1 The $40,000 is __@z1b=yellow* interest expense__
  - @z3 Income before tax is // __@z3b=yellow* $40,000 lower__
--- @who
# If there is no set date, ask __@ti3 who can decide__
table Who can start a buyback? | Where it goes
- @a1 Kodiak Corp. only (callable) | __@a1b Equity__
- @a2 __@a2a The holder, or an outside event__ | __@a2b Equity__, or __@a2c=yellow temporary equity__ // for an SEC registrant
- @a3 Nobody: the date is set | __@a3b=yellow A liability__
--- @temp
# Temporary equity sits __@ti4 between the two__
statement An SEC registrant ;; Part of the balance sheet |
- @d1 __@d1b Total liabilities__ | $900,000
- @d2 __@d2b* Redeemable preferred stock__ | 500,000
- @d3 __@d3b Total stockholders' equity__ | 2,600,000
- (double) @d4 Total | $4,000,000
text @d5 Its dividends __@d5b reduce retained earnings__, and not income
--- @flip
# When a buyback __@ti5 becomes certain__, it moves
flow
- @e1 Can the holder ask for cash? ;; Not certain yet | No > Equity
- @e2 Has the holder asked? ;; Now it is certain | No > Equity, or temporary equity
- @e3 (end) __@e3b=yellow A liability__
```

Last, some preferred stock [ti1] isn't equity at all. [y1] Say Kodiak must redeem it, or buy it back, [y1b] on a set date. [y2] Then it [y2b] can't avoid paying, [y3] and that's [y3b] a liability. [inc] So [ti2] the yearly payment changes its name, too. [z4] When the stock is equity, the $40,000 is [z4b] a dividend, [z5] and income [z5b] doesn't change. [z1] When it's a liability, the same $40,000 is [z1b] interest expense, [z3] so income before tax is [z3b] $40,000 lower. [who] If there's no set date, ask [ti3] who can decide. [a1] When only the company can, the stock is callable, and it [a1b] stays in equity. [a2] When [a2a] the holder can demand cash, or when some outside event can force it, [a2b] a company that doesn't file with the SEC keeps it in equity. One that does puts it in [a2c] temporary equity. [a3] And with a set date, it's [a3b] a liability. [temp] Temporary equity [ti4] has a place of its own on the balance sheet. [d1] It comes after [d1b] the liabilities, [d3] and before [d3b] stockholders' equity. [d2] So it's on [d2b] a line by itself, and neither of the two totals includes it. [d4] [d5] What you pay on it is still a dividend, so it [d5b] reduces retained earnings, and not income. [flip] And it doesn't have to stay there. [e1] While the holder can ask for cash, but hasn't, the buyback isn't certain. [e2] Once the holder does ask, [ti5] it's certain. The company has to pay, [e3] and so those shares become [e3b] a liability.

## Preferred stock on one screen (recap)

```screen
# Splitting a dividend, in short
recap
- @za :percent: The rate | A percentage __@ya* of par__
- @zb :history: Cumulative stock | __@yb* Arrears first__, then this year, then common
- @zc :file-text: Arrears | __@yc=yellow* Not a liability__, but in the notes
- @zd :chart-pie: Participating stock | Shares the rest __@yd* by total par__
- @ze :refresh-cw: Converted to common | __@ye* No gain or loss__
- @zf :calendar-days: Must be redeemed on a set date | __@yf=yellow* A liability__, with interest
```

Here's all of it on one screen. [za] The rate is a percentage [ya] of par. [zb] When it's cumulative, pay [yb] the arrears first, then this year, and then common. [zc] Arrears [yc] aren't a liability, but they do go in the notes. [zd] Fully participating stock shares the rest [yd] by total par. [ze] Turning it into common brings [ye] no gain or loss. [zf] And if it has to be redeemed on a set date, it's [yf] a liability.

## Where to go next (outro)

[links] When you split a dividend, look for the word "cumulative" first. [next] In the next video, a company buys back its own stock, and we'll see what that does to its books. [date] Tell a friend what you learned today.
