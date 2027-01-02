---
number: 5.9
title: The cheapest mix // of debt and equity
subtitle: When more borrowing helps, and when it stops helping
bear: scale
voice: Wren
spoken: shine
links: Capital Structure: the chapter, its practice questions, and simulations
---

## Why not borrow all of it? (hook)

```screen
# Polar Inc. makes ice cream, and __@ti1 it needs money__
[left 40]
image ice-cream 1:1 w=450
[right]
table Who the money comes from | What it costs a year
- @a Lenders | @a2 __@a3* 4.5%__
- @b Stockholders | @b2 __@b3* 9%__
text @q So why not __@q2 borrow all of it__?
--- @mixb
# Its mix is its __@ti2* capital structure__
[left 40]
image capital-mix-scale 1:1 w=450
[right]
list plain
- @c Too little debt is __@c2 expensive__
- @d Too much debt is __@d2 expensive__, too
- @e The cheapest mix is __@e2* in between__
```

Should a company borrow more, or sell more stock? [ti1] Polar Inc. makes ice cream, and it needs money to grow. [a] It can borrow, [a2] and after the tax that it saves, that costs [a3] 4.5% a year. [b] Or it can use its stockholders' money, [b2] and they want [b3] 9%. Borrowing is half the price. [q] So why not [q2] borrow all of it? [mixb] The mix of debt and equity that a company uses is called [ti2] its capital structure. [c] With too little debt, the money is [c2] expensive. [d] But with too much debt, it's [d2] expensive, too. [e] The cheapest mix is [e2] somewhere in between. [title] In this video, we'll find [mix] Polar's cheapest mix, and see [free] why more debt helps, and [distress] why it stops helping. Then we'll see what happens when Polar [break] needs more money than usual, [last] what its last project has to earn, and [risk] what to do with a riskier one. And we'll finish with [order] a theory that says there's no best mix at all.

## Find the cheapest mix (mix)

```screen
# Start with __@ti1 40% debt__
cap @wa Weighted average cost of capital (WACC)
table Polar Inc. | Share of the money | Its cost | Share × cost
- @a Debt, after tax | @a1 40% | @a2 4.5% | @a3 __@a4 1.8%__
- @b Common stock | @b1 60% | @b2 9.0% | @b3 __@b4 5.4%__
- (total) @c __@c1=arrow Weighted average__ | | | ((@c2 7.2%))
--- @four
# Now try __@ti2 four different mixes__
table Debt | Debt costs | Stock costs | The average
- @m0 None | - | 8.0% | @m0b 8.00%
- @m2 20% | 4.2% | 8.3% | @m2b 7.48%
- (hl@best) @m4 40% | 4.5% | 9.0% | @m4b 7.20%
- @m6 60% | @m6a __@m6b=yellow 6.0%__ | @m6c __@m6d=yellow 11.0%__ | @m6e 8.00%
text @opt The __@opt3* optimal capital structure__ // has the lowest average cost
```

You find it with the [wa] weighted average cost of capital, or {WACC|whack}. That's the average cost of all of the company's money. [ti1] Say that Polar gets 40% of its money from debt. [a] [a1] 40%, [a2] times 4.5%, [a3] is [a4] 1.8%. [b] The other 60% is stock, [b1] [b2] at 9%, [b3] and that's [b4] 5.4%. [c] Add them, and [c1] the average is [c2] 7.2%. [four] Now try [ti2] four mixes. [m0] With no debt, the stockholders want 8%, [m0b] so that's the average. [m2] With 20% debt, [m2b] it comes down to 7.48%. [m4] At 40%, [m4b] it's 7.2%. [m6] But look at 60%. The lenders are nervous now, [m6a] and they want [m6b] 6%. The stockholders are nervous too, [m6c] and they want [m6d] 11%. [m6e] So the average goes back up, to 8%. [opt] The best mix is the one with the lowest average cost. It's called [opt3] the optimal capital structure, and for Polar, [best] it's 40% debt.

## Why more debt helps (free)

