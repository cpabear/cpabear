---
number: 10.5
title: The built-in // gains tax
subtitle: Old gain, and a five-year wait
bear: chart
voice: Gillian
spoken: shine
links: Tax Planning for S Corporations: the chapter, its practice questions, and a simulation
---

## A bill she didn't expect (hook)

```screen
# An S corporation usually __@h0 pays no income tax__
[left 38]
image old-shell-new-coat 1:1 w=460
[right]
big @h1 Opal owns all of Koala Inc.
list plain
- @h2 It was a C corporation for years
- @h3 It became an S corporation __@h3b* on January 1, 2027__
- @h4 Now its income goes __@h4b on her own return__
--- @sa
# But this sale __@s0=yellow taxed the company__
[left 38]
image empty-lot 1:1 w=460
[right]
table Koala Inc. sells land | 2029
- @s1 The price | @s1b $400,000
- @s2 What it cost | @s2b $100,000
- (total) @s3 The company's own tax | @s3b ((@s3c=black $50,400))
text @s4 This is __@s4b the built-in gains tax__
```

An S corporation usually [h0] pays no income tax. But if it used to be a C corporation, it can owe one: the built-in gains tax. Here's how that happens. [h1] Opal owns all of Koala now. [h2] It was a C corporation for years, [h3] and it became an S corporation [h3b] on January 1, 2027. [h4] So now, its income goes [h4b] on her own return. [sa] Then, in 2029, Koala sells some land [s1] [s1b] for $400,000. [s2] It had cost [s2b] $100,000. [s3] And [s0] the company gets a tax bill of its own, [s3b] for [s3c] $50,400. [s4] That's [s4b] the built-in gains tax. [title] In this video, we'll see [line] where the old gain came from, [cost] and what the sale costs. Then we'll see [wait] what Opal saves by waiting, [limit] the most that can be taxed, [income] and what a bad year does. And we'll see [losses] how old losses help, [counts] what else gets taxed, [proof] and how to prove the number.

## Where the gain came from (line)

```screen
# The land grew on __@l0 both sides of the line__
chart h=480 x=2018..2033 y=0..500000:100000 $ xt="2018 Bought in 2018, 2027 January 2027, 2032 January 2032" right=70
- @old area green 2029,100000 2029,340000 2029.5,340000 2029.5,100000 at=2029.75,225000 ;; $240,000 // before
- @new area dark 2029,346000 2029,400000 2029.5,400000 2029.5,346000 at=2029.75,355000 ;; $60,000 // after
- @price line dark 2018,100000 2027,340000 2029,400000
- @buy dot dark 2018,100000 at=2018.3,55000 ;; $100,000
- @cut dot dark 2027,340000 at=2024.4,360000 ;; $340,000
- @sold dot dark 2029,400000 at=2026.75,435000 ;; $400,000
text @gg The whole gain is __@gg2 $300,000__
--- @wy
# Without this tax, __@w0=yellow it would be too easy__
[left 38]
image sells-and-stays 1:1 w=460
[right]
list plain
- @w1 On Monday, a company __@w1b becomes an S corporation__
- @w2 On Tuesday, it __@w2b sells everything__
- @w3 And the corporate tax __@w3b=yellow* is gone__
--- @fi
# So the law watches the old gain __@v0 for five years__
timeline 2027..2032 pad=150 w=330
- @v1 2027 January 1, 2027 ;; First day as an S corporation
- @v3 2029 2029 ;; The land is sold
- @v2 2032 January 1, 2032 ;; The five years are over
- @v2 span green 2027..2032 Old gain is taxed at __@v4 21%__
text @v5 Always an S corporation? Then there is __@v5b* no old gain to tax__
```

