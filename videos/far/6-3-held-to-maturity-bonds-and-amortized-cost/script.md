---
number: 6.3
title: Held-to-maturity bonds // and amortized cost
subtitle: Why the price along the way does not count
bear: hourglass
voice: Wren
spoken: shine
links: Investments: the chapter, practice questions, and simulations
---

## A bond that you plan to keep (hook)

```screen
# A bond that a company plans to __@ti1 keep to the end__
[left 38]
image safe 1:1 w=480
[right]
list plain
- @h1 __@h1b* Held to maturity__ (HTM)
- @h2 It stays on the books at __@h2b* amortized cost__
- @h3 Changes in its price are __@h3b not recorded__
--- @svb
# Silicon Valley Bank's HTM bonds, __@ti2 at two amounts__
logo svb
stack max=91.3
- @s1 gray 91.3 __@s1b $91.3 billion__ ;; On the balance sheet
stack max=91.3
- @s2 green 76.2 __@s2b* $76.2 billion__ ;; What they were worth
- @s3 (hatch) 15.1 __@s3b About $15 billion__
small Rounded, at December 31, 2022, from SVB Financial Group's Form 10-K
--- @cap
# The gap was __@ti3 on the balance sheet__
logo svb
text @q1 "__@q1b=line Held-to-maturity securities, at amortized cost__ ... // (__@q2b=line fair value of $76,169__ ...)"
list plain
- @q3 It was __@q3b in parentheses__, but not in net income or in equity
- @q4 All of the company's equity was __@q4b* $16.3 billion__
small In millions, December 31, 2022, from SVB Financial Group's Form 10-K
```

Say that a company buys a bond, and plans to [ti1] keep it to the end. [h1] That's called [h1b] held to maturity, or HTM. [h2] The bond stays on the books at [h2b] amortized cost, [h3] and changes in its price are [h3b] not recorded. So the books and the market can be far apart. [svb] At the end of 2022, Silicon Valley Bank had a lot of these bonds. [s1] Its balance sheet had them at [s1b] $91.3 billion. [ti2] [s2] They were worth [s2b] $76.2 billion. [s3] That's [s3b] about $15 billion less. [cap] And the bank said so, [ti3] on the balance sheet. [q1] The line reads [q1b] held-to-maturity securities, at amortized cost, and then it gives [q2b] the fair value, $76,169 million, [q3] in [q3b] parentheses. That's the only place where you can see the gap. It wasn't in net income, and it wasn't in equity. [q4] All of the company's equity was [q4b] $16.3 billion. [title] In this video, we'll see [plan] why the price doesn't count, and work out [discount] a bond [first] year [schedule] by year, at a discount and at [premium] a premium. Then we'll see what happens when [drop] the price drops, which [credit] loss does count, and why nobody should [early] sell early.

## Why the price does not count (plan)

```screen
# Grizzly Inc. is __@ti1 saving for a ferry__
[left 38]
image captain-bond 1:1 w=500 | @p1 Grizzly Inc.
[right]
list plain
- @p2 It will need a new one __@p2b in five years__
- @p3 So it buys a bond that pays back // __@p3b $100,000__ at the end of Year 5
--- @path
# The price moves, but __@ti2 the end is fixed__
chart h=540 x=0..5 y=85000..105000:5000 $ xt="0 Bought, 1 Year 1, 2 Year 2, 3 Year 3, 4 Year 4, 5 Year 5"
- (hl@c1b) @c1 line gray 0,95900 0.5,93000 1,90000 1.5,91500 2,96500 2.5,102000 3,101500 3.5,97500 4,96500 4.5,98800 5,100000 at=2.1,103600 dur=3 ;; Its price
- (hl@c2b) @c2 dot dark 5,100000 at=4.55,102400 ;; $100,000
- (hl@c3b) @c3 line green 0,95900 1,96613 2,97376 3,98192 4,99065 5,100000 at=2.9,94800 dur=2 ;; Amortized cost
--- @two
# HTM __@ti3 takes two things__
buckets h=230
- @t1 ![ignore-price] __@t1b* It intends to__ hold the bond
  - @t2 It is not waiting for // __@t2b a better price__
- @t3 ![cash-chest] __@t3b* It is able to__ hold the bond
  - @t4 It has __@t4b other cash__ // for the next five years
text @t5 If either one is missing, the bond is __@t5b=yellow not HTM__
```

