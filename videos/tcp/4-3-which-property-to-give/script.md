---
number: 4.3
title: Which property // to give away
subtitle: The same value today, and a very different saving
bear: rocket
voice: Tegan
spoken: shine
links: Gift Taxation Compliance and Planning: the chapter, its practice questions, and a simulation
---

## Shares, or the cabin? (hook)

```screen
# Which property should Rosa __@ti1* give away__?
cards h=250
- @s ![shares] Startup shares ;; Worth __@sb $400,000__ today
- @c ![cabin] A cabin on a lake ;; Worth __@cb $400,000__ today
--- @tab
# They are worth the same only __@ti2 today__
table | Shares | Cabin
- @w Worth today | $400,000 | $400,000
- @p Rosa paid | @p1 ((@p1b=black $350,000)) | @p2 ((@p2b=black $50,000))
- @g In 10 years | @g1 ((@g1b $1,400,000)) | @g2 ((@g2b=black $500,000))
--- @res
# One gift saves tax, and __@ti3=yellow the other one costs tax__
cards h=250
- @r1 ![shares] Startup shares ;; The family saves __@r1b $190,000__
- @r2 ![cabin] A cabin on a lake ;; The family loses __@r2b=yellow $50,000__
```

If you want to give something big to your children, which property should you [ti1] give away? It matters more than you'd think. Take Rosa, and her daughter, Ada. [s] Rosa has some shares in a startup, worth [sb] $400,000. [c] And she has a cabin on a lake, also worth [cb] $400,000. [tab] But they're the same only [ti2] today. [w] [p] Look at what they cost. [p1] She paid [p1b] $350,000 for the shares. [p2] The cabin cost only [p2b] $50,000, a long time ago. [g] And over the next 10 years, [g1] she expects the shares to grow to [g1b] $1,400,000. [g2] The cabin will creep up to [g2b] $500,000. [res] So on these numbers, [r1] giving the shares saves the family [r1b] $190,000 of tax. [r2] Giving the cabin [ti3] costs them [r2b] $50,000. [title] In this video, we'll see why. There's [grow] the estate tax that a gift saves, [basis] the income tax that it brings, [net] and the two together. Then, [under] what if there's no estate tax, [loss] what if the property has gone down, [shift] what if it's really about the income, [part] and what if it's a piece of a business?

## The estate tax it saves (grow)

```screen
# Rosa's estate will be __@ti1 over the line__
[left 38]
image estate 1:1 w=440
[right]
list plain
- @e1 So each extra dollar is taxed __@e1b at 40%__
- @e2 A gift counts at __@e2b* its value that day__
- @e3 Either one uses __@e3b $400,000__ of her exclusion, // less __@e3c Ada's annual exclusion__
--- @ch
# Growth after the gift __@ti2* leaves her estate__
chart h=490 x=-0.7..10 y=0..1500000:500000 $ xt="0 Today, 10 In 10 years" right=330
- @s area green 0,400000 1,453385 2,513894 3,582479 4,660218 5,748331 6,848205 7,961408 8,1089719 9,1235154 10,1400000 10,400000
- @s line green 0,400000 1,453385 2,513894 3,582479 4,660218 5,748331 6,848205 7,961408 8,1089719 9,1235154 10,1400000 ;; Shares // $1,400,000
- @k line gray 0,400000 1,409026 2,418256 3,427694 4,437345 5,447214 6,457305 7,467624 8,478176 9,488966 10,500000 ;; Cabin // $500,000
- @t dot dark 0,400000
--- @cal
# The shares save __@ti3 ten times as much__ estate tax
table If Rosa gives it now | Shares | Cabin
- @c1 In 10 years | $1,400,000 | $500,000
- @c2 The value that counted | (400,000) | (400,000)
- (total) @c3 Growth out of her estate | @c3a $1,000,000 | @c3b $100,000
- @c4 Estate tax saved, at 40% | @c4a ((@c4c $400,000)) | @c4b ((@c4d=black $40,000))
```

