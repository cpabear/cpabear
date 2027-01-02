---
number: 8.1
title: Wages and // fringe benefits
subtitle: Everything that ends up in box 1
bear: jumping-for-joy
voice: Tegan
spoken: shine
links: Gross Income: the chapter, practice questions, and a simulation
---

## More than a paycheck (hook)

```screen
# A __@ti1* fringe benefit__ is pay, too
cards h=230
- @b1 ![medicine] __@b1b Health insurance__
- @b2 ![plane] __@b2b A free flight__
- @b3 ![register] __@b3b A discount__ at the store
text @inc It is income, __@unl* unless a rule keeps it out__
--- @aa
# A free flight, in __@ti2 an empty seat__
logo american-airlines
[left 40]
image empty-seat 1:1 w=500
[right]
text @q "You and your eligible family // members can enjoy free, // __@q1=line space-available__ or reduced-rate // fares on domestic American flights."
small American Airlines, flight attendant careers page, 2026
--- @why
# So why is that flight __@ti3 not income__?
buckets h=200
- @w1 ![cash] It looks like pay
  - @w1 It is __@w1b worth money__
  - @w2 They get it __@w2b for their work__
- @w3 ![scale] But there is a rule
  - @w3 The seat was __@w3b* empty anyway__
```

A [ti1] fringe benefit is something that a job gives you besides your wages. [b1] It can be [b1b] health insurance, [b2] [b2b] a free flight, [b3] or [b3b] a discount at the store. To the tax law, that's pay, too. [inc] So it's income, [unl] unless a rule keeps it out. [aa] Here's a real one. American Airlines tells its flight attendants [q] that they can fly free when there's [q1] space available. So they get [ti2] an empty seat, if there is one. [why] Is that income? [w1] It looks like pay. It's [w1b] worth money, [w2] and they get it [w2b] for their work. [w3] But there's a rule for a seat that was [w3b] empty anyway, and it says that the flight is [ti3] not income. [title] In this video, we'll find [ask] a test that works for every benefit. We'll use it on [stock] stock, [sort limit] on everyday benefits, [disc seat] and on discounts and free flights. Then we'll do [life] life insurance and [gift] gifts, and [form] fill in box 1 of a W-2.

## Start with yes (ask)

```screen
# Maya has __@ti1 two numbers__ for one year
[left 40]
image maya 1:1 w=520 | @may Maya
[right]
table Maya in 2026 |
- @sal Her salary | ((@sal2=black $80,000))
- @box Box 1 of her W-2 | ((@box2 $83,130))
- (total) @dif The difference | __@dif2=yellow $3,130__
text @ben All of it is __@ben2 her benefits__
--- @q0
# Every benefit gets __@ti2 the same questions__
stairs
- @q1 Did she get it // __@q1b for her work__? | @q1n No > It is not pay
- @q2 Is there a rule // __@q2b that keeps it out__? | @q2n No > All of it is income
- @q3 (end) Income: only what // is over the limit
--- @tip
# __@ti3 Tips and overtime__ are wages, too
buckets h=200
- @t1 ![coins] Tips
  - @t1 From __@t1b* $20 a month__ in cash, // a worker tells the employer
- @t2 ![overtime] Overtime
  - @t2 Wages, __@t2b like any other pay__
text @ded The deductions come __@ded2 later on the return__
text @ded3 The money is __@ded4* still in gross income__
```

[may] Maya runs a kitchen store for a company called Koala. [sal] In 2026, her salary is [sal2] $80,000. [box] But when her Form W-2 comes, box 1 says [box2] $83,130. So she has [ti1] two numbers, [dif] and the other [dif2] $3,130 isn't salary. [ben] It's [ben2] her benefits, and we'll find every dollar. [q0] For each one, ask [ti2] the same questions. [q1] Did she get it [q1b] for her work? [q1n] If not, it isn't pay. If she did, start with yes, it's income. [q2] Then look for a rule [q2b] that keeps it out. [q2n] Without one, all of it's income. [q3] And if the rule has a limit, whatever goes over it is income. [tip] What about [ti3] tips and overtime? They're wages, too. [t1] A worker who gets [t1b] $20 or more in cash tips in a month has to tell the employer. [t2] Overtime is [t2b] like any other pay. [ded] The new deductions for them come [ded2] later on the return, [ded3] so the money is [ded4] still in gross income.

