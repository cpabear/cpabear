---
number: 11.10
title: Hedging a purchase // that has not happened
subtitle: A gain that waits for the copper
bear: hourglass
voice: Gillian
spoken: shine
links: Derivatives and Hedge Accounting: the chapter, its practice questions, and a simulation
---

## A gain, and no copper yet (hook)

```screen
# Panda Industries needs __@ti copper in March__
[left 42]
image forecast-hedge-shield 1:1 w=500
[right]
list plain
- @a It is __@a1 October__, and the price may go up
- @b So it locks the price __@b1* today__
- @c By December 31, that deal is worth __@c1* $50,000__
- @d And it has __@d1=yellow not bought a single pound__
- @e Is that a profit? __@e1* Not yet__
```

What happens when you hedge a purchase that hasn't happened yet? [a] It's [a1] October, [ti] and Panda Industries is going to need copper in March. It's worried that the price will go up. [b] So it makes a deal that locks the price [b1] today. [c] By the end of the year, copper costs more, and that deal is worth [c1] $50,000. [d] But Panda [d1] hasn't bought a single pound yet. [e] So did it make a profit? [e1] Not yet. That gain has to wait, and the question is how long. [title] In this video, we'll follow it [plan wait copper] until the copper is sold. [falls machine] We'll try a lower price, and a machine. [option] Then we'll use an option, [late] and at the end, we'll see what happens if the purchase never comes.

## A price for March, set in October (plan)

```screen
# The deal is __@ti a forward contract__
[left 38]
image padlock 1:1 w=420
[right]
list plain
- @f0 You agree __@f0b on a price now__, and buy later
table Panda Industries' deal | 
- @f1 Copper it expects to buy | @f1a __@f1b 500,000 pounds__
- @f2 The price, locked in | @f2a __@f2b $4.00 a pound__
- (total) @f3 So the copper should cost | ((@f3b $2,000,000))
--- @ki
# Has the copper __@ki1 been ordered__?
buckets h=230
- @n1 ![calendar] Not yet
  - @n2 What you will pay __@n2b can still change__
  - @n3 __@n3b* A cash flow hedge__
- @o1 ![contract] Yes, at a fixed price
  - @o2 What you will pay __@o2b is set__, but what the order is worth can change
  - @o3 __@o3b* A fair value hedge__
--- @pr
# Only a purchase that is __@pr1 probable__ counts
list numbers
- @p1 It will __@p1b probably happen__
- @p2 Someone __@p2b outside the group__ sells it
- @p3 Day one: you write down __@p3b what you will buy, and by when__
```

[ti] The deal is called a forward contract. [f0] You agree [f0b] on a price now, and you buy later. [f1] Panda expects to buy [f1a] [f1b] 500,000 pounds, [f2] and the price in the contract is [f2a] [f2b] $4.00 a pound. [f3] So it wants its copper to cost [f3b] $2,000,000, whatever happens. [ki] Now, which kind of hedge is this? It depends on whether the copper [ki1] has been ordered. [n1] Panda hasn't ordered any yet. [n2] So what it'll pay [n2b] can still change, [n3] and that makes this [n3b] a cash flow hedge. [o1] If it had already signed an order at a fixed price, [o2] what it pays [o2b] would be set. Then only the value of that order could change, [o3] and it'd be [o3b] a fair value hedge. [pr] You also can't hedge a wish. The purchase has to be [pr1] probable. [p1] That means it'll [p1b] probably happen. [p2] The seller has to be [p2b] outside the group. [p3] And on day one, Panda writes down [p3b] what it's going to buy, and by when.

## The gain goes around profit (wait)