Start with the estate tax. Rosa now expects to leave an estate that's [ti1] far over the exclusion amount. [e1] So each extra dollar in it will be taxed [e1b] at 40%. [e2] Now, a gift counts [e2b] at its value on the day that she makes it. [e3] So either one uses up [e3b] $400,000 of her exclusion, less [e3c] the annual exclusion for Ada. So far, it's a tie. [ch] The difference is what happens next. [t] Say that she gives one of them away today. [s] With the shares, the growth happens in Ada's hands, so it [ti2] never gets into Rosa's estate. [k] With the cabin, there's hardly any growth to keep out. [cal] So let's put numbers on that. [c1] Take the value in 10 years, [c2] and subtract the $400,000 that counted as the gift. [c3] [c3a] The shares move $1 million out of her estate, [c3b] and the cabin moves $100,000. [c4] At 40%, [c4a] the shares save [c4c] $400,000 of estate tax, [c4b] and the cabin saves [c4d] $40,000. That's [ti3] ten times as much.

## The income tax it brings (basis)

```screen
# A gift brings __@ti1=yellow the old gain__ with it
[left 38]
image gift-with-baggage 1:1 w=450
[right]
list plain
- @b1 A gift: Ada takes over __@b1b* Rosa's basis__
- @b2 So when she sells, she pays tax // on __@b2b Rosa's gain__, too
--- @ga
# If Ada sells in 10 years, she has __@ti2 a gain on both__
table If it was a gift | Shares | Cabin
- @p Ada sells for | $1,400,000 | $500,000
- @g Rosa's basis | @g1 (350,000) | @g2 (50,000)
- (total) @n Ada's gain | @n1 $1,050,000 | @n2 $450,000
- @i Income tax, at 20% | @i1 ((@i1b=black $210,000)) | @i2 ((@i2b=black $90,000))
--- @inh
# Left at death, __@ti3* the old gain is gone__
[left 38]
image heirs-get-a-fresh-price 1:1 w=450
[right]
list plain
- @h1 The basis __@h1b starts over__, // at the value at death
- @h2 If Ada sells for that price, // her gain is ((@h2b $0))
--- @add
# Any gift tax can __@ti4 add to the basis__
[left 38]
image polar-portrait 1:1 w=420
[right]
big @m0 Milo gives Ada stock worth $220,000
list plain
- @m1 After the exclusion: // __@m1b $200,000__ is a taxable gift
- @m2 He pays 40%: __@m2b $80,000__ of gift tax
- @m3 The stock cost him $60,000, // so __@m3b $160,000__ of it is gain
--- @ad2
# The tax on __@ti5 the gain__ joins the basis
table Ada's basis in the stock | 
- @m4 The gain's part of the gift: $160,000 / $200,000 | @m4b 80%
- @m5 80% of the $80,000 of gift tax | @m5b $64,000
- @m6 Milo's basis | 60,000
- (total) @m7 Ada's basis | ((@m7b* $124,000))
```

But that's only half of it. [b1] You may remember that a gift usually keeps [b1b] the giver's basis. So with the property, Ada gets [ti1] the old gain. [b2] When she sells, she pays tax [b2b] on what happened before it was hers, too. [ga] So say that Ada sells in 10 years. [p] She gets $1,400,000 for the shares, or $500,000 for the cabin. [g] With the shares, she takes off [g1] Rosa's basis of $350,000, [n] [n1] and the gain is $1,050,000. [g2] The cabin has a basis of only $50,000. So even though it hardly grew, [n2] [ti2] the gain is $450,000. [i] Say that her rate on a gain is 20%. We'll leave out the net investment income tax. [i1] She'd pay [i1b] $210,000 on the shares, [i2] and [i2b] $90,000 on the cabin. [inh] What if Rosa kept the property, and left it to Ada? [h1] At death, the basis [h1b] starts over, at the value on that day. [h2] So if Ada sold it for that price, she'd have [h2b] no gain at all. [ti3] The old gain would just be gone. [add] Now, Rosa won't owe any gift tax on this, because she's still under the line. But if a giver does pay some, [ti4] part of it is added to the basis. So say that Rosa's brother, Milo, has used up his exclusion. [m0] He gives Ada stock that's worth $220,000, [m1] and after the annual exclusion, [m1b] $200,000 of it is taxable. [m2] At 40%, he pays [m2b] $80,000. [m3] The stock cost him $60,000, so it's gained [m3b] $160,000. [ad2] Now, [m4] the gain is [m4b] 80% of the taxable gift. So [ti5] 80% of the tax joins the basis, [m5] [m5b] and that's $64,000. [m6] Add it to Milo's own basis of $60,000, [m7] and Ada's basis is [m7b] $124,000.

