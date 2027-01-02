---
number: 3.5
title: Notes receivable, // and discounting one at a bank
subtitle: What a note is worth today, and what a bank will pay for it
bear: bicycle
voice: Reece
spoken: shine
strip: Maturity value | Bank discount | Proceeds | Gain or loss
links: Cash and Receivables: the chapter and practice questions
---

## What a note receivable is (hook)

```screen
# A note is __@ti1 a written promise__ to pay you
[left 38]
image signing 1:1 w=500
[right]
big @who Note receivable
list plain
- @who A customer __@sg signs it__
- @amt It says __@amt+0.2 how much__, and __@dt when__
- @int Usually, it __@int+0.6* pays interest__
text @ar An account receivable is __@bal only a balance__
--- @two
# The exam asks __@two+0.4 two questions__
cards h=250
- @q1 ![coin-sprout] What is it __@q1b worth__ // the day you get it?
- @q2 ![bank] What will __@q2b a bank pay__ // if you cannot wait?
--- @sur
# A note can __@les bring in less__ than you expect
table A $60,000 note |
- @sur Interest earned in two months | ((@k1 $1,000))
- @got What the bank pays for it | ((@k2 $59,400))
```

A note receivable is [ti1] a written promise to pay you. [who] A customer [sg] signs it, and it says [amt] how much, and [dt] when. [int] Usually, it pays interest, too. [ar] An account receivable is [bal] only a customer's open balance, with no signed promise behind it. [two] The exam asks two questions about a note. [q1] What's the note [q1b] worth, on the day you get it? [q2] And if you can't wait for the money, what will [q2b] a bank pay you for it today? [sur] Say that a note for $60,000 has already earned [k1] $1,000 of interest. [got] The bank may still pay only [k2] $59,400. How can it [les] bring in less? [title] In this video, we'll record [fair] a note at a fair rate, [none grow] one that pays no interest, and [low] one that pays too little. We'll see [price] when you can skip the math. Then we'll go to [bank] the bank, find [loss] the loss, [rates] change the bank's rate, and see [recourse] what happens if the customer never pays.

## A note at a fair rate (fair)

```screen
# __@ti1 Kodiak Corp.__ makes ovens for bakeries
[left 38]
image oven-factory 1:1 w=500
[right]
big @sold It sells ovens for __@s60 $60,000__
list plain
- @sign The bakery __@sg1 signs a note__
- @one January 1 to __@d31 December 31__
- @ten Interest at 10%: __@fr* a fair rate__
--- @face
# At a fair rate, record __@f1* the face amount__
journal January 1
- @e1 Dr __@e1+0.4 Notes receivable__ | 60,000
- @e2 Cr __@e2+0.4 Sales revenue__ | 60,000
text @top The interest __@top+0.4 comes on top__ of the $60,000
--- @acc
# Interest builds up __@mon month by month__
blocks 12 ;; January | December
- @two green 2
eq @calc $60,000 × __@p10 10%__ × __@a212 2/12__ | @k1 = ((@k1+0.2 $1,000))
--- @j0
# Two months of interest, __@ern earned but not paid__
journal End of February
- @j1 Dr __@j1+0.4 Interest receivable__ | 1,000
- @j2 Cr __@j2+0.4 Interest income__ | 1,000
text @nots It is __@nots+0.3 not part of sales__
```

[ti1] Kodiak Corp. makes ovens for bakeries. [sold] It sells some to a bakery for [s60] $60,000. [sign] The bakery can't pay yet, so it [sg1] signs a note. [one] The note runs from January 1 to [d31] December 31, [ten] and it pays 10%. That's [fr] a fair rate for a customer like this one. [face] So Kodiak records the note at [f1] its face amount. [e1] Debit notes receivable, [e2] and credit sales revenue, for the full $60,000. [top] The interest comes on top of that. [acc] It builds up [mon] month by month. [two] After two months, [calc] take [p10] 10% of $60,000, for [a212] two-twelfths of a year, [k1] and you have $1,000. [j0] Kodiak has [ern] earned that money, but the bakery hasn't paid it yet. [j1] So debit interest receivable, [j2] and credit interest income. [nots] It's not part of sales. It's what Kodiak earns for waiting.

## A note that pays no interest (none)

