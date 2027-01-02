---
number: 1.8
title: From one trial balance // to every statement
subtitle: Adjust the balances, build the set, and make every page tie
bear: chapters
voice: Boyd
spoken: shine
strip: Adjust | Income | Equity | Balance sheet | Cash flows
links: Sample Financial Statements: the chapter and its practice questions
---

## One list, five statements (hook)

```screen
# A trial balance __@h1 lists every account__
[left 42]
image trial-balance-sorter 4:3 w=560
[right]
list plain
- @h2 Each account, // with __@h2b its balance__ at year-end
- @h3 From that one list, you can build // __@h3b* all five financial statements__
--- @ord
# Build them __@ti1 in this order__
svg h=250
<trail y="130" stops="o1 170, o2 505, o3 840, o4 1175, o5 1510" />
<icon name="trending-up" x="170" y="50" size="54" />
<icon name="layers" x="505" y="50" size="54" />
<icon name="users" x="840" y="50" size="54" />
<icon name="scale" x="1175" y="50" size="54" />
<icon name="banknote" x="1510" y="50" size="54" />
<text class="sm" x="170" y="182" text-anchor="middle">Income<tspan x="170" dy="42">statement</tspan></text>
<text class="sm" x="505" y="182" text-anchor="middle">Comprehensive<tspan x="505" dy="42">income</tspan></text>
<text class="sm" x="840" y="182" text-anchor="middle">Changes<tspan x="840" dy="42">in equity</tspan></text>
<text class="sm" x="1175" y="182" text-anchor="middle">Balance<tspan x="1175" dy="42">sheet</tspan></text>
<text class="sm" x="1510" y="182" text-anchor="middle">Cash<tspan x="1510" dy="42">flows</tspan></text>
text @o6 Each one needs __@o6b* a number from the one before it__
```

At the end of the year, a company makes a trial balance. It [h1] lists every account, [h2] with [h2b] its balance. [h3] And from that one list, you can build [h3b] all five of its financial statements. [ord] The trick is [ti1] to go in order. [o1] The income statement comes first, because it gives you net income. [o2] Then comprehensive income adds the gains that net income leaves out. [o3] Both go into the statement of changes in equity. [o4] That gives you the equity on the balance sheet. [o5] And the cash flow statement comes last, and explains the change in cash. [o6] So each one needs [o6b] a number from the one before it. [title] In this video, we'll build a whole set for one company. We'll read [tb] its trial balance, and make [adjust] the entries that are missing. Then we'll build [income] the two income statements, [equity] the statement of changes in equity, [sheet] the balance sheet, and [cash] the cash flows. And at the end, [tie] we'll see what to do when a set doesn't balance.

## The trial balance (tb)

```screen
# Polar Roasters Inc. __@ti1 roasts coffee beans__
[left 42]
image roastery 4:3 w=560
[right]
list plain
- @p1 It sells them __@p1b to cafes__
- @p2 It is __@p2b December 31, Year 2__
- @p3 Some year-end entries // are __@p3b=yellow still missing__
--- @db
# On the debit side: __@ti2 what it has, and what it spent__
table Before adjustments | Debit
- @d1 Cash, receivables, and inventory | $410,000
- @d2 Bonds and equipment | 400,000
- @d4 Dividends | 30,000
- @d5 Cost of goods sold | 320,000
- @d6 Operating expenses | 80,000
- @d7 Interest expense, net | 10,000
- @d8 (double) Total | ((@d8b $1,250,000))
--- @cr
# On the credit side: __@ti3 where it came from__
table Before adjustments | Credit
- @c1 Accumulated depreciation | $80,000
- @c2 Accounts payable | 90,000
- @c3 Bank loan | 160,000
- @c4 Common stock | 140,000
- @c5 Retained earnings, __@c5b=yellow January 1__ | 180,000
- @c6 Sales | 600,000
- @c7 (double) Total | ((@c7b $1,250,000))
```

