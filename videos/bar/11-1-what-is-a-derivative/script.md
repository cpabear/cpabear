---
number: 11.1
title: Is it a derivative?
subtitle: Four contracts, three tests, and one that hides
bear: camera
voice: Brendon
spoken: shine
links: Derivatives and Hedge Accounting: the chapter, its practice questions, and a simulation
---

## Four contracts in a drawer (hook)

```screen
# A derivative's value comes from __@a0* something else__
cards h=230
- @a1 ![price-tag] A price ;; Such as copper's
- @a2 ![floating-rate-buoy] An interest rate ;; It goes up and down
- @a3 ![share-price] A share ;; On a stock exchange
text @a4 On the balance sheet, a derivative is __@a5* at fair value__
--- @dr
# Which of these four __@e1 is a derivative__?
[left 36]
image filing-cabinet 1:1 w=430
[right]
table Kodiak Corp.'s contracts | Paid so far
- @a __@ab Copper forward__, with a bank | $0
- @b __@bb 1,000 shares__ of Grizzly Inc. | $40,000
- @c __@cb A custom press__, not built yet | $0
- @d __@db Copper__ for the factory | $0
[full]
text @all Any of them can __@all2 turn out well or badly__
```

A derivative is a contract whose value comes from [a0] something else. [a1] That can be a price, [a2] an interest rate, [a3] or a share. Companies use derivatives to manage risk. [a4] And every one of them goes on the balance sheet [a5] at fair value, so you have to know one when you see it. [dr] Here's what's in the contracts drawer at Kodiak Corp. [a] There's [ab] a forward with its bank, to buy copper in March. [b] There are [bb] 1,000 shares of Grizzly. [c] There's an order for [cb] a press that somebody is building just for Kodiak. [d] And there's an order for [db] the copper that its factory will use next spring. [all] All four have a price in them, and any of them could [all2] turn out well or badly. But Kodiak accounts for only one of them [e1] as a derivative. [title] In this video, we'll see [value] where the value of a derivative comes from, and hold all four contracts up to [tests] the same three tests. We'll look at [normal] the one that passes, and still doesn't count. Then we'll meet [kinds] the four kinds on the exam, and we'll go looking for [hidden split] a derivative that's hiding inside a loan.

## Where the value comes from (value)

```screen
# A forward: __@ti1* agree on a price now__, buy later
[left 40]
image handshake 1:1 w=500
[right]
big @o1 For March: __@o1b 100,000 pounds of copper__
list plain
- @o2 The price: __@o2b $4.00 a pound__
- @o3 Agreed on __@o3b October 1__
- @o4 Paid that day: __@o4b nothing__
--- @de
# By December 31, copper costs __@ti2 $4.30 a pound__
table The forward, on December 31 | Amount
- @m1 Anybody else pays, for March | $4.30
- @m2 Kodiak Corp. pays | 4.00
- @m3 (total) It saves, on each pound | __@m3b+0.3 $0.30__
- @m4 Times 100,000 pounds | ((@m4b $30,000))
--- @ch
# The forward's value __@ti3 follows the price of copper__
chart h=560 x=3.7..4.3 y=-30000..30000:15000 $ xt="3.7 $3.70, 4 $4.00, 4.3 $4.30 a pound" right=330
- @line line green 3.7,-30000 4.3,30000
- @zero (hl@zero+0.3) dot dark 4,0 at=4.02,-9000 ;; October 1: $0
- @now (hl@now+0.3) dot dark 4.3,30000 at=4.332,30400 ;; December 31
- @low (hl@low2) dot dark 3.7,-30000 at=3.85,-25500 ;; If copper fell to $3.70
--- @nam
# Two names __@ti4 for two parts__
buckets h=210
- @under ![price-tag] __@under2* The underlying__
  - @under3 What the value follows: // __@under4 the price of copper__
- @not ![scale] __@not2* The notional amount__
  - @not3 What you multiply by: // __@not4 100,000 pounds__
```

