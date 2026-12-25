---
number: 14.4
title: Consolidation 4: // noncontrolling interest
subtitle: How the group's income is split between two sets of owners
bear: knitting
links: Consolidated Financial Statements: the chapter, practice questions, and simulations
question: MCQ-FAR-01324
---

## Where did $3,000 go? (hook)

```screen
# The bottom of the income statement
statement Grizzly Inc. and Subsidiary ;; Year 1
- @a Consolidated net income | $200,000
- @b (hl@miss) Less: attributable to the noncontrolling interest | (15,000)
- @c (double) Net income attributable to Grizzly Inc. | $185,000
eq @d Cub's reported net income: $90,000 × 20% | @d2 **= $18,000**
```

[a] Here's the end of an income statement, for Grizzly Inc. and the company it controls, Cub Entertainment. Together, they earned $200,000. [b] Then $15,000 goes to the noncontrolling interest. That's whoever owns the other 20% of Cub. [c] And $185,000 is left for Grizzly's own stockholders. But look at Cub's own books. [d] Cub reported net income of $90,000, and 20% of that [d2] is $18,000. [miss] The statement says $15,000. So where did the other $3,000 go? [title] In this video, you'll find it, and you'll see everywhere else the other owners show up in the statements.

## Two sets of owners (owners)

```screen
# All of Cub's income comes in, then it is split
stack max=200000 Who earned it: $200,000
- @s1 gray 125000 $125,000 ;; Grizzly
- @s2 gray 75000 $75,000 ;; Cub
stack max=200000 Who owns it: $200,000
- @o1 gray 185000 $185,000 ;; Grizzly's stockholders
- @o2 green 15000 $15,000 ;; The others
eq @f $75,000 × 20% **= $15,000** | @f2 not 20% of $200,000
```

Start with why there's a split at all. Grizzly controls Cub, so it brings in all of Cub's revenues and all of its expenses. It doesn't bring in 80%. [s1] So of the $200,000, Grizzly earned $125,000 on its own, [s2] and Cub earned $75,000. But Grizzly doesn't own all of Cub. So at the very bottom, the income gets divided between two sets of owners. [f] The other owners get 20% of Cub's $75,000, [o2] and that's $15,000. [o1] Everything else belongs to Grizzly's stockholders. [f2] The other owners don't get 20% of the whole $200,000, because they own a piece of Cub, not a piece of Grizzly.

## From $90,000 to $75,000 (adjust)

```screen
# Adjust Cub's income first, then take 20%
bridge h=500 $
- @b1 (start) Cub reported | 90,000
- @b2 Step-up depreciation | -10,000
- @b3 Upstream profit | -5,000
- @b4 (total) Adjusted | 75,000
eq @e $75,000 × 20% **= $15,000,** | @m or $3,000 less than $18,000
```

So the whole job is to get one number right: Cub's income. And it's $75,000 here, not the $90,000 that Cub reported. There are two adjustments. [b1] Start with the $90,000. The first one comes from the day that Grizzly bought Cub. Cub's equipment was worth $100,000 more than its books said. That's the step-up. It has a 10-year life, [b2] so the group has $10,000 of depreciation a year that Cub's own books leave out. Take it out of Cub's income. The second one is profit that Cub made by selling to Grizzly. Remember, that's an upstream sale. [b3] This year, Cub sold Grizzly some goods, and at the end of the year, some of them are still in Grizzly's warehouse. There's $5,000 of Cub's profit in them. The group hasn't earned that yet, so take it out, too. [b4] That leaves $75,000. [e] And 20% of that is $15,000. [m] So there's the missing $3,000. It's 20% of the $15,000 that we took out.

## What changes their share (which)

```screen
# Is it part of what Cub earned?
buckets
- @in Changes their share
  - @in Step-up depreciation
  - @up Profit on Cub's sales to Grizzly
- @out Does not
  - @down Profit on Grizzly's sales to Cub
  - @div Cub's dividends
  - @own Grizzly's own income
```

The exam will give you more numbers than you need. So for each one, ask whether it's part of what Cub earned. [in] Depreciation on the step-up, yes. It's on Cub's equipment. [up] Profit on what Cub sold to Grizzly, yes. Cub recorded that profit. [down] What about profit on what Grizzly sold to Cub? That's downstream. [out] Grizzly recorded it, so all of it comes out of Grizzly's share, and the other owners don't feel a thing. [div] Cub's dividends? No. A dividend pays out income. It doesn't change how much Cub earned. [own] And Grizzly's own income has nothing to do with them.

## Upstream profit comes back (back)

```screen
# If Cub sells Grizzly a machine at a gain
table Change in Cub's income | Year 1 | Year 2
- @g The gain | @g ($20,000) | @y2 $0
- @x Extra depreciation: $20,000 ÷ 4 | @x 5,000 | @y2 5,000
- @t (total) Change | @t ($15,000) | @y3 $5,000
text @s The gain comes back over the **4 years** that Grizzly uses the machine
```

An upstream sale can be equipment, too. Say that on January 1, Cub sells Grizzly a machine, at a gain of $20,000, and it has four years left. [g] In Year 1, take the $20,000 gain out of Cub's income. [x] But part of it's earned right away. The group takes out $5,000 of extra depreciation, and that goes back into Cub's income. [t] So in Year 1, the change is $15,000 down. [y2] Now go to Year 2. The gain was last year. All that's left is this year's extra depreciation, [y3] so you add $5,000. [s] And you do it each year, until the whole gain has come back. People remember the first year, and forget to add in the others.

## The balance in equity (balance)

