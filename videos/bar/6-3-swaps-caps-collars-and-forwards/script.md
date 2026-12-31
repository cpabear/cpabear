---
number: 6.3
title: Fix it, cap it, // or lock it in
subtitle: Every hedge has a price, even the free ones
bear: biplane
question: MCQ-BAR-01460
links: Risk Management: the chapter, its practice questions, and a simulation
---

## The rate can move (hook)

```screen
# The loan stays the same, and the interest does not
[left 58]
columns h=470 $
- @a Year 1 | 300000
- @b green Year 2 | 500000
[right]
table Grizzly Inc. |
- @l Loan | $5,000,000
- @r Rate | SOFR + 2%
- @a SOFR in Year 1 | 4%
- @b SOFR in Year 2 | 8%
```

[l] Grizzly Inc. borrows $5,000,000 to buy a couple of planes. [r] The rate is SOFR plus 2%, and SOFR is a market rate, so it moves. [a] In Year 1, SOFR is 4%, and the interest is $300,000. That's fine. [b] Now say that it goes to 8%. Same loan, same planes, and the interest is $500,000. Grizzly can stop that from happening. It has three ways to do it. One of them costs money today, and the other two look free, but they aren't. [title] In this video, we'll put all three on the same loan, and then we'll do the same thing with euros.

## Fix it with a swap (swap)

```screen
# A swap trades the rate that moves for one that does not
svg h=430
<icon name="landmark" x="110" y="110" size="140" /><text x="110" y="310" text-anchor="middle" font-weight="500">Its lender</text>
<icon name="plane" x="840" y="110" size="140" /><text x="840" y="310" text-anchor="middle" font-weight="500">Grizzly</text>
<icon name="repeat" x="1570" y="110" size="140" /><text x="1570" y="310" text-anchor="middle" font-weight="500">Swap bank</text>
<arrow x="260" y="134" width="430" height="92" way="back" data-at="pay" text="SOFR + 2%" />
<arrow x="990" y="64" width="430" height="92" way="back" class="green" data-at="get" text="SOFR" />
<arrow x="990" y="204" width="430" height="92" data-at="fix" text="4%" />
text @flat Both on the same $5,000,000
--- @t1
# The SOFR that comes in cancels the SOFR that goes out
[left 70]
table What Grizzly pays | SOFR at 4% | SOFR at 8%
- @t1 To its lender | 6% | 10%
- @t2 From the swap bank | (4%) | (8%)
- @t3 To the swap bank | 4% | 4%
- (total) @t4 In all | 6% | 6%
note @rule For any swap ;; Add what it pays, and subtract what it gets
[right]
image currency-option-floor 1:1 w=360
```

The first way is to fix it, with a swap. [pay] Grizzly still pays its lender SOFR plus 2, just like before. That loan doesn't change at all. But now it makes a second deal, with a bank. [get] The bank pays Grizzly SOFR, whatever it is. [fix] And Grizzly pays the bank a flat 4%. [flat] Both of those are on the same $5,000,000 as the loan. Now add it all up. [t1] When SOFR is 4%, Grizzly pays 6. [t2] It gets 4 back, [t3] and it pays 4. [t4] That's 6%. And when SOFR is 8%, it pays its lender 10, it gets 8 back, it pays 4, and that's 6% again. The SOFR that comes in cancels the SOFR that goes out. [rule] On the exam, that's how you do any swap. Add everything that it pays, and subtract everything that it gets.

## What a swap costs (price)

```screen
# With a swap, a lower rate does not help
[left 66]
chart h=540 left=90 x=2..8 y=2..10:2 % xt="2 2%, 5 SOFR at 5%, 8 8%" right=60
- @un line gray 2,4 8,10 at=3.5,9.3 ;; No hedge
- @sw line green 2,6 8,6 at=6.5,3 ;; Swap
- @lo area gray 2,4 4,6 2,6 2,4
[right]
note @up If SOFR goes up ;; The swap saves money
note @dn If SOFR goes down ;; Grizzly still pays 6%
image cash 1:1 w=290
```

So what's the catch? Here's the loan with nothing done to it. [un] It costs more as SOFR goes up. [sw] And here's the loan with the swap. It's flat. [up] On the right side, that's great. [dn] But look at the left side. [lo] If SOFR drops to 2%, everybody else is paying 4%, and Grizzly is still paying 6. The swap didn't cost anything to sign, and that's what it costs. You give up the good years to get rid of the bad ones.

## Put a cap on it (cap)