```screen
# __@ti1 Nobody waits two years__ for nothing
[left 38]
image coins-inside 1:1 w=500
[right]
big @sm A smaller oven, for a __@k12 $12,100__ note
list plain
- @du Due in __@du+0.3 two years__
- @ze Interest: __@ze+0.6=yellow none__
- @hid So the interest is __@hid2* inside the $12,100__
--- @pv
# So find __@ti2* the present value__
stack max=12100 What the bakery signed
- @sgd gray 12100 __@sgd+0.3 $12,100__ ;; Due in two years
stack max=12100 What is inside it, at a market rate of __@mr 10%__
- @sale green 10000 __@k10 $10,000__ ;; The sale
- @loan gray 2100 __@k21 $2,100__ ;; The interest
eq @eq $12,100 ÷ 1.10 ÷ 1.10 = $10,000
--- @j0
# Only the present value __@rev is revenue__
journal January 1, Year 1
- @j1 Dr __@j1+0.4 Notes receivable__ | 12,100
- @j2 Cr __@j2+0.4 Sales revenue__ | 10,000
- @j3 Cr __@j3b* Discount on notes receivable__ | 2,100
text @hold The discount __@hold+0.4 holds the interest__ until it is earned
```

Now a harder one. [sm] Another bakery buys a smaller oven, and signs a note for [k12] $12,100. [du] It's due in two years, [ze] and it pays no interest at all. But [ti1] nobody waits two years for nothing. [hid] There is interest. It's just [hid2] inside the $12,100. [pv] So take it out. Record the note at [ti2] its present value, using [mr] the market rate, which is 10% here. [sgd] The bakery will pay $12,100, two years from now. [eq] Divide by 1.10, once for each year, and today that's worth [sale] [k10] $10,000. That's the sale. [loan] The other [k21] $2,100 is interest. [j0] So here's the entry. [j1] Debit the note at its face amount, because that's what the bakery owes. [j2] Credit [rev] revenue for only $10,000. [j3] The rest goes to an account called [j3b] discount on notes receivable. [hold] It holds the interest until Kodiak has earned it.

## How that note earns interest (grow)

```screen
# The note __@ti1 grows to its face amount__
bridge h=330 max=12300 min=9000 $
- @c1 (start) At the sale | 10000
- @i1 First year | ((@k1 +1000))
- @i2 Second year | ((@k2 +1100))
- @c3 (total) When it is due | ((@k3 12100))
list plain tight
- @m1 First year: __@m1+0.2 10% of $10,000__
- @m2 Second year: 10% of __@k11 $11,000__
small @c1 The columns start at $9,000
--- @ef
# This is __@ef+0.4* the effective interest method__
table Interest income | Effective interest | Split evenly
- @y1 Year 1 | $1,000 | @y3 __@y3+0.3=yellow $1,050__
- @y2 Year 2 | $1,100 | @y3 $1,050
- @y4 (total) Both years | $2,100 | $2,100
text @y5 The dollars change, and __@y6 the rate stays at 10%__
--- @ye
# At the first year-end, __@ti2 the discount gets smaller__
journal December 31, Year 1
- @j1 Dr __@j1+0.4 Discount on notes receivable__ | 1,000
- @j2 Cr __@j2+0.4 Interest income__ | 1,000
--- @bs
# On the balance sheet, __@ti3* subtract the discount__
statement Kodiak Corp. ;; Balance sheet, December 31 | Year 1
- @b1 __@b1+0.3 Notes receivable__ | $12,100
- @b2 __@b2+0.3 Less unamortized discount__ | (1,100)
- @b3 (double) __@b3+0.3 Notes receivable, net__ | $11,000
text @nol __@nol+0.3=yellow Never a liability__ or a deferred credit
text @alw It needs __@alw+0.5 an allowance__ for credit losses, too
--- @err
# What if all $12,100 __@ti4=yellow went to sales__?
table Year 1 | Right | Wrong
- @w1 Sales revenue | ((@r1=black $10,000)) | ((@r2 $12,100))
- @w2 Interest income | ((@r3 1,000)) | 0
- @w3 (total) Income | $11,000 | ((@r4 $12,100))
text @w4 Year 1 is __@h1=yellow $1,100 too high__, and Year 2 is __@h2=yellow $1,100 too low__
```

