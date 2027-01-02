---
number: 5.8
title: What moves an option's price: // Black-Scholes without // the formula
subtitle: Six inputs, moved one at a time
bear: crystal-ball
voice: Boyd
spoken: shine
links: Investment Alternatives and Financial Valuation Decision Models: the chapter, its practice questions, and a simulation
---

## The stock didn't move (hook)

```screen
# What makes __@ti1 an option's price__ move?
[left 42]
image option-shares 1:1 w=450
[right]
big @a You can buy a Bear Co. // option for $6.88
text @b It lets you buy the stock // for __@b2 $50, a year from now__
--- @day
# The stock stayed put, and __@ti2 the option did not__
[left 38]
image whispered-merger 1:1 w=430
[right]
table Bear Co. | Morning | Night
- @s The stock | $50.00 | @s2 $50.00
- @o The option | $6.88 | @o2 __@o3* $8.79__
text @n At noon, there was __@n2 news__, // and the stock __@n3 jumped around__
```

[ti1] What makes the price of an option go up or down? [a] Say that it's morning, and you buy an option on Bear Co.'s stock for $6.88. [b] It gives you the right to buy the stock for [b2] $50, a year from now. [day] [s] This morning, the stock is at $50, too. [o] You have your option. [n] At noon, there's [n2] news. The company might be sold, and it might not. The stock [n3] jumps around all afternoon, and that night, you look at your phone. [s2] The stock is at $50, right where it started. [o2] But the option is worth [o3] $8.79. [ti2] You're up almost two dollars, on a stock that didn't move. [title] In this video, we'll see [what] what you're really buying, and [parts] the two parts of its price. Then we'll move the [prices] two prices, [time] the time, [rate] the interest rate and the dividends, and [vol] the swings in the stock. After that, we'll look at [real] two real companies, and at [put] the other kind of option.

## What you're really buying (what)

```screen
# A __@ti1* call__ is the right to buy
[left 38]
image ticket 1:1 w=430
[right]
table Your call on Bear Co. | 
- @a Exercise price, or strike price | @a2 __@a3 $50__
- @b Day that you can use it | @b2 __@b3 A year from now__
- @c What you paid, or the premium | @c2 __@c3 $6.88__
--- @shape
# You can lose __@ti2 $6.88, and no more__
[left 66]
chart h=600 x=30..80 y=-10..30:10 $ xt="30 $30, 40 $40, 50 $50, 60 $60, 70 $70, 80 $80"
- @ax hline gray 0
- @flat line gray 30,-6.88 50,-6.88
- @up line green 50,-6.88 80,23.12
[right]
note @loss Below $50 ;; You lose what // __@loss2=yellow you paid__
note @gain Above $50 ;; Every dollar // is __@gain2* yours__
[full]
small @flat Your gain or loss on the call, by the stock's price at the end of the year
--- @six
# Black-Scholes prices it from __@ti3 six inputs__
[left 42]
image one-slider-at-a-time 1:1 w=450
[right]
list plain
- @i1 The stock price
- @i2 The exercise price
- @i3 The time that is left
- @i4 The interest rate
- @i5 The dividends
- @i6 The swings in the stock
text @i7 What happens when __@i8* one of them moves__?
```

An option to buy is called [ti1] a call. [a] [a2] The price that you'd pay for the stock is the exercise price, or the strike price. Here, it's [a3] $50. [b] [b2] You can use this one only on its last day, [b3] a year from now. That's called a European option. [c] [c2] And what you paid for it, [c3] $6.88, is the premium. [shape] So let's look at what you get. [ax] [flat] Say that the stock drops to $40. Would you use your right to buy it for $50? No. [loss] You'd throw it away. You're out [loss2] the $6.88, and that's [ti2] the worst that can happen, even if the stock goes to zero. [up] But if it goes up, [gain] every dollar above $50 [gain2] is yours. That lopsided shape is what you're paying for. [six] There's a famous formula for the price, called Black-Scholes, and it takes [ti3] six inputs. [i1] The stock price. [i2] The exercise price. [i3] The time that's left. [i4] The interest rate. [i5] The dividends. [i6] And how much the stock swings. The exam won't ask you to solve the formula. [i7] It asks what happens when [i8] one of the six moves.

