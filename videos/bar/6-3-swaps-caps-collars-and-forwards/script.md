---
number: 6.3
title: Fix it, cap it, // or lock it in
subtitle: Every hedge has a price, even the free ones
bear: biplane
voice: Brendon
spoken: shine
links: Risk Management: the chapter, its practice questions, and a simulation
---

## The rate can move (hook)

```screen
# __@ti1* A hedge__ protects you when a price moves
[left 38]
image forecast-hedge-shield 1:1 w=460
[right]
big @a1 What can move?
list
- @a2 The __@a2b interest rate__ on a loan
- @a3 The price of __@a3b a euro__
--- @ln
# Grizzly Inc.'s rate __@lt=yellow can move__
[left 38]
image plane 1:1 w=480
[right]
table Its loan |
- @l1 It borrows | __@l1b $5,000,000__
- @l2 The rate | __@l2b SOFR + 2%__
small SOFR: the Secured Overnight Financing Rate
--- @yr
# The loan stays the same, and __@ti2=yellow the interest does not__
columns h=430 $
- @l3 SOFR at __@l3b 4%__ | ((@c1b=black 300000))
- @l4 green SOFR at __@l4b=yellow 8%__ | ((@c2b 500000))
```

A hedge is [ti1] a deal that protects you when a price moves. [a1] And plenty of prices move. [a2] The [a2b] interest rate on a loan can go up. [a3] The price of [a3b] a euro can go down. [ln] So here's a loan. [l1] Grizzly Inc. borrows [l1b] $5,000,000 to buy a couple of planes. [l2] The rate is [l2b] SOFR plus 2%. SOFR is a market rate, so [lt] it moves. [yr] In Year 1, [l3] it's [l3b] 4%. Add the 2, and the interest is 6%, or [c1b] $300,000. That's fine. [l4] Then SOFR goes to [l4b] 8%. Same loan, same planes, and [ti2] now the interest is [c2b] $500,000. Grizzly can stop that from happening. [title] In this video, we'll see [swap] how to fix the rate with a swap, and [price] what that costs. Then we'll [cap] put a cap on the rate, and [collar] get that cap for free. [all] We'll compare all three. And then we'll do it with euros. We'll see [net] how much is at risk, and [forward] two ways to protect it.

## Fix it with a swap (swap)

```screen
# __@ti1* A swap__ trades a rate that moves for one that doesn't
svg h=430
<picture name="bank" x="180" y="300" width="280" height="240" /><picture name="plane" x="790" y="290" width="320" height="220" /><g data-at="bk"><picture name="banker" x="1400" y="300" width="260" height="240" /></g>
<text x="180" y="370" text-anchor="middle" font-weight="500">Its lender</text><text x="790" y="370" text-anchor="middle" font-weight="500">Grizzly Inc.</text><text data-at="bk" x="1400" y="370" text-anchor="middle" font-weight="500">Swap bank</text>
<arrow x="338" y="130" width="280" height="84" class="gray" way="back" data-at="pay" size="38" text="SOFR + 2%" />
<arrow x="970" y="70" width="280" height="84" class="green" way="back" data-at="get" size="38" text="SOFR" />
<arrow x="970" y="190" width="280" height="84" class="gray" data-at="fix" size="38" text="4%" />
--- @flat
# __@ti4* The notional amount__ never changes hands
[left 38]
image contract 1:1 w=440
[right]
big @fl1 Both use the same __@flat2 $5,000,000__
text @fl2 It is only there // __@fl3 to multiply by__
--- @add
# The SOFR that comes in __@ti2* cancels__ the one that goes out
table What Grizzly Inc. pays | SOFR at 4% | SOFR at 8%
- @t1 To its lender | __@t1b 6%__ | @t4 __@t4b 10%__
- @t2 From the swap bank | __@t2b (4%)__ | @t5 __@t5b (8%)__
- @t3 To the swap bank | __@t3b 4%__ | @t6 __@t6b 4%__
- (total) @t7 In all | ((@t7b 6%)) | @t8 ((@t8b 6%))
text @rule For any swap: __@rule2 add what it pays__, and __@rule3 subtract what it gets__
--- @rev
# A swap __@ti3 works the other way__, too
buckets h=200
- @v1 ![npv-cash-ladder] __@v1b Pay fixed, get SOFR__
  - @v2 A moving rate becomes a fixed one
  - @v3 For a borrower that __@v3b fears higher rates__
- @w1 ![coins-down] __@w1b Get fixed, pay SOFR__
  - @w2 A fixed rate becomes a moving one
  - @w3 For a borrower that __@w3b expects lower rates__
```

