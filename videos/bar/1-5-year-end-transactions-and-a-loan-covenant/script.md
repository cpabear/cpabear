---
number: 1.5
title: Simulation: // year-end transactions // and a loan covenant
subtitle: Both deals help, and only one is enough
bear: laptop
strip: Four ratios | Two deals | Three questions
links: This simulation, more like it, and the chapter
---

## Nineteen days (hook)

```screen
# Winterbourne is about to break a promise
svg h=280
<path class="gr" d="M60 150H1620" />
<path data-at="lim" data-fx="sweep" d="M660 150H1620" stroke="var(--green)" stroke-width="6" />
<g data-at="lim" data-fx="fade"><path d="M660 120V180" stroke="var(--text)" stroke-width="5" /><text x="660" y="222" text-anchor="middle" font-weight="500">1.50</text><text x="660" y="266" text-anchor="middle" class="ax">The bank's minimum</text></g>
<g data-at="last" data-fx="fade"><circle cx="1200" cy="150" r="16" fill="var(--quiet)" /><text x="1200" y="60" text-anchor="middle" font-weight="500">1.80</text><text x="1200" y="104" text-anchor="middle" class="ax">Last year</text></g>
<g data-at="now" data-fx="fade"><circle cx="498" cy="150" r="16" fill="var(--quiet)" /><text x="498" y="60" text-anchor="middle" font-weight="500">1.41</text><text x="498" y="104" text-anchor="middle" class="ax">This year</text></g>
note @days 19 days left ;; The bank tests the ratio on December 31
```

Winterbourne makes kitchen cabinets, and it borrows from a bank. In the loan agreement, it promised the bank [lim] that its current ratio would be at least 1.50 at the end of every year. [last] Last year, it was 1.80, so nobody worried. [now] This year, it's heading for 1.41. [days] It's December 12, so there are 19 days left. There are two deals that Winterbourne could close before then, and the chief financial officer wants to know which one saves it. Both of them make the ratio better. [title] In this simulation, you'll work out four ratios, run both deals through the balance sheet, and find the reasons that a board would ask for.

## What is on the screen (view)

```screen
# Three exhibits, and three parts
[left 68]
shot exam-view.png
- @exh (until@mail) box 38,400,1912,208 ;; 1
- @mail (until@cells) box 2010,230,936,1400
- @cells box 1232,1158,604,348
[right]
list numbers
- @exh Three exhibits ;; Two statements and an email
- @mail The email ;; The bank's rules, and both deals
- @cells Answer cells ;; Four ratios in part 1
[full]
small Practice exam view. Not affiliated with or endorsed by the AICPA, NASBA, or Prometric.
```

Here it is, in our practice exam view. The link is below the video. [exh] There are three exhibits: two years of balance sheets, two years of income statements, and an email from the CFO. [mail] The email has the bank's rules, some news about the year, and the two deals. [cells] Part 1 asks for four ratios. Part 2 asks for two of them again, after each deal. And part 3 asks which deal works, and why two of the ratios moved.

## Read the email first (plan)

```screen
# The email tells you how to do the math
[left 68]
table The email says | So you
- @w1 Ratios with both statements use averages | Average two balance sheets
- @w2 Total liabilities to equity | Count everything owed
- @w3 Evaluate each deal on its own | Start over for each one
- @w4 Ignore income taxes | Take a loss straight to equity
[right]
image npv-cash-ladder 1:1 w=360
```

Before you touch the calculator, read the email. It isn't only background. It tells you how to do the math. [w1] When a ratio uses both statements, use the average of the opening and closing balances. [w2] The bank's second ratio uses total liabilities, not only the loans. [w3] Take each deal as if it's the only one, so don't stack the second on top of the first. [w4] And ignore taxes. In a simulation like this one, most wrong answers aren't bad arithmetic. They come from skipping one of these lines.

## Your turn first (try)

```screen
# Try it before we work it
[left 58]
list numbers
- @go Open the simulation linked below the video
- @time Give yourself about 18 minutes
- @no Finish all three parts before you open **Show Correct Answer**
[right]
countdown Come back when you're done
image dashboard-inspector 1:1 w=290
```

Try it yourself first. [go] Open the simulation from the link below. [time] Give it about 18 minutes, [no] and finish all three parts before you look at the answers. [stop] Stop the video here, and come back when you're done. [pause 8]

## Two that need an average (activity)

```screen
strip 1
# Two of the ratios need an average
[left 70]
table tight | Receivables | Inventory
- @o1 Start of the year | $4,600,000 | @o1b $5,000,000
- @o2 End of the year | 7,300,000 | @o2b 7,600,000
- (total) @o3 Average | $5,950,000 | @o3b $6,300,000
eq @d1 $5,950,000 ÷ $47,500,000 | @d1+0.5 × 365 | @d2 **= 45.7 days**
eq @t1 $33,725,000 ÷ $6,300,000 | @t2 **= 5.35 times**
[right]
image eoq-order-cycle 1:1 w=360
```

