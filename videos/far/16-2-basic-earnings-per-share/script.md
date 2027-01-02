---
number: 16.2
title: Basic earnings per share
subtitle: What each common share earned
bear: coins
voice: Tegan
spoken: shine
links: Public Company Reporting: the chapter, practice questions, and a simulation
---

## What did one share earn? (hook)

```screen
# What did __@ti1 one share__ earn?
[left 38]
image pizza 1:1 w=480
[right]
big @d1 Earnings per share (EPS)
list plain
- @d2 The whole pizza: __@d2b the profit__ // for the common shareholders
- @d3 The slices: __@d3b the common shares__
- @d4 EPS is __@d4b* the size of one slice__
--- @nv
# NVIDIA reported the same year __@ti2 twice__
logo nvidia
[left 32]
image graphics-card 1:1 w=400
[right]
table Its fiscal 2024 | 10-K for 2024 | 10-K for 2026
- @n1 Net income | $29.8 billion | @n3 $29.8 billion
- @n2 Basic EPS | ((@n2b=black $12.05)) | @n4 ((@n4b $1.21))
text @n5 And __@n5b* both numbers are right__
small Net income is rounded. From NVIDIA's Forms 10-K // for fiscal 2024 and fiscal 2026.
```

Earnings per share, or EPS, tells you what [ti1] one share of a company's common stock earned in a year. [d1] Think of a pizza. [d2] The whole pizza is [d2b] the profit that belongs to the common shareholders. [d3] You cut it into one slice for each [d3b] common share. [d4] And EPS is [d4b] the size of one slice. [nv] Now look at NVIDIA, which designs computer chips. [n1] In its fiscal 2024, it earned about $29.8 billion. [n2] Its annual report said that was [n2b] $12.05 a share. [n3] Two years later, it reported [ti2] the same year again, with the same profit. [n4] But now it was [n4b] $1.21 a share. [n5] Nobody made a mistake. [n5b] Both numbers are right, and soon you'll know why. [title] In this video, we'll see why [halves] the easy answer is wrong, and we'll fix [top] the top, and then [bottom] the bottom. We'll [eps] put them together, and see what happens [loss] when there's a loss. Then comes [split] a stock split, [prior] which changes last year, too, and [dates] two more dates to watch.

## The easy answer is wrong twice (halves)

```screen
# Kodiak Corp. makes __@ti1 frozen pizza__
[left 38]
image pizza-line 1:1 w=500
[right]
table Year 2 |
- @k1 Net income | ((@k1b=black $800,000))
- @k2 Common shares, // December 31 | ((@k2b=black 120,000))
- (total) @k3 Divided | ((@k3b=black $6.67))
text @k4 That is __@k4b=yellow* wrong, twice__
--- @w0
# __@ti2 Both halves__ need work
buckets h=210
- @w1 ![slice-first] The top
  - @w5 Part of the profit is for // __@w2* the preferred shareholders__
- @w3 ![option-shares] The bottom
  - @w6 120,000: the __@w6b last day's__ count
  - @w7 That was __@w4=yellow* not // the count all year__
```

Let's use a company that really does make pizza. [ti1] Kodiak makes frozen pizza, and sells it to grocery stores. [k1] In Year 2, its net income is [k1b] $800,000. [k2] On December 31, it has [k2b] 120,000 common shares outstanding. [k3] Divide one by the other, and you get [k3b] $6.67. [k4] That's wrong, and [k4b] it's wrong twice. [w0] [ti2] Both halves need work. [w1] Look at the top. Kodiak also has preferred stock, so [w5] part of that profit is for [w2] the preferred shareholders. [w3] Now the bottom. [w6] 120,000 is the count on [w6b] the last day. [w7] But Kodiak sold some shares during the year, and bought some back, so that [w4] wasn't the count all year.

## The top: preferred comes first (top)

