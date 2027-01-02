---
number: 6.6
title: How much to order, // and when to pay for it
subtitle: 2,000 tents at a time, and never on day 4
bear: laptop
voice: Wren
spoken: shine
links: Managing Receivables, Inventory, and Payables: the chapter, its practice questions, and a simulation
---

## Only two percent (hook)

```screen
# Two decisions about __@ti1 every order__
buckets h=230
- @z1 ![packages] The economic order quantity
  - @z1b __@z1c How much__ to order
- @z2 ![calendar] A trade discount
  - @z2b __@z2c When to pay__ for it
--- @bill
# It's only 2%, and it's __@ti2* 37% a year__
[left 38]
image invoice 1:1 w=440
[right]
table Panda Industries' bill for 2,000 tents |
- @a If it pays by day 10 | __@b $49,000__
- @c If it pays by day 30 | __@a1 $50,000__
- (total) @q The discount | __@q2=yellow $1,000, or 2%__
--- @why
# Why did Panda Industries __@ti3 order 2,000__?
[left 38]
image eoq-order-cycle 1:1 w=480
[right]
big @j1 Not __@j1b 1,000__
big @j2 And not __@j2b 4,000__
```

Every time a company buys inventory, it has to decide [ti1] two things. [z1] The economic order quantity is the cheapest amount to order at one time. [z1b] So that's [z1c] how much. [z2] And a trade discount is money off for paying early. [z2b] So that's [z2c] when to pay. Here's why both of them matter. [bill] Panda Industries just got a bill for some tents. [a] If it pays by day 10, it's only [b] $49,000. [c] If not, the whole [a1] $50,000 is due on day 30. [q] So that's [q2] 2%, and somebody in accounting says, let's just keep the money for a few more weeks. [ti2] That's like borrowing at 37% a year. We'll see why. [why] But before you pay a bill, somebody has to place an order. So why did Panda order [ti3] 2,000 tents? [j1] Why not [j1b] 1,000, [j2] or [j2b] 4,000? [title] In this video, we'll look at [saw] big orders and small ones, and [eoq] find the cheapest one. We'll see [change] what happens when things change, and [offer] when the supplier makes an offer. We'll work out [reorder] when to order, and [safety] how much extra to keep. Then we'll get back to [cost] that bill, [borrow] where to get the money, and [day] which day to pay.

## Big orders or small ones (saw)

```screen
# Two costs, and __@ti1* they pull against each other__
[left 38]
image camp 1:1 w=440
[right]
table Panda Industries' best tent |
- @n1 Sold in a year | __@n1b 40,000__
- @n2 To place one order | __@n2b $250__
- @n3 To hold one tent for a year | __@n3b $5__
list
- @n4 Small orders cost __@n4b more to place__
- @n5 Big orders cost __@n5b more to hold__
--- @pile
# A bigger order __@ti2 sits there longer__
chart h=600 x=0..50 y=0..4000:1000 xt="0 Day 0, 25 Day 25, 50 Day 50" right=60
- @b1 line gray 0,4000 25,0 25,4000 50,0 at=8.5,3700 ;; Orders of 4,000
- @s1 line green 0,1000 6.25,0 6.25,1000 12.5,0 12.5,1000 18.75,0 18.75,1000 25,0 25,1000 31.25,0 31.25,1000 37.5,0 37.5,1000 43.75,0 43.75,1000 50,0 at=29.5,1500 ;; Orders of 1,000
text @av On average, __@av2* half of an order__ is in the warehouse
```

Start with the two costs. [n1] Panda sells [n1b] 40,000 of its best tent in a year, about the same number every day. [n2] Every order costs [n2b] $250 to place and to check in. [n3] And holding one tent for a year costs [n3b] $5. That's for the space, the insurance, and the money that's tied up in it. [n4] So small orders cost [n4b] more to place, because there are more of them. [n5] And big orders cost [n5b] more to hold. [ti1] You can't get both of them down at once. [pile] Here's what that looks like. [b1] If Panda orders 4,000 at a time, the pile comes in, it goes down for 25 days, and then the next truck shows up. [s1] If it orders 1,000 at a time, a truck shows up every week or so, [ti2] and nothing sits there for long. [av] Either way, the pile goes from full to empty, so on average, [av2] half of an order is in the warehouse.

