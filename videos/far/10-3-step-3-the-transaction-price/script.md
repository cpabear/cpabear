---
number: 10.3
title: Step 3: the transaction price
subtitle: What is on the paper, and what you expect to keep
bear: coins
voice: Tegan
spoken: shine
links: Revenue Recognition: the chapter, practice questions, and simulations
---

## The price on the invoice (hook)

```screen
# The invoice is __@ti1 not always the revenue__
[left 38]
image invoice 1:1 w=460
[right]
big @h1 The transaction price
list plain
- @h2 What a company __@h2b* expects to be entitled to__
- @h3 It can be __@h3b less than the invoice__, or more
--- @bms
# Bristol Myers Squibb __@ti2 keeps about half__
logo bristol-myers-squibb
columns h=420 $
- (legend) gray In billions, for 2025
- @b1 Gross sales, // at full price | ((@b1b=black 88.1))
- @b2 Net sales, // its revenue | ((@b2b 46.8))
small Product sales, from Bristol Myers Squibb's Form 10-K for 2025
--- @why
# It takes the rest off __@ti3 on the day of the sale__
logo bristol-myers-squibb
[left 36]
image medicine 1:1 w=430
[right]
big @y1 About $41.3 billion, in 2025
list plain
- @y2 __@y2b Rebates__, __@y2c discounts__, and __@y2d returns__
- @y3 It __@y3b* estimates them__, and does not wait
small Bristol Myers Squibb's Form 10-K for 2025
```

You'd think that revenue is just the number on the invoice, but [ti1] often it isn't. Step three asks for [h1] the transaction price. [h2] That's what a company [h2b] expects to be entitled to. [h3] And it can be [h3b] less than the invoice, or more. [bms] Take Bristol Myers Squibb, which makes medicine. [b1] In 2025, its products sold for [b1b] $88.1 billion at full price. [b2] It recorded [b2b] $46.8 billion of revenue on them. So it [ti2] kept about half. [why] Where did the rest go? [y1] $41.3 billion came off, [y2] mostly for [y2b] rebates and [y2c] discounts, and some for [y2d] returns. And the company doesn't wait to find out how much. [y3] It [y3b] estimates them [ti3] on the day of the sale. [title] In this video, we'll take one contract, and work on its price a piece at a time. We'll [estimate] estimate a rebate and a bonus, [limit] see what to leave out, and [record] record it. Then there's [time] a payment that comes late, or early, [stock] a customer that pays in stock, [back] money that goes the other way, and [less] a price that you never expected to get.

## Two ways to estimate (estimate)

```screen
# Panda Industries sells __@ti1 10,000 blenders__
[left 38]
image blender-order 1:1 w=480 | @pan Panda Industries
[right]
big @c0 The price is __@c0b $500,000__, but...
list plain
- @c1 The stores may earn __@c1b a rebate__
- @c2 The seller may earn __@c2b two bonuses__
- @c3 The stores also pay with __@c3b their own shares__
- @c4 And some money __@c4b goes back__ to the stores
--- @ways
# Uncertain amounts: __@ti4 two ways to estimate__
buckets h=210
- @wa ![packages] Expected value
  - @wa1 For __@wa2 many similar contracts__
- @wb ![signpost] Most likely amount
  - @wb1 For __@wb2 two possible outcomes__
text @vc Together: __@vcb* variable consideration__
--- @reb
# The rebate: __@ti2 weight each amount__
table What the stores get back | The chance | Amount × chance
- @e1 $0 | @e1a 60% | @e1b $0
- @e2 $20,000 | @e2a 30% | @e2b 6,000
- @e3 $40,000 | @e3a 10% | @e3b 4,000
- (total) @e4 __@e4b* Expected value__ | | ((@e4c $10,000))
--- @bon
# The bonus: __@ti3 all or nothing__
[left 42]
stack @m1 max=100 On time?
- @m1 green 90 __@m1b 90%__ ;; Yes: $30,000
- @m2 (hatch) 10 __@m2b 10%__ ;; No: $0
[right]
list
- (x@m3) @m3 $27,000, which is 90% of it // __@m3b=yellow That can never happen__
- (v@m4) @m4 $30,000, __@m4b* the most likely amount__
```

