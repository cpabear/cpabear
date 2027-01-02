---
number: 6.10
title: One investment, four methods
subtitle: The same $200,000, and what each method shows
bear: books
voice: Reece
spoken: shine
links: Investments: the chapter, practice questions, and simulations
---

## One purchase, four answers (hook)

```screen
# One purchase can have __@ti1 four different answers__
[left 40]
image four-investment-folders 4:3 w=560
[right]
big @ca Panda Industries invests __@ca1 $200,000__
list plain
- @op The method decides // __@op1 what the asset is worth__ on the books
- @op2 And __@op3* which changes count__ in net income
--- @fo
# Here are __@fo1 the four methods__
cards h=230
- @c1 ![quick-sale] __@c1+0.3 Trading__ ;; A bond to sell soon
- @c2 ![three-folders] __@c2+0.3 Available // for sale (AFS)__ ;; A bond that it // might sell
- @c3 ![locked-files] __@c3+0.3 Held to // maturity (HTM)__ ;; A bond to keep // to the end
- @c4 ![board] __@c4+0.3 Equity method__ ;; Stock that gives // it __@c4b a say__
```

When a company buys an investment, [ti1] the same purchase can have four different answers on its statements. [ca] Say that Panda Industries puts [ca1] $200,000 into another company. [op] The method decides [op1] what that asset is worth on the books. [op2] It also decides [op3] which changes count in net income. [fo] There are [fo1] four methods. [c1] Trading is for a bond that it plans to sell soon. [c2] Available for sale, or {AFS|A F S}, is for a bond that it might sell. [c3] Held to maturity, or {HTM|H T M}, is for a bond that it'll keep to the end. [c4] And the equity method is for stock that gives it [c4b] a say in how the other company is run. [title] In this video, we'll put the same $200,000 through [bond year life] three methods for a bond, and then [stock] the one for stock. We'll [four] line all four up, [move tohtm] change the label on the bond, and [flows] follow the cash.

## First, it buys a bond (bond)

```screen
# Panda Industries __@ti1 lends the money__ to Grizzly Foods
[left 38]
image bond 1:1 w=480
[right]
list plain
- @b1 January 1, Year 1: it buys a bond // for __@b1b $200,000__, which is also its face
- @b2 Every December 31, it gets 6%: __@b2b $12,000__
- @b3 After __@b3b five years__, it gets the $200,000 back
--- @ac
# What if it buys __@ti2 three months later__?
timeline 0..12 pad=40
- @t1 0 January 1 ;; The seller's // interest starts
- @t2 3 __@t2c April 1__ ;; Panda Industries buys
- @t3 12 December 31 ;; The bond pays $12,000
- @t2 span gray 0..3 __@t2b $3,000__
- @t4 span green 3..12 Earned by Panda Industries: __@t4b $9,000__
text @t5 The $3,000 is __@t5b* interest receivable__, not part of the bond's cost
```

First, say that Panda [ti1] lends the money. [b1] On January 1, Year 1, it buys a bond of Grizzly Foods for [b1b] $200,000. [b2] Every December 31, the bond pays 6%, which is [b2b] $12,000. [b3] And after [b3b] five years, Panda gets its $200,000 back. [ac] But what if it buys the same bond [ti2] three months later? [t1] The seller has been earning interest since January 1, [t2] so on [t2c] April 1, Panda has to pay the seller for three months of it. That's [t2b] $3,000, on top of the price. [t3] On December 31, Panda gets the whole $12,000, [t4] but it only earned [t4b] $9,000 of that. [t5] So don't put the $3,000 in the cost of the bond. It's [t5b] interest receivable, because Panda will get it back.

## One year later (year)

