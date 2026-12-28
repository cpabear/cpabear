---
number: 6.3
title: Inherited property
subtitle: The value at death becomes the basis, with one big exception
bear: lantern
voice: Rob
spoken: shine
links: Determination of Basis: the chapter, practice questions, and a simulation
---

## What dying does to basis (hook)

```screen
# If you inherit it, your basis is __@ti1 its value at death__
[left 38]
image will 1:1 w=480
[right]
big @wh What was it worth, __@wh2* on the day they died?__
list plain
- @no1 What they paid __@no1b=yellow does not matter__
- @no2 The gain that built up __@no2b is never taxed__
--- @ap
# Say that your grandmother __@ti2 bought Apple__
logo apple
[left 38]
image old-computer 1:1 w=480
[right]
text "Apple went public on __@q1=line December 12, 1980__ // at __@q2=line $22.00 per share__."
list plain
- @hun She bought 100 shares, for __@hun2 $2,200__
- @nev And __@nev2 she never sold one__
small Apple Investor Relations
--- @sp
# One share became __@ti3 224 shares__
logo apple
timeline 1980..2026 pad=70
- @sp 1980 1980 ;; She buys
- @s1 1987 1987 ;; 2 for 1
- @s2 2000 2000 ;; 2 for 1
- @s3 2005 2005 ;; 2 for 1
- @s4 2014 2014 ;; 7 for 1
- @s5 2020 2020 ;; 4 for 1
eq @mul 2 × 2 × 2 × 7 × 4 | @mul+0.4 = ((@mul2 224))
text @wor Her 22,400 shares, at about $330 each: __@wor2 about $7.4 million__
small The splits: Apple Investor Relations. The price: about what Apple paid // for its own shares in September 2026 (Form 10-K, fiscal 2026)
--- @cmp
# The gain __@ti4* disappears__
logo apple
table | If she sells them | If you inherit them
- @cmp Sold for | $7.4 million | $7.4 million
- @bs Basis | ((@bs1=black $2,200)) | ((@bs2 $7.4 million))
- (total) @gn Taxable gain | __@gn1=yellow* About $7.4 million__ | ((@gn2 $0))
text @et Estate tax is __@et2 a separate question__
```

If somebody leaves you property when they die, [ti1] your basis is its value at death. So the first thing to ask is, [wh] what was it worth [wh2] on the day they died? [no1] What they paid for it [no1b] doesn't matter anymore. [no2] And the gain that built up while they had it [no2b] is never taxed. [ap] How big can that be? Take Apple. It went public [q1] in December 1980, [q2] at $22 a share. Say that your grandmother [ti2] bought some that day. [hun] She got 100 shares, for [hun2] $2,200, [nev] and [nev2] she never sold one. [sp] Since then, Apple has split its stock five times. [s1] It was two for one in 1987, [s2] in 2000, [s3] and again in 2005. [s4] It was seven for one in 2014, [s5] and four for one in 2020. [mul] Multiply those, and [ti3] every share became [mul2] 224. [wor] In September 2026, all of hers together were worth [wor2] about $7.4 million. [cmp] What if she sells them? [bs] Her basis is still [bs1] $2,200, [gn] so [gn1] nearly all of it is taxed. But if you inherit them, your basis is [bs2] $7.4 million. You can sell them the next day, and your gain is [gn2] zero. For income tax, that gain has just [ti4] disappeared. [et] Estate tax is [et2] a separate question. [title] In this video, we'll follow one family. We'll see [step] how a basis goes up, [forget] what else you can forget, [down] how it can go down, and [alt] when you use a different date. Then there's [ird] the big exception, [pair] what happens when a couple owned something together, and at the end, we'll go through [all] everything that one man left.

## The step-up (step)

```screen
# Otis leaves his shares to __@ti1 his granddaughter__
[left 40]
image otis-ruby 1:1 w=520 | @otis Otis | @ruby Ruby
[right]
list plain
- @pd Otis paid __@pd2 $20,000__ for them
- @wr They are worth __@wr2 $90,000__ when he dies
- @ss Ruby sells them for __@ss2 $95,000__
--- @bar
# How much of the $95,000 is __@ti2 her gain__?
stack max=95000 Ruby's price: $95,000
- @p1 gray 20000 __@p1b=black $20,000__ ;; What Otis paid
- @p2 (hatch) 70000 __@p2b=yellow $70,000__ ;; Growth while he had them: never taxed
- @p3 green 5000 $5,000 ;; Her gain
eq @eq $95,000 - $90,000 | @eq+0.4 = ((@eq2 $5,000))
text @su It is called __@su2* a step-up in basis__, and it is not income to her
--- @gf
# What if he had __@ti3 given them to her__ instead?
stack @gf max=95000 She inherits them
- @gf gray 90000 __@g0 $90,000__ ;; Her basis
- @gf green 5000 $5,000 ;; Gain
stack @g1 max=95000 He gives them to her while he is alive
- @g1 gray 20000 __@g1b=black $20,000__ ;; Her basis
- @g2 green 75000 __@g2b=yellow $75,000__ ;; Gain
text @g3 Only __@g3b* the timing__ is different
```

