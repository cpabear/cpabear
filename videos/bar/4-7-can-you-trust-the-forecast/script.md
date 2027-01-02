---
number: 4.7
title: Can you trust // the forecast?
subtitle: How it was made, and how far off it usually is
bear: crystal-ball
voice: Brendon
spoken: shine
links: Sensitivity, Scenarios, and Predictive Analytics: the chapter, its practice questions, and a simulation
---

## Ten thousand coolers (hook)

```screen
# Can you trust __@ti1* a forecast__? Test it twice
cards h=240
- @a ![dashboard-inspector] Before the year starts ;; @a1 __@a1b How was it made?__
- @b ![target] After the year ends ;; @b1 __@b1b How far off was it?__
--- @bc
# Will Bear Co. sell __@ti2 10,000 coolers__?
[left 42]
image cooler-assembly-line 1:1 w=480
[right]
table Bear Co. | Coolers
- @c1 Sold this year | ((@c1b=black 9,355))
- @c2 The sales team's forecast | ((@c2b 10,000))
text @q Somebody wants to __@q1 build a budget__ on it
```

How do you know if you can trust [ti1] a forecast? You test it twice. [a] Before the year starts, [a1] [a1b] you look at how it was made. [b] And after the year ends, [b1] [b1b] you look at how far off it was. [bc] Here's one to test. [c1] Bear Co. sold [c1b] 9,355 coolers this year. [c2] Its sales team says that next year, it'll be [c2b] [ti2] 10,000. [q] That's a nice round number, and somebody wants to [q1] build a budget on it. [title] In this video, we'll see [drivers] what drives those sales, [fit] how well the model fits, and [coeff] which drivers belong in it. We'll see [together] what happens when two drivers move together, [predict] make a forecast of our own, and [range] find out where to stop. Then we'll check [track] the sales team's record, and [both] put the two tests together.

## What drives the sales? (drivers)

```screen
# Why do some of the __@ti1 30 territories__ sell more?
cards h=230
- @d1 ![gear-shop] Dealers ;; @d1b How many there are
- @d2 ![megaphone] Advertising ;; @d2b How much Bear Co. spends
- @d3 ![salesperson] Experience ;; @d3b Years the rep has worked
text @m Three drivers: __@m1* a multiple regression__
--- @in
# The software prints __@ti2 two tables__
buckets h=240
- @p1 ![region] The first table
  - @p1a Is __@p1b the whole model__ // any good?
- @p2 ![magnifier] The second table
  - @p2a Does __@p2b each driver__ // belong in it?
```

Bear sells its coolers through dealers, in [ti1] 30 territories. So an analyst asks a simple question. Why do some of them sell more than others? [d1] Maybe it's [d1b] the number of dealers. [d2] Maybe it's [d2b] how much Bear spends on advertising there. [d3] Or maybe it's [d3b] how many years the sales rep has worked. [m] A regression with more than one driver is called [m1] a multiple regression. [in] The software looks at all 30 territories, and finds the formula that fits them best. Then it prints [ti2] two tables. [p1] The first one tells you [p1a] if [p1b] the whole model is any good. [p2] The second one tells you [p2a] if [p2b] each driver belongs in it.

## Is the whole model any good? (fit)

```screen
# __@ti1* R square__: how much does it explain?
table Regression statistics | Bear Co.
- @r0 Multiple R | __@r0b=yellow 0.936__
- @r1 R square | ((@r1b 0.876))
stack @r2 max=100 Why some territories sell more than others
- @r2b green 87.6 __@r2c 87.6%__ ;; The three drivers
- @r3 (hatch) 12.4 12.4% ;; Something else
text @r4 Multiple R is only __@r4b the square root__, // so it is __@r4c=yellow not 93.6% explained__
--- @ad
# __@ti2* Adjusted R square__ takes something off
[left 40]
image scissors 1:1 w=460
[right]
table Regression statistics | Bear Co.
- @a0 R square | 0.876
- @a1 Adjusted R square | ((@a1b 0.862))
text @a2 It takes a little off __@a2b for every driver__
text @a3 Use it to __@a3b compare two models__
--- @se
# __@ti3* Standard error__: how far off is it, usually?
[left 40]
image april-production 1:1 w=460
[right]
table Regression statistics | Bear Co.
- @s1 Standard error | ((@s1b 19.31 coolers))
text @s2 The usual miss, __@s2b for one territory__
```

