---
number: 6.11
title: How much working capital // is enough?
subtitle: Three ways to run it, and a tool for cash, receivables, and inventory
bear: piggy
voice: Boyd
spoken: shine
links: Working Capital Management, // and Managing Receivables, Inventory, // and Payables: the chapters, practice questions, and a simulation
---

## Too little, or too much (hook)

```screen
# __@t1 Working capital__ pays for the day to day
[left 38]
image camp-gear 1:1 w=480
[right]
list plain
- @a0 __@a0b Panda Industries__ sells camping gear
- @a1 __@a1b Cash__, in the bank
- @a2 __@a2b Receivables__: customers will pay soon
- @a3 __@a3b Inventory__: tents that will sell soon
- @a4 Less __@a4b=yellow the bills that are due soon__
--- @tm
# Is the cupboard __@t2 full, or bare__?
[left 38]
image bare-or-full-pantry 1:1 w=480
[right]
list plain
- @b1 Too little: one bad month, // and __@b1b=yellow you can't pay a bill__
- @b2 Too much: all that money // __@b2b=yellow earns very little__
```

How much working capital does a company need? [t1] Working capital is the money that it runs on from day to day. [a0] Take [a0b] Panda Industries, which sells tents and camping gear. It has [a1] [a1b] cash in the bank, [a2] [a2b] receivables that customers will pay soon, [a3] and [a3b] inventory that it will sell soon. [a4] Take away [a4b] the bills that are due soon, and that's working capital. [tm] It's a bit like a cupboard at home. Is it [t2] full, or is it bare? [b1] If you keep too little, then after one bad month, [b1b] you can't pay a bill. [b2] If you keep too much, it's safe, but all that money [b2b] earns very little. [title] In this video, we'll split working capital into [two] two kinds, and compare [ways results] three ways to pay for it. We'll see [risks] what can go wrong. And then we'll take one tool for each part of it: [lock] a faster way to get your cash, [factor] what it costs to sell your receivables, and [abc] which inventory to watch. And we'll see [spare] where the spare cash goes.

## Two kinds of working capital (two)

```screen
# Some of it is __@t1 always there__. Some is __@t2 seasonal__
columns h=420 $ stacked
- (legend) gray Always there
- (legend) green Seasonal
- @q1 First quarter | 10000000
- @q2 Second | 10000000 | 2000000
- @q3 Third | 10000000 | 4000000
- @q4 Fourth | 10000000 | 2000000
text @q5 Always there: __@q6* permanent current assets__
--- @bo
# Two ways __@t3 to borrow for it__
buckets h=230
- @l1 ![hourglass] __@l1b* Long-term__ loan
  - @l2 Interest of __@l2b=yellow 8%__
  - @l3 __@l3b Nothing to renew__ for years
- @s1 ![loan] __@s1b* Short-term__ loan
  - @s2 Interest of __@s2b 6%__
  - @s3 You have to __@s3b=yellow pay it back soon__
```

Start with the current assets. [t1] Some of them are always there. Even in [q1] its slowest quarter, Panda needs 10 million dollars of them. There are some tents on the shelf, and some customers who haven't paid yet. [q5] Those are called [q6] permanent current assets. And [t2] some are seasonal. Panda gets ready for the holidays, so it adds [q2] two million dollars in the second quarter, and [q3] four million in the third. [q4] Then it sells the tents, and the money comes back. [bo] So where does the money come from? There are [t3] two ways to borrow it. [l1] A [l1b] long-term loan [l2] costs Panda [l2b] 8%, [l3] but there's [l3b] nothing to renew for years. [s1] A [s1b] short-term loan [s2] is cheaper, at [s2b] 6%, [s3] but you have to [s3b] pay it back soon, or ask the bank for another one.

## Three ways to pay for it (ways)