## Pay that isn't cash (stock)

```screen
# __@ti1 Starbucks__ also pays people in shares
logo starbucks
timeline 0..24 pad=130
- @g 0 w=330 The grant ;; Shares are promised
- @y1 12 w=330 __@y1b One year__ ;; The first half arrives
- @y2 24 w=330 __@y2b Two years__ ;; The second half arrives
text @qt "Once you own the shares, you can __@qt2=line hold or sell them__."
small Starbucks, Bean Stock benefits page, 2026
text @rul The tax rule: wages, at the value __@rul2* on the day they arrive__
--- @get0
# Maya gets __@ti2 $2,000__ of Koala Inc.'s stock
[left 38]
image shares 1:1 w=460
[right]
big @get In December 2026
list plain
- @nc __@nc2=yellow No cash__ comes in
- @hld She can __@hld2 sell it__ whenever she likes
- @r1 Her wages go up by __@r1b* $2,000__
--- @sell
# When she sells, only __@ti4 the growth__ is new
timeline 0..12 pad=0
- @sell year gray 0..3 2026
- @sell year gray 3..12 2027
- @sell 2.5 ^ December ;; Worth $2,000
- @sell+0.5 8.5 ^ __@sell2 June__ ;; Sold for $2,600
- @grow span green 2.5..8.5 Up by $600
table What she reports | 2026 | 2027
- @sell Wages | $2,000 |
- @r2 Capital gain | | ((@r2b $600))
text @bas The $2,000 is __@bas2* her basis now__
--- @oth
# It does not have to be __@ti3 stock__
buckets h=200
- @o1 ![digital-coin] Paid in __@o1b bitcoin__
  - @o1 Wages, at __@o1c* that day's value__
- @o2 ![bills] A __@o2b personal bill__, // paid by Koala Inc.
  - @o2 Dues at a social club: // __@o2c* all of it is wages__
text @b0 Maya's box 1 so far: $80,000 + $2,000 = __@b1* $82,000__
```

Pay doesn't have to be cash. [ti1] Starbucks gives shares to eligible employees, even in its stores. [g] At first, the shares are only promised. [y1] The first half arrives after [y1b] one year, [y2] and the second half after [y2b] two. [qt] Then the employee can [qt2] hold them or sell them. [rul] The shares are wages [rul2] on the day they arrive, at that day's value. [get0] Back to Maya. [get] In December, Koala gives her [ti2] $2,000 of its own stock. [nc] There's [nc2] no cash in that, [hld] but she can [hld2] sell it whenever she likes. [r1] So [r1b] $2,000 goes into her wages for 2026. [sell] Say that the next [sell2] June, she sells the shares for $2,600. [grow] They went up by $600, [r2] and only [ti4] that growth is new. It's a [r2b] $600 capital gain. [bas] The first $2,000 isn't taxed again, because it's [bas2] her basis. [oth] And it isn't only [ti3] stock. [o1] If she's paid in [o1b] bitcoin, she has wages at [o1c] that day's value. [o2] If Koala pays [o2b] a personal bill, such as dues at a social club, [o2c] all of that is wages. [b0] So far, her box 1 is the $80,000 salary and the $2,000 of stock. That's [b1] $82,000.

## All out, or all in (sort)

```screen
# Two benefits that __@ti1 stay out__ completely
buckets h=220
- @h1 ![medicine] Health insurance
  - @h1 Koala Inc. pays __@h1b $12,000__
  - @h1c There is __@h1d* no limit__
- @h2 ![kitchen-lunch] Lunch at the store
  - @h2 Koala Inc. __@h2b needs her there__
  - @h2c For __@h2d* the employer's convenience__
--- @wc
# What they need __@ti3 for the job__ stays out, too
[left 38]
image laptops 1:1 w=460
[right]
big @w1 Laptops, to run the store
list plain
- @w2 If Maya bought her own, it would be // __@w2b a cost of doing her work__
- @w3 So this is __@w3b* a working condition benefit__
--- @in
# Two benefits that __@ti2=yellow used to be free__
buckets h=220
- @m1 ![bike-to-work] __@m1b Biking__ to work
  - @m1 Koala Inc. pays her back $300
  - @m1c Now __@m1d=yellow* all of it is income__
- @m2 ![moving] __@m2b Moving__ for a job
  - @m2 Now it is __@m2c=yellow* income, too__
  - @m3 Not for __@m3b the Armed Forces__, // or some intelligence jobs
text @b0 Maya's box 1 so far: $82,000 + $300 = __@b1* $82,300__
```