So is the whole model any good? [r1] Look at R square. [r1b] It's 0.876. [r2] So the three drivers explain [ti1] [r2b] [r2c] 87.6% of why some territories sell more than others. [r3] The other 12.4% is something else. [r0] Right above it, the software prints multiple R, and it's [r0b] 0.936. [r4] That's only [r4b] the square root of R square. So don't say that the model explains [r4c] 93.6%. Only R square tells you that. [ad] The next line is adjusted R square. [a0] R square never goes down when you add a driver, even a useless one. [a1] So adjusted R square, [a1b] 0.862 here, [a2] [ti2] takes a little off [a2b] for every driver that you add. [a3] That's the one to use when you [a3b] compare two models. [se] And then there's [s1] the standard error. [s1b] It's 19.31 coolers. [s2] That's how far off the model [ti3] usually is [s2b] for one territory.

## Which drivers belong? (coeff)

```screen
# A coefficient says what __@ti1* one more__ does
cards h=230
- @a ![gear-shop] One more dealer ;; __@a1 19.64__ more coolers
- @b ![megaphone] $1,000 more advertising ;; __@b1 5.06__ more coolers
- @c ![salesperson] One more year of experience ;; __@c2=yellow 0.57__ fewer coolers
text @h If everything else __@h1* stays the same__
--- @sig
# Or __@ti2=yellow could it be luck__?
table Bear Co. | Coefficient | P-value
- @p1 Dealers | 19.64 | @p1a ((@p1b 0.000))
- @p2 Advertising | 5.06 | @p2a ((@p2b 0.000))
- @p3 Experience | -0.57 | @p3a ((@p3b=black 0.551))
text @rl You want a p-value __@rl1* below 0.05__
--- @drop
# Take experience out, and the model __@ti3 gets better__
[left 32]
image two-lookalike-tools 1:1 w=440
[right]
table | 3 drivers | 2 drivers
- @x1 R square | @x1a 0.876 | @x1b 0.874
- (hl@x3) @x2 Adjusted R square | @x2a 0.862 | @x2b ((@x2c 0.865))
text @x4 The __@x4b* simpler model__ wins
--- @gz
# A big coefficient __@ti4=yellow can still be luck__
table Grizzly Inc.'s repairs | Coefficient | Standard error | T stat
- @g1 Machine hours | __@g1b* $4.20__ | @t1 ÷ 0.70 | @t1a ((@t1b 6.0))
- @g2 Overtime hours | __@g2b* $6.50__ | @t2 ÷ 4.10 | @t2a ((@t2b=black 1.6))
text @t3 You want it __@t3b* above 2, or below -2__
```

Now the second table. [a] Each coefficient tells you what [ti1] one more of something does. One more dealer goes with [a1] 19.64 more coolers a year. [b] Another $1,000 of advertising goes with [b1] 5.06 more. [h] That's if everything else [h1] stays the same. [c] And one more year of experience goes with [c2] 0.57 fewer coolers. So do experienced reps sell less? [sig] Before you believe that, ask if it [ti2] could be luck. That's what the p-value is for. [p1] For dealers, it's [p1a] [p1b] 0.000. [p2] For advertising, [p2a] [p2b] it's the same. So it's almost certainly not luck. [p3] But for experience, it's [p3a] [p3b] 0.551. [rl] You want it [rl1] below 0.05. So that minus sign doesn't mean anything. [drop] So take experience out, and look at the model again. [x1] R square goes [x1a] from 0.876 [x1b] to 0.874, so you lose almost nothing. [x2] But adjusted R square [x3] goes up, [x2a] from 0.862 [x2b] to [x2c] 0.865. [x4] So the [x4b] simpler model [ti3] is the better one. [gz] Just don't pick a driver by the size of its coefficient. Grizzly Inc. wants to know what drives the cost of its repairs. [g1] Each machine hour goes with [g1b] $4.20, [g2] and each overtime hour with [g2b] $6.50. So is overtime the better driver? [t1] Divide each coefficient by its standard error, and you get the t stat. [t1a] For machine hours, it's [t1b] 6.0. [t2] For overtime, [t2a] it's only [t2b] 1.6. [t3] You want it [t3b] above 2, or below minus 2. So the bigger one [ti4] could be luck.

## When two drivers move together (together)

