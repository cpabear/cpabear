---
number: 9.6
title: The qualified business // income deduction
subtitle: The same profit, in three zones of income
bear: pie
---

## The baker and the consultant (hook)

```screen
[left 44]
image bakery-office 4:3 ;; Two shop fronts side by side on a street, a bakery with a brown bear in an apron and a small office with a polar bear in glasses, both waving
[right]
# Why does Cole get nothing?
table In 2026 | Rita | Cole
- @a Profit | $120,000 | $120,000
- @b Wages paid | $24,000 | $24,000
- @c Taxable income | $320,000 | $320,000
- (total) @d Deduction | $12,000 | $0
```

Rita and Cole each own a business. In 2026, [a] each of them makes a profit of $120,000. [b] Each of them pays one part-time employee $24,000, [c] and each of them has taxable income of $320,000, because they have other income, too. They're both single. There's a deduction just for owning a business. [d] Rita gets $12,000 of it, and Cole gets nothing. If they'd both made less, they'd both have gotten $24,000. So what did Cole do? He gives advice for a living, and Rita bakes bread. [title] In this video, you'll see where that deduction comes from, and why it depends on two things: how much you make, and what you do.

## 20% of the profit (what)

```screen
# Start with 20% of the business income
table | Rita
- @q Qualified business income, or QBI | $120,000
- (total) @t 20% of it | $24,000
text @cap It can't be more than ==@cap+1 20% of taxable income==
--- @not
# Business income is only the profit
table Money from | QBI?
- @n1 Running the business | Yes
- @n2 A job, even at your own S corporation | No
- @n3 A partnership's guaranteed payment | No
- @n4 Interest, dividends, and capital gains | No
```

A regular corporation pays a flat 21%. Most small businesses aren't taxed that way. The profit goes on the owner's own return, so Congress gave those owners a deduction instead. [q] You start with qualified business income, or QBI. That's the net profit from a business in the United States. On a real return, you'd first take off the adjustments that come from the business, like half of the self-employment tax. We'll leave those out, and use $120,000. [t] The deduction is 20% of it, so for Rita, it's $24,000. [cap] It also can't be more than 20% of her taxable income, not counting any net capital gain. If Rita's taxable income were only $100,000, she'd stop at $20,000. [not] Be careful about what goes in. [n1] It's the profit from running a business. [n2] It isn't a paycheck, not even one from your own S corporation. [n3] It isn't a guaranteed payment to a partner, [n4] and it isn't investment income. And it comes after AGI, so it doesn't change AGI. But you get it whether you itemize or not.

## Three zones (zones)

```screen
# The same bakery, at different incomes
chart h=560 x=100..350 y=0..30000:6000 $ xt="100 $100, 150 $150, 201.75 $201.75, 276.75 $276.75, 320 $320"
- @v1 vline gray 201.75
- @v2 vline gray 276.75
- @l1 line green 120,24000 201.75,24000 at=122,26000 ;; 20% of the profit
- @l2 line green 201.75,24000 276.75,12000 dur=1.6
- @l3 line green 276.75,12000 350,12000 at=292,14000 ;; A wage limit
- @d1 dot dark 150,24000 at=146,20800 ;; $24,000
- @d3 dot dark 320,12000 at=313,9200 ;; $12,000
small Across: Rita's taxable income, in thousands. Up: her deduction.
```

Here's the picture to remember. Across the bottom is Rita's taxable income, and the bakery never changes. For a single person in 2026, there are two lines to know. [v1] One is at $201,750, [v2] and the other is at $276,750. On a joint return, both of them are twice as high. [l1] Below the first line, it's simple. She gets 20% of the profit, [d1] $24,000, and nobody asks about anything else. [l3] Above the second line, there's a limit, and it depends on what she pays her employees. [d3] That's where she is, at $12,000. [l2] In between, she slides from one to the other. So the first thing to do with any question is to find the zone.

## The limit on wages (wages)

```screen
# Above the zone, wages set the limit
table The larger of these two | The bakery | With new ovens
- @w1 50% of the wages | $12,000 | @p1 $12,000
- @w2 25% of the wages | 6,000 | @p2 6,000
- @w3 Plus 2.5% of the property's cost, or UBIA | 0 | @p3 12,000
- (total) @w4 The second way | $6,000 | @p4 $18,000
- (total) @w5 The limit | $12,000 | @p5 $18,000
```

So where does the $12,000 come from? The law wants to see a business that hires people, or buys things. There are two ways to figure the limit, and you get the larger one. [w1] The first is half of the wages. She paid $24,000, so that's $12,000. [w2] The second is a quarter of the wages, [w3] plus 2.5% of what her equipment cost. She rents all of it, so that's zero, [w4] and the second way gives $6,000. [w5] The larger one is $12,000. Now change one fact. Suppose that she bought her ovens for $480,000. [p1] [p2] The wages are the same. [p3] But 2.5% of the ovens is $12,000, [p4] so the second way gives $18,000. [p5] Now that's her limit. Use what they cost, before any depreciation. On the exam, that number is called {UBIA|U B I A}. And wages here means what she pays employees, and not her own profit.

## What do you do for a living? (service)

