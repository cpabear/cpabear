---
number: 14.4
title: Apportionment: // three factors or one
subtitle: Property, payroll, sales, and how much each one counts
bear: textbook
voice: Rob
spoken: shine
links: State and Local Taxation: the chapter, its practice questions, and a simulation
---

## Each state's slice (hook)

```screen
# Each state taxes __@ti1 a slice__
[left 38]
image stake 1:1 w=480
[right]
big Of what a corporation makes // from its business
list plain
- @fo A formula __@fo2* sets the size__ of the slice
- @new A new formula is __@new2* a new slice__, // with nothing else changed
--- @gil
# In 1993, California __@ti2 changed its formula__
logo gillette
[left 38]
image razor 1:1 w=500
[right]
big It counted sales __@twi twice__
list plain
- @old Gillette and five other companies // wanted __@old2 the old formula__ back
- @ask All six together asked for // refunds of about __@ask2* $34 million__
--- @no
# 2015: the state __@ti3 can use the new one__
logo gillette
[left 38]
image gavel 1:1 w=470
[right]
big The Court ruled // for the state
list plain
- @smf The same companies, and __@smf2 the same facts__
- @dif __@dif2* A different formula__, // so a different tax
small Gillette v. Franchise Tax Board, // California Supreme Court, 2015
```

When a corporation works in more than one state, each state taxes [ti1] a slice of its business income. [fo] A formula [fo2] sets the size of that slice. [new] So if a state changes the formula, you get [new2] a new slice, even if nothing about the company changed. [gil] That's what happened to Gillette, the razor company. In 1993, California [ti2] changed its formula, and started counting sales [twi] twice. [old] Gillette and five other companies wanted to use [old2] the old formula. [ask] Together, the six of them asked for refunds of about [ask2] $34 million. [no] In 2015, the California Supreme Court said no. The state [ti3] could use its new formula. [smf] [smf2] The same facts, [dif] but [dif2] a different formula, and so a different tax. [title] In this video, we'll work one company's formula by hand: [prop] its property and its payroll, [sales] and its sales. Then we'll [more] try two newer formulas on the same facts, and [ret] take the answer to the state tax return.

## Three fractions (old)

```screen
# The old formula has __@ti1* three parts__
cards h=290
- @c1 ![ski-factory] __@c1b Property__ ;; What it owns // and rents
- @c2 ![ski-maker] __@c2b Payroll__ ;; What it pays // its employees
- @c3 ![ski-shop] __@c3b Sales__ ;; What it sells // to customers
text @frc Each one: how much is __@frc2* in the state__, out of the whole. __@fac That is a factor.__
--- @pol
# Polar Inc. __@ti2 makes skis__
svg h=640
<g data-at="p1"><picture name="ski-factory" x="210" y="360" width="350" height="340" /><text x="210" y="436" text-anchor="middle" hl="p1b">State A</text><text class="ax" x="210" y="486" text-anchor="middle">Its own factory</text></g>
<g data-at="p2"><picture name="ski-warehouse" x="780" y="360" width="350" height="340" /><text x="780" y="436" text-anchor="middle" hl="p2b">State B</text><text class="ax" x="780" y="486" text-anchor="middle">A rented warehouse</text></g>
<g data-at="p3"><picture name="salesperson" x="1350" y="360" width="350" height="320" /><text x="1350" y="436" text-anchor="middle" hl="p3b">State C</text><text class="ax" x="1350" y="486" text-anchor="middle">A salesperson visits</text></g>
<text x="0" y="624" data-at="inc" hl="inc2">Business income this year: $1,000,000</text>
```

The old formula looks at [ti1] three things. [c1] [c1b] Property is what the company owns and rents. [c2] [c2b] Payroll is what it pays its employees. [c3] And [c3b] sales are what it sells to customers. [frc] For each one, ask how much of it is [frc2] in the state, out of the whole company. So you get three fractions, called [fac] factors, and you take their average. [pol] Let's do that for Polar, which [ti2] makes skis. [p1] In [p1b] State A, it owns its factory. [p2] In [p2b] State B, it rents a warehouse. [p3] And in [p3b] State C, it has no office and no staff. A salesperson from State A just visits, and asks stores for orders. [inc] This year, it has [inc2] $1 million of business income to share out.

