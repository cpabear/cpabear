---
number: 7.10
title: Payroll, sales tax, and property tax
subtitle: What the company owes, and what it only holds for someone else
bear: hourglass
voice: Wren
spoken: shine
strip: Payroll | Sales tax | Property tax
links: Current Liabilities: the chapter, practice questions, and simulations
---

## Whose money is it? (hook)

```screen
# A company __@ti1 owes taxes__ almost all the time
cards h=250
- @p1 ![pay-stubs] __@p1b Payroll taxes__ ;; It pays its workers
- @p2 ![register] __@p2b Sales tax__ ;; It sells something
- @p3 ![warehouse] __@p3b Property tax__ ;; It owns a building
text @p4 Until they are paid, they are __@p4b* current liabilities__
--- @who
# For each one, ask __@q0* whose money it is__
buckets h=230
- @b1 ![held-for-others] __@b1b Somebody else's money__
  - @b1c The company only holds it
  - @b1d A liability, but __@b1e=yellow no expense__
- @b2 ![bills] __@b2b The company's own tax__
  - @b2c The company pays it
  - @b2d A liability, __@b2e* and an expense__
```

A company [ti1] owes taxes almost all the time. [p1] It owes [p1b] payroll taxes when it pays its workers. [p2] It owes [p2b] sales tax when it sells something. [p3] And it owes [p3b] property tax if it owns a building. [p4] Until they're paid, [p4b] all of them are current liabilities. [who] But ask one question about each tax: [q0] whose money is it? [b1] Some of it is [b1b] somebody else's money, [b1c] and the company only holds it for a while. [b1d] So it's a liability, but [b1e] it isn't an expense. [b2] The rest is [b2b] the company's own tax, [b2c] and the company really pays it. [b2d] That's a liability, [b2e] and an expense, too. [title] In this video, we'll follow one store through a year. We'll see [payroll] what comes out of a paycheck, [employer] what the company adds, [caps] and why December is cheaper than January. Then we'll look at [sales] sales tax [prop] and property tax. Last, we'll see [owed] what it all comes to at year-end.

## What comes out of a paycheck (payroll)

```screen
strip 1
# Grizzly Retail Inc. __@a0 sells camping gear__
[left 38]
image camp-gear 1:1 w=480
[right]
list plain
- @a1 It has __@a1b 25 workers__
- @a2 Their pay for January is __@a2b $100,000__
- @a3 That is __@a3b gross pay__, before anything comes out
--- @wh
# Part of the pay __@wh0 goes to the government__
[left 38]
image income-tax-withheld 1:1 w=460
[right]
big @wh1 This is called __@wh2* withholding__
list plain
- @w1 Federal income tax: __@w1b $14,000__
- @w2 State income tax: __@w2b $4,000__
- @w3 FICA: __@w3b for Social Security and Medicare__
- @w4 Often, the worker's share of __@w4b health insurance__, too
--- @fi
# FICA is __@fi0 7.65%__ of the pay
big @fi1 The __@fi2 Federal Insurance Contributions Act__
eq @f1 6.2% | @f2 + 1.45% | @f3 = __@f3+0.3 7.65%__
eq @f4 $100,000 | @f5 × 7.65% | @f6 = ((@f6+0.3 $7,650))
--- @st
# The withheld part is __@st0* still wages__
stack max=100000 January's gross pay: $100,000
- @s1 dark 25650 __@s1b $25,650__ ;; Withheld
- @s2 gray 74350 __@s2b $74,350__ ;; Paid to the workers
text @s3 Wages expense is __@s3b* the whole $100,000__
--- @j
# The entry for __@j0 January's pay__
journal January 31, Year 1
- @j1 Dr __@j1b Wages expense__ | 100,000
- @j2 Cr __@j2b Income taxes withheld__ | 18,000
- @j3 Cr __@j3b FICA taxes payable__ | 7,650
- @j4 Cr __@j4b Cash__ | 74,350
```