```screen
# What if two drivers __@ti1=yellow always move together__?
cards h=230
- @a ![gear-shop] 6 dealers ;; @a1 $6,000 of advertising
- @b ![shops] 15 dealers ;; @b1 $15,000 of advertising
text @a0 $1,000 of advertising for each dealer
text @c So __@c1=yellow which one__ sold the coolers?
--- @mc
# That is called __@ti2* multicollinearity__
[left 40]
image twin-claim-tickets 1:1 w=460
[right]
list plain
- @s1 R square is __@s1b high__
- @s2 But each driver __@s2b=yellow fails its own test__
- @f1 The forecast __@f1b may still be fine__
- @f2 To fix it, __@f2b* take one driver out__
```

Something else can fool you. Say that Bear gave every territory [a0] $1,000 of advertising for each dealer. [a] Then 6 dealers always come [a1] with $6,000, [b] and 15 dealers always come [b1] with $15,000. The two drivers [ti1] always move together. [c] So [c1] which one sold the coolers? The model can't tell. [mc] That's called [ti2] multicollinearity. Here's how you spot it. [s1] R square is [s1b] high, so the whole model looks good. [s2] But each of the two drivers [s2b] fails its own test, because the model can't say which one did the work. [f1] The forecast [f1b] may still be fine, as long as the two keep moving together. But you can't trust either coefficient on its own. [f2] So most of the time, you [f2b] take one of them out.

## A forecast of our own (predict)

```screen
# What does the model say __@ti1 for next year__?
text @p0 The plan: __@p1 10 more dealers__, and __@p2 $24,000 more__ for advertising
table Bear Co.'s plan | More | Coefficient | Coolers
- @b1 Sold this year | | | 9,355
- @b2 Dealers | @b2a 10 | @b2b × 19.64 | @b2c 196.4
- @b3 Advertising, $24,000 | @b3a 24 | @b3b × 5.06 | @b3c 121.4
- (total) @b4 The model's forecast | | | ((@b4b 9,673))
--- @gap
# The model supports __@ti2 9,673 coolers__
stack max=10000 The sales team's forecast: 10,000
- @g1 gray 9673 __@g1b 9,673__ ;; The model supports it
- @g2 (hatch) 327 327 ;; __@g2b=yellow Only hope__
text @g3 That is about __@g3b 3%__ too high
--- @one
# For one territory, give it __@ti3* a range__
svg h=430
<text data-at="o0" data-fx="fade" x="0" y="44" font-weight="500">10 dealers, and $12,000 of advertising</text>
<path data-at="o1" data-fx="fade" d="M200 250H1480" stroke="var(--line)" stroke-width="4" />
<bar x="420" y="222" width="840" height="56" class="green" data-at="o2" />
<g data-at="o1" data-fx="fade"><circle cx="840" cy="250" r="15" fill="var(--text)" stroke="#ffffff" stroke-width="4" /><text x="840" y="176" text-anchor="middle" font-weight="500">311 coolers</text></g>
<text data-at="o5" data-fx="fade" x="1480" y="44" text-anchor="end" hl="o5">About 95% of the time</text>
<g data-at="o3" data-fx="fade"><text x="420" y="346" text-anchor="middle" font-weight="500">273</text><text x="420" y="396" text-anchor="middle" class="ax">39 less</text></g>
<g data-at="o4" data-fx="fade"><text x="1260" y="346" text-anchor="middle" font-weight="500">350</text><text x="1260" y="396" text-anchor="middle" class="ax">39 more</text></g>
```

So what does the model say [ti1] for next year? We'll use the formula that we have, with all three drivers in it. [p0] The sales team plans to change two of them. It wants [p1] 10 more dealers, [p2] and $24,000 more for advertising. [b1] Start with this year's 9,355. [b2] [b2a] 10 dealers, [b2b] at 19.64 each, [b2c] add 196.4. [b3] The advertising is in thousands, so it's [b3a] 24, and not 24,000. [b3b] At 5.06 each, [b3c] that's 121.4. [b4] Add them up, and the forecast is [b4b] 9,673. [gap] So [g1] the model supports [g1b] [ti2] 9,673 coolers. [g2] The other 327 are [g2b] only hope. [g3] It's about [g3b] 3%, so the sales team isn't crazy. But it's a little high. [one] The model can also give you one territory. [o0] Take one with 10 dealers, $12,000 of advertising, and a rep who's been there for 5 years. [o1] It should sell 311 coolers. [o2] But don't give anybody that number alone. Give them [ti3] a range. Double the standard error, and it's about 39. [o5] So about 95% of the time, it'll be between [o3] 273 [o4] and 350.

