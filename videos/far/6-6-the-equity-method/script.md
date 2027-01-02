---
number: 6.6
title: The equity method
subtitle: One account, and everything that moves it
bear: piggy
voice: Brendon
spoken: shine
links: Investments: the chapter, practice questions, and simulations
---

## A stake with a say (hook)

```screen
# A stake __@ti1 big enough to have a say__
[left 38]
image stake 1:1 w=480
[right]
list plain
- @h1 Usually, __@h1b* 20% to 50%__ of the voting stock
- @h2 Under __@h2b* the equity method__, its share of // the other company's profit is its income
- @h3 Even if it __@h3b never gets the cash__
--- @coke
# Coca-Cola owns part of __@ti2 its bottlers__
logo coca-cola
[left 36]
image soda-crate 1:1 w=460
[right]
table At the end of 2025 | It owns
- @c1 Coca-Cola FEMSA | __@c1b 28%__
- @c2 Coca-Cola HBC | __@c2b 22%__
- @c3 Coca-Cola Europacific Partners | __@c3b 18%__
small From The Coca-Cola Company's Form 10-K for 2025
--- @inc
# Its income is __@ti3 a share of their profit__
logo coca-cola
stack max=2031 Its share of their profits, in income
- @i1 green 2031 __@i1c* $2.0 billion__
stack max=2031 Dividends that they paid it
- @i2 gray 993 __@i2c $1.0 billion__ ;; @i4! __@i4b=yellow Not the income__
text @i3 "... our Company's __@i3b=line proportionate share__ of // the net income or loss of these companies."
small All of its equity method companies, rounded, from its Form 10-K for 2025
```

Sometimes a company owns a piece of another one that's [ti1] big enough to have a say, but too small to control it. [h1] That's usually [h1b] 20% to 50% of the voting stock. [h2] Then it uses [h2b] the equity method. Its share of the other company's profit is its own income, [h3] even if it [h3b] never gets the cash. [coke] Coca-Cola does this with [ti2] some of the companies that bottle its drinks. [c1] It owns [c1b] 28% of one, [c2] [c2b] 22% of another, [c3] and [c3b] 18% of a third. [inc] In 2025, [i1] its share of the profits, from every company like this, was [i1c] $2 billion. [i2] They paid it only [i2c] $1 billion of dividends. [i3] In its own words, Coca-Cola's net income includes [ti3] its [i3b] proportionate share of theirs. That means a share that matches how much it owns. [i4] The dividends [i4b] aren't the income. [title] In this video, we'll see [say] when a company has a say, and [core] run one account for a year. Then we'll look at [excess] a price above book value, [loss] losses, and [adj] three things that change your share. We'll finish with [change] buying and selling shares, and [versus] fair value.

## When does a company have a say? (say)

```screen
# Panda Industries buys __@ti1 30% of Sloth Security__
buckets h=250
- @p1 ![bamboo-chairs] Panda Industries
  - @p2 It makes bamboo furniture
  - @p3 It pays __@p3b* $600,000 for 30%__
- @p4 ![guard-alarm] Sloth Security
  - @p5 It watches buildings at night, // and puts in alarms
--- @scl
# What matters is __@ti2 significant influence__
timeline 0..100 pad=60
- @s1 span gray 0..20 Fair value
- @s2 span green 20..50 Equity method
- @s3 span gray 50..100 Consolidate
- @s1 0 0%
- @s2 20 20%
- @s3 50 50%
- @s3 100 100%
text @s4 From 20%, a company is __@s4b* presumed__ to have it
--- @sig
# How can you __@ti3 tell__?
[left 46]
image panda-board 3:2 w=660
[right]
list plain
- @g1 A seat on __@g1b* the board__
- @g2 A voice in __@g2b its policies__
- @g3 __@g3b Large deals__ between the two
- @g4 __@g4b Managers__ who work for both
- @g5 __@g5b Technology__ that it depends on
--- @pre
# So 20% is __@ti4 only a starting point__
table A stake | Has a say? | Method
- @x1 18%, with a seat on the board | Yes | __@x1b* Equity method__
- @x2 25%, but the company fights it off | No | __@x2b* Fair value__
```

