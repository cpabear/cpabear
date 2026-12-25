---
number: 4.5
title: Estimating inventory: // gross profit and retail methods
subtitle: How much was there, when nobody can count it?
bear: calculator
question: MCQ-FAR-01122
---

## After the flood (hook)

```screen
# How much was in the store?
[left 52]
doc Grizzly's records ;; January 1 to August 31
- @d1 Inventory, January 1 | $60,000
- @d2 Purchases | 240,000
- @d3 Net sales | 320,000
[right]
list plain
- @pct "We make **25%**"
- @six Of **sales**? $60,000 was there
- @four Of **cost**? $44,000 was there
```

On August 31, a flood wipes out one of Grizzly Inc.'s stores. There's nothing left to count, and the insurance company wants to know how much was in there. [d1] The office still has its records. They show what the store started the year with, [d2] what it bought, [d3] and what it sold. [pct] And the store's manager adds one more thing: we always make 25%. [six] If that means 25% of sales, there was $60,000 of inventory in the store. [four] If it means 25% of cost, there was $44,000. [title] In this video, you'll learn how to work out inventory without counting it, and why that one word is worth $16,000.

## Sold, or still there (split)

```screen
# Whatever was not sold was still there
stack max=300000 What the store had: $300,000
- @o1 gray 60000 $60,000 ;; On January 1
- @o2 gray 240000 $240,000 ;; Bought since then
stack max=300000 Where it went
- @sold gray 240000 ? ;; Sold, at cost
- @left green 60000 ? ;; In the store
text @est Estimate the first part, and you have the second
```

The idea is simple. [o1] The store started with $60,000 of goods, [o2] and it bought $240,000 more. So it had $300,000 of goods to sell this year. We call that goods available for sale. [sold] By August 31, every bit of it was either sold, [left] or still in the store. There's nowhere else for it to be. So if you can work out the cost of what was sold, the rest must have been in the store. [est] And we know how much was sold. It just isn't in the right prices yet. Sales are what customers paid, and inventory is at cost.

## The gross profit method (gp)

```screen
# Take the profit out of sales
table If gross profit is 25% of sales | Amount
- @g1 Net sales | $320,000
- @g2 Cost, the other 75% | $240,000
stack max=300000 Goods available for sale: $300,000
- @g3 gray 240000 $240,000 ;; Sold
- @g4 green 60000 $60,000 ;; In the store
```

That's where the 25% comes in. Let's say that the manager means gross profit, as a percentage of sales. [g1] Customers paid $320,000. If 25% of that was profit, [g2] then the other 75% was cost, and that's $240,000. [g3] So out of the $300,000, about $240,000 was sold, [g4] and $60,000 was in the store. That's the gross profit method. Take what you had, and take off the estimated cost of goods sold. The 25% comes from past years, so it only works if this year looks like them.

## 25% of what? (markup)

```screen
# 25% of the price, or 25% of the cost?
stack max=125 Gross profit of 25%: measured on the price
- @m1 gray 75 $75 ;; Cost
- @m2 green 25 $25 ;; Profit
stack max=125 Markup of 25%: measured on the cost
- @m3 gray 100 $100 ;; Cost
- @m4 green 25 $25 ;; Profit
eq @m5 $25 ÷ $125 | @m6 = **20%** of the price
--- @again
# So a markup on cost changes the answer
table | 25% of sales | 25% of cost
- @n1 Net sales | $320,000 | $320,000
- @n2 To get to cost | × 75% | ÷ 1.25
- @n3 Cost of goods sold | $240,000 | $256,000
- @n4 (total) In the store | $60,000 | $44,000
```