Start with the price of the land. [price] Koala bought it in 2018, [buy] for $100,000, and it kept going up. [cut] On January 1, 2027, the first day as an S corporation, it was worth $340,000. [sold] And in 2029, it sold for $400,000. [gg] So the whole gain is [gg2] $300,000. But look at [l0] when it happened. [old] $240,000 of it was there on that first day. It was already built in. [new] Only $60,000 came after. [wy] Why does that matter? Well, without this tax, [w0] it would be too easy. [w1] On Monday, a company [w1b] becomes an S corporation. [w2] On Tuesday, it [w2b] sells everything. [w3] And the corporate tax [w3b] is gone. [fi] So the law watches the old gain [v0] for five years. [v1] They start on the first day as an S corporation, [v2] and they end five years later. [v3] If Koala sells inside them, it pays the corporate rate, [v4] 21%, on the part that was built in. [v5] But if a company has always been an S corporation, [v5b] it has no old gain, so it doesn't owe this tax.

## What the sale costs (cost)

```screen
# The company pays __@a0 on the smaller gain__
table The land | Gain
- @a1 On the sale: $400,000 - $100,000 | @a1b $300,000
- @a2 On the first day: $340,000 - $100,000 | @a2b __@a2c* $240,000__
eq @a3 $240,000 | @a4 × 21% | @a5 = ((@a5b $50,400))
--- @op
# Then the whole gain __@b0 goes to Opal__
table Opal's own return | Amount
- @b1 Gain on the land | @b1b $300,000
- @b2 The company's tax, as a loss | @b2b __@b2c* (50,400)__
- (total) @b3 What she is taxed on | @b3b $249,600
- @b4 Her tax, at 20% | @b4b ((@b4c $49,920))
--- @tw
# Two taxes __@c0=yellow take a third of it__
stack max=300000 The $300,000 of gain
- @c1 dark 50400 $50,400 ;; @c1 Koala Inc.'s tax
- @c2 gray 49920 $49,920 ;; @c2 Opal's tax
- @c3 green 199680 $199,680 ;; @c3 What is left
text @c4 Both taxes come to __@c4b=yellow* $100,320__
```

So here's the bill. Koala pays [a0] on the smaller of two gains. [a1] One is the gain on the sale, [a1b] $300,000. [a2] The other is the gain on that first day, [a2b] and that's [a2c] $240,000. So we use the smaller one. [a3] $240,000, [a4] times 21%, [a5] is [a5b] $50,400. [op] But it isn't over. The whole gain still [b0] goes to Opal. [b1] She reports [b1b] $300,000. [b2] The tax that Koala paid comes to her, too, [b2b] as [b2c] a loss. [b3] So she's taxed on [b3b] $249,600. [b4] Say that her rate is 20%. That's [b4b] [b4c] $49,920. [tw] Now put both taxes together. [c1] Koala pays $50,400, [c2] and Opal pays about the same. [c3] $199,680 is left. [c4] So the two taxes come to [c4b] $100,320, and that's [c0] a third of the gain.

## What she saves by waiting (wait)

```screen
# What if she waits __@d0 until January 1, 2032?__
table The same price, $400,000 | Sold in 2029 | Sold in 2032
- @d1 Koala Inc.'s tax | @d1b $50,400 | @d1c __@d1d* $0__
- @d2 Opal's tax, at 20% | @d2b 49,920 | @d2c 60,000
- (total) @d3 Both taxes | @d3b $100,320 | @d3c $60,000
text @d4 Waiting saves ((@d4b $40,320))
--- @ri
# But waiting __@e0=yellow is not free__
[left 38]
image hourglass 1:1 w=440
[right]
list plain
- @e1 The price __@e1b=yellow* could fall__
- @e2 And she __@e2b=yellow* needs the cash now__
- @e3 So first, sell something __@e3b with little old gain__
- @e4 Or something __@e4b bought after the change__
```