Panda Industries [p1] [p2] makes bamboo furniture. [p4] Sloth Security [p5] watches buildings at night, and puts in alarms. [p3] Panda [ti1] pays [p3b] $600,000 for 30% of Sloth's stock. [scl] What matters now is whether Panda has [ti2] significant influence. [s1] Below 20%, a stock is usually at fair value. [s2] From 20% to 50%, it's usually the equity method. [s3] Above that, a company usually has control, and it puts the two sets of books together. [s4] At 20%, you're [s4b] presumed to have influence. But that can be proved wrong, so [ti3] [sig] look for the signs. [g1] Is there a seat on [g1b] the board, [g2] or a voice in [g2b] its policies? [g3] Do the two make [g3b] large deals with each other, [g4] or share [g4b] managers? [g5] Does it depend on Panda's [g5b] technology? [pre] So 20% is [ti4] only a starting point. [x1] With 18% and a seat on the board, it can still be [x1b] the equity method. [x2] And with 25% of a company that manages to fight you off, it's [x2b] fair value.

## One account, for a year (core)

```screen
# It works like __@ti1 a savings account__
[left 38]
image piggybank 1:1 w=480
[right]
list plain
- @b1 It earns interest: __@b1b* your income__, // and the balance goes up
- @b2 You take out cash: __@b2b* not income__, // and the balance goes down
--- @e0
# The account starts __@ti5 at the price__
journal January 1, Year 1
- @j1 Dr __@j1b* Investment in Sloth Security__ | 600,000
- @j2 Cr __@j2b Cash__ | 600,000
--- @e1
# Sloth Security __@ti2 earns $200,000__
journal December 31, Year 1
- @j3 Dr __@j3b Investment in Sloth Security__ | 60,000
- @j4 Cr __@j4b* Equity in earnings of investee__ | 60,000
list plain
- @j6! Its share is 30% of $200,000, or __@j6b $60,000__
- @j5 The investee is __@j5b the company that it owns part of__
--- @e2
# Then it pays __@ti3 $50,000 of dividends__
journal December 31, Year 1
- @d1 Dr __@d1b Cash__ | 15,000
- @d2 Cr __@d2b* Investment in Sloth Security__ | 15,000
text @d3 The dividend is __@d3b=yellow* not income__
--- @tac
# One balance __@ti4 holds the whole story__
tacct Investment in Sloth Security
- @t1 left Cost | 600,000
- @t2 left Share of profit | 60,000
- @t3 right Dividends | 15,000
- @t4 left (total) Year-end | @t4b! ((@t4b+0.3 645,000))
--- @mis
# Do not count __@ti6 the same profit twice__
table Net income, Year 1 | Right | Wrong
- @m1 Share of Sloth Security's profit | $60,000 | $60,000
- @m2 Dividends | - | __@m2b=yellow* 15,000__
- @m3 (total) Income from the investment | ((@m3b $60,000)) | $75,000
```

