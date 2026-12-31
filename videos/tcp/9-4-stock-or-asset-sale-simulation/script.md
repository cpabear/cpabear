---
number: 9.4
title: Simulation: sell the stock // or the assets
subtitle: Two offers for one company, $600,000 apart
bear: high-five
strip: Offer 1 | Offer 2 | Compare | Proof
links: This simulation, more like it, and the chapter
---

## Two offers on the desk (hook)

```screen
# One company for sale, and two ways to sell it
svg h=490
<icon name="store" x="90" y="40" size="80" data-at="o1" /><text class="ax sm" data-at="o1" x="90" y="176" text-anchor="middle">Corvane</text>
<road y="80" from="190" to="1490" around="" data-at="o1" /><text class="sm" data-at="o1" x="840" y="42" text-anchor="middle" font-weight="500">$4,000,000 for the stock</text>
<icon name="users" x="1590" y="40" size="80" data-at="o1" /><text class="ax sm" data-at="o1" x="1590" y="176" text-anchor="middle">Owners</text>
<icon name="store" x="90" y="330" size="80" data-at="o2" /><text class="ax sm" data-at="o2" x="90" y="466" text-anchor="middle">Corvane</text>
<road y="370" from="190" to="740" around="" data-at="o2" /><text class="sm" data-at="o3" x="465" y="332" text-anchor="middle" font-weight="500">$4,600,000 for the assets</text>
<icon name="factory" x="840" y="330" size="80" data-at="o2" /><text class="ax sm" data-at="o2" x="840" y="466" text-anchor="middle">Thistledown</text>
<road y="370" from="940" to="1490" around="" data-at="o4" /><text class="ax sm" data-at="o4" x="1215" y="332" text-anchor="middle">What is left</text>
<icon name="users" x="1590" y="330" size="80" data-at="o4" /><text class="ax sm" data-at="o4" x="1590" y="466" text-anchor="middle">Owners</text>
text @m Mara's friend says that selling the assets ==@m2 cost her nothing extra==
```

Mara and Rafael own a company called Thistledown, which makes scales for laboratories, and somebody wants to buy it. The buyer's called Corvane, and it's made two offers. [o1] In the first one, it buys the stock, and the check goes straight to the two of them. [o2] In the second one, it buys everything that the company owns. So the check goes to the company, [o4] and the owners get what's left. [o3] That second check is bigger, by $600,000. [m] Mara has a friend who sold her company's assets last year, [m2] and it cost her nothing extra. So Mara's leaning that way, too. Is she right? [title] You're her tax manager, and she wants an answer by the end of the month. We'll work the whole simulation, and find out how much of that $600,000 the two of them would really keep.

## What is on the screen (view)

```screen
# Four exhibits, six amounts, and three questions
[left 68]
shot exam-view.png
- @exh (until@open) box 38,400,1912,208 ;; 1
- @open (until@task) box 2010,230,936,1400 ;; 1
- @task box 144,1030,1682,646 ;; 2
[right]
list numbers
- @exh Exhibits ;; Each opens beside the task
- @task Six amounts ;; Whole numbers
- @more Three choices ;; Below the table, so scroll down
[full]
small Practice exam view. Not affiliated with or endorsed by the AICPA, NASBA, or Prometric.
```

This is the simulation, in our practice exam view. It's linked below the video. [exh] Along the top, there are four exhibits. [open] Click one, and it opens beside the task, like this letter from Corvane. [task] The table asks for six amounts, and they go in order, first Offer 1, and then Offer 2. [more] Below that, where you can't see them yet, there are three questions with a list of answers to pick from.

## What each exhibit is for (plan)

```screen
# Know what to take from each one
[left 68]
table Exhibit | What it gives you
- @p1 Letter of intent | Two prices, and who gets paid
- @p2 Asset schedule | The company's basis: $1,800,000
- @p3 Shareholder register | Each owner's shares and basis
- @p4 Mara's email | The rates, and what to ignore
text @two There are two kinds of basis here, ==@two+2.6 one inside and one outside==
[right]
image boat 1:1 w=360
```

Here's what to take from each one. [p1] The letter gives you the two prices, and tells you who gets paid. [p2] The asset schedule has the company's basis in everything it owns. [p3] The register has the shares, and what each owner's basis is in the stock. [p4] And Mara's email isn't just a story. It gives you the rates, 21% for the company, and 23.8% for her and Rafael. It also says to leave out state taxes, and her consulting fees. [two] So there are two kinds of basis here. One is the company's, in its assets, and the other is the owners', in their stock. Most of the mistakes come from using the wrong one.

