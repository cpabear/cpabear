---
number: 11.4
title: Find the differences // in a trial balance
subtitle: What moved, what the money bought, and one list at the end
bear: camera
voice: Gillian
spoken: shine
---

## What did the money buy? (hook)

```screen
# The accounts __@bt0 hide the differences__
[left 38]
image ledger 1:1 w=480
[right]
big @bt A __@bt2 trial balance__ lists every account, // with its balance
list plain
- @bt3 Somewhere in it are __@bt4* the book-tax differences__
- @bt5 The books and the return count them differently
- @bt6 No account is called __@bt7=yellow* "difference"__
--- @cd
# Parties around __@ti1 the Kentucky Derby__
logo churchill-downs
[left 38]
image horse-gala 1:1 w=480
[right]
table For __@gs invited guests__ | Cost
- @p1 Around the 1994 race | ((@p1b $131,875))
- @p2 Around the 1995 race | ((@p2b $93,374))
text @p3 Deducted: __@p3b* all of it__, as part of the show
--- @irs
# The IRS asked __@ti2 what the money bought__
logo churchill-downs
big @q1 It is "in the horse racing business, // __@q2=line not the business of throwing parties__."
list plain
- @h1 So this was __@h2=yellow* entertainment__
- @h3 Under the law then, __@h4* half__ was deductible
- @h5 Today, entertainment is __@h6=yellow* usually not deductible__
- @nm The account's name settles nothing. __@nm2* What the money bought__ does.
small Churchill Downs, Inc. v. Commissioner, 6th Cir., 2002
```

[bt] A trial balance is [bt2] a list of every account that a company has, with its balance. [bt3] Somewhere in that list are [bt4] the book-tax differences, [bt5] the items that the books count in one way, and the tax return in another. [bt6] But no account is called [bt7] "difference," so [bt0] you have to find them. [cd] Here's one that was hard to see. Churchill Downs runs [ti1] the Kentucky Derby, and around the race, it held parties for [gs] invited guests. [p1] In 1994, they cost [p1b] $131,875, [p2] and in 1995, [p2b] $93,374. [p3] The company deducted [p3b] all of it, because parties, it said, were part of the show. [irs] The IRS asked [ti2] what the money had bought. [q1] It said that the company was "in the horse racing business, [q2] not the business of throwing parties." [h1] So this was [h2] entertainment. [h3] In 2002, an appeals court agreed, and under the law then, only [h4] half was deductible. [h5] Today, entertainment [h6] usually isn't deductible at all. [nm] So the name of an account doesn't settle anything. [nm2] What the money bought does. [title] In this video, nobody gives us a list of differences. We'll [tb] read a trial balance from the top, and stop at the accounts that matter: [move] balances that moved, [dep] depreciation, [early] and money that came early. We'll open the invoices for [meals] parties and tickets, [fines] and for fines and insurance. Then come [bonds] the city bonds, and [loss] two accounts that are easy to miss. And at the end, [list] we'll make the list, and check it.

## Read it from the top (tb)

```screen
# Sun Bear Inc. __@ti1 builds saunas__
[left 38]
image sauna 1:1 w=480
[right]
big @sb 2026, before federal income tax: // __@sb2 $189,000__ on the books
list plain
- @j1 __@j1b* No difference__, so go on
- @j2 __@j2b* Permanent__, or __@j2c* temporary__
- @j3 And __@j3b* how much__
--- @bs
# On the balance sheet, __@ti2 stop four times__
table tight Sun Bear Inc., December 31, 2026 | Balance
- @c1 Cash, receivables, and inventory | $410,000
- @c2 Allowance for bad debts | ((@c2b -$14,000))
- @c3 Equipment, net | 240,000
- @c4 City bonds | ((@c4b 200,000))
- @c5 Warranty liability | ((@c5b -28,000))
- @c5c Deferred revenue | ((@c5d -30,000))
- @c6 Loans | ((@c6b=black -480,000))
--- @ex
# On the income statement, __@ti3 the big ones are quiet__
[left 44]
table tight No difference | 2026
- @x1 Sales and service | $1,500,000
- @x1b Cost of sales | -800,000
- @x1c Wages and rent | -368,000
[right]
table tight Look inside | 2026
- @x2 Interest income | $9,000
- @x3 Bad debts | -12,000
- @x3b Warranty | -23,000
- @x3c Depreciation | -40,000
- @x4 Meals and entertainment | -18,000
- @x4b Penalties | -9,000
- @x4c Insurance | -14,000
- @x5 Interest | -24,000
```

