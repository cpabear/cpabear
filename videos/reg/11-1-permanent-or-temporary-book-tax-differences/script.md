---
number: 11.1
title: Permanent // or temporary
subtitle: Some gaps between the books and the return close, and some never do
bear: journal
voice: Reece
spoken: shine
---

## Two ways to count the same year (hook)

```screen
# What is __@ti1 a book-tax difference__?
buckets h=200
- @bk ![ledger] __@bk+0.2 The books__
  - @bk2 Follow __@bk2+0.2 GAAP__, // to show how the year went
- @rt ![tax-return] __@rt+0.2 The tax return__
  - @rt2 Follows __@rt2+0.4 the tax law__, // which has other goals
text @df Something that the two __@df2* count differently__
--- @fb
# Facebook: the gap that __@ti2 never closes__
logo facebook
[left 38]
image social-phone 1:1 w=480
[right]
big @fb1 In 2019, it recorded // __@fb5 $5 billion__ of expense
list plain
- @ftc A settlement with the // __@ftc+0.2 Federal Trade Commission__
- @fbq "__@fbq+0.2=line not expected to be tax-deductible__"
- @fbp A __@fbp+0.2* permanent difference__
small Facebook's Form 10-K for 2019
--- @dl
# Delta: the gap that __@ti3 closes later__
logo delta
[left 38]
image plane 1:1 w=480
[right]
big @dl1 Planes are deducted // __@dl1b faster on the return__
list plain
- @dl2 Less tax now, and __@dl3 more tax later__
- @dlp A __@dlp+0.2* temporary difference__
--- @dt
# The tax that Delta will __@ti4 pay later__
logo delta
stack @dt max=10.4 Deferred tax liabilities, at the end of 2025: __@dtl $10.4 billion__
- @d78 green 7.8 __@d78+0.2 $7.8 billion__ ;; From depreciation
- gray 2.6 $2.6 billion ;; From everything else
text @thr Depreciation is __@thr+0.2 about three quarters__ of it
small Rounded, before deferred tax assets, from Delta Air Lines' Form 10-K for 2025
```

A company counts its income twice, once for [bk] its books, and once for [rt] its tax return. The books [bk2] follow GAAP, to show how the year went. The return [rt2] follows the tax law, which has other goals. [df] When the two [df2] count something differently, that's [ti1] a book-tax difference, and there are two kinds. [fb] The first is a gap that [ti2] never closes. [fb1] In 2019, Facebook recorded [fb5] $5 billion of expense for a settlement with [ftc] the Federal Trade Commission. It told investors that this was [fbq] "not expected to be tax-deductible." So the books counted it, and Facebook expected that its return never would. That's [fbp] a permanent difference. [dl] The second is a gap that [ti3] closes later. [dl1] Delta Air Lines deducts its planes [dl1b] faster on its tax return than on its books. [dl2] So it pays less tax now, and [dl3] more tax later. That's [dlp] a temporary difference. [dt] The tax that it'll [ti4] pay later is called a deferred tax liability. At the end of 2025, Delta's added up to [dtl] $10.4 billion. [d78] $7.8 billion of that was from depreciation, [thr] about three quarters. [title] In this video, we'll [polar] take one company, [closes stays] draw both of its gaps, and learn [ask] the questions that tell them apart. We'll see [tax] what each one does to the tax, and [early] what happens when the tax comes first. Then we'll go through [perm] the permanent ones to know, and [both] an account that holds both kinds.

## One company, and two gaps (polar)

```screen
# Two incomes, for __@ti1 one year__
[left 38]
image laundry 1:1 w=500
[right]
big @pol Polar Inc. washes sheets for hotels
table Before tax, 2026 | Income
- @b3 On its books | ((@b3f $300,000))
- @r2 On its tax return | ((@r2f $250,000))
--- @two
# __@ti2 Two things__ explain it
cards h=300
- @pu ![big-washer] __@pu0 A new washer__ ;; __@pu1 $100,000__, in January 2026
- @fi ![dirty-water] __@fi+0.3 A fine from the state__ ;; __@fi3 $30,000__, for dirty water in a river
```

