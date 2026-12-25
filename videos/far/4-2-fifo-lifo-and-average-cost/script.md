---
number: 4.2
title: FIFO, LIFO, and average cost
subtitle: Same goods, five different answers
bear: lantern
links: Inventory: the chapter, practice questions, and a simulation
---

## What did the lamp cost? (hook)

```screen
# Polar Co. sells one of these lamps
cards
- @jan :lamp-desk: Bought in January ;; $10
- @mar :lamp-desk: Bought in March ;; $15
- @oct :lamp-desk: Bought in October ;; $18
eq @q What did that lamp cost?
list plain tight
- @a1 $10, $18, or an average: U.S. GAAP allows all three
```

Polar Co. sells desk lamps. [jan] It bought one in January for $10, [mar] another in March for $15, [oct] and another in October for $18. The three lamps are identical. Then a customer buys one. [q] What did that lamp cost Polar? [a1] You could say $10. You could say $18. You could take an average. U.S. GAAP allows all of them, and each one gives a different profit. [title] In this video, you'll learn to work out every one of those answers, and to spot the one word in a question that changes them.

## Two places for every dollar (pool)

```screen
# Polar buys 600 lamps, at three prices
[left 54]
table Bought | Lamps | Each | Cost
- @b1 January | 300 | $10 | $3,000
- @b2 March | 200 | $15 | 3,000
- @b3 October | 100 | $18 | 1,800
- (total) @avail Total | 600 | | $7,800
[right]
svg h=332
<g data-at="b3" data-fx="fade">
<text class="ax" x="0" y="65">October</text>
<rect x="170" y="0" width="176" height="104" rx="8" style="fill:var(--track)" />
<text x="258" y="65" text-anchor="middle">$18</text>
</g>
<g data-at="b2" data-fx="fade">
<text class="ax" x="0" y="179">March</text>
<rect x="170" y="114" width="176" height="104" rx="8" style="fill:var(--track)" />
<text x="258" y="179" text-anchor="middle">$15</text>
<rect x="356" y="114" width="176" height="104" rx="8" style="fill:var(--track)" />
<text x="444" y="179" text-anchor="middle">$15</text>
</g>
<g data-at="b1" data-fx="fade">
<text class="ax" x="0" y="293">January</text>
<rect x="170" y="228" width="176" height="104" rx="8" style="fill:var(--track)" />
<text x="258" y="293" text-anchor="middle">$10</text>
<rect x="356" y="228" width="176" height="104" rx="8" style="fill:var(--track)" />
<text x="444" y="293" text-anchor="middle">$10</text>
<rect x="542" y="228" width="176" height="104" rx="8" style="fill:var(--track)" />
<text x="630" y="293" text-anchor="middle">$10</text>
</g>
small @block Each block is 100 lamps
--- @split
# Every dollar goes to one of two places
stack max=600 The 600 lamps
- @sold gray 400 400 sold ;; Cost of goods sold
- @unsold green 200 200 left ;; Ending inventory
list
- @tag Specific identification ;; Track the actual cost of each lamp
- @rule Or a rule ;; FIFO, LIFO, or an average
```

Let's follow Polar through its first year. [b1] In January, it buys 300 lamps at $10. [b2] In March, 200 more at $15. [b3] And in October, another 100 at $18. [avail] That's 600 lamps, and together they cost $7,800. [block] In the picture, each block is 100 lamps, with the oldest at the bottom. [split] During the year, Polar sells 400 of them. [sold] The cost of those 400 becomes cost of goods sold. [unsold] The cost of the 200 that are left stays on the balance sheet, as ending inventory. Every dollar of the $7,800 ends up in one place or the other. So which dollars go where? [tag] You could track the actual cost of each lamp. That's called specific identification. [rule] Or you can pick a rule, and that's where FIFO, LIFO, and the averages come in.

## FIFO (fifo)

