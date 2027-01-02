---
number: 10.10
title: Auditing cost of sales // and inventory prices
subtitle: Price tests, overhead, idle capacity, and write-downs
bear: piggy
voice: Reece
spoken: shine
links: Auditing Inventory and Cost of Sales: the chapter, practice questions, and simulations
---

## A number you can't go and count (hook)

```screen
# Where does __@co cost of sales__ come from?
text Panda Components Co., this year
bridge h=400 max=4600000 $
- @b1 (start) Inventory, // January 1 | 600000
- @b2 What it // made | +3600000
- @b3 Inventory, // December 31 | -1000000
- @b4 (total) green Cost of // sales | 3200000
text @b5 Whatever isn't there anymore __@b5b was sold__
--- @sw
# So inventory mistakes __@sw1=yellow go straight to profit__
table If inventory is $100,000 too high at year-end | Then
- @s1 Cost of sales | @s1b __@s1b+0.3=yellow $100,000 too low__
- @s2 Profit | @s2b __@s2b+0.3=yellow* $100,000 too high__
--- @pc
# Panda Components Co. __@pc1 makes sensors__
[left 38]
image factory 1:1 w=480
[right]
big @pc2 This year
list plain
- @pc3 The workers __@pc3b went on strike__
- @pc4 Some old sensors __@pc4b stopped selling__
- @pc5 December looks __@pc5b=yellow too good__
```

Cost of sales is a number that you can't go and count. So where does [co] it come from? [b1] Take the inventory that a company starts with. Panda Components had $600,000. [b2] Add what it made or bought this year, $3,600,000. [b3] And take off what's left at the end, $1,000,000. [b5] Whatever isn't there anymore [b5b] was sold. [b4] So cost of sales is $3,200,000. [sw] That's why mistakes in inventory [sw1] go straight to profit. Say that it's $100,000 too high at the end of the year. [s1] Then cost of sales is [s1b] $100,000 too low, [s2] and profit is [s2b] $100,000 too high. [pc] Panda [pc1] makes sensors, like the ones that open a door when you walk up to it. [pc2] This year, [pc3] its workers [pc3b] went on strike, [pc4] some old sensors [pc4b] stopped selling, [pc5] and December looks [pc5b] too good. [title] In this video, we'll test [price] the price of each item, [made] and what it costs to make one. We'll see [idle] what a strike does to that cost, [nrv] and when to write something down. Then we'll use [ratios] two quick numbers to find what we missed, [notes] and read the notes.

## Is the price right? (price)

```screen
# First, is it __@li the same list__?
[left 38]
image watched-count 1:1 w=480
[right]
list
- (?) @l1 Are all the count tags on it, // __@l1b and nothing else__?
- (?) @l2 Does it agree with // __@l2b* our own test counts__?
--- @cm
# Compare __@in the list with the invoice__
table What Panda Components Co. bought | On its list | On the invoice
- @i1 Chips | $4.00 | __@i1b $4.00__
- @i2 Plastic cases | $10.00 | __@i2b=yellow* $1.00__
text @i3 4,000 cases, and $9.00 too much on each: __@i3b=yellow* $36,000 too high__
--- @wh
# __@wh1 Which invoice__ do you look at?
timeline 1..12 pad=40
- @j1 6 June ;; 6,000 chips at $3.50
- @j2 11 __@j2b* November__ ;; 5,000 chips at $4.00
list plain
- @j3 Still here: __@j3b 3,000 chips__
- @j4 FIFO: the oldest are sold first, so these __@j4b* are November's__
--- @ot
# __@ot1 Three more things__ to check
[left 38]
image price-list 1:1 w=460
[right]
list ticks
- @o1 Quantity × price, __@o1b on each line__
- @o2 The total __@o2b of the list__
- @o3 The same method __@o3b* as last year__
```

