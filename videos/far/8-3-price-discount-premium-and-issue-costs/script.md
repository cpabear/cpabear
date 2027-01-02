---
number: 8.3
title: Bonds 1: price, discount, // premium, and issue costs
subtitle: Why a bond sells for more or less than its face
bear: coins
voice: Gillian
spoken: shine
links: Long-Term Liabilities and Bonds Payable: the chapter and practice questions
---

## What a bond is (hook)

```screen
# A bond is __@ti1 a loan, cut into equal pieces__
[left 52]
image many-lenders 4:3 w=660
[right]
list plain
- @many __@many+0.3 Many investors__ lend at once
- @thou Often __@thou+0.3 $1,000__ a piece
- @prom The company promises // to __@prom+0.5 pay it back__
--- @ap
# In 2013, Apple __@ap2 borrowed for 30 years__
logo apple
[left 38]
image bond 1:1 w=480
[right]
table Apple's bonds due in 2043 |
- @face Their __@fcv* face value__ | ((@face2 $3.00 billion))
- @paid Paid by the buyers | ((@paid2 $2.98 billion))
text @whyq Why sell a bond __@whyq2=yellow for less__?
small From Apple's prospectus supplement, April 2013
--- @why
# The price is __@why2* not always the face value__
buckets h=200
- @lo ![sale-coat] __@lo3 A discount__
  - @lo Buyers pay __@lo2 less__ than the face
- @hi ![auction] __@hi3 A premium__
  - @hi Buyers pay __@hi2 more__ than the face
```

A bond is [ti1] a loan that's cut into equal pieces, [many] so that many investors can lend to one company. [thou] A piece is typically $1,000, [prom] and the company promises to pay it back on a set date. [ap] In April 2013, Apple sold some bonds, and [ap2] borrowed for 30 years. [face] The amount printed on a bond is called [fcv] its face value. Here it was [face2] $3 billion, and that's what Apple will pay back in 2043. [paid] But the buyers paid [paid2] $2.98 billion. [whyq] Why would anybody sell a bond [whyq2] for less than the amount that's printed on it? [why] That's this whole topic. The price is [why2] not always the face value. [lo] When buyers pay [lo2] less than the face value, that's called [lo3] a discount. [hi] When they pay [hi2] more, it's called [hi3] a premium. [title] In this video, we'll look at [promises] what a bond promises, [kinds] the kinds of bonds, and [seesaw] why the price moves. Then we'll [price] work out a price, put a discount [books] on the books, and turn it around [premium] into a premium. And we'll see what happens [later] when rates change later, and where [costs] the cost of selling bonds goes.

## Two promises in every bond (promises)

```screen
# __@ti1 Grizzly Inc.__ sells camping gear
[left 38]
image gear-shop 1:1 w=500
[right]
big It wants to __@new open new stores__
list plain
- @b5 It sells bonds: __@b52 $500,000__
- @y5 Due in __@y52 five years__
- @r8 Interest at __@r82 8%__, paid twice a year
- @sr The __@sr2* stated rate__, or __@sr3* coupon rate__
--- @cash
# The cash is __@fix* the same, whatever the market does__
timeline 0..10 pad=80 w=300
- @cps 1 ^ $20,000
- @cps+0.15 2
- @cps+0.3 3
- @cps+0.45 4
- @cps+0.6 5
- @cps+0.75 6
- @cps+0.9 7
- @cps+1.05 8
- @cps+1.2 9
- @last 10 ^ $20,000 ;; + $500,000
- 0 Issued
- 10 Maturity
list plain
- @p1 __@p1b Coupons__: $500,000 × 8% × 6/12 = __@p1c $20,000__
- @p2 __@p2b Face value__: $500,000, once, __@p2c at maturity__
```

Let's use one company for all of it. [ti1] Grizzly Inc. sells camping gear, and it wants to [new] open new stores. [b5] So it sells [b52] $500,000 of bonds, [y5] due in [y52] five years. [r8] They pay [r82] 8% interest, twice a year. [sr] That 8% has two names: [sr2] the stated rate, or [sr3] the coupon rate. [cash] So a bond makes two promises. [cps] The first is the interest. [p1] Those payments are called [p1b] coupons. Take 8% of $500,000, for half a year, and each one is [p1c] $20,000. [last] [p2] The second is [p2b] the face value, $500,000, paid once, [p2c] at maturity. Both are written on the bond. So the cash that Grizzly pays is [fix] the same, whatever the market does.