[otis] Meet Otis, and [ruby] [ti1] his granddaughter, Ruby. [pd] Years ago, Otis paid [pd2] $20,000 for some shares of Panda Industries. [wr] On the day he dies, they're worth [wr2] $90,000, and he leaves them to Ruby. [ss] A few months later, she sells them for [ss2] $95,000. [bar] So what's [ti2] her gain? Take her price apart. [p1] The first [p1b] $20,000 is what Otis paid. [p2] Then the shares grew by [p2b] $70,000 while he owned them, and that part is never taxed, to him or to her. [p3] Only the last piece came after he died. [eq] Her basis is $90,000, so her gain is [eq2] $5,000. [su] That jump in basis is called [su2] a step-up, and it isn't income to her, either. [gf] What if he'd [ti3] given her the shares while he was alive? [g0] There's no step-up on a gift. [g1] Her basis would be the same as his, [g1b] $20,000, [g2] and her gain would be [g2b] $75,000. [g3] It's the same shares, and the same price. The only difference is [g3b] the timing.

## Two more things to forget (forget)

```screen
# The gain is __@ti1 always long-term__
timeline 0..12 pad=60
- @h1 0 March ;; Otis buys
- @h2 3 June ;; Otis dies
- @h3 5 August ;; Ruby sells
- @h4 12 March ;; One year
- @h1 span gray 0..3 Otis
- @h2+0.3 span green 3..5 Ruby
text @h5 It does not matter __@h5b* how long anybody owned them__
--- @dep
# His __@ti2 depreciation__ is wiped out, too
[left 38]
image rental 1:1 w=480
[right]
table A rental house, without its land |
- @n1 What Otis paid | $200,000
- @n2 What he deducted | (140,000)
- (total) @n3 His basis | ((@n3b=black $60,000))
- @n4 Worth when he dies | $300,000
- (total) @n5 Ruby's basis | ((@n5b $300,000))
text @n6 She can __@n6b depreciate it all over again__
```

You can also forget how long Otis had the shares. [h1] Say that he only bought them in March. [h2] He died in June, [h3] and Ruby sold them in August. [h4] So nobody had them for a year. It's still long-term. With inherited property, it's [ti1] always long-term, [h5] and it doesn't matter [h5b] how long anybody owned it. [dep] And you can forget [ti2] his depreciation. Say that Otis also had a rental house. [n1] He paid $200,000 for it, not counting the land, [n2] and over the years, he deducted $140,000. [n3] So his own basis was down to [n3b] $60,000. [n4] When he dies, the house is worth $300,000. [n5] So Ruby's basis is [n5b] $300,000. It's as if she'd just bought it at that price, [n6] and if she keeps renting it out, she can [n6b] depreciate it all over again.

## When the value has dropped (down)

```screen
# A basis can __@ti1 step down__, too
columns h=450 $
- @c1 What he paid | 50000
- @c2 green Worth when he dies | 30000
text @c3 Ruby's basis is __@c3b* $30,000__
--- @gone
# So who deducts __@ti2 the $20,000__?
[left 38]
image share-drop 1:1 w=480
[right]
list plain
- @x1 Otis? __@x1b=yellow He never sold them__
- @x2 Ruby? __@x2b=yellow She never lost it__
- @x3 So the loss __@x3b=yellow* is gone for good__
--- @adv
# What should he do __@ti3 while he is alive__?
buckets h=210
- @a1 ![share-drop] __@a1b Worth less__ than he paid
  - @a2 He __@a2b* sells them himself__
  - @a3 He __@a3b deducts the loss__
  - @a4 He can leave Ruby the cash
- @b1 ![share-price] __@b1b Worth more__ than he paid
  - @b2 He __@b2b* keeps them__
  - @b3 Ruby __@b3b gets the step-up__
```

