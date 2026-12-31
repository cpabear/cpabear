---
number: 6.6
title: How much to order, // and when to pay for it
subtitle: 2,000 tents at a time, and never on day 4
bear: laptop
question: MCQ-BAR-00404
links: Managing Receivables, Inventory, and Payables: the chapter, its practice questions, and a simulation
---

## Only two percent (hook)

```screen
# Would you pay 20 days early to save 2%?
[left 54]
doc Invoice: 2,000 tents ;; To Panda Industries
- @a Amount due | $50,000
- @b If you pay by day 10 | $49,000
- @c If you pay by day 30 | $50,000
[right]
note @q A 2% discount ;; It looks too small to bother with
note @d Waiting for day 30 ;; ==@d+1 Costs 37% a year==
image working-capital-pipes 1:1 w=310
```

[a] Panda Industries just got a bill for some tents. It's $50,000. [b] If Panda pays by day 10, it's only $49,000. [c] If not, the whole thing's due on day 30. [q] So that's 2%, and somebody in accounting says, let's just keep the money for a few more weeks. [d] That's like borrowing at 37% a year. We'll see why. But first, there's a question that comes before the bill. Why did Panda order 2,000 tents, and not 1,000, or 4,000? [title] In this video, we'll work out how much to order, when to order it, and which day to pay for it.

## Big orders or small ones (saw)

```screen
# A bigger order sits in the warehouse longer
[left 60]
chart h=560 x=0..50 y=0..4000:1000 xt="0 Day 0, 25 Day 25, 50 Day 50" right=50
- @b1 line gray 0,4000 25,0 25,4000 50,0 at=6,3700 ;; Orders of 4,000
- @s1 line green 0,1000 6.25,0 6.25,1000 12.5,0 12.5,1000 18.75,0 18.75,1000 25,0 25,1000 31.25,0 31.25,1000 37.5,0 37.5,1000 43.75,0 43.75,1000 50,0 at=28.5,1350 ;; Of 1,000
[right]
table Panda's best tent |
- @n1 Sold in a year | 40,000
- @n2 To place an order | $250
- @n3 To hold one a year | $5
note @av On average ;; Half an order is sitting there
```

[n1] Panda sells 40,000 of its best tent in a year, about the same number every day. [b1] It could order 4,000 at a time. The pile comes in, it goes down for 25 days, and then the next truck shows up. [s1] Or it could order 1,000 at a time, and a truck shows up every week or so. Which one's cheaper? There are two costs, and they pull against each other. [n2] Every order costs $250 to place and to check in. So small orders cost more to place. [n3] And holding one tent for a year costs $5, for the space, the insurance, and the money that's tied up in it. So big orders cost more to hold. [av] The pile goes from full to empty, so on average, half of an order is sitting in the warehouse.

## Where the two costs meet (eoq)

```screen
# The cheapest order is where the two costs are equal
[left 60]
chart h=580 x=500..4500 y=0..20000:5000 $ xt="500 Small orders, 4500 Large orders" right=50
- @o line gray 500,20000 600,16667 700,14286 800,12500 900,11111 1000,10000 1200,8333 1400,7143 1700,5882 2000,5000 2500,4000 3000,3333 3500,2857 4000,2500 4500,2222 at=3700,1300 ;; Ordering
- @h line dark 500,1250 4500,11250 at=3500,7400 ;; Holding
- @t line green 530,20193 600,18167 700,16036 800,14500 900,13361 1000,12500 1200,11333 1400,10643 1700,10132 2000,10000 2500,10250 3000,10833 3500,11607 4000,12500 4500,13472 at=3100,13200 ;; Total
- @m dot green 2000,10000 at=1700,12000 ;; 2,000 tents
[right]
table At 2,000 | A year
- @c1 20 orders × $250 | $5,000
- @c2 1,000 tents × $5 | 5,000
- (total) @c3 Total | $10,000
--- @f
# One formula finds the bottom of the curve
[left 54]
table Economic order quantity |
- @f1 2 × demand for the year | 2 × 40,000
- @f1b × cost of an order | × $250
- @f2 ÷ cost to hold one | ÷ $5
- @f3 All of that | 4,000,000
- (total) @f4 Its square root | 2,000
[right]
table Order size | Cost a year
- @g1 1,000 | $12,500
- (hl) @g2 2,000 | $10,000
- @g3 4,000 | $12,500
```