```screen
# Without taxes, __@ti1 the mix would not matter__
[left 42]
image pizza 1:1 w=450
[right]
list plain
- @nt No taxes
- @nb Bankruptcy costs nothing
- @p More slices, but __@p2* the same pizza__
text @mm Modigliani and Miller, __@mm2 or M&M__
--- @why
# The cheap debt makes __@ti2=yellow the stock cost more__
buckets h=230
- @w1 ![bank] Lenders
  - @w2 They get paid __@w2b first__
  - @w3 So they take __@w3b less risk__
- @w4 ![shareholders] Stockholders
  - @w5 They get __@w5b what is left__
  - @w6 So they want __@w6b=yellow a higher return__
text @w7 Without taxes, the two __@w7b* cancel out__
--- @tax
# Taxes change that, because __@ti3 interest is deductible__
table Polar Inc. borrows $1,000,000 | Each year
- @t1 Interest, at 6% | @t1b $60,000
- @t2 Tax rate | @t2b × 25%
- (total) @t3 Tax that it saves | ((@t3b $15,000))
text @t4 It is called the __@t4b* interest tax shield__
text @t5 With taxes alone, the best mix is __@t5b=yellow all debt__
```

So why does debt help at first? Two economists, Modigliani and Miller, started with a world [nt] that has no taxes, and where going bankrupt [nb] costs nothing. [ti1] In that world, the mix doesn't matter. [p] You can cut a pizza into more slices, but it's [p2] the same pizza. [mm] The exam may call them [mm2] M and M. [why] But isn't debt cheaper? It is. [w1] Lenders get paid [w2] [w2b] first, [w3] so they take [w3b] less risk. [w4] But that means the stockholders get [w5] [w5b] what's left. The more you borrow, the riskier that is, [w6] so [ti2] they want [w6b] a higher return. [w7] Without taxes, those two [w7b] cancel out. [tax] Now add taxes. [ti3] Interest is deductible, and dividends aren't. [t1] Say that Polar borrows a million dollars at 6%. [t1b] That's $60,000 of interest. [t2] With a tax rate of 25%, [t2b] [t3] it saves [t3b] $15,000 of tax, every year. [t4] That's called [t4b] the interest tax shield. It's also why 6% debt costs Polar only 4.5%. [t5] If taxes were the whole story, the best mix would be [t5b] all debt.

## Why it stops helping (distress)

```screen
# Too much debt brings __@ti1=yellow financial distress__
[left 40]
image tipping-point 1:1 w=440
[right]
list plain
- @d1 Lenders __@d1b raise their rates__
- @d2 Lenders and owners __@d2b start to fight__
- @d3 There is __@d3b no room__ for a new idea
- @d4 In the worst case, you pay for __@d4b a bankruptcy__
--- @curve
# The __@ti2* trade-off theory__: weigh one against the other
svg h=470
<path data-at="ax" data-fx="fade" d="M2 0V392H1560" fill="none" stroke="var(--line)" stroke-width="3" />
<g data-at="ax" data-fx="fade"><text class="ax" x="0" y="444">No debt</text><text class="ax" x="1560" y="444" text-anchor="end">Mostly debt</text><text class="ax" x="30" y="30">Average cost of capital</text></g>
<path data-at="c1" data-fx="draw" d="M60 110C330 210 520 290 760 290" fill="none" stroke="var(--green)" stroke-width="7" stroke-linecap="round" pathLength="1000" stroke-dasharray="1000" />
<path data-at="c2" data-fx="draw" d="M760 290C1040 290 1260 190 1480 40" fill="none" stroke="var(--text)" stroke-width="7" stroke-linecap="round" pathLength="1000" stroke-dasharray="1000" />
<g data-at="c1" data-fx="fade"><text x="400" y="150" font-weight="500" hl="c1b">The tax saving wins</text></g>
<g data-at="c2" data-fx="fade"><text x="1150" y="70" text-anchor="end" font-weight="500" hl="c2b=yellow">Distress wins</text></g>
<g data-at="c3" data-fx="fade"><circle cx="760" cy="290" r="17" fill="var(--green)" /><text x="760" y="356" text-anchor="middle" font-weight="500" hl="c3b*">Stop here</text></g>
text @c4 The next dollar of debt saves as much tax // as __@c4b* it costs in distress__
```

