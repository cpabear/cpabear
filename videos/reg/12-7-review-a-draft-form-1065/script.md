---
number: 12.7
title: Review a draft // Form 1065
subtitle: One ledger, one agreement, and seven mistakes
bear: laptop
voice: Reece
spoken: shine
links: General Partnership: the chapter, its practice questions, and a simulation
---

## One draft, and three more returns (hook)

```screen
# To review a return, check it __@ti1 against the papers__
[left 38]
image tax-return 1:1 w=480
[right]
big @a1 Form 1065 is a partnership's tax return
list plain
- @a2 One person __@a2b drafts__ it
- @a3 Another person __@a3b* reviews__ it
text @a4 For each amount: // __@a4b* which paper does it come from?__
--- @cp
# One mistake is __@ti2=yellow copied three times__
cards h=240
- @c1 ![form] __@c1+0.2 The draft__ ;; One line // is __@c1b=yellow wrong__
- @c2 ![three-folders] __@c2+0.2 Three K-1s__ ;; One for // __@c2b each partner__
- @c3 ![laptop] __@c3+0.2 Their own returns__ ;; Each one // __@c3b copies the K-1__
```

When you review a draft Form 1065, you [ti1] check it against the papers behind it. [a1] The form is a partnership's tax return. [a2] One person [a2b] drafts it, [a3] and another person [a3b] reviews it. [a4] For each amount, the reviewer asks [a4b] which paper it comes from. [cp] And that matters. [c1] Say that [c1b] one line of the draft is wrong. [c2] It goes onto a K-1 for [c2b] each partner. [c3] And each partner [c3b] copies the K-1 onto their own return. So with three partners, one mistake is [ti2] copied three times. [title] In this video, we'll review the return of a company that makes bamboo chairs. We'll see [plan] where we'll end up, and find out [paid] what each partner was paid. Then we'll see [page1] what leaves page 1, and work out [total] the new total, [se] self-employment income, and [k1] three K-1s. We'll [message] run the software again, and [trace] trace every number back.

## Where we will end up (plan)

```screen
# Sloth Bear Chairs LP has __@ti1 three partners__
cards h=250
- @dot ![bamboo-chairs] __@dot+0.2 Dottie, 40%__ ;; General partner. // __@dot2 Makes the chairs__
- @mar ![chair-shop] __@mar+0.2 Marvin, 40%__ ;; General partner. // __@mar2 Runs the shop__
- @per ![hammock] __@per+0.2 Rufus, 20%__ ;; Limited partner. // Put in __@per2 $200,000__
--- @fin
# Here is __@ti2 where we end up__
table Form 1065 for 2026 | Draft | Correct
- @e1 Line 23, ordinary business income | $100,000 | ((@e1b $160,000))
- @e2 Line 4a, guaranteed payments for services | 90,000 | ((@e2b 60,000))
- @e3 Line 4b, guaranteed payments for capital | 0 | ((@e3b 10,000))
- @e4 Line 14a, self-employment income | 190,000 | ((@e4b 188,000))
text @e5 Seven mistakes, and the software // noticed __@e5b=yellow* only one__
--- @ord
# Each step __@ti3 feeds the next one__
list numbers
- @o1 __@o1b What the partners were paid__ ;; It changes page 1
- @o2 __@o2b Page 1__ ;; It gives the total
- @o3 __@o3b Self-employment income__ ;; It starts from that total
- @o4 __@o4b The K-1s__ ;; They split all of it
```

Sloth Bear Chairs is a limited partnership with [ti1] three partners. [dot] Dottie [dot2] makes the chairs, [mar] and Marvin [mar2] runs the shop. They're the general partners, with 40% each. [per] Rufus is a limited partner, with 20%. He put in [per2] $200,000, and he doesn't work there. [fin] Somebody drafted the return for 2026, and here's [ti2] where we'll end up. [e1] The ordinary income of the business goes from 100,000 [e1b] up to $160,000. [e2] Guaranteed payments are what a partner is owed even without a profit. For services, they go from 90,000 [e2b] down to 60,000. [e3] For the use of a partner's money, they go from zero [e3b] to 10,000. [e4] And self-employment income goes from 190,000 [e4b] to 188,000. [e5] Behind all that are seven mistakes, and the software noticed [e5b] only one. [ord] We'll fix them in an order where each step [ti3] feeds the next one. [o1] What [o1b] the partners were paid changes page 1. [o2] [o2b] Page 1 gives us the total. [o3] [o3b] Self-employment income starts from that total. [o4] And [o4b] the K-1s split all of it, so they come last.

