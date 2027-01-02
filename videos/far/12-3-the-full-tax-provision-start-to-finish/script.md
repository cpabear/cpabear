---
number: 12.3
title: The full tax provision, // start to finish
subtitle: One worksheet, and one entry
bear: knitting
voice: Gillian
spoken: shine
links: Accounting for Income Taxes: the chapter, practice questions, and simulations
---

## Two parts of one number (hook)

```screen
# Income tax expense __@ti1 has two parts__
buckets h=230
- @cu ![tax-return] __@cu+0.2 Current__
  - @cu2 Tax on __@cu3* this year's return__
- @de ![calendar] __@de+0.2 Deferred__
  - @de2 Tax that moved to or from __@de3* another year__
--- @ms
# At Microsoft, the deferred part __@ti2 took some away__
logo microsoft
bridge h=330 $
- @m1 (start) Current tax | ((@m1b=black 28.9))
- @m2 Deferred tax | __@m2b -7.1__
- @m3 (total) Tax expense | ((@m3b 21.8))
small In billions of dollars, for fiscal 2025. Rounded, from Microsoft's Form 10-K for fiscal 2026.
--- @mt
# A year later, it __@ti3 added a lot__
logo microsoft
bridge h=330 $
- @m4 (start) Current tax | ((@m4b=black 17.8))
- @m5 Deferred tax | __@m5b +14.4__
- @m6 (total) Tax expense | ((@m6b 32.2))
small In billions of dollars, for fiscal 2026. Rounded, from Microsoft's Form 10-K for that year.
```

The income tax expense on an income statement [ti1] has two parts. [cu] The current part [cu2] is the tax on [cu3] this year's return. [de] The deferred part [de2] is tax that moved to or from [de3] another year. The exam calls the whole thing the tax provision. [ms] Look at Microsoft. [m1] In fiscal 2025, its current tax was [m1b] $28.9 billion. [m2] The deferred part [ti2] took away [m2b] $7.1 billion, [m3] so the expense was [m3b] $21.8 billion. [mt] [m4] In the next year, the current tax was much lower, [m4b] $17.8 billion. [m5] But the deferred part [ti3] added [m5b] $14.4 billion, [m6] and the expense went up, to [m6b] $32.2 billion. So you can't look at only one part. [title] In this video, we'll work out both for one company. We'll meet [facts] its numbers, fill in [now later] a worksheet, and [balances] check it. Then we'll make [entry] the entry, see [paid] what the company still owes, and [shown] where it all goes in the statements. At the end, we'll change [newrate] the tax rate, and [split] move some of the tax to other lines.

## Canoes, bonds, and a warranty (facts)

```screen
# Bear Co. __@ti1 builds canoes__
[left 38]
image canoe-shop 1:1 w=500
[right]
big @f1 Year 3: ((@f1b $400,000)) before tax
list plain
- @f2 That is __@f2b on the books__
- @f3 The tax rate is __@f3b 21%__
--- @di
# The books and the return __@ti2 differ on three things__
cards h=230
- @d1 ![city-bond] __@d1+0.2 City bonds__ ;; __@d1b $20,000__ of tax-free // interest
- @d2 ![canoe-machine] __@d2+0.2 A machine__ ;; __@d2b $40,000__ more // depreciation on the return
- @d3 ![canoe-repair] __@d3+0.2 The warranty__ ;; __@d3b $15,000__ more // expense on the books
```

Bear [ti1] builds canoes. [f1] In Year 3, it earned [f1b] $400,000 before tax, [f2] and that's [f2b] on the books. [f3] The tax rate is [f3b] 21%. [di] But the books and the tax return [ti2] differ on three things. [d1] First, Bear owns some city bonds, and they paid [d1b] $20,000 of interest that's free of tax. [d2] Second, it has a machine that shapes the canoes. This year, the return took [d2b] $40,000 more depreciation than the books did. [d3] Third, it fixes any canoe that cracks. The books took off [d3b] $15,000 more for that than Bear really paid. That's all we need.

## The worksheet: this year's return (now)

