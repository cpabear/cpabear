---
number: 2.2
title: Breakeven and target profit // on one chart
subtitle: One margin, and everything it has to pay for
bear: flag
voice: Boyd
spoken: shine
---

## Double the profit (hook)

```screen
# __@ti1* The breakeven point__ is where profit begins
[left 38]
image tipping-point 1:1 w=440
[right]
list plain
- @a Sell less than that, and there is __@a2=yellow a loss__
- @b Sell exactly that, and there is __@b2 nothing__
- @c Sell more, and there is __@c2 a profit__
--- @koa
# Koala Inc. wants to __@ti2 double its profit__
[left 38]
image hammock 1:1 w=450
[right]
table  | This year | Next year
- @h Hammocks sold | ((@h1=black 2,500)) | @q! __@q1 How many?__
- @p Profit | ((@p1=black $20,000)) | ((@p2 $40,000))
--- @no
# Twice the profit __@ti3=yellow does not take twice the hammocks__
[left 50]
cap @x0 Hammocks sold
columns h=380
- @x1 gray This year | 2500
- @x3 gray The guess | ((@x3b=black 5000))
- @x2 green Enough: // __@x2c 20% more__ | ((@x2b 3000))
[right]
cap @y0 Profit
columns h=380 $
- @y0 gray This year | 20000
- @y2 green Next year: // __@y2c 100% more__ | ((@y2b 40000))
```

Every company has [ti1] a breakeven point. [a] If it sells less than that, it makes [a2] a loss. [b] If it sells exactly that, it makes [b2] nothing. [c] And if it sells more, it makes [c2] a profit. [koa] Koala Inc. makes hammocks. [h] This year, it sold [h1] 2,500 of them, [p] and its profit was [p1] $20,000. Next year, it wants to [ti2] double that, [p2] to $40,000. [q] So [q1] how many hammocks does it have to sell? [no] Twice the profit, twice the hammocks? [x0] [x1] It sold 2,500 this year, [x3] so that would be [x3b] 5,000. [ti3] And that's much too high. [x2] Koala needs only [x2b] 3,000. [x2c] That's 20% more hammocks. [y0] And yet the profit [y2] goes up [y2c] by 100%, [y2b] to $40,000. [title] In this video, we'll see [margin] what each hammock leaves behind, and [chart] where the lines cross on a chart. We'll [even] find breakeven without the chart, [target] add a target profit, and see [safety] how far sales could fall. Then we'll [format] put it all on an income statement, and [shop] move Koala to a bigger shop.

## What one hammock leaves behind (margin)

```screen
# What happens when Koala Inc. sells __@ti1 one more__?
bridge h=430 $
- @pr (start) Price | ((@pr2=black 100))
- @v1 Cloth, rope, // and labor | -50
- @v2 Sales // commission | -10
- @cm (total) green Contribution // margin | ((@cm2 40))
--- @com
# The commission __@ti2 is a variable cost, too__
[left 38]
image commission-win 1:1 w=430
[right]
list
- (x@k1) @k1 It is not a cost of __@k1b making the hammock__
- (v@k2) @k2 But it goes up __@k2b* with every sale__
--- @rat
# It is also __@ti3 40 cents of every dollar__
stack @s0 max=100 One dollar of sales
- @s1 gray 60 60 cents ;; Variable costs
- @s2 green 40 ((@s2b 40 cents)) ;; Contribution margin
eq @e1 $40 ÷ $100 | @e2 = __@e2b* 40%__, the contribution margin ratio
--- @pay
# What does __@ti4 each $40__ go to?
[left 38]
image brick-shop 1:1 w=450
[right]
list numbers
- @f1 First, __@f1b the fixed costs__
- @f2 After that, __@f2b* profit__
big @f3 Fixed costs: ((@f3b=black $80,000 a year))
small @f4 The shop and the office, even if __@f4b nobody buys a hammock__
```

