---
number: 11.2
title: Three hedges, // and where the gains go
subtitle: The reason decides, and it has to be in writing
bear: globe
voice: Gillian
spoken: shine
links: Derivatives and Hedge Accounting: the chapter, its practice questions, and a simulation
---

## One gain, and one missing fact (hook)

```screen
# A hedge protects you from __@h0* a price that moves__
[left 42]
image insurance 1:1 w=480
[right]
list plain
- @h1 A hedge often uses __@h1b a derivative__
- @h2 The derivative gains or loses value
- @h3 __@h3b* Hedge accounting__ decides // where that gain or loss goes
--- @doc
# A $40,000 gain, but __@d0 where does it go__?
[left 40]
image signing 1:1 w=480
[right]
doc Forward contract ;; Grizzly Inc. and its bank
- @b Signed | October 1, Year 1
- @a To sell | Euros, in Year 2
- @c Gain by December 31 | ((@c1 $40,000))
- (hl@d1) @d Reason | ?
```

Companies hedge. That means they protect themselves [h0] from a price that moves, such as an interest rate or a currency. [h1] They often do it with [h1b] a derivative. [h2] And a derivative gains or loses value every day. [h3] So the rules of [h3b] hedge accounting decide where that gain or loss goes. [doc] Here's one. [b] In October, Grizzly Inc. signed a forward contract with its bank, [a] to sell euros next year at a price that's set today. [c] Since then, the euro has fallen, so by December 31, Grizzly has a gain of [c1] $40,000. Nobody argues about the number. But [d0] the controller can't write the entry yet, because there's something that the bank's statement doesn't say. [d] [d1] Why did Grizzly sign this? [title] In this video, we'll see [default] what happens to that gain if there's no reason at all. Then we'll see what Grizzly has to do [earn late] to earn hedge accounting. After that, we'll give it three different reasons, [fair cash net] and the gain will go to a different place each time. And we'll finish with [option more] options, and a few more hedges.

## No reason (default)

```screen
# Without a reason, the gain goes __@ti1* to earnings__
journal December 31, Year 1
- @dr Dr __@dr1 Forward contract__ | 40,000
- @cr Cr __@cr1 Gain on forward contract__ | 40,000
text @cur The balance sheet has the forward __@cur1 at fair value__
--- @odd
# But Grizzly Inc. __@ti2 sells boats in France__
[left 40]
image boat 1:1 w=500
[right]
list plain
- @o1 It expects to be paid __@o1b in euros__, in Year 2
- @o2 The euro __@o2b has fallen__
- @o3 So those sales will bring in __@o3b=yellow $40,000 less__
--- @gap
# The gain comes __@ti3=yellow a year before the loss__
svg h=520
<path d="M200 262H1480" stroke="var(--text)" stroke-width="3" />
<text x="520" y="320" text-anchor="middle">Year 1</text>
<text x="1140" y="232" text-anchor="middle">Year 2</text>
<g data-at="up" data-fx="fade"><rect x="380" y="92" width="280" height="168" fill="var(--tint)" /><rect x="380" y="92" width="280" height="5" fill="var(--green)" /><text x="700" y="164" font-weight="500" hl="up1">$40,000 gain</text><text x="700" y="214" class="ax">On the forward</text></g>
<g data-at="dn" data-fx="fade"><rect x="1000" y="264" width="280" height="168" fill="var(--track)" /><rect x="1000" y="427" width="280" height="5" fill="var(--quiet)" /><text x="960" y="352" text-anchor="end" font-weight="500" hl="dn1">$40,000 less</text><text x="960" y="402" text-anchor="end" class="ax">From sales in euros</text></g>
text @fix Hedge accounting puts the two __@fix1* in the same year__
```

Let's start with the simplest answer. Nobody wrote down a reason. Then you get the default. [dr] You debit [dr1] the forward, [cur] because it goes on the balance sheet [cur1] at fair value. [cr] And you credit [cr1] a gain. It goes [ti1] to earnings, right away. [odd] But suppose there was a reason. Grizzly [ti2] sells boats, and it expects to sell some in France next year. [o1] It'll be paid [o1b] in euros. [o2] Now the euro [o2b] has fallen. [o3] So those sales will bring in [o3b] $40,000 less. [gap] Put the two side by side. [up] The gain on the forward is [up1] in Year 1. [dn] The smaller sales are [dn1] in Year 2. Grizzly did the careful thing, and now [ti3] it has one year that looks too good, and one that looks too bad. [fix] Hedge accounting [fix1] was made to fix that.