But it isn't the whole story. Borrow too much, and you get [ti1] financial distress. [d1] The lenders [d1b] raise their rates. [d2] They don't want what the owners want, so the two [d2b] start to fight. [d3] You've got [d3b] no room to try something new. [d4] And in the worst case, you pay for [d4b] a bankruptcy. [curve] So you weigh the two, and that's [ti2] the trade-off theory. [ax] Here's the average cost of capital. Start with no debt, at the left. [c1] As you borrow, [c1b] the tax saving wins, and the cost comes down. [c2] Later, [c2b] distress wins, and it goes back up. [c3] You stop at the bottom. [c3b] [c4] That's where the next dollar of debt saves exactly as much tax [c4b] as it costs in distress.

## When the cheap money runs out (break)

```screen
# The stockholders' money comes from __@ti1 two places__
table Polar Inc., this year | Amount
- @n1 Net income | $3,000,000
- @n2 Dividends that it pays | @n2b (1,200,000)
- (total) @n3 Retained earnings to use | ((@n3b $1,800,000))
text @n4 After that, it sells __@n4b new stock__ // at 9.26%, because of __@n4c=yellow flotation costs__
--- @bp
# When do the __@ti2 retained earnings run out__?
eq @e1 $1,800,000 | @e2 ÷ 60% | @e3 = ((@e3b $3,000,000))
stack max=3000000 The first $3,000,000 that Polar Inc. raises
- @s1 green 1800000 $1,800,000 ;; __@s1b Retained earnings__, 60%
- @s2 gray 1200000 $1,200,000 ;; __@s2b Debt__, 40%
text @s3 This is the __@s3b* break point__
--- @step
# After that, __@ti3 each new dollar costs more__
table Polar Inc. | First $3,000,000 | After that
- @v1 40% debt, at 4.5% | @v1a 1.80% | @v1b 1.80%
- @v2 60% stock, at 9% or 9.26% | @v2a 5.40% | @v2b 5.56%
- (total) @v3 Average cost | @v3a ((@v3b=black 7.20%)) | @v3c ((@v3d 7.36%))
text @v4 This is the __@v4b* marginal cost of capital__
--- @debt
# Cheap debt can __@ti4=yellow run out__, too
[left 40]
image bank 1:1 w=440
[right]
table What if the bank stops early? | Amount
- @q1 The most that it lends at 4.5% | $1,600,000
- @q2 Share of each dollar that is debt | @q2b ÷ 40%
- (total) @q3 Another break point | ((@q3b $4,000,000))
```

So Polar sticks with 40% debt and 60% stock. But 7.2% doesn't last forever. [n1] This year, it makes $3 million, [n2] and it pays [n2b] $1,200,000 of that in dividends. [n3] So it has [n3b] $1,800,000 of retained earnings to use. [ti1] That's the first place its stockholders' money comes from. [n4] When that's gone, it has to sell [n4b] new stock. That costs 9.26%, because banks and lawyers take [n4c] their fees, which are called flotation costs. [bp] So [ti2] how much can Polar raise before that happens? Only 60% of each dollar is stock. [e1] Take the $1,800,000, [e2] and divide it by 60%. [e3] That's [e3b] $3 million. [s1] [s1b] The retained earnings are $1,800,000 of it, [s2] and [s2b] new debt is the other $1,200,000. [s3] That's called [s3b] the break point. [step] Up to there, nothing changes. [v1] [v1a] Debt adds 1.8%, [v2] [v2a] stock adds 5.4%, [v3] and [v3a] the average is [v3b] 7.2%. [ti3] After it, [v1b] the debt costs the same, [v2b] but new stock adds 5.56%. [v3c] So each new dollar costs [v3d] 7.36%. [v4] The cost of the next dollar has a name, too. It's [v4b] the marginal cost of capital. [debt] And [ti4] cheap debt can run out, too. [q1] Suppose that the bank would lend only $1,600,000 at this rate. [q2] Each dollar is [q2b] 40% debt, [q3] so there'd be another break point, [q3b] at $4 million.

## What the last project has to earn (last)

```screen
# This year, Polar Inc. needs __@ti1 $5,000,000__
stack max=5000000 Polar Inc.'s projects for the year
- @a1 gray 3000000 $3,000,000 ;; Costs __@a1b 7.20%__
- @a2 green 2000000 $2,000,000 ;; Costs __@a2b* 7.36%__
text @a3 The average of it all is __@a3b 7.26%__
--- @should
# The last project would __@ti2 earn 7.30%__
table left Compare it with | The cost | Take it?
- @b1 The average | 7.26% | @b1b __@b1c=yellow* It looks like a yes__
- @b2 The last dollars | 7.36% | @b2b __@b2c* No__
text @b3 Use the cost of the money // that __@b3b* pays for this project__
```