Think of this as [ti1] a savings account. [b1] When it earns interest, that's [b1b] your income, and the balance goes up. [b2] When you take cash out, that's [b2b] not income. It was yours already, so the balance just goes down. [e0] Panda starts the account [ti5] at the price that it paid. [j1] Debit [j1b] the investment for $600,000, [j2] and credit [j2b] cash. [e1] In Year 1, Sloth [ti2] earns $200,000, [j6] and Panda's 30% of that is [j6b] $60,000. [j3] Debit [j3b] the investment, [j4] and credit [j4b] equity in earnings of investee. [j5] The investee is just [j5b] the company that you own part of. So that's the interest. [e2] Then Sloth pays [ti3] $50,000 of dividends, and Panda gets $15,000. [d1] Debit [d1b] cash, [d2] and credit [d2b] the investment. [d3] It's [d3b] not income, because it's Panda's own profit being paid out. [tac] So here's [ti4] the account. [t1] $600,000, [t2] plus $60,000, [t3] less $15,000, [t4] is [t4b] $645,000, and that's the number on the balance sheet. [mis] On the exam, here's [ti6] the trap to watch for. [m1] Net income has $60,000, Panda's share of the profit. [m2] If you add [m2b] the dividends, too, you get $75,000, and you've counted the same profit twice. [m3] The answer is just [m3b] $60,000.

## What did the extra money buy? (excess)

```screen
# Panda Industries paid __@ti1 more than book value__
stack max=600000 $600,000 for 30% of Sloth Security
- @x1 gray 450000 __@x2 $450,000__ ;; 30% of its book value, __@x1b $1,500,000__
- @x3 green 150000 __@x3b* $150,000__ ;; Extra
--- @lay
# So what is __@ti5 inside the price__?
[left 32]
image layer-cake 1:1 w=400
[right]
table Panda Industries' price | ((@y0=black $600,000))
- @y1 Book value | __@y1b $450,000__
- @y2 Building, 30% of $200,000 | __@y2b* 60,000__
- @y3 Goodwill, the rest | __@y3b* 90,000__
text @y4 It all stays in __@y4b=line one account__
--- @wea
# Which parts __@ti2 wear out__?
cards h=230
- @w1 ![office] Building ;; Over its // __@w1b* remaining life__
- @w2 ![packages] Inventory ;; When it __@w2b* is sold__
- @w3 ![farmland] Land ;; __@w3b=yellow* Never__
- @w4 ![handshake] Goodwill ;; __@w4b=yellow* Never__
--- @ent
# The building has __@ti3 10 years left__
journal December 31, Year 1
- @k1 Dr __@k1b* Equity in earnings of investee__ | 6,000
- @k2 Cr __@k2b* Investment in Sloth Security__ | 6,000
text @k3 This is not on Sloth Security's books, // because __@k3b only Panda Industries paid it__
--- @sta
# So __@ti4 both numbers__ are lower
[left 32]
image office 1:1 w=400
[right]
table Year 1 | Income | Investment
- @l1 So far | $60,000 | $645,000
- @l2 Extra depreciation | (6,000) | (6,000)
- @l3 (total) After it | ((@l3b $54,000)) | ((@l3c $639,000))
text @l4 Forget it, and both are __@l4b=yellow* $6,000 too high__
```

Now look at that price again. Sloth's books say that [x1] it's worth [x1b] $1,500,000, and Panda's 30% of that is only [x2] $450,000. [x3] But it paid $600,000, and that's [ti1] [x3b] $150,000 extra. Why would it do that? [lay] Look at what's [ti5] inside the price, [y0] all $600,000 of it. [y1] There's [y1b] the book value. [y2] Then, Sloth's building is worth $200,000 more than its books say, and 30% of that is [y2b] $60,000. [y3] The other [y3b] $90,000 is goodwill. [y4] Panda doesn't record these by themselves. They all stay in [y4b] the one account. [wea] But some parts [ti2] wear out. [w1] A building does, over [w1b] its remaining life. [w2] Inventory goes to expense when it [w2b] is sold. [w3] Land [w3b] never wears out, [w4] and neither does [w4b] goodwill. [ent] The building has [ti3] 10 years left, so $60,000 is $6,000 a year. [k1] Debit [k1b] equity in earnings, because Panda's income is lower. [k2] Credit [k2b] the investment. [k3] Sloth doesn't record this, because [k3b] only Panda paid that extra price. [sta] So [ti4] both numbers go down. [l1] [l2] Take off the $6,000, [l3] and Panda's income is [l3b] $54,000, and the investment is [l3c] $639,000. [l4] If Panda forgets this entry, both numbers are [l4b] $6,000 too high.

