---
number: 5.3
title: A small drop in sales, // and a covenant breaks
subtitle: How 10% turns into 45%
bear: balloons
question: MCQ-BAR-00292
---

## One skater in ten (hook)

```screen
# One skater in ten stayed home
image rink 21:9 w=1180 ;; A large indoor ice rink on a slow evening, brightly lit and freshly smoothed, with only a handful of skaters on it and rows of empty seats
[left 50]
note @s Sales fell 10% ;; @e Earnings per share fell 45%
[right]
note @b The bank can ask for its $1,250,000 ;; @p Every payment was made on time
```

Koala Inc. runs an ice rink. [s] This year, one skater in ten stayed home, so sales fell 10%. That's a bad year, but it doesn't sound like a disaster. [e] Then the accountant worked out earnings per share, and it had dropped 45%. How does 10 turn into 45? [b] And then it got worse. The bank had lent Koala $1,250,000, and now it had the right to ask for all of it back. [p] Koala hadn't missed a single payment. [title] In this video, we'll follow that 10% down the income statement, one line at a time, and see where it breaks the loan.

## The costs that don't care (op)

```screen
# Sales fell 10%, and operating income fell 30%
table In thousands | Before | After | Change
- @s Sales | $2,000 | @s2 $1,800 | @s2 -10%
- @v Variable costs | (1,100) | @v2 (990) | @v2 -10%
- (total) @c Contribution margin | $900 | @c2 $810 | @c2 -10%
- @f Fixed costs | (600) | @f2 (600) | @f2 ==@none 0%==
- (total) @o Operating income | $300 | @o2 $210 | @o2 -30%
```

In FAR, you learned what a broken covenant does to a balance sheet. Now we'll see how a company gets there. Start with a normal year. [s] Koala sells $2 million of tickets. [v] A little over half of that goes to costs that move with the crowd, like the snack bar and the staff on the floor. [c] That leaves $900,000. [f] Then come the fixed costs, $600,000. That's the building, and the machines that keep the ice frozen. [o] What's left is $300,000. Now take away 10% of the skaters. [s2] Sales drop 10%. [v2] The variable costs drop 10%, [c2] so the contribution margin drops 10, too. So far, it's all even. [f2] And then you get to the ice. It costs the same to freeze, whether there are 500 people on it or five. [none] So that line doesn't move, [o2] and everything that's missing comes out of the bottom. $300,000 becomes $210,000. That's 30%.

## The first multiplier (dol)

```screen
# Fixed costs multiply the drop by 3
eq @a $900,000 ÷ $300,000 | @b **= 3**
[left 50]
note @n Degree of operating leverage ;; Contribution margin ÷ operating income
[right]
note @u Start from the normal year ;; It works for a rise, too
[full]
eq @c 10% × 3 | @d **= 30%**
```

Could you have seen that coming? Yes, from the first column alone. [a] Take the contribution margin, before the drop, and divide it by operating income. $900,000 over $300,000 [b] is 3. [n] That's called the degree of operating leverage. It says that for every 1% that sales move, operating income moves 3. [c] So 10% times 3 [d] is 30. [u] Two things to keep in mind. Use the numbers from before the change, not after. And it works in both directions. If 10% more people come skating, operating income goes up by 30%. That's why companies put up with fixed costs.

## Then comes the bank (fin)

```screen
# Then interest stretches it to 45%
table In thousands, except per share | Before | After | Change
- @o Operating income | $300 | $210 | -30%
- @i Interest | (100) | @i2 (100) | @i2 ==@none 0%==
- @t Income tax, 25% | (50.0) | (27.5) |
- (total) @n Net income | $150.0 | $82.5 | @n2 -45%
- @e Per share, 100,000 shares | $1.50 | $0.83 | @e2 -45%
```

We're only halfway down. [o] Operating income fell 30%. [i] Next is the interest, $100,000. [i2] Did the bank charge less, because it was a slow year? No. [none] So here's another line that doesn't move. [t] The tax does go down with the profit. [n] And net income falls from $150,000 to $82,500. [n2] That's 45%. [e] With 100,000 shares, it's $1.50 before, and about 83 cents after, [e2] so that's 45%, too. It happened twice. A line that wouldn't shrink pushed the damage down to the line below it.

## 10, 30, 45 (chain)