## Two parts to every price (parts)

```screen
# Every option's price has __@ti1 two parts__
stack @h max=10.23 The call when the stock is at $55: $10.23
- @i gray 5 __@i2 $5.00__ ;; Intrinsic value
- @t green 5.23 __@t2 $5.23__ ;; Time value
text @i3 Use it now: buy at $50, // have a stock worth $55
text @z On the last day, __@z2 no time value is left__
--- @money
# Is the option __@ti2 in the money__?
table left Call at $50 | If you used it now | It is called
- @m1 Stock at $55 | You gain $5 | @m1b __@m1c* In the money__
- @m2 Stock at $50 | You gain nothing | @m2b __@m2c* At the money__
- @m3 Stock at $45 | You would not use it | @m3b __@m3c* Out of the money__
--- @ask
# Take away what is there, and __@ti3 the rest is time value__
table A different call | Amount
- @f1 Price of the option | $9.50
- @f2 Stock price, $62 - exercise price, $55 | @f2b (7.00)
- (total) @f3 Time value | ((@f3b $2.50))
```

One idea first, because it helps with everything else. Every option's price has [ti1] two parts. [h] Suppose that Bear's stock is at $55, and the call costs $10.23. [i3] If you used it this minute, you'd pay $50 for something that's worth $55. [i] So [i2] $5 is already there. That's called the intrinsic value. It's never below zero, because you'd just walk away. [t] The other [t2] $5.23 is time value. You're paying for the chance that it gets better. [z] Every day, a little of that melts away, and on the last day, [z2] there's none left. [money] There are names for where you stand. [m1] With the stock at $55, you'd gain something now, so [m1b] the call is [ti2] [m1c] in the money. [m2] At $50, you'd come out even. [m2b] That's [m2c] at the money. [m3] And at $45, you wouldn't use it, [m3b] so it's [m3c] out of the money. Then its whole price is time value. [ask] On the exam, you may need to split a price yourself. [f1] Say that an option costs $9.50. [f2] The stock is at $62, and you can buy it for $55. [f2b] So $7 is intrinsic value. [f3] Take that away, and [ti3] the rest, [f3b] $2.50, is time value.

## The two prices (prices)

```screen
# A call likes __@ti1 a high stock price__ and __@ti2 a low exercise price__
svg h=420
<g data-at="one" data-fx="fade"><text x="560" y="34" class="ax">One change at a time</text></g><g data-at="st" data-fx="fade"><text x="1180" y="34" class="ax" hl="st2">The call, from $6.88</text></g>
<g data-at="s" data-fx="fade"><text x="0" y="163">Stock price</text><path d="M560 150H1060" stroke="var(--line)" stroke-width="6" stroke-linecap="round" /><circle cx="720" cy="150" r="14" fill="var(--quiet)" /><text x="720" y="216" text-anchor="middle" class="ax">$50</text></g>
<path data-at="sb" data-fx="draw" d="M736 150H880" stroke="var(--green)" stroke-width="6" pathLength="1000" stroke-dasharray="1000" />
<g data-at="sb+0.5" data-fx="fade"><circle cx="880" cy="150" r="18" fill="var(--green)" /><text x="880" y="216" text-anchor="middle">$55</text></g>
<g data-at="sp" data-fx="fade"><text x="1180" y="163" font-weight="500" ring="sp2">$10.23</text><text x="1370" y="163" class="ax">Up</text></g>
<g data-at="k" data-fx="fade"><text x="0" y="343">Exercise price</text><path d="M560 330H1060" stroke="var(--line)" stroke-width="6" stroke-linecap="round" /><circle cx="720" cy="330" r="14" fill="var(--quiet)" /><text x="720" y="396" text-anchor="middle" class="ax">$50</text></g>
<path data-at="kb" data-fx="draw" d="M736 330H880" stroke="var(--green)" stroke-width="6" pathLength="1000" stroke-dasharray="1000" />
<g data-at="kb+0.5" data-fx="fade"><circle cx="880" cy="330" r="18" fill="var(--green)" /><text x="880" y="396" text-anchor="middle">$55</text></g>
<g data-at="kp" data-fx="fade"><text x="1180" y="343" font-weight="500" ring="kp2=black">$4.81</text><text x="1370" y="343" class="ax">Down</text></g>
text @only These two set __@only2* the intrinsic value__
```

