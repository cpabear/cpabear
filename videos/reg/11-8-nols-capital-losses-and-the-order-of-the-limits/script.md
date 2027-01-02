---
number: 11.8
title: NOLs, capital losses, // and the order of the limits
subtitle: The same year can give the wrong tax in the wrong order
bear: hourglass
voice: Tegan
spoken: shine
links: C Corporation: the chapter, its practice questions, and a simulation
strip: Income | Gift | Dividends | Old loss
---

## A loss for another year (hook)

```screen
# A loss can __@ti1 help in another year__
[left 40]
image dry-spell 1:1 w=520
[right]
big @h1 A net operating loss, or __@h1b* NOL__
list plain
- @h2 The deductions are __@h2b more than the income__
- @h3 The loss comes off // __@h3b* a later year's income__
- @h4 So it is worth __@h4b real money__
--- @ub
# Uber has __@ti2 two piles__ of old losses
logo uber
svg h=400
<g data-at="u1"><bar x="0" y="0" width="16" class="gray" /><text x="50" y="52" ring="u1b=black">$43 million</text></g><g data-at="u1"><text class="ax" x="50" y="118">Starts to expire in 2031</text></g>
<g data-at="u2" data-fx="sweep"><bar x="0" y="190" width="1520" class="green" /></g><g data-at="u2"><text x="0" y="318" ring="u2b">$4.1 billion</text></g><g data-at="u2"><text class="ax" x="0" y="384">Does not expire</text></g>
text @u3 "...an __@u3b=line unlimited carryover period__"
small Uber, Form 10-K for 2025: federal losses, December 31, 2025
--- @lw
# Why two? __@ti3 The law changed__
[left 38]
image government 1:1 w=460
[right]
list plain
- @l1 A loss from before 2018 // has __@l1b its own rules__
- @l2 A loss from after 2017 // has __@l2b* newer ones__
```

When a company loses money, it usually owes no income tax for that year. But the loss can also [ti1] help in another year. [h1] It's called a net operating loss, or [h1b] NOL. [h2] The deductions were [h2b] more than the income. [h3] And the loss can come off [h3b] a later year's income, [h4] so it's worth [h4b] real money. [ub] Take Uber. It has [ti2] two piles of them. [u1] At the end of 2025, [u1b] $43 million of its federal losses had an end date. They start to expire in 2031. [u2] The other pile was [u2b] $4.1 billion, [u3] and those losses have, in its words, [u3b] an unlimited carryover period. [lw] Why two? Because [ti3] the law changed. [l1] A loss from before 2018 has [l1b] its own rules, [l2] and a loss from after 2017 has [l2b] newer ones. [title] In this video, we'll see [piles] the old and the newer kind of operating loss, and then [capital] a capital loss, which is different. Then we'll take one company [first] through one year, step by step, with [gift] a gift, [drd] a dividend, and [nol] an old loss. We'll see [wrong] what the wrong order does, and [lossyear] a year that ends in a new loss.

## Old losses and newer losses (piles)

