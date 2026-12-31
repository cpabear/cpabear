---
number: 5.4
title: Dividend, return of capital, // or gain
subtitle: Three layers for one check
bear: coins
---

## A check from the company (hook)

```screen
[left 44]
image refund-check 1:1 w=430
[right]
# How much of this is a dividend?
doc Grizzly Inc. ;; June 30, 2026
- Pay to | Morgan
- @amt Amount | $100,000
- (hl@memo) @memo Memo | Dividend
```

Morgan owns all of the stock of Grizzly Inc. On June 30, Grizzly sends her a check for [amt] $100,000. [memo] And on the memo line, it says "dividend." So she figures that she owes tax on all of it. [title] She doesn't. The tax law doesn't care what the memo line says. It cuts that check into as many as three pieces, and each one is taxed in its own way. In this video, we'll do the cutting. Then we'll look at the two things that make it hard: more than one check in a year, and a balance that's below zero.

## Three layers (layers)

```screen
# The check fills three layers, in order
svg h=545
<text x="0" y="40" font-weight="500">Morgan's check</text><text class="ax" x="0" y="84">$100,000</text>
<bar x="600" y="10" width="1080" class="gray" />
<g data-at="e"><text x="0" y="190" font-weight="500">1. Grizzly's E&amp;P</text><text class="ax" x="0" y="234">It has $60,000</text></g>
<bar x="600" y="160" width="642" class="green" data-at="d" />
<g data-at="d+0.4"><text x="1274" y="190" font-weight="500">$60,000</text><text class="ax" x="1274" y="234">Dividend</text></g>
<g data-at="b"><text x="0" y="340" font-weight="500">2. Her stock basis</text><text class="ax" x="0" y="384">She has $30,000</text></g>
<bar x="1254" y="310" width="318" class="gray" data-at="r" />
<g data-at="r+0.4"><text x="1222" y="340" text-anchor="end" font-weight="500">$30,000</text><text class="ax" x="1222" y="384" text-anchor="end">Return of capital</text></g>
<g data-at="l"><text x="0" y="490" font-weight="500">3. Whatever is left</text><text class="ax" x="0" y="534">There is no limit</text></g>
<bar x="1584" y="460" width="96" class="dark" data-at="g" />
<g data-at="g+0.4"><text x="1552" y="490" text-anchor="end" font-weight="500">$10,000</text><text class="ax" x="1552" y="534" text-anchor="end">Capital gain</text></g>
```

Think of the money as filling three layers, and you can't start one until the one before it is full. [e] The first is Grizzly's earnings and profits. You'll see it written as {E&P|E and P}. It's a rough measure of what the company can really afford to pay its owners, and we worked one out in the last video. Here, it's $60,000. [d] So the first $60,000 of the check is a dividend. [b] The second layer belongs to Morgan. It's her basis in the stock, and that's $30,000. [r] So the next $30,000 is just her own money coming back to her. It's called a return of capital. [l] And the third layer is whatever's left. [g] That's $10,000, and it's a capital gain.

## What she owes (tax)

```screen
# Only two of the pieces are taxed now
[left 70]
table The piece | Amount | Tax at 15%
- @t1 Dividend | $60,000 | @x1 $9,000
- @t2 Return of capital | 30,000 | @x2 0
- @t3 Capital gain | 10,000 | @x3 1,500
- (total) @t Total | $100,000 | $10,500
note @z Her stock basis is now $0 ;; So that $30,000 is taxed when she sells
[right]
image scorp-basis-waterfall 1:1 w=340
```

What does that do to her tax? Say that her rate is 15% for dividends, and for long-term gains, too. [t1] [x1] The dividend costs her $9,000. [t2] [x2] The return of capital costs nothing. [t3] [x3] And the gain costs $1,500. She's had the stock for years, so it's long-term. [t] That's $10,500. If the whole check had been a dividend, she'd owe $15,000. [z] But don't think of that $30,000 as free. It came out of her basis, and her basis is now zero. So when she sells the stock someday, her gain will be $30,000 bigger.

## Two balances (two)

```screen
# E&P is really two balances
[left 68]
stack max=60 Grizzly's E&P: $60,000
- @cur green 40 $40,000 ;; Current: from 2026
- @acc gray 20 $20,000 ;; Accumulated: from earlier years
table @tb With two checks in a year | Who gets it?
- @r1 Current E&P | Every check gets a share, ==@size by size==
- @r2 Accumulated E&P | The earliest check goes first, ==@date by date==
[right]
image milk-dividend 1:1 w=360
```