Now let's move the six, [one] one at a time. [st] We start at [st2] $6.88 every time, and the new prices come from the formula. First, the stock price. [s] It's at $50. [sb] Move it up to $55. You have the right to buy at $50, and that just became a better deal. [sp] So [ti1] the call goes up, to [sp2] $10.23. Next is the exercise price, the price that you'd pay. [k] Put the stock back at $50, [kb] and make the exercise price $55. Now you'd have to pay more for the same thing, [kp] so [ti2] the call drops to [kp2] $4.81. [only] Those two are the easy ones, because they set [only2] the intrinsic value. The other four change only the time value.

## Time (time)

```screen
# More time means __@ti1 more chances__
[left 40]
image hourglass 1:1 w=440
[right]
table Time that is left | The call
- @a One year | $6.88
- @b Two years | ((@b2 $10.14))
list plain
- @c The stock has __@c2 longer to go up__
- @d You still can't lose more than __@d2 you paid__
```

Third, give it more time. [a] With one year, the call costs $6.88. [b] With two years, [ti1] there are more chances. [c] The stock has [c2] longer to go up, [d] and you still can't lose more than [d2] you paid. [b2] So the call goes up, to $10.14.

## Interest and dividends (rate)

```screen
# A higher rate makes __@ti1 the $50 cheaper__
table Interest rate | The $50, in today's dollars | The call
- @a 4% | @a2 About $48 | @a3 $6.88
- @b 6% | @b2 __@b3 About $47__ | ((@b4 $7.36))
text @c You pay the $50 __@c2* a year from now__
--- @div
# A dividend goes to __@ti2 the stockholders, not to you__
[left 42]
image milk-dividend 1:1 w=450
[right]
table Dividends each year | The call
- @d None | $6.88
- @e 2% of the stock price | ((@e2=black $6.28))
list plain
- @f The cash leaves, and __@f2=yellow the stock drops__
```

Fourth, the risk-free interest rate. This is the one that people try to memorize, so let's reason it out instead. [c] You don't pay the $50 today. You pay it [c2] a year from now. [a] So at 4%, [a2] that costs you about $48 in today's dollars. [a3] And the call is $6.88. [b] Now raise the rate to 6%. [b2] The same $50 costs you only [b3] about $47 today. So [ti1] a higher rate makes it cheaper to buy the stock later, [b4] and the call goes up a little, to $7.36. [div] Fifth, dividends. [d] So far, Bear hasn't paid any. [e] Say that it pays 2% a year. [f] That cash leaves the company, so [f2] the stock price drops. [ti2] The stockholders got the cash. You didn't, because all you have is an option. [e2] So the call goes down, to $6.28.

## Why a wild stock is worth more (vol)