Grizzly Inc. [p1] runs a ferry, and the boat is getting old. [p2] It'll need a new one [p2b] in five years, so it's [ti1] saving up. [p3] It buys a bond that will pay back [p3b] $100,000 at the end of Year 5, just when it needs the money. [path] Until then, [c1] the bond's price goes up and down. It may drop, and it may climb. [c2] But when it ends, the borrower pays [c2b] $100,000, and [ti2] that's fixed. If Grizzly never sells, it never gets any of [c1b] those prices in between. [c3] So the books follow this line instead, from what Grizzly paid to what it'll get back. That's [c3b] amortized cost. [two] A company can't pick this just to keep a price drop off its books. HTM [ti3] takes two things. [t1] First, Grizzly [t1b] intends to hold the bond, [t2] and it's not waiting for [t2b] a better price. [t3] Second, it's [t3b] able to hold it. [t4] It has [t4b] other cash to run the ferry for five years. [t5] If either one is missing, [t5b] the bond isn't HTM. And if Grizzly might sell, it's available for sale.

## Why it costs less than its face (discount)

```screen
# The bond __@ti1 pays less__ than others do
[left 34]
image price-list 1:1 w=420
[right]
table A five-year bond | Rate | Cash a year
- @d1 This bond, __@d1b stated rate__ | 6% | $6,000
- @d2 Others like it, __@d2b market rate__ | 7% | $7,000
text @d3 So nobody pays the full __@d3b=yellow $100,000__
--- @disc
# Grizzly Inc. buys it __@ti2 at a discount__
stack max=100000 What it gets back at the end of Year 5: $100,000
- @e1 gray 95900 $95,900 ;; __@e1b What it pays__
- @e2 green 4100 $4,100 ;; __@e2b* Interest__
text @e3 That interest is earned __@e3b* a little each year__, not all at the end
```

What does Grizzly pay for that bond? [d1] It has [d1b] a stated rate of 6%, so it pays $6,000 a year. [d2] But the market rate is [d2b] 7%, so another bond like it would pay $7,000. [ti1] This one pays less, [d3] and nobody gives [d3b] the full $100,000 for it. [disc] It sells [ti2] at a discount. [e1] Grizzly [e1b] pays $95,900, and gets $100,000 back. [e2] The other $4,100 is [e2b] interest, too. It makes up for the low payments. [e3] And Grizzly earns it [e3b] a little each year, not all at the end.

## The first year (first)

```screen
# Each rate __@ti1 has its own amount__
buckets h=230
- @p1 ![coin-sprout] __@p1b* Interest income__
  - @p2 Market rate, on __@p2b amortized cost__
  - @p3 What it has invested
- @p4 ![bond] __@p4b* Cash__
  - @p5 Stated rate, on __@p5b the face amount__
  - @p6 What the bond promises
--- @num
# In Year 1, it earns __@ti4 more than it gets__
table Year 1 | Rate | Amount | Result
- @f1 Interest income | 7% | $95,900 | ((@f1c $6,713))
- @f2 Cash | 6% | $100,000 | ((@f2c=black $6,000))
- @f3 (total) Added to amortized cost | | | ((@f3b $713))
--- @ent
# The $713 __@ti2 goes on the bond__
journal December 31, Year 1
- @j1 Dr __@j1b Cash__ | 6,000
- @j2 Dr __@j2b* Investment in HTM securities__ | 713
- @j3 Cr __@j3b Interest income__ | 6,713
text @j4 Amortized cost goes from $95,900 to __@j4b* $96,613__
--- @trap
# The wrong pairs look __@ti3 almost right__
table What to multiply | Result |
- @w1 7% of $95,900 | $6,713 | @w1b Interest income
- @w2 6% of $100,000 | $6,000 | @w2b Cash
- @w3 7% of $100,000 | $7,000 | __@w3b=yellow* Wrong__
- @w4 6% of $95,900 | $5,754 | __@w4b=yellow* Wrong__
text @w5 Market rate with __@w5b* amortized cost__, stated rate with __@w6b* the face__
```

