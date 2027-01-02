---
number: 4.3
title: Clean the data, // then read the regression
subtitle: What a forecast can say, and what it can't
bear: crystal-ball
voice: Boyd
spoken: shine
links: Budgeting, Forecasting, and Projection: the chapter and its practice questions
---

## One mistyped month (hook)

```screen
# A regression __@ti1 forecasts from old records__
cards h=230
- @a ![spreadsheet] Take the past ;; Month by month
- @b ![dashboard-inspector] Draw a line ;; Through the records
- @c ![dotted-trend] Read the future ;; Off the same line
--- @cub
# How many umbrellas for __@ti2 next July__?
[left 42]
image wet-street 1:1 w=480
[right]
table Cub Co.'s order for July | Umbrellas
- @bad With one month __@bad1=yellow mistyped__ | ((@bad2=yellow 407))
- @good With that month fixed | ((@good2 240))
- (total) @dif Nobody would buy | ((@dif2=black 167))
```

[ti1] A regression is a way to forecast from old records. [a] You take what happened in the past, [b] you draw a line through it, [c] and you read the future off that line. [cub] Take Cub Co. It sells umbrellas, and it wants to know how many to order for [ti2] next July. So somebody takes last year's sales, and the number of rainy days in each month, and runs a regression. [bad] It says to order [bad2] 407. That looks scientific, so nobody asks any questions. But one month [bad1] was typed in wrong. [good] Fix it, run it again, and it says [good2] 240. [dif] That's [dif2] 167 umbrellas that nobody would've bought. [title] In this video, we'll [steps] get the data ready, [checks] check it, and [plot] look at it. Then we'll [line] turn the line into a formula, [output] read the output, [limits] and see what it can't tell us. We'll [add] try a second driver. And last, we'll forecast [past] with nothing but past sales.

## Get the data ready (steps)

```screen
# A forecast __@ti0* starts with data__
[left 42]
image typing 1:1 w=480
[right]
list plain
- @i1 The budget starts with __@i1b the sales forecast__
- @i2 The forecast starts with __@i2b old records__
- @i3 Old records have __@i3b=yellow mistakes in them__
--- @one
# Five steps, and __@ti1 each one has a name__
cards h=230
- @s1 ![raw-data-lake] __@s1b* Collect__ ;; A year of sales from Cub Co.'s system
- @s2 ![eraser] __@s2b* Clean__ ;; Take out what is there twice
- @s3 ![magnifier] __@s3b* Scrub__ ;; Test every value against a rule
text @s3q Can a store sell __@s3r=yellow -12 umbrellas__?
--- @two
# Then, give it __@ti2 one shape__, and add to it
cards h=240
- @s4 ![sorting] __@s4b* Structure__ ;; Put every date in the same format
- @s5 ![weather-vane-data] __@s5b* Enrich__ ;; Add __@s5c rainy days__ from the weather service
```

[i1] A budget starts with [i1b] the sales forecast. [i2] The forecast [ti0] starts with [i2b] old records, [i3] and old records have [i3b] mistakes in them. So you have to get them ready. [one] That takes five steps, and [ti1] each one has a name. [s1] First, you [s1b] collect it. Cub takes a year of sales out of its system. [s2] You [s2b] clean it, so that nothing is in there twice. [s3] Then you [s3b] scrub it. That means you test it against rules. [s3q] Can a store sell [s3r] minus 12 umbrellas? If the file says so, somebody should look into it. [two] [s4] Next, you [s4b] structure it, so that everything has [ti2] the same format. [s5] And you can [s5b] enrich it, which means that you add something from outside. For Cub, that's the number of [s5c] rainy days.

## Is it all there, and is it right? (checks)