```screen
# Start with __@ti1 this year's column__
[left 38]
image two-columns 1:1 w=500
[right]
big @a1 Two columns
list plain
- @a2 This year: __@a2b what the return shows__
- @a3 Later years: __@a3b what comes back__
--- @wk
# Taxable income is __@ti2 $355,000__
table Bear Co., Year 3 | This year
- @w1 Book income | $400,000
- @w2 Bond interest | @w2b (20,000)
- @w3 Extra depreciation | @w3b (40,000)
- @w4 Warranty | @w4b 15,000
- @w5 (double) Taxable income | ((@w5b $355,000))
--- @ct
# That gives you __@ti3 the current tax__
[left 38]
image tax-return 1:1 w=460
[right]
eq @w6 $355,000 | @w6+0.4 × 21% | @w6b = ((@w6b+0.3 $74,550))
list plain
- @w7 It uses __@w7b this year's rate__
- @w8 It goes on __@w8b this year's return__
```

You can do the whole problem on one worksheet, [a1] with two columns. [a2] One is for [a2b] this year, [a3] and one is for [a3b] whatever comes back later. Start with [ti1] this year's column. [wk] [w1] Book income is $400,000. [w2] The bond interest isn't taxed, so [w2b] subtract $20,000. [w3] The return took more depreciation, so [w3b] subtract $40,000. [w4] For the warranty, the books took off too much, so [w4b] add $15,000 back. [w5] That leaves taxable income of [w5b] [ti2] $355,000. [ct] [w6] At 21%, the tax is [w6b] $74,550, and that's [ti3] the current tax. [w7] Notice that it uses [w7b] this year's rate, [w8] because it goes on [w8b] this year's return. So we're half done.

## The worksheet: later years (later)

```screen
# For each line, ask __@ti1 what comes back__
table Bear Co., Year 3 | This year | Later years
- @l0 Bond interest | (20,000) | @l1 __@l1b=yellow Nothing__
- @l2 Extra depreciation | (40,000) | @l2a __@l2b 40,000__
- @l3 Warranty | 15,000 | @l3a __@l3b (15,000)__
- @l4 (double) More income later | | ((@l4b $25,000))
--- @dt
# That gives you __@ti4 the deferred tax__
[left 38]
image calendar 1:1 w=460
[right]
eq @l5 $25,000 | @l5+0.4 × 21% | @l5b = ((@l5b+0.3 $5,250))
list plain
- @l6 It uses the rate that is enacted // __@l6b* for the later years__
--- @to
# Add the two columns, and get __@ti2 the expense__
stack max=79800 Income tax expense: __@t0* $79,800__
- @t1 gray 74550 __@t1b $74,550__ ;; Current
- @t2 green 5250 __@t2b $5,250__ ;; Deferred
--- @ck
# A quick check: take out __@ti3 the permanent one__
eq @c1 $400,000 | @c2 - $20,000 | @c3 = ((@c3+0.4=black $380,000))
eq @c4 $380,000 | @c4+0.3 × 21% | @c5 = ((@c5+0.4 $79,800))
text @c6 This works while __@c6b* one rate covers every year__
```

Now the later column. For each line, ask [ti1] what comes back. [l0] For the bond interest, [l1] it's [l1b] nothing, because that difference is permanent. [l2] The extra depreciation was taken early, so later years will have less of it. [l2a] That's [l2b] $40,000 of income that comes back. [l3] The warranty goes the other way. Bear will pay for those repairs, and deduct them, [l3a] so it's [l3b] minus $15,000. [l4] Together, later years will have [l4b] $25,000 more income. [dt] [l5] Times 21%, that's [l5b] $5,250, and it's [ti4] the deferred tax. [l6] This time, the 21% is the rate that's enacted [l6b] for the later years. Here, it happens to be the same. [to] [t1] So take the current tax, [t1b] $74,550, [t2] add the deferred tax, [t2b] $5,250, [ti2] and the expense is [t0] $79,800. [ck] You can check it in ten seconds. Take book income, [c1] and [ti3] remove only the permanent difference. [c2] [c3] That's $380,000, [c4] and 21% of it [c5] is $79,800. [c6] It only works while [c6b] one rate covers every year. When it does, use it, because it catches a wrong sign right away.

## Check it with the balances (balances)