It works the other way, too. Otis also has shares of Polar. [c1] He paid $50,000 for them, [c2] and on the day he dies, they're worth only $30,000. [c3] So Ruby's basis is [c3b] $30,000. That's [ti1] a step-down. [gone] Then who gets to deduct [ti2] the $20,000 that he lost? [x1] It isn't Otis, because [x1b] he never sold the shares. [x2] It isn't Ruby, either. The drop came [x2b] before they were hers. [x3] So that loss [x3b] is gone for good. [adv] That tells you what he should do [ti3] while he's alive. [a1] If something is [a1b] worth less than he paid, [a2] he should [a2b] sell it himself. [a3] Then [a3b] he can deduct the loss, [a4] and leave Ruby the cash. [b1] If it's [b1b] worth more than he paid, [b2] he might [b2b] keep it, [b3] so that Ruby [b3b] gets the step-up.

## The other date (alt)

```screen
# There is __@ti1 one other date__ you can use
[left 38]
image calendar 1:1 w=480
[right]
big @av __@av+0.4* The alternate valuation date__
list plain
- @six It is __@six2 six months after__ the death
- @ex The __@ex2 executor__ decides, not Ruby ;; The executor runs the estate
--- @cond
# It has to lower __@ti2 two things__
fork
- @q1 Is the estate __@q1b worth less__ // on the later date? | @q2 No > Use the day of death
- @q2 Is there __@q2b less estate tax__? | @q3 No > Use the day of death
- @q3 (end) The executor may choose the later date
--- @why
# Why does it have to lower __@ti3 the tax__?
[left 38]
image weigh-dates 1:1 w=480
[right]
list plain
- @w1 Ruby wants __@w1b a high basis__
- @w2 Without the rule, everybody // would pick __@w2b=yellow the better day__
- @w3 If the estate owes no tax, // __@w3b* it is the day of death__
--- @tl
# The shares can __@ti4 leave the estate early__
chart h=560 x=0..6 y=60000..100000:10000 $ xt="0 Day of death, 2 Month 2, 4 Month 4, 6 Month 6"
- @d0 (ring@d0b) dot dark 0,90000 at=0.45,95000 ;; $90,000
- @l1 line green 0,90000 4,84000 dur=1.6
- @d4+0.3 (ring@d4b) dot green 4,84000 at=4.35,89500 ;; $84,000
- @d4! arrow 2.6,73500 4,84000 ;; Ruby gets them
- @d6 line gray 4,84000 6,78000 dur=1.2
- @d6b (ring@d6b) dot gray 6,78000 at=5.75,72500 ;; $78,000
--- @b0
# So her basis depends on __@ti4b the executor__
[left 38]
image lawyer 1:1 w=480
[right]
table Ruby's basis |
- @b0 The executor does nothing | ((@b0b=black $90,000))
- @b4 The executor chooses the later date | ((@b4b $84,000))
text @b5 It is __@b5b=yellow never $78,000__
text @b6 The later date becomes // __@b6b* the day they left the estate__
--- @whole
# It is __@ti5 all or nothing__
[left 40]
image estate 1:1 w=520
[right]
list plain
- @e1 One choice covers __@e1b* everything he left__
- @e2 Nobody can use the day of death // for the house, and __@e2b=yellow the later date // for the shares__
```

Normally, you use the day of death. But [ti1] there's one other date, and it's called [av] the alternate valuation date. [six] It's [six2] six months after the death. [ex] It's up to the [ex2] executor, the person who runs the estate. [cond] And the executor can only choose it if it lowers [ti2] two things. [q1] Is the estate [q1b] worth less on that day? [q2] And is there [q2b] less estate tax to pay? [q3] It has to be a yes to both. [why] Why does it have to lower [ti3] the tax? [w1] Well, Ruby wants [w1b] a high basis. [w2] Without this rule, every family would just pick [w2b] whichever day was better for them. [w3] So when an estate is too small to owe any estate tax, [w3b] it's always the day of death. [tl] Now watch what happens when something [ti4] leaves the estate early. [d0] On the day Otis dies, the Panda shares are worth [d0b] $90,000. [l1] But this time, the price starts to fall. [d4] The executor hands them to Ruby in month four, when they're worth [d4b] $84,000. [d6] By month six, they're down to [d6b] $78,000. [b0] So now her basis depends on [ti4b] the executor. If the executor does nothing, her basis is [b0b] $90,000. [b4] If the executor chose the later date, it's [b4b] $84,000. [b5] It's [b5b] never $78,000, because the shares were gone by then. [b6] When something is handed out or sold before the six months are up, its later date becomes [b6b] that day. [whole] And the choice is [ti5] all or nothing. [e1] It covers [e1b] everything he left. [e2] So nobody can use the day of death for the house, and [e2b] the later date for the shares.

