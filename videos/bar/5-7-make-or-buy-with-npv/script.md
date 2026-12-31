---
number: 5.7
title: Simulation: make or buy, // with NPV, IRR, and payback
subtitle: Larkhill Outdoor Gear, from the exhibits to a choice
bear: calculator
strip: Cash flows | Value | Payback | Price | Choice
links: This simulation, more like it, and the chapter
---

## Ninety cents (hook)

```screen
# One small line can flip the answer
[left 52]
doc Engineering Estimates ;; Making tent poles
- @a Equipment | $800,000
- @b Variable cost, each set | $5.40
- (hl@h) @c Factory overhead, each set | $0.90
[right]
table Is this machine worth buying? | Net present value
- @x Count the $0.90 | ($42,258)
- @y Leave it out | @y2! ?
```

Larkhill Outdoor Gear makes tents. It buys the poles from another company, and it's thinking about making them itself. An engineer has written up the numbers. [a] There's a machine, [b] a cost for each set of poles, [c] and a line for factory overhead, at 90 cents a set. It's a small number, near the bottom. [h] But look at what it does. [x] If you count it, the machine isn't worth buying. [y] If you leave it out, [y2] it's well worth buying. So you'd better know which one is right. [title] Let's work the whole simulation, and at the end, we'll choose between two machines that each win on something.

## What is on the screen (view)

```screen
# Know where everything is before you start
[left 68]
shot exam-view.png
- @exh (until@open) box 38,400,1912,208 ;; 1
- @open (until@cells) box 2008,228,940,1404 ;; 1
- @cells (until@more) box 873,1243,960,344 ;; 2
- @more box 176,1606,1600,94 ;; 3
[right]
list numbers
- @exh Exhibits ;; Each opens beside the task
- @cells Part 1 ;; Four measures, for two machines
- @more Parts 2 and 3 ;; A price, and three choices
[full]
small Practice exam view. Not affiliated with or endorsed by the AICPA, NASBA, or Prometric.
```

This is the simulation, in our practice exam view. It's linked below the video. [exh] There are three exhibits along the top. [open] Click one, and it opens beside the task, so you can read it while you type. [cells] Part 1 is a table. There are two machines, Alternative B and Alternative C, and you need four measures for each of them. [more] Scroll down for Part 2, which asks for a price, and Part 3, where you pick from lists. The parts build on each other, so work them in order.

## What each exhibit is for (plan)

```screen
# Two exhibits have cash, and one has the rules
[left 68]
table left Exhibit | What it tells you
- @p1 Supplier quote and volumes | What Larkhill stops paying: $8.60 a set
- @p2 Engineering estimates | What it starts paying
- @p3 Capital budgeting policy | Tax, dates, and factors
[right]
image cash 1:1 w=360
--- @skip
# What changes if Larkhill makes the poles?
[left 64]
doc Engineering Estimates
- @s1 Equipment | $800,000 or $1,700,000
- @s2 Variable cost, each set | $5.40 or $3.00
- @s3 More fixed cash costs | $70,000 or $140,000
- @s4 Raw tube on hand | $50,000
- ~~@s5x Factory overhead, each set~~ | ~~@s5x $0.90~~
- ~~@s6x Empty floor space~~ | ~~@s6x No other use~~
[right]
image working-capital-pipes 1:1 w=400
```

Before you calculate anything, ask what each exhibit is for. [p1] The supplier quote tells you what Larkhill stops paying, $8.60 a set, and how many sets it needs. [p2] The engineering estimates tell you what it starts paying. [p3] And the policy has the rules. The tax rate is 25%, the cost of capital is 10%, and there's a table of factors. [skip] Then go through the estimates, and ask the question from 5.4. Does this change? [s1] The equipment does. [s2] So do the tube and the labor, [s3] and the new fixed costs. [s4] And $50,000 has to go into raw tube. Now, the overhead. The exhibit says that the plant's total overhead wouldn't change. The poles would just get a share of it. [s5x] So leave out the 90 cents. [s6x] The floor space is empty, and nobody else wants it, so that costs nothing, either.

## Your turn first (try)

```screen
# Try it before we work it
[left 58]
list numbers
- @go Open the simulation linked below the video
- @time Give yourself about 20 minutes
- @no Fill in every cell before you open **Show Correct Answer**
[right]
countdown Come back when you're done
image capital-mix-scale 1:1 w=290
```

Now try it yourself. It's worth much more if you do. [go] Open it from the link below. [time] Give yourself about 20 minutes, [no] and fill in every cell before you look at the correct answers. The spreadsheet in the toolbar will save you a lot of typing. [stop] Stop the video here, and come back when you're done. [pause 8]

## The first year (one)

