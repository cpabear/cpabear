---
number: 4.6
title: How wrong can the plan be? // Tornado, scenarios, // and expected value
subtitle: Every number in a plan is a guess
bear: biplane
question: MCQ-BAR-00242
---

## Five guesses (hook)

```screen
# Is the plane worth $99,000, or isn't it?
[left 50]
image plane 1:1 w=440
[right]
table The plane | Worth
- @a If the plan is right | $99,000
- (hl@b2) @b If the summers are bad | -$140,000
```

Grizzly Air wants to buy a small plane, and sell sightseeing flights. Somebody made a plan, and it says that the plane would add $99,000 to the value of the company. [a] That's a very exact number. But look at what's inside it. How many people will buy a ticket? What will the pilot cost? There are five numbers in that plan, and all of them are guesses. [b] With a few bad summers, it doesn't make $99,000. [b2] It loses $140,000. [title] In this video, we'll find out which of the five guesses matters most, how wrong it can be before you shouldn't buy the plane, and what the plan is worth when you weigh the good years with the bad ones.

## What the plan says (base)

```screen
# The plan, with all five guesses
[left 68]
table tight The plan | In dollars
- @a 2,500 passengers a year × $70 | $175,000
- @c Fixed costs a year | (50,000)
- (total) @d Cash each year | $125,000
- @e Five years of it, in today's money, at 8% | $499,000
- @f Price of the plane | (400,000)
- (total) @g Net present value | $99,000
[right]
image working-capital-pipes 1:1 w=360
```

Here's the plan. [a] 2,500 passengers a year, and each one brings in $70 after the fuel. [c] The pilot and the hangar are $50,000 a year. [d] So the plane makes $125,000 a year, for five years. [e] Money that comes later is worth less, so you bring it back to today, at a discount rate of 8%. That's $499,000. [f] The plane costs $400,000. [g] What's left is the net present value, or NPV, $99,000. We'll do that calculation step by step in the next unit. For now, all you need is this: above zero, you buy the plane. Below zero, you don't.

## One guess at a time (ten)

```screen
# A 10% miss, one guess at a time
[left 68]
table If only this one is 10% worse | Net present value
- @a Passengers a year | $29,000
- @b Margin on each one | $29,000
- @c Fixed costs a year | $79,000
note @d Is 10% the right amount for each of them? ;; @d2 It sets the ticket price. It can't set the weather.
[right]
image factory 1:1 w=380
```

So let's be wrong on purpose. Change one number, leave all the others alone, and look at what happens. That's sensitivity analysis. [a] Take 10% off the passengers, and the $99,000 drops to $29,000. [b] Take 10% off the margin, and it's exactly the same, because you multiply the two together. [c] Raise the fixed costs by 10%, and it hardly moves. But there's a problem. [d] Is a 10% miss just as likely for all of them? [d2] Grizzly picks its own ticket price, and it knows what fuel costs. It doesn't know how many days it's going to rain. So give each number its own range, from as bad as it could reasonably get, to as good.

## The tornado (tor)

```screen
# Only one bar crosses zero
svg h=530
<g data-at="z" data-fx="fade"><path d="M870 74V520" stroke="var(--text)" stroke-width="3" /><text x="870" y="46" text-anchor="middle" font-weight="500">$0</text></g>
<text x="1187" y="46" text-anchor="middle" class="ax">Base $99,000</text>
<text data-at="a" data-fx="fade" x="0" y="130">Passengers a year</text><bar x="560" y="92" width="615" height="52" class="gray" data-at="a" /><bar x="1201" y="92" width="351" height="52" class="green" data-at="a" /><text data-at="a" data-fx="fade" x="536" y="130" text-anchor="end" class="ax">1,800</text><text data-at="a" data-fx="fade" x="1574" y="130" class="ax">2,900</text>
<text data-at="b" data-fx="fade" x="0" y="216">Margin on each one</text><bar x="995" y="178" width="180" height="52" class="gray" data-at="b" /><bar x="1201" y="178" width="120" height="52" class="green" data-at="b" /><text data-at="b" data-fx="fade" x="971" y="216" text-anchor="end" class="ax">$64</text><text data-at="b" data-fx="fade" x="1343" y="216" class="ax">$74</text>
<text data-at="c" data-fx="fade" x="0" y="302">Discount rate</text><bar x="1107" y="264" width="68" height="52" class="gray" data-at="c" /><bar x="1201" y="264" width="82" height="52" class="green" data-at="c" /><text data-at="c" data-fx="fade" x="1083" y="302" text-anchor="end" class="ax">10%</text><text data-at="c" data-fx="fade" x="1305" y="302" class="ax">6%</text>
<text data-at="d" data-fx="fade" x="0" y="388">Price of the plane</text><bar x="1091" y="350" width="84" height="52" class="gray" data-at="d" /><bar x="1201" y="350" width="56" height="52" class="green" data-at="d" /><text data-at="d" data-fx="fade" x="1067" y="388" text-anchor="end" class="ax">$430,000</text><text data-at="d" data-fx="fade" x="1279" y="388" class="ax">$380,000</text>
<text data-at="e" data-fx="fade" x="0" y="474">Fixed costs a year</text><bar x="1110" y="436" width="65" height="52" class="gray" data-at="e" /><bar x="1201" y="436" width="43" height="52" class="green" data-at="e" /><text data-at="e" data-fx="fade" x="1086" y="474" text-anchor="end" class="ax">$56,000</text><text data-at="e" data-fx="fade" x="1266" y="474" class="ax">$46,000</text>
<path d="M1187 74V520" stroke="var(--quiet)" stroke-width="3" />
```

