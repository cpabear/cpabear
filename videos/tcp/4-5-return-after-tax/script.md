---
number: 4.5
title: What an investment // pays after tax
subtitle: Why 3.6% can beat 5.5%
bear: trophy
voice: Gillian
spoken: shine
links: Personal Financial Planning: the chapter, its practice questions, and a simulation
---

## The lower rate (hook)

```screen
# What counts is the return __@ti1* after tax__
[left 38]
image polar-portrait 1:1 w=430
[right]
list plain
- @a1 Milo has __@a1b $100,000__ to put in bonds
- @a2 What can he __@a2b keep__?
--- @two
# Why would Milo __@ti2 pick the lower rate__?
table On $100,000 | Rate | Interest a year
- @c A company's bond | @c1 5.5% | @c2 $5,500
- @m A city's bond | @m1 3.6% | @m2 ((@m3* $3,600))
```

What does an investment really pay you? It's not the rate in the ad. It's what's left [ti1] after tax. Take Milo. He sold his company, and he wants to put [a1] [a1b] $100,000 of the money in bonds. [a2] So he asks what he'll [a2b] get to keep. [two] [c] He has two to choose from. A big company will pay him [c1] 5.5%, [c2] and that's $5,500 a year. [m] A city that's building a bridge will pay him [m1] 3.6%, [m2] or $3,600. And Milo [ti2] picks [m3] the city. He's right, and somebody else would be wrong to copy him. [title] In this video, we'll see why. We'll take [slice] the tax off each one, [tey] and then turn it around. We'll give [ada] the same bonds to somebody else, [state] and add the state's tax. Then [stock] we'll compare them with stock, [risk] and last, we'll look at what can go wrong with each one.

## What Milo keeps (slice)

```screen
# Two taxes on __@ti1 the same interest__
[left 62]
table Milo's taxable interest | Rate
- @b His tax bracket | 37.0%
- @n Net investment income tax | 3.8%
- (total) @t Together | ((@t2=black 40.8%))
text @l He keeps __@l2* 59.2%__ of the interest
[right]
image stake 1:1 w=400
--- @corp
# The company's bond really pays __@ti2* 3.26%__
[left 62]
table On the $5,500 | A year
- @e1 Interest | $5,500
- @e2 Tax, at 40.8% | (2,244)
- (total) @e3 Milo keeps | $3,256
text @e4 Or in one step: 5.5% x 59.2% = __@e5 3.26%__
[right]
image office 1:1 w=400
--- @city
# The city's bond pays __@ti3* all of its 3.6%__
[left 38]
image new-bridge 1:1 w=450
[right]
list plain
- @f1 Its interest has __@f1b no federal income tax__
- @f2 And the 3.8% __@f2b doesn't touch it__, either
- @f3 Milo keeps __@f3b $3,600__
- @f4 That is __@f4b $344 more__ than the other bond
```

Start with the company's bond. Its interest is ordinary income, [b] and Milo is in the top bracket, so that's 37%. [n] His income is also high enough for the net investment income tax, and that's another 3.8%. [t] So [ti1] on the same interest, [t2] he pays 40.8%. [l] That means that he keeps [l2] 59.2% of it. [corp] So put that on the bond. [e1] It pays $5,500 a year, [e2] and $2,244 of it goes to tax. [e3] Milo keeps $3,256. [e4] You can also do it in one step. Multiply 5.5% by the 59.2% that he keeps, [e5] and it's 3.26%. So a bond that says 5.5% [ti2] really pays him 3.26%. [city] What about the city's bond? It's called a municipal bond. [f1] Interest from a state or a city is generally free of [f1b] federal income tax. [f2] The 3.8% [f2b] doesn't touch it, either. [f3] So he [ti3] keeps [f3b] the whole $3,600. [f4] That's [f4b] $344 more, every year, from the bond with the lower rate.

## Turning it around (tey)

