---
number: 5.4
title: Dividend, return of capital, // or gain
subtitle: Three layers for one check
bear: coins
spoken: shine
---

## A check from the company (hook)

```screen
# How much of this check __@ti1 is a dividend__?
[left 38]
image check 1:1 w=450
[right]
table June 30, 2026 | The check
- @own From | Grizzly Inc.
- @to To | Morgan, who owns __@toa all of its stock__
- @amt Amount | ((@amt1 $100,000))
- @memo Memo | __@memo1 "Dividend"__
text @all So is __@all1=yellow all of it__ taxed?
--- @law
# The tax law cuts it into __@ti2 as many as three pieces__
stack max=100 One check
- @p1 dark 60 __@p1b Dividend__
- @p1+0.5 gray 30 __@p1b+0.6 Return of capital__
- @p1+1 green 10 __@p1b+1.2 Gain__
text @own2 Each one is taxed __@own3* in its own way__
```

Morgan [own] owns [toa] [to] all of the stock of Grizzly Inc. On June 30, Grizzly sends her a check for [amt] [amt1] $100,000. [memo] And on the memo line, [memo1] it says [ti1] "dividend." [all] So she figures that she owes tax on [all1] all of it. [law] She doesn't. The tax law doesn't care what the memo line says. It cuts that check into [p1] [ti2] as many as three pieces, [p1b] [own2] and each one is taxed [own3] in its own way. [title] In this video, we'll do [layers] the cutting. Then we'll look at the two things that make it hard: [two] more than one check in a year, and [old] a balance that's below zero.

## Three layers (layers)

```screen
# The money fills __@ti1 three layers, in order__
[left 36]
image jar-pour 1:1 w=430
[right]
list plain
- @w1 There are __@w1b three layers__
- @w2 Fill one before you __@w2b start the next__
--- @e
# The first layer is the company's __@ti2* E&P__
[left 36]
image jar-plain 1:1 w=430
[right]
list plain
- @e1 __@e1b Earnings and profits__, or E&P
- @e2 A rough measure of what it // can __@e2b afford to pay its owners__
- @e3 Grizzly Inc. has ((@e3b $60,000))
--- @d
# So __@ti3 the check__ comes apart like this
svg h=545
<text x="0" y="40" font-weight="500">Morgan's check</text><text class="ax" x="0" y="84">$100,000</text>
<bar x="560" y="10" width="1020" class="gray" />
<g><text x="0" y="190" font-weight="500">1. Grizzly Inc.'s E&amp;P</text><text class="ax" x="0" y="234">It has $60,000</text></g>
<bar x="560" y="160" width="604" class="green" data-at="d+0.4" />
<g data-at="d+0.7"><text x="1196" y="190" font-weight="500" hl="d2">$60,000</text><text class="ax" x="1196" y="234" hl="d3">Dividend</text></g>
<g data-at="b"><text x="0" y="340" font-weight="500">2. Her stock basis</text><text class="ax" x="0" y="384" hl="b2">She has $30,000</text></g>
<bar x="1176" y="310" width="296" class="gray" data-at="r" />
<g data-at="r+0.3"><text x="1144" y="340" text-anchor="end" font-weight="500" hl="r2">$30,000</text><text class="ax" x="1144" y="384" text-anchor="end" hl="r3">Return of capital</text></g>
<g data-at="l"><text x="0" y="490" font-weight="500">3. Whatever is left</text><text class="ax" x="0" y="534">There is no limit</text></g>
<bar x="1484" y="460" width="96" class="dark" data-at="g" />
<g data-at="g+0.3"><text x="1452" y="490" text-anchor="end" font-weight="500" hl="g2">$10,000</text><text class="ax" x="1452" y="534" text-anchor="end" hl="g3">Capital gain</text></g>
```