```screen
# The year of the loss __@ti1* decides its rules__
table A loss from | Before 2018 | After 2017
- @p1 Goes back | 2 years | ((@p1b=black No))
- @p2 Goes forward | 20 years | ((@p2b With no end))
- @p3 Can take off | 100% of income | __@p3b=yellow* 80% of income__
text @p4 There are __@p4b a few narrow exceptions__ to the rule on going back
--- @ln
# The older ones __@ti6=yellow can expire__
timeline pad=0 2015..2040 h=430
- @ln1 2015 w=300 __@ln1b 2015__ ;; A loss
- @ln2 span gray 2015.6..2035.6 __@ln2b=yellow 20 years__
- @ln3 2035.6 w=300 __@ln3b=yellow 2035__ ;; The last year for it
- @ln4 2024 ^ w=300 __@ln4b 2024__ ;; A newer loss does not end
--- @br
# Bear Co. makes umbrellas, and __@ti2=yellow lost $300,000__
[left 40]
image wet-street 1:1 w=520
[right]
list plain
- @b1 2024 was __@b1b a dry year__ ;; A net operating loss of $300,000
- @b2 In 2025, __@b2b it rained__ ;; Taxable income of $200,000
--- @c5
# In 2025, it still __@ti3 pays some tax__
stack max=200000 Bear Co.'s income in 2025: $200,000
- @c1 green 160000 __@c1b $160,000__ ;; 80%: the old loss takes it off
- @c2 gray 40000 __@c2b=yellow $40,000__ ;; Taxed
eq @c3 $300,000 - $160,000 | @c4 = ((@c4b $140,000)) for later
--- @gz
# What if you have __@ti4 both kinds__?
[left 38]
image two-kinds 1:1 w=460
[right]
big @g0 Grizzly Inc. has // __@g0b $100,000 of income__
list plain
- @g1 __@g1b $20,000__ is left from a loss in 2015
- @g2 __@g2b $300,000__ is left from a loss in 2022
- @g3 Which one goes first?
--- @gt
# The older loss goes first, __@ti5* in full__
table Grizzly Inc., 2026 | Amount
- @t1 Taxable income before old losses | ((@t1b=black $100,000))
- @t2 The loss from 2015, all of it | ((@t2b (20,000)))
- @t3 What is left | ((@t3b=black $80,000))
- @t4 The loss from 2022, 80% of $80,000 | ((@t4b (64,000)))
- (total) @t5 Taxable income | ((@t5b $16,000))
```

So the year of the loss [ti1] decides its rules. Look at losses from before 2018, and losses from after 2017. [p1] The older ones could go back two years. The newer ones [p1b] can't, [p4] with [p4b] a few narrow exceptions. [p2] Going forward, the older ones last for 20 years, and the newer ones [p2b] don't end. [p3] But here's the price. An older loss can take off all of your income. A newer one can only take off [p3b] 80% of it. [ln] So the older ones [ti6] can expire. [ln1] A loss from [ln1b] 2015 [ln2] has [ln2b] 20 years, [ln3] so the last year for it is [ln3b] 2035. [ln4] A loss from [ln4b] 2024 doesn't end. [br] Now meet our company. Bear makes umbrellas. [b1] 2024 was [b1b] a dry year, and Bear [ti2] lost $300,000. [b2] In 2025, [b2b] it rained, and Bear had $200,000 of income. [c5] So how much of the old loss could it use? [c1] 80% of the income, which is [c1b] $160,000. [c2] It still [ti3] paid tax on the other [c2b] $40,000. [c3] And that leaves [c4] [c4b] $140,000 of the loss. Keep that number for 2026. [gz] First, though, what if a company has [ti4] both kinds? Take Grizzly, [g0] with [g0b] $100,000 of income. [g1] It has [g1b] $20,000 left from 2015, [g2] and [g2b] $300,000 from 2022. [g3] Which one goes first? [gt] The older one does, and it comes off [ti5] in full. [t1] So start with [t1b] $100,000, [t2] and take off [t2b] $20,000. [t3] That leaves [t3b] $80,000. [t4] The newer loss gets 80% of that, not 80% of the whole, so it's [t4b] $64,000. [t5] And Grizzly is taxed on [t5b] $16,000.

## A capital loss is different (capital)

```screen
# Capital losses only offset __@ti1* capital gains__
buckets h=200
- @k1 ![shop] A net operating loss
  - @k1 From __@k1b running the business__
  - @k1c Comes off income
- @k2 ![share-drop] A net capital loss
  - @k2 From __@k2b selling stock__, for example
  - @k3 Comes off capital gains only
  - @k4 Not even __@k4b=yellow $3,000__ // against other income
--- @az
# Amazon had __@ti2 billions of income__, and still had these
logo amazon
svg h=400
<g data-at="z2" data-fx="sweep"><bar x="0" y="0" width="1520" class="gray" /></g><g data-at="z2"><text x="0" y="128" ring="z2b=black">$11.2 billion</text></g><g data-at="z2"><text class="ax" x="0" y="194">U.S. income before income taxes, 2018</text></g>
<g data-at="z1"><bar x="0" y="256" width="35" class="green" /><text x="70" y="300" ring="z1b">$261 million</text></g><g data-at="z1"><text class="ax" x="70" y="364">Capital losses, carried forward</text></g>
text @z3 The tax rule: only __@z3b* a capital gain__ can use them
small Both amounts: Amazon, Form 10-K for 2018 (the losses are federal)
--- @bc
# Bear Co. sold some stock __@ti3 at a loss__
table Bear Co., 2026 | Amount
- @e2 Capital gains | ((@e2b=black $10,000))
- @e1 Capital losses | ((@e1b=black (35,000)))
- (total) @e3 Net capital loss | ((@e3b $(25,000)))
text @e4 In 2026, it deducts __@e4b=yellow* none of the $25,000__
--- @tl
# First it goes __@ti4* back three years__, then forward
timeline pad=0 2023..2032 h=430
- @y1 year gray 2023..2024 2023
- @y1 year gray 2024..2025 2024
- @y1 year gray 2025..2026 2025
- @y0 year gray 2026..2027 2026
- @y3 year gray 2027..2032 2027 to 2031
- @y0 2026.8 w=300 __@y0b $25,000__ ;; The loss
- @y2 2023.8 w=300 __@y2b $15,000 used__ ;; Gains in 2023
- @y3 span green 2027..2032 __@y3b* $10,000, for five years__
text @y4 When it is carried, it is always __@y4b* a short-term loss__
```