Grizzly Retail [a0] sells camping gear. [a1] It has [a1b] 25 workers, [a2] and their pay for January is [a2b] $100,000. [a3] That's the [a3b] gross pay, before anything comes out. [wh] But the workers don't take all of that home. Grizzly has to keep some of it back, and [wh0] send it to the government for them. [wh1] That's called [wh2] withholding. [w1] It withholds [w1b] $14,000 of federal income tax, [w2] and [w2b] $4,000 of state income tax. [w3] It also withholds FICA, which pays [w3b] for Social Security and Medicare. [w4] Many companies also keep back the worker's share of [w4b] the health insurance, and that works the same way. [fi] [fi1] FICA is short for [fi2] the Federal Insurance Contributions Act. [f1] The worker pays 6.2% for Social Security, [f2] and 1.45% for Medicare. [f3] Together, that's [fi0] 7.65%. [f4] So on $100,000, [f5] [f6] it's $7,650. [st] [s1] In all, Grizzly withholds [s1b] $25,650. [s2] And the workers take home [s2b] $74,350. [s3] But its wages expense is [s3b] the whole $100,000. [st0] The part that it withheld is still wages, so there's no extra expense. [j] Here's [j0] the entry. [j1] Debit [j1b] wages expense for $100,000. [j2] Credit [j2b] the income taxes withheld, federal and state, for $18,000. [j3] Credit [j3b] FICA taxes payable for $7,650. Grizzly owes both of those to the government. [j4] And credit [j4b] cash for the $74,350 that the workers got.

## What the company adds (employer)

```screen
strip 1
# Grizzly Retail Inc. has __@m0 payroll taxes of its own__
list
- @m1 __@m1b* FICA, matched__ ;; @m1c The workers paid $7,650, so the company pays ((@m1d=black $7,650))
- @m2 __@m2b* FUTA__, federal unemployment tax ;; @m2c 0.6% of $100,000 is ((@m2d=black $600))
- @m3 __@m3b* SUTA__, state unemployment tax ;; @m3c 2% of $100,000 is ((@m3d=black $2,000))
--- @en
# This time, there __@en0* is an expense__
journal January 31, Year 1
- @e1 Dr __@e1b Payroll tax expense__ | 10,250
- @e2 Cr __@e2b FICA taxes payable__ | 7,650
- @e3 Cr __@e3b FUTA taxes payable__ | 600
- @e4 Cr __@e4b SUTA taxes payable__ | 2,000
--- @co
# What does January __@co0 cost the company__?
stack max=110250 The whole cost: $110,250
- @o1 gray 100000 __@o1b $100,000__ ;; Wages expense
- @o2 green 10250 __@o2b $10,250__ ;; Payroll tax
text @o3 In all: ((@o3b $110,250))
--- @ow
# And what does it __@ow0 owe the government__?
bridge h=380 $
- @r1 (start) Withheld // from workers | 25650
- @r2 Matching // FICA | +7650
- @r3 FUTA | +600
- @r4 SUTA | +2000
- @r5 (total) Payroll // liabilities | ((@r5b 35900))
--- @se
# Sending the money is __@se0* no new expense__
journal In February, Year 1
- @f7 Dr __@f7b The payroll liabilities__ | 35,900
- @f8 Cr __@f8b Cash__ | 35,900
text @f9 The expense was __@f9b recorded in January__, with the wages
```

Now come [m0] Grizzly's own payroll taxes. Nobody's paycheck gets smaller for these. [m1] First, [m1b] Grizzly matches the FICA. [m1c] The workers paid $7,650, so it pays [m1d] $7,650, too. [m2] Next is [m2b] FUTA, the federal unemployment tax. [m2c] At 0.6%, that's [m2d] $600. [m3] And [m3b] {SUTA|soota} is the state's unemployment tax. [m3c] Here it's 2%, so that's [m3d] $2,000. The workers don't pay those two. [en] And this time, there [en0] is an expense. [e1] Debit [e1b] payroll tax expense for $10,250. [e2] Credit [e2b] FICA taxes payable for $7,650, [e3] [e3b] FUTA for $600, [e4] and [e4b] {SUTA|soota} for $2,000. [co] So what does January [co0] really cost Grizzly? [o1] There's [o1b] $100,000 of wages, [o2] and [o2b] $10,250 of payroll tax on top. [o3] That's [o3b] $110,250. [ow] And what does it [ow0] owe the government? [r1] Start with the $25,650 that it withheld. [r2] Add its own FICA, [r3] FUTA, [r4] and {SUTA|soota}, [r5] and it owes [r5b] $35,900. [se] And what happens in February, when it sends the money? [f7] It debits [f7b] those liabilities, [f8] and credits [f8b] cash. [se0] That's no new expense, [f9] because Grizzly [f9b] recorded the expense in January, with the wages.

## Why December is cheaper (caps)