## You have to earn it (earn)

```screen
# Hedge accounting is a choice, and __@ti1 you earn it__
list numbers
- @n1 __@n1b Write it down__ on the first day ;; @n1c What, why, and how you test it
- @n2 Protect something __@n2b that qualifies__ ;; @n2c It could change your earnings
- @n3 __@n3b Use a derivative__ ;; @n3c With a few exceptions for currency
- @n4 Make sure it is __@n4b highly effective__ ;; @n4c Checked at least every three months
--- @qual
# What __@ti4 can qualify__ for a hedge?
cards h=230
- @k1 ![loan] __@k1b On the books__ ;; A note that it owes
- @k2 ![handshake] __@k2b Promised__ ;; An order that is signed
- @k3 ![canoe-shop] __@k3b Probable__ ;; Boats it expects to sell
text @k4 A sale that is __@k4b=yellow only possible__ does not qualify
--- @eff
# Highly effective means __@ti2* about 80% to 125%__
[full]
timeline 60..145 pad=60
- @eff1 span green 80..125 Highly effective
- @eff1 80 80%
- @eff2 125 125%
- (hl@our3) @ours 95 ^ Grizzly Inc.: 95%
[full]
text @our1 The sales lose __@our1b $100__, and the forward makes up __@our2 $95__
--- @swp
# Some interest rate swaps __@ti3 may skip the test__
[left 38]
image swap-partners 1:1 w=480
[right]
big @sc It is called __@sc1* the shortcut method__
list ticks
- @w1 The swap and the debt have __@w1b the same amount__
- @w2 The swap is __@w2b worth nothing__ on the first day
- @w3 They use __@w3b the same interest rate__
- @w4 The debt usually __@w4b cannot be paid early__
text @w5 It still needs __@w5b=yellow the memo__
```

Hedge accounting is a choice. Nobody makes you do it. But [ti1] you have to earn it, and there are four requirements. [n1] Grizzly has to [n1b] write it down on the first day: [n1c] what it's protecting, why, and how it'll test the hedge. [n2] The thing that it's protecting [n2b] has to qualify, [n2c] and it has to be something that could change earnings. [n3] It has to use [n3b] a derivative, [n3c] except for a few currency hedges. [n4] And the hedge has to be [n4b] highly effective. [n4c] You check that at least every three months. [qual] So [ti4] what can qualify? [k1] It can be [k1b] something on the books, such as a note. [k2] It can be [k2b] a promise, such as a signed order. [k3] Or it can be something that hasn't happened yet, as long as it's [k3b] probable. [k4] If it's [k4b] only possible, it doesn't count. [eff] What does highly effective mean? The gain on one side has to make up for the loss on the other, by [eff1] [ti2] about 80% [eff2] to 125%. [our1] Say that the sales lose [our1b] $100, and the forward makes up [our2] $95. [ours] That's [our3] 95%, so it's fine. It doesn't have to be perfect. [swp] And some interest rate swaps [ti3] may skip the test. [sc] It's called [sc1] the shortcut method, and it works when the swap matches the debt. [w1] They have [w1b] the same amount. [w2] The swap is [w2b] worth nothing on the day that the hedge starts. [w3] They use [w3b] the same interest rate. [w4] And the debt usually [w4b] can't be paid off early. [w5] You skip the testing, but you never skip [w5b] the memo.

## The memo came late (late)

```screen
# A late memo __@ti1=yellow* does not reach back__
timeline 0..3 pad=70
- @s1 span gray 0..1.5 Gains go to earnings
- @s2 span green 1.5..3 Hedge accounting
- (hl@s0) @s0 0 October 1 ;; Forward signed
- (hl@memo) @memo 1.5 November 15 ;; Memo signed
- @s2 3 December 31
--- @priv
# Who gets __@ti2 more time__ for the paperwork?
buckets h=230
- @p1 ![stock-exchange-bell] __@p1b A public company__
  - @p3 It gets __@p3b=yellow no more time__
- @p4 ![shop] __@p4b Some private companies__
  - @p5 They get time for __@p5b some of the work__
  - @p6 __@p6b Until the statements are ready__
text @chk So check __@ti3* the date of the memo__ first
```