So how does Kodiak earn it? [c1] The note starts at $10,000. [i1] In the first year, it earns [m1] 10% of that, [k1] $1,000, and now the note is at $11,000. [i2] In the second year, it earns [m2] 10% of [k11] $11,000, so [k2] $1,100. [c3] And that [ti1] brings it to [k3] $12,100, just when the bakery pays. [ef] This is called the effective interest method. [y1] Year 1 gets $1,000, [y2] and Year 2 gets $1,100. [y3] Don't just split the interest evenly, at $1,050 a year. [y4] It's the same $2,100 in the end, but [y5] the dollars should go up each year, because [y6] the rate stays the same. [ye] So at the end of Year 1, part of the discount turns into income. [j1] Debit the discount for $1,000, and [ti2] it gets smaller. [j2] Credit interest income for the same amount. No cash has come in yet. [bs] On the balance sheet, Kodiak shows [b1] the note at its face amount, [b2] and [ti3] subtracts what's left of the discount, [b3] so the note is at $11,000. [nol] The discount never goes with the liabilities. [alw] And like any receivable, a note needs an allowance for credit losses, too. [err] What if somebody puts the whole $12,100 [ti4] in sales? [w1] Sales should be [r1] $10,000, and they're [r2] $12,100. [w2] The [r3] $1,000 of interest isn't there. [w3] So Year 1's income is [r4] $12,100, and that's [w4] [h1] $1,100 too high. Then Year 2 gets no interest, so it's [h2] $1,100 too low.

## When the rate is far too low (low)

```screen
# A $50,000 note at __@two2=yellow 2%__, when the market rate is __@ti1 10%__
timeline 0..2.35 w=380
- @t0 0.15 Today ;; Kodiak Corp. sells an oven
- @t1 1.15 End of Year 1 ;; __@t1b $1,000__ of interest
- @t2 2.15 End of Year 2 ;; __@t2b $1,000__ of interest, // and __@t3 $50,000__
text @both All __@both+0.3* three payments__ count
--- @tb
# Discount every payment __@mk* at the market rate__
table What the bakery pays | Factor at 10% | Worth today
- @p1 __@p1+0.3 $50,000 at the end__ | 0.826446 | ((@v1 $41,322))
- @p2 __@p2+0.3 $1,000 each year__ | 1.735537 | ((@v2 1,736))
- @p3 (double) __@p3+0.2=arrow Sales revenue__ | | ((@v3 $43,058))
text @ord Paid at the end of each year: __@ord+0.6 an ordinary annuity__
```

What if a note does pay interest, but not nearly enough? [t0] Say it's a $50,000 note for two years, and it pays [two2] 2%, when the market rate is [ti1] 10%. [t1] The bakery pays [t1b] $1,000 of interest at the end of the first year, [t2] and [t2b] $1,000 at the end of the second, along with [t3] the $50,000. [both] So count all three payments, [tb] and discount every one of them [mk] at the market rate, not at 2%. [p1] The $50,000 comes at the end, and it's worth [v1] $41,322 today. [p2] The interest comes every year, [ord] so use the factor for an ordinary annuity. That's worth [v2] $1,736. [p3] Together, that's [v3] $43,058, and that's the sale.

## When you can skip that math (price)

```screen
# __@ti1 A regular cash price__ comes first
[left 38]
image oven 1:1 w=460
[right]
big @cp It sells for __@k50 $50,000 in cash__
list plain
- @lp The list price says __@lp2=yellow $54,000__
- @nt A bakery signs a __@k60 $60,500__ note
- @nt2 No interest, due in __@nt2+0.6 two years__
--- @sp
# The cash price __@is is the sale__
stack max=60500 The $60,500 note
- @sp1 green 50000 __@sp1b* $50,000__ ;; The sale
- @sp2 gray 10500 __@sp2b $10,500__ ;; Interest, over two years
eq @im $50,000 × 1.10 × 1.10 = __@imb $60,500__
text @im2 The rate inside the note is __@im2+0.8 10%__: its __@im3* implicit rate__
--- @yr
# __@ti2 A year or less?__ The seller may skip it
logo john-deere
[left 38]
image tractor 1:1 w=470
[right]
big @dl Tractors for its dealers
list plain
- @dl2 A period with __@dl3 no interest__
- @dl4 One year or less: __@dl5* the price stays__
- @dl6 Longer: __@dl7 it takes out the interest__
small Deere & Company's Form 10-K for fiscal 2025
--- @fk
# Which amount is __@ti3 the sale__?
fork
- @f1 Is the rate below the market? | @f1+1 No > Face amount
- @f2 Is it due more than a year after the sale? | @f2+1.2 No > Face amount is allowed
- @f3 Is the cash price unknown? | @f3+1 No > The regular cash price
- @f4 (end) Present value
```

