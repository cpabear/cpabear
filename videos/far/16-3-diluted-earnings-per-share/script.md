---
number: 16.3
title: Diluted earnings per share
subtitle: Add each security in order, and know when to stop
bear: idea
links: Public Company Reporting: the chapter, practice questions, and a simulation
---

## Who else could own it? (hook)

```screen
# Each share earned $4.00, for now
stack max=350 Common shares
- @now gray 225 225,000 today ;; $4.00 for each one
- @e green 25
- @c green 60
- @p green 40
table tight Who else could have shares | How many
- @e Employees, with stock options | 25,000
- @c Bondholders, by converting their bonds | 60,000
- @p Preferred shareholders, by converting their stock | 40,000
```

You own one share of Grizzly Inc. [now] It has 225,000 common shares, and this year, each one earned $4. But look at who else could become a shareholder. [e] Its employees hold options to buy 25,000 shares. [c] Its bondholders can trade their bonds for 60,000. [p] And its preferred shareholders can trade theirs for 40,000. Suppose that they all do it. How low could your $4 go? [title] In this video, you'll work out diluted earnings per share, one security at a time. And you'll see why one of these three gets left out.

## Two questions for each security (idea)

```screen
# Two ways to count the shares
table | Basic EPS | Diluted EPS
- @ba Counts the shares that | exist | @di could exist too
- @b1 Income for common | $900,000 | @di1 ?
- @b2 Shares | 225,000 | @di1 ?
- (total) @b3 Per share | $4.00 | @di1 ?
--- @two
# Pretend that it already happened
table If they had been shares all year | Income goes up by | Shares go up by
- @s1 25,000 stock options | @inc ? | @shs ?
- @s2 8% convertible bonds | @inc ? | @shs ?
- @s3 Convertible preferred stock | @inc ? | @shs ?
```

[ba] Basic EPS counts the shares that exist. Grizzly's net income is $1,050,000, and $150,000 of that is preferred dividends. [b1] That leaves $900,000 [b2] for 225,000 shares, [b3] or $4. [di] Diluted EPS counts the shares that could exist too. It pretends that these securities turned into common shares, [di1] and asks what EPS would have been. [two] So for each one, you need two numbers. If it had been common stock all year, [inc] how much more income would there be for the common shareholders? [shs] And how many more shares? [s1] We'll do that for the options, [s2] the bonds, [s3] and the preferred stock.

## The options (options)

```screen
# Options: use the cash to buy shares back
bridge h=400
- @i (start) Issued to employees | 25,000
- @r Bought back | -10,000
- @n (total) New shares | 15,000
table tight
- @cash Cash from employees | 25,000 × $20 | $500,000
- @buy Shares that it buys back | $500,000 ÷ $50 | @buy2 10,000
--- @price
# Which price?
chart h=500 x=0..12 y=0..70:10 $ xt="0 January, 12 December"
- @price line dark 0,40 3,48 6,50 9,52 12,60 ;; $60
- @avg hline green 50 at=0.2,54 ;; Average, $50
- @ex hline gray 20 at=0.2,24 ;; Exercise price, $20
text @out Options at $55 would be left out.
```

Options first. Each one lets an employee buy a share for $20. [i] So pretend that they all did. That's 25,000 new shares. But the company isn't left empty-handed. [cash] It gets $20 for each one, which is $500,000. The rule assumes that it spends all of that buying its own shares back. [buy] At $50 a share, [buy2] that's 10,000 shares. [r] They come off, [n] and only 15,000 are really new. This is called the treasury stock method. And the income doesn't change at all, because options don't pay interest or dividends. [price] Where did the $50 come from? Grizzly's stock price moved all year. [avg] The rule uses the average, $50. A question may give you the year-end price as well. You don't need it. [ex] These options are dilutive, because $20 is less than $50. [out] But what if the exercise price were $55? Nobody would pay $55 for a $50 share. So leave those options out.

## The bonds (bonds)

