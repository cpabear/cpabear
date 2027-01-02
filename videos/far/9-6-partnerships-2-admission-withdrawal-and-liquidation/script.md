---
number: 9.6
title: Partnerships 2: admission, // withdrawal, and liquidation
subtitle: Who gains and who gives when partners come and go
bear: bicycle
voice: Gillian
spoken: shine
links: Partnership Accounting: the chapter, practice questions, and a simulation
---

## When the partners change (hook)

```screen
# When the partners change, __@ti1* their capital changes__
cards h=290
- @j ![pays-in] A partner __@j1 joins__
- @l ![leo-leaves] A partner __@l1 leaves__
- @c ![bakery-sale] The business __@c1 closes__
text @w Each time: who __@w1* gains__, and who __@w2=yellow* gives__?
```

This is about what happens to a partnership when its partners change. [j] Somebody new [j1] joins. [l] Somebody [l1] leaves. [c] Or they all agree to [c1] close the business. [ti1] Their capital accounts change every time, and you have to find the new balances. [w] So we'll keep asking the same thing: who [w1] gains, and who [w2] gives something up? [title] In this video, a new partner first [buy] buys in from a partner, and then pays the partnership instead, [more] more than the share is worth, and then [less] less. We'll look at [goodwill] the other method, and at [revalue] old values. Then [leave] a partner leaves, and [close below] the business closes. The last part is what to do [parts] when that takes months.

## Buying in from a partner (buy)

```screen
# Every partner has __@ti1 two numbers__
[left 46]
image partners 3:2 w=620 | @ma Marco | @ta Tara
[right]
table Den Partners | Capital | Profits
- @m1 Marco | __@m2 $180,000__ | __@m3 60%__
- @t1 Tara | __@t2 $120,000__ | __@t3 40%__
--- @who
# Leo joins. __@ti2* Who gets his money__?
cards h=330
- @p1 ![pays-tara] __@p1b One of the partners__ ;; A sale between two people
- @p2 ![pays-in] __@p2b The partnership__ ;; New money in the business
--- @half
# He buys __@ti3 half of Tara's share__
stack max=300 Before
- @half gray 180 $180,000 ;; Marco
- @half gray 120 $120,000 ;; Tara
stack @a1 max=300 After: __@a4 still $300,000__
- @a1 gray 180 $180,000 ;; Marco
- @a2 gray 60 __@a2b $60,000__ ;; Tara
- @a3 green 60 __@a3b* $60,000__ ;; Leo
--- @je
# The price is __@ti4=yellow* not in the entry__
journal Leo buys in from Tara
- @dr Dr __@dr1b Tara, capital__ | 60,000
- @cr Cr __@cr1b* Leo, capital__ | 60,000
text @pr He paid her __@pr1=yellow $90,000__, and the partnership never saw it
```

Here are [ma] Marco and [ta] Tara, who own a bakery called Den Partners. Every partner has [ti1] two numbers, and you need both. The first is a capital balance: [m1] [m2] $180,000 for Marco, and [t1] [t2] $120,000 for Tara. The second is a share of profits and losses: [m3] 60% and [t3] 40%. [who] Now Leo, a baker, wants to join. The first question is [ti2] who gets his money. [p1] It could be [p1b] one of the partners, [p2] or it could be [p2b] the partnership. [half] Say that he buys [ti3] half of Tara's share, straight from her. [a1] Marco's capital stays the same. [a2] Tara keeps [a2b] $60,000, [a3] and the other [a3b] $60,000 moves to Leo. [a4] The total hasn't changed. [je] So [dr] debit [dr1b] Tara's capital, because she gave up half, [cr] and credit [cr1b] Leo's. [pr] He paid her [pr1] $90,000 for it. But that's between the two of them, so the price is [ti4] not in the entry.

## Paying more than the share (more)