## Your turn first (try)

```screen
# Try it before we work it
[left 58]
list numbers
- @go Open the simulation linked below the video
- @time Give yourself about 20 minutes
- @no Fill in every cell before you open **Show Correct Answer**
[right]
countdown Come back when you're done
image land-deal 1:1 w=280
```

Now try it yourself. [go] Open it from the link below. [time] Give yourself about 20 minutes, [no] and fill in every cell before you look at the correct answers. [stop] Stop the video here, and come back when you're done. [pause 8]

## Offer 1: the stock (one)

```screen
strip 1
# Two sellers, and the company is not one of them
[left 70]
table | Mara | Rafael
- @a1 Shares, out of 1,000 | 700 | 300
- @a2 Part of $4,000,000 | $2,800,000 | $1,200,000
- @a3 Basis in the stock | (210,000) | (540,000)
- (total) @a4 Gain | $2,590,000 | $660,000
text @a5 Thistledown sold nothing, so ==@a5+1.8 it owes nothing==
[right]
image open-gate 1:1 w=340
```

Welcome back. Start with Offer 1, because it's short. The two owners sell their own stock. [a1] Mara has 700 of the 1,000 shares, and Rafael has 300. [a2] So Mara gets 70% of the $4,000,000, and he gets the rest. [a3] Now take off the basis from the register. Hers is small, because she was there at the start. He bought his from another owner in 2023, so his is bigger. [a4] That's a gain of $2,590,000 for Mara, and $660,000 for Rafael. Those are your first two cells. [a5] And what about the company? It didn't sell anything. It has new owners, but it still has the same building and the same scales, so it doesn't owe any tax on this.

## Offer 2: the company sells (two)

```screen
strip 2
# First, the company is taxed on its own gain
[left 58]
table Thistledown sells everything | Amount
- @b1 Price | $4,600,000
- @b2 Basis in the assets | (1,800,000)
- (total) @b3 Gain | $2,800,000
- @b4 Tax at 21% | ==@b4+1 $588,000==
[right]
note @b5 $440,000 of that gain is on equipment ;; @b6 For a C corporation, it is still 21%
image section-351-control 1:1 w=280
--- @cash
strip 2
# Then the owners are taxed on what is left
[left 47]
table Cash to the owners | Amount
- @c1 Price | $4,600,000
- @c2 Tax that it just paid | (588,000)
- (total) @c3 Distributed | $4,012,000
[right]
table Mara's side | Amount
- @d1 Her 70% | $2,808,400
- @d2 Basis in her stock | (210,000)
- (total) @d3 Gain | $2,598,400
```

Now Offer 2. This time, the company is the seller. [b1] It gets $4,600,000, [b2] and its basis in the assets is $1,800,000. [b3] So the gain is $2,800,000, [b4] and 21% of that is $588,000. That's your third cell. [b5] The schedule also shows you a lot of depreciation on the equipment, and you may be thinking about recapture. That's right. That part of the gain is ordinary income. [b6] But a C corporation pays the same 21% on all of its income, so it doesn't change this tax. [cash] Now the company closes, and the owners get what's left. [c1] Start with the price, [c2] and take off the tax that it just paid. [c3] That's $4,012,000, and it's the fourth cell. Then each owner treats that cash as if it were the price of the stock. [d1] Mara's 70% is $2,808,400. [d2] Take off the same $210,000 of basis, [d3] and she has a gain of $2,598,400. So the same growth is taxed twice, once in the company, and then again when it comes out.

## Where the extra $600,000 went (compare)

