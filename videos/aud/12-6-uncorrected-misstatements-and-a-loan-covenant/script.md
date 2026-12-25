---
number: 12.6
title: Simulation: // uncorrected misstatements // and a loan covenant
subtitle: How big does an error have to be?
bear: laptop
strip: The findings | Income | The ratio | The conclusion
links: This simulation, more like it, and the chapter
---

## A narrow margin (hook)

```screen
# The bank wants 1.25, and Larchmont has 1.28
svg h=380
<path d="M80 200H1600" fill="none" stroke="var(--text)" stroke-width="3" />
<g data-at="need"><path d="M1087 90V230" fill="none" stroke="var(--text)" stroke-width="3" stroke-dasharray="3 9" stroke-linecap="round" /><text x="1070" y="70" text-anchor="end" font-weight="500">The bank's limit</text><text x="1087" y="290" text-anchor="middle">1.25</text></g>
<g data-at="has"><circle cx="1383" cy="200" r="18" fill="var(--green)" /><text x="1383" y="140" text-anchor="middle" font-weight="500">Larchmont</text><text x="1383" y="290" text-anchor="middle">1.28</text></g>
<g data-at="def"><text x="80" y="290" class="ax">Below the limit: a default</text></g>
note @six Six misstatements ;; Management corrected one of them
```

Larchmont makes office furniture, and it owes $600,000 to Arden Bank. The loan comes with a condition. [need] Current assets have to be at least 1.25 times current liabilities. [def] If they aren't, it's a default. [has] In the draft statements, Larchmont is at 1.28. So it's fine, by a little. [six] But we've found six misstatements in those statements, and management has fixed only one of them. The others are small, it says. [title] In this simulation, you'll find out what those small errors add up to, and whether small is the right word.

## What is on the screen (view)

```screen
# Three exhibits, and two parts
[left 68]
shot exam-view.png
- @exh (until@open) box 38,400,1912,208 ;; 1
- @open (until@cells) box 2010,231,936,944
- @cells box 793,1419,1039,278
[right]
list numbers
- @exh Three exhibits ;; Materiality, errors, and the loan
- @open The loan ;; And the balance sheet totals
- @cells Answer cells ;; A type, and an amount
[full]
small Practice exam view. Not affiliated with or endorsed by the AICPA, NASBA, or Prometric.
```

Here it is, in our practice exam view. The link is below the video. [exh] There are three exhibits: a memo about materiality, a list of the misstatements, and the loan agreement. [open] The loan agreement has the condition in it, and under that, the totals from the balance sheet. [cells] In part 1, you get five of the findings. For each one, you choose what type it is, and enter what it does to income. Part 2 asks for the current ratio with everything corrected, and then for your conclusion.

## Read the end first (plan)

```screen
# Use the second set of numbers
table The memo | Planning | Year-end
- @m1 Materiality | $280,000 | @y1 $260,000
- @m2 Performance materiality | $210,000 | @y2 $195,000
- @m3 Clearly trivial | $14,000 | @y3 $13,000
note @loan The loan ;; A ratio, so follow current assets and current liabilities, too
```

Before you start, find out where this ends. Part 2 is about the current ratio. So as you work through each finding, don't only ask what it does to income. Ask what it does to current assets, and to current liabilities. You'll write it all down once, instead of going back. Then the memo. [m1] [m2] [m3] It has two sets of numbers. The first set is from September, when the team only had a forecast. The second set is from after year-end, with the real income. [y1] Use the second: $260,000 for materiality, [y2] $195,000 for performance materiality, [y3] and $13,000 for clearly trivial. The list of findings has a column that's easy to skip, too, with management's response. One of the six was corrected. [loan] And from the loan, you need the limit, and the two totals.

## Your turn first (try)

```screen
# Try it before we work it
[left 58]
list numbers
- @go Open the simulation linked below the video
- @time Give yourself about 18 minutes
- @no Finish both parts before you open **Show Correct Answer**
[right]
countdown Come back when you're done
```

Now try it yourself. [go] Open the simulation from the link below. [time] Give it about 18 minutes, [no] and finish both parts before you look at the answers. [stop] Stop the video here, and come back when you're done. [pause 8]

## The roof (roof)

```screen
strip 1
# The work was done in December
timeline 0..10 pad=190
- @done 2 December 19 ;; Repair finished
- @ye 4.2 December 31 ;; Year-end
- @paid 8.2 January 24 ;; Bill paid
- @owe span green 2..8.2 Larchmont owes $46,000
[left 50]
note @type Factual ;; Income is too high by $46,000
[right]
note @liab Current liabilities ;; Too low by $46,000
```

Finding 1 is the roof. [done] The repair was finished on December 19. [paid] Larchmont paid for it on January 24, and that's when it recorded the expense. [ye] So at year-end, there was nothing in the books. [owe] But it already owed the money. [type] There's a bill, and there's a date, so nobody can argue about it. It's factual. The expense is missing from Year 2, so income is $46,000 too high. The question wants an overstatement as a positive number, so enter 46,000. [liab] And on the side, write down that current liabilities are $46,000 too low.