Think of the money as filling [ti1] [w1] [w1b] three layers, [w2] and you can't start one until [w2b] the one before it is full. [e] The first is [ti2] Grizzly's [e1] [e1b] earnings and profits. You'll see it written as {E&P|E and P}. [e2] It's a rough measure of what the company can really [e2b] afford to pay its owners, and we worked one out in the last video. [e3] Here, it's [e3b] $60,000. [d] So [d2] the first $60,000 of [ti3] the check is [d3] a dividend. [b] The second layer belongs to Morgan. It's her basis in the stock, and that's [b2] $30,000. [r] So [r2] the next $30,000 is just her own money coming back to her. It's called [r3] a return of capital. [l] And the third layer is whatever's left. [g] That's [g2] $10,000, and it's [g3] a capital gain.

## What she owes (tax)

```screen
# What does she __@ti1 owe on it__?
[left 32]
image calculator-tape 1:1 w=380
[right]
table The piece | Amount | Tax at 15%
- @t1 Dividend | $60,000 | @x1 ((@y1 $9,000))
- @t2 Return of capital | 30,000 | @x2 ((@y2 0))
- @t3 Capital gain | 10,000 | @x3 ((@y3 1,500))
text @lt She has had the stock for years, // so it is __@lt1 a long-term gain__
--- @if
# What if __@ti2 it were all a dividend__?
stack max=15 Her tax, in three pieces
- @c1 green 10.5 __@c1b $10,500__
stack @c2 max=15 Her tax, in one
- @c2 gray 15 __@c2b=yellow $15,000__
--- @z
# But that $30,000 __@ti3=yellow isn't free__
bridge h=390 $
- @z1 (start) Her basis // before | ((@z1b=black 30000))
- @z1+0.6 Return of // capital | ((@z2b=black -30000))
- @z3 (total) Her basis // now | ((@z3b 0))
text @z4 When she sells the stock, // her gain will be __@z5* $30,000 bigger__
```

What does that do to [ti1] her tax? Say that her rate is 15% for dividends, and for long-term gains, too. [t1] [x1] The dividend costs her [y1] $9,000. [t2] [x2] The return of capital costs [y2] nothing. [t3] [x3] And the gain costs [y3] $1,500. [lt] She's had the stock for years, so it's [lt1] long-term. [if] [c1] That's [c1b] $10,500. If [ti2] the whole check had been a dividend, [c2] she'd owe [c2b] $15,000. [z] But don't think of that $30,000 as [ti3] free. [z1] [z1b] It came out of [z2b] her basis, [z3] and her basis is now [z3b] zero. [z4] So when she sells the stock someday, her gain will be [z5] $30,000 bigger.

## Two balances (two)

```screen
# E&P is really __@ti1 two balances__
stack max=60 Grizzly Inc.'s E&P: $60,000
- @cur green 40 __@cur2 $40,000__ ;; __@cur1 Current__: what it // earned this year
- @acc gray 20 __@acc2 $20,000__ ;; __@acc1 Accumulated__: left from // the years before
--- @ord
# __@ti2 Current__ goes first
[left 38]
image refill-the-first-bucket 4:3 w=480
[right]
list numbers
- @o1 Current E&P ;; __@o1b Use this up first__
- @o2 Accumulated E&P ;; __@o2b And then this__
text @one With one check, __@one1 just add them up__
--- @tb
# With two checks, each has __@ti3 its own rule__
table In the same year | Who gets it?
- @r1 Current E&P | @r1a Every check, __@size* size by size__
- @r2 Accumulated E&P | @r2a The earliest check first, __@date* date by date__
```

Now open up that first layer. There are really [ti1] two balances in there. [cur] [cur1] Current {E&P|E and P} is what Grizzly earned this year, and that's [cur2] $40,000. [acc] [acc1] Accumulated {E&P|E and P} is what's left from the years before, and that's [acc2] $20,000. [ord] You use up [o1] [ti2] current [o1b] first, [o2] and then [o2b] accumulated. [one] With one check, that doesn't change a thing. You [one1] just add them up. But a lot of companies pay more than once a year, [tb] and then each balance goes by [ti3] its own rule. [r1] Current {E&P|E and P} is shared. [r1a] Every check in the year gets a piece of it, [size] in proportion to its size. [r2] Accumulated {E&P|E and P} isn't shared. [r2a] It goes [date] by date, and the earliest check takes as much as it can.

