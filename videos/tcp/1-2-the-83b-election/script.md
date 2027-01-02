---
number: 1.2
title: Restricted stock // and the 83(b) bet
subtitle: Pay the tax now, or when the shares are yours
bear: hourglass
voice: Brendon
spoken: shine
---

## Shares she could lose (hook)

```screen
# The __@ti1* 83(b) election__: pay the tax now, or later?
[left 38]
image weigh-dates 1:1 w=450
[right]
big Stock that you __@lo=yellow could still lose__
list plain
- @la __@la1 Later__: you pay the tax when it is yours
- @no __@no1 Now__: you make the election
--- @da
# Kodiak Corp. gives Dana __@da1 the stock itself__
[left 38]
image rita 1:1 w=430
[right]
table Dana's 1,000 shares | July 1, 2026
- @n What one is worth | ((@n1 $10))
- @c When it is hers for good | __@c1 In 3 years__
- @l If she leaves sooner | __@l1=yellow She loses them all__
--- @op
# Normally, __@op1 the tax waits__
[left 38]
image thirty-day-election 1:1 w=440
[right]
big @op0 But she has __@op2 30 days__ to choose
text @op3 She can tell the IRS that she will __@op4 pay it now__
```

Some stock comes with a catch: [lo] you could still lose it. And then you have a choice. [la] You can pay the tax [la1] later, [no] or you can make an [ti1] 83(b) election, and pay it [no1] now. [da] Let's go back to Dana, who works for Kodiak Corp. No options this time. The company just gives her [da1] the stock. [n] That's 1,000 shares, worth [n1] $10 each. [c] But they aren't really hers for [c1] three years. [l] If she leaves before that, [l1] she has to give them all back. [op] So is she taxed today, on shares that she could still lose? Normally, no. [op1] The tax waits. [op0] But she has [op2] 30 days [op3] to tell the IRS that she'd like to [op4] pay it now. Why would anybody do that? [title] Because of what the stock might be worth in three years. In this video, we'll see [wait] what happens if she does nothing, [elect] what the election changes, and [tax] what it's worth. Then we'll see [lose] how the bet can go wrong, and [paid] what she can deduct if it does. And we'll end with [free] a man who should have made the election, and [rsu] [plan] two awards that never get it.

## If she does nothing (wait)

```screen
# __@rs Restricted stock__ is taxed __@ti1* when it vests__
chart h=500 x=0..50 y=0..80:20 $ xt="0 July 2026, 36 July 2029, 50 September 2030" right=330
- @w area green 0,0 0,10 36,50 50,50 50,0
- @line line dark 0,10 36,50 50,80 dur=4
- @a10! (hl@a10b) dot dark 0,10 at=1.2,27 ;; $10
- @a50! (hl@a50b) dot dark 36,50 at=29,62 ;; $50
- @a80! (hl@a80b) dot dark 50,80 at=44.3,78 ;; $80
- @vs! ring date 36
- @w! (hl@w1) note 51.2,22 ;; $50 of wages
text @wk On 1,000 shares: __@wk1 $50,000 of wages__
--- @bas
# The rest of it is __@ti2 a capital gain__
stack max=80 One share, sold at $80
- @s50 green 50 __@s50b $50__ ;; Wages, and now her basis
- @g gray 30 __@gb $30__ ;; Capital gain
list plain
- @clock Her time starts when the shares vest, in __@clock1 July 2029__
- @clock2 She sells __@clock3 14 months__ later, so it is __@clock4 long-term__
text @hi The wages are taxed __@hi1=yellow at her highest rate__
```

Stock like this is called [rs] restricted stock. We'll start with doing nothing, and we'll look at just one share. [line] [a10] It's worth [a10b] $10 when she gets it. [a50] Three years later, it's at [a50b] $50. [a80] And when she sells it, 14 months after that, it's at [a80b] $80. Now, at [vs] three years, the shares [ti1] vest. That means they're hers, whatever she does next. [w] And that's when she's taxed. She has [w1] $50 a share of ordinary income. [wk] On 1,000 shares, that's [wk1] $50,000 of wages, just as if Kodiak had paid her in cash. [bas] [s50] Now that she's been taxed on [s50b] $50, that's her basis. [g] So when she sells at $80, the last [gb] $30 is [ti2] a capital gain. [clock] Her holding period starts when the shares [clock1] vest, [clock2] so with [clock3] 14 months, the gain is [clock4] long-term. [hi] But look at all that green. Those are wages, taxed at [hi1] her highest rate. That's the part she'd like to shrink.