After the count, Panda makes a list of everything that it owns, with a price on each line. First, is it [li] the same list that we saw at the count? [l1] Are all the tags on it, [l1b] and nothing else? [l2] And does it agree with [l2b] the test counts that we did ourselves? [cm] Then look at the prices. For things that Panda bought, [in] compare the list with the supplier's invoice. [i1] Chips are on the list at $4.00, and on the invoice at [i1b] $4.00. That's fine. [i2] Plastic cases are on the list at $10.00. But on the invoice, they're [i2b] $1.00. Somebody put the decimal point in the wrong place. [i3] There are 4,000 cases, and that's $9.00 too much on each, so inventory is [i3b] $36,000 too high. Remember that number. [wh] But [wh1] which invoice do you look at? Panda bought chips twice. [j1] In June, it paid $3.50. [j2] In [j2b] November, it paid $4.00. [j3] And at year-end, [j3b] 3,000 are still here. [j4] Panda uses FIFO: first in, first out. The oldest ones are sold first, so the ones that are left [j4b] are November's, at $4.00. [ot] Then there are [ot1] three more things to check. [o1] Multiply the quantity by the price [o1b] on each line. [o2] Add up [o2b] the whole list. [o3] And make sure that Panda uses the same method [o3b] as last year.

## What does it cost to make one? (made)

```screen
# There are __@th three costs__ in a sensor
cards h=230
- @m1 ![chip] Materials ;; __@m1b Suppliers' invoices__
- @m2 ![shifts] Labor ;; __@m2b Time records, // and pay rates__
- @m3 ![factory] Factory overhead ;; __@m3b=yellow How is it shared out?__
--- @fo
# Some overhead __@fo1 never changes__
[left 40]
big @f0 Fixed overhead
list plain
- @f1 Rent for the factory
- @f2 Its insurance
- @f3 Its managers' pay
[right]
table tight A normal year | 
- @f4 Fixed overhead | $2,400,000
- @f5 ÷ Sensors | 400,000
- (total) @f6 Each sensor | ((@f6b $6.00))
```

What about the sensors that Panda makes itself? There are [th] three costs in each one. [m1] For the materials, we look at [m1b] suppliers' invoices. [m2] For the labor, we look at [m2b] time records and pay rates. [m3] The third one is factory overhead, and that's harder, because nobody sends you a bill for one sensor's share. [m3b] So how is it shared out? [fo] Some of that overhead [fo1] never changes. [f0] It's called fixed overhead. [f1] The factory's rent, [f2] its insurance, [f3] and its managers' pay are the same if Panda makes one sensor, or a lot of them. [f4] They come to $2,400,000 a year. [f5] In a normal year, Panda makes 400,000 sensors, [f6] so each one gets [f6b] $6.00.

## What does a strike do? (idle)

```screen
# This year, __@sk=yellow there was a strike__
[left 40]
image strike 1:1 w=480
[right]
columns h=380 max=460000
- @k1 gray A normal // year | 400,000
- @k2 green This // year | 300,000
text @k3 Sensors made
--- @sp
# Panda Components Co. __@sp1=yellow shared out all of it__
eq @p1 $2,400,000 | @p2 ÷ 300,000 | @p3 = ((@p3b=yellow $8.00 each))
text @p4 Did each sensor get __@p4b=yellow more expensive to make__?
list
- (x@p5) @p5 No: it was __@p5b* the strike that cost money__
--- @ru
# Keep the normal rate, and __@ru1 expense the rest__
text @u0 ASC 330: use normal capacity
stack max=2400000 Fixed overhead, $2,400,000
- @u1 gray 1800000 $1,800,000 ;; 300,000 sensors, at $6.00
- @u2 green 600000 __@u2b* $600,000__ ;; An expense this year
--- @hm
# So how much is __@hm1 inventory wrong__?
table The 300,000 sensors | At $8.00 | At $6.00 | Too much, // __@h4 $2.00 each__
- @h1 250,000 are sold | $2,000,000 | $1,500,000 | __@h1b $500,000__
- @h2 50,000 are still here | $400,000 | $300,000 | ((@h2b $100,000))
text @h3 The $500,000 is __@h3b* an expense already__
--- @en
# So we __@en1 propose an entry__
journal December 31
- @e1 Dr __@e1+0.3 Cost of sales__ | 100,000
- @e2 Cr __@e2+0.3 Inventory__ | 100,000
--- @ck
# So __@ck1 what do we check__?
[left 38]
image magnifier 1:1 w=460
[right]
list ticks
- @ck2 Did it make __@ck2b as many as normally__?
- @ck3 Do we __@ck3b get the same rate__?
- @ck4 Are there __@ck4b* only factory costs__ in it?
--- @hi
# What about __@hi1 a very busy year__?
table Say it makes 480,000 | Each | In all
- @y1 At the normal rate | $6.00 | __@y1b=yellow $2,880,000__
- @y2 What it really spent | @y2a __@y2a+0.3* $5.00__ | $2,400,000
text @y3 So here, __@y3b* the rate goes down__
```

