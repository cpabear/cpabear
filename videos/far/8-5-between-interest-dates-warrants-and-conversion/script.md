---
number: 8.5
title: Bonds 3: // between interest dates, warrants, and conversion
subtitle: When a bond comes with something extra
bear: books
voice: Wren
spoken: shine
links: Long-Term Liabilities and Bonds Payable: the chapter, practice questions, and simulations
---

## Bonds with something extra (hook)

```screen
# Some bonds come with __@ti1 something extra__
cards h=250
- @h1 ![calendar] __@h1+0.4 Interest__ ;; It has already built up
- @h2 ![warrant-loose] __@h2+0.4 A warrant__ ;; A right to buy stock
- @h3 ![bond-machine] __@h3+0.4 Conversion__ ;; The bond can become stock
--- @gs
# GameStop's notes pay __@ti2 no regular interest__
logo gamestop
[left 38]
image game-shop 1:1 w=480
[right]
big @g1 It borrowed __@g1b $4.2 billion__ in 2025
list plain
- @g2 The notes "will not bear // __@g2b=line regular interest__"
- @g4 They __@g4b* can turn into its stock__
small GameStop's Form 10-K for fiscal 2025
--- @bs
# On its balance sheet, it is __@b4 all debt__
logo gamestop
statement | January 31, 2026
- @b1 What it borrowed | $4.20 billion
- @b2 Less: issue costs not yet expensed | (0.04 billion)
- @b3 (total) Long-term debt | ((@b3b $4.16 billion))
text @b5 __@b5b* Nothing in equity__ for the right to convert
small Rounded, from GameStop's Form 10-K for fiscal 2025
```

A bond is a promise to pay interest, and to pay the money back. But some bonds come with [ti1] something extra, and this video is about where that goes in the books. [h1] It can be interest that's already built up when the bond is sold. [h2] It can be a warrant, which is a right to buy the company's stock. [h3] Or it can be the right to turn the bond itself into stock. [gs] That last one can be worth a lot. In 2025, GameStop, the chain of video game stores, [g1] borrowed [g1b] $4.2 billion by selling notes. [g2] And they pay [ti2] [g2b] no regular interest. So why did anyone buy them? [g4] Because they [g4b] can turn into GameStop's stock. [bs] Now look at its balance sheet. [b1] GameStop borrowed $4.2 billion. [b2] Take off the issue costs, which is what it paid to sell the notes. [b3] That leaves [b3b] $4.16 billion, and it's [b4] all debt. [b5] [b5b] Nothing went to equity for the right to convert. [title] In this video, we'll see [dates back premium] what happens when a bond is sold between two interest dates. We'll split one price between [warrants fixed] a bond and a warrant. And we'll follow [convert sweeten] a bond as it turns into stock.

## Sold between two interest dates (dates)

