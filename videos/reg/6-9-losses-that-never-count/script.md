---
number: 6.9
title: Losses that never count: // relatives, personal property, // and hobbies
subtitle: You lost the money, and you cannot deduct it
bear: coins
voice: Gillian
spoken: shine
links: Gains and Losses, and Loss Limitations: the chapters, practice questions, and a simulation
---

## Real losses that you can't deduct (hook)

```screen
# Real losses that __@ti1 you can never deduct__
cards h=220
- @k1 ![land-deal] A sale to a relative ;; Even __@k1b at a fair price__
- @k2 ![car] Something you use ;; Such as __@k2b your car__
- @k3 ![honey] A hobby ;; Even if you __@k3b sell things__
--- @mcw
# One spouse sells, and __@ti2 the other one buys__
svg h=360
<road y="66" from="370" to="690" data-at="a2" />
<road y="66" from="890" to="1210" data-at="a2" />
<g data-at="a1"><icon name="user" x="250" y="30" size="76" /><text x="250" y="190" text-anchor="middle" font-weight="500">One spouse</text><text class="ax" x="250" y="242" text-anchor="middle" hl="a1b">Sells the stock at a loss</text></g>
<g data-at="a2"><icon name="landmark" x="790" y="30" size="76" /><text x="790" y="190" text-anchor="middle" font-weight="500" hl="a2b">The stock exchange</text><text class="ax" x="790" y="242" text-anchor="middle">Strangers, at the market price</text></g>
<g data-at="a3"><icon name="user" x="1330" y="30" size="76" class="green" /><text x="1330" y="190" text-anchor="middle" font-weight="500">The other spouse</text><text class="ax" x="1330" y="242" text-anchor="middle">Buys the same stock</text></g>
small McWilliams v. Commissioner, U.S. Supreme Court, 1947
--- @crt
# The Supreme Court __@ti3 said no__
[left 40]
image courthouse 1:1 w=480
[right]
big @q "__@q1=line* an absolute prohibition__"
list plain
- @w1 The price __@w1b was fair__
- @w2 They __@w2b sold to strangers__
- @w3 But __@w3b* the family__ still had the same stock
small McWilliams v. Commissioner, 1947
```

Some losses are real, but [ti1] you can never deduct them. [k1] One kind comes from a sale to a relative, even [k1b] at a fair price. [k2] One comes from things that you use, such as [k2b] your car. [k3] And one comes from a hobby, even if [k3b] you sell things and spend real money. [mcw] The first kind once went to the Supreme Court. [a1] A man was looking after his own money, and his wife's. He told his broker to [a1b] sell a stock for one of them, [a3] and [ti2] to buy the same number of shares for the other. [a2] It all went through [a2b] the stock exchange. Then they deducted the losses. [crt] In 1947, the Supreme Court [ti3] said no. [q] It called the rule [q1] "an absolute prohibition". [w1] The price [w1b] was fair, [w2] and they [w2b] sold to strangers. [w3] But in the end, [w3b] the family still had the same stock. [title] In this video, we'll see [family] who counts as a relative, [resale] what the buyer can do with your loss, and [prices] three prices for the same land. We'll [exchange] compare that with a wash sale. Then we'll look at [personal] things you use yourself, [hobby] a hobby that loses money, and [motive] how to tell a hobby from a business.

## Who counts as a relative (family)

