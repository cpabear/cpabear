---
number: 7.8
title: Review a partner's // basis schedule
subtitle: Two numbers on a K-1 can tell you if it is wrong
bear: lantern
voice: Tegan
spoken: shine
links: Review Exercise: Basis Schedules: the chapter, its practice questions, and a simulation
---

## Two papers about one partner (hook)

```screen
# A partner's basis __@ti1 decides two things__
buckets h=230
- @b1 ![share-drop] Her losses
  - @b1a How much she can __@b1b* deduct__
- @b2 ![cash] Her cash
  - @b2a How much she can take out __@b2b* tax-free__
text @b3 A __@b3b* basis schedule__ keeps track of it, year after year
--- @fa
# Faye's schedule __@fa1 needs a review__
[left 38]
image civic-league 1:1 w=480
[right]
big @f0 Birch Partners is __@f0b a tree farm__
list plain
- @f1 Faye is one of __@f1b four equal partners__
- @f2 Your staff has drafted // her basis schedule __@f2b for 2026__
- @f3 You have to __@f3b check it__
--- @pa
# Do these two papers __@pa1 agree__?
[left]
doc Schedule K-1 ;; Birch Partners, for Faye, 2026
- @h1 Ordinary income | $20,000
- @k3 __@k3b Item L__, her capital | $27,000
- @k2 __@k2b Item K1__, her share of the debt | $45,000
[right]
doc Draft basis schedule ;; Faye, 2026
- @h2 Start of year | $110,000
- @h2 Changes | (3,000)
- @k1 End of year | ((@k1b=black $107,000))
```

A partner's basis is what she has invested in the partnership, as the tax law counts it. It [ti1] decides two things: [b1] [b1a] how much of a loss she can [b1b] deduct, [b2] [b2a] and how much cash she can take out [b2b] tax-free. [b3] A [b3b] basis schedule keeps track of it, year after year. And today, you're going to [fa] [fa1] review one. [f0] Birch Partners is [f0b] a tree farm, [f1] and Faye is one of its [f1b] four equal partners. [f2] Somebody on your staff has drafted her basis schedule [f2b] for 2026, [f3] and you have to [f3b] check it. [pa] You have two papers in front of you. [h1] One is her Schedule K-1, which Birch prepared. [h2] The other is the draft. [k1] It says that she ends the year with a basis of [k1b] $107,000. Is that right? [pa1] You don't know yet. But there's one number [k3] [k3b] here, [k2] and another one [k2b] here, and together, they can tell you in about ten seconds. [title] In this video, we'll [test] run that test, and [match] match the two papers line by line. We'll find mistakes in [pay] her pay, [lot] a piece of land, and [debt] a loan. Then we'll [fix] fix the draft, and see [order] what happens when basis runs out, [kind] how the K-1 itself can be wrong, and [fail] when the test is supposed to fail.

## The ten-second test (test)

```screen
# Her basis __@tp1* has two parts__
buckets h=230
- @c1 ![coins] __@c1b* Her capital__
  - @c2 What she put in, plus her income, // less what she took out
  - @c3 On the K-1: __@c3b item L__
- @d1 ![partners-share-the-load] __@d1b* Her share of the debt__
  - @d2 Her part of what // Birch Partners owes
  - @d3 On the K-1: __@d3b item K1__
--- @ja
# January 1: __@ja1 the two papers agree__
[left 38]
image notes-check 1:1 w=480
[right]
eq @t1 $50,000 | @t2 + $60,000 | @t3 = ((@t3b $110,000))
list plain
- @t4 The draft starts at __@t4b $110,000__, too
- @t5 So __@t5b last year's work is fine__
--- @de
# December 31: __@de1=yellow the draft is too high__
stack max=107000 What the K-1 supports: __@u3b $72,000__
- @u1 gray 27000 __@u1b $27,000__ ;; Her capital
- @u2 gray 45000 __@u2b $45,000__ ;; Her share of the debt
stack max=107000 What the draft says: __@u4b $107,000__
- @u4 gray 72000 $72,000 ;; What it should be
- @u5 (hatch) 35000 __@u5b=yellow* $35,000__ ;; Too high
```

