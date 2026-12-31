---
number: 10.5
title: Remeasurement: when the // gain goes to net income
subtitle: Sort the balance sheet in two, and each half gets its own rate
bear: idea
question: MCQ-BAR-00682
links: Foreign Currency Remeasurement // and Consolidation: the chapter, practice questions, and a simulation
---

## Most of it came from a loan (hook)

```screen
# Koala made $60,000 this year
[left 54]
columns h=480 $
- @s1 Selling tents | 5,000
- @s2 green Owing rand | 55,000
[right]
image sewing-tent 1:1 w=440
```

Koala Tents is in Cape Town, in South Africa. This year it added $60,000 to its parent's net income. Now, guess how much of that came from tents. [s1] $5,000. [s2] The other $55,000 came from owing money. Koala has a bank loan in rand, South Africa's currency. This year, the rand fell, and Koala made more from that than it did from a year of sewing. [title] In this video, you'll see how a company can gain when its own country's currency falls, and why this time the gain goes straight to net income.

## Books in rand, business in dollars (setup)

```screen
# Koala's business runs on dollars
[left 68]
table | Koala Tents
- @a1 Its books | Rand
- @a2 Its customers | In the U.S., through Polar Inc.
- @a3 Its cash | Goes to Polar
- (total) @a4 Functional currency | Dollar
note @aim What if the books had always been in dollars? ;; That is the balance sheet you want
[right]
image working-capital-pipes 1:1 w=380
```

Last time, Cub sold skis in France, and lived on euros. Koala's different. [a1] It keeps its books in rand. [a2] But its parent, Polar Inc., designs the tents and sells them in the U.S., [a3] and the cash goes to Polar. [a4] So Koala's functional currency is the dollar. You don't translate it. You remeasure it. And that changes what you're trying to do. With Cub, you wanted to keep the French business looking like itself. With Koala, there isn't a separate business to protect. It's a workshop for Polar that happens to write things down in rand. [aim] So ask what the books would say if somebody had kept them in dollars from the first day. That one question gives you every rate.

## Pull the balance sheet apart (split)

```screen
# Is it a fixed number of rand, or is it a thing?
svg h=540
<g data-at="fix"><text x="380" y="44" text-anchor="middle" font-weight="500">A fixed number of rand</text></g>
<g data-at="m1"><icon name="banknote" x="190" y="76" size="110" /><text x="190" y="232" text-anchor="middle" class="ax">Cash</text></g>
<g data-at="m2"><icon name="receipt" x="570" y="76" size="110" /><text x="570" y="232" text-anchor="middle" class="ax">Receivables</text></g>
<g data-at="m3"><icon name="file-text" x="190" y="270" size="110" /><text x="190" y="426" text-anchor="middle" class="ax">Payables</text></g>
<g data-at="m4"><icon name="landmark" x="570" y="270" size="110" /><text x="570" y="426" text-anchor="middle" class="ax">Bank loan</text></g>
<g data-at="now"><text x="380" y="520" text-anchor="middle" font-weight="500">Today's rate</text></g>
<g data-at="thing"><text x="1300" y="44" text-anchor="middle" font-weight="500">A thing</text></g>
<g data-at="n1"><icon name="tent" x="1110" y="76" size="110" /><text x="1110" y="232" text-anchor="middle" class="ax">Inventory</text></g>
<g data-at="n2"><icon name="factory" x="1490" y="76" size="110" /><text x="1490" y="232" text-anchor="middle" class="ax">Equipment</text></g>
<g data-at="n3"><icon name="shield" x="1110" y="270" size="110" /><text x="1110" y="426" text-anchor="middle" class="ax">Prepaid insurance</text></g>
<g data-at="n4"><icon name="package" x="1490" y="270" size="110" /><text x="1490" y="426" text-anchor="middle" class="ax">Tents owed to customers</text></g>
<g data-at="then"><text x="1300" y="520" text-anchor="middle" font-weight="500">The rate on day one</text></g>
```