Now for a loss of a different kind. [k1] An operating loss comes from [k1b] running the business, [k1c] and it comes off income. [k2] A capital loss comes from selling something like [k2b] stock. [k3] And a corporation can only use it against [ti1] capital gains. [k4] A person can take up to $3,000 of it against other income. A corporation [k4b] can't take even that. [az] Here's how that can look. In 2018, Amazon had [ti2] billions of dollars of income: [z2] [z2b] $11.2 billion in the United States, before taxes. [z1] And it was still holding [z1b] about $261 million of capital losses. [z3] Under the rule that we just saw, they have to wait for [z3b] a capital gain. [bc] Now back to Bear. In 2026, it sold some stock [ti3] at a loss. [e2] It had [e2b] $10,000 of capital gains, [e1] and [e1b] $35,000 of capital losses. [e3] That's a net capital loss of [e3b] $25,000, [e4] and this year, it deducts [e4b] none of it. [tl] So where does the [y0] [y0b] $25,000 go? [y1] First, it has to go [ti4] back three years, to the earliest one first. [y2] Bear had gains of [y2b] $15,000 in 2023, and none in 2024 or 2025. [y3] The [y3b] $10,000 that's left goes forward for five years. [y4] And once it's carried, it's always [y4b] a short-term loss.

## Step one: the income (first)

```screen
# It is 2026, and __@ti1 a lot is happening__
cards h=200
- @f1 ![shares] __@f1b $40,000__ // of dividends
- @f2 ![donation-jar] __@f2b $30,000__ // given to a charity
- @f3 ![hourglass] __@f3b $140,000__ // left of the old loss
text @f4 The __@f4b* order__ of the steps changes the answer
--- @s0
# Start with income __@ti2 before all the limits__
[left 40]
image umbrella-bench 1:1 w=500
[right]
table Bear Co., 2026 | Amount
- @s1 Gross profit | ((@s1b=black $800,000))
- @s2 Operating expenses | ((@s2b=black (500,000)))
- @s3 Dividends that it received | ((@s3b=black 40,000))
- (total) @s4 Income | ((@s4b $340,000))
strip done 1 @s4 $340,000
```

Now let's work through Bear's year, and [ti1] there's a lot in it. [f1] It received [f1b] $40,000 of dividends. [f2] It gave [f2b] $30,000 to a charity. [f3] And it still has [f3b] $140,000 of that old loss. [f4] Each of those has a limit, and [f4b] the order changes the answer. [s0] Step one is the income. [s1] Bear has [s1b] $800,000 of gross profit, [s2] less [s2b] $500,000 of expenses, [s3] plus the dividends, [s3b] $40,000. [s4] That's [s4b] $340,000, [ti2] before all the limits. The capital loss isn't in there.

## Step two: the gift (gift)