```screen
# What would a taxable bond __@ti1 have to pay__?
stack @s1 max=6.08 The company's bond pays 5.5%
- @k1 green 3.26 3.26% ;; Milo keeps
- @x1 dark 2.24 2.24% ;; Tax
stack @s2 max=6.08 The bond that we need
- @k2 green 3.6 3.6% ;; He has to keep this
- @x2 dark 2.48 ? ;; Tax
text @q So __@q2 how much__ does it have to pay altogether?
--- @div
# The __@ti2* tax-equivalent yield__ is 6.08%
[left 64]
list plain
- @d1 The tax-free yield: 3.6%
- @d2 The part that he keeps: 59.2%
- @d3 Divide: 3.6% / 59.2% = ((@d4* 6.08%))
- @d5 The company pays 5.5%, so it is __@d5b=yellow not enough__
[right]
image calculator-tape 1:1 w=400
--- @chk
# Going up to a taxable yield, __@ti3 you divide__
table To get | You | For Milo
- @g1 The return after tax | __@g1b Multiply__ | 5.5% x 59.2% = 3.26%
- @g2 The tax-equivalent yield | __@g2b Divide__ | 3.6% / 59.2% = 6.08%
- @g3 The check | __@g3b Multiply__ | 6.08% x 59.2% = 3.6%
```

Now turn it around. What [ti1] would a taxable bond have to pay, to leave Milo with the same 3.6%? [s1] The company pays 5.5%. [k1] He keeps 3.26%, [x1] and the rest is tax. [s2] We need a bond [k2] where the part that he keeps is 3.6%, [x2] after the tax. So it has to pay more than 3.6%. [q] But [q2] how much more? [div] The answer has a name. It's [ti2] the tax-equivalent yield, and it's on the exam a lot. [d1] Start with the tax-free yield, 3.6%. [d2] He only keeps 59.2% of any interest that's taxed. [d3] So divide 3.6% by 59.2%, [d4] and you get 6.08%. [d5] The company's bond pays 5.5%, so for him, it's [d5b] not enough. [chk] The usual mistake is to multiply, when you should [ti3] divide. So keep the two apart. [g1] To see what a taxable bond leaves, [g1b] multiply by the part that you keep. [g2] To turn a tax-free yield into a taxable one, [g2b] divide by it. The answer should be bigger than what you started with. [g3] And you can check it. Take 59.2% of 6.08%, [g3b] and you're back at 3.6%.

## The same bonds, for Ada (ada)

```screen
# Should Ada __@ti1 copy her uncle__?
[left 42]
image laptop 1:1 w=450
[right]
list plain
- @h1 She has __@h1b $100,000__, too
- @h2 Her tax bracket is __@h2b 24%__
- @h3 She doesn't owe the __@h3b 3.8%__
--- @cmp
# For Ada, __@ti2* the company's bond wins__
table What they keep | Milo | Ada
- @r Tax rate on interest | 40.8% | @r2 24%
- @c The company's bond | $3,256 | @c2 ((@c3* $4,180))
- @m The city's bond | $3,600 | @m2 $3,600
- @t Tax-equivalent yield | 6.08% | @t2 __@t3 4.74%__
text @gv With the city's bond, she would give up __@gv2=yellow $580__ a year
--- @hi
# Tax-free interest is worth more __@ti3* at a higher rate__
chart h=380 x=0..45 y=3..7:1 % xt="12 12%, 24 24%, 40.8 40.8%" right=210
- @z line green 0,3.6 5,3.789 10,4 15,4.235 20,4.5 24,4.737 30,5.143 35,5.538 40.8,6.081 45,6.545
- @z1 dot dark 24,4.737 at=17,5.3 ;; Ada: 4.74%
- @z2 dot green 40.8,6.081 at=33,6.6 ;; Milo: 6.08%
- @z3 hline gray 5.5 at=1,5.95 ;; The company pays 5.5%
text @nr Always look for the person's tax rate, and __@nr2 for the 3.8%__
```