```screen
# Volatility is how much the stock __@ti3 swings__
[left 42]
image coaster 1:1 w=460
[right]
big @q1 For a stockholder, big swings // are usually __@q2=yellow bad__
text @q3 So why would you __@q4 pay more__ for them?
--- @wild
# A wild stock is __@ti1 worth more to you__
svg h=590
<g data-at="c1" data-fx="fade"><text x="370" y="40" text-anchor="middle" font-weight="500">A calm stock</text></g>
<g data-at="w1" data-fx="fade"><text x="1130" y="40" text-anchor="middle" font-weight="500">A wild stock</text></g>
<g data-at="c1"><column x="230" y="400" width="280" height="60" class="gray" /></g>
<g data-at="w1"><column x="990" y="220" width="280" height="240" class="green" /></g>
<path d="M60 462H680M820 462H1440" stroke="var(--text)" stroke-width="3" />
<g data-at="c1" data-fx="fade"><text x="370" y="380" text-anchor="middle" ring="c1b=black">$5</text><text x="370" y="512" text-anchor="middle">Goes up to $55: you make $5</text></g>
<g data-at="w1" data-fx="fade"><text x="1130" y="200" text-anchor="middle" ring="w1b">$20</text><text x="1130" y="512" text-anchor="middle">Goes up to $70: you make $20</text></g>
<g data-at="c2" data-fx="fade"><text x="370" y="566" text-anchor="middle" class="ax" hl="c2b">Goes down to $45: you walk away</text></g>
<g data-at="w2" data-fx="fade"><text x="1130" y="566" text-anchor="middle" class="ax" hl="w2b">Goes down to $30: you walk away</text></g>
--- @slide
# That's __@ti2 the extra $1.91__
[left 40]
image option-shares 1:1 w=440
[right]
table Volatility | The call
- @v1 30%, in the morning | $6.88
- @v2 40%, after the news | ((@v3 $8.79))
list plain
- @why The upside got __@whyb bigger__
- @why2 The downside __@why2b stopped at the same place__
```

And that leaves volatility, which is how much the stock [ti3] swings around. [q1] If you own the stock, that's usually [q2] a bad thing. [q3] So why would you [q4] pay more for it? [wild] Think of two stocks at $50. [c1] The calm one ends the year at $55 or $45. If it's $55, you make [c1b] $5. [c2] If it's $45, [c2b] you walk away. [w1] The wild one ends at $70 or $30. If it's $70, you make [w1b] $20. [w2] And if it's $30? [w2b] You walk away, exactly like before. The bigger drop didn't cost you a penny more. So for an option, a wild stock is [ti1] worth more. [slide] Now look at your phone again. [v1] In the morning, Bear's volatility was 30%. [v2] After the news, people expected bigger swings, so it went to 40%. [v3] And the call went to $8.79. [ti2] That's the extra $1.91. [why] The upside got [whyb] bigger, [why2] and the downside [why2b] stopped at the same place. So the option was worth more, and the stock never had to move.

## Two real companies (real)

```screen
# Companies __@ti1 use this model__, too
[left 42]
image option-rules-at-grant 1:1 w=460
[right]
big @emp They give stock options // to __@emp2 their employees__
text @val Then they value the options, // and __@val2 expense them__
--- @two
# Two companies, and __@ti4 two kinds of stock__
logo tesla | @ko coca-cola
table left For options granted in 2024 | Tesla | Coca-Cola
- @a Volatility | @a1 __@a2 59%__ | @a3 __@a4 17%__
- @b Dividends, each year | @b1 None | @b2 3.2% of the price
- @c Time until they are used | @c1 4.3 years | @c2 6 years
small Each company's own estimates, from its Form 10-K for 2024
--- @cents
# For each $1 of exercise price, an option was worth
logo tesla | @e coca-cola
columns h=400 $ max=0.6
- @d green Tesla | ((@d1 0.49))
- @e Coca-Cola | ((@e1=black 0.17))
text @rr Volatility made __@rr2* most of the difference__
small $114.29 on an average exercise price of $235.22, and $10.28 on $60.28
--- @asm
# The model takes __@ti3 some things for granted__
list plain
- @f Volatility and the interest rate __@f1 stay the same__
- @g The stock price can't go __@g1 below zero__
- @h You can use the option __@h1 only on the last day__
- @j It costs nothing __@j1 to trade__
```