## Where the two costs meet (eoq)

```screen
# The cheapest order is where __@ti1* the two costs are equal__
[left 62]
chart h=600 w=960 x=500..4500 y=0..20000:5000 $ xt="500 Small orders, 4500 Large orders" right=60
- @o line gray 500,20000 600,16667 700,14286 800,12500 900,11111 1000,10000 1200,8333 1400,7143 1700,5882 2000,5000 2500,4000 3000,3333 3500,2857 4000,2500 4500,2222 at=3800,1000 ;; Ordering
- @h line dark 500,1250 4500,11250 at=3600,6700 ;; Holding
- @t line green 530,20193 600,18167 700,16036 800,14500 900,13361 1000,12500 1200,11333 1400,10643 1700,10132 2000,10000 2500,10250 3000,10833 3500,11607 4000,12500 4500,13472 at=3200,13600 ;; Total
- @m dot green 2000,10000 at=1900,12700 ;; 2,000 tents
[right]
table At 2,000 tents | A year
- @c1 20 orders × $250 | __@c1b $5,000__
- @c2 1,000 tents × $5 | __@c2b 5,000__
- (total) @c3 Total | ((@c3b $10,000))
--- @f
# One formula finds __@ti2 the bottom of the curve__
[left 38]
image packages 1:1 w=440
[right]
table Economic order quantity |
- @f1 2 × demand for the year | __@f1a 2 × 40,000__
- @f1b × cost of one order | __@f1c × $250__
- @f2 ÷ cost to hold one for a year | __@f2a ÷ $5__
- @f3 All of that | __@f3b=yellow 4,000,000__
- (total) @f4 Its square root | ((@f4b 2,000))
--- @flat
# Near the bottom, __@ti3 the curve is flat__
table Order size | To order | To hold | In all
- @g1 1,000 | $10,000 | $2,500 | __@g1b $12,500__
- @g2 2,000 | 5,000 | 5,000 | __@g2b* 10,000__
- @g3 4,000 | 2,500 | 10,000 | __@g3b 12,500__
text @g4 Half as much, or twice as much, costs only __@g4b $2,500 more__
```

So let's put both costs on one chart. [o] Ordering costs drop fast as the orders get bigger, because there are fewer of them. [h] Holding costs go up in a straight line. [t] Add them together, and you get a curve like a bowl. [m] The bottom of it is at 2,000 tents. [c1] That's 20 orders a year, for [c1b] $5,000. [c2] On average, there are 1,000 tents in the warehouse, and that's another [c2b] $5,000. [ti1] The two costs are equal, and that's not a coincidence. At the bottom, they always are. [c3] In all, it's [c3b] $10,000. [f] Here's [ti2] the formula for that point. [f1] Take 2, times [f1a] the demand for the year, [f1b] times [f1c] the cost of one order. [f2] Divide by [f2a] the cost to hold one. [f3] That's [f3b] 4,000,000, and it's not the answer. People forget the last step. [f4] Take the square root, and it's [f4b] 2,000. [flat] Now look at the sizes around it. [g2] At 2,000, it costs [g2b] $10,000. [g1] If you order half as much, it's [g1b] $12,500. [g3] And twice as much is [g3b] $12,500, too. [ti3] So near the bottom, the curve is pretty flat. [g4] You can be a long way off, and it only costs [g4b] $2,500 more. Remember that, because we're about to use it.

## When something changes (change)

```screen
# The square root __@ti1* slows everything down__
[left 38]
image tagged-tents 1:1 w=440
[right]
table What changes | The order
- @y1 Demand: 4 times as much | __@y1b 2 times as big__
- @y2 Cost of an order: a quarter | __@y2b Half as big__
--- @jit
# __@ti4* Just in time__ means small orders, all the time
[left 38]
image daily-small-deliveries 1:1 w=480
[right]
list plain
- @y3 What you need ;; __@y3b A low cost for each order__, and a supplier you can count on
- @y5 What you save ;; __@y5b Almost all of the cost to hold__
- @y4 What you risk ;; __@y4b=yellow One late truck__, and you run out
```

