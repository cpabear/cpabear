---
number: 8.3
title: Two checks, // and one limit
subtitle: A complex trust's year, from its receipts to its tax return
bear: books
voice: Gillian
spoken: shine
strip: Accounting income | DNI | Who uses it | The trust's return
links: Trusts: the chapter, its practice questions, and a simulation
---

## Two checks (hook)

```screen
# A trust paid out __@ti1=yellow more than its income__
cards h=230
- @a ![banker] __@a1 Glacier Bank__ ;; The trustee of the // Spruce Family Trust
- @b ![retired] __@b1 Fern__ ;; Got __@b2 $120,000__
- @c ![bakery] __@c1 Hugo__ ;; Got __@c2 $100,000__, // for his bakery
--- @fi
# The finished work is __@fi1 three amounts__
table Who | Got | Is taxed on
- @x Fern | @x1 $120,000 | @x2 ((@x3 $108,000))
- @y Hugo | @y1 100,000 | @y2 ((@y3 54,000))
- @z The trust | @z1 0 | @z2 ((@z3 39,900))
text @wy It __@wy1=yellow doesn't match__ what they got
```

Sometimes, a trust pays out [ti1] more than its income. So who's taxed on it? Let's work through one of those years, from start to finish. [a] The trustee of [a1] the Spruce Family Trust is a bank. This year, it wrote two checks. [b] [b1] Fern got [b2] $120,000. [c] And her nephew, [c1] Hugo, got [c2] $100,000, to open a bakery. [fi] Here's what we're working toward. It's [fi1] three amounts. [x] [x1] Fern is taxed on [x2] [x3] $108,000. [y] [y1] Hugo is taxed on [y2] [y3] $54,000. [z] [z1] And the trust is taxed on [z2] [z3] $39,900. [wy] That [wy1] doesn't match the checks at all, and by the end, you'll know why. [title] There's an order to this work. In this video, we'll read [papers] the papers, and then take four steps. Find [accounting] the accounting income, and then [dni] DNI. See [tiers] who uses DNI first, and [kinds] what kind of income they get. Then finish [deduct] the trust's return, and [proof] prove it. After that, we'll look at [changes] three changes that could trip you up.

## The papers (papers)

```screen
# First, read __@ti1 the agreement__
[left 36]
image old-contract 1:1 w=460
[right]
doc What the agreement says ;; Spruce Family Trust
- @g1 1. Fern gets __@g1b $120,000__ of income, every year
- @g2 2. The bank __@g2b may pay Hugo__, if it chooses
- @g3 3. Gains __@g3b stay in the corpus__
--- @cx
# So it's __@cx1* a complex trust__
[left 38]
image locked-fund 1:1 w=440
[right]
list plain
- @cx2 The bank __@cx3 can keep income__
- @cx4 So its exemption is ((@cx5* $100))
- @cx6 It would be __@cx7 $300__ if all the income had to go out
--- @rc
# Then look at __@rc1 what came in__
table What came in | Amount
- @i1 Interest | ((@i1b $150,000))
- @i2 Dividends | ((@i2b 30,000))
- @i3 Tax-exempt interest | ((@i3b 20,000))
- @i4 (total) Income for the year | ((@i4b $200,000))
text @i5 There was also a long-term gain of __@i5b $40,000__
--- @fe
# And there were __@fe1 two fees__
buckets h=230
- @f1 ![banker] The bank's fee
  - @f1a ((@f1b $14,000))
  - @f1c Charged to __@f1d income__
- @f2 ![tax-return] The tax preparer's fee
  - @f2a ((@f2b $6,000))
  - @f2c Charged to __@f2d corpus__
```

Start with [ti1] the trust agreement, because it decides everything else. [g1] It says that Fern gets [g1b] $120,000 of income, every year. [g2] The bank [g2b] may also pay Hugo, but only if it chooses to. [g3] And gains [g3b] stay in the corpus. That's the trust's property, as opposed to its income. [cx] So this is [cx1] a complex trust. [cx2] The bank [cx3] can keep income, because Fern only gets a set amount. [cx4] And that makes its exemption [cx5] $100. [cx6] It would be [cx7] $300 if all the income had to go out. [rc] Now, look at [rc1] what came in. [i1] There was [i1b] $150,000 of interest, [i2] and [i2b] $30,000 of dividends. [i3] City bonds paid [i3b] $20,000 of tax-exempt interest. [i4] That's [i4b] $200,000 for the year. [i5] And the bank sold some stock, at a gain of [i5b] $40,000. [fe] Last, there were [fe1] two fees. [f1] The bank charged [f1a] [f1b] $14,000, [f1c] and under the agreement, that comes out of [f1d] income. [f2] The tax preparer charged [f2a] [f2b] $6,000, [f2c] and that comes out of [f2d] corpus.