Now say that the bank has no limit, and [ti1] Polar needs $5 million this year. [a1] The first 3 million costs [a1b] 7.2%, [a2] and the last 2 million costs [a2b] 7.36%. [a3] If you average it all, you get [a3b] 7.26%. [should] And its last project would earn [ti2] 7.3%. Should Polar do it? [b1] Next to the average, [b1b] [b1c] it looks like a yes. [b2] But this project gets the last dollars, and they cost 7.36%. [b2b] It would lose money, so the answer is [b2c] no. [b3] Use the cost of the money [b3b] that pays for this project. That's the mistake to watch for.

## A riskier project (risk)

```screen
# Polar Inc. wants to make __@ti1 snowmobiles__
[left 40]
image snowmobile 1:1 w=460
[right]
big @r1 That is a __@r1b=yellow riskier business__ // than ice cream
text @r2 7.20% is only for // __@r2b* the risk that it has now__
--- @pure
# The __@ti2* pure-play method__
[left 40]
image hurdles 1:1 w=460
[right]
list plain
- @p1 Find companies that __@p1b only make snowmobiles__
- @p2 They should borrow // __@p2b about as much as you do__
- @p3 Use their beta: __@p3b* 1.5__
--- @calc
# What do snowmobiles __@ti4 have to earn__?
table The snowmobile line | Work | Rate
- @u1 Its stock, at a beta of __@u1b 1.5__ | @u1c 3% + 1.5 × 7% | @u1d 13.5%
- @u2 60% stock | @u2a 60% × 13.5% | @u2b 8.1%
- @u3 40% debt | @u3a 40% × 4.5% | @u3b 1.8%
- (total) @u4 The rate to beat | | ((@u4b 9.9%))
--- @nine
# The project would __@ti3 earn 9%__
columns h=390 max=10
- @x1 gray Polar Inc.'s // own rate | 7.2%
- @x2 green The project // would earn | ((@x2b=black 9%))
- @x3 dark Snowmobiles' // own rate | ((@x3b 9.9%))
text @x4 One rate for everything takes // __@x4b=yellow risky projects that pay too little__
```

There's one more reason to change the rate. [ti1] Suppose that Polar wants to make snowmobiles. [r1] That's a [r1b] riskier business than ice cream. [r2] And 7.2% is only right for [r2b] the risk that it has now. [pure] So you use [ti2] the pure-play method. [p1] You find some companies that [p1b] only make snowmobiles. [p2] They should borrow [p2b] about as much as you do. If they don't, you adjust for that first. [p3] Then you use their beta, which is how much their stock moves with the market. Say that it's [p3b] 1.5. [calc] So what do snowmobiles [ti4] have to earn? [u1] Start with the stock. [u1c] With a risk-free rate of 3% and a market premium of 7%, [u1b] a beta of 1.5 [u1d] makes it cost 13.5%. [u2] Take 60% of that, [u2a] [u2b] which is 8.1%, [u3] and add [u3a] [u3b] the same 1.8% for the debt. [u4] So snowmobiles have to beat [u4b] 9.9%. [nine] This project would [ti3] earn 9%. [x1] That beats Polar's own 7.2%. [x2] [x2b] But it's less than [x3] [x3b] 9.9%, so Polar should turn it down. [x4] If you use one rate for everything, you'll take [x4b] risky projects that pay too little. You'll turn down safe ones that pay enough, too.

## Maybe there is no best mix (order)