[ti1] Companies use this model, too. [emp] When they give stock options to [emp2] their employees, [val] they have to put a value on them, and then [val2] expense it. [two] In 2024, Tesla did that, [ko] and so did Coca-Cola. But their stocks are [ti4] very different. [a] Look at the volatility that each one expected. [a1] Tesla used [a2] 59%. [a3] Coca-Cola used [a4] 17%. [b] Tesla [b1] paid no dividends, [b2] and Coca-Cola did. [c] And Coca-Cola's options had [c2] more time, [c1] not less. [cents] So what were they worth? [d] Tesla's options were worth [d1] 49 cents for each dollar of the exercise price. [e] Coca-Cola's were worth [e1] 17 cents. Coca-Cola's had more time, but Tesla's stock swings a lot more, [rr] and that made [rr2] most of the difference. [asm] The model does take [ti3] some things for granted, and the exam may ask for them. [f] It says that volatility and the interest rate [f1] stay the same. [g] It says that the stock price moves up and down in percentages, so it can't go [g1] below zero. [h] You can use the option [h1] only on the last day. [j] And it costs nothing [j1] to trade.

## Turn it around: a put (put)

```screen
# A __@ti1* put__ is the right to sell
[left 40]
image share-drop 1:1 w=440
[right]
table Your put on Bear Co. | Amount
- @a You can sell for | $50
- @b The stock drops to | @b2 (45)
- (total) @c Intrinsic value | ((@c2 $5))
--- @flip
# Four of these flip, and __@ti2 one does not__
table left When this goes up | A call | A put
- @d Stock price | Up | @d2 __@d3 Down__
- @e Exercise price | Down | @e2 __@e3 Up__
- @f Interest rate | Up | @f2 __@f3 Down__
- @g Dividends | Down | @g2 __@g3 Up__
- (hl@same) @h Volatility | Up | @h2 Up
--- @wait
# More time __@ti3=yellow usually__ helps a put
table left More time | What it does for a put
- @j The stock has longer to fall | @j1 __@j2 Helps__
- @k You wait longer for your cash | @k1 __@k2=yellow Hurts__
text @m If the stock is already far down, // the wait __@m1=yellow can matter more__
```

Now for the other kind of option. [ti1] A put is the right to sell at a set price. So you want the stock to drop. [a] Say that you can sell Bear's stock for $50, [b] and it [b2] drops to $45. [c] Then the put has [c2] $5 of intrinsic value. [flip] For a put, turn each answer around. [d] If the stock goes up, [d2] a put is worth [d3] less. [e] If the exercise price goes up, [e2] you get to sell for [e3] more. [f] If the interest rate goes up, [f2] the cash that you'll get later is worth [f3] less today. [g] Dividends pull the stock down, [g2] and that's [g3] good for a put. [h] And volatility? [h2] A put stops losing at the same place as a call, so bigger swings help it, too. [same] That's [ti2] the only row where they agree. [wait] So what about time? [ti3] Usually, more of it helps a put. [j] The stock has longer to fall, [j1] [j2] and that helps. [k] But you also wait longer for your cash, [k1] [k2] and that hurts. [m] If the stock has already dropped a long way, the wait [m1] can matter more. So for a call, more time helps, and for a put, it usually does.

## What would the holder want? (recap)

```screen
# Ask what __@ti1 the holder__ would want
recap
- @k1 :shield: The most that you can lose | @k1b __@k1c* What you paid__
- @k2 :coins: Worth something right now | @k2b __@k2c* Intrinsic value__
- @k3 :hourglass: The rest of the price | @k3b __@k3c* Time value__
- @k4 :trending-up: A call wants | @k4b A high stock price, __@k4c* a low cost__
- @k5 :trending-down: A put wants | @k5b __@k5c* The opposite__
- @k6 :activity: Both of them want | @k6b __@k6c* Bigger swings__
```

So you don't need the formula. You need to ask what [ti1] the holder would want. [k1] The most that you can lose [k1b] is [k1c] what you paid. [k2] What you'd get right now [k2b] is [k2c] intrinsic value. [k3] The rest [k3b] is [k3c] time value, and it runs out. [k4] A call wants [k4b] the stock price to be high, and [k4c] the cost of buying it to be low. [k5] A put wants [k5b] [k5c] the opposite. [k6] And both of them want [k6b] [k6c] bigger swings.

## Where to go next (outro)

[links] So when somebody changes one of the six, ask if the holder would smile. [next] In the next video, we'll see how much a company should borrow. Debt is the cheapest money that it can get, up to a point, and we'll find that point.
