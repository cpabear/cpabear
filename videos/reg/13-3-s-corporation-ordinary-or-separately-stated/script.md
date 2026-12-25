---
number: 13.3
title: Ordinary or separately // stated on Form 1120-S
subtitle: One total for page 1, and a line of its own for the rest
bear: laptop
links: S Corporation: the chapter, its practice questions, and a simulation
---

## Two checks to Ruby (hook)

```screen
# Only one of these lowers Koala's income
svg h=440
<g data-at="c1" data-fx="fade"><rect x="0" y="0" width="770" height="410" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" /></g>
<g data-at="c2" data-fx="fade"><rect x="910" y="0" width="770" height="410" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" /></g>
<g style="font-family:'Source Serif 4',serif">
<g data-at="c1"><text x="48" y="78" font-weight="500">Koala Inc.</text><path class="gr" d="M48 114H722" /><text class="ax" x="48" y="190">Pay to</text><text x="180" y="190">Ruby</text><text x="722" y="190" text-anchor="end" font-weight="500">$70,000</text><path class="gr" d="M48 226H722" /><text class="ax" x="48" y="318">For</text><text x="180" y="318">Running the gym</text></g>
<g data-at="c2"><text x="958" y="78" font-weight="500">Koala Inc.</text><path class="gr" d="M958 114H1632" /><text class="ax" x="958" y="190">Pay to</text><text x="1090" y="190">Ruby</text><text x="1632" y="190" text-anchor="end" font-weight="500">$45,000</text><path class="gr" d="M958 226H1632" /><text class="ax" x="958" y="318">For</text><text x="1090" y="318">Owning 75% of the stock</text></g>
</g>
text @ask Which one goes on page 1?
```

Koala Inc. runs a climbing gym, and it's an S corporation. This year, it wrote two big checks to Ruby. [c1] One is for $70,000. [c2] The other is for $45,000. It's the same company, the same person, and the same bank account. But only one of those checks lowers the income on Koala's tax return. [ask] Which one? [title] In this video, you'll learn how to tell, and then we'll sort everything else that Koala earned and spent.

## Ruby has two jobs (hats)

```screen
# Ruby works there, and she owns it
buckets
- @w For her work ;; $70,000
  - @w1 It is a salary, on a W-2
  - @w2 Koala deducts it on page 1
- @o For her stock ;; $45,000
  - @o1 It is a distribution
  - @o2 Koala never deducts it
note @pt In a partnership, it was different ;; A partner cannot get a W-2, so the pay was a guaranteed payment
```

Ruby is two people here. [w] She runs the gym, and she gets paid for that. An S corporation is still a corporation, so its owner can be its employee, too. [w1] The $70,000 is a salary. It goes on a W-2, like everybody else's, [w2] and Koala deducts it, as long as it's reasonable pay for the work. [o] But she also owns 75% of the stock. [o1] The $45,000 is a distribution. It's her share of what Koala paid out to its owners, [o2] and that's never a deduction. [pt] If you saw our video on Form 1065, this is the biggest change. A partner can't be an employee, so a partner's pay had a name of its own.

## One question for each item (test)

```screen
# Where does each item go?
flow
- @q1 Is it a distribution? | Yes > @q1a Not income, not a deduction
- @q2 Is it something nobody can deduct? | Yes > @q2a Schedule K, as nondeductible
- @q3 Could two owners treat it differently? | Yes > @q3a Schedule K, on its own line
- @q4 (end) Ordinary business income, on page 1
```

Everything else works a lot like it does in a partnership. For each item, go down this list. [q1] Is it a distribution? [q1a] Then it isn't income, and it isn't a deduction. [q2] Is it something that nobody can deduct, such as a fine? [q2a] It goes on Schedule K, but only so the owners know about it. [q3] And here's the big one. Could two owners treat it differently on their own returns? Take a gift to charity. The limit depends on each owner's income, and Koala doesn't know what they earn. [q3a] So it can't take the deduction for them. It shows the gift on a line of its own, and that's called separately stated. [q4] Whatever's left is ordinary business income. It all goes into one total, on page 1.

## Sort Koala's year (try)