[pan] Panda Industries makes kitchen appliances, and it sells [ti1] 10,000 blenders to a chain of stores. [c0] The price is [c0b] $500,000, but look at the rest of the contract. [c1] The chain may earn [c1b] a rebate. [c2] Panda may earn [c2b] two bonuses. [c3] The chain also gives Panda [c3b] some of its own shares. [c4] And Panda [c4b] has to pay the chain for a few things, too. [ways] Start with [vc] the uncertain amounts, which the rules call [vcb] variable consideration. There are [ti4] two ways to estimate them. [wa] [wa1] Expected value works well when you have [wa2] many similar contracts. [wb] [wb1] The most likely amount is for when there are only [wb2] two possible outcomes. [reb] Take the rebate first. Panda has hundreds of contracts like this one, so it knows the odds. [e1] [e1a] [e1b] 60% of its buyers get nothing back. [e2] [e2a] 30% get $20,000, [e2b] and that's worth $6,000. [e3] [e3a] 10% get $40,000, [e3b] and that's $4,000. [e4] So [ti2] weight each amount by its chance, and add them up. That's [e4b] the expected value, [e4c] $10,000. [bon] Now the first bonus. Panda gets $30,000 if it delivers on time, and [m1] there's a [m1b] 90% chance of that. [m2] [m2b] If it's late, it gets zero. [m3] The expected value would be $27,000, but [m3b] nobody is ever going to pay Panda $27,000. It's [ti3] all or nothing. [m4] So use [m4b] the most likely amount, $30,000.

## What to leave out (limit)

```screen
# One more test: __@ti1 could you have to take it back__?
[left 36]
image scale 1:1 w=440
[right]
big @q0 The constraint
text @q1 Include an estimate only if it is __@q1b* probable__ that // you will not have to __@q1c reverse a significant part__ // of your revenue later
text @q2 In real doubt? __@q2b=yellow Leave it out for now__
--- @tst
# Two pass, and __@ti2=yellow one stays out__
table | How sure is it? | In the price?
- @s1 The rebate, $10,000 | @s1a __@s1b Hundreds__ of contracts like it | @s1c Yes
- @s2 On-time bonus, $30,000 | @s2a The work is __@s2b ahead of schedule__ | @s2c Yes
- @s3 Sell-out bonus, $50,000 | @s3a A new model, and __@s3b=yellow up to shoppers__ | @s3c __@s3d=yellow Not yet__
--- @s4
# __@ti5 So far__, the price is $520,000
table Panda Industries |
- @f5 The contract | $500,000
- @f6 The rebate | ((@f6b=black (10,000)))
- @f7 The on-time bonus | ((@f7b=black 30,000))
- (total) @s5 So far | ((@s5b $520,000))
--- @aga
# And if the blenders __@ti3 do sell out__?
[left 36]
image waiting-line 1:1 w=450
[right]
list plain
- @a1 The estimate gets __@a1b a new look__ // at every reporting date
- @a2 Once the money is safe, __@a2b $50,000__ goes in
- @a3 It is revenue __@a3b* in that period__
```

