---
number: 8.8
title: Installment notes, // and retiring part of a bond issue
subtitle: Equal payments, and a gain or loss between interest dates
bear: rocket
voice: Brendon
spoken: shine
links: Long-Term Liabilities and Bonds Payable: the chapter, practice questions, and simulations
---

## Two ways to pay debt back in pieces (hook)

```screen
# A company can pay its debt back __@h0 in pieces__
cards h=270
- @h1 ![truck-loan] __@h1+0.2 An installment note__ ;; The same payment, // __@h1b every year__
- @h2 ![buy-back] __@h2+0.2 Part of a bond issue__ ;; It buys __@h2b some of its bonds__ // back early
--- @fo
# In 2021, Ford __@f0 bought its own bonds back__
logo ford
stack max=9300 What it owed on them
- @f1 gray 7600 __@f1b $7.6 billion__
stack max=9300 What it paid
- @f2 dark 9300 __@f2b $9.3 billion__
small From Ford's Form 10-K for 2021. The price includes costs and unpaid interest.
--- @wy
# Why did Ford pay __@wy0 that much__?
logo ford
[left 38]
image money-back 1:1 w=480
[right]
big @f4 Most of those bonds cost it // __@f4b 8.5% a year__, or more
list plain
- @f5 Now that interest __@f5b stops__
- @f3 But it recorded a loss // of __@f3b=yellow* $1.7 billion__
small Ford's Form 10-K for 2021, Form 8-K of November 2021
```

Some debt is paid back all at once, at the end. But a company can also pay it back [h0] in pieces. [h1] It can sign an installment note, and make the same payment [h1b] every year. [h2] Or it can go to the people who hold its bonds, and buy [h2b] some of them back early. [fo] Ford did that in 2021. [f0] It bought back a lot of its own bonds. [f1] It owed [f1b] $7.6 billion on them. [f2] And it paid [f2b] $9.3 billion, with some costs and unpaid interest in there. [wy] Why pay [wy0] that much? [f4] Most of those bonds cost it [f4b] 8.5% a year, or more. [f5] Once the bonds are gone, that interest [f5b] stops. [f3] But on its books, Ford had a loss of [f3b] $1.7 billion. [title] In this video, one company does both. First, we'll [install] split each payment on its truck loan, and see [classify] how much is due within a year. Then it buys back part of its bonds. We'll bring [update] the books up to date, find [retire] the loss, and see [keep] what's left.

## Every payment does two jobs (install)

```screen
# Grizzly Logistics Inc. __@t0 buys new trucks__
[left 38]
image three-trucks 1:1 w=480
[right]
table The truck loan |
- @t1 Borrowed on January 1, Year 1 | ((@t1b=black $232,050))
- @t2 Interest rate | __@t2b 10%__
- @t3 Payments, each December 31 | __@t3b Four__
- @t4 Each payment | ((@t4b=black $73,205))
--- @pv
# Where does __@a0 $73,205__ come from?
eq @a1 $232,050 | @a2 ÷ 3.169865 | @a3 = ((@a3+0.3 $73,205))
list plain
- @a4 3.169865 is what __@a4b $1 a year for four years__ // is worth today, at 10%
- @a5 So four payments are worth // __@a5b* just what it borrowed__
--- @y1
# In each payment, __@b0 interest comes first__
eq @b1 $232,050 | @b2 × 10% | @b3 = ((@b3+0.3 $23,205)) __@b3b interest__
eq @b4 $73,205 | @b5 - $23,205 | @b6 = ((@b6+0.3 $50,000)) __@b6b off the loan__
text @b7 Now it owes $232,050 - $50,000 = __@b7b* $182,050__
--- @je
# So one payment has __@j0 two debits__
journal December 31, Year 1
- @j1 Dr __@j1+0.2 Interest expense__ | 23,205
- @j2 Dr __@j2+0.2 Notes payable__ | 50,000
- @j3 Cr __@j3+0.2 Cash__ | 73,205
--- @y2
# Next year, it owes less, so __@d0 interest is smaller__
stack max=73205 The payment in Year 1, when it owed $232,050
- @d1 green 23205 $23,205 ;; Interest
- @d1+0.4 gray 50000 $50,000 ;; Off the loan
stack max=73205 The payment in Year 2, when it owed $182,050
- @d2 green 18205 __@d2b $18,205__ ;; Interest
- @d3 gray 55000 __@d3b $55,000__ ;; Off the loan
--- @all
# In four years, __@e0 the loan is gone__
table Year | Payment | Interest at 10% | Off the loan | Still owed
- @e1 1 | $73,205 | $23,205 | $50,000 | $182,050
- @e2 2 | 73,205 | 18,205 | 55,000 | 127,050
- @e3 3 | 73,205 | 12,705 | 60,500 | 66,550
- @e4 4 | 73,205 | 6,655 | 66,550 | __@e4b* 0__
- (total) @e5 Total | $292,820 | ((@e5b $60,770)) | $232,050 |
```

