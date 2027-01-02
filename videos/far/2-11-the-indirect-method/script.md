---
number: 2.11
title: Cash flows 2: the indirect method
subtitle: From net income to cash from operations
bear: calculator
voice: Brendon
spoken: shine
links: Statement of Cash Flows: the chapter, practice questions, and simulations
---

## Profit, and no cash (hook)

```screen
# The indirect method __@ti1 starts with net income__
svg h=320
<picture name="report" x="150" y="230" width="210" height="210" data-at="s1" />
<text x="150" y="290" text-anchor="middle" font-weight="500" data-at="s1" hl="s1b">Net income</text>
<arrow x="340" y="100" width="560" height="64" class="green" data-at="s2" size="34" text="Take out what was not cash" />
<picture name="safe" x="1090" y="230" width="210" height="210" data-at="s3" />
<text x="1090" y="290" text-anchor="middle" font-weight="500" data-at="s3" hl="s3b">Cash from operations</text>
text @s4 Almost every company __@s4b* does it this way__
--- @nf
# In 2019, Netflix __@ti2 made a profit__
logo netflix
[left 38]
image movie-night 1:1 w=480
[right]
table In billions | 2019
- @n1 __@n1b Net income__ | ((@n1c $1.9))
- @n2 __@n2b Cash from operations__ | ((@n2c=black ($2.9)))
text @n3 The business __@n3b=yellow* used up cash__
small Rounded, from Netflix's Form 10-K for 2019
```

The indirect method [ti1] starts with net income. [s1] You take [s1b] the profit from the income statement, [s2] take out everything in it that wasn't cash, [s3] and end with [s3b] cash from operations. [s4] Almost every company [s4b] does it this way, and it's what the exam asks about most. [nf] The two can be very far apart. In 2019, Netflix [ti2] made a profit. [n1] Its [n1b] net income was [n1c] $1.9 billion. [n2] But its [n2b] cash from operations was [n2c] minus $2.9 billion. [n3] It earned money, and the business still [n3b] used up cash. How can both be true? [title] In this video, we'll take one company from net income to cash, in three steps: [noncash] expenses that use no cash, [gains] gains and losses, [accounts] and what customers and suppliers still owe. [total] Then we'll put it together, [machine] look at a common trap, [equity] and a few more items that aren't cash, [more] [real] and come back to Netflix.

## Start with net income (start)

```screen
# __@ti1 Bear Co.__ makes ice cream
[left 38]
image ice-cream 1:1 w=500
[right]
table This year |
- @a1 __@a1b Net income__ | ((@a1c $180,000))
- @a2 Cash from operations | ((@a2b=black ?))
--- @three
# Three kinds of things __@ti2 need fixing__
cards h=230
- @b1 ![ice-cream-machine] Noncash expenses ;; __@b1b Add them back__
- @b2 ![machine-sold] Gains and losses ;; __@b2b Take them out__
- @b3 ![invoice] Operating accounts ;; __@b3b* Adjust for the change__
text @b0 It counts sales and costs when they happen, __@b0b not when anybody pays__
```

Our company is [ti1] Bear Co., and it makes ice cream. [a1] This year, its [a1b] net income was [a1c] $180,000. [a2] How much cash [a2b] did the business bring in? [three] Net income comes from accrual accounting. [b0] It counts a sale when it's made, and a cost when it's used, [b0b] not when anybody pays. So three kinds of things [ti2] need fixing. [b1] First, some expenses don't use any cash, so we [b1b] add them back. [b2] Second, there are gains and losses that belong somewhere else, so we [b2b] take them out. [b3] And third, some sales haven't been collected, and some bills haven't been paid. For those, we [b3b] adjust for the change in each account.

## Expenses that use no cash (noncash)

