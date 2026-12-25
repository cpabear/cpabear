---
number: 5.5
title: IRR, payback, and // the profitability index: // when rankings disagree
subtitle: The higher rate, or the bigger pile of money
bear: trophy
question: MCQ-BAR-00324
---

## Two good ideas, one budget (hook)

```screen
# Two good ideas, and money for one
[left 46]
image truck-or-orchard 4:3 ;; One picture in two halves: on the left, a food truck with a line of customers on a sunny street; on the right, a hillside of small apple trees that have not grown fruit yet
[right]
table | Truck | Orchard
- @t1 Rate earned | 18% | @o1 16%
- @t2 Payback | 1.5 years | @o2 2.6 years
- (hl@o3+0.8) @t3 Value added | $10,000 | @o3 $15,000
```

Panda Industries has two ideas, and $100,000 to spend on one of them. The first is a food truck. [t1] It earns 18% a year, [t2] and it pays for itself in a year and a half. The second is an apple orchard. [o1] It earns 16%, [o2] and it takes more than two and a half years to pay for itself. So the truck wins, doesn't it? It wins on both. [t3] But now look at how much each one adds to the company. The truck adds $10,000, [o3] and the orchard adds 15. [title] In this video, we'll see how the same two projects can come out in a different order, depending on which number you look at, and which number to believe.

## Same cost, different timing (cash)

```screen
# The truck pays early, and the orchard pays late
columns h=400 $
- (legend) gray Food truck
- (legend) green Orchard
- @y1 Year 1 | 88000 | 11000
- @y2 Year 2 | 24200 | 24200
- @y3 Year 3 | 13310 | 113135
note @n Both cost $100,000 today ;; Both have to earn 10%
```

Let's see where the money comes from. In 5.4, we took one project and asked yes or no. Now there are two, and only one can win. They both cost $100,000, and the money that pays for them costs Panda 10%. [y1] In the first year, everybody wants to try the new truck, so it brings in $88,000. The trees are still small, and they bring in 11. [y2] In Year 2, they're the same. [y3] And in Year 3, the crowd has moved on to another truck, but the orchard is full of apples. [n] So one pays early, and one pays late. Keep that picture in mind, because the whole argument comes from it.

## What a rate of return is (irr)

```screen
# The IRR is where value hits zero
[left 66]
chart h=600 x=0..20 y=-10..50:10 xt="0 0%, 5 5%, 10 10%, 15 15%, 20 20%"
- @ax hline 0
- @curve line gray 0,25.51 2,22.08 4,18.82 6,15.73 8,12.8 10,10 12,7.34 14,4.8 16,2.37 18,0.06 20,-2.16
- @ten dot dark 10,10 at=10.4,16 ;; $10,000 at 10%
- @zero dot green 18.05,0 at=13.6,-6 ;; IRR, 18%
[right]
note @rule Say yes if ;; The IRR is above the rate that the money costs
[full]
small @curve The truck's net present value, in thousands, by discount rate
```

First, where does that 18% come from? It's called the internal rate of return, or IRR. Take the truck's net present value, and try it with different discount rates. [curve] The higher the rate, the less the future is worth, so the line goes down. [ten] At 10%, the truck is worth $10,000. [ax] Keep going, and at some point, the value hits zero. [zero] That's at about 18%. That's the IRR. It's the rate at which the project just breaks even. [rule] So the test is simple. If a project earns more than the money costs, say yes. On the exam, you won't have to solve for it from nothing. You'll get a table of factors, and you look for the rate where the present value of the cash matches the cost.

## Put the orchard next to it (cross)

```screen
# The two lines cross at about 14%
[left 66]
chart h=600 x=0..20 y=-10..50:10 xt="0 0%, 5 5%, 10 10%, 15 15%, 20 20%"
- @ax hline 0
- @t line gray 0,25.51 2,22.08 4,18.82 6,15.73 8,12.8 10,10 12,7.34 14,4.8 16,2.37 18,0.06 20,-2.16 at=1.2,17.5 ;; Truck
- @o line green 0,48.34 2,40.65 4,33.53 6,26.91 8,20.74 10,15 12,9.64 14,4.63 16,-0.05 18,-4.44 20,-8.56 at=4,38 ;; Orchard
- @c dot dark 13.86,4.97
[right]
note @low Below 14% ;; The orchard is worth more
note @high Above 14% ;; The truck is worth more
[full]
small @t Net present value, in thousands, by discount rate
```

Now let's put the orchard on the same chart. [t] There's the truck again. [o] The orchard starts much higher, and it falls much faster. That's because its big payment is three years away. A higher rate hurts money that's far off the most. [c] The two lines cross at about 14%. [high] If money cost Panda more than that, the truck would be the better one. [low] But it costs 10, and at 10, the orchard is on top. [ax] The IRR only looks at one place, down here, where each line hits zero. The truck gets there last, so it has the higher IRR. But Panda doesn't pay 18% for money. That's the wrong place to compare them.

## Where does the early money go? (why)

```screen
# By the end of Year 3, the orchard has more
table If early cash earns 10% | Food truck | Orchard
- @a Year 1 cash, two years later | @a1 $106,480 | @a2 $13,310
- @b Year 2 cash, one year later | @b1 26,620 | @b2 26,620
- @c Year 3 cash | @c1 13,310 | @c2 113,135
- (total) @d In the bank after Year 3 | @d1 $146,410 | @d2 $153,065
note @irr The IRR assumes ;; @irr2 Early cash goes on earning 18%, every year
```