Now let's work with a smaller company. [pol] Polar Inc. washes sheets and towels for hotels. [b3] Its books say that it made [b3f] $300,000 before tax in 2026. [r2] Its tax return says [r2f] $250,000. That's the same company, and the [ti1] same year. [two] [ti2] Two things explain it. [pu] In January, Polar bought [pu0] a new washer, the size of a small room, for [pu1] $100,000. [fi] And the state fined it [fi3] $30,000, because it let dirty water run into a river.

## The gap that closes later (closes)

```screen
# Both sides deduct the washer, __@ti1 at different speeds__
buckets h=200
- @re ![tax-return] The tax return
  - @re Bonus depreciation, __@re1 at 100%__
  - @re2 __@re2+0.1* $100,000__ in 2026
- @bo ![ledger] The books
  - @bo Straight-line, __@bo+0.8 over five years__
  - @bo2 __@bo2+0.1* $20,000__ a year
--- @ch
# By 2030, __@ti2* the gap is closed__
chart h=560 x=0..5 y=0..150000:50000 $ xt="0 Start, 1 2026, 2 2027, 3 2028, 4 2029, 5 2030" right=60
- @lr (hl@lr2) line dark 0,0 1,100000 5,100000 at=1.6,133000 to=2.6 ;; Deducted on the return so far
- @lb line green 0,0 5,100000 at=2.75,26000 to=2.2 ;; Deducted on the books so far
- @g1! span 1,24000 1,96000 dx=0 anchor=start ;; $80,000
- @mt! ring 5,100000
--- @yr
# What the return takes early, __@ti3 it gives back__
table Depreciation | 2026 | 2027 | 2028 | 2029 | 2030
- @yr+0.3 On the books | $20,000 | $20,000 | $20,000 | $20,000 | $20,000
- @yr+0.7 On the return | 100,000 | 0 | 0 | 0 | 0
- (total) @y1 Taxable income is | @y1 __@y1b $80,000__ ;; lower | @y2 __@y2b $20,000__ ;; higher | @y2+0.5 $20,000 ;; higher | @y2+0.9 $20,000 ;; higher | @y2+1.3 $20,000 ;; higher
text @sm Both sides deduct __@sm2* the same $100,000__, in different years
```

Start with the washer. Both sides deduct it, but [ti1] at different speeds. [re] The tax return uses [re1] 100% bonus depreciation, so it deducts the whole [re2] $100,000 in 2026. [bo] The books spread it over five years, [bo2] $20,000 a year. [ch] Let's add up what each side has deducted so far. [lr] The return jumps to $100,000 in the first year. Then it stays there, because it has [lr2] nothing left to deduct. [lb] The books climb a little every year. [g1] At the end of 2026, the gap is $80,000. But the books keep going, and [mt] in 2030, the lines meet. [ti2] The gap is closed. [yr] What does that do to taxable income? [y1] In 2026, it's [y1b] $80,000 lower than the books. [y2] After that, only the books have a deduction, so it's [y2b] $20,000 higher, four years in a row. [ti3] It all comes back. [sm] And that's what makes it temporary. Both sides deduct [sm2] the same $100,000, only in different years.

## The gap that never closes (stays)

```screen
# After five years, the gap is __@ti1* just as wide__
chart h=560 x=0..5 y=0..45000:15000 $ xt="0 Start, 1 2026, 2 2027, 3 2028, 4 2029, 5 2030" right=60
- @bk line green 0,0 1,30000 5,30000 at=2.1,41000 to=2.9 ;; Counted on the books so far
- @rt line dark 0,0 5,0 at=2.1,10500 to=2.9 ;; Counted on the return so far
- @g1! span 1,1500 1,28500 dx=0 anchor=start ;; $30,000
- @n27! ring date 2
- @g2! span 4.9,1500 4.9,28500 dx=0 ;; $30,000
--- @two
# Do not judge a gap by __@ti2=yellow* its size__
[left 47]
cap @c1 The washer: __@c1b big, but it closes__
chart h=430 x=0..5 y=0..120000:60000 $ xt="1 2026, 3 2028, 5 2030"
- @two+0.3 line dark 0,0 1,100000 5,100000
- @two+0.3 line green 0,0 5,100000
[right]
cap @c2 The fine: __@c2b smaller, and it stays__
chart h=430 x=0..5 y=0..120000:60000 $ xt="1 2026, 3 2028, 5 2030"
- @two+0.6 line dark 0,0 5,0
- @two+0.6 line green 0,0 1,30000 5,30000
```

