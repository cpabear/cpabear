---
number: 3.9
title: A note taken // for a sale
subtitle: Zero-interest and below-market notes, plus nontrade receivables
bear: calculator
voice: Boyd
spoken: shine
strip: Cash price | Present value | Credit balances | Nontrade items
links: Cash and Receivables: the chapter, practice questions, and simulations
---

## The interest that nobody mentions (hook)

```screen
# A zero-interest note __@ti1 has interest in it__
[left 38]
image price-hides-interest 1:1 w=500
[right]
big @h1 A note says __@h1b how much__, and __@h1c when__
list plain
- @h2 This one says __@h2b=yellow nothing about interest__
- @h3 But nobody waits years for nothing
- @h4 So the interest is __@h4b* inside the amount__
--- @tm
# Phones paid for over 24 months, with __@tm1 no stated interest__
logo t-mobile
table T-Mobile's phone plans, at the end of 2025 | In billions
- @m1 __@m1+0.3 What customers owed__ | $8.63
- @m2 __@m2+0.3 Interest inside it__ | ((@m2b=black (0.57)))
- @m3 (total) __@m3+0.3=arrow What is left__, before its allowance | ((@m3b $8.06))
small T-Mobile's Form 10-K for 2025, Notes 1 and 4
--- @two
# So one note is __@ti2* a sale, and a loan__
buckets h=230
- @s1 ![harvester] __@s1+0.3 The sale__
  - @s2 Revenue __@s2b now__
- @l1 ![hourglass] __@l1+0.3 The loan__
  - @l2 Interest income __@l2b later__, // year by year
text @mx Mix them up, and this year's sales are __@mx1=yellow too high__
```

A customer buys something big, and signs a note instead of paying cash. [h1] The note says [h1b] how much they'll pay, and [h1c] when. [h2] But it says [h2b] nothing about interest. That's called a zero-interest note. [h3] Now, nobody waits years for their money for nothing. [h4] So [ti1] there is interest. It's [h4b] inside the amount. [tm] You may have a phone plan like that. T-Mobile lets customers pay for a phone over about two years, with [tm1] no stated interest. [m1] At the end of 2025, they owed it $8.63 billion on those plans. [m2] T-Mobile took [m2b] $0.57 billion out of that, as interest that it hadn't earned yet. [m3] That left [m3b] $8.06 billion, before its allowance. [two] So when a company takes a note like this, it's really done [ti2] two things. [s1] It's made a sale, [s2] and that's revenue [s2b] now. [l1] And it's made a loan, [l2] so the interest is income [l2b] later, as the company waits. [mx] If you mix them up, this year's sales are [mx1] too high. [title] In this video, we'll take the interest out [price] with a cash price, [pv] without one, and [low] when the rate is just too low. Then we'll open an account that's full of other things, [credit] sort out who owes whom, and [nontrade installment] put each thing in its place.

## When there is a cash price (price)