But this year, [sk] there was a strike. [k3] How many sensors did Panda make? [k1] Normally, it's 400,000. [k2] This year, it was only 300,000. [sp] So Panda [sp1] shared out all of its overhead over those. [p1] $2,400,000 [p2] over 300,000 sensors [p3] is [p3b] $8.00 each. Is that right? [p4] Did each sensor get [p4b] more expensive to make? [p5] No. It took the same parts, and the same work. It was [p5b] the strike that cost money. [ru] So you keep the normal rate, and [ru1] expense the rest. [u0] That's the rule in ASC 330. [u1] 300,000 sensors, at $6.00 each, take $1,800,000. [u2] And the other [u2b] $600,000 is an expense this year. [hm] So how much is [hm1] inventory wrong? Be careful here, because it isn't the whole $600,000. [h1] 250,000 of those sensors are sold, and they took [h1b] $500,000 too much with them. [h3] But that's in cost of sales, so it's [h3b] an expense already. [h2] Only the 50,000 that are still here are wrong, by [h4] $2.00 each. That's [h2b] $100,000. [en] So we [en1] propose an entry. [e1] Debit cost of sales for $100,000, [e2] and credit inventory. That takes the last of the strike out of it. [ck] So [ck1] what do we check when we test overhead? [ck2] See if the factory made [ck2b] as many as it normally does. [ck3] Work out the rate yourself, and see if you [ck3b] get the same one. [ck4] And make sure that there are [ck4b] only factory costs in it. What it costs to sell a sensor doesn't belong there. [hi] What about [hi1] a very busy year? Say that Panda makes 480,000. [y1] At $6.00 each, it would put [y1b] $2,880,000 into inventory. [y2] But it only spent $2,400,000, [y2a] which is $5.00 each. [y3] So in a year like that, [y3b] the rate goes down. Inventory can't cost more than you spent.

## Can it still sell them? (nrv)

```screen
# Which number do you __@wn compare the cost with__?
table How it values inventory | Compare cost with
- @r1 FIFO, or average cost | __@r1b* Net realizable value__
- @r2 LIFO, or the retail method | __@r2b Market__
text @r3 Net realizable value: the selling price, // less __@r3b* what it costs to finish and sell it__
--- @ol
# 3,000 old sensors __@ol1=yellow aren't selling__
[left 40]
image old-and-new-stock 1:1 w=470
[right]
table tight Each one, under FIFO | Amount
- @a1 Sold in January for | $27
- @a2 The seller's commission | -2
- (total) @a3 Net realizable value | __@a3b* $25__
- @a4 Cost | __@a4b $30__
eq @a5 $5 × 3,000 | @a6 = ((@a6b a $15,000 write-down))
--- @mi
# Two __@mi1=yellow easy mistakes__
table The write-down | What went wrong
- @n1 $9,000 | It forgets __@n1b=yellow the commission__
- @n2 $24,000 | It uses __@n2b=yellow what a new one costs to buy__, $22: // that's for LIFO
--- @fi
# How do you __@fi1 find the others__?
[left 38]
image lamp-shelf 1:1 w=460
[right]
list plain
- @d1 Look for __@d1b dust__ at the count
- @d2 List what __@d2b hasn't sold in a year__
- @d3 Compare prices __@d3b* after year-end__
- @d4 Ask __@d4b the salespeople__
```