```screen
# Bea sells land __@ti1 to her brother__
[left 40]
image land-deal 1:1 w=520 | @bea Bea
[right]
list plain
- @p1 Bea paid __@p1b $50,000__ for it
- @p2 Gus pays her __@p2b $30,000__, a fair price
- @p3 So she has lost __@p3b $20,000__
- @p4 She deducts __@p4b=yellow* nothing__
--- @tree
# Who is __@ti2 a related party__?
svg h=480
<path d="M840 104V205M840 285V390M530 285V390M885 245H1095M1185 245H1395M530 205V155H840M335 60H795" fill="none" stroke="var(--line)" stroke-width="4" />
<g data-at="me"><icon name="user" x="840" y="217" size="56" /><text x="796" y="259" text-anchor="end" font-weight="500">Bea</text></g>
<g data-at="up"><icon name="users" x="840" y="32" size="56" class="green" /><text x="900" y="74" hl="upb">Parents, grandparents</text></g>
<g data-at="dn"><icon name="users" x="840" y="402" size="56" class="green" /><text x="900" y="444" hl="dnb">Children, grandchildren</text></g>
<g data-at="sd"><icon name="user" x="530" y="217" size="56" class="green" /><text x="490" y="259" text-anchor="end" hl="sdb">Brothers, sisters</text></g>
<g data-at="sp"><icon name="user" x="1140" y="217" size="56" class="green" /><text x="1140" y="325" text-anchor="middle" hl="spb">Husband</text></g>
<g data-at="il"><icon name="user" x="1440" y="217" size="56" class="gray" /><text x="1440" y="325" text-anchor="middle" hl="ilb=yellow">His brother</text></g>
<g data-at="fr"><icon name="user" x="290" y="32" size="56" class="gray" /><text class="ax" x="250" y="74" text-anchor="end">Aunts, uncles</text></g>
<g data-at="fr2"><icon name="user" x="530" y="402" size="56" class="gray" /><text class="ax" x="490" y="444" text-anchor="end">Nieces, nephews</text></g>
--- @inlaw
# A sale to an in-law __@ti5 counts__
table Bea sells the land for $30,000 | To Gus | To her husband's brother
- @ab1 Her loss | $20,000 | $20,000
- (total) @ab2 She deducts | ((@ab2b=black $0)) | @ab3 ((@ab3b $20,000))
text @ab4 The buyer is different, and __@ab4b nothing else is__
--- @comp
# __@ti3 A company__ can be related, too
stack max=100 Bea owns 60% of a corporation
- @c1 green 60 __@c1b 60%__ ;; Related
- (hatch) 40 40% ;; A stranger's
stack max=100 Bea owns 50% of a corporation
- @c2 gray 50 __@c2b=yellow 50%__ ;; Not related
- (hatch) 50 50% ;; A stranger's
text @c3 It takes __@c3b* more than 50%__
--- @gain
# This rule __@ti4 only stops losses__, too
table Bea sells to Gus | On her tax return
- @g1 At __@g1a a loss__ | @g1c __@g1b=yellow Nothing to deduct__
- @g2 At __@g2a a gain__ | @g2c __@g2b She is taxed on it__
```

This is [bea] Bea, and her brother, Gus. She bought some land as an investment, [p1] and paid [p1b] $50,000. [p2] Now it's worth only [p2b] $30,000, and that's what [ti1] Gus pays her for it. [p3] It's a fair price, and she's lost [p3b] $20,000. [p4] But she deducts [p4b] nothing, because he's her brother. [tree] So who is [ti2] a related party? [me] Start with Bea. [up] Go up, to her [upb] parents and grandparents. [dn] Go down, to her [dnb] children and grandchildren. [sd] Go to the side, to her [sdb] brothers and sisters. [sp] And add [spb] her husband. [il] But his brother is only an in-law, and [ilb] in-laws don't count. [fr] Aunts and uncles don't, either, [fr2] and neither do nieces, nephews, or cousins. [inlaw] So look at two sales. [ab1] Bea sells the land for $30,000 each time, and loses $20,000. [ab2] When Gus buys it, she deducts [ab2b] nothing. [ab3] But when her husband's brother buys it, she can deduct [ab3b] all of it. [ab4] It's the same land, at the same price, and [ab4b] only the buyer is different, so [ti5] her loss counts. [comp] [ti3] A company can be related, too. [c1] If Bea owns [c1b] 60% of a corporation, and sells it her land at a loss, she can't deduct that. It's mostly a sale to herself. [c2] If she owns exactly [c2b] 50%, and a stranger owns the rest, she can. [c3] The law says [c3b] more than 50%. [gain] And like the rule for wash sales, this one [ti4] only stops losses. [g1] If Bea sells to Gus at [g1a] a loss, [g1c] she has [g1b] nothing to deduct. [g2] If she sells to him at [g2a] a gain, [g2c] she's [g2b] taxed on it, as always.

## What Gus can do with her loss (resale)

