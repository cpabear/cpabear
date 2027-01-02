---
number: 12.6
title: Four tax questions // about one year
subtitle: What is owed, what is saved, and what goes to expense
bear: star
voice: Reece
spoken: shine
links: Accounting for Income Taxes: the chapter, practice questions, and simulations
---

## One year, three tax numbers (hook)

```screen
# One year has __@ti1 three tax numbers__
cards h=230
- @a1 ![tax-return] __@a1+0.2 Current tax__ ;; The tax on // this year's return
- @a2 ![report] __@a2+0.2 Tax expense__ ;; What the income // statement shows
- @a3 ![cash] __@a3+0.2 Tax paid__ ;; The cash that // goes out
--- @al
# At Alphabet, Google's parent, __@ti2 no two were the same__
logo google
columns h=330 $
- @b1 Current tax | ((@b1b=black 18.4))
- @b2 Tax expense | ((@b2b 26.7))
- @b3 Tax paid | ((@b3b=black 21.5))
small In billions of dollars, for 2025. Rounded, from Alphabet's Form 10-K for 2025.
--- @wy
# They answer __@ti3 different questions__
table The question | The number
- @b4 How much tax is on this year's return? | __@b4b Current tax__
- @b5 What did this year's income cost in tax? | __@b5b* Tax expense__
- @b6 How much did it send to the government? | __@b6b Tax paid__
```

Income taxes give a company [ti1] three different numbers for the same year, and an exam question usually wants just one of them. [a1] There's the current tax, on this year's return. [a2] There's the tax expense, on the income statement. [a3] And there's the cash that the company pays. [al] Look at Alphabet, which owns Google. In 2025, [b1] its current tax was [b1b] $18.4 billion. [b2] Its tax expense was [b2b] $26.7 billion, because more tax was deferred to later years. [b3] And it paid [b3b] $21.5 billion in cash, some of it for other years. So [ti2] no two were the same, [wy] and that's normal, because they answer [ti3] different questions. [b4] How much tax is on this year's return? That's [b4b] the current tax. [b5] What did this year's income cost in tax? That's [b5b] the tax expense. [b6] And how much cash went to the government? That's [b6b] the tax paid. [title] In this video, we'll take one company and one year, and answer four questions out loud. [facts] First, the facts. Then, [owes] what does it still owe? [saved] What will it save later? [expense] What's its tax expense, [rate] and why isn't it 21%? [shown] We'll put it all in the statements. Then [investee] the last question, about a company that it partly owns, and [twist] two facts that change the answer.

## Pianos, trucks, and city bonds (facts)

```screen
# Polar Co. __@ti1 sells pianos__
[left 38]
image piano-store 1:1 w=520
[right]
big @f1 Year 2: __@f1b $500,000__ before tax
list plain
- @f2 That is __@f2b on the books__
- @f3 The tax rate is __@f3b 21%__, this year and later
--- @di
# The return __@ti2 differs__ in __@d3b three places__
cards h=230
- @d1 ![city-bond] __@d1+0.2 City bonds__ ;; __@d1b $20,000__ of tax-free // interest
- @d2 ![piano-truck] __@d2+0.2 Trucks__ ;; __@d2b $100,000__ more // depreciation on the return
- @d3 ![unpaid-piano] __@d3+0.2 Unpaid pianos__ ;; __@d4 Expense now__, // deducted when // __@d3c written off__
```

Polar [ti1] sells pianos. [f1] In Year 2, it earned [f1b] $500,000 before tax, [f2] and that's [f2b] on the books. [f3] The tax rate is [f3b] 21%, for this year and every later year. [di] But the tax return [ti2] differs in three places. [d1] First, that income has [d1b] $20,000 of interest from city bonds, and it's free of tax. [d2] Second, the return took [d2b] $100,000 more depreciation on the delivery trucks than the books did. [d3] And [d3b] third, some customers never pay for their pianos. The books take off [d4] that loss as soon as Polar expects it. The return waits until a debt is really [d3c] written off.

## What does it still owe? (owes)