Sun Bear Inc. [ti1] builds saunas. [sb] In 2026, its books show [sb2] $189,000 of income before federal income tax. At every account, we decide one of three things. [j1] There's [j1b] no difference, so we go on. [j2] Or there's one, and it's [j2b] permanent, or [j2c] temporary. [j3] Then we need [j3b] the amount. [bs] Start with the balance sheet, because it often has the clue. We'll [ti2] stop four times. [c1] Cash, receivables, and inventory are the same on both sides here. [c2] But an allowance is [c2b] an estimate, so stop. [c3] We'll come back to equipment with its depreciation. [c4] [c4b] City bonds pay interest that isn't taxed, so remember them. [c5] A warranty liability is [c5b] another estimate. [c5c] And deferred revenue is [c5d] money that came in early. [c6] We'll need [c6b] the loans too, for their interest. [ex] Now the income statement. [x1] The biggest accounts are sales, [x1b] cost of sales, [x1c] and wages and rent, and [ti3] they're the same on both sides. Look at the small ones: [x2] interest income, [x3] bad debts, [x3b] warranty, [x3c] depreciation, [x4] meals, [x4b] penalties, [x4c] insurance, and [x5] interest. Two more are waiting at the bottom, and we'll come to those last.

## Balances that moved (move)

```screen
# An allowance is __@ti1 deducted too soon__
[left 38]
image invoice 1:1 w=440
[right]
table Allowance for bad debts | Amount
- @a1 January 1 | ((@a1b=black $9,000))
- @a2 December 31 | ((@a2b=black $14,000))
- (total) @a3 It grew | __@a3b +$5,000__
text @a4 Add __@a4b* the growth__, not the balance
--- @wa
# The warranty works __@ti2 the same way__
[left 38]
image sauna-heater 1:1 w=480
[right]
table Warranty liability | Amount
- @w1 January 1 | ((@w1b=black $20,000))
- @w2 December 31 | ((@w2b=black $28,000))
- (total) @w3 It grew | __@w3b +$8,000__
--- @ck
# The expense accounts __@ti3 agree__
table In 2026 | Bad debts | Warranty
- @k1 Expense on the books | ((@k1b $12,000)) | @k4 ((@k4b $23,000))
- @k2 What really happened | ((@k2b $7,000)) ;; written off | @k5 ((@k5b $15,000)) ;; paid for repairs
- (total) @k3 Add back, line 5 | @k3 __@k3b $5,000__ | @k6 __@k6b $8,000__
text @k7 Both are __@k7b* temporary__
```

[a1] The allowance for bad debts was [a1b] $9,000 on January 1. [a2] On December 31, it's [a2b] $14,000. [a3] It grew by [a3b] $5,000. That growth is expense that [ti1] the books took this year, before any customer really failed to pay. The return waits for that. [a4] So add back [a4b] the growth, and not the whole balance. [wa] The warranty works [ti2] the same way. The return deducts repairs only when Sun Bear makes them. [w1] The liability went from [w1b] $20,000 [w2] to [w2b] $28,000, [w3] so add back [w3b] $8,000. [ck] Then look down at the expense accounts, because [ti3] they should agree. [k1] The books had [k1b] $12,000 of bad debts, [k2] and wrote off [k2b] $7,000. [k3] That's [k3b] $5,000 again. [k4] They had [k4b] $23,000 of warranty expense, [k5] and paid [k5b] $15,000. [k6] So that's [k6b] $8,000. [k7] Both are [k7b] temporary. When a balance like this one shrinks, take the change away.

