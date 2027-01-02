---
number: 6.5
title: Equity securities and // the measurement alternative
subtitle: What to do when there is no price to look up
bear: crystal-ball
voice: Tegan
spoken: shine
links: Investments: the chapter, practice questions, and simulations
---

## Owning a little of another company (hook)

```screen
# Owning __@ti1 a little__ of another company
[left 38]
image shares 1:1 w=480
[right]
list plain
- @h1 An __@h1b* equity security__ is a share of stock
- @h2 When its price moves, the owner has // __@h2b* a gain or a loss, in net income__
- @h3 That is true even if // __@h3b it does not sell__
--- @brk
# Berkshire Hathaway __@ti2 reported a loss for 2022__
logo berkshire-hathaway
table | 2021 | 2022
- @b1 __@b1b Gains and losses on investments__ | ((@b1c=black $78.5 billion)) | ((@b2b=black ($67.9 billion)))
- @b3 (total) Net income or loss | ((@b3b=black $89.8 billion)) | ((@b4b ($22.8 billion)))
small Rounded, from Berkshire Hathaway's Form 10-K for 2022. The first line is before tax, // and also has gains and losses on derivatives.
--- @why
# It __@ti3 did not have to sell__ to have that loss
logo berkshire-hathaway
[left 38]
image share-drop 1:1 w=470
[right]
list plain
- @w1 At each balance sheet date, // stocks go to __@w1b* fair value__
- @w2 The change goes in __@w2b* net income__
- @w3 Sold or not, __@w3b it counts__
```

[h1] An equity security is [h1b] a share of stock. Say that a company owns [ti1] just a little of another one, maybe 2%. [h2] When the price of that stock moves, the owner has [h2b] a gain or a loss, in net income, [h3] even if [h3b] it doesn't sell. That can make a very big difference. [brk] Berkshire Hathaway owns a lot of stock in other companies. [b1] In 2021, its [b1b] gains on investments were [b1c] $78.5 billion, [b3] and it earned [b3b] $89.8 billion. Then, in 2022, prices fell. That first line became a loss of [b2b] $67.9 billion, and Berkshire [ti2] reported a loss for the year, [b4b] $22.8 billion. [why] Did it have to sell its stocks to lose that much? [ti3] No. [w1] At each balance sheet date, they go to [w1b] fair value, [w2] and the change goes in [w2b] net income. [w3] Sold or not, [w3b] it counts. [title] In this video, we'll see [which] which rule a stock gets, and use it when [listed] there's a price, and when a company [half] sells only half. Then we'll take a stock with [private] no price, and see [evidence] which prices count, and [impair] what happens when it goes bad.

## Which rule does a stock get? (which)

```screen
# Koala Co. buys __@ti1 two small stakes__
[left 38]
image kart-track 1:1 w=480
[right]
list plain
- @k1 It runs __@k1b a kart track__, and has extra cash
- @k2 It buys about __@k2b* 2% of two companies__
--- @two
# One has __@ti2 a price__, and one does not
buckets h=250
- @m1 ![market-stall] __@m1b Honeycomb Foods__
  - @m2 Its stock trades // __@m2b* on an exchange__
- @m3 ![berry-robot] __@m3b Burrow Labs__
  - @m4 It is __@m4b* a private company__, // so its stock does not trade
--- @frk
# Two questions __@ti3 pick the rule__
fork
- @q1 Is the stake too small to give it a say? ;; Usually, __@q1b less than 20%__ | @q2 No > The equity method
- @q3 Does the stock have a price to look up? ;; __@q3b A readily determinable fair value__ | @q4 No > The measurement alternative
- @q5 (end) Fair value, in net income
--- @afs
# A stock has __@ti4 fewer labels__ than a bond
table Where a change in price goes | A bond | A stock
- @a1 Trading | Net income | __@a1b* Net income__
- @a2 Available for sale | OCI | __@a2b=yellow No such label__
- @a3 Held to maturity | Not recorded | __@a3b=yellow No such label__
text @a4 A stock's gain __@a4b* never goes in OCI__, other comprehensive income
```

