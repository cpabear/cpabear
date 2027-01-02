---
number: 2.5
title: Which asset // to give to charity
subtitle: Give the winner, and sell the loser
bear: painting
voice: Wren
spoken: shine
---

## Two blocks of stock (hook)

```screen
# __@ti1 What you give__ to charity matters, too
[left 40]
image shares-instead-of-cash 1:1 w=500
[right]
big @a0 Miles fixes pianos
list plain
- @a1 He wants to give __@a1b $20,000__ to a music school
- @a2 He needs __@a2b $20,000 of cash__ for a new van
- @a3 He has __@a3b two blocks of stock__
--- @tb
# One to give, and __@ti2 one to sell__
table His stock | Polar Inc. | Koala Inc.
- @v Worth today | __@v1 $20,000__ | __@v1 $20,000__
- @p What he paid | __@p1 $6,000__ | __@p2 $26,000__
- @h Held for | __@h1 5 years__ | __@h2 3 years__
```

When you give to charity, it's not just how much you give. [ti1] What you give can change your tax, too. [a0] Miles fixes pianos, and there's a music school that he loves. [a1] He wants to give them [a1b] $20,000. [a2] He also needs [a2b] $20,000 of cash, for a new van. And he has [a3] [a3b] two blocks of stock. [tb] He has shares of Polar, and shares of Koala. [v] They're both worth [v1] $20,000. [p] He paid [p1] $6,000 for the Polar shares, and [p2] $26,000 for the Koala shares. [h] And he's had [h1] both of them [h2] for years. So he'll give one away, and he'll [ti2] sell the other one. Does it matter which? The school gets $20,000 either way. [title] But one way, he pays $3,000 less tax. In this video, we'll see [blocks] what goes away with a gift, and [ways] what each choice costs. Then we'll see [pick] how to pick from a longer list, [keep] what to do if he wants to keep the stock, [bargain] what happens if a charity pays part of the price, and [foundation] what changes with a family foundation.

## What goes away with the gift (blocks)

```screen
# For stock, it depends on __@ti0 how long he had it__
cards h=250
- @r1 ![share-price] More than a year ;; He deducts __@r1b what it's worth__
- @r2 ![calendar] A year or less ;; He deducts __@r2b=yellow only what he paid__
--- @dr
# A gift takes __@ti1 the gain or the loss__ with it
svg h=640
<path d="M0 560H1560" stroke="var(--text)" stroke-width="3" />
<column x="60" y="452" width="240" height="108" class="gray" data-at="c1" /><column x="60" y="200" width="240" height="248" class="green" data-at="c1" />
<column x="900" y="200" width="240" height="360" class="gray" data-at="c2" /><bar x="900" y="92" width="240" height="104" class="hatch" data-at="c2" />
<g data-at="wo"><path d="M0 196H1560" stroke="var(--text)" stroke-width="3" stroke-dasharray="12 9" /><text class="ax" x="330" y="170" hl="wo1">$20,000 deduction, either way</text></g>
<g data-at="c1"><text x="330" y="520" hl="c1b">$6,000 paid</text></g><g data-at="c2"><text x="1170" y="400" hl="c2b">$26,000 paid</text></g>
<g data-at="gn"><text x="330" y="310" font-weight="500" hl="gn1">$14,000 gain</text></g><g data-at="gx"><text class="ax" x="330" y="360" hl="gx1">Nobody ever pays tax on it</text></g>
<g data-at="ls"><text x="1170" y="130" font-weight="500" hl="ls1">$6,000 loss</text></g><g data-at="ls2"><text class="ax" x="1170" y="260" hl="ls3">Nobody ever deducts it</text></g>
<text class="ax" x="180" y="612" text-anchor="middle">Polar Inc.</text><text class="ax" x="1020" y="612" text-anchor="middle">Koala Inc.</text>
```

When somebody gives stock to a charity, what can they deduct? That depends on [ti0] how long they've had it. [r1] If it's more than a year, and it's gone up, they deduct [r1b] what it's worth, and not what they paid. [r2] If it's a year or less, they deduct [r2b] only what they paid. Miles has had both of his for years. [dr] So let's draw them. [c1] Here's Polar. He paid [c1b] $6,000, and it went up. [c2] And here's Koala. He paid [c2b] $26,000, and it went down. [wo] They're worth the same, so he gets [wo1] a $20,000 deduction, whichever one he gives. So the difference isn't in the deduction. It's in [ti1] what goes away. [gn] In Polar, there's [gn1] a $14,000 gain. If he gives those shares, that gain is never taxed. [gx] He [gx1] doesn't pay it, and the school doesn't, either. [ls] In Koala, there's [ls1] a $6,000 loss. If he gives those shares, that's gone, too. [ls2] He [ls3] can't use it, and nobody else can. So give away the gain, and keep the loss for yourself.