```screen
# What is Koala's ordinary business income?
[left 62]
table tight
- @i1 Passes and gear sold | $600,000
- @i2 Cost of the gear | 100,000
- @i3 Staff wages | 190,000
- @i4 Ruby's salary for running the gym | 70,000
- @i5 Depreciation | 40,000
- @i6 Section 179 expense | 20,000
- @i7 Long-term capital gain | 12,000
- @i8 Gift to a food bank | 8,000
- @i9 Parking fine | 2,000
- @i10 Paid out to Ruby and Sam | 60,000
[right]
countdown
```

Here's everything from Koala's year. [i1] It sold $600,000 of passes and gear. [i2] The gear cost $100,000. [i3] It paid its staff, [i4] and it paid Ruby a fair salary for running the gym. [i5] It has depreciation, [i6] and some Section 179 expense. [i7] It sold some stock for a gain, [i8] gave to the food bank, [i9] and paid a fine. [i10] And it paid out $60,000 to its two owners. That's Ruby's $45,000, and $15,000 for Sam, who owns the other 25%. Find the ordinary business income. [stop] Stop the video here, and work it out. [pause 8]

## Page 1 (page)

```screen
# Five items make one number
[left 58]
doc Form 1120-S ;; Koala Inc., page 1
- @p1 Sales | 600,000
- @p2 Cost of goods sold | (100,000)
- @p3 Staff wages | (190,000)
- (hl@fair) @p4 Ruby's salary | (70,000)
- @p5 Depreciation | (40,000)
- (total) @p6 Ordinary business income | 200,000
[right]
note @fair An owner can have a salary ;; On a W-2, like anybody's
note @bonus Bonus depreciation stays here ;; No owner has a limit on it
--- @wrong
# Four ways to miss it
table If you got | You probably
- @x1 $270,000 | Left out Ruby's salary
- @x2 $172,000 | Deducted the gift and the Section 179 expense
- @x3 $140,000 | Deducted what was paid out to the owners
- @x4 $198,000 | Deducted the fine
```

Only five of them go on page 1. [p1] The sales, [p2] less the cost of the gear, [p3] and the staff. [p4] Then Ruby's salary. [fair] That's the first check, and it's a deduction, just like the staff's. [p5] Then the depreciation. [bonus] Bonus depreciation would go here, too, since the owners don't have a limit of their own for it. [p6] And that's $200,000. [wrong] If you got something else, look here. [x1] $270,000 leaves out Ruby's salary. [x2] $172,000 deducts the gift and the Section 179 expense. [x3] $140,000 deducts the money that Koala paid out to its owners. That's a distribution, and it's never a deduction. [x4] And $198,000 takes off the fine.

## Schedule K (sched)

```screen
# Everything else keeps its own line
table Schedule K | Koala | Why it is here
- @k1 Ordinary business income | $200,000 | The total from page 1
- @k2 Long-term capital gain | 12,000 | Taxed at each owner's rates
- @k3 Section 179 deduction | 20,000 | Each owner has a limit
- @k4 Charitable contributions | 8,000 | Each owner has a limit
- @k5 Nondeductible expenses | 2,000 | It lowers their basis
- @k6 Distributions | 60,000 | It lowers their basis
```

Now Schedule K, where everything lands. [k1] The $200,000 comes over from page 1, as one number. Then the others, one at a time. [k2] The gain has lower rates, and each owner has gains and losses of their own to put with it. [k3] Section 179 has a dollar limit, and the owners have to pass that limit again on their own returns. [k4] You know about the gift. Interest, dividends, rental income, and capital losses would all go here, too. [k5] The fine isn't deductible for anybody. It's only here because it lowers the owners' basis in their stock. [k6] And so does the $60,000. That's where the second check went.

## Two owners, two K-1s (k1s)

```screen
# Each owner gets a share of every line
table Schedule K-1 | Koala | Ruby, 75% | Sam, 25%
- @s1 Ordinary business income | $200,000 | $150,000 | $50,000
- @s2 Long-term capital gain | 12,000 | 9,000 | 3,000
- @s3 Section 179 deduction | 20,000 | 15,000 | 5,000
- @s4 Charitable contributions | 8,000 | 6,000 | 2,000
text @days Owned it for ==@days+0.8 part of the year==? They get a share for those days
```