## Step one: accounting income (accounting)

```screen
strip 1
# Accounting income is __@ti1 money for the beneficiaries__
table | Amount
- @a1 Income for the year | ((@a1b $200,000))
- @a2 The bank's fee | ((@a2b (14,000)))
- @a3 (total) Accounting income | ((@a3b $186,000))
strip done 1 @a3b $186,000
text @a4 The $6,000 fee __@a5 came out of corpus__, and so did the gain
--- @en
# Is that enough for __@en1 Fern's check__?
[left 62]
stack max=186 Accounting income: $186,000
- @e1 green 120 ((@e1b $120,000)) ;; Has to go to Fern
- @e2 gray 66 $66,000 ;; Up to the bank
text @e3 All of Fern's check is __@e4* required income__
[right]
image retired 1:1 w=380
```

Step one is accounting income. That's [ti1] the money that the agreement lets the bank pay out as income. [a1] Start with [a1b] $200,000. [a2] Only one of the fees comes out of income, [a2b] the $14,000. [a3] So accounting income is [a3b] $186,000. [a4] The other fee, and the gain, [a5] are on the corpus side. [en] Why do we need this number? To see if it covers [en1] Fern's check. [e1] She has to get [e1b] $120,000, [e2] and there's more than enough. [e3] So every dollar of her check is [e4] required income. Hold on to that, because it decides who goes first.

## Step two: DNI, by kind (dni)

```screen
strip 2
# DNI is __@lm1* a limit__, two ways
cards h=230
- @lm2 ![retired] __@lm3 For Fern and Hugo__ ;; The most that they // can be taxed on
- @lm4 ![locked-fund] __@lm5 For the trust__ ;; The most that it // can deduct
--- @bf
# For DNI, __@ti1* both fees__ come off
table | Amount
- @d1 Income for the year | ((@d1b $200,000))
- @d2 The bank's fee | ((@d2b (14,000)))
- @d3 The tax preparer's fee | ((@d3b (6,000)))
- @d4 (total) DNI | ((@d4b $180,000))
strip done 2 @d4b $180,000
text @d5 The gain __@d6 stays out__, because nobody received it
--- @sp
# A tenth of the fees goes with __@sp1 tax-exempt income__
[left 62]
stack max=200 Income for the year: $200,000
- @s1 gray 180 $180,000 ;; Taxable
- @s2 green 20 ((@s2b $20,000)) ;; Tax-exempt
eq @s3 $20,000 of fees | @s4 - ((@s4b $2,000)) | @s5 = ((@s5b* $18,000)) to deduct
[right]
image city-bond 1:1 w=380
--- @ki
# Now keep each kind of income __@ki1 on its own line__
table | Came in | Fees | DNI
- @k1 Interest | $150,000 | @k1a __@k1b (18,000)__ | @k1c ((@k1d $132,000))
- @k2 Dividends | 30,000 | @k2a 0 | @k2c ((@k2d 30,000))
- @k3 Tax-exempt interest | 20,000 | @k3a __@k3b (2,000)__ | @k3c ((@k3d 18,000))
- @k4 (total) Total | $200,000 | @k4a (20,000) | @k4c ((@k4d* $180,000))
```

