---
number: 1.4
title: The division that says no: // ROI, residual income, and EVA
subtitle: The project is good. The score is the problem.
bear: scale
voice: Gillian
spoken: shine
links: Financial Statement Analysis: the chapter, its practice questions, and simulations
---

## No, thank you (hook)

```screen
# How you grade a manager __@ti1 changes what the manager does__
[left 38]
image manager-says-no 1:1 w=480
[right]
list plain
- @h1 A good project for __@h1b the Honey division__
- @h2 The manager agrees with __@h2b every number__
- @h3 And __@h3b=yellow* says no__
--- @doc
# The project earns __@ti2 more than Bear Co. asks for__
[left 52]
doc Proposal ;; A second bottling line
- @cost Cost | __@cost2 $1,000,000__
- @inc Operating income, each year | __@inc2 $160,000__
- @ret Return, each year | __@ret2* 16%__
- @req Bear Co. requires | __@req2 12%__
[right]
image honey 1:1 w=420
```

A company grades the managers of its divisions, and [ti1] the way it grades them changes what they do. Here's an example. [h1] Bear Co. makes honey, and somebody brings [h1b] the Honey division a good project. [h2] The manager checks it, and agrees with [h2b] every number. [h3] Then the manager [h3b] says no. [doc] So what was wrong with it? It's a second bottling line. [cost] It costs [cost2] $1,000,000, [inc] and it would add [inc2] $160,000 to operating income every year. [ret] That's a return of [ret2] 16%. [req] Bear requires only [req2] 12%. So the project earns [ti2] more than Bear asks for, and Bear would be better off with it. [title] In this video, we'll grade the division with [roi] return on investment, and see [no] why that makes the manager say no. Then we'll use a second score, [ri] residual income, and try both on [flip] a weak division. We'll do [eva] the third score, economic value added, and compare [which] what each one is good for.

## The first score: ROI (roi)

```screen
# __@ti1 ROI__ is return on investment, for one division
table The Honey division, last year | Amount
- @a1 Sales | __@a1b $5,000,000__
- @a2 Operating income | __@a2b $500,000__
- @a3 Average operating assets | __@a3b $2,000,000__
- @a4 (total) ROI: operating income ÷ average operating assets | ((@a4b 25%))
--- @mt
# ROI is __@ti2* margin times turnover__
cards h=190 join=×
- @m1 Margin: __@m1b 10%__ ;; $500,000 of income ÷ // $5,000,000 of sales
- @m2 Turnover: __@m2b 2.5__ ;; $5,000,000 of sales ÷ // $2,000,000 of assets
big @m3 ROI: __@m3b* 25%__
--- @up
# So there are __@ti3 two ways to raise it__
[left 32]
image market-stall 1:1 w=380
[right]
table | Margin | Turnover | ROI
- Last year | 10% | 2.5 | 25%
- @u1 Income: $600,000 | __@u1b 12%__ | 2.5 | __@u1c 30%__
- @u2 Assets: $1,600,000 | 10% | __@u2b 3.125__ | __@u2c 31.25%__
--- @not
# It leaves out __@ti4 what the manager does not decide__
buckets h=210
- @n1 ![conveyor] The manager decides
  - @n2 Sales, costs, and // __@n2b the assets that it uses__
- @n3 ![bank] The head office decides
  - @n4 How much to borrow: // __@n4b=yellow no interest in ROI__
```

The Honey division is graded on [ti1] return on investment, or ROI. That's the return on the assets of one division. [a1] It had [a1b] $5,000,000 of sales, [a2] and [a2b] $500,000 of operating income. [a3] On average, it used [a3b] $2,000,000 of operating assets, such as machines and inventory. [a4] Divide the income by those assets, and its ROI is [a4b] 25%. [mt] You can also split it in two, because ROI is [ti2] margin times turnover. [m1] The margin is operating income over sales, [m1b] 10%. [m2] The turnover is sales over assets, [m2b] 2.5. [m3] Multiply them, and it's [m3b] 25% again. [up] So there are [ti3] two ways to raise it. [u1] The first is to earn more on each jar. With $600,000 on the same sales, the margin is [u1b] 12%, [u1c] and ROI is 30%. [u2] The second is to sell as much with fewer assets. Keep less honey in stock, and sell the idle machines, and the turnover goes [u2b] to 3.125, [u2c] and ROI to 31.25%. [not] ROI uses operating income, so it [ti4] leaves out what the manager doesn't decide. [n1] The manager decides [n2] about sales, costs, and [n2b] assets. [n3] But the head office decides [n4] how much Bear borrows, [n4b] so interest stays out of it. And so do taxes.