```screen
# Is it __@ti1* complete__?
[left 42]
image missing-invoice 1:1 w=480
[right]
text @d0 Every record is there, __@d once__
list plain
- @c1 Compare the total __@c1b with the ledger__
- @c2 Look for __@c2b a gap__ in the numbers
- @c3 Look for __@c3b duplicates__
--- @acc
# Is it __@ti2* accurate__?
[left 42]
image statement-detective 1:1 w=480
[right]
text @d1 Every record __@d2 is right__
list plain
- @a1 Compare some with __@a1b the original documents__
- @a2 __@a2b Do the math__ again
- @a3 Look for dates and amounts that __@a3b cannot be right__
text @a4 This never shows __@a4b=yellow what is missing__
--- @off
# The file and the ledger __@ti3=yellow do not agree__
table Cub Co.'s umbrellas | Year | July
- @t1 In the file | ((@t1b=black 5,400)) | @j1 ((@j1b=yellow 910))
- @t2 In the ledger | ((@t2b=black 4,680)) | @j2 ((@j2b 190))
- (total) @t3 Off by | ((@t3b 720)) | @j3 720
```

Now, two checks that are easy to mix up. Is it [ti1] complete? [d0] That means every record is there, [d] once. For that, you need something from outside the file. [c1] Compare its total [c1b] with the ledger. [c2] Look for [c2b] a gap in the invoice numbers, [c3] and look for [c3b] duplicates. [acc] And is it [ti2] accurate? [d1] That means every record [d2] is right. So go one record at a time. [a1] Compare some with [a1b] the original documents, [a2] [a2b] do the math again, [a3] and look for anything that [a3b] can't be right. [a4] But checking what's in the file never shows you [a4b] what's missing from it. [off] So here's Cub. [t1] The file adds up to [t1b] 5,400 umbrellas. [t2] The ledger says [t2b] 4,680. They [ti3] don't agree, [t3] and they're off by [t3b] 720. Cub goes back to the sales records, [j2] and there it is. July was [j2b] 190, [j1] and somebody typed [j1b] 910. [j3] That's the whole difference.

## Look before you run it (plot)

```screen
# One dot __@ti1=yellow pulls the whole line__
chart h=520 x=0..20 y=0..1000:200 xt="0 0 days, 5 5, 10 10 days of rain, 15 15, 20 20"
- @d+0.00 dot gray 4,150
- @d+0.08 dot gray 7,310
- @d+0.16 dot gray 8,320
- @d+0.24 dot gray 10,400
- @d+0.32 dot gray 11,450
- @d+0.40 dot gray 12,350
- @d+0.48 dot gray 13,420
- @d+0.56 dot gray 14,440
- @d+0.64 dot gray 15,480
- @d+0.72 dot gray 16,600
- @d+0.80 dot gray 17,570
- @j dot green 5,910 at=5.6,880 ;; July: 910 umbrellas, 5 days of rain
- @l line gray 0,355 20,527 at=13.2,690 ;; Nearly flat
--- @f
# Fixed, the dots __@ti2 line up__
chart h=520 x=0..20 y=0..1000:200 xt="0 0 days, 5 5, 10 10 days of rain, 15 15, 20 20"
- @f dot gray 4,150
- @f dot gray 7,310
- @f dot gray 8,320
- @f dot gray 10,400
- @f dot gray 11,450
- @f dot gray 12,350
- @f dot gray 13,420
- @f dot gray 14,440
- @f dot gray 15,480
- @f dot gray 16,600
- @f dot gray 17,570
- @f2 dot green 5,190 at=5.6,110 ;; July: 190
- @g line green 0,60 20,660 at=8.4,760 ;; More rain, more umbrellas
text @cu What if the dots curve? __@cu2=yellow A straight line is wrong__
```

You could've seen it in a picture, too. Before you run a regression, look at a scatter plot. [d] Each dot is one month. Further right means more rain, and higher means more umbrellas. [j] And there's July, way up there by itself. A regression draws the line that's closest to all of the dots together. So [ti1] one dot that's far away can pull the whole line toward it. [l] Look how flat this one is. It says that rain hardly matters, if you're selling umbrellas. [f] Now put July where it belongs. [f2] It's down here, at 190. [g] Run it again, and the dots [ti2] line up. The software didn't complain the first time. It'll draw a line through anything. [cu] Even if the dots make a curve, you get [cu2] a straight line. So you have to look.

## The line is a formula (line)

