---
number: 2.18
title: From a trial balance // to a balance sheet
subtitle: One long list, sorted into a statement that balances
bear: scale
voice: Gillian
spoken: shine
links: Balance Sheet: the chapter, practice questions, and a simulation
---

## The same accounts, two different totals (hook)

```screen
# A balance sheet is __@ti1* a trial balance, sorted__
[left 44]
image trial-balance-sorter 4:3 w=660
[right]
big @h1 A trial balance is __@h1b one long list__
list plain
- @h2 Every account in the books, // and __@h2b its balance__
- @h3 Debits in one column, // __@h3b credits__ in the other
--- @so
# The balance sheet puts each account __@so1 in a group__
[left 38]
image sorting 1:1 w=500
[right]
list plain
- @s1 What the company __@s1b owns__
- @s2 What it __@s2b owes__
- @s3 What is left __@s3b for its owners__
- @s4 Current, or __@s4b* noncurrent__
--- @gap
# Same company, same day, __@ga0=yellow two totals__
columns h=400 max=1400000 $
- @g1 Trial balance | ((@g1b=black 1319000))
- @g2 green Total assets | ((@g2b 1124000))
text @g3 The $195,000 between them __@g3b is not a mistake__
```

Before a company can show anybody a balance sheet, it has a trial balance. [h1] That's [h1b] one long list. [h2] It has every account in the books, with [h2b] its balance. [h3] Debits go in one column, and [h3b] credits go in the other. [ti1] A balance sheet is that same list, sorted. [so] You put each account [so1] in a group: [s1] what the company [s1b] owns, [s2] what it [s2b] owes, [s3] and what's left [s3b] for its owners. [s4] And you split them by time, into current, and [s4b] noncurrent. [gap] But here's something odd. [ga0] The two don't have the same total. [g1] This company's trial balance adds up to [g1b] $1,319,000. [g2] Its total assets are only [g2b] $1,124,000. [g3] And that [g3b] isn't a mistake. [title] In this video, we'll turn one trial balance into a balance sheet, and find out where the difference went. We'll look at [tb] the list, and at [pairs] four accounts that only lower another one. Then we'll build [ca] the current assets, [nca] the other assets, [cl] the current liabilities, [ncl] the long-term debt, and [eq] the owners' share. At the end, we'll ask [wc] what one due date can do.

## The list (tb)

```screen
# Panda Hardware Co. sells tools __@ti1 to small shops__
[left 38]
image hardware-shop 1:1 w=500
[right]
big @a1 It is __@a1b December 31, Year 2__
list plain
- @a2 This year's revenues and expenses // are __@a2b already closed__
- @a3 They are in __@a3b retained earnings__ now
- @a4 So every account left __@a4b* goes on the balance sheet__
--- @de
# Ten accounts have __@de0 a debit balance__
[left 50]
table Debits | Amount
- @d1 Cash | $100,000
- @d1+0.5 Restricted cash | 40,000
- @d1+1 Accounts receivable | 160,000
- @d1+1.5 Inventory | 210,000
- @d1+2 Prepaid insurance | 24,000
[right]
table Debits, continued | Amount
- @d2 Land | $150,000
- @d2+0.5 Building | 480,000
- @d2+1 Goodwill | 90,000
- @d3 __@d3b=yellow Discount on bonds payable__ | 15,000
- @d4 __@d4b=yellow Treasury stock__ | 50,000
[full]
text @d5 Total debits: __@d5b* $1,319,000__
--- @cr
# Nine more have __@cr0 a credit balance__
[left 50]
table Credits | Amount
- @c1 __@c1a=yellow Allowance for credit losses__ | $10,000
- @c1b __@c1c=yellow Accumulated depreciation__ | 120,000
- @c2 Accounts payable | 120,000
- @c2+0.8 Unearned revenue | 18,000
- @c2b Cash dividends payable | 22,000
[right]
table Credits, continued | Amount
- @c3 Note payable on demand | $40,000
- @c3b Installment note payable | 200,000
- @c3c Bonds payable | 300,000
- @c3d Deferred tax liability | 25,000
--- @cr2
# The last four are __@cs0 the owners' accounts__
[left 36]
image shareholders 1:1 w=460
[right]
table Credits, continued | Amount
- @c4 Common stock | $60,000
- @c4b Additional paid-in capital | 140,000
- @c4c Stock dividend distributable | 15,000
- @c4d Retained earnings | 249,000
- @c5 (total) Total credits | ((@c5b $1,319,000))
```