To find that point, ask what happens when Koala sells [ti1] one more hammock. [pr] It gets the price, [pr2] $100. [v1] It spends $50 on the cloth, the rope, and the labor. [v2] And it pays the salesperson a commission of $10. [cm] That leaves [cm2] $40. It's called the contribution margin, because it's what each hammock contributes. [com] Watch out for [ti2] that commission. [k1] It has nothing to do with [k1b] making the hammock. [k2] But it goes up [k2b] with every sale, and that's what makes a cost variable. [rat] You can also say the margin as a ratio. [s0] Take one dollar of sales. [s1] 60 cents of it pays for the variable costs, [s2] and [s2b] [ti3] 40 cents is left. [e1] So $40, divided by the $100 price, [e2] is a contribution margin ratio of [e2b] 40%. [pay] And what does [ti4] each $40 go to? [f1] First, to [f1b] the fixed costs. [f2] Only after that does it become [f2b] profit. [f3] Koala has [f3b] $80,000 of fixed costs every year, [f4] for the shop and the office, even if [f4b] it doesn't sell a single hammock.

## Where the lines cross (chart)

```screen
# The costs __@ti1=yellow start at $80,000__, before the first sale
chart h=590 x=0..3500 y=0..400000:100000 $ xt="0 0, 1000 1 thousand, 2000 2 thousand, 3000 3 thousand" right=330
- @fix line gray 0,80000 3500,80000 ;; Fixed costs
- @tot line dark 0,80000 3500,290000 ;; Total costs
- @sta! ring 0,80000
small __@ax Hammocks sold__ along the bottom, and __@ay dollars__ up the side
--- @two
# Sales start at zero, but they __@ti2 climb faster__
chart h=590 x=0..3500 y=0..400000:100000 $ xt="0 0, 1000 1 thousand, 2000 2 thousand, 3000 3 thousand" right=330
- line dark 0,80000 3500,290000 ;; Total costs
- @sal line green 0,0 3500,350000 ;; Sales
- @gap! span 1000,100000 1000,140000
- @gap! arrow 1650,60000 1040,114000 ;; $40 smaller each time
- @be (ring@be2) dot dark 2000,200000 at=1290,255000 ;; Breakeven
small For each hammock, sales go up by __@u1 $100__, and the costs by only __@u2 $60__
```

Now let's draw it. [ax] Hammocks go along the bottom, and [ay] dollars go up the side. [fix] The fixed costs are a flat line at $80,000. [tot] Put the variable costs on top of them, and you get the total costs. [sta] Look at where that line starts. Before Koala sells anything, it's [ti1] already $80,000 behind. [two] [sal] Sales start at zero, but [ti2] they climb faster. They go up by [u1] $100 for every hammock, and the costs go up by only [u2] $60. [gap] So the gap gets smaller by $40 each time. That's the contribution margin at work. [be] And here, the lines cross. Koala has paid for everything, and it has made nothing. That's [be2] breakeven.

## Breakeven without the chart (even)

```screen
# How many __@ti1 $40s__ does it take to pay __@ti4 $80,000__?
[left 38]
image jar-pour 1:1 w=430
[right]
cap @u0 Breakeven __@u0b in units__
eq @u1 Fixed costs ÷ contribution margin per unit
eq @u2 $80,000 ÷ $40
eq @u3 = ((@u3b **2,000 hammocks**))
--- @dol
# Some questions want __@ti2 sales dollars__
[left 38]
image cash 1:1 w=430
[right]
cap @d0 Breakeven __@d0b in dollars__
eq @d1 Fixed costs ÷ contribution margin ratio
eq @d2 $80,000 ÷ 40%
eq @d3 = ((@d3b **$200,000**))
text @d4 The same point: 2,000 hammocks × $100 = __@d4b $200,000__
--- @rd
# So read __@ti3 the last line of the question__ first
table It asks for | Divide by the margin
- @w1 __@w1b Units__ | @w1c __@w1d* In dollars__: $40
- @w2 __@w2b Sales__ | @w2c __@w2d* As a ratio__: 40%
```

You won't always get a chart, and you don't need one. Each hammock brings in [ti1] $40, and there's [ti4] $80,000 to pay. So how many {40s|forties} does that take? [u0] To get the answer [u0b] in units, [u1] take the fixed costs, and divide them by the contribution margin per unit. [u2] $80,000, divided by $40, [u3] is [u3b] 2,000 hammocks. [dol] Some questions want [ti2] sales dollars instead. [d0] [d0b] For dollars, [d1] divide by the ratio. [d2] $80,000, divided by 40%, [d3] is [d3b] $200,000. [d4] It's the same point, because 2,000 hammocks, at $100 each, is [d4b] $200,000. [rd] So read [ti3] the last line of the question first. [w1] If it asks how many [w1b] units, or how many hammocks, [w1c] use the margin [w1d] in dollars, $40. [w2] If it asks how much in [w2b] sales, [w2c] use the margin [w2d] as a ratio, 40%.

