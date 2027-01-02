---
number: 5.7
title: Make or buy, with a machine: // NPV, IRR, and payback
subtitle: Two machines, and each one wins at something
bear: calculator
voice: Gillian
spoken: shine
links: Investment Alternatives and Financial Valuation Decision Models: the chapter, its practice questions, and a simulation
---

## Buy the boxes, or make them? (hook)

```screen
# Keep __@ti1 buying the boxes__, or __@ti2 make them__?
[left 40]
image jam 1:1 w=450
[right]
big @a Sun Bear Foods makes jam
text @b It buys __@b2 400,000 boxes__ a year
text @c Each box costs __@c2 $1.00__
--- @two
# Two machines could __@ti3 make the boxes__
cards h=250
- @m1 ![factory-machine] A small machine ;; __@m1b $160,000__
- @m2 ![conveyor] A big machine ;; __@m2b $600,000__
--- @wins
# Each machine __@ti4 wins at something__
table left | Small machine | Big machine
- @w1 Pays for itself sooner | @w1b __@w1c* Yes__ | No
- @w2 Earns a higher rate | @w2b __@w2c* Yes__ | No
- @w3 Is worth more today | No | @w3b __@w3c* Yes__
```

Should a company [ti1] keep buying something, [ti2] or buy a machine and make it? [a] Sun Bear Foods makes jam, and it ships the jam in boxes. [b] It buys [b2] 400,000 boxes a year, [c] and it pays [c2] $1.00 for each one. [two] It could [ti3] make them instead. [m1] A small machine costs [m1b] $160,000. [m2] A big one costs [m2b] $600,000. [wins] And here's the problem. [ti4] Each one wins at something. [w1] The small machine [w1b] [w1c] pays for itself sooner. [w2] It [w2b] [w2c] earns a higher rate, too. [w3] But the big one [w3b] [w3c] is worth more today. So which one should it buy? [title] In this video, we'll work out [changes] what changes, [dayone] what goes out on day one, [year] what comes in each year, and [last] what comes back at the end. Then we'll find the [npv] net present value, [payback] the payback period, and [irr] the internal rate of return. We'll see [pick] which machine to pick, and [price fewer] what could change our mind.

## What changes? (changes)

```screen
# Only __@ti1 what changes__ belongs here
table left | Keep buying | Small machine | Big machine
- @a Cost of one box | @a1 $1.00 | @a2 $0.65 | @a3 $0.25
- @b New fixed costs, each year | $0 | @b2 $40,000 | @b3 $50,000
- @c Sale price after Year 4 | $0 | @c2 $0 | @c3 $100,000
--- @rent
# Leave out __@ti2=yellow the factory rent__
[left 42]
image warehouse 1:1 w=450
[right]
big @r1 The cost sheet adds // __@r2=yellow $0.10 a box__ for rent
list plain
- @r3 Buy the boxes: __@r3b the same rent__
- @r4 Make the boxes: __@r4b the same rent__
```

Start with [ti1] what would change. [a] A box costs [a1] $1.00 to buy. The small machine makes one for [a2] $0.65, and the big one, for [a3] $0.25. That's the cardboard, the glue, and the labor. [b] Each machine also brings [b2] some new fixed costs: $40,000 a year for the small one, [b3] and $50,000 for the big one. That's for somebody to run it, and for repairs. [c] Both machines last four years. After that, [c2] the small one is worth nothing, and [c3] the big one can be sold for $100,000. [rent] There's one more number, and it's a trap. [r1] The accountant's cost sheet adds [r2] $0.10 a box for [ti2] the factory's rent. But Sun Bear pays that rent [r3] [r3b] if it buys the boxes, and [r4] [r4b] if it makes them. Nothing changes, so leave it out.

## What goes out today? (dayone)

```screen
# It takes __@ti1 more than the machine__ to start
table Day one | Small machine | Big machine
- @a The machine | @a1 $160,000 | @a2 $600,000
- @b Working capital | @b1 40,000 | @b2 40,000
- (total) @c Cash out today | ((@c1 $200,000)) | ((@c2 $640,000))
text @d Working capital is __@d2 cash that is tied up__ // in cardboard and glue
```