Panda Hardware Co. [ti1] sells tools to small shops. [a1] It's [a1b] December 31, Year 2. [a2] This year's revenues and expenses are [a2b] already closed, [a3] which means they've moved into [a3b] retained earnings. [a4] So every account still on the list [a4b] goes on the balance sheet. [de] Ten accounts have [de0] a debit balance. [d1] First come cash and the other things it'll use soon. [d2] Then its land, its building, and its goodwill. [d3] But look at the last two. [d3b] A discount on bonds [d4] and [d4b] treasury stock aren't assets, even with a debit balance. [d5] The debits come to [d5b] $1,319,000. [cr] Nine more have [cr0] a credit balance. [c1] The first two, [c1a] the allowance [c1b] and [c1c] accumulated depreciation, aren't debts at all. [c2] The next ones are. There are the everyday bills, [c2b] a dividend, [c3] a note to the bank, [c3b] a second note, [c3c] some bonds, [c3d] and a tax that comes later. Don't worry about the amounts yet, because we'll come back to each one. [cr2] And the last four are [cs0] the owners' accounts: [c4] their stock, [c4b] what they paid above its par value, [c4c] a stock dividend, [c4d] and the profit that the company has kept. [c5] The credits come to [c5b] $1,319,000, too.

## Four accounts that only lower another one (pairs)

```screen
# Four of them are __@ti1* contra accounts__
big @p0 A contra account is __@p0b taken off another account__
table Contra account | Taken off | Amount
- @p1 Allowance for credit losses | __@p1b Accounts receivable__ | $10,000
- @p2 Accumulated depreciation | __@p2b The building__ | 120,000
- @p3 Discount on bonds payable | __@p3b The bonds__ | 15,000
- @p4 Treasury stock | __@p4b Equity__ | 50,000
--- @br
# So you know total assets __@br0 before you start__
bridge h=440 min=900000 $
- @b1 (start) Total debits | 1319000
- @b2 Allowance and // depreciation | -130000
- @b3 Discount // on bonds | -15000
- @b4 Treasury // stock | -50000
- @b5 (total) Total assets | ((@b5b 1124000))
```

So four of them are special. They're called [ti1] contra accounts. [p0] A contra account never stands alone. It's [p0b] taken off another account. [p1] The allowance comes off [p1b] accounts receivable, for customers who may not pay. [p2] Accumulated depreciation comes off [p2b] the building. [p3] The discount comes off [p3b] the bonds. [p4] And treasury stock, the shares that Panda bought back, comes off [p4b] equity. [br] That explains the odd difference, and it tells you what total assets should be [br0] before you start. [b1] Begin with the total debits. [b2] Take off $130,000, because two of the credits lower assets. [b3] Take off the $15,000 discount, [b4] and the $50,000 of treasury stock. They're debits, but not assets. [b5] That leaves [b5b] $1,124,000. So that's the number to reach.

## What it will use within a year (ca)