## The inventory (inventory)

```screen
strip 1
# The $72,000 already includes the $9,000
stack max=72000 Overstatement projected to all of the inventory
- @found green 9000 $9,000 ;; Found
- @rest gray 63000 $63,000 ;; In what we did not test
[left 50]
note @type Projected ;; Income is too high by $72,000
[right]
note @ca Current assets ;; Too high by $72,000
```

Finding 2 is the inventory. The team tested a sample, and found $9,000 of overpricing. Then it projected that to all of the inventory, and got $72,000. Which number do you enter? [found] Not $9,000, because that's only what's in the sample. And not $81,000, because the exhibit says that the $72,000 includes the $9,000. [rest] The rest is our best estimate of what's in the items that we didn't test. [type] So it's projected, and you enter 72,000. When ending inventory is too high, cost of goods sold is too low, and income is too high. [ca] Current assets are too high as well.

## The warranty (warranty)

```screen
strip 1
# Go to the low end of the range, and stop
columns h=350 $
- @c1 Larchmont recorded | 180,000
- @c2 green Low end of the range | 215,000
- @c3 High end | 250,000
[left 50]
note @type Judgmental ;; Income is too high by $35,000
[right]
note @liab Current liabilities ;; Too low by $35,000
```

Finding 3 is the warranty. [c1] Larchmont recorded $180,000. From five years of claims, the team came up with a range, [c2] from $215,000 [c3] to $250,000. Management says that its number is reasonable. But it's outside the range, so we don't agree. [type] That makes it judgmental. How much? Measure to the nearest end. Anything in the range would be reasonable, so $215,000 is enough, and the misstatement is $35,000. If you used the middle, or the high end, you went too far. [liab] These claims get paid within 12 months, so that's another $35,000 missing from current liabilities.

## Two zeros (zeros)

```screen
strip 1
# Two findings get a zero, for different reasons
stack max=600000 The note to Arden Bank: $600,000
- @n1 green 150000 $150,000 ;; Due June 30: current
- @n2 gray 450000 $450,000 ;; Long-term
table tight Finding | Type | Income | On the summary?
- @r1 4. The note | Factual | 0 | @s1 Yes
- @r2 5. Office supplies, $4,000 | Clearly trivial | 0 | @s2 No
strip done 1 @s2 Three kinds, and one is trivial
```

The last two findings both get a zero, but for different reasons. Finding 4 is the note to the bank. All $600,000 is in long-term liabilities. [n1] But $150,000 of it is due on June 30, so that part is current. [n2] The rest is in the right place. [r1] It's a factual misstatement. There's a due date, so there's nothing to estimate. Moving it from one liability to another doesn't touch income, so you enter zero. [s1] But it does go on the summary. Write down $150,000 in current liabilities, because we'll need it. [r2] Finding 5 is $4,000 of office supplies. It does make income too high. But it's under $13,000, so it's clearly trivial, [s2] and it never gets on the summary. And finding 6? You won't see it in the grid. That's the one that management corrected.

## Add it up (income)

```screen
strip 2
# Look at income, and it seems fine
table tight Not corrected | Income | Current assets | Current liabilities
- @a1 1. Roof | +46,000 | 0 | -46,000
- @a2 2. Inventory | +72,000 | +72,000 | 0
- @a3 3. Warranty | +35,000 | 0 | -35,000
- @a4 4. Note | 0 | 0 | -150,000
- @a5 (total) Total | +153,000 | @a6 +72,000 | @a7 -231,000
small @key + is overstated, and - is understated
strip done 2 @a5 $153,000 too high
```

Now put them all in one table. [a1] The roof. [key] Plus means too high, and minus means too low. [a2] The inventory. [a3] The warranty. [a4] And the note, which does nothing to income. [a5] Income is $153,000 too high. Is that a lot? Materiality is $260,000, and even performance materiality is $195,000. So by size, it isn't material, and plenty of people would stop right here, and sign. But look at the other two columns. [a6] Current assets are $72,000 too high. [a7] And current liabilities are $231,000 too low. Both of those make the current ratio look better than it is.

## The ratio (ratio)

```screen
strip 3
# Correct both numbers, and divide again
table | In the draft | Correction | Corrected
- @b1 Current assets | $4,100,000 | @c1 -72,000 | @d1 $4,028,000
- @b2 Current liabilities | $3,200,000 | @c2 +231,000 | @d2 $3,431,000
- (total) @b3 Current ratio | 1.28 | | @d3 1.17
--- @line
strip 3
# It was fine by a little, and now it is not
svg h=380
<path d="M80 200H1600" fill="none" stroke="var(--text)" stroke-width="3" />
<path d="M1087 90V230" fill="none" stroke="var(--text)" stroke-width="3" stroke-dasharray="3 9" stroke-linecap="round" />
<text x="1070" y="70" text-anchor="end" font-weight="500">The bank's limit</text><text x="1087" y="290" text-anchor="middle">1.25</text>
<g data-at="line+0.3"><circle cx="1383" cy="200" r="18" fill="var(--quiet)" /><text x="1383" y="140" text-anchor="middle" font-weight="500">Draft</text><text x="1383" y="290" text-anchor="middle">1.28</text></g>
<g data-at="fell"><circle cx="297" cy="200" r="18" fill="var(--green)" /><text x="297" y="140" text-anchor="middle" font-weight="500">Corrected</text><text x="297" y="290" text-anchor="middle">1.17</text></g>
strip done 3 @fell 1.17
```