Now the fine. The tax law doesn't let a business deduct a fine that it pays to a government. [bk] So the books take $30,000 of expense in 2026, [rt] and the return takes nothing. [g1] That's a gap of $30,000. And [n27] in 2027? Nothing changes. Polar won't deduct it then, or in any year after that. [g2] In 2030, the gap is [ti1] just as wide as it was in 2026. That's a permanent difference. [two] Put the two side by side. [c1] The washer's gap starts out [c1b] bigger, but it closes. [c2] The fine's gap is [c2b] smaller, and it's still there at the end. So [ti2] the size tells you nothing. What matters is whether the gap ever closes.

## Two questions sort them all (ask)

```screen
# Ask these __@ti1 two questions__, in this order
fork
- @q1 Will both sides count it, // __@q1a* sooner or later__? | @q1n No > Permanent
- @q2 Will they count it // __@q2a* in different years__? | @q2n No > No difference
- @q3 (end) Temporary
--- @nod
# Two that look like differences, and __@ti2=yellow are not__
buckets h=200
- @sit ![statehouse] __@sit+0.3 State income tax__
  - @sit2 An expense on the books, // and __@sit3* a deduction on the return__
- @res ![lab] __@res+0.3 Research in the United States__
  - @res2 Since 2025, most corporations // __@res3* deduct it right away__
--- @frg
# Research in __@ti3 another country__ is different
blocks 15 ;; First year | Year 15
- @frb green 15
text @frb On the return, foreign research is spread over __@frb2* 15 years__
text @frc The books expense it at once, so the difference is __@frc2 temporary__
```

So when you meet a new one, ask [ti1] two questions. [q1] First, will both sides count it, [q1a] sooner or later? [q1n] If one side never will, it's permanent, and you're done. [q2] If both will, is it [q2a] in different years? [q3] Then it's temporary. [q2n] And if they count it in the same year, there's no difference at all. [nod] The exam likes to offer you items that look like differences, and [ti2] are not. [sit] State income tax is the one to know. [sit2] It's an expense on the books, and [sit3] the return deducts it, too. [res] Research in the United States is another. [res2] Since 2025, most corporations can [res3] deduct it right away on the return, as their books do. [frg] Research in [ti3] another country is different. [frb] The return has to spread it over [frb2] 15 years. [frc] That's a long time, but it's still [frc2] temporary.

## What each one does to the tax (tax)

```screen
# Start with the books, and __@ti1 end at the return__
bridge h=440 $
- @n1 (start) Income on the books | ((@n1b=black 300000))
- @n2 The fine, added back | ((@n2b +30000))
- @n3 The washer's extra deduction | ((@n3b -80000))
- @n4 (total) Taxable income | ((@n4+0.4 250000))
--- @exp
# The tax has two parts, __@ti2 now and later__
table Polar Inc.'s tax for 2026, at 21% | Income | Tax
- @x1 __@x1+0.3 On this year's return__ | $250,000 | ((@x1b $52,500))
- @x2 __@x2l* Later__, as the washer's gap closes | 80,000 | ((@x2b 16,800))
- (total) @x3 Tax expense on the books | | ((@x3b $69,300))
text @x4 The part that comes later is __@x4b* a deferred tax liability__
--- @fall
# The liability goes away __@ti3 as the gap closes__
columns h=400 $ bare lines=2
- (legend) green Deferred tax liability at the end of each year
- @fall 2026 // __@f1 $16,800__ | 16800
- @f2 2027 // $12,600 | 12600
- @f2+0.5 2028 // $8,400 | 8400
- @f2+1 2029 // $4,200 | 4200
- @f5 2030 // __@f5+0.6 $0__ | 0
text @nof The fine __@nof+0.4=yellow has no deferred tax__, because nothing comes later
--- @rate
# The fine __@ti4 changes the tax rate__
table Polar Inc. | Amount
- @ra Tax at 21% of $300,000 | $63,000
- @rb Because of the fine: 21% of $30,000 | __@rbf 6,300__
- (total) @rc Tax expense on the books | $69,300
- @rd Share of $300,000: __@eff* the effective tax rate__ | ((@re1 23.1%))
--- @fbr
# Facebook's rate went up, __@ti5 but not only for this__
logo facebook
table Tax rate for 2019 | Points
- @fr The federal rate | __@fr2 21.0%__
- @fb The settlement | ((@fbf +4.5))
- @fc Paying people in shares | __@fcf +4.5__
- @fd Everything else, by our subtraction | __@fdf -4.5__
- (total) @fe Effective tax rate | ((@fef 25.5%))
small Facebook's Form 10-K for 2019. The -4.5 is not in it: we worked it out.
```

