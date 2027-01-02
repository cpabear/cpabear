---
number: 1.6
title: From net income // to EBITDA to free cash flow
subtitle: One year, three numbers, and a very small one at the end
bear: coins
voice: Wren
spoken: shine
links: Non-Financial and Non-GAAP Measures of Performance: the chapter, its practice questions, and a simulation
---

## Which one did it make? (hook)

```screen
# Two numbers that __@ti1* you will hear all the time__
buckets h=230
- @eb ![stripped-layers] EBITDA
  - @eb1 Profit, before __@eb2 four costs__ come out
  - @eb3 Banks use it to set __@eb4 a limit on loans__
- @fc ![cash-chest] Free cash flow
  - @fc1 The cash __@fc2 that is left__ after the bills // and the new equipment
  - @ng GAAP does __@ng2=yellow* not define__ either one
--- @sb
# How much did __@sb0 Sun Bear Co.__ make last year?
[left 62]
columns h=440 $
- @a Adjusted EBITDA | ((@a2=black 500000))
- @n gray Net income | ((@n2=black 100000))
- @f green Free cash flow | ((@f2 30000))
[right]
image battery-bike 1:1 w=380
text @nl All three come // from __@nl2* the same books__
```

[ti1] EBITDA and free cash flow are two numbers that you'll hear about all the time in business. [eb] EBITDA is profit, [eb1] before [eb2] four kinds of cost come out of it. [eb3] Banks use it to decide [eb4] how much a company can borrow. [fc] Free cash flow [fc1] is the cash [fc2] that's left after a company pays its bills and buys its equipment. [ng] GAAP [ng2] doesn't define either one, so you have to know what goes into them. [sb] Take [sb0] Sun Bear Co., which rents out electric bikes in a big city. How much did it make last year? That depends on who you ask. [a] The president says [a2] half a million dollars, adjusted. [n] The income statement says [n2] $100,000. [f] And the cash that was left over was [f2] $30,000. Nobody's lying. [nl] All three numbers come from [nl2] the same books. [title] In this video, we'll climb [up] from net income up to EBITDA. We'll see [why] what it's good for, and [adjusted aftertax] what management does to it. Then we'll [loan] check a bank loan, [down] climb back down to the cash, and [use] see if Sun Bear can pay a dividend.

## Climb up to EBITDA (up)

```screen
# EBITDA is __@ti1* earnings before__ four costs
svg h=470
<picture name="banker" x="150" y="250" width="230" height="230" />
<picture name="government" x="550" y="250" width="250" height="230" />
<picture name="tagged-bikes" x="950" y="250" width="260" height="230" />
<picture name="smartphone" x="1350" y="250" width="230" height="230" />
<text data-at="i" x="150" y="330" text-anchor="middle" font-weight="500" hl="i2">Interest</text><text data-at="i1" x="150" y="384" text-anchor="middle" class="ax">On its loans</text>
<text data-at="t" x="550" y="330" text-anchor="middle" font-weight="500" hl="t2">Taxes</text><text data-at="t1" x="550" y="384" text-anchor="middle" class="ax">On its income</text>
<text data-at="d" x="950" y="330" text-anchor="middle" font-weight="500" hl="d2">Depreciation</text><text data-at="d1" x="950" y="384" text-anchor="middle" class="ax">The bikes wear out</text>
<text data-at="m" x="1350" y="330" text-anchor="middle" font-weight="500" hl="m2">Amortization</text><text data-at="m1" x="1350" y="384" text-anchor="middle" class="ax">The app gets old</text>
--- @br
# Start with net income, and __@ti2 add them back__
bridge h=470 $
- @b1 (start) Net income | ((@b1b=black 100000))
- @b2 Interest | ((@b2b=black +40000))
- @b3 Taxes | ((@b3b=black +30000))
- @b4 Depreciation | ((@b4b=black +200000))
- @b5 Amortization | ((@b5b=black +30000))
- @b6 (total) EBITDA | ((@b6b 400000))
--- @st
# Or start with __@ti3 operating income__
[left 56]
statement Sun Bear Co. ;; Bottom of the income statement | Last year
- @s1 (total) Operating income | ((@s1b=black $170,000))
- @s2 Interest expense | (40,000)
- @s3 Income tax expense | (30,000)
- @s4 (double) Net income | $100,000
[right]
text @e0 Interest and taxes __@e0b are not in it yet__
eq @e1 $170,000 | @e2 + $230,000
eq @e3 = ((@e3b $400,000))
small @e2 $200,000 of depreciation, // and $30,000 of amortization
```