```screen
# Kodiak Corp. __@ti1 makes kayaks__
[left 38]
image kayak-shop 1:1 w=500
[right]
big @k1 It sells __@k1b $1,000,000 of bonds__
list plain
- @k2 They pay __@k2b 6% a year__
- @k3 Half on __@k3b January 1__, // and half on __@k3c July 1__
- @k4 But they are sold on __@k4b* March 1__
--- @cal
# Two of the six months __@ti2 came before the sale__
svg h=370
<text x="4" y="60" data-at="six+0" data-fx="fade" font-weight="500">January</text>
<path data-at="acc+0" data-fx="fade" d="M14 112h0M44 112h0M74 112h0M104 112h0M134 112h0M164 112h0M194 112h0M14 144h0M44 144h0M74 144h0M104 144h0M134 144h0M164 144h0M194 144h0M14 176h0M44 176h0M74 176h0M104 176h0M134 176h0M164 176h0M194 176h0M14 208h0M44 208h0M74 208h0M104 208h0M134 208h0M164 208h0M194 208h0M14 240h0M44 240h0M74 240h0" stroke="var(--green)" stroke-width="21" stroke-linecap="round" fill="none" />
<text x="270" y="60" data-at="six+0.2" data-fx="fade" font-weight="500">February</text>
<path data-at="acc+0.5" data-fx="fade" d="M280 112h0M310 112h0M340 112h0M370 112h0M400 112h0M430 112h0M460 112h0M280 144h0M310 144h0M340 144h0M370 144h0M400 144h0M430 144h0M460 144h0M280 176h0M310 176h0M340 176h0M370 176h0M400 176h0M430 176h0M460 176h0M280 208h0M310 208h0M340 208h0M370 208h0M400 208h0M430 208h0M460 208h0" stroke="var(--green)" stroke-width="21" stroke-linecap="round" fill="none" />
<text x="536" y="60" data-at="six+0.4" data-fx="fade" font-weight="500">March</text>
<path data-at="own+0" data-fx="fade" d="M546 112h0M576 112h0M606 112h0M636 112h0M666 112h0M696 112h0M726 112h0M546 144h0M576 144h0M606 144h0M636 144h0M666 144h0M696 144h0M726 144h0M546 176h0M576 176h0M606 176h0M636 176h0M666 176h0M696 176h0M726 176h0M546 208h0M576 208h0M606 208h0M636 208h0M666 208h0M696 208h0M726 208h0M546 240h0M576 240h0M606 240h0" stroke="var(--quiet)" stroke-opacity="0.45" stroke-width="21" stroke-linecap="round" fill="none" />
<text x="802" y="60" data-at="six+0.6" data-fx="fade" font-weight="500">April</text>
<path data-at="own+0.4" data-fx="fade" d="M812 112h0M842 112h0M872 112h0M902 112h0M932 112h0M962 112h0M992 112h0M812 144h0M842 144h0M872 144h0M902 144h0M932 144h0M962 144h0M992 144h0M812 176h0M842 176h0M872 176h0M902 176h0M932 176h0M962 176h0M992 176h0M812 208h0M842 208h0M872 208h0M902 208h0M932 208h0M962 208h0M992 208h0M812 240h0M842 240h0" stroke="var(--quiet)" stroke-opacity="0.45" stroke-width="21" stroke-linecap="round" fill="none" />
<text x="1068" y="60" data-at="six+0.8" data-fx="fade" font-weight="500">May</text>
<path data-at="own+0.8" data-fx="fade" d="M1078 112h0M1108 112h0M1138 112h0M1168 112h0M1198 112h0M1228 112h0M1258 112h0M1078 144h0M1108 144h0M1138 144h0M1168 144h0M1198 144h0M1228 144h0M1258 144h0M1078 176h0M1108 176h0M1138 176h0M1168 176h0M1198 176h0M1228 176h0M1258 176h0M1078 208h0M1108 208h0M1138 208h0M1168 208h0M1198 208h0M1228 208h0M1258 208h0M1078 240h0M1108 240h0M1138 240h0" stroke="var(--quiet)" stroke-opacity="0.45" stroke-width="21" stroke-linecap="round" fill="none" />
<text x="1334" y="60" data-at="six+1" data-fx="fade" font-weight="500">June</text>
<path data-at="own+1.2" data-fx="fade" d="M1344 112h0M1374 112h0M1404 112h0M1434 112h0M1464 112h0M1494 112h0M1524 112h0M1344 144h0M1374 144h0M1404 144h0M1434 144h0M1464 144h0M1494 144h0M1524 144h0M1344 176h0M1374 176h0M1404 176h0M1434 176h0M1464 176h0M1494 176h0M1524 176h0M1344 208h0M1374 208h0M1404 208h0M1434 208h0M1464 208h0M1494 208h0M1524 208h0M1344 240h0M1374 240h0" stroke="var(--quiet)" stroke-opacity="0.45" stroke-width="21" stroke-linecap="round" fill="none" />
<g data-at="acc+0.9"><path d="M4 286V302H470V286" stroke="var(--text)" stroke-width="3" fill="none" /><text x="237" y="350" text-anchor="middle" hl="ti2+0.6">Before the sale</text></g>
<g data-at="own+1.4"><path d="M536 286V302H1534V286" stroke="var(--text)" stroke-width="3" fill="none" /><text x="1035" y="350" text-anchor="middle" hl="own2">The buyers hold the bonds</text></g>
--- @fix
# So the buyers __@ti4 pay it up front__
[left 42]
image bond-sale 1:1 w=520
[right]
list plain
- @fix2 On March 1, the buyers pay // for __@fix2+0.4 January and February__
- @fix3 On July 1, Kodiak Corp. pays // __@fix3+0.4* all six months__
- @fix4 So they earn __@fix4+0.3 just their four__
--- @chk
# The check is __@ti3 bigger than the price__
[left 34]
image check 1:1 w=440
[right]
table The buyers' check | Amount
- @c1 1,000 bonds, at face | ((@c1b=black $1,000,000))
- @c2 __@c2c* Accrued interest__ ;; $1,000,000 × 6% × 2/12 | ((@c2b 10,000))
- (total) @c3 Cash received | $1,010,000
```

