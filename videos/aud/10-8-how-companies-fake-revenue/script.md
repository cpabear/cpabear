---
number: 10.8
title: How companies // fake revenue
subtitle: Channel stuffing, side agreements, and the numbers that give them away
bear: questions
voice: Boyd
spoken: shine
links: Fraud Risk: the chapter, practice questions, and a simulation
---

## A very good December (hook)

```screen
# Why do companies __@fk fake revenue__?
[left 38]
image commission-win 1:1 w=490
[right]
list plain
- @fk1 It is often __@fk1b the biggest number__
- @fk2 Everybody __@fk2b watches it__
- @fk3 Bonuses may __@fk3b* depend on it__
--- @pol
# Polar Manufacturing Inc. __@pol1 makes valves__
[left 38]
image factory 1:1 w=490
[right]
table Its revenue |
- @rv1 Last year | __@rv1b $40,000,000__
- @rv2 This year, in the books | __@rv2b $42,000,000__
text @bon The managers get a bonus // at __@bonb=yellow $42,000,000__
text @rea What did it __@reab* really sell__?
```

Some companies [fk] fake their revenue. Why revenue? [fk1] It's often [fk1b] the biggest number on the income statement. [fk2] Everybody [fk2b] watches it, [fk3] and the managers' bonuses may [fk3b] depend on it. [pol] Here's a company to look at. Polar Manufacturing [pol1] makes valves, which open and close a pipe. [rv1] Last year, it sold [rv1b] $40,000,000 of them. [rv2] This year, its books say [rv2b] $42,000,000. [bon] And its managers get a bonus if revenue reaches [bonb] $42,000,000. So they just made it. [rea] But what did Polar [reab] really sell? [title] In this video, we'll go through [ways] three kinds of fake sales, and then we'll play detective. We'll look at [months] Polar's sales month by month, [stuff] a customer that bought too much, [side] and an email that the accountants never saw. We'll check [dso] what customers owe, [capacity] and what the factory can make. [respond] And then we'll see what an auditor has to do.

## Three kinds of fake sales (ways)

```screen
# What can be __@wy=yellow wrong with a sale__?
table The sale | What is wrong | Assertion
- @w1 It never happened ;; A fictitious sale | @w1a There is no order, __@w1b or no goods__ | @w1c __@w1c+0.3* Occurrence__
- @w2 It is too early ;; Premature recognition | @w2a January's sale is __@w2b in December__ | @w2c __@w2c+0.3* Cutoff__
- @w3 It isn't final ;; A side agreement | @w3a The customer __@w3b can send it back__ | @w3c __@w3c+0.3* Occurrence__
--- @pre
# So we __@pre1 presume the risk__
[left 38]
image audit-team-brainstorm 1:1 w=490
[right]
list plain
- @pre2 Every audit starts with // __@pre2b* a fraud risk in revenue__
- @pre3 You may rebut it if it __@pre3b doesn't fit__
- @pre4 Then you __@pre4b* write down why__
```

So what can be [wy] wrong with a sale? [w1] First, it never happened. [w1a] Nobody ordered anything, [w1b] or no goods ever left. That's a fictitious sale, [w1c] and the assertion is occurrence. [w2] Second, it's too early. [w2a] The sale is real, but it's January's, [w2b] and it's in December's books. [w2c] That's cutoff. [w3] And third, it isn't final. [w3a] It looks like a sale, but somebody promised the customer that [w3b] it can send the goods back. [w3c] That's occurrence again, because it isn't really a sale yet. [pre] Fake revenue is so common in fraud cases that we [pre1] presume the risk. [pre2] Every audit starts with [pre2b] a fraud risk in revenue, before you've seen one number. [pre3] You may rebut it if it [pre3b] doesn't fit, such as for a company with one building and one fixed rent. [pre4] Then you [pre4b] write down why.

## Look at it month by month (months)

```screen
# December is __@mo=yellow not like the others__
text Polar Manufacturing Inc.'s revenue, by month
columns h=420 $ max=6200000
- @m1 gray September | 3300000
- @m2 gray October | 3300000
- @m3 gray November | 3300000
- @m4 green December | 5700000
text @m5 That is __@m5b=yellow* $2,400,000 more__ than a normal month
--- @who
# Would customers __@who1 need more in December__?
[left 38]
image magnifier 1:1 w=460
[right]
table What you sell | Busy in December?
- @who2 Toys | __@who2b Yes__
- @who3 Valves | __@who3b=yellow* No, the same all year__
text @who4 So __@who4b who bought them__?
```