EBITDA stands for [ti1] earnings before [i] [i2] interest, [t] [t2] taxes, [d] [d2] depreciation, [m] and amortization. [i1] Interest is what Sun Bear pays on its loans. [t1] Taxes go to the government. [d1] Depreciation is there because the bikes wear out. And [m2] amortization is the same idea, for things that you can't touch, [m1] like the app that unlocks a bike. [br] [b1] So start with earnings. That's [b1b] $100,000 of net income. All four of those costs were taken out on the way down to it, so you [ti2] add them back. [b2] There's [b2b] $40,000 of interest. [b3] There's [b3b] $30,000 of taxes. [b4] There's [b4b] $200,000 of depreciation. [b5] And there's [b5b] $30,000 of amortization. [b6] That makes [b6b] $400,000. [st] The exam may not give you net income. You might get [ti3] operating income. [s1] For Sun Bear, that's [s1b] $170,000. [s2] The interest [s3] and the taxes come out below that line, [s4] on the way down to net income. [e0] So they're [e0b] not in operating income yet, and there's no need to add them back. [e1] Just take the $170,000, [e2] add the $230,000 of depreciation and amortization, [e3] and you get [e3b] $400,000 again.

## What it is good for (why)

```screen
# It lets you __@ti1* compare two companies__
[left 34]
image bike-shop 1:1 w=440
[right]
table | Sun Bear Co. | __@rv2 No loans__
- @w1 Interest expense | @w1 $40,000 | @w1b __@w1c None__
- @w2 Income before taxes | @w2 130,000 | @w2b ((@w2c=black 170,000))
- @w3 (total) EBITDA | @w3b ((@w3c $400,000)) | @w3b ((@w3c+0.6 $400,000))
--- @ou
# What EBITDA __@ti2 leaves out__
cards h=230
- @x1 ![loan] Interest ;; __@x1b How a company // pays for its assets__
- @x2 ![government] Taxes ;; __@x2b Where a company // is taxed__
- @x3 ![cash-out-vs-used-up] Depreciation ;; __@x3b How fast it writes // its assets off__
--- @no
# Two things that __@ti3 EBITDA is not__
[left 38]
image stripped-layers 1:1 w=420
[right]
list
- (x@y1) @y1 It is __@y1b=yellow* not GAAP__ ;; A company can work it out its own way
- (x@y2) @y2 It is __@y2b=yellow* not cash__ ;; Some of it may not be in the bank yet
```

So why would anybody want this number? Because it lets you [ti1] compare two companies. Say that another company rents the same bikes, and does just as well, but it has [rv2] no loans. [w1] Sun Bear pays $40,000 of interest. [w1b] The other one pays [w1c] none. [w2] So Sun Bear's income before taxes is $130,000, [w2b] and the other one's is [w2c] $170,000. It looks better, but it rents out bikes no better than Sun Bear does. [w3] And EBITDA [w3b] says so. It's [w3c] $400,000 for both. [ou] So EBITDA [ti2] leaves out [x1] [x1b] how a company pays for its assets, [x2] [x2b] where it's taxed, [x3] and [x3b] how fast it writes its assets off. What's left is a rough picture of the business itself. [no] Just remember two things that [ti3] it's not. [y1] It's [y1b] not GAAP, so a company can work it out in its own way. [y2] And it's [y2b] not cash. Some of it may not be in the bank yet.

## What management adds (adjusted)