Kodiak Corp. [ti1] makes kayaks, and it needs money for a bigger workshop. [k1] So it sells a thousand bonds at their face value, for [k1b] $1 million. [k2] They pay [k2b] 6% a year, [k3] half on [k3b] January 1, and half on [k3c] July 1. [k4] But Kodiak doesn't sell them until [k4b] March 1. [cal] On July 1, it'll pay [six] six full months of interest to whoever holds a bond. It won't ask when they bought it. [acc] But January and February [ti2] came before the sale, so the buyers haven't earned those two. [own] They've only earned the last four months, [own2] while they hold the bonds. [fix] The fix is simple. On March 1, the buyers [fix2] pay for the first two months [ti4] up front. Then on July 1, [fix3] they get all six months, [fix4] and they've earned exactly four. [chk] So how big is the check? [c1] The bonds are [c1b] $1 million. [c2] Two months of interest, at 6% a year, is [c2b] $10,000. That's called [c2c] accrued interest. [c3] So the buyers send $1,010,000, and that's [ti3] more than the price of the bonds.

## Take it in, and give it back (back)

```screen
# The extra $10,000 is __@na=yellow* not income__
journal March 1, Year 1
- @a1 Dr __@a1+0.2 Cash__ | 1,010,000
- @a2 Cr __@a2+0.2 Bonds payable__ | 1,000,000
- @a3 Cr __@a3+0.2 Interest payable__ | 10,000
text @a4 Kodiak Corp. __@a4b owes it to the buyers__
--- @july
# On July 1, it __@ti1 goes back__
stack max=30 Interest paid: $30,000
- @bk gray 10 __@bk+0.3 $10,000__ ;; Owed since March 1
- @four green 20 __@four+0.3 $20,000__ ;; Four months of expense
journal July 1, Year 1
- @j1 Dr __@j1+0.2 Interest payable__ | 10,000
- @j2 Dr __@j2+0.2 Interest expense__ | 20,000
- @j3 Cr Cash | 30,000
--- @year
# Year 1 has __@ti2* ten months__ of interest
timeline 0..12 pad=90 w=330
- 0 January 1
- 2 March 1 ;; Sold
- 6 July 1 ;; Paid
- @dec 12 __@dec+0.4 December 31__
- @y1 span green 2..6 $20,000 paid
- @y2 span green 6..12 $30,000 accrued
eq @y3 $20,000 + $30,000 = | @y4 ((@y4+0.5 $50,000))
--- @st
# Where it all __@ti3 ends up__
statement Kodiak Corp. ;; Year 1
- (label) Income statement
- @s1 > __@s1+0.3 Interest expense__ | $50,000
- (label) Balance sheet, December 31
- @s2 > __@s2+0.3 Interest payable__, current | $30,000
- @s3 > __@s3+0.3 Bonds payable__, noncurrent | $1,000,000
```

Here's the entry on March 1. [a1] Debit cash for the whole check, [a2] and credit bonds payable for $1 million. [a3] The $10,000 goes in interest payable. [na] It isn't income, because [a4] Kodiak [a4b] owes it to the buyers. [july] On July 1, Kodiak pays six months of interest, $30,000. [bk] The first $10,000 [ti1] goes back to the buyers. [four] The other $20,000 is Kodiak's own cost, for the four months that it had the money. [j1] So debit the payable, [j2] debit interest expense for the rest, [j3] and credit cash. [year] Then the year ends, [dec] on December 31. The next payment isn't until January 1. [y1] Kodiak has recorded $20,000 so far. [y2] But six more months have gone by, so it accrues $30,000, even though it hasn't paid it yet. [y3] Together, [y4] that's $50,000: [ti2] ten months of interest, not twelve. [st] Now look at where that [ti3] ends up. [s1] The income statement has $50,000 of interest expense. [s2] The balance sheet has $30,000 of interest payable, which is current, since it's due the next day. [s3] And the bonds are a noncurrent liability.