So pull the balance sheet apart. [fix] On one side, put everything that's a fixed number of rand. [m1] Cash. [m2] Receivables. [m3] Payables. [m4] The bank loan. If Koala owes 4 million rand, it owes 4 million, whatever a rand is worth. In dollars, that's a different amount every day. [now] So these get today's rate. They're called monetary items. [thing] On the other side, put the things. [n1] Tents and fabric. [n2] Sewing machines. If the books had been in dollars, Koala would have written down what it paid on the day it bought them, and left it alone. [then] So they get the rate from that day. Now the two that fool people. [n3] Prepaid insurance feels like cash. But nobody's going to hand you rand for it. You'll use it up. [n4] And when customers pay you early, you do owe them. But you owe them tents, not rand. So both of those are things.

## The balance sheet (bs)

```screen
# Two rates on the same balance sheet
table tight | Rand | Rate | Dollars
- (hl@mon) @b1 Cash | 2,000,000 | 0.05 | 100,000
- (hl@mon) @b2 Receivables | 1,000,000 | 0.05 | 50,000
- @b3 Inventory | 1,000,000 | 0.06 | 60,000
- @b4 Equipment, net | 6,000,000 | 0.08 | 480,000
- (hl@mon) @b5 Payables | (1,000,000) | 0.05 | (50,000)
- (hl@mon) @b6 Bank loan | (4,000,000) | 0.05 | (200,000)
- (total) @b7 Net assets | 5,000,000 | | $440,000
```

Here are the numbers. The rand started the year at 6 cents, and it ended at 5. [b1] Cash is 2 million rand, at 5 cents. $100,000. [b2] Receivables get 5 cents too. [b3] The fabric was all bought in January, so it gets 6 cents. [b4] The sewing machines were bought years ago, when a rand was worth 8 cents, so they stay at 8. [b5] Back to today's rate for the payables, [b6] and the loan. [b7] Net assets come to $440,000. [mon] In the last video, every line here had the same rate. Now only these four do.

## The income statement (is)

```screen
# An expense gets the rate of the thing it used up
table tight | Rand | Rate | Dollars
- @i1 Revenue | 8,000,000 | 0.055 | $440,000
- (hl@why) @i2 Cost of goods sold | (5,000,000) | 0.06 | (300,000)
- (hl@why) @i3 Depreciation | (1,000,000) | 0.08 | (80,000)
- @i4 Other expenses | (1,000,000) | 0.055 | (55,000)
- (total) @i5 Income so far | 1,000,000 | | $5,000
```

Now the income statement. [i1] Revenue came in all year, so it gets the average, five and a half cents. [i4] So do the other expenses, like office pay and rent. [i2] But cost of goods sold is fabric that Koala bought in January, so it gets 6 cents. [i3] And depreciation is a piece of those old machines, so it gets 8. [why] These two are the ones to remember. The expense follows the asset. [i5] In rand, Koala made a million. In dollars, it's only made $5,000 so far, because its costs were paid with rand that were worth more.

## Find the gain (try)

```screen
# Net assets are $440,000, so what is missing?
[left 56]
table
- @t1 Common stock, at 0.08 | $240,000
- @t2 Retained earnings, January 1 | 140,000
- @t3 Income so far | 5,000
- @t4 Gain or loss | ?
- (total) @t5 Equity | $440,000
[right]
countdown
image npv-cash-ladder 1:1 w=290
```

You've done this part before. It's a plug again. [t5] Net assets are $440,000, so equity has to be 440. [t1] The common stock is 3 million rand, at the old 8 cents, so $240,000. [t2] Retained earnings started the year at $140,000, from last year's report. There weren't any dividends. [t3] And there's the $5,000. [t4] So what's missing? You saw the number at the start. Now find it yourself, and say if it's a gain or a loss. [stop] Stop the video here, and work it out. [pause 8]

## Where the gain came from (gain)

```screen
# It takes fewer dollars to pay back the same rand
[left 50]
cap Paying back 9 million rand
columns h=420 $
- @c1 January, at 0.06 | 540,000
- @c2 green December, at 0.05 | 450,000
[right]
table
- @g1 Saved on what it owed | $90,000
- @g2 Lost on rand from sales | (35,000)
- (total) @g3 Remeasurement gain | $55,000
```

240, plus 140, plus 5 is 385. You need 440, so it's a gain of $55,000. Where did it come from? After it bought the fabric in January, Koala owed 9 million more rand than it had. [c1] That day, paying it all back would have taken $540,000. [c2] By December, the same 9 million takes only 450. [g1] That's $90,000 that Koala doesn't have to pay. [g2] But it works the other way, too. Over the year, sales brought in 7 million rand, after the other expenses. Koala held that rand while it fell, by half a cent on average, and lost $35,000. [g3] That leaves 55. So the plug and the reason agree.