Polar Roasters Inc. [ti1] roasts coffee beans, [p1] and sells them [p1b] to cafes. [p2] It's [p2b] December 31, Year 2, [p3] and some of its year-end entries are [p3b] still missing. Here's its trial balance. [db] On the debit side, you see [ti2] what Polar has, and what it spent. [d1] Cash, receivables, and inventory come to $410,000. [d2] The bonds it owns and its roasting equipment are $400,000. [d4] Then there are the dividends it paid, [d5] the cost of the coffee it sold, [d6] its operating expenses, [d7] and the interest on its loan, less what its bonds paid. [d8] In all, that's [d8b] $1,250,000. [cr] On the credit side, you see [ti3] where it all came from. [c1] First is accumulated depreciation, which reduces the equipment. [c2] Then comes what it owes its suppliers, [c3] and what it owes the bank. [c4] After that, there's common stock, [c5] and retained earnings. Be careful with that one. The books haven't closed, so it's still [c5b] the balance from January 1. [c6] Last come sales, $600,000. [c7] And the total is the same, [c7b] $1,250,000.

## The entries that are missing (adjust)

```screen
strip 1
# The machines are __@ti1 a year older__
[left 30]
image factory-machine 1:1 w=400
[right]
journal Depreciation for the year
- @a1 Dr __@a1b Depreciation expense__ | ((@a1c=black 20,000))
- @a2 Cr __@a2b Accumulated depreciation__ | ((@a2c=black 20,000))
--- @wg
# December's wages are __@ti2 earned, and not paid__
[left 30]
image pay-stubs 1:1 w=400
[right]
journal Wages for December
- @w1 Dr __@w1b Wages expense__ | ((@w1c=black 10,000))
- @w2 Cr __@w2b Wages payable__ | ((@w2c=black 10,000))
--- @gn
# The bonds are worth __@ti3 $8,000 more__
journal Bonds, from $50,000 to $58,000
- @g1 Dr __@g1b Bonds, available for sale__ | ((@g1c=black 8,000))
- @g2 Cr __@g2b Deferred tax liability__, at 25% | ((@g2c=black 2,000))
- @g3 Cr __@g3b* Unrealized gain, OCI__ | ((@g3c 6,000))
text @g4 Available for sale, and not sold yet, // so the gain __@g4b=yellow skips net income__
--- @tx
# Income tax __@ti4 comes last__
table Income before tax | Amount
- @t1 Sales | $600,000
- @t2 Cost of goods sold | (320,000)
- @t3 Operating expenses, __@t3b $80,000__ + __@t3c $30,000__ | @t3d (110,000)
- @t4 Interest expense, net | (10,000)
- @t5 (double) Income before tax | ((@t5b $160,000))
--- @tj
# The tax is __@tj1 25% of that__
eq @t6 $160,000 | @t6+0.5 × 25% | @t7 = ((@t7+0.3 $40,000))
journal Income tax for Year 2
- @t8 Dr __@t8b Income tax expense__ | 40,000
- @t9 Cr __@t9b Income taxes payable__ | 40,000
text @t10 The $2,000 of tax on the bonds __@t10b=yellow went into OCI__, not here
--- @ad
strip done 1 @ad4 $1,328,000
# The two sides __@ti5 still agree__
table Each side of the trial balance | Amount
- @ad1 Before the entries | $1,250,000
- @ad2 Depreciation and wages | 30,000
- @ad3 Bonds and income tax | 48,000
- @ad4 (double) After the entries | ((@ad4b $1,328,000))
```