So the cost is right. But can Panda still sell its sensors for that much? If it can't, it writes them down. [wn] What you compare the cost with depends on the method. [r1] With FIFO or average cost, it's [r1b] net realizable value. [r2] With LIFO, which is last in, first out, or with the retail method, it's [r2b] market. [r3] Net realizable value is the selling price, less [r3b] what it costs to finish it and sell it. [ol] Panda uses FIFO, and it has 3,000 old sensors that [ol1] aren't selling. [a1] In January, it got rid of a few, for $27 each. [a2] The seller got a commission of $2, [a3] so net realizable value is [a3b] $25. [a4] And they cost [a4b] $30. [a5] That's $5 each, for 3,000 of them, [a6] so it's [a6b] a $15,000 write-down. [mi] There are two [mi1] easy mistakes here. [n1] If you get $9,000, you forgot [n1b] the commission. [n2] If you get $24,000, you used $22, which is [n2b] what a new one would cost to buy. That number is for LIFO. [fi] And how do you [fi1] find the others? [d1] At the count, look for [d1b] dust. [d2] Ask for a list of everything that [d2b] hasn't sold in a year. [d3] Compare the cost with prices [d3b] after year-end. [d4] And ask [d4b] the salespeople. They know what nobody wants.

## Two quick numbers (ratios)

```screen
# December is __@de=yellow too good__
[left 50]
columns h=420 max=46
- @g1 gray January to // November | 30%
- @g2 green December | ((@g2b=yellow 39%))
[right]
big @g0 Gross margin
text @gm What's left of each // dollar of sales, // __@gm1 after the cost__
list
- (x@g3) @g3 Higher prices?
- (x@g4) @g4 Cheaper parts?
--- @wy
# It is __@wy1=yellow the plastic cases__
table tight December | It should be | In the books
- @q1 Sales | $400,000 | $400,000
- @q2 Cost of sales | (280,000) | __@q2b=yellow (244,000)__
- (total) @q3 Gross profit | $120,000 | $156,000
- @q4 Gross margin | 30% | __@q4b=yellow* 39%__
text @q5 Inventory is $36,000 too high, // so cost of sales is __@q5b=yellow* $36,000 too low__
--- @di
# Which way does __@di1 the margin move__?
table The mistake | Gross margin
- @v1 Inventory at year-end is too high | __@v1b* Too high__
- @v2 Inventory at year-end is too low | __@v2b=yellow* Too low__
- @v3 A purchase is left out | __@v3b* Too high__
- @v4 A sale is left out | __@v4b=yellow* Too low__
--- @tu
# How many times did it __@tu1 sell its inventory__?
eq @t1 $3,200,000 | @t2 ÷ $800,000 | @t3 = ((@t3b 4 times))
list
- (v@t4) @t4 Divide __@t4b cost of sales__, not sales
- (v@t5) @t5 By __@t5b the average__ of __@t5c $600,000__ and __@t5d $1,000,000__
--- @sl
# It sold its inventory __@sl1=yellow fewer times__
[left 46]
text Turnover
columns h=380 max=7
- @w1 gray Last // year | 6
- @w2 green This // year | 4
[right]
table tight 365 days ÷ turnover | It waits
- @w3 Last year | 61 days
- @w4 This year | __@w4b=yellow* 91 days__
text @w5 Something __@w5b=yellow isn't selling__
```

