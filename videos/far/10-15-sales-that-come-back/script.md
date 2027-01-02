---
number: 10.15
title: Sales that come back
subtitle: Buybacks, vouchers, points, and gift cards
bear: balloons
voice: Tegan
spoken: shine
links: Revenue: Contract Costs and Special Arrangements: the chapter and practice questions
---

## The cash is in, and the sale isn't over (hook)

```screen
# The cash is in, but __@a0=yellow the sale isn't over__
buckets h=200
- @a1 ![bike-shop] The goods may be back
  - @a2 The seller promised to __@a2b buy them back__
- @a3 ![shopkeeper] The customer will be back
  - @a4 With a voucher, or points
  - @a5 Or with __@a5b a gift card__
--- @bk
# A hotel buys __@bk0 electric bikes__
[left 38]
image battery-bike 1:1 w=500
[right]
big @b1 It pays Panda Retail Inc. // __@b1b $200,000__ today
list plain
- @b2 In two years, the bikes can go back
- @b3 So what is this $200,000?
--- @th
# The same cash can be __@th0 three things__
cards h=230
- @c1 ![handshake] __@c1b* A sale__ ;; @c1c $200,000 of revenue now
- @c2 ![rental] __@c2b* A lease__ ;; @c2c Rent, year by year
- @c3 ![loan] __@c3b* A loan__ ;; @c3c No revenue at all
```

This video is about sales that aren't over when the cash comes in. [a1] Sometimes [a0] the goods may come back, [a2] because the seller promised to [a2b] buy them back. [a3] And sometimes the customer comes back, [a4] with a voucher, or with points, [a5] or with [a5b] a gift card. [bk] Here's an example. Panda Retail sells [bk0] electric bikes to a hotel. [b1] The hotel pays [b1b] $200,000 today. [b2] But the contract says that in two years, the bikes can go back to Panda. [b3] So what is this $200,000? [th] It can be [th0] three things. [c1] It can be [c1b] a sale, [c1c] with $200,000 of revenue now. [c2] It can be [c2b] a lease, [c2c] and then it's rent, year by year. [c3] Or it can be [c3b] a loan, [c3c] with no revenue at all. [title] In this video, we'll see [must] what happens when the seller can take the bikes back. We'll record it [lease] as a lease, [loan] and as a loan. Then [put] the customer gets to choose. After that, we'll share a price with [voucher] a voucher, [points] and with points. And we'll follow [cards] gift cards for two years.

## When the seller can take them back (must)

```screen
# The hotel never __@d0=yellow controls the bikes__
[left 38]
image tagged-bikes 1:1 w=540
[right]
big In two years...
list plain
- @d1 Panda Retail Inc. __@d1b must__ buy them back: // __@d1c* a forward__
- @d2 Or it __@d2b may__ buy them back: // __@d2c* a call option__
- @d3 Either way, this is __@d3b=yellow not a sale__
--- @cp
# Back for less than $200,000: __@cp0* a lease__
stack max=220500 Paid now: $200,000
- @e1 gray 160000 __@e1b $160,000__ ;; Goes back in two years
- @e2 green 40000 __@e2b $40,000__ ;; The price of using the bikes
text @e2c The hotel pays to use them __@e2d for two years__
--- @ln
# Back for $200,000 or more: __@ln0* a loan__
stack max=220500 Paid in two years: $220,500
- @e3 gray 200000 __@e3b $200,000__ ;; Borrowed
- @e4 green 20500 __@e4b $20,500__ ;; Interest
text @e5 What the bikes will be worth __@e5b=yellow doesn't matter__ here
```

Start with what happens in two years. [d1] Say that Panda [d1b] must buy the bikes back. The exam calls that [d1c] a forward. [d2] Or Panda [d2b] may buy them back, if it wants to. That's [d2c] a call option. In both cases, the hotel can't count on keeping the bikes. So it never really [d0] controls them, [d3] and this is [d3b] not a sale. Then what is it? Compare the two prices. [cp] The hotel pays $200,000 now. [e1] Say that Panda buys the bikes back for [e1b] $160,000. [e2] Then the other [e2b] $40,000 is gone. [e2c] It's what the hotel pays to use the bikes [e2d] for two years. So this is [cp0] a lease. [ln] Now say that Panda buys them back for $220,500. [e3] Then it borrowed [e3b] $200,000, [e4] and the extra [e4b] $20,500 is interest. So this is [ln0] a loan. [e5] And what will the bikes be worth by then? Here, that [e5b] doesn't matter. Only the two prices do.

