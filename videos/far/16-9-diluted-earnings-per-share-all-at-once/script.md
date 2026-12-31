---
number: 16.9
title: Diluted earnings per share, // all at once
subtitle: Options, preferred stock, and bonds in one company, in the right order, and a year with a loss
bear: calculator
voice: Rob
spoken: shine
strip: Basic EPS | Incremental rank | Step-by-step | Mid-year & loss
links: Public Company Reporting: the chapter, practice questions, and a simulation
---

## One company, every dilutive security (hook)

```screen
# Order decides __@ti1 which securities enter diluted EPS__
[left 38]
image diluted-eps-pecking-order 1:1 w=490
[right]
big @h1 Under __@h1b ASC 260__, complex structures
list plain
- @h2 Report __@h2b* basic and diluted__ earnings per share (EPS)
- @h3 Rank securities from __@h3b* lowest to highest__ // incremental EPS
- @h4 Stop the moment EPS __@h4b=yellow* would go up__
--- @tr
# Why testing against __@ti2=yellow basic EPS alone__ fails
[left 38]
image servers 1:1 w=460
[right]
big @t1 Meet Panda Tech Inc., Year 1
list plain
- @t2 Holds __@t2b options, warrants, convertible bonds__, // and __@t2c convertible preferred stock__
- @t3 A security below basic EPS can still // be __@t3b=yellow* antidilutive__ later in line
--- @ls
# And what if Year 2 has __@ti3=yellow a loss__?
[left 38]
image share-drop 1:1 w=460
[right]
list plain
- @l1 __@l1b* Continuing operations__ is the control number
- @l2 A continuing loss makes every potential // share __@l2b=yellow antidilutive__ on every line
```

When a public company has options, convertible bonds, and convertible preferred stock all at once, [ti1] the order you test them changes the final answer. [h1] Under [h1b] ASC 260, a company with a complex capital structure [h2] reports both [h2b] basic and diluted earnings per share, or EPS. [h3] Rank every potential common share from [h3b] lowest to highest incremental EPS, add them one at a time, [h4] and stop the moment diluted EPS [h4b] would go up. [tr] Why? Testing against [ti2] basic EPS alone traps candidates. [t1] Meet Panda Tech Inc. in Year 1. [t2] It has [t2b] options, warrants, convertible bonds, and [t2c] convertible preferred stock. [t3] We'll see a security below basic EPS turn [t3b] antidilutive once earlier securities pull EPS down. [ls] Then in Year 2, [ti3] we'll add a loss: [l1] [l1b] continuing operations is always the control number, [l2] making every extra share [l2b] antidilutive even with positive net income. [title] In this video, we'll [basic] compute basic earnings per share, [pieces] measure options, bonds, and preferred stock, [rank] line them up in pecking order, [midyear] handle mid-year conversions and exercises, [loss] and solve a year with a continuing loss.

## Basic EPS for Panda Tech Inc. (basic)

```screen
strip 1
# Basic EPS: subtract __@ti1 preferred dividends__
bridge h=330 max=1300000 $
- @n1 (start) Net // income | ((@n1a=black 1160000))
- @n2 Preferred // dividends | ((@n2a -200000))
- @n3 (total) Available // to common | ((@n3a* 960000))
text @n4 25,000 shares, 8%, $100 par cumulative preferred: __@n4b* $200,000__
--- @pd
# Preferred dividend rules: __@ti4 cumulative vs. noncumulative__
buckets h=170
- @p1 ![shares] __@p1b* Cumulative preferred__
  - @p2 Subtract current year // __@p2b whether declared or not__
  - @p3 Prior arrears: __@p3b=yellow never subtracted again__
- @p4 ![check] __@p4b Noncumulative preferred__
  - @p5 Subtract __@p5b* only if declared__
--- @dn
# Denominator: __@ti2 weighted average common shares__
timeline 0..12 pad=0
- @d0 year gray 0..12 Year 1
- @d1 span gray 0..12 180,000 shares all year (12/12): __@d1b 180,000__
- @d2 span row=2 green 6..12 40,000 issued July 1 (6/12): __@d2b +20,000__
- @d2 6 w=320 __@d2c July 1__ ;; Issued 40,000 shares
text @d3 Weighted average common shares outstanding: __@d3b* 200,000__
--- @bs
strip done 1 @b3 $4.80
# Panda Tech Inc.'s __@ti3 basic EPS is $4.80__
[left 38]
image shareholders 1:1 w=450
[right]
eq @b1 $960,000 ÷ 200,000 shares
eq @b2 = ((@b3* $4.80))
text @b4 Our starting benchmark for __@b4b Year 1__
```