```screen
strip 3
# Almost all of the extra money goes to tax
[left 66]
stack max=600 The extra $600,000 in Offer 2
- @e1 dark 588 $588,000 ;; Thistledown's tax
- @e2 green 12 $12,000 ;; Left for the owners
text @e3 Then they are taxed on ==@e3+0.6 that, too==
[right]
image scorp-basis-waterfall 1:1 w=370
--- @side
strip 3
# Offer 2 wins, and not by much
[left 70]
table Mara and Rafael together | Offer 1 | Offer 2
- @f1 Cash that they get | $4,000,000 | $4,012,000
- @f2 Tax at 23.8% of the gain | (773,500) | (776,356)
- (total) @f3 What they keep | $3,226,500 | $3,235,644
text @f4 Offer 2 is ahead by ==@f4+1 $9,144==
[right]
image partnership-basis-stepup 1:1 w=340
--- @wr
strip 3
# Where each choice comes from
[left 68]
table If you picked | You probably
- @w1 Offer 2, by $457,200 | Left out the company's tax
- @w2 Offer 2, by $12,000 | Left out the owners' tax
- @w3 Offer 1, by $130,800 | Taxed the owners on the $588,000, too
- @w4 Offer 2, by $9,144 | ==@w4+0.6 Got it==
[right]
image shareholders 1:1 w=360
```

Now you can answer Mara's question. Offer 2 pays $600,000 more. [e1] But $588,000 of that goes to the company's tax. [e2] That leaves $12,000, for the two of them to share. [e3] And they're taxed on that, too. [side] So put the two offers side by side. [f1] They'd get $4,000,000, or $4,012,000. [f2] Their basis adds up to $750,000 in both cases. Take that off, and tax the rest at 23.8%. [f3] With Offer 1, they keep $3,226,500. With Offer 2, it's $3,235,644. [f4] So Offer 2 does win, but only by $9,144. [wr] Now look at where some of the other choices come from. [w1] $457,200 forgets that the company pays tax. [w2] $12,000 forgets that the owners do. [w3] And if you got Offer 1, by $130,800, you taxed the owners on money that the company had already sent to the IRS. [w4] $9,144 has both taxes in it, in the right order.

## The price that makes it a tie (tie)

```screen
strip 3
# A tie takes $12,000 more, not $600,000 more
[left 60]
table Price for the stock | Next to Offer 2
- @t1 $4,000,000 | $12,000 short
- (hl@t2+2) @t2 $4,012,000 | The same
- @t3 $4,600,000 | $588,000 more
[right]
note @t4 Do you need the tax for this? ;; @t5 No. Both have the same rate and the same basis
image partners 1:1 w=280
```

There's one cell left in the table. What's the lowest price for the stock that leaves them as well off as Offer 2? It sounds like a lot of algebra, but you don't need any. [t4] Their basis is the same in both offers, and so is their rate. [t5] So if they get the same cash before tax, they keep the same cash after tax. [t1] Offer 1 is $12,000 short. [t2] At $4,012,000, it's a tie, and that's your sixth cell. [t3] If you put $4,600,000, you matched the two prices, and forgot that in Offer 2, the company's tax comes out first.

## Why would Corvane pay more? (buyer)

```screen
strip 3
# The buyer pays more to get a new basis
table What Corvane ends up with | Buys the stock | Buys the assets
- @g1 Basis in all of the assets | $1,800,000 | @g1b $4,600,000
- @g2 The goodwill part | 0 | @g2b 1,620,000
- @g3 Deduction for goodwill, each year | 0 | @g3b 108,000
text @g4 Bonus depreciation ==@g4+1.6 never reaches goodwill==
```

Two questions are left. The first one is, why would Corvane pay $600,000 more? [g1] If it buys the stock, the company keeps its old basis, $1,800,000. [g1b] If it buys the assets, it starts over at what it paid, $4,600,000. That's $2,800,000 of extra basis, and Corvane can deduct most of it over the years. [g2] The biggest piece is the goodwill, with the trade name and the customers. Thistledown built those itself, so its basis is zero. [g2b] Corvane would have $1,620,000. [g3] It writes that off over 15 years, [g3b] and that's $108,000 a year. One of the choices says that it deducts the whole price in 2026, with bonus depreciation. It can't. [g4] Bonus doesn't reach the goodwill, the building, or the land.

## What about Mara's friend? (friend)

```screen
strip 3
# Her friend had a different kind of company
table An asset sale by | A C corporation | An S corporation
- @h1 The company's own tax | 21% | None
- @h2 The owners' tax | On what is left | On the company's gain
- @h3 Levels of tax | Two | One
- @h4 Recapture on equipment | Still 21% | @h4b Ordinary, to the owners
text @h5 An S corporation from the start has ==@h5+1.6 no built-in gains tax==
```