## The target goes on top (target)

```screen
# A target is __@ti1 one more thing to pay for__
[left 62]
stack @s1 max=120 What the margins have to cover
- @f gray 80 ((@f2=black $80,000)) ;; Fixed costs
- @t green 40 ((@t2 $40,000)) ;; Target profit
eq @c1 ((@c1b $120,000)) ÷ $40
eq @c2 = ((@c2b **3,000 hammocks**))
text @sm (Fixed costs + __@sm2* target profit__) ÷ margin
[right]
image target 1:1 w=380
--- @back
# After breakeven, __@ti2 the whole $40 is profit__
chart h=680 x=0..3500 y=0..400000:100000 $ xt="0 0, 2000 2 thousand, 3000 3 thousand" right=330
- line dark 0,80000 3500,290000 ;; Total costs
- line green 0,0 3500,350000 ;; Sales
- @cr dot dark 2000,200000 at=1290,250000 ;; Breakeven
- @gap area green 2000,200000 3500,350000 3500,290000
- @now! dot dark 2500,250000 at=2540,225000 ;; This year
- @goal! dot green 3000,300000 at=2420,335000 ;; Next year
--- @why
# Only the hammocks __@ti3 past breakeven__ made money
table  | This year | Next year
- @y1 Hammocks sold | ((@y1a=black 2,500)) | @y1b 3,000
- @y2 The first 2,000 pay the fixed costs | @y2a (2,000) | @y2b (2,000)
- (total) @y3 Past breakeven | ((@y3a=black 500)) | ((@y3b 1,000))
- @y4 Profit, at $40 each | ((@y4a=black $20,000)) | ((@y4b $40,000))
```

So what about the $40,000 that Koala wants? Treat it like [ti1] one more bill. [s1] The margins have to cover [f] [f2] $80,000 of fixed costs, [t] and then [t2] $40,000 of profit. [c1] That's [c1b] $120,000. Divide it by $40, [c2] and it's [c2b] 3,000 hammocks. That's all there is to it. [sm] Put [sm2] the target profit on top of the fixed costs, and divide by the margin. [back] Now go back to the chart. [cr] To the right of the crossing, the fixed costs are already paid. [gap] So [ti2] the whole $40 from each hammock is profit, and the gap opens up. [now] This is where Koala is this year, [goal] and this is where it wants to be. [why] Now you can see why the profit doubles. [y1] This year, it sold [y1a] 2,500. [y2] [y2a] The first 2,000 only paid the fixed costs. [y3] So [ti3] [y3a] 500 hammocks made all of the money. [y4] And 500 times $40 is [y4a] $20,000. [y1b] Next year, if it sells 3,000, [y2b] the first 2,000 do the same job. [y3b] But now 1,000 are past breakeven, [y4b] and that's $40,000.

## How far could sales fall? (safety)

```screen
# __@ti1* The margin of safety__ is the room to fall
[left 38]
image safety-margin-cliff 1:1 w=450
[right]
list plain
- @a1 Where you are: __@a1b your sales now__
- @a2 The edge of the cliff: __@a2b breakeven__
- @a3 The distance between them: __@a3b your margin of safety__
--- @nu
# Koala Inc. has __@ti2 $50,000 to spare__
stack @s1 max=250 This year's sales: __@s1b $250,000__
- @a gray 200 $200,000 ;; Breakeven
- @b green 50 ((@b2 $50,000)) ;; Margin of safety
eq @p $50,000 ÷ $250,000 | @p2 = ((@p2b **20%**)) of this year's sales
text @p3 Divide by __@p3b* the sales you have__, __@p3c=yellow not by breakeven__
--- @pro
# The margin of safety __@ti3=yellow is not the profit__
table  | This year | What it says
- @m1 Margin of safety | ((@m1b $50,000)) | @m1c How much __@m1d sales__ can drop
- @m2 Times the ratio | @m2b × 40% | @m2c What each dollar leaves
- (total) @m3 Profit | ((@m3b $20,000)) | @m3c What Koala Inc. __@m3d made__
```