Start with basic EPS for Year 1. [n1] Panda Tech Inc. earns [n1a] $1.16 million in net income. [n2] Because preferred shareholders have first claim, subtract [n2a] preferred dividends for [ti1] the year, [n4] on 25,000 cumulative preferred shares, or [n4b] $200,000. [n3] Income available to common shareholders is [n3a] $960,000. [pd] Watch [ti4] the preferred dividend rule. [p1] For [p1b] cumulative preferred, [p2] subtract the current year's dividend [p2b] whether declared or not, [p3] and [p3b] never subtract prior-year arrears again. [p4] For [p4b] noncumulative preferred, [p5] subtract dividends [p5b] only if declared. [dn] Now the denominator: [ti2] weighted average common shares outstanding, weighted by time. [d0] On January 1, [d1] 180,000 common shares are outstanding all year, so all of them [d1b] count in full. [d2] On [d2c] July 1, the company issues 40,000 new shares for six months, adding [d2b] 20,000 weighted shares. [d3] That makes [d3b] 200,000 weighted average common shares. [bs] Divide [b1] $960,000 by 200,000 shares, [b2] and [ti3] basic EPS is [b3] $4.80, [b4] our starting benchmark for [b4b] Year 1.

## Measure each potential share (pieces)

```screen
strip 2
# Security 1: __@ti1 options and warrants__
[left 38]
image option-shares 1:1 w=460
[right]
big @o1 Average stock price: __@o1b* $50__ (year-end: $60)
list plain
- @o2 __@o2b 80,000 options__ at $25 exercise: // in the money
- @o3 __@o3b=yellow 10,000 warrants__ at $55 exercise: // out of the money
--- @ts
# Treasury stock method: __@ti2 40,000 net new shares__
stack max=80000 80,000 options exercised at $25 ($2,000,000 proceeds)
- @t1 gray 40000 __@t1b 40,000__ ;; Bought back at $50 avg.
- @t2 green 40000 __@t2b* 40,000__ ;; Net new shares added
eq @t3 Numerator: $0; | @t4 incremental EPS: __@t4b* $0.00__
--- @wr
# Leave __@ti3=yellow out-of-the-money warrants__ out
[left 38]
image buy-back 1:1 w=450
[right]
list plain
- @w1 Exercise price ($55) exceeds // __@w1b* $50 average market price__
- @w2 Ignore the __@w2b=yellow $60 year-end price__
- @w3 Excluded as __@w3b=yellow* antidilutive__ (disclosed in notes)
--- @bd
# Security 2: __@ti4 convertible bonds__ issued at a discount
[left 38]
image bond 1:1 w=450
[right]
big @c1 $2,000,000 face, 5% stated, // converts to __@c1b 60,000 shares__
list plain
- @c2 Cash coupon: $100,000
- @c3 Discount amortized: __@c3b +$20,000__
- @c4 Interest expense: __@c4b* $120,000__ (tax rate: 25%)
--- @bt
# If-converted bonds: add back __@ti5 after-tax interest expense__
stack max=120000 Year 1 bond interest expense: $120,000
- @k1 gray 30000 $30,000 ;; Tax shield lost (25%)
- @k2 green 90000 __@k2b* $90,000__ ;; Added back to numerator
eq @k3 $90,000 ÷ 60,000 shares | @k4 = __@k4b* $1.50__ per share
--- @pr
# Security 3: __@ti6 convertible preferred stock__
[left 38]
image shares 1:1 w=450
[right]
big @p1 25,000 shares, 8%, $100 par
list plain
- @p2 Dividend added back: __@p2b* $200,000__ // (__@p2c=yellow no tax adjustment__)
- @p3 Converts 2-for-1 into __@p3b 50,000 shares__
--- @pr2
# Preferred incremental EPS: __@ti8 $4.00 per share__
eq @q1 $200,000 preferred dividend ÷ 50,000 shares
eq @q2 = ((@q2b* $4.00)) per share
text @q3 Still below __@q3b $4.80 basic EPS__, so it enters the ranking
--- @cp
strip done 2 @x4 Ranked next
# Bonds vs. preferred stock: __@ti7 the tax difference__
buckets h=170
- @x1 ![bond] Convertible bonds
  - @x2 Add back interest __@x2b* after tax__
  - @x3 Use __@x3b expense__, not cash coupon
- @x4 ![shares] Convertible preferred
  - @x5 Add back full dividend, __@x5b=yellow* zero tax__
  - @x6 Dividends are __@x6b not tax-deductible__
```