```screen
# Preferred shareholders __@ti1 take the first slice__
eq @p1 10,000 shares × $100 | @p2 × 5% | @p3 = __@p3b $50,000__
stack max=800 Net income: $800,000
- @p4 green 50
- @p5 gray 750 __@p5b* $750,000__ ;; __@p6 Income available to common shareholders__
text @p7 The green part is __@p7b the preferred dividend__
--- @c0
# It depends on __@ti2 the kind of preferred stock__
table Subtract for Year 2 | If it is declared | If it is skipped
- @c1 __@c1b* Cumulative__ | @c2 $50,000 | @c3 ((@c3b $50,000))
--- @c7
# A cumulative dividend __@c7b* is still owed__
[left 38]
image slice-first 1:1 w=480
[right]
list plain
- @c8 The board can skip it // __@c8b this year__
- @c9 But it has to be paid __@c9b* before // the common shareholders // get anything__
--- @c4
# It depends on the kind of preferred stock
table Subtract for Year 2 | If it is declared | If it is skipped
- @c1 Cumulative | @c2 $50,000 | @c3 $50,000
- @c4 __@c4b* Noncumulative__ | @c5 $50,000 | @c6 ((@c6b=black $0))
--- @two
# __@ti4=yellow Two years skipped__, but __@ti3 one year subtracted__
stack max=100 Owed to the preferred shareholders: __@a0 $100,000__
- @a1 gray 50 $50,000 for Year 1 ;; __@a1b=yellow Already came off__ in Year 1
- @a2 green 50 $50,000 for Year 2 ;; __@a2b* Comes off now__
eq @a3 $800,000 - $50,000 | @a4 = __@a4b $750,000__
```

Start with the top. [ti1] Preferred shareholders take the first slice. [p1] Kodiak has 10,000 shares of preferred stock, with a par value of $100, [p2] and it pays 5%. [p3] That's [p3b] $50,000 a year. [p4] Take that [p7] [p7b] off the profit, [p5] and [p5b] $750,000 is left. It has a long name: [p6] income available to common shareholders. [c0] But which dividends do you take off? It depends on [ti2] the kind of preferred stock. [c1] Say that it's [c1b] cumulative. [c2] If the board declares the dividend, you subtract it. [c3] And if the board skips it, [c3b] you still subtract it. [c7] Why? Because the company [c7b] still owes that money. [c8] The board can skip the dividend [c8b] this year. [c9] But it has to pay it, some day, [c9b] before the common shareholders get anything. [c4] With [c4b] noncumulative stock, a dividend that's skipped is gone for good. [c5] So subtract it if it's declared. [c6] If it's skipped, subtract [c6b] nothing. [two] Here's how the exam makes that harder. Kodiak's preferred stock is cumulative. [ti4] Say that it skipped the dividend in Year 1 and in Year 2. [a0] Now it owes $100,000. How much comes off for Year 2? [ti3] Only one year. [a1] The first $50,000 [a1b] already came off in Year 1. [a2] The second $50,000 [a2b] comes off now. [a3] So the top is [a4] still [a4b] $750,000.

## The bottom: shares over the year (bottom)