```screen
# Some work gets nothing at the top
[left 50]
table An SSTB: nothing at the top
- @s1 :heart-pulse: Doctors and nurses
- @s2 :scale: Lawyers and accountants
- @s3 :message-circle: Consultants
- @s4 :trending-up: Financial advisers and brokers
- @s5 :music: Performers and athletes
[right]
table Still counts
- @o1 :compass: Engineers
- @o2 :ruler: Architects
- @o3 :croissant: Bakers, and everybody else
--- @cole
# Cole slides all the way to zero
chart h=560 x=100..350 y=0..30000:6000 $ xt="100 $100, 201.75 $201.75, 276.75 $276.75, 320 $320"
- @cole vline gray 201.75
- @cole vline gray 276.75
- @cole line gray 120,24000 201.75,24000 276.75,12000 350,12000 at=296,14000 ;; Rita
- @c1 line green 120,24000 201.75,24000 at=122,26000 ;; Cole, the same as Rita
- @c2 line green 201.75,24000 216.75,17280 231.75,11520 246.75,6720 261.75,2880 276.75,0 350,0 dur=2.4
- @c3 dot dark 320,0 at=313,2200 ;; Cole: $0
small Across: taxable income, in thousands. Up: the deduction.
```

And now, Cole. For some kinds of work, the deduction disappears at the top. The law calls it a specified service trade or business, or SSTB. The idea is that you're really selling your own time. [s1] It's health care, [s2] law and accounting, [s3] consulting, [s4] finance, [s5] performing, and sports. It's also any business that runs on somebody's name or fame. [o1] Two that people expect to see here, and don't, [o2] are engineers and architects. Congress left them out on purpose, and exam questions like to use them. [o3] And of course, there are bakers. [cole] So here's Cole on the same chart. [c1] Below the first line, he gets just what Rita does. What he does for a living doesn't matter there. [c2] Between the lines, his falls a lot faster. [c3] And past the second line, he has nothing. He's a consultant with $320,000.

## Your turn, in the middle (try)

```screen
# What does Rita get in the middle?
[left 60]
table If her taxable income is | $246,750
- @f1 The zone starts at | $201,750
- @f2 And ends at | $276,750
- @f3 20% of the profit | $24,000
- @f4 Her wage limit | $12,000
[right]
countdown
--- @work
# She loses part of the difference
stack max=75000 The zone is $75,000 wide
- @g0 green 45000 $45,000 ;; 60% of the way in
- @g1 (hatch) 30000 $30,000 ;; Still to go
table | Rita
- @g2 The difference: $24,000 - $12,000 | $12,000
- @g3 What she loses: 60% of it | $7,200
- (total) @g4 Deduction: $24,000 - $7,200 | $16,800
--- @both
# Cole counts only what is left of the zone
table 60% of the way in | Rita | Cole
- @h1 Profit that counts | $120,000 | $48,000
- @h2 20% of it | $24,000 | $9,600
- @h3 Wage limit | $12,000 | $4,800
- @h4 Less: 60% of the difference | (7,200) | (2,880)
- (total) @h5 Deduction | $16,800 | $6,720
```

The middle is the only hard part. Say that Rita's taxable income is $246,750. [f1] [f2] That's somewhere between the two lines. [f3] Below the zone, she'd get $24,000, [f4] and above it, $12,000. So how much does she get? [stop] Stop the video here, and work it out. [pause 8] [work] Start with how far in she is. [g0] She's $45,000 past the first line, and the zone is $75,000 wide. [g1] So she's 60% of the way. [g2] The two answers are $12,000 apart, [g3] so she loses 60% of that, $7,200. [g4] She gets $16,800. [both] Cole does the same thing, but with one extra step at the start. He's 60% of the way in, so only 40% of his business still counts. [h1] That's $48,000 of the profit, [h2] and 20% of it is $9,600. [h3] His wages shrink the same way, so his limit is $4,800. [h4] Then he loses 60% of the difference, just as she did, [h5] and he gets $6,720.

## Find the zone first (recap)

```screen
# How to work it
recap
- @r1 What is the business income? | @r1 Only the profit
- @r2 Below the first line? | @r2 20% of it
- @r3 Above the second? | @r3 The wage limit, or zero for an SSTB
- @r4 In between? | @r4 Lose part of the difference
- @r5 Always | @r5 No more than 20% of taxable income
```

Here's the order. [r1] Start with the profit, and leave out pay and investments. [r2] Below the first line, take 20%, and you're almost done. [r3] Above the second one, use the wage limit, or zero if it's a service like Cole's. [r4] In between, find out how far in you are, and lose that part of the difference. [r5] And in every zone, stop at 20% of taxable income. One new thing for 2026: if you work in the business yourself, and it makes at least $1,000, you get at least $400.

## Your turn (question)

Now try one from the book. Paige owns an engineering firm, and she makes $400,000. Before you do any math, find the zone, and decide what kind of work it is. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# Above the zone, so use the wage limit
[left 60]
table Kodiak Engineering | Amount
- @a 20% of the business income | $60,000
- @b 50% of the wages | $40,000
- @c 25% of the wages, plus 2.5% of the property | $30,000
- (total) @d Deduction | $40,000
[right]
answers
- @x1 $0 ;; For a law firm
- @x2 $30,000 ;; The smaller limit
- @ok $40,000
- @x3 $60,000 ;; No limit
```

She's single, and $400,000 is past the second line. So if this is the wrong kind of work, she gets zero. Is it? No. Engineering isn't on the list. [x1] So $0 is out. [a] 20% of the income is $60,000, but up here, there's a limit. [b] Half of the wages is $40,000. [c] The other way, it's $20,000 for the wages, and $10,000 for the property. That's $30,000. [d] She gets the larger one, $40,000. [ok] It's well under 20% of her taxable income, so that's the answer. [x2] $30,000 picks the smaller limit. [x3] And $60,000 forgets that there's a limit up here.

## Where to go next (outro)

So before you multiply by 20%, find the zone. [links] The full chapter is free on cpabear.com, along with practice questions, and a simulation with a business in the middle of the range. [next] In the next video, a form called a K-1 comes in the mail, with ten numbers on it, and we'll send each one to the right place. [date] See you there.