Grizzly Logistics delivers packages, and [t0] it needs new trucks. [t1] On January 1, it borrows [t1b] $232,050, [t2] at [t2b] 10%. [t3] It'll pay that back in [t3b] four payments, one every December 31. [t4] And each one is the same, [t4b] $73,205. That's what makes it an installment note. [pv] Where does [a0] that number come from? [a1] You take the loan, [a2] and divide by 3.169865. [a4] That's what [a4b] a dollar a year, for four years, is worth today at 10%. [a3] It gives you $73,205. [a5] So today, the four payments are worth [a5b] just what Grizzly borrowed. [y1] Now, every payment does two jobs, [b0] and interest always comes first. [b1] In Year 1, Grizzly owed $232,050 all year. [b2] At 10%, [b3] that's $23,205 [b3b] of interest. [b4] Take that [b5] out of the payment, [b6] and $50,000 is left [b6b] to pay off the loan. The word for that part is principal. [b7] So now it owes [b7b] $182,050. [je] The entry has [j0] two debits. [j1] One is interest expense. [j2] The other is $50,000 off the note. [j3] And the cash is the whole payment. [y2] What happens next year? [d1] In Year 1, it owed $232,050. [d2] In Year 2, it owes less, so [d0] the interest is only [d2b] $18,205. [d3] The payment hasn't changed. So more of it, [d3b] $55,000, goes to the loan. [all] And it goes on like that. [e1] [e2] Every year, the interest gets smaller, [e3] and the part that pays off the loan gets bigger. [e4] After the fourth payment, [e0] Grizzly owes [e4b] nothing. [e5] In all, it paid [e5b] $60,770 of interest.

## What is due within a year (classify)

```screen
# At the end of Year 1, it owes __@c0 $182,050__
[left 38]
image books-close 1:1 w=480
[right]
big @c1 The balance sheet splits it __@c1b in two__
list plain
- @c2 Due __@c2b within a year__: current
- @c3 Due __@c3b later__: noncurrent
--- @nx
# The next payment __@k0=yellow is not all debt yet__
stack max=73205 The payment due at the end of Year 2: $73,205
- @k1 (hatch) 18205 __@k1b $18,205__ ;; Interest for Year 2: // __@k1c=yellow not owed yet__
- @k2 green 55000 __@k2b $55,000__ ;; Off the loan: // __@k2c* the current part__
--- @bs
# So the loan goes __@m0 on two lines__
statement Grizzly Logistics Inc. ;; Balance Sheet (part), December 31, Year 1 | Amount
- (label) Current liabilities: |
- @m1 > Current portion of notes payable | ((@m1b $55,000))
- (label) Noncurrent liabilities: |
- @m2 > Notes payable, less current portion | ((@m2b=black $127,050))
- (total) @m3 The whole loan | $182,050
--- @wr
# Three amounts that look right, __@n0=yellow but are not__
table The amount | What is wrong with it
- @n1 $73,205 | It counts __@n1b next year's interest__
- @n2 $50,000 | It was __@n2b already paid__, this year
- @n3 $60,683 ;; $182,050 ÷ 3 | The loan parts __@n3b are never equal__
--- @mo
# Many loans are paid __@o0 every month__
[left 36]
image calendar 1:1 w=440
[right]
list numbers
- @o1 Add up the loan part of // __@o1b the next 12 payments__ ;; @o1c That is the current portion
- @o2 Add the interest __@o2b since the last payment__ ;; @o2c It is owed now: interest payable
```