But 18% is still 18%. Shouldn't that count for something? Here's the catch. The truck gives back $88,000 after one year. Then what? Panda has to put it somewhere. [irr] The IRR assumes that it goes into something else that also earns 18%. [irr2] But there isn't another food truck. Net present value assumes that it earns 10, and that's what Panda can really get. [a] So let it earn 10. [a1] After two more years, the truck's $88,000 is about 106. [a2] The orchard's 11 is about 13. [b] The Year 2 money is the same for both. [b1] [b2] [c] And then comes the big harvest. [c1] [c2] [d] At the end of Year 3, [d1] the truck leaves $146,000 in the bank, [d2] and the orchard leaves 153. The higher rate didn't make more money. So when they disagree, follow net present value.

## Payback only asks when (payback)

```screen
# Payback stops counting too soon
timeline 0..3 pad=0.2
- @a span row=1 gray 0..1.5 Truck: 1.5 years
- @b span row=2 green 0..2.57 Orchard: 2.6 years
- @y0 0 Today
- @y1 1 Year 1
- @y2 2 Year 2
- @y3 3 Year 3
note @miss What payback leaves out ;; @m2 What a dollar is worth over time, and every dollar after the payback date
```

What about payback? [y0] It asks one question. How long until we get our $100,000 back? [y1] The truck brings in 88 in Year 1, so it's $12,000 short. In Year 2, it brings in 24, [y2] and 12 is about half of that. [a] So it's one and a half years. [b] The orchard is still short after two years, and it gets there in the middle of Year 3. [y3] If Panda is short on cash, that matters. It's a quick check on risk, too. [miss] But look at what it leaves out. [m2] It treats a dollar in Year 2 like a dollar today. You can fix that with discounted payback, which uses present values. But even then, it stops counting on the day that you break even, and that's right before the orchard's best part.

## Value for each dollar (pi)

```screen
# With a tight budget, rank by the index
table $200,000 to spend | Cost | Value added | Index
- @w Bakery | $120,000 | $36,000 | 1.30
- @x Café | $100,000 | $25,000 | 1.25
- @z Juice bar | $100,000 | $22,000 | 1.22
[left 50]
note @g1 Bakery alone ;; Adds $36,000, and $80,000 sits idle
[right]
note @g2 Café and juice bar ;; ==@g2+0.8 Add $47,000==
```

The last one is the profitability index. Take the present value of what comes in, and divide it by the cost. The orchard brings in $115,000 for 100, so its index is 1.15. Anything above 1 adds value. You need it when there are more good ideas than money. Say that next year, Panda has $200,000 and three new ideas. [w] A bakery, with an index of 1.3, [x] a café, at 1.25, [z] and a juice bar, at 1.22. If you go right down the list, you'd take the bakery. [g1] That adds $36,000, but then there's only $80,000 left, and nothing else fits. [g2] The café and the juice bar use the whole budget, and together, they add 47. So use the index to rank them, and then check which set adds the most in total.

## One project, or two? (recap)

```screen
# For one project, they all agree
table left | Say yes when
- @r1 Net present value (NPV) | @r1b It is above $0
- @r2 IRR | @r2b It is above the cost of the money
- @r3 Profitability index | @r3b It is above 1.0
- @r4 Payback | @r4b It is quick enough, but it says nothing about value
note @two If you can take only one of two ;; @two2 Take the higher net present value
```

So here's how to use all of them. When there's just one project, and the question is yes or no, the first three always agree. [r1] If net present value [r1b] is above zero, [r2] then the IRR [r2b] is above the cost of the money, [r3] and the index [r3b] is above 1. They're three ways to say the same thing. [r4] Payback is the odd one out. [r4b] It tells you how soon, and not how much. [two] And when you can take only one of two, and the rankings don't agree, [two2] take the higher net present value.

## One from the book (question)

Now one from the book, and there's almost no math in it. Polar has one project, and you know a few things about it. The question is what else has to be true. One of the numbers won't help you at all. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# Polar's project falls short
[left 48]
table Polar's project | Amount
- @a Inflows, today's value | $460,000
- @b Cost | (500,000)
- (total) @c Net present value | ($40,000)
- @d Index | 0.92
- @e IRR | Below 10%
[right]
answers
- @x1 Its NPV is positive, and its IRR is above 10% ;; Needs an index above 1.0
- @x2 Its NPV is positive, but its IRR is below 10% ;; They can't disagree
- @x3 Its NPV is negative, but its IRR is above 10% ;; They can't disagree
- @ok Its NPV is negative, and its IRR is below 10%
```

[a] In today's dollars, the project brings in $460,000. [b] It costs $500,000. [c] So its net present value is negative $40,000. [d] The index of 0.92 tells you the same thing, because it's under 1. [e] And if the value is already below zero at 10%, then the rate that gets it back to zero has to be lower than 10. [ok] So it's negative, and the IRR is below 10%. [x1] For both to be good, the index would have to be above 1. [x2] [x3] The two in the middle can't happen here. With one ordinary project, the value and the rate always land on the same side. And the payback of 4.1 years? It told you nothing about value.

## Where to go next (outro)

When somebody shows you a rate, ask how many dollars come with it. [links] The full chapter is free on cpabear.com, along with practice questions on every one of these. [next] In the next video, a supplier offers to make something for less than it costs us. It sounds like easy money, until we look at which costs would really go away. [date] See you there.