```screen
strip 1
# In December, the pay is the same, __@pn0* and the tax is lower__
columns h=320 $
- (legend) @pn1 gray The company's own payroll tax, on $100,000 of pay
- @pn2 January | ((@pn2b=black 10250))
- @pn3 December | ((@pn3b 7650))
--- @wb
# Most of these taxes stop at __@wb0* a wage base__
text @wb1 The most pay that a tax counts, __@wb2 for each worker, each year__
table Tax | Wage base
- @c1 __@c1b FUTA__ | @c1c __@c1d $7,000__
- @c2 __@c2b SUTA__ | @c2c Each state sets its own
- @c3 __@c3b Social Security__ | @c3c Much higher, and it changes each year
- @c4 __@c4b Medicare__ | @c4c __@c4d=yellow None__
--- @ow1
# One worker earns __@t0 $4,000 a month__
columns h=300 max=4400 $
- @t1 green January | ((@t1b=black 4000))
- @t2 green February | ((@t2b=black 3000))
- @t3 green March | ((@t3b=black 0))
- @t4 green April | 0
text @t5 FUTA counts $7,000, and 0.6% of that is __@t5b* $42 for the year__
--- @de
# By December, __@de0 two taxes have stopped__
table Payroll tax expense on $100,000 | January | December
- @d1 FICA, matched | $7,650 | @d1b $7,650
- @d2 FUTA | 600 | @d2b __@d2c=yellow 0__
- @d3 SUTA | 2,000 | @d3b __@d3c=yellow 0__
- @d4 (total) Payroll tax expense | $10,250 | @d4b ((@d4c $7,650))
--- @hi
# What if a manager passes __@hi0 the Social Security base__?
table The rest of the year | The manager | The company
- @h3 Social Security, 6.2% | @h3b __@h3b+0.2=yellow Stops__ | @h3b __@h3b+0.6=yellow Stops__
- @h4 Medicare, 1.45% | @h4b __@h4b+0.2* Goes on__ | @h4b __@h4b+0.6* Goes on__
--- @dl
strip done 1 @g5 $33,300
# What does it owe __@dl0 on December 31__?
eq @g1 $25,650 withheld | @g2 + $7,650 matched | @g5 = ((@g5+0.3 $33,300))
list plain
- @g3 The withheld part is __@g3b=yellow not an expense__ of its own
- @g4 But it is __@g4b* still a liability__
```

Now jump to December. [pn1] The pay is $100,000 again. [pn2] But in January, Grizzly's own payroll tax was [pn2b] $10,250, [pn3] and in December, it's only [pn3b] $7,650. [pn0] Why is it lower? [wb] Because most of these taxes stop at [wb0] a wage base. [wb1] That's the most pay that a tax counts, [wb2] for each worker, each year. [c1] For [c1b] FUTA, [c1c] it's [c1d] $7,000. [c2] For [c2b] {SUTA|soota}, [c2c] each state sets its own. [c3] [c3b] Social Security has one, too, [c3c] but it's much higher, and it changes each year. [c4] And [c4b] Medicare [c4c] has [c4d] none, so it never stops. [ow1] Take one worker, who earns [t0] $4,000 a month. [t1] In January, FUTA counts [t1b] all $4,000. [t2] In February, it counts only [t2b] $3,000, because that makes $7,000. [t3] From March on, it counts [t3b] [t4] nothing. [t5] So for this worker, FUTA is [t5b] only $42 for the whole year. [de] By December, all of Grizzly's workers have passed the wage bases for [de0] FUTA and {SUTA|soota}. Nobody has reached the one for Social Security. [d1] [d1b] So Grizzly still matches the FICA. [d2] But FUTA [d2b] is [d2c] zero, [d3] and {SUTA|soota} [d3b] is [d3c] zero. [d4] [d4b] And only [d4c] $7,650 is left. [hi] What if a manager is paid much more, and does pass [hi0] the Social Security base? [h3] Then the 6.2% stops, [h3b] for the manager and for Grizzly. [h4] But Medicare [h4b] goes on, so both of them still pay 1.45% on every dollar. [dl] And what does Grizzly owe [dl0] on December 31? [g1] It withheld $25,650 again. [g2] Add the $7,650 that it matched, [g5] and it owes $33,300. [g3] The part that it withheld is [g3b] no expense of its own, [g4] but [g4b] it's still a liability.

## Never the store's money (sales)

