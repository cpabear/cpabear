---
number: 10.1
title: What a loss carryover is worth, // and when to use it
subtitle: One loss can wait, and one can't
bear: hourglass
links: Tax Planning for C Corporations: the chapter, its practice questions, and a simulation
---

## Two old losses in December (hook)

```screen
[left 44]
image three-folders 1:1 w=430
[right]
# Which old loss can't wait?
table The old loss | Left | At 21%
- @n Business, 2024 | $600,000 | $126,000
- @c Stock, 2021 | 120,000 | 25,200
text @gone! The small one ends on ==@gone+1.4 December 31==
```

It's the middle of December, 2026, and Mira has some homework. She runs the finances at Koala Inc., and she's just found two old losses that never got used. [n] One is from the business. It's $600,000, from a bad year in 2024. [c] The other is from some stock that Koala sold in 2021, and there's $120,000 of that one left. Which one should she worry about first? It isn't the big one. [gone] In two weeks, the small one is gone for good. [title] In this video, we'll put a price on each of these losses, and then find the best time to use it. Sometimes that means waiting. And sometimes, it means hurry up.

## What the business loss is worth (worth)

```screen
# A loss is worth the tax that it saves
[left 66]
stack @inc max=500000 Koala's income in 2026: $500,000
- @er green 400000 $400,000 ;; Erased by the old loss
- @tx gray 100000 $100,000 ;; Still taxed
eq @eq $400,000 | @r × 21% | @sv **= $84,000 saved this year**
small @left $600,000 - $400,000 = $200,000 left for later years
[right]
image ski-factory 1:1 w=370
```

Start with the loss from the business. In REG, you saw that a net operating loss from after 2017 never runs out, but it can erase only 80% of a year's income. So let's say that [inc] Koala makes $500,000 this year. [er] 80% of that is $400,000, and that's how much the old loss can erase. [tx] Koala still pays tax on the other $100,000. So what's the loss worth? It's worth the tax that it saves. [eq] $400,000, [r] times the 21% rate, [sv] is $84,000 this year. [left] And there's still $200,000 of it for later. If somebody had just bought Koala, there'd be a second limit, the gate from the video on ownership changes. Nobody has.

## A machine gets in the way (machine)

```screen
# Two ways to deduct a $300,000 machine
table Koala in 2026 | All at once | Spread out
- @d Income before the machine | $500,000 | $500,000
- @m The machine | @b (300,000) | @s (60,000)
- @o Old loss, 80% of the rest | @b2 (160,000) | @s2 (352,000)
- (total) @t Taxed | @b3 $40,000 | @s3 $88,000
- @x Tax at 21% | @t1 $8,400 | @t2 $18,480
```

Now let's make it harder. [d] In December, Koala buys a machine for $300,000. With bonus depreciation, it can write off the whole thing right away. But it can also say no to that, and spread the cost over several years. [m] [b] If it takes it all at once, that leaves $200,000 of income. [o] [b2] The old loss erases 80% of that, [t] [b3] and only $40,000 gets taxed. [s] If it spreads the cost, let's say that the first year's deduction is $60,000. That leaves a lot more income for the old loss to work on, [s2] and it erases $352,000. [s3] But $88,000 gets taxed. [x] So this year, it isn't close. [t1] $8,400, [t2] or $18,480. Spreading it out costs $10,080 more. Why would anybody do that?

## What is left for later (later)

```screen
# Pay $10,080 more now, and keep more for later
svg h=430
<text data-at="a" x="0" y="36" font-weight="500">All at once</text>
<bar x="0" y="62" width="1474" height="62" class="gray" data-at="a" />
<g data-at="a+0.4"><text class="ax" x="0" y="172">$440,000 of the old loss</text></g>
<text data-at="b" x="0" y="282" font-weight="500">Spread out</text>
<bar x="0" y="308" width="826" height="62" class="gray" data-at="b" />
<g data-at="b+0.4"><text class="ax" x="0" y="418">$248,000 of the old loss</text></g>
<bar x="838" y="308" width="797" height="62" class="green" data-at="c" />
<g data-at="c+0.4"><text class="ax" x="838" y="418">$240,000 of the machine</text></g>
eq @t $488,000 | @u - $440,000 | @v **= $48,000 more to deduct later**
```

