---
number: 14.5
title: Foreign currency // receivables and payables
subtitle: Three dates, three exchange rates, and what moves
bear: globe
links: Foreign Currency Issues: the chapter, practice questions, and a simulation
question: MCQ-FAR-00672
---

## Three prices for one machine (hook)

```screen
# What €100,000 costs in dollars
chart h=600 x=0..70 y=104000..120000:4000 $ xt="5 December 1, 35 December 31, 65 January 30"
- @line line gray 0,108500 5,110000 10,111500 15,110800 20,113500 25,112800 30,115200 35,116000 40,117200 45,115600 50,116000 55,114200 60,114700 65,113000 70,113400
- @buy dot green 5,110000 at=6.5,107100 ;; Buys the machine // $110,000
- @year dot green 35,116000 at=20,119400 ;; Year-end // $116,000
- @pay dot green 65,113000 at=57,110600 ;; Pays // $113,000
```

Polar Inc. is a U.S. company, and it buys a machine from a supplier in Germany. The price is 100,000 euros, and Polar has 60 days to pay. [line] But a euro doesn't cost the same number of dollars every day. [buy] When the machine arrives, 100,000 euros costs $110,000. [year] At the end of the year, it costs $116,000. [pay] And when Polar pays, it costs $113,000. So what did the machine cost? What does Polar owe at year-end? And where does the difference go? [title] In this video, you'll follow one purchase through its three dates, then turn it around for a sale.

## The currency you settle in (counts)

```screen
# What matters is the currency you settle in
text @f Polar's functional currency: the **U.S. dollar**
table For Polar, a U.S. company | Foreign currency?
- @a A machine from Germany, paid for in euros | @a1! **Yes**
- @b A sale to a customer in London, paid in dollars | @b1! **No**
- @c A loan from a bank in Chicago, repaid in euros | @c1! **Yes**
```

First, which transactions does this apply to? Polar keeps its books in dollars, because that's the currency of the place where it mostly does business. [f] That's called its functional currency. A foreign currency transaction is one that will be settled in some other currency. So try three. [a] The machine from Germany, paid for in euros. [a1] Yes. [b] What about a sale to a customer in London, who'll pay in dollars? [pause 1.5] [b1] No. Polar knows exactly how many dollars it'll get. The customer has the exchange rate to worry about. [c] And a loan from a bank in Chicago that has to be repaid in euros? [c1] Yes. The bank is American, but the debt is in euros. So don't look at where the other side is. Look at what gets paid.

## Date 1: record it (record)

```screen
# Date 1: record it at the spot rate
timeline 0..60 pad=60
- @o 8 November 1 ;; Orders it: $1.08
- @d 44 December 1 ;; It arrives: $1.10
eq @e €100,000 × $1.10 | @e+1 **= $110,000**
journal December 1, Year 1
- @j1 Dr Equipment | 110,000
- @j2 Cr Accounts payable | 110,000
```

[o] Polar orders the machine on November 1. Nothing gets recorded yet. An order is only a promise. [d] The machine arrives on December 1, and that's when it becomes Polar's. So December 1 is the transaction date. Take the spot rate, which is just the exchange rate on that day: $1.10 for a euro. [e] Multiply, and it's $110,000. [j1] Debit equipment, [j2] and credit accounts payable. Now, look at those two accounts, because from here on, they go separate ways.

## Date 2: the debt moves (yearend)

```screen
# Date 2: the debt moves, and the machine does not
stack max=116000 The machine: still $110,000
- @m gray 110000
stack max=116000 The debt: €100,000 × $1.16 = $116,000
- @d gray 110000 $110,000 ;; As recorded
- @l green 6000 $6,000
--- @entry
# The loss counts now, before anything is paid
journal December 31, Year 1
- @j1 Dr Foreign currency transaction loss | 6,000
- @j2 Cr Accounts payable | 6,000
text @ni In net income, not other comprehensive income
text @spot At the spot rate on **December 31**
text @fwd [q:Not the rate on the day it pays, and not the forward rate]
```

Now it's December 31, and a euro costs $1.16. [m] The machine stays at $110,000. It's a nonmonetary item, like inventory or land. Its cost was settled on the day that Polar got it. [d] But the debt is a monetary item. Polar still owes 100,000 euros, [l] and now it takes $116,000 to pay them. That's $6,000 more. [entry] So write it down. [j1] Debit a loss, [j2] and credit accounts payable. [ni] The loss goes in net income, this year, even though Polar hasn't paid anything yet. It isn't other comprehensive income. [spot] And use the spot rate on December 31. [fwd] Not the rate on the day that Polar pays, even if you know it by the time the statements go out. And not the forward rate, which is a price for euros to be delivered later.

## Date 3: pay it (settle)

```screen
# Date 3: pay it at that day's rate
journal January 30, Year 2
- @j1 Dr Accounts payable | 116,000
- @j2 Cr Cash: €100,000 × $1.13 | 113,000
- @j3 Cr Foreign currency transaction gain | 3,000
--- @years
# Each year reports its own part
chart h=500 x=0..70 y=104000..120000:4000 $ xt="5 December 1, 35 December 31, 65 January 30"
- @y0 hline gray 110000 at=22,107300 ;; Recorded: $110,000
- @y1 line dark 5,110000 35,116000 at=7,117300 ;; Year 1: $6,000 loss
- @y2 line green 35,116000 65,113000 at=44,117800 ;; Year 2: $3,000 gain
- @y3 dot green 65,113000 at=52,111600 ;; Paid: $113,000
text @exam For one year, start from the **later** date: the purchase, or the last balance sheet
```