Sometimes you don't need the factors at all. [cp] Kodiak has a big oven that it regularly sells for [k50] $50,000 in cash. [lp] The list price says [lp2] $54,000, but nobody pays that. [nt] One bakery signs a note for [k60] $60,500, [nt2] with no interest, due in two years. When there's [ti1] a regular cash price, use it. [sp] So [is] the sale is [sp1] [sp1b] $50,000. [sp2] The other [sp2b] $10,500 is interest. [im] Add 10% to $50,000 twice, and you get exactly [imb] $60,500. [im2] So the rate inside this note is 10%, its [im3] implicit rate. [yr] There's one more shortcut. If the customer will pay within [ti2] a year of the sale, the seller may leave the price alone. [dl] John Deere sells tractors to its dealers, [dl2] and gives them some time with [dl3] no interest. [dl4] If that's one year or less, [dl5] it doesn't adjust the price. [dl6] If it's longer, [dl7] it takes the interest out. [fk] So to find [ti3] the sale, ask three questions. [f1] Is the rate below the market? If not, use the face amount. [f2] Is it due more than a year after the sale? If not, the face amount is allowed. [f3] And is the cash price unknown? If you know it, use it. [f4] If you don't, use present value.

## What a bank pays for a note (bank)

```screen
strip 1
# To __@ti1* discount a note__: give it to a bank for cash
[left 38]
image note-for-cash 1:1 w=520 | @ban The bank
[right]
big @mar On __@mar+0.2 March 1__, Kodiak Corp. needs cash
list plain
- @bk1 It still has the __@k60 $60,000__ note, at 10%
- @bk2 It has earned __@bk3 two months__ of interest
- @wd A new meaning for __@wd+0.5=yellow the word "discount"__
--- @tl
strip 1
# The bank starts __@ti2 from the end__
timeline 0..12.6 w=330
- @tl 0 January 1 ;; $60,000 at 10%
- @tl 2 ^ March 1 ;; To the bank
- @end0 12 December 31 ;; __@k66 $66,000__
- @wt span row=1 green 2..12 The bank waits __@wt2 10 months__
--- @tb
strip done 1 @m1 $66,000
strip done 2 @m2 $6,600
strip done 3 @m3 $59,400
# The bank __@ti3 keeps its charge__, and pays the rest
table
- @m1 __@m1+0.3 Maturity value__ | $60,000 + $6,000 of interest | ((@v1 $66,000))
- @m2 __@m2+0.3 Bank discount__ | $66,000 × __@p12 12%__ × __@m10 10/12__ | ((@v2 (6,600)))
- @m3 (total) __@m3+0.2 Proceeds__ | | ((@v3 $59,400))
--- @tr
# __@tr+0.5=yellow Two mistakes__ with the bank's charge
table What went wrong | The charge | Proceeds
- @tr1 12% of __@tr1+0.3=yellow* the $60,000__ | $6,000 | @tr1b $60,000
- @tr2 12% for __@tr2+0.3=yellow* all 12 months__ | $7,920 | @tr2b $58,080
- @tr3 (total) 12% of __@tr3b $66,000__, for __@tr3c 10 months__ | $6,600 | ((@tr3c+1 $59,400))
```

Now back to the bakery's $60,000 note. [mar] It's March 1, and Kodiak needs cash. [bk1] It still has [k60] the note, [bk2] and it has earned [bk3] two months of interest. So it takes the note to [ban] the bank, and [ti1] discounts it. [wd] The word has a new meaning here. It means giving a note to a bank for cash, before it's due. [tl] How much will the bank pay? It works back [ti2] from the end. [end0] On December 31, the bakery will pay the face amount and a full year of interest, [k66] $66,000. [wt] And from March 1, the bank has to wait [wt2] 10 months for it. [tb] That takes four steps. [m1] First, the maturity value, [v1] $66,000. [m2] Second, the bank discount. That's the bank's charge, and this bank wants [p12] 12% a year. Take 12% of the maturity value, for [m10] ten-twelfths of a year, and that's [v2] $6,600. [m3] Third, subtract. [ti3] The bank keeps its charge, and Kodiak gets [v3] $59,400. [tr] Two mistakes are common here. One is to take the 12% on [tr1] the $60,000. [tr1b] But it's waiting for the interest, too. The other is to charge for [tr2] all 12 months, [tr2b] when only 10 are left. [tr3] So use the maturity value, [tr3b] $66,000, and the time that's left, [tr3c] 10 months.