Now let's play detective. Start with Polar's revenue, month by month. [m1] In September, it was $3,300,000. [m2] October was the same, [m3] and so was November. It had been like that since January. [m4] Then came December, with $5,700,000. So December is [mo] not like the others. [m5] It has [m5b] $2,400,000 more than a normal month. [who] Is that bad? It depends on what you sell. [who1] Would your customers need more in December? [who2] If you sell toys, [who2b] they would. [who3] But valves go into buildings and factories, and people need them [who3b] all year. [who4] So [who4b] who bought all of those extra valves?

## A customer that bought too much (stuff)

```screen
# Ridge Supply Co. took __@st1=yellow a lot of valves__
text Valves that Ridge Supply Co. bought
columns h=400 max=13500
- @s1 gray October | 2,000
- @s2 gray November | 2,000
- @s3 green December | 12,000
text @s4 That is 10,000 more, at $100 each: __@s4b* $1,000,000__
--- @chan
# This is called __@ch=yellow* channel stuffing__
cards h=240 
- @ch1 ![factory] Polar Manufacturing Inc. ;; __@ch1b Makes__ the valves
- @ch2 ![warehouse] Ridge Supply Co. ;; __@ch2b Sells them on__
- @ch3 ![builder] A builder ;; __@ch3b Uses__ them
text @ch4 The channel gets __@ch4b=yellow more than it can sell__
--- @yes
# Why would Ridge Supply Co. __@ye1 say yes__?
[left 38]
image channel-stuffing-crates 1:1 w=500
[right]
list plain
- @ye2 It may get __@ye2b a lower price__
- @ye3 Or __@ye3b more time to pay__
- @ye4 Or a promise that // it can __@ye4b=yellow* send them back__
--- @next
# Even a real sale __@nx=yellow comes out of next year__
[left 38]
image slow-moving-stock 1:1 w=470
[right]
big @nx1 10,000 extra valves ÷ 2,000 a month
list plain
- @nx2 That is enough for __@nx2b five months__
- @nx3 So it won't order again __@nx3b until June__
text @nx4 Next year __@nx4b=yellow* starts in a hole__
```

We open the list of December's sales, and one customer stands out. [s1] Ridge Supply usually buys 2,000 valves a month. [s2] It did that in October, and in November. [s3] In December, it took 12,000. [st1] That's a lot of valves. [s4] It's 10,000 more than usual, and at $100 each, they came to [s4b] $1,000,000. [chan] So what happened? [ch1] Polar [ch1b] makes the valves. [ch2] Ridge is a wholesaler, so it [ch2b] sells them on. [ch3] And in the end, a builder [ch3b] uses them. That whole path is the channel. [ch4] When you push [ch4b] more goods into it than it can sell, to make this year look better, that's called [ch] channel stuffing. [yes] Why would Ridge [ye1] say yes? [ye2] It may get [ye2b] a lower price, [ye3] or [ye3b] more time to pay. [ye4] Or somebody may have promised that it can [ye4b] send them back. We'll come to that. [next] Now, if the sale is final, and Ridge has to pay, it's a real sale. But it [nx] comes out of next year. [nx1] Ridge has 10,000 extra valves, and it sells 2,000 a month. [nx2] So it has enough for [nx2b] five months, [nx3] and it won't order again [nx3b] until June. [nx4] Polar's next year [nx4b] starts in a hole, and somebody will be tempted to do it all again.

## The email that nobody saw (side)