Koala Co. [k1] runs [k1b] a kart track, and it has some extra cash. [k2] So it buys [ti1] small stakes, about [k2b] 2% each, in two companies. [two] [m1] [m1b] Honeycomb Foods sells honey, [m2] and its stock trades [m2b] on an exchange. So anybody can [ti2] look up the price, on any day. [m3] [m3b] Burrow Labs builds robots that pick berries. [m4] It's [m4b] a private company. Its stock doesn't trade anywhere, so nobody can look up a price. [frk] Two questions [ti3] pick the rule. [q1] First, is the stake too small to give Koala a real say in the company? That usually means [q1b] less than 20%. [q2] If not, it's usually the equity method, and that's the next video. [q3] Second, does the stock have a price to look up? The rules call that [q3b] a readily determinable fair value. [q4] If not, there's another way, the measurement alternative. [q5] If it does, it's fair value, with the changes in net income. [afs] Now, be careful. A bond has three labels, but a stock has [ti4] fewer. [a1] It works like a trading bond, with every change [a1b] in net income. [a2] A stock [a2b] can't be available for sale. It could be once, and old books still say so, but that rule is gone. [a3] And it [a3b] can't be held to maturity, because a stock never matures. [a4] So a stock's gain [a4b] never goes in other comprehensive income, or OCI.

## When there is a price (listed)

```screen
# Honeycomb Foods stock __@ti1 goes up__
chart h=520 x=0..2.5 y=26000..38000:4000 $ xt="0 Bought, 1 Year 1 ends, 2 Sold in Year 2"
- @c1 line dark 0,30000 0.3,29000 0.6,31500 1,34000 1.3,33200 1.6,35500 2,37000 dur=2.5
- (hl@c1b) @c1 dot dark 0,30000 at=0.12,28000 ;; $30,000
- (hl@c2b) @c2 dot dark 1,34000 at=0.72,35400 ;; $34,000
- (hl@c3b) @c3 dot dark 2,37000 at=2.06,37300 ;; $37,000
small 1,000 shares, bought at $30 each
--- @ent
# At year-end, __@ti2 record the change__
journal December 31, Year 1
- @j1 Dr __@j1b Investment in equity securities__ | 4,000
- @j2 Cr __@j2b* Unrealized holding gain (net income)__ | 4,000
text @j3 __@j3b Unrealized__: it has not sold the stock yet
--- @sal
# In Year 2, it sells __@ti3 all 1,000 shares__
journal The sale, at $37 a share
- @s1 Dr __@s1b Cash__ | 37,000
- @s2 Cr __@s2b Investment in equity securities__ | 34,000
- @s3 Cr __@s3b* Gain on sale of investments__ | 3,000
--- @cnt
# Count from __@ti4 the last value__, not from cost
stack max=7000 The stock went up by __@t4b $7,000 in all__
- @t1 gray 4000 $4,000 ;; __@t1b In Year 1's income__
- @t2 green 3000 $3,000 ;; __@t2b* In Year 2's income__
text @t3 A gain of $7,000 in Year 2 __@t3b=yellow* counts $4,000 twice__
```

Start with Honeycomb Foods. [c1] Koala buys 1,000 shares at $30 each, for [c1b] $30,000. [c2] The stock [ti1] goes up, and at the end of Year 1, it's worth [c2b] $34,000. [c3] In Year 2, Koala sells it for [c3b] $37,000. [ent] At the end of Year 1, [ti2] record the change. [j1] Debit [j1b] the investment for $4,000, [j2] and credit [j2b] a gain, in net income. [j3] It's [j3b] unrealized, because Koala still owns the stock, but it counts. [sal] In Year 2, Koala sells [ti3] all of it. [s1] Debit [s1b] cash for $37,000. [s2] Take [s2b] the stock off the books at $34,000, [s3] and the gain is [s3b] $3,000. [cnt] Why not $7,000? Because you count from [ti4] the last value, not from cost. [t1] The first $4,000 was [t1b] in Year 1's income already. [t2] Only $3,000 is [t2b] new. [t3] If you report $7,000 in Year 2, you [t3b] count $4,000 twice. It's an easy mistake, because $7,000 is what Koala made [t4b] in all.