## Where to stop (range)

```screen
# Stay inside __@ti1* the relevant range__
chart h=430 x=0..25 y=0..750:250 xt="6 6 dealers, 15 15 dealers, 25 25 dealers"
- @ch area green 6,0 6,750 15,750 15,0 at=8.2,640 ;; Where the data are
- @l1 line dark 6,248 15,425
- @l2 line gray 15,425 25,621 dash=1
- @x dot gray 25,621 at=20.2,700 ;; 621 coolers?
text @x1 $15,000 of advertising
text @x2 25 dealers would __@x3=yellow share the same customers__
--- @int
# The formula __@ti2 has to start somewhere__
[left 42]
image farmland 1:1 w=460
[right]
table A territory with no dealers | Coolers
- @i1 What the formula says | ((@i1b=black 57.13))
- @i2 What it will sell | __@i2b 0__
text @i3 That is __@i3b* the intercept__
--- @cau
# It does not say __@ti3=yellow what causes what__
buckets h=240
- @k1 ![megaphone] Maybe this
  - @k1a More advertising // __@k1b brings more sales__
- @k2 ![cash] Or maybe this
  - @k2a More sales // __@k2b=yellow bring a bigger budget__
```

So where does the model stop working? [ch] Bear's territories all had between 6 and 15 dealers. That's called [ti1] the relevant range. [l1] In there, the line comes from real territories. [l2] Past 15, nobody knows. [x1] With $15,000 of advertising and 25 dealers, [x] the formula says 621 coolers. [x2] But with that many in one place, they'd [x3] take customers from each other. [int] Now go the other way, to a territory with nothing in it. [i1] The formula says that it sells [i1b] 57.13 coolers. [i2] But with no dealers, [i2b] it sells nothing. [i3] That number is [i3b] the intercept. It's only where [ti2] the formula starts, so don't read anything into it. [cau] And a regression never tells you [ti3] what causes what. [k1] Maybe more advertising [k1a] [k1b] brings more sales. [k2] Or maybe Bear looks at its best territories, [k2a] and [k2b] gives them a bigger budget. The output would look the same.

## The sales team's record (track)

```screen
# __@ti1* Forecast error__ is actual, minus forecast
table Bear Co., this year | Forecast | Actual | Error
- @q1 First quarter | 2,300 | 2,200 | @q1b __@q1c=yellow -100__
- @q2 Second quarter | 2,900 | 2,750 | @q2b __@q2c=yellow -150__
- @q3 Third quarter | 2,600 | 2,650 | @q3b __@q3c +50__
- @q4 Fourth quarter | 1,955 | 1,755 | @q4b __@q4c=yellow -200__
--- @md
# __@ti2* Mean absolute deviation__: how far off?
columns h=340
- @m1 gray First // quarter | 100
- @m2 gray Second // quarter | 150
- @m3 gray Third // quarter | 50
- @m4 gray Fourth // quarter | 200
eq @m5 500 ÷ 4 = | @m6 ((@m6b 125 coolers))
text @m7 MAD is __@m7b* the usual miss__, without the signs
--- @mp
# MAPE says it __@ti5 as a percent__
table Bear Co., this year | Miss | Actual | Miss ÷ actual
- @n1 First quarter | 100 | 2,200 | @n1b 4.5%
- @n2 Second quarter | 150 | 2,750 | @n2b 5.5%
- @n3 Third quarter | 50 | 2,650 | @n3b 1.9%
- @n4 Fourth quarter | 200 | 1,755 | @n4b 11.4%
- (total) @n5 Mean absolute percentage error | | | ((@n5b 5.8%))
--- @pc
# A percent lets you compare __@ti6 two products__
cards h=230
- @n6 ![two-product-display] Coolers ;; Off by 100, out of 2,000: __@n6b 5%__
- @n7 ![tagged-tents] Tents ;; Off by 10, out of 50: __@n7b=yellow 20%__
--- @bi
# __@ti3* Bias__: which way is it off?
[left 40]
image tilted-scale 1:1 w=460
[right]
table Keep the signs | Error
- @b1 -100 - 150 + 50 - 200 | @b2 -400
- (total) @b3 Divided by 4 | @b3a ((@b3b=black -100))
text @b4 The forecast is __@b4b=yellow too high__
--- @zz
# You need __@ti4 both numbers__
table Another forecast | Error | Without the sign
- @z1 First quarter | @z1a -500 | @z1b 500
- @z2 Second quarter | @z2a +500 | @z2b 500
- (total) @z3 Average | ((@z3b=yellow 0)) | @z4 ((@z4b=black 500))
text @z5 No bias, and still __@z5b=yellow a terrible forecast__
```