```screen
# The count __@ti1 changed twice__ in Year 2
cards h=230
- @e1 ![shares] __@e1b January 1__ ;; 100,000 shares
- @e2 ![option-shares] __@e2b April 1__ ;; Sells 40,000 // new ones
- @e3 ![buy-back] __@e3b October 1__ ;; Buys 20,000 // back
text @e4 Treasury stock __@e4b=yellow is not outstanding__
--- @ch
# Which count __@ti2 do you divide by__?
chart h=560 x=0..12 y=0..150000:50000 xt="0 January 1, 3 April 1, 9 October 1, 12 December 31"
- @s1 area gray 0,0 0,100000 3,100000 3,0 ;; 100,000
- @s2 area dark 3,0 3,140000 9,140000 9,0 ;; 140,000
- @s3 area gray 9,0 9,120000 12,120000 12,0 ;; 120,000
- @s4 hline green 125000 at=0.2,136000 ;; The average
--- @ba
# Count each share for __@ti3* the months it was there__
svg h=590
<g data-at="m0"><path class="gr" d="M0 56H960M0 44V68M80 50V62M160 50V62M240 44V68M320 50V62M400 50V62M480 50V62M560 50V62M640 50V62M720 44V68M800 50V62M880 50V62M960 44V68" /><text class="ax" x="0" y="26">January 1</text><text class="ax" x="240" y="26">April 1</text><text class="ax" x="720" y="26">October 1</text><text class="ax" x="1150" y="26" text-anchor="middle">Months</text><text class="ax" x="1500" y="26" text-anchor="end">Counts as</text></g>
<g data-at="r1"><text x="0" y="130">100,000 from the start</text></g><g data-at="r1" data-fx="sweep"><bar x="0" y="150" width="960" height="52" class="gray" /></g>
<g data-at="r1b"><text x="1150" y="192" text-anchor="middle" hl="r1b">12 of 12</text></g><g data-at="r1c"><text x="1500" y="192" text-anchor="end" ring="r1c=black">100,000</text></g>
<g data-at="r2"><text x="240" y="272">40,000 sold</text></g><g data-at="r2" data-fx="sweep"><bar x="240" y="292" width="720" height="52" class="green" /></g>
<g data-at="r2b"><text x="1150" y="334" text-anchor="middle" hl="r2b">9 of 12</text></g><g data-at="r2c"><text x="1500" y="334" text-anchor="end" ring="r2c=black">30,000</text></g>
<g data-at="r3"><text x="960" y="414" text-anchor="end">20,000 bought back</text></g><g data-at="r3" data-fx="sweep"><bar x="720" y="434" width="240" height="52" class="hatch" /></g>
<g data-at="r3b"><text x="1150" y="476" text-anchor="middle" hl="r3b">3 of 12</text></g><g data-at="r3c"><text x="1500" y="476" text-anchor="end" ring="r3c=black">(5,000)</text></g>
<g data-at="r4"><path class="gr" d="M1060 516H1510" /><text x="960" y="572" text-anchor="end" font-weight="500">Weighted average</text><text x="1500" y="572" text-anchor="end" font-weight="500" ring="r4b">125,000</text></g>
--- @why
# Why only nine months? __@ti4 Follow the money__
[left 38]
image option-shares 1:1 w=480
[right]
list plain
- @y1 Investors paid __@y1b on April 1__
- @y2 So Kodiak Corp. used their money // for __@y2b* nine months__
- @y3 Those shares count // for __@y3b nine months, too__
--- @ck
# Check it: __@ti5 cut the year in three__
table The count | Shares | Months | Counts as
- @q1 January to March | 100,000 | 3 of 12 | ((@q1b=black 25,000))
- @q2 April to September | 140,000 | 6 of 12 | ((@q2b=black 70,000))
- @q3 October to December | 120,000 | 3 of 12 | ((@q3b=black 30,000))
- (double) @q4 Weighted average | | | ((@q4b 125,000))
```

Now the bottom, and this is where many people get lost. The count [ti1] changed twice. [e1] Kodiak began [e1b] the year with 100,000 common shares. [e2] On [e2b] April 1, it sold 40,000 new ones. [e3] And on [e3b] October 1, it bought 20,000 back, as treasury stock. [e4] Those [e4b] aren't outstanding anymore. [ch] So the count was [s1] 100,000, [s2] then 140,000, [s3] and then 120,000. Which one [ti2] do you divide by? None of them. The profit was earned all year, [s4] so you want the average for the whole year. [ba] To find it, draw [m0] the twelve months, and count each share for [ti3] the months it was there. [r1] The first 100,000 were there for [r1b] all twelve, [r1c] so they count in full. [r2] The new ones came on April 1, so they were there for [r2b] nine. Nine twelfths of 40,000 is [r2c] 30,000. [r3] The ones that Kodiak bought back were gone for [r3b] the last three. That takes off [r3c] 5,000. [r4] So the weighted average is [r4b] 125,000 shares. [why] Why is that fair? [ti4] Follow the money. [y1] Investors paid for the new shares [y1b] on April 1. [y2] So Kodiak only had their money to work with for [y2b] nine months, [y3] and the shares count for [y3b] nine months. Remember that reason, because we'll need it again. [ck] You can check the average another way. [ti5] Cut the year into three pieces. [q1] Three months at 100,000 [q1b] is 25,000. [q2] Six months at 140,000 [q2b] is 70,000. [q3] And three months at 120,000 [q3b] is 30,000. [q4] Together, that's [q4b] 125,000 again.

## Put the two halves together (eps)