Now for the trap. Suppose the manager means a markup on cost. [m1] With a gross profit of 25%, something that sells for $100 cost $75, [m2] and the profit is $25. The percentage is measured on the price. [m3] With a markup of 25%, you start from the other end. Something costs $100, [m4] you add 25% of that, and you sell it for $125. [m5] The profit is $25 out of $125, [m6] and that's only 20% of the price. So a 25% markup on cost is the same thing as a 20% gross profit on sales. [again] Go back to the store. [n1] Sales are still $320,000. [n2] But now sales are 125% of cost, so divide by 1.25. [n3] Cost of goods sold is $256,000, [n4] and that leaves only $44,000 in the store. Same records, same 25%, and a different answer. So on the exam, circle the words after the percent sign.

## Where an estimate is good enough (where)

```screen
# It is an estimate, so it has limits
cards
- @w1 :umbrella: Insurance claims ;; After a fire or a flood
- @w2 :calendar-days: Interim reports ;; With no count until year-end
- @w3 :search-check: Checking the books ;; Is this number reasonable?
text @w4 **Not allowed** in annual financial statements
```

Where can you use this? [w1] For an insurance claim, like this one. [w2] For interim reports, when a company doesn't want to stop and count every quarter. [w3] And as a check, to see whether the number in the books is reasonable. [w4] But not in annual financial statements. GAAP doesn't allow the gross profit method there. For the year-end balance sheet, you need something better than a percentage from the past.

## The retail inventory method (retail)

```screen
# Stores know their prices, so start there
table | Cost | Retail
- @r1 Beginning inventory | $40,000 | $70,000
- @r2 Purchases | 200,000 | 310,000
- @r3 Net markups | | 20,000
- @r4 (total) Goods available | $240,000 | $400,000
eq @r5 $240,000 ÷ $400,000 | @r6 **= 60%** cost-to-retail ratio
--- @shelf
# Then turn the price tags back into cost
stack max=400000 Goods available, at retail: $400,000
- @s1 gray 350000 $350,000 ;; $325,000 sold, and $25,000 of markdowns
- @s2 green 50000 $50,000 ;; On the shelves
eq @s3 $50,000 × 60% | @s4 **= $30,000** at cost
```

For that, many stores use the retail inventory method. A store has thousands of things on its shelves. The price is right there on every tag, but the cost isn't. So the store keeps two columns, cost and retail. Here's another of Grizzly's stores. [r1] It started the year with goods that cost $40,000, and were priced at $70,000. [r2] It bought more, and wrote those down both ways. [r3] Then it raised some prices. Those are net markups, and they only change the retail column. [r4] So its goods cost $240,000, and they were priced at $400,000. [r5] Divide one by the other, [r6] and cost is 60% of retail. That's the cost-to-retail ratio. [shelf] [s1] Customers bought $325,000 of those goods, and Grizzly marked some prices down by $25,000. [s2] So there should be $50,000 left on the shelves, at retail. [s3] Take 60% of that, [s4] and inventory is $30,000 at cost. And at year-end, the store can count its shelves at the price on the tag, and use the same 60%.

## Markdowns: in the ratio, or out? (conv)

```screen
# Leaving markdowns out gives a lower number
table | Conventional | Average cost
- @v1 Cost | $240,000 | $240,000
- @v2 Retail | $400,000 | $375,000
- @v3 Ratio | 60% | 64%
- @v4 (total) Inventory at cost ;; $50,000 of retail | $30,000 | $32,000
text @v5 Conventional is close to the **lower of cost or market**
```

Did you notice what we did with the markdowns? We took them off the shelves, but we didn't put them in the ratio. That's the conventional method. [v1] It uses the $240,000 of cost, [v2] over the $400,000, before any markdowns. [v3] The other version, average cost, takes the markdowns off first. That's $375,000, and a ratio of 64%. [v4] So average cost gives you $32,000, and conventional gives you $30,000. [v5] The conventional answer is lower on purpose. It's meant to come out close to the lower of cost or market. Either way, the markdowns come off the shelves. The only question is whether they're in the ratio.

## Where everything else goes (extras)

```screen
# Does it change what you had to sell?
table Yes: before the ratio | No: after it, like a sale | Leave it out
- @y1 Freight-in [q:cost] | @z1 Employee discounts | @k1 Sales discounts
- @y2 Purchase returns [q:both] | @z2 Normal shrinkage |
- @y3 Purchase discounts [q:cost] | |
- @y4 A break-in or fire [q:both] | |
```