```screen
# Three strategies: __@t1 which loan pays for what?__
table Strategy | Always there | Seasonal
- @c1 __@c1b* Conservative__ | Long-term | __@c2b Long-term, too__
- @m1 __@m1b* Matching__ | Long-term | __@m2b Short-term__
- @g1 __@g1b* Aggressive__ | __@g2b=yellow Partly short-term__ | Short-term
--- @ch
# Who is __@t2=yellow never out of short-term debt__?
chart h=470 x=1..4 y=0..8000000:2000000 $ xt="1 First quarter, 2 Second, 3 Third, 4 Fourth"
- @k1 line gray 1,0 2,0 3,0 4,0 at=3.3,700000 ;; Conservative
- @k2 line dark 1,0 2,2000000 3,4000000 4,2000000 at=2.35,1700000 ;; Matching
- @k3 line green 1,3000000 2,5000000 3,7000000 4,5000000 at=1.2,5600000 ;; Aggressive
- @k4 (ring) dot green 1,3000000 at=1.08,2200000 ;; $3,000,000
```

That gives Panda [t1] three strategies. [c1] The [c1b] conservative one is the careful one. It uses long-term loans for what's always there, and [c2b] for the season, too. When the season's over, the spare money sits in Treasury bills. [m1] Then there's [m1b] matching. You match the loan to what it pays for. Long-term loans pay for what's always there, and [m2b] short-term loans pay for the season. [g1] And the [g1b] aggressive one goes further. It keeps less cash and fewer tents, and it uses [g2b] short-term loans even for part of what's always there. [ch] Look at how much each one borrows short term. [k1] The conservative plan borrows nothing. [k2] Under matching, it goes up for the season, and then back down to zero, because the tents sell and pay off the loan. [k3] But the aggressive plan is higher all year. [t2] It never gets to zero. [k4] Even in the slowest quarter, it still owes three million dollars.

## What each one earns (results)

```screen
# More return, and __@t1=yellow less safety__
table Panda Industries | Conservative | Matching | Aggressive
- @i1 Interest for the year | @i2 $720,000 | @i3 $600,000 | @i4 __@i4b* $380,000__
- @r1 Return on equity | @r2 17.1% | @r3 18.0% | @r4 __@r4b* 19.7%__
- @u1 Current ratio | @u2 __@u2b* 3.50__ | @u3 2.00 | @u4 __@u4b=yellow 1.11__
--- @wh
# Where does __@t2 the saving of $340,000__ come from?
bridge h=440 $
- @b1 (start) Conservative | 720000
- @b2 green Matching: // __@b2b no idle money__ | -120000
- @b3 green Holds fewer // tents and less cash | -160000
- @b4 green Borrows at 6%, // not at 8% | -60000
- @b5 (total) Aggressive | 380000
```

So which one is best? Everything else is the same, so look at [i1] the interest. The conservative plan pays [i2] 720,000 dollars for the year. Matching pays [i3] 600,000. And the aggressive plan pays only [i4] [i4b] 380,000. [r1] So its return on equity is the highest. It goes from [r2] 17.1% [r3] to 18 [r4] to [r4b] 19.7%. [u1] But now look at the current ratio. That's current assets divided by current liabilities. It goes the other way, from [u2] [u2b] 3.5, [u3] to 2, [u4] to only [u4b] 1.11. So you get more return, and [t1] less safety. [wh] Where does [t2] that saving come from? [b1] Start with the conservative plan. [b2] Matching saves 120,000, because it doesn't pay for [b2b] money that sits idle. [b3] The aggressive plan then holds two million dollars less in tents and cash, and at 8%, that saves 160,000. [b4] And it pays 6% instead of 8% on three million dollars. That's 60,000 more. [b5] And there's our 380,000.

## What can go wrong (risks)

```screen
# An aggressive plan has __@t1=yellow four risks__
[left 38]
image thin-ice-skater 1:1 w=480
[right]
list plain
- @a1 __@a1b Refinancing__: the bank says no
- @a2 __@a2b Interest rates__: they go up
- @a3 __@a3b Lost sales__: the shelf is empty
- @a4 __@a4b Covenants__: __@a4c=yellow a ratio gets too low__
--- @nu
# What would __@t2 each one cost__ Panda Industries?
table | The numbers | The damage
- @n1 Rates go up 3 points | @n2 3% × $5,000,000 | @n3 __@n3b=yellow $150,000 more interest__
- @n4 The shelf is empty | @n5 3% of sales lost | @n6 __@n6b=yellow The extra profit is gone__
- @n7 The bank wants a ratio of 1.5 | @n8 It has 1.11 | @n9 __@n9b=yellow It breaks the agreement__
```