```screen
# Now Leo __@ti1 pays the partnership__
stack max=400 New total: __@n0 $300,000__ + __@n2 $100,000__ = __@n1 $400,000__
- @o1 gray 320 $320,000 ;; Marco and Tara, 80%
- @o2 green 80 __@o2b $80,000__ ;; Leo, 20%
stack @p1 max=400 What Leo paid: $100,000
- @p2 green 80 $80,000 ;; Leo's capital
- @p3 dark 20 __@p3b* $20,000__ ;; Bonus
--- @sp
# The bonus goes to __@ti2 the old partners__
table | Before | Bonus | After
- @s1 Marco, 60% | $180,000 | __@s1b $12,000__ | ((@s1c $192,000))
- @s2 Tara, 40% | 120,000 | __@s2b 8,000__ | ((@s2c 128,000))
- @s3 (total) Total | $300,000 | $20,000 | $320,000
--- @je
# The entry, with __@ti3 the bonus method__
journal Leo pays $100,000 for 20%
- @d1 Dr __@d1b Cash__ | 100,000
- @d2 Cr __@d2b Leo, capital__ | 80,000
- @d3 Cr __@d3b Marco, capital__ | 12,000
- @d4 Cr __@d4b Tara, capital__ | 8,000
```

Now go back, and say that Leo [ti1] pays the partnership instead: $100,000, for a 20% share. Start with the new total: [n0] $300,000, plus his [n2] $100,000, is [n1] $400,000. [o1] [o2] Leo's 20% of that is [o2b] $80,000. [p1] But he paid $100,000. [p2] So he gives up [p3] [p3b] $20,000. That's a bonus to [sp] [ti2] the old partners. They built the business, and he's paying extra to get in. Split it by the profit ratio. [s1] 60% is [s1b] $12,000, so Marco now has [s1c] $192,000. [s2] 40% is [s2b] $8,000, so Tara has [s2c] $128,000. [s3] Together, that's $320,000. [je] Here's the entry with [ti3] the bonus method. [d1] Debit [d1b] cash, for all of it. [d2] Credit [d2b] Leo with his share of the new total. [d3] And the bonus goes to [d3b] Marco and [d4] [d4b] Tara.

## Paying less than the share (less)

```screen
# The bakery __@ti1 needs Leo__
[left 38]
image baking 1:1 w=480
[right]
list plain
- @b1 He is a wonderful baker
- @b2 He pays only __@b2b $60,000__
- @b3 And he gets __@b3b* 25%__
--- @st
# __@ti2 Three steps__, the same every time
table Step | Amount
- @s1 The new total: $300,000 + $60,000 | ((@s1b=black $360,000))
- @s2 Leo's share of it: 25% | ((@s2b=black $90,000))
- @s3 What he paid | (60,000)
- @s4 (double) __@s4b=arrow Bonus to Leo__ | ((@s4c* $30,000))
--- @je
# This time, __@ti3 the old partners give__
journal Leo pays $60,000 for 25%
- @d1 Dr __@d1b Cash__ | 60,000
- @d2 Dr __@d2b=yellow Marco, capital__, 60% | 18,000
- @d3 Dr __@d3b=yellow Tara, capital__, 40% | 12,000
- @d4 Cr __@d4b* Leo, capital__ | 90,000
```

It can go the other way, too. Say that the bakery really [ti1] needs Leo. [b1] He's a wonderful baker, so the others let him in [b2] for only [b2b] $60,000, [b3] and give him [b3b] 25%. [st] Use the same [ti2] three steps. [s1] Find the new total. Now it's [s1b] $360,000. [s2] Take his share of it, and that's [s2b] $90,000. [s3] Then compare it with what he paid. [s4] He's getting [s4b] [s4c] $30,000 more than he put in, so the bonus is his. [je] And [ti3] the old partners give it to him. [d1] Debit [d1b] cash for $60,000. [d2] Marco gives up 60% of the bonus, [d2b] $18,000, [d3] and Tara gives up 40%, [d3b] $12,000. [d4] And credit Leo's capital for the full [d4b] $90,000.