```screen
# Each common share __@ti1 earned $6.00__
[left 38]
image pizza 1:1 w=480
[right]
list plain
- @e1 The pizza: $750,000
- @e2 The slices: 125,000 shares
- @e3 One slice: __@e3b* $6.00__
--- @st
# __@ti3 Basic EPS__ goes under net income
statement Kodiak Corp. ;; The bottom of the income statement | Year 2
- @f1 Net income | $800,000
- (label) @f2 Earnings per common share |
- @f3 > Basic | ((@f3b $6.00))
text @f4 A public company __@f4b has to show it here__
--- @mi
# Every mistake __@ti2 gives a bigger number__
svg h=600
<rect x="0" y="460" width="1450" height="3" style="fill:var(--text)" />
<g data-at="m1"><column x="50" y="117.1" width="210" height="342.9" class="green" /><text x="155" y="516" text-anchor="middle">Right</text><text x="155" y="93.1" text-anchor="middle" font-weight="500" ring="m1b">$6.00</text></g>
<g data-at="m2"><column x="430" y="94.3" width="210" height="365.7" class="gray" /><text x="535" y="516" text-anchor="middle">No preferred</text><text x="535" y="558" text-anchor="middle">dividend</text><text x="535" y="70.3" text-anchor="middle" font-weight="500" ring="m2b=black">$6.40</text></g>
<g data-at="m3"><column x="810" y="102.9" width="210" height="357.1" class="gray" /><text x="915" y="516" text-anchor="middle">Shares on</text><text x="915" y="558" text-anchor="middle">December 31</text><text x="915" y="78.9" text-anchor="middle" font-weight="500" ring="m3b=black">$6.25</text></g>
<g data-at="m4"><column x="1190" y="79.0" width="210" height="381.0" class="gray" /><text x="1295" y="516" text-anchor="middle">Both</text><text x="1295" y="558" text-anchor="middle">mistakes</text><text x="1295" y="55" text-anchor="middle" font-weight="500" ring="m4b=black">$6.67</text></g>
```

Now put the halves together. [e1] $750,000, [e2] divided by 125,000 shares, [e3] is [e3b] $6. So [ti1] that's what each common share earned. [st] It goes at the bottom of the income statement, [f1] right under net income. [f2] There, [f3] it's called [ti3] basic EPS, [f3b] $6. [f4] A public company [f4b] has to show it here, on the statement itself. A private company doesn't have to. [mi] And look at what the mistakes do. [m1] The right answer is [m1b] $6. [m2] Forget the preferred dividend, and you get [m2b] $6.40. [m3] Divide by the shares on December 31, and it's [m3b] $6.25. [m4] Do both, and you're back at [m4b] $6.67. So if you leave out a step, here, [ti2] the number always comes out too high.

## When there is a loss (loss)

```screen
# What if Kodiak Corp. __@ti1 loses $200,000__?
stack max=250 What the common shareholders lose
- @l1 gray 200 $200,000 ;; The loss
- @l2 green 50 $50,000 ;; __@l2b* And the dividend__
eq @l3 ($250,000) ÷ 125,000 shares | @l4 = __@l4b ($2.00)__
text @l5 Taking the dividend off the loss gives (__@l5b=yellow $1.20__), and that is wrong
--- @rs
# What if it sells __@ti2 its restaurants__?
buckets h=250
- @u5 ![pizza-line] Frozen pizza
  - @u6 __@u6b Continuing__ operations
  - @u6 A loss of __@u6c $200,000__
- @u7 ![restaurant] Restaurants, sold
  - @u8 __@u8b* Discontinued__ operations
  - @u8 A profit of __@u8c $1,000,000__
text @u9 Net income: __@u9b* still $800,000__
--- @wl
# Which line takes __@ti4 the dividend__?
table Kodiak Corp. | Amount | Preferred | __@g7 Per share__
- @g1 Continuing operations | ($200,000) | @g3 __@g3b* ($50,000)__ | @g3c ((@g3d=black ($2.00)))
- @g2 Discontinued operations | 1,000,000 | @g4 __@g4b=yellow* None__ | @g4c ((@g4d=black 8.00))
- (total) @g5 Net income | $800,000 | @g6 __@g6b* ($50,000)__ | @g6c ((@g6d $6.00))
--- @fa
# Where does __@ti3 each EPS__ go?
buckets h=190
- @h1 ![report] On the income statement
  - @h1 __@h1b Continuing operations__
  - @h3 __@h3b Net income__
- @h2 ![notes] There, or in the notes
  - @h2 __@h2b* Discontinued operations__
```