An aggressive plan has [t1] four risks, and you should be able to name them. [a1] The first is [a1b] refinancing. Panda keeps asking for a new short-term loan, and one day, the bank says no. [a2] The second is [a2b] interest rates. They could go up before the next loan. [a3] The third is [a3b] lost sales. A customer wants a tent, and the shelf is empty. [a4] And the fourth is [a4b] covenants. Those are the promises in a loan agreement, and one of them is often [a4c] a minimum current ratio. [nu] So [t2] what would that cost? [n1] Say that short-term rates go up by 3 points. [n2] Panda has five million dollars of short-term debt on average, [n3] so that's [n3b] 150,000 dollars more interest a year. [n4] Say that the shelves are empty too often. [n5] If Panda loses just 3% of its sales, [n6] [n6b] the extra profit over matching is gone. [n7] And say that the bank wants a current ratio of at least 1.5. [n8] Panda has 1.11, [n9] so [n9b] it breaks the agreement.

## Cash: get it sooner (lock)

```screen
# __@t1 A check__ takes five days to become cash
svg h=470
<trail y="280" stops="p1 220, p2 790, p3 1360" />
<g data-at="p1"><picture name="postbox" x="220" y="235" width="230" height="230" /></g><text data-at="p1" data-fx="fade" x="220" y="350" text-anchor="middle" font-weight="500">In the mail</text>
<g data-at="p2"><picture name="office" x="790" y="235" width="200" height="230" /></g><text data-at="p2" data-fx="fade" x="790" y="350" text-anchor="middle" font-weight="500">At the office</text>
<g data-at="p3"><picture name="bank" x="1360" y="235" width="230" height="220" /></g><text data-at="p3" data-fx="fade" x="1360" y="350" text-anchor="middle" font-weight="500">Clearing at the bank</text>
<text data-at="p4!" data-fx="fade" x="790" y="440" text-anchor="middle" hl="p4+0.2">This time is called float</text>
--- @lb
# __@t0 A lockbox__ makes it shorter
[left 38]
image public-mail-slot 1:1 w=480
[right]
list plain
- @x0 A mailbox near your customers, // and __@x0b the bank empties it__
- @x1 Time in the mail: __@x1b* shorter__
- @x2 Time at the office: __@x2b* gone__
- @x3 Time at the bank: __@x3b the same__
--- @pr
# Does __@t2 a lockbox__ pay for itself?
table Panda Industries | Each year
- @l1 2.5 days × $100,000 = __@l1b $250,000__ of cash | @l2 once
- @l3 Saved on that cash: $250,000 × 6% | ((@l4 $15,000))
- @l5 The bank's fees | @l6 ($11,475)
- (total) What Panda gains | ((@l7 $3,525))
text @l8 Don't take __@l8b=yellow yearly fees__ from cash that comes only once
```

Now, here's a tool for each part. First, cash. Many customers still pay by [t1] check, and a check takes time. [p1] It sits in the mail. [p2] Then it sits at Panda's office until somebody opens it. [p3] And then the bank has to clear it. That's five days in all. [p4] This time is called float. [lb] [t0] A lockbox makes it shorter. [x0] It's a mailbox close to your customers, and [x0b] the bank empties it. [x1] So the time in the mail is [x1b] shorter. [x2] The time at the office is [x2b] gone. [x3] The time at the bank is [x3b] the same. [pr] Is [t2] a lockbox worth its fee? Say it saves two and a half days. [l1] Panda gets 100,000 dollars a day, so it has [l1b] 250,000 dollars sooner. [l2] That happens once. [l3] But at 6% interest, having that cash saves [l4] 15,000 dollars every year. [l5] The bank's fees are [l6] 11,475, so Panda gains [l7] 3,525 a year. [l8] And there's a trap here. Don't take [l8b] the yearly fees away from the 250,000. Compare them with the 15,000.