## Bought back for less: a lease (lease)

```screen
# What does Panda Retail Inc. __@f0 record today__?
journal The hotel pays
- @f1 Dr Cash | 200,000
- @f2 Cr Owed back to the hotel | __@f2b 160,000__
- @f3 Cr Rent received in advance | __@f3b* 40,000__
text @f4 The bikes __@f4b stay on its books__
--- @ly
# Then it earns rent, __@ly0 year by year__
[left 38]
image calendar 1:1 w=460
[right]
table Rent revenue | Amount
- @g1 Year 1 | __@g1b $20,000__
- @g2 Year 2 | __@g2b 20,000__
- @g3 (total) Both years | ((@g3b $40,000))
list plain
- @g4 It __@g4b depreciates__ the bikes
- @g5 In the end, it pays back $160,000, // and __@g5b the bikes come home__
```

Take the lease first. Panda gets $200,000 in cash. [f1] So debit cash. [f2] Of that, [f2b] $160,000 goes back to the hotel in two years. That's a liability. [f3] And $40,000 is [f3b] rent, paid in advance. So [f0] today, there's no revenue yet. [f4] The bikes still belong to Panda, so they [f4b] stay on its books. [ly] Then it earns the rent [ly0] year by year. [g1] That's [g1b] $20,000 in Year 1, [g2] and [g2b] $20,000 in Year 2. [g3] Over the two years, it's [g3b] $40,000. [g4] And because Panda still owns the bikes, it [g4b] depreciates them. [g5] At the end of Year 2, it pays the $160,000, [g5b] and the bikes come home.

## Bought back for more: a loan (loan)

```screen
# As a loan, there is __@h0=yellow no revenue__
[left 38]
image loan 1:1 w=460
[right]
journal The hotel pays
- @h1 Dr Cash | 200,000
- @h2 Cr Financing liability | __@h2b* 200,000__
text @h3 The bikes stay in inventory, // at their cost of __@h3b $140,000__
--- @li
# The debt __@li0 grows by 5% a year__
table What it owes | Start | Interest, 5% | End
- @i1 Year 1 | $200,000 | @i1b __@i1b+0.2 $10,000__ | @i1c $210,000
- @i2 Year 2 | 210,000 | @i2b __@i2b+0.2 10,500__ | @i2c ((@i2c+0.3 $220,500))
text @i3 Then it pays the $220,500, and __@i3b the loan is over__
--- @la
# What if it __@la0 never buys them back__?
[left 38]
image battery-bike 1:1 w=500
[right]
big @j1 The call option runs out
list plain
- @j2 Now the hotel __@j2b controls the bikes__
- @j3 The liability becomes __@j3b* revenue__
- @j4 And the bikes leave inventory
```

Now say that Panda buys the bikes back for $220,500. That's a loan. [h1] Debit cash, [h2] and credit [h2b] a financing liability, for the whole $200,000. So there's [h0] no revenue. [h3] And the bikes stay in inventory, at what they cost Panda, [h3b] $140,000. [li] Each year, the debt [li0] grows by 5%. [i1] In Year 1, [i1b] the interest expense is $10,000, [i1c] so Panda owes $210,000. [i2] In Year 2, [i2b] it's $10,500, [i2c] and that brings it to $220,500. [i3] Panda pays that, it gets its bikes, and [i3b] the loan is over. [la] But what if Panda only had the option, and [la0] never uses it? [j1] Then the option runs out. [j2] Now the hotel [j2b] controls the bikes. So that's the day of the sale. [j3] The liability becomes [j3b] revenue, [j4] and the bikes leave inventory.

## When the customer can choose (put)