```screen
# Polar Co. already paid __@ti0 $70,000__
[left 38]
image four-envelopes 1:1 w=460
[right]
big @g01 How much does it still owe the IRS?
list plain
- @g02 First, find __@g02b* taxable income__
- @g03 Then the tax, __@g03b less the payments__
--- @un
# Start with __@ti1 the unpaid pianos__
[left 38]
image unpaid-piano 1:1 w=460
[right]
table Year 2 | Amount
- @g1 Expense on the books | $50,000
- @g2 Written off on the return | @g2b (30,000)
- @g3 (double) Add back | ((@g3b $20,000))
--- @tx
# Taxable income is __@ti2 $400,000__
table Polar Co., Year 2 | Amount
- @h1 Book income | $500,000
- @h2 Bond interest | @h2b (20,000)
- @h3 Extra depreciation | @h3b (100,000)
- @h4 Unpaid pianos | @h4b 20,000
- @h5 (double) Taxable income | ((@h5b $400,000))
--- @ow
# It still owes __@ti3 $14,000__
tacct Income taxes payable
- @i1 right 21% of $400,000 | ((@i1b=black $84,000))
- @i2 left Paid during Year 2 | ((@i2b=black $70,000))
- @i3 right (total) Still owed | ((@i3b $14,000))
--- @t1
# Book income gives you __@ti4=yellow the wrong tax__
[left 38]
image ledger 1:1 w=460
[right]
eq @t2 $500,000 | @t2+0.4 × 21% | @t2+0.8 = $105,000
eq @t3 $105,000 | @t3+0.3 - $70,000 | @t4 = __@t4b=yellow $35,000__
text @t5 The government taxes __@t5b* taxable income__
```

Here's the first question. During the year, Polar already paid the IRS [ti0] $70,000. [g01] How much does it still owe? [g02] For that, you need its [g02b] taxable income, [g03] and then the tax, [g03b] less those payments. [un] Start with [ti1] the unpaid pianos, because they take one more step. [g1] The books took an expense of $50,000. [g2] But Polar really wrote off only [g2b] $30,000, and that's all the return can deduct. [g3] So the books took off too much, and you add back [g3b] $20,000. [tx] Now do the whole list. [h1] Start with $500,000. [h2] The bond interest isn't taxed, so [h2b] take it out. [h3] The trucks' extra depreciation is a deduction, so [h3b] take off $100,000. [h4] And add back [h4b] the $20,000. [h5] That's [h5b] [ti2] $400,000. [ow] [i1] At 21%, the current tax is [i1b] $84,000. [i2] Polar has paid [i2b] $70,000, [i3] so it still owes [i3b] [ti3] $14,000. [t1] A wrong answer to watch for [ti4] starts from book income. [t2] 21% of $500,000 is $105,000, [t3] and less the payments, [t4] that's [t4b] $35,000. But the government doesn't tax the books. [t5] It taxes [t5b] taxable income.

## What will it save later? (saved)

```screen
# The books and the return will __@ti0 meet later__
[left 38]
image unpaid-piano 1:1 w=460
[right]
big @j01 What will Polar Co. save on these?
list plain
- @j02 On the books: __@j02b already an expense__
- @j03 On the return: __@j03b* a deduction later__
--- @al
# First, find __@ti1 what is not deducted yet__
tacct Allowance for credit losses
- @j1 right Start of Year 2 | $40,000
- @j2 right Expense | $50,000
- @j3 left Written off | $30,000
- @j4 right (total) End of Year 2 | ((@j4b $60,000))
--- @as
# The asset is __@ti2 $12,600__
eq @k1 $60,000 | @k1+0.4 × 21% | @k2 = ((@k2+0.4 $12,600))
table What Polar Co. can save later | Allowance | At 21%
- @k3 Start of Year 2 | $40,000 | $8,400
- @k4 End of Year 2 | 60,000 | __@k4b* 12,600__
- @k5 (double) The asset went up | $20,000 | ((@k5b $4,200))
--- @wh
# Does it ask for the balance, or __@ti3 the change__?
[left 38]
image coin-band 1:1 w=500
[right]
list plain
- @k6 "At year-end": __@k6b all of it, $12,600__
- @k7 "For the year": __@k7b only what was added, $4,200__
```

The second question is [j01] what Polar will save later, on those unpaid pianos. [j02] On the books, the loss is [j02b] already an expense. [j03] On the return, it's [j03b] a deduction [ti0] later, and that's a deferred tax asset. So how large is it at the end of Year 2? [al] You need [ti1] everything that Polar hasn't deducted yet, and that's the balance in the allowance. [j1] It started at $40,000. [j2] The expense added $50,000, [j3] and the write-offs took away $30,000. [j4] So it ends at [j4b] $60,000. [as] [k1] Take 21% of that, [k2] and the asset [ti2] is $12,600. Now compare it with the start of the year. [k3] The allowance was $40,000 then, so the asset was $8,400. [k4] Now it's [k4b] $12,600, [k5] so it went up by [k5b] $4,200. [wh] Now read the question again, because there are two answers here. [k6] What's the asset at year-end? That's the balance, [k6b] $12,600. [k7] What's the tax benefit for the year? That's [ti3] only the change, [k7b] $4,200.