So here's part 2. [b1] The draft says $4,100,000 of current assets. [c1] Take off the $72,000 of inventory that isn't there, [d1] and you have $4,028,000. [b2] The draft says $3,200,000 of current liabilities. [c2] Add the $231,000 that's missing, for the roof, the warranty, and the note. [d2] That's $3,431,000. [b3] Now divide, [d3] and round to two decimals. It's 1.17. Did you leave out the note, because it had a zero next to it? Then you'd have 1.23. [line] And here's what that means. The draft was a little above the limit. [fell] The corrected ratio is below it, and not by a little.

## The conclusion (conclude)

```screen
strip 4
# The errors are small, and they hide a default
table The choice | Is it true?
- @x1 Not material: below materiality, and no other factor | @w1 No, the loan is a factor
- @x2 Material: above performance materiality | @w2 No, $153,000 is below it
- @x3 Material: the projection needs an upper limit | @w3 No, $72,000 is our estimate
- @ok Material: correcting them breaks the covenant | @w4 [g:Yes]
strip done 4 @w4 Material
```

Now, the conclusion, and there are four choices. [x1] The first says that they aren't material, because the total is below materiality, and nothing else matters. The first half is true. [w1] The second half isn't, because the loan matters. [x2] The next one says that they're material because they're above performance materiality. That one gets the right word for the wrong reason. [w2] $153,000 is below $195,000. [x3] The third says to push the projected error up to some upper limit. [w3] The amount for the summary is the team's best estimate, and that's $72,000. [ok] And the last one says that correcting them would put Larchmont in breach of its covenant. [w4] That's it. The bank reads these statements to decide if there's a default. As they stand, they tell it that there isn't one, and there is. No size makes that immaterial.

## The one with a zero (alone)

```screen
# Which one could do it alone?
svg h=480
<path d="M80 200H1600" fill="none" stroke="var(--text)" stroke-width="3" />
<path d="M1087 90V230" fill="none" stroke="var(--text)" stroke-width="3" stroke-dasharray="3 9" stroke-linecap="round" />
<text x="1070" y="70" text-anchor="end" font-weight="500">The bank's limit, 1.25</text>
<g data-at="each"><circle cx="1175" cy="200" r="16" fill="var(--quiet)" /><circle cx="1215" cy="200" r="16" fill="var(--quiet)" /><circle cx="1258" cy="200" r="16" fill="var(--quiet)" /><text x="1160" y="290">Inventory, roof, or warranty</text><text x="1160" y="336" class="ax">1.26 or 1.27, and still fine</text></g>
<g data-at="note"><circle cx="828" cy="200" r="18" fill="var(--green)" /><text x="828" y="290" text-anchor="middle" font-weight="500">The note</text><text x="828" y="336" text-anchor="middle" class="ax">1.22</text></g>
note @next What happens now? ;; Ask for the corrections, tell the board, and modify the opinion if the answer is no
```

We're done with the simulation, but let's ask one more thing. Say that you corrected only one of these. Which one could break the covenant all by itself? [each] Correct only the inventory, or only the roof, or only the warranty, and Larchmont is still above the limit. [note] Now correct only the note. It drops to 1.22. So the worst one on the whole list is the one that you gave a zero. It's only on the wrong line, but the bank cares about that line. [next] What happens next? We tell the board, and we ask for the corrections again. If the answer is still no, the statements are materially misstated. These errors sit in a few accounts, so that points to a qualified opinion.

## Four habits (recap)

```screen
# For any summary of misstatements
recap
- @r1 Read the end first | Then track what it needs
- @r2 Use the year-end numbers | Not the ones from planning
- @r3 Projected or judgmental | The total, or the nearest end
- @r4 A zero for income | It can still move a ratio
```

So here's what to take with you. [r1] Read the last part first, so you know what to write down along the way. [r2] Use the materiality from year-end, not from planning. [r3] For a projected error, take the whole projection, and for an estimate, go to the nearest end of the range. [r4] And when an error does nothing to income, don't forget about it. Ask what else it moves.

## Where to go next (outro)

So how big does an error have to be? Big enough to change what a reader would do. [links] This simulation is free on cpabear.com, along with more like it and the full chapter. [next] In the next video, we'll stop looking at the errors, and look at the controls that let them through. [date] See you there.
