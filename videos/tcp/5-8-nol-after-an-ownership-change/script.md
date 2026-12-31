---
number: 5.8
title: A net operating loss // after the company is sold
subtitle: The old losses come out a little at a time
bear: piggy
links: C Corporations: the chapter, its practice questions, and a simulation
---

## For sale, with losses (hook)

```screen
[left 44]
image loss-inside 1:1 w=430
[right]
# What are Panda's old losses worth to Wren?
table What Otis says | Amount
- @l Old losses | $1,200,000
- @t Tax saved, at 21% | $252,000
text @w! At most, in a normal year: ==@w+1.6 $16,800==
```

Otis is selling Panda Industries, and Wren is buying all of it. The company had two bad years, 2023 and 2024. [l] It lost $1,200,000, and it never got to use those losses. "They're worth a lot to you," Otis says. "Panda's going to make money again, and at 21%, [t] they'll save you $252,000 in tax. So I want that added to the price." Should she pay it? [w] She shouldn't. Once she owns the company, those losses can save only about $16,800 in a normal year. [title] When a company is sold, its old losses go behind a kind of gate. In this video, we'll see what closes it, how much gets through, and what the losses are really worth.

## What closes the gate? (change)

```screen
# More than 50 points in three years
timeline 0..6 pad=130 w=420
- @w3 span green 3..6 The last three years
- @p1 1.5 June 30, 2022 ;; Wren buys 35%
- @p2 6 December 31, 2026 ;; Wren buys 20%
table @t How Wren buys Panda | Goes up by | Ownership change?
- @a All of it at once | 100 points | @a1 Yes
- @b 35% in 2025, and 20% in 2026 | 55 points | @b1 Yes
- @c 35% in 2022, and 20% in 2026 | 20 points | @c1 No
- @d Exactly 50% | 50 points | @d1 No
```

Why would the law care who owns the stock? Well, somebody could buy a company that has nothing left but its losses, just to use them. So there's a rule about it, which you may see called Section 382. It looks for an ownership change. [w3] Go back three years. [t] Take everybody who owns at least 5%, and add up how much their part has gone up. If that comes to more than 50 percentage points, it's an ownership change. [a] Wren is buying all of it, so that's 100 points, [a1] and there's no question. [b] What if she buys 35% one year, and 20% the next? [b1] That's 55 points, so it doesn't help to do it in pieces. [c] But say that she bought the 35% [p1] back in 2022, [p2] and the 20% now. The first piece is more than three years old. So she's gone up by only 20 points, [c1] and there's no change. [d] And exactly 50 [d1] isn't enough. It has to be more.

## How big is the gate? (gate)

```screen
# The same $80,000 gets through every year
svg h=510
<text x="0" y="34" font-weight="500">Old losses</text>
<bar x="0" y="60" width="300" height="380" class="gray" />
<text class="ax" x="0" y="492">$1,200,000</text>
<g data-at="g"><path d="M352 60V400" stroke="var(--text)" stroke-width="6" stroke-linecap="round" /><text x="404" y="92" font-weight="500">The gate</text></g>
<g data-at="v"><text x="404" y="150">Stock worth $2,000,000 <tspan data-at="r">× 4% </tspan><tspan data-at="e" font-weight="500">= $80,000 a year</tspan></text></g>
<bar x="404" y="413" width="66" height="27" class="green" lines="5" data-at="y+0.00" />
<bar x="488" y="413" width="66" height="27" class="green" lines="5" data-at="y+0.12" />
<bar x="572" y="413" width="66" height="27" class="green" lines="5" data-at="y+0.24" />
<bar x="656" y="413" width="66" height="27" class="green" lines="5" data-at="y+0.36" />
<bar x="740" y="413" width="66" height="27" class="green" lines="5" data-at="y+0.48" />
<bar x="824" y="413" width="66" height="27" class="green" lines="5" data-at="y+0.60" />
<bar x="908" y="413" width="66" height="27" class="green" lines="5" data-at="y+0.72" />
<bar x="992" y="413" width="66" height="27" class="green" lines="5" data-at="y+0.84" />
<bar x="1076" y="413" width="66" height="27" class="green" lines="5" data-at="y+0.96" />
<bar x="1160" y="413" width="66" height="27" class="green" lines="5" data-at="y+1.08" />
<bar x="1244" y="413" width="66" height="27" class="green" lines="5" data-at="y+1.20" />
<bar x="1328" y="413" width="66" height="27" class="green" lines="5" data-at="y+1.32" />
<bar x="1412" y="413" width="66" height="27" class="green" lines="5" data-at="y+1.44" />
<bar x="1496" y="413" width="66" height="27" class="green" lines="5" data-at="y+1.56" />
<bar x="1580" y="413" width="66" height="27" class="green" lines="5" data-at="y+1.68" />
<g data-at="y"><text class="ax" x="404" y="492">2027</text></g>
<g data-at="y+1.7"><text class="ax" x="1646" y="492" text-anchor="end">2041</text></g>
```

