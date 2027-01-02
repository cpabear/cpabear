---
number: 12.6
title: A pension plan's // own statements, worked
subtitle: How one plan went from short to ahead in a year
bear: piggy
voice: Wren
spoken: shine
---

## From short to ahead (hook)

```screen
# A pension plan keeps __@h0* its own books__
[left 38]
image plan-trust-building 1:1 w=480
[right]
list plain
- @h1 The company puts money in
- @h2 The plan __@h2b holds it, and pays people__
- @h3 And each year, it reports on __@h3b* itself__
--- @ab
# In January, the plan was __@ab0=yellow short__
stack max=17850000 January 1: what it has
- @j1 gray 16800000 $16,800,000
stack max=17850000 January 1: what it has promised
- @j2 dark 17300000 $17,300,000
text @j3 It was __@j3b=yellow* $500,000 short__
--- @de
# In December, it was __@de0* ahead__
stack max=17850000 December 31: what it has
- @d1 green 17850000 $17,850,000
stack max=17850000 December 31: what it has promised
- @d2 dark 16500000 $16,500,000
text @d3 It was __@d3b* $1,350,000 ahead__. __@d4 What happened?__
```

A pension plan keeps [h0] its own books. They aren't the company's books. [h1] The company puts money in, [h2] and the plan [h2b] holds that money, and pays it out to people who've retired. [h3] And each year, the plan reports on [h3b] itself. Here's the plan at Bear Co. [ab] On January 1, it was in trouble. [j1] It had $16,800,000, [j2] but it had promised $17,300,000. [j3] So it was [ab0] [j3b] $500,000 short. [de] Now look at December 31. [d1] It has $17,850,000, [d2] and it's promised $16,500,000. [d3] So it's [de0] [d3b] $1,350,000 ahead. [d4] What happened in those twelve months? The plan has to show you. [title] In this video, we'll read its statements, one at a time. We'll start with [have] what the plan has, [owed] what other people owe it, [trade] and what it owes. Then we'll see [year] how its money changed. After that comes [promise] the promise, [raises] what the promise leaves out, [moves] and what makes it change. Then we'll put it all together, and see [turn] what happened.

## What the plan has (have)

```screen
# Four statements, __@f0 two questions__
buckets h=240
- @f1 ![safe] What does it have?
  - @f1b Net assets
  - @f1c __@f1d Changes__ in net assets
- @f2 ![promised-benefits] What has it promised?
  - @f2b Accumulated plan benefits
  - @f2c __@f2d Changes__ in those benefits
--- @in
# It has __@in0 $17,600,000__ of investments
stack max=17600000 Bear Co. Pension Plan, December 31, Year 2
- @i1 green 8500000 $8,500,000 ;; Stocks
- @i2 dark 4200000 $4,200,000 ;; U.S. bonds
- @i3 gray 3100000 $3,100,000 ;; Corporate // bonds
- @i4 green 1800000 $1,800,000 ;; Real estate // fund
text @i5 All of them are at __@i5b* fair value__, and not at cost
--- @fv
# Not everything has __@v0 a price every day__
buckets h=210
- @v1 ![share-price] Stocks: Level 1
  - @v1b The market // gives __@v1c a price__
- @v4 ![bond] Corporate bonds: Level 2
  - @v4b From prices of // __@v4c similar bonds__
- @v2 ![apartments] Real estate fund: Level 3
  - @v2b Somebody has to // __@v2c estimate it__
text @v3 All three are still __@v3b* fair value__
```

A pension plan like this one has four statements, but they only answer [f0] two questions. [f1] What does the plan have? That takes two: [f1b] the net assets, [f1c] and [f1d] the changes in them. [f2] And what has it promised? That takes two more: [f2b] the accumulated plan benefits, [f2c] and [f2d] the changes in those. So let's start with what it has. [in] On December 31, the plan has [in0] $17,600,000 of investments. [i1] There's $8,500,000 of stocks, [i2] and $4,200,000 of U.S. government bonds. [i3] There's $3,100,000 of corporate bonds, [i4] and $1,800,000 in a fund that owns buildings. [i5] And all of them are at [i5b] fair value, because people want to know what the plan could pay them with today. [fv] Now, not everything has [v0] a price every day. [v1] For a stock, the market [v1b] gives you [v1c] one. That's called Level 1. [v4] A corporate bond may not trade every day, [v4b] so you use the prices of [v4c] bonds that are like it. That's Level 2. [v2] For a fund that owns buildings, [v2b] somebody has to [v2c] estimate it, and that's Level 3. [v3] But all of them are [v3b] fair value.