What if something in that formula changes? [y1] Say that Panda sells 4 times as many tents. The order doesn't get 4 times as big. It only gets [y1b] twice as big, [ti1] because of that square root. [y2] And if an order costs only a quarter as much to place, the best order is [y2b] half as big. [jit] That's the idea behind [ti4] just in time. The goods come in small deliveries, right when you need them. [y3] For that, you need [y3b] a low cost for each order, and a supplier that you can count on. [y5] You save [y5b] almost all of the cost to hold things. [y4] But if there's [y4b] one late truck, you run out.

## The supplier makes an offer (offer)

```screen
# The supplier offers __@ti1 1% off__
[left 38]
image price-list 1:1 w=420
[right]
table If Panda Industries orders 4,000 at a time |
- @w1 1% of a $25 tent | __@w1b 25 cents__
- @w2 On 40,000 tents, it saves | __@w2b $10,000__
- @w3 More to order and hold | __@w3b=yellow (2,500)__
- (total) @w4 It's ahead by | ((@w4b $7,500))
--- @limit
# The formula assumes __@ti2=yellow one price__
buckets h=210
- @v1 ![tagged-tents] The same price for every order
  - @v1b Use __@v1c the formula__
- @v2 ![price-list] A lower price for big orders
  - @v2b Compare __@v2c* the totals__
```

Now the supplier calls with an offer. If Panda orders at least 4,000 at a time, it'll take [ti1] 1% off the price. Is that worth it? [w1] The tents cost $25, so 1% is only [w1b] a quarter. [w2] But on 40,000 tents, that's [w2b] $10,000 a year. [w3] And what do bigger orders cost? You just saw it. 4,000 at a time is [w3b] $2,500 more to order and hold. [w4] So yes, take it. Panda's ahead by [w4b] $7,500. [limit] So was the formula wrong? No. [ti2] It assumes that there's only one price. [v1] If the price is the same for every order, [v1b] use [v1c] the formula. [v2] If it isn't, [v2b] add up [v2c] both totals, and compare them.

## When to order (reorder)

```screen
# What if it waits until __@ti0=yellow there are 800 left__?
[left 38]
image delivery-truck 1:1 w=460
[right]
table Panda Industries' best tent |
- @r1 Sold in a day: 40,000 ÷ 250 | __@r1b 160__
- @r2 The lead time | __@r2b 5 days__
- (total) @r3 Sold while it waits | ((@r3b=black 800))
text @r3c One busy week, and __@r3d=yellow it runs out__
--- @chart
# Order while there are still __@ti1* 1,000 left__
[left 64]
chart h=600 w=980 x=0..25 y=0..2400:800 xt="0 Day 0, 12.5 Day 12.5, 25 Day 25" right=60
- @lv line dark 0,2200 12.5,200 12.5,2200 25,200 at=3.2,2250 ;; Tents on hand
- @ss area gray 0,0 0,200 25,200 25,0 at=1,420 ;; Safety stock
- @ro dot green 7.5,1000 at=0.7,880 ;; Order here
- @ar dot dark 12.5,200
[right]
table The reorder point |
- @r6 160 a day × 5 days | __@r6b 800__
- @r4 Safety stock | __@r4b 200__
- (total) @r5 Order at | ((@r5b 1,000))
```

So that's how much to order. When do you do it? [r1] Panda is open 250 days a year, so it sells [r1b] 160 tents a day. [r2] And once it orders, the truck takes [r2b] 5 days. That's called the lead time. [r3] So while it waits, it'll sell [r3b] 800. Now, say that it orders [ti0] when there are 800 left. The last tent goes out just as the truck pulls in. [r3c] That's fine, until [r3d] one busy week. [chart] So look at the pile. [lv] It goes down, and it goes back up when the truck comes. [ss] And Panda keeps a little extra at the bottom. That's its safety stock. [r6] It needs [r6b] 800 for the wait, [r4] plus [r4b] 200 to be safe. [r5] So the reorder point is [r5b] 1,000. [ti1] [ro] Panda orders here, [ar] and the truck gets here before it touches those 200.

## How much extra? (safety)