## Depreciation has two reports (dep)

```screen
# The trial balance shows __@ti1 only one side__
[left 38]
image sauna-builder 1:1 w=480
[right]
doc Tax depreciation report ;; Sun Bear Inc., 2026
- @d1 Saws and presses | __@d1b $70,000__
- @d2 Delivery trucks | __@d2b 25,000__
- (total) @d3 Deducted on the return | ((@d3b $95,000))
--- @dc
# Take away __@ti2 the extra__
columns h=330 $
- @e1 gray On the books | ((@e1b=black 40000))
- @e2 green On the return | ((@e2b 95000))
text @e3 Line 8, take away __@e3b $55,000__. It is __@e3c* temporary__.
```

Next is depreciation. The trial balance has [ti1] only the books' number, so ask for the other report. [d1] The tax depreciation report has [d1b] $70,000 for the saws and presses, [d2] and [d2b] $25,000 for the trucks. [d3] That's [d3b] $95,000. [dc] The books have [e1] [e1b] $40,000. [e2] The return deducts [e2b] more, so [ti2] take away the extra. [e3] That's [e3b] $55,000, on line 8. It's [e3c] temporary, because the machines cost the same on both sides.

## When did the money come in? (early)

```screen
# Two-year plans, __@ti1 paid at the start__
[left 38]
image calendar 1:1 w=440
[right]
big @de Deferred revenue: ((@de2=black $30,000)) // __@wh When did the money come in?__
table Service plans | Sold for
- @s1 July 1, 2025 | ((@s1b $24,000))
- @s2 July 1, 2026 | ((@s2b $32,000))
text @s3 The return can wait __@s3b* one year at most__
--- @o0
# The plans from 2025: __@ti2 the year is up__
stack max=24000 On the books
- @o1 gray 6000 ((@o1b=black $6,000)) ;; 2025
- @o2 green 12000 ((@o2b $12,000)) ;; 2026
- @o4 gray 6000 ((@o4b=black $6,000)) ;; 2027
stack max=24000 On the return
- @o1 gray 6000 $6,000 ;; 2025
- @o3 green 18000 ((@o3b $18,000)) ;; 2026
text @o5 Line 4, add __@o5b $6,000__
--- @n0
# The plans from 2026: __@ti3 no difference yet__
table Sold for $32,000 | 2026
- @n1 On the books: 6 months of 24 | ((@n1b $8,000))
- @n2 On the return: the same | ((@n2b $8,000))
- (total) @n3 Difference | __@n3b=yellow 0__
text @n4 Deferred revenue holds __@n4b=yellow $30,000__, // but only __@n4c* $6,000__ of it is a difference
--- @aa
# Where the rule comes from: __@ti4 a year of dues__
logo aaa
[left 38]
image customer-cards 1:1 w=440
[right]
list plain
- @r1 Its books counted dues __@r1b* month by month__
- @r2 In 1961, the Supreme Court said: __@r2b=yellow* tax them when received__
- @r3 The law is easier now: __@r3b* a one-year wait__
small American Automobile Association v. United States, // U.S. Supreme Court, 1961
```

[de] Deferred revenue has [de2] $30,000 in it. Is all of that a difference? You can't tell from the balance, so ask [wh] when the money came in. Sun Bear sells service plans [ti1] that last two years. [s1] In July 2025, it sold some for [s1b] $24,000, [s2] and in July 2026, some more for [s2b] $32,000. [s3] For money like this, the return can wait [s3b] one year at most. [o0] Take the plans from 2025. That year, [o1] both sides counted [o1b] $6,000. [o2] In 2026, the books count another [o2b] $12,000. But for the return, [ti2] the year is up, so [o3] it counts all that's left, [o3b] $18,000. [o4] The books keep [o4b] $6,000 for 2027. [o5] So add [o5b] $6,000, on line 4. [n0] And the plans from 2026? [n1] The books count six months, [n1b] $8,000. [n2] The return does [n2b] the same, [n3] so the difference is [n3b] zero, [ti3] until next year. [n4] The account holds [n4b] $30,000, and only [n4c] $6,000 of it matters. [aa] This rule used to be stricter. AAA, the automobile club, collected [ti4] a year of dues from its members in advance. [r1] Its books counted them [r1b] month by month. [r2] In 1961, the Supreme Court said that for tax, [r2b] they counted when AAA received them. [r3] The law is easier now, with [r3b] that one-year wait.