Now, everyday benefits. Some of them [ti1] stay out completely. [h1] Koala pays [h1b] $12,000 for her health insurance. [h1c] The rule for that has [h1d] no limit, so none of it's income. [h2] On busy days, Koala gives her lunch at the store, because it [h2b] needs her there. [h2c] The law calls that [h2d] the employer's convenience, and the meal is tax free. [wc] What people need [ti3] for the job stays out, too. [w1] Koala gives Maya and her two helpers laptops, to run the store. [w2] If Maya had to buy her own, that would be [w2b] a cost of doing her work. [w3] So this is called [w3b] a working condition benefit, and it's tax free. [in] Then there are two that [ti2] used to be free. [m1] Maya [m1b] bikes to work, and Koala pays her back $300 a year. That rule is gone, [m1c] so [m1d] all of it's income. [m2] And if a company pays for your [m2b] move to a new job, [m2c] that's income, too, [m3] except for [m3b] the Armed Forces, and some jobs in intelligence. [b0] So Maya's box 1 is now [b1] $82,300.

## Benefits with a limit (limit)

```screen
# Child care __@ti1 has a limit__
[left 40]
image parent-child 1:1 w=460
[right]
big @cc $8,000 in 2026
list plain
- @cc Koala Inc. pays for __@cc2 child care__
- @lim The limit is __@lim2* $7,500 a year__
- @old Before 2026, it was __@old2=yellow $5,000__
--- @st
# Only __@ti2* what goes over__ is income
stack @st max=8000 Koala Inc. pays $8,000 for child care
- @ex gray 7500 __@ex2 $7,500__ ;; Stays out
- @tx green 500 ((@tx2 $500)) ;; Income
text @b0 Maya's box 1 so far: $82,300 + $500 = __@b1* $82,800__
--- @mor
# Three more work __@ti3 the same way__
cards h=220
- @c1 ![graduate] Tuition or // student loans ;; __@c1b $5,250 a year__
- @c2 ![parking-lot] Parking, or // a train pass ;; __@c2b $340 a month__
- @c3 ![piggybank] A Trump account, // for saving ;; __@c3b $2,500 a year__
text @inf For 2026. When one goes up, __@inf2 a question should give it__
--- @sam
# Sam works there, too, and __@ti4 goes over twice__
table Koala Inc. pays for Sam | It pays | Limit | Over it | All year
- @s1 Student loans, a year | $6,000 | $5,250 | ((@s1b=black $750)) | $750
- @s2 Parking, a month | 400 | 340 | ((@s2b=black 60)) | @s3 ((@s3b 720))
- (total) @s4 Sam's income | | | | ((@s4b $1,470))
```

Some rules [ti1] have a limit. [cc] While Maya works, Koala pays $8,000 for her daughter's [cc2] child care. [lim] The limit is [lim2] $7,500 a year. [old] Before 2026, it was [old2] $5,000, so watch for the old number. [st] So of the $8,000, [ex] the first [ex2] $7,500 stays out. [tx] The last [tx2] $500 is [ti2] over the limit, and that's income. [b0] Box 1 is now [b1] $82,800. [mor] Three more work [ti3] the same way. [c1] For tuition, or payments on student loans, it's [c1b] $5,250 a year. [c2] For parking, or a train pass, it's [c2b] $340 a month. [c3] And starting in 2026, an employer can put [c3b] $2,500 a year into a Trump account, for a worker or a dependent. [inf] Some of these go up with inflation, so [inf2] a question should give you those. [sam] Try it on Sam, who works in the same store. [s1] Koala pays $6,000 on Sam's student loans, and that's [s1b] $750 over. [s2] It pays $400 a month for parking, and that's [s2b] $60 over. [s3] For the whole year, that's [s3b] $720. [s4] Sam [ti4] goes over twice, and has [s4b] $1,470 of income.