## What others owe the plan (owed)

```screen
# The company __@o0* owes the plan__ $350,000
timeline 9..17 pad=170
- @o1 10 ^ w=460 December 15, Year 2 ;; The board approves __@o1b $350,000__
- @o2 12 w=300 December 31
- @o3 15.5 w=300 February ;; Bear Co. pays it
text @o4 It is a receivable __@o4b* on December 31__
--- @pr
# What shows that the company __@p0 has committed__?
[left 32]
image board 1:1 w=420
[right]
list ticks
- (v@p1) __@p1b A vote__ by the board
- (v@p2) __@p2b A habit__ of paying after the year ends
- (v@p3) __@p3b A tax deduction__ for that year
- (v@p4) __@p4b A payable__ on the company's own books
- (x@p5) __@p5b=yellow* Pension cost__, all by itself
--- @ta
# Now the plan has __@t0 $18,150,000__
[left 62]
table Bear Co. Pension Plan | Amount
- @t1 Investments | $17,600,000
- @t2 Employer contribution receivable | 350,000
- @t3 Accrued interest and dividends | 125,000
- @t4 Cash | 75,000
- (total) @t5 Total assets | ((@t5+0.3 $18,150,000))
[right]
image owed-to-pension-fund 1:1 w=400
```

The plan also counts what other people owe it. [o1] On December 15, Bear's board approves a contribution of [o1b] $350,000. [o2] The year ends, [o3] and Bear pays it in February. [o0] [o4] Bear owes that money to the plan, so it's a receivable [o4b] on December 31. What matters is that the company [pr] had already [p0] committed to pay. What shows that? [p1] A vote by [p1b] the board does. [p2] So does [p2b] a habit: every February, the company pays for the year before. [p3] So does [p3b] a tax deduction that it takes for that year, [p4] or [p4b] a payable on its own books. [p5] But pension cost [p5b] isn't enough by itself. That's only the company's expense. It doesn't say that any money is coming. [ta] So let's add it up. [t1] There's the $17,600,000 of investments, [t2] and the $350,000 that Bear owes. [t3] There's $125,000 of interest and dividends that are on the way, [t4] and $75,000 of cash. [t5] That's [t0] $18,150,000.

## What the plan owes (trade)

```screen
# The plan buys stocks __@b0 on December 30__
timeline 0..8 pad=170
- @b1 0 ^ w=420 December 30 ;; The plan buys __@b1b $210,000__ of stocks
- @b2 2 December 31
- @b3 7 w=360 January 3 ;; The plan pays // the broker
text @b4 The stocks are __@b4b* already in the investments__
--- @wh
# It counts on __@w0* the trade date__
cards h=240
- @w1 ![share-price] The stocks ;; __@w1b* Already an asset__
- @w2 ![phonecall] The broker ;; __@w2b* Already a liability__
--- @na
# Subtract __@n0* only the bills__
statement Bear Co. Pension Plan ;; Net assets available for benefits | Year 2
- @n1 __@n1+0.3 Total assets__ | $18,150,000
- @n2 __@n2+0.3 Accrued expenses__ | (90,000)
- @n3 __@n3+0.3 Due to broker__ | (210,000)
- (double) @n4 __@n4+0.3* Net assets available for benefits__ | $17,850,000
text @n5 The pension promise is __@n5b=yellow* not on this list__
```

The plan owes some money, too. [b0] [b1] On December 30, it buys [b1b] $210,000 of stocks. [b2] The year ends, [b3] and the plan pays its broker on January 3. So which year do those stocks belong to? [b4] They're [b4b] already in the investments on December 31. [wh] A plan counts a trade on [w0] the trade date, which is the day of the order, and not the day that the money moves. [w1] So the stocks are [w1b] already an asset, [w2] and the money for the broker is [w2b] already a liability. [na] [n1] Take the total assets of $18,150,000. [n2] Subtract $90,000 of expenses that the plan hasn't paid, [n3] and the $210,000 for the broker. [n4] That leaves $17,850,000, the net assets available for benefits. [n0] So you only subtract the bills. [n5] The pension promise is [n5b] not on this list. It has its own statement, and we'll get to it.

