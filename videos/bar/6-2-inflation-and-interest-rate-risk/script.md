---
number: 6.2
title: What a point // of inflation costs
subtitle: It depends on which side of the loan you are on
bear: balloons
voice: Tegan
spoken: shine
---

## Nobody sent a bill (hook)

```screen
# __@ti1* Inflation__: prices go up everywhere
[left 38]
image price-basket 1:1 w=450
[right]
big @a1 When people expect more of it, // __@a2 interest rates go up__, too
text @a3 What do the two of them __@a4 cost a company__?
--- @news
# Inflation will be __@b1=yellow 4%__, and not 3%
[left 38]
image newspaper 1:1 w=450
[right]
table What Polar Inc. has | One point later
- @c1 Bonds that it owns | <Worth about // __@c1b=yellow $50,000 less__
- @c2 A loan that it owes | <__@c2b Easier__ to pay back
```

Inflation is when [ti1] prices go up across the whole economy. [a1] And when people expect more of it, [a2] interest rates go up, too. [a3] So what do the two of them [a4] cost a company? [news] Take Polar Inc. Its treasurer opens the paper one morning, and it says that inflation is going to be [b1] 4% a year, and not 3%. Nobody sent Polar a bill. [c1] But the bonds that it owns are worth about [c1b] $50,000 less than they were yesterday. [c2] And the loan that it owes just got a little [c2b] easier to pay back. One point of inflation did both of those things. [title] In this video, we'll see [dollar] how a dollar shrinks, and [fisher] what a bond really earns. Then, [owes] who gains from inflation, and [budget] what it does to next year's costs. After that, we'll find that $50,000. We'll see [why] why the bond falls, [duration] how far it falls, and [longer] which bonds fall more.

## A dollar that shrinks (dollar)

```screen
# At 4% inflation, $100 __@ti1=yellow buys less every year__
columns h=400 $
- @now Today | 100
- @y1 Year 1 | 96
- @y2 Year 2 | 92
- @y3 green Year 3 | 89
--- @two
# Every amount has __@ti2 two sizes__
[left 38]
image melting-banknotes 1:1 w=460
[right]
list plain
- @nom __@nom2* Nominal__ ;; The number that is printed on it
- @real __@real2* Real__ ;; What it can __@real3 buy__
--- @idx
# To get the real price, __@ti3 divide by the price index__
[left 38]
image sleeping-bags 1:1 w=440
[right]
table A sleeping bag | Last year | This year
- @i1 Price | @i1 $100 | @i1b __@i1c $104__
- @i2 Price index | @i2 ÷ 1.00 | @i2b ÷ __@i2c 1.04__
- (total) @i3 Real price | @i3 $100 | @i3b ((@i3c $100))
--- @cpi
# Three indexes measure it
cards h=230
- @p1 ![price-basket] Consumer Price Index ;; What __@p1b shoppers__ pay
- @p2 ![factory] Producer Price Index ;; What __@p2b producers__ charge
- @p3 ![whole-city-model] GDP deflator ;; __@p3b Everything__ that the economy makes
```

Put $100 in a drawer. [now] Today, it buys $100 of groceries. [y1] A year from now, prices are up 4%, and it buys [ti1] what $96 buys today. [y2] Then 92, [y3] then 89. And the bill in the drawer still says $100. [two] So every amount has [ti2] two sizes. [nom] The [nom2] nominal amount is the number that's printed on it. [real] The [real2] real amount is what it can [real3] buy. [idx] To go from one to the other, [ti3] divide by the price index. [i1] Say that a sleeping bag was $100 last year, [i1b] and it's [i1c] $104 now. [i2] Last year's index was 1, [i2b] and this year's is [i2c] 1.04, because prices are up 4%. [i3] So its real price was $100, [i3b] and it's [i3c] still $100. The sleeping bag didn't really get more expensive. Everything did. [cpi] You may see three different indexes. [p1] The Consumer Price Index follows what [p1b] shoppers pay. [p2] The Producer Price Index follows what [p2b] producers charge. [p3] And the {GDP|G D P} deflator is the broadest. It covers [p3b] everything that the economy makes.