## Both ways, in dollars (ways)

```screen
# What we know about __@ti1 Miles's tax__
[left 36]
image calculator-tape 1:1 w=440
[right]
list plain
- @as1 He is in the __@as1b 24% bracket__
- @as2 He pays __@as2b 15%__ on long-term gains
- @as3 He itemizes, and is __@as3b past the 0.5% floor__
- @as4 He has __@as4b other long-term gains__ this year
--- @sl
# If he sells one, __@ti3 what does it do to his tax?__
table He sells it for $20,000 | Koala Inc. | Polar Inc.
- @e1 What he paid | __@e1b $26,000__ | __@f1b $6,000__
- @e2 Gain or loss | __@e2b ($6,000)__ | __@f2b $14,000__
- (total) @e3 His tax, at 15% | ((@e3b ($900))) | __@f3b=yellow $2,100__
--- @fr
# One way saves him __@ti2 $3,000 more__
table He gives one, and sells the other | Gives Polar Inc. | Gives Koala Inc.
- @g The gift, $20,000 at 24% | __@g1 ($4,800)__ | __@g2 ($4,800)__
- @s The sale, at 15% | __@s1 (900)__ | __@s2=yellow 2,100__
- (total) @t Change in his tax | ((@t1 ($5,700))) | ((@t2=black ($2,700)))
text @ni At higher incomes, a gift also skips __@ni1 the 3.8% tax__ on the gain
```

Now let's put dollars on it. Here's what we need to know [ti1] about Miles. [as1] He's in [as1b] the 24% bracket. [as2] He pays [as2b] 15% on long-term gains. [as3] He itemizes, and his other gifts already got him [as3b] past the half-percent floor. [as4] And he has [as4b] some other long-term gains this year. [sl] Start with the sale. [ti3] What does it do to his tax? [e1] If he sells Koala, he paid [e1b] $26,000, [e2] so he has [e2b] a $6,000 loss. That wipes out $6,000 of his other gains, [e3] and at 15%, it takes [e3b] $900 off his tax. If he sells Polar, he paid [f1b] only $6,000, so he has [f2b] a $14,000 gain. That costs him [f3b] $2,100. [fr] Now add the gift. [g] Say that he gives Polar. The deduction takes [g1] $4,800 off his tax. [s] He sells Koala, so there's another [s1] $900. [t] His tax goes down by [t1] $5,700. Now turn it around. If he gives Koala, he gets [g2] the same $4,800. But he has to sell Polar, and that costs him [s2] $2,100. So his tax goes down by only [t2] $2,700. It's the same gift, and the same cash for the van. But the first way saves him [ti2] $3,000 more. [ni] And it can be worth even more to somebody with a higher income. They'd also pay the [ni1] 3.8% tax on that gain, and a gift skips that, too.

## Which one to pick (pick)

```screen
# Ask __@ti1 three questions__ about each asset
fork
- @a Is it worth more than he paid? | @a2 No > Sell it, and give the cash
- @b Has he had it for more than a year? | @b2 No > Deducts only what he paid
- @c If it's a thing, will they use it? | @c2 No > Deducts only what he paid
- @d (end) Give it, and deduct what it's worth
--- @vi
# With a violin, it depends on __@ti2 what the school does__
[left 34]
image violin-shop 1:1 w=460
[right]
table An old violin | Amount
- @n1 What he paid | __@n1b $4,000__
- @n2 What it's worth | __@n2b $10,000__
- @n3 The students play it: he deducts | ((@n3b $10,000))
- @n4 The school sells it: he deducts | __@n4b=yellow $4,000__
text @n5 Over $5,000, he needs __@n5b an appraisal__. // Stock on an exchange __@n6 doesn't need one__.
--- @li
# He has __@ti3 four stocks__, each worth $20,000
table Stock | He paid | Held for | What to do
- @k1 Polar Inc. | $6,000 | 5 years | __@k1b* Give it first__
- @k2 Bear Co. | __@k2a $17,000__ | 4 years | __@k2b Give it next__
- @k3 Panda Industries | __@k3c $15,000__ | __@k3a 8 months__ | __@k3b=yellow Wait__
- @k4 Koala Inc. | $26,000 | 3 years | __@k4b=yellow Sell it__
```