## How its money changed (year)

```screen
# The plan's __@y0 investments__ made $2,380,000
[left 62]
table Investment income | Year 2
- @y1 Interest | $620,000
- @y2 Dividends | 310,000
- @y3 Net appreciation in fair value | 1,450,000
- (total) @y4 Total investment income | ((@y4+0.3 $2,380,000))
[right]
image coins 1:1 w=400
--- @ap
# __@ap0* One line__ for every gain
buckets h=230
- @ap1 ![check] Sold this year
  - @ap1b A __@ap1c realized__ gain
- @ap2 ![share-price] Still held
  - @ap2b An __@ap2c unrealized__ gain
text @ap3 Both go in __@ap3b* net appreciation in fair value__
--- @cn
# Two sides __@cn0 put money in__
[left 40]
image company-adds 1:1 w=480
[right]
table Contributions | Year 2
- @cn1 Bear Co. | $1,200,000
- @cn2 Its employees | 480,000
- (total) @cn3 Total contributions | ((@cn3+0.3 $1,680,000))
small @cn4 With the __@cn4b $350,000__ that Bear Co. pays in February
--- @ro
# From January to December, __@r0 up $1,050,000__
bridge h=440 $
- @r1 (start) January 1 | 16800000
- @r2 Investments | +2380000
- @r3 Contributions | +1680000
- @r4 Benefits | -2850000
- @r5 Expenses | -160000
- @r6 (total) December 31 | 17850000
```

The second statement shows how the plan's money changed during the year. First come [y0] the investments. [y1] They earned $620,000 of interest [y2] and $310,000 of dividends. [y3] And they went up by $1,450,000. [y4] So that's $2,380,000 of investment income. [ap] Notice that there's [ap0] one line for every gain. [ap1] Some investments were sold this year, [ap1b] so the gain is [ap1c] realized. [ap2] Others are still in the plan, [ap2b] and their gain is [ap2c] unrealized. [ap3] Both go in [ap3b] net appreciation in fair value. [cn] Next, two sides [cn0] put money in. [cn1] Bear's part is $1,200,000. It includes [cn4] [cn4b] the $350,000 that Bear still owes. [cn2] And the employees paid $480,000 themselves. [cn3] So contributions are $1,680,000. [ro] Now let's go from January to December. [r1] The plan started with $16,800,000. [r2] Add the investments, [r3] and add the contributions. [r4] Then $2,850,000 of benefits went out to people who've retired, [r5] and it cost $160,000 to run the plan. [r6] That gets you to $17,850,000, [r0] up $1,050,000. And it matches the first statement.

## What the plan has promised (promise)

```screen
# The promise is worth __@p0 $16,500,000__ today
[left 38]
image promised-benefits 1:1 w=480
[right]
list plain
- @p1 Take what people __@p1b have earned so far__
- @p2 Find what it is worth today, its __@p2b present value__
- @p3 The name: __@p3b* accumulated plan benefits__
--- @la
# The plan shows it __@l0 in three parts__
statement Bear Co. Pension Plan ;; Accumulated plan benefits | Year 2
- @l1 __@l1+0.4 Vested: already being paid__ | $8,400,000
- @l2 __@l2+0.4 Vested: everybody else__ | 6,900,000
- (total) @l3 __@l3+0.3 Total vested benefits__ | 15,300,000
- @l4 __@l4+0.4 Nonvested benefits__ | 1,200,000
- (double) @l5 __@l5+0.3* Accumulated plan benefits__ | $16,500,000
```

Now let's turn to the promise, which is the third statement. At the end of the year, it's worth [p0] $16,500,000. An actuary works that out. [p1] You take the pensions that people [p1b] have earned so far, [p2] and find what they're worth today, which is their [p2b] present value. [p3] Those are the [p3b] accumulated plan benefits. [la] The plan shows them [l0] in three parts. [l1] People who are already getting their pension have $8,400,000. [l2] Another $6,900,000 is for people who are still waiting, but they're vested, so it's theirs even if they quit. [l3] That's $15,300,000 of vested benefits. [l4] And $1,200,000 isn't vested yet. [l5] Together, that's $16,500,000.