## Six kinds of bonds (kinds)

```screen
# What stands __@ti1* behind the bond__?
buckets h=200
- @k1 ![handshake] __@k1+0.2 A debenture__
  - @k1b Only the company's __@k1c credit__
- @k2 ![factory] __@k2+0.2 A secured bond__
  - @k2b __@k2c Collateral__, such as a factory
--- @more
# How else can __@ti2 a bond be different__?
cards h=230
- @k3 ![shares] __@k3+0.2 Convertible__ ;; Can be turned // into common stock
- @k4 ![phonecall] __@k4+0.2 Callable__ ;; The company can // pay it off early
- @k5 ![envelope] __@k5+0.2 Zero-coupon__ ;; Pays only // at the end
text @deep A zero-coupon bond sells at __@deep2* a deep discount__
--- @ser
# Does it come due __@ser2 all at once__?
stack @term max=400000 __@term2* A term bond__: all on one date
- @term+0.3 gray 400000 $400,000 ;; Year 4
stack @sb max=400000 __@sb2* A serial bond__: a part at a time
- @sb+0.3 green 100000 $100,000 ;; Year 1
- @sb+0.6 green 100000 $100,000 ;; Year 2
- @sb+0.9 green 100000 $100,000 ;; Year 3
- @sb+1.2 green 100000 $100,000 ;; Year 4
text @spr Price __@spr2 each part alone__, then add them up
```

Bonds come in several kinds, and you need to know the names. The first two are about what stands [ti1] behind the bond. [k1] A debenture is unsecured. [k1b] There's nothing behind it but the company's [k1c] credit. [k2] A secured bond [k2b] has [k2c] collateral, such as a factory. [more] Three more can be [ti2] different in other ways. [k3] A convertible bond can be turned into common stock. [k4] A callable bond is one that the company can call back, and pay off early, at a set price. [k5] And a zero-coupon bond pays no interest along the way. It pays its face value at the end, [deep] so it sells at [deep2] a deep discount. [ser] The last kind doesn't come due [ser2] all at once. [term] With a normal bond, called [term2] a term bond, the whole face value is due on one date. [sb] With [sb2] a serial bond, a part of it is due on each of several dates. [spr] To price one, find the present value of [spr2] each part alone, with its own interest, and add them up.

## Why the price moves (seesaw)

```screen
# Who takes 8% __@ti1 when others pay 10%__?
[left 38]
image pick-a-bond 1:1 w=500
[right]
list plain
- @old Grizzly Inc.'s bond pays __@old2 8%__
- @new Bonds like it pay __@new2 10%__
- @sm Its payments cannot change, // so __@sm2* the price has to__
--- @see
# The market rate __@mv* moves the price__
svg h=500
<g data-at="par" data-fx="fade">
<path d="M230 304L188 372H272Z" fill="var(--quiet)" />
<rect x="50" y="215" width="100" height="80" rx="8" fill="var(--track)" /><rect x="310" y="215" width="100" height="80" rx="8" fill="var(--tint)" /><path d="M40 300H420" stroke="var(--text)" stroke-width="10" stroke-linecap="round" />
<text class="ax" x="100" y="152" text-anchor="middle">Coupon</text><text x="100" y="196" text-anchor="middle">8%</text>
<text class="ax" x="360" y="152" text-anchor="middle">Market</text><text x="360" y="196" text-anchor="middle">8%</text>
</g>
<g data-at="par2"><text x="230" y="434" text-anchor="middle" font-weight="500" hl="par2">Par</text><text x="230" y="488" text-anchor="middle">Price = face</text></g>
<g data-at="disc" data-fx="fade">
<path d="M780 304L738 372H822Z" fill="var(--quiet)" />
<g transform="translate(780 300) rotate(9)"><rect x="-180" y="-85" width="100" height="80" rx="8" fill="var(--track)" /><rect x="80" y="-107" width="100" height="102" rx="8" fill="var(--tint)" /><path d="M-190 0H190" stroke="var(--text)" stroke-width="10" stroke-linecap="round" /></g>
<text class="ax" x="664" y="134" text-anchor="middle">Coupon</text><text x="664" y="178" text-anchor="middle">8%</text>
<text class="ax" x="924" y="152" text-anchor="middle">Market</text><text x="924" y="196" text-anchor="middle" hl="m10">10%</text>
</g>
<g data-at="disc2"><text x="780" y="434" text-anchor="middle" font-weight="500" hl="disc2">Discount</text><text x="780" y="488" text-anchor="middle">Price below face</text></g>
<g data-at="prem" data-fx="fade">
<path d="M1330 304L1288 372H1372Z" fill="var(--quiet)" />
<g transform="translate(1330 300) rotate(-9)"><rect x="-180" y="-85" width="100" height="80" rx="8" fill="var(--track)" /><rect x="80" y="-65" width="100" height="60" rx="8" fill="var(--tint)" /><path d="M-190 0H190" stroke="var(--text)" stroke-width="10" stroke-linecap="round" /></g>
<text class="ax" x="1189" y="174" text-anchor="middle">Coupon</text><text x="1189" y="218" text-anchor="middle">8%</text>
<text class="ax" x="1450" y="152" text-anchor="middle">Market</text><text x="1450" y="196" text-anchor="middle" hl="m6">6%</text>
</g>
<g data-at="prem2"><text x="1330" y="434" text-anchor="middle" font-weight="500" hl="prem2">Premium</text><text x="1330" y="488" text-anchor="middle">Price above face</text></g>
```