The first way is to fix the rate, with [ti1] a swap. [pay] Grizzly still pays its lender SOFR plus 2%, just like before. That loan doesn't change at all. But now it makes [bk] a second deal, with a bank. [get] The bank pays Grizzly SOFR, whatever it is. [fix] And Grizzly pays the bank a flat 4%. [flat] [fl1] Both of those payments are worked out on [flat2] $5,000,000, the same as the loan. That's called [ti4] the notional amount. [fl2] Nobody hands it over. It's only there [fl3] to multiply by. [add] Now add it all up, with SOFR at 4%. [t1] Grizzly pays its lender [t1b] 6%. [t2] It gets [t2b] 4 back, [t3] and it pays [t3b] 4. [t7] That's [t7b] 6%. Then SOFR goes to 8%. [t4] Now it pays its lender [t4b] 10. [t5] It gets [t5b] 8 back, [t6] it still pays [t6b] 4, [t8] and that's [t8b] 6% again. The SOFR that comes in [ti2] cancels the SOFR that goes out. [rule] And that's how you do any swap on the exam. [rule2] Add everything that the company pays, and [rule3] subtract everything that it gets. [rev] You can also [ti3] turn a swap around. [v1] Grizzly [v1b] pays the fixed rate, [v2] so its moving rate becomes a fixed one. [v3] That's for a borrower that's [v3b] afraid of higher rates. [w1] If you [w1b] get the fixed rate, and pay SOFR, [w2] then a fixed loan starts to move. [w3] That's for a borrower that [w3b] expects rates to fall.

## What a swap costs (price)

```screen
# With a swap, __@ti1=yellow a lower rate does not help__
[left 62]
chart h=560 left=90 x=2..8 y=2..10:2 % xt="2 2%, 4 SOFR at 4%, 8 8%" right=60
- @un line gray 2,4 8,10 at=3.5,9.3 ;; No hedge
- @sw line green 2,6 8,6 at=6.5,3.6 ;; Swap
- @lo area gray 2,4 4,6 2,6 2,4
[right]
list plain
- @up If SOFR goes up ;; The swap __@up2 saves money__
- @dn If SOFR goes down ;; Grizzly Inc. __@dn2=yellow still pays 6%__
--- @free
# A swap is free to sign, __@ti5=yellow and not free__
[left 38]
image loss-inside 1:1 w=440
[right]
list plain
- @sg What it costs to sign ;; __@sg2 $0__
- @st What it really takes ;; __@sg3* The good years__, when rates are low
```

So what's the catch? [un] Here's the loan with nothing done to it. As SOFR goes up, so does the cost. [sw] And here it is with the swap. It's flat, at 6%. [up] When SOFR is high, [up2] that's great. [dn] But look at the left side. [lo] If SOFR drops to 2%, everybody else is paying 4%, and Grizzly [dn2] is still paying 6. [ti1] The lower rate doesn't help it at all. [free] So a swap is free to sign, [ti5] and not free. [sg] It cost [sg2] nothing on the first day. [st] But Grizzly gave up [sg3] the good years to get rid of the bad ones. The bank on the other side gets those.

## Put a cap on it (cap)