## Two checks (checks)

```screen
# Two checks: current E&P goes __@ti2 by size__
table __@ti1 In the same year__ | March 31 | September 30
- @mar The check | ((@mar1=black $40,000)) | @sep ((@sep1=black $60,000))
- @pm Part of the year's total | __@pm1 40%__ | @ps __@ps1 60%__
- @m1 Its share of the $40,000 | ((@m1b $16,000)) | @s1 ((@s1b $24,000))
--- @ad
# Accumulated E&P: __@ti3 go by date__
stack max=24 The March check still has __@ad1 $24,000__ with nothing behind it
- @m2 green 20 __@m2b $20,000__ ;; Accumulated E&P
- (hatch) 4 $4,000 ;; Left over
text @no __@no1 The September check__ gets none
--- @bas
# The rest goes to her basis, __@ti4 in date order__
svg h=508
<path d="M0 399.5H1580" stroke="var(--text)" stroke-width="3" />
<column x="0" y="302" width="230" height="96" class="green" />
<text class="ax" x="262" y="362">$16,000 current</text>
<column x="0" y="182" width="230" height="114" class="green" />
<text class="ax" x="262" y="251">$20,000 accumulated</text>
<column x="0" y="158" width="230" height="18" class="gray" data-at="m3" />
<text data-at="m3+0.2" x="262" y="180" hl="m3+0.5">$4,000 of basis</text>
<g><text x="0" y="458" font-weight="500">March 31</text><text class="ax" x="0" y="504">$40,000</text></g>
<column x="840" y="254" width="230" height="144" class="green" />
<text class="ax" x="1102" y="338">$24,000 current</text>
<column x="840" y="92" width="230" height="156" class="gray" data-at="s2" />
<text data-at="s2+0.2" x="1102" y="182" hl="s2+0.8">$26,000 of basis</text>
<column x="840" y="26" width="230" height="60" class="dark" data-at="s3" />
<text data-at="s3+0.2" x="1102" y="68" hl="s3+0.8">$10,000 gain</text>
<g><text x="840" y="458" font-weight="500">September 30</text><text class="ax" x="840" y="504">$60,000</text></g>
text @add Add it up: __@add1 the same as before__
--- @who
# It matters when __@ti5* the owner can change__
[left 34]
image buy-back 1:1 w=410
[right]
table | March 31 | September 30
- @own Owner that day | __@own1 Morgan__ | @al __@al1 Alex__
- @c Current E&P | $16,000 | $24,000
- @a Accumulated E&P | __@a1 20,000__ | 0
- (total) @t Dividend | @tm ((@tm1 $36,000)) | @ta ((@ta1 $24,000))
```

So let's split Morgan's check [ti1] in two. Grizzly pays [mar] [mar1] $40,000 on March 31, [sep] and [sep1] $60,000 on September 30. Start with current {E&P|E and P}, and go [ti2] by size. [pm] The March check is [pm1] 40% of the total, so it gets 40% of the $40,000. [m1] That's [m1b] $16,000. [ps] September is [ps1] the other 60%, [s1] so it gets [s1b] $24,000. [ad] Then accumulated, [ti3] by date. March is first, and it still has [ad1] $24,000 with no {E&P|E and P} behind it. [m2] So it takes [m2b] the whole $20,000. [no] [no1] September gets none. [bas] Whatever isn't a dividend goes to basis, [ti4] in date order. [m3] $4,000 in March, [s2] and $26,000 in September. [s3] And the last $10,000 is gain. [add] Add it all up, and it's [add1] the same as before. So why bother? [who] Because [ti5] the owner can change. [own] Say that [own1] Morgan gets the March check, and then on July 1 she sells all of her stock [al] to [al1] Alex. The September check is his. [c] They each have their share of current {E&P|E and P}, [a] but Morgan's check came first, so she has [a1] all of the accumulated. [t] [tm] Her dividend is [tm1] $36,000, [ta] and his is [ta1] $24,000.