## Three kinds of cost in one account (meals)

```screen
# Open the invoices for __@ti1 meals and entertainment__
buckets h=200
- @m1 ![customer-lunch] Dinners with customers
  - @m1 Paid: ((@m1b=black $8,000))
  - @m2 Deducted: __@m2b* half__
- @m3 ![hockey-tickets] Hockey tickets
  - @m3 Paid: ((@m3b=black $5,000))
  - @m4 Deducted: __@m4b=yellow* nothing__
- @m5 ![party] Holiday party for all
  - @m5 Paid: ((@m5b=black $5,000))
  - @m6 Deducted: __@m6b* all of it__
--- @ms
# Of $18,000, __@ti2 half comes back__
table Meals and entertainment | Paid | Deducted | Added back
- @t1 Dinners | $8,000 | $4,000 | ((@t1b $4,000))
- @t2 Tickets | 5,000 | 0 | ((@t2b 5,000))
- @t3 Party | 5,000 | 5,000 | ((@t3b=black 0))
- (total) @t4 Line 5 | 18,000 | 9,000 | __@t4b $9,000__
text @t5 Nobody ever deducts it, so it is __@t5b* permanent__
```

Now go down to the expenses. The first one to stop at is [ti1] meals and entertainment, $18,000. Open the invoices. [m1] There are dinners with customers, for [m1b] $8,000. [m2] The return deducts [m2b] half. [m3] There are hockey tickets for customers, for [m3b] $5,000. [m4] That's entertainment, so it deducts [m4b] nothing. [m5] And there's a holiday party, for [m5b] $5,000. It was for all the employees, [m6] so the return deducts [m6b] all of it. [ms] Add back [t1] [t1b] $4,000 for the dinners, [t2] [t2b] $5,000 for the tickets, [t3] and [t3b] nothing for the party. [t4] That's [t4b] $9,000, which happens to be [ti2] half of the account. [t5] It won't be deducted later, so it's [t5b] permanent.

## Who was paid, and why? (fines)

```screen
# Penalties: __@ti1 who was paid__?
[left 38]
image fine-notice 1:1 w=440
[right]
table Penalties, $9,000 | Paid
- @f1 To the city: no building permit | ((@f1b $2,000))
- @f2 To a customer: a late sauna | ((@f2b=black $7,000))
list plain
- @f3 A government, for __@f3b=yellow* breaking a law__: add back
- @f4 A customer, under __@f4b* a contract__: deduct it
--- @in
# Insurance: __@ti2 who gets the money__?
[left 38]
image boss 1:1 w=480
[right]
table Insurance, $14,000 | Paid
- @i1 Fire, on the workshop | ((@i1b=black $11,000))
- @i2 Life, on the president | ((@i2b $3,000))
text @i3 If she dies, __@i3b=yellow Sun Bear Inc. is paid__
text @i4 Add back __@i4b* $3,000__, for good
```

The next account is called penalties, with $9,000 in it. Ask [ti1] who was paid. [f1] [f1b] $2,000 went to the city, because Sun Bear put up a shed without a permit. [f2] The other [f2b] $7,000 went to a customer whose sauna came late. [f3] Money paid to a government for [f3b] breaking a law isn't deductible, so add that back. [f4] But the customer was paid under [f4b] a contract. That's a normal cost of doing business, so deduct it. [in] Insurance is similar, but here you ask [ti2] who gets the money. [i1] [i1b] $11,000 is fire insurance on the workshop. That's no difference. [i2] [i2b] $3,000 is life insurance on the president. [i3] If she dies, [i3b] Sun Bear itself gets the money, and nobody else does. [i4] So the premiums aren't deductible, and you add back [i4b] $3,000. Both of these are permanent.