```screen
# __@ti1* A cap__ is insurance against a high rate
[left 38]
image height-bar 1:1 w=450
[right]
table Grizzly Inc. buys a cap |
- @p1 The cap rate | __@p1b 5%__
- @p2 The premium: // 0.5% of $5,000,000 | __@p2b $25,000__ a year
- @p3 If SOFR is above 5% | <__@p3b The seller pays__ // the difference
- @p4 If it is not | <__@p4b Nothing happens__
--- @cc
# The cost goes up with SOFR, __@ti2 and then it stops__
[left 62]
chart h=560 left=90 x=2..8 y=2..10:2 % xt="2 2%, 5 SOFR at 5%, 8 8%" right=60
- @un line gray 2,4 8,10 at=5.25,9.5 to=7.4 ;; No hedge
- @k vline gray 5
- @cap line green 2,4.5 5,7.5 8,7.5 at=6.5,5 ;; Cap
[right]
table With SOFR at 8% |
- @m1 To its lender | __@m1b 10%__
- @m2 From the seller: // 8% - 5% | __@m2b (3%)__
- @m3 The premium | __@m3b=yellow 0.5%__
- (total) @m4 In all | ((@m4b 7.5%))
--- @low
# When rates fall, __@ti3* Grizzly Inc. saves__
[left 38]
image kept-money 1:1 w=440
[right]
table With SOFR at 2% |
- @q1 To its lender | __@q1b 4%__
- @q2 From the seller | __@q2b 0%__
- @q3 The premium | __@q3b=yellow 0.5%__
- (total) @q4 In all | ((@q4b 4.5%))
text @q5 The price of a cap: __@q5b $25,000__
```

What if Grizzly thinks that rates might fall, and it wants to be there when they do? Then it can buy [ti1] a cap. It's insurance against a high rate. [p1] This one is set at [p1b] 5%. [p2] Like any insurance, it has a premium. Here it's [p2b] $25,000 for the year, or half a percent of the loan. [p3] If SOFR goes above 5%, [p3b] the seller pays Grizzly the difference. [p4] And if it doesn't, [p4b] nothing happens. [cc] So [un] the cost goes up with SOFR, [k] until SOFR gets to 5. [cap] And then it [ti2] stops. [m1] Say that SOFR is 8%. Grizzly pays its lender [m1b] 10. [m2] The seller pays it the 3 points [m2b] above 5. [m3] And don't forget [m3b] the premium. That's half a percent. [m4] So it's [m4b] 7.5%, and it can never be more than that. [low] Now say that SOFR drops to 2%. [q1] Grizzly pays its lender [q1b] 4. [q2] The seller [q2b] doesn't pay anything. [q3] Add [q3b] the premium, [q4] and it's only [q4b] 4.5%. So with a cap, Grizzly [ti3] keeps the good years. [q5] It just paid [q5b] $25,000 for them.

## Get the cap for free (collar)

```screen
# Sell __@ti1 a floor__ to pay for the cap
buckets h=210
- @b1 ![height-bar] Buy a cap at 5%
  - @b2 Above 5%, Grizzly Inc. __@b2b gets__ the difference
  - @b3 It __@b3b pays__ a premium
- @f1 ![currency-option-floor] Sell a floor at 3%
  - @f2 Below 3%, Grizzly Inc. __@f2b=yellow pays__ the difference
  - @f3 It __@f3b gets__ a premium
--- @cl
# Together, they are __@ti2* a collar__
[left 62]
chart h=560 left=90 x=2..8 y=2..10:2 % xt="2 2%, 3 3%, 5 5%, 8 8%" right=60
- @un line gray 2,4 8,10 at=5.25,9.5 to=7.4 ;; No hedge
- @c1 vline gray 5
- @c2 vline gray 3
- @col line green 2,5 3,5 5,7 8,7 at=6.3,4.6 ;; Collar
[right]
table With SOFR at 2% |
- @n1 To its lender | __@n1b 4%__
- @n2 To the bank: // 3% - 2% | __@n2b=yellow 1%__
- @n3 The premiums | __@n3b $0__
- (total) @n4 In all | ((@n4b 5%))
--- @zc
# __@ti3 A zero-cost collar__ is not free
buckets h=210
- @g1 ![height-bar] It is protected from
  - @g2 SOFR __@g2b above 5%__
- @g3 ![currency-option-floor] It gives up
  - @g4 SOFR __@g4b=yellow below 3%__
```