```screen
# Bonds: no more interest, but more tax
stack @int max=120 Interest that Grizzly would not have paid: $120,000
- @keep green 90 $90,000 ;; Added to income
- @tax gray 30 $30,000 ;; More tax
eq @face $1,500,000 × 8% | @net × (1 - 25%) | @net2 **= $90,000**
note @sh And the shares ;; @sh2 All 60,000 are added. No cash comes in, so nothing is bought back.
--- @care
# Two ways the bonds get harder
note @d Sold at a discount or a premium ;; @d2 Add back the interest expense, not the cash coupon.
note @m Issued during the year ;; Count from the day they were issued.
timeline 0..12 pad=130
- 0 January 1
- @m 6 July 1 ;; Issued
- 12 December 31
- @m2 span green 6..12 Interest and shares for 6 months
```

Now the bonds. Grizzly has [face] $1,500,000 of 8% bonds, which convert into 60,000 shares. If they'd been shares all year, there would have been no interest to pay. [int] That's $120,000. But interest is deductible, so without it, Grizzly pays more tax. [tax] At 25%, that's $30,000 more. [keep] So income goes up by the other $90,000. [net] Take the interest, times one minus the tax rate, [net2] and you have it in one step. [sh] And add the shares, [sh2] all 60,000. Bondholders don't pay anything to convert, so there's no cash to buy any back. This is the if-converted method. [care] Two things can make it harder. [d] If the bonds were sold at a discount or a premium, [d2] add back the interest expense for the year, not the cash coupon. That's the cost that really hit income. [m] And if they were issued during the year, on July 1, say, [m2] count both the interest and the shares for only six months. You can't convert a bond before it exists.

## The preferred stock, and the order (rank)

```screen
# Preferred: add the whole dividend back
table If they had been shares all year | Income goes up by | Shares go up by
- @o Stock options | $0 | 15,000
- @b Convertible bonds | 90,000 | 60,000
- @p Convertible preferred stock | @p1 150,000 | @p2 40,000
text @notax There is no tax step. Preferred dividends are not deductible.
--- @per
# Rank them, lowest first
table | Income ÷ shares | For each new share
- @r1 1. Options | $0 ÷ 15,000 | @r1n $0.00
- @r2 2. Bonds | $90,000 ÷ 60,000 | @r2n $1.50
- @r3 3. Preferred | $150,000 ÷ 40,000 | @r3n $3.75
```

Here's what we have so far, [o] for the options [b] and the bonds. [p] The last one is the preferred stock, and it works the same way. If it had been common stock all year, there'd be no preferred dividends. [p1] So put the $150,000 back, [p2] and add 40,000 shares. [notax] This time there's no tax step, because preferred dividends aren't deductible. That's a favorite wrong answer, so watch for it. [per] Now, before you add anything, put them in order. Divide the income by the shares. It tells you how much income each new share brings with it. [r1] The options bring in shares, and no income at all. [r1n] Zero. [r2] The bonds bring [r2n] $1.50 for each new share. [r3] And the preferred brings [r3n] $3.75. The less a share brings, the more it cuts EPS. So start with the lowest.

## Add them one at a time (steps)

```screen
# Stop when EPS goes up
columns h=370 max=4
- @c0 Basic | $4.00
- @c1 Add options | $3.75
- @c2 green Add bonds | $3.30
- @c3 Add preferred | $3.35
table tight
- @c1 Options | $900,000 ÷ 240,000 | @c1n $3.75
- (hl@leave) @c2 Bonds | $990,000 ÷ 300,000 | @c2n $3.30
- @c3 Preferred | $1,140,000 ÷ 340,000 | @c3n $3.35
--- @trap
# Compare with the EPS just before it
table The preferred brings $3.75 | Compared with | Looks
- @w1 The wrong test | Basic EPS, $4.00 | @w1n Dilutive
- (hl@w2n) @w2 The right test | After the bonds, $3.30 | @w2n Antidilutive
```