Put both of them on one chart. [o] Ordering costs drop fast as the orders get bigger, because there are fewer of them. [h] Holding costs go up in a straight line. [t] Add them together, and you get a curve like a bowl. [m] The bottom of it is at 2,000 tents. [c1] That's 20 orders a year, for $5,000. [c2] On average, there are 1,000 tents in the warehouse, and that's another $5,000. The two costs are equal, and that's not a coincidence. It always happens at the bottom. [c3] $10,000 in all. [f] The formula for that point is the economic order quantity. [f1] Two, times the demand for the year, [f1b] times the cost of an order. [f2] Divide by the cost to hold one. [f3] And then take the square root. People forget the last step, and they get 4,000,000 tents. [f4] It's 2,000. [g2] Now look how flat the bowl is. [g1] If you order half as much, [g3] or twice as much, it only costs $2,500 more. Remember that, because you're about to use it.

## The supplier makes an offer (try)

```screen
# Is 1% off worth a bigger order?
[left 58]
table The offer |
- @f1 Discount, at 4,000 a time | 1%
- @f2 Price of a tent | $25
- @f3 Tents in a year | 40,000
- @f4 To order and hold, at 2,000 | $10,000
- @f4+1 To order and hold, at 4,000 | $12,500
[right]
countdown Should Panda take the offer?
image warehouse 1:1 w=290
--- @done
# The EOQ is not the answer when the price changes
[left 68]
table Orders of 4,000 | A year
- @w1 Saved: 1% × $25 × 40,000 | $10,000
- @w2 More to order and hold | (2,500)
- (total) @w3 Panda is ahead by | $7,500
[right]
image eoq-order-cycle 1:1 w=380
```

The supplier calls. [f1] If Panda orders at least 4,000 at a time, it'll take 1% off the price. [f2] The tents cost $25, [f3] and Panda buys 40,000 a year. [f4] And you just saw what 4,000 at a time costs to order and hold. So should Panda do it? [stop] Stop the video here, and work it out. [pause 8] [done] [w1] 1% of $25 is only a quarter, but on 40,000 tents, that's $10,000. [w2] The bigger orders cost $2,500 more. [w3] So yes, take it. Panda's ahead by $7,500. The formula assumes that the price is the same for every order. When it isn't, compare the totals.

## When to order (reorder)

```screen
# Order while there are still 1,000 left
[left 66]
chart h=560 x=0..25 y=0..2400:800 xt="0 Day 0, 12.5 Day 12.5, 25 Day 25" right=50
- @lv line dark 0,2200 12.5,200 12.5,2200 25,200 at=3.2,2250 ;; Tents on hand
- @ss area gray 0,0 0,200 25,200 25,0 at=1,420 ;; Safety stock
- @ro dot green 7.5,1000 at=1.2,1000 ;; Order here
- @ar dot dark 12.5,200
[right]
table Reorder point |
- @r1 Sold in a day | 160
- @r2 Lead time | 5 days
- @r3 160 × 5 | 800
- @r4 Safety stock | 200
- (total) @r5 Order at | 1,000
```

So that's how much. When? [lv] Here's the pile again, going down. [r1] Panda sells 160 tents a day, [r2] and the truck takes 5 days. That's the lead time. [r3] So it'll sell 800 while it waits. If it orders when there are 800 left, the last tent goes out just as the truck pulls in. That's fine, until one busy week. [ss] So Panda keeps 200 extra. [r4] That's safety stock. [r5] And it orders when it gets down to 1,000. [ro] Here, [ar] and the truck gets here before it touches those 200. Why 200, and not 400? Because extra tents cost money too. You keep adding them for as long as the next ones save you more than they cost to hold.

## Now, the bill (bill)