There are two rates here, 6% and 7%, and [ti1] each one has its own amount. [p1] For [p1b] interest income, [p2] take the market rate, on [p2b] amortized cost, [p3] because that's what Grizzly has invested. [p4] For [p4b] the cash, [p5] take the stated rate, on [p5b] the face amount, [p6] because that's what the bond promises. [num] So in Year 1, [f1] interest income is 7% of $95,900, or [f1c] $6,713. [f2] The cash is 6% of $100,000, or [f2c] $6,000. [f3] Grizzly [ti4] earned [f3b] $713 more than it got. [ent] Where does that go? [ti2] On the bond. [j1] Debit [j1b] cash for $6,000. [j2] Debit [j2b] the investment for $713. [j3] And credit [j3b] interest income for all $6,713. [j4] Now the bond is at [j4b] $96,613. [trap] On the exam, the wrong pairs look [ti3] almost right. [w1] These are the ones to use, [w1b] for income [w2] and [w2b] for cash. [w3] 7% of the face amount is $7,000, and that's [w3b] wrong. [w4] So is [w4b] 6% of what Grizzly paid. [w5] The market rate goes with [w5b] amortized cost, and the stated rate goes with [w6b] the face.

## All five years (schedule)

```screen
# The same steps, __@ti1 five times__
table Year | Interest, 7% | Cash | Added | Amortized cost
- @y0 Bought | | | | $95,900
- @y1 1 | $6,713 | $6,000 | $713 | ((@y1b=black 96,613))
- @y2 2 | ((@y2b=black 6,763)) | 6,000 | 763 | 97,376
- @y3 3 | 6,816 | 6,000 | 816 | 98,192
- @y4 4 | 6,873 | 6,000 | 873 | 99,065
- @y5 5 | 6,935 | 6,000 | 935 | ((@y5b 100,000))
--- @chk
# Check it __@ti2 with the totals__
table All five years | Amount
- @k1 Interest income | $34,100
- @k2 Less: cash, __@k2b $6,000 a year__ | (30,000)
- @k3 (total) Added to the bond | ((@k3b $4,100))
text @k4 That is __@k4b* the whole discount__
--- @mat
# Then the borrower __@ti3 pays it all back__
[left 46]
image new-ferry 3:2 w=680
[right]
list plain
- @m0 Grizzly Inc. gets __@m0b* $100,000__
- @m4 It can buy __@m4b its new ferry__
--- @last
# At the end, there is __@ti4 no gain__
journal December 31, Year 5
- @m1 Dr __@m1b Cash__ | 100,000
- @m2 Cr __@m2b Investment in HTM securities__ | 100,000
text @m3 It has already __@m3b* reported the $4,100__ as interest
```

Then do [ti1] the same steps five times. [y0] Start with $95,900. [y1] After Year 1, it's [y1b] $96,613. [y2] In Year 2, take 7% of that, and the income is [y2b] $6,763. It's a bit higher, because more is invested. [y3] Year 3 works the same way, [y4] and so does Year 4. [y5] And at the end of Year 5, the bond is at exactly [y5b] $100,000. If yours is off by more than a few dollars, find the wrong year. [chk] You can also [ti2] check the totals. [k1] Interest income over five years is $34,100. [k2] The cash is [k2b] $30,000. [k3] The rest is [k3b] $4,100, [k4] and that's [k4b] the whole discount. [mat] Then the borrower [ti3] pays it all back. [m0] Grizzly gets [m0b] $100,000, [m4] and it can buy [m4b] its new ferry. [last] Here's that entry. [m1] Debit [m1b] cash, [m2] and credit [m2b] the bond, for the same $100,000. There's [ti4] no gain on the last day. Grizzly did get $4,100 more than it paid, [m3] but it has already [m3b] reported all of that as interest, year by year.

## When it costs more than its face (premium)