## Why the answer is no (no)

```screen
# A good project can __@ti1 pull down a better average__
svg h=530
<g data-at="d1" data-fx="fade"><rect x="240" y="55" width="800" height="375" fill="var(--track)" /><rect x="240" y="55" width="800" height="5" fill="var(--quiet)" /></g>
<g data-at="d1" data-fx="fade"><text x="240" y="482" text-anchor="start" font-weight="500">The Honey division</text><text x="240" y="526" text-anchor="start" class="ax">$2,000,000 of assets</text></g>
<text data-at="d1" data-fx="fade" x="216" y="69" text-anchor="end" font-weight="500" hl="d1b">25%</text>
<g data-at="p1" data-fx="fade"><rect x="1056" y="190" width="400" height="240" fill="var(--track)" /><rect x="1056" y="190" width="400" height="5" fill="var(--quiet)" /></g>
<g data-at="p1" data-fx="fade"><text x="1056" y="482" text-anchor="start" font-weight="500">The project</text><text x="1056" y="526" text-anchor="start" class="ax">$1,000,000 of assets</text></g>
<text data-at="p1" data-fx="fade" x="1480" y="204" font-weight="500" hl="p1b">16%</text>
<g data-at="avg" data-fx="fade"><path d="M240 100H1456" stroke="var(--green)" stroke-width="5" stroke-dasharray="16 12" /><text x="1480" y="104" font-weight="500" hl="avg2">22%</text><text x="1256" y="84" text-anchor="middle">Together</text></g>
<path d="M240 430H1500" stroke="var(--text)" stroke-width="3" />
--- @tg
# __@ti3 Together__, they earn 22%
table | The division | The project | Together
- @w1 Operating income | $500,000 | $160,000 | __@w1b $660,000__
- @w2 Operating assets | $2,000,000 | $1,000,000 | __@w2b $3,000,000__
- @w3 (total) ROI | __@w3a 25%__ | 16% | __@w3b=yellow* 22%__
text @fall The manager is paid for a high ROI, so this project // __@fall2=yellow costs the manager money__
--- @st
# The better the division, the __@ti2 more good projects__ it turns down
[left 38]
image student 1:1 w=440
[right]
list plain
- @t1 A student with an __@t1b A average__
- @t2 A useful class, where they'd get __@t2b a B__
- @t3 The average would fall, so they __@t3b=yellow* skip the class__
```

So why does the manager say no? Let's draw it. [d1] This is the division. Its width is its assets, $2,000,000, and its height is its return, [d1b] 25%. [p1] And this is the project. It's half as wide, and its height is only [p1b] 16%. Put the two together, [avg] and the average is [avg2] 22%. The project earns less than the division does, so it [ti1] pulls the average down. [tg] Here are the numbers. [w1] [ti3] Together, they'd have [w1b] $660,000 of operating income, [w2] on [w2b] $3,000,000 of assets. [w3] So ROI would go from [w3a] 25% [w3b] to 22%. [fall] And if you're paid for a high ROI, [fall2] this project costs you money. [st] It's the same with grades. [t1] Say that a student has [t1b] an A average. [t2] There's a useful class, but they'd get [t2b] a B in it. [t3] If all they care about is the average, they'll [t3b] skip the class. So the better a division is, the [ti2] more good projects it turns down.

## The second score: dollars (ri)