## How big is the loss? (loss)

```screen
strip done 4 @gap -$1,600
# The loss is __@ti1 $1,600__, and not __@ti2=yellow $600__
svg h=520
<g data-at="face"><text x="0" y="36" font-weight="500" hl="bks">On Kodiak Corp.'s books</text><bar x="0" y="66" width="1121" class="gray" /><text x="0" y="182" hl="f60">Face: $60,000</text></g>
<g data-at="earned"><bar x="1145" y="66" width="255" class="gray" /><text x="1400" y="182" text-anchor="end" hl="k1">Interest earned: $1,000</text></g>
<g data-at="k61"><text x="1400" y="36" text-anchor="end" hl="k61">$61,000</text></g>
<g data-at="cash"><text x="0" y="312" font-weight="500">From the bank</text><bar x="0" y="342" width="969" class="gray" /><text x="0" y="458" hl="k59">Proceeds: $59,400</text></g>
<g data-at="gap"><bar x="993" y="342" width="407" class="green" /><text x="1400" y="458" text-anchor="end" hl="k16">Loss: $1,600</text></g>
<g data-at="face"><text class="ax" x="0" y="518">The bars start at $55,500</text></g>
--- @chk
# Check it __@ti3 from the other side__
stack max=6600 What the bank charges: __@c66 $6,600__
- @c1 gray 5000 __@c50 $5,000__ ;; Interest the bakery still has to pay
- @c2 green 1600 __@c16 $1,600__ ;; Kodiak Corp.'s loss
--- @ent
# The note leaves __@ti4 with its interest__
journal March 1
- @e1 Dr __@e1+0.4 Cash__ | 59,400
- @e2 Dr __@e2+0.4* Loss on sale of note receivable__ | 1,600
- @e3 Cr __@e3+0.4 Notes receivable__ | 60,000
- @e4 Cr __@e4+0.4 Interest receivable__ | 1,000
```

The fourth step is the gain or loss. It's tempting to say that Kodiak lost [ti2] $600, the difference between $60,000 and $59,400. But look at [bks] what's on Kodiak's books. [face] There's the face amount, [f60] $60,000. [earned] And there's the interest that it has already earned, [k1] $1,000. So it's giving up [k61] $61,000. [cash] The bank pays [k59] $59,400, [gap] so the loss is [k16] [ti1] $1,600. [chk] Now check it [ti3] from the other side. The bank charges [c66] $6,600. [c1] The bakery still has [c50] $5,000 of interest to pay, and now the bank will get it. That covers part of the charge. [c2] Kodiak pays the rest, [c16] $1,600. [ent] Here's the entry. [e1] Debit cash for the $59,400 that came in, [e2] and debit the loss, $1,600. [e3] Then take off the $60,000 note, [e4] and [ti4] its interest with it, $1,000.

## When the bank wants less (rates)

```screen
strip off
# Now __@ti1 change the bank's rate__
table The bank's rate | Bank discount | Proceeds | Against $61,000
- @a1 __@a1b 12%__ | $6,600 | $59,400 | ((@g1 $1,600 loss))
- @a2 __@a2b 10%__ | @a2c $5,500 | @a2c ((@g2 $60,500)) | @a2d ((@g2b $500 loss))
- @a3 __@a3b 8%__ | @a3c $4,400 | @a3c ((@g3 $61,600)) | @a3d ((@g3b $600 gain))
--- @why
# Why is there __@ti2 a loss at the same 10%__?
buckets h=190
- @w1 ![bakery] The bakery pays Kodiak Corp.
  - @w1 10% of __@w1b the $60,000__
- @w2 ![bank] Kodiak Corp. pays the bank
  - @w2 10% of __@w2b=yellow* the $66,000__
```

Could Kodiak make money on this? [ti1] Change the bank's rate, and see. [a1] At [a1b] 12%, it lost [g1] $1,600. [a2] What if the bank takes [a2b] 10%, the same rate as the note? [a2c] Then the proceeds are [g2] $60,500, [a2d] and Kodiak still loses [g2b] $500. [a3] And at [a3b] 8%, [a3c] the proceeds are [g3] $61,600, [a3d] and that's [g3b] a gain of $600. [why] But why is there [ti2] a loss at the same 10%? [w1] Because the bakery pays 10% on [w1b] the $60,000. [w2] The bank takes its 10% on [w2b] the $66,000, which already has the interest in it.