## When the other company loses money (loss)

```screen
# The account __@ti1 stops at zero__
[left 38]
image empty-jar 1:1 w=500
[right]
list plain
- @z1 Losses __@z1b bring it down__
- @z2 At zero, Panda Industries __@z2b* stops__
- @z3 Unless it has __@z3b=yellow* promised to help__, // such as by guaranteeing the debts
--- @sus
# Later profits __@ti2 fill the hole first__
[left 32]
image jar-pour 1:1 w=400
[right]
table Say that $40,000 is left | Year 2 | Year 3
- @y1 Its 30% share | ($70,000) | @y4! $60,000
- @y2 It records | ((@y2b=black ($40,000))) | @y5! ((@y5+0.3 $30,000))
- @y3 Loss still not recorded | ((@y3b=black $30,000)) | @y6! $0
```

What if Sloth loses money? [z1] Panda takes its share of the loss, and that [z1b] brings the account down. [z2] But it can only lose what's in the account, so at zero, [ti1] it [z2b] stops. [z3] The exception is if Panda has [z3b] promised to help, say, by guaranteeing Sloth's debts. Then the losses go on. [sus] Say that only $40,000 is left in the account. [y1] In Year 2, Panda's share of the loss is $70,000. [y2] It records [y2b] $40,000, [y3] and keeps a note of the other [y3b] $30,000. [y4] In Year 3, Sloth recovers, and Panda's share of the profit is $60,000. That has to [ti2] fill the hole first, [y6] so the $30,000 is gone, [y5] and Panda records only $30,000 of income.

## Three things that change your share (adj)

```screen
# Preferred stockholders __@ti1 come first__
[left 32]
image unequal-shares 1:1 w=400
[right]
table If it has cumulative preferred stock | Year 1
- @f1 Sloth Security's net income | $200,000
- @f2 Less: __@f2b* preferred dividends__ | (20,000)
- @f3 (total) For common stockholders | ((@f3b=black 180,000))
- @f4 Panda Industries' 30% | ((@f4b $54,000))
--- @cum
# Were those dividends __@ti5 declared__?
table The preferred stock is | Declared | Not declared
- @r1 Cumulative | Take them off | __@r1b* Take them off, too__
- @r2 Not cumulative | Take them off | __@r2b=yellow* Ignore them__
--- @oci
# A share of OCI __@ti2 stays in OCI__
text Sloth Security has __@o0 $10,000__ of other comprehensive income (OCI)
journal @o3 30% of it
- @o1 Dr __@o1b Investment in Sloth Security__ | 3,000
- @o2 Cr __@o2b* Share of investee's OCI__ | 3,000
--- @ie
# Panda Industries __@ti3 sells it fences__
[left 38]
image last-fences 1:1 w=500
[right]
table Bamboo fences | Profit
- @m1 Cost $60,000, sold for $100,000 | $40,000
- @m2 A quarter is __@m2b* still there__ | 10,000
- @m3 (total) Panda Industries' 30% | ((@m3b $3,000))
--- @iej
# That profit __@ti4 has to wait__
journal December 31, Year 1
- @n1 Dr __@n1b* Equity in earnings of investee__ | 3,000
- @n2 Cr __@n2b* Investment in Sloth Security__ | 3,000
text @n3 It comes back when Sloth Security __@n3b* sells the rest__
```