```screen
# Now say that others __@ti1 pay only 5%__
[left 38]
image bond-wanted 1:1 w=490
[right]
list plain
- @u1 This bond __@u1b pays 6%__, so investors want it
- @u2 The price goes __@u2b* above $100,000__
- @u3 That is __@u3b a premium__
--- @tab
# This time, amortized cost __@ti3 goes down__
table A market rate of 5% | Year 1
- @v1 Price | ((@v1b=black $104,329))
- @v2 Interest income, __@v2b 5% of $104,329__ | 5,216
- @v3 Less: cash, __@v3b still 6% of the face__ | (6,000)
- @v4 (total) Amortized cost, December 31 | ((@v4c $103,545))
text @v5 The $784 is __@v5b* its own money, coming back__
--- @both
# Both bonds __@ti2 end at the same place__
chart h=560 x=0..5 y=94000..106000:4000 $ xt="0 Bought, 1 Year 1, 2 Year 2, 3 Year 3, 4 Year 4, 5 Year 5"
- (hl@g1b) @g1 line gray 0,104329 1,103545 2,102722 3,101858 4,100951 5,100000 at=1.3,104600 dur=2 ;; A premium comes down
- (hl@g2b) @g2 line green 0,95900 1,96613 2,97376 3,98192 4,99065 5,100000 at=1.9,95700 dur=2 ;; A discount goes up
- (hl@g3b) @g3 dot dark 5,100000 at=4.4,102700 ;; $100,000
```

What if other bonds [ti1] pay only 5%? [u1] This one [u1b] pays 6%, so investors want it, [u2] and the price goes [u2b] above the face amount. [u3] That's [u3b] a premium. [tab] [v1] Say that Grizzly pays [v1b] $104,329. [v2] Interest income is [v2b] 5% of that, $5,216. [v3] But the cash is [v3b] still $6,000, so it gets $784 more than it earns. [v5] That's [v5b] its own money, coming back. [v4] So amortized cost [ti3] goes down, to [v4c] $103,545. [both] [g1] So a premium [g1b] comes down each year, and so does the interest income. [g2] A discount [g2b] goes up, and so does the income. [g3] And both of them [ti2] end at $100,000. So for any bond, check the last line. It has to be [g3b] the face amount.

## When the price drops (drop)

```screen
# The price falls to __@ti1 $90,000__
[left 40]
image ignore-price 1:1 w=500
[right]
list plain
- @a1 On the balance sheet: __@a1b* $96,613__
- @a2 In net income: __@a2b* nothing__
- @a2c In other comprehensive income (OCI): __@a2d* nothing__
- @a3 In the notes: __@a3b the fair value__
--- @cmp
# One bond, __@ti2 under each label__
table December 31, Year 1 | Trading | Available for sale | Held to maturity
- @b1 Balance sheet | ((@b1c=black $90,000)) | ((@b1d=black $90,000)) | ((@b1b $96,613))
- @b2 Loss in net income | ((@b2b=black ($6,613))) | $0 | $0
- @b3 Loss in OCI | $0 | ((@b3b=black ($6,613))) | $0
- @b4 __@b4b Interest income__ | $6,713 | $6,713 | $6,713
text @b5 Count the loss __@b5b from amortized cost__, $96,613
--- @boa
# Bank of America's gap __@ti3 got smaller__
logo bank-of-america
stack max=109 End of 2022
- @o1 gray 109 __@o1b About $109 billion__ below amortized cost
stack max=109 End of 2025
- @o2 green 80 __@o2b* About $80 billion__
text @o3 It was __@o3b never in net income or OCI__
small Rounded, from Bank of America's Forms 10-K for 2023 and 2025
```

Go back to the discount bond. At the end of Year 1, its price [ti1] falls to $90,000, because interest rates went up. What does Grizzly record? [a1] On the balance sheet, the bond is still at [a1b] $96,613. [a2] In net income, there's [a2b] nothing. [a2c] In other comprehensive income, or OCI, there's [a2d] nothing. [a3] The notes give [a3b] the fair value, so readers can see it. [cmp] Look at the same bond [ti2] under each label. [b1] Trading and available for sale have it at fair value, [b1c] $90,000 [b1d] for both. Held to maturity leaves it at [b1b] $96,613. [b2] Trading puts the loss [b2b] in net income, [b3] and available for sale puts it [b3b] in OCI. [b5] That loss is $6,613, because you count [b5b] from amortized cost, and not from what Grizzly paid. [b4] And [b4b] interest income is the same for all three. [boa] What if a company just waits? Bank of America held most of its bonds. [o1] At the end of 2022, they were [o1b] about $109 billion below amortized cost. [o2] Three years later, that was [o2b] about $80 billion. So the gap [ti3] got smaller, [o3] and it was [o3b] never in net income or OCI. If the borrowers pay, it closes by the last day.