```screen
# The noncontrolling interest's balance
tacct Noncontrolling interest
- @o right January 1 | 120,000
- @i right Share of income | 15,000
- @d left Dividends | 6,000
- @b right (total) December 31 | 129,000
eq @g Cub's dividends: $30,000 × 20% | @d **= $6,000**
```

That was the income statement. Now the balance sheet. The other owners have a balance, and it moves like any equity account. [o] When Grizzly bought Cub, the 20% had a fair value of $120,000. [i] Add their share of the income, $15,000. Then come the dividends. Cub paid $30,000 of them this year. [g] Grizzly got $24,000, but that never left the group, so it's eliminated. [d] The other 20%, $6,000, went to the other owners, and that's what comes off their balance. Not all $30,000. [b] They end the year at $129,000. And if Cub has losses, they take 20% of those as well, even if it pushes the balance below zero.

## Where it goes in the statements (where)

```screen
# They are owners, not lenders
statement Grizzly Inc. and Subsidiary ;; Stockholders' equity, December 31, Year 1
- @e1 Grizzly Inc. stockholders' equity | $1,385,000
- @e2 (hl@e2) Noncontrolling interest | 129,000
- @e3 (double) Total equity | $1,514,000
text @cf Dividends paid to them: a **financing** outflow of $6,000
--- @eps
# Earnings per share is for Grizzly's stockholders
table | Right | Wrong
- Start from net income of | @p1 $185,000 | @w $200,000
- Grizzly's common shares | @p2 100,000 | @w 100,000
- (total) Basic earnings per share | @p3 $1.85 | @w2 $2.00
text @p2 Cub's shares are **not** in the count
```

[e1] In the balance sheet, Grizzly's own equity comes first. [e2] Then the noncontrolling interest gets its own line, still inside equity, [e3] and still part of the total. It isn't a liability. Nobody owes these people their $129,000. They're owners. [cf] So the $6,000 of dividends they got is a financing outflow, just like dividends to Grizzly's own stockholders. [eps] And then there's earnings per share. That's for Grizzly's common stockholders, [p1] so start from the $185,000 that belongs to them. [p2] Grizzly has 100,000 shares and no preferred stock, [p3] so that's $1.85. [w] If you start from the whole $200,000, [w2] you get two dollars, and that's too high.

## Buying a little more (more)

```screen
# With control already, no gain and no loss
text Grizzly pays **$70,000** for half of the other owners' shares
journal In the consolidated statements
- @j1 Dr Noncontrolling interest | 64,500
- @j3 Dr Additional paid-in capital | 5,500
- @j2 Cr Cash | 70,000
small @half Half of the $129,000 balance is $64,500
```

One last thing. What if Grizzly buys more of Cub? Say that it pays $70,000 for half of the other owners' shares. Grizzly already had control, so this isn't a new purchase of a company. It's a deal between owners. [half] Their balance is $129,000, and half of that is $64,500. [j1] Take it out. [j2] Grizzly paid $70,000. [j3] And the other $5,500 goes to additional paid-in capital. There's no gain, and no loss. The same goes for selling some shares, as long as Grizzly keeps control.

## The whole thing on one screen (recap)

```screen
# Adjust first, then split
recap
- @r1 Their share of income | @r1b Their % of adjusted income
- @r2 Adjust for | @r2b Step-up depreciation, // and upstream profit
- @r3 Leave out | @r3b Downstream profit, dividends
- @r4 Their balance | @r4b Up with income, // down with their dividends
- @r5 Where it goes | @r5b In equity, on its own line
```

Here it is on one screen. [r1] Their share of income [r1b] is their percentage of the subsidiary's income, after you adjust it. [r2] Adjust it for [r2b] depreciation on the step-up, and for profit on upstream sales. [r3] Leave out [r3b] downstream profit, and dividends. [r4] Their balance [r4b] goes up with their share of income, and down with the dividends they get. [r5] And it goes [r5b] in equity, on its own line.

## Your turn (question)

Now you try one from the book, and there's nothing to add up this time. Bear Co. controls Polar Co., but it doesn't own all of it. Decide how much of Polar comes in, and then where the other owners go. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# All of Polar comes in, and the others go in equity
[left 48]
stack max=100 Polar's assets
- @a1 gray 100 100% ;; All in Bear's statements
stack max=100 Who owns them
- @b1 gray 70 70% ;; Bear
- @b2 green 30 30% ;; Others, in equity
[right]
answers
- @ok All of Polar's assets, with the other shareholders' interest in equity
- @x1 All of Polar's assets, with the other shareholders' interest as a liability ;; They are owners, not lenders
- @x2 70% of Polar's assets... ;; Control brings in all of them
- @x3 Polar as one investment line... ;; Only without control
```

Take it in two steps. [a1] Bear controls Polar, so it brings in all of Polar's assets, not 70% of them. It doesn't matter that Polar is a finance company. [b1] Then ask who owns them. Bear owns 70%. [b2] The other 30% is the noncontrolling interest, and it gets its own line in equity. [ok] That's the first choice. Now the wrong answers. [x1] It isn't a liability, because Bear and Polar don't owe these people that money. They're owners. [x2] 70% of the assets is Bear's share, but control brings in everything, and the split comes after that. [x3] And one investment line is the equity method. That's for a company you can influence, but don't control.

## Where to go next (outro)

That's the last of the four videos on consolidation. [links] The full chapter is free on cpabear.com, along with practice questions and simulations. [next] In the next video, a company buys something in another currency, and the exchange rate moves before it pays. [date] See you there.