The last step is to split it. Each owner gets a Schedule K-1, with a share of every line. There's nothing to negotiate. In a partnership, the partners can agree to split things in different ways. In an S corporation, it always goes by the stock. [s1] Ruby reports 75% of the income, so $150,000, and Sam reports $50,000. That's true even if Koala never pays them a dollar of it. [s2] They split the gain the same way, [s3] and the Section 179 deduction, [s4] and the gift. [days] If somebody owned stock for only part of the year, they get a share for the days that they owned it.

## When the corporation pays (big)

```screen
# A former C corporation can owe tax itself
stack @land max=170 Grizzly sells its land for $170,000
- @cost gray 100 $100,000 ;; What it paid
- @big green 50 $50,000 ;; Grew before the election
- @aft gray 20 $20,000 ;; After
timeline 0..8 pad=110
- 0 Bought land
- @el 3 S election
- @sell 5 Sold
- 8 5 years later
- @five span green 3..8 Built-in gains tax can apply
```

There's one more thing to know. An S corporation usually pays no federal income tax itself. The exception is a company that used to be a C corporation. Say that Grizzly Inc. was one. [land] It bought some land, [cost] for $100,000, [el] and by the time that it became an S corporation, [big] the land had grown by $50,000. [sell] If Grizzly sells it [five] within five years after that, it pays a tax itself, on the gain that was already built in. [aft] What the land gained later just passes through. It can also owe a tax on too much passive income, if it still has earnings left from its C corporation years. If a company has always been an S corporation, neither one applies.

## All of it on one screen (recap)

```screen
# Sort it by who has the limit
buckets
- @b1 Page 1 ;; One total
  - @b1a Sales and their cost
  - @b1b Wages and salaries
  - @b1c Depreciation
- @b2 Schedule K ;; A line for each
  - @b2a Gains, dividends
  - @b2b Section 179 expense
  - @b2c Gifts to charity
- @b3 No deduction ;; Lowers basis
  - @b3a Fines
  - @b3b Half of business meals
  - @b3c Distributions
```

Here's the whole thing. [b1] Page 1 gets one total, for the things that work the same way for every owner. [b1a] Sales, [b1b] wages, and that includes an owner's salary, [b1c] and depreciation. [b2] Schedule K gets a line for everything that the owners might treat differently. [b2a] Gains and investment income, [b2b] Section 179, [b2c] and gifts. [b3] And some things are never deducted. [b3a] Fines, [b3b] the half of business meals that you can't deduct, [b3c] and distributions.

## Your turn (question)

Now you try one from the book. It's Grizzly, an S corporation, and it's working out its ordinary business income. There are four limits. Three of them wait for the shareholders, and one doesn't. [stop] Stop the video here, and pick the one that Grizzly uses. [pause 8]

## The answer (answer)

```screen
# Which limit is the same for every owner?
answers
- @x1 The limit on deductions for investment interest expense ;; Each owner's investment income
- @x2 The percentage-of-AGI limits on charitable contributions ;; Each owner's AGI
- @x3 The passive activity loss limits on rental real estate ;; What each owner does there
- @ok The 50% limit on deductions for business meals
```

Ask the same question about each one. Could two owners get a different answer? [x1] You can deduct investment interest only up to your own investment income, and every owner has a different amount. [x2] The limit on gifts is a percentage of each person's AGI. [x3] And whether you can use a rental loss depends on what you do there, and on your other income. Grizzly can't know any of that, so the interest, the gifts, and the rental losses each get a line of their own. [ok] But half of a business lunch isn't deductible, whoever owns the company. So Grizzly takes off half of it on page 1, and that's the answer. The other half goes on Schedule K, as something nobody can deduct.

## Where to go next (outro)

So for each item, ask who has the limit. If it's the owner, give it a line of its own. [links] The full chapter is free on cpabear.com, along with practice questions, and a simulation that gives you a whole year to sort. [next] In the next video, we'll follow those K-1 numbers into an owner's stock basis. The order that you use them in can change the tax. [date] See you there.
