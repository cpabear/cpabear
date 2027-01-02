---
number: 2.19
title: From a trial balance // to an income statement
subtitle: A list of accounts, put in order, down to net income
bear: chart
voice: Boyd
spoken: shine
links: Income Statement: the chapter, practice questions, and a simulation
---

## Where did the money go? (hook)

```screen
# An income statement shows __@ti1* how sales become profit__
[left 50]
columns h=420 max=1700000 $
- @h1 Sales | ((@h1b=black 1600000))
- @h2 green Net income | ((@h2b 195000))
[right]
big @h3 Grizzly Goods Co., __@h3b Year 2__
list plain
- @h4 The trial balance has __@h4b every cost in between__
- @h5 But they are __@h5b=yellow in no useful order__
--- @st
# The statement has __@st0 five stops__
table What comes off, or goes on | The total you reach
- @s1 __@s1b What the goods cost__ | @s1c Gross profit
- @s2 __@s2b The cost of running the business__ | @s2c Operating income
- @s3 __@s3b Interest and investments__ | @s3c Income before tax
- @s4 __@s4b Tax__ | @s4c Income from continuing operations
- @s5 __@s5b A business it gave up__ | @s5c __@s5c+0.2* Net income__
```

An income statement shows [ti1] how a company's sales become its profit. [h3] Take Grizzly Goods Co. in [h3b] Year 2. [h1] It sold [h1b] $1,600,000 of camping gear. [h2] But its net income was only [h2b] $195,000. [h4] Its trial balance, the list of all its accounts, has [h4b] every cost in between. [h5] But they're [h5b] in no useful order. [st] The income statement puts them in order, with [st0] five stops on the way down. [s1] Take [s1b] what the goods cost off net sales, [s1c] and that's gross profit. [s2] Take off [s2b] the cost of running the business, [s2c] and that's operating income. [s3] Then [s3b] interest and investments [s3c] get you to income before tax. [s4] Take off [s4b] the tax, [s4c] and you have income from continuing operations. [s5] Last, there's [s5b] a business it gave up, [s5c] and you reach net income. [title] In this video, we'll build that statement from the list. First we'll see [leave] which accounts don't belong on it. Then we'll work out [sales] net sales, [cogs] what the goods cost, [oper] operating income, [other] interest and tax, and [disc] a business that was sold. At the end, we'll see [errs] which mistakes the bottom line can hide.

## Is it on this statement at all? (leave)

```screen
# The accounts with __@ti1 a debit balance__
[left 50]
table Debits | Amount
- @d1 Sales returns | $45,000
- @d1+0.5 Sales discounts | 15,000
- @d2 Inventory, January 1 | 180,000
- @d2+0.5 Purchases | 920,000
- @d2+1 Freight-in | 35,000
- @d3 Selling expenses | 185,000
[right]
table Debits, continued | Amount
- @d3+0.5 Freight-out | $25,000
- @d3+1 Office expenses | 140,000
- @d4 Flood loss | 40,000
- @d4+0.5 Interest expense | 50,000
- @d5 Loss from canoe rentals | 60,000
- @d6 __@d6b=yellow Dividends declared__ | 50,000
--- @cr
# And the ones with __@cr0 a credit balance__
[left 50]
table Credits | Amount
- @c1 Sales | $1,600,000
- @c2 Purchase returns | 25,000
- @c2+0.5 Purchase discounts | 10,000
- @c3 Gain on sale of truck | 30,000
[right]
table Credits, continued | Amount
- @c3b Interest and dividend income | $30,000
- @c4 Gain on sale of canoe rentals | 40,000
- @c5 __@c5b=yellow Customer deposits__ | 32,000
- @c6 __@c6b=yellow Unrealized gain on bonds__ | 24,000
--- @no
# Three of these __@no0=yellow do not belong here__
buckets h=220
- @n1 ![shareholders] Dividends: $50,000
  - @n1a Paid to owners, __@n1a+0.6 not a cost__
  - @n1b They lower __@n1b+0.3* retained earnings__
- @n2 ![customer-cards] Customer deposits: $32,000
  - @n2a For orders __@n2a+0.4 not shipped yet__
  - @n2b They are __@n2b+0.3* a liability__
--- @nb
# The third is a gain on bonds __@nb0=yellow it still has__
[left 38]
image bond 1:1 w=460
[right]
big @n3 The bonds are up __@n3a $24,000__
list plain
- @n4 They are available for sale, // and __@n4b not sold__
- @n5 So the gain is in __@n5b* other comprehensive income (OCI)__
- @n6 Once they are sold, // it goes on __@n6b the income statement__
```