Here's the test. [tp1] Her basis has two parts. [c1] The first is [c1b] her capital. [c2] That's what she put in, plus her share of the income, less what she took out. [c3] On the K-1, it's in [c3b] item L. [d1] The second part is [d1b] her share of the debt. [d2] That's her part of whatever Birch owes, [d3] and it's in [d3b] item K1. So you add the two together. [ja] Start with January 1. [t1] She had $50,000 of capital, [t2] and $60,000 of debt. [t3] That's [t3b] $110,000. [t4] The draft starts at [t4b] the same number, [ja1] so the two papers agree. [t5] That means [t5b] last year's work is fine. [de] Now do the same for December 31. [u1] Her capital is [u1b] $27,000, [u2] and her share of the debt is [u2b] $45,000. So her basis should be [u3b] $72,000. [u4] But the draft says [u4b] $107,000. [de1] It's too high, [u5] by [u5b] $35,000. So something went wrong in this year's lines.

## Match every line (match)

```screen
# Draw a line from __@ma1 every K-1 item__ to the draft
svg h=590
<text x="0" y="36" font-weight="500">Faye's K-1</text><text x="980" y="36" font-weight="500">The draft</text>
<path d="M0 62H580M980 62H1540" stroke="var(--text)" stroke-width="2" />
<g data-at="m1"><text x="0" y="120">Box 1, income</text><text x="580" y="120" text-anchor="end">$20,000</text><text x="980" y="120">Income</text><text x="1540" y="120" text-anchor="end">$20,000</text></g>
<g data-at="n1!" data-fx="fade"><path d="M620 106H940" stroke="var(--text)" stroke-width="3" fill="none" /></g>
<g data-at="m2"><text x="0" y="200">Box 19, cash</text><text x="580" y="200" text-anchor="end">$25,000</text><text x="980" y="200">Cash</text><text x="1540" y="200" text-anchor="end">(25,000)</text></g>
<g data-at="n2!" data-fx="fade"><path d="M620 186H940" stroke="var(--text)" stroke-width="3" fill="none" /></g>
<g data-at="m3"><text x="0" y="280">Box 4a, her pay</text><text x="580" y="280" text-anchor="end">$18,000</text><text x="980" y="280" hl="n3b=yellow">Her pay</text><text x="1540" y="280" text-anchor="end">18,000</text></g>
<g data-at="n3!" data-fx="fade"><path d="M620 266H940" stroke="var(--text)" stroke-width="3" fill="none" /></g>
<g data-at="m4"><text x="0" y="360">Box 19, a lot</text><text x="580" y="360" text-anchor="end" ring="m4b">$10,000</text><text x="980" y="360">A lot</text><text x="1540" y="360" text-anchor="end" ring="n4b=black">(16,000)</text></g>
<g data-at="n4!" data-fx="fade"><path d="M620 346H940" stroke="var(--green)" stroke-width="5" stroke-dasharray="14 12" fill="none" /></g>
<g data-at="m5"><text x="0" y="440">Box 13, gift to charity</text><text x="580" y="440" text-anchor="end">$8,000</text></g>
<g data-at="n5!" data-fx="fade"><path d="M620 426H940" stroke="var(--green)" stroke-width="5" stroke-dasharray="14 12" fill="none" /><text x="980" y="440" hl="n5b=yellow">Nothing</text></g>
<g data-at="m6"><text x="0" y="520">Box 19, less debt</text><text x="580" y="520" text-anchor="end">$15,000</text></g>
<g data-at="n6!" data-fx="fade"><path d="M620 506H940" stroke="var(--green)" stroke-width="5" stroke-dasharray="14 12" fill="none" /><text x="980" y="520" hl="n6b=yellow">Nothing</text></g>
text @cn Three lines don't match, but there are __@cn1* four mistakes__
```

To find it, go down the K-1, and draw a line from [ma1] every item to the draft. [m1] Her share of the income [n1] agrees. [m2] So does [n2] the cash that she took out. [m3] Birch pays her $18,000 to run the office, [n3] and that's on both sides. But keep an eye [n3b] on that one. [m4] She also got a small lot. On the K-1, it's [m4b] $10,000, [n4] and on the draft, it's [n4b] $16,000. [m5] Her share of a gift to charity is $8,000, [n5] and across from it, [n5b] there's nothing. [m6] And her share of the debt went down by $15,000. [n6] There's [n6b] nothing for that, either. [cn] So three lines don't match. But there are [cn1] four mistakes, and the fourth one is on a line that did.

## Her pay (pay)