So why would the price change? [old] Grizzly's bond pays [old2] 8%. [new] Say that investors can get [new2] 10% on bonds with the same risk. That's the market rate. Who takes 8% [ti1] when others pay 10%? Nobody, at full price. [sm] Grizzly's payments can't change, so [sm2] the price has to. [see] Think of a seesaw. On one side is the coupon rate, and on the other is the market rate. [par] If both are 8%, it's level. Investors pay the face value, and that's called [par2] par. [disc] If the market rate is [m10] 10%, that side is heavier. The price comes down until buyers really earn 10%, and that's [disc2] a discount. [prem] If the market rate is only [m6] 6%, everybody wants a bond that pays 8%. They pay more to get it, and that's [prem2] a premium. So when the market rate goes up, [mv] the price goes down, and the other way around.

## Work out the price (price)

```screen
# Interest comes twice a year, so __@half* count in half-years__
[left 36]
image calendar 1:1 w=440
[right]
table | A year | A half-year
- @h1 __@h1+0.2 Market rate__ | 10% | ((@h1n 5%))
- @h2 __@h2+0.2 Interest__ | $40,000 | ((@h2n $20,000))
- @h3 __@h3+0.2 Periods__ | 5 | ((@h3n 10))
--- @pv
# The price: __@ti1* both promises, at present value__
table 5% a period, for ten periods | Factor | Worth today
- @f1 __@f1+0.2 $500,000__, once | @f1f 0.613913 | @f1f ((@f1n $306,957))
- @f2 __@f2+0.2 $20,000__, ten times | @f2f 7.721735 | @f2f ((@f2n 154,435))
- @tot (double) __@tot+0.2=arrow The price__ | | ((@totn $461,391))
small @f1 Rounded: before rounding, the two parts add up to $461,391.33
--- @job
# Each rate has __@job2* its own job__
buckets h=190
- @j1 ![contract] __@j1+0.2 The coupon rate__, 8%
  - @j1b Gives you __@j1c the payments__
- @j2 ![bank] __@j2+0.2 The market rate__, 10%
  - @j2b __@j2c Discounts__ them
--- @mis
# Two wrong prices that __@ti2=yellow look right__
table What went wrong | Price
- @w1 Discounted __@w1+0.2=yellow at the coupon rate__ | ((@w1n $500,000))
- @w2 Used __@w2+0.2=yellow yearly__ factors and payments | ((@w2n $462,092))
- @w3 (total) __@w3+0.2=arrow The right price__ | $461,391
--- @zero
# With no coupons, __@zero2* only one part is left__
stack max=500000 If Grizzly Inc.'s bonds paid no interest
- @z1 green 306957 __@z1n $306,957__ ;; The price
- @z2 (hatch) 193043 __@z2n $193,043__ ;; A deep discount
```