## What the promise leaves out (raises)

```screen
# One worker, and __@q0 two answers__
[left 40]
image promotion-next-year 1:1 w=480
[right]
list plain
- @q1 The pension: __@q1b 2%__ of pay for each year
- @q2 She has worked __@q2b 10 years__
- @q3 She earns __@q3b $60,000__ now
- @q4 She will earn __@q4b $90,000__ at the end
--- @cm
# The plan __@c0* stops at today's pay__
buckets h=210
- @c1 ![plan-trust-building] The plan's books
  - @c1b 2% × 10 × $60,000
  - @c1c ((@c1d $12,000)) a year
  - @c1e Accumulated plan benefits
- @c2 ![boss] The company's books
  - @c2b 2% × 10 × $90,000
  - @c2c ((@c2d=black $18,000)) a year
  - @c2e Projected benefit obligation (PBO)
--- @ne
# So __@ne1=yellow* leave the raises out__
[left 38]
image scale 1:1 w=440
[right]
list plain
- @ne2 The plan: pay and years __@ne2b* so far__
- @ne3 The company's PBO: __@ne3b* future raises__, too
- @ne4 The PBO is usually the larger one
```

Here's something that's easy to mix up, so let's use one person. [q0] [q1] Bear's pension is [q1b] 2% of your pay for each year that you work. [q2] This worker has been there for [q2b] 10 years. [q3] She earns [q3b] $60,000 now, [q4] but by the time she retires, she'll probably earn [q4b] $90,000. So which pay do you use? [cm] The plan [c0] stops at today's pay. [c1] In the plan's books, that's [c1b] 2%, times 10 years, times $60,000. [c1c] So she's earned [c1d] $12,000 a year, [c1e] and that goes into the accumulated plan benefits. [c2] The company does it another way. It wants to know what the promise will really cost, [c2b] so it uses $90,000. [c2c] That's [c2d] $18,000 a year, [c2e] and it goes into the projected benefit obligation, or {PBO|P B O}. [ne] So when you work on the plan's statements, [ne1] leave the raises out. [ne2] The plan uses pay and years [ne2b] so far. [ne3] The {PBO|P B O} has [ne3b] future raises in it, too, [ne4] so it's usually the larger one.

## What makes the promise change (moves)

```screen
# The promise __@m0 went down__ by $800,000
bridge h=440 $
- @m1 (start) January 1 | 17300000
- @m2 Earned | +1100000
- @m3 Interest | +1040000
- @m4 New // assumption | -90000
- @m5 Paid | -2850000
- @m6 (total) December 31 | 16500000
--- @ra
# Why would a new assumption __@ra0 lower it__?
[left 38]
image hourglass 1:1 w=440
[right]
list plain
- @ra1 The actuary raises __@ra1b the discount rate__
- @ra2 Money set aside today __@ra2b grows faster__
- @ra3 So the same pensions are // __@ra3b* worth less today__
--- @no
# Two things that __@no0=yellow* don't touch it__
cards h=240
- @no1 ![employer-contribution-only] A contribution ;; __@no1b* Only net assets__
- @no2 ![share-drop] A bad year for stocks ;; __@no2b* Only net assets__
```

The fourth statement shows why the promise changed. [m1] It started at $17,300,000. [m2] People worked for another year, and earned $1,100,000 more. [m3] Everybody's payday got a year closer, so there's $1,040,000 of interest. [m4] The actuary changed an assumption, and that took off $90,000. [m5] And $2,850,000 was paid, so the plan doesn't owe it anymore. [m6] That leaves $16,500,000, [m0] so the promise went down by $800,000. [ra] Why would a new assumption [ra0] lower it? [ra1] Say the actuary raises [ra1b] the discount rate. [ra2] That means money you set aside today [ra2b] grows faster. [ra3] So you need less of it now, and the same pensions are [ra3b] worth less today. [no] And two things [no0] don't touch the promise at all. [no1] When the company puts money in, [no1b] only the net assets change. [no2] When stocks have a bad year, [no2b] it's only the net assets again. The pensions are the same as before.

## So what happened? (turn)