## What a bond really earns (fisher)

```screen
# Inflation __@ti1=yellow takes its share__ of __@q1 the 6%__ first
stack max=6 With inflation at __@p0 3%__
- @p1 gray 3 3% ;; Inflation
- @r1 green 3 __@r1b 3%__ ;; Real return
stack max=6 With inflation at __@p3 4%__
- @p2 gray 4 4% ;; Inflation
- @r2 green 2 __@r2b* 2%__ ;; Real return
--- @quick
# The quick way: __@qu1 subtract__
[left 38]
image coin-jar 1:1 w=440
[right]
big @s1 Real rate ≈ // __@s1b* nominal rate - inflation__
list plain
- @s2 At 3%: 6% - 3% = __@s2b 3%__
- @s3 At 4%: 6% - 4% = __@s3b 2%__
--- @exa
# The exact way: __@ti2 divide__
[left 38]
image bond 1:1 w=440
[right]
table Polar Inc.'s 6% bond |
- @x1 It buys | $100
- @x2 A year later, it has | __@x2b $106__
- @x3 In today's dollars: // $106 ÷ __@x3b 1.04__ | @x4 __@x4b $101.92__
- (total) @x5 Real return | @x5 ((@x5b 1.92%))
text @x6 The __@x6b* Fisher equation__: 1.06 ÷ 1.04 - 1
```

Now do the same thing to an interest rate. Polar's bonds pay [q1] 6%. That's the nominal rate. Say that inflation is [p0] 3%. [p1] Then the first 3% that Polar earns [ti1] just keeps it even. [r1] Only [r1b] the other 3% makes it richer. That's its real return. [p3] Now make inflation 4%. [p2] It takes 4 of the 6, [r2] and there's only [r2b] 2% left. [quick] So most of the time, you can just [qu1] subtract. [s1] The real rate is about the [s1b] nominal rate, minus inflation. [s2] At 3% inflation, Polar really earns [s2b] 3%. [s3] At 4%, it earns [s3b] 2%. One more point of inflation takes a point away from whoever owns the bond. [exa] If a question wants the exact rate, [ti2] divide. [x1] Put $100 in the bond. [x2] A year later, you have [x2b] $106. [x3] But those are next year's dollars. Divide by [x3b] 1.04, [x4] and they buy what [x4b] $101.92 buys today. [x5] So you're really ahead by [x5b] 1.92%. [x6] That's called [x6b] the Fisher equation. 1.06, divided by 1.04, minus 1.

## Who gains from inflation (owes)

```screen
# So who wins? __@ti1* Whoever owes the money__
[left 38]
image loan 1:1 w=440
[right]
table Polar Inc.'s loan | A year
- @a1 Its interest rate, which is fixed | __@a1b 5%__
- @a2 Inflation | __@a2b -4%__
- (total) @a3 What the loan really costs | ((@a3b 1%))
--- @items
# Which items are __@ti2 fixed in dollars__?
buckets h=180
- @mon ![melting-banknotes] __@mon2* Monetary__ ;; A fixed number of dollars
  - @m1 Cash and receivables
  - @m2 Bonds that it owns
  - @m3 Payables, and most debt
- @non ![warehouse] __@non2* Nonmonetary__ ;; The price goes up with the rest
  - @n1 Inventory
  - @n2 Equipment and land
--- @net
# Polar Inc. __@ti3 owes more than it is owed__
stack max=2500000 Its loan: __@lo2 $2,500,000__
- @lo gray 1000000 $1,000,000 ;; Matched by the bonds
- @ne green 1500000 __@ne2* $1,500,000__ ;; What it owes beyond that
stack max=2500000 Its bonds
- @bo gray 1000000 __@bo2 $1,000,000__
--- @gain
# It gains because its __@ti4 debt gets lighter__
[left 38]
image payback-hole 1:1 w=440
[right]
table A year of inflation at 4% |
- @g1 Net monetary liabilities | __@g1b $1,500,000__
- @g2 Inflation | __@g2b × 4%__
- (total) @g3 Gain in purchasing power | ((@g3b $60,000))
text @g4 __@g4b=yellow Not in the financial statements__: // GAAP uses nominal dollars
--- @defl
# Falling prices __@ti5 turn it around__
[left 38]
image building-with-its-debt 1:1 w=450
[right]
big @o1 __@o1b* Deflation__
list plain
- @o2 Debt gets __@o2b=yellow harder to repay__
- @o3 Buyers __@o3b wait__ for lower prices
- @o4 So companies __@o4b sell less__
```