```screen
# One thing __@ti0* depends on the other__
cards h=270
- @v1 ![rainy-lot] Days of rain ;; __@v1b The independent variable__
- @v2 ![umbrella-bench] Umbrellas sold ;; __@v2b The dependent variable__
--- @frm
# 60, and then __@ti1 30 for each day of rain__
eq @a Umbrellas = | @b 60 | @c + 30 × days of rain
table Its name | What it does | For a cost
- @d __@d1* Intercept__ | Where the line starts: 60 | @d2 The fixed part
- @e __@e1* Slope__, or coefficient | Added for each day: 30 | @e2 The variable part
--- @use
# Next July: __@ti2 6 days of rain__
stack max=240 The forecast: __@f4* 240 umbrellas__
- @f1 gray 60 __@f1b 60__ ;; The intercept
- @f2 green 180 __@f2b 180__ ;; 6 days × 30
text @h High-low uses two months: __@h2 a regression uses all 12__
```

So what is the line telling us? It uses one thing to predict another. [v1] Rain is the driver, and the exam calls it [v1b] the independent variable. [v2] Umbrella sales are [v2b] the dependent variable, because they [ti0] depend on the rain. [frm] [a] Here's the line, written as a formula. [b] It starts at 60. [c] Then it adds [ti1] 30 for each day of rain. [d] The 60 is called [d1] the intercept. [d2] If you were forecasting a cost, that'd be the fixed part. [e] The 30 is [e1] the slope, and the output calls it the coefficient. [e2] For a cost, it'd be the variable part. [use] Now you can forecast. The weather service expects [ti2] 6 days of rain next July. [f1] Start with [f1b] 60. [f2] 6 days at 30 each is [f2b] 180. [f4] That's 240 umbrellas. [h] If you know the high-low method, it gives you the same kind of formula, but from only two months. [h2] A regression uses all 12.

## Read the output (output)

```screen
# __@ti1* R square__: how much does the line explain?
stack max=100 Why sales go up and down
- @q green 90 __@q2 90%__ ;; Rain
- @o (hatch) 10 __@o2=yellow 10%__ ;; Something else
eq @n Correlation, or r = | @n2 the square root of 0.90 = | @n3 ((@n4 0.95))
text @u Rain goes up, and sales __@u2 go up, too__: r is positive
text @u3 Only __@u4 R square__ is a percent explained
--- @se
# __@ti2* Standard error__: how far off is it, usually?
svg h=430
<path d="M90 300H1580" stroke="var(--text)" stroke-width="3" />
<rect data-at="w" x="200" y="120" width="1270" height="180" fill="var(--tint)" /><text data-at="w" x="835" y="90" text-anchor="middle" hl="w2">About 95% of the time</text>
<path data-at="v" d="M517 220H1153" stroke="var(--green)" stroke-width="10" /><text data-at="v" x="835" y="180" text-anchor="middle">45 either way</text>
<circle data-at="s" cx="835" cy="220" r="17" fill="var(--text)" /><text data-at="s" x="835" y="358" text-anchor="middle" font-weight="500">240</text>
<text data-at="v" x="517" y="358" text-anchor="middle">195</text><text data-at="v" x="1153" y="358" text-anchor="middle">285</text>
<text data-at="w" x="200" y="358" text-anchor="middle">150</text><text data-at="w" x="1470" y="358" text-anchor="middle">330</text>
<text data-at="s" x="835" y="410" text-anchor="middle" class="ax">Umbrellas in July</text>
--- @sig
# __@ti3* P-value__: could it just be luck?
table Cub Co.'s output | Coefficient | Standard error | t stat | P-value
- @i Intercept | 60 | 37.31 | 1.61 | 0.139
- @r Days of rain | ((@r1=black 30)) | ((@r2=black 3.18)) | ((@r3 9.44)) | ((@p1 0.000))
eq @t 30 ÷ 3.18 = | @t2 9.44, and __@t3 above 2__ is good
text @p2 P-value __@p3 below 0.05__: probably not luck. With the typo: __@p4=yellow 0.54__
```

