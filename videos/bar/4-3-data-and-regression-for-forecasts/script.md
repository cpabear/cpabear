---
number: 4.3
title: Clean the data, // then read the regression
subtitle: What a forecast can say, and what it can't
bear: crystal-ball
question: MCQ-BAR-00192
links: Budgeting, Forecasting, and Projection: the chapter and its practice questions
---

## One mistyped month (hook)

```screen
# One typo, and a very different order
[left 50]
image rainy-lot 1:1 w=440
[right]
table Umbrellas to order for July | Forecast
- @bad With the typo | 407
- (hl@good2) @good Without it | 240
```

Cub Co. sells umbrellas, and it wants to know how many to order for next July. So somebody pulls last year's sales, puts them next to the number of rainy days, and runs a regression. [bad] It says to order 407. That looks scientific, so nobody asks any questions. But one month had been typed in wrong. Just one, out of 12. [good] Fix that, and run it again, and now it says 240. [good2] That's 167 umbrellas that Cub would've been stuck with, in the summer. [title] In this video, we'll fix the data first. Then we'll read what the regression tells us, line by line, and find out how far we can trust it.

## Before the model (steps)

```screen
# Five jobs before you run anything
[left 64]
list numbers
- @s1 Collect ;; A year of sales from Cub's system
- @s2 Clean ;; Take out duplicates, fix errors
- @s3 Scrub ;; Question values that break the rules
- @s4 Structure ;; Put every date in one format
- @s5 Enrich ;; Add rainy days from the weather service
[right]
image working-capital-pipes 1:1 w=400
```

In the last two videos, everything depended on the sales forecast. So where does that come from? It starts with data, and data has to be made ready. Each step has a name. [s1] You collect it. [s2] You clean it, so nothing's in there twice, and the mistakes are fixed. [s3] You scrub it. That means you test it against rules. Can a store sell a negative number of umbrellas? If the file says it did, somebody should look into it. [s4] You structure it, so that everything's in the same format. [s5] And you can enrich it, which means that you add something from outside. For Cub, that's the number of rainy days each month.

## Is it all there, and is it right? (checks)

```screen
# Two different questions about the data
buckets h=180
- @c ![budget-blueprint-desk] Is it complete?
  - @c1 Compare the total with the ledger
  - @c2 Look for gaps in the numbers
  - @c3 Look for duplicates
- @a ![plan] Is it accurate?
  - @a1 Compare a sample with the source
  - @a2 Do the math again
  - @a3 Test the dates and the ranges
note @t Cub's file says 5,400 umbrellas, and its ledger says 4,680 ;; @t2 July was 190, and somebody typed 910
```

Now, two questions, and they're not the same. [c] Is it complete? Every record should be there, once. [a] And is it accurate? Every record should be right. To see if it's complete, you need something from outside the file. [c1] Compare its total with the ledger. [c2] Look for a gap in the invoice numbers, [c3] and look for duplicates. To see if it's accurate, go one record at a time. [a1] Compare some of them with the original documents, [a2] do the math again, [a3] and look for dates and amounts that can't be right. You can check every record in the file and still not find the one that's missing. [t] So here's Cub. The file adds up to 5,400 umbrellas, and the ledger says 4,680. It's off by 720. [t2] They go back to the sales records, and there it is. July was 190, and somebody typed 910.

## Look before you run it (plot)

```screen
# One dot pulls the whole line
chart h=620 x=0..20 y=0..1000:200 xt="0 0 days, 5 5, 10 10 days of rain, 15 15, 20 20"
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
- @l line gray 0,355 20,527 at=13.2,680 ;; R square 0.04
--- @f
# Fixed, the dots line up
chart h=620 x=0..20 y=0..1000:200 xt="0 0 days, 5 5, 10 10 days of rain, 15 15, 20 20"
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
- @f2 dot green 5,190 at=5.4,90 ;; July: 190
- @g line green 0,60 20,660 at=8.4,760 ;; R square 0.90
```

You could've seen it in a picture, too. Before you run a regression, always look at a scatter plot. [d] Each dot here is one month. The more it rains, the further right it goes, and the more umbrellas Cub sells, the higher it goes. [j] And there's July, way up there, all by itself. A regression draws the line that comes closest to all of the dots together. So one dot that's far away can pull the whole line toward it. [l] Look at this one. It's nearly flat. It says that rain hardly matters if you're selling umbrellas. [f] Now put July where it belongs. [f2] It's down here, with 190. [g] Run it again, and the line goes right through the dots. The software didn't complain the first time. It'll fit a line to anything you give it. If the dots make a curve, it'll still draw you a straight line.

## The line is a formula (line)

```screen
# 60, and then 30 for each day of rain
eq @a Umbrellas = | @b **60** | @c **+ 30 × days of rain**
table  | What it is | For Cub
- @d Intercept | Where the line starts | 60 umbrellas
- @e Slope | Added for each rainy day | 30 umbrellas
- (total) @f Next July, 6 days of rain | 60 + 30 × 6 | 240 umbrellas
```

[a] So here's the line, written as a formula. [b] It starts at 60. [c] Then it adds 30 for each day of rain. [d] The 60 is called the intercept. If you're doing this for a cost, that's the fixed part. [e] The 30 is the slope, and the output calls it the coefficient. For a cost, it's the variable part. If you remember the high-low method, it gave you the same kind of formula, but it only looked at two months. A regression uses all of them. [f] And now you can forecast. The weather service expects 6 days of rain next July. 6 times 30 is 180, plus 60. That's the 240.

## Read the output (output)

