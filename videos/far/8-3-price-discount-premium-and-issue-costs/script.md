---
number: 8.3
title: Bonds 1: price, discount, // premium, and issue costs
subtitle: Why a bond sells for more or less than its face
bear: coins
question: MCQ-FAR-01219
---

## $461,391 for $500,000 (hook)

```screen
# Why would these bonds sell for less?
[left 48]
doc Bonds ;; Grizzly Inc.
- @face Face value | $500,000
- @coup Stated interest rate | 8%
- @when Interest paid | Twice a year
- @due Due | In five years
[right]
table | Per $500,000
- @print Printed on the bonds | $500,000
- @paid Paid by investors | $461,391
big @q Where did // $38,609 go?
```

Grizzly Inc. needs money, so it sells bonds. [face] They promise to pay back $500,000, [due] in five years, [coup] with interest at 8%, [when] paid twice a year. [print] So you'd expect investors to pay $500,000 for them. [paid] They pay $461,391. [q] Nobody made a mistake, and nobody got a favor. So where did the other $38,609 go? [title] In this video, you'll learn what sets the price of a bond, how to work it out, and what the costs of selling it do to the books.

## Two promises (promise)

```screen
# A bond makes two promises
timeline 0..10 pad=80 w=300
- @coups 1 ^ $20,000
- @coups+0.15 2
- @coups+0.3 3
- @coups+0.45 4
- @coups+0.6 5
- @coups+0.75 6
- @coups+0.9 7
- @coups+1.05 8
- @coups+1.2 9
- @last 10 ^ $20,000 ;; + $500,000
- 0 Issued
- 10 Maturity
list plain
- @p1 **Interest**, called coupons ;; $500,000 × 8% ÷ 2 = $20,000 each half-year
- @p2 **The face value**, once, at maturity ;; $500,000
--- @kinds
# Bonds come in several kinds
table tight Kind | What makes it different
- @k1 Debenture | Unsecured
- @k2 Secured | Backed by collateral
- @k3 Convertible | The holder can trade it for common stock
- @k4 Callable | The issuer can pay it off early
- @k5 Zero-coupon | Pays no interest along the way
```

A bond is a loan that's cut into pieces, usually $1,000 each, so that many investors can lend at once. And it makes two promises. [coups] The first is interest, which is called a coupon. [p1] $500,000, times 8%, for half a year, is $20,000, every six months. [last] The second is the face value. [p2] $500,000, once, at the end. Both promises are fixed on the day the bonds are printed. Whatever happens in the market after that, Grizzly pays the same cash. [kinds] Bonds come in different kinds, and you should know the names. [k1] A debenture has nothing behind it but the company's word. [k2] A secured bond has collateral. [k3] A convertible bond can turn into stock. [k4] A callable bond can be paid off early. [k5] And a zero-coupon bond makes only one promise: the face value, at the end.

## The seesaw (seesaw)

```screen
# The market rate moves the price
svg h=520
<g data-at="par" data-fx="fade">
<path d="M250 308L204 386H296Z" fill="var(--quiet)" />
<g transform="translate(250 300) rotate(0)"><rect x="-200" y="-102" width="120" height="96" rx="8" fill="var(--track)" /><rect x="80" y="-102" width="120" height="96" rx="8" fill="var(--tint)" /><path d="M-200 0H200" stroke="var(--text)" stroke-width="10" stroke-linecap="round" /></g>
<text x="110" y="259" text-anchor="middle" font-weight="500">8%</text>
<text class="ax" x="110" y="172" text-anchor="middle">Coupon</text>
<text x="390" y="259" text-anchor="middle" font-weight="500">8%</text>
<text class="ax" x="390" y="172" text-anchor="middle">Market</text>
</g>
<g data-at="par2"><text x="250" y="450" text-anchor="middle" font-weight="500" style="font-size:1.2em">Par</text><text x="250" y="506" text-anchor="middle">Price = face</text></g>
<g data-at="disc" data-fx="fade">
<path d="M840 308L794 386H886Z" fill="var(--quiet)" />
<g transform="translate(840 300) rotate(11)"><rect x="-195" y="-94" width="110" height="88" rx="8" fill="var(--track)" /><rect x="68" y="-122" width="145" height="116" rx="8" fill="var(--tint)" /><path d="M-200 0H200" stroke="var(--text)" stroke-width="10" stroke-linecap="round" /></g>
<text x="712" y="237" text-anchor="middle" font-weight="500">8%</text>
<text class="ax" x="721" y="155" text-anchor="middle">Coupon</text>
<text x="990" y="277" text-anchor="middle" font-weight="500">10%</text>
<text class="ax" x="1001" y="181" text-anchor="middle">Market</text>
</g>
<g data-at="disc2"><text x="840" y="450" text-anchor="middle" font-weight="500" style="font-size:1.2em">Discount</text><text x="840" y="506" text-anchor="middle">Price below face</text></g>
<g data-at="prem" data-fx="fade">
<path d="M1430 308L1384 386H1476Z" fill="var(--quiet)" />
<g transform="translate(1430 300) rotate(-11)"><rect x="-205" y="-110" width="130" height="104" rx="8" fill="var(--track)" /><rect x="92" y="-82" width="95" height="76" rx="8" fill="var(--tint)" /><path d="M-200 0H200" stroke="var(--text)" stroke-width="10" stroke-linecap="round" /></g>
<text x="1282" y="283" text-anchor="middle" font-weight="500">8%</text>
<text class="ax" x="1272" y="193" text-anchor="middle">Coupon</text>
<text x="1559" y="243" text-anchor="middle" font-weight="500">6%</text>
<text class="ax" x="1552" y="167" text-anchor="middle">Market</text>
</g>
<g data-at="prem2"><text x="1430" y="450" text-anchor="middle" font-weight="500" style="font-size:1.2em">Premium</text><text x="1430" y="506" text-anchor="middle">Price above face</text></g>
```