Now, day one. [a] There's the machine, for [a1] $160,000, [a2] or $600,000. But that's not all. [b] Before it can make a single box, it needs cardboard and glue on the shelf. [d] That ties up cash, and it's called [d2] working capital. [b1] [b2] Here, it's $40,000 with either machine. So [ti1] it takes more than the machine to start. [c] The small one takes [c1] $200,000, and the big one takes [c2] $640,000.

## What comes in each year? (year)

```screen
# The small machine saves __@ti1 $0.35 a box__
[left 42]
image factory-machine 1:1 w=450
[right]
table One box | Cost
- @p1 Buy it | $1.00
- @p2 Make it | (0.65)
- (total) @p3 Saved | $0.35
--- @all
# In a year, it saves __@ti4 $75,000 after tax__
table Small machine, each year | Amount
- @a Saved, $0.35 × 400,000 boxes | @a1 $140,000
- @b New fixed costs | @b1 (40,000)
- (total) @c Saved before tax | $100,000
- @d Tax, 25% | @d1 (25,000)
- (total) @e Saved after tax | $75,000
--- @dep
# Depreciation saves __@ti2 some tax__
[left 58]
table Small machine, each year | Amount
- @f Saved after tax | $75,000
- @g Tax saved by depreciation | @g1 10,000
- (total) @h Cash each year | ((@h1 $85,000))
[right]
list plain
- @i Depreciation: // $160,000 ÷ 4 = __@i2 $40,000__
- @j Tax that it saves: // 25% of $40,000 = __@j2 $10,000__
--- @big
# The big machine brings in __@ti3 $225,000 a year__
bridge h=400 $
- @k1 (start) Saved on // the boxes | 300000
- @k2 New fixed // costs | -50000
- @k3 Tax, // 25% | -62500
- @k4 Tax saved by // depreciation | +37500
- @k5 (total) Cash // each year | ((@k6 225000))
```

Next, a normal year. Take the small machine. [p1] Sun Bear was paying $1.00 for a box. [p2] Now it can make one for $0.65, [p3] so it saves [ti1] $0.35. [all] [a] On 400,000 boxes, [a1] that's $140,000. [b] Take off [b1] the $40,000 of new fixed costs, [c] and $100,000 is left. [d] Saving money makes the profit go up, so there's more tax, too. At 25%, [d1] it's $25,000. [e] That leaves [ti4] $75,000. [dep] We're almost there. [ti2] Depreciation isn't cash, but it's a deduction, so it saves some tax. [i] $160,000 over four years is [i2] $40,000 a year. [j] At 25%, that saves [j2] $10,000. [f] So add it to the $75,000. [g] [g1] [h] The small machine brings in [h1] $85,000 a year. [big] Now do the same for the big one. [k1] It saves $0.75 a box, and that's $300,000. [k2] Take off $50,000 of fixed costs. [k3] The tax on the other $250,000 is $62,500. [k4] And the depreciation is $150,000 a year, so it saves $37,500. [k5] The big machine brings in [ti3] [k6] $225,000 a year.

## What comes back at the end? (last)

```screen
# The big machine can __@ti1 be sold__
table Sale after Year 4 | Amount
- @a Sale price | $100,000
- @b Left to deduct | @b1 __@b2=yellow None__
- @c Tax on the sale, 25% | @c1 (25,000)
- (total) @d Cash from the sale | ((@d1 $75,000))
--- @four
# So Year 4 is __@ti2 the best year__
stack max=340000 Small machine: $125,000
- @e1 gray 85000 $85,000 ;; A normal year
- @e2 gray 40000 __@e2b $40,000__
stack max=340000 Big machine: $340,000
- @f1 green 225000 $225,000 ;; A normal year
- @f2 green 40000 $40,000 ;; Stock
- @f3 green 75000 __@f3b $75,000__ ;; The sale
small @g The $40,000 is working capital. It comes back with no tax.
```