```screen
strip 2
# A tent costs __@s00 $200__, and the customer __@s0 pays $210__
[left 38]
image sales-tax-at-till 1:1 w=480
[right]
journal One tent, with 5% sales tax
- @s1 Dr __@s1b Cash__ | 210
- @s2 Cr __@s2b Sales revenue__ | 200
- @s3 Cr __@s3b* Sales taxes payable__ | 10
text @s4 Sold on credit? Debit __@s4b accounts receivable__ for $210
--- @rc
# The tax is __@rc0 already in the receipts__
stack max=210000 Receipts for December: $210,000
- @x1 gray 200000 __@x1b $200,000__ ;; Sales
- @x2 green 10000 __@x2b $10,000__ ;; The tax
list plain
- (x@x6) 5% of $210,000 is __@x6b=yellow $10,500__, and that is too much
- (v@x7) $210,000 is the price and the tax: __@x7b 105% of the sales__
eq @x3 $210,000 | @x4 ÷ 1.05 | @x5 = ((@x5+0.3 $200,000))
--- @cl
# What if a clerk __@cl0 called it all sales__?
[left 36]
image register 1:1 w=440
[right]
journal December 31, Year 1
- @k1 Dr __@k1b Sales revenue__ | 10,000
- @k2 Cr __@k2b Sales taxes payable__ | 10,000
--- @ta
strip done 2 @y4 $10,000
# Only December's tax __@ta0 is left to pay__
tacct Sales taxes payable
- @y1 right November's tax | 8,000
- @y2 left Paid December 20 | 8,000
- @y3 right December's tax | 10,000
- @y4 right (total) Owed on December 31 | ((@y4b 10,000))
```

Next, sales tax. Say that a customer buys a tent for [s00] $200. The state's sales tax is 5%, so the customer [s0] pays $210. [s1] Grizzly debits [s1b] cash for $210. [s2] But its [s2b] sales revenue is only $200. [s3] The other $10 is [s3b] the state's money from the first moment. It's a liability, and it's never revenue. [s4] What if the tent is sold on credit? Then the debit goes to [s4b] accounts receivable, still for $210, and the tax is owed all the same. [rc] Now look at the whole month. In December, $210,000 comes in, and the tax is [rc0] already in there. How much of it is tax? [x6] It isn't 5% of $210,000. That gives [x6b] $10,500, which is too much. [x7] The tax is 5% of the price, and this is the price and the tax together, [x7b] or 105% of the sales. [x3] So take the $210,000, [x4] and divide by 1.05. [x5] The sales were $200,000. [x1] [x1b] That's the store's money, [x2] and the other [x2b] $10,000 is the tax. [cl] What if a clerk [cl0] called it all sales? Then revenue is $10,000 too high. [k1] Debit [k1b] sales revenue, [k2] and credit [k2b] sales taxes payable. [ta] One more check. [y1] Grizzly collected $8,000 of tax in November, [y2] and sent it to the state on December 20. So that's gone. [y3] [ta0] Only December's $10,000 is left, [y4] and that's [y4b] what it owes at year-end.

## One month at a time (prop)

```screen
strip 3
# Property tax belongs to __@v0* the county's tax year__
[left 38]
image property-tax-lineup 1:1 w=480
[right]
list plain
- @v1 It is the company's own tax, so it is __@v1b* an expense__
- @v2 Spread it __@v2b evenly over the months__ that it covers
- @v3 It __@v3b=yellow does not matter__ when the bill is paid
--- @ct
# Year 1 falls in __@ct0 two tax years__
timeline 0..24 pad=0
- @z1 span gray 0..12 The county's bill: $24,000
- @z2 span gray 12..24 The next bill: __@z2b $30,000__
- @z3 span row=2 green 6..18 Grizzly Retail Inc.'s Year 1
- @z1 0 July 1
- @z3 6 January 1
- @z2 12 July 1
- @z3 18 December 31
- @z2 24 June 30
--- @ex
# Take __@ex0 six months__ from each bill
table Year 1 | A month | Six months
- @n1 January to June: $24,000 a year | @n1b $2,000 | @n1c __@n1c+0.2 $12,000__
- @n2 July to December: $30,000 a year | @n2b 2,500 | @n2c __@n2c+0.2 15,000__
- @n3 (double) Property tax expense | | ((@n3b $27,000))
--- @mo
# In July, the __@mo0 monthly entry__ changes
journal July 31, Year 1
- @h1 Dr __@h1b Property tax expense__ | 2,500
- @h2 Cr __@h2b Property taxes payable__ | 2,500
--- @pa
strip done 3 @u2 $15,000
# When is the __@pa0 $30,000 bill__ paid?
buckets h=200
- @u1 ![january-payment] In __@u1b January__, Year 2
  - @u2 Six months are owed
  - @u2b A liability: ((@u2c $15,000))
- @u3 ![check] In __@u3b November__, Year 1
  - @u4 Six months are paid early
  - @u4b An asset, prepaid: ((@u4c=black $15,000))
text @u5 The expense is __@u5b* $27,000 both ways__
```