```screen
# FIFO: the oldest costs are sold first
[left 46]
svg h=332
<g>
<text class="ax" x="0" y="65">October</text>
<rect x="170" y="0" width="176" height="104" rx="8" style="fill:var(--track)" />
<rect x="170" y="0" width="176" height="104" rx="8" style="fill:var(--tint)" data-at="stay" data-fx="fade" data-hide="" />
<text x="258" y="65" text-anchor="middle">$18</text>
</g>
<g>
<text class="ax" x="0" y="179">March</text>
<rect x="170" y="114" width="176" height="104" rx="8" style="fill:var(--track)" />
<rect x="170" y="114" width="176" height="104" rx="8" fill="white" data-at="s2" data-fx="fade" data-hide="" />
<rect x="171.5" y="115.5" width="173.0" height="101" rx="7" fill="none" style="stroke:var(--line)" stroke-width="3" stroke-dasharray="12 9" data-at="s2" data-fx="fade" data-hide="" />
<text x="258" y="179" text-anchor="middle">$15</text>
<rect x="356" y="114" width="176" height="104" rx="8" style="fill:var(--track)" />
<rect x="356" y="114" width="176" height="104" rx="8" style="fill:var(--tint)" data-at="stay" data-fx="fade" data-hide="" />
<text x="444" y="179" text-anchor="middle">$15</text>
</g>
<g>
<text class="ax" x="0" y="293">January</text>
<rect x="170" y="228" width="176" height="104" rx="8" style="fill:var(--track)" />
<rect x="170" y="228" width="176" height="104" rx="8" fill="white" data-at="s1" data-fx="fade" data-hide="" />
<rect x="171.5" y="229.5" width="173.0" height="101" rx="7" fill="none" style="stroke:var(--line)" stroke-width="3" stroke-dasharray="12 9" data-at="s1" data-fx="fade" data-hide="" />
<text x="258" y="293" text-anchor="middle">$10</text>
<rect x="356" y="228" width="176" height="104" rx="8" style="fill:var(--track)" />
<rect x="356" y="228" width="176" height="104" rx="8" fill="white" data-at="s1" data-fx="fade" data-hide="" />
<rect x="357.5" y="229.5" width="173.0" height="101" rx="7" fill="none" style="stroke:var(--line)" stroke-width="3" stroke-dasharray="12 9" data-at="s1" data-fx="fade" data-hide="" />
<text x="444" y="293" text-anchor="middle">$10</text>
<rect x="542" y="228" width="176" height="104" rx="8" style="fill:var(--track)" />
<rect x="542" y="228" width="176" height="104" rx="8" fill="white" data-at="s1" data-fx="fade" data-hide="" />
<rect x="543.5" y="229.5" width="173.0" height="101" rx="7" fill="none" style="stroke:var(--line)" stroke-width="3" stroke-dasharray="12 9" data-at="s1" data-fx="fade" data-hide="" />
<text x="630" y="293" text-anchor="middle">$10</text>
</g>
small ==@stay Green== is what is left.
[right]
table What is left | Cost
- @l1 100 at $18 | $1,800
- @l2 100 at $15 | 1,500
- (total) @ei Ending inventory | $3,300
- @cg Cost of goods sold ;; $7,800 - $3,300 | $4,500
```

FIFO means first in, first out. The oldest costs go to cost of goods sold first. Polar sold 400 lamps, so take 400 from the bottom. [s1] All 300 from January, [s2] and 100 from March. [stay] What's left is the newest: 100 from March, and the 100 from October. Now, here's a way to save time. There are fewer lamps left than sold, so price the ones that are left. [l1] 100 at $18 is $1,800. [l2] 100 at $15 is $1,500. [ei] So ending inventory is $3,300. [cg] Subtract that from $7,800, and cost of goods sold is $4,500.

## LIFO (lifo)

