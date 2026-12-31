---
number: 4.3
title: Which property // to give away
subtitle: The same value today, and a very different saving
bear: rocket
---

## Shares, or the cabin? (hook)

```screen
# Which one should Rosa give to Ada?
[left 42]
image cabin 1:1 w=430
[right]
table | Shares | Cabin
- @w Today | $400,000 | $400,000
- @c Rosa paid | @c1 $350,000 | @c2 $50,000
- @g In 10 years | @g1 $1,400,000 | @g2 $500,000
```

Rosa wants to give her daughter Ada something big. [w] She has some shares in a startup, and she has a cabin on a lake. Each one is worth $400,000 today. [c] [c1] The shares cost her $350,000. [c2] The cabin cost only $50,000, a long time ago. [g] And over the next 10 years, [g1] she expects the shares to grow to $1,400,000. [g2] The cabin will creep up to $500,000. Ada would love the cabin. [title] But on these numbers, one of the gifts saves the family $190,000 of tax, and the other one costs them $50,000. In this video, you'll see how to tell which is which.

## The growth leaves (grow)

```screen
# The gift counts at today's value
chart h=490 x=-0.7..10 y=0..1500000:500000 $ xt="0 Today, 10 In 10 years" right=330
- @s area green 0,400000 1,453385 2,513894 3,582479 4,660218 5,748331 6,848205 7,961408 8,1089719 9,1235154 10,1400000 10,400000
- @s line green 0,400000 1,453385 2,513894 3,582479 4,660218 5,748331 6,848205 7,961408 8,1089719 9,1235154 10,1400000 ;; Shares // $1,400,000
- @k line gray 0,400000 1,409026 2,418256 3,427694 4,437345 5,447214 6,457305 7,467624 8,478176 9,488966 10,500000 ;; Cabin // $500,000
- @t dot dark 0,400000
eq @e $1,000,000 of growth × 40% | @e2 **= $400,000 of estate tax saved**
```

Start with the estate tax. Rosa's business is doing well, so she now expects to die with an estate that's far above the exclusion amount. Every extra dollar in it will be taxed at 40%. [t] A gift is valued on the day that she makes it. So either one uses up $400,000 of her exclusion, less the annual exclusion for Ada. On that score, it's a tie. The difference is what happens next. [s] If she gives the shares away now, the next $1 million of growth happens in Ada's hands, not in Rosa's estate. [e] 40% of that [e2] is $400,000 of estate tax that nobody pays. [k] The cabin grows by only $100,000, so giving it away saves $40,000.

## What Ada pays (basis)

```screen
# A gift keeps the old gain alive
table If Rosa gives it now, and Ada sells in 10 years | Shares | Cabin
- @p Ada sells for | $1,400,000 | $500,000
- @g Rosa's basis | @g1 (350,000) | @g2 (50,000)
- (total) @n Ada's gain | @n1 $1,050,000 | @n2 $450,000
text @inh If Ada inherits it at that value instead, ==@inh2 her gain is $0==
--- @net
# The cabin costs more than it saves
table If Rosa gives it now | Shares | Cabin
- @e Estate tax saved, at 40% | $400,000 | $40,000
- @i Income tax on Ada's gain, at 20% | @i1 (210,000) | @i2 (90,000)
- (total) @f Ahead, or behind | @f1 $190,000 | @f2 ($50,000)
small @as Leaves out the 3.8% net investment income tax
```

But that's only half of it. In REG, we saw that a gift usually keeps the giver's basis, and property that's left at death starts over at its value on that day. [p] So say that Ada sells in 10 years. [g] [g1] With the shares, she has Rosa's basis of $350,000, [n] [n1] and that makes a gain of $1,050,000. [g2] The cabin has a basis of just $50,000, so even though it hardly grew, [n2] the gain is $450,000. [inh] If she'd inherited either one, [inh2] she'd have no gain at all. [net] So put the two taxes together. [e] The shares save $400,000 of estate tax. [i] [as] Say that Ada's rate on the gain is 20%. [i1] That's $210,000, [f] [f1] and the family is still $190,000 ahead. [i2] The cabin costs $90,000 of income tax, to save $40,000 of estate tax. [f2] They're $50,000 behind. So you want lots of growth ahead of you, and not much gain behind you.

## Under the line (under)

```screen
# Under the exclusion, it usually pays to wait
flow
- @q Will there be any estate tax? | @no No > @hold Hold it until death ;; The basis starts over
- @y (end) Give what will grow the most
table @ada Ada's stock, for Felix | A gift now | Left at death
- @a1 Estate tax saved | $0 | $0
- @a2 Felix's gain | @a3 $100,000 | @a4! $0
```

All of that depends on one thing. [q] Will there be any estate tax to save? For Rosa, there will. [ada] But look at Ada. She has some stock that cost her $20,000, and it's worth $120,000. She'd like her son Felix to have it. Her estate will never get close to the exclusion amount. [a1] So giving it away saves no estate tax at all. [a2] [a3] And if Felix sold it for the same price, he'd have a gain of $100,000. What if she holds on to it, and leaves it to him? [pause 1.5] [a4] His basis is $120,000, and that gain is gone. [no] So when there's no estate tax to worry about, [hold] the best thing to do with stock that's gone up is usually to keep it. [y] When there is, you give what will grow the most.

## Property with a loss (loss)