## Property and payroll (prop)

```screen
# Property it owns: __@ti1 what it cost__
[left 38]
image ski-factory 1:1 w=500
[right]
big The factory, in State A
list plain
- @o1 January 1: __@o1b $2,800,000__
- @o2 December 31: __@o2b $3,200,000__
- @o3 The average: __@o3b* $3,000,000__
- @o4 What it cost, __@o4b=yellow before depreciation__
--- @rent
# Property it rents: __@ti2* 8 years of rent__
[left 38]
image ski-warehouse 1:1 w=500
[right]
big The warehouse, in State B
eq @r1 $125,000 × 8 | @r2 = ((@r3 $1,000,000))
list plain
- @r4 It counts as if the company // __@r4b had bought it__
--- @tot
# The first fraction
stack max=4000000 All of its property: __@tot2 $4,000,000__
- @pa gray 3000000 $3,000,000 ;; State A, 75%
- @pb green 1000000 $1,000,000 ;; State B, __@shb2* 25%__
text @pc State C has __@pc2=yellow no property__
--- @pay
# Payroll: __@ti3* where people work__
[left 38]
image ski-maker 1:1 w=500
[right]
big State B: $300,000 of $2,000,000 // is __@pb2* 15%__. State A: __@pa2 85%__
list
- (x@w1) @w1 Not where they __@w1b=yellow live__
- (x@w2) @w2 Not where the check __@w2b=yellow comes from__
- (x@w3) @w3 No __@w3b=yellow contractors__
```

Start with the property that Polar owns. Use [ti1] what it cost, and take the average for the year. [o1] On January 1, that's [o1b] $2.8 million, [o2] and on December 31, [o2b] $3.2 million, [o3] so the average is [o3b] $3 million. [o4] Use the cost [o4b] before any depreciation. [rent] For the property it rents, take one year of rent, and multiply by [ti2] eight. [r1] The rent is $125,000, [r2] so that's [r3] $1 million. [r4] The warehouse counts as if Polar [r4b] had bought it for that. [tot] Together, that makes [tot2] $4 million of property. [pa] State A has 75% of it, [pb] and State B has [shb2] 25%. [pc] State C has [pc2] none, because Polar owns and rents nothing there. [pay] Payroll is counted [ti3] where people work. State B has $300,000 out of $2 million, so that's [pb2] 15%, and State A has [pa2] the other 85%. [w1] It doesn't matter where they [w1b] live, [w2] or which office [w2b] the check comes from. [w3] And only employees count, so leave out [w3b] contractors.

## Where a sale counts (sales)

```screen
# Goods count __@ti1 where they arrive__
columns h=340
- (legend) green Sales delivered this year, $5,000,000 in all
- @s1 State A | ((@s1b=black $2,000,000))
- @s2 State B | ((@s2b $2,500,000))
- @s3 State C | ((@s3b=black $500,000))
text @half State B has __@half2* 50%__ of the sales
--- @svc
# A service __@ti2=yellow does not arrive__ anywhere
[left 38]
image laptops 3:2 w=600
[right]
big A company designs websites
list plain
- @wa Its designers work in __@wa2 State A__
- @wb Its customer is in __@wb2 State B__
- @wc So where is the sale?
--- @rul
# Two rules for services
buckets h=200
- @cp ![laptops] Cost of performance
  - @cp2 The state with the // __@cp3 largest share of the costs__
  - @cp4 __@cp5* State A__ gets the whole sale
- @mb ![client-visit] Market-based
  - @mb2 Where the customer // __@mb3 gets the benefit__
  - @mb4 __@mb5* State B__ gets the sale
text @mst __@mst2 Most states__ now use the market-based rule
```