But an estimate has to pass [ti1] one more test, called [q0] the constraint. [q1] Include an estimate only if it's [q1b] probable that you won't have to [q1c] reverse a significant part of your revenue later. So [q2] if counting the money now could mean taking a lot of it back, [q2b] leave it out for now. [tst] Try it. [s1] [s1a] The rebate is based on [s1b] hundreds of contracts, so that estimate is solid. [s1c] It counts. [s2] The delivery date is up to Panda, [s2a] and it's [s2b] well ahead of schedule. [s2c] So that bonus counts, too. [s3] Now the second bonus. The chain pays $50,000 more if the blenders sell out by the end of the year. [s3a] That's a brand-new model, and it's [s3b] up to shoppers. If Panda counts that money now, it might have to take it all back. [s3c] So [s3d] not yet. It [ti2] stays out. [s4] So where are we [ti5] so far? [f5] Start with the contract. [f6] Take off [f6b] $10,000 for the rebate, [f7] and add [f7b] $30,000 for the bonus. [s5] That's [s5b] $520,000. [aga] What if the blenders [ti3] do sell out? [a1] Panda takes [a1b] a new look at every reporting date. [a2] Once there's no real danger of losing it, the [a2b] $50,000 goes into the price, [a3] and it's revenue [a3b] in that period.

## How the rebate is recorded (record)

```screen
# The rebate is __@ti1 a liability on day one__
[left 34]
image receipts 1:1 w=400
[right]
journal On delivery
- @j1 Dr __@j1b Accounts receivable__ | 500,000
- @j2 Cr __@j2b* Revenue__ | 490,000
- @j3 Cr __@j3b Refund liability__ | 10,000
--- @up
# What if __@ti2 the estimate changes__?
[left 34]
image calendar 1:1 w=400
[right]
cap @u1 In December, it looks more like $20,000
journal December 31, Year 1
- @u2 Dr __@u2b* Revenue__ | 10,000
- @u3 Cr __@u3b Refund liability__ | 10,000
text @u4 It changes __@u4b revenue in this period__, // and __@u4c=yellow not what was already reported__
```

How does an estimate get into the books? Take the rebate alone. [j1] When Panda delivers, it debits [j1b] accounts receivable for the whole $500,000. [j2] But it credits [j2b] revenue for only $490,000. [j3] The other $10,000 is what it expects to give back, so that's [j3b] a refund liability, [ti1] from day one. [up] Now, what if [ti2] the estimate changes? [u1] By December, the chain has bought so much that it looks like the rebate will be $20,000. [u2] So Panda takes another $10,000 out of [u2b] revenue, [u3] and adds it to [u3b] the refund liability. [u4] That goes in [u4b] the period when the estimate changes. It [u4c] doesn't restate what Panda already reported.

## When the cash comes late, or early (time)

```screen
# Paid within a year? __@ti1 Leave it alone__
timeline 0..12 pad=60
- 0 Delivery
- @ex1 2 Payment ;; 60 days later
- @ex2 span green 0..12 __@ex2b One year or less: no interest to take out__
text @ex3 The rules call this __@ex3b* a practical expedient__
--- @lng
# Two years is different: __@ti2 the seller is a lender__
[left 36]
image oven 1:1 w=430
[right]
stack max=110250 The customer pays __@l0 $110,250 in two years__
- @l1 green 100000 __@l1b $100,000__ ;; Revenue
- @l2 gray 10250 __@l2b $10,250__ ;; Interest
text @l3 The rest is __@l3b* interest income__, at 5%
text @l4 It is __@l4b* a significant financing component__
--- @flp
# Turn it around: __@ti3 the customer pays first__
[left 34]
image oven-build 1:1 w=440
text @f5 Then __@f5b it is all revenue__
[right]
cap @gw __@gwb The customer waits__, so the debt grows __@gr2 5% a year__
tacct Contract liability
- @f1 right Cash on day one | 100,000
- @f2 right Year 1 interest | 5,000
- @f3 right Year 2 interest | 5,250
- @f4 right (total) At delivery | ((@f4b 110,250))
--- @two
# The numbers are the same, but __@ti4 they switch places__
table | Paid two years later | Paid two years early
- @t1 Who is waiting? | @t1a __@t1b The seller__ | @t1c __@t1d The customer__
- @t2 Revenue | $100,000 | ((@t2b $110,250))
- @t3 Interest, $10,250 | @t3a __@t3b Income__ | @t3c __@t3d=yellow Expense__
```