```screen
strip 1
# __@ti1 Grizzly Tractor Co.__ sells a harvester
[left 38]
image harvester 1:1 w=500
[right]
big @a0 January 1, Year 1: // three prices, and __@a1b one sale__
list plain
- @a2 The catalog says __@a2b $135,000__
- @a3 Farmers pay __@a3b* $120,000__ in cash
- @a4 This farmer signs a note: // __@a4b $145,200__, due in two years
--- @cs
# The cash price is __@ti2 the sale__
stack max=145200 The $145,200 note
- @c1 green 120000 __@c1b $120,000__ ;; The sale
- @c2 gray 25200 __@c2b $25,200__ ;; Interest
list plain
- @c3 __@c3b=yellow Not the catalog price__: nobody pays it
- @c4 __@c4b=yellow Not the note__: it has two years of interest in it
--- @ra
# What interest rate is __@ti3 inside it__?
eq @r1 $120,000 | @r2 × 1.10 | @r3 × 1.10 | @r4 = ((@r4+0.4 $145,200))
text @r5 Two years at 10% turn the cash price __@r5b into the note__
text @r6 So 10% is __@r6b* the implicit rate__
--- @je
strip done 1 @j2b $120,000
# On January 1, __@ti4 split the note in two__
journal January 1, Year 1
- @j1 Dr __@j1b Notes receivable__ | 145,200
- @j2 Cr __@j2b Sales revenue__ | 120,000
- @j3 Cr __@j3b* Discount on notes receivable__ | 25,200
text @j4 The discount is the interest that is __@j4b not earned yet__
--- @gr
# Then it earns 10% __@ti5 of what it has become__
bridge h=330 max=147500 min=108000 $
- @g1 (start) January 1, // Year 1 | 120000
- @g2 Year 1 | ((@g2b=black +12000))
- @g3 Year 2 | ((@g3b=black +13200))
- @g4 (total) December 31, // Year 2 | ((@g4b 145200))
text @g5 Year 2 is 10% of __@g5b $132,000__, not $120,000
small @g1 The columns start at $108,000
--- @ye
# At year-end, the interest __@ye1 comes out of the discount__
journal December 31, Year 1
- @v1 Dr __@v1b* Discount on notes receivable__ | 12,000
- @v2 Cr __@v2b Interest income__ | 12,000
text @v3 The discount that is left: $25,200 - $12,000 = __@v3b $13,200__
--- @bs
# After one year, the note is at __@ti6* $132,000__
statement Grizzly Tractor Co. ;; Balance sheet, December 31 | Year 1
- @b1 __@b1+0.3 Notes receivable__ | $145,200
- @b2 __@b2+0.3 Less: unamortized discount__ | ((@b2b=black (13,200)))
- @b3 (double) __@b3+0.3 Notes receivable, net__ | $132,000
text @b4 The discount is subtracted here. It is __@b4b=yellow never a liability__.
--- @mid
# What if it sells the harvester on __@ti7 July 1__?
[left 38]
image calendar 1:1 w=450
[right]
eq @d1 $120,000 × 10% = $12,000
eq @d2 $12,000 × 6/12 | @d3 = ((@d3+0.3 $6,000))
list plain
- @d4 Interest in Year 1: __@d4b half a year__
- @d5 The sale: __@d5b still $120,000__
```

[ti1] Grizzly Tractor Co. sells farm machines. [a0] On January 1, a farmer buys this harvester, and there are three prices around. [a2] The catalog says [a2b] $135,000. [a3] Farmers who pay cash really pay [a3b] $120,000. [a4] And this farmer signs a zero-interest note for [a4b] $145,200, due in two years. So which one is [a1b] the sale? [cs] It's [ti2] the cash price, [c1] [c1b] $120,000. That's what the harvester brings in when nobody has to wait. [c2] The other [c2b] $25,200 is interest. [c3] It isn't [c3b] the catalog price, because nobody pays that. [c4] And it isn't [c4b] the amount of the note. [ra] So what rate is [ti3] inside that note? [r1] Start with the cash price. [r2] Add 10% for one year, [r3] and 10% for another, [r4] and you get $145,200. [r5] That's exactly [r5b] the note. [r6] So the rate is 10%. Nobody said it out loud, so it's called [r6b] the implicit rate. [je] In the entry, [ti4] split the note in two. [j1] Debit [j1b] notes receivable for the full $145,200, because that's what the farmer will pay. [j2] Credit [j2b] sales revenue for $120,000. [j3] The rest goes to [j3b] the discount on notes receivable. [j4] It holds the interest that Grizzly [j4b] hasn't earned yet. [gr] Each year, the note earns 10% [ti5] of what it's become. [g1] It starts at $120,000. [g2] In Year 1, it earns [g2b] $12,000, so now it's at $132,000. [g3] Year 2 is [g5] 10% of [g5b] that, [g3b] $13,200. [g4] And it ends at [g4b] $145,200, just when the farmer pays. [ye] Go back to the end of Year 1, for the entry. No cash has come in, so the interest [ye1] comes out of the discount. [v1] Debit [v1b] the discount for $12,000, [v2] and credit [v2b] interest income. [v3] That leaves [v3b] $13,200 in the discount. [bs] On the balance sheet, [b1] the note is there at $145,200. [b2] Take off the discount that's left, [b2b] $13,200, [b3] and the note is at [ti6] $132,000. [b4] The discount is [b4b] never a liability. [mid] And what if Grizzly sells the harvester on [ti7] July 1? [d1] A full year of interest is $12,000. [d2] It's had only six months, [d3] so that's $6,000. [d4] Year 1 gets [d4b] half a year of interest. [d5] But the sale is [d5b] still $120,000.