So who wins? [ti1] Whoever is on the other side of the loan. If you owe money at a fixed rate, you'll pay it back with dollars that buy less. [a1] Polar borrowed at [a1b] 5%. [a2] Take away [a2b] 4% of inflation, [a3] and the loan really costs it about [a3b] 1%. [items] Now look at the whole balance sheet, and ask which items are [ti2] fixed in dollars. [mon] Those are [mon2] monetary items. [m1] Cash and receivables. [m2] The bonds that it owns. [m3] And on the other side, its payables and most of its debt. [non] The rest is [non2] nonmonetary. [n1] When prices go up, the price of its inventory goes up with them, [n2] and so does its land. Inflation doesn't eat those in the same way. [net] So compare the two sides. Say that Polar has just two monetary items. [lo2] It owes a loan of $2,500,000, [bo] and it owns [bo2] $1,000,000 of bonds. [lo] The first $1,000,000 cancels out. [ne] So [ti3] it owes [ne2] $1,500,000 more than it's owed. [gain] [g1] That's called its net monetary liabilities, [g1b] $1,500,000. [g2] At [g2b] 4% inflation, [ti4] that debt gets lighter, [g3] and Polar gains about [g3b] $60,000 of purchasing power in a year. A company that's owed more than it owes would lose. [g4] And you won't find this gain [g4b] in the financial statements. GAAP uses nominal dollars. [defl] What if prices fall? [o1] That's called [o1b] deflation, and it [ti5] turns everything around. [o2] Now debt gets [o2b] harder to repay, because the dollars that you owe buy more. [o3] And buyers [o3b] wait, because they expect lower prices. [o4] So companies [o4b] sell less.

## Costs that keep going up (budget)

```screen
# A repair contract goes up __@ti1 with inflation__
[left 32]
image maintenance-cart 1:1 w=400
[right]
table | At 3%: __@t1z × 1.03__ | At 4%: __@t1y × 1.04__
- @t0 Today | @t0 __@t0b $200,000__ | @t0 $200,000
- @t1 Year 1 | @t1 206,000 | @t1b 208,000
- @t2 Year 2 | @t2 212,180 | @t2b 216,320
- (total) @t3 Year 3 | @t3 ((@t3b=black 218,545)) | @t3c ((@t3d 224,973))
text @t4 Guess too low, and __@t4b=yellow the cost runs over__
--- @trap
# Three years at 4% is __@ti2=yellow not 12%__
table Increase in | 4% of $200,000 | 4% of the new price
- @u1 Year 1 | @u1b $8,000 | @u1c $8,000
- @u2 Year 2 | @u1b 8,000 | @u2c __@u2d 8,320__
- @u3 Year 3 | @u1b 8,000 | @u3c __@u3d 8,653__
- (total) @u4 In all | @u4b __@u4c=yellow $24,000__ | @u5 ((@u5b $24,973))
--- @inv
# Rising prices __@ti3 change the profit__, too
buckets h=180
- @v1 ![warehouse] __@v1b FIFO__ ;; First in, first out
  - @v2 The old, __@v2b cheaper units__ are sold first
  - @v3 So the profit and the tax are __@v3b higher__
- @w1 ![inventory-buildup] __@w1b LIFO__ ;; Last in, first out
  - @w2 The new, __@w2b dearer units__ are sold first
  - @w3 So the profit and the tax are __@w3b lower__
```