```screen
# A question may give you __@ti0 only the balances__
[left 38]
image ledger 1:1 w=460
[right]
big @o1 At the start of Year 3, and at the end
list plain
- @o2 Work out __@o2b each deferred tax__ at both dates
- @o3 Then look at __@o3b* the change__
--- @li
# The machine: the liability __@ti1 goes up by $8,400__
[left 38]
image canoe-machine 1:1 w=460
[right]
table Machine | Gap | At 21%
- @b1 Start of Year 3 | @b1a $60,000 | @b1b $12,600
- @b2 End of Year 3 | @b2a 100,000 | @b2b 21,000
- @b3 (double) The liability went up | $40,000 | ((@b3b $8,400))
--- @as
# The warranty: the asset __@ti2 goes up by $3,150__
[left 38]
image canoe-repair 1:1 w=460
[right]
table Warranty | Still to pay | At 21%
- @s1 Start of Year 3 | @s1a $20,000 | @s1b $4,200
- @s2 End of Year 3 | @s2a 35,000 | @s2b 7,350
- @s3 (double) The asset went up | $15,000 | ((@s3b $3,150))
--- @ne
# The liability grew more __@ti3 than the asset__
eq @n1 $8,400 | @n2 - $3,150 | @n3 = ((@n3+0.4 $5,250))
text @n4 The change in the liability, less the change in the asset, // is __@n4b* the deferred tax expense__
```

Some exam questions give you [ti0] only the balances, [o1] at the start of the year, and at the end. [o2] So work out [o2b] each deferred tax at both dates, [o3] and then look at [o3b] the change. [li] Start with the machine, and its liability. [b1] When Year 3 began, the depreciation gap was already [b1a] $60,000. At 21%, that's a liability of [b1b] $12,600. [b2] This year added $40,000, so now it's [b2a] $100,000, and the liability is [b2b] $21,000. [b3] So the liability [ti1] goes up by [b3b] $8,400. [as] Do the same for the warranty. [s1] Bear owed customers [s1a] $20,000 of repairs, so it had an asset of [s1b] $4,200. [s2] Now it's [s2a] $35,000, and [s2b] $7,350. [s3] So the asset [ti2] goes up by [s3b] $3,150. [ne] Now put them together. [n1] Take $8,400 for the liability, [n2] minus $3,150 [ti3] for the asset, [n3] and you're back at $5,250. [n4] So the change in the liability, less the change in the asset, is [n4b] the deferred tax expense.

## One entry, four lines (entry)

```screen
# The expense __@ti1 goes in last__
journal Bear Co., Year 3
- @e4 Dr __@e4+0.3* Income tax expense__ | 79,800
- @e3 Dr __@e3+0.3 Deferred tax asset__ | 3,150
- @e1 Cr __@e1+0.3 Income taxes payable__ | ((@e1b=black 74,550))
- @e2 Cr __@e2+0.3 Deferred tax liability__ | 8,400
--- @fd
# You can always find __@ti2 the missing line__
[left 38]
image calculator-tape 1:1 w=460
[right]
table The expense | Amount
- @e5 Income taxes payable | $74,550
- @e6 Plus the change in the liability | 8,400
- @e7 Less the change in the asset | (3,150)
- @e8 (double) Income tax expense | ((@e8b $79,800))
```

All of that goes into one entry, with four lines. [e1] Credit income taxes payable, because Bear owes the government [e1b] $74,550 for this year. [e2] Credit the deferred tax liability, because it went up by $8,400. [e3] Debit the deferred tax asset, because it went up by $3,150. [e4] Now, the expense [ti1] goes in last. Debit income tax expense for whatever makes the entry balance. [fd] So if a question gives you three of the lines, you can always find [ti2] the missing one. [e5] Take the tax payable, [e6] add the change in the liability, [e7] and subtract the change in the asset. [e8] That's [e8b] $79,800, again.

## What does Bear Co. still owe? (paid)

```screen
# Bear Co. paid __@ti0 four times__ during the year
[left 38]
image four-envelopes 1:1 w=500
[right]
big @p0 $15,000 each quarter
list plain
- @p00 That is __@p00b $60,000__ in all
- @p01 They are called __@p01b* estimated payments__
--- @pt
# Most of the tax is __@ti1 already paid__
tacct Income taxes payable
- @p2 right This year's tax | ((@p2b=black $74,550))
- @p1 left Paid during Year 3 | ((@p1b=black $60,000))
- @p3 right (total) Still owed | ((@p3b $14,550))
--- @re
# If Bear Co. paid too much, it is __@ti2 an asset__
table What if? | Paid | At year-end
- @r1 It paid too little | $60,000 | @r1b $14,550 payable
- @r2 It paid too much | 80,000 | @r2b __@r2b+0.2* $5,450 receivable__
text @r3 The expense is __@r3b $79,800__ either way
```