The software gives you more than the line. It tells you how good the line is. The first number to find is [ti1] R square. Here, it's 0.90. [q] That means rain explains [q2] 90% of why sales go up and down. [o] The other [o2] 10% is something else. [n] The correlation, or r, is [n2] the square root of that, [n3] [n4] 0.95. [u] When it rains more, sales [u2] go up, too, so r is positive. If they went down, it'd be negative. [u3] But don't say that rain explains 95%. Only [u4] R square tells you that. [se] Next is [ti2] the standard error. [s] The forecast for July was 240. [v] The standard error is 45, so it's usually off by about that much, one way or the other. [w] Now double it, and go 90 each way. That's from 150 to 330, and sales should land in there [w2] about 95% of the time. [sig] Last, could this [ti3] just be luck? [i] [r] Look at the row for rain. [r1] Take the coefficient, 30, and divide it by [r2] its own standard error, 3.18. [t] [r3] That's the t stat, 9.44. [t2] Anything [t3] above about 2 is good. [p1] The p-value says the same thing another way. [p2] If it's [p3] below 0.05, it's probably not luck. And when July was mistyped? [p4] It was 0.54.

## What it can't tell you (limits)

```screen
# Stay __@ti1* inside the data__
chart h=500 x=0..30 y=0..1000:200 xt="4 4, 17 17 days of rain, 28 28"
- @a1 area green 4,0 4,1000 17,1000 17,0 at=7,900 ;; Cub Co.'s data
- @a1 line dark 4,180 17,570
- @a2 line gray 17,570 28,900 dash=1
- @a2 dot gray 28,900 at=22,960 ;; 900 umbrellas?
text @a3 Past the data, it is __@a3b=yellow extrapolation__
--- @cau
# Moving together __@ti2* does not prove a cause__
[left 46]
image what-if-weather 1:1 w=480
[right]
list plain
- @b1 More umbrellas, and __@b1b more rain__
- @b2 Do umbrellas __@b2b=yellow make it rain__?
```

So what can't it tell you? First, stay [ti1] inside the data. [a1] Cub's months had between 4 and 17 days of rain. [a2] What about a month with 28? The formula says 900 umbrellas. But by then, maybe everybody already has one. [a3] Going outside the data is called [a3b] extrapolation, and you shouldn't trust it. [cau] Second, it doesn't know what causes what. [b1] It sees more umbrellas and [b1b] more rain, and that's all. [b2] You know that umbrellas don't [b2b] make it rain. The regression doesn't. [ti2] Two things can move together, and that doesn't prove a cause.

## Does a second driver help? (add)

```screen
# Cub Co. adds __@ti1 the posts that it made online__
text @m0 Two or more drivers: a __@m0b multiple regression__
table Cub Co.'s two models | Rain | Rain and posts
- @t1 R square | 0.899 | @t1b ((@t1c=black 0.903))
text @t2 R square goes up: __@t2b is that better?__
--- @why
# R square __@ti2=yellow never goes down__
[left 44]
image tilted-scale 1:1 w=480
[right]
list plain
- @g1 R square goes up, __@g1b even for a useless driver__
- @g2 __@g2b* Adjusted R square__ charges for each one
--- @back
# So look at __@ti3* adjusted R square__, and the p-value
table Cub Co.'s two models | Rain | Rain and posts
- R square | 0.899 | 0.903
- @k2 Adjusted R square | 0.889 | @k2b ((@k2c=yellow 0.882))
- @k4 P-value, posts | | @k4b ((@k4c=yellow 0.559))
text @g3 So Cub Co. keeps __@g3b* the simple model__
--- @ovr
# Too many drivers: __@ti4=yellow overfitting__
[left 42]
image broken-pattern 1:1 w=480
[right]
list plain
- @z1 It fits last year __@z1b very well__
- @z2 It forecasts next year __@z2b=yellow badly__
- @z3 So test it on months that it __@z3b has not seen__
```