Now give the same two bonds to his niece, Ada. [ti1] Should she copy him? [h1] She also has [h1b] $100,000, [h2] but she's in the [h2b] 24% bracket, [h3] and her income is too low for [h3b] the 3.8%. [cmp] So do the same math. [r] [r2] Her rate is 24%. [c] She keeps 76% of the company's interest, [c2] and that's [c3] $4,180. [m] [m2] The city's bond pays her the same $3,600 that it pays him. [gv] So she'd be giving up [gv2] $580 a year, and [ti2] she should take the company's bond. [t] And for her, the tax-equivalent yield is 3.6% divided by 76%, [t2] which is only [t3] 4.74%. [hi] So there's no best bond. [z] The higher your tax rate, [ti3] the more that tax-free interest is worth. [z3] The company pays 5.5%. [z1] Ada's under that line, [z2] and Milo's over it. [nr] That's why you always need the person's tax rate. And check [nr2] for the 3.8%, because it's easy to miss.

## What the state takes (state)

```screen
# The state may __@ti1 tax it, too__
table Interest from | Federal tax | State tax
- @a A company | @a1 Yes | @a2 Yes
- @b The U.S. Treasury | @b1 Yes | @b2 __@b3* No__
- @c A city in his own state | @c1 __@c3* No__ | @c2 __@c4* Usually no__
- @d A city in another state | @d1 __@d3* No__ | @d2 __@d4=yellow* Usually yes__
--- @st
# A bond from __@ti2=yellow another state__ pays him less
[left 38]
image statehouse 1:1 w=450
[right]
list plain
- @e1 Say that his state taxes interest __@e1b at 5%__
- @e2 It pays 3.6%, // and he keeps 95% of it: __@e2b 3.42%__
- @e3 His own state's bond: __@e3b still 3.6%__
--- @amt
# Some city bonds __@ti3=yellow count for the AMT__
[left 38]
image plane 1:1 w=440
[right]
list plain
- @g1 Private activity bonds: the money is // mostly for __@g1b a private business__
- @g2 The regular tax __@g2b leaves the interest out__
- @g3 The AMT __@g3b=yellow adds it back__
```

So far, that's only federal tax. But [ti1] a state may take some, too. [a] [a1] [a2] Interest from a company is taxed by both. [b] What about a Treasury bond? [b1] The federal government taxes it, [b2] but the states [b3] aren't allowed to. [c] For a city in Milo's own state, [c1] [c3] it's no federal tax, [c2] and [c4] usually no state tax. Most states don't tax their own bonds. [d] Now, a city in another state. [d1] [d3] There's still no federal tax, [d2] but [d4] most states will tax it. [st] So [ti2] put a number on that. [e1] Say that his state takes [e1b] 5% of any interest that it taxes. [e2] Then a 3.6% bond from another state leaves him [e2b] 3.42%, [e3] and one from his own state [e3b] still leaves him 3.6%. [amt] There's one more kind to watch for. [g1] Some cities borrow money that's mostly for [g1b] a private business to use, like an airline's terminal. Those are private activity bonds. [g2] For the regular tax, the interest is [g2b] still left out. [g3] But [ti3] the alternative minimum tax, or AMT, [g3b] adds it back. So for somebody who pays the AMT, those bonds aren't really tax-free.

## Stock is taxed differently (stock)