Now measure every potential common share, starting with [ti1] options and warrants. [o1] Panda Tech Inc.'s stock averaged [o1b] $50 during Year 1 and closed at $60. [o2] Employees hold [o2b] 80,000 options at $25, well in the money. [o3] Investors also hold [o3b] 10,000 warrants at $55. [ts] Apply the treasury stock method to the options. Assumed exercise brings in $2 million of cash proceeds. [t1] At the $50 average market price, the company repurchases [t1b] 40,000 shares, [t2] leaving [ti2] [t2b] 40,000 net new shares. [t3] Options add zero to income, [t4] so incremental EPS is [t4b] $0.00. [wr] What about [ti3] the 10,000 warrants? [w1] Their $55 exercise price beats the [w1b] $50 average market price. [w2] Always ignore the [w2b] $60 year-end price. [w3] Those warrants are [w3b] antidilutive and excluded. [bd] Security two is [ti4] $2 million of 5% convertible bonds [c1] converting into [c1b] 60,000 shares. [c2] Cash interest is $100,000, [c3] plus [c3b] $20,000 of discount amortization, [c4] making interest expense [c4b] $120,000 at a 25% tax rate. [bt] Under the if-converted method, assume conversion on January 1 and add back [ti5] after-tax interest expense, not the coupon. [k1] Losing the tax shield costs $30,000, [k2] so add [k2b] $90,000 to income. [k3] Divide that by those 60,000 shares: [k4] [k4b] $1.50 per share. [pr] Security three is [ti6] the convertible preferred stock. [p1] If converted on January 1, [p2] add back the full [p2b] $200,000 dividend with [p2c] no tax adjustment, [p3] and add [p3b] 50,000 shares. [pr2] Divide [q1] the dividend by those new shares: [q2] [ti8] [q2b] $4.00 per share, [q3] still below [q3b] $4.80 basic EPS. [cp] Remember [ti7] the tax contrast: [x1] for bonds, add back [x2] [x2b] after-tax [x3] interest [x3b] expense. [x4] For preferred stock, add back full dividends with [x5] [x5b] zero tax, [x6] since dividends are [x6b] not tax-deductible.

## Line them up in pecking order (rank)