What if she waits? [d0] The five years end on December 31, 2031. Say that Koala sells the next day, for the same price. [d1] Instead of [d1b] $50,400, [d1c] Koala owes [d1d] nothing. [d2] Opal's tax [d2b] goes up a little, [d2c] to $60,000, because there's no loss to take off. [d3] So both taxes go from [d3b] just over $100,000 [d3c] to $60,000. [d4] Waiting saves [d4b] $40,320. [ri] But waiting [e0] isn't free. [e1] The price [e1b] could fall. [e2] And maybe Opal [e2b] needs the cash now. [e3] If she does, Koala can sell something else first. It could be something [e3b] with little old gain, [e4] or something [e4b] that it bought after the change.

## The most that can be taxed (limit)

```screen
# Add up everything __@f0 from the first day__
table January 1, 2027 | Worth | Basis | Gain
- @f1 The land | $340,000 | $100,000 | @f1b $240,000
- @f2 The workshop | 230,000 | 200,000 | @f2b 30,000
- @f3 The parking lot | 60,000 | 80,000 | @f3b __@f3c=yellow* (20,000)__
- (total) @f4 All of it | $630,000 | $380,000 | @f4b ((@f4c $250,000))
text @f5 This is the limit __@f5b for all five years__
--- @ne
# The land uses up __@g0 most of the limit__
stack max=250000 The limit: $250,000
- @g1 green 240000 $240,000 ;; @g1 The land, sold in 2029
- @g2 (hatch) 10000 ;;
list plain
- @g2 Only __@g2b $10,000__ is left
- @g3 Say that it sells the workshop in 2030, __@g3b with $30,000 of old gain__
eq @g4 $10,000 | @g4b × 21% | @g5 = ((@g5b $2,100))
```

The land isn't the only thing that Koala owned that day. So make a list, with what each thing was worth [f0] on that first day. [f1] The land has [f1b] $240,000 of gain. [f2] The workshop has [f2b] $30,000. [f3] And the parking lot has gone down. It's worth [f3b] [f3c] $20,000 less than its basis. Everything else is worth just what it cost. [f4] Add it all up, [f4b] and it's [f4c] $250,000. On the exam, this is the net unrealized built-in gain. [f5] And it's the limit [f5b] for all five years together. [ne] So let's use it. [g1] The land takes up $240,000, and that's [g0] most of it. [g2] There's only [g2b] $10,000 left. [g3] Say that in 2030, Koala sells the workshop, [g3b] with its $30,000 of old gain. But it's taxed on just [g4] $10,000. [g4b] [g5] So the tax is only [g5b] $2,100.

## A year with little income (income)

```screen
# There is also a limit __@i0 for each year__
table Say the tent business has a bad 2029 | Amount
- @i1 Gain on the land | @i1b $300,000
- @i2 Loss from selling tents | @i2b __@i2c=yellow* (150,000)__
- (total) @i3 Taxable income | @i3b $150,000
text @i4 The tax stops __@i4b at the year's taxable income__
--- @ca
# The rest waits __@j0 for the next year__
stack max=240000 The old gain on the land: $240,000
- @j1 green 150000 $150,000 ;; @j1 Taxed in 2029
- @j2 gray 90000 $90,000 ;; @j2 Moves to 2030
eq @j3 $150,000 | @j3b × 21% | @j3c = ((@j3d $31,500)) for 2029
text @j4 It keeps moving __@j4b* until the five years are over__
--- @sm
# Each year, tax __@sm0 the smallest of three__
columns h=400 $
- @sm1 gray The old gain | 240000
- @sm2 green Taxable income | ((@sm2b 150000))
- @sm3 gray The limit that's left | 250000
```

There's also a limit [i0] for each year. Say that 2029 is a bad year for tents. [i1] Koala has the [i1b] $300,000 gain on the land. [i2] But it lost [i2b] [i2c] $150,000 on everything else. [i3] So its taxable income is only [i3b] $150,000. [i4] And this tax stops there. It can't be on more than [i4b] the year's taxable income, figured as if Koala were still a C corporation. [ca] So look at the $240,000 of old gain. [j1] $150,000 of it is taxed in 2029. [j3] [j3b] At 21%, [j3c] that's [j3d] $31,500. [j2] The other $90,000 [j0] moves to 2030. It counts as old gain again in that year. [j4] And it can keep moving, [j4b] until the five years are over. [sm] So each year, compare three numbers. [sm1] There's the old gain in what it sold, [sm2] the year's taxable income, [sm3] and what's left of the big limit. Koala is taxed on [sm0] the smallest one. In that bad year, [sm2b] it's the $150,000.