```screen
# Each time copper goes up, __@ti the contract gains__
timeline 0..3 pad=150
- @t1 span green 0..2 No copper yet
- @t3c span gray 2..3 Copper to use and sell
- @t1 0 October 1 ;; __@t1b $4.00__
- @t2 1 December 31 ;; __@t2b $4.10__
- @t3 2 March 15 ;; __@t3b $4.20__
- @t4 3 December 31, Year 2 ;; __@t4b 60% is sold__
text @u A contract to buy at $4.00 __@ub is worth more each time__
--- @ye
# At year-end, __@ye1 the gain goes to OCI__
journal December 31, Year 1
- @a Dr __@ab Forward contract__ | 50,000
- @b Cr __@bb* Other comprehensive income__ | 50,000
text @c 500,000 pounds × $0.10 = ((@cb $50,000))
text @d OCI is part of equity, and __@db not part of profit__
--- @ma
# In March, Panda Industries __@ma1 closes the contract__
journal March 15, Year 2
- @e Dr __@eb Cash__ | 100,000
- @f Cr __@fb Forward contract__ | 50,000
- @g Cr __@gb* Other comprehensive income__ | 50,000
text @e0 500,000 pounds × $0.20 = $100,000
text @h It all waits in equity, in __@hb* accumulated OCI, or AOCI__
```

Let's watch the price of copper. [t1] On October 1, it's [t1b] $4.00. [t2] By December 31, it's [t2b] $4.10. [t3] And on March 15, when Panda buys, it's [t3b] $4.20. [ti] Each time copper goes up, the contract gains, [u] because Panda can still buy at $4.00, [ub] and that's worth more and more. [t3c] After March, Panda has the copper, [t4] and by the end of Year 2, it's sold [t4b] 60% of what it makes from it. [ye] So look at the first year-end. [c] The contract is 10 cents a pound better than the market, and that's [cb] $50,000. [a] The contract [ab] goes on the balance sheet at that value. [b] And the gain goes [bb] to other comprehensive income, or {OCI|O C I}. [d] That's a part of equity, [db] and it isn't part of profit. [ye1] So Year 1's profit doesn't change at all. [ma] In March, the contract [ma1] is closed. [e0] By now, it's gained 20 cents a pound. [e] So Panda collects [eb] $100,000 in cash. [f] The contract, which was on the books at $50,000, [fb] is gone. [g] And the other $50,000 is new, [gb] so it goes to {OCI|O C I}, too. [h] So now there's $100,000 waiting in equity. The account is called [hb] accumulated {OCI|O C I}, or {AOCI|A O C I}.

## Follow the copper, not the contract (copper)

```screen
# The copper goes in at __@ti* what Panda Industries paid__
journal March 15, Year 2
- @a Dr __@ab Inventory__ | 2,100,000
- @b Cr __@bb Cash__ | 2,100,000
text @c 500,000 pounds × __@cb $4.20__
text @d The gain __@db=yellow does not come off the cost__
--- @bu
# Buying copper is __@bu1=yellow not an expense__
[left 40]
image warehouse 1:1 w=460
[right]
list plain
- @x1 Cash turned into copper: __@x1b one asset for another__
- @x2 So nothing is __@x2b in profit__ yet
- @x3 And the gain has __@x3b* nothing to go with__
--- @se
# The wait ends when __@se1* the copper is sold__
journal December 31, Year 2
- @e Dr __@eb Cost of goods sold__ | 1,260,000
- @f Cr __@fb Inventory__ | 1,260,000
text @g 60% of $2,100,000
--- @sp
# 60% of the copper takes __@sp1 60% of the gain__
stack max=100000 The gain in AOCI: $100,000
- @h green 60000 __@hb $60,000__ ;; Moves to cost of // goods sold in Year 2
- @i gray 40000 __@ib $40,000__ ;; Waits with the // unsold copper
--- @re
# It lowers __@re1 cost of goods sold__
journal December 31, Year 2
- @j Dr __@jb Other comprehensive income__ | 60,000
- @k Cr __@kb* Cost of goods sold__ | 60,000
text @l This move out of OCI is called __@lb a reclassification__
--- @ne
# The copper ends up costing __@ne1* $4.00 a pound__
bridge h=420 $
- @m (start) At the // market price | 1260000
- @n green The gain | -60000
- @o (total) Cost of // goods sold | 1200000
text @p $1,200,000 ÷ 300,000 pounds = ((@pb $4.00))
```