## When there is no cash price (pv)

```screen
strip 2
# This machine was __@ti1 built for one farm__
[left 38]
image custom-vs-standard 1:1 w=480
[right]
big @a1 Nobody else has bought one, // so there is __@a1b=yellow no cash price__
list plain
- @a2 The note: __@a2b $133,100__, in three years
- @a3 It pays no interest
- @a4 This farm would borrow at __@a4b* 10%__
--- @tl
# What is that note __@ti2 worth today__?
timeline 0..3.4 w=400
- @t1 0.2 Today ;; __@t1b* $100,000__
- @t2 3.2 In three years ;; __@t2b $133,100__
eq @t3 $133,100 × __@t3b 0.751315__ | @t4 = ((@t4+0.3 $100,000))
text @t5 The factor: __@t5b $1 in three years__, at 10%, is worth 75 cents today
--- @oe
# Again, __@oe1 split the note in two__
journal January 1, Year 1
- @o1 Dr __@o1b Notes receivable__ | 133,100
- @o2 Cr __@o2b Sales revenue__ | 100,000
- @o3 Cr __@o3b* Discount on notes receivable__ | 33,100
--- @yr
# The interest __@ti3 grows each year__
table Year | Starts at | Interest at 10% | Ends at
- @y1 Year 1 | $100,000 | ((@y1b=black $10,000)) | $110,000
- @y2 Year 2 | __@y2a 110,000__ | ((@y2b=black 11,000)) | 121,000
- @y3 Year 3 | __@y3a 121,000__ | ((@y3b=black 12,100)) | ((@y3c $133,100))
text @y4 $10,000 + $11,000 + $12,100 = __@y4b $33,100__, the whole discount
--- @wr
# Two wrong answers __@ti4=yellow for Year 2__
table Year 2's interest | You get
- @w1 10% of __@w1b=yellow the face amount__, $133,100 | ((@w1c=black $13,310))
- @w2 The $33,100, __@w2b=yellow split evenly__ | ((@w2c=black $11,033))
- @w3 (total) __@w3+0.3=arrow 10% of $110,000__ | ((@w3b $11,000))
```

Next, Grizzly builds a machine [ti1] for one farm. [a1] Nobody else has bought one like it, so there's [a1b] no cash price to look at. [a2] The farm signs a note for [a2b] $133,100, due in three years. [a3] Again, it says nothing about interest. [a4] But if this farm went to a bank, it'd pay [a4b] 10%. That's the market rate, so use it. [tl] The question is what that note is [ti2] worth today. [t2] In three years, it'll bring in [t2b] $133,100. [t3] Multiply that by [t3b] a present value factor. [t5] The factor says that [t5b] a dollar in three years is worth about 75 cents now. [t4] And you get $100,000. [t1] So [t1b] that's the sale. [oe] In the entry, [oe1] split the note, the same way as before. [o1] Debit [o1b] the note for $133,100. [o2] Credit [o2b] the sale for $100,000. [o3] And the other $33,100 is [o3b] the discount. [yr] From there, it works like the harvester. [y1] The note starts at $100,000, and earns [y1b] $10,000. [y2] Year 2 starts at [y2a] $110,000, so it earns [y2b] $11,000. [y3] Year 3 starts at [y3a] $121,000, and earns [y3b] $12,100, [y3c] and that's the $133,100. [ti3] The interest grows, because the note grows. [y4] Add up the three years, and you have [y4b] the whole discount. [wr] Watch out for [ti4] two wrong answers in Year 2. [w1] One takes 10% of [w1b] the face amount, [w1c] and that's too much. [w2] The other [w2b] splits the discount evenly, [w2c] and that isn't how it's earned. [w3] It's 10% of what the note was worth when the year began, [w3b] $11,000.