The last year is different, because some cash comes back. [ti1] The big machine can be sold [a] for $100,000. [b] Sun Bear has already deducted its whole cost, so there's [b1] [b2] nothing left to deduct. [c] That means the whole price is taxed. [c1] Take off 25%, [d] and it keeps [d1] $75,000. [four] Then there's the working capital. Sun Bear uses up the last of the cardboard and glue, and [g] it gets its $40,000 back. There's no tax on that, because it was its own money all along. [e1] So in Year 4, the small machine brings in the usual $85,000, [e2] plus [e2b] $40,000. [f1] The big one brings in $225,000, [f2] plus $40,000, [f3] plus [f3b] $75,000 from the sale. [ti2] That's the best year by far.

## Net present value (npv)

```screen
# Cash that comes later is __@ti3 worth less today__
[left 46]
image shrinking-future-savings 1:1 w=470
[right]
big @z1 The money costs // Sun Bear Foods __@z2 12% a year__
text @z3 So Year 4's cash counts for less // than __@z4 Year 1's__
--- @small
# The small machine is worth __@ti1 $83,596__ today
table Small machine, at 12% | Cash | Factor | Today
- @a Each year, for 4 years | @a1 $85,000 | @a2 3.037349 | @a3 $258,175
- @b Extra, in Year 4 | @b1 40,000 | @b2 0.635518 | @b3 25,421
- @c Day one | @c1 (200,000) | 1 | @c2 (200,000)
- (total) @d Net present value | | | ((@d1 $83,596))
--- @big
# The big machine is worth __@ti2 $116,489__ today
table Big machine, at 12% | Cash | Factor | Today
- @e Each year, for 4 years | @e1 $225,000 | 3.037349 | @e3 $683,404
- @f Extra, in Year 4 | @f1 115,000 | 0.635518 | @f3 73,085
- @g Day one | @g1 (640,000) | 1 | @g2 (640,000)
- (total) @h Net present value | | | ((@h1 $116,489))
--- @cmp
# Both beat buying, and __@ti4 the big one adds more__
columns h=420 $ max=130000
- @i1 Keep // buying | 0
- @i2 Small // machine | 83596
- @i3 green Big // machine | ((@i4 116489))
```

We can't just add up four years of cash. [z1] Sun Bear's money costs it [z2] 12% a year, so [ti3] a dollar that comes later is worth less today. [z3] The cash in Year 4 counts for less than [z4] the cash in Year 1. So bring it all back to today, at 12%. [small] Start with the small machine. [a] It brings in [a1] $85,000 in each of four years. [a2] Multiply by the annuity factor, [a3] and that's worth about $258,000 today. [b] Then there's [b1] the extra $40,000 at the end of Year 4. [b2] That's a single payment, so it has its own factor, [b3] and it's worth about $25,000. [c] [c1] Take away the $200,000 that went out on day one. [c2] It's already in today's dollars. [d] What's left is [ti1] [d1] $83,596. That's the net present value. [big] The big machine works the same way. [e] [e1] $225,000 a year [e3] is worth about $683,000. [f] In Year 4, there's [f1] an extra $115,000, for the working capital and the sale, [f3] and that's worth about $73,000. [g] [g1] Take away [g2] the $640,000, [h] and it's [ti2] [h1] $116,489. [cmp] [i1] If Sun Bear keeps buying, nothing changes, so that's zero. [i2] [i3] Both machines are above zero, so both of them beat buying. And [ti4] the big one [i4] adds more.

## Payback (payback)

```screen
# The small machine takes __@ti1 2.4 years__
table Small machine | Still to get back
- @a On day one | $200,000
- @b After Year 1 | @b1 $115,000
- @c After Year 2 | @c1 $30,000
eq @d $30,000 ÷ $85,000 in Year 3 | @d1 **= about 0.4 of a year**
--- @bigp
# The big machine takes __@ti3 2.8 years__
stack max=640000 Big machine: $640,000 to get back
- @e1 gray 225000 $225,000 ;; Year 1
- @e2 gray 225000 $225,000 ;; Year 2
- @e3 green 190000 __@e4 $190,000__ ;; Part of Year 3
eq @f0 $190,000 ÷ $225,000 in Year 3 | @f2 **= about 0.8 of a year**
--- @miss
# Payback __@ti2=yellow stops counting__
[left 42]
image payback-hole 1:1 w=450
[right]
list plain
- @f It ignores __@f1 the value of time__
- @g It ignores __@g1 what comes after__
- @h It is good for one thing: // __@h1* how soon the cash is back__
```