```screen
# Depreciation __@ti1 has no cash in it__
[left 38]
image machine-no-cash 1:1 w=460
[right]
journal This year's depreciation
- @d1 Dr __@d1b Depreciation expense__ | 45,000
- @d2 Cr __@d2b Accumulated depreciation__ | 45,000
text @d3 It lowered net income, so __@d3b* add it back__
--- @pat
# Amortization __@ti2 works the same way__
stack max=230000 Net income, plus the noncash expenses
- @p1 gray 180000 $180,000 ;; Net income
- @p2 green 45000 __@p2b $45,000__ ;; Depreciation
- @p3 dark 5000 __@p3b $5,000__ ;; Patent
big @p4 So far, that is __@p4b* $230,000__
--- @src
# Depreciation is __@ti3=yellow not a source of cash__
table | As it is | __@e0=black With $15,000 more__
- @e1 Net income | $180,000 | ((@e1b=black $165,000))
- @e2 Depreciation | 45,000 | ((@e2b=black 60,000))
- (total) @e3 Added together | $225,000 | ((@e3b $225,000))
text @e4 More depreciation moves __@e4b* both lines__, and no cash // (leaving taxes aside)
```

Start with depreciation. Look at the entry, and you'll see that it [ti1] has no cash in it. [d1] Bear debits [d1b] depreciation expense for $45,000 [d2] and credits [d2b] accumulated depreciation. [d3] The expense lowered net income, but nobody was paid, so we [d3b] add it back. [pat] Amortization [ti2] works the same way. [p1] Begin with $180,000. [p2] Add [p2b] the depreciation, [p3] then add $5,000 for [p3b] a patent on a freezing process. [p4] So far, that's [p4b] $230,000. [src] It's easy to think that depreciation brings in cash. It [ti3] doesn't. Say that Bear recorded [e0] $15,000 more of it. [e1] Leaving taxes aside, net income would fall [e1b] to $165,000. [e2] Depreciation would go up [e2b] to $60,000. [e3] Add them, and you get [e3b] the same $225,000 as before. [e4] So depreciation moves [e4b] both lines, and the cash stays where it was.

## Gains and losses (gains)

```screen
# Bear Co. sells an old machine __@ti1 at a gain__
[left 38]
image machine-sold 1:1 w=460
[right]
table The sale |
- @g1 Cash received | ((@g1b=black $42,000))
- @g2 Carrying amount | (30,000)
- (total) @g3 Gain, in net income | ((@g3b=black $12,000))
--- @ent
# The entry shows __@ti4 where each part goes__
journal The machine is sold
- @j1 Dr __@j1b Cash__ | 42,000
- @j2 Dr __@j2b Accumulated depreciation__ | 60,000
- @j4 Cr __@j4b Equipment__ | 90,000
- @j3 Cr __@j3b=yellow Gain on sale__ | 12,000
--- @twice
# The gain would be __@ti2=yellow counted twice__
buckets h=200
- @h1 ![cash] Investing
  - @h1 All of the cash: __@h1b $42,000__
- @h2 ![report] Net income
  - @h2 Already holds __@h2b=yellow the $12,000 gain__
note @h3 In operating activities ;; __@h3b* Subtract the $12,000__
--- @loss
# A loss goes __@ti3 the other way__
table From net income to cash | Amount
- @l1 Net income, and noncash expenses | $230,000
- @l2 __@l2b Gain on the machine__ | (12,000)
- @l3 __@l3b Loss on an investment__ | 8,000
- (total) @l4 So far | ((@l4b=black $226,000))
text @l5 The cash from both sales is __@l5b in investing__
```

Step two is gains and losses. Bear sold an old ice cream machine [ti1] at a gain. [g1] It got [g1b] $42,000 in cash. [g2] The machine was on the books at $30,000, [g3] so there's a gain of [g3b] $12,000. [ent] The journal entry shows [ti4] where each part goes. [j1] Bear debits [j1b] cash for $42,000. [j2] It takes off [j2b] the $60,000 of depreciation that has built up, [j4] and [j4b] the machine's cost, $90,000. [j3] And it credits [j3b] a gain, which goes into net income. [twice] So where does the cash belong? [h1] Selling equipment is investing, and investing shows [h1b] all $42,000. [h2] But net income already has [h2b] the gain in it. If we leave it there, $12,000 is [ti2] counted twice. [h3] So we [h3b] subtract it. [loss] A loss goes [ti3] the other way. [l1] We were at $230,000, [l2] and we subtract [l2b] the gain. [l3] Then Bear also sold an investment, at [l3b] an $8,000 loss. The loss lowered net income, but it isn't cash that Bear paid to anybody. [l5] What it got for the investment is already [l5b] in investing, so we add the loss back. [l4] Now we're at [l4b] $226,000.