Next, timing. [ex1] Panda delivers the blenders, and the chain pays 60 days later. In theory, there's a little interest in that price. [ex2] But if delivery and payment are [ex2b] a year or less apart, a company can choose [ti1] to leave it alone. [ex3] That shortcut is called [ex3b] a practical expedient. [lng] Two years is different. Say that Panda delivers a big oven today, and the customer pays [l0] $110,250 in two years. [l1] The cash price today is [l1b] $100,000, so that's the revenue. [l2] The other [l2b] $10,250 is [l3] [l3b] interest income, because [ti2] Panda is really making a loan. [l4] That's called [l4b] a significant financing component. [flp] Now turn it around. [ti3] The customer pays [f1] $100,000 today, and Panda takes two years to build the oven. [gw] The customer [gwb] is the one that's waiting, so what Panda owes it grows by [gr2] 5% a year. [f2] That's $5,000 in Year 1, [f3] and $5,250 in Year 2. [f4] When the oven is delivered, the liability is [f4b] $110,250, [f5] and [f5b] all of it turns into revenue. [two] Put them side by side. [t1] When [t1a] [t1b] Panda waits for its money, revenue is $100,000, [t3] [t3a] and there's [t3b] interest income. [t1c] When [t1d] the customer waits, [t2] revenue is [t2b] $110,250, [t3c] and there's [t3d] interest expense. The numbers are the same, but [ti4] they switch places.

## When the customer pays in stock (stock)

```screen
# The chain pays with __@ti3 1,000 of its own shares__
[left 38]
image shares 1:1 w=440
[right]
list plain
- @q5 It is not cash, so use __@q5b* the fair value__
- @q6 But on __@q6b which day__?
--- @p0
# Which day's price? __@ti1 The first day's__
chart h=430 x=0..4 y=0..30:10 $ xt="0 Contract signed, 4 Blenders delivered" right=330
- @p0 line gray 0,20 0.5,21.2 1,19.6 1.6,22 2.2,21 3,24.2 3.5,23.6 4,26 dur=2.2
- @p1 (hl@p1b) dot green 0,20 at=0.12,14.5 ;; $20: use this
- @p2 (hl@p2b=yellow) dot gray 4,26 at=4.12,26 ;; $26: ignore it
text @p4 The stock market moved, and __@p4b* the transaction price does not__
--- @val
# __@ti2 1,000 shares__ add $20,000
[left 38]
image price-list 1:1 w=420
[right]
eq @v1 1,000 × $20 | @v1b = ((@v1c **$20,000**))
list plain
- @v2 $520,000 + $20,000 = __@v2b $540,000__
- @v3 No fair value for the shares? // Use the __@v3b* selling price of the blenders__
```

Now the stock. On top of the cash, the chain gives Panda [ti3] 1,000 of its own shares. [q5] When you aren't paid in cash, the payment counts at [q5b] its fair value. [q6] But on [q6b] which day? [p0] The share price moves around. [p1] The shares were at [p1b] $20 when the contract was signed, [p2] and they're at $26 when the blenders are delivered. Use [ti1] the first day. The rise [p2b] to $26 comes from [p4] the stock market, and not from selling blenders, so [p4b] it doesn't change the transaction price. [val] [v1] [ti2] 1,000 shares at $20 is [v1b] [v1c] $20,000. [v2] So the price goes up to [v2b] $540,000. [v3] And if you can't get a fair value for what the customer gives you, use [v3b] the standalone selling price of what you're selling. Here, that's the blenders.

## When you pay your customer (back)