## City bonds lead to two accounts (bonds)

```screen
# Do you remember __@ti1 the city bonds__?
[left 38]
image city-bond 1:1 w=460
[right]
table Interest income, $9,000 | Amount
- @b1 From the bank | ((@b1b=black $2,000))
- @b2 From the city bonds | ((@b2b $7,000))
text @b3 Line 7, take away __@b3b $7,000__
--- @lo
# What was __@ti2 each loan__ for?
[left 38]
image loan 1:1 w=460
[right]
table Interest expense, $24,000 | Amount
- @l1 Loan for the workshop | ((@l1b=black $20,000))
- @l2 Loan to buy the city bonds | ((@l2b $4,000))
text @l4 The bonds' interest is __@l4b=yellow* not taxed__. // Line 5, add back __@l3b* $4,000__.
--- @f5
# That was the last one __@ti3 for line 5__
table tight Expenses on the books, not on the return | Added back | Kind
- @u1 Bad debts, and warranty | $13,000 | __@u1b* Temporary__
- @u2 Dinners and tickets | 9,000 | Permanent
- @u3 City fine | 2,000 | Permanent
- @u4 Life insurance on the president | 3,000 | Permanent
- @u5 Interest on the loan for the bonds | 4,000 | Permanent
- (total) @u6 Line 5 | ((@u6b $31,000)) |
```

Do you remember [ti1] the city bonds on the balance sheet? They lead to two accounts. First, open interest income. [b1] [b1b] $2,000 came from the bank, and that's taxed. [b2] [b2b] $7,000 came from the city bonds, and that isn't. [b3] So take away [b3b] $7,000, on line 7. [lo] Then open interest expense, and ask [ti2] what each loan was for. [l1] [l1b] $20,000 is for the workshop, so it's deducted. [l2] But [l2b] $4,000 is on a loan that Sun Bear took to buy those bonds. [l4] The income [l4b] isn't taxed, so the return doesn't deduct the interest that paid for it. Add back [l3b] $4,000. Both are permanent. [f5] That was the last one [ti3] for line 5. [u1] The two estimates are [u1b] temporary. [u2] The dinners and tickets, [u3] the city fine, [u4] the life insurance, [u5] and this interest are all permanent. [u6] Line 5 is [u6b] $31,000.

## Two accounts that are easy to miss (loss)

```screen
# A loss, __@ti1 with no gain beside it__
[left 38]
image share-drop 1:1 w=440
[right]
big @s0 Lost __@s0b $12,000__ on shares
list plain
- @s3 It can be used only against __@s3b* capital gains__
- @s4 This year, Sun Bear Inc. __@s4b=yellow* has none__
- @s5 Line 3, add back __@s5b* $12,000__. It is __@s6* temporary__.
--- @fx
# The last expense is __@ti2 the tax itself__
[left 38]
image government 1:1 w=480
[right]
table | Amount
- @y1 Income before tax | $189,000
- @y2 Federal income tax | ((@y2b $42,000))
- (total) @y3 Net income | ((@y3b $147,000))
text @y4 Line 2, add back __@y4b $42,000__
```

Two accounts are left, and they don't look like differences at all. [s0] Sun Bear lost [s0b] $12,000 when it sold some shares. That's a real loss. [s3] But a corporation can use it only against [s3b] capital gains, [s4] and this year, Sun Bear [ti1] [s4b] has none. [s5] So add back [s5b] $12,000. It can be carried to another year, so it's [s6] temporary. [fx] And [ti2] the last expense is the federal income tax. [y1] We started before it, [y2] but the trial balance has [y2b] $42,000 of it, [y3] and net income is what's left, [y3b] $147,000. Schedule M-1 starts there. The tax isn't deductible, [y4] so add back [y4b] all of it.

## The list, and two checks (list)