```screen
# LIFO: the newest costs are sold first
[left 46]
svg h=332
<g>
<text class="ax" x="0" y="65">October</text>
<rect x="170" y="0" width="176" height="104" rx="8" style="fill:var(--track)" />
<rect x="170" y="0" width="176" height="104" rx="8" fill="white" data-at="s1" data-fx="fade" data-hide="" />
<rect x="171.5" y="1.5" width="173.0" height="101" rx="7" fill="none" style="stroke:var(--line)" stroke-width="3" stroke-dasharray="12 9" data-at="s1" data-fx="fade" data-hide="" />
<text x="258" y="65" text-anchor="middle">$18</text>
</g>
<g>
<text class="ax" x="0" y="179">March</text>
<rect x="170" y="114" width="176" height="104" rx="8" style="fill:var(--track)" />
<rect x="170" y="114" width="176" height="104" rx="8" fill="white" data-at="s2" data-fx="fade" data-hide="" />
<rect x="171.5" y="115.5" width="173.0" height="101" rx="7" fill="none" style="stroke:var(--line)" stroke-width="3" stroke-dasharray="12 9" data-at="s2" data-fx="fade" data-hide="" />
<text x="258" y="179" text-anchor="middle">$15</text>
<rect x="356" y="114" width="176" height="104" rx="8" style="fill:var(--track)" />
<rect x="356" y="114" width="176" height="104" rx="8" fill="white" data-at="s2" data-fx="fade" data-hide="" />
<rect x="357.5" y="115.5" width="173.0" height="101" rx="7" fill="none" style="stroke:var(--line)" stroke-width="3" stroke-dasharray="12 9" data-at="s2" data-fx="fade" data-hide="" />
<text x="444" y="179" text-anchor="middle">$15</text>
</g>
<g>
<text class="ax" x="0" y="293">January</text>
<rect x="170" y="228" width="176" height="104" rx="8" style="fill:var(--track)" />
<rect x="170" y="228" width="176" height="104" rx="8" style="fill:var(--tint)" data-at="stay" data-fx="fade" data-hide="" />
<text x="258" y="293" text-anchor="middle">$10</text>
<rect x="356" y="228" width="176" height="104" rx="8" style="fill:var(--track)" />
<rect x="356" y="228" width="176" height="104" rx="8" style="fill:var(--tint)" data-at="stay" data-fx="fade" data-hide="" />
<text x="444" y="293" text-anchor="middle">$10</text>
<rect x="542" y="228" width="176" height="104" rx="8" style="fill:var(--track)" />
<rect x="542" y="228" width="176" height="104" rx="8" fill="white" data-at="s3" data-fx="fade" data-hide="" />
<rect x="543.5" y="229.5" width="173.0" height="101" rx="7" fill="none" style="stroke:var(--line)" stroke-width="3" stroke-dasharray="12 9" data-at="s3" data-fx="fade" data-hide="" />
<text x="630" y="293" text-anchor="middle">$10</text>
</g>
small ==@stay Green== is what is left.
[right]
table | LIFO | FIFO
- @ei Ending inventory ;; 200 at $10 | $2,000 | @more $3,300
- @cg Cost of goods sold ;; $7,800 - $2,000 | $5,800 | @more $4,500
```

LIFO turns that upside down. Last in, first out, so the newest costs go first. Take 400 from the top. [s1] The 100 from October. [s2] The 200 from March. [s3] That's 300, so take one more block, from January. [stay] What's left is the oldest cost, 200 lamps from January. [ei] 200 at $10 is $2,000, and that's all of ending inventory. [cg] Cost of goods sold is the rest, $5,800. [more] It's the same 400 lamps, and they cost $1,300 more than they did under FIFO.

## Weighted average (average)