## A discount at the store (disc)

```screen
# __@ti1 Walmart__ takes 10% off
logo walmart
stack @wm max=100 On $100 of goods, an employee saves $10
- @wm gray 90 $90 ;; The employee pays
- @w1 green 10 __@w1b $10__ ;; The discount
stack @w2 max=100 On $100 of sales, Walmart's gross profit is about $24
- @w2 gray 76 $76 ;; What the goods cost
- @w2 dark 24 __@w2b* $24__ ;; Gross profit
small The comparison is ours. NBC News, August 2025. Walmart's Form 10-K, fiscal 2026, rounded
--- @mix
# Maya buys __@ti2 a mixer__ at her own store
[left 40]
image mixer 1:1 w=500
[right]
table One mixer |
- @p1 The price for customers | ((@p1b=black $1,000))
- @p2 Gross profit, 40% | ((@p2b $400))
- @p3 What it cost Koala Inc. | ((@p3b $600))
- (total) @p4 What Maya pays | __@p4b=yellow $500__
--- @cut
# Down to __@ti3* the cost__, it is tax free
stack @cut max=1000 The price: $1,000
- @k0 gray 500 $500 ;; Maya pays
- @k2 green 100 ((@k2b $100)) ;; Income
- @k1 dark 400 __@k1b $400__ ;; Tax free
text @wy Below cost, Koala Inc. is __@wy2 paying part of her bill__
text @b0 Maya's box 1 so far: $82,800 + $100 = __@b1* $82,900__
--- @srv
# The limit depends on __@ti4 what she buys__
table What she buys | The most that is tax free
- @v1 Goods | The __@v1b* gross profit__ percentage
- @v2 A service | __@v2b* 20%__ of the price
- @v3 Land, or a building | __@v3b=yellow Nothing__
- @v4 Investments, such as gold coins | __@v4b=yellow Nothing__
```

A discount at work can be tax free, too, up to the company's gross profit percentage. [wm] Take [ti1] Walmart, which gives its employees 10% off most of what it sells. [w1] On $100 of goods, that's [w1b] $10. [w2] And out of every $100 of sales, about [w2b] $24 is gross profit. So the discount is well under the limit. [mix] Now Maya buys [ti2] a mixer at her own store. [p1] Customers pay [p1b] $1,000 for it. [p2] The store's gross profit is 40%, so that's [p2b] $400, [p3] and the mixer cost Koala [p3b] $600. [p4] But Maya only pays [p4b] $500. [cut] So cut the price in three. [k0] She pays $500. [k1] Up to [k1b] $400 off is tax free. [k2] The [k2b] $100 in the middle is income. Why does the limit stop there? If she pays [ti3] the cost, Koala hasn't lost anything. [wy] Below that, it's [wy2] paying part of her bill, and that's pay. [b0] So box 1 is [b1] $82,900. [srv] The limit also depends on [ti4] what she buys. [v1] For goods, it's the [v1b] gross profit percentage. [v2] For a service, it's [v2b] 20% of the price. [v3] For real estate, [v3b] nothing is tax free, [v4] and it's [v4b] the same for investments, such as gold coins.

## The empty seat (seat)

```screen
# Why __@ti1 the empty seat__ is free
[left 40]
image empty-seat 1:1 w=500
[right]
big @nm __@nm2 A no-additional-cost service__
list plain
- @n1 Customers __@n1b buy it, too__
- @n2 It is from the part of the business // __@n2b where they work__
- @n3 It costs the airline __@n3b almost nothing__
- @n4 So there is __@n4b* no dollar limit__
--- @cls
# Now an empty place in __@ti2 a cooking class__
buckets h=220
- @k0 ![cooking-class] The class
  - @k0 Sam __@k0b works on these__, too
  - @k1 There is __@k1b an empty place__
  - @k1c It is __@k1d* not income__
- @k2 ![teacher] A private lesson
  - @k2 Somebody __@k2b has to teach it__
  - @k2c So __@k2d=yellow the 20% limit__ is back
--- @les
# Sam's private lesson has __@ti3 $40 of income__
stack @les max=200 The price: $200
- @l1 gray 120 __@l1b $120__ ;; Sam pays
- @l3 green 40 ((@l3b $40)) ;; Income
- @l2 dark 40 __@l2b $40__ ;; 20% of the price, tax free
```