Let's work out Grizzly's price, when the market rate is 10%. Interest is paid twice a year, so [half] count in half-years. [h1] 10% becomes [h1n] 5%. [h2] The interest is [h2n] $20,000 each time. [h3] And five years becomes [h3n] ten periods. [pv] Now, the price is [ti1] the present value of both promises. [f1] The face value is one amount, [f1f] so use the present value of $1. That's [f1n] $306,957. [f2] The coupons are an annuity, [f2f] so use the annuity factor, [f2n] and that's $154,435. [tot] Together, the price is [totn] $461,391. [job] Notice that each rate has [job2] its own job. [j1] The coupon rate [j1b] gives you [j1c] the payments. [j2] The market rate [j2b] [j2c] discounts them. [mis] Two mistakes give prices that [ti2] look right. [w1] If you discount at the coupon rate, you always get [w1n] the face value. [w2] And if you use yearly factors and yearly payments, you get [w2n] $462,092. [w3] That's close, but it's wrong, because these bonds pay twice a year. [zero] And what if they paid no coupons at all? Then [zero2] only the face value is left, [z1] and they'd sell for [z1n] $306,957. [z2] That's [z2n] a deep discount.

## A discount on the books (books)

```screen
# The bonds go in __@ti1* at face value__
journal Grizzly Inc. sells its bonds
- @a1 Dr __@a1+0.3 Cash__ | 461,391
- @a2 Dr __@a2+0.3 Discount on bonds payable__ | 38,609
- @a3 Cr __@a3+0.3 Bonds payable__ | 500,000
--- @bs
# The balance sheet shows __@cv* the carrying value__
statement Grizzly Inc. ;; Balance sheet | Day one
- @b1 __@b1+0.2 Bonds payable__ | $500,000
- @b2 __@b2+0.2 Less unamortized discount__ | (38,609)
- @b3 (double) __@b3+0.2 Carrying value__ | $461,391
--- @loss
# The discount is __@loss2=yellow not a loss__
stack max=700000 What Grizzly Inc. pays in five years: __@o700 $700,000__
- @o1 gray 461391 __@o1n $461,391__ ;; What it borrowed
- @o2 green 238609 __@o2n $238,609__ ;; Interest
list plain
- @o3 The coupons: __@o3n $200,000__
- @o4 The discount: __@o4n $38,609__, and it is __@loss3* interest, too__
```

Here's how that goes on the books. [a1] Debit cash for what came in. [a3] Credit bonds payable for the full $500,000. Bonds always go in [ti1] at face value, because that's what the company has to pay back. [a2] The difference is a debit, to discount on bonds payable. [bs] That's a contra-liability, like the discount on a note. [b1] Start with the face value, [b2] subtract the discount, [b3] and you have [cv] the carrying value. [loss] Did Grizzly lose $38,609? [loss2] No. Over five years, it pays [o700] $700,000. [o1] It borrowed [o1n] $461,391 of that. [o2] The other [o2n] $238,609 is interest. [o3] The coupons are [o3n] $200,000 of it, [o4] and the discount is [o4n] the rest. So the discount is [loss3] interest, too. It'll become interest expense over the life of the bonds.

## Turn it around: a premium (premium)

```screen
# The same bonds, when __@ti1 the market rate is 6%__
journal Grizzly Inc. sells its bonds
- @a1 Dr __@a1+0.3 Cash__ | 542,651
- @a3 Cr __@a3+0.3 Bonds payable__ | 500,000
- @a2 Cr __@a2+0.3* Premium on bonds payable__ | 42,651
--- @cmp
# Subtract a discount, and __@ti2* add a premium__
table On day one | Market rate 10% | Market rate 6%
- @c1 __@c1+0.2 Bonds payable__ | $500,000 | $500,000
- @c2 __@c2+0.2 Discount__ | (38,609) |
- @c3 __@c3+0.2 Premium__ | | 42,651
- @c4 (double) __@c4+0.2=arrow Carrying value__ | $461,391 | $542,651
text @gain The premium is __@gain2=yellow not a gain__: it __@gain3* lowers the interest__
--- @quo
# A price is quoted as __@quo2* a percent of the face__
timeline 88..112 pad=120 w=300
- @q1 100 ^ 100 ;; __@q1b Par__
- @q2 92.3 ^ About 92.3 ;; __@q2b A discount__
- @q3 108.5 ^ About 108.5 ;; __@q3b A premium__
text @q4 "Sold at 102" means __@q4b 102% of the face value__
--- @cvb
# Both of them __@ti3* end at the face value__
chart h=560 x=0..10 y=440..560:20 $ xt="0 Issued, 10 Maturity" right=190
- @top line dark 0,542.7 1,538.9 2,535.1 3,531.2 4,527.1 5,522.9 6,518.6 7,514.1 8,509.6 9,504.9 10,500 at=2.4,552 ;; With a premium
- @bot line green 0,461.4 1,464.5 2,467.7 3,471.1 4,474.6 5,478.4 6,482.3 7,486.4 8,490.7 9,495.2 10,500 at=2.4,449 ;; With a discount
- @fin! ring 10,500
- @fin! note 8.75,520 ;; $500,000
- @bot! note 0.15,451 ;; $461,391
- @top! note 0.15,526 ;; $542,651
small @cvb Carrying value, in thousands of dollars
```