```screen
strip 3
# Rank from __@ti1* lowest to highest__ incremental EPS
[left 36]
image diluted-eps-pecking-order 1:1 w=440
[right]
table Rank | Security | Incremental EPS
- @r1 1 | Stock options | ((@r1b* $0.00))
- @r2 2 | Convertible bonds | ((@r2b=black $1.50))
- @r3 3 | Convertible preferred | ((@r3b=black $4.00))
text @r4 Notice all three sit below __@r4b $4.80 basic EPS__
--- @s1
# Step 1: add __@ti2 stock options__ ($0.00 < $4.80)
table Running diluted EPS | Numerator | Shares | EPS
- @a0 Basic EPS | $960,000 | 200,000 | $4.80
- @a1 + Stock options | 0 | 40,000 |
- @a2 (total) After options | $960,000 | 240,000 | ((@a2b* $4.00))
text @a3 Drops from $4.80 to $4.00: __@a3b* dilutive, keep it__
--- @s2
# Step 2: add __@ti3 convertible bonds__ ($1.50 < $4.00)
table Running diluted EPS | Numerator | Shares | EPS
- @b0 After options | $960,000 | 240,000 | $4.00
- @b1 + Convertible bonds | 90,000 | 60,000 |
- @b2 (total) After bonds | $1,050,000 | 300,000 | ((@b2b* $3.50))
text @b3 Drops from $4.00 to $3.50: __@b3b* dilutive, keep it__
--- @s3
# Step 3: test __@ti4=yellow convertible preferred__ ($4.00 vs. $3.50)
table Running diluted EPS | Numerator | Shares | EPS
- @c0 After bonds | $1,050,000 | 300,000 | $3.50
- @c1 + Convertible preferred | 200,000 | 50,000 |
- @c2 (total) If included | $1,250,000 | 350,000 | ((@c2b=yellow* $3.57))
text @c3 $4.00 exceeds running $3.50: __@c3b=yellow* antidilutive, STOP!__
--- @ch
strip done 3 @m3 $3.50 diluted
# Watch EPS step down, then __@ti5 bounce back up__
columns h=340 max=5.4 $
- (legend) green Diluted EPS path
- @m1 Basic | ((@m1b=black 4.80))
- @m2 + Options | ((@m2b=black 4.00))
- @m3 + Bonds // (Diluted EPS) | ((@m3b* 3.50))
- @m4 + Preferred // (Excluded) | ((@m4b=yellow* 3.57))
text @m5 Never compare only to __@m5b=yellow basic EPS__: always test against the __@m5c* running total__
--- @nt
# Disclose __@ti6 the reconciliation__ and excluded securities
[left 36]
image notes 1:1 w=430
[right]
list ticks
- @n1 Reconcile basic to diluted // __@n1b* numerators and denominators__
- @n2 Disclose __@n2b* antidilutive securities__ left out: // 10,000 warrants and 25,000 preferred shares
```

Now line them up in pecking order, from [ti1] lowest to highest incremental EPS. [r1] First, stock options at [r1b] $0.00. [r2] Second, convertible bonds at [r2b] $1.50. [r3] Third, convertible preferred at [r3b] $4.00. [r4] Notice all three sit below [r4b] $4.80 basic EPS. Add them one by one. [s1] Step one: add [ti2] stock options. [a0] Starting from basic EPS, [a1] add zero income and 40,000 shares. [a2] That gives 240,000 shares, dropping EPS to [a2b] $4.00. [a3] EPS fell, so options are [a3b] dilutive. [s2] Step two: add [ti3] convertible bonds, since $1.50 is below $4.00. [b0] From that running base, [b1] add $90,000 and 60,000 shares. [b2] $1.05 million over 300,000 shares equals [b2b] $3.50. [b3] EPS fell again, so bonds are [b3b] dilutive. [s3] Step three: test [ti4] convertible preferred stock. [c0] Running diluted EPS is $3.50. [c1] Adding the preferred dividend and shares [c2] pushes EPS up to [c2b] $3.57. [c3] Even though $4.00 beat $4.80 basic EPS, it exceeds $3.50, so it is [c3b] antidilutive: stop here and leave out anything further down the line. [ch] See the path: [m1] [m1b] $4.80 basic, [m2] [m2b] $4.00 with options, [m3] [m3b] $3.50 with bonds, [m4] then [ti5] bouncing up to [m4b] $3.57 if preferred entered. [m5] Always test against the [m5c] running total, never only [m5b] basic EPS. [nt] In the notes, disclose [ti6] two items: [n1] a reconciliation of basic to diluted [n1b] numerators and denominators, [n2] and every [n2b] antidilutive security left out: the warrants and preferred stock.