```screen
# Is it used __@ti1* within one year__?
[left 38]
image calendar 1:1 w=460
[right]
list plain
- @q1 Panda Hardware Co. sells its tools // and collects the cash __@q1b in a few months__
- @q2 So the line is __@q2b* one year__
- @q2c If that took longer than a year, // the line would be __@q2d one operating cycle__
- @q3 Current assets come __@q3b cash first__, // then the next closest to cash
--- @re
# Some of its cash is __@re0=yellow not for spending__
cards h=230
- @r1 ![cash] __@r1+0.2 Cash__ ;; $100,000 in checking // __@r1b Current__
- @r2 ![warehouse-going-up] __@r2+0.2 Restricted cash__ ;; $40,000 to build a warehouse // __@r2b=yellow* Noncurrent__
--- @ar
# Customers owe $160,000, and __@ar0 not all will pay__
[left 34]
image invoice 1:1 w=430
[right]
stack max=160000 Accounts receivable: $160,000
- @ar1 green 150000 __@ar1b* $150,000__ ;; What it expects to collect
- @ar2 dark 10000 __@ar2b $10,000__ ;; Allowance
text @ar3 The balance sheet shows __@ar3b the net amount__
--- @ins
# One policy, __@in0 in two places__
[left 34]
image insurance 1:1 w=430
[right]
cap @i1 $24,000 paid for Year 3 and Year 4
blocks 24 ;; January, Year 3 | December, Year 4
- @i2 green 12
list plain
- @i2 __@i2b $12,000__ for Year 3: __@i2c current__
- @i3 __@i3b $12,000__ for Year 4: __@i3c* noncurrent__
--- @cat
# The current assets, __@ca0 added up__
statement Panda Hardware Co. ;; Current Assets, December 31, Year 2 | Amount
- @t1 Cash | $100,000
- @t2 Accounts receivable, __@t2b net of $10,000 allowance__ | 150,000
- @t3 Inventory | 210,000
- @t4 Prepaid insurance, __@t4b Year 3 only__ | 12,000
- @t5 (double) __@t5b=arrow Total current assets__ | ((@t5c $472,000))
```

For each asset, ask one question. Will Panda use it, or turn it into cash, [ti1] within one year? [q1] It sells its tools and collects the cash [q1b] in a few months, [q2] so the line is [q2b] one year. [q2c] If that took longer, the line would be [q2d] one full operating cycle. [q3] The list starts with [q3b] cash, then whatever's next closest to cash. [re] Panda has two cash accounts. [r1] The $100,000 in checking is [r1b] current. [r2] But $40,000 [re0] isn't for spending. It's set aside to build a warehouse, so it's [r2b] noncurrent, even if the building work starts soon. [ar] Customers owe Panda $160,000. [ar1] It expects to collect [ar1b] $150,000 of that. [ar0] Some of them won't pay, [ar2] and the allowance for that is [ar2b] $10,000. [ar3] So the balance sheet shows [ar3b] the net amount. [ins] Next, the insurance. [i1] Panda paid $24,000 for two years. [i2] Year 3 costs [i2b] $12,000, and that's [i2c] current. [i3] The other [i3b] $12,000 is for Year 4, so it's [i3c] noncurrent. One payment goes [in0] in two places. [cat] Now [ca0] add them up. [t1] Cash, $100,000. [t2] Accounts receivable, [t2b] net of the allowance, $150,000. [t3] Inventory, $210,000. [t4] And [t4b] one year of insurance, $12,000. [t5] So [t5b] total current assets are [t5c] $472,000.

## What it keeps for longer (nca)

```screen
# The building goes in __@ti1 at what is left of its cost__
[left 30]
image warehouse 1:1 w=400
[right]
stack max=480000 Cost of the building: $480,000
- @n1 gray 120000 __@n1b $120,000__ ;; Depreciated
- @n2 green 360000 __@n2b* $360,000__ ;; Goes on the balance sheet
text @n3 The land stays at $150,000: __@n3b land is never depreciated__
--- @gw
# Goodwill __@gw0* gets a line of its own__
[left 38]
image goodwill-goes-along 1:1 w=480
[right]
list plain
- @w1 Panda Hardware Co. once bought __@w1b a smaller rival__
- @w2 It paid $90,000 __@w2b more than // the rival's net assets were worth__
- @w3 That extra is __@w3b goodwill__
--- @nat
# Total assets are __@na0* the number we expected__
statement Panda Hardware Co. ;; Assets, December 31, Year 2 | Amount
- @u1 Total current assets | $472,000
- @u2 Land | 150,000
- @u3 Building, __@u3b net of depreciation__ | 360,000
- @u4 Goodwill | 90,000
- @u5 Restricted cash, __@u5b for the warehouse__ | 40,000
- @u6 Prepaid insurance, __@u6b Year 4__ | 12,000
- @u7 (double) __@u7b=arrow Total assets__ | ((@u7c $1,124,000))
```