## When the rate is too low (low)

```screen
# This note pays 2%, and __@ti1=yellow the market rate is 10%__
timeline 0..2.35 w=400
- @t0 0.15 Today ;; A $100,000 note
- @t1 1.15 End of Year 1 ;; __@t1b $2,000__ of interest
- @t2 2.15 End of Year 2 ;; __@t2b $2,000__ of interest, // and __@t2c $100,000__
text @t3 Discount __@t3b* every payment__, at the market rate
--- @pv
strip done 2 @p3b $86,116
# So the sale is __@ti2* $86,116__
table What the farm pays | Factor at 10% | Worth today
- @p1 __@p1+0.3 $100,000 at the end__ | 0.826446 | ((@p1b=black $82,645))
- @p2 __@p2+0.3 $2,000 each year__ | 1.735537 | ((@p2b=black 3,471))
- @p3 (double) __@p3+0.3=arrow The sale__ | | ((@p3b $86,116))
--- @le
# This note gets __@le1 a discount, too__
journal January 1, Year 1
- @p5 Dr __@p5b Notes receivable__ | 100,000
- @p6 Cr __@p6b Sales revenue__ | 86,116
- @p4 Cr __@p4b* Discount on notes receivable__ | 13,884
--- @in
# Year 1's interest __@ti3 comes in two parts__
eq @i0 $86,116 × 10% = ((@i0b $8,612))
journal December 31, Year 1
- @i1 Dr __@i1b Cash__ | 2,000
- @i2 Dr __@i2b* Discount on notes receivable__ | 6,612
- @i3 Cr __@i3b Interest income__ | 8,612
--- @wh
# Which amount is __@ti4 the sale__?
table The note | The sale is
- @n1 Pays __@n1b a fair rate__ | @n1c The face amount
- @n2 Too low, but __@n2b due within a year__ | @n2c The face amount is allowed
- @n3 Too low, with __@n3b a cash price__ | @n3c __@n3d* The cash price__
- @n4 Too low, with no cash price | @n4c __@n4d* The present value__
```

Sometimes a note does pay interest, just not enough. [t0] Say that a farm signs a two-year note for $100,000. It pays 2%, and [ti1] the market rate is 10%. [t1] So $2,000 comes in [t1b] after one year. [t2] Another [t2b] $2,000 comes in after the second, with [t2c] the $100,000. [t3] Count [t3b] every one of those payments, and use 10%, not 2%. [pv] [p1] The $100,000 at the end is worth [p1b] $82,645 today. [p2] The $2,000 comes every year, so it has a factor of its own. Those payments are worth [p2b] $3,471. [p3] Together, that's [p3b] [ti2] $86,116. [le] This note gets [le1] a discount, too. [p5] Debit [p5b] the note for $100,000, [p6] credit [p6b] the sale for $86,116, [p4] and [p4b] the discount is the rest, $13,884. [in] Now the first year's interest [ti3] comes in two parts. [i0] 10% of $86,116 is [i0b] $8,612. [i1] Only [i1b] $2,000 of it is cash. [i2] The other $6,612 comes out of [i2b] the discount, [i3] and both of them are [i3b] interest income. [wh] So before you do any math, ask which amount is [ti4] the sale. [n1] If the note pays [n1b] a fair rate, [n1c] it's the face amount. [n2] If the rate's too low, but the note is [n2b] due within a year, [n2c] the seller may still use the face amount. [n3] If there's [n3b] a cash price, [n3c] [n3d] use that. [n4] And if there isn't one, [n4c] find [n4d] the present value.

## One account, four kinds of things (credit)