## What was each partner paid? (paid)

```screen
# The ledger says __@ti1 who got money__
doc General ledger, 2026 ;; Sloth Bear Chairs LP
- @l1 Marvin, 12 payments of $5,000 | __@l1b $60,000__
- @l2 Dottie, 12 payments of $2,500 | __@l2b 30,000__
- @l3 Rufus, "interest" | __@l3b 10,000__
text @l4 The draft has the first two as guaranteed payments, // and the last one __@l4b=yellow as interest__
--- @ag
# The agreement says __@ti2 what each payment is__
doc Partnership agreement ;; Payments to partners
- @g1 Marvin, for running the shop, // __@g1c with or without a profit__ | __@g1b $5,000 a month__
- @g2 Dottie, __@g2b=yellow as an advance // on her share of the profit__ | $2,500 a month
- @g3 Rufus, on his $200,000, // __@g3c* with or without a profit__ | __@g3b 5% a year__
--- @qq
# Is it __@ti3* owed without a profit__?
table The payment | Owed? | So it is
- @q1 Marvin's $60,000 | Yes | __@q1b Guaranteed, for services__
- @q2 Dottie's $30,000 | __@q2a=yellow No__ | __@q2b* A distribution__
- @q3 Rufus's $10,000 | Yes | __@q3b Guaranteed, for capital__
text @q4 The name in the ledger __@q4b=yellow* does not decide__
--- @ln
# So the money __@ti4 changes lines__
table Page 1 | Draft | Correct
- @n1 Line 10, guaranteed payments | $90,000 | ((@n1b $70,000))
- @n2 Line 15, interest | 10,000 | ((@n2b 0))
- (total) @n3 Deducted | $100,000 | ((@n3b $70,000))
text @n4 So the income on page 1 goes __@n4b* up by $30,000__
```

Start with the partners. The ledger says [ti1] who got money. [l1] Marvin had 12 payments, [l1b] $60,000 in all. [l2] Dottie had 12 as well, [l2b] 30,000. [l3] And Rufus got [l3b] 10,000, which the ledger calls interest. [l4] The draft deducts the first two as guaranteed payments, and the last one [l4b] as interest. [ag] Is that right? The ledger can't tell you, so open the partnership agreement. It says [ti2] what each payment is. [g1] Marvin gets [g1b] $5,000 a month for running the shop, [g1c] with or without a profit. [g2] Dottie's 2,500 a month is [g2b] an advance. It comes out of her own share of the profit. [g3] And Rufus gets [g3b] 5% a year on the $200,000 that he put in, [g3c] with or without a profit. [qq] So ask one question about each payment: is it [ti3] owed without a profit? [q1] Marvin's is, so it's [q1b] a guaranteed payment, for his services. [q2] Dottie's [q2a] isn't. She just got some of her profit early, and that's [q2b] a distribution. [q3] Rufus's is owed, too. He isn't a lender. He's a partner, so this is [q3b] a guaranteed payment for the use of his capital. [q4] The name in the ledger [q4b] doesn't decide it. [ln] So the money [ti4] changes lines. [n1] Marvin's pay and Rufus's make guaranteed payments of [n1b] $70,000. [n2] Interest goes down [n2b] to zero. [n3] That's [n3b] 70,000 to deduct, and not 100,000. [n4] So the income on page 1 goes [n4b] up by $30,000.

## What leaves page 1 (page1)