Now it's December 31, Year 1. The first payment is done, [c0] and Grizzly still owes $182,050. [c1] The balance sheet has to split that [c1b] in two. [c2] What's due [c2b] within a year is current. [c3] What's due [c3b] later is noncurrent. [nx] So how much is due within a year? The next payment is $73,205. But [k0] that isn't all debt yet. [k1] [k1b] $18,205 of it is interest for Year 2. And Year 2 hasn't happened, so [k1c] Grizzly doesn't owe it yet. [k2] The other [k2b] $55,000 pays off the loan, and [k2c] that's the current part. [bs] So on the balance sheet, [m0] the loan goes on two lines. [m1] [m1b] $55,000 is current. [m2] The rest, [m2b] $127,050, is noncurrent. [m3] Together, they're the whole $182,050. [wr] Three other amounts look right, [n0] but they aren't. [n1] $73,205 is the whole payment, and that counts [n1b] next year's interest. [n2] $50,000 is the loan part of this year's payment, and that was [n2b] already paid. [n3] And $60,683 is what's left, divided by three. But with equal payments, [n3b] the loan parts are never equal. [mo] Many loans are paid [o0] every month instead. The idea is the same. [o1] Add up the loan part of [o1b] the next 12 payments, [o1c] and that's current. [o2] And if some interest has built up [o2b] since the last payment, [o2c] it's owed now. So it's interest payable, and it's current, too.

## Bring the bonds up to date (update)

```screen
# Grizzly Logistics Inc. __@g0 has bonds, too__
[left 32]
image bond 1:1 w=420
[right]
table On December 31, Year 2 |
- @g1 Bonds payable, 8% | $1,000,000
- @g2 Less: discount | (30,000)
- @g3 Less: issue costs | (10,000)
- (total) @g4 On the books | ((@g4b $960,000))
text @g5 They pay 8%, but really cost __@g5b 10%__ a year
--- @bb
# On April 1, Year 3, it buys __@p0 40% of them__ back
[left 38]
image buy-back 1:1 w=480
[right]
big @p1 The price is __@p1b 101__, plus interest
list plain
- @p2 101 means __@p2b 101% of the face value__
- @p3 The holders also get the interest // __@p3b since December 31__
--- @sl
# First, take __@q0 40% of every line__
table December 31, Year 2 | All the bonds | __@q0b* The 40%__
- @q1 Face value | $1,000,000 | $400,000
- @q2 Less: discount | (30,000) | (12,000)
- @q3 Less: issue costs | (10,000) | (4,000)
- (total) @q4 On the books | $960,000 | ((@q4b $384,000))
--- @tl
# But those numbers are __@r0=yellow three months old__
timeline 0..6 pad=150
- @r1 0 w=320 __@r1b December 31__ ;; Last interest payment
- @r2 3 w=320 __@r2b April 1__ ;; It buys them back
- @r3 6 w=320 June 30 ;; Next interest payment
- @r4 span green 0..3 __@r4b Three months__
text @r5 Record them first, __@r5b* then__ work out the gain or loss
--- @in
# Three months of interest, __@s0 in two amounts__
table For the 40% | Interest
- @s1 The expense ;; $384,000 × 5% a half-year × 3/6 | @s1b ((@s1c $9,600))
- @s2 What the holders are owed ;; $400,000 × 8% a year × 3/12 | @s2b ((@s2c=black $8,000))
- (total) @s3 The difference | @s3b __@s3c* $1,600__
--- @am
# That $1,600 __@u0 uses up some discount and costs__
table For the 40% | December 31 | Three months | April 1
- @u1 Discount | $12,000 | @u1b __@u1c (1,200)__ | $10,800
- @u2 Issue costs | 4,000 | @u2b __@u2c (400)__ | 3,600
- (total) @u3 Together | $16,000 | (1,600) | $14,400
text @u4 Three quarters of it is discount, // so __@u4b three quarters of the $1,600__ goes there
--- @ue
# Now the 40% __@v0 is up to date__
journal April 1, Year 3
- @v1 Dr __@v1+0.2 Interest expense__ | 9,600
- @v2 Cr __@v2+0.2 Discount on bonds payable__ | 1,200
- @v3 Cr __@v3+0.2 Debt issue costs__ | 400
- @v4 Cr __@v4+0.2 Interest payable__ | 8,000
eq @v5 $384,000 + $1,600 = | @v6 ((@v6+0.3 $385,600)) __@v6b on the books__
```

