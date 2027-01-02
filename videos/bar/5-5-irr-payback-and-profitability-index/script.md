---
number: 5.5
title: IRR, payback, and // the profitability index: // when rankings disagree
subtitle: The higher rate, or the bigger pile of money
bear: trophy
voice: Tegan
spoken: shine
---

## Two good ideas, one budget (hook)

```screen
# Four ways to __@ti1 rank a project__
table Measure | The question that it answers
- @a1 __@a1b Net present value__ | @a1 How much value does it add?
- @a2 __@a2b Internal rate of return (IRR)__ | @a2 What rate does it earn?
- @a3 __@a3b Payback__ | @a3 How soon is the cost back?
- @a4 __@a4b Profitability index__ | @a4 How much value for each dollar?
text @a5 Most of the time, they agree. __@a6=yellow Sometimes, they don't.__
--- @tw
# Panda Industries has money for __@ti2 only one__
[left 26]
image coffeetruck 1:1 w=340
image harvest 1:1 w=340
[right]
table Each costs $100,000 | Coffee truck | Orchard
- @t1 Rate earned | @t1 __@t1b 18%__ | @o1 __@o1b 16%__
- @t2 Payback | @t2 __@t2b 1.5 years__ | @o2 __@o2b 2.6 years__
- @t3 Value added | @t3 __@t3b $10,000__ | @o3 __@o3b* $15,000__
```

When a company has more good ideas than money, it has to [ti1] rank them. There are four common ways to do that. [a1] [a1b] Net present value says how much value a project adds. [a2] The internal rate of return, [a2b] or IRR, says what rate it earns. [a3] [a3b] Payback says how soon the cost comes back. [a4] And [a4b] the profitability index says how much value you get for each dollar. [a5] Most of the time, they agree. [a6] Sometimes, they don't. [tw] Panda Industries has two ideas, and $100,000 to spend on [ti2] only one of them. The first is a coffee truck. [t1] It earns [t1b] 18% a year, [t2] and it pays for itself in [t2b] a year and a half. The second is an apple orchard. [o1] It earns [o1b] 16%, [o2] and it takes [o2b] more than two and a half years. So the truck wins, doesn't it? [t3] But look at the value. The truck adds [t3b] $10,000, [o3] and the orchard adds [o3b] $15,000. [title] In this video, we'll see [irr cross] how the same two projects can come out in a different order, [why] and which number to believe. [payback book] Then we'll work out the others, [pi] and see how to split a tight budget. [lives] Last, we'll compare two projects that don't last equally long.

## Same cost, different timing (cash)

```screen
# The truck pays early, and __@ti1 the orchard pays late__
columns h=440 $
- (legend) gray Coffee truck
- (legend) green Orchard
- @y1 (hl@y1b) Year 1 | 88000 | 11000
- @y2 Year 2 | 24200 | 24200
- @y3 (hl@y3b) Year 3 | 13310 | 113135
text @n Each one costs __@n1 $100,000__ today, and has to earn __@n2 10%__
--- @nv
# At 10%, __@ti2* the orchard adds more__
table Worth today, at 10% | Coffee truck | Orchard
- @v1 Year 1 | $80,000 | $10,000
- @v2 Year 2 | 20,000 | 20,000
- @v3 Year 3 | 10,000 | 85,000
- (sum) @v4 All of the cash | __@v4b $110,000__ | __@v4c $115,000__
- @v5 Cost | (100,000) | (100,000)
- (total) @v6 Net present value | @v6 __@v6b $10,000__ | @v6 ((@v6c $15,000))
```

Let's see where the money comes from. [y1] In the first year, everybody wants to try the new truck, so it brings in [y1b] $88,000. The trees are still small, and they bring in 11,000. [y2] In Year 2, the two are the same. [y3] By Year 3, the crowd has moved on, but the orchard [y3b] is full of apples. So [ti1] the truck pays early, and the orchard pays late. The whole argument comes from that. [n] Each one costs [n1] $100,000 today, and that money costs Panda [n2] 10% a year. [nv] So bring the cash back to today, at 10%. [v1] The truck's first year is worth $80,000, and the orchard's is worth 10,000. [v2] Year 2 is worth 20,000 for both. [v3] And Year 3 is worth 10,000, against 85,000. [v4] That's [v4b] $110,000 for the truck, and [v4c] $115,000 for the orchard. [v5] Take away the cost, [v6] and you have [v6b] $10,000 and [v6c] $15,000. [ti2] So by net present value, it's the orchard.