## The goodwill method (goodwill)

```screen
# If __@ti0 20% costs $100,000__, what is __@ti1 all of it worth__?
eq @i $100,000 ÷ 20% | @i2 = __@i3* $500,000__
stack @rec max=500 The whole partnership, at Leo's price
- @rec gray 400 __@rec1 $400,000__ ;; On the books, with Leo's cash
- @gw green 100 __@gw1* $100,000__ ;; Goodwill, for __@gw2 Marco and Tara__, 60:40
--- @cmp
# The same deal, __@ti2 two methods__
table Capital | Bonus | Goodwill
- @g1 Marco | $192,000 | @g1 ((@g1b $240,000))
- @g2 Tara | 128,000 | @g2 ((@g2b 160,000))
- @g3 Leo | 80,000 | @g3 ((@g3b=black 100,000))
- @g4 (total) Total | $400,000 | @g4 ((@g4b $500,000))
--- @low
# If he pays less, start with __@ti3* the old partners__
text @lp Leo pays __@lp1 $60,000__ for 25%
eq @e1 $300,000 ÷ 75% | @e2 = __@e2b $400,000__
stack @e3 max=400 The whole partnership, at the old partners' share
- @e3 gray 360 __@e3b $360,000__ ;; On the books, with Leo's $60,000
- @e4 green 40 __@e4b* $40,000__ ;; Goodwill, for Leo
text @ex Bonus or goodwill? Use __@ex1* the method that you are given__
```

There's a second method, with goodwill. Go back to Leo paying [ti0] $100,000 for 20%. If that's the price of 20%, what's [ti1] all of it worth? [i] Divide, [i2] and you get [i3] $500,000. [rec] The books show only [rec1] $400,000, with his cash. [gw] So record the other [gw1] $100,000 as goodwill. It belongs to [gw2] the old partners, so split it by the profit ratio. [cmp] Compare [ti2] the two methods. [g1] With goodwill, Marco ends up with [g1b] $240,000, [g2] and Tara with [g2b] $160,000. [g3] Leo has exactly [g3b] what he paid. [g4] And the total is [g4b] higher. The bonus method only moves capital around, while this one adds an asset. [low] What if he pays less than his share is worth? Then start with [ti3] the old partners. [lp] Say that he pays [lp1] $60,000 for 25%. [e1] Their $300,000 is the other 75%, [e2] so the whole thing is worth [e2b] $400,000. [e3] The books show [e3b] $360,000. [e4] The missing [e4b] $40,000 is goodwill, and it's Leo's. [ex] So which is it, bonus or goodwill? Use [ex1] the method that you're given.

## Update the old values first (revalue)

```screen
# The building is worth __@ti1 more than the books say__
[left 38]
image bakery 1:1 w=460
[right]
table Before Leo joins | Amount
- @v1 Worth today | ((@v1b=black $270,000))
- @v2 On the books | (220,000)
- @v3 (double) Gain | ((@v3b $50,000))
--- @who
# That gain __@ti2 is not Leo's__
table Capital | Before | Gain | After
- @g1 Marco, 60% | $180,000 | __@g1b $30,000__ | ((@g1c $210,000))
- @g2 Tara, 40% | 120,000 | __@g2b 20,000__ | ((@g2c 140,000))
text @th Then bring Leo in, __@th1* with the new balances__
```

Before anybody joins, look for assets that are worth [ti1] more than the books say, or less. [v1] Say that the building is worth [v1b] $270,000 today, [v2] and it's on the books at $220,000. [v3] That's a gain of [v3b] $50,000. [who] It happened before Leo got here, so it [ti2] isn't his. So the partners often agree to write up the building first, and split the gain by the old profit ratio. [g1] Marco gets [g1b] $30,000, for a balance of [g1c] $210,000, [g2] and Tara gets [g2b] $20,000, for [g2c] $140,000. [th] Then bring Leo in, [th1] with the new balances.