Here's why the two kinds matter. [n1] Polar's books say [n1b] $300,000. [n2] The fine isn't deductible, so add back [n2b] $30,000. [n3] The washer's extra deduction is on the return, so take off [n3b] $80,000. [n4] That's $250,000 of taxable income, [ti1] which is what the return says. [exp] Now the tax, at 21%. It comes in two parts, [ti2] now and later. [x1] This year's return has [x1b] $52,500. [x2] But the washer's $80,000 is going to be taxed [x2l] later, and that's another [x2b] $16,800. [x3] So the books show [x3b] $69,300 of tax expense. [x4] The part that comes later is [x4b] a deferred tax liability. [fall] At the end of 2026, it's [f1] $16,800. [f2] It gets smaller every year, [ti3] as the gap closes, [f5] and by the end of 2030, it's zero. [nof] The fine never gets a deferred tax, because nothing comes later. [rate] So what does [ti4] the fine do? [ra] At 21%, you'd expect $63,000 of tax. [rb] The fine adds [rbf] $6,300, [rc] and that's how you get to $69,300. [rd] As a share of book income, it's [re1] 23.1%, not 21%. That's [eff] the effective tax rate, and a permanent difference moves it. [fbr] Facebook's rate moved, too. [fr] It starts from the same [fr2] 21%. [fb] The settlement added [fbf] 4.5 points, [ti5] but it wasn't the only thing. [fc] Paying people in shares [fcf] added as much, [fd] and all the other items, together, [fdf] took some away. [fe] It ended at [fef] 25.5%.

## When the tax comes first (early)

```screen
# A hotel pays for __@ti1 three years at once__
[left 38]
image hotel-check 1:1 w=500
[right]
big @sc $30,000, in December 2027
list plain
- @sc2 For washing in 2028, 2029, and 2030
- @sc3 Income on the books: __@sc4 $10,000 a year__
- @sc5 On the return: __@sc5b* when it is paid__
--- @dly
# The return can wait, but only __@ti2* for one year__
table When it is income | 2027 | 2028 | 2029 | 2030
- @t1 On the books | 0 | $10,000 | $10,000 | $10,000
- @t2 On the return | ((@t2b $30,000)) | 0 | 0 | 0
- @t3 On the return, if Polar Inc. chooses to wait | 0 | ((@t3b $30,000)) | 0 | 0
text @t4 Rent that is paid early __@t4b=yellow* cannot wait at all__
--- @wh
# __@ti3 Which side__ of the balance sheet is it?
buckets h=190
- @li ![bills] __@li+0.4* Deferred tax liability__
  - @li+0.6 Less tax now, more later
  - @l1 __@l1+0.2 Faster depreciation__
  - @l2 __@l2+0.2 Installment sales__
  - @l3 Stock that __@l3+0.4 went up in value__
- @as ![safe] __@as+0.4* Deferred tax asset__
  - @as+0.6 More tax now, less later
  - @a1 __@a1+0.2 Money received early__
  - @a2 __@a2+0.2 Bad debts__
  - @a3 __@a3+0.2 Warranties__
```