```screen
# __@ti1 Residual income__ counts what is above the line
svg h=530
<g data-at="sq" data-fx="fade"><rect x="240" y="55" width="800" height="375" fill="var(--track)" /><rect x="240" y="55" width="800" height="5" fill="var(--quiet)" /></g>
<g data-at="sq" data-fx="fade"><text x="240" y="482" text-anchor="start" font-weight="500">The Honey division</text><text x="240" y="526" text-anchor="start" class="ax">$2,000,000 of assets</text></g>
<text data-at="sq" data-fx="fade" x="216" y="69" text-anchor="end" font-weight="500">25%</text>
<g data-at="sq" data-fx="fade"><rect x="1056" y="190" width="400" height="240" fill="var(--track)" /><rect x="1056" y="190" width="400" height="5" fill="var(--quiet)" /></g>
<g data-at="sq" data-fx="fade"><text x="1056" y="482" text-anchor="start" font-weight="500">The project</text><text x="1056" y="526" text-anchor="start" class="ax">$1,000,000 of assets</text></g>
<text data-at="sq" data-fx="fade" x="1480" y="204" font-weight="500">16%</text>
<g data-at="g1" data-fx="fade"><rect x="240" y="55" width="800" height="195" fill="var(--tint)" /><rect x="240" y="55" width="800" height="5" fill="var(--green)" /></g>
<g data-at="g2" data-fx="fade"><rect x="1056" y="190" width="400" height="60" fill="var(--tint)" /><rect x="1056" y="190" width="400" height="5" fill="var(--green)" /></g>
<g data-at="req" data-fx="fade"><path d="M240 250H1456" stroke="var(--text)" stroke-width="4" stroke-dasharray="16 12" /><text x="216" y="264" text-anchor="end" font-weight="500" hl="req2">12%</text></g>
<path d="M240 430H1500" stroke="var(--text)" stroke-width="3" />
text @g3 The green part is __@g3b* residual income__, in dollars
--- @r0
# The project adds __@ti2 $40,000__
table | Without it | With it | Change
- @r1 Operating income | __@r1a $500,000__ | __@r1b $660,000__ | $160,000
- @r2 12% of $2,000,000, or of $3,000,000 | __@r2a (240,000)__ | __@r2b (360,000)__ | (120,000)
- @r3 (total) Residual income | __@r3a $260,000__ | __@r3b $300,000__ | __@r3c* $40,000__
text @tot Add anything above zero, and __@tot2 a total goes up__
```

So try another score, called [ti1] residual income. [sq] It's the same picture. [req] But now there's a line at [req2] 12%. That's the return that Bear requires on its assets. Everything below the line only pays for using them. [g1] What counts is the part above it, in green. [g2] And the project has some green, too. [g3] That green part is [g3b] residual income, and it's in dollars, not a percentage. [r0] So work it out. [r1] Operating income goes from [r1a] $500,000 [r1b] to $660,000. [r2] Then you charge 12% for the assets. On $2,000,000, that's [r2a] $240,000, [r2b] and on $3,000,000, it's $360,000. [r3] So residual income goes from [r3a] $260,000 [r3b] to $300,000. [r3c] It's [ti2] up by $40,000, and now the manager says yes. An average falls when you add something below it. [tot] But when you add anything above zero to a total, [tot2] the total goes up.

## Now a weak division (flip)

```screen
# The Candle division __@ti1=yellow is not doing well__
[left 34]
image unsold-candles 1:1 w=420
[right]
table | Income | Assets | Return
- @f1 Now | __@f1a $80,000__ | __@f1b $1,000,000__ | __@f1c 8%__
- @f2 Project | __@f2a $50,000__ | __@f2b $500,000__ | __@f2c 10%__
- @f3 (total) Together | __@f3a $130,000__ | __@f3b $1,500,000__ | __@f3c* 8.7%__
--- @bad
# ROI says yes to __@ti2=yellow a bad project__
text @b0 The project earns __@b0a=yellow 10%__, and Bear Co. requires __@b0b 12%__
table | Without it | With it | Change
- @b1 Operating income | $80,000 | __@b1b $130,000__ | $50,000
- @b2 12% of the assets | (120,000) | __@b2b (180,000)__ | (60,000)
- @b3 (total) Residual income | __@b3a ($40,000)__ | __@b3b ($50,000)__ | __@b3c=yellow* ($10,000)__
--- @cong
# You want __@ti3* goal congruence__
table A project earns | On ROI, the manager | The company
- @g1 16%, and the division earns 25% | __@g1a Says no__ | __@g1b Wants it__
- @g2 10%, and the division earns 8% | __@g2a Says yes__ | __@g2b Does not want it__
text @g3 With residual income, both want __@g3b the same thing__
```