```screen
# Her pay is called __@gp1* a guaranteed payment__
[left 38]
image salary-or-draw 1:1 w=470
[right]
big @g0 $18,000 a year, __@g0b for her work__
list plain
- @g1 She gets it __@g1b whatever the profit is__
- @g2 Birch Partners __@g2b deducts it__, // the way it would deduct wages
--- @in
# It came out __@in1 before anybody got a share__
table Birch Partners' income | Amount
- @p1 Before Faye's pay | $98,000
- @p2 Faye's pay | (18,000)
- (total) @p3 Shared by four partners | ((@p3b=black $80,000))
- @p4 __@p4a Faye's quarter__, in box 1 | ((@p4b $20,000))
--- @tw
# Her pay __@tw1* is income, but not basis__
buckets h=220
- @q1 ![tax-return] __@q1b Her tax return__
  - @q2 $18,000 of __@q2b ordinary income__
- @q3 ![ledger] __@q3b Her basis__
  - @q4 __@q4b=yellow* No change__
  - @q5 None of it stayed in Birch Partners
text @q6 So __@q6b take $18,000 out__ of the draft
```

Start with her pay. When a partnership pays a partner for her work, [gp1] it's called a guaranteed payment. [g0] Faye gets $18,000 a year [g0b] for running the office, [g1] and she gets it [g1b] whatever the profit is. [g2] Birch [g2b] deducts it, the way it would deduct wages. [in] Now look at what that does to the income. [p1] Birch made $98,000 before it paid her. [p2] Her pay [in1] came out first, [p3] and that left [p3b] $80,000 for the four partners to share. [p4] [p4a] Her quarter of that is [p4b] the $20,000 in box 1, and that's what goes into her basis. [tw] So what about the $18,000? [q1] On [q1b] her tax return, [q2] it's [q2b] ordinary income, and she pays tax on it. [q3] But in [q3b] her basis, [q4] it [q4b] changes nothing. [q5] Birch paid it to her, and she took it home, so none of it stayed in the partnership. [tw1] It's income, but it isn't basis. [q6] So [q6b] take it out of the draft. The two papers agreed on this line, and the line was still wrong.

## The lot (lot)

```screen
# Faye took home __@lo1 cash and a lot__
[left 38]
image forest-lot 1:1 w=480
[right]
doc Birch Partners' statement ;; Faye, 2026
- @o1 Cash | $25,000
- @o2 A lot, value today | ((@o2b=black $16,000))
- @o3 The lot, Birch Partners' basis | ((@o3b $10,000))
--- @le
# The lot leaves __@le1* at the partnership's basis__
stack max=16000 A lot that is worth $16,000
- @l1 green 10000 __@l1b $10,000__ ;; Comes out of her basis
- @l2 (hatch) 6000 __@l2b $6,000__ ;; A gain that nobody // has reported yet
list plain
- @l3 The $6,000 __@l3b never went into her basis__, so it can't come out
- @l4 The draft took __@l4b=yellow* $6,000 too much__ off
```

Next, the land. [lo1] Besides her cash, Faye took home a small lot. [o1] The cash is easy. It was $25,000, and the draft has it right. [o2] The lot is worth [o2b] $16,000, and that's what the draft took off. [o3] But Birch bought it years ago, and Birch's basis in it was only [o3b] $10,000. [le] When a partnership hands property to a partner, it leaves [le1] at the partnership's basis. [l1] So [l1b] $10,000 comes out of hers. Why not the rest? [l2] The other [l2b] $6,000 is a gain, and a partnership doesn't report a gain when it gives property to a partner. [l3] So that $6,000 [l3b] never went into her basis, and it can't come out now. [l4] The draft took [l4b] $6,000 too much off. So this mistake goes the other way. It made her basis too low.

## The debt and the gift (debt)