But what if [ti1] Kodiak had lost $200,000 instead? [l1] The common shareholders bear that loss. [l2] And the preferred dividend still comes first, so they bear [l2b] that, too. [l3] Together, that's $250,000, [l4] or a loss of [l4b] $2 a share. [l5] A common mistake is to take the dividend off the loss, as if it helped. That gives you [l5b] $1.20. [rs] Now go back to the first numbers, and say that Kodiak also had [ti2] a chain of restaurants, and sold it. [u5] The frozen pizza, which it keeps, [u6] is its [u6b] continuing operations, and it [u6c] lost $200,000. [u7] The restaurants [u8] are [u8b] discontinued operations, and after tax, they [u8c] made $1,000,000. [u9] Put them together, and net income is [u9b] still $800,000. [wl] [g1] [g2] So which line takes [ti4] the preferred dividend? [g3] It comes off [g3b] continuing operations, [g3c] and that's the same loss of [g3d] $2. [g4] Discontinued operations [g4b] take no dividend. [g4c] Just divide by the shares, and it's [g4d] $8. [g5] And net income [g6] [g6b] does take the dividend, [g6c] so it's still [g6d] $6. Check it [g7] down the column: minus 2, plus 8, is 6. [fa] So [ti3] where do they go? [h1] EPS for [h1b] continuing operations [h3] and for [h3b] net income has to be on the income statement itself. [h2] The number for [h2b] discontinued operations can go there, or in the notes.

## A split: the same pizza, more slices (split)

```screen
# On December 1, __@ti1 it splits its stock__
[left 44]
image four-eight 3:2 w=640
[right]
table __@tw 2-for-1__ | Before | After
- @t1 One owner's shares | 1 | ((@t1b=black 2))
- @t2 EPS | $6.00 | ((@t2b=black $3.00))
- (total) @t3 The owner's part | $6.00 | ((@t3b $6.00))
text @t4 Do the new shares count for __@t4b one month__?
--- @mo
# __@ti2 Did money come in?__
buckets h=200
- @o1 ![option-shares] New shares, sold
  - @o1 Money came in __@o1b on April 1__
  - @o2 Count them __@o2b* from that day__
- @o3 ![split-share] New shares, from a split
  - @o3 __@o3b=yellow No money__ came in
  - @o4 Count them __@o4b* from the start__
--- @re
# So double __@ti3 every count__ before the split
chart h=540 x=0..12 y=0..300000:100000 xt="0 January 1, 3 April 1, 9 October 1, 11 Split"
- @u1 line dark 0,100000 3,100000 3,140000 9,140000 9,120000 11,120000 11,240000 12,240000 at=4.1,75000 ;; As it happened
- @u2 line green 0,200000 3,200000 3,280000 9,280000 9,240000 12,240000 at=4.1,215000 ;; Restated for the split
eq @u3 $750,000 | @u4 ÷ 250,000 shares | @u5 = __@u5b* $3.00__
```

I've left something out. On December 1, Kodiak also [ti1] split its stock, [tw] two for one. That's like taking the same pizza, and cutting every slice in half. [t1] If you had one share, now you have [t1b] two. [t2] Each one earns [t2b] $3, not $6. [t3] So your part is [t3b] the same as before. [t4] Do the new shares count for [t4b] one month, because they came in December? [mo] Use the reason from before. [ti2] Did money come in? [o1] When Kodiak sold shares, the money came in [o1b] on April 1, [o2] so they count [o2b] from that day. [o3] In a split, [o3b] nobody pays anything. [o4] So the new shares count [o4b] from the start, as if they'd always been there. [re] Here's the count [u1] as it happened, with a jump in December. [u2] And here it is restated. Take [ti3] every count from before the split, and double it, back to January 1. [u3] So the top is still $750,000, [u4] and the average is 250,000 shares. [u5] That's [u5b] $3 a share.

## Why last year changes, too (prior)