```screen
# A cap stops the rate at 5%
[left 66]
chart h=540 left=90 x=2..8 y=2..10:2 % xt="2 2%, 5 SOFR at 5%, 8 8%" right=60
- @un line gray 2,4 8,10 at=5.2,9.4 to=7 ;; No hedge
- @cap line green 2,4.5 5,7.5 8,7.5 at=6.5,5 ;; Cap
- @k vline gray 5
[right]
note @pr The premium ;; 0.5%, or $25,000 a year
note @most The most that it pays ;; 5% + 2% + 0.5% = ==@most+3 7.5%==
image forecast-hedge-shield 1:1 w=290
```

What if Grizzly thinks that rates might fall, and it wants to be there if they do? Then it buys a cap. [un] A cap is a kind of insurance on the rate. [pr] It pays a premium up front, and here that works out to half a percent for the year. [k] If SOFR goes above 5%, the seller pays Grizzly the difference. [cap] So the cost goes up with SOFR until it gets to 5, and then it stops. [most] The most that Grizzly can pay is 5, plus the 2, plus the half percent for the cap. That's 7.5%. And if SOFR drops to 2%, Grizzly pays 4.5. It keeps the good years. It just paid $25,000 for them.

## Pay for the cap with a floor (collar)

```screen
# A collar keeps the rate between two lines
[left 66]
chart h=540 left=90 x=2..8 y=2..10:2 % xt="2 2%, 5 SOFR at 5%, 8 8%" right=60
- @un line gray 2,4 8,10 at=5.2,9.4 to=7 ;; No hedge
- @c1 vline gray 5
- @f1 vline gray 3
- @col line green 2,5 3,5 5,7 8,7 at=6.3,5 ;; Collar
[right]
table The deal |
- @c1 Buy a cap | At 5%
- @f1 Sell a floor | At 3%
- (total) @z Premium | $0
```

And if it doesn't want to pay the $25,000? [un] Then there's the collar. [c1] Grizzly buys the same cap at 5%. [f1] And it sells a floor at 3%. That means that if SOFR goes below 3, Grizzly has to pay the bank the difference. [z] The bank pays for that promise, and if you pick the two rates right, one premium pays for the other. So it's called a zero-cost collar. [col] Now the cost can move, but only between 5% and 7%. Zero cost, but again, not free. Grizzly sold the very best years to pay for its protection from the very worst ones.

## You try all three (try)

```screen
# SOFR goes to 6%
[left 60]
table The deal | Terms
- @f1 The loan | <SOFR + 2%
- @f2 A swap | <Pay 4%, get SOFR
- @f3 Or a cap | <At 5%, for 0.5%
- @f4 Or a collar | <3% to 5%, for $0
[right]
countdown What does each one cost, all in?
image bond 1:1 w=290
--- @done
# No tool wins every time
table All-in cost, if SOFR is | 2% | 4% | 6% | 8%
- @w0 No hedge | 4% | 6% | 8% | 10%
- @w1 Swap | 6% | 6% | @w1b 6% | 6%
- @w2 Cap | 4.5% | 6.5% | @w2b 7.5% | 7.5%
- @w3 Collar | 5% | 6% | @w3b 7% | 7%
note @ask What are you afraid of? ;; Any change, a big one, or paying a premium
```

Your turn. Say that SOFR goes to 6%. [f1] Without a hedge, the loan would cost 8%. [f2] So what does it cost in all with the swap, [f3] with the cap, [f4] and with the collar? [stop] Stop the video here, and work it out. [pause 8] [done] [w0] Here's the whole table, and you want the column for 6%. [w1] With the swap, [w1b] it's 6, like always. [w2] With the cap, the seller pays the 1 point above 5, so it's 7, [w2b] plus the premium, 7.5%. If you got 7, you forgot the premium. That's the slip that the exam is hoping for. [w3] And with the collar, [w3b] it's 7. Now read across. The swap is best when rates go up. The cap is better than the swap when rates fall. [ask] So there's no right answer until you ask what the company is afraid of.

## Now the same thing in euros (net)

```screen
# Hedge the difference, not both sides
[left 66]
stack max=400000 A customer owes Grizzly €400,000
- @rec gray 250000 €250,000 ;; Pays the supplier
- @net green 150000 €150,000 ;; Net asset
stack max=400000 Grizzly owes a supplier €250,000
- @pay gray 250000 €250,000
note @drop If the euro falls from $1.10 to $1.00 ;; €150,000 × $0.10 = $15,000 lost
[right]
image working-capital-pipes 1:1 w=380
```