So how do you pick, if there's a whole list of things? Ask [ti1] three questions. [a] Is it worth more than he paid? [a2] If it isn't, he should sell it, take the loss, and give the cash. [b] Has he had it for more than a year? [b2] If he hasn't, he only deducts what he paid. [c] And the last one's for things that you can use, like a painting or a violin. Is the school going to use it? [c2] If it isn't, he only deducts what he paid. [d] And if it gets past all three, that's the one to give. [vi] So say that he has an old violin. [n1] He paid [n1b] $4,000 for it, years ago, [n2] and now it's worth [n2b] $10,000. [n3] If the students play it, he deducts [n3b] all $10,000. [n4] But [ti2] if the school just sells it, he deducts [n4b] $4,000. [n5] And to deduct more than $5,000 for a thing like this, he needs [n5b] an appraisal. Stock that trades on an exchange [n6] doesn't need one, so it's easier to give, too. [li] Now let's try it with [ti3] four stocks. Each one is worth $20,000. [k1] Polar has the biggest gain, so he should [k1b] give that one first. [k2] Bear passes all three, too, but he paid [k2a] $17,000 for it. So there's not much of a gain to get rid of, and he should [k2b] give it next. [k3] Panda is up, too, but he's only had it for [k3a] 8 months. If he gives it now, he deducts just [k3c] the $15,000 that he paid. So [k3b] he should wait. [k4] And Koala is down, so [k4b] he sells it.

## If he likes the stock (keep)

```screen
# What if he wants __@ti4 to keep his Polar Inc. shares?__
[left 36]
image shares 1:1 w=460
[right]
big @q0 He has two ways to give $20,000
list plain
- @q1 __@q1b Give cash__, and keep the shares
- @q2 __@q2b Give the shares__, and buy new ones
--- @tw
# Giving the shares __@ti1 wipes out the gain__
table Miles gives $20,000 | Gives cash | Gives shares, and buys more
- @c Cash he uses | __@c1 $20,000__ | __@c2 $20,000__
- @o Shares he has after | __@o1 $20,000__ | __@o2 $20,000__
- @b His basis in them | __@b1 $6,000__ | ((@b2 $20,000))
- @g Gain still waiting | __@g1=yellow $14,000__ | __@g2 $0__
--- @wa
# He doesn't have to __@ti2 wait 30 days__
cards h=250 join=vs
- @w1 ![share-drop] Sells at a loss ;; The __@w1b=yellow wash sale rule__ applies
- @w2 ![share-price] Gives shares with a gain ;; He can buy more __@w2b the same day__
```

But what if he loves Polar, and [ti4] he doesn't want to let it go? People say that a lot. [q0] Well, he has two ways to give $20,000. [q1] He can [q1b] give cash, and keep the shares. [q2] Or he can [q2b] give the shares, and use his cash to buy new ones. [tw] So let's compare. [c] Either way, he uses [c1] $20,000 [c2] of cash. [o] And either way, he has [o1] $20,000 of Polar shares [o2] when he's done. [b] But if he gives cash, his basis in those shares is still [b1] $6,000. If he buys new ones, it's [b2] $20,000. [g] So one way, there's [g1] a $14,000 gain waiting for him. And the other way, [ti1] the gain is [g2] gone. [wa] And does he have to [ti2] wait 30 days to buy them back? No. [w1] You're thinking of [w1b] the wash sale rule, and that's for somebody who sells at a loss. [w2] This is a gain, so he can buy them [w2b] the same day.

## Half sale, half gift (bargain)

```screen
# Walt sells his land for __@ti1 what he paid__
[left 38]
image farmland 1:1 w=480
[right]
table Walt's land | Amount
- @x What he paid | __@x1 $30,000__
- @y What it's worth now | __@y1 $90,000__
- @z What a land trust pays him | __@z1 $30,000__
--- @s
# In __@ti2* a bargain sale__, he splits what he paid
stack max=90000 The land is worth $90,000
- @s2 green 30000 __@s2b $30,000__ ;; They pay for a third
- @g gray 60000 __@g1 $60,000__ ;; He gives two thirds
stack max=90000 He paid $30,000
- @b1 green 10000 __@b1b $10,000__ ;; A third
- @b2 gray 20000 __@b2b $20,000__ ;; Two thirds
--- @ga
# So he has __@ti3=yellow a gain of $20,000__
table The part he sold | Amount
- @m1 What they paid him | __@m1b $30,000__
- @m2 A third of what he paid | __@m2b (10,000)__
- (total) @m3 His gain | ((@m3b $20,000))
text @dd He deducts the part that he gave: __@dd1 $60,000__
--- @mg
# A mortgage is __@ti5=yellow part of the price, too__
[left 42]
image mortgage-taken-over 1:1 w=500
[right]
big @mo0 Walt gives a small building
list plain
- @mo1 The charity __@mo1b pays him nothing__
- @mo2 But it takes over his __@mo2b $40,000 mortgage__
- @mo3 So it is __@mo3b=yellow a sale for $40,000__, // and the rest is a gift
```