ROI can be wrong in the other direction, too. Bear also makes candles, and [ti1] that division isn't doing well. [f1] It earns [f1a] $80,000 on [f1b] $1,000,000 of assets, [f1c] or 8%. [f2] Now it gets a project. The project would earn [f2a] $50,000 on [f2b] $500,000, [f2c] or 10%. [f3] Put them together, and that's [f3a] $130,000 on [f3b] $1,500,000, [f3c] about 8.7%. ROI goes up, so this manager says yes. [bad] [b0] But the project earns only [b0a] 10%, and Bear requires [b0b] 12%. [b1] Operating income goes up to [b1b] $130,000. [b2] But the charge for the assets goes up more, from $120,000 [b2b] to $180,000. [b3] So residual income was already below zero, at [b3a] minus $40,000, and now it's [b3b] minus $50,000. [b3c] Bear is $10,000 worse off. So [ti2] ROI says yes to a bad project. [cong] What you want is [ti3] goal congruence. That means the manager and the company want the same thing. [g1] With ROI, a strong division [g1a] turns down a project that [g1b] the company wants. [g2] And a weak one [g2a] takes a project that [g2b] the company doesn't want. [g3] With residual income, both of them want [g3b] the same thing.

## The third score: EVA (eva)

```screen
# __@ti1 Economic value added__, or EVA, is the same idea after tax
table | Residual income | EVA
- @e1 The profit | Operating income | __@e1b After tax__, or __@e1c* NOPAT__
- @e2 The rate | What the company requires | __@e2b The cost of capital__, or __@e2c* WACC__
- @e3 The rate is on | Operating assets | __@e3b* Debt plus equity__
--- @fac
# Work it out for the Honey division, __@ti2 with the project__
[left 36]
image honey 1:1 w=420
[right]
table What you need | Honey division
- @y1 Operating income | __@y1b $660,000__
- @y2 Tax rate | __@y2b 25%__
- @y3 Cost of capital | __@y3b 9%__
- @y4 Capital that it uses | __@y4b $3,000,000__
--- @run
# Take off the tax, and then __@ti4 the charge for the capital__
bridge h=400 $
- @x1 (start) Operating // income | 660000
- @x2 Tax // at 25% | -165000
- @x3 9% of // $3,000,000 | -270000
- @x4 (total) EVA | ((@x4b 225000))
text @x5 Without the project, it was $195,000, // so it goes __@x5b up by $30,000__
--- @trap
# __@ti3=yellow Do not subtract interest__ first
[left 38]
image bank 1:1 w=440
[right]
list plain
- @i1 WACC is an average of // what __@i1b lenders and owners__ ask for
- @i2 So the 9% __@i2b* already pays the lenders__
- @i3 Subtract interest, too, and // you pay them __@i3b=yellow twice__
```

The third score is [ti1] economic value added, or EVA. It's residual income with three details changed. [e1] The profit is [e1b] after tax. It's called [e1c] NOPAT, which stands for net operating profit after taxes. [e2] The rate is [e2b] the company's cost of capital. That's what its lenders and its owners want to earn, on average. It's called [e2c] WACC, for weighted average cost of capital. [e3] And you use that rate on the [e3b] debt and equity that pay for the business. [fac] So do it for the Honey division, [ti2] with the project. [y1] Its operating income would be [y1b] $660,000. [y2] Say that the tax rate is [y2b] 25%, [y3] the cost of capital is [y3b] 9%, [y4] and the division uses [y4b] $3,000,000 of capital. [run] [x1] Start with the $660,000. [x2] Take off $165,000 of tax. [x3] Then take off [ti4] the charge for the capital. That's 9% of $3,000,000, or $270,000. [x4] And EVA is [x4b] $225,000. [x5] Without the project, it was $195,000, so it goes [x5b] up by $30,000. EVA says yes, too. [trap] There's one trap. You may want to [ti3] subtract interest before you start. Don't. [i1] The cost of capital is an average of what [i1b] lenders and owners ask for. [i2] So the 9% [i2b] already pays the lenders. [i3] If you take off the interest, too, you charge the division for it [i3b] twice.