Start with the forward. You [ti1] agree on a price now, and you buy later. [o1] Kodiak and its bank agree on [o1b] 100,000 pounds of copper, for March. [o2] The price is [o2b] $4.00 a pound. [o3] They sign on [o3b] October 1, [o4] and nobody pays [o4b] anything. So what's that contract worth? [de] Look at it again on December 31, when [ti2] copper for March costs $4.30. [m1] That's what anybody else would pay. [m2] Kodiak pays $4.00. [m3] So it saves [m3b] 30 cents on each pound, [m4] and it has 100,000 pounds. Now the contract is worth [m4b] about $30,000. [ch] Here's the same thing as a line. [line] The value [ti3] follows the price of copper. [zero] On the first day, it's zero, because $4.00 is what anybody would have agreed to. [now] By December 31, it's $30,000. [low] And if copper had dropped to $3.70, it would be the other way around. [low2] Kodiak would owe about $30,000. [nam] The exam has [ti4] a name for each part of that. [under] The thing that the value follows is called [under2] the underlying. [under3] Here, it's [under4] the price of copper. [not] The quantity is called [not2] the notional amount. [not3] [not4] That's the 100,000 pounds.

## Three tests, and all must be met (tests)

```screen
# A derivative passes __@ti1* all three tests__
list numbers
- @r1 __@r1b Underlying and notional amount__ ;; @r1c Such as a price, times a quantity
- @r2 __@r2b Little or nothing paid at the start__ ;; @r2c Much less than the thing itself costs
- @r3 __@r3b Net settlement__ ;; @r3c Only the difference is paid
--- @net
# There are __@ti2 three ways to settle net__
cards h=220
- @n1 ![money-back] In cash ;; The loser pays $30,000
- @n2 ![stock-exchange-bell] In a market ;; You can sell the contract
- @n3 ![grain-co-op] With goods ;; If they are easy // to sell
--- @she
# The shares were __@ti3=yellow paid for in full__
[left 38]
image shares 1:1 w=480
[right]
big @s1 1,000 shares of Grizzly Inc.
list plain
- @s2 Their value __@s2b moves every day__
- @s3 What they cost: $40,000
- @s4 What Kodiak Corp. paid: __@s4b=yellow* $40,000__
--- @pre
# The press __@ti4=yellow cannot settle net__
[left 38]
image machine-setup 1:1 w=480
[right]
big @p1 A press that is made for one factory
list plain
- @p2 Nothing is paid __@p2b until June__
- @p3 But the deal is for __@p3b the machine itself__
- @p4 And there is __@p4b=yellow* no market for it__
--- @tab
# Two of the contracts __@ti5 pass all three__
table tight | Forward | Shares | Press | Factory copper
- @t1 Underlying and notional | @fw Yes | @sh Yes | @pr Yes | @cu Yes
- @t2 Little or nothing paid | @fw Yes | @sh __@sh2=yellow No__ | @pr Yes | @cu Yes
- @t3 Net settlement | @fw Yes | @sh | @pr __@pr2=yellow No__ | @cu Yes
- (total) @fwy A derivative? | @fwy __@fwy2* Yes__ | @sh2 No | @pr2 No | @cu2 ?
```

So here are the tests, and a derivative has to pass [ti1] all three. [r1] One: it has [r1b] an underlying and a notional amount, [r1c] such as a price, times a quantity. [r2] Two: you pay [r2b] little or nothing at the start. [r2c] It's nothing, or much less than the thing itself would cost. [r3] And three is [r3b] net settlement. [r3c] You don't have to trade the whole thing. Only the difference gets paid. [net] You can do that in [ti2] three ways. [n1] In cash: whoever lost pays the $30,000. [n2] In a market, where you can sell the contract to somebody else. [n3] Or with goods that are easy to turn into cash, such as wheat or copper. [she] Now try the shares. [s1] [s2] Their value [s2b] moves every day. [s3] But they cost $40,000, [s4] and that's [s4b] what Kodiak paid. They were [ti3] paid for in full, so they fail the second test. Shares have rules of their own. [pre] What about the press? [p1] [p2] Nothing is paid [p2b] until June. [p3] But this deal is for [p3b] the machine itself, [p4] and there's [p4b] no market where you could sell it. So it [ti4] can't settle net. [tab] Put them side by side. [t1] [t2] [t3] [fw] The forward passes all three. [fwy] So it's [fwy2] a derivative. [sh] The shares [sh2] fail the second test, [pr] and the press [pr2] fails the third. [cu] That leaves the copper for the factory. It passes everything, too. So [ti5] two of them pass all three. [cu2] And yet, only the forward is accounted for as a derivative.