```screen
# Put Year 1 __@ti1 beside it__, and something is wrong
[left 62]
svg h=560
<rect x="0" y="430" width="870" height="3" style="fill:var(--text)" />
<g data-at="x1"><column x="90" y="63.3" width="230" height="366.7" class="gray" /><text x="205" y="486" text-anchor="middle">Year 1, as reported</text><text x="205" y="39.3" text-anchor="middle" font-weight="500" ring="x1b=black">$5.50</text></g>
<g data-at="x2"><column x="550" y="230.0" width="230" height="200.0" class="green" /><text x="665" y="486" text-anchor="middle">Year 2</text><text x="665" y="206" text-anchor="middle" font-weight="500" ring="x2b">$3.00</text></g>
<g data-at="x5"><text x="205" y="534" text-anchor="middle" hl="x5">Big slices</text></g><g data-at="x6"><text x="665" y="534" text-anchor="middle" hl="x6">Small slices</text></g>
[right]
text @x3 It looks like // __@x3b=yellow a terrible year__
text @x4 But Kodiak Corp. // __@x4b* earned more__
--- @yy
# So __@ti2 restate Year 1__, too
table Year 1 | As reported | Restated
- @z1 For common shareholders | $550,000 | $550,000
- @z2 Shares | 100,000 | ((@z2b=black 200,000))
- (total) @z3 EPS | $5.50 | ((@z3b $2.75))
text @z4 From $2.75 to $3.00, it was __@z4b a good year__
text @z5 Go back to __@z5b* the start of the earliest year shown__
--- @nw
# NVIDIA did __@ti3 the same thing__
logo nvidia
big @v0 June 2024: __@v0b a 10-for-1 split__
table Its fiscal 2024 | Before the split | After it
- @v1 Shares, on average | ((@v1a=black 2.47 billion)) | ((@v1b=black 24.7 billion))
- @v2 Basic EPS | $12.05 | ((@v2b $1.21))
text @v3 "...have been retrospectively adjusted // __@v3b=line to reflect the Stock Split__."
small NVIDIA's Forms 10-K for fiscal 2024 and fiscal 2026. Share counts are rounded.
```

But the annual report shows two years, side by side. [x1] Put Year 1 [ti1] beside it, at the [x1b] $5.50 that Kodiak first reported, [x2] and then [x2b] $3. [x3] It looks like [x3b] a terrible year. [x4] But Kodiak [x4b] earned more. The first number is for [x5] big slices, and the second one is for [x6] small ones. [yy] So go back, and [ti2] restate Year 1, too. [z1] The profit for the common shareholders doesn't change. [z2] The shares double, [z2b] to 200,000, [z3] and EPS becomes [z3b] $2.75. [z4] Now you can see that it was [z4b] a good year. [z5] The rule is to go back to [z5b] the start of the earliest year in the report. [nw] And that's [ti3] what NVIDIA did. [v0] In June 2024, it [v0b] split its stock ten for one. [v1] So in its next reports, the average for that older year went from [v1a] 2.47 billion shares [v1b] to 24.7 billion. [v2] Ten times the shares, so a tenth of the EPS: [v2b] $1.21. [v3] Its report says that the amounts "have been retrospectively adjusted [v3b] to reflect the Stock Split."

## A stock dividend, and a late split (dates)