## Put the two together (net)

```screen
# The shares come out ahead, and __@ti1=yellow the cabin does not__
table If Rosa gives it now | Shares | Cabin
- @e Estate tax saved | $400,000 | $40,000
- @i Income tax for Ada | (210,000) | (90,000)
- (total) @f Ahead, or behind | @f1 ((@f1b* $190,000)) | @f2 __@f2b=yellow* ($50,000)__
--- @why
# Look for __@ti2* growth ahead__, and little gain behind
columns h=400 $ max=1100000
- (legend) gray Gain so far
- (legend) green Growth still to come
- @w1 Shares | 50000 | @w2 1000000
- @w3 Cabin | 350000 | @w4 100000
```

Now put the two taxes together. [e] The shares save $400,000 of estate tax, [i] and they cost Ada $210,000 of income tax. [f] [f1] So the family is [f1b] $190,000 ahead. [f2] The cabin saves $40,000, and costs $90,000. They're [f2b] $50,000 [ti1] behind. [why] So what's the difference between them? [w1] The shares have gained only $50,000 so far, [w2] and they have $1 million of growth still to come. [w3] The cabin has already gained $350,000, [w4] and it'll only grow by $100,000. So give away something with [ti2] a lot of growth ahead of it, and not much gain behind it.

## When there's no estate tax (under)

```screen
# Ada's estate will be __@ti1 under the line__
[left 38]
image share-price 1:1 w=430
[right]
big @a0 Ada has stock that she wants Felix to have
list plain
- @a1 It cost her __@a1b $20,000__
- @a2 It is worth __@a2b $120,000__
- @a3 Estate tax to save: __@a3b=yellow none__
--- @two
# For Ada, __@ti2* it pays to wait__
table Felix sells for $120,000 | A gift now | Left at death
- @t1 Estate tax saved | $0 | $0
- @t2 Felix's basis | @t2a $20,000 | @t2b $120,000
- (total) @t3 Felix's gain | @t3a ((@t3c=black $100,000)) | @t3b ((@t3d* $0))
--- @q
# So __@ti3 ask this first__
fork
- @q1 Will there be // any estate tax? | @q2 No > Keep what has gone up
- @q3 (end) Give what will grow the most
```

But all of that depends on Rosa's estate being so big. What if it isn't? [a0] Ada has some stock that she'd like her son, Felix, to have. [a1] It cost her [a1b] $20,000, [a2] and it's worth [a2b] $120,000. [a3] Ada's estate will never get [ti1] close to the exclusion amount, so there's [a3b] no estate tax to save. [two] So compare the two. [t1] Either way, she saves nothing. [t2] [t2a] If she gives him the stock, his basis is $20,000. [t2b] If she leaves it to him, and it's still worth the same, his basis is $120,000. [t3] So when he sells it for $120,000, [t3a] the gift gives him a gain of [t3c] $100,000, [t3b] and waiting gives him [t3d] nothing to tax. [ti2] It pays to wait. [q] So [ti3] ask one question first. [q1] Will there be any estate tax? [q2] If not, it's usually best to keep what's gone up. [q3] If there will be, give away what'll grow the most.

## When it has gone down (loss)