```screen
# Later, Gus __@ti1 sells to a stranger__
[left 40]
image gus-sells 60:49 w=520 | @gus Gus
[right]
table The same land |
- @r1 Gus gets | ((@r1b=black $60,000))
- @r2 His basis: what he paid | ((@r2b=black (30,000)))
- (total) @r4 His gain | ((@r4b $30,000))
--- @cost
# His basis is __@ti2 what he paid__
buckets h=210
- @s1 ![gift] A gift from Bea
  - @s1 For a gain, he would // __@s1b use her basis__
- @s2 ![cash] A sale from Bea
  - @s2 He has __@s2b* a cost of his own__
  - @s3 Her $50,000 __@s3b=yellow does not carry over__
--- @use
# But __@ti3 her loss__ can cancel his gain
stack @use max=30000 Gus has __@u4 a gain__ of $30,000
- @u1 (hatch) 20000 __@u1b $20,000__ ;; Canceled by Bea's loss
- @u2 green 10000 __@u2b $10,000__ ;; Taxed
text @u3 Bea lost the money, and __@u3b* Gus gets the benefit__
```

Now it's [gus] Gus's land. A few years later, he [ti1] sells it to a stranger, [r1] and gets [r1b] $60,000. [r2] His basis is the [r2b] $30,000 that he paid, [r4] so his gain is [r4b] $30,000. [cost] Why isn't his basis $50,000, like Bea's? [s1] With a gift, he'd [s1b] use her basis for a gain. [s2] But he bought the land, so [ti2] his basis is [s2b] his own cost. [s3] Her $50,000 [s3b] doesn't carry over to him. [use] There's one thing that he does get from Bea, and it's [ti3] her loss. [u1] He can use [u1b] her $20,000 against his gain. [u2] So he's taxed on only [u2b] $10,000. [u3] It's a little strange, because Bea lost the money, and [u3b] Gus gets the benefit. But it only works for him, and only against [u4] a gain on this land.

## Three prices for the land (prices)

```screen
# At $45,000, her loss covers __@ti1 the whole gain__
[left 40]
image farmland 1:1 w=480
[right]
table What Gus reports |
- @v1 $45,000 - $30,000 | ((@v1b=black $15,000))
- @v2 Bea's loss | ((@v2b (15,000)))
- (total) @v3 His gain | ((@v3b $0))
text @v4 The other __@v4b=yellow $5,000__ of her loss is gone
--- @low
# At $25,000, there is __@ti2 no gain to cancel__
table What Gus reports |
- @x1 Gus gets | ((@x1+0.4=black $25,000))
- @x2 His basis | ((@x2b=black (30,000)))
- (total) @x3 His own loss | ((@x3b $5,000))
text @xg And all of Bea's loss, __@xgb=yellow the whole $20,000__, is gone
--- @mist
# Do not put her loss __@ti6 into his basis__
table Gus gets $25,000 | Right | Wrong
- @x4 His basis | $30,000 | ((@x4b=black $50,000))
- (total) @x5 His loss | $5,000 | __@x5b=yellow $25,000__
text @x6 Bea's loss can never __@x6b create a loss__ for him, or add to one
--- @line
# All three prices, __@ti3 on one line__
svg h=560
<g data-at="z1"><text x="250" y="36" text-anchor="middle" font-weight="500">$25,000</text></g><pointer from="250 62" to="250 128" class="dark" data-at="z1+0.4" bend="0" />
<g data-at="z2"><text x="790" y="36" text-anchor="middle" font-weight="500">$45,000</text></g><pointer from="790 62" to="790 128" class="gray" data-at="z2+0.4" bend="0" />
<g data-at="z3"><text x="1330" y="36" text-anchor="middle" font-weight="500">$60,000</text></g><pointer from="1330 62" to="1330 128" class="green" data-at="z3+0.4" bend="0" />
<bar x="0" y="150" width="500" class="dark" /><bar x="554" y="150" width="472" class="hatch" /><bar x="1080" y="150" width="500" class="green" />
<g data-at="y1"><text x="527" y="282" text-anchor="middle" font-weight="500" ring="y1b">$30,000</text><text class="ax" x="527" y="336" text-anchor="middle">Gus paid</text></g>
<g data-at="y2"><text x="1053" y="282" text-anchor="middle" font-weight="500" ring="y2b">$50,000</text><text class="ax" x="1053" y="336" text-anchor="middle">Bea paid</text></g>
<g data-at="z1+0.3"><text x="0" y="450" font-weight="500" hl="z1b*">A $5,000 loss</text></g>
<g data-at="z2+0.3"><text x="554" y="450" font-weight="500" hl="z2b=yellow*">No gain, no loss</text></g>
<g data-at="z3+0.3"><text x="1080" y="450" font-weight="500" hl="z3b*">A $10,000 gain</text></g>
```

