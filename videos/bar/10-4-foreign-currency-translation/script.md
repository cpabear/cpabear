---
number: 10.4
title: Translating a subsidiary, // line by line
subtitle: Four kinds of rates, and the number that makes them balance
bear: journal
question: MCQ-BAR-00446
links: Foreign Currency Translation: the chapter, practice questions, and a simulation
---

## Off by $48,000 (hook)

```screen
# The same company, in two currencies
table Cub's trial balance | In euros | In dollars
- @d Debits | 1,120,000 | @d2 $1,257,000
- @c Credits | 1,120,000 | @c2 $1,305,000
- (total) @o Off by | 0 | @o2 $48,000
```

Cub {SARL|sarl} makes skis in Lyon, in France, and its books are in euros. [d] At the end of the year, its debits are 1,120,000 euros. [c] Its credits are the same, [o] so it balances. Then Cub's parent, Grizzly Inc., puts every line into dollars. [d2] Now the debits come to $1,257,000, [c2] and the credits come to $1,305,000. [o2] It's off by 48,000. Somebody looks for the mistake all afternoon. There isn't one. Every rate is right, and so is every calculation. [title] In this video, we'll translate Cub's books, line by line, and you'll see what that $48,000 is, and where it goes.

## Which rate? (rates)

```screen
# The euro fell all year, so which rate do you use?
svg h=600
<path d="M170 90L505 160" fill="none" stroke="var(--line)" stroke-width="8" stroke-linecap="round" data-at="r2" data-fx="fade" />
<path d="M505 160L840 216L1175 230L1510 300" fill="none" stroke="var(--green)" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" data-at="r3" data-fx="draw" pathLength="1000" />
<g data-at="r1"><circle cx="170" cy="90" r="13" fill="var(--green)" /><text x="170" y="56" text-anchor="middle" font-weight="500">$1.25</text><text x="170" y="400" text-anchor="middle" class="ax">Cub is started</text></g>
<g data-at="u3"><text x="170" y="490" text-anchor="middle" font-weight="500">Common</text><text x="170" y="544" text-anchor="middle" font-weight="500">stock</text></g>
<g data-at="r2"><circle cx="505" cy="160" r="13" fill="var(--green)" /><text x="505" y="126" text-anchor="middle" font-weight="500">$1.20</text><text x="505" y="400" text-anchor="middle" class="ax">January 1</text></g>
<g data-at="r3"><circle cx="840" cy="216" r="13" fill="var(--green)" /><text x="840" y="182" text-anchor="middle" font-weight="500">$1.16</text><text x="840" y="400" text-anchor="middle" class="ax">The average</text></g>
<g data-at="u2"><text x="840" y="490" text-anchor="middle" font-weight="500">Revenues</text><text x="840" y="544" text-anchor="middle" font-weight="500">and expenses</text></g>
<g data-at="r4"><circle cx="1175" cy="230" r="13" fill="var(--green)" /><text x="1175" y="196" text-anchor="middle" font-weight="500">$1.15</text><text x="1175" y="400" text-anchor="middle" class="ax">Dividend day</text></g>
<g data-at="u4"><text x="1175" y="490" text-anchor="middle" font-weight="500">Dividends</text></g>
<g data-at="r5"><circle cx="1510" cy="300" r="13" fill="var(--green)" /><text x="1510" y="266" text-anchor="middle" font-weight="500">$1.10</text><text x="1510" y="400" text-anchor="middle" class="ax">December 31</text></g>
<g data-at="u1"><text x="1510" y="490" text-anchor="middle" font-weight="500">Assets and</text><text x="1510" y="544" text-anchor="middle" font-weight="500">liabilities</text></g>
```

Cub lives on euros, so its functional currency is the euro, and Grizzly translates it. This is called the current rate method. Now, the euro fell all year. [r1] It was worth $1.25 when Cub was started. [r2] It was $1.20 in January, [r3] $1.16 on average, [r4] $1.15 on the day that Cub declared a dividend, [r5] and $1.10 at year-end. So which one do you use? You use most of them. [u1] Everything that Cub has or owes gets today's rate. [u2] What it earned came in all year long, so it gets the average. [u3] What Grizzly put in gets the rate on the day that it put it in. [u4] And the dividend gets the rate on the day that it was declared. That leaves one line without a rate, retained earnings, and we'll come back to it.

## Everything it has or owes (assets)