```screen
# Each amount has __@ti0 one right place__
buckets h=230
- @a1 ![form] Page 1
  - @a1 Taxed __@a1b the same way__ // for every partner
- @a2 ![three-folders] Schedule K
  - @a2 Has a rate or a limit // __@a2b* of its own__
  - @a3 Or __@a3b nobody__ can deduct it
--- @ln7
# Line 7 has __@ti1 two kinds of income__
stack @s0 max=20000 Line 7, other income: $20,000
- @s1 green 5000 __@s1b $5,000__ ;; Scrap bamboo: // it stays
- @s2 (hatch) 15000 __@s2b=yellow $15,000__ ;; Dividends: // they leave
text @s3 Dividends can have __@s3b* a tax rate of their own__, // so they go on Schedule K, line 6
--- @saw
# The software had __@ti2 one message__
[left 38]
image bamboo-saw 1:1 w=500
[right]
big @m0 "Form 4562 has $40,000 of Section 179. // __@m0b=line Schedule K has none.__"
list plain
- @m1 The partnership bought a saw, // and deducted __@m1b all of it at once__
- @m2 The draft has it on page 1, // __@m2b=yellow with the depreciation__
- @m3 But each partner has // __@m3b* limits of their own__
--- @dep
# Only __@ti3 the regular depreciation__ stays
stack @d0 max=70000 Line 16, depreciation: $70,000
- @d1 green 30000 __@d1b $30,000__ ;; Regular depreciation: // it stays
- @d2 (hatch) 40000 __@d2b=yellow $40,000__ ;; The saw: // Schedule K, line 12
--- @oth
# And __@ti4=yellow no message__ about line 21
table Line 21, other deductions | Amount | Where it goes
- @h1 Shipping, power, and phones | $45,000 | __@h1b Page 1__
- @h2 A gift to an animal shelter | 2,000 | __@h2b Schedule K, line 13a__
- @h3 Insurance on Marvin's life | 3,000 | __@h3b* Schedule K, line 18c__
--- @lif
# Why does __@ti5 nobody deduct__ the insurance?
[left 38]
image insurance 1:1 w=480
[right]
big @i01 If Marvin dies, // __@i01b the partnership__ gets the money
list plain
- @i02 That money is usually __@i02b tax free__
- @i03 So its cost is __@i03b=yellow* not a deduction__
- @i04 But it does __@i04b lower each partner's basis__
```

Next is page 1, where each amount has [ti0] one right place. [a1] Page 1 is only for what's taxed [a1b] the same way for every partner. [a2] What has a rate or a limit [a2b] of its own goes on Schedule K, [a3] and so does a cost that [a3b] nobody can deduct. [ln7] [s0] Line 7 has $20,000 of other income, and it's [ti1] two kinds. [s1] [s1b] 5,000 came from selling scrap bamboo. That's the business, so it stays. [s2] But [s2b] 15,000 is dividends on stock. [s3] Dividends can have [s3b] a tax rate of their own, so they go on line 6 of Schedule K. [saw] And here's [ti2] the software's only message. [m0] One form has $40,000 of Section 179, and [m0b] Schedule K has none. What is that? [m1] The partnership bought a new saw, and chose to deduct [m1b] all of it at once. [m2] The draft has it on page 1, [m2b] with the depreciation. [m3] But each partner has [m3b] limits of their own for Section 179, so each one has to see it separately. [dep] [d0] So take the 70,000 of depreciation apart. [d1] [d1b] 30,000 is [ti3] the regular depreciation, and that stays. [d2] The saw's [d2b] 40,000 goes to line 12 of Schedule K. [oth] Now look at line 21, because there was [ti4] no message about it. [h1] Most of it, 45,000, [h1b] is fine where it is. [h2] But 2,000 was a gift to an animal shelter. Each partner deducts their own share of that, so it goes [h2b] on line 13a. [h3] And 3,000 was for insurance on Marvin's life. That goes [h3b] on line 18c, with the costs that nobody can deduct. [lif] Why [ti5] nobody? [i01] If Marvin dies, [i01b] the partnership gets the money. [i02] That money is usually [i02b] tax free, [i03] so what it costs [i03b] isn't a deduction. [i04] It's on the list because it still [i04b] lowers each partner's basis.

## The new total (total)