Three things can change Panda's share. First, say that Sloth has [ti1] preferred stock, and it's cumulative. [f1] Start with $200,000 of net income. [f2] Take off [f2b] the preferred dividends, $20,000, because those stockholders come first. [f3] That leaves [f3b] $180,000, [f4] and 30% of it is [f4b] $54,000. [cum] But what if Sloth never [ti5] declared those dividends? [r1] If the stock is cumulative, you take them off [r1b] either way. [r2] If it isn't, and they weren't declared, [r2b] ignore them. [oci] Second, say that Sloth has [o0] $10,000 of other comprehensive income, or OCI. [o3] Panda's 30% of that is $3,000. [o1] It goes in [o1b] the investment, like any other profit, [o2] but the credit goes in [o2b] Panda's own OCI. [ti2] So it stays out of net income. [ie] Third, Panda [ti3] sells Sloth some bamboo fences, for its customers. [m1] The profit is $40,000. [m2] But at year-end, a quarter of them are [m2b] still there, so $10,000 of that profit came from a company that Panda partly owns. [m3] Its 30% is [m3b] $3,000, [iej] and that part [ti4] has to wait. [n1] Debit [n1b] equity in earnings, [n2] and credit [n2b] the investment. [n3] Next year, when Sloth [n3b] sells the rest, turn the entry around. And if Sloth sells to Panda, the rule is the same.

## Buying more, or selling some (change)

```screen
# From 15% to 25%: __@ti1 now it has a say__
[left 38]
image buy-back 1:1 w=480
[right]
stack max=500000 Another company's stock
- @a1 gray 300000 __@a1b $300,000__ ;; 15%, at fair value
- @a2 green 200000 __@a2b* $200,000__ ;; 10% more, in cash
--- @grw
# The equity method __@ti5 starts that day__
journal The day it buys the other 10%
- @q1 Dr __@q1b* Investment (equity method)__ | 500,000
- @q2 Cr __@q2b Investment in equity securities__ | 300,000
- @q3 Cr __@q3b Cash__ | 200,000
text @q4 Earlier years __@q4b=yellow* are not changed__
--- @sel
# To sell, __@ti2 bring the account up to date__
[left 32]
image calendar 1:1 w=400
[right]
table It __@u0 sells a third__ for __@u0b $240,000__ | Investment
- @u1 January 1 | $645,000
- @u2 30% of __@u2b* six months' profit__, $100,000 | 30,000
- @u3 (total) June 30 | 675,000
- @u4 A third of it | ((@u4b $225,000))
--- @sen
# The gain is __@ti3 $15,000__
journal June 30, Year 2
- @v1 Dr __@v1b Cash__ | 240,000
- @v2 Cr __@v2b* Investment in Sloth Security__ | 225,000
- @v3 Cr __@v3b* Gain on sale of investments__ | 15,000
--- @aft
# What about __@ti4 the shares it keeps__?
fork
- @e1 Does it still have a say? ;; Panda Industries keeps __@e1b 20%__ | @e3 No > Fair value, __@e3b from then on__
- @e2 (end) The equity method goes on
```

Stakes also change. Say that a company owns [a1] 15% of another, at a fair value of [a1b] $300,000. [a2] It pays [a2b] $200,000 for 10% more, and [ti1] now it has a say. [grw] The equity method starts [ti5] that day. [q1] Debit [q1b] the investment for $500,000. [q2] Credit [q2b] the old shares for $300,000, their fair value, [q3] and credit [q3b] cash for the $200,000. [q4] Earlier years [q4b] aren't changed. In those years, the company didn't have a say yet. [sel] Now go back to Panda, and leave the building out of it. [u1] It starts Year 2 with $645,000. On June 30, [u0] it sells a third of its shares for [u0b] $240,000. [u2] First, it [ti2] brings the account up to date. Sloth earned $100,000 in [u2b] those six months, and paid no dividends, so add $30,000. [u3] That's $675,000, [u4] and a third of it is [u4b] $225,000. [sen] Now the entry is easy. [v1] Debit [v1b] cash for $240,000. [v2] Take [v2b] $225,000 off the account. [v3] The difference is the [ti3] gain, [v3b] $15,000, and it goes in net income. [aft] What about [ti4] the shares it keeps? [e1] Panda still has [e1b] 20%, and it still has a say, [e2] so the equity method goes on. [e3] Without a say, the account would stop where it is, and those shares would go to fair value [e3b] from then on.