## What is still owed (accounts)

```screen
# Bear Co.'s customers __@ti1 owe it $25,000 more__
[left 38]
image tubs-delivered 1:1 w=460
[right]
big @r1 Accounts receivable went up
list plain
- @r2 The sale is __@r2b already in net income__
- @r3 The cash __@r3b=yellow has not come in__
- @r4 So subtract __@r4b* $25,000__
--- @tac
# Its account shows __@ti6 what was collected__
[left 56]
tacct Accounts receivable
- @w5 left January 1 | 40,000
- @w6 left Sales | ((@w6b=black 400,000))
- @w7 right Collected | @w7b! ((@w7b+0.3 375,000))
- @w8 left (total) December 31 | 65,000
[right]
list plain
- @w4 They had __@w4b $440,000__ to pay
- @w8 They still owe __@w8b $65,000__
- @w7 So they paid __@w7b+1.2 $375,000__
- @w9 That is __@w9b* $25,000 less__ // than sales
--- @inv
# Inventory __@ti2 went down by $15,000__
[left 38]
image warehouse 1:1 w=460
[right]
list plain
- @i1 It sold ice cream __@i1b from last year's stock__
- @i2 The cost is __@i2b in this year's expenses__
- @i3 The cash was __@i3b spent last year__
big @i4 So add __@i4b* $15,000__
--- @pay
# Bills work __@ti3 in the opposite direction__
cards h=220
- @q1 ![bills] Accounts payable: up $10,000 ;; It __@q1b kept its cash__: add
- @q2 ![check] Wages payable: down $3,000 ;; It __@q2b=yellow* paid extra__: subtract
--- @rule
# One table __@ti4 for every account__
table The account | Goes up | Goes down
- @k1 __@k1b An asset__ | @k2 __@k2b=yellow Subtract__ | @k3 __@k3b Add__
- @k4 __@k4b A liability__ | @k5 __@k5b* Add__ | @k6 __@k6b=yellow* Subtract__
text @k1+0.5 An asset that grows __@k7 ties up cash__. A bill not paid yet __@k8 keeps cash in__.
--- @dtl
# Deferred items __@ti5 follow the same rule__
cards h=220
- @t1 ![tax-return] Deferred tax liability: up $7,000 ;; Part of the tax expense // is __@t1b not due yet__: add
- @t2 ![gift-card] Unearned revenue ;; If it goes up, the cash // __@t2b* came in first__: add
--- @sum
# All together, they add __@ti7 only $4,000__
table Change in the account | Amount
- @f1 __@f1b Accounts receivable, up__ | (25,000)
- @f2 __@f2b Inventory, down__ | 15,000
- @f3 __@f3b Accounts payable, up__ | 10,000
- @f4 __@f4b Wages payable, down__ | (3,000)
- @f5 __@f5b Deferred tax liability, up__ | 7,000
- (total) @f6 Operating accounts | ((@f6b $4,000))
```