```screen
strip 1
# In Year 1, 100,000 sets save cash
table tight | Alternative B | Alternative C
- @a Saved on each set | $3.20 | @a2 $5.60
- @b × 100,000 sets | $320,000 | $560,000
- @c More fixed costs | (70,000) | (140,000)
- (total) @d Before tax | $250,000 | $420,000
- @e After tax, × 75% | $187,500 | $315,000
- @f Tax shield | @f1 40,000 | @f2 85,000
- (total) @g Cash flow, Year 1 | @g1! $227,500 | @g2! $400,000
```

Welcome back. Start with one set of poles. [a] With machine B, Larkhill stops paying $8.60, and it starts paying $5.40. So it saves $3.20 on each one. [a2] C costs less to run, so it saves $5.60. [b] In Year 1, it needs 100,000 sets. [c] Take off the new fixed costs, [d] and that's $250,000 for B, and 420 for C. [e] After tax, keep 75%. And then there's the piece that people leave out, the tax shield. [f] B costs $800,000 over five years, so that's $160,000 of depreciation, [f1] and it saves $40,000 of tax. [f2] C saves 85. Did you subtract the salvage value before you divided? The policy says not to. [g] So Year 1 is [g1] $227,500 for B, [g2] and $400,000 for C.

## The last year (five)

```screen
strip 1
# Year 5 has a normal year, and an ending
table tight | Alternative B | Alternative C
- @a Year 1 cash flow | $227,500 | $400,000
- @b 40,000 more sets, after tax | @b1 96,000 | @b2 168,000
- (total) @c A normal Year 5 | $323,500 | $568,000
- @d Working capital comes back | 50,000 | 50,000
- @e Salvage, after tax | @e1 0 | @e2 225,000
- (total) @f Cash flow, Year 5 | @f1! $373,500 | @f2! $843,000
```

For Year 5, you don't have to start over. What's different from Year 1? [a] It's the same machine, with the same fixed costs and the same tax shield. [b] But now it's 140,000 sets, so that's 40,000 more. [b1] For B, 40,000 times $3.20, after tax, is $96,000. [b2] For C, it's $168,000. [c] That's a normal year, and Years 3 and 4 look just like it. Then Year 5 has the ending. [d] The $50,000 of raw tube turns back into cash, with no tax. [e] And the equipment gets sold. [e1] B is worth nothing by then. [e2] C sells for $300,000. It's all taxed, because the depreciation already covered the full cost, so Larkhill keeps $225,000. [f] That's [f1] $373,500 for B, [f2] and $843,000 for C.

## What it's worth today (value)

```screen
strip done 2 @n2+0.8 C, by $71,196
# Both are above zero, and C is higher
table tight In today's dollars | Factor | Alternative B | Alternative C
- @y1 Year 1 | 0.909 | $206,797 | $363,600
- @y2 Year 2 | 0.826 | 227,563 | 399,784
- @y3 Year 3 | 0.751 | 242,948 | 426,568
- @y4 Year 4 | 0.683 | 220,950 | 387,944
- @y5 Year 5 | 0.621 | 231,943 | 523,503
- @o Paid at the start | | (850,000) | (1,750,000)
- (total) @n Net present value | | @n1! $280,203 | @n2! $351,399
```

Now bring it all to today. Multiply each year by its 10% factor. [y1] Year 1, [y2] Year 2, which has 120,000 sets, [y3] and so on, [y4] [y5] down to Year 5. A spreadsheet does this in a minute, and you'll use it again in Part 3. [o] Then take off what goes out at the start. For B, that isn't $800,000. It's 850, because the raw tube has to be bought first. [n] So B's net present value [n1] is $280,203, [n2] and C's is $351,399. They both beat buying from the supplier. And remember the 90 cents? If you'd counted it, B would've gone below zero, and you'd have crossed it off the list.

## When the money is back (payback)

```screen
strip done 3 @cc+1.2 B, by 0.45 years
# B pays back sooner
timeline 0..5 pad=0.3
- @bb span row=1 green 0..3.07 B: 3.07 years
- @cc span row=2 gray 0..3.52 C: 3.52 years
- @t0 0 Start
- @t0 1 Year 1
- @t0 2 Year 2
- @t0 3 Year 3
- @t0 4 Year 4
- @t0 5 Year 5
table tight | Alternative B | Alternative C
- @a Still short after Year 3 | $23,500 | $298,000
- @b ÷ Year 4 cash flow | $323,500 | $568,000
- (total) @c Part of Year 4 | 0.07 | 0.52
```

Payback comes next. [t0] Read the policy again here. It says to use the total outlay, and that includes the working capital. So B has to get back $850,000. [a] After three years, it has $826,500, so it's $23,500 short. [b] Year 4 brings in $323,500, [c] so that takes 0.07 of the year. [bb] B's payback is 3.07 years. C is $298,000 short, and that's more than half of its Year 4. [cc] So it's 3.52. If you got 2.92 for B, you left out the working capital.

## The price that changes the answer (price)