```screen
# Birch Partners __@de0 paid down its loan__
stack max=240000 January 1: it owes $240,000
- @d1 green 60000 __@d1b $60,000__ ;; Faye's quarter
- @d1 gray 180000 $180,000 ;; The other three
stack max=240000 December 31: it owes $180,000
- @d2 green 45000 __@d2b $45,000__ ;; Faye's quarter
- @d2 gray 135000 $135,000 ;; The other three
--- @le2
# Less debt counts __@le3* as cash to her__
[left 38]
image partners-share-the-load 1:1 w=480
[right]
eq @e1 $60,000 | @e1+0.5 - $45,000 | @e2 = ((@e2b $15,000))
list plain
- @e3 That part of the loan __@e3b was in her basis__
- @e4 She doesn't owe it anymore, // so __@e4b it comes out__
- @e5 On the K-1: __@e5b box 19, code D__
--- @ch
# The gift to charity __@ch1=yellow is not in box 1__
[left 38]
image street-collection 1:1 w=470
[right]
big @i1 Birch Partners gave __@i1b $32,000__
list plain
- @i2 Faye's quarter is __@i2b $8,000__, in box 13
- @i3 She deducts it __@i3b on her own return__
- @i4 So it comes __@i4b* out of her basis__, too
--- @ev
# Every line of the K-1 __@ev1 can change her basis__
table Lines that are easy to miss | Her basis
- @v1 Box 13: a gift to charity | __@v1b Goes down__
- @v2 Box 18: interest that is never taxed | __@v2b Goes up__
- @v3 Box 18: a fine that nobody can deduct | __@v3b Goes down__
- @v4 Box 19, code D: less debt | __@v4b Goes down__
```

The next one is easy to miss, because nobody sent her any money. [de0] Birch paid down its bank loan. [d1] In January, it owed $240,000, and Faye's quarter was [d1b] $60,000. [d2] By December, it owed $180,000, and her quarter was [d2b] $45,000. [le2] [e1] So her share of the debt fell, [e2] by [e2b] $15,000. The tax law [le3] treats that as cash that she received. [e3] Here's why. Her share of the loan [e3b] was part of her basis, as if she'd put in that money herself. [e4] Now there's less for her to owe, so that part of her basis [e4b] comes out. [e5] On the K-1, it's in [e5b] box 19, code D. [ch] The last mistake is the gift to charity. [i1] Birch gave [i1b] $32,000, [i2] and Faye's quarter is [i2b] $8,000. [ch1] It isn't in box 1, because [i3] each partner deducts it [i3b] on her own return. But the money has left Birch, [i4] so it comes [i4b] out of her basis, too. [ev] So never stop at box 1. [ev1] Every line can change her basis. [v1] A gift [v1b] lowers it. [v2] Interest that's never taxed [v2b] raises it, because Birch has the money. [v3] A fine that nobody can deduct [v3b] lowers it, because that money is gone. [v4] And so does [v4b] a smaller share of the debt.

## All four fixes (fix)

```screen
# Four fixes __@fx1 lead to $72,000__
bridge h=420 $
- @x0 (start) The draft | 107000
- @x1 Her pay | ((@x1b=black -18000))
- @x2 The lot | ((@x2b=black +6000))
- @x3 The gift | ((@x3b=black -8000))
- @x4 Less debt | ((@x4b=black -15000))
- @x5 (total) Her basis | ((@x5b 72000))
--- @do
# You're done when they __@do1* explain all of it__
[left 38]
image approval-seal 1:1 w=420
[right]
eq @y1 $18,000 + $8,000 + $15,000 | @y2 = $41,000
eq @y3 $41,000 | @y3+0.5 - $6,000 | @y4 = ((@y4b $35,000))
text @y5 If $5,000 were left, __@y5b=yellow something would still be wrong__
```

So put the four together. [x0] The draft was at $107,000. [x1] Take out her pay, [x1b] $18,000. [x2] Put back [x2b] $6,000 for the lot. [x3] Take off [x3b] $8,000 for the gift, [x4] and [x4b] $15,000 for the debt. [x5] And there it is, [x5b] $72,000, [fx1] the same number that we got from the K-1. [do] How do you know that you're done? [y1] Three of the mistakes made her basis too high, [y2] by $41,000 in all. [y3] The lot made it $6,000 too low, so it was hiding part of the others. [y4] Together, that's [y4b] $35,000, the whole difference. [do1] The fixes have to explain all of it. [y5] With $5,000 left over, [y5b] something would still be wrong.

## When basis runs out (order)