## What if the price is 103? (premium)

```screen
# The price can change. __@ti1 The interest does not.__
table | Sold at 100 | Sold at 103
- @p1 Price of the bonds | $1,000,000 | @p1b ((@p1c $1,030,000))
- @p2 Accrued interest | 10,000 | @p2b __@p2c 10,000__
- (total) @p3 Cash received | $1,010,000 | @p3b ((@p3c $1,040,000))
--- @two
# Keep __@ti3 the two extras__ apart
buckets h=210
- @p4 ![hourglass] The $30,000
  - @p4b Part of the price: __@p4b+0.3* a premium__
  - @p4c Spread over the bonds' life
- @p5 ![money-back] The $10,000
  - @p5b Accrued interest: __@p5b+0.3* a payable__
  - @p5c Paid back on July 1
--- @wr
# Three ways to __@ti2=yellow get the check wrong__
table The mistake | The answer it gives
- @w1 Leaves out __@w1b=yellow the interest__ | $1,030,000
- @w2 Leaves out __@w2b=yellow the premium__ | $1,010,000
- @w3 Adds __@w3b=yellow all six months__ of interest | $1,060,000
- (total) @w4 The right answer | ((@w4b $1,040,000))
```

Now change one fact. Say that the bonds sell at 103, which means 103% of face. [p1] [p1b] The price goes up to [p1c] $1,030,000. [p2] But [ti1] the interest doesn't change. [p2b] It's still two months at 6% of the face value, [p2c] $10,000. [p3] [p3b] So the check is [p3c] $1,040,000. [two] Keep [ti3] the two extras apart. [p4] The $30,000 is part of the price. [p4b] It's a premium, [p4c] and it's spread over the life of the bonds. [p5] The $10,000 [p5b] is only a payable, [p5c] and it goes back to the buyers on July 1. [wr] The exam likes to ask how much cash comes in, and there are three easy ways to [ti2] get it wrong. [w1] You can leave out [w1b] the interest. [w2] You can leave out [w2b] the premium. [w3] Or you can add [w3b] all six months, which is the whole July payment. [w4] The buyers pay for two months, so it's [w4b] $1,040,000.

## One price, two securities (warrants)

```screen
# A detachable warrant __@ti1 can be sold alone__
[left 40]
image warrant-loose 1:1 w=500
[right]
list plain
- @r1 A warrant: __@r1b the right to buy stock__
- @r2 At __@r2b a fixed price__, for a set time
- @r3 So the company sold __@r3b* two things__: // a bond (debt) and a warrant (equity)
--- @tb
# What would each one __@ti5 bring in by itself__?
text @t0 1,000 bonds, each with a warrant, __@t0b sold at 104__, for ((@t0c=black $1,040,000))
buckets h=210
- @t1 ![bond] 1,000 bonds alone
  - @t1a At 98: __@t1b $980,000__
- @t2 ![warrant-ticket] 1,000 warrants alone
  - @t2a At $20 each: __@t2b $20,000__
small @jan Sold on January 1, so there is no accrued interest
--- @sp
# Split the price by __@ti2* relative fair value__
table | Fair value | Share | Its part of the price
- @t3 The bonds | $980,000 | @s1 __@s1+0.3 98%__ | @g1 ((@g1b $1,019,200))
- @t3+0.3 The warrants | 20,000 | @s2 __@s2+0.3 2%__ | @g2 ((@g2b 20,800))
- (total) @t3+0.6 Together | $1,000,000 | | @g3 $1,040,000
--- @je
# The warrants go to __@ti3* equity__
journal January 1, Year 1
- @j1 Dr Cash | 1,040,000
- @j2 Cr __@j2+0.2 Bonds payable__ | 1,000,000
- @j3 Cr __@j3+0.2 Premium on bonds payable__ | 19,200
- @j4 Cr __@j4+0.2 Additional paid-in capital, warrants__ | 20,800
text @mis Do not give the warrants __@mis2=yellow* just their own $20,000__
--- @bk
# __@ti6* The same rule__ at work
logo bank-of-america | @bk berkshire-hathaway
stack max=5 Berkshire Hathaway paid __@bk0 $5 billion__, in 2011
- @bk1 gray 2.918 __@bk1b $2.9 billion__ ;; Preferred stock
- @bk2 green 2.082 __@bk2b $2.1 billion__ ;; Warrants
text @bk3 The warrants' part is in the column for // common stock and __@bk3b* additional paid-in capital__
small Rounded, from Bank of America's Form 10-K for 2011
--- @var
# Sold above face, and __@ti4 still a discount__
table | At 104 | At 101
- @var+0.3 Price | $1,040,000 | @v0b $1,010,000
- @var+0.6 The bonds alone | 98 | @v1b 96
- @var+0.9 Each warrant | $20 | @v2b $40
- @v3 The bonds' part of the price | $1,019,200 | @v3b ((@v3c $969,600))
- (total) @v4 Compared with $1,000,000 of face | $19,200 premium | @v4b __@v4c* $30,400 discount__
```