```screen
# With a put option, __@k0 the customer decides__
[left 38]
image mountain-hotel 1:1 w=500
[right]
big @k1 The hotel may send the bikes back
list plain
- @k2 So ask what __@k2b* it will probably do__
- @k3 Compare the buyback price // with __@k3b what the bikes will be worth__
- @k4 A good reason to send them back: // __@k4b* a significant economic incentive__
--- @lo
# It can send them back __@lo0 for $160,000__
buckets h=180
- @l1 ![trend] They'll be worth $110,000
  - @l2 It will send them back, // and get __@l2b $50,000 more__
  - @l3 That is __@l3b* a lease__
- @l4 ![bar-chart] They'll be worth $180,000
  - @l5 It will __@l5b keep them__
  - @l6 That is __@l6b* a sale__
text @l7 Record it like any sale __@l7b with a right of return__
--- @hi
# It can send them back __@hi0 for $220,500__
[left 38]
image bike-lift 1:1 w=460
[right]
table They'll be worth | The hotel will | It is
- @w1 $170,000 | @w2 __@w2b Send them back__ | @w3 __@w3b* A loan__
- @w4 $250,000 | @w5 __@w5b Keep them__ | @w6 __@w6b* A sale__
--- @al
# So there are __@al0 only three answers__
table Who decides? | Back for less | For the same, or more
- @m1 The seller must, or may | @m1b A lease | @m1c A loan
- @m2 The customer, and it probably will | @m2b A lease | @m2c A loan
- @m3 The customer, and it probably won't | @m3b __@m3b+0.3* A sale__ | @m3c __@m3c+0.3* A sale__
```

Now change who gets to choose. [k1] This time, the hotel may send the bikes back, and Panda has to take them. That's a put option, and [k0] the customer decides. [k2] So ask what [k2b] the hotel will probably do. [k3] Compare the price it would get with [k3b] what the bikes will be worth. [k4] If it has a good reason to send them back, the exam calls that [k4b] a significant economic incentive. [lo] Say that it can send them back [lo0] for $160,000. [l1] If they'll be worth only $110,000, [l2] of course it will send them back. It gets [l2b] $50,000 more that way. [l3] So it's [l3b] a lease. [l4] But if they'll be worth $180,000, [l5] the hotel will [l5b] keep them, or sell them to somebody else. [l6] So it's [l6b] a sale. [l7] The hotel could still change its mind, so record it like any sale [l7b] with a right of return. [hi] Now say that the price is higher, [hi0] $220,500. [w1] If the bikes will be worth $170,000, [w2] the hotel [w2b] sends them back. It gets more than it paid, [w3] so it's [w3b] a loan. [w4] If they'll be worth $250,000, [w5] it [w5b] keeps them, [w6] and it's [w6b] a sale again. [al] Put it all together, and there are [al0] only three answers. [m1] If the seller must or may buy back, [m1b] for less, it's a lease. [m1c] For the same price or more, it's a loan. [m2] If the customer decides, and it probably will send the goods back, [m2b] [m2c] the answers are the same. [m3] And if it probably won't, [m3b] [m3c] it's a sale.

## A voucher with the sale (voucher)

```screen
# A helmet comes with __@n0 a voucher__
[left 38]
image shopkeeper 1:1 w=520
[right]
big @n1 A helmet, for __@n1b $360__
list plain
- @n2 The voucher: __@n2b 35%__ off the next purchase
- @n3 Everybody else gets __@n3b 10%__ off
--- @mr
# The extra is __@mr0 a material right__
stack max=35 The voucher: 35% off
- @n4 gray 10 10% ;; What everybody gets
- @n5 green 25 __@n5b* 25%__ ;; Only with this helmet
list plain
- @n6 A benefit that you get __@n6b only because you bought this__
- @n7 So it is a promise of its own, // and it gets __@n7b* a part of the price__
--- @vv
# What is __@vv0 the voucher worth__?
[left 38]
image bike-shop 1:1 w=480
[right]
eq @o3 25% | @o4 × $200 | @o5 × 80% | @o6 = ((@o6+0.3 $40))
list plain
- @o4 The next purchase is about __@o4b $200__
- @o5 And about __@o5b 80%__ of the vouchers get used
--- @vs
# Now __@vs0 share the $360__
stack max=400 On their own: $360 + $40 = $400
- @p1 green 360 __@p1b* $324__ ;; The helmet, 90%: revenue now
- @p2 gray 40 __@p2b $36__ ;; The voucher, 10%: a contract liability
text @p3 It is revenue when the voucher is used, or __@p3b when it runs out__
```