```screen
# Weighted average: one cost for every lamp
[left 54]
cap What Polar paid
svg h=332
<g>
<text class="ax" x="0" y="65">October</text>
<rect x="170" y="0" width="176" height="104" rx="8" style="fill:var(--track)" />
<text x="258" y="65" text-anchor="middle">$18</text>
</g>
<g>
<text class="ax" x="0" y="179">March</text>
<rect x="170" y="114" width="176" height="104" rx="8" style="fill:var(--track)" />
<text x="258" y="179" text-anchor="middle">$15</text>
<rect x="356" y="114" width="176" height="104" rx="8" style="fill:var(--track)" />
<text x="444" y="179" text-anchor="middle">$15</text>
</g>
<g>
<text class="ax" x="0" y="293">January</text>
<rect x="170" y="228" width="176" height="104" rx="8" style="fill:var(--track)" />
<text x="258" y="293" text-anchor="middle">$10</text>
<rect x="356" y="228" width="176" height="104" rx="8" style="fill:var(--track)" />
<text x="444" y="293" text-anchor="middle">$10</text>
<rect x="542" y="228" width="176" height="104" rx="8" style="fill:var(--track)" />
<text x="630" y="293" text-anchor="middle">$10</text>
</g>
[right]
cap @each What each lamp costs now
svg h=332
<g data-at="each" data-fx="fade">
<rect x="0" y="0" width="176" height="104" rx="8" style="fill:var(--track)" />
<text x="88" y="65" text-anchor="middle">$13</text>
</g>
<g data-at="each+0.1" data-fx="fade">
<rect x="0" y="114" width="176" height="104" rx="8" style="fill:var(--track)" />
<text x="88" y="179" text-anchor="middle">$13</text>
<rect x="186" y="114" width="176" height="104" rx="8" style="fill:var(--track)" />
<text x="274" y="179" text-anchor="middle">$13</text>
</g>
<g data-at="each+0.2" data-fx="fade">
<rect x="0" y="228" width="176" height="104" rx="8" style="fill:var(--track)" />
<text x="88" y="293" text-anchor="middle">$13</text>
<rect x="186" y="228" width="176" height="104" rx="8" style="fill:var(--track)" />
<text x="274" y="293" text-anchor="middle">$13</text>
<rect x="372" y="228" width="176" height="104" rx="8" style="fill:var(--track)" />
<text x="460" y="293" text-anchor="middle">$13</text>
</g>
[full]
eq @div $7,800 ÷ 600 lamps | @each **= $13 each**
--- @both
# The same $13 prices both parts
[left 50]
table At $13 each | Cost
- @w1 200 left | $2,600
- @w2 400 sold | 5,200
- (total) @w3 All 600 | $7,800
[right]
note @trap Not the simple average ;; @simple ($10 + $15 + $18) ÷ 3 = $14.33
text @half Half the lamps cost $10, so that price counts for more
```

The third rule doesn't pick old or new. It blends them. [div] Take the whole $7,800, divide by all 600 lamps, [each] and every lamp costs $13. [both] Then use $13 for both parts. [w1] The 200 lamps left are $2,600. [w2] The 400 sold are $5,200. [w3] Add them, and you're back to $7,800. [trap] There's a trap here. Don't just average the three prices. [simple] $10, $15, and $18 average out to $14.33, and that's wrong, because it acts as if Polar bought the same number of lamps at each price. [half] Half of these lamps cost $10, and that price has to count for more. So go back to total cost, divided by total units.

## When prices rise (compare)

```screen
# The same $7,800, split three ways
columns h=470 $ stacked
- (legend) green Ending inventory
- (legend) gray Cost of goods sold
- @f FIFO | 3,300 | 4,500
- @w Weighted average | 2,600 | 5,200
- @l LIFO | 2,000 | 5,800
--- @rise
# When prices rise, LIFO means lowest
table | Sales | Cost | Gross profit | Ending inventory
- @rf FIFO | $12,000 | $4,500 | $7,500 | $3,300
- @ra Weighted average | 12,000 | 5,200 | 6,800 | 2,600
- (hl@low) @rl LIFO | 12,000 | 5,800 | 6,200 | 2,000
```