A temporary difference can also run the other way, so that the tax comes first. [sc] Say that in December 2027, a hotel pays Polar $30,000, [sc2] to wash its sheets for [ti1] the next three years. [sc3] The books wait, and count [sc4] $10,000 a year. [sc5] The return normally counts all of it [sc5b] when it's paid. [dly] [t1] So the books have nothing in 2027, [t2] and the return has the whole [t2b] $30,000. [t3] Polar can choose to wait. But then the return only waits [ti2] one year, and takes all [t3b] $30,000 in 2028. [t4] And if this were rent, it [t4b] couldn't wait at all. [wh] So [ti3] which one is it? [li] If you save tax now, and pay it later, it's a liability. [l1] That's depreciation. [l2] It's also an installment sale, because the return waits for the payments, [l3] and stock that went up, because the return waits for the sale. [as] If you pay tax now, and save it later, it's an asset. [a1] That's money received early. [a2] It's also bad debts and [a3] warranties. The books estimate those, and the return waits until they really happen.

## The permanent ones to know (perm)

```screen
# __@ti1 Income__ that the return does not tax
buckets h=240
- @mu ![city-bond] __@mu+0.5 Interest on city bonds__
  - @mu+1 The town built __@mu3 its water tower__ // with this money
- @lf ![insurance] __@lf+0.3 Life insurance__
  - @lf2 Collected when an officer dies, // and __@lf3 normally not taxed__
--- @ex
# __@ti2 Expenses__ that the return does not deduct
cards h=270
- @e1 ![dirty-water] __@e1+0.1 Fines__ ;; Paid to a government
- @e2 ![statehouse] __@e2+0.1 Lobbying__ ;; And political contributions
- @e3 ![dolphin-show] __@e3+0.2 Entertainment__ ;; Taking customers to a show
--- @ex2
# Two more that are __@ti4 easy to miss__
buckets h=240
- @e5 ![insurance] __@e5+0.2 Life insurance premiums__
  - @e5b When __@e5c* the company collects__
- @e6 ![government] __@e6b* Federal income tax__
  - @e6c The books count it as an expense
--- @me
# Meals: __@ti6 half, or nothing__
buckets h=240
- @e4 ![lunch-half] __@e4+0.2 A business meal__
  - @e4b Lunch with a customer, say
  - @e4c __@e4c+0.1* Half__ is deducted
- @em ![cook] __@em+0.2 The company's own cafeteria__
  - @em1 Until 2025, half
  - @em2 From 2026, __@em2+0.5=yellow* nothing__
--- @ln
# One pair to __@ti3 remember together__
buckets h=230
- @p1 ![city-bond] Polar Inc. buys city bonds
  - @p1b The interest it earns // is __@p1c* never taxed__
- @p2 ![loan] It borrowed the money to buy them
  - @p2b The interest it pays // is __@p2c=yellow* never deducted__
```

The list of permanent ones is short, and these are the main ones. First, [ti1] income. [mu] Interest on city bonds is income on the books, and the return doesn't tax it. That's how a town gets a cheaper loan for [mu3] its water tower. [lf] Life insurance that a company collects [lf2] when an officer dies [lf3] is normally tax-free, too. [ex] Then there are [ti2] the expenses that the return won't deduct. [e1] Fines paid to a government. [e2] Lobbying, and political contributions. [e3] And entertainment, like taking customers to a show. [ex2] Two more are [ti4] easy to miss. [e5] The premiums on an officer's life insurance aren't deductible, [e5b] when [e5c] the company is the one that collects. [e6] And neither is [e6b] the federal income tax itself, [e6c] though the books count it as an expense. [me] Meals lose [ti6] half of their deduction, or all of it. [e4] When you have a business meal, [e4b] such as lunch with a customer, [e4c] half of it is deducted, and the other half never is. [em] But say that a company feeds its own employees in its cafeteria. [em1] That used to be half, too. [em2] From 2026 on, it's nothing. [ln] One pair [ti3] goes together. [p1] Say that Polar buys city bonds, [p2] and borrows the money to do it. [p1b] The interest that it earns is [p1c] never taxed. [p2b] So the interest that it pays on that loan is [p2c] never deducted.

