---
number: 13.4
title: Fair value: markets, approaches, and the three levels
subtitle: Whose price counts, in which market, and how sure you can be
bear: painting
links: Fair Value Measurement: the chapter, practice questions, and simulations
---

## What is a barrel worth? (hook)

```screen
# What is this barrel of honey worth?
columns h=430 $
- @dump gray Dump it tonight | 60
- @sell gray Sell it the usual way | 110
- @buy gray Buy another one | 118
- @use gray Use it ourselves | 125
text @ans! Start with **the usual way: $110**
```

It's December 31, and Bear Co. has a warehouse full of honey that it has to measure at fair value. So what's one barrel worth? [dump] If Bear had to get rid of it tonight, it could get $60. [sell] If it took its time, and sold the honey the way it always does, $110. [buy] To buy another barrel just like it, Bear would pay $118. [use] And if Bear used it in its own candy, it figures the barrel is worth $125. Four honest numbers, and only one of them is a fair value. [ans] It's the $110, or at least, that's where you start. [title] In this video, you'll learn whose price counts, in which market, and how sure you can be about it.

## Three words that rule out the rest (means)

```screen
# Fair value is what others would pay you
text @def The price to **sell** an asset, in an **orderly** sale, // between **market participants**
table The price | Per barrel | <Why not?
- @p1 To buy another one | $118 | < Not a selling price
- @p2 To dump it tonight | 60 | < Not orderly
- @p3 To use it ourselves | 125 | < Only Bear's value
- @p4 (hl@p4) **To sell it the usual way** | **110** | <
```

[def] Here's the definition, a little shortened. Fair value is the price to sell an asset, in an orderly sale, between market participants, on the day you measure it. Each part throws out one of our numbers. [p1] It's a selling price, so what Bear would pay for a new barrel is out. [p2] The sale is orderly. It has had a normal amount of time on the market. So the price for dumping it tonight is out. [p3] And it's a price between market participants: buyers and sellers who know the market, and have nothing to do with Bear. What Bear plans to do with the honey doesn't matter to them. So that's out, too. [p4] That leaves the $110. It works for a debt, too: it's the price you'd pay to hand the debt to somebody else, not to pay it off.

## Which market? (market)

```screen
# If there is a principal market, stop there
[left 50]
cap Barrels sold a year
columns h=400
- @vn green North | 90,000
- @vs gray South | 30,000
[right]
table In the North | Per barrel
- @q Quoted price | $110
- @tr Transport | (10)
- @fv1 (total) Fair value | $100
small @cm The commission does not come off
--- @none
# No principal market? Then find the best one
svg h=430
<g data-at="north"><text x="0" y="115" font-weight="600">North</text><rect x="200" y="60" width="1204" height="84" rx="10" style="fill:var(--track)" /><text x="200" y="44">$110 a barrel</text></g>
<g data-at="north+1.6" data-fx="fade"><rect x="1294" y="58" width="6" height="88" style="fill:var(--bg,#fff)" /><text x="1426" y="115">Transport $10</text></g>
<g data-at="north+3.2" data-fx="fade"><rect x="1019" y="58" width="6" height="88" style="fill:var(--bg,#fff)" /><text x="1162.5" y="115" text-anchor="middle">Commission $25</text></g>
<g data-at="northkeep"><rect data-at="northkeep" data-fx="fade" x="200" y="60" width="819" height="84" rx="10" style="fill:var(--line)" /><text x="222" y="115" font-weight="600">Bear keeps $75</text></g>
<g data-at="south"><text x="0" y="285" font-weight="600">South</text><rect x="200" y="230" width="1094" height="84" rx="10" style="fill:var(--track)" /><text x="200" y="214">$100 a barrel</text></g>
<g data-at="south+1.6" data-fx="fade"><rect x="1129" y="228" width="6" height="88" style="fill:var(--bg,#fff)" /><text x="1316" y="285">Transport $15</text></g>
<g data-at="south+3.2" data-fx="fade"><rect x="1074" y="228" width="6" height="88" style="fill:var(--bg,#fff)" /><text x="1107.5" y="214" text-anchor="middle">Commission $5</text></g>
<g data-at="southkeep"><rect data-at="southkeep" data-fx="fade" x="200" y="230" width="874" height="84" rx="10" style="fill:var(--tint)" /><text x="222" y="285" font-weight="600">Bear keeps $80</text></g>
<g data-at="fv" data-fx="fade"><path d="M200 334V354H1129V334" fill="none" style="stroke:var(--text);stroke-width:4" /><text x="664.5" y="404" text-anchor="middle" font-weight="600">Fair value $85: the price, less transport</text></g>
```