## What a rate of return is (irr)

```screen
# The IRR is where __@ti1 the value hits zero__
[left 66]
chart h=600 x=0..20 y=-10..50:10 xt="0 0%, 5 5%, 10 10%, 15 15%, 20 20%"
- @ax hline gray 0
- @curve line gray 0,25.51 2,22.08 4,18.82 6,15.73 8,12.8 10,10 12,7.34 14,4.8 16,2.37 18,0.06 20,-2.16
- @ten (hl@ten) dot dark 10,10 at=10.4,16 ;; $10,000 at 10%
- @zero (hl@zero) dot green 18.05,0 at=13.6,-6 ;; IRR, 18%
[right]
text @ru1 Say yes if it is // __@ru2 above what // the money costs__
text @ru3 Here, 18% is // __@ru4* above 10%__
[full]
small @cs The truck's net present value, in thousands, by discount rate
--- @fa
# With equal cash every year, __@ti2 use the factors__
[left 50]
table __@f0 Another project__, for 4 years | Factor
- @f1 $100,000 ÷ $35,000 | @f1 ((@f2 2.857))
text @f6 So the IRR is __@f7* about 15%__
[right]
table Annuity factors, 4 years | Factor
- @f3 14% | 2.914
- @f4 (hl@f5) 15% | __@f5 2.855__
- @f3 16% | 2.798
```

So where does the truck's 18% come from? [curve] Here's its net present value, at different discount rates. [cs] The higher the rate, the less the future is worth, so the line goes down. [ten] At 10%, the truck adds $10,000. [ax] Keep going, and at some point, [ti1] the value hits zero. [zero] That's at about 18%, and that's the IRR. It's the rate at which the project just breaks even. [ru1] So the test is simple. Say yes if the IRR is [ru2] above the rate that the money costs. [ru3] [ru4] Here, it is. [fa] On the exam, you may get [ti2] a table of factors instead. Say that [f0] another project costs $100,000, and it pays $35,000 every year for four years. [f1] Divide the cost by one year's cash, and you get [f2] 2.857. [f3] Now look along the four-year row for the closest factor. [f4] [f5] It's 2.855, under 15%. [f6] So the IRR is [f7] about 15%.

## Put the orchard next to it (cross)

```screen
# The two lines __@ti1 cross at about 14%__
[left 66]
chart h=600 x=0..20 y=-10..50:10 xt="0 0%, 5 5%, 10 10%, 15 15%, 20 20%"
- hline gray 0
- @t (hl@t) line gray 0,25.51 2,22.08 4,18.82 6,15.73 8,12.8 10,10 12,7.34 14,4.8 16,2.37 18,0.06 20,-2.16 at=1.2,17.5 ;; Truck
- @o (hl@o) line green 0,48.34 2,40.65 4,33.53 6,26.91 8,20.74 10,15 12,9.64 14,4.63 16,-0.05 18,-4.44 20,-8.56 at=4,38 ;; Orchard
- @c dot dark 13.86,4.97
[right]
text @fr The big payment is // __@fr2 three years away__
text @hi A higher rate // __@hi2* hurts that the most__
[full]
small @t Net present value, in thousands, by discount rate
--- @cm
# So look at __@ti2* what the money costs__
table Net present value, if the money costs | Coffee truck | Orchard
- @ro1 16% | @ro1 __@ro1b $2,374__ | @ro1 ($52)
- @ro2 About 14% | @ro2 $5,000 | @ro2 $5,000
- @ro3 __@ro4* 10%, as it does here__ | @ro3 $10,000 | @ro3 ((@ro3b $15,000))
text @ro5 The IRR looks only at __@ro6=yellow the rate where the value is zero__
```

Now let's put the orchard on the same chart. [t] There's the truck again. [o] The orchard starts much higher, and it falls much faster. [fr] That's because its big payment is [fr2] three years away, [hi] and a higher rate takes the most off [hi2] money that's far away. [c] So the two lines [ti1] cross, at about 14%. [cm] What does that mean for Panda? [ro1] If its money cost 16%, [ro1b] the truck would be worth more. [ro2] At about 14%, they're the same. [ro3] And at [ro4] 10%, which is what Panda pays, [ro3b] the orchard is worth more. [ro5] The IRR looks at only one place, [ro6] where the value hits zero. Panda doesn't pay 18% for money, so that's the wrong place to compare them. [ti2] Look at what the money really costs.