Next, the payback period. That's how long it takes to get your money back. [a] The small machine took $200,000 on day one, and it brings in $85,000 a year. [b] So after one year, there's [b1] $115,000 to go, [c] and after two years, [c1] $30,000. [d] Year 3 brings in $85,000, so it takes only part of that year. [d1] That's about 0.4. So the payback period is [ti1] 2.4 years. [bigp] The big machine has more to get back. [e1] Year 1 brings in $225,000, [e2] and so does Year 2. [e3] That leaves [e4] $190,000. [f0] Divide that by what Year 3 brings in, [f2] and it's about 0.8. So that's [ti3] 2.8 years, and the small one wins. [miss] But look at what payback leaves out. [f] It treats a dollar in Year 3 [f1] like a dollar today. [g] And once you have your money back, [ti2] it stops counting, [g1] so it misses the best year. [h] It's only good for telling you [h1] how soon the cash is back.

## The internal rate of return (irr)

```screen
# The IRR is the rate where it's __@ti1 worth zero__
[left 34]
image rate-finder 1:1 w=400
[right]
table Net present value | Small machine | Big machine
- @a At 12% | @a1 $83,596 | @a2 $116,489
- @b At 20% | @b1 $39,333 | @b2 __@b3=yellow ($2,076)__
- @c At 30% | @c1 __@c2=yellow ($1,864)__ | 
--- @res
# The small machine __@ti2 earns a higher rate__
table left | Small machine | Big machine
- @d Internal rate of return | @d1 __@d3 About 29.5%__ | @d2 __@d4 About 19.8%__
- @e Cost of money | @e1 12% | @e2 12%
- @f Worth doing? | @f1 Yes | @f2 Yes
--- @lev
# If every year is __@ti3 the same__, just divide
[left 50]
table Another project | Amount
- @l1 Cost | $285,500
- @l2 Cash each year, for 4 years | $100,000
- (total) @l3 Cost ÷ cash | ((@l4 2.855))
[right]
table Rate | Factor for 4 years
- @n1 12% | 3.037
- (hl@n3) @n2 15% | 2.855
- @n4 20% | 2.589
```

Now, the internal rate of return, or IRR. It's the rate that makes [ti1] the net present value zero. To find it, try a few rates. [a] At 12%, [a1] [a2] we know both answers. [b] At 20%, [b1] the small machine is still worth about $39,000. [b2] But the big one is [b3] just below zero. So its rate must be a little less than 20%. [c] Go up to 30%, [c1] and now the small one is [c2] just below zero. So its rate is a little less than 30%. [res] [d] A calculator puts them at [d1] [d3] about 29.5% for the small machine, [d2] [d4] and about 19.8% for the big one. [e] Their money costs 12%, [e1] [e2] so [f] [f1] [f2] both are worth doing. But [ti2] the small one earns a higher rate. [lev] The exam often makes this easier. If [ti3] every year brings in the same cash, with nothing extra at the end, you can just divide. [l1] Say that a project costs $285,500, [l2] and brings in $100,000 a year for four years. [l3] Divide, and you get [l4] 2.855. [n1] [n2] [n4] Now find that in the table of factors. [n3] It's in the 15% row, so the rate is 15%.

## Which machine? (pick)

```screen
# The three answers __@ti1=yellow disagree__
table left | Small machine | Big machine
- @a Payback | @a1 __@a2 2.4 years__ | 2.8 years
- @b Internal rate of return | @b1 __@b2 29.5%__ | 19.8%
- @c Net present value | $83,596 | @c1 __@c2 $116,489__
text @d If you can take only one, follow // the __@d1* net present value__
--- @more
# What does __@ti2 the extra money__ earn?
table From small to big | Amount
- @e More cash on day one | @e1 $440,000
- @f More value in today's dollars | @f1 __@f2 $32,893__
text @g The extra money earns __@g1 about 15%__ // and it costs __@g2 12%__
text @g3 A high rate on a small amount // can still be __@g4 less money__
```