Back to [ti1] the empty seat. [nm] It's called [nm2] a no-additional-cost service, and it has three parts. [n1] The company [n1b] sells it to customers, too. [n2] It comes from the part of the business [n2b] where the employee works. [n3] And it costs the company [n3b] almost nothing, because the plane was leaving anyway. [n4] So there's [n4b] no dollar limit. [cls] Maya's store also sells [ti2] cooking classes, [k0] and Sam [k0b] works on those, too. [k1] Say that Sam takes [k1b] an empty place in a class that was going to run anyway. [k1c] So it's [k1d] not income, whatever the price. [k2] Then Sam asks for a private lesson. Now somebody [k2b] has to come in and teach it, [k2c] so it's only a discount on a service, and [k2d] the 20% limit is back. [les] The lesson sells for $200, [l1] and Sam pays [l1b] $120. [l2] 20% of the price is [l2b] $40, and that much is tax free. [l3] The other [l3b] $40 is [ti3] income.

## Life insurance (life)

```screen
# The first $50,000 of coverage is __@ti1 tax free__
[left 36]
image insurance 1:1 w=430
[right]
big @cov Maya is insured for __@cov2 $150,000__
list plain
- @c1 The first $50,000 stays out
- @c2 The other __@c2b* $100,000__ does not
- @c3 Income is what that part __@c3b* costs__
--- @irs
# __@ti2 The IRS__ sets the cost
table Age at the end of the year | Cost each month, for $1,000 of coverage
- @a47 45 to 49 | ((@a47b $0.15))
- 50 to 54 | $0.23
eq @e1 100 × $0.15 | @e2 × 12 months | @e3 = ((@e3b $180))
text @trp It does not matter __@trp2=yellow* what Koala Inc. paid__
text @b0 Maya's box 1 so far: $82,900 + $180 = __@b1* $83,080__
--- @sm
# Sam is __@ti3 older__, and pays part of it
table Sam, who is 52 |
- @s1 Coverage | $250,000
- @s2 Over $50,000 | ((@s2b=black $200,000))
- @s3 200 × $0.23 × 12 | ((@s3b $552))
- @s4 Sam's own payments, after tax | __@s4b (120)__
- (total) @s5 Sam's income | ((@s5b $432))
--- @fam
# Coverage on __@ti4 a worker's family__ is different
[left 40]
image family 1:1 w=500
[right]
list plain
- @f1 Tax free if it pays __@f1b $2,000 or less__
- @f2 Above that, __@f2b=yellow its cost is income__
- @f3 The $50,000 is __@f3b* only for the worker__
```

Next is life insurance. [cov] Maya's insured through her job for [cov2] $150,000. [c1] The first $50,000 is [ti1] tax free. [c2] The other [c2b] $100,000 isn't. [c3] But her income is only what that extra coverage [c3b] costs. [irs] Who sets that cost? [ti2] The IRS does, in a table by age. [a47] Maya's 47 at the end of the year, so it's [a47b] 15 cents a month for each $1,000. [e1] She has 100 of those, [e2] and 12 months, [e3] so that's [e3b] $180. [trp] The question may also give you [trp2] what Koala really paid. Ignore it. [b0] Box 1 is now [b1] $83,080. [sm] What changes for Sam? Sam is [ti3] 52, so the rate is 23 cents. [s1] The coverage is $250,000, [s2] so [s2b] $200,000 is over the line. [s3] For a year, that costs [s3b] $552. [s4] But Sam pays [s4b] $120 of it, after tax, so that comes off. [s5] The income is [s5b] $432. [fam] Some companies also insure [ti4] the worker's family. [f1] That's tax free if it pays [f1b] $2,000 or less. [f2] Above that, [f2b] its cost is income, [f3] because the $50,000 is [f3b] only for the worker.

## A gift from your employer (gift)