What if Gus gets less than that? Say it's $45,000. [v1] Now his gain is only [v1b] $15,000. [v2] He uses [v2b] $15,000 of Bea's loss, and that covers [ti1] the whole gain. [v3] So he reports [v3b] nothing. [v4] And the other [v4b] $5,000 of her loss is gone. [low] Now say that he gets [x1] $25,000. That's less than he paid, so there's [ti2] no gain to cancel. [x2] His basis is [x2b] $30,000, [x3] and he has a loss of his own, [x3b] $5,000. He can deduct that. [xg] But this time, all of Bea's loss, [xgb] the whole $20,000, is gone. [mist] The mistake is to put her loss [ti6] into his basis. [x4] That would make it [x4b] $50,000. [x5] Then you'd get a loss of [x5b] $25,000. [x6] Her loss can never [x6b] create a loss for him, or make one bigger. [line] So put everything [ti3] on one line. [y1] Gus paid [y1b] $30,000, [y2] and Bea paid [y2b] $50,000. [z1] Below what Gus paid, [z1b] he has a loss. [z3] Above what Bea paid, [z3b] he has a gain. [z2] And in between, there's [z2b] nothing to report. It's a quick way to check your answer.

## Is it a wash sale, or a relative? (exchange)

```screen
# Both rules stop a loss, but __@ti1 it goes to different places__
buckets h=200
- @m1 ![shares] A wash sale
  - @m1 __@m1b You__ buy the same stock back
  - @m2 The loss goes into __@m2b* your new shares__
- @m3 ![land-deal] A sale to a relative
  - @m3 __@m3b Somebody else__ owns it now
  - @m4 The loss can only cancel __@m4b* their gain__
--- @who
# Sold on an exchange? Ask __@ti2 who bought the same stock__
table Who bought it | Your loss
- @n1 Only strangers | @n1b __@n1c Counts__
- @n2 You, within 30 days | @n2b __@n2c Goes into your new shares__
- @n3 Your husband or wife, at the same time | @n3b __@n3c=yellow Does not count__
```

This is easy to mix up with a wash sale, so let's compare them. [ti1] Both rules stop a loss, but the loss goes to different places. [m1] In a wash sale, [m1b] you buy the same stock back. [m2] The loss goes into [m2b] your own new shares, so you can still get it later. [m3] When you sell to a relative, [m3b] somebody else owns it. [m4] And the loss can only cancel [m4b] a gain of theirs. [who] So when stock is sold on an exchange, [ti2] ask who bought the same stock. [n1] If it was only strangers, [n1b] your loss [n1c] counts. [n2] If you bought it yourself, within 30 days, [n2b] it's a wash sale, and the loss [n2c] goes into your new shares. [n3] And if your husband or wife bought it, at the same time that you sold, [n3b] the loss [n3c] doesn't count. That's what the Supreme Court said.

## Things you use yourself (personal)

```screen
# What do you __@ti1 own just to use__?
cards h=200
- @h1 ![house] __@h1b Your home__
- @h2 ![car] __@h2b Your car__
- @h3 ![armchair] __@h3b Your furniture__
text @h4 Sell any of them at a loss, and __@h4b=yellow* you cannot deduct it__
--- @sold
# Bea sells her car, and __@ti2 her old guitar__
[left 36]
image guitar 1:1 w=460
[right]
table | Her car | Her guitar
- @j1 She got | $9,000 | @j4 $4,000
- @j2 She paid | (24,000) | @j5 (1,000)
- (total) @j3 In all | ((@j3b=black ($15,000))) | @j6 ((@j6b $3,000))
--- @side
# The law counts __@ti3 one side only__
stack max=15000 Her car
- @l1 (hatch) 15000 $15,000 lost ;; __@l1b=yellow She deducts nothing__
stack max=15000 Her guitar
- @l2 green 3000 $3,000 gain ;; __@l2b Taxed__
text @l3 The loss on the car __@l3b=yellow* cannot cancel__ the gain on the guitar
--- @why
# It depends on __@ti4 why you own it__
buckets h=200
- @o1 ![car] To use it
  - @o1 A gain __@o1b is taxed__
  - @o2 A loss __@o2b=yellow does not count__
- @o3 ![share-price] As an investment
  - @o3 A gain __@o3b is taxed__
  - @o4 A loss __@o4b* counts__
```