## When it sells only half (half)

```screen
# What if it sells __@ti1 only 500 shares__?
[left 38]
image equal-shares 1:1 w=470
[right]
list plain
- @o1 It sells 500 shares at __@o1b $37__ each
- @o2 It keeps the other 500, and they // end Year 2 at __@o2b $35__ each
--- @hal
# Both halves __@ti4 start at $34__
table 500 shares each | Sold | Kept
- @x1 On the books, at $34 | $17,000 | $17,000
- @x2 Sold at $37 | ((@x2b=black 18,500)) |
- @x3 End of Year 2, at $35 | | ((@x3b=black 17,500))
- @x4 (total) Gain | ((@x4b $1,500)) | ((@x4c $500))
--- @hen
# Each half has __@ti2 its own entry__
journal Year 2
- @y1 Dr __@y1b Cash__ | 18,500
- @y2 Cr Investment in equity securities | 17,000
- @y3 Cr __@y3b* Gain on sale of investments__ | 1,500
- @y4 Dr __@y4b Investment in equity securities__ | 500
- @y5 Cr __@y5b* Unrealized holding gain (net income)__ | 500
--- @inc
# Then __@ti3 add the dividends__
[left 32]
image market-stall 1:1 w=400
[right]
statement Koala Co. ;; Income from Honeycomb Foods stock | Year 2
- @i1 __@i1b Gain on the shares it sold__ | $1,500
- @i2 __@i2b Change in the shares it kept__ | 500
- @i3 __@i3b* Dividend income__ | 600
- @i4 (double) __@i4b=arrow In net income__ | $2,600
```

Now go back, and say that in Year 2, Koala sells [ti1] only half of its shares. [o1] It sells 500 at [o1b] $37 each. [o2] It keeps the other 500, and at the end of the year, they're worth [o2b] $35 each. [hal] Take each half by itself. [x1] Both [ti4] start at $34 a share, or $17,000. [x2] The half that it sold brought in [x2b] $18,500, [x4] so that's a gain of [x4b] $1,500. [x3] The half that it kept is worth [x3b] $17,500. That's a gain, too, [x4c] $500. [hen] Each half has [ti2] its own entry. [y1] For the sale, debit [y1b] cash, [y2] take $17,000 off the books, [y3] and credit [y3b] the gain. [y4] For the shares it kept, debit [y4b] the investment for $500, [y5] and credit [y5b] an unrealized gain. [inc] Then [ti3] add the dividends. [i1] There's $1,500 from [i1b] the shares it sold, [i2] and $500 from [i2b] the shares it kept. [i3] And say that Honeycomb paid $600 of dividends. That's [i3b] income, too. [i4] In all, net income gets [i4b] $2,600.

## When there is no price (private)

```screen
# Nobody __@ti1 posts a price__ for Burrow Labs
[left 38]
image no-price 1:1 w=490
[right]
list plain
- @p1 Koala Co. pays __@p1b $20,000__ // for 1,000 shares
- @p2 A year later, what are they worth? // __@p2b=yellow Nobody can look it up__
--- @alt
# So it can choose __@ti2 the measurement alternative__
cards h=230
- @a1 ![cash] __@a1b* Cost__ ;; What it paid
- @a2 ![handshake] __@a2b* Plus or minus__ ;; Price changes // that it can see
- @a3 ![share-drop] __@a3b* Less impairment__ ;; If the stock // has gone bad
text @a4 It chooses this __@a4b for each investment__, one at a time
--- @yr1
# In Year 1, __@ti3 nothing happens__
[left 40]
image telescope 3:2 w=560
[right]
table Burrow Labs stock | Year 1
- @r1 Did any shares change hands? | No
- @r2 Does anything look wrong? | No
- @r3 (total) On the books, December 31 | ((@r3b $20,000))
text @r4 It __@r4b=yellow does not guess__ a new value
```