## The loss that does count (credit)

```screen
# What if the borrower __@ti1 cannot pay it all__?
[left 38]
image broken-bridge 1:1 w=480
[right]
list plain
- @n1 Holding on __@n1b will not help__ with that
- @n2 So it needs __@n2b* an allowance__, // from the day it buys the bond
- @n3 For losses it expects // __@n3b over the bond's whole life__
--- @ent
# Grizzly Inc. __@ti2 expects to lose $1,200__
journal December 31, Year 1
- @x1 Dr __@x1b* Credit loss expense__ | 1,200
- @x2 Cr __@x2b* Allowance for credit losses (HTM)__ | 1,200
text @x3 For U.S. Treasuries, the allowance __@x3b may be zero__
--- @bs
# The balance sheet shows __@ti3 the net amount__
statement Grizzly Inc. ;; December 31, Year 1 | HTM bond
- @z1 __@z1b Amortized cost__ | $96,613
- @z2 __@z2b Allowance for credit losses__ | (1,200)
- @z3 (double) __@z3b=arrow Investment in HTM securities, net__ | $95,413
text @z4 The price, $90,000, is __@z4b still not in there__
--- @svb2
# Silicon Valley Bank's allowance __@ti4 was tiny__
logo svb
stack max=15152 The gap
- @u1 gray 15152 __@u1b About $15 billion__
stack max=15152 The allowance
- @u2 green 6 __@u2b* $6 million__
text @u3 It was not a gap about __@u3b borrowers who could not pay__
small Rounded, at December 31, 2022, from SVB Financial Group's Form 10-K
```

There's one loss that does count. What if the borrower [ti1] can't pay it all back? [n1] Then holding on [n1b] won't help. [n2] So Grizzly needs [n2b] an allowance, starting on the day it buys the bond. [n3] It covers the losses that it expects [n3b] over the bond's whole life, and it's updated at each balance sheet date. [ent] Say that at the end of Year 1, Grizzly [ti2] expects to lose $1,200. [x1] Debit [x1b] credit loss expense, [x2] and credit [x2b] the allowance. [x3] For a very safe borrower, like the U.S. Treasury, the allowance [x3b] may be zero. [bs] The balance sheet [ti3] shows the net amount. [z1] [z1b] Amortized cost, $96,613, [z2] less [z2b] the allowance, [z3] is [z3b] $95,413. [z4] The price is $90,000, and that's [z4b] still not in there. [svb2] Now Silicon Valley Bank makes more sense. [u1] Its bonds were [u1b] about $15 billion below amortized cost, [u2] and its allowance [ti4] was only [u2b] $6 million. [u3] The gap wasn't about [u3b] borrowers who couldn't pay, so it stayed in the parentheses.

## Why nobody should sell early (early)

```screen
# In Year 2, __@ti1 the engine breaks__
[left 38]
image broken-engine 1:1 w=500
[right]
list plain
- @i1 Grizzly Inc. needs cash, // so it sells __@i1b one of its HTM bonds__
- @i2 It said that it was __@i2b able to hold them__
- @i3 Who will believe that __@i3b=yellow* about the others__?
--- @why
# Which reasons __@ti2 are good enough__?
list plain
- (x@r1b) @r1 It needs the cash
- (x@r2b) @r2 The price went up
- (x@r3b) @r3 Another bond pays more
- (v@r4b) @r4 __@r4c* The borrower's credit got much worse__
- (v@r5b) @r5 __@r5c* The bond is almost over__
--- @tai
# One sale can __@ti3 taint the whole group__
[left 38]
image dominoes 1:1 w=480
[right]
list plain
- @t1 The other bonds __@t1b=yellow* may lose the label__, too
- @t2 They move to __@t2b* available for sale__ (AFS)
- @t3 And that means __@t3b fair value__
--- @mov
# So the price __@ti4 is on the books__ after all
journal To available for sale, at fair value
- @l1 Dr __@l1b Investment in AFS securities__ | 312,000
- @l2 Cr __@l2b Investment in HTM securities__ | 300,000
- @l3 Cr __@l3b* Unrealized gain on AFS (OCI)__ | 12,000
```