## Converted or exercised mid-year (midyear)

```screen
strip 4
# Mid-year events split the year into __@ti1 two pieces__
[left 36]
image calendar 1:1 w=430
[right]
list plain
- @m1 __@m1b After conversion or exercise__: real shares // are already in __@m1c basic EPS__
- @m2 __@m2b* Before the date__: diluted EPS adds // only the __@m2c pre-event fraction__
- @m3 Goal: count shares for __@m3b 12 of 12 months__, // __@m3c=yellow never double-counted__
--- @bc
# Variation 1: $2 million 5% par bonds convert __@ti2 July 1__
blocks 12 ;; Jan 1 (Bonds) | Dec 31 (Shares)
- @b1 green 6
- @b2 gray 6
text @b2c Real shares July-Dec: __@b2d 30,000__ already in basic EPS
text @b1c Still bonds Jan-June: diluted adds __@b1d* 30,000 shares__ + __@b1e* $37,500 interest__
--- @bt2
# Check the __@ti5 full-year bond conversion__ totals
table July 1 bond conversion | Months | Shares | Interest
- @b3 In basic EPS (July-Dec) | 6 of 12 | 30,000 | $0
- @b4 Added for diluted (Jan-June) | 6 of 12 | __@b4b* +30,000__ | __@b4c* +$37,500__
- @b5 (total) Full-year total | 12 of 12 | ((@b5b* 60,000)) | $37,500
--- @ox
# Variation 2: 20,000 options exercised __@ti3 on April 1__
blocks 12 ;; Jan 1 (Options) | Dec 31 (Shares)
- @x1 green 3
- @x2 gray 9
eq @x3 Basic EPS (Apr-Dec): 20,000 × 9/12 | @x4 = __@x4b 15,000 shares__
text @x5 Jan-Mar average market price: __@x5b* $40__ (exercise price: $30)
--- @ox2
# Add only __@ti4 three months__ of option dilution
eq @y1 (20,000 - 15,000 bought back) = 5,000 | @y2 × 3/12 = __@y2b* +1,250 shares__
bridge h=290 max=19000
- @y3 (start) Basic // (Apr-Dec) | ((@y3b=black 15000))
- @y4 Diluted // (Jan-Mar) | ((@y4b +1250))
- @y5 (total) Total in // diluted EPS | ((@y5b* 16250))
--- @cg
# Variation 3: __@ti6 contingently issuable shares__
[left 36]
image plan 1:1 w=430
[right]
big @g1 10,000 bonus shares if 2-year // income hits __@g1b $1,000,000__
list plain
- @g2 Year 1 income ($1.16M) meets // target on Dec 31
- @g3 Basic EPS: __@g3b=yellow* 0 shares__ // (Year 2 loss could undo it)
--- @cg2
# Treat Dec 31 as __@ti7 the end of the contingency period__
buckets h=170
- @g4 Target met on Dec 31 ($1.16M)
  - @g5 Diluted EPS: // __@g5b* +10,000 shares__ (if dilutive)
- @g6 Target not met yet ($800k)
  - @g7 Both basic & diluted: // __@g7b=yellow 0 shares__
```