```screen
# The drop grows at every fixed line
svg h=600
<g data-at="s"><column x="140" y="353" width="260" height="110" class="gray" /></g>
<g data-at="o"><column x="700" y="133" width="260" height="330" class="gray" /></g>
<g data-at="e"><column x="1260" y="40" width="260" height="423" class="green" /></g>
<path d="M60 465H1600" stroke="var(--text)" stroke-width="3" />
<g data-at="s" data-fx="fade"><text x="270" y="334" text-anchor="middle">10%</text></g>
<g data-at="o" data-fx="fade"><text x="830" y="114" text-anchor="middle">30%</text></g>
<g data-at="e" data-fx="fade"><text x="1390" y="21" text-anchor="middle">45%</text></g>
<trail y="513" stops="s 270, o 830, e 1390" />
<g data-at="s" data-fx="fade"><text x="270" y="566" text-anchor="middle">Sales</text></g>
<g data-at="o" data-fx="fade"><text x="830" y="566" text-anchor="middle">Operating income</text></g>
<g data-at="e" data-fx="fade"><text x="1390" y="566" text-anchor="middle">Earnings per share</text></g>
<g data-at="x1" data-fx="fade"><text x="550" y="430" text-anchor="middle" class="ax">× 3</text></g>
<g data-at="x2" data-fx="fade"><text x="1110" y="430" text-anchor="middle" class="ax">× 1.5</text></g>
--- @names
# One ratio for each step
table Degree of | Formula | Koala
- @d1 Operating leverage | Contribution margin ÷ operating income | @d1b 3.0
- @d2 Financial leverage | Operating income ÷ income before tax | @d2b 1.5
- (total) @d3 Total leverage | Contribution margin ÷ income before tax | @d3b 4.5
```

Here's the whole trip. [s] Sales fell 10%. [x1] Fixed operating costs multiplied that by 3, [o] so operating income fell 30. [x2] Then the interest multiplied it by one and a half, [e] and the owners felt 45. [names] Each step has a name. [d1] Operating leverage is about the fixed costs of running the place. You've seen that one. [d1b] It's 3. [d2] Financial leverage is about the fixed cost of borrowing. Divide operating income by what's left after interest, $300,000 over $200,000, [d2b] and that's 1.5. [d3] Multiply the two, and you get total leverage, [d3b] 4.5. On the exam, check where the question starts and stops. If it asks about operating income, use only the first one. Total leverage goes all the way to earnings per share.

## Now read the loan agreement (cov)

```screen
# Both ratios fell through the floor
svg h=600
<g data-at="b1"><column x="110" y="86" width="200" height="378" class="gray" /></g>
<g data-at="a1"><column x="330" y="199" width="200" height="265" class="green" /></g>
<g data-at="b2"><column x="1000" y="86" width="200" height="378" class="gray" /></g>
<g data-at="a2"><column x="1220" y="162" width="200" height="302" class="green" /></g>
<path d="M50 466H730M940 466H1620" stroke="var(--text)" stroke-width="3" />
<path data-at="m1" data-fx="draw" d="M50 149H560" stroke="var(--text)" stroke-width="4" pathLength="1000" stroke-dasharray="1000" />
<path data-at="m2" data-fx="draw" d="M940 149H1450" stroke="var(--text)" stroke-width="4" pathLength="1000" stroke-dasharray="1000" />
<g data-at="b1" data-fx="fade"><text x="210" y="67" text-anchor="middle">3.0</text><text x="210" y="512" text-anchor="middle" class="ax">Before</text></g>
<g data-at="a1" data-fx="fade"><text x="430" y="256" text-anchor="middle">2.1</text><text x="430" y="512" text-anchor="middle" class="ax">After</text></g>
<g data-at="b2" data-fx="fade"><text x="1100" y="67" text-anchor="middle">1.50</text><text x="1100" y="512" text-anchor="middle" class="ax">Before</text></g>
<g data-at="a2" data-fx="fade"><text x="1320" y="219" text-anchor="middle">1.20</text><text x="1320" y="512" text-anchor="middle" class="ax">After</text></g>
<g data-at="m1+0.6" data-fx="fade"><text x="580" y="162">2.5</text><text x="580" y="204" class="ax">minimum</text></g>
<g data-at="m2+0.6" data-fx="fade"><text x="1470" y="162">1.25</text><text x="1470" y="204" class="ax">minimum</text></g>
<g data-at="b1" data-fx="fade"><text x="320" y="574" text-anchor="middle" font-weight="500">Times interest earned</text></g>
<g data-at="t2" data-fx="fade"><text x="1210" y="574" text-anchor="middle" font-weight="500">Debt service coverage</text></g>
```

So why does the bank care? Because its loan agreement has two floors in it. The first is times interest earned. That's operating income over interest. [b1] In a normal year, it's $300,000 over $100,000, or 3 times. [m1] The agreement says it can't go below two and a half. [a1] After the drop, it's $210,000 over the same $100,000. 2.1. That's under the floor. [t2] The second one asks a harder question. Can Koala pay the interest, and the loan payments too? It owes $200,000 of principal every year, so that's $300,000 in all. The top is cash, more or less, so add back depreciation. That's $150,000. [b2] So before, it was $450,000 over $300,000, one and a half times. [m2] The minimum is 1.25. [a2] After, it's $360,000 over $300,000. 1.2. That one broke, too.

## How far could sales have fallen? (try)