```screen
strip 2
# The gift is limited by __@ti1 a smaller income__
text @g0 A floor of __@g0b 1%__, and a cap of __@g0c 10%__. Of which income?
bridge h=300 $
- @g1 (start) Income | ((@g1b=black 340000))
- @g2 Old loss | ((@g2b=black -140000))
- @g3 (total) For the gift | ((@g3b 200000))
text @g4 The old loss comes out __@g4b* only to measure the gift__
--- @h0
# It deducts __@ti2 everything between__ the floor and the cap
strip done 2 @h4 $18,000 off
table Bear Co.'s gift of $30,000 | Amount
- @h1 The cap, 10% of $200,000 | ((@h1b=black $20,000))
- @h2 Less the floor, 1% of $200,000 | ((@h2b=black (2,000)))
- (total) @h4 What it deducts | ((@h4b $18,000))
text @h5 The gift went over the cap, so __@h5b* $12,000 carries forward__
--- @lg
# Now go back to __@ti3 the whole income__
[left 40]
image library-gift 1:1 w=520
[right]
eq @l1 $340,000 - $18,000 | @l2 = ((@l2b $322,000))
text @l3 The old loss is __@l3b not off yet__
```

Step two is the gift. [g0] It has a floor of [g0b] 1%, and a cap of [g0c] 10%. But of which income? [ti1] A smaller one. [g1] Take the [g1b] $340,000, [g2] and take out the old loss, [g2b] $140,000. [g3] That leaves [g3b] $200,000 for the gift. [g4] We're not deducting the old loss yet. It comes out [g4b] only to measure the gift. [h0] [h1] So the cap is [h1b] $20,000, [h2] and the floor is [h2b] $2,000. [h4] Bear gave more than the cap, so it deducts [ti2] everything between them, and that's [h4b] $18,000. [h5] The other [h5b] $12,000 carries forward. [lg] Now go back to [ti3] the whole income. [l1] $340,000, less $18,000, [l2] is [l2b] $322,000. [l3] The old loss [l3b] isn't off yet.

## Step three: the dividends (drd)

```screen
strip 3
# The deduction for dividends comes __@ti1* after the gift__
[left 38]
image stake 1:1 w=460
[right]
list plain
- @d1 The dividends-received deduction, // or __@d1b DRD__
- @d2 Bear Co. owns 10% of that company, // so it can deduct __@d2b* 50%__
- @d3 50% of $40,000 is __@d3b $20,000__
--- @lm
# Is it __@ti2 under the limit__?
columns h=330 max=175000 $
- @m1 gray The limit: 50% of $322,000 | ((@m1b=black 161000))
- @m2 green The deduction | ((@m2b 20000))
strip done 3 @m2 $20,000 off
eq @m3 $322,000 - $20,000 | @m4 = ((@m4b $302,000))
```

Step three is the dividends. [d1] They get the [d1b] dividends-received deduction, and it comes [ti1] after the gift. [d2] Bear owns 10% of the company that paid it, so it can deduct [d2b] 50%. [d3] Half of $40,000 is [d3b] $20,000. [lm] Is that [ti2] under the limit? [m1] The limit is 50% of the income after the gift, and that's [m1b] $161,000. [m2] So yes, the whole [m2b] $20,000 is deductible. [m3] And now Bear is down to [m4] [m4b] $302,000.

## Step four: the old loss (nol)

```screen
strip 4
# The old loss is __@ti1* last__
table Bear Co.'s loss from 2024 | Amount
- @n1 The limit, 80% of $302,000 | ((@n1b=black $241,600))
- @n2 What is left of the loss | ((@n2b=black $140,000))
- (total) @n3 What it deducts | ((@n3b $140,000))
strip done 4 @n3 $140,000 off
--- @wh
# Here is __@ti2 the whole year__
bridge h=400 $
- @w1 (start) Income | ((@w1b=black 340000))
- @w2 Gift | ((@w2b=black -18000))
- @w3 DRD | ((@w3b=black -20000))
- @w4 Old loss | ((@w4b=black -140000))
- @w5 (total) Taxable income | ((@w5b 162000))
eq @w6 21% × $162,000 | @w7 = ((@w7b $34,020)) of tax
strip done 4
--- @cy
strip off
# Two amounts __@ti5 go on to 2027__
cards h=200
- @cy1 ![donation-jar] __@cy1b $12,000__ of the gift ;; For five years
- @cy2 ![share-drop] __@cy2b $10,000__ of capital loss ;; For five years
- @cy3 ![hourglass] __@cy3b=yellow Nothing__ of the old loss ;; It is all used
--- @bg
# What if the old loss were __@ti3 $400,000__?
table With no gift in 2026 | Bear Co.
- @x1 Income after the DRD | ((@x1b=black $320,000))
- @x2 The old loss, 80% of that | ((@x2b (256,000)))
- (total) @x3 Taxable income | ((@x3b $64,000))
text @x4 The other __@x4b* $144,000__ carries forward
--- @sw
# With a gift too, __@ti4 each one needs the other__
[left 38]
image laptop 1:1 w=460
[right]
list plain
- @v1 The gift's limit needs __@v1b the old loss__
- @v2 The 80% limit needs __@v2b the gift__
- @v3 So they are __@v3b solved together__, // by tax software
```