Two years later, business is good. [g0] Grizzly has bonds, too, [g1] $1,000,000 of them. [g2] They were sold at a discount, and $30,000 of that is left. [g3] So is $10,000 of the costs of selling them. [g4] Both come off, so the bonds are on the books at [g4b] $960,000. [g5] They pay the holders 8% a year. But with the discount and the costs, they really cost Grizzly [g5b] 10%. That's their effective rate. [bb] On April 1, Year 3, Grizzly has spare cash, and it buys back [p0] 40% of the bonds. [p1] The price is [p1b] 101. [p2] That means [p2b] 101% of the face value. [p3] And the holders get their interest [p3b] since December 31, the last time they were paid. [sl] First, which part of the books is leaving? Take [q0] 40% [q0b] of every line. [q1] $400,000 of face value, [q2] $12,000 of the discount, [q3] and $4,000 of the issue costs. [q4] So that part was on the books at [q4b] $384,000. [tl] But [r0] that's from three months ago. [r1] The last interest was paid on [r1b] December 31, [r2] and now it's [r2b] April 1. [r3] The next payment isn't until June 30. [r4] So [r4b] three months are missing from the books. [r5] You record those first, and [r5b] then you work out the gain or loss. [in] Three months of interest gives you [s0] two amounts. [s1] The expense uses the effective rate, 5% for half a year. Three of those six months [s1b] is [s1c] $9,600. [s2] What the holders are owed uses the 8% that the bonds promise, on the face value. For three months, [s2b] that's [s2c] $8,000. [s3] The difference [s3b] is [s3c] $1,600. [am] And that [u0] uses up some of the discount and the costs. [u4] $12,000 of the $16,000 is discount. That's three quarters, [u4b] so the discount gets three quarters of the $1,600, [u1] [u1b] which is [u1c] $1,200. [u2] The issue costs [u2b] get [u2c] $400. [u3] On April 1, $14,400 is left. [ue] Here's the entry. [v1] The expense is $9,600. [v2] The discount goes down by $1,200, [v3] and the costs by $400. [v4] And $8,000 is owed to the holders. [v5] So this part of the bonds has moved up by $1,600. [v6] Now it's on the books at $385,600, [v6b] [v0] and that's up to date.

## Pay for them, and find the loss (retire)