Burrow Labs is harder. [p1] Koala pays [p1b] $20,000 for 1,000 shares. [p2] A year later, what are they worth? [ti1] [p2b] Nobody can look that up. [alt] So for a stock like this, Koala can choose [ti2] the measurement alternative. It has three parts. [a1] Start with [a1b] cost. [a2] Go [a2b] up or down with any price changes that Koala can see. [a3] And take off [a3b] impairment, if the stock has gone bad. [a4] Koala makes this choice [a4b] for each investment, so one private stock can use it, and another can be at fair value. [yr1] In Year 1, [ti3] nothing happens. [r1] No Burrow shares change hands, [r2] and nothing looks wrong. [r3] So the stock stays at [r3b] $20,000. [r4] Koala [r4b] doesn't guess a new value. It waits until there's something to see.

## Which prices count (evidence)

```screen
# In Year 2, __@ti1 a new investor__ buys in
[left 38]
image robot-round 1:1 w=500 | @n1 An investor | @n2 Burrow Labs
[right]
list plain
- @n3 It pays __@n3b $32 a share__
- @n4 They are __@n4b* the same kind of shares__ // that Koala Co. has
- @n5 It is __@n5b* an orderly sale__: nobody was forced
--- @ent
# Now there is __@ti2 a price to use__
journal Year 2: 1,000 shares, from $20 to $32
- @e1 Dr __@e1b Investment in Burrow Labs__ | 12,000
- @e2 Cr __@e2b* Unrealized holding gain (net income)__ | 12,000
text @e3 The stock is now at __@e3b* $32,000__
--- @dwn
# The price __@ti4 can go down__, too
table If the new shares sell at | Net income | On the books
- @g1 $32 a share | ((@g1b=black $12,000)) | $32,000
- @g2 $17 a share | ((@g2b ($3,000))) | ((@g2c=black $17,000))
--- @use
# What if the shares __@ti3 are not the same__?
[left 38]
image unequal-shares 1:1 w=480
[right]
list plain
- @u1 __@u1b* Similar shares__ count, too
- @u5 They must be __@u5b* the same company's__
- @u6 It must be an __@u6b orderly sale__
--- @not
# Three prices __@ti5 that do not count__
cards h=250
- @u2 ![quick-sale] __@u2b=yellow A rushed sale__ ;; By an owner who // needs cash today
- @u3 ![other-robot] __@u3b=yellow Another company__ ;; Even if it // makes robots, too
- @u4 ![self-appraisal] __@u4b=yellow Its own estimate__ ;; Koala Co. thinks // $40 is about right
text @u7 With a guess, a company could __@u7b raise its own income__
--- @amz
# Amazon waited, and then __@ti6 there was a price__
logo amazon
columns h=380 $
- @am1 2023 | ((@am1b=black 40))
- @am2 2024 | ((@am2b=black 49))
- @am3 2025 | ((@am3b 7700))
text @am4 Most of it came from __@am4b* one private company__ in artificial intelligence (AI)
small Price increases on its private stock, in millions, rounded, from Amazon's Form 10-K for 2025
```