Here's one that surprises people. Walt has some land that he bought years ago [x] for [x1] $30,000. [y] It's worth [y1] $90,000 now, and a land trust wants it. That's a public charity. Walt just wants his money back, [z] so he sells it to them for [z1] $30,000. That's [ti1] just what he paid. So you'd think there's no gain, but there is. [s] It's called [ti2] a bargain sale, because it's part sale, and part gift, and he has to split it. [s2] They paid him [s2b] $30,000, which is a third of what it's worth. [g] And he gave them [g1] the other two thirds. So he has to split what he paid in the same way. [b1] A third goes with the sale. That's [b1b] $10,000. [b2] The other [b2b] $20,000 goes with the gift. [ga] So what's his gain? [m1] They paid him [m1b] $30,000, [m2] and his basis in that part is [m2b] $10,000. [m3] So he has [m3b] a $20,000 gain, [ti3] and he owes tax on it. [dd] He also gets a deduction for [dd1] the $60,000 that he gave. [mg] And watch for [ti5] a mortgage. [mo0] Say that Walt also gives them a small building. [mo1] They [mo1b] don't pay him anything. [mo2] But it has [mo2b] a $40,000 mortgage, and they take that over. [mo3] That's just like paying him, so part of it is [mo3b] a sale for $40,000, and there can be a gain.

## A family foundation (foundation)

```screen
# A family foundation has __@ti1 tighter rules__
[left 36]
image family-foundation-board 1:1 w=460
[right]
list plain
- @f1 One family __@f1b gives the money, and runs it__
- @f2 Most of them __@f2b make grants__ to charities
- @f3 Its name on the exam: a __@f3b private nonoperating foundation__
--- @wh
# So __@ti2 who gets which one?__
table What they can deduct | Public charity | Family foundation
- @p Polar Inc. shares, worth $20,000 | __@p1 $20,000__ | __@p2 $20,000__
- @l Land, worth $90,000 | __@l1 $90,000__ | __@l2=yellow $30,000__
- @lim The most in one year | __@lim1 30% of AGI__ | __@lim2 20% of AGI__
text @o Give __@o1 stock to the foundation__, and __@o2 land to the charity__
--- @cf
# What he can't use __@ti3 carries forward__
stack max=90000 Walt gives land worth $90,000 to a charity
- @x1 green 51000 __@x1b $51,000__ ;; This year
- @x2 gray 39000 __@x2b $39,000__ ;; The next five years
text @x3 The limit: 30% of his AGI of __@x3b $170,000__
small @x3 Before the 0.5% floor
```

One last thing to check is who gets it. [f1] Some families have their own foundation. One family [f1b] gives the money, and they run it themselves. [f2] Most of them don't do charity work. They just [f2b] make grants to other charities. [f3] On the exam, that's called [f3b] a private nonoperating foundation, and [ti1] the rules are tighter. [wh] So say that somebody has [ti2] both kinds of property. [p] If they give Polar shares to a public charity, they deduct [p1] the full $20,000. With a family foundation, it's [p2] $20,000, too, but only because Polar trades on an exchange. [l] Now try the land. If Walt gave all of it to a public charity, he'd deduct [l1] $90,000. To a foundation, it's only [l2] the $30,000 that he paid. [lim] And there's a limit on how much you can use in one year. For stock or land that's gone up, it's [lim1] 30% of {AGI|A G I} for a charity, and [lim2] 20% for the foundation. [o] So if you have both to give, [o1] the stock goes to the foundation, [o2] and the land goes to the charity. [cf] What happens to the part that's over the limit? [ti3] It carries forward. [x3] Walt's {AGI|A G I} is [x3b] $170,000, so if he gives the land to a charity, 30% of that is [x1] [x1b] $51,000. He can use that much this year, before the small floor. [x2] The other [x2b] $39,000 carries forward, and he has five more years to use it.

## Before you give it (recap)

```screen
# __@ti1 Give the gain away__, and keep the loss
table What he has | What to do
- @a Up, held over a year | __@a1* Give it__
- @b Down | __@b1* Sell it, give the cash__
- @c Up, but he wants it | __@c1* Give it, buy it back__
- @d Up, held a year or less | __@d1* Wait__
```

So [ti1] give the gain away, and keep the loss. [a] If it's gone up, and he's had it for more than a year, [a1] give it. [b] If it's gone down, [b1] sell it, and give the cash. [c] If he can't stand to lose it, [c1] he gives it, and buys it back. [d] And if he hasn't had it for more than a year, [d1] he waits, or he gives something else. The charity gets the same amount, either way.

## Where to go next (outro)

[links] [next] In this video, we only had one loser to sell. In the next one, there are three stocks that are down, and we'll find the right day to sell each one.
