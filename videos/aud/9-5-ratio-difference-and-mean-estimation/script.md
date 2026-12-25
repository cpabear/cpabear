---
number: 9.5
title: Ratio, difference, and mean: // project the error three ways
subtitle: One sample, three estimates, and when to use each
bear: idea
question: MCQ-AUD-00647
links: Sampling for Substantive Tests: the chapter, practice questions, and simulations
---

## Three auditors, one sample (hook)

```screen
# The same 100 items, and three answers
svg h=410
<path d="M60 226H1620" stroke="var(--line)" stroke-width="4" />
<g data-at="book"><path d="M1174 168V256" stroke="var(--text)" stroke-width="5" /><text x="1174" y="92" text-anchor="middle" font-weight="500">On the books</text><text class="ax" x="1174" y="140" text-anchor="middle">$1,200,000</text></g>
<g data-at="m" data-fx="fade"><circle cx="1352" cy="226" r="14" fill="var(--green)" /><text x="1352" y="316" text-anchor="middle" font-weight="500">First auditor</text><text class="ax" x="1352" y="364" text-anchor="middle">$1,216,000</text></g>
<g data-at="r" data-fx="fade"><circle cx="506" cy="226" r="14" fill="var(--green)" /><text x="506" y="116" text-anchor="middle" font-weight="500">Second auditor</text><text class="ax" x="506" y="164" text-anchor="middle">$1,140,000</text></g>
<g data-at="d" data-fx="fade"><circle cx="461" cy="226" r="14" fill="var(--green)" /><text x="461" y="316" text-anchor="middle" font-weight="500">Third auditor</text><text class="ax" x="461" y="364" text-anchor="middle">$1,136,000</text></g>
```

Polar Inc. says that its inventory is worth [book] $1,200,000. Three auditors look at the same 100 items, and they agree on every one. Then each of them estimates the whole warehouse. [m] The first says $1,216,000. [r] The second says $1,140,000. [d] And the third says $1,136,000. So who made the mistake? Nobody did. [title] There are three ways to go from a sample to the whole account. In this video, we'll do all three with the same 100 items, and you'll see why one of them landed so far from the others.

## What the sample gives you (facts)

```screen
# Only one number is missing
table  | The sample | The whole inventory
- @n Items | 100 | @n2 4,000
- @rec On the books | $32,000 | @rec2 $1,200,000
- @aud What it should be | $30,400 | @aud2 ?
```

Here's everything we have. [n] We tested 100 items [n2] out of 4,000. [rec] On Polar's books, those 100 add up to $32,000. [aud] We counted them, we checked the prices, and they should be $30,400. So the books are $1,600 too high, just in our sample. [rec2] The whole inventory is on the books at $1,200,000, [aud2] and what it should be is what we have to estimate. This is called classical variables sampling. Last time, every dollar had a number. This time, we're picking items.

## Way one: the average item (mean)

```screen
# Mean-per-unit: what is the average item worth?
table tight
- @a What our items should be | $30,400
- @b Items tested | ÷ 100
- (total) @c Average item | $304
- @d Items in the warehouse | × 4,000
- (total) @e Estimated value | [g:$1,216,000]
note @f It never looks at the books ;; So it works even when the records are bad
```

The first way is the simplest. [a] Take the $30,400, [b] and divide by 100 items. [c] The average item is worth $304. [d] There are 4,000 of them, [e] so the inventory should be worth $1,216,000. It's called mean-per-unit estimation, and the mean is just the average. [f] Did you notice that we never used the books? If Polar's records are a mess, or they don't list each item, you can still do this. But there's a cost. You're throwing away what the books do tell you, so you usually need the largest sample of the three.

## Way two: the ratio (ratio)

```screen
# Ratio: what share of the books is right?
table tight
- @a What our items should be | $30,400
- @b On the books | ÷ $32,000
- (total) @c Ratio | 0.95
- @d The whole inventory | × $1,200,000
- (total) @e Estimated value | [g:$1,140,000]
note @f Best when big items have big errors ;; Every item is off by about the same percentage
```

The second way does use the books. [a] We have $30,400, [b] and the books say $32,000. Divide them, [c] and you get 0.95. So for every dollar on the books, there's really about 95 cents. [d] Do that to the whole $1,200,000, [e] and you get $1,140,000. That's $60,000 less than the books. [f] This one fits best when the errors grow with the size of the item. Maybe Polar forgot to take off a 5% discount from its supplier. Then a $100 item is off by $5, and a $10,000 item is off by $500.