The first one is where the exam likes to catch you. [s0] Grizzly signs the forward on October 1. [memo] But nobody writes the memo until November 15. What happens? [s2] Hedge accounting can start on November 15. [s1] For the first six weeks, the gains and losses stay in earnings, [ti1] and nobody can go back and change that. [priv] Does anybody get [ti2] more time? [p1] Not [p1b] a public company. [p3] [p3b] Its memo is due on the day that the hedge starts. [p4] But [p4b] some private companies may finish [p5] [p5b] some of the paperwork later, [p6] by [p6b] the time their financial statements are ready. [chk] So check [ti3] the date of the memo before you look at anything else. From here on, Grizzly's memo was on time.

## Reason 1: a signed order (fair)

```screen
# Reason 1: a customer __@ti1 has signed an order__
[left 40]
image handshake 1:1 w=500
[right]
list plain
- @com The price is fixed, __@com1 in euros__
- @firm Nobody can back out: // it is __@firm1* a firm commitment__
- @less The euro fell, so the order // is worth __@less1=yellow $40,000 less__
--- @fv
# In a __@ti2* fair value hedge__, both show up
[left 56]
table Net income, Year 1 | Amount
- @g Gain on the forward | ((@g1 $40,000))
- @l Loss on the signed order | ((@l1=black (40,000)))
- (total) @z Effect | ((@z1 $0))
[right]
text @same In __@same1 the same year__, // and on __@same2 the same line__
--- @adj
# The thing you protect __@ti3* gets adjusted__
journal December 31, Year 1
- @j1 Dr __@j1b Loss on firm commitment__ | 40,000
- @j2 Cr __@j2b Firm commitment__ | 40,000
text @nor Without the hedge, // a signed order is __@nor1=yellow not on the books at all__
```

So what does the memo say? [ti1] Say that Grizzly already has a signed order from a customer in France. [com] The price is fixed, [com1] in euros. [firm] Nobody can back out of it, so the rules call it [firm1] a firm commitment. [less] The euro fell, so in dollars, that order is now worth [less1] $40,000 less. Grizzly is protecting the value of something that it already has, and that's [fv] [ti2] a fair value hedge. [g] The gain on the forward goes to earnings, [g1] the same as before. [l] But now the loss on the order [l1] goes there with it, [same] in [same1] the same year, and on [same2] the same line. [z] And [z1] they cancel. [adj] Notice what else changed. [j1] You debit [j1b] a loss, [j2] and you credit [j2b] the firm commitment, which is a liability now. [nor] Normally, a signed order [nor1] isn't on the books at all. But in a fair value hedge, the thing that you're protecting [ti3] gets adjusted, and that's how you spot one.

## Reason 2: sales it expects (cash)

```screen
# Reason 2: there is __@ti1 no order yet__
[left 40]
image canoe-shop 1:1 w=500
[right]
list plain
- @ex Grizzly Inc. __@ex1 expects__ the sales
- @pr They are __@pr1 probable__
- @no So nothing on the books // __@no1=yellow can be adjusted__
- @cf It protects the cash that will come in: // __@cf1* a cash flow hedge__
--- @wait
# The gain __@ti2* waits for the sale__
svg h=440
<trail y="180" stops="s1 230, s2 840, s3 1450" />
<g data-at="s1"><icon name="calendar-days" x="230" y="74" size="64" /><text x="230" y="250" text-anchor="middle" font-weight="500">December 31, Year 1</text><text x="230" y="302" text-anchor="middle" class="ax" hl="s1b">Gain goes to OCI</text></g>
<g data-at="s2"><icon name="sailboat" x="840" y="74" size="64" /><text x="840" y="250" text-anchor="middle" font-weight="500">Year 2</text><text x="840" y="302" text-anchor="middle" class="ax" hl="s2b">Boats are sold</text></g>
<g data-at="s3"><icon name="receipt-euro" x="1450" y="74" size="64" /><text x="1450" y="250" text-anchor="middle" font-weight="500">The same day</text><text x="1450" y="302" text-anchor="middle" class="ax" hl="s3b">Gain joins sales</text></g>
text @oci OCI is __@oci1 other comprehensive income__
--- @y2
# In Year 2, __@ti3 the two meet__
table Income statement, Year 2 | Amount
- @t1 Sales in euros, in dollars | $960,000
- @t2 Gain, moved from OCI | ((@t2b 40,000))
- (total) @t3 Sales | ((@t3b $1,000,000))
text @t4 That is __@t4b the amount it planned for__
```