And then you draw them, with the widest one on top. [a] For passengers, somewhere between 1,800 and 2,900. [b] For the margin, $64 to $74. [c] The discount rate, [d] the price of the plane, [e] and the fixed costs. Each bar goes from the bad end to the good end. It looks like a tornado, so that's what it's called. The wider the bar, the more that guess matters. [z] Now here's zero. Four of these bars never touch it. The hangar could cost as much as anybody thinks it might, and you'd still buy the plane. But passengers go right across. So where should Grizzly spend its time? Not on getting a better deal for the hangar. It should go find out how many people will really show up.

## Where does the answer flip? (flip)

```screen
# How far off can it be?
table Net present value is zero at | Plan | Flips at | Room
- (hl@a2) @a Passengers a year | 2,500 | 2,146 | 14%
- @b Margin on each one | $70 | $60.07 | 14%
- @c Price of the plane | $400,000 | $499,000 | 25%
```

You can turn the question around, too. Don't ask what happens if you're wrong. Ask how wrong you can be. [a] The net present value gets to zero at 2,146 passengers a year. [a2] That's 14% below the plan. So now it isn't about a formula anymore. Somebody at Grizzly can look at last summer and tell you if 2,146 is safe. [b] The margin could fall to about $60. That's 14%, too, but it's below anything that they think could happen. [c] And they could pay almost $100,000 more for the plane, and it'd still be worth it.

## When everything goes wrong together (scen)

```screen
# Bad news comes in groups
table  | Worst | Base | Best
- @a Passengers a year | 1,800 | 2,500 | 2,900
- @b Margin on each one | $64 | $70 | $74
- @c Fixed costs a year | $50,000 | $50,000 | $50,000
- (total) @d Net present value | -$140,000 | $99,000 | $257,000
```

There's something that a tornado can't show you. It moves one number and holds the rest still. But in a bad year, does only one thing go wrong? [a] If people stop traveling, fewer of them show up, [b] and Grizzly has to cut its prices to fill the seats. So you tell a story, and you change everything that belongs in it. That's a scenario. [c] The pilot and the hangar cost the same however many people fly, so they're the same in all three. [d] And now you can see the whole range. In the worst case, it loses $140,000. In the best, it makes $257,000. So on the exam, one thing at a time is sensitivity analysis. Several together, with a story behind them, is scenario analysis.

## Weigh them by the odds (ev)