```screen
# Page 1 again, __@ti1 from the top__
table Page 1, corrected | Amount
- @p1 Chairs sold, and scrap bamboo | __@p1b $805,000__
- @p2 Bamboo, wages, and rent | __@p2b (500,000)__
- @p3 Guaranteed payments | __@p3b (70,000)__
- @p4 Regular depreciation | __@p4b (30,000)__
- @p5 Shipping, power, and phones | __@p5b (45,000)__
- (total) @p6 Line 23, ordinary business income | ((@p6b $160,000))
--- @br
# What did __@ti2 each fix__ do?
bridge h=460 $
- @b0 (start) The draft | 100000
- @b1 Dividends | ((@b1b=black -15000))
- @b2 Dottie's // advance | ((@b2b +30000))
- @b3 The saw | ((@b3b +40000))
- @b4 The gift and // the insurance | ((@b4b +5000))
- @b5 (total) Correct | ((@b5b 160000))
--- @wi
# What if Dottie's pay were __@ti3 owed without a profit__?
table Income and pay | An advance | Owed anyway | Change
- @w1 Dottie | $64,000 | __@w1b $82,000__ | +$18,000
- @w2 Marvin | 124,000 | 112,000 | __@w2b -12,000__
- @w3 Rufus | 42,000 | 36,000 | __@w3b -6,000__
- (total) @w4 Together | $230,000 | __@w4b* $230,000__ | $0
text @w5 A few words in the agreement move income // __@w5b* from partner to partner__
```

Now do [ti1] page 1 again, from the top. [p1] Chairs and scrap brought in [p1b] $805,000. [p2] Take off [p2b] 500,000 for bamboo, wages, and rent. [p3] Take off [p3b] the guaranteed payments, [p4] [p4b] the regular depreciation, [p5] and [p5b] shipping, power, and phones. [p6] Ordinary business income is [p6b] $160,000. [br] Now check it. What did [ti2] each fix do to the draft? [b0] It started at 100,000. [b1] The dividends took off [b1b] 15,000. [b2] Dottie's advance put back [b2b] 30,000, [b3] and the saw put back [b3b] 40,000. [b4] The gift and the insurance put back [b4b] 5,000 together. [b5] And that's [b5b] 160,000 again. [wi] Now change one fact. What if the agreement said that Dottie's pay was [ti3] owed without a profit? Then page 1 would deduct it. [w1] Dottie would have a smaller share of the income, plus the pay. That's [w1b] $82,000, and not 64,000. [w2] Marvin would have [w2b] 12,000 less, [w3] and Rufus [w3b] 6,000 less. [w4] Together, it's still [w4b] 230,000. [w5] So a few words in the agreement move income [w5b] from partner to partner.

## The self-employment line (se)

```screen
# The draft put __@ti1=yellow everything__ on line 14a
eq @z0 $100,000 + $90,000 | @z1 = __@z1b=yellow $190,000__
table What counts for the tax? | Share of income | Pay for services
- @f1 Dottie and Marvin, general partners | __@f1a Yes__ | __@f1b Yes__
- @f2 Rufus, a limited partner | __@f2a=yellow* No__ | __@f2b Yes__
--- @cu
# So Rufus's share __@ti2 comes out__
stack @u0 max=160000 Ordinary business income: $160,000
- @u1 green 64000 __@u1b $64,000__ ;; Dottie, 40%
- @u2 green 64000 __@u2b $64,000__ ;; Marvin, 40%
- @u3 (hatch) 32000 __@u3b=yellow $32,000__ ;; Rufus, 20%
eq @u4 $128,000 + $60,000 for Marvin's work | @u5 = ((@u5b $188,000))
text @u6 Rufus's $10,000 is for __@u6b=yellow his money, and not for work__
--- @al
# The draft was __@ti3=yellow almost right, by accident__
bridge h=460 $
- @v0 (start) The draft | 190000
- @v1 The new total | ((@v1b +60000))
- @v2 Dottie's // advance | ((@v2b=black -30000))
- @v3 Rufus's // share | ((@v3b=black -32000))
- @v4 (total) Correct | ((@v4b 188000))
```