Now the sales. Goods count in the state [ti1] where they arrive, not where they were made. [s1] Polar's customers in State A got [s1b] $2 million of skis. [s2] State B got [s2b] $2.5 million, [s3] and State C, [s3b] $500,000. That's $5 million in all, [half] so State B has [half2] 50%. [svc] But what if a company sells a service? It [ti2] doesn't arrive anywhere. Say a company designs websites. [wa] Its designers work in [wa2] State A, [wb] and its customer is in [wb2] State B. [wc] So which state gets the sale? [rul] It depends on the rule. [cp] The older one is called cost of performance. [cp2] Look for the state with [cp3] the largest share of the costs. [cp4] That's [cp5] State A, and it gets the whole sale. [mb] The newer one is market-based. [mb2] Look for where the customer [mb3] gets the benefit. [mb4] That's [mb5] State B. [mst] [mst2] Most states use the newer rule now.

## A sale that comes back (back)

```screen
# State C __@ti1=yellow cannot tax the income__
svg h=480
<g data-at="k1"><picture name="ski-factory" x="220" y="340" width="330" height="310" /><text x="220" y="412" text-anchor="middle">State A</text><text class="ax" x="220" y="462" text-anchor="middle">Ships the skis</text></g>
<g data-at="k0"><picture name="shops" x="1330" y="340" width="350" height="300" /><text x="1330" y="412" text-anchor="middle">State C</text></g><g data-at="k2"><text class="ax" x="1330" y="462" text-anchor="middle" hl="k2b=yellow">Federal law protects Polar Inc.</text></g>
<road y="130" from="450" to="1100" data-at="k1" /><text x="775" y="88" text-anchor="middle" data-at="k1" hl="k1b">$500,000 of skis</text>
<road y="290" from="1100" to="450" class="green" data-at="k3" /><text x="775" y="248" text-anchor="middle" data-at="k3" hl="k3b">Thrown back</text>
text @k4 If the sale stays in State C, __@k4b=yellow nobody taxes that part__
--- @thr
# State A's part of the sales __@ti2 goes up__
eq @a1 $2,000,000 + $500,000 | @a2 = ((@a3=black $2,500,000))
eq @a4 $2,500,000 ÷ $5,000,000 | @a5 = ((@a6 50%))
list plain
- @a7 It was __@a7b 40%__
- @a8 The whole company's sales __@a8b* stay the same__
- @a9 Only if the question says that // the state __@a9b=yellow* has a throwback rule__
```

There's one problem with those sales. In [k0] State C, Polar only asks for orders, so [k2] a federal law [k2b] protects it. State C [ti1] can't tax the income. [k1] So who counts [k1b] that $500,000? [k4] If it's left in State C, [k4b] nobody taxes that part. That's why some states have a throwback rule. Say State A is one of them. [k3] The sale is [k3b] thrown back to the state that the skis were shipped from. Here, that's State A. [thr] So State A's part [ti2] goes up. [a1] Add the $500,000 to its own sales, [a2] and it has [a3] $2.5 million. [a4] Out of $5 million, [a5] that's [a6] 50%. [a7] Before, it was only [a7b] 40%. [a8] The whole company's sales [a8b] stay the same, so you only change the top of the fraction. [a9] And do this only if the question says that the state [a9b] has the rule.

## The average (avg)

```screen
# Now __@ti1 average the three__
table | State A | State B
- @v1 Property | 75% | 25%
- @v2 Payroll | 85% | 15%
- @v3 Sales | 50% | 50%
- (total) @v4 Add them, divide by 3 | __@v4b* 70%__ | __@v4c* 30%__
--- @spl
# Now the $1,000,000 can __@ti2 be split__
stack max=1000000 Polar Inc.'s business income
- @v5 gray 700000 __@v5b $700,000__ ;; State A
- @v6 green 300000 __@v5c $300,000__ ;; State B
text @v7 The two parts __@v7b* add up to all of it__
--- @noth
# What if __@ti3 there is no throwback rule__?
stack max=1000000 Polar Inc.'s business income
- @n1 gray 666667 About __@n1b $667,000__ ;; State A, 66.7%
- @n2 green 300000 $300,000 ;; State B
- @n3 (hatch) gray 33333 Nobody
text @n3 About __@n3b=yellow* $33,000__ goes untaxed
```

