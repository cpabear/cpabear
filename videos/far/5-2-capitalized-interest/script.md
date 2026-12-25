---
number: 5.2
title: Capitalized interest
subtitle: When interest belongs in the asset
bear: hourglass
question: MCQ-FAR-01129
links: Property, Plant, and Equipment: the chapter, practice questions, and simulations
strip: Average the spending | Apply the rates | Check the cap
---

## The warehouse that cost too much (hook)

```screen
# Kodiak paid $600,000 for a $635,000 warehouse
stack max=635 On the books: $635,000
- @paid gray 600 $600,000 paid to build it
- @extra green 35
text @int The other $35,000 is **interest**
stack max=635 Kodiak's interest for the year: $105,000
- @all green 35
- @all+0.4 gray 70
eq @q Why is only $35,000 of it in the warehouse?
```

Kodiak Partners spends a year building a warehouse. [paid] It pays the builders $600,000. [extra] But at the end of the year, its books say that the warehouse cost $635,000. And nobody made a mistake. [int] The other $35,000 is interest. [all] Now here's the strange part. Kodiak's interest that year was $105,000. [q] So why did only $35,000 of it go into the warehouse? [title] In this video, you'll find that number in three steps, and you'll see the traps that the exam sets on the way.

## Why interest goes in at all (why)

```screen
# The interest runs while the building goes up
timeline 0..12 pad=110
- @tied span row=2 gray 0..12 Kodiak's money is tied up
- @run span row=1 green 0..12 Interest keeps running
- @tied 0 January 1 ;; Work starts
- @tied+0.5 12 December 31 ;; Ready to use
text @av **Avoidable interest** is what Kodiak would not have had // if it had not built the warehouse
--- @a1
# Which assets can take interest
table The asset | Capitalize interest?
- @a1 A warehouse that Kodiak builds to use | @a1 **Yes**
- @a2 A ship built as one project, to sell or lease | @a2 **Yes**
- @a3 Goods made over and over, in large quantities | @a3 No
- @a4 Anything already in use, or ready to use | @a4 No
```

Usually, interest is just an expense. But remember the rule from the last video. The cost of an asset is everything it takes to get it ready. [tied] When a company builds something itself, its money is tied up for months before it can use the building, [run] and the interest keeps running. So that interest is part of the cost. [av] Not all of it, though. Only the avoidable interest: the interest that Kodiak wouldn't have had if it hadn't built the warehouse. [a1] This works for an asset that a company builds for its own use. [a2] It also works for one big project that's built to sell or lease, like a ship. [a3] It doesn't work for goods that a company makes all the time, in large quantities. [a4] And it doesn't work for anything that's already in use, or ready to be.

## Step 1: average the spending (average)

```screen
strip 1
# Each payment counts for the part of the year it was out
timeline 0..12 pad=70
- @j1 span row=3 gray 0..12 $200,000 × 12/12
- @j2 span row=2 gray 6..12 $300,000 × 6/12
- @j3 span row=1 gray 9..12 $100,000 × 3/12
- @j1 0 January 1
- @j2 6 July 1
- @j3 9 October 1
- @j1 12 December 31
eq @w1 $200,000 | @w2 + $150,000 | @w3 + $25,000 | @wt **= $375,000**
--- @stairs
strip done 1 @avg $375,000
# On average, $375,000 was tied up
chart h=400 x=0..12 y=0..600:200 $ xt="0 January 1, 6 July 1, 9 October 1, 12 December 31"
- @stairs line dark 0,200 6,200 6,500 9,500 9,600 12,600 at=0.6,265 ;; Total spent so far, in thousands
- @avg hline green 375 at=0.35,455 ;; The average for the year: $375
text @name On the exam: **weighted-average accumulated expenditures**
text @full ~~@full+0.6 $600,000~~ charges interest on money not spent yet
```

Step one. How much money was tied up? Kodiak paid $600,000 in all, but it didn't pay it all on January 1. [j1] It paid $200,000 on January 1, so that money was out for all 12 months. [w1] It counts in full. [j2] It paid $300,000 on July 1. That was out for six months, [w2] so it counts for half, $150,000. [j3] And it paid the last $100,000 on October 1. Three months out of twelve, [w3] so that's $25,000. [wt] Add them up, and you get $375,000. [stairs] Here's another way to see it. This line is everything that Kodiak had spent so far. It climbs like stairs. [avg] And $375,000 is the average height of those stairs over the year. [name] The exam calls this the weighted-average accumulated expenditures. It's a long name for a simple idea: how much was tied up, on average. [full] If you use the full $600,000, you'll charge interest on money that Kodiak hadn't spent yet.