But a barrel of honey can sell in more than one place. So which market do you use? Look for the principal market first. [vn] That's the one with the most volume and activity. In the North, 90,000 barrels are sold in a year. [vs] In the South, it's 30,000. So the North is the principal market, and that's the end of the search. You use its price, even if Bear could do better somewhere else. [q] The price there is $110. [tr] It costs $10 to move a barrel there, and you take that off. Where the honey sits is part of what it is. [fv1] So the fair value is $100. [cm] There's a sales commission, too, but don't take that off. It belongs to the sale, not to the honey. [none] Now say that neither market is the main one. Then you need the most advantageous market. That's where Bear would keep the most, after all of its costs. [north] In the North, it's $110, less $10 of transport, less a $25 commission. [northkeep] Bear keeps $75. [south] In the South, it's only $100, less $15, less a $5 commission. [southkeep] Bear keeps $80. So the South wins, even with a lower price. But watch the last step. The commission helped you choose the market, and now its job is done. [fv] The fair value is $100, less the $15 of transport. That's $85, not $80.

## Bear's plans don't count (plans)

```screen
# Bear's own plans do not count
[left 50]
cap What the land would sell for
columns h=380 $
- @wh gray As a warehouse | 800,000
- @homes green As home sites | 1,200,000
text @hb Its **highest and best use**
[right]
cap @sh Listed shares
eq @sh+0.6 50,000 × $40 | @sh2 **= $2,000,000**
list x
- @block No discount for a big block
- @lock None for a lock-up // that Bear agreed to
```

The same idea answers two other questions. Take the land under Bear's warehouse. [wh] As a warehouse, it would sell for $800,000. [homes] But the zoning allows homes, and builders would pay $1.2 million, even after the cost of clearing it. Bear plans to keep the warehouse. It doesn't matter. The fair value is $1.2 million. [hb] That's called the highest and best use. It has to be physically possible, legal, and financially feasible, and it's only for nonfinancial assets, like land. [sh] Now some shares. Bear holds 50,000 of them, and they closed at $40. [sh2] That's $2 million. [block] You can't take a discount because the block is so big that selling it would push the price down. [lock] And you can't take one because Bear signed an agreement not to sell for 180 days. Those facts are about Bear. They aren't about the shares.

## Three ways to get to a number (approaches)

```screen
# Three approaches to one bottling machine
table What it looks at | <The numbers | Fair value
- @mk **Market** ;; What similar machines sell for | < | $52,000
- @co **Cost** ;; What it takes to replace it | < $90,000 - $30,000 - $10,000 | @co2 50,000
- @in **Income** ;; What it will bring in, in today's money | < $12,500 × 3.99271 | @in2 49,909
text @avg Do not average them. Choose the one that **represents it best**.
small @chg A new technique is a change in estimate, so do not restate
```

Honey has a price that you can look up. A used bottling machine doesn't. So there are three approaches. [mk] The market approach looks at what similar machines sell for. Say that's $52,000. [co] The cost approach asks what it would take to replace it. A new one is $90,000. Take off $30,000 for wear, and $10,000 because newer machines do more. [co2] That's $50,000. [in] The income approach asks how much cash it'll bring in, and discounts that to today. $12,500 a year for five years, at the rate that the market would use, [in2] comes to $49,909. They won't match exactly, and they don't have to. [avg] But you don't just average them. You choose the amount in that range that represents fair value best. [chg] And if you change to a new technique next year because it gives you a better answer, that's a change in estimate. You don't go back and restate.

## The three levels (levels)

```screen
# How sure can you be?
svg h=470
<g data-at="one"><path d="M330 0L330 0L440 150L220 150Z" style="fill:var(--tint)" /><text x="330" y="116" text-anchor="middle" font-weight="600">1</text><text x="740" y="74" font-weight="600">Level 1: the price itself</text><text x="740" y="122">Quoted for the identical item, in an active market</text></g>
<g data-at="two"><path d="M216 156L444 156L550 300L110 300Z" style="fill:var(--track)" /><text x="330" y="266" text-anchor="middle" font-weight="600">2</text><text x="740" y="224" font-weight="600">Level 2: something else you can look up</text><text x="740" y="272">A similar item, a quiet market, or a yield curve</text></g>
<g data-at="three"><path d="M106 306L554 306L660 450L0 450Z" style="fill:var(--line)" /><text x="330" y="416" text-anchor="middle" font-weight="600">3</text><text x="740" y="374" font-weight="600">Level 3: the company's own assumptions</text><text x="740" y="422">Its forecasts, which nobody else can check</text></g>
--- @mix
# The weakest input that matters sets the level
table Bear discounts the cash flows from a license | Level
- @i1 Treasury yield curve | 2
- @i2 Credit spread seen in the market | 2
- @i3 (hl@low) Bear's own sales forecast | 3
text @whole The whole measurement is **Level 3**
small @minor If the forecast hardly changed the answer, it would be Level 2
```