```screen
strip 3
# What is in __@ti1 accounts receivable__?
[left 36]
image each-thing-one-drawer 1:1 w=460
[right]
big @c0 The ledger says __@c0b $266,000__
table December 31, Year 2 |
- @c1 __@c1+0.3 Farmers who owe money__ | $260,000
- @c2 __@c2+0.3 Farmers who paid too much__ | ((@c2b=black (14,000)))
- @c3 __@c3+0.3 A loan to the president__ | 12,000
- @c4 __@c4+0.3 A tax refund on its way__ | 8,000
--- @cb
# One farmer's money __@ti2=yellow does not pay another's bill__
buckets h=210
- @k1 ![farmer] They owe Grizzly Tractor Co.
  - @k1b __@k1c $260,000__: an asset
- @k2 ![coins] It owes them
  - @k4 They paid too much, paid ahead, // or sent something back
  - @k2b __@k2c $14,000__: __@k2d* a current liability__
text @k3 An account that is below zero has __@k3b a credit balance__
--- @ce
# __@ce1 Two entries__ clean up the account
journal December 31, Year 2
- @x1 Dr __@x1b Accounts receivable__ | 14,000
- @x2 Cr __@x2b* Customers' credit balances__ | 14,000
- @x3 Dr __@x3b Loan to officer__ | 12,000
- @x4 Dr __@x4b Income tax refund receivable__ | 8,000
- @x5 Cr __@x5b Accounts receivable__ | 20,000
--- @fx
strip done 3 @f2b $14,000
# Take out __@ti3 what does not belong__
bridge h=350 max=284000 min=236000 $
- @f1 (start) In the // ledger | 266000
- @f2 Credit // balances | ((@f2b=black +14000))
- @f3 The // president | ((@f3b=black -12000))
- @f4 The tax // refund | ((@f4b=black -8000))
- @f5 (total) From // farmers | ((@f5b 260000))
small @f1 The columns start at $236,000
```

Now leave the notes, and open [ti1] accounts receivable. [c0] At the end of Year 2, it says [c0b] $266,000. But there are four kinds of things in there. [c1] Farmers owe it $260,000. [c2] Some others paid too much, so their accounts are below zero, by [c2b] $14,000 in all. [c3] There's a $12,000 loan to Grizzly's president. [c4] And there's an $8,000 tax refund on its way. [cb] Start with the accounts that are below zero. [k3] They have [k3b] a credit balance. [k4] Those farmers paid too much, or paid ahead, or sent something back after they paid. [k2] So Grizzly owes them [k2b] [k2c] $14,000, and that's [k2d] a current liability. [k1] Don't subtract it from [k1b] [k1c] the $260,000. [ti2] One farmer's money doesn't pay another farmer's bill. [ce] So it takes [ce1] two entries to clean this up. [x1] Debit [x1b] accounts receivable for $14,000, to bring those accounts back to zero, [x2] and credit [x2b] the liability. [x3] Then give [x3b] the president's loan an account of its own, [x4] and [x4b] the tax refund, too, [x5] and take [x5b] both of them out of accounts receivable. [fx] Now [ti3] check what that did. [f1] It said $266,000. [f2] It goes up [f2b] by $14,000, [f3] and down by [f3b] $12,000 [f4] and [f4b] $8,000. [f5] What's left is [f5b] $260,000, and all of it is from farmers.

## Money that is not from customers (nontrade)

```screen
strip 4
# These are called __@ti1* nontrade receivables__
cards h=210
- @n1 ![boss] __@n1+0.3 People who work there__ ;; Loans and advances
- @n2 ![company-behind-company] __@n2+0.3 Related companies__ ;; Loans to them
- @n3 ![tax-return] __@n3+0.3 The government__ ;; Tax refunds
text @n4 Employees, officers, related companies: __@n4b each on its own line__
--- @du
strip done 4 @d2c Sorted
# __@ti2 When__ will the money come in?
table Nontrade, on December 31, Year 2 | Due | Where it goes
- @d1 The tax refund, $8,000 | __@d1b In four months__ | @d1c __@d1c+0.2* Current__
- @d2 The president's loan, $12,000 | __@d2b In Year 4__ | @d2c __@d2c+0.2* Noncurrent__
```

So the president's loan and the tax refund are out. Money that doesn't come from customers is called [ti1] a nontrade receivable. [n1] It can be a loan to somebody who works there, [n2] or to a related company. [n3] It can be a tax refund, or a note from selling a building. [n4] And when employees, officers, or related companies owe the money, it's always [n4b] on a line of its own. People who read the statements want to see that. [du] Then ask [ti2] when the money will come in. If it's within a year, it's a current asset. [d1] The tax refund comes [d1b] in four months, [d1c] so it's current. [d2] The president pays the loan back [d2b] in Year 4. That's more than a year away, [d2c] so it's noncurrent.

