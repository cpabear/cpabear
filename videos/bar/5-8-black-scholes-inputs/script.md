---
number: 5.8
title: What moves an option's price: // Black-Scholes without // the formula
subtitle: Six inputs, moved one at a time
bear: crystal-ball
question: MCQ-BAR-00318
---

## The stock didn't move (hook)

```screen
# The stock stayed put, and the option did not
[left 50]
image option-shares 1:1 w=440
[right]
table Bear Co. | Morning | Night
- @s The stock | $50.00 | @s2 $50.00
- (hl@h) @o The option | $6.88 | @o2 $8.79
```

[s] It's morning, and Bear Co.'s stock is at $50. [o] You buy an option for $6.88. It gives you the right to buy the stock at $50, a year from now. At noon, there's news. The company might be sold, and it might not. The stock jumps around all afternoon, and that night, you look at your phone. [s2] The stock is at $50, right where it started. [o2] But the option is worth $8.79. [h] You're up almost two dollars, on a stock that didn't move. [title] In this video, we'll find out what else goes into that price, and you'll be able to answer the exam's questions about it without ever touching the formula.

## What you're really buying (what)

```screen
# You can lose $6.88, and no more
[left 66]
chart h=600 x=30..80 y=-10..30:10 $ xt="30 $30, 40 $40, 50 $50, 60 $60, 70 $70, 80 $80"
- @ax hline gray 0
- @flat line gray 30,-6.88 50,-6.88
- @up line green 50,-6.88 80,23.12
[right]
note @loss Below $50 ;; You throw it away, and lose the $6.88
note @gain Above $50 ;; Every dollar that it rises is yours
[full]
small @flat Your gain or loss on the call, by the stock's price at the end of the year
```

In FAR, when an option had a fair value, the question gave it to you. Here, you need to know what's behind the number. An option to buy is called a call. So let's look at what you get. [flat] Say that the stock drops to $40. Would you use your right to buy it for 50? No. You'd let it go. [loss] You're out the $6.88 that you paid, and that's the worst that can happen, even if the stock goes to zero. [ax] [up] But if it goes up, [gain] you get all of it, dollar for dollar. That lopsided shape is what you're paying for. Now, there's a famous formula for the price, called Black-Scholes. It's for an option that you can use only on the last day, and it takes six inputs. The exam won't ask you to solve it. It'll ask what happens when one of the six moves.

## Two parts to every price (parts)

```screen
# Part of the price is there already, and part is hope
[left 66]
stack max=10.23 The call when the stock is at $55: $10.23
- @i gray 5 $5.00 ;; Intrinsic value
- @t green 5.23 $5.23 ;; Time value
note @z At $50, all $6.88 was time value ;; @z2 On the last day, there is no time value left
[right]
image currency-option-floor 1:1 w=380
--- @ask
# Your turn: how much is time value?
[left 56]
table A different call | Amount
- @f1 The stock is at | $62.00
- @f2 You can buy it at | $55.00
- @f3 The option costs | $9.50
[right]
countdown
image coin-swap 1:1 w=290
--- @done
# $2.50 is time value
[left 66]
stack max=9.5 The price of the call: $9.50
- @a1 gray 7 $7.00 ;; $62 - $55
- @a2 green 2.5 $2.50 ;; The rest
[right]
image forecast-hedge-shield 1:1 w=380
```

One idea first, because it helps with all of them. Every option price has two parts. Suppose that Bear's stock is at $55, and the call costs $10.23. If you had to use it this minute, you'd buy at 50, and have something worth 55. [i] That's $5, and it's called intrinsic value. It can't go below zero, because you'd just walk away. [t] The other $5.23 is time value. You're paying for the chance that it gets better. [z] When the stock was at $50, there was nothing to gain that minute, so the whole price was time value. [z2] And every day, a little of it melts away. [ask] Your turn. [f1] A stock is at $62. [f2] You can buy it at $55, [f3] and the option costs $9.50. How much of that is time value? [stop] Stop the video here, and work it out. [pause 8] [done] [a1] $62 less $55 is $7. [a2] The other $2.50 is time value.