Four entries are missing. The first is depreciation, because the roasting machines are [ti1] a year older. [a1] Debit [a1b] depreciation expense for [a1c] $20,000, [a2] and credit [a2b] accumulated depreciation for [a2c] the same amount. [wg] The second is December's wages. They've been [ti2] earned, and they aren't paid until January. [w1] Debit [w1b] wages expense for [w1c] $10,000, [w2] and credit [w2b] wages payable. [w2c] [gn] The third is for the bonds. They're now worth [ti3] $8,000 more. [g1] So debit [g1b] the bonds for [g1c] $8,000. [g2] One day, that gain will be taxed, so credit [g2b] a deferred tax liability for 25% of it, [g2c] $2,000. [g3] The other [g3c] $6,000 is [g3b] an unrealized gain in other comprehensive income, or OCI. [g4] The bonds are classified as available for sale, and Polar hasn't sold them yet. So the gain [g4b] skips net income. [tx] Income tax [ti4] comes last, because first you need income before tax. [t1] Take sales of $600,000. [t2] Subtract the cost of goods sold, $320,000. [t3] Operating expenses were [t3b] $80,000, [t3c] and with the $30,000 of depreciation and wages, [t3d] they're $110,000. [t4] Take off $10,000 of interest. [t5] That leaves [t5b] $160,000. [tj] [t6] Polar's tax rate is [tj1] 25%, [t7] so the tax is $40,000. [t8] Debit [t8b] income tax expense, [t9] and credit [t9b] income taxes payable, because it hasn't been paid. [t10] The $2,000 of tax on the bonds isn't in here. That went with the gain, [t10b] into OCI. [ad] Now check the list again. [ad1] Each side was $1,250,000. [ad2] Depreciation and wages added $30,000, [ad3] and the bonds and the tax added $48,000. [ad4] So [ti5] both sides are now [ad4b] $1,328,000.

## The two income statements (income)

```screen
strip 2
# First, __@ti1 the income statement__
statement Polar Roasters Inc. ;; Income Statement, Year 2 | Amount
- @i1 Sales | $600,000
- @i2 Cost of goods sold | (320,000)
- @i3 (total) Gross profit | 280,000
- @i4 Operating expenses | (110,000)
- @i5 (total) Operating income | 170,000
- @i6 Interest expense, net | (10,000)
- @i7 Income tax expense | (40,000)
- @i8 (double) __@i8b* Net income__ | ((@i8c $120,000))
--- @ci
strip done 2 @i8d $120,000
# Then __@ti2 comprehensive income__
statement Polar Roasters Inc. ;; Statement of Comprehensive Income, Year 2 | Amount
- @i8d Net income | $120,000
- @o1 Unrealized gain on bonds, __@o1b after $2,000 of tax__ | 6,000
- @o2 (double) __@o2b* Comprehensive income__ | ((@o2c $126,000))
text @o3 One statement may __@o3b hold both__
```

Every number for the statements is now on that list. Start with [ti1] the income statement. [i1] Sales, $600,000. [i2] Less the cost of goods sold, $320,000. [i3] That's gross profit, $280,000. [i4] Take off the operating expenses, $110,000, [i5] and you have operating income, $170,000. [i6] Then take off the interest, $10,000, [i7] and the tax, $40,000. [i8] And [i8b] net income is [i8c] $120,000. [ci] The next statement is [ti2] comprehensive income. [i8d] It starts with that same $120,000. [o1] Add the gain on the bonds, [o1b] after its tax, $6,000. [o2] So [o2b] comprehensive income is [o2c] $126,000. [o3] You can show these as two statements, like this, or as one that [o3b] holds both.

## Changes in equity (equity)

```screen
strip 3
# Retained earnings __@ti2 need the whole year__
bridge h=340 $
- @y0 (start) January 1 | 180,000
- @y1 (green) Net income | +120,000
- @y2 Dividends | -30,000
- @y3 (total) December 31 | 270,000
--- @eq
# Each number goes __@ti1 into its own column__
table Changes in equity | Common stock | Retained earnings | Accumulated OCI | Total
- @e1 January 1 | @e1 $140,000 | @e1b $180,000 | @e1b $0 | @e1c $320,000
- @e2 Net income | | @e2b __@e2b+0.2* 120,000__ | | @e2b 120,000
- @e3 OCI | | | @e3b __@e3b+0.2* 6,000__ | @e3b 6,000
- @e4 Dividends | | @e4b __@e4b+0.2* (30,000)__ | | @e4b (30,000)
- @e5 (double) December 31 | @e5 $140,000 | @e5b $270,000 | @e5c $6,000 | ((@e5d $416,000))
```