```screen
# Money __@ti6 goes back__ to the chain. __@ti1 What for?__
[left 38]
image blender-shelf 1:1 w=470
[right]
text @k0 The rules call it __@k0b=line consideration payable to a customer__
big @k1 $25,000 for a good spot on the shelf
list plain
- @k2 The seller gets __@k2a=yellow nothing distinct__
- @k2c So it is __@k2b* a discount__
--- @k3
# The ads are __@ti5 a real service__
[left 38]
image blender-ad 1:1 w=470
[right]
stack max=15000 $15,000 for ads
- @k4 gray 10000 __@k4b $10,000__ ;; What they are worth
- @k5 green 5000 __@k5b $5,000__ ;; Extra
text @k6 The extra is __@k6b* a discount__, too
--- @pj
# So __@ti2 $30,000 comes off the price__
journal When the chain gets its $40,000
- @n1 Dr __@n1b* Revenue__ | 30,000
- @n2 Dr __@n2b Advertising expense__ | 10,000
- @n3 Cr __@n3b Cash__ | 40,000
text @n4 The price goes from $540,000 to __@n4b $510,000__
--- @oth
# The usual mistake: __@ti3=yellow expense all of it__
table | Right | The mistake
- @o1 Revenue | ((@o1b $510,000)) | ((@o1c=black $540,000))
- @o2 Advertising expense | 10,000 | 40,000
- (total) @o3 Left over | $500,000 | $500,000
text @o4 Income is right, but __@o4b=yellow revenue is $30,000 too high__
--- @pg
# Procter & Gamble __@ti4 pays the stores, too__
logo procter-gamble
[left 36]
image supermarket 1:1 w=440
[right]
big @g1 "Sales are recorded net of // __@g1b=line* trade promotion spending__"
list plain
- @g2 It owed __@g2b $4.1 billion__ // for marketing and promotion
small Its Form 10-K for fiscal 2026, at June 30, 2026
```

And some money [ti6] goes the other way, from Panda to the chain. The rules call it [k0] [k0b] consideration payable to a customer. Start by calling it a discount, and then ask [ti1] what it's for. [k1] $25,000 is for a good spot on the shelf. [k2] Panda gets [k2a] nothing distinct for that, [k2c] so [k2b] it's a discount. [k3] The other $15,000 is for ads that the chain makes for Panda, in its own studio. That's [ti5] a real service. [k4] The ads are worth [k4b] $10,000. [k5] So Panda is paying [k5b] $5,000 too much for them, [k6] and that part is [k6b] a discount, too. [pj] So [ti2] $30,000 comes off the price. [n1] Debit [n1b] revenue for that. [n2] Debit [n2b] advertising expense for the $10,000, [n3] and credit [n3b] cash. [n4] That takes the price down to [n4b] $510,000. [oth] The usual mistake is to [ti3] expense all of it. [o1] The right revenue is [o1b] $510,000, and the mistake leaves it at [o1c] $540,000. [o2] The expense is too high as well, [o3] so what's left over is the same. [o4] But [o4b] revenue is $30,000 too high. [pg] Procter & Gamble sells things like Tide and Pampers to stores, and it [ti4] pays those stores to promote them. It says, [g1] "Sales are recorded net of [g1b] trade promotion spending". [g2] In June 2026, it owed [g2b] $4.1 billion for marketing and promotion.

## A price you never expected to get (less)

```screen
# A price that __@ti5 is not in the contract__
[left 36]
image price-cut 1:1 w=460
[right]
stack max=500000 Another contract: __@x0 $500,000__
- @x1 green 400000 __@x1b $400,000__ ;; What the seller expects
- @x2 (hatch) 100000 __@x2b $100,000__
text @x3 An __@x3b* implicit price concession__
text @x4 Revenue: __@x4b $400,000__
--- @cl
# Then the customer can pay __@ti2=yellow only $300,000__
text @z1 This shortfall is __@z1+0.9 a credit loss__
journal When $100,000 is in doubt
- @z2 Dr __@z2b* Credit loss expense__ | 100,000
- @z3 Cr __@z3b Allowance for credit losses__ | 100,000
text @z4 Revenue __@z4b stays at $400,000__
--- @who
# On the exam, ask __@ti4 whose choice it was__
buckets h=200
- @v1 ![handshake] The seller's choice
  - @v1a To win a customer, or keep one
  - @v1b It comes __@v1c* off revenue__
- @v2 ![wallet] The customer cannot pay
  - @v2a The price did not change
  - @v2b It is __@v2c* an expense__
--- @hc
# HCA Healthcare __@ti3 expects less__ from some bills
logo hca-healthcare
[left 36]
image hospital 1:1 w=440
[right]
big @i1 Implicit price concessions
list plain
- @i2 For patients with __@i2b no insurance__
- @i3 Estimates of __@i3b $7.7 billion__ // at the end of 2025
- @i4 They come __@i4b* off revenue__
small HCA Healthcare's Form 10-K for 2025
```