In Year 2, something does happen. Burrow Labs sells new shares to [ti1] [n1] a new investor. [n2] Burrow gets [n3] [n3b] $32 for each one. [n4] They're [n4b] the same kind of shares that Koala has, [n5] and it's [n5b] an orderly sale, so nobody was forced. [ent] That gives Koala [ti2] a price to use. Its 1,000 shares go from $20 each to $32. [e1] Debit [e1b] the investment for $12,000, [e2] and credit [e2b] a gain, in net income. [e3] So now the stock is at [e3b] $32,000. [dwn] It works [ti4] the other way, too. [g1] At $32 a share, there's [g1b] a gain. [g2] But if those new shares sold for only $17, Koala would have a loss of [g2b] $3,000, and the stock would be at [g2c] $17,000. [use] What if the new shares [ti3] aren't quite the same as Koala's? [u1] If they're [u1b] similar, they count, too. [u5] But they have to be [u5b] the same company's shares, [u6] in [u6b] an orderly sale. [not] So here are three prices [ti5] that don't count. [u2] One is from [u2b] a rushed sale, by an owner who needs cash today. That isn't orderly. [u3] One is from [u3b] another company, even if it makes robots, too. [u4] And one is Koala's [u4b] own estimate. There has to be a sale that it can see. [u7] If a guess were enough, a company could [u7b] raise its own income any time it wanted. [amz] Here's how that looks in real life. Amazon uses this method for its private stock. [am1] In 2023, the price increases that it could see added only [am1b] $40 million to its income. [am2] In 2024, it was [am2b] $49 million. [am3] Then, in 2025, it was [am3b] $7,700 million, and that's $7.7 billion. [am4] Most of that came from [am4b] one private AI company. For two years, there was very little to see, and then [ti6] there was a price.

## When the stock goes bad (impair)

```screen
# In Year 3, the robot __@ti1 crushes the berries__
[left 38]
image robot-crush 1:1 w=500
[right]
list plain
- @f1 Burrow Labs loses __@f1b its biggest customer__
- @f2 Koala Co. must ask at each // balance sheet date: __@f2b* is it impaired?__
- @f3 It looks for __@f3b signs__ first, not for a number
--- @wrt
# Now it needs __@ti2 the fair value__
table Burrow Labs stock, December 31, Year 3 |
- @g1 On the books | $32,000
- @g2 Less: __@g2b fair value__ | (14,000)
- @g3 (total) Impairment loss, in net income | ((@g3b $18,000))
--- @imp
# The stock __@ti3 is written down__
journal December 31, Year 3
- @d1 Dr __@d1b* Impairment loss__ | 18,000
- @d2 Cr __@d2b Investment in Burrow Labs__ | 18,000
text @d3 The stock is now at __@d3b* $14,000__
--- @stp
# It moves only __@ti4 when something happens__
chart h=520 x=0..4 y=0..40000:10000 $ xt="0 Bought, 1 Year 1, 2 Year 2, 3 Year 3"
- line green 0,20000 1.5,20000 1.5,32000 3,32000 3,14000 3.9,14000 dur=3
- (hl@v1b) @v1 note 0.4,24000 ;; Cost, $20,000
- (hl@v2b) @v2 note 1.85,36000 ;; New shares, $32,000
- (hl@v3b) @v3 note 3.1,9500 ;; Impaired, $14,000
```

Then things go wrong. In Year 3, the robot starts to [ti1] crush the berries, [f1] and Burrow Labs loses [f1b] its biggest customer. [f2] At each balance sheet date, Koala has to ask [f2b] whether the stock is impaired. [f3] It doesn't need a number for that. It looks for [f3b] signs, and losing your biggest customer is a clear one. [wrt] If the answer is yes, [ti2] then it does need a number. [g1] The stock is on the books at $32,000. [g2] Koala works out its [g2b] fair value, $14,000. [g3] The rest is a loss of [g3b] $18,000. [imp] So [ti3] write it down. [d1] Debit [d1b] an impairment loss for $18,000, and that goes in net income. [d2] Credit [d2b] the investment for the same amount. [d3] Now the stock is at [d3b] $14,000. [stp] Look at all three years, and you can see how this works. [v1] The stock stayed at [v1b] cost, $20,000, for more than a year. [v2] Then [v2b] new shares were sold, and it went up to $32,000. [v3] And then it was [v3b] impaired, and it went down to $14,000. In between, it didn't move at all. It moves only [ti4] when something happens.

## The two side by side (side)