Remember that the trial balance has retained earnings from January 1, [y0] $180,000. So you have to [ti2] bring them up to date. [y1] Add net income, $120,000. [y2] Take out the dividends, $30,000. [y3] At the end of the year, they're $270,000. [eq] Now do that for all of equity. In the statement of changes in equity, [ti1] each part has its own column. [e1] On January 1, [e1b] [e1c] the total was $320,000. [e2] Net income goes [e2b] under retained earnings. [e3] The gain on the bonds goes [e3b] under accumulated OCI, $6,000. [e4] The dividends come [e4b] out of retained earnings. [e5] Common stock hasn't changed, [e5b] retained earnings are $270,000, [e5c] accumulated OCI is $6,000, [e5d] and total equity is $416,000.

## The balance sheet (sheet)

```screen
strip done 3 @as $416,000
strip 4
# Now __@ti1 what Polar Roasters Inc. has__
statement Polar Roasters Inc. ;; Assets, December 31, Year 2 | Amount
- @s1 Cash | $120,000
- @s2 Accounts receivable | 140,000
- @s3 Inventory | 150,000
- @s4 (double) __@s4b* Total current assets__ | ((@s4c=black $410,000))
--- @as2
# Add the assets __@ti4 that it keeps longer__
statement Polar Roasters Inc. ;; Assets, December 31, Year 2 | Amount
- @s8 Total current assets | $410,000
- @s5 Bonds, __@s5b at fair value__ | 58,000
- @s6 Equipment, __@s6b $350,000 - $100,000__ | 250,000
- @s7 (double) __@s7b* Total assets__ | ((@s7c $718,000))
--- @ln
# The bank loan goes __@ti2 in two places__
[left 34]
image loan 1:1 w=440
[right]
stack max=160000 It owes the bank $160,000
- @l1 green 40000 __@l1b $40,000__ ;; Current
- @l2 gray 120000 __@l2b $120,000__ ;; Noncurrent
text @l3 The part that is due in the next year is __@l3b* current__
--- @le
# What is due __@ti5 in the next year__
statement Polar Roasters Inc. ;; Current Liabilities, December 31, Year 2 | Amount
- @k0 Accounts payable | $90,000
- @k1 Wages payable | 10,000
- @k1b Income taxes payable | 40,000
- @k2 Bank loan, current part | 40,000
- @k3 (double) __@k3b* Total current liabilities__ | ((@k3c=black $180,000))
--- @le2
# It adds up to __@ti3 the same total__
statement Polar Roasters Inc. ;; Liabilities and Equity, December 31, Year 2 | Amount
- @k8 Total current liabilities | $180,000
- @k4 Bank loan, the rest | 120,000
- @k5 Deferred tax liability | 2,000
- @k6 Equity, __@k6b* from the last statement__ | 416,000
- @k7 (double) __@k7b* Total__ | ((@k7c $718,000))
```

[as] Next is the balance sheet, and it starts with [ti1] what Polar has. [s1] Cash is $120,000, [s2] receivables are $140,000, [s3] and inventory is $150,000. [s4] Together, [s4b] current assets are [s4c] $410,000. [as2] [s8] To those, add the assets that Polar [ti4] keeps for longer. [s5] The bonds are at [s5b] their fair value, what they're worth now, $58,000. [s6] And the equipment cost $350,000, [s6b] less $100,000 of depreciation so far. That's $250,000. [s7] [s7b] Total assets are [s7c] $718,000. [ln] One liability needs a second look. Polar still owes the bank $160,000, and that goes [ti2] in two places. [l1] It has to pay [l1b] $40,000 of it in the next year, [l3] so that part is [l3b] current. [l2] The other [l2b] $120,000 is noncurrent. [le] So what does Polar have to pay [ti5] in the next year? [k0] It owes its suppliers $90,000, [k1] its staff $10,000, [k1b] and the tax office $40,000. [k2] Add the current part of the loan, $40,000. [k3] [k3b] Current liabilities are [k3c] $180,000. [le2] [k8] Under those goes what's due later: [k4] the rest of the loan, $120,000, [k5] and the $2,000 of deferred tax on the bonds. [k6] The equity comes straight [k6b] from the statement you just made, $416,000. [k7] And it adds up to [k7c] $718,000, [k7b] [ti3] the same as total assets. So it balances.