Now handle three timing variations. First, when a security converts or exercises mid-year, [m1] [ti1] split the year into two pieces. [m1b] After the event, the new shares are already in [m1c] basic EPS. [m2] For months [m2b] before the event, diluted EPS adds only the [m2c] pre-event fraction, [m3] counting [m3b] twelve months total, [m3c] never double-counted. [bc] Variation one: $2 million of 5% par bonds converting into 60,000 shares convert [ti2] July 1. [b2] For July through December, [b2c] [b2d] 30,000 weighted shares are already in basic EPS. [b1] For January through June, [b1c] diluted EPS adds [b1d] 30,000 shares and six months of after-tax interest: $50,000 times 75%, or [b1e] $37,500. [bt2] Check [ti5] the full-year table: [b3] half the shares sit in basic, [b4] plus [b4b] the pre-conversion half and [b4c] six months of after-tax interest, [b5] totaling [b5b] 60,000 shares, never 90,000. [ox] Variation two: 20,000 options at $30 are exercised [ti3] on April 1. [x2] For April through December, [x3] basic EPS counts nine twelfths of those options, [x4] or [x4b] 15,000 shares. [x1] For January through March, [x5] use the pre-exercise [x5b] $40 average price, not the full-year average. [ox2] At $40, the proceeds buy back 15,000 shares, [y1] leaving 5,000 net shares. [y2] Weight for [ti4] three months: [y2b] 1,250 diluted shares. [y3] Combine [y3b] the basic shares [y4] with [y4b] that diluted slice [y5] for [y5b] 16,250 total shares. [cg] Variation three: [ti6] contingently issuable shares. [g1] Panda Tech Inc. promises 10,000 shares if cumulative Years 1 and 2 income reaches [g1b] $1 million. [g2] Year 1 earns $1.16 million. [g3] Basic EPS includes [g3b] zero shares, because a Year 2 loss could still undo it. [cg2] Diluted EPS treats December 31 as [ti7] the end of the contingency period: [g4] with the target met, [g5] add [g5b] 10,000 shares if dilutive; [g6] if income were still short, [g7] include [g7b] zero shares in both.

## A year with a continuing loss (loss)

```screen
# Year 2: a continuing loss, yet __@ti1 positive net income__
[left 36]
image share-drop 1:1 w=440
[right]
big @h0 Panda Tech Inc., Year 2 (200,000 shares)
list plain
- @h1 Continuing operations: __@h1b=yellow ($300,000) loss__
- @h2 Discontinued operations: __@h2b +$900,000 gain__
- @h3 Net income: __@h3b $600,000__
- @h4 Cumulative preferred dividend: __@h4b $200,000__
--- @bs2
# Compute Year 2 __@ti5 basic EPS__ line by line
table Line item (200,000 shares) | For common | Basic EPS
- @l1 Continuing operations | ($500,000) | ((@l1b=yellow* ($2.50)))
- @l2 Discontinued operations | $900,000 | $4.50
- @l3 (total) Net income | $400,000 | ((@l3b=black $2.00))
text @l4 Preferred dividends ($200,000) make a continuing loss __@l4b* larger__
--- @cn
# Continuing operations is __@ti2* the control number__
table Testing 40,000 in-the-money option shares | Per share
- @u1 Basic continuing loss (200,000 shares) | ((@u1b=black ($2.50)))
- @u2 With options (240,000 shares) | ((@u2b=yellow* ($2.08)))
text @u3 Shrinks the loss per share: __@u3b=yellow* antidilutive on EVERY line__
--- @fn
# Diluted EPS equals basic __@ti3 on every single line__
statement Panda Tech Inc., Year 2 ;; Face of the income statement | Basic | Diluted
- @f1 Continuing operations | ($2.50) | ((@f1b* ($2.50)))
- @f2 Discontinued operations | $4.50 | $4.50
- @f3 (double) Net income | $2.00 | ((@f3b* $2.00))
--- @tp
strip done 4 @t2 Same as basic
# Avoid the __@ti6=yellow $1.67 net income trap__
buckets h=170
- @t1 Wrong: include options on net income
  - @t1b $400,000 ÷ 240,000 = // __@t1c=yellow* $1.67__ (violates control number)
- @t2 Right: exclude options everywhere
  - @t2b Diluted = basic = // __@t2c* $2.00__ on net income
--- @rp
# Present both numbers with __@ti4 equal prominence__
[left 36]
image report 1:1 w=440
[right]
list ticks
- @p1 Face of income statement: __@p1b* continuing // operations__ and __@p1c* net income__
- @p2 Discontinued EPS: __@p2b face or notes__
- @p3 Basic and diluted shown with // __@p3b* equal prominence__
```