What if there isn't an order yet? [ex] Grizzly [ex1] just expects those sales, [pr] and [pr1] they're probable. [ti1] [no] Then there's nothing on the books [no1] to adjust. [cf] What it's protecting is the cash that'll come in, so it's [cf1] a cash flow hedge. [wait] Here, [ti2] the gain has to wait. [s1] On December 31, it skips net income, and it goes to [s1b] other comprehensive income. [oci] We call that [oci1] OCI. It's part of equity. [s2] Next year, [s2b] the boats are sold. [s3] And that's when the gain moves to earnings, [s3b] on the same line as the sales. [y2] So look at Year 2. [t1] Grizzly planned for $1,000,000 of sales, and the euro brought in only $960,000. [t2] Now [t2b] the $40,000 comes out of OCI. [t3] So it reports [t3b] $1,000,000, [t4] which is [t4b] what it planned for. [ti3] The gain and the smaller sales are finally in the same year.

## Reason 3: a company in France (net)

```screen
# Reason 3: it __@ti1 owns a company__ in France
[left 40]
image branch-abroad 1:1 w=480
[right]
list plain
- @e1 The euro falls
- @e2 So the French company is // worth __@e2b=yellow less in dollars__
- @e3 Grizzly Inc. protects what it owns: // __@e3b* a net investment hedge__
--- @cta
# The gain __@ti2 joins the translation__
[left 64]
tacct Cumulative translation adjustment
- @tl left What it owns in France | ((@tl1=black 40,000))
- @tg right Gain on the forward | ((@tg1 40,000))
[right]
text @cta1 This is __@cta2 part of OCI__, too
text @until Both wait until Grizzly Inc. // __@until1* sells the French company__
```

There's one more reason to sell euros. [ti1] Say that Grizzly owns a whole company in France. [e1] When the euro falls, [e2] that company is worth [e2b] less in dollars. [e3] If the forward is there to protect what Grizzly owns, it's [e3b] a net investment hedge. [cta] Now, [tl] the loss on a foreign company [tl1] already has a place in equity. It's called the cumulative translation adjustment. [tg] So [ti2] the gain [tg1] goes to the same place. [cta1] It's still [cta2] in OCI, but it sits with the translation. [until] And both of them stay there until Grizzly [until1] sells that company, or shuts it down.

## One part of an option (option)

```screen
# An option is __@ti1 a right to buy__, for a price
[left 38]
image option-shares 1:1 w=480
[right]
list plain
- @o1 Grizzly Inc. __@o1b may buy__ engines at a set price
- @o2 It __@o2b does not have to__
- @o3 The option is worth __@o3b* $14,000__ today
--- @two
# That price __@ti2 has two parts__
stack max=14000 The option, worth $14,000
- @iv gray 10000 __@iv1 $10,000__ ;; @iv2 What it saves by using it today // __@iv3* Changes go to OCI__
- @tv green 4000 __@tv1 $4,000__ ;; @tv2 Time value // __@tv3* To earnings__
--- @tim
# Time value __@ti3 runs out__
[left 38]
image hourglass 1:1 w=420
[right]
list plain
- @v1 You pay for __@v1b a chance__ // that it is worth more later
- @v2 Each month, there is __@v2b less of that chance__
- @v3 What you protect __@v3b=yellow does not do that__
- @v4 So it is often __@v4b left out of the test__
- @v5 And it goes to earnings __@v5b* a little at a time__
```

Those are the three. But there's a detail if the derivative is an option. [ti1] An option is a right. [o1] Say that Grizzly [o1b] may buy next year's engines at a set price, [o2] but it [o2b] doesn't have to. [o3] Today, that option is worth [o3b] $14,000. [two] That price [ti2] has two parts. [iv] [iv1] $10,000 is [iv2] what Grizzly would save by using the option today. That part does the hedging, so in a cash flow hedge, [iv3] its changes go to OCI. [tv] The other [tv1] $4,000 is [tv2] time value, and it usually goes [tv3] to earnings. [tim] Why? [v1] Time value is what you pay for [v1b] a chance that the option might be worth more later. [v2] Each month, there's [v2b] less of that chance left, so the value [ti3] runs out. [v3] The engines that you're protecting [v3b] don't do that. [v4] So companies often [v4b] leave time value out of the test. [v5] Then it goes to earnings, usually [v5b] a little at a time.

## Three more hedges (more)