## The cash flows (cash)

```screen
strip done 4 @ch $718,000
strip 5
# Put last year's balances __@ti1 next to this year's__
table December 31 | Year 1 | Year 2 | Change
- @q1 Receivables | $110,000 | $140,000 | __@q1b +$30,000__
- @q2 Inventory | 130,000 | 150,000 | __@q2b +20,000__
- @q3 Accounts payable | 70,000 | 90,000 | __@q3b +20,000__
- @q4 Wages payable | 0 | 10,000 | __@q4b +10,000__
- @q5 Income taxes payable | 20,000 | 40,000 | __@q5b +20,000__
--- @op
# From net income to __@ti2 operating cash__
table Operating activities | Amount
- @r1 Net income | $120,000
- @r2 Depreciation, __@r2b which used no cash__ | 20,000
- @r3 Receivables and inventory __@r3b went up__ | (50,000)
- @r4 Payables __@r4b went up__ | 50,000
- @r5 (double) Cash from operating activities | ((@r5b $140,000))
--- @rs
# The rest of the cash went __@ti3 to three places__
cards h=230
- @v1 ![factory-machine] Investing ;; New equipment: // __@v1b $50,000__
- @v2 ![loan] Financing ;; Paid back to the bank: // __@v2b $40,000__
- @v3 ![shareholders] Financing ;; Dividends: // __@v3b $30,000__
--- @br
# It ends at the cash __@ti4 on the balance sheet__
bridge h=350 $
- @b0 (start) January 1 | 100,000
- @b1 (green) Operating | +140,000
- @b2 Investing | -50,000
- @b3 Financing | -70,000
- @b4 (total) December 31 | 120,000
--- @pd
# A note shows the tax __@ti5 that was paid__
tacct Income taxes payable
- @n1 right January 1 | 20,000
- @n2 right Tax for Year 2 | 40,000
- @n3 left __@n3b* Paid__ | ((@n3c 20,000))
- @n4 right (total) December 31 | 40,000
```

[ch] The last statement is cash flows. For this one, you also need last year's balance sheet, so put [ti1] the two next to each other. [q1] Receivables went up by [q1b] $30,000, [q2] and inventory by [q2b] $20,000. [q3] What Polar owes its suppliers went up by [q3b] $20,000, [q4] wages payable by [q4b] $10,000, [q5] and taxes payable by [q5b] $20,000. [op] Now go from net income to [ti2] operating cash. [r1] Start with the $120,000. [r2] Add back the $20,000 of depreciation, [r2b] which used no cash. [r3] Receivables and inventory [r3b] went up by $50,000, and that ties up cash, so subtract it. [r4] The three payables [r4b] went up by $50,000, too. Those bills aren't paid yet, so add it. [r5] Operating cash is [r5b] $140,000. [rs] The rest went [ti3] to three places. [v1] Polar bought [v1b] $50,000 of new equipment. That's investing. [v2] It paid the bank back [v2b] $40,000, [v3] and it paid [v3b] $30,000 of dividends. Those are both financing. [br] So cash started at [b0] $100,000. [b1] Operations added $140,000, [b2] investing took $50,000, [b3] and financing took $70,000. [b4] It ends at $120,000, and that has to be the cash [ti4] on the balance sheet. [pd] You also have to disclose the interest and the income tax [ti5] that were paid. [n1] Polar owed $20,000 of tax on January 1. [n2] The tax for this year added $40,000. [n4] It still owes $40,000, [n3] so it must have [n3b] paid [n3c] $20,000.

## When it doesn't balance (tie)