If the cash can't change, then the price has to. Think of a seesaw. On one side is the coupon rate, which is what the bond pays. On the other is the market rate, which is what investors can get on similar bonds. [par] If they're the same, the seesaw is level. [par2] Investors pay face value, and that's called par. [disc] Now say that the market wants 10%, like it did for Grizzly. Who would lend at 8% when they could get 10%? [disc2] Nobody, at full price. So the price has to come down until investors earn their 10%. That's a discount. [prem] And if the market only pays 6%, everybody wants an 8% bond. They'll pay extra to get it, [prem2] and the bonds sell at a premium. So when the market rate goes up, the price goes down.

## Work out the price (price)

```screen
# The price is two present values
table 5% a period, 10 periods | Factor | Worth today
- @f1 $500,000 face, once | @f1f 0.613913 | @f1n $306,956.50
- @f2 $20,000 coupons, ten times | @f2f 7.721735 | @f2n 154,434.70
- (total) @tot Price | | $461,391.20
list
- @t1 The **coupon rate** gives you the payments
- @t2 The **market rate** discounts them
```

How far down? The price is the present value of both promises, at the market rate. Interest comes twice a year, so 10% becomes 5% a period, for ten periods. [f1] The face value comes once, at the end, [f1f] so use the present value of $1. [f1n] It's worth about $307,000 today. [f2] The coupons are ten equal payments, [f2f] so use the ordinary annuity factor. [f2n] That's about $154,000. [tot] Add them up, and the price is $461,391. Now watch how the two rates split the work. [t1] The coupon rate tells you how big the payments are. [t2] The market rate discounts them. If you discount at the coupon rate, you'll always get face value. So if the two rates differ, and your price comes out at face, you used the wrong one.

## Onto the books (books)

```screen
# The bonds go on at face value
journal Grizzly issues its bonds
- @a1 Dr Cash | 461,391
- @a2 Dr Discount on bonds payable | 38,609
- @a3 Cr Bonds payable | 500,000
--- @b0
# The same bonds, at two market rates
table On day one | Market rate 10% | Market rate 6%
- @b1 Bonds payable | $500,000 | $500,000
- @b2 Discount | (38,609) |
- @b3 Premium | | 42,651
- (total) @b4 Carrying value | $461,391 | @b5 $542,651
--- @cv
# Either way, it ends at face value
chart h=600 x=0..10 y=440..560:20 $ xt="0 Issued, 10 Maturity" right=60
- @top line dark 0,542.7 1,538.9 2,535.1 3,531.2 4,527.1 5,522.9 6,518.6 7,514.1 8,509.6 9,504.9 10,500 at=1.2,549 ;; Premium
- @bot line green 0,461.4 1,464.5 2,467.7 3,471.1 4,474.6 5,478.4 6,482.3 7,486.4 8,490.7 9,495.2 10,500 at=1.2,452 ;; Discount
small @cv Carrying value, in thousands of dollars
```