Now open up that first layer. There are really two balances in there. [cur] Current {E&P|E and P} is what Grizzly earned this year, and that's $40,000. [acc] Accumulated {E&P|E and P} is what's left from the years before, and that's $20,000. You use up current first, and then accumulated. With one check, that doesn't change a thing. You just add them up. But a lot of companies pay more than once a year, [tb] and then each balance goes by its own rule. [r1] Current {E&P|E and P} is shared. Every check in the year gets a piece of it, [size] in proportion to its size. [r2] Accumulated {E&P|E and P} isn't shared. [date] It goes by date, and the earliest check takes as much as it can.

## Two checks (checks)

```screen
# Two checks, and the same $60,000 of E&P
svg h=508
<path d="M0 399.5H1680" stroke="var(--text)" stroke-width="3" />
<column x="0" y="302" width="230" height="96" class="green" data-at="m1" />
<text data-at="m1+0.4" x="262" y="362">$16,000 current</text>
<column x="0" y="182" width="230" height="114" class="green" data-at="m2" />
<text data-at="m2+0.4" x="262" y="251">$20,000 accumulated</text>
<column x="0" y="158" width="230" height="18" class="gray" data-at="m3" />
<text data-at="m3+0.4" class="ax" x="262" y="180">$4,000 of basis</text>
<g data-at="mar"><text x="0" y="458" font-weight="500">March 31: $40,000</text></g><text data-at="pm" class="ax" x="0" y="504">40% of the year's total</text>
<column x="900" y="254" width="230" height="144" class="green" data-at="s1" />
<text data-at="s1+0.4" x="1162" y="338">$24,000 current</text>
<column x="900" y="92" width="230" height="156" class="gray" data-at="s2" />
<text data-at="s2+0.4" class="ax" x="1162" y="182">$26,000 of basis</text>
<column x="900" y="26" width="230" height="60" class="dark" data-at="s3" />
<text data-at="s3+0.4" class="ax" x="1162" y="68">$10,000 gain</text>
<g data-at="sep"><text x="900" y="458" font-weight="500">September 30: $60,000</text></g><text data-at="ps" class="ax" x="900" y="504">The other 60%</text>
--- @who
# It matters when the stock changes hands
[left 70]
table | March 31 | September 30
- @own Owner that day | Morgan | @al Alex
- @c Current E&P | $16,000 | $24,000
- @a Accumulated E&P | 20,000 | 0
- (total) @t Dividend | @tm $36,000 | @ta $24,000
[right]
image buy-back 1:1 w=340
```

So let's split Morgan's check in two. Grizzly pays [mar] $40,000 on March 31, [sep] and $60,000 on September 30. Start with current {E&P|E and P}, and go by size. [pm] The March check is 40% of the total, so it gets 40% of the $40,000. [m1] That's $16,000. [ps] September is the other 60%, [s1] so it gets $24,000. Then accumulated, by date. March is first, and it still has $24,000 with no {E&P|E and P} behind it. [m2] So it takes the whole $20,000. September gets none. Whatever isn't a dividend goes to basis, in date order. [m3] $4,000 in March, [s2] and $26,000 in September. [s3] And the last $10,000 is gain. Add it all up, and it's the same as before. So why bother? [who] Because the owner can change. [own] Say that Morgan gets the March check, and then on July 1 she sells all of her stock [al] to Alex. The September check is his. [c] They each have their share of current {E&P|E and P}, [a] but Morgan's check came first, so she has all of the accumulated. [t] [tm] Her dividend is $36,000, [ta] and his is $24,000.

## An old deficit (old)

```screen
# Two balances, and one is below zero
table Grizzly's E&P | Balance | Does it count?
- @old Accumulated, from earlier years | ($100,000) | @no! No, ignore it
- @cur Current, for 2026 | 40,000 | @yes! Yes
text @cur+2.6 Morgan gets one check, for $100,000
text @d! ==@d+0.6 $40,000 is a dividend==
small @rest! Then $30,000 of basis, and a $30,000 gain
```