```screen
# The bond __@ti1=yellow loses value__
[left 34]
image share-drop 1:1 w=420
[right]
stack max=200000 What the market would pay, December 31, Year 1
- @y2 gray 184000 __@y2b $184,000__ ;; Fair value
- @y3 green 16000 __@y3b $16,000__ ;; The drop
list plain
- @y1 Market interest rates are __@y1b higher__ now
- @y4 Grizzly Foods still pays, so there is __@y4b* no credit loss__
--- @wh
# Where does __@ti2 the $16,000__ go?
buckets h=220
- @k1 ![quick-sale] Trading
  - @k1b __@k1b+0.2* Net income__
  - @k1c It will sell soon, // so it counts now
- @k2 ![three-folders] AFS
  - @k2b __@k2b+0.2* Other comprehensive // income (OCI)__
  - @k2c It waits there // until a sale
- @k3 ![locked-files] HTM
  - @k3b __@k3b+0.2=yellow* Nowhere__
  - @k3c The bond stays // at its cost
--- @tb
# One bond, on __@ti3 three sets of statements__
table Year 1 | Balance sheet | Net income | OCI
- @r1 Trading | ((@r1a=black $184,000)) | ((@r1b ($4,000))) | $0
- @r2 AFS | 184,000 | ((@r2b 12,000)) | ((@r2c=black (16,000)))
- @r3 HTM | ((@r3a=black 200,000)) | ((@r3b 12,000)) | 0
text @r0 Trading: __@r0b $12,000 of interest__, less the $16,000
--- @cr
# What if $5,000 of the drop is __@ti4=yellow a credit loss__?
table Where the drop goes | Net income | OCI
- @u1 Trading | ((@u1b=black ($16,000))) | $0
- @u2 AFS | ((@u2b (5,000))) | ((@u2c=black (11,000)))
- @u3 HTM | ((@u3b (5,000))) | 0
text @u4 A credit loss __@u4b* never waits in OCI__
```

Go back to the bond from January 1. [y1] A year later, market interest rates are [y1b] higher, so nobody would pay full price for a 6% bond. [y2] It's worth [y2b] $184,000. [y3] That's [ti1] a drop of [y3b] $16,000. [y4] But Grizzly Foods still pays on time, so [y4b] none of it is a credit loss. [wh] So where does [ti2] the $16,000 go? [k1] If the bond is trading, it goes [k1b] in net income. [k1c] Panda will sell soon, so the drop counts now. [k2] If it's {AFS|A F S}, it goes [k2b] in other comprehensive income, or {OCI|O C I}, [k2c] and waits there until a sale. [k3] And if it's {HTM|H T M}, it goes [k3b] nowhere. [k3c] Panda won't sell, so the bond stays at its cost. [tb] So here's one bond on [ti3] three sets of statements. [r1] Trading has it at [r1a] $184,000. [r0] Net income is [r0b] the interest, $12,000, less the $16,000, and that's [r1b] a loss of $4,000. [r2] {AFS|A F S} has the same $184,000, but net income is [r2b] $12,000, [r2c] and the drop is in {OCI|O C I}. [r3] {HTM|H T M} still has [r3a] $200,000, and [r3b] $12,000 of income. [cr] Now change one fact. Say that Grizzly Foods may not pay everything, and [ti4] $5,000 of the drop is a credit loss. [u1] For trading, nothing is different. All [u1b] $16,000 was in net income anyway. [u2] For {AFS|A F S}, [u2b] $5,000 moves to net income, [u2c] and only $11,000 waits in {OCI|O C I}. [u3] Even {HTM|H T M} has to show [u3b] the $5,000. [u4] A credit loss [u4b] never waits.

## Which one earns the most? (life)

```screen
# Now let it __@ti1 keep the bond to the end__
chart h=520 x=0..5 y=170000..210000:10000 $ xt="0 Bought, 1 Year 1, 2 Year 2, 3 Year 3, 4 Year 4, 5 Year 5"
- @l1 line dark 0,200000 5,200000 at=2.5,206000 ;; HTM: $200,000
- @l2 line green 0,200000 1,184000 2,191000 3,187000 4,196000 5,200000 at=3.3,178000 ;; Trading and AFS
- @l3! ring 5,200000 w=56 h=56
text @l4 The $16,000 drop __@l4b* comes back by itself__
--- @su
# Add up __@ti2 the net income__
table | Year 1 | Years 2 to 5 | All five years
- @n1 Trading | ((@n1a=black ($4,000))) | ((@n1b=black $64,000)) | @n4 ((@n4b $60,000))
- @n2 AFS | ((@n2a=black 12,000)) | ((@n2b=black 48,000)) | @n4 60,000
- @n3 HTM | 12,000 | 48,000 | @n4 60,000
text @n5 The label decides __@n5b* when you count it__, not how much you earn
```

Go back to the bond with no credit loss. Trading looked terrible in Year 1. But say that Panda [ti1] keeps the bond for all five years. [l1] {HTM|H T M} has it at $200,000 the whole time. [l2] The other two follow the price, up and down. [l3] But on the last day, Grizzly Foods pays back $200,000, so they all end there. [l4] The $16,000 [l4b] comes back by itself. [su] Now add up [ti2] the net income. [n1] Trading has [n1a] a loss of $4,000 in Year 1, and then [n1b] $64,000, because the drop came back. [n2] {AFS|A F S} has [n2a] $12,000, and then [n2b] $48,000 of interest. [n3] And so does {HTM|H T M}. [n4] They all add up to [n4b] $60,000. [n5] So the label doesn't change how much you earn. It only decides [n5b] when you count it.