```screen
# Grizzly Logistics Inc. pays __@w0 for two things__
[left 34]
image check 1:1 w=440
[right]
table April 1, Year 3 | Cash
- @w1 The bonds ;; $400,000 × 101% | @w1b ((@w1c $404,000))
- @w2 Interest since December 31 | @w2b ((@w2c=black $8,000))
- (total) @w3 Cash paid | $412,000
text @w4 Interest is __@w4b=yellow not part of the price__
--- @lo
# It pays more than the books say, so __@x0=yellow it is a loss__
stack max=404000 On the books, April 1
- @x1 gray 385600 $385,600
- @x3 (hatch) 18400 ((@x3b $18,400)) ;; __@x3c=yellow* Loss__
stack max=404000 The price of the bonds
- @x2 dark 404000 $404,000
--- @re
# Everything about the 40% __@z0 comes off the books__
journal April 1, Year 3
- @z1 Dr __@z1+0.2 Bonds payable__ | 400,000
- @z2 Dr __@z2+0.2 Interest payable__ | 8,000
- @z3 Dr __@z3+0.2 Loss on extinguishment__ | 18,400
- @z4 Cr __@z4+0.2 Discount on bonds payable__ | 10,800
- @z5 Cr __@z5+0.2 Debt issue costs__ | 3,600
- @z6 Cr __@z6+0.2 Cash__ | 412,000
--- @tw
# Two easy ways to get __@y0=yellow the wrong loss__
table What went wrong | How | The loss
- @y1 Three months left out | $404,000 - $384,000 | __@y1b=yellow $20,000__
- @y2 Interest in the price | $412,000 - $385,600 | __@y2b=yellow $26,400__
- @y3 __@y3+0.2 Right__ | $404,000 - $385,600 | ((@y3b $18,400))
--- @wh
# Where does it go __@aa0 on the statements__?
table What | Where
- @aa1 The loss, $18,400 | @aa1b __@aa1c Income from continuing operations__
- @aa2 The price, $404,000 | @aa2b __@aa2c Financing__ cash flow
- @aa3 The interest, $8,000 | @aa3b __@aa3c Operating__ cash flow
--- @ga
# What if the price were __@bb0 95__?
stack max=385600 On the books, April 1
- @bb1 gray 385600 $385,600
stack max=385600 The price: $400,000 × 95%
- @bb2 dark 380000 __@bb2b $380,000__
- @bb3 green 5600 __@bb3b* $5,600__
text @bb4 It pays less than the books say, so it is __@bb4b* a gain__
```

Now Grizzly pays, [w0] and it pays for two things. [w1] The bonds cost 101% of $400,000. [w1b] That's [w1c] $404,000. [w2] And the holders get [w2b] their interest, [w2c] $8,000. [w3] So $412,000 of cash goes out. [w4] But only the $404,000 is the price of the bonds. The interest was already owed, so paying it [w4b] can't make a gain or a loss. [lo] Now compare. [x1] On the books, this part of the bonds is $385,600. [x2] Grizzly paid $404,000 to get rid of it. [x0] It paid more than the books say, so [x3] the extra [x3b] $18,400 is [x3c] a loss. [re] Here's the entry, and [z0] everything about those bonds comes off. [z1] The face value goes, [z2] and so does the interest that was owed. [z3] The loss is $18,400. It's called a loss on extinguishment, because the debt is gone. [z4] The rest of the discount goes, [z5] and the rest of the issue costs. [z6] And the cash is $412,000. [tw] There are [y0] two easy ways to get that wrong. [y1] If you leave out the three months, you get [y1b] $20,000. [y2] If you put the interest in the price, you get [y2b] $26,400. [y3] So update the books, and keep the interest out. Then you get [y3b] $18,400. [wh] Where does it all go [aa0] on the statements? [aa1] The loss is [aa1b] in [aa1c] income from continuing operations. [aa2] On the cash flow statement, the price of the bonds [aa2b] is [aa2c] a financing cash flow. [aa3] And the interest [aa3b] is [aa3c] operating. [ga] Now, what if the price were only [bb0] 95? That can happen when interest rates have gone up. [bb1] The books still say $385,600. [bb2] But 95% of $400,000 is [bb2b] $380,000. [bb3] That's [bb3b] $5,600 less, [bb4] so this time it's [bb4b] a gain.

## What stays on the books (keep)