Step two is distributable net income, or DNI. It's [lm1] a limit, in two ways. [lm2] For [lm3] Fern and Hugo, it's the most that they can be taxed on, no matter how big their checks are. [lm4] For [lm5] the trust, it's the most that it can deduct for paying them. [bf] [d1] Start with [d1b] $200,000 again. [d2] But for DNI, [ti1] both fees come off. [d2b] $14,000, [d3] and [d3b] $6,000. It doesn't matter which side paid. [d4] So DNI is [d4b] $180,000. [d5] The gain [d6] stays out, because neither of them received it. [sp] Now split the fees, since some of them go with [sp1] the tax-exempt income. [s1] [s2] Of the $200,000, [s2b] $20,000 is tax-exempt. That's a tenth. [s3] So of the $20,000 in fees, [s4] a tenth, or [s4b] $2,000, can't be deducted. [s5] The other [s5b] $18,000 can. [ki] Then lay out DNI with [ki1] each kind of income on its own line. [k1] The bank can choose which taxable income the fees come off. [k1a] It picks interest, [k1b] because that's usually taxed at a higher rate than dividends. [k1c] That leaves [k1d] $132,000 of interest. [k2] [k2a] [k2c] Dividends stay at [k2d] $30,000. [k3] Tax-exempt interest [k3a] takes its own [k3b] $2,000, [k3c] and it's [k3d] $18,000. [k4] [k4a] [k4c] Add them up, and it's [k4d] $180,000, like before.

## Step three: who uses it first (tiers)

```screen
strip 3
# Who __@who1 had to be paid__?
buckets h=230
- @who2 ![retired] Fern
  - @who3 The agreement says so
  - @who4 She goes __@who5* first__
- @who6 ![bakery] Hugo
  - @who7 The bank chose to pay him
  - @who8 He goes __@who9 second__
--- @rq
# Required income __@ti1* uses DNI first__
stack max=180 DNI: $180,000
- @t1 green 120 ((@t1b $120,000)) ;; Fern
- @t2 gray 60 ((@t2b=black $60,000)) ;; Left for Hugo
text @t3 This is the __@t4 first tier__: income that the trust has to pay
--- @hu
# Hugo's check is __@hu1=yellow bigger than what is left__
stack max=100 Hugo's check: $100,000
- @h1 green 60 ((@h1b $60,000)) ;; The rest of DNI
- @h2 (hatch) 40 ((@h2b=black $40,000)) ;; Over DNI
text @h3 This is the __@h4 second tier__: everything else that it pays
text @h5 The $40,000 is __@h6* not taxed__. Hugo gets it like a gift.
```

Step three is where the two checks are treated differently. Ask who [who1] had to be paid. [who2] [who3] Fern did, because the agreement says so. [who4] So she goes [who5] first. [who6] [who7] The bank chose to pay Hugo, [who8] so he goes [who9] second. [rq] That matters, because required income [ti1] uses DNI first. [t1] Fern's check takes [t1b] $120,000 of it. [t2] And that leaves [t2b] $60,000. [t3] The name for this is [t4] the first tier. That's the income that the trust has to pay. [hu] Next comes Hugo, and his check [hu1] is bigger than what's left. [h1] Of his $100,000, only [h1b] $60,000 has any DNI behind it. [h2] The other [h2b] $40,000 doesn't. [h3] Everything that the trust didn't have to pay is called [h4] the second tier. [h5] And what goes past DNI [h6] isn't taxed at all. It's as if he got a gift out of the corpus.

## The kinds go along (kinds)

```screen
strip 3
# Each of them gets __@ti1* a share of every kind__
table | DNI | Fern | Hugo
- @m1 Interest | $132,000 | @m1a ((@m1b $88,000)) | @n1 ((@n1b $44,000))
- @m2 Dividends | 30,000 | @m2a ((@m2b 20,000)) | @n2 ((@n2b 10,000))
- @m3 Tax-exempt interest | 18,000 | @m3a ((@m3b 12,000)) | @n3 ((@n3b 6,000))
- @m4 (total) Total | $180,000 | @m0 $120,000 | @n0 $60,000
text Fern has __@m5 two thirds__ of DNI, and Hugo has __@n5 one third__
--- @ta
# Only part of each share __@ta1 is taxable__
table | Fern | Hugo
- @p1 Interest and dividends | ((@p1b $108,000)) | @p2 ((@p2b $54,000))
- @p3 Tax-exempt interest | @p3a 12,000 | @p3b 6,000
- @p4 Over DNI | @p4a 0 | @p4b __@p4c 40,000__
- @p5 (total) The check | $120,000 | $100,000
strip done 3 @p2b $162,000
text @p6 Each of them gets __@p7 a Schedule K-1__ with their own lines
```