On the same day, Panda buys the copper. [c] It pays the market price, [cb] $4.20, [a] so [ti] what goes into [ab] inventory is $2,100,000, [b] the [bb] cash that it paid. [d] And here's the trap. The gain [db] doesn't come off that cost. [bu] It doesn't go to profit yet, either, because buying copper [bu1] isn't an expense. [x1] Panda's cash turned into copper, and that's just [x1b] one asset for another. [x2] So there's nothing [x2b] in profit yet, [x3] and the gain has [x3b] nothing to go with. [se] The wait ends [se1] when the copper is sold. By the end of Year 2, Panda has sold 60%. [g] 60% of $2,100,000 is $1,260,000, [e] and that goes [eb] to cost of goods sold, [f] [fb] out of inventory. [sp] So the same share [sp1] of the gain goes with it. [h] [hb] $60,000 moves to cost of goods sold. [i] The other [ib] $40,000 keeps waiting, because that copper is still there. [re] Here's the entry. [j] You take $60,000 out [jb] of {OCI|O C I}, [k] and it lowers [kb] cost of goods sold, [re1] the same line that the copper is on. [l] That move has a name: [lb] a reclassification. [ne] And look at what it does. [m] The copper that was sold had cost $1,260,000. [n] Take away the $60,000, [o] and you're at $1,200,000. [p] That's for 300,000 pounds, so it comes to [pb] $4.00 a pound. [ne1] And that's the price that Panda locked in.

## What if the price falls? (falls)

```screen
# Locked at $4.00, the cost is __@ti* the same either way__
table If copper in March is at | $4.20 | $3.90
- @a Paid for the copper | @a1 $2,100,000 | @a2 $1,950,000
- @b Less a gain, or plus a loss | @b1 __@b1b -100,000__ | @b2 __@b2b=yellow +50,000__
- (total) @c What the copper really costs | @c1 ((@c1b $2,000,000)) | @c2 ((@c2b $2,000,000))
text @d A loss waits in AOCI, too, and __@db raises cost of goods sold__ later
--- @wh
# Without hedge accounting, __@wh1=yellow the gain comes too early__
table Where the $100,000 goes | Year 1 | Year 2
- @e No hedge accounting | @e1 __@e1b=yellow $50,000__ in profit | @e2 $50,000 in profit
- @f A cash flow hedge | @f1 Nothing | @f2 __@f2b* $60,000__ with the copper sold
text @f3 The other $40,000 __@f3b waits for the rest of the copper__
```

What if copper falls instead? [a] [a1] At $4.20, Panda paid $2,100,000, [b] and [b1] the contract gave [b1b] $100,000 back. [c] [c1] So the copper really cost [c1b] $2,000,000. Now say that copper is at $3.90. [a2] Then Panda pays only $1,950,000. But it promised to buy at $4.00, so [b2] it loses [b2b] $50,000 on the contract. [c2] And the copper still costs [c2b] $2,000,000. [ti] That's the whole point of it. [d] The loss waits in {AOCI|A O C I} as well, and later, it [db] raises cost of goods sold. [wh] So why go to all this trouble? [e] Without hedge accounting, every change in the contract goes straight to profit. [e1] [e1b] $50,000 would be in Year 1, [wh1] before there was any copper, [e2] and the rest in Year 2. [f] With it, [f1] Year 1 shows nothing, [f2] and [f2b] $60,000 shows up in Year 2, right next to the copper that it belongs to. [f3] The rest [f3b] comes later, with the rest of the copper.

## The same wait, for a machine (machine)

```screen
# Grizzly Inc. will buy __@ti a machine in Germany__
[left 38]
image pounds-to-dollars 1:1 w=470
[right]
table The machine | 
- @a Its price | @a1 __@a1b €600,000__
- @b The euro, locked in | @b1 __@b1b $1.10__
- @c The euro on the day it pays | @c1 __@c1b $1.16__
- @d Paid for the machine | @d1 ((@d1b=black $696,000))
- @e Gain on the contract, in AOCI | @e1 ((@e1b $36,000))
--- @de
# The gain leaves __@de1* as the machine is depreciated__
table The first of 6 years | Machine | Gain in AOCI
- @f January 1 | @f1 $696,000 | @f2 $36,000
- @g One year out of 6 | @g1 __@g1b (116,000)__ | @g2 __@g2b (6,000)__
- (total) @h December 31 | @h1 ((@h1b=black $580,000)) | @h2 ((@h2b $30,000))
--- @eu
# In profit, the euro __@eu1* stays at $1.10__
[left 40]
image factory-machine 1:1 w=460
[right]
text @i Depreciation expense in Year 1:
eq @i1 $116,000 | @i2 - $6,000 | @i3 = ((@i3+0.3 $110,000))
text @j At the locked price:
eq @j1 €600,000 | @j1+0.4 × $1.10 | @j1+0.8 ÷ 6 | @j2 = ((@j2+0.3 $110,000))
```