```screen
# Wider means more likely
svg h=590
<g data-at="w" data-fx="fade"><rect x="110" y="300" width="230" height="137" fill="var(--track)" /><rect x="110" y="432" width="230" height="5" fill="var(--quiet)" /></g><text data-at="w" x="225.0" y="483" text-anchor="middle">-$140,000</text><text data-at="w" x="225.0" y="529" text-anchor="middle" font-weight="500">Worst</text><text data-at="w" x="225.0" y="575" text-anchor="middle" class="ax">25%</text>
<column x="350" y="203" width="470" height="97" class="gray" data-at="m" /><text data-at="m" x="585.0" y="181" text-anchor="middle">$99,000</text><text data-at="m" x="585.0" y="352" text-anchor="middle" font-weight="500">Base</text><text data-at="m" x="585.0" y="398" text-anchor="middle" class="ax">50%</text>
<column x="830" y="48" width="230" height="252" class="green" data-at="g" /><text data-at="g" x="945.0" y="26" text-anchor="middle">$257,000</text><text data-at="g" x="945.0" y="352" text-anchor="middle" font-weight="500">Best</text><text data-at="g" x="945.0" y="398" text-anchor="middle" class="ax">25%</text>
<path d="M90 300H1090" stroke="var(--text)" stroke-width="3" />
<g data-at="ev" data-fx="fade"><path d="M90 223H1090" stroke="var(--text)" stroke-width="3" stroke-dasharray="10 10" /><text x="1120" y="213" font-weight="500">Expected value</text><text x="1120" y="259">$78,750</text></g>
```

Now, how likely is each one? Let's draw them that way. The wider the column, the better the odds. [w] Grizzly gives the worst case 25%, [m] the base case 50%, [g] and the best case 25%. Multiply each one by its odds. The worst case takes away $35,000. The base case adds $49,500, and the best case adds $64,250. [ev] Put them together, and it's $78,750. That's the expected value. It's an average. If Grizzly could buy a hundred planes in a hundred different worlds, that's about what each one would make. But it's only buying one. And look, none of these columns stops at $78,750. So it's a good way to compare two plans. It's not a prediction. And the odds are guesses, too.

## Your turn: the gift shop (try)

```screen
# What is the gift shop worth?
[left 58]
table tight Gift shop | Odds | Value
- @t1 Worst | 20% | -$40,000
- @t2 Base | 50% | $30,000
- @t3 Best | 30% | $80,000
[right]
countdown Expected value, and the risk
image erm-climate-umbrella 1:1 w=290
--- @go
# $31,000 on average, and a 20% chance of a loss
[left 70]
table Gift shop | Working | Amount
- @g1 Worst | 20% × -$40,000 | ($8,000)
- @g2 Base | 50% × $30,000 | 15,000
- @g3 Best | 30% × $80,000 | 24,000
- (total) @g4 Expected value | | $31,000
[right]
image budget-blueprint-desk 1:1 w=360
```

You try one. Grizzly could also open a gift shop. [t1] There's a 20% chance that it loses $40,000, [t2] a 50% chance that it makes $30,000, [t3] and a 30% chance that it makes $80,000. What's the expected value? And what doesn't that number tell you? [stop] Stop the video here, and work it out. [pause 8] [go] [g1] The worst case is minus $8,000. Don't lose that minus sign. [g2] The base case is $15,000, [g3] and the best case is $24,000. [g4] Together, $31,000. What it doesn't tell you is that there's a 20% chance of losing $40,000. You always have to say both.

## What can you conclude? (question)

Here's one from the book. It's nice, because it does the math for you. It even gives you the expected value. So you only have to say what it means, and that's where people go wrong. [stop] Stop the video here, and think about it. [pause 8]

## The answer (answer)

```screen
# An average, and the risk behind it
[left 40]
table Sun Bear | Odds | Value
- @a Worst | 30% | -$120,000
- @b Base | 50% | $60,000
- @c Best | 20% | $230,000
- (total) @d Expected | | $40,000
[right]
answers
- @x1 It will create $40,000... ;; No case gives you that
- @x2 It should be rejected... ;; One bad case isn't enough
- @ok It creates value on average...
- @x3 Its base-case NPV... ;; Leaves out the other two
```

[d] The expected value is $40,000, so on average, it creates value. [a] But there's a 30% chance that it loses $120,000. [ok] The answer is the one that says both. [x1] It won't create $40,000. [b] It'll be something like $60,000, [c] or $230,000, or a big loss. [x2] Should they reject it, because one of the cases is bad? Then nobody would ever do anything. It's a risk that somebody has to decide on. [x3] And the base case isn't the best estimate, either. It leaves out the other two, and here, the worst one is more likely than the best.

## Where to go next (outro)

So the next time somebody shows you one exact number, ask them which guess it depends on. [links] The full chapter is free on cpabear.com, along with its practice questions. [next] That's the end of planning. We brought the money back to today at 8%, and I never told you where the 8% came from. That's the next video. [date] See you there.