Next is line 14a, self-employment income. [z0] The draft added the old total to all of the pay, [z1] and got [z1b] $190,000. So it put [ti1] everything in. But who pays this tax? [f1] For general partners like Dottie and Marvin, [f1a] their share of the income counts, [f1b] and so does pay for their work. [f2] For a limited partner like Rufus, the share of income generally [f2a] doesn't count. [f2b] Only pay for work would. [cu] [u0] So take the new total, 160,000. [u1] Keep [u1b] Dottie's 64,000 [u2] and [u2b] Marvin's. [u3] Rufus's [u3b] 32,000 [ti2] comes out. [u4] That leaves 128,000. Add Marvin's 60,000, [u5] and the line is [u5b] $188,000. [u6] Rufus's $10,000 isn't in there, because it's for [u6b] his money, and not for work. [al] So the draft was [ti3] almost right, by accident. [v0] It started at 190,000. [v1] The total was [v1b] 60,000 too low. [v2] But Dottie's [v2b] 30,000 was in there, [v3] and so was [v3b] Rufus's 32,000. [v4] The mistakes nearly canceled out, [v4b] so if a number looks about right, that doesn't prove anything.

## Three partners, three K-1s (k1)

```screen
# Now split it into __@ti1 three K-1s__
table Schedule K | Total | Dottie | Marvin | Rufus
- @k1 Ordinary business income | $160,000 | __@k1a $64,000__ | $64,000 | __@k1b $32,000__
- @k2 Pay for services | 60,000 | 0 | __@k2b 60,000__ | 0
- @k3 Pay for capital | 10,000 | 0 | 0 | __@k3b 10,000__
- @k4 Line 14a, self-employment | ((@k4b 188,000)) | __@k4c 64,000__ | __@k4d 124,000__ | __@k4e 0__
--- @ot
# The rest goes __@ti2 40, 40, and 20%__
table Schedule K | Total | Dottie | Marvin | Rufus
- @x1 Dividends | $15,000 | __@x1b $6,000__ | $6,000 | __@x1c $3,000__
- @x2 Section 179 | 40,000 | __@x2b 16,000__ | 16,000 | __@x2c 8,000__
- @x3 Gift | 2,000 | __@x3b 800__ | 800 | 400
- @x4 Life insurance | 3,000 | __@x4b 1,200__ | 1,200 | 600
--- @di
# And __@ti3 the cash__ goes that way, too
eq @x5 $100,000 in December | @x5a + $30,000 early | @x5c = ((@x5d $130,000))
stack @x6 max=52000 Dottie's 40% of it: $52,000
- @x6a green 30000 __@x6b $30,000__ ;; Early, each month
- @x6e gray 22000 __@x6c* $22,000__ ;; Her check // in December
```

Now that the totals are right, split them into [ti1] three K-1s. [k1] The ordinary income goes by the partners' shares: [k1a] 64,000 for Dottie and for Marvin, and [k1b] 32,000 for Rufus. [k2] The pay for services is [k2b] Marvin's alone. [k3] The pay for capital is [k3b] Rufus's alone. [k4] For self-employment, Dottie has [k4c] 64,000, Marvin has [k4d] 124,000, and Rufus has [k4e] none. Add them up, and it's [k4b] $188,000, the same as line 14a. [ot] The rest goes [ti2] 40, 40, and 20%. [x1] Of the dividends, Dottie and Marvin get [x1b] 6,000 each, and Rufus gets [x1c] 3,000. [x2] For the saw, it's [x2b] 16,000 each, and [x2c] 8,000. [x3] The gift [x3b] [x4] and the life insurance [x4b] go the same way. [di] And so does [ti3] the cash. [x5] The partners got 100,000 in December. [x5a] Add Dottie's advance, [x5c] and it's [x5d] $130,000. [x6] Her 40% is $52,000. [x6a] She'd had [x6b] 30,000 of that early, [x6e] so her December check was only [x6c] 22,000. That's what an advance means.

## Run the software again (message)

```screen
# The old message is gone, and there is __@ti1 a new one__
[left 38]
image old-computer 1:1 w=460
[right]
big @r1 "Rufus's K-1 has // __@r1b=line nothing in box 14__"
list plain
- @r1c Box 14 is for // __@r1d self-employment income__
--- @mis
# Is that __@ti3 a mistake__?
[left 38]
image hammock 1:1 w=480
[right]
big @r2 __@r2b* No__
list plain
- @r3 He is __@r3b a limited partner__
- @r4 His pay is __@r4b for his money__
text @r5 The right answer can bring // __@r5b=yellow a new message__
--- @nt
# Leave the number, and __@ti2* write a note__
[left 38]
image workpaper-review-notes 1:1 w=480
[right]
list plain
- @t1 What did you __@t1b find__?
- @t2 Which __@t2b paper__ says so?
text @t3 Never type in a number // just to __@t3b=yellow* make a message go away__
```