Now we can put it together. [v1] State A has 75% of the property, and State B has 25%. [v2] For payroll, it's 85% and 15%. [v3] And for sales, it's 50% each. [v4] Now [ti1] average them. Add up the three, and divide by three. State A gets [v4b] 70%, and State B gets [v4c] 30%. [spl] So how does the million [ti2] split up? [v5] State A taxes [v5b] $700,000, [v6] and State B, [v5c] $300,000. [v7] Together, that's [v7b] all of it. [noth] But what if State A [ti3] had no throwback rule? [n1] Its average would be about 66.7%, or [n1b] $667,000. [n2] State B would still tax its $300,000, [n3] and about [n3b] $33,000 wouldn't be taxed anywhere.

## Counting sales twice, or alone (more)

```screen
# First, count sales __@ti1* twice__
eq @d1 25% + 15% + 50% + 50% | @d2 = ((@d3=black 140%))
eq @d4 140% ÷ 4 | @d5 = ((@d6 35%))
list plain
- @d7 Four numbers, so __@d7b* divide by four__
- @d8 This is called __@d8b* double-weighted sales__
--- @one
# Then, __@ti2* only sales__
buckets h=200
- @e1 ![ski-shop] The part that counts
  - @e1b State B's sales, __@e1c 50%__
- @e2 ![ski-factory] What does not count
  - @e2b The property
  - @e2c The payroll
text @e3 This is called the __@e3b* single sales factor__
--- @thr3
# One company, __@ti3 three answers__
columns h=350 stacked
- (legend) green State B
- (legend) gray State A
- @g1 Three factors | $300,000 | $700,000
- @g2 Sales twice | $350,000 | $650,000
- @g3 Sales alone | $500,000 | $500,000
```

Now the same facts, with the newer formulas. The first one counts sales [ti1] twice. [d1] For State B, that's 25%, plus 15%, plus 50%, and 50% again. [d2] It adds up to [d3] 140%. [d4] You have four numbers now, [d7] so [d7b] divide by four, [d5] and you get [d6] 35%. [d8] That's called [d8b] double-weighted sales, and it's what Gillette was fighting. [one] The second newer formula uses [ti2] only sales. [e1] [e1b] State B has [e1c] 50% of those, and that's the answer. [e2] [e2b] The factory doesn't count, [e2c] and the payroll doesn't, either. [e3] That's the [e3b] single sales factor. [thr3] So look at [ti3] all three. [g1] State B taxes $300,000 with the old formula, [g2] $350,000 if sales count twice, [g3] and $500,000 if only sales count.

## Why a state would take less (why)

```screen
# Why would State A __@ti1 want less__?
[left 38]
image ski-build 1:1 w=500
[right]
big @f0 It would tax $500,000, // __@f0b not $700,000__
list plain
- @fz Say Polar Inc. builds __@fz2 a second // factory__ there
- @f1 Three factors: its share __@f1b=yellow goes up__
- @f2 Sales alone: its share // __@f2b* stays the same__
- @f3 So companies have a reason // to __@f3b build and hire__ there
--- @now
# In 1978, Iowa __@ti2 was the exception__
[left 38]
image region 1:1 w=500
[right]
big It used __@t1c sales alone__
list plain
- @t1d Of 45 others with a corporate // income tax, __@t1e 44 used three factors__
- @t1f A company sued, and the // Supreme Court __@t1g* ruled for Iowa__
small Moorman v. Bair, U.S. Supreme Court, 1978 // (the count is from a justice who disagreed)
--- @tod
# Now it is what __@ti3 most states__ do
columns h=330
- (legend) green States, by their main formula, 2026
- @t2 Sales alone | ((@t2b 37))
- @t3 Three equal // factors | ((@t3b=black 6))
- @t4 Sales are half // of the formula | ((@t4b=black 2))
small Tax Foundation, 2026. D.C. uses sales alone, too.
```

