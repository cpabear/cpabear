---
number: 10.3
title: Step 3: the transaction price
subtitle: One contract, adjusted one feature at a time
bear: coins
strip: Uncertain amounts | Timing | Paid in stock | Paid back
links: Revenue Recognition: the chapter, practice questions, and simulations
question: MCQ-FAR-00513
---

## Read the rest of the contract (hook)

```screen
[left 56]
doc Panda Industries ;; Contract for 10,000 blenders
- @d1 Price | $500,000
- @d2 Rebate to the chain | Up to $40,000
- @d3 Early delivery bonus | $30,000
- @d4 Sell-out bonus | $50,000
- @d5 Stock from the chain | 1,000 shares
- @d6 Shelf space and ads | ($40,000)
[right]
big @q So what is the transaction price?
big @ans! [g:$510,000]
```

Panda Industries sells 10,000 blenders to a chain of stores. [d1] The price is $500,000, and that looks simple, until you read the rest of the contract. [d2] There's a rebate. [d3] There's a bonus for early delivery, [d4] and another one if the blenders sell out. [d5] The chain is paying partly in its own stock. [d6] And Panda has to pay the chain, for shelf space and ads. [q] So what's the transaction price? [ans] It's $510,000. [title] In this video, we'll take that contract one feature at a time, until you can get to that number yourself.

## Two ways to estimate (estimate)

```screen
strip 1
# Two ways to estimate an uncertain amount
[left 54]
table @reb Rebate | Chance | Weighted
- @e1 $0 | 60% | $0
- @e2 $20,000 | 30% | 6,000
- @e3 $40,000 | 10% | 4,000
- (total) @e4 Expected value | | $10,000
small @many For many similar contracts
[right]
table @bon Delivery bonus | Chance
- @m1 $30,000 | 90%
- $0 | 10%
- (total) @m2 Most likely amount | $30,000
small @two For two possible outcomes
```

The transaction price is what Panda expects to be entitled to. So when part of it is uncertain, Panda has to estimate, and there are two ways to do it. [reb] Take the rebate first. The chain gets money back if it buys enough this year, and Panda has hundreds of contracts like this one, so it knows the odds. [e1] 60% of its customers get nothing back. [e2] 30% get $20,000, [e3] and 10% get $40,000. Weight each amount by its chance, [e4] and the expected value is $10,000. [many] That works well when you have many similar contracts. [bon] The delivery bonus is another story, because it's all or nothing. [m1] Panda has a 90% chance of making the date. Expected value would give you $27,000. But there's no way for Panda to end up with $27,000. [m2] It'll get the full $30,000, or it'll get zero. [two] So with only two outcomes, use the most likely amount.

## Could Panda have to give it back? (constraint)

```screen
strip done 1 @sum $520,000
# An estimate still has to pass one test
note @con The constraint ;; Count it only if it is probable that no significant reversal will come.
table tight Estimate | What decides it | In the price?
- @r Rebate, $10,000 | Hundreds of past contracts | @ry **Yes**
- @b Delivery bonus, $30,000 | Panda's own schedule | @by **Yes**
- @s Sell-out bonus, $50,000 | Shoppers, and ==@new a new model== | @sn **Not yet** ;; @again Look again later
```

But an estimate doesn't go straight into the price. It has to pass a test first, and that test is called the constraint. [con] Include an amount only to the extent it's probable that you won't have to reverse a significant part of your revenue later. [r] Panda has a long record with rebates, [ry] so that estimate is solid. [b] The delivery date depends on its own schedule, and it's well ahead, [by] so the bonus goes in. [s] Now the other bonus. The chain pays $50,000 more if the blenders sell out by the end of the year. That's up to shoppers, [new] and it's a brand-new model. If Panda counts that money now, it may have to take it all back. [sn] So it stays out. [again] That's not forever. Panda looks again at every reporting date. [sum] So far, that's $500,000, minus $10,000, plus $30,000. We're at $520,000.

## Who is waiting? (timing)