Here are the accounts we need. These ones have [ti1] a debit balance. [d1] There's what customers sent back, and their discounts. [d2] There's the cost of the goods, [d3] and the cost of running the business. [d4] There's a flood, and interest, [d5] and a canoe rental business that Grizzly gave up. [d6] The last one is [d6b] dividends. [cr] These have [cr0] a credit balance. [c1] Sales come first, [c2] then goods sent back to suppliers, [c3] and a truck that it sold. [c3b] There's some interest it earned, [c4] and the sale of the canoe rentals. [c5] Then there are [c5b] customer deposits, [c6] and [c6b] a gain on some bonds. Everything else on the list, like cash, is for the balance sheet. [no] Now, before you add anything, ask if each account belongs on this statement at all. Three of them [no0] don't. [n1] One is dividends. [n1a] That's money paid to the owners. It isn't a cost of doing business, [n1b] so it comes out of retained earnings. [n2] Another is customer deposits. [n2a] They're for orders that haven't shipped, so Grizzly hasn't earned them yet. [n2b] For now, they're a liability. [nb] And the third is a gain on bonds that [nb0] Grizzly still has. [n3] Their value went up by [n3a] $24,000. [n4] They're available for sale, but they're [n4b] not sold. [n5] So the gain goes to [n5b] other comprehensive income, or OCI. [n6] It gets to [n6b] the income statement later, when they're sold.

## Net sales come first (sales)

```screen
# Start with what it gets to keep, __@ti1* net sales__
bridge h=440 min=1400000 $
- @b1 (start) Sales | 1600000
- @b2 Returns and // allowances | -45000
- @b3 Discounts | -15000
- @b4 (total) Net sales | ((@b4b 1540000))
--- @nt
# They come off sales, and are __@nt0=yellow not expenses__
cards h=230
- @e1 ![january-returns] __@e1+0.2 Returns and allowances__ ;; Goods __@e1b sent back__, // or sold for a little less
- @e2 ![early-discount-saved] __@e2+0.2 Sales discounts__ ;; For customers // who __@e2b pay early__
```

So let's build. The first line is [ti1] net sales, what Grizzly gets to keep. [b1] It starts with sales of $1,600,000. [b2] Take off $45,000 for returns and allowances, [b3] and $15,000 for discounts. [b4] That leaves [b4b] $1,540,000. [nt] Both of these lower sales. They're [nt0] not expenses. [e1] Returns are goods that customers [e1b] sent back, and an allowance is a lower price for goods they kept. [e2] Discounts go to customers who [e2b] pay early.

## What the goods cost (cogs)

```screen
# First, what did this year's goods __@ti1 really cost__?
[left 34]
image goods-received 1:1 w=430
[right]
table Net purchases | Amount
- @p1 Purchases | $920,000
- @p2 Freight-in, __@p2b* to bring them in__ | 35,000
- @p3 Returned to suppliers | (25,000)
- @p4 Discounts from suppliers | (10,000)
- @p5 (total) Net purchases | ((@p5b $920,000))
--- @cnt
# The inventory on the list is __@cn0=yellow a year old__
[left 38]
image watched-count 1:1 w=480
[right]
list plain
- @q1 The list still says __@q1b $180,000__
- @q2 That was __@q2b January 1__
- @q3 At December 31, somebody __@q3b counts the shelves__
- @q4 The count comes to __@q4b* $220,000__
--- @cg
# What is not on the shelves __@cg0* was sold__
stack max=1100000 What it had: $1,100,000
- @g1 gray 180000 $180,000 ;; January 1
- @g2 dark 920000 $920,000 ;; Net purchases
stack max=1100000 Where it is now
- @g3 gray 220000 $220,000 ;; Still there
- @g4 green 880000 __@g4b $880,000__ ;; __@g4c Cost of goods sold__
--- @gp
# The first stop is __@gp0 gross profit__
[left 38]
image camp-gear 1:1 w=480
[right]
eq @r1 $1,540,000 | @r2 - $880,000 | @r3 = ((@r3+0.3 $660,000))
list plain
- @r4 Mix up the two inventories, // and the cost is __@r4b=yellow $960,000__
- @r5 That is __@r5b=yellow $80,000 too high__
```