```screen
# The other __@cc0 60%__ goes on as before
[left 34]
image stake 1:1 w=440
[right]
table April 1, Year 3 | The 60%
- @cc1 Face value | $600,000
- @cc2 Less: discount | (18,000)
- @cc3 Less: issue costs | (6,000)
- (total) @cc4 On the books | ((@cc4b $576,000))
--- @ju
# On June 30, it gets __@dd0 its full six months__
journal June 30, Year 3
- @dd1 Dr __@dd1+0.2 Interest expense__ | 28,800
- @dd2 Cr __@dd2+0.2 Cash__ | ((@dd2b=black 24,000))
- @dd3 Cr __@dd3+0.2 Discount on bonds payable__ | 3,600
- @dd4 Cr __@dd4+0.2 Debt issue costs__ | 1,200
eq @dd1 $576,000 × 5% | @dd2 - $600,000 × 4% | @dd3a = __@dd3b $4,800__
--- @two
# Debt leaves the books __@ee0 in only two ways__
cards h=270
- @ee1 ![settled-in-cash] The company __@ee1b pays__ ;; The people it owes // get their money
- @ee2 ![judge] The company __@ee2b is released__ ;; The lender, or a court, // lets it go, legally
--- @sa
# So is the debt __@ff0 really gone__?
buckets h=260
- @ff1 ![safe] It keeps its own bonds in a safe
  - @ff2 The holders __@ff2b were paid__
  - @ff3 The debt __@ff3b* is gone__
- @ff4 ![locked-fund] It puts money in a locked trust
  - @ff5 The holders __@ff5b=yellow were not paid yet__
  - @ff6 The debt __@ff6b=yellow* stays__
```

What about the bonds that Grizzly didn't buy? [cc0] The other 60% goes on as if nothing happened. [cc1] There's $600,000 of face value, [cc2] with $18,000 of discount, [cc3] and $6,000 of issue costs. [cc4] So it's still on the books at [cc4b] $576,000. [ju] On June 30, that part gets [dd0] its full six months of interest. [dd1] The expense is 5% of $576,000, or $28,800. [dd2] The cash is 4% of the face value, [dd2b] $24,000. [dd3a] The difference [dd3b] is $4,800. [dd3] The discount gets three quarters of it, [dd4] and the issue costs get the rest. [two] One last question. When can you take a debt off the books? There are [ee0] only two ways. [ee1] One, the company [ee1b] pays the people it owes. [ee2] Two, it's [ee2b] released. The lender, or a court, lets it go. A promise from somebody else to pay isn't enough. [sa] So try two cases, [ff0] and ask if the debt is really gone. [ff1] A company buys its own bonds, but it doesn't cancel them. It puts them in a safe. [ff2] The holders [ff2b] were paid, [ff3] so the debt [ff3b] is gone. [ff4] Another company locks up enough money in a trust to pay its bonds later. That's called an in-substance defeasance. [ff5] The holders [ff5b] weren't paid yet, and nobody released the company. [ff6] So the debt [ff6b] stays, and there's no gain or loss.

## The whole thing on one screen (recap)

```screen
# Paying debt back in pieces
recap
- @r1 :calculator: Each payment | __@r1b* Interest first__, and the rest is principal
- @r2 :calendar-days: Current portion | Next year's __@r2b* principal only__
- @r3 :chart-pie: Part of a bond issue | That part of __@r3b* every line__
- @r4 :clock-3: Between interest dates | __@r4b* Update first__
- @r5 :scale: Gain or loss | Books less price, __@r5b=yellow* without the interest__
```

Here's the whole thing. [r1] In each payment on an installment note, [r1b] interest comes first, and the rest is principal. [r2] The current portion is [r2b] next year's principal, and none of its interest. [r3] When a company retires part of its bonds, take that part of [r3b] every line: the face value, the discount, and the issue costs. [r4] Between interest dates, [r4b] bring it up to date first. [r5] Then the gain or loss is what's on the books, less the price, [r5b] without the interest.

## Where to go next (outro)

[links] So split the payment before you split the loan, and update the bonds before you retire them. [next] In the next video, two companies can't pay what they owe. One hands over its land, and the other gets a new deal. [date] See you there.