## What is the total tax expense? (expense)

```screen
# What is __@ti0 the total tax expense__?
[left 38]
image report 1:1 w=460
[right]
list plain
- @l01 Current tax: __@l01b $84,000__
- @l02 Change in the asset: __@l02b $4,200__
- @l03 Change in the liability: __@l03b=yellow not yet__
--- @tr
# The trucks' liability goes up by __@ti1 $21,000__
[left 38]
image piano-truck 1:1 w=460
[right]
table Trucks | Gap | At 21%
- @l1 Start of Year 2 | $100,000 | $21,000
- @l2 End of Year 2 | 200,000 | 42,000
- @l3 (double) The liability went up | $100,000 | ((@l3b $21,000))
--- @br
# Add one change, and __@ti2 take off the other__
bridge h=340 $
- @m1 (start) Current tax | ((@m1b=black 84000))
- @m2 Liability up | __@m2b +21000__
- @m3 Asset up | __@m3b -4200__
- @m4 (total) Tax expense | ((@m4b 100800))
--- @je
# The entry uses __@ti3 the changes__
journal Polar Co., Year 2
- @n4 Dr __@n4+0.3* Income tax expense__ | 100,800
- @n3 Dr __@n3+0.3 Deferred tax asset__ | 4,200
- @n1 Cr __@n1+0.3 Income taxes payable__ | 84,000
- @n2 Cr __@n2+0.3 Deferred tax liability__ | 21,000
--- @tb
# Using the balances __@ti4=yellow counts Year 1 twice__
eq @o1 $84,000 | @o2 + $42,000 | @o3 - $12,600 | @o4 = __@o4b=yellow $113,400__
table At 21% | End of Year 2 | From Year 1 | New
- @o5 Liability | $42,000 | @o5b ((@o5b+0.2=black $21,000)) | $21,000
- @o6 Asset | 12,600 | @o6b ((@o6b+0.2=black 8,400)) | 4,200
```

The third question is the big one. What's Polar's [ti0] total income tax expense? You already have two parts of it. [l01] The current tax is [l01b] $84,000, [l02] and the asset went up by [l02b] $4,200. [l03] You [l03b] still need the change in the liability, [tr] and that's for the trucks. [l1] When the year began, the return was ahead of the books by $100,000. [l2] Now it's ahead by $200,000. [l3] At 21%, the liability [ti1] goes up by [l3b] $21,000. [br] So put them together. [m1] Start with the current tax, [m1b] $84,000. [m2] The liability went up, so [m2b] add $21,000. [m3] The asset went up, too, so [ti2] [m3b] take off $4,200. [m4] The expense is [m4b] $100,800. [je] The entry has the same four numbers. [n1] Credit the tax payable, because this year's return says so. [n2] Credit the deferred tax liability, because more tax will come later. [n3] Debit the deferred tax asset, because Polar will save more later. [n4] And debit income tax expense for the rest. Notice that the entry uses [ti3] the changes. [tb] If you use the balances, [o1] you get $84,000, [o2] plus $42,000, [o3] minus $12,600, [o4] and that's [o4b] $113,400. That's wrong. [o5] Of the liability, [o5b] $21,000 was already in last year's expense, [o6] and so was [o6b] $8,400 of the asset. If you use the whole balances, you [ti4] count Year 1 twice.

## Why is the rate not 21%? (rate)

```screen
# The effective tax rate is __@ti0 20.16%__
[left 38]
image report 1:1 w=460
[right]
eq @p01 $100,800 | @p02 ÷ $500,000 | @p03 = ((@p03+0.4 20.16%))
text @p04 Tax expense, divided by __@p04b* income before tax__
--- @on
# Only __@ti1 the bond interest__ changes the rate
[left 38]
image city-bond 1:1 w=460
[right]
table Effective tax rate, Year 2 | Percent
- @p1 The rate in the law | 21.00%
- @p2 Bond interest, never taxed | @p2b (0.84%)
- @p3 (double) Effective rate | ((@p3b 20.16%))
eq @p21 $4,200 saved | @p22 ÷ $500,000 | @p22+0.5 = __@p2b 0.84%__
text @p6 In the notes: __@p6b* the rate reconciliation__
--- @ck
# That gives you __@ti2 a quick check__
[left 38]
image calculator-tape 1:1 w=460
[right]
eq @q1 $500,000 | @q2 - $20,000 | @q3 = ((@q3+0.4=black $480,000))
eq @q4 $480,000 | @q4+0.4 × 21% | @q5 = ((@q5+0.4 $100,800))
text @q6 The trucks and the unpaid pianos // only __@q6b* move tax to another year__
```