```screen
# The next steps __@ti1 are management's choice__
bridge h=470 $
- @c1 (start) EBITDA | ((@c1b=black 400000))
- @c2 Closing a shop | ((@c2b=black +50000))
- @c3 Paid in stock | ((@c3b=black +50000))
- @c4 (total) __@c5* Adjusted EBITDA__ | ((@c4b 500000))
--- @as
# For each one, ask: __@ti2 is it really unusual__?
buckets h=230
- @q1 ![failed-store] Closing a shop
  - @q1b Maybe, if it happened once
  - @q1c __@q1d=yellow* Not__ if it happens every year
- @q2 ![paid-in-shares] Paying in stock
  - @q2b __@q2c=yellow* No__, it happens every year
  - @q2d And it is __@q2e a real cost__ of paying people
text @rl __@rl2 Read the list__ first. Comparing two companies? __@cm2* Adjust both the same way__
```

The president's number is higher than that, so let's keep climbing. [c1] We're at [c1b] $400,000. [c2] Sun Bear adds back [c2b] $50,000 that it spent to close a shop. [c3] It also adds back [c3b] $50,000 of pay that it gave its employees in stock. [c4] Now it's at [c4b] half a million, and the name changes, to [c5] adjusted EBITDA. The letters in the name gave us the first number. But these two steps were [ti1] management's choice. [as] So look at each one, and ask if it's [ti2] really unusual. [q1] Closing a shop [q1b] might be. [q1c] If Sun Bear closes one every year, [q1d] it isn't. [q2] And paying people in stock [q2b] [q2c] isn't unusual at all. It happens every year. [q2d] It's [q2e] a real cost, too. Those people would want cash if they didn't get the stock. The adjusted number may be useful. But [rl] [rl2] read the list before you use it. And if you compare two companies, [cm2] adjust both of them the same way.

## When you adjust net income (aftertax)

```screen
# Adjusting net income? __@ti1* Count the tax, too__
[left 38]
image one-off-storm 1:1 w=520
[right]
table Closing the shop | Amount
- @t1 What it cost | __@t1b $50,000__
- @t2 The tax that it saved | @t2b __@t2c (10,000)__
- @t3 (total) What it took out of net income | @t3 ((@t3b $40,000))
--- @an
# So you add back __@ti2 only $40,000__
bridge h=440 $
- @u1 (start) Net income | ((@u1b=black 100000))
- @u2 Closing the shop, // after tax | ((@u2b=black +40000))
- @u3 (total) Adjusted // net income | ((@u3b 140000))
text @u4 A one-time gain comes out the same way: __@u4b the gain, less its tax__
```

Some companies adjust net income instead. Then you have to [ti1] count the tax, too. EBITDA is before tax, so Sun Bear could add back the whole cost of closing the shop, [t1] [t1b] $50,000. But net income is after tax. [t2] That cost also made the tax bill smaller. [t2b] Say it saved [t2c] $10,000. [t3] So it only took [t3b] $40,000 out of net income, [an] and [ti2] that's all you add back. [u1] Start with [u1b] $100,000, [u2] add [u2b] $40,000, [u3] and adjusted net income is [u3b] $140,000. [u4] If there was a one-time gain, you'd take it out the same way: [u4b] the gain, less its tax.

## Which one is in the loan? (loan)