## An old deficit (old)

```screen
# Now one balance is __@ti1=yellow below zero__
[left 36]
image share-drop 1:1 w=420
[right]
table Grizzly Inc.'s E&P | Balance
- @old Accumulated, from earlier years | ((@old1=black ($100,000)))
- @cur Current, for 2026 | ((@cur1 40,000))
text @ck One check, for __@ck1 $100,000__: // how much is a dividend?
--- @wr
# Most people __@ti2=yellow add those up__
[left 34]
image worried 1:1 w=400
[right]
eq @w1 ($100,000) | @w1+0.5 + $40,000 | @w2 **= ($60,000)**
text @w3 No profit, so __@w4=yellow nothing is a dividend__?
--- @us
# This year is positive, so __@ti3* use this year__
table E&P | Balance | Use it?
- @yes Current | $40,000 | @yes1 __@yes2 Yes__
- @no Accumulated | (100,000) | @no1 __@no2=yellow No__
--- @d
# So the check comes apart like this
stack max=100 Morgan's check: $100,000
- @d1 green 40 __@d2 $40,000__ ;; Dividend
- @rest gray 30 __@rest1 $30,000__ ;; Return of // her basis
- @rest2 dark 30 __@rest3 $30,000__ ;; Capital // gain
```

Now let's change the balances. Say that Grizzly lost money for years. [old] It starts 2026 with [ti1] a deficit of [old1] $100,000 in accumulated {E&P|E and P}. Then it has a good year, [cur] and it earns [cur1] $40,000. [ck] It sends Morgan one check, for [ck1] $100,000. How much of it is a dividend? [pause 1.5] [wr] Most people want to [ti2] [w1] add those up. [w2] The company's still $60,000 in the hole, [w3] so there can't be [w4] any profit to pay out. [us] But when this year is positive, [yes] you [ti3] use this year, [yes1] [yes2] [no] and you [no1] [no2] ignore the old deficit. [d] So [d1] [d2] $40,000 is a dividend. [rest] After that it's basis, for [rest1] $30,000, [rest2] and the other [rest3] $30,000 is gain.

## This year's loss (loss)

```screen
# In 2026, Grizzly Inc. __@ti1=yellow loses $40,000__
chart h=390 x=0..12 y=0..60000:20000 $ xt="0 January 1, 3 March 31, 12 December 31" right=150
- @st dot gray 0,50000 at=0.35,55000 ;; $50,000
- @line line gray 0,50000 12,10000
- @y0 dot gray 12,10000 at=10.2,3500 ;; $10,000
- @m dot green 3,40000 at=3.3,46500 ;; The day of the check
text @to Put the two together __@to1 on the day of the check__
--- @qq
# By March 31, __@ti2 a quarter of the year__ is over
[left 34]
image calendar 1:1 w=410
[right]
table On the day of the check | Amount
- @q0 Accumulated E&P | ((@q1=black $50,000))
- @q A quarter of the $40,000 loss | ((@qb=black (10,000)))
- (total) @q2 The most that can be a dividend | ((@q3* $40,000))
--- @y
# Don't take off __@ti3=yellow the whole year's loss__
table What you take off | Dividend, at most
- @y1 The whole loss | @y1a __@y2=yellow $10,000, too low__
- @y3 The loss by March 31 | @y3a __@y4 $40,000__
text @kn Use __@kn1* the real loss__, if you know it
```