## Which score to use (which)

```screen
# ROI is fair to __@ti1 a small division__
table | Honey | Gift shop
- @s1 Operating income | $500,000 | __@s1b $120,000__
- @s2 Average operating assets | $2,000,000 | __@s2b $400,000__
- @s3 ROI | __@s3a 25%__ | __@s3b* 30%__
- @s4 Residual income, at 12% | __@s4a* $260,000__ | __@s4b $72,000__
text @s5 In dollars, __@s5b a big division looks better__ because it is big
--- @old
# But ROI also goes up as __@ti2=yellow machines get old__
table The bottling line | First year | After 5 years
- @o1 Operating income | $160,000 | __@o1b $160,000__
- @o2 Cost minus depreciation | $1,000,000 | __@o2b $500,000__
- @o3 (total) ROI | __@o3a 16%__ | __@o3b=yellow* 32%__
text @o4 So a manager may __@o4b=yellow put off buying new ones__
--- @use
# So each score has __@ti3 its own job__
table What you want to do | Use
- @p1 Compare divisions of different sizes | __@p1b* ROI__
- @p2 Grade a manager, so that good projects get a yes | __@p2b* Residual income, or EVA__
- @p3 Decide on a new project that lasts for years | __@p3b* Net present value__
```

So should you ever use ROI? Yes, because each score is good for something. Say that Bear also has [ti1] a small division, a gift shop. [s1] It earns [s1b] $120,000, [s2] on [s2b] $400,000 of assets. [s3] So its ROI is [s3b] 30%, and that beats the Honey division's [s3a] 25%. [s4] But residual income is only [s4b] $72,000, and the Honey division has [s4a] $260,000. [s5] In dollars, [s5b] a big division looks better just because it's big. [old] But watch out for one more thing with ROI. It goes up as [ti2] machines get old. Assets are usually counted at cost minus depreciation. [o1] So say that the bottling line still earns [o1b] $160,000 after 5 years. [o2] By then, it's down to [o2b] $500,000 on the books. [o3] ROI goes from [o3a] 16% [o3b] to 32%, and nothing got better. [o4] So a manager may [o4b] put off buying new machines. [use] That gives each score [ti3] its own job. [p1] To compare divisions of different sizes, use [p1b] ROI. [p2] To grade a manager, so that good projects get a yes, use [p2b] residual income or EVA. [p3] And to decide on a new project that lasts for years, the company works out [p3b] net present value, which adds up all of its cash flows in today's dollars.

## Three scores (recap)

```screen
# __@ti1 Three ways__ to grade a division
recap
- @r1 :percent: ROI | Margin __@r1c* times turnover__
- @r2 :coins: Residual income | Income minus __@r2c* a charge for the assets__
- @r3 :receipt: EVA | NOPAT minus __@r3c* WACC times the capital__
- @r4 :triangle-alert: ROI can go wrong | It can say no to __@r4c* good projects__
- @r5 :circle-check: Take a project if | It earns more than __@r5c* its money costs__
```

So those are [ti1] the three scores. [r1] ROI is a percentage. It's margin [r1c] times turnover. [r2] Residual income is in dollars. It's operating income, minus [r2c] a charge for the assets. [r3] EVA is NOPAT, minus [r3c] WACC times the capital. [r4] ROI can make a strong division say no to [r4c] a good project, and a weak one say yes to a bad one. [r5] The company should take any project that earns more than [r5c] its money costs, and the other two scores agree with that.

## Where to go next (outro)

[links] So when a smart person makes a strange decision, look at how they're graded. [next] In the next video, a company is about to break a promise to its bank, and there are two weeks left in the year. We'll try four moves on its numbers, and find the one that works. [date] Before you go, say today's main idea out loud.