## Where does the early money go? (why)

```screen
# What happens to __@ti1 the early money__?
text @i0 The coffee truck pays __@i0b $88,000__ after one year
table Each measure assumes | Early cash goes on earning
- @i1 IRR | @i1 __@i2=yellow 18%, the IRR itself__
- @i3 Net present value | @i3 __@i4 10%, what the money costs__
text @i5 Panda Industries has __@i6=yellow* no second coffee truck__ to put it in
--- @fv
# So by the end, __@ti2* the orchard has more__
table If early cash earns 10% | Coffee truck | Orchard
- @a Year 1 cash, two years later | @a1 $106,480 | @a2 $13,310
- @b Year 2 cash, one year later | @b1 26,620 | @b1 26,620
- @c Year 3 cash | @c1 13,310 | @c1 113,135
- (total) @d In the bank after Year 3 | @d1 __@d1 $146,410__ | @d2 ((@d2 $153,065))
--- @tr
# The IRR also __@ti3=yellow ignores size__
table At 10% | A small stand | A big store
- @s1 Cost today | @s1 $10,000 | @s1 $100,000
- @s2 Cash in a year | $15,000 | $120,000
- @s3 IRR | @s3 __@s3b=yellow 50%__ | @s3 __@s3c 20%__
- @s4 Net present value | @s4 __@s4b $3,636__ | @s4 ((@s4c $9,091))
--- @mn
# And some projects have __@ti4=yellow two IRRs__
table A small mine | Cash
- @h1 Today | ($100,000)
- @h2 Year 1 | $230,000
- @h3 Year 2, to __@h3b clean it up__ | (132,000)
- (total) @h4 IRR | @h4 __@h5=yellow* 10%, and 20%__
text @h6 When the rankings disagree, __@h7* follow net present value__
```

But 18% is still 18%. Shouldn't that count for something? Here's the catch. [i0] The truck gives back [i0b] $88,000 after one year, and Panda has to put [ti1] that money somewhere. [i1] The IRR assumes that it goes on earning [i2] 18%. [i3] Net present value assumes that it earns [i4] 10%. [i5] And Panda doesn't have [i6] a second coffee truck. So 10% is what it can really get. [fv] Let's see how that comes out. [a] After two more years, [a1] the truck's first payment has grown to about $106,000, [a2] and the orchard's to about 13,000. [b] The Year 2 money is the same for both. [b1] [c] And then comes the big harvest. [c1] [d] At the end of Year 3, the truck has left Panda with [d1] $146,000, and the orchard, [d2] $153,000. [ti2] The higher rate didn't make more money. [tr] The IRR can mislead you in two more ways. First, [ti3] it ignores size. [s1] A small stand costs $10,000, and a big store costs 100,000. [s2] A year later, they pay this much. [s3] The stand earns [s3b] 50%, and the store only [s3c] 20%. [s4] But the stand adds [s4b] $3,600, and the store adds [s4c] $9,000. [mn] Second, some projects have to pay again at the end. [h1] Say that a small mine costs $100,000. [h2] It brings in $230,000, [h3] and a year later, it has to be [h3b] cleaned up, for 132,000. [h4] That project has [ti4] two IRRs, [h5] 10% and 20%, and neither one tells you much. [h6] So when the rankings disagree, [h7] follow net present value.

## Payback only asks when (payback)