The second kind of loss is simpler. It's on anything that you [ti1] own just to use. [h1] That's [h1b] your home, [h2] or [h2b] your car, [h3] or [h3b] your furniture. [h4] If you sell one of them for less than you paid, [h4b] you can't deduct the loss. [sold] Say Bea sells two of her own things this year. [j1] She gets $9,000 for her car, [j2] and she paid $24,000, [j3] so she's lost [j3b] $15,000. She drove it for years, and that's what the money was for. [j4] She also gets $4,000 for [ti2] an old guitar. [j5] She paid $1,000 for it, [j6] so that's a gain of [j6b] $3,000. [side] And here, the law only counts [ti3] one side. [l1] On the car, [l1b] she deducts nothing, this year or any other. [l2] On the guitar, [l2b] she's taxed on all $3,000. [l3] And she [l3b] can't use one to cancel the other, even though she sold them both in the same year. [why] So what matters is [ti4] why you own something. [o1] If you own it to use it, a gain [o1b] is taxed, apart from the special rule for a home, [o2] and a loss [o2b] doesn't count. [o3] If it's an investment, such as stock, a gain [o3b] is taxed, [o4] and a loss [o4b] counts, too.

## A hobby that loses money (hobby)

```screen
# Bea keeps bees, and __@ti1 sells the honey__
[left 40]
image honey 1:1 w=520
[right]
table Bea's honey this year |
- @q2 Sales | ((@q2b=black $6,000))
- @q3 What the honey cost to make | (2,000)
- @q4 Market fees, gas, and ads | (5,000)
- (total) @q5 What she really lost | ((@q5b ($1,000)))
--- @two
# On her return, __@ti2 it matters what it is__
table | A business | A hobby
- @s4 Sales | $6,000 | @s5 ((@s5b=black $6,000))
- @s6 What the honey cost to make | (2,000) | @s7 ((@s7b=black (2,000)))
- @s8 Market fees, gas, and ads | (5,000) | @s9 __@s9b=yellow Nothing__
- (total) @t1 On her tax return | ((@t1b=black ($1,000))) | @t2 ((@t2b $4,000))
--- @worse
# She lost $1,000, and she is taxed on __@ti3 $4,000__
[left 40]
image market-stall 1:1 w=500
[right]
list plain
- @e1 The cost of the honey comes off // __@e1b* before there is any income__
- @e2 Everything else is // __@e2b=yellow* not deductible at all__
- @e3 Before 2018, __@e3b some of it was__
```

The third kind is a hobby. Bea keeps bees, and [ti1] she sells the honey. [q2] This year, she sold [q2b] $6,000 of it. [q3] It cost her $2,000 to make, [q4] and she spent another $5,000 on market fees, gas, and ads. [q5] So she's really lost [q5b] $1,000. [two] What goes on her tax return? [ti2] It matters what it is. [s4] If it's a business, the sales count, [s6] the cost of the honey counts, [s8] and so does everything else. [t1] So she has a loss of [t1b] $1,000. [s5] If it's a hobby, the [s5b] $6,000 is still income. [s7] She subtracts [s7b] what the honey cost. [s9] But for the fees, the gas, and the ads, she gets [s9b] nothing. [t2] So a hobby puts [t2b] $4,000 on her return. [worse] Think about that. She lost $1,000, and she's taxed on [ti3] $4,000. [e1] The cost of the honey comes off [e1b] before there's any income, so it isn't a deduction. [e2] Everything else is a deduction, and a hobby [e2b] doesn't get any. [e3] Before 2018, [e3b] some of it was deductible, if you itemized. Now that's gone, permanently.

## Is it a hobby or a business? (motive)