But what kind of income is it? Fern can't just take the tax-exempt part, and leave the rest for Hugo. [ti1] They each get a share of every kind. [m0] Fern has $120,000 of the $180,000, [m5] and that's two thirds. [m1] So take two thirds of each line. [m1a] [m1b] $88,000 of interest, [m2] [m2a] [m2b] $20,000 of dividends, [m3] [m3a] and [m3b] $12,000 of tax-exempt interest. [n0] Hugo has the last $60,000, [n5] and that's one third. [n1] He gets [n1b] $44,000, [n2] [n2b] $10,000, [n3] and [n3b] $6,000. [m4] [ta] Now we know what [ta1] they're taxed on. [p1] Fern has interest and dividends of [p1b] $108,000. [p2] Hugo has [p2b] $54,000. [p3] [p3a] [p3b] The tax-exempt interest stays tax-exempt for both of them. [p4] [p4a] [p4b] And Hugo has that extra [p4c] $40,000. [p5] Put it all together, and it's their two checks. [p6] The trust sends each of them [p7] a {Schedule K-1|Schedule K one}, with their own lines on it.

## Step four: the trust's return (deduct)

```screen
strip 4
# The deduction is the smaller amount, __@ti1* less tax-exempt income__
table What the trust can deduct | Amount
- @q1 The two checks | ((@q1b $220,000))
- @q2 DNI | ((@q2b* 180,000))
- @q3 Tax-exempt interest in DNI | ((@q3b (18,000)))
- @q4 (total) Distribution deduction | ((@q4b $162,000))
--- @re
# Now finish __@re1 the trust's return__
[left 64]
statement Spruce Family Trust ;; Taxable income | Amount
- @u1 Interest and dividends | ((@u1b $180,000))
- @u2 Long-term capital gain | ((@u2b 40,000))
- @u3 Fees | ((@u3b (18,000)))
- @u4 Exemption | ((@u4b (100)))
- @u5 Distribution deduction | ((@u5b (162,000)))
- @u6 (double) Taxable income | ((@u6b* $39,900))
[right]
image tax-return 1:1 w=340
strip done 4 @u6b $39,900
```

Step four is the trust's own return. It gets a deduction for what it paid out, and that's [ti1] the smaller of two amounts, less the tax-exempt income. [q1] The checks add up to [q1b] $220,000. [q2] DNI is [q2b] $180,000, and that's smaller, so we use it. [q3] Then take off [q3b] $18,000 of tax-exempt interest. The trust was never taxed on it, so it can't deduct it. [q4] The distribution deduction is [q4b] $162,000. [re] So let's finish [re1] the return. [u1] It starts with taxable interest and dividends, [u1b] $180,000. [u2] The gain goes on it, too. That's [u2b] $40,000. [u3] Take off the fees that it can deduct, [u3b] $18,000, [u4] and the exemption of [u4b] $100. [u5] Then take off the distribution deduction, [u5b] $162,000. [u6] And the trust's taxable income is [u6b] $39,900.

## Prove it (proof)

```screen
# What the trust deducts, __@ti1 they report__
cards h=230 join=+|=
- @v1 ![retired] __@v1b $108,000__ ;; Fern reports
- @v2 ![bakery] __@v2b $54,000__ ;; Hugo reports
- @v3 ![tax-return] __@v3b* $162,000__ ;; The trust deducts
text @v4 They match, __@v5 to the dollar__
--- @le
# And what is left is __@le1 the gain__
[left 62]
eq @w1 Gain of $40,000 | @w2 - $100 exemption | @w3 = ((@w3b* $39,900))
text @w4 All the other income __@w5 went out to Fern and Hugo__
[right]
image locked-fund 1:1 w=380
```

Before you stop, prove it. [ti1] What the trust deducts, Fern and Hugo have to report. [v1] Fern reports [v1b] $108,000, [v2] and Hugo reports [v2b] $54,000. [v3] Together, that's [v3b] $162,000, and that's what the trust deducted. [v4] They match, [v5] to the dollar. [le] Then look at what's left in the trust. It should be [le1] the gain. [w1] That was $40,000. [w2] Take off the $100 exemption, [w3] and you get [w3b] $39,900. [w4] All the other income [w5] went out to Fern and Hugo. So it all fits.

## Three changes (changes)