```screen
# Managers know __@ti1 more than investors do__
[left 40]
image whispered-merger 1:1 w=440
[right]
big @o1 They sell new stock, and // __@o1b=yellow the stock price drops__
text @o2 Investors think: // "__@o2b Is it priced too high?__"
--- @three
# The __@ti2* pecking order theory__
cards h=230
- @k1 ![own-pocket-first] 1. __@k1b Its own money__ ;; Retained earnings
- @k2 ![bank] 2. __@k2b Debt__ ;; A weak signal
- @k3 ![shareholders] 3. __@k3b=yellow New stock__ ;; Only as a last resort
--- @use
# How would Polar Inc. __@ti5 raise its $5,000,000__?
table Where it comes from | The 40% mix | Pecking order
- @g1 Retained earnings | @g1a $1,800,000 | @g1b $1,800,000
- @g2 Debt | @g2a 2,000,000 | @g2b __@g2c* 3,200,000__
- @g3 New stock | @g3a 1,200,000 | @g3b __@g3c* 0__
- (total) Total | $5,000,000 | $5,000,000
--- @meta
# A company with __@ti3 a lot of its own money__
logo meta
table Meta Platforms | Amount
- @m1 Net income, 2021 | $39 billion
- @m2 Long-term debt at the end of 2021 | @m2b __@m2c $0__
- @m3 Spent on property and equipment, 2022 | $31 billion
- @m4 Borrowed in August 2022 | ((@m4b $10 billion))
- @m5 Own stock that it bought back, 2022 | $28 billion
small From Meta's Form 10-K for 2022
--- @versus
# Two theories, and __@ti4 two answers__
table left | Trade-off | Pecking order
- @y1 Is there a best mix? | @y1a __@y1b* Yes__ | @y1c __@y1d* No__
- @y2 What decides? | @y2a Tax savings // and distress | @y2b What managers know
- @y3 Very profitable companies | @y3a Borrow __@y3b* more__ | @y3c Borrow __@y3d* less__
```

Some people think that companies don't work this way at all. [ti1] Managers know more about the company than investors do. That's called information asymmetry. [o1] So when a company sells new stock, the price usually [o1b] drops. [o2] Investors ask themselves, [o2b] "Is it priced too high?" [three] That gives companies an order, and it's called [ti2] the pecking order theory. [k1] They use [k1b] their own money first. [k2] Then they [k2b] borrow. [k3] And they sell [k3b] new stock only as a last resort. [use] So how would Polar [ti5] raise its $5 million? [g1] Both ways, it starts with [g1a] [g1b] its own $1,800,000. [g2] To keep its 40% mix, [g2a] it borrows 2 million, [g3] and [g3a] sells $1,200,000 of new stock. [g2b] In the pecking order, it [g2c] borrows all the rest, $3,200,000, [g3b] and it sells [g3c] no stock. [meta] Look at Meta, [ti3] which owns Facebook. [m1] In 2021, it made $39 billion, [m2] and at the end of that year, it had [m2b] [m2c] no long-term debt. [m3] In 2022, it spent $31 billion on property and equipment. [m4] That August, it borrowed [m4b] $10 billion. [m5] And it was buying back its stock, not selling more. Its own money first, and then debt. [versus] So keep the [ti4] two theories apart. [y1] Trade-off says [y1a] [y1b] yes, there's a best mix. Pecking order says [y1c] [y1d] no. The mix is just where you ended up. [y2] Trade-off [y2a] weighs taxes and distress. Pecking order [y2b] is about what managers know. [y3] And very profitable companies? Trade-off says that they should [y3a] [y3b] borrow more, to save tax. Pecking order says that they [y3c] [y3d] borrow less, because they don't need to.

## The whole thing on one slide (recap)

```screen
# So how much should __@ti1 Polar Inc. borrow__?
recap
- @z1 :scale: The best mix | @z1b The __@z1c* lowest average cost__
- @z2 :percent: Why debt helps | @z2b __@z2c* Interest saves tax__
- @z3 :triangle-alert: Why it stops | @z3b __@z3c* Financial distress__
- @z4 :divide: Break point | @z4b Retained earnings ÷ __@z4c* share of stock__
- @z5 :flag: The last project | @z5b The cost of __@z5c* the last dollars__
- @z6 :activity: A riskier project | @z6b __@z6c* Its own rate__
```

So how much should [ti1] Polar borrow? [z1] Look for the mix with [z1b] [z1c] the lowest average cost. [z2] Debt helps because [z2b] [z2c] interest saves tax, [z3] and it stops helping because of [z3b] [z3c] financial distress. [z4] To find the break point, divide the retained earnings [z4b] by [z4c] the share of stock. [z5] Judge the last project by [z5b] [z5c] the cost of the last dollars. [z6] And if a project is riskier, give it [z6b] [z6c] its own rate.

## Where to go next (outro)

[links] So borrowing is cheap, until you do too much of it. [next] In the next video, we'll follow one risk at one company, from the day that somebody spots it to what the company does about it.