Because of what's left. [a] If Koala takes it all at once, it goes into next year with $440,000 of the old loss, and nothing left on the machine. [b] If it spreads the cost, it has less of the old loss, only $248,000. [c] But it also has $240,000 of the machine that it hasn't deducted yet. [t] That's $488,000 altogether. [u] [v] So it's $48,000 more for later. And that piece of the machine is a better kind of deduction. It isn't an old loss, so the 80% limit doesn't touch it. So that's the trade.

## When does waiting pay? (rates)

```screen
# It depends on next year's rate
table Next year's rate | $48,000 saves | It cost | Koala is
- @a Stays at 21% | @a1 $10,080 | $10,080 | @a2 Even
- @b Goes up to 28% | @b1 $13,440 | $10,080 | @b2 $3,360 ahead
small The 28% is made up. It's not the law.
--- @rule
# Put income where the rate is low
[left 70]
table If the rate is | Income | Deductions
- @up Going up | Now | Later
- @dn Going down | Later | Now
text @mv You can move ==@mv+1.2 what happens==, but not just the date on the paper
[right]
image shareholders 1:1 w=340
```

Is that a good trade? It depends on the tax rate when later comes. [a] Say that it stays at 21%. [a1] Then $48,000 of deductions saves $10,080. That's exactly what it cost, so Koala is even. [a2] It just paid some of its tax early. [b] But now say that Congress has passed a new rate of 28%, starting next year. [b1] The same $48,000 saves $13,440, [b2] and Koala comes out $3,360 ahead. [rule] So that's the rule. [up] When the rate's going up, you want income now, while the tax on it is low, and deductions later, when they're worth more. [dn] When it's going down, do the opposite. And it's not only machines. Koala could move a repair, or ship a big order in December and not in January. [mv] But it has to really ship the order. Moving the invoice isn't enough.

## The loss with a deadline (clock)

```screen
# Three years back, and then five forward
timeline 2018..2026 pad=130 w=330
- @g 2019 2019 ;; A $40,000 gain
- @ls 2021 2021 ;; Koala loses $160,000
- @lst 2026 2026 ;; The last year
- @bk span gray 2018..2021 Back 3 years
- @fw span green 2021..2026 Forward 5 years
eq @e1 $160,000 | @e2 - $40,000 | @e3 **= $120,000, with one year left**
```

Now for the other loss, the one from the stock. This one has a deadline. [ls] In 2021, Koala lost $160,000. A corporation can use that against capital gains, and nothing else. [bk] First, it goes back three years, starting with the oldest. [g] Koala had a $40,000 gain in 2019, so it got that year's tax on it back. At 21%, that's $8,400. [fw] Then the loss goes forward, for five years. Count them. 2022, 23, 24, 25, [lst] and 2026 is the fifth. There haven't been any gains since then, [e1] [e2] [e3] so $120,000 is still sitting there. If Koala has a gain by December 31, this loss can save $25,200. If it doesn't, it saves nothing.

## Go find a gain (gain)

```screen
# Leo wants to keep this stock
[left 66]
doc Koala's brokerage account ;; December 2026
- @pc Polar stock, what it cost | $80,000
- @pw What it's worth today | $200,000
- (hl@pg) @pg Gain, if it's sold | $120,000
[right]
image empty-lot 1:1 w=360
--- @idea
# Sell it, and buy it back the next day
table Koala's Polar stock | Just hold it | Sell and buy back
- @g Gain in 2026 | $0 | @s1 $120,000
- @o Old loss used | 0 | @s2! (120,000)
- (total) @t Taxed in 2026 | $0 | @s3! $0
- @b Basis from now on | @h4! $80,000 | @s4! $200,000
- @l Tax if it's sold later for $200,000 | @h5! $25,200 | @s5! $0
```