```screen
# A bank may set __@ti1 a limit on debt__
[left 38]
image covenant-tripwire 1:1 w=440
[right]
big @k1 This promise is __@k1b* a covenant__
list plain
- @k2 Sun Bear Co. owes __@k2b $1,200,000__
- @k3 Its debt may not be more than // __@k3b 2.75 times__ its EBITDA
--- @dv
# The same debt, __@ti2 two answers__
table $1,200,000 of debt | Divided by | Times
- @l1 EBITDA | @l1 __@l1b $400,000__ | @l1c ((@l1d 3.0))
- @l2 Adjusted EBITDA | @l2 __@l2b 500,000__ | @l2c ((@l2d=black 2.4))
--- @nd
# Some loans count __@ti3* net debt__
[left 38]
image net-debt-balance 1:1 w=440
[right]
eq @n1 $1,200,000 | @n2 - $200,000 | @n3 = ((@n3b=black $1,000,000))
eq @n4 $1,000,000 ÷ $400,000 | @n5 = ((@n5b 2.5))
list plain
- @n6 Count __@n6b all the borrowings__, // the part due this year, too
- @n7 Cash that is set aside __@n7b=yellow does not count__
--- @lm
# Is it over the limit of __@lm0 2.75__?
stack max=3.2 Debt ÷ EBITDA
- @g1 green 3 3.0 times
- (mark) 2.75 2.75
stack max=3.2 Debt ÷ adjusted EBITDA
- @g2 gray 2.4 2.4 times
- (mark) 2.75 2.75
stack max=3.2 Net debt ÷ EBITDA
- @g3 gray 2.5 2.5 times
- (mark) 2.75 2.75
--- @dc
# Only __@dc0* the loan agreement__ can tell you
[left 56]
doc Loan agreement ;; Sun Bear Co.
- @p1 Limit | 2.75 times
- @p2 (hl@p2b) Debt | All borrowings
- @p3 (hl@p3b) EBITDA | No other adjustments
[right]
eq @p4 $1,200,000 ÷ $400,000
eq @p4 = ((@p4b 3.0 times))
text @p5 It is __@p5b=yellow over the limit__
text @p6 Use __@p6b* the definition // that you are given__
--- @cv
# Can it pay __@cv0 the interest__?
[left 38]
image banker 1:1 w=420
[right]
big @v1 __@v1b* Interest coverage__
eq @v2 $400,000 | @v3 ÷ $40,000 | @v4 = ((@v4b 10 times))
text @v5 EBITDA, divided by the interest
```

Here's one place where the choice really matters. A bank often sets [ti1] a limit on a company's debt, compared with its EBITDA. [k1] That kind of promise is called [k1b] a covenant. [k2] Sun Bear owes [k2b] $1,200,000. [k3] And it promised the bank that its debt would never be more than [k3b] 2.75 times its EBITDA. [dv] So let's divide. [l1] Use EBITDA, [l1b] $400,000, [l1c] and the debt is [l1d] 3 times as big. [l2] Use adjusted EBITDA, [l2b] $500,000, [l2c] and it's only [l2d] 2.4. That's [ti2] two answers for the same debt. [nd] And there's a third, because some loans count [ti3] net debt. That's the debt, less the cash that could pay some of it off today. [n1] Sun Bear owes $1,200,000, [n2] and it has $200,000 in the bank. [n3] So its net debt is [n3b] $1,000,000. [n4] Divide that by EBITDA, [n5] and it's [n5b] 2.5. [n6] Count [n6b] all of the borrowings, even the part that's due this year. [n7] But if some of the cash is set aside for something else, it usually [n7b] doesn't count. [lm] So is Sun Bear over its limit of [lm0] 2.75? [g1] At 3 times, yes. [g2] At 2.4, no. [g3] And at 2.5, no again. So two of the three say that there's no problem. [dc] You can't tell until you read [dc0] the loan agreement. [p1] [p2] This one counts [p2b] all the borrowings, and it doesn't take off any cash. [p3] And for EBITDA, it allows [p3b] no other adjustments. [p4] So it's [p4b] 3 times, [p5] and Sun Bear is [p5b] over the limit, no matter what the president's number says. [p6] So on the exam, use [p6b] the definition that you're given. [cv] Banks also ask if a company can pay [cv0] its interest. [v1] That's called [v1b] interest coverage. [v2] [v5] Take EBITDA, $400,000, [v3] and divide it by the interest, $40,000. [v4] Sun Bear could pay it [v4b] 10 times over.

## Climb down to the cash (down)