It works the same way for a machine. Only the wait is longer. Grizzly is going to buy one [ti] in Germany, [a] and the price is [a1] [a1b] 600,000 euros. [b] It locks the euro at [b1] [b1b] $1.10. [c] On the day that it pays, a euro costs [c1] [c1b] $1.16. [d] So Grizzly pays [d1] [d1b] $696,000, and that's what the machine goes on the books at. [e] The contract has gained 6 cents a euro, [e1] [e1b] $36,000, and it's in {AOCI|A O C I}. [de] When does a machine reach profit? A little each year, [de1] as it's depreciated. [f] This one lasts 6 years. [f1] So $696,000 divided by 6 [g] [g1] is [g1b] $116,000 of depreciation. [f2] And one sixth of the gain, [g2] [g2b] $6,000, comes out with it. [h] At the end of the year, the machine is at [h1] [h1b] $580,000, [h2] and [h2b] $30,000 of the gain is still waiting. [eu] So what does Grizzly show in profit? [i] Depreciation is [i1] $116,000, [i2] minus the $6,000, [i3] and that's $110,000. [j] Now check it. [j1] Take 600,000 euros at $1.10, and divide by 6, [j2] and you get the same $110,000. [eu1] It's as if the euro had never moved.

## A right instead of a promise (option)

```screen
# Bear Co. would rather have __@ti a right__ than a promise
[left 40]
image beans 1:1 w=480
[right]
list plain
- @a A forward: you __@ab have to buy__
- @b An option: you __@bb may buy__, or let it go
- @c It can buy 150,000 pounds __@cb at $3.00__
- @d That right costs __@db* $18,000__, for 6 months
--- @tw
# Three months later, it has __@tw1 two parts__
stack max=38000 The option, with coffee at $3.20: $38,000
- @e green 30000 __@eb $30,000__ ;; Intrinsic value: // what using it saves today
- @f gray 8000 __@fb $8,000__ ;; Time value: // the chance of more
text @e0 150,000 pounds × $0.20 = $30,000
--- @go
# The two parts often __@go1 go to different places__
buckets h=220
- @g ![coins] Intrinsic value
  - @g1 It __@g1b does the hedging__
  - @g2 To OCI, __@g2b* to wait for the beans__
- @h ![hourglass] Time value
  - @h1 The __@h1b cost of being protected__
  - @h2 $18,000 ÷ 6 = $3,000 a month, __@h2b* to expense__
--- @de
# So here are __@de1 Bear Co.'s first three months__
table Since October 1 | Change | Goes to
- @k Intrinsic value, up | @k1 $30,000 | @k2 __@k2b OCI__
- @l Time value, 3 months of cost | @l1 (9,000) | @l2 __@l2b* Expense__
- @m The rest of its $10,000 fall | @m1 (1,000) | @m2 __@m2b OCI__
text @j Or a company may choose to put __@jb all of it in earnings__ as it happens
```

With a forward, [a] you [ab] have to buy, even if the price falls. Bear Co. buys coffee beans, and it would rather have [ti] a right. [b] That's an option: you [bb] may buy, or you can let it go. [c] Bear's option is for 150,000 pounds [cb] at $3.00, and that's what coffee costs today. [d] For that right, it pays [db] $18,000, and it lasts for 6 months. [tw] Three months later, coffee is at $3.20, and the option is worth $38,000. That value has [tw1] two parts. [e0] Using it today would save 20 cents a pound. [e] That's [eb] $30,000, and it's called intrinsic value. [f] The other [fb] $8,000 is time value. People pay that for the chance that coffee goes up even more. [go] And the two parts often [go1] go to different places. [g] Intrinsic value [g1] [g1b] does the hedging. [g2] So it goes to {OCI|O C I}, [g2b] to wait for the beans. [h] Time value is different. [h1] It's [h1b] the cost of being protected. On the first day, it was the whole $18,000. [h2] So Bear spreads that over the 6 months, and [h2b] expenses $3,000 a month. [de] So here's what happened [de1] in the first three months. [k] Intrinsic value went [k1] from nothing to $30,000, [k2] and that's [k2b] in {OCI|O C I}. [l] Three months of cost [l1] are $9,000, [l2] and that's [l2b] an expense. [m] But time value fell by $10,000 in all. So there's [m1] another $1,000, [m2] and it goes [m2b] to {OCI|O C I}. [j] A company may also choose to put [jb] every change in time value in earnings as it happens.

