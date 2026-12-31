---
number: 8.5
title: Stock options // from grant to exercise
subtitle: Twelve thousand options, followed to the end
bear: rocket
links: Stock Compensation: the chapter, its practice questions, and a simulation
---

## A letter from Koala (hook)

```screen
[left 42]
image letter 1:1 w=440
[right]
doc Koala Inc. ;; Your stock options, January 1
- @a Your price for a share | $20
- @b Today's price for a share | $20
- @c You can use them after | 3 years
- (hl@d+0.5) @d Worth if you used one today | $0
```

You work for Koala, and one day it sends you a letter. It's giving you stock options. [a] You'll be able to buy its shares at $20 each. So you look up the stock, [b] and it's selling for $20. Anybody can buy it at that price. [c] And you can't even use the options for another three years. [d] So what are they worth? If you used one today, you'd make nothing. Koala didn't spend any cash on them, either. But it's going to record a cost of $60,000. [title] Let's see where that number comes from. We'll follow these options from the day they're granted to the day they're used, with every entry on the way.

## The chance is worth something (value)

```screen
# You can win, but you can't lose
chart h=540 x=0..40 y=0..20:10 $ xt="0 $0, 20 $20, 40 $40" right=60
- @flat gray line 0,0 20,0
- @up green line 20,0 40,20
- @th green dot 30,10 at=31.2,8.2 ;; $10 ahead
small Price of a share in three years, and your gain on each option
--- @fair
# Koala measures the options once, on day one
[left 68]
table left | Amount
- @n Options granted | 12,000
- @f Fair value of each option | $5
- (total) @t Total cost | @t1 $60,000
note @once It never changes after that ;; Even if the stock doubles, or drops to $3
[right]
image currency-option-floor 1:1 w=380
```

Look at what could happen by the third year. [flat] If the stock is at $20 or less, you just don't use the option. You've lost nothing. [up] But if it goes to $30, you still pay $20, and [th] you're $10 ahead. If it goes to $40, you're $20 ahead. You can win, and you can't lose. A chance like that is worth something, even on the first day. That's its fair value. What you'd get if you used it right now is called the intrinsic value, and that's the zero. [fair] Koala's cost is the fair value. You won't have to calculate it on the exam, because they'll give it to you. [n] Koala granted 12,000 options to its managers, [f] and each one was worth $5 on the grant date. [t] So the total cost [t1] is $60,000. [once] And that $5 is final. Koala never measures these options again, whatever the stock does.

## Three years of work (spread)

```screen
# Koala pays with options, and it gets three years of work
timeline 0..5 pad=60
- @g 0 Grant date ;; Measure
- @s span green 0..3 Service period
- @v 3 Vest ;; The managers have earned them
- @x 5 Exercise ;; Buy the shares
--- @entry
# The other side of the cost is equity
[left 66]
journal Year 1
- @dr Dr Compensation expense | 20,000
- @cr Cr Paid-in capital, stock options | 20,000
eq @calc $60,000 ÷ 3 years **= $20,000 a year**
[right]
image npv-cash-ladder 1:1 w=380
```

In FAR, when a company paid for something with its stock, it usually got it on the same day. Here, it gets it slowly. [g] The options are granted on January 1. [s] Then the managers have to stay for three years. That's the service period. [v] At the end of it, they've earned the options, and we say that they vest. When they all vest on the same day, it's called cliff vesting. [x] After that, they can use them whenever they like. That's called exercising the option. Koala gets the work during those three years, so that's when it records the cost. [entry] [calc] $60,000 over three years is $20,000 a year. [dr] Debit compensation expense. [cr] And the credit isn't cash, and it isn't a liability. Koala will settle this with its own shares, so it goes to equity, in paid-in capital for stock options. The expense takes equity down by $20,000, and this brings it back up. So the total doesn't move, but net income is lower.

## When people leave (leave)

```screen
# In Year 2, some of the managers leave
svg h=490
<text class="ax" x="625.0" y="30" text-anchor="middle">Year 1</text>
<text class="ax" x="1035.0" y="30" text-anchor="middle">Year 2</text>
<text class="ax" x="1445.0" y="30" text-anchor="middle">Year 3</text>
<text x="0" y="166" font-weight="500">10,800 options</text><text class="ax" x="0" y="214">Still here</text>
<text x="0" y="366" font-weight="500">1,200 options</text><text class="ax" x="0" y="412">People who left</text>
<column x="430" y="56" width="390" height="250" class="gray" data-at="y1a" /><g data-at="y1a"><text x="625.0" y="196.0" text-anchor="middle">$18,000</text></g>
<column x="430" y="326" width="390" height="90" class="gray" data-at="y1b" /><g data-at="y1b"><text x="625.0" y="386.0" text-anchor="middle">$2,000</text></g>
<g data-at="back"><rect x="426" y="322" width="398" height="98" fill="#ffffff" /></g><bar x="430" y="326" width="390" height="90" class="hatch" data-at="back" /><g data-at="back"><text x="625.0" y="468" text-anchor="middle">Take back $2,000</text></g>
<column x="840" y="56" width="390" height="250" class="green" data-at="y2" /><g data-at="y2"><text x="1035.0" y="196.0" text-anchor="middle">$18,000</text></g>
<column x="1250" y="56" width="390" height="250" class="gray" data-at="y3" /><g data-at="y3"><text x="1445.0" y="196.0" text-anchor="middle">$18,000</text></g>
<g data-at="sum"><text x="1640" y="468" text-anchor="end">10,800 × $5 <tspan font-weight="500">= $54,000</tspan></text></g>
eq @e1 $18,000 for Year 2 | @e2 - $2,000 from Year 1 | @e3 **= $16,000**
```