The second kind of extra is a warrant. [r1] It's [r1b] the right to buy the company's stock [r2] at [r2b] a fixed price, for a set time. If it's detachable, the holder [ti1] can take it off and sell it alone. [r3] So the company has really sold [r3b] two things: a bond, which is debt, and a warrant, which is usually equity. [tb] Say that each of Kodiak's bonds comes with a warrant, [t0] and they [t0b] sell at 104. That's [t0c] $1,040,000. [jan] This time, it's January 1, so there's no accrued interest. Which part of that is for the bonds? [t1] [ti5] By themselves, [t1a] they'd sell at 98, or [t1b] $980,000. [t2] The warrants would sell for [t2a] $20 each, or [t2b] $20,000. [sp] [t3] Together, that's $1 million. [s1] So the bonds are 98% of the value, [s2] and the warrants are 2%. [g3] Take the price, $1,040,000, and split it the same way, by [ti2] relative fair value. [g1] The bonds get [g1b] $1,019,200, [g2] and the warrants get [g2b] $20,800. [je] In the entry, [j1] cash comes in, [j2] and bonds payable go on at face. [j3] The bonds got $19,200 more than that, so it's a premium. [j4] And the warrants go to additional paid-in capital, [ti3] in equity. [mis] A common mistake is to give the warrants [mis2] just their own $20,000. They share the whole price in proportion. [bk] In 2011, Berkshire Hathaway paid Bank of America [bk0] $5 billion for two things at once. This wasn't a bond. It was preferred stock with warrants, but it's [ti6] the same rule. [bk1] The preferred stock got [bk1b] $2.9 billion, [bk2] and the warrants got [bk2b] $2.1 billion, [bk3] in [bk3b] paid-in capital. [var] Back to Kodiak, with new numbers. [v0b] It sells at 101. [v1b] The bonds alone would go for 96, [v2b] and each warrant for $40. [v3] [v3b] The bonds get 96% of the price, or [v3c] $969,600. [v4] [v4b] That's $30,400 under face. So Kodiak sold above face, and its bonds [ti4] [v4c] still start at a discount.

## When the warrant can't come off (fixed)

```screen
# A nondetachable warrant __@ti1 can't come off__
[left 40]
image warrant-fixed 1:1 w=500
[right]
list plain
- @n1 To use it, the holder // __@n1b gives up the bond__
- @n2 So there is only __@n2b* one security__
- @n3 And the whole price is __@n3b* debt__
--- @cmp
# Kodiak Corp. sold both __@ti2 at 104__
table | Detachable | Nondetachable
- @c1 Bonds payable | $1,000,000 | $1,000,000
- @c2 Premium | @c2a ((@c2a+0.3=black 19,200)) | @c2b ((@c2b+0.3 40,000))
- @c3 In equity, for the warrants | @c3a ((@c3a+0.3=black 20,800)) | @c3b ((@c3b+0.3 0))
- (total) @c4 Cash received | $1,040,000 | $1,040,000
--- @c5
# Look for __@ti3 one word__ first
[left 38]
image magnifier 1:1 w=460
[right]
list plain
- @c6 __@c6+0.2* Detachable__: split the price // by fair value
- @c7 __@c7+0.2* Nondetachable__: // all of it is debt
text @c8 The fair values may be there // to __@c8b=yellow mislead you__
```