Next, what did those goods cost? [p1] Grizzly bought $920,000 of gear this year. [p2] Add $35,000 of freight-in, because the cost includes shipping [p2b] to bring them in. [p3] Take off $25,000 that it returned, [p4] and $10,000 of discounts. [p5] So this year's goods [ti1] really cost [p5b] $920,000, the same number by chance. [cnt] Now be careful with inventory. [q1] The list still says [q1b] $180,000, [cn0] but that's a year old. [q2] It's from [q2b] January 1. [q3] At the end of the year, somebody [q3b] counts the shelves, [q4] and the count comes to [q4b] $220,000. [cg] So put it together. [g1] Grizzly started with $180,000, [g2] and added $920,000. That's $1,100,000 of goods. [g3] And $220,000 is still there. [g4] So the rest, [g4b] $880,000, [cg0] was sold. That's [g4c] the cost of goods sold. [gp] Now we reach [gp0] gross profit. [r1] Net sales of $1,540,000, [r2] less $880,000, [r3] is $660,000. [r4] What if you mixed up the two inventories? The cost would be [r4b] $960,000, [r5] which is [r5b] $80,000 too high.

## Running the business (oper)

```screen
# Shipping goes __@ti1 in two places__
[left 50]
big @f1 Freight-in
image delivery-truck 1:1 w=300
text @f2 Brings goods in: __@f2b cost of goods sold__
[right]
big @f3 Freight-out
image shipping-log 1:1 w=300
text @f4 Takes orders out: __@f4b* a selling expense__
--- @sg
# Gross profit pays for __@sg0 selling, and for the office__
[left 38]
image gear-shop 1:1 w=480
[right]
eq @sg1 $185,000 | @sg2 + $25,000 | @sg3 = ((@sg3+0.3 $210,000))
small @sg1 The shop and its ads, plus freight-out
text @sg4 The office costs __@sg4b $140,000__
text @sg5 Both come off __@sg5b* gross profit__
--- @tr
# An old truck sells for more __@tr0 than its value on the books__
[left 38]
image truck-sale 1:1 w=500
[right]
eq @t1 $80,000 | @t2 - $50,000 | @t3 = ((@t3+0.3 $30,000))
list plain
- @t4 The statement shows __@t4b only the gain__
- @t5 The truck helped to run the business, // so the gain is __@t5b* operating__
- @t6 A loss on property or equipment // would be __@t6b operating, too__
--- @fl
# A flood is rare, and __@fl0 still operating__
[left 38]
image flooded-school 1:1 w=480
[right]
list plain
- @w1 It did __@w1b $40,000__ of damage
- @w2 It is shown __@w2b* before tax__
- @w3 "Extraordinary" items __@w3b=yellow no longer exist__
--- @oi
# The second stop is __@oi0 operating income__
statement Grizzly Goods Co. ;; Income Statement (Partial), Year 2 | Amount
- @o1 Gross profit | $660,000
- @o2 Selling expenses, __@o2b with freight-out__ | (210,000)
- @o3 Office expenses | (140,000)
- @o4 __@o4b Flood loss__ | (40,000)
- @o5 __@o5b Gain on sale of truck__ | 30,000
- @o6 (double) __@o6b=arrow Operating income__ | ((@o6c $300,000))
```

Now the cost of running the business. Start with shipping, because it goes [ti1] in two places. [f1] Freight-in [f2] brings goods in, so it's in [f2b] cost of goods sold. [f3] Freight-out [f4] takes orders to customers, and that's [f4b] a selling expense. [sg] So add that in. [sg1] Selling expenses are $185,000, for the shop and its ads, [sg2] plus $25,000 of freight-out. [sg3] That's $210,000. [sg4] The office costs another [sg4b] $140,000. [sg5] Both come off [sg5b] gross profit, [sg0] because that's what pays for them. [tr] Then there's the truck. [t1] Grizzly sold it for $80,000. [t2] On the books, it was worth $50,000. [t3] So the gain is $30,000. [tr0] [t4] The statement shows [t4b] only the gain, not the $80,000. [t5] And because the truck helped to run the business, the gain is [t5b] operating. [t6] If it had sold for less, the loss would be [t6b] operating, too. [fl] Then, the flood. [w1] It did [w1b] $40,000 of damage. [fl0] It's rare, but it's still part of operating income, [w2] and you show it [w2b] before tax, like any other loss. [w3] There used to be a special place for extraordinary items. It [w3b] no longer exists. [oi] Now add up this part. [o1] Gross profit, $660,000. [o2] Selling expenses, [o2b] with the freight-out, $210,000. [o3] Office expenses, $140,000. [o4] Take off [o4b] the flood, [o5] and add [o5b] the gain. [o6] [o6b] Operating income is [o6c] $300,000. [oi0] That's the second stop.