```screen
# Today's rate goes on every asset and every debt
table tight | Euros | Rate | Dollars
- @a1 Cash | 60,000 | 1.10 | 66,000
- @a2 Receivables | 90,000 | 1.10 | 99,000
- @a3 Inventory | 150,000 | 1.10 | 165,000
- (hl@why) @a4 Equipment, net | 400,000 | 1.10 | 440,000
- @a5 Payables | (100,000) | 1.10 | (110,000)
- @a6 Bank loan | (200,000) | 1.10 | (220,000)
- (total) @a7 Net assets | 400,000 | 1.10 | $440,000
```

Start with the balance sheet. [a1] Cash, [a2] receivables, [a3] inventory, [a4] and equipment. All four get $1.10. [a5] So do the payables, [a6] and the loan. [a7] Net assets of 400,000 euros become $440,000. [why] Does the equipment bother you? Cub bought it years ago, when the euro was worth more. In FAR, old equipment stays at its old cost. But look at what we're trying to do. Cub is a whole business that runs on euros. We just want to show it in dollars, without changing how it looks. More than half of its assets are equipment in euros, so more than half should be equipment in dollars. If you put an old rate on one line, and today's rate on the next, Cub starts to look like a different company.

## What it earned (income)

```screen
# The year's average goes on the income statement
[left 60]
table tight | Euros | At 1.16
- @i1 Revenue | 500,000 | $580,000
- (hl@trap) @i2 Cost of goods sold | (280,000) | (324,800)
- (hl@trap) @i3 Depreciation | (40,000) | (46,400)
- @i4 Other expenses | (80,000) | (92,800)
- (total) @i5 Net income | 100,000 | $116,000
[right]
note @exc One big sale on one day? ;; Use that day's rate
```

Next, the income statement. The rule is to use the rate on the day that you earned it or spent it. But Cub sells skis every day, so an average for the year is good enough. [i1] Revenue comes to $580,000. [i2] Cost of goods sold, [i3] depreciation, [i4] and the other expenses all get the same $1.16. [i5] So net income is $116,000. [trap] Watch these two. Even cost of goods sold and depreciation get the average. That's going to change in the next video, so if you've seen a rule about historical rates for these, that's the other method. [exc] There's one exception. If Cub sold a piece of land in March, that gain happened on one day, so it gets that day's rate.

## The line with no rate (re)

```screen
# Retained earnings: carry it forward
[left 58]
table
- @e1 January 1, from last year's report | $145,000
- @e2 Net income, translated | $116,000
- @e3 Dividend of €20,000, at 1.15 | ?
- @e4 (total) December 31 | ?
[right]
countdown
```

Now, the line with no rate. Retained earnings was built up over years, and every year had its own rate. So you don't translate it. You carry it forward, in dollars. [e1] Last year's report ended with $145,000, so that's where you start. [e2] Add this year's income, the $116,000 that you just found. [e3] Then take off the dividend. It was 20,000 euros, when the euro was worth $1.15. [e4] So what's retained earnings in dollars at the end of the year? [stop] Stop the video here, and work it out. [pause 8]

## Then the plug (plug)

```screen
# Today's rate on one side, older rates on the other
[left 52]
bridge h=470 $
- @b1 (start) Jan. 1 | 145000
- @b2 Income | 116000
- @b3 Dividend | -23000
- @b4 (total) Dec. 31 | 238000
[right]
table
- @p1 Net assets | $440,000
- @p2 Common stock, at 1.25 | 250,000
- @p3 Retained earnings | 238,000
- (total) (hl@name) @p4 What is missing | ($48,000)
```

[b1] 145, [b2] plus 116, [b3] minus 23, [b4] is $238,000. Now put it all together. [p1] Net assets are $440,000. So equity has to be 440 too. [p2] Common stock was 200,000 euros, at $1.25, so that's 250. [p3] Retained earnings is 238. That makes 488. It's too much. [p4] You need a negative 48 to get back to 440, and there's the number from the start. It isn't a mistake. You put today's rate on what Cub has, and older rates on where it came from, so the two sides can't match. [name] That's the cumulative translation adjustment, and it sits in equity, in accumulated other comprehensive income. So you find it last, as the plug.

## This year's part (year)

```screen
# How much of the $48,000 is this year's?
bridge h=480 $ Cub's net assets, in dollars
- @y1 (start) January 1 | 384000
- @y2 Income | 116000
- @y3 Dividend | -23000
- @y4 The euro fell | -37000
- @y5 (total) December 31 | 440000
text @ck Last year's report ended with ($11,000), and this year adds ($37,000).
```