That was the first test. Here's the second one. How good were [ti1] this year's forecasts? The sales team made one for every quarter. [q1] In the first, it said 2,300, and Bear sold 2,200. [q1b] The forecast error is the actual number minus the forecast, so it's [q1c] minus 100. [q2] In the second, [q2b] it's [q2c] minus 150. [q3] In the third, [q3b] they beat it by [q3c] 50. [q4] And in the fourth, [q4b] it's [q4c] minus 200. [md] So first, how far off is the team, usually? Drop the signs, so that the misses can't cancel each other out. [m1] 100, [m2] 150, [m3] 50, [m4] and 200 make 500. [m5] Divide by 4 quarters, [m6] and it's [m6b] 125. That's [ti2] the mean absolute deviation, or {MAD|M A D}. [m7] It's [m7b] the usual size of a miss, so lower is better. [mp] You can also say it [ti5] as a percent. [n1] Divide each miss by the actual sales. [n1b] That's 4.5% in the first quarter, [n2] [n2b] 5.5% in the second, [n3] [n3b] 1.9%, [n4] and [n4b] 11.4%. [n5] The average is [n5b] 5.8%. That's the mean absolute percentage error, or {MAPE|M A P E}. [pc] It's handy when you want to compare [ti6] two products. [n6] Say that one shop is off by 100 coolers, out of 2,000. That's [n6b] 5%. [n7] And it's off by 10 tents, out of 50. That's [n7b] 20%, so the tents are the real problem. [bi] Second, which way is it off? Now keep the signs. [b1] They add up to [b2] minus 400. [b3] Divide by 4, [b3a] and it's [b3b] minus 100. That's [ti3] the bias. [b4] Minus means that the forecast was [b4b] too high, so this team is too hopeful. [zz] You need [ti4] both numbers. [z1] Say that somebody misses by 500 [z1a] one way, [z1b] [z2] and then by 500 [z2a] the other way. [z2b] [z3] The bias is [z3b] zero. [z4] But the usual miss is [z4b] 500, [z5] and that's [z5b] a terrible forecast.

## Put the two tests together (both)

```screen
# So can you trust __@ti1 the 10,000__?
columns h=340
- @a gray The sales team's // forecast | 10,000
- @b green Without its bias // __@b2 400 less__ | 9,600
- @c gray The model's // forecast | 9,673
text @d Two different tests __@d1* almost agree__
text @e Build the budget on __@e1 something closer to 9,600__
```

So can you trust [ti1] the 10,000? [a] The sales team was 100 too high in an average quarter, and that's 400 in a year. [b] Take [b2] 400 off, and it's 9,600. [c] The regression says 9,673. [d] One of them comes from the dealers and the advertising. The other one comes from the team's own record. And [d1] they almost agree. So the 10,000 is too hopeful. [e] If it were your budget, you'd build it on [e1] something closer to 9,600.

## What to check (recap)

```screen
# What do you check before you trust a forecast?
recap
- @r1 R square | @r1b How much the model __@r1c* explains__
- @r2 Standard error | @r2b How far off __@r2c* one prediction__ is
- @r3 P-value | @r3b Below __@r3c* 0.05__ is probably not luck
- @r4 Relevant range | @r4b __@r4c* Stay inside__ the data
- @r5 MAD | @r5b The usual miss, __@r5c* without the signs__
- @r6 Bias | @r6b The average miss, __@r6c* with the signs__
```

So here's what to check. [r1] R square tells you [r1b] how much the model [r1c] explains. [r2] The standard error tells you [r2b] how far off [r2c] one prediction usually is. [r3] A driver belongs [r3b] if its p-value is [r3c] below 0.05. [r4] When you use the model, [r4b] [r4c] stay inside the data. [r5] And when the year is over, the {MAD|M A D} is [r5b] the usual miss, [r5c] without the signs, [r6] and the bias is [r6b] the average miss, [r6c] with them.

## Where to go next (outro)

[links] So when somebody gives you a nice round number, ask how they made it, and how their last one turned out. [next] That's the end of planning. Next, we'll look at the money that a company uses to grow, and at what it costs. The bank isn't the only one who wants to be paid for it.