Put the three side by side. The total never changes. What changes is the split. [f] FIFO leaves the most in inventory, [w] the average is in the middle, [l] and LIFO leaves the least. [rise] And that changes profit. Say Polar sold those lamps for $30 each. That's $12,000 of sales, whichever method it uses. [rf] With FIFO, gross profit is $7,500. [ra] With the average, $6,800. [rl] With LIFO, only $6,200. The exam often asks about this without a calculation. Which method gives the highest income, or the highest ending inventory? When prices rise, [low] LIFO means lowest. Lowest inventory, lowest income. FIFO is the highest of both, and the average falls in between.

## Periodic or perpetual (systems)

```screen
# Now the date of the sale matters
timeline 0..12
- 0 January ;; 300 at $10
- 2 March ;; 200 at $15
- @sale 5 ^ June 1 ;; 400 sold
- @d3 9 October ;; 100 at $18
buckets
- @per Periodic system ;; Works out the cost at the end
- @perp Perpetual system ;; Works out the cost at each sale
text @same **FIFO** gives the same answer either way. **LIFO** and **average** can differ.
```

Now for that one word. So far, I haven't told you when Polar sold the lamps, because it didn't matter. We used a periodic system. [per] Periodic means you count what's left and work out the cost once, at the end of the period, with the whole year in front of you. [perp] A perpetual system keeps a running balance. It works out the cost at each sale, using only what's on hand that day. [sale] And Polar made its sale on June 1. [d3] The October lamps weren't there yet. [same] For FIFO, that changes nothing. The oldest costs are the oldest costs, whenever you look. But LIFO and average can give a different answer, so let's do both again.

## Perpetual LIFO (perpetual)