Inflation gets into the budget, too. [t0] Polar pays [t0b] $200,000 a year to have its machines repaired, and that price goes up [ti1] with inflation. What will it pay in three years? [t1] At 3%, multiply by [t1z] 1.03, [t1b] and at 4%, by [t1y] 1.04. [t2] Then do it again, [t2b] [t3] and again. At 3%, it comes to [t3b] $218,545. [t3c] At 4%, it's [t3d] $224,973. [t4] So if the budget has inflation too low, [t4b] the cost runs over. [trap] And don't take a shortcut here. Three years at 4% is [ti2] not 12%. [u1] [u1b] If you took 4% of today's price every year, that would be $8,000, three times. [u4] [u4b] In all, [u4c] $24,000. [u1c] But only the first increase is $8,000. [u2] [u2c] The second one is 4% of a higher price, so it's [u2d] $8,320. [u3] [u3c] And the third one is [u3d] $8,653. [u5] So it really goes up by [u5b] $24,973. [inv] Rising prices [ti3] change a company's profit, too. [v1] Under [v1b] FIFO, [v2] the old, [v2b] cheaper units count as sold first. So the cost of goods sold is low, [v3] and the profit is [v3b] higher. So is the tax. [w1] Under [w1b] LIFO, [w2] the new, [w2b] dearer units count as sold first. So the cost is high, [w3] and the profit and the tax are [w3b] lower.

## Why the bond falls (why)

```screen
# Buyers now want __@ti1 7%__
stack max=7 Polar Inc.'s bonds pay 6%
- @old gray 3 3% ;; Inflation that everybody expected
- @old2 green 3 __@old2b 3%__ ;; Real return
stack max=7 A new bond has to pay __@nw2 7%__
- @inf gray 4 __@inf2=yellow 4%__ ;; Inflation that they expect now
- @rl green 3 __@rl2 3%__ ;; The same real return
--- @cut
# The payments can't change, so __@ti2* the price has to__
[left 38]
image price-haggle 1:1 w=450
[right]
list plain
- @k1 A new bond pays __@k1b 7%__
- @k2 Polar Inc.'s bonds still pay __@k2b=yellow 6%__
- @k3 So nobody pays __@k3b full price__ for them
--- @see
# A seesaw: __@ti3 rates go up, prices go down__
svg h=440
<g data-at="up!" data-fx="fade"><path d="M240 318L1340 142" stroke="var(--text)" stroke-width="14" stroke-linecap="round" /><text x="1340" y="90" text-anchor="middle" font-weight="500">Interest rates</text><text x="240" y="390" text-anchor="middle" font-weight="500" class="green">Bond prices</text></g>
<path d="M790 240L860 400H720Z" fill="var(--green)" />
```

Now, back to Polar's bonds. Why would they lose value overnight? They pay 6%. [old] When everybody expected 3% inflation, that was fair. [old2] It left [old2b] a real return of 3%. [inf] But now people expect [inf2] 4%, [rl] and they [rl2] still want their 3% on top of it. [nw2] So a new bond has to [ti1] pay 7%. [cut] Now put the two side by side. [k1] You could buy a new bond, and get [k1b] 7%. [k2] Polar's bonds [k2b] still pay 6. [k3] So nobody's going to give Polar [k3b] full price for them. And since the payments can't change, [ti2] the price has to. [see] Think of a seesaw. [up] When [ti3] interest rates go up, bond prices go down. And when rates go down, prices go up.

## How far it falls (duration)