Step three is timing. First, Bear's customers [ti1] owe it $25,000 more than they did a year ago. [r1] So accounts receivable went up. [r2] The sale is [r2b] already in net income, [r3] but the cash [r3b] hasn't come in. [r4] So we subtract [r4b] $25,000. [tac] You can see it [ti6] in the account. [w5] Customers owed $40,000 on January 1. [w6] Bear sold them [w6b] $400,000 of ice cream during the year. [w4] So in all, they had [w4b] $440,000 to pay. [w8] At the end, they still owe [w8b] $65,000. [w7] So they paid [w7b] $375,000. [w9] That's [w9b] $25,000 less than sales. [inv] Next, inventory [ti2] went down by $15,000. [i1] Bear sold ice cream [i1b] from last year's stock. [i2] The cost is [i2b] in this year's expenses, [i3] but the cash was [i3b] spent last year. [i4] So we add [i4b] $15,000. [pay] Bills work [ti3] in the opposite direction. [q1] Bear owes its milk suppliers $10,000 more than before. It [q1b] kept that cash for now, so we add it. [q2] But wages payable went down by $3,000. It [q2b] paid this year's wages and some of last year's, so we subtract. [rule] So there's [ti4] one table for every account. [k1] When [k1b] an asset goes up, more of the company's cash [k7] is tied up in it. [k2] So you [k2b] subtract. [k3] When it goes down, that cash has come back, so you [k3b] add. [k4] And [k4b] a liability is the reverse. [k5] When it goes up, the company [k8] has kept cash that it still owes, so you [k5b] add. [k6] And when it goes down, it paid more than this year's bills, so you [k6b] subtract. [dtl] Deferred items [ti5] follow the same rule. [t1] Bear's deferred tax liability went up by $7,000, because part of its tax expense [t1b] isn't due yet. So add it. [t2] And when unearned revenue goes up, the cash [t2b] came in before the sale, so you add that, too. [sum] Now add up the five changes. [f1] Subtract $25,000 for [f1b] receivables. [f2] Add $15,000 for [f2b] inventory, [f3] and $10,000 for [f3b] accounts payable. [f4] Subtract $3,000 for [f4b] wages, [f5] and add $7,000 for [f5b] deferred taxes. [f6] All together, they add [ti7] only [f6b] $4,000. Big changes can cancel out like that, so check each one.

## Put it together (total)

```screen
# From net income __@ti1 to cash__
bridge h=340 max=260000 $
- @u1 (start) Net income | ((@u1b=black 180,000))
- @u2 Noncash expenses | ((@u2b=black +50,000))
- @u3 Gains and losses | ((@u3b=black -4,000))
- @u4 Operating accounts | ((@u4b=black +4,000))
- @u5 (total) Cash from operations | ((@u5b 230,000))
text @u6 It is $50,000 more than net income, // and nearly all of that is __@u6b* depreciation__
--- @clad
# One word to remember: __@ti2 CLAD__
table CLAD | What to adjust
- @c1 __@c1b C__ | Current operating accounts, by their change
- @c2 __@c2b L__ | Losses added, gains subtracted
- @c3 __@c3b A__ | Amortization, depreciation, and depletion
- @c4 __@c4b* D__ | Deferred items, by their change
```

Now let's go all the way from net income [ti1] to cash. [u1] Net income was [u1b] $180,000. [u2] Noncash expenses add [u2b] $50,000. [u3] The gain and the loss take away [u3b] $4,000. [u4] And the operating accounts, all together, add [u4b] $4,000. [u5] So the business brought in [u5b] $230,000 of cash. [u6] That's $50,000 more than its net income, and nearly all of the difference is [u6b] depreciation. [clad] If you want one word to remember all this, it's [ti2] {CLAD|clad}. [c1] [c1b] C is for current assets and liabilities, the ones in operations. [c2] [c2b] L is for losses, which you add, while you subtract gains. [c3] [c3b] A is for amortization, along with depreciation and depletion. [c4] And [c4b] D is for deferred items.

## Not every payable counts (machine)

```screen
# Some changes __@ti4=yellow do not belong here__
cards h=220
- @n5 ![bank] A new bank loan ;; Its principal: __@n5b financing__
- @n6 ![shareholders] Dividends payable ;; The dividends: __@n6b financing__
- @n7 ![factory-machine] Owed for equipment ;; The equipment: __@n7b* investing__
--- @pan
# Panda Industries owes __@ti1 $70,000 more__
[left 38]
image machine-crate 1:1 w=440
[right]
stack max=70000 Accounts payable, up $70,000
- @m1 green 30000 __@m1b $30,000__ ;; Suppliers
- @m2 gray 40000 __@m2b $40,000__ ;; A new machine
text @m3 A machine is __@m3b=yellow* not an operating cost__
--- @calc
# Add back __@ti2 only the suppliers' part__
table | The mistake | The answer
- @o1 Net income | $300,000 | $300,000
- @o2 Depreciation | 50,000 | 50,000
- @o3 Accounts payable | ((@o3b=black 70,000)) | ((@o3c 30,000))
- (total) @o5 Cash from operations | __@o5b=yellow $420,000__ | @o4 ((@o4b $380,000))
--- @when
# The machine shows up __@ti3 when it is paid for__
timeline 0..12 pad=130
- @w1 1.5 December ;; __@w1b The machine arrives__
- @w2 6 December 31 ;; Still owed: __@w2b disclosed__ if significant
- @w3 10.5 January ;; $40,000 paid: __@w3b investing__
```