And the last one is about the friend. She said that the asset sale cost her nothing extra. She's probably right, because she had an S corporation. [h1] An S corporation doesn't pay the 21%. [h2] The gain goes straight to the owners, and it raises their basis in the stock, so there's little or nothing left to tax when the cash comes out. [h3] That's one level of tax, and not two. [h4] But here, the recapture does matter. [h4b] It passes through as ordinary income, at the owners' own rates. [h5] The question also says that Thistledown would've been an S corporation from the start. That's there so you don't have to think about the built-in gains tax. So it was good advice, for a different company.

## Prove it (check)

```screen
strip done 4 @same Every dollar is somewhere
# Follow each price until it is all gone
svg h=470
<path d="M0 400H1680" stroke="var(--text)" stroke-width="3" /><column x="0" y="52" width="230" height="64" class="gray" data-at="i1" /><text class="ax sm" data-at="i1" x="262" y="98">$773,500 owners' tax</text>
<column x="0" y="122" width="230" height="278" class="green" data-at="i2" /><text class="sm" data-at="i2" x="262" y="274">$3,226,500 kept</text>
<text x="0" y="456" font-weight="500" data-at="i1">Offer 1</text><text x="262" y="456" font-weight="500" data-at="s1!">$4,000,000</text>
<column x="860" y="0" width="230" height="46" class="dark" data-at="j1" /><text class="sm" data-at="j1" x="1122" y="36">$588,000 Thistledown's tax</text>
<column x="860" y="52" width="230" height="64" class="gray" data-at="j2" /><text class="ax sm" data-at="j2" x="1122" y="98">$776,356 owners' tax</text>
<column x="860" y="122" width="230" height="278" class="green" data-at="j3" /><text class="sm" data-at="j3" x="1122" y="274">$3,235,644 kept</text>
<text x="860" y="456" font-weight="500" data-at="j1">Offer 2</text><text x="1122" y="456" font-weight="500" data-at="same!">$4,600,000</text>
```

Here's a quick way to check yourself. Every dollar that Corvane pays has to end up somewhere. In Offer 1, [i1] some of it is the owners' tax, [i2] and they keep the rest. [s1] Add those up, and you're back at $4,000,000. In Offer 2, [j1] the company's tax comes off the top. [j2] Then there's the owners' tax, [j3] and then what they keep. [same] That adds up to $4,600,000. And look at the two green parts. You can't even see the difference. If one of yours doesn't add up to the price, you've counted a tax twice, or you've missed one.

## What you would tell Mara (advice)

```screen
# A small win, and a better question to ask
[left 66]
doc To: Mara Ellison ;; Corvane's two offers
- @k1 Offer 2 leaves the two of you with | $9,144 more
- @k2 Stock price that makes it a tie | $4,012,000
- (hl@k3+1) @k3 Before you choose | Ask for more
text @k4 A small state tax on the company ==@k4+2 could flip this==
[right]
image three-gates 1:1 w=360
```

So what do you tell her? [k1] Offer 2 is ahead, but by $9,144, on a sale of more than $4,000,000. That's nearly a tie. [k4] And remember that she told you to leave out state taxes. Even a small state tax on the company's gain could turn it around. [k2] So the more useful number is $4,012,000. [k3] If Corvane goes any higher than that for the stock, then on these assumptions, she and Rafael should take Offer 1. And now she knows what to ask for.

## The habits to keep (recap)

```screen
# When somebody wants to buy the company
[left 66]
recap
- @r1 Ask who the seller is | @r1b The owners, or the company
- @r2 Match the basis to the seller | @r2b Stock, or assets
- @r3 Take the company's tax out first | @r3b Then tax the owners
- @r4 Compare what they keep | @r4b Not the two prices
- @r5 Ask what kind of company it is | @r5b C is two levels, S is one
[right]
image scale 1:1 w=360
```

Here's what to take to the next one. [r1] Ask who's selling, [r1b] the owners, or the company. [r2] Use the basis that belongs to that seller. [r2b] [r3] In a C corporation, take out the company's tax first, [r3b] and then tax the owners on what's left. [r4] Compare what the owners keep, [r4b] and not the prices. [r5] And check what kind of company it is, [r5b] before you use somebody else's story.

## Where to go next (outro)

That's one whole simulation. [links] It's free on cpabear.com, along with more like it, and the full chapter. [next] In the next video, it's December, and a company finds two old losses that it never used. One of them can wait, and the other one can't. [date] See you there.