Does rain have to be the only driver? No. [m0] With two or more, it's called [m0b] a multiple regression. So somebody at Cub adds [ti1] the number of posts that it made online. [t1] R square was 0.899, [t1b] and now it's [t1c] 0.903. [t2] It went up. So is [t2b] that better? [why] No. R square [ti2] never goes down when you add a driver. [g1] It goes up a little [g1b] even if the driver is useless. [g2] So look at [g2b] adjusted R square, which takes something off for every driver that you add. [back] [ti3] [k2] For Cub, it was 0.889, [k2b] and now it's [k2c] 0.882. So it went down. [k4] [k4b] And the p-value for the posts is [k4c] 0.559, which is way over 0.05. [g3] So Cub keeps [g3b] the simple model. [ovr] If you keep adding drivers, [z1] the model fits last year [z1b] very well, [z2] and then forecasts next year [z2b] badly. That's called [ti4] overfitting. [z3] So before you use a model, test it on some months that it [z3b] hasn't seen.

## With nothing but past sales (past)

```screen
# A moving average: __@ti1 the last three months__
columns h=380
- @m1 gray Month 1 | 450
- @m2 gray Month 2 | 600
- @m3 gray Month 3 | 570
- @m4 green Forecast | 540
text @m5 When sales climb, it is __@m5b=yellow always behind__
--- @exp
# Exponential smoothing: __@ti2 you choose the weight__
table The weight is 0.3 | Umbrellas | Weight | Counts for
- @x1 Last month's sales | 570 | @w1 30% | @y1 171
- @x2 Last month's forecast | 500 | @w2 70% | @y2 350
- (total) @x3 The next forecast | | | @x3 ((@x4 521))
text @x5 A bigger weight __@x5b reacts faster__
--- @sea
# A seasonal index: __@ti3 is this month always busy?__
[left 34]
image calendar 1:1 w=380
[right]
table November, with an index of 1.2 | Umbrellas
- @n1 An average month | 390
- @n2 Forecast: 390 × 1.2 | ((@n2b 468))
- @n3 Say that it sells | 450
- @n4 Without the season: 450 ÷ 1.2 | ((@n4b=yellow 375))
```

What if you don't have a driver like rain? Then use past sales by themselves. A moving average takes [ti1] the last few months, say three. [m1] 450, [m2] 600, [m3] and 570. [m4] The average is 540, and that's the forecast. It's easy, [m5] but if sales are climbing, it's [m5b] always a little behind. [exp] With exponential smoothing, [ti2] you choose a weight. Say it's 0.3. [x1] Cub sold 570 last month, [w1] so 30% of that counts, [y1] which is 171. [x2] Its forecast for last month was 500, [w2] and 70% of that counts, [y2] which is 350. [x3] Together, that's [x4] 521. [x5] A bigger weight [x5b] reacts faster to what just happened. [sea] And some months are [ti3] always busy. A seasonal index tells you how busy. [n1] Cub sells 390 in an average month, and November's index is 1.2. [n2] So November's forecast is [n2b] 468. [n3] Now say it sells 450. That looks good, next to 390. [n4] But take the season out, and it's only [n4b] 375. So Cub is behind.

## The whole thing on one screen (recap)

```screen
# Before you __@ti1 trust a forecast__
recap
- @r1 :list-checks: The data | @r1b __@r1c* Complete__ and __@r1d* accurate__
- @r2 :chart-scatter: The picture | @r2b __@r2c* Look at the dots__ first
- @r3 :percent: R square | @r3b How much __@r3c* the line explains__
- @r4 :ruler: Standard error | @r4b How far off __@r4c* it usually is__
- @r5 :dices: P-value | @r5b __@r5c* Below 0.05__, it is probably not luck
- @r6 :scan: The range | @r6b __@r6c* Stay inside__ the data
```

So before you [ti1] trust a forecast, go down this list. [r1] Is the data [r1b] [r1c] complete and [r1d] accurate? [r2] Did somebody [r2b] [r2c] look at the dots? [r3] R square tells you [r3b] how much [r3c] the line explains. [r4] The standard error tells you [r4b] how far off [r4c] it usually is. [r5] The p-value tells you if it could be luck, [r5b] and you want it [r5c] below 0.05. [r6] And when you use the line, [r6b] [r6c] stay inside the data.

## Where to go next (outro)

[links] So if somebody hands you a forecast, ask to see the dots. [next] Now that we have a sales forecast, let's put the whole company on it. In the next video, we'll build next year's balance sheet, and it won't balance. The difference is money that somebody has to find.