## The election (elect)

```screen
# The election says: __@ti1* tax me today__
chart h=500 x=0..50 y=0..80:20 $ xt="0 July 2026, 36 July 2029, 50 September 2030" right=330
- @w area green 0,0 0,10 50,10 50,0
- @g area gray 0,10 36,50 50,80 50,10
- line dark 0,10 36,50 50,80
- @w! (hl@w1) note 51.2,3 ;; $10 of wages
- @v! ring date 36
- @v2! (hl@v3) note 29,64 ;; No tax
- @g! (hl@g1) note 51.2,45 ;; $70 of gain
text @wk On 1,000 shares: __@wk1 $10,000 of wages__, now
--- @clock
# Her time starts __@clock1 now__, and not when they vest
timeline 0..50 pad=80 w=420
- 0 July 1, 2026 ;; She gets the shares
- 36 July 1, 2029 ;; They vest
- 50 September 2030 ;; She sells
- @own span green 0..50 __@own1 More than 4 years__: long-term
--- @file
# The deadline is __@ti3=yellow* 30 days__ after she gets the stock
[left 40]
image thirty-day-election 1:1 w=450
[right]
table The election |
- @f1 She gets the stock | __@f1b July 1, 2026__
- @f2 She has to file by | __@f2b* July 31, 2026__
text @f3 After that, __@f3b=yellow it is too late__
text @f4 And once it is made, __@f4b=yellow she can't take it back__ // unless the IRS agrees
```

Here's the other way. With an 83(b) election, she tells the IRS, [ti1] tax me today. [w] So she has [w1] $10 a share of wages now, on shares that she could still lose. [wk] On all of them, that's [wk1] $10,000. [v] And when they vest? [v2] [v3] Nothing. She's already been taxed. [g] When she sells, everything above that $10 is a capital gain. That's [g1] $70 a share. [clock] The election changes her holding period, too. It starts [clock1] now, when she gets the stock. [own] So by the time that she sells, she's owned it for [own1] more than four years, and it's long-term. [file] But she can't wait and see how the stock does. She has only [ti3] 30 days after she gets it. [f1] Kodiak gave it to her on [f1b] July 1, [f2] so the election has to be filed by [f2b] July 31. [f3] After that, [f3b] it's too late. [f4] And once she's made it, [f4b] she can't take it back, unless the IRS agrees.

## What the bet is worth (tax)

```screen
# __@ti1 $40,000 of wages__ turn into capital gain
table What she makes | No election | 83(b) election
- @r1 Wages | __@a1 $50,000__ | @b0 __@b1* $10,000__
- @r2 Long-term gain | __@a2 30,000__ | @b2 __@b2b* 70,000__
- (total) @r3 In all | __@a3 $80,000__ | __@b3 $80,000__
--- @tx
# So the election saves her __@ti2* $3,600__
table The tax on it | No election | 83(b) election
- @t1 Wages, at __@t24 24%__ | @t1a __@c1 $12,000__ | @t1b __@d1 $2,400__
- @t2 Long-term gain, at __@t15 15%__ | @t2a __@c2 4,500__ | @t2b __@d2 10,500__
- (total) @t3 Tax | @t3a ((@c3=black $16,500)) | @t3b ((@d3 $12,900))
text @due She pays the first $2,400 __@due1=yellow before the shares are hers__
--- @kod
# Kodiak Corp. deducts __@ti3 what she reports__
[left 34]
image office 1:1 w=420
[right]
table What Kodiak Corp. deducts |
- @k1 No election: in 2029 | __@k1b $50,000__
- @k2 83(b) election: in 2026 | __@k2b* $10,000__
text @k3 Her election __@k3b=yellow costs the company $40,000__ of deductions
```