```screen
# How good is the line?
[left 55]
table Coefficients | Value | P-value
- @i Intercept | 60 | 0.139
- (hl@p) @r Days of rain | 30 | 0.000
note @p2 Below 0.05, it's probably not chance
[right]
table Fit | Value
- @q R square | 0.90
- @n Correlation, r | 0.95
- @s Standard error | 45
```

On the exam, you'll get a table that looks like this, and you'll have to know what each number is for. [i] The intercept [r] and the slope are here. That's your formula. [q] R square is 0.90. That means that rain explains 90% of why sales go up and down from one month to the next. The other 10% is something else. [n] The correlation, r, is the square root of that, 0.95. It's positive, because the line goes up. If the line went down, it'd be negative. [s] The standard error is 45, so a forecast is usually off by about 45 umbrellas. Double that, and you've got a range that's right about 95% of the time. [p] And look at the p-value next to the rain. It asks, could this just be luck? [p2] If it's below 0.05, probably not. When July was wrong, it was 0.54.

## What it can't tell you (limits)

```screen
# Three ways to ask too much of it
cards h=180
- @a ![calendar] :ruler: Too far out ;; Stay in 4 to 17 days
- @b ![trend] :umbrella: What caused what ;; It only sees them move together
- @c ![dashboard-inspector] :layers-plus: Too many drivers ;; R square never goes down
```

So what can't it tell you? [a] First, don't go outside of the data. Cub's months had between 4 and 17 days of rain. What happens in a month with 28? The formula will give you a number, but maybe by then, everybody already has an umbrella. [b] Second, it doesn't know what caused what. It just sees two things moving together. You know that umbrellas don't make it rain. The regression doesn't. [c] And third, be careful when somebody adds more drivers. R square never goes down when you add one, even if it's useless. So a higher R square isn't always a better model.

## Your turn: is it better? (try)

```screen
# Should Cub use the new model?
[left 60]
table tight Cub's two models | Rain | Rain and posts
- @t1 R square | 0.899 | @t1b 0.903
- @t2 Adjusted R square | 0.889 | @t2b 0.882
- @t3 P-value, rain | 0.000 | @t3b 0.000
- @t4 P-value, posts | | 0.559
[right]
countdown Which one, and why?
image report 1:1 w=290
--- @go
# No, the posts add nothing
[left 70]
table Cub's two models | Rain | Rain and posts
- R square | 0.899 | 0.903
- (hl@g2) Adjusted R square | 0.889 | 0.882
- P-value, rain | 0.000 | 0.000
- (hl@g1) P-value, posts | | 0.559
note @g3 Use the simple one ;; It isn't proof that posts never work
[right]
image scale 1:1 w=360
```

Now it's your turn. Somebody at Cub adds a second driver, the number of posts it made online each month. [t1] R square was 0.899, [t1b] and now it's 0.903, so it went up. [t2] There's also a line called adjusted R square. It was 0.889, [t2b] and now it's 0.882. [t3] The p-value for rain [t3b] is the same. [t4] For the posts, it's 0.559. Should Cub use the new model? [stop] Stop the video here, and think about it. [pause 8] [go] It shouldn't. [g1] The p-value for the posts is way over 0.05, so there's no sign that they predict anything. [g2] And adjusted R square went down. It charges you for every driver, so it only goes up if the new one is worth it. When you compare models, that's the one to look at. [g3] So Cub should stay with the simple one. That doesn't prove that posts never sell an umbrella. This data just doesn't show it.

## When you don't have a driver (simple)

```screen
# You can also use only the past
[left 68]
table Cub's last three months | 450, 600, 570
- @m Moving average | @m2 540
- @x Exponential smoothing, at 0.3 | @x2 521
eq @x3 0.3 × 570 sold + 0.7 × 500 forecast | @x4 **= 521**
[right]
image ledger 1:1 w=380
```

What if you don't have something like rain to go by? Then you can use the past by itself. [m] A moving average takes the last few months, say three, and averages them. [m2] That's 540. It's easy, but if sales are climbing, it's always a little behind. [x] Exponential smoothing gives you a weight to choose. Say it's 0.3. And say that Cub had forecast 500 for last month, and it sold 570. [x3] So the new forecast is 30% of what really happened, and 70% of the last forecast. [x2] [x4] That's 521. With a bigger weight, it reacts faster.

## What does this output support? (question)

Here's one from the book. It's a shipping cost this time. You get the intercept, the coefficient, and the R square, and four conclusions. Three of them mix up something that we just did. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# R square is about the variation
[left 40]
table Kodiak | Output
- @i Intercept | $6,000
- @c Coefficient | $4.20
- @r R square | 0.64
- @o Orders in the data | 2,000 to 5,000
[right]
answers
- @ok Orders shipped explain 64% of...
- @x1 The correlation coefficient... ;; That's the square root, 0.80
- @x2 About 36% of... ;; Fixed cost is the intercept
- @x3 A month with 9,000 orders... ;; Outside the data
```

[r] R square is 0.64. [ok] So orders explain 64% of the variation in shipping cost, and that's the answer. It's almost word for word what we said about the rain. [x1] The correlation isn't 0.64. It's the square root, so it's 0.80. [x2] The other 36% isn't fixed cost. It's the part that orders don't explain. [i] The fixed part is the intercept, $6,000. [c] And the one with 9,000 orders does the math right, at $4.20 an order. [o] But the data only goes from 2,000 to 5,000. [x3] So that forecast is far outside anything it's ever seen.

## Where to go next (outro)

So before you trust a forecast, ask to see the dots. [links] The full chapter is free on cpabear.com, along with practice questions and a simulation. [next] Now that we have a sales forecast, let's put the whole company on it. In the next video, we'll build next year's balance sheet, and it won't balance. The difference is money that somebody has to find. [date] See you there.