```screen
# First, __@ti1 what we add back__
doc Schedule M-1 ;; Sun Bear Inc., 2026
- @z1 1. Net income on the books | @z1 __@z1b $147,000__
- @z2 2. Federal income tax | 42,000
- @z3 3. Capital loss, with no gains | 12,000
- @z4 4. Service plans from 2025 | 6,000
- @z5 5. Expenses on the books only | 31,000
- (total) @z6 6. Lines 1 to 5 | ((@z6b $238,000))
--- @t0
# Then, __@ti4 what we take away__
doc Schedule M-1 ;; Sun Bear Inc., 2026
- @t0 6. Lines 1 to 5 | $238,000
- @z7 7. Interest from the city bonds | (7,000)
- @z8 8. Depreciation | (55,000)
- (total) @z9 10. Taxable income | ((@z9b $176,000))
--- @c0
# First check: __@ti2 add it up a second way__
bridge h=400 $
- @g1 (start) Before tax | 189000
- @g2 Permanent | +11000
- @g3 Temporary | -24000
- @g4 (total) Taxable income | 176000
text @g5 The same __@g5b* $176,000__, so nothing was lost on the way
--- @c1
# Second check: __@ti3 test the tax__
table The tax on the books, __@vc2=yellow with no credits__ | Amount
- @v1 Income before tax | $189,000
- @v2 Permanent differences | +11,000
- (total) @v3 Together | ((@v3b $200,000))
- @v4 At 21% | ((@v4b $42,000))
text @v5 The same as on the trial balance. If not, // __@v5b=yellow* a permanent one might be missing__
```

Now put them on Schedule M-1. [z1] Start from net income, [z1b] $147,000, and [ti1] add. [z2] The federal tax goes on line 2, [z3] the capital loss on line 3, [z4] the service plans on line 4, [z5] and all of those expenses on line 5. [z6] That makes [z6b] $238,000. [t0] Then [ti4] take away. [z7] Line 7 takes off the interest from the city bonds, $7,000, because it isn't taxed. [z8] Line 8 takes off the extra depreciation on the return, $55,000. [z9] Taxable income is [z9b] $176,000. [c0] Now check it. First, [ti2] add it up a second way. [g1] Start from income before tax, $189,000. [g2] The permanent differences, without the tax, add $11,000. [g3] The temporary ones take away $24,000. [g4] And you're at [g5] [g5b] $176,000 again. [c1] Second, [ti3] test the tax on the books. With [vc2] no credits or other adjustments, and one tax rate, permanent differences change its total, and temporary ones don't. [v1] So take the $189,000, [v2] and add the permanent $11,000. [v3] That's [v3b] $200,000, [v4] and 21% of it is [v4b] $42,000. [v5] That's the tax on the trial balance. If it didn't match, [v5b] a permanent difference might be missing.

## On one screen (recap)

```screen
# Open __@ti1 the papers__, not only the ledger
recap
- @r1 :scale: Estimates | Add back __@r1b* the growth__ in the balance
- @r2 :calendar-clock: Deferred revenue | Ask __@r2b* when the money came in__
- @r3 :receipt: Meals, penalties, insurance | Ask __@r3b* what it bought, and who was paid__
- @r4 :landmark: City bonds | Check __@r4b* both interest accounts__
- @r5 :trending-down: Capital losses | __@r5b=yellow* No gains, no deduction__ this year
- @r6 :list-checks: The list | Add it up __@r6b* a second way__
```

So [ti1] open the papers, and not only the ledger. [r1] For estimates, add back [r1b] the growth in the balance. [r2] For deferred revenue, ask [r2b] when the money came in. [r3] For meals, penalties, and insurance, ask [r3b] what the money bought, and who was paid. [r4] If there are city bonds, check [r4b] both interest accounts. [r5] A capital loss with [r5b] no gains has no deduction this year. [r6] And when the list is done, add it up [r6b] a second way.

## Where to go next (outro)

[links] You started with a page of balances, and you ended with a list that you can trust. [next] In the next video, somebody else has filled in a Schedule M-1, and some of its lines are wrong. We'll find them, and fix them.