Now for a trap. We only adjust for operating accounts, so some changes [ti4] don't belong here at all. [n5] A new bank loan is [n5b] financing. [n6] Dividends payable is money that's owed to the owners, and paying them is [n6b] financing, too. [n7] And if the company owes money for equipment, that's about [n7b] investing. That one is easy to miss, because it can hide in accounts payable. [pan] Look at Panda Industries. Its accounts payable went up by [ti1] $70,000. [m1] [m1b] $30,000 is owed to its regular suppliers. [m2] The other [m2b] $40,000 is for a new machine that came in December. [m3] A machine [m3b] isn't an operating cost, so what it owes for one isn't an operating liability. [calc] So we add back [ti2] only the suppliers' part. [o1] Net income is $300,000, [o2] and depreciation adds $50,000. [o3] If you add [o3b] all $70,000, [o5] you get [o5b] $420,000, and that's wrong. [o3c] Add just $30,000, [o4] and you get the right answer, [o4b] $380,000. [when] So where does the machine go? It shows up [ti3] when it's paid for. [w1] In December, [w1b] it arrives, and no cash moves. [w2] At year-end, it's still unpaid, so Panda [w2b] discloses it, if it's significant. [w3] And in January, the payment is [w3b] an investing outflow of the next year.

## Earnings from another company (equity)

```screen
# Bear Co. also owns part of __@ti1 a cone maker__
[left 38]
image cart 1:1 w=460
[right]
text @x0 Part of their profit is __@x0+0.8 Bear Co.'s income__
journal Its share of earnings
- @x4 Dr __@x4b Investment__ | 60,000
- @x5 Cr __@x5b Equity in earnings__ | 60,000
text @x6 There is __@x6b=yellow* no cash line__ here either
--- @div
# Only __@ti2 the dividends__ are cash
table Under the equity method |
- @x1 __@x1b Its share of the earnings__ | ((@x1c=black ($60,000)))
- @x2 __@x2b Dividends it received__ | ((@x2c=black 25,000))
- (total) @x3 Adjustment | ((@x3b ($35,000)))
```

Some income isn't cash, either. Suppose that next year, Bear owns part of [ti1] a company that makes cones, enough to have a say in it. With the equity method, [x0] it counts its share of that company's profit as its own income. [x4] So Bear debits [x4b] its investment for $60,000, [x5] and credits [x5b] equity in earnings. [x6] There's [x6b] no cash line here, either. [div] The cash comes [ti2] with the dividends. [x1] So subtract [x1b] the share of the earnings, [x1c] $60,000. [x2] The cone maker did pay Bear [x2b] dividends of [x2c] $25,000, so add those. [x3] Together, that's [x3b] $35,000 to subtract.

## Three more to know (more)

```screen
# Three more expenses __@ti1 often use no cash__
cards h=250
- @s1 ![paid-in-shares] Pay in stock ;; Shares went out, // and no cash: __@s1b add it back__
- @s2 ![bond] Bond discount ;; Amortized as interest, // not paid in cash: __@s2b add it back__
- @s3 ![waiting-bill] Credit loss expense ;; What customers may __@s3b never pay__
--- @net
# For credit losses, __@ti2 look at the receivables__
table A shop's first year | With net receivables | With gross receivables
- @q3 Income, after the credit loss | $98,000 | $98,000
- @q4a Credit loss expense |  __@q4c=yellow* Not added back__ | @q4b __@q4d* 2,000__
- @q5a Receivables went up | (8,000) | @q5b (10,000)
- (total) @q6a Cash collected | ((@q6c $90,000)) | @q6b ((@q6d $90,000))
text @q0 Sales on credit: __@q0+0.4=black $100,000__. Expected loss: __@q1=black $2,000__.
small No customer's account was written off.
```