```screen
# Payback asks __@ti1 how soon the cost is back__
[left 30]
image payback-hole 1:1 w=400
[right]
table Coffee truck | Amount
- @p0 Cost | $100,000
- @p1 Cash in Year 1 | (88,000)
- (sum) @p2 Still to come | __@p2b $12,000__
- @p3 ÷ Cash in Year 2 | @p3 __@p3b $24,200__
- @p4 Part of Year 2 | @p4 __@p4b 0.5__
- (total) @p5 Payback: 1 year + 0.5 | @p5 ((@p5b 1.5 years))
--- @or
# The orchard takes __@ti4 a year longer__
[left 30]
image harvest 1:1 w=400
[right]
table Orchard | Amount
- @u0 Cost | $100,000
- @u1 Cash in Years 1 and 2 | (35,200)
- (sum) @u2 Still to come | __@u2b $64,800__
- @u3 ÷ Cash in Year 3 | @u3 __@u3b $113,135__
- @u4 Part of Year 3 | @u4 __@u4b 0.6__
- (total) @u5 Payback: 2 years + 0.6 | @u5 ((@u5b 2.6 years))
--- @di
# __@ti2 Discounted payback__ uses today's values
table Still to come back | Coffee truck | Orchard
- @q0 Today | $100,000 | $100,000
- @q1 After Year 1 | @q1 20,000 | @q1 90,000
- @q2 After Year 2 | @q2 __@q2b 0__ | @q2 __@q2c 70,000__
- @q3 After Year 3 | @q3 | @q3 Paid back
- (total) @q4 Discounted payback | @q4 __@q4b* 2.0 years__ | @q5 __@q5b* 2.8 years__
--- @mi
# Payback is good for __@ti5 a quick check__
[left 42]
image piggybank 1:1 w=440
[right]
text @m3 __@m4 A company short on cash__ // needs its money back soon
text @m7 The longer it takes, // __@m8 the more can go wrong__
--- @sp
# But it stops counting __@ti3=yellow too soon__
timeline 0..3 pad=0.2
- @m1 span row=1 gray 0..1.5 Truck: 1.5 years
- @m2 span row=2 green 0..2.57 Orchard: 2.6 years
- 0 Today
- 1 Year 1
- 2 Year 2
- @yy 3 Year 3
text @m5 It leaves out __@m6=yellow* every dollar after that day__
```

What about payback? It asks one question. [p0] [ti1] How soon do we get our $100,000 back? [p1] The truck brings in 88,000 in Year 1, [p2] so there's [p2b] $12,000 still to come. [p3] In Year 2, it brings in [p3b] 24,200, [p4] and 12,000 is [p4b] about half of that. [p5] So the payback is [p5b] one and a half years. [or] Do the same for the orchard. [u0] [u1] After two years, it has brought in 35,200, [u2] so there's [u2b] $64,800 still to come. [u3] Year 3 brings in [u3b] about 113,000, [u4] and it needs [u4b] about 0.6 of that. [u5] So that's [u5b] 2.6 years, [ti4] a year longer. [di] But that treats a dollar in Year 3 like a dollar today. [ti2] Discounted payback fixes that. [q0] It does the same count, with the values at 10%. [q1] After Year 1, there's 20,000 and 90,000 to go. [q2] After Year 2, the truck is [q2b] done, and the orchard has [q2c] 70,000 to go. [q3] Year 3 is worth 85,000. [q4] So the truck takes [q4b] two years, [q5] and the orchard takes [q5b] 2.8. [mi] Either way, payback is good for [ti5] a quick check. [m3] If [m4] a company is short on cash, it needs the money back soon. [m7] And the longer that takes, [m8] the more can go wrong. [sp] But payback [ti3] stops counting too soon. [m1] For the truck, it stops here, [m2] and for the orchard, here. [yy] In Year 3, the orchard brings in about $113,000, and payback counts only some of it. [m5] It leaves out [m6] every dollar after that day.

## A rate from the books (book)

```screen
# The accounting rate of return __@ti1=yellow uses income, not cash__
table Average for each year | Coffee truck | Orchard
- @b1 Cash, less $100,000 of depreciation, ÷ 3 | @b1 __@b2 $8,503__ | @b1 __@b2 $16,112__
- @b3 ÷ Average investment, half the cost | @b3 $50,000 | @b3 $50,000
- (total) @b4 Accounting rate of return | @b4 __@b5 17%__ | @b4 __@b5 32%__
text @b6 It ignores __@b7=yellow* when the money comes__
```

You may also see a rate that comes from the books. It's called the accounting rate of return, and it [ti1] uses income, and not cash. [b1] Take all of the cash for the three years, take off the depreciation, and divide by three. [b2] That's the average income for a year. [b3] Then divide that by the average investment, which is half of the cost. [b4] So it's [b5] 17% and 32%. Don't compare those with the 10% that the money costs. [b6] This rate ignores [b7] when the money comes.

## Value for each dollar (pi)