So the losses are still there. They didn't disappear, but now there's a gate in front of them. [g] How much gets through? You only need two numbers. [v] The first is what all of Panda's stock was worth, just before the change. Here, that's $2,000,000. [r] The second is a rate that the IRS puts out every month, called the long-term tax-exempt rate. The exam will give it to you. Say that it's 4%. [e] Multiply them, and you get $80,000 a year. It doesn't matter how big the losses are. It's $80,000 [y] in 2027, and $80,000 in 2028, and so on. $1,200,000 will take 15 years.

## Two limits (two)

```screen
# Use the smaller of the two limits
[left 68]
text @reg From REG: an old loss can erase only ==@reg+1.2 80% of the income==
table Panda in 2027 | Amount
- @i 80% of $60,000 | @p1 $48,000
- @g The gate | @g1 $80,000
- (hl@u1) @u Old losses used | @u1 $48,000
eq @x $80,000 | @x2 - $48,000 | @x3 **= $32,000 for next year**
[right]
image section-351-control 1:1 w=360
```

And the gate isn't the only limit. In REG, you saw that a loss from after 2017 never runs out, [reg] but it can only erase 80% of a year's income. That rule still counts, and the two work together. Let's say that 2027 is a slow year. [i] Panda makes $60,000 before the old losses. 80% of that [p1] is $48,000. [g] The gate would let [g1] $80,000 through. Which one do you use? [u] The smaller one, [u1] $48,000. So some of the room at the gate wasn't used. [x] [x2] That's $80,000 less $48,000, [x3] or $32,000. Is it lost? No. It carries over, and it makes the gate bigger the next year.

## A better year (try)

```screen
[left 56]
# Now 2028 is a good year
table What we know | Amount
- @i Income before the old losses | $500,000
- @g The gate, every year | $80,000
- @c Room left over from 2027 | $32,000
[right]
countdown How much can Panda use?
image equal-shares 1:1 w=280
```

Now you do 2028. [i] It's a much better year, and Panda makes $500,000 before the old losses. [g] The gate is $80,000 every year, [c] and there's $32,000 of room left over from 2027. How much of the old losses can Panda use? And how much tax does that save, at 21%? [stop] Stop the video here, and work it out. [pause 8]

## Now the gate is smaller (solved)

```screen
# This time, the gate is the smaller one
[left 68]
table Panda in 2028 | Amount
- @p 80% of $500,000 | $400,000
- @g The gate, $80,000 + $32,000 | $112,000
- (hl@u+0.5) @u Old losses used | $112,000
eq @x $112,000 | @x2 × 21% | @x3 **= $23,520 of tax saved**
small @l Still behind the gate: $1,200,000 - $48,000 - $112,000 = $1,040,000
[right]
image tax-return 1:1 w=360
```

[p] 80% of $500,000 is $400,000. [g] The gate is $80,000 plus the $32,000 from last year, so that's $112,000. [u] It's the smaller one, so that's what Panda can use. [x] [x2] At 21%, [x3] it saves $23,520. And Panda pays tax on the other $388,000, with more than a million dollars of losses [l] still sitting there. That's the part that surprises people. A great year doesn't open the gate any wider.

## What should she pay? (worth)