```screen
# On paper, the sale __@pa=line looks fine__
[left 54]
doc Sales contract, December 28 ;; Polar Manufacturing Inc.
- @d1 Customer | Ridge Supply Co.
- @d2 Order | 10,000 valves, $1,000,000
- @d3 Terms | Pay in 30 days
- @d4 Returns | __@d4b* None__
[right]
list ticks
- @d5 The order
- @d6 The shipping papers
- @d7 The invoice
text @d8 Vouch it, and __@d8b=yellow it passes__
--- @mail
# But there was also __@em=yellow an email__
[left 38]
image typing 1:1 w=480
[right]
big @em1 From Polar Manufacturing Inc.'s head of sales
text @em2 "Send back // __@em2b=yellow* whatever you don't sell__."
list plain
- @em3 It is __@em3b a side agreement__
- @em4 Nobody __@em4b=yellow told the accountants__
--- @back
# In January, the valves __@ba=yellow come back__
text Goods sent back to Polar Manufacturing Inc.
columns h=400 $ max=1250000
- @b1 gray October | 100000
- @b2 gray November | 100000
- @b3 gray December | 110000
- @b4 green January | 1100000
text @b5 Sales jump in December, and goods come back in January: __@b5b* ask about side agreements__
--- @rule
# So is it __@ru revenue this year__?
[left 38]
image january-returns 1:1 w=480
[right]
list plain
- @ru1 Under ASC 606, record only what // you __@ru1b don't expect back__
- @ru2 All 10,000 valves __@ru2b=yellow came back__
text @ru3 So take out __@ru3b* the whole $1,000,000__
```

Let's look at that sale. [d1] Here's Polar's contract with Ridge Supply, [d2] for 10,000 valves, at $1,000,000. [d3] Ridge has to pay in 30 days, [d4] and there are [d4b] no returns. [d5] There's an order, [d6] there are shipping papers, [d7] and there's an invoice, and they all agree. So on paper, the sale [pa] looks fine. [d8] You could vouch it all day, and [d8b] it would pass. [mail] But there was also [em] an email. [em1] Polar's head of sales wrote to Ridge, [em2] and said to send back [em2b] whatever it doesn't sell. [em3] That's called [em3b] a side agreement. It changes the deal, [em4] and nobody [em4b] told the accountants. So how would an auditor find out? [back] Look at what gets sent back. [b1] In October, it was $100,000. [b2] November was the same, [b3] and December was $110,000. [b4] And in January, it was $1,100,000. That's when the valves [ba] come back. [b5] So remember that pattern. When sales jump in December, and goods come back in January, [b5b] ask about side agreements. [rule] Is any of this [ru] revenue this year? [ru1] Under ASC 606, when customers can return goods, you record only what you [ru1b] don't expect to get back. [ru2] Here, all 10,000 valves [ru2b] came back. [ru3] So we take out [ru3b] the whole $1,000,000.

## Who hasn't paid? (dso)

```screen
# Receivables __@gr=yellow grew much faster__
[left 34]
columns h=430 max=85
- @g1 gray Revenue | 5%
- @g2 green Receivables | 75%
[right]
table tight | Last year | This year
- @g1 Revenue | $40,000,000 | $42,000,000
- @g2 Receivables | $4,000,000 | $7,000,000
text @g3 Customers don't pay for things // that they __@g3b* never bought__
--- @days
# How many days of sales __@da are unpaid__?
table tight Polar Manufacturing Inc. | Last year | This year
- @e1 Receivables | $4,000,000 | $7,000,000
- @e2 ÷ Revenue | $40,000,000 | $42,000,000
- @e3 × Days in a year | 365 | 365
- (total) @e4 Days sales outstanding | ((@e4b=black 36.5)) | ((@e4c 60.8))
--- @ask
# Could there be __@as an honest reason__?
[left 36]
image calendar 1:1 w=440
[right]
list
- (?) @as1 Did Polar Manufacturing Inc. give // customers __@as1b more time to pay__?
- (?) @as2 Does it have new customers, __@as2b who pay slowly__?
text @as3 No to both, so this is __@as3b=yellow* a warning sign__
```

There's another place to look. When a sale is fake, nobody pays for it. So look at what customers owe. [g1] Revenue grew by 5%. [g2] But receivables grew by 75%, from $4,000,000 to $7,000,000. They [gr] grew much faster. [g3] That makes sense, because customers don't pay for things that they [g3b] never bought. [days] There's a ratio for this. It tells you how many days of sales [da] are still unpaid, and it's called days sales outstanding. [e1] Take the receivables, [e2] divide them by the year's revenue, [e3] and multiply by 365. [e4] Last year, that was [e4b] 36.5 days. This year, it's [e4c] 60.8. [ask] Could there be [as] an honest reason? There could be. [as1] Maybe Polar gave its customers [as1b] more time to pay. [as2] Or maybe it has new ones, [as2b] who pay slowly. [as3] We ask, and it's no to both. So this is [as3b] a warning sign, and we need to look into it.