Step four is the old loss, and it's [ti1] last. [n1] It can take off up to 80% of what's left, and that's [n1b] $241,600. [n2] But Bear only has [n2b] $140,000, [n3] so it uses [n3b] all of it. [wh] Here's [ti2] the whole year. [w1] Bear started with [w1b] $340,000. [w2] The gift took off [w2b] $18,000, [w3] the DRD took off [w3b] $20,000, [w4] and the old loss took off [w4b] $140,000. [w5] Its taxable income is [w5b] $162,000. [w6] At 21%, the tax is [w7] [w7b] $34,020. [cy] What does Bear [ti5] take into 2027? [cy1] It has [cy1b] $12,000 of the gift, [cy2] and [cy2b] $10,000 of the capital loss. [cy3] There's [cy3b] nothing left of the old loss. [bg] The 80% limit didn't matter this time. But what if the old loss were [ti3] $400,000? To keep it simple, say that there's no gift. [x1] After the dividends, Bear has [x1b] $320,000. [x2] The old loss can take off 80% of that, [x2b] $256,000, [x3] and Bear is taxed on [x3b] $64,000. [x4] The other [x4b] $144,000 waits. [sw] And with a gift as well, [ti4] each one needs the other. [v1] The gift's limit depends on [v1b] the old loss that you deduct. [v2] And the 80% limit depends on [v2b] the gift. [v3] So they're [v3b] solved together, and that's a job for tax software.

## What the wrong order does (wrong)

```screen
# What does __@ti1 the wrong order__ do?
[left 40]
image sock-on-shoe 1:1 w=520
[right]
big @o0 Bear Co. should be taxed on // __@o0b* $162,000__
text @o1 Now make __@o1b=yellow three mistakes__, one at a time
--- @ms
# One: the gift is measured on __@ti2=yellow too much__
table Bear Co. | Right | Wrong
- @r1 Income for the gift | $200,000 | ((@r1a=black $340,000))
- @r1h The floor, 1% of that | 2,000 | ((@r1i=black 3,400))
- @r1c The gift that it deducts | 18,000 | ((@r1d=black 26,600))
- (total) @r1e Taxable income | $162,000 | ((@r1b $153,400))
text @r1f That is __@r1g=yellow $8,600 too low__
--- @r2
# Two: the DRD comes off __@ti3=yellow too early__
[left 38]
image shares 1:1 w=460
[right]
list plain
- @r2a The gift is measured on __@r2b $180,000__
- @r2c It deducts __@r2d $16,200__, not $18,000
- @r2e Taxable income is __@r2f $163,800__
text @r2g That is __@r2h=yellow $1,800 too high__
--- @r3
# Three: __@ti4=yellow 80% of the wrong thing__
stack max=150000 The old loss, $140,000
- @r3a green 112000 __@r3b $112,000__ ;; 80% of the loss
- @r3c (hatch) 28000 $28,000 ;; Left out
text @r3e Taxable income is $190,000, which is __@r3f=yellow $28,000 too high__
text @r4 The 80% is a share of __@r4b* the income__, not of the loss
```