Finish with Year 2, the exam's favorite antidilution trap: a continuing loss alongside [ti1] positive net income. [h0] With 200,000 common shares, [h1] Panda Tech Inc. reports a [h1b] $300,000 loss from continuing operations, [h2] a [h2b] $900,000 discontinued gain, [h3] and [h3b] $600,000 net income, [h4] plus the [h4b] $200,000 cumulative preferred dividend. [bs2] Compute [ti5] basic EPS line by line: [l1] adding the preferred dividend makes the continuing loss $500,000, or [l1b] negative $2.50 per share. [l2] Discontinued operations add $4.50, [l3] leaving $400,000 for common, or [l3b] $2.00 basic EPS. [l4] Preferred dividends always make a loss [l4b] larger. [cn] Should 40,000 option shares enter because net income is positive? No! [ti2] Continuing operations is always the control number. [u1] Basic continuing loss is [u1b] $2.50. [u2] Adding 40,000 shares shrinks it to [u2b] $2.08. [u3] Shrinking a loss per share is [u3b] antidilutive on every single line. [fn] So on the income statement, [ti3] diluted equals basic on every single line using only the basic share count: [f1] [f1b] negative $2.50, [f2] $4.50 discontinued, [f3] and [f3b] $2.00 net income. [tp] Watch [ti6] the $1.67 trap: [t1] never divide net income for common by the higher share count for [t1b] [t1c] $1.67, because [t2] the continuing loss keeps options out of every line, leaving diluted net income at [t2b] [t2c] $2.00. [rp] Finally, check presentation: [p1] show basic and diluted EPS on the face for [p1b] continuing operations and [p1c] net income, [p2] show discontinued EPS on the [p2b] face or notes, [p3] and always give both [ti4] [p3b] equal prominence.

## The whole thing on one screen (recap)

```screen
# Solve every diluted EPS problem __@ti1 in order__
recap
- @r1 :key-round: Options & warrants | @r1b Average price; __@r1c* skip out-of-the-money__
- @r2 :scroll-text: Convertible bonds | @r2b Add __@r2c* after-tax interest expense__
- @r3 :award: Convertible preferred | @r3b Add full dividend, __@r3c=yellow* zero tax__
- @r4 :list-ordered: Pecking order | @r4b Lowest first; __@r4c* test vs. running EPS__
- @r5 :clock: Mid-year events | @r5b Diluted adds __@r5c* pre-event fraction__ only
- @r6 :trending-down: Continuing loss | @r6b Control number: __@r6c* diluted = basic__
```

Here it is on one screen to solve every diluted EPS problem [ti1] in order. [r1] Use the average market price for options and [r1b] [r1c] exclude out-of-the-money warrants. [r2] For convertible bonds, add back [r2b] [r2c] after-tax interest expense, not the cash coupon. [r3] For convertible preferred, add back the full dividend with [r3b] [r3c] zero tax. [r4] Rank from lowest incremental EPS up and [r4b] [r4c] test each against the running EPS. [r5] For mid-year conversions or exercises, [r5b] [r5c] add only the pre-event fraction in diluted EPS. [r6] And with a loss from continuing operations, [r6b] [r6c] diluted equals basic on every line.

## Where to go next (outro)

Rank from most dilutive to least, test every security against the running total, and never let a discontinued gain override a continuing loss. [links] The full chapter is free on cpabear.com, along with practice questions and a simulation. [next] In the next video, we'll switch to cash-basis records and turn a full year of cash receipts and payments into accrual financial statements. [date] See you there.