## Could it have made that many? (capacity)

```screen
# What about __@lf the rest of December__?
stack max=5700000 Polar Manufacturing Inc.'s December: $5,700,000
- @l1 gray 3300000 $3,300,000 ;; A normal month
- @l2 green 1000000 $1,000,000 ;; Ridge Supply Co.
- @l3 dark 1400000 __@l3b=yellow* $1,400,000__ ;; What is this?
--- @plant
# A factory __@ca can only make so much__
bridge h=420 max=440000
- @c1 (start) In stock, // January 1 | 26000
- @c2 The most // it can make | +400000
- @c3 Still there, // December 31 | -20000
- @c4 (total) green The most // it could sell | 406000
--- @claim
# The books have __@cl=yellow more valves than that__
stack max=420000 The most it could sell
- @k1 gray 406000 406,000 valves
stack max=420000 In the books: $42,000,000 ÷ $100
- @k2 gray 406000 420,000 valves
- @k3 dark 14000 __@k3b=yellow* 14,000__
text @k4 Those 14,000 valves __@k4b=yellow were never there__
--- @made
# So somebody __@md=yellow made them up__
[left 38]
image ordered-not-arrived 1:1 w=470
[right]
eq @md1 14,000 | @md1+0.4 × $100 | @md2 = ((@md2+0.3 $1,400,000))
list
- (x@md3) @md3 No orders
- (x@md4) @md4 No shipping papers
text @md5 The test for it: __@md5b* from the sales journal // to the shipping papers__
--- @gm
# Made-up sales __@gm0 have no cost__
table tight Polar Manufacturing Inc. | Before | With them
- @gm1 Revenue | $40,600,000 | __@gm1b=yellow $42,000,000__
- @gm2 Cost of goods sold | (24,360,000) | (24,360,000)
- (total) @gm3 Gross profit | $16,240,000 | $17,640,000
- @gm4 Gross margin | ((@gm4b=black 40%)) | ((@gm4c 42%))
--- @real
# What did it __@re really sell__?
bridge h=430 max=45000000 $
- @re1 (start) In the // books | 42000000
- @re2 The valves // that came back | -1000000
- @re3 The valves // that never were | -1400000
- @re4 (total) green Really // sold | 39600000
text @re5 That is less than last year's $40,000,000, so sales __@re5b=yellow* went down__
```

What about [lf] the rest of December? [l1] A normal month is $3,300,000. [l2] The valves that Ridge took explain $1,000,000. [l3] But that still leaves [l3b] $1,400,000. [plant] So let's visit the factory, because it [ca] can only make so much. [c1] On January 1, it had 26,000 valves in stock. [c2] If it runs all year, the most that it can make is 400,000. [c3] And on December 31, 20,000 were still there, so those weren't sold. [c4] So the most that it could sell is 406,000. [claim] Now take the books. They have $42,000,000, at $100 a valve, [cl] and that's more valves than that. [k1] It could sell 406,000. [k2] The books have 420,000. [k3] That's [k3b] 14,000 too many. [k4] You can't sell a valve that [k4b] was never there. [made] So somebody [md] made them up. [md1] 14,000 valves at $100 each [md2] is $1,400,000, and that's the rest of December. [md3] There were no orders for them, [md4] and no shipping papers. [md5] So you'd catch these sales by going [md5b] from the sales journal to the shipping papers. [gm] They leave one more clue. A made-up sale [gm0] has no cost, because nothing left the warehouse. [gm1] So revenue goes up, [gm1b] to $42,000,000, [gm2] and cost of goods sold doesn't move. [gm3] All of it goes straight to gross profit. [gm4] Polar's margin is always [gm4b] 40%, and now it's [gm4c] 42%. [real] So what did Polar [re] really sell? [re1] Start with the $42,000,000 in the books. [re2] Take out the $1,000,000 that came back, [re3] and the $1,400,000 that never was. [re4] That leaves $39,600,000. [re5] Last year, it was $40,000,000. So sales [re5b] went down, and nobody earned a bonus.

## What the auditor has to do (respond)