```screen
# In one year, the two lines __@a0* crossed__
chart h=520 x=0..100 y=16000000..18000000:1000000 $ left=230 right=90 xt="0 January 1, 100 December 31"
- @a1 line green 0,16800000 100,17850000 at=74,17950000 ;; What it has
- @a2 line gray 0,17300000 100,16500000 at=74,16350000 ;; What it has promised
--- @so
# The gap moved by __@s0 $1,850,000__
table What changed in Year 2 | Amount
- @s1 The plan's money went up | $1,050,000
- @s2 The promise went down | 800,000
- (total) @s3 The gap moved | ((@s3+0.4 $1,850,000))
text @s4 From $500,000 short, or __@s4b=yellow* underfunded__, // to $1,350,000 ahead, or __@s5b* overfunded__
--- @bo
# Benefits paid __@bo0* are on both sides__
svg h=420
<g data-at="st"><picture name="safe" x="250" y="290" width="250" height="250" /><text x="250" y="360" text-anchor="middle" font-weight="500">What it has</text></g>
<g data-at="st"><picture name="promised-benefits" x="1290" y="290" width="250" height="250" /><text x="1290" y="360" text-anchor="middle" font-weight="500">What it has promised</text></g>
<text data-at="bn" x="770" y="360" text-anchor="middle" hl="bn+0.3">The gap is the same</text>
<text data-at="bp" x="770" y="130" text-anchor="middle" ring="bp+0.3">$2,850,000 paid</text>
<road y="200" from="640" to="440" data-at="bl" /><text data-at="bl" x="540" y="260" text-anchor="middle">Down</text>
<road y="200" from="900" to="1100" data-at="br" /><text data-at="br" x="1000" y="260" text-anchor="middle">Down</text>
--- @fk
# A 401(k) has __@fk0 only the first two__
[left 38]
image jar-tagged 1:1 w=400
[right]
list ticks
- (v@k1) Net assets
- (v@k2) Changes in net assets
- (x@k3) Accumulated plan benefits, and the changes
[full]
text @k4 It owes people __@k4b* what is in their accounts__
```

So how did the plan go from short to ahead? [a1] What it has went up, [a2] and what it's promised went down, and somewhere in the year, the two lines [a0] crossed. [so] [s1] Its money went up by $1,050,000. [s2] The promise went down by $800,000. [s3] Put those together, and the gap moved by [s0] $1,850,000. That takes you from [s4] $500,000 short to $1,350,000 ahead. On the exam, a plan that's short is [s4b] underfunded, and a plan that's ahead is [s5b] overfunded. [bo] [st] Now, one number [bo0] is on both sides. [bp] The plan paid $2,850,000 of benefits. [bl] It has that much less money, [br] and it owes people that much less. [bn] So paying benefits doesn't close the gap. What helped was good investments, and the money that people put in. [fk] And what if this were a 401(k)? It'd have [fk0] only the first two statements: [k1] net assets, [k2] and the changes. [k3] The other two go away, [k4] because a 401(k) owes people [k4b] what's in their accounts, and nothing more.

## The four statements (recap)

```screen
# Four statements, __@z0 one plan__
recap
- @z1 :landmark: Net assets | @z1b __@z1c* Fair value, and only bills subtracted__
- @z2 :trending-up: Changes in net assets | @z2b __@z2c* Gains on one line, sold or not__
- @z3 :users: Accumulated benefits | @z3b __@z3c* Pay so far, and no raises__
- @z4 :refresh-cw: Changes in those benefits | @z4b __@z4c* Nothing about the investments__
- @z5 :banknote: Benefits paid | @z5b __@z5c* On both sides__
```

So here they are, [z0] four statements for one plan. [z1] Net assets are [z1b] [z1c] at fair value, and you only subtract the bills. [z2] In the changes, [z2b] [z2c] the gains are on one line, sold or not. [z3] The accumulated plan benefits use [z3b] [z3c] the pay that people have now, with no raises. [z4] The changes in those benefits [z4b] [z4c] have nothing about investments or contributions. [z5] And benefits paid [z5b] [z5c] are on both sides.

## Where to go next (outro)

[links] So when you open a pension plan's report, put what it has beside what it's promised. Then look for what moved each one. [next] In the next video, we'll move on to cities. We'll look at what each service costs the people who pay taxes, and why one library can cost them more than all of the parks.