## The big exception: his own income (ird)

```screen
# For his IRA, her basis is __@ti1=yellow* zero__
[left 38]
image piggybank 1:1 w=480
[right]
table | The shares | The IRA
- @i1 Worth | $90,000 | $90,000
- @i2 Ruby's basis | ((@i2b=black $90,000)) | ((@i2c $0))
- @i3 Her income if she // takes the cash | ((@i3b=black $0)) | ((@i3c $90,000))
small @ira An IRA is an individual retirement account
--- @why
# Why is __@ti2 an IRA__ different?
cards h=260
- @y1 ![shares] The shares ;; He bought them with money // that __@y1b had been taxed__
- @y2 ![piggybank] The IRA ;; That money was __@y2b=yellow* never taxed__
text @y3 So somebody still __@y3b has to pay the tax__
--- @nm
# Some of what he leaves is __@ti3 still income__
cards h=230
- @k1 ![piggybank] __@k1b An IRA or a 401(k)__ ;; The traditional kind
- @k2 ![check] __@k2b His last paycheck__ ;; It came after he died
- @k3 ![contract] __@k3b Money owed to him__ ;; For land that he sold
text @k4 The law calls it __@k4b* income in respect of a decedent__
--- @tax
# Ruby pays the tax __@ti4 as the money comes in__
[left 38]
image tax-return 1:1 w=480
[right]
list plain
- @t1 It is __@t1b the same kind of income__ // that it would have been for him
- @t2 If the estate paid __@t2b estate tax__ on it, // she can __@t2c* deduct that part of the tax__
```

Now for the big exception. Otis also leaves Ruby his IRA, [ira] his individual retirement account. [i1] There's $90,000 in it, the same as the shares. [i2] Her basis in the shares was [i2b] $90,000. But for the IRA, it's [ti1] [i2c] zero. [i3] So if she sells the shares for what they're worth, she has [i3b] no income. If she takes the money out of the IRA, she's taxed on [i3c] all $90,000. [why] Why is [ti2] an IRA different? [y1] He bought the shares with money that [y1b] he'd already paid tax on. [y2] But the money in a traditional IRA was [y2b] never taxed. He got a deduction when he put it in. [y3] So somebody still [y3b] has to pay the tax, when it comes out. [nm] It's the same with anything that's [ti3] still his income. [k1] That's [k1b] an IRA or a 401(k). [k2] It's [k2b] his last paycheck, if it came after he died. [k3] And say he'd sold some land, and the buyer was still paying for it. [k3b] The gain in those payments counts, too. [k4] The law calls this [k4b] income in respect of a decedent. [tax] Ruby pays the tax [ti4] as the money comes in. [t1] And it's [t1b] the same kind of income that it would've been for him. [t2] She does get one break. If the estate had to pay [t2b] estate tax on it, she can [t2c] deduct that part of the tax.

## A cabin that a couple owned together (pair)

```screen
# Otis owned a cabin __@ti1 with his wife__
[left 40]
image cabin-couple 1:1 w=500 up=60 | @oti Otis | @pearl Pearl
[right]
list plain
- @co They paid __@co2 $160,000__
- @wo It is worth __@wo2 $400,000__ when he dies
- @hers They were joint owners, // so now __@hers2 it is all hers__
--- @half
# Only __@ti2 his half__ steps up
stack max=400000 What they paid
- @half gray 80000 $80,000 ;; Pearl's half
- @half gray 80000 $80,000 ;; Otis's half
stack @h1 max=400000 Pearl's basis now: __@sum $280,000__
- @h1 gray 80000 __@h1b=black $80,000__ ;; Her half
- @h2 green 200000 __@h2b $200,000__ ;; His half, at today's value
--- @paid
# It does not matter __@ti3 who paid for it__
[left 38]
image cabin 1:1 w=480
[right]
list plain
- @r1 Say that Pearl paid __@r1b the whole price__
- @r2 Half of it is __@r2b* still treated as his__
- @r3 Her basis is __@r3b still $280,000__
--- @cp
# In some states, __@ti4 both halves__ step up
columns h=400 $ stacked
- (legend) gray Pearl's half
- (legend) green Otis's half
- @c0 What they paid | 80000 | 80000
- @c1 Joint owners | 80000 | 200000
- @c2 Community property | 200000 | 200000
text @c3 Her basis is __@c3b* the whole $400,000__, so at that price, she has __@c4 no gain__
```