So Mira goes looking for a gain, and she finds one. [pc] Koala owns some stock in Polar that cost $80,000, [pw] and it's worth $200,000 today. [pg] So there's a gain in there of $120,000. But Leo, who runs the company, wants to keep that stock for years. [idea] So here's her idea. Sell it on December 15, [g] [s1] and take the gain. Then buy it right back the next day. Does that work? [pause 2] [o] [s2] It does. The old loss covers all of the gain, [t] [s3] and there's no tax. You may be thinking of the wash sale rule. But that rule only stops losses. A gain counts right away. [b] [s4] And look at the basis now. It's $200,000, because that's what Koala just paid. [h4] If it had held on, it would still be $80,000. [l] [h5] So a later sale at the same price would cost $25,200. [s5] Now it costs nothing.

## What else would work? (else)

```screen
# What can use up the old stock loss?
[left 68]
table | Does it help?
- @a A gain on stock | @a1 Yes
- @b A gain on land that the business uses | @b1 Yes, after a look back
- @c Profit from customers | @c1 No
note @w Selling at a loss is different ;; To keep the loss, ==@wt wait more than 30 days== to buy the same stock back
[right]
image safe 1:1 w=360
```

[a] [a1] So a gain on stock works. What else? [b] Koala could sell some land that it uses in the business. A net gain on that kind of property, the Section 1231 kind, is treated as a long-term capital gain. [b1] But look back five years first. If Koala deducted losses on property like that, then that much of the new gain is ordinary income, and the old loss can't touch it. [c] [c1] And regular profit doesn't help at all, no matter how much there is. [w] One warning. If Koala were selling stock at a loss, buying it back the next day would ruin it. The loss would only go into the basis of the new shares. To use it this year, [wt] wait more than 30 days, or buy something that's not nearly the same.

## The two side by side (recap)

```screen
# One loss can wait, and one can't
table | Business loss | Stock loss
- @a It erases | Up to 80% of income | Capital gains only
- @b It ends | Never, for a loss after 2017 | After 5 years
- @c So | @c1 Use it when it saves the most | @c2 Find a gain in time
text @d Either way, it's worth ==@d+1.2 the tax that it saves==
```

Here they are, side by side. [a] The business loss can go against any income, up to 80% of it. The stock loss needs a capital gain. [b] And only the stock loss has a deadline. [c] [c1] So with the first one, think about the rate, this year and next. [c2] With the second one, think about the calendar, and go find a gain. [d] And either way, multiply what it erases by the tax rate.

## One from the book (question)

Here's one from the book. It's a loss on capital assets again, but this one is brand new, from 2026. Before you ask how long Grizzly can keep it, ask where it goes first. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# Back three years, and then forward
[left 52]
table Grizzly's loss | Amount
- @a1 The loss in 2026 | $70,000
- @a2 Back to 2023 | (15,000)
- @a3 Back to 2024 | 0
- @a4 Back to 2025 | (25,000)
- (total) @a5 Forward to 2027 | $30,000
[right]
answers
- @ok $30,000
- @x4 $45,000 ;; Goes back only 2 years
- @x6 $67,000 ;; Deducts $3,000, like a person
- @x7 $70,000 ;; Doesn't go back at all
```

[a1] The loss is $70,000, and none of it goes against the $500,000 of ordinary income. It goes back three years, and the oldest one is first. [a2] 2023 had a gain of $15,000, so that much is used up. [a3] 2024 had none. [a4] And 2025 had $25,000. [a5] That leaves [ok] $30,000 to go forward. Now the wrong answers. [x4] $45,000 goes back only two years, and misses 2023. [x6] $67,000 takes $3,000 against ordinary income. A person could do that, but a corporation can't. [x7] And $70,000 skips the trip back, which is how it works for a business loss. By the way, Grizzly's deadline is the end of 2031.

## Where to go next (outro)

So when you find an old loss in the file, write two things next to it: what it's worth, and the last day that you can use it. [links] The full chapter is free on cpabear.com, along with practice questions and a simulation on both kinds of loss. [next] In the next video, a company wants to send a team of technicians to another state, and we'll find out what that does to its taxes there. It's a full simulation. [date] See you there.