A company doesn't wait until the end of the year to pay. Bear paid the IRS [ti0] four times, [p0] $15,000 each quarter. [p00] That's [p00b] $60,000 in all, [p01] and they're called [p01b] estimated payments. [pt] So at the end of the year, [p2] its tax is [p2b] $74,550, [p1] but [p1b] $60,000 of it is [ti1] already paid. [p3] Bear still owes [p3b] $14,550. [re] Now change that one fact. [r1] It paid too little, so it has [r1b] a payable. [r2] What if it had paid $80,000? Then it paid too much, and the extra [r2b] $5,450 is a receivable, which is [ti2] an asset. [r3] The payments don't touch the expense. That's [r3b] $79,800 either way.

## Where the numbers go (shown)

```screen
# The income statement shows __@ti1 the expense__
statement Bear Co. ;; Income statement, Year 3 | Amount
- @i1 Income before tax | $400,000
- (label) Income tax expense
- @i2 > Current | 74,550
- @i3 > Deferred | 5,250
- @i4 (total) __@i4a Total income tax expense__ | ((@i4b 79,800))
- @i5 (double) Net income | $320,200
--- @bs
# The balance sheet shows __@ti2 one net number__
statement Bear Co. ;; Balance sheet, end of Year 3 | Amount
- (label) Current liabilities
- @g1 > __@g1+0.3 Income taxes payable__ | ((@g1b $14,550))
- (label) Noncurrent liabilities
- @g2 > Deferred tax liability, __@g2b* net__ | ((@g2c $13,650))
text @g3 $21,000 liability - $7,350 asset = __@g3b $13,650__
```

Here's where it all goes. [i1] The income statement starts at $400,000. [i2] The current and [i3] deferred parts add up to [i4a] [ti1] [i4] income tax expense of [i4b] $79,800, [i5] and that leaves net income of $320,200. [bs] On the balance sheet, [g1] the $14,550 that Bear [g1b] still owes is a current liability. Deferred taxes are always noncurrent, even if they reverse next year. [g2] And the liability and the asset are [g2b] netted, as long as they're for the same company, and the same tax authority. [g3] $21,000 minus $7,350 is [g3b] $13,650, [g2c] so there's just [ti2] one net number.

## What if Year 5 has a new rate? (newrate)

```screen
# Ask which year __@ti1 each part reverses in__
timeline pad=0 0..2
- @q1 year gray 0..1 Year 4: 21%
- @q2 year green 1..2 Year 5: __@q2b 25%__
- @q3 span row=2 gray 0..1 Machine: __@q3b $40,000__
- @q4 span row=2 green 1..2 Machine: __@q4b $60,000__
- @q5 span row=1 gray 0..1 Warranty: __@q5b $35,000__
text @q6 The new law was __@q6b* enacted in Year 3__
--- @nr
# Only the part in Year 5 __@ti2 gets the new rate__
table The liability, end of Year 3 | Reverses | Enacted rate | Tax
- @v1 In Year 4 | $40,000 | 21% | ((@v1b=black $8,400))
- @v2 In Year 5 | 60,000 | 25% | ((@v2b $15,000))
- @v3 (double) New balance | $100,000 | | ((@v3b $23,400))
text @v4 At 21% for all of it, it was $21,000, so this is __@v4b* $2,400 more__
--- @ex
# The extra $2,400 goes into __@ti3 this year's expense__
table Income tax expense | One rate | New rate
- @x1 Current | $74,550 | $74,550
- @x2 Deferred | 5,250 | @x2b ((@x2b+0.3 7,650))
- @x3 (double) Total | $79,800 | ((@x3b $82,200))
```

Now change the rate. [q6] Say that a new law was [q6b] enacted in Year 3. [q1] It leaves the rate at 21% for Year 4, [q2] and makes it [q2b] 25% for Year 5. Then you have to ask which year [ti1] each part reverses in. [q3] Of the machine's $100,000, [q3b] $40,000 reverses in Year 4, [q4] and [q4b] $60,000 in Year 5. [q5] The whole warranty, [q5b] $35,000, is paid in Year 4. [nr] So the asset doesn't change. For the liability, [v1] Year 4 is still at 21%, and that's [v1b] $8,400. [v2] But the part in Year 5 [ti2] gets the new rate. $60,000 times 25% is [v2b] $15,000. [v3] So the liability is [v3b] $23,400. [v4] Before, it was $21,000, so that's [v4b] $2,400 more. [ex] The extra $2,400 goes into [ti3] this year's expense. [x1] The current tax is the same, because Year 3's own rate didn't change. [x2] The deferred part is now [x2b] $7,650, [x3] and the total is [x3b] $82,200.