Interest rates aren't the only thing that moves. [rec] Grizzly has a customer in Germany that'll pay it 400,000 euros in 90 days. [pay] It also owes a supplier 250,000 euros on the same day. So how much is really at risk? Not 400,000. The first 250,000 comes in one door and goes out the other. [net] It's the 150,000 that's left. That's the net exposure, and Grizzly has more euros coming in than going out, so it's a net asset. [drop] If the euro falls by 10 cents, those euros bring in $15,000 less. So before you hedge anything in another currency, net it first.

## Lock it in, or buy a way out (forward)

```screen
# A forward is flat, and an option has a floor
[left 66]
chart h=540 x=1..1.2 y=150000..180000:10000 $ xt="1 $1.00 a euro, 1.08 $1.08, 1.2 $1.20" right=60
- @miss! area gray 1.08,162000 1.2,180000 1.2,162000 1.08,162000
- @no line gray 1,150000 1.2,180000 at=1.053,152300 to=1.025 ;; No hedge
- @fw line green 1,162000 1.2,162000 at=1.16,155000 ;; Forward
- @op line dark 1,159000 1.08,159000 1.2,177000 at=1.114,155000 to=1.088 ;; Option
[right]
table €150,000 |
- @fw Forward | $162,000
- @op Option floor | $159,000
note @fu Need oil instead? ;; Futures lock in that price
```

[no] With no hedge, what Grizzly gets depends on the euro in 90 days. Now, it's going to have euros that it wants to get rid of. So it sells them today, for delivery in 90 days. That's a forward contract. [fw] At $1.08, that's $162,000, no matter what. If it needed euros instead, it would do the opposite, and buy them forward. Look at that line. It's flat, like the swap. And it has the same catch. [miss] If the euro goes to $1.20, Grizzly still gets $162,000. The other way is an option. For 2 cents a euro, or $3,000, Grizzly can buy the right to sell at $1.08. [op] If the euro falls, it uses the option, and it nets $159,000. If the euro goes up, it throws the option away, and sells at the market price. That's the cap all over again. You pay a premium, and you keep the upside. [fu] It even works for things you buy. If it's oil that you need to buy, futures contracts lock in that price the same way.

## Two questions (recap)

```screen
# What does each one take from you?
[left 70]
table  | Interest rate | Foreign currency
- @r1 Fix it, and give up the upside | <Swap | <Forward
- @r2 Pay a premium, and keep the upside | <Cap | <Option
- @r3 Give up part of the upside | <Collar | 
note @r4 First, find out how much is at risk ;; Then ask which direction hurts
[right]
image city-bond 1:1 w=360
```

So, when you see one of these, ask what it takes from you. [r1] A swap and a forward don't charge you anything, but they take the good outcomes along with the bad. [r2] A cap and an option charge a premium, and you keep the good outcomes. [r3] A collar is in between. It takes some of the good ones, and it doesn't charge a premium. [r4] And before any of that, work out how much is really at risk, and which direction would hurt you.

## One from the book (question)

Now one from the book. Sloth Security has customers in Japan, and suppliers in Japan. Look closely at which side is bigger. It's not like Grizzly. Then you need two things, an amount and a direction. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# Sloth will need yen, so it buys them
[left 52]
table In 90 days | Yen
- @a Customers pay Sloth | ¥200,000,000
- @b Suppliers get paid | (350,000,000)
- (total) @c Net liability | (¥150,000,000)
note @d What hurts? ;; A stronger yen, so set the price now
[right]
answers
- @ok Buy ¥150,000,000 forward
- @x1 Buy ¥350,000,000 forward ;; Ignores the yen coming in
- @x2 Sell ¥150,000,000 forward ;; The wrong direction
- @x3 Sell ¥200,000,000 forward ;; Hedges the smaller side
```

Net it first. [a] 200 million yen is coming in, [b] and 350 million is going out. [c] So Sloth will be short 150 million yen. That's a net liability. [d] What would hurt it? If the yen gets stronger, those yen cost more dollars. So it wants to set the price today. [ok] It buys 150 million yen forward. [x1] If you bought 350 million, you forgot that Sloth's customers are bringing 200 million of it. [x2] If you sold 150 million, you had the right amount, but Sloth doesn't have extra yen to sell. It needs them. [x3] And selling 200 million covers what's coming in, and leaves all 350 million of the payables open. By the way, you never needed the exchange rate.

## Where to go next (outro)

[links] The full chapter is free on cpabear.com, along with practice questions, and there's a simulation on hedging currencies, interest rates, and commodity prices. [next] In the next video, we'll meet Panda Industries. It makes a profit, and it has $8,000,000 that it can't touch. We'll find out where it is, and what it's worth to get some of it back. [date] See you there.