## Interest, then tax (other)

```screen
# Interest and investments __@ti1 come after__
buckets h=220
- @i1 ![coins] Income
  - @i2 Interest and dividends: __@i2b $30,000__
- @i3 ![bank] Expense
  - @i4 Interest on loans: __@i4b $50,000__
text @i5 They don't come from __@i5b* selling camping gear__
--- @tx
# Now the tax, on __@tx0* what it still runs__
statement Grizzly Goods Co. ;; Income Statement (Partial), Year 2 | Amount
- @x1 Operating income | $300,000
- @x2 Interest and dividend income | 30,000
- @x2+0.8 Interest expense | (50,000)
- @x3 (total) Income before income taxes | 280,000
- @x4 Income tax expense, __@x4b 25%__ | (70,000)
- @x5 (double) __@x5b=arrow Income from continuing operations__ | ((@x5c $210,000))
```

Interest and investments [ti1] come after operating income. [i1] [i2] Grizzly earned [i2b] $30,000 on its investments. [i3] [i4] And it owes money, so it had [i4b] $50,000 of interest expense. [i5] Neither one comes from [i5b] selling camping gear, so they don't belong in operating income. [tx] So take the $300,000. [x1] [x2] Add what it earned, and take off what it paid. [x3] Income before tax is $280,000. [x4] The tax rate is [x4b] 25%, so the tax is $70,000. [x5] That leaves $210,000, [x5b] income from continuing operations, [x5c] [tx0] the business that Grizzly still runs.

## The canoe rentals (disc)

```screen
# Grizzly Goods Co. used to __@ti1 rent out canoes__
[left 38]
image canoe-rack 1:1 w=480
[right]
list plain
- @y1 In Year 2, it __@y1b sold that whole business__
- @y2 Leaving it was __@y2b a major change__ for the company
- @y3 So it is __@y3b* a discontinued operation__
- @y4 It goes __@y4b below__ continuing operations
--- @dn
# This is the only part shown __@dn0* net of tax__
table Canoe rentals, Year 2 | Before tax | Tax, 25% | After tax
- @z1 Loss until the sale | ($60,000) | @z1b $15,000 | @z1c ($45,000)
- @z2 Gain on the sale | 40,000 | @z2b (10,000) | @z2c 30,000
- @z3 (total) Discontinued operations | ($20,000) | @z3b $5,000 | @z3c ((@z3d ($15,000)))
--- @yr
# What if it shows __@yr0 Year 1, too__?
[left 38]
image old-years-come-along 1:1 w=480
[right]
list plain
- @yr1 The canoes were sold __@yr1b in Year 2__
- @yr2 But Year 1's canoe results // __@yr2b* move down as well__
- @yr3 So both years compare __@yr3b the same business__
--- @ni
# The last stop is __@ni0 net income__
bridge h=440 min=0 $
- @v1 (start) Operating // income | 300000
- @v2 Interest, // net | -20000
- @v3 Tax | -70000
- @v4 Canoe // rentals | -15000
- @v5 (total) Net income | ((@v5b 195000))
--- @sl
# The short form is called __@sl0 single-step__
statement Grizzly Goods Co. ;; Single-Step Income Statement (Partial), Year 2 | Amount
- @sl1 Total revenues and gains | $1,600,000
- @sl2 Total expenses and losses | (1,320,000)
- @sl3 (double) Income before income taxes | ((@sl3+0.5 $280,000))
text @sl4 It has __@sl4b=yellow no gross profit and no operating income__
text @sl5 Tax and the canoes go __@sl5b underneath__
```