But look at State A. [f0] With sales alone, it would tax $500,000, [f0b] not $700,000. Why would a state [ti1] want less? [fz] Say Polar builds [fz2] a second factory there. [f1] With three factors, State A's share of the income [f1b] goes up. So by building there, Polar makes its own tax there bigger. [f2] With sales alone, the share [f2b] stays the same. [f3] That gives companies a reason to [f3b] build and hire in the state. [now] Using only sales used to be rare. In 1978, Iowa [ti2] was the exception. It used [t1c] sales alone, [t1d] and by one justice's count, [t1e] 44 of the 45 other states with a corporate income tax used three factors. [t1f] A company sued over it, and the Supreme Court [t1g] ruled for Iowa. [tod] Now it's [ti3] most states. [t2] For 2026, the Tax Foundation counts [t2b] 37 states that use sales alone. [t3] Only [t3b] six still use three equal factors, [t4] and in [t4b] two, sales are half of the formula, which is the same as counting them twice.

## The state tax return (ret)

```screen
# Start with __@ti0 the federal return__
[left 38]
image tax-return 1:1 w=480
[right]
big Polar Inc. files in State A, // its home state
list plain
- @q0 Federal taxable income: __@q0b $970,000__
- @qa __@qa2* Some things to add back__, // and some to take off
--- @tbl
# From federal income to __@ti1 business income__
table Polar Inc.'s return in State A | This year
- @q1 Federal taxable income | $970,000
- @q2 + State income taxes it __@q2b deducted__ | 50,000
- @q3 + Interest on __@q3b other states' bonds__ | 20,000
- @q4 - Interest on __@q4b U.S. bonds__ | (10,000)
- @q5 - Interest that is __@q5b=yellow nonbusiness income__ | (30,000)
- (total) @q6 Business income to share | __@q6b* $1,000,000__
--- @fin
# Then State A's __@ti2 part of it__
[left 38]
image statehouse 1:1 w=480
[right]
big State A uses sales alone
eq @u1 $1,000,000 × 50% | @u2 = ((@u3=black $500,000))
eq @u4 $500,000 + $30,000 | @u5 = ((@u6 $530,000))
list plain
- @u7 The nonbusiness interest // __@u7b* goes to its home state__
- @u8 It is __@u8b=yellow never shared__, so add it __@u8c last__
```

So where does that $1 million come from? Let's do Polar's return in State A, its home state. Start with [ti0] the federal return. [q0] The income there is [q0b] $970,000. [qa] But a state doesn't follow every federal rule, so there are [qa2] some things to add back, and some to take off. [tbl] [q1] [q2] Add back the state income taxes that it [q2b] deducted. [q3] Add the interest on [q3b] other states' bonds, which the federal return leaves out. [q4] Take off the interest on [q4b] U.S. bonds, because a state income tax can't include it. [q5] Then take off the interest that's [q5b] nonbusiness income. [q6] That leaves [q6b] $1 million of [ti1] business income. [fin] Say State A uses sales alone. [u1] Its [ti2] part is 50%, [u2] so that's [u3] $500,000. [u7] And the nonbusiness interest [u7b] goes to the company's home state. [u8] It's [u8b] never shared, so add all of it [u8c] last. [u4] That's $30,000 more, [u5] and State A taxes [u6] $530,000.

## Groups, and partnerships (extra)