```screen
strip done 4 @d2+0.6 $7.62
# At $7.62, making and buying are equal
[left 60]
chart h=470 x=7.2..8.8 y=-200..400:200 xt="7.2 $7.20, 7.62 $7.62, 8.2 $8.20, 8.6 $8.60"
- @ax hline gray 0
- @line line gray 7.2,-150.2 8.7,387.2
- @now dot dark 8.6,351.4 at=7.95,352 ;; Today
- @zero dot green 7.62,0 at=7.68,-80 ;; Equal
[right]
table tight Alternative C | Amount
- @a Net present value | $351,399
- @b Lost if Calvert cuts $1 | $358,290
- @c Cut that takes it to zero | $0.98
- (total) @d $8.60 - $0.98 | @d2! $7.62
[full]
small @line C's net present value, in thousands, by Calvert's price
```

Part 2 turns the question around. Calvert, the supplier, charges $8.60. How low would it have to go before Larkhill stops caring? [line] As Calvert's price comes down, making the poles saves less, so C is worth less. [ax] We want the price where C is worth exactly zero. You could try one price after another. But here's a faster way. [now] [a] C is worth $351,399 today. [b] What does one dollar of price do? Take a dollar times the sets in each year, after tax, times the factors, and add it up. That's $358,290. [c] So divide, and it takes a cut of 98 cents. [d] $8.60 less 98 cents [zero] [d2] is $7.62.

## Find each rate (rates)

```screen
strip 5
# Test the rates in the policy
table Net present value | Alternative B | Alternative C
- @r16 At 16% | $114,523 | @c16 $33,304
- @r18 At 18% | $67,658 | @c18 ($56,297)
- @r20 At 20% | $24,085 | ($139,370)
- @r22 At 22% | @b22 ($15,972) | ($215,706)
- (total) @i The IRR is between | @ib! 20% and 22% | @ic! 16% and 18%
```

Part 3 asks where each internal rate of return falls. You don't have to solve for it. The policy gives you factors at four more rates, so use the same cash flows, and look for the place where the value goes from above zero to below it. Start with C. [r16] At 16%, [c16] it's still above zero. [r18] At 18%, [c18] it's below. So C's rate is somewhere in between, and you can stop there. [ic] 16 to 18%. Now B. At 18, it's still well above. [r20] At 20, it's still above, but not by much. [r22] And at 22, [b22] it's below. [i] So B's rate is [ib] between 20 and 22%.

## Choose one (choose)

```screen
strip done 5 @pick Alternative C
# B has the higher rate, and C has the higher value
[left 64]
chart h=520 x=10..22 y=-200..400:200 xt="10 10%, 14 14%, 18 18%, 22 22%"
- @ax hline gray 0
- @b line gray 10,280.2 16,114.5 18,67.7 20,24.1 22,-16 at=17.6,150 ;; B
- @c line green 10,351.4 16,33.3 18,-56.3 20,-139.4 21,-178.5 at=11.4,370 ;; C
[right]
note @rb Alternative B ;; Pays back sooner, and earns a higher rate
note @rc Alternative C ;; Adds $71,196 more at 10%
note @pick The one to choose ;; ==@pick+0.6 Alternative C==
[full]
small @b Net present value, in thousands, by discount rate
```

So look at where we are. [b] B gets the money back sooner, and it earns a higher rate. [rb] It wins twice. [c] C starts higher, and it drops off faster, because it costs twice as much, and more of its cash comes in Year 5. [ax] It hits zero first. But Larkhill's money doesn't cost 20%, or 16. It costs 10. [rc] And at 10%, on the left edge of this chart, C is worth about $71,000 more. Larkhill can buy only one of them. So when the rankings don't agree, [pick] follow net present value, and choose Alternative C. On the list, that's the one that says its value is higher, despite a lower rate of return.

## Check it before you move on (recap)

```screen
# Five habits for a make-or-buy simulation
recap
- @k1 Ask what changes | @k1b Leave out the shared overhead
- @k2 Add the tax shield | @k2b $40,000 and $85,000 a year
- @k3 Put working capital in twice | @k3b Out at the start, back at the end
- @k4 Read the policy for each rule | @k4b Payback used the total outlay
- @k5 Two machines, one choice | @k5b Higher net present value
```

Here's what to take to your next one. [k1] Ask what changes, [k1b] and don't let shared overhead in. [k2] Cash after tax isn't finished [k2b] until the tax shield is in it. [k3] Working capital shows up twice. [k3b] It goes out at the start, and it comes back at the end. [k4] When a rule could go two ways, look in the policy. [k4b] That's how you knew what payback should count. [k5] And if you can take only one, [k5b] take the one that adds the most.

## Where to go next (outro)

That's one whole simulation, and it started with 90 cents. [links] It's free on cpabear.com, along with more like it, and the full chapter. [next] In the next video, a stock doesn't move at all, and an option on it gets more expensive. We'll find out why, and we won't need the formula. [date] See you there.