## Way three: the difference (difference)

```screen
# Difference: how much is each item off by?
table tight
- @a Too high in our sample | $1,600
- @b Items tested | ÷ 100
- (total) @c Average error | $16
- @d Items in the warehouse | × 4,000
- (total) @e Projected error | $64,000
- (total) @g Estimated value: $1,200,000 less that | @g1 [g:$1,136,000]
note @f Best when every error is about the same ;; Big or small, each item is off by a similar amount
```

The third way looks only at the errors. [a] We were $1,600 too high, [b] over 100 items. [c] So the average item is off by $16. [d] There are 4,000 items, [e] and that's $64,000 for the whole warehouse. [g] Take that off the books, [g1] and you get $1,136,000. [f] This one fits best when the errors are about the same size, whatever the item costs. Say that Polar added the same $16 freight charge to every item by mistake. And be careful here. This method gives you the error first, so don't forget to take it off the books.

## Why is one so far off? (why)

```screen
# The first way says more than the books do
[left 44]
image net 4:3 ;; A small fishing boat pulling up a net with one huge fish among a few tiny ones, and the boat tipping to one side
[right]
table Average item | On the books
- @s Our 100 items | $320
- @p All 4,000 items | $300
note @cmp The other two are not fooled ;; They compare each item with its own amount
```

Now look at the first answer again. We only found errors that were too high, so how did the estimate end up above the books? [s] Our 100 items average $320 on the books. [p] But the whole warehouse averages $300. We happened to pull bigger items than usual. The first way doesn't know that, because it never looks at the books, so it thinks that the whole warehouse is like that. [cmp] The other two compare each item with its own recorded amount, so it doesn't fool them.

## Sort them first (strata)

```screen
# A few large items hold a lot of the dollars
columns h=440
- (legend) gray Share of the items
- (legend) green Share of the dollars
- @g1 Small | 87.5% | 40%
- @g2 Medium | 12% | 40%
- @g3 Large | 0.5% | @g4 20%
--- @sort
# Sort by size, and sample each group by itself
table  | Items | You test
- @h1 Large | 20 | All of them
- @h2 Medium | 480 | A sample
- @h3 Small | 3,500 | A smaller sample
note @name Stratification ;; @alike Inside each group, the items are alike
```

There's a way to stop that from happening. Before you pick anything, sort the items by size. [g1] Most of what Polar has is small. It's nearly 90% of the items, and only 40% of the dollars. [g2] Then there are some medium ones. [g3] And there are 20 large ones, half a percent of the items, [g4] and 20% of the dollars. They're about $12,000 each. If just one of those lands in a sample of 100, the average jumps by about $120. Multiply that by 4,000 items, and the estimate jumps by almost half a million dollars, because of one item. [sort] So keep the groups apart. [h1] Test all 20 of the large ones. [h2] Take a sample from the medium ones, [h3] and a smaller sample from the rest. [name] It's called stratification. [alike] Inside each group, the items look alike, so nothing jumps, and you need fewer items altogether.

## Close enough? (precision)

```screen
# Do the books fall inside your range?
svg h=390
<g data-at="est"><path d="M698 150V254" stroke="var(--text)" stroke-width="6" /><text x="698" y="308" text-anchor="middle" font-weight="500">$1,140,000</text><text class="ax" x="698" y="354" text-anchor="middle">Your estimate</text></g>
<g data-at="range"><bar x="166" y="160" width="1064" class="gray" /><text x="166" y="308">$1,065,000</text><text x="1230" y="308" text-anchor="end">$1,215,000</text></g>
<path data-at="est" d="M698 150V254" stroke="var(--text)" stroke-width="6" />
<g data-at="book"><path d="M1124 130V254" stroke="var(--green)" stroke-width="6" /><text x="1124" y="62" text-anchor="middle" font-weight="500">On the books</text><text class="ax" x="1124" y="108" text-anchor="middle">$1,200,000</text></g>
<g data-at="out"><path d="M1478 130V254" stroke="var(--quiet)" stroke-width="6" /><text x="1478" y="62" text-anchor="middle" font-weight="500">Too high</text><text class="ax" x="1478" y="108" text-anchor="middle">$1,250,000</text></g>
note @prec Precision: $75,000 either way ;; @tight A larger sample makes the range tighter
```