And if it doesn't want to pay the $25,000? Then it can do two deals at once. [b1] It buys the same cap. [b2] Above 5%, it [b2b] gets the difference, [b3] and it [b3b] pays a premium for that. [f1] Then it sells [ti1] a floor at 3%. A floor is a cap turned over. [f2] When SOFR goes below 3%, Grizzly is the one that [f2b] pays the difference. [f3] And because it's taking on that risk, it [f3b] gets a premium. Pick the two rates right, and one premium pays for the other. [cl] The two together are called [ti2] a collar, [un] [c1] and the cost can only move [c2] between the two lines. [col] It's never below 5%, and it's never above 7. [n1] Look at SOFR at 2%. Grizzly pays its lender [n1b] 4. [n2] Then it pays the bank the 1 point [n2b] that SOFR is below the floor. [n3] The two premiums [n3b] cancel, [n4] so that's [n4b] 5%. [zc] When they cancel like that, it's called [ti3] a zero-cost collar. But again, it's not free. [g1] Grizzly protected itself from the very worst years, [g2] [g2b] above 5%. [g3] And it paid for that with the very best ones, [g4] [g4b] below 3%.

## Which one is best? (all)

```screen
# Say that SOFR __@ti1 goes to 6%__
table With SOFR at 6% | Loan | Gets | Pays | In all
- @s0 No hedge | @s0 8% | @s0 | @s0 | @s0b __@s0c=yellow 8%__
- @s1 Swap | @s1 8% | @s1b __@s1c (6%)__ | @s1d __@s1e 4%__ | @s1f ((@s1g 6%))
- @s2 Cap | @s2 8% | @s2b __@s2c (1%)__ | @s2d __@s2e=yellow 0.5%__ | @s2f ((@s2g=black 7.5%))
- @s3 Collar | @s3 8% | @s3b __@s3c (1%)__ | @s3d | @s3f ((@s3g=black 7%))
--- @win
# __@ti2* No tool wins every time__
table In all, if SOFR is | 2% | 4% | 6% | 8%
- No hedge | @x1 4% | @x3 6% | 8% | @x5 __@x7=yellow 10%__
- Swap | @x1 6% | @x3 __@x4 6%__ | 6% | @x5 __@x6* 6%__
- Cap | @x1 __@x2* 4.5%__ | @x3 6.5% | 7.5% | @x5 7.5%
- Collar | @x1 5% | @x3 __@x4b 6%__ | 7% | @x5 7%
--- @fear
# So ask what the company __@ti3 is afraid of__
[left 38]
image what-if-weather 1:1 w=450
[right]
list plain
- @y1 Any change at all ;; __@y1b Swap__
- @y2 A big rise, but it hopes for a fall ;; __@y2b Cap__
- @y3 A big rise, and it won't pay a premium ;; __@y3b Collar__
```

Now put all three side by side, and say that SOFR [ti1] goes to 6%. [s0] With no hedge, [s0b] the loan costs [s0c] 8%. [s1] With the swap, [s1b] Grizzly gets [s1c] 6 back, [s1d] and it pays [s1e] 4. [s1f] That's [s1g] 6%, like always. [s2] With the cap, [s2b] the seller pays [s2c] the 1 point above 5. So that's 7, [s2d] plus [s2e] the premium. [s2f] It's [s2g] 7.5%. If you forget the premium, you'll get 7, and that's the slip that the exam is hoping for. [s3] With the collar, [s3b] it also gets [s3c] 1 point, [s3d] and there's no premium. [s3f] That's [s3g] 7%. [win] So is the swap always the best? No. [ti2] No tool wins every time. [x1] If SOFR is 2%, [x2] the cap is the cheapest of the three, at 4.5%. [x3] At 4%, it's a tie between [x4] the swap and [x4b] the collar. [x5] And at 8%, [x6] the swap is the cheapest by far, and doing nothing costs [x7] 10%. [fear] So there's no right answer until you ask [ti3] what the company is afraid of. [y1] If it can't stand any change at all, [y1b] it wants the swap. [y2] If it fears a big rise, but hopes for a fall, [y2b] it wants the cap. [y3] And if it won't pay a premium, [y3b] it wants the collar.