```screen
# Otis is counting 15 years of savings
eq @c $80,000 | @c2 × 21% | @c3 **= $16,800 a year, for 15 years**
svg h=370
<g data-at="a"><text x="0" y="36" font-weight="500">What Otis wants</text><text class="ax" x="380" y="36">$252,000</text></g>
<bar x="0" y="66" width="1680" class="gray" data-at="a" />
<g data-at="b"><text x="0" y="246" font-weight="500">Worth today</text><text class="ax" x="380" y="246">$143,800, at 8%</text></g>
<bar x="0" y="276" width="960" class="green" data-at="b" />
small @n If Panda can use $80,000 every year, and saves the tax at the end of each one
```

So what are the losses worth? [c] $80,000 a year, [c2] at 21%, [c3] saves $16,800 a year. If you add up all 15 years, it does come to $252,000. [a] So Otis isn't wrong about the total. But that's money that comes in slowly, and most of it is years away. [b] If Wren wants to earn 8% on her money, all of those savings together are worth about $144,000 today. [n] And that's only if Panda makes enough every single year. So she should pay for what gets through the gate, and not for what's behind it.

## Can the gate move? (move)

```screen
# A few things can move the gate
[left 68]
table What happens | The gate
- @a She closes the old business within two years | @a1 Shuts: $0
- @b Panda sells something that had gone up before the sale | @b1 Opens wider
- @c She stops at 50 points | @c1 There is no gate
- @d Panda has a new loss after the sale | @d1 Not behind it
[right]
image refund-check 1:1 w=360
```

There are a few things that can move the gate. [a] If Wren buys Panda and closes the old business in the first two years, [a1] the limit goes to zero. She can't buy a company only for its losses. [b] If Panda had property that had already gone up in value, and it sells that in the first five years, [b1] the gain can make the limit bigger. It works the other way, too. If its property had already gone down, those losses may be limited just like the old ones. [c] If she stops at 50 points, [c1] there's no gate at all. [d] And if Panda has a new loss after she buys it, [d1] that one's hers, and only the 80% limit counts.

## The whole thing (recap)

```screen
# Four steps for an old loss after a sale
[left 64]
list numbers
- @r1 Test ;; More than 50 points in three years?
- @r2 Gate ;; Value of the stock × the rate
- @r3 Compare ;; The gate, or 80% of income: take the smaller
- @r4 Save ;; Times 21%, and carry the unused room forward
[right]
image empty-lot 1:1 w=380
```

Here it is, start to finish. [r1] First, was there an ownership change? That's more than 50 points in three years. [r2] If there was, find the gate. It's the value of the stock just before, times the rate. [r3] Then compare it with 80% of this year's income, and take the smaller one. [r4] If they ask about tax, multiply by 21%. And if the gate had room left, carry it to the next year.

## One from the book (question)

Here's one from the chapter. This company is called Kodiak, and it changed hands at the end of 2025. Read the last line twice, because it's asking about tax. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# The gate is smaller, and then take 21%
[left 56]
table Kodiak in 2026 | Amount
- @g $4,000,000 × 3.5% | $140,000
- @p 80% of $300,000 | $240,000
- @u The smaller one | $140,000
- (hl@ok) @t Tax saved, at 21% | $29,400
[right]
answers
- @ok $29,400
- @x5 $50,400 ;; Only the 80% limit
- @x6 $63,000 ;; Erases all the income
- @x1 $140,000 ;; The loss, not the tax
```

[g] The stock was worth $4,000,000, and the rate is 3.5%. So the gate is $140,000. [p] 80% of the income is $240,000. [u] Take the smaller one, $140,000. [t] And at 21%, that saves [ok] $29,400. Now the wrong answers. [x5] $50,400 uses 80% of the income, as if nobody had bought the company. [x6] $63,000 wipes out all of the income, and neither limit would let you do that. [x1] And $140,000 is how much of the loss gets used. The question asked for the tax.

## Where to go next (outro)

So when somebody tries to sell you a loss, ask how fast you can use it. [links] The full chapter is free on cpabear.com, along with practice questions and a simulation on this. [next] In the next video, one company has a loss this year, and its parent has a profit. We'll see when they can put both on one tax return. [date] See you there.