So what does [ti1] the wrong order do? Your socks go on before your shoes, and here the order matters, too. [o0] The right answer was [o0b] $162,000. [o1] Now let's make [o1b] three mistakes, one at a time. [ms] First, measure the gift on [r1] [r1a] the whole $340,000. That's [ti2] too much income, and now all $30,000 is under the cap. [r1h] Only the floor comes off, [r1i] $3,400, [r1c] so the gift comes out at [r1d] $26,600. [r1e] Then taxable income is [r1b] $153,400, [r1f] and that's [r1g] $8,600 too low. [r2] Second, take the DRD off [ti3] too early. [r2a] Now the gift is measured on only [r2b] $180,000, [r2c] so it's [r2d] $16,200. [r2e] And taxable income is [r2f] $163,800, [r2g] which is [r2h] $1,800 too high. [r3] And third, take [ti4] 80% of the wrong thing. [r3a] 80% of the old loss is [r3b] $112,000. [r3c] That leaves out $28,000. [r3e] So taxable income is $190,000, and that's [r3f] $28,000 too high. [r4] The 80% is a share of [r4b] the income, not of the loss. On the exam, watch for all three.

## A year that ends in a new loss (lossyear)

```screen
# 2027 is __@ti1 dry again__
[left 40]
image dry-field 1:1 w=520
[right]
table Bear Co., 2027 | Amount
- @q2 Dividends, from a 10% stake | ((@q2b=black $60,000))
- @q1 Its umbrella business | ((@q1b=black (90,000)))
- (total) @q3 Before the gift and the DRD | ((@q3b $(30,000)))
--- @nl
# How big is __@ti2 the new NOL__?
bridge h=400 min=-90000 $
- @j0 (start) Before the DRD | ((@j0b=black -30000))
- @j1 The DRD, in full | ((@j1b=black -30000))
- @j2! (total) New NOL | ((@j2b -60000))
text @j3 The DRD makes the loss bigger, so __@j3b* it has no limit__
--- @no
# Two things __@ti3=yellow never make an NOL bigger__
buckets h=200
- @a1 ![donation-jar] A gift
  - @a1 With a loss, the cap is __@a1b zero__
  - @a2 So it __@a2b* carries forward__
- @a3 ![share-drop] A net capital loss
  - @a3 Only against __@a3b capital gains__
  - @a4 Goes back and forward // __@a4b* by its own rules__
```

One more year. In 2027, it's [ti1] dry again. [q2] Bear receives [q2b] $60,000 of dividends, [q1] but its umbrellas lose [q1b] $90,000. [q3] So before the gift and the dividend deduction, it has [q3b] a loss of $30,000. [nl] How big is [ti2] the new NOL? [j0] Start with [j0b] that $30,000. [j1] Half of the dividends is another [j1b] $30,000, [j3] and because the year ends in a loss, that deduction [j3b] has no limit. [j2] So the new NOL is [j2b] $60,000. [no] But [ti3] two things never make it bigger. [a1] One is a gift. The cap is 10% of income, and with a loss, that's [a1b] zero. [a2] So the whole gift [a2b] carries forward. [a3] The other is a capital loss. It only comes off [a3b] capital gains, [a4] so it goes back and forward [a4b] by its own rules.

## The order to remember (recap)

```screen
# The order, __@ti1* top to bottom__
recap
- @i1 :list: Income | @i1b __@i1c* Before__ the gift, the DRD, // and the old loss
- @i2 :gift: The gift | @i2b Measured __@i2c* after an old loss__
- @i3 :chart-pie: The dividends | @i3b Limited __@i3c* after the gift__
- @i4 :hourglass: The old loss | @i4b Up to __@i4c* 80% of what is left__
- @i5 :trending-down: A capital loss | @i5b Back 3, forward 5, // __@i5c* only against gains__
```

So here's the order. [i1] Start with the income [i1b] [i1c] before the gift, the DRD, and the old loss come off. [i2] Then the gift, [i2b] and you measure it [i2c] after an old loss comes out. [i3] Then the dividends, [i3b] with a limit that's worked out [i3c] after the gift. [i4] And last, the old loss, [i4b] up to [i4c] 80% of what's left, if it's from after 2017. [i5] A capital loss stays apart. [i5b] It goes back three years, then forward five, and it's [i5c] only for gains. [ti1] Top to bottom, every time.

## Where to go next (outro)

[links] Each limit is a percentage of some income. So before you multiply, ask which income it is. [next] In the next video, we'll look at three expenses that the tax law cuts: pay, bad debts, and interest. [date] Before you go, write down the one thing you want to remember.