Here's how that looks on the books. [a1] Debit cash for what Grizzly received. [a3] Credit bonds payable for the face value, always the face value. [a2] And the difference goes to a discount, which is subtracted from the bonds. [b0] So on the balance sheet, [b1] take the $500,000, [b2] subtract the discount, [b4] and you get $461,391. That's called the carrying value. If the market rate had been 6% instead, [b5] investors would've paid $542,651. [b3] Bonds payable would still be $500,000, but the extra would be a premium, and a premium is added. [cv] From there, the carrying value moves a little every period. [bot] A discount shrinks, so the carrying value climbs. [top] A premium shrinks, too, so the carrying value falls. Either way, it reaches the face value on the day the bonds are due, because that's what Grizzly has to pay. The next video shows you how it gets there.

## The costs of selling bonds (costs)

```screen
# Issue costs come off the debt
[left 62]
table On the balance sheet | Day one
- @s1 Bonds payable | $500,000
- @s2 Less: Unamortized discount | (38,609)
- @s3 Less: Debt issue costs | (12,000)
- (double) @s4 Net carrying amount | $449,391
[right]
list plain
- (x@n1) @n1 An asset
- (x@n2) @n2 An expense today
- (v@n3) @n3 Less debt
--- @more
# Less cash now, more interest later
table Grizzly's bonds | Without the costs | With them
- @m1 Cash that Grizzly keeps | $461,391 | $449,391
- @m2 Cash that it pays back | $700,000 | $700,000
- @m3 Effective rate for each period | 5% | About 5.33%
- @m4 Interest for the first period | $23,070 | About $23,960
```

One more number. Selling bonds isn't free. There are lawyers, accountants, and underwriters to pay. Say that they cost Grizzly $12,000. Where does that go? [n1] It isn't an asset. [n2] It isn't an expense today, either. [n3] It comes off the debt, just like the discount. [s1] So start with the face, $500,000. [s2] Take off the discount. [s3] Take off the issue costs. [s4] And the bonds go on the balance sheet at $449,391. That makes sense if you think about it. After those fees, that's all the cash that Grizzly really got. [more] Now look at what that does to the interest. [m1] Grizzly keeps less, [m2] but it still pays back the same $700,000: ten coupons, and the face. [m3] So the borrowing costs more. The effective rate goes from 5% a period to about 5.33%, [m4] and the interest expense goes up with it, starting with the first period. In other words, the issue costs become interest expense over the life of the bonds, the same way that the discount does.

## The whole thing on one screen (recap)

```screen
# The market rate decides
recap
- @r1 Coupon rate below the market | @r1b Discount
- @r2 Coupon rate above the market | @r2b Premium
- @r3 Price | @r3b Face + coupons, at present value
- @r4 Discounted at | @r4b The market rate, per period
- @r5 Issue costs | @r5b Subtracted from the debt
```

Here it is on one screen. [r1] If the bond pays less than the market, [r1b] it sells at a discount. [r2] If it pays more, [r2b] it sells at a premium. [r3] The price is [r3b] the present value of the face, plus the present value of the coupons, [r4] discounted at [r4b] the market rate for one period. [r5] And issue costs [r5b] come off the debt.

## Your turn (question)

Now you try one from the book. Grizzly Inc. issues some bonds at par, so there's no discount and no premium. But it does pay $25,000 in fees. You need two answers: where the fees go, and what they do to the rate. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# Off the debt, and up goes the rate
[left 50]
table fit On day one | Amount
- @a1 Bonds payable | $1,000,000
- @a2 Less: Issue costs | (25,000)
- (total) @a3 Carrying amount | $975,000
text @b1 Grizzly keeps **less** cash
text @b2 It pays back **the same**
text @b3 So its rate is **higher**
[right]
answers
- @ok As a deduction from the debt; increases...
- @x1 As a deduction from the debt; no effect... ;; Right place, wrong rate
- @x2 As a deferred asset... ;; Right rate, wrong place
- @x3 As an expense when paid... ;; Wrong on both
```

Start with where the fees go. [a1] The bonds are on the books at $1,000,000. [a2] Issue costs come off that, just like a discount, [a3] so the carrying amount is $975,000. Now the rate. [b1] After the fees, Grizzly keeps less cash. [b2] But it still pays the same interest, and the same $1,000,000 at the end. [b3] Paying the same for less money means a higher rate. [ok] So it's the first choice. Now the wrong ones. [x1] The second choice has the fees in the right place. But they turn into interest expense over the ten years, so the rate can't stay the same. [x2] The third has the rate right, but issue costs aren't an asset. [x3] And the last one is wrong twice. The fees aren't an expense when they're paid, and they do change the rate.

## Where to go next (outro)

That's the price of a bond. [links] The full chapter is free on cpabear.com, along with practice questions. [next] In the next video, we'll take this same Grizzly bond, and follow its interest expense one line at a time. [date] See you there.