```screen
# What does it cost __@ti0=yellow to run out__?
table With no safety stock | How often | Tents short | On average
- @e5 A normal week | 70% | 0 | __@e5b 0__
- @e6 A busy week | 20% | 200 | __@e6b 40__
- @e7 A very busy week | 10% | 400 | __@e7b 40__
- (total) @e8 For each order |  |  | __@e8b* 80__
text @e9 80 tents × 20 orders × $2 of rush shipping = __@e9b* $3,200 a year__
--- @levels
# Extra tents __@ti1=yellow cost money, too__
table Safety stock | Cost of running out | Cost to hold | In all
- @e1 0 | @e1a $3,200 | $0 | @e1c __@e1b $3,200__
- @e2 200 | @e2a 800 | 1,000 | @e2c __@e2b* 1,800__
- @e3 400 | @e3a 0 | 2,000 | @e3c __@e3b 2,000__
text @e4 The next 200 cost $1,000 to hold, and save __@e4b=yellow only $800__
```

So why 200? Start with what it costs [ti0] to run out. Say that Panda has no extra tents. [e5] In a normal week, that's [e5b] fine. [e6] But 20% of the time, it's 200 short. 20% of 200 is [e6b] 40. [e7] And 10% of the time, it's 400 short. That's [e7b] another 40. [e8] So on average, it's [e8b] 80 tents short on every order. [e9] It places 20 orders a year, and it pays $2 a tent for rush shipping. That's [e9b] $3,200. [levels] So now try some extra, and remember that [ti1] those tents cost money, too. [e1] With none, [e1a] [e1c] it's [e1b] $3,200. [e2] With 200, [e2a] it still runs out now and then, for $800, and it pays $1,000 to hold them. [e2c] So that's [e2b] $1,800. [e3] With 400, [e3a] it never runs out, but it pays $2,000 to hold them. [e3c] So it's back up to [e3b] $2,000. [e4] Those last 200 cost $1,000 more, and they only save [e4b] $800. So Panda stops at 200.

## Now, the bill (cost)

```screen
# Skipping the discount is __@ti1* a 20-day loan__
timeline 0..30
- @d0 0 Day 0 ;; The bill comes
- @d10 10 Day __@d10b* 10__ ;; Pay $49,000
- @d30 30 Day __@d30b* 30__ ;; Pay $50,000
- @fr span gray 0..10 Free
- @sp span green 10..30 20 days, for $1,000
--- @loan
# So what does __@ti2 that loan cost__?
[left 38]
image hourglass 1:1 w=440
[right]
table Terms of 2/10, net 30 |
- @l1 $1,000 ÷ $49,000, for 20 days | __@l1b 2.04%__
- @l2 365 ÷ 20 days, times a year | __@l2b × 18.25__
- (total) @l3 The cost for a year | ((@l3b 37.24%))
--- @ninety
# It's 2 over 98, __@ti3=yellow not 2 over 100__
buckets h=210
- @m1 ![cash] What it pays
  - @m1b __@m1c $1,000__, for waiting
- @m2 ![safe] What it keeps
  - @m2b __@m2c* $49,000__, for 20 more days
text @m3 Compounded for a year, the cost is __@m3b 44.59%__
```

Now back to that bill. [d0] It came on day 0. The terms are two ten, net thirty. [d10] On [d10b] day 10, Panda can pay $49,000, and it's done. [d30] Or it can wait until [d30b] day 30, and pay $50,000. [fr] The first 10 days are free either way. [sp] But if it waits, it keeps $49,000 for 20 more days, and it pays $1,000 for that. [ti1] So that's a loan. [loan] And what [ti2] does it cost? [l1] $1,000 on $49,000 is [l1b] 2.04%. [l2] And that's just for 20 days. There are [l2b] about 18 of those in a year. [l3] So it's [l3b] more than 37% a year. [ninety] Now, why isn't it just 2%? [m1] Panda pays [m1b] [m1c] $1,000 to wait. [m2] But the money that it gets to keep is [m2b] [m2c] $49,000. It never had the use of the whole $50,000. [ti3] So it's 2 over 98, and not 2 over 100. [m3] And if a question asks for the compounded rate, it's even higher, [m3b] almost 45%.

## So borrow the money (borrow)