Now run the software again. The message about the saw is gone, but there's [ti1] a new one. [r1] Rufus's K-1 has [r1b] nothing in box 14. [r1c] That's the box for [r1d] self-employment income. [mis] Is that [ti3] a mistake? [r2] [r2b] No. [r3] He's [r3b] a limited partner, [r4] and his pay is [r4b] for his money. [r5] So the right answer can bring [r5b] a new message. The software only saw an empty box. [nt] So leave the number alone, and [ti2] write a note. [t1] Say what you [t1b] found, [t2] and which [t2b] paper says so. Here, it's the partnership agreement. [t3] And never type in a number just to [t3b] make a message go away.

## Trace each number back (trace)

```screen
# Here is __@ti1 the finished return__
table Line | Correct | Where it comes from
- @y1 23, ordinary business income | $160,000 | __@y1b The ledger__, account by account
- @y2 4a, pay for services | 60,000 | __@y2b The agreement__, for Marvin
- @y3 4b, pay for capital | 10,000 | __@y3b The agreement__, for Rufus
- @y4 14a, self-employment income | 188,000 | __@y4b The general partners'__ K-1s
- @y5 19a, distributions | 130,000 | The ledger, and __@y5b Dottie's advance__
--- @fo
# And the four that __@ti2 left page 1__
table Line | Correct | Where it comes from
- @j1 6, dividends | $15,000 | __@j1b The broker's__ statement
- @j2 12, Section 179 | 40,000 | __@j2b The invoice__ for the saw
- @j3 13a, gifts | 2,000 | __@j3b The shelter's__ receipt
- @j4 18c, not deductible | 3,000 | __@j4b The insurance policy__
text @j5 The software saw one mistake. __@j5b* The papers showed all seven__
```

Here's [ti1] the finished return, and each number goes back to something. [y1] The 160,000 comes from [y1b] the ledger, one account at a time. [y2] Marvin's pay comes from [y2b] the agreement, [y3] and so does [y3b] Rufus's. [y4] The 188,000 comes from the K-1s of [y4b] the two general partners. [y5] And the distributions come from the ledger, plus [y5b] Dottie's advance. [fo] And here are the four that [ti2] left page 1. [j1] The dividends, 15,000, are on [j1b] the broker's statement. [j2] The saw, 40,000, is on [j2b] its invoice. [j3] The gift of 2,000 has [j3b] a receipt from the shelter. [j4] And for the last 3,000, [j4b] the insurance policy says who gets the money. [j5] The software saw one of the seven mistakes. [j5b] The papers showed all of them.

## A review, step by step (recap)

```screen
# A review, __@ti9 step by step__
recap
- @i1 :file-text: The agreement | Owed without a profit? __@i1b* A guaranteed payment__
- @i2 :tag: The name | An "interest" payment __@i2b=yellow* can be a partner's pay__
- @i3 :list: Page 1 | Only what is __@i3b* the same for every partner__
- @i4 :hard-hat: Line 14a | Not a limited partner's __@i4b=yellow* share of the income__
- @i5 :sigma: The K-1s | They __@i5b* add up to Schedule K__
- @i6 :message-square-warning: A message | It is a question, and __@i6b* a paper answers it__
```

So that's a review, [ti9] step by step. [i1] Open the agreement first. What's owed without a profit is [i1b] a guaranteed payment. [i2] Don't trust a name, because what the ledger calls interest [i2b] can be a partner's pay. [i3] On page 1, keep only what's [i3b] the same for every partner. [i4] On line 14a, leave out a limited partner's [i4b] share of the income. [i5] Check that the K-1s [i5b] add up to Schedule K. [i6] And when the software asks you something, find [i6b] the paper that answers it.

## Where to go next (outro)

[links] So start with the papers, and not with the messages. You'll find what the software can't see. [next] In the next video, we'll review the return of a print shop. That draft has eight messages, and we'll find the papers that answer them. [date] See you there.