## Old losses can help (losses)

```screen
# The parking lot __@k0 is sold in 2029, too__
[left 38]
image parking-lot 1:1 w=460
[right]
table The parking lot | Amount
- @k1 Its basis | @k1b $80,000
- @k2 Worth on the first day | @k2b 60,000
- @k3 Sold for | @k3b 50,000
list plain
- @k4 The loss is __@k4b $30,000__
- @k5 But only __@k5b* $20,000__ of it was built in
--- @so
# Two old losses save __@m6 $16,800__
table Back to a good year | 2029
- @m1 Old gain on the land | @m1b $240,000
- @m2 Old loss on the parking lot | @m2b (20,000)
- @m3 Business loss from 2024 | @m3b (60,000)
- (total) @m4 What gets taxed | @m4b $160,000
- @m5 Tax at 21% | @m5b ((@m5c $33,600))
--- @ru
# How __@n0 old losses work__
list plain
- @n1 The parking lot has to be sold __@n1b in the same year__
- @n2 The 2024 loss __@n2b=yellow* can't go on Opal's return__
- @n3 So this tax may be __@n3b its only use__
- @n4 Old tax credits cut __@n4b the tax itself__
```

Now let's shrink that bill. Go back to a good year, with plenty of income. Koala sells the land, [k0] and it sells the parking lot in the same year. [k1] Its basis is [k1b] $80,000. [k2] On the first day, it was worth [k2b] $60,000. [k3] And it sells for [k3b] $50,000. [k4] So the loss is [k4b] $30,000. [k5] But only [k5b] $20,000 of that was there on the first day, so that's all you can use. [so] [m1] Start with the land, [m1b] $240,000. [m2] Take off [m2b] the $20,000. [m3] Koala also has a business loss from 2024, when it was a C corporation. That comes off, too, [m3b] all $60,000. [m4] So what gets taxed is [m4b] $160,000. [m5] At 21%, it's [m5b] [m5c] $33,600. That's [m6] $16,800 less, and nobody had to wait. [ru] Here's [n0] how old losses work. [n1] The parking lot has to be sold [n1b] in the same year as the land, or its loss won't help. [n2] The 2024 loss belongs to the old C corporation. It [n2b] can't go on Opal's return. [n3] So this tax may be [n3b] its only use. [n4] And if there are any old business tax credits, they cut [n4b] the tax itself.

## What else gets taxed (counts)

```screen
# It is not only __@o0=yellow about selling land__
buckets h=230
- @o1 ![invoice-from-last-year] Old bills
  - @o2 Customers owed it money // on the first day
  - @o3 They pay, __@o3b and it's taxed__
- @p1 ![calendar] Payments over time
  - @p2 It sells in 2029, // and gets paid until 2033
  - @p3 __@p3b Still taxed__, every year
- @q1 ![deed] A gift to the owner
  - @q2 It gives the land to Opal
  - @q3 __@q3b Taxed__, like a sale
--- @no
# And these __@r0 are not taxed__
list plain
- @r1 The __@r1b* $60,000__ that the land grew after the first day
- @r2 Anything that it __@r2b bought later__
- @r3 A sale __@r3b in 2032 or after__
text @r4 Opal still pays __@r4b her own tax__ on all of these
```