```screen
strip 2
strip done 2 @none No change
# A year or less apart? Ignore the interest
timeline 0..12 pad=200
- @ship 0 Delivery
- @pay 2 w=300 Payment ;; 60 days later
- @year 12 One year
- @exp! span green 0..12 No adjustment needed
note @long What if the gap is longer than a year? ;; Look for a **significant financing component**.
--- @far
# Whoever waits is the lender
[left 50]
cap @far Panda delivers, then waits
timeline 0..2 pad=110
- @far+0.4 0 Oven delivered
- 2 $110,250 paid
- span gray 0..2 Two years at 5%
table
- @l1 Revenue | $100,000
- @l2 Interest income | $10,250
[right]
cap @flip The customer pays, then waits
timeline 0..2 pad=110
- @flip+0.4 0 $100,000 paid
- 2 Oven delivered
- span gray 0..2 Two years at 5%
table
- @b1 Revenue | $110,250
- @b2 Interest expense | $10,250
```

Next, timing. [ship] Panda delivers the blenders, [pay] and the chain pays 60 days later. In theory, there's a little interest hiding in that price. [year] But when delivery and payment are expected to be a year or less apart, [exp] Panda is allowed to ignore it. That's a practical expedient, [none] so nothing changes here. [long] What if the gap were longer? Then part of the price may really be interest. If it's big enough to matter, that's a significant financing component, and it can run in either direction. [far] Say that Panda delivers a big oven today, and the customer pays $110,250 two years from now. That includes 5% interest. [l1] The cash price today would be $100,000, so that's the revenue. [l2] The rest is interest income, because Panda is the one waiting. It's the lender. [flip] Now turn it around. The customer pays $100,000 today, and Panda delivers in two years. The customer is waiting, so Panda is the borrower. What it owes grows at 5% a year. [b1] When the oven finally arrives, that has reached $110,250, and all of it is revenue. [b2] The $10,250 is interest expense. The numbers are the same, but they've switched places.

## Which day's price? (noncash)

```screen
strip 3
strip done 3 @in $540,000
# Stock counts at its price on the first day
[left 58]
chart h=520 x=0..10 y=10..30:10 $ xt="0 Contract signed, 10 Delivery" right=60
- @sign line dark 0,20 1.5,19 3,21.5 4.5,21 6,23.8 7.5,24 8.8,25.5 10,26 dur=2.6
- @sign dot green 0,20 at=0.2,16.4 ;; $20
- @del dot dark 10,26 at=8.6,28.2 ;; $26
[right]
eq @calc 1,000 × $20 | @calc+1.5 **= $20,000**
text @move The later rise does not change the price
small @cannot No fair value? Use the standalone selling price of the goods.
```

Third, the stock. The chain is giving Panda 1,000 of its own shares. When you're not paid in cash, the payment counts at its fair value, but on which day? [sign] When the contract was signed, the stock was at $20. [del] By the time Panda delivers, it's at $26. [calc] Use the first day, at contract inception. 1,000 shares at $20 is $20,000. [move] The rise to $26 is real, but it comes from the stock market, not from selling blenders. So it doesn't change the transaction price. [cannot] And if you can't get a fair value at all, fall back on the standalone selling price of the goods. [in] That brings us to $540,000.

## Money going the wrong way (paidback)

```screen
strip 4
strip done 4 @out $510,000
# What did Panda get for its $40,000?
stack max=25 A good spot on the shelf: $25,000
- @shelf green 25 $25,000 ;; Nothing distinct in return, so it cuts the price
stack max=25 Ads, made by the chain: $15,000
- @ads gray 10 $10,000 ;; @exp Advertising expense
- @over green 5 $5,000 ;; Cuts the price too
text @cut Off the transaction price: **$30,000**
```

Last, some money goes the wrong way, from Panda back to its customer. When you see that, start by treating it as a discount. [shelf] $25,000 is for a good spot on the shelf. Panda doesn't get a distinct good or service for that, so all of it comes off the price. [ads] The other $15,000 is for ads. The chain has a studio, and it makes them for Panda. That's a real service, and it's worth $10,000. [exp] So $10,000 is an advertising expense, just as it would be from anyone else. [over] The extra $5,000 isn't for ads. It's a discount with another name on it. [cut] Altogether, $30,000 comes off the price. [out] And that's how you get to $510,000.