Now the things it'll keep for longer. The building cost $480,000. [n1] So far, [n1b] $120,000 has been depreciated. [n2] So it goes on the balance sheet [ti1] at what's left of its cost, [n2b] $360,000. [n3] The land stays at $150,000, because [n3b] land is never depreciated. [gw] Then there's goodwill. [w1] Panda once bought [w1b] a smaller rival, [w2] and paid $90,000 [w2b] more than that company's net assets were worth. [w3] That extra is [w3b] goodwill, and it always [gw0] gets a line of its own. [nat] So start with [u1] the $472,000 of current assets. [u2] Add the land, [u3] the building, [u3b] net of its depreciation, [u4] and the goodwill. [u5] Then add the restricted cash, [u5b] the $40,000 for the warehouse, [u6] and [u6b] the second year of insurance. [u7] [u7b] Total assets are [u7c] $1,124,000. [na0] That's the number we expected.

## What it has to pay within a year (cl)

```screen
# Three debts it will __@ti1 settle soon__
cards h=230
- @e1 ![bills] __@e1+0.2 Accounts payable__ ;; $120,000 // Bills from __@e1b suppliers__
- @e2 ![tool-cabinet] __@e2+0.2 Unearned revenue__ ;; $18,000 // Paid for, and __@e2b not delivered__
- @e3 ![cash] __@e3+0.2 Cash dividends payable__ ;; $22,000 // Owed since the board // __@e3b declared them__
--- @dem
# The bank can ask for this one __@de1=yellow any day__
[left 38]
image call-loan 1:1 w=500
[right]
big @f1 A $40,000 note, __@f1b payable on demand__
list plain
- @f2 Panda Hardware Co. plans to pay it __@f2b in Year 4__
- @f3 But the bank __@f3b does not have to wait__
- @f4 So all of it is __@f4b* current__
--- @inst
# Only __@is0* the next payment__ is current
[left 34]
image loan 1:1 w=430
[right]
stack max=200000 Installment note: $200,000
- @g5 green 50000 __@g5b $50,000__ ;; Due in Year 3
- @g6 gray 150000 __@g6b $150,000__ ;; Due in Years 4, 5, and 6
list plain
- @g7 Call it __@g7b* the current portion of long-term debt__
--- @clt
# The current liabilities, __@cl0 added up__
statement Panda Hardware Co. ;; Current Liabilities, December 31, Year 2 | Amount
- @l1 Accounts payable | $120,000
- @l2 Unearned revenue | 18,000
- @l3 Cash dividends payable | 22,000
- @l4 Note payable __@l4b on demand__ | 40,000
- @l5 __@l5b Current portion__ of long-term debt | 50,000
- @l6 (double) __@l6b=arrow Total current liabilities__ | ((@l6c $250,000))
```

Now the other side: what Panda owes. Three debts are easy, because it'll [ti1] settle them soon. [e1] It owes [e1b] suppliers $120,000. [e2] It has $18,000 from customers for tools it [e2b] hasn't delivered yet. [e3] And it owes $22,000 of cash dividends. The company owes those from the day the board [e3b] declares them. [dem] The next one is a trap. [f1] It's a $40,000 note to the bank, [f1b] payable on demand. [f2] Panda plans to pay it [f2b] in Year 4. [f3] But the bank [f3b] doesn't have to wait. It can ask for the money [de1] any day, [f4] so all of it is [f4b] current. [inst] Then there's a $200,000 note, paid in four equal installments, one each June. [g5] The first [g5b] $50,000 is due in Year 3, so it's current. [g6] The other [g6b] $150,000 isn't. [is0] Only the next payment moves up, [g7] and it's called [g7b] the current portion of long-term debt. [clt] Now [cl0] add these up, too. [l1] The suppliers, $120,000. [l2] The customers, $18,000. [l3] The dividends, $22,000. [l4] The note [l4b] on demand, $40,000. [l5] And [l5b] the current portion, $50,000. [l6] [l6b] Current liabilities are [l6c] $250,000.

## What it owes later (ncl)