```screen
# Perpetual LIFO uses only what is on hand
[left 46]
svg h=332
<g data-at="oct" data-fx="fade">
<text class="ax" x="0" y="65">October</text>
<rect x="170" y="0" width="176" height="104" rx="8" style="fill:var(--track)" />
<rect x="170" y="0" width="176" height="104" rx="8" style="fill:var(--tint)" data-at="oct+0.5" data-fx="fade" data-hide="" />
<text x="258" y="65" text-anchor="middle">$18</text>
</g>
<g>
<text class="ax" x="0" y="179">March</text>
<rect x="170" y="114" width="176" height="104" rx="8" style="fill:var(--track)" />
<rect x="170" y="114" width="176" height="104" rx="8" fill="white" data-at="s1" data-fx="fade" data-hide="" />
<rect x="171.5" y="115.5" width="173.0" height="101" rx="7" fill="none" style="stroke:var(--line)" stroke-width="3" stroke-dasharray="12 9" data-at="s1" data-fx="fade" data-hide="" />
<text x="258" y="179" text-anchor="middle">$15</text>
<rect x="356" y="114" width="176" height="104" rx="8" style="fill:var(--track)" />
<rect x="356" y="114" width="176" height="104" rx="8" fill="white" data-at="s1" data-fx="fade" data-hide="" />
<rect x="357.5" y="115.5" width="173.0" height="101" rx="7" fill="none" style="stroke:var(--line)" stroke-width="3" stroke-dasharray="12 9" data-at="s1" data-fx="fade" data-hide="" />
<text x="444" y="179" text-anchor="middle">$15</text>
</g>
<g>
<text class="ax" x="0" y="293">January</text>
<rect x="170" y="228" width="176" height="104" rx="8" style="fill:var(--track)" />
<rect x="170" y="228" width="176" height="104" rx="8" style="fill:var(--tint)" data-at="stay" data-fx="fade" data-hide="" />
<text x="258" y="293" text-anchor="middle">$10</text>
<rect x="356" y="228" width="176" height="104" rx="8" style="fill:var(--track)" />
<rect x="356" y="228" width="176" height="104" rx="8" fill="white" data-at="s2" data-fx="fade" data-hide="" />
<rect x="357.5" y="229.5" width="173.0" height="101" rx="7" fill="none" style="stroke:var(--line)" stroke-width="3" stroke-dasharray="12 9" data-at="s2" data-fx="fade" data-hide="" />
<text x="444" y="293" text-anchor="middle">$10</text>
<rect x="542" y="228" width="176" height="104" rx="8" style="fill:var(--track)" />
<rect x="542" y="228" width="176" height="104" rx="8" fill="white" data-at="s2" data-fx="fade" data-hide="" />
<rect x="543.5" y="229.5" width="173.0" height="101" rx="7" fill="none" style="stroke:var(--line)" stroke-width="3" stroke-dasharray="12 9" data-at="s2" data-fx="fade" data-hide="" />
<text x="630" y="293" text-anchor="middle">$10</text>
</g>
small ==@stay Green== is what is left.
[right]
table Sold on June 1 | Cost
- @l1 200 at $15 | $3,000
- @l2 200 at $10 | 2,000
- (total) @cg Cost of goods sold | $5,000
- @ei Ending inventory ;; $7,800 - $5,000 | $2,800
--- @why
# Why the two LIFO answers differ
[left 54]
cap Perpetual: $5,000 of cost
svg h=332
<g>
<text class="ax" x="0" y="65">October</text>
<rect x="170" y="0" width="176" height="104" rx="8" style="fill:var(--track)" />
<rect x="170" y="0" width="176" height="104" rx="8" style="fill:var(--tint)" data-at="why" data-fx="fade" data-hide="" />
<text x="258" y="65" text-anchor="middle">$18</text>
</g>
<g>
<text class="ax" x="0" y="179">March</text>
<rect x="170" y="114" width="176" height="104" rx="8" style="fill:var(--track)" />
<rect x="170" y="114" width="176" height="104" rx="8" fill="white" data-at="why" data-fx="fade" data-hide="" />
<rect x="171.5" y="115.5" width="173.0" height="101" rx="7" fill="none" style="stroke:var(--line)" stroke-width="3" stroke-dasharray="12 9" data-at="why" data-fx="fade" data-hide="" />
<text x="258" y="179" text-anchor="middle">$15</text>
<rect x="356" y="114" width="176" height="104" rx="8" style="fill:var(--track)" />
<rect x="356" y="114" width="176" height="104" rx="8" fill="white" data-at="why" data-fx="fade" data-hide="" />
<rect x="357.5" y="115.5" width="173.0" height="101" rx="7" fill="none" style="stroke:var(--line)" stroke-width="3" stroke-dasharray="12 9" data-at="why" data-fx="fade" data-hide="" />
<text x="444" y="179" text-anchor="middle">$15</text>
</g>
<g>
<text class="ax" x="0" y="293">January</text>
<rect x="170" y="228" width="176" height="104" rx="8" style="fill:var(--track)" />
<rect x="170" y="228" width="176" height="104" rx="8" style="fill:var(--tint)" data-at="why" data-fx="fade" data-hide="" />
<text x="258" y="293" text-anchor="middle">$10</text>
<rect x="356" y="228" width="176" height="104" rx="8" style="fill:var(--track)" />
<rect x="356" y="228" width="176" height="104" rx="8" fill="white" data-at="why" data-fx="fade" data-hide="" />
<rect x="357.5" y="229.5" width="173.0" height="101" rx="7" fill="none" style="stroke:var(--line)" stroke-width="3" stroke-dasharray="12 9" data-at="why" data-fx="fade" data-hide="" />
<text x="444" y="293" text-anchor="middle">$10</text>
<rect x="542" y="228" width="176" height="104" rx="8" style="fill:var(--track)" />
<rect x="542" y="228" width="176" height="104" rx="8" fill="white" data-at="why" data-fx="fade" data-hide="" />
<rect x="543.5" y="229.5" width="173.0" height="101" rx="7" fill="none" style="stroke:var(--line)" stroke-width="3" stroke-dasharray="12 9" data-at="why" data-fx="fade" data-hide="" />
<text x="630" y="293" text-anchor="middle">$10</text>
</g>
[right]
cap @why2 Periodic: $5,800 of cost
svg h=332
<g data-at="why2" data-fx="fade">
<rect x="0" y="0" width="176" height="104" rx="8" style="fill:var(--track)" />
<rect x="0" y="0" width="176" height="104" rx="8" fill="white" data-at="why2" data-fx="fade" data-hide="" />
<rect x="1.5" y="1.5" width="173.0" height="101" rx="7" fill="none" style="stroke:var(--line)" stroke-width="3" stroke-dasharray="12 9" data-at="why2" data-fx="fade" data-hide="" />
<text x="88" y="65" text-anchor="middle">$18</text>
</g>
<g data-at="why2" data-fx="fade">
<rect x="0" y="114" width="176" height="104" rx="8" style="fill:var(--track)" />
<rect x="0" y="114" width="176" height="104" rx="8" fill="white" data-at="why2" data-fx="fade" data-hide="" />
<rect x="1.5" y="115.5" width="173.0" height="101" rx="7" fill="none" style="stroke:var(--line)" stroke-width="3" stroke-dasharray="12 9" data-at="why2" data-fx="fade" data-hide="" />
<text x="88" y="179" text-anchor="middle">$15</text>
<rect x="186" y="114" width="176" height="104" rx="8" style="fill:var(--track)" />
<rect x="186" y="114" width="176" height="104" rx="8" fill="white" data-at="why2" data-fx="fade" data-hide="" />
<rect x="187.5" y="115.5" width="173.0" height="101" rx="7" fill="none" style="stroke:var(--line)" stroke-width="3" stroke-dasharray="12 9" data-at="why2" data-fx="fade" data-hide="" />
<text x="274" y="179" text-anchor="middle">$15</text>
</g>
<g data-at="why2" data-fx="fade">
<rect x="0" y="228" width="176" height="104" rx="8" style="fill:var(--track)" />
<rect x="0" y="228" width="176" height="104" rx="8" style="fill:var(--tint)" data-at="why2" data-fx="fade" data-hide="" />
<text x="88" y="293" text-anchor="middle">$10</text>
<rect x="186" y="228" width="176" height="104" rx="8" style="fill:var(--track)" />
<rect x="186" y="228" width="176" height="104" rx="8" style="fill:var(--tint)" data-at="why2" data-fx="fade" data-hide="" />
<text x="274" y="293" text-anchor="middle">$10</text>
<rect x="372" y="228" width="176" height="104" rx="8" style="fill:var(--track)" />
<rect x="372" y="228" width="176" height="104" rx="8" fill="white" data-at="why2" data-fx="fade" data-hide="" />
<rect x="373.5" y="229.5" width="173.0" height="101" rx="7" fill="none" style="stroke:var(--line)" stroke-width="3" stroke-dasharray="12 9" data-at="why2" data-fx="fade" data-hide="" />
<text x="460" y="293" text-anchor="middle">$10</text>
</g>
[full]
text @cant A perpetual system cannot charge October costs to a June sale
```