## Step 2: apply the rates (rates)

```screen
strip 2
# The construction loan goes first
stack max=375 The $375,000 that was tied up
- @loan gray 250 $250,000 ;; Construction loan, at 10%
- @rest green 125 $125,000 ;; Everything else it owes
eq @l1 $250,000 × 10% **= $25,000**
eq @r1 $125,000 × | @r1q **what rate?**
--- @debts
strip done 2 @tot $35,000
# Weight the other rates by the size of each debt
table Other debt | Amount | Rate | Interest
- @d1 Note payable | $600,000 | 6% | $36,000
- @d2 Bonds payable | 400,000 | 11% | 44,000
- (total) @d3 Total | $1,000,000 | @d3r ==@d3r 8%== | $80,000
eq @c1 $25,000 | @c2 + ($125,000 × 8%) | @tot **= $35,000**
```

Step two. What did that money cost? [loan] Kodiak borrowed $250,000 at 10% just to build this warehouse. That loan goes first. [l1] $250,000, times 10%, is $25,000. [rest] But the loan only covers $250,000 of the $375,000. [r1] The other $125,000 had to come from somewhere else, and Kodiak could have used that money to pay down its other debt. [r1q] So what rate goes on that part? [debts] For that, use the average rate on everything else that Kodiak owes. [d1] It has a $600,000 note at 6%, which costs $36,000 a year, [d2] and $400,000 of bonds at 11%, which cost $44,000. [d3] That's $80,000 of interest on a million dollars, [d3r] so the average is 8%. Be careful here. The simple average of 6 and 11 is 8 and a half, and that's wrong, because the two debts aren't the same size. [c1] So we have $25,000 from the loan, [c2] plus $125,000 times 8%, which is $10,000. [tot] The avoidable interest is $35,000.

## Step 3: check the cap (cap)

```screen
strip 3
strip done 3 @under Under $105,000
# Never more than the interest you actually had
stack @act max=105 Kodiak's actual interest: $25,000 + $80,000 = $105,000
- @under green 35 $35,000 ;; Into the warehouse
- @left gray 70 $70,000 ;; Interest expense
journal For the year
- @e1 Dr Building under construction | 35,000
- @e2 Dr Interest expense | 70,000
- @e3 Cr Interest payable | 105,000
--- @big
# When the cap decides the answer
table | Kodiak | If it spent much more
- @k1 Avoidable interest | $35,000 | @b1 $120,000
- @k2 Actual interest | $105,000 | @b2 $105,000
- @k3 (total) Capitalized: the lower one | $35,000 | @b3 $105,000
```

Step three is just a check. A company can't capitalize more interest than it actually had. [act] Kodiak had $25,000 on the construction loan, and $80,000 on the rest of its debt. That's $105,000. [under] $35,000 is less than that, so all of it goes into the warehouse, [left] and the other $70,000 is ordinary interest expense. [e1] Here's the entry. Debit the building under construction for $35,000. [e2] Debit interest expense for the rest. [e3] And credit interest payable for the whole $105,000. [big] When would the cap matter? When a company spends so much that its average spending is bigger than its debt. [k1] Kodiak was fine. [k2] It was well under the cap, [k3] so it capitalized all $35,000. [b1] But say that it spent much more, and the math gave you $120,000 of avoidable interest. [b2] If its actual interest was still $105,000, [b3] then $105,000 is all it can capitalize. Always compare the two, and take the lower one.

## When it starts and stops (period)

```screen
# It stops when the warehouse is ready
timeline 0..12
- @go 0 January 1 ;; Work starts
- @ready 10 October 31 ;; Ready to use
- @strike 6.5 ^ July ;; A two-week strike
- @move 11 ^ December 1 ;; Kodiak moves in
- @cap span green 0..10 Capitalize
- @exp span gray 10..12 Expense
list tight
- @three It starts once there is **spending**, **work**, and **interest**, all three
- @stop It stops if the company **itself** puts the project on hold
```