So what's that worth? [r1] If she waits, she has [a1] $50,000 of wages, [r2] and [a2] $30,000 of gain. [b0] With the election, it's only [b1] $10,000 of wages, [b2] and [b2b] $70,000 of gain. [r3] Either way, she makes [a3] [b3] $80,000. So the election doesn't make any of it disappear. It turns [ti1] $40,000 of wages into capital gain. [tx] Now put the tax on it. [t1] Say that her wages are taxed at [t24] 24%, [t2] and her long-term gains at [t15] 15%. [t1a] With no election, that's [c1] $12,000 [t2a] and [c2] $4,500. [t3] [t3a] She owes [c3] $16,500. [t1b] With the election, it's [d1] $2,400 on the wages, [t2b] and [d2] $10,500 on the gain. [t3b] That's [d3] $12,900, so she saves [ti2] $3,600. [due] But she pays the first $2,400 for 2026, [due1] on stock that isn't hers yet. [kod] And there's a company on the other side of this. Kodiak deducts [ti3] what Dana reports as wages, for the year that she reports it. [k1] With no election, that's [k1b] $50,000, in 2029. [k2] With the election, it's only [k2b] $10,000, in 2026. [k3] So the same choice that helps Dana [k3b] costs Kodiak $40,000 of deductions.

## How it goes wrong (lose)

```screen
# The election is __@ti1 a bet on two things__
cards h=270
- @one ![share-price] __@one1 The stock goes up__
- @two ![wait-for-next-year] __@two1 She stays for 3 years__
--- @sc
# The election taxes __@ti2=yellow* $10,000, whatever happens__
table Her wages, if | No election | 83(b) election
- @up The stock gets to $50 | @u1 __@u1b $50,000__ | @u2 __@u2b* $10,000__
- @down The stock falls to $4 | @d1 __@d1b* $4,000__ | @d2 __@d2b $10,000__
text @cl If she sells at $4, she has __@cl1 a capital loss__, too
--- @quit
# The worst case: __@q0=yellow* she leaves in 2028__
[left 34]
image left-but-still-has-keys 1:1 w=430
[right]
table | No election | 83(b) election
- @qs Shares that she keeps | __@qs1 None__ | None
- @q1 Wages that are taxed | __@q1b* $0__ | @q2 __@q2b* $10,000__
--- @no
# She can't deduct __@ti3=yellow* what she never got to keep__
[left 38]
image old-folder 1:1 w=430
[right]
big @no1 The $10,000 stays on her 2026 return
text @when The bet is safest when
list plain
- @w1 The stock is __@w1b cheap today__
- @w2 She is __@w2b pretty sure to stay__
```

That's why people call it [ti1] a bet. And she's betting on two things: [one] that [one1] the stock goes up, [two] and that [two1] she stays. [sc] [up] If the stock gets to $50, she wins. [u1] She'd have been taxed on [u1b] $50,000, [u2] and with the election, it was only [u2b] $10,000. [down] But say that the stock falls to $4 by the time it vests. [d1] If she'd waited, she'd have [d1b] $4,000 of wages. [d2] With the election, she was already taxed on [d2b] [ti2] $10,000. [cl] She'll have [cl1] a capital loss when she sells, but that won't undo the tax on her wages. [quit] And here's the worst one. [q0] She takes another job in 2028, [qs] and [qs1] the shares go back to Kodiak. [q1] If she'd waited, there'd be [q1b] no wages at all. [q2] With the election, she paid tax on [q2b] $10,000 of stock. [no] And now it's gone. Can she deduct it? No. [no1] That income stays on her return, and she gets [ti3] no deduction for stock that she never got to keep. [when] So when is the bet safest? [w1] When the stock is [w1b] cheap today, [w2] and she's [w2b] pretty sure that she'll stay.

## If she paid something (paid)

```screen
# What if she had __@ti1 paid $1 a share__?
stack max=10000 Worth on the first day: __@val* $10,000__
- @p green 1000 __@p1 $1,000__ ;; Paid
- @inc gray 9000 __@inc1 $9,000__ ;; Taxed as wages
text @sum Together, that is __@sum1* her basis__
--- @lv
# She leaves. Is her loss __@ti2=yellow $10,000__?
[left 36]
image left-but-still-has-keys 1:1 w=430
[right]
table __@nb Kodiak Corp. gives nothing back__ | Her loss
- @p2 The $1,000 that she __@p2b paid__ | @y __@y1* $1,000__
- @i2 The $9,000 that she __@i2b was taxed on__ | @x __@x1=yellow* $0__
text @cl It is __@cl1 a capital loss__
```