Now say that in Year 2, [ti1] the ferry's engine breaks. Grizzly owns a few HTM bonds, [i1] and it sells [i1b] one of them to pay for the repair. [i2] But it said that it was [i2b] able to hold them. [i3] So who will believe that [i3b] about the others? [why] Only a few reasons [ti2] are good enough. [r1] Needing the cash [r1b] isn't. [r2] A higher price [r2b] isn't, [r3] and neither is [r3b] a better bond. [r4] But if [r4c] the borrower's credit got much worse, [r4b] that's a reason, because the plan didn't change. The borrower did. [r5] And when [r5c] the bond is almost over, say in its last three months, [r5b] selling counts as holding it to the end. [tai] Without a good reason, that one sale can [ti3] taint the whole group. [t1] The other bonds [t1b] may lose the label, too, [t2] and move to [t2b] available for sale, [t3] at [t3b] fair value. [mov] Say that they have an amortized cost of $300,000, and they're worth $312,000. [l1] Debit [l1b] available for sale for $312,000. [l2] Take [l2b] the old amount out. [l3] And the $12,000 goes in [l3b] OCI. So now, the price [ti4] is on the books after all.

## Where it goes on the balance sheet (where)

```screen
# Current or noncurrent? __@ti1 Count the months left__
timeline 0..5 pad=0
- year gray 0..1 Year 1
- year gray 1..2 Year 2
- year gray 2..3 Year 3
- year gray 3..4 Year 4
- year gray 4..5 Year 5
- @o1 span gray 0..4 __@o1b Noncurrent__
- @o2 span green 4..5 __@o2b* Current__
- @o3 5 The bond ends
text @o4 Current means that it ends __@o4b* within 12 months__
--- @sta
# So it moves __@ti2 a year before it ends__
statement Grizzly Inc. ;; December 31 | Year 4 | Year 3
- (label) Current assets | |
- @e1 > __@e1b* HTM bond, before any allowance__ | $99,065 |
- (label) Noncurrent assets | |
- @e2 > __@e2b HTM bond, before any allowance__ | | $98,192
```

One last thing, and it's an easy point. Is the bond a current asset? [ti1] Count the months that are left. [o4] Current means that the bond ends [o4b] within 12 months. [o1] So for most of its life, it's [o1b] noncurrent. [o3] But it ends on the last day of Year 5, [o2] so on the balance sheet a year before that, it's [o2b] current. [sta] [e2] At the end of Year 3, it's in [e2b] noncurrent assets, at $98,192. [e1] At the end of Year 4, it [ti2] moves up to [e1b] current assets, at $99,065.

## The whole thing on one screen (recap)

```screen
# Held to maturity (HTM), in short
recap
- @r1 :shield-check: To use it | @r1b __@z1* Intend to hold__, and be able to
- @r2 :percent: Interest income | @r2b __@z2* Market rate__, on amortized cost
- @r3 :banknote: Cash | @r3b Stated rate, on __@z3* the face__
- @r4 :chart-line: A change in price | @r4b __@z4* Not recorded__, only disclosed
- @r5 :triangle-alert: A credit loss | @r5b __@z5* An allowance__, from day one
- @r6 :ban: An early sale | @r6b Can __@z6=yellow* taint__ the others
```

Here's all of it on one screen. [r1] To use HTM, a company [r1b] has to [z1] intend to hold the bond, and be able to. [r2] Interest income [r2b] is [z2] the market rate, on amortized cost. [r3] The cash [r3b] is the stated rate, on [z3] the face. [r4] A change in price [r4b] is [z4] not recorded, only disclosed. [r5] A credit loss [r5b] goes in [z5] an allowance, from day one. [r6] And an early sale [r6b] can [z6] taint the others.

## Where to go next (outro)

[links] So when you see bonds at amortized cost, read the parentheses, and see what they're worth today. [next] In the next video, we'll follow one bond that is available for sale, from the day we buy it to the day we sell it. [date] Have a good day.