## When a partner leaves (leave)

```screen
# A few years later, __@ti1 three partners__
[left 44]
image hands 3:2 w=600
[right]
table Den Partners | Capital | Profits
- @a1 Marco | $200,000 | __@a1b 50%__
- @a2 Tara | 130,000 | __@a2b 30%__
- @a3 Leo | 50,000 | __@a3b 20%__
--- @go
# Leo wants __@ti2 to leave__
[left 38]
image leo-leaves 1:1 w=480
[right]
table The deal | Amount
- @b1 They pay him | ((@b1b=black $66,000))
- @b2 His capital | (50,000)
- @b3 (double) Bonus to Leo | ((@b3b $16,000))
--- @sp
# The partners who stay __@ti3 pay for it__
stack max=16 $16,000, shared __@sp0 50 to 30__, or __@sp1* 5 to 3__
- @m1 gray 10 __@m1b $10,000__ ;; Marco, five eighths
- @t1 dark 6 __@t1b $6,000__ ;; Tara, three eighths
--- @je
# Leo's account __@ti4 goes to zero__
journal Leo leaves
- @d1 Dr __@d1b Leo, capital__ | 50,000
- @d2 Dr __@d2b=yellow Marco, capital__ | 10,000
- @d3 Dr __@d3b=yellow Tara, capital__ | 6,000
- @d4 Cr __@d4b Cash__ | 66,000
text @ls If he took less than $50,000: a bonus __@ls1* to Marco and Tara__
--- @gm
# Or __@ti5 record goodwill__ first
eq @x1 $16,000 ÷ 20% | @x2 = __@x2b* $80,000 of goodwill__
table | Capital | Goodwill | After
- @y1 Marco, 50% | $200,000 | $40,000 | $240,000
- @y1 Tara, 30% | 130,000 | 24,000 | 154,000
- @y2 Leo, 20% | 50,000 | __@y2b 16,000__ | ((@y2c $66,000))
```

A few years later, there are [ti1] three partners. [a1] Marco has $200,000 of capital, and [a1b] 50% of profits and losses. [a2] Tara has $130,000, and [a2b] 30%. [a3] Leo has $50,000, and [a3b] 20%. [go] Now Leo wants [ti2] to leave. [b1] The others agree to pay him [b1b] $66,000. [b2] [b3] That's [b3b] $16,000 more than his capital, so it's a bonus. [sp] And [ti3] the partners who stay pay for it. Leo's own share doesn't count anymore, so their ratio is [sp0] 50 to 30, or [sp1] 5 to 3. [m1] Marco gives up [m1b] $10,000, [t1] and Tara gives up [t1b] $6,000. [je] In the entry, [d1] debit [d1b] Leo's capital for all of it, so his account [ti4] goes to zero. [d2] Debit [d2b] Marco and [d3] [d3b] Tara for the bonus. [d4] And credit [d4b] cash. [ls] If he took less than $50,000, the bonus would go [ls1] to the two who stay. [gm] With the other method, you [ti5] record goodwill first. [x1] The extra $16,000 is Leo's 20% of it, [x2] so all of it is [x2b] $80,000. [y1] Everybody gets a share. [y2] Leo's is [y2b] $16,000, and that brings his capital to [y2c] $66,000, which is what he's paid.

## Closing the business (close)