Real records have a few more lines, and there's one question that sorts them. Does it change the goods that you had to sell? If it does, it goes in before you work out the ratio. [y1] Freight-in adds to cost, and only to cost, because nobody puts freight on a price tag. [y2] Purchase returns come out of both columns. [y3] Purchase discounts come out of cost. [y4] And an abnormal loss, like a break-in, comes out of both. If it doesn't, it comes off the retail column afterward, just like a sale. [z1] That's employee discounts, [z2] and the normal shrinkage that every store has. [k1] And sales discounts don't go anywhere. The customer paid a little less cash, but what's on the shelves didn't change.

## The whole thing on one screen (recap)

```screen
# Two ways to estimate
recap
- @c1 Goods available, less what was sold | @e1 What is left
- @c2 25% gross profit on sales | @e2 Cost is 75% of sales
- @c3 25% markup on cost | @e3 Sales ÷ 1.25
- @c4 Retail method | @e4 What is left at retail × the ratio
- @c5 Conventional ratio | @e5 Markups in, markdowns out
```

Here it is on one screen. [c1] Take the goods you had, less the cost of what was sold, [e1] and that's what's left. [c2] If gross profit is 25% of sales, [e2] cost is 75% of sales. [c3] If the markup is 25% of cost, [e3] divide sales by 1.25. [c4] With the retail method, find what's left at retail, [e4] and multiply by the ratio. [c5] And for the conventional ratio, [e5] markups go in, and markdowns stay out.

## Your turn (question)

Now you try one from the book. It's a store with two columns again, cost and retail. The first sentence tells you which version of the method to use, so read that one twice. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# For average cost, markdowns go in the ratio
table Polar's records | Cost | Retail
- @a1 Beginning inventory | $45,000 | $75,000
- @a2 Purchases | 189,000 | 290,000
- @a3 Net markups | | 15,000
- @a4 Net markdowns | | (20,000)
- @a5 (total) Goods available | $234,000 | $360,000
eq @a6 $234,000 ÷ $360,000 | @a7 **= 65%** cost-to-retail ratio
--- @shelf
# Polar Co.: $52,000
[left 54]
table tight What is left | Amount
- @b1 Goods available, at retail | $360,000
- @b2 Net sales | (280,000)
- @b3 (total) On the shelves, at retail | $80,000
- @b4 Cost-to-retail ratio | × 65%
- @ok (double) Inventory, at cost | $52,000
[right]
answers
- @w1 $44,087 ;; Forgets the markups
- @w2 $49,263 ;; The conventional method
- @ok $52,000
- @w3 $65,000 ;; Markdowns still on the shelves
```

Polar wants average cost, so the markdowns go in the ratio. [a1] Start with what it had, [a2] and add what it bought. [a3] Then the markups raise the retail column, [a4] and the markdowns lower it. [a5] That's $234,000 at cost, and $360,000 at retail. [a6] Divide one by the other, [a7] and cost is 65% of retail. [shelf] Now find what's still on the shelves. [b1] The $360,000 already has the markdowns taken off, [b2] so just take off the $280,000 of sales. [b3] That leaves $80,000, at retail. [b4] Take 65% of that, [ok] and the inventory is $52,000 at cost. Now the wrong answers. [w1] $44,087 forgets the markups, both in the ratio and on the shelves. [w2] $49,263 is the conventional method, which leaves the markdowns out of the ratio. It's a real method, but it isn't the one that Polar uses. [w3] And $65,000 has the right ratio, but it never takes the markdowns off the shelves. They come off whichever version you use.

## Where to go next (outro)

That's how you estimate inventory. [links] The full chapter is free on cpabear.com, along with practice questions. [next] In the next video, we can count the goods again, and the count doesn't match the books. We'll find out why. [date] See you there.