```screen
# __@ti1* Duration__ is the average __@w0 wait__ for the money
svg h=570
<column x="60" y="410" width="140" height="20" class="gray" data-at="early+0.0" />
<text class="ax" data-at="early" data-fx="fade" x="130" y="388" text-anchor="middle">Year 1</text>
<column x="320" y="411" width="140" height="19" class="gray" data-at="early+0.1" />
<text class="ax" data-at="early" data-fx="fade" x="390" y="389" text-anchor="middle">Year 2</text>
<column x="580" y="412" width="140" height="18" class="gray" data-at="early+0.3" />
<text class="ax" data-at="early" data-fx="fade" x="650" y="390" text-anchor="middle">Year 3</text>
<column x="840" y="413" width="140" height="17" class="gray" data-at="early+0.4" />
<text class="ax" data-at="early" data-fx="fade" x="910" y="391" text-anchor="middle">Year 4</text>
<column x="1100" y="414" width="140" height="16" class="gray" data-at="early+0.6" />
<text class="ax" data-at="early" data-fx="fade" x="1170" y="392" text-anchor="middle">Year 5</text>
<column x="1360" y="161" width="140" height="269" class="dark" data-at="last" />
<text class="ax" data-at="last" data-fx="fade" x="1430" y="139" text-anchor="middle">Year 6</text>
<path d="M20 432H1560" stroke="var(--text)" stroke-width="4" />
<text data-at="early" data-fx="fade" x="650" y="320" text-anchor="middle" font-weight="500">Interest, each year</text>
<text data-at="last" data-fx="fade" x="1430" y="87" text-anchor="middle" font-weight="500">The principal</text>
<g data-at="bal!" data-fx="fade"><path d="M1225 438L1269 514H1181Z" fill="var(--green)" /></g>
<text data-at="bal!" data-fx="fade" x="1225" y="564" text-anchor="middle" font-weight="500">It balances here</text>
--- @calc
# It also says __@ti2 how far the price moves__
[left 58]
chart h=580 x=4..8 y=900000..1100000:50000 $ xt="4 4%, 5 5%, 6 6%, 7 7%, 8 8%" right=40
- @ln line dark 4,1100000 8,900000 at=4.5,1092000 ;; Bond price
- @d1 dot dark 6,1000000 at=6.1,1012000 ;; Yesterday
- @d2 dot green 7,950000 at=7.1,962000 ;; Today
[right]
table The drop |
- @e1 Duration | __@e1b 5__
- @e2 Rates go up | __@e2b × 1%__
- @e3 The price falls | __@e3b 5%__
- (total) @e4 On $1,000,000 | ((@e4b $50,000))
text @e5 Strictly, use // __@e5b modified duration__
--- @half
# Now try __@ti3 half a point__
[left 38]
image seesaw 1:1 w=440
[right]
table Rates go up by half a point |
- @h0 Price of the bonds | __@h0b $1,000,000__
- @h1 Duration | × __@h1b 5__
- @h2 Change in the rate | × __@h2b 0.005__
- (total) @h3 The price falls by | @h3 ((@h3b $25,000))
text @h4 Half a point is __@h4b* 0.005__, // __@h4c=yellow not 0.05__
```

How far does it fall? That depends on how long you have to [w0] wait for your money. Here are the payments on Polar's bonds. [early] A little interest every year, [last] and then the principal at the end of Year 6. Size each one by what it's worth today, and put them all on a board. [bal] It would balance just past Year 5. That's the bond's [ti1] duration. It's the average wait, and we'll call it 5. [calc] Duration also tells you [ti2] how far the price moves. [ln] Here's the seesaw again, as a line. [d1] At 6%, the bonds were worth $1,000,000. [e1] The duration is [e1b] 5. [e2] Rates go up [e2b] 1 point. [e3] So the price falls by about [e3b] 5%. [e4] And 5% of $1,000,000 is [e4b] $50,000. [d2] There it is. [e5] Strictly, the formula uses [e5b] modified duration, which is a little shorter. But a question usually gives you one number, so use that. [half] What if rates go up by only [ti3] half a point? [h0] Take the price, [h0b] $1,000,000. [h1] Multiply by the duration, [h1b] 5, [h2] and by the change in the rate, [h2b] 0.005. [h3] The bonds lose [h3b] $25,000. [h4] And watch the decimal here. Half a point is [h4b] 0.005. If you type in [h4c] 0.05, your answer is ten times too big.