[oti] Otis also owned a cabin by a lake [ti1] with his wife, [pearl] Pearl. [co] They'd paid [co2] $160,000 for it, [wo] and it's worth [wo2] $400,000 when he dies. [hers] They owned it as joint owners, so now [hers2] it's all hers. [half] What's her basis? Think of it as two halves. [h1] Pearl's half was hers all along. She didn't inherit it, so its basis stays at [h1b] $80,000. [h2] [ti2] His half does come from him, so it steps up to half of today's value, [h2b] $200,000. Together, that's [sum] $280,000. [paid] And between a husband and wife, it doesn't matter [ti3] who paid for it. [r1] Even if Pearl had paid [r1b] the whole price, [r2] half of the cabin is [r2b] still treated as his, [r3] so [r3b] nothing changes. [cp] But some states are different, like California, Texas, and Arizona. [c0] There, a couple can own something as community property. [c1] So for joint owners, one half steps up. [c2] With community property, [ti4] both halves do, even the half that was always hers. [c3] Then Pearl's basis is [c3b] the whole $400,000. If she sells the cabin at that price, she has [c4] no gain at all.

## Everything that Otis left (all)

```screen
# Now do it for __@ti1 everything he left__
table | What he paid | Worth at death | New basis
- @a Shares of Panda Industries | $20,000 | $90,000 | ((@a1 $90,000))
- @b Shares of Polar Inc. | 50,000 | 30,000 | ((@b1 30,000))
- @c The rental house | 200,000 | 300,000 | ((@c1 300,000))
--- @d
# Two of them __@ti1b need more care__
table | Worth at death | New basis
- @d His IRA | $90,000 | ((@d1=black $0))
- @e Pearl's cabin, as joint owners | 400,000 | ((@e1 280,000))
- @e2 Pearl's cabin, as community property | 400,000 | ((@e3 400,000))
--- @col
# What he paid is __@ti2 mostly a distraction__
[left 38]
image cover-column 1:1 w=480
[right]
list plain
- @o1 For most things, __@o1b=yellow you never use it__
- @o2 You need it for __@o2b* the half she already owned__
- @o3 So read __@o3b who owned what__, first
```

Let's go through [ti1] everything he left, one thing at a time. [a] The Panda shares take their value on the day he died, [a1] $90,000. [b] So do the Polar shares, and that's lower than what he paid, [b1] $30,000. [c] And so does the rental house, [c1] $300,000. [d] The last two [ti1b] need more care. The IRA is [d1] zero, because nobody's been taxed on it yet. [e] And Pearl's cabin depends on how they owned it. It's [e1] $280,000 if they were joint owners, [e2] and [e3] $400,000 if it was community property. [col] An exam question will nearly always tell you what he paid, but [ti2] it's mostly a distraction. [o1] For most things, [o1b] you never use it. [o2] You only need it for [o2b] the half that she already owned. [o3] So before you do any math, find out [o3b] who owned what.

## The whole thing on one screen (recap)

```screen
# What was it worth __@ti1 on the day they died__?
recap
- @r1 :house: Most property | Its value __@r1b* at death__
- @r2 :trending-down: It has lost value | The basis __@r2b* goes down__, too
- @r3 :clock: Holding period | __@r3b* Always long-term__
- @r4 :calendar: The later date | It has to lower __@r4b* the estate and its tax__
- @r5 :piggy-bank: An IRA, a last paycheck | __@r5b=yellow* Zero__, and taxed as it comes in
- @r6 :users: Owned by a couple | __@r6b* His half__, or both in some states
```

So here's the whole thing. [ti1] [r1] Use the value [r1b] at death, [r2] even when that makes the basis [r2b] go down. [r3] The gain is [r3b] always long-term. [r4] You can use a later date, if it [r4b] lowers the estate and the estate tax. [r5] An IRA or a last paycheck has a basis of [r5b] zero. [r6] And for a couple, [r6b] his half steps up, or both halves do in a community property state.

## Where to go next (outro)

So what somebody sells while they're alive, and what they keep, can change their family's tax by a lot. [links] The full chapter is free on cpabear.com, along with practice questions, and a simulation with property that was bought, given, and inherited. [next] In the next video, somebody sells her shares at a loss, buys them right back, and finds out that the loss has to wait. [date] See you there.