## Then, it buys stock instead (stock)

```screen
# The same $200,000 buys __@ti1 25% of the votes__
[left 38]
image shares 1:1 w=480
[right]
list plain
- @s1 Panda Industries owns __@s1b a quarter__ of Grizzly Foods
- @s2 That is enough to __@s2b* have a say__
- @s2c The exam calls it __@s2d significant influence__
- @s3 In Year 1, Grizzly Foods earns __@s3b $100,000__
- @s4 It pays __@s4b $40,000__ of dividends
--- @ta
# The equity method __@ti2 follows the company__
tacct Investment in Grizzly Foods
- @a1 left Price paid | 200,000
- @a2 left __@a2b 25% of the profit__ | 25,000
- @a3 right __@a3b 25% of the dividends__ | 10,000
- @a4 left (total) December 31 | ((@a4b 215,000))
text @a5 The stock is worth $218,000 now, but __@a5b=yellow* that price is not used__
--- @no
# What if it has 25%, but __@ti3=yellow no say__?
[left 48]
image board 1:1 w=480
[right]
list plain
- @e6 One family owns __@e6b the other 75%__
- @e7 It __@e7b=yellow* doesn't listen__ to anybody
- @e8 So the stock goes __@e8b* at fair value__
--- @ns
# Then __@ti4 the price counts__, and so do the dividends
table Year 1 | With a say | With no say
- @e1 Balance sheet | $215,000 | ((@e1b=black $218,000))
- @e2 Share of the profit | 25,000 | @e2b -
- @e3 Dividends | - | ((@e3b=black 10,000))
- @e4 Rise in the price | - | ((@e4b=black 18,000))
- @e5 (total) Net income | $25,000 | ((@e5b $28,000))
```

Now start again, and say that Panda buys stock in Grizzly Foods with the money. [s1] Its $200,000 gets it [ti1] 25% of the votes, [s1b] a quarter. [s2] That's enough to [s2b] have a say. [s2c] The exam calls that [s2d] significant influence, and it means the equity method. [s3] In Year 1, Grizzly Foods earns [s3b] $100,000, [s4] and pays [s4b] $40,000 of dividends. [ta] The equity method [ti2] follows the company, not the price. [a1] Start with the $200,000. [a2] Add [a2b] 25% of the profit, $25,000. That's Panda's income. [a3] Take off [a3b] 25% of the dividends, $10,000, because Panda has that cash now. [a4] That leaves [a4b] $215,000. [a5] At year-end, the stock is worth $218,000, but [a5b] you don't use that price. [no] And what if Panda has 25%, but [ti3] no say? [e6] Maybe one family owns [e6b] the other 75%, [e7] and it [e7b] doesn't listen to anybody. [e8] Then there's no equity method. The stock goes [e8b] at fair value. [ns] [e1] So the balance sheet has [ti4] the price, [e1b] $218,000. [e2] There's no [e2b] share of the profit. [e3] The dividends are income, [e3b] $10,000, [e4] and so is the rise in the price, [e4b] $18,000. [e5] That makes net income [e5b] $28,000.

## All four, side by side (four)

```screen
# One purchase, and __@ti1 four Year 1 results__
table Method | Balance sheet | Net income | OCI
- @f1 Trading | ((@f1a=black $184,000)) | ((@f1b ($4,000))) | $0
- @f2 AFS | ((@f2a=black 184,000)) | ((@f2b 12,000)) | ((@f2c=black (16,000)))
- @f3 HTM | ((@f3a=black 200,000)) | ((@f3b 12,000)) | 0
- @f4 Equity method | ((@f4a=black 215,000)) | ((@f4b 25,000)) | 0
--- @cl
# Which method is it? __@ti2 Look at what moves the asset__
table What moves it | The method
- @q1 The price, __@q1b in net income__ | @q1c Trading
- @q2 The price, __@q2b in OCI__ | @q2c AFS
- @q3 Only the steps __@q3b toward its face__ | @q3c HTM
- @q4 __@q4b Profits and dividends__ | @q4c The equity method
```

Now put them next to each other, and you can see [ti1] the four results. [f1] Trading has [f1a] $184,000, and [f1b] a loss. [f2] {AFS|A F S} has [f2a] the same asset, but [f2b] $12,000 of income, with [f2c] the drop in {OCI|O C I}. [f3] {HTM|H T M} has [f3a] $200,000, [f3b] with the same $12,000. [f4] And the equity method has [f4a] $215,000, and [f4b] $25,000 of income. [cl] The exam may give you only the numbers, and not the name. Then [ti2] look at what moves the asset. [q1] If it follows the price, and the change is [q1b] in net income, [q1c] it's trading. [q2] If the change is [q2b] in {OCI|O C I}, [q2c] it's {AFS|A F S}. [q3] If the price does nothing, and a discount or premium just brings it [q3b] toward its face, [q3c] it's {HTM|H T M}. [q4] And if [q4b] profits push it up and dividends push it down, [q4c] it's the equity method.