## What about the stock's price? (versus)

```screen
# Where is __@ti3 the stock's price__?
[left 38]
image ticker 1:1 w=460
[right]
list plain
- @b1 At fair value, it __@b1b* sets the balance__
- @b2 Under the equity method, it is __@b2b* not there__
- @b3 With a say, it can still __@b3b choose fair value__, // but only at the start
--- @cmp
# The same stake, __@ti1 with no say__
table If the stake is worth $670,000 | Fair value | Equity method
- @a1 Share of the profit | - | @a6! $54,000
- @a2 Dividends | $15,000 | -
- @a3 Change in the price | 70,000 | -
- @a4 (total) In net income | ((@a4b=black $85,000)) | @a7! ((@a7+0.3 $54,000))
- @a5 Balance sheet | $670,000 | __@a5b $639,000__
--- @brk
# Berkshire Hathaway __@ti2 wrote down two stakes__
logo berkshire-hathaway
table Equity method investments | Written down in 2025
- @k1 Kraft Heinz | ((@k1b=black $5.0 billion))
- @k2 Occidental Petroleum | ((@k2b=black $5.7 billion))
text @k3 The drops were __@k3b* other than temporary__
text @k4 Test the whole investment, __@k4b=yellow* not the goodwill__
small Rounded, before tax, from Berkshire Hathaway's Form 10-K for 2025
```

So where's [ti3] the stock's price in all this? [b1] At fair value, the price [b1b] sets the balance. [b2] Under the equity method, it's [b2b] not there at all. [b3] A company that has a say can still [b3b] choose fair value, but it has to do that at the start, and it can't change its mind later. [cmp] Say that Panda's stake is worth $670,000 at the end of Year 1. [a1] [a2] With [ti1] no say, it would report the $15,000 of dividends, [a3] and the $70,000 that the price went up. [a4] That's [a4b] $85,000 of income. [a6] With the equity method, it's only the share of the profit, [a7] $54,000. [a5] And the balance sheet has $670,000 with one, and [a5b] $639,000 with the other. [brk] But there's one time when the price does matter. In 2025, Berkshire Hathaway [ti2] wrote down two of these stakes, [k1] Kraft Heinz by about [k1b] $5 billion, [k2] and Occidental by about [k2b] $5.7 billion. [k3] That's because the drops in value were [k3b] other than temporary. [k4] You test the whole investment for that, and [k4b] never the goodwill by itself.

## The whole thing on one screen (recap)

```screen
# One account, and what moves it
recap
- @r1 :users: When to use it | @r1b __@y1* Significant influence__, often 20% to 50%
- @r2 :trending-up: Its profit | @r2b Your share is __@y2* income__
- @r3 :coins: Its dividends | @r3b They __@y3=yellow* reduce the account__
- @r4 :building: The extra price | @r4b __@y4* Buildings and inventory__ wear out
- @r5 :circle-stop: Its losses | @r5b Stop at __@y5* zero__
- @r6 :undo-2: Goods still there | @r6b Your share of the profit __@y6* waits__
```

Here's all of it on one screen. [r1] You use the equity method when you have [r1b] [y1] significant influence. [r2] Your share of the profit [r2b] is [y2] income. [r3] Dividends [r3b] just [y3] reduce the account. [r4] If you paid extra, [r4b] the part for [y4] buildings and inventory wears out, and land and goodwill don't. [r5] Losses [r5b] stop at [y5] zero. [r6] And when goods that one sold the other are still there, [r6b] your share of the profit [y6] waits.

## Where to go next (outro)

[links] So when a company reports income from somebody else's business, ask how much of it was really paid in cash. [next] In the next video, we'll buy a second block of stock, pay more than book value, and see what happens when the losses use up the whole investment.