```screen
# Skipping the discount is a 20-day loan
timeline 0..30
- @d0 0 Day 0 ;; The bill comes
- @d10 10 Day 10 ;; Pay $49,000
- @d30 30 Day 30 ;; Pay $50,000
- @sp span green 10..30 20 days for $1,000
table What the loan costs |
- @l1 $1,000 ÷ $49,000, for 20 days | 2.04%
- @l2 365 ÷ 20 | 18.25 times a year
- (total) @l3 2.04% × 18.25 | 37.24%
```

Now back to that bill. [d0] It came on day 0. [d10] On day 10, Panda can pay $49,000, and it's done. [d30] Or it can wait until day 30, and pay $50,000. So think of it as a loan. [sp] Panda keeps $49,000 for 20 more days, and it pays $1,000 for that. [l1] $1,000 on $49,000 is a little more than 2%. It's 2 over 98, not 2 over 100, because Panda never has the use of the whole $50,000. [l2] And that's just for 20 days. There are about 18 of those in a year. [l3] So it's more than 37% a year. It's 20 days and not 30, because the first 10 are free either way. If a question asks for the compounded rate, it's even higher, about 45%.

## So borrow the money (borrow)

```screen
# The bank is a lot cheaper than the supplier
[left 68]
columns h=430 $
- @k1 green Bank line | 6.67%
- @k2 Skip it, and pay on day 60 | 14.90%
- @k3 Skip it, and pay on day 30 | 37.24%
note @k4 Pay on day 10 ;; Not on day 4, and not on day 60
[right]
image cash 1:1 w=380
```

But what if Panda doesn't have the money on day 10? Then it should borrow it. [k1] The bank charges 6.67%, once you count the balance that it makes Panda keep there. [k3] That's a lot less than 37. So borrow, take the discount, and pay the bank back later. [k2] What about just paying late? If Panda skips the discount and doesn't pay until day 60, the rate goes down to about 15%. That's still twice what the bank wants, and the supplier will remember it. [k4] And don't go too far the other way. If you're taking the discount, pay on day 10. Paying on day 4 doesn't save another penny.

## Three answers (recap)

```screen
# How much, when, and which day
recap
- @r1 How much? | @r1b Where ordering cost = holding cost
- @r2 Is there a price break? | @r2b Compare the totals
- @r3 When? | @r3b Daily sales × lead time + safety stock
- @r4 Take the discount? | @r4b Yes, if you can borrow for less
```

So that's one tent, from the order to the check. [r1] Order the amount [r1b] where the two costs are equal. [r2] If a bigger order gets a better price, [r2b] add up both sides. [r3] Order again [r3b] while you still have enough to get you to the truck, plus a little extra. [r4] And when the bill comes, find out what it costs to skip the discount. [r4b] If you can borrow for less than that, borrow, and pay on the last day of the discount.

## One from the book (question)

Here's one from the book. It's Panda again, with a different supplier, and different terms. The discount's bigger, but there's also a lot more time to pay. It asks for the simple formula, so don't compound it. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# 3 over 97, for 50 more days
[left 52]
table 3/10, net 60 |
- @a What waiting costs | 3 ÷ 97 = 3.09%
- @b Extra days | 60 - 10 = 50
- @c Times a year | 365 ÷ 50 = 7.3
- (total) @d Annual cost | 22.58%
[right]
answers
- @x1 18.81% ;; Uses all 60 days
- @x2 21.90% ;; 3%, not 3 ÷ 97
- @ok 22.58%
- @x3 24.90% ;; Compounded
```

[a] Panda pays $3 to keep $97. That's a little over 3%. [b] It gets 50 extra days for that, because the first 10 are free. [c] There are 7.3 of those in a year. [d] Multiply, [ok] and it's 22.58%. [x1] If you got 18.81, you counted all 60 days. [x2] 21.9 is 3% of the full price, but Panda never had the full price to use. [x3] And 24.9 is right if you compound it, but the question asked for the simple one. Did you use the 6.67%? You don't need it for this. It's there so that you can say what to do next, which is to borrow at 6.67, and take the discount.

## Where to go next (outro)

[links] The full chapter is free on cpabear.com, along with practice questions and a simulation on order sizes, safety stock, and discounts. [next] In the next video, we'll raise a price. A ferry company does it twice on the same day, by the same 20%. One time it makes more money, and the other time it makes less. [date] See you there.