One more thing can shrink a price, and it [ti5] may not be in the contract at all. Say that Panda signs another contract, in a new region, for [x0] $500,000. [x1] But it expects to accept [x1b] $400,000, just to win the customer. [x2] The other [x2b] $100,000 is [x3] [x3b] an implicit price concession. That's Panda's own choice, so it comes off the price, [x4] and revenue is [x4b] $400,000. [cl] Then things change. The customer runs short of money, and Panda expects to collect [ti2] only $300,000. This time, it isn't Panda's choice. [z1] The customer can't pay, so it's a credit loss. [z2] Debit [z2b] credit loss expense, [z3] and credit [z3b] the allowance. [z4] Revenue [z4b] stays at $400,000. [who] So on the exam, ask [ti4] whose choice it was. [v1] If the seller chose to take less, [v1a] to win a customer or to keep one, [v1b] it comes [v1c] off revenue. [v2] But if the customer just can't pay, [v2a] nothing about the price has changed. [v2b] So the shortfall is [v2c] an expense. [hc] {HCA|H C A} Healthcare runs hospitals. [i1] [i2] When it treats somebody with [i2b] no insurance, it knows from experience that many of them won't pay the whole bill. [ti3] It never expected to get that money, so that part was never in the price. [i3] At the end of 2025, those estimates came to [i3b] $7.7 billion. [i4] They come [i4b] off revenue, and they aren't a credit loss.

## The whole thing on one screen (recap)

```screen
# __@ti1 From $500,000__ to $510,000
bridge h=440 $
- @w1 (start) The contract | 500000
- @w2 Rebate | -10000
- @w3 Bonus | +30000
- @w4 Stock | +20000
- @w5 Paid back | -30000
- @w6 (total) The price | ((@w6b 510000))
--- @rul
# The rules __@ti2 for step three__
recap
- @r1 :dices: An uncertain amount | @r1b Estimate it, then __@r1c* test it__
- @r2 :clock: More than a year apart | @r2b Record __@r2c* the interest__, too
- @r3 :chart-line: Paid in stock or goods | @r3b Fair value __@r3c* on the first day__
- @r4 :undo-2: You pay the customer | @r4b __@r4c* A discount__, unless you get // something distinct
- @r5 :hand-coins: You expect to take less | @r5b __@r5c* Off revenue__
- @r6 :wallet: The customer cannot pay | @r6b __@r6c* Credit loss expense__
```

Here's the whole contract. [w1] Start at [ti1] $500,000. [w2] Take off the rebate, [w3] and add the bonus. [w4] Add the stock, [w5] and take off what goes back to the customer. [w6] That's [w6b] $510,000. [rul] And here are [ti2] the rules. [r1] For an uncertain amount, [r1b] estimate it, then [r1c] test whether you might have to take it back. [r2] For a gap of more than a year, [r2b] record [r2c] the interest, too, if it's significant. [r3] For stock or goods, [r3b] use the fair value [r3c] on the first day. [r4] If you pay your customer, [r4b] it's [r4c] a discount, unless you get something distinct. [r5] If you expect to take less, [r5b] it comes [r5c] off revenue. [r6] And if the customer can't pay, [r6b] that's [r6c] credit loss expense.

## Where to go next (outro)

[links] So before you use the number on an invoice, ask how much of it the company really expects to keep. [next] In the next video, we'll take a price and split it between the promises, and see what happens when only some of them deserve the discount. [date] We'll meet you there.