```screen
# Ask __@ti0 two questions__ about any hedge
[left 38]
image magnifier 1:1 w=440
[right]
list numbers
- @q1 __@q1b What is protected__?
- @q2 __@q2b Is there a memo__?
--- @one
# Hedge 1 protects __@ti1 a fixed-rate note__
[left 38]
image loan 1:1 w=480
[right]
list plain
- @a1 The company __@a1b already owes it__
- @a2 And it is __@a2b the value__ that moves
- @a3 With a memo: __@a3b* a fair value hedge__
- @a4 The gain goes __@a4b* to earnings__
--- @two
# Hedge 2 protects __@ti2 the price of fuel__
[left 38]
image fuel-tax-for-roads 1:1 w=480
[right]
list plain
- @b1 The company will buy it __@b1b next year__
- @b2 It is the cost, in cash, that moves
- @b3 With a memo: __@b3b* a cash flow hedge__
- @b4 The gain goes __@b4b* to OCI first__
--- @three
# Hedge 3 protects __@ti3 rent in euros__
[left 38]
image apartments 1:1 w=480
[right]
list plain
- @c1 The company __@c1b expects__ to collect it
- @c2 But there is __@c2b=yellow no memo__
- @c3 For the books, it is __@c3b=yellow* not a hedge__
- @c4 The gain goes __@c4b* to earnings__
```

Let's use this on three derivatives of other companies. Ask [ti0] two questions each time. [q1] What's [q1b] protected, and [q2] is there [q2b] a memo? [one] The first one protects [ti1] a note that pays a fixed rate. [a1] The company [a1b] already owes it, [a2] and it's the note's [a2b] value that moves. [a3] So with a memo, that's [a3b] a fair value hedge, [a4] and the gain goes [a4b] to earnings, with the change in the note beside it. [two] The second one protects [ti2] the price of fuel. [b1] The company will buy it [b1b] next year, [b2] so it's the cash it'll pay that moves. [b3] With a memo, that's [b3b] a cash flow hedge, [b4] and the gain goes [b4b] to OCI first. [three] The third one is for [ti3] rent in euros. [c1] The company [c1b] expects to collect it, and that's probable. [c2] But there's [c2b] no memo. [c3] Then for the books, [c3b] it isn't a hedge at all. [c4] And the whole gain goes [c4b] to earnings.

## The whole grid (recap)

```screen
# One $40,000 gain, and __@ti1* four places for it__
svg h=500 w=1680
<text x="560" y="34" font-weight="500">Net income</text><text x="1060" y="34" font-weight="500">OCI</text>
<path d="M0 66H1600" stroke="var(--text)" stroke-width="3" />
<text data-at="r1" x="0" y="132">No hedge</text>
<bar x="560" y="92" width="190" height="52" class="green" data-at="r1+0.6" />
<path class="gr" d="M0 170H1600" />
<text data-at="r2" x="0" y="236">Fair value</text>
<bar x="560" y="196" width="190" height="52" class="green" data-at="r2+0.6" /><bar x="770" y="196" width="160" height="52" class="gray" data-at="r2b" /><text data-at="r2b" x="944" y="236" class="ax">The loss</text>
<path class="gr" d="M0 274H1600" />
<text data-at="r3" x="0" y="340">Cash flow</text>
<bar x="1060" y="300" width="190" height="52" class="green" data-at="r3+0.6" /><text data-at="r3+0.6" x="1270" y="340" class="ax">First</text><bar x="560" y="300" width="190" height="52" class="hatch" data-at="r3b" /><text data-at="r3b" x="774" y="340" class="ax">Later</text>
<path class="gr" d="M0 378H1600" />
<text data-at="r4" x="0" y="444">Net investment</text>
<bar x="1060" y="404" width="190" height="52" class="green" data-at="r4+0.6" /><text data-at="r4b" x="1270" y="444" class="ax">With the translation</text>
```

So here's Grizzly's $40,000, in [ti1] all four places. [r1] With no hedge, it's in net income. [r2] In a fair value hedge, it's in net income, too, [r2b] but the loss on the thing you're protecting is right beside it. [r3] In a cash flow hedge, it goes to OCI, [r3b] and it moves to net income later, when the thing that you're protecting gets there. [r4] And in a net investment hedge, it goes to OCI, [r4b] with the translation, until the company is sold.

## Where to go next (outro)

[links] So when you see a gain on a derivative, don't start with the entry. Start with the memo. [next] In the next video, we'll follow a fair value hedge through its entries, and you'll see a company's debt go down before it pays back a dollar.