One thing is left. Grizzly used to [ti1] rent out canoes. [y1] In Year 2, it [y1b] sold that whole business. [y2] Leaving it was [y2b] a major change in what the company does, [y3] so it's [y3b] a discontinued operation. [y4] It goes [y4b] below continuing operations, on its own. [dn] And it's the only part of the statement shown [dn0] net of tax. [z1] The canoes lost $60,000 before they were sold. [z1b] That saved $15,000 of tax, [z1c] so the loss is $45,000. [z2] The sale made a $40,000 gain. [z2b] The tax on it is $10,000, [z2c] so the gain is $30,000. [z3] Together, [z3b] [z3c] discontinued operations are a loss of [z3d] $15,000. [yr] Most companies show last year's results in the next column, and [yr0] Year 1 changes, too. [yr1] The canoes were sold [yr1b] in Year 2. [yr2] But their results for Year 1 [yr2b] move down as well, [yr3] so that both years compare [yr3b] the same business. [ni] So here's the way down to [ni0] net income. [v1] Operating income, $300,000. [v2] Less $20,000 of interest, [v3] $70,000 of tax, [v4] and $15,000 for the canoes. [v5] And we reach [v5b] $195,000. [sl] There's also a shorter way to show all this, [sl0] the single-step statement. [sl1] It adds up every revenue and gain, $1,600,000. [sl2] It takes off every expense and loss, $1,320,000. [sl3] That's the same $280,000 before tax. [sl4] But it has [sl4b] no gross profit and no operating income, so a reader learns less from it. [sl5] The tax and the canoes still go [sl5b] underneath.

## What the bottom line can hide (errs)

```screen
# The right net income can hide __@ti1=yellow a wrong line__
table The mistake | Which total is wrong | Net income
- @m1 Freight-out in cost of goods sold | Gross profit, __@m1b=yellow $25,000 too low__ | @m1c Right
- @m2 Truck gain with the interest | Operating income, __@m2b=yellow $30,000 too low__ | @m2c Right
- @m3 Canoe rentals shown before tax | Discontinued operations | @m3b __@m3c=yellow $5,000 too low__
- @m4 Gain on the unsold bonds left in | Income before tax | @m4b __@m4c=yellow $18,000 too high__
--- @why
# A wrong line moves __@wy0* only the totals in between__
[left 38]
image sorter 1:1 w=480
[right]
list plain
- @u1 The right amount on the wrong line // __@u1b does not change net income__
- @u2 A wrong amount, or an account // that does not belong, __@u2b does__
- @u3 So check __@u3b* every stop__, not just the last
```

So what can go wrong? [m1] Say you put the freight-out in cost of goods sold. Gross profit would be [m1b] $25,000 too low, [m1c] but net income would still be right. [m2] Or say you put the truck's gain with the interest. Operating income would be [m2b] $30,000 too low, [m2c] and net income would still be right. So [ti1] the right net income can hide a wrong line. [m3] Now show the canoe rentals before tax, as a loss of $20,000. [m3b] You'd miss the $5,000 of tax, so net income is [m3c] $5,000 too low. [m4] And if you left in the gain on those unsold bonds, [m4b] net income would be [m4c] $18,000 too high, after tax. [why] Do you see the pattern? [u1] The right amount on the wrong line [u1b] doesn't change net income. [wy0] It only moves the totals in between. [u2] But a wrong amount, or an account that doesn't belong, [u2b] does. [u3] So check [u3b] every stop, not just the last one.

## The whole thing on one screen (recap)

```screen
# From a trial balance to an income statement
recap
- @re1 :ban: Leave out | @re1b __@re1c* Dividends, deposits, and OCI__
- @re2 :shopping-cart: Net sales | @re2b After __@re2c* returns and discounts__
- @re3 :package: Cost of goods | @re3b With freight-in, __@re3c* less the year-end count__
- @re4 :store: Operating income | @re4b Freight-out, __@re4c* truck gains, and floods__
- @re5 :landmark: Before tax | @re5b Then __@re5c* interest and investments__
- @re6 :handshake: At the end | @re6b Discontinued operations, __@re6c* net of tax__
```

Here's the whole statement on one screen. [re1] First, leave out [re1b] [re1c] dividends, deposits, and anything that goes to OCI. [re2] Start with net sales, [re2b] after [re2c] returns and discounts. [re3] Cost of goods sold [re3b] includes freight-in, [re3c] and takes off the year-end count. [re4] Operating income [re4b] includes freight-out, [re4c] the gain on a truck, and even a flood. [re5] Then come [re5b] [re5c] interest and investments, and the tax. [re6] And at the end, [re6b] discontinued operations go in [re6c] net of tax.

## Where to go next (outro)

[links] So take the list one stop at a time, and let each total lead you to the next. [next] In the next video, we'll build the statement of changes in equity, from a year when a company sells shares, retires some, and swaps its bonds for more. [date] Try the numbers yourself as we go.