## How many euros are at risk? (net)

```screen
# Two amounts, and both are __@ti0 in euros__
cards h=250
- @k1 ![cargo-plane] A customer in Germany ;; Will pay Grizzly Inc. __@k1b €400,000__
- @k2 ![factory] A supplier in Germany ;; Will be paid __@k2b €250,000__
- @k3 ![calendar] Both on one day ;; In __@k3b 90 days__
--- @df
# Hedge __@ti1* the difference__, not both sides
stack max=400000 The customer owes Grizzly Inc. __@rec2 €400,000__
- @rec gray 250000 €250,000 ;; A natural hedge
- @net green 150000 __@net2* €150,000__ ;; Net asset
stack max=400000 Grizzly Inc. owes the supplier __@pay2 €250,000__
- @pay gray 250000 €250,000
--- @dr
# A cheaper euro __@ti2=yellow hurts a net asset__
[left 38]
image coin-swap 1:1 w=440
[right]
table If the euro falls |
- @d1 From $1.10 to $1.00 | __@d1b 10 cents__
- @d2 Net asset | × __@d2b €150,000__
- (total) @d3 Loss | ((@d3b=black $15,000))
text @d4 With a net liability, it would __@d4b gain__
```

Interest rates aren't the only thing that moves. Grizzly also deals [ti0] in euros. [k1] It has a customer in Germany that will pay it [k1b] 400,000 euros. [k2] It also owes a supplier there [k2b] 250,000 euros. [k3] And both are due on the same day, [k3b] 90 days from now. [df] So how much is really at risk? It's not [rec2] 400,000. [pay] When the customer pays, [pay2] 250,000 [rec] goes right back out to the supplier. That's called a natural hedge. [net] What's left is [net2] 150,000 euros. So before you hedge anything in another currency, net it first, and hedge [ti1] only the difference. [dr] Grizzly has more euros coming in than going out. That's a net asset, and [ti2] a cheaper euro hurts it. [d1] Say that the euro falls from $1.10 to $1.00. That's [d1b] 10 cents. [d2] On [d2b] 150,000 euros, [d3] Grizzly loses [d3b] $15,000. [d4] If it owed more euros than it had coming, a cheaper euro would [d4b] help it.

## Lock it in, or buy a way out (forward)

```screen
# __@ti1* A forward contract__ sets the price today
[left 38]
image handshake 1:1 w=450
[right]
table Which way? |
- @g1 Euros are coming in | <@g1b __@g1c Sell__ them forward
- @g2 Euros are going out | <@g2b __@g2c Buy__ them forward
- (total) @g3 €150,000 × __@g3b $1.08__ | @g3c ((@g3d $162,000))
--- @ff
# A forward is __@ti2 flat, like the swap__
[left 62]
chart h=560 x=1..1.2 y=150000..180000:10000 $ xt="1 $1.00, 1.08 $1.08 a euro, 1.2 $1.20" right=60
- @miss! area gray 1.08,162000 1.2,180000 1.2,162000 1.08,162000
- @no line gray 1,150000 1.2,180000 at=1.053,152300 to=1.025 ;; No hedge
- @fw line green 1,162000 1.2,162000 at=1.13,156000 ;; Forward
[right]
list plain
- @h1 If the euro falls ;; It still gets __@h1b $162,000__
- @h2 If the euro goes up ;; It still gets __@h2b=yellow $162,000__
--- @opt
# __@ti3* An option__ is a right, and not a duty
[left 38]
image currency-option-floor 1:1 w=450
[right]
table Grizzly Inc. buys an option |
- @e1 It may sell euros at | __@e1b $1.08__
- @e2 The premium, for each euro | __@e2b 2 cents__
- (total) @e3 For €150,000 | @e3 ((@e3b=black $3,000))
--- @use
# Use it, or __@ti5 throw it away__
table If the euro is | At $1.00 | At $1.20
- @o1 It sells for | @o1b __@o1c $162,000__ | @o2b __@o2c $180,000__
- @o3 The premium | @o3b __@o3c (3,000)__ | @o4b __@o4c (3,000)__
- (total) @o5 It keeps | @o5b ((@o5c=black $159,000)) | @o6b ((@o6c $177,000))
text @o7 Like the cap: __@o7b* pay a premium, and keep the upside__
--- @fut
# It works for __@ti4 things that you buy__, too
[left 38]
image oil-pump 1:1 w=440
[right]
big @u1 Need oil next year?
text @u2 __@u2b* Futures contracts__ lock in the price
```