## The two prices (prices)

```screen
# The two prices pull in opposite directions
svg h=420
<text x="560" y="34" class="ax">One change at a time</text><text x="1240" y="34" class="ax">Option price, from $6.88</text>
<g data-at="s" data-fx="fade"><text x="0" y="163">Stock price</text><path d="M560 150H1120" stroke="var(--line)" stroke-width="6" stroke-linecap="round" /><circle cx="760" cy="150" r="14" fill="var(--quiet)" /><text x="760" y="216" text-anchor="middle" class="ax">$50</text></g>
<path data-at="sb" data-fx="draw" d="M776 150H920" stroke="var(--green)" stroke-width="6" pathLength="1000" stroke-dasharray="1000" />
<g data-at="sb+0.5" data-fx="fade"><circle cx="920" cy="150" r="18" fill="var(--green)" /><text x="920" y="216" text-anchor="middle">$55</text></g>
<g data-at="sp" data-fx="fade"><text x="1240" y="163" font-weight="500">$10.23</text><text x="1420" y="163" class="ax">up</text></g>
<g data-at="k" data-fx="fade"><text x="0" y="343">Exercise price</text><path d="M560 330H1120" stroke="var(--line)" stroke-width="6" stroke-linecap="round" /><circle cx="760" cy="330" r="14" fill="var(--quiet)" /><text x="760" y="396" text-anchor="middle" class="ax">$50</text></g>
<path data-at="kb" data-fx="draw" d="M776 330H920" stroke="var(--green)" stroke-width="6" pathLength="1000" stroke-dasharray="1000" />
<g data-at="kb+0.5" data-fx="fade"><circle cx="920" cy="330" r="18" fill="var(--green)" /><text x="920" y="396" text-anchor="middle">$55</text></g>
<g data-at="kp" data-fx="fade"><text x="1240" y="343" font-weight="500">$4.81</text><text x="1420" y="343" class="ax">down</text></g>
note @only These two set the intrinsic value ;; Everything else works through time value
```

Now let's move the six, one at a time. We start at $6.88 every time, and the prices come from the formula. First, the stock price. [s] It's at $50. [sb] Move it up to 55. Well, you have the right to buy at 50, and that just became a better deal. [sp] So the call goes up, to $10.23. Next is the exercise price, the price that you'd pay. [k] Put the stock back at 50, [kb] and make the exercise price 55. Now you'd have to pay more for the same thing, [kp] so the call drops to $4.81. [only] Those two are the easy ones, because they set the intrinsic value. The other four only change what the future is worth.

## Time, interest, and dividends (three)

```screen
# Three that change what waiting is worth
svg h=570
<text x="560" y="34" class="ax">One change at a time</text><text x="1240" y="34" class="ax">Option price, from $6.88</text>
<g data-at="t" data-fx="fade"><text x="0" y="143">Time left</text><path d="M560 130H1120" stroke="var(--line)" stroke-width="6" stroke-linecap="round" /><circle cx="660" cy="130" r="14" fill="var(--quiet)" /><text x="660" y="196" text-anchor="middle" class="ax">1 year</text></g>
<path data-at="tb" data-fx="draw" d="M676 130H940" stroke="var(--green)" stroke-width="6" pathLength="1000" stroke-dasharray="1000" />
<g data-at="tb+0.5" data-fx="fade"><circle cx="940" cy="130" r="18" fill="var(--green)" /><text x="940" y="196" text-anchor="middle">2 years</text></g>
<g data-at="tp" data-fx="fade"><text x="1240" y="143" font-weight="500">$10.14</text><text x="1420" y="143" class="ax">up</text></g>
<g data-at="r" data-fx="fade"><text x="0" y="323">Interest rate</text><path d="M560 310H1120" stroke="var(--line)" stroke-width="6" stroke-linecap="round" /><circle cx="760" cy="310" r="14" fill="var(--quiet)" /><text x="760" y="376" text-anchor="middle" class="ax">4%</text></g>
<path data-at="rb" data-fx="draw" d="M776 310H920" stroke="var(--green)" stroke-width="6" pathLength="1000" stroke-dasharray="1000" />
<g data-at="rb+0.5" data-fx="fade"><circle cx="920" cy="310" r="18" fill="var(--green)" /><text x="920" y="376" text-anchor="middle">6%</text></g>
<g data-at="rp" data-fx="fade"><text x="1240" y="323" font-weight="500">$7.36</text><text x="1420" y="323" class="ax">up</text></g>
<g data-at="d" data-fx="fade"><text x="0" y="503">Dividends</text><path d="M560 490H1120" stroke="var(--line)" stroke-width="6" stroke-linecap="round" /><circle cx="580" cy="490" r="14" fill="var(--quiet)" /><text x="580" y="556" text-anchor="middle" class="ax">0%</text></g>
<path data-at="db" data-fx="draw" d="M596 490H800" stroke="var(--green)" stroke-width="6" pathLength="1000" stroke-dasharray="1000" />
<g data-at="db+0.5" data-fx="fade"><circle cx="800" cy="490" r="18" fill="var(--green)" /><text x="800" y="556" text-anchor="middle">2%</text></g>
<g data-at="dp" data-fx="fade"><text x="1240" y="503" font-weight="500">$6.28</text><text x="1420" y="503" class="ax">down</text></g>
```