So much for goods that come back. Now the customer comes back. [n1] Panda sells a bike helmet for [n1b] $360, and with it comes [n0] a voucher. [n2] It gives [n2b] 35% off the next purchase. [n3] But right now, everybody gets [n3b] 10% off. [mr] [n4] So 10% of that voucher is nothing special. [n5] But the other [n5b] 25% comes only with this helmet. The exam calls that [mr0] a material right. [n6] It means a benefit that you get [n6b] only because you bought this. [n7] So it's a promise of its own, and it gets [n7b] a part of the price. [vv] What is [vv0] the voucher worth? [o3] Take the extra 25% [o4] of the next purchase, which is about [o4b] $200. [o5] And only about [o5b] 80% of the vouchers get used, so multiply by that, too. [o6] The voucher is worth $40. [vs] Now [vs0] share the $360 that the customer paid. On their own, the two are worth $400. [p1] The helmet is 90% of that, so [p1b] $324 is revenue now. [p2] The voucher is 10%, and its [p2b] $36 is a contract liability. [p3] It turns into revenue when the voucher is used, [p3b] or when it runs out.

## Points for everybody who buys (points)

```screen
# Points work __@q0 the same way__
table This year's sales | On their own | Share | Of the $90,000
- @q1 The goods | $90,000 | @q1b 90% | @q1c __@q1c+0.2* $81,000__
- @q2 12,500 points, // and 80% get used | @q2b 10,000 | @q2c 10% | @q2d __@q2d+0.2 9,000__
text @q3 One point buys __@q3b $1__ of goods
--- @pj
# The points' part __@pj0=yellow waits__
journal The sales of the year
- @q4 Dr Cash | 90,000
- @q5 Cr Revenue | 81,000
- @q6 Cr Contract liability | __@q6b* 9,000__
--- @pu
# Customers use __@pu0 4,000 points__
eq @s1 4,000 | @s2 ÷ 10,000 | @s3 = ((@s3+0.3=black 40%))
eq @s4 40% | @s5 × $9,000 | @s6 = ((@s6+0.3 $3,600)) | @s6+0.6 of revenue
journal When the points are used
- @s7 Dr Contract liability | 3,600
- @s8 Cr Revenue | 3,600
text @s9 Still owed: $9,000 - $3,600 = __@s9b $5,400__
```

Points work [q0] the same way. [q1] This year, Panda sells $90,000 of goods. [q2] And with them, it gives its customers 12,500 points. [q3] Each one buys [q3b] $1 of goods. But Panda expects only 80% of them to be used, [q2b] so they're worth $10,000. [q1b] So the goods get 90% of the price, [q1c] or $81,000. [q2c] And the points get 10%, [q2d] or $9,000. [pj] Here's the entry. [q4] Debit cash for all $90,000. [q5] Credit revenue for the goods. [q6] And credit a contract liability [q6b] for the $9,000, because the points' part [pj0] waits. [pu] Then customers use [pu0] 4,000 points. [s1] Take those 4,000, [s2] and divide by the 10,000 that Panda expects to be used, not by all 12,500. [s3] That's 40%. [s4] And 40% [s5] of the $9,000 [s6] is $3,600 of revenue. [s7] Debit the contract liability, [s8] and credit revenue. [s9] The other [s9b] $5,400 still waits.

## Gift cards, for two years (cards)