Go back to June 1. Polar has five blocks, from January and March. LIFO still takes the newest costs first, but now that means the newest on hand. [s1] All 200 from March, [l1] $3,000. [s2] Then 200 from January, [l2] $2,000. [cg] So cost of goods sold is $5,000. [stay] One block is left. [oct] In October, the new lamps come in on top, and they stay there. [ei] Ending inventory is $2,800. [why] So why did we get $5,800 before? Look at October. In a perpetual system, those lamps are still here. [why2] The periodic system waited until the end of the year, took the newest costs of the whole year, and charged October's lamps to a sale made in June. [cant] A perpetual system can't do that.

## Moving average (moving)

```screen
# Every purchase makes a new average
table | Lamps | Average | Inventory
- @m1 January: buy 300 at $10 | 300 | $10 | $3,000
- @m2 March: buy 200 at $15 | 500 | @m2a $12 | $6,000
- @m3 June: sell 400 at $12 ;; Cost of goods sold: $4,800 | @m3a 100 | ==@m3+1.6 $12== | @m3a $1,200
- @m4 October: buy 100 at $18 | 200 | @m4a $15 | $3,000
--- @pic
# Purchases move the average, and sales do not
chart h=640 x=0..12 y=8..16:2 $ xt="0 January, 2 March, 5 June, 9 October, 12 December"
- @one hline gray 13 at=0.2,13.5 ;; Periodic: one average, $13
- @pic line green 0,10 2,10 2,12 9,12 9,15 12,15 dur=2.4 at=9.4,14.5 ;; Moving average
- @dot dot dark 5,12 at=4.1,11.2 ;; Sale at $12
```