Now turn it around. Say that [ti1] the market rate is 6%. The same bonds sell for $542,651. [a1] Debit cash for that. [a3] Bonds payable is still $500,000. [a2] The extra goes to premium on bonds payable. [cmp] Put the two side by side. [c1] The face value is the same. [c2] A discount is subtracted, [c3] and [ti2] a premium is added. [c4] That gives you each carrying value. [gain] And the premium [gain2] isn't a gain. Investors paid it up front, because the coupons are higher than the market's. So a premium [gain3] lowers Grizzly's interest, over the life of the bonds. [quo] By the way, bond prices are quoted as [quo2] a percent of the face value. [q1] 100 is [q1b] par. [q2] Grizzly's bonds would sell at [q2b] about 92.3 with the discount, [q3] and at [q3b] about 108.5 with the premium. [q4] So if you read that bonds were sold at 102, that's [q4b] 102% of the face value. [cvb] Now look at what comes next. The carrying value moves a little every period. [bot] With a discount, it goes up from $461,391. [top] With a premium, it goes down from $542,651. [fin] And both [ti3] end at the face value, on the day that the bonds are due.

## When market rates change later (later)

```screen
# The market moves __@ti1 after the sale__
[left 38]
image price-moves 1:1 w=500
[right]
list plain
- @l1 The market rate goes up __@l1b to 12%__
- @l2 The bond's price __@l2b goes down__
- @l3 Grizzly Inc.'s books // __@l3b* keep using 10%__
- @l4 It owes __@l4b the same payments__
--- @ap
# Apple's debt, __@ti2 on the books and in the market__
logo apple
stack max=78 All of Apple's bonds, on its balance sheet
- @a1 gray 78 __@a1n $78 billion__ ;; Close to what it has to pay back
stack max=78 The fair value of the same bonds
- @a2 green 64 __@a2n $64 billion__ ;; In the notes to the statements
small September 26, 2026. Rounded, from Apple's Form 10-K for fiscal 2026
```

What if market rates change [ti1] after the bonds are sold? [l1] Say that they go up [l1b] to 12%. [l2] In the market, the price of Grizzly's bonds [l2b] goes down. [l3] But Grizzly's books [l3b] keep using 10%, the market rate on the day it sold them. [l4] After all, it still owes [l4b] the same payments. [ap] Look at Apple. It borrowed a lot when rates were very low, and then rates went up. [a1] In September 2026, all of its bonds were on its balance sheet at about [a1n] $78 billion. [a2] In the market, they were worth about [a2n] $64 billion. Both numbers are in its annual report: [ti2] one on the balance sheet, and one in the notes to the statements.

## What it costs to sell bonds (costs)

```screen
# Selling bonds __@ti1 is not free__
cards h=230
- @c1 ![lawyer] __@c1+0.2 Lawyers__
- @c2 ![preparer] __@c2+0.2 Accountants__
- @c3 ![banker] __@c3+0.2 Underwriters__ ;; They sell the bonds
text @tw Grizzly Inc. pays them __@tw2 $12,000__
--- @j0
# Issue costs __@ti2* come off the debt__
journal Grizzly Inc. pays the costs
- @e1 Dr __@e1+0.3 Debt issue costs__ | 12,000
- @e2 Cr __@e2+0.3 Cash__ | 12,000
list plain tight
- @n1 __@n1b=yellow Not__ an asset, and __@n2=yellow not__ an expense today
- @n3 __@n3b* A contra-liability__, like a discount
--- @bs
# Grizzly Inc. __@ti3 kept $449,391__, so that is the debt
statement Grizzly Inc. ;; Balance sheet | Day one
- @s1 __@s1+0.2 Bonds payable__ | $500,000
- @s2 __@s2+0.2 Less unamortized discount__ | (38,609)
- @s3 __@s3+0.2 Less debt issue costs__ | (12,000)
- @s4 (double) __@s4+0.2 Net carrying amount__ | ((@s4b $449,391))
--- @more
# So __@ti4* the borrowing costs more__
table Grizzly Inc.'s bonds | Without the costs | With them
- @m1 __@m1+0.2 Cash it keeps__ | $461,391 | $449,391
- @m2 __@m2+0.2 Cash it pays back__ | $700,000 | $700,000
- @m3 __@m3+0.2 Rate for each period__ | 5% | ((@m3n About 5.332%))
- @m4 __@m4+0.2 First period's interest__ | $23,070 | ((@m4n $23,962))
text @life Over the life of the bonds, the $12,000 __@life2* becomes interest expense__, too
--- @loc
# One exception: __@loc1 a line of credit__
[left 38]
image safe 1:1 w=470
[right]
big @lc1 The right to borrow later, __@lc2 for a fee__
list plain
- @lc3 Nothing borrowed yet, so there is // __@lc4 no debt to subtract it from__
- @lc5 The fee can be __@lc6* an asset__
- @lc7 It is spread __@lc8 evenly__ over the term
--- @ap
# Apple's 2043 bonds had __@ti5 both__
logo apple
table When it sold them |
- @p1 __@p1+0.2 Face value__ | $3,000.0 million
- @p2 __@p2+0.2 Discount__ | (17.5 million)
- @p3 __@p3+0.2 The banks' fee__ | (21.0 million)
- @p4 (double) __@p4+0.2=arrow Cash to Apple__ | ((@p4n $2,961.5 million))
small Rounded, from Apple's prospectus supplement, April 30, 2013. The fee is called an "underwriting discount" there.
```