## The same copper, for the factory (normal)

```screen
# Two copper contracts, __@ti1 with the same terms__
table | Bank forward | Factory order
- @p Price in March | <$4.00 | <$4.00
- @q Pounds | <100,000 | <100,000
- @w How it ends | @w1 __@w1b Cash changes hands__ | @w2 __@w2b* The factory uses it__
--- @nor
# The factory's copper is __@ti2* a normal purchase__
[left 40]
image delivery-truck 1:1 w=480
[right]
big @x1 Normal purchases and normal sales
list plain
- @x2 The goods are __@x2b really delivered__
- @x3 In the company's __@x3b ordinary business__
- @x4 And the company __@x4b writes down why__
--- @bks
# So the books __@ti3 treat them differently__
buckets h=190
- @y1 ![swap-partners] The bank forward
  - @y2 December 31: __@y2b $30,000 asset__
  - @y3 The gain goes to earnings
- @z1 ![factory] The factory order
  - @z2 December 31: __@z2b=yellow nothing__
  - @z3 March: __@z3b $400,000 of copper__
--- @clu
# On the exam, look for __@ti4 these clues__
[left 38]
image worker-and-machine 1:1 w=470
[right]
list ticks
- @v1 __@v1b A manufacturer__
- @v2 __@v2b A material__ that it uses
- @v3 __@v3b A fixed price__, and a delivery
text @v4 Then it is __@v4b=yellow* not accounted for // as a derivative__
```

Why not? Put the two copper contracts side by side. [p] The price [ti1] is the same, [q] and so are the pounds. [w] But ask how each one ends. [w1] The bank and Kodiak will settle up [w1b] in cash. [w2] The supplier will send a truck, and [w2b] the factory will use what's on it. [nor] So this is [ti2] a normal purchase. [x1] The rule is called the normal purchases and normal sales exclusion. [x2] The goods have to be [x2b] really delivered, [x3] in the company's [x3b] ordinary business. [x4] And the company [x4b] writes down why it expects that. Then the contract is left out of the derivative rules. [bks] See what that does to [ti3] the books. [y1] On December 31, the bank forward is [y2] [y2b] an asset of $30,000, [y3] and the gain goes to earnings. [z1] For the factory's order, [z2] there's [z2b] nothing to record yet. [z3] In March, the copper arrives, and it goes into inventory at [z3b] $400,000, which is what Kodiak pays. [clu] So on the exam, look for [ti4] three clues. [v1] There's [v1b] a manufacturer. [v2] There's [v2b] a material that it uses. [v3] And there's [v3b] a fixed price, with a delivery. [v4] Then it's [v4b] not accounted for as a derivative.

## The four kinds on the exam (kinds)

```screen
# Two kinds lock in a price: __@ti1 forwards and futures__
buckets h=210
- @fo ![handshake] __@fo1* Forward__
  - @fo2 __@fo2b Private__, between two parties
  - @fo3 Settled __@fo3b at the end__
- @fu ![stock-exchange-bell] __@fu1* Futures__
  - @fu2 Standard, and __@fu2b on an exchange__
  - @fu3 Settled __@fu3b every day__
--- @opt
# An option is __@ti2* a right, not a promise__
[left 38]
image option-shares 1:1 w=480
[right]
list plain
- @op1 A __@op1b call__: you may buy at the set price
- @op2 A __@op2b put__: you may sell at the set price
- @op3 You pay for it at the start: __@op3b the premium__
- @op4 The price goes the wrong way? // __@op4b Let the option go__
--- @swa
# A swap trades __@ti3* one kind of interest for another__
[left 38]
image swap-partners 1:1 w=500
[right]
list plain
- @sw1 One side pays __@sw1b a fixed rate__
- @sw2 The other pays __@sw2b a rate that moves__
- @sw3 Both are on the same notional amount
- @sw4 And that amount __@sw4b=yellow never changes hands__
```