## What if the copper never comes? (late)

```screen
# A late purchase gets __@ti two more months__
timeline 0..9 pad=100
- @a span green 0..6 The time it wrote down
- @b span gray 6..8 Two more months
- @a 0 October 1
- @a 6 __@ab March 31__
- @b 8 __@bb May 31__
text @c If it will still come in that time, __@cb* the gain stays in AOCI__
--- @wa
# Ask if the purchase __@wa1 will still happen__
table What happened | The gain in AOCI
- @d It is a month late | @d1 __@d1b Stays__
- @e You end the hedge, and still buy | @e1 __@e1b Stays__
- @f Now it only might happen | @f1 __@f1b Stays__, but the hedge is over
- @g It __@gb=yellow probably won't happen__ | @g1 __@g1b* To profit, right away__
--- @ca
# Panda Industries __@ca1 drops the product__ on December 31
journal December 31, Year 1
- @h Dr __@hb Other comprehensive income__ | 50,000
- @i Cr __@ib* Gain on forward contract__ | 50,000
text @j From now on, changes in the contract skip OCI, // and __@jb go straight to profit__
```

Last question: what if the purchase is late, or never comes? [a] When Panda set up the hedge, it wrote down that it'd buy by [ab] March 31. [b] The rules give it [ti] two more months after that, [bb] so until May 31. [c] If the copper will still come in that time, [cb] the gain stays where it is. [wa] So always ask whether the purchase [wa1] will still happen. [d] If it's only a month late, [d1] the gain [d1b] stays. [e] If Panda ends the hedge, but it's still going to buy, [e1] it [e1b] stays as well. [f] And if the purchase isn't probable anymore, but it still might happen, the hedge is over. [f1] Even then, the gain [f1b] stays. [g] There's only one case where it moves: the purchase [gb] probably won't happen at all. [g1] Then the gain goes [g1b] to profit, right away. [ca] So say that on December 31 of Year 1, Panda [ca1] drops the product that needed the copper. [h] The $50,000 comes [hb] out of {OCI|O C I}, [i] and it's [ib] a gain in profit that same day. [j] And if Panda keeps the contract, every change from now on skips {OCI|O C I}, and [jb] goes straight to profit.

## Six things to remember (recap)

```screen
# Hedging __@ti a purchase to come__
recap
- @r1 :pause: Before you buy | @r1b Gains and losses __@r1c* wait in AOCI__
- @r2 :package: The day you buy | @r2b The asset goes in __@r2c* at what you paid__
- @r3 :shopping-cart: Inventory | @r3b The gain moves __@r3c* as you sell it__
- @r4 :settings: A machine | @r4b The gain moves __@r4c* as you depreciate it__
- @r5 :hourglass: Time value | @r5b Usually spread __@r5c* over the option's life__
- @r6 :circle-x: It won't happen | @r6b The gain goes to profit __@r6c* right away__
```

So let's put [ti] it all together. [r1] Before you buy, [r1b] gains and losses [r1c] wait in {AOCI|A O C I}. [r2] On the day that you buy, [r2b] the asset goes on the books [r2c] at what you paid, and the gain keeps waiting. [r3] For inventory, [r3b] the gain moves [r3c] as you sell it. [r4] For a machine, [r4b] it moves [r4c] as you depreciate it. [r5] An option's time value is [r5b] usually spread [r5c] over its life. [r6] And if the purchase probably won't happen, [r6b] the gain goes to profit [r6c] right away.

## Where to go next (outro)

[links] So whenever you see a hedge of a future purchase, don't ask if the company has bought the thing. Ask if the thing has reached the income statement. [next] In the next video, we'll go back to leases, and we'll sit in the owner's chair this time. [date] Have a pencil ready.