## Receivables: sell them (factor)

```screen
# __@t1 Factoring__ means selling your receivables
[left 38]
image note-for-cash 1:1 w=480
[right]
list plain
- @a1 The buyer is called __@a1b* a factor__
- @a2 It pays most of the money __@a2b now__
- @a3 Then __@a3b it collects__ from the customers
- @a4 Without recourse: a customer doesn't pay? // __@a4b* The factor loses__, not you
--- @co
# What does it __@t2 cost in a year__?
table Panda Industries | Each year
- @f1 The fee: __@f1b 1.5%__ × __@f1c $36,500,000__ | @f2 $547,500
- @f3 Interest: 10% × $4,050,000 | @f4 $405,000
- @f5 No credit department to pay | @f6 __@f6b* ($200,000)__
- @f7 No bad debts | @f8 __@f8b* ($365,000)__
- (total) The real cost | ((@f9 $387,500))
--- @ra
# Turn it into __@t3 a yearly rate__
[left 38]
image calculator-tape 1:1 w=480
[right]
eq @g1 $387,500 | @g2 ÷ $4,050,000 | @g3 = ((@g3b 9.57%))
list plain
- @g4 Without the two savings, // it looks like __@g5=yellow 23.52%__
--- @bk
# Would __@t4 a bank loan__ cost less?
[left 52]
list plain
- @h0 The bank charges __@h0b 6%__
- @h1 But __@h1b=yellow 10% of the loan__ stays in the bank
- @h2 So Panda can use only __@h2b 90%__
eq @h3 6% ÷ 90% | @h4 = ((@h4b 6.67%))
[right]
columns h=380 %
- @j1 gray Factoring | 9.57%
- @j2 green Bank loan | 6.67%
```

Next, receivables. You don't have to wait for your customers. You can sell what they owe you. That's called [t1] factoring, [a1] and the buyer is [a1b] a factor. [a2] It pays you most of the money [a2b] now, [a3] and then [a3b] it collects from your customers. [a4] If you sell without recourse, and a customer never pays, [a4b] the factor loses, not you. [co] So what does that [t2] cost? [f1] The factor charges a fee on everything that it buys in the year. That's [f1b] one and a half percent of [f1c] 36.5 million dollars, or [f2] 547,500. [f3] It also charges interest on the money that it pays early. That's 10% of 4,050,000, or [f4] 405,000. But Panda saves something, too. [f5] The factor checks the customers, so Panda saves [f6] [f6b] 200,000 on its credit department. [f7] And it has no more bad debts, so that's [f8] [f8b] 365,000. [f9] The real cost is 387,500 dollars. [ra] Now make it [t3] a yearly rate. [g1] Take that cost, [g2] and divide it by the money that Panda can use, 4,050,000. [g3] That's [g3b] 9.57%. [g4] Don't forget those two savings. Without them, it looks like [g5] 23.52%. [bk] Now, would [t4] a bank loan cost less? [h0] The bank charges [h0b] 6%, [h1] but [h1b] 10% of the loan has to stay in the bank. [h2] So Panda pays for the whole loan, and it can use only [h2b] 90% of it. [h3] Divide 6% by 90%, and [h4] that's [h4b] 6.67%. [j1] So factoring costs more, [j2] and the bank loan is cheaper.

## Inventory: watch the right things (abc)

```screen
# Which one should Panda __@t1 watch more closely__?
buckets h=230
- @a1 ![tagged-tents] A tent
  - @a2 $25 × 40,000 a year
  - @a3 __@a3b* $1,000,000__
- @b1 ![kayak-worth-more] A kayak
  - @b2 $400 × 500 a year
  - @b3 __@b3b $200,000__
--- @cl
# __@t2 ABC analysis__ puts every item in a class
table Class | How many items | How much money | So
- @c1 __@c1b* A__ | @c2 A few | @c3 Most of it | @c4 __@c4b Count them often__
- @d1 __@d1b* B__ | @d2 Some | @d3 Some | @d4 In between
- @e1 __@e1b* C__ | @e2 Most, like stakes | @e3 Very little | @e4 __@e4b Keep extra, and relax__
```