[p01] Now take that expense, [p02] and divide it by $500,000 of income. [p03] You get 20.16%, [p04] and tax expense divided by [p04b] income before tax is called [ti0] the effective tax rate. [on] Why isn't it 21%? [p1] Start with the rate in the law. [p2] The [ti1] bond interest is never taxed. At 21%, that saves [p21] $4,200, [p22] and out of $500,000, that's [p2b] 0.84%. [p3] So you get [p3b] 20.16%. Public companies show [p6] a table like this one in their notes. It's called [p6b] the rate reconciliation. [ck] And it gives you [ti2] a quick check. [q1] Take book income, [q2] less only the bond interest. [q3] That's $480,000, [q4] and 21% of it [q5] is $100,800 again. [q6] The trucks and the unpaid pianos aren't in there, because they just [q6b] move tax to another year.

## Where the numbers go (shown)

```screen
# On the income statement: __@ti1 the expense, in two parts__
statement Polar Co. ;; Income statement, Year 2 | Amount
- @r1 Income before tax | $500,000
- (label) Income tax expense
- @r2 > Current | 84,000
- @r3 > Deferred | 16,800
- @r4 (total) __@r4a Total income tax expense__ | 100,800
- @r5 (double) Net income | $399,200
--- @bs
# On the balance sheet: __@ti2 what is owed, and when__
statement Polar Co. ;; Balance sheet, end of Year 2 | Amount
- (label) Current liabilities
- @s1 > __@s1+0.3 Income taxes payable__ | $14,000
- (label) Noncurrent liabilities
- @s2 > __@s2+0.3 Deferred tax liability, net__ | 29,400
text @s3 $42,000 liability - $12,600 asset = __@s3b $29,400__
```

Let's see where the first three answers go. On the income statement, [r1] $500,000 of income carries [ti1] the expense in two parts: [r2] $84,000 is current, [r3] and $16,800 is deferred. [r4] That's [r4a] $100,800, [r5] and it leaves net income of $399,200. [bs] The balance sheet shows [ti2] what Polar owes, and when. [s1] The $14,000 is a current liability. [s2] The deferred taxes are noncurrent. They're for the same company and the same government, so you net them. [s3] $42,000 minus $12,600 is [s3b] $29,400.

## What if it owns part of a company? (investee)

```screen
# Polar Co. owns __@ti1 30% of Koala Corp.__
[left 44]
image violin-shop 3:2 w=600
[right]
big @u1 Koala Corp. makes violins
list plain
- @u01 Polar Co. uses __@u01b* the equity method__
- @u2 It earned __@u2b $200,000__ in Year 2
- @u3 It paid dividends of __@u3b $40,000__
--- @bo
# The books and the return __@ti2 count different things__
buckets h=210
- @v1 ![ledger] __@v1+0.2 On the books__
  - @v2 30% of the income: __@v2b $60,000__
- @v3 ![tax-return] __@v3+0.2 On the return__
  - @v4 30% of the dividends: __@v4b $12,000__
--- @ke
# The rest will be taxed __@ti3 when it is paid out__
[left 38]
image kept-earnings 1:1 w=460
[right]
eq @w1 $60,000 | @w1+0.4 - $12,000 | @w2 = ((@w2+0.4=black $48,000))
eq @w3 $48,000 | @w3+0.4 × 21% | @w4 = ((@w4+0.4 $10,080))
text @w5 That is __@w5b* a deferred tax liability__
--- @fg
# Do not __@ti5=yellow forget the dividends__
[left 38]
image check 1:1 w=460
[right]
eq @w6 $60,000 | @w6+0.4 × 21% | @w7 = __@w7b=yellow $12,600__
text @w8 The $12,000 of dividends // __@w8b* is taxed this year already__
--- @sa
# The tax moves, and __@ti4 the total stays__
table Income is still $500,000 | Before | Now
- @y1 Current tax | $84,000 | @y1b $73,920
- @y2 Deferred tax | 16,800 | @y2b 26,880
- @y3 (double) Tax expense | $100,800 | ((@y3b $100,800))
text @y0 Now it includes __@y0b Koala Corp.'s $60,000__
text @y4 So __@y4b* $10,080__ moves to a later year
```