```screen
# Bonds go in at face value, __@ti1* less the discount__
[left 34]
image bond 1:1 w=440
[right]
eq @o1 $300,000 | @o2 - $15,000 | @o3 = ((@o3+0.3 $285,000))
list plain
- @o4 They are due __@o4b in Year 7__
- @o5 A discount is __@o5b a contra account__, not an asset
--- @nlt
# Deferred taxes are __@nl0* always noncurrent__
statement Panda Hardware Co. ;; Liabilities, December 31, Year 2 | Amount
- @v1 Total current liabilities | $250,000
- @v2 Installment note, __@v2b less current portion__ | 150,000
- @v3 Bonds payable, __@v3b net of discount__ | 285,000
- @v4 __@v4b Deferred tax liability__ | 25,000
- @v5 (double) __@v5b=arrow Total liabilities__ | ((@v5c $710,000))
```

That leaves what it owes later. [o1] The bonds have a face value of $300,000. [o2] Take off [ti1] the $15,000 discount, [o3] and they're reported at $285,000. [o4] They're due [o4b] in Year 7. [o5] Remember, the discount is [o5b] a contra account. Never list it with the assets, even though it's a debit. [nlt] So here are all the liabilities. [v1] The $250,000 that's current. [v2] The rest of the installment note, [v2b] $150,000. [v3] The bonds, [v3b] at $285,000. [v4] And [v4b] the deferred tax liability, $25,000. You don't ask when that one's due. [nl0] Deferred taxes are always noncurrent. [v5] [v5b] Total liabilities are [v5c] $710,000.

## What is left for the owners (eq)

```screen
# Two dividends, __@ti1 in two places__
buckets h=220
- @x1 ![cash] Cash dividend
  - @x2 Paid __@x2b in money__
  - @x3 __@x3b A current liability__
- @x4 ![paid-in-shares] Stock dividend
  - @x5 Paid __@x5b in new shares__
  - @x6 __@x6b* Stays in equity__
--- @ts
# A company __@ts0 cannot own itself__
[left 38]
image buy-back 1:1 w=480
[right]
big @ts1 Panda Hardware Co. bought back // __@ts1b some of its own shares__
list plain
- @ts2 They cost __@ts2b $50,000__
- @ts3 They are __@ts3b=yellow not an asset__
- @ts4 The cost __@ts4b* lowers equity__
--- @eqt
# Treasury stock __@eq0* comes off at the end__
statement Panda Hardware Co. ;; Stockholders' Equity, December 31, Year 2 | Amount
- @y1 Common stock | $60,000
- @y2 Additional paid-in capital | 140,000
- @y3 Stock dividend distributable | 15,000
- @y4 Retained earnings | 249,000
- @y5 __@y5b=yellow Less treasury stock__, at cost | (50,000)
- @y6 (double) __@y6b=arrow Total stockholders' equity__ | ((@y6c $414,000))
--- @bal
# And __@ba0* it balances__
stack max=1124000 Assets: $1,124,000
- @z1 green 472000 $472,000 ;; Current
- @z2 gray 652000 $652,000 ;; Noncurrent
stack max=1124000 Liabilities and equity: __@z5b $1,124,000__
- @z3 green 250000 $250,000 ;; Current
- @z4 gray 460000 $460,000 ;; Noncurrent
- @z5 dark 414000 $414,000 ;; Equity
```

The last group is equity. Panda declared two dividends, and they go [ti1] in two places. [x1] [x2] The cash dividend will be paid [x2b] in money, [x3] so it's [x3b] a current liability, as we saw. [x4] [x5] The stock dividend will be paid [x5b] in new shares. No money leaves the company, [x6] so it [x6b] stays in equity. Until Panda issues them, its account is called stock dividend distributable. [ts] And then there's treasury stock. [ts1] Panda bought back [ts1b] some of its own shares, [ts2] for [ts2b] $50,000. [ts0] But a company can't own itself, [ts3] so they're [ts3b] not an asset. [ts4] The cost [ts4b] lowers equity instead. [eqt] Here's the whole section. [y1] Common stock, $60,000. [y2] Additional paid-in capital, $140,000. [y3] The stock dividend, $15,000. [y4] Retained earnings, $249,000. [y5] Then [y5b] treasury stock, $50,000, [eq0] comes off at the end. [y6] [y6b] Total equity is [y6c] $414,000. [bal] Now put the two sides together. [z1] The assets are $472,000 [z2] and $652,000. [z3] On the other side, there's $250,000, [z4] then $460,000, [z5] then the owners' $414,000. Both sides come to [z5b] $1,124,000, [ba0] and it balances.