And now flip it. Grizzly comes into 2026 with [st] $50,000 of accumulated {E&P|E and P}, but this year it's losing money. The loss for the year is [ti1] $40,000, [line] and it comes in evenly. So the balance slides from $50,000 in January to [y0] $10,000 in December. The check goes out on March 31. [to] This time, you do put the two together. But when? [m] [to1] On the day of the check. [qq] By March 31, [ti2] a quarter of the year is over, [q] so you count [qb] a quarter of the loss. That's $10,000. [q0] [q1] $50,000 less $10,000 is [q2] [q3] $40,000, and up to that much of the check is a dividend. [y] If you take off [ti3] [y1] the whole year's loss, [y1a] you get [y2] $10,000, and that's too low. [y3] Most of that loss hasn't happened yet. [y3a] [y4] [kn] And if you know what Grizzly [kn1] really lost by March 31, use that instead of a quarter.

## Two owners (owners)

```screen
# Two owners, and __@oa $60,000 of E&P__
table | Morgan | Alex
- @sk Their stock | __@sk1 75%__ | @sk2 __@sk3 25%__
- @k0 The checks, __@k00 $100,000__ in all | @k ((@k1=black $75,000)) | @k2 ((@k3=black $25,000))
- @e E&P, __@ti1 by their shares__ | ((@e1 45,000)) | @e2 ((@e3 15,000))
- (total) @f Not a dividend | @f1 ((@f2=black $30,000)) | @f3 ((@f4=black $10,000))
--- @bs
# But each one has __@ti2* a basis of their own__
stack max=30 Morgan's last $30,000: a basis of __@m1 $30,000__
- @m2 gray 30 __@m3 $30,000__ ;; Return of capital, and no gain
stack @a1 max=30 Alex's last $10,000: a basis of __@a2 $4,000__
- @a3 gray 4
- @a4 dark 6 __@a5 $6,000__ of gain
text @sa Same stock, same day, and __@sa1 a different tax__
```

One more. What if Grizzly has two owners? Go back to the [oa] $60,000 of {E&P|E and P}, [sk] and say that Morgan has [sk1] 75% of the stock, [sk2] and Alex has [sk3] 25%. [k0] Grizzly pays out [k00] $100,000. [k] So she gets [k1] $75,000, [k2] and he gets [k3] $25,000. [e] They split the {E&P|E and P} [ti1] by their shares, too. [e1] $45,000 of hers is a dividend, [e2] and [e3] $15,000 of his. [f] What's left is [f1] [f2] $30,000 for her, [f3] and [f4] $10,000 for him. [bs] But from here on, each one uses [ti2] a basis of their own. [m1] Morgan's is $30,000. [m2] So [m3] all of her $30,000 is a return of capital, and she has no gain. [a1] Alex's basis is only [a2] $4,000. [a3] He uses that up, [a4] and the other [a5] $6,000 is a gain. [sa] So two people can own the same stock, get paid on the same day, [sa1] and owe tax in different ways.

## The whole thing (recap)

```screen
# Look at __@ti1 the two balances__ first
recap
- @c1 :circle-plus: Both are positive | @d1 Use both, __@e1* current first__
- @c2 :calendar-check: Only this year is | @d2 __@e2* Use this year__, and ignore the old deficit
- @c3 :trending-down: This year is negative | @d3 Net them, __@e3* on the date of the check__
- @c4 :circle-minus: Both are negative | @d4 __@e4* No dividend__
- @then :file-badge: Then | @bas __@bas1* The owner's basis__, until it is gone
- @gn :banknote: The rest | @gn1 __@gn2* Gain__
```

So before you cut up a check, look at [ti1] the two balances. [c1] If they're both positive, [d1] you use both, and [e1] current goes first. [c2] If only this year is positive, [d2] you [e2] use this year, and forget about the old deficit. [c3] If this year is the one that's negative, [d3] you net them, as of [e3] the date of the check. [c4] And if they're both negative, [d4] [e4] nothing is a dividend. [then] Whatever's left goes to [bas] [bas1] the owner's basis, until that's gone. [gn] And the rest [gn1] [gn2] is gain.

## Where to go next (outro)

[links] So when a check says "dividend" on the memo line, ask what's behind it. [next] In the next video, Grizzly hands Morgan a piece of land instead of a check. And we'll find some dividends that nobody ever declared.