```screen
# What if Milo __@ti0 buys stock__?
[left 38]
image shares 1:1 w=430
[right]
list plain
- @j1 Qualified dividends and long-term gains: // __@j1b 0%, 15%, or 20%__
- @j2 Milo pays 20% + 3.8% = __@j2b 23.8%__
- @j3 Growth: no tax __@j3b until he sells__
--- @cols
# Stock is taxed less, __@ti1 and often later__
columns h=420 $ stacked
- (legend) green Milo keeps this year
- (legend) dark Tax this year
- @i Interest | 3256 | 2244
- @d Qualified dividends | 4191 | @dt 1309
- @g Growth, not sold | 5500
--- @sell
# Now Milo __@ti4 sells the stock__
[left 38]
image share-price 1:1 w=430
[right]
list plain
- @q1 He paid __@q1b $100,000__
- @q2 He got __@q2b $2,000__ of qualified dividends
- @q3 He sells for __@q3b $106,000__: a gain of $6,000
--- @held
# Hold stock __@ti2* over a year__, and the tax is lower
table What Milo keeps after tax | Over a year | A year or less
- @p1 The $2,000 of dividends | $1,524 | $1,524
- @p0 Tax rate on the gain | @p0a 23.8% | @p0b __@p0c=yellow 40.8%__
- @p2 The $6,000 gain | @p2a 4,572 | @p2b 3,552
- (total) @p3 Together | @p3a ((@p3c* $6,096)) | @p3b ((@p3d=black $5,076))
- @p4 On the $100,000 that he paid | @p4a 6.1% | @p4b 5.1%
--- @inh
# Never sold? __@ti3 Nobody pays tax__ on the growth
[left 38]
image heirs-get-a-fresh-price 1:1 w=450
[right]
list plain
- @y1 The heirs' basis is // __@y1b the value at death__
- @y2 So the growth up to then // is __@y2b never taxed as income__
```

What if Milo [ti0] bought stock? [j1] Most dividends are qualified dividends, and they're taxed at the same low rates as long-term gains. That's [j1b] 0%, 15%, or 20%. [j2] Milo pays the 20%, and the 3.8% makes it [j2b] 23.8%. [j3] And when a stock just grows, there's no tax [j3b] until he sells it. [cols] So say that $5,500 came to him in three ways. [i] As interest, we know that $2,244 of it goes to tax. [d] As qualified dividends, he keeps $4,191, [dt] and the tax is $1,309. [g] And if it's all growth, and he doesn't sell, there's no tax this year. So [ti1] stock is taxed less, and often later. [sell] Now say that he [ti4] does sell. [q1] He paid [q1b] $100,000. [q2] He got [q2b] $2,000 of qualified dividends. [q3] And he sells for [q3b] $106,000, so he has a gain of $6,000. [held] What does he keep? [p1] The dividends leave him $1,524. [p0] The gain depends on how long he held the stock. If it was [ti2] more than a year, [p0a] it's a long-term gain, taxed at 23.8%. [p0b] If it was a year or less, it's taxed like interest, [p0c] at 40.8%. [p2] So out of the $6,000, [p2a] he keeps $4,572, [p2b] or only $3,552. [p3] So altogether, [p3a] he keeps [p3c] $6,096, [p3b] or [p3d] $5,076. [p4] Divide that by what he paid, [p4a] and it's a return of 6.1%, [p4b] or 5.1%. [inh] And what if he never sells? [y1] The people who inherit the stock take [y1b] its value at his death as their basis. [y2] So the growth up to then [y2b] is [ti3] never taxed as income at all.

## What can go wrong (risk)