So here we are. [ti1] The three answers disagree. [a] The small machine is better on [a1] [a2] payback, [b] and on [b1] [b2] the rate. [c] The big one is better on [c1] [c2] net present value. Sun Bear needs only one machine. [d] When you can take only one, follow [d1] the net present value. Here's why. [more] Think about [ti2] the extra money. [e] The big machine takes [e1] $440,000 more on day one. [f] And after you pay 12% on that, it's still worth [f1] [f2] $32,893 more. [g] That extra money earns [g1] about 15%, [g2] and it costs 12%. So it's worth spending. [g3] A high rate on a small amount can still be [g4] less money.

## What if the supplier cuts its price? (price)

```screen
# How low would __@ti1 the supplier__ have to go?
[left 38]
image price-haggle 1:1 w=430
[right]
table From net present value to a price | Amount
- @a Net present value | @a1 $116,489
- @b Each year, ÷ 3.037349 | @b1 $38,352
- @c Before tax, ÷ 75% | @c1 $51,136
- @d For each box, ÷ 400,000 | @d1 __@d2 $0.13__
--- @ans
# At __@ti2 $0.87__, buying is just as good
eq @e $1.00 - $0.13 | @e1 **= ((@e2 $0.87)) a box**
table The supplier asks | So
- @f Less than $0.87 | @f1 Keep buying
- @g More than $0.87 | @g1 Make the boxes
```

Now, say that [ti1] the supplier hears about the machine, and offers to cut its price. How low would it have to go? Work backward. [a] The big machine is worth [a1] $116,489. [b] Divide by the annuity factor, [b1] and that's the same as $38,352 a year. [c] That's after tax, so divide by 75%. [c1] Before tax, it's $51,136. [d] Spread it over 400,000 boxes, [d1] and it's about [d2] $0.13 each. [ans] [e] So take $0.13 off the dollar, [e1] and you get [ti2] [e2] $0.87. At that price, buying and making are equal. [f] Any lower, [f1] and Sun Bear should keep buying. [g] Any higher, [g1] and it should make the boxes.

## What if it needs fewer boxes? (fewer)

```screen
# With fewer boxes, __@ti1=yellow the big machine loses__
[left 30]
image half-used-plant 1:1 w=360
[right]
table Net present value | 400,000 // boxes | 300,000 // boxes
- @a Small machine | @a1 $83,596 | @a2 $3,865
- @b Big machine | @b1 $116,489 | @b2 __@b3=yellow ($54,363)__
text @c The big machine costs more // __@c1 before it makes a single box__
text @d So __@d1 how sure__ is the forecast?
```

And what if we're wrong about the boxes? [a1] [b1] All of this was for 400,000 a year. Say that Sun Bear needs only 300,000. [a] The small machine [a2] is still just above zero. [b] But the big one [b2] is now [ti1] [b3] $54,363 below it. [c] The big machine costs a lot [c1] before it makes a single box, so it needs plenty of boxes to pay for itself. [d] So before you say yes, ask [d1] how sure you are about the number.

## Where people slip (recap)

```screen
# Where people __@ti1 slip__
recap
- @k1 :scissors: Costs that do not change | @k1b __@k1c* Leave them out__
- @k2 :package: Working capital | @k2b Out on day one, __@k2c* back at the end__
- @k3 :receipt: Depreciation | @k3b Count only __@k3c* the tax it saves__
- @k4 :truck: A sale at the end | @k4b Count it __@k4c* after tax__
- @k5 :scale: When the answers disagree | @k5b Follow __@k5c* net present value__
```

So here's [ti1] where people slip. [k1] If a cost doesn't change, like the rent, [k1b] [k1c] leave it out. [k2] Working capital [k2b] goes out on day one, and it [k2c] comes back at the end, with no tax. [k3] Depreciation isn't cash, so [k3b] count only [k3c] the tax that it saves. [k4] If you sell the machine, [k4b] count what's left [k4c] after tax. [k5] And when the answers disagree, [k5b] follow [k5c] net present value.

## Where to go next (outro)

[links] When two machines both look good, ask how much money each one adds, and not only how fast. [next] In the next video, a stock doesn't move at all, and an option to buy it still costs more by the afternoon. We'll see what moved its price.