```screen
# A gift from an employer is __@ti1=yellow still pay__
cards h=220
- @g1 ![gift] A holiday ham ;; Tax free: __@g1b* de minimis__
- @g2 ![gift-card] A $50 gift card ;; __@g2b=yellow* All of it is income__
- @g3 ![award-clock] A $300 clock, // for ten years ;; __@g3b Stays out__
text @b0 Maya's box 1: $83,080 + $50 = __@b1* $83,130__
--- @aw
# Why __@ti2 the clock__ stays out
[left 34]
image award-clock 1:1 w=400
[right]
big @a0 It is __@a0b an employee achievement award__
list plain
- @a1 __@a1b An object__, not cash or a trip
- @a2 For __@a2b more than five years__ of work, // or for safety
- @a3 Given at __@a3b a real event__
- @a4 Worth __@a4b* $400 or less__
- @a5 Or __@a5b $1,600__, with a fair written plan
```

A gift from your family isn't income. But a gift from your employer is [ti1] still pay. [g1] In December, everybody gets a ham, but that's too small to keep track of. The rules call it [g1b] de minimis, and it's tax free. [g2] Maya also gets a $50 gift card. That's like cash, so [g2b] it's always income. [g3] And she gets a clock, for ten years at Koala, and it [g3b] stays out. [b0] The gift card is the last piece of her box 1, and that makes [b1] $83,130. [aw] So why does [ti2] the clock stay out? [a0] It's [a0b] an employee achievement award. [a1] That has to be [a1b] an object. Cash wouldn't work, and neither would a trip. [a2] It's for [a2b] more than five years of work. An award for safety can count, too. [a3] She got it at [a3b] a real event, a dinner. [a4] And it's worth [a4b] $400 or less. [a5] The limit for a year can go up to [a5b] $1,600, if the company has a written plan that's fair to everybody.

## Maya's Form W-2 (form)

```screen
# So here is __@ti1 box 1__
[left 60]
doc Form W-2, box 1 ;; Maya, 2026
- @a Salary | 80,000
- @b Stock | 2,000
- @c Biking to work | 300
- @d Child care over the limit | 500
- @e Mixer below cost | 100
- @f Life insurance | 180
- @g Gift card | 50
- (total) (hl@h2) @h Wages | 83,130
[right]
image w2 1:1 w=420
--- @no
# And look at __@ti2* what stays out__
[left 38]
image maya 1:1 w=480
[right]
table Maya is not taxed on |
- @n1 Health insurance | $12,000
- @n2 Child care | 7,500
- @n3 The mixer | 400
- @n4 The clock | 300
- (total) @n5 In all, without the lunches | ((@n5b $20,200))
```

Now we can fill in [ti1] box 1. [a] There's her salary, [b] the stock, [c] the money for her bike, [d] the child care over the limit, [e] the mixer below cost, [f] the life insurance at the IRS's cost, [g] and the gift card. [h] It comes to [h2] $83,130. [no] And look at [ti2] what stays out. [n1] There's her health insurance, [n2] most of the child care, [n3] most of the discount, [n4] and the clock. [n5] Even without the lunches, that's [n5b] $20,200 that she isn't taxed on.

## The whole method (recap)

```screen
# What goes in box 1?
recap
- @r1 :file-text: Any benefit | Income, __@k1* unless a rule keeps it out__
- @r2 :chart-line: Stock, or bitcoin | Its value __@k2* on the day it arrives__
- @r3 :gauge: A rule with a limit | Only __@k3* what goes over__
- @r4 :tag: A discount on goods | Only __@k4* what is below cost__
- @r5 :umbrella: Life insurance over $50,000 | The IRS's cost, __@k5=yellow* not the employer's__
- @r6 :gift: A gift card from work | __@k6=yellow* Always income__
```

Here's the whole method. [r1] A benefit is income, [k1] unless a rule keeps it out. [r2] Stock or bitcoin counts at its value [k2] on the day it arrives. [r3] If the rule has a limit, only [k3] what goes over is income. [r4] For a discount on goods, that's [k4] the part below cost. [r5] For life insurance over $50,000, use the IRS's cost, and [k5] not the employer's. [r6] And a gift card from work is [k6] always income.

## Where to go next (outro)

[links] So start with yes, and make every benefit show you its rule. [next] In the next video, somebody opens a pile of tax forms, for interest and dividends, and one of the names is wrong. [date] See you in the next one.