Now let's change the balances. Say that Grizzly lost money for years. [old] It starts 2026 with a deficit of $100,000 in accumulated {E&P|E and P}. Then it has a good year, [cur] and it earns $40,000. It sends Morgan one check, for $100,000. How much of it is a dividend? [pause 1.5] Most people want to add those up. The company's still $60,000 in the hole, so there can't be any profit to pay out. But when this year is positive, [yes] you use this year, [no] and you ignore the old deficit. [d] So $40,000 is a dividend. [rest] After that it's basis, for $30,000, and the other $30,000 is gain.

## This year's loss (loss)

```screen
# This year's loss counts, but only up to the check
chart h=380 x=0..12 y=0..60000:20000 $ xt="0 January 1, 3 March 31, 12 December 31" right=150
- @st dot gray 0,50000 at=0.35,55000 ;; $50,000
- @line line gray 0,50000 12,10000
- @m dot green 3,40000 at=3.3,46500 ;; $40,000 on the day of the check
- @y dot gray 12,10000 at=8.9,7000 ;; $10,000, too late
eq $50,000 | @q - $10,000 | @q2 **= $40,000**
```

And now flip it. Grizzly comes into 2026 with [st] $50,000 of accumulated {E&P|E and P}, but this year it's losing money. The loss for the year is $40,000, [line] and it comes in evenly. So the balance slides from $50,000 in January to $10,000 in December. The check goes out on March 31. This time, you do put the two together. But when? [m] On the day of the check. By March 31, a quarter of the year is over, [q] so you count a quarter of the loss. That's $10,000. [q2] $50,000 less $10,000 is $40,000, and up to that much of the check is a dividend. [y] If you take off the whole year's loss, you get $10,000, and that's too low. Most of that loss hasn't happened yet. And if you know what Grizzly really lost by March 31, use that instead of a quarter.

## The whole thing (recap)

```screen
# Look at the two balances first
table Current E&P | Accumulated E&P | The most that can be a dividend
- @c1 Positive | Positive | @d1 Both, current first
- @c2 Positive | Deficit | @d2 Current only
- @c3 Deficit | Positive | @d3 The net, on the date of the check
- @c4 Deficit | Deficit | @d4 Nothing
text @then Next is ==@bas the owner's basis==, and then ==@gn a capital gain==
```

So before you cut up a check, look at the two balances. [c1] If they're both positive, [d1] you use both, and current goes first. [c2] If only this year is positive, [d2] you use this year, and forget about the old deficit. [c3] If this year is the one that's negative, [d3] you net them, as of the date of the check. [c4] And if they're both negative, [d4] nothing is a dividend. [then] Whatever's left goes to [bas] the owner's basis, until that's gone. And [gn] the rest is gain.

## One from the book (question)

Here's one from the practice set. This time it's Bear Co., and the owner is Dana. Look at the sign on each balance, and look at the date. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# By June 30, half of the loss has happened
[left 54]
table Bear's E&P | June 30
- @a1 Accumulated | $100,000
- @a2 Half of the loss | (40,000)
- (total) @a3 Available | $60,000
text @a4 The other $30,000 comes out of basis
[right]
answers
- @ok $60,000
- @x0 $0 ;; A loss this year is not enough
- @x2 $20,000 ;; Takes off the whole year's loss
- @x9 $90,000 ;; Leaves out this year's loss
```

Current is negative, and accumulated is positive. So you net them on the date of the check. [a1] Bear came into the year with $100,000. [a2] The loss for the year is $80,000, and by June 30, half of it has happened. That's $40,000. [a3] So there's $60,000 left. The check is for $90,000, [ok] and $60,000 of it is a dividend. [a4] The other $30,000 is a return of capital, and it takes Dana's basis from $50,000 down to $20,000. There's no gain. Now the wrong answers. [x0] Zero says that a loss this year rules out a dividend, and it doesn't, because there's plenty left from earlier years. [x2] $20,000 takes off the whole year's loss. [x9] And $90,000 ignores the loss, and calls the whole check a dividend.

## Where to go next (outro)

So when a check says "dividend" on the memo line, ask what's behind it. [links] The full chapter is free on cpabear.com, along with practice questions, and a simulation that sorts out a whole year of distributions. [next] In the next video, Grizzly hands Morgan a piece of land instead of a check. And we'll find some dividends that nobody ever declared. [date] See you there.