## Then the plan changes (move)

```screen
# In Year 2, the bond __@ti1 gets a new label__
[left 38]
image refile 1:1 w=480
[right]
list plain
- @m1 June 30, Year 2: the bond is worth __@m1b $190,000__
- @m2 It moves __@m2b* at fair value__, on that day
- @m3 It cost $200,000, so it has lost __@m3b $10,000__
--- @at
# From AFS to trading: __@ti2 net income, at once__
journal June 30, Year 2
- @g1 Dr __@g1b Trading securities__ | 190,000
- @g4 Dr __@g4b* Unrealized loss (net income)__ | 10,000
- @g2 Cr __@g2b AFS securities__ | 184,000
- @g3 Cr __@g3b Unrealized loss (OCI)__ | 16,000
--- @ha
# From HTM to AFS: __@ti3 OCI__
journal June 30, Year 2
- @h1 Dr __@h1b AFS securities__ | 190,000
- @h3 Dr __@h3b* Unrealized loss (OCI)__ | 10,000
- @h2 Cr __@h2b HTM securities__ | 200,000
text @h4 Moving one out early can __@h4b=yellow* taint the whole HTM group__
--- @ot
# And __@ti4 out of trading__?
[left 38]
image quick-sale 1:1 w=440
[right]
list plain
- @o1 Its gains and losses are __@o1b in net income already__
- @o2 So they __@o2b* stay there__
```

So far, Panda never changed its plan. Now say that it does, and the bond [ti1] gets a new label. [m1] On June 30, Year 2, the bond is worth [m1b] $190,000. [m2] Every move is made [m2b] at fair value, on that day. [m3] The bond cost $200,000, so it has lost [m3b] $10,000 in all. The question is where that loss goes. [at] First, take a move from {AFS|A F S} to trading, because Panda now wants to sell soon. [g1] Debit [g1b] trading securities for $190,000. [g2] Credit [g2b] {AFS|A F S} securities for $184,000, the value at the last year-end. [g3] Credit [g3b] {OCI|O C I} for $16,000, to take the old loss out of there. [g4] And the $10,000 that's left is [g4b] a loss in [ti2] net income, at once. [ha] Next, take a move from {HTM|H T M} to {AFS|A F S}. [h1] Debit [h1b] {AFS|A F S} securities for $190,000, [h2] and credit [h2b] {HTM|H T M} securities for $200,000. [h3] It's the same $10,000 loss, but now it goes [ti3] [h3b] in {OCI|O C I}. [h4] And be careful. If Panda moves one bond out early, it can [h4b] taint the whole group, so that no other bond may be {HTM|H T M}, either. [ot] And what if a bond moves [ti4] out of trading? [o1] Its gains and losses are [o1b] in net income already, [o2] so they [o2b] stay there.

## From AFS to HTM (tohtm)

```screen
# Now it wants to __@ti1 keep the bond__ after all
text @z4 January 1, Year 2: __@z4b* AFS becomes HTM__
buckets h=220
- @z1 ![bond] The bond, $184,000
  - @z1b Moves at fair value, so this is __@z1c* its new cost__
- @z2 ![calendar] The old loss, $16,000
  - @z2b __@z2c* Stays in equity__, in accumulated OCI (AOCI)
text @z3 Both have __@z3b four years left__
--- @bo
# Both of them __@ti2 run down together__
table | On the bond | Left in AOCI
- @x0 January 1, Year 2 | ((@x0a=black $184,000)) | ((@x0b=black ($16,000)))
- @x1 Year 2 | @x1 __@x1b + 3,528__ | @x2 __@x2b + 3,528__
- @x3 Years 3 to 5 | @x3 + 12,472 | @x3 + 12,472
- @x4 (total) The day it is paid back | ((@x4b $200,000)) | ((@x4c $0))
small @x5 Effective interest method, at a market rate of 8.44%
--- @in
# So the income __@ti3 does not change__
bridge h=400 $
- @i1 (start) Cash // from the bond | ((@i1b=black 12000))
- @i2 Discount | ((@i2b=black 3528))
- @i3 From AOCI | ((@i3b=black -3528))
- @i4 (total) Year 2's // interest income | ((@i4b 12000))
```

