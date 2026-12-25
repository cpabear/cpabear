---
number: 13.1
title: What each service // costs the taxpayer
subtitle: The statement of activities, from left to right
bear: coins
question: MCQ-BAR-01660
---

## Parks or the library? (hook)

```screen
# Which one should the council look at first?
[left 52]
image town-council 4:3 ;; A small town council at a long wooden table, one member holding up a budget page, with residents watching from folding chairs
[right]
table A year in Kodiak Falls | To run
- @a Parks | $3 million
- @b Library | $1.2 million
```

Kodiak Falls has to trim its budget, and the council is looking at two services. [a] Parks costs $3 million a year to run. [b] The library costs $1.2 million. So if the council wants to help the people who pay the taxes, which one should it look at first? Parks seems like the easy answer. [title] But there's a statement that would point them to the library, and in this video, we'll fill it in.

## What is left for the taxpayer (net)

```screen
# Take off what the service brings in by itself
stack max=3 Parks, $3 million
- @p1 gray 2.5 $2.5 million ;; Tickets and passes
- @p2 gray 0.1
- @p3 green 0.4 $0.4 million ;; Taxpayers
stack max=3 Library, $1.2 million
- @l1 gray 0.1
- @l2 green 1.1 $1.1 million ;; Taxpayers
text @def Cost, less the service's own revenue, is its ==@def2 net cost==
```

Here's why. Parks spent $3 million. [p1] But it sells rink tickets and camp passes, and those bring in $2.5 million. [p2] It got a small grant, too, for $100,000. [p3] So the taxpayers cover only $400,000. The library spent $1.2 million. [l1] It has no tickets to sell. All it got was a $100,000 grant, [l2] and the taxpayers cover the other $1.1 million. So the library is less than half the size, and it costs them almost three times as much. [def] Take what a service costs, subtract what it brings in by itself, [def2] and you have its net cost. The statement of activities shows that number for every service in town.

## The expense column (cost)

```screen
# The first column is the full cost of the year
stack max=9 Public safety, $9 million
- @pay gray 8.1 $8.1 million ;; Pay and supplies
- @dep green 0.6
- @pen green 0.3 $0.9 million ;; Not paid in cash
note @trk New fire truck, $1.2 million ;; ==@trk2 Only this year's depreciation== is an expense
--- @dir
# Each service gets the costs that are clearly its own
table Depreciation on | Used by | Goes to
- @sta Fire station | Public safety | Public safety
- @share Shared building | Police and parks | Split between the two
- @hall Town hall | Everybody | No split needed
```

Start at the left, with expenses. In FAR, you saw that the government-wide statements count the way a business does. So the cost of public safety isn't the cash that it paid out. [pay] There's pay and supplies, $8.1 million. [dep] There's $600,000 of depreciation. [pen] And there's $300,000 of leave and pensions that people earned this year, and will get later. [trk] The town also bought a new fire truck, for $1.2 million. You won't find that here. [trk2] You'll find one year of its depreciation. [dir] Each service gets its direct expenses, the ones that clearly belong to it. [sta] The fire station's depreciation is easy. [share] When the police share a building with the parks office, you split it. [hall] Town hall serves everybody, so you don't have to split that one.

## What the service brings in (program)

```screen
# Three columns for what a service brings in
table What came in | Column | Service
- @t Rink tickets | Charges for services | Parks
- @f Speeding fines | Charges for services | Public safety
- @b State grant for a bridge | Capital grants | Public works
[left 50]
note @r1 A charge ;; Goes to the service that earned it
[right]
note @r2 A grant ;; Goes to the service it is restricted to
--- @one
# One check for two services: read the letter
[left 50]
doc Grant award ;; State to Kodiak Falls
- @g1 (hl@hi) Police training | $500,000
- @g2 (hl@hi+0.3) Road repair | 900,000
- (total) @g3 Total | $1,400,000
[right]
list plain
- @y1 The letter gives an amount for each ;; Two operating grants
- @y2 If it only gave the total ;; General revenue, all of it
```