```screen
# Is she __@ti1 trying to make a profit__?
timeline 0..5 pad=30
- @f1 span green 0..1 Profit
- @f0 span gray 1..2 Loss
- @f1+0.4 span green 2..3 Profit
- @f1+0.8 span green 3..4 Profit
- @f0+0.4 span gray 4..5 Loss
list plain
- @f2 A profit in __@f2b* 3 of the last 5 years__: presumed to be a business
- @f3 For horses, __@f3b 2 of the last 7__
--- @pre
# But that is __@ti2 only a presumption__
[left 40]
image scale 1:1 w=460
[right]
list plain
- @i1 If she has the 3 years, // the IRS __@i1b can still argue__
- @i2 If she does not, // she __@i2b can still prove__ that she is trying
--- @horses
# A couple in Illinois __@ti3 bred horses__
[left 40]
image horses 1:1 w=500
[right]
list plain
- @aa They had losses in __@aab 15 of 16 years__
- @bb For 2003 to 2005 alone, they deducted // __@bbb about $430,000__ of them
- @cc The court said it was __@ccb=yellow* not a business__
small Estate of Stuller v. United States, // federal appeals court in Chicago, 2016
--- @years
# In 16 years, __@ti4 one small profit__
blocks 16 ;; 1994 | 2009
- @dd gray 3
- @ee green 1
- @ff gray 12
text @ee In 1997, they made __@eeb $1,500__
small Estate of Stuller v. United States, 2016
--- @saw
# What was __@ti6 missing__?
[left 40]
image magnifier 1:1 w=460
[right]
list plain
- @m5 The records __@m5b were poor__
- @m6 The losses went on, // and __@m6b not much changed__
small Estate of Stuller v. United States, 2016
--- @fac
# Nine factors, and __@ti5 no single one decides__
buckets h=190
- @gg ![ledger] More like a business
  - @gg __@ggb Good records__
  - @hh Time, and __@hhb real skill__
  - @ii __@iib Changes__, when it loses money
- @jj ![musician] More like a hobby
  - @jj Mostly __@jjb=yellow for fun__
  - @kk Years of losses, and // __@kkb=yellow other income__ to use them on
```

So how do you know which one it is? You ask if she's really [ti1] trying to make a profit. There's a shortcut for that. [f0] Look at the last five years. [f1] Say that Bea made a profit in three of them. [f2] With [f2b] 3 out of 5, the law presumes that it's a business. [f3] For horses, it's [f3b] 2 of the last 7. [pre] But it's [ti2] only a presumption. That's where the law starts, and either side can prove it wrong. [i1] If she has the three years, the IRS [i1b] can still argue that it's a hobby. [i2] And if she doesn't have them, she [i2b] can still prove that she's trying. [horses] Here's a real case. A couple in Illinois [ti3] bred horses, [aa] and they lost money in [aab] 15 of 16 years. [bb] For 2003 to 2005 alone, they deducted [bbb] about $430,000 of losses. [cc] In 2016, a federal court of appeals agreed with the IRS that it was [ccb] not a business. [years] Look at the record, year by year. [dd] There were three years of losses, [ee] then a profit of [eeb] $1,500, [ff] and then twelve more years of losses. In all that time, [ti4] one small profit. [saw] It's not only the losses, though. Something was [ti6] missing. [m5] The records [m5b] were poor. [m6] And as the losses went on, [m6b] not much changed in how things were done. [fac] So what do you look at? The regulations list nine factors, and [ti5] no single one decides. [gg] It's more like a business when there are [ggb] good records, [hh] when somebody puts in the time and has [hhb] real skill, [ii] and when they [iib] change something, because it's losing money. [jj] It's more like a hobby when it's mostly [jjb] for fun, [kk] and when the losses go on for years, against [kkb] a lot of other income.

## All three on one screen (recap)

```screen
# Which losses never count?
recap
- @ra :users: Sold to a relative | No deduction, __@rab=yellow* even at a fair price__
- @rb :git-fork: Who is related | Up, down, to the side, a spouse, // or a company, over __@rbb* 50%__
- @rc :arrow-right-left: Then the buyer sells | Your loss can only __@rcb* cancel a gain__
- @rd :car: Something you use | A gain is taxed, and __@rdb=yellow* a loss is not deducted__
- @re :shopping-basket: A hobby | Taxed on __@reb* sales, less the cost__ of the goods
- @rf :chart-column: Hobby or business? | A profit in __@rfb* 3 of 5 years__
```

Here's the whole thing. [ra] When you sell to a relative, there's no deduction, [rab] even at a fair price. [rb] That means up, down, to the side, your spouse, or a company that you own [rbb] more than half of. [rc] When the buyer sells, your loss can only [rcb] cancel a gain. [rd] On something that you use, a gain is taxed, and [rdb] a loss isn't deducted. [re] With a hobby, you're taxed on [reb] the sales, less the cost of the goods. [rf] And a profit in [rfb] 3 of the last 5 years points to a business.

## Where to go next (outro)

[links] So when you see a loss, don't start with the amount. Ask who bought it, and why the seller owned it. [next] In the next video, somebody buys the same stock three times, and then sells only part of it. So which shares did they sell?