```screen
# Rosa's airline stock __@ti1=yellow has gone down__
stack @st max=90 It cost her $90,000
- @w gray 60 $60,000 ;; Worth today
- @l (hatch) 30 $30,000 ;; The loss so far
--- @line
# Given away, the stock has __@ti2 two basis amounts__
svg h=270
<rect x="0" y="0" width="508" height="96" fill="var(--track)" /><rect x="520" y="0" width="508" height="96" fill="var(--ahead)" /><rect x="1040" y="0" width="520" height="96" fill="var(--tint)" />
<text data-at="z1" x="254" y="62" text-anchor="middle" hl="z1">A loss</text><text data-at="z3" x="774" y="62" text-anchor="middle" hl="z3=yellow">No gain, no loss</text><text data-at="z2" x="1300" y="62" text-anchor="middle" hl="z2">A gain</text>
<line x1="0" x2="1560" y1="130" y2="130" stroke="var(--text)" stroke-width="3" /><line x1="514" x2="514" y1="116" y2="144" stroke="var(--text)" stroke-width="3" /><line x1="1034" x2="1034" y1="116" y2="144" stroke="var(--text)" stroke-width="3" />
<text data-at="v1" x="514" y="196" text-anchor="middle" font-weight="500">$60,000</text><text data-at="v1" class="ax" x="514" y="244" text-anchor="middle">Value on the gift day</text>
<text data-at="v2" x="1034" y="196" text-anchor="middle" font-weight="500">$90,000</text><text data-at="v2" class="ax" x="1034" y="244" text-anchor="middle">Rosa's basis</text>
<text class="ax" x="0" y="196">Ada sells for less</text><text class="ax" x="1560" y="196" text-anchor="end">For more</text>
--- @sell
# Sell it first, then __@ti3* give the cash__
[left 38]
image nell-sells 1:1 w=450
[right]
list plain
- @x1 Give the stock: __@x1b=yellow nobody__ // ever deducts the $30,000
- @x2 Sell it: __@x2b Rosa deducts__ the $30,000, // and gives Ada the $60,000 in cash
```

What about something that's [ti1] gone down? [st] Rosa has some old airline stock that cost her $90,000. [w] It's worth $60,000 now, [l] so there's a loss of $30,000. Should she give that to Ada? [line] If she does, the stock gets [ti2] two basis amounts. [v1] One is $60,000, its value on the day of the gift. [v2] The other is $90,000, which is Rosa's basis. [z1] If Ada sells for less than $60,000, she has a loss, but it's counted from $60,000. [z2] If she sells for more than $90,000, she has a gain, counted from $90,000. [z3] And anywhere between the two, there's no gain, and no loss. [sell] So look at the $30,000 that Rosa lost. [x1] If she gives the stock away, [x1b] nobody ever deducts it, because Rosa never sold, and it happened before Ada got it. [x2] If she sells the stock herself, [x2b] she deducts the loss on her own return. Then she can [ti3] give Ada the $60,000 in cash.

## When it's about the income (shift)

```screen
# A gift can move the income to __@ti1* another tax return__
[left 40]
image shares-for-the-student 1:1 w=460
[right]
big @g0 Ada has shares with a $10,000 gain
list plain
- @g1 She sells them, at 15%: ((@g1b=black $1,500))
- @g2 She gives them to somebody at 0%, // who sells them: ((@g2b $0))
--- @kid
# Felix is 19, so __@ti2=yellow the kiddie tax reaches him__
stack max=10000 His $10,000 gain, for 2026
- @k1 gray 2700 $2,700 ;; No tax
- @k2 green 7300 $7,300 ;; At Ada's 15%: __@k2b $1,095__
list plain
- @k3 The gift saves only __@k3b $405__
- @k4 It can reach a full-time student // __@k4b until the year he turns 24__
```