Next, there are three columns for what the service brings in. That's called program revenue. [t] Rink tickets are charges for services, and parks sold them. [f] So are speeding fines. That sounds odd, because nobody wants to buy one. But public safety brought them in, so they're a charge, and so are permits and licenses. [b] The state sent $2 million to build a bridge. That's a capital grant, for public works. [r1] So a charge goes to the service that earned it, [r2] and a grant goes to the service it's restricted to. [one] Now a harder one. The state sent one check, [g3] for $1.4 million, and it's for two services. [hi] The award names an amount for each of them. [g1] $500,000 is for police training, [g2] and $900,000 is for road repair. [y1] So you have two operating grants, one for each service. But what if nobody had split it, in the award or in the town's application? [y2] Then you couldn't say who it belongs to, and the whole $1.4 million would be general revenue.

## The tax for roads (tax)

```screen
# A tax is never program revenue, even a tax for roads
svg h=400
<icon name="fuel" x="270" y="110" size="84" data-at="g" />
<text x="270" y="256" text-anchor="middle" font-weight="500" data-at="g" data-fx="fade">Gasoline tax</text>
<text class="ax" x="270" y="304" text-anchor="middle" data-at="g" data-fx="fade">$800,000, only for roads</text>
<path d="M600 192C720 192 720 80 840 80" fill="none" stroke="var(--ahead)" stroke-width="4" stroke-dasharray="1 14" stroke-linecap="round" />
<path d="M600 192C720 192 720 308 840 308" fill="none" stroke="var(--ahead)" stroke-width="4" stroke-dasharray="1 14" stroke-linecap="round" />
<path d="M600 192C720 192 720 308 840 308" fill="none" stroke="var(--green)" stroke-width="5" stroke-linecap="round" data-at="gen" data-fx="draw" data-hide="1" />
<text x="870" y="78" font-weight="500" data-at="pw" data-fx="fade">Public works</text>
<text class="ax" x="870" y="126" data-at="pw" data-fx="fade">The road department did not earn it</text>
<rect x="860" y="262" width="316" height="60" fill="var(--marker)" data-at="gen" data-fx="sweep" />
<text x="870" y="306" font-weight="500" data-at="gen" data-fx="fade">General revenues</text>
<text class="ax" x="870" y="354" data-at="gen" data-fx="fade">At the foot of the page, with every other tax</text>
note @why The net cost is what taxpayers cover ;; @why2 Take a tax off first, and you hide it
```

Here's the one that catches people. [g] Kodiak Falls collects $800,000 of gasoline tax, and by law, it can only be spent on roads. So does it come off the cost of public works? [pw] It feels like it should. But the road department didn't earn that money, and nobody granted it. Drivers paid a tax. [gen] And every tax is a general revenue, even one that's dedicated to a single service. It goes to the foot of the page. There's a good reason. [why] The net cost is there to show what the taxpayers cover. [why2] If you took their taxes off first, you'd hide the very thing that you're trying to show.

## Your turn with public works (try)

```screen
# What does public works cost the taxpayer?
[left 56]
table Public works | Millions
- Expenses | $6.0
- Street permits | 0.4
- Road repair grant | 0.9
- Bridge grant | 2.0
- Gasoline tax for roads | 0.8
[right]
countdown
--- @done
# Three of the four come off
[left 60]
bridge h=440 $
- @e (start) Expenses | 6
- @p Permits | -0.4
- @r Road repair | -0.9
- @b Bridge | -2
- @n (total) Net cost | 2.7
[right]
note @trap Did you get $1.9 million? ;; That takes off the gasoline tax, too
```

Now you try one. This is public works: what it cost, and four things that came in. What's its net cost? [stop] Stop the video here, and work it out. [pause 8] [done] All right. [e] Start with $6 million. [p] The permits come off, [r] and so does the road repair grant. [b] The bridge grant comes off, too, even though the bridge isn't an expense. It's for this service, so it's program revenue. [n] And you're at $2.7 million. [trap] If you got $1.9 million, you took off the gasoline tax.

## The whole statement (all)

```screen
# The top half, from cost to net cost
table tight In millions | Expenses | Charges | Operating grants | Capital grants | Net
- Public safety | @x $9.0 | @c $0.7 | @o $0.5 | | @n $(7.8)
- Public works | @x 6.0 | @c 0.4 | @o 0.9 | @k 2.0 | @n (2.7)
- Parks | @x 3.0 | @c 2.5 | @o 0.1 | | @n (0.4)
- Library | @x 1.2 | | @o 0.1 | | @n (1.1)
- Interest on debt | @i 0.6 | | | | @n (0.6)
- (total) Governmental | @tot 19.8 | @tot 3.6 | @tot 1.6 | @tot 2.0 | @tot (12.6)
- @w Water utility | @w 5.0 | @w 5.6 | | @w 0.2 | @w2 0.8
```