```screen
# Sell the loser first, then give the cash
[left 68]
stack @st max=90 Rosa's old airline stock cost her $90,000
- @w gray 60 $60,000 ;; Worth today
- @l (hatch) 30 $30,000 ;; The loss
table If Rosa | The $30,000 loss
- @a Gives Ada the stock | @a2 Nobody can deduct it
- @b Sells it, and gives the cash | @b2 ==@b3 Rosa deducts it==
[right]
image gift-estate-vault 1:1 w=360
```

What about something that's gone down? [st] Rosa has some old airline stock that cost her $90,000. [w] It's worth $60,000. [a] If she gives it to Ada, [l] that $30,000 loss is wasted. [a2] Rosa can't deduct it, because she never sold, and Ada can't use a loss that happened before she got it. [b] So Rosa should sell the stock herself, [b2] [b3] take the loss on her own return, and give Ada the $60,000 in cash. In an exam question, a property with a basis that's higher than its value is almost never the one to give.

## Moving the income (shift)

```screen
# A gift can also move the income
table A $10,000 gain in 2026, taxed to | Rate | Tax
- @a Ada, if she sells | 15% | $1,500
- @f Felix, at 25 with little income | 0% | 0
- @k Felix, at 19 and in college | @k1 ==@k2 15%== above $2,700 | @k3 1,095
text @r The kiddie tax can reach him until the year he turns 24
```

Sometimes the point of a gift isn't the estate at all. It's whose tax return the income lands on. Say that Ada is about to sell a few shares, with a long-term gain of $10,000. [a] At 15%, that costs her $1,500. [f] If she gave them to somebody whose rate on gains is 0%, the tax would be nothing. And if Felix were 25 with a small income, that could work. [k] But he's 19, and he's a full-time student who lives on his mother's money. [r] So the kiddie tax can reach him. [k1] For 2026, everything above the first $2,700 is taxed [k2] at Ada's rate, not his. [k3] So he'd owe $1,095, and the gift would only save $405. Look at the age before you count on the savings.

## A piece of the business (part)

```screen
# A small piece is worth less than its share
[left 68]
stack @c max=1000 10% of Bear Co., which is worth $10,000,000
- @v green 750 $750,000 ;; What the gift counts as
- @d (hatch) 250 $250,000 ;; Discount: 25%
table @why tight Ada can't | So the appraiser takes off
- @w1 Set the pay, or force a sale | A discount for lack of control
- @w2 Find a ready buyer | A discount for lack of marketability
text @ap The discount needs ==@ap2 a qualified appraisal==
[right]
image gift 1:1 w=360
```

One more thing that Rosa could give is a piece of her company. She owns all of Bear Co., and it's worth $10 million. [c] Say that she gives Ada 10%. Is that a $1 million gift? [pause 1] Usually, it's less. A gift is worth what a stranger would pay for that piece by itself. [why] [w1] With 10%, Ada can't set anybody's pay, or force a sale. [w2] And there's no market where she could sell it tomorrow. [d] So an appraiser might take off 25%, [v] and then the gift counts as $750,000. More of the company passes for each dollar of exclusion, and Rosa's still in charge. [ap] It has to be backed up by [ap2] a qualified appraisal, though. The IRS often challenges the big discounts.

## Before you choose (recap)

```screen
# Growth ahead, and not much gain behind
[left 66]
recap
- @r1 No estate tax to save | @r1b Hold it until death
- @r2 High growth, small gain so far | @r2b Give it now
- @r3 Low growth, big gain so far | @r3b Hold it until death
- @r4 Worth less than its basis | @r4b Sell it, and give the cash
[right]
image roth-trad-buckets 1:1 w=360
```

So here's how to choose. [r1] If there's no estate tax to save, [r1b] keep what's gone up. [r2] If there is, look for something that'll grow a lot, and hasn't gained much yet. [r2b] That's the one to give. [r3] If most of the gain has already happened, [r3b] it's better to hold on to it. [r4] And if it's worth less than its basis, [r4b] sell it first.

## One from the book (question)

Try this one from the chapter. Jordan has a big estate, and four things to choose from. They're all worth the same today. So for each one, work out how much it'll grow, and look at the basis. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# The Polar stock takes out $600,000 of growth
[left 48]
table Asset | Growth | Gain in it
- @b Treasury bonds | $0 | $0
- @k Kodiak stock | 60,000 | (100,000)
- @f Farmland | 240,000 | 500,000
- (hl@p) @p Polar stock | 600,000 | 50,000
[right]
answers
- @xb Treasury bonds with... ;; No growth to move
- @xk Kodiak Corp. stock with... ;; Sell it, and deduct the loss
- @xf Farmland with... ;; Less growth, and a big gain
- @ok Polar Inc. stock with...
```

[b] [xb] The bonds won't grow, so a gift takes out nothing but today's value. [k] [xk] The Kodiak stock is worth less than its basis. Jordan should sell it, and take the loss. [f] The farmland will grow by $240,000, and that's something. [xf] But there's a $500,000 gain in it already, and a gift would keep it alive. [p] The Polar stock should double, so that's $600,000 of growth, and there's only $50,000 of gain so far. [ok] It wins both ways. At 40%, that growth could save $240,000 of estate tax.

## Where to go next (outro)

So don't ask only what it's worth. Ask where it's going, and what it cost. [links] The full chapter is free on cpabear.com, along with practice questions, and a simulation where you pick the asset to give. [next] In the next video, we'll leave the estate alone, and look at Ada's own retirement. She can pay the tax now, or pay it later, and we'll see which one leaves her with more. [date] See you there.