## What one due date can do (wc)

```screen
# Lenders look at __@ti1* working capital__
[left 36]
image working-capital-pipes 1:1 w=460
[right]
eq @j1 $472,000 | @j2 - $250,000 | @j3 = ((@j3+0.3 $222,000))
small @j1 Current assets, less current liabilities
eq @j4 $472,000 | @j4+0.5 ÷ $250,000 | @j5 = ((@j5+0.3 1.89))
small @j4 This one is __@j4b the current ratio__
--- @ei
# What if the bonds were due __@ei0=yellow in eight months__?
table Panda Hardware Co. | Due in Year 7 | Due in 8 months
- @k1 Total liabilities | $710,000 | @k1b $710,000
- @k2 Current liabilities | 250,000 | @k2b ((@k2c=black 535,000))
- @k3 Working capital | 222,000 | @k3b __@k3c=yellow* (63,000)__
- @k4 Current ratio | 1.89 | @k4b __@k4c=yellow* 0.88__
small @k2 The bonds would add __@k2+0.8 $285,000__ to current liabilities
--- @ex
# Two things would keep them __@ex0* noncurrent__
cards h=230
- @m1 ![locked-fund] __@m1+0.2 A sinking fund__ ;; Money __@m1b already set aside__ // to pay these bonds
- @m2 ![handshake] __@m2+0.2 Refinancing__ ;; @m2c A new long-term loan, agreed // __@m2b before the statements are issued__
```

So why does it matter which side of the line a debt is on? Because lenders look at [ti1] working capital. [j1] It's the current assets, $472,000, [j2] less the current liabilities, $250,000. [j3] That's $222,000. [j4] Divide one by the other, and you have [j4b] the current ratio, [j5] 1.89. [ei] Now change one fact. What if the bonds were due [ei0] in eight months? [k1] Panda would [k1b] owe exactly the same. [k2] But the $285,000 of bonds would be current, so current liabilities would be [k2b] [k2c] $535,000. [k3] Working capital would be [k3b] [k3c] negative $63,000. [k4] And the current ratio would fall [k4b] to [k4c] 0.88. [ex] Two things would keep those bonds [ex0] noncurrent. [m1] One is a sinking fund, which is money [m1b] already set aside, outside current assets, to pay them. [m2] The other is refinancing. Panda plans to pay the bonds off [m2c] with a new long-term loan. And it has that loan, or a firm agreement for it, [m2b] before the statements are issued.

## The whole thing on one screen (recap)

```screen
# From a trial balance to a balance sheet
recap
- @re1 :scissors: Contra accounts | @re1b Take each one __@re1c* off its partner__
- @re2 :coins: Current assets | @re2b Leave out __@re2c* cash for a building__
- @re3 :warehouse: Other assets | @re3b Goodwill __@re3c* on its own line__
- @re4 :clock: Current liabilities | @re4b The next installment, and __@re4c* any demand note__
- @re5 :file-text: Long-term debt | @re5b Bonds __@re5c* less their discount__
- @re6 :users: Equity | @re6b Add the stock dividend, __@re6c* take off treasury stock__
```

Here's the whole job on one screen. [re1] Find the contra accounts first, [re1b] and take each one [re1c] off its partner. [re2] In current assets, [re2b] leave out [re2c] cash that's waiting for a building. [re3] In the other assets, [re3b] goodwill goes [re3c] on its own line. [re4] In current liabilities, [re4b] put the next installment, and [re4c] any note payable on demand. [re5] Report bonds [re5b] at face value, [re5c] less their discount. [re6] And in equity, [re6b] add the stock dividend, and [re6c] take off the treasury stock.

## Where to go next (outro)

[links] So when a trial balance and a balance sheet don't have the same total, look for the contra accounts. [next] In the next video, we'll do the same for an income statement, and build it from a list of accounts, down to net income. [date] Work the numbers along with us.