For the last question, we change one fact. Say that part of Polar's income comes from [ti1] another company. It owns 30% of [u1] Koala, which makes violins, [u01] and it counts that with [u01b] the equity method. [u2] In Year 2, Koala earned [u2b] $200,000, [u3] and paid out [u3b] $40,000 of that in dividends. So what deferred tax does Polar need? [bo] The books and the return [ti2] count different things. [v1] On the books, the equity method takes [v2] 30% of Koala's income, [v2b] $60,000. [v3] The return takes only [v4] the dividends that Polar received, [v4b] $12,000. [ke] [w1] So $48,000 is on the books, [w2] but not taxed yet. Most of the money is still at Koala. It'll be taxed [ti3] when Koala pays it out. [w3] 21% of $48,000 [w4] is $10,080, [w5] and that's [w5b] a deferred tax liability. [fg] Some people [ti5] forget the dividends. [w6] They take 21% of the whole $60,000, [w7] and get [w7b] $12,600. That's too much, because [w8] the $12,000 is on [w8b] this year's return already. [sa] Now, what does this do to Polar's year? Its income is still $500,000, [y0] but now, [y0b] $60,000 of that is from Koala. [y1] The current tax goes down to [y1b] $73,920. [y2] The deferred tax goes up to [y2b] $26,880. [y4] So [y4b] $10,080 of tax [ti4] moves to a later year, [y3] and the total is still [y3b] $100,800.

## Two facts that change the answer (twist)

```screen
# What if part of each dividend is __@ti1 never taxed__?
stack max=48000 Koala Corp.'s income that is not taxed yet: $48,000
- @z1 gray 31200 __@z1b $31,200__ ;; 65% is never taxed
- @z2 green 16800 __@z2b* $16,800__ ;; 35% is taxed later
eq @z3 $16,800 | @z3+0.4 × 21% | @z4 = __@z4+0.4 $3,528__
--- @fo
# What if the money __@ti2 stays in another country__?
[left 38]
image globe 1:1 w=460
[right]
big @z5 A foreign subsidiary
list plain
- @z6 If it keeps its earnings for good, // __@z6b* no liability__ is recorded
- @z7 Koala Corp. is not one, // so this __@z7b=yellow does not help Polar Co.__
```

Two facts can change that answer, so look for them. The first is [ti1] a special deduction. A corporation can often deduct part of the dividends that it receives. [z1] If a question says that 65% is deducted, then [z1b] that part is never taxed. [z2] Only 35% will be, and that's [z2b] $16,800. [z3] So the liability [z4] is just $3,528. [fo] The second is a company that owns [z5] a foreign subsidiary. [z6] If the subsidiary keeps its earnings [ti2] in another country for good, the parent [z6b] doesn't record a liability for them. [z7] But that rule is for foreign subsidiaries, and some foreign joint ventures. Koala isn't either one, so the rule [z7b] doesn't help Polar.

## On one screen (recap)

```screen
# Know __@ti1 which number they want__
recap
- @c1 :wallet: Still owed | @c1b Current tax, __@c1c* less what is paid__
- @c2 :piggy-bank: Saved later | @c2b What is not deducted yet, __@c2c* times the rate__
- @c3 :receipt-text: Tax expense | @c3b Current tax, __@c3c* plus or minus the changes__
- @c4 :percent: Effective rate | @c4b It moves with __@c4c* permanent differences__
- @c5 :handshake: Part of a company | @c5b Share of income, __@c5c* less dividends received__
```

Here it is on one screen, and it all starts with [ti1] which number they want. [c1] What's still owed is [c1b] the current tax, [c1c] less what's already paid. [c2] What's saved later is [c2b] everything that isn't deducted yet, [c2c] times the rate. [c3] Tax expense is [c3b] the current tax, plus or minus [c3c] the changes in the balances. [c4] When one rate covers every year, [c4b] only [c4c] permanent differences move the effective rate. [c5] And for a company that you partly own, [c5b] take your share of the income, [c5c] less the dividends that you received.

## Where to go next (outro)

[links] So read the last line of the question first, and you'll know which of these to work out. [next] In the next video, we'll answer four more questions, about what happens when plans change.