You can use the chart the other way, too. How far could sales fall before Koala starts to lose money? That's [ti1] the margin of safety. Think of a cliff. [a1] You're standing at [a1b] your sales now. [a2] The edge is [a2b] breakeven. [a3] And [a3b] the distance between them is your margin of safety. [nu] [s1] Koala's sales this year were [s1b] $250,000. [a] It needs $200,000 to break even. [b] So it has [ti2] [b2] $50,000 to spare. [p] To get a percentage, divide that by $250,000, [p2] and it's [p2b] 20%. [p3] You divide by [p3b] the sales you have, [p3c] and not by breakeven. [pro] And the margin of safety [ti3] isn't the profit. [m1] The [m1b] $50,000 says [m1c] how much [m1d] sales can drop. [m2] Each of those dollars [m2c] leaves 40 cents, [m2b] so take 40% of it, [m3] and there's the profit, [m3b] $20,000. [m3c] That's what Koala [m3d] made.

## Two statements, one profit (format)

```screen
# The usual income statement __@ti1=yellow mixes the two kinds__
table Koala Inc. | This year | What is in it?
- @t1 Sales | $250,000
- @t2 __@t2c Cost of goods sold__ | @t2b (175,000) | @n1 Cloth, and __@n1b=yellow the shop's rent__
- (total) @t3 Gross margin | ((@t3b=black $75,000))
- @t4 __@t4c Selling and office__ | @t4b (55,000) | @n2 Commissions, and __@n2b=yellow the office__
- (double) @t5 Income | ((@t5b $20,000))
--- @cf
# The contribution format __@ti2 sorts the costs by behavior__
statement Koala Inc. ;; Contribution Format | This year
- @c1 Sales | $250,000
- @c2 __@c2c Variable costs__, commissions included | @c2b (150,000)
- (total) @c3 __@c3c* Contribution margin__ | ((@c3b $100,000))
- @c4 __@c4c Fixed costs__ | @c4b (80,000)
- (double) @c5 Income | ((@c5b $20,000))
--- @use
# Now you can __@ti3 look ahead__
text @z0 Sales go up by ((@z0b=black $50,000)). What happens to income?
table Which margin? | How | Income goes up by
- (v) @z1 __@z1b Contribution margin__, 40% | @z1c $50,000 × 40% | ((@z1d $20,000))
- (x) @z2 __@z2b=yellow Gross margin__, 30% | @z2c $50,000 × 30% | @z2d=yellow $15,000
```

An ordinary income statement won't show you any of this. [t1] Here's Koala's. [t2] [t2c] Cost of goods sold, [t2b] $175,000, [n1] has cloth in it. But it has [n1b] the rent on the shop in it, too. [t3] So the gross margin, [t3b] $75,000, [ti1] mixes fixed costs with variable ones. [t4] And [t4c] the next line, [t4b] $55,000, [n2] has the commissions and [n2b] the office together. [t5] The income is right, [t5b] $20,000. But it can't tell you what happens if sales change. [cf] The contribution format [ti2] sorts the same costs another way. [c1] Start with the same sales. [c2] [c2c] All of the variable costs come off first, commissions included, [c2b] $150,000. [c3] That leaves [c3c] the contribution margin, [c3b] $100,000. [c4] Then [c4c] all of the fixed costs, [c4b] $80,000. [c5] And the income is [c5b] the same $20,000. [use] But now you can [ti3] look ahead. [z0] Say that sales go up by [z0b] $50,000. [z1] Use [z1b] the contribution margin, 40%. [z1c] 40% of $50,000 [z1d] is $20,000 more income. [z2] If you'd used [z2b] the gross margin, which is 30%, [z2c] you'd have said [z2d] $15,000, and you'd have been wrong.

## A bigger shop (shop)