```screen
# Now take out __@ti1 everything that used cash__
bridge h=470 $
- @d1 (start) Adjusted // EBITDA | ((@d1b=black 500000))
- @d2 Closing // the shop | ((@d2b=black -50000))
- @d3 Interest // and taxes | ((@d3b=black -70000))
- @d4 Not collected | -80000
- @d5 (total) Cash from // operations | 300000
- @d6 New bikes | -270000
- @d7 (total) green Free // cash flow | 30000
--- @iv
# Some customers __@ti2 have not paid yet__
[left 38]
image invoice 1:1 w=480
[right]
big @i1 Sun Bear Co. bills other companies
list plain
- @i2 They still owe it __@i2b $80,000 more__ // than a year ago
- @i3 That is in revenue, __@i3b so it is in EBITDA__
- @i4 But it is __@i4b=yellow* not in the bank__
--- @dd
# What is left is __@ti3* cash from operations__
bridge h=440 $
- @d1 (start) Adjusted // EBITDA | 500000
- @d2 Closing // the shop | -50000
- @d3 Interest // and taxes | -70000
- @d4 Not collected | ((@d4b=black -80000))
- @d5 (total) Cash from // operations | ((@d5b 300000))
- @d6 New bikes | -270000
- @d7 (total) green Free // cash flow | 30000
text @d9 This one __@d9b is a GAAP number__
--- @ck
# Check it __@ti4 from net income__
table Sun Bear Co. | Last year
- @h1 Net income | __@h1b $100,000__
- @h2 Depreciation and amortization | __@h2b 230,000__
- @h3 Paid in stock | __@h3b 50,000__
- @h4 More owed by customers | __@h4b (80,000)__
- @h5 (total) Cash from operations | @h5 ((@h5b $300,000))
--- @nb
# The new bikes are __@ti5=yellow in neither number__
[left 38]
image bike-packer 1:1 w=420
[right]
big @o1 It spent __@o1b $270,000__ on new bikes
list plain
- @o2 This is a __@o2b* capital expenditure__: // money spent on long-term assets
- @o3 It is not in EBITDA
- @o4 It is not in cash from operations
--- @dz
# The end of the climb: __@ti6* free cash flow__
bridge h=440 $
- @d1 (start) Adjusted // EBITDA | 500000
- @d2 Closing // the shop | -50000
- @d3 Interest // and taxes | -70000
- @d4 Not collected | -80000
- @d5 (total) Cash from // operations | ((@d5c=black 300000))
- @d6 New bikes | ((@d6b=black -270000))
- @d7 (total) green Free // cash flow | ((@d7b 30000))
text @d8 Cash from operations, __@d8b* minus capital expenditures__
```

Now let's climb back down, and find the cash. [d1] Start from the president's [d1b] $500,000, and take out [ti1] everything that used cash. [d2] The money to close the shop was real, and it's gone. That's [d2b] $50,000. [d3] The bank and the government want theirs in cash, too. That's [d3b] $70,000. The pay in stock didn't use any cash, so it can stay. [iv] The next step isn't on the income statement at all. [i1] Sun Bear rents bikes to other companies, and sends them a bill. [i2] At the end of the year, those companies owed it [i2b] $80,000 more than they did a year before. They [ti2] haven't paid that part yet. [i3] It's in revenue, [i3b] so it's in EBITDA. [i4] But it's [i4b] not in the bank. [dd] [d4] So take off [d4b] $80,000, [d5] and that leaves [d5b] $300,000. This is [ti3] cash from operations. [d9] And it [d9b] is a GAAP number. You'll find it on the statement of cash flows. [ck] In FAR, you got there [ti4] from net income, so let's check it. [h1] Start with [h1b] $100,000. [h2] Add back [h2b] $230,000 of depreciation and amortization, [h3] and [h3b] $50,000 of pay in stock, because none of that used cash. [h4] Take off the [h4b] $80,000 that customers still owe. [h5] And it's [h5b] $300,000 both ways. [nb] There's one more step. [o1] Sun Bear spent [o1b] $270,000 on new bikes. [o2] That's called [o2b] a capital expenditure. It buys something that will last for years. [o3] So it isn't in EBITDA, [o4] and it isn't in cash from operations, either. It's [ti5] in neither number. [dz] So take [d5c] the $300,000, [d6] subtract [d6b] $270,000, [d7] and you have [d7b] $30,000. That's [ti6] free cash flow: [d8] cash from operations, [d8b] minus capital expenditures.

## Can it pay a dividend? (use)