[ti1] Selling bonds isn't free, either. There are [c1] lawyers, [c2] accountants, and [c3] underwriters to pay. [tw] Say that it costs Grizzly [tw2] $12,000. Where does that go? [j0] [n1] You might think it's an asset, or an expense. It's [n1b] not an asset, and it's [n2] not an expense today. [e1] Debit debt issue costs, [e2] and credit cash. [n3] It's [n3b] a contra-liability, so [ti2] it comes off the debt, the way a discount does. [bs] Start with [s1] the face value. [s2] Subtract the discount, [s3] and the issue costs. [s4] The net carrying amount is [s4b] $449,391. And that's all the cash that Grizzly [ti3] got to keep. [more] What does that do to the interest? [m1] Grizzly keeps less, [m2] but it still pays back the same $700,000. [ti4] So the borrowing costs more. [m3] The effective rate goes from 5% a period to [m3n] about 5.332%, [m4] and the first period's interest goes up to [m4n] $23,962. [life] So over the life of the bonds, the $12,000 [life2] becomes interest expense, too. [loc] There's one exception, [loc1] a line of credit. [lc1] A company pays a bank for the right to borrow later, and the bank charges [lc2] a fee. [lc3] Nothing has been borrowed yet, so there may be [lc4] no debt to subtract that fee from. [lc5] So the company can show it as [lc6] an asset, [lc7] and spread it [lc8] evenly over the term of the line. [ap] Now go back to Apple, because its bond had [ti5] both. [p1] The face value was $3 billion. [p2] The discount was $17.5 million, [p3] and the banks' fee was $21 million. [p4] So Apple got [p4n] about $2.96 billion.

## The whole thing on one screen (recap)

```screen
# __@ti1 The market rate__ decides the price
recap
- @r1 :trending-down: Coupon below the market | @r1b __@z1* A discount__
- @r2 :trending-up: Coupon above the market | @r2b __@z2* A premium__
- @r3 :calculator: The price | @r3b __@z3* Face and coupons__, at present value
- @r4 :book-open: On the books | @r4b __@z4* Face value__, less a discount or plus a premium
- @r5 :flag: At maturity | @r5b Always __@z5* the face value__
- @r6 :receipt: Issue costs | @r6b __@z6* Subtracted__ from the debt
```

Here it is on one screen, and [ti1] the market rate decides the price. [r1] If the coupon rate is below it, [r1b] the bond sells at [z1] a discount. [r2] If it's above, [r2b] at [z2] a premium. [r3] The price is [r3b] the present value of [z3] the face and the coupons. [r4] On the books, [r4b] start with [z4] the face value, subtract a discount, and add a premium. [r5] By maturity, [r5b] you're always back at [z5] the face value. [r6] And issue costs [r6b] are [z6] subtracted from the debt.

## Where to go next (outro)

[links] So the next time you hear that rates went up, you'll know what happened to the price of bonds. [next] In the next video, we'll follow these same bonds for five years, and see how each payment of $20,000 becomes a larger interest expense. [date] Bring a calculator.