So here's the top half of the statement. [x] Expenses on the left, [i] with interest on the town's debt on a line of its own. [c] Then the charges, [o] the operating grants, [k] and the capital grants. [n] Take those three off, and the last column is the net. The parentheses mean that it costs more than it brings in. [tot] Together, the governmental activities leave $12.6 million for somebody else to pay. [w] The water utility is down here, by itself. Its customers pay for it, so it's a business-type activity. [w2] It brought in $800,000 more than it cost, so there's nothing for the taxpayers to cover.

## Who pays for the rest (foot)

```screen
# The bottom half says who paid
table tight In millions | Governmental | Business-type | Total
- @n Net (expense) revenue | $(12.6) | $0.8 | $(11.8)
- @t All taxes | 12.4 | | 12.4
- @s State aid for any use | 0.7 | | 0.7
- @i Investment earnings | 0.2 | 0.1 | 0.3
- @tr Transfers | 0.3 | (0.3) | 0
- @u Unusual or infrequent items | | |
- (total) @ch Change in net position | $1.0 | $0.6 | $1.6
```

[n] The bottom half starts with that net cost, and shows what covered it. [t] Taxes, $12.4 million. That's property, sales, and yes, the gasoline tax. [s] State aid that the town can spend on anything, [i] and what it earned on its investments. Those are the general revenues. [tr] Then transfers. The utility sent $300,000 to the town. It's plus in one column and minus in the other, so the total is zero. If there had been a flood, or anything else that's unusual or infrequent, [u] it would get its own line after that. [ch] And the last line is the change in net position. Kodiak Falls ended the year $1.6 million better off.

## The columns to keep (recap)

```screen
# From cost to net cost
recap
- @r1 Expenses | @r1b Full accrual, with depreciation
- @r2 Charges for services | @r2b To the service that earned them
- @r3 Grants | @r3b To the service they are restricted to
- @r4 Net (expense) revenue | @r4b What general revenues cover
- @r5 Taxes, even dedicated ones | @r5b At the foot, never in the columns
```

Let's put it in order. [r1] Expenses come first, [r1b] at their full cost, with depreciation in them. [r2] Charges for services [r2b] go to the service that earned them. [r3] Grants [r3b] go to the service they're restricted to. [r4] What's left is the net expense, [r4b] and general revenues have to cover it. [r5] And taxes, even dedicated ones, [r5b] stay at the foot of the page.

## What does the number mean? (question)

Here's one from the book. The math is already done, so there's nothing to compute. You just have to say what the number means. Look at each choice and ask what would have to be in the number to make it true. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# It is what general revenues must cover
[left 50]
table Public safety | Amount
- @e Expenses | $8,500,000
- @c Charges for services | (1,200,000)
- @g Operating grants | (500,000)
- (total) @n Net expense | $(6,800,000)
note @tax Sales tax for public safety ;; @tax2 $2,000,000 of general revenue
[right]
answers
- @ok The cost of public safety that general revenues must cover
- @x1 Public safety's expenses less every revenue dedicated to it ;; A dedicated tax is still a general revenue
- @x2 The cash public safety spent in excess of its fees and grants ;; Expenses include depreciation and accruals
- @x3 The amount by which public safety's spending exceeded budget ;; Nothing here is compared with the budget
```

[e] The expenses were $8.5 million. [c] The charges came off, [g] and so did the grants, [n] and that left $6.8 million. [ok] So it's the cost of public safety that general revenues must cover. [x1] The first choice sounds close, but it says every dedicated revenue. [tax] This city has a sales tax that's dedicated to public safety, [tax2] and that $2 million is a general revenue. It isn't in the number. [x2] It isn't cash, either. On full accrual, some of those expenses are depreciation and costs that haven't been paid. [x3] And it isn't about the budget. Nothing here compares what the city spent with what it planned to spend.

## Next (outro)

[links] The full chapter is free on cpabear.com, along with practice questions and a simulation on the statement of activities. [next] In the next video, we'll move to the governmental funds, and drop a year of transactions into their columns. [date] See you there.