## Farmers who pay in parts (installment)

```screen
# Some farmers pay __@ti1 a little every month__
[left 38]
image tractor-paid-in-parts 1:1 w=500
[right]
big @e1 They owe __@e1b $300,000__ in installments
list plain
- @e0 They pay over two years
- @e2 Due in more than a year: __@e2b $110,000__
- @e3 In this business, that is __@e3b normal__
- @e4 So all $300,000 is __@e4b* current__
--- @cp
# There are __@cp1* two tests__ for current
buckets h=210
- @u1 ![tractor] From customers
  - @u1b Are the terms __@u1b+0.3 normal__ // for this business?
  - @u1c Then it is current, // __@u1c+0.8 even after a year__
- @u2 ![boss] Not from customers
  - @u2b Is it due __@u2b+0.3 within a year__?
--- @sh
# Now each thing __@ti2 has its place__
statement Grizzly Tractor Co. ;; From its balance sheet, December 31 | Year 2
- @s1 (label) Current assets |
- @s1 > __@s1+0.3 Accounts receivable, less a $10,000 allowance__ | ((@s1b $250,000))
- @s2 > __@s2+0.3 Installment receivables__ | 300,000
- @s3 > __@s3+0.3 Income tax refund receivable__ | 8,000
- @s4 (label) Noncurrent assets |
- @s4 > __@s4+0.3 Loan to officer__ | 12,000
- @s5 (label) Current liabilities |
- @s5 > __@s5+0.3 Customers' credit balances__ | 14,000
```

There's one exception to that one-year test, and it's for customers. Some farmers pay for their tractors [ti1] a little every month, [e0] for two years. [e1] They owe Grizzly [e1b] $300,000. [e2] And [e2b] $110,000 of that isn't due for more than a year. [e3] But in this business, that's [e3b] normal. Everybody sells tractors that way. [e4] So all $300,000 is [e4b] current. [cp] So there are [cp1] two tests. [u1] If the money's from a customer, ask whether [u1b] the terms are normal for the business. If they are, [u1c] it's current. [u2] If it isn't, like the president's loan, ask whether [u2b] it's due within a year. [sh] Now [ti2] each thing has its place. [s1] Grizzly has an allowance for credit losses of $10,000, so its accounts receivable are [s1b] $250,000. [s2] The installments are all current, [s3] and so is the tax refund. [s4] The loan to the president is noncurrent. [s5] And the farmers who paid too much are in the liabilities.

## The whole thing on one screen (recap)

```screen
# First the note, __@ti1 then the account__
recap
- @r1 :tag: A cash price | @r1b __@z1* That is the sale__
- @r2 :calculator: No cash price | @r2b __@z2* The present value__, at the market rate
- @r3 :clock: The rest of the note | @r3b __@z3* Interest__, earned year by year
- @r4 :undo-2: Customers who paid too much | @r4b __@z4* A current liability__
- @r5 :landmark: Not from customers | @r5b __@z5* A line of its own__, by due date
- @r6 :calendar-days: Customers' installments | @r6b __@z6* Current__, if the terms are normal
```

Here it is on one screen. [ti1] First, the note. [r1] If there's a cash price, [r1b] [z1] that's the sale. [r2] If there isn't, [r2b] it's [z2] the present value, at the market rate. [r3] The rest of the note [r3b] is [z3] interest, and you earn it year by year. Then, the account. [r4] Customers who paid too much [r4b] are [z4] a current liability. [r5] Money that isn't from customers [r5b] gets [z5] a line of its own, and its due date says where. [r6] And customers' installments [r6b] are [z6] current, if that's how the business normally sells.

## Where to go next (outro)

[links] So when somebody offers you two years with no interest, ask what the cash price is. [next] In the next video, we'll start on inventory, with goods that are out on a truck, and ask whose they are.