Now, a reader wants to know how solid that number is. So every fair value gets a level, and the level is about the inputs. [one] Level 1 is the best you can have: a quoted price, for the identical item, in an active market, with no adjustments. [two] Level 2 is anything else that you can observe. The price of a similar item. The price of the same item in a market that isn't active. Or interest rates and yield curves. [three] And Level 3 is what nobody outside can see: the company's own assumptions about what the market would use. [mix] Most models mix them. Say that Bear values a license by discounting its cash flows. [i1] It uses the Treasury yield curve, [i2] and a credit spread that anybody can look up. Those are both Level 2. [i3] But the cash flows come from Bear's own sales forecast, and that's Level 3. [low] So what's the whole thing? Take the lowest level among the inputs that are significant. [whole] The forecast is significant, so it's all Level 3. [minor] If it hardly made a difference, the measurement would stay in Level 2. So don't let the approach fool you. A discounted cash flow can be either one. Look at what went into it.

## Name the level (sort)

```screen
# Which level?
table Measured at fair value | Level
- @s1 Listed shares, at the closing price | @m1! **1**
- @s2 An interest rate swap, from a yield curve | @m2! **2**
- @s3 A private company, from Bear's own forecast | @m3! **3**
- @s4 A hedge fund, at net asset value per share | @m4! **None**
```

Try these. Say the level before I do. [s1] Shares, at their closing price on the New York Stock Exchange. [pause 1.5] [m1] Level 1. [s2] An interest rate swap, valued with a yield curve. [pause 1.5] [m2] Level 2. You can look up the curve. [s3] A private company, valued with Bear's own forecast. [pause 1.5] [m3] Level 3. [s4] And a share of a hedge fund, at the fund's net asset value per share. [pause 1.5] [m4] That's a trick question. When you use net asset value as the shortcut, it isn't in any level.

## The whole thing on one screen (recap)

```screen
# Fair value in four steps
recap
- @r1 What price? | @r1b To sell, in an orderly sale
- @r2 Which market? | @r2b The principal one, // or else the most advantageous
- @r3 Which costs come off? | @r3b Transport, never the commission
- @r4 Which level? | @r4b The lowest significant input
```

Here's the whole thing. [r1] What price is it? [r1b] The one to sell, in an orderly sale, to people who have nothing to do with you. [r2] Which market? [r2b] The principal one. If there isn't one, take the most advantageous. [r3] Which costs come off? [r3b] Transport. Never the commission. [r4] And which level? [r4b] The level of the lowest input that's significant.

## Your turn (question)

Now you try one from the book. Polar Co. has 1,000 units of a commodity, and two markets to choose from. Before you touch the costs, decide which market counts. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# Polar Co.: $48,000
[left 48]
table Per unit | Market X
- @a1 Quoted price | $50
- @a2 Transport | (2)
- @a3 (total) Fair value | $48
eq @a4 1,000 × $48 **= $48,000**
[right]
answers
- @w1 $45,000 ;; Takes off the commission, too
- @w2 $47,000 ;; Takes off the wrong cost
- @a4 $48,000
- @w3 $55,000 ;; Uses Market Y
```

Start with the market. X has the most volume and activity, so it's the principal market, and Y is out, even though its price is higher. [a1] The price in X is $50. [a2] Take off the $2 to get the goods there. [a3] That's $48 a unit, [a4] and $48,000 for all 1,000. Now the wrong answers. [w1] $45,000 takes off the transaction costs as well. Those belong to the sale. [w2] $47,000 has the two costs mixed up. It takes off the $3 of transaction costs, and leaves the transport in. [w3] And $55,000 goes to Market Y. Polar would keep more there, $51 a unit against $45. But when there's a principal market, you don't get to shop around.

## Where to go next (outro)

That's fair value. [links] The full chapter is free on cpabear.com, along with practice questions and a simulation on the approaches, the levels, and the best use of an asset. [next] In the next video, one company buys another, and two sets of books have to become one. [date] See you there.