## If the bakery never pays (recourse)

```screen
# __@ti1* With recourse__, the bank can come back
[left 38]
image bank-returns 1:1 w=520
[right]
big @iff If __@iff+0.4 the bakery does not pay__, // Kodiak Corp. must
list plain
- @prm That promise is __@lia* a liability__
- @fv Record it at __@fv+0.4 fair value__: say, __@k3 $300__
--- @ent
# The promise __@ti2 adds to the loss__
journal March 1, with recourse
- @ent+0.4 Dr Cash | 59,400
- @r2 Dr __@r2+0.4 Loss on sale of note receivable__ | 1,900
- @ent+0.4 Cr Notes receivable | 60,000
- @ent+0.4 Cr Interest receivable | 1,000
- @r1 Cr __@r1+0.4 Recourse liability__ | 300
--- @dis
# In December, the bakery __@dis1=yellow does not pay__
[left 38]
image torn-contract 1:1 w=480
[right]
big @dis2 The note is __@dis2+0.3 dishonored__
list plain
- @dis3 Kodiak Corp. pays the bank __@dis3b $66,000__
- @dis4 The bakery now owes it // __@dis5* an account receivable__
--- @sl
# All of this is for __@ti3 a sale__
buckets h=200
- @s1 ![check] It counts as a sale
  - @s1 The note __@s1b leaves__
  - @s2 __@s2b A gain or a loss__
- @b1 ![loan] It does not
  - @b1 The note __@b1b stays__
  - @b2 The $59,400 is __@b2b* a borrowing__
```

One more thing can change the loss. A bank may take a note [ti1] with recourse. [iff] That means that if the bakery doesn't pay in December, Kodiak has to. [prm] That promise is [lia] a liability, [fv] and it's recorded at fair value. Say that's [k3] $300. [ent] So the entry gets one more line. [r1] Credit a recourse liability for $300. [r2] Kodiak now gets less out of the deal, so [ti2] the loss goes up by $300, too, to $1,900. [dis] And if the bakery [dis1] really doesn't pay? The note is [dis2] dishonored. [dis3] Kodiak has to pay the bank [dis3b] all $66,000. [dis4] And it puts that on the bakery's account, as [dis5] an account receivable, because the bakery still owes the money. [sl] All of this works only if the transfer counts as [ti3] a sale. [s1] Then the note [s1b] leaves the balance sheet, [s2] and there's [s2b] a gain or a loss. [b1] If it doesn't count, the note [b1b] stays, [b2] and the $59,400 is [b2b] a borrowing. The next video is about how to tell.

## The whole thing on one screen (recap)

```screen
# From __@ti1 the first day__ to __@ti2 the bank__
recap
- @r1 :percent: A fair rate | @r1b Record __@z1* the face amount__
- @r2 :hourglass: Little interest, or none | @r2b The cash price, or __@z2* present value__
- @r3 :sprout: Each year | @r3b The rate, times __@z3* what it is worth now__
- @r4 :landmark: The bank pays | @r4b __@z4* Maturity value__, less its charge
- @r5 :scale: Gain or loss | @r5b Compare with __@z5* face plus interest earned__
- @r6 :undo-2: With recourse | @r6b __@z6 A liability__, and a larger loss
```

Here it is on one screen, from [ti1] the first day to [ti2] the bank. [r1] At a fair rate, [r1b] record [z1] the face amount. [r2] With too little interest, or none, [r2b] use the cash price, and if there isn't one, [z2] present value. [r3] Each year, [r3b] the interest is the rate, times [z3] what the note is worth now. [r4] A bank starts from [r4b] [z4] the maturity value, and takes its charge for the time that's left. [r5] For the gain or loss, [r5b] compare what it pays with [z5] the face amount plus the interest earned. [r6] And if the bank can come back to you, [r6b] that's [z6] a liability, and a larger loss.

## Where to go next (outro)

[links] So the next time somebody offers you a note with no interest, look for the interest in the price. [next] In the next video, we'll turn to whole groups of receivables, and the promise that turns a sale into a loan. [date] Thanks for watching.