```screen
# Two stocks, and __@ti1 both in net income__
buckets h=190
- @s1 ![market-stall] Honeycomb Foods ;; Has a price
  - @s2 On the books at __@s2b* fair value__
  - @s3 Changes at every year-end
  - @s4 All of it in __@s4b net income__
- @s1c ![berry-robot] Burrow Labs ;; Has no price
  - @s2c On the books at __@s2d* cost, adjusted__
  - @s3c Changes when there is a reason
  - @s4 All of it in __@s4c net income__
--- @sta
# Here is __@ti3 Koala Co.'s Year 2__
statement Koala Co. ;; Its two stocks | Year 2
- (label) Balance sheet, December 31 |
- @p1 > __@p1b Honeycomb Foods stock, at fair value__ | $17,500
- @p2 > __@p2b Burrow Labs stock, at cost, adjusted__ | 32,000
- (label) Income statement |
- @p3 > __@p3b Gain on the shares it sold__ | $1,500
- @p4 > __@p4b* Unrealized gains__, $500 and $12,000 | 12,500
- @p5 > __@p5b Dividend income__ | 600
--- @mis
# Three mistakes __@ti2 that sound right__
list plain
- (x@z1b) @z1 The change in a stock's value __@z1c=yellow goes in OCI__
- (x@z2b) @z2 The gain on a sale __@z2c=yellow counts from cost__
- (x@z3b) @z3 The measurement alternative goes up to __@z3c=yellow a model's price__
```

Put them side by side. [s1] Honeycomb has a price, [s1c] and Burrow doesn't. [s2] So Honeycomb is at [s2b] fair value, [s2c] and Burrow is at [s2d] cost, adjusted. [s3] Honeycomb changes at every year-end, [s3c] and Burrow changes when there's a reason to. [s4] But the changes [ti1] go in the same place, and that's [s4b] net income [s4c] for both. [sta] So here's [ti3] Koala's Year 2, with both. [p1] The balance sheet has [p1b] the 500 Honeycomb shares it kept, at $17,500, [p2] and [p2b] the Burrow stock, at $32,000. [p3] The income statement has [p3b] $1,500 from the sale. [p4] The [p4b] unrealized gains are $500 from Honeycomb, and $12,000 from Burrow. [p5] And there's [p5b] $600 of dividends. [mis] And here are three mistakes [ti2] that sound right. [z1] The first is to say that a stock's gain [z1c] goes in OCI. [z1b] It doesn't. That's for bonds. [z2] The second is to say that the gain on a sale [z2c] counts from cost. [z2b] No, it counts from the last value on the books. [z3] And the third is to say that the measurement alternative goes up to [z3c] a price from a model. [z3b] It doesn't, because a model isn't a sale.

## The whole thing on one screen (recap)

```screen
# Small stakes, in short
recap
- @r1 :chart-line: A price to look up | @r1b __@y1* Fair value__, in net income
- @r2 :hand-coins: A sale | @r2b Count from __@y2* the last value__
- @r3 :coins: Dividends | @r3b __@y3* Income__
- @r4 :lock: No price to look up | @r4b __@y4* Cost__, plus or minus what it can see
- @r5 :handshake: A price that counts | @r5b __@y5* Same company__, orderly sale
- @r6 :triangle-alert: Impaired | @r6b Down to __@y6* fair value__
```

Here's all of it on one screen. [r1] If there's a price to look up, [r1b] it's [y1] fair value, in net income. [r2] When you sell, [r2b] count from [y2] the last value. [r3] Dividends [r3b] are [y3] income. [r4] If there's no price, [r4b] a company can use [y4] cost, plus or minus the price changes it can see. [r5] Those have to come from [r5b] [y5] the same company, in an orderly sale. [r6] And if the stock is impaired, [r6b] write it down to [y6] fair value.

## Where to go next (outro)

[links] So when a company like Berkshire reports a huge gain or a huge loss, look at how much of it is just the price of its stocks. [next] In the next video, the stake gets bigger, and the price stops mattering. We'll use the equity method.