```screen
# What if it was __@ti1 a 10% stock dividend__?
[left 38]
image shares 1:1 w=460
[right]
list plain
- @h5 For every 10 shares, __@h5b one more__
- @h6 __@h6b=yellow No money__ comes in
- @h7 So go back to the start, // and __@h7b* multiply by 1.1__
--- @sd
# The stock dividend comes __@ti3 on July 1__
svg h=590
<g data-at="sd"><path class="gr" d="M0 56H960M0 44V68M80 50V62M160 50V62M240 44V68M320 50V62M400 50V62M480 44V68M560 50V62M640 50V62M720 44V68M800 50V62M880 50V62M960 44V68" /><text class="ax" x="0" y="26">January 1</text><text class="ax" x="240" y="26">April 1</text><text class="ax" x="480" y="26" hl="ju">July 1</text><text class="ax" x="720" y="26" hl="oc">October 1</text><text class="ax" x="1150" y="26" text-anchor="middle">Months</text><text class="ax" x="1500" y="26" text-anchor="end">Counts as</text></g>
<g data-at="b1"><text x="0" y="130" hl="b1b">100,000 × 1.1 = 110,000</text></g><g data-at="b1" data-fx="sweep"><bar x="0" y="150" width="960" height="52" class="gray" /></g>
<g data-at="b1c"><text x="1150" y="192" text-anchor="middle">12 of 12</text><text x="1500" y="192" text-anchor="end" ring="b1c=black">110,000</text></g>
<g data-at="b2"><text x="240" y="272" hl="b2b">40,000 × 1.1 = 44,000</text></g><g data-at="b2" data-fx="sweep"><bar x="240" y="292" width="720" height="52" class="green" /></g>
<g data-at="b2c"><text x="1150" y="334" text-anchor="middle">9 of 12</text><text x="1500" y="334" text-anchor="end" ring="b2c=black">33,000</text></g>
<g data-at="b3"><text x="960" y="414" text-anchor="end" hl="b3b=yellow">20,000 bought back, no change</text></g><g data-at="b3" data-fx="sweep"><bar x="720" y="434" width="240" height="52" class="hatch" /></g>
<g data-at="b3c"><text x="1150" y="476" text-anchor="middle">3 of 12</text><text x="1500" y="476" text-anchor="end" ring="b3c=black">(5,000)</text></g>
<g data-at="b4"><path class="gr" d="M1060 516H1510" /><text x="960" y="572" text-anchor="end" font-weight="500">Weighted average</text><text x="1500" y="572" text-anchor="end" font-weight="500" ring="b4b">138,000</text></g>
--- @la
# What if the split comes __@ti2 after year-end__?
timeline 0..6 pad=150
- @i1 year gray 0..2.5 Year 2
- @i1 year gray 2.5..6 Year 3
- @i1 2.5 __@i1b December 31__ ;; The year ends
- @i2 4 __@i2b February 10__ ;; The split
- @i3 5.5 __@i3b March 1__ ;; The statements // are issued
text @i4 It comes before they are issued, so __@i4b* restate anyway__
```

There are two more things to know. First, say that it wasn't a split, but [ti1] a 10% stock dividend. [h5] For every 10 shares you have, you get [h5b] one more. [h6] Again, [h6b] no money comes in, [h7] so go back to the start, and [h7b] multiply by 1.1. [sd] Put the stock dividend [ti3] on [ju] July 1. [b1] The first 100,000 shares become [b1b] 110,000, [b1c] for the whole year. [b2] April's shares came before the dividend, so multiply those, too. [b2b] 44,000, for nine months, [b2c] is 33,000. [b3] But the shares from October were bought back [oc] after the dividend. They're already new shares, so [b3b] leave them alone. [b3c] Take off 5,000. [b4] The average is [b4b] 138,000. [la] Second, what if the split comes [ti2] after the year is over? [i1] The year ends on [i1b] December 31. [i2] Kodiak splits its stock on [i2b] February 10, [i3] and its statements come out on [i3b] March 1. [i4] The split came before the statements were issued, so [i4b] restate them anyway. Their readers will already own the new shares.

## The whole thing on one screen (recap)

```screen
# Fix the top, fix the bottom, and divide
recap
- @j1 :pizza: The top | Net income __@j1b* less preferred dividends__
- @j2 :repeat: Cumulative | One year's dividend, __@j2b* declared or not__
- @j3 :calendar-days: The bottom | Common shares, __@j3b* weighted by months__
- @j4 :trending-down: A loss | The dividend makes it __@j4b* bigger__
- @j5 :scissors: A split or stock dividend | __@j5b* Restate every year shown__
- @j6 :clock: Shares after the split | __@j6b=yellow* Leave them alone__
```

Here's the whole thing. [j1] The top is net income, [j1b] less preferred dividends. [j2] If they're cumulative, take off one year's dividend, [j2b] declared or not. [j3] The bottom is common shares, [j3b] weighted by the months they were there. [j4] If there's a loss, the dividend makes it [j4b] bigger. [j5] For a split or a stock dividend, [j5b] restate every year in the report. [j6] And [j6b] leave alone any shares that come after it.

## Where to go next (outro)

[links] So when a question gives you new shares, ask if any money came in. That tells you where to start counting. [next] In the next video, we'll ask how small a slice could get, if everybody who could become a shareholder did. That's diluted earnings per share. [date] One video at a time.