Part 1. Days sales outstanding is how long it takes to collect from a customer. It uses receivables, from the balance sheet, and sales, from the income statement. So you need an average. [o1] $4.6 million at the start, [o2] $7.3 million at the end, [o3] and that's $5.95 million. [d1] Divide by sales, times 365, [d2] and it's 45.7 days. Last year it was 37.4. If you got 56.1, you used the year-end balance. [o1b] Now do the same with inventory. [o2b] It went from 5 to 7.6, [o3b] so the average is $6.3 million. [t1] Inventory turnover starts with cost of goods sold, not sales, because inventory is carried at cost. [t2] So that's 5.35 times, down from 6.13. Customers pay more slowly, and the cabinets sit longer. Remember that for part 3.

## The two that the bank tests (tests)

```screen
strip 1
# One of the bank's three tests fails
table tight | Winterbourne | The bank's limit
- (hl@bad) @c1 Current ratio | @c1b 1.41 | @c1c At least 1.50
- @l1 Total liabilities to equity | @l1b 1.40 | @l1c No more than 1.75
- @n1 Tangible net worth | @n1b $14,200,000 | @n1c At least $12,000,000
eq @c1 Current: $15,950,000 ÷ $11,350,000 | @c1b **= 1.41**
eq @l1 Liabilities: $19,850,000 ÷ $14,200,000 | @l1b **= 1.40**
strip done 1 @bad The current ratio is too low
```

The other two come from the year-end balance sheet alone, so there's nothing to average. [c1] The current ratio is $15.95 million, over $11.35 million. [c1b] 1.41, [c1c] and the bank wants 1.50. [l1] Total liabilities are $19.85 million, over $14.2 million of equity. [l1b] That's 1.40, [l1c] and the limit is 1.75, so that one is fine. If you got 0.98, you only counted the loans. The third test is tangible net worth. [n1] That's equity without the intangible assets, and a note under the balance sheet says that there aren't any. [n1b] So it's $14.2 million, [n1c] and that's enough. [bad] One test fails, and it's the current ratio. So that's what a deal has to fix.

## The first deal (term)

```screen
strip 2
# The loan does not shrink, but most of it moves
bridge h=390 $
- @b1 (start) Current liabilities | 11,350,000
- @b2 The credit line leaves | -3,900,000
- @b3 Due in Year 3 | +780,000
- @b4 (total) green After the deal | 8,230,000
[left 52]
eq @k1 $15,950,000 ÷ $8,230,000 | @k2 **= 1.94**
[right]
text @same Liabilities to equity: ==@same2 still 1.40==
```

Part 2, transaction 1. The bank offers to turn the credit line into a five-year term loan. No cash moves. All that changes is when it's due. [b1] Start with $11.35 million of current liabilities. [b2] The credit line leaves, $3.9 million. [b3] But the part that's due within a year has to come back, and that's $780,000. This is the step that people miss. [b4] So you have $8.23 million. [k1] The current assets are the same, [k2] and the ratio is 1.94. If you got 2.14, you forgot to bring back the $780,000. [same] What about liabilities to equity? Winterbourne owes exactly as much as it did before. [same2] So it's still 1.40, and you don't have to work it out again.

## The second deal (sell)

```screen
strip 2
# The receivables turn into cash, and the cash is gone
table tight | Before | The deal | After
- @s1 Current assets | $15,950,000 | @s1b (2,000,000) | @s1c $13,950,000
- @s2 Current liabilities | 11,350,000 | @s2b (1,940,000) | @s2c 9,410,000
- (total) @s3 Current ratio | 1.41 | | @s3b 1.48
- @s4 Total liabilities | 19,850,000 | @s4b (1,940,000) | @s4c 17,910,000
- @s5 Equity | 14,200,000 | @s5b (60,000) | @s5c 14,140,000
- (total) @s6 Liabilities to equity | 1.40 | | @s6b 1.27
strip done 2 @s6b 1.94 or 1.48
```

Now start over, for transaction 2. Winterbourne sells $2 million of its receivables, for $1.94 million in cash, and it uses all of the cash to pay suppliers. [s1] So what happens to current assets? The receivables go. The cash comes in, and goes right out again. [s1b] So they're down by the full $2 million, [s1c] to 13.95. [s2] Current liabilities are down by what was paid, [s2b] $1.94 million, [s2c] to 9.41. [s3] And the ratio is [s3b] 1.48. Better, but not enough. [s4] Now the other ratio. Total liabilities [s4b] fall by the same payment, [s4c] to 17.91. [s5] And equity? It isn't the same as before. Selling $2 million for less than $2 million is a loss, [s5b] and the $60,000 comes out of equity. [s5c] [s6] So the ratio is [s6b] 1.27. If you got 1.26, you missed the loss.