[est] So let's say that you go with the ratio, and you get $1,140,000. Does Polar have to change its books? Not yet, because your estimate has some room in it, too. [prec] That room is called precision, and let's say that it works out to $75,000 either way. [range] So the real number should be somewhere between $1,065,000 and $1,215,000. [book] Polar's books say $1,200,000. That's inside, so you can conclude that inventory isn't materially misstated. [out] But if the books said $1,250,000, they'd be outside, and you'd have to dig deeper, or propose an adjustment. [tight] And if you want a tighter range, test more items, or sort them better.

## Your turn (try)

```screen
# Project this sample all three ways
[left 62]
table  | The sample | All of it
- @p1 Items | 50 | 2,000
- @p2 On the books | $10,000 | $500,000
- @p3 What it should be | $9,600 | ?
[right]
countdown Three answers
--- @done
# This time, the first way comes out low
table  | The math | The estimate
- @m Mean-per-unit | $192 × 2,000 | @m1 $384,000
- @r Ratio | 0.96 × $500,000 | @r1 $480,000
- @d Difference | $500,000 less $16,000 | @d1 $484,000
note @low Our items average $200, and all of them average $250 ;; This sample is full of small items
```

Your turn. This is a smaller warehouse. [p1] You test 50 items out of 2,000. [p2] The books say $10,000 for those 50, and $500,000 for everything. [p3] And your 50 should be $9,600. Find all three estimates. [stop] Stop the video here, and work it out. [pause 8] [done] [m] The average item is $192, and times 2,000 items, [m1] that's $384,000. [r] The ratio is 0.96, [r1] so that's $480,000. [d] And you're off by $400 over 50 items, or $8 each. For 2,000 items, that's $16,000, [d1] and that leaves $484,000. [low] The first way is way off again, and this time it's too low, because the sample is full of small items.

## Three ways, side by side (recap)

```screen
# Which one fits what you found?
table  | You multiply | Best when
- @r1 Mean-per-unit | The average item by all the items | @r1b The records are bad
- @r2 Ratio | The ratio by all the dollars | @r2b Big items have big errors
- @r3 Difference | The average error by all the items | @r3b Errors are the same size
note @r4 Hardly any errors? ;; Go back to monetary unit sampling
```

[r1] Mean-per-unit takes the average item, and multiplies it by all the items. [r1b] Use it when you can't trust the detailed records. [r2] The ratio works on dollars. [r2b] It fits when bigger items have bigger errors. [r3] And the difference works on items. [r3b] It fits when the errors are all about the same size. [r4] The last two need some errors to work with, so if you find hardly any, go back to the method from the last video.

## One from the book (question)

Here's one from the book. It gives you a few more numbers than you need, and it tells you which method the auditor uses, so look for that first. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# It says ratio, so work with dollars
[left 52]
table tight Panda's receivables |
- @a It should be | $194,000
- @b On the books | ÷ $200,000
- (total) @c Ratio | 0.97
- @d The whole account | × $5,000,000
- (total) @e Estimated value | [g:$4,850,000]
[right]
answers
- @ok $4,850,000
- @x1 $4,880,000 ;; That is the difference
- @x2 $4,994,000 ;; Only the $6,000 you found
- @x3 $5,150,000 ;; Went up, not down
```

It's ratio estimation, so you need the dollars, and you can leave out the number of accounts. [a] The sample should be $194,000, [b] and the books say $200,000. [c] That's 97 cents on the dollar. [d] Apply that to the whole $5,000,000, [e] [ok] and you get $4,850,000. [x1] $4,880,000 is what you'd get from the difference, $60 an account for 2,000 accounts. It's good math, but it's the wrong method. [x2] $4,994,000 only takes off the $6,000 that turned up in the sample, and says nothing about the accounts that nobody tested. [x3] And $5,150,000 goes the wrong way. The books are too high, so the estimate has to come out lower.

## Where to go next (outro)

So all three auditors did the math right. They just asked the sample different questions. [links] The full chapter is free on cpabear.com, along with practice questions, and a simulation where you size a sample and project the errors. [next] In the next video, we'll leave sampling behind, and follow some money that's in two places at once. [date] See you there.