You'll see four kinds of derivatives on the exam. [fo] You know [fo1] the forward. [ti1] It locks in a price. [fo2] It's [fo2b] private, between two parties, [fo3] and it's settled [fo3b] at the end. [fu] [fu1] Futures do the same job. [fu2] But their terms are standard, they trade [fu2b] on an exchange, [fu3] and they're settled [fu3b] every day. [opt] An option is [ti2] a right, and not a promise. [op1] With [op1b] a call, you may buy at the set price. [op2] With [op2b] a put, you may sell at the set price. [op3] You pay for that right at the start, and the payment is called [op3b] the premium. [op4] Then, if the price goes the wrong way, you just [op4b] let the option go. All you lose is the premium. [swa] And an interest rate swap [ti3] trades one kind of interest for another. [sw1] One side pays [sw1b] a fixed rate, [sw2] and the other pays [sw2b] a rate that moves with the market. [sw3] They both use the same notional amount, [sw4] and that amount [sw4b] never changes hands. You only multiply by it.

## A loan with something inside (hidden)

```screen
# This loan has __@ti1 gold__ in it
[left 56]
doc Note payable ;; Kodiak Corp., January 1, Year 1
- @n1 Borrowed | $1,000,000
- @n2 Interest | 4% a year
- (hl@n3b) @n3 At maturity | More, if gold goes up
[right]
image hidden-in-the-host 1:1 w=420
text @host The cake: __@host2* the host contract__
text @emb The part inside: // __@emb2* an embedded derivative__
--- @ask
# Three questions: __@ti2 does it come out__?
fork
- @q1 Is __@q1c gold__ __@q1b closely related__ to a loan? | @q1 Yes > It stays in
- (no) @q2 Is the whole note __@q2b at fair value__? | @q2 Yes > It stays in
- (no) @q3 Would it be __@q3b a derivative on its own__? | @q3 No > It stays in
- @sep (end) __@sep2* Bifurcate__: take it out
--- @why
# Why does __@ti3 the second question__ matter?
[left 38]
image hidden-in-the-host 1:1 w=450
[right]
big @w5 A note can be carried at fair value, // with its changes __@w5b in earnings__
list plain
- @w6 Then gold's changes __@w6b are already in there__
- @w7 So there is __@w7b=yellow* nothing to separate__
- @w8 A company __@w8b can choose this__ on purpose
```

Now for the one that hides. At the back of the drawer, there's a loan. [n1] Kodiak borrowed $1,000,000 on January 1, [n2] at a fixed 4%. It looks ordinary. [n3] But when the loan comes due, [n3b] the lenders get something extra if the price of [ti1] gold has gone up. That isn't interest. It's a bet on gold. [host] The loan around it is called [host2] the host contract, [emb] and the gold part is [emb2] an embedded derivative. [ask] Do you have to [ti2] take it out? There are three questions. [q1] Is it [q1b] closely related to the loan? A feature that follows interest rates usually is. [q1c] Gold has nothing to do with lending, so go on. [q2] Is the whole note already [q2b] at fair value? This one isn't, so go on. [q3] Would the gold part be [q3b] a derivative on its own? Yes, it would. [sep] So it has to come out, and the word for that is [sep2] bifurcate. [why] Why does [ti3] the second question matter? [w5] Some notes are carried at fair value, and every change goes [w5b] to earnings. [w6] Then the changes in gold [w6b] are already in there, [w7] and there's [w7b] nothing to separate. [w8] And a company [w8b] can choose that for a note like this one, so that it doesn't have to split it.

## Take the gold out of the loan (split)

```screen
# Measure __@ti1* the derivative first__
stack max=1000000 Cash from the lenders: $1,000,000
- @host3 gray 960000 __@host4 $960,000__ ;; The loan: __@host5 what is left__
- @gold green 40000 __@gold2 $40,000__ ;; The gold part
--- @ent
# The cash becomes __@ti2 two liabilities__
journal January 1, Year 1
- @e1x Dr __@e1y Cash__ | 1,000,000
- @e2x Cr __@e2y Note payable__ | 960,000
- @e3x Cr __@e3y Embedded derivative__ | 40,000
text @e4x The __@e4y $40,000 discount__ becomes __@e4z interest expense__ // over the life of the note
--- @up
# Gold goes up, so Kodiak Corp. __@ti3=yellow has a loss__
[left 36]
columns h=330 $
- @u1 gray January 1 | ((@u1b=black 40000))
- @u2 green December 31 | ((@u2b 65000))
[right]
journal December 31, Year 1
- @dr1 Dr __@dr1b Loss on derivative__ | 25,000
- @cr1 Cr __@cr1b Embedded derivative__ | 25,000
text @earn The whole loss goes __@earn2* to earnings__
--- @chg
# What if the extra payment __@ti4 follows something else__?
table It follows | Take it out? | Why?
- @c1 The price of gold | @c1n __@c1b Yes__ | Nothing to do with a loan
- @c2 Market interest rates | @c2n __@c2b=yellow No__ | @c2w Usually closely related
- @c3 Kodiak Corp.'s own sales | @c3n __@c3b=yellow No__ | @c3w Left out of the rules
- @c4 Kodiak Corp.'s net income | @c4n __@c4b=yellow No__ | @c4w Left out, new for 2027
--- @nw
# New in 2027: __@ti5* a company's own results__ are left out
[left 38]
image approval-seal 1:1 w=430
[right]
list plain
- @nw1 Its __@nw1b profit__
- @nw2 Or an event, such as __@nw2b a regulator's approval__
- @nw3 The contract __@nw3b is not traded on an exchange__
- @nw4 A market price, such as gold's, __@nw4b=yellow never qualifies__
```