On January 30, Polar pays. The euro has come down to $1.13. [j1] Take the whole debt off the books. It's there at $116,000. [j2] The euros cost only $113,000. [j3] So the other $3,000 is a gain. [years] Now look at both years together. [y0] Polar recorded $110,000. [y1] In Year 1, there was a $6,000 loss. [y2] In Year 2, there's a $3,000 gain. [y3] And it paid $113,000. From start to finish, that's a $3,000 loss. Here's what the exam likes to do. It asks for Year 2 alone, and one of the wrong answers is the $3,000 loss for the whole thing. [exam] So start from the later date: the day of the transaction, or the last balance sheet, whichever is more recent.

## Turn it around (sale)

```screen
# A sale works the other way around
table Polar sells for £50,000 | Rate | Receivable | Net income
- @a November 15: the sale | $1.30 | $65,000 | Revenue $65,000
- @b December 31 | 1.36 | 68,000 | Gain $3,000
- @c January 15: collected | 1.33 | 66,500 | Loss $1,500
--- @ask
# Is that more dollars, or fewer?
table If the foreign currency gets | Stronger | Weaker
- @r A receivable: you get it | @r1 Gain | @r2 Loss
- @p A payable: you owe it | @p1 Loss | @p2 Gain
```

Now turn it around. Polar sells some goods to a customer in London for 50,000 pounds. [a] The rate is $1.30, so it records sales revenue of $65,000. That number never changes again. Only the receivable moves. [b] At year-end, the pound is up to $1.36, so the receivable goes up to $68,000. That's a $3,000 gain. [c] Then the pound slips to $1.33. Polar collects $66,500, and it has a $1,500 loss. [ask] So when the rate moves, a receivable and a payable go in opposite directions. You don't need to memorize that. Just ask: is that more dollars, or fewer? [r] If the pound gets stronger, and somebody's going to pay you pounds, [r1] that's more dollars for you. A gain. [p] If you owe pounds, [p1] it takes more dollars to pay. A loss. And if the pound gets weaker, [r2] both of those [p2] flip.

## Upside-down rates (quote)

```screen
# Yen per dollar: divide, and read it backward
eq @dq Direct, dollars per euro: **multiply.** | @iq Indirect, yen per dollar: **divide.**
table Polar owes ¥4,800,000 | Yen per dollar | In dollars
- @a December 1 | 150 | @a1 $32,000
- @b December 31 | 160 | @b1 30,000
- @c (total) The debt went down: a gain | | @c1 $2,000
text @d More yen per dollar means a **weaker** yen
```

One more trap is in how the rate is written. [dq] So far, it's been dollars for one euro. That's a direct quote, and you multiply. [iq] But a rate can also go the other way, such as yen for one dollar. That's an indirect quote, and you divide. Say that Polar owes 4.8 million yen. [a] At 150 yen to the dollar, [a1] that's $32,000. [b] By year-end, the rate has gone up to 160. It looks as if the yen got stronger. [d] It's the opposite. If a dollar buys more yen, each yen is worth less. [b1] So the debt goes down, to $30,000, [c] and [c1] Polar has a $2,000 gain.

## The whole thing on one screen (recap)

```screen
# One purchase, three dates
table | Machine | Debt | Net income
- @r1 December 1: spot rate | @r1 $110,000 | @r1 $110,000 |
- @r2 December 31: new spot rate | @r2 110,000 | @r3 116,000 | @r3 Loss $6,000
- @r4 January 30: pay it | @r4 110,000 | @r4 0 | @r5 Gain $3,000
text @r6 A receivable: the same dates, the other way around
```

Here it is on one screen. [r1] On the day of the transaction, record both sides at the spot rate. [r2] At year-end, leave the machine alone. [r3] Move the debt to the new spot rate, and put the difference in net income. [r4] When you pay, use that day's rate, [r5] and whatever changed since year-end is in net income, too. [r6] A receivable goes through the same three dates. Only the gains and losses switch sides.

## Your turn (question)

Now you try one from the book. Bear Co. has a receivable in euros and a payable in euros, and the euro gets weaker. There aren't any amounts, so make some up if it helps. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# The receivable loses, and the payable gains
[left 56]
table fit Say €100,000 | At $1.20 | At $1.10
- @r Receivable | $120,000 | @r2 $110,000
- @p Payable | 120,000 | @p2 110,000
eq @r3 Bear gets $10,000 less: | **a loss**
eq @p3 Bear pays $10,000 less: | **a gain**
[right]
answers
- @ok Loss; gain
- @x1 Loss; loss ;; Has the payable wrong
- @x2 Gain; gain ;; Has the receivable wrong
- @x3 Gain; loss ;; Is for a stronger euro
```

Let's make up some numbers. Say that both of them are for 100,000 euros, and a euro goes from $1.20 down to $1.10. [r] The receivable was worth $120,000. [r2] Now it's worth $110,000. [r3] Bear is going to get fewer dollars, so that's a loss. [p] The payable starts at $120,000, too, [p2] and it goes down to $110,000. [p3] But this time, Bear pays fewer dollars, and that's a gain. [ok] So it's a loss, and then a gain. Now the wrong answers. [x1] A loss on both has the payable wrong. [x2] A gain on both has the receivable wrong. If the two are in the same currency, they always go in opposite directions. [x3] And the last one is what you'd get if the euro had become stronger.

## Where to go next (outro)

That's foreign currency. [links] The full chapter is free on cpabear.com, along with practice questions and a simulation with a purchase in yen, a sale in pounds, and a loan in euros. [next] In the next video, the company isn't trying to make a profit at all, and its statements look different. [date] See you there.