```screen
# The owners want __@ti1 a $100,000 dividend__
[left 40]
image shareholders 4:3 w=540
[right]
list
- (v@w1) @w1 EBITDA says yes ;; @w1b $400,000
- (x@w2) @w2 __@w2c* Free cash flow says no__ ;; @w2b $30,000
--- @gp
# This year did not __@ti2 bring in enough__
stack max=100000 A dividend of $100,000
- @r1 green 30000 __@r1b $30,000__ ;; This year's free cash flow
- @r2 (hatch) 70000 __@r2b=yellow $70,000__ ;; From the bank account, or from a new loan
--- @wr
# Bikes __@ti3=yellow do not last forever__
[left 38]
image bike-line 1:1 w=460
[right]
list plain
- @y1 EBITDA __@y1b adds back depreciation__
- @y2 But old bikes __@y2b have to be replaced__
- @y3 The more equipment a company needs, // __@y3b* the less EBITDA tells you__
--- @tr
# Do not subtract __@ti4=yellow* dividends or loan payments__
cards h=230
- @z1 ![cash-chest] Free cash flow ;; What is there to pay them __@z1b with__
- @z2 ![shareholders] Dividends ;; Paid __@z2b out of it__
- @z3 ![loan] Loan payments ;; Paid __@z3b out of it__, too
--- @af
# What if it __@ti5 pays the dividend anyway__?
table | Before | After
- @m1 Debt | @m1 $1,200,000 | @m1 $1,200,000
- @m2 Cash | @m2 (200,000) | @m2b ((@m2c=black (100,000)))
- @m3 (total) Net debt | @m3 $1,000,000 | @m3b ((@m3c=black $1,100,000))
- @m4 Divided by EBITDA | @m4 2.5 times | @m4b ((@m4c 2.75 times))
```

Now Sun Bear's owners would like [ti1] a $100,000 dividend. Can it afford one? [w1] Look at EBITDA, [w1b] and it's easy. [w2] Look at [w2c] free cash flow, [w2b] and it isn't. [gp] This year [ti2] didn't bring in enough. [r1] It left [r1b] $30,000 to spend. [r2] The other [r2b] $70,000 would have to come out of the bank account, or from a new loan. [wr] So why do the two disagree? Think about the bikes. [y1] EBITDA [y1b] adds back depreciation, as if the bikes would last forever, and [ti3] they don't. People leave them out in the rain. [y2] If Sun Bear doesn't [y2b] replace them, in a few years it'll have nothing to rent. [y3] So the more equipment a company needs, [y3b] the less EBITDA tells you. [tr] Watch out for one trap. A question may give you [ti4] dividends and loan payments. Don't subtract them to get free cash flow. [z1] Free cash flow is what a company has to pay those people [z1b] with. [z2] The dividends [z2b] come out of it, [z3] and so do [z3b] the loan payments. [af] And what if Sun Bear [ti5] pays the dividend anyway? [m1] The debt stays the same. [m2] But the cash [m2b] goes from $200,000 down to [m2c] $100,000. [m3] So net debt [m3b] goes up, to [m3c] $1,100,000. [m4] And instead of 2.5 times EBITDA, [m4b] it's [m4c] 2.75. It didn't borrow anything, and it still looks deeper in debt.

## Up, and back down (recap)

```screen
# What each number leaves out
recap
- @r1 :trending-up: EBITDA | @r1b The __@r1c* four costs in its name__
- @r2 :user-pen: Adjusted EBITDA | @r2b And __@r2c* whatever management picks__
- @r3 :receipt: Adjusted net income | @r3b One-time items, __@r3c* after tax__
- @r4 :file-text: For a loan | @r4b Use __@r4c* the agreement's definition__
- @r5 :landmark: Cash from operations | @r5b What was __@r5c* not collected or paid__
- @r6 :bike: Free cash flow | @r6b __@r6c* New equipment__, too
```

Here's the trip on one screen. [r1] EBITDA is net income, before [r1b] the [r1c] four costs in its name. [r2] Adjusted EBITDA [r2b] also leaves out [r2c] whatever management picks. [r3] Adjusted net income [r3b] takes out one-time items, [r3c] after tax. [r4] For a loan, [r4b] use [r4c] the definition in the agreement. [r5] Cash from operations [r5b] only counts what was [r5c] really collected and paid. [r6] And free cash flow [r6b] takes off [r6c] the new equipment, too.

## Where to go next (outro)

[links] So when somebody tells you a big number, ask what's been left out of it, and then go and find the cash. [next] In the next video, we'll look at the rules for showing these numbers to the public. The SEC once went after a company over a headline. The number in it wasn't wrong, but something was missing beside it. [date] Lock up your bike.