```screen
# Ask about __@rs the terms__, not only the balance
table We ask Ridge Supply Co. | It tells us
- @f1 "Do you owe $1,000,000 for this order?" | __@f1b=yellow Yes__, and nothing more
- @f2 "What are the terms? // Can you send anything back?" | __@f2b* About the email__
--- @peo
# Then __@pe walk around__
cards h=230
- @pe1 ![commission-win] The sales team ;; Any __@pe1b odd deals__?
- @pe2 ![warehouse] The warehouse ;; What __@pe2b came back__?
- @pe3 ![watched-count] A surprise ;; Count when __@pe3b* nobody expects us__
--- @sig
# A fraud risk is __@sg=yellow* a significant risk__
[left 38]
image magnifier 1:1 w=460
[right]
list plain
- @sg1 Look at how the controls // over it __@sg1b are designed__
- @sg2 Test details: __@sg2b* contracts and shipping papers__
--- @enough
# Can't we just __@en1=yellow compare numbers__?
table The client is | The standards | Is that enough?
- @en2 A private company | AICPA | @en2a Only if we __@en2b test controls, too__
- @en3 A public company | PCAOB | @en3a Never on its own: // __@en3b* always test details__
--- @tell
# And if somebody did it __@tl=yellow on purpose__?
[left 38]
image board 1:1 w=500
[right]
list numbers
- @tl1 Tell the people who __@tl1b oversee the managers__
- @tl2 Look again at what // __@tl2b=yellow they told us__
text @tl3 Even __@tl3b* a small amount__ matters
```

So what does an auditor have to do? Write to the customers, and ask about [rs] the terms. [f1] If you ask Ridge whether it owes $1,000,000 for that order, [f1b] it says yes, and that's all you hear. [f2] If you ask what the terms are, and if it can send anything back, [f2b] you hear about the email. [peo] Then [pe] walk around. [pe1] Ask the sales team about [pe1b] odd deals in December. [pe2] Ask the people in the warehouse what [pe2b] came back, and why. [pe3] And do something that they can't get ready for, such as a count on a day [pe3b] when nobody expects us. [sig] There are rules, too. A fraud risk is [sg] a significant risk. [sg1] So we have to look at the controls over it, and see how they [sg1b] are designed, even if we don't plan to rely on them. [sg2] And we test details, [sg2b] such as contracts and shipping papers. [enough] Can't we just [en1] compare numbers, like those margins and ratios? It depends on the client. [en2] At a private company, we follow the AICPA's standards. [en2a] There, it may be enough, but only if we [en2b] test the controls, too. [en3] At a public company, we follow the PCAOB's. [en3a] There, it's never enough on its own. We [en3b] always test details. [tell] And what if somebody did it [tl] on purpose? [tl1] When managers are involved, we tell the people who [tl1b] oversee them, such as the audit committee. [tl2] And we go back over everything that the managers [tl2b] told us, because we can't just take their word now. [tl3] That's true even for [tl3b] a small amount.

## Recap (recap)

```screen
# The numbers __@ti give it away__
recap
- @r1 :calendar-days: Month by month | __@r1b* December jumps__, and nobody knows why
- @r2 :undo-2: Returns | __@r2b* January's returns__ point to a side agreement
- @r3 :receipt-text: Receivables | They grow __@r3b* faster than revenue__
- @r4 :factory: Capacity | More sold __@r4b* than it could make__
- @r5 :percent: Gross margin | It goes up, because __@r5b* fake sales have no cost__
- @r6 :mail: Our response | Test details, and __@r6b* confirm the terms__
```

So when a company fakes its revenue, the numbers can [ti] give it away. [r1] Look month by month, for a [r1b] December that jumps, when nobody can say why. [r2] A lot of [r2b] returns in January point to a side agreement. [r3] Receivables grow [r3b] faster than revenue, because nobody pays for a fake sale. [r4] The company sells [r4b] more than it could make. [r5] And gross margin goes up, because [r5b] a made-up sale has no cost. [r6] When you see those, test the details, and [r6b] confirm the terms with the customers.

## Where to go next (outro)

[links] Every paper in that file looked fine. It was an email, and a walk through the factory, that told the real story. [next] In the next video, we'll audit depreciation, and then we'll see what to do when an asset loses its value.