```screen
# What does the bank __@ti1 really charge__?
[left 38]
image banker 1:1 w=440
[right]
table To use $90, Panda Industries borrows $100 |
- @k03 The bank keeps 10% of the loan | __@k03b $10__
- @k0 Interest is 6% of the whole loan | __@k0b $6__
- @k01 It can use | __@k01b $90__
- (total) @k02 $6 ÷ $90 | ((@k02b 6.67%))
text @k04 Cost for a year ÷ __@k04b* money that it can use__
--- @rank
# Skipping the discount is __@ti2=yellow the most expensive__
columns h=440
- @k1 green Bank loan | 6.67%
- @k2 Sell its receivables | 9.57%
- @k3 Skip it, and pay on day 60 | 14.90%
- @k4 Skip it, and pay on day 30 | 37.24%
text @k5 Borrow, __@k5b* and take the discount__
--- @latepay
# Paying late __@ti3=yellow costs more than the rate__
[left 38]
image bills 1:1 w=440
[right]
big @o1 A supplier that you pay late can
list
- @o2 Charge __@o2b late fees__
- @o3 Take away __@o3b the discount__
- @o4 Want __@o4b cash up front__ next time
```

But what if Panda doesn't have the money on day 10? Then it should borrow it. So [ti1] what does the bank charge? Say that Panda borrows $100. [k03] The bank makes it leave 10% of that in its account. That's [k03b] $10. [k0] And the interest is 6% of the whole loan, or [k0b] $6. [k01] So Panda pays 6, and it can only use [k01b] $90. [k02] 6 over 90 is [k02b] 6.67%. [k04] For any loan, take what you pay in a year, and divide it by [k04b] what you can really use. [rank] Now compare it. [k1] The bank is 6.67%. [k2] Panda could also sell its receivables, to get the cash sooner. That's called factoring, and here it's 9.57%. [k4] And skipping the discount is more than 37. [ti2] It's the worst one by far. [k3] What about paying late? If Panda waits until day 60, it goes down to about 15%. That's still twice what the bank wants. [k5] So borrow the money, [k5b] take the discount, and pay the bank back later. [latepay] And please don't just pay late. [ti3] That 15% doesn't count everything. [o1] A supplier that you pay late [o2] can charge you [o2b] late fees. [o3] It can take away [o3b] the discount. [o4] And next time, it may want [o4b] cash up front.

## Which day to pay (day)

```screen
# Pay on __@ti1* the last day__ that it's allowed
[left 38]
image calendar 1:1 w=440
[right]
table If you | Pay on
- @u1 Take the discount | __@u1b Day 10__, and not day 4
- @u2 Skip it | __@u2b Day 30__, and not day 20
text @u3 Paying early __@u3b=yellow doesn't save another penny__
```

And don't go too far the other way. [u1] If you're taking the discount, pay on [u1b] day 10. [u3] Paying on day 4 [u3b] doesn't save another penny. It just gives up 6 days of free money. [u2] And if you're not taking it, pay on [u2b] day 30, and not on day 20. Either way, [ti1] use the last day that you've got.

## Three answers (recap)

```screen
# How much, when, and which day
recap
- @r1 :package: How much? | @r1b Where ordering cost __@r1c* equals holding cost__
- @r2 :tag: A price for bigger orders? | @r2b Compare __@r2c* the totals__
- @r3 :truck: When? | @r3b Sales while you wait, __@r3c* plus safety stock__
- @r4 :percent: Take the discount? | @r4b Yes, if you can __@r4c* borrow for less__
- @r5 :calendar: Which day? | @r5b __@r5c* The last day__ of the discount
```

So that's one tent, from the order to the check. [r1] Order the amount [r1b] where the two costs [r1c] are equal. [r2] If a bigger order gets a better price, [r2b] add up [r2c] both totals. [r3] Order again [r3b] while you still have enough to sell until the truck comes, [r3c] plus a little extra. [r4] When the bill comes, find out what it costs to skip the discount. [r4b] If you can [r4c] borrow for less than that, take it. [r5] And pay on [r5b] [r5c] the last day of the discount.

## Where to go next (outro)

[links] [next] In the next video, we'll raise a price. A ferry company does it twice on the same day, by the same 20%. One time it makes more money, and the other time it makes less.