```screen
# One problem: the shop __@ti1=yellow is too small__
[left 38]
image brick-shop 1:1 w=450
[right]
list plain
- @a1 It can make at most __@a1b 2,800 hammocks a year__
- @a2 The target takes __@a2b=yellow 3,000__
text @a3 So that answer __@a3b=yellow does not count__
--- @big
# A bigger shop costs __@ti2 $20,000 more__ a year
[left 62]
table tight  | Now | Bigger shop
- @b0 The most it can make | 2,800 | @b0b 5,000
- @b1 Contribution margin | $40 | @b1b $40
- @b2 Fixed costs | $80,000 | ((@b2b=black $100,000))
- @b3 Breakeven | 2,000 | ((@b3b 2,500))
[right]
image warehouse-going-up 1:1 w=390
--- @nil
# In the bigger shop, this year's sales __@ti3=yellow make nothing__
stack @c1 max=3000 Now: 2,500 hammocks
- @c1 gray 2000 2,000 ;; Pay the fixed costs
- @c2 green 500 500 ;; Profit
stack @c3 max=3000 In the bigger shop: 2,500 hammocks
- @c3 gray 2500 2,500 ;; Pay the fixed costs
--- @tar
# And the target __@ti4 moves up__
eq @d1 $100,000 + $40,000 | @d1b = ((@d1c=black $140,000))
eq @d2 $140,000 ÷ $40 | @d2b = ((@d2c **3,500 hammocks**))
text @d3 The extra $20,000 takes __@d3b* 500 more hammocks__
text @d4 Can the bigger shop make 3,500? __@d5* Yes__
```

Now go back to the 3,000 hammocks. There's one problem with them. [ti1] The shop is too small. [a1] It can make at most [a1b] 2,800 hammocks a year, [a2] and the target takes [a2b] 3,000. [a3] So that answer [a3b] doesn't count. Koala needs a bigger shop. [big] [b0] In a bigger one, it could make [b0b] 5,000. But that costs [ti2] $20,000 more a year. So run the numbers again. [b1] Each hammock still brings in [b1b] $40. [b2] But the fixed costs are now [b2b] $100,000. [b3] Divide by $40, and the new breakeven point is [b3b] 2,500 hammocks. [nil] Look at what that means. [c1] Now, when Koala sells 2,500, the first 2,000 pay the fixed costs, [c2] and 500 make a profit. [c3] In the bigger shop, all 2,500 pay the fixed costs, and they [ti3] make nothing at all. [tar] So the target [ti4] moves up, too. [d1] $100,000 of fixed costs, plus $40,000 of profit, [d1b] is [d1c] $140,000. [d2] Divide by $40, [d2b] and it's [d2c] 3,500 hammocks. [d3] The extra $20,000 takes [d3b] 500 more. [d4] And check that the answer fits. Can the bigger shop make 3,500? [d5] Yes, so this one counts.

## The rules of the chart (recap)

```screen
# Everything goes __@ti1 over the contribution margin__
recap
- @r1 :tag: Contribution margin | @r1b Price - __@r1c* all variable costs__
- @r2 :flag: Breakeven | @r2b __@r2c* Fixed costs__ ÷ margin
- @r3 :target: Target profit | @r3b (Fixed costs + __@r3c* target__) ÷ margin
- @r4 :shield: Margin of safety | @r4b Sales - __@r4c* breakeven sales__
- @r5 :trending-up: Straight lines | @r5b __@r5c* One price__, __@r5d* one unit cost__, __@r5e* one level of fixed costs__
```

Here's all of it, and almost everything goes [ti1] over the contribution margin. [r1] The contribution margin [r1b] is the price, minus [r1c] every variable cost, even the ones that have nothing to do with making it. [r2] For breakeven, [r2b] divide [r2c] the fixed costs by it. [r3] For a target profit, [r3b] add [r3c] the target to the fixed costs first. [r4] The margin of safety [r4b] is the sales you have, minus [r4c] the sales you need. [r5] And all of this counts on straight lines. [r5b] That means [r5c] one price, [r5d] one unit cost, and [r5e] one level of fixed costs. If the question changes any of them, the crossing moves.

## Where to go next (outro)

[links] So the next time somebody wants to double a profit, find out how far past breakeven they are. [next] In the next video, we'll go inside a workshop that has to put a price on a boat before it knows what the year will cost.