And then there's inventory. Panda sells thousands of things, and nobody can watch them all. So [t1] which ones matter? [a1] A tent costs Panda 25 dollars. [b1] A kayak costs 400. You'd think that it's the kayak. But look at how many it sells. [a2] It sells 40,000 tents a year, [a3] and that's [a3b] a million dollars. [b2] It only sells 500 kayaks, [b3] and that's [b3b] 200,000. So watch the tent. [cl] This is called [t2] {ABC|A B C} analysis. You rank every item by the dollars that go through it in a year, not by its price. [c1] The [c1b] A items [c2] are only a few of the items, [c3] but they're most of the money. [c4] So you [c4b] count them often, and you don't hold too many. [d1] The [d1b] B items [d2] [d3] [d4] are in between. [e1] And the [e1b] C items [e2] are most of the items, like tent stakes, [e3] but there's very little money in them. [e4] So [e4b] keep some extra, and don't worry about them.

## Where the spare cash goes (spare)

```screen
# __@t1 First, bring it together__
buckets h=230
- @a1 ![coin-move] Money that comes in
  - @a2 Move it to one account, every day
  - @a3 __@a3b* Concentration banking__
- @b1 ![wallet] Money that goes out
  - @b2 Keep the account at $0, and fill it as needed
  - @b3 __@b3b* A zero-balance account__
--- @in
# Then put it somewhere __@t2* safe__
[left 38]
image cash-chest 1:1 w=480
[right]
list plain
- @c1 __@c1b Treasury bills__
- @c2 __@c2b Commercial paper__: short loans // to strong companies
- @c3 __@c3b Money market funds__
- @c4 Not shares: you need this money __@c4b=yellow soon__
```

If you do all of this, there's cash left over. [t1] First, bring it together. [a1] When money comes in at many banks, [a2] move it into one account every day. [a3] That's [a3b] concentration banking. [b1] When money goes out, to pay people, for example, [b2] keep that account at zero, and put in only what's needed each day. [b3] That's [b3b] a zero-balance account. [in] Then put the spare cash somewhere [t2] safe. [c1] That means [c1b] Treasury bills, [c2] [c2b] commercial paper, which is short loans to strong companies, [c3] or [c3b] money market funds. [c4] Don't buy shares with it. You'll need this money [c4b] soon, and the price could be down on that day.

## The whole thing on one screen (recap)

```screen
# __@ti1 How much__ is enough?
recap
- @r1 :shield: Conservative | @r1b __@r1c* Safe__, and it earns less
- @r2 :scale: Matching | @r2b The loan __@r2c* lasts as long as the need__
- @r3 :trending-up: Aggressive | @r3b __@r3c* Earns more__, with four risks
- @r4 :mail: Lockbox | @r4b Yearly savings __@r4c* against yearly fees__
- @r5 :banknote: Factoring | @r5b Net cost ÷ __@r5c* the money you can use__
- @r6 :package: ABC analysis | @r6b Rank by __@r6c* dollars, not by price__
```

So, [ti1] how much is enough? [r1] A conservative plan is [r1b] [r1c] safe, and it earns less. [r2] With matching, [r2b] the loan [r2c] lasts as long as the need. [r3] An aggressive plan [r3b] [r3c] earns more, but it has four risks. [r4] For a lockbox, [r4b] put the yearly savings [r4c] against the yearly fees. [r5] For factoring, [r5b] take the net cost, and divide it by [r5c] the money that you can use. [r6] And for inventory, [r6b] rank things by [r6c] dollars, not by price.

## Where to go next (outro)

[links] So there isn't one right amount. It depends on how steady your sales are, and how sure you are of your bank. [next] In the next video, a customer offers to pay less than your normal price. Do you say no? It depends on what you'd have to give up. [date] Catch your breath first.