This tax is [o0] not only about selling land. [o1] Think about old bills. Say that Koala uses the cash method, [o2] and customers owed it money on the first day. That income was never taxed. [o3] So when they pay, [o3b] it's built-in gain, too. [p1] What about getting paid over time? [p2] Koala sells in 2029, and the buyer pays until 2033. [p3] That doesn't help. What matters is the date of the sale, so the old gain in each payment is [p3b] still taxed. [q1] And what if there's no sale at all? [q2] If Koala just gives the land to Opal, [q3] it's [q3b] taxed as if it sold it. [no] Now, here's what [r0] isn't taxed. [r1] There's the [r1b] $60,000 that came after the first day. [r2] There's anything that it [r2b] bought later. [r3] And there's a sale [r3b] in 2032 or after. [r4] Opal still pays [r4b] her own tax on all of these, but Koala doesn't.

## Proving the first day (proof)

```screen
# A phone company had to __@t0 prove its number__
[left 38]
image flip-phone 1:1 w=460
[right]
big @t1 Ringgold Telephone Company, in Georgia
list plain
- @t2 It became an S corporation __@t2b on January 1, 2000__
- @t3 It owned __@t3b a quarter__ of a cellphone business
- @t4 That November, it sold its part for __@t4b $5,220,043__
--- @vl
# What was it worth __@u0 on January 1?__
columns h=380 $
- @u1 gray The company | 2600000
- @u2 gray The IRS | 5243602
- @u3 green The Tax Court | ((@u3b 3727142))
text @u4 They disagreed by more than __@u4b=yellow* $2,000,000__
--- @ap
# So get __@x0 an appraisal__
[left 38]
image self-appraisal 1:1 w=460
[right]
list plain
- @x1 An expert says __@x1b what everything is worth__
- @x2 Get it __@x2b* for the first day__
- @x3 Without proof, all of the gain __@x3b=yellow* counts as old__
```

So everything depends on what things were worth on one day. A real company had to [t0] prove that in court. [t1] Ringgold Telephone Company was a phone company in Georgia. [t2] It became an S corporation [t2b] on January 1, 2000. [t3] It owned [t3b] a quarter of a cellphone business, [t4] and that November, it sold its part for [t4b] $5.2 million. [vl] So what was it worth [u0] back on January 1? [u1] On its tax return, the company said $2.6 million. [u2] The IRS said that it was about the same as the sale price, $5.2 million. [u4] So they were more than [u4b] $2 million apart. [u3] And in 2010, the Tax Court said [u3b] $3.7 million, somewhere in between. [ap] What can you do about that? You get [x0] an appraisal. [x1] That's when an expert says [x1b] what everything is worth. [x2] And you want it [x2b] for the first day as an S corporation. [x3] Without any proof, all of the gain [x3b] counts as old, and all of it gets taxed.

## Before it sells anything (recap)

```screen
# Ask these __@z0 before a sale__
recap
- @y1 :calendar: When did it change? | @y1b The first day __@y1c* starts five years__
- @y2 :scale: What was built in? | @y2b That day's value, __@y2c* less the basis__
- @y3 :ruler: What is the limit? | @y3b Everything added up, __@y3c* and the year's income__
- @y4 :circle-minus: Any old losses? | @y4b They come off __@y4c* before the 21%__
- @y5 :hourglass: Can it wait? | @y5b After five years, __@y5c* only the owner pays__
```

So when an S corporation wants to sell something, ask five things [z0] first. [y1] When did it change? [y1b] That first day [y1c] starts the five years. [y2] How much gain was built in? [y2b] That's the value on that day, [y2c] less the basis. [y3] What's the limit? [y3b] Add up everything from the first day, [y3c] and check the year's income. [y4] Are there any old losses? [y4b] Take them off [y4c] before the 21%. [y5] And can it wait? [y5b] After five years, [y5c] only the owner pays.

## Where to go next (outro)

[links] So when a C corporation becomes an S corporation, write down the date, and what everything was worth. [next] In the next video, Opal takes cash out of Koala, and there are some old C corporation earnings in there, too. She can choose what comes out first, and that changes her tax.