An average works the same way. In a perpetual system, it's called a moving average, because every purchase makes a new one. [m1] Polar starts with 300 lamps at $10. [m2] In March it adds 200 at $15. Now it has 500 lamps that cost $6,000, [m2a] and the average is $12. [m3] In June, it sells 400 lamps at that average. That's $4,800 of cost of goods sold, [m3a] and 100 lamps are left, at $1,200. [m4] In October it buys 100 at $18. That's 200 lamps for $3,000, [m4a] and a new average of $15. [pic] Look at how the average moves. It jumps at each purchase, [dot] and it doesn't move at all when Polar sells. [one] The periodic method used one average, $13, for the whole year. So never use a year's average when the question says perpetual.

## The whole thing on one screen (recap)

```screen
# One sale, five answers
table Method | System | Costs that are sold | Amount
- @r1 FIFO | Either | The oldest | $4,500
- @r2 Moving average | Perpetual | The average that day | $4,800
- @r3 LIFO | Perpetual | The newest on hand that day | $5,000
- @r4 Weighted average | Periodic | The average for the year | $5,200
- @r5 LIFO | Periodic | The newest of the year | $5,800
```

Here they are together. One sale of 400 lamps, and five different costs. [r1] FIFO, the oldest costs, in either system. [r2] Moving average, the average on the day of the sale. [r3] Perpetual LIFO, the newest costs on hand that day. [r4] Weighted average, one average for the whole year. [r5] And periodic LIFO, the newest costs of the year. So before you calculate anything, find two things in the question: the method, and the word periodic or perpetual.

## Your turn (question)

Now you try one. This question is from the book. Bear Co. makes two purchases and one sale in January, and you need the inventory at the end of the month. Find the method and the system first. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# Bear Co.: $5,320 of inventory
[left 58]
table tight | Units | Average | Inventory
- @a1 Jan. 1 balance ;; 200 at $10 | 200 | $10.00 | $2,000
- @a2 Jan. 10 purchase ;; 300 at $12 | 500 | $11.20 | $5,600
- @a3 Jan. 15 sale ;; 400 at $11.20 | 100 | $11.20 | $1,120
- @a4 Jan. 20 purchase ;; 300 at $14 | 400 | $13.30 | @ok **$5,320**
[right]
answers
- @w1 $4,800 ;; Simple average of the three prices
- @w2 $4,900 ;; One average for the whole month
- @w3 $5,200 ;; Perpetual LIFO
- @ok $5,320
```

Perpetual, and moving average. So keep a running balance. [a1] Start with 200 units at $10. That's $2,000. [a2] On January 10, Bear buys 300 at $12. Now it has 500 units for $5,600, and the average is $11.20. [a3] The sale takes 400 units out at that average, and leaves 100 units, at $1,120. [a4] Then 300 more come in at $14, for $4,200. [ok] $1,120 plus $4,200 is $5,320. Now the wrong answers. [w1] $4,800 uses the simple average of the three prices, $12, and ignores the number of units. [w2] $4,900 is the periodic weighted average. It uses the January 20 purchase to price a sale made on January 15. [w3] And $5,200 is perpetual LIFO. That's the right system, with the wrong method.

## Where to go next (outro)

That's FIFO, LIFO, and average cost. [links] The full chapter is free on cpabear.com, along with practice questions and a simulation that asks for all five of these answers. [next] In the next video, we'll see what LIFO does with thousands of products and years of layers. [date] See you there.