```screen
# __@ti1 Four steps__, always in this order
cards h=220
- @s1 ![bakery-sale] 1. __@s1b Sell__ the assets
- @s2 ![stake] 2. Divide the // __@s2b gain or loss__
- @s3 ![bills] 3. Pay // __@s3b the creditors__
- @s4 ![cash] 4. Pay // __@s4b* the partners__
--- @dw
# Dewey & LeBoeuf: __@ti2 creditors come first__
[left 38]
image courthouse 1:1 w=470
[right]
list plain
- @dw1 A law firm, and a partnership // __@dw2=yellow Bankrupt in May 2012__
- @dw3 It had __@dw3b paid back capital__ // to partners who left
- @dw4 The court: that was // __@dw4b* not paying a debt__
small @dw4 In re Dewey & LeBoeuf LLP, U.S. Bankruptcy Court, // Southern District of New York, 2012 and 2014
--- @bk
# What the bakery has __@ti6 before the sale__
stack max=480 On the books: $480,000
- @o1 gray 460 __@o1b $460,000__ ;; Things to sell
- @o2 gray 20 $20,000 ;; Cash
stack @o3 max=480 Who has a claim on it
- @o3 gray 100 __@o3b $100,000__ ;; Creditors
- @o4 green 380 __@o4b* $380,000__ ;; The partners' capital
--- @go
# The bakery's things sell __@ti3 for $260,000__
table | Amount
- @a1 Cash before the sale | $20,000
- @a2 Cash from the sale | ((@a2b=black 260,000))
- @a3 Paid to creditors | (100,000)
- @a4 (double) Cash for the partners | ((@a4b $180,000))
--- @sch
# What __@ti4 each partner__ gets
table | Marco | Tara | Leo | Total
- @r1 Capital | $200,000 | $130,000 | $50,000 | $380,000
- @r2 Loss, 50:30:20 | (100,000) | (60,000) | (40,000) | ((@r2b=black (200,000)))
- @r3 (double) __@r3b=arrow Cash__ | ((@r3c $100,000)) | ((@r3d $70,000)) | ((@r3e $10,000)) | $180,000
--- @trap
# __@ti5 Two different splits__
buckets h=220
- @x1 ![stake] Gains and losses
  - @x1b __@x1c* The profit ratio__
- @x2 ![cash] The last of the cash
  - @x2b __@x2c* The capital balances__
  - @x3 Not __@x3b=yellow 50:30:20 again__
```

Now say that Leo stays, and all three decide to close the bakery. That's a liquidation, and it has [ti1] four steps. [s1] First, [s1b] sell the assets. [s2] Then divide [s2b] the gain or loss. [s3] Pay [s3b] the creditors. [s4] And [s4b] the partners come last. [dw] This order matters. [dw1] Dewey and LeBoeuf was a big New York law firm, and a partnership. [dw2] It went bankrupt in May 2012. [dw3] Before that, it had [dw3b] paid back capital to partners who left. [dw4] A court held that this [dw4b] wasn't paying a debt. It was handing out equity, and [ti2] creditors come first. [bk] Back to the bakery, [ti6] before the sale. [o1] It has [o1b] $460,000 of things to sell, [o2] and $20,000 of cash. [o3] It owes [o3b] $100,000 to creditors, [o4] and the other [o4b] $380,000 is the partners' capital. [go] [a1] Now the things sell for [ti3] only [a2] [a2b] $260,000. [a3] After the creditors are paid, [a4] there's [a4b] $180,000 for the partners. [sch] Who gets what? Make a schedule for [ti4] each partner. [r1] Start with the capital accounts. [r2] The sale lost [r2b] $200,000, and that's divided 50, 30, 20. [r3] What's left in each account is [r3b] the cash: [r3c] $100,000 for Marco, [r3d] $70,000 for Tara, and [r3e] $10,000 for Leo. [trap] So there are [ti5] two different splits. [x1] [x1b] Gains and losses go by [x1c] the profit ratio. [x2] [x2b] But the last of the cash goes by [x2c] the capital balances. [x3] The classic mistake is to split it [x3b] 50, 30, 20 again.

## When an account goes below zero (below)