```screen
# Milo buys the company's bond, and __@ti0=yellow rates go up__
[left 38]
image bond 1:1 w=430
[right]
list plain
- @k1 His bond pays __@k1b 5.5%__
- @k2 New bonds pay __@k2b 6.5%__
- @k3 So who would pay him __@k3b $100,000__ for his?
--- @pr
# When rates go up, his bond is __@ti1=yellow worth less__
cap What a $100,000 bond at 5.5% would sell for
chart h=460 x=3.5..7.5 y=80000..120000:10000 $ xt="3.5 3.5%, 4.5 4.5%, 5.5 5.5%, 6.5 6.5%, 7.5 7.5%" right=260
- @l line green 3.5,116633 4,112166 4.5,107913 5,103861 5.5,100000 6,96320 6.5,92811 7,89465 7.5,86272 ;; 10 years left
- @l2 line gray 3.5,103799 4,102829 4.5,101873 5,100930 5.5,100000 6,99083 6.5,98179 7,97288 7.5,96409 ;; 2 years left
- @h dot dark 5.5,100000
- @u dot green 6.5,92811 at=5.9,86000 ;; $92,800
- @u2 dot dark 6.5,98179 at=6.3,103000 ;; $98,200
small What new bonds pay
--- @names
# Three risks __@ti2 in a bond__
table What goes wrong | The risk
- @a New bonds pay more, so his is worth less | @a1 __@a2* Interest rate__
- @b The company can't pay him back | @b1 __@b2* Credit__
- @c Prices rise faster than his interest | @c1 __@c2* Inflation__
--- @more
# And __@ti3 three more__
table What goes wrong | The risk
- @d He's paid back, and new bonds pay less | @d1 __@d2* Reinvestment__
- @e He can't sell quickly at a fair price | @e1 __@e2* Liquidity__
- @f The whole market falls | @f1 __@f2* Market__
--- @who
# Each investment __@ti4 has its own__
table | The main risk
- @o1 Stock | @o1b Market
- @o2 A company's bond | @o2b Interest rate, and __@o2c=yellow credit__
- @o3 A city's bond | @o3b Interest rate, and usually little credit risk
- @o4 A Treasury bond | @o4b __@o4c Interest rate__
```

A higher return usually comes with more risk, so you have to know what the risks are called. Say that Milo bought the company's bond, [k1] and it pays him [k1b] 5.5%. [k2] Then [ti0] rates go up, and new bonds pay [k2b] 6.5%. [k3] So who'd give him [k3b] $100,000 for his old one? [pr] Nobody would. [h] At 5.5%, it was worth $100,000. [l] If it still has 10 years to go, [u] he could only sell it for [ti1] about $92,800. [l2] With just 2 years to go, [u2] it would still bring about $98,200. [names] [a] That's [a1] [a2] interest rate risk, and a longer bond has more of it. [b] If the company might not pay him back, [b1] that's [b2] credit risk. [c] And if prices go up faster than his interest, [c1] that's [c2] inflation risk. All three are [ti2] a problem for somebody who owns bonds. [more] There are [ti3] three more to know. [d] Maybe he gets paid back when rates are low, and has to buy a new bond that pays less. [d1] That's [d2] reinvestment risk. [e] If he can't sell something quickly at a fair price, [e1] that's [e2] liquidity risk. [f] And when everything drops together, [f1] it's [f2] market risk. [who] So [ti4] what should you look for? [o1] With stock, [o1b] it's mostly market risk. [o2] With a company's bond, [o2b] it's interest rate risk, and [o2c] credit risk. [o3] A city usually pays, [o3b] so it's mostly interest rate risk. [o4] And a Treasury bond has almost no credit risk, [o4b] but it still falls [o4c] when rates go up.

## Step by step (recap)

```screen
# Compare __@ti1* what you keep__
recap
- @r1 :percent: The tax rate | @r1b The bracket, and maybe __@r1c* 3.8%__
- @r2 :calculator: A taxable bond, after tax | @r2b __@r2c* Multiply__ by 1 minus the rate
- @r3 :divide: A tax-equivalent yield | @r3b __@r3c* Divide__ by 1 minus the rate
- @r4 :landmark: The state | @r4b __@r4c* Who issued__ the bond?
- @r5 :clock: Stock | @r5b __@r5c* How long__ was it held?
```

So here's the routine. [r1] Get the tax rate, [r1b] and add [r1c] the 3.8% if they owe it. [r2] To see what a taxable bond leaves, [r2b] [r2c] multiply by 1 minus the rate. [r3] To turn a tax-free yield into a taxable one, [r3b] [r3c] divide by it. [r4] If a state is in the facts, [r4b] look at [r4c] who issued the bond. [r5] And for stock, [r5b] ask [r5c] how long it was held. Then [ti1] compare what they keep.

## Where to go next (outro)

[links] So don't ask what it pays. Ask what you keep. [next] In the next video, there's a college bill to pay, and three different places to pay it from. Which dollar pays for what can be worth $2,500.