Here we go. [c0] Basic EPS is $4. [c1] Add the options. The income stays at $900,000, and the shares go to 240,000. [c1n] That's $3.75. [c2] Add the bonds, with $90,000 of income and 60,000 shares. [c2n] $3.30. [c3] Now try the preferred. $1,140,000, divided by 340,000 shares, [c3n] is $3.35. EPS went up. Diluted EPS is meant to show how bad it could get, so you never add something that makes it look better. [leave] Leave the preferred out. It's called antidilutive. So your $4 could fall as low as $3.30, and that's diluted EPS. [trap] Did you notice the trap? The preferred brings in $3.75 a share. [w1] Compare that with basic EPS of $4, [w1n] and it looks dilutive. [w2] But by the time you get to it, the bonds have already pulled EPS down to $3.30. [w2n] $3.75 would pull it back up. That's why the order matters.

## When there is a loss (loss)

```screen
# A loss leaves nothing to dilute
stack @l1 max=2 A $200,000 loss over 100,000 shares
- @l1 gray 2 ($2.00) a share
stack @l2 max=2 The same loss over 125,000 shares
- @l2 gray 1.6 ($1.60) a share
note @rule A loss from continuing operations ;; @rule2 Diluted EPS equals basic EPS on every line.
text @gain That holds even if net income is positive.
```

There's one case where you can skip all of this. Say that a company loses $200,000 from continuing operations, with 100,000 shares. [l1] That's a loss of $2 a share. Now add 25,000 more shares. [l2] The loss is only $1.60. More shares make a loss look smaller, so every one of them is antidilutive. [rule] So when there's a loss from continuing operations, [rule2] diluted EPS is the same as basic EPS, on every line. [gain] And that's true even if a gain on discontinued operations turns net income positive. The test is always continuing operations.

## The whole thing on one screen (recap)

```screen
# Two numbers each, lowest first, then stop
recap
- @a Options | @a No income, shares net of buybacks
- @b Convertible bonds | @b Interest after tax, all the shares
- @c Convertible preferred | @c The whole dividend, all the shares
- @d Order | @d Lowest income per new share first
- @e Stop | @e When the next one raises EPS
```

Let's put it on one screen. [a] Options add no income, and only the shares that aren't bought back, at the average price. [b] Convertible bonds add interest after tax, and all of their shares. [c] Convertible preferred adds the whole dividend, and all of its shares. [d] Rank them by the income that each new share brings, lowest first. [e] Then add them one at a time, and stop when the next one would raise EPS.

## Your turn (question)

Now you try one from the book. Bear Co. has stock options, convertible bonds, and some preferred stock that can't be converted. There's one number in here that you don't need. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# Options first, then the bonds
[left 56]
table | Income | Shares | EPS
- @p1 Basic | $720,000 | 300,000 | @p1n $2.40
- @p2 Options | 0 | @p2s 5,000 | @p2n $2.36
- @p3 Bonds | 37,500 | @p3n 40,000
- (double) @ok Diluted | $757,500 | 345,000 | $2.20
[right]
answers
- @x1 $2.09 ;; No interest added back
- @x2 $2.10 ;; No shares bought back
- @x3 $2.18 ;; Year-end price, not average
- @ok $2.20
```

Start with basic. [p1] Net income of $750,000, minus $30,000 of preferred dividends, is $720,000. Over 300,000 shares, [p1n] that's $2.40. The preferred can't be converted, so we're done with it. [p2] Next, the 20,000 options. At $30 each, they'd bring in $600,000, and at the average price of $40, that buys back 15,000 shares. So [p2s] 5,000 are new. [p2n] $2.36. [p3] Now the bonds. $50,000 of interest is $37,500 after tax, [p3n] and they add 40,000 shares. That's about 94 cents for each new share, well under $2.36, so they go in. [ok] $757,500, divided by 345,000 shares, is $2.20. [x1] $2.09 adds the bond shares, but forgets the interest. [x2] $2.10 adds all 20,000 option shares, with no buyback. [x3] And $2.18 buys back at $48, the year-end price. That was the number you didn't need.

## Where to go next (outro)

That's diluted earnings per share. [links] The full chapter is free on cpabear.com, along with practice questions and a simulation on this topic. [next] In the next video, we'll meet a business that only writes down cash as it comes and goes, and turn its books into accrual income. [date] See you there.