## Which one saves it? (choose)

```screen
strip 3
# Selling receivables stops just short of the line
svg h=280
<path class="gr" d="M60 150H1620" />
<path data-at="line" data-fx="sweep" d="M660 150H1620" stroke="var(--green)" stroke-width="6" />
<g data-at="line" data-fx="fade"><path d="M660 120V180" stroke="var(--text)" stroke-width="5" /><text x="660" y="222" text-anchor="middle" font-weight="500">1.50</text><text x="660" y="266" text-anchor="middle" class="ax">The bank's minimum</text></g>
<g data-at="z0" data-fx="fade"><circle cx="498" cy="150" r="16" fill="var(--quiet)" /><text x="514" y="60" text-anchor="end" font-weight="500">1.41</text><text x="514" y="104" text-anchor="end" class="ax">Now</text></g>
<g data-at="z2" data-fx="fade"><circle cx="624" cy="150" r="16" fill="var(--quiet)" /><text x="608" y="60" text-anchor="start" font-weight="500">1.48</text><text x="608" y="104" text-anchor="start" class="ax">Sell receivables</text></g>
<g data-at="z1" data-fx="fade"><circle cx="1452" cy="150" r="16" fill="var(--green)" /><text x="1452" y="60" text-anchor="middle" font-weight="500">1.94</text><text x="1452" y="104" text-anchor="middle" class="ax">Term loan</text></g>
note @why Both sides fall by almost the same amount ;; So a ratio above 1 rises only a little
```

Part 3 starts with the big one. Which deal, by itself, meets all three of the bank's tests? [line] Here's the bank's line again. [z0] Without a deal, Winterbourne is at 1.41. [z2] Selling the receivables gets it to 1.48, [z1] and the term loan gets it to 1.94. The other two tests are fine either way. So the answer is transaction 1 only. [why] Why does the second deal do so little? It takes about $2 million off the top, and about $2 million off the bottom. When a ratio is above 1, that does move it up, but only a little. The first deal takes more than $3 million off the bottom, and leaves the top alone.

## Why the ratios moved (reasons)

```screen
strip 3
# Both reasons start in the second half of the year
timeline 0..14 pad=150 w=400
- @m0 0 January 1 ;; Year 2
- @dov span green 6..12 Doverton pays in 75 days
- @low span gray row=2 9..12 Lowick built
- @m1 6 July 1 ;; New customer
- @m2 13 February ;; Lowick goes on sale
[left]
note @a1 Slower collections ;; @a1b Doverton's 75-day terms
[right]
note @a2 Slower inventory ;; @a2b Built for a line not on sale yet
strip done 3 @a2b Doverton, and Lowick
```

The last two questions ask for reasons, and the facts are in the email. [m0] Put them on a line. [dov] [m1] On July 1, Winterbourne signed up Doverton, a chain of home centers that gets 75 days to pay. Everybody else gets 30. It was about 30% of second-half sales. [low] From October to December, the plant built cabinets for a new line, called Lowick, [m2] and that doesn't go on sale until February. [a1] So why are collections slower? [a1b] Doverton. The choice about falling sales can't be right, because sales went up. [a2] And why is inventory turning more slowly? [a2b] It's the cabinets for Lowick. They're in the warehouse, and nobody can buy them yet. One choice says that cost of goods sold went up faster than sales. It did. But a higher cost of goods sold would push turnover up, not down. So when a reason sounds true, check that it pushes the number the right way.

## What to take with you (recap)

```screen
# When a deal has to fix a ratio
recap
- @r1 Read the promise | @r1b What it counts, and the date
- @r2 Use averages | @r2b When both statements are in the ratio
- @r3 Follow each account | @r3b And bring back what is due in a year
- @r4 Look for the loss | @r4b It comes out of equity
- @r5 Check the reason | @r5b Does it push the number that way?
```

Here's what to take with you. [r1] Read the promise first, [r1b] to see what the ratio counts, and when. [r2] Use averages [r2b] when a ratio mixes the two statements. [r3] For each deal, go account by account, [r3b] and when debt moves to long-term, bring back the part that's due within a year. [r4] If something was sold for less than its amount, [r4b] take the loss out of equity. [r5] And before you pick a reason, [r5b] make sure it pushes the number the right way.

## Where to go next (outro)

The term loan keeps the promise this year. It doesn't get Doverton to pay any faster, and somebody should tell the board that, too. [links] This simulation is free on cpabear.com, along with more like it and the full chapter. [next] Next, we go from a bank's favorite ratio to a number that companies love to talk about. We'll build EBITDA from net income, and then find out how much of it is really cash. [date] See you there.