Sometimes, the point of a gift isn't the estate at all. It's [ti1] whose tax return the income is on. [g0] Say that Ada has some shares with a long-term gain of $10,000. [g1] If she sells them, her rate is 15%, and she pays [g1b] $1,500. [g2] If she gives them to somebody in the family whose rate on gains is 0%, and they sell, the tax is [g2b] nothing. Could that be Felix? If he were 25, with a small income, it could. [kid] But he's 19. He's a full-time student, and Ada still supports him, [ti2] so the kiddie tax reaches him. [k1] For 2026, the first $2,700 costs him nothing. [k2] But the other $7,300 is taxed at Ada's rate, and that's [k2b] $1,095. [k3] So the gift saves only [k3b] $405. [k4] The kiddie tax can reach a full-time student [k4b] until the year that he turns 24, so check the age first.

## A piece of a business (part)

```screen
# 10% of the company is worth __@ti1 less than 10%__
[left 38]
image office 1:1 w=440
[right]
list plain
- @c0 Rosa owns all of Bear Co.: __@c0b $10,000,000__
- @c 10% for Ada sounds like __@c1 $1,000,000__
- @c2 But what would a stranger // pay __@c2b for that piece alone__?
--- @wy
# Why would a stranger __@ti2 pay less for it__?
buckets h=210
- @w1 ![board] __@w1b* Lack of control__
  - @w2 Ada can't set anybody's pay, // or force a sale
- @w3 ![closed-office] __@w3b* Lack of marketability__
  - @w4 There is no market // where she could sell it
--- @ap
# More of the company passes, and __@ti3 Rosa stays in charge__
[left 64]
stack @dd max=1000 10% of Bear Co.: $1,000,000
- @v green 750 $750,000 ;; The gift counts as this
- @d (hatch) 250 $250,000 ;; Discount, 25%
list plain
- @p2 It needs __@p2b* a qualified appraisal__
- @p3 The IRS often __@p3b=yellow challenges__ a big discount
[right]
image self-appraisal 1:1 w=400
```

One more thing that Rosa could give is a piece of her company. [c0] She owns all of Bear Co., and it's worth [c0b] $10 million. [c] Say that she gives Ada 10% of it. That sounds like a gift of [c1] $1 million. But [ti1] usually, it's less. [c2] A gift is worth what a stranger would pay [c2b] for that piece, on its own. [wy] And why [ti2] would a stranger pay less? [w1] There are two reasons. One is [w1b] lack of control. [w2] With 10%, Ada can't set anybody's pay, or force a sale. [w3] The other is [w3b] lack of marketability. [w4] There's no market where she could sell it tomorrow. [ap] So say that an appraiser looks at [dd] that $1 million piece, [d] and takes off 25%. [v] Then the gift counts as only $750,000. More of the company passes for each dollar of exclusion, and [ti3] Rosa's still in charge. [p2] But it has to be backed up by [p2b] a qualified appraisal, [p3] because the IRS often [p3b] challenges the big discounts.

## Before you choose (recap)

```screen
# __@ti1* Growth ahead__, and not much gain behind
recap
- @r1 :house: No estate tax to save | @r1b __@r1b* Keep it__ until death
- @r2 :trending-up: High growth, small gain so far | @r2b __@r2b* Give it now__
- @r3 :clock: Low growth, big gain so far | @r3b __@r3b* Keep it__ until death
- @r4 :trending-down: Worth less than its basis | @r4b __@r4b* Sell it__, and give the cash
```

So here's how to choose. [r1] If there's no estate tax to save, [r1b] keep what's gone up. [r2] If there is, look for something with [ti1] a lot of growth ahead, and not much gain so far. [r2b] That's the one to give. [r3] If most of the gain has already happened, [r3b] it's better to hold on to it. [r4] And if it's worth less than its basis, [r4b] sell it first, and give the cash.

## Where to go next (outro)

[links] So don't ask only what it's worth. Ask where it's going, and what it cost. [next] In the next video, we'll leave the estate alone, and look at Ada's own retirement. She can pay the tax now, or pay it later, and we'll see which one leaves her with more. [date] Before then, close your eyes and list today's main points.