So take it out. Always measure [ti1] the derivative first. [gold] On January 1, the gold part is worth [gold2] $40,000 to the lenders, so to Kodiak, it's a liability. [host3] The loan gets [host5] what's left, and that's [host4] $960,000. [ent] So here's the entry, with [ti2] two liabilities. [e1x] Debit [e1y] cash for the $1,000,000. [e2x] Credit [e2y] the note for $960,000, [e3x] and credit [e3y] the embedded derivative for $40,000. [e4x] Kodiak still owes the full $1,000,000 at the end. So that [e4y] $40,000 is a discount on the note, and it becomes [e4z] interest expense over the years. [up] Now the gold. [u1] It started at [u1b] $40,000, [u2] and by December 31, it's [u2b] $65,000. Kodiak owes more, so it [ti3] has a loss. [dr1] Debit [dr1b] the loss for $25,000, [cr1] and credit [cr1b] the liability. [earn] All of it goes [earn2] to earnings. [chg] Now change one line of that loan. [ti4] What if the extra payment follows something else? [c1] With gold, [c1n] [c1b] it comes out. [c2] With market interest rates, [c2n] [c2b] it usually stays in, [c2w] because that's closely related to a loan. [c3] What if it follows Kodiak's own sales? [c3n] [c3b] It stays in, [c3w] because a contract on one party's own sales is left out of the derivative rules. [c4] And its net income? [c4n] [c4b] That stays in, too, [c4w] and it's new on the 2027 exam. [nw] The new rule is about [ti5] a company's own results. [nw1] That can be its [nw1b] profit, [nw2] or an event, such as [nw2b] a regulator's approval. [nw3] The contract can't be one that's [nw3b] traded on an exchange. [nw4] And a market price, like gold's, [nw4b] never qualifies.

## How to check any contract (recap)

```screen
# Ask __@ti1 five questions__ about any contract
recap
- @k1 :calculator: A price times a quantity? | @k1b __@k1c* Underlying__, and notional amount
- @k2 :coins: Paid for in full? | @k2b Then it is __@k2c=yellow* not a derivative__
- @k3 :arrow-left-right: Can it settle net? | @k3b In cash, or __@k3c* something like it__
- @k4 :factory: Will it use the goods? | @k4b __@k4c=yellow* Normal purchases__ are left out
- @k5 :search: Is there something inside? | @k5b Three questions, then __@k5c* bifurcate__
```

So here are [ti1] five questions for any contract. [k1] Is there a price times a quantity? [k1b] That's [k1c] the underlying and the notional amount. [k2] Did somebody pay for it in full on the first day? [k2b] Then it's [k2c] not a derivative, however much its value moves. [k3] Can it settle net, [k3b] in cash, or [k3c] in something that's easy to turn into cash? [k4] Will the company use the goods in its own business? [k4b] Then it's [k4c] a normal purchase, and it's left out. [k5] And is there something inside it? [k5b] Ask the three questions, and then [k5c] bifurcate, if you have to.

## Where to go next (outro)

[links] So the next time you see a contract, don't ask if its value moves. Everything's value moves. Ask what was paid, and how it ends. [next] In the next video, we'll take one derivative and one gain, and you'll see that it can end up in four different places.