## One account, both kinds (both)

```screen
# Do not sort by __@ti1=yellow the name of the account__
[left 38]
image shares 1:1 w=480
[right]
big @op Polar Inc.'s stock options
list plain
- @op2 __@op2f $25,000__ of expense on the books
- @op3 Nobody has __@op3b used one yet__
--- @opt
# The same expense, and __@ti2 two answers__
table | Expense | On the return | Kind
- @n1 __@n1b Nonqualified options__ | $15,000 | __@n2 Deducted at exercise__ | __@n3* Temporary__
- @i1 __@i1b Incentive options__ | 10,000 | __@i2=yellow Normally never__ | __@i3* Permanent__
--- @us
# The two sides __@ti3 rarely match__ in the end
stack @us max=22000 Nonqualified options, used in 2028: the return deducts __@us2 $22,000__
- @u15 gray 15000 $15,000 ;; What the books took: __@u15b it evens out__
- @u7 green 7000 $7,000 ;; __@u7b* Never evens out__
--- @int
# Interest expense can __@ti4 hold both__, too
buckets h=210
- @k1 ![calendar] __@k1+0.5 Over the yearly limit__
  - @k1b Carried forward, // with no end date: __@k1c* temporary__
- @k2 ![city-bond] __@k2+0.4 On a loan for city bonds__
  - @k2b Never deducted: // __@k2c* permanent__
```

One warning. Don't sort by [ti1] the name of the account, because one account can hold both kinds. [op] Take stock options. [op2] Say that Polar's books have [op2f] $25,000 of expense for them, [op3] and nobody has [op3b] used one yet. [opt] It's one expense, with [ti2] two answers. [n1] $15,000 is for [n1b] nonqualified options. The return deducts those [n2] when an employee exercises them, which means using them to buy shares. So that part is [n3] temporary. [i1] The other $10,000 is for [i1b] incentive options. If the employee holds the shares long enough, the return [i2] never deducts anything, so that part is [i3] permanent. [us] And even the first part [ti3] rarely matches. The return deducts what the employee gained at exercise. Say that it's [us2] $22,000. [u15] $15,000 of that is what the books took, so that part [u15b] evens out. [u7] The other $7,000 [u7b] never does. [int] Interest expense can [ti4] hold both kinds, too. [k1] There's a yearly limit on how much interest a large business can deduct. What's over it [k1b] carries forward, so it's [k1c] temporary. [k2] But interest on that loan for city bonds [k2b] is never deducted. That's [k2c] permanent.

## On one screen (recap)

```screen
# Does __@ti1 the gap ever close__?
recap
- @r1 :lock-open: One side never counts it | @r1b __@r1b+0.2* Permanent__
- @r2 :calendar-clock: Both do, in different years | @r2b __@r2b+0.2* Temporary__
- @r3 :equal: Both do, in the same year | @r3b __@r3b+0.2* No difference__
- @r4 :percent: Permanent | @r4b Moves __@r4c* the effective tax rate__
- @r5 :scale: Temporary | @r5b Creates __@r5c* a deferred tax__
- @r6 :tag: Not the size, and not the name | @r6b Ask if __@r6c both sides will count it__
```

Here's all of it. The question is whether [ti1] the gap ever closes. [r1] If one side never counts it, [r1b] it's permanent. [r2] If both do, in different years, [r2b] it's temporary. [r3] In the same year, [r3b] there's no difference. [r4] A permanent difference moves [r4c] [r4b] the effective tax rate, and never creates a deferred tax. [r5] A temporary one [r5b] creates [r5c] a deferred tax: a liability if you save tax now, or an asset if you pay it first. [r6] And don't go by the size, or the name. [r6b] Ask if [r6c] both sides will ever count it.

## Where to go next (outro)

[links] So that's the whole idea: some gaps close, and some never do. [next] In the next video, we'll take four differences that are harder to call: stock options, goodwill, investments at fair value, and a share of another company's profit.