```screen
# Some of the money will __@t0 never be used__
[left 42]
image gift-card-breakage-tray 4:3 w=560
[right]
big @t1 Gift cards sold: __@t1b $200,000__
list plain
- @t2 All of it is __@t2b a contract liability__
- @t3 Customers will use $160,000
- @t4 The other $40,000 is __@t4b* breakage__
--- @y1
# Breakage follows __@y10 what customers use__
list plain
- @u1 Cards used in Year 1: __@u1b $48,000__
eq @u2 $48,000 | @u2a ÷ $160,000 | @u2b = ((@u2b+0.3=black 30%)) | @u2c of what will be used
eq @u3 30% | @u3a × $40,000 | @u3b = ((@u3b+0.3 $12,000)) | @u3c of breakage
text @u4a Dividing by all $200,000 is __@u4c=yellow the usual mistake__
--- @yy
# Used cards, plus __@yy0 their share of breakage__
table  | Year 1 | Year 2
- Cards used | $48,000 | @u5 $80,000
- Share of the $160,000 | 30% | @u5b __@u5b+0.3 50%__
- Breakage, from the $40,000 | 12,000 | @u5c 20,000
- @u4 (total) Revenue | ((@u4b $60,000)) | ((@u6 $100,000))
- @u7 Still owed | @u7b $140,000 | @u7c $40,000
--- @st
# What if the state gets __@st0=yellow the unused money__?
[left 38]
image statehouse 1:1 w=520
[right]
table Year 1 | Yours to keep | The state's
- @v1 Revenue | $60,000 | __@v1b $48,000__
- @v2 Still owed | 140,000 | __@v2b 152,000__
text @v3 The state's part is __@v3b=yellow never revenue__
```

Last, gift cards. [t1] On January 1 of Year 1, Panda sells [t1b] $200,000 of them. [t2] All of that is [t2b] a contract liability, because Panda still owes the goods. [t3] From experience, customers will use $160,000. [t4] The other $40,000 will [t0] never be used, and the exam calls it [t4b] breakage. [y1] Breakage becomes revenue as [y10] customers use the other cards. [u1] In Year 1, they use [u1b] $48,000. [u2] Take that, [u2a] and divide by the $160,000 that will be used. [u2b] It's 30%. [u2c] [u3] So take 30% [u3a] of the $40,000, too. [u3b] That's $12,000 [u3c] of breakage. [u4a] Don't divide by all $200,000. That's [u4c] the usual mistake. [yy] Now add the two. The cards used, and [yy0] their share of breakage, [u4] [u4b] make $60,000 of revenue. [u5] In Year 2, they use $80,000. [u5b] That's 50%, [u5c] so the breakage is $20,000, [u6] and revenue is $100,000. [u7] What does Panda still owe? [u7b] $140,000 after Year 1, [u7c] and $40,000 after Year 2. [st] But in some places, [st0] the unused money goes to the state. Then there's no breakage revenue. [v1] So Year 1's revenue is only [v1b] $48,000, [v2] and Panda still owes [v2b] $152,000. [v3] The state's part stays a liability until Panda pays it over. It's [v3b] never revenue.

## All of it on one screen (recap)

```screen
# What is __@re0 the cash__, really?
recap
- @re1 :undo-2: Bought back for less | @re1b __@re1c* A lease__
- @re2 :banknote: For the same, or more | @re2b __@re2c* A loan__
- @re3 :user-check: The customer decides | @re3b Ask what __@re3c* it will probably do__
- @re4 :tag: A voucher, or points | @re4b A part of the price __@re4c* waits__
- @re5 :gift: Unused gift cards | @re5b Revenue __@re5c* as the others are used__
```

So when the cash comes in, ask what [re0] it really is. [re1] If the seller can buy the goods back for less, [re1b] then you really have [re1c] a lease. [re2] For the same price or more, [re2b] what you have is [re2c] a loan. [re3] If the customer decides, [re3b] ask what [re3c] it will probably do. [re4] With a voucher or points, [re4b] a part of the price [re4c] waits. [re5] And for gift cards that nobody uses, [re5b] the revenue comes [re5c] as the others are used.

## Where to go next (outro)

[links] So a sale isn't over until nobody can send it back, and nothing is left to give. [next] In the next video, one contract brings a bit of everything: a license, a year's work, support, and a bonus. We'll take it through all five steps. [date] Be careful on your bike.