But what if the warrant [ti1] can't come off? [n1] That means that to use it, the holder has to [n1b] give up the bond. [n2] So there's really just [n2b] one security, [n3] and the whole price is [n3b] debt. [cmp] Put the two side by side. Kodiak sold them both [ti2] at 104, [c1] with the same face value. [c2] When the warrants are detachable, [c2a] the premium is $19,200, [c3] and [c3a] $20,800 is in equity. When they aren't, [c2b] the premium is all $40,000, [c3b] and equity gets nothing. [c4] The cash is the same. [c5] So look for that [ti3] one word before you calculate anything. [c6] If the warrants are detachable, split the price. [c7] If they're nondetachable, it's all debt, [c8] and you don't need the fair values. They may be in the question only to [c8b] mislead you.

## A bond that turns into stock (convert)

```screen
# A convertible bond __@ti1 can become stock__
[left 40]
image bond-machine 1:1 w=500
[right]
list plain
- @v1 One bond for __@v1b 20 shares__ of stock
- @v2 At the sale, it is // __@v2b* usually all debt__
- @v3 Like a bond with a warrant // __@v3b that can't come off__
--- @wk
# Two things to __@ti4 work out first__
[left 38]
image shares 1:1 w=460
[right]
table | Amount
- @d0 Bonds on the books ;; $1,000,000 - $20,000 | @d1 __@d1+0.3 $980,000__
- @d2 Par value of the new shares ;; 20,000 shares × $1 | @d3 __@d3+0.3 $20,000__
--- @cv
# Then, record __@ti2 the conversion__
journal All 1,000 bonds become stock
- @j1 Dr __@j1+0.2 Bonds payable__ | 1,000,000
- @j2 Cr __@j2+0.2 Discount on bonds payable__ | 20,000
- @j3 Cr __@j3+0.2 Common stock__ | 20,000
- @j4 Cr __@j4+0.2 Additional paid-in capital__ | 960,000
--- @mv
# The debt __@ti3 moves over to equity__
cards h=230
- @m1 ![bond] Liabilities ;; __@m1b Down $980,000__
- @m2 ![shares] Equity ;; __@m2b Up $980,000__
- @m3 ![report] Net income ;; __@m3b* No gain or loss__
text @m4 The stock price that day? You __@m5=yellow* don't need it__.
```

The third kind of extra is the right to turn the bond itself [ti1] into stock. [v1] Say that each of Kodiak's bonds can become [v1b] 20 shares. That's worth something, too, so do you split the price again? [v2] Usually not. Most convertible bonds are [v2b] all debt, as GameStop's are. [v3] You can't sell the right by itself, just like the warrant [v3b] that can't come off. [wk] The work comes later, when the holders convert. There are two things to [ti4] work out. [d0] Say that Kodiak sold them at a discount, and $20,000 of it is left. So the bonds are on the books at [d1] $980,000. [d2] And a thousand bonds make 20,000 shares. At a par value of $1, that's [d3] $20,000. [cv] Now record [ti2] the conversion. [j1] Take off the bonds, [j2] and take off the discount. [j3] Common stock gets the par value, [j4] and additional paid-in capital gets the rest, $960,000. [mv] So what happened to the statements? [m1] Liabilities went [m1b] down by $980,000, [m2] and equity went [m2b] up by the same amount. [ti3] The debt just moved over. [m3] There's [m3b] no gain, and no loss. [m4] A question may tell you what the stock is selling for that day. When holders convert under the original terms, you [m5] don't need it.

## A better offer, to convert early (sweeten)