```screen
# The index is __@ti1 value for each dollar__
[left 30]
image cash 1:1 w=400
[right]
table Panda Industries | Coffee truck | Orchard
- @x1 Worth today | $110,000 | $115,000
- @x2 ÷ Cost today | $100,000 | $100,000
- (total) @x3 Profitability index | @x3 __@x3b 1.10__ | @x3 __@x3c 1.15__
text @x4 __@x5* Above 1__ adds value
--- @ra
# With a tight budget, __@ti2 rank by the index__
table __@b0 $200,000 to spend__ | Cost | Value added | Index
- @w Bakery | $120,000 | $36,000 | __@w 1.30__
- @x Café | $100,000 | $25,000 | __@x 1.25__
- @z Juice bar | $100,000 | $22,000 | __@z 1.22__
--- @se
# Then see __@ti3* which set adds the most__
cards h=300
- @g1 ![bakery] Bakery alone ;; Adds __@g2 $36,000__, and // __@g3=yellow $80,000 sits idle__
- @g4 ![cafe] Café and juice bar ;; Add __@g5* $47,000__, and // use all of the money
```

The last one is the profitability index. [x1] Take what the cash is worth today, [x2] and divide it by the cost. [x3] The truck's index is [x3b] 1.10, and the orchard's is [x3c] 1.15. So for each dollar that goes in, [ti1] the orchard is worth a dollar and 15 cents. [x4] Anything [x5] above 1 adds value. [ra] You need it when there are more good ideas than money. Say that next year, Panda has [b0] $200,000 and three new ideas. So [ti2] rank them by the index. [w] A bakery comes first, at 1.3. [x] Then a café, at 1.25, [z] and a juice bar, at 1.22. [se] Go right down the list, [g1] and you'd take the bakery. That adds [g2] $36,000. But then [g3] only $80,000 is left, and nothing else fits. [g4] The café and the juice bar use the whole budget, and together, they add [g5] $47,000. So start with the ranking, and then check [ti3] which set adds the most in total.

## When one lasts longer (lives)

```screen
# What if one __@ti1 lasts longer__?
[left 42]
image oven 1:1 w=440
[right]
text @ov1 One oven lasts __@ov1b 3 years__, // and another lasts __@ov1c 6__
text @ov2 The bakery __@ov3* will always need an oven__
--- @an
# Compare the value __@ti2* for each year__
table Two ovens, at 10% | Lasts 3 years | Lasts 6 years
- @l1 Net present value | @l1 __@l1b $12,000__ | @l1 __@l1c $18,000__
- @l2 ÷ Annuity factor | @l2 2.486852 | @l2 4.355261
- (total) @l3 Value for each year | @l3 ((@l4 $4,825)) | @l3 __@l5 $4,133__
text @l6 This is the __@l7* equivalent annual annuity__
```

There's one more case. Sometimes one project [ti1] lasts longer. [ov1] Say that the bakery can buy an oven that lasts [ov1b] three years, or one that lasts [ov1c] six. [ov2] And it will [ov3] always need an oven. [an] [l1] The first adds [l1b] $12,000, and the second adds [l1c] $18,000. But the second one takes twice as long to do it. So make it fair, and turn each one into [ti2] an amount for each year. [l2] Divide by the annuity factor for its own life. [l3] The short one adds [l4] about $4,800 a year, and the long one only [l5] 4,100. So buy the short one, and then buy it again. [l6] That yearly amount is called [l7] the equivalent annual annuity.

## Which one to use (recap)

```screen
# Which one __@ti1 to use__
recap
- @r1 :trending-up: Net present value | @r1b Above zero, and __@r1c* it has the last word__
- @r2 :percent: IRR | @r2b Above __@r2c* what the money costs__
- @r3 :list-ordered: Profitability index | @r3b Above 1, and for __@r3c* a tight budget__
- @r4 :clock: Payback | @r4b How soon, and __@r4c* not how much__
- @r5 :repeat: Different lives | @r5b Value for __@r5c* each year__
```

So here's when [ti1] to use each one. [r1] Net present value says yes [r1b] when it's above zero. And when the others disagree, it has [r1c] the last word. [r2] The IRR says yes [r2b] when it's above [r2c] what the money costs. [r3] The index says yes [r3b] above 1, and it helps you rank when there's [r3c] a tight budget. For one project, those three always give you the same answer. [r4] Payback is the odd one out. [r4b] It tells you how soon, [r4c] and not how much. [r5] And if the projects [r5b] don't last equally long, compare the value for [r5c] each year.

## Where to go next (outro)

[links] When somebody shows you a rate, ask how many dollars come with it. [next] In the next video, a supplier offers to make something for less than it costs us. It sounds like easy money, until we look at which costs would really go away. [date] That's plenty for one sitting.