## Tax that belongs to another line (split)

```screen
# Bear Co. closes __@ti1 its canoe rentals__
[left 38]
image canoe-rental 1:1 w=460
[right]
table Discontinued operation | Amount
- @k1 Loss before tax | ($50,000)
- @k2 Tax saved, at 21% | @k2b 10,500
- @k3 (double) Loss, net of tax | ((@k3b ($39,500)))
--- @bt
# It gets __@ti3 a line of its own__
statement Bear Co. ;; The bottom of the income statement, Year 3 | Amount
- @y1 Income from continuing operations | $320,200
- @y2 Discontinued operations, __@y2b* net of tax__ | (39,500)
- @y3 (double) Net income | ((@y3b $280,700))
--- @af
# A gain that skips net income __@ti4 works the same way__
[left 38]
image bond 1:1 w=460
[right]
table Bonds, available for sale | Amount
- @z1 The gain | ((@z1b=black $30,000))
- @z2 Deferred tax, at 21% | @z2b (6,300)
- @z3 (double) In other comprehensive income | ((@z3b $23,700))
--- @fl
# Each item carries __@ti2 its own tax__
buckets h=200
- @h1 ![canoe-shop] Continuing operations
  - @h1b Their own tax: __@h1c $79,800__
- @h2 ![canoe-rental] Discontinued operations
  - @h2b Shown __@h2c* net of tax__
- @h3 ![bond] Other comprehensive income
  - @h3b Shown __@h3c* net of tax__
```

One last thing. Let's go back to 21%, and say that Bear also closed [ti1] its canoe rentals this year. [k1] They lost $50,000 before tax. [k2] That loss saves [k2b] $10,500 of tax. But the saving doesn't go into the tax expense that we just worked out. [k3] It stays with the loss, which becomes [k3b] $39,500. [bt] On the income statement, that gets [ti3] a line of its own. [y1] First, there's the $320,200 that we had before. [y2] Then the loss, [y2b] net of tax, [y3] and that leaves net income of [y3b] $280,700. [af] A gain that skips net income [ti4] works the same way. Say that Bear's available-for-sale bonds went up in value [z1] by [z1b] $30,000. [z2] The deferred tax on that is [z2b] $6,300. It doesn't go into income tax expense. [z3] Other comprehensive income just shows [z3b] $23,700. [fl] The name for all of this is intraperiod tax allocation. [h1] Continuing operations keep [h1b] their own tax, [h1c] $79,800. [h2] Discontinued operations [h2b] are shown [h2c] net of theirs. [h3] And so are the items [h3b] in other comprehensive income, [h3c] net of theirs. Everything carries [ti2] its own tax.

## On one screen (recap)

```screen
# From book income to __@ti1 the entry__
recap
- @r1 :receipt-text: Current | @r1b Taxable income, times __@r1c* this year's rate__
- @r2 :calendar-clock: Deferred | @r2b What comes back, times __@r2c* that year's rate__
- @r3 :scale: Check | @r3b Change in the liability, __@r3c* less change in the asset__
- @r4 :pencil: The entry | @r4b The expense __@r4c* goes in last__
- @r5 :wallet: Payable | @r5b Current tax, __@r5c* less what is paid__
- @r6 :layers: Other lines | @r6b Carry __@r6c* their own tax__
```

Here it is on one screen, from book income to [ti1] the entry. [r1] Current tax is [r1b] taxable income, times [r1c] this year's rate. [r2] Deferred tax is [r2b] what comes back later, times [r2c] that year's enacted rate. [r3] To check it, [r3b] take the change in the liability, [r3c] less the change in the asset. [r4] In the entry, [r4b] the expense [r4c] goes in last. [r5] What's payable is [r5b] the current tax, [r5c] less what's already paid. [r6] And the other lines [r6b] carry [r6c] their own tax.

## Where to go next (outro)

[links] So on the exam, draw the two columns first, and the rest will fall into place. [next] In the next video, we'll see what happens to a deferred tax asset when a company may never get to use it.