```screen
strip done 5 @lk $120,000
# First, check __@ti1 these four links__
table The number | It starts here | It has to match here
- @m1 Net income, __@m1b $120,000__ | Income statement | Equity, and cash flows
- @m2 OCI, __@m2b $6,000__ | Comprehensive income | Accumulated OCI
- @m3 Equity, __@m3b $416,000__ | Changes in equity | Balance sheet
- @m4 Cash, __@m4b $120,000__ | Cash flows | Balance sheet
--- @g1
strip off
# Then look at __@ti2 the size of the gap__
[left 36]
image magnifier 1:1 w=440
[right]
table A draft with a mistake | Amount
- @f1 Total assets | $738,000
- @f2 Liabilities and equity | 718,000
- @f3 (double) The gap | ((@f3b=black $20,000))
text @f4 Depreciation is $20,000. It was an expense, // but __@f4b=yellow nobody took it off the equipment__
--- @g2
# The gap may be __@ti3 twice the mistake__
table Another draft | Amount
- @x1 Cash, on the cash flow statement | $180,000
- @x2 Cash, on the balance sheet | 120,000
- @x3 (double) The gap | ((@x3b=black $60,000))
text @x4 Half of it is $30,000: the rise in receivables // was __@x4b=yellow added, and not subtracted__
--- @g3
# A set can balance __@ti4=yellow and still be wrong__
table The $40,000 paid to the bank | Right section | Wrong section
- @y1 Investing took | $50,000 | @y5 __@y5+0.2=yellow $90,000__
- @y2 Financing took | 70,000 | @y6 __@y6+0.2=yellow 30,000__
- @y3 (double) Together | ((@y3b=black $120,000)) | @y7 ((@y7+0.3=black $120,000))
text @y8 So check __@y8b each section__, and not only the total
```

[lk] What if your set doesn't balance? First, check [ti1] these four links. [m1] Net income, [m1b] $120,000, has to be the same in equity and in the cash flows. [m2] OCI, [m2b] $6,000, goes to accumulated OCI. [m3] Total equity, [m3b] $416,000, [m4] and cash, [m4b] $120,000, both have to match the balance sheet. [g1] If something's still off, look at [ti2] the size of the gap. [f1] Say total assets come to $738,000, [f2] and the other side is $718,000. [f3] The gap is [f3b] $20,000. Which number in the set is $20,000? [f4] Depreciation is. It went on the income statement, [f4b] but nobody took it off the equipment. [g2] And sometimes the gap is [ti3] twice the mistake. [x1] Say your cash flow statement ends at $180,000, [x2] but the balance sheet has $120,000. [x3] The gap is [x3b] $60,000. Take half, and that's $30,000. [x4] It's the rise in receivables. It was [x4b] added, when it should've been subtracted. [g3] And be careful. A set can balance [ti4] and still be wrong. [y1] You saw that investing took $50,000, [y2] and financing took $70,000. [y3] Together, that's [y3b] $120,000. Now say you put the bank repayment under investing. [y5] Then investing is $90,000, [y6] and financing is only $30,000. [y7] Together, it's still $120,000. Cash ends at the right number, and two sections are wrong. [y8] So check [y8b] each section, and not only the total.

## The whole thing on one screen (recap)

```screen
# From one trial balance to every statement
recap
- @z1 :sliders-horizontal: Adjust first | @z1 Make the missing entries, with __@zz1* tax last__
- @z2 :trending-up: Income | @z2 Net income, and then __@zz2* OCI after tax__
- @z3 :users: Equity | @z3 Each number in __@zz3* its own column__
- @z4 :scale: Balance sheet | @z4 Takes __@zz4* equity__ from the page before
- @z5 :banknote: Cash flows | @z5 Ends at __@zz5* the cash on the balance sheet__
- @z6 :search: A gap | @z6 Look for its size, __@zz6* or half of it__
```

Here's the whole set on one screen. [z1] Make the missing entries first, and do [zz1] the tax last. [z2] Build the income statement, and then add [zz2] OCI, after its tax. [z3] In the statement of changes in equity, each number goes in [zz3] its own column. [z4] The balance sheet takes [zz4] its equity from there. [z5] The cash flow statement has to end at [zz5] the cash on the balance sheet. [z6] And if there's a gap, look for a number of that size, [zz6] or half of it.

## Where to go next (outro)

[links] That's a full set of statements, from one trial balance. [next] In the next video, we'll stay with the balance sheet, and see what makes something current or noncurrent. [date] Take a break first, if you need one.