## Which bonds fall more (longer)

```screen
# __@ti1 A longer wait__ means a bigger drop
table The wait is longer with | Why?
- @l1 A __@l1b longer maturity__ | @l2 The principal comes later
- @l3 A __@l3b lower coupon__ | @l4 Less money comes early
- @l5 A __@l5b lower yield__ | @l6 The late money __@l6b is worth more__ today
--- @zero
# Two bonds, and both are due __@ti2 in 10 years__
buckets h=200
- @z1 ![zero-coupon-wait] __@z1b Zero-coupon bond__ ;; Pays nothing until the end
  - @z2 Its duration is __@z2b* 10 years__
- @z3 ![bond] __@z3b An 8% bond__ ;; Pays interest every year
  - @z4 Its duration is __@z4b about 7.5 years__
--- @less
# How Polar Inc. can __@ti3* lower the risk__
[left 38]
image hourglass 1:1 w=440
[right]
list plain
- @s1 Own __@s1b shorter bonds__ ;; A duration of 2: half a point costs __@s1c $10,000__
- @s2 Or __@s2b hedge__ ;; For example, with an interest rate swap
```

So [ti1] the longer the wait, the bigger the drop. Three things make the wait longer. [l1] The first is [l1b] a longer maturity, [l2] because the principal comes later. [l3] Next, [l3b] a lower coupon, which means less interest every year. [l4] Less of your money comes early. [l5] And last, [l5b] a lower yield. [l6] When rates are low, money that comes late [l6b] is worth more today, so it counts for more in the average. [zero] Here are two bonds, and both are due [ti2] in 10 years. [z1] The first one is [z1b] a zero-coupon bond. It pays nothing until the end. [z2] So you wait [z2b] the whole 10 years, and that's its duration. [z3] The other one [z3b] pays 8% every year. [z4] Some of your money comes early, so its duration is only [z4b] about 7 and a half. If rates go up, the zero-coupon bond falls more. [less] What if Polar's treasurer [ti3] doesn't like this risk? [s1] It can own [s1b] shorter bonds. With a duration of 2, half a point would cost it only [s1c] $10,000. [s2] Or it can [s2b] hedge, for example with an interest rate swap.

## Who wins and who loses (recap)

```screen
# When inflation goes up __@ti1 a point__
recap
- @r1 :banknote: Cash and receivables | @r1b Buy __@r1c* about 1% less__
- @r2 :file-text: Debt at a fixed rate | @r2b __@r2c* Easier__ for the borrower
- @r3 :calendar: Future costs | @r3b __@r3c* Compound__ at the higher rate
- @r4 :warehouse: Inventory and land | @r4b Their prices __@r4c* go up__, too
- @r5 :trending-down: Bonds that you own | @r5b Fall by __@r5c* duration × 1%__
```

So, what does [ti1] a point of inflation cost? [r1] If you're holding cash, or somebody owes you money, [r1b] it buys [r1c] about 1% less. [r2] If you owe money at a fixed rate, [r2b] it gets [r2c] easier to pay back. [r3] The costs in your budget go up, [r3b] and they [r3c] compound. [r4] Inventory and land mostly keep up, [r4b] because their prices [r4c] go up, too. [r5] And if you own bonds, and everybody expects that extra point, [r5b] they fall by about [r5c] the duration, times 1%.

## Where to go next (outro)

[links] So the next time that you hear an inflation number, ask who's owed money, and who owes it. [next] In the next video, we'll be the ones who owe the money, at a rate that can go up, and we'll look at three ways to protect ourselves. [date] Keep at it.