We've tested one thing at a time. Now let's step back and look at two quick numbers. The first is [g0] gross margin. [gm] That's what's left of each dollar of sales, [gm1] after the cost. [g1] From January to November, it's 30%. [g2] In December, it's [g2b] 39%. That's [de] too good. [g3] Did Panda raise its prices? No. [g4] Did its parts get cheaper? No. [wy] So what happened? It's [wy1] the plastic cases. [q1] December's sales were $400,000. [q5] When inventory is $36,000 too high, cost of sales is [q5b] $36,000 too low. [q2] So instead of $280,000, it's [q2b] $244,000. [q3] Gross profit goes up, from $120,000 to $156,000, [q4] and the margin goes from 30% [q4b] to 39%. [di] So which way does [di1] the margin move? [v1] When inventory is too high, the margin is [v1b] too high. [v2] When it's too low, the margin is [v2b] too low. [v3] When a purchase is left out, cost of sales is missing something, and the margin is [v3b] too high. [v4] And when a sale is left out, it's [v4b] too low. [tu] The second number tells you how many times Panda [tu1] sold its inventory this year. That's called turnover. [t1] Take cost of sales, $3,200,000, [t2] and divide it by the average inventory, $800,000. [t3] That's [t3b] 4 times. [t4] Be careful to use [t4b] cost of sales, because inventory is at cost, too. [t5] And use [t5b] the average of what it had at the start, [t5c] $600,000, and at the end, [t5d] $1,000,000. [sl] Is 4 good? [w1] Last year, it was 6. [w2] This year, it's 4, so Panda sold its inventory [sl1] fewer times. You can turn that into days. [w3] Last year, a sensor waited about 61 days before it was sold. [w4] This year, it waits [w4b] 91. [w5] So [w5b] something isn't selling, and you go back and look for what to write down.

## What goes in the notes? (notes)

```screen
# What do __@no the notes__ have to say?
[left 38]
image notes 1:1 w=460
[right]
list ticks
- @no1 __@no1b The method__, such as FIFO
- @no2 __@no2b Raw materials, work in process__, // finished goods
- @no3 __@no3b Big write-downs__
- @no4 What is __@no4b* pledged for a loan__
--- @pl
# Pledged goods __@pl1 stay in inventory__
table $300,000 of sensors, pledged to the bank | 
- @x1 On the balance sheet? | @x1b __@x1b+0.3* Yes, in inventory__
- @x2 In the notes? | @x2b __@x2b+0.3* Yes__
- @x3 Is it enough that the bank told us? | @x3b __@x3b+0.3=yellow* No__
```

Last, we read [no] the notes. [no1] They should name [no1b] the method, such as FIFO. [no2] They should show how much is [no2b] raw materials, work in process, and finished goods. [no3] They should explain [no3b] any big write-downs. [no4] And they should say what's [no4b] pledged for a loan. [pl] Panda pledged $300,000 of its sensors to a bank. [x1] Do they come off the balance sheet? [x1b] No, pledged goods [pl1] stay in inventory, because Panda still owns them. [x2] Do the notes have to say so? [x2b] Yes. [x3] And what if the bank told us about it in its confirmation? [x3b] That's not enough, because the people who read the statements never see that.

## Recap (recap)

```screen
# A mistake in inventory __@ti is a mistake in profit__
recap
- @r1 :receipt-text: Prices | Compare the list __@r1b* with the invoices__
- @r2 :factory: Overhead | Keep the normal rate, and __@r2b* expense the idle part__
- @r3 :tag: Write-downs | Selling price, __@r3b* less the cost to sell__
- @r4 :trending-up: Gross margin | A jump may mean __@r4b* inventory is too high__
- @r5 :refresh-cw: Turnover | Cost of sales ÷ __@r5b* average inventory__
```

So a mistake in inventory [ti] is a mistake in profit. [r1] For the prices, compare the list [r1b] with the invoices. [r2] For overhead, keep the normal rate in a slow year, and [r2b] expense the idle part. [r3] For write-downs, take the selling price, [r3b] less the cost to sell. [r4] If gross margin jumps in December, [r4b] inventory may be too high. [r5] And turnover is cost of sales, divided by [r5b] the average inventory. When it falls, something isn't selling.

## Where to go next (outro)

[links] One decimal point made December look like Panda's best month of the year. So when a number looks too good, ask why. [next] In the next video, we'll look for bills that nobody recorded, and we'll start with what the company paid in January.