## Gain or loss? (direction)

```screen
# Ask what it has more of
[left 70]
table | The rand falls | The rand rises
- @d1 It owes more rand than it has | @d1b Gain | @d1c Loss
- @d2 It has more rand than it owes | @d2b! Loss | @d2c! Gain
note @ni Koala's loan is really part of Polar's business ;; So the gain goes in net income: $5,000 + $55,000 = $60,000
[right]
image city-bond 1:1 w=360
```

You can get the direction before you do any math. Only the monetary items matter, because the things don't move. [d1] If you owe more rand than you have, [d1b] a falling rand is good for you, [d1c] and a rising one hurts. [d2] What if you've got a pile of rand, and hardly any debt? [pause 1.5] [d2b] Then it's the other way around. [d2c] [ni] And why does this go in net income? Think about FAR. If Polar borrowed rand itself, from its office in Chicago, that gain would be in net income. Koala is just an arm of Polar, so its loan is treated the same way. $5,000 from tents, plus 55 from the rand, is $60,000.

## Next to translation (compare)

```screen
# The functional currency picks the method
table tight | Current rate method | Temporal method
- @k0 Functional currency | Its own | The parent's
- @k1 Cash, receivables, debts | Today's rate | Today's rate
- @k2 Inventory, equipment | Today's rate | Old rate
- @k3 Cost of goods sold, depreciation | Average rate | Old rate
- @k4 Sales, other expenses | Average rate | Average rate
- (total) @k5 The difference | OCI | Net income
```

Put the two methods next to each other. The last video was the current rate method. This one's called the temporal method. [k0] The functional currency tells you which one you're in. [k1] Cash and debts get today's rate in both. [k2] Inventory and equipment are where they split. [k3] And so are the two expenses that come from them. [k4] Sales are the same in both. [k5] And the difference goes to OCI, or to net income. If you mix up the last row, try the first letters. Temporal goes to income. Current goes to the cumulative translation adjustment. The exam knows that people learn one method well, and forget to check which one the question wants. So look for the functional currency first.

## Sort, then pick a rate (recap)

```screen
# Sort first, and the rates follow
recap
- @r1 A fixed number of rand | @r1 Today's rate
- @r2 A thing | @r2 The rate on day one
- @r3 The cost of using it up | @r3 The same old rate
- @r4 Sales, office pay, rent | @r4 The average
- @r5 Whatever is missing | @r5 Net income
```

So when the functional currency is the parent's, sort before you calculate. [r1] If it's a fixed number of rand, it gets today's rate. [r2] If it's a thing, it keeps the rate from day one. [r3] The cost of using it up keeps that same rate. [r4] Everything else in the income statement gets the average. [r5] And whatever's missing goes in net income.

## Which one gets today's rate? (question)

Here's one from the book. Same idea, but in pesos. You'll see four items from a balance sheet, and only one of them gets the rate on the balance sheet date. For each one, ask whether somebody's going to pay it in pesos. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# Which one is paid in pesos?
[left 64]
answers
- @x1 Prepaid insurance covering Year 3 ;; Used up, not collected
- @x2 Inventory carried at cost ;; A thing, at the rate when it was bought
- @x3 Revenue collected in advance from customers ;; Settled with goods, not pesos
- @ok A note payable due in pesos in Year 5
[right]
image eoq-order-cycle 1:1 w=400
```

[x1] Start with the prepaid insurance. The pesos are already spent. All that's left is coverage, so it keeps its old rate. [x2] Inventory at cost is a thing. Old rate. [x3] Revenue collected in advance is the good trap, because it's a liability, and it feels like the loan. But the company will pay it back with goods, not with pesos. [ok] So it's the note payable. It's a fixed number of pesos, and it doesn't matter that it isn't due until Year 5. If you picked the advance from customers, you sorted by debits and credits. Sort by how it gets settled.

## Where to go next (outro)

So the next time that you see a gain from a falling currency, look for the debt. [links] The full chapter is free on cpabear.com, along with practice questions and a simulation with a Brazilian subsidiary. [next] In the next video, we go back to the other adjustment, the one that waits in equity. We'll watch it build up for three years, and then sell the company, and see where it goes. [date] See you there.