One more thing decides the answer: the dates. Capitalizing starts [three] when three things are all true. The company has spent money, the work is under way, and interest is adding up. [go] For Kodiak, that's January 1. [ready] And it ends when the asset is ready to use. Say that the warehouse was finished on October 31, [move] but Kodiak didn't move in until December 1. Which date counts? October 31. [cap] The interest up to that day goes into the warehouse, [exp] and after that, it's an expense, even though the building is empty. [strike] What about a two-week strike in July? It doesn't matter. Short breaks, and delays that come from outside, don't stop the clock. [stop] But if the company itself decides to put the project on hold, the clock stops until the work starts again.

## Two traps (traps)

```screen
# Two facts that catch people
buckets
- @t1 Interest earned on the loan ;; On cash not spent yet
  - @t1a It earns $1,000
  - @t1b Report it as **investment income**
  - @t1c Still capitalize ==@t1c+0.5 $35,000==
- @t2 Interest on the land ;; Kodiak also paid for the site
  - @t2a It counts while the land is being developed
  - @t2b It goes into the **building**, not the land
```

Two traps before you try one. [t1] On January 1, Kodiak borrowed $250,000, but it only needed $200,000 that day. It invested the rest until July, [t1a] and earned $1,000. It's tempting to subtract that from the $35,000. Don't. [t1b] Under U.S. GAAP, it's investment income, [t1c] and Kodiak still capitalizes the full $35,000. [t2] The second trap is land. [t2a] While a company is getting land ready to build on, the money it spent on the land counts too. [t2b] But the interest goes into the cost of the building, not the cost of the land. So it gets depreciated along with the building.

## The whole thing on one screen (recap)

```screen
# From the spending to the capitalized interest
recap
- @r1 Average the spending | @r1b Each payment × months out ÷ 12
- @r2 Apply the construction rate | @r2b Up to the amount of that loan
- @r3 Apply the average rate | @r3b To the rest
- @r4 Check the cap | @r4b No more than actual interest
- @r5 Stop when it is ready | @r5b Not when the company moves in
```

Here it is on one screen. [r1] Average the spending, [r1b] by weighting each payment for the months it was out. [r2] Put the construction loan's rate [r2b] on as much as that loan covers. [r3] Put the average rate on the other debt [r3b] on whatever is left. [r4] Check the cap: [r4b] never more than the actual interest. [r5] And stop when the asset is ready, [r5b] not when somebody moves in.

## Your turn (question)

Now you try one from the book. You won't need a calculator for this one. Work stops on Bear Co.'s warehouse four times, but the clock on the interest stops only once. Look at how long each break is, and at who decided on it. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# Who stopped the work, and for how long?
table The break | How long | Who or what stopped it | The interest
- @a1 Wiring plans | 3 weeks | The city | @a2 Keeps going in
- @b1 Wet concrete | 2 weeks | The building work itself | @b2 Keeps going in
- @c1 A holiday | 1 week | The calendar | @c2 Keeps going in
- @d1 Steel prices | 4 months | @d2 Bear's own choice | @d3 **Stops**
--- @ans
# Bear's own four-month halt
answers
- @x1 A three-week halt... ;; An outside delay
- @x2 A two-week wait... ;; Part of building it
- @x3 A one-week stop... ;; Too short to matter
- @ok Bear halting all work... ;; Bear put the project on hold
```

Take the four breaks in order. [a1] A city inspector stops the work for three weeks. That comes from outside, and Bear can't do anything about it. [a2] So the interest keeps going into the warehouse. [b1] Then the concrete has to dry for two weeks. Nobody's working, but you can't put up a frame until it's hard. [b2] That's part of building a warehouse, so nothing changes. [c1] The holiday is one week, [c2] and a short break doesn't count. [d1] The last one is four months, [d2] and nobody made Bear do it. It decided to wait for cheaper steel. [d3] So the clock stops, and those four months of interest are an expense. It starts again when the work does. [ans] Here are the choices again. [x1] The inspector is an outside delay. [x2] The concrete is part of the job. [x3] The holiday is too short to matter. [ok] And the long wait for steel is the one that Bear chose for itself. Waiting might even be a smart move. But while the project's on hold, nothing is getting the warehouse ready.

## Where to go next (outro)

That's capitalized interest. [links] The full chapter is free on cpabear.com, along with practice questions, and a simulation where you build a bottling line and work out all of this. [next] In the next video, the asset is finally in use, so its cost starts to turn into expense. There's more than one way to do that, and we'll put them side by side. [date] See you there.