```screen
# They sell for __@ti1=yellow only $170,000__, so __@ti1b $290,000 is lost__
svg h=560
<column x="30" y="60" width="170" height="400" class="gray" />
<rect data-at="loss" data-hide="1" data-fx="fade" x="25" y="56" width="180" height="401" fill="#ffffff" /><g data-at="loss" data-hide="1" data-fx="fade"><bar x="30" y="60" width="170" height="286" class="hatch" /><column x="30" y="350" width="170" height="110" class="gray" /></g>
<text x="115" y="42" text-anchor="middle" class="ax">$200,000</text>
<text data-at="loss" x="222" y="388" class="ax">Loss ($145,000)</text>
<text data-at="loss+0.6" x="222" y="436" font-weight="500">Left $55,000</text>
<text x="115" y="530" text-anchor="middle" font-weight="500">Marco</text>
<column x="530" y="200" width="170" height="260" class="gray" />
<rect data-at="tl" data-hide="1" data-fx="fade" x="525" y="196" width="180" height="261" fill="#ffffff" /><g data-at="tl" data-hide="1" data-fx="fade"><bar x="530" y="200" width="170" height="170" class="hatch" /><column x="530" y="374" width="170" height="86" class="gray" /></g>
<text x="615" y="182" text-anchor="middle" class="ax">$130,000</text>
<text data-at="tl" x="722" y="388" class="ax">Loss ($87,000)</text>
<text data-at="tl+0.6" x="722" y="436" font-weight="500">Left $43,000</text>
<text x="615" y="530" text-anchor="middle" font-weight="500">Tara</text>
<column x="1030" y="360" width="170" height="100" class="gray" />
<rect data-at="ll" data-hide="1" data-fx="fade" x="1025" y="356" width="180" height="101" fill="#ffffff" /><g data-at="ll" data-hide="1" data-fx="fade"><bar x="1030" y="360" width="170" height="96" class="hatch" /></g>
<text x="1115" y="342" text-anchor="middle" class="ax">$50,000</text>
<text data-at="ll" x="1222" y="388" class="ax">Loss ($58,000)</text>
<text data-at="neg" x="1222" y="436" font-weight="500">Owes $8,000</text>
<text x="1115" y="530" text-anchor="middle" font-weight="500">Leo</text>
<g data-at="neg!" data-fx="fade"><rect x="1030" y="462" width="170" height="16" fill="var(--tint)" /><path d="M1030 476H1200" fill="none" style="stroke:var(--green);stroke-width:5" /></g>
<path d="M0 460H1500" fill="none" class="gr" style="stroke:var(--text);stroke-width:4" />
--- @ask
# Leo owes the partnership __@ti2 $8,000__
[left 38]
image empty-pockets 1:1 w=480
[right]
list plain
- @yl If he had lent it money, __@yl1 that loan // would go against the $8,000 first__
- @y1 If he can pay, he __@y1b puts it in__, // and the others lose no more
- @n1 If he can't, the others // __@n1b=yellow* cover it, 5 to 3__
--- @cov
# If __@ti3=yellow Leo cannot pay__
table | Marco | Tara | Leo | Total
- @r1 After the loss | $55,000 | $43,000 | ($8,000) | $90,000
- @r2 Leo's $8,000 | ((@r2b=black (5,000))) | ((@r2c=black (3,000))) | 8,000 | -
- @r3 (double) Cash | ((@r3b $50,000)) | ((@r3c $40,000)) | $0 | $90,000
```

What if the sale goes even worse, and it brings in [ti1] only $170,000? Then the loss is [ti1b] $290,000. [loss] Marco still has $55,000 left, [tl] and Tara has $43,000. [ll] But Leo's share of the loss is $58,000, and he had only $50,000. [neg] His account goes below zero. That's called a capital deficiency, [ask] and it means that Leo owes the partnership [ti2] $8,000. [yl] Look for a loan first. If Leo had lent the bakery money, [yl1] what it owed him would go against the $8,000. Here, there isn't one. [y1] If he can pay, he [y1b] puts it in, and the others don't lose any more. [n1] If he can't, the other two [n1b] cover it, 5 to 3. [cov] So if [ti3] Leo can't pay, [r1] start with what each account has after the loss. [r2] Marco takes [r2b] $5,000 of Leo's $8,000, and Tara takes [r2c] $3,000. [r3] There's $90,000 of cash after the creditors. Marco gets [r3b] $50,000 of it, and Tara gets [r3c] $40,000.