```screen
# Sometimes a company __@ti1 can't wait__
[left 40]
image extra-share 1:1 w=500
[right]
big @o1 An __@o1b* induced conversion__
list plain
- @o2 The bond promises __@o2b 20 shares__
- @o3 For a short time, Kodiak Corp. // offers __@o3b 25__
--- @bl
# The extra shares are __@ti2* an expense__
blocks 25 ;; 20 shares, as promised | 5 extra
- @old dark 20
- @new green 5
list
- (x@d3) @d1 __@d1+0.3 $55__, on the day of the offer
- (v@d3) @d2 __@d2+0.3 $60__, __@d3+0.4* on the day they accepted__
eq @e1 1,000 bonds × 5 shares × $60 | @e2 = ((@e2+0.5 $300,000))
--- @en
# Only __@ti3 the extra__ is expensed
journal The holders accept
- @i1 Dr Bonds payable | 1,000,000
- @i2 Dr __@i2+0.2* Induced conversion expense__ | 300,000
- @i3 Cr Discount on bonds payable | 20,000
- @i4 Cr __@i4+0.2 Common stock__ | 25,000
- @i5 Cr __@i5+0.2 Additional paid-in capital__ | 1,255,000
--- @cash
# The extra __@ti4 can be cash__
[left 38]
image offer 1:1 w=460
[right]
big @q1 __@q1b $50__ for each bond converted now
list plain
- @q2 800 of the 1,000 bonds convert
- @q3 The expense: 800 × $50 = __@q3b* $40,000__
- @q4 The offer has to give holders __@q4b* at least // what the bond promised__
--- @dk
# Dick's Sporting Goods __@ti5 gave holders extra__
logo dicks-sporting-goods
stack max=575 Its convertible notes: $575 million
- @k1 green 515.9 __@k1b $516 million__ ;; Exchanged early, in fiscal 2022
- @k2 gray 59.1 __@k2b $59 million__ ;; Left
text @k3 The extra: __@k3b* $23 million__, in interest expense
small Rounded, from Dick's Sporting Goods' Form 10-K for fiscal 2022
```

Sometimes a company [ti1] can't wait. It wants its holders to convert now, so it makes them a better offer for a short time. [o1] That's called [o1b] an induced conversion. [o2] Kodiak's bonds promise [o2b] 20 shares each. [o3] It offers [o3b] 25. [bl] [old] The first 20 work just as before. [new] But the other five were never promised, so what they're worth is [ti2] an expense. At what price? [d1] The stock was at $55 when Kodiak made the offer, [d2] and at $60 when the holders accepted. [d3] Use the day they accept. [e1] So a thousand bonds, times five extra shares, times $60, [e2] is $300,000. [en] In the entry, [i1] the bonds [i3] and the discount come off, as before. [i2] The $300,000 is an expense. [i4] Common stock gets $25,000, for 25,000 shares, [i5] and additional paid-in capital gets the rest. [ti3] Only the extra goes through income, not all 25 shares. [cash] And the extra [ti4] can be cash. [q1] Say that Kodiak pays [q1b] $50 for each bond that converts now, [q2] and holders convert 800 of them. [q3] That's [q3b] $40,000 of expense. [q4] There's one condition. The offer has to give holders [q4b] at least what the bond promised. If it doesn't, it's accounted for as an extinguishment. [dk] Dick's Sporting Goods [ti5] gave its holders extra to do this early. [k1] In fiscal 2022, they gave up [k1b] $516 million of its convertible notes, [k2] and only [k2b] $59 million was left. [k3] The extra was worth [k3b] $23 million, and it went in interest expense.

## The whole thing on one screen (recap)

```screen
# What came with the bond?
recap
- @r1 :calendar-days: Accrued interest | __@r1b* A payable__: it goes back to the buyers
- @r2 :scissors: Detachable warrants | __@r2b* Split the price__ by fair value
- @r3 :lock: Nondetachable warrants | __@r3b* All debt__
- @r4 :repeat: Conversion | At the amount on the books, __@r4b* no gain or loss__
- @r5 :plus: Induced conversion | __@r5b* Expense the extra__, on the day they accept
```

Here's the whole thing. [r1] Interest that built up before the sale [r1b] is a payable, because it goes back to the buyers. [r2] With detachable warrants, [r2b] split the price by fair value. [r3] If they can't come off, it's [r3b] all debt. [r4] When a bond converts, move it to equity at the amount on the books, with [r4b] no gain or loss. [r5] And if the company offered something extra, [r5b] the extra is an expense, measured on the day they accept.

## Where to go next (outro)

[links] So when a check doesn't match the price of the bonds, ask what else came with them. [next] In the next video, the debt is already on the books, and the borrower and the lender change the deal. [date] Grab a pencil.