```screen
# What if Faye __@wi1 had a bad year__?
[left 38]
image frost 1:1 w=440
[right]
table Her 2026, with new numbers | Amount
- @a1 Basis, January 1 | $32,000
- @a2 Cash to her | $25,000
- @a3 Her share of the debt falls by | $15,000
- @a4 Her share of a loss | $12,000
--- @or
# The law uses up basis __@or1* in this order__
list numbers
- @r1 __@r1b Income__ ;; Everything that adds to basis
- @r2 __@r2b* Distributions__ ;; Cash first, then property
- @r3 __@r3b Expenses that nobody can deduct__ ;; Such as a fine
- @r4 __@r4b* Losses__ ;; Last, with whatever is left
--- @mo
# The money out __@mo1 is more than her basis__
stack max=40000 Money out: $40,000
- @s1 gray 25000 $25,000 ;; Cash
- @s2 gray 15000 $15,000 ;; Less debt
stack max=40000 Her basis: $32,000
- @s3 gray 32000 $32,000 ;; Used up
- @s4 green 8000 __@s4b* $8,000__ ;; Taxed as a gain
--- @on
# One missing line __@on1=yellow makes two mistakes__
table Faye's tax return | Draft, no debt line | Corrected
- @z1 Money out | $25,000 | $40,000
- @z2 Gain | __@z2a=yellow $0__ | __@z2b $8,000__
- @z3 Loss that she deducts | __@z3a=yellow $7,000__ | __@z3b $0__
- @z4 Loss that waits | $5,000 | __@z4b* $12,000__
```

Faye had plenty of basis, so none of this changed her tax. But what if she'd had [wi1] a bad year? [a1] Say that she starts it with only $32,000 of basis. [a2] She takes out the same $25,000 in cash, [a3] and her share of the debt falls by the same $15,000. [a4] And after a frost, her share of Birch's loss is $12,000. [or] Now [or1] the order matters. [r1] First, you add [r1b] the year's income, and anything else that raises her basis. [r2] Second, you take out [r2b] distributions, cash first, and then property. [r3] Third come [r3b] expenses that nobody can deduct. [r4] And [r4b] losses are last, so they get whatever's left. [mo] So the money goes out first. [s1] That's $25,000 of cash, [s2] and $15,000 of debt, which counts as cash. [s3] She has only $32,000 to cover it. [mo1] The money is more than her basis, [s4] so the last [s4b] $8,000 is taxed, usually as a capital gain. And nothing's left for the loss. [on] Now look at a draft that left out the debt. [z1] It has only $25,000 going out, [z2] so it shows [z2a] no gain, when there's [z2b] $8,000. [z3] And it deducts [z3a] $7,000 of the loss, when she can deduct [z3b] nothing. [z4] The whole [z4b] $12,000 waits until she has basis again. [on1] One missing line, and the tax return is wrong in two places.

## Is the K-1 itself right? (kind)

```screen
# The test __@ki1=yellow can't catch a wrong K-1__
[left 38]
image who-pays-if-it-fails 1:1 w=450
[right]
big @w0 So read __@w0b every loan that changed__
text @w1 If Birch Partners can't pay, // __@w1b* who has to__?
--- @wh
# The answer says __@wh1 whose basis it is in__
table Who has to pay the bank? | Whose basis the debt is in
- @g1 No partner: __@g1a* nonrecourse__ | __@g1b Shared like profits__
- @g2 The partners: __@g2a* recourse__ | __@g2b Shared like losses__
- @g3 One partner, who guaranteed it | __@g3b All that partner's__
- @g4 No one, and the lender is a partner | __@g4b All the lender's__
--- @sa
# The same loan, __@sa1 but Faye guarantees it__
stack max=180000 No partner has to pay: $180,000
- @j1 green 45000 __@j1b $45,000__ ;; Faye
- @j1 gray 135000 $135,000 ;; The other three
stack max=180000 Faye has to pay: $180,000
- @j2 green 180000 __@j2b $180,000__ ;; Faye
text @j3 The loan is the same size, and __@j3b* her basis is $135,000 higher__
```

Now, we used the K-1 to check the draft. [ki1] But the test can't catch a mistake in the K-1 itself. [w0] So go one step further, and read [w0b] every loan that changed during the year. Ask one question. [w1] If Birch can't pay the bank, [w1b] who has to? [wh] The answer says [wh1] whose basis the debt is in. [g1] If no partner has to pay, the loan is [g1a] nonrecourse, and the partners share it [g1b] the way they share profits. That's Birch's loan. [g2] If the partners have to pay it themselves, it's [g2a] recourse, and they usually share it [g2b] the way they share losses. [g3] If only one partner guaranteed it, and the others don't have to pay her back, [g3b] it's all hers. [g4] And if a partner lent the money, and no other partner has to pay it, [g4b] it's all the lender's. [sa] So take Birch's $180,000 loan. [j1] Today, a quarter of it is Faye's, [j1b] $45,000. [sa1] Now say that the bank asks for a guarantee, and she's the one who signs. [j2] The whole [j2b] $180,000 goes into her basis, and the other partners lose their shares. [j3] Birch owes the same amount, but her basis is [j3b] $135,000 higher.