In Year 2, a few managers quit, and they take nothing with them. They were holding 1,200 of the options, and those are forfeited. So let's split Year 1's cost. [y1a] $18,000 of it was for the people who stayed, [y1b] and $2,000 was for the people who left. The ones who left never earned their options, so Koala takes that part back. [back] It takes back $2,000, and no more. It never recorded the other two years for them, so there's nothing else to undo. [y2] And for the people who are still here, Year 2 costs another $18,000. [e1] So Year 2's expense is $18,000, [e2] minus the $2,000, [e3] and that's $16,000. [y3] In Year 3, nobody leaves, so it's $18,000 again. Now add up what's left. [sum] It's $54,000, and that's 10,800 options at $5 each.

## Two ways to count people who leave (policy)

```screen
# Koala could have guessed who would leave
table Expense, with forfeitures | As they occur | Estimated up front
- @p1 Year 1 | $20,000 | @p1a $19,000
- @p2 Year 2 | 16,000 | @p2a 17,000
- @p3 Year 3 | 18,000 | 18,000
- (total) @p4 Total | $54,000 | $54,000
```

That was one way to do it. Koala waited until somebody left. That's called accounting for forfeitures as they occur. A company can also choose to estimate them up front, and the exam will tell you which one it picked. [p1] Say that on the first day, Koala expects to lose 600 options. That leaves 11,400, so the total cost is $57,000, [p1a] and Year 1 gets $19,000. [p2] Then the 1,200 leave in Year 2, and Koala changes its estimate. The total should be $54,000, so two years should be $36,000. It already has 19, [p2a] so Year 2 gets $17,000. [p3] Year 3 is the same. [p4] And so is the total. Either way, only the options that vest cost anything.

## The day they buy the shares (exercise)

```screen
# The share price is $35, and it isn't in the entry
[left 66]
journal Year 5, all 10,800 options
- @j1 Dr Cash | 216,000
- @j2 Dr Paid-in capital, stock options | 54,000
- @j3 Cr Common stock, $1 par | 10,800
- @j4 Cr Paid-in capital | 259,200
[right]
image working-capital-pipes 1:1 w=380
--- @exp
# If nobody uses the options, the expense stays
[left 66]
journal If they expire
- Dr Paid-in capital, stock options | 54,000
- Cr Paid-in capital | 54,000
[right]
image capital-mix-scale 1:1 w=380
```

In Year 5, the stock is at $35, and the managers use all 10,800 options. [j1] They pay $20 a share, so Koala gets $216,000. [j2] The options are gone, so take their $54,000 out of paid-in capital. [j3] Then issue the shares. The par value is $1 each, so that's $10,800. [j4] And the rest goes to ordinary paid-in capital. Where's the $35? It isn't there. It's a nice day for the managers, but Koala's cost was settled on the first day. There's no gain or loss here, and no more expense. [exp] And what if the stock had stayed under $20, and the options ran out? Koala still got three years of work. So the expense stays, and the $54,000 just moves over inside equity.

## The whole life of an option (recap)

```screen
# Measure once, and count the people who stay
recap
- @k1 Grant date | @k1b Fair value, one time
- @k2 Service period | @k2b Spread the cost
- @k3 Somebody leaves early | @k3b Take back what you recorded
- @k4 Exercise | @k4b Cash and options in, shares out
```

So here's the whole life of an option. [k1] On the grant date, [k1b] measure the fair value, one time. [k2] Over the service period, [k2b] spread that cost. [k3] If somebody leaves early, [k3b] take back what you recorded for them, and stop there. [k4] And when they use the options, [k4b] the cash and the options go into the price of the shares.

## One from the book (question)

Now you try one. Panda has 20,000 options worth $6 each, over four years, and some people leave in Year 2. Watch for one number that you don't need. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# Find the total so far, then take off Year 1
[left 58]
eq @w0 20,000 - 2,000 **= 18,000 options**
table Panda's options | Cost
- @w1 18,000 × $6 × 2/4 | $54,000
- @w2 Recorded in Year 1 | (30,000)
- (total) @w3 Year 2 | $24,000
[right]
answers
- @x1 $18,000 ;; Takes back all $12,000
- @ok $24,000
- @x2 $27,000 ;; Keeps $3,000 from Year 1
- @x3 $30,000 ;; Forgets that anyone left
```

[w0] There are 18,000 options left. [w1] At $6 each, with two years out of four done, the cost so far should be $54,000. [w2] Panda recorded $30,000 in Year 1. [w3] So Year 2 is $24,000. [ok] The number that you didn't need was the 10% that usually leave. Panda counts people as they go, so a guess doesn't matter. [x1] $18,000 takes back the full $12,000 for the people who left, but only $3,000 of that was ever recorded. [x2] $27,000 is right for the people who stayed, and it forgets to take back the $3,000. [x3] And $30,000 acts as if nobody left at all.

## Where to go next (outro)

So the next time that somebody gives you options, remember that a chance has a price, even on the first day. [links] The full chapter is free on cpabear.com, along with practice questions, and a simulation where the options vest a piece at a time. [next] In the next video, two managers both miss their targets. One of them costs the company nothing, and the other one costs it $27,000. [date] See you there.