## A discount nobody wrote down (concession)

```screen
# Did Panda choose it, or can the customer not pay?
stack max=500 The price is $500,000, but Panda chooses to accept less
- @keep gray 400 $400,000 ;; @p1 Revenue
- @conc green 100 $100,000 ;; Price concession
stack @later max=500 A year later, the customer cannot pay it all
- @coll gray 300 $300,000 ;; What Panda expects to collect
- @loss dark 100 $100,000 ;; Credit loss
text @p2 The credit loss is **an expense**, and revenue stays at $400,000
```

One more thing can shrink a price, and it may not be in the contract at all. Say that Panda is trying to break into a new region. The contract says $500,000, [keep] but Panda expects to accept $400,000, just to get in the door. [conc] That $100,000 is an implicit price concession. It's Panda's own choice, so it comes out of the price, [p1] and revenue is $400,000. When you test whether collection is probable, back in step one, you use the $400,000 too. [later] Then things change. The customer runs into trouble, [coll] and Panda expects to collect only $300,000. [loss] Panda didn't choose that. The customer just can't pay. [p2] So it's a credit loss, which is an expense, and revenue stays at $400,000. On the exam, ask whose decision it was.

## The whole thing on one screen (recap)

```screen
# From $500,000 to $510,000
bridge h=430 min=400 max=560 $
- @go (start) Contract | 500
- @g1 Rebate | -10
- @g2 Delivery bonus | +30
- @g3 Stock | +20
- @g4 Shelves, ads | -30
- @g5 (total) Final price | 510
small @go In thousands of dollars. The bars start at $400.
--- @rules
# Four features, four rules
recap
- @r1 Uncertain amounts | @r1b Estimate, then test for a reversal
- @r2 More than a year apart | @r2b Adjust, if the interest is significant
- @r3 Paid in stock or goods | @r3b Fair value on the first day
- @r4 Paid back to the customer | @r4b A discount, if it buys nothing
```

Here's the whole contract. [go] Start at $500,000. [g1] Take off the expected rebate, [g2] and add the delivery bonus. [g3] Add the stock, [g4] and subtract what goes back to the customer. [g5] The transaction price is $510,000. [rules] And here are the rules. [r1] For an uncertain amount, [r1b] estimate it, then ask if you might have to give it back. [r2] For a gap of more than a year, [r2b] separate the price from the interest, if it's significant. [r3] For stock or goods, [r3b] use fair value on the first day. [r4] And money back to the customer [r4b] is a discount, unless it pays for something distinct.

## Your turn (question)

Now you try one from the book. Bear Co. sells to a retailer, and it pays that retailer for two things. Take each payment by itself, and ask what Bear got for it. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# Bear's revenue is $562,000
[left 56]
stack max=20 What Bear paid for ads: $20,000
- @b1 gray 12 $12,000 ;; Expense
- @b2 green 8 $8,000 ;; Off the price
table fit
- @a1 Sales | $600,000
- @a2 Shelf placement | (30,000)
- @a3 Ads, above fair value | (8,000)
- (double) @ok Revenue | $562,000
[right]
answers
- @ok $562,000
- @w1 $570,000 ;; Takes off only the shelf fee
- @w2 $580,000 ;; Takes off only the ads
- @w3 $600,000 ;; Takes off nothing
```

[a1] Bear sold $600,000 of products. [a2] The $30,000 is for a good spot on the shelf. Bear gets nothing distinct for that, so all of it comes off the price. [b1] The ads are a real service, and they're worth $12,000, so that much is an advertising expense. [b2] But Bear paid $20,000. The other $8,000 is a discount, [a3] so it comes off, too. [ok] That makes $562,000. Now the wrong answers. [w1] $570,000 treats all $20,000 for the ads as an expense, and misses the extra $8,000. [w2] $580,000 has the two payments switched. It takes off the ads, and expenses the shelf fee. [w3] And $600,000 treats both of them as expenses.

## Where to go next (outro)

That's step three. [links] The full chapter is free on cpabear.com, along with practice questions and simulations. [next] In the next video, we'll take a price and split it between the promises, and you'll see how one extra fact can change every number. [date] See you there.