Last, property tax. Grizzly owns its store, so the county sends it a bill. [v1] This one is the company's own tax, so it's [v1b] an expense. [v2] But in which months? Spread it [v2b] evenly over the months that it covers, [v0] and that's the county's tax year. [v3] It [v3b] doesn't matter when the bill is paid. [ct] Here, the county's year starts in July, [ct0] so Grizzly's Year 1 falls in two of them. [z1] One bill is $24,000, and it runs to the end of June. [z2] The next one is [z2b] $30,000, and it starts in July. [z3] Grizzly's year has half of each. [ex] So take [ex0] six months from each bill. [n1] $24,000 a year [n1b] is $2,000 a month, [n1c] and six months are $12,000. [n2] $30,000 a year [n2b] is $2,500 a month, [n2c] and that's $15,000. [n3] So the expense for Year 1 is [n3b] $27,000. [mo] From July on, [mo0] each month's entry is $2,500. [h1] Debit [h1b] property tax expense, [h2] and credit [h2b] property taxes payable. [pa] Now, when does Grizzly pay [pa0] the $30,000 bill? [u1] Say that it's due in [u1b] January. [u2] Then on December 31, six months are over, and nothing is paid, [u2b] so it owes [u2c] $15,000. [u3] What if it paid the whole bill in [u3b] November? [u4] Then it's paid for six months that haven't come yet. [u4b] That's an asset, a prepaid expense of [u4c] $15,000. [u5] And the expense is [u5b] $27,000 both ways.

## What it all comes to (owed)

```screen
strip off
# On December 31, it owes __@w0 three kinds of tax__
[left 34]
image bills 1:1 w=420
[right]
statement Grizzly Retail Inc. ;; Current liabilities, Year 1 | Amount
- @i1 Payroll taxes payable | __@i1b $33,300__
- @i2 Sales taxes payable | __@i2b 10,000__
- @i3 Property taxes payable | __@i3b 15,000__
- @i4 (double) Total | ((@i4b $58,300))
--- @wm
# Which of them __@wm0 is an expense__?
table | Whose money? | Expense?
- @l1 Withheld from workers | @l1b The workers' | @l1c __@l1d=yellow No__, it is in wages
- @l2 Payroll tax, matched FICA | @l2b The company's | @l2c __@l2d* Yes__
- @l3 Sales tax | @l3b The customers' | @l3c __@l3d=yellow No__, and not revenue
- @l4 Property tax | @l4b The company's | @l4c __@l4d* Yes__
```

So on December 31, Grizzly owes [w0] three kinds of tax. [i1] There's [i1b] $33,300 for payroll, [i2] [i2b] $10,000 of sales tax, [i3] and [i3b] $15,000 of property tax. [i4] That's [i4b] $58,300, all of it in current liabilities. [wm] But which of them [wm0] is an expense? [l1] What Grizzly withheld [l1b] is the workers' money. [l1c] So [l1d] no, it's already in wages expense. [l2] Its own payroll tax, [l2b] [l2c] [l2d] yes. [l3] The sales tax [l3b] is the customers' money. [l3c] So [l3d] no, and it isn't revenue, either. [l4] And the property tax [l4b] is the company's own, [l4c] so [l4d] yes.

## On one screen (recap)

```screen
# Payroll, sales tax, and property tax
recap
- @q1 :users: Withheld from pay | @q1b A liability, but __@q1c=yellow* no extra expense__
- @q2 :building-2: The company's payroll tax | @q2b Matched FICA, FUTA, and SUTA: __@q2c* an expense__
- @q3 :calendar: Later in the year | @q3b FUTA and SUTA stop at __@q3c* the wage base__
- @q4 :shopping-bag: Sales tax | @q4b __@q4c* Divide the receipts__ by one plus the rate
- @q5 :landmark: Property tax | @q5b Month by month, over __@q5c* the county's year__
```

Here it all is on one screen. [q1] What's withheld from pay [q1b] is a liability, but [q1c] no extra expense. [q2] The company's own payroll tax, [q2b] which is matched FICA, FUTA, and {SUTA|soota}, [q2c] is an expense. [q3] Later in the year, [q3b] FUTA and {SUTA|soota} stop at [q3c] the wage base. [q4] For sales tax, [q4b] [q4c] divide the receipts by one plus the rate. [q5] And property tax goes [q5b] month by month, over [q5c] the county's year.

## Where to go next (outro)

[links] So before you record a tax, ask whose money it is, and you'll know if it's an expense. [next] In the next video, we'll sort a company's debts into current and long-term, when one is refinanced, one has a broken promise, and one can be called at any time. [date] Get a glass of water first.