## Paying partners a little at a time (parts)

```screen
# Selling everything can __@ti1 take months__
[left 38]
image hourglass 1:1 w=440
[right]
list plain
- @a1 First sale: __@a1b $170,000__, // with __@a1c no gain or loss__
- @a2 Creditors paid, so there is // __@a2b* $90,000 of cash__
- @a3 Not sold yet: // __@a3b=yellow $290,000__, on the books
--- @wo
# To pay partners now, __@ti2* assume the worst__
cards h=300
- @w1 ![bakery-sale] What is not sold yet // __@w1b=yellow brings in nothing__
- @w2 ![empty-pockets] A partner below zero // __@w2b=yellow cannot pay__
--- @sch
# These are __@ti3 safe payments__
table | Marco | Tara | Leo | Total
- @r1 Capital | $200,000 | $130,000 | $50,000 | $380,000
- @r2 If $290,000 is lost | (145,000) | (87,000) | (58,000) | ((@r2b=black (290,000)))
- @r3 If Leo cannot pay | (5,000) | (3,000) | 8,000 | -
- @r4 (double) Safe to pay now | ((@r4b* $50,000)) | ((@r4c* $40,000)) | ((@r4d=black $0)) | $90,000
```

A real closing can [ti1] take months, and the partners would like some cash before the end. Say that the first sale brings in [a1] [a1b] $170,000 for things that were on the books at $170,000. There's [a1c] no gain or loss. [a2] The creditors are paid, and [a2b] $90,000 of cash is left. [a3] Things on the books at [a3b] $290,000 aren't sold yet. How much can each partner have now? [wo] [ti2] Assume the worst. [w1] Everything that isn't sold yet [w1b] brings in nothing, [w2] and a partner who goes below zero [w2b] can't pay. [sch] [r1] You know this schedule already. [r2] It's a loss of [r2b] $290,000, [r3] and Marco and Tara cover for Leo. [r4] So it's safe to pay Marco [r4b] $50,000, and Tara [r4c] $40,000. Leo gets [r4d] nothing for now. These are called [ti3] safe payments, because nobody will have to give the money back. After every sale, do it again.

## Who gains, and who gives (recap)

```screen
# Follow the capital accounts
recap
- @r1 :handshake: Buys from a partner | Move capital, __@r1b* ignore the price__
- @r2 :user-plus: Pays the partnership | __@r2b* New total__, times the share
- @r3 :gift: The difference | A bonus, by __@r3b* the profit ratio__
- @r4 :user-minus: Leaves | __@r4b* The ones who stay__ pay the bonus
- @r5 :list-ordered: Closing | Creditors first, __@r5b* partners last__
- @r6 :wallet: The last cash | By __@r6b* capital balances__
```

So follow the capital accounts. [r1] If somebody buys in from a partner, move the capital, and [r1b] ignore the price. [r2] If they pay the partnership, find the [r2b] new total, and take their share of it. [r3] The difference is a bonus, split by [r3b] the profit ratio. [r4] When a partner leaves with more than their capital, [r4b] the ones who stay pay for it. [r5] In a closing, creditors come first, and [r5b] partners come last. [r6] And the last of the cash goes by [r6b] capital balances.

## Where to go next (outro)

[links] Whatever the partners do, somebody gains and somebody gives, and the capital accounts tell you who. [next] In the next video, we'll go back to corporations, with rights to buy new stock, preferred stock that can change, and what one share is worth on the books. [date] Rest your eyes for a minute first.