## When the test should fail (fail)

```screen
# Cole bought in, so __@fl1 his numbers don't match__
[left 64]
table @fl0 Cole buys 20% of Den Partners | Amount
- @f1 Item L, the seller's old capital | $20,000
- @f2 Item K1, his share of the debt | 60,000
- (total) @f3 The test says | ((@f3b=black $80,000))
- @f4 __@f4a* What he paid__, with the debt | ((@f4b $200,000))
[right]
image handshake 1:1 w=400
--- @neg
# Capital can go below zero. __@ne1* Basis can't.__
table A partner with no debt | Capital | Basis
- @n1 Before | $30,000 | $30,000
- @n2 Her share of a loss | __@n2a (50,000)__ | @n2b __@n2c (30,000)__
- (total) @n3 After | ((@n3a=black ($20,000))) | @n3b ((@n3c $0))
text @n4 The other __@n4b $20,000 of the loss__ waits
--- @th
# Only __@th1 three good reasons__ for a difference
cards h=230
- @y1 ![inherited-partner-seat] __@y1b Bought or inherited__ ;; Basis starts at // the price or the value
- @y2 ![share-drop] __@y2b A big loss__ ;; Basis stops at zero
- @y3 ![jar-over] __@y3b A big payout__ ;; Basis stops at zero
```

Sometimes the test fails, and nothing's wrong. Take Cole, [fl0] who just bought 20% of Den Partners, a design studio. [f1] Item L starts with the seller's old capital, $20,000. [f2] His share of the debt is $60,000. [f3] So the test says [f3b] $80,000. [f4] But a buyer's basis starts with [f4a] what he paid, and with his share of the debt, that's [f4b] $200,000. [fl1] His two numbers will never match, and the same goes for somebody who inherits an interest. [neg] The second reason is a big loss. [n1] Say that a partner has $30,000 of capital, and $30,000 of basis. [n2] Her share of a loss is [n2a] $50,000. Capital takes all of it. [n2b] Her basis takes only [n2c] $30,000, because [ne1] basis can't go below zero. [n3] So her capital ends at [n3a] minus $20,000, [n3b] and her basis ends at [n3c] zero. [n4] The other [n4b] $20,000 of the loss waits. [th] So there are [th1] three good reasons for a difference. [y1] The partner [y1b] bought or inherited the interest. [y2] She had [y2b] a loss that was bigger than her basis. [y3] Or she had [y3b] a payout that was. If it isn't one of those three, look for a mistake.

## The whole review (recap)

```screen
# How to review a partner's basis
recap
- @v1 :timer: Test it | @v1b __@v1c* Item L plus item K1__
- @v2 :spline: Match every line | @v2b From __@v2c* the K-1 to the draft__
- @v3 :search: Question what agrees | @v3b Her pay __@v3c* is not basis__
- @v4 :sigma: Add up the fixes | @v4b They __@v4c* explain all of it__
- @v5 :list-ordered: Keep the order | @v5b Distributions first, __@v5c* losses last__
- @v6 :landmark: Read the loans | @v6b Who would __@v6c* have to pay__?
```

Here's the whole review on one screen. [v1] Test the schedule. [v1b] Add [v1c] item L and item K1. [v2] Then match every line, [v2b] from [v2c] the K-1 to the draft. [v3] Question the ones that agree, [v3b] because her pay [v3c] isn't basis. [v4] Add up your fixes, [v4b] until they [v4c] explain the whole difference. [v5] Keep the order: [v5b] distributions come out first, and [v5c] losses come last. [v6] And read the loans, [v6b] to see who would [v6c] have to pay.

## Where to go next (outro)

[links] So the next time somebody hands you a basis schedule, take ten seconds for the test before you read a single line. [next] In the next video, an S corporation gives property to its owner. A partnership waits with the gain, as we just saw with the lot. An S corporation can't. [date] See if you can guess why.