Three more expenses [ti1] come up often. [s1] One is pay in stock. When workers get shares, it's a real expense, but no cash goes out, so [s1b] add it back. [s2] Another is the amortization of a bond discount. It's interest expense that nobody paid in cash this year, so [s2b] add that back, too. [s3] The last one is credit loss expense, an estimate of what customers [s3b] will never pay. [net] For that one, [ti2] look at which receivables you have. Say that a shop [q0] sells $100,000 on credit, and expects to lose [q1] $2,000 of it. [q3] So its income is $98,000. [q4a] Net receivables are what's left after the expected loss. So the loss is already in their change, and [q4c] you don't add it back. [q5a] They went up by $8,000. Subtract that, [q6a] and the cash is [q6c] $90,000. [q4b] Gross receivables leave the loss out, so now you do add back [q4d] the $2,000. [q5b] Subtract the $10,000 that they went up by, [q6b] and it's [q6d] $90,000 again.

## Back to Netflix (real)

```screen
# How Netflix __@ti4 used up cash__
logo netflix
[left 38]
image film-crew 1:1 w=480
[right]
big @a5 A new show
list plain
- @a6 The cash __@a6b goes out early__
- @a7 The expense __@a7b=yellow* comes later__, // a piece at a time
--- @brn
# Netflix paid for shows __@ti1 before it expensed them__
logo netflix
bridge h=380 max=12 min=-4 $
- @y1 (start) Net income | ((@y1b=black 1.9))
- @y2 Shows, amortized | ((@y2b=black +9.2))
- @y3 Shows, paid for | ((@y3b -14.6))
- @y4 The rest | ((@y4b=black +0.6))
- @y5 (total) Operating cash | ((@y5b=black -2.9))
small In billions, rounded, from Netflix's Form 10-K for 2019
--- @now
# Later, Netflix's cash __@ti3 caught up__
logo netflix
columns h=330 max=12 $
- @v1 Net income | ((@v1b=black 11.0))
- @v2 (hi) Cash from operations | ((@v2b 10.1))
text @v3 In 2025, the two were __@v3b* close together__
small In billions, rounded, from Netflix's Form 10-K for 2025
```

So how did Netflix [ti4] make a profit and use up cash? [a5] Think about a new show. [a6] A lot of the cash [a6b] goes out early, to make it or to buy it. [a7] But the expense [a7b] comes later, a piece at a time, as amortization. [brn] So in 2019, it paid for shows [ti1] before it expensed them. [y1] Start with net income, [y1b] $1.9 billion. [y2] Add back the amortization of its shows, [y2b] $9.2 billion, because that expense used no cash. [y3] But then subtract what it really paid for shows, [y3b] $14.6 billion. [y4] Everything else adds [y4b] $0.6 billion, [y5] and you get to [y5b] minus $2.9 billion. [now] And later, Netflix's cash [ti3] caught up. [v1] In 2025, its net income was [v1b] $11 billion, [v2] and its operations brought in [v2b] $10.1 billion. [v3] By then, the two were [v3b] close together.

## The whole thing on one screen (recap)

```screen
# From net income to cash
recap
- @r1 :receipt: Start | @r1b With __@z5* net income__
- @r2 :factory: Noncash expenses | @r2b __@z6* Add them back__
- @r3 :trending-up: Gains, losses | @r3b __@z7* Subtract gains__, add losses
- @r4 :package: Assets go up | @r4b __@z8=yellow* Subtract__
- @r5 :file-text: Liabilities go up | @r5b __@z9* Add__
- @r6 :landmark: Owed for equipment | @r6b __@z0=yellow* Leave it out__
```

Here it is on one screen. [r1] Start [r1b] with [z5] net income. [r2] Noncash expenses: [r2b] [z6] add them back. [r3] Gains and losses: [r3b] [z7] subtract gains, and add losses. [r4] When an operating asset goes up, [r4b] [z8] subtract. [r5] When an operating liability goes up, [r5b] [z9] add. [r6] And if it's owed for equipment, [r6b] [z0] leave it out. Each time, just ask if the cash really moved.

## Where to go next (outro)

[links] That's the indirect method. [next] In the next video, we'll build a full statement of cash flows from two balance sheets. [date] We'll be here when you're ready.