So how does Grizzly protect those euros? The first way is [ti1] a forward contract. It sets today's price for a trade on a later date. [g1] Grizzly has euros coming in, [g1b] so it [g1c] sells them forward. [g2] If it owed euros instead, [g2b] it would [g2c] buy them forward. [g3] The price is [g3b] $1.08, [g3c] so it'll get [g3d] $162,000. [ff] [no] With no hedge, what it gets depends on the euro in 90 days. [fw] With the forward, [ti2] it's flat, like the swap. [h1] If the euro falls, Grizzly still gets [h1b] $162,000. [h2] And it has the same catch. [miss] If the euro goes up to $1.20, it gets [h2b] the same $162,000. [opt] The other way is [ti3] an option. [e1] It gives Grizzly the right to sell at [e1b] $1.08, but it doesn't have to. [e2] That costs it a premium of [e2b] 2 cents for each euro. [e3] On 150,000 euros, it's [e3b] $3,000. [use] [o1] Now say that the euro falls to $1.00. [o1b] Grizzly uses the option, and sells for [o1c] $162,000. [o3] [o3b] Take away [o3c] the premium, [o5] [o5b] and it keeps [o5c] $159,000. But what if the euro goes up to $1.20? Then it [ti5] throws the option away. [o2b] It sells at the market price, for [o2c] $180,000. [o4b] It still [o4c] paid the premium, [o6b] so it keeps [o6c] $177,000. [o7] That's the cap all over again. [o7b] You pay a premium, and you keep the upside. [fut] And all of this works for [ti4] things that you buy. [u1] If you need oil next year, [u2] [u2b] futures contracts lock in the price the same way.

## What each one takes (recap)

```screen
# What does each one __@ti1 take from you__?
recap
- @r1 :lock: Swap or forward | @r1b Free to sign, but it takes __@r1c* all of the good years__
- @r2 :shield: Cap or option | @r2b It takes __@r2c* a premium__, and you keep them
- @r3 :chevrons-up-down: Collar | @r3b No premium, but it takes __@r3c* the best years__
- @r4 :calculator: All-in cost | @r4b __@r4c* Add what you pay__, subtract what you get
- @r5 :scale: Foreign currency | @r5b __@r5c* Net it first__, then hedge the rest
```

So when you see one of these, ask what it [ti1] takes from you. [r1] A swap and a forward are free to sign, [r1b] but they take [r1c] all of the good years, along with the bad ones. [r2] A cap and an option [r2b] take [r2c] a premium, and you keep the good years. [r3] A collar doesn't charge a premium, [r3b] and it takes [r3c] only the best ones. [r4] To get the all-in cost, [r4b] [r4c] add what you pay, and subtract what you get. [r5] And with another currency, [r5b] [r5c] net it first, and hedge what's left.

## Where to go next (outro)

[links] And when somebody tells you that a hedge is free, ask what you're giving up. [next] In the next video, we'll meet Panda Industries. It makes a profit, and it has $8,000,000 that it can't touch. We'll find out where it is, and what it's worth to get some of it back.