The last move is the hardest. [z4] On January 1, Year 2, Panda decides to [ti1] keep the bond to the end after all. So [z4b] {AFS|A F S} becomes {HTM|H T M}. [z1] The bond moves at fair value, $184,000, [z1b] and that's [z1c] its new cost. [z2] And what about the old loss of $16,000? [z2b] It [z2c] stays in equity, in accumulated {OCI|O C I}, or {AOCI|A O C I}. [z3] Then you spread it over [z3b] the four years that are left. [bo] Watch how the two [ti2] run down together. [x0] The bond starts at [x0a] $184,000, and the loss at [x0b] $16,000. [x1] In Year 2, [x1b] $3,528 of the discount goes on the bond, [x5] with the effective interest method. [x2] And [x2b] the same amount comes out of {AOCI|A O C I}. [x3] The other years do the same. [x4] So on the day it's paid back, the bond is at [x4b] $200,000, and {AOCI|A O C I} is at [x4c] zero. [in] And what does Year 2's income show? [i1] Panda gets [i1b] $12,000 of cash. [i2] The discount [i2b] adds $3,528. [i3] {AOCI|A O C I} [i3b] takes the same $3,528 away. [i4] So interest income is [i4b] $12,000. [ti3] It's as if the bond had never moved.

## Where the cash goes (flows)

```screen
# Paying the $200,000: __@ti1 operating, or investing__?
buckets h=230
- @c1 ![quick-sale] Operating
  - @c1b Buying and selling __@c1c* trading securities__
  - @c3 All of __@c3b the interest__
- @c2 ![locked-files] Investing
  - @c2b Buying and selling __@c2c* the other three__
--- @di
# One dividend __@ti2 can have two parts__
stack max=30000 Say that Panda Industries gets __@d1 $30,000__ of dividends
- @d2 green 25000 __@d2b $25,000__ ;; Operating: up to its share of the profit
- @d3 gray 5000 __@d3b $5,000__ ;; Investing
text @d4 This is the __@d4b* cumulative earnings approach__
--- @na
# Or look at __@ti3 where the dividend came from__
buckets h=220
- @p1 ![grocery-aisle] Normal business
  - @p1b __@p1c* Operating__
- @p2 ![half-used-plant] The sale of a factory
  - @p2b __@p2c* Investing__
text @p3 A company picks one way, and __@p3b keeps to it__
```

Last, follow the cash. [ti1] Where does the $200,000 go on the cash flow statement? [c1] Buying and selling [c1b] [c1c] trading securities is operating, because that's like buying and selling goods. [c2] For [c2b] [c2c] the other three methods, it's investing. [c3] And [c3b] the interest is operating every time. [di] With the equity method, [ti2] a dividend can have two parts. Say that Panda gets [d1] $30,000 of dividends, when its share of the profit is only $25,000. [d2] The first [d2b] $25,000 is operating, because it comes out of profit. [d3] The other [d3b] $5,000 is investing, because Panda is getting a part of its own money back. [d4] That's called the [d4b] cumulative earnings approach. [na] There's another way, and it's to look at [ti3] where each dividend came from. [p1] If it came from normal business, [p1b] it's [p1c] operating. [p2] If it came from the sale of a factory, [p2b] it's [p2c] investing. [p3] A company picks one way, and [p3b] keeps to it.

## The whole thing on one screen (recap)

```screen
# One investment, four methods
recap
- @r1 :zap: Trading | Fair value, with __@r1b* every change in net income__
- @r2 :hourglass: AFS | Fair value, with the change __@r2b* in OCI__
- @r3 :lock: HTM | __@r3b* Its cost__, whatever the price does
- @r4 :users: Equity method | Cost, plus profits, __@r4b* less dividends__
- @r5 :tag: A new label | Moves __@r5b* at fair value__
- @r6 :piggy-bank: AFS to HTM | The old loss __@r6b* stays in AOCI__, and runs down
```

Here it is on one screen. [r1] Trading is at fair value, with [r1b] every change in net income. [r2] {AFS|A F S} is at fair value, too, but the change waits [r2b] in {OCI|O C I}. [r3] {HTM|H T M} stays at [r3b] its cost, whatever the price does. [r4] The equity method adds your share of the profits, and [r4b] takes off the dividends. [r5] When the label changes, the bond moves [r5b] at fair value. [r6] And from {AFS|A F S} to {HTM|H T M}, the old loss [r6b] stays in {AOCI|A O C I}, and runs down to zero.

## Where to go next (outro)

[links] So when you see an investment, find its method before you touch a number. [next] In the next video, we'll look at assets that you can't touch at all. We'll see crypto at fair value, a franchise, and costs that never become an asset.