[t] Give it more time. [tb] With two years instead of one, there's more time for the stock to go up, and you still can't lose more than you paid. [tp] So it's $10.14. [r] Then the risk-free interest rate. This is the one that people have to memorize, so let's reason it out instead. You don't pay the $50 today. You pay it in a year. [rb] When rates go up, that $50 costs you less in today's dollars, just like any payment that's a year away. [rp] So the call goes up a little, to $7.36. [d] And dividends. [db] When a company pays one, that cash leaves the company, so the stock price drops. The stockholders got the cash. You didn't. You've only got an option. [dp] So the call goes down, to $6.28.

## Why a wild stock is worth more (vol)

```screen
# A wilder stock is worth more to you
svg h=590
<g data-at="c1" data-fx="fade"><text x="370" y="40" text-anchor="middle" font-weight="500">A calm stock</text></g>
<g data-at="w1" data-fx="fade"><text x="1230" y="40" text-anchor="middle" font-weight="500">A wild stock</text></g>
<g data-at="c1"><column x="230" y="400" width="280" height="60" class="gray" /></g>
<g data-at="w1"><column x="1090" y="220" width="280" height="240" class="green" /></g>
<path d="M60 462H680M920 462H1540" stroke="var(--text)" stroke-width="3" />
<g data-at="c1" data-fx="fade"><text x="370" y="380" text-anchor="middle">$5</text><text x="370" y="512" text-anchor="middle">Goes up to $55: you make $5</text></g>
<g data-at="w1" data-fx="fade"><text x="1230" y="200" text-anchor="middle">$20</text><text x="1230" y="512" text-anchor="middle">Goes up to $70: you make $20</text></g>
<g data-at="c2" data-fx="fade"><text x="370" y="566" text-anchor="middle" class="ax">Goes down to $45: you walk away</text></g>
<g data-at="w2" data-fx="fade"><text x="1230" y="566" text-anchor="middle" class="ax">Goes down to $30: you walk away</text></g>
--- @slide
# That was the extra $1.91
svg h=230
<text x="560" y="34" class="ax">One change at a time</text><text x="1240" y="34" class="ax">Option price, from $6.88</text>
<g data-at="v" data-fx="fade"><text x="0" y="143">Volatility</text><path d="M560 130H1120" stroke="var(--line)" stroke-width="6" stroke-linecap="round" /><circle cx="760" cy="130" r="14" fill="var(--quiet)" /><text x="760" y="196" text-anchor="middle" class="ax">30%</text></g>
<path data-at="vb" data-fx="draw" d="M776 130H920" stroke="var(--green)" stroke-width="6" pathLength="1000" stroke-dasharray="1000" />
<g data-at="vb+0.5" data-fx="fade"><circle cx="920" cy="130" r="18" fill="var(--green)" /><text x="920" y="196" text-anchor="middle">40%</text></g>
<g data-at="vp" data-fx="fade"><text x="1240" y="143" font-weight="500">$8.79</text><text x="1420" y="143" class="ax">up</text></g>
note @why The upside grows, and the downside stops ;; @why2 So more uncertainty raises the price
```