Now change one fact. Say that Dana [ti1] paid Kodiak $1 a share. The stock is still worth [val] $10,000 that day. [p] She paid [p1] $1,000 of it, [inc] so the election taxes her only on the other [inc1] $9,000. [sum] Add those together, and [sum1] that's her basis, $10,000. [lv] Then she leaves. The shares are gone, and Kodiak [nb] doesn't give her anything back. So how big is her loss? You'd think that it's her basis, [ti2] $10,000. But split that basis in two again. [p2] The $1,000 is money that she really [p2b] paid, and lost. [y] So she has a loss of [y1] $1,000, [cl] and it's [cl1] a capital loss. [i2] The $9,000 is only [i2b] income that she reported. [x] For that, she gets [x1] nothing. So the loss is never more than what she paid, less anything that she gets back.

## When it costs nothing (free)

```screen
# Pay the full price, and the election is __@ti1 free__
[left 36]
image rita 1:1 w=430
[right]
eq @e1 __@e1b $10__ worth | @e2 - __@e2b $10__ paid | @e3 = __@e3b* $0__ of wages
text @e4 Does she still have to file? __@e5=yellow* Yes__
--- @alv
# Lawrence Alves __@al0 never filed it__
[left 36]
image signing-no 1:1 w=430
[right]
table Shares in General Digital |
- @al1 He paid, in 1970 | __@al1b 10 cents__
- @al2 One was worth | __@al2b 10 cents__
- @al3 When they vested, in 1974 | __@al3b $6__
- @al4 Shares that he still had | __@al4b 4,667__
--- @irs
# He was taxed on __@ti3 about $27,500__
[left 36]
image judge 1:1 w=430
[right]
eq @i1 __@i1b $5.90__ | @i2 × 4,667 shares | @i3 = ((@i3b $27,535))
list plain
- @i4 He said: __@i4b I paid the full price__
- @i5 The court, in 1984: __@i5b* it came with the job__
text @i6 With the election, his income would have been __@i6b* $0__
```

There's one time when the election is [ti1] free. Say that Dana paid the full price. [e1] The shares are worth [e1b] $10, [e2] and she pays [e2b] $10. [e3] So there are [e3b] no wages to tax. [e4] Does she still have to file it? [e5] Yes. [alv] A man named Lawrence Alves [al0] never filed it, and he ended up in court. [al1] In 1970, he joined a new company called General Digital, and he bought some of its stock for [al1b] 10 cents a share. [al2] That's [al2b] all it was worth. But if he left in the first four years, the company could buy part of it back, for the same 10 cents. [al3] When those shares vested, in 1974, they were at [al3b] $6, [al4] and he still had [al4b] 4,667 of them. [irs] The IRS said that the growth was income. [i1] That's [i1b] $5.90 a share, [i2] and on all of them, [i3] [i3b] [ti3] about $27,500. [i4] He said that [i4b] he'd paid the full price, so it was an investment. [i5] But in 1984, a court of appeals said no. He got the stock [i5b] because of his job, and he could still lose it. So it's taxed when it vests, whatever he paid. [i6] If he'd made the election, he'd have reported an income of [i6b] zero.

## A promise of stock (rsu)

```screen
# __@ti1* RSU__: a restricted stock unit
table | Restricted stock | RSU
- @a What she has on day one | __@a1 Stock__ | @a2 __@a2b* A promise__
- @b The 83(b) election? | __@b1 Yes__ | @b2 __@b2b=yellow* No__
- @c When she has wages | When it vests, // or now | @c2 __@c2b* When the shares // are delivered__
--- @ex
# In 3 years, she gets __@ti2 1,000 shares__
[left 36]
image rita 1:1 w=430
[right]
table 1,000 units |
- @x1 On day one | __@x1b No tax__
- @x2 When they are delivered, at $50 | __@x2b $50,000 of wages__
- @x3 Her basis | __@x3b $50 a share__
```

Two other awards look a lot like this one. The first is a restricted stock unit, or [ti1] {RSU|R S U}. [a] With restricted stock, Dana has [a1] the stock on day one. She could lose it, but she has it. [a2] A unit is only [a2b] a promise to give her stock later. [b] So can she make the election? [b1] With the stock, yes. [b2] With the unit, [b2b] no, because she hasn't been given anything yet. [c] [c2] She has wages when [c2b] the shares are delivered. [ex] Say that Kodiak promises her [ti2] 1,000 shares in three years. [x1] On day one, there's [x1b] no tax. [x2] When she gets them, they're at $50, so she has [x2b] $50,000 of wages. [x3] And her basis is [x3b] $50 a share, because that's what she was taxed on.

## Stock out of her pay (plan)