```screen
# Two sister companies, __@ti1 one business__
svg h=580
<g data-at="z1"><picture name="factory" x="220" y="350" width="350" height="320" /><text x="220" y="426" text-anchor="middle">Makes the goods, State A</text></g><g data-at="z1b"><text class="ax" x="220" y="476" text-anchor="middle">Reports $300,000</text></g>
<road y="190" from="430" to="1130" data-at="z2" />
<g data-at="z2"><picture name="mailbox" x="1330" y="350" width="300" height="290" /><text x="1330" y="426" text-anchor="middle">Sells them, no state income tax</text></g><g data-at="z2b"><text class="ax" x="1330" y="476" text-anchor="middle" hl="z2c=yellow">Reports $1,700,000</text></g>
--- @z3
# Combined reporting __@ti3 adds them up first__
eq @z4 $300,000 + $1,700,000 | @z5 = ((@z6=black $2,000,000)) | @z4 The whole group
eq @z7 $2,000,000 × 25% | @z8 = ((@z9 $500,000)) | @z7 State A's part
list plain
- @za Without it, State A // would tax __@zb=yellow only $300,000__
- @zc Only for a group that works // as one: __@zd* a unitary business__
--- @pt
# A partnership can __@ti2 pay the tax itself__
[left 38]
image partners 1:1 w=500
[right]
big $600,000 of income, two equal partners
list plain
- @y1 It pays the state __@y1b $30,000__: // a __@y1c* pass-through entity tax__
- @y2 It __@y2b* deducts the tax__, // so each K-1 shows __@y2c $285,000__
- @y4 The state usually gives // the partners __@y4b a credit__
- @y3 Their own deduction // for state taxes __@y3b=yellow has a cap__
```

Two short things to finish. [z1] Say one company makes goods in State A, [z2] and its sister company sells them from a state with no income tax. [z1b] They set the prices, so the first one shows a profit of only $300,000, [z2b] and the sister shows [z2c] $1.7 million. But really, they work as [ti1] one business. [z3] So some states use combined reporting, which [ti3] adds them up first. [z4] The whole group made [z5] [z6] $2 million. [z7] If State A's part of the group is 25%, [z8] it taxes [z9] $500,000. [za] Without it, State A would tax [zb] only $300,000. [zc] And this is only for a group that really works as one. The rule calls that [zd] a unitary business. [pt] The second is about a partnership, or an S corporation. It can often choose to [ti2] pay the state tax itself. [y1] Here, it pays [y1b] $30,000. That's called [y1c] a pass-through entity tax. [y2] [y2b] It deducts that, so each partner's K-1 shows [y2c] $285,000 in place of $300,000. [y4] And the state usually gives the partners [y4b] a credit for that tax. [y3] Why bother? If the partners paid, their own deduction for state taxes [y3b] has a cap. The partnership's doesn't.

## All of it on one screen (recap)

```screen
# From three factors to one
recap
- @r1 :factory: Property | @r1b __@r1c* Average cost__, or __@r1d* 8 × a year's rent__
- @r2 :users: Payroll | @r2b __@r2c* Where people work__
- @r3 :package: Sales | @r3b __@r3c* Where the goods arrive__
- @r4 :undo-2: That state cannot tax it | @r4b __@r4c=yellow* Throw it back__, if there is a rule
- @r5 :calculator: Sales count twice | @r5b __@r5c* Divide by four__
- @r6 :pie-chart: Sales alone | @r6b __@r6c* Most states__ now
```

Here's the whole thing. [r1] Property counts at [r1b] [r1c] its average cost, or [r1d] eight times a year's rent. [r2] Payroll counts [r2b] [r2c] where people work, [r3] and sales [r3b] [r3c] where the goods arrive. [r4] If the state they went to can't tax the company, [r4b] [r4c] throw the sale back, but only if there's a rule for it. [r5] If sales count twice, [r5b] [r5c] divide by four. [r6] And sales alone [r6b] is what [r6c] most states use now.

## The end of the series (outro)

And that's the last video in the REG series. We started with who's allowed to talk to the IRS for a client, and we've ended with a corporation's tax in another state. That's a lot of law, one topic at a time. [links] The full chapter is free on cpabear.com, along with practice questions, and a simulation where you do this yourself. If there's a topic that you're still not sure about, go back to its video, and then do its questions. [date] Thank you for studying with us, and good luck on the exam.