And that leaves volatility, which is how much the stock swings around. Usually, that's a bad thing. So why would you pay more for it? Think of two stocks at $50. [c1] The calm one ends the year at 55 or 45. If it's 55, you make $5. [c2] If it's 45, you walk away. [w1] The wild one ends at 70 or 30. If it's 70, you make $20. [w2] And if it's 30? You walk away, exactly like before. The bigger drop didn't cost you a penny more. [slide] So put it on the slider. [v] Bear's volatility was 30%. [vb] After the news at noon, people expected bigger swings, so it went to 40. [vp] And the call went to $8.79. That's the price on your phone. [why] The upside got bigger, and the downside stopped at the same place. [why2] So the option was worth more, and the stock never had to move.

## Now turn it around: a put (put)

```screen
# Four of these flip for a put, and one does not
table left When this goes up | A call | A put
- @a Stock price | Up | @a2 Down
- @b Exercise price | Down | @b2 Up
- @c Interest rate | Up | @c2 Down
- @d Dividends | Down | @d2 Up
- (hl@same) @e Volatility | Up | @e2 Up
```

One more kind of option. A put is the right to sell at a set price. So you want the stock to drop. Turn each answer around. [a] If the stock goes up, [a2] a put is worth less. [b] If the exercise price goes up, [b2] you get to sell for more, so it's worth more. [c] If the interest rate goes up, [c2] the money that you'll get later is worth less today, so the put goes down. [d] Dividends pull the stock down, [d2] and that's good for a put. [e] And volatility? [e2] A put stops losing at the same place as a call. It's got the same lopsided shape. So bigger swings help it, too. [same] That's the only row where they agree. What about time? More of it usually helps a put, too, but not always, so it isn't on the list.

## Reason it out (recap)

```screen
# Ask what the holder would want
recap
- @k1 The most you can lose | @k1b What you paid
- @k2 What it's worth right now | @k2b Intrinsic value, never below zero
- @k3 The rest of the price | @k3b Time value, zero on the last day
- @k4 A call wants | @k4b High stock price, low cost to buy
- @k5 Every option wants | @k5b Bigger swings
```

You don't need the formula. You need to ask what the holder would want. [k1] The most you can lose [k1b] is what you paid. [k2] What you'd get right now [k2b] is intrinsic value. [k3] The rest [k3b] is time value, and it runs out. [k4] A call wants [k4b] the stock to be high, and the cost of buying it to be low. [k5] And every option wants [k5b] bigger swings.

## One from the book (question)

Here's one from the book. Polar has a call and a put on the same stock, and one change makes both of them worth more. You won't need any numbers. Just ask what each one wants. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# Only volatility helps both
[left 44]
table left If this goes up | Call | Put
- @a Volatility | Up | Up
- @b Interest rate | Up | Down
- @c Stock price | Up | Down
- @d Dividends | Down | Up
[right]
answers
- @ok Higher volatility of the stock price
- @x1 A higher risk-free interest rate ;; Helps only the call
- @x2 A higher current stock price ;; Helps only the call
- @x3 Higher expected dividends on the stock ;; Helps only the put
```

[a] Volatility makes both of them go up, because neither one can lose more than it cost. [ok] So that's the answer. [b] [x1] A higher interest rate helps the call, because the price that you'll pay later costs less today. For the put, that same price is what you'll receive, so it hurts. [c] [x2] A higher stock price is just what a call wants, and just what a put doesn't. [d] [x3] And higher dividends help only the put, because they pull the stock price down.

## Where to go next (outro)

You'll see these six inputs again in unit 8, because they're how a company puts a value on the stock options that it gives its employees. [links] The full chapter is free on cpabear.com, along with practice questions and a simulation on option pricing. [next] In the next video, we'll take a single risk, and follow it from the first time that somebody notices it to the day that the company does something about it. [date] See you there.