```screen
# An employee stock purchase plan __@ti1 sells her stock cheap__
[left 38]
image payday-share-plan 1:1 w=450
[right]
list plain
- @p1 __@p1b Nearly every employee__ can join
- @p2 The money comes __@p2b out of their pay__
- @p3 The price is up to __@p3b 15% off__
- @p4 Like an ISO, no tax __@p4b* until they sell__
- @p5 Unlike an ISO, __@p5b* no AMT__
--- @pr
# She pays 15% less than __@ti2* the lower price__
table The price of a share |
- @d1 On the first day of the offer | __@d1b $20__
- @d2 On the day she buys | __@d2b $25__
- (total) @d3 She pays 85% of $20 | ((@d3b $17))
--- @wt
# She sells at $30, and __@ti3 she waited__
list
- (v@h1) @h1 __@h1b More than 2 years__ after the first day
- (v@h2) @h2 __@h2b More than 1 year__ after she buys
stack max=13 She makes $13 a share
- @o1 green 3 __@o1b $3__ ;; Ordinary: $20 - $17
- @g1 gray 10 __@g1b $10__ ;; Long-term gain
--- @soon
# If she sells __@ti4=yellow too soon__, more is ordinary
stack max=13 She makes $13 a share
- @o2 green 8 __@o2b $8__ ;; Ordinary: $25 - $17
- @g2 gray 5 __@g2b $5__ ;; Capital gain
table Not like an ISO: she sells at $15 |
- @z1 Ordinary income | __@z1b=yellow $8__
- @z2 Capital loss: $15 - $25 | __@z2b -$10__
```

The second one is an [ti1] employee stock purchase plan. [p1] It lets [p1b] nearly every employee buy the company's stock. [p2] The money comes [p2b] out of their pay, [p3] and the price is up to [p3b] 15% off. [p4] Like an {ISO|I S O}, it isn't taxed [p4b] until they sell. [p5] But it [p5b] never touches the alternative minimum tax. [pr] So say that Kodiak has one, and Dana joins. [d1] On the first day of the offer, the stock is at [d1b] $20. [d2] On the day that she buys, it's at [d2b] $25. Many plans take 15% off [ti2] the lower one. [d3] So she pays 85% of $20, and that's [d3b] $17. [wt] Later, she sells at $30, so she makes $13 a share. How much of that is ordinary income? It depends on whether [ti3] she waited. The two tests are the ones that you know from {ISOs|I S O's}: [h1] [h1b] more than 2 years after the first day, [h2] and [h2b] more than 1 year after she buys. If she passes both, [o1] her ordinary income is the discount on the first day, $20 less $17. That's [o1b] $3. Or it's her whole gain, if that's less. [g1] The other [g1b] $10 is long-term. [soon] If she sells [ti4] too soon, it's the discount on the day that she bought, [o2] $25 less $17. That's [o2b] $8, [g2] and the other [g2b] $5 is a capital gain. And be careful here, because it isn't like an {ISO|I S O}. [z1] What if the price has dropped, and she sells at $15? She still has [z1b] $8 of ordinary income. [z2] Then she has a capital loss of [z2b] $10.

## The whole thing (recap)

```screen
# When is she taxed, and __@ti1 on what price__?
recap
- @r1 No election | @r1b Wages when it vests, __@r1c* at that day's price__
- @r2 83(b) election | @r2b Wages now, and __@r2c* the growth is capital gain__
- @r3 The deadline | @r3b __@r3c* 30 days__ after she gets the stock
- @r4 She elects, then leaves | @r4b A loss only for __@r4c* what she paid__
- @r5 A restricted stock unit | @r5b Wages at delivery, and __@r5c* no election__
```

So here's what to keep. Ask when she's taxed, and [ti1] on what price. [r1] With no election, [r1b] she has wages when the stock vests, [r1c] at whatever it's worth that day. [r2] With an 83(b) election, [r2b] she has wages now, [r2c] and all the growth is capital gain. [r3] But she has to file it [r3b] within [r3c] 30 days. [r4] If she elects and then leaves, [r4b] she can only take a loss for [r4c] what she really paid. [r5] And a restricted stock unit has [r5b] wages when the shares are delivered, and it [r5c] never gets the election.

## Where to go next (outro)

[links] So for Dana, the election saves $3,600, as long as she stays and the stock goes up. [next] In the next video, we'll go back to her options, and find out what the alternative minimum tax does with her $40,000 bargain element.