```screen
# How much room did Koala have?
[left 56]
table | Amount
- @f1 Interest | $100,000
- @f2 Lowest coverage allowed | 2.5 times
- @f3 Operating income today | $300,000
- @f4 Margin on each $1 of sales | $0.45
[right]
countdown How far can sales fall?
--- @done
# Koala had room for a 5.6% drop
[left 57]
chart h=560 x=0..10 y=1..3:1 xt="0 0%, 5 5%, 10 10%"
- @line line gray 0,3 10,2.1 at=6.2,2.85 ;; Coverage
- @floor hline 2.5 ;; Minimum, 2.5
- @cross dot green 5.56,2.5
[right]
table | Amount
- @a1 Least operating income | $250,000
- @a2 Room to fall | $50,000
- @a3 Room in sales, ÷ 45% | $111,111
- (total) @a4 Share of $2,000,000 | 5.6%
[full]
small @line Times interest earned, by drop in sales
```

Now, before you sign a loan like that, you'd want to know how much room you've got. So let's find it. [f1] Interest is $100,000. [f2] Coverage can't go below two and a half times. [f3] Operating income is $300,000 today. [f4] And each dollar of sales brings in 45 cents of contribution margin. How far can sales fall before the first floor breaks? [stop] Stop the video here, and work it out. [pause 8] [done] [a1] Two and a half times $100,000 is $250,000. That's the least operating income that Koala can have. [a2] So it has $50,000 to lose. [a3] Every dollar of lost sales takes 45 cents, so divide. That's about $111,000 of sales, [a4] or 5.6%. [line] Here's what that looks like. As sales drop, coverage slides down. [floor] There's the floor, [cross] and it's a lot closer than 10%.

## What the bank can do now (after)

```screen
# The whole loan can become current
stack max=1250 Koala's loan, as planned: $1,250,000
- @p1 gray 200 $200,000 ;; Due this year
- @p2 (quiet) 1050 $1,050,000 ;; Due later
stack max=1250 After the breach
- @q1 green 1250 $1,250,000 ;; The bank can ask for all of it now
[left 50]
note @cr Current ratio ;; @cr2 From 1.55 down to 0.50
[right]
note @w The way out ;; @w2 A waiver for more than a year, or a violation that Koala will probably fix in time
```

This is called a technical default. Koala paid everything on time, and it's still in default, because it broke a promise. The bank can ask for its money, charge a higher rate, or freeze the credit line. [p1] Before, only $200,000 of the loan was current, [p2] and the rest wasn't due for years. [q1] Now, all of it goes in current liabilities. [cr] Say that Koala has $775,000 of current assets, and $300,000 of other current liabilities. [cr2] Its current ratio goes from 1.55 to a half. And you know the way out from FAR. [w] The loan can stay long-term if the bank gives up its right to collect for more than a year, before the statements come out. [w2] Or if there's a grace period, and Koala will probably fix the problem in time.

## All of it at once (recap)

```screen
# Follow the drop down the statement
recap
- @k1 Fixed costs don't fall | @k1b Operating leverage: 10% to 30%
- @k2 Interest doesn't fall | @k2b Financial leverage: 30% to 45%
- @k3 Coverage uses operating income | @k3b Use the first multiplier only
- @k4 Find the room before you borrow | @k4b Interest × the minimum
- @k5 A broken floor | @k5b The whole loan can become current
```

So here's the story in five lines. [k1] Fixed costs don't fall with sales, [k1b] and that turned 10% into 30. [k2] Interest doesn't fall, either, [k2b] and that turned 30 into 45. [k3] Interest coverage uses operating income, so it only feels the first one. [k3b] Don't use total leverage there. [k4] To find the room, [k4b] multiply the interest by the minimum. [k5] And if the floor breaks, [k5b] the whole loan can become current.

## One from the book (question)

Here's one from the book. Panda Industries has the same kind of year that Koala had, and you're asked what's left of its interest coverage. Think about which costs move. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# Panda's coverage falls to 3.00
[left 52]
table Panda Industries | Before | After
- @a Contribution margin | $1,000,000 | @a2 $900,000
- @b Fixed costs | (600,000) | @b2 (600,000)
- (total) @c Operating income | $400,000 | @c2 $300,000
- @d Interest | $100,000 | $100,000
- (total) @e Interest coverage | 4.0 | @e2 3.0
[right]
answers
- @x1 2.67 ;; Uses total leverage
- @ok 3.00
- @x2 3.60 ;; Drops income only 10%
- @x3 4.00 ;; Before the drop
```

[a] Start with the contribution margin, $1,000,000. [b] Operating income is $400,000, so fixed costs have to be $600,000. [c] Now take away 10% of the sales. [a2] The margin falls by $100,000. [b2] The fixed costs stay. [c2] Operating income is $300,000. [d] Interest is still $100,000, [e] so coverage goes from 4 [e2] [ok] to 3. [x1] 2.67 uses total leverage. That one goes past the interest, down to earnings per share, and coverage stops before that. [x2] 3.60 lets operating income fall by only 10%, as if every cost moved with sales. [x3] And 4 is where Panda started.

## Where to go next (outro)

So the next time you see a small drop in sales, look for the lines that won't move. [links] The full chapter is free on cpabear.com, along with practice questions and a simulation about a covenant. [next] In the next video, somebody turns down a good machine because of $15,000 that they'd already spent. We'll do the math again, the right way. [date] See you there.