But that 48 has been building up since Cub was started. How much of it is from this year? Start with what Cub was worth in January. [y1] It had 320,000 euros, at $1.20, so $384,000. [y2] It earned 116, [y3] and paid out 23. That should leave $477,000. [y5] But Cub has 440. [y4] So the other $37,000 is what Grizzly lost because the euro fell. [ck] And it checks. Last year's report ended with a negative 11. Take off another 37, and you're at 48. You can see why it's a loss, too. Cub holds euros, and each one buys fewer dollars than it did in January. If the euro had gone up, it would be a gain.

## Prove it (proof)

```screen
# Each euro lost what the rate lost while Cub had it
table | Euros | The rate fell | Effect
- @q1 There since January 1 | 320,000 | $0.10 | ($32,000)
- @q2 Earned during the year | 100,000 | $0.06 | (6,000)
- @q3 Paid out as a dividend | 20,000 | $0.05 | 1,000
- (total) @q4 This year's adjustment | | | ($37,000)
```

You can also get to 37 directly, and some questions only give you enough to do it this way. [q1] Cub had 320,000 euros all year, and each one lost 10 cents. That's 32,000. [q2] It earned another 100,000 along the way, at an average of $1.16. Those lost 6 cents each, so 6,000. [q3] And 20,000 euros left as a dividend, before the euro fell the last nickel. That saved $1,000. [q4] So it's $37,000 again. If you're short on time, the first line gets you close, and it tells you if it's a gain or a loss.

## Where it shows up (report)

```screen
# The $37,000 goes to OCI, not net income
[left 46]
image ski-shop 4:3 ;; A ski maker waxing new skis in a mountain workshop, while an exchange rate board on the wall flips to a lower number
[right]
table tight Grizzly reports
- @o1 Net income from Cub | $116,000
- @o2 OCI: translation | (37,000)
- (total) @o3 Comprehensive income | $79,000
text @o4 In equity, so far: **($48,000)**
```

So where does it go? Not in net income. [o1] Cub's income is still $116,000. [o2] The $37,000 goes in other comprehensive income, [o3] and that leaves 79. Why keep it out? Because nobody lost any cash. Cub is still in Lyon, still making skis, and still paid in euros. Grizzly isn't selling it, and next year the euro could come right back. [o4] So it waits in equity. But it isn't put off, either. You report it every year, while you still own the subsidiary.

## If it balances, look again (recap)

```screen
# If it balances by itself, a rate is wrong
recap
- @r1 Assets and liabilities | @r1 Today's rate
- @r2 Revenues and expenses | @r2 The average for the year
- @r3 Stock and dividends | @r3 The rate on that day
- @r4 Retained earnings | @r4 Carry it forward in dollars
- @r5 Whatever is missing | @r5 OCI, not net income
```

Here's a mistake that feels good. Put $1.10 on everything, equity too, and it all balances. The adjustment is gone. But that's how you know it's wrong. So, one more time. [r1] What it has and owes gets today's rate. [r2] What it earned gets the average. [r3] Stock and dividends get the rate on their own day. [r4] Retained earnings gets carried forward. [r5] And whatever's missing goes to OCI.

## The euro goes up (question)

Here's one from the book. It's a German subsidiary, and this time the euro goes up. It broke even and paid no dividends, so you only need one line of what we just did. You're looking for this year's translation adjustment. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# Only the net assets are exposed
[left 52]
table
- @a Assets | €16,000,000
- @b Less liabilities | (6,000,000)
- (total) @c Net assets, all year | €10,000,000
- @d The euro went up | $0.04
- (total) @e Gain in OCI | $400,000
[right]
answers
- @x1 ($400,000) ;; Right size, wrong direction
- @x2 $0 ;; Waits for a sale
- @ok $400,000
- @x3 $640,000 ;; Only the assets
```

[a] It has 16 million euros of assets, [b] and it owes 6 million. [c] So 10 million euros of net assets, and nothing changed that all year. [d] Each one is worth 4 cents more. [e] [ok] That's $400,000, and it's a gain, because the euro went up. [x1] If you got a negative 400, stop and ask yourself what you'd rather hold when the euro goes up. Euros. [x2] Zero is for people who wait for a sale. You report it every year. [x3] And 640 uses all 16 million of assets. It owes euros too, and those cost more now.

## Where to go next (outro)

So when a translated trial balance doesn't balance, don't look for the mistake. Look at what's missing. [links] The full chapter is free on cpabear.com, along with practice questions and a simulation where you translate a whole trial balance. [next] In the next video, we'll do the other method. The inventory and the equipment keep their old rates, and this time, the gain goes in net income. [date] See you there.