```screen
strip off
# One: what if __@ti1 Hugo's sister gets a check__, too?
table Second tier | Check | Share of the $60,000
- @j1 Hugo | @j1a $100,000 | @j1b ((@j1c $40,000))
- @j2 His sister | @j2a 50,000 | @j2b ((@j2c 20,000))
- @j3 (total) Total | $150,000 | $60,000
text @j4 They split what Fern leaves, __@j5* by the size of their checks__
--- @ch
# Two: what if the trust __@ch1 gives to charity__?
[left 38]
image donation-jar 1:1 w=460
[right]
big @o1 The agreement calls for a $20,000 gift
list plain
- @o2 DNI goes down to ((@o2b $160,000))
- @o3 Fern still __@o3b goes first__ ;; So Hugo's share drops to $40,000
- @o4 The charity __@o4b gets no K-1__
--- @st
# Three: what if Hugo gets __@st1 stock, not cash__?
[left 38]
image shares 1:1 w=460
[right]
table Hugo's stock | Amount
- @z5 What it is worth | @z5a $100,000
- @z6 The trust's basis in it | @z6a ((@z6b* $45,000))
text @z7 It counts as the smaller one, __@z8 $45,000__
text @z9 Unless the bank elects to treat it __@z10 as sold__
```

Now, three things could change those answers. First, what if [ti1] Hugo's sister gets a check, too? Say that [j1] he still gets [j1a] $100,000, [j2] and she gets [j2a] $50,000. [j4] Neither check was required, so they split what Fern leaves, [j5] by the size of their checks. [j1b] He gets [j1c] $40,000 of DNI, [j2b] and she gets [j2c] $20,000. [j3] [ch] Second, what if the trust [ch1] gives some of its income to charity? [o1] Say that the agreement calls for a $20,000 gift. The trust deducts that, [o2] so DNI goes down to [o2b] $160,000. [o3] Fern [o3b] still goes first, so all of that comes out of Hugo's share. [o4] And the charity [o4b] doesn't get a {Schedule K-1|Schedule K one}. [st] Third, what if Hugo gets [st1] stock, and not cash? [z5] Say that it's worth [z5a] $100,000, [z6] and that the trust's basis in it is [z6a] [z6b] $45,000. [z7] Then it only counts as the smaller one, [z8] $45,000. And that's Hugo's basis, too. [z9] The bank can elect to treat it [z10] as sold, and then it counts at full value, but the trust is taxed on the gain.

## The finished work (recap)

```screen
# The whole year, __@ti1 step by step__
recap
- @r1 :book-open: Accounting income | @r1b $186,000, so __@r1c* Fern's is required__
- @r2 :gauge: DNI | @r2b $180,000, after __@r2c* both fees__
- @r3 :user-round: Fern goes first | @r3b Taxed on __@r3c* $108,000__
- @r4 :store: Hugo gets the rest | @r4b Taxed on __@r4c* $54,000__
- @r5 :landmark: The trust | @r5b Taxed on __@r5c* $39,900__
--- @sl
# Two easy ways __@sl1=yellow to get it wrong__
list numbers
- @l1 Splitting DNI __@l1b=yellow by the size of both checks__ ;; Fern's is required, so she goes first
- @l2 Deducting __@l2b=yellow the whole $180,000__ ;; $18,000 of it is tax-exempt
```

So here's the finished work, [ti1] step by step. [r1] Accounting income is [r1b] $186,000, and it's enough to make [r1c] all of Fern's check required income. [r2] DNI is [r2b] $180,000, because [r2c] both fees come off. [r3] Fern goes first, [r3b] and she's taxed on [r3c] $108,000. [r4] Hugo gets what's left, [r4b] and he's taxed on [r4c] $54,000. [r5] The trust kept the gain, [r5b] and it's taxed on [r5c] $39,900. [sl] There are two easy ways [sl1] to get this wrong. [l1] One is to split DNI [l1b] by the size of the two checks. You only do that inside the second tier. [l2] The other is to deduct [l2b] the whole $180,000, and forget that some of it is tax-exempt.

## Where to go next (outro)

[links] So when a trust pays two people, ask who had to be paid. [next] In the next video, we'll leave trusts, and look at a museum that wants to be tax-exempt. We'll see how to win an exemption, and what can take it away.
